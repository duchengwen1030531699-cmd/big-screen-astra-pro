// @ts-check
/**
 * @fileoverview 中间件存储与素材适配器集合。
 * @description 提供零配置 IndexedDB 默认适配器以及对接业务 REST/OSS 后端的 HTTP 适配器工厂。
 */

import {
  storeGet,
  storePut,
  storeAll,
  storeDelete,
  uploadAsset as idbUploadAsset,
  resolveAssets as idbResolveAssets,
} from '../workbench/storage.js';

/** @typedef {import('../types/astra.d.ts').AstraStorageAdapter} AstraStorageAdapter */
/** @typedef {import('../types/astra.d.ts').AstraAssetMeta} AstraAssetMeta */
/** @typedef {import('../types/astra.d.ts').AstraProject} AstraProject */
/** @typedef {import('../types/astra.d.ts').AstraSnapshot} AstraSnapshot */

/**
 * 安全释放由 `URL.createObjectURL` 生成的本地 Blob URL（跳过 http/https/data 等外链地址）。
 * @param {Record<string, string> | string[] | null | undefined} urls
 * @returns {void}
 */
export function revokeBlobUrls(urls) {
  if (!urls) return;
  const values = Array.isArray(urls) ? urls : Object.values(urls);
  for (const url of values) {
    if (typeof url === 'string' && url.startsWith('blob:') && typeof URL !== 'undefined') {
      URL.revokeObjectURL(url);
    }
  }
}

/**
 * 创建基于浏览器 IndexedDB 的默认存储适配器（无需后端即可开箱即用）。
 * @returns {AstraStorageAdapter}
 */
export function createIndexedDbStorageAdapter() {
  return {
    async getActiveProjectId() {
      const record = await storeGet('settings', 'active');
      return record?.value ? String(record.value) : null;
    },
    async setActiveProjectId(id) {
      await storePut('settings', { id: 'active', value: id });
    },
    async getProject(id) {
      return (await storeGet('projects', id)) || null;
    },
    async saveProject(project) {
      await storePut('projects', project);
    },
    async listProjects() {
      return await storeAll('projects');
    },
    async deleteProject(id) {
      await storeDelete('projects', id);
    },
    async listSnapshots(projectId) {
      const all = await storeAll('snapshots');
      return all.filter((s) => s.projectId === projectId);
    },
    async saveSnapshot(snapshot) {
      await storePut('snapshots', snapshot);
    },
    async deleteSnapshot(id) {
      await storeDelete('snapshots', id);
    },
    async listAssets() {
      return await storeAll('assets');
    },
    async uploadAsset(file) {
      return await idbUploadAsset(file);
    },
    async deleteAsset(id) {
      await storeDelete('assets', id);
    },
    async resolveAssets(assets) {
      return await idbResolveAssets(assets);
    },
  };
}

/**
 * 创建对接业务 REST 后端与对象存储（OSS/MinIO/CDN）的 HTTP 存储适配器。
 * @param {{
 *   baseUrl?: string,
 *   fetcher?: (url: string, init?: RequestInit) => Promise<any>,
 *   uploadUrl?: string,
 *   headers?: Record<string, string> | (() => Record<string, string>),
 * }} [options={}]
 * @returns {AstraStorageAdapter}
 */
export function createHttpStorageAdapter(options = {}) {
  const base = String(options.baseUrl || '/api/astra').replace(/\/+$/, '');
  const getHeaders = () =>
    typeof options.headers === 'function' ? options.headers() : options.headers || {};

  async function requestJson(path, init = {}) {
    const url = path.startsWith('http') ? path : `${base}${path}`;
    if (typeof options.fetcher === 'function') {
      return await options.fetcher(url, {
        ...init,
        headers: { ...getHeaders(), ...(init.headers || {}) },
      });
    }
    const res = await fetch(url, {
      ...init,
      headers: {
        ...(init.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        ...getHeaders(),
        ...(init.headers || {}),
      },
    });
    if (!res.ok) throw Error(`存储接口请求失败 (${res.status})`);
    return res.status === 204 ? null : await res.json();
  }

  return {
    async getActiveProjectId() {
      return null;
    },
    async setActiveProjectId() {},
    async getProject(id) {
      return await requestJson(`/projects/${encodeURIComponent(id)}`);
    },
    async saveProject(project) {
      await requestJson(`/projects/${encodeURIComponent(project.id)}`, {
        method: 'PUT',
        body: JSON.stringify(project),
      });
    },
    async listProjects() {
      const list = await requestJson('/projects');
      return Array.isArray(list) ? list : list?.items || [];
    },
    async deleteProject(id) {
      await requestJson(`/projects/${encodeURIComponent(id)}`, { method: 'DELETE' });
    },
    async listSnapshots(projectId) {
      const list = await requestJson(`/projects/${encodeURIComponent(projectId)}/snapshots`);
      return Array.isArray(list) ? list : list?.items || [];
    },
    async saveSnapshot(snapshot) {
      await requestJson(`/projects/${encodeURIComponent(snapshot.projectId)}/snapshots`, {
        method: 'POST',
        body: JSON.stringify(snapshot),
      });
    },
    async deleteSnapshot(id) {
      await requestJson(`/snapshots/${encodeURIComponent(id)}`, { method: 'DELETE' });
    },
    async listAssets() {
      const list = await requestJson('/assets');
      return Array.isArray(list) ? list : list?.items || [];
    },
    async uploadAsset(file) {
      const formData = new FormData();
      formData.append('file', file);
      const endpoint = options.uploadUrl || '/assets';
      return await requestJson(endpoint, { method: 'POST', body: formData });
    },
    async deleteAsset(id) {
      await requestJson(`/assets/${encodeURIComponent(id)}`, { method: 'DELETE' });
    },
    async resolveAssets(assets) {
      /** @type {Record<string, string>} */
      const map = {};
      for (const a of assets || []) {
        if (a?.id && a.url) map[a.id] = a.url;
      }
      return map;
    },
  };
}
