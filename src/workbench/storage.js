// @ts-check
/**
 * @fileoverview 工作台本地 IndexedDB 持久化与素材安全清洗模块。
 * @description 封装浏览器端 `astra-screen-studio` 数据库的项目、本地素材、设计快照与设置表读写，
 * 并对用户上传的 SVG 与媒体文件进行体积校验及 XSS 标签清洗。
 */

import { randomId } from '../utils/browser.js';

/** @typedef {import('../types/astra.d.ts').AstraAssetMeta} AstraAssetMeta */
/** @typedef {import('../types/astra.d.ts').AstraStoredAsset} AstraStoredAsset */

/** @type {Promise<IDBDatabase> | undefined} 全局复用的 IndexedDB 连接 Promise */
let dbPromise;

/**
 * 打开（并在首次初始化时建表）Astra Studio 本地 IndexedDB 存储。
 * @returns {Promise<IDBDatabase>}
 */
export function openStore() {
  return (dbPromise ||= new Promise((resolve, reject) => {
    const req = indexedDB.open('astra-screen-studio', 1);
    req.onupgradeneeded = () => {
      for (const name of ['projects', 'assets', 'snapshots', 'settings'])
        if (!req.result.objectStoreNames.contains(name))
          req.result.createObjectStore(name, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
}

/**
 * 从指定对象仓库中按主键读取单条记录。
 * @param {string} table 对象仓库名称
 * @param {string} id 主键 ID
 * @returns {Promise<any>}
 */
export async function storeGet(table, id) {
  const db = await openStore();
  return new Promise((resolve, reject) => {
    const r = db.transaction(table).objectStore(table).get(id);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

/**
 * 读取指定对象仓库中的全部记录列表。
 * @param {string} table 对象仓库名称
 * @returns {Promise<any[]>}
 */
export async function storeAll(table) {
  const db = await openStore();
  return new Promise((resolve, reject) => {
    const r = db.transaction(table).objectStore(table).getAll();
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

/**
 * 向指定对象仓库写入或更新一条记录。
 * @template T
 * @param {string} table 对象仓库名称
 * @param {T} value 待写入对象（需包含 `id` 字段）
 * @returns {Promise<T>}
 */
export async function storePut(table, value) {
  const db = await openStore();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(table, 'readwrite');
    tx.objectStore(table).put(value);
    tx.oncomplete = () => resolve(value);
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * 从指定对象仓库中删除指定主键记录。
 * @param {string} table 对象仓库名称
 * @param {string} id 主键 ID
 * @returns {Promise<void>}
 */
export async function storeDelete(table, id) {
  const db = await openStore();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(table, 'readwrite');
    tx.objectStore(table).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * 解析并清洗用户上传的 SVG 文本，剔除脚本、外链及内联事件属性防止 XSS 注入。
 * @param {string} raw 原始 SVG 字符串
 * @returns {string} 净化后的安全 SVG 文本
 */
export function cleanSvg(raw) {
  const d = new DOMParser().parseFromString(raw, 'image/svg+xml');
  if (d.querySelector('parsererror') || d.documentElement.tagName.toLowerCase() !== 'svg')
    throw Error('SVG 文件格式不正确');
  for (const e of [
    ...d.querySelectorAll(
      'script,foreignObject,iframe,object,embed,audio,video,animate,set,animateMotion,animateTransform'
    ),
  ])
    e.remove();
  for (const e of [d.documentElement, ...d.querySelectorAll('*')])
    for (const attr of [...e.attributes])
      if (
        /^on/i.test(attr.name) ||
        (/href$/i.test(attr.name) && !attr.value.startsWith('#')) ||
        (/url\(/i.test(attr.value) && !/url\(#[a-z0-9_-]+\)/i.test(attr.value)) ||
        /javascript:/i.test(attr.value)
      )
        e.removeAttribute(attr.name);
  return new XMLSerializer().serializeToString(d.documentElement);
}

/**
 * 校验本地上传文件（最大 50 MB）并写入 IndexedDB `assets` 仓库。
 * @param {File} file 浏览器选择的文件对象
 * @returns {Promise<AstraStoredAsset>}
 */
export async function uploadAsset(file) {
  const ext = (file.name.split('.').at(-1) || '').toLowerCase();
  if (!['glb', 'gltf', 'png', 'jpg', 'jpeg', 'webp', 'gif', 'mp4', 'webm', 'svg'].includes(ext))
    throw Error('支持 GLB、glTF、图片、视频与 SVG');
  if (file.size > 50 * 1024 * 1024) throw Error('单个素材最大 50 MB');
  /** @type {Blob} */
  let blob = file;
  if (ext === 'svg') blob = new Blob([cleanSvg(await file.text())], { type: 'image/svg+xml' });
  /** @type {AstraStoredAsset['type']} */
  const type = ['glb', 'gltf'].includes(ext)
    ? 'model'
    : ['mp4', 'webm'].includes(ext)
      ? 'video'
      : ext === 'svg'
        ? 'svg'
        : 'image';
  /** @type {AstraStoredAsset} */
  const asset = {
    id: randomId(),
    name: file.name,
    type,
    size: blob.size,
    createdAt: Date.now(),
    blob,
    mime: blob.type || 'application/octet-stream',
  };
  await storePut('assets', asset);
  return asset;
}

/**
 * 将项目引用的素材元数据列表解析为可用的浏览器 Object URL 映射；若中途异常会自动释放已创建 URL。
 * @param {AstraAssetMeta[]} assets 项目中引用的素材元数据列表
 * @returns {Promise<Record<string, string>>}
 */
export async function resolveAssets(assets) {
  /** @type {Record<string, string>} */
  const urls = {};
  try {
    for (const a of assets) {
      const local = await storeGet('assets', a.id);
      if (local?.blob) urls[a.id] = URL.createObjectURL(local.blob);
      else if (a.url) urls[a.id] = a.url;
    }
    return urls;
  } catch (e) {
    Object.values(urls)
      .filter((v) => v.startsWith('blob:'))
      .forEach(URL.revokeObjectURL);
    throw e;
  }
}
