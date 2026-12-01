/**
 * @fileoverview Astra Studio Vue 3 中间件完整入口，支持 `app.use(createAstra(options))` 全局安装。
 */

import { setAssetBaseUrl } from '../paths.js';
import { ASTRA_CONTEXT_KEY, useAstraContext } from './context.js';
import { AstraPlayer } from './player.js';
import { AstraWorkbench } from './editor.js';

/** @typedef {import('../types/astra.d.ts').AstraPluginOptions} AstraPluginOptions */

/**
 * 创建 Astra Vue 3 插件，统一注入适配器、静态资源路径、自定义组件及全局组件注册。
 * @param {AstraPluginOptions} [options={}]
 * @returns {{ install(app: import('vue').App): void }}
 */
export function createAstra(options = {}) {
  return {
    install(app) {
      const ctx = useAstraContext(options);
      if (typeof options.assetBaseUrl === 'string' && options.assetBaseUrl) {
        setAssetBaseUrl(options.assetBaseUrl);
      }
      if (Array.isArray(options.widgets)) {
        for (const def of options.widgets) {
          ctx.registry.registerWidget(def);
        }
      }
      app.provide(ASTRA_CONTEXT_KEY, ctx);
      app.component('AstraPlayer', AstraPlayer);
      app.component('AstraWorkbench', AstraWorkbench);
    },
  };
}

export * from './core.js';
export * from './player.js';
export * from './editor.js';
