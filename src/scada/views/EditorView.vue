<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import {
  Alert as AAlert,
  Button as AButton,
  Input as AInput,
  Modal as AModal,
  Select as ASelect,
  SelectOption as ASelectOption,
  Spin as ASpin,
  Tag as ATag,
  Textarea as ATextarea,
} from 'ant-design-vue'
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  DragOutlined,
  EyeOutlined,
  FullscreenOutlined,
  HolderOutlined,
  RedoOutlined,
  SaveOutlined,
  SearchOutlined,
  SelectOutlined,
  TableOutlined,
  UndoOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
} from '@ant-design/icons-vue'
import { published, useScadaStore } from '../store'
import { errorMessage, isSvgView, newView, tagOptions, type Gauge, type ValueTransform, type View } from '../project'
import { mergeSvg, safeSvg, svgIds } from '../svg'
import { labels, nativeKind, type Control } from '../controls'
import {
  pipeDefaults,
  shapes,
  shapeTitle,
  newGauge,
  openSymbols,
  preloadOpenSymbol,
  resolveScadaAssetUrl,
} from '../library/catalog'
import { formatValueMapText, parseValueMapText } from '../library/datasource'
import { tbSymbolMeta } from '../library/tb-scada'
import { unsupported, type Property } from '../library/rules'
import RuleEditor from '../components/RuleEditor.vue'
import DisplayCanvas from '../components/DisplayCanvas.vue'
import EditorCanvas, { type CanvasSurface } from '../components/EditorCanvas.vue'
import ToolPreviewIcon from '../components/ToolPreviewIcon.vue'
import type { BgImageFit, CanvasFrame, GeometryPatch, Selection, Tool } from '../canvas-types'
import WorkbenchControl from '../../workbench/components/Control.vue'
import { borderStyles } from '../../workbench/catalog.js'
import { sitePath } from '../../paths.js'

const props = defineProps<{
  viewId?: string
  defaultCanvasSize?: { width: number; height: number }
  panelStyle?: Record<string, any>
  hostTheme?: { id?: string; bg?: string; panel?: string; accent?: string; text?: string; muted?: string }
  screenBg?: string
  transparentBg?: boolean
}>()
const emit = defineEmits<{
  'select-view': [id: string]
  'open-sources': []
  'saved': []
  'dirty-change': [dirty: boolean]
  'update:transparentBg': [value: boolean]
}>()

const project = useScadaStore()
const canvasComp = ref<CanvasFrame>()
const zoom = ref(1)
const autoFit = ref(true)
const gridSnap = ref(false)
const gridSize = ref(10)
const canvasWidth = ref(1920)
const canvasHeight = ref(1080)
const canvasBgColor = ref('')
const canvasBgImage = ref('')
const canvasBgImageFit = ref<BgImageFit>('contain')
const bgFileInput = ref<HTMLInputElement>()
const bgPresets = computed(() =>
  [
    ...new Set(
      [
        props.hostTheme?.panel,
        props.screenBg || props.hostTheme?.bg,
        '#0b1929',
        '#0f172a',
        '#1e293b',
        '#ffffff',
      ].filter((c): c is string => Boolean(c)),
    ),
  ],
)
const isFollowingComponentBg = computed(() => props.transparentBg !== false && !canvasBgColor.value)
const canvasSurface = computed<CanvasSurface>(() => {
  const baseBg = props.screenBg || props.hostTheme?.bg || '#06141f'
  const panelColor = props.hostTheme?.panel || '#0d2330'
  const s = props.panelStyle
  const bgOpacity = s?.bgOpacity ?? 65
  const panelBg = s?.background !== false ? `color-mix(in srgb, ${panelColor} ${bgOpacity}%, ${baseBg})` : baseBg
  const accent = s?.accent || props.hostTheme?.accent || '#6ce5c0'
  const textColor = s?.color || props.hostTheme?.text || '#d8eced'
  const borderType = s?.border || 'glass'
  const border =
    borderType === 'glass'
      ? `1px solid color-mix(in srgb, ${accent} 18%, transparent)`
      : borderType === 'line'
        ? `1px solid color-mix(in srgb, ${accent} 24%, transparent)`
        : borderType === 'gradient'
          ? `1px solid color-mix(in srgb, ${accent} 38%, transparent)`
          : borderType === 'solid'
            ? `1px solid color-mix(in srgb, ${panelColor} 80%, #fff 12%)`
            : undefined
  const backgroundImage = s?.backgroundImage
    ? `url(${sitePath(s.backgroundImage)})`
    : s?.texture === 'image'
      ? `url(${sitePath('/assets/city-panel-glass.png')})`
      : undefined
  const textureClass =
    s?.texture === 'grid' ? 'aw-texture-grid' : s?.texture === 'diagonal' ? 'aw-texture-diagonal' : undefined
  const skinClass = s?.skin ? `aw-skin-${s.skin}` : undefined
  return {
    usePanelBg: isFollowingComponentBg.value,
    background: panelBg,
    backgroundImage,
    border,
    borderRadius: `${s?.radius ?? 10}px`,
    boxShadow: s?.shadow ? `0 ${s.shadow / 3}px ${s.shadow}px rgba(0, 0, 0, 0.35)` : undefined,
    filter: s?.glow ? `drop-shadow(0 0 ${s.glow}px ${accent}55)` : undefined,
    textureClass,
    skinClass,
    cssVars: {
      '--aw-accent': accent,
      '--aw-text': textColor,
      '--aw-radius': `${s?.radius ?? 10}px`,
      color: textColor,
      fontFamily: s?.fontFamily || 'sans-serif',
      fontSize: `${s?.fontSize ?? 14}px`,
      fontWeight: String(s?.fontWeight ?? 500),
    },
  }
})
function toggleFollowComponentBg(follow: boolean) {
  emit('update:transparentBg', follow)
  if (follow) {
    updateCanvasBg({ bkcolor: '' })
  } else if (!canvasBgColor.value) {
    updateCanvasBg({ bkcolor: props.hostTheme?.panel || '#0d2330' })
  }
}
const draft = shallowRef<View>()
const selection = shallowRef<Selection | null>(null)
const tabItems = shallowRef<Record<string, Gauge>>({})
const controls = shallowRef<Record<string, Control>>({})
const elements = shallowRef<ReturnType<CanvasFrame['elements']>>([])
const displayLayers = computed(() => [...elements.value].reverse())
const draggingLayerId = ref<string | null>(null)
const dropTarget = ref<{ id: string; pos: 'above' | 'below' } | null>(null)
const leftTab = ref<'library' | 'layers'>('library')
const preview = shallowRef<View>()
const data = computed(() => controls.value[selection.value?.id ?? ''] ?? {})
const isState = computed(() => ['rect', 'circle', 'ellipse', 'pump', 'valve', 'lamp'].includes(selection.value?.kind ?? ''))
const name = ref('')
const mode = ref<Tool>('select')
const ready = ref(false)
const dirty = ref(false)
const saving = ref(false)
const message = ref('')
const error = ref('')
const canvasError = ref('')
const selectedText = ref('')
const currentId = computed(() => props.viewId || '')
const tagList = computed(() => tagOptions(project.current.value))
const dataSources = computed(() => project.current.value?.dataSources ?? [])
const svgViews = computed(() => project.current.value?.hmi.views.filter(isSvgView) ?? [])
const targetViews = computed(() => svgViews.value.filter(v => v.id !== draft.value?.id))
const unsupportedCount = computed(() => Object.values(tabItems.value).filter(unsupported).length)
const selectedTag = computed(() => {
  const id = selection.value?.id
  if (!nativeKind(selection.value?.type)) return data.value.tag ?? ''
  return id ? tabItems.value[id]?.property?.variableId || data.value.tag || '' : ''
})
const selectedProperty = computed(() => (nativeKind(selection.value?.type) ? tabItems.value[selection.value!.id]?.property : data.value.rules))
const pipe = computed(() => ({ ...pipeDefaults, ...selectedProperty.value?.options }))
const pipeFields = { border: '外框', pipe: '管体', content: '流体' } as const

function setPipe(name: string, v: string | number) {
  updateProperty({ options: { ...pipe.value, [name]: v } })
}

const inspectorTabs = ['属性', '数据', '功能'] as const
const inspectorTab = ref<typeof inspectorTabs[number]>('属性')
const inspectorBody = ref<HTMLElement>()
watch(() => selection.value?.id, () => {
  inspectorTab.value = '属性'
  if (inspectorBody.value) inspectorBody.value.scrollTop = 0
})
watch(inspectorTab, () => {
  if (inspectorBody.value) inspectorBody.value.scrollTop = 0
})
function moveInspectorTab(event: KeyboardEvent, index: number) {
  const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + inspectorTabs.length) % inspectorTabs.length
  inspectorTab.value = inspectorTabs[next]
  const tabs = (event.currentTarget as HTMLElement).parentElement
  tabs?.querySelectorAll('button')[next]?.focus()
}

const selectedTbMeta = computed(() => tbSymbolMeta(selection.value?.type))
const tbSupportsAlarm = computed(
  () =>
    !!selectedTbMeta.value &&
    (selectedTbMeta.value.hasAlarmBadges ||
      ['sand-filter', 'valve', 'pump', 'filter', 'sensor', 'heat-pump', 'drain-pipe', 'connector', 'analog-meter'].includes(
        selectedTbMeta.value.category,
      )),
)
const tbHint = computed(() => {
  switch (selectedTbMeta.value?.category) {
    case 'flow-meter':
      return '绑定数据后，表盘数字与管道流体将随数值自动变化。'
    case 'tank':
      return '绑定数据后，罐内液位与数值将按量程自动变化，可配合数值区间设置液位颜色。'
    case 'scale':
      return '绑定数据后，刻度指针与读数将按量程自动移动并显示上下限标签，支持自定义面板标题与数值区间颜色。'
    case 'heat-pump':
      return '主数据控制温度读数（点击上下按钮可加减 1），开关状态控制电源按钮与风扇旋转，填写开关业务字段可与控制面板联动。'
    case 'analog-meter':
      return '绑定数据后表盘指针按量程偏转，支持自定义面板标题与告警标志状态（触发时显示表盘警示遮罩）。'
    case 'pipe':
      return '绑定数据或配置动态效果，可控制管道液体流动与变色。'
    case 'drain-pipe':
      return '绑定开关状态可切换排水通流/关闭着色，触发告警标志时显示堵塞遮罩层并切换警示颜色；运行态点击可切换。'
    case 'connector':
      return '绑定开关状态与报警字段可切换连接管通流/断开/告警着色，运行态点击可切换状态。'
    case 'sand-filter':
      return '绑定数据或切换模式，运行态直接点击内部模式按钮可动态切换并派发事件。'
    case 'control-panel':
      return '绑定开关字段后，运行态点击 On / Off 按钮可同步切换状态并联动其他控件。'
    case 'valve':
      return '绑定开关与报警字段可控制阀门开合、状态着色与告警标志；运行态点击可切换开关。'
    case 'pump':
      return '绑定开关与报警字段可控制水泵启停动画、状态着色与告警标志；运行态点击可切换启停。'
    case 'filter':
      return '绑定状态与报警字段可切换过滤器颜色与告警标志；运行态点击可切换状态。'
    case 'sensor':
      return '绑定状态或报警字段可切换泄漏告警（红/黄）与正常（绿）状态；运行态点击可切换。'
    default:
      return ''
  }
})
const output = computed(() => selectedProperty.value?.ranges?.[0])
const formatFields = [
  { key: 'textId', label: '单位点位' },
  { key: 'fractionDigitsId', label: '小数位点位' },
] as const

function updateFormat(key: 'textId' | 'fractionDigitsId' | 'text' | 'fractionDigits', value?: string) {
  const item = selection.value && tabItems.value[selection.value.id]
  if (!item) return
  if (key === 'fractionDigits' && value && (!Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 20)) {
    error.value = '小数位须为 0 到 20 的整数。'
    return
  }
  error.value = ''
  const property = { ...item.property }
  const ranges = [...(property.ranges ?? [])]
  ranges[0] = { type: 1, ...ranges[0], [key]: value ?? '' }
  property.ranges = ranges
  if (key === 'text' && property.unit !== undefined) property.unit = value
  if (key === 'fractionDigits' && property.fractionDigits !== undefined) property.fractionDigits = value
  tabItems.value = { ...tabItems.value, [item.id]: { ...item, property } }
  dirty.value = true
}

function updateTbFormat(field: 'unit' | 'fractionDigits', value: string) {
  if (field === 'fractionDigits' && value !== '' && (!Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 20)) {
    error.value = '小数位须为 0 到 20 的整数。'
    return
  }
  error.value = ''
  updateProperty({ [field]: value })
}

let canvas: CanvasFrame | undefined
let sourceSvg = ''
let baselineSvg = ''
let baselineIds = new Set<string>()

const search = ref('')
const activeLibraryGroup = ref('tools')
const libraryGroupsRef = ref<HTMLElement>()

function toggleLibraryGroup(key: string, event: MouseEvent) {
  if (search.value.trim()) return
  event.preventDefault()
  const next = activeLibraryGroup.value === key ? '' : key
  activeLibraryGroup.value = next
  if (!next) return
  const summaryEl = event.currentTarget as HTMLElement | null
  nextTick(() => {
    const container = libraryGroupsRef.value
    if (!container || !summaryEl) return
    const cRect = container.getBoundingClientRect()
    const sRect = summaryEl.getBoundingClientRect()
    if (sRect.top < cRect.top || sRect.bottom > cRect.bottom) {
      container.scrollTop += sRect.top - cRect.top
    }
  })
}
const openGroups = computed(() => {
  const q = search.value.trim().toLowerCase()
  const result = new Map<string, typeof openSymbols>()
  for (const sym of openSymbols) {
    if (q && !(sym.source + sym.title + sym.id).toLowerCase().includes(q)) continue
    if (!result.has(sym.source)) result.set(sym.source, [])
    result.get(sym.source)!.push(sym)
  }
  return Array.from(result)
})
const groups = computed(() => {
  const result = new Map<string, typeof shapes>()
  for (const shape of shapes) {
    if (!(shape.group + shape.title + shape.name).toLowerCase().includes(search.value.trim().toLowerCase())) continue
    if (!result.has(shape.group)) result.set(shape.group, [])
    result.get(shape.group)!.push(shape)
  }
  return Array.from(result)
})

const tools = [
  { id: 'rect', label: '矩形' },
  { id: 'circle', label: '圆形' },
  { id: 'text', label: '文本' },
  { id: 'value', label: '实时数值' },
  { id: 'lamp', label: '指示灯' },
  { id: 'bar', label: '进度条' },
  { id: 'button', label: '按钮' },
  { id: 'pump', label: '水泵' },
  { id: 'valve', label: '阀门' },
  { id: 'pipe', label: '管道' },
  { id: 'semaphore', label: '信号灯' },
  { id: 'progress', label: '进度表' },
  { id: 'line', label: '直线' },
  { id: 'ellipse', label: '椭圆' },
  { id: 'route', label: '折线管道' },
] as const

function configure(changes: Partial<Control>) {
  const id = selection.value?.id
  if (!id || saving.value) return
  controls.value = { ...controls.value, [id]: { ...data.value, ...changes } }
  dirty.value = true
}

function patchTransform(patch: Partial<ValueTransform>) {
  const cur: ValueTransform = { ...data.value.transform, ...patch }
  if (cur.scale === undefined) delete cur.scale
  if (cur.offset === undefined) delete cur.offset
  if (!cur.valueMap || !Object.keys(cur.valueMap).length) delete cur.valueMap
  configure({ transform: Object.keys(cur).length ? cur : undefined })
}

function elementLabel(el: { id: string; kind: string; text?: string; type?: string }) {
  return controls.value[el.id]?.name || (shapeTitle(el.type) || labels[el.kind]) + ' · ' + (el.text || el.id.slice(-5))
}

function snapshot(): View {
  const editedSvg = canvas!.snapshot()
  const ids = svgIds(editedSvg)
  const keep = ([id]: [string, unknown]) => ids.has(id) || (!baselineIds.has(id) && !!(draft.value?.items?.[id] || draft.value?.svgControls?.[id]))
  const items = Object.fromEntries(Object.entries(tabItems.value).filter(keep))
  const svgControls = Object.fromEntries(Object.entries(controls.value).filter(keep))
  return {
    ...draft.value!,
    name: name.value.trim() || '未命名画面',
    svgcontent: mergeSvg(sourceSvg, baselineSvg, editedSvg),
    items,
    ...(Object.keys(svgControls).length || draft.value?.svgControls ? { svgControls } : {}),
  }
}

function showPreview() {
  try {
    preview.value = snapshot()
  } catch (issue) {
    error.value = errorMessage(issue)
  }
}

function detachCanvas() {
  if (canvas) {
    canvas.onChange = undefined
    canvas.onSelection = undefined
    canvas.onTool = undefined
    canvas.onZoom = undefined
    canvas.onAutoFit = undefined
    canvas.onClone = undefined
  }
  canvas = undefined
  ready.value = false
}

function toggleGridSnap() {
  gridSnap.value = !gridSnap.value
  canvas?.setGridSnap(gridSnap.value, gridSize.value)
}

function updateGridSize(size: number) {
  gridSize.value = size
  canvas?.setGridSnap(gridSnap.value, size)
}

function stepZoom(delta: number) {
  canvas?.setZoom(zoom.value + delta)
}

function updateCanvasSize(nextW: number, nextH: number) {
  const w = Math.max(100, Math.min(4096, Math.round(nextW || 1920)))
  const h = Math.max(100, Math.min(4096, Math.round(nextH || 1080)))
  canvasWidth.value = w
  canvasHeight.value = h
  if (draft.value) draft.value = { ...draft.value, profile: { ...draft.value.profile, width: w, height: h } }
  canvas?.setSize(w, h)
  dirty.value = true
}

function updateCanvasBg(patch: { bkcolor?: string; bgImage?: string; bgImageFit?: BgImageFit }) {
  if (patch.bkcolor !== undefined) {
    canvasBgColor.value = patch.bkcolor && patch.bkcolor !== 'transparent' ? patch.bkcolor : ''
    if (canvasBgColor.value && props.transparentBg !== false) {
      emit('update:transparentBg', false)
    }
  }
  if (patch.bgImage !== undefined) canvasBgImage.value = patch.bgImage
  if (patch.bgImageFit !== undefined) canvasBgImageFit.value = patch.bgImageFit
  if (draft.value) {
    draft.value = {
      ...draft.value,
      profile: {
        ...draft.value.profile,
        bkcolor: canvasBgColor.value,
        bgImage: canvasBgImage.value || undefined,
        bgImageFit: canvasBgImage.value ? canvasBgImageFit.value : undefined,
      },
    }
  }
  canvas?.setBackground(canvasBgColor.value, canvasBgImage.value, canvasBgImageFit.value)
  dirty.value = true
}

function onBgImageUpload(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  if (!file.type.startsWith('image/')) {
    error.value = '请选择图片格式的底图文件（PNG、JPG、SVG、WebP）。'
    return
  }
  if (file.size > 3 * 1024 * 1024) {
    error.value = '底图文件大小不能超过 3MB。'
    return
  }
  error.value = ''
  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
      updateCanvasBg({ bgImage: reader.result })
    } else {
      error.value = '底图文件读取失败，请重试。'
    }
  }
  reader.onerror = () => {
    error.value = '底图文件读取失败，请重试。'
  }
  reader.readAsDataURL(file)
}

function clearBgImage() {
  updateCanvasBg({ bgImage: '' })
}

function applyGeom(patch: GeometryPatch) {
  if (!ready.value || saving.value || selection.value?.locked) return
  canvas?.setGeometry(patch)
}

function onToolDragStart(event: DragEvent, tool: Tool) {
  if (!ready.value || saving.value) {
    event.preventDefault()
    return
  }
  preloadOpenSymbol(tool)
  event.dataTransfer?.setData('application/x-fuxa-tool', tool)
  event.dataTransfer?.setData('text/plain', tool)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'copy'
}

function openView() {
  detachCanvas()
  draft.value = undefined
  error.value = ''
  canvasError.value = ''
  message.value = ''
  dirty.value = false
  selection.value = null
  if (!project.current.value || published) return
  const defW = props.defaultCanvasSize?.width || 1920
  const defH = props.defaultCanvasSize?.height || 1080
  const view = currentId.value
    ? project.current.value.hmi.views.find((entry) => entry.id === currentId.value)
    : newView('主组态画面', defW, defH, '')
  if (!view || !isSvgView(view)) {
    error.value = '找不到可编辑的 SVG 画面。'
    return
  }
  draft.value = view
  name.value = view.name
  canvasWidth.value = view.profile?.width || defW
  canvasHeight.value = view.profile?.height || defH
  const rawBk = view.profile?.bkcolor || ''
  canvasBgColor.value = rawBk && rawBk !== 'transparent' ? rawBk : ''
  canvasBgImage.value = typeof view.profile?.bgImage === 'string' ? view.profile.bgImage : ''
  canvasBgImageFit.value = view.profile?.bgImageFit === 'cover' || view.profile?.bgImageFit === 'stretch'
    ? view.profile.bgImageFit
    : 'contain'
  tabItems.value = { ...(view.items ?? {}) }
  controls.value = { ...(view.svgControls ?? {}) }
  elements.value = []
  nextTick(() => {
    if (canvasComp.value) loadCanvas()
  })
}

function loadCanvas() {
  if (ready.value || !draft.value) return
  const view = draft.value
  canvas = canvasComp.value
  canvasError.value = ''
  if (!canvas) {
    canvasError.value = 'SVG 画布初始化失败。'
    return
  }
  try {
    sourceSvg = view.svgcontent || newView('').svgcontent!
    const background = canvasBgColor.value
    const bgImage = typeof view.profile?.bgImage === 'string' ? view.profile.bgImage : ''
    const bgFit: BgImageFit = view.profile?.bgImageFit === 'cover' || view.profile?.bgImageFit === 'stretch'
      ? view.profile.bgImageFit
      : 'contain'
    canvas.onTool = (tool) => {
      mode.value = tool
    }
    canvas.onZoom = (scale) => {
      zoom.value = scale
    }
    canvas.onAutoFit = (active) => {
      autoFit.value = active
    }
    baselineSvg = canvas.load(safeSvg(sourceSvg), view.profile?.width || 1920, view.profile?.height || 1080, background, bgImage, bgFit)
    baselineIds = svgIds(baselineSvg)
    elements.value = canvas.elements()
    canvas.setGridSnap(gridSnap.value, gridSize.value)
    canvas.onSelection = (item) => {
      selection.value = item
      selectedText.value = item?.text ?? ''
      if (item?.type && nativeKind(item.type) && !tabItems.value[item.id]) {
        tabItems.value = {
          ...tabItems.value,
          [item.id]: newGauge(item.id, item.type, shapeTitle(item.type) || labels[item.kind]),
        }
      }
    }
    canvas.onChange = () => {
      elements.value = canvas?.elements() ?? []
      dirty.value = true
    }
    canvas.onClone = (pairs) => {
      const nextItems = { ...tabItems.value }
      const nextControls = { ...controls.value }
      for (const { fromId, toId } of pairs) {
        if (nextItems[fromId]) {
          nextItems[toId] = { ...JSON.parse(JSON.stringify(nextItems[fromId])), id: toId }
        }
        if (nextControls[fromId]) {
          nextControls[toId] = JSON.parse(JSON.stringify(nextControls[fromId]))
        }
      }
      tabItems.value = nextItems
      controls.value = nextControls
      dirty.value = true
    }
    mode.value = 'select'
    ready.value = true
  } catch (issue) {
    canvasError.value = errorMessage(issue)
  }
}

function updateProperty(change: Property) {
  const item = selection.value && tabItems.value[selection.value.id]
  const property = { ...selectedProperty.value, ...change }
  if (!item || !nativeKind(item.type)) return configure({ rules: property })
  if (Array.isArray(property.actions)) {
    property.actions = property.actions.map((a) =>
      a?.followControl ? { ...a, variableId: property.variableId, variableSrc: property.variableSrc } : a,
    )
  }
  if (change.options && selection.value?.kind === 'pipe') canvas?.setPipe(change.options)
  tabItems.value = { ...tabItems.value, [item.id]: { ...item, property } }
  dirty.value = true
}

function updateName(nextName: string) {
  const item = selection.value && tabItems.value[selection.value.id]
  if (item) tabItems.value = { ...tabItems.value, [item.id]: { ...item, name: nextName } }
  configure({ name: nextName })
}

function updateBinding(id: string | undefined) {
  if (!nativeKind(selection.value?.type)) return configure({ tag: id ?? '' })
  if (data.value.tag) configure({ tag: '' })
  updateProperty({ variableId: id || '', variableSrc: undefined })
}

async function save() {
  if (!draft.value || !canvas || !ready.value || saving.value) return
  const title = name.value.trim()
  if (!title) {
    error.value = '请输入画面名称。'
    return
  }
  error.value = ''
  message.value = ''
  saving.value = true
  try {
    const view = snapshot()
    await project.saveView(view)
    dirty.value = false
    if (!currentId.value) {
      emit('select-view', view.id)
    }
    emit('saved')
    message.value = project.imported.value ? '已保存到导入预览。' : '画面已保存并同步到大屏。'
  } catch (issue) {
    error.value = errorMessage(issue)
  } finally {
    saving.value = false
  }
}

async function commitCurrentView(): Promise<View | null> {
  if (!draft.value || !canvas || !ready.value) return draft.value ?? null
  if (!name.value.trim()) name.value = draft.value.name || '主组态画面'
  const view = snapshot()
  await project.saveView(view)
  draft.value = view
  dirty.value = false
  return view
}

defineExpose({ commitCurrentView, isDirty: dirty })

function inputValue(e: Event) {
  return (e.target as HTMLInputElement).value
}

function moveLayerStep(id: string, direction: 'up' | 'down') {
  if (!ready.value || saving.value) return
  canvas?.reorderLayer(id, direction === 'up' ? 'forward' : 'backward')
}

function onLayerDragStart(event: DragEvent, id: string, locked?: boolean) {
  if (!ready.value || saving.value || locked) {
    event.preventDefault()
    return
  }
  draggingLayerId.value = id
  dropTarget.value = null
  event.dataTransfer?.setData('application/x-fuxa-layer', id)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

function onLayerDragOver(event: DragEvent, id: string) {
  const sourceId = draggingLayerId.value || (event.dataTransfer?.types.includes('application/x-fuxa-layer') ? '__drag__' : null)
  if (!sourceId || sourceId === id) return
  event.preventDefault()
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
  const target = event.currentTarget as HTMLElement | null
  if (!target) return
  const rect = target.getBoundingClientRect()
  const pos: 'above' | 'below' = event.clientY - rect.top < rect.height / 2 ? 'above' : 'below'
  dropTarget.value = { id, pos }
}

function onLayerDrop(event: DragEvent, id: string) {
  const sourceId = draggingLayerId.value || event.dataTransfer?.getData('application/x-fuxa-layer') || ''
  const pos = dropTarget.value?.id === id ? dropTarget.value.pos : 'above'
  draggingLayerId.value = null
  dropTarget.value = null
  if (!sourceId || sourceId === id || !ready.value || saving.value) return
  event.preventDefault()
  canvas?.moveLayer(sourceId, id, pos)
}

function onLayerDragEnd() {
  draggingLayerId.value = null
  dropTarget.value = null
}

watch(dirty, (value) => {
  if (value) message.value = ''
  emit('dirty-change', value)
})
watch([currentId, () => !!project.current.value], openView, { immediate: true })
watch(
  [ready, controls, tabItems, elements],
  () => {
    if (ready.value) canvas?.syncPreviews(controls.value, tabItems.value)
  },
  { flush: 'post' },
)
onUnmounted(() => {
  detachCanvas()
})
</script>

<template>
  <section class="workbench">
    <header class="workbench-header">
      <div class="editor-title">
        <div class="title-field-group">
          <label class="context-label" for="view-name">SVG 画面</label>
          <a-input
            v-if="draft"
            id="view-name"
            v-model:value="name"
            size="small"
            class="view-name-input"
            :disabled="saving"
            placeholder="输入画面名称"
            @update:value="dirty = true"
            @pressEnter="save"
          />
          <h1 v-else class="fallback-title">编辑画面</h1>
        </div>
        <a-tag :color="project.imported.value ? 'orange' : 'blue'" class="status-pill">
          {{ project.imported.value ? '导入预览' : '本地组态' }}
        </a-tag>
        <a-tag v-if="dirty" color="warning" class="status-pill">未保存</a-tag>
      </div>

      <div class="heading-actions">
        <a-button size="small" :disabled="!ready || saving" @click="emit('open-sources')">数据源</a-button>
        <a-button size="small" :disabled="!ready || saving" @click="showPreview">
          <template #icon><EyeOutlined aria-hidden="true" /></template>
          预览
        </a-button>
        <a-button size="small" type="primary" :disabled="!ready" :loading="saving" @click="save">
          <template #icon><SaveOutlined aria-hidden="true" /></template>
          保存画面
        </a-button>
      </div>
    </header>

    <div v-if="error || canvasError || message" class="workbench-alert">
      <a-alert :message="error || canvasError || message" :type="error || canvasError ? 'error' : 'success'" show-icon />
    </div>

    <a-modal
      :open="!!preview"
      wrap-class-name="preview-dialog aw-scada-scope"
      title="画面预览"
      width="min(92vw, 1440px)"
      :footer="null"
      :z-index="1350"
      centered
      destroy-on-close
      @cancel="preview = undefined"
    >
      <div
        v-if="preview"
        class="preview-stage-wrap"
        :class="[canvasSurface.textureClass, canvasSurface.skinClass]"
        :style="{
          background: canvasSurface.usePanelBg ? canvasSurface.background : canvasBgColor || '#0b1929',
          backgroundImage: canvasSurface.backgroundImage,
          backgroundSize: canvasSurface.backgroundImage ? '100% 100%' : undefined,
          borderRadius: canvasSurface.borderRadius,
          border: canvasSurface.border,
          ...canvasSurface.cssVars,
        }"
      >
        <DisplayCanvas
          :view="preview"
          :project="project.current.value"
          :transparent-bg="isFollowingComponentBg"
          @navigate="(id) => (preview = svgViews.find((v) => v.id === id))"
        />
      </div>
    </a-modal>



    <div v-if="draft" class="workspace-grid">
      <aside class="workspace-side view-sidebar" aria-label="控件与图层">
        <div class="sidebar-tabs" role="tablist" aria-label="左侧面板切换">
          <button
            type="button"
            role="tab"
            class="sidebar-tab"
            :class="{ active: leftTab === 'library' }"
            :aria-selected="leftTab === 'library'"
            @click="leftTab = 'library'"
          >
            控件库
          </button>
          <button
            type="button"
            role="tab"
            class="sidebar-tab"
            :class="{ active: leftTab === 'layers' }"
            :aria-selected="leftTab === 'layers'"
            @click="leftTab = 'layers'"
          >
            图层
            <span class="tab-count">{{ elements.length }}</span>
          </button>
        </div>

        <div v-show="leftTab === 'library'" class="tab-pane library-pane">
          <div class="library-head">
            <div class="side-heading">
              <h2>控件库</h2>
              <small>SVG · {{ shapes.length + openSymbols.length }}</small>
            </div>
            <div class="search-box">
              <a-input
                v-model:value="search"
                size="small"
                aria-label="搜索控件"
                placeholder="搜索名称或类型"
              >
                <template #prefix><SearchOutlined class="search-icon" /></template>
              </a-input>
            </div>
          </div>

          <div ref="libraryGroupsRef" class="library-groups">
            <details
              v-if="!search || tools.some((t) => t.label.includes(search))"
              :open="!!search || activeLibraryGroup === 'tools'"
              class="shape-group"
            >
              <summary @click="toggleLibraryGroup('tools', $event)">常用工具</summary>
              <div class="control-library">
                <button
                  v-for="tool in tools.filter((t) => t.label.includes(search))"
                  :key="tool.id"
                  class="tool-button"
                  type="button"
                  :disabled="!ready || saving"
                  :draggable="ready && !saving"
                  :aria-pressed="mode === tool.id"
                  @dragstart="onToolDragStart($event, tool.id)"
                  @click="canvas?.tool(tool.id)"
                >
                  <ToolPreviewIcon :tool="tool.id" />
                  <span>{{ tool.label }}</span>
                </button>
              </div>
            </details>

            <details
              v-for="[group, entries] in openGroups"
              :key="group"
              class="open-symbol-group"
              :open="!!search || activeLibraryGroup === 'open:' + group"
            >
              <summary @click="toggleLibraryGroup('open:' + group, $event)">
                {{ group }} <small>{{ entries.length }}</small>
              </summary>
              <div class="control-library">
                <button
                  v-for="sym in entries"
                  :key="sym.id"
                  class="tool-button"
                  type="button"
                  :disabled="!ready || saving"
                  :draggable="ready && !saving"
                  :aria-label="'插入' + sym.title"
                  :title="sym.title + ' · ' + sym.id"
                  :aria-pressed="mode === 'open:' + sym.id"
                  @pointerenter="preloadOpenSymbol('open:' + sym.id)"
                  @dragstart="onToolDragStart($event, `open:${sym.id}`)"
                  @click="canvas?.tool(`open:${sym.id}`)"
                >
                  <img :src="resolveScadaAssetUrl(sym.ico)" alt="" loading="lazy" draggable="false" />
                  <span>{{ sym.title }}</span>
                </button>
              </div>
            </details>

            <details
              v-for="[group, entries] in groups"
              :key="group"
              class="shape-group"
              :open="!!search || activeLibraryGroup === 'shape:' + group"
            >
              <summary @click="toggleLibraryGroup('shape:' + group, $event)">
                {{ group }} <small>{{ entries.length }}</small>
              </summary>
              <div class="control-library">
                <button
                  v-for="shape in entries"
                  :key="shape.name"
                  class="tool-button"
                  type="button"
                  :disabled="!ready || saving"
                  :draggable="ready && !saving"
                  :aria-label="'插入' + shape.title"
                  :title="shape.title + ' · ' + shape.name"
                  :aria-pressed="mode === 'library:' + shape.name"
                  @dragstart="onToolDragStart($event, `library:${shape.name}`)"
                  @click="canvas?.tool(`library:${shape.name}`)"
                >
                  <img :src="resolveScadaAssetUrl('/legacy/shapes/' + shape.ico)" alt="" loading="lazy" draggable="false" />
                  <span>{{ shape.title }}</span>
                </button>
              </div>
            </details>

            <p
              v-if="search && !groups.length && !openGroups.length && !tools.some((t) => t.label.includes(search))"
              class="empty-search-hint"
            >
              没有匹配的图形
            </p>
          </div>
        </div>

        <div v-show="leftTab === 'layers'" class="tab-pane">
          <div class="side-heading sticky-heading">
            <h2>图层 · {{ elements.length }}</h2>
            <small v-if="elements.length">拖动或点击箭头调层级</small>
          </div>
          <div v-if="displayLayers.length" class="layer-list">
            <div
              v-for="(el, idx) in displayLayers"
              :key="el.id"
              class="layer-row"
              :class="{
                'is-selected': selection?.ids ? selection.ids.includes(el.id) : selection?.id === el.id,
                'is-dragging': draggingLayerId === el.id,
                'drop-above': dropTarget?.id === el.id && dropTarget.pos === 'above',
                'drop-below': dropTarget?.id === el.id && dropTarget.pos === 'below',
              }"
              :draggable="ready && !saving && !el.locked"
              @dragstart="onLayerDragStart($event, el.id, el.locked)"
              @dragover="onLayerDragOver($event, el.id)"
              @drop="onLayerDrop($event, el.id)"
              @dragend="onLayerDragEnd"
            >
              <button
                type="button"
                class="side-view layer-link"
                :aria-pressed="selection?.ids ? selection.ids.includes(el.id) : selection?.id === el.id"
                @click="canvas?.tool('select'); canvas?.select(el.id)"
              >
                <HolderOutlined class="layer-grip" aria-hidden="true" />
                <span>{{ elementLabel(el) }}</span>
              </button>
              <div class="layer-actions">
                <button
                  type="button"
                  class="layer-move-btn"
                  aria-label="上移一层"
                  title="上移一层"
                  :disabled="!ready || saving || idx === 0 || el.locked"
                  @click.stop="moveLayerStep(el.id, 'up')"
                >
                  <ArrowUpOutlined aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="layer-move-btn"
                  aria-label="下移一层"
                  title="下移一层"
                  :disabled="!ready || saving || idx === displayLayers.length - 1 || el.locked"
                  @click.stop="moveLayerStep(el.id, 'down')"
                >
                  <ArrowDownOutlined aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
          <div v-else class="tab-empty-state">
            <p>当前画面暂无图层</p>
            <a-button size="small" @click="leftTab = 'library'">前往控件库添加</a-button>
          </div>
        </div>
      </aside>

      <div class="draw-workspace">
        <div class="drawing-toolbar" role="toolbar" aria-label="绘图工具">
          <button
            class="tool-button"
            type="button"
            :disabled="!ready || saving"
            :aria-pressed="mode === 'select'"
            @click="canvas?.tool('select')"
          >
            <SelectOutlined aria-hidden="true" />
            <span>选择</span>
          </button>
          <button
            class="tool-button"
            type="button"
            title="拖动画布"
            :disabled="!ready || saving"
            :aria-pressed="mode === 'pan'"
            @click="canvas?.tool('pan')"
          >
            <DragOutlined aria-hidden="true" />
            <span>拖拽</span>
          </button>

          <span class="tool-divider" />
          <button class="tool-button icon-only" type="button" aria-label="撤销" title="撤销" :disabled="!ready || saving" @click="canvas?.undo()">
            <UndoOutlined aria-hidden="true" />
          </button>
          <button class="tool-button icon-only" type="button" aria-label="重做" title="重做" :disabled="!ready || saving" @click="canvas?.redo()">
            <RedoOutlined aria-hidden="true" />
          </button>

          <span class="tool-divider" />
          <button class="tool-button" type="button" :disabled="!ready || saving" :aria-pressed="gridSnap" @click="toggleGridSnap">
            <TableOutlined aria-hidden="true" />
            <span>网格吸附</span>
          </button>
          <select
            v-if="gridSnap"
            class="toolbar-select"
            aria-label="网格间距"
            :value="gridSize"
            :disabled="!ready || saving"
            @change="updateGridSize(Number(($event.target as HTMLSelectElement).value))"
          >
            <option :value="8">8px</option>
            <option :value="10">10px</option>
            <option :value="20">20px</option>
            <option :value="40">40px</option>
          </select>

          <span class="tool-divider" />
          <button class="tool-button icon-only" type="button" aria-label="缩小画布" title="缩小画布" :disabled="!ready || saving || zoom <= 0.1" @click="stepZoom(-0.25)">
            <ZoomOutOutlined aria-hidden="true" />
          </button>
          <button class="tool-button zoom-readout" type="button" aria-label="重置缩放" title="重置缩放 100%" :disabled="!ready || saving" @click="canvas?.setZoom(1)">
            {{ Math.round(zoom * 100) }}%
          </button>
          <button class="tool-button icon-only" type="button" aria-label="放大画布" title="放大画布" :disabled="!ready || saving || zoom >= 5" @click="stepZoom(0.25)">
            <ZoomInOutlined aria-hidden="true" />
          </button>
          <button class="tool-button" type="button" aria-label="适应窗口" title="适应窗口大小" :disabled="!ready || saving" :aria-pressed="autoFit" @click="canvas?.fitToViewport()">
            <FullscreenOutlined aria-hidden="true" />
            <span>适应窗口</span>
          </button>
        </div>

        <a-spin :spinning="saving" wrapper-class-name="draw-spin">
          <EditorCanvas :key="draft.id" ref="canvasComp" class="drawing-frame" :canvas-surface="canvasSurface" />
        </a-spin>

        <footer class="drawing-status">
          <span class="ready-indicator">
            <i :class="{ active: ready }" />
            {{ ready ? '画布就绪' : '正在载入画布' }}
          </span>
          <span v-if="mode === 'route'" class="toolbar-hint">单击添加折点，双击或回车完成，Esc 取消</span>
          <span v-else-if="mode === 'pan'" class="toolbar-hint">按住鼠标拖动画布平移，Esc 返回选择</span>
          <span v-else-if="mode !== 'select'" class="toolbar-hint">在画布上放置{{ shapeTitle(mode) || labels[mode] }}</span>
          <div class="canvas-size-control" aria-label="画布尺寸">
            <label>
              宽
              <input
                type="number"
                min="100"
                max="4096"
                step="10"
                aria-label="画布宽度"
                :value="canvasWidth"
                :disabled="!ready || saving"
                @change="updateCanvasSize(Number(($event.target as HTMLInputElement).value), canvasHeight)"
              />
            </label>
            <span>×</span>
            <label>
              高
              <input
                type="number"
                min="100"
                max="4096"
                step="10"
                aria-label="画布高度"
                :value="canvasHeight"
                :disabled="!ready || saving"
                @change="updateCanvasSize(canvasWidth, Number(($event.target as HTMLInputElement).value))"
              />
            </label>
            <span>px</span>
          </div>
        </footer>
      </div>

      <aside class="workspace-side inspector" aria-label="画面属性">
        <div v-if="selection?.editable && selection.id" class="inspector-tabs" role="tablist" aria-label="组件配置">
          <button
            v-for="(tab, index) in inspectorTabs"
            :id="'inspector-tab-' + index"
            :key="tab"
            type="button"
            role="tab"
            :aria-selected="inspectorTab === tab"
            :aria-controls="'inspector-panel-' + index"
            :tabindex="inspectorTab === tab ? 0 : -1"
            @click="inspectorTab = tab"
            @keydown.left.prevent="moveInspectorTab($event, index)"
            @keydown.right.prevent="moveInspectorTab($event, index)"
          >{{ tab }}</button>
        </div>
        <div v-else class="side-heading">
          <h2>属性配置</h2>
        </div>

        <div ref="inspectorBody" class="inspector-body" :class="{ 'is-canvas-style': !selection }">
          <template v-if="selection?.editable && selection.id">
            <div v-show="inspectorTab === '属性'" id="inspector-panel-0" role="tabpanel" aria-labelledby="inspector-tab-0">
              <div class="inspector-section">
                <label for="control-name">{{ shapeTitle(selection.type) || labels[selection.kind] }}名称</label>
                <a-input
                  id="control-name"
                  :value="data.name ?? tabItems[selection.id]?.name"
                  :placeholder="labels[selection.kind]"
                  @update:value="updateName"
                />

                <template v-if="['text', 'button'].includes(selection.kind)">
                  <label for="element-text">{{ selection.kind === 'button' ? '按钮文字' : '文本内容' }}</label>
                  <a-input
                    id="element-text"
                    v-model:value="selectedText"
                    :disabled="saving"
                    @change="canvas?.setText(selectedText)"
                  />
                </template>

                <section class="format-options">
                  <h3>外观</h3>
                  <div class="format-stack">
                    <template v-if="selection.strokeWidth !== undefined">
                      <label class="color-line">
                        描边颜色
                        <input type="color" :value="selection.stroke || '#254465'" @change="canvas?.style('stroke', inputValue($event))" />
                      </label>
                      <label>
                        描边宽度
                        <a-input
                          type="number"
                          min="0"
                          max="500"
                          :value="selection.strokeWidth"
                          @change="(e: Event) => canvas?.style('stroke-width', inputValue(e))"
                        />
                      </label>
                    </template>
                    <label>
                      不透明度
                      <a-input
                        type="number"
                        min="0"
                        max="1"
                        step="0.1"
                        :value="selection.opacity"
                        @change="(e: Event) => canvas?.style('opacity', inputValue(e))"
                      />
                    </label>
                    <label v-if="['text', 'value', 'button', 'progress'].includes(selection.kind)">
                      字号
                      <a-input
                        type="number"
                        min="1"
                        max="500"
                        :value="selection.fontSize"
                        @change="(e: Event) => canvas?.style('font-size', inputValue(e))"
                      />
                    </label>
                  </div>
                </section>
              </div>

              <div class="inspector-section" v-if="selection.kind === 'pipe'">
                <h3>管道样式</h3>
                <div v-for="(title, id) in pipeFields" :key="id" class="rule-range">
                  <label class="color-line">{{ title }}<input type="color" :value="pipe[id]" @input="setPipe(id, inputValue($event))" /></label>
                  <label>宽度<input class="native-input" type="number" min="1" max="500" :value="pipe[id + 'Width' as keyof typeof pipe]" @change="setPipe(id + 'Width', +inputValue($event))" /></label>
                </div>
                <label>流体间距<input class="native-input" type="number" min="1" max="500" :value="pipe.contentSpace" @change="setPipe('contentSpace', +inputValue($event))" /></label>
              </div>

              <div class="inspector-section">
                <h3>位置与尺寸</h3>
                <div class="rule-range">
                  <div>
                    <label for="geom-x">X</label>
                    <input
                      id="geom-x"
                      class="native-input"
                      type="number"
                      step="any"
                      :value="selection.x ?? ''"
                      :disabled="saving || selection.locked"
                      @change="(e) => applyGeom({ x: Number(inputValue(e)) })"
                    />
                  </div>
                  <div>
                    <label for="geom-y">Y</label>
                    <input
                      id="geom-y"
                      class="native-input"
                      type="number"
                      step="any"
                      :value="selection.y ?? ''"
                      :disabled="saving || selection.locked"
                      @change="(e) => applyGeom({ y: Number(inputValue(e)) })"
                    />
                  </div>
                  <div>
                    <label for="geom-w">宽度</label>
                    <input
                      id="geom-w"
                      class="native-input"
                      type="number"
                      min="4"
                      step="any"
                      :value="selection.width ?? ''"
                      :disabled="saving || selection.locked"
                      @change="(e) => applyGeom({ width: Number(inputValue(e)) })"
                    />
                  </div>
                  <div>
                    <label for="geom-h">高度</label>
                    <input
                      id="geom-h"
                      class="native-input"
                      type="number"
                      min="4"
                      step="any"
                      :value="selection.height ?? ''"
                      :disabled="saving || selection.locked"
                      @change="(e) => applyGeom({ height: Number(inputValue(e)) })"
                    />
                  </div>
                </div>
                <label for="geom-angle">旋转角度 (°)</label>
                <input
                  id="geom-angle"
                  class="native-input"
                  type="number"
                  step="any"
                  :value="selection.angle ?? 0"
                  :disabled="saving || selection.locked"
                  @change="(e) => applyGeom({ angle: Number(inputValue(e)) })"
                />
                <code class="element-id">{{ selection.id }}</code>
              </div>
            </div>
            <div v-show="inspectorTab === '数据'" id="inspector-panel-1" role="tabpanel" aria-labelledby="inspector-tab-1">
              <div class="control-data inspector-section">
                <h3>数据绑定</h3>
                <template v-if="tagList.length || selectedTag">
                  <label for="tag-picker">绑定点位</label>
                  <a-select
                    id="tag-picker"
                    :value="selectedTag || undefined"
                    show-search
                    allow-clear
                    :placeholder="tagList.length ? '固定值或选择点位' : '暂无点位，使用固定值'"
                    :disabled="saving"
                    @update:value="(val) => updateBinding(val != null ? String(val) : undefined)"
                  >
                    <a-select-option v-if="selectedTag && !tagList.some((tag) => tag.id === selectedTag)" :value="selectedTag">
                      {{ selectedTag }}
                    </a-select-option>
                    <a-select-option v-for="tag in tagList" :key="tag.id" :value="tag.id">
                      {{ tag.device }} / {{ tag.name }}
                    </a-select-option>
                  </a-select>
                </template>

                <template v-if="!selectedTag && selection.kind !== 'text'">
                  <label for="fixed-value">固定值</label>
                  <a-input
                    id="fixed-value"
                    :value="data.fixed ?? (data.field ? '' : selection.kind === 'bar' ? '60' : selection.kind === 'progress' ? '50' : ['pump', 'valve', 'lamp', 'semaphore'].includes(selection.kind) ? '1' : '')"
                    :placeholder="isState ? '留空保持原色' : '输入展示值'"
                    @update:value="(v: string) => configure({ fixed: v })"
                  />
                </template>

                <template v-if="!selectedTag">
                  <template v-if="dataSources.length || data.sourceId">
                    <label for="data-source">数据来源</label>
                    <select
                      id="data-source"
                      class="native-select"
                      :value="data.sourceId ?? ''"
                      :disabled="saving"
                      @change="configure({ sourceId: ($event.target as HTMLSelectElement).value || undefined })"
                    >
                      <option value="">默认 / 宿主推送</option>
                      <option v-if="data.sourceId && !dataSources.some((s) => s.id === data.sourceId)" :value="data.sourceId">{{ data.sourceId }}</option>
                      <option v-for="s in dataSources" :key="s.id" :value="s.id">{{ s.name }} ({{ s.id }})</option>
                    </select>
                  </template>

                  <label for="field-name">业务数据字段（可选）</label>
                  <input
                    id="field-name"
                    class="native-input"
                    list="tb-field-suggestions"
                    placeholder="例如 temperature 或 data.devices[id=P01].temp"
                    :value="data.field ?? ''"
                    :disabled="saving"
                    @input="configure({ field: ($event.target as HTMLInputElement).value.trim() })"
                  />
                  <datalist id="tb-field-suggestions">
                    <option v-for="f in dataSources.find((s) => s.id === data.sourceId)?.sampleFields ?? []" :key="f" :value="f" />
                  </datalist>

                  <section
                    v-if="selection.kind !== 'text' || data.field || data.sourceId"
                    class="format-options"
                  >
                    <h3>数据转换（换算 / 值映射）</h3>
                    <div class="format-stack">
                      <div class="rule-range">
                        <div>
                          <label for="tb-scale">倍率</label>
                          <input
                            id="tb-scale"
                            class="native-input"
                            type="number"
                            step="any"
                            placeholder="1"
                            :value="data.transform?.scale ?? ''"
                            :disabled="saving"
                            @change="patchTransform({ scale: ($event.target as HTMLInputElement).value === '' ? undefined : Number(($event.target as HTMLInputElement).value) })"
                          />
                        </div>
                        <div>
                          <label for="tb-offset">偏移</label>
                          <input
                            id="tb-offset"
                            class="native-input"
                            type="number"
                            step="any"
                            placeholder="0"
                            :value="data.transform?.offset ?? ''"
                            :disabled="saving"
                            @change="patchTransform({ offset: ($event.target as HTMLInputElement).value === '' ? undefined : Number(($event.target as HTMLInputElement).value) })"
                          />
                        </div>
                      </div>
                      <label for="tb-valuemap">值映射（每行 原值=目标值）</label>
                      <textarea
                        id="tb-valuemap"
                        class="native-textarea"
                        rows="2"
                        placeholder="RUNNING=1&#10;STOPPED=0"
                        :value="formatValueMapText(data.transform?.valueMap)"
                        :disabled="saving"
                        @change="patchTransform({ valueMap: parseValueMapText(($event.target as HTMLTextAreaElement).value) })"
                      />
                    </div>
                  </section>
                </template>

                <template v-if="isState && (selectedTag || data.fixed || data.field || ['pump', 'valve', 'lamp'].includes(selection.kind))">
                  <label for="threshold">亮起阈值（大于或等于）</label>
                  <a-input
                    id="threshold"
                    type="number"
                    :value="data.threshold ?? 1"
                    @update:value="(v: string) => configure({ threshold: Number(v) })"
                  />
                  <p class="inspector-hint">达到阈值时使用填充色，低于阈值时显示灰色。</p>
                </template>

                <template v-if="selection.kind === 'bar'">
                  <label for="bar-max">最大值</label>
                  <a-input
                    id="bar-max"
                    type="number"
                    min="1"
                    :value="data.max ?? 100"
                    @change="(e: Event) => configure({ max: Math.max(1, Number(inputValue(e)) || 100) })"
                  />
                </template>

                <template v-if="selectedTbMeta">
                  <template v-if="selectedTbMeta.hasTitleText">
                    <label for="tb-title">面板标题</label>
                    <a-input
                      id="tb-title"
                      :value="data.title ?? ''"
                      :placeholder="selectedTbMeta.defaultTitle || ''"
                      :disabled="saving"
                      @update:value="(v: string) => configure({ title: v })"
                    />
                  </template>
                  <template v-if="!selectedTag && selectedTbMeta.modes?.length">
                    <label for="tb-mode">当前模式</label>
                    <select
                      id="tb-mode"
                      class="native-select"
                      :value="data.fixed ?? ''"
                      :disabled="saving"
                      @change="configure({ fixed: ($event.target as HTMLSelectElement).value })"
                    >
                      <option value="">默认 (Filter)</option>
                      <option v-for="m in selectedTbMeta.modes" :key="m.value" :value="m.value">{{ m.label }}</option>
                    </select>
                  </template>
                  <template v-if="!selectedTag && selectedTbMeta.hasStateSwitch">
                    <label for="tb-switch">开关状态</label>
                    <select
                      id="tb-switch"
                      class="native-select"
                      :value="data.fixed ?? ''"
                      :disabled="saving"
                      @change="configure({ fixed: ($event.target as HTMLSelectElement).value })"
                    >
                      <option value="">默认状态</option>
                      <option value="1">{{ selectedTbMeta.stateLabels?.[0] || '开启' }}</option>
                      <option value="0">{{ selectedTbMeta.stateLabels?.[1] || '关闭' }}</option>
                    </select>
                  </template>
                  <template v-if="selectedTbMeta.hasPowerSwitch">
                    <label for="tb-power-fixed">开关状态</label>
                    <select
                      id="tb-power-fixed"
                      class="native-select"
                      :value="data.powerFixed ?? ''"
                      :disabled="saving"
                      @change="configure({ powerFixed: ($event.target as HTMLSelectElement).value })"
                    >
                      <option value="">默认状态</option>
                      <option value="1">运行 (开启)</option>
                      <option value="0">停止 (关闭)</option>
                    </select>
                    <template v-if="dataSources.length || data.powerSourceId">
                      <label for="tb-power-source">开关数据源</label>
                      <select
                        id="tb-power-source"
                        class="native-select"
                        :value="data.powerSourceId ?? ''"
                        :disabled="saving"
                        @change="configure({ powerSourceId: ($event.target as HTMLSelectElement).value || undefined })"
                      >
                        <option value="">默认 / 宿主推送</option>
                        <option v-if="data.powerSourceId && !dataSources.some((s) => s.id === data.powerSourceId)" :value="data.powerSourceId">
                          {{ data.powerSourceId }}
                        </option>
                        <option v-for="s in dataSources" :key="s.id" :value="s.id">{{ s.name }} ({{ s.id }})</option>
                      </select>
                    </template>
                    <label for="tb-power-field">开关业务字段（可选）</label>
                    <input
                      id="tb-power-field"
                      class="native-input"
                      list="tb-power-field-suggestions"
                      placeholder="例如 hp_power，可与控制面板联动"
                      :value="data.powerField ?? ''"
                      :disabled="saving"
                      @input="configure({ powerField: ($event.target as HTMLInputElement).value.trim() })"
                    />
                    <datalist id="tb-power-field-suggestions">
                      <option v-for="f in dataSources.find((s) => s.id === data.powerSourceId)?.sampleFields ?? []" :key="f" :value="f" />
                    </datalist>
                  </template>
                  <template v-if="tbSupportsAlarm">
                    <label for="tb-alarm-fixed">告警标志状态</label>
                    <select
                      id="tb-alarm-fixed"
                      class="native-select"
                      :value="data.alarmFixed ?? ''"
                      :disabled="saving"
                      @change="configure({ alarmFixed: ($event.target as HTMLSelectElement).value })"
                    >
                      <option value="">正常（无告警）</option>
                      <option value="1">严重告警（红标）</option>
                      <option value="warning">警告（黄标）</option>
                    </select>
                  </template>
                  <div v-if="selectedTbMeta.hasLevel" class="rule-range">
                    <div>
                      <label for="tb-min">量程下限</label>
                      <a-input
                        id="tb-min"
                        type="number"
                        :value="data.min ?? selectedTbMeta.defaultMin ?? 0"
                        :disabled="saving"
                        @update:value="(v: string) => configure({ min: v === '' ? undefined : Number(v) })"
                      />
                    </div>
                    <div>
                      <label for="tb-max">量程上限</label>
                      <a-input
                        id="tb-max"
                        type="number"
                        :value="data.max ?? selectedTbMeta.defaultMax ?? 100"
                        :disabled="saving"
                        @update:value="(v: string) => configure({ max: v === '' ? undefined : Number(v) })"
                      />
                    </div>
                  </div>
                  <div v-if="selectedTbMeta.hasValueText" class="rule-range">
                    <div>
                      <label for="tb-unit">单位</label>
                      <a-input
                        id="tb-unit"
                        :value="selectedProperty?.unit ?? ''"
                        :placeholder="selectedTbMeta.defaultUnit || '默认'"
                        :disabled="saving"
                        @update:value="(v: string) => updateTbFormat('unit', v)"
                      />
                    </div>
                    <div>
                      <label for="tb-digits">小数位</label>
                      <a-input
                        id="tb-digits"
                        type="number"
                        min="0"
                        max="20"
                        :value="selectedProperty?.fractionDigits ?? ''"
                        :disabled="saving"
                        @update:value="(v: string) => updateTbFormat('fractionDigits', v)"
                      />
                    </div>
                  </div>
                  <p v-if="tbHint" class="inspector-hint">{{ tbHint }}</p>
                </template>
              </div>

              <div v-if="selection.kind === 'value' && (!output?.type || [1, '1', 'output', 'unit'].includes(output.type))" class="inspector-section">
                <div class="rule-range">
                  <div>
                    <label for="unit">单位</label>
                    <a-input
                      id="unit"
                      :value="selectedProperty?.unit ?? output?.text"
                      :disabled="saving"
                      @update:value="(v: string) => updateFormat('text', v)"
                    />
                  </div>
                  <div>
                    <label for="digits">小数位</label>
                    <a-input
                      id="digits"
                      type="number"
                      min="0"
                      max="20"
                      :value="selectedProperty?.fractionDigits ?? output?.fractionDigits"
                      :disabled="saving"
                      @update:value="(v: string) => updateFormat('fractionDigits', v)"
                    />
                  </div>
                </div>
                <section v-if="tagList.length" :key="selection.id" class="format-options">
                  <h3>动态单位与小数位</h3>
                  <div class="format-stack">
                    <template v-for="field in formatFields" :key="field.key">
                      <label :for="field.key">{{ field.label }}</label>
                      <a-select
                        :id="field.key"
                        show-search
                        allow-clear
                        placeholder="使用固定设置"
                        :value="output?.[field.key] || undefined"
                        :disabled="saving"
                        @update:value="(v) => updateFormat(field.key, v != null ? String(v) : undefined)"
                      >
                        <a-select-option v-for="tag in tagList" :key="tag.id" :value="tag.id">
                          {{ tag.device }} / {{ tag.name }}
                        </a-select-option>
                      </a-select>
                    </template>
                  </div>
                </section>
              </div>
            </div>
            <div v-show="inspectorTab === '功能'" id="inspector-panel-2" role="tabpanel" aria-labelledby="inspector-tab-2">
              <div class="inspector-section">
                <RuleEditor
                  :key="selection.id"
                  :kind="selection.kind"
                  :type="selection.type"
                  :property="selectedProperty || {}"
                  :tags="tagList"
                  :data-sources="dataSources"
                  :views="targetViews"
                  @patch="updateProperty"
                />
              </div>

              <div class="inspector-section">
                <h3>快捷交互</h3>
                <label for="click-action">点击控件时</label>
                <select
                  id="click-action"
                  class="native-select"
                  :value="data.action || 'none'"
                  @change="configure({ action: ($event.target as HTMLSelectElement).value as Control['action'] })"
                >
                  <option value="none">无操作</option>
                  <option value="message">弹出提示</option>
                  <option v-if="targetViews.length" value="navigate">切换画面</option>
                  <option value="toggle">切换控件显隐</option>
                </select>
                <template v-if="data.action === 'message'">
                  <label for="click-message">提示内容</label>
                  <a-textarea
                    id="click-message"
                    :value="data.message"
                    :rows="2"
                    placeholder="用 {value} 显示当前值"
                    @update:value="(v: string) => configure({ message: v })"
                  />
                </template>
                <template v-if="data.action === 'navigate' && targetViews.length">
                  <label for="click-view">目标画面</label>
                  <select
                    id="click-view"
                    class="native-select"
                    :value="data.destination ?? ''"
                    @change="configure({ destination: ($event.target as HTMLSelectElement).value })"
                  >
                    <option value="">请选择画面</option>
                    <option v-for="v in targetViews" :key="v.id" :value="v.id">{{ v.name }}</option>
                  </select>
                  <p class="inspector-hint">在预览或运行时点击该控件，即可切换到目标画面。</p>
                </template>
                <template v-if="data.action === 'toggle'">
                  <label for="click-target">目标控件</label>
                  <select
                    id="click-target"
                    class="native-select"
                    :value="data.target ?? ''"
                    @change="configure({ target: ($event.target as HTMLSelectElement).value })"
                  >
                    <option value="">请选择控件</option>
                    <option v-for="el in elements.filter((el) => el.id !== selection?.id)" :key="el.id" :value="el.id">{{ elementLabel(el) }}</option>
                  </select>
                </template>
              </div>
            </div>
          </template>

          <template v-else-if="(selection?.count ?? 0) > 1">
            <div class="inspector-section">
              <h3>多选操作</h3>
              <p class="inspector-hint">已选中 {{ selection?.count }} 个控件</p>
              <label>对齐</label>
              <div class="action-grid-3">
                <a-button size="small" :disabled="saving || selection?.locked" @click="canvas?.align('left')">左对齐</a-button>
                <a-button size="small" :disabled="saving || selection?.locked" @click="canvas?.align('center-x')">水平居中</a-button>
                <a-button size="small" :disabled="saving || selection?.locked" @click="canvas?.align('right')">右对齐</a-button>
                <a-button size="small" :disabled="saving || selection?.locked" @click="canvas?.align('top')">顶对齐</a-button>
                <a-button size="small" :disabled="saving || selection?.locked" @click="canvas?.align('center-y')">垂直居中</a-button>
                <a-button size="small" :disabled="saving || selection?.locked" @click="canvas?.align('bottom')">底对齐</a-button>
              </div>
              <label>分布</label>
              <div class="action-grid-2">
                <a-button
                  size="small"
                  :disabled="saving || selection?.locked || (selection?.count ?? 0) < 3"
                  @click="canvas?.distribute('horizontal')"
                >
                  水平等距
                </a-button>
                <a-button
                  size="small"
                  :disabled="saving || selection?.locked || (selection?.count ?? 0) < 3"
                  @click="canvas?.distribute('vertical')"
                >
                  垂直等距
                </a-button>
              </div>
            </div>
          </template>

          <template v-else-if="!selection">
            <section class="aw-inspector-section">
              <h3>画布尺寸与背景</h3>
              <div class="aw-control-grid">
                <WorkbenchControl
                  :model-value="canvasWidth"
                  label="宽"
                  :min="100"
                  :max="4096"
                  :step="10"
                  @update:model-value="(v) => updateCanvasSize(Number(v), canvasHeight)"
                />
                <WorkbenchControl
                  :model-value="canvasHeight"
                  label="高"
                  :min="100"
                  :max="4096"
                  :step="10"
                  @update:model-value="(v) => updateCanvasSize(canvasWidth, Number(v))"
                />
              </div>
              <WorkbenchControl
                :model-value="isFollowingComponentBg"
                label="跟随组件背景色"
                type="toggle"
                @update:model-value="toggleFollowComponentBg"
              />
              <template v-if="!isFollowingComponentBg">
                <WorkbenchControl
                  :model-value="canvasBgColor || hostTheme?.panel || '#0d2330'"
                  label="自定义画布色"
                  type="color"
                  @update:model-value="(v) => updateCanvasBg({ bkcolor: String(v) })"
                />
                <div class="bg-presets" role="group" aria-label="背景色预设">
                  <button
                    v-for="preset in bgPresets"
                    :key="preset"
                    type="button"
                    class="bg-swatch"
                    :class="{ active: (canvasBgColor || '').toLowerCase() === preset.toLowerCase() }"
                    :style="{ backgroundColor: preset }"
                    :aria-label="'背景色 ' + preset"
                    :disabled="!ready || saving"
                    @click="updateCanvasBg({ bkcolor: preset })"
                  />
                </div>
              </template>
              <div class="scada-bg-upload-row">
                <span>画布底图</span>
                <div class="scada-bg-upload-actions">
                  <a-button size="small" :disabled="!ready || saving" @click="bgFileInput?.click()">上传底图</a-button>
                  <a-button v-if="canvasBgImage" size="small" danger :disabled="!ready || saving" @click="clearBgImage">
                    清除
                  </a-button>
                </div>
              </div>
              <input
                ref="bgFileInput"
                type="file"
                hidden
                aria-label="选择底图文件"
                accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
                @change="onBgImageUpload"
              />
              <template v-if="canvasBgImage">
                <div class="bg-preview-box">
                  <img :src="canvasBgImage" alt="画布底图预览" />
                </div>
                <WorkbenchControl
                  :model-value="canvasBgImageFit"
                  label="底图填充方式"
                  type="select"
                  :options="[
                    { id: 'contain', name: '适应画布（保持比例）' },
                    { id: 'cover', name: '铺满裁剪' },
                    { id: 'stretch', name: '拉伸填充' },
                  ]"
                  @update:model-value="(v) => updateCanvasBg({ bgImageFit: v as BgImageFit })"
                />
              </template>
            </section>

            <section v-if="panelStyle" class="aw-inspector-section">
              <h3>面板与边框</h3>
              <WorkbenchControl
                v-model="panelStyle.skin"
                label="面板风格"
                type="select"
                :options="[
                  { id: 'default', name: '简约通用' },
                  { id: 'command', name: '全息指挥舱' },
                  { id: 'precision', name: '精密生产控制台' },
                  { id: 'botanical', name: '有机生态' },
                  { id: 'orbital', name: '光学玻璃' },
                ]"
              />
              <WorkbenchControl v-model="panelStyle.background" label="面板背景" type="toggle" />
              <WorkbenchControl v-model="panelStyle.border" label="边框样式" type="select" :options="borderStyles" />
              <WorkbenchControl
                v-model="panelStyle.texture"
                label="面板材质"
                type="select"
                :options="[
                  { id: 'none', name: '纯净玻璃' },
                  { id: 'grid', name: '精密网格' },
                  { id: 'diagonal', name: '斜纹科技' },
                  { id: 'image', name: '科技纹理图片' },
                ]"
              />
              <WorkbenchControl v-model="panelStyle.backgroundImage" label="自定义面板背景 URL" type="text" />
              <WorkbenchControl v-model="panelStyle.bgOpacity" label="背景强度" type="range" :min="0" :max="100" unit="%" />
              <div class="aw-control-grid">
                <WorkbenchControl v-model="panelStyle.radius" label="圆角" :min="0" :max="80" />
                <WorkbenchControl v-model="panelStyle.padding" label="内边距" :min="0" :max="100" />
              </div>
              <WorkbenchControl
                :model-value="panelStyle.accent || hostTheme?.accent || '#6ce5c0'"
                label="强调颜色"
                type="color"
                @update:model-value="panelStyle.accent = $event"
              />
              <WorkbenchControl v-model="panelStyle.shadow" label="面板阴影" type="range" :min="0" :max="80" unit="px" />
              <WorkbenchControl v-model="panelStyle.glow" label="局部辉光" type="range" :min="0" :max="15" unit="px" />
            </section>

            <details v-if="panelStyle" open class="aw-inspector-section">
              <summary>字体与细节</summary>
              <WorkbenchControl
                v-model="panelStyle.fontFamily"
                label="字体"
                type="select"
                :options="[
                  { id: 'sans-serif', name: '系统无衬线' },
                  { id: 'PingFang SC', name: '苹方' },
                  { id: 'Microsoft YaHei', name: '微软雅黑' },
                  { id: 'monospace', name: '等宽字体' },
                  { id: 'serif', name: '衬线字体' },
                ]"
              />
              <div class="aw-control-grid">
                <WorkbenchControl v-model="panelStyle.fontSize" label="文字字号" :min="8" :max="160" />
                <WorkbenchControl v-model="panelStyle.fontWeight" label="字重" type="select" :options="[300, 400, 500, 600, 700]" />
              </div>
              <WorkbenchControl
                :model-value="panelStyle.color || hostTheme?.text || '#d8eced'"
                label="文字颜色"
                type="color"
                @update:model-value="panelStyle.color = $event"
              />
            </details>

            <p class="inspector-hint scada-canvas-tip">
              画布背景默认同步大屏组件面板样式；点击「应用并返回」将同步更新组态画面与组件外观。
            </p>
          </template>

          <p v-else class="inspector-hint">该旧控件暂不支持配置。</p>
          <p v-if="unsupportedCount" class="unsupported-note">已保留 {{ unsupportedCount }} 个旧版控件的配置。</p>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.status-page {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 12px;
  min-height: 60vh;
  color: var(--scada-text-muted);
}

.status-page strong {
  font-size: 20px;
  color: var(--scada-text);
}

.workbench {
  flex: 1;
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--scada-bg);
}

.workbench-header {
  height: 50px;
  flex-shrink: 0;
  background: var(--scada-surface);
  border-bottom: 1px solid var(--scada-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  gap: 12px;
}

.editor-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.title-field-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.context-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--scada-text-muted);
  white-space: nowrap;
}

.view-name-input {
  width: min(220px, 28vw);
  font-weight: 600;
}

.fallback-title {
  font-size: 15px;
  font-weight: 600;
}

.status-pill {
  margin: 0;
  font-size: 11px;
}

.heading-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.workbench-alert {
  padding: 8px 14px;
  background: var(--scada-surface-soft);
  border-bottom: 1px solid var(--scada-border);
}

.workspace-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr) 296px;
  grid-template-rows: minmax(0, 1fr);
}

.workspace-side {
  min-width: 0;
  min-height: 0;
  background: var(--scada-surface);
}

.view-sidebar {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--scada-border);
  overflow: hidden;
}

.sidebar-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 6px 8px;
  background: var(--scada-surface-soft);
  border-bottom: 1px solid var(--scada-border);
  flex-shrink: 0;
}

.sidebar-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 30px;
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--scada-text-secondary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}

.sidebar-tab:hover {
  color: var(--scada-primary);
  background: rgba(255, 255, 255, 0.8);
}

.sidebar-tab.active {
  color: var(--scada-primary);
  background: var(--scada-surface);
  border-color: var(--scada-border);
  box-shadow: var(--scada-shadow-sm);
}

.tab-count {
  padding: 0 5px;
  min-width: 18px;
  height: 16px;
  line-height: 16px;
  border-radius: 999px;
  background: var(--scada-bg-strong);
  color: var(--scada-primary);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.tab-pane {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.sticky-heading {
  position: sticky;
  top: 0;
  z-index: 2;
}

.tab-empty-state {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 36px 16px;
  color: var(--scada-text-muted);
  font-size: 12px;
}

.inspector {
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--scada-border);
  overflow-y: auto;
  background: var(--scada-bg);
}

.side-heading {
  height: 40px;
  padding: 0 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--scada-border-soft);
  background: var(--scada-surface);
}

.side-heading h2 {
  font-size: 13px;
  font-weight: 600;
  color: var(--scada-text);
}

.side-heading small {
  color: var(--scada-text-muted);
  font-size: 12px;
}

.library-pane {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.library-head {
  flex-shrink: 0;
  background: var(--scada-surface);
  border-bottom: 1px solid var(--scada-border-soft);
}

.library-groups {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  position: relative;
}

.library-head .side-heading {
  border-bottom: none;
}

.search-box {
  padding: 0 10px 10px;
}

.search-icon {
  color: var(--scada-text-muted);
}

.shape-group summary,
.open-symbol-group summary {
  cursor: pointer;
  padding: 8px 12px;
  background: var(--scada-surface-soft);
  border-bottom: 1px solid var(--scada-border-soft);
  font-size: 12px;
  font-weight: 600;
  color: var(--scada-text);
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
  transition: background 0.15s ease;
}

.shape-group summary:hover,
.open-symbol-group summary:hover {
  background: #e6f2fc;
}

.shape-group[open] > summary,
.open-symbol-group[open] > summary {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--scada-surface);
  border-bottom: 1px solid var(--scada-border);
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
}

.shape-group small,
.open-symbol-group small {
  color: var(--scada-text-muted);
  font-weight: 500;
}

.control-library {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  padding: 8px 10px;
}

.control-library .tool-button {
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  min-height: 58px;
  padding: 6px 4px;
  font-size: 11.5px;
  white-space: normal;
  text-align: center;
  border: 1px solid var(--scada-border-soft);
  background: var(--scada-surface);
  color: var(--scada-text-secondary);
}

.control-library .tool-button[draggable="true"] {
  cursor: grab;
}

.control-library .tool-button[draggable="true"]:active {
  cursor: grabbing;
}

.control-library .tool-button[aria-pressed="true"] {
  border-color: var(--scada-primary);
  background: var(--scada-bg-strong);
  color: var(--scada-primary);
}

.shape-group img {
  width: 32px;
  height: 28px;
  object-fit: contain;
  filter: brightness(0) saturate(100%) invert(26%) sepia(82%) saturate(1650%) hue-rotate(192deg) brightness(92%) contrast(96%);
}

.open-symbol-group img {
  width: 34px;
  height: 30px;
  object-fit: contain;
}

.empty-search-hint {
  padding: 16px 12px;
  color: var(--scada-text-muted);
  font-size: 12px;
  text-align: center;
}

.side-view {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  margin: 3px 8px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--scada-text-secondary);
  transition: background 0.15s ease, color 0.15s ease;
}

.side-view span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.side-view:hover {
  background: var(--scada-bg-strong);
  color: var(--scada-primary);
}

.layer-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 6px;
}

.layer-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2px;
  border-radius: 6px;
  padding-right: 4px;
  transition: background 0.15s ease, opacity 0.15s ease;
}

.layer-row:hover {
  background: var(--scada-bg-strong);
}

.layer-row.is-selected {
  background: #e6f2fc;
}

.layer-row.is-dragging {
  opacity: 0.45;
}

.layer-row.drop-above::before,
.layer-row.drop-below::after {
  content: '';
  position: absolute;
  left: 4px;
  right: 4px;
  height: 2px;
  background: var(--scada-primary);
  border-radius: 999px;
  pointer-events: none;
  z-index: 2;
}

.layer-row.drop-above::before {
  top: -1px;
}

.layer-row.drop-below::after {
  bottom: -1px;
}

.layer-link {
  flex: 1;
  min-width: 0;
  border: none;
  cursor: pointer;
  background: transparent;
  margin: 0;
  padding: 6px 6px;
  text-align: left;
  gap: 5px;
}

.layer-link:hover {
  background: transparent;
}

.layer-link[aria-pressed="true"] {
  color: var(--scada-primary);
  background: transparent;
  font-weight: 600;
}

.layer-grip {
  flex-shrink: 0;
  font-size: 11px;
  color: var(--scada-text-muted);
  cursor: grab;
}

.layer-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  opacity: 0.65;
  transition: opacity 0.15s ease;
}

.layer-row:hover .layer-actions,
.layer-row.is-selected .layer-actions,
.layer-row:focus-within .layer-actions {
  opacity: 1;
}

.layer-move-btn {
  width: 20px;
  height: 20px;
  display: inline-grid;
  place-items: center;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--scada-text-secondary);
  font-size: 11px;
  cursor: pointer;
  transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.layer-move-btn:hover:not(:disabled) {
  color: var(--scada-primary);
  background: var(--scada-surface);
  border-color: var(--scada-border);
}

.layer-move-btn:disabled {
  opacity: 0.28;
  cursor: not-allowed;
}

.draw-workspace {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #071019;
}

.drawing-toolbar {
  min-height: 44px;
  background: var(--scada-surface);
  border-bottom: 1px solid var(--scada-border);
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  padding: 6px 12px;
}

.tool-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  gap: 5px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  color: var(--scada-text-secondary);
  cursor: pointer;
  padding: 3px 8px;
  font-size: 12px;
  white-space: nowrap;
  transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.tool-button:hover,
.tool-button[aria-pressed="true"] {
  color: var(--scada-primary);
  background: var(--scada-bg-strong);
  border-color: rgba(15, 108, 189, 0.35);
}

.tool-button:disabled {
  opacity: 0.42;
  cursor: default;
}

.tool-button.icon-only {
  font-size: 15px;
  padding: 3px 7px;
}

.tool-divider {
  height: 16px;
  width: 1px;
  background: var(--scada-border);
  margin: 0 4px;
}

.toolbar-hint {
  margin-left: 6px;
  color: var(--scada-primary);
  font-size: 12px;
}

.toolbar-select {
  height: 28px;
  padding: 0 6px;
  font-size: 12px;
  color: var(--scada-text-secondary);
  background: var(--scada-surface);
  border: 1px solid var(--scada-border);
  border-radius: 6px;
}

.zoom-readout {
  min-width: 50px;
  font-variant-numeric: tabular-nums;
  font-size: 12px;
}

.draw-spin {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.draw-spin :deep(.ant-spin-nested-loading),
.draw-spin :deep(.ant-spin-container) {
  flex: 1;
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.drawing-frame {
  flex: 1;
  min-height: 0;
  height: 100%;
  border: 0;
  width: 100%;
  background: #071019;
}

.drawing-status {
  background: var(--scada-surface);
  border-top: 1px solid var(--scada-border);
  display: flex;
  min-height: 34px;
  padding: 0 12px;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--scada-text-muted);
  font-variant-numeric: tabular-nums;
}

.ready-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ready-indicator i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #94a3b8;
}

.ready-indicator i.active {
  background: var(--scada-success);
}

.canvas-size-control {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.canvas-size-control label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.canvas-size-control input {
  width: 64px;
  height: 24px;
  padding: 0 6px;
  font-size: 12px;
  color: var(--scada-text);
  background: var(--scada-surface);
  border: 1px solid var(--scada-border);
  border-radius: 4px;
  text-align: right;
}

.inspector-tabs {
  display: flex;
  flex: none;
  background: var(--scada-surface);
  border-bottom: 1px solid var(--scada-border);
}

.inspector-tabs button {
  flex: 1;
  height: 40px;
  background: transparent;
  border: 0;
  border-bottom: 2px solid transparent;
  color: var(--scada-text-secondary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.inspector-tabs button:hover {
  background: var(--scada-bg);
}

.inspector-tabs button[aria-selected="true"] {
  border-color: var(--scada-primary);
  color: var(--scada-primary);
}

.inspector-body {
  padding: 10px;
  overflow-y: auto;
}

.inspector-body.is-canvas-style {
  --ui-bg: #f1f5f9;
  --ui-surface: #ffffff;
  --ui-surface-2: #f7f9fc;
  --ui-surface-muted: #eef2f7;
  --ui-hover: #e5ecf4;
  --ui-line: #d4dce6;
  --ui-line-strong: #b4c2d4;
  --ui-text: #0f172a;
  --ui-text-secondary: #334155;
  --ui-muted: #4b5a6e;
  --ui-placeholder: #6b7a8f;
  --ui-accent: #0f6cbd;
  --ui-accent-hover: #0b5698;
  padding: 0;
  gap: 0;
  background: #ffffff;
}

.inspector-body.is-canvas-style .bg-presets {
  margin-top: 10px;
}

.scada-bg-upload-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 13px;
  font-size: 11px;
  color: #526773;
}

.scada-bg-upload-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.scada-canvas-tip {
  padding: 14px 20px 18px;
}

.preview-stage-wrap {
  width: 100%;
  overflow: hidden;
}

.inspector-body,
.inspector-body [role="tabpanel"] {
  grid-template-columns: minmax(0, 1fr);
  display: grid;
  gap: 10px;
}

.inspector-section {
  padding: 12px;
  border: 1px solid var(--scada-border-soft);
  border-radius: var(--scada-radius);
  background: var(--scada-surface);
  box-shadow: var(--scada-shadow-sm);
  display: grid;
  gap: 8px;
  grid-template-columns: minmax(0, 1fr);
}

.inspector-section h3 {
  margin: 0 0 2px;
  font-size: 13px;
  font-weight: 600;
  color: var(--scada-text);
}

.inspector-section label {
  color: var(--scada-text-secondary);
  font-size: 12px;
  font-weight: 600;
}

.color-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.color-line input[type="color"] {
  width: 36px;
  height: 28px;
  padding: 2px;
  cursor: pointer;
  border: 1px solid var(--scada-border);
  border-radius: 6px;
  background: var(--scada-surface);
}


.format-stack {
  display: grid;
  gap: 8px;
  margin-top: 8px;
}

.rule-range {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.rule-range > div {
  display: grid;
  gap: 4px;
}


.action-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.action-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.bg-presets {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bg-swatch {
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 6px;
  border: 1px solid var(--scada-border);
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.bg-swatch:hover:not(:disabled) {
  transform: scale(1.08);
}

.bg-swatch.active {
  border-color: var(--scada-primary);
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
}

.bg-preview-box {
  height: 76px;
  border-radius: 6px;
  border: 1px solid var(--scada-border);
  background: var(--scada-surface-soft);
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 4px;
}

.bg-preview-box img {
  max-width: 100%;
  max-height: 66px;
  object-fit: contain;
}

.element-id {
  display: block;
  overflow-wrap: anywhere;
  padding: 6px 8px;
  font-size: 11px;
  color: var(--scada-text-muted);
  border: 1px solid var(--scada-border-soft);
  background: var(--scada-surface-soft);
  border-radius: 6px;
}

.unsupported-note {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--scada-radius);
  background: var(--scada-surface);
  border: 1px solid var(--scada-border-soft);
  color: var(--scada-text-muted);
  font-size: 12px;
}

@media (max-width: 1020px) {
  .workspace-grid {
    grid-template-columns: 204px minmax(0, 1fr) 256px;
  }
}

@media (max-width: 760px) {
  .workbench {
    height: auto;
    overflow: visible;
  }

  .workbench-header {
    height: auto;
    padding: 8px 10px;
    flex-wrap: wrap;
  }

  .view-name-input {
    width: 55vw;
  }

  .workspace-grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto;
  }

  .view-sidebar {
    max-height: 360px;
    border-right: 0;
    border-bottom: 1px solid var(--scada-border);
  }

  .control-library {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .draw-workspace {
    height: 460px;
  }

  .inspector {
    border-left: 0;
    border-top: 1px solid var(--scada-border);
  }
}
</style>
