<script setup>
import { ref, watch } from 'vue';
import { Database, Play, Save, Trash2, X } from 'lucide-vue-next';
import { createSource, sourceKinds, testSource } from '../../data/runtime.js';
import { useAstraContext } from '../../sdk/context.js';

const props = defineProps({
  source: { type: Object, required: true },
  isNew: { type: Boolean, default: false },
  variables: { type: Object, default: () => ({}) },
  usedIds: { type: Array, default: () => [] },
});
const emit = defineEmits(['save', 'delete', 'close']);
const ctx = useAstraContext();
const names = {
  static: '静态 JSON',
  http: 'HTTP',
  websocket: 'WebSocket',
  sql: 'SQL',
  host: '宿主推送',
};

const toDraft = (s) => ({
  ...createSource(s?.kind || 'http', s?.id),
  ...JSON.parse(JSON.stringify(s || {})),
  valueText: JSON.stringify(s?.value ?? [], null, 2),
  headersText: JSON.stringify(s?.headers || {}, null, 2),
  paramsText: JSON.stringify(s?.params || [], null, 2),
});

const draft = ref(toDraft(props.source));
const error = ref('');
const result = ref(null);
const testing = ref(false);

watch(
  () => props.source,
  (src) => {
    if (!src) return;
    draft.value = toDraft(src);
    error.value = '';
    result.value = null;
    testing.value = false;
  },
  { immediate: true }
);

function serialize(item) {
  const { valueText, headersText, paramsText, ...s } = item;
  if (!s.name.trim()) throw Error('请输入数据源名称');
  s.name = s.name.trim();
  if (s.kind === 'static') {
    try {
      s.value = JSON.parse(valueText);
    } catch {
      throw Error('静态 JSON 格式无效');
    }
  }
  if (s.kind === 'http') {
    try {
      s.headers = JSON.parse(headersText || '{}');
    } catch {
      throw Error('请求头 JSON 格式无效');
    }
    if (
      !s.headers ||
      typeof s.headers !== 'object' ||
      Array.isArray(s.headers) ||
      Object.values(s.headers).some((v) => typeof v !== 'string')
    )
      throw Error('请求头须为字符串值的 JSON 对象');
    if (!/^(https?:\/\/|\/(?!\/))/i.test(s.url.trim()))
      throw Error('请输入有效的 HTTP/HTTPS 或站内地址');
  }
  if (s.kind === 'websocket' && !/^wss?:\/\//i.test(s.url.trim()))
    throw Error('请输入有效的 WS/WSS 地址');
  if (s.kind === 'sql') {
    try {
      s.params = JSON.parse(paramsText || '[]');
    } catch {
      throw Error('SQL 参数 JSON 格式无效');
    }
    if (!Array.isArray(s.params) || !s.sql.trim()) throw Error('请填写 SQL 和数组形式的参数');
  }
  s.interval = Math.max(0, Number(s.interval) || 0);
  s.timeout = Math.max(500, Number(s.timeout) || 10000);
  const base = {
    id: s.id,
    name: s.name,
    kind: s.kind,
    path: s.path || '',
    sampleFields: s.sampleFields || [],
  };
  if (s.kind === 'static') return { ...base, value: s.value };
  if (s.kind === 'host') return base;
  if (s.kind === 'sql')
    return { ...base, sql: s.sql, params: s.params, interval: s.interval, timeout: s.timeout };
  if (s.kind === 'websocket') return { ...base, url: s.url.trim(), timeout: s.timeout };
  return {
    ...base,
    url: s.url.trim(),
    method: s.method,
    headers: s.headers,
    body: s.method === 'POST' ? s.body : '',
    interval: s.interval,
    timeout: s.timeout,
  };
}

function save() {
  error.value = '';
  try {
    const serialized = serialize(draft.value);
    emit('save', serialized);
    result.value = '数据源已保存';
  } catch (e) {
    error.value = e.message;
  }
}

function remove() {
  if (!draft.value) return;
  if (!props.isNew && props.usedIds.includes(draft.value.id)) {
    error.value = '此数据源正在使用，请先解除组件和图元的绑定。';
    return;
  }
  emit('delete', draft.value.id);
}

async function test() {
  if (!draft.value || testing.value) return;
  error.value = '';
  result.value = null;
  testing.value = true;
  const current = draft.value;
  try {
    const source = serialize(current);
    const response = await testSource(source, props.variables, {
      request: ctx.request,
      transformResponse: ctx.transformResponse,
    });
    current.sampleFields = response.fields;
    if (draft.value === current)
      result.value = '连接成功，识别到 ' + response.fields.length + ' 个字段';
  } catch (e) {
    if (draft.value === current) error.value = e.message;
  } finally {
    testing.value = false;
  }
}
</script>

<template>
  <aside class="source-drawer" aria-label="数据源详情">
    <header>
      <div class="drawer-title">
        <span class="drawer-badge"><Database :size="15" /></span>
        <div>
          <strong>{{ isNew ? '新增数据源' : draft.name || '数据源详情' }}</strong>
          <small>{{ names[draft.kind] || draft.kind }} · {{ draft.id }}</small>
        </div>
      </div>
      <button
        type="button"
        class="close-btn"
        aria-label="关闭数据源详情"
        title="关闭详情抽屉"
        @click="emit('close')"
      >
        <X :size="16" />
      </button>
    </header>

    <div class="source-drawer-body">
      <div class="field-row">
        <label>名称<input v-model="draft.name" maxlength="80" placeholder="例如：设备监测接口" /></label>
        <label
          >类型<select
            v-model="draft.kind"
            @change="
              error = '';
              result = null;
            "
          >
            <option v-for="kind in sourceKinds" :key="kind" :value="kind">{{ names[kind] }}</option>
          </select></label
        >
      </div>

      <label>数据源 ID<input :value="draft.id" readonly /></label>

      <label v-if="draft.kind === 'static'"
        >静态 JSON<textarea v-model="draft.valueText" rows="8" spellcheck="false" />
      </label>

      <template v-if="['http', 'websocket'].includes(draft.kind)">
        <label
          >{{ draft.kind === 'http' ? '接口地址' : 'WebSocket 地址'
          }}<input v-model="draft.url" placeholder="https://api.example.com/metrics"
        /></label>
      </template>

      <template v-if="draft.kind === 'http'">
        <label
          >请求方法<select v-model="draft.method">
            <option>GET</option>
            <option>POST</option>
          </select></label
        >
        <label
          >请求头 JSON<textarea v-model="draft.headersText" rows="3" spellcheck="false" />
        </label>
        <label v-if="draft.method === 'POST'"
          >请求体<textarea v-model="draft.body" rows="3" spellcheck="false" />
        </label>
      </template>

      <template v-if="draft.kind === 'sql'">
        <label>SQL 查询<textarea v-model="draft.sql" rows="4" spellcheck="false" /></label>
        <label>参数 JSON 数组<textarea v-model="draft.paramsText" rows="2" /></label>
        <small class="hint">需要可用的 SQL 查询后端。</small>
      </template>

      <div
        v-if="!['static', 'host'].includes(draft.kind)"
        class="field-row"
      >
        <label v-if="draft.kind !== 'websocket'"
          >轮询间隔（ms，0 仅请求一次）<input
            v-model.number="draft.interval"
            type="number"
            min="0"
        /></label>
        <label
          >超时（ms）<input v-model.number="draft.timeout" type="number" min="500"
        /></label>
      </div>

      <label
        >数据根路径（可选）<input v-model="draft.path" placeholder="例如 data.devices"
      /></label>

      <small v-if="draft.kind === 'host'" class="hint"
        >播放器通过 setSourceData(id, payload) 推送数据。</small
      >
      <small v-else-if="draft.kind === 'http'" class="hint" v-pre
        >地址和请求内容可使用 {{ 变量名 }}。请勿在项目中保存密钥。</small
      >

      <div v-if="draft.sampleFields?.length" class="fields">
        <strong>识别字段</strong>
        <div class="field-chips">
          <code v-for="f in draft.sampleFields" :key="f">{{ f }}</code>
        </div>
      </div>

      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <p v-if="result" class="result" role="status">{{ result }}</p>
    </div>

    <footer>
      <div class="actions">
        <button v-if="draft.kind !== 'host'" type="button" :disabled="testing" @click="test">
          <Play :size="14" /> {{ testing ? '测试中' : '测试连接' }}
        </button>
        <button type="button" class="remove" @click="remove">
          <Trash2 :size="14" /> {{ isNew ? '取消新增' : '删除' }}
        </button>
      </div>
      <button type="button" class="primary" :disabled="testing" @click="save">
        <Save :size="15" /> 保存数据源
      </button>
    </footer>
  </aside>
</template>

<style scoped>
.source-drawer {
  color: var(--ui-text, #0f172a);
  background: var(--ui-surface, #ffffff);
  width: min(460px, calc(100vw - var(--rail-width, 64px) - var(--library-width, 245px) - 24px));
  min-width: 320px;
  max-width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--ui-line, #d4dce6);
  box-shadow: 12px 0 32px rgba(15, 23, 42, 0.12);
  overflow: hidden;
  font:
    13px/1.45 Inter,
    -apple-system,
    BlinkMacSystemFont,
    'PingFang SC',
    'Microsoft YaHei',
    sans-serif;
}
header,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  background: var(--ui-surface, #ffffff);
  flex-shrink: 0;
}
header {
  border-bottom: 1px solid var(--ui-line, #d4dce6);
  gap: 10px;
}
.drawer-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.drawer-title > div {
  min-width: 0;
}
.drawer-badge {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  display: grid;
  place-items: center;
  background: var(--ui-soft, #e6f2fc);
  color: var(--ui-accent, #0f6cbd);
  flex-shrink: 0;
}
header strong {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: var(--ui-text, #0f172a);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
header small {
  display: block;
  color: var(--ui-muted, #64748b);
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.close-btn {
  padding: 6px !important;
  border-color: transparent !important;
  color: var(--ui-muted, #64748b) !important;
  flex-shrink: 0;
}
.close-btn:hover {
  background: var(--ui-hover, #e5ecf4) !important;
  color: var(--ui-text, #0f172a) !important;
}
.source-drawer-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 18px;
  display: grid;
  align-content: start;
  gap: 12px;
  scrollbar-width: thin;
}
.field-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
label {
  display: grid;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-text-secondary, #334155);
  min-width: 0;
}
input,
textarea,
select {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  background: var(--ui-surface-2, #f7f9fc);
  border: 1px solid var(--ui-line-strong, #b4c2d4);
  border-radius: 6px;
  padding: 7px 10px;
  color: var(--ui-text, #0f172a);
  font: inherit;
  font-size: 12px;
  font-weight: 400;
}
input:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: var(--ui-accent, #0f6cbd);
  background: var(--ui-surface, #ffffff);
}
textarea {
  font-family: ui-monospace, monospace;
  resize: vertical;
}
input[readonly] {
  color: var(--ui-muted, #64748b);
  font: 12px ui-monospace, monospace;
  background: var(--ui-surface-muted, #eef2f7);
}
.hint {
  display: block;
  color: var(--ui-muted, #64748b);
  font-size: 11px;
  line-height: 1.5;
}
.fields {
  display: grid;
  gap: 6px;
}
.fields strong {
  font-size: 12px;
  color: var(--ui-text-secondary, #334155);
}
.field-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.field-chips code {
  font-size: 11px;
  background: var(--ui-surface-muted, #eef2f7);
  color: var(--ui-text-secondary, #334155);
  padding: 2px 6px;
  border-radius: 4px;
  max-width: 100%;
  overflow-wrap: anywhere;
}
.error,
.result {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 12px;
  overflow-wrap: anywhere;
}
.error {
  color: var(--ui-danger, #c62828);
  background: var(--ui-danger-soft, #fdecec);
}
.result {
  color: #0f766e;
  background: #ecfdf5;
}
footer {
  border-top: 1px solid var(--ui-line, #d4dce6);
  gap: 8px;
  flex-wrap: wrap;
}
.actions {
  display: flex;
  gap: 8px;
  margin-right: auto;
  flex-wrap: wrap;
}
.source-drawer button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid var(--ui-line-strong, #b4c2d4);
  background: var(--ui-surface, #ffffff);
  color: var(--ui-text-secondary, #334155);
  border-radius: 6px;
  padding: 7px 12px;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}
.source-drawer button:hover:not(:disabled) {
  border-color: var(--ui-accent, #0f6cbd);
  color: var(--ui-accent, #0f6cbd);
}
.source-drawer button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.source-drawer button.primary {
  background: var(--ui-accent, #0f6cbd);
  border-color: var(--ui-accent, #0f6cbd);
  color: #ffffff;
}
.source-drawer button.primary:hover:not(:disabled) {
  background: var(--ui-accent-hover, #0b5698);
  border-color: var(--ui-accent-hover, #0b5698);
  color: #ffffff;
}
.source-drawer button.remove {
  color: var(--ui-danger, #c62828);
}
.source-drawer button.remove:hover:not(:disabled) {
  background: var(--ui-danger-soft, #fdecec);
  border-color: var(--ui-danger, #c62828);
  color: var(--ui-danger, #c62828);
}
@media (max-width: 520px) {
  .source-drawer {
    width: 100%;
    min-width: 0;
  }
  .field-row {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
