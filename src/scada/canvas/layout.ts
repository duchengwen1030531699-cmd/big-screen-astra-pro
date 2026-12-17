import { snapPosition } from '../../workbench/layout.js'
import type { Box } from './svg-transform'

export function fitCanvas(width: number, height: number, canvasWidth: number, canvasHeight: number) {
  return Math.max(0.001, Math.min(width / canvasWidth, height / canvasHeight))
}

export function zoomOffset(offset: number, cursor: number, factor: number) {
  return cursor - (cursor - offset) * factor
}

export function alignMove(box: Box, peers: Box[], width: number, height: number,
  zoom: number, grid: boolean, guides: boolean) {
  const rect = ({ x, y, width: w, height: h }: Box) => ({ x, y, w, h, visible: true })
  if (!guides) return { x: box.x, y: box.y, guides: [] }
  return snapPosition(rect(box), peers.map(rect), width, height, grid, 8 / zoom)
}

export function sceneExtent(box: Box, w: number, h: number) {
  const x = box.x < 0 ? Math.floor(box.x) - 8 : 0
  const y = box.y < 0 ? Math.floor(box.y) - 8 : 0
  const right = box.x + box.width
  const bottom = box.y + box.height
  return { x, y, width: (right > w ? Math.ceil(right) + 8 : w) - x,
    height: (bottom > h ? Math.ceil(bottom) + 8 : h) - y }
}

// Fit the visible artwork, independent of the editor origin and component bounds.
export function previewFrame(box: Box, viewportWidth: number, viewportHeight: number) {
  const maxWidth = Math.max(1, Math.min(1440, viewportWidth * 0.92) - 2)
  const maxHeight = Math.max(1, viewportHeight * 0.94 - 64)
  const padding = Math.min(48, Math.max(24, Math.min(maxWidth, maxHeight) * 0.06),
    maxWidth / 4, maxHeight / 4)
  // Limit magnification for small controls. A horizontal or vertical line has one zero dimension.
  const scale = Math.min(2.5, (maxWidth - padding * 2) / Math.max(1, box.width),
    (maxHeight - padding * 2) / Math.max(1, box.height))
  const width = Math.min(maxWidth, Math.max(320, box.width * scale + padding * 2))
  const height = Math.min(maxHeight, Math.max(180, box.height * scale + padding * 2))
  const w = width / scale
  const h = height / scale
  return {
    width, height,
    viewBox: { x: box.x + (box.width - w) / 2, y: box.y + (box.height - h) / 2, width: w, height: h },
  }
}
