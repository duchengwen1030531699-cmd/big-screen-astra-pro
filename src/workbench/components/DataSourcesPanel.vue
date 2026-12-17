<script setup>
import { computed, ref } from 'vue';
import { Database, Plus, Trash2, Play, Save, X } from 'lucide-vue-next';
import { createSource, sourceKinds, testSource } from '../../data/runtime.js';
import { useAstraContext } from '../../sdk/context.js';
import { randomId } from '../../utils/browser.js';

const props = defineProps({
  sources: { type: Array, default: () => [] },
  variables: { type: Object, default: () => ({}) },
  usedIds: { type: Array, default: () => [] },
});
const emit = defineEmits(['save', 'close']);
const ctx = useAstraContext();
const names = {
  static: '静态 JSON',
  http: 'HTTP',
  websocket: 'WebSocket',
  sql: 'SQL',
  host: '宿主推送',
};
const toDraft = (s) => ({
  ...createSource(s.kind, s.id),
  ...JSON.parse(JSON.stringify(s)),
  valueText: JSON.stringify(s.value ?? [], null, 2),
  headersText: JSON.stringify(s.headers || {}, null, 2),
  paramsText: JSON.stringify(s.params || [], null, 2),
});
const drafts = ref(props.sources.map(toDraft));
const selected = ref(drafts.value[0]?.id || '');
const current = computed(() => drafts.value.find((s) => s.id === selected.value));
const error = ref(''),
  result = ref(null),
  testing = ref(false);
function add() {
  const s = toDraft(createSource('http', 'source_' + randomId()));
  drafts.value.push(s);
  selected.value = s.id;
  error.value = '';
  result.value = null;
}
if (!drafts.value.length) add();

function remove() {
  if (!current.value) return;
  if (props.usedIds.includes(current.value.id)) {
    error.value = '此数据源正在使用，请先解除组件和图元的绑定。';
    return;
  }
  drafts.value = drafts.value.filter((s) => s.id !== selected.value);
  selected.value = drafts.value[0]?.id || '';
  error.value = '';
  result.value = null;
}
function serialize(draft) {
  const { valueText, headersText, paramsText, ...s } = draft;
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
  // Keep only settings used by this source type.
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
    emit('save', drafts.value.map(serialize));
  } catch (e) {
    error.value = e.message;
  }
}
async function test() {
  if (!current.value || testing.value) return;
  error.value = '';
  result.value = null;
  testing.value = true;
  const draft = current.value;
  try {
    const source = serialize(draft);
    const response = await testSource(source, props.variables, {
      request: ctx.request,
      transformResponse: ctx.transformResponse,
    });
    draft.sampleFields = response.fields;
    if (current.value === draft)
      result.value = '连接成功，识别到 ' + response.fields.length + ' 个字段';
  } catch (e) {
    if (current.value === draft) error.value = e.message;
  } finally {
    testing.value = false;
  }
}
function select(id) {
  selected.value = id;
  error.value = '';
  result.value = null;
}
</script>

<template>
  <section class="source-panel" aria-label="统一数据源管理">
    <header>
      <div><strong>数据源管理</strong><small>项目内的组件和组态图元共用数据源</small></div>
      <button type="button" @click="emit('close')"><X :size="16" /> 关闭</button>
    </header>
    <div class="source-layout">
      <aside>
        <button type="button" class="primary" @click="add"><Plus :size="15" /> 新增数据源</button>
        <button
          v-for="s in drafts"
          :key="s.id"
          type="button"
          :class="{ selected: s.id === selected }"
          @click="select(s.id)"
        >
          <Database :size="15" /><span
            >{{ s.name }}<small>{{ names[s.kind] }}</small></span
          >
        </button>
      </aside>
      <article v-if="current" :key="current.id">
        <label>名称<input v-model="current.name" maxlength="80" /></label>
        <label
          >类型<select
            v-model="current.kind"
            @change="
              error = '';
              result = null;
            "
          >
            <option v-for="kind in sourceKinds" :key="kind" :value="kind">{{ names[kind] }}</option>
          </select></label
        >
        <label>数据源 ID<input :value="current.id" readonly /></label>
        <label v-if="current.kind === 'static'"
          >静态 JSON<textarea v-model="current.valueText" rows="8" spellcheck="false" />
        </label>
        <template v-if="['http', 'websocket'].includes(current.kind)">
          <label
            >{{ current.kind === 'http' ? '接口地址' : 'WebSocket 地址'
            }}<input v-model="current.url" placeholder="https://api.example.com/metrics"
          /></label>
        </template>
        <template v-if="current.kind === 'http'">
          <label
            >请求方法<select v-model="current.method">
              <option>GET</option>
              <option>POST</option>
            </select></label
          >
          <label
            >请求头 JSON<textarea v-model="current.headersText" rows="3" spellcheck="false" />
          </label>
          <label v-if="current.method === 'POST'"
            >请求体<textarea v-model="current.body" rows="3" spellcheck="false" />
          </label>
        </template>
        <template v-if="current.kind === 'sql'">
          <label>SQL 查询<textarea v-model="current.sql" rows="4" spellcheck="false" /></label>
          <label>参数 JSON 数组<textarea v-model="current.paramsText" rows="2" /></label>
          <small>需要可用的 SQL 查询后端。</small>
        </template>
        <label v-if="!['static', 'host'].includes(current.kind) && current.kind !== 'websocket'"
          >轮询间隔（毫秒，0 为仅请求一次）<input
            v-model.number="current.interval"
            type="number"
            min="0"
        /></label>
        <label v-if="!['static', 'host'].includes(current.kind)"
          >超时（毫秒）<input v-model.number="current.timeout" type="number" min="500"
        /></label>
        <label
          >数据根路径（可选）<input v-model="current.path" placeholder="例如 data.devices"
        /></label>
        <small v-if="current.kind === 'host'"
          >播放器通过 setSourceData(id, payload) 推送数据。</small
        >
        <small v-else-if="current.kind === 'http'" v-pre
          >地址和请求内容可使用 {{ 变量名 }}。请勿在项目中保存密钥。</small
        >
        <div v-if="current.sampleFields?.length" class="fields">
          <strong>识别字段</strong><code v-for="f in current.sampleFields" :key="f">{{ f }}</code>
        </div>
      </article>
      <article v-else class="empty">
        <Database :size="32" /><strong>暂无项目数据源</strong>
        <p>点击「新增数据源」，即可供组件和组态图元共用。</p>
      </article>
    </div>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <p v-if="result" class="result" role="status">{{ result }}</p>
    <footer>
      <div v-if="current" class="actions">
        <button v-if="current.kind !== 'host'" type="button" :disabled="testing" @click="test">
          <Play :size="14" /> {{ testing ? '测试中' : '测试并识别字段' }}
        </button>
        <button type="button" class="remove" @click="remove"><Trash2 :size="14" /> 删除</button>
      </div>

      <button type="button" class="primary" :disabled="testing" @click="save">
        <Save :size="15" /> 保存数据源
      </button>
    </footer>
  </section>
</template>

<style scoped>
.source-panel {
  color: var(--ui-text);
  background: var(--ui-surface);
  width: min(860px, 92vw);
  height: min(690px, 86dvh);
  max-height: 100%;
  max-width: 100%;
  box-shadow: var(--ui-shadow);
  display: flex;
  flex-direction: column;
  border: 1px solid var(--ui-line);
  border-radius: 12px;
  overflow: hidden;
  font:
    14px/1.45 system-ui,
    sans-serif;
}
header,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: var(--ui-surface);
}
header strong {
  display: block;
  font-size: 18px;
}
small {
  display: block;
  color: var(--ui-muted);
  font-size: 12px;
}
.source-layout {
  display: grid;
  grid-template-columns: minmax(150px, 220px) minmax(0, 1fr);
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
aside,
article {
  overflow: auto;
  padding: 16px;
}
aside {
  border-right: 1px solid var(--ui-line);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
article {
  display: grid;
  align-content: start;
  gap: 12px;
}
label {
  display: grid;
  gap: 5px;
  font-size: 13px;
  color: var(--ui-text-secondary);
}
input,
textarea,
select {
  box-sizing: border-box;
  width: 100%;
  background: var(--ui-surface-2);
  border: 1px solid var(--ui-line-strong);
  border-radius: 5px;
  padding: 8px 10px;
  color: var(--ui-text);
  font: inherit;
}
textarea {
  font-family: ui-monospace, monospace;
  resize: vertical;
}
.source-panel button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: 1px solid var(--ui-line-strong);
  background: var(--ui-surface);
  color: inherit;
  border-radius: 6px;
  padding: 8px 11px;
  cursor: pointer;
  font: inherit;
  text-align: left;
}
button:disabled {
  opacity: 0.5;
  cursor: default;
}
.source-panel button.selected,
.source-panel button:hover:not(:disabled) {
  border-color: var(--ui-accent);
}
.source-panel button.primary {
  background: var(--ui-accent);
  border-color: var(--ui-accent);
  color: white;
}
.actions,
.fields {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.fields code {
  font-size: 11px;
  background: var(--ui-surface-muted);
  padding: 3px 5px;
  border-radius: 4px;
}
.error,
.result {
  padding: 0 20px;
  margin: 6px 0;
}
.error {
  color: var(--ui-danger);
}
.result {
  color: #16704b;
}
footer {
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
  border-top: 1px solid var(--ui-line);
}
header {
  border-bottom: 1px solid var(--ui-line);
}
aside {
  background: var(--ui-surface-2);
  padding: 12px;
}
aside button {
  flex-shrink: 0;
}
aside button span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
aside button svg {
  flex: none;
}
.source-panel button.selected {
  background: var(--ui-soft);
  color: var(--ui-accent);
}
.source-panel button.primary {
  justify-content: center;
}
.source-panel button.primary:hover:not(:disabled) {
  background: var(--ui-accent-hover);
}
.source-panel button.remove {
  color: var(--ui-danger);
}
.source-panel button.remove:hover:not(:disabled) {
  background: var(--ui-danger-soft);
  border-color: var(--ui-danger);
}
.actions {
  margin-right: auto;
}
article,
label {
  grid-template-columns: minmax(0, 1fr);
}
article {
  padding: 20px;
  overflow-wrap: anywhere;
}
article.empty {
  align-content: center;
  justify-items: center;
  color: var(--ui-muted);
  text-align: center;
}
article.empty strong {
  font-size: 16px;
  color: var(--ui-text);
}
article.empty p {
  margin: 0;
}
.source-panel :is(input, textarea, select) {
  min-width: 0;
  font-size: 13px;
}
.source-panel input[readonly] {
  color: var(--ui-muted);
  font: 12px monospace;
}
.fields code {
  max-width: 100%;
  overflow-wrap: anywhere;
}
.error,
.result {
  overflow-wrap: anywhere;
  max-height: 70px;
  overflow: auto;
}
@media (min-width: 820px) {
  article:not(.empty) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 16px;
  }
  article > * {
    grid-column: 1/-1;
  }
  article > label:nth-child(-n + 2),
  article > label:has(input[type='number']) {
    grid-column: auto;
  }
}
@media (max-width: 600px) {
  .source-layout {
    grid-template-columns: minmax(0, 1fr);
    overflow: auto;
  }
  aside {
    max-height: 130px;
  }
  article {
    overflow: visible;
  }
}
</style>
