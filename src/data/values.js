/** Read dotted paths, numeric indices and selectors such as devices[id=P01].value. */
export function extractPath(value, path = '') {
  const clean = String(path).trim();
  if (!clean) return value;
  const forbidden = new Set(['__proto__', 'prototype', 'constructor']);
  if (forbidden.has(clean)) return undefined;
  if (value && typeof value === 'object' && Object.hasOwn(value, clean)) return value[clean];
  const tokens = clean.match(/[^.[\]]+|\[[^\]]*\]/g) || [];
  let current = value;
  for (let token of tokens) {
    if (current == null || typeof current !== 'object') return undefined;
    if (token.startsWith('[')) {
      token = token.slice(1, -1).trim();
      const eq = token.indexOf('=');
      if (eq > 0) {
        const key = token.slice(0, eq).trim();
        const expected = token
          .slice(eq + 1)
          .trim()
          .replace(/^['"]|['"]$/g, '');
        if (!Array.isArray(current) || forbidden.has(key)) return undefined;
        current = current.find(
          (item) =>
            item &&
            typeof item === 'object' &&
            Object.hasOwn(item, key) &&
            String(item[key]) === expected
        );
        continue;
      }
      token = token.replace(/^['"]|['"]$/g, '');
    }
    if (forbidden.has(token) || !Object.hasOwn(current, token)) return undefined;
    current = current[token];
  }
  return current;
}

export function discoverPaths(value, maxDepth = 4, limit = 120) {
  const paths = [];
  const add = (path) => {
    if (path && !paths.includes(path) && paths.length < limit) paths.push(path);
  };
  function walk(item, path, depth) {
    if (paths.length >= limit) return;
    if (item == null || typeof item !== 'object' || depth >= maxDepth) return add(path);
    if (Array.isArray(item)) {
      const key = ['id', 'code', 'deviceId', 'key'].find((k) =>
        item.some((v) => v && typeof v === 'object' && v[k] != null && typeof v[k] !== 'object')
      );
      item.slice(0, 8).forEach((v, i) => {
        const part = key && v && v[key] != null ? `[${key}=${v[key]}]` : `[${i}]`;
        walk(v, path + part, depth + 1);
      });
    } else {
      for (const [key, v] of Object.entries(item))
        walk(v, path ? path + '.' + key : key, depth + 1);
    }
  }
  walk(value, '', 0);
  return paths;
}

export function applyTransform(raw, transform) {
  if (raw == null || raw === '' || !transform) return raw;
  let value = raw;
  if (transform.valueMap) {
    const key = String(raw).trim().toLowerCase();
    const match = Object.entries(transform.valueMap).find(([k]) => k.trim().toLowerCase() === key);
    if (match) value = match[1];
  }
  if (transform.scale !== undefined || transform.offset !== undefined) {
    const n = typeof value === 'boolean' ? Number(value) : Number(String(value).trim());
    if (String(value).trim() !== '' && Number.isFinite(n))
      value = Math.round((n * (transform.scale ?? 1) + (transform.offset ?? 0)) * 1e9) / 1e9;
  }
  return value;
}

export function normalizeRows(value, max = 500) {
  const list = Array.isArray(value)
    ? value
    : Array.isArray(value?.data)
      ? value.data
      : Array.isArray(value?.rows)
        ? value.rows
        : value && typeof value === 'object'
          ? [value]
          : [];
  return list
    .slice(0, Math.min(2000, Math.max(1, Number(max) || 500)))
    .map((row, i) =>
      row && typeof row === 'object' && !Array.isArray(row)
        ? row
        : { name: String(i + 1), value: row }
    );
}

export function formatValueMapText(map) {
  return Object.entries(map || {})
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');
}
export function parseValueMapText(text) {
  const entries = text
    .split(/\r?\n/)
    .map((line) => {
      const i = line.indexOf('=');
      return i > 0 ? [line.slice(0, i).trim(), line.slice(i + 1).trim()] : null;
    })
    .filter(
      (entry) => entry && entry[0] && !['__proto__', 'constructor', 'prototype'].includes(entry[0])
    );
  return entries.length ? Object.fromEntries(entries) : undefined;
}
