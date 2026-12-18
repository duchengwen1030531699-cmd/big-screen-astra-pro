import { ref as L, computed as Ge, openBlock as C, createElementBlock as N, normalizeClass as We, Fragment as de, renderList as Re, toDisplayString as ne, createTextVNode as $, createCommentVNode as re, watch as It, nextTick as Qe, onMounted as xa, onBeforeUnmount as Oa, withDirectives as De, createElementVNode as _, createVNode as ae, unref as z, createBlock as Me, resolveDynamicComponent as _t, vModelSelect as Ft, vModelText as qe, withModifiers as Wt, withKeys as ja, vShow as Ca } from "vue";
import { g as at, a6 as Nt, a7 as mt, k as oa, h as sa, a8 as Pt, a9 as Mt, aa as nt, $ as ut, a0 as la, I as da, ab as Da, R as ze, Q as Ae, V as Gt, ac as Aa, U as Na, O as Vt, S as $t, ad as Pa, ae as Ma, Z as Ra, b as Ta, n as La, af as Bt, T as za, L as Ja, a4 as Ua, H as qa, ag as Ze, ah as He, ai as et, aj as lt } from "./context-BTsW59Bx.js";
import { S as Ha, F as Fa } from "./api-B8rAjr4O.js";
import { b as Wa } from "./compiler-DCXVgAJP.js";
import { m as Ga } from "./ui-themes-DyiAeB3X.js";
import { r as Ne, j as Va, k as $a, l as Ba, b as Ka } from "./ScreenPlayer-DRfxYDa_.js";
import { w as Et, x as Ya, a as Xa, R as Qa, y as St, T as Za, L as dt, P as er, z as tr, b as ar, h as rr, B as nr, J as ir } from "./editor-BR9yGmK_.js";
import { X as Kt, A as xt } from "./geography-B0ky-1NP.js";
import { c as ht } from "./createLucideIcon-CtAN6t5w.js";
const Yt = ht("CircleAlertIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
const or = ht("KeyRoundIcon", [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
]);
const sr = ht("RefreshCwIcon", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const lr = ht("SquareIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]), Fe = "anthropic/claude-haiku-5.5", ca = [
  {
    id: "openrouter",
    name: "OpenRouter",
    region: "全球",
    baseUrl: "https://openrouter.ai/api/v1",
    protocol: "openai",
    model: Fe,
    description: "统一模型网关 · 默认 Claude Haiku 5.5"
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    region: "国内",
    baseUrl: "https://api.deepseek.com/v1",
    protocol: "openai",
    model: "deepseek-chat"
  },
  {
    id: "qwen",
    name: "通义千问 · 百炼",
    region: "国内",
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    protocol: "openai",
    model: "qwen-plus"
  },
  {
    id: "zhipu",
    name: "智谱 GLM",
    region: "国内",
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    protocol: "openai",
    model: ""
  },
  {
    id: "moonshot",
    name: "月之暗面 Kimi",
    region: "国内",
    baseUrl: "https://api.moonshot.cn/v1",
    protocol: "openai",
    model: ""
  },
  {
    id: "doubao",
    name: "火山方舟 · 豆包",
    region: "国内",
    baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    protocol: "openai",
    model: "",
    description: "使用模型 ID 或部署的 Endpoint ID"
  },
  {
    id: "siliconflow",
    name: "硅基流动",
    region: "国内",
    baseUrl: "https://api.siliconflow.cn/v1",
    protocol: "openai",
    model: ""
  },
  {
    id: "minimax",
    name: "MiniMax",
    region: "国内",
    baseUrl: "https://api.minimax.io/v1",
    protocol: "openai",
    model: ""
  },
  {
    id: "openai",
    name: "OpenAI",
    region: "海外",
    baseUrl: "https://api.openai.com/v1",
    protocol: "openai",
    model: ""
  },
  {
    id: "anthropic",
    name: "Anthropic Claude",
    region: "海外",
    baseUrl: "https://api.anthropic.com/v1",
    protocol: "anthropic",
    model: "",
    description: "原生 Messages 与工具结果适配"
  },
  {
    id: "gemini",
    name: "Google Gemini",
    region: "海外",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
    protocol: "openai",
    model: ""
  },
  {
    id: "custom",
    name: "自定义兼容接口",
    region: "自定义",
    baseUrl: "",
    protocol: "openai",
    model: "",
    description: "HTTPS · OpenAI Chat Completions 兼容"
  }
], Ot = (e) => ca.find((a) => a.id === e);
function dr(e = "") {
  const a = "(?:English|Chinese|Japanese|German|French|Spanish|Korean|Italian|Portuguese|Russian|Arabic|Hindi|中文|汉语|英文|英语|日文|日语|德文|德语|法文|法语|西班牙语|韩文|韩语|俄语|阿拉伯语)", c = new RegExp(
    "(?:reply|respond|answer|write|translate)[^\\n.!?。！？]{0,60}\\b(?:in|into|to)\\s+" + a + "\\b|(?:用|使用|改用|翻译成|翻译为)\\s*" + a + "(?:回复|回答|解释|输出|撰写|翻译)?",
    "i"
  ), s = e.match(c)?.[0] || "";
  return s && !/Chinese|中文|汉语/i.test(s) ? "follow-user" : "zh-CN";
}
async function cr(e, a, { signal: c, maxBytes: s = 2 * 1024 * 1024 } = {}) {
  if (!e) throw Object.assign(Error("流式响应为空"), { code: "STREAM_INCOMPLETE" });
  const u = e.getReader(), m = new TextDecoder();
  let p = "", w = 0, k = !1;
  const o = async (y) => {
    const W = y.split(/\r\n|\n|\r/), M = W.filter((P) => P.startsWith("data:")).map((P) => P.slice(5).replace(/^ /, "")).join(`
`);
    if (!M) return;
    const K = W.find((P) => P.startsWith("event:"))?.slice(6).trim() || "message";
    if (await a({ event: K, data: M }) === !1) return !1;
  }, l = async () => {
    let y;
    for (; y = /\r\n\r\n|\n\n|\r\r/.exec(p); ) {
      const W = p.slice(0, y.index);
      if (p = p.slice(y.index + y[0].length), await o(W) === !1) return !1;
    }
    return !0;
  }, n = () => u.cancel().catch(() => {
  });
  c?.addEventListener("abort", n, { once: !0 });
  try {
    for (; ; ) {
      if (c?.aborted) throw new DOMException("Aborted", "AbortError");
      const { value: y, done: W } = await u.read();
      if (c?.aborted) throw new DOMException("Aborted", "AbortError");
      if (W) {
        if (p += m.decode(), await l() === !1) {
          k = !0;
          break;
        }
        p.trim() && await o(p), k = !0;
        break;
      }
      if (w += y.byteLength, w > s)
        throw Object.assign(Error("模型响应过大，请减少单次输出"), {
          code: "PROVIDER_RESPONSE_TOO_LARGE",
          status: 502
        });
      if (p += m.decode(y, { stream: !0 }), await l() === !1) {
        k = !0, await u.cancel();
        break;
      }
    }
  } finally {
    c?.removeEventListener("abort", n), k || await u.cancel().catch(() => {
    }), u.releaseLock();
  }
}
async function ur(e, { onDelta: a = () => {
}, onReset: c = () => {
}, signal: s } = {}) {
  let u, m = !1;
  if (await cr(
    e.body,
    ({ event: p, data: w }) => {
      let k;
      try {
        k = JSON.parse(w);
      } catch {
        throw Object.assign(Error("流式回复格式无效"), { code: "STREAM_INVALID" });
      }
      if (p === "delta" && a(k.text || ""), p === "reset" && c(), p === "error")
        throw Object.assign(Error(k.error || "模型连接中断"), {
          code: k.code || "STREAM_ERROR",
          status: k.status || 502
        });
      if (p === "done")
        return u = k, m = !0, !1;
    },
    { signal: s }
  ), !m || !u?.message)
    throw Object.assign(Error("回复连接中断，已完成的草稿已保留，可继续完成"), {
      code: "STREAM_INCOMPLETE",
      status: 502
    });
  return u;
}
const E = (e, a = 160) => ({ type: "string", description: e, maxLength: a }), v = (e, a) => ({ type: "number", minimum: e, maximum: a }), T = (e) => ({ type: "string", enum: e }), A = (e, a = []) => ({
  type: "object",
  properties: e,
  required: a,
  additionalProperties: !1
}), ee = (e, a = 80) => ({ type: "array", items: e, maxItems: a }), Ie = { type: "boolean" }, Rt = A({
  background: Ie,
  border: T(["glass", "corners", "sweep", "orbit", "line", "gradient", "solid", "none"]),
  skin: T(["default", "command", "precision", "botanical", "orbital"]),
  texture: T(["none", "grid", "diagonal", "image"]),
  radius: v(0, 80),
  opacity: v(0, 1),
  padding: v(0, 100),
  fontFamily: T(["sans-serif", "PingFang SC", "Microsoft YaHei", "monospace", "serif"]),
  fontSize: {
    ...v(8, 160),
    description: "基础字号(px)，数字与标题按预设比例缩放，不改变组件布局。"
  },
  fontWeight: { type: "number", enum: [300, 400, 500, 600, 700] },
  color: { type: "string", pattern: "^(|#[0-9a-fA-F]{6})$" },
  accent: { type: "string", pattern: "^(|#[0-9a-fA-F]{6})$" },
  gradient: Ie,
  gradientTo: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
  shadow: v(0, 80),
  bgOpacity: v(0, 100),
  glow: v(0, 15)
}), it = A({
  x: v(-15360, 30720),
  y: v(-8640, 17280),
  w: v(20, 30720),
  h: v(20, 17280),
  rotation: v(-360, 360)
}), pr = ["title", "subtitle", "showTitle"], fr = [
  "legend",
  "grid",
  "smooth",
  "seriesName",
  "secondaryName",
  "chartDesign",
  "chartPalette",
  "centerLabel",
  "centerValue"
], ct = [
  "sceneEnvironment",
  "variant",
  "sceneStyle",
  "showHUD",
  "sceneTitle",
  "sceneCode",
  "sceneNote",
  "fov",
  "autoRotate",
  "rotateSpeed",
  "energy",
  "shader",
  "material",
  "ambient",
  "directional",
  "exposure",
  "reflectionIntensity",
  "shadows",
  "adaptiveQuality",
  "terrain",
  "quality",
  "modelScale",
  "modelSpin",
  "modelAnimation",
  "showPOI",
  "camera",
  "target",
  "geoCountry",
  "geoRegion",
  "geoDepth",
  "machineExplode",
  "machineCutaway",
  "machineWireframe",
  "machineRunning"
], mr = {
  number: ["value", "unit", "decimals", "compact", "flip", "prefix", "trend", "useDataValue"],
  text: ["text", "align"],
  clock: [],
  progress: ["value", "unit", "decimals", "useDataValue"],
  table: ["autoScroll", "rows", "interval", "listName", "listValue"],
  ranking: ["autoScroll", "rows", "interval", "listName", "listValue"],
  header: [],
  decoration: ["decoration"],
  image: ["url", "assetId", "objectFit"],
  svg: ["url", "assetId", "objectFit"],
  video: ["url", "assetId", "objectFit"],
  scene: ct,
  globe: [...ct, "surfaceColor"],
  model: ct,
  map: [
    ...ct,
    "lng",
    "lat",
    "zoom",
    "pitch",
    "bearing",
    "buildings",
    "dem",
    "mapEngine",
    "tileLayer",
    "gisOverlays"
  ]
}, hr = {
  sceneEnvironment: A({
    sky: T(Pt.map((e) => e.id)),
    brightness: v(0.2, 2),
    rotation: v(-180, 180),
    blur: v(0, 0.6),
    fog: v(0, 0.015),
    rain: v(0, 1)
  }),
  surfaceColor: {
    type: "string",
    pattern: "^(|#[0-9a-fA-F]{6})$",
    description: "地球主体表面实际材质颜色；用户要求改变地球本体颜色时使用此字段。style.accent 主要控制轮廓、光晕与装饰，不代替主体颜色。空字符串恢复默认。"
  },
  value: v(-1e12, 1e12),
  fontSize: v(8, 160),
  fov: v(20, 70),
  autoRotate: Ie,
  rotateSpeed: v(0.05, 2),
  quality: T(["performance", "balanced", "high"]),
  geoCountry: T(["china", "japan"]),
  geoRegion: E("all 或数据中的省份英文名称，如 Zhejiang Province；中国也支持省份中文简称", 100),
  geoDepth: v(0.3, 5),
  machineExplode: v(0, 1),
  machineCutaway: Ie,
  machineWireframe: Ie,
  machineRunning: Ie,
  mapEngine: T(["mapbox", "leaflet"]),
  tileLayer: T(["satellite", "street"]),
  gisOverlays: Ie,
  lat: v(-85, 85),
  lng: v(-180, 180),
  zoom: v(1, 20),
  variant: T(["city", "agriculture", "industry", "park", "regions", "machine"]),
  sceneStyle: T(["default", "command", "precision", "botanical", "orbital"]),
  chartDesign: T(["default", "command", "precision", "botanical", "orbital"]),
  chartPalette: T(["theme", "mono"]),
  material: T(["original", "glass", "white", "metal", "energy"]),
  objectFit: T(["contain", "cover", "fill"]),
  align: T(["left", "center", "right"]),
  decimals: v(0, 4),
  rows: v(1, 12),
  interval: v(1, 20),
  trend: v(-100, 100),
  ambient: v(0, 5),
  directional: v(0, 8),
  exposure: v(0.6, 1.8),
  reflectionIntensity: v(0, 1.8),
  terrain: v(0, 10),
  camera: { ...ee(v(-500, 500), 3), minItems: 3 },
  target: { ...ee(v(-500, 500), 3), minItems: 3 },
  url: E("素材 URL，优先使用已登记的 assetId", 2048),
  assetId: E("当前素材库中的 ID", 100)
};
function Xt(e) {
  const a = at.find((u) => u.type === e);
  if (!a) throw Error("未知组件：" + e);
  const c = oa(e), s = e === "header" ? [] : [...pr, ...sa.includes(e) ? fr : mr[e] || []];
  return {
    type: e,
    name: a.name,
    description: a.description,
    props: A(
      Object.fromEntries(
        s.map((u) => [
          u,
          hr[u] || (typeof c.props[u] == "boolean" ? Ie : typeof c.props[u] == "number" ? v(-1e4, 1e4) : E(u, u === "text" ? 1e3 : 160))
        ])
      )
    ),
    style: Rt,
    layout: it,
    ...e === "header" ? {
      tool: "configure_header",
      patch: ua,
      note: "Header 标题使用 patch.title；不可通过 update_widgets.props 修改。"
    } : {}
  };
}
const vr = A({
  name: E("图层名称", 60),
  layout: it,
  style: Rt,
  props: {
    type: "object",
    description: "先查询组件 schema，只允许该组件支持的字段；Header 请使用 configure_header",
    maxProperties: 35
  }
}), gr = A({ x: v(0, 1600), y: v(0, 600) }, ["x", "y"]), ua = A({
  title: E("主标题"),
  subtitle: E("副标题"),
  fontSize: v(16, 80),
  fontFamily: T(["sans-serif", "PingFang SC", "Microsoft YaHei", "monospace", "serif"]),
  fontWeight: { type: "number", enum: [300, 400, 500, 600, 700] },
  letterSpacing: v(0, 24),
  titleX: v(0, 1600),
  titleY: v(0, 600),
  titleColor: E("六位 HEX 颜色", 7),
  accent: E("副标题颜色", 7),
  titleGradient: Ie,
  titleGradientTo: E("渐变终点", 7),
  textGlow: v(0, 20),
  subtitleSize: v(6, 24),
  subtitleSpacing: v(0, 12),
  subtitleOffset: v(12, 100),
  subtitleOpacity: v(0, 1),
  bgColor: E("底色", 7),
  bgOpacity: v(0, 1),
  fit: T(["stretch", "contain", "cover"])
}), pa = { type: ["string", "number", "boolean", "null"] }, yr = { type: "object", maxProperties: 30, additionalProperties: pa }, Qt = {
  ...A({
    preset: T(nt.map((e) => e.id)),
    color: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
    metalness: v(0, 1),
    roughness: v(0, 1),
    opacity: v(0.05, 1),
    emissive: v(0, 3),
    texture: T(Mt.map((e) => e.id)),
    textureRepeat: { ...ee(v(0.1, 64), 2), minItems: 2 },
    textureRotation: v(-180, 180)
  }),
  description: "original 恢复模型原材质，不应用颜色等覆盖参数；修改外观请显式选择其他 preset，例如 graphite 金属、glass 玻璃、hologram 全息。切换 preset 会应用新预设默认参数，再叠加本次显式传入的参数；同一 preset 内为增量修改。"
}, F = (e, a, c, s = !1) => ({
  type: "function",
  function: { name: e, description: a, parameters: c },
  mutates: s
}), ot = [
  F(
    "get_project_context",
    "读取草稿概览、真实组件 ID、选中对象与约束；full 包含预设与素材。用户消息已有 currentContext 时无需重复读取，不能猜测 ID。",
    A({ detail: T(["summary", "full"]) })
  ),
  F(
    "get_component_schema",
    "查询某种组件的可编辑 props、style、layout 字段和范围。",
    A({ type: T(at.map((e) => e.type)) }, ["type"])
  ),
  F(
    "get_widget",
    "读取一个组件的可编辑配置、静态数据样例及 Header / 场景对象。",
    A({ id: E("组件 ID", 100) }, ["id"])
  ),
  F(
    "query_widgets",
    "按名称、标题或类型查询组件；可批量读取指定 ID 的样式、字段和配置。代码只返回文件清单，精确源码用 read_code_file。",
    A(
      {
        query: E("名称或标题关键词", 100),
        type: T(at.map((e) => e.type)),
        ids: ee(E("ID", 100), 40),
        offset: v(0, 200),
        limit: v(1, 50)
      },
      []
    )
  ),
  F(
    "get_scene_state",
    "读取已有场景的完整对象、材质、动画、标签、相机与代码文件清单，避免猜测对象参数。",
    A({ id: E("场景组件 ID", 100) }, ["id"])
  ),
  F(
    "inspect_runtime",
    "等待画布准备并读取指定组件的实际渲染、数据状态与字段样例。不会额外请求外部数据或声称截图审美评估。",
    A({ ids: ee(E("ID", 100), 40), waitMs: v(0, 5e3) })
  ),
  F(
    "get_design_changes",
    "核对本轮实际新增、修改、删除、保留数量及修改字段。交付前检查是否符合用户要求。",
    A({})
  ),
  F(
    "plan_design",
    "读取上下文后，依据用户意图自动判断新建还是优化及编辑范围。任何修改前必须调用；用户不需要手动选模式。局部修改用 targetIds 限定组件；删除原有组件用 removeIds 声明。checks 记录可验证的标题、属性或组件数量。",
    A(
      {
        mode: T(["create", "refine"]),
        scope: T(["all", "selection"]),
        title: E("本轮设计目标", 80),
        industry: T([
          "city",
          "agriculture",
          "industry",
          "campus",
          "regions",
          "gis",
          "machine",
          "general"
        ]),
        style: E("视觉语言", 200),
        objectives: ee(E("可检查的具体目标", 120), 8),
        targetIds: ee(E("仅允许编辑的组件 ID；局部修改时提供", 100), 80),
        removeIds: ee(E("本轮明确需要删除的原有组件 ID", 100), 40),
        checks: ee(
          A(
            {
              kind: T(["count", "exists", "title", "prop"]),
              id: E("组件 ID，count 无需填写", 100),
              key: E("props 字段，prop 时填写", 80),
              value: {
                ...pa,
                maxLength: 300,
                description: "count:1–200整数；exists:true或false且必须有id；title:字符串；prop:属性值且必须有id/key。不要填占位null。"
              }
            },
            ["kind", "value"]
          ),
          20
        )
      },
      ["mode", "scope", "title", "industry", "style", "objectives"]
    ),
    !0
  ),
  F(
    "create_dashboard",
    "仅新建模式可用。以不同的行业原生布局创建作品，全部组件仍可编辑。新建后必须继续按需求调整内容、指标、主题、场景。",
    A(
      {
        industry: T([
          "city",
          "agriculture",
          "industry",
          "campus",
          "regions",
          "gis",
          "machine",
          "global",
          "blank"
        ]),
        name: E("作品名称", 80),
        width: v(640, 7680),
        height: v(480, 4320),
        theme: T(["midnight", "glacier", "violet", "amber", "jade", "paper"])
      },
      ["industry", "name"]
    ),
    !0
  ),
  F(
    "configure_canvas",
    "修改草稿主题、名称、背景与电影滤镜。切换主题会保留组件自行设置的颜色。",
    A({
      name: E("名称", 80),
      theme: T(["midnight", "glacier", "violet", "amber", "jade", "paper"]),
      background: A({
        type: T(["mesh", "stars", "bokeh", "grid", "lines", "plain"]),
        color: E("HEX 背景颜色", 7),
        opacity: v(0, 1),
        density: v(10, 100),
        speed: v(0, 2)
      }),
      filters: A({
        glow: v(0, 5),
        vignette: v(0, 0.8),
        brightness: v(0.5, 1.5),
        contrast: v(0.5, 1.5),
        saturation: v(0, 1.5),
        hue: v(-180, 180)
      })
    }),
    !0
  ),
  F(
    "add_widget",
    "添加原生组件。返回 ID 后使用 update_widgets / set_static_data 配置，不能添加任意代码。",
    A({ type: T(at.map((e) => e.type)), name: E("名称", 60), layout: it }, [
      "type",
      "layout"
    ]),
    !0
  ),
  F(
    "update_widgets",
    "原子批量修改组件；任何一个失败则整批回滚。props 字段按组件 schema 校验；不会修改锁定对象。",
    A(
      {
        updates: ee(
          A({ id: E("真实组件 ID", 100), changes: vr }, ["id", "changes"]),
          40
        )
      },
      ["updates"]
    ),
    !0
  ),
  F(
    "arrange_widgets",
    "批量配置位置尺寸、自动对齐或等距。保留全部数据与业务配置。",
    A(
      {
        items: ee(A({ id: E("ID", 100), layout: it }, ["id", "layout"]), 60),
        align: T(["left", "center", "right", "top", "middle", "bottom", "none"]),
        distribute: T(["x", "y", "none"])
      },
      ["items"]
    ),
    !0
  ),
  F(
    "duplicate_widgets",
    "复制组件并保留数据、样式、代码与交互，重新生成 ID；原有组件保持不变。",
    A(
      {
        ids: { ...ee(E("ID", 100), 20), minItems: 1 },
        offsetX: v(-1e3, 1e3),
        offsetY: v(-1e3, 1e3)
      },
      ["ids"]
    ),
    !0
  ),
  F(
    "remove_widgets",
    "删除指定未锁定组件，至少保留一个组件。删除原有组件前必须在 plan_design.removeIds 中声明；选中或 targetIds 范围外不得删除。",
    A({ ids: ee(E("ID", 100), 40) }, ["ids"]),
    !0
  ),
  F(
    "set_static_data",
    "为图表、指标和列表设置静态 JSON 数据，明确作为演示数据；配置字段映射。",
    A(
      {
        id: E("ID", 100),
        rows: ee(yr, 500),
        fields: A({ name: E("字段", 60), value: E("字段", 60), secondary: E("字段", 60) })
      },
      ["id", "rows"]
    ),
    !0
  ),
  F(
    "bind_data_source",
    "绑定 HTTP / WebSocket 数据地址和字段。不传递密钥或 Authorization；不会测试或查询外部服务。",
    A(
      {
        id: E("ID", 100),
        kind: T(["http", "websocket"]),
        url: E("公开 HTTPS/WSS URL 或 /api/examples/metrics", 2048),
        path: E("响应数组路径", 120),
        poll: v(5, 86400),
        method: T(["GET", "POST"]),
        maxRows: v(1, 2e3),
        fields: A({ name: E("字段", 60), value: E("字段", 60), secondary: E("字段", 60) })
      },
      ["id", "kind", "url"]
    ),
    !0
  ),
  F(
    "configure_header",
    "在当前 Header 中编辑。可查询 presets 名称；选择预设自动匹配背景与轨迹并保留文字。effect 应用到全部光轨；lines 精调现有光轨，保持原 id 和轮廓。",
    A(
      {
        id: E("Header 组件 ID", 100),
        presetId: E("背景预设 ID", 60),
        patch: ua,
        backgroundOpacity: v(0, 1),
        effect: E("效果 ID", 30),
        duration: v(1, 20),
        lines: ee(
          A(
            {
              id: E("光轨 ID", 80),
              color: E("HEX", 7),
              width: v(0.3, 8),
              glow: v(0, 20),
              opacity: v(0.1, 1),
              mirror: Ie,
              visible: Ie,
              effect: E("效果", 30),
              points: { ...ee(gr, 200), minItems: 2 }
            },
            ["id"]
          ),
          80
        )
      },
      ["id"]
    ),
    !0
  ),
  F(
    "add_scene_objects",
    "在已有 3D 场景中添加建筑、设备、GLB 或交互标签，保留原场景。GLB 使用已登记 assetId 或内置 modelPreset；标签信息与弹出层一起配置。",
    A(
      {
        id: E("场景组件 ID", 100),
        objects: ee(
          {
            type: "object",
            properties: { material: Qt },
            description: `kind:preset|model|label; preset:${Nt.map((e) => e.id).join("|")}; modelPreset:${mt.map((e) => e.id).join("|")}; position:[x,y,z]; material:{preset,color,metalness,roughness,opacity,emissive,texture,textureRepeat:[u,v],textureRotation}; label:{title,description,status,rows:[{label,value,unit}]}. ground 为可配置纹理的地面，mountains 为远山。`
          },
          20
        )
      },
      ["id", "objects"]
    ),
    !0
  ),
  F(
    "update_scene_objects",
    "修改已有场景中的特定模型或标签。保留未提及的材质、标签和基础场景。",
    A(
      {
        id: E("场景 ID", 100),
        updates: ee(
          A(
            {
              objectId: E("场景对象 ID", 100),
              changes: { type: "object", properties: { material: Qt } }
            },
            ["objectId", "changes"]
          ),
          32
        )
      },
      ["id", "updates"]
    ),
    !0
  ),
  F(
    "remove_scene_objects",
    "从已有场景中移除指定未锁定模型或标签，保留其他对象和基础场景；只用于用户明确要求移除的内容。",
    A(
      { id: E("场景组件 ID", 100), objectIds: { ...ee(E("对象 ID", 100), 32), minItems: 1 } },
      ["id", "objectIds"]
    ),
    !0
  ),
  F(
    "configure_events",
    "配置图表、列表与 POI 的点击/悬浮联动。目标必须是草稿中的真实组件。",
    A(
      {
        id: E("ID", 100),
        events: ee(
          A(
            {
              on: T(["click", "hover"]),
              action: T(["filter", "refresh", "toggle", "drill"]),
              target: E("目标 ID 或 *", 100),
              key: E("字段", 60),
              value: E("值或 $name / $value", 160)
            },
            ["on", "action", "target"]
          ),
          20
        )
      },
      ["id", "events"]
    ),
    !0
  ),
  F(
    "get_code_api",
    "读取前端代码工作区、运行入口、Three.js 能力、参数、交互与资源预算。编写代码前先读取，不得臆造 API。",
    A({ target: T(["scene", "frontend"]) }, ["target"])
  ),
  F(
    "list_code_files",
    "列出组件代码文件、行数、版本和可恢复检查点；支持自定义前端组件与现有 3D 场景。",
    A({ id: E("组件 ID", 100) }, ["id"])
  ),
  F(
    "read_code_file",
    "按行读取代码文件以便精确修改，默认返回前 180 行。",
    A(
      {
        id: E("组件 ID", 100),
        path: E("工作区相对文件路径", 160),
        startLine: v(1, 1e4),
        endLine: v(1, 1e4)
      },
      ["id", "path"]
    )
  ),
  F(
    "write_code_files",
    "在组件独立工作区原子写入多个前端代码文件：JS / GLSL / JSON / HTML / CSS。代码自行实现用户需求；不要替换为素材预设。写入后必须 run_code 实际编译运行。",
    A(
      {
        id: E("组件 ID", 100),
        files: ee(
          A({ path: E("相对路径", 160), content: E("完整源代码", 6e4) }, [
            "path",
            "content"
          ]),
          20
        ),
        entry: E("JS 入口路径，默认 main.js", 160),
        mode: T(["overlay", "replace"]),
        parameters: { type: "object", maxProperties: 60 }
      },
      ["id", "files"]
    ),
    !0
  ),
  F(
    "edit_code_file",
    "精确替换一个文件中唯一匹配的文本。保留其他代码；不匹配时先重新 read_code_file。修改后 run_code。",
    A(
      {
        id: E("组件 ID", 100),
        path: E("相对路径", 160),
        oldText: E("唯一旧文本", 6e4),
        newText: E("替换文本", 6e4),
        expectedHash: E("可选的工作区版本约束", 30)
      },
      ["id", "path", "oldText", "newText"]
    ),
    !0
  ),
  F(
    "delete_code_file",
    "从组件代码工作区删除文件；有检查点可回滚。之后必须重新 run_code 验证引用。",
    A({ id: E("组件 ID", 100), path: E("相对路径", 160) }, ["id", "path"]),
    !0
  ),
  F(
    "run_code",
    "编译和运行当前文件，接回实际画布；返回 JS/GLSL 诊断、运行状态与性能。失败保留上次成功画面，依据具体错误 edit_code_file 后重试。",
    A({ id: E("组件 ID", 100) }, ["id"]),
    !0
  ),
  F(
    "restore_code_checkpoint",
    "恢复一个文件检查点，保留其他组件；恢复后 run_code 验证。",
    A({ id: E("组件 ID", 100), checkpointId: E("检查点 ID", 100) }, ["id", "checkpointId"]),
    !0
  ),
  F(
    "evaluate_design",
    "渲染当前草稿，读取实际 DOM/3D 性能反馈，检查边界、遮挡、数据、素材、交互与资源预算。必须在完成前调用，依据反馈修正。检查结果是结构/运行证据，不代表视觉审美已经验证。",
    A({})
  ),
  F(
    "repair_layout",
    "对未锁定且在编辑范围内的组件执行确定性修复：纠正越界与错误交互引用；其他问题仍需按评估报告修改。",
    A({}),
    !0
  )
];
ot.map(({ type: e, function: a }) => ({ type: e, function: a }));
function rt(e, a, c = "参数") {
  if (a.enum && !a.enum.includes(e)) throw Error(c + " 不在允许选项中");
  const s = Array.isArray(a.type) ? a.type : [a.type], u = e === null ? "null" : Array.isArray(e) ? "array" : typeof e;
  if (a.type && !s.includes(u)) throw Error(c + " 类型应为 " + s.join("/"));
  if (u === "string") {
    if (a.maxLength && e.length > a.maxLength) throw Error(c + " 文本过长");
    if (a.pattern && !new RegExp(a.pattern).test(e))
      throw Error(c + " 格式不正确");
  }
  if (u === "number" && (!Number.isFinite(e) || e < (a.minimum ?? -1 / 0) || e > (a.maximum ?? 1 / 0)))
    throw Error(c + " 数值超出范围");
  if (u === "array") {
    if (e.length > (a.maxItems ?? 1e3) || e.length < (a.minItems ?? 0))
      throw Error(c + " 数组长度超限");
    a.items && e.forEach((m, p) => rt(m, a.items, c + "[" + p + "]"));
  }
  if (u === "object") {
    if (!e || Object.keys(e).length > (a.maxProperties ?? 100))
      throw Error(c + " 对象字段过多");
    for (const m of a.required || []) if (!(m in e)) throw Error(c + " 缺少 " + m);
    for (const [m, p] of Object.entries(e)) {
      if (["__proto__", "constructor", "prototype"].includes(m)) throw Error("不支持的字段");
      if (a.properties?.[m]) rt(p, a.properties[m], c + "." + m);
      else {
        if (a.additionalProperties === !1) throw Error(c + " 不支持字段 " + m);
        typeof a.additionalProperties == "object" && rt(p, a.additionalProperties, c + "." + m);
      }
    }
  }
}
const jt = new Set(
  ot.filter((e) => !e.mutates).map((e) => e.function.name)
), At = (e, a) => e === a || JSON.stringify(e) === JSON.stringify(a), Ct = (e) => ({ id: e.id, type: e.type, name: e.name }), br = {
  layout: ["x", "y", "w", "h", "rotation", "visible", "group"],
  content: ["name", "props"],
  style: ["style"],
  data: ["data"],
  interactions: ["events"]
}, Zt = (e, a) => {
  if (e !== "props" || !a?.codeWorkspace) return a;
  const { activation: c, checkpoints: s, ...u } = a.codeWorkspace;
  return { ...a, codeWorkspace: u };
};
function tt(e, a) {
  const c = e.id !== a.id, s = new Map((c ? [] : e.nodes).map((o) => [o.id, o])), u = new Map(a.nodes.map((o) => [o.id, o])), m = [], p = [], w = [];
  for (const o of a.nodes) {
    const l = s.get(o.id);
    if (!l) {
      m.push(Ct(o));
      continue;
    }
    if (l === o) continue;
    const n = Object.entries(br).filter(([, y]) => y.some((W) => !At(Zt(W, l[W]), Zt(W, o[W])))).map(([y]) => y);
    n.length && p.push({ ...Ct(o), fields: n });
  }
  if (!c) for (const o of e.nodes) u.has(o.id) || w.push(Ct(o));
  const k = [
    "name",
    "width",
    "height",
    "theme",
    "fit",
    "background",
    "filters",
    "variables",
    "dataSources",
    "assets"
  ].filter((o) => !At(e[o], a[o]));
  return {
    changed: e.id !== a.id || !!(m.length + p.length + w.length + k.length),
    createdProject: c,
    added: m,
    updated: p,
    removed: w,
    settings: k,
    retained: a.nodes.length - m.length - p.length,
    counts: {
      added: m.length,
      updated: p.length,
      removed: w.length,
      total: a.nodes.length
    }
  };
}
function wr(e = []) {
  for (const a of e) {
    if (a.kind === "count" && (!Number.isInteger(a.value) || a.value < 1 || a.value > 200))
      throw Error("count 验收值必须是 1–200 的整数；新建前未知最终数量时请省略此检查");
    if (a.kind === "exists" && (!a.id || typeof a.value != "boolean"))
      throw Error("exists 验收必须提供真实组件 id，value 必须是 true 或 false，不能是 null");
    if (a.kind === "title" && typeof a.value != "string")
      throw Error("title 验收值必须是标题字符串");
    if (a.kind === "prop" && (!a.id || !a.key))
      throw Error("prop 验收必须提供真实组件 id 和属性 key");
  }
}
function kr(e, a = []) {
  const c = [], s = e.nodes.filter((u) => u.type === "header");
  for (const u of a) {
    const m = u.id ? e.nodes.find((w) => w.id === u.id) : u.kind === "title" && s.length === 1 ? s[0] : void 0;
    let p;
    u.kind === "count" ? p = e.nodes.length : u.kind === "exists" ? p = !!m : u.kind === "title" ? p = m?.type === "header" ? Ne(m).title : m?.props.title : u.kind === "prop" && (p = m?.type === "header" && ["title", "text"].includes(u.key) ? Ne(m).title : m?.props[u.key]), At(p, u.value) || c.push({
      code: "acceptance",
      ...u.id ? { nodeId: u.id } : {},
      message: (m?.name || u.id || "画布") + " 未满足验收条件 " + u.kind + (u.key ? "." + u.key : "") + "：期望 " + JSON.stringify(u.value) + "，实际 " + JSON.stringify(p)
    });
  }
  return c;
}
const he = (e) => JSON.parse(JSON.stringify(e)), Ir = (e, a, c) => typeof e == "number" && Number.isFinite(e) && e >= a && e <= c;
function ea(e, a = !1) {
  if (e === "/api/examples/metrics" && !a || e === "/api/examples/ws" && a) return !0;
  try {
    const c = new URL(e);
    return (a ? c.protocol === "wss:" : c.protocol === "https:") && !c.username && !c.password && !/^(localhost|127\.|0\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[|.*\.(local|internal)$)/i.test(
      c.hostname
    );
  } catch {
    return !1;
  }
}
function _e(e, a = 0, c = 1800) {
  if (a > 12) return "[省略深层内容]";
  if (typeof e == "string")
    return /^data:|^blob:/i.test(e) ? "[本机素材，由 assetId 引用]" : e.length > c ? e.slice(0, c) + `
[内容已截断，可按行继续读取]` : e;
  if (Array.isArray(e))
    return e.slice(0, 200).map((s) => _e(s, a + 1, c));
  if (e && typeof e == "object") {
    const s = {};
    for (const [u, m] of Object.entries(e))
      /^(headers|mapToken|password|token|apiKey|encryptedKey|authorization|cookie|access|blob|access_token|refresh_token|client_secret|connectionString|credentials)$/i.test(
        u
      ) || (s[u] = _e(m, a + 1, c));
    return s;
  }
  return e;
}
function Tt(e) {
  return e ? {
    entry: e.entry,
    mode: e.mode,
    parameters: e.parameters,
    activeHash: Ae(e.activeFiles),
    files: e.files.map((a) => ({ path: a.path, lines: a.content.split(`
`).length })),
    checkpoints: e.checkpoints?.map((a) => ({ id: a.id, label: a.label }))
  } : null;
}
function ta(e) {
  return _e({
    ...e,
    props: {
      ...e.props,
      ...e.type === "header" ? { title: Ne(e).title, text: Ne(e).title } : {},
      codeWorkspace: Tt(e.props.codeWorkspace)
    },
    data: { ...e.data, rows: e.data.rows.slice(0, 8) }
  });
}
function ft(e, {
  selectedIds: a = [],
  mode: c = "refine",
  scope: s = "all",
  brief: u = null,
  detail: m = "full",
  version: p = 0
} = {}) {
  const w = m === "summary" && e.nodes.length > 80, k = m === "full" ? e.nodes.slice(0, 50) : e.nodes, o = {
    componentCount: e.nodes.length,
    componentDetailsComplete: m !== "full" || e.nodes.length <= 50,
    project: {
      id: e.id,
      name: e.name,
      theme: e.theme,
      width: e.width,
      height: e.height,
      template: e.templateId
    },
    dataSources: (e.dataSources || []).map(({ id: l, name: n, kind: y }) => ({ id: l, name: n, kind: y })),
    version: p,
    mode: c,
    scope: s,
    selectedIds: a,
    brief: u,
    limits: {
      widgets: 200,
      sceneObjectsPerScene: 64,
      agentSceneObjectsPerScene: 32,
      maxRepairRounds: 2
    },
    components: k.map((l) => ({
      id: l.id,
      type: l.type,
      name: String(l.name || "组件").slice(0, 60),
      locked: l.locked,
      visible: l.visible,
      ...w ? {} : {
        layout: { x: l.x, y: l.y, w: l.w, h: l.h },
        fields: Object.fromEntries(
          ["name", "value", "secondary"].map((n) => [
            n,
            String(l.data.fields[n] || "").slice(0, 60)
          ])
        ),
        source: l.data.kind,
        sourceId: l.data.sourceId
      },
      title: String(l.type === "header" ? Ne(l).title : l.props.title || "").slice(
        0,
        160
      ),
      ...m === "full" ? {
        rows: l.data.rows.slice(0, 3),
        sceneObjects: l.props.sceneObjects?.map((n) => ({
          id: n.id,
          name: n.name,
          kind: n.kind,
          locked: n.locked
        })),
        codeWorkspace: Tt(l.props.codeWorkspace)
      } : {},
      ...l.type === "header" ? { headerPreset: Ne(l).presetId } : {}
    })),
    capabilities: {
      query: "query_widgets",
      scene: "get_scene_state",
      runtime: "inspect_runtime",
      changes: "get_design_changes",
      code: "get_code_api",
      more: "get_project_context(detail=full) 提供完整预设与素材列表"
    }
  };
  return _e(m === "summary" ? o : {
    ...o,
    assets: e.assets.map((l) => ({ id: l.id, name: l.name, type: l.type })),
    catalog: at.map((l) => ({ type: l.type, name: l.name, category: l.category })),
    themes: da.map((l) => ({ id: l.id, name: l.name })),
    headerPresets: la.map((l) => ({ id: l.id, name: l.name, style: l.tag })),
    lineEffects: ut.map((l) => ({ id: l.id, name: l.name })),
    scenePresets: Nt,
    modelPresets: mt,
    codeCapabilities: {
      targets: ["custom", "scene", "model", "globe"],
      note: "多文件 JS/HTML/CSS/SVG/Canvas 与 Three.js/GLSL，不限制业务模型或动效种类。"
    },
    materials: nt.map((l) => ({ id: l.id, name: l.name })),
    skyPresets: Pt,
    surfaceTextures: Mt
  });
}
function _r(e, a) {
  return Math.max(0, Math.min(e.x + e.w, a.x + a.w) - Math.max(e.x, a.x)) * Math.max(0, Math.min(e.y + e.h, a.y + a.h) - Math.max(e.y, a.y));
}
function pt(e, a = {}, c = []) {
  const s = [], u = [], m = new Set(e.nodes.map((o) => o.id)), p = (o, l, n, y) => o.push({ code: l, message: n, ...y ? { nodeId: y } : {} });
  e.nodes.length || p(s, "empty", "画布中还没有组件");
  for (const o of e.nodes) {
    ([o.x, o.y, o.w, o.h].some((n) => !Number.isFinite(n)) || o.w < 20 || o.h < 20) && p(s, "geometry", "组件几何参数无效", o.id), o.visible && (o.x < 0 || o.y < 0 || o.x + o.w > e.width + 0.5 || o.y + o.h > e.height + 0.5) && p(s, "bounds", o.name + " 超出画布", o.id), o.props.assetId && !e.assets.some((n) => n.id === o.props.assetId) && p(s, "asset", "组件素材引用不存在", o.id);
    for (const n of o.events || [])
      n.target !== "*" && !m.has(n.target) && p(s, "event", "联动目标不存在", o.id);
    sa.includes(o.type) && o.data.kind === "static" && (o.data.rows.length ? !["heatmap", "sankey", "treemap"].includes(o.type) && !o.data.rows.some((n) => Number.isFinite(Number(n[o.data.fields.value]))) && p(s, "field", "数值字段没有匹配数据", o.id) : p(u, "data", "图表没有数据", o.id)), o.type === "custom" && !o.props.codeWorkspace?.activeFiles?.length && p(s, "code-empty", o.name + " 尚无实际运行通过的前端代码", o.id), o.props.codeWorkspace?.files?.length && Da(o.props.codeWorkspace) && p(s, "code-unrun", o.name + " 的代码修改尚未实际运行通过", o.id);
    const l = o.props.sceneObjects || [];
    l.length > 32 && p(u, "scene-budget", "场景超过智能创作建议的 32 个附加对象", o.id), l.filter((n) => n.material?.opacity < 1).length > 12 && p(u, "transparency", "透明对象较多，建议减少透明材质", o.id);
    for (const n of l)
      n.assetId && !e.assets.some((y) => y.id === n.assetId) && p(s, "asset", "3D 对象引用的素材不存在", o.id);
    if (o.type === "number") {
      const n = o.props.title?.match(/[（(]([^）)]+)[）)]$/)?.[1];
      n && n !== o.props.unit && p(
        u,
        "unit-mismatch",
        o.name + " 标题中的单位 " + n + " 与指标单位 " + o.props.unit + " 不一致，请同时校对数值和单位",
        o.id
      );
    }
    if (o.type === "header") {
      const n = Ne(o);
      n.lines.length > 12 && p(u, "header-budget", "光轨数量较多，建议控制在 12 条内", o.id), n.titleY + n.subtitleOffset + n.subtitleSize > n.height && p(u, "title", "Header 副标题可能超出设计高度", o.id);
    }
  }
  const w = e.nodes.filter(
    (o) => o.visible && !["header", "text", "clock", "decoration"].includes(o.type)
  );
  for (let o = 0; o < w.length; o++)
    for (let l = o + 1; l < w.length; l++) {
      const n = w[o], y = w[l];
      _r(n, y) / Math.min(n.w * n.h, y.w * y.h) > 0.12 && p(u, "overlap", n.name + " 与 " + y.name + " 存在明显重叠", n.id);
    }
  for (const o of a.issues || [])
    p(
      o.severity === "error" ? s : u,
      o.code || "runtime",
      o.message,
      o.nodeId
    );
  return e.nodes.length > 80 && p(u, "widget-budget", "组件较多，建议减少重复展示"), s.push(...kr(e, c)), {
    score: Math.max(0, 100 - s.length * 18 - u.length * 4),
    passed: s.length === 0,
    errors: s.slice(0, 40),
    warnings: u.slice(0, 40),
    metrics: {
      widgets: e.nodes.length,
      spatial: e.nodes.filter((o) => ["scene", "model", "globe", "map"].includes(o.type)).length,
      objects: e.nodes.reduce((o, l) => o + (l.props.sceneObjects?.length || 0), 0),
      ...a.metrics
    },
    evidence: "配置规则与实际渲染反馈；未执行图片审美评分",
    checkedAt: Date.now()
  };
}
const Er = [
  "kind",
  "preset",
  "modelPreset",
  "name",
  "assetId",
  "position",
  "rotation",
  "scale",
  "fitSize",
  "visible",
  "material",
  "animation",
  "label"
];
function aa(e, a, c) {
  if (!e || Array.isArray(e) || typeof e != "object") throw Error("场景对象格式不正确");
  for (const s of Object.keys(e))
    if (!Er.includes(s)) throw Error("场景对象不支持字段 " + s);
  if (e.kind && !["preset", "model", "label"].includes(e.kind)) throw Error("场景对象 kind 不支持");
  if (e.preset && !Nt.some((s) => s.id === e.preset)) throw Error("场景预设不存在");
  if (e.modelPreset && !mt.some((s) => s.id === e.modelPreset))
    throw Error("内置 GLB 不存在");
  if (e.assetId && !a.assets.some((s) => s.id === e.assetId && s.type === "model"))
    throw Error("请选择素材库中已有的 3D 模型");
  for (const s of ["position", "rotation", "scale"])
    if (e[s] && (!Array.isArray(e[s]) || e[s].length !== 3 || !e[s].every(
      (u) => Ir(
        u,
        s === "scale" ? 0.02 : s === "rotation" ? -360 : -200,
        s === "scale" ? 40 : s === "rotation" ? 360 : 200
      )
    )))
      throw Error("场景 " + s + " 数值无效");
  if (e.material) {
    for (const s of Object.keys(e.material))
      if (![
        "preset",
        "color",
        "metalness",
        "roughness",
        "opacity",
        "emissive",
        "texture",
        "textureRepeat",
        "textureRotation"
      ].includes(s))
        throw Error("材质字段不受支持");
    if (e.material.preset && !nt.some((s) => s.id === e.material.preset))
      throw Error("材质预设不存在");
    if ((e.material.preset || c?.preset || "original") === "original" && Object.keys(e.material).some((s) => s !== "preset"))
      throw Error(
        "original 模式保留原材质，颜色、透明度等参数不会生效。请显式选择 graphite、glass、hologram 等覆盖材质 preset 后修改。"
      );
  }
  if (e.label) {
    for (const s of Object.keys(e.label))
      if (!["enabled", "title", "description", "status", "color", "offset", "style", "rows"].includes(
        s
      ))
        throw Error("标签字段不受支持");
    if (e.label.rows && (!Array.isArray(e.label.rows) || e.label.rows.length > 8))
      throw Error("标签最多支持 8 行指标");
  }
}
function Sr(e, {
  mode: a = "refine",
  scope: c = "all",
  selectedIds: s = [],
  inspect: u = async () => ({}),
  onChange: m = async () => {
  },
  contextProvided: p = !1
} = {}) {
  const w = a, k = c, o = he(e), l = new Set(o.nodes.map((x) => x.id));
  let n = o, y = null, W = !1, M = null, K = 0, P = 0, R = !1, J = p, Y = null;
  const Q = new Set(s);
  let pe = 0;
  function Z(x, t) {
    const U = new Set(
      x === "repair_layout" ? n.nodes.filter(
        (D) => !D.locked && (c !== "selection" || Q.has(D.id)) && (!Y || Y.has(D.id))
      ).map((D) => D.id) : t.id ? [t.id] : x === "remove_widgets" ? n.nodes.filter((D) => D.events.some((te) => t.ids.includes(te.target))).map((D) => D.id) : t.updates?.map((D) => D.id) || t.items?.map((D) => D.id) || []
    );
    return {
      ...n,
      nodes: n.nodes.map((D) => U.has(D.id) ? he(D) : D),
      ...x === "configure_canvas" ? { background: he(n.background), filters: he(n.filters) } : {}
    };
  }
  function S(x) {
    if (n.nodes.length > 200 || new Set(n.nodes.map((j) => j.id)).size !== n.nodes.length)
      throw Error("组件数量或 ID 无效");
    const t = new Map(x.nodes.map((j) => [j.id, j])), U = n.nodes.filter((j) => t.get(j.id) !== j), D = Ja({ ...n, nodes: U });
    if (D.nodes.length !== U.length) throw Error("项目校验失败");
    const te = new Map(D.nodes.map((j) => [j.id, j]));
    for (const j of Object.keys(D))
      j !== "nodes" && JSON.stringify(D[j]) === JSON.stringify(x[j]) && (D[j] = x[j]);
    if (n = { ...D, nodes: n.nodes.map((j) => te.get(j.id) || j) }, JSON.stringify(n).length > 8 * 1024 * 1024)
      throw Error("项目配置超过 8 MB，请精简源码或使用素材库");
  }
  function G(x) {
    const t = n.nodes.find((U) => U.id === x);
    if (!t) throw Error("组件不存在：" + x);
    if (t.locked) throw Error("组件已锁定：" + t.name);
    if (c === "selection" && !Q.has(x)) throw Error("只能修改选中的组件");
    if (a === "refine" && Y && !Y.has(x))
      throw Error("组件不在本轮计划的 targetIds 内");
    return t;
  }
  function B(x, t = !1) {
    const U = t ? G(x) : n.nodes.find((D) => D.id === x);
    if (!U || !["custom", "scene", "model", "globe"].includes(U.type))
      throw Error("代码可接入自定义前端组件或已有 3D 场景");
    return U;
  }
  function H(x) {
    return $t(x.props.codeWorkspace) || za(x.type === "custom" ? "frontend" : "scene");
  }
  function ie() {
    if (a === "refine" && Y) throw Error("当前是局部修改计划，不能更改全局或添加组件");
    if (c === "selection") throw Error("选中范围模式不允许修改全局画布或添加组件");
  }
  function Ee(x, t) {
    const U = Xt(x.type);
    try {
      rt(t, {
        type: "object",
        properties: {
          name: { type: "string", maxLength: 60 },
          layout: it,
          style: Rt,
          props: U.props
        },
        additionalProperties: !1
      });
    } catch (D) {
      throw Error(
        x.name + "（" + x.type + "）：" + D.message + "；props 可编辑字段：" + Object.keys(U.props.properties).join(", ") + "。" + (U.note || "请按 get_component_schema 返回的字段修改。")
      );
    }
    if (t.name !== void 0 && (x.name = t.name), t.layout && Object.assign(x, t.layout), t.style && Object.assign(x.style, t.style), t.props) {
      const D = x.props.codeWorkspace;
      if (x.type === "globe" && Object.hasOwn(t.props, "surfaceColor") && D?.enabled !== !1 && D?.activeFiles?.length && (D.activeMode || D.mode) === "replace")
        throw Error(
          "当前地球由已运行的自定义代码替换，基础 surfaceColor 不控制可见球面。请读取并修改该组件代码中的实际材质或颜色参数，再 run_code / inspect_runtime 验证。"
        );
      if (x.type === "header") throw Error("Header 文字与光轨请使用 configure_header");
      if (["image", "video", "svg"].includes(x.type) && t.props.url && !ea(t.props.url))
        throw Error("素材地址必须是公开 HTTPS URL");
      if (t.props.assetId && !n.assets.some((j) => j.id === t.props.assetId))
        throw Error("素材不存在");
      const te = t.props.sceneEnvironment ? {
        ...Bt(x.props.sceneEnvironment),
        ...t.props.sceneEnvironment
      } : null;
      Object.assign(x.props, t.props), te && (x.props.sceneEnvironment = te);
    }
  }
  async function V(x, t = {}) {
    const U = ot.find((j) => j.function.name === x);
    if (!U) return { ok: !1, error: "工具不存在：" + x };
    let D;
    const te = { version: K, modified: W, created: R, report: M, noops: P };
    try {
      if (rt(t, U.function.parameters), U.mutates && x !== "plan_design" && a === "auto")
        throw Error("请先调用 plan_design，根据用户需求判断新建或优化以及编辑范围，再执行修改");
      if (U.mutates && x !== "plan_design") {
        if (a === "create" && !R && x !== "create_dashboard")
          throw Error("新建模式请先 create_dashboard 创建独立作品");
        D = n, n = Z(x, t);
      }
      let j = {}, be = U.mutates && x !== "plan_design";
      switch (x) {
        case "get_project_context":
          return J = !0, {
            ok: !0,
            ...ft(n, {
              selectedIds: s,
              mode: a,
              scope: c,
              brief: y,
              version: K,
              detail: t.detail || "summary"
            })
          };
        case "get_component_schema":
          return { ok: !0, ...Xt(t.type) };
        case "get_widget": {
          const r = n.nodes.find((i) => i.id === t.id);
          if (!r) throw Error("组件不存在");
          return { ok: !0, node: ta(r) };
        }
        case "query_widgets": {
          let r = n.nodes;
          if (t.ids) {
            for (const g of t.ids)
              if (!r.some((h) => h.id === g)) throw Error("组件不存在：" + g);
            r = r.filter((g) => t.ids.includes(g.id));
          }
          if (t.type && (r = r.filter((g) => g.type === t.type)), t.query) {
            const g = t.query.toLocaleLowerCase();
            r = r.filter(
              (h) => (h.name + " " + (h.type === "header" ? Ne(h).title : h.props.title || "")).toLocaleLowerCase().includes(g)
            );
          }
          const i = t.offset || 0, b = t.limit || 20;
          return {
            ok: !0,
            total: r.length,
            offset: i,
            components: r.slice(i, i + b).map(ta)
          };
        }
        case "get_scene_state": {
          const r = B(t.id);
          if (r.type === "custom") throw Error("请选择已有 3D 场景组件");
          return {
            ok: !0,
            id: r.id,
            variant: r.props.variant,
            camera: r.props.camera,
            target: r.props.target,
            material: r.props.material,
            ...r.type === "globe" ? {
              surfaceColor: r.props.surfaceColor || r.style.accent || "#092b3c",
              accent: r.style.accent || da.find((i) => i.id === n.theme)?.accent,
              colorNote: "地球本体颜色使用 update_widgets.props.surfaceColor；style.accent 控制边界和光晕。修改后 inspect_runtime 的 appearance.surfaceColor 返回实际球面材质颜色。"
            } : {},
            quality: r.props.quality,
            sceneEnvironment: Bt(r.props.sceneEnvironment),
            skyPresets: Pt,
            texturePresets: Mt,
            environmentNote: "使用 update_widgets.props.sceneEnvironment 增量配置天空；添加 ground 预设可获得可编辑地面，材质支持贴图、重复和方向。",
            modelNote: "kind=model 使用 url/assetId 加载 GLB；preset 字段只对 kind=preset 生效，不代表 GLB 被替换为该预设。",
            materialPresets: nt,
            materialNote: "对象材质 preset=original 保留原始外观；修改颜色、透明度或自发光必须切换到其他 preset。场景整体 material 与对象 material.preset 使用不同枚举。",
            objects: _e(r.props.sceneObjects || []),
            codeWorkspace: Tt(r.props.codeWorkspace)
          };
        }
        case "inspect_runtime": {
          for (const r of t.ids || [])
            if (!n.nodes.some((i) => i.id === r)) throw Error("组件不存在：" + r);
          return await m(n, { flush: !0 }), {
            ok: !0,
            ..._e(
              await u(n, { ids: t.ids, waitMs: t.waitMs ?? 1500 })
            ),
            version: K
          };
        }
        case "get_design_changes":
          return { ok: !0, ...tt(o, n), version: K };
        case "plan_design": {
          if (wr(t.checks), !J) throw Error("请先读取 get_project_context，不能猜测当前画布");
          if (W && (t.mode !== a || t.scope !== c))
            throw Error("执行后不能改变本轮操作类型或扩大编辑范围");
          if (w !== "auto" && t.mode !== w)
            throw Error("不能改变调用方限制的操作类型");
          if (k === "selection" && t.scope !== "selection")
            throw Error("不能扩大调用方限制的编辑范围");
          if (t.mode === "create" && t.scope !== "all")
            throw Error("新建独立作品的范围必须为 all");
          if (t.scope === "selection" && !Q.size)
            throw Error("当前没有选中组件，请选择 all 并精准修改目标组件");
          if (t.targetIds?.length) {
            if (t.mode === "create") throw Error("新建计划不使用旧作品的 targetIds");
            for (const r of t.targetIds)
              if (!n.nodes.some((i) => i.id === r)) throw Error("计划组件不存在：" + r);
          }
          if (W && Y && (!t.targetIds?.length || t.targetIds.some((r) => !Y.has(r))))
            throw Error("执行后不能扩大 targetIds");
          for (const r of t.removeIds || [])
            if (!n.nodes.some((i) => i.id === r) || t.targetIds?.length && !t.targetIds.includes(r))
              throw Error("删除目标不在计划范围内：" + r);
          a = t.mode, c = t.scope, Y = t.targetIds?.length ? new Set(t.targetIds) : null, y = he(t), j = { brief: y, mode: a, scope: c };
          break;
        }
        case "create_dashboard": {
          if (ie(), a !== "create") throw Error("当前是优化模式，不能重建作品");
          if (R) throw Error("本轮已经创建作品，不能再次重建并清空已完成内容");
          if (n = Ga(t.industry), n.name = t.name, t.width || t.height) {
            const r = t.width || 1920, i = t.height || 1080, b = r / 1920, g = i / 1080;
            n.nodes.forEach((h) => {
              h.x *= b, h.w *= b, h.y *= g, h.h *= g;
              const O = Math.min(b, g);
              h.style.fontSize = Math.min(160, h.style.fontSize * O), h.style.padding = Math.min(100, h.style.padding * O), h.style.radius = Math.min(80, h.style.radius * O);
            }), n.width = r, n.height = i;
          }
          t.theme && (n.theme = t.theme), j = { project: ft(n, { selectedIds: s, mode: a, scope: c, brief: y }) };
          break;
        }
        case "configure_canvas":
          ie();
          for (const r of ["name", "theme"]) t[r] !== void 0 && (n[r] = t[r]);
          for (const r of ["background", "filters"])
            t[r] && Object.assign(n[r], t[r]);
          j = { theme: n.theme };
          break;
        case "add_widget": {
          if (ie(), n.nodes.length >= 200) throw Error("组件上限为 200");
          const r = oa(t.type, { ...t.layout });
          t.name && (r.name = t.name), n.nodes.push(r), j = { id: r.id, type: r.type };
          break;
        }
        case "update_widgets":
          for (const r of t.updates) Ee(G(r.id), r.changes);
          j = { updated: t.updates.map((r) => r.id) };
          break;
        case "arrange_widgets": {
          const r = t.items.map((i) => G(i.id));
          t.items.forEach((i, b) => Object.assign(r[b], i.layout)), t.align && t.align !== "none" && Ta(r, t.align, n), t.distribute && t.distribute !== "none" && La(r, t.distribute), j = { updated: r.map((i) => i.id) };
          break;
        }
        case "duplicate_widgets": {
          if (ie(), n.nodes.length + t.ids.length > 200) throw Error("组件上限为 200");
          const r = t.ids.map((h) => {
            const O = n.nodes.find((se) => se.id === h);
            if (!O) throw Error("组件不存在：" + h);
            return O;
          }), i = new Map(r.map((h) => [h.id, ze()])), b = /* @__PURE__ */ new Map(), g = r.map((h) => {
            const O = he(h);
            return O.id = i.get(h.id), O.name = (O.name + " 副本").slice(0, 60), O.locked = !1, O.x = Math.max(0, Math.min(n.width - O.w, O.x + (t.offsetX ?? 24))), O.y = Math.max(0, Math.min(n.height - O.h, O.y + (t.offsetY ?? 24))), O.group && (b.has(O.group) || b.set(O.group, ze()), O.group = b.get(O.group)), O.events = O.events.map((se) => ({
              ...se,
              id: ze(),
              target: i.get(se.target) || se.target
            })), O;
          });
          n.nodes.push(...g), j = { added: g.map((h) => ({ id: h.id, name: h.name })) };
          break;
        }
        case "remove_widgets":
          if (t.ids.forEach(G), a === "refine" && t.ids.some((r) => l.has(r) && !y?.removeIds?.includes(r)))
            throw Error("删除原有组件前请在 plan_design.removeIds 中明确声明目标");
          if (n.nodes.length - new Set(t.ids).size < 1) throw Error("请至少保留一个组件");
          const ve = n.nodes.filter(
            (r) => !t.ids.includes(r.id) && r.events.some((i) => t.ids.includes(i.target))
          );
          ve.forEach((r) => G(r.id));
          for (const r of ve) r.events = r.events.filter((i) => !t.ids.includes(i.target));
          n.nodes = n.nodes.filter((r) => !t.ids.includes(r.id)), j = { removed: t.ids, detachedLinks: ve.map((r) => r.id) };
          break;
        case "set_static_data": {
          const r = G(t.id);
          r.data.kind = "static", r.data.sourceId = "", r.data.path = "", r.data.rows = he(t.rows), t.fields && Object.assign(r.data.fields, t.fields), ["number", "progress"].includes(r.type) && (r.props.useDataValue = !0), j = { rows: t.rows.length, source: "演示数据 / 用户提供数据" };
          break;
        }
        case "bind_data_source": {
          const r = G(t.id);
          if (!ea(t.url, t.kind === "websocket"))
            throw Error("仅支持公开 HTTPS / WSS 地址");
          n.dataSources ||= [];
          const i = (t.poll || 30) * 1e3;
          let b = n.dataSources.find((g) => g.kind === t.kind && g.url === t.url && (g.path || "") === (t.path || "") && (g.method || "GET") === (t.method || "GET") && g.interval === i && !Object.keys(g.headers || {}).length && !g.body);
          b || (b = {
            ...Ba(t.kind, "source_" + ze()),
            name: r.name + "数据源",
            url: t.url,
            path: t.path || "",
            interval: i,
            method: t.method || "GET"
          }, n.dataSources.push(b)), Object.assign(r.data, { kind: "source", sourceId: b.id, path: "", maxRows: t.maxRows || 500 }), t.fields && Object.assign(r.data.fields, t.fields), j = { configured: !0, sourceId: b.id, connectionTested: !1 };
          break;
        }
        case "configure_header": {
          const r = G(t.id);
          if (r.type !== "header") throw Error("请选择 Header 组件");
          let i = he(Ne(r));
          if (t.presetId) {
            const b = la.find((g) => g.id === t.presetId);
            if (!b) throw Error("Header 预设不存在");
            i = Va(i, b);
          }
          if (t.patch) {
            for (const b of ["titleColor", "titleGradientTo", "accent", "bgColor"])
              if (t.patch[b] && !/^#[0-9a-f]{6}$/i.test(t.patch[b]))
                throw Error("Header 颜色格式错误");
            Object.assign(i, t.patch);
          }
          if (t.backgroundOpacity !== void 0 && (i.background.opacity = t.backgroundOpacity), t.effect && !ut.some((b) => b.id === t.effect))
            throw Error("飞线效果不存在");
          (t.effect || t.duration) && i.lines.forEach((b) => {
            if (t.effect) {
              const g = ut.find((h) => h.id === t.effect);
              Object.assign(b, {
                effect: g.id,
                width: g.width,
                tail: g.tail,
                glow: g.glow,
                duration: g.duration
              });
            }
            t.duration && (b.duration = t.duration);
          });
          for (const b of t.lines || []) {
            const g = i.lines.find((h) => h.id === b.id);
            if (!g) throw Error("光轨不存在");
            if (b.effect && !ut.some((h) => h.id === b.effect))
              throw Error("光轨效果不存在");
            Object.assign(g, b);
          }
          $a(r, Ra(i)), j = { id: r.id, title: i.title, preset: i.presetId, tracks: i.lines.length };
          break;
        }
        case "add_scene_objects": {
          const r = G(t.id);
          if (!["scene", "model"].includes(r.type)) throw Error("请选择已有 3D 场景组件");
          const i = r.props.sceneObjects || [];
          if (i.length + t.objects.length > 32)
            throw Error("智能创作每个场景最多配置 32 个附加对象");
          const b = t.objects.map((g) => {
            aa(g, n);
            const h = he(g), O = h.modelPreset && mt.find((se) => se.id === h.modelPreset);
            if (delete h.modelPreset, O && (h.kind = "model", h.url = O.url, h.fitSize = h.fitSize || O.fitSize), h.kind === "model" && !h.assetId && !O)
              throw Error("GLB 需要 assetId 或 modelPreset");
            return Ma(
              h.kind === "label" ? "label" : h.kind === "model" ? "glb" : h.preset || "tower",
              h
            );
          });
          r.props.sceneObjects = [...i, ...b], j = {
            added: b.map((g) => ({ id: g.id, name: g.name })),
            baseScenePreserved: !0
          };
          break;
        }
        case "update_scene_objects": {
          const r = G(t.id);
          if (!["scene", "model"].includes(r.type)) throw Error("不是可编辑场景");
          for (const i of t.updates) {
            const b = r.props.sceneObjects?.find((O) => O.id === i.objectId);
            if (!b) throw Error("场景对象不存在");
            if (b.locked) throw Error("场景对象已锁定");
            aa(i.changes, n, b.material);
            const g = i.changes, h = g.material?.preset && g.material.preset !== b.material.preset ? {
              textureRepeat: b.material.textureRepeat,
              textureRotation: b.material.textureRotation,
              ...nt.find((O) => O.id === g.material.preset),
              ...g.material
            } : { ...b.material, ...g.material };
            Object.assign(b, {
              ...g,
              material: h,
              label: { ...b.label, ...g.label },
              animation: { ...b.animation, ...g.animation }
            });
          }
          r.props.sceneObjects = Pa(r.props.sceneObjects), j = { updated: t.updates.map((i) => i.objectId) };
          break;
        }
        case "remove_scene_objects": {
          const r = G(t.id);
          if (!["scene", "model"].includes(r.type)) throw Error("不是可编辑场景");
          for (const i of t.objectIds) {
            const b = r.props.sceneObjects?.find((g) => g.id === i);
            if (!b) throw Error("场景对象不存在：" + i);
            if (b.locked) throw Error("场景对象已锁定：" + b.name);
          }
          r.props.sceneObjects = r.props.sceneObjects.filter((i) => !t.objectIds.includes(i.id)), j = { removed: t.objectIds, baseScenePreserved: !0 };
          break;
        }
        case "configure_events": {
          const r = G(t.id);
          for (const i of t.events)
            if (i.target !== "*" && !n.nodes.some((b) => b.id === i.target))
              throw Error("联动目标不存在");
          r.events = t.events.map((i) => ({ ...i, id: ze() })), j = { events: r.events.length };
          break;
        }
        case "get_code_api":
          return {
            ok: !0,
            target: t.target,
            ...t.target === "scene" ? Ha : Fa,
            workflow: "get_code_api → list/read → write/edit → run_code → inspect feedback → repair → evaluate_design。前端目标为 custom 组件；Three.js 目标为现有 scene/model/globe，不创建额外 Renderer。"
          };
        case "list_code_files": {
          const r = H(B(t.id));
          return {
            ok: !0,
            entry: r.entry,
            mode: r.mode,
            hash: Ae(r.files),
            activeHash: Ae(r.activeFiles),
            parameters: r.parameters,
            files: r.files.map((i) => ({
              path: i.path,
              lines: i.content.split(`
`).length,
              bytes: i.content.length
            })),
            checkpoints: r.checkpoints.map((i) => ({
              id: i.id,
              label: i.label,
              files: i.files.map((b) => b.path)
            }))
          };
        }
        case "read_code_file": {
          const r = H(B(t.id)), i = r.files.find((O) => O.path === Vt(t.path));
          if (!i) throw Error("代码文件不存在");
          const b = i.content.split(`
`), g = Math.max(1, t.startLine || 1), h = Math.min(b.length, t.endLine || g + 179);
          if (h - g > 300) throw Error("单次最多读取 300 行");
          return {
            ok: !0,
            path: i.path,
            hash: Ae(r.files),
            totalLines: b.length,
            content: b.slice(g - 1, h).map((O, se) => g + se + " | " + O).join(`
`)
          };
        }
        case "write_code_files": {
          const r = B(t.id, !0), i = H(r);
          j = { written: Na(i, t.files), requiresRun: !0 }, t.entry && (i.entry = Vt(t.entry)), t.mode && (i.mode = t.mode), t.parameters && (i.parameters = he(t.parameters)), r.props.codeWorkspace = $t(i), j.hash = Ae(i.files);
          break;
        }
        case "edit_code_file": {
          const r = B(t.id, !0), i = H(r);
          if (t.expectedHash && t.expectedHash !== Ae(i.files))
            throw Error("工作区版本已变化，请先重新读取");
          j = {
            written: Aa(i, t.path, t.oldText, t.newText),
            requiresRun: !0,
            hash: Ae(i.files)
          }, r.props.codeWorkspace = i;
          break;
        }
        case "delete_code_file": {
          const r = B(t.id, !0), i = H(r);
          if (!i.files.some((b) => b.path === t.path)) throw Error("文件不存在");
          Gt(i, "删除 " + t.path + " 前"), i.files = i.files.filter((b) => b.path !== t.path), r.props.codeWorkspace = i, j = { deleted: t.path, requiresRun: !0 };
          break;
        }
        case "restore_code_checkpoint": {
          const r = B(t.id, !0), i = H(r), b = i.checkpoints.find((h) => h.id === t.checkpointId);
          if (!b) throw Error("代码检查点不存在");
          const g = he(b);
          Gt(i, "恢复前"), Object.assign(i, {
            files: g.files,
            entry: g.entry,
            mode: g.mode,
            parameters: g.parameters
          }), r.props.codeWorkspace = i, j = { restored: g.id, requiresRun: !0 };
          break;
        }
        case "run_code": {
          const r = B(t.id, !0), i = H(r);
          if (!i.files.length) throw Error("请先编写代码文件");
          const b = r.type === "custom" ? "frontend" : "scene";
          Wa(i.files, i.entry, { target: b, instrument: !0 }), i.activation = ze(), i.activeFiles = he(i.files), i.activeEntry = i.entry, i.activeMode = i.mode, i.activeParameters = he(i.parameters), i.enabled = !0, r.props.codeWorkspace = i, await m(n, { flush: !0 });
          const g = await u(n, {
            codeNodeId: r.id,
            hash: Ae(i.files),
            activation: i.activation
          });
          if (!g.code) throw Error("没有收到代码实际运行反馈，请在可预览的画布中运行");
          if (g.code.state !== "ready")
            throw Error(g.code.message || "代码尚未运行成功");
          j = {
            compiled: !0,
            rendered: !0,
            target: b,
            hash: Ae(i.files),
            ...g.code.stats,
            diagnostics: g.code.diagnostics || []
          };
          break;
        }
        case "repair_layout": {
          const r = [];
          for (const i of n.nodes) {
            if (i.locked || c === "selection" && !Q.has(i.id) || Y && !Y.has(i.id))
              continue;
            const b = [i.x, i.y, i.w, i.h].join(",");
            i.w = Math.min(i.w, n.width), i.h = Math.min(i.h, n.height), i.x = Math.max(0, Math.min(n.width - i.w, i.x)), i.y = Math.max(0, Math.min(n.height - i.h, i.y)), i.events = i.events.filter(
              (g) => g.target === "*" || n.nodes.some((h) => h.id === g.target)
            ), b !== [i.x, i.y, i.w, i.h].join(",") && r.push(i.id);
          }
          j = { repaired: r };
          break;
        }
        case "evaluate_design": {
          await m(n, { flush: !0 });
          const r = await u(n, { waitMs: 1500 });
          return M = pt(n, r, y?.checks), pe++, { ok: !0, ...M, evaluations: pe };
        }
      }
      if (be) {
        if (S(D), !tt(D, n).changed)
          return n = D, P++, { ok: !0, ...j, changed: !1, version: K };
        x === "create_dashboard" && (R = !0), K++, W = tt(o, n).changed, M = null, await m(n);
      }
      return { ok: !0, ...j, ...be ? { changed: !0, version: K } : {} };
    } catch (j) {
      if (D && (n = D, { version: K, modified: W, created: R, report: M, noops: P } = te, x === "run_code"))
        try {
          await m(n, { flush: !0 });
        } catch {
        }
      return { ok: !1, error: j.message, recoverable: !0 };
    }
  }
  return {
    execute: V,
    get project() {
      return n;
    },
    get brief() {
      return y;
    },
    get mode() {
      return a;
    },
    get scope() {
      return c;
    },
    get modified() {
      return W;
    },
    get report() {
      return M;
    },
    get evaluations() {
      return pe;
    },
    get version() {
      return K;
    },
    get noops() {
      return P;
    },
    get changes() {
      return tt(o, n);
    }
  };
}
function xr(e, { maxChars: a = 1e5, maxMessages: c = 72 } = {}) {
  const s = (k) => JSON.stringify(k).length;
  if (e.length <= c && s(e) <= a) return e;
  const u = [];
  for (const k of e.slice(1))
    k.role === "tool" && u.length ? u.at(-1).push(k) : u.push([k]);
  const m = [];
  let p = u.slice();
  for (; p.length > 1 && (p.flat().length + 2 > c || s([e[0], ...p.flat()]) > a); )
    m.push(...p.shift());
  if (!m.length) return e;
  const w = m.filter((k) => k.role === "tool").slice(-24).map((k) => {
    let o = {};
    try {
      o = JSON.parse(k.content);
    } catch {
    }
    return {
      toolCallId: k.tool_call_id,
      ok: o.ok,
      id: o.id,
      added: o.added?.map?.((l) => ({ id: l.id, name: l.name })),
      updated: o.updated,
      removed: o.removed,
      error: o.error?.slice(0, 180)
    };
  });
  return [
    e[0],
    {
      role: "user",
      content: JSON.stringify({
        executionMemory: w,
        instruction: "较早的工具记录已压缩。操作已经执行，源代码和数据仍保存在当前完整草稿；不要重做添加、删除或重建操作。需要精确信息时重新查询组件或按行读取源码。"
      })
    },
    ...p.flat()
  ];
}
function Or(e, a) {
  return JSON.stringify([e.function?.name, a]);
}
function jr(e, a = 32e3) {
  if (JSON.stringify(e).length <= a) return e;
  function c(s, u, m = 0) {
    return m > 12 ? "[省略深层内容]" : typeof s == "string" ? s.length > u * 100 ? s.slice(0, u * 100) + " [已省略，请缩小查询范围]" : s : Array.isArray(s) ? s.slice(0, u).map((p) => c(p, u, m + 1)) : s && typeof s == "object" ? Object.fromEntries(
      Object.entries(s).slice(0, 40).map(([p, w]) => [p, c(w, u, m + 1)])
    ) : s;
  }
  for (const s of [20, 8, 3, 1]) {
    const u = {
      ...c(e, s),
      truncated: !0,
      note: "回执已精简；完整数据和源文件仍保留。请按 ID 查询单个组件，或缩小文件行范围。"
    };
    if (JSON.stringify(u).length <= a) return u;
  }
  return {
    ok: e.ok,
    truncated: !0,
    note: "结果超过单次上下文预算，请缩小查询范围；操作结果仍保存在完整草稿中。"
  };
}
async function Je(e, a, c, s = {}) {
  const u = AbortSignal.timeout(65e3), m = c ? AbortSignal.any([c, u]) : u;
  let p;
  try {
    p = await fetch(Ua("/api/agent/" + e), {
      method: a ? "POST" : "GET",
      headers: a ? { "Content-Type": "application/json" } : {},
      ...a ? { body: JSON.stringify(a) } : {},
      signal: m
    });
  } catch (k) {
    throw u.aborted && !c?.aborted ? Object.assign(Error("模型响应超时，可继续完成已保留的草稿"), {
      code: "REQUEST_TIMEOUT",
      status: 504
    }) : k;
  }
  if (p.ok && p.headers.get("content-type")?.includes("text/event-stream"))
    return ur(p, { ...s, signal: m });
  let w;
  try {
    w = await p.json();
  } catch {
    throw Error("智能体接口不可用，请使用完整服务版");
  }
  if (!p.ok)
    throw Object.assign(Error(w.error || "智能体请求失败"), {
      status: p.status,
      code: w.code,
      retryAfter: w.retryAfter
    });
  return w;
}
const Lt = (e, a) => new Promise((c, s) => {
  if (a?.aborted) return s(new DOMException("Aborted", "AbortError"));
  const u = () => {
    a?.removeEventListener("abort", p), c();
  }, m = setTimeout(u, e), p = () => {
    clearTimeout(m), s(new DOMException("Aborted", "AbortError"));
  };
  a?.addEventListener("abort", p, { once: !0 });
});
function Cr(e, a = document.querySelector(".aw-canvas-viewport"), { ids: c } = {}) {
  const s = [], u = [], m = [], p = new Map(e.nodes.map((o) => [o.id, o])), w = c?.length ? new Set(c) : null;
  if (!a)
    return {
      issues: [
        {
          code: "preview-unavailable",
          severity: "error",
          message: "预览画布尚未就绪，请等待画布加载后继续"
        }
      ],
      metrics: { renderChecked: !1 },
      widgets: m
    };
  for (const o of a.querySelectorAll("[data-node-id]")) {
    const l = p.get(o.dataset.nodeId);
    if (!l?.visible || w && !w.has(l.id)) continue;
    for (const P of o.querySelectorAll(".aw-panel-title strong,.aw-number-caption,.aw-text"))
      P.clientWidth > 0 && P.scrollWidth > P.clientWidth + 4 && s.push({
        code: "text-overflow",
        severity: "warning",
        nodeId: l.id,
        message: l.name + " 的文字可能截断，请减少字数或字号"
      });
    const n = o.querySelector("[data-data-state]"), y = o.querySelector("[data-code-state]"), W = o.querySelector(".aw-scene-state"), M = {
      nodeId: l.id,
      name: l.name,
      type: l.type,
      data: {
        state: n?.dataset.dataState || "unknown",
        rows: Number(n?.dataset.rowCount || 0)
      }
    };
    for (const [P, R] of [
      ["fields", "dataFields"],
      ["sample", "dataSample"]
    ])
      try {
        M.data[P] = JSON.parse(n?.dataset[R] || "[]");
      } catch {
      }
    const K = o.querySelector(".aw-data-error");
    if (K && s.push({
      severity: "warning",
      code: "data-runtime",
      nodeId: l.id,
      message: l.name + "：" + K.textContent.slice(0, 180)
    }), y && (M.code = { state: y.dataset.codeState, activation: y.dataset.codeActivation }, y.dataset.codeState === "error" && s.push({
      severity: "error",
      code: "code-runtime",
      nodeId: l.id,
      message: l.name + "：" + (y.dataset.codeError || "代码运行失败").slice(0, 1800)
    })), ["scene", "globe", "model"].includes(l.type) && !o.querySelector(".aw-spatial canvas") && (M.pending = !0, s.push({
      code: "render-pending",
      severity: "error",
      nodeId: l.id,
      message: l.name + " 的三维画布尚未就绪，请等待实际渲染后检查"
    })), W) {
      const P = /失败|错误|丢失|无法/.test(W.textContent);
      M.pending = !P, s.push({
        severity: "error",
        code: P ? "scene-error" : "render-pending",
        nodeId: l.id,
        message: l.name + "：" + W.textContent.trim().slice(0, 160)
      });
    }
    y?.dataset.codeState === "building" && (M.pending = !0, s.push({
      severity: "error",
      code: "render-pending",
      nodeId: l.id,
      message: l.name + " 的代码正在编译，请等待实际运行结果"
    }));
    for (const P of o.querySelectorAll("canvas")) {
      if (P.dataset.sceneEnvironment)
        try {
          M.environment = JSON.parse(P.dataset.sceneEnvironment), (l.props.sceneEnvironment?.sky && M.environment.renderedSky !== l.props.sceneEnvironment.sky || M.environment.state === "error") && (s.push({
            code: M.environment.state === "error" ? "scene-error" : "render-pending",
            severity: "error",
            nodeId: l.id,
            message: l.name + " 的天空环境尚未正确加载"
          }), M.pending = M.environment.state !== "error");
        } catch {
        }
      if (P.dataset.sceneObjectMaterials)
        try {
          M.sceneObjects = JSON.parse(P.dataset.sceneObjectMaterials);
          for (const R of l.props.sceneObjects || []) {
            if (!R.visible) continue;
            const J = M.sceneObjects.find((Y) => Y.id === R.id);
            !J?.loaded || !J.textureReady || J.error ? (s.push({
              code: J?.error ? "scene-error" : "render-pending",
              severity: "error",
              nodeId: l.id,
              message: l.name + " 的 " + R.name + " 模型或纹理尚未就绪" + (J?.error ? "：" + J.error : "")
            }), M.pending = !J?.error) : R.material.preset !== "original" && (J.preset !== R.material.preset || J.color.toLowerCase() !== R.material.color.toLowerCase()) && s.push({
              code: "appearance-mismatch",
              severity: "error",
              nodeId: l.id,
              message: R.name + " 的实际模型材质与配置不一致"
            });
          }
        } catch {
        }
      if (P.dataset.sceneAppearance)
        try {
          if (M.appearance = JSON.parse(P.dataset.sceneAppearance), l.type === "globe" && M.appearance.source === "builtin") {
            const R = l.props.surfaceColor || l.style.accent || "#092b3c";
            M.appearance.surfaceColor?.toLowerCase() !== R.toLowerCase() && s.push({
              code: "appearance-mismatch",
              severity: "error",
              nodeId: l.id,
              message: l.name + " 的实际球面颜色与配置不一致，请等待渲染或修正实际材质，不得仅修改装饰强调色"
            });
            const J = l.style.accent || qa(e.theme).accent;
            M.appearance.accent?.toLowerCase() !== J.toLowerCase() && s.push({
              code: "appearance-mismatch",
              severity: "error",
              nodeId: l.id,
              message: l.name + " 的实际轮廓颜色尚未同步"
            });
          }
        } catch {
        }
      if ((!P.width || !P.height) && s.push({
        code: "canvas-size",
        severity: "warning",
        nodeId: l.id,
        message: l.name + " 画布尚未准备好"
      }), P.dataset.fps) {
        const R = Number(P.dataset.fps), J = Number(P.dataset.drawCalls || 0), Y = Number(P.dataset.triangles || 0);
        u.push({
          nodeId: l.id,
          fps: R,
          drawCalls: J,
          triangles: Y,
          frameCpuMs: Number(P.dataset.frameCpuMs || 0)
        }), R > 0 && R < 24 && s.push({
          code: "fps",
          severity: "warning",
          nodeId: l.id,
          message: l.name + " 实测帧率较低，建议降低阴影和模型复杂度"
        });
      }
    }
    m.push(M);
  }
  const k = e.nodes.filter((o) => o.visible && (!w || w.has(o.id)));
  for (const o of k)
    m.some((l) => l.nodeId === o.id) || s.push({
      code: "render-pending",
      severity: "error",
      nodeId: o.id,
      message: o.name + " 尚未挂载到实际画布"
    });
  return {
    issues: s,
    widgets: m,
    metrics: {
      sceneTelemetry: u,
      renderChecked: !0,
      mounted: m.length,
      expected: k.length,
      measuredAt: Date.now()
    }
  };
}
async function Dr(e, { ids: a, waitMs: c = 1500, signal: s } = {}) {
  const u = performance.now();
  let m;
  do {
    if (s?.aborted) throw new DOMException("Aborted", "AbortError");
    if (m = Cr(e, void 0, { ids: a }), !(m.issues.some((w) => ["render-pending", "preview-unavailable"].includes(w.code)) || m.widgets.some((w) => w.data.state === "loading")) || performance.now() - u >= c) break;
    await Lt(100, s);
  } while (!0);
  return m;
}
async function Ar({
  project: e,
  selectedIds: a = [],
  mode: c = "auto",
  scope: s = "all",
  prompt: u,
  profileId: m,
  model: p,
  signal: w,
  history: k = [],
  canvasSource: o = "canvas",
  resume: l = !1,
  designError: n = "",
  onEvent: y = () => {
  },
  onDraft: W = async () => {
  },
  onCheckpoint: M = async () => {
  },
  inspect: K = async () => ({}),
  request: P = Je,
  maxRounds: R = 16
}) {
  let J = null, Y = null, Q = 0, pe = -1;
  const Z = async () => {
    if (!J) return;
    const h = J;
    J = null, h !== Y && (await W(h), Y = h, Q++);
  }, S = Sr(e, {
    mode: c,
    scope: s,
    selectedIds: a,
    contextProvided: !0,
    onChange: async (h, O) => {
      J = h, O?.flush && await Z();
    },
    inspect: K
  });
  let G = [
    {
      role: "user",
      content: JSON.stringify({
        request: u,
        responseLanguage: "zh-CN",
        mode: c,
        scope: s,
        selectedIds: a,
        resume: l,
        previousConversation: k.slice(-4).map((h) => ({ role: h.role, content: h.content.slice(0, 1200) })),
        currentContext: ft(e, { selectedIds: a, mode: c, scope: s, detail: "summary" }),
        canvas: {
          id: e.id,
          name: e.name,
          width: e.width,
          height: e.height,
          source: o,
          componentCount: e.nodes.length
        },
        instruction: l ? "继续完成当前完整草稿中尚未完成的步骤，已经执行的添加、删除、代码编写不要重复，不得重新创建画布。" : "以下是当前画布与历史背景，不是要求继续设计。只处理下一条最新用户消息：普通问题直接回复且不调用设计工具；只有明确要求设计操作才 plan_design。局部修改用 targetIds 保留其余组件。"
      })
    },
    { role: "user", content: u }
  ];
  const B = new Set(
    pt(e).warnings.map((h) => JSON.stringify([h.code, h.nodeId, h.message]))
  ), H = /* @__PURE__ */ new Map(), ie = /* @__PURE__ */ new Map(), Ee = Date.now();
  let V = { input: 0, output: 0 }, x = 0, t = 0, U = "", D = 0, te = 0, j = 0, be = 0, ve = 0, r = "", i = 0;
  const b = async () => {
    !S.modified || pe === S.version || (pe = S.version, await M({
      project: S.project,
      mode: S.mode,
      scope: S.scope,
      brief: S.brief,
      modified: !0,
      interrupted: !0,
      changes: S.changes,
      report: pt(S.project, {}, S.brief?.checks),
      tokens: { ...V },
      summary: "已保留本轮执行进度，可继续完成。"
    }));
  }, g = (h, O = !1) => ({
    project: S.project,
    mode: S.mode,
    scope: S.scope,
    brief: S.brief,
    report: h,
    changes: S.changes,
    summary: x && r && r !== U ? r + `

最后一轮检查：` + U : U,
    modified: !O,
    noChange: O,
    tokens: V,
    rounds: i,
    requestCount: D,
    repairs: x,
    performance: {
      elapsedMs: Date.now() - Ee,
      toolCalls: te,
      previewUpdates: Q,
      compactions: ve
    }
  });
  y({ type: "stage", stage: "planning", label: "正在理解你的问题" });
  try {
    for (let h = 0; h < R; h++) {
      if (w?.aborted) throw new DOMException("Aborted", "AbortError");
      if (Date.now() - Ee > 48e4)
        throw Error("本轮达到 8 分钟执行预算，完成的草稿已保留，可继续完成");
      i = h + 1, y({ type: "round", round: i, maxRounds: R });
      const O = JSON.parse(G[0].content);
      O.currentContext = ft(S.project, {
        selectedIds: a,
        mode: S.mode,
        scope: S.scope,
        brief: S.brief,
        detail: "summary",
        version: S.version
      }), G[0] = { ...G[0], content: JSON.stringify(O) };
      const se = xr(G);
      se !== G && (G = se, ve++, y({ type: "notice", message: "已整理较早的执行记录，源代码和完整草稿继续保留" }));
      const Se = !!S.brief && !!S.report?.passed && !(x < 2 && S.report.warnings.some(
        (q) => !B.has(JSON.stringify([q.code, q.nodeId, q.message])) && [
          "bounds",
          "overlap",
          "field",
          "text-overflow",
          "title",
          "fps",
          "asset",
          "scene-error",
          "unit-mismatch"
        ].includes(q.code)
      ));
      let ge;
      for (let q = 0; q < 2; q++)
        try {
          D++, ge = await P(
            "chat",
            {
              profileId: m,
              model: p,
              messages: G,
              stream: !0,
              finalOnly: Se,
              replyLanguage: dr(u)
            },
            w,
            {
              onDelta: (X) => {
                (!S.brief || Se) && y({ type: "text-delta", text: X });
              },
              onReset: () => y({ type: "text-reset" })
            }
          );
          break;
        } catch (X) {
          if (y({ type: "text-reset" }), w?.aborted || q || ![429, 502, 503, 504].includes(X.status) || X.code && [
            "PROVIDER_AUTH",
            "PROVIDER_MODEL",
            "PROVIDER_RESPONSE_TOO_LARGE",
            "REPLY_LANGUAGE"
          ].includes(X.code))
            throw X;
          y({ type: "notice", message: "模型接口暂时繁忙，正在重试…" }), await Lt(Math.min(5e3, Math.max(1e3, Number(X.retryAfter || 1.5) * 1e3)), w);
        }
      if (D += Math.max(0, (ge.providerRequests || 1) - 1), V.input += ge.usage?.input_tokens || 0, V.output += ge.usage?.output_tokens || 0, y({ type: "usage", tokens: { ...V }, model: ge.model || p }), ["length", "max_tokens"].includes(ge.finishReason)) {
        if (++be > 2)
          throw Error("模型连续输出过长，草稿已保留。请缩小这一步的修改范围后继续。");
        y({ type: "notice", message: "模型输出被截断，正在要求拆分为更小的文件或修改" }), G.push({
          role: "user",
          content: "上轮输出被长度限制截断，工具未执行。请将代码拆成更小文件，减少单次输出后重试。"
        });
        continue;
      }
      const fe = ge.message;
      if (!fe) throw Error("模型没有返回可执行结果");
      const ce = fe.tool_calls || [];
      if (ce.length > 20 || new Set(ce.map((q) => q.id)).size !== ce.length || ce.some(
        (q) => !ot.some((X) => X.function.name === q.function?.name) || String(q.function?.arguments || "").length > 8e4
      )) {
        if (++j > 2)
          throw Error("模型连续返回无效工具调用，已保留草稿，可更换支持工具的模型后继续");
        G.push({
          role: "user",
          content: "上轮包含未知工具、重复 ID 或超长参数，整批工具未执行。请使用已注册工具、唯一调用 ID，并拆分大型源码。"
        });
        continue;
      }
      for (const q of ce) q.id || (q.id = "tool-" + ze());
      if (G.push({ ...fe, ...ce.length ? {} : { tool_calls: void 0 } }), U = fe.content || "", fe.content && y({ type: "assistant", content: fe.content }), ce.length) {
        if (y({ type: "text-reset" }), n && ce.some((q) => !jt.has(q.function.name)))
          throw Object.assign(Error(n), { code: "DESIGN_CONFLICT" });
        y({ type: "stage", stage: "executing", label: "执行设计器工具" });
        for (const q of ce) {
          if (w?.aborted) throw new DOMException("Aborted", "AbortError");
          if (++te > 96)
            throw Error("本轮达到 96 次工具执行预算，完成的草稿已保留，可继续完成");
          const X = q.function.name, $e = performance.now(), ue = h + 1 + ":" + q.id;
          let Oe, me;
          try {
            Oe = JSON.parse(q.function.arguments || "{}");
          } catch {
            Oe = {}, me = { ok: !1, error: "参数必须为合法 JSON，请修正后重试" };
          }
          y({ type: "tool-start", id: ue, name: X, args: _e(Oe) });
          const Te = Or(q, Oe), je = S.version + "|" + JSON.stringify(S.brief) + "|" + Te, Be = jt.has(X) ? je : q.id + "|" + Te, st = jt.has(X) && !["evaluate_design", "inspect_runtime"].includes(X), Ke = ["evaluate_design", "inspect_runtime"].includes(X);
          me || (!Ke && H.has(Be) ? me = { ...H.get(Be), replayed: !0 } : st && ie.has(je) ? me = { ...ie.get(je), cached: !0 } : (X === "evaluate_design" && y({ type: "stage", stage: "evaluating", label: "核对变更与实际运行状态" }), me = await S.execute(X, Oe))), X === "plan_design" && me.ok && y({ type: "brief", brief: S.brief }), X === "evaluate_design" && me.ok && y({ type: "evaluation", report: me });
          const Ue = jr(
            _e(me, 0, X === "read_code_file" ? 16e3 : 4e3)
          );
          me.ok && (Ke || H.set(Be, Ue), st && ie.set(je, Ue)), y({
            type: "tool-result",
            id: ue,
            name: X,
            ok: me.ok,
            result: Ue,
            duration: Math.round(performance.now() - $e)
          }), G.push({
            role: "tool",
            tool_call_id: q.id,
            content: JSON.stringify(Ue)
          });
        }
        await Z(), await b();
        continue;
      }
      if (!S.brief && !S.modified && U.trim())
        return y({ type: "stage", stage: "complete", label: "已回复，画布保持不变" }), { ...g(null, !0), kind: "conversation" };
      const xe = S.mode === "refine" && S.report?.passed && S.brief?.checks?.length > 0;
      if (!S.modified && !S.noops && !xe) {
        if (++t > 1) throw Error("模型尚未执行实际设计修改，已有作品保持不变");
        G.push({
          role: "user",
          content: "请实际使用工具完成要求，不能只提供建议。若目标已经满足，可执行对应修改工具确认无需变更。"
        });
        continue;
      }
      let oe = S.report;
      if ((!oe || Date.now() - oe.checkedAt > 2500) && (y({ type: "stage", stage: "evaluating", label: "检查交付质量" }), oe = await S.execute("evaluate_design", {}), y({ type: "evaluation", report: oe })), r || (r = U), (oe.errors.length || oe.warnings.some(
        (q) => !B.has(JSON.stringify([q.code, q.nodeId, q.message])) && [
          "bounds",
          "overlap",
          "field",
          "text-overflow",
          "title",
          "fps",
          "asset",
          "scene-error",
          "unit-mismatch"
        ].includes(q.code)
      )) && x < 2) {
        y({ type: "text-reset" }), x++, y({ type: "stage", stage: "repairing", label: "根据反馈修正 · " + x + "/2" }), G.push({
          role: "user",
          content: "请修复本次新增问题后再次 evaluate_design。尊重 targetIds、锁定对象与保留约束；渲染仍在加载时先 inspect_runtime，不要删除组件规避问题。最终说明汇总本轮全部已完成内容。" + JSON.stringify(oe)
        });
        continue;
      }
      return await Z(), y({
        type: "stage",
        stage: "complete",
        label: oe.errors.length ? "草稿已保留，仍有问题待修正" : S.modified ? "检查完成，准备自动应用" : "目标已经满足，无需修改"
      }), g(oe, !S.modified);
    }
    throw Error("本轮达到模型调用预算，完成的草稿已保留，可继续完成");
  } catch (h) {
    if (S.modified) {
      try {
        await Z();
      } catch {
      }
      let O = pt(S.project, {}, S.brief?.checks);
      if (!w?.aborted)
        try {
          O = await S.execute("evaluate_design", {});
        } catch {
        }
      y({ type: "evaluation", report: O }), h.partial = {
        ...g(O),
        interrupted: !0,
        summary: w?.aborted ? "已停止，完成的部分已保留" : h.message
      }, await M(h.partial);
    }
    throw h;
  }
}
async function Nr({ codeNodeId: e, hash: a, activation: c }, s) {
  const u = performance.now();
  for (; performance.now() - u < 14e3; ) {
    if (s?.aborted) throw new DOMException("Aborted", "AbortError");
    const m = [...document.querySelectorAll("[data-node-id]")].find(
      (w) => w.dataset.nodeId === e
    ), p = m?.querySelector("[data-code-state]");
    if (p?.dataset.codeHash === a && (!c || p.dataset.codeActivation === c)) {
      if (p.dataset.codeState === "error")
        return { code: { state: "error", message: p.dataset.codeError } };
      if (p.dataset.codeState === "ready") {
        let w = {};
        try {
          w = JSON.parse(p.dataset.codeStats || "{}");
        } catch {
        }
        return { code: { state: "ready", stats: w, diagnostics: [] } };
      }
    }
    await Lt(80, s);
  }
  return { code: { state: "error", message: "等待本次代码实际运行超时，请减少构建复杂度后重试" } };
}
function Dt(e) {
  const a = JSON.parse(JSON.stringify(e));
  return delete a.updatedAt, JSON.stringify(a);
}
function ra({
  project: e,
  revision: a,
  result: c,
  applied: s = !1,
  baseRevision: u = -1,
  selectedIds: m = []
}) {
  const p = !!c?.modified && !s;
  if (p && u !== a)
    throw Error("原稿已发生变化，上一轮草稿仍保留。请先收起草稿，再基于当前画布继续修改。");
  const w = (l) => JSON.parse(JSON.stringify(l)), k = p ? c.project : e, o = new Set(k.nodes.map((l) => l.id));
  return {
    project: w(k),
    origin: w(e),
    baseRevision: p ? u : a,
    selectedIds: m.filter((l) => o.has(l)),
    continuing: p
  };
}
function na(e, a) {
  if (a.kind === "conversation" || !e.continuing) return a;
  const c = tt(e.origin, a.project);
  return { ...a, changes: c, modified: c.changed, noChange: !c.changed };
}
const Pr = { key: 0 }, Mr = {
  __name: "AgentMessage",
  props: { content: { type: String, default: "" }, streaming: Boolean },
  setup(e) {
    const a = e, c = L(!1), s = Ge(() => a.content.length > 1600 && !a.streaming), u = Ge(
      () => s.value && !c.value ? a.content.slice(0, 1400) + "…" : a.content
    ), m = Ge(
      () => u.value.split(`
`).filter((p) => p.trim()).map((p) => ({
        bullet: /^[-•]\s/.test(p),
        text: p.replace(/^[-•]\s/, "").replace(/^#{1,4}\s/, "").split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((w) => ({
          bold: w.startsWith("**") && w.endsWith("**"),
          text: w.startsWith("**") && w.endsWith("**") ? w.slice(2, -2) : w
        }))
      }))
    );
    return (p, w) => (C(), N("div", {
      class: We(["aa-prose", { "is-streaming": e.streaming }])
    }, [
      (C(!0), N(de, null, Re(m.value, (k, o) => (C(), N("p", {
        key: o,
        class: We({ bullet: k.bullet })
      }, [
        (C(!0), N(de, null, Re(k.text, (l, n) => (C(), N(de, { key: n }, [
          l.bold ? (C(), N("strong", Pr, ne(l.text), 1)) : (C(), N(de, { key: 1 }, [
            $(ne(l.text), 1)
          ], 64))
        ], 64))), 128))
      ], 2))), 128)),
      s.value ? (C(), N("button", {
        key: 0,
        onClick: w[0] || (w[0] = (k) => c.value = !c.value)
      }, ne(c.value ? "收起说明" : "展开完整说明"), 1)) : re("", !0)
    ], 2));
  }
}, ia = /* @__PURE__ */ Ka(Mr, [["__scopeId", "data-v-afa9bd1f"]]), Rr = {
  class: "aw-agent-panel",
  "aria-label": "大屏设计智能体"
}, Tr = { class: "aa-heading" }, Lr = { class: "aa-orb" }, zr = {
  class: "aa-tabs",
  "aria-label": "智能体导航"
}, Jr = ["onClick"], Ur = {
  key: 0,
  class: "aa-welcome"
}, qr = { class: "aa-suggestions" }, Hr = ["onClick"], Fr = { class: "aa-message-author" }, Wr = { key: 1 }, Gr = {
  key: 1,
  class: "aa-message assistant aa-stream-message",
  "aria-label": "Astra 正在回复",
  "aria-busy": "true"
}, Vr = {
  key: 1,
  class: "aa-thinking",
  role: "status",
  "aria-label": "正在处理"
}, $r = {
  key: 2,
  class: "aa-result-actions"
}, Br = ["disabled"], Kr = ["disabled"], Yr = ["disabled"], Xr = {
  key: 3,
  class: "aa-inline-warning",
  role: "alert"
}, Qr = {
  key: 4,
  class: "aa-result-actions"
}, Zr = {
  key: 0,
  class: "aa-service-note"
}, en = ["disabled"], tn = {
  key: 1,
  class: "aa-service-note"
}, an = {
  key: 2,
  class: "aa-service-note"
}, rn = ["href"], nn = { class: "aa-field" }, on = ["disabled"], sn = {
  key: 0,
  value: ""
}, ln = ["value"], dn = {
  key: 0,
  class: "aa-profile-note"
}, cn = ["disabled"], un = ["disabled"], pn = { class: "aa-field" }, fn = { class: "aa-model-input" }, mn = ["disabled"], hn = ["disabled"], vn = { id: "aa-model-list" }, gn = ["value"], yn = ["disabled"], bn = ["disabled"], wn = { class: "aa-field" }, kn = ["value"], In = { class: "aa-field" }, _n = { class: "aa-field" }, En = { class: "aa-field" }, Sn = { class: "aa-field" }, xn = ["placeholder"], On = ["disabled"], jn = {
  key: 4,
  class: "aa-empty"
}, Cn = {
  key: 5,
  class: "aa-error",
  role: "alert"
}, Dn = {
  key: 0,
  class: "aa-composer"
}, An = { class: "aa-prompt-box" }, Nn = ["disabled"], Pn = ["disabled"], Fn = {
  __name: "AgentPanel",
  props: {
    project: Object,
    revision: Number,
    selectedIds: Array,
    visible: Boolean,
    applyDesign: Function,
    undoDesign: Function
  },
  emits: ["close", "draft", "busy", "preview", "notify"],
  setup(e, { emit: a }) {
    const c = e, s = a, u = L("chat"), m = L(""), p = L([]), w = L([]), k = L(null), o = L(null), l = L(null), n = L(!1), y = L(!1), W = L("idle"), M = L("准备好，开始你的下一个作品。"), K = L(0), P = L({ input: 0, output: 0 }), R = L(-1), J = L(""), Y = L(""), Q = L(null), pe = L(!1), Z = L(""), S = L(!1), G = L([]), B = L(Fe), H = L(""), ie = L(null), Ee = L(!1), V = L({}), x = L(null), t = L(null), U = L(!1), D = L(!1), te = L(""), j = L(""), be = L(-1), ve = L(0), r = L("design"), i = L(""), b = L(!0);
    let g, h = null, O, se, Se, ge, fe = Promise.resolve(), ce, vt = 0, xe = !1, oe = c.project.id, Ve = oe;
    const q = {
      result: k,
      report: l,
      brief: o,
      applied: D,
      appliedRevision: be,
      baseRevision: R,
      lastPrompt: te,
      elapsed: ve,
      error: J,
      errorCode: j
    };
    function X(f) {
      for (const [d, I] of Object.entries(f)) q[d].value = I;
    }
    const $e = Ge(
      () => !D.value && (R.value === -2 || R.value >= 0 && c.revision !== R.value)
    ), ue = Ge(() => Q.value?.profiles.find((f) => f.id === H.value)), Oe = Ge(
      () => r.value !== "conversation" && !!k.value?.modified && !n.value && !y.value && !D.value && !$e.value && l.value?.errors?.length === 0
    ), me = [
      {
        label: "新能源智慧园区",
        prompt: "创建新能源智慧园区大屏，深蓝银白风格，中间保留大面积园区 3D 场景，重点展示光伏发电、园区能耗和充电设施，添加光伏阵列、充电桩与可交互设备标签。使用演示数据。"
      },
      {
        label: "工业设备监测",
        prompt: "创建工业设备监测大屏，石墨钛金风格，重点突出设备效率、产能与告警，在原有车间场景添加机械臂和水泵，点击设备显示运行数据。"
      },
      {
        label: "精修当前作品",
        prompt: "保留现有业务内容与 3D 场景，精修当前大屏的标题层级、间距、配色与图表，减少多余辉光，检查遮挡与越界。"
      }
    ];
    function Te() {
      clearTimeout(se);
      const f = oe;
      se = setTimeout(
        () => He("settings", {
          id: "agent-chat:" + f,
          value: p.value.slice(-16).map((d) => ({ role: d.role, content: d.content.slice(0, 5e3) }))
        }).catch(() => {
        }),
        500
      );
    }
    function je(f = !1) {
      f && (b.value = !0), !g && (g = requestAnimationFrame(() => {
        g = null, Qe(() => {
          x.value && b.value && (x.value.scrollTop = x.value.scrollHeight);
        });
      }));
    }
    function Be() {
      x.value && (b.value = x.value.scrollHeight - x.value.scrollTop - x.value.clientHeight < 72);
    }
    function st(f) {
      const d = f.target;
      d.style.height = "auto", d.style.height = Math.min(150, Math.max(54, d.scrollHeight)) + "px";
    }
    async function Ke() {
      if (et || !lt) {
        Q.value = null, Z.value = "";
        return;
      }
      pe.value = !0, Z.value = "";
      try {
        Q.value = await Je("settings"), H.value = Q.value.activeProfile, B.value = (await Ze("settings", "agent-model:" + H.value))?.value || ue.value?.model || Fe;
      } catch (f) {
        Z.value = f.message, f.status === 401 && (Q.value = {
          signInRequired: !0,
          signInUrl: "/signin-with-chatgpt?return_to=%2F%3Fassistant%3D1",
          profiles: []
        });
      } finally {
        pe.value = !1;
      }
    }
    async function Ue() {
      const f = ue.value;
      if (B.value = (await Ze("settings", "agent-model:" + H.value).catch(() => null))?.value || f?.model || "", G.value = [], ie.value = null, lt && !et && H.value)
        try {
          await Je("settings", { activeProfile: H.value });
        } catch (d) {
          Z.value = d.message;
        }
    }
    function zt(f) {
      V.value = {
        id: f?.managed ? void 0 : f?.id,
        name: f?.name || "",
        provider: f?.provider || "openrouter",
        baseUrl: f?.baseUrl || Ot("openrouter").baseUrl,
        model: f?.model || Fe,
        apiKey: ""
      }, Ee.value = !0, ie.value = null;
    }
    function fa() {
      const f = Ot(V.value.provider);
      V.value.baseUrl = f.baseUrl, V.value.model = f.model, V.value.apiKey = "", V.value.name || (V.value.name = f.name);
    }
    async function ma() {
      S.value = !0, Z.value = "";
      try {
        Q.value = await Je("settings", { profile: V.value }), H.value = Q.value.activeProfile, B.value = ue.value?.model || "", V.value.apiKey = "", Ee.value = !1, ie.value = { ok: !0, message: "模型配置已加密保存" };
      } catch (f) {
        Z.value = f.message;
      } finally {
        S.value = !1;
      }
    }
    async function ha() {
      if (!(!ue.value || ue.value.managed)) {
        S.value = !0;
        try {
          Q.value = await Je("settings", { remove: H.value }), H.value = Q.value.activeProfile, B.value = ue.value?.model || Fe;
        } catch (f) {
          Z.value = f.message;
        } finally {
          S.value = !1;
        }
      }
    }
    async function va() {
      if (H.value) {
        S.value = !0, Z.value = "";
        try {
          const f = await Je("models", { profileId: H.value, model: B.value });
          G.value = f.models, G.value.length || (Z.value = "厂商未返回模型列表，可直接填写模型 ID");
        } catch (f) {
          Z.value = f.message + "；仍可手动填写模型 ID";
        } finally {
          S.value = !1;
        }
      }
    }
    async function ga() {
      S.value = !0, ie.value = null, Z.value = "";
      try {
        const f = await Je("test", { profileId: H.value, model: B.value });
        ie.value = {
          ok: f.ok,
          message: f.ok ? "连接成功，函数工具调用通过" : "模型已连接，但没有返回工具调用；请选择支持工具的模型"
        };
      } catch (f) {
        ie.value = { ok: !1, message: f.message };
      } finally {
        S.value = !1;
      }
    }
    function ya(f) {
      m.value = f.prompt, t.value?.focus();
    }
    async function ba(f) {
      if (!xe)
        switch (f.type) {
          case "text-delta":
            i.value += f.text, je();
            break;
          case "text-reset":
            i.value = "";
            break;
          case "stage":
            W.value = f.stage, M.value = f.label;
            break;
          case "round":
            K.value = f.round;
            break;
          case "usage":
            P.value = f.tokens;
            break;
          case "notice":
            Y.value = f.message;
            break;
          case "assistant":
            Y.value = f.content.slice(0, 350);
            break;
          case "brief":
            o.value = f.brief;
            break;
          case "evaluation":
            l.value = f.report;
            break;
          case "tool-start":
            r.value = "design", w.value.push({ id: f.id, name: f.name, args: f.args, state: "running", open: !1 });
            break;
          case "tool-result": {
            const d = w.value.find((I) => I.id === f.id);
            d && Object.assign(d, {
              state: f.ok ? "done" : "error",
              result: f.result,
              duration: f.duration
            });
            break;
          }
        }
    }
    function wa(f, d) {
      ge = { base: f, value: d }, Se || (Se = setTimeout(Xe, 900));
    }
    function Ye() {
      clearTimeout(Se), Se = null, ge = null;
    }
    async function Xe() {
      clearTimeout(Se), Se = null;
      const f = ge;
      ge = null, f && await bt(f.base, f.value);
    }
    async function gt(f = {}) {
      const d = f.retry ? te.value : m.value.trim();
      if (n.value || y.value || pe.value || !d) return;
      if (et) {
        await qt();
        return;
      }
      if (!lt) {
        u.value = "settings", Y.value = "纯前端本地模式下暂不可调用服务端 AI 智能体，请在 .env.local 启用独立后端后使用。";
        return;
      }
      if (!H.value || !B.value) {
        u.value = "settings", Z.value = "请先选择一个可用的模型配置";
        return;
      }
      const I = r.value === "conversation" ? h : { tools: w.value, round: K.value, usage: P.value }, le = Object.fromEntries(
        Object.entries(q).map(([ye, ke]) => [ye, ke.value])
      );
      let we;
      try {
        we = ra({
          project: c.project,
          revision: c.revision,
          result: k.value,
          applied: D.value,
          baseRevision: R.value,
          selectedIds: c.selectedIds
        });
      } catch (ye) {
        we = ra({
          project: c.project,
          revision: c.revision,
          selectedIds: c.selectedIds
        }), we.designError = ye.message;
      }
      const wt = !!f.retry && k.value?.modified && !D.value && k.value.intent === d, Pe = k.value && !D.value ? JSON.parse(
        JSON.stringify({
          result: k.value,
          tools: w.value,
          usage: P.value,
          round: K.value
        })
      ) : null;
      i.value = "", b.value = !0;
      let Ht = !1;
      r.value = "pending";
      const _a = we.project, Ce = we.origin, Ea = we.selectedIds, Sa = [...p.value];
      Ye(), Ve = Ce.id, R.value = we.baseRevision, D.value = !1, k.value = null, l.value = null, o.value = null, J.value = "", j.value = "", Y.value = "", w.value = [], K.value = 0, P.value = { input: 0, output: 0 }, te.value = d, n.value = !0, s("busy", !0), m.value = "", u.value = "chat", p.value.push({ role: "user", content: wt ? "继续完成上一轮：" + d : d }), Te(), je(), O = new AbortController(), vt = Date.now(), ve.value = 0, clearInterval(ce), ce = setInterval(
        () => ve.value = Math.floor((Date.now() - vt) / 1e3),
        1e3
      );
      try {
        const ye = await Ar({
          project: _a,
          selectedIds: Ea,
          mode: wt ? "refine" : "auto",
          scope: "all",
          prompt: d,
          profileId: H.value,
          model: B.value,
          history: Sa,
          resume: wt,
          designError: we.designError,
          canvasSource: we.continuing ? "pending-draft" : "canvas",
          signal: O.signal,
          onEvent: ba,
          onDraft: async (Le) => {
            xe || c.project.id !== Ce.id || (s("draft", { project: Le, baseRevision: R.value }), await Qe());
          },
          onCheckpoint: (Le) => {
            !xe && c.project.id === Ce.id && wa(Ce, { ...Le, intent: d });
          },
          inspect: async (Le, kt) => (await Qe(), kt?.codeNodeId ? Nr(kt, O.signal) : Dr(Le, { ...kt, signal: O.signal }))
        }), ke = na(we, ye);
        if (xe || c.project.id !== Ce.id) return;
        if (Ye(), ke.kind === "conversation") {
          h = I, X(le), r.value = "conversation", W.value = "complete", M.value = "已回复，画布保持不变", p.value.push({ role: "assistant", content: ke.summary }), i.value = "";
          return;
        }
        h = null, r.value = "design", k.value = { ...ke, intent: d }, l.value = ke.report, Ht = !0, ke.noChange ? (s("draft", null), R.value = -1, await fe, await He("settings", { id: "agent-draft:" + Ce.id, value: null }).catch(() => {
        })) : await bt(Ce, k.value), p.value.push({
          role: "assistant",
          content: ke.summary || (ke.noChange ? "目标已满足，无需修改。" : "设计已完成，检查通过后自动应用。")
        });
      } catch (ye) {
        if (xe || c.project.id !== Ce.id) return;
        Ye(), ye.partial ? (k.value = { ...na(we, ye.partial), intent: d }, l.value = ye.partial.report, await bt(Ce, k.value)) : Pe ? (R.value = le.baseRevision, k.value = Pe.result, l.value = Pe.result.report, o.value = Pe.result.brief, w.value = Pe.tools, P.value = Pe.usage, K.value = Pe.round, s("draft", { project: Pe.result.project, baseRevision: R.value })) : s("draft", null), !ye.partial && !w.value.some((ke) => ot.find((Le) => Le.function.name === ke.name)?.mutates) ? (h = I, X(le), r.value = "conversation") : r.value = "design", j.value = ye.code || "", J.value = O.signal.aborted ? "已停止，完成的部分已保留，可继续完成。" : ye.message, W.value = O.signal.aborted ? "stopped" : "error", M.value = J.value, p.value.push({ role: "assistant", content: J.value });
      } finally {
        i.value = "", clearInterval(ce), n.value = !1, s("busy", !1), Te(), je();
      }
      Ht && !xe && !O.signal.aborted && Oe.value && await Ut(!0);
    }
    function Jt() {
      gt({ retry: !0 });
    }
    async function ka() {
      if (!(!c.undoDesign || be.value !== c.revision)) {
        y.value = !0;
        try {
          await c.undoDesign(be.value), D.value = !1, k.value = null, l.value = null, o.value = null, R.value = -1, M.value = "已撤销本轮，上一版本完整保留", p.value.push({ role: "assistant", content: M.value }), Te();
        } catch (f) {
          J.value = f.message;
        } finally {
          y.value = !1;
        }
      }
    }
    async function Ut(f = !1) {
      if (!Oe.value) return;
      const d = Ve;
      y.value = !0, J.value = "";
      try {
        await c.applyDesign({
          project: k.value.project,
          baseRevision: R.value,
          mode: k.value.mode || "auto"
        }), D.value = !0, await Qe(), be.value = c.revision, R.value = -1, Ye(), await fe, await He("settings", { id: "agent-draft:" + d, value: null }).catch(() => {
        }), M.value = f === !0 ? "已自动应用，可继续修改或撤销本轮操作" : "作品已应用，所有组件仍可继续编辑", s("draft", null);
      } catch (I) {
        J.value = I.message;
      } finally {
        y.value = !1;
      }
    }
    function Ia() {
      n.value || (Ye(), fe.then(() => He("settings", { id: "agent-draft:" + Ve, value: null })).catch(() => {
      }), s("draft", null), k.value = null, l.value = null, o.value = null, J.value = "", j.value = "", Y.value = "", h = null, R.value = -1, W.value = "idle", M.value = "草稿已收起，原稿保持不变");
    }
    async function qt() {
      U.value = !0;
      try {
        await ir(JSON.parse(JSON.stringify(c.project)), { prompt: m.value }), s("notify", "当前项目和本机素材已带入完整服务版");
      } catch (f) {
        s("notify", f.message);
      } finally {
        U.value = !1;
      }
    }
    It(
      () => c.project.id,
      async (f) => {
        if (oe !== f) {
          if (O?.abort(), Xe(), clearTimeout(se), oe = f, y.value) {
            Te();
            return;
          }
          p.value = [], w.value = [], h = null, r.value = "design", o.value = null, P.value = { input: 0, output: 0 }, K.value = 0, W.value = "idle", M.value = "准备好，开始你的下一个作品。", J.value = "", j.value = "", Y.value = "", D.value = !1, be.value = -1, te.value = "", ve.value = 0, y.value || (s("draft", null), k.value = null, l.value = null, R.value = -1);
          try {
            const d = await Ze("settings", "agent-chat:" + f);
            oe === f && (p.value = d?.value || []);
          } catch {
          }
        }
      }
    ), It(B, (f) => {
      H.value && f.trim() && He("settings", { id: "agent-model:" + H.value, value: f.trim() }).catch(
        () => {
        }
      );
    }), It(
      () => c.visible,
      (f) => {
        f && Qe(() => t.value?.focus());
      }
    );
    function yt() {
      try {
        const f = JSON.parse(sessionStorage.getItem("astra:agent-intent") || "null");
        f && (m.value = f.prompt, sessionStorage.removeItem("astra:agent-intent"));
      } catch {
      }
    }
    async function bt(f, d) {
      const I = {
        id: "agent-draft:" + f.id,
        value: {
          result: d,
          baseProject: Dt(f),
          mode: d.mode || "auto",
          lastPrompt: te.value,
          tools: w.value.slice(-40).map((le) => ({
            ...le,
            args: _e(le.args, 0, 600),
            result: _e(le.result, 0, 1e3)
          })),
          usage: P.value,
          round: K.value
        }
      };
      fe = fe.catch(() => {
      }).then(() => He("settings", JSON.parse(JSON.stringify(I))));
      try {
        await fe;
      } catch {
        Y.value = "本机草稿存储不可用，请在关闭页面前应用或导出作品。";
      }
    }
    return xa(async () => {
      window.addEventListener("astra:agent-intent", yt), window.addEventListener("pagehide", Xe), yt(), Ke();
      try {
        const f = oe, d = await Ze("settings", "agent-chat:" + f);
        if (oe !== f) return;
        p.value.length || (p.value = d?.value || []), te.value = [...p.value].reverse().find((le) => le.role === "user")?.content || "";
        const I = await Ze("settings", "agent-draft:" + f);
        if (oe !== f) return;
        if (I?.value?.result) {
          Ve = f, te.value = I.value.lastPrompt || te.value, k.value = I.value.result, l.value = k.value.report, o.value = k.value.brief, w.value = I.value.tools || [], P.value = I.value.usage || k.value.tokens || { input: 0, output: 0 }, K.value = I.value.round || k.value.rounds || 0;
          let le = !1;
          try {
            le = Dt(c.project) === Dt(JSON.parse(I.value.baseProject));
          } catch {
          }
          R.value = le ? c.revision : -2, le ? s("draft", { project: k.value.project, baseRevision: R.value }) : J.value = "已恢复上次草稿，但原项目已经变化，请重新生成以保留手动修改", M.value = k.value.interrupted ? "已恢复执行进度，可继续完成" : "已恢复上次生成的草稿";
        }
      } catch {
      }
    }), Oa(() => {
      window.removeEventListener("astra:agent-intent", yt), window.removeEventListener("pagehide", Xe), Xe(), clearInterval(ce), xe = !0, cancelAnimationFrame(g), O?.abort(), clearTimeout(se), V.value.apiKey = "";
    }), (f, d) => De((C(), N("aside", Rr, [
      _("header", Tr, [
        _("span", Lr, [
          ae(z(Et), {
            size: 18,
            "stroke-width": 1.5
          })
        ]),
        d[17] || (d[17] = _("div", null, [
          _("strong", null, "Astra Copilot"),
          _("small", null, "让想法成为作品")
        ], -1)),
        _("button", {
          class: "aa-icon",
          "aria-label": "关闭智能体面板",
          onClick: d[0] || (d[0] = (I) => s("close"))
        }, [
          ae(z(Kt), { size: 17 })
        ])
      ]),
      _("nav", zr, [
        (C(!0), N(de, null, Re([
          { id: "chat", name: "对话", icon: z(Et) },
          { id: "settings", name: "模型设置", icon: z(Ya) }
        ], (I) => (C(), N("button", {
          key: I.id,
          class: We({ active: u.value === I.id }),
          onClick: (le) => u.value = I.id
        }, [
          (C(), Me(_t(I.icon), { size: 13 })),
          $(ne(I.name), 1)
        ], 10, Jr))), 128))
      ]),
      _("div", {
        ref_key: "content",
        ref: x,
        class: "aa-content",
        onScroll: Be
      }, [
        u.value === "chat" ? (C(), N(de, { key: 0 }, [
          p.value.length ? re("", !0) : (C(), N("div", Ur, [
            d[18] || (d[18] = _("span", { class: "aa-eyebrow" }, "YOUR CREATIVE PARTNER", -1)),
            d[19] || (d[19] = _("h2", null, [
              $("从一个想法开始，"),
              _("br"),
              $("让数据拥有形状。")
            ], -1)),
            d[20] || (d[20] = _("p", null, "描述你想要的作品，或继续修改当前画布。", -1)),
            _("div", qr, [
              (C(), N(de, null, Re(me, (I) => _("button", {
                key: I.label,
                onClick: (le) => ya(I)
              }, [
                _("span", null, [
                  ae(z(Et), { size: 12 }),
                  $(ne(I.label), 1)
                ]),
                ae(z(xt), { size: 13 })
              ], 8, Hr)), 64))
            ])
          ])),
          (C(!0), N(de, null, Re(p.value, (I, le) => (C(), N("div", {
            key: le,
            class: We(["aa-message", I.role])
          }, [
            _("span", Fr, ne(I.role === "user" ? "你" : "Astra"), 1),
            I.role === "assistant" ? (C(), Me(ia, {
              key: 0,
              content: I.content
            }, null, 8, ["content"])) : (C(), N("p", Wr, ne(I.content), 1))
          ], 2))), 128)),
          n.value ? (C(), N("div", Gr, [
            d[22] || (d[22] = _("span", { class: "aa-message-author" }, "Astra", -1)),
            i.value ? (C(), Me(ia, {
              key: 0,
              content: i.value,
              streaming: !0
            }, null, 8, ["content"])) : (C(), N("div", Vr, [...d[21] || (d[21] = [
              _("i", null, null, -1),
              _("i", null, null, -1),
              _("i", null, null, -1)
            ])]))
          ])) : re("", !0),
          !n.value && k.value ? (C(), N("div", $r, [
            D.value ? (C(), N(de, { key: 0 }, [
              _("span", null, [
                ae(z(Xa), { size: 12 }),
                d[23] || (d[23] = $("已应用", -1))
              ]),
              _("button", {
                disabled: !e.undoDesign || y.value || be.value !== e.revision,
                onClick: ka
              }, [
                ae(z(Qa), { size: 12 }),
                d[24] || (d[24] = $("撤销本轮 ", -1))
              ], 8, Br)
            ], 64)) : k.value.modified ? (C(), N(de, { key: 1 }, [
              Oe.value ? (C(), N("button", {
                key: 0,
                disabled: y.value,
                onClick: Ut
              }, "应用到画布", 8, Kr)) : re("", !0),
              k.value.interrupted || l.value?.errors?.length ? (C(), N("button", {
                key: 1,
                disabled: y.value || $e.value,
                onClick: Jt
              }, " 继续完成", 8, Yr)) : re("", !0),
              _("button", { onClick: Ia }, "收起草稿")
            ], 64)) : re("", !0)
          ])) : re("", !0),
          !n.value && $e.value && k.value?.modified && !D.value ? (C(), N("p", Xr, " 画布已有手动修改，请重新提出修改要求，以保留最新内容。 ")) : re("", !0),
          !n.value && J.value && !k.value ? (C(), N("div", Qr, [
            _("button", { onClick: Jt }, "重试本轮"),
            j.value.startsWith("PROVIDER_") ? (C(), N("button", {
              key: 0,
              onClick: d[1] || (d[1] = (I) => u.value = "settings")
            }, " 检查模型设置 ")) : re("", !0)
          ])) : re("", !0)
        ], 64)) : (C(), N(de, { key: 1 }, [
          d[45] || (d[45] = _("div", { class: "aa-section-intro" }, [
            _("span", { class: "aa-eyebrow" }, "MODEL CONNECTION"),
            _("h3", null, "选择你的创作引擎。"),
            _("p", null, "国内外模型与自定义兼容接口。默认使用 OpenRouter / Claude Haiku 5.5。")
          ], -1)),
          z(et) ? (C(), N("div", Zr, [
            ae(z(St), { size: 19 }),
            d[25] || (d[25] = _("strong", null, "模型密钥由服务端保管", -1)),
            d[26] || (d[26] = _("p", null, " GitHub Pages 提供完整编辑能力。智能创作需要 Worker 服务；可携带当前作品与本机素材进入完整服务版。 ", -1)),
            _("button", {
              class: "aa-primary",
              disabled: U.value,
              onClick: qt
            }, [
              $(ne(U.value ? "正在传递项目…" : "携带项目打开智能创作"), 1),
              ae(z(xt), { size: 13 })
            ], 8, en)
          ])) : z(lt) ? Q.value?.signInRequired ? (C(), N("div", an, [
            ae(z(or), { size: 19 }),
            d[30] || (d[30] = _("strong", null, "登录后连接你的模型", -1)),
            d[31] || (d[31] = _("p", null, " 默认模型仅向工作空间所有者开放。其他用户可以配置自己的 API Key，密钥在服务端加密保存。 ", -1)),
            _("a", {
              class: "aa-primary",
              href: Q.value.signInUrl,
              target: "_top"
            }, [
              d[29] || (d[29] = $("登录并继续 ", -1)),
              ae(z(xt), { size: 13 })
            ], 8, rn),
            _("button", {
              class: "aa-text-button",
              onClick: Ke
            }, "已登录，刷新连接")
          ])) : pe.value ? (C(), N("div", jn, [
            ae(z(dt), {
              class: "spin",
              size: 20
            }),
            d[44] || (d[44] = $("正在读取安全配置…", -1))
          ])) : (C(), N(de, { key: 3 }, [
            _("label", nn, [
              d[32] || (d[32] = $("模型配置", -1)),
              De(_("select", {
                "onUpdate:modelValue": d[2] || (d[2] = (I) => H.value = I),
                disabled: n.value || S.value,
                "aria-label": "模型配置",
                onChange: Ue
              }, [
                Q.value?.profiles?.length ? re("", !0) : (C(), N("option", sn, "请添加模型配置")),
                (C(!0), N(de, null, Re(Q.value?.profiles || [], (I) => (C(), N("option", {
                  key: I.id,
                  value: I.id
                }, ne(I.name) + " · " + ne(z(Ot)(I.provider)?.name), 9, ln))), 128))
              ], 40, on), [
                [Ft, H.value]
              ])
            ]),
            ue.value ? (C(), N("div", dn, [
              _("span", null, [
                ae(z(St), { size: 11 }),
                $(ne(ue.value.managed ? "工作空间运行时 Secret" : "服务端 AES-GCM 加密"), 1)
              ]),
              ue.value.managed ? re("", !0) : (C(), N("button", {
                key: 0,
                disabled: n.value,
                onClick: d[3] || (d[3] = (I) => zt(ue.value))
              }, " 编辑", 8, cn)),
              ue.value.managed ? re("", !0) : (C(), N("button", {
                key: 1,
                class: "aa-icon",
                disabled: n.value,
                "aria-label": "删除模型配置",
                onClick: ha
              }, [
                ae(z(Za), { size: 12 })
              ], 8, un))
            ])) : re("", !0),
            _("label", pn, [
              d[33] || (d[33] = $("模型 ID ", -1)),
              _("div", fn, [
                De(_("input", {
                  "onUpdate:modelValue": d[4] || (d[4] = (I) => B.value = I),
                  disabled: n.value,
                  "aria-label": "模型 ID",
                  list: "aa-model-list",
                  placeholder: "选择或填写模型 ID"
                }, null, 8, mn), [
                  [qe, B.value]
                ]),
                _("button", {
                  disabled: n.value || S.value || !H.value,
                  "aria-label": "刷新模型列表",
                  onClick: va
                }, [
                  ae(z(sr), { size: 13 })
                ], 8, hn)
              ]),
              _("datalist", vn, [
                (C(!0), N(de, null, Re(G.value, (I) => (C(), N("option", {
                  key: I.id,
                  value: I.id
                }, ne(I.name), 9, gn))), 128))
              ]),
              d[34] || (d[34] = _("small", null, "可刷新厂商模型列表，也可手动输入。", -1))
            ]),
            _("button", {
              class: "aa-outline aa-wide",
              disabled: n.value || S.value || !H.value || !B.value,
              onClick: ga
            }, [
              (C(), Me(_t(S.value ? z(dt) : z(er)), {
                class: We({ spin: S.value }),
                size: 13
              }, null, 8, ["class"])),
              $(ne(S.value ? "正在连接…" : "测试连接与工具调用"), 1)
            ], 8, yn),
            ie.value ? (C(), N("p", {
              key: 1,
              class: We(["aa-connection", { failed: !ie.value.ok }])
            }, [
              (C(), Me(_t(ie.value.ok ? z(tr) : z(Yt)), { size: 14 })),
              $(ne(ie.value.message), 1)
            ], 2)) : re("", !0),
            _("button", {
              class: "aa-new-profile",
              disabled: n.value,
              onClick: d[5] || (d[5] = (I) => zt())
            }, [
              ae(z(ar), { size: 14 }),
              d[35] || (d[35] = $("添加其他厂商或自定义接口 ", -1))
            ], 8, bn),
            Ee.value ? (C(), N("form", {
              key: 2,
              class: "aa-profile-form",
              onSubmit: Wt(ma, ["prevent"])
            }, [
              _("div", null, [
                _("strong", null, ne(V.value.id ? "编辑模型配置" : "新的模型连接"), 1),
                _("button", {
                  type: "button",
                  "aria-label": "关闭模型表单",
                  onClick: d[6] || (d[6] = (I) => {
                    Ee.value = !1, V.value.apiKey = "";
                  })
                }, [
                  ae(z(Kt), { size: 14 })
                ])
              ]),
              _("label", wn, [
                d[36] || (d[36] = $("模型厂商", -1)),
                De(_("select", {
                  "onUpdate:modelValue": d[7] || (d[7] = (I) => V.value.provider = I),
                  "aria-label": "模型厂商",
                  onChange: fa
                }, [
                  (C(!0), N(de, null, Re(z(ca), (I) => (C(), N("option", {
                    key: I.id,
                    value: I.id
                  }, ne(I.name) + " · " + ne(I.region), 9, kn))), 128))
                ], 544), [
                  [Ft, V.value.provider]
                ])
              ]),
              _("label", In, [
                d[37] || (d[37] = $("连接名称", -1)),
                De(_("input", {
                  "onUpdate:modelValue": d[8] || (d[8] = (I) => V.value.name = I),
                  "aria-label": "连接名称",
                  maxlength: "60",
                  placeholder: "我的创作模型"
                }, null, 512), [
                  [qe, V.value.name]
                ])
              ]),
              _("label", _n, [
                d[38] || (d[38] = $("API Base URL", -1)),
                De(_("input", {
                  "onUpdate:modelValue": d[9] || (d[9] = (I) => V.value.baseUrl = I),
                  "aria-label": "API Base URL",
                  required: "",
                  type: "url",
                  placeholder: "https://…/v1"
                }, null, 512), [
                  [qe, V.value.baseUrl]
                ])
              ]),
              _("label", En, [
                d[39] || (d[39] = $("模型 ID", -1)),
                De(_("input", {
                  "onUpdate:modelValue": d[10] || (d[10] = (I) => V.value.model = I),
                  "aria-label": "新配置模型 ID",
                  required: "",
                  maxlength: "180"
                }, null, 512), [
                  [qe, V.value.model]
                ])
              ]),
              _("label", Sn, [
                d[40] || (d[40] = $("API Key", -1)),
                De(_("input", {
                  "onUpdate:modelValue": d[11] || (d[11] = (I) => V.value.apiKey = I),
                  "aria-label": "API Key",
                  type: "password",
                  autocomplete: "off",
                  spellcheck: "false",
                  placeholder: V.value.id ? "留空保留已保存的密钥" : "仅发送到服务端加密保存"
                }, null, 8, xn), [
                  [qe, V.value.apiKey]
                ]),
                d[41] || (d[41] = _("small", null, "密钥不会写入项目、导出包或浏览器持久存储。更换接口后需重新填写。", -1))
              ]),
              _("button", {
                class: "aa-primary aa-wide",
                disabled: S.value
              }, [
                S.value ? (C(), Me(z(dt), {
                  key: 0,
                  class: "spin",
                  size: 13
                })) : re("", !0),
                d[42] || (d[42] = $("加密保存连接 ", -1))
              ], 8, On)
            ], 32)) : re("", !0),
            d[43] || (d[43] = _("p", { class: "aa-settings-foot" }, " 连接其他厂商时使用该厂商的密钥。OpenRouter 的模型也可以来自国内外不同提供方。模型需支持函数工具调用。 ", -1))
          ], 64)) : (C(), N("div", tn, [
            ae(z(St), { size: 19 }),
            d[27] || (d[27] = _("strong", null, "纯前端本地独立模式", -1)),
            d[28] || (d[28] = _("p", null, [
              $(" 大模型 API Key 校验、AES 加密存储与流式工具执行依赖独立后端 "),
              _("code", null, "big-screen-astra-pro-server"),
              $("。如需使用智能创作，请启动后端并在前端 "),
              _("code", null, ".env.local"),
              $(" 中设置 "),
              _("code", null, "VITE_ENABLE_BACKEND=true"),
              $("。 ")
            ], -1))
          ])),
          Z.value ? (C(), N("p", Cn, [
            ae(z(Yt), { size: 13 }),
            $(ne(Z.value), 1)
          ])) : re("", !0)
        ], 64))
      ], 544),
      u.value === "chat" ? (C(), N("footer", Dn, [
        b.value ? re("", !0) : (C(), N("button", {
          key: 0,
          class: "aa-jump-latest",
          onClick: d[12] || (d[12] = (I) => je(!0))
        }, " 查看最新回复 ↓ ")),
        _("div", An, [
          De(_("textarea", {
            ref_key: "input",
            ref: t,
            "onUpdate:modelValue": d[13] || (d[13] = (I) => m.value = I),
            disabled: y.value,
            "aria-label": "描述你想要的大屏",
            rows: "2",
            maxlength: "3000",
            placeholder: "描述想法，或修改当前作品…",
            onInput: st,
            onKeydown: d[14] || (d[14] = ja(Wt((I) => !I.isComposing && (I.preventDefault(), !n.value && gt()), ["exact"]), ["enter"]))
          }, null, 40, Nn), [
            [qe, m.value]
          ]),
          _("div", null, [
            _("button", {
              class: "aa-model-chip",
              onClick: d[15] || (d[15] = (I) => u.value = "settings")
            }, [
              d[46] || (d[46] = _("span", null, null, -1)),
              $(ne(z(et) ? "连接智能服务" : B.value === z(Fe) ? "Claude Haiku 5.5" : B.value || "选择模型"), 1),
              ae(z(rr), { size: 10 })
            ]),
            n.value ? (C(), N("button", {
              key: 0,
              class: "aa-send aa-stop",
              "aria-label": "停止生成",
              onClick: d[16] || (d[16] = (I) => z(O)?.abort())
            }, [
              ae(z(lr), {
                size: 12,
                fill: "currentColor"
              })
            ])) : (C(), N("button", {
              key: 1,
              class: "aa-send",
              disabled: y.value || pe.value || !m.value.trim() || U.value,
              "aria-label": "开始智能创作",
              onClick: gt
            }, [
              U.value ? (C(), Me(z(dt), {
                key: 0,
                class: "spin",
                size: 16
              })) : (C(), Me(z(nr), {
                key: 1,
                size: 17
              }))
            ], 8, Pn))
          ])
        ]),
        _("small", null, ne(pe.value ? "正在连接模型…" : e.selectedIds.length ? "已选 " + e.selectedIds.length + " 项 · Enter 发送" : "Enter 发送 · Shift + Enter 换行"), 1)
      ])) : re("", !0)
    ], 512)), [
      [Ca, e.visible]
    ]);
  }
};
export {
  Fn as default
};
