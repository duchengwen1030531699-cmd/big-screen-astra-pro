<script setup>
import { computed, ref, watch } from 'vue';
import { Workflow } from 'lucide-vue-next';
import DisplayCanvas from '../../scada/components/DisplayCanvas.vue';
import { isSvgView } from '../../scada/project.ts';
import '../../scada/styles/scada-scope.css';

const props = defineProps({
  node: Object,
  rows: Array,
  theme: Object,
  playing: Boolean,
  interactive: Boolean,
});

const emit = defineEmits(['action']);

const localViewId = ref('');

watch(
  () => props.node?.props?.scadaViewId,
  (next) => {
    localViewId.value = next || '';
  },
  { immediate: true }
);

const scadaProject = computed(() => props.node?.props?.scadaProject || null);
const svgViews = computed(() => (scadaProject.value?.hmi?.views || []).filter(isSvgView));

const activeView = computed(() => {
  if (!svgViews.value.length) return null;
  const targetId = localViewId.value || props.node?.props?.scadaViewId;
  if (targetId) {
    const matched = svgViews.value.find((v) => v.id === targetId || v.name === targetId);
    if (matched) return matched;
  }
  const startId = scadaProject.value?.hmi?.layout?.start;
  if (startId) {
    const startView = svgViews.value.find((v) => v.id === startId || v.name === startId);
    if (startView) return startView;
  }
  return svgViews.value[0];
});

const hasSvgElements = computed(() => {
  const view = activeView.value;
  if (!view) return false;
  if (view.profile?.bgImage) return true;
  if (view.items && Object.keys(view.items).length > 0) return true;
  if (view.svgControls && Object.keys(view.svgControls).length > 0) return true;
  const svg = String(view.svgcontent || '');
  return /<(rect|circle|ellipse|line|polyline|polygon|path|text|image|use)\b/i.test(svg);
});

const hostData = computed(() => {
  const rows = Array.isArray(props.rows) ? props.rows : [];
  if (!rows.length) return undefined;
  const out = {};
  const first = rows[0];
  if (first && typeof first === 'object') {
    for (const [k, v] of Object.entries(first)) {
      if (v == null || ['string', 'number', 'boolean'].includes(typeof v)) {
        out[k] = v;
      }
    }
  }
  for (const row of rows) {
    if (row && typeof row.name === 'string' && row.name && 'value' in row) {
      out[row.name] = row.value;
    }
  }
  return out;
});

function handleNavigate(id) {
  if (svgViews.value.some((v) => v.id === id)) {
    localViewId.value = id;
    emit('action', 'navigate', { viewId: id });
  }
}
</script>

<template>
  <div class="aw-scada-widget">
    <div v-if="activeView" class="aw-scada-display">
      <DisplayCanvas
        :view="activeView"
        :project="scadaProject"
        :fill="true"
        :transparent-bg="Boolean(node?.props?.scadaTransparentBg)"
        :interactive="Boolean(interactive && node?.props?.scadaInteractive !== false)"
        :host-data="hostData"
        @navigate="handleNavigate"
      />
      <div v-if="!hasSvgElements" class="aw-scada-empty-overlay">
        <Workflow :size="26" :stroke-width="1.6" />
        <strong>{{ activeView.name || '工业组态画面' }}</strong>
        <span>点击顶部「组态编辑」开始绘制流程图元</span>
      </div>
    </div>
    <div v-else class="aw-scada-placeholder">
      <span class="aw-scada-placeholder-icon">
        <Workflow :size="28" :stroke-width="1.6" />
      </span>
      <strong>工业组态画布</strong>
      <small>点击上方「组态编辑」或右侧属性栏进入组态编辑器</small>
    </div>
  </div>
</template>

<style scoped>
.aw-scada-widget {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.aw-scada-display {
  position: relative;
  width: 100%;
  height: 100%;
  flex: 1;
  min-height: 0;
}

.aw-scada-empty-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--aw-accent, #38bdf8);
  text-align: center;
  padding: 16px;
}

.aw-scada-empty-overlay strong {
  font-size: 14px;
  font-weight: 600;
  color: var(--aw-text, #e2eef8);
}

.aw-scada-empty-overlay span {
  font-size: 12px;
  color: var(--aw-muted, #8fa9c2);
}

.aw-scada-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px;
  text-align: center;
  background:
    radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.12), transparent 62%),
    rgba(8, 18, 29, 0.72);
  color: var(--aw-text, #e2eef8);
}

.aw-scada-placeholder-icon {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: var(--aw-accent, #38bdf8);
}

.aw-scada-placeholder strong {
  font-size: 15px;
  font-weight: 600;
}

.aw-scada-placeholder small {
  font-size: 12px;
  color: var(--aw-muted, #8fa9c2);
  line-height: 1.5;
}
</style>
