export type TbCategory =
  | 'flow-meter'
  | 'tank'
  | 'scale'
  | 'heat-pump'
  | 'analog-meter'
  | 'pipe'
  | 'sand-filter'
  | 'control-panel'
  | 'valve'
  | 'pump'
  | 'filter'
  | 'sensor'
  | 'drain-pipe'
  | 'connector'

export interface TbModeOption {
  value: string
  label: string
  aliases?: string[]
}

export interface TbInteractiveTarget {
  el: SVGElement
  label: string
  actionName?: string
  channel?: 'value' | 'power'
  resolveNext: (currentRaw: unknown) => unknown
}

export interface TbSymbolMeta {
  id: string
  category: TbCategory
  hasValueText: boolean
  hasUnitText: boolean
  hasLevel: boolean
  hasFluid: boolean
  hasAlarmBadges?: boolean
  hasTitleText?: boolean
  defaultTitle?: string
  hasStateSwitch?: boolean
  hasPowerSwitch?: boolean
  stateLabels?: [string, string]
  modes?: TbModeOption[]
  interactive?: boolean
  hpStyle?: boolean
  valveVariant?: 'ball-h' | 'ball-v' | 'wheel-h' | 'wheel-v' | 'hp' | 'waterstop'
  pumpVariant?: 'centrifugal' | 'motor' | 'hp'
  defaultUnit?: string
  defaultMin?: number
  defaultMax?: number
  tank?: { rectBottom: number; tick0: number; tick100: number }
  scale?: { axis: 'x' | 'y'; span: number }
  needle?: { cx: number; cy: number; minAngle: number; maxAngle: number }
}

export interface TbUpdateContext {
  raw: unknown
  power?: unknown
  alarm?: unknown
  alarmColor?: string
  rangeColor?: string
  title?: string
  min?: number
  max?: number
  unit?: string
  digits?: unknown
  color?: string
  stroke?: string
  flowMotion?: string
  flowSpeed?: number
}

export interface TbDriver {
  meta: TbSymbolMeta
  update(ctx: TbUpdateContext): void
  restoreDom(): void
  dispose(): void
  getInteractiveTargets?(): TbInteractiveTarget[]
}

const SAND_FILTER_MODES: TbModeOption[] = [
  { value: 'Filter', label: '过滤 (Filter)', aliases: ['0', 'filter', '过滤'] },
  { value: 'Backwash', label: '反洗 (Backwash)', aliases: ['1', 'backwash', '反洗'] },
  { value: 'Rinse', label: '正洗 (Rinse)', aliases: ['2', 'rinse', '正洗'] },
  { value: 'Waste', label: '排污 (Waste)', aliases: ['3', 'waste', '排污'] },
  { value: 'Recirculate', label: '循环 (Recirculate)', aliases: ['4', 'recirculate', '循环'] },
  { value: 'Closed', label: '关闭 (Closed)', aliases: ['5', 'closed', 'off', '关闭'] },
]

const metas: TbSymbolMeta[] = [
  // 6 Flow Meters
  ...['tb-bottom-flow-meter', 'tb-top-flow-meter', 'tb-left-flow-meter', 'tb-right-flow-meter',
    'tb-horizontal-inline-flow-meter', 'tb-vertical-inline-flow-meter'].map((id): TbSymbolMeta => ({
    id, category: 'flow-meter', hasValueText: true, hasUnitText: true, hasLevel: false, hasFluid: true, defaultUnit: 'm³/hr',
  })),

  // 19 Traditional Tanks & Pools
  ...[
    ['tb-conical-tank', 980, 976, 30],
    ['tb-cylindrical-tank', 968, 964.4, 69.9],
    ['tb-elevated-tank', 1160, 1161, 267.6],
    ['tb-horizontal-tank', 585, 583.2, 18.7],
    ['tb-large-conical-tank', 1380, 1374, 22],
    ['tb-large-cylindrical-tank', 972, 970.8, 63.8],
    ['tb-large-stand-cylindrical-tank', 972, 970.8, 63.8],
    ['tb-large-stand-vertical-tank', 966, 964.7, 204.2],
    ['tb-large-vertical-tank', 966, 964.7, 204.2],
    ['tb-pool', 790, 784, 56],
    ['tb-small-cylindrical-tank', 568, 565.8, 47.8],
    ['tb-small-spherical-tank', 584, 582.3, 19.6],
    ['tb-spherical-tank', 984, 982.2, 22.8],
    ['tb-stand-cylindrical-tank', 968, 964.4, 69.9],
    ['tb-stand-horizontal-tank', 585, 583.2, 18.7],
    ['tb-stand-vertical-short-tank', 579, 577.9, 138.4],
    ['tb-stand-vertical-tank', 968, 965.7, 205.2],
    ['tb-vertical-short-tank', 579, 577.9, 138.4],
    ['tb-vertical-tank', 968, 965.7, 205.2],
  ].map(([id, rectBottom, tick0, tick100]): TbSymbolMeta => ({
    id: id as string, category: 'tank', hasValueText: true, hasUnitText: false, hasLevel: true, hasFluid: false,
    defaultUnit: '%', defaultMin: 0, defaultMax: 100,
    tank: { rectBottom: rectBottom as number, tick0: tick0 as number, tick100: tick100 as number },
  })),

  // 4 HP Tanks & Pools
  ...[
    ['tb-horizontal-tank-hp', 596, 596.5, 3.5],
    ['tb-pool-hp', 798, 796.5, 3.5],
    ['tb-short-vertical-tank-hp', 596, 596.5, 2.5],
    ['tb-vertical-tank-hp', 995, 996.5, 3.5],
  ].map(([id, rectBottom, tick0, tick100]): TbSymbolMeta => ({
    id: id as string, category: 'tank', hasValueText: false, hasUnitText: false, hasLevel: true, hasFluid: false,
    hasAlarmBadges: true,
    defaultMin: 0, defaultMax: 100,
    tank: { rectBottom: rectBottom as number, tick0: tick0 as number, tick100: tick100 as number },
  })),

  // 4 HP Scales
  ...['tb-dynamic-horizontal-scale-hp', 'tb-simple-horizontal-scale-hp'].map((id): TbSymbolMeta => ({
    id, category: 'scale', hasValueText: true, hasUnitText: true, hasLevel: true, hasFluid: false,
    hasTitleText: true, defaultTitle: 'Outdoor',
    defaultUnit: '°C', defaultMin: 0, defaultMax: 100, scale: { axis: 'x', span: 652 },
  })),
  ...['tb-dynamic-vertical-scale-hp', 'tb-simple-vertical-scale-hp'].map((id): TbSymbolMeta => ({
    id, category: 'scale', hasValueText: true, hasUnitText: true, hasLevel: true, hasFluid: false,
    hasTitleText: true, defaultTitle: 'Outdoor',
    defaultUnit: '°C', defaultMin: 0, defaultMax: 100, scale: { axis: 'y', span: 652 },
  })),

  // 3 Heat Pumps
  {
    id: 'tb-heat-pump-hp', category: 'heat-pump', hasValueText: true, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasAlarmBadges: true, hpStyle: true, hasPowerSwitch: true, interactive: true,
  },
  ...['tb-left-heat-pump', 'tb-right-heat-pump'].map((id): TbSymbolMeta => ({
    id, category: 'heat-pump', hasValueText: true, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasPowerSwitch: true, interactive: true,
  })),

  // 2 Analog Water Level Meters
  {
    id: 'tb-left-analog-water-level-meter', category: 'analog-meter',
    hasValueText: false, hasUnitText: false, hasLevel: true, hasFluid: false,
    hasTitleText: true, defaultTitle: 'Water',
    defaultMin: 0, defaultMax: 100, needle: { cx: 82, cy: 100, minAngle: -45, maxAngle: 225 },
  },
  {
    id: 'tb-right-analog-water-level-meter', category: 'analog-meter',
    hasValueText: false, hasUnitText: false, hasLevel: true, hasFluid: false,
    hasTitleText: true, defaultTitle: 'Water',
    defaultMin: 0, defaultMax: 100, needle: { cx: 117, cy: 100, minAngle: -45, maxAngle: 225 },
  },

  // 6 Straight Pipes & 9 Fitting Pipes
  ...['tb-horizontal-pipe', 'tb-long-horizontal-pipe', 'tb-extra-long-horizontal-pipe',
    'tb-vertical-pipe', 'tb-long-vertical-pipe', 'tb-extra-long-vertical-pipe',
    'tb-bottom-right-elbow-pipe', 'tb-left-bottom-elbow-pipe', 'tb-left-top-elbow-pipe', 'tb-top-right-elbow-pipe',
    'tb-bottom-tee-pipe', 'tb-left-tee-pipe', 'tb-right-tee-pipe', 'tb-top-tee-pipe',
    'tb-cross-pipe'].map((id): TbSymbolMeta => ({
    id, category: 'pipe', hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: true,
  })),

  // 2 Sand Filters
  {
    id: 'tb-sand-filter', category: 'sand-filter',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: false, interactive: true, modes: SAND_FILTER_MODES,
  },
  {
    id: 'tb-sand-filter-hp', category: 'sand-filter',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: true, hasAlarmBadges: true, interactive: true, modes: SAND_FILTER_MODES,
  },

  // 1 Control Panel
  {
    id: 'tb-control-panel-hp', category: 'control-panel',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: true, hasTitleText: true, defaultTitle: 'Heat pump',
    hasStateSwitch: true, stateLabels: ['开启 (On)', '关闭 (Off)'], interactive: true,
  },

  // 7 Valves
  {
    id: 'tb-horizontal-ball-valve', category: 'valve', valveVariant: 'ball-h',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['打开', '关闭'], interactive: true,
  },
  {
    id: 'tb-vertical-ball-valve', category: 'valve', valveVariant: 'ball-v',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['打开', '关闭'], interactive: true,
  },
  {
    id: 'tb-horizontal-wheel-valve', category: 'valve', valveVariant: 'wheel-h',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['打开', '关闭'], interactive: true,
  },
  {
    id: 'tb-vertical-wheel-valve', category: 'valve', valveVariant: 'wheel-v',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['打开', '关闭'], interactive: true,
  },
  {
    id: 'tb-horizontal-valve-hp', category: 'valve', valveVariant: 'hp',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: true, hasAlarmBadges: true, hasStateSwitch: true, stateLabels: ['打开', '关闭'], interactive: true,
  },
  {
    id: 'tb-vertical-valve-hp', category: 'valve', valveVariant: 'hp',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: true, hasAlarmBadges: true, hasStateSwitch: true, stateLabels: ['打开', '关闭'], interactive: true,
  },
  {
    id: 'tb-waterstop', category: 'valve', valveVariant: 'waterstop',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['打开', '关闭'], interactive: true,
  },

  // 6 Pumps
  {
    id: 'tb-centrifugal-pump', category: 'pump', pumpVariant: 'centrifugal',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['运行', '停止'], interactive: true,
  },
  {
    id: 'tb-pump-hp', category: 'pump', pumpVariant: 'hp',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: true, hasAlarmBadges: true, hasStateSwitch: true, stateLabels: ['运行', '停止'], interactive: true,
  },
  ...['tb-left-motor-pump', 'tb-right-motor-pump', 'tb-small-left-motor-pump', 'tb-small-right-motor-pump'].map((id): TbSymbolMeta => ({
    id, category: 'pump', pumpVariant: 'motor',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['运行', '停止'], interactive: true,
  })),

  // 5 Filters
  {
    id: 'tb-filter-hp', category: 'filter',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: true, hasAlarmBadges: true, hasStateSwitch: true, stateLabels: ['运行', '停止'], interactive: true,
  },
  ...['tb-long-bottom-filter', 'tb-long-top-filter', 'tb-short-bottom-filter', 'tb-short-top-filter'].map((id): TbSymbolMeta => ({
    id, category: 'filter',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hpStyle: false, hasStateSwitch: true, stateLabels: ['正常', '停用'], interactive: true,
  })),

  // 1 Sensor
  {
    id: 'tb-leak-sensor', category: 'sensor',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['泄漏告警', '正常'], interactive: true,
  },

  // 6 Drain Pipes
  ...['tb-left-drain-pipe', 'tb-right-drain-pipe', 'tb-left-elbow-drain-pipe',
    'tb-right-elbow-drain-pipe', 'tb-short-left-drain-pipe', 'tb-short-right-drain-pipe'].map((id): TbSymbolMeta => ({
    id, category: 'drain-pipe',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['通流', '关闭'], interactive: true,
  })),

  // 13 HP Connectors
  ...['tb-horizontal-connector-hp', 'tb-long-horizontal-connector-hp', 'tb-vertical-connector-hp', 'tb-long-vertical-connector-hp',
    'tb-bottom-right-elbow-connector-hp', 'tb-left-bottom-elbow-connector-hp', 'tb-left-top-elbow-connector-hp', 'tb-top-right-elbow-connector-hp',
    'tb-bottom-tee-connector-hp', 'tb-left-tee-connector-hp', 'tb-right-tee-connector-hp', 'tb-top-tee-connector-hp',
    'tb-cross-connector-hp'].map((id): TbSymbolMeta => ({
    id, category: 'connector',
    hasValueText: false, hasUnitText: false, hasLevel: false, hasFluid: false,
    hasStateSwitch: true, stateLabels: ['通流', '断开'], interactive: true,
  })),
]

const metaById = new Map(metas.map(m => [m.id, m]))

/** Look up dynamic metadata for a ThingsBoard SCADA symbol by element type or symbol ID. */
export function tbSymbolMeta(type?: string): TbSymbolMeta | undefined {
  if (!type) return undefined
  const id = type.startsWith('svg-ext-open-') ? type.slice('svg-ext-open-'.length) : type
  return metaById.get(id)
}

function setTextNode(textEl: Element | null, text: string) {
  if (!textEl) return
  const target = textEl.querySelector('tspan') ?? textEl
  target.textContent = text
}

function formatNum(raw: unknown, digits: unknown): string {
  if (raw === undefined || raw === null) return '—'
  let text = typeof raw === 'boolean' ? String(Number(raw)) : String(raw)
  const num = typeof raw === 'boolean' ? Number(raw) : Number(text)
  const decimals = Number(digits)
  if (digits != null && digits !== '' && text.trim() && Number.isFinite(num) &&
      Number.isInteger(decimals) && decimals >= 0 && decimals <= 20) {
    text = num.toFixed(decimals)
  }
  return text
}

const ON_TOKENS = new Set([
  '1', 'true', 'on', 'open', 'opened', 'run', 'running', 'start',
  'active', 'enable', 'enabled', '开', '开启', '打开', '运行', 'alarm', 'leak',
])
const OFF_TOKENS = new Set([
  '0', 'false', 'off', 'close', 'closed', 'stop', 'stopped',
  'inactive', 'disable', 'disabled', '关', '关闭', '停止', 'normal', 'ok',
])

function parseBoolState(raw: unknown): boolean | null {
  if (raw === undefined || raw === null || raw === '') return null
  if (typeof raw === 'boolean') return raw
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw !== 0 : null
  const token = String(raw).trim().toLowerCase()
  if (!token) return null
  if (ON_TOKENS.has(token)) return true
  if (OFF_TOKENS.has(token)) return false
  const num = Number(token)
  return Number.isFinite(num) ? num !== 0 : null
}

function resolveAlarmLevel(alarm: unknown): 'none' | 'warning' | 'critical' {
  if (alarm === undefined || alarm === null || alarm === '' || alarm === false || alarm === 0) return 'none'
  if (alarm === true || alarm === 1) return 'critical'
  const token = String(alarm).trim().toLowerCase()
  if (!token || token === '0' || token === 'false' || token === 'none' || token === 'ok' || token === 'normal') return 'none'
  if (token === '2' || token === 'warning' || token === 'warn' || token === 'minor' || token === 'yellow' || token === 'amber') {
    return 'warning'
  }
  if (token === '1' || token === 'true' || token === 'critical' || token === 'error' || token === 'alarm' || token === 'red') {
    return 'critical'
  }
  const num = Number(token)
  return Number.isFinite(num) && num !== 0 ? 'critical' : 'none'
}

function resolveSandFilterMode(raw: unknown): string | null {
  if (raw === undefined || raw === null || raw === '') return null
  const token = String(raw).trim().toLowerCase()
  if (!token) return null
  for (const mode of SAND_FILTER_MODES) {
    if (mode.value.toLowerCase() === token || mode.aliases?.some(a => a.toLowerCase() === token)) {
      return mode.value
    }
  }
  return null
}

function createAlarmBadgeController(el: SVGElement) {
  const groups = Array.from(el.querySelectorAll('g'))
  const criticalEl = groups.find(g => (g.getAttribute('fill') ?? '').trim().toLowerCase() === '#d12730') ?? null
  const warningEl = groups.find(g => (g.getAttribute('fill') ?? '').trim().toLowerCase() === '#faa405') ?? null
  const origCriticalDisplay = criticalEl?.style.display ?? ''
  const origWarningDisplay = warningEl?.style.display ?? ''

  function update(alarm: unknown) {
    const level = resolveAlarmLevel(alarm)
    if (criticalEl) criticalEl.style.display = level === 'critical' ? '' : 'none'
    if (warningEl) warningEl.style.display = level === 'warning' ? '' : 'none'
  }

  function restoreDom() {
    if (criticalEl) criticalEl.style.display = origCriticalDisplay
    if (warningEl) warningEl.style.display = origWarningDisplay
  }

  return { update, restoreDom }
}

function createImpellerSpinner(target: SVGElement | null, cx: number, cy: number) {
  const origBox = target?.style.transformBox ?? ''
  const origOrigin = target?.style.transformOrigin ?? ''
  let active: { signature: string; animation: Animation } | null = null

  function update(running: boolean, speedMs = 1200) {
    if (!target) return
    const ms = Math.max(200, speedMs || 1200)
    if (running) {
      target.style.transformBox = 'view-box'
      target.style.transformOrigin = `${cx}px ${cy}px`
      const sig = String(ms)
      if (active?.signature !== sig) {
        active?.animation.cancel()
        const animation = target.animate(
          [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
          { duration: ms, iterations: Infinity },
        )
        active = { signature: sig, animation }
      }
    } else if (active) {
      active.animation.cancel()
      active = null
    }
  }

  function restoreDom() {
    if (!target) return
    target.style.transformBox = origBox
    target.style.transformOrigin = origOrigin
  }

  function dispose() {
    active?.animation.cancel()
    active = null
    restoreDom()
  }

  return { update, restoreDom, dispose }
}

const REF_CYCLE_PX = 40

interface PatternInfo {
  patternWidth: number
  patternScale: number
  innerRect: SVGElement
}

function resolvePatternInfo(el: SVGElement, fill: string | null): PatternInfo | null {
  if (!fill) return null
  const match = fill.trim().match(/^url\(#([^)]+)\)$/)
  if (!match) return null
  const pattern = el.querySelector('#' + CSS.escape(match[1]))
  if (!pattern || pattern.localName !== 'pattern') return null
  const rect = pattern.querySelector('rect')
  if (!(rect instanceof SVGElement)) return null
  const patternWidth = Number(pattern.getAttribute('width')) || 172
  const patTr = pattern.getAttribute('patternTransform') ?? ''
  const scaleMatch = patTr.match(/scale\(\s*([+-]?\d*\.?\d+)/i)
  const patternScale = scaleMatch ? Math.abs(Number(scaleMatch[1])) || 1 : 1
  return { patternWidth, patternScale, innerRect: rect }
}

function measureCycleCanvasPx(el: SVGElement, host: SVGElement, patternWidth: number, patternScale: number): number {
  const root = el.ownerSVGElement
  const rootCtm = root?.getScreenCTM()
  const hostCtm = host instanceof SVGGraphicsElement ? host.getScreenCTM() : null
  if (rootCtm && hostCtm) {
    try {
      const localToCanvas = rootCtm.inverse().multiply(hostCtm)
      const len = Math.hypot(localToCanvas.a * patternWidth, localToCanvas.b * patternWidth) * patternScale
      if (Number.isFinite(len) && len > 0.5) return len
    } catch { /* fallback to reference length */ }
  }
  return REF_CYCLE_PX
}

function clampRatio(num: number, min: number, max: number): number {
  if (!Number.isFinite(num) || min === max) return 0
  return Math.max(0, Math.min(1, (num - min) / (max - min)))
}

function resolveBounds(ctx: TbUpdateContext, meta: TbSymbolMeta) {
  const min = ctx.min !== undefined && Number.isFinite(ctx.min) ? ctx.min : (meta.defaultMin ?? 0)
  const max = ctx.max !== undefined && Number.isFinite(ctx.max) ? ctx.max : (meta.defaultMax ?? 100)
  return { min, max }
}

function createFluidController(el: SVGElement) {
  const nodes = Array.from(el.querySelectorAll('rect, path')).filter(
    (n): n is SVGElement => n instanceof SVGElement && !n.closest('defs'),
  )
  const wrapper = el.firstElementChild
  const resolveVisTarget = (node: SVGElement): SVGElement => {
    const parent = node.parentElement
    if (parent instanceof SVGElement && parent !== el && parent !== wrapper &&
        parent.style.display === 'none' && node.style.display !== 'none') {
      return parent
    }
    return node
  }

  const solidNodes: {
    node: SVGElement
    visTarget: SVGElement
    origDisplay: string
    origFill: string
    origFillStyle: string
  }[] = []
  const patternLayers: {
    host: SVGElement
    visTarget: SVGElement
    origDisplay: string
    patternWidth: number
    patternScale: number
    innerRect: SVGElement
  }[] = []

  for (const node of nodes) {
    const fillAttr = (node.getAttribute('fill') ?? '').trim()
    if (fillAttr.toLowerCase() === '#1ec1f4') {
      const visTarget = resolveVisTarget(node)
      solidNodes.push({
        node,
        visTarget,
        origDisplay: visTarget.style.display ?? '',
        origFill: node.style.getPropertyValue('fill') || fillAttr || '#1ec1f4',
        origFillStyle: node.style.getPropertyValue('fill') ?? '',
      })
      continue
    }
    const info = resolvePatternInfo(el, fillAttr)
    if (info) {
      const visTarget = resolveVisTarget(node)
      patternLayers.push({
        host: node,
        visTarget,
        origDisplay: visTarget.style.display ?? '',
        patternWidth: info.patternWidth,
        patternScale: info.patternScale,
        innerRect: info.innerRect,
      })
    }
  }

  const activeAnims = new Map<SVGElement, { signature: string; animation: Animation }>()

  function updateFluid(ctx: TbUpdateContext) {
    const num = Number(ctx.raw)
    const motion = ctx.flowMotion || ''
    let direction = 0
    if (motion === 'clockwise') direction = 1
    else if (motion === 'anticlockwise') direction = -1
    else if (motion === 'stop' || motion === 'hidecontent') direction = 0
    else if (ctx.raw !== undefined && ctx.raw !== null && ctx.raw !== '' && Number.isFinite(num)) {
      direction = num > 0 ? 1 : num < 0 ? -1 : 0
    }

    let showFluid = false
    if (motion === 'hidecontent') {
      showFluid = false
    } else if (motion === 'clockwise' || motion === 'anticlockwise') {
      showFluid = true
    } else if (motion === 'stop') {
      showFluid = ctx.raw !== undefined && ctx.raw !== null && ctx.raw !== '' && Number.isFinite(num) && num !== 0
    } else {
      showFluid = ctx.raw !== undefined && ctx.raw !== null && ctx.raw !== '' && Number.isFinite(num) && Math.abs(num) > 0
    }

    // Update display before measuring getScreenCTM so hidden hosts become measurable.
    for (const solid of solidNodes) {
      solid.visTarget.style.display = showFluid ? '' : 'none'
      solid.node.style.fill = ctx.color || solid.origFill
    }
    for (const layer of patternLayers) {
      layer.visTarget.style.display = showFluid ? '' : 'none'
    }

    const baseSpeed = Math.max(100, ctx.flowSpeed || 1200)
    for (const layer of patternLayers) {
      if (direction !== 0 && showFluid) {
        const cyclePx = measureCycleCanvasPx(el, layer.host, layer.patternWidth, layer.patternScale)
        const durationMs = Math.max(100, Math.round((cyclePx / REF_CYCLE_PX) * baseSpeed))
        const signature = `${direction}:${durationMs}:${layer.patternWidth}`
        const current = activeAnims.get(layer.innerRect)
        if (current?.signature !== signature) {
          current?.animation.cancel()
          const animation = layer.innerRect.animate(
            [{ transform: 'translateX(0px)' }, { transform: `translateX(${direction * layer.patternWidth}px)` }],
            { duration: durationMs, iterations: Infinity },
          )
          activeAnims.set(layer.innerRect, { signature, animation })
        }
      } else {
        const current = activeAnims.get(layer.innerRect)
        if (current) {
          current.animation.cancel()
          activeAnims.delete(layer.innerRect)
        }
      }
    }
  }

  function restoreFluidDom() {
    for (const solid of solidNodes) {
      solid.visTarget.style.display = solid.origDisplay
      solid.node.style.fill = solid.origFillStyle
    }
    for (const layer of patternLayers) {
      layer.visTarget.style.display = layer.origDisplay
    }
  }

  function disposeFluid() {
    for (const entry of activeAnims.values()) entry.animation.cancel()
    activeAnims.clear()
    restoreFluidDom()
  }

  return { updateFluid, restoreFluidDom, disposeFluid }
}

/** Create a runtime DOM driver for a ThingsBoard SCADA symbol instance. */
export function createTbDriver(el: SVGElement, type?: string): TbDriver | null {
  const meta = tbSymbolMeta(type ?? el.getAttribute('type') ?? undefined)
  if (!meta) return null

  const alarmCtrl = meta.hasAlarmBadges ? createAlarmBadgeController(el) : null

  if (meta.category === 'flow-meter' || meta.category === 'pipe') {
    const texts = meta.category === 'flow-meter' ? Array.from(el.querySelectorAll('text')) : []
    const valueEl = texts[0] ?? null
    const unitEl = texts[1] ?? null
    const origValueText = valueEl?.textContent ?? ''
    const origUnit = unitEl?.textContent ?? ''
    const { updateFluid, restoreFluidDom, disposeFluid } = createFluidController(el)

    const restoreDom = () => {
      if (meta.category === 'flow-meter') {
        if (valueEl) setTextNode(valueEl, origValueText)
        if (unitEl) setTextNode(unitEl, origUnit)
      }
      restoreFluidDom()
    }

    return {
      meta,
      update(ctx) {
        if (meta.category === 'flow-meter') {
          if (ctx.raw !== undefined && ctx.raw !== null && ctx.raw !== '') {
            setTextNode(valueEl, formatNum(ctx.raw, ctx.digits))
          } else if (valueEl) {
            setTextNode(valueEl, origValueText)
          }
          if (unitEl) {
            setTextNode(unitEl, ctx.unit != null && ctx.unit !== '' ? ctx.unit : origUnit)
          }
        }
        updateFluid(ctx)
      },
      restoreDom,
      dispose() {
        disposeFluid()
        restoreDom()
      },
    }
  }

  if (meta.category === 'tank') {
    const levelRects = Array.from(el.querySelectorAll('rect')).filter(
      r => (r.getAttribute('transform') ?? '').replace(/\s+/g, '') === 'scale(1,-1)',
    )
    const solidRect = levelRects.find(r => !(r.getAttribute('fill') ?? '').startsWith('url(')) ?? null
    const origSolidFill = solidRect?.style.getPropertyValue('fill') || solidRect?.getAttribute('fill') || '#1ec1f4'
    const origSolidFillStyle = solidRect?.style.getPropertyValue('fill') ?? ''
    const origHeights = levelRects.map(r => r.getAttribute('height') ?? '')
    const valueEl = meta.hasValueText ? el.querySelector('text') : null
    const origValueText = valueEl?.textContent ?? ''

    const restoreDom = () => {
      if (solidRect) solidRect.style.fill = origSolidFillStyle
      levelRects.forEach((rect, idx) => rect.setAttribute('height', origHeights[idx]))
      if (valueEl) setTextNode(valueEl, origValueText)
      alarmCtrl?.restoreDom()
    }

    return {
      meta,
      update(ctx) {
        alarmCtrl?.update(ctx.alarm)
        if (solidRect) {
          solidRect.style.fill = ctx.color || origSolidFill
        }
        if (ctx.raw === undefined || ctx.raw === null || ctx.raw === '') {
          levelRects.forEach((rect, idx) => rect.setAttribute('height', origHeights[idx]))
          if (valueEl) setTextNode(valueEl, origValueText)
          return
        }
        const num = Number(ctx.raw)
        const { min, max } = resolveBounds(ctx, meta)
        const ratio = clampRatio(num, min, max)
        const { rectBottom, tick0, tick100 } = meta.tank!
        const h = ratio <= 0 ? 0 : Math.max(0, Math.round((rectBottom - (tick0 - ratio * (tick0 - tick100))) * 100) / 100)
        for (const rect of levelRects) {
          rect.setAttribute('height', String(h))
        }
        if (valueEl) {
          const numText = formatNum(ctx.raw, ctx.digits)
          const unitStr = ctx.unit != null && ctx.unit !== '' ? ctx.unit : (min === 0 && max === 100 ? '%' : '')
          setTextNode(valueEl, unitStr ? `${numText} ${unitStr}` : numText)
        }
      },
      restoreDom,
      dispose: restoreDom,
    }
  }

  if (meta.category === 'scale') {
    const wrapper = el.firstElementChild ?? el
    const movingGroups = Array.from(wrapper.children).filter(
      c => c.localName === 'g' &&
        (c.getAttribute('transform') ?? '').startsWith('translate(') &&
        !/display\s*:\s*none/i.test(c.getAttribute('style') ?? ''),
    )
    const valueGroup = movingGroups.find(g => g.querySelector('text')) ?? null
    const pointerGroup = movingGroups.find(g => !g.querySelector('text') && g.querySelector('path')) ?? null
    const valueEl = valueGroup?.querySelector('text') ?? null
    const pointerPath = pointerGroup?.querySelector('path') ?? null
    const origPointerFill = pointerPath?.style.getPropertyValue('fill') || pointerPath?.getAttribute('fill') || '#666'
    const origPointerFillStyle = pointerPath?.style.getPropertyValue('fill') ?? ''
    const origPointerTr = pointerGroup?.getAttribute('transform') ?? ''
    const origValueTr = valueGroup?.getAttribute('transform') ?? ''
    const origValueText = valueEl?.textContent ?? ''
    const topTexts = Array.from(wrapper.children).filter(c => c.localName === 'text')
    const titleEl = topTexts[0] ?? null
    const unitEl = topTexts[1] ?? null
    const origTitle = titleEl?.textContent ?? ''
    const origUnit = unitEl?.textContent ?? ''
    const boundsGroup = Array.from(wrapper.children).find(
      (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' && c.querySelectorAll('text').length >= 2,
    ) ?? null
    const boundTexts = boundsGroup ? Array.from(boundsGroup.querySelectorAll('text')) : []
    const origBoundsDisplay = boundsGroup?.style.display ?? ''
    const origBound0 = boundTexts[0]?.textContent ?? ''
    const origBound1 = boundTexts[1]?.textContent ?? ''

    const restoreDom = () => {
      if (pointerPath) pointerPath.style.fill = origPointerFillStyle
      if (pointerGroup) pointerGroup.setAttribute('transform', origPointerTr)
      if (valueGroup) valueGroup.setAttribute('transform', origValueTr)
      if (valueEl) setTextNode(valueEl, origValueText)
      if (titleEl) setTextNode(titleEl, origTitle)
      if (unitEl) setTextNode(unitEl, origUnit)
      if (boundsGroup) boundsGroup.style.display = origBoundsDisplay
      if (boundTexts[0]) setTextNode(boundTexts[0], origBound0)
      if (boundTexts[1]) setTextNode(boundTexts[1], origBound1)
    }

    return {
      meta,
      update(ctx) {
        if (pointerPath) {
          pointerPath.style.fill = ctx.color || origPointerFill
        }
        if (titleEl) {
          setTextNode(titleEl, ctx.title ? ctx.title : origTitle)
        }
        if (unitEl) {
          setTextNode(unitEl, ctx.unit != null && ctx.unit !== '' ? ctx.unit : origUnit)
        }
        const hasValue = ctx.raw !== undefined && ctx.raw !== null && ctx.raw !== ''
        const hasBounds = ctx.min !== undefined || ctx.max !== undefined
        const { min, max } = resolveBounds(ctx, meta)
        if (boundsGroup) {
          if (hasValue || hasBounds) {
            boundsGroup.style.display = ''
            if (meta.scale!.axis === 'y') {
              if (boundTexts[0]) setTextNode(boundTexts[0], String(max))
              if (boundTexts[1]) setTextNode(boundTexts[1], String(min))
            } else {
              if (boundTexts[0]) setTextNode(boundTexts[0], String(min))
              if (boundTexts[1]) setTextNode(boundTexts[1], String(max))
            }
          } else {
            boundsGroup.style.display = origBoundsDisplay
            if (boundTexts[0]) setTextNode(boundTexts[0], origBound0)
            if (boundTexts[1]) setTextNode(boundTexts[1], origBound1)
          }
        }
        if (!hasValue) {
          if (pointerGroup) pointerGroup.setAttribute('transform', origPointerTr)
          if (valueGroup) valueGroup.setAttribute('transform', origValueTr)
          if (valueEl) setTextNode(valueEl, origValueText)
          return
        }
        const num = Number(ctx.raw)
        const ratio = clampRatio(num, min, max)
        const offset = Math.round(ratio * meta.scale!.span * 100) / 100
        const tr = meta.scale!.axis === 'x' ? `translate(${offset})` : `translate(0,${-offset})`
        if (pointerGroup) pointerGroup.setAttribute('transform', tr)
        if (valueGroup) valueGroup.setAttribute('transform', tr)
        setTextNode(valueEl, formatNum(ctx.raw, ctx.digits))
      },
      restoreDom,
      dispose: restoreDom,
    }
  }

  if (meta.category === 'heat-pump') {
    const wrapper = el.firstElementChild ?? el
    const valueEl = el.querySelector('text')
    const origValueText = valueEl?.textContent ?? ''
    const fallbackNum = Number.parseFloat(origValueText)
    const baseNum = Number.isFinite(fallbackNum) ? fallbackNum : 27

    let upBtn: SVGElement | null = null
    let downBtn: SVGElement | null = null
    let powerBtn: SVGElement | null = null
    let bodyGroup: SVGElement | null = null
    let origBodyFill = ''
    let fanEl: SVGElement | null = null
    let origFanFill = ''
    let powerPath: SVGElement | null = null
    let origPowerFill = ''
    let spinner: ReturnType<typeof createImpellerSpinner>

    if (meta.hpStyle) {
      const btnGroups = Array.from(wrapper.children).filter(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' &&
          !c.getAttribute('fill') &&
          !/display\s*:\s*none/i.test(c.getAttribute('style') ?? '') &&
          c.querySelectorAll('path').length === 3,
      )
      upBtn = btnGroups[0] ?? null
      downBtn = btnGroups[1] ?? null
      bodyGroup = Array.from(wrapper.children).find(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' &&
          (c.getAttribute('fill') ?? '').trim().toLowerCase() === '#fff',
      ) ?? null
      origBodyFill = bodyGroup?.style.getPropertyValue('fill') ?? ''
      fanEl = el.querySelector<SVGElement>('g[clip-path]')
      spinner = createImpellerSpinner(fanEl, 542, 284)
    } else {
      const btnGroups = Array.from(wrapper.children).filter(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' &&
          !!c.querySelector('path[fill="#647484" i]'),
      )
      upBtn = btnGroups[0] ?? null
      downBtn = btnGroups[1] ?? null
      fanEl = el.querySelector<SVGElement>('g[fill="#1c943e" i]')
      origFanFill = fanEl?.style.getPropertyValue('fill') ?? ''
      powerPath = el.querySelector<SVGElement>('path[fill="#1c943e" i]')
      origPowerFill = powerPath?.style.getPropertyValue('fill') ?? ''
      powerBtn = powerPath?.parentElement instanceof SVGElement ? powerPath.parentElement : null
      spinner = createImpellerSpinner(fanEl, 180, 180.2)
    }

    const restoreDom = () => {
      if (valueEl) setTextNode(valueEl, origValueText)
      if (bodyGroup) bodyGroup.style.fill = origBodyFill
      if (fanEl) fanEl.style.fill = origFanFill
      if (powerPath) powerPath.style.fill = origPowerFill
      alarmCtrl?.restoreDom()
      spinner.restoreDom()
    }
    const targets: TbInteractiveTarget[] = []
    if (upBtn) {
      targets.push({
        el: upBtn,
        label: '升温 (+1)',
        actionName: 'tb-step-up',
        channel: 'value',
        resolveNext: cur => {
          const n = Number(cur)
          return (Number.isFinite(n) && cur !== '' && cur !== undefined && cur !== null ? n : baseNum) + 1
        },
      })
    }
    if (downBtn) {
      targets.push({
        el: downBtn,
        label: '降温 (-1)',
        actionName: 'tb-step-down',
        channel: 'value',
        resolveNext: cur => {
          const n = Number(cur)
          return (Number.isFinite(n) && cur !== '' && cur !== undefined && cur !== null ? n : baseNum) - 1
        },
      })
    }
    if (powerBtn) {
      targets.push({
        el: powerBtn,
        label: '切换电源开关',
        actionName: 'tb-power',
        channel: 'power',
        resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
      })
    }

    return {
      meta,
      update(ctx) {
        alarmCtrl?.update(ctx.alarm)
        if (ctx.raw === undefined || ctx.raw === null || ctx.raw === '') {
          if (valueEl) setTextNode(valueEl, origValueText)
        } else {
          const numText = formatNum(ctx.raw, ctx.digits)
          setTextNode(valueEl, ctx.unit != null && ctx.unit !== '' ? `${numText} ${ctx.unit}` : numText)
        }

        const powerState = parseBoolState(ctx.power)
        if (meta.hpStyle) {
          if (bodyGroup) {
            if (powerState === null && !ctx.rangeColor) bodyGroup.style.fill = origBodyFill
            else bodyGroup.style.fill = ctx.rangeColor || (powerState === false ? '#999999' : '#ffffff')
          }
        } else {
          const alarmLevel = resolveAlarmLevel(ctx.alarm)
          let color: string | null = null
          if (alarmLevel === 'critical') color = ctx.alarmColor || '#d12730'
          else if (alarmLevel === 'warning') color = '#faa405'
          else if (ctx.rangeColor) color = ctx.rangeColor
          else if (powerState === false) color = '#9baabd'
          else if (powerState === true) color = '#1c943e'

          if (fanEl) fanEl.style.fill = color ?? origFanFill
          if (powerPath) powerPath.style.fill = color ?? origPowerFill
        }
        spinner.update(powerState === true && ctx.flowMotion !== 'stop', ctx.flowSpeed)
      },
      restoreDom,
      dispose() {
        spinner.dispose()
        restoreDom()
      },
      getInteractiveTargets: () => targets,
    }
  }

  if (meta.category === 'analog-meter') {
    const titleEl = el.querySelector('text')
    const origTitle = titleEl?.textContent ?? ''
    const overlayGroup = Array.from(el.querySelectorAll('g')).find(
      g => /display\s*:\s*none/i.test(g.getAttribute('style') ?? ''),
    ) ?? null
    const origOverlayDisplay = overlayGroup?.style.display ?? ''
    const needleGroup = Array.from(el.querySelectorAll('g')).find(
      g => /^rotate\(/.test(g.getAttribute('transform') ?? ''),
    ) ?? null
    const needlePath = needleGroup?.querySelector('path') ?? null
    const origNeedleFill = needlePath?.style.getPropertyValue('fill') || needlePath?.getAttribute('fill') || '#f46005'
    const origNeedleFillStyle = needlePath?.style.getPropertyValue('fill') ?? ''
    const origNeedleTr = needleGroup?.getAttribute('transform') ?? ''

    const restoreDom = () => {
      if (titleEl) setTextNode(titleEl, origTitle)
      if (overlayGroup) overlayGroup.style.display = origOverlayDisplay
      if (needlePath) needlePath.style.fill = origNeedleFillStyle
      if (needleGroup) needleGroup.setAttribute('transform', origNeedleTr)
    }

    return {
      meta,
      update(ctx) {
        if (titleEl) setTextNode(titleEl, ctx.title ? ctx.title : origTitle)
        const alarmLevel = resolveAlarmLevel(ctx.alarm)
        if (overlayGroup) {
          overlayGroup.style.display = alarmLevel !== 'none' ? '' : origOverlayDisplay
        }
        if (needlePath) {
          const alarmTint = alarmLevel === 'critical'
            ? (ctx.alarmColor || '#d12730')
            : alarmLevel === 'warning'
              ? '#faa405'
              : null
          needlePath.style.fill = alarmTint || ctx.color || origNeedleFill
        }
        if (ctx.raw === undefined || ctx.raw === null || ctx.raw === '') {
          if (needleGroup) needleGroup.setAttribute('transform', origNeedleTr)
          return
        }
        if (!needleGroup) return
        const num = Number(ctx.raw)
        const { min, max } = resolveBounds(ctx, meta)
        const ratio = clampRatio(num, min, max)
        const { cx, cy, minAngle, maxAngle } = meta.needle!
        const angle = Math.round((minAngle + ratio * (maxAngle - minAngle)) * 100) / 100
        needleGroup.setAttribute('transform', `rotate(${angle},${cx},${cy})`)
      },
      restoreDom,
      dispose: restoreDom,
    }
  }

  if (meta.category === 'sand-filter') {
    const modeNames = new Set(SAND_FILTER_MODES.map(m => m.value.toLowerCase()))
    const btnPanel = Array.from(el.querySelectorAll('g')).find(g => {
      const kids = Array.from(g.children).filter(c => c.localName === 'g')
      return kids.length >= 6 && kids.some(k => modeNames.has((k.querySelector('text')?.textContent ?? '').trim().toLowerCase()))
    })
    const buttons = btnPanel
      ? Array.from(btnPanel.children).filter((c): c is SVGElement => c instanceof SVGElement && c.localName === 'g').map(btnEl => {
        const textEl = btnEl.querySelector('text')
        const rawMode = (textEl?.textContent ?? '').trim()
        const canonical = resolveSandFilterMode(rawMode) ?? rawMode
        const bgEl = btnEl.querySelector<SVGElement>('rect, path')
        const borderEl = btnEl.querySelector<SVGElement>('path[stroke]')
        const dotEl = btnEl.querySelector<SVGElement>('circle')
        return {
          mode: canonical,
          btnEl,
          bgEl,
          borderEl,
          dotEl,
          textEl: textEl instanceof SVGElement ? textEl : null,
          origBgFill: bgEl?.style.getPropertyValue('fill') ?? '',
          origBorderStroke: borderEl?.style.getPropertyValue('stroke') ?? '',
          origBorderOp: borderEl?.style.getPropertyValue('strokeOpacity') ?? '',
          origDotFill: dotEl?.style.getPropertyValue('fill') ?? '',
          origDotOp: dotEl?.style.getPropertyValue('fillOpacity') ?? '',
          origTextFill: textEl instanceof SVGElement ? (textEl.style.getPropertyValue('fill') ?? '') : '',
          initiallyActive: (borderEl?.getAttribute('stroke') ?? '').trim().toLowerCase() === '#198038',
        }
      })
      : []

    const restoreButtons = () => {
      for (const b of buttons) {
        if (b.bgEl) b.bgEl.style.fill = b.origBgFill
        if (b.borderEl) {
          b.borderEl.style.stroke = b.origBorderStroke
          b.borderEl.style.strokeOpacity = b.origBorderOp
        }
        if (b.dotEl) {
          b.dotEl.style.fill = b.origDotFill
          b.dotEl.style.fillOpacity = b.origDotOp
        }
        if (b.textEl) b.textEl.style.fill = b.origTextFill
      }
    }

    const restoreDom = () => {
      restoreButtons()
      alarmCtrl?.restoreDom()
    }

    const targets: TbInteractiveTarget[] = buttons.map(b => ({
      el: b.btnEl,
      label: `切换模式 ${b.mode}`,
      actionName: 'tb-mode',
      resolveNext: () => b.mode,
    }))

    return {
      meta,
      update(ctx) {
        alarmCtrl?.update(ctx.alarm)
        const alarmLevel = resolveAlarmLevel(ctx.alarm)
        const activeMode = resolveSandFilterMode(ctx.raw)

        if (!activeMode) {
          restoreButtons()
          if (!meta.hpStyle && alarmLevel !== 'none') {
            const tint = alarmLevel === 'critical' ? (ctx.alarmColor || '#d12730') : '#faa405'
            for (const b of buttons) {
              if (!b.initiallyActive) continue
              if (b.borderEl) b.borderEl.style.stroke = tint
              if (b.dotEl) b.dotEl.style.fill = tint
            }
          }
          return
        }

        if (meta.hpStyle) {
          const activeFill = ctx.rangeColor || '#999999'
          for (const b of buttons) {
            if (b.bgEl) b.bgEl.style.fill = b.mode === activeMode ? activeFill : '#ffffff'
          }
        } else {
          const activeColor = alarmLevel === 'critical'
            ? (ctx.alarmColor || '#d12730')
            : alarmLevel === 'warning'
              ? '#faa405'
              : (ctx.rangeColor || '#198038')
          for (const b of buttons) {
            const active = b.mode === activeMode
            if (b.borderEl) {
              b.borderEl.style.stroke = active ? activeColor : '#000'
              b.borderEl.style.strokeOpacity = active ? '1' : '.12'
            }
            if (b.dotEl) {
              b.dotEl.style.fill = active ? activeColor : '#000'
              b.dotEl.style.fillOpacity = active ? '1' : '.12'
            }
            if (b.textEl) {
              b.textEl.style.fill = active ? '#000000' : '#727272'
            }
          }
        }
      },
      restoreDom,
      dispose: restoreDom,
      getInteractiveTargets: () => targets,
    }
  }

  if (meta.category === 'control-panel') {
    const wrapper = el.firstElementChild ?? el
    const titleEl = Array.from(wrapper.children).find(c => c.localName === 'text') ?? null
    const origTitle = titleEl?.textContent ?? ''
    const childGroups = Array.from(wrapper.children).filter((c): c is SVGElement => c instanceof SVGElement && c.localName === 'g')
    const onGroup = childGroups.find(g => (g.querySelector('text')?.textContent ?? '').trim().toLowerCase() === 'on') ?? null
    const offGroup = childGroups.find(g => (g.querySelector('text')?.textContent ?? '').trim().toLowerCase() === 'off') ?? null
    const onRect = onGroup?.querySelector('rect') ?? null
    const offRect = offGroup?.querySelector('rect') ?? null
    const origOnFill = onRect instanceof SVGElement ? (onRect.style.getPropertyValue('fill') ?? '') : ''
    const origOffFill = offRect instanceof SVGElement ? (offRect.style.getPropertyValue('fill') ?? '') : ''

    const restoreDom = () => {
      if (titleEl) setTextNode(titleEl, origTitle)
      if (onRect instanceof SVGElement) onRect.style.fill = origOnFill
      if (offRect instanceof SVGElement) offRect.style.fill = origOffFill
    }

    const targets: TbInteractiveTarget[] = []
    if (onGroup) targets.push({ el: onGroup, label: '开启 (On)', actionName: 'tb-switch', resolveNext: () => 1 })
    if (offGroup) targets.push({ el: offGroup, label: '关闭 (Off)', actionName: 'tb-switch', resolveNext: () => 0 })

    return {
      meta,
      update(ctx) {
        if (titleEl) setTextNode(titleEl, ctx.title ? ctx.title : origTitle)
        const state = parseBoolState(ctx.raw)
        if (state === null) {
          if (onRect instanceof SVGElement) onRect.style.fill = origOnFill
          if (offRect instanceof SVGElement) offRect.style.fill = origOffFill
          return
        }
        const activeFill = ctx.rangeColor || '#999999'
        if (onRect instanceof SVGElement) onRect.style.fill = state ? activeFill : '#dedede'
        if (offRect instanceof SVGElement) offRect.style.fill = state ? '#dedede' : activeFill
      },
      restoreDom,
      dispose: restoreDom,
      getInteractiveTargets: () => targets,
    }
  }

  if (meta.category === 'valve') {
    const wrapper = el.firstElementChild ?? el
    const variant = meta.valveVariant

    if (variant === 'hp') {
      const bodyGroup = Array.from(wrapper.children).find(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' &&
          (c.getAttribute('fill') ?? '').trim().toLowerCase() === '#fff',
      ) ?? null
      const bodyPaths = bodyGroup
        ? Array.from(bodyGroup.querySelectorAll('path')).filter(
            p => (p.getAttribute('fill') ?? '').trim().toLowerCase() === '#fff',
          )
        : []
      const fillTargets: { node: SVGElement; origFill: string }[] = [
        ...(bodyGroup ? [{ node: bodyGroup, origFill: bodyGroup.style.getPropertyValue('fill') ?? '' }] : []),
        ...bodyPaths.map(node => ({ node, origFill: node.style.getPropertyValue('fill') ?? '' })),
      ]

      const restoreDom = () => {
        for (const item of fillTargets) item.node.style.fill = item.origFill
        alarmCtrl?.restoreDom()
      }

      return {
        meta,
        update(ctx) {
          alarmCtrl?.update(ctx.alarm)
          const state = parseBoolState(ctx.raw)
          if (state === null && !ctx.rangeColor) {
            for (const item of fillTargets) item.node.style.fill = item.origFill
            return
          }
          const fill = ctx.rangeColor || (state === false ? '#999999' : '#ffffff')
          for (const item of fillTargets) item.node.style.fill = fill
        },
        restoreDom,
        dispose: restoreDom,
        getInteractiveTargets: () => [{
          el, label: '切换阀门开关', actionName: 'tb-switch',
          resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
        }],
      }
    }

    const statusShapes = Array.from(el.querySelectorAll('path, circle, rect')).filter(
      (n): n is SVGElement => n instanceof SVGElement && !n.closest('defs') &&
        (n.getAttribute('fill') ?? '').trim().toLowerCase() === '#1c943e',
    ).map(node => ({ node, origFill: node.style.getPropertyValue('fill') ?? '' }))

    let mechGroup: SVGElement | null = null
    let mechCenter: [number, number, number] | null = null
    if (variant === 'ball-h' || variant === 'ball-v') {
      mechGroup = Array.from(wrapper.children).find(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' &&
          !c.getAttribute('filter') &&
          Array.from(c.querySelectorAll('path')).some(p => (p.getAttribute('fill') ?? '').trim().startsWith('url(')),
      ) ?? null
      mechCenter = [100, 100, 90]
    } else if (variant === 'wheel-h' || variant === 'wheel-v') {
      mechGroup = Array.from(wrapper.children).find(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' &&
          !c.getAttribute('filter') && c.querySelectorAll('path').length >= 4,
      ) ?? null
      mechCenter = variant === 'wheel-h' ? [200, 100, 45] : [100, 200, 45]
    }
    const origMechTr = mechGroup?.getAttribute('transform') ?? ''

    const restoreDom = () => {
      for (const s of statusShapes) s.node.style.fill = s.origFill
      if (mechGroup) {
        if (origMechTr) mechGroup.setAttribute('transform', origMechTr)
        else mechGroup.removeAttribute('transform')
      }
    }

    return {
      meta,
      update(ctx) {
        const alarmLevel = resolveAlarmLevel(ctx.alarm)
        const state = parseBoolState(ctx.raw)
        let color: string | null = null
        if (alarmLevel === 'critical') color = ctx.alarmColor || '#d12730'
        else if (alarmLevel === 'warning') color = '#faa405'
        else if (ctx.rangeColor) color = ctx.rangeColor
        else if (state === false) color = '#9baabd'
        else if (state === true) color = '#1c943e'

        for (const s of statusShapes) {
          s.node.style.fill = color ?? s.origFill
        }
        if (mechGroup && mechCenter) {
          if (state === false) {
            const [cx, cy, deg] = mechCenter
            const rot = `rotate(${deg},${cx},${cy})`
            mechGroup.setAttribute('transform', origMechTr ? `${origMechTr} ${rot}` : rot)
          } else if (origMechTr) {
            mechGroup.setAttribute('transform', origMechTr)
          } else {
            mechGroup.removeAttribute('transform')
          }
        }
      },
      restoreDom,
      dispose: restoreDom,
      getInteractiveTargets: () => [{
        el, label: '切换阀门开关', actionName: 'tb-switch',
        resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
      }],
    }
  }

  if (meta.category === 'pump') {
    const wrapper = el.firstElementChild ?? el
    const variant = meta.pumpVariant

    if (variant === 'hp') {
      const bodyGroup = Array.from(wrapper.children).find(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' &&
          (c.getAttribute('fill') ?? '').trim().toLowerCase() === '#fff',
      ) ?? null
      const origBodyFill = bodyGroup?.style.getPropertyValue('fill') ?? ''
      const impeller = el.querySelector<SVGElement>('g[clip-path]')
      const spinner = createImpellerSpinner(impeller, 186.72, 187.12)

      const restoreDom = () => {
        if (bodyGroup) bodyGroup.style.fill = origBodyFill
        alarmCtrl?.restoreDom()
        spinner.restoreDom()
      }

      return {
        meta,
        update(ctx) {
          alarmCtrl?.update(ctx.alarm)
          const state = parseBoolState(ctx.raw)
          if (bodyGroup) {
            if (state === null && !ctx.rangeColor) bodyGroup.style.fill = origBodyFill
            else bodyGroup.style.fill = ctx.rangeColor || (state === false ? '#999999' : '#ffffff')
          }
          spinner.update(state === true && ctx.flowMotion !== 'stop', ctx.flowSpeed)
        },
        restoreDom,
        dispose() {
          spinner.dispose()
          restoreDom()
        },
        getInteractiveTargets: () => [{
          el, label: '切换水泵启停', actionName: 'tb-switch',
          resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
        }],
      }
    }

    const statusPath = el.querySelector<SVGElement>('path[fill="#1c943e" i]')
    const origStatusFill = statusPath?.style.getPropertyValue('fill') ?? ''
    const impeller = variant === 'centrifugal'
      ? (Array.from(wrapper.children).find(
          (c): c is SVGElement => c instanceof SVGElement && c.localName === 'g' && c.querySelectorAll('rect').length >= 10,
        ) ?? null)
      : null
    const spinner = variant === 'centrifugal' ? createImpellerSpinner(impeller, 200, 186) : null

    const restoreDom = () => {
      if (statusPath) statusPath.style.fill = origStatusFill
      spinner?.restoreDom()
    }

    return {
      meta,
      update(ctx) {
        const alarmLevel = resolveAlarmLevel(ctx.alarm)
        const state = parseBoolState(ctx.raw)
        let color: string | null = null
        if (alarmLevel === 'critical') color = ctx.alarmColor || '#d12730'
        else if (alarmLevel === 'warning') color = '#faa405'
        else if (ctx.rangeColor) color = ctx.rangeColor
        else if (state === false) color = '#9baabd'
        else if (state === true) color = '#1c943e'

        if (statusPath) statusPath.style.fill = color ?? origStatusFill
        spinner?.update(state === true && ctx.flowMotion !== 'stop', ctx.flowSpeed)
      },
      restoreDom,
      dispose() {
        spinner?.dispose()
        restoreDom()
      },
      getInteractiveTargets: () => [{
        el, label: '切换水泵启停', actionName: 'tb-switch',
        resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
      }],
    }
  }

  if (meta.category === 'filter') {
    const wrapper = el.firstElementChild ?? el
    if (meta.hpStyle) {
      const bodyPath = Array.from(wrapper.children).find(
        (c): c is SVGElement => c instanceof SVGElement && c.localName === 'path' &&
          (c.getAttribute('fill') ?? '').trim().toLowerCase() === '#fff',
      ) ?? null
      const origFill = bodyPath?.style.getPropertyValue('fill') ?? ''
      const restoreDom = () => {
        if (bodyPath) bodyPath.style.fill = origFill
        alarmCtrl?.restoreDom()
      }
      return {
        meta,
        update(ctx) {
          alarmCtrl?.update(ctx.alarm)
          const state = parseBoolState(ctx.raw)
          if (bodyPath) {
            if (state === null && !ctx.rangeColor) bodyPath.style.fill = origFill
            else bodyPath.style.fill = ctx.rangeColor || (state === false ? '#999999' : '#ffffff')
          }
        },
        restoreDom,
        dispose: restoreDom,
        getInteractiveTargets: () => [{
          el, label: '切换过滤器状态', actionName: 'tb-switch',
          resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
        }],
      }
    }

    const housings = Array.from(el.querySelectorAll('path')).filter(
      p => !p.closest('defs') && (p.getAttribute('fill') ?? '').trim().toLowerCase() === '#fff',
    ).map(node => ({ node, origFill: node.style.getPropertyValue('fill') ?? '' }))

    const restoreDom = () => {
      for (const h of housings) h.node.style.fill = h.origFill
    }

    return {
      meta,
      update(ctx) {
        const alarmLevel = resolveAlarmLevel(ctx.alarm)
        const state = parseBoolState(ctx.raw)
        let color: string | null = null
        if (alarmLevel === 'critical') color = ctx.alarmColor || '#d12730'
        else if (alarmLevel === 'warning') color = '#faa405'
        else if (ctx.rangeColor) color = ctx.rangeColor
        else if (state === false) color = '#9baabd'
        else if (state === true) color = '#ffffff'

        for (const h of housings) h.node.style.fill = color ?? h.origFill
      },
      restoreDom,
      dispose: restoreDom,
      getInteractiveTargets: () => [{
        el, label: '切换过滤器状态', actionName: 'tb-switch',
        resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
      }],
    }
  }

  if (meta.category === 'drain-pipe') {
    const waterShapes = Array.from(el.querySelectorAll('path, rect')).filter(
      (n): n is SVGElement => n instanceof SVGElement && !n.closest('defs') &&
        (n.getAttribute('fill') ?? '').trim().toLowerCase() === '#518da0',
    ).map(node => ({ node, origFill: node.style.getPropertyValue('fill') ?? '' }))
    const overlayGroup = Array.from(el.querySelectorAll('g')).find(
      g => /display\s*:\s*none/i.test(g.getAttribute('style') ?? ''),
    ) ?? null
    const origOverlayDisplay = overlayGroup?.style.display ?? ''

    const restoreDom = () => {
      for (const item of waterShapes) item.node.style.fill = item.origFill
      if (overlayGroup) overlayGroup.style.display = origOverlayDisplay
    }

    return {
      meta,
      update(ctx) {
        const alarmLevel = resolveAlarmLevel(ctx.alarm)
        const state = parseBoolState(ctx.raw)
        if (overlayGroup) {
          overlayGroup.style.display = alarmLevel !== 'none'
            ? ''
            : state === null ? origOverlayDisplay : 'none'
        }
        let color: string | null = null
        if (alarmLevel === 'critical') color = ctx.alarmColor || '#d12730'
        else if (alarmLevel === 'warning') color = '#faa405'
        else if (ctx.rangeColor) color = ctx.rangeColor
        else if (state === false) color = '#9baabd'
        else if (state === true) color = '#518da0'
        for (const item of waterShapes) item.node.style.fill = color ?? item.origFill
      },
      restoreDom,
      dispose: restoreDom,
      getInteractiveTargets: () => [{
        el, label: '切换排水管状态', actionName: 'tb-switch',
        resolveNext: cur => (parseBoolState(cur) === false ? 1 : 0),
      }],
    }
  }

  if (meta.category === 'connector') {
    const allPaths = Array.from(el.querySelectorAll('path')).filter(p => !p.closest('defs'))
    const strokePaths = allPaths
      .filter(p => (p.getAttribute('stroke') ?? '').trim().toLowerCase() === '#1a1a1a')
      .map(node => ({ node, origStroke: node.style.getPropertyValue('stroke') ?? '' }))
    const fillPaths = allPaths
      .filter(p => (p.getAttribute('fill') ?? '').trim().toLowerCase() === '#1a1a1a')
      .map(node => ({ node, origFill: node.style.getPropertyValue('fill') ?? '' }))

    const restoreDom = () => {
      for (const item of strokePaths) item.node.style.stroke = item.origStroke
      for (const item of fillPaths) item.node.style.fill = item.origFill
    }

    return {
      meta,
      update(ctx) {
        const alarmLevel = resolveAlarmLevel(ctx.alarm)
        const state = parseBoolState(ctx.raw)
        let color: string | null = null
        if (alarmLevel === 'critical') color = ctx.alarmColor || '#d12730'
        else if (alarmLevel === 'warning') color = '#faa405'
        else if (ctx.rangeColor) color = ctx.rangeColor
        else if (state === true) color = '#1ec1f4'
        else if (state === false) color = '#9baabd'

        for (const item of strokePaths) item.node.style.stroke = color ?? item.origStroke
        for (const item of fillPaths) item.node.style.fill = color ?? item.origFill
      },
      restoreDom,
      dispose: restoreDom,
      getInteractiveTargets: () => [{
        el, label: '切换连接管状态', actionName: 'tb-switch',
        resolveNext: cur => (parseBoolState(cur) ? 0 : 1),
      }],
    }
  }

  // sensor (tb-leak-sensor)
  const droplet = el.querySelector<SVGElement>('path[stroke="#1c943e" i]')
  const origStroke = droplet?.style.getPropertyValue('stroke') ?? ''
  const restoreDom = () => {
    if (droplet) droplet.style.stroke = origStroke
  }

  return {
    meta,
    update(ctx) {
      const alarmLevel = resolveAlarmLevel(ctx.alarm)
      const state = parseBoolState(ctx.raw)
      let color: string | null = null
      if (alarmLevel === 'critical' || state === true) color = ctx.alarmColor || '#d12730'
      else if (alarmLevel === 'warning') color = '#faa405'
      else if (ctx.rangeColor) color = ctx.rangeColor
      else if (state === false) color = '#1c943e'
      if (droplet) droplet.style.stroke = color ?? origStroke
    },
    restoreDom,
    dispose: restoreDom,
    getInteractiveTargets: () => [{
      el, label: '切换传感器状态', actionName: 'tb-switch',
      resolveNext: cur => (parseBoolState(cur) ? 0 : 1),
    }],
  }
}
