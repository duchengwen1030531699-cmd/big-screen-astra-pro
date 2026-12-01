import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [vue()],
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
        /^three\/.*/,
        /^echarts\/.*/,
      ],
      output: {
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (assetInfo) =>
          assetInfo.names?.[0]?.endsWith('.css') ? 'style.css' : '[name][extname]',
      },
    },
  },
});
