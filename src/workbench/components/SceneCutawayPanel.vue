<script setup>
import { computed, ref, watch } from 'vue';
import {
  Box,
  ChevronDown,
  ChevronRight,
  Crosshair,
  Grid2X2,
  RotateCcw,
  ScanLine,
  Search,
  Sparkles,
  ThermometerSnowflake,
} from 'lucide-vue-next';
import Control from './Control.vue';

const props = defineProps({
  object: { type: Object, required: true },
  meta: { type: Object, default: null },
  inspectPick: { type: Boolean, default: false },
  pickedPartKey: { type: String, default: '' },
});

const emit = defineEmits(['commit', 'update:inspectPick', 'select-part']);

const search = ref('');
const roleFilter = ref('all'); // 'all' | 'shell' | 'part'
const expandedKey = ref('');

watch(
  () => props.pickedPartKey,
  (key) => {
    if (key) expandedKey.value = key;
  }
);

const cutaway = computed(() => props.object.cutaway);

const nodeCounts = computed(() => {
  const nodes = props.meta?.nodes || [];
  let shell = 0;
  let part = 0;
  for (const n of nodes) {
    if (isNodeShell(n)) shell++;
    else part++;
  }
  return { all: nodes.length, shell, part };
});

const filteredNodes = computed(() => {
  const nodes = props.meta?.nodes || [];
  const q = search.value.trim().toLowerCase();
  return nodes.filter((n) => {
    const shell = isNodeShell(n);
    if (roleFilter.value === 'shell' && !shell) return false;
    if (roleFilter.value === 'part' && shell) return false;
    if (!q) return true;
    const label = getNodeLabel(n).toLowerCase();
    return label.includes(q) || n.name.toLowerCase().includes(q) || n.key.toLowerCase().includes(q);
  });
});

function ensureOverride(key) {
  if (!cutaway.value.overrides || typeof cutaway.value.overrides !== 'object') {
    cutaway.value.overrides = {};
  }
  if (!cutaway.value.overrides[key]) {
    cutaway.value.overrides[key] = {};
  }
  return cutaway.value.overrides[key];
}

function getOverride(key) {
  return cutaway.value.overrides?.[key] || null;
}

function isNodeShell(node) {
  const ov = getOverride(node.key);
  return ov?.isShell !== undefined ? Boolean(ov.isShell) : Boolean(node.defaultIsShell);
}

function getNodeLabel(node) {
  const ov = getOverride(node.key);
  return ov?.partLabel || node.defaultPartLabel || node.name;
}

function getNodeOffset(node) {
  const ov = getOverride(node.key);
  if (Array.isArray(ov?.explodeOffset) && ov.explodeOffset.length === 3) {
    return ov.explodeOffset;
  }
  if (
    cutaway.value.autoExplode &&
    node.defaultExplodeOffset.every((v) => Math.abs(v) < 1e-6)
  ) {
    const dist = (props.meta?.boundsRadius || 1) * (cutaway.value.autoDistance || 0.8);
    return node.autoRadialDir.map((d) => Number((d * dist).toFixed(4)));
  }
  return node.defaultExplodeOffset;
}

function getNodeSpinAxis(node) {
  const ov = getOverride(node.key);
  return ov?.spinAxis !== undefined ? ov.spinAxis : node.defaultSpinAxis || '';
}

function getNodeSpinSpeed(node) {
  const ov = getOverride(node.key);
  return ov?.spinSpeed !== undefined ? ov.spinSpeed : node.defaultSpinSpeed || 0;
}

function toggleExplode() {
  cutaway.value.explode = cutaway.value.explode > 0.5 ? 0 : 1;
  emit('commit');
}

function toggleChip(field) {
  cutaway.value[field] = !cutaway.value[field];
  emit('commit');
}

function toggleNodeExpand(node) {
  expandedKey.value = expandedKey.value === node.key ? '' : node.key;
  emit('select-part', node.key);
}

function setNodeShell(node, value) {
  const ov = ensureOverride(node.key);
  ov.isShell = Boolean(value);
  emit('commit');
}

function setNodeLabel(node, value) {
  const ov = ensureOverride(node.key);
  ov.partLabel = String(value || '').slice(0, 60);
  emit('commit');
}

function setNodeOffsetAxis(node, axisIdx, value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return;
  const ov = ensureOverride(node.key);
  const current = [...getNodeOffset(node)];
  current[axisIdx] = Math.max(-50, Math.min(50, num));
  ov.explodeOffset = current;
  emit('commit');
}

function setNodeSpinAxis(node, value) {
  const ov = ensureOverride(node.key);
  ov.spinAxis = value;
  if (value && !getNodeSpinSpeed(node)) {
    ov.spinSpeed = 1.6;
  }
  emit('commit');
}

function setNodeSpinSpeed(node, value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return;
  const ov = ensureOverride(node.key);
  ov.spinSpeed = Math.max(-20, Math.min(20, num));
  emit('commit');
}

function resetNodeOverride(node) {
  if (cutaway.value.overrides && cutaway.value.overrides[node.key]) {
    delete cutaway.value.overrides[node.key];
    emit('commit');
  }
}

function resetAllOverrides() {
  cutaway.value.overrides = {};
  emit('commit');
}

const overrideCount = computed(() => Object.keys(cutaway.value.overrides || {}).length);
</script>

<template>
  <div class="asc-panel">
    <section class="ase-section">
      <h3>剖面与爆炸拆解 <span>CUTAWAY &amp; EXPLODE</span></h3>

      <div v-if="meta" class="asc-badge-bar" :class="{ contract: meta.hasContract }">
        <Sparkles :size="13" />
        <span v-if="meta.hasContract">
          已识别工业剖面契约 · {{ meta.counts.shells }} 外壳 / {{ meta.counts.parts }} 组件 /
          {{ meta.counts.spinners }} 旋转轴
        </span>
        <span v-else>
          通用多部件 GLB（{{ meta.nodes.length }} 节点）· 支持自动径向爆炸与外壳标记
        </span>
      </div>
      <div v-else class="asc-badge-bar">正在解析 GLB 节点结构…</div>

      <Control
        v-model="cutaway.enabled"
        label="启用剖面与爆炸拆解"
        type="toggle"
        @commit="emit('commit')"
      />

      <template v-if="cutaway.enabled">
        <button
          type="button"
          class="asc-primary-btn"
          :class="{ active: cutaway.explode > 0.5 }"
          data-testid="scene-cutaway-toggle-explode"
          @click="toggleExplode"
        >
          <Box :size="14" />
          <span>{{ cutaway.explode > 0.5 ? '一键复位装配' : '一键爆炸拆解' }}</span>
        </button>

        <Control
          v-model="cutaway.explode"
          label="爆炸展开程度"
          type="range"
          :min="0"
          :max="1"
          :step="0.01"
          @commit="emit('commit')"
        />

        <Control
          v-model="cutaway.shellOpacity"
          label="外壳透明度"
          type="range"
          :min="0.05"
          :max="0.75"
          :step="0.01"
          @commit="emit('commit')"
        />

        <div class="asc-chip-grid">
          <button
            type="button"
            class="asc-chip"
            :class="{ active: cutaway.wire }"
            data-testid="scene-cutaway-toggle-wire"
            @click="toggleChip('wire')"
          >
            <ScanLine :size="13" />
            <span>蓝图线框</span>
          </button>
          <button
            type="button"
            class="asc-chip"
            :class="{ active: cutaway.cool }"
            data-testid="scene-cutaway-toggle-cool"
            @click="toggleChip('cool')"
          >
            <ThermometerSnowflake :size="13" />
            <span>冷蓝着色</span>
          </button>
          <button
            type="button"
            class="asc-chip"
            :class="{ active: cutaway.useLocalGrid }"
            @click="toggleChip('useLocalGrid')"
          >
            <Grid2X2 :size="13" />
            <span>三平面网格</span>
          </button>
        </div>

        <div class="asc-runtime-group">
          <Control
            v-model="cutaway.showRuntimeControls"
            label="大屏运行态显示拆解控制栏"
            type="toggle"
            @commit="emit('commit')"
          />

          <div v-if="cutaway.showRuntimeControls" class="asc-runtime-card">
            <p class="asc-runtime-caption">大屏底部栏显示按钮</p>
            <Control
              v-model="cutaway.showRuntimeRunning"
              label="显示「运转」按钮"
              type="toggle"
              data-testid="toggle-runtime-running"
              @commit="emit('commit')"
            />
            <Control
              v-model="cutaway.showRuntimeExplode"
              label="显示「拆解」按钮"
              type="toggle"
              data-testid="toggle-runtime-explode"
              @commit="emit('commit')"
            />
            <Control
              v-model="cutaway.showRuntimeWire"
              label="显示「线框」按钮"
              type="toggle"
              data-testid="toggle-runtime-wire"
              @commit="emit('commit')"
            />
          </div>
        </div>
      </template>
    </section>

    <section v-if="cutaway.enabled" class="ase-section">
      <h3>通用 GLB 爆炸向导 <span>AUTHORING</span></h3>

      <Control
        v-model="cutaway.autoExplode"
        label="自动径向爆炸（无契约 GLB 适用）"
        type="toggle"
        @commit="emit('commit')"
      />

      <Control
        v-if="cutaway.autoExplode"
        v-model="cutaway.autoDistance"
        label="径向扩散倍率"
        type="range"
        :min="0.1"
        :max="3"
        :step="0.05"
        @commit="emit('commit')"
      />

      <button
        type="button"
        class="asc-inspect-btn"
        :class="{ active: inspectPick }"
        data-testid="scene-cutaway-inspect-pick"
        @click="emit('update:inspectPick', !inspectPick)"
      >
        <Crosshair :size="13" />
        <span>{{ inspectPick ? '退出穿透拾取（当前点击定位子部件）' : '画布穿透拾取子部件' }}</span>
      </button>
      <p class="ase-field-note">
        开启后点击模型透明外壳，可直接穿透选中内部零件并在下方装配树高亮定位。
      </p>
    </section>

    <section v-if="cutaway.enabled && meta" class="ase-section asc-tree-section">
      <h3>
        节点装配树
        <span>{{ filteredNodes.length }} / {{ meta.nodes.length }}</span>
      </h3>

      <div v-if="meta.nodes.length > 0" class="asc-filter-pills">
        <button
          type="button"
          :class="{ active: roleFilter === 'all' }"
          @click="roleFilter = 'all'"
        >
          全部 ({{ nodeCounts.all }})
        </button>
        <button
          type="button"
          :class="{ active: roleFilter === 'shell' }"
          @click="roleFilter = 'shell'"
        >
          外壳 ({{ nodeCounts.shell }})
        </button>
        <button
          type="button"
          :class="{ active: roleFilter === 'part' }"
          @click="roleFilter = 'part'"
        >
          部件 ({{ nodeCounts.part }})
        </button>
      </div>

      <div v-if="meta.nodes.length > 6" class="asc-search">
        <Search :size="12" />
        <input v-model="search" type="text" placeholder="搜索节点名称或路径…" aria-label="搜索 GLB 节点" />
      </div>

      <div v-if="overrideCount > 0" class="asc-override-bar">
        <span>已自定义 {{ overrideCount }} 个节点</span>
        <button type="button" @click="resetAllOverrides">
          <RotateCcw :size="11" />全部恢复默认
        </button>
      </div>

      <div class="asc-tree" data-testid="assembly-tree">
        <div
          v-for="node in filteredNodes"
          :key="node.key"
          class="asc-node"
          :class="{
            expanded: expandedKey === node.key,
            picked: pickedPartKey === node.key,
            overridden: Boolean(getOverride(node.key)),
          }"
          :data-node-key="node.key"
        >
          <button
            type="button"
            class="asc-node-head"
            @click="toggleNodeExpand(node)"
          >
            <component
              :is="expandedKey === node.key ? ChevronDown : ChevronRight"
              :size="12"
              class="asc-chevron"
            />
            <span class="asc-node-dot" :class="{ shell: isNodeShell(node) }"></span>
            <span class="asc-node-name" :title="node.key">{{ getNodeLabel(node) }}</span>
            <span v-if="getNodeSpinAxis(node)" class="asc-tag is-spin">SPIN</span>
            <span class="asc-tag" :class="{ shell: isNodeShell(node) }">
              {{ isNodeShell(node) ? 'SHELL' : 'PART' }}
            </span>
          </button>

          <div v-if="expandedKey === node.key" class="asc-node-body">
            <div class="asc-node-path-row">
              <code class="asc-node-path" :title="node.key">{{ node.key }}</code>
              <button
                v-if="getOverride(node.key)"
                type="button"
                class="asc-mini-reset"
                @click="resetNodeOverride(node)"
              >
                恢复默认
              </button>
            </div>

            <Control
              :model-value="isNodeShell(node)"
              label="设为透视外壳 (is_shell)"
              type="toggle"
              @update:model-value="setNodeShell(node, $event)"
            />

            <Control
              :model-value="getNodeLabel(node)"
              label="部件显示名称"
              type="text"
              @update:model-value="setNodeLabel(node, $event)"
            />

            <div class="asc-offset-block">
              <div class="asc-offset-head">
                <span>爆炸偏移</span>
                <small>GLB 局部坐标 (m)</small>
              </div>
              <div class="ase-vector asc-vector-tight">
                <Control
                  v-for="(axis, idx) in ['X', 'Y', 'Z']"
                  :key="axis"
                  :model-value="getNodeOffset(node)[idx]"
                  :label="axis"
                  :min="-50"
                  :max="50"
                  :step="0.01"
                  @update:model-value="setNodeOffsetAxis(node, idx, $event)"
                />
              </div>
            </div>

            <Control
              :model-value="getNodeSpinAxis(node)"
              label="自转轴"
              type="select"
              :options="[
                { id: '', name: '无自转' },
                { id: 'X', name: '绕 X 轴' },
                { id: 'Y', name: '绕 Y 轴' },
                { id: 'Z', name: '绕 Z 轴' },
              ]"
              @update:model-value="setNodeSpinAxis(node, $event)"
            />

            <Control
              v-if="getNodeSpinAxis(node)"
              :model-value="getNodeSpinSpeed(node)"
              label="自转速度 (rad/s)"
              type="range"
              :min="-10"
              :max="10"
              :step="0.1"
              @update:model-value="setNodeSpinSpeed(node, $event)"
            />
            <p v-if="getNodeSpinAxis(node)" class="ase-field-note asc-spin-note">
              点击画布右上角播放/暂停按钮预览自转效果。
            </p>
          </div>
        </div>
        <p v-if="!filteredNodes.length" class="ase-field-note">未找到匹配的 GLB 节点</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.asc-panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.asc-badge-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  margin-bottom: 12px;
  border-radius: 6px;
  font-size: 10px;
  line-height: 1.45;
  color: #6b818c;
  background: #f5f8fa;
  border: 1px solid #e4ecef;
}
.asc-badge-bar > svg {
  flex-shrink: 0;
}
.asc-badge-bar.contract {
  color: #2f6c5d;
  background: #eef7f4;
  border-color: #cde6dd;
}

.asc-primary-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 10px 0 12px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid #cfe1db;
  background: #f2f8f6;
  color: #427060;
  font-size: 11px;
  font-weight: 550;
  cursor: pointer;
  transition: all 0.16s;
}
.asc-primary-btn:hover,
.asc-primary-btn.active {
  background: #4e8d79;
  border-color: #4e8d79;
  color: #fff;
}

.asc-chip-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
  margin: 10px 0 12px;
}
.asc-spin-note {
  margin: 0;
  font-size: 9px;
}
.asc-chip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 7px 6px;
  border-radius: 5px;
  border: 1px solid #e5ecef;
  background: #fafcfd;
  color: #6f8590;
  font-size: 10px;
  cursor: pointer;
  transition: all 0.15s;
}
.asc-chip:hover {
  border-color: #b7d2ca;
  color: #497566;
}
.asc-chip.active {
  background: #ebf5f1;
  border-color: #7eb5a3;
  color: #3a6f5e;
  font-weight: 550;
}

.asc-runtime-group {
  margin-top: 6px;
}
.asc-runtime-card {
  margin-top: 8px;
  padding: 9px 10px;
  border-radius: 6px;
  background: #f7fafb;
  border: 1px solid #e4ecef;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.asc-runtime-caption {
  margin: 0 0 2px;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #7a919c;
}
.asc-runtime-card :deep(.aw-control) {
  margin: 0;
  min-height: 22px;
}

.asc-inspect-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: 5px;
  border: 1px dashed #c8dce3;
  background: #f8fbfc;
  color: #5d7c89;
  font-size: 10px;
  cursor: pointer;
}
.asc-inspect-btn.active {
  border-style: solid;
  border-color: #469cb0;
  background: #eaf6f9;
  color: #216678;
  font-weight: 550;
}

.asc-tree-section {
  border-bottom: 0;
}

.asc-filter-pills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  margin-bottom: 8px;
  border-radius: 6px;
  background: #f2f6f8;
  border: 1px solid #e5edf0;
}
.asc-filter-pills > button {
  padding: 5px 4px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: #788f9a;
  font-size: 10px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s;
}
.asc-filter-pills > button.active {
  background: #ffffff;
  color: #3f6f5f;
  font-weight: 550;
  box-shadow: 0 1px 2px #0d2b3612;
}

.asc-search {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  margin-bottom: 8px;
  border: 1px solid #e4ecef;
  border-radius: 5px;
  background: #fafcfd;
  color: #93a7b1;
  box-sizing: border-box;
}
.asc-search > svg {
  flex-shrink: 0;
}
.asc-search input {
  border: 0;
  outline: 0;
  background: none;
  font-size: 10px;
  color: #526971;
  width: 100%;
  min-width: 0;
}

.asc-override-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  padding: 5px 8px;
  border-radius: 5px;
  background: #f4f9f7;
  font-size: 10px;
  color: #4f7b6d;
}
.asc-override-bar button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 0;
  background: none;
  color: #3f7e6a;
  font-size: 10px;
  cursor: pointer;
  padding: 0;
}

/* Flows naturally inside .ase-inspector-scroll — avoids nested scroll clipping & flex squashing */
.asc-tree {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.asc-node {
  flex-shrink: 0;
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #e4edf0;
  border-radius: 7px;
  background: #fafcfd;
  overflow: hidden;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.asc-node.overridden {
  border-color: #b7d7ca;
}
.asc-node.expanded {
  border-color: #9cc4b4;
  background: #ffffff;
  box-shadow: 0 2px 8px #0f303c0d;
}
.asc-node.picked {
  border-color: #3f9cb2;
  box-shadow: 0 0 0 1px #3f9cb240;
}

.asc-node-head {
  width: 100%;
  min-height: 34px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 9px;
  border: 0;
  background: none;
  color: #4d646f;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}
.asc-node-head:hover {
  background: #f1f6f8;
}
.asc-node.expanded > .asc-node-head {
  background: #f2f8f5;
  color: #345f50;
}
.asc-chevron {
  flex-shrink: 0;
  color: #8aa0ab;
}
.asc-node-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #48b88a;
  flex-shrink: 0;
}
.asc-node-dot.shell {
  background: #46a6c0;
}
.asc-node-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}
.asc-tag {
  flex-shrink: 0;
  white-space: nowrap;
  word-break: keep-all;
  width: auto;
  line-height: 1.2;
  font-size: 8px;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 2px 5px;
  border-radius: 4px;
  background: #ebf2f4;
  color: #6a828d;
}
.asc-tag.shell {
  background: #e1f3f8;
  color: #287489;
}
.asc-tag.is-spin {
  background: #fdf2dc;
  color: #ad6e14;
  animation: none;
}

.asc-node-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border-top: 1px solid #e8f0f2;
  background: #ffffff;
  box-sizing: border-box;
  min-width: 0;
}

.asc-node-path-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px;
  border-radius: 4px;
  background: #f6f9fa;
  border: 1px solid #ebf1f4;
  min-width: 0;
}
.asc-node-path {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9px;
  color: #6f8792;
  overflow-wrap: anywhere;
  min-width: 0;
  flex: 1;
}
.asc-mini-reset {
  flex-shrink: 0;
  border: 0;
  background: none;
  color: #3f7e6a;
  font-size: 9px;
  font-weight: 550;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
}

/* Harmonize nested Control.vue spacing inside narrow node cards */
.asc-node-body :deep(.aw-control) {
  margin: 0;
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
}
.asc-node-body :deep(.aw-control > span) {
  max-width: none;
  font-size: 10px;
  color: #5c7480;
}
.asc-node-body :deep(.aw-control.control-text) {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
}
.asc-node-body :deep(.aw-control.control-text > .aw-input-unit) {
  margin-top: 0;
  width: 100%;
  box-sizing: border-box;
}
.asc-node-body :deep(.aw-control.control-select select) {
  max-width: 112px;
}

.asc-offset-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.asc-offset-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: #5c7480;
}
.asc-offset-head small {
  font-size: 8px;
  color: #9bb0b9;
}
.asc-vector-tight {
  gap: 5px;
}
.asc-vector-tight :deep(.aw-control > span) {
  font-size: 8px;
  margin-bottom: 3px;
}
.asc-vector-tight :deep(.aw-input-unit) {
  padding: 0 4px !important;
  min-height: 28px;
}
.asc-vector-tight :deep(.aw-input-unit > input) {
  font-size: 10px !important;
  padding: 4px 0;
}
</style>
