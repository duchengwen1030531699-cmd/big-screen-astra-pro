import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRenderer, h, nextTick, ref } from 'vue';
import {
  collectSourceIds,
  fetchSource,
  testSource,
  useSourceRuntime,
} from '../src/data/runtime.js';
import { extractPath, applyTransform } from '../src/data/values.js';
import { useDataRuntime } from '../src/workbench/runtime/data.js';
import { createNode } from '../src/workbench/catalog.js';
import { makeProject } from '../src/workbench/templates.js';
import { projectForExport, validateProject } from '../src/workbench/schema.js';

function mount(setup) {
  const noop = () => ({});
  const { createApp } = createRenderer({
    patchProp: noop,
    insert: noop,
    remove: noop,
    createElement: noop,
    createText: noop,
    createComment: noop,
    setText: noop,
    setElementText: noop,
    parentNode: () => null,
    nextSibling: () => null,
  });
  const app = createApp({
    setup() {
      setup();
      return () => h('div');
    },
  });
  app.mount({});
  return app;
}
const settle = async () => {
  for (let i = 0; i < 8; i++) {
    await Promise.resolve();
    await nextTick();
  }
};

describe('项目级统一数据源', () => {
  const originalDocument = globalThis.document;
  beforeEach(() => {
    globalThis.document = {
      hidden: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
  });
  afterEach(() => {
    globalThis.document = originalDocument;
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('多个组件与组态引用同一数据源，只发送一次 HTTP 请求', async () => {
    const a = createNode('bar'),
      b = createNode('number'),
      scada = createNode('scada');
    for (const n of [a, b])
      Object.assign(n.data, { kind: 'source', sourceId: 'pump', path: 'devices' });
    scada.props.scadaProject = {
      hmi: {
        views: [
          {
            svgControls: {
              p: { sourceId: 'pump', field: 'devices[id=P01].pressure' },
            },
          },
        ],
      },
    };
    const project = ref({
      ...makeProject('blank'),
      nodes: [a, b, scada],
      dataSources: [{ id: 'pump', name: '泵站', kind: 'http', url: '/api/pump', interval: 0 }],
    });
    const request = vi.fn(async () => ({ devices: [{ id: 'P01', pressure: 1.2 }] }));
    let rt;
    const app = mount(() => {
      rt = useDataRuntime(project, ref(true), { request });
    });
    await settle();
    expect(collectSourceIds(project.value)).toEqual(['pump']);
    expect(request).toHaveBeenCalledTimes(1);
    expect(rt.rows(a)).toEqual([{ id: 'P01', pressure: 1.2 }]);
    expect(rt.rows(b)).toEqual(rt.rows(a));
    expect(extractPath(rt.sourceRuntime.payloads.pump, 'devices[id=P01].pressure')).toBe(1.2);
    app.unmount();
  });

  it('暂停取消请求，恢复时重新连接并忽略过期响应', async () => {
    const playing = ref(true),
      sources = ref([{ id: 's', kind: 'http', url: '/api/s', interval: 0 }]);
    const resolvers = [];
    const request = vi.fn(() => new Promise((resolve) => resolvers.push(resolve)));
    let rt;
    const app = mount(() => {
      rt = useSourceRuntime(sources, ref({}), playing, { request });
    });
    expect(request).toHaveBeenCalledTimes(1);
    playing.value = false;
    await settle();
    expect(request.mock.calls[0][0].signal.aborted).toBe(true);
    resolvers[0]({ old: true });
    playing.value = true;
    await settle();
    expect(request).toHaveBeenCalledTimes(2);
    resolvers[1]({ fresh: true });
    await settle();
    expect(rt.payloads.s).toEqual({ fresh: true });
    app.unmount();
  });

  it('宿主推送按播放器隔离，支持根路径与暂停后恢复', async () => {
    const sources = ref([{ id: 'host', kind: 'host', path: 'data' }]),
      playing = ref(true);
    let a, b;
    const app = mount(() => {
      a = useSourceRuntime(sources, ref({}), playing);
      b = useSourceRuntime(sources, ref({}), playing);
    });
    expect(a.publish('missing', {})).toBe(false);
    expect(a.publish('host', { data: { pressure: 2 } })).toBe(true);
    expect(a.payloads.host).toEqual({ pressure: 2 });
    expect(b.payloads.host).toBeUndefined();
    playing.value = false;
    await settle();
    a.publish('host', { data: { pressure: 3 } });
    expect(a.payloads.host.pressure).toBe(2);
    playing.value = true;
    await settle();
    expect(a.payloads.host.pressure).toBe(3);
    app.unmount();
  });

  it('WebSocket 共享连接并在暂停和卸载时关闭', async () => {
    const sockets = [];
    class Socket {
      constructor(url) {
        this.url = url;
        this.closed = false;
        sockets.push(this);
      }
      close() {
        this.closed = true;
      }
    }
    vi.stubGlobal('WebSocket', Socket);
    const playing = ref(true);
    let rt;
    const app = mount(() => {
      rt = useSourceRuntime(
        ref([{ id: 'ws', kind: 'websocket', url: 'wss://example.com/ws', path: 'data' }]),
        ref({}),
        playing
      );
    });
    expect(sockets).toHaveLength(1);
    sockets[0].onmessage({ data: '{"data":{"value":5}}' });
    expect(rt.payloads.ws.value).toBe(5);
    playing.value = false;
    await settle();
    expect(sockets[0].closed).toBe(true);
    playing.value = true;
    await settle();
    expect(sockets).toHaveLength(2);
    rt.refresh('ws');
    expect(sockets[1].closed).toBe(true);
    expect(sockets).toHaveLength(3);
    app.unmount();
    expect(sockets[2].closed).toBe(true);
  });

  it('请求适配器未处理取消时仍能超时', async () => {
    vi.useFakeTimers();
    const pending = testSource(
      { kind: 'http', url: '/api/a', timeout: 500 },
      {},
      {
        request: () => new Promise(() => {}),
      }
    );
    const assertion = expect(pending).rejects.toMatchObject({ name: 'AbortError' });
    await vi.advanceTimersByTimeAsync(500);
    await assertion;
  });

  it('支持字段发现、路径选择和数值转换', async () => {
    const result = await testSource({
      kind: 'static',
      value: { devices: [{ id: 'P01', temp: 23 }] },
    });
    expect(result.fields).toContain('devices[id=P01].temp');
    expect(extractPath(result.payload, 'devices[id=P01].temp')).toBe(23);
    expect(extractPath(result.payload, 'devices[0].constructor')).toBeUndefined();
    expect(applyTransform(23, { scale: 2, offset: 1 })).toBe(47);
    await expect(fetchSource({ kind: 'static', value: {}, path: 'missing' })).rejects.toThrow(
      '未找到'
    );
  });

  it('拒绝旧项目和重复数据源，导出时移除请求头', () => {
    const p = makeProject('blank');
    expect(p.schema).toBe(3);
    expect(() => validateProject({ ...p, schema: 2 })).toThrow('旧版项目');
    const s = {
      id: 'a',
      name: 'A',
      kind: 'http',
      url: '/api/a',
      headers: { Authorization: 'secret' },
    };
    expect(() => validateProject({ ...p, dataSources: [s, s] })).toThrow('重复');
    const exported = projectForExport(validateProject({ ...p, dataSources: [s] }));
    expect(exported.dataSources[0].headers).toEqual({});
    expect(s.headers.Authorization).toBe('secret');
  });
});
