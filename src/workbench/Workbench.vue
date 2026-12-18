<script setup>
import { isStaticHosting, isBackendEnabled, sitePath, apiUrl } from '../paths.js';
import { randomId, copyText } from '../utils/browser.js';
import {
  provideAstraContext,
  DEFAULT_EMBEDDED_FEATURES,
  DEFAULT_STANDALONE_FEATURES,
} from '../sdk/context.js';
import { revokeBlobUrls } from '../sdk/adapters.js';

import {
  defineAsyncComponent,
  ref,
  shallowRef,
  computed,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
} from 'vue';
import {
  Sparkles,
  Blocks,
  LayoutTemplate,
  Layers,
  Image,
  FolderOpen,
  History,
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  ArrowLeft,
  Check,
  CheckCheck,
  Eye,
  EyeOff,
  Play,
  Pause,
  Undo2,
  Redo2,
  MousePointer2,
  Hand,
  Grid2X2,
  Magnet,
  Group,
  Ungroup,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignStartVertical,
  AlignEndVertical,
  AlignVerticalJustifyCenter,
  ArrowUp,
  ArrowDown,
  ArrowUpToLine,
  ArrowDownToLine,
  Pencil,
  Copy,
  Trash2,
  Lock,
  Unlock,
  Download,
  Upload,
  Code2,
  Share2,
  Settings2,
  Keyboard,
  X,
  Maximize2,
  Minimize2,
  PanelLeft,
  PanelRight,
  MoveHorizontal,
  MoveVertical,
  HelpCircle,
  ExternalLink,
  Globe2,
  ShieldCheck,
  Link2,
  Box,
  Video,
  Shapes,
  PanelTop,
  Database,
  MoreHorizontal,
  CheckCircle2,
  CloudUpload,
  Save,
  LoaderCircle,
  FileJson,
  Monitor,
  FolderPlus,
  LogIn,
  Cloud,
  Workflow,
} from 'lucide-vue-next';
import { useWorkbench } from './useWorkbench.js';
import { DEFAULT_UI_THEME, resolveUiTheme } from './ui-themes.js';
import { catalog, getCatalog, chartTypes, themeById, createNode } from './catalog.js';
import { templates } from './templates.js';
import { importPackage } from './package.js';
import { validateProject, projectForExport } from './schema.js';
import { storeGet } from './storage.js';
import { downloadBlob, makeZip } from '../studio/export.js';
import CanvasEditor from './components/CanvasEditor.vue';
import PropertyPanel from './components/PropertyPanel.vue';
import DataSourcesPanel from './components/DataSourcesPanel.vue';
import { collectSourceIds, createSource } from '../data/runtime.js';
import MiniPreview from './components/MiniPreview.vue';
import TemplatePreview from './components/TemplatePreview.vue';
import ScreenPlayer from './components/ScreenPlayer.vue';
import './workbench.css';
import './runtime/screen.css';
import { validateConfig } from '../studio/presets.js';
import { resolveHeaderConfig, applyHeaderConfig } from './header.js';
import { receiveAgentProject } from './agent/bridge.js';
const props = defineProps({
  project: { type: Object, default: null },
  embedded: { type: Boolean, default: false },
  storage: { type: Object, default: null },
  request: { type: Function, default: null },
  transformResponse: { type: Function, default: null },
  assetBaseUrl: { type: String, default: '' },
  registry: { type: Object, default: null },
  components: { type: Object, default: null },
  resolveComponent: { type: Function, default: null },
  features: { type: Object, default: null },
  uiTheme: { type: String, default: '' },
  readonly: { type: Boolean, default: false },
});
const emit = defineEmits([
  'update:project',
  'update:ui-theme',
  'save',
  'change',
  'preview',
  'publish',
  'exit',
  'widget-action',
  'ready',
]);
const ctx = provideAstraContext({
  storage: props.storage || undefined,
  request: props.request || undefined,
  transformResponse: props.transformResponse || undefined,
  assetBaseUrl: props.assetBaseUrl || undefined,
  registry: props.registry || undefined,
  components: props.components || undefined,
  resolveComponent: props.resolveComponent || undefined,
  features: props.features || undefined,
  uiTheme: props.uiTheme || undefined,
  onAction: (payload) => emit('widget-action', payload),
});
const activeUiTheme = ref(resolveUiTheme(props.uiTheme || ctx.uiTheme || DEFAULT_UI_THEME));
function selectUiTheme() {
  activeUiTheme.value = DEFAULT_UI_THEME;
}
const resolvedFeatures = computed(() => ({
  ...(props.embedded
    ? DEFAULT_EMBEDDED_FEATURES
    : {
        ...DEFAULT_STANDALONE_FEATURES,
        ai: isBackendEnabled,
        publish: isBackendEnabled,
      }),
  ...(ctx.features || {}),
  ...(props.features || {}),
}));
const rootEl = ref();
const AgentPanel = defineAsyncComponent(() => import('./components/AgentPanel.vue'));
let panelPreferences = {};
try {
  panelPreferences = JSON.parse(localStorage.getItem('astra:workbench-panels') || '{}') || {};
} catch {}
const explicitAssistant =
  !props.embedded &&
  resolvedFeatures.value.ai &&
  new URLSearchParams(location.search).get('assistant') === '1';
const libraryOpen = ref(
    typeof panelPreferences.left === 'boolean' ? panelPreferences.left : window.innerWidth > 800
  ),
  rightOpen = ref(
    explicitAssistant ||
      (typeof panelPreferences.right === 'boolean'
        ? panelPreferences.right
        : window.innerWidth > 980)
  ),
  rightPanel = ref(
    resolvedFeatures.value.ai && (explicitAssistant || panelPreferences.panel === 'agent')
      ? 'agent'
      : 'inspector'
  );
const agentOpen = computed(() => rightOpen.value && rightPanel.value === 'agent'),
  inspectorOpen = computed(() => rightOpen.value && rightPanel.value === 'inspector'),
  focusMode = computed(() => !libraryOpen.value && !rightOpen.value),
  agentLoaded = ref(agentOpen.value),
  inspectorLoaded = ref(inspectorOpen.value),
  agentBusy = ref(false),
  agentDraft = shallowRef(null),
  showAgentDraft = ref(true);
let stopBridge = () => {},
  focusRestore = {
    left:
      typeof panelPreferences.restore?.left === 'boolean' ? panelPreferences.restore.left : true,
    right:
      typeof panelPreferences.restore?.right === 'boolean'
        ? panelPreferences.restore.right
        : window.innerWidth > 980,
  };
function openAgent() {
  if (!resolvedFeatures.value.ai) return;
  agentLoaded.value = true;
  rightPanel.value = 'agent';
  rightOpen.value = true;
  if (window.innerWidth <= 800) libraryOpen.value = false;
}
function closeRightPanel() {
  rightOpen.value = false;
}
function toggleLibrary() {
  libraryOpen.value = !libraryOpen.value;
  if (libraryOpen.value && window.innerWidth <= 800) rightOpen.value = false;
}
function toggleRightPanel() {
  rightOpen.value = !rightOpen.value;
  if (rightOpen.value && window.innerWidth <= 800) libraryOpen.value = false;
}
function toggleInspector() {
  if (inspectorOpen.value) closeRightPanel();
  else {
    rightPanel.value = 'inspector';
    rightOpen.value = true;
    if (window.innerWidth <= 800) libraryOpen.value = false;
  }
}
function toggleFocus() {
  if (focusMode.value) {
    libraryOpen.value = focusRestore.left;
    rightOpen.value = focusRestore.right;
    if (!libraryOpen.value && !rightOpen.value) libraryOpen.value = true;
    if (window.innerWidth <= 800 && rightOpen.value) libraryOpen.value = false;
  } else {
    focusRestore = { left: libraryOpen.value, right: rightOpen.value };
    libraryOpen.value = false;
    rightOpen.value = false;
  }
}
watch(agentOpen, (value) => {
  if (value) agentLoaded.value = true;
});
watch(inspectorOpen, (value) => {
  if (value) inspectorLoaded.value = true;
});
watch([libraryOpen, rightOpen, rightPanel], ([left, right, panel]) => {
  try {
    localStorage.setItem(
      'astra:workbench-panels',
      JSON.stringify({ left, right, panel, restore: focusRestore })
    );
  } catch {}
});
function previewAgentDraft(value) {
  agentDraft.value = value?.project || null;
  if (value) showAgentDraft.value = true;
}
async function applyAgentDraft(value) {
  await nextTick();
  await w.commitAgentDraft(value.project, value.baseRevision);
  agentDraft.value = null;
  w.notify('智能设计已应用，可整体撤销并继续手动编辑');
}
async function undoAgentDraft(expectedRevision) {
  await nextTick();
  if (expectedRevision !== revision.value) throw Error('当前作品已有后续修改，请使用顶部撤销');
  w.undo();
  agentDraft.value = null;
  await nextTick();
  w.notify('已撤销本轮，上一版本完整保留');
}
const HeaderStudio = defineAsyncComponent(() => import('../studio/Studio.vue'));
const headerEditingId = ref(''),
  headerDraft = ref(null),
  headerApplying = ref(false);
const CodeEditor = defineAsyncComponent(() => import('./components/CodeEditor.vue'));
const codeEditingId = ref('');
const codeTarget = computed(() =>
  selection.value
    ? ['scene', 'model', 'globe', 'custom'].includes(selection.value.type)
      ? selection.value
      : null
    : project.value.nodes.find((n) => ['scene', 'model', 'globe', 'custom'].includes(n.type))
);
const codeEditingNode = computed(() =>
  project.value.nodes.find((n) => n.id === codeEditingId.value)
);
function editCode(node = codeTarget.value) {
  if (!node) return;
  if (node.locked) {
    w.notify('请先解锁组件再编辑代码');
    return;
  }
  codeEditingId.value = node.id;
  modal.value = 'code';
}
async function applyCode(workspace) {
  const node = codeEditingNode.value;
  if (!node) return;
  node.props.codeWorkspace = workspace;
  w.record();
  await w.save();
  modal.value = null;
  w.notify('代码已应用，可整体撤销并继续编辑');
}
const SceneEditor = defineAsyncComponent(() => import('./components/SceneEditor.vue'));
const sceneEditingId = ref('');
const ScadaEditorModal = defineAsyncComponent(() => import('./components/ScadaEditorModal.vue'));
const scadaEditingId = ref('');
let lastEmittedJson = props.project ? JSON.stringify(props.project) : '';
const w = useWorkbench({
  storage: ctx.storage,
  registry: ctx.registry,
  initialProject: props.project,
  autoHydrate: !props.project,
  onSave: (saved) => {
    lastEmittedJson = JSON.stringify(saved);
    emit('save', saved);
  },
  onChange: (changed) => {
    lastEmittedJson = JSON.stringify(changed);
    emit('change', changed);
    emit('update:project', changed);
  },
});
watch(
  () => props.project,
  (next) => {
    if (!next) return;
    const nextJson = JSON.stringify(next);
    if (nextJson === lastEmittedJson) return;
    lastEmittedJson = nextJson;
    w.setProject(next, { savePrevious: false });
  }
);
const {
  project,
  selectedIds,
  selection,
  selected,
  ready,
  playing,
  assetUrls,
  libraryAssets,
  projects,
  snapshots,
  saveStatus,
  toast,
  canUndo,
  canRedo,
  revision,
} = w;
const sceneTarget = computed(() =>
  selection.value
    ? ['scene', 'model'].includes(selection.value.type)
      ? selection.value
      : null
    : project.value.nodes.find((n) => ['scene', 'model'].includes(n.type))
);
const sceneEditingNode = computed(() =>
  project.value.nodes.find((n) => n.id === sceneEditingId.value)
);
function editScene(node = sceneTarget.value) {
  if (!node) return;
  sceneEditingId.value = node.id;
  modal.value = 'scene';
}
async function applyScene(value) {
  const target = sceneEditingNode.value;
  if (!target) return;
  Object.assign(target.props, value);
  selectedIds.value = [target.id];
  w.record();
  await w.save();
  modal.value = null;
  w.notify('场景已更新，原场景与大屏布局已保留');
}
const scadaTarget = computed(() =>
  selection.value
    ? selection.value.type === 'scada'
      ? selection.value
      : null
    : project.value.nodes.find((n) => n.type === 'scada')
);
const scadaEditingNode = computed(() =>
  project.value.nodes.find((n) => n.id === scadaEditingId.value)
);
function editScada(node = scadaTarget.value) {
  if (!node) return;
  scadaEditingId.value = node.id;
  modal.value = 'scada';
}
async function applyScada(value, closeModal = true) {
  const target = scadaEditingNode.value;
  if (!target) return;
  Object.assign(target.props, value);
  selectedIds.value = [target.id];
  w.record();
  await w.save();
  if (closeModal) {
    modal.value = null;
    w.notify('组态已更新，大屏布局已保留');
  }
}
const headerEditingNode = computed(() =>
  project.value.nodes.find((n) => n.id === headerEditingId.value)
);
function editHeader(
  node = selection.value?.type === 'header'
    ? selection.value
    : project.value.nodes.find((n) => n.type === 'header'),
  initial = null
) {
  headerEditingId.value = node?.id || '';
  headerDraft.value = JSON.parse(
    JSON.stringify(
      initial || resolveHeaderConfig(node || { props: {}, style: {} }, currentTheme.value)
    )
  );
  modal.value = 'header';
}
function headerPreviewProject(config) {
  const p = w.raw(),
    target = p.nodes.find((n) => n.id === headerEditingId.value);
  if (target) target.props.headerConfig = config;
  else {
    const n = createNode('header', { x: 0, y: 0, w: p.width });
    n.props.headerConfig = config;
    p.nodes.push(n);
  }
  return p;
}
async function applyHeader(value) {
  if (headerApplying.value) return;
  headerApplying.value = true;
  try {
    const target =
      headerEditingNode.value || createNode('header', { x: 0, y: 0, w: project.value.width });
    applyHeaderConfig(target, value);
    if (!headerEditingNode.value) project.value.nodes.push(target);
    selectedIds.value = [target.id];
    w.record();
    await w.save();
    modal.value = null;
    w.notify(
      saveStatus.value === '保存失败，请导出备份'
        ? 'Header 已应用，本机保存失败，请导出配置备份'
        : 'Header 已应用，背景、光轨与文字配置已完整保存'
    );
  } catch (e) {
    w.notify(e.message);
  } finally {
    headerApplying.value = false;
  }
}
const nav = ref(
    !props.embedded && new URLSearchParams(location.search).get('panel') === 'templates'
      ? 'templates'
      : 'components'
  ),
  category = ref('全部'),
  query = ref(''),
  editor = ref(),
  fileInput = ref(),
  jsonInput = ref(),
  modal = ref(null),
  showAlign = ref(false),
  showMore = ref(false),
  showDocMenu = ref(false),
  contextMenu = ref(null),
  snapshotName = ref(''),
  draggingLayerId = ref(''),
  dragOverLayerId = ref(''),
  renamingLayerId = ref(''),
  renamingLayerName = ref(''),
  renamingSnapshotId = ref(''),
  renamingSnapshotName = ref(''),
  session = ref(null),
  cloudVersions = ref([]),
  cloudProjects = ref([]),
  busy = ref(false),
  publishMode = ref('public'),
  password = ref(''),
  shareUrl = ref(''),
  publishError = ref(''),
  shortHelp = ref(false);
let clipboard = null,
  lastFocus = null,
  nudgeTimer = null;
const libraryUrls = new Map();
const navItems = computed(() =>
  [
    { id: 'components', name: '组件', icon: Blocks, enabled: true },
    {
      id: 'templates',
      name: '模板',
      icon: LayoutTemplate,
      enabled: resolvedFeatures.value.templates,
    },
    { id: 'layers', name: '图层', icon: Layers, enabled: true },
    { id: 'assets', name: '素材', icon: Image, enabled: true },
    { id: 'projects', name: '项目', icon: FolderOpen, enabled: resolvedFeatures.value.projects },
    { id: 'history', name: '历史', icon: History, enabled: resolvedFeatures.value.snapshots },
    { id: 'sources', name: '数据源', icon: Database, enabled: true },
  ].filter((item) => item.enabled)
);
const catalogList = computed(() => getCatalog(ctx.registry));
const categories = computed(() => {
  const base = ['全部', '基础', '图表', '空间', '组态', '信息', '装饰', '媒体'];
  const extra = [
    ...new Set(catalogList.value.map((c) => c.category).filter((c) => c && !base.includes(c))),
  ];
  return [...base, ...extra];
});
const filtered = computed(() =>
  catalogList.value.filter(
    (c) =>
      (category.value === '全部' || c.category === category.value) &&
      (c.name + c.description).includes(query.value)
  )
);
const dynamicDataCount = computed(
  () => (project.value.dataSources || []).filter(s => s.kind !== 'static').length
);
const usedSourceIds = computed(() => collectSourceIds(project.value));
const sourceTypeNames = {
  static: '静态 JSON',
  http: 'HTTP',
  websocket: 'WebSocket',
  sql: 'SQL',
  host: '宿主推送',
};
const activeSourceId = ref('');
const pendingNewSource = ref(null);
const sourceList = computed(() => {
  const saved = project.value.dataSources || [];
  return pendingNewSource.value ? [...saved, pendingNewSource.value] : saved;
});
const activeSourceDraft = computed(() => {
  if (!activeSourceId.value) return null;
  if (pendingNewSource.value?.id === activeSourceId.value) return pendingNewSource.value;
  return (project.value.dataSources || []).find((s) => s.id === activeSourceId.value) || null;
});
const activeSourceIsNew = computed(
  () => !!pendingNewSource.value && pendingNewSource.value.id === activeSourceId.value
);
const sourceDrawerOpen = computed(
  () =>
    nav.value === 'sources' &&
    libraryOpen.value &&
    !!activeSourceDraft.value &&
    !props.readonly &&
    !agentDraft.value
);
function closeSourceDrawer() {
  activeSourceId.value = '';
  pendingNewSource.value = null;
}
function selectSourceItem(id) {
  if (pendingNewSource.value && pendingNewSource.value.id !== id) {
    pendingNewSource.value = null;
  }
  activeSourceId.value = id;
}
function createSourceDraft() {
  if (props.readonly || agentDraft.value) return;
  if (!pendingNewSource.value) {
    pendingNewSource.value = createSource('http', 'source_' + randomId());
  }
  activeSourceId.value = pendingNewSource.value.id;
}
async function openSourcesPanel() {
  if (props.readonly || agentDraft.value) return;
  await openNav('sources');
  if (!(project.value.dataSources || []).length && !pendingNewSource.value) {
    createSourceDraft();
  }
}
async function saveSources(sources) {
  project.value.dataSources = sources;
  w.record('更新数据源');
  await w.save();
}
async function saveSingleSource(saved) {
  const list = [...(project.value.dataSources || [])];
  const idx = list.findIndex((s) => s.id === saved.id);
  if (idx >= 0) list[idx] = saved;
  else list.push(saved);
  if (pendingNewSource.value?.id === saved.id) pendingNewSource.value = null;
  activeSourceId.value = saved.id;
  await saveSources(list);
  w.notify('数据源已保存');
}
async function deleteSingleSource(id) {
  if (pendingNewSource.value?.id === id) {
    closeSourceDrawer();
    return;
  }
  const list = (project.value.dataSources || []).filter((s) => s.id !== id);
  closeSourceDrawer();
  await saveSources(list);
  w.notify('数据源已删除');
}
watch(
  [() => nav.value, () => libraryOpen.value, () => project.value?.id],
  ([nextNav, open]) => {
    if (nextNav !== 'sources' || !open) closeSourceDrawer();
  }
);
const currentTemplate = computed(() => templates.find((t) => t.id === project.value.templateId));
const currentTheme = computed(() => themeById(project.value.theme));
const objectCount = computed(() => project.value.nodes.length);
const libraryCount = computed(() => catalogList.value.length);
const cloudReady = computed(() => !!session.value?.user);
async function loadSession() {
  // 纯前端独立运行模式下不主动发起 /api/session 探测，避免无后端时控制台或网络出现 500 报错
  if (!isBackendEnabled) return;
  try {
    const r = await fetch(apiUrl('/api/session'));
    if (r.ok) session.value = await r.json();
  } catch {}
}
async function openCloudProject(id) {
  try {
    const response = await fetch(apiUrl('/api/projects/' + id));
    const value = await response.json();
    if (!response.ok) throw Error(value.error);
    await w.setProject(value.project);
  } catch (e) {
    w.notify(e.message);
  }
}
async function openNav(id, toggle = false) {
  if (toggle && nav.value === id && libraryOpen.value) {
    libraryOpen.value = false;
    return;
  }
  if (nav.value !== id) query.value = '';
  nav.value = id;
  libraryOpen.value = true;
  if (window.innerWidth <= 800) rightOpen.value = false;
  if (id === 'projects') {
    await w.save();
    projects.value = (await ctx.storage.listProjects().catch(() => [])).sort(
      (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
    );
    if (cloudReady.value)
      try {
        const r = await fetch(apiUrl('/api/projects'));
        if (r.ok) cloudProjects.value = await r.json();
      } catch {}
  }
  if (id === 'history' && cloudReady.value)
    try {
      const r = await fetch(apiUrl('/api/versions?projectId=' + project.value.id));
      if (r.ok) cloudVersions.value = await r.json();
    } catch {}
}
function add(type, position) {
  return w.add(type, position);
}
function dragComponent(e, item) {
  e.dataTransfer.setData('astra/component', item.type);
  e.dataTransfer.effectAllowed = 'copy';
}
function toggleVisible(n) {
  n.visible = !n.visible;
  w.record();
}
function toggleLock(n) {
  n.locked = !n.locked;
  if (n.locked) selectedIds.value = selectedIds.value.filter((id) => id !== n.id);
  w.record();
}
function assetUrl(a) {
  if (assetUrls.value[a.id]) return assetUrls.value[a.id];
  if (!libraryUrls.has(a.id) && a.blob) libraryUrls.set(a.id, URL.createObjectURL(a.blob));
  return libraryUrls.get(a.id) || a.url || '';
}
async function files(e) {
  const files = [...e.target.files];
  e.target.value = '';
  if (!files.length) return;
  busy.value = true;
  try {
    await w.addAssets(files);
  } catch (e) {
    w.notify(e.message);
  } finally {
    busy.value = false;
  }
}
async function importConfig(e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f) return;
  try {
    if (f.name.endsWith('.zip')) {
      await w.setProject(await importPackage(f));
      libraryAssets.value = await ctx.storage.listAssets().catch(() => []);
    } else {
      if (f.size > 8 * 1024 * 1024) throw Error('配置文件最大 8 MB');
      await w.setProject(validateProject(JSON.parse(await f.text()), { registry: ctx.registry }));
    }
    w.notify('项目已恢复，可继续设计');
  } catch (e) {
    w.notify(e.message);
  }
}
function exportConfig() {
  const p = projectForExport(w.raw());
  downloadBlob(
    new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' }),
    p.name + '.astra.json'
  );
  showMore.value = false;
  w.notify('项目配置已导出');
}
async function exportPackage() {
  busy.value = true;
  try {
    const p = projectForExport(w.raw()),
      entries = [
        { name: 'screen.astra.json', content: JSON.stringify(p, null, 2) },
        {
          name: 'README.md',
          content:
            '# Astra 大屏项目\n\n在 Astra Studio 中导入 screen.astra.json。也可以直接导入整个 .astra.zip 项目包，素材会自动恢复。\n\n预览入口：' +
            location.origin +
            sitePath('/') +
            '\n\n该包包含可编辑布局、样式、数据源和交互配置；HTTP/SQL/WebSocket 仍需要相应数据服务。私有请求头未导出。\n',
        },
      ];
    for (const a of p.assets) {
      const libHit = libraryAssets.value.find((item) => item.id === a.id);
      const stored = libHit?.blob ? libHit : await storeGet('assets', a.id).catch(() => null);
      if (stored?.blob)
        entries.push({
          name: 'assets/' + a.id + '-' + a.name.replace(/[^\w.\u4e00-\u9fff-]/g, '_'),
          content: new Uint8Array(await stored.blob.arrayBuffer()),
        });
    }
    downloadBlob(makeZip(entries), p.name + '.astra.zip');
    w.notify('可编辑项目与素材已打包');
  } catch (e) {
    w.notify(e.message);
  } finally {
    busy.value = false;
    showMore.value = false;
  }
}
async function localSnapshot() {
  await w.snapshot(snapshotName.value);
  snapshotName.value = '';
}
function flushNudge() {
  if (nudgeTimer) {
    clearTimeout(nudgeTimer);
    nudgeTimer = null;
    w.record('微调组件位置');
  }
}
function closePopups() {
  showAlign.value = false;
  showMore.value = false;
  showDocMenu.value = false;
  contextMenu.value = null;
}
function handleGlobalPointerDown(e) {
  const target = e.target;
  if (!target?.closest?.('.aw-more-wrap')) showMore.value = false;
  if (!target?.closest?.('.aw-align-wrap')) showAlign.value = false;
  if (!target?.closest?.('.aw-doc-wrap')) showDocMenu.value = false;
  if (!target?.closest?.('.aw-context-menu')) contextMenu.value = null;
}
function openContextMenu(payload) {
  closePopups();
  const maxX = Math.max(12, window.innerWidth - 190);
  const maxY = Math.max(12, window.innerHeight - 280);
  contextMenu.value = {
    x: Math.min(payload.x, maxX),
    y: Math.min(payload.y, maxY),
  };
}
async function openStandalonePlayer() {
  await w.save();
  window.open(
    sitePath('/player?local=' + encodeURIComponent(project.value.id)),
    '_blank',
    'noopener'
  );
}
function startLayerRename(n) {
  renamingLayerId.value = n.id;
  renamingLayerName.value = n.name;
}
function commitLayerRename(n) {
  if (renamingLayerId.value !== n.id) return;
  const next = renamingLayerName.value.trim().slice(0, 60);
  renamingLayerId.value = '';
  if (next && next !== n.name) {
    n.name = next;
    w.record('重命名组件');
  }
}
function onLayerDrop(targetNode) {
  if (draggingLayerId.value && draggingLayerId.value !== targetNode.id) {
    w.moveLayer(draggingLayerId.value, targetNode.id);
  }
  draggingLayerId.value = '';
  dragOverLayerId.value = '';
}
function startSnapshotRename(s) {
  renamingSnapshotId.value = s.id;
  renamingSnapshotName.value = s.name;
}
async function commitSnapshotRename(s) {
  if (renamingSnapshotId.value !== s.id) return;
  const next = renamingSnapshotName.value.trim();
  renamingSnapshotId.value = '';
  if (next && next !== s.name) {
    await w.renameSnapshot(s.id, next);
  }
}
async function cloudSnapshot() {
  if (!cloudReady.value) {
    modal.value = 'publish';
    return;
  }
  busy.value = true;
  try {
    const response = await fetch(apiUrl('/api/versions'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project: w.raw(),
        name: '云端快照 ' + new Date().toLocaleString('zh-CN'),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw Error(result.error);
    cloudVersions.value.unshift(result);
    w.notify('云端快照已保存');
  } catch (e) {
    w.notify(e.message);
  } finally {
    busy.value = false;
  }
}
async function restoreCloud(s) {
  try {
    const r = await fetch(apiUrl('/api/versions/' + s.id));
    const result = await r.json();
    if (!r.ok) throw Error(result.error);
    await w.restoreSnapshot({ project: result.project });
  } catch (e) {
    w.notify(e.message);
  }
}
async function publish() {
  publishError.value = '';
  if (!cloudReady.value) {
    publishError.value = '请先登录，发布记录与素材会保存在你的账号下。';
    return;
  }
  if (publishMode.value === 'password' && password.value.length < 6) {
    publishError.value = '查看密码至少 6 位';
    return;
  }
  busy.value = true;
  try {
    await w.save();
    for (const asset of project.value.assets) {
      if (asset.cloud) continue;
      const local = await storeGet('assets', asset.id);
      if (local?.blob) {
        const form = new FormData();
        form.set('file', local.blob, asset.name);
        form.set('id', asset.id);
        form.set('projectId', project.value.id);
        const r = await fetch(apiUrl('/api/assets'), { method: 'POST', body: form });
        const result = await r.json();
        if (!r.ok) throw Error(result.error);
        asset.cloud = true;
        asset.url = result.url;
      }
    }
    const response = await fetch(apiUrl('/api/publish'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project: projectForExport(w.raw()),
        mode: publishMode.value,
        password: publishMode.value === 'password' ? password.value : undefined,
      }),
    });
    const result = await response.json();
    if (!response.ok) throw Error(result.error);
    shareUrl.value = result.url;
    password.value = '';
    w.notify('大屏已发布，历史版本已自动保存');
  } catch (e) {
    publishError.value = e.message || '发布失败，请重试';
  } finally {
    busy.value = false;
  }
}
async function copyShare() {
  try {
    await copyText(shareUrl.value);
    w.notify('分享链接已复制');
  } catch {
    w.notify('请选中链接复制');
  }
}
function openPreview() {
  emit('preview', w.raw());
  modal.value = 'preview';
}
function openPublish() {
  if (!resolvedFeatures.value.publish) return;
  emit('publish', w.raw());
  modal.value = 'publish';
  shareUrl.value = '';
  publishError.value = '';
}
function keydown(e) {
  if (props.embedded && rootEl.value && document.activeElement) {
    if (
      document.activeElement !== document.body &&
      !rootEl.value.contains(document.activeElement)
    ) {
      return;
    }
  }
  if (modal.value === 'header') return;
  if (agentDraft.value && showAgentDraft.value && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      w.notify('当前为智能草稿，点击应用后保存到项目');
    }
    return;
  }
  if (e.key === 'Escape') {
    modal.value = null;
    closeSourceDrawer();
    closePopups();
    renamingLayerId.value = '';
    renamingSnapshotId.value = '';
    return;
  }
  if (modal.value) {
    if (e.key === 'Tab') {
      const dialog = document.querySelector('.aw-dialog'),
        items = [
          ...(dialog?.querySelectorAll(
            'button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]'
          ) || []),
        ];
      if (e.shiftKey && document.activeElement === items[0]) {
        e.preventDefault();
        items.at(-1)?.focus();
      } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
        e.preventDefault();
        items[0]?.focus();
      }
    }
    return;
  }
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
  const meta = e.metaKey || e.ctrlKey,
    k = e.key.toLowerCase();
  if (meta && k === 'z') {
    e.preventDefault();
    flushNudge();
    e.shiftKey ? w.redo() : w.undo();
  } else if (meta && k === 'y') {
    e.preventDefault();
    flushNudge();
    w.redo();
  } else if (meta && k === 'a') {
    e.preventDefault();
    selectedIds.value = project.value.nodes.filter((n) => !n.locked && n.visible).map((n) => n.id);
  } else if (meta && k === 'd') {
    e.preventDefault();
    w.duplicate();
  } else if (meta && k === 'g') {
    e.preventDefault();
    e.shiftKey ? w.ungroup() : w.group();
  } else if (meta && k === 'c') {
    clipboard = JSON.parse(JSON.stringify(selected.value));
    w.notify('组件已复制');
  } else if (meta && k === 'v' && clipboard) {
    const groupMap = new Map();
    const nodes = clipboard.map((n) => {
      const c = structuredClone(n);
      c.id = randomId();
      c.x += 30;
      c.y += 30;
      if (c.group) {
        if (!groupMap.has(c.group)) groupMap.set(c.group, randomId());
        c.group = groupMap.get(c.group);
      }
      return c;
    });
    project.value.nodes.push(...nodes);
    selectedIds.value = nodes.map((n) => n.id);
    w.record();
  } else if (meta && k === 's') {
    e.preventDefault();
    w.save();
    w.notify('设计已保存到本机');
  } else if (['Delete', 'Backspace'].includes(e.key)) {
    e.preventDefault();
    w.remove();
  } else if (e.key.startsWith('Arrow') && selected.value.length) {
    e.preventDefault();
    const step = e.shiftKey ? 10 : 1;
    selected.value
      .filter((n) => !n.locked)
      .forEach((n) => {
        if (e.key === 'ArrowLeft') n.x -= step;
        if (e.key === 'ArrowRight') n.x += step;
        if (e.key === 'ArrowUp') n.y -= step;
        if (e.key === 'ArrowDown') n.y += step;
      });
    // 连续方向键微调防抖合并为一条历史快照，避免按十次生成十条撤销步骤
    clearTimeout(nudgeTimer);
    nudgeTimer = setTimeout(() => {
      nudgeTimer = null;
      w.record('微调组件位置');
    }, 450);
  } else if (k === 'v' && editor.value) editor.value.hand = false;
  else if (k === 'h' && editor.value) editor.value.hand = !editor.value.hand;
  else if (k === '?') modal.value = 'help';
}
watch(modal, async (value) => {
  if (!props.embedded) {
    document.body.style.overflow = value ? 'hidden' : '';
  }
  if (value) {
    lastFocus = document.activeElement;
    await nextTick();
    const container = rootEl.value || document;
    container
      .querySelector(
        value === 'header'
          ? '.header-studio.is-embedded button'
          : '.aw-dialog button,.aw-dialog input,.aw-dialog a'
      )
      ?.focus();
  } else lastFocus?.focus?.();
});
watch(ready, async (value) => {
  if (!value) return;
  emit('ready', {
    save: w.save,
    getProject: w.raw,
    setProject: w.setProject,
    undo: w.undo,
    redo: w.redo,
    applyTemplate: w.applyTemplate,
    notify: w.notify,
  });
  if (props.embedded) return;
  const params = new URLSearchParams(location.search),
    template = params.get('template');
  if (params.get('headerImport') === '1') {
    try {
      const transfer = JSON.parse(sessionStorage.getItem('astra:header-transfer') || 'null');
      if (transfer?.config && Date.now() - transfer.createdAt < 3600000)
        editHeader(undefined, validateConfig(transfer.config));
      else w.notify('Header 设计已过期，请从设计器重新传递');
    } catch {
      w.notify('Header 配置读取失败，可通过导入配置恢复');
    }
    sessionStorage.removeItem('astra:header-transfer');
    history.replaceState({}, '', sitePath('/'));
    return;
  }
  if (template && templates.some((t) => t.id === template)) {
    await w.applyTemplate(template);
    nav.value = 'templates';
    libraryOpen.value = true;
    history.replaceState({}, '', location.pathname + '?panel=templates');
  }
});
onMounted(() => {
  document.addEventListener('keydown', keydown);
  window.addEventListener('pointerdown', handleGlobalPointerDown);
  if (!props.embedded) {
    loadSession();
    stopBridge = receiveAgentProject(async (project) => {
      while (!ready.value) await new Promise((r) => setTimeout(r, 40));
      await w.setProject(project);
      openAgent();
      w.notify('已接收当前项目与素材，可继续智能创作');
    }, w.notify);
  }
});
onBeforeUnmount(() => {
  clearTimeout(nudgeTimer);
  stopBridge();
  document.removeEventListener('keydown', keydown);
  window.removeEventListener('pointerdown', handleGlobalPointerDown);
  if (!props.embedded) {
    document.body.style.overflow = '';
  }
  revokeBlobUrls([...libraryUrls.values()]);
});
defineExpose({
  save: w.save,
  getProject: w.raw,
  setProject: w.setProject,
  undo: w.undo,
  redo: w.redo,
  applyTemplate: w.applyTemplate,
  notify: w.notify,
  setUiTheme: selectUiTheme,
  uiTheme: activeUiTheme,
});
</script>
<template>
  <div
    ref="rootEl"
    class="astra-workbench"
    :data-ui-theme="activeUiTheme"
    :class="[
      embedded ? 'is-embedded' : 'is-standalone',
      {
        'library-collapsed': !libraryOpen,
        'inspector-collapsed': !rightOpen,
        'agent-open': agentOpen,
        'is-readonly': readonly,
      },
    ]"
  >
    <header class="aw-topbar">
      <slot name="brand">
        <a v-if="!embedded" class="aw-brand" :href="sitePath('/')" aria-label="Astra Studio 首页"
          ><span><Blocks :size="21" :stroke-width="1.6" /></span
          ><strong>astra<span>studio</span></strong
          ><i>2.0</i></a
        >
        <button v-else type="button" class="aw-brand" aria-label="返回" @click="emit('exit')">
          <span><Blocks :size="21" :stroke-width="1.6" /></span
          ><strong>astra<span>studio</span></strong
          ><i>2.0</i>
        </button>
      </slot>
      <div class="aw-workspace-breadcrumb">
        <slot name="breadcrumb">
          <span>我的工作空间</span><ChevronRight :size="12" /><strong>大屏设计器</strong>
        </slot>
      </div>
      <div class="aw-top-actions">
        <button
          v-if="resolvedFeatures.ai"
          class="aw-copilot-launch"
          :class="{ 'is-running': agentBusy }"
          aria-label="打开大屏设计智能体"
          @click="openAgent"
        >
          <Sparkles :size="14" /><span>智能创作</span></button
        ><span class="aw-save-status"><i></i>{{ saveStatus }}</span>
        <button class="aw-secondary" @click="openPreview"><Eye :size="14" />预览</button
        ><button v-if="resolvedFeatures.publish" class="aw-primary" @click="openPublish">
          <Share2 :size="14" />发布大屏</button
        ><slot name="toolbar-actions" :project="project" :save="w.save" :raw="w.raw"></slot
        ><button
          v-if="!embedded"
          class="aw-avatar"
          :title="
            isBackendEnabled
              ? session?.user?.name || '登录以同步云端项目'
              : '本地独立工作空间 · 打开项目管理'
          "
          @click="isBackendEnabled ? (modal = 'publish') : openNav('projects')"
        >
          {{ session?.user?.name?.slice(0, 1) || 'A' }}
        </button>
      </div>
    </header>
    <div class="aw-workspace">
      <nav class="aw-rail" aria-label="工作区导航">
        <div>
          <button
            v-for="item in navItems"
            :key="item.id"
            :disabled="item.id === 'sources' && (readonly || !!agentDraft)"
            :class="{ active: nav === item.id }"
            :aria-label="item.name"
            :aria-pressed="nav === item.id"
            :aria-expanded="nav === item.id && libraryOpen"
            aria-controls="aw-library-panel"
            @click="openNav(item.id, true)"
          >
            <component :is="item.icon" :size="19" :stroke-width="1.6" /><span>{{ item.name }}</span>
          </button>
        </div>
        <div>
          <button
            v-if="resolvedFeatures.headerStudio"
            title="编辑科技 Header"
            aria-label="打开 Header 设计器"
            @click="editHeader()"
          >
            <PanelTop :size="18" /><span>Header</span></button
          ><button aria-label="帮助与快捷键" @click="modal = 'help'">
            <HelpCircle :size="19" /><span>帮助</span>
          </button>
        </div>
      </nav>
      <aside v-show="libraryOpen" id="aw-library-panel" class="aw-library" aria-label="资源面板">
        <div class="aw-library-heading">
          <h2>
            {{ navItems.find((i) => i.id === nav)?.name
            }}{{
              nav === 'components'
                ? '库'
                : nav === 'templates'
                  ? '市场'
                  : nav === 'assets'
                    ? '库'
                    : ''
            }}
          </h2>
          <span>{{
            nav === 'components'
              ? libraryCount
              : nav === 'layers'
                ? objectCount
                : nav === 'templates'
                  ? templates.length
                  : nav === 'assets'
                    ? libraryAssets.length
                    : nav === 'sources'
                      ? sourceList.length
                      : ''
          }}</span><button v-if="nav === 'assets'" title="上传素材" @click="fileInput.click()">
            <Plus :size="16" /></button
          ><button v-if="nav === 'projects'" title="新建项目" @click="w.applyTemplate('blank')">
            <Plus :size="16" /></button
          ><button
            v-if="nav === 'sources'"
            title="新增数据源"
            :disabled="readonly || !!agentDraft"
            @click="createSourceDraft"
          >
            <Plus :size="16" /></button
          ><button
            class="aw-library-collapse"
            aria-label="收起资源面板"
            title="收起左侧面板"
            @click="toggleLibrary"
          >
            <PanelLeft :size="16" />
          </button>
        </div>
        <template v-if="nav === 'components'"
          ><p class="aw-library-subtitle">拖入画布，让想法即刻呈现。</p>
          <div class="aw-search">
            <Search :size="14" /><input
              v-model="query"
              placeholder="搜索组件…"
              aria-label="搜索组件"
            /><span>⌕</span>
          </div>
          <div class="aw-component-categories">
            <button
              v-for="c in categories"
              :key="c"
              :class="{ active: category === c }"
              @click="category = c"
            >
              {{ c }}
            </button>
          </div>
          <div class="aw-component-list">
            <button
              v-for="item in filtered"
              :key="item.type"
              draggable="true"
              class="aw-component-card"
              :title="item.description"
              @dragstart="dragComponent($event, item)"
              @click="add(item.type)"
            >
              <div><MiniPreview :type="item.type" /><span class="aw-card-add">+</span></div>
              <strong>{{ item.name }}</strong>
            </button>
            <div v-if="!filtered.length" class="aw-empty-state">
              没有找到这个组件<br /><button
                @click="
                  query = '';
                  category = '全部';
                "
              >
                查看全部组件
              </button>
            </div>
          </div>
          <div class="aw-library-footer"><i></i>原生 SVG · ECharts · Three.js</div></template
        >
        <template v-else-if="nav === 'templates'"
          ><p class="aw-library-subtitle">城市、空间地图与机械孪生。预览后，自由创作。</p>
          <div class="aw-template-list">
            <article v-for="t in templates" :key="t.id" class="aw-template-card">
              <button
                class="aw-template-thumb"
                :aria-label="'使用模板 ' + t.name"
                :style="{ '--template-accent': t.color }"
                @click="w.applyTemplate(t.id)"
              >
                <TemplatePreview v-if="t.id !== 'blank'" :template="t" /><Plus
                  v-else
                  :size="27"
                  :stroke-width="1"
                />
              </button>
              <div>
                <strong>{{ t.name }}</strong><span
                  >{{ t.tag }}
                  <i
                    v-if="
                      [
                        'city',
                        'industry',
                        'agriculture',
                        'campus',
                        'regions',
                        'gis',
                        'machine',
                      ].includes(t.id)
                    "
                    >NEW</i
                  ></span
                >
                <p>{{ t.description }}</p>
                <div class="aw-template-actions">
                  <a
                    v-if="
                      !embedded &&
                      [
                        'city',
                        'industry',
                        'agriculture',
                        'campus',
                        'regions',
                        'gis',
                        'machine',
                      ].includes(t.id)
                    "
                    :href="sitePath('/templates/' + t.id + '/')"
                    target="_blank"
                    rel="noopener"
                    >全屏预览 <ArrowUpRight :size="10" /></a
                  ><button @click="w.applyTemplate(t.id)">使用模板 <Plus :size="10" /></button>
                </div>
              </div>
            </article>
          </div>
          <div class="aw-library-footer">切换模板时，当前项目会自动保存。</div></template
        >
        <template v-else-if="nav === 'layers'"
          ><p class="aw-library-subtitle">上方组件位于更高图层；支持拖拽调序，双击重命名。</p>
          <div class="aw-layer-list">
            <div
              v-for="n in [...project.nodes].reverse()"
              :key="n.id"
              draggable="true"
              class="aw-layer-row"
              :class="{
                active: selectedIds.includes(n.id),
                hidden: !n.visible,
                'is-drag-over': dragOverLayerId === n.id && draggingLayerId !== n.id,
              }"
              @dragstart="draggingLayerId = n.id"
              @dragend="
                draggingLayerId = '';
                dragOverLayerId = '';
              "
              @dragover.prevent="dragOverLayerId = n.id"
              @dragleave="dragOverLayerId === n.id && (dragOverLayerId = '')"
              @drop.prevent="onLayerDrop(n)"
            >
              <button
                class="aw-layer-select"
                @click="w.select(n, $event.shiftKey)"
                @dblclick.stop="startLayerRename(n)"
              >
                <component
                  :is="
                    ['scene', 'globe', 'model', 'map'].includes(n.type)
                      ? Box
                      : chartTypes.includes(n.type)
                        ? Database
                        : n.type === 'header'
                          ? PanelTop
                          : Shapes
                  "
                  :size="14"
                /><span
                  ><input
                    v-if="renamingLayerId === n.id"
                    v-model="renamingLayerName"
                    class="aw-layer-rename-input"
                    aria-label="重命名图层"
                    maxlength="60"
                    autofocus
                    @click.stop
                    @keydown.enter.prevent="commitLayerRename(n)"
                    @keydown.esc.stop="renamingLayerId = ''"
                    @blur="commitLayerRename(n)"
                  /><strong v-else>{{ n.name }}</strong
                  ><small
                    >{{ n.group ? '组合 · ' : '' }}{{ Math.round(n.w) }} ×
                    {{ Math.round(n.h) }}</small
                  ></span
                ></button
              ><button :aria-label="(n.locked ? '解锁' : '锁定') + n.name" @click="toggleLock(n)">
                <component :is="n.locked ? Lock : Unlock" :size="12" /></button
              ><button
                :aria-label="(n.visible ? '隐藏' : '显示') + n.name"
                @click="toggleVisible(n)"
              >
                <component :is="n.visible ? Eye : EyeOff" :size="13" />
              </button>
            </div>
            <div v-if="!project.nodes.length" class="aw-empty-state">
              画布还是空的<br />从组件库添加第一个组件吧。
            </div>
          </div>
          <div class="aw-library-footer">拖拽调整层级 · 双击改名 · ⌘G 组合</div></template
        >
        <template v-else-if="nav === 'assets'"
          ><p class="aw-library-subtitle">把你的品牌、场景和想象带进来。</p>
          <button class="aw-upload-zone" :disabled="busy" @click="fileInput.click()">
            <Upload :size="22" :stroke-width="1.4" /><strong>{{
              busy ? '正在处理素材…' : '上传自定义素材'
            }}</strong
            ><span>图片 / 视频 / SVG / GLB / glTF</span><small>单个文件最大 50 MB · 本机保存</small>
          </button>
          <div class="aw-asset-list">
            <article v-for="asset in libraryAssets" :key="asset.id">
              <button
                class="aw-asset-thumb"
                :aria-label="'添加素材 ' + asset.name"
                @click="w.useAsset(asset)"
              >
                <img
                  v-if="['image', 'svg'].includes(asset.type)"
                  :src="assetUrl(asset)"
                  :alt="asset.name"
                  loading="lazy"
                /><component
                  v-else
                  :is="asset.type === 'model' ? Box : Video"
                  :size="28"
                  :stroke-width="1"
                /><i>+</i>
              </button>
              <div>
                <strong :title="asset.name">{{ asset.name }}</strong><span
                  >{{ asset.type.toUpperCase() }} ·
                  {{ (asset.size / 1024 / 1024).toFixed(1) }} MB</span
                ><button :aria-label="'删除素材 ' + asset.name" @click="w.deleteAsset(asset)">
                  <Trash2 :size="11" />
                </button>
              </div>
              <button
                class="aw-asset-bg"
                v-if="['image', 'svg'].includes(asset.type)"
                @click="
                  project.background.assetId === asset.id
                    ? w.clearBackgroundImage()
                    : w.setBackgroundAsset(asset)
                "
              >
                {{ project.background.assetId === asset.id ? '清除画布背景' : '设为画布背景' }}
              </button>
            </article>
            <button class="aw-model-sample" @click="add('model')">
              <Box :size="21" />
              <div><strong>工业设备示例模型</strong><span>内置 GLB · 可拾取 · 带动画</span></div>
              <Plus :size="14" />
            </button></div
        ></template>
        <template v-else-if="nav === 'projects'"
          ><p class="aw-library-subtitle">你的创作，始终在这里。</p>
          <button class="aw-new-project" @click="w.applyTemplate('blank')">
            <Plus :size="15" />新建空白大屏
          </button>
          <div class="aw-project-list">
            <div v-for="p in projects" :key="p.id" class="aw-project-row-wrap">
              <button :class="{ active: p.id === project.id }" @click="w.setProject(p)">
                <span><Monitor :size="19" /></span>
                <div>
                  <strong>{{ p.name }}</strong><small
                    >{{ p.width }} × {{ p.height }} · {{ p.nodes.length }} 个组件</small
                  ><time>{{ new Date(p.updatedAt).toLocaleDateString('zh-CN') }}</time>
                </div>
                <Check v-if="p.id === project.id" :size="13" />
              </button>
              <div class="aw-item-actions">
                <button
                  :aria-label="'复制项目 ' + p.name"
                  title="复制项目"
                  @click.stop="w.duplicateProject(p)"
                >
                  <Copy :size="12" />
                </button>
                <button
                  class="danger"
                  :aria-label="'删除项目 ' + p.name"
                  title="删除项目"
                  @click.stop="w.deleteProject(p.id)"
                >
                  <Trash2 :size="12" />
                </button>
              </div>
            </div>
          </div>
          <div
            v-if="cloudProjects.some((p) => !projects.some((local) => local.id === p.id))"
            class="aw-cloud-project-list"
          >
            <h3>云端项目</h3>
            <button
              v-for="p in cloudProjects.filter((p) => !projects.some((local) => local.id === p.id))"
              :key="p.id"
              @click="openCloudProject(p.id)"
            >
              <Cloud :size="15" /><span>{{ p.name }}</span
              ><ArrowUpRight :size="11" />
            </button>
          </div>
          <div class="aw-project-import">
            <button class="aw-secondary wide" @click="jsonInput.click()">
              <Upload :size="13" />导入项目配置
            </button>
            <p>
              {{
                isBackendEnabled
                  ? '本机草稿保存在当前浏览器。发布后获得跨设备分享链接。'
                  : '项目草稿保存在当前浏览器，支持导出 JSON / 项目包进行备份或迁移。'
              }}
            </p>
          </div></template
        >
        <template v-else-if="nav === 'history'"
          ><p class="aw-library-subtitle">每一次尝试，都有回到原点的自由。</p>
          <div class="aw-history-actions">
            <div class="aw-snapshot-create">
              <input
                v-model="snapshotName"
                class="aw-snapshot-input"
                aria-label="快照备注名称"
                placeholder="快照备注名（可选）"
                maxlength="60"
                @keydown.enter.prevent="localSnapshot"
              />
              <button class="aw-primary wide" @click="localSnapshot">
                <Plus :size="13" />保存设计快照
              </button>
            </div>
            <button
              v-if="isBackendEnabled"
              class="aw-secondary wide"
              :disabled="busy || !isBackendEnabled"
              :title="isBackendEnabled ? '保存云端版本' : '纯前端本地模式未连接云端后端'"
              @click="cloudSnapshot"
            >
              <CloudUpload :size="13" />{{
                isBackendEnabled ? '保存云端版本' : '保存云端版本（需后端）'
              }}
            </button>
          </div>
          <div class="aw-version-list">
            <div v-for="s in [...snapshots, ...cloudVersions]" :key="s.id">
              <span class="aw-version-dot"></span>
              <div>
                <input
                  v-if="s.project && renamingSnapshotId === s.id"
                  v-model="renamingSnapshotName"
                  class="aw-layer-rename-input"
                  aria-label="重命名快照"
                  maxlength="60"
                  autofocus
                  @keydown.enter.prevent="commitSnapshotRename(s)"
                  @keydown.esc.stop="renamingSnapshotId = ''"
                  @blur="commitSnapshotRename(s)"
                />
                <strong v-else>{{ s.name }}</strong><small
                  >{{ s.project ? '本机快照' : '云端版本' }} ·
                  {{
                    new Date(s.createdAt || s.created_at).toLocaleString('zh-CN', {
                      month: '2-digit',
                      day: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  }}</small
                >
                <div class="aw-snapshot-actions">
                  <button @click="s.project ? w.restoreSnapshot(s) : restoreCloud(s)">
                    恢复此版本 <History :size="11" />
                  </button>
                  <button
                    v-if="s.project"
                    :aria-label="'重命名快照 ' + s.name"
                    title="重命名快照"
                    @click="startSnapshotRename(s)"
                  >
                    <Pencil :size="11" />
                  </button>
                  <button
                    v-if="s.project"
                    class="danger"
                    :aria-label="'删除快照 ' + s.name"
                    title="删除快照"
                    @click="w.deleteSnapshot(s.id)"
                  >
                    <Trash2 :size="11" />
                  </button>
                </div>
              </div>
            </div>
            <div v-if="!snapshots.length && !cloudVersions.length" class="aw-empty-state">
              还没有历史快照<br />在重要修改前，保存一个版本。
            </div>
          </div>
          <div class="aw-library-footer">恢复后仍可撤销。发布会自动保存云端版本。</div></template
        >
        <template v-else-if="nav === 'sources'"
          ><p class="aw-library-subtitle">项目内的组件和组态图元共用数据源。</p>
          <button
            type="button"
            class="aw-primary aw-source-add-btn"
            :disabled="readonly || !!agentDraft"
            @click="createSourceDraft"
          >
            <Plus :size="14" />新增数据源
          </button>
          <div class="aw-source-list">
            <button
              v-for="s in sourceList"
              :key="s.id"
              type="button"
              class="aw-source-item"
              :class="{ active: activeSourceId === s.id }"
              @click="selectSourceItem(s.id)"
            >
              <Database :size="15" />
              <span class="aw-source-item-meta">
                <strong>{{ s.name || s.id }}</strong>
                <small>{{ sourceTypeNames[s.kind] || s.kind }} · {{ s.id }}</small>
              </span>
              <em v-if="pendingNewSource?.id === s.id" class="aw-source-unsaved">未保存</em>
            </button>
            <div v-if="!sourceList.length" class="aw-empty-state">
              暂无项目数据源<br />点击上方「新增数据源」，即可供组件和组态图元共用。
            </div>
          </div>
          <div class="aw-library-footer">点击列表项在右侧展开详情 · Esc 关闭</div></template
        >
      </aside>
      <Transition name="aw-source-drawer">
        <div v-if="sourceDrawerOpen" class="aw-source-drawer-layer">
          <DataSourcesPanel
            :source="activeSourceDraft"
            :is-new="activeSourceIsNew"
            :variables="{ ...project.variables, projectId: project.id }"
            :used-ids="usedSourceIds"
            @save="saveSingleSource"
            @delete="deleteSingleSource"
            @close="closeSourceDrawer"
          />
        </div>
      </Transition>
      <main class="aw-main">
        <div class="aw-document-bar">
          <div>
            <FolderOpen :size="15" /><input
              v-model="project.name"
              aria-label="大屏名称"
              maxlength="80"
              @change="w.record()"
            />
            <div class="aw-doc-wrap">
              <button
                class="aw-document-tag-btn"
                aria-label="大屏文档菜单"
                aria-haspopup="menu"
                :aria-expanded="showDocMenu"
                @click.stop="showDocMenu = !showDocMenu"
              >
                大屏 <ChevronDown :size="12" />
              </button>
              <div v-if="showDocMenu" class="aw-popup-menu">
                <button
                  @click="
                    w.duplicateProject(project);
                    showDocMenu = false;
                  "
                >
                  <Copy :size="13" />复制当前大屏
                </button>
                <button
                  @click="
                    localSnapshot();
                    showDocMenu = false;
                  "
                >
                  <Save :size="13" />保存设计快照
                </button>
                <button
                  @click="
                    openStandalonePlayer();
                    showDocMenu = false;
                  "
                >
                  <ExternalLink :size="13" />新窗口全屏运行
                </button>
                <button
                  @click="
                    exportConfig();
                    showDocMenu = false;
                  "
                >
                  <FileJson :size="13" />导出 JSON 配置
                </button>
                <button
                  :disabled="busy"
                  @click="
                    exportPackage();
                    showDocMenu = false;
                  "
                >
                  <Download :size="13" />打包项目与素材
                </button>
              </div>
            </div>
          </div>
          <div>
            <div class="aw-panel-tools" role="group" aria-label="面板布局">
              <button
                aria-label="切换左侧面板"
                :title="libraryOpen ? '收起左侧面板' : '展开左侧面板'"
                :aria-expanded="libraryOpen"
                aria-controls="aw-library-panel"
                @click="toggleLibrary"
              >
                <PanelLeft :size="16" /></button
              ><button
                :aria-label="focusMode ? '退出专注模式' : '专注画布'"
                :title="focusMode ? '恢复面板布局' : '同时收起左右面板'"
                :aria-pressed="focusMode"
                @click="toggleFocus"
              >
                <component :is="focusMode ? Minimize2 : Maximize2" :size="15" /></button
              ><button
                aria-label="切换右侧面板"
                :title="rightOpen ? '收起右侧面板' : '展开右侧面板'"
                :aria-expanded="rightOpen"
                :aria-controls="rightPanel === 'agent' ? 'aw-agent-panel' : 'aw-property-panel'"
                @click="toggleRightPanel"
              >
                <PanelRight :size="16" />
              </button>
            </div>
            <button aria-label="撤销" title="撤销 ⌘Z" :disabled="!canUndo" @click="w.undo">
              <Undo2 :size="15" /></button
            ><button aria-label="重做" title="重做 ⌘⇧Z" :disabled="!canRedo" @click="w.redo">
              <Redo2 :size="15" /></button
            ><i></i>
            <div v-if="resolvedFeatures.export" class="aw-more-wrap">
              <button
                title="导入导出与更多操作"
                aria-label="导入导出菜单"
                @click="showMore = !showMore"
              >
                <MoreHorizontal :size="18" />
              </button>
              <div v-if="showMore" class="aw-popup-menu">
                <button
                  @click="
                    jsonInput.click();
                    showMore = false;
                  "
                >
                  <Upload :size="13" />导入项目配置</button
                ><button @click="exportConfig"><FileJson :size="13" />导出 JSON 配置</button
                ><button :disabled="busy" @click="exportPackage">
                  <Download :size="13" />打包项目与素材</button
                ><a v-if="!embedded" :href="sitePath('/city/')" target="_blank"
                  ><ExternalLink :size="13" />查看原智慧城市大屏</a
                >
              </div>
            </div>
          </div>
        </div>
        <div class="aw-edit-toolbar" role="toolbar" aria-label="画布编辑工具">
          <div>
            <button
              :class="{ active: !editor?.hand }"
              aria-label="选择工具"
              title="选择 V"
              @click="editor.hand = false"
            >
              <MousePointer2 :size="16" /></button
            ><button
              :class="{ active: editor?.hand }"
              aria-label="平移工具"
              title="平移 H / Space"
              @click="editor.hand = !editor.hand"
            >
              <Hand :size="16" /></button
            ><i></i
            ><button
              :class="{ active: project.grid }"
              :aria-pressed="project.grid"
              :title="project.grid ? '隐藏智能网格' : '显示智能网格'"
              aria-label="显示智能网格"
              @click="
                project.grid = !project.grid;
                w.record();
              "
            >
              <Grid2X2 :size="16" /></button
            ><button
              :class="{ active: project.snap }"
              :aria-pressed="project.snap"
              :title="project.snap ? '关闭自动吸附对齐' : '开启自动吸附对齐'"
              aria-label="自动吸附对齐"
              @click="
                project.snap = !project.snap;
                w.record();
              "
            >
              <Magnet :size="16" /></button
            ><i></i>
            <div class="aw-align-wrap">
              <button
                :disabled="!selected.length"
                title="对齐与排列"
                aria-label="对齐与排列"
                aria-haspopup="menu"
                :aria-expanded="showAlign"
                @click="showAlign = !showAlign"
              >
                <AlignLeft :size="16" /><ChevronDown :size="10" />
              </button>
              <div v-if="showAlign" class="aw-popup-menu align-menu">
                <span>对齐组件</span>
                <div>
                  <button
                    v-for="[mode, name, icon] in [
                      ['left', '左对齐', AlignLeft],
                      ['center', '水平居中', AlignCenter],
                      ['right', '右对齐', AlignRight],
                      ['top', '顶部对齐', AlignStartVertical],
                      ['middle', '垂直居中', AlignVerticalJustifyCenter],
                      ['bottom', '底部对齐', AlignEndVertical],
                    ]"
                    :key="mode"
                    :aria-label="name"
                    :title="name"
                    @click="
                      w.align(mode);
                      showAlign = false;
                    "
                  >
                    <component :is="icon" :size="16" />
                  </button>
                </div>
                <button
                  @click="
                    w.distribute('x');
                    showAlign = false;
                  "
                >
                  <MoveHorizontal :size="14" />水平等间距</button
                ><button
                  @click="
                    w.distribute('y');
                    showAlign = false;
                  "
                >
                  <MoveVertical :size="14" />垂直等间距
                </button>
              </div>
            </div>
            <button
              :disabled="selected.length < 2"
              title="组合 ⌘G"
              aria-label="组合所选组件"
              @click="w.group"
            >
              <Group :size="16" /></button
            ><button
              :disabled="!selected.some((n) => n.group)"
              title="取消组合 ⌘⇧G"
              aria-label="取消组合"
              @click="w.ungroup"
            >
              <Ungroup :size="16" /></button
            ><i></i
            ><button
              :disabled="!selected.length"
              title="上移一层"
              aria-label="上移一层"
              @click="w.reorder('up')"
            >
              <ArrowUp :size="15" /></button
            ><button
              :disabled="!selected.length"
              title="下移一层"
              aria-label="下移一层"
              @click="w.reorder('down')"
            >
              <ArrowDown :size="15" /></button
            ><button
              :disabled="!selected.length"
              title="置顶"
              aria-label="置顶"
              @click="w.reorder('front')"
            >
              <ArrowUpToLine :size="15" /></button
            ><button
              :disabled="!selected.length"
              title="置底"
              aria-label="置底"
              @click="w.reorder('back')"
            >
              <ArrowDownToLine :size="15" /></button
            ><button
              :disabled="!selected.length"
              title="复制 ⌘D"
              aria-label="复制组件"
              @click="w.duplicate"
            >
              <Copy :size="15" /></button
            ><button
              :disabled="!selected.length"
              title="删除 Delete"
              aria-label="删除组件"
              @click="w.remove"
            >
              <Trash2 :size="15" />
            </button>
          </div>
          <div>
            <div v-if="agentDraft" class="aw-agent-draft-bar">
              <Sparkles :size="12" /><span>{{
                showAgentDraft ? '智能草稿 · 未应用' : '查看原稿'
              }}</span
              ><button @click="showAgentDraft = !showAgentDraft">
                {{ showAgentDraft ? '对比原稿' : '预览草稿' }}
              </button>
            </div>
            <button
              v-if="resolvedFeatures.codeEditor && codeTarget && !agentDraft"
              class="aw-code-edit-launch"
              aria-label="打开前端代码工作区"
              @click="editCode()"
            >
              <Code2 :size="13" />代码</button
            ><button
              v-if="sceneTarget && !agentDraft"
              class="aw-scene-edit-launch"
              aria-label="进入当前 3D 场景编辑"
              @click="editScene()"
            >
              <Box :size="14" />场景编辑</button
            ><button
              v-if="scadaTarget && !agentDraft"
              class="aw-scene-edit-launch"
              aria-label="进入当前组态编辑"
              @click="editScada()"
            >
              <Workflow :size="14" />组态编辑</button
            ><span>{{
              selected.length ? selected.length + ' 个已选' : objectCount + ' 个组件'
            }}</span
            ><button
              :title="playing ? '暂停动效' : '播放动效'"
              :aria-label="playing ? '暂停动效' : '播放动效'"
              @click="playing = !playing"
            >
              <component :is="playing ? Pause : Play" :size="14" /></button
            ><button
              :title="inspectorOpen ? '收起配置面板' : '展开配置面板'"
              aria-label="切换配置面板"
              :aria-expanded="inspectorOpen"
              aria-controls="aw-property-panel"
              @click="toggleInspector"
            >
              <Settings2 :size="16" />
            </button>
          </div>
        </div>
        <CanvasEditor
          v-if="ready"
          ref="editor"
          :project="agentDraft && showAgentDraft ? agentDraft : project"
          :readonly="readonly || (!!agentDraft && showAgentDraft)"
          :selected-ids="agentDraft && showAgentDraft ? [] : selectedIds"
          :playing="playing && !modal"
          :assets="assetUrls"
          @select="w.select"
          @selection="selectedIds = $event"
          @record="w.record"
          @transaction-start="w.beginTransaction"
          @transaction-end="w.commitTransaction"
          @transaction-cancel="w.cancelTransaction"
          @context-menu="openContextMenu"
          @add="add"
        />
        <div v-else class="aw-workbench-loading">
          <LoaderCircle :size="24" class="spin" />正在恢复你的工作空间
        </div>
        <button
          class="aw-panel-handle aw-panel-handle-left"
          :aria-label="libraryOpen ? '收起左侧面板' : '展开左侧面板'"
          :title="libraryOpen ? '收起左侧面板' : '展开左侧面板'"
          :aria-expanded="libraryOpen"
          aria-controls="aw-library-panel"
          @click="toggleLibrary"
        >
          <component :is="libraryOpen ? ChevronLeft : ChevronRight" :size="14" /></button
        ><button
          class="aw-panel-handle aw-panel-handle-right"
          :aria-label="rightOpen ? '收起右侧面板' : '展开右侧面板'"
          :title="rightOpen ? '收起右侧面板' : '展开右侧面板'"
          :aria-expanded="rightOpen"
          :aria-controls="rightPanel === 'agent' ? 'aw-agent-panel' : 'aw-property-panel'"
          @click="toggleRightPanel"
        >
          <component :is="rightOpen ? ChevronRight : ChevronLeft" :size="14" /><i
            v-if="agentBusy && !rightOpen"
            class="aw-panel-task-dot"
          ></i>
        </button>
        <footer class="aw-statusbar">
          <span
            ><i></i>{{ isBackendEnabled ? '云端联调模式' : '纯前端展示模式' }}
            <b>{{
              dynamicDataCount > 0 ? '已接入 ' + dynamicDataCount + ' 个动态数据源' : '本地演示数据'
            }}</b></span
          ><span
            >WebGL / SVG / ECharts
            <button @click="modal = 'help'"><Keyboard :size="12" />快捷键</button></span
          >
        </footer>
      </main>
      <PropertyPanel
        @code-edit="editCode(selection)"
        @header-edit="editHeader(selection)"
        @scene-edit="editScene(selection)"
        @scada-edit="editScada(selection)"
        @open-sources="openSourcesPanel"
        @clear-bg="w.clearBackgroundImage"
        v-if="inspectorLoaded"
        v-show="inspectorOpen"
        id="aw-property-panel"
        aria-label="配置面板"
        :project="project"
        :node="selection"
        :selected="selected"
        :count="selected.length"
        @record="w.record"
        @notify="w.notify"
        @assets="openNav('assets')"
        @close="closeRightPanel"
      />
      <AgentPanel
        id="aw-agent-panel"
        v-if="resolvedFeatures.ai && agentLoaded"
        :visible="agentOpen"
        :project="project"
        :revision="revision"
        :selected-ids="selectedIds"
        :apply-design="applyAgentDraft"
        :undo-design="undoAgentDraft"
        @close="closeRightPanel"
        @draft="previewAgentDraft"
        @busy="agentBusy = $event"
        @notify="w.notify"
      />
      <button
        v-if="libraryOpen || rightOpen"
        class="aw-panel-backdrop"
        aria-label="收起面板并返回画布"
        @click="
          libraryOpen = false;
          rightOpen = false;
        "
      ></button>
    </div>
    <input
      ref="fileInput"
      type="file"
      multiple
      accept=".glb,.gltf,.svg,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm"
      hidden
      @change="files"
    /><input ref="jsonInput" type="file" accept=".json,.zip" hidden @change="importConfig" />
    <Transition name="aw-toast"
      ><div
        v-if="toast && modal !== 'scene' && modal !== 'header'"
        class="aw-toast-message"
        role="status"
      >
        <CheckCheck :size="16" />{{ toast }}
      </div></Transition
    >
    <HeaderStudio
      v-if="modal === 'header' && headerDraft"
      embedded
      :initial-config="headerDraft"
      :target-name="headerEditingNode?.name"
      :applying="headerApplying"
      @apply="applyHeader"
      @cancel="modal = null"
      ><template #preview="{ config, playing: headerPlaying }"
        ><ScreenPlayer
          :project="headerPreviewProject(config)"
          :playing="headerPlaying"
          :assets="assetUrls"
          mode="contain" /></template
    ></HeaderStudio>
    <CodeEditor
      v-if="modal === 'code' && codeEditingNode"
      :node="codeEditingNode"
      :theme="currentTheme"
      :assets="assetUrls"
      @apply="applyCode"
      @cancel="modal = null"
    />
    <SceneEditor
      v-if="modal === 'scene' && sceneEditingNode"
      :node="sceneEditingNode"
      :theme="currentTheme"
      :assets="assetUrls"
      :model-assets="libraryAssets"
      :upload-models="w.addAssets"
      :include-asset="w.includeAsset"
      @apply="applyScene"
      @cancel="modal = null"
    />
    <ScadaEditorModal
      v-if="modal === 'scada' && scadaEditingNode"
      :node="scadaEditingNode"
      :theme="currentTheme"
      :screen-bg="project.background?.color || currentTheme.bg"
      :sources="project.dataSources"
      :variables="{ ...project.variables, projectId: project.id }"
      @apply="applyScada($event, true)"
      @save="applyScada($event, false)"
      @cancel="modal = null"
    />
    <div
      v-if="modal === 'preview'"
      class="aw-modal-backdrop preview-backdrop"
      @click.self="modal = null"
    >
      <section
        class="aw-dialog aw-preview-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="大屏实时预览"
      >
        <header>
          <div>
            <span class="aw-live-dot"></span><strong>{{ project.name }}</strong
            ><span>实时预览 · 点击组件体验交互联动</span>
          </div>
          <div>
            <select v-model="project.fit" aria-label="预览适配方式">
              <option value="contain">等比适应</option>
              <option value="cover">全屏铺满</option>
              <option value="width">宽度适应</option>
              <option value="stretch">拉伸填满</option></select
            ><button
              v-if="!embedded"
              title="在新标签页全屏独立运行"
              aria-label="新窗口独立运行"
              @click="openStandalonePlayer"
            >
              <ExternalLink :size="15" /></button
            ><button
              aria-label="预览全屏"
              @click="$event.currentTarget.closest('section').requestFullscreen?.()"
            >
              <Maximize2 :size="16" /></button
            ><button aria-label="关闭预览" @click="modal = null"><X :size="19" /></button>
          </div>
        </header>
        <ScreenPlayer
          :project="project"
          :playing="playing"
          :assets="assetUrls"
          :request="ctx.request"
          :transform-response="ctx.transformResponse"
          :asset-base-url="ctx.assetBaseUrl"
          @widget-action="emit('widget-action', $event)"
        />
        <footer>
          <span>真实场景交互 · 配置即所见</span
          ><button @click="playing = !playing">
            <component :is="playing ? Pause : Play" :size="14" />{{
              playing ? '暂停动效' : '播放动效'
            }}
          </button>
        </footer>
      </section>
    </div>
    <div
      v-if="resolvedFeatures.publish && modal === 'publish'"
      class="aw-modal-backdrop"
      @click.self="!busy && (modal = null)"
    >
      <section
        class="aw-dialog aw-publish-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="发布大屏"
      >
        <header>
          <div><Share2 :size="17" /><strong>让你的设计，被看见。</strong></div>
          <button aria-label="关闭发布" :disabled="busy" @click="modal = null">
            <X :size="18" />
          </button>
        </header>
        <div class="aw-publish-body">
          <div class="aw-publish-summary">
            <span><Monitor :size="24" :stroke-width="1.3" /></span>
            <div>
              <strong>{{ project.name }}</strong><small
                >{{ project.width }} × {{ project.height }} · {{ objectCount }} 个组件</small
              >
            </div>
            <i>READY</i>
          </div>
          <template v-if="!shareUrl"
            ><p class="aw-publish-label">选择访问方式</p>
            <div class="aw-access-modes">
              <button
                v-for="m in [
                  { id: 'public', name: '公开分享', icon: Globe2, description: '持有链接即可查看' },
                  {
                    id: 'password',
                    name: '密码查看',
                    icon: Lock,
                    description: '输入正确密码后查看',
                  },
                  {
                    id: 'token',
                    name: 'Token 验证',
                    icon: ShieldCheck,
                    description: '使用独立访问令牌',
                  },
                ]"
                :class="{ active: publishMode === m.id }"
                @click="publishMode = m.id"
              >
                <component :is="m.icon" :size="18" /><strong>{{ m.name }}</strong
                ><span>{{ m.description }}</span
                ><Check v-if="publishMode === m.id" :size="13" />
              </button>
            </div>
            <label v-if="publishMode === 'password'" class="aw-publish-password"
              >查看密码<input
                v-model="password"
                type="password"
                minlength="6"
                autocomplete="new-password"
                placeholder="设置至少 6 位密码"
                aria-label="大屏查看密码"
            /></label>
            <div class="aw-publish-note">
              <History :size="15" />
              <p>发布时自动保存云端快照，可在历史中恢复。上传素材会同步到你的账号。</p>
            </div>
            <div v-if="!cloudReady" class="aw-signin-note">
              <LogIn :size="16" />
              <div>
                <strong>{{
                  isStaticHosting
                    ? '当前为静态托管本机模式'
                    : !isBackendEnabled
                      ? '当前为纯前端本地独立运行模式'
                      : '登录后发布并同步到云端'
                }}</strong>
                <p>
                  {{
                    isStaticHosting
                      ? '可编辑、预览和导出项目；云端保存、SQL 与受保护分享需要连接独立后端服务。'
                      : !isBackendEnabled
                        ? '编辑、本地预览、IndexedDB 自动保存、快照与 JSON/ZIP 导出均可离线使用；如需云端发布，请在 .env.local 设置 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server。'
                        : '编辑与本机保存无需登录。'
                  }}
                </p>
                <a
                  v-if="isBackendEnabled"
                  :href="session?.signInUrl || '/signin-with-chatgpt?return_to=%2F'"
                  target="_top"
                  >使用 ChatGPT 登录 <ArrowUpRight :size="13"
                /></a>
              </div>
            </div>
            <p v-if="publishError" class="aw-form-error">{{ publishError }}</p>
            <button
              class="aw-primary wide publish-action"
              :disabled="busy || !cloudReady"
              @click="publish"
            >
              <component :is="busy ? LoaderCircle : Share2" :class="{ spin: busy }" :size="15" />{{
                busy ? '正在同步素材并发布…' : '发布这个大屏'
              }}
            </button></template
          ><template v-else
            ><div class="aw-publish-success">
              <CheckCircle2 :size="30" :stroke-width="1.3" />
              <h3>已经准备好，与你的观众见面。</h3>
              <p>大屏已发布，访问权限已在服务端生效。</p>
            </div>
            <label class="aw-share-link"
              ><input :value="shareUrl" aria-label="大屏分享链接" readonly /><button
                @click="copyShare"
              >
                <Copy :size="15" /></button
            ></label>
            <p v-if="publishMode === 'token'" class="aw-field-note">
              该链接含访问令牌，请仅分享给需要查看的人。重新发布将更新令牌。
            </p>
            <a :href="shareUrl" class="aw-primary wide" target="_blank" rel="noopener"
              >打开已发布大屏 <ArrowUpRight :size="14" /></a
          ></template>
        </div>
      </section>
    </div>
    <div v-if="modal === 'help'" class="aw-modal-backdrop" @click.self="modal = null">
      <section
        class="aw-dialog aw-help-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="快速上手"
      >
        <header>
          <div><Keyboard :size="18" /><strong>让灵感，少一些等待。</strong></div>
          <button aria-label="关闭帮助" @click="modal = null"><X :size="18" /></button>
        </header>
        <div>
          <p>
            {{
              isBackendEnabled
                ? '拖入组件 → 配置样式与数据 → 实时预览 → 发布分享'
                : '拖入组件 → 配置样式与数据 → 实时预览 → 导出配置'
            }}
          </p>
          <dl>
            <template
              v-for="[name, key] in [
                ['选择 / 平移', 'V / H'],
                ['临时平移画布', 'Space + 拖动'],
                ['多选组件', 'Shift + 点击 / 框选'],
                ['单独选择组合内组件', '双击'],
                ['撤销 / 重做', '⌘ Z / ⌘ ⇧ Z / Ctrl Y'],
                ['复制组件', '⌘ D'],
                ['复制 / 粘贴', '⌘ C / ⌘ V'],
                ['组合 / 解组', '⌘ G / ⌘ ⇧ G'],
                ['精细移动 / 快速移动', '方向键 / Shift + 方向键'],
                ['旋转组件', '拖动顶部旋转手柄（Shift 15°）'],
                ['等比缩放 / 关闭吸附', 'Shift / Alt + 拖动'],
                ['画布缩放', '⌘ + 滚轮'],
                ['保存 / 删除', '⌘ S / Delete'],
              ]"
              ><dt>{{ name }}</dt>
              <dd>{{ key }}</dd></template
            >
          </dl>
          <p>Windows / Linux 使用 Ctrl 替代 ⌘。所有演示数据均可替换为真实数据源。</p>
          <div class="aw-help-links">
            <a :href="sitePath('/header-studio/')" target="_blank"
              >Header Studio <ArrowUpRight :size="12" /></a
            ><a :href="sitePath('/city/')" target="_blank">城市大屏 <ArrowUpRight :size="12" /></a
            ><a :href="sitePath('/demo01/')" target="_blank">农业 <ArrowUpRight :size="12" /></a
            ><a :href="sitePath('/demo02/')" target="_blank">工业 <ArrowUpRight :size="12" /></a
            ><a :href="sitePath('/demo03/')" target="_blank">园区 <ArrowUpRight :size="12" /></a>
          </div>
        </div>
      </section>
    </div>
    <div
      v-if="contextMenu"
      class="aw-context-menu"
      role="menu"
      aria-label="画布快捷菜单"
      :style="{ left: contextMenu.x + 'px', top: contextMenu.y + 'px' }"
    >
      <template v-if="selected.length">
        <button
          @click="
            w.duplicate();
            contextMenu = null;
          "
        >
          <span>复制组件</span><small>⌘D</small>
        </button>
        <button
          @click="
            w.reorder('up');
            contextMenu = null;
          "
        >
          <span>上移一层</span>
        </button>
        <button
          @click="
            w.reorder('down');
            contextMenu = null;
          "
        >
          <span>下移一层</span>
        </button>
        <button
          @click="
            w.reorder('front');
            contextMenu = null;
          "
        >
          <span>置于顶层</span>
        </button>
        <button
          @click="
            w.reorder('back');
            contextMenu = null;
          "
        >
          <span>置于底层</span>
        </button>
        <i></i>
        <button
          v-if="selected.length >= 2"
          @click="
            w.group();
            contextMenu = null;
          "
        >
          <span>组合组件</span><small>⌘G</small>
        </button>
        <button
          v-if="selected.some((n) => n.group)"
          @click="
            w.ungroup();
            contextMenu = null;
          "
        >
          <span>取消组合</span><small>⌘⇧G</small>
        </button>
        <button
          v-if="selection"
          @click="
            toggleLock(selection);
            contextMenu = null;
          "
        >
          <span>{{ selection.locked ? '解锁组件' : '锁定组件' }}</span>
        </button>
        <button
          class="danger"
          @click="
            w.remove();
            contextMenu = null;
          "
        >
          <span>删除组件</span><small>Del</small>
        </button>
      </template>
      <template v-else>
        <button
          @click="
            openStandalonePlayer();
            contextMenu = null;
          "
        >
          <span>新窗口全屏运行</span>
        </button>
        <button
          @click="
            localSnapshot();
            contextMenu = null;
          "
        >
          <span>保存设计快照</span>
        </button>
        <button
          @click="
            selectedIds = project.nodes.filter((n) => !n.locked && n.visible).map((n) => n.id);
            contextMenu = null;
          "
        >
          <span>全选可用组件</span><small>⌘A</small>
        </button>
      </template>
    </div>
  </div>
</template>
