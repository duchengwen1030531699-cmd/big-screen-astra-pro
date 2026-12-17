import { texturePresets } from './environment-config.js';
import { randomId } from '../../utils/browser.js';
import { basePath } from '../../paths.js';
export const scenePresets = [
  {
    id: 'ground',
    name: '可编辑地面',
    category: '环境',
    subtitle: '纹理铺装 · 自由缩放',
    color: '#b2b8ba',
  },
  {
    id: 'mountains',
    name: '远山地形',
    category: '环境',
    subtitle: '低面地形 · 远景山脊',
    color: '#8a9b91',
  },
  {
    id: 'tower',
    name: '科创办公楼',
    category: '建筑',
    subtitle: '玻璃幕墙 · 屋顶设备',
    color: '#8ebae1',
  },
  {
    id: 'warehouse',
    name: '标准厂房',
    category: '建筑',
    subtitle: '金属屋面 · 装卸入口',
    color: '#b5c2d1',
  },
  {
    id: 'solar',
    name: '光伏阵列',
    category: '能源',
    subtitle: '双排组件 · 倾斜支架',
    color: '#5c91d2',
  },
  {
    id: 'turbine',
    name: '风力机组',
    category: '能源',
    subtitle: '三叶转子 · 发电设施',
    color: '#d2e1ed',
  },
  {
    id: 'charger',
    name: '充电桩',
    category: '能源',
    subtitle: '双枪终端 · 状态灯',
    color: '#74d5c3',
  },
  {
    id: 'robot',
    name: '工业机械臂',
    category: '设备',
    subtitle: '多节关节 · 精密夹爪',
    color: '#e8b16b',
  },
  {
    id: 'pump',
    name: '水泵机组',
    category: '设备',
    subtitle: '电机 · 管路 · 阀门',
    color: '#7bb7c4',
  },
  {
    id: 'camera',
    name: '安防摄像头',
    category: '设备',
    subtitle: '立杆 · 摄像机 · 光学镜头',
    color: '#9db2d4',
  },
  {
    id: 'tree',
    name: '景观乔木',
    category: '环境',
    subtitle: '层次树冠 · 种植池',
    color: '#6cab8d',
  },
  {
    id: 'container',
    name: '物流集装箱',
    category: '设备',
    subtitle: '箱体压筋 · 门锁细节',
    color: '#b79075',
  },
];
export const modelPresets = [
  {
    id: 'pump',
    name: '循环水泵 GLB',
    category: '设备',
    preview: 'pump',
    fitSize: 4.5,
    url: '/assets/models/pump.glb',
  },
  {
    id: 'robot',
    name: '精密机械臂 GLB',
    category: '设备',
    preview: 'robot',
    fitSize: 5,
    url: '/assets/models/robot.glb',
  },
  {
    id: 'charger',
    name: '智慧充电桩 GLB',
    category: '能源',
    preview: 'charger',
    fitSize: 3.4,
    url: '/assets/models/charger.glb',
  },
  {
    id: 'rock',
    name: '景观岩石',
    category: '环境',
    preview: 'rock',
    fitSize: 3.4,
    url: '/assets/scene/models/rock.glb',
  },
  {
    id: 'grass',
    name: '草丛组合',
    category: '环境',
    preview: 'grass',
    fitSize: 2.4,
    url: '/assets/scene/models/grass.glb',
  },
  {
    id: 'person',
    name: '工作人员',
    category: '人物',
    preview: 'person',
    fitSize: 1.8,
    url: '/assets/scene/models/person.glb',
  },
  {
    id: 'car',
    name: '城市轿车',
    category: '交通',
    preview: 'car',
    fitSize: 4.5,
    url: '/assets/scene/models/car.glb',
  },
  {
    id: 'truck',
    name: '物流货车',
    category: '交通',
    preview: 'truck',
    fitSize: 6.5,
    url: '/assets/scene/models/truck.glb',
  },
];
export const materialPresets = [
  {
    id: 'original',
    name: '原始材质',
    color: '#b8c7d8',
    metalness: 0.5,
    roughness: 0.35,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'concrete',
    name: '水泥地面',
    color: '#ffffff',
    texture: 'concrete',
    metalness: 0.05,
    roughness: 0.86,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'grass',
    name: '自然草地',
    color: '#ffffff',
    texture: 'grass',
    metalness: 0,
    roughness: 0.96,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'tile',
    name: '灰色瓷砖',
    color: '#ffffff',
    texture: 'tile',
    metalness: 0.1,
    roughness: 0.3,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'wood',
    name: '原木地板',
    color: '#ffffff',
    texture: 'wood',
    metalness: 0,
    roughness: 0.6,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'wall',
    name: '砌筑墙面',
    color: '#ffffff',
    texture: 'wall',
    metalness: 0,
    roughness: 0.88,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'water',
    name: '动态水面',
    color: '#286b82',
    metalness: 0.32,
    roughness: 0.16,
    opacity: 0.88,
    emissive: 0,
  },
  {
    id: 'porcelain',
    name: '月白陶瓷',
    color: '#dce6ec',
    metalness: 0.15,
    roughness: 0.3,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'titanium',
    name: '拉丝钛金',
    color: '#a8b8c9',
    metalness: 0.9,
    roughness: 0.26,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'graphite',
    name: '石墨金属',
    color: '#354252',
    metalness: 0.8,
    roughness: 0.4,
    opacity: 1,
    emissive: 0,
  },
  {
    id: 'glass',
    name: '冰蓝玻璃',
    color: '#87c7e7',
    metalness: 0.35,
    roughness: 0.12,
    opacity: 0.48,
    emissive: 0.04,
  },
  {
    id: 'jade',
    name: '翡翠涂层',
    color: '#5da998',
    metalness: 0.55,
    roughness: 0.3,
    opacity: 1,
    emissive: 0.03,
  },
  {
    id: 'amber',
    name: '琥珀合金',
    color: '#d8a36b',
    metalness: 0.75,
    roughness: 0.28,
    opacity: 1,
    emissive: 0.03,
  },
  {
    id: 'hologram',
    name: '全息能量',
    color: '#7ddfe9',
    metalness: 0.2,
    roughness: 0.3,
    opacity: 0.72,
    emissive: 0.65,
  },
];
const text = (v, f = '', n = 120) => String(v ?? f).slice(0, n);
const num = (v, min, max, f) =>
  Number.isFinite(Number(v)) ? Math.max(min, Math.min(max, Number(v))) : f;
const vec = (v, def, min, max) => def.map((f, i) => num(v?.[i], min, max, f));
const color = (v, f) => (/^#[\da-f]{6}$/i.test(v || '') ? v : f);
function normalizeCutawayOverrides(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  for (const [rawKey, rawVal] of Object.entries(raw).slice(0, 64)) {
    const key = text(rawKey, '', 120);
    if (!key || !rawVal || typeof rawVal !== 'object' || Array.isArray(rawVal)) continue;
    const entry = {};
    if (typeof rawVal.isShell === 'boolean') entry.isShell = rawVal.isShell;
    if (typeof rawVal.partLabel === 'string') {
      const label = text(rawVal.partLabel, '', 60);
      if (label) entry.partLabel = label;
    }
    if (Array.isArray(rawVal.explodeOffset) && rawVal.explodeOffset.length === 3) {
      entry.explodeOffset = vec(rawVal.explodeOffset, [0, 0, 0], -50, 50);
    }
    if (typeof rawVal.spinAxis === 'string') {
      const axis = rawVal.spinAxis.toUpperCase();
      if (['', 'X', 'Y', 'Z'].includes(axis)) entry.spinAxis = axis;
    }
    if (rawVal.spinSpeed !== undefined) {
      entry.spinSpeed = num(rawVal.spinSpeed, -20, 20, 0);
    }
    if (Object.keys(entry).length) out[key] = entry;
  }
  return out;
}
function normalizeCutawayConfig(raw) {
  const c = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  return {
    enabled: c.enabled === true,
    autoDetected: c.autoDetected === true,
    explode: num(c.explode, 0, 1, 0),
    wire: c.wire === true,
    cool: c.cool === true,
    shellOpacity: num(c.shellOpacity, 0.05, 0.75, 0.24),
    useLocalGrid: c.useLocalGrid === true,
    running: c.running !== false,
    autoExplode: c.autoExplode === true,
    autoDistance: num(c.autoDistance, 0.1, 3, 0.8),
    showRuntimeControls: c.showRuntimeControls !== false,
    showRuntimeRunning: c.showRuntimeRunning !== false,
    showRuntimeExplode: c.showRuntimeExplode !== false,
    showRuntimeWire: c.showRuntimeWire !== false,
    overrides: normalizeCutawayOverrides(c.overrides),
  };
}
export function makeSceneObject(preset = 'tower', extra = {}) {
  const p = scenePresets.find((p) => p.id === preset) || scenePresets.find((p) => p.id === 'tower');
  const defaults =
    preset === 'ground'
      ? { material: { preset: 'concrete', textureRepeat: [16, 16] }, label: { enabled: false } }
      : preset === 'mountains'
        ? { label: { enabled: false } }
        : {};
  return normalizeSceneObjects([
    {
      id: randomId(),
      kind: preset === 'label' ? 'label' : preset === 'glb' ? 'model' : 'preset',
      preset: p.id,
      name: preset === 'label' ? '空间标签' : preset === 'glb' ? 'GLB 模型' : p.name,
      ...defaults,
      ...extra,
    },
  ])[0];
}
export function normalizeSceneObjects(value) {
  if (!Array.isArray(value)) return [];
  const ids = new Set();
  return value
    .slice(0, 64)
    .filter((v) => v && typeof v === 'object')
    .map((v) => {
      let id = typeof v.id === 'string' ? v.id.slice(0, 100) : '';
      if (!id || ids.has(id)) id = randomId();
      ids.add(id);
      const preset = scenePresets.some((p) => p.id === v.preset) ? v.preset : 'tower',
        kind = ['preset', 'model', 'label'].includes(v.kind) ? v.kind : 'preset';
      const m = v.material || {},
        material =
          materialPresets.find((p) => p.id === m.preset) ||
          materialPresets.find((p) => p.id === 'original'),
        l = v.label || {};
      let url = text(v.url, '', 2048);
      if (basePath !== '/' && url.startsWith(`${basePath}assets/`)) {
        url = url.slice(basePath.length - 1);
      }
      if (url && !/^(https?:\/\/|\/assets\/)/i.test(url) && !url.startsWith('/api/')) url = '';
      let link = text(l.link, '', 2048);
      if (!/^https?:\/\//i.test(link)) link = '';
      const name = text(
        v.name,
        kind === 'label' ? '空间标签' : scenePresets.find((p) => p.id === preset).name,
        60
      );
      return {
        id,
        kind,
        preset,
        name,
        url,
        assetId: text(v.assetId, '', 100),
        draco: v.draco === true,
        fitSize: num(v.fitSize, 0.1, 80, 8),
        position: vec(v.position, [0, 0, 0], -200, 200),
        rotation: vec(v.rotation, [0, 0, 0], -360, 360),
        scale: vec(v.scale, [1, 1, 1], 0.02, 40),
        visible: v.visible !== false,
        locked: v.locked === true,
        material: {
          preset: material.id,
          color: color(m.color, material.color),
          metalness: num(m.metalness, 0, 1, material.metalness),
          roughness: num(m.roughness, 0, 1, material.roughness),
          opacity: num(m.opacity, 0.05, 1, material.opacity),
          emissive: num(m.emissive, 0, 3, material.emissive),
          texture: texturePresets.some((t) => t.id === m.texture)
            ? m.texture
            : material.texture || 'none',
          textureRepeat: vec(m.textureRepeat, [2, 2], 0.1, 64),
          textureRotation: num(m.textureRotation, -180, 180, 0),
        },
        animation: {
          type: ['none', 'rotate', 'float', 'pulse'].includes(v.animation?.type)
            ? v.animation.type
            : 'none',
          speed: num(v.animation?.speed, 0.1, 4, 1),
          clips: v.animation?.clips !== false,
        },
        cutaway: normalizeCutawayConfig(v.cutaway),
        label: {
          enabled: l.enabled !== false,
          title: text(l.title, name, 60),
          description: text(l.description, '在这里填写设备说明或空间介绍。', 500),
          status: ['normal', 'warning', 'offline'].includes(l.status) ? l.status : 'normal',
          color: color(l.color, '#8cc9e8'),
          offset: vec(l.offset, [0, 0.7, 0], -100, 100),
          style: ['glass', 'solid'].includes(l.style) ? l.style : 'glass',
          link,
          linkText: text(l.linkText, '查看详情', 24),
          rows: (Array.isArray(l.rows)
            ? l.rows
            : [
                { label: '运行状态', value: '正常', unit: '' },
                { label: '所属区域', value: '示范区域', unit: '' },
              ]
          )
            .slice(0, 8)
            .map((r) => ({
              label: text(r?.label, '指标', 30),
              value: text(r?.value, '—', 100),
              unit: text(r?.unit, '', 16),
            })),
        },
      };
    });
}
export function cloneSceneObject(object) {
  const copy = JSON.parse(JSON.stringify(object));
  copy.id = randomId();
  copy.name += ' 副本';
  copy.position[0] += 2;
  copy.position[2] += 2;
  return copy;
}

/**
 * Promote a legacy `model` node (which placed a custom asset on `node.props.assetId` as base model)
 * into an editable `sceneObjects` entry so Scene Studio can pick, transform, and cutaway-edit it.
 * @param {Record<string, any>} nodeProps
 * @param {{ name?: string, assetName?: string }} [options]
 * @returns {{ migrated: boolean, objectId: string }}
 */
export function promoteLegacyModelAsset(nodeProps, options = {}) {
  if (!nodeProps || typeof nodeProps !== 'object') {
    return { migrated: false, objectId: '' };
  }
  nodeProps.sceneObjects = normalizeSceneObjects(nodeProps.sceneObjects);
  if (!nodeProps.assetId) {
    return { migrated: false, objectId: '' };
  }
  const existing = nodeProps.sceneObjects.find(
    (o) => o.kind === 'model' && o.assetId === nodeProps.assetId
  );
  let objectId = '';
  if (existing) {
    objectId = existing.id;
  } else {
    const rawScale = Number(nodeProps.modelScale) || 1;
    const fitSize = Math.max(0.5, Math.min(80, Math.round(8 * rawScale * 100) / 100));
    const obj = makeSceneObject('glb', {
      name: options.assetName || options.name || '自定义模型',
      assetId: nodeProps.assetId,
      draco: nodeProps.draco === true,
      position: [0, 0, 0],
      fitSize,
    });
    nodeProps.sceneObjects.unshift(obj);
    objectId = obj.id;
  }
  nodeProps.assetId = '';
  nodeProps.url = '';
  if (
    Array.isArray(nodeProps.poi) &&
    nodeProps.poi.length === 1 &&
    nodeProps.poi[0]?.id === 'poi-1' &&
    nodeProps.poi[0]?.name === '运营中心'
  ) {
    nodeProps.poi = [];
  }
  if (
    Array.isArray(nodeProps.camera) &&
    nodeProps.camera.join(',') === '42,34,46' &&
    Array.isArray(nodeProps.target) &&
    nodeProps.target.join(',') === '0,3,0'
  ) {
    nodeProps.camera = [14, 10, 16];
    nodeProps.target = [0, 2.5, 0];
  }
  return { migrated: true, objectId };
}
