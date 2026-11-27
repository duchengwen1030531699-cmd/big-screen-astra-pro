import { describe, expect, it } from 'vitest';
import { createHistoryManager } from '../src/workbench/history.js';

/**
 * 辅助计算状态对象按 UTF-16 字符串 2 字节/字符估算的内存体积。
 * @param {unknown} state
 * @returns {number}
 */
const expectedBytes = (state) => JSON.stringify(state).length * 2;

describe('createHistoryManager (M1 事务型 O(1) 历史栈引擎)', () => {
  it('支持基础记录、去重以及深拷贝隔离的撤销与重做', () => {
    const manager = createHistoryManager();
    const s1 = { count: 1, items: ['a'] };
    const s2 = { count: 2, items: ['a', 'b'] };

    expect(manager.canUndo()).toBe(false);
    expect(manager.canRedo()).toBe(false);
    expect(manager.size()).toBe(0);
    expect(manager.totalBytes()).toBe(0);

    expect(manager.record(s1, '初始化')).toBe(true);
    expect(manager.record({ count: 1, items: ['a'] }, '重复状态')).toBe(false);
    expect(manager.size()).toBe(1);
    expect(manager.totalBytes()).toBe(expectedBytes(s1));
    expect(manager.currentLabel()).toBe('初始化');

    expect(manager.record(s2, '新增一项')).toBe(true);
    expect(manager.canUndo()).toBe(true);
    expect(manager.canRedo()).toBe(false);
    expect(manager.size()).toBe(2);
    expect(manager.totalBytes()).toBe(expectedBytes(s1) + expectedBytes(s2));

    const prev = manager.undo();
    expect(prev).toEqual(s1);
    expect(prev).not.toBe(s1);
    expect(manager.canUndo()).toBe(false);
    expect(manager.canRedo()).toBe(true);
    expect(manager.undo()).toBeNull();

    const next = manager.redo();
    expect(next).toEqual(s2);
    expect(manager.canUndo()).toBe(true);
    expect(manager.canRedo()).toBe(false);
    expect(manager.redo()).toBeNull();
  });

  it('在分叉编辑时精准截断 Redo 尾部并 O(1) 同步 totalBytes', () => {
    const manager = createHistoryManager();
    const s1 = { step: 1 };
    const s2 = { step: 2, note: '旧分支' };
    const s3 = { step: 3, note: '旧分支末端' };
    const s4 = { step: 4, note: '新分支' };

    manager.record(s1, 's1');
    manager.record(s2, 's2');
    manager.record(s3, 's3');
    expect(manager.totalBytes()).toBe(expectedBytes(s1) + expectedBytes(s2) + expectedBytes(s3));

    manager.undo();
    manager.undo();
    expect(manager.record(s4, 's4')).toBe(true);

    expect(manager.size()).toBe(2);
    expect(manager.canRedo()).toBe(false);
    expect(manager.totalBytes()).toBe(expectedBytes(s1) + expectedBytes(s4));
    expect(manager.undo()).toEqual(s1);
  });

  it('严格遵守 maxEntries 与 maxBytes 淘汰上限，且至少保留 2 条历史', () => {
    const countBounded = createHistoryManager({ maxEntries: 3 });
    for (let i = 1; i <= 5; i++) {
      countBounded.record({ step: i }, `step-${i}`);
    }
    expect(countBounded.size()).toBe(3);
    expect(countBounded.totalBytes()).toBe(
      expectedBytes({ step: 3 }) + expectedBytes({ step: 4 }) + expectedBytes({ step: 5 })
    );
    expect(countBounded.undo()).toEqual({ step: 4 });
    expect(countBounded.undo()).toEqual({ step: 3 });
    expect(countBounded.undo()).toBeNull();

    // 即使单个状态字节已超出 maxBytes，也必须至少保留最后 2 条快照以支持一步撤销
    const largePayload = 'x'.repeat(200);
    const byteBounded = createHistoryManager({ maxEntries: 50, maxBytes: 100 });
    byteBounded.record({ id: 1, payload: largePayload }, 'one');
    byteBounded.record({ id: 2, payload: largePayload }, 'two');
    byteBounded.record({ id: 3, payload: largePayload }, 'three');

    expect(byteBounded.size()).toBe(2);
    expect(byteBounded.totalBytes()).toBe(
      expectedBytes({ id: 2, payload: largePayload }) +
        expectedBytes({ id: 3, payload: largePayload })
    );
    expect(byteBounded.undo()).toEqual({ id: 2, payload: largePayload });
  });

  it('支持拖拽/缩放事务合并、无变更去重、重入深度与 cancelTransaction', () => {
    const manager = createHistoryManager();
    const initial = { x: 10, y: 20 };
    manager.reset(initial, '初始画布');

    // 模拟拖拽事务：过程中高频触发 record 不入栈，结束后仅写入 1 条
    manager.beginTransaction('移动组件');
    expect(manager.inTransaction()).toBe(true);
    expect(manager.record({ x: 15, y: 25 })).toBe(false);
    expect(manager.record({ x: 25, y: 35 })).toBe(false);
    expect(manager.size()).toBe(1);

    expect(manager.commitTransaction({ x: 100, y: 200 })).toBe(true);
    expect(manager.inTransaction()).toBe(false);
    expect(manager.size()).toBe(2);
    expect(manager.currentLabel()).toBe('移动组件');
    expect(manager.undo()).toEqual(initial);
    expect(manager.redo()).toEqual({ x: 100, y: 200 });

    // 单击未移动（状态未变化）：commitTransaction 自动去重返回 false
    manager.beginTransaction('空操作');
    expect(manager.commitTransaction({ x: 100, y: 200 })).toBe(false);
    expect(manager.size()).toBe(2);

    // 嵌套事务仅在最外层 commit 时落栈
    manager.beginTransaction('外层事务');
    manager.beginTransaction('内层事务');
    expect(manager.commitTransaction({ x: 150, y: 250 })).toBe(false);
    expect(manager.inTransaction()).toBe(true);
    expect(manager.commitTransaction({ x: 300, y: 400 })).toBe(true);
    expect(manager.inTransaction()).toBe(false);
    expect(manager.size()).toBe(3);

    // cancelTransaction 退出事务但不产生历史记录
    manager.beginTransaction('被取消的拖拽');
    expect(manager.record({ x: 999, y: 999 })).toBe(false);
    manager.cancelTransaction();
    expect(manager.inTransaction()).toBe(false);
    expect(manager.size()).toBe(3);

    // reset 彻底清空并写入新基线
    const nextProject = { id: 'p2', nodes: [] };
    manager.reset(nextProject, '切换项目');
    expect(manager.size()).toBe(1);
    expect(manager.totalBytes()).toBe(expectedBytes(nextProject));
    expect(manager.currentLabel()).toBe('切换项目');
    expect(manager.canUndo()).toBe(false);
  });
});
