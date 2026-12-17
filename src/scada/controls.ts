import { VALUE_TYPE, type Gauge, type ValueTransform } from './project'

export const symbols = {
  lamp: '指示灯', bar: '进度条', button: '按钮', pump: '水泵', valve: '阀门',
} as const
export type SymbolKind = keyof typeof symbols
export const labels: Record<string, string> = {
  route: '折线管道', pipe: '管道', progress: '进度表', semaphore: '信号灯', line: '直线',
  rect: '矩形', circle: '圆形', ellipse: '椭圆', text: '文本', value: '实时数值', symbol: '工业图形',
  group: '组合',
  ...symbols,
}
export interface Control {
  rules?: Gauge['property']
  name?: string
  fixed?: string
  alarmFixed?: string
  powerFixed?: string
  powerField?: string
  powerSourceId?: string
  sourceId?: string
  transform?: ValueTransform
  powerTransform?: ValueTransform
  title?: string
  field?: string
  tag?: string
  threshold?: number
  min?: number
  max?: number
  action?: 'none' | 'message' | 'navigate' | 'toggle'
  message?: string
  target?: string
  destination?: string
}

const prefix = 'svg-ext-studio-'
export const nativeTypes = { pipe: 'svg-ext-pipe', progress: 'svg-ext-gauge_progress', semaphore: 'svg-ext-gauge_semaphore', value: VALUE_TYPE }
export function nativeKind(type?: string) {
  if (/^svg-ext-((shapes|ape|proceng|open)(-|$)|motor$|valve$)/.test(type ?? '')) return 'symbol'
  return Object.entries(nativeTypes).find(([, value]) => value === type)?.[0]
}
export function controlKind(element: Element) {
  const type = element.getAttribute('type') ?? ''
  if (type === 'svg-ext-group') return 'group'
  const kind = nativeKind(type)
  if (kind) return kind
  if (type.startsWith(prefix) && Object.hasOwn(symbols, type.slice(prefix.length))) return type.slice(prefix.length)
  return element.localName
}
export function canConfigure(element: Element) {
  const kind = controlKind(element)
  return kind === 'symbol' || Object.hasOwn(labels, kind)
}
export function validColor(value?: string) {
  return value && /^#[0-9a-f]{6}$/i.test(value) ? value : undefined
}
export function defaultColor(kind: string) {
  if (['pump', 'valve', 'lamp'].includes(kind)) return '#16a37c'
  if (['button', 'bar'].includes(kind)) return '#2459ca'
  if (['text', 'value'].includes(kind)) return '#172a46'
  return '#dce8ff'
}

// Plain SVG groups remain visible in other SVG readers. No embedded script or HTML.
export function symbolParts(kind: SymbolKind) {
  const color = defaultColor(kind)
  const outline = { stroke: '#254465', 'stroke-width': 2, 'stroke-linejoin': 'round' }
  const parts: {element: string; attr: Record<string, string | number>; text?: string}[] = []
  function part(element: string, attr: Record<string, string | number>, text?: string) {
    parts.push({ element, attr, text })
  }
  if (kind === 'lamp') {
    part('circle', { cx: 18, cy: 18, r: 17, fill: '#eef3f8', ...outline })
    part('circle', { cx: 18, cy: 18, r: 12, fill: color })
  } else if (kind === 'bar') {
    part('rect', { width: 180, height: 20, rx: 4, fill: '#dde5ee' })
    part('rect', { width: 108, height: 20, rx: 4, fill: color })
  } else if (kind === 'button') {
    part('rect', { width: 120, height: 40, rx: 6, fill: color })
    part('text', { x: 60, y: 26, 'text-anchor': 'middle', 'font-size': 16, fill: '#ffffff' }, '查看详情')
  } else if (kind === 'pump') {
    part('path', { d: 'M10 64 L22 44 H42 L54 64 Z', fill: '#c7d5e5', ...outline })
    part('path', { d: 'M31 5 H70 V19 H56 A27 27 0 1 1 31 5 Z', fill: color, ...outline })
    part('path', { d: 'M22 18 L46 32 L22 46 Z', fill: '#ffffff' })
  } else {
    part('path', { d: 'M0 14 L64 46 V14 L0 46 Z', fill: color, ...outline })
    part('path', { d: 'M32 30 V2 M17 2 H47', fill: 'none', ...outline })
    part('circle', { cx: 32, cy: 30, r: 5, fill: '#ffffff', ...outline })
  }
  return { type: prefix + kind, parts }
}

export function colorPart(el: Element, kind: string) {
  if (kind === 'progress') return el.querySelector('[id^="B-GXP_"]') ?? el.children[1]
  if (kind === 'semaphore') return el.querySelector('ellipse, circle') ?? el
  if (kind === 'pipe') return el.querySelector('[id^="pPIE_"]') ?? el.children[1]
  if (kind === 'value') return el.querySelector('text')
  if (kind === 'lamp' || kind === 'bar' || kind === 'pump') return el.children[1]
  if (kind === 'button' || kind === 'valve') return el.firstElementChild
  return el
}
