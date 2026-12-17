<div align="center">

# Astra Studio

用自然语言，构建可交互的 3D 数据大屏（Vue 3 可视化大屏工作台 & 中间件）。

**Vue 3 · Three.js · ECharts · MIT**

[中文](README.md) · [English](README.en.md) · [日本語](README.ja.md) · [Deutsch](README.de.md)

</div>

![城市、农业、工业、园区、卫星地图与中国矢量 3D 地图六套大屏模板](docs/screenshots/overview.webp)

## 一句话，生成可编辑大屏

![智能体真实生成过程：输入需求、构建场景、检查并自动应用](docs/screenshots/copilot-generate.gif)

**32 项工具**完成规划、布局、图表、场景与前端代码创作。自动判断新建或优化，支持连续修改、运行检查、中断恢复和单轮撤销。

<sub>本次真实录制：9.6 秒生成 15 个组件，使用演示数据；耗时随模型和网络变化。</sub>

<sub>真实交互录制，剪去部分等待与重复画面。</sub>

<details>
<summary>组件增量修改</summary>

修改标题与数字卡片，保留其余组件。

![组件增量修改](docs/screenshots/copilot-refine.gif)

</details>

<details>
<summary>编写与迭代 Shader</summary>

在已有场景叠加自定义 GLSL 能量光环。

![编写与迭代 Shader](docs/screenshots/copilot-shader.gif)

</details>

<details>
<summary>场景材质切换</summary>

石墨金属、琥珀合金、冰蓝玻璃，位置与标签保持不变。

![场景材质切换](docs/screenshots/copilot-materials.gif)

</details>


## 核心能力

| 能力 | 亮点 |
| --- | --- |
| **自由画布** | 拖拽、缩放、多选、组合、吸附对齐；两侧面板独立收起，一键专注画布。 |
| **可视化组件** | 30 个组件、14 种图表；数字翻动、动态列表、辉光、暗角与色彩矩阵。 |
| **3D 场景编辑** | 在已有场景添加 GLB/glTF、设备与建筑；编辑材质、Shader、动画和交互 POI。 |
| **前端编程** | 智能体编写 JS / HTML / CSS / GLSL；真实编译、运行反馈、多文件与源码导出。 |
| **Header Studio** | 12 款背景、15 种光轨效果；绘制 SVG 路径、同步镜像、交点裁剪与 Vue 组件导出。 |
| **数据与交付** | 项目级 JSON、HTTP、WebSocket、SQL、宿主推送数据源供大屏组件与组态共用；项目包、快照、密码 / Token 分享。 |

<table>
<tr>
<td width="50%"><img src="docs/screenshots/scene-editor.webp" alt="已有场景内编辑模型、材质与标签" /></td>
<td width="50%"><img src="docs/screenshots/header-studio.webp" alt="Header 背景、SVG 光轨与文字一体化编辑" /></td>
</tr>
<tr><td align="center">Scene Studio</td><td align="center">Header Studio</td></tr>
</table>

## 行业模板

本地开发服务启动后可直接访问以下模板预览路由：

智慧城市 (`/templates/city/`) · 智慧农业 (`/templates/agriculture/`) · 智慧工业 (`/templates/industry/`) · 智慧园区 (`/templates/campus/`) · 卫星地图 (`/templates/gis/`) · 中国矢量 3D 地图 (`/templates/regions/`) · 机械数字孪生 (`/templates/machine/`)

## 快速启动（独立运行模式）

环境要求：**Node.js 22.12+**、**pnpm**

```bash
pnpm install
pnpm dev
```

默认以**纯前端本地独立模式**运行（`.env.example` 中 `VITE_ENABLE_BACKEND=false`），所有大屏设计、快照与素材保存在浏览器 IndexedDB 中。

### 常用工程命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动本地开发服务器 |
| `pnpm build` | 构建独立前端站点产物到 `dist/` |
| `pnpm build:lib` | 构建 Vue 3 中间件库产物到 `dist-lib/` |
| `pnpm build:pages` | 构建静态托管版本 |
| `pnpm type-check` | 运行 TypeScript / JSDoc 静态类型检查 |
| `pnpm format:check` | 检查 Prettier 代码格式 |
| `pnpm test:unit` | 运行 Vitest 单元测试 |
| `pnpm test` | 运行全套 13 项工作台、场景、代码沙箱与设计器校验 |

### 联调独立后端（可选）

如需启用 AI 智能创作、云端存储或密码/Token 分享功能，复制 `.env.example` 为 `.env.local` 并修改：

```env
VITE_ENABLE_BACKEND=true
VITE_API_PROXY_TARGET=http://127.0.0.1:8787
# 分域部署时填写后端完整根域名，同域反代留空即可
# VITE_API_BASE_URL=https://api.example.com
```

---

## 作为 Vue 3 中间件接入业务项目

本项目支持通过 `pnpm build:lib` 打包为标准 ESM 组件库（同时保留原生 Vue 3 独立应用模式不变），可直接嵌入带 `vue-router`、Element Plus、Ant Design Vue 或 Tailwind CSS 的 Vue 3 业务系统：

- **样式隔离**：工作台与 Header 设计器样式已严格收敛至 `.astra-workbench` 与 `.header-studio` 作用域，不重置宿主全局标签样式；
- **路由安全**：内嵌模式（`embedded: true`）不读取地址栏参数、不修改 `window.history`、不锁死宿主 `body` 滚动条；
- **多子路径导出**：支持将展示端播放器（`./player`）与设计器（`./editor`）分离按需引入。

### 1. 构建与依赖说明

在当前仓库执行库模式构建：

```bash
pnpm build:lib
```

生成的 `dist-lib/` 对应 `package.json` 的导出入口如下：

| 导入路径 | 说明 |
| --- | --- |
| `big-screen-astra-pro` | 完整入口（`createAstra` 插件 + 播放器 + 设计器 + 核心工具） |
| `big-screen-astra-pro/player` | 展示端轻量播放器（`AstraPlayer`、`ScreenCanvas`、`useDataRuntime`） |
| `big-screen-astra-pro/editor` | 设计端工作台（`AstraWorkbench`、`useWorkbench`） |
| `big-screen-astra-pro/core` | 纯逻辑核心（`validateProject`、`createNode`、`registerWidget`、适配器与历史栈） |
| `big-screen-astra-pro/style.css` | 中间件统一样式文件（含组件库、3D 场景、地图与设计器样式） |
| `big-screen-astra-pro/types` | TypeScript 类型声明文件 |

宿主项目需要已安装 `vue (^3.5.0)`；`echarts`、`three`、`leaflet`、`mapbox-gl` 为可选 `peerDependencies`（`peerDependenciesMeta` 已标记 `optional: true`），按宿主实际使用到的组件类型安装即可：

```bash
pnpm add vue echarts three
# 如需使用 GIS 地图组件，按需安装：
# pnpm add leaflet mapbox-gl
```

### 2. 托管静态资源（3D 模型 / 地图 / 贴图）

组件库内置了默认模型（`.glb`）、世界/行政区 GeoJSON 与贴图，位于本仓库 `public/assets/` 目录。作为中间件接入时，请将 `public/assets/` 复制或反向代理到宿主项目的静态目录（例如 `/astra-assets/`），并在初始化时配置 `assetBaseUrl`：

```js
import { setAssetBaseUrl } from 'big-screen-astra-pro/core';

setAssetBaseUrl('/astra-assets');
```

### 3. 全局安装插件 `createAstra(options)`

在宿主 Vue 3 项目的入口 `main.js` / `main.ts` 中通过 `app.use(createAstra(...))` 一次性注入后端存储、Axios 请求器、资源基路径与业务自定义组件：

```ts
// src/main.ts
import { createApp } from 'vue';
import App from './App.vue';
import axios from './utils/request'; // 宿主项目自带请求实例（含 Token / 拦截器）
import { createAstra, createHttpStorageAdapter } from 'big-screen-astra-pro';
import 'big-screen-astra-pro/style.css';
import BizVideoWidget from './widgets/BizVideoWidget.vue';
import BizVideoInspector from './widgets/BizVideoInspector.vue';

const app = createApp(App);

app.use(
  createAstra({
    // 1. 静态资源基路径（指向托管的 public/assets 目录或 CDN）
    assetBaseUrl: '/astra-assets',

    // 2. 存储适配器（未传时默认回退到浏览器 IndexedDB）
    storage: createHttpStorageAdapter({
      baseUrl: '/api/astra',
      headers: () => ({
        Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
      }),
    }),

    // 3. 项目级 HTTP 数据源共用请求适配器
    request: async ({ url, method, headers, body, signal }) => {
      const res = await axios.request({ url, method, headers, data: body, signal });
      return res.data;
    },

    // 4. 全局响应结构转换（可选，例如统一解包 { code: 0, data: [...] }）
    transformResponse: (raw: any) => (raw && 'data' in raw ? raw.data : raw),

    // 5. 暴露宿主项目的组件库给「代码组件」（支持按路径直接导入摆放到大屏）
    components: import.meta.glob('@/components/screen/**/*.vue'),

    // 6. 注册宿主项目的自定义 Vue 3 业务组件到左侧组件库（可选）
    widgets: [
      {
        type: 'biz-video-stream',
        name: '实时监控流',
        category: '业务组件',
        icon: 'Video',
        description: '接入业务安防监控视频流',
        defaultSize: { w: 480, h: 300 },
        defaultProps: { streamUrl: '', protocol: 'flv', autoplay: true },
        component: BizVideoWidget,
        inspector: BizVideoInspector, // 可选：右侧专属属性表单
      },
    ],
  })
);

app.mount('#app');
```

### 4. 在页面中使用大屏设计器 `<AstraWorkbench>`

`AstraWorkbench` 默认运行在 `embedded: true` 内嵌保护模式（容器宽高自适应父级 `100%`），可通过 `v-model:project`、事件回调和插槽无缝融入业务后台：

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { AstraWorkbench } from 'big-screen-astra-pro/editor';
import { makeProject } from 'big-screen-astra-pro/core';

const router = useRouter();
const editorRef = ref();
const project = ref(makeProject('city')); // 也可以从后端接口加载历史 JSON

function handleSave(savedProject) {
  console.log('已保存项目配置：', savedProject);
}

function handlePreview(rawProject) {
  // 可选择打开自定义预览路由，工作台同时支持内置实时预览弹窗
  console.log('预览快照：', rawProject);
}

function handlePublish(rawProject) {
  // 对接业务项目自己的发布流程
  console.log('发布大屏：', rawProject);
}
</script>

<template>
  <div style="width: 100%; height: calc(100vh - 64px)">
    <AstraWorkbench
      ref="editorRef"
      v-model:project="project"
      :features="{
        ai: false,
        publish: true,
        templates: true,
        headerStudio: true,
        codeEditor: true,
      }"
      @save="handleSave"
      @preview="handlePreview"
      @publish="handlePublish"
      @exit="router.back()"
    >
      <!-- 白标替换左上角 Brand -->
      <template #brand>
        <span style="font-weight: 600; cursor: pointer" @click="router.back()">← 返回控制台</span>
      </template>

      <!-- 在顶栏右侧追加宿主业务操作按钮 -->
      <template #toolbar-actions="{ raw, save }">
        <button class="aw-primary" @click="save()">提交保存</button>
      </template>
    </AstraWorkbench>
  </div>
</template>
```

#### `AstraWorkbench` 核心 API

- **Props**：
  - `project`（支持 `v-model:project`）：受控项目配置对象（`AstraProject`）；不传时自动从 `storage` 恢复或新建。
  - `embedded`（`boolean`，`AstraWorkbench` 默认 `true`）：内嵌保护模式开关。
  - `readonly`（`boolean`，默认 `false`）：只读查看模式。
  - `features`（`AstraFeatureFlags`）：按需裁剪功能模块。`embedded: true` 时默认开启 `templates`、`headerStudio`、`codeEditor`、`projects`、`snapshots`、`export`，默认关闭 `ai` 与 `publish`。
  - `storage` / `request` / `transformResponse` / `assetBaseUrl` / `registry` / `components` / `resolveComponent`：局部覆盖全局 `createAstra()` 注入的配置。
- **Emits**：`update:project`、`save`、`change`、`preview`、`publish`、`exit`、`widget-action`、`ready`。
- **Slots**：`#brand`、`#breadcrumb`、`#toolbar-actions`（插槽作用域提供 `{ project, save, raw }`）。
- **Ref 实例方法（`defineExpose`）**：`save()`、`getProject()`、`setProject(project)`、`undo()`、`redo()`、`applyTemplate(templateId)`、`notify(message)`。

### 5. 在展示页使用轻量播放器 `<AstraPlayer>`

展示端只从 `big-screen-astra-pro/player` 引入，不包含任何编辑器界面代码。支持 HTTP 轮询、WebSocket 与全局筛选变量动态刷新：

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { AstraPlayer } from 'big-screen-astra-pro/player';

const playerRef = ref();
const screenProject = ref(null);
const assetUrls = ref<Record<string, string>>({});
const globalVars = ref({ region: '浦东新区', period: '24h' });

onMounted(async () => {
  // 从业务接口获取大屏 JSON 及素材映射
  const res = await fetch('/api/astra/projects/demo').then((r) => r.json());
  screenProject.value = res.project;
  assetUrls.value = res.assetUrls || {};
});

// 接收大屏内部配置的「通知宿主事件」(action: 'emit')
function onWidgetAction(payload) {
  console.log('收到大屏交互事件：', payload.event?.key, payload.value, payload.row);
  // 例如弹出业务工单详情抽屉或跳转路由
}
</script>

<template>
  <div style="width: 100vw; height: 100vh; background: #06141f">
    <AstraPlayer
      v-if="screenProject"
      ref="playerRef"
      :project="screenProject"
      :assets="assetUrls"
      :variables="globalVars"
      :playing="true"
      @widget-action="onWidgetAction"
    />
  </div>
</template>
```

#### `AstraPlayer` 核心 API

- **Props**：`project`、`assets`、`playing`（默认 `true`）、`mode`（`'contain' | 'cover' | 'width' | 'stretch'`）、`variables`（响应式全局变量对象，变化时自动触发对应 HTTP 组件刷新）、`request`、`transformResponse`、`assetBaseUrl`、`storage`、`registry`、`components`、`resolveComponent`。
- **Emits**：`widget-action`（携带 `{ node, on, row, event, value }`）、`ready`。
- **Ref 实例方法（`defineExpose`）**：
  - `refresh(nodeId?)`：刷新指定组件的数据源，省略参数时刷新所有已引用的数据源；
  - `refreshSource(sourceId)`：按数据源 ID 刷新或重连；
  - `setSourceData(sourceId, payload)`：向宿主推送型数据源写入数据，返回是否找到该数据源；
  - `setVariables(vars)`：增量更新大屏全局变量；
  - `getRuntime()`：获取底层 `useDataRuntime` 实例。

### 统一数据源

在工作台左侧菜单点击「数据源」创建、测试并保存项目级数据源。大屏组件在「数据」中选择「项目数据源」，组态图元在属性中选择数据源并填写字段路径。数据源测试成功后会记录识别到的字段。

- 支持静态 JSON、HTTP GET/POST、WebSocket JSON、SQL 和宿主推送。
- 数据源的「数据根路径」先从响应中取值。组件的数据路径或图元字段再从结果中取值。例如 `data.devices` 和 `devices[id=P01].pressure`。
- 同一画面中引用同一数据源的组件和组态图元共用连接。HTTP 与 SQL 的轮询间隔以毫秒计，设为 0 时仅请求一次。
- HTTP 地址、请求头和请求体支持 `{{变量名}}`。播放器传入的 `variables` 更新后会重新连接。
- 宿主推送型数据源通过 `playerRef.value.setSourceData('source_id', payload)` 更新，数据仅在当前播放器内共享。

项目格式为 `schema: 3`。旧版项目不支持导入或自动迁移。导出和公开发布会清除 HTTP 请求头，敏感凭据请通过宿主请求适配器注入，避免写入地址或请求体。

SQL 需要服务端实现 `POST /api/query`，接收 `{ projectId, query, params }`。公开分享的 SQL 使用 `POST /api/public/{slug}/query`，接收 `{ sourceId, variables }`。服务端须校验权限并根据已发布项目解析允许执行的查询。

### 组态控件库与字段绑定

在组态编辑器左侧「控件库」点击「导入控件」，可多选 SVG 或导入 [JSON 示例控件包](docs/examples/pump-controls.json)。导入后展开「自定义控件」，拖入画布，或先点控件再点画布放置。通过「管理」可以移除本机控件，已放置的实例不受影响。

- 控件库保存在当前浏览器的当前站点中。放入画布的实例随项目保存，换站点时可重新导入原文件。
- 使用带有 SVG 命名空间及 viewBox 或像素宽高的独立矢量图形。建议将样式写成元素属性，将引用的图形转为路径。仅导入静态 SVG，不执行脚本或加载外部资源。数据绑定、动画规则和交互在放置后设置。
- JSON 包使用 `{"controls":[{"title":"名称","svg":"完整 SVG 字符串"}]}`。单次文件总量不超过 2 MB，单个 SVG 最多 30 万字符、1500 个元素。库内名称不得重复。
- 数据源测试并保存后，业务、开关和报警字段下拉框每次都会列出全部已识别字段。未识别的路径可手动输入。

### 6. 代码组件：直接按组件地址导入宿主项目组件（推荐）

业务项目里已经开发好的 Vue 3 组件，无需改造成本、也无需在中间件里逐个手拼，直接把组件库通过 `components`（支持 Vite `import.meta.glob()`）或自定义 `resolveComponent` 注入，即可在设计器拖入「代码组件」后直接填写组件路径并配置 JSON Props：

```ts
// main.ts — 一次扫描宿主项目的大屏组件目录
app.use(
  createAstra({
    components: import.meta.glob('@/components/screen/**/*.vue'),
    // 或者自定义动态加载解析器（支持任意路径规则 / 远端模块）
    // resolveComponent: (path) => () => import(/* @vite-ignore */ path),
  })
);
```

在设计器选中「代码组件」后：
1. 在右侧属性栏 **「组件引入方式 → 导入项目组件」** 中，直接填写组件地址（例如 `@/components/screen/SalesCard.vue`、`screen/SalesCard` 或 `SalesCard` 智能匹配，也支持从下方「从项目组件库选择」下拉框一键选中；或填写浏览器可直接加载的 ESM `.js/.mjs` 模块 URL）。
   - 组件显示名称优先读取你在 `.vue` 文件中设置的 `defineOptions({ title: '...' })` / `defineOptions({ name: '...' })`、`export const astraMeta = { name: '...' }` 或映射表配置 `{ name: '...', component: ... }`，未设置时回退为文件名。
2. 在 **「组件 Props 参数 (JSON)」** 中填入业务属性（例如 `{ "title": "华东区销量", "departmentId": 12 }`）并点击「应用组件参数」。
3. 宿主组件除了接收你填入的所有业务 Props 外，还会自动获得标准上下文 Props，并可通过 `@action` 向大屏联动或向外派发事件：

```vue
<!-- @/components/screen/SalesCard.vue -->
<script setup lang="ts">
// 可选：在组件内部声明显示名称，设计器「从项目组件库选择」列表会直接显示该名称
defineOptions({
  name: 'SalesCard',
  title: '华东销售概览卡片',
});

const props = defineProps<{
  title?: string;          // 来自 JSON Props 参数
  departmentId?: number;   // 来自 JSON Props 参数
  astraNode?: any;         // 当前画布节点元信息
  astraTheme?: any;        // 当前大屏主题配色
  astraRows?: any[];       // 当前节点数据源返回行
  playing?: boolean;
  interactive?: boolean;
  width?: number;
  height?: number;
}>();

const emit = defineEmits<{
  (e: 'action', name: 'click' | 'hover', payload?: Record<string, any>): void;
}>();
</script>

<template>
  <div
    style="width: 100%; height: 100%"
    @click="emit('action', 'click', { name: title, departmentId })"
  >
    <h4 :style="{ color: astraTheme?.accent }">{{ title || astraNode?.name }}</h4>
    <!-- 宿主项目自己的复杂业务逻辑、Pinia 状态、接口请求均可自由编写 -->
  </div>
</template>
```

> 若需要脱离宿主代码直接在沙箱里临时写片段，可将「组件引入方式」切换为 **「在线代码工作区」**。

### 7. 注册带专属配置面板的自定义业务组件（`registerWidget`）

通过 `registerWidget`（或 `createAstra({ widgets })`）可随时注册业务项目自己的 `.vue` 组件与右侧配置面板，无需修改 Astra 源码：

```vue
<!-- BizVideoWidget.vue -->
<script setup lang="ts">
const props = defineProps<{
  node: any;
  rows: Array<Record<string, any>>;
  theme: any;
  playing: boolean;
  assets: Record<string, string>;
  interactive: boolean;
}>();
const emit = defineEmits(['action']);
</script>

<template>
  <div
    style="width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center"
    @click="emit('action', 'click', rows[0] || { streamUrl: node.props.streamUrl })"
  >
    <strong :style="{ color: theme.accent }">{{ node.props.title }}</strong>
    <span>流地址：{{ node.props.streamUrl || '未配置' }}</span>
  </div>
</template>
```

可选自定义属性面板 `inspector` 组件：

```vue
<!-- BizVideoInspector.vue -->
<script setup lang="ts">
defineProps<{ node: any; project: any }>();
const emit = defineEmits(['record', 'notify']);
</script>

<template>
  <label style="display: flex; flex-direction: column; gap: 6px; margin-top: 8px">
    <span>视频流地址</span>
    <input
      v-model="node.props.streamUrl"
      placeholder="wss://..."
      @change="emit('record')"
    />
  </label>
</template>
```

也可以在模块加载时动态注册或卸载：

```js
import { registerWidget, unregisterWidget } from 'big-screen-astra-pro/core';

registerWidget({
  type: 'biz-video-stream',
  name: '实时监控流',
  category: '业务组件',
  defaultSize: { w: 480, h: 300 },
  defaultProps: { streamUrl: '' },
  component: BizVideoWidget,
  inspector: BizVideoInspector,
});
```

### 7. 对接自研后端存储（`AstraStorageAdapter`）

如果内置的 `createHttpStorageAdapter` 路由格式与你现有后端接口不一致，可实现 `AstraStorageAdapter` 接口传入 `createAstra({ storage })` 或 `<AstraWorkbench :storage="...">`：

```ts
import type { AstraStorageAdapter } from 'big-screen-astra-pro/types';

export const myStorageAdapter: AstraStorageAdapter = {
  async getActiveProjectId() { return null; },
  async setActiveProjectId(id) {},
  async getProject(id) { /* GET /my-api/screens/:id */ },
  async saveProject(project) { /* PUT /my-api/screens/:id */ },
  async listProjects() { /* GET /my-api/screens */ },
  async deleteProject(id) { /* DELETE /my-api/screens/:id */ },
  async listSnapshots(projectId) { return []; },
  async saveSnapshot(snapshot) {},
  async deleteSnapshot(id) {},
  async listAssets() { /* GET /my-api/assets */ },
  async uploadAsset(file) { /* 上传至 OSS/MinIO 并返回 { id, name, type, size, createdAt, url } */ },
  async deleteAsset(id) {},
  async resolveAssets(assets) {
    // 返回 { [assetId]: 'https://cdn.example.com/...' }
    return Object.fromEntries(assets.filter((a) => a.url).map((a) => [a.id, a.url!]));
  },
};
```

---

## 更多文档

- [开发与部署](docs/development.md) · [编程接口](docs/frontend-code-agent.md) · [智能体架构与审计](docs/agent-workflow-audit.md)

<sub>编辑态界面为中文；内置 30 种基础/图表/空间/媒体组件，并支持通过 Vue 3 注册中心无限扩展业务组件。</sub>

---

[MIT](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md) · [地图数据授权](public/assets/maps/ATTRIBUTION.md)
