import DOMPurify from 'dompurify'
import { elementId, SVG_NS, type View } from './project'
import { canConfigure } from './controls'

const serializer = new XMLSerializer()
const parser = new DOMParser()
const svgStyles = new Set([
  'display', 'visibility', 'opacity', 'fill', 'fill-opacity', 'fill-rule', 'clip-path', 'clip-rule',
  'stroke', 'stroke-width', 'stroke-opacity', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray',
  'stroke-dashoffset', 'stroke-miterlimit', 'vector-effect', 'paint-order', 'color', 'stop-color', 'stop-opacity',
  'font-family', 'font-size', 'font-style', 'font-weight', 'text-anchor', 'dominant-baseline',
  'letter-spacing', 'white-space', 'transform', 'transform-origin', 'mask', 'filter',
  'marker-start', 'marker-mid', 'marker-end',
])

DOMPurify.addHook('uponSanitizeAttribute', (_node, attribute) => {
  if (attribute.attrName !== 'style') return
  const style = document.createElement('span').style
  style.cssText = attribute.attrValue
  const properties = Array.from(style).filter(name => {
    const value = style.getPropertyValue(name)
    return svgStyles.has(name) && (!/url\(/i.test(value) || /^url\(["']?#[\w:.-]+["']?\)$/i.test(value))
  })
  attribute.attrValue = properties.map(name => name + ': ' + style.getPropertyValue(name)).join('; ')
  attribute.keepAttr = properties.length > 0
})

function parse(content: string) {
  const root = parser.parseFromString(content, 'image/svg+xml').documentElement
  if (root.namespaceURI !== SVG_NS || root.localName !== 'svg' || root.querySelector('parsererror')) {
    throw new Error('画面没有可读取的 SVG 内容。')
  }
  return root
}

export function safeSvg(content: string) {
  parse(content)
  return DOMPurify.sanitize(content, {
    USE_PROFILES: { svg: true, svgFilters: true },
    ADD_TAGS: ['title'],
    ADD_ATTR: ['type', 'xmlns:svg', 'xmlns:xlink', 'data-locked'],
    FORBID_TAGS: ['style', 'a', 'animate', 'set', 'foreignObject'],
    KEEP_CONTENT: true,
  })
}

function keyed(root: Element) {
  return new Map(Array.from(root.querySelectorAll('[id]'), node => [node.id, node]))
}


function layer(root: Element, canvasParent: Element | null) {
  const title = canvasParent?.querySelector(':scope > title')?.textContent
  const layers = Array.from(root.children).filter(child => child.localName === 'g')
  return layers.find(child => child.querySelector(':scope > title')?.textContent === title && title) ?? layers.at(-1) ?? root
}

function cloneWithoutExisting(element: Element, existing: Map<string, Element>, doc: Document, added: Set<string>): Element {
  const clone = doc.importNode(element, false) as Element
  if (clone.id) {
    existing.set(clone.id, clone)
    added.add(clone.id)
  }
  for (const child of Array.from(element.childNodes)) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      const childEl = child as Element
      if (childEl.id && existing.has(childEl.id)) continue
      clone.append(cloneWithoutExisting(childEl, existing, doc, added))
    } else {
      clone.append(doc.importNode(child, true))
    }
  }
  return clone
}

/** Apply the canvas delta to the source so engine normalization and sanitizing do not rewrite legacy data. */
export function mergeSvg(source: string, baseline: string, changed: string) {
  if (baseline === changed) return source
  const original = parse(source)
  const beforeRoot = parse(baseline)
  const afterRoot = parse(changed)
  if (afterRoot.hasAttribute('data-auto-viewbox')) {
    original.setAttribute('viewBox', afterRoot.getAttribute('viewBox')!)
    original.setAttribute('data-auto-viewbox', 'true')
  }
  for (const attr of ['width', 'height']) {
    const nextValue = afterRoot.getAttribute(attr)
    if (nextValue && beforeRoot.getAttribute(attr) !== nextValue) original.setAttribute(attr, nextValue)
  }
  if (original.hasAttribute('viewBox') &&
      (beforeRoot.getAttribute('width') !== afterRoot.getAttribute('width') ||
       beforeRoot.getAttribute('height') !== afterRoot.getAttribute('height'))) {
    const w = afterRoot.getAttribute('width')
    const h = afterRoot.getAttribute('height')
    if (w && h) original.setAttribute('viewBox', `0 0 ${w} ${h}`)
  }
  const before = keyed(beforeRoot)
  const after = keyed(afterRoot)
  const existing = keyed(original)
  const added = new Set<string>()

  for (const [id, element] of after) {
    if (before.has(id) || existing.has(id)) continue
    const parent = element.parentElement
    const destination = (parent?.id ? existing.get(parent.id) : undefined) ?? layer(original, parent)
    destination.append(cloneWithoutExisting(element, existing, original.ownerDocument, added))
  }

  for (const [id, next] of after) {
    if (added.has(id)) continue
    const target = existing.get(id)
    if (!target) continue
    const previous = before.get(id)
    if (previous) {
      for (const name of previous.getAttributeNames()) {
        if (!next.hasAttribute(name)) target.removeAttribute(name)
      }
      for (const { name, value, namespaceURI } of next.attributes) {
        if (previous.getAttribute(name) !== value) target.setAttributeNS(namespaceURI, name, value)
      }
      if (target.localName === 'text' && !previous.children.length && !next.children.length &&
          !target.children.length && previous.textContent !== next.textContent) {
        target.textContent = next.textContent
      }
    }
    const nextParent = next.parentElement
    const desiredParent = (nextParent?.id ? existing.get(nextParent.id) : undefined) ?? layer(original, nextParent)
    if (target.parentElement && target.parentElement !== desiredParent) {
      desiredParent.append(target)
    }
  }

  for (const [id, previous] of before) {
    if (after.has(id)) continue
    const target = existing.get(id)
    if (target && canConfigure(previous)) target.remove()
  }

  const syncOrder = (afterParent: Element, destParent: Element) => {
    const orderedIds = Array.from(afterParent.children)
      .filter(el => el.id && !el.hasAttribute('data-editor-bounds'))
      .map(el => el.id)
    if (orderedIds.length < 2) return
    const destMap = new Map(Array.from(destParent.children).filter(el => el.id).map(el => [el.id, el]))
    const currentOrder = Array.from(destParent.children)
      .filter(el => el.id && orderedIds.includes(el.id))
      .map(el => el.id)
    if (currentOrder.length !== orderedIds.length || currentOrder.every((id, i) => id === orderedIds[i])) return
    for (const id of orderedIds) {
      const node = destMap.get(id)
      if (node) destParent.append(node)
    }
  }
  const afterLayers = Array.from(afterRoot.children).filter(child => child.localName === 'g' && !child.hasAttribute('type'))
  for (const afterLayer of afterLayers) {
    syncOrder(afterLayer, layer(original, afterLayer))
  }
  for (const afterGroup of afterRoot.querySelectorAll('g[type="svg-ext-group"]')) {
    const destGroup = existing.get(afterGroup.id)
    if (destGroup) syncOrder(afterGroup, destGroup)
  }
  syncOrder(afterRoot, original)
  return serializer.serializeToString(original)
}

export function svgIds(content: string) {
  return new Set(keyed(parse(content)).keys())
}

// Match the player's centered SVG fit while keeping editor coordinates in component pixels.
export function fitSvgToComponent(content: string, width: number, height: number) {
  const root = parse(content)
  // The display framing must never rescale editable world coordinates on reopen.
  if (root.hasAttribute('data-auto-viewbox')) {
    root.removeAttribute('viewBox')
    root.removeAttribute('data-auto-viewbox')
    content = serializer.serializeToString(root)
  }
  const box = root.getAttribute('viewBox')?.trim().split(/[\s,]+/).map(Number)
  const [x, y, w, h] = box?.length === 4 ? box : [
    0, 0, Number(root.getAttribute('width')), Number(root.getAttribute('height')),
  ]
  if (w === width && h === height && !x && !y && !box) return content
  if (w > 0 && h > 0 && [x, y, w, h].every(Number.isFinite)) {
    const scale = Math.min(width / w, height / h)
    const dx = (width - w * scale) / 2 - x * scale
    const dy = (height - h * scale) / 2 - y * scale
    // Leave layers unscaled so newly inserted controls use the current component size.
    function fitChildren(parent: Element) {
      for (const child of parent.children) {
        if (child.matches('defs, title, desc, metadata, style, symbol')) continue
        if (child.matches('g') && child.querySelector(':scope > title') && !child.hasAttribute('transform')) {
          fitChildren(child)
          continue
        }
        const transform = child.getAttribute('transform') || ''
        child.setAttribute('transform', `translate(${dx} ${dy}) scale(${scale}) ${transform}`.trim())
      }
    }
    if (scale !== 1 || dx || dy) fitChildren(root)
  }
  root.removeAttribute('viewBox')
  root.setAttribute('width', String(width))
  root.setAttribute('height', String(height))
  return serializer.serializeToString(root)
}

// Inline SVG fragments resolve across the whole document. The preview must animate
// its own patterns even while the editor still displays the same saved view.
function scopeDefinitions(svg: Element) {
  const definitions = svg.querySelectorAll('defs [id], pattern[id]')
  if (!definitions.length) return
  const prefix = elementId('def_')
  const ids = new Map<string, string>()
  for (const node of definitions) {
    const scoped = prefix + '_' + ids.size
    ids.set(node.id, scoped)
    node.id = scoped
  }
  for (const node of [svg, ...svg.querySelectorAll('*')]) {
    for (const attr of node.attributes) {
      const value = attr.value
      if (!value.includes('#')) continue
      if (attr.localName === 'href' && value.startsWith('#')) {
        const id = ids.get(value.slice(1))
        if (id) attr.value = '#' + id
      } else {
        const next = value.replace(/url\(\s*(['"]?)#([^'")\s]+)\1\s*\)/gi,
          (match, _, id) => ids.has(id) ? 'url(#' + ids.get(id) + ')' : match)
        if (next !== value) attr.value = next
      }
    }
  }
}

export function renderSvg(container: HTMLElement, view: View) {
  const root = parse(safeSvg(view.svgcontent ?? ''))
  const vb = (root.getAttribute('viewBox') ?? '').trim().split(/[\s,]+/).map(Number)
  const vbW = vb.length === 4 && vb[2] > 0 ? vb[2] : 0
  const vbH = vb.length === 4 && vb[3] > 0 ? vb[3] : 0
  const width = Number.parseFloat(root.getAttribute('width') ?? '') || vbW
  const height = Number.parseFloat(root.getAttribute('height') ?? '') || vbH
  if (width > 0 && height > 0) {
    if (!root.hasAttribute('viewBox')) root.setAttribute('viewBox', [0, 0, width, height].join(' '))
    container.style.setProperty('--canvas-w', String(width))
    container.style.setProperty('--canvas-h', String(height))
  } else {
    container.style.removeProperty('--canvas-w')
    container.style.removeProperty('--canvas-h')
  }
  if (width > 0) root.setAttribute('width', String(width))
  if (height > 0) root.setAttribute('height', String(height))
  const svg = container.ownerDocument.importNode(root, true)
  const nodes = keyed(svg)
  scopeDefinitions(svg)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', view.name)
  container.replaceChildren(svg)
  return nodes
}
