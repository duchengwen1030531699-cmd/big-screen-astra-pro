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

/** 项目级数据源。HTTP 和 WebSocket 返回 JSON。 */
export interface AstraDataSource {
  id: string;
  name: string;
  kind: 'static' | 'http' | 'websocket' | 'sql' | 'host';
  value?: unknown;
  url?: string;
  method?: 'GET' | 'POST';
  headers?: Record<string, string>;
  body?: string;
  path?: string;
  interval?: number;
  timeout?: number;
  sql?: string;
  params?: unknown[];
  sampleFields?: string[];
}

/** 组件对项目数据源的绑定，或组件内静态数据 */
export interface AstraNodeDataSource {
  kind: 'static' | 'source';
  rows: Array<Record<string, unknown>>;
  sourceId: string;
  path: string;
  fields: { name: string; value: string; secondary: string; [key: string]: string };
  maxRows: number;
}

/** 组件事件交互绑定 */
export interface AstraNodeInteraction {
  on: 'click' | 'hover';
  action: 'filter' | 'refresh' | 'toggle' | 'drill' | 'link' | 'emit';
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

/** 大屏项目顶层 Schema（schema = 3） */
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
  dataSources: AstraDataSource[];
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

/** 缩放等宽/等高匹配尺寸标注 */
export interface AstraSizeGuide {
  axis: 'w' | 'h';
  x: number;
  y: number;
  length: number;
  value: number;
  source: 'active' | 'peer';
}

/** 缩放吸附计算结果 */
export interface AstraResizeSnapResult {
  x: number;
  y: number;
  w: number;
  h: number;
  guides: AstraGuide[];
  sizeGuides: AstraSizeGuide[];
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

/** 中间件存储与素材适配器接口（支持替换为业务后端 / OSS / MinIO） */
export interface AstraStorageAdapter {
  getActiveProjectId?(): Promise<string | null>;
  setActiveProjectId?(id: string): Promise<void>;
  getProject(id: string): Promise<AstraProject | null>;
  saveProject(project: AstraProject): Promise<void>;
  listProjects(): Promise<AstraProject[]>;
  deleteProject(id: string): Promise<void>;
  listSnapshots(projectId: string): Promise<AstraSnapshot[]>;
  saveSnapshot(snapshot: AstraSnapshot): Promise<void>;
  deleteSnapshot(id: string): Promise<void>;
  listAssets(): Promise<AstraAssetMeta[]>;
  uploadAsset(file: File): Promise<AstraAssetMeta & { blob?: Blob }>;
  deleteAsset(id: string): Promise<void>;
  resolveAssets(assets: AstraAssetMeta[]): Promise<Record<string, string>>;
}

/** 自定义 HTTP 请求上下文（用于复用宿主 Axios / Token / 拦截器） */
export interface AstraRequestContext {
  url: string;
  method: string;
  headers: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
  source: AstraDataSource;
  variables: Record<string, unknown>;
}

/** 自定义请求适配器 */
export type AstraRequestAdapter = (ctx: AstraRequestContext) => Promise<unknown>;

/** 响应转换函数 */
export type AstraTransformResponse = (raw: unknown, source: AstraDataSource) => unknown;

/** 工作台功能开关配置 */
export interface AstraFeatureFlags {
  ai?: boolean;
  templates?: boolean;
  headerStudio?: boolean;
  codeEditor?: boolean;
  publish?: boolean;
  projects?: boolean;
  snapshots?: boolean;
  export?: boolean;
}

/** 自定义组件注册定义 */
export interface AstraWidgetDefinition {
  type: string;
  name: string;
  category?: string;
  icon?: string;
  description?: string;
  defaultSize?: { w?: number; h?: number };
  defaultProps?: Record<string, any>;
  defaultStyle?: Partial<AstraNodeStyle>;
  defaultData?: Partial<AstraNodeDataSource>;
  component: any;
  inspector?: any;
}

/** 自定义组件注册中心接口 */
export interface AstraWidgetRegistry {
  registerWidget(def: AstraWidgetDefinition): AstraWidgetDefinition;
  unregisterWidget(type: string): boolean;
  getWidget(type: string): AstraWidgetDefinition | undefined;
  hasWidget(type: string): boolean;
  listWidgets(): AstraWidgetDefinition[];
  clear(): void;
}

/** 大屏组件交互事件负载 */
export interface AstraWidgetActionPayload {
  node: AstraNode;
  on: string;
  row: Record<string, unknown>;
  event?: AstraNodeInteraction | null;
  value?: unknown;
}

/** 工作台 UI 主题标识 */
export type AstraUiThemeId = 'slate-light';

/** 工作台 UI 主题定义 */
export interface AstraUiTheme {
  id: AstraUiThemeId;
  name: string;
  mode: 'light' | 'dark';
  description: string;
  swatches: [string, string, string];
}

/** 宿主动态组件懒加载工厂 */
export type AstraComponentLoader = () => Promise<any>;

/** 带展示名称元数据的组件配置描述 */
export interface AstraComponentDescriptor {
  name?: string;
  title?: string;
  label?: string;
  description?: string;
  component: any | AstraComponentLoader;
}

/** 宿主注入的组件地址映射表（适配 `import.meta.glob()`） */
export type AstraComponentMap = Record<
  string,
  any | AstraComponentLoader | AstraComponentDescriptor
>;

/** 自定义宿主组件解析函数 */
export type AstraComponentResolver = (path: string) => any | Promise<any>;

/** 宿主组件库扫描条目 */
export interface AstraComponentEntry {
  path: string;
  name: string;
  label: string;
  normalized: string;
  description?: string;
}

/** Vue 3 中间件插件安装选项 */
export interface AstraPluginOptions {
  storage?: AstraStorageAdapter;
  request?: AstraRequestAdapter;
  transformResponse?: AstraTransformResponse;
  assetBaseUrl?: string;
  registry?: AstraWidgetRegistry;
  widgets?: AstraWidgetDefinition[];
  components?: AstraComponentMap;
  resolveComponent?: AstraComponentResolver;
  features?: AstraFeatureFlags;
  uiTheme?: AstraUiThemeId;
  onAction?: (payload: AstraWidgetActionPayload) => void;
}
