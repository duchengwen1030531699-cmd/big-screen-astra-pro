// @ts-check
/**
 * @fileoverview 宿主 Vue 3 项目组件按路径解析、匹配与动态加载模块。
 * @description 支持从宿主传入的 `components`（支持 Vite `import.meta.glob()` 映射表）、
 * 自定义 `resolveComponent(path)` 工厂以及远程 ESM `.js/.mjs` 地址加载并渲染外部 Vue 组件。
 */

/** @typedef {import('../types/astra.d.ts').AstraComponentMap} AstraComponentMap */
/** @typedef {import('../types/astra.d.ts').AstraComponentResolver} AstraComponentResolver */
/** @typedef {import('../types/astra.d.ts').AstraComponentEntry} AstraComponentEntry */

const UNSAFE_PROTOCOL_RE = /^(?:javascript|vbscript|data|file):/i;
const REMOTE_ESM_RE = /^(?:https?:\/\/|\/(?!\/)).+\.(?:m?js)(?:[?#].*)?$/i;
const EXT_RE = /\.(?:vue|jsx|tsx|mjs|js|ts)$/i;

/**
 * 校验组件地址是否包含非法协议或目录穿越 `..` 分段。
 * @param {string} raw
 * @returns {boolean}
 */
export function isUnsafeComponentPath(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return false;
  if (UNSAFE_PROTOCOL_RE.test(trimmed)) return true;
  if (/^https?:\/\//i.test(trimmed)) return false;
  const segments = trimmed.replaceAll('\\', '/').split('/');
  return segments.some((s) => s === '..');
}

/**
 * 将各种写法的组件路径归一化，方便跨 `@/`、`src/`、`./` 前缀匹配。
 * @param {string} raw
 * @returns {string}
 */
export function normalizeComponentPath(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed || isUnsafeComponentPath(trimmed)) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  let path = trimmed.replaceAll('\\', '/').replace(/\/{2,}/g, '/');
  path = path.replace(/^\/+/, '');
  path = path.replace(/^(?:\.\/)+/, '');
  if (path.startsWith('@/') || path.startsWith('~/')) {
    path = path.slice(2);
  }
  if (path.startsWith('src/')) {
    path = path.slice(4);
  }
  return path;
}

/**
 * 去除文件扩展名（`.vue` / `.js` / `.ts` / `.jsx` / `.tsx` / `.mjs`），用于简写匹配。
 * @param {string} path
 * @returns {string}
 */
export function stripVueExt(path) {
  return String(path || '').replace(EXT_RE, '');
}

/**
 * 判断某个字符串是否为浏览器可直接动态 import 的 ESM `.js/.mjs` 地址。
 * @param {string} rawPath
 * @returns {boolean}
 */
export function isRemoteEsmUrl(rawPath) {
  const trimmed = String(rawPath || '').trim();
  if (!trimmed || isUnsafeComponentPath(trimmed)) return false;
  return REMOTE_ESM_RE.test(trimmed);
}

/**
 * 从宿主注入的组件映射表提取可展示的组件条目列表（按友好路径排序）。
 * @param {AstraComponentMap | null | undefined} components
 * @returns {AstraComponentEntry[]}
 */
export function listAvailableComponents(components) {
  if (!components || typeof components !== 'object') return [];
  /** @type {AstraComponentEntry[]} */
  const entries = [];
  for (const key of Object.keys(components)) {
    const val = components[key];
    if (!val) continue;
    const normalized = normalizeComponentPath(key) || key;
    entries.push({
      path: key,
      label: normalized,
      normalized,
    });
  }
  entries.sort((a, b) => a.label.localeCompare(b.label, 'zh-CN'));
  return entries;
}

/**
 * 在宿主 `components` 映射表中智能匹配指定路径的组件。
 * 优先级：原始 key 精确匹配 -> 归一化精确匹配 -> 去扩展名匹配 -> 尾部唯一路径匹配。
 * @param {string} rawPath
 * @param {AstraComponentMap | null | undefined} components
 * @returns {{ key: string, loader: any } | null}
 */
export function matchComponentEntry(rawPath, components) {
  if (!components || typeof components !== 'object') return null;
  const trimmed = String(rawPath || '').trim();
  if (!trimmed || isUnsafeComponentPath(trimmed)) return null;

  if (Object.hasOwn(components, trimmed) && components[trimmed]) {
    return { key: trimmed, loader: components[trimmed] };
  }

  const targetNorm = normalizeComponentPath(trimmed);
  if (!targetNorm) return null;
  const targetNoExt = stripVueExt(targetNorm);

  const keys = Object.keys(components).filter((k) => Boolean(components[k]));
  const items = keys.map((key) => {
    const norm = normalizeComponentPath(key);
    return { key, norm, noExt: stripVueExt(norm) };
  });

  const exactNorm = items.filter((item) => item.norm === targetNorm);
  if (exactNorm.length === 1) {
    return { key: exactNorm[0].key, loader: components[exactNorm[0].key] };
  }

  const exactNoExt = items.filter((item) => item.noExt === targetNoExt);
  if (exactNoExt.length === 1) {
    return { key: exactNoExt[0].key, loader: components[exactNoExt[0].key] };
  }

  const suffixMatches = items.filter(
    (item) => item.norm.endsWith('/' + targetNorm) || item.noExt.endsWith('/' + targetNoExt)
  );
  if (suffixMatches.length === 1) {
    return { key: suffixMatches[0].key, loader: components[suffixMatches[0].key] };
  }
  if (suffixMatches.length > 1) {
    const candidates = suffixMatches
      .slice(0, 3)
      .map((m) => m.key)
      .join('、');
    throw Error(`存在多个同名组件（${candidates}），请填写更完整的相对路径`);
  }

  return null;
}

/**
 * 判断一个值是否为合法的 Vue 3 组件定义对象或构造函数。
 * @param {unknown} candidate
 * @returns {boolean}
 */
function isVueComponentLike(candidate) {
  if (!candidate) return false;
  if (typeof candidate === 'function') {
    const fn = /** @type {any} */ (candidate);
    return Boolean(fn.prototype?.render || fn.render || fn.setup || fn.__name || fn.name);
  }
  if (typeof candidate === 'object') {
    const obj = /** @type {Record<string, any>} */ (candidate);
    return Boolean(
      obj.render ||
      obj.setup ||
      obj.template ||
      obj.__name ||
      obj.__vccOpts ||
      obj.__asyncLoader ||
      typeof obj.name === 'string'
    );
  }
  return false;
}

/**
 * 执行同步对象、Promise 或 `() => Promise<Module>` 懒加载工厂并解包 Vue 组件。
 * @param {any} target
 * @returns {Promise<any>}
 */
async function unwrapComponentTarget(target) {
  if (!target) return null;
  let resolved = target;
  if (
    typeof resolved === 'function' &&
    !resolved.prototype?.render &&
    !resolved.setup &&
    !resolved.render
  ) {
    resolved = resolved();
  }
  if (resolved && typeof resolved.then === 'function') {
    resolved = await resolved;
  }
  const comp = resolved?.default || resolved?.Component || resolved;
  return isVueComponentLike(comp) ? comp : null;
}

/**
 * 根据开发者填写的组件地址解析并加载外部 Vue 组件。
 * @param {string} rawPath 组件地址（支持 `@/components/...`、`src/...`、相对短路径或远程 `.js/.mjs`）
 * @param {{
 *   components?: AstraComponentMap | null,
 *   resolveComponent?: AstraComponentResolver | null,
 * }} [options={}]
 * @returns {Promise<{
 *   ok: boolean,
 *   empty?: boolean,
 *   component?: any,
 *   matchedPath?: string,
 *   source?: 'resolver' | 'registry' | 'remote-esm',
 *   error?: string,
 * }>}
 */
export async function resolveHostComponent(rawPath, options = {}) {
  const trimmed = String(rawPath || '').trim();
  if (!trimmed) {
    return { ok: false, empty: true, error: '' };
  }
  if (isUnsafeComponentPath(trimmed)) {
    return { ok: false, error: '组件地址包含非法路径或协议' };
  }

  try {
    if (typeof options.resolveComponent === 'function') {
      const fromResolver = await unwrapComponentTarget(await options.resolveComponent(trimmed));
      if (fromResolver) {
        return { ok: true, component: fromResolver, matchedPath: trimmed, source: 'resolver' };
      }
    }

    const matched = matchComponentEntry(trimmed, options.components);
    if (matched) {
      const component = await unwrapComponentTarget(matched.loader);
      if (!component) {
        return { ok: false, error: `路径「${matched.key}」导出的不是有效的 Vue 组件` };
      }
      return { ok: true, component, matchedPath: matched.key, source: 'registry' };
    }

    if (isRemoteEsmUrl(trimmed)) {
      const mod = await import(/* @vite-ignore */ trimmed);
      const component = await unwrapComponentTarget(mod);
      if (!component) {
        return { ok: false, error: `远程模块「${trimmed}」未导出有效的 Vue 组件` };
      }
      return { ok: true, component, matchedPath: trimmed, source: 'remote-esm' };
    }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }

  const hasRegistry =
    options.components &&
    typeof options.components === 'object' &&
    Object.keys(options.components).length > 0;
  if (hasRegistry) {
    return {
      ok: false,
      error: `未在宿主组件库中找到组件「${trimmed}」，请核对路径或从组件库列表选择`,
    };
  }
  return {
    ok: false,
    error: `无法加载组件「${trimmed}」。请在宿主 Vue 3 项目中通过 createAstra({ components: import.meta.glob('@/components/**/*.vue') }) 或 :components 注入组件库`,
  };
}

/**
 * 解析代码组件的 JSON Props 参数字符串，确保返回普通键值对象。
 * @param {unknown} raw
 * @returns {{ ok: boolean, value: Record<string, any>, error: string }}
 */
export function parseComponentProps(raw) {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return { ok: true, value: /** @type {Record<string, any>} */ (raw), error: '' };
  }
  const text = String(raw ?? '').trim();
  if (!text) return { ok: true, value: {}, error: '' };
  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        ok: false,
        value: {},
        error: '组件参数必须为 JSON 对象，例如 {"title":"实时产线"}',
      };
    }
    return { ok: true, value: parsed, error: '' };
  } catch (err) {
    return {
      ok: false,
      value: {},
      error: err instanceof Error ? `JSON 格式错误：${err.message}` : 'JSON 格式错误',
    };
  }
}
