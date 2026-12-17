import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRenderer, defineComponent, h, ref } from 'vue';
import {
  createAstra,
  ASTRA_CONTEXT_KEY,
  AstraPlayer,
  AstraWorkbench,
  registerWidget,
  unregisterWidget,
  getCatalog,
  createNode,
  validateProject,
  makeProject,
  setAssetBaseUrl,
  getAssetBaseUrl,
  assetPath,
  sitePath,
  useWorkbench,
  useDataRuntime,
  uiThemes,
  DEFAULT_UI_THEME,
  UI_THEME_STORAGE_KEY,
  resolveUiTheme,
  loadSavedUiTheme,
  saveUiTheme,
} from '../src/sdk/index.js';
import { basePath } from '../src/paths.js';

function mountHeadless(setupFn) {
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
  const app = createApp({
    setup() {
      setupFn();
      return () => h('div');
    },
  });
  app.mount(noop());
  return app;
}

describe('M3 Vue 3 大屏中间件改造验证', () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  const originalLocation = globalThis.location;

  beforeEach(() => {
    setAssetBaseUrl('');
    globalThis.location = /** @type {any} */ ({ origin: 'http://127.0.0.1:5178', pathname: '/' });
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
    setAssetBaseUrl('');
    unregisterWidget('biz-video-stream');
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
    globalThis.location = originalLocation;
    vi.restoreAllMocks();
  });

  it('workbench.css 与 studio.css 不应包含裸全局标签重置选择器', () => {
    const workbenchCss = readFileSync(
      resolve(process.cwd(), 'src/workbench/workbench.css'),
      'utf8'
    );
    const studioCss = readFileSync(resolve(process.cwd(), 'src/studio/studio.css'), 'utf8');
    const bareSelectorRe =
      /^(?:\*|html|body|button|input|select|textarea|a|h[1-6]|p|ul|li|img|svg)(?:[\s,:{\[]|$)/m;

    expect(bareSelectorRe.test(workbenchCss)).toBe(false);
    expect(bareSelectorRe.test(studioCss)).toBe(false);
  });

  it('useWorkbench 应完整走自定义 storage 适配器而不触发浏览器 indexedDB', async () => {
    const initial = makeProject('blank');
    initial.assets = [{ id: 'a1', name: 'bg.png', type: 'image', size: 120, createdAt: 1 }];
    const mockStorage = {
      getActiveProjectId: vi.fn(async () => null),
      setActiveProjectId: vi.fn(async () => {}),
      getProject: vi.fn(async () => null),
      saveProject: vi.fn(async () => {}),
      listProjects: vi.fn(async () => [initial]),
      deleteProject: vi.fn(async () => {}),
      listSnapshots: vi.fn(async () => []),
      saveSnapshot: vi.fn(async () => {}),
      deleteSnapshot: vi.fn(async () => {}),
      listAssets: vi.fn(async () => []),
      uploadAsset: vi.fn(async (file) => ({
        id: 'uploaded-1',
        name: file.name,
        type: 'image',
        size: 100,
        createdAt: Date.now(),
        url: 'https://cdn.example.com/uploaded-1.png',
      })),
      deleteAsset: vi.fn(async () => {}),
      resolveAssets: vi.fn(async () => ({ a1: 'https://cdn.example.com/bg.png' })),
    };

    let wb;
    const app = mountHeadless(() => {
      wb = useWorkbench({ storage: mockStorage, initialProject: initial });
    });

    await new Promise((r) => setTimeout(r, 30));
    expect(wb.ready.value).toBe(true);
    expect(mockStorage.resolveAssets).toHaveBeenCalled();
    expect(wb.assetUrls.value.a1).toBe('https://cdn.example.com/bg.png');

    await wb.save();
    expect(mockStorage.saveProject).toHaveBeenCalledTimes(1);

    await wb.addAssets([{ name: 'banner.png', type: 'image/png', size: 100 }]);
    expect(mockStorage.uploadAsset).toHaveBeenCalledTimes(1);
    app.unmount();
  });

  it('useDataRuntime 应支持自定义 request 与 emit 外部交互回调', async () => {
    const httpNode = createNode('bar');
    httpNode.data.kind = 'source';
    httpNode.data.sourceId = 'metrics';

    const emitNode = createNode('number');
    emitNode.events = [
      { id: 'ev-emit', on: 'click', action: 'emit', key: 'open-detail', value: '$name' },
    ];

    const project = ref({
      ...makeProject('blank'),
      variables: { region: 'east' },
      dataSources: [{ id: 'metrics', name: '指标', kind: 'http', url: '/api/custom-metrics?r={{region}}', interval: 0 }],
      nodes: [httpNode, emitNode],
    });
    const playing = ref(true);

    const requestSpy = vi.fn(async () => ({
      code: 0,
      payload: [{ name: 'A区', value: 42 }],
    }));
    const onActionSpy = vi.fn();

    let runtime;
    const app = mountHeadless(() => {
      runtime = useDataRuntime(project, playing, {
        request: requestSpy,
        transformResponse: (raw) => /** @type {any} */ (raw).payload,
        onAction: onActionSpy,
      });
    });

    await new Promise((r) => setTimeout(r, 30));
    expect(requestSpy).toHaveBeenCalledTimes(1);
    expect(requestSpy.mock.calls[0][0].url).toBe('/api/custom-metrics?r=east');
    expect(runtime.rows(httpNode)).toEqual([{ name: 'A区', value: 42 }]);

    runtime.handle(emitNode, 'click', { name: '1号网关', value: 88 });
    expect(onActionSpy).toHaveBeenCalledTimes(1);
    expect(onActionSpy.mock.calls[0][0]).toMatchObject({
      node: emitNode,
      on: 'click',
      value: '1号网关',
    });

    app.unmount();
  });

  it('registerWidget 应打通组件目录、节点创建与 validateProject 校验', () => {
    const DummyWidget = defineComponent({
      name: 'DummyWidget',
      render: () => h('div'),
    });

    registerWidget({
      type: 'biz-video-stream',
      name: '实时监控流',
      category: '业务组件',
      defaultSize: { w: 640, h: 360 },
      defaultProps: { streamUrl: 'wss://stream.example.com/live' },
      component: DummyWidget,
    });

    const list = getCatalog();
    expect(
      list.some((item) => item.type === 'biz-video-stream' && item.category === '业务组件')
    ).toBe(true);

    const node = createNode('biz-video-stream');
    expect(node.w).toBe(640);
    expect(node.h).toBe(360);
    expect(node.props.streamUrl).toBe('wss://stream.example.com/live');

    const proj = { ...makeProject('blank'), nodes: [node] };
    const validated = validateProject(proj);
    expect(validated.nodes[0].type).toBe('biz-video-stream');

    unregisterWidget('biz-video-stream');
    expect(() => validateProject(proj)).toThrow(/不支持的组件类型/);
  });

  it('setAssetBaseUrl 应支持配置运行时静态资源根路径并可重置', () => {
    setAssetBaseUrl('https://cdn.example.com/astra/');
    expect(getAssetBaseUrl()).toBe('https://cdn.example.com/astra');
    expect(sitePath('/assets/factory-sample.glb')).toBe(
      'https://cdn.example.com/astra/assets/factory-sample.glb'
    );
    expect(assetPath('/assets/world-land.geojson')).toBe(
      'https://cdn.example.com/astra/assets/world-land.geojson'
    );

    setAssetBaseUrl('');
    expect(sitePath('/assets/factory-sample.glb')).toBe(`${basePath}assets/factory-sample.glb`);
  });

  it('createAstra 插件应向宿主 Vue 3 应用注入上下文与全局组件', () => {
    const DummyComp = defineComponent({ name: 'DummyComp', render: () => h('div') });
    const mockApp = {
      provide: vi.fn(),
      component: vi.fn(),
    };
    const plugin = createAstra({
      assetBaseUrl: 'https://static.example.com/astra',
      widgets: [{ type: 'biz-video-stream', name: '视频流', component: DummyComp }],
    });

    plugin.install(/** @type {any} */ (mockApp));
    expect(mockApp.provide).toHaveBeenCalledWith(
      ASTRA_CONTEXT_KEY,
      expect.objectContaining({ assetBaseUrl: 'https://static.example.com/astra' })
    );
    expect(mockApp.component).toHaveBeenCalledWith('AstraPlayer', AstraPlayer);
    expect(mockApp.component).toHaveBeenCalledWith('AstraWorkbench', AstraWorkbench);
    expect(getAssetBaseUrl()).toBe('https://static.example.com/astra');
  });

  it('工作台 UI 主题配置应仅保留默认蓝灰主题且 workbench.css 完整定义该主题变量', () => {
    expect(DEFAULT_UI_THEME).toBe('slate-light');
    expect(uiThemes.map((t) => t.id)).toEqual(['slate-light']);
    for (const theme of uiThemes) {
      expect(theme.name).toBeTruthy();
      expect(theme.swatches).toHaveLength(3);
    }
    expect(resolveUiTheme('unknown-theme')).toBe('slate-light');
    expect(resolveUiTheme('claude-dark')).toBe('slate-light');

    const storageMap = new Map();
    const originalStorage = globalThis.localStorage;
    globalThis.localStorage = /** @type {any} */ ({
      getItem: (k) => storageMap.get(k) ?? null,
      setItem: (k, v) => storageMap.set(k, String(v)),
    });
    try {
      expect(loadSavedUiTheme()).toBe('slate-light');
      storageMap.set(UI_THEME_STORAGE_KEY, 'claude-dark');
      expect(loadSavedUiTheme()).toBe('slate-light');
      saveUiTheme('slate-light');
      expect(storageMap.get(UI_THEME_STORAGE_KEY)).toBe('slate-light');
    } finally {
      globalThis.localStorage = originalStorage;
    }

    const workbenchCss = readFileSync(
      resolve(process.cwd(), 'src/workbench/workbench.css'),
      'utf8'
    );
    expect(workbenchCss).not.toContain(".astra-workbench[data-ui-theme='claude-light']");
    expect(workbenchCss).not.toContain(".astra-workbench[data-ui-theme='claude-dark']");
    expect(workbenchCss).toContain(".astra-workbench[data-ui-theme='slate-light']");
  });

  it('新建模板项目与校验默认项目应默认不开启智能网格', () => {
    expect(makeProject('city').grid).toBe(false);
    expect(makeProject('blank').grid).toBe(false);
    expect(validateProject({ schema: 3, nodes: [] }).grid).toBe(false);
    expect(validateProject({ schema: 3, grid: true, nodes: [] }).grid).toBe(true);
  });
});
