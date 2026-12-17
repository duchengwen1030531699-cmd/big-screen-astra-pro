// @ts-check
/**
 * @fileoverview 大屏画布几何布局工具集。
 * @description 提供多选包络盒计算、智能参考线吸附、对齐、等距分布、等比/自由缩放以及播放器视口适配比例计算。
 */

/** @typedef {import('../types/astra.d.ts').AstraNode} AstraNode */
/** @typedef {import('../types/astra.d.ts').AstraRect} AstraRect */
/** @typedef {import('../types/astra.d.ts').AstraGuide} AstraGuide */
/** @typedef {import('../types/astra.d.ts').AstraSnapResult} AstraSnapResult */
/** @typedef {import('../types/astra.d.ts').AstraSizeGuide} AstraSizeGuide */
/** @typedef {import('../types/astra.d.ts').AstraResizeSnapResult} AstraResizeSnapResult */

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
 * 计算两个矩形中心点之间的欧几里得距离，用于等宽/等高多候选时优先匹配最近相邻组件。
 * @param {AstraRect} a
 * @param {AstraRect} b
 * @returns {number}
 */
function centerDistance(a, b) {
  return Math.hypot(a.x + a.w / 2 - (b.x + b.w / 2), a.y + a.h / 2 - (b.y + b.h / 2));
}

/**
 * 单轴缩放吸附计算：同时评估边缘/中线对齐与相邻组件等宽/等高匹配。
 * @param {{
 *   pos: number,
 *   size: number,
 *   anchorStart: boolean,
 *   anchorEnd: boolean,
 *   canvasSize: number,
 *   peers: Pick<AstraNode, 'x' | 'y' | 'w' | 'h' | 'visible'>[],
 *   rect: AstraRect,
 *   posKey: 'x' | 'y',
 *   sizeKey: 'w' | 'h',
 *   threshold: number,
 *   minSize: number,
 * }} params
 * @returns {{ pos: number, size: number, diff: number, kind: 'none' | 'edge' | 'size', guidePos?: number, matchedPeer?: AstraRect }}
 */
function snapResizeAxis({
  pos,
  size,
  anchorStart,
  anchorEnd,
  canvasSize,
  peers,
  rect,
  posKey,
  sizeKey,
  threshold,
  minSize,
}) {
  if (!anchorStart && !anchorEnd) {
    return { pos, size, diff: Infinity, kind: 'none' };
  }
  const fixedEnd = pos + size;
  const movingEdge = anchorEnd ? pos + size : pos;
  /** @type {{ pos: number, size: number, diff: number, dist: number, kind: 'edge' | 'size', guidePos?: number, matchedPeer?: AstraRect } | null} */
  let best = null;

  const consider = (candidate) => {
    if (candidate.diff >= threshold || candidate.size < minSize) return;
    if (
      !best ||
      candidate.diff + 0.5 < best.diff ||
      (Math.abs(candidate.diff - best.diff) <= 0.5 && candidate.dist < best.dist)
    ) {
      best = candidate;
    }
  };

  for (const target of [0, canvasSize / 2, canvasSize]) {
    const nextSize = anchorEnd ? target - pos : fixedEnd - target;
    consider({
      pos: anchorEnd ? pos : target,
      size: nextSize,
      diff: Math.abs(movingEdge - target),
      dist: Infinity,
      kind: 'edge',
      guidePos: target,
    });
  }

  for (const peer of peers) {
    const dist = centerDistance(rect, peer);
    const pStart = peer[posKey];
    const pSize = peer[sizeKey];
    for (const target of [pStart, pStart + pSize / 2, pStart + pSize]) {
      const nextSize = anchorEnd ? target - pos : fixedEnd - target;
      consider({
        pos: anchorEnd ? pos : target,
        size: nextSize,
        diff: Math.abs(movingEdge - target),
        dist,
        kind: 'edge',
        guidePos: target,
      });
    }
    consider({
      pos: anchorEnd ? pos : fixedEnd - pSize,
      size: pSize,
      diff: Math.abs(size - pSize),
      dist,
      kind: 'size',
      matchedPeer: peer,
    });
  }

  return best || { pos, size, diff: Infinity, kind: 'none' };
}

/**
 * 计算组件调整大小（Resize）时的智能吸附结果：同时支持边缘/中心对齐吸附与相邻组件等宽/等高自动匹配。
 * @param {AstraRect} rect 依据当前指针偏移计算出的原始矩形
 * @param {string} handle 拖拽方向手柄（`nw` / `n` / `ne` / `e` / `se` / `s` / `sw` / `w`）
 * @param {Pick<AstraNode, 'x' | 'y' | 'w' | 'h' | 'visible'>[]} others 画布上其余未参与缩放的组件
 * @param {number} width 画布总宽度
 * @param {number} height 画布总高度
 * @param {{ threshold?: number, minSize?: number, keepAspect?: boolean, aspectRatio?: number }} [options={}]
 * @returns {AstraResizeSnapResult}
 */
export function snapResize(rect, handle, others, width, height, options = {}) {
  const threshold = options.threshold ?? 8;
  const minSize = options.minSize ?? 24;
  const keepAspect = !!options.keepAspect;
  const aspectRatio = options.aspectRatio || rect.w / Math.max(1, rect.h);
  const peers = others.filter((n) => n.visible !== false);

  const hasW = handle.includes('w');
  const hasE = handle.includes('e');
  const hasN = handle.includes('n');
  const hasS = handle.includes('s');

  const snapX = snapResizeAxis({
    pos: rect.x,
    size: rect.w,
    anchorStart: hasW,
    anchorEnd: hasE,
    canvasSize: width,
    peers,
    rect,
    posKey: 'x',
    sizeKey: 'w',
    threshold,
    minSize,
  });

  const snapY = snapResizeAxis({
    pos: rect.y,
    size: rect.h,
    anchorStart: hasN,
    anchorEnd: hasS,
    canvasSize: height,
    peers,
    rect,
    posKey: 'y',
    sizeKey: 'h',
    threshold,
    minSize,
  });

  let x = snapX.pos;
  let w = snapX.size;
  let y = snapY.pos;
  let h = snapY.size;
  let useXGuide = snapX.kind !== 'none';
  let useYGuide = snapY.kind !== 'none';

  if (keepAspect && (hasW || hasE) && (hasN || hasS)) {
    const rightAnchor = rect.x + rect.w;
    const bottomAnchor = rect.y + rect.h;
    if (useXGuide && (!useYGuide || snapX.diff <= snapY.diff)) {
      h = Math.max(minSize, w / aspectRatio);
      w = h * aspectRatio;
      x = hasW ? rightAnchor - w : rect.x;
      y = hasN ? bottomAnchor - h : rect.y;
      useYGuide = false;
    } else if (useYGuide) {
      w = Math.max(minSize, h * aspectRatio);
      h = w / aspectRatio;
      x = hasW ? rightAnchor - w : rect.x;
      y = hasN ? bottomAnchor - h : rect.y;
      useXGuide = false;
    }
  }

  /** @type {AstraGuide[]} */
  const guides = [];
  if (useXGuide && snapX.kind === 'edge' && snapX.guidePos !== undefined) {
    guides.push({ axis: 'x', position: snapX.guidePos });
  }
  if (useYGuide && snapY.kind === 'edge' && snapY.guidePos !== undefined) {
    guides.push({ axis: 'y', position: snapY.guidePos });
  }

  /** @type {AstraSizeGuide[]} */
  const sizeGuides = [];
  const findNearestEqualPeer = (sizeKey, targetVal) => {
    let hit = null;
    let bestDist = Infinity;
    for (const p of peers) {
      if (Math.abs(p[sizeKey] - targetVal) < 0.5) {
        const d = centerDistance({ x, y, w, h }, p);
        if (d < bestDist) {
          bestDist = d;
          hit = p;
        }
      }
    }
    return hit;
  };

  const matchedWPeer =
    useXGuide && snapX.kind === 'size'
      ? snapX.matchedPeer
      : hasW || hasE
        ? findNearestEqualPeer('w', w)
        : null;
  if (matchedWPeer) {
    sizeGuides.push(
      { axis: 'w', x, y: y + h + 8, length: w, value: Math.round(w), source: 'active' },
      {
        axis: 'w',
        x: matchedWPeer.x,
        y: matchedWPeer.y + matchedWPeer.h + 8,
        length: matchedWPeer.w,
        value: Math.round(matchedWPeer.w),
        source: 'peer',
      }
    );
  }

  const matchedHPeer =
    useYGuide && snapY.kind === 'size'
      ? snapY.matchedPeer
      : hasN || hasS
        ? findNearestEqualPeer('h', h)
        : null;
  if (matchedHPeer) {
    sizeGuides.push(
      { axis: 'h', x: x + w + 8, y, length: h, value: Math.round(h), source: 'active' },
      {
        axis: 'h',
        x: matchedHPeer.x + matchedHPeer.w + 8,
        y: matchedHPeer.y,
        length: matchedHPeer.h,
        value: Math.round(matchedHPeer.h),
        source: 'peer',
      }
    );
  }

  return { x, y, w, h, guides, sizeGuides };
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

/** The dashboard scales the grid with its parent. Fixed viewports paint in screen pixels. */
export function editorGridStyle(scale, fixedViewport = false) {
  const inv = 1 / Math.max(0.06, scale);
  const unit = fixedViewport ? scale : 1;
  const major = 100 * unit;
  const minor = (scale < 0.35 ? 50 : 20) * unit;
  return {
    '--grid-major-w': Math.max(1, +(1.25 * inv).toFixed(2)) * unit + 'px',
    '--grid-minor-w': Math.max(1, +(0.9 * inv).toFixed(2)) * unit + 'px',
    backgroundSize: [major, major, minor, minor].map((n) => n + 'px ' + n + 'px').join(', '),
  };
}
