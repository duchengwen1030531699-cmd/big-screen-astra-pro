/**
 * @fileoverview Astra Studio 大屏工作台核心数据结构与事务型历史栈类型声明。
 * @description 为工作台核心模块提供渐进式 TypeScript（// @ts-check + JSDoc）静态检查支持。
 */

/** 大屏主题配色方案 */
export interface AstraTheme {
  id: string;
  name: string;
  bg: string;
  panel: string;
  accent: string;
  text: string;
  muted: string;
  palette: string[];
}

/** 组件面板边框样式枚举项 */
export interface AstraBorderStyle {
  id: string;
  name: string;
}

/** 画布背景样式枚举项 */
export interface AstraBackgroundStyle {
  id: string;
  name: string;
}

/** 组件库目录项描述 */
export interface AstraCatalogItem {
  type: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  [key: string]: unknown;
}

/** 项目中引用的素材元数据（不含 Blob 本体） */
export interface AstraAssetMeta {
  id: string;
  name: string;
  type: 'model' | 'video' | 'svg' | 'image';
  size: number;
  createdAt: number;
  mime?: string;
  url?: string;
  cloud?: boolean;
}

/** IndexedDB 中存储的完整本地素材记录 */
export interface AstraStoredAsset extends AstraAssetMeta {
  blob: Blob;
}

/** 大屏画布全局背景配置 */
export interface AstraBackground {
  type: 'mesh' | 'stars' | 'bokeh' | 'grid' | 'lines' | 'plain';
  color: string;
  image: string;
  opacity: number;
  density: number;
  speed: number;
  assetId?: string;
  [key: string]: unknown;
}

/** 大屏画布滤镜与调色配置 */
export interface AstraFilters {
  glow: number;
  vignette: number;
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  matrix: number[];
}

/** 组件通用视觉样式配置 */
export interface AstraNodeStyle {
  skin: string;
  background: boolean;
  texture: string;
  backgroundImage: string;
  border: string;
  radius: number;
  opacity: number;
  padding: number;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  accent: string;
  gradient: boolean;
  gradientTo: string;
  shadow: number;
  bgOpacity: number;
  glow: number;
  [key: string]: unknown;
}

/** 组件动态数据源配置 */
export interface AstraNodeDataSource {
  kind: 'static' | 'http' | 'sql' | 'websocket';
  rows: Array<Record<string, unknown>>;
  url: string;
  method: string;
  headers: string;
  path: string;
  poll: number;
  sql: string;
  params: string;
  fields: {
    name: string;
    value: string;
    secondary: string;
    [key: string]: string;
  };
  maxRows: number;
}

/** 组件事件交互绑定 */
export interface AstraNodeInteraction {
  on: 'click' | 'hover';
  action: 'filter' | 'refresh' | 'toggle' | 'drill' | 'link';
  [key: string]: unknown;
}

/** 大屏画布上的单个组件节点 */
export interface AstraNode {
  id: string;
  type: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
  locked: boolean;
  visible: boolean;
  group: string | null;
  style: AstraNodeStyle;
  props: Record<string, any>;
  data: AstraNodeDataSource;
  events: AstraNodeInteraction[];
  [key: string]: unknown;
}

/** 大屏项目顶层 Schema（schema = 2） */
export interface AstraProject {
  schema: number;
  id: string;
  name: string;
  templateId?: string;
  width: number;
  height: number;
  theme: string;
  fit: 'contain' | 'cover' | 'width' | 'stretch';
  background: AstraBackground;
  filters: AstraFilters;
  grid: boolean;
  snap: boolean;
  assets: AstraAssetMeta[];
  variables: Record<string, unknown>;
  nodes: AstraNode[];
  updatedAt?: number;
  [key: string]: unknown;
}

/** 本地历史快照记录 */
export interface AstraSnapshot {
  id: string;
  projectId: string;
  name: string;
  createdAt: number;
  project: AstraProject;
}

/** 二维矩形边界框 */
export interface AstraRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** 画布拖拽对齐参考线 */
export interface AstraGuide {
  axis: 'x' | 'y';
  position: number;
}

/** 吸附计算结果 */
export interface AstraSnapResult {
  x: number;
  y: number;
  guides: AstraGuide[];
}

/** 事务型历史栈初始化配置 */
export interface HistoryManagerOptions {
  /** 最大保留的历史快照条数（默认 70） */
  maxEntries?: number;
  /** 历史栈占用的最大估算字节数，按 UTF-16 字符长度 * 2 计算（默认 24 MiB） */
  maxBytes?: number;
}

/** 单条历史栈快照条目 */
export interface HistoryEntry {
  serialized: string;
  bytes: number;
  label: string;
  timestamp: number;
}

/** 事务型撤销/重做历史管理器接口 */
export interface HistoryManager<T = AstraProject> {
  record(state: T, label?: string): boolean;
  beginTransaction(label?: string): void;
  commitTransaction(state: T, label?: string): boolean;
  cancelTransaction(): void;
  inTransaction(): boolean;
  undo(): T | null;
  redo(): T | null;
  reset(initialState?: T, label?: string): void;
  canUndo(): boolean;
  canRedo(): boolean;
  size(): number;
  totalBytes(): number;
  currentLabel(): string;
}
