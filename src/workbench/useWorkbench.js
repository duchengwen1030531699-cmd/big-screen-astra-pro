// @ts-check
/**
 * @fileoverview 大屏设计工作台核心状态组合式函数 `useWorkbench`。
 * @description 统一管理当前大屏项目状态、选区、资产 URL 生命周期、IndexedDB 自动保存与恢复，
 * 以及基于 `createHistoryManager` 的事务型 O(1) 撤销/重做能力。
 */

import { ref, computed, watch, onBeforeUnmount, toRaw } from 'vue';
import { createNode, id } from './catalog.js';
import { makeSceneObject } from './scene/config.js';
import { makeProject } from './templates.js';
import { validateProject } from './schema.js';
import { bounds, alignNodes, distributeNodes } from './layout.js';
import { createHistoryManager } from './history.js';
import { useAstraContext } from '../sdk/context.js';
import { revokeBlobUrls } from '../sdk/adapters.js';

/** @typedef {import('../types/astra.d.ts').AstraProject} AstraProject */
/** @typedef {import('../types/astra.d.ts').AstraNode} AstraNode */
/** @typedef {import('../types/astra.d.ts').AstraStorageAdapter} AstraStorageAdapter */
/** @typedef {import('../types/astra.d.ts').AstraWidgetRegistry} AstraWidgetRegistry */

/**
 * 创建工作台全局响应式状态与操作句柄。
 * @param {{
 *   storage?: AstraStorageAdapter,
 *   registry?: AstraWidgetRegistry,
 *   initialProject?: AstraProject | null,
 *   autoHydrate?: boolean,
 *   onSave?: (project: AstraProject) => void | Promise<void>,
 *   onChange?: (project: AstraProject) => void,
 * }} [options={}]
 */
export function useWorkbench(options = {}) {
  const ctx = useAstraContext({ storage: options.storage, registry: options.registry });
  const storage = ctx.storage;
  const registry = ctx.registry;
  const project = ref(
      /** @type {AstraProject} */ (
        options.initialProject
          ? validateProject(JSON.parse(JSON.stringify(options.initialProject)), { registry })
          : makeProject()
      )
    ),
    selectedIds = ref(/** @type {string[]} */ ([])),
    ready = ref(false),
    playing = ref(true),
    preview = ref(false),
    assetUrls = ref(/** @type {Record<string, string>} */ ({})),
    libraryAssets = ref(/** @type {any[]} */ ([])),
    projects = ref(/** @type {any[]} */ ([])),
    snapshots = ref(/** @type {any[]} */ ([])),
    saveStatus = ref('正在恢复项目'),
    toast = ref(''),
    revision = ref(0),
    /** 历史版本自增触发器，用于驱动 Vue computed 对非响应式 historyManager 状态保持同步 */
    historyVersion = ref(0);

  /** 事务型历史栈管理器实例 */
  const historyManager = createHistoryManager();

  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let saveTimer;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let toastTimer;
  let disposed = false,
    assetsGeneration = 0;

  /**
   * 规范化外部传入的历史操作标签（防御模板事件对象误传）。
   * @param {unknown} label
   * @param {string} [fallback='更新画布']
   * @returns {string}
   */
  const normalizeLabel = (label, fallback = '更新画布') =>
    typeof label === 'string' && label.trim() ? label : fallback;

  /**
   * 调度防抖本地保存（650ms）。
   */
  function scheduleSave() {
    if (!ready.value) return;
    saveStatus.value = '正在保存…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 650);
  }

  /**
   * 返回去除 Vue 响应式代理后的纯净项目 JSON 副本。
   * @returns {AstraProject}
   */
  const raw = () => JSON.parse(JSON.stringify(toRaw(project.value)));
  const selected = computed(() =>
      project.value.nodes.filter((n) => selectedIds.value.includes(n.id))
    ),
    selection = computed(() => (selected.value.length === 1 ? selected.value[0] : null)),
    selectionBounds = computed(() => bounds(selected.value));

  /**
   * 弹出工作台底部轻提示。
   * @param {string} text
   */
  function notify(text) {
    toast.value = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.value = ''), 3200);
  }

  /**
   * 记录当前项目状态到撤销历史栈；处于拖拽/缩放事务中时将被合并到事务结束。
   * @param {string} [label='更新画布'] 本次变更描述
   * @returns {boolean} 是否实际新增了历史快照
   */
  function record(label = '更新画布') {
    const changed = historyManager.record(project.value, normalizeLabel(label));
    if (changed) {
      historyVersion.value += 1;
    }
    return changed;
  }

  /**
   * 开启交互事务（例如拖拽或缩放开始），期间屏蔽中间态历史快照与频繁自动保存。
   * @param {string} [label='批量操作']
   * @returns {void}
   */
  function beginTransaction(label = '批量操作') {
    historyManager.beginTransaction(normalizeLabel(label, '批量操作'));
    historyVersion.value += 1;
  }

  /**
   * 提交交互事务并落栈单条有效快照；若状态未发生实际变化则自动去重。
   * @param {string} [label]
   * @returns {boolean}
   */
  function commitTransaction(label) {
    const txLabel = typeof label === 'string' && label.trim() ? label : undefined;
    const changed = historyManager.commitTransaction(project.value, txLabel);
    historyVersion.value += 1;
    if (changed) {
      options.onChange?.(raw());
      scheduleSave();
    }
    return changed;
  }

  /**
   * 强制取消当前活跃事务，不提交中间状态。
   * @returns {void}
   */
  function cancelTransaction() {
    historyManager.cancelTransaction();
    historyVersion.value += 1;
  }

  /**
   * 撤销到上一个历史快照；若资源列表发生变化则同步刷新 Object URL。
   */
  function undo() {
    const next = historyManager.undo();
    if (!next) return;
    historyVersion.value += 1;
    const previousAssets = JSON.stringify(project.value.assets);
    project.value = next;
    if (previousAssets !== JSON.stringify(project.value.assets))
      refreshAssets().catch(() => notify('素材恢复失败，请重新打开项目'));
    selectedIds.value = selectedIds.value.filter((id) =>
      project.value.nodes.some((n) => n.id === id)
    );
  }

  /**
   * 重做到下一个历史快照；若资源列表发生变化则同步刷新 Object URL。
   */
  function redo() {
    const next = historyManager.redo();
    if (!next) return;
    historyVersion.value += 1;
    const previousAssets = JSON.stringify(project.value.assets);
    project.value = next;
    if (previousAssets !== JSON.stringify(project.value.assets))
      refreshAssets().catch(() => notify('素材恢复失败，请重新打开项目'));
    selectedIds.value = selectedIds.value.filter((id) =>
      project.value.nodes.some((n) => n.id === id)
    );
  }
  async function hydrate() {
    let restored = false;
    try {
      if (options.initialProject) {
        project.value = validateProject(JSON.parse(JSON.stringify(options.initialProject)), {
          registry,
        });
        restored = true;
      } else if (options.autoHydrate !== false) {
        const activeId = await storage.getActiveProjectId?.();
        const saved = activeId ? await storage.getProject(activeId) : null;
        if (saved) {
          try {
            project.value = validateProject(saved, { registry });
            restored = true;
          } catch (error) {
            notify(error.message || '上次项目无法载入');
          }
        }
      }
      const [assetsList, projectsList, snapshotsList] = await Promise.all([
        storage.listAssets().catch(() => []),
        storage.listProjects().catch(() => []),
        storage.listSnapshots(project.value.id).catch(() => []),
      ]);
      libraryAssets.value = assetsList;
      await refreshAssets();
      projects.value = [...projectsList].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      snapshots.value = snapshotsList
        .filter((s) => s.projectId === project.value.id)
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      saveStatus.value = restored ? '已恢复上次设计' : '所有修改自动保存';
    } catch (e) {
      notify('本机存储不可用，请及时导出配置');
      saveStatus.value = '存储不可用';
    }
    ready.value = true;
    record();
  }
  async function refreshAssets() {
    const generation = ++assetsGeneration,
      next = await storage.resolveAssets(project.value.assets);
    if (disposed || generation !== assetsGeneration) {
      revokeBlobUrls(next);
      return;
    }
    const previous = assetUrls.value;
    assetUrls.value = next;
    revokeBlobUrls(previous);
  }
  async function save() {
    if (!ready.value) return;
    try {
      const current = { ...raw(), updatedAt: Date.now() };
      await storage.saveProject(current);
      await storage.setActiveProjectId?.(project.value.id);
      await options.onSave?.(current);
      saveStatus.value = '已保存到本机';
    } catch {
      saveStatus.value = '保存失败，请导出备份';
    }
  }
  watch(
    project,
    () => {
      revision.value++;
      // 事务进行中（如拖拽/缩放期间）不频繁重建自动保存定时器，交由 commitTransaction 统一保存
      if (!ready.value || historyManager.inTransaction()) return;
      options.onChange?.(raw());
      scheduleSave();
    },
    { deep: true }
  );
  function select(node, extend = false) {
    if (node.locked) return;
    const ids = node.group
      ? project.value.nodes.filter((n) => n.group === node.group && !n.locked).map((n) => n.id)
      : [node.id];
    if (extend) {
      const all = ids.every((id) => selectedIds.value.includes(id));
      selectedIds.value = all
        ? selectedIds.value.filter((id) => !ids.includes(id))
        : [...new Set([...selectedIds.value, ...ids])];
    } else if (!selectedIds.value.includes(node.id)) selectedIds.value = ids;
  }
  function add(type, position) {
    const node = createNode(
      type,
      {
        x: position?.x ?? Math.round((project.value.width - 400) / 2),
        y: position?.y ?? Math.round((project.value.height - 300) / 2),
      },
      registry
    );
    if (type === 'header') {
      node.x = 0;
      node.y = 0;
      node.w = project.value.width;
    }
    project.value.nodes.push(node);
    selectedIds.value = [node.id];
    record();
    notify('已添加' + node.name);
    return node;
  }
  function remove() {
    const ids = selectedIds.value.filter(
      (id) => !project.value.nodes.find((n) => n.id === id)?.locked
    );
    project.value.nodes = project.value.nodes.filter((n) => !ids.includes(n.id));
    selectedIds.value = [];
    record();
  }
  function duplicate() {
    if (!selected.value.length) return;
    const groups = new Map();
    const copied = selected.value.map((n) => {
      const c = JSON.parse(JSON.stringify(n));
      c.id = id();
      c.x += 24;
      c.y += 24;
      c.name += ' 副本';
      if (c.group) {
        if (!groups.has(c.group)) groups.set(c.group, id());
        c.group = groups.get(c.group);
      }
      return c;
    });
    project.value.nodes.push(...copied);
    selectedIds.value = copied.map((n) => n.id);
    record();
  }
  function group() {
    if (selected.value.length < 2) {
      notify('选择两个或更多组件后可组合');
      return;
    }
    const groupId = id();
    selected.value.forEach((n) => (n.group = groupId));
    record();
    notify('已组合，双击组件可单独选择');
  }
  function ungroup() {
    selected.value.forEach((n) => (n.group = null));
    record();
  }
  function reorder(mode) {
    const ids = new Set(selectedIds.value),
      nodes = project.value.nodes;
    if (mode === 'front')
      project.value.nodes = [
        ...nodes.filter((n) => !ids.has(n.id)),
        ...nodes.filter((n) => ids.has(n.id)),
      ];
    else if (mode === 'back')
      project.value.nodes = [
        ...nodes.filter((n) => ids.has(n.id)),
        ...nodes.filter((n) => !ids.has(n.id)),
      ];
    else {
      const indexes = nodes.map((n, i) => (ids.has(n.id) ? i : -1)).filter((i) => i >= 0);
      if (mode === 'up') indexes.reverse();
      for (const i of indexes) {
        const j = mode === 'up' ? i + 1 : i - 1;
        if (j >= 0 && j < nodes.length && !ids.has(nodes[j].id))
          [nodes[i], nodes[j]] = [nodes[j], nodes[i]];
      }
    }
    record();
  }

  /**
   * 通过拖拽方式将图层 `sourceId` 调整到 `targetId` 的层级位置。
   * 注意：图层列表呈逆序显示（上方为更高层级），底层 `project.nodes` 末尾为最顶层。
   * @param {string} sourceId 被拖动的组件 ID
   * @param {string} targetId 目标位置的组件 ID
   * @returns {void}
   */
  function moveLayer(sourceId, targetId) {
    if (!sourceId || !targetId || sourceId === targetId) return;
    const nodes = [...project.value.nodes];
    const fromIndex = nodes.findIndex((n) => n.id === sourceId);
    const toIndex = nodes.findIndex((n) => n.id === targetId);
    if (fromIndex < 0 || toIndex < 0) return;
    const [moved] = nodes.splice(fromIndex, 1);
    nodes.splice(toIndex, 0, moved);
    project.value.nodes = nodes;
    record('调整图层顺序');
  }

  function align(mode) {
    alignNodes(
      selected.value.filter((n) => !n.locked),
      mode,
      project.value
    );
    record();
  }
  function distribute(axis) {
    if (selected.value.length < 3) {
      notify('等间距排列需要选择至少三个组件');
      return;
    }
    distributeNodes(
      selected.value.filter((n) => !n.locked),
      axis
    );
    record();
  }
  async function commitAgentDraft(value, baseRevision) {
    if (baseRevision !== revision.value) throw Error('原稿已经更新，请基于最新画布重新生成');
    const next = validateProject(JSON.parse(JSON.stringify(value)), { registry }),
      nextUrls = await storage.resolveAssets(next.assets);
    await save();
    if (disposed || baseRevision !== revision.value) {
      revokeBlobUrls(nextUrls);
      throw Error('准备应用期间原稿已更新，请保留手动修改后重试');
    }
    record();
    assetsGeneration++;
    const previous = assetUrls.value;
    project.value = next;
    assetUrls.value = nextUrls;
    selectedIds.value = [];
    record();
    revokeBlobUrls(previous);
    await save();
    if (saveStatus.value === '保存失败，请导出备份') notify('已应用，本机保存失败，请导出项目备份');
    return next;
  }

  async function setProject(p, { savePrevious = true } = {}) {
    if (savePrevious) await save();
    project.value = validateProject(p, { registry });
    selectedIds.value = [];
    historyManager.reset(project.value, '切换项目');
    historyVersion.value += 1;
    await refreshAssets();
    snapshots.value = (await storage.listSnapshots(project.value.id).catch(() => []))
      .filter((s) => s.projectId === project.value.id)
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (savePrevious) await save();
    projects.value = (await storage.listProjects().catch(() => [])).sort(
      (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
    );
  }
  async function applyTemplate(t) {
    await setProject(makeProject(t));
    notify('模板已创建，原项目已保存');
  }
  /**
   * 复制指定本地项目为新副本并立即切换到该副本。
   * @param {AstraProject} targetProject 要复制的项目对象
   * @returns {Promise<void>}
   */
  async function duplicateProject(targetProject) {
    const cloned = validateProject(JSON.parse(JSON.stringify(targetProject)), { registry });
    cloned.id = id();
    cloned.name = String((cloned.name || '未命名大屏') + ' 副本').slice(0, 80);
    cloned.updatedAt = Date.now();
    await storage.saveProject(cloned);
    await setProject(cloned);
    notify('已复制项目「' + cloned.name + '」');
  }

  /**
   * 从本机存储中删除指定项目及其关联快照；若删除的是当前活动项目，自动切换至下一个项目或空白项目。
   * @param {string} targetId 待删除的项目 ID
   * @returns {Promise<void>}
   */
  async function deleteProject(targetId) {
    if (!targetId) return;
    await storage.deleteProject(targetId);
    const targetSnapshots = await storage.listSnapshots(targetId).catch(() => []);
    for (const s of targetSnapshots) {
      if (s.projectId === targetId) {
        await storage.deleteSnapshot(s.id);
      }
    }
    const remaining = (await storage.listProjects().catch(() => []))
      .filter((p) => p.id !== targetId)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (project.value.id === targetId) {
      const next = validateProject(remaining.length ? remaining[0] : makeProject('blank'), {
        registry,
      });
      project.value = next;
      selectedIds.value = [];
      historyManager.reset(project.value, '切换项目');
      historyVersion.value += 1;
      await refreshAssets();
      snapshots.value = (await storage.listSnapshots(project.value.id).catch(() => []))
        .filter((s) => s.projectId === project.value.id)
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      await save();
      projects.value = (await storage.listProjects().catch(() => [])).sort(
        (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
      );
    } else {
      projects.value = remaining;
    }
    notify('已删除本地项目');
  }

  async function snapshot(label) {
    const cleanLabel = typeof label === 'string' ? label.trim().slice(0, 60) : '';
    const s = {
      id: id(),
      projectId: project.value.id,
      name:
        cleanLabel ||
        '设计快照 ' +
          new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now(),
      project: raw(),
    };
    await storage.saveSnapshot(s);
    snapshots.value.unshift(s);
    notify('快照已保存到本机');
    return s;
  }

  /**
   * 重命名指定本地设计快照并持久化到存储适配器。
   * @param {string} snapshotId 快照 ID
   * @param {string} nextName 新名称
   * @returns {Promise<void>}
   */
  async function renameSnapshot(snapshotId, nextName) {
    const cleanName = String(nextName || '')
      .trim()
      .slice(0, 60);
    if (!cleanName) {
      notify('快照名称不能为空');
      return;
    }
    const target = snapshots.value.find((s) => s.id === snapshotId);
    if (!target) return;
    const updated = { ...JSON.parse(JSON.stringify(toRaw(target))), name: cleanName };
    await storage.saveSnapshot(updated);
    target.name = cleanName;
    notify('快照已重命名');
  }

  /**
   * 删除指定本地设计快照。
   * @param {string} snapshotId 快照 ID
   * @returns {Promise<void>}
   */
  async function deleteSnapshot(snapshotId) {
    await storage.deleteSnapshot(snapshotId);
    snapshots.value = snapshots.value.filter((s) => s.id !== snapshotId);
    notify('快照已删除');
  }

  /**
   * 将素材库中的图片或 SVG 设为当前大屏背景（保留完整的 Undo 历史栈，不清空撤销记录）。
   * @param {any} asset 素材对象
   * @returns {Promise<void>}
   */
  async function setBackgroundAsset(asset) {
    if (!asset?.id) return;
    if (!project.value.assets.some((a) => a.id === asset.id)) {
      const { blob, ...meta } = asset;
      project.value.assets.push(meta);
    }
    project.value.background.assetId = asset.id;
    await refreshAssets();
    record('设置画布背景');
    notify('已设为画布背景，支持撤销');
  }

  /**
   * 清除当前大屏的背景图片引用。
   * @returns {void}
   */
  function clearBackgroundImage() {
    if (!project.value.background.assetId && !project.value.background.image) return;
    project.value.background.assetId = '';
    project.value.background.image = '';
    record('清除画布背景');
    notify('已清除画布背景图');
  }

  async function restoreSnapshot(s) {
    project.value = validateProject(s.project, { registry });
    selectedIds.value = [];
    record();
    await refreshAssets();
    notify('已恢复快照，可撤销');
  }
  async function addAssets(files) {
    const added = [];
    for (const file of files) {
      const a = await storage.uploadAsset(file);
      libraryAssets.value.unshift(a);
      added.push(a);
      const { blob, ...meta } = a;
      project.value.assets.push(meta);
    }
    await refreshAssets();
    record();
    notify('素材已加入本机素材库');
    return added;
  }
  async function includeAsset(asset) {
    if (!project.value.assets.some((a) => a.id === asset.id)) {
      const { blob, ...meta } = asset;
      project.value.assets.push(meta);
      await refreshAssets();
    }
  }
  function useAsset(asset) {
    if (!project.value.assets.some((a) => a.id === asset.id)) {
      const { blob, ...meta } = asset;
      project.value.assets.push(meta);
      refreshAssets();
    }
    if (asset.type === 'model') {
      const node = add('model');
      node.name = asset.name;
      node.props.assetId = '';
      node.props.url = '';
      node.props.poi = [];
      node.props.camera = [14, 10, 16];
      node.props.target = [0, 2.5, 0];
      node.props.sceneObjects = [
        makeSceneObject('glb', {
          name: asset.name,
          assetId: asset.id,
          position: [0, 0, 0],
          fitSize: 8,
        }),
      ];
    } else {
      const node = add(
        asset.type === 'video' ? 'video' : asset.type === 'svg' ? 'svg' : 'image'
      );
      node.props.assetId = asset.id;
      node.name = asset.name;
    }
    record();
  }
  async function deleteAsset(a) {
    if (
      project.value.nodes.some(
        (n) => n.props.assetId === a.id || n.props.sceneObjects?.some((o) => o.assetId === a.id)
      ) ||
      project.value.background.assetId === a.id
    ) {
      notify('素材正在当前大屏中使用，请先解除引用');
      return;
    }
    await storage.deleteAsset(a.id);
    libraryAssets.value = libraryAssets.value.filter((v) => v.id !== a.id);
    project.value.assets = project.value.assets.filter((v) => v.id !== a.id);
    await refreshAssets();
    record();
  }
  onBeforeUnmount(() => {
    disposed = true;
    clearTimeout(saveTimer);
    clearTimeout(toastTimer);
    revokeBlobUrls(assetUrls.value);
  });
  hydrate();
  return {
    project,
    revision,
    commitAgentDraft,
    selectedIds,
    selected,
    selection,
    selectionBounds,
    ready,
    playing,
    preview,
    assetUrls,
    libraryAssets,
    projects,
    snapshots,
    saveStatus,
    toast,
    notify,
    record,
    beginTransaction,
    commitTransaction,
    cancelTransaction,
    inTransaction: computed(() => (historyVersion.value, historyManager.inTransaction())),
    undo,
    redo,
    canUndo: computed(() => (historyVersion.value, historyManager.canUndo())),
    canRedo: computed(() => (historyVersion.value, historyManager.canRedo())),
    historySize: computed(() => (historyVersion.value, historyManager.size())),
    historyBytes: computed(() => (historyVersion.value, historyManager.totalBytes())),
    historyLabel: computed(() => (historyVersion.value, historyManager.currentLabel())),
    select,
    add,
    remove,
    duplicate,
    group,
    ungroup,
    reorder,
    moveLayer,
    align,
    distribute,
    applyTemplate,
    setProject,
    duplicateProject,
    deleteProject,
    snapshot,
    renameSnapshot,
    deleteSnapshot,
    setBackgroundAsset,
    clearBackgroundImage,
    restoreSnapshot,
    addAssets,
    includeAsset,
    useAsset,
    deleteAsset,
    save,
    raw,
  };
}
