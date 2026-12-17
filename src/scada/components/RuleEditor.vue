<script setup lang="ts">
import { computed } from 'vue'
import type { DataSource, GaugeAction, GaugeEvent, ValueRange, tagOptions, View } from '../project'
import { actionNames, eventActions, eventNames, key, supportedEvent, type Property } from '../library/rules'
import { tbSymbolMeta } from '../library/tb-scada'

const viewActions = ['onpage', 'ondialog', 'onwindow']
const props = defineProps<{ kind: string; type?: string; property: Property; tags: ReturnType<typeof tagOptions>; views: View[]; dataSources?: DataSource[] }>()
const emit = defineEmits<{ patch: [change: Property] }>()
const ranges = computed(() => (Array.isArray(props.property.ranges) ? props.property.ranges : []))
const actions = computed(() => (Array.isArray(props.property.actions) ? props.property.actions : []))
const events = computed(() => (Array.isArray(props.property.events) ? props.property.events : []))
const actionTypes = computed(() => {
  if (props.kind === 'pipe') {
    return { clockwise: '正向流动', anticlockwise: '反向流动', stop: '停止流动', hidecontent: '隐藏流体', blink: '闪烁' }
  }
  if (tbSymbolMeta(props.type)?.hasFluid) {
    return {
      ...Object.fromEntries(Object.entries(actionNames).filter(([id]) => !['rotate', 'downup'].includes(id))),
      clockwise: '正向流动',
      anticlockwise: '反向流动',
      stop: '停止流动',
    }
  }
  return Object.fromEntries(Object.entries(actionNames).filter(([id]) => id !== 'hidecontent'))
})

const numberFields: Record<string, Record<string, [string, number]>> = {
  blink: { interval: ['间隔 (ms)', 500] },
  clockwise: { duration: ['周期 (ms)', 1200] },
  anticlockwise: { duration: ['周期 (ms)', 1200] },
  downup: { duration: ['周期 (ms)', 1200] },
  rotate: { minAngle: ['起始角度', 0], maxAngle: ['结束角度', 90], delay: ['过渡 (ms)', 0] },
  move: { toX: ['目标 X', 0], toY: ['目标 Y', 0], duration: ['过渡 (ms)', 100] },
  moveByTags: { valueMin: ['值下限', 0], valueMax: ['值上限', 100], positionMin: ['起点', 0], positionMax: ['终点', 100], duration: ['过渡 (ms)', 100] },
}
const blinkColors = { fillA: '填充 A', fillB: '填充 B', strokeA: '描边 A', strokeB: '描边 B' }

function value(e: Event) {
  return (e.target as HTMLInputElement).value
}
function patchRange(i: number, patch: ValueRange) {
  const list = [...ranges.value]
  list[i] = { ...list[i], ...patch }
  emit('patch', { ranges: list })
}
function patchAction(i: number, patch: Partial<GaugeAction>) {
  const list = [...actions.value]
  list[i] = { followControl: !list[i]?.variableId && !list[i]?.field, ...list[i], ...patch }
  emit('patch', { actions: list })
}
function patchEvent(i: number, patch: Partial<GaugeEvent>) {
  const list = [...events.value]
  if (patch.action === 'onSetValue') patch.action = 'studioSet'
  if (patch.action === 'onToggleValue') patch.action = 'studioToggle'
  list[i] = { ...list[i], ...patch }
  if (key(list[i].type) === 'onLoad' && key(list[i].action) === 'onpage') {
    list[i] = { ...list[i], action: 'emit', actparam: '' }
  }
  emit('patch', { events: list })
}
function addRange() {
  const list = [...ranges.value]
  if (props.kind === 'value' && !list.length) list.push({ type: 1 })
  list.push({ type: 'range', min: 0, max: 100, color: '#16a37c' })
  emit('patch', { ranges: list })
}
</script>

<template>
  <div class="rules">
    <section class="rule-section">
      <h3>位掩码</h3>
      <label>按位与，0 表示原值<input class="native-input" type="number" min="0" :value="property.bitmask || 0" @change="emit('patch', { bitmask: +value($event) })" /></label>
    </section>

    <section class="rule-section">
      <h3>报警变色</h3>
      <div class="rule-stack">
        <select
          v-if="tags.length || property.alarmId"
          class="native-select"
          aria-label="报警点位"
          :value="property.alarmId || ''"
          @change="emit('patch', { alarmId: value($event), alarmSrc: undefined })"
        >
          <option value="">使用业务字段</option>
          <option v-if="property.alarmId && !tags.some(t => t.id === property.alarmId)" :value="property.alarmId">{{ property.alarmId }}</option>
          <option v-for="t in tags" :key="t.id" :value="t.id">{{ t.device }} / {{ t.name }}</option>
        </select>

        <template v-if="!property.alarmId">
          <template v-if="dataSources?.length || property.alarmSourceId">
            <label for="alarm-source">报警数据源</label>
            <select
              id="alarm-source"
              class="native-select"
              :value="property.alarmSourceId || ''"
              @change="emit('patch', { alarmSourceId: value($event) || undefined })"
            >
              <option value="">默认 / 宿主推送</option>
              <option v-if="property.alarmSourceId && !dataSources?.some(s => s.id === property.alarmSourceId)" :value="property.alarmSourceId">{{ property.alarmSourceId }}</option>
              <option v-for="s in dataSources" :key="s.id" :value="s.id">{{ s.name }} ({{ s.id }})</option>
            </select>
          </template>
          <input
            class="native-input"
            aria-label="报警业务字段"
            list="alarm-field-suggestions"
            :value="property.alarmField"
            placeholder="报警字段，非零时变色"
            @input="emit('patch', { alarmField: value($event).trim() })"
          />
          <datalist id="alarm-field-suggestions">
            <option v-for="f in dataSources?.find(s => s.id === property.alarmSourceId)?.sampleFields ?? []" :key="f" :value="f" />
          </datalist>
        </template>

        <small v-if="tbSymbolMeta(props.type)?.hasAlarmBadges">0 正常，1/true 显示红色严重告警标志，2/warning 显示黄色警告标志。</small>
        <label class="color-line">报警颜色<input type="color" :value="property.alarmColor || '#dc2626'" @input="emit('patch', { alarmColor: value($event) })" /></label>
      </div>
    </section>

    <h3>
      数值区间
      <button type="button" class="link-btn" @click="addRange">添加区间</button>
    </h3>
    <template v-for="(r, i) in ranges" :key="i">
      <div v-if="r && (r.min != null || r.max != null)" class="rule">
        <div class="pair">
          <label>下限<input class="native-input" type="number" :value="r.min" @change="patchRange(i, { min: +value($event) })" /></label>
          <label>上限<input class="native-input" type="number" :value="r.max" @change="patchRange(i, { max: +value($event) })" /></label>
          <label class="color-line">{{ kind === 'pipe' ? '管体' : '填充' }}<input type="color" :value="r.color || '#16a37c'" @input="patchRange(i, { color: value($event) })" /></label>
          <label class="color-line">{{ kind === 'pipe' ? '流体' : '描边' }}<input type="color" :value="r.stroke || '#254465'" @input="patchRange(i, { stroke: value($event) })" /></label>
        </div>
        <label v-if="kind === 'progress'">单位<input class="native-input" :value="r.text" @input="patchRange(i, { text: value($event) })" /></label>
        <small v-if="Number(r.min) > Number(r.max)">下限应小于或等于上限</small>
        <button type="button" class="danger-link" @click="emit('patch', { ranges: ranges.filter((_, j) => i !== j) })">移除区间</button>
      </div>
    </template>

    <h3>
      动态效果
      <button type="button" class="link-btn" @click="patchAction(actions.length, { type: 'clockwise', range: { min: 1, max: 100 } })">添加效果</button>
    </h3>
    <div v-for="(a, i) in actions" :key="i" class="rule">
      <template v-if="a && Object.hasOwn(actionNames, key(a.type))">
        <select
          class="native-select"
          aria-label="效果类型"
          :value="key(a.type)"
          @change="patchAction(i, { type: value($event), options: value($event) === 'blink' ? { fillA: '#16a37c', fillB: '#e05244' } : {} })"
        >
          <option v-for="(title, id) in actionTypes" :key="id" :value="id">{{ title }}</option>
        </select>
        <select
          v-if="tags.length || a.variableId"
          class="native-select"
          aria-label="效果点位"
          :value="a.followControl ? '' : a.variableId || ''"
          @change="patchAction(i, { variableId: value($event), followControl: !value($event), variableSrc: undefined, field: '' })"
        >
          <option value="">跟随控件数据</option>
          <option v-if="a.variableId && !tags.some(t => t.id === a.variableId)" :value="a.variableId">{{ a.variableId }}</option>
          <option v-for="t in tags" :key="t.id" :value="t.id">{{ t.device }} / {{ t.name }}</option>
        </select>
        <input
          v-if="!a.variableId || a.followControl"
          class="native-input"
          aria-label="效果业务字段"
          :value="a.field"
          placeholder="默认跟随控件数据"
          @input="patchAction(i, { field: value($event).trim(), followControl: !value($event).trim(), variableId: undefined })"
        />
        <div v-if="key(a.type) !== 'moveByTags'" class="pair">
          <label v-for="k in (['min', 'max'] as const)" :key="k">
            {{ k === 'min' ? '触发下限' : '触发上限' }}
            <input class="native-input" type="number" :value="a.range?.[k]" @change="patchAction(i, { range: { ...a.range, [k]: +value($event) } })" />
          </label>
        </div>
        <select
          v-if="key(a.type) === 'moveByTags'"
          class="native-select"
          aria-label="移动方向"
          :value="a.options?.axis ?? 'x'"
          @change="patchAction(i, { options: { ...a.options, axis: value($event) } })"
        >
          <option value="x">水平</option>
          <option value="y">垂直</option>
        </select>
        <div v-if="key(a.type) === 'blink'" class="pair">
          <label v-for="(title, id) in blinkColors" :key="id" class="color-line">
            {{ title }}
            <input type="color" :value="a.options?.[id] || '#254465'" @input="patchAction(i, { options: { ...a.options, [id]: value($event) } })" />
          </label>
        </div>
        <div class="pair">
          <label v-for="([title, fallback], id) in numberFields[key(a.type)]" :key="id">
            {{ title }}
            <input class="native-input" type="number" :value="a.options?.[id] ?? fallback" @change="patchAction(i, { options: { ...a.options, [id]: +value($event) } })" />
          </label>
          <label>效果位掩码<input class="native-input" type="number" min="0" :value="a.bitmask || 0" @change="patchAction(i, { bitmask: +value($event) })" /></label>
        </div>
      </template>
      <small v-else>保留旧效果 {{ a?.type }}</small>
      <button type="button" class="danger-link" @click="emit('patch', { actions: actions.filter((_, j) => i !== j) })">移除效果</button>
    </div>

    <h3>
      事件
      <button type="button" class="link-btn" @click="patchEvent(events.length, { type: 'click', action: views.length ? 'onpage' : 'message' })">添加事件</button>
    </h3>
    <div v-for="(e, i) in events" :key="i" class="rule">
      <template v-if="supportedEvent(e)">
        <select class="native-select" aria-label="触发事件" :value="key(e.type)" @change="patchEvent(i, { type: value($event) })">
          <option v-for="(title, id) in eventNames" :key="id" :value="id">{{ title }}</option>
        </select>
        <select class="native-select" aria-label="事件动作" :value="key(e.action)" @change="patchEvent(i, { action: value($event), actparam: '', actoptions: {} })">
          <option v-for="(title, id) in eventActions" :key="id" :disabled="(key(e.type) === 'onLoad' && id === 'onpage') || (!views.length && viewActions.includes(id))" :value="id">{{ title }}</option>
        </select>
        <small v-if="!views.length">当前组件为单画面模式，暂无可跳转的其他画面。</small>
        <select
          v-if="viewActions.includes(key(e.action))"
          :disabled="!views.length"
          class="native-select"
          aria-label="事件目标画面"
          :value="e.actparam || ''"
          @change="patchEvent(i, { actparam: value($event) })"
        >
          <option value="">{{ views.length ? '请选择画面' : '暂无其他画面' }}</option>
          <option v-for="v in views" :key="v.id" :value="v.id">{{ v.name }}</option>
        </select>
        <template v-else>
          <label v-if="['onSetValue', 'onToggleValue'].includes(key(e.action))">
            本地字段
            <input
              class="native-input"
              :value="e.actoptions?.field ?? e.actoptions?.variable?.variableId ?? e.actoptions?.variableId"
              placeholder="默认使用当前字段"
              @input="patchEvent(i, { actoptions: { ...e.actoptions, field: value($event).trim() } })"
            />
          </label>
          <label v-if="!['onToggleValue', 'onclose'].includes(key(e.action))">
            {{ key(e.action) === 'message' ? '消息（支持 {value}）' : key(e.action) === 'emit' ? '业务事件名' : '设置值' }}
            <input class="native-input" :value="e.actparam" @input="patchEvent(i, { actparam: value($event) })" />
          </label>
        </template>
      </template>
      <small v-else>保留旧事件 {{ e?.action }}，不执行</small>
      <button type="button" class="danger-link" @click="emit('patch', { events: events.filter((_, j) => i !== j) })">移除事件</button>
    </div>
  </div>
</template>

<style scoped>
.rules,
.rule,
.rule-stack {
  display: grid;
  gap: 8px;
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}

.rule {
  padding: 10px;
  background: var(--scada-surface-soft);
  border: 1px solid var(--scada-border-soft);
  border-radius: 6px;
}


.rule-section label {
  display: grid;
  gap: 4px;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--scada-text-secondary);
}

h3 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 6px 0 0;
  padding-top: 10px;
  border-top: 1px solid var(--scada-border-soft);
  font-size: 13px;
  font-weight: 600;
  color: var(--scada-text);
}

.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  align-items: center;
}

.pair label,
.rule > label {
  display: grid;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--scada-text-secondary);
}

.color-line {
  display: flex !important;
  align-items: center;
  justify-content: space-between;
}

input[type="color"] {
  width: 36px;
  height: 28px;
  padding: 2px;
  border: 1px solid var(--scada-border);
  border-radius: 5px;
  background: var(--scada-surface);
  cursor: pointer;
}

.link-btn,
.danger-link {
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  padding: 2px 6px;
  border: none;
  border-radius: 4px;
  background: transparent;
}

.link-btn {
  color: var(--scada-primary);
}

.link-btn:hover {
  background: var(--scada-bg-strong);
}

.danger-link {
  justify-self: end;
  color: var(--scada-danger);
}

.danger-link:hover {
  background: #fef2f2;
}

small {
  color: var(--scada-warning);
  font-size: 12px;
}
</style>
