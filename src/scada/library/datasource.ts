import type { DataSource, ValueTransform } from '../project'

export interface DataSourceStatus {
  state: 'idle' | 'loading' | 'online' | 'error'
  updatedAt?: number
  error?: string
}

/** Replace {{env.key}}, {{auth.key}}, or {{key}} placeholders from runtime env map. */
function resolveTemplate(text: string, env: Record<string, string>): string {
  if (!text) return ''
  return text.replace(/\{\{\s*(?:(?:env|auth)\.)?([a-zA-Z0-9_.-]+)\s*\}\}/g, (_, k: string) =>
    Object.hasOwn(env, k) ? env[k] : '',
  )
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

/** Extract nested value supporting dot paths, numeric indices, and array [key=val] filters. */
export function extractPath(obj: unknown, path: string): unknown {
  if (obj == null || !path) return undefined
  const clean = path.trim()
  if (!clean) return undefined
  if (isPlainObject(obj) && Object.hasOwn(obj, clean)) return obj[clean]

  const tokens: Array<{ type: 'prop'; key: string } | { type: 'index'; idx: number } | { type: 'filter'; key: string; val: string }> = []
  let i = 0
  while (i < clean.length) {
    if (clean[i] === '.') {
      i++
      continue
    }
    if (clean[i] === '[') {
      const end = clean.indexOf(']', i + 1)
      if (end < 0) break
      const inner = clean.slice(i + 1, end).trim()
      const eq = inner.indexOf('=')
      if (eq > 0) {
        const key = inner.slice(0, eq).trim()
        const rawVal = inner.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '')
        tokens.push({ type: 'filter', key, val: rawVal })
      } else if (/^\d+$/.test(inner)) {
        tokens.push({ type: 'index', idx: Number(inner) })
      } else if (inner) {
        tokens.push({ type: 'prop', key: inner.replace(/^['"]|['"]$/g, '') })
      }
      i = end + 1
      continue
    }
    let next = i
    while (next < clean.length && clean[next] !== '.' && clean[next] !== '[') next++
    const part = clean.slice(i, next).trim()
    if (part) {
      if (/^\d+$/.test(part)) tokens.push({ type: 'index', idx: Number(part) })
      else tokens.push({ type: 'prop', key: part })
    }
    i = next
  }

  let cur: unknown = obj
  for (const tok of tokens) {
    if (cur == null) return undefined
    if (tok.type === 'prop') {
      if (typeof cur !== 'object') return undefined
      cur = (cur as Record<string, unknown>)[tok.key]
    } else if (tok.type === 'index') {
      if (!Array.isArray(cur)) return undefined
      cur = cur[tok.idx]
    } else {
      if (!Array.isArray(cur)) return undefined
      cur = cur.find(item => isPlainObject(item) && String(item[tok.key] ?? '') === tok.val)
    }
  }
  return cur
}

const ID_KEYS = ['id', 'code', 'deviceId', 'key'] as const

/** Discover selectable JSON field paths from a sample payload, preferring array [id=val] selectors. */
function discoverPaths(obj: unknown, maxDepth = 4, limit = 120): string[] {
  const out: string[] = []
  const seen = new Set<string>()
  const push = (p: string) => {
    if (!p || seen.has(p) || out.length >= limit) return
    seen.add(p)
    out.push(p)
  }

  function walk(node: unknown, prefix: string, depth: number) {
    if (out.length >= limit || node == null) return
    if (typeof node !== 'object') {
      push(prefix)
      return
    }
    if (Array.isArray(node)) {
      if (depth >= maxDepth) return
      const idKey = ID_KEYS.find(k => node.some(el => isPlainObject(el) && el[k] != null && typeof el[k] !== 'object'))
      const cap = idKey ? 8 : 4
      for (let i = 0; i < Math.min(node.length, cap); i++) {
        const el = node[i]
        if (el == null) continue
        const selector = idKey && isPlainObject(el) && el[idKey] != null && typeof el[idKey] !== 'object'
          ? `${prefix}[${idKey}=${String(el[idKey])}]`
          : `${prefix}[${i}]`
        if (typeof el === 'object') walk(el, selector, depth + 1)
        else push(selector)
      }
      return
    }
    if (depth >= maxDepth) {
      if (prefix) push(prefix)
      return
    }
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      if (out.length >= limit) break
      const path = prefix ? `${prefix}.${k}` : k
      if (v != null && typeof v === 'object') {
        walk(v, path, depth + 1)
      } else {
        push(path)
      }
    }
  }

  walk(obj, '', 0)
  return out
}

/** Apply optional value enumeration mapping and linear scale/offset conversion. */
export function applyTransform(raw: unknown, transform?: ValueTransform): unknown {
  if (raw === undefined || raw === null || raw === '' || !transform) return raw
  let val: unknown = raw
  if (transform.valueMap) {
    const str = String(raw)
    if (Object.hasOwn(transform.valueMap, str)) {
      val = transform.valueMap[str]
    } else {
      const lower = str.trim().toLowerCase()
      const matched = Object.entries(transform.valueMap).find(([k]) => k.trim().toLowerCase() === lower)
      if (matched) val = matched[1]
    }
  }
  if (transform.scale !== undefined || transform.offset !== undefined) {
    const str = typeof val === 'boolean' ? String(Number(val)) : String(val).trim()
    const num = Number(str)
    if (str !== '' && Number.isFinite(num)) {
      const scale = transform.scale ?? 1
      const offset = transform.offset ?? 0
      val = Math.round((num * scale + offset) * 1e9) / 1e9
    }
  }
  return val
}

/** Parse multiline KEY=VALUE text into a dictionary. */
export function parseValueMapText(text: string): Record<string, string> | undefined {
  const result: Record<string, string> = {}
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line) continue
    const sep = line.includes('=') ? line.indexOf('=') : line.indexOf(':')
    if (sep <= 0) continue
    const k = line.slice(0, sep).trim()
    const v = line.slice(sep + 1).trim()
    if (k) result[k] = v
  }
  return Object.keys(result).length ? result : undefined
}

/** Format a value map dictionary into multiline KEY=VALUE text. */
export function formatValueMapText(map?: Record<string, string>): string {
  if (!map) return ''
  return Object.entries(map).map(([k, v]) => `${k}=${v}`).join('\n')
}

async function fetchSourcePayload(
  source: DataSource,
  env: Record<string, string>,
  parentSignal?: AbortSignal,
): Promise<unknown> {
  const rawUrl = resolveTemplate(source.url ?? '', env).trim()
  if (!rawUrl) throw new Error('接口地址不能为空')
  const timeoutMs = Math.max(500, source.timeout || 5000)
  const controller = new AbortController()
  const onParentAbort = () => controller.abort()
  parentSignal?.addEventListener('abort', onParentAbort, { once: true })
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const headers: Record<string, string> = {}
    for (const [hk, hv] of Object.entries(source.headers ?? {})) {
      if (hk.trim()) headers[hk.trim()] = resolveTemplate(String(hv ?? ''), env)
    }
    const method = source.method === 'POST' ? 'POST' : 'GET'
    const init: RequestInit = { method, headers, signal: controller.signal, cache: 'no-store' }
    if (method === 'POST' && source.body) {
      if (!Object.keys(headers).some(k => k.toLowerCase() === 'content-type')) {
        headers['Content-Type'] = 'application/json'
      }
      init.body = resolveTemplate(source.body, env)
    }
    const res = await fetch(rawUrl, init)
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`)
    const json = await res.json()
    return source.rootPath?.trim() ? extractPath(json, source.rootPath.trim()) : json
  } finally {
    clearTimeout(timer)
    parentSignal?.removeEventListener('abort', onParentAbort)
  }
}

/** Each text frame is a JSON snapshot, using the same field paths as HTTP. */
function connectSocket(
  source: DataSource, env: Record<string, string>, signal: AbortSignal,
  receive: (payload: unknown) => void, fail: (message: string) => void,
) {
  const url = resolveTemplate(source.url ?? '', env).trim()
  if (!/^wss?:\/\//i.test(url)) return fail('请输入 ws:// 或 wss:// 地址')
  let socket: WebSocket
  try {
    socket = new WebSocket(url)
  } catch {
    return fail('无法创建 WebSocket，请检查地址和页面安全设置')
  }
  const timer = setTimeout(() => stop('等待首条消息超时'), Math.max(500, source.timeout || 5000))
  const abort = () => stop()
  function stop(error?: string) {
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
    socket.onclose = socket.onerror = socket.onmessage = null
    socket.close()
    if (error) fail(error)
  }
  signal.addEventListener('abort', abort, { once: true })
  socket.onerror = () => stop('WebSocket 连接失败')
  socket.onclose = e => stop('连接已关闭 (' + e.code + ')')
  socket.onmessage = e => {
    let json: unknown
    try {
      json = JSON.parse(e.data)
    } catch {
      return stop('消息不是有效的 JSON 文本')
    }
    const root = source.rootPath?.trim()
    const payload = root ? extractPath(json, root) : json
    if (payload === undefined) return stop('未找到数据根路径 ' + root)
    clearTimeout(timer)
    receive(payload)
  }
}

async function firstSocketFrame(source: DataSource, env: Record<string, string>) {
  const controller = new AbortController()
  try {
    return await new Promise<unknown>((resolve, reject) => {
      connectSocket(source, env, controller.signal, resolve, message => reject(new Error(message)))
    })
  } finally {
    controller.abort()
  }
}

export async function testDataSource(
  source: DataSource,
  env: Record<string, string> = {},
): Promise<{ ok: boolean; payload?: unknown; fields: string[]; error?: string; durationMs: number }> {
  const start = performance.now()
  try {
    const payload = source.kind === 'ws' ? await firstSocketFrame(source, env) : await fetchSourcePayload(source, env)
    const fields = discoverPaths(payload)
    return { ok: true, payload, fields, durationMs: Math.round(performance.now() - start) }
  } catch (err) {
    return {
      ok: false,
      fields: [],
      error: err instanceof Error ? err.message : '请求失败',
      durationMs: Math.round(performance.now() - start),
    }
  }
}

/** Share one poller or socket per referenced source on this canvas. */
export function createDataSourceRunner(
  sources: DataSource[],
  neededIds: Set<string>,
  getEnv: () => Record<string, string>,
  onPayload: (sourceId: string, payload: unknown) => void,
  onStatus: (sourceId: string, status: DataSourceStatus) => void,
): { dispose: () => void } {
  const controller = new AbortController()
  const timers = new Set<ReturnType<typeof setTimeout>>()
  let disposed = false

  const activeSources = sources.filter(s => s.kind !== 'host' && neededIds.has(s.id))
  for (const source of activeSources) {
    if (source.kind === 'ws') {
      let retry = 1000
      const connect = () => {
        if (disposed) return
        onStatus(source.id, { state: 'loading' })
        connectSocket(source, getEnv(), controller.signal, payload => {
          retry = 1000
          onPayload(source.id, payload)
          onStatus(source.id, { state: 'online', updatedAt: Date.now() })
        }, error => {
          if (disposed) return
          onStatus(source.id, { state: 'error', error })
          const timer = setTimeout(() => {
            timers.delete(timer)
            connect()
          }, retry)
          timers.add(timer)
          retry = Math.min(30000, retry * 2)
        })
      }
      connect()
      continue
    }
    const poll = async () => {
      if (disposed) return
      onStatus(source.id, { state: 'loading' })
      try {
        const payload = await fetchSourcePayload(source, getEnv(), controller.signal)
        if (disposed) return
        onPayload(source.id, payload)
        onStatus(source.id, { state: 'online', updatedAt: Date.now() })
      } catch (err) {
        if (disposed) return
        onStatus(source.id, {
          state: 'error',
          error: err instanceof Error ? err.message : '请求失败',
        })
      }
      if (disposed || source.interval === 0) return
      const delay = Math.max(500, source.interval || 3000)
      const timer = setTimeout(() => {
        timers.delete(timer)
        void poll()
      }, delay)
      timers.add(timer)
    }
    void poll()
  }

  return {
    dispose() {
      disposed = true
      controller.abort()
      for (const t of timers) clearTimeout(t)
      timers.clear()
    },
  }
}
