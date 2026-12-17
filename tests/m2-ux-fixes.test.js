import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { createRenderer, h, ref } from 'vue';
import { useDataRuntime, interpolate } from '../src/workbench/runtime/data.js';
import { testSource } from '../src/data/runtime.js';
import { createNode } from '../src/workbench/catalog.js';
import { createHistoryManager } from '../src/workbench/history.js';
import { snapResize } from '../src/workbench/layout.js';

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
      schema: 3,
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

  it('测试 WebSocket 应拒绝非法协议', async () => {
    await expect(testSource({ kind: 'websocket', url: 'http://127.0.0.1:8080/ws' })).rejects.toThrow(
      '请输入 ws:// 或 wss:// 地址'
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

  it('snapResize 应支持相邻组件等宽/等高智能吸附、边缘对齐与最近邻优先', () => {
    const peerNear = { x: 520, y: 120, w: 320, h: 240, visible: true };
    const peerFar = { x: 1400, y: 700, w: 320, h: 180, visible: true };
    const peerHidden = { x: 200, y: 120, w: 295, h: 240, visible: false };

    // 1. 右侧手柄 e 接近相邻组件宽度 320 时自动吸附等宽并生成标注
    const resE = snapResize(
      { x: 100, y: 120, w: 316, h: 200 },
      'e',
      [peerNear, peerFar, peerHidden],
      1920,
      1080,
      { threshold: 8 }
    );
    expect(resE.x).toBe(100);
    expect(resE.w).toBe(320);
    expect(resE.sizeGuides).toHaveLength(2);
    expect(resE.sizeGuides[0]).toMatchObject({ axis: 'w', value: 320, source: 'active' });
    // 优先匹配最近的 peerNear (x=520) 而非 peerFar (x=1400)
    expect(resE.sizeGuides[1]).toMatchObject({ axis: 'w', x: 520, value: 320, source: 'peer' });

    // 2. 左侧手柄 w 拖动时应锚定右边线并向左扩展到等宽 320
    const resW = snapResize({ x: 104, y: 120, w: 316, h: 200 }, 'w', [peerNear], 1920, 1080, {
      threshold: 8,
    });
    expect(resW.w).toBe(320);
    expect(resW.x + resW.w).toBe(420); // 右边线 104+316=420 保持固定
    expect(resW.x).toBe(100);

    // 3. 底部手柄 s 接近相邻组件高度 240 时自动吸附等高
    const resS = snapResize({ x: 100, y: 120, w: 280, h: 236 }, 's', [peerNear], 1920, 1080, {
      threshold: 8,
    });
    expect(resS.y).toBe(120);
    expect(resS.h).toBe(240);
    expect(resS.sizeGuides.some((g) => g.axis === 'h' && g.value === 240)).toBe(true);

    // 4. 右下角拖动且右边线接近相邻组件右边线 (520+320=840) 时触发边缘对齐参考线
    const resEdge = snapResize({ x: 520, y: 400, w: 317, h: 160 }, 'se', [peerNear], 1920, 1080, {
      threshold: 8,
    });
    expect(resEdge.w).toBe(320);
    expect(resEdge.x + resEdge.w).toBe(840);
    expect(resEdge.guides).toContainEqual({ axis: 'x', position: 840 });

    // 5. 隐藏组件不应参与缩放吸附
    const resIgnoreHidden = snapResize(
      { x: 100, y: 120, w: 294, h: 200 },
      'e',
      [peerHidden],
      1920,
      1080,
      { threshold: 8 }
    );
    expect(resIgnoreHidden.w).toBe(294);
    expect(resIgnoreHidden.sizeGuides).toHaveLength(0);

    // 6. 开启 keepAspect 等比缩放时，吸附宽度后高度按原比例联动
    const resAspect = snapResize({ x: 100, y: 100, w: 318, h: 159 }, 'se', [peerNear], 1920, 1080, {
      threshold: 8,
      keepAspect: true,
      aspectRatio: 2,
    });
    expect(resAspect.w).toBe(320);
    expect(resAspect.h).toBe(160);
  });
});
