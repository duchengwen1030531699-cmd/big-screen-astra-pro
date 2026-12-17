import { shallowRef } from 'vue'
import { elementId } from '../project'
import { safeSvg } from '../svg'
import { registerLocalSymbol, unregisterLocalSymbol, type OpenSymbol } from './catalog'

const storageKey = 'astra.scada.custom-controls.v1'
const group = '自定义控件'
type Entry = { id: string; title: string; svg: string; viewBox: OpenSymbol['viewBox'] }
export const customSymbols = shallowRef<OpenSymbol[]>([])
let entries: Entry[] = []
const allowed = new Set('svg g defs path rect circle ellipse polygon polyline line text tspan linearGradient radialGradient stop clipPath mask title desc'.split(' '))

function parseEntry(title: string, raw: string, id = elementId('custom-')): Entry {
  if (typeof title !== 'string' || !title.trim() || typeof raw !== 'string' || !/^custom-[a-f0-9]{32}$/.test(id))
    throw Error('控件需要 title 和 svg')
  if (raw.length > 300000 || /<!DOCTYPE|<!ENTITY/i.test(raw)) throw Error('SVG 太大或包含文档类型声明')
  const root = new DOMParser().parseFromString(safeSvg(raw), 'image/svg+xml').documentElement
  if (root.localName !== 'svg' || !root.querySelector('path, rect, circle, ellipse, polygon, polyline, line, text'))
    throw Error('未找到可导入的 SVG 图形')
  const nodes = [root, ...root.querySelectorAll('*')]
  if (nodes.length > 1500) throw Error('单个控件最多支持 1500 个元素')
  const ids = new Set<string>()
  for (const node of nodes) {
    if (!allowed.has(node.localName)) throw Error('不支持 SVG 元素 ' + node.localName)
    if (node.id && (ids.has(node.id) || !/^[\w:.-]+$/.test(node.id))) throw Error('SVG 内部 ID 无效或重复')
    if (node.id) ids.add(node.id)
    for (const attr of [...node.attributes]) {
      if (/^(on|data-|class$|type$|href$|src$|tabindex$)/i.test(attr.localName)) node.removeAttributeNode(attr)
      else if (/url\s*\(|\\|\/\*/i.test(attr.value.replace(/url\(\s*["']?#[\w:.-]+["']?\s*\)/gi, '')))
        throw Error('请使用不含外部资源的 SVG')
    }
  }
  const box = root.getAttribute('viewBox')?.trim().split(/[\s,]+/).map(Number) ??
    [0, 0, ...['width', 'height'].map(k => Number(root.getAttribute(k)?.replace(/px$/, '')))]
  if (box.length !== 4 || !box.every(Number.isFinite) || box[2] <= 0 || box[3] <= 0)
    throw Error('请提供有效的 viewBox 或像素宽高')
  root.setAttribute('viewBox', box.join(' '))
  return { id, title: title.trim().slice(0, 60), svg: new XMLSerializer().serializeToString(root), viewBox: box as Entry['viewBox'] }
}

function apply(next: Entry[]) {
  for (const item of entries) unregisterLocalSymbol(item.id)
  entries = next
  customSymbols.value = entries.map(({ id, title, viewBox, svg }) => {
    const symbol = { id, title, viewBox, source: group, sourceKey: 'custom', ico: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) }
    registerLocalSymbol(symbol, svg)
    return symbol
  })
}

export function loadCustom() {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]') as Entry[]
  apply(saved.map(item => parseEntry(item.title, item.svg, item.id)))
}

function save(next: Entry[]) {
  const json = JSON.stringify(next)
  if (json.length > 2000000 || next.length > 150) throw Error('本地控件库已达上限，请先移除不用的控件')
  localStorage.setItem(storageKey, json)
  apply(next)
}

export async function importCustom(files: File[]) {
  const batch: Entry[] = []
  if (files.reduce((total, f) => total + f.size, 0) > 2000000) throw Error('单次导入不能超过 2 MB')
  for (const file of files) {
    try {
      const text = await file.text()
      if (/\.svg$/i.test(file.name)) batch.push(parseEntry(file.name.slice(0, -4), text))
      else if (/\.json$/i.test(file.name)) {
        const bundle = JSON.parse(text)
        const list = Array.isArray(bundle) ? bundle : bundle.controls
        if (!Array.isArray(list) || !list.length || list.length > 150) throw Error('JSON 需要包含 1 到 150 个控件的 controls 数组')
        for (const item of list) batch.push(parseEntry(item.title, item.svg))
      } else throw Error('请选择 SVG 或 JSON 文件')
    } catch (e) { throw Error(file.name + ' · ' + (e as Error).message) }
  }
  loadCustom()
  const names = new Set(entries.map(item => item.title))
  for (const item of batch) {
    if (names.has(item.title)) throw Error('已存在同名控件，请先更名或移除：' + item.title)
    names.add(item.title)
  }
  save([...entries, ...batch])
  return batch.length
}

export function removeCustom(id: string) {
  loadCustom()
  save(entries.filter(item => item.id !== id))
}
