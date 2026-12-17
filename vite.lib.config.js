import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';

/**
 * 在库模式构建时把 scene.worker.js 内联进懒加载 chunk，避免消费方项目二次 Vite 构建时按根路径 `/assets/...` 解析失败。
 */
function inlineSceneWorkerPlugin() {
  const target = "new Worker(new URL('./scene.worker.js', import.meta.url), { type: 'module' })";
  return {
    name: 'astra-inline-scene-worker',
    enforce: 'pre',
    transform(code, id) {
      if (!id.replaceAll('\\', '/').endsWith('/src/workbench/code/scene-client.js')) return null;
      if (!code.includes(target)) return null;
      return {
        code: `import __AstraSceneWorker from './scene.worker.js?worker&inline';\n${code.replace(
          target,
          'new __AstraSceneWorker()'
        )}`,
        map: null,
      };
    },
  };
}

export default defineConfig({
  plugins: [inlineSceneWorkerPlugin(), vue()],
  publicDir: false,
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: {
        index: resolve(__dirname, 'src/sdk/index.js'),
        player: resolve(__dirname, 'src/sdk/player.js'),
        editor: resolve(__dirname, 'src/sdk/editor.js'),
        core: resolve(__dirname, 'src/sdk/core.js'),
      },
      formats: ['es'],
      fileName: (_, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: [
        'vue',
        'echarts',
        'three',
        'leaflet',
        'mapbox-gl',
        'ant-design-vue',
        '@ant-design/icons-vue',
        'dompurify',
        /^three\/.*/,
        /^echarts\/.*/,
        /^ant-design-vue\/.*/,
      ],
      output: {
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (assetInfo) =>
          assetInfo.names?.[0]?.endsWith('.css') ? 'style.css' : '[name][extname]',
      },
    },
  },
});
