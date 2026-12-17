/**
 * @fileoverview Astra 大屏展示端轻量播放器导出入口（不包含设计器代码与工作台样式）。
 */

import '../workbench/runtime/screen.css';
import '../workbench/runtime/sector.css';
import ScreenPlayer from '../workbench/components/ScreenPlayer.vue';
import ScreenCanvas from '../workbench/components/ScreenCanvas.vue';

export const AstraPlayer = ScreenPlayer;
export { ScreenPlayer, ScreenCanvas };
export {
  useDataRuntime,
  interpolate,
  pickPath,
  normalizeRows,
} from '../workbench/runtime/data.js';
export { fetchSource, testSource } from '../data/runtime.js';
export {
  validateProject,
  migrateProject,
  registerWidget,
  unregisterWidget,
  getWidget,
  hasWidget,
  listCustomWidgets,
  createWidgetRegistry,
  setAssetBaseUrl,
  getAssetBaseUrl,
  assetPath,
  provideAstraContext,
  useAstraContext,
} from './core.js';
