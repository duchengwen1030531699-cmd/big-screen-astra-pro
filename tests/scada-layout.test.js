import { describe, expect, it } from 'vitest';
import { previewFrame, sceneExtent, alignMove, fitCanvas, zoomOffset } from '../src/scada/canvas/layout.ts';

describe('组态编辑器画布布局', () => {
  it('小画布自动放大，大画布等比缩小，使用全部可用空间', () => {
    expect(fitCanvas(1200, 800, 600, 400)).toBe(2);
    expect(fitCanvas(960, 800, 1920, 1080)).toBe(0.5);
    expect(fitCanvas(1200, 540, 1920, 1080)).toBe(0.5);
  });
  const box = { x: 103, y: 87, width: 40, height: 20 };
  const peers = [{ x: 62, y: 190, width: 40, height: 20 }];
  it('控件对齐优先，另一个方向按所选网格吸附', () => {
    expect(alignMove(box, peers, 800, 480, 1, true, true)).toEqual({
      x: 102, y: 80, guides: [{ axis: 'x', position: 102 }],
    });
  });
  it('画布中心线按屏幕距离触发', () => {
    expect(alignMove(box, [], 240, 200, 1, false, true).guides).toHaveLength(2);
    expect(alignMove(box, [], 240, 200, 3, false, true).guides).toHaveLength(0);
  });
  it('关闭吸附时不受网格影响，隐藏网格后仍支持控件吸附', () => {
    expect(alignMove(box, peers, 800, 480, 1, true, false)).toEqual({ x: 103, y: 87, guides: [] });
    expect(alignMove(box, peers, 800, 480, 1, false, true)).toMatchObject({ x: 102, y: 87 });
  });
  it('滚轮缩放保持指针下的场景坐标不动', () => {
    const next = zoomOffset(30, 150, 2);
    expect((150 - next) / 2).toBe(150 - 30);
  });
});

it('保留原始组件范围，并在控件越界时扩展预览和适应窗口的范围', () => {
  expect(sceneExtent({ x: 0, y: 0, width: 800, height: 480 }, 800, 480)).toEqual({
    x: 0, y: 0, width: 800, height: 480,
  });
  expect(sceneExtent({ x: -260, y: -160, width: 1320, height: 790 }, 800, 480)).toEqual({
    x: -268, y: -168, width: 1336, height: 806,
  });
});

describe('组态预览按控件外沿取景', () => {
  it.each([
    [600, 60, 90, 45],
    [-800, 0, 2880, 280],
    [-50, -100, 615, 500],
    [500, -900, 0, 2000],
    [100, 200, 600, 0],
  ])('居中显示并等比留白 (%i, %i, %i, %i)', (x, y, width, height) => {
    const frame = previewFrame({ x, y, width, height }, 1600, 853);
    const box = frame.viewBox;
    expect(frame.width).toBeLessThanOrEqual(1438);
    expect(frame.height).toBeLessThanOrEqual(853 * 0.94 - 64);
    expect(box.x + box.width / 2).toBeCloseTo(x + width / 2);
    expect(box.y + box.height / 2).toBeCloseTo(y + height / 2);
    const scale = frame.width / box.width;
    expect(scale).toBeCloseTo(frame.height / box.height);
    expect(scale).toBeLessThanOrEqual(2.5);
    expect((x - box.x) * scale).toBeGreaterThanOrEqual(24);
    expect((y - box.y) * scale).toBeGreaterThanOrEqual(24);
  });

  it('平移同一组控件不改变预览尺寸', () => {
    const box = { x: 0, y: 0, width: 90, height: 45 };
    const { width, height } = previewFrame(box, 1600, 853);
    expect(previewFrame({ ...box, x: 7500, y: -3200 }, 1600, 853)).toMatchObject({ width, height });
  });
});
