<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import ScreenCanvas from './ScreenCanvas.vue';
import { bounds, snapPosition, snapResize, scaleSelection } from '../layout.js';
const props = defineProps({
  project: Object,
  selectedIds: Array,
  playing: Boolean,
  assets: Object,
  readonly: Boolean,
});
const emit = defineEmits([
  'select',
  'selection',
  'record',
  'add',
  'transaction-start',
  'transaction-end',
  'transaction-cancel',
  'context-menu',
]);
const viewport = ref(),
  stage = ref(),
  viewportSize = ref({ width: 0, height: 0 }),
  scale = ref(0.4),
  zoom = ref(1),
  guides = ref([]),
  sizeGuides = ref([]),
  marquee = ref(null),
  space = ref(false),
  hand = ref(false),
  panning = ref(false);
let observer,
  drag = null,
  raf,
  pending,
  clickCanvas = false,
  pendingMovePointerId = null,
  /** 标记是否已开启拖拽/缩放历史事务，防止跨节点拖拽或中途卸载泄漏事务状态 */
  transactionActive = false;

function clearTextSelection() {
  try {
    window.getSelection?.()?.removeAllRanges?.();
  } catch {}
}

function setCanvasDragging(active) {
  if (typeof document !== 'undefined') {
    document.body?.classList?.toggle('aw-canvas-dragging', !!active);
  }
}

function startDragTransaction(label) {
  if (transactionActive) return;
  transactionActive = true;
  emit('transaction-start', label);
}

function endDragTransaction() {
  if (!transactionActive) return false;
  transactionActive = false;
  emit('transaction-end');
  return true;
}

function cancelDragTransaction() {
  if (!transactionActive) return;
  transactionActive = false;
  emit('transaction-cancel');
}
const selected = computed(() =>
    props.project.nodes.filter((n) => props.selectedIds.includes(n.id) && n.visible)
  ),
  box = computed(() => bounds(selected.value));
const rulerX = computed(() =>
    Array.from({ length: Math.ceil(props.project.width / 100) + 1 }, (_, i) => i * 100)
  ),
  rulerY = computed(() =>
    Array.from({ length: Math.ceil(props.project.height / 100) + 1 }, (_, i) => i * 100)
  );
const originX = computed(() =>
    Math.max(44, (viewportSize.value.width - props.project.width * scale.value) / 2)
  ),
  originY = computed(() =>
    Math.max(48, (viewportSize.value.height - props.project.height * scale.value) / 2)
  );
const gridStyle = computed(() => {
  const inv = 1 / Math.max(0.06, scale.value);
  const minorStep = scale.value < 0.35 ? 50 : 20;
  return {
    '--grid-major-w': Math.max(1, +(1.25 * inv).toFixed(2)) + 'px',
    '--grid-minor-w': Math.max(1, +(0.9 * inv).toFixed(2)) + 'px',
    backgroundSize: `100px 100px, 100px 100px, ${minorStep}px ${minorStep}px, ${minorStep}px ${minorStep}px`,
  };
});
function fit() {
  if (!viewport.value) return;
  const r = viewport.value.getBoundingClientRect();
  viewportSize.value = { width: viewport.value.clientWidth, height: viewport.value.clientHeight };
  scale.value =
    Math.max(
      0.06,
      Math.min((r.width - 88) / props.project.width, (r.height - 100) / props.project.height)
    ) * zoom.value;
}
function at(e) {
  const r = stage.value.getBoundingClientRect();
  return { x: (e.clientX - r.left) / scale.value, y: (e.clientY - r.top) / scale.value };
}
function panDown(e) {
  if (e.button === 1 || space.value || hand.value) {
    e.preventDefault();
    clearTextSelection();
    setCanvasDragging(true);
    drag = {
      kind: 'pan',
      x: e.clientX,
      y: e.clientY,
      left: viewport.value.scrollLeft,
      top: viewport.value.scrollTop,
    };
    panning.value = true;
    viewport.value.setPointerCapture(e.pointerId);
    return true;
  }
  return false;
}
function nodeDown(node, e) {
  if (panDown(e) || e.button !== 0) return;
  if (props.readonly) return;
  e.stopPropagation();
  if (node.locked) return;
  clearTextSelection();
  pendingMovePointerId = e.pointerId;
  emit('select', node, e.shiftKey || e.metaKey || e.ctrlKey);
  nextTick(() => {
    if (pendingMovePointerId !== e.pointerId) return;
    pendingMovePointerId = null;
    const group = props.project.nodes.filter((n) => props.selectedIds.includes(n.id) && !n.locked),
      rect = bounds(group);
    if (!rect) return;
    drag = {
      kind: 'move',
      point: at(e),
      box: { ...rect },
      original: group.map((n) => ({ id: n.id, x: n.x, y: n.y, w: n.w, h: n.h })),
    };
    startDragTransaction('移动组件');
    setCanvasDragging(true);
    try {
      viewport.value?.setPointerCapture(e.pointerId);
    } catch {}
  });
}
function canvasDown(e) {
  if (panDown(e) || e.button !== 0) return;
  if (props.readonly) return;
  if (e.target.closest('.aw-screen-widget,.aw-selection')) return;
  clearTextSelection();
  setCanvasDragging(true);
  const p = at(e);
  clickCanvas = true;
  drag = { kind: 'marquee', point: p, extend: e.shiftKey, previous: [...props.selectedIds] };
  if (!e.shiftKey) emit('selection', []);
  marquee.value = { x: p.x, y: p.y, w: 0, h: 0 };
  viewport.value.setPointerCapture(e.pointerId);
}
function resizeDown(e, handle) {
  if (props.readonly) return;
  e.preventDefault();
  e.stopPropagation();
  if (!box.value) return;
  clearTextSelection();
  setCanvasDragging(true);
  drag = {
    kind: 'resize',
    handle,
    point: at(e),
    box: { ...box.value },
    original: selected.value
      .filter((n) => !n.locked)
      .map((n) => ({ id: n.id, x: n.x, y: n.y, w: n.w, h: n.h })),
  };
  startDragTransaction('缩放组件');
  viewport.value.setPointerCapture(e.pointerId);
}

/** 开始拖动单选组件上方旋转手柄，进入可撤销旋转事务 */
function rotateDown(e) {
  if (props.readonly || selected.value.length !== 1) return;
  const node = selected.value[0];
  if (node.locked) return;
  e.preventDefault();
  e.stopPropagation();
  clearTextSelection();
  setCanvasDragging(true);
  const cx = node.x + node.w / 2;
  const cy = node.y + node.h / 2;
  const p = at(e);
  drag = {
    kind: 'rotate',
    nodeId: node.id,
    cx,
    cy,
    startAngle: Math.atan2(p.y - cy, p.x - cx),
    initialRotation: Number(node.rotation || 0),
  };
  startDragTransaction('旋转组件');
  viewport.value.setPointerCapture(e.pointerId);
}

/** 响应画布或组件上的右键菜单事件，未选中目标组件时先自动单选 */
function stageContextMenu(e) {
  if (props.readonly) return;
  const widget = e.target.closest?.('[data-node-id]');
  if (widget) {
    const id = widget.getAttribute('data-node-id');
    const node = props.project.nodes.find((n) => n.id === id);
    if (node && !props.selectedIds.includes(id) && !node.locked) {
      emit('selection', [id]);
    }
  }
  emit('context-menu', { x: e.clientX, y: e.clientY, hasTarget: !!widget });
}
function applyMove(e) {
  if (!drag) return;
  if (drag.kind === 'pan') {
    viewport.value.scrollLeft = drag.left - (e.clientX - drag.x);
    viewport.value.scrollTop = drag.top - (e.clientY - drag.y);
    return;
  }
  const p = at(e),
    dx = p.x - (drag.point?.x ?? 0),
    dy = p.y - (drag.point?.y ?? 0);
  if (drag.kind === 'rotate') {
    const target = props.project.nodes.find((n) => n.id === drag.nodeId);
    if (!target) return;
    const deltaDeg = ((Math.atan2(p.y - drag.cy, p.x - drag.cx) - drag.startAngle) * 180) / Math.PI;
    let nextDeg = drag.initialRotation + deltaDeg;
    nextDeg = e.shiftKey ? Math.round(nextDeg / 15) * 15 : Math.round(nextDeg);
    while (nextDeg > 180) nextDeg -= 360;
    while (nextDeg < -180) nextDeg += 360;
    target.rotation = nextDeg;
    return;
  }
  if (drag.kind === 'marquee') {
    marquee.value = {
      x: Math.min(p.x, drag.point.x),
      y: Math.min(p.y, drag.point.y),
      w: Math.abs(dx),
      h: Math.abs(dy),
    };
    return;
  }
  const originals = drag.original,
    items = props.project.nodes.filter((n) => originals.some((o) => o.id === n.id));
  if (drag.kind === 'move') {
    sizeGuides.value = [];
    let x = drag.box.x + dx,
      y = drag.box.y + dy;
    if (props.project.snap && !e.altKey) {
      const snap = snapPosition(
        { ...drag.box, x, y },
        props.project.nodes.filter((n) => !originals.some((o) => o.id === n.id)),
        props.project.width,
        props.project.height,
        props.project.grid,
        8 / scale.value
      );
      x = snap.x;
      y = snap.y;
      guides.value = snap.guides;
    } else guides.value = [];
    for (const n of items) {
      const o = originals.find((o) => o.id === n.id);
      n.x = Math.round(o.x + x - drag.box.x);
      n.y = Math.round(o.y + y - drag.box.y);
    }
  }
  if (drag.kind === 'resize') {
    const b = drag.box,
      h = drag.handle;
    let x = b.x,
      y = b.y,
      w = b.w,
      hgt = b.h;
    if (h.includes('e')) w = Math.max(24, b.w + dx);
    if (h.includes('s')) hgt = Math.max(24, b.h + dy);
    if (h.includes('w')) {
      w = Math.max(24, b.w - dx);
      x = b.x + b.w - w;
    }
    if (h.includes('n')) {
      hgt = Math.max(24, b.h - dy);
      y = b.y + b.h - hgt;
    }
    if (e.shiftKey) {
      const ratio = b.w / b.h;
      if (Math.abs(dx) > Math.abs(dy)) hgt = w / ratio;
      else w = hgt * ratio;
      if (h.includes('w')) x = b.x + b.w - w;
      if (h.includes('n')) y = b.y + b.h - hgt;
    }
    if (props.project.snap && !e.altKey) {
      const others = props.project.nodes.filter((n) => !originals.some((o) => o.id === n.id));
      const snap = snapResize(
        { x, y, w, h: hgt },
        h,
        others,
        props.project.width,
        props.project.height,
        {
          threshold: 8 / scale.value,
          minSize: 24,
          keepAspect: !!e.shiftKey,
          aspectRatio: b.w / Math.max(1, b.h),
        }
      );
      x = snap.x;
      y = snap.y;
      w = snap.w;
      hgt = snap.h;
      guides.value = snap.guides;
      sizeGuides.value = snap.sizeGuides;
    } else {
      guides.value = [];
      sizeGuides.value = [];
    }
    const clones = originals.map((o) => ({ ...o }));
    scaleSelection(clones, b, { x, y, w, h: hgt });
    for (const n of items) {
      const o = clones.find((o) => o.id === n.id);
      Object.assign(n, {
        x: Math.round(o.x),
        y: Math.round(o.y),
        w: Math.round(o.w),
        h: Math.round(o.h),
      });
    }
  }
}
function move(e) {
  if (!drag) return;
  pending = { clientX: e.clientX, clientY: e.clientY, altKey: e.altKey, shiftKey: e.shiftKey };
  if (!raf)
    raf = requestAnimationFrame(() => {
      raf = null;
      applyMove(pending);
    });
}
function finish(e) {
  pendingMovePointerId = null;
  setCanvasDragging(false);
  if (!drag) return;
  if (raf) {
    cancelAnimationFrame(raf);
    raf = null;
    applyMove(pending);
  }
  if (drag.kind === 'marquee') {
    const r = marquee.value,
      ids = props.project.nodes
        .filter(
          (n) =>
            n.visible &&
            !n.locked &&
            n.x < r.x + r.w &&
            n.x + n.w > r.x &&
            n.y < r.y + r.h &&
            n.y + n.h > r.y
        )
        .map((n) => n.id);
    emit('selection', drag.extend ? [...new Set([...drag.previous, ...ids])] : ids);
  } else if (drag.kind !== 'pan') {
    if (!endDragTransaction()) emit('record');
  }
  drag = null;
  guides.value = [];
  sizeGuides.value = [];
  marquee.value = null;
  panning.value = false;
  if (viewport.value?.hasPointerCapture(e.pointerId))
    viewport.value.releasePointerCapture(e.pointerId);
}
function wheel(e) {
  if (e.ctrlKey || e.metaKey) {
    e.preventDefault();
    zoom.value = Math.min(4, Math.max(0.25, zoom.value * (e.deltaY > 0 ? 0.93 : 1.07)));
    fit();
  }
}
function key(e) {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (e.code === 'Space') {
    e.preventDefault();
    space.value = e.type === 'keydown';
  }
}
function drop(e) {
  e.preventDefault();
  if (props.readonly) return;
  const type = e.dataTransfer.getData('astra/component');
  if (type) {
    const p = at(e);
    emit('add', type, p);
  }
}
onMounted(() => {
  observer = new ResizeObserver(fit);
  observer.observe(viewport.value);
  viewport.value.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('keydown', key);
  window.addEventListener('keyup', key);
  fit();
});
watch(
  () => [props.project.width, props.project.height],
  () => {
    zoom.value = 1;
    fit();
  }
);
onBeforeUnmount(() => {
  pendingMovePointerId = null;
  setCanvasDragging(false);
  cancelDragTransaction();
  cancelAnimationFrame(raf);
  observer?.disconnect();
  viewport.value?.removeEventListener('wheel', wheel);
  window.removeEventListener('keydown', key);
  window.removeEventListener('keyup', key);
});
function changeZoom(delta) {
  zoom.value = Math.max(0.25, Math.min(4, zoom.value + delta));
  fit();
}
defineExpose({
  fit() {
    zoom.value = 1;
    fit();
  },
  changeZoom,
  hand,
});
</script>
<template>
  <div class="aw-editor-region">
    <div class="aw-ruler-corner" aria-hidden="true">px</div>
    <div class="aw-ruler-h">
      <span v-for="x in rulerX" :key="x" :style="{ left: originX + x * scale + 'px' }">{{
        x
      }}</span>
    </div>
    <div class="aw-ruler-v">
      <span v-for="y in rulerY" :key="y" :style="{ top: originY + y * scale + 'px' }">{{ y }}</span>
    </div>
    <div
      ref="viewport"
      class="aw-canvas-viewport"
      :class="{ panning: space || hand || panning }"
      @pointerdown="canvasDown"
      @pointermove="move"
      @pointerup="finish"
      @pointercancel="finish"
      @selectstart.prevent
      @dragover.prevent
      @drop="drop"
    >
      <div
        class="aw-canvas-space"
        :style="{
          width: Math.max(project.width * scale + 88, 100) + 'px',
          height: Math.max(project.height * scale + 100, 100) + 'px',
        }"
      >
        <div
          ref="stage"
          class="aw-stage"
          :style="{
            width: project.width + 'px',
            height: project.height + 'px',
            left: originX + 'px',
            top: originY + 'px',
            transform: `scale(${scale})`,
          }"
          @contextmenu.prevent="stageContextMenu"
        >
          <ScreenCanvas
            :project="project"
            :playing="playing"
            :assets="assets"
            :selected-ids="selectedIds"
            :interactive="false"
            @node-down="nodeDown"
            @node-double-click="
              (node, e) => {
                e.stopPropagation();
                if (!readonly) emit('selection', [node.id]);
              }
            "
          >
            <div v-if="project.grid" class="aw-editor-grid" :style="gridStyle"></div>
            <div
              v-for="(g, i) in guides"
              :key="i"
              class="aw-alignment-guide"
              :class="g.axis"
              :style="g.axis === 'x' ? { left: g.position + 'px' } : { top: g.position + 'px' }"
            ></div>
            <div
              v-for="(sg, i) in sizeGuides"
              :key="'sg-' + i"
              class="aw-size-guide"
              :class="[sg.axis, sg.source]"
              :style="{
                left: sg.x + 'px',
                top: sg.y + 'px',
                width: sg.axis === 'w' ? sg.length + 'px' : undefined,
                height: sg.axis === 'h' ? sg.length + 'px' : undefined,
                '--handle-scale': 1 / scale,
              }"
            >
              <span>{{ sg.axis === 'w' ? '等宽 ' : '等高 ' }}{{ sg.value }}</span>
            </div>
            <div
              v-if="box"
              class="aw-selection"
              :style="{
                left: box.x + 'px',
                top: box.y + 'px',
                width: box.w + 'px',
                height: box.h + 'px',
                '--handle-scale': 1 / scale,
              }"
            >
              <span class="aw-selection-label"
                >{{ selected.length > 1 ? selected.length + ' 个组件' : selected[0]?.name }}
                <i>{{ Math.round(box.w) }} × {{ Math.round(box.h) }}</i></span
              ><button
                v-if="selected.length === 1 && !selected[0]?.locked"
                class="aw-rotate-handle"
                aria-label="旋转组件"
                title="拖动旋转（按住 Shift 按 15° 步进）"
                @pointerdown="rotateDown($event)"
              ></button
              ><button
                v-for="handle in ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']"
                :key="handle"
                class="aw-resize-handle"
                :class="handle"
                :aria-label="'从' + handle + '方向缩放'"
                @pointerdown="resizeDown($event, handle)"
              ></button>
            </div>
            <div
              v-if="marquee"
              class="aw-marquee"
              :style="{
                left: marquee.x + 'px',
                top: marquee.y + 'px',
                width: marquee.w + 'px',
                height: marquee.h + 'px',
              }"
            ></div>
          </ScreenCanvas>
        </div>
      </div>
    </div>
    <div class="aw-canvas-floating">
      <span><i></i>{{ project.width }} × {{ project.height }}</span>
      <div>
        <button aria-label="缩小画布" @click="changeZoom(-0.25)">−</button
        ><button
          class="zoom-value"
          @click="
            zoom = 1;
            fit();
          "
        >
          {{ Math.round(scale * 100) }}%</button
        ><button aria-label="放大画布" @click="changeZoom(0.25)">+</button>
      </div>
      <button
        aria-label="适应画布"
        @click="
          zoom = 1;
          fit();
        "
      >
        ⌖
      </button>
    </div>
    <div class="aw-canvas-hint">
      拖拽组件开始设计 <span>·</span> Shift 多选 <span>·</span> Space 拖动画布
    </div>
  </div>
</template>
