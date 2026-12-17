<script setup lang="ts">
import { computed, ref } from 'vue'
import { Alert as AAlert, Button as AButton, message } from 'ant-design-vue'
import { ApiOutlined, CloudServerOutlined, ThunderboltOutlined } from '@ant-design/icons-vue'
import { errorMessage, type DataSource } from '../project'
import { testDataSource } from '../library/datasource'
import { useScadaStore } from '../store'

const emit = defineEmits<{ 'back-to-editor': []; 'saved': [] }>()
const project = useScadaStore()
const protocols = {
  http: { name: 'HTTP 轮询', icon: CloudServerOutlined, hint: '按间隔请求接口，读取 JSON 数据' },
  ws: { name: 'WebSocket', icon: ThunderboltOutlined, hint: '建立长连接，实时接收服务端消息' },
  host: { name: '宿主推送', icon: ApiOutlined, hint: '通过 svg-data 事件或大屏数据通道接收数据' },
}

interface DraftSource extends DataSource {
  headersText: string
}

const drafts = ref<DraftSource[]>([])
const activeIndex = ref(-1)
const testing = ref(false)
const testResult = ref<{ ok: boolean; message: string; fields: string[] } | null>(null)
const formError = ref('')

function toDraft(src: DataSource): DraftSource {
  return {
    ...src,
    method: src.method ?? 'GET',
    interval: src.interval ?? 3000,
    timeout: src.timeout ?? 5000,
    headersText: src.headers && Object.keys(src.headers).length ? JSON.stringify(src.headers, null, 2) : '',
  }
}

drafts.value = (project.current.value?.dataSources ?? []).map(toDraft)
activeIndex.value = drafts.value.length ? 0 : -1
const baseline = ref(JSON.stringify(drafts.value))
const dirty = computed(() => JSON.stringify(drafts.value) !== baseline.value)

const current = computed(() => (activeIndex.value >= 0 ? drafts.value[activeIndex.value] : undefined))

function addSource(kind: DataSource['kind'] = 'http') {
  const idx = drafts.value.length + 1
  let id = `api_${idx}`
  const existing = new Set(drafts.value.map((d) => d.id))
  let n = idx
  while (existing.has(id)) {
    n += 1
    id = `api_${n}`
  }
  drafts.value.push({
    id,
    name: `${protocols[kind].name} ${n}`,
    kind,
    method: 'GET',
    url: '',
    interval: 3000,
    timeout: 5000,
    rootPath: '',
    headersText: '',
    sampleFields: [],
  })
  activeIndex.value = drafts.value.length - 1
  testResult.value = null
  formError.value = ''
}

function removeCurrent() {
  if (activeIndex.value < 0) return
  drafts.value.splice(activeIndex.value, 1)
  activeIndex.value = drafts.value.length ? Math.min(activeIndex.value, drafts.value.length - 1) : -1
  testResult.value = null
  formError.value = ''
}

function parseHeaders(text: string): { ok: true; headers?: Record<string, string> } | { ok: false; error: string } {
  const trimmed = text.trim()
  if (!trimmed) return { ok: true, headers: undefined }
  try {
    const parsed = JSON.parse(trimmed)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: '请求头须为 JSON 对象，例如 {"Authorization": "Bearer {{env.token}}"}' }
    }
    const headers: Record<string, string> = {}
    for (const [k, v] of Object.entries(parsed)) {
      if (v != null) headers[k] = String(v)
    }
    return { ok: true, headers: Object.keys(headers).length ? headers : undefined }
  } catch {
    return { ok: false, error: '请求头 JSON 格式无效' }
  }
}

async function runTest() {
  const src = current.value
  if (!src || src.kind === 'host' || testing.value) return
  formError.value = ''
  testResult.value = null
  const parsedHeaders = parseHeaders(src.kind === 'http' ? src.headersText : '')
  if (!parsedHeaders.ok) {
    formError.value = parsedHeaders.error
    return
  }
  testing.value = true
  try {
    const res = await testDataSource({
      ...src,
      headers: parsedHeaders.headers,
    })
    if (current.value !== src) return
    if (res.ok) {
      src.sampleFields = res.fields
      testResult.value = {
        ok: true,
        message: `连接成功（${res.durationMs}ms），识别到 ${res.fields.length} 个字段路径。`,
        fields: res.fields,
      }
    } else {
      testResult.value = {
        ok: false,
        message: `测试失败（${res.durationMs}ms）：${res.error}`,
        fields: [],
      }
    }
  } finally {
    testing.value = false
  }
}

async function saveAll(silent = false): Promise<boolean> {
  formError.value = ''
  const seen = new Set<string>()
  const output: DataSource[] = []
  for (const item of drafts.value) {
    const id = item.id.trim()
    const name = item.name.trim() || id
    if (!id) {
      formError.value = '数据源 ID 不能为空'
      return false
    }
    if (seen.has(id)) {
      formError.value = `数据源 ID "${id}" 重复，请修改为唯一标识`
      return false
    }
    if (item.kind === 'ws' && !item.url?.trim()) {
      formError.value = name + ' 缺少 WebSocket 地址'
      return false
    }
    seen.add(id)
    const parsedHeaders = parseHeaders(item.kind === 'http' ? item.headersText : '')
    if (!parsedHeaders.ok) {
      formError.value = `${name}：${parsedHeaders.error}`
      return false
    }
    output.push({
      id,
      name,
      kind: item.kind,
      method: item.kind === 'http' ? (item.method ?? 'GET') : undefined,
      url: item.kind !== 'host' ? (item.url ?? '').trim() : undefined,
      headers: item.kind === 'http' ? parsedHeaders.headers : undefined,
      body: item.kind === 'http' && item.method === 'POST' ? item.body : undefined,
      interval: item.kind === 'http' ? Math.max(0, Number(item.interval ?? 3000)) : undefined,
      timeout: item.kind !== 'host' ? Math.max(500, Number(item.timeout ?? 5000)) : undefined,
      rootPath: item.rootPath?.trim() || undefined,
      sampleFields: item.sampleFields?.length ? item.sampleFields : undefined,
    })
  }
  try {
    await project.saveDataSources(output)
    drafts.value = output.map(toDraft)
    baseline.value = JSON.stringify(drafts.value)
    emit('saved')
    if (!silent) message.success('数据源配置已保存。')
    return true
  } catch (issue) {
    formError.value = errorMessage(issue)
    return false
  }
}

async function commitSources(): Promise<boolean> {
  if (!dirty.value) return true
  return saveAll(true)
}

defineExpose({ commitSources, isDirty: dirty })
</script>

<template>
  <section class="sources" aria-label="数据源管理">
    <header>
      <h1>数据源管理</h1>
      <span v-if="dirty">未保存</span>
      <button type="button" class="action-secondary" @click="emit('back-to-editor')">返回设计</button>
      <a-button type="primary" :disabled="!dirty || testing" @click="saveAll()">保存数据源</a-button>
    </header>
    <a-alert v-if="formError" :message="formError" type="error" show-icon />
    <div class="ds-layout">
      <div class="ds-list">
        <h2>数据源列表 <small>{{ drafts.length }}</small></h2>
        <a-button type="primary" ghost block @click="addSource()">+ 新增数据源</a-button>
        <p v-if="!drafts.length">尚未添加数据源</p>
        <button
          v-for="(item, idx) in drafts"
          :key="idx"
          type="button"
          class="ds-item"
          :aria-pressed="activeIndex === idx"
          @click="activeIndex = idx; testResult = null; formError = ''"
        >
          <component :is="protocols[item.kind].icon" />
          <strong>{{ item.name || item.id }}</strong>
          <small>{{ item.kind === 'http' ? (item.method || 'GET') : item.kind === 'ws' ? 'WebSocket' : '宿主推送' }} · {{ item.id }}</small>
        </button>
      </div>

      <div v-if="current" class="ds-form">
        <h2>基本信息</h2>
        <div class="ds-row">
          <label>
            数据源 ID（唯一标识）
            <input id="ds-id" v-model="current.id" class="native-input" placeholder="例如 pump_station_a" />
          </label>
          <label>
            显示名称
            <input id="ds-name" v-model="current.name" class="native-input" placeholder="例如 1号泵站接口" />
          </label>
        </div>

        <h2>接入配置</h2>
        <div class="ds-row">
          <label>
            接入类型
            <select id="ds-kind" v-model="current.kind" class="native-select">
              <option value="http">HTTP 轮询接口</option>
              <option value="ws">WebSocket 实时推送</option>
              <option value="host">宿主页面推送 (svg-data)</option>
            </select>
          </label>
          <label v-if="current.kind === 'http'">
            请求方式
            <select id="ds-method" v-model="current.method" class="native-select">
              <option value="GET">GET</option>
              <option value="POST">POST</option>
            </select>
          </label>
        </div>

        <template v-if="current.kind !== 'host'">
          <label>
            {{ current.kind === 'ws' ? 'WebSocket 地址' : '接口地址 (URL)' }}
            <input
              id="ds-url"
              v-model="current.url"
              class="native-input"
              :placeholder="current.kind === 'ws' ? 'ws://127.0.0.1:8787/ws' : '例如 /api/pumps/status'"
            />
          </label>

          <div class="ds-row">
            <label v-if="current.kind === 'ws'">
              首条消息超时 (ms)
              <input id="ds-timeout" v-model.number="current.timeout" class="native-input" type="number" min="500" step="500" />
            </label>
            <label v-else>
              轮询间隔 (ms，0 表示只拉取一次)
              <input id="ds-interval" v-model.number="current.interval" class="native-input" type="number" min="0" step="500" />
            </label>
            <label>
              数据根路径（可选）
              <input id="ds-root" v-model="current.rootPath" class="native-input" placeholder="例如 data.result" />
            </label>
          </div>

          <p v-if="current.kind === 'ws'" class="inspector-hint">
            连接后接收 JSON 文本，每条消息更新完整数据。断线后自动重连。
          </p>
          <label v-else>
            <span>请求头 JSON（可选，支持 <code v-pre>{{env.token}}</code>）</span>
            <textarea
              id="ds-headers"
              v-model="current.headersText"
              class="native-textarea"
              rows="2"
              placeholder='{"Authorization": "Bearer {{env.token}}"}'
            />
          </label>

          <label v-if="current.kind === 'http' && current.method === 'POST'">
            请求体 (POST Body)
            <textarea id="ds-body" v-model="current.body" class="native-textarea" rows="2" placeholder='{"station": "A"}' />
          </label>

          <div class="ds-actions">
            <a-button :loading="testing" @click="runTest">测试连接并识别字段</a-button>
            <a-button danger @click="removeCurrent">删除此数据源</a-button>
          </div>
        </template>

        <template v-else>
          <p class="inspector-hint">
            宿主页面可通过
            <code>window.dispatchEvent(new CustomEvent('svg-data', { detail: { source: '{{ current.id }}', data: { ... } } }))</code>
            定向推送该数据源。
          </p>
          <div class="ds-actions">
            <a-button danger @click="removeCurrent">删除此数据源</a-button>
          </div>
        </template>


        <a-alert v-if="testResult" :message="testResult.message" :type="testResult.ok ? 'success' : 'error'" show-icon />

        <div v-if="current.sampleFields?.length" class="ds-fields">
          <small>已识别字段（{{ current.sampleFields.length }}）</small>
          <div class="ds-chips">
            <code v-for="f in current.sampleFields" :key="f">{{ f }}</code>
          </div>
        </div>
      </div>
      <div v-else class="empty">
        <h2>选择接入方式</h2>
        <button v-for="(protocol, kind) in protocols" :key="kind" @click="addSource(kind)">
          <component :is="protocol.icon" />
          <strong>{{ protocol.name }}</strong>
          <small>{{ protocol.hint }}</small>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sources {
  background: var(--scada-bg);
  color: var(--scada-text);
  border: 0;
  overflow: hidden;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 22px;
  background: var(--scada-surface);
  border-bottom: 1px solid var(--scada-border);
}
header > span { color: var(--scada-warning); font-size: 12px; }
h1 { font-size: 18px; margin: 0 auto 0 0; color: var(--scada-text); }
h2 { font-size: 15px; margin: 0; font-weight: 600; color: var(--scada-text); }
.ds-layout {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: clamp(222px, 21vw, 300px) minmax(0, 1fr);
}
.ds-list {
  background: var(--scada-surface);
  padding: 18px 14px;
  border-right: 1px solid var(--scada-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
}
.ds-list h2 { display: flex; justify-content: space-between; margin: 0 4px 6px; }
.ds-list p, small { color: var(--scada-text-muted); font-size: 13px; }
.ds-list p { text-align: center; margin: 20px 0; }
.ds-item, .empty button {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 4px 10px;
  text-align: left;
  padding: 12px;
  border: 1px solid var(--scada-border-soft);
  border-radius: 7px;
  color: inherit;
  background: var(--scada-surface-soft);
  cursor: pointer;
}
.ds-item :deep(.anticon), .empty :deep(.anticon) {
  grid-row: span 2;
  align-self: center;
  font-size: 22px;
  color: var(--scada-primary);
}
.ds-item strong, .ds-item small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.empty { align-self: center; margin: 40px auto; width: min(460px, 90%); }
.empty h2 { font-size: 19px; margin-bottom: 20px; }
.empty button { width: 100%; border-color: var(--scada-border); padding: 18px; margin-bottom: 12px; }
.ds-item:hover, .empty button:hover, .ds-item[aria-pressed="true"] {
  border-color: var(--scada-primary);
  background: var(--scada-bg-strong);
  color: var(--scada-primary);
}
.ds-form h2:not(:first-child) { border-top: 1px solid var(--scada-border); padding-top: 20px; margin-top: 6px; }
.ds-form code { overflow-wrap: anywhere; }
.ds-form {
  padding: 24px clamp(20px, 4vw, 64px);
  max-width: 1040px;
  display: grid;
  gap: 18px;
  align-content: start;
  min-width: 0;
  overflow-y: auto;
}

.ds-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.ds-form label {
  display: grid;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  color: var(--scada-text-secondary);
}

.ds-actions {
  display: flex;
  gap: 8px;
  justify-content: space-between;
  margin-top: 2px;
}

.ds-fields {
  display: grid;
  gap: 6px;
}

.ds-fields small {
  color: var(--scada-text-muted);
}

.ds-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  max-height: 92px;
  overflow: auto;
}

.ds-chips code {
  padding: 2px 8px;
  background: var(--scada-surface-soft);
  border: 1px solid var(--scada-border);
  border-radius: 4px;
  font-size: 12px;
  color: var(--scada-text-secondary);
}
@media (max-width: 760px) {
  .ds-layout, .ds-row { grid-template-columns: minmax(0, 1fr); }
  .ds-list { max-height: 240px; overflow: auto; }
  header, .ds-actions { flex-wrap: wrap; }
  header { padding: 12px; }
}
</style>
