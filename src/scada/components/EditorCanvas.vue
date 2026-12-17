<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { elementId, SVG_NS, VALUE_TYPE, type Gauge } from '../project'
import { canConfigure, colorPart, controlKind, validColor, type Control } from '../controls'
import type { BgImageFit, CanvasFrame, Selection, Tool } from '../canvas-types'
import { fetchOpenSymbolSvg, getCachedOpenSymbol, groupParts, openSymbolById, preloadOpenSymbol } from '../library/catalog'
import { applyTransform } from '../library/datasource'
import { masked, pipeStyle } from '../library/rules'
import { createTbDriver, tbSymbolMeta, type TbDriver, type TbUpdateContext } from '../library/tb-scada'
import {
  applyGroupResize,
  applyResize,
  applyRotation,
  applyTranslation,
  boxesIntersect,
  clientToSvg,
  getElementFrame,
  getElementRotation,
  getElementVisualBox,
  getMultiOverlayGeometry,
  getOverlayGeometry,
  overlayContains,
  getUnionBox,
  parseTransformMatrix,
  readPipePoints,
  readPrimitiveAttrs,
  setTransformMatrix,
  snapValue,
  translateElement,
  type Box,
  type GroupResizeItem,
  type Handle,
  type OverlayGeometry,
} from '../canvas/svg-transform'

export interface CanvasSurface {
  usePanelBg: boolean
  background: string
  backgroundImage?: string
  border?: string
  borderRadius?: string
  boxShadow?: string
  filter?: string
  textureClass?: string
  skinClass?: string
  cssVars?: Record<string, string>
}

const props = defineProps<{ canvasSurface?: CanvasSurface }>()

const parser = new DOMParser()
const serializer = new XMLSerializer()
const MAX_HISTORY = 100
const handles: Handle[] = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']
const gripCursors: Record<Handle, string> = {
  nw: 'nwse-resize',
  n: 'ns-resize',
  ne: 'nesw-resize',
  e: 'ew-resize',
  se: 'nwse-resize',
  s: 'ns-resize',
  sw: 'nesw-resize',
  w: 'ew-resize',
}
const directions: Record<string, [number, number]> = {
  arrowup: [0, -1],
  arrowdown: [0, 1],
  arrowleft: [-1, 0],
  arrowright: [1, 0],
}

const viewport = ref<HTMLElement>()
const host = ref<HTMLElement>()
const svgContent = ref<SVGSVGElement>()

const contentW = ref(1920)
const contentH = ref(1080)
const bgColor = ref('')
const bgImage = ref('')
const bgImageFit = ref<BgImageFit>('contain')

function round1(value: number): number {
  const rounded = Math.round(value * 10) / 10
  return Object.is(rounded, -0) ? 0 : rounded
}

function isSafeBgUrl(url?: string): boolean {
  if (!url) return false
  const s = url.trim()
  return s.startsWith('data:image/') || s.startsWith('https://') || s.startsWith('http://') || s.startsWith('/')
}

function sanitizeBgImage(url?: string): string {
  return url && isSafeBgUrl(url) ? url.trim() : ''
}
const zoom = ref(1)
const autoFit = ref(true)
const gridSnap = ref(false)
const gridSize = ref(10)
const mode = ref<Tool>('select')
const isPanning = ref(false)
const dragOver = ref(false)
const selectedIds = ref<string[]>([])
const selectedEditable = ref(false)
const selectedLocked = ref(false)
const allSelectedLocked = ref(false)
const canUndo = ref(false)
const canRedo = ref(false)
const clipboard = ref<{ id: string; svg: string }[]>([])
const pasteCount = ref(0)
const contextMenu = shallowRef<{
  x: number
  y: number
  blankPoint: DOMPoint | null
} | null>(null)
const overlay = shallowRef<OverlayGeometry | null>(null)
const memberBoxes = shallowRef<Box[]>([])
const marqueeBox = shallowRef<Box | null>(null)

let loading = false
let history: { svg: string; selectedIds: string[] }[] = []
let historyIndex = -1

let route: { element: SVGElement; points: DOMPoint[] } | undefined
let drawing: { pointerId: number; start: DOMPoint; shape: SVGElement } | undefined
let marquee: { pointerId: number; start: DOMPoint; additive: boolean } | undefined
let dragging: {
  pointerId: number
  start: DOMPoint
  startBox: Box
  items: { element: SVGElement; startMatrix: DOMMatrix; startAttrs: Record<string, number> }[]
  moved: boolean
} | undefined
let panState: {
  pointerId: number
  startX: number
  startY: number
  startScrollLeft: number
  startScrollTop: number
} | undefined
let resizing: {
  pointerId: number
  handle: Handle
  start: DOMPoint
  angle: number
  groupBox: Box
  items: GroupResizeItem[]
  moved: boolean
} | undefined
let rotating: {
  pointerId: number
  cx: number
  cy: number
  startAngle: number
  items: { element: SVGElement; startMatrix: DOMMatrix }[]
  moved: boolean
} | undefined

interface PreviewSession {
  el: SVGElement
  signature: string
  tbDriver?: TbDriver
  tbCtx?: TbUpdateContext
  restoreDom(): void
  applyDom(): void
  dispose(): void
}

const previewSessions = new Map<string, PreviewSession>()
let lastPreviewArgs: { controls: Record<string, Control>; items: Record<string, Gauge> } | null = null
let pristineDepth = 0

function withPristineDom<T>(fn: () => T): T {
  if (pristineDepth === 0) {
    for (const session of previewSessions.values()) session.restoreDom()
  }
  pristineDepth += 1
  try {
    return fn()
  } finally {
    pristineDepth -= 1
    if (pristineDepth === 0) {
      for (const session of previewSessions.values()) session.applyDom()
    }
  }
}

function clearPreviews() {
  for (const session of previewSessions.values()) session.dispose()
  previewSessions.clear()
}

function formatPreviewValue(raw: unknown, property?: Gauge['property']) {
  if (raw === undefined || raw === null) return '—'
  const firstRange = Array.isArray(property?.ranges) ? property.ranges[0] : undefined
  const digits = property?.fractionDigits ?? firstRange?.fractionDigits
  const unit = property?.unit ?? ([1, '1', 'output', 'unit'].includes(firstRange?.type ?? '') ? firstRange?.text : '')
  let text = typeof raw === 'boolean' ? String(Number(raw)) : String(raw)
  const number = typeof raw === 'boolean' ? Number(raw) : Number(text)
  const decimals = Number(digits)
  if (digits != null && digits !== '' && text.trim() && Number.isFinite(number) &&
      Number.isInteger(decimals) && decimals >= 0 && decimals <= 20) {
    text = number.toFixed(decimals)
  }
  return unit != null && unit !== '' ? text + ' ' + String(unit) : text
}

function createPreviewSession(el: SVGElement, cfg: Control, property: Gauge['property'] | undefined, signature: string): PreviewSession | null {
  const kind = controlKind(el)
  const hasFixed = cfg.fixed !== undefined && cfg.fixed !== ''
  const transformedFixed = hasFixed ? applyTransform(cfg.fixed, cfg.transform) : undefined
  const raw = hasFixed ? (property?.bitmask ? masked(transformedFixed, property.bitmask) : transformedFixed) : undefined
  const num = Number(raw)
  const ranges = Array.isArray(property?.ranges) ? property.ranges.filter(r => r && (r.min != null || r.max != null)) : []
  const match = ranges.filter(r => Number.isFinite(num) && num >= Number(r.min ?? -Infinity) && num <= Number(r.max ?? Infinity)).at(-1)
  const matchColor = validColor(match?.color)
  const matchStroke = validColor(match?.stroke)

  const tbMeta = tbSymbolMeta(el.getAttribute('type') ?? undefined)
  if (!tbMeta && !hasFixed) return null
  if (tbMeta) {
    const driver = createTbDriver(el, tbMeta.id)
    if (!driver) return null
    const firstRange = Array.isArray(property?.ranges) ? property.ranges[0] : undefined
    const unitVal = property?.unit ?? ([1, '1', 'output', 'unit'].includes(firstRange?.type ?? '') ? firstRange?.text : undefined)
    const digitsVal = property?.fractionDigits ?? firstRange?.fractionDigits
    const hasPowerFixed = cfg.powerFixed !== undefined && cfg.powerFixed !== ''
    const ctx: TbUpdateContext = {
      raw,
      power: hasPowerFixed ? applyTransform(cfg.powerFixed, cfg.powerTransform) : undefined,
      alarm: cfg.alarmFixed || undefined,
      alarmColor: validColor(property?.alarmColor),
      rangeColor: matchColor,
      title: cfg.title,
      min: cfg.min,
      max: cfg.max,
      unit: unitVal != null && unitVal !== '' ? String(unitVal) : undefined,
      digits: digitsVal,
      color: matchColor,
      stroke: matchStroke,
    }
    const session: PreviewSession = {
      el,
      signature,
      tbDriver: driver,
      tbCtx: ctx,
      restoreDom: () => driver.restoreDom(),
      applyDom: () => driver.update(session.tbCtx!),
      dispose: () => driver.dispose(),
    }
    return session
  }

  if (kind === 'value') {
    const text = el.localName === 'text' ? el : el.querySelector('text')
    if (!text) return null
    const origText = text.textContent ?? ''
    const origFill = text instanceof SVGElement ? text.style.getPropertyValue('fill') : ''
    const formatted = formatPreviewValue(raw, property)
    const applyDom = () => {
      text.textContent = formatted
      if (text instanceof SVGElement) text.style.fill = matchColor || origFill
    }
    const restoreDom = () => {
      text.textContent = origText
      if (text instanceof SVGElement) text.style.fill = origFill
    }
    return { el, signature, restoreDom, applyDom, dispose: restoreDom }
  }

  if (kind === 'progress') {
    const base = el.querySelector('[id^="A-GXP_"]') ?? el.firstElementChild
    const part = colorPart(el, 'progress')
    const label = el.querySelector('[id^="V-GXP_"]') ?? el.querySelector('text')
    if (!base || !part) return null
    const origH = part.getAttribute('height') ?? ''
    const origY = part.getAttribute('y') ?? ''
    const origFill = part instanceof SVGElement ? part.style.getPropertyValue('fill') : ''
    const origStroke = part instanceof SVGElement ? part.style.getPropertyValue('stroke') : ''
    const origLabelText = label?.textContent ?? ''
    const origLabelY = label?.getAttribute('y') ?? ''

    const low = ranges.length ? Math.min(...ranges.map(r => Number(r.min ?? 0))) : 0
    const high = ranges.length ? Math.max(...ranges.map(r => Number(r.max ?? 100))) : 100
    const ratio = !Number.isFinite(num) || low === high ? 0 : Math.max(0, Math.min(1, (num - low) / (high - low)))
    const baseH = Number(base.getAttribute('height')) || 128
    const baseY = Number(base.getAttribute('y')) || 0
    const filled = baseH * ratio
    const y = baseY + baseH - filled
    const unit = match?.text ?? ranges[0]?.text

    const applyDom = () => {
      part.setAttribute('height', String(filled))
      part.setAttribute('y', String(y))
      if (part instanceof SVGElement) {
        part.style.fill = matchColor || origFill
        part.style.stroke = matchStroke || origStroke
      }
      if (label) {
        label.textContent = Number.isFinite(num) ? String(num) + (unit ? ' ' + unit : '') : '—'
        if (label.localName === 'text') label.setAttribute('y', String(Math.max(y + 5, baseY + 12)))
      }
    }
    const restoreDom = () => {
      part.setAttribute('height', origH)
      part.setAttribute('y', origY)
      if (part instanceof SVGElement) {
        part.style.fill = origFill
        part.style.stroke = origStroke
      }
      if (label) {
        label.textContent = origLabelText
        label.setAttribute('y', origLabelY)
      }
    }
    return { el, signature, restoreDom, applyDom, dispose: restoreDom }
  }

  if (kind === 'bar') {
    const part = colorPart(el, 'bar')
    if (!part) return null
    const origW = part.getAttribute('width') ?? ''
    const origFill = part instanceof SVGElement ? part.style.getPropertyValue('fill') : ''
    const trackW = Number(el.firstElementChild?.getAttribute('width')) || 180
    const ratio = Math.max(0, Math.min(1, num / (cfg.max || 100)))
    const nextW = String(Number.isFinite(ratio) ? trackW * ratio : 0)
    const applyDom = () => {
      part.setAttribute('width', nextW)
      if (part instanceof SVGElement) part.style.fill = matchColor || origFill
    }
    const restoreDom = () => {
      part.setAttribute('width', origW)
      if (part instanceof SVGElement) part.style.fill = origFill
    }
    return { el, signature, restoreDom, applyDom, dispose: restoreDom }
  }

  if (kind === 'semaphore') {
    const part = colorPart(el, 'semaphore')
    if (!(part instanceof SVGElement)) return null
    const origFill = part.style.getPropertyValue('fill')
    const origStroke = part.style.getPropertyValue('stroke')
    const applyDom = () => {
      part.style.fill = matchColor || origFill
      part.style.stroke = matchStroke || origStroke
    }
    const restoreDom = () => {
      part.style.fill = origFill
      part.style.stroke = origStroke
    }
    return { el, signature, restoreDom, applyDom, dispose: restoreDom }
  }

  if (['rect', 'circle', 'ellipse', 'pump', 'valve', 'lamp'].includes(kind)) {
    const part = colorPart(el, kind)
    if (!(part instanceof SVGElement)) return null
    const origFill = part.style.getPropertyValue('fill')
    const origStroke = part.style.getPropertyValue('stroke')
    const n = raw === 'true' ? 1 : raw === 'false' ? 0 : Number(raw)
    const nextFill = matchColor || (!Number.isFinite(n) || n < (cfg.threshold ?? 1) ? '#9baabd' : origFill)
    const applyDom = () => {
      part.style.fill = nextFill
      part.style.stroke = matchStroke || origStroke
    }
    const restoreDom = () => {
      part.style.fill = origFill
      part.style.stroke = origStroke
    }
    return { el, signature, restoreDom, applyDom, dispose: restoreDom }
  }

  if (kind === 'symbol') {
    const part = colorPart(el, kind)
    if (!(part instanceof SVGElement)) return null
    const rootFill = (el.getAttribute('fill') ?? '').trim().toLowerCase()
    const rootStroke = (el.getAttribute('stroke') ?? '').trim()
    const isStrokeSymbol = rootFill === 'none' && !!rootStroke
    if (isStrokeSymbol) {
      const origStroke = part.style.getPropertyValue('stroke')
      const accentChildren = Array.from(el.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, text'))
        .filter((n): n is SVGElement => n instanceof SVGElement &&
          (n.getAttribute('fill') ?? '').trim().toLowerCase() === rootStroke.toLowerCase())
        .map(node => ({ node, origFill: node.style.getPropertyValue('fill') }))
      const lineColor = matchStroke || matchColor
      const applyDom = () => {
        part.style.stroke = lineColor || origStroke
        for (const item of accentChildren) item.node.style.fill = lineColor || item.origFill
      }
      const restoreDom = () => {
        part.style.stroke = origStroke
        for (const item of accentChildren) item.node.style.fill = item.origFill
      }
      return { el, signature, restoreDom, applyDom, dispose: restoreDom }
    }
    const origFill = part.style.getPropertyValue('fill')
    const origStroke = part.style.getPropertyValue('stroke')
    const applyDom = () => {
      part.style.fill = matchColor || origFill
      part.style.stroke = matchStroke || origStroke
    }
    const restoreDom = () => {
      part.style.fill = origFill
      part.style.stroke = origStroke
    }
    return { el, signature, restoreDom, applyDom, dispose: restoreDom }
  }

  return null
}

function syncPreviews(controls: Record<string, Control>, items: Record<string, Gauge>) {
  lastPreviewArgs = { controls, items }
  const ids = new Set([...Object.keys(controls), ...Object.keys(items), ...previewSessions.keys()])
  let selectedUpdated = false

  for (const id of ids) {
    const el = findById(id)
    const cfg = controls[id] ?? {}
    const property = items[id]?.property ?? cfg.rules
    const hasFixed = cfg.fixed !== undefined && cfg.fixed !== ''
    const hasPreview = hasFixed ||
      (cfg.powerFixed !== undefined && cfg.powerFixed !== '') ||
      (cfg.alarmFixed !== undefined && cfg.alarmFixed !== '') ||
      (cfg.title !== undefined && cfg.title !== '')
    const existing = previewSessions.get(id)

    if (!el || !hasPreview) {
      if (existing) {
        existing.dispose()
        previewSessions.delete(id)
        if (selectedIds.value.includes(id)) selectedUpdated = true
      }
      continue
    }

    const signature = JSON.stringify({
      fixed: cfg.fixed,
      powerFixed: cfg.powerFixed,
      alarmFixed: cfg.alarmFixed,
      transform: cfg.transform,
      powerTransform: cfg.powerTransform,
      title: cfg.title,
      alarmColor: property?.alarmColor,
      min: cfg.min,
      max: cfg.max,
      threshold: cfg.threshold,
      transformAttr: el.getAttribute('transform') ?? '',
      bitmask: property?.bitmask,
      unit: property?.unit,
      fractionDigits: property?.fractionDigits,
      ranges: property?.ranges,
    })

    if (existing && existing.el === el) {
      if (existing.signature === signature) continue
      if (existing.tbDriver) {
        const transformedFixed = hasFixed ? applyTransform(cfg.fixed, cfg.transform) : undefined
        const raw = hasFixed ? (property?.bitmask ? masked(transformedFixed, property.bitmask) : transformedFixed) : undefined
        const num = Number(raw)
        const ranges = Array.isArray(property?.ranges) ? property.ranges.filter(r => r && (r.min != null || r.max != null)) : []
        const match = ranges.filter(r => Number.isFinite(num) && num >= Number(r.min ?? -Infinity) && num <= Number(r.max ?? Infinity)).at(-1)
        const firstRange = Array.isArray(property?.ranges) ? property.ranges[0] : undefined
        const unitVal = property?.unit ?? ([1, '1', 'output', 'unit'].includes(firstRange?.type ?? '') ? firstRange?.text : undefined)
        const digitsVal = property?.fractionDigits ?? firstRange?.fractionDigits
        const hasPowerFixed = cfg.powerFixed !== undefined && cfg.powerFixed !== ''
        existing.signature = signature
        existing.tbCtx = {
          raw,
          power: hasPowerFixed ? applyTransform(cfg.powerFixed, cfg.powerTransform) : undefined,
          alarm: cfg.alarmFixed || undefined,
          alarmColor: validColor(property?.alarmColor),
          rangeColor: validColor(match?.color),
          title: cfg.title,
          min: cfg.min,
          max: cfg.max,
          unit: unitVal != null && unitVal !== '' ? String(unitVal) : undefined,
          digits: digitsVal,
          color: validColor(match?.color),
          stroke: validColor(match?.stroke),
        }
        existing.tbDriver.update(existing.tbCtx)
        if (selectedIds.value.includes(id)) selectedUpdated = true
        continue
      }
      existing.dispose()
      previewSessions.delete(id)
    } else if (existing) {
      existing.dispose()
      previewSessions.delete(id)
    }

    const created = createPreviewSession(el, cfg, property, signature)
    if (created) {
      created.applyDom()
      previewSessions.set(id, created)
      if (selectedIds.value.includes(id)) selectedUpdated = true
    }
  }

  if (selectedUpdated && !dragging && !resizing && !rotating) {
    updateOverlay()
  }
}

function findById(id: string | null): SVGElement | null {
  const root = svgContent.value
  if (!root || !id) return null
  for (const node of root.querySelectorAll<SVGElement>('[id]')) {
    if (node.id === id) return node
  }
  return null
}

function selectedElements(): SVGElement[] {
  return selectedIds.value.map(id => findById(id)).filter((el): el is SVGElement => !!el)
}

function selectedElement(): SVGElement | null {
  const els = selectedElements()
  return els.length === 1 ? els[0] : null
}

function isLayer(node: Element): boolean {
  return node.parentElement === (svgContent.value as Element | undefined) && node.localName === 'g' && !node.hasAttribute('type')
}

function activeLayer(): Element {
  const root = svgContent.value!
  const layers = Array.from(root.children).filter(child => child.localName === 'g' && !child.hasAttribute('type'))
  if (layers.length) return layers[layers.length - 1]
  const layer = document.createElementNS(SVG_NS, 'g')
  const title = document.createElementNS(SVG_NS, 'title')
  title.textContent = 'Layer 1'
  layer.append(title)
  root.append(layer)
  return layer
}

function isLocked(element: Element): boolean {
  return element.getAttribute('data-locked') === '1'
}

function editable(element: SVGElement): boolean {
  const root = svgContent.value
  if (!root) return false
  for (let node: Element | null = element; node && node !== root; node = node.parentElement) {
    const type = node.getAttribute('type') ?? ''
    if (type.startsWith('svg-ext-') && node !== element) return false
  }
  return canConfigure(element)
}

function updateOverlay() {
  const root = svgContent.value
  const els = selectedElements()
  if (!root || !els.length) {
    overlay.value = null
    memberBoxes.value = []
    selectedEditable.value = false
    selectedLocked.value = false
    allSelectedLocked.value = false
    return
  }
  selectedEditable.value = els.every(editable)
  selectedLocked.value = els.some(isLocked)
  allSelectedLocked.value = els.every(isLocked)
  if (els.length === 1) {
    memberBoxes.value = []
    overlay.value = getOverlayGeometry(els[0] as unknown as SVGGraphicsElement, root, zoom.value)
    return
  }
  const multi = getMultiOverlayGeometry(els as unknown as SVGGraphicsElement[], root, zoom.value)
  overlay.value = multi?.overlay ?? null
  memberBoxes.value = multi?.members ?? []
}

function strokePart(element: SVGElement, kind: string) {
  // The lamp's outer ring carries the outline. Its inner circle displays the live state.
  if (kind === 'lamp') return element.firstElementChild
  return kind === 'pipe' ? null : colorPart(element, kind)
}

function buildSelection(element: SVGElement): Selection {
  return withPristineDom(() => {
    const kind = controlKind(element)
    const part = colorPart(element, kind)
    const outline = strokePart(element, kind)
    const style = outline && getComputedStyle(outline)
    const rgb = style?.stroke.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/)
    const stroke = rgb ? '#' + rgb.slice(1).map(channel => Number(channel).toString(16).padStart(2, '0')).join('') : undefined
    const root = svgContent.value
    const box = root ? getElementFrame(element as SVGGraphicsElement, root)?.box : null
    return {
      id: element.id,
      ids: [element.id],
      count: 1,
      kind,
      type: element.getAttribute('type') ?? undefined,
      stroke,
      strokeWidth: stroke && style ? parseFloat(style.strokeWidth) : undefined,
      opacity: Number(element.getAttribute('opacity') ?? 1),
      fontSize: Number(element.querySelector('text')?.getAttribute('font-size') ?? element.getAttribute('font-size') ?? 16),
      editable: editable(element),
      locked: isLocked(element),
      fill: validColor(part?.getAttribute('fill') ?? ''),
      text: kind === 'text' || kind === 'button' ? element.textContent?.trim() : undefined,
      x: box ? round1(box.x) : undefined,
      y: box ? round1(box.y) : undefined,
      width: box ? round1(box.width) : undefined,
      height: box ? round1(box.height) : undefined,
      angle: getElementRotation(element),
      isGroup: element.getAttribute('type') === 'svg-ext-group',
    }
  })
}

function reportSelection() {
  const els = selectedElements()
  if (!els.length) {
    frame.onSelection?.(null)
    return
  }
  if (els.length === 1) {
    frame.onSelection?.(buildSelection(els[0]))
    return
  }
  const root = svgContent.value
  const union = root ? getUnionBox(els as unknown as SVGGraphicsElement[], root) : null
  frame.onSelection?.({
    id: '',
    ids: els.map(el => el.id),
    count: els.length,
    kind: 'multi',
    locked: els.some(isLocked),
    editable: els.every(editable),
    x: union ? round1(union.union.x) : undefined,
    y: union ? round1(union.union.y) : undefined,
    width: union ? round1(union.union.width) : undefined,
    height: union ? round1(union.union.height) : undefined,
  })
}

function serializeContent(): string {
  const root = svgContent.value
  if (!root) return ''
  return withPristineDom(() => {
    const clone = root.cloneNode(true) as SVGSVGElement
    clone.querySelector('[data-editor-bounds]')?.remove()
    if (route) clone.querySelector('#' + CSS.escape(route.element.id))?.remove()
    if (clone.id === 'svgcontent') clone.removeAttribute('id')
    clone.removeAttribute('x')
    clone.removeAttribute('y')
    clone.setAttribute('width', String(contentW.value))
    clone.setAttribute('height', String(contentH.value))
    return serializer.serializeToString(clone)
  })
}

function mountSvg(content: string) {
  const root = svgContent.value
  if (!root) return
  clearPreviews()
  const doc = parser.parseFromString(content, 'image/svg+xml')
  const parsed = doc.documentElement
  if (parsed.namespaceURI !== SVG_NS || parsed.localName !== 'svg' || parsed.querySelector('parsererror')) {
    throw new Error('SVG 引擎无法打开这张画面。')
  }
  for (const name of root.getAttributeNames()) {
    if (name !== 'id' && name !== 'x' && name !== 'y' && name !== 'xmlns') root.removeAttribute(name)
  }
  for (const { name, value, namespaceURI } of parsed.attributes) {
    if (name === 'id' || name === 'x' || name === 'y' || name === 'xmlns') continue
    root.setAttributeNS(namespaceURI, name, value)
  }
  root.setAttribute('width', String(contentW.value))
  root.setAttribute('height', String(contentH.value))
  const bounds = document.createElementNS(SVG_NS, 'rect')
  bounds.setAttribute('data-editor-bounds', '1')
  bounds.setAttribute('x', '0')
  bounds.setAttribute('y', '0')
  bounds.setAttribute('width', String(contentW.value))
  bounds.setAttribute('height', String(contentH.value))
  bounds.setAttribute('fill', 'none')
  bounds.setAttribute('stroke', 'none')
  bounds.setAttribute('pointer-events', 'all')
  root.replaceChildren(bounds, ...Array.from(parsed.childNodes, node => document.importNode(node, true)))
  activeLayer()
}

function syncHistoryFlags() {
  canUndo.value = historyIndex > 0
  canRedo.value = historyIndex < history.length - 1
}

function commitHistory() {
  if (loading) return
  const svg = serializeContent()
  const current = history[historyIndex]
  if (current && current.svg === svg) return
  history = history.slice(0, historyIndex + 1)
  history.push({ svg, selectedIds: [...selectedIds.value] })
  if (history.length > MAX_HISTORY) history.shift()
  historyIndex = history.length - 1
  syncHistoryFlags()
}

function restoreHistory(index: number) {
  if (index < 0 || index >= history.length) return
  loading = true
  try {
    const entry = history[index]
    historyIndex = index
    mountSvg(entry.svg)
    selectedIds.value = entry.selectedIds.filter(id => !!findById(id))
    if (lastPreviewArgs) syncPreviews(lastPreviewArgs.controls, lastPreviewArgs.items)
    updateOverlay()
  } finally {
    loading = false
  }
  syncHistoryFlags()
  frame.onChange?.()
  reportSelection()
}

function reportChange() {
  if (loading) return
  commitHistory()
  frame.onChange?.()
  reportSelection()
}

function selectElements(els: SVGElement[]) {
  const nextIds = [...new Set(els.map(el => el.id).filter(Boolean))]
  if (nextIds.length === selectedIds.value.length && nextIds.every((id, i) => id === selectedIds.value[i])) {
    updateOverlay()
    return
  }
  selectedIds.value = nextIds
  updateOverlay()
  reportSelection()
}

function setMode(tool: Tool) {
  route?.element.remove()
  route = undefined
  panState = undefined
  isPanning.value = false
  mode.value = tool
  preloadOpenSymbol(tool)
  frame.onTool?.(tool)
}

function setZoom(scale: number) {
  autoFit.value = false
  frame.onAutoFit?.(false)
  const clamped = Math.round(Math.max(0.1, Math.min(5, scale)) * 1000) / 1000
  if (zoom.value === clamped) return
  zoom.value = clamped
  updateOverlay()
  frame.onZoom?.(clamped)
}

function fitToViewport() {
  autoFit.value = true
  frame.onAutoFit?.(true)
  const vp = viewport.value
  if (!vp || !vp.clientWidth || !vp.clientHeight) return
  const availW = Math.max(100, vp.clientWidth - 40)
  const availH = Math.max(100, vp.clientHeight - 40)
  const raw = Math.min(availW / contentW.value, availH / contentH.value, 1)
  const scale = Math.round(Math.max(0.1, Math.min(5, raw)) * 1000) / 1000
  if (zoom.value !== scale) zoom.value = scale
  updateOverlay()
  frame.onZoom?.(zoom.value)
}

let resizeObserver: ResizeObserver | undefined
function onWindowPointerDown(event: PointerEvent) {
  const target = event.target as Element | null
  if (contextMenu.value && !target?.closest('.canvas-context-menu')) {
    closeContextMenu()
  }
}

onMounted(() => {
  window.addEventListener('pointerdown', onWindowPointerDown, true)
  if (!viewport.value || typeof ResizeObserver === 'undefined') return
  resizeObserver = new ResizeObserver(() => {
    if (autoFit.value) fitToViewport()
  })
  resizeObserver.observe(viewport.value)
})
onUnmounted(() => {
  clearPreviews()
  window.removeEventListener('pointerdown', onWindowPointerDown, true)
  resizeObserver?.disconnect()
  resizeObserver = undefined
})

function setGridSnap(enabled: boolean, size?: number) {
  gridSnap.value = enabled
  if (size !== undefined && Number.isFinite(size)) {
    gridSize.value = Math.max(4, Math.min(100, Math.round(size)))
  }
}

function setSize(width: number, height: number) {
  if (!Number.isFinite(width) || !Number.isFinite(height)) return
  const w = Math.max(100, Math.min(4096, Math.round(width)))
  const h = Math.max(100, Math.min(4096, Math.round(height)))
  if (w === contentW.value && h === contentH.value) return
  contentW.value = w
  contentH.value = h
  const root = svgContent.value
  if (root) {
    root.setAttribute('width', String(w))
    root.setAttribute('height', String(h))
    if (root.hasAttribute('viewBox')) root.setAttribute('viewBox', `0 0 ${w} ${h}`)
    const bounds = root.querySelector('[data-editor-bounds]')
    bounds?.setAttribute('width', String(w))
    bounds?.setAttribute('height', String(h))
  }
  if (autoFit.value) fitToViewport()
  else updateOverlay()
  reportChange()
}

function mountOpenSymbolSvg(id: string, rawSvg: string, point: DOMPoint, center: boolean) {
  const root = svgContent.value
  const sym = openSymbolById(id)
  if (!root || !sym) return
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml')
  const parsed = doc.documentElement
  if (parsed.localName !== 'svg' || parsed.querySelector('parsererror')) return
  const [vx, vy, vw, vh] = sym.viewBox
  const targetMax = 72
  const scale = Math.round((targetMax / Math.max(vw, vh, 1)) * 10000) / 10000
  const wrapAttr: Record<string, string | number> = { id: elementId('wrp_') }
  const transforms: string[] = []
  if (Math.abs(scale - 1) > 1e-4) transforms.push(`scale(${scale})`)
  if (vx !== 0 || vy !== 0) transforms.push(`translate(${-vx} ${-vy})`)
  if (transforms.length) wrapAttr.transform = transforms.join(' ')
  const wrapper = createSvgElement('g', wrapAttr)
  for (const child of Array.from(parsed.children)) {
    wrapper.append(document.importNode(child, true))
  }
  const outerAttr: Record<string, string | number> = {
    id: elementId('OSY_'),
    type: 'svg-ext-open-' + sym.id,
  }
  for (const attr of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin']) {
    const val = parsed.getAttribute(attr)
    if (val) outerAttr[attr] = val
  }
  const outer = createSvgElement('g', outerAttr)
  outer.append(wrapper)
  const fresh = cloneWithFreshIds(outer).element
  const tx = center
    ? snapValue(Math.max(0, point.x - (vw * scale) / 2), gridSize.value, gridSnap.value)
    : Math.round(point.x)
  const ty = center
    ? snapValue(Math.max(0, point.y - (vh * scale) / 2), gridSize.value, gridSnap.value)
    : Math.round(point.y)
  fresh.setAttribute('transform', `translate(${Math.round(tx)} ${Math.round(ty)})`)
  activeLayer().append(fresh)
  finishInsert(fresh)
}

function insertOpenSymbol(id: string, point: DOMPoint, center: boolean) {
  const cached = getCachedOpenSymbol(id)
  if (cached) {
    mountOpenSymbolSvg(id, cached, point, center)
    return
  }
  setMode('select')
  void fetchOpenSymbolSvg(id)
    .then(rawSvg => mountOpenSymbolSvg(id, rawSvg, point, center))
    .catch(() => {})
}

function buildGroup(tool: string, tx: number, ty: number) {
  const { type, parts, attr } = groupParts(tool === 'route' ? 'pipe' : tool)
  const group = createSvgElement('g', {
    ...attr,
    type,
    transform: `translate(${Math.round(tx)} ${Math.round(ty)})`,
  })
  for (const part of parts) {
    const child = createSvgElement(part.element, { id: elementId('part_'), ...part.attr })
    if (part.text) child.textContent = part.text
    group.append(child)
  }
  return group
}

function buildTextOrValue(isValue: boolean, x: number, y: number) {
  const id = elementId(isValue ? 'VAL_' : 'svg_')
  const text = createSvgElement('text', {
    id: isValue ? elementId('VAL_') : id,
    x: Math.round(x),
    y: Math.round(y),
    fill: '#172a46',
    'font-size': 22,
    'font-family': 'sans-serif',
  })
  text.textContent = isValue ? '##.##' : '文本'
  const element = isValue ? createSvgElement('g', { id, type: VALUE_TYPE }) : text
  if (isValue) element.append(text)
  return element
}

function insertAt(tool: Tool, clientX: number, clientY: number) {
  const root = svgContent.value
  if (!root || tool === 'select') return
  const raw = clientToSvg(root, clientX, clientY)
  if (!raw) return
  const clamped = new DOMPoint(
    Math.max(0, Math.min(contentW.value, raw.x)),
    Math.max(0, Math.min(contentH.value, raw.y)),
  )
  const point = snapPoint(clamped)
  const layer = activeLayer()
  host.value?.focus({ preventScroll: true })

  if (tool === 'rect' || tool === 'circle' || tool === 'ellipse' || tool === 'line') {
    const attr: Record<string, string | number> = {
      id: elementId('svg_'),
      fill: '#dce8ff',
      stroke: '#2459ca',
      'stroke-width': 2,
    }
    if (tool === 'rect') {
      attr.x = Math.round(snapValue(Math.max(0, point.x - 60), gridSize.value, gridSnap.value))
      attr.y = Math.round(snapValue(Math.max(0, point.y - 35), gridSize.value, gridSnap.value))
      attr.width = 120
      attr.height = 70
    } else if (tool === 'circle') {
      attr.cx = Math.round(point.x)
      attr.cy = Math.round(point.y)
      attr.r = 32
    } else if (tool === 'ellipse') {
      attr.cx = Math.round(point.x)
      attr.cy = Math.round(point.y)
      attr.rx = 48
      attr.ry = 28
    } else {
      attr.x1 = Math.round(snapValue(Math.max(0, point.x - 50), gridSize.value, gridSnap.value))
      attr.y1 = Math.round(point.y)
      attr.x2 = Math.round(Math.min(contentW.value, Number(attr.x1) + 100))
      attr.y2 = Math.round(point.y)
    }
    const shape = createSvgElement(tool, attr)
    layer.append(shape)
    finishInsert(shape)
    return
  }

  if (tool === 'text' || tool === 'value') {
    const element = buildTextOrValue(tool === 'value', point.x, point.y)
    layer.append(element)
    finishInsert(element)
    return
  }

  if (tool.startsWith('open:')) {
    insertOpenSymbol(tool.slice(5), point, true)
    return
  }

  const group = buildGroup(tool, point.x, point.y)
  layer.append(group)
  if (tool === 'route') {
    group.querySelectorAll('path').forEach(part => part.setAttribute('d', 'M0 0 H100 V60'))
  }
  const bbox = (group as unknown as SVGGraphicsElement).getBBox()
  const tx = snapValue(Math.max(0, point.x - bbox.x - bbox.width / 2), gridSize.value, gridSnap.value)
  const ty = snapValue(Math.max(0, point.y - bbox.y - bbox.height / 2), gridSize.value, gridSnap.value)
  group.setAttribute('transform', `translate(${Math.round(tx)} ${Math.round(ty)})`)
  finishInsert(group)
}

const frame: CanvasFrame = {
  load(content, width, height, background, backgroundImage, backgroundImageFit) {
    loading = true
    try {
      route?.element.remove()
      route = undefined
      drawing = undefined
      marquee = undefined
      marqueeBox.value = null
      dragging = undefined
      resizing = undefined
      rotating = undefined
      panState = undefined
      isPanning.value = false
      contentW.value = width
      contentH.value = height
      bgColor.value = background && background !== 'transparent' ? background : ''
      bgImage.value = sanitizeBgImage(backgroundImage)
      bgImageFit.value = backgroundImageFit || 'contain'
      mountSvg(content)
      selectedIds.value = []
      overlay.value = null
      memberBoxes.value = []
      selectedEditable.value = false
      setMode('select')
      const initial = serializeContent()
      history = [{ svg: initial, selectedIds: [] }]
      historyIndex = 0
      syncHistoryFlags()
      closeContextMenu()
      fitToViewport()
      nextTick(() => {
        if (autoFit.value) fitToViewport()
      })
      reportSelection()
      return initial
    } finally {
      loading = false
    }
  },
  snapshot: serializeContent,
  tool: setMode,
  select(id) {
    const el = findById(id)
    if (el) selectElements([el])
  },
  setText(text) {
    const element = selectedElement()
    if (!element || !editable(element) || isLocked(element)) return
    withPristineDom(() => {
      const target = controlKind(element) === 'button' ? element.querySelector('text') : element
      if (target?.localName === 'text' && !target.children.length) {
        target.textContent = text
        updateOverlay()
        reportChange()
      }
    })
  },
  setFill(value) {
    const element = selectedElement()
    if (!element || !editable(element) || isLocked(element) || !validColor(value)) return
    withPristineDom(() => {
      const target = colorPart(element, controlKind(element))
      if (target) {
        target.setAttribute('fill', value)
        reportChange()
      }
    })
  },
  setPipe(options) {
    const element = selectedElement()
    if (element && editable(element) && !isLocked(element) && controlKind(element) === 'pipe') {
      withPristineDom(() => {
        pipeStyle(element, options)
        updateOverlay()
        reportChange()
      })
    }
  },
  style(name, value) {
    const element = selectedElement()
    if (!element || !editable(element) || isLocked(element)) return
    if (name === 'stroke' ? !validColor(value) : !['stroke-width', 'opacity', 'font-size'].includes(name) ||
        !Number.isFinite(+value) || +value < 0 || +value > (name === 'opacity' ? 1 : 500)) return
    withPristineDom(() => {
      const target = name === 'opacity' ? element : name === 'font-size' ? element.querySelector('text') ?? element
        : strokePart(element, controlKind(element))
      if (target) {
        if (target instanceof SVGElement && target.style.getPropertyValue(name)) {
          target.style.setProperty(name, value)
        } else {
          target.setAttribute(name, value)
        }
        updateOverlay()
        reportChange()
      }
    })
  },
  setBackground(color, image, fit) {
    bgColor.value = color && color !== 'transparent' ? color : ''
    if (image !== undefined) bgImage.value = sanitizeBgImage(image)
    if (fit !== undefined) bgImageFit.value = fit
  },
  setGeometry(patch) {
    const root = svgContent.value
    const element = selectedElement()
    if (!root || !element || !editable(element) || isLocked(element)) return
    let changed = false
    withPristineDom(() => {
      const graphics = element as unknown as SVGGraphicsElement
      if (patch.x !== undefined || patch.y !== undefined) {
        const box = getElementFrame(graphics, root)?.box
        if (box) {
          const dx = patch.x !== undefined && Number.isFinite(patch.x) ? patch.x - box.x : 0
          const dy = patch.y !== undefined && Number.isFinite(patch.y) ? patch.y - box.y : 0
          if (Math.abs(dx) > 1e-4 || Math.abs(dy) > 1e-4) {
            translateElement(element, root, dx, dy)
            changed = true
          }
        }
      }
      for (const dimension of ['width', 'height'] as const) {
        const target = patch[dimension]
        if (target === undefined || !Number.isFinite(target)) continue
        const frame = getElementFrame(graphics, root)
        if (!frame) continue
        const delta = Math.max(4, target) - frame.box[dimension]
        if (Math.abs(delta) <= 1e-4) continue
        const horizontal = dimension === 'width'
        applyResize(
          element,
          root,
          horizontal ? 'e' : 's',
          frame.box,
          parseTransformMatrix(element),
          readPrimitiveAttrs(element),
          horizontal ? delta : 0,
          horizontal ? 0 : delta,
          false,
          1,
          element.localName === 'circle',
          readPipePoints(element),
          frame.angle,
        )
        changed = true
      }
      if (patch.angle !== undefined && Number.isFinite(patch.angle)) {
        const box = getElementFrame(graphics, root)?.box
        if (box) {
          const delta = patch.angle - getElementRotation(element)
          if (Math.abs(delta) > 1e-4) {
            applyRotation(
              element,
              root,
              box.x + box.width / 2,
              box.y + box.height / 2,
              delta,
              parseTransformMatrix(element),
            )
            changed = true
          }
        }
      }
    })
    if (changed) {
      updateOverlay()
      reportChange()
    }
  },
  align(action) {
    const root = svgContent.value
    const els = selectedElements()
    if (!root || els.length < 2 || !els.every(editable) || els.some(isLocked)) return
    let changed = false
    withPristineDom(() => {
      const items = els
        .map(el => ({ el, box: getElementVisualBox(el as unknown as SVGGraphicsElement, root) }))
        .filter((item): item is { el: SVGElement; box: Box } => item.box !== null)
      if (items.length < 2) return
      const minX = Math.min(...items.map(i => i.box.x))
      const minY = Math.min(...items.map(i => i.box.y))
      const maxX = Math.max(...items.map(i => i.box.x + i.box.width))
      const maxY = Math.max(...items.map(i => i.box.y + i.box.height))
      const midX = (minX + maxX) / 2
      const midY = (minY + maxY) / 2
      for (const { el, box } of items) {
        let dx = 0
        let dy = 0
        if (action === 'left') dx = minX - box.x
        else if (action === 'center-x') dx = midX - (box.x + box.width / 2)
        else if (action === 'right') dx = maxX - (box.x + box.width)
        else if (action === 'top') dy = minY - box.y
        else if (action === 'center-y') dy = midY - (box.y + box.height / 2)
        else if (action === 'bottom') dy = maxY - (box.y + box.height)
        if (Math.abs(dx) > 1e-3 || Math.abs(dy) > 1e-3) {
          translateElement(el, root, dx, dy)
          changed = true
        }
      }
    })
    if (changed) {
      updateOverlay()
      reportChange()
    }
  },
  distribute(action) {
    const root = svgContent.value
    const els = selectedElements()
    if (!root || els.length < 3 || !els.every(editable) || els.some(isLocked)) return
    let changed = false
    withPristineDom(() => {
      const items = els
        .map(el => ({ el, box: getElementVisualBox(el as unknown as SVGGraphicsElement, root) }))
        .filter((item): item is { el: SVGElement; box: Box } => item.box !== null)
      if (items.length < 3) return
      if (action === 'horizontal') {
        const sorted = [...items].sort((a, b) => a.box.x - b.box.x || a.box.width - b.box.width)
        const first = sorted[0].box
        const last = sorted[sorted.length - 1].box
        const span = last.x + last.width - first.x
        const sumW = sorted.reduce((sum, item) => sum + item.box.width, 0)
        const gap = (span - sumW) / (sorted.length - 1)
        let cursor = first.x + first.width + gap
        for (let i = 1; i < sorted.length - 1; i++) {
          const item = sorted[i]
          const dx = cursor - item.box.x
          if (Math.abs(dx) > 1e-3) {
            translateElement(item.el, root, dx, 0)
            changed = true
          }
          cursor += item.box.width + gap
        }
      } else {
        const sorted = [...items].sort((a, b) => a.box.y - b.box.y || a.box.height - b.box.height)
        const first = sorted[0].box
        const last = sorted[sorted.length - 1].box
        const span = last.y + last.height - first.y
        const sumH = sorted.reduce((sum, item) => sum + item.box.height, 0)
        const gap = (span - sumH) / (sorted.length - 1)
        let cursor = first.y + first.height + gap
        for (let i = 1; i < sorted.length - 1; i++) {
          const item = sorted[i]
          const dy = cursor - item.box.y
          if (Math.abs(dy) > 1e-3) {
            translateElement(item.el, root, 0, dy)
            changed = true
          }
          cursor += item.box.height + gap
        }
      }
    })
    if (changed) {
      updateOverlay()
      reportChange()
    }
  },
  groupSelected() {
    const els = selectedElements()
    if (els.length < 2 || !els.every(editable) || els.some(isLocked)) return
    const sorted = [...els].sort((a, b) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
    )
    const group = createSvgElement('g', { id: elementId('GRP_'), type: 'svg-ext-group' })
    const anchor = sorted[sorted.length - 1]
    if (anchor.parentElement) anchor.after(group)
    else activeLayer().append(group)
    for (const el of sorted) group.append(el)
    selectedIds.value = [group.id]
    updateOverlay()
    reportChange()
  },
  ungroupSelected() {
    const groups = selectedElements().filter(
      el => el.getAttribute('type') === 'svg-ext-group' && editable(el) && !isLocked(el),
    )
    if (!groups.length) return
    const ungrouped: SVGElement[] = []
    for (const group of groups) {
      const parent = group.parentElement ?? activeLayer()
      const groupMatrix = parseTransformMatrix(group)
      const isIdentity =
        Math.abs(groupMatrix.a - 1) < 1e-5 &&
        Math.abs(groupMatrix.b) < 1e-5 &&
        Math.abs(groupMatrix.c) < 1e-5 &&
        Math.abs(groupMatrix.d - 1) < 1e-5 &&
        Math.abs(groupMatrix.e) < 1e-5 &&
        Math.abs(groupMatrix.f) < 1e-5
      const children = Array.from(group.children).filter(
        (node): node is SVGElement => node instanceof SVGElement && node.localName !== 'title',
      )
      for (const child of children) {
        if (!isIdentity) {
          setTransformMatrix(child, groupMatrix.multiply(parseTransformMatrix(child)))
        }
        parent.insertBefore(child, group)
        ungrouped.push(child)
      }
      group.remove()
    }
    if (!ungrouped.length) return
    selectedIds.value = ungrouped.map(el => el.id)
    updateOverlay()
    reportChange()
  },
  elements() {
    const root = svgContent.value
    if (!root) return []
    return withPristineDom(() => [...root.querySelectorAll<SVGElement>('[id]')].filter(editable).map(el => ({
      id: el.id,
      kind: controlKind(el),
      type: el.getAttribute('type') ?? undefined,
      text: el.querySelector('text')?.textContent ?? (el.localName === 'text' ? el.textContent ?? '' : ''),
      locked: isLocked(el),
    })))
  },
  reorderLayer(id, action) {
    const el = findById(id)
    if (!el || !editable(el) || isLocked(el)) return
    selectElements([el])
    reorder(action)
  },
  moveLayer(sourceId, targetId, position) {
    if (!sourceId || !targetId || sourceId === targetId) return
    const source = findById(sourceId)
    const target = findById(targetId)
    if (!source || !target || !editable(source) || !editable(target) || isLocked(source)) return
    if (source.contains(target) || !target.parentElement) return
    const prevParent = source.parentElement
    const prevNext = source.nextElementSibling
    if (position === 'above') {
      target.after(source)
    } else {
      target.before(source)
    }
    if (source.parentElement !== prevParent || source.nextElementSibling !== prevNext) {
      selectElements([source])
      updateOverlay()
      reportChange()
    }
  },
  move(dx, dy) {
    const root = svgContent.value
    const els = selectedElements()
    if (!root || !els.length || !els.every(editable) || els.some(isLocked)) return
    for (const element of els) translateElement(element, root, dx, dy)
    updateOverlay()
    reportChange()
  },
  remove() {
    const els = selectedElements()
    if (!els.length || !els.every(editable) || els.some(isLocked)) return
    for (const element of els) {
      previewSessions.get(element.id)?.dispose()
      previewSessions.delete(element.id)
      element.remove()
    }
    selectedIds.value = []
    updateOverlay()
    reportChange()
  },
  undo() {
    if (historyIndex > 0) restoreHistory(historyIndex - 1)
  },
  redo() {
    if (historyIndex < history.length - 1) restoreHistory(historyIndex + 1)
  },
  setZoom,
  fitToViewport,
  setSize,
  setGridSnap,
  insertAt,
  syncPreviews,
}

defineExpose(frame)

function svgPoint(event: PointerEvent | MouseEvent): DOMPoint | null {
  if (!svgContent.value) return null
  return clientToSvg(svgContent.value, event.clientX, event.clientY)
}

function snapPoint(pt: DOMPoint): DOMPoint {
  return new DOMPoint(
    snapValue(pt.x, gridSize.value, gridSnap.value),
    snapValue(pt.y, gridSize.value, gridSnap.value),
  )
}

function createSvgElement(tag: string, attr: Record<string, string | number>): SVGElement {
  const el = document.createElementNS(SVG_NS, tag)
  for (const [key, value] of Object.entries(attr)) {
    el.setAttribute(key, String(value))
  }
  return el
}

function finishInsert(element: SVGElement) {
  setMode('select')
  selectedIds.value = [element.id]
  updateOverlay()
  reportChange()
}

function drawRoute(cursor?: DOMPoint) {
  if (!route) return
  const start = route.points[0]
  const points = cursor ? [...route.points, cursor] : route.points
  const path = points.map((p, i) => (i ? 'L' : 'M') + Math.round(p.x - start.x) + ' ' + Math.round(p.y - start.y)).join(' ')
  route.element.querySelectorAll('path').forEach(part => part.setAttribute('d', path))
}

function finishRoute() {
  if (!route || route.points.length < 2) return
  drawRoute()
  const element = route.element
  route = undefined
  finishInsert(element)
}

function findSelectable(target: EventTarget | null): SVGElement | null {
  const root = svgContent.value
  if (!root || !(target instanceof SVGElement)) return null
  let current: Element | null = target
  let topControl: SVGElement | null = null
  while (current && current !== root) {
    if (isLayer(current)) break
    if (current instanceof SVGElement && !current.hasAttribute('data-editor-bounds') &&
        (current.hasAttribute('id') || current.hasAttribute('type'))) {
      const type = current.getAttribute('type') ?? ''
      if (type.startsWith('svg-ext-')) topControl = current
      else if (!topControl && ['rect', 'circle', 'ellipse', 'line', 'text', 'path', 'polygon', 'polyline', 'g'].includes(current.localName)) {
        topControl = current
      }
    }
    current = current.parentElement
  }
  if (!topControl) return null
  if (!topControl.id) topControl.id = elementId('svg_')
  return topControl
}

function releaseCapture(pointerId: number) {
  try {
    if (host.value?.hasPointerCapture(pointerId)) host.value.releasePointerCapture(pointerId)
  } catch { /* ignore */ }
}

function onDblClick(event: MouseEvent) {
  if (!route) return
  event.preventDefault()
  event.stopImmediatePropagation()
  finishRoute()
}

function closeContextMenu() {
  contextMenu.value = null
}

function reorder(action: 'front' | 'back' | 'forward' | 'backward') {
  const els = selectedElements()
  if (!els.length || !els.every(editable) || els.some(isLocked)) return
  const byParent = new Map<Element, SVGElement[]>()
  for (const el of els) {
    const parent = el.parentElement
    if (!parent) continue
    const list = byParent.get(parent) ?? []
    list.push(el)
    byParent.set(parent, list)
  }
  let changed = false
  for (const [parent, group] of byParent) {
    const isContentNode = (node: Element) => node.localName !== 'title' && !node.hasAttribute('data-editor-bounds')
    const children = Array.from(parent.children).filter(isContentNode)
    const selectedSet = new Set<Element>(group)
    const ordered = children.filter(c => selectedSet.has(c)) as SVGElement[]
    if (!ordered.length) continue
    if (action === 'front') {
      const targetTail = ordered
      const alreadyAtTop = children.slice(-targetTail.length).every((node, i) => node === targetTail[i])
      if (alreadyAtTop) continue
      for (const el of ordered) parent.append(el)
      changed = true
    } else if (action === 'back') {
      const alreadyAtBottom = children.slice(0, ordered.length).every((node, i) => node === ordered[i])
      const firstUnselected = children.find(node => !selectedSet.has(node))
      if (!firstUnselected || alreadyAtBottom) continue
      for (const el of ordered) {
        parent.insertBefore(el, firstUnselected)
      }
      changed = true
    } else if (action === 'forward') {
      for (let i = ordered.length - 1; i >= 0; i--) {
        const el = ordered[i]
        const next = el.nextElementSibling
        if (next && !selectedSet.has(next)) {
          next.after(el)
          changed = true
        }
      }
    } else if (action === 'backward') {
      for (const el of ordered) {
        const prev = el.previousElementSibling
        if (prev && isContentNode(prev) && !selectedSet.has(prev)) {
          parent.insertBefore(el, prev)
          changed = true
        }
      }
    }
  }
  if (changed) {
    updateOverlay()
    reportChange()
  }
}

function toggleLock() {
  const els = selectedElements()
  if (!els.length || !els.every(editable)) return
  const unlock = els.every(isLocked)
  for (const el of els) {
    if (unlock) el.removeAttribute('data-locked')
    else el.setAttribute('data-locked', '1')
  }
  updateOverlay()
  reportChange()
}

function cloneWithFreshIds(sourceEl: SVGElement): { element: SVGElement; pairs: { fromId: string; toId: string }[] } {
  const clone = sourceEl.cloneNode(true) as SVGElement
  clone.removeAttribute('data-locked')
  const idMap = new Map<string, string>()
  const pairs: { fromId: string; toId: string }[] = []
  const withIds = [clone, ...Array.from(clone.querySelectorAll<SVGElement>('[id]'))]
  for (const node of withIds) {
    const oldId = node.getAttribute('id')
    if (!oldId) continue
    const idx = oldId.lastIndexOf('_')
    const prefix = idx >= 0 ? oldId.slice(0, idx + 1) : 'svg_'
    const newId = elementId(prefix)
    idMap.set(oldId, newId)
    node.setAttribute('id', newId)
    pairs.push({ fromId: oldId, toId: newId })
  }
  if (idMap.size) {
    const orderedEntries = [...idMap.entries()].sort((a, b) => b[0].length - a[0].length)
    const allNodes = [clone, ...Array.from(clone.querySelectorAll('*'))]
    for (const node of allNodes) {
      for (const { name, value, namespaceURI } of Array.from(node.attributes)) {
        let nextVal = value
        for (const [oldId, newId] of orderedEntries) {
          if (nextVal.includes(`#${oldId}`)) {
            nextVal = nextVal.split(`#${oldId}`).join(`#${newId}`)
          }
        }
        if (nextVal !== value) node.setAttributeNS(namespaceURI, name, nextVal)
      }
    }
  }
  return { element: clone, pairs }
}

function copySelected() {
  const els = selectedElements()
  if (!els.length || !els.every(editable)) return
  withPristineDom(() => {
    clipboard.value = els.map(el => {
      const clone = el.cloneNode(true) as SVGElement
      clone.removeAttribute('data-locked')
      return { id: el.id, svg: serializer.serializeToString(clone) }
    })
  })
  pasteCount.value = 0
}

function cutSelected() {
  const els = selectedElements()
  if (!els.length || !els.every(editable) || els.some(isLocked)) return
  copySelected()
  frame.remove()
}

function pasteClipboard(atPoint?: DOMPoint | null) {
  const root = svgContent.value
  if (!root || !clipboard.value.length) return
  const layer = activeLayer()
  const pasted: SVGElement[] = []
  const pairs: { fromId: string; toId: string }[] = []
  for (const item of clipboard.value) {
    const doc = parser.parseFromString(`<svg xmlns="${SVG_NS}">${item.svg}</svg>`, 'image/svg+xml')
    const rawNode = doc.documentElement.firstElementChild
    if (!rawNode) continue
    const imported = document.importNode(rawNode, true) as unknown as SVGElement
    const cloned = cloneWithFreshIds(imported)
    layer.append(cloned.element)
    pasted.push(cloned.element)
    pairs.push(...cloned.pairs)
  }
  if (!pasted.length) return
  if (atPoint) {
    const union = getUnionBox(pasted as unknown as SVGGraphicsElement[], root)
    if (union) {
      const dx = snapValue(atPoint.x, gridSize.value, gridSnap.value) - union.union.x
      const dy = snapValue(atPoint.y, gridSize.value, gridSnap.value) - union.union.y
      for (const el of pasted) translateElement(el, root, dx, dy)
    }
  } else {
    pasteCount.value += 1
    const offset = 20 * pasteCount.value
    for (const el of pasted) translateElement(el, root, offset, offset)
  }
  frame.onClone?.(pairs)
  setMode('select')
  selectedIds.value = pasted.map(el => el.id)
  updateOverlay()
  reportChange()
}

function onContextMenu(event: MouseEvent) {
  closeContextMenu()
  if (route) return
  host.value?.focus({ preventScroll: true })
  const rawPoint = svgPoint(event)
  const hit = findSelectable(event.target)
  let blankPoint: DOMPoint | null = null
  if (hit) {
    if (!selectedIds.value.includes(hit.id)) {
      setMode('select')
      selectElements([hit])
    }
  } else if (rawPoint && overlay.value && selectedIds.value.length &&
      overlayContains(overlay.value, rawPoint)) {
    // Right-clicked inside multi-selection box: keep selection
  } else {
    selectElements([])
    blankPoint = rawPoint
  }
  const menuW = 210
  const menuH = 444
  const x = Math.max(8, Math.min(window.innerWidth - menuW - 8, event.clientX))
  const y = Math.max(8, Math.min(window.innerHeight - menuH - 8, event.clientY))
  contextMenu.value = { x, y, blankPoint }
}

function pasteFromMenu() {
  const pt = contextMenu.value?.blankPoint ?? null
  closeContextMenu()
  pasteClipboard(pt)
}

function runMenuAction(fn: () => void) {
  closeContextMenu()
  fn()
}

const hasSelection = computed(() => selectedIds.value.length > 0 && selectedEditable.value)
const canModifySelection = computed(() => hasSelection.value && !selectedLocked.value)
const canGroup = computed(() => {
  const els = selectedElements()
  return els.length >= 2 && els.every(editable) && !els.some(isLocked)
})
const canUngroup = computed(() => {
  const els = selectedElements()
  return els.some(el => el.getAttribute('type') === 'svg-ext-group' && editable(el) && !isLocked(el))
})

function onPointerDown(event: PointerEvent) {
  closeContextMenu()
  if (mode.value === 'pan') return
  if (event.button !== 0 || drawing || marquee || dragging || resizing || rotating) return
  const rawPoint = svgPoint(event)
  if (!rawPoint) return

  if (mode.value === 'select') {
    host.value?.focus({ preventScroll: true })
    let hit = findSelectable(event.target)
    if (!hit && overlay.value && selectedIds.value.length) {
      const ov = overlay.value
      if (overlayContains(ov, rawPoint)) {
        hit = selectedElements()[0] ?? null
      }
    }
    if (!hit) {
      event.preventDefault()
      marquee = { pointerId: event.pointerId, start: rawPoint, additive: event.shiftKey }
      marqueeBox.value = { x: rawPoint.x, y: rawPoint.y, width: 0, height: 0 }
      host.value?.setPointerCapture(event.pointerId)
      return
    }
    if (event.shiftKey) {
      const exists = selectedIds.value.includes(hit.id)
      const current = selectedElements()
      selectElements(exists ? current.filter(el => el.id !== hit!.id) : [...current, hit])
      return
    }
    if (!selectedIds.value.includes(hit.id)) selectElements([hit])
    else if (!overlay.value) updateOverlay()
    const els = selectedElements()
    if (!els.length || !els.every(editable) || els.some(isLocked) || !svgContent.value) return
    const union = getUnionBox(els as unknown as SVGGraphicsElement[], svgContent.value)
    if (!union) return
    event.preventDefault()
    dragging = {
      pointerId: event.pointerId,
      start: rawPoint,
      startBox: union.union,
      items: els.map(el => ({
        element: el,
        startMatrix: parseTransformMatrix(el),
        startAttrs: readPrimitiveAttrs(el),
      })),
      moved: false,
    }
    host.value?.setPointerCapture(event.pointerId)
    return
  }

  if (rawPoint.x < 0 || rawPoint.y < 0 || rawPoint.x > contentW.value || rawPoint.y > contentH.value) return
  event.preventDefault()
  host.value?.focus({ preventScroll: true })
  const point = snapPoint(rawPoint)

  if (route) {
    const last = route.points[route.points.length - 1]
    if (Math.hypot(last.x - point.x, last.y - point.y) > 1) route.points.push(point)
    drawRoute()
    return
  }

  const layer = activeLayer()
  if (mode.value === 'rect' || mode.value === 'circle' || mode.value === 'ellipse' || mode.value === 'line') {
    selectElements([])
    const shape = createSvgElement(mode.value, {
      id: elementId('svg_'),
      fill: '#dce8ff',
      stroke: '#2459ca',
      'stroke-width': 2,
    })
    layer.append(shape)
    drawing = { pointerId: event.pointerId, start: point, shape }
    host.value?.setPointerCapture(event.pointerId)
    return
  }

  if (mode.value.startsWith('open:')) {
    insertOpenSymbol(mode.value.slice(5), point, false)
    return
  }

  if (mode.value !== 'value' && mode.value !== 'text') {
    const group = buildGroup(mode.value, point.x, point.y)
    layer.append(group)
    if (mode.value === 'route') {
      selectElements([])
      route = { element: group, points: [point] }
      drawRoute()
      return
    }
    finishInsert(group)
    return
  }

  const element = buildTextOrValue(mode.value === 'value', point.x, point.y)
  layer.append(element)
  finishInsert(element)
}

function resizeDraft(event: PointerEvent) {
  if (!drawing) return
  const raw = svgPoint(event)
  if (!raw) return
  const { start, shape } = drawing
  const cx = Math.max(0, Math.min(contentW.value, raw.x))
  const cy = Math.max(0, Math.min(contentH.value, raw.y))
  const x = snapValue(cx, gridSize.value, gridSnap.value)
  const y = snapValue(cy, gridSize.value, gridSnap.value)
  const attributes = shape.localName === 'rect'
    ? { x: Math.min(start.x, x), y: Math.min(start.y, y), width: Math.abs(x - start.x), height: Math.abs(y - start.y) }
    : shape.localName === 'line' ? { x1: start.x, y1: start.y, x2: x, y2: y }
    : shape.localName === 'ellipse' ? { cx: start.x, cy: start.y, rx: Math.abs(x - start.x), ry: Math.abs(y - start.y) }
    : { cx: start.x, cy: start.y, r: Math.hypot(x - start.x, y - start.y) }
  for (const [name, value] of Object.entries(attributes)) {
    shape.setAttribute(name, String(Math.round(value)))
  }
}

function onPointerMove(event: PointerEvent) {
  if (route) {
    const raw = svgPoint(event)
    if (raw) drawRoute(snapPoint(raw))
    return
  }
  if (drawing && drawing.pointerId === event.pointerId) {
    resizeDraft(event)
    return
  }
  if (marquee && marquee.pointerId === event.pointerId) {
    const pt = svgPoint(event)
    if (!pt) return
    marqueeBox.value = {
      x: Math.min(marquee.start.x, pt.x),
      y: Math.min(marquee.start.y, pt.y),
      width: Math.abs(pt.x - marquee.start.x),
      height: Math.abs(pt.y - marquee.start.y),
    }
    return
  }
  if (dragging && dragging.pointerId === event.pointerId && svgContent.value) {
    const pt = svgPoint(event)
    if (!pt) return
    let dx = pt.x - dragging.start.x
    let dy = pt.y - dragging.start.y
    if (!dragging.moved && Math.hypot(dx, dy) < 0.5) return
    dragging.moved = true
    if (gridSnap.value) {
      dx = snapValue(dragging.startBox.x + dx, gridSize.value, true) - dragging.startBox.x
      dy = snapValue(dragging.startBox.y + dy, gridSize.value, true) - dragging.startBox.y
    }
    for (const item of dragging.items) {
      applyTranslation(item.element, svgContent.value, dx, dy, item.startMatrix, item.startAttrs)
    }
    updateOverlay()
    return
  }
  if (resizing && resizing.pointerId === event.pointerId && svgContent.value) {
    const pt = svgPoint(event)
    if (!pt) return
    const dx = pt.x - resizing.start.x
    const dy = pt.y - resizing.start.y
    if (!resizing.moved && Math.hypot(dx, dy) < 0.5) return
    resizing.moved = true
    if (resizing.items.length === 1) {
      const item = resizing.items[0]
      const local = new DOMMatrix().rotate(-resizing.angle).transformPoint(new DOMPoint(dx, dy))
      applyResize(
        item.element,
        svgContent.value,
        resizing.handle,
        item.startBox,
        item.startMatrix,
        item.startAttrs,
        local.x,
        local.y,
        gridSnap.value,
        gridSize.value,
        event.shiftKey,
        item.startPathPoints,
        resizing.angle,
      )
    } else {
      applyGroupResize(
        resizing.items,
        svgContent.value,
        resizing.handle,
        resizing.groupBox,
        dx,
        dy,
        gridSnap.value,
        gridSize.value,
        event.shiftKey,
      )
    }
    updateOverlay()
    return
  }
  if (rotating && rotating.pointerId === event.pointerId && svgContent.value) {
    const pt = svgPoint(event)
    if (!pt) return
    const angle = Math.atan2(pt.y - rotating.cy, pt.x - rotating.cx) * 180 / Math.PI
    let delta = angle - rotating.startAngle
    if (event.shiftKey) delta = Math.round(delta / 15) * 15
    if (!rotating.moved && Math.abs(delta) < 0.2) return
    rotating.moved = true
    for (const item of rotating.items) {
      applyRotation(item.element, svgContent.value, rotating.cx, rotating.cy, delta, item.startMatrix)
    }
    updateOverlay()
  }
}

function onPointerUp(event: PointerEvent) {
  if (marquee && marquee.pointerId === event.pointerId) {
    releaseCapture(event.pointerId)
    const rect = marqueeBox.value
    const additive = marquee.additive
    marquee = undefined
    marqueeBox.value = null
    const root = svgContent.value
    if (rect && root && (rect.width > 3 || rect.height > 3)) {
      const matched = [...root.querySelectorAll<SVGElement>('[id]')].filter(el => {
        if (!editable(el)) return false
        const box = getElementVisualBox(el as unknown as SVGGraphicsElement, root)
        return box ? boxesIntersect(rect, box) : false
      })
      selectElements(additive ? [...selectedElements(), ...matched] : matched)
    } else if (!additive) {
      selectElements([])
    }
    return
  }
  if (drawing && drawing.pointerId === event.pointerId) {
    releaseCapture(event.pointerId)
    resizeDraft(event)
    const { shape } = drawing
    drawing = undefined
    const bounds = (shape as SVGGraphicsElement).getBBox()
    if (shape.localName === 'line') {
      if (!bounds.width && !bounds.height) shape.setAttribute('x2', String(bounds.x + 100))
    } else if (shape.localName === 'ellipse' && (!bounds.width || !bounds.height)) {
      shape.setAttribute('rx', '48')
      shape.setAttribute('ry', '28')
    } else if (bounds.width < 1 || bounds.height < 1) {
      if (shape.localName === 'rect') {
        shape.setAttribute('width', '120')
        shape.setAttribute('height', '70')
      } else shape.setAttribute('r', '32')
    }
    finishInsert(shape)
    return
  }
  if (dragging && dragging.pointerId === event.pointerId) {
    releaseCapture(event.pointerId)
    const changed = dragging.moved
    dragging = undefined
    if (changed) reportChange()
    return
  }
  if (resizing && resizing.pointerId === event.pointerId) {
    releaseCapture(event.pointerId)
    const changed = resizing.moved
    resizing = undefined
    if (changed) reportChange()
    return
  }
  if (rotating && rotating.pointerId === event.pointerId) {
    releaseCapture(event.pointerId)
    const changed = rotating.moved
    rotating = undefined
    if (changed) reportChange()
  }
}

function onPointerCancel(event: PointerEvent) {
  releaseCapture(event.pointerId)
  if (marquee && marquee.pointerId === event.pointerId) {
    marquee = undefined
    marqueeBox.value = null
  }
  if (drawing && drawing.pointerId === event.pointerId) {
    drawing.shape.remove()
    drawing = undefined
  }
  if (dragging && dragging.pointerId === event.pointerId && svgContent.value) {
    for (const item of dragging.items) {
      applyTranslation(item.element, svgContent.value, 0, 0, item.startMatrix, item.startAttrs)
    }
    dragging = undefined
    updateOverlay()
  }
  if (resizing && resizing.pointerId === event.pointerId && svgContent.value) {
    for (const item of resizing.items) {
      applyTranslation(item.element, svgContent.value, 0, 0, item.startMatrix, item.startAttrs)
    }
    resizing = undefined
    updateOverlay()
  }
  if (rotating && rotating.pointerId === event.pointerId) {
    rotating = undefined
    updateOverlay()
  }
}

function startResize(event: PointerEvent, handle: Handle) {
  const els = selectedElements()
  const root = svgContent.value
  if (event.button !== 0 || !els.length || !root || !els.every(editable) || els.some(isLocked)) return
  const pt = svgPoint(event)
  const union = getUnionBox(els as unknown as SVGGraphicsElement[], root)
  if (!pt || !union) return
  const items: GroupResizeItem[] = []
  for (const el of els) {
    const box = getElementVisualBox(el as unknown as SVGGraphicsElement, root)
    if (!box) continue
    items.push({
      element: el,
      startBox: els.length === 1 && overlay.value ? overlay.value.box : box,
      startMatrix: parseTransformMatrix(el),
      startAttrs: readPrimitiveAttrs(el),
      startPathPoints: readPipePoints(el),
    })
  }
  if (!items.length) return
  event.preventDefault()
  host.value?.focus({ preventScroll: true })
  resizing = {
    pointerId: event.pointerId,
    handle,
    start: pt,
    angle: overlay.value?.angle ?? 0,
    groupBox: union.union,
    items,
    moved: false,
  }
  host.value?.setPointerCapture(event.pointerId)
}

function startRotate(event: PointerEvent) {
  const els = selectedElements()
  const ov = overlay.value
  if (event.button !== 0 || !els.length || !ov || !els.every(editable) || els.some(isLocked)) return
  const pt = svgPoint(event)
  if (!pt) return
  event.preventDefault()
  host.value?.focus({ preventScroll: true })
  rotating = {
    pointerId: event.pointerId,
    cx: ov.cx,
    cy: ov.cy,
    startAngle: Math.atan2(pt.y - ov.cy, pt.x - ov.cx) * 180 / Math.PI,
    items: els.map(el => ({ element: el, startMatrix: parseTransformMatrix(el) })),
    moved: false,
  }
  host.value?.setPointerCapture(event.pointerId)
}

function onViewportPointerDown(event: PointerEvent) {
  const isMiddlePan = event.button === 1
  const isToolPan = mode.value === 'pan' && event.button === 0
  if (!isMiddlePan && !isToolPan) return
  const vp = viewport.value
  if (!vp) return
  closeContextMenu()
  event.preventDefault()
  host.value?.focus({ preventScroll: true })
  panState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    startScrollLeft: vp.scrollLeft,
    startScrollTop: vp.scrollTop,
  }
  isPanning.value = true
  vp.setPointerCapture(event.pointerId)
}

function onViewportPointerMove(event: PointerEvent) {
  if (!panState || panState.pointerId !== event.pointerId || !viewport.value) return
  viewport.value.scrollLeft = panState.startScrollLeft - (event.clientX - panState.startX)
  viewport.value.scrollTop = panState.startScrollTop - (event.clientY - panState.startY)
}

function onViewportPointerUp(event: PointerEvent) {
  if (!panState || panState.pointerId !== event.pointerId) return
  if (viewport.value?.hasPointerCapture(event.pointerId)) {
    viewport.value.releasePointerCapture(event.pointerId)
  }
  panState = undefined
  isPanning.value = false
}

function onDragOver(event: DragEvent) {
  const types = event.dataTransfer?.types
  if (!types || types.includes('application/x-fuxa-layer')) return
  if (!types.includes('application/x-fuxa-tool') && !types.includes('text/plain')) return
  event.preventDefault()
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
  dragOver.value = true
}

function onDragLeave(event: DragEvent) {
  if (event.currentTarget instanceof Node && event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) {
    return
  }
  dragOver.value = false
}

function onDrop(event: DragEvent) {
  const types = event.dataTransfer?.types
  if (types?.includes('application/x-fuxa-layer')) return
  event.preventDefault()
  dragOver.value = false
  const raw = event.dataTransfer?.getData('application/x-fuxa-tool') || event.dataTransfer?.getData('text/plain')
  if (!raw || raw === 'select') return
  insertAt(raw as Tool, event.clientX, event.clientY)
}

function onWheel(event: WheelEvent) {
  closeContextMenu()
  if (event.deltaY === 0) return
  event.preventDefault()
  const factor = Math.exp(-event.deltaY * 0.0018)
  const nextZoom = Math.round(Math.max(0.1, Math.min(5, zoom.value * factor)) * 1000) / 1000
  if (nextZoom === zoom.value) {
    setZoom(nextZoom)
    return
  }
  const vp = viewport.value
  const root = svgContent.value
  const anchorSvg = vp && root ? clientToSvg(root, event.clientX, event.clientY) : null
  const clientX = event.clientX
  const clientY = event.clientY
  setZoom(nextZoom)
  if (vp && root && anchorSvg) {
    nextTick(() => {
      const ctm = root.getScreenCTM()
      if (!ctm) return
      const after = new DOMPoint(anchorSvg.x, anchorSvg.y).matrixTransform(ctm)
      vp.scrollLeft += after.x - clientX
      vp.scrollTop += after.y - clientY
    })
  }
}

function onKeyDown(event: KeyboardEvent) {
  const key = event.key.toLowerCase()
  if (route && key === 'enter') {
    event.preventDefault()
    finishRoute()
    return
  }
  if ((event.metaKey || event.ctrlKey) && key === 'a') {
    event.preventDefault()
    const root = svgContent.value
    if (root) {
      setMode('select')
      selectElements([...root.querySelectorAll<SVGElement>('[id]')].filter(editable))
    }
    return
  }
  if ((event.metaKey || event.ctrlKey) && (key === 'z' || key === 'y')) {
    event.preventDefault()
    if (key === 'y' || event.shiftKey) frame.redo()
    else frame.undo()
    return
  }
  if ((event.metaKey || event.ctrlKey) && key === 'g') {
    event.preventDefault()
    if (event.shiftKey) frame.ungroupSelected()
    else frame.groupSelected()
    return
  }
  if ((event.metaKey || event.ctrlKey) && key === 'c') {
    event.preventDefault()
    copySelected()
    return
  }
  if ((event.metaKey || event.ctrlKey) && key === 'x') {
    event.preventDefault()
    cutSelected()
    return
  }
  if ((event.metaKey || event.ctrlKey) && key === 'v') {
    event.preventDefault()
    pasteClipboard()
    return
  }
  if ((event.metaKey || event.ctrlKey) && (key === '=' || key === '+' || key === '-' || key === '0')) {
    event.preventDefault()
    if (key === '0') setZoom(1)
    else if (key === '-') setZoom(zoom.value - 0.25)
    else setZoom(zoom.value + 0.25)
    return
  }
  if (key === 'delete' || key === 'backspace') {
    event.preventDefault()
    frame.remove()
  } else if (key === 'escape') {
    if (contextMenu.value) {
      closeContextMenu()
      return
    }
    setMode('select')
    selectElements([])
  } else if (key in directions) {
    event.preventDefault()
    const step = gridSnap.value ? gridSize.value : event.shiftKey ? 10 : 1
    const [dx, dy] = directions[key]
    frame.move(dx * step, dy * step)
  }
}
const canvasBoxStyle = computed(() => {
  const s = props.canvasSurface
  const usePanel = s?.usePanelBg !== false && !bgColor.value
  const effectiveBg = usePanel && s?.background ? s.background : bgColor.value || '#0b1929'
  const effectiveImg = bgImage.value ? `url(${JSON.stringify(bgImage.value)})` : s?.backgroundImage
  const effectiveSize = bgImage.value
    ? bgImageFit.value === 'stretch'
      ? '100% 100%'
      : bgImageFit.value
    : s?.backgroundImage
      ? '100% 100%'
      : undefined
  return {
    width: Math.round(contentW.value * zoom.value) + 'px',
    height: Math.round(contentH.value * zoom.value) + 'px',
    background: effectiveBg,
    ...(effectiveImg
      ? {
          backgroundImage: effectiveImg,
          backgroundSize: effectiveSize,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }
      : {}),
    border: s?.border,
    borderRadius: s?.borderRadius,
    boxShadow: s?.boxShadow,
    filter: s?.filter,
    ...(s?.cssVars ?? {}),
  }
})
</script>

<template>
  <div
    ref="viewport"
    tabindex="-1"
    class="editor-viewport"
    :class="{ 'is-pan-mode': mode === 'pan', 'is-panning': isPanning }"
    @wheel="onWheel"
    @keydown="onKeyDown"
    @mousedown="(e) => e.button === 1 && e.preventDefault()"
    @pointerdown="onViewportPointerDown"
    @pointermove="onViewportPointerMove"
    @pointerup="onViewportPointerUp"
    @pointercancel="onViewportPointerUp"
  >
    <div class="editor-workarea">
      <div
        ref="host"
        id="svgcanvas"
        tabindex="-1"
        :data-tool="mode"
        :data-drag-over="dragOver || undefined"
        :class="[canvasSurface?.textureClass, canvasSurface?.skinClass]"
        :style="canvasBoxStyle"
        @dragover="onDragOver"
        @dragleave="onDragLeave"
        @drop="onDrop"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerCancel"
        @dblclick="onDblClick"
        @contextmenu.prevent="onContextMenu"
      >
        <svg
          id="svgroot"
          xmlns="http://www.w3.org/2000/svg"
          :width="Math.round(contentW * zoom)"
          :height="Math.round(contentH * zoom)"
          :viewBox="`0 0 ${contentW} ${contentH}`"
        >
          <defs v-if="gridSnap">
            <pattern id="editor-grid-pattern" :width="gridSize" :height="gridSize" patternUnits="userSpaceOnUse">
              <path
                :d="`M ${gridSize} 0 L 0 0 0 ${gridSize}`"
                fill="none"
                stroke="#94a3b8"
                stroke-opacity="0.32"
                :stroke-width="1 / zoom"
              />
            </pattern>
          </defs>
          <rect
            v-if="gridSnap"
            x="0"
            y="0"
            :width="contentW"
            :height="contentH"
            fill="url(#editor-grid-pattern)"
            pointer-events="none"
          />
          <svg
            ref="svgContent"
            id="svgcontent"
            xmlns="http://www.w3.org/2000/svg"
            x="0"
            y="0"
            :width="contentW"
            :height="contentH"
          />
          <g v-if="overlay" id="selectorParentGroup" :transform="`rotate(${overlay.angle} ${overlay.cx} ${overlay.cy})`">
            <rect
              v-for="(mb, idx) in memberBoxes"
              :key="idx"
              class="multi-member-box"
              :x="mb.x"
              :y="mb.y"
              :width="mb.width"
              :height="mb.height"
              fill="none"
              stroke="#0f6cbd"
              stroke-opacity="0.45"
              :stroke-width="1 / zoom"
              pointer-events="none"
            />
            <rect
              id="selectedBox0"
              :x="overlay.x"
              :y="overlay.y"
              :width="overlay.width"
              :height="overlay.height"
              fill="none"
              :stroke="selectedLocked ? '#f59e0b' : '#0f6cbd'"
              :stroke-width="1.25 / zoom"
              :stroke-dasharray="`${4 / zoom} ${3 / zoom}`"
              pointer-events="none"
            />
            <template v-if="selectedEditable && !selectedLocked">
              <line
                :x1="overlay.rotateLine[0]"
                :y1="overlay.rotateLine[1]"
                :x2="overlay.rotateLine[2]"
                :y2="overlay.rotateLine[3]"
                stroke="#0f6cbd"
                :stroke-width="1 / zoom"
                pointer-events="none"
              />
              <circle
                id="selectorGrip_rotate"
                :cx="overlay.rotateHandle[0]"
                :cy="overlay.rotateHandle[1]"
                :r="4.5 / zoom"
                fill="#ffffff"
                stroke="#0f6cbd"
                :stroke-width="1.5 / zoom"
                style="cursor: grab"
                @pointerdown.stop="startRotate($event)"
              />
              <rect
                v-for="(handle, index) in handles"
                :key="handle"
                :id="`selectorGrip_resize_${handle}`"
                :x="overlay.grips[handle][0] - 3.5 / zoom"
                :y="overlay.grips[handle][1] - 3.5 / zoom"
                :width="7 / zoom"
                :height="7 / zoom"
                fill="#ffffff"
                stroke="#0f6cbd"
                :stroke-width="1.25 / zoom"
                :style="{ cursor: gripCursors[handles[(index + Math.round(overlay.angle / 45) + 8) % 8]] }"
                @pointerdown.stop="startResize($event, handle)"
              />
            </template>
          </g>
          <rect
            v-if="marqueeBox"
            id="marqueeBox"
            :x="marqueeBox.x"
            :y="marqueeBox.y"
            :width="marqueeBox.width"
            :height="marqueeBox.height"
            fill="rgba(15, 108, 189, 0.12)"
            stroke="#0f6cbd"
            :stroke-width="1 / zoom"
            :stroke-dasharray="`${4 / zoom} ${3 / zoom}`"
            pointer-events="none"
          />
        </svg>
      </div>
    </div>
    <Teleport to="body">
      <div
        v-if="contextMenu"
        class="canvas-context-menu"
        role="menu"
        aria-label="画布右键菜单"
        :style="{ left: contextMenu.x + 'px', top: contextMenu.y + 'px' }"
        @pointerdown.stop
        @contextmenu.prevent.stop
      >
        <button type="button" role="menuitem" :disabled="!canModifySelection" @click="runMenuAction(() => reorder('front'))">
          <span>置顶</span>
        </button>
        <button type="button" role="menuitem" :disabled="!canModifySelection" @click="runMenuAction(() => reorder('back'))">
          <span>置底</span>
        </button>
        <button type="button" role="menuitem" :disabled="!canModifySelection" @click="runMenuAction(() => reorder('forward'))">
          <span>上一个图层</span>
        </button>
        <button type="button" role="menuitem" :disabled="!canModifySelection" @click="runMenuAction(() => reorder('backward'))">
          <span>下一个图层</span>
        </button>
        <div class="context-menu-divider" role="separator"></div>
        <button type="button" role="menuitem" :disabled="!hasSelection" @click="runMenuAction(toggleLock)">
          <span>{{ allSelectedLocked ? '解锁' : '锁定' }}</span>
        </button>
        <div class="context-menu-divider" role="separator"></div>
        <button type="button" role="menuitem" :disabled="!canGroup" @click="runMenuAction(() => frame.groupSelected())">
          <span>组合</span><kbd>Ctrl + G</kbd>
        </button>
        <button type="button" role="menuitem" :disabled="!canUngroup" @click="runMenuAction(() => frame.ungroupSelected())">
          <span>解组</span><kbd>Shift + Ctrl + G</kbd>
        </button>
        <div class="context-menu-divider" role="separator"></div>
        <button type="button" role="menuitem" :disabled="!canModifySelection" @click="runMenuAction(() => frame.remove())">
          <span>删除</span>
        </button>
        <div class="context-menu-divider" role="separator"></div>
        <button type="button" role="menuitem" :disabled="!canUndo" @click="runMenuAction(() => frame.undo())">
          <span>撤销</span><kbd>Ctrl + Z</kbd>
        </button>
        <button type="button" role="menuitem" :disabled="!canRedo" @click="runMenuAction(() => frame.redo())">
          <span>重做</span><kbd>Shift + Z</kbd>
        </button>
        <div class="context-menu-divider" role="separator"></div>
        <button type="button" role="menuitem" :disabled="!canModifySelection" @click="runMenuAction(cutSelected)">
          <span>剪切</span><kbd>Ctrl + X</kbd>
        </button>
        <button type="button" role="menuitem" :disabled="!hasSelection" @click="runMenuAction(copySelected)">
          <span>复制</span><kbd>Ctrl + C</kbd>
        </button>
        <button type="button" role="menuitem" :disabled="!clipboard.length" @click="pasteFromMenu">
          <span>粘贴</span><kbd>Ctrl + V</kbd>
        </button>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.editor-viewport {
  flex: 1;
  min-height: 0;
  overflow: auto;
  user-select: none;
  -webkit-user-select: none;
  background: #071019;
  background-image: radial-gradient(#1a314b 1px, transparent 1px);
  background-size: 16px 16px;
}
.editor-viewport:focus {
  outline: none;
}
.editor-viewport.is-pan-mode {
  cursor: grab;
  touch-action: none;
}
.editor-viewport.is-panning {
  cursor: grabbing;
  user-select: none;
}
.editor-viewport.is-panning #svgcanvas,
.editor-viewport.is-panning #svgcanvas * {
  cursor: grabbing !important;
}
.editor-viewport.is-panning #svgcanvas #svgcontent,
.editor-viewport.is-panning #svgcanvas #selectorParentGroup {
  pointer-events: none;
}
.editor-workarea {
  padding: 20px;
  display: grid;
  place-items: center;
  width: max-content;
  min-width: 100%;
  min-height: 100%;
}
#svgcanvas {
  position: relative;
  background: #0b1929;
  box-shadow: 0 1px 0 1px #1e344d, 0 12px 36px rgba(0, 0, 0, 0.45);
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
}
#svgcanvas:not([data-tool="select"]):not([data-tool="pan"]) {
  cursor: crosshair;
}
#svgcanvas[data-tool="pan"] {
  cursor: inherit;
}
#svgcanvas[data-tool="pan"] #svgcontent,
#svgcanvas[data-tool="pan"] #selectorParentGroup {
  pointer-events: none;
}
#svgcanvas[data-drag-over] {
  outline: 2px dashed #38bdf8;
  outline-offset: 2px;
}
#svgcanvas:focus {
  outline: none;
}
#svgroot {
  display: block;
  overflow: visible;
}
</style>
<style>
.canvas-context-menu {
  position: fixed;
  z-index: 3000;
  width: 210px;
  padding: 4px 0;
  background: #ffffff;
  border: 1px solid #d5deea;
  border-radius: 6px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.16);
  font-size: 13px;
  color: #223b42;
  user-select: none;
}
.canvas-context-menu button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.canvas-context-menu button:hover:not(:disabled) {
  background: #e6f2fc;
  color: #0f6cbd;
}
.canvas-context-menu button:disabled {
  color: #b8c2cf;
  cursor: default;
}
.canvas-context-menu kbd {
  font-family: inherit;
  font-size: 12px;
  color: #64748b;
}
.canvas-context-menu button:disabled kbd {
  color: #c5ced9;
}
.context-menu-divider {
  height: 1px;
  margin: 4px 0;
  background: #e2e8f0;
}
</style>
