import type { Control } from '../controls'
import type { Gauge } from '../project'
import { extractPath } from '../../data/values.js'

export type PreviewControl = Omit<Control, 'fixed' | 'powerFixed' | 'alarmFixed'> & {
  fixed?: unknown
  powerFixed?: unknown
  alarmFixed?: unknown
}

// Overlay readings on a transient copy. Only the original controls are saved.
export function previewControls(controls: Record<string, Control>, items: Record<string, Gauge>,
  payloads: Record<string, unknown>): Record<string, PreviewControl> {
  const result: Record<string, PreviewControl> = { ...controls }
  function read(id?: string, field?: string) {
    if (!id || !field) return undefined
    return extractPath(payloads[id], field)
  }
  for (const id of new Set([...Object.keys(controls), ...Object.keys(items)])) {
    const cfg = controls[id] ?? {}
    const property = items[id]?.property ?? cfg.rules
    const value = property?.variableId || cfg.tag ? undefined : read(cfg.sourceId, cfg.field)
    const power = read(cfg.powerSourceId, cfg.powerField)
    const alarm = property?.alarmId ? undefined : read(property?.alarmSourceId, property?.alarmField)
    if (value === undefined && power === undefined && alarm === undefined) continue
    result[id] = {
      ...cfg,
      fixed: value === undefined ? cfg.fixed : value,
      powerFixed: power === undefined ? cfg.powerFixed : power,
      alarmFixed: alarm === undefined || alarm === '' ? cfg.alarmFixed : alarm,
    }
  }
  return result
}
