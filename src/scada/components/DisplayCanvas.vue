<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, watch, watchEffect } from 'vue'
import { useScadaStore } from '../store'
import { isSvgView, tagOptions, type GaugeEvent, type Gauge, type Project, type View, type ValueTransform } from '../project'
import { colorPart, controlKind, labels, canConfigure, type Control } from '../controls'
import { effects, key, masked, supportedEvent, unsupported as hasUnsupported } from '../library/rules'
import { applyTransform, extractPath, hasSourcePayload } from '../library/datasource'
import { injectSources } from '../../data/runtime.js'
import { tbSymbolMeta } from '../library/tb-scada'
import { previewFrame } from '../canvas/layout'
import { renderSvg } from '../svg'

const props = withDefaults(
  defineProps<{
    view: View
    project?: Project | null
    present?: boolean
    nested?: boolean
    fitContent?: boolean
    fill?: boolean
    interactive?: boolean
    sharedFields?: Map<string, unknown>
  }>(),
  {
    interactive: true,
  },
)
const emit = defineEmits<{ frame: [size: { width: number; height: number }]; navigate: [id: string]; close: []; field: [id: string, value: unknown]; action: [detail: Record<string, unknown>] }>()
const view = computed(() => props.view)

const store = useScadaStore()
const activeProject = computed(() => props.project ?? store.current.value)
const fields = shallowRef(new Map<string, unknown>())
const sourceOverrides = shallowRef(new Map<string, unknown>())
const { runtime: sourceRuntime, catalog: sourceCatalog } = injectSources()
watch(() => Object.entries(sourceRuntime?.payloads || {}), (next, previous = []) => {
  const changed = new Set(next.filter(([id, value]) => previous.find(([oldId]) => oldId === id)?.[1] !== value).map(([id]) => id))
  if (!changed.size) return
  const overrides = new Map(sourceOverrides.value)
  for (const key of overrides.keys()) if (changed.has(key.split('::')[0])) overrides.delete(key)
  if (overrides.size !== sourceOverrides.value.size) sourceOverrides.value = overrides
})
const infoAlert = ref<{ title: string; content: string } | null>(null)

function showInfoAlert(title: string, content: string) {
  infoAlert.value = { title, content }
}

function sendAction(detail: Record<string, unknown>) {
  emit('action', detail)
}

const dialog = shallowRef<View>()
const floating = ref(false)
const data = computed(() => props.sharedFields ?? fields.value)
function setField(id: string, value: unknown) {
  if (props.sharedFields) emit('field', id, value)
  else fields.value = new Map(fields.value).set(id, value)
}
const stage = ref<HTMLElement>()
const error = ref('')
const nodes = shallowRef(new Map<string, Element>())
const options = computed(() => tagOptions(activeProject.value))
const tagsById = computed(() => new Map(options.value.map((tag) => [tag.id, tag])))
const aliases = computed(() => {
  const result = new Map<string, string>()
  for (const tag of options.value) {
    for (const alias of tag.legacy) if (!result.has(alias)) result.set(alias, tag.id)
  }
  return result
})
const items = computed(() => Object.values(view.value?.items ?? {}))
const unsupported = computed(() => items.value.filter(hasUnsupported).length)
function visible(element?: Element) {
  for (let node = element; node; node = node.parentElement ?? undefined) {
    if (node.getAttribute('visibility') === 'hidden' || node.getAttribute('display') === 'none') return false
    if (node instanceof SVGElement && (node.style.visibility === 'hidden' || node.style.display === 'none')) return false
  }
  return !!element
}

function resolveTag(id?: string, src?: string) {
  if (!id || tagsById.value.has(id)) return id
  return aliases.value.get((src ? src + '^~^' : '') + id) ?? aliases.value.get(id) ?? id
}

const bindings = computed(() => {
  const result = []
  for (const [id, el] of nodes.value) {
    const item = view.value.items?.[id]
    const cfg: Control = view.value.svgControls?.[id] ?? {}
    if (!(el instanceof SVGElement) || !canConfigure(el) || !visible(el)) continue
    const kind = controlKind(el)
    if (!item && !view.value.svgControls?.[id] && !tbSymbolMeta(el.getAttribute('type') ?? undefined) && !['value', 'bar', 'pump', 'valve', 'lamp', 'progress', 'semaphore'].includes(kind)) continue
    const property = item?.property ?? cfg.rules ?? {}
    const range = property.ranges?.[0]
    const part = colorPart(el, kind)
    const actions = Array.isArray(property.actions) ? property.actions.filter(Boolean) : []
    const events = Array.isArray(property.events) ? property.events.filter(supportedEvent) : []
    result.push({
      id,
      el,
      kind,
      cfg,
      property,
      part,
      original: part?.getAttribute('fill'),
      events,
      effects: effects(el, part, kind, property),
      extra: actions.map((a) => resolveTag(a.variableId, a.variableSrc)),
      alarm: resolveTag(property.alarmId, property.alarmSrc),
      value: resolveTag(property.variableId || cfg.tag, property.variableSrc),
      unit: resolveTag(range?.textId),
      digits: resolveTag(range?.fractionDigitsId),
    })
  }
  return result
})
function tagValue(id: string) {
  if (data.value.has(id)) return data.value.get(id)
  return tagsById.value.get(id)?.initial
}
function formatValue(value: unknown, property?: Gauge['property'], unitId?: string, digitsId?: string) {
  if (value === undefined || value === null) return '—'
  const firstRange = Array.isArray(property?.ranges) ? property.ranges[0] : undefined
  const digits = (digitsId ? tagValue(digitsId) : undefined) ?? property?.fractionDigits ?? firstRange?.fractionDigits
  const unit = (unitId ? tagValue(unitId) : undefined) ?? property?.unit ??
    ([1, '1', 'output', 'unit'].includes(firstRange?.type ?? '') ? firstRange?.text : '')
  let text = typeof value === 'boolean' ? String(Number(value)) : String(value)
  const number = typeof value === 'boolean' ? Number(value) : Number(text)
  const decimals = Number(digits)
  if (digits != null && digits !== '' && text.trim() && Number.isFinite(number) &&
    Number.isInteger(decimals) && decimals >= 0 && decimals <= 20) text = number.toFixed(decimals)
  return unit != null && unit !== '' ? text + ' ' + String(unit) : text
}

watch(
  [stage, view],
  ([container, entry], _, onCleanup) => {
    dialog.value = undefined
    nodes.value = new Map()
    error.value = ''
    if (container && entry && isSvgView(entry)) {
      try {
        nodes.value = renderSvg(container, entry)
        const svg = container.firstElementChild
        if (props.fitContent && svg instanceof SVGSVGElement) {
          // Measure after bindings render. Keep the frame stable during live data updates.
          const fit = () => {
            if (!svg.isConnected) return
            const bounds = svg.getBBox()
            if (!bounds.width && !bounds.height) return
            const { width, height, viewBox } = previewFrame(bounds, window.innerWidth, window.innerHeight)
            svg.setAttribute('viewBox', [viewBox.x, viewBox.y, viewBox.width, viewBox.height].join(' '))
            emit('frame', { width, height })
          }
          nextTick(fit)
          window.addEventListener('resize', fit)
          onCleanup(() => window.removeEventListener('resize', fit))
        }
      } catch {
        container.replaceChildren()
        error.value = '无法显示该画面的 SVG 内容。'
      }
    }
  },
  { flush: 'post' },
)

type Binding = (typeof bindings.value)[number]

function readChannel(
  sourceId: string | undefined,
  field: string | undefined,
  fallback: unknown,
  transform?: ValueTransform,
  localOverrideKey?: string,
) {
  if (sourceId && field) {
    const oKey = `${sourceId}::${field}`
    if (sourceOverrides.value.has(oKey)) return sourceOverrides.value.get(oKey)
    let rawVal: unknown = undefined
    if (hasSourcePayload(sourceRuntime?.payloads, sourceId)) {
      rawVal = extractPath(sourceRuntime.payloads[sourceId], field)
    } else if (data.value.has(oKey)) {
      rawVal = data.value.get(oKey)
    } else if (data.value.has(`${sourceId}.${field}`)) {
      rawVal = data.value.get(`${sourceId}.${field}`)
    }
    return applyTransform(rawVal === undefined ? fallback : rawVal, transform)
  }
  if (field && data.value.has(field)) return applyTransform(data.value.get(field), transform)
  if (localOverrideKey && data.value.has(localOverrideKey)) return data.value.get(localOverrideKey)
  return applyTransform(fallback, transform)
}

function read(binding: Binding) {
  if (binding.value) return applyTransform(tagValue(binding.value), binding.cfg.transform)
  const { fixed, field, sourceId, transform } = binding.cfg
  const fallback = fixed != null && fixed !== ''
    ? fixed
    : binding.kind === 'progress' ? 50
      : binding.kind === 'semaphore' ? 1
        : binding.kind === 'bar' ? 60
          : ['lamp', 'pump', 'valve'].includes(binding.kind) ? 1
            : undefined
  if (sourceId && field) {
    return readChannel(sourceId, field, fixed != null && fixed !== '' ? fixed : undefined, transform)
  }
  if (field) {
    if (data.value.has(field)) return applyTransform(data.value.get(field), transform)
    if (fixed == null && binding.kind !== 'text') return undefined
  }
  const localKey = '__el__:' + binding.id
  if (!binding.value && !field && data.value.has(localKey)) return data.value.get(localKey)
  if (fixed != null) return fixed === '' ? undefined : applyTransform(fixed, transform)
  return fallback
}

function readPower(binding: Binding) {
  const { powerSourceId, powerField, powerFixed, powerTransform } = binding.cfg
  return readChannel(
    powerSourceId,
    powerField,
    powerFixed === '' ? undefined : powerFixed,
    powerTransform,
    !powerField ? '__el_power__:' + binding.id : undefined,
  )
}

watchEffect(() => {
  for (const binding of bindings.value) {
    const { kind, cfg, part, original, el, property, unit, digits, value } = binding
    const source = read(binding)
    const raw = property.bitmask ? masked(source, property.bitmask) : source
    const boundText = kind === 'text' && (value || (cfg.field &&
      (data.value.has(cfg.field) || (cfg.sourceId && hasSourcePayload(sourceRuntime?.payloads, cfg.sourceId)))))
    if (kind === 'value' || boundText) {
      const text = el.localName === 'text' ? el : el.querySelector('text')
      if (text) text.textContent = formatValue(raw, property, unit, digits)
    } else if (kind === 'bar' && part) {
      const width = Number(el.firstElementChild?.getAttribute('width')) || 180
      const ratio = Math.max(0, Math.min(1, Number(raw) / (cfg.max || 100)))
      part.setAttribute('width', String(Number.isFinite(ratio) ? width * ratio : 0))
    } else if (part && ['rect', 'circle', 'ellipse', 'pump', 'valve', 'lamp'].includes(kind) && (raw != null || value || (kind !== 'text' && cfg.field))) {
      const number = raw === 'true' ? 1 : raw === 'false' ? 0 : Number(raw)
      if (!Number.isFinite(number) || number < (cfg.threshold ?? 1)) part.setAttribute('fill', '#9baabd')
      else if (original) part.setAttribute('fill', original)
      else part.removeAttribute('fill')
    }
    const unitVal = (unit ? tagValue(unit) : undefined) ?? property.unit ??
      ([1, '1', 'output', 'unit'].includes(property.ranges?.[0]?.type ?? '') ? property.ranges?.[0]?.text : undefined)
    const digitsVal = (digits ? tagValue(digits) : undefined) ?? property.fractionDigits ?? property.ranges?.[0]?.fractionDigits
    const liveAlarm = binding.alarm
      ? tagValue(binding.alarm)
      : property.alarmSourceId && property.alarmField
        ? readChannel(property.alarmSourceId, property.alarmField, undefined)
        : property.alarmField && data.value.has(property.alarmField)
          ? data.value.get(property.alarmField)
          : undefined
    const alarm = liveAlarm !== undefined && liveAlarm !== '' ? liveAlarm : cfg.alarmFixed
    binding.effects.update(
      masked(raw),
      alarm,
      (action) => {
        const id = resolveTag(action.variableId, action.variableSrc)
        if (id) return tagValue(id)
        if (!action.field) return raw
        if (data.value.has(action.field)) return data.value.get(action.field)
        return readChannel(cfg.sourceId, action.field, undefined)
      },
      {
        raw,
        power: readPower(binding),
        alarm,
        title: cfg.title,
        min: cfg.min,
        max: cfg.max,
        unit: unitVal != null && unitVal !== '' ? String(unitVal) : undefined,
        digits: digitsVal,
      },
    )
  }
})

function activate(binding: Binding) {
  const { cfg, kind, id, el } = binding
  if (cfg.action === 'navigate' && cfg.destination && activeProject.value?.hmi.views.some((v) => v.id === cfg.destination && isSvgView(v))) {
    emit('navigate', cfg.destination)
    return
  }
  if (cfg.action === 'toggle' && cfg.target && cfg.target !== id) {
    const target = nodes.value.get(cfg.target)
    if (target && canConfigure(target) && visible(target)) {
      target.classList.toggle('studio-hidden')
      return
    }
  }
  const value = read(binding) ?? (['text', 'button'].includes(kind) ? el.textContent?.trim() : null)
  const message = cfg.action === 'message' ? (cfg.message || '{value}').replaceAll('{value}', () => formatValue(value))
    : '未找到目标，请检查交互配置。'
  showInfoAlert(cfg.name || labels[kind], message)
}

function dispatch(binding: Binding, event: GaugeEvent) {
  const { cfg, id, kind } = binding
  const action = key(event.action)
  const param = String(event.actparam ?? '')
  const options = event.actoptions
  const current = read(binding)
  const alert = (message: string) => showInfoAlert(cfg.name || labels[kind], message)
  if (['onpage', 'ondialog', 'onwindow'].includes(action)) {
    const target = activeProject.value?.hmi.views.find((v) => isSvgView(v) && (v.id === param || v.name === param))
    if (!target) return alert('目标画面不存在。')
    if (action === 'onpage') emit('navigate', target.id)
    else if (!props.nested) {
      floating.value = action === 'onwindow'
      dialog.value = target
    }
  } else if (action === 'onclose') emit('close')
  else if (action === 'message') alert((param || '{value}').replaceAll('{value}', () => formatValue(current)))
  else if (action === 'emit') {
    sendAction({
        viewId: view.value.id,
        id,
        name: param,
        trigger: key(event.type),
        value: current,
    })
  } else if (action === 'onSetValue' || action === 'onToggleValue') {
    const field = options?.field || options?.variable?.variableId || options?.variableId || cfg.field || binding.value
    if (!field) return alert('请为事件配置本地字段。')
    const before = data.value.get(field) ?? tagsById.value.get(field)?.initial ?? (field === cfg.field ? current :
      bindings.value.find((b) => !b.value && b.cfg.field === field && b.cfg.fixed != null)?.cfg.fixed)
    const mask = options?.variable?.bitmask
    const fn = String(options?.function ?? '').replace('shapes.event-setvalue-', '')
    const next = action === 'onToggleValue' ? (mask ? Number(before) ^ mask : Number(masked(before)) ? 0 : 1)
      : fn === 'add' ? Number(before ?? 0) + Number(param) : fn === 'remove' ? Number(before ?? 0) - Number(param) : param
    setField(field, next)
  }
}

watch(bindings, (list, _, cleanup) => {
  const controller = new AbortController()
  const signal = controller.signal
  for (const binding of list) {
    const { el, cfg, kind, events } = binding
    const quick = ['message', 'toggle', 'navigate'].includes(cfg.action ?? '')
    const run = (trigger: string) => {
      if (trigger === 'click' && quick) activate(binding)
      for (const event of events) if (key(event.type) === trigger) dispatch(binding, event)
    }
    run('onLoad')

    const tbTargets = binding.effects.interactiveTargets()
    const hasExplicitClick = quick || events.some((e) => key(e.type) === 'click' && ['onSetValue', 'onToggleValue'].includes(key(e.action)))
    for (const target of tbTargets) {
      if (target.el === el && hasExplicitClick) continue
      target.el.classList.add('tb-sub-action')
      target.el.setAttribute('role', 'button')
      target.el.setAttribute('tabindex', '0')
      target.el.setAttribute('aria-label', target.label)
      const triggerTarget = (ev: Event) => {
        if (target.el !== el) ev.stopPropagation()
        if (target.channel === 'power') {
          const next = target.resolveNext(readPower(binding))
          if (cfg.powerSourceId && cfg.powerField) {
            sourceOverrides.value = new Map(sourceOverrides.value).set(`${cfg.powerSourceId}::${cfg.powerField}`, next)
          } else {
            const fieldKey = cfg.powerField || ('__el_power__:' + binding.id)
            setField(fieldKey, next)
          }
          sendAction({
              viewId: view.value.id,
              id: binding.id,
              name: target.actionName ?? 'tb-power',
              trigger: 'click',
              sourceId: cfg.powerSourceId || undefined,
              field: cfg.powerField || undefined,
              value: next,
          })
          return
        }
        const next = target.resolveNext(read(binding))
        if (!binding.value && cfg.sourceId && cfg.field) {
          sourceOverrides.value = new Map(sourceOverrides.value).set(`${cfg.sourceId}::${cfg.field}`, next)
        } else {
          const fieldKey = binding.value || cfg.field || ('__el__:' + binding.id)
          setField(fieldKey, next)
        }
        sendAction({
            viewId: view.value.id,
            id: binding.id,
            name: target.actionName ?? 'tb-switch',
            trigger: 'click',
            sourceId: !binding.value ? (cfg.sourceId || undefined) : undefined,
            field: binding.value || cfg.field || undefined,
            value: next,
        })
      }
      target.el.addEventListener('click', triggerTarget, { signal })
      target.el.addEventListener('keydown', (ev) => {
        if (ev instanceof KeyboardEvent && ['Enter', ' '].includes(ev.key)) {
          ev.preventDefault()
          triggerTarget(ev)
        }
      }, { signal })
    }

    if (!quick && !events.some((e) => key(e.type) !== 'onLoad')) continue
    el.setAttribute('role', 'button')
    el.setAttribute('tabindex', '0')
    el.setAttribute('aria-label', cfg.name || el.textContent?.trim() || labels[kind])
    el.classList.add('studio-action')
    for (const trigger of ['click', 'dblclick', 'mousedown', 'mouseup', 'mouseover', 'mouseout']) {
      const domName = trigger === 'mouseover' ? 'mouseenter' : trigger === 'mouseout' ? 'mouseleave' : trigger
      el.addEventListener(domName, () => run(trigger), { signal })
    }
    el.addEventListener('keydown', (event) => {
      if (event instanceof KeyboardEvent && ['Enter', ' '].includes(event.key)) {
        event.preventDefault()
        run(event.key === 'Enter' && events.some((e) => key(e.type) === 'enter') ? 'enter' : 'click')
      }
    }, { signal })
  }
  cleanup(() => {
    controller.abort()
    for (const binding of list) binding.effects.dispose()
  })
})

const usedNetworkSources = computed(() => {
  const needed = new Set<string>()
  for (const b of bindings.value) {
    if (b.cfg.sourceId) needed.add(b.cfg.sourceId)
    if (b.cfg.powerSourceId) needed.add(b.cfg.powerSourceId)
    if (b.property.alarmSourceId) needed.add(b.property.alarmSourceId)
  }
  return (sourceCatalog?.sources.value ?? []).filter((s: { id: string }) => needed.has(s.id))
})
</script>

<template>
  <section class="display-canvas" :class="{ present, 'is-fill': fill }">
    <div v-if="error" class="directory-empty" role="alert">{{ error }}</div>
    <div
      ref="stage"
      class="rendered-svg"
      :class="{ 'is-noninteractive': interactive === false }"
    />

    <div v-if="dialog" class="scada-native-backdrop" @click.self="dialog = undefined">
      <div
        class="scada-native-dialog"
        :class="{ 'is-floating': floating }"
        role="dialog"
        aria-modal="true"
        :aria-label="dialog.name"
      >
        <header class="scada-native-dialog-head">
          <strong>{{ dialog.name }}</strong>
          <button type="button" class="scada-native-close" aria-label="关闭" @click="dialog = undefined">×</button>
        </header>
        <div class="scada-native-dialog-body">
          <DisplayCanvas
            :view="dialog"
            :project="activeProject"
            nested
            :interactive="interactive"
            :shared-fields="data"
            @field="setField"
            @action="sendAction"
            @close="dialog = undefined"
            @navigate="(id) => { dialog = undefined; emit('navigate', id) }"
          />
        </div>
      </div>
    </div>

    <div v-if="infoAlert" class="scada-native-backdrop" @click.self="infoAlert = null">
      <div class="scada-native-alert" role="alertdialog" aria-modal="true" :aria-label="infoAlert.title">
        <strong>{{ infoAlert.title }}</strong>
        <p>{{ infoAlert.content }}</p>
        <button type="button" class="scada-native-alert-btn" @click="infoAlert = null">关闭</button>
      </div>
    </div>

    <footer
      v-if="!fill && !present && (store.imported.value || unsupported || usedNetworkSources.length)"
      class="monitor-foot"
    >
      <span v-if="store.imported.value">本地预览</span>
      <span v-if="unsupported">已保留 {{ unsupported }} 个旧控件或交互的配置，暂不运行。</span>
      <span
        v-for="src in usedNetworkSources"
        :key="src.id"
        class="source-status"
        :data-state="sourceRuntime?.statuses[src.id]?.state || 'waiting'"
      >
        {{ src.name || src.id }}：{{
          sourceRuntime?.statuses[src.id]?.state === 'ready'
            ? '正常'
            : sourceRuntime?.statuses[src.id]?.state === 'error'
              ? '异常 (' + sourceRuntime?.statuses[src.id]?.message + ')'
              : '连接中'
        }}
      </span>
    </footer>
  </section>
</template>

<style scoped>
.rendered-svg.is-noninteractive {
  pointer-events: none;
}

.scada-native-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2500;
  background: rgba(4, 10, 18, 0.72);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  padding: 20px;
}

.scada-native-dialog {
  width: min(960px, 90vw);
  max-height: 88vh;
  display: flex;
  flex-direction: column;
  background: #0f1d2e;
  border: 1px solid #1e344d;
  border-radius: 10px;
  color: #e2eef8;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
  overflow: hidden;
}

.scada-native-dialog.is-floating {
  width: min(560px, 88vw);
}

.scada-native-dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #1e344d;
  font-size: 14px;
}

.scada-native-close {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #9fb7d0;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.scada-native-close:hover {
  background: rgba(56, 189, 248, 0.14);
  color: #e2eef8;
}

.scada-native-dialog-body {
  padding: 14px 16px 16px;
  overflow: auto;
}

.scada-native-alert {
  width: min(400px, 90vw);
  padding: 18px 20px;
  background: #0f1d2e;
  border: 1px solid #1e344d;
  border-radius: 10px;
  color: #e2eef8;
  display: grid;
  gap: 10px;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
}

.scada-native-alert strong {
  font-size: 15px;
}

.scada-native-alert p {
  margin: 0;
  font-size: 13px;
  color: #a8c0d6;
  line-height: 1.5;
}

.scada-native-alert-btn {
  justify-self: end;
  padding: 6px 14px;
  border-radius: 6px;
  border: 0;
  background: #38bdf8;
  color: #06141f;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
</style>
