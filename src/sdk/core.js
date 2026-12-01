// @ts-check
/**
 * @fileoverview Astra Studio 纯逻辑核心与适配器契约导出入口（无 UI 组件依赖）。
 */

export {
  validateProject,
  projectForExport,
  migrateProject,
  safeMediaUrl,
} from '../workbench/schema.js';
export {
  catalog,
  getCatalog,
  chartTypes,
  themes,
  themeById,
  borderStyles,
  backgroundStyles,
  createNode,
} from '../workbench/catalog.js';
export { templates, makeProject } from '../workbench/templates.js';
export { createHistoryManager } from '../workbench/history.js';
export {
  bounds,
  snapPosition,
  snapResize,
  scaleSelection,
  alignNodes,
  distributeNodes,
  fitScale,
} from '../workbench/layout.js';
export {
  createWidgetRegistry,
  defaultRegistry,
  registerWidget,
  unregisterWidget,
  getWidget,
  hasWidget,
  listCustomWidgets,
} from '../workbench/registry.js';
export {
  createIndexedDbStorageAdapter,
  createHttpStorageAdapter,
  revokeBlobUrls,
} from './adapters.js';
export {
  ASTRA_CONTEXT_KEY,
  DEFAULT_EMBEDDED_FEATURES,
  DEFAULT_STANDALONE_FEATURES,
  provideAstraContext,
  useAstraContext,
} from './context.js';
export { setAssetBaseUrl, getAssetBaseUrl, assetPath, sitePath } from '../paths.js';
export {
  uiThemes,
  DEFAULT_UI_THEME,
  UI_THEME_STORAGE_KEY,
  isValidUiTheme,
  resolveUiTheme,
  loadSavedUiTheme,
  saveUiTheme,
} from '../workbench/ui-themes.js';
export {
  normalizeComponentPath,
  stripVueExt,
  isRemoteEsmUrl,
  isUnsafeComponentPath,
  extractComponentMeta,
  listAvailableComponents,
  loadAvailableComponents,
  matchComponentEntry,
  resolveHostComponent,
  parseComponentProps,
} from '../workbench/component-loader.js';
