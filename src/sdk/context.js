// @ts-check
/**
 * @fileoverview Vue 3 中间件全局/局部依赖注入上下文。
 * @description 通过 `provide` / `inject` 传递存储适配器、请求适配器、资源基路径、组件注册表与功能开关，
 * 同时兼容在非组件 setup 环境下（如独立校验脚本）安全回退到默认实现。
 */

import { getCurrentInstance, inject, provide } from 'vue';
import { setAssetBaseUrl, getAssetBaseUrl } from '../paths.js';
import { defaultRegistry } from '../workbench/registry.js';
import { createIndexedDbStorageAdapter } from './adapters.js';

/** @typedef {import('../types/astra.d.ts').AstraPluginOptions} AstraPluginOptions */
/** @typedef {import('../types/astra.d.ts').AstraFeatureFlags} AstraFeatureFlags */
/** @typedef {import('../types/astra.d.ts').AstraStorageAdapter} AstraStorageAdapter */
/** @typedef {import('../types/astra.d.ts').AstraWidgetRegistry} AstraWidgetRegistry */
/** @typedef {import('../types/astra.d.ts').AstraUiThemeId} AstraUiThemeId */
/** @typedef {import('../types/astra.d.ts').AstraComponentMap} AstraComponentMap */
/** @typedef {import('../types/astra.d.ts').AstraComponentResolver} AstraComponentResolver */

/** Vue provide/inject 注入键 */
export const ASTRA_CONTEXT_KEY = Symbol('astra-context');

/** 内嵌中间件模式下的默认功能开关（隐藏强依赖云端后端的 AI 与公开分享） */
export const DEFAULT_EMBEDDED_FEATURES = /** @type {Required<AstraFeatureFlags>} */ ({
  ai: false,
  templates: true,
  headerStudio: true,
  codeEditor: true,
  publish: false,
  projects: true,
  snapshots: true,
  export: true,
});

/** 独立应用模式下的默认功能开关（保留完整原版入口） */
export const DEFAULT_STANDALONE_FEATURES = /** @type {Required<AstraFeatureFlags>} */ ({
  ai: true,
  templates: true,
  headerStudio: true,
  codeEditor: true,
  publish: true,
  projects: true,
  snapshots: true,
  export: true,
});

/** @type {AstraStorageAdapter | undefined} */
let defaultStorageSingleton;

/**
 * 懒创建默认 IndexedDB 存储适配器单例。
 * @returns {AstraStorageAdapter}
 */
function getDefaultStorage() {
  return (defaultStorageSingleton ||= createIndexedDbStorageAdapter());
}

/**
 * 解析并合并父级上下文与当前局部覆盖参数（不要求必须在 setup 内调用）。
 * @param {AstraPluginOptions} [overrides={}]
 * @returns {{
 *   storage: AstraStorageAdapter,
 *   request: AstraPluginOptions['request'],
 *   transformResponse: AstraPluginOptions['transformResponse'],
 *   assetBaseUrl: string,
 *   registry: AstraWidgetRegistry,
 *   components: AstraComponentMap | null,
 *   resolveComponent: AstraComponentResolver | undefined,
 *   features: AstraFeatureFlags,
 *   uiTheme: AstraUiThemeId | undefined,
 *   onAction: AstraPluginOptions['onAction'],
 * }}
 */
export function useAstraContext(overrides = {}) {
  const inherited = getCurrentInstance() ? inject(ASTRA_CONTEXT_KEY, null) : null;
  const assetBaseUrl =
    typeof overrides.assetBaseUrl === 'string' && overrides.assetBaseUrl
      ? overrides.assetBaseUrl
      : inherited?.assetBaseUrl || getAssetBaseUrl() || '';
  const mergedComponents =
    inherited?.components || overrides.components
      ? { ...(inherited?.components || {}), ...(overrides.components || {}) }
      : null;

  return {
    storage: overrides.storage || inherited?.storage || getDefaultStorage(),
    request: overrides.request || inherited?.request,
    transformResponse: overrides.transformResponse || inherited?.transformResponse,
    assetBaseUrl,
    registry: overrides.registry || inherited?.registry || defaultRegistry,
    components: mergedComponents,
    resolveComponent: overrides.resolveComponent || inherited?.resolveComponent,
    features: {
      ...(inherited?.features || {}),
      ...(overrides.features || {}),
    },
    uiTheme: overrides.uiTheme || inherited?.uiTheme,
    onAction: overrides.onAction || inherited?.onAction,
  };
}

/**
 * 在当前 Vue 组件树中提供 Astra 中间件上下文（需在 setup 中调用）。
 * @param {AstraPluginOptions} [options={}]
 */
export function provideAstraContext(options = {}) {
  const ctx = useAstraContext(options);
  if (typeof options.assetBaseUrl === 'string' && options.assetBaseUrl) {
    setAssetBaseUrl(options.assetBaseUrl);
  }
  if (Array.isArray(options.widgets)) {
    for (const def of options.widgets) {
      ctx.registry.registerWidget(def);
    }
  }
  if (getCurrentInstance()) {
    provide(ASTRA_CONTEXT_KEY, ctx);
  }
  return ctx;
}
