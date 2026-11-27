// @ts-check
/**
 * @fileoverview 大屏画布几何布局工具集。
 * @description 提供多选包络盒计算、智能参考线吸附、对齐、等距分布、等比/自由缩放以及播放器视口适配比例计算。
 */

/** @typedef {import('../types/astra.d.ts').AstraNode} AstraNode */
/** @typedef {import('../types/astra.d.ts').AstraRect} AstraRect */
/** @typedef {import('../types/astra.d.ts').AstraGuide} AstraGuide */
/** @typedef {import('../types/astra.d.ts').AstraSnapResult} AstraSnapResult */

/**
 * 计算一组画布组件的最小外接矩形包络盒。
 * @param {Pick<AstraNode, 'x' | 'y' | 'w' | 'h'>[]} nodes 选中的组件集合
 * @returns {AstraRect | null} 外接矩形；当列表为空时返回 null
 */
export function bounds(nodes) {
  if (!nodes.length) return null;
  const x = Math.min(...nodes.map((n) => n.x)),
    y = Math.min(...nodes.map((n) => n.y));
  return {
    x,
    y,
    w: Math.max(...nodes.map((n) => n.x + n.w)) - x,
    h: Math.max(...nodes.map((n) => n.y + n.h)) - y,
  };
}

/**
 * 计算拖拽过程中的边缘/中心智能吸附位置与辅助参考线。
 * @param {AstraRect} rect 当前拖拽目标的实时矩形
 * @param {Pick<AstraNode, 'x' | 'y' | 'w' | 'h' | 'visible'>[]} others 画布上其余未参与拖拽的组件
 * @param {number} width 画布总宽度
 * @param {number} height 画布总高度
 * @param {boolean} [grid=true] 是否开启 20px 栅格取整吸附
 * @param {number} [threshold=7] 参考线吸附触发阈值（画布坐标像素）
 * @returns {AstraSnapResult}
 */
export function snapPosition(rect, others, width, height, grid = true, threshold = 7) {
  /** @type {AstraGuide[]} */
  const guides = [];
  const xs = [0, width / 2, width],
    ys = [0, height / 2, height];
  for (const n of others) {
    if (!n.visible) continue;
    xs.push(n.x, n.x + n.w / 2, n.x + n.w);
    ys.push(n.y, n.y + n.h / 2, n.y + n.h);
  }
  let x = grid ? Math.round(rect.x / 20) * 20 : rect.x,
    y = grid ? Math.round(rect.y / 20) * 20 : rect.y,
    dx = threshold + 1,
    dy = threshold + 1;
  for (const edge of [0, rect.w / 2, rect.w])
    for (const target of xs) {
      const diff = Math.abs(rect.x + edge - target);
      if (diff < dx && diff < threshold) {
        dx = diff;
        x = target - edge;
        guides[0] = { axis: 'x', position: target };
      }
    }
  for (const edge of [0, rect.h / 2, rect.h])
    for (const target of ys) {
      const diff = Math.abs(rect.y + edge - target);
      if (diff < dy && diff < threshold) {
        dy = diff;
        y = target - edge;
        guides[1] = { axis: 'y', position: target };
      }
    }
  return { x, y, guides: guides.filter(Boolean) };
}

/**
 * 按指定方式对齐选中的组件（单个组件相对画布对齐，多个组件相对整体包络盒对齐）。
 * @param {Pick<AstraNode, 'x' | 'y' | 'w' | 'h'>[]} nodes 待对齐组件列表
 * @param {'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom'} mode 对齐模式
 * @param {{ width: number, height: number }} canvas 画布尺寸对象
 * @returns {void}
 */
export function alignNodes(nodes, mode, canvas) {
  if (nodes.length < 1) return;
  const b = nodes.length === 1 ? { x: 0, y: 0, w: canvas.width, h: canvas.height } : bounds(nodes);
  if (!b) return;
  for (const n of nodes) {
    if (mode === 'left') n.x = b.x;
    if (mode === 'center') n.x = b.x + (b.w - n.w) / 2;
    if (mode === 'right') n.x = b.x + b.w - n.w;
    if (mode === 'top') n.y = b.y;
    if (mode === 'middle') n.y = b.y + (b.h - n.h) / 2;
    if (mode === 'bottom') n.y = b.y + b.h - n.h;
  }
}

/**
 * 沿指定坐标轴对三个及以上组件进行等间距分布排列。
 * @param {Pick<AstraNode, 'x' | 'y' | 'w' | 'h'>[]} nodes 待分布组件列表（至少 3 个）
 * @param {'x' | 'y'} axis 分布轴向
 * @returns {void}
 */
export function distributeNodes(nodes, axis) {
  if (nodes.length < 3) return;
  const sorted = [...nodes].sort((a, b) => a[axis] - b[axis]),
    size = axis === 'x' ? 'w' : 'h',
    first = sorted[0][axis],
    last = sorted.at(-1)[axis] + sorted.at(-1)[size],
    gap = (last - first - sorted.reduce((s, n) => s + n[size], 0)) / (sorted.length - 1);
  let p = first;
  for (const n of sorted) {
    n[axis] = p;
    p += n[size] + gap;
  }
}

/**
 * 按选区外接框缩放前后比例同步更新内部各组件的位置与宽高（最小保留 20px）。
 * @param {Pick<AstraNode, 'x' | 'y' | 'w' | 'h'>[]} nodes 被缩放的组件数组
 * @param {AstraRect} original 缩放前的原始外接矩形
 * @param {AstraRect} next 缩放后的目标外接矩形
 * @returns {void}
 */
export function scaleSelection(nodes, original, next) {
  const sx = next.w / original.w,
    sy = next.h / original.h;
  for (const n of nodes) {
    n.x = next.x + (n.x - original.x) * sx;
    n.y = next.y + (n.y - original.y) * sy;
    n.w = Math.max(20, n.w * sx);
    n.h = Math.max(20, n.h * sy);
  }
}

/**
 * 计算大屏画布在目标视口尺寸下按照指定填充模式的 XY 缩放倍率。
 * @param {number} w 设计稿宽度
 * @param {number} h 设计稿高度
 * @param {number} availableW 容器可用宽度
 * @param {number} availableH 容器可用高度
 * @param {'contain' | 'cover' | 'width' | 'stretch'} [mode='contain'] 适配模式
 * @returns {{ x: number, y: number }}
 */
export function fitScale(w, h, availableW, availableH, mode = 'contain') {
  if (mode === 'stretch') return { x: availableW / w, y: availableH / h };
  const s =
    mode === 'cover'
      ? Math.max(availableW / w, availableH / h)
      : mode === 'width'
        ? availableW / w
        : Math.min(availableW / w, availableH / h);
  return { x: s, y: s };
}
