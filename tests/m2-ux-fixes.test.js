import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { createRenderer, h, ref } from 'vue';
import { useDataRuntime, interpolate, testWebSocket } from '../src/workbench/runtime/data.js';
import { createNode } from '../src/workbench/catalog.js';
import { createHistoryManager } from '../src/workbench/history.js';

describe('M2 工作台交互缺陷修复验证', () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  const originalLocation = globalThis.location;

  beforeEach(() => {
    globalThis.location = /** @type {any} */ ({ origin: 'http://127.0.0.1:5178' });
    globalThis.document = /** @type {any} */ ({
      hidden: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    globalThis.window = /** @type {any} */ ({
      open: vi.fn(),
    });
  });

  afterEach(() => {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
    globalThis.location = originalLocation;
    vi.restoreAllMocks();
  });

  it('变量插值应正确替换项目全局变量 {{region}} 与 {{period}}', () => {
    expect(
      interpolate('https://api.example.com/metrics?r={{region}}&p={{ period }}', {
        region: '浦东新区',
        period: '7d',
      })
    ).toBe('https://api.example.com/metrics?r=%E6%B5%A6%E4%B8%9C%E6%96%B0%E5%8C%BA&p=7d');
  });

  it('事件联动 action="link" 在 target="*" 时只应打开一次新窗口，且拒绝危险协议', () => {
    const sourceNode = createNode('number');
    sourceNode.events = [
      { id: 'ev-1', on: 'click', action: 'link', target: '*', value: 'https://example.com/detail' },
      { id: 'ev-2', on: 'click', action: 'link', target: '*', value: 'javascript:alert(1)' },
    ];
    const targetA = createNode('text');
    const targetB = createNode('bar');
    const project = ref({
      schema: 2,
      id: 'p1',
      name: 'Link Test',
      width: 1920,
      height: 1080,
      theme: 'midnight',
      fit: 'contain',
      background: { type: 'mesh', color: '', image: '', opacity: 0.3, density: 40, speed: 0.5 },
      filters: {
        glow: 0,
        vignette: 0,
        brightness: 1,
        contrast: 1,
        saturation: 1,
        hue: 0,
        matrix: [],
      },
      grid: true,
      snap: true,
      assets: [],
      variables: {},
      nodes: [sourceNode, targetA, targetB],
    });
    const playing = ref(true);

    let runtime;
    const host = {
      setup() {
        runtime = useDataRuntime(project, playing);
        return () => h('div');
      },
    };
    const noop = () => /** @type {any} */ ({});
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
    const app = createApp(host);
    app.mount(noop());

    runtime.handle(sourceNode, 'click', { name: 'A' });
    expect(globalThis.window.open).toHaveBeenCalledTimes(1);
    expect(globalThis.window.open).toHaveBeenCalledWith(
      'https://example.com/detail',
      '_blank',
      'noopener,noreferrer'
    );
    app.unmount();
  });

  it('testWebSocket 应对非法协议立即拒绝并返回中文提示', async () => {
    await expect(testWebSocket('http://127.0.0.1:8080/ws')).rejects.toThrow(
      '请输入有效的 ws:// 或 wss:// 地址'
    );
  });

  it('图层重排、设置背景与微调防抖可正确进入同一套历史栈并支持完整撤销', () => {
    const manager = createHistoryManager();
    const state = { nodes: ['n1', 'n2', 'n3'], background: { assetId: '' }, rotation: 0 };
    manager.reset(state, '初始状态');

    // 模拟图层拖拽重排（例如把 n3 移到 n1 位置）
    const nextNodes = [...state.nodes];
    const [moved] = nextNodes.splice(2, 1);
    nextNodes.splice(0, 0, moved);
    state.nodes = nextNodes;
    manager.record(state, '调整图层顺序');

    // 模拟设置背景图但不重置历史栈
    state.background.assetId = 'asset-9';
    manager.record(state, '设置画布背景');

    // 模拟旋转手柄事务
    manager.beginTransaction('旋转组件');
    state.rotation = 15;
    expect(manager.record(state)).toBe(false);
    state.rotation = 45;
    expect(manager.commitTransaction(state)).toBe(true);

    expect(manager.size()).toBe(4);
    expect(manager.undo()).toEqual({
      nodes: ['n3', 'n1', 'n2'],
      background: { assetId: 'asset-9' },
      rotation: 0,
    });
    expect(manager.undo()).toEqual({
      nodes: ['n3', 'n1', 'n2'],
      background: { assetId: '' },
      rotation: 0,
    });
    expect(manager.undo()).toEqual({
      nodes: ['n1', 'n2', 'n3'],
      background: { assetId: '' },
      rotation: 0,
    });
  });
});
