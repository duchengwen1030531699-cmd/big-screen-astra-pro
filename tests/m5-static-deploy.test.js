import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomId } from '../src/utils/browser.js';
import { basePath, routePath, sitePath } from '../src/paths.js';
import { normalizeSceneObjects } from '../src/workbench/scene/config.js';

const UUID_V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe('纯前端 HTTP 静态部署兼容验证', () => {
  it('randomId 在缺失 crypto.randomUUID 的非 HTTPS 环境下仍能生成合法且唯一的 UUID v4', () => {
    const originalDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'crypto');
    const getRandomValues = globalThis.crypto.getRandomValues.bind(globalThis.crypto);

    try {
      Object.defineProperty(globalThis, 'crypto', {
        configurable: true,
        value: { getRandomValues },
      });

      const a = randomId();
      const b = randomId();
      expect(a).toMatch(UUID_V4_RE);
      expect(b).toMatch(UUID_V4_RE);
      expect(a).not.toBe(b);

      Object.defineProperty(globalThis, 'crypto', {
        configurable: true,
        value: undefined,
      });

      const fallbackId = randomId();
      expect(fallbackId).toMatch(UUID_V4_RE);
    } finally {
      if (originalDescriptor) {
        Object.defineProperty(globalThis, 'crypto', originalDescriptor);
      }
    }
  });

  it('已移除 Google Fonts 与海外 Draco CDN 依赖，并包含本地解码器与站点图标', () => {
    const filesToCheck = [
      'src/workbench/components/SpatialScene.vue',
      'src/workbench/scene/composer.js',
      'src/style.css',
      'src/demos/shared.css',
      'src/studio/studio.css',
    ];
    for (const relPath of filesToCheck) {
      const content = readFileSync(resolve(process.cwd(), relPath), 'utf8');
      expect(content).not.toContain('fonts.googleapis.com');
      expect(content).not.toContain('gstatic.com/draco');
    }

    expect(existsSync(resolve(process.cwd(), 'public/assets/draco/draco_decoder.wasm'))).toBe(true);
    expect(existsSync(resolve(process.cwd(), 'public/assets/draco/draco_decoder.js'))).toBe(true);
    expect(existsSync(resolve(process.cwd(), 'public/assets/draco/draco_wasm_wrapper.js'))).toBe(
      true
    );
    expect(existsSync(resolve(process.cwd(), 'public/favicon.svg'))).toBe(true);
    expect(existsSync(resolve(process.cwd(), 'deploy/nginx.conf'))).toBe(true);
  });

  it('子路径 /bigscreen/ 下的静态资源拼接与路由解析正确处理边界情况', () => {
    expect(basePath).toBe('/bigscreen/');
    expect(sitePath('/')).toBe('/bigscreen/');
    expect(sitePath('/assets/draco/')).toBe('/bigscreen/assets/draco/');
    expect(sitePath('/bigscreen/assets/a.glb')).toBe('/bigscreen/assets/a.glb');

    expect(routePath('/bigscreen')).toBe('/');
    expect(routePath('/bigscreen/')).toBe('/');
    expect(routePath('/bigscreen/studio')).toBe('/studio');
    expect(routePath('/bigscreen/templates/city/')).toBe('/templates/city');
    expect(routePath('/bigscreen-other')).toBe('/bigscreen-other');

    const [normalized] = normalizeSceneObjects([
      { id: 'pump-1', kind: 'model', url: '/bigscreen/assets/models/pump.glb' },
    ]);
    expect(normalized.url).toBe('/assets/models/pump.glb');

    const styleCss = readFileSync(resolve(process.cwd(), 'src/style.css'), 'utf8');
    expect(styleCss).not.toContain("url('/assets/");

    const nginxConf = readFileSync(resolve(process.cwd(), 'deploy/nginx.conf'), 'utf8');
    expect(nginxConf).toContain('location /bigscreen/');
    expect(nginxConf).toContain('location /bigscreen/assets/');
  });
});
