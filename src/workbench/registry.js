// @ts-check
/**
 * @fileoverview Vue 3 自定义大屏组件注册中心。
 * @description 支持业务宿主项目在不修改源码的前提下动态注册自定义 `.vue` 大屏组件与专属属性面板。
 */

import { shallowRef } from 'vue';

/** @typedef {import('../types/astra.d.ts').AstraWidgetDefinition} AstraWidgetDefinition */
/** @typedef {import('../types/astra.d.ts').AstraWidgetRegistry} AstraWidgetRegistry */

/**
 * 创建一个独立的大屏自定义组件注册中心实例。
 * @returns {AstraWidgetRegistry}
 */
export function createWidgetRegistry() {
  /** @type {Map<string, AstraWidgetDefinition>} */
  const store = new Map();
  const version = shallowRef(0);

  /**
   * 注册一个自定义大屏组件。
   * @param {AstraWidgetDefinition} def
   * @returns {AstraWidgetDefinition}
   */
  function registerWidget(def) {
    if (!def || typeof def.type !== 'string' || !def.type.trim()) {
      throw Error('自定义组件必须提供有效的 type 标识');
    }
    if (!def.name || typeof def.name !== 'string') {
      throw Error(`自定义组件 "${def.type}" 必须提供 name 显示名称`);
    }
    if (!def.component) {
      throw Error(`自定义组件 "${def.type}" 必须提供 component Vue 组件`);
    }
    const normalized = {
      category: '业务组件',
      icon: 'Box',
      description: '宿主项目自定义组件',
      ...def,
      type: def.type.trim(),
    };
    store.set(normalized.type, normalized);
    version.value += 1;
    return normalized;
  }

  /**
   * 注销指定类型的自定义组件。
   * @param {string} type
   * @returns {boolean}
   */
  function unregisterWidget(type) {
    const removed = store.delete(type);
    if (removed) version.value += 1;
    return removed;
  }

  /**
   * 根据类型获取已注册的自定义组件定义。
   * @param {string} type
   * @returns {AstraWidgetDefinition | undefined}
   */
  function getWidget(type) {
    void version.value;
    return store.get(type);
  }

  /**
   * 判断指定类型是否已注册为自定义组件。
   * @param {string} type
   * @returns {boolean}
   */
  function hasWidget(type) {
    void version.value;
    return store.has(type);
  }

  /**
   * 列出当前所有已注册的自定义组件。
   * @returns {AstraWidgetDefinition[]}
   */
  function listWidgets() {
    void version.value;
    return [...store.values()];
  }

  /**
   * 清空全部已注册自定义组件。
   * @returns {void}
   */
  function clear() {
    if (!store.size) return;
    store.clear();
    version.value += 1;
  }

  return {
    registerWidget,
    unregisterWidget,
    getWidget,
    hasWidget,
    listWidgets,
    clear,
  };
}

/** 默认全局自定义组件注册表实例 */
export const defaultRegistry = createWidgetRegistry();

/**
 * 向全局默认注册表注册自定义大屏组件。
 * @param {AstraWidgetDefinition} def
 * @returns {AstraWidgetDefinition}
 */
export function registerWidget(def) {
  return defaultRegistry.registerWidget(def);
}

/**
 * 从全局默认注册表注销自定义大屏组件。
 * @param {string} type
 * @returns {boolean}
 */
export function unregisterWidget(type) {
  return defaultRegistry.unregisterWidget(type);
}

/**
 * 从全局默认注册表读取自定义大屏组件。
 * @param {string} type
 * @returns {AstraWidgetDefinition | undefined}
 */
export function getWidget(type) {
  return defaultRegistry.getWidget(type);
}

/**
 * 判断全局默认注册表中是否包含指定自定义组件。
 * @param {string} type
 * @returns {boolean}
 */
export function hasWidget(type) {
  return defaultRegistry.hasWidget(type);
}

/**
 * 列出全局默认注册表中的所有自定义组件。
 * @returns {AstraWidgetDefinition[]}
 */
export function listCustomWidgets() {
  return defaultRegistry.listWidgets();
}
