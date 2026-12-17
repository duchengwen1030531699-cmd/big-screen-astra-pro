<script setup>
import { computed, reactive, ref } from 'vue';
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
import DataSourceView from '../../scada/views/DataSourceView.vue';
import '../../scada/styles/scada-scope.css';
import './scada-editor-modal.css';

const props = defineProps({
  node: Object,
  theme: Object,
  screenBg: String,
});

const emit = defineEmits(['apply', 'save', 'cancel']);

const defaultW = Math.max(800, Math.round(props.node?.w || 1920));
const defaultH = Math.max(480, Math.round(props.node?.h || 1080));
const defaultBg = '';

const styleDraft = reactive(JSON.parse(JSON.stringify(props.node?.style || {})));
const transparentBg = ref(props.node?.props?.scadaTransparentBg !== false);
const resolvedScreenBg = computed(() => props.screenBg || props.theme?.bg || '#06141f');

const initialProject =
  props.node?.props?.scadaProject?.hmi?.views?.length
    ? props.node.props.scadaProject
    : createDefaultScadaProject(defaultW, defaultH, defaultBg);

const store = createScadaStore(initialProject);
provideScadaStore(store);

const views = computed(() => store.current.value.hmi.views.filter(isSvgView));
const initialViewId = (() => {
  const wanted = props.node?.props?.scadaViewId;
  if (wanted && views.value.some((v) => v.id === wanted)) return wanted;
  const start = store.current.value.hmi.layout?.start;
  if (start && views.value.some((v) => v.id === start)) return start;
  return views.value[0]?.id || '';
})();

const activeTab = ref('editor');
const activeViewId = ref(initialViewId);
const applying = ref(false);
const editorRef = ref(null);
const sourcesRef = ref(null);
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
    scadaTransparentBg: transparentBg.value,
    nodeStyle: JSON.parse(JSON.stringify(styleDraft)),
  };
}

function syncToHost() {
  emit('save', buildPayload());
}

async function flushCurrentTab() {
  if (activeTab.value === 'editor' && editorRef.value?.commitCurrentView) {
    const saved = await editorRef.value.commitCurrentView();
    if (saved?.id) activeViewId.value = saved.id;
  } else if (activeTab.value === 'sources' && sourcesRef.value?.commitSources) {
    const ok = await sourcesRef.value.commitSources();
    if (!ok) return false;
  }
  return true;
}

async function switchTab(nextTab) {
  if (nextTab === activeTab.value || applying.value) return;
  const fromTab = activeTab.value;
  const ok = await flushCurrentTab();
  if (!ok) return;
  if (fromTab === 'sources' && nextTab === 'editor') {
    syncToHost();
  }
  activeTab.value = nextTab;
}

async function apply() {
  if (applying.value) return;
  applying.value = true;
  try {
    const ok = await flushCurrentTab();
    if (!ok) return;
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
                  activeTab === 'sources' ? '数据源管理' : node?.name || '工业组态'
                }}</small
              >
            </div>
          </div>
        </header>

        <div class="asce-body">
          <EditorView
            v-if="activeTab === 'editor'"
            ref="editorRef"
            :view-id="activeViewId"
            :default-canvas-size="{ width: defaultW, height: defaultH }"
            :panel-style="styleDraft"
            :host-theme="theme"
            :screen-bg="resolvedScreenBg"
            v-model:transparent-bg="transparentBg"
            @select-view="activeViewId = $event"
            @open-sources="switchTab('sources')"
            @saved="syncToHost"
          />
          <DataSourceView
            v-else-if="activeTab === 'sources'"
            ref="sourcesRef"
            @back-to-editor="switchTab('editor')"
            @saved="syncToHost"
          />
        </div>
      </a-config-provider>
    </section>
  </div>
</template>
