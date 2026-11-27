// @ts-check
/**
 * @fileoverview 工作台事务型撤销/重做（Undo/Redo）历史栈管理器。
 * @description
 * 相比旧版在 `useWorkbench.js` 中每次快照都通过 `Array.reduce` O(N) 重算字节体积的做法，
 * 本模块通过增量维护 `totalBytes` 实现 O(1) 体积统计，并支持拖拽/缩放期间的事务合并：
 * - 拖拽开始时调用 `beginTransaction('移动组件')`；
 * - 拖拽过程中若误触发 `record()`，仅标记脏状态而不会写入大量中间帧快照；
 * - 拖拽结束调用 `commitTransaction(state)` 时，只做一次序列化与去重比对并落栈一条有效历史。
 */

/** @typedef {import('../types/astra.d.ts').HistoryManagerOptions} HistoryManagerOptions */
/** @typedef {import('../types/astra.d.ts').HistoryEntry} HistoryEntry */

/** 默认最大历史条数 */
const DEFAULT_MAX_ENTRIES = 70;

/** 默认最大历史内存占用（按 UTF-16 字符串 2 字节/字符估算，共 24 MiB） */
const DEFAULT_MAX_BYTES = 24 * 1024 * 1024;

/**
 * 创建事务型历史栈管理器实例。
 * @template T
 * @param {HistoryManagerOptions} [options={}] 配置参数
 * @returns {import('../types/astra.d.ts').HistoryManager<T>} 历史管理器实例
 */
export function createHistoryManager(options = {}) {
  const maxEntries =
    typeof options.maxEntries === 'number' && options.maxEntries >= 2
      ? Math.floor(options.maxEntries)
      : DEFAULT_MAX_ENTRIES;
  const maxBytes =
    typeof options.maxBytes === 'number' && options.maxBytes > 0
      ? options.maxBytes
      : DEFAULT_MAX_BYTES;

  /** @type {HistoryEntry[]} 历史快照栈 */
  let entries = [];

  /** @type {number} 当前指针下标，空栈为 -1 */
  let index = -1;

  /** @type {number} 实时维护的估算字节总量，保证淘汰与截断均为 O(1) */
  let totalBytes = 0;

  /** @type {number} 事务重入深度计数器，支持嵌套事务仅在最外层提交 */
  let txDepth = 0;

  /** @type {{ label: string, dirty: boolean } | null} 当前活跃事务上下文 */
  let activeTransaction = null;

  /**
   * 序列化状态对象并估算其 UTF-16 字节长度。
   * @param {T} state 待序列化状态
   * @returns {{ serialized: string, bytes: number }}
   */
  function serializeState(state) {
    const serialized = JSON.stringify(state);
    return {
      serialized,
      bytes: serialized.length * 2,
    };
  }

  /**
   * 记录一条新的历史快照；若当前处于事务中，则抑制中间帧落栈并仅标记脏位。
   * @param {T} state 当前画布项目状态
   * @param {string} [label='更新画布'] 本次操作标签
   * @returns {boolean} 是否实际写入了新的历史条目
   */
  function record(state, label = '更新画布') {
    if (state === undefined) return false;

    // 事务期间禁止写入高频中间态快照，仅标记事务期间发生过写请求
    if (activeTransaction) {
      activeTransaction.dirty = true;
      return false;
    }

    const { serialized, bytes } = serializeState(state);

    // 与当前栈顶快照内容完全一致时不重复入栈，保证撤销栈干净无冗余
    if (index >= 0 && entries[index].serialized === serialized) {
      return false;
    }

    // 发生分叉编辑时，截断当前指针之后的 Redo 尾部并 O(1) 扣减对应字节数
    if (index < entries.length - 1) {
      const dropped = entries.splice(index + 1);
      for (const item of dropped) {
        totalBytes -= item.bytes;
      }
    }

    entries.push({
      serialized,
      bytes,
      label: label || '更新画布',
      timestamp: Date.now(),
    });
    totalBytes += bytes;

    // 超出条数或体积阈值时从头部淘汰最早快照，但至少保留 2 条以保障撤销可用性
    while (entries.length > 2 && (entries.length > maxEntries || totalBytes > maxBytes)) {
      const oldest = entries.shift();
      if (oldest) {
        totalBytes -= oldest.bytes;
      }
    }

    // 防御性归零修正（理论上不会出现负数）
    if (totalBytes < 0) totalBytes = 0;

    index = entries.length - 1;
    return true;
  }

  /**
   * 开启一个编辑事务（例如组件拖拽移动、边缘缩放等连续交互）。
   * 支持可重入调用：多次调用只会增加深度，由最外层 `commitTransaction` 统一提交。
   * @param {string} [label='批量操作'] 事务描述标签
   * @returns {void}
   */
  function beginTransaction(label = '批量操作') {
    if (txDepth === 0) {
      activeTransaction = {
        label: label || '批量操作',
        dirty: false,
      };
    }
    txDepth += 1;
  }

  /**
   * 提交当前事务：仅当事务深度归零后才退出事务模式并记录最终状态快照。
   * 若最终状态与事务开始前完全一致（例如仅点击未拖动），自动去重且返回 false。
   * @param {T} state 事务结束时的最终状态
   * @param {string} [label] 可选覆盖事务标签
   * @returns {boolean} 是否实际提交了新的历史快照
   */
  function commitTransaction(state, label) {
    if (txDepth === 0 || !activeTransaction) {
      // 未处于事务中时退化为普通 record，增强外部调用容错性
      return record(state, label);
    }

    txDepth -= 1;
    if (txDepth > 0) {
      return false;
    }

    const finalLabel = label || activeTransaction.label || '批量操作';
    activeTransaction = null;
    return record(state, finalLabel);
  }

  /**
   * 强制取消当前活跃事务且不产生任何历史记录（如组件意外卸载或交互被系统中断）。
   * @returns {void}
   */
  function cancelTransaction() {
    txDepth = 0;
    activeTransaction = null;
  }

  /**
   * 判断当前是否处于未提交的事务过程中。
   * @returns {boolean}
   */
  function inTransaction() {
    return activeTransaction !== null;
  }

  /**
   * 撤销一步并返回上一个状态快照的深拷贝对象；若已到栈底则返回 null。
   * @returns {T | null}
   */
  function undo() {
    if (index <= 0) return null;
    index -= 1;
    return JSON.parse(entries[index].serialized);
  }

  /**
   * 重做一步并返回下一个状态快照的深拷贝对象；若已到栈顶则返回 null。
   * @returns {T | null}
   */
  function redo() {
    if (index < 0 || index >= entries.length - 1) return null;
    index += 1;
    return JSON.parse(entries[index].serialized);
  }

  /**
   * 清空历史栈与活跃事务，并可选写入新的初始状态基线（如切换项目/模板时）。
   * @param {T} [initialState] 新的初始状态
   * @param {string} [label='初始状态'] 初始基线标签
   * @returns {void}
   */
  function reset(initialState, label = '初始状态') {
    entries = [];
    index = -1;
    totalBytes = 0;
    txDepth = 0;
    activeTransaction = null;
    if (initialState !== undefined) {
      record(initialState, label);
    }
  }

  return {
    record,
    beginTransaction,
    commitTransaction,
    cancelTransaction,
    inTransaction,
    undo,
    redo,
    reset,
    canUndo: () => index > 0,
    canRedo: () => index >= 0 && index < entries.length - 1,
    size: () => entries.length,
    totalBytes: () => totalBytes,
    currentLabel: () => (index >= 0 ? entries[index].label : ''),
  };
}
