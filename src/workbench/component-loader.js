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

/** 缓存懒加载工厂函数对应的组件显示元数据，避免重复执行 `() => import(...)` */
const loaderMetaCache = new WeakMap();

/**
 * 从路径提取不含扩展名的文件名。
 * @param {string} rawPath
 * @returns {string}
 */
function fileBaseName(rawPath) {
  const norm = normalizeComponentPath(rawPath) || String(rawPath || '').trim();
  const base = norm.split('/').pop() || '';
  return stripVueExt(base);
}

/**
 * 判断某个值是否为懒加载工厂函数（而非 Vue 类组件/函数式组件）。
 * @param {unknown} val
 * @returns {val is () => Promise<any>}
 */
function isLazyLoaderFn(val) {
  if (typeof val !== 'function') return false;
  const fn = /** @type {any} */ (val);
  return !fn.prototype?.render && !fn.setup && !fn.render;
}

/**
 * 判断某个值是否为带 `component` 字段的组件描述对象。
 * @param {unknown} val
 * @returns {boolean}
 */
function isComponentDescriptor(val) {
  return Boolean(
    val &&
    typeof val === 'object' &&
    !Array.isArray(val) &&
    'component' in val &&
    !isVueComponentLike(val)
  );
}

/**
 * 规整文本名称，屏蔽空白字符并限制长度。
 * @param {unknown} raw
 * @returns {string}
 */
function cleanLabel(raw) {
  return typeof raw === 'string' ? raw.trim().slice(0, 80) : '';
}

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
 * 从组件定义、模块导出或描述对象中提取显示名称与描述。
 * 优先级：描述对象(title/label/name) -> 模块导出 astraMeta -> 组件选项(astraTitle/astraName/title/label/name) -> 文件名。
 * @param {any} rawTarget
 * @param {string} [fallbackPath='']
 * @returns {{ name: string, description: string, hasCustomName: boolean }}
 */
export function extractComponentMeta(rawTarget, fallbackPath = '') {
  const fallback = fileBaseName(fallbackPath) || String(fallbackPath || '').trim();
  const isDesc = isComponentDescriptor(rawTarget);
  const desc = isDesc ? /** @type {Record<string, any>} */ (rawTarget) : null;
  const mod = isDesc ? desc?.component : rawTarget;
  const comp = mod && typeof mod === 'object' ? mod.default || mod.Component || mod : mod;
  const modObj = mod && typeof mod === 'object' ? /** @type {Record<string, any>} */ (mod) : null;
  const compObj =
    comp && (typeof comp === 'object' || typeof comp === 'function')
      ? /** @type {Record<string, any>} */ (comp)
      : null;

  const customName =
    cleanLabel(desc?.title) ||
    cleanLabel(desc?.label) ||
    cleanLabel(desc?.name) ||
    cleanLabel(modObj?.astraMeta?.title) ||
    cleanLabel(modObj?.astraMeta?.label) ||
    cleanLabel(modObj?.astraMeta?.name) ||
    cleanLabel(compObj?.astraTitle) ||
    cleanLabel(compObj?.astraName) ||
    cleanLabel(compObj?.title) ||
    cleanLabel(compObj?.label) ||
    cleanLabel(compObj?.name);

  const inferredName = cleanLabel(compObj?.__name) || fallback;
  const description =
    cleanLabel(desc?.description) ||
    cleanLabel(modObj?.astraMeta?.description) ||
    cleanLabel(compObj?.astraDescription) ||
    '';

  return {
    name: customName || inferredName,
    description,
    hasCustomName: Boolean(customName),
  };
}

/**
 * 统计同名条目并自动追加相对路径区分，返回排序后的条目列表。
 * @param {Array<{ path: string, name: string, normalized: string, description: string, pendingLazy?: boolean }>} rawEntries
 * @returns {AstraComponentEntry[]}
 */
function finalizeComponentEntries(rawEntries) {
  const nameCounts = new Map();
  for (const item of rawEntries) {
    if (!item.pendingLazy) {
      nameCounts.set(item.name, (nameCounts.get(item.name) || 0) + 1);
    }
  }
  const entries = rawEntries.map((item) => {
    let label;
    if (item.pendingLazy) {
      label = item.normalized;
    } else if ((nameCounts.get(item.name) || 0) > 1) {
      label = `${item.name} (${item.normalized})`;
    } else {
      label = item.name;
    }
    return {
      path: item.path,
      name: item.name,
      label,
      normalized: item.normalized,
      ...(item.description ? { description: item.description } : {}),
    };
  });
  entries.sort((a, b) => a.label.localeCompare(b.label, 'zh-CN'));
  return entries;
}

/**
 * 从宿主注入的组件映射表同步提取组件条目列表（已缓存或同步组件直接显示自定义名称）。
 * @param {AstraComponentMap | null | undefined} components
 * @returns {AstraComponentEntry[]}
 */
export function listAvailableComponents(components) {
  if (!components || typeof components !== 'object') return [];
  const rawEntries = [];
  for (const key of Object.keys(components)) {
    const val = components[key];
    if (!val) continue;
    const normalized = normalizeComponentPath(key) || key;
    if (isLazyLoaderFn(val)) {
      const cached = loaderMetaCache.get(val);
      if (cached) {
        rawEntries.push({
          path: key,
          name: cached.name,
          normalized,
          description: cached.description,
        });
      } else {
        rawEntries.push({
          path: key,
          name: fileBaseName(key) || normalized,
          normalized,
          description: '',
          pendingLazy: true,
        });
      }
      continue;
    }
    const meta = extractComponentMeta(val, key);
    rawEntries.push({
      path: key,
      name: meta.name,
      normalized,
      description: meta.description,
    });
  }
  return finalizeComponentEntries(rawEntries);
}

/**
 * 异步扫描并解析宿主组件库中全部组件的显示名称（支持 `import.meta.glob()` 懒加载组件内部 `defineOptions`）。
 * @param {AstraComponentMap | null | undefined} components
 * @returns {Promise<AstraComponentEntry[]>}
 */
export async function loadAvailableComponents(components) {
  if (!components || typeof components !== 'object') return [];
  const keys = Object.keys(components).filter((k) => Boolean(components[k]));
  const rawEntries = await Promise.all(
    keys.map(async (key) => {
      const val = components[key];
      const normalized = normalizeComponentPath(key) || key;
      const fallback = fileBaseName(key) || normalized;

      if (isComponentDescriptor(val)) {
        const desc = /** @type {Record<string, any>} */ (val);
        const descMeta = extractComponentMeta(desc, key);
        if (descMeta.hasCustomName) {
          return {
            path: key,
            name: descMeta.name,
            normalized,
            description: descMeta.description,
          };
        }
        if (isLazyLoaderFn(desc.component)) {
          let cached = loaderMetaCache.get(desc.component);
          if (!cached) {
            try {
              const mod = await desc.component();
              cached = extractComponentMeta({ ...desc, component: mod }, key);
            } catch {
              cached = { name: fallback, description: descMeta.description, hasCustomName: false };
            }
            loaderMetaCache.set(desc.component, cached);
          }
          return {
            path: key,
            name: cached.name || fallback,
            normalized,
            description: descMeta.description || cached.description || '',
          };
        }
        return {
          path: key,
          name: descMeta.name,
          normalized,
          description: descMeta.description,
        };
      }

      if (isLazyLoaderFn(val)) {
        let cached = loaderMetaCache.get(val);
        if (!cached) {
          try {
            const mod = await val();
            cached = extractComponentMeta(mod, key);
          } catch {
            cached = { name: fallback, description: '', hasCustomName: false };
          }
          loaderMetaCache.set(val, cached);
        }
        return {
          path: key,
          name: cached.name || fallback,
          normalized,
          description: cached.description || '',
        };
      }

      const meta = extractComponentMeta(val, key);
      return {
        path: key,
        name: meta.name,
        normalized,
        description: meta.description,
      };
    })
  );
  return finalizeComponentEntries(rawEntries);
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
      obj.render || obj.setup || obj.template || obj.__name || obj.__vccOpts || obj.__asyncLoader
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
  let resolved = isComponentDescriptor(target) ? target.component : target;
  if (isLazyLoaderFn(resolved)) {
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
