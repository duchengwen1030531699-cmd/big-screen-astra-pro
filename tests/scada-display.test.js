import { expect, it, vi } from 'vitest';
import { createRenderer, h, nextTick, ref, ssrContextKey } from 'vue';
import { provideSources, useSourceRuntime } from '../src/data/runtime.js';
import DisplayCanvas from '../src/scada/components/DisplayCanvas.vue';
import { renderSvg } from '../src/scada/svg.ts';
import { effects } from '../src/scada/library/rules.ts';

vi.mock('../src/scada/svg.ts', () => ({ renderSvg: vi.fn() }));
vi.mock('../src/scada/library/rules.ts', async (load) => ({
  ...(await load()),
  effects: vi.fn(),
}));

it('大屏预览先挂载，首包和后续推送驱动文本、开关、告警与独立效果字段', async () => {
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
  class TextElement {
    localName = 'text';
    style = {};
    textContent = '等待数据';
    getAttribute() {
      return null;
    }
  }
  vi.stubGlobal('SVGElement', TextElement);
  const text = new TextElement();
  renderSvg.mockReturnValue(new Map([['rpm', text]]));
  const readings = [];
  effects.mockReturnValue({
    update(value, alarm, getValue, { power }) {
      readings.push([value, power, alarm, getValue({ field: 'running' })]);
    },
    interactiveTargets: () => [],
    dispose: noop,
  });
  const view = {
    type: 'svg',
    svgControls: {
      rpm: {
        sourceId: 's',
        field: 'devices[id=P01].rpm',
        transform: { scale: 2 },
        powerSourceId: 's',
        powerField: 'enabled',
        rules: { alarmSourceId: 's', alarmField: 'fault' },
      },
    },
  };
  let runtime;
  // Vitest compiles the SFC for SSR in Node. Mount its setup with just the SVG host.
  const Canvas = { ...DisplayCanvas, render: () => h('div', { ref: 'stage' }) };
  const app = createApp({
    setup() {
      runtime = useSourceRuntime(ref([{ id: 's', kind: 'host' }]), ref({}), ref(true));
      provideSources(runtime, null);
      return () => h(Canvas, { view, fill: true });
    },
  });
  app.provide(ssrContextKey, {});
  try {
    app.mount({});
    await nextTick();
    expect(text.textContent).toBe('等待数据');
    for (const rpm of [21, 0, 31]) {
      const running = rpm > 0;
      runtime.publish('s', {
        devices: [{ id: 'P01', rpm }],
        enabled: running,
        fault: !running,
        running,
      });
      await nextTick();
      expect(text.textContent).toBe(String(rpm * 2));
      expect(readings.at(-1)).toEqual([rpm * 2, running, !running, running]);
    }
  } finally {
    app.unmount();
    vi.unstubAllGlobals();
  }
});
