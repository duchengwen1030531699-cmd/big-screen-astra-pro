// @ts-check
/**
 * @fileoverview 兼容非 HTTPS（HTTP IP/内网）环境的浏览器基础工具函数。
 * @description 为 `crypto.randomUUID()` 与 `navigator.clipboard.writeText()` 提供安全上下文降级实现，
 * 避免纯 HTTP 部署时因浏览器安全策略限制导致初始化或复制操作报错。
 */

/**
 * 生成标准 RFC 4122 v4 UUID 字符串。
 * 优先使用原生 `crypto.randomUUID()`；在非 HTTPS 安全上下文中降级为
 * `crypto.getRandomValues()`，必要时再回退至 `Math.random()`。
 * @returns {string}
 */
export function randomId() {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj && typeof cryptoObj.randomUUID === 'function') {
    return cryptoObj.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
    cryptoObj.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'));
  return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
}

/**
 * 复制文本到系统剪贴板，兼容非 HTTPS 环境的 `document.execCommand('copy')` 回退方案。
 * @param {string} text 待复制文本
 * @returns {Promise<void>}
 */
export async function copyText(text) {
  const value = String(text ?? '');
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      // 非安全上下文或权限受限时回退至临时文本域复制
    }
  }
  if (typeof document === 'undefined' || !document.body) {
    throw new Error('当前环境不支持剪贴板复制');
  }
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, value.length);
  try {
    const ok = document.execCommand('copy');
    if (!ok) throw new Error('复制失败');
  } finally {
    document.body.removeChild(textarea);
  }
}
