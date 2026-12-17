import type { Control } from './controls'
export const SVG_NS = 'http://www.w3.org/2000/svg'
export const VALUE_TYPE = 'svg-ext-value'

export interface ValueTransform {
  scale?: number
  offset?: number
  valueMap?: Record<string, string>
}

export interface DataSource {
  id: string
  name: string
  kind: 'http' | 'ws' | 'host'
  method?: 'GET' | 'POST'
  url?: string
  headers?: Record<string, string>
  body?: string
  interval?: number
  timeout?: number
  rootPath?: string
  sampleFields?: string[]
}

export interface ValueRange {
  min?: number
  max?: number
  color?: string
  stroke?: string
  type?: number | string
  text?: string
  textId?: string
  fractionDigits?: string | number
  fractionDigitsId?: string
  [key: string]: unknown
}

export interface GaugeAction {
  type: string
  followControl?: boolean
  variableId?: string
  variableSrc?: string
  field?: string
  bitmask?: number
  range?: ValueRange
  options?: Record<string, number | string>
}
export interface GaugeEvent {
  type: string
  action: string
  actparam?: string
  actoptions?: { field?: string; variableId?: string; variable?: { variableId?: string; bitmask?: number }; function?: string }
}
export interface Gauge {
  id: string
  type: string
  name?: string
  label?: string
  property?: {
    variableId?: string
    variableSrc?: string
    alarmId?: string
    alarmSrc?: string
    alarmColor?: string
    alarmField?: string
    alarmSourceId?: string
    bitmask?: number
    options?: Record<string, unknown>
    actions?: GaugeAction[]
    events?: GaugeEvent[]
    ranges?: ValueRange[]
    unit?: string
    fractionDigits?: number | string
    readonly?: boolean
    [key: string]: unknown
  }
  [key: string]: unknown
}

export interface View {
  id: string
  name: string
  type?: string
  svgcontent?: string
  profile?: {
    width?: number
    height?: number
    bkcolor?: string
    bgImage?: string
    bgImageFit?: 'contain' | 'cover' | 'stretch'
    [key: string]: unknown
  }
  items?: Record<string, Gauge>
  svgControls?: Record<string, Control>
  [key: string]: unknown
}

export interface Tag {
  id?: string
  name?: string
  address?: string
  description?: string
  init?: unknown
  type?: string
  [key: string]: unknown
}

interface Device {
  id?: string
  name?: string
  type?: string
  tags?: Record<string, Tag>
  [key: string]: unknown
}

export interface Project {
  name?: string
  hmi: { views: View[]; layout?: { start?: string; [key: string]: unknown }; [key: string]: unknown }
  server?: Device
  devices?: Record<string, Device>
  dataSources?: DataSource[]
  [key: string]: unknown
}

export function readProject(text: string): Project {
  let value: unknown
  try {
    value = JSON.parse(text.replace(/^\uFEFF/, ''))
  } catch {
    throw new Error('项目文件需要包含有效的 JSON。')
  }
  if (!isRecord(value) || !isRecord(value.hmi) || !Array.isArray(value.hmi.views)) {
    throw new Error('项目文件缺少 FUXA 画面列表。')
  }
  const ids = new Set<string>()
  for (const view of value.hmi.views) {
    if (!isRecord(view) || typeof view.id !== 'string' || !view.id || ids.has(view.id) || typeof view.name !== 'string') {
      throw new Error('项目包含无效或重复的画面标识。')
    }
    ids.add(view.id)
  }
  return value as unknown as Project
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isSvgView(view: View) {
  return view.type === 'svg' || (!view.type && typeof view.svgcontent === 'string')
}

export function elementId(prefix: string) {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('')
  return prefix + hex
}

export function newView(name: string, width = 1920, height = 1080, bkcolor = ''): View {
  const id = elementId('v_')
  return {
    id, name, type: 'svg',
    profile: { width, height, bkcolor },
    items: {}, variables: {}, property: { events: [] },
    svgcontent: `<svg xmlns="${SVG_NS}" width="${width}" height="${height}"><g><title>Layer 1</title></g></svg>`,
  }
}

export function createDefaultScadaProject(width = 1920, height = 1080, bkcolor = ''): Project {
  const view = newView('主组态画面', width, height, bkcolor)
  return {
    name: '工业组态项目',
    hmi: {
      views: [view],
      layout: { start: view.id },
    },
    dataSources: [],
  }
}

export function withView(project: Project, view: View): Project {
  const views = [...project.hmi.views]
  const position = views.findIndex(candidate => candidate.id === view.id)
  if (position < 0) views.push(view)
  else views[position] = view
  return { ...project, hmi: { ...project.hmi, views } }
}

function projectDevices(project: Project | null): [string, Device][] {
  const server = project?.server
  const serverId = server?.id ?? '0'
  const devices = Object.entries(project?.devices ?? {}).filter(([key, device]) => {
    return !!device && typeof device === 'object' && (!server || (device.id ?? key) !== serverId)
  })
  if (server) devices.unshift([serverId, server])
  return devices
}

export function tagOptions(project: Project | null) {
  const tags = new Map<string, { id: string; name: string; device: string; legacy: string[]; local: boolean; initial: unknown }>()
  const devices = projectDevices(project)
  for (const [key, device] of devices) {
    if (!device || typeof device !== 'object') continue
    for (const [tagKey, tag] of Object.entries(device.tags ?? {})) {
      if (!tag || typeof tag !== 'object') continue
      const id = tag.id || tagKey
      const deviceName = device.name || key
      const name = tag.name || tagKey
      let initial = tag.init
      if (device.type === 'internal') {
        if (tag.type === 'boolean') initial = ['1', 'true'].includes(String(initial).trim().toLowerCase()) ? '1' : '0'
        else if (initial == null || initial === '') initial = tag.type === 'number' ? '0' : ''
        else initial = String(initial)
      }
      tags.set(id, {
        id, name, device: deviceName, local: device.type === 'internal', initial,
        legacy: [name, tagKey, tag.address].filter(Boolean).map(value => deviceName + '^~^' + value),
      })
    }
  }
  return [...tags.values()]
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : '操作失败，请重试。'
}
