import type { Gauge, GaugeAction, GaugeEvent, ValueRange } from '../project'
import { nativeKind, validColor } from '../controls'
import { pipeDefaults } from './catalog'
import { createTbDriver, tbSymbolMeta } from './tb-scada'

export type Property = NonNullable<Gauge['property']>
export const actionNames: Record<string, string> = {
  hide: '隐藏', show: '显示', blink: '闪烁', clockwise: '顺时针旋转', anticlockwise: '逆时针旋转',
  stop: '停止动画', downup: '往复运动', rotate: '按值旋转', move: '移动到位置',
  moveByTags: '按值移动', hidecontent: '隐藏流体',
}
export const eventNames: Record<string, string> = {
  click: '单击', dblclick: '双击', mousedown: '按下', mouseup: '松开', mouseover: '移入', mouseout: '移出',
  enter: '回车', onLoad: '加载完成',
}
export const eventActions: Record<string, string> = {
  onpage: '切换画面', ondialog: '弹出画面', onwindow: '浮动画面', onclose: '关闭弹窗', onSetValue: '设置本地字段',
  onToggleValue: '切换本地字段', message: '弹出提示', emit: '通知业务页面',
}
export function key(value = '') {
  const name = String(value).replace(/^shapes\.(action|event)-/, '').replace('pipe.action-hide-content', 'hidecontent')
  if (name === 'studioSet') return 'onSetValue'
  if (name === 'studioToggle') return 'onToggleValue'
  return ['onSetValue', 'onToggleValue', 'onLoad', 'moveByTags'].find(k => k.toLowerCase() === name.toLowerCase()) ?? name
}
export function supportedEvent(e: GaugeEvent) {
  return !!e && !(key(e.type) === 'onLoad' && key(e.action) === 'onpage') && Object.hasOwn(eventNames, key(e.type)) && Object.hasOwn(eventActions, key(e.action))
}
export function unsupported(item: Gauge) {
  const p = item.property
  return !nativeKind(item.type) || (Array.isArray(p?.actions) && p.actions.some(a => !a || !Object.hasOwn(actionNames, key(a.type)))) ||
    (Array.isArray(p?.events) && p.events.some(e => !supportedEvent(e))) || !!p?.options?.imageAnimation
}
export function masked(value: unknown, mask?: number) {
  if (value == null || value === '') return undefined
  const raw = value === 'true' ? 1 : value === 'false' ? 0 : value
  return Number(mask) ? (Number(raw) & Number(mask) ? 1 : 0) : raw
}
const inRange = (n: number, r?: ValueRange) => Number.isFinite(n) && n >= Number(r?.min ?? -Infinity) && n <= Number(r?.max ?? Infinity)
const ratio = (n: number, low: number, high: number) => !Number.isFinite(n) || low === high ? 0 :
  Math.max(0, Math.min(1, (n - low) / (high - low)))
const duration = (ms: unknown, fallback: number) => Math.max(0, Math.min(60000, Number(ms) || fallback))

export function pipeStyle(el: Element, options: Property['options']) {
  const opts = { ...pipeDefaults, ...options }
  const size = (n: number) => String(Math.min(500, Math.max(1, Number(n) || 1)))
  for (const [prefix, color, width] of [['b',opts.border,opts.borderWidth],['p',opts.pipe,opts.pipeWidth],['c',opts.content,opts.contentWidth]] as const) {
    const path = el.querySelector('[id^="' + prefix + 'PIE_"]')
    if (!path) continue
    if (validColor(color)) path.setAttribute('stroke', color)
    path.setAttribute('stroke-width', size(width))
    if (prefix === 'c') path.setAttribute('stroke-dasharray', size(opts.contentSpace) + ' ' + size(opts.contentSpace))
  }
}

// Keep animation state per rendered instance. A data tick must not restart a running animation.
export function effects(el: SVGElement, part: Element | null, kind: string, p: Property) {
  const pipe = kind === 'pipe'
  if (pipe && p.options) pipeStyle(el, p.options)
  const content = el.querySelector<SVGElement>('[id^="cPIE_"]')
  const piston = el.querySelector('[id^="pm"]')
  const base = el.querySelector('[id^="A-GXP_"]') ?? el.firstElementChild
  let label = el.querySelector('[id^="V-GXP_"]') ?? el.querySelector('text')
  if (kind === 'progress' && base && !label) {
    // Legacy labels live in foreignObject, removed by the SVG sanitizer.
    label = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    label.setAttribute('x', String(Number(base.getAttribute('x')) + Number(base.getAttribute('width')) + 6))
    label.setAttribute('fill', '#172a46')
    label.setAttribute('stroke', 'none')
    el.append(label)
  }
  const ranges = Array.isArray(p.ranges) ? p.ranges.filter(r => r && (r.min != null || r.max != null)) : []
  const actions = Array.isArray(p.actions) ? p.actions.filter(Boolean) : []
  const animations = new Map<string, { signature: string; animation: Animation }>()
  const original = new Map<Element, Map<string, string>>()
  function paint(target: Element | null, name: string, color?: string) {
    if (!(target instanceof SVGElement)) return
    if (!original.has(target)) original.set(target, new Map())
    const styles = original.get(target)!
    if (!styles.has(name)) styles.set(name, target.style.getPropertyValue(name))
    target.style.setProperty(name, validColor(color) || styles.get(name)!)
  }
  function animate(slot: string, target?: Element | null, frames?: Keyframe[], ms = 1000, blink = false) {
    const current = animations.get(slot)
    const signature = JSON.stringify([frames, ms])
    if (current?.signature === signature) return
    current?.animation.cancel()
    animations.delete(slot)
    if (!target || !frames) return
    const steps = blink ? frames.map(frame => ({ ...frame, easing: 'steps(1, end)' })) : frames
    const animation = target.animate(steps, { duration: Math.max(100, ms), iterations: Infinity })
    animations.set(slot, { signature, animation })
  }
  const tbMeta = tbSymbolMeta(el.getAttribute('type') ?? undefined)
  const tbDriver = tbMeta ? createTbDriver(el, tbMeta.id) : null
  const tbFluid = !!tbMeta?.hasFluid
  const rootFill = (el.getAttribute('fill') ?? '').trim().toLowerCase()
  const rootStroke = (el.getAttribute('stroke') ?? '').trim()
  const isStrokeSymbol = kind === 'symbol' && !tbDriver && rootFill === 'none' && !!rootStroke
  const accentChildren = isStrokeSymbol
    ? Array.from(el.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, text')).filter(
        n => (n.getAttribute('fill') ?? '').trim().toLowerCase() === rootStroke.toLowerCase(),
      )
    : []
  const moving = actions.some(a => ['move','moveByTags'].includes(key(a.type)))
  const bounds = moving ? el.getBoundingClientRect() : null
  const root = el.ownerSVGElement?.getScreenCTM()
  const origin = bounds && root ? new DOMPoint(bounds.x, bounds.y).matrixTransform(root.inverse()) : new DOMPoint()
  const rotating = actions.some(a => tbFluid ? key(a.type) === 'rotate' : ['rotate','clockwise','anticlockwise'].includes(key(a.type)))
  if (rotating && !pipe) {
    // CSS rotate precedes the SVG transform. Keep placement outside the spin
    // so a translated pump turns around its own centre, not the canvas origin.
    const placement = el.getAttribute('transform')
    if (placement) {
      const wrapper = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      wrapper.setAttribute('transform', placement)
      el.before(wrapper)
      wrapper.append(el)
      el.removeAttribute('transform')
    }
    el.style.transformBox = 'fill-box'
    el.style.transformOrigin = 'center'
  }
  const showOnly = actions.some(a => key(a.type) === 'show') && !actions.some(a => key(a.type) === 'hide')
  function update(raw: unknown, alarm: unknown, getValue: (action: GaugeAction) => unknown,
      extra?: { min?: number; max?: number; unit?: string; digits?: unknown; raw?: unknown; power?: unknown; alarm?: unknown; title?: string }) {
    const value = Number(raw)
    const match = ranges.filter(r => inRange(value, r)).at(-1)
    const alarmActive = !!Number(masked(alarm))
    const hasColorRule = !!(ranges.length || p.alarmField || p.alarmId)
    const activeColor = hasColorRule ? validColor(alarmActive ? p.alarmColor || '#dc2626' : match?.color) : undefined
    if (!tbDriver && hasColorRule && part) {
      if (isStrokeSymbol) {
        const lineColor = validColor(alarmActive ? p.alarmColor || '#dc2626' : (match?.stroke || match?.color))
        paint(part, 'stroke', lineColor)
        for (const child of accentChildren) paint(child, 'fill', lineColor)
      } else {
        paint(part, pipe ? 'stroke' : 'fill', activeColor)
        paint(pipe ? content : part, 'stroke', match?.stroke)
      }
    }
    if (kind === 'progress' && base && part) {
      const low = ranges.length ? Math.min(...ranges.map(r => Number(r.min ?? 0))) : 0
      const high = ranges.length ? Math.max(...ranges.map(r => Number(r.max ?? 100))) : 100
      const height = Number(base.getAttribute('height')) || 128
      const filled = height * ratio(value, low, high)
      const y = Number(base.getAttribute('y')) + height - filled
      part.setAttribute('height', String(filled))
      part.setAttribute('y', String(y))
      if (label) {
        const unit = match?.text ?? ranges[0]?.text
        label.textContent = Number.isFinite(value) ? String(value) + (unit ? ' ' + unit : '') : '—'
        if (label.localName === 'text') label.setAttribute('y', String(Math.max(y + 5, Number(base.getAttribute('y')) + 12)))
      }
    }
    let hidden = showOnly, motion = '', speed = 1200, x = 0, y = 0, angle = 0, ms = 0
    let blink: GaugeAction['options']
    for (const action of actions) {
      const type = key(action.type)
      const n = Number(masked(getValue(action), action.bitmask))
      if (!Number.isFinite(n) || (type !== 'moveByTags' && !inRange(n, action.range))) continue
      const o = action.options ?? {}
      if (type === 'hide' || type === 'show') hidden = type === 'hide'
      if (type === 'blink') blink = o
      if (['clockwise','anticlockwise','stop','downup','hidecontent'].includes(type)) {
        motion = type
        speed = duration(o.duration, 1200)
      }
      if (type === 'rotate') {
        const min = Number(o.minAngle ?? 0)
        angle = min + (Number(o.maxAngle ?? 90) - min) * ratio(n, Number(action.range?.min ?? 0), Number(action.range?.max ?? 100))
        ms = duration(o.delay, 0)
      }
      if (type === 'move') {
        x = Number(o.toX ?? 0) - origin.x
        y = Number(o.toY ?? 0) - origin.y
        ms = duration(o.duration, 100)
      }
      if (type === 'moveByTags') {
        const min = Number(o.positionMin ?? 0)
        const pos = min + (Number(o.positionMax ?? 100) - min) * ratio(n, Number(o.valueMin ?? 0), Number(o.valueMax ?? 100))
        if (o.axis === 'y') y = pos - origin.y
        else x = pos - origin.x
        ms = duration(o.duration, 100)
      }
    }
    if (tbDriver) {
      tbDriver.update({
        raw: extra && 'raw' in extra ? extra.raw : raw,
        power: extra?.power,
        alarm: extra && 'alarm' in extra ? extra.alarm : alarm,
        alarmColor: validColor(p.alarmColor),
        rangeColor: validColor(match?.color),
        title: extra?.title,
        min: extra?.min,
        max: extra?.max,
        unit: extra?.unit ?? match?.text,
        digits: extra?.digits,
        color: activeColor,
        stroke: validColor(match?.stroke),
        flowMotion: motion,
        flowSpeed: speed,
      })
    }
    if (!actions.length) return
    el.classList.toggle('rule-hidden', hidden)
    content?.classList.toggle('rule-hidden', motion === 'hidecontent')
    if (rotating || moving) el.style.transition = 'translate ' + ms + 'ms linear, rotate ' + ms + 'ms linear'
    if (moving) el.style.translate = x + 'px ' + y + 'px'
    if (rotating && !pipe) el.style.rotate = angle + 'deg'
    const direction = motion === 'clockwise' ? 1 : motion === 'anticlockwise' ? -1 : 0
    if (direction && pipe) {
      const gap = parseFloat(content?.getAttribute('stroke-dasharray') ?? '') || 20
      animate('motion', content, [{strokeDashoffset: '0'}, {strokeDashoffset: String(-2 * gap * direction)}], speed)
    } else if (direction && !tbFluid) animate('motion', el, [{rotate:'0deg'}, {rotate: direction * 360 + 'deg'}], speed)
    else if (motion === 'downup') animate('motion', piston ?? el, [{translate:'0 0'}, {translate:'0 -25px'}, {translate:'0 0'}], speed)
    else animate('motion')
    for (const channel of ['fill', 'stroke']) {
      const a = validColor(String(blink?.[channel + 'A'] ?? ''))
      const b = validColor(String(blink?.[channel + 'B'] ?? ''))
      const attr = pipe ? 'stroke' : channel
      const target = pipe && channel === 'stroke' ? content : part
      animate(channel, target, a || b ? [a ? { [attr]: a } : {}, b ? { [attr]: b } : {}, a ? { [attr]: a } : {}] : undefined,
        duration(blink?.interval, 500) * 2, true)
    }
  }
  return {
    update,
    dispose: () => { animations.forEach(a => a.animation.cancel()); tbDriver?.dispose() },
    interactiveTargets: () => tbDriver?.getInteractiveTargets?.() ?? [],
  }
}
