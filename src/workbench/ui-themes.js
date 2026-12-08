// @ts-check
/**
 * @fileoverview Astra Studio 工作台 UI 高对比度主题定义与本地持久化模块。
 * @description 参考 Claude Code 暖纸/炭黑及高对比度工程工具配色规范，提供 3 套清晰易读的工作台皮肤。
 */

/** @typedef {import('../types/astra.d.ts').AstraUiTheme} AstraUiTheme */
/** @typedef {import('../types/astra.d.ts').AstraUiThemeId} AstraUiThemeId */

/** 浏览器 localStorage 存储工作台主题偏好的键名 */
export const UI_THEME_STORAGE_KEY = 'astra:ui-theme';

/** 默认启用的工作台主题（极简明灰，纯白面板与墨黑靛蓝高对比浅色） */
export const DEFAULT_UI_THEME = /** @type {AstraUiThemeId} */ ('slate-light');

/** @type {AstraUiTheme[]} 内置高对比度工作台主题列表 */
export const uiThemes = [
  {
    id: 'claude-light',
    name: '暖纸陶土',
    mode: 'light',
    description: '暖米纸底 · 炭黑高对比文字',
    swatches: ['#FAF9F5', '#141413', '#C45D3A'],
  },
  {
    id: 'claude-dark',
    name: '暗夜陶土',
    mode: 'dark',
    description: '暖炭暗底 · 专注深色大屏画布',
    swatches: ['#21211E', '#F3F2EC', '#D97757'],
  },
  {
    id: 'slate-light',
    name: '极简明灰',
    mode: 'light',
    description: '纯白面板 · 墨黑靛蓝高清晰',
    swatches: ['#FFFFFF', '#0F172A', '#0F6CBD'],
  },
];

/**
 * 判断指定主题 ID 是否受支持。
 * @param {unknown} id
 * @returns {id is AstraUiThemeId}
 */
export function isValidUiTheme(id) {
  return typeof id === 'string' && uiThemes.some((t) => t.id === id);
}

/**
 * 规范化工作台主题 ID；传入非法或空值时回退至默认主题。
 * @param {unknown} id
 * @returns {AstraUiThemeId}
 */
export function resolveUiTheme(id) {
  return isValidUiTheme(id) ? id : DEFAULT_UI_THEME;
}

/**
 * 从 localStorage 安全读取用户上次选择的工作台主题。
 * @returns {AstraUiThemeId}
 */
export function loadSavedUiTheme() {
  try {
    if (typeof localStorage === 'undefined') return DEFAULT_UI_THEME;
    return resolveUiTheme(localStorage.getItem(UI_THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_UI_THEME;
  }
}

/**
 * 将工作台主题偏好安全保存至 localStorage。
 * @param {unknown} id
 * @returns {AstraUiThemeId}
 */
export function saveUiTheme(id) {
  const resolved = resolveUiTheme(id);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(UI_THEME_STORAGE_KEY, resolved);
    }
  } catch {}
  return resolved;
}
