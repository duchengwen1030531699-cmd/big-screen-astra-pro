import type { Control, SymbolKind } from './controls'
import type { Gauge } from './project'

export type Tool = 'select' | 'pan' | 'rect' | 'circle' | 'ellipse' | 'line' | 'text' | 'value' | 'progress' | 'semaphore' | 'pipe' | 'route' | `library:${string}` | `open:${string}` | SymbolKind

export type AlignAction = 'left' | 'center-x' | 'right' | 'top' | 'center-y' | 'bottom'
export type DistributeAction = 'horizontal' | 'vertical'
export type BgImageFit = 'contain' | 'cover' | 'stretch'

export interface GeometryPatch {
  x?: number
  y?: number
  width?: number
  height?: number
  angle?: number
}

export interface Selection {
  id: string
  ids?: string[]
  count?: number
  kind: string
  type?: string
  stroke?: string
  strokeWidth?: number
  opacity?: number
  fontSize?: number
  text?: string
  fill?: string
  locked?: boolean
  editable: boolean
  x?: number
  y?: number
  width?: number
  height?: number
  angle?: number
  isGroup?: boolean
}

export interface CanvasFrame {
  load(content: string, width: number, height: number, background: string, bgImage?: string, bgImageFit?: BgImageFit): string
  snapshot(): string
  tool(mode: Tool): void
  setText(text: string): void
  setFill(color: string): void
  setPipe(options: Record<string, unknown>): void
  style(name: 'stroke' | 'stroke-width' | 'opacity' | 'font-size', value: string): void
  setGeometry(patch: GeometryPatch): void
  align(action: AlignAction): void
  distribute(action: DistributeAction): void
  groupSelected(): void
  ungroupSelected(): void
  setBackground(color: string, bgImage?: string, bgImageFit?: BgImageFit): void
  elements(): { id: string; kind: string; type?: string; text?: string; locked?: boolean }[]
  select(id: string): void
  reorderLayer(id: string, action: 'front' | 'back' | 'forward' | 'backward'): void
  moveLayer(sourceId: string, targetId: string, position: 'above' | 'below'): void
  move(dx: number, dy: number): void
  remove(): void
  undo(): void
  redo(): void
  setZoom(scale: number): void
  fitToViewport(): void
  setSize(width: number, height: number): void
  setGridSnap(enabled: boolean, size?: number): void
  insertAt(tool: Tool, clientX: number, clientY: number): void
  syncPreviews(controls: Record<string, Control>, items: Record<string, Gauge>): void
  onSelection?: (selection: Selection | null) => void
  onChange?: () => void
  onTool?: (tool: Tool) => void
  onZoom?: (scale: number) => void
  onAutoFit?: (active: boolean) => void
  onClone?: (pairs: { fromId: string; toId: string }[]) => void
}
