import { computed, reactive, watchEffect } from 'vue';
import { useSourceRuntime, collectSourceIds, interpolateTemplate } from '../../data/runtime.js';
import { extractPath, normalizeRows } from '../../data/values.js';

export const pickPath = extractPath;
export { normalizeRows };
export const interpolate = (value, variables) => interpolateTemplate(value, variables, true);

/** Component bindings and interactions share the screen's source connections. */
export function useDataRuntime(project, playing, options = {}) {
  const sources = computed(() => project.value.dataSources || []);
  const variables = computed(() => ({ ...project.value.variables, projectId: project.value.id }));
  const usedIds = computed(() => collectSourceIds(project.value));
  const sourceRuntime = useSourceRuntime(sources, variables, playing, { ...options, usedIds });
  const status = reactive({}),
    filters = reactive({}),
    hidden = reactive({}),
    drill = reactive({});
  watchEffect(() => {
    const ids = new Set(project.value.nodes.map((n) => n.id));
    for (const key of Object.keys(status)) if (!ids.has(key)) delete status[key];
    for (const node of project.value.nodes) {
      status[node.id] =
        node.data.kind === 'static'
          ? { state: 'static', message: '静态数据' }
          : sourceRuntime.statuses[node.data.sourceId] || {
              state: 'waiting',
              message: '请选择数据源',
            };
    }
  });
  function rows(node) {
    const binding = node.data;
    const raw =
      binding.kind === 'static'
        ? binding.rows
        : extractPath(sourceRuntime.payloads[binding.sourceId], binding.path || '');
    let value = normalizeRows(raw, binding.maxRows);
    const f = filters[node.id];
    if (f && value.some((r) => Object.hasOwn(r, f.key)))
      value = value.filter((r) => String(r[f.key]) === String(f.value));
    return drill[node.id]?.rows || value;
  }
  function refresh(node) {
    if (node?.data?.kind === 'source' && node.data.sourceId)
      sourceRuntime.refresh(node.data.sourceId);
  }
  function setVariables(nextVars = {}) {
    if (nextVars && typeof nextVars === 'object')
      project.value.variables = { ...(project.value.variables || {}), ...nextVars };
  }
  function handle(node, on, row = {}) {
    if (on === 'scada') {
      options.onAction?.({ node, on, row, event: null, value: row?.value });
      return;
    }
    const matched = (node.events || []).filter((e) => e.on === on);
    if (!matched.length) {
      if (options.emitAllActions)
        options.onAction?.({ node, on, row, event: null, value: undefined });
      return;
    }
    for (const event of matched) {
      const value =
        typeof event.value === 'string' && event.value.startsWith('$')
          ? extractPath(row, event.value.slice(1))
          : event.value;
      if (event.action === 'emit') {
        options.onAction?.({ node, on, row, event, value });
        continue;
      }
      if (event.action === 'link') {
        try {
          const url = new URL(String(value || event.url || ''), location.origin);
          if (['http:', 'https:'].includes(url.protocol))
            window.open(url.href, '_blank', 'noopener,noreferrer');
        } catch {}
        continue;
      }
      const targets =
        event.target === '*'
          ? project.value.nodes
          : project.value.nodes.filter((n) => n.id === event.target);
      for (const target of targets) {
        if (event.action === 'filter') filters[target.id] = { key: event.key || 'name', value };
        if (event.action === 'refresh') refresh(target);
        if (event.action === 'toggle') hidden[target.id] = !hidden[target.id];
        if (event.action === 'drill') {
          const children = extractPath(row, event.key || 'children');
          if (Array.isArray(children))
            drill[target.id] = { rows: normalizeRows(children), name: row.name || '下钻数据' };
        }
      }
    }
  }
  return {
    rows,
    status,
    filters,
    hidden,
    drill,
    refresh,
    setVariables,
    handle,
    sourceRuntime,
    publish: sourceRuntime.publish,
    clear(id) {
      delete filters[id];
      delete drill[id];
    },
  };
}
