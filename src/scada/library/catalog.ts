import definitions from './shapes.json'
import openDefinitions from './open-symbols.json'
import { elementId, type Gauge } from '../project'
import { nativeTypes, symbolParts, type SymbolKind } from '../controls'
import { sitePath } from '../../paths.js'

export function resolveScadaAssetUrl(url: string): string {
  if (!url) return ''
  return url.startsWith('/') ? sitePath(url) : url
}

interface Shape {
  name: string
  title: string
  group: string
  ico: string
  content: { type: string; id: string; attr: Record<string, string> }[]
}
export interface OpenSymbol {
  id: string
  sourceKey: string
  source: string
  title: string
  ico: string
  viewBox: [number, number, number, number]
}

export const shapes: Shape[] = definitions as Shape[]
export const openSymbols: OpenSymbol[] = openDefinitions as OpenSymbol[]
const index = new Map(shapes.map(shape => [shape.name, shape]))
const openIndex = new Map(openSymbols.map(sym => [sym.id, sym]))
const openSvgCache = new Map<string, string>()
const openSvgPending = new Map<string, Promise<string>>()

export function openSymbolById(id: string): OpenSymbol | undefined {
  return openIndex.get(id)
}

export function getCachedOpenSymbol(id: string): string | undefined {
  return openSvgCache.get(id)
}

export function fetchOpenSymbolSvg(id: string): Promise<string> {
  const cached = openSvgCache.get(id)
  if (cached) return Promise.resolve(cached)
  const pending = openSvgPending.get(id)
  if (pending) return pending
  const sym = openIndex.get(id)
  if (!sym) return Promise.reject(new Error('未知开源图元'))
  const task = fetch(resolveScadaAssetUrl(sym.ico))
    .then(res => {
      if (!res.ok) throw new Error(`加载图元失败: ${sym.title}`)
      return res.text()
    })
    .then(svg => {
      openSvgCache.set(id, svg)
      openSvgPending.delete(id)
      return svg
    })
    .catch(err => {
      openSvgPending.delete(id)
      throw err
    })
  openSvgPending.set(id, task)
  return task
}

export function preloadOpenSymbol(mode: string): void {
  if (!mode.startsWith('open:')) return
  void fetchOpenSymbolSvg(mode.slice(5)).catch(() => {})
}

export function shapeTitle(type = '') {
  if (type.startsWith('open:')) return openIndex.get(type.slice(5))?.title
  if (type.startsWith('svg-ext-open-')) return openIndex.get(type.slice('svg-ext-open-'.length))?.title
  return index.get(type.replace(/^(svg-ext-|library:)/, ''))?.title
}

export const pipeDefaults = { border: '#3f4964', borderWidth: 11, pipe: '#e79180', pipeWidth: 6,
  content: '#dadada', contentWidth: 6, contentSpace: 20 }

export function newGauge(id: string, type: string, name: string): Gauge {
  const label = type === nativeTypes.pipe ? 'Pipe' : type === nativeTypes.progress ? 'HtmlProgress'
    : type === nativeTypes.semaphore ? 'HtmlSemaphore' : type === nativeTypes.value ? 'Value'
    : type.startsWith('svg-ext-ape-') ? 'AnimProcEng' : type.startsWith('svg-ext-proceng-') ? 'Proc-Eng' : 'Shapes'
  const property: NonNullable<Gauge['property']> = { events: [], actions: [] }
  if (label === 'Pipe') property.options = { ...pipeDefaults }
  if (label === 'HtmlProgress') property.ranges = [{ type: 'range', min: 0, max: 100, text: '%' }]
  if (label === 'HtmlSemaphore') property.ranges = [
    { type: 'range', min: 0, max: 0, color: '#9baabd' }, { type: 'range', min: 1, max: 1, color: '#16a37c' },
  ]
  return { id, type, label, name, property }
}

type Attr = Record<string, string | number>
interface Part { element: string; attr: Attr; text?: string }
export function groupParts(mode: string): { type: string; attr: Attr; parts: Part[] } {
  if (mode.startsWith('library:')) {
    const shape = index.get(mode.slice(8))
    if (!shape) throw new Error('未知图形')
    return { type: 'svg-ext-' + shape.name,
      attr: { id: elementId('SHE_'), fill: '#dce8ff', stroke: '#254465', 'stroke-width': 1.5, 'stroke-linejoin': 'round' },
      parts: shape.content.map(part => ({
        element: part.type, attr: { ...part.attr, id: elementId(part.id + 'SHE_') },
      })) }
  }
  if (mode === 'pipe') {
    const id = elementId('PIE_')
    const options = pipeDefaults
    const path = { d: 'M0 0 H160', fill: 'none', 'stroke-linejoin': 'round' }
    return { type: nativeTypes.pipe, attr: { id }, parts: [
      { element: 'path', attr: { ...path, id: 'b' + id, stroke: options.border, 'stroke-width': options.borderWidth } },
      { element: 'path', attr: { ...path, id: 'p' + id, stroke: options.pipe, 'stroke-width': options.pipeWidth } },
      { element: 'path', attr: { ...path, id: 'c' + id, stroke: options.content, 'stroke-width': options.contentWidth, 'stroke-dasharray': '20 20' } },
    ] }
  }
  if (mode === 'progress') {
    const id = elementId('GXP_')
    return { type: nativeTypes.progress, attr: { id }, parts: [
      { element: 'rect', attr: { id: 'A-' + id, x: 0, y: 0, width: 30, height: 128, fill: '#dde5ee' } },
      { element: 'rect', attr: { id: 'B-' + id, x: 0, y: 64, width: 30, height: 64, fill: '#2459ca' } },
      { element: 'text', attr: { id: 'V-' + id, x: 38, y: 70, 'font-size': 14, fill: '#172a46' }, text: '50 %' },
    ] }
  }
  if (mode === 'semaphore') return { type: nativeTypes.semaphore, attr: { id: elementId('GSE_') },
    parts: [{ element: 'ellipse', attr: { id: elementId('GSE_'), cx: 15, cy: 15, rx: 14, ry: 14, stroke: '#254465', 'stroke-width': 2, fill: '#16a37c' } }] }
  return { ...symbolParts(mode as SymbolKind), attr: { id: elementId('ctl_') } }
}

// Imported symbols are already sanitized and never require a remote fetch.
export function registerLocalSymbol(symbol: OpenSymbol, svg: string) {
  openIndex.set(symbol.id, symbol)
  openSvgCache.set(symbol.id, svg)
}

export function unregisterLocalSymbol(id: string) {
  if (!id.startsWith('custom-')) return
  openIndex.delete(id)
  openSvgCache.delete(id)
}
