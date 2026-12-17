import { reactive, watch, onScopeDispose, provide, inject } from 'vue';
import { apiUrl } from '../paths.js';
import { extractPath, discoverPaths } from './values.js';

export const SOURCE_RUNTIME_KEY = Symbol('astra-source-runtime');
export const SOURCE_CATALOG_KEY = Symbol('astra-source-catalog');
export const sourceKinds = ['static', 'http', 'websocket', 'sql', 'host'];

export function createSource(kind = 'http', id = '') {
  return {
    id,
    name: '新数据源',
    kind,
    value: [],
    url: '',
    method: 'GET',
    headers: {},
    body: '',
    path: '',
    interval: 3000,
    timeout: 10000,
    sql: 'SELECT name, value FROM screen_metrics ORDER BY value DESC LIMIT 20',
    params: [],
    sampleFields: [],
  };
}

export function interpolateTemplate(text, variables = {}, encode = false) {
  return String(text || '').replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_, key) => {
    const value = String(Object.hasOwn(variables, key) ? (variables[key] ?? '') : '');
    return encode ? encodeURIComponent(value) : value;
  });
}

export function collectSourceIds(project) {
  const ids = new Set();
  function scan(value) {
    if (!value || typeof value !== 'object') return;
    for (const [key, child] of Object.entries(value)) {
      if (
        ['sourceId', 'powerSourceId', 'alarmSourceId'].includes(key) &&
        typeof child === 'string' &&
        child
      )
        ids.add(child);
      else if (child && typeof child === 'object') scan(child);
    }
  }
  for (const node of project?.nodes || []) {
    if (node.data?.kind === 'source' && node.data.sourceId) ids.add(node.data.sourceId);
    if (node.type === 'scada') scan(node.props?.scadaProject?.hmi?.views);
  }
  return [...ids].sort();
}

function selectPayload(body, source) {
  if (!source.path?.trim()) return body;
  const selected = extractPath(body, source.path);
  if (selected === undefined) throw Error('未找到数据路径 ' + source.path);
  return selected;
}

function socketUrl(source, variables) {
  const url = interpolateTemplate(source.url, variables, true);
  if (!/^wss?:\/\//i.test(url)) throw Error('请输入 ws:// 或 wss:// 地址');
  return url;
}

function waitForRequest(promise, signal) {
  if (!signal) return promise;
  return new Promise((resolve, reject) => {
    const abort = () => {
      const error = Error('请求已取消');
      error.name = 'AbortError';
      reject(error);
    };
    if (signal.aborted) {
      Promise.resolve(promise).catch(() => {});
      abort();
      return;
    }
    signal.addEventListener('abort', abort, { once: true });
    Promise.resolve(promise)
      .then(resolve, reject)
      .finally(() => signal.removeEventListener('abort', abort));
  });
}

export async function fetchSource(source, variables = {}, options = {}) {
  if (source.kind === 'static') return selectPayload(source.value, source);
  if (source.kind === 'host') throw Error('宿主推送数据源需要由播放器提供数据');
  if (source.kind === 'websocket') throw Error('WebSocket 数据源需要建立连接');
  let body;
  if (source.kind === 'sql') {
    const response = await fetch(
      apiUrl(
        options.publicSlug
          ? `/api/public/${encodeURIComponent(options.publicSlug)}/query`
          : '/api/query'
      ),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: options.signal,
        body: JSON.stringify(
          options.publicSlug
            ? { sourceId: source.id, variables }
            : { projectId: variables.projectId, query: source.sql, params: source.params || [] }
        ),
      }
    );
    if (!response.ok) throw Error('SQL 请求失败（' + response.status + '）');
    body = await response.json();
  } else if (source.kind === 'http') {
    const url = interpolateTemplate(source.url, variables, true);
    if (!/^(https?:\/\/|\/(?!\/))/i.test(url)) throw Error('请输入 HTTP/HTTPS 或站内接口地址');
    const headers = Object.fromEntries(
      Object.entries(source.headers || {}).map(([k, v]) => [k, interpolateTemplate(v, variables)])
    );
    const method = source.method === 'POST' ? 'POST' : 'GET';
    const requestBody =
      method === 'POST' && source.body ? interpolateTemplate(source.body, variables) : undefined;
    if (typeof options.request === 'function') {
      body = await waitForRequest(
        options.request({
          url,
          method,
          headers,
          body: requestBody,
          signal: options.signal,
          source,
          variables,
        }),
        options.signal
      );
    } else {
      if (requestBody && !Object.keys(headers).some((k) => k.toLowerCase() === 'content-type'))
        headers['Content-Type'] = 'application/json';
      const response = await fetch(url.startsWith('/api/') ? apiUrl(url) : url, {
        method,
        headers,
        body: requestBody,
        signal: options.signal,
        cache: 'no-store',
      });
      if (!response.ok) throw Error('HTTP ' + response.status);
      body = await response.json();
    }
  } else throw Error('不支持的数据源类型');
  if (typeof options.transformResponse === 'function')
    body = options.transformResponse(body, source);
  return selectPayload(body, source);
}

/** Open a JSON stream. The caller owns reconnection and cancellation. */
function openSocket(source, variables, onData, onError) {
  const socket = new WebSocket(socketUrl(source, variables));
  let timer = setTimeout(() => fail('等待首条消息超时'), Math.max(500, source.timeout || 10000));
  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    socket.onmessage = socket.onerror = socket.onclose = null;
    socket.close();
  }
  function fail(message) {
    if (closed) return;
    close();
    onError(message);
  }
  socket.onmessage = (event) => {
    if (closed) return;
    try {
      const data = selectPayload(JSON.parse(event.data), source);
      clearTimeout(timer);
      onData(data);
    } catch (error) {
      fail(error.message || 'WebSocket 消息不是有效 JSON');
    }
  };
  socket.onerror = () => fail('WebSocket 连接失败');
  socket.onclose = (event) => fail('WebSocket 已断开（' + event.code + '）');
  return close;
}

export async function testSource(source, variables = {}, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(500, source.timeout || 10000));
  let close;
  try {
    const payload =
      source.kind === 'websocket'
        ? await new Promise((resolve, reject) => {
            try {
              close = openSocket(source, variables, resolve, (message) => reject(Error(message)));
              controller.signal.addEventListener('abort', () => reject(Error('连接超时')), {
                once: true,
              });
            } catch (error) {
              reject(error);
            }
          })
        : await fetchSource(source, variables, { ...options, signal: controller.signal });
    return { payload, fields: discoverPaths(payload) };
  } finally {
    clearTimeout(timer);
    close?.();
    controller.abort();
  }
}

/** A screen owns one connection per referenced source, shared by all consumers. */
export function useSourceRuntime(sources, variables, playing, options = {}) {
  const payloads = reactive({});
  const statuses = reactive({});
  const connections = new Map();
  const pending = new Map();
  let disposed = false;
  const wanted = () => (options.usedIds ? new Set(options.usedIds.value) : null);
  function stop(id) {
    const c = connections.get(id);
    if (!c) return;
    c.active = false;
    c.controller?.abort();
    c.close?.();
    clearTimeout(c.timer);
    connections.delete(id);
  }
  function update(id, payload) {
    payloads[id] = payload;
    statuses[id] = { state: 'ready', message: '已更新', time: Date.now() };
  }
  function start(source, signature) {
    const id = source.id;
    const c = { active: true, signature, retry: 1000 };
    connections.set(id, c);
    const current = () => !disposed && c.active && connections.get(id) === c;
    if (source.kind === 'static') {
      try {
        update(id, selectPayload(source.value, source));
      } catch (error) {
        statuses[id] = { state: 'error', message: error.message };
      }
      return;
    }
    if (source.kind === 'host') {
      statuses[id] = { state: 'waiting', message: '等待宿主推送' };
      if (pending.has(id) && playing.value) update(id, selectPayload(pending.get(id), source));
      return;
    }
    if (!playing.value || (typeof document !== 'undefined' && document.hidden)) {
      statuses[id] = { state: 'paused', message: '已暂停' };
      return;
    }
    if (source.kind === 'websocket') {
      const connect = () => {
        if (!current()) return;
        statuses[id] = { state: 'loading', message: '连接中' };
        const fail = (message) => {
          if (!current()) return;
          statuses[id] = { state: 'error', message };
          c.timer = setTimeout(connect, c.retry);
          c.retry = Math.min(30000, c.retry * 2);
        };
        try {
          c.close = openSocket(
            source,
            variables.value,
            (data) => {
              if (current()) {
                c.retry = 1000;
                update(id, data);
              }
            },
            fail
          );
        } catch (error) {
          fail(error.message);
        }
      };
      connect();
      return;
    }
    const poll = async () => {
      if (!current() || !playing.value || (typeof document !== 'undefined' && document.hidden))
        return;
      c.controller?.abort();
      const controller = new AbortController();
      c.controller = controller;
      statuses[id] = { state: 'loading', message: '更新中' };
      const timeout = setTimeout(() => controller.abort(), Math.max(500, source.timeout || 10000));
      try {
        const payload = await fetchSource(source, variables.value, {
          ...options,
          signal: controller.signal,
        });
        if (current() && c.controller === controller && !controller.signal.aborted)
          update(id, payload);
      } catch (error) {
        if (current() && c.controller === controller)
          statuses[id] = {
            state: 'error',
            message: error.name === 'AbortError' ? '请求超时或已取消' : error.message,
          };
      } finally {
        clearTimeout(timeout);
        if (current() && c.controller === controller && source.interval !== 0) {
          clearTimeout(c.timer);
          c.timer = setTimeout(poll, Math.max(500, source.interval || 3000));
        }
      }
    };
    c.poll = poll;
    void poll();
  }
  function sync() {
    const ids = wanted();
    const selected = (sources.value || []).filter((s) => !ids || ids.has(s.id));
    const next = new Set(selected.map((s) => s.id));
    for (const id of connections.keys())
      if (!next.has(id)) {
        stop(id);
        delete payloads[id];
        delete statuses[id];
        pending.delete(id);
      }
    for (const source of selected) {
      const signature = JSON.stringify([
        source,
        variables.value,
        playing.value,
        typeof document !== 'undefined' && document.hidden,
      ]);
      if (connections.get(source.id)?.signature === signature) continue;
      const old = connections.get(source.id);
      stop(source.id);
      if (old && old.sourceSignature !== JSON.stringify(source)) delete payloads[source.id];
      start(source, signature);
      const c = connections.get(source.id);
      if (c) c.sourceSignature = JSON.stringify(source);
    }
  }
  const stopWatch = watch(
    () => [sources.value, variables.value, playing.value, options.usedIds?.value],
    sync,
    { deep: true, immediate: true }
  );
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', sync);
  function refresh(id) {
    const c = connections.get(id);
    if (!c) return;
    if (c.poll) {
      clearTimeout(c.timer);
      void c.poll();
      return;
    }
    const source = sources.value?.find((s) => s.id === id);
    if (source && ['websocket', 'static'].includes(source.kind)) {
      stop(id);
      start(source, c.signature);
      connections.get(id).sourceSignature = JSON.stringify(source);
    }
  }
  function refreshAll() {
    for (const id of connections.keys()) refresh(id);
  }
  function publish(id, payload) {
    const source = sources.value?.find((s) => s.id === id);
    if (!source || source.kind !== 'host') return false;
    pending.set(id, payload);
    if (connections.has(id) && playing.value) update(id, selectPayload(payload, source));
    return true;
  }
  onScopeDispose(() => {
    disposed = true;
    stopWatch();
    for (const id of connections.keys()) stop(id);
    if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', sync);
  });
  return { payloads, statuses, refresh, refreshAll, publish };
}

export function provideSources(runtime, catalog) {
  provide(SOURCE_RUNTIME_KEY, runtime);
  provide(SOURCE_CATALOG_KEY, catalog);
}
export function injectSources() {
  return { runtime: inject(SOURCE_RUNTIME_KEY, null), catalog: inject(SOURCE_CATALOG_KEY, null) };
}
