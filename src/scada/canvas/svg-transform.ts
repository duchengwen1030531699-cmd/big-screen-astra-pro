export type Handle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w'

export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface OverlayGeometry {
  angle: number
  box: Box
  x: number
  y: number
  width: number
  height: number
  cx: number
  cy: number
  grips: Record<Handle, [number, number]>
  rotateLine: [number, number, number, number]
  rotateHandle: [number, number]
}

const PRIMITIVE_TAGS = new Set(['rect', 'circle', 'ellipse', 'line', 'text'])

function round(value: number, precision = 2): number {
  const factor = 10 ** precision
  const rounded = Math.round(value * factor) / factor
  return Object.is(rounded, -0) ? 0 : rounded
}

export function snapValue(value: number, step: number, enabled: boolean): number {
  if (!enabled || !Number.isFinite(step) || step <= 0) return value
  return Math.round(value / step) * step
}

export function clientToSvg(content: SVGSVGElement, clientX: number, clientY: number): DOMPoint | null {
  const matrix = content.getScreenCTM()
  if (!matrix) return null
  return new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse())
}

export function parseTransformMatrix(el: Element): DOMMatrix {
  const graphics = el as SVGGraphicsElement
  const list = graphics.transform?.baseVal
  if (!list || list.numberOfItems === 0) return new DOMMatrix()
  const consolidated = list.consolidate()
  return consolidated ? DOMMatrix.fromMatrix(consolidated.matrix) : new DOMMatrix()
}

function formatMatrix(m: DOMMatrix): string {
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-5
  if (near(m.a, 1) && near(m.b, 0) && near(m.c, 0) && near(m.d, 1)) {
    if (near(m.e, 0) && near(m.f, 0)) return ''
    return `translate(${round(m.e)} ${round(m.f)})`
  }
  return `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map(v => round(v, 8)).join(' ')})`
}

export function setTransformMatrix(el: Element, matrix: DOMMatrix): void {
  const formatted = formatMatrix(matrix)
  if (formatted) el.setAttribute('transform', formatted)
  else el.removeAttribute('transform')
}

function getLocalMatrix(el: SVGGraphicsElement, content: SVGSVGElement): DOMMatrix {
  const contentCtm = content.getScreenCTM()
  const elCtm = el.getScreenCTM()
  if (!contentCtm || !elCtm) return parseTransformMatrix(el)
  return DOMMatrix.fromMatrix(contentCtm.inverse().multiply(elCtm))
}

function getParentMatrix(el: Element, content: SVGSVGElement): DOMMatrix {
  const parent = el.parentElement
  if (!parent || parent === (content as Element)) return new DOMMatrix()
  const contentCtm = content.getScreenCTM()
  const parentCtm = (parent as unknown as SVGGraphicsElement).getScreenCTM?.()
  if (!contentCtm || !parentCtm) return new DOMMatrix()
  return DOMMatrix.fromMatrix(contentCtm.inverse().multiply(parentCtm))
}

export function getElementVisualBox(el: SVGGraphicsElement, content: SVGSVGElement): Box | null {
  try {
    const bbox = el.getBBox()
    const matrix = getLocalMatrix(el, content)
    const corners = [
      new DOMPoint(bbox.x, bbox.y).matrixTransform(matrix),
      new DOMPoint(bbox.x + bbox.width, bbox.y).matrixTransform(matrix),
      new DOMPoint(bbox.x, bbox.y + bbox.height).matrixTransform(matrix),
      new DOMPoint(bbox.x + bbox.width, bbox.y + bbox.height).matrixTransform(matrix),
    ]
    const xs = corners.map(p => p.x)
    const ys = corners.map(p => p.y)
    const minX = Math.min(...xs)
    const minY = Math.min(...ys)
    const maxX = Math.max(...xs)
    const maxY = Math.max(...ys)
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY }
  } catch {
    return null
  }
}

export function boxesIntersect(a: Box, b: Box): boolean {
  return a.x <= b.x + b.width && a.x + a.width >= b.x && a.y <= b.y + b.height && a.y + a.height >= b.y
}

export function getUnionBox(
  elements: SVGGraphicsElement[],
  content: SVGSVGElement,
): { union: Box; members: Box[] } | null {
  const members: Box[] = []
  for (const el of elements) {
    const box = getElementVisualBox(el, content)
    if (box) members.push(box)
  }
  if (!members.length) return null
  const minX = Math.min(...members.map(b => b.x))
  const minY = Math.min(...members.map(b => b.y))
  const maxX = Math.max(...members.map(b => b.x + b.width))
  const maxY = Math.max(...members.map(b => b.y + b.height))
  return {
    union: { x: minX, y: minY, width: maxX - minX, height: maxY - minY },
    members,
  }
}

function buildOverlayFromBox(box: Box, zoom: number, angle = 0): OverlayGeometry {
  const scale = zoom > 0 ? zoom : 1
  const pad = 3 / scale
  const x = box.x - pad
  const y = box.y - pad
  const width = box.width + pad * 2
  const height = box.height + pad * 2
  const cx = x + width / 2
  const cy = y + height / 2
  const stem = 20 / scale
  return {
    x,
    y,
    width,
    height,
    cx,
    cy,
    angle,
    box,
    grips: {
      nw: [x, y],
      n: [cx, y],
      ne: [x + width, y],
      e: [x + width, cy],
      se: [x + width, y + height],
      s: [cx, y + height],
      sw: [x, y + height],
      w: [x, cy],
    },
    rotateLine: [cx, y, cx, y - stem],
    rotateHandle: [cx, y - stem],
  }
}

// Unpadded bounds before rotation, centered on the actual canvas position.
export function getElementFrame(el: SVGGraphicsElement, content: SVGSVGElement) {
  try {
    const bounds = el.getBBox()
    const matrix = getLocalMatrix(el, content)
    const angle = Math.atan2(matrix.b, matrix.a) * 180 / Math.PI
    const center = matrix.transformPoint(new DOMPoint(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2))
    // Measure both transformed axes in the element's rotated frame, including any shear.
    const local = new DOMMatrix().rotate(-angle).multiply(matrix)
    const width = Math.abs(local.a) * bounds.width + Math.abs(local.c) * bounds.height
    const height = Math.abs(local.b) * bounds.width + Math.abs(local.d) * bounds.height
    return { box: { x: center.x - width / 2, y: center.y - height / 2, width, height }, angle }
  } catch {
    return null
  }
}

export function getOverlayGeometry(el: SVGGraphicsElement, content: SVGSVGElement, zoom: number): OverlayGeometry | null {
  const frame = getElementFrame(el, content)
  return frame ? buildOverlayFromBox(frame.box, zoom, frame.angle) : null
}

export function overlayContains(overlay: OverlayGeometry, point: DOMPoint): boolean {
  const { cx, cy, angle, width, height } = overlay
  const local = new DOMMatrix().rotate(-angle).transformPoint(new DOMPoint(point.x - cx, point.y - cy))
  return Math.abs(local.x) <= width / 2 && Math.abs(local.y) <= height / 2
}

export function getMultiOverlayGeometry(
  elements: SVGGraphicsElement[],
  content: SVGSVGElement,
  zoom: number,
): { overlay: OverlayGeometry; members: Box[] } | null {
  const result = getUnionBox(elements, content)
  if (!result) return null
  return {
    overlay: buildOverlayFromBox(result.union, zoom),
    members: result.members,
  }
}

function canEditRawAttributes(el: Element): boolean {
  if (!PRIMITIVE_TAGS.has(el.localName)) return false
  if (el.localName === 'text' && el.children.length > 0) return false
  return !el.getAttribute('transform')
}

export function readPrimitiveAttrs(el: Element): Record<string, number> {
  const attrs: Record<string, number> = {}
  const keys = el.localName === 'rect' ? ['x', 'y', 'width', 'height']
    : el.localName === 'circle' ? ['cx', 'cy', 'r']
    : el.localName === 'ellipse' ? ['cx', 'cy', 'rx', 'ry']
    : el.localName === 'line' ? ['x1', 'y1', 'x2', 'y2']
    : el.localName === 'text' ? ['x', 'y']
    : []
  for (const key of keys) {
    attrs[key] = Number.parseFloat(el.getAttribute(key) ?? '') || 0
  }
  return attrs
}

function deltaToParent(dx: number, dy: number, el: Element, content: SVGSVGElement): { dx: number; dy: number } {
  const inv = getParentMatrix(el, content).inverse()
  return {
    dx: inv.a * dx + inv.c * dy,
    dy: inv.b * dx + inv.d * dy,
  }
}

export function applyTranslation(
  el: SVGElement,
  content: SVGSVGElement,
  dx: number,
  dy: number,
  startMatrix: DOMMatrix,
  startAttrs?: Record<string, number>,
): void {
  if (canEditRawAttributes(el) && startAttrs) {
    const local = deltaToParent(dx, dy, el, content)
    if (el.localName === 'rect' || el.localName === 'text') {
      el.setAttribute('x', String(round((startAttrs.x ?? 0) + local.dx)))
      el.setAttribute('y', String(round((startAttrs.y ?? 0) + local.dy)))
      return
    }
    if (el.localName === 'circle' || el.localName === 'ellipse') {
      el.setAttribute('cx', String(round((startAttrs.cx ?? 0) + local.dx)))
      el.setAttribute('cy', String(round((startAttrs.cy ?? 0) + local.dy)))
      return
    }
    if (el.localName === 'line') {
      el.setAttribute('x1', String(round((startAttrs.x1 ?? 0) + local.dx)))
      el.setAttribute('y1', String(round((startAttrs.y1 ?? 0) + local.dy)))
      el.setAttribute('x2', String(round((startAttrs.x2 ?? 0) + local.dx)))
      el.setAttribute('y2', String(round((startAttrs.y2 ?? 0) + local.dy)))
      return
    }
  }
  const local = deltaToParent(dx, dy, el, content)
  const next = new DOMMatrix().translate(local.dx, local.dy).multiply(startMatrix)
  setTransformMatrix(el, next)
}

export function translateElement(el: SVGElement, content: SVGSVGElement, dx: number, dy: number): void {
  applyTranslation(el, content, dx, dy, parseTransformMatrix(el), readPrimitiveAttrs(el))
}

export interface GroupResizeItem {
  element: SVGElement
  startBox: Box
  startMatrix: DOMMatrix
  startAttrs: Record<string, number>
  startPathPoints?: { x: number; y: number }[]
}

export function readPipePoints(el: Element): { x: number; y: number }[] | undefined {
  if (el.getAttribute('type') !== 'svg-ext-pipe') return undefined
  const d = el.querySelector('path')?.getAttribute('d')
  if (!d) return undefined
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g)
  if (!tokens?.length) return undefined
  const pts: { x: number; y: number }[] = []
  let i = 0
  let cmd = ''
  let cx = 0
  let cy = 0
  const nextNum = () => {
    const val = Number(tokens[i++])
    return Number.isFinite(val) ? val : NaN
  }
  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      cmd = tokens[i++]
      if (!'MmLlHhVv'.includes(cmd)) return undefined
    } else if (!cmd) {
      return undefined
    }
    if (cmd === 'M' || cmd === 'm') {
      const x = nextNum()
      const y = nextNum()
      if (!Number.isFinite(x) || !Number.isFinite(y)) return undefined
      cx = cmd === 'm' && pts.length > 0 ? cx + x : x
      cy = cmd === 'm' && pts.length > 0 ? cy + y : y
      pts.push({ x: cx, y: cy })
      cmd = cmd === 'm' ? 'l' : 'L'
    } else if (cmd === 'L' || cmd === 'l') {
      const x = nextNum()
      const y = nextNum()
      if (!Number.isFinite(x) || !Number.isFinite(y)) return undefined
      cx = cmd === 'l' ? cx + x : x
      cy = cmd === 'l' ? cy + y : y
      pts.push({ x: cx, y: cy })
    } else if (cmd === 'H' || cmd === 'h') {
      const x = nextNum()
      if (!Number.isFinite(x)) return undefined
      cx = cmd === 'h' ? cx + x : x
      pts.push({ x: cx, y: cy })
    } else if (cmd === 'V' || cmd === 'v') {
      const y = nextNum()
      if (!Number.isFinite(y)) return undefined
      cy = cmd === 'v' ? cy + y : y
      pts.push({ x: cx, y: cy })
    }
  }
  return pts.length >= 2 ? pts : undefined
}

function applyPipeResize(
  el: SVGElement,
  content: SVGSVGElement,
  startMatrix: DOMMatrix,
  startPathPoints: { x: number; y: number }[],
  ax: number,
  ay: number,
  sx: number,
  sy: number,
): void {
  const parentMat = getParentMatrix(el, content)
  const localToContent = parentMat.multiply(startMatrix)
  const parentInv = parentMat.inverse()
  const nextPts = startPathPoints.map(pt => {
    const c = new DOMPoint(pt.x, pt.y).matrixTransform(localToContent)
    const scaled = new DOMPoint(ax + (c.x - ax) * sx, ay + (c.y - ay) * sy)
    return scaled.matrixTransform(parentInv)
  })
  const origin = nextPts[0]
  const d = nextPts
    .map((p, idx) => (idx === 0 ? 'M0 0' : `L${round(p.x - origin.x)} ${round(p.y - origin.y)}`))
    .join(' ')
  el.querySelectorAll('path').forEach(path => path.setAttribute('d', d))
  setTransformMatrix(el, new DOMMatrix().translate(round(origin.x), round(origin.y)))
}

function computeResizeBounds(
  handle: Handle,
  startBox: Box,
  dx: number,
  dy: number,
  gridSnap: boolean,
  gridSize: number,
  keepAspect: boolean,
) {
  const minSize = 4
  let left = startBox.x
  let top = startBox.y
  let right = startBox.x + startBox.width
  let bottom = startBox.y + startBox.height

  const movesW = handle.includes('w')
  const movesE = handle.includes('e')
  const movesN = handle.includes('n')
  const movesS = handle.includes('s')

  if (movesW) {
    const raw = snapValue(startBox.x + dx, gridSize, gridSnap)
    left = Math.min(raw, right - (startBox.width >= minSize ? minSize : 0))
  }
  if (movesE) {
    const raw = snapValue(startBox.x + startBox.width + dx, gridSize, gridSnap)
    right = Math.max(raw, left + (startBox.width >= minSize ? minSize : 0))
  }
  if (movesN) {
    const raw = snapValue(startBox.y + dy, gridSize, gridSnap)
    top = Math.min(raw, bottom - (startBox.height >= minSize ? minSize : 0))
  }
  if (movesS) {
    const raw = snapValue(startBox.y + startBox.height + dy, gridSize, gridSnap)
    bottom = Math.max(raw, top + (startBox.height >= minSize ? minSize : 0))
  }

  let nw = right - left
  let nh = bottom - top
  let uniformScale: number | null = null

  if (keepAspect && startBox.width > 0.5 && startBox.height > 0.5) {
    const sx = nw / startBox.width
    const sy = nh / startBox.height
    let s = (movesW || movesE) && (movesN || movesS)
      ? (Math.abs(sx - 1) >= Math.abs(sy - 1) ? sx : sy)
      : (movesW || movesE) ? sx : sy
    s = Math.max(s, minSize / startBox.width, minSize / startBox.height)
    uniformScale = s
    nw = startBox.width * s
    nh = startBox.height * s
    if (movesW) {
      right = startBox.x + startBox.width
      left = right - nw
    } else if (movesE) {
      left = startBox.x
      right = left + nw
    } else {
      const cx = startBox.x + startBox.width / 2
      left = cx - nw / 2
      right = cx + nw / 2
    }
    if (movesN) {
      bottom = startBox.y + startBox.height
      top = bottom - nh
    } else if (movesS) {
      top = startBox.y
      bottom = top + nh
    } else {
      const cy = startBox.y + startBox.height / 2
      top = cy - nh / 2
      bottom = cy + nh / 2
    }
  }

  const sx = uniformScale ?? ((movesW || movesE) && startBox.width > 0.5 ? nw / startBox.width : 1)
  const sy = uniformScale ?? ((movesN || movesS) && startBox.height > 0.5 ? nh / startBox.height : 1)
  const ax = movesW ? startBox.x + startBox.width : movesE ? startBox.x : startBox.x + startBox.width / 2
  const ay = movesN ? startBox.y + startBox.height : movesS ? startBox.y : startBox.y + startBox.height / 2
  return { left, top, nw, nh, sx, sy, ax, ay, movesE, movesS, minSize }
}

export function applyResize(
  el: SVGElement,
  content: SVGSVGElement,
  handle: Handle,
  startBox: Box,
  startMatrix: DOMMatrix,
  startAttrs: Record<string, number>,
  dx: number,
  dy: number,
  gridSnap: boolean,
  gridSize: number,
  keepAspect = false,
  startPathPoints?: { x: number; y: number }[],
  angle = 0,
): void {
  // Both pointer and inspector deltas are expressed along the selection axes.
  const { left, top, nw, nh, sx, sy, ax, ay, movesE, movesS, minSize } = computeResizeBounds(
    handle, startBox, dx, dy, gridSnap, gridSize, keepAspect,
  )

  if (angle) {
    const cx = startBox.x + startBox.width / 2
    const cy = startBox.y + startBox.height / 2
    // Scale about the opposite grip in the original selection frame, then return to the parent.
    const frame = new DOMMatrix().translate(cx, cy).rotate(angle).translate(-cx, -cy)
    const parent = getParentMatrix(el, content)
    const initial = parent.multiply(startMatrix)
    const scaled = frame.translate(ax, ay).scale(sx, sy).translate(-ax, -ay)
      .multiply(frame.inverse()).multiply(initial)
    if (startPathPoints) {
      // Resize the centerline only, preserving the pipe's stroke and dash spacing.
      const local = initial.inverse().multiply(scaled)
      const points = startPathPoints.map(pt => local.transformPoint(pt))
      const d = points.map((pt, i) => (i ? 'L' : 'M') + round(pt.x) + ' ' + round(pt.y)).join(' ')
      el.querySelectorAll('path').forEach(path => path.setAttribute('d', d))
    } else {
      setTransformMatrix(el, parent.inverse().multiply(scaled))
    }
    return
  }

  if (startPathPoints) {
    applyPipeResize(el, content, startMatrix, startPathPoints, ax, ay, sx, sy)
    return
  }

  if (canEditRawAttributes(el) && el.localName !== 'text') {
    if (el.localName === 'rect') {
      el.setAttribute('x', String(round(left)))
      el.setAttribute('y', String(round(top)))
      el.setAttribute('width', String(round(Math.max(minSize, nw))))
      el.setAttribute('height', String(round(Math.max(minSize, nh))))
      return
    }
    if (el.localName === 'circle') {
      const r = Math.max(2, Math.min(nw, nh) / 2)
      el.setAttribute('cx', String(round(left + nw / 2)))
      el.setAttribute('cy', String(round(top + nh / 2)))
      el.setAttribute('r', String(round(r)))
      return
    }
    if (el.localName === 'ellipse') {
      el.setAttribute('cx', String(round(left + nw / 2)))
      el.setAttribute('cy', String(round(top + nh / 2)))
      el.setAttribute('rx', String(round(Math.max(2, nw / 2))))
      el.setAttribute('ry', String(round(Math.max(2, nh / 2))))
      return
    }
    if (el.localName === 'line') {
      const mapX = (v: number) => startBox.width > 0.5 ? left + ((v - startBox.x) / startBox.width) * nw : left + (movesE ? nw : 0)
      const mapY = (v: number) => startBox.height > 0.5 ? top + ((v - startBox.y) / startBox.height) * nh : top + (movesS ? nh : 0)
      el.setAttribute('x1', String(round(mapX(startAttrs.x1 ?? startBox.x))))
      el.setAttribute('y1', String(round(mapY(startAttrs.y1 ?? startBox.y))))
      el.setAttribute('x2', String(round(mapX(startAttrs.x2 ?? startBox.x + startBox.width))))
      el.setAttribute('y2', String(round(mapY(startAttrs.y2 ?? startBox.y + startBox.height))))
      return
    }
  }

  const parentInv = getParentMatrix(el, content).inverse()
  const anchor = new DOMPoint(ax, ay).matrixTransform(parentInv)
  const next = new DOMMatrix()
    .translate(anchor.x, anchor.y)
    .scale(sx, sy)
    .translate(-anchor.x, -anchor.y)
    .multiply(startMatrix)
  setTransformMatrix(el, next)
}

export function applyGroupResize(
  items: GroupResizeItem[],
  content: SVGSVGElement,
  handle: Handle,
  groupBox: Box,
  dx: number,
  dy: number,
  gridSnap: boolean,
  gridSize: number,
  keepAspect = false,
): void {
  const { sx, sy, ax, ay } = computeResizeBounds(handle, groupBox, dx, dy, gridSnap, gridSize, keepAspect)
  for (const item of items) {
    const { element: el, startBox, startMatrix, startAttrs, startPathPoints } = item
    if (startPathPoints) {
      applyPipeResize(el, content, startMatrix, startPathPoints, ax, ay, sx, sy)
      continue
    }
    if (canEditRawAttributes(el) && el.localName !== 'text') {
      const ix = ax + (startBox.x - ax) * sx
      const iy = ay + (startBox.y - ay) * sy
      const iw = Math.max(2, startBox.width * sx)
      const ih = Math.max(2, startBox.height * sy)
      if (el.localName === 'rect') {
        el.setAttribute('x', String(round(ix)))
        el.setAttribute('y', String(round(iy)))
        el.setAttribute('width', String(round(iw)))
        el.setAttribute('height', String(round(ih)))
        continue
      }
      if (el.localName === 'circle') {
        el.setAttribute('cx', String(round(ix + iw / 2)))
        el.setAttribute('cy', String(round(iy + ih / 2)))
        el.setAttribute('r', String(round(Math.max(2, Math.min(iw, ih) / 2))))
        continue
      }
      if (el.localName === 'ellipse') {
        el.setAttribute('cx', String(round(ix + iw / 2)))
        el.setAttribute('cy', String(round(iy + ih / 2)))
        el.setAttribute('rx', String(round(Math.max(2, iw / 2))))
        el.setAttribute('ry', String(round(Math.max(2, ih / 2))))
        continue
      }
      if (el.localName === 'line') {
        el.setAttribute('x1', String(round(ax + ((startAttrs.x1 ?? startBox.x) - ax) * sx)))
        el.setAttribute('y1', String(round(ay + ((startAttrs.y1 ?? startBox.y) - ay) * sy)))
        el.setAttribute('x2', String(round(ax + ((startAttrs.x2 ?? startBox.x + startBox.width) - ax) * sx)))
        el.setAttribute('y2', String(round(ay + ((startAttrs.y2 ?? startBox.y + startBox.height) - ay) * sy)))
        continue
      }
    }
    const parentInv = getParentMatrix(el, content).inverse()
    const anchor = new DOMPoint(ax, ay).matrixTransform(parentInv)
    const next = new DOMMatrix()
      .translate(anchor.x, anchor.y)
      .scale(sx, sy)
      .translate(-anchor.x, -anchor.y)
      .multiply(startMatrix)
    setTransformMatrix(el, next)
  }
}

export function getElementRotation(el: Element): number {
  const m = parseTransformMatrix(el)
  let deg = round(Math.atan2(m.b, m.a) * 180 / Math.PI, 1)
  if (deg <= -180) deg = 180
  return Object.is(deg, -0) ? 0 : deg
}

export function applyRotation(
  el: SVGElement,
  content: SVGSVGElement,
  cx: number,
  cy: number,
  deltaDeg: number,
  startMatrix: DOMMatrix,
): void {
  const parentInv = getParentMatrix(el, content).inverse()
  const center = new DOMPoint(cx, cy).matrixTransform(parentInv)
  const next = new DOMMatrix()
    .translate(center.x, center.y)
    .rotate(deltaDeg)
    .translate(-center.x, -center.y)
    .multiply(startMatrix)
  setTransformMatrix(el, next)
}
