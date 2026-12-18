<script setup>
import { computed, ref, shallowRef } from 'vue';
import { provideSources, useSourceRuntime } from '../../data/runtime.js';
import { useAstraContext } from '../../sdk/context.js';
import { ConfigProvider as AConfigProvider } from 'ant-design-vue';
import zhCN from 'ant-design-vue/es/locale/zh_CN';
import {
  ArrowLeft,
  ChevronRight,
  LoaderCircle,
  Workflow,
} from 'lucide-vue-next';
import { createDefaultScadaProject, isSvgView } from '../../scada/project.ts';
import { createScadaStore, provideScadaStore } from '../../scada/store.ts';
import EditorView from '../../scada/views/EditorView.vue';
import '../../scada/styles/scada-scope.css';
import './scada-editor-modal.css';

const props = defineProps({
  node: Object,
  theme: Object,
  screenBg: String,
  sources: { type: Array, default: () => [] },
  variables: { type: Object, default: () => ({}) },
});

const emit = defineEmits(['apply', 'save', 'cancel']);

const defaultW = Math.max(1, Math.round(props.node?.w || 1920));
const defaultH = Math.max(1, Math.round(props.node?.h || 1080));

const resolvedScreenBg = computed(() => props.screenBg || props.theme?.bg || '#06141f');

const initialProject =
  props.node?.props?.scadaProject?.hmi?.views?.length
    ? props.node.props.scadaProject
    : createDefaultScadaProject(defaultW, defaultH);

const store = createScadaStore(initialProject);
const sourceList = computed(() => props.sources);
const usedIds = shallowRef([]);
const ctx = useAstraContext();
const sourceRuntime = useSourceRuntime(sourceList, computed(() => props.variables),
  computed(() => usedIds.value.length > 0), { usedIds, request: ctx.request, transformResponse: ctx.transformResponse });
provideSources(sourceRuntime, { sources: sourceList });
provideScadaStore(store);

const views = computed(() => store.current.value.hmi.views.filter(isSvgView));
const initialViewId = (() => {
  const wanted = props.node?.props?.scadaViewId;
  if (wanted && views.value.some((v) => v.id === wanted)) return wanted;
  const start = store.current.value.hmi.layout?.start;
  if (start && views.value.some((v) => v.id === start)) return start;
  return views.value[0]?.id || '';
})();

const activeViewId = ref(initialViewId);
const applying = ref(false);
const editorRef = ref(null);
const modalRoot = ref(null);

const antdLightTheme = {
  token: {
    colorPrimary: '#0f6cbd',
    borderRadius: 6,
  },
};

function getPopupContainer() {
  return modalRoot.value || document.body;
}

function buildPayload() {
  return {
    scadaProject: store.getSnapshot(),
    scadaViewId: activeViewId.value,
  };
}

function syncToHost() {
  emit('save', buildPayload());
}

function finishApply() {
  if (applying.value) return;
  emit('apply', buildPayload());
}

async function apply() {
  if (applying.value) return;
  applying.value = true;
  try {
    const saved = await editorRef.value?.commitCurrentView?.();
    if (saved?.id) activeViewId.value = saved.id;
    emit('apply', buildPayload());
  } finally {
    applying.value = false;
  }
}
</script>

<template>
  <div class="asce-backdrop">
    <section
      ref="modalRoot"
      class="asce-editor aw-scada-scope"
      role="dialog"
      aria-modal="true"
      aria-label="工业组态编辑器"
      @keydown.stop
    >
      <a-config-provider
        :locale="zhCN"
        :theme="antdLightTheme"
        :get-popup-container="getPopupContainer"
      >
        <header class="asce-topbar">
          <div class="asce-brand">
            <button
              type="button"
              class="asce-back-btn"
              aria-label="保存并返回大屏"
              title="保存并返回大屏"
              :disabled="applying"
              @click="apply"
            >
              <component
                :is="applying ? LoaderCircle : ArrowLeft"
                :class="{ spin: applying }"
                :size="18"
              />
            </button>
            <span class="asce-brand-icon">
              <Workflow :size="20" :stroke-width="1.6" />
            </span>
            <div>
              <strong>SCADA Studio <i>SVG</i></strong>
              <small
                >组态工作区<ChevronRight :size="10" />{{
                  node?.name || '工业组态'
                }}</small
              >
            </div>
          </div>
        </header>

        <div class="asce-body">
          <EditorView
            ref="editorRef"
            :view-id="activeViewId"
            :component-size="{ width: defaultW, height: defaultH }"
            :panel-style="node.style"
            :host-theme="theme"
            :screen-bg="resolvedScreenBg"
            @select-view="activeViewId = $event"
            @source-ids="usedIds = $event"
            @saved="syncToHost"
            @apply="finishApply"
          />
        </div>
      </a-config-provider>
    </section>
  </div>
</template>
