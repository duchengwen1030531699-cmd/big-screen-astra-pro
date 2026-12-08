/**
 * @fileoverview 静态路由解析与前后端分离 API 地址适配工具。
 * @description
 * - 支持纯前端本地独立运行（默认不主动请求 `/api/session`，避免离线/无后端时报 500）。
 * - 当在 `.env.local` 中设置 `VITE_ENABLE_BACKEND=true` 后，可无缝连接独立后端 `big-screen-astra-pro-server`。
 */

const rawBasePath = import.meta.env?.BASE_URL || '/';
export const basePath = rawBasePath.endsWith('/') ? rawBasePath : `${rawBasePath}/`;
export const isStaticHosting = import.meta.env?.VITE_STATIC_MODE === 'true';

/** 独立后端 API 根地址（同域部署或开发走 Vite Proxy 时为空字符串） */
export const apiBaseUrl = String(import.meta.env?.VITE_API_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

/** 是否启用了后端云端服务（静态托管模式强制关闭；本地默认关闭，需显式开启 VITE_ENABLE_BACKEND=true） */
export const isBackendEnabled = !isStaticHosting && import.meta.env?.VITE_ENABLE_BACKEND === 'true';

/** 运行时注入的静态资源根路径（供中间件接入方指向自定义 CDN 或宿主 public 目录） */
let runtimeAssetBaseUrl = '';

/**
 * 设置中间件运行时静态资源根路径（如 `https://cdn.example.com/astra` 或 `/astra`）。
 * 传入空字符串时恢复为默认构建期 `BASE_URL` 解析规则。
 * @param {string} [url='']
 * @returns {string}
 */
export function setAssetBaseUrl(url = '') {
  runtimeAssetBaseUrl = typeof url === 'string' ? url.trim().replace(/\/+$/, '') : '';
  return runtimeAssetBaseUrl;
}

/**
 * 获取当前生效的静态资源根路径。
 * @returns {string}
 */
export function getAssetBaseUrl() {
  return runtimeAssetBaseUrl;
}

/**
 * 解析内置静态素材路径；若配置了 `runtimeAssetBaseUrl` 则优先拼接该根路径。
 * @param {string} [value='']
 * @returns {string}
 */
export function assetPath(value = '') {
  if (typeof value !== 'string' || !value) return value;
  if (!runtimeAssetBaseUrl) return sitePath(value);
  if (/^(https?:|blob:|data:|\/\/)/i.test(value)) return value;
  if (value.startsWith('/assets/')) {
    return runtimeAssetBaseUrl.endsWith('/assets')
      ? `${runtimeAssetBaseUrl}${value.slice('/assets'.length)}`
      : `${runtimeAssetBaseUrl}${value}`;
  }
  if (value.startsWith('assets/')) {
    return runtimeAssetBaseUrl.endsWith('/assets')
      ? `${runtimeAssetBaseUrl}/${value.slice('assets/'.length)}`
      : `${runtimeAssetBaseUrl}/${value}`;
  }
  return sitePath(value);
}

export function sitePath(value = '/') {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return value;
  if (runtimeAssetBaseUrl && value.startsWith('/assets/')) {
    return runtimeAssetBaseUrl.endsWith('/assets')
      ? `${runtimeAssetBaseUrl}${value.slice('/assets'.length)}`
      : `${runtimeAssetBaseUrl}${value}`;
  }
  if (basePath === '/' || value.startsWith(basePath)) return value;
  return basePath + value.slice(1);
}

export function routePath(pathname = window.location.pathname) {
  const normalizedBase = basePath.replace(/\/+$/, '');
  const path =
    normalizedBase && (pathname === normalizedBase || pathname.startsWith(`${normalizedBase}/`))
      ? '/' + pathname.slice(normalizedBase.length).replace(/^\/+/, '')
      : pathname;
  return path.replace(/\/+$/, '') || '/';
}

/**
 * 解析后端 API 请求路径：若配置了 `VITE_API_BASE_URL` 则自动拼接独立后端域名，否则保留相对路径交由 Vite Proxy 或同域网关转发。
 * @param {string} path 以 `/` 开头的接口路径（如 `/api/session`）
 * @returns {string}
 */
export function apiUrl(path) {
  if (typeof path !== 'string' || !path.startsWith('/')) return path;
  return apiBaseUrl ? `${apiBaseUrl}${path}` : path;
}
