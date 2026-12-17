// Shared field selection and conversion used by the SVG controls.
export { extractPath, applyTransform, formatValueMapText, parseValueMapText } from '../../data/values.js'

export function hasSourcePayload(payloads: Record<string, unknown> | undefined, id: string) {
  // Vue tracks `in` even before the first response creates the key. Object.hasOwn alone doesn't.
  return !!payloads && id in payloads && Object.hasOwn(payloads, id)
}
