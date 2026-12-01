import { ref as L, computed as We, openBlock as C, createElementBlock as N, normalizeClass as Fe, Fragment as de, renderList as Re, toDisplayString as ne, createTextVNode as $, createCommentVNode as re, watch as wt, nextTick as Xe, onMounted as Sa, onBeforeUnmount as xa, withDirectives as De, createElementVNode as I, createVNode as ae, unref as U, createBlock as Me, resolveDynamicComponent as kt, vModelSelect as Ht, vModelText as Je, withModifiers as Ft, withKeys as Oa, vShow as ja } from "vue";
import { g as tt, a4 as Dt, a5 as ft, k as ia, h as oa, a6 as At, a7 as Nt, a8 as rt, _ as ct, $ as sa, I as la, a9 as Ca, Q as Ae, U as Wt, aa as Da, T as Aa, O as Vt, R as Gt, ab as Na, ac as Pa, Y as Ma, b as Ra, n as Ta, ad as $t, S as La, L as Ua, a2 as za, H as Ja, ae as Qe, af as qe, ag as Ze, ah as st } from "./context-DoCWroS7.js";
import { S as qa, F as Ha } from "./api-DRLwfxl7.js";
import { b as Fa } from "./compiler-BIoVwDM2.js";
import { m as Wa } from "./ui-themes-IJz7m062.js";
import { r as Ne, h as Va, d as Ga, b as $a } from "./ScreenPlayer-Bw5lWU4C.js";
import { w as It, x as Ba, a as Ka, R as Ya, y as _t, T as Xa, L as lt, P as Qa, z as Za, B as Bt, b as er, h as tr, J as ar, N as rr } from "./editor-C2WMBJuA.js";
import { c as Pt, X as Kt, A as Et } from "./geography-BWtv032C.js";
const nr = Pt("KeyRoundIcon", [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
]);
const ir = Pt("RefreshCwIcon", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const or = Pt("SquareIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]), He = "anthropic/claude-haiku-5.5", da = [
  {
    id: "openrouter",
    name: "OpenRouter",
    region: "全球",
    baseUrl: "https://openrouter.ai/api/v1",
    protocol: "openai",
    model: He,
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
], St = (e) => da.find((a) => a.id === e);
function sr(e = "") {
  const a = "(?:English|Chinese|Japanese|German|French|Spanish|Korean|Italian|Portuguese|Russian|Arabic|Hindi|中文|汉语|英文|英语|日文|日语|德文|德语|法文|法语|西班牙语|韩文|韩语|俄语|阿拉伯语)", c = new RegExp(
    "(?:reply|respond|answer|write|translate)[^\\n.!?。！？]{0,60}\\b(?:in|into|to)\\s+" + a + "\\b|(?:用|使用|改用|翻译成|翻译为)\\s*" + a + "(?:回复|回答|解释|输出|撰写|翻译)?",
    "i"
  ), s = e.match(c)?.[0] || "";
  return s && !/Chinese|中文|汉语/i.test(s) ? "follow-user" : "zh-CN";
}
async function lr(e, a, { signal: c, maxBytes: s = 2 * 1024 * 1024 } = {}) {
  if (!e) throw Object.assign(Error("流式响应为空"), { code: "STREAM_INCOMPLETE" });
  const u = e.getReader(), m = new TextDecoder();
  let p = "", g = 0, b = !1;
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
  }, i = () => u.cancel().catch(() => {
  });
  c?.addEventListener("abort", i, { once: !0 });
  try {
    for (; ; ) {
      if (c?.aborted) throw new DOMException("Aborted", "AbortError");
      const { value: y, done: W } = await u.read();
      if (c?.aborted) throw new DOMException("Aborted", "AbortError");
      if (W) {
        if (p += m.decode(), await l() === !1) {
          b = !0;
          break;
        }
        p.trim() && await o(p), b = !0;
        break;
      }
      if (g += y.byteLength, g > s)
        throw Object.assign(Error("模型响应过大，请减少单次输出"), {
          code: "PROVIDER_RESPONSE_TOO_LARGE",
          status: 502
        });
      if (p += m.decode(y, { stream: !0 }), await l() === !1) {
        b = !0, await u.cancel();
        break;
      }
    }
  } finally {
    c?.removeEventListener("abort", i), b || await u.cancel().catch(() => {
    }), u.releaseLock();
  }
}
async function dr(e, { onDelta: a = () => {
}, onReset: c = () => {
}, signal: s } = {}) {
  let u, m = !1;
  if (await lr(
    e.body,
    ({ event: p, data: g }) => {
      let b;
      try {
        b = JSON.parse(g);
      } catch {
        throw Object.assign(Error("流式回复格式无效"), { code: "STREAM_INVALID" });
      }
      if (p === "delta" && a(b.text || ""), p === "reset" && c(), p === "error")
        throw Object.assign(Error(b.error || "模型连接中断"), {
          code: b.code || "STREAM_ERROR",
          status: b.status || 502
        });
      if (p === "done")
        return u = b, m = !0, !1;
    },
    { signal: s }
  ), !m || !u?.message)
    throw Object.assign(Error("回复连接中断，已完成的草稿已保留，可继续完成"), {
      code: "STREAM_INCOMPLETE",
      status: 502
    });
  return u;
}
const _ = (e, a = 160) => ({ type: "string", description: e, maxLength: a }), v = (e, a) => ({ type: "number", minimum: e, maximum: a }), T = (e) => ({ type: "string", enum: e }), A = (e, a = []) => ({
  type: "object",
  properties: e,
  required: a,
  additionalProperties: !1
}), ee = (e, a = 80) => ({ type: "array", items: e, maxItems: a }), Ie = { type: "boolean" }, Mt = A({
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
}), nt = A({
  x: v(-15360, 30720),
  y: v(-8640, 17280),
  w: v(20, 30720),
  h: v(20, 17280),
  rotation: v(-360, 360)
}), cr = ["title", "subtitle", "showTitle"], ur = [
  "legend",
  "grid",
  "smooth",
  "seriesName",
  "secondaryName",
  "chartDesign",
  "chartPalette",
  "centerLabel",
  "centerValue"
], dt = [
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
], pr = {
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
  scene: dt,
  globe: [...dt, "surfaceColor"],
  model: dt,
  map: [
    ...dt,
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
}, fr = {
  sceneEnvironment: A({
    sky: T(At.map((e) => e.id)),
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
  geoRegion: _("all 或数据中的省份英文名称，如 Zhejiang Province；中国也支持省份中文简称", 100),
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
  url: _("素材 URL，优先使用已登记的 assetId", 2048),
  assetId: _("当前素材库中的 ID", 100)
};
function Yt(e) {
  const a = tt.find((u) => u.type === e);
  if (!a) throw Error("未知组件：" + e);
  const c = ia(e), s = e === "header" ? [] : [...cr, ...oa.includes(e) ? ur : pr[e] || []];
  return {
    type: e,
    name: a.name,
    description: a.description,
    props: A(
      Object.fromEntries(
        s.map((u) => [
          u,
          fr[u] || (typeof c.props[u] == "boolean" ? Ie : typeof c.props[u] == "number" ? v(-1e4, 1e4) : _(u, u === "text" ? 1e3 : 160))
        ])
      )
    ),
    style: Mt,
    layout: nt,
    ...e === "header" ? {
      tool: "configure_header",
      patch: ca,
      note: "Header 标题使用 patch.title；不可通过 update_widgets.props 修改。"
    } : {}
  };
}
const mr = A({
  name: _("图层名称", 60),
  layout: nt,
  style: Mt,
  props: {
    type: "object",
    description: "先查询组件 schema，只允许该组件支持的字段；Header 请使用 configure_header",
    maxProperties: 35
  }
}), hr = A({ x: v(0, 1600), y: v(0, 600) }, ["x", "y"]), ca = A({
  title: _("主标题"),
  subtitle: _("副标题"),
  fontSize: v(16, 80),
  fontFamily: T(["sans-serif", "PingFang SC", "Microsoft YaHei", "monospace", "serif"]),
  fontWeight: { type: "number", enum: [300, 400, 500, 600, 700] },
  letterSpacing: v(0, 24),
  titleX: v(0, 1600),
  titleY: v(0, 600),
  titleColor: _("六位 HEX 颜色", 7),
  accent: _("副标题颜色", 7),
  titleGradient: Ie,
  titleGradientTo: _("渐变终点", 7),
  textGlow: v(0, 20),
  subtitleSize: v(6, 24),
  subtitleSpacing: v(0, 12),
  subtitleOffset: v(12, 100),
  subtitleOpacity: v(0, 1),
  bgColor: _("底色", 7),
  bgOpacity: v(0, 1),
  fit: T(["stretch", "contain", "cover"])
}), ua = { type: ["string", "number", "boolean", "null"] }, vr = { type: "object", maxProperties: 30, additionalProperties: ua }, Xt = {
  ...A({
    preset: T(rt.map((e) => e.id)),
    color: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
    metalness: v(0, 1),
    roughness: v(0, 1),
    opacity: v(0.05, 1),
    emissive: v(0, 3),
    texture: T(Nt.map((e) => e.id)),
    textureRepeat: { ...ee(v(0.1, 64), 2), minItems: 2 },
    textureRotation: v(-180, 180)
  }),
  description: "original 恢复模型原材质，不应用颜色等覆盖参数；修改外观请显式选择其他 preset，例如 graphite 金属、glass 玻璃、hologram 全息。切换 preset 会应用新预设默认参数，再叠加本次显式传入的参数；同一 preset 内为增量修改。"
}, F = (e, a, c, s = !1) => ({
  type: "function",
  function: { name: e, description: a, parameters: c },
  mutates: s
}), it = [
  F(
    "get_project_context",
    "读取草稿概览、真实组件 ID、选中对象与约束；full 包含预设与素材。用户消息已有 currentContext 时无需重复读取，不能猜测 ID。",
    A({ detail: T(["summary", "full"]) })
  ),
  F(
    "get_component_schema",
    "查询某种组件的可编辑 props、style、layout 字段和范围。",
    A({ type: T(tt.map((e) => e.type)) }, ["type"])
  ),
  F(
    "get_widget",
    "读取一个组件的可编辑配置、静态数据样例及 Header / 场景对象。",
    A({ id: _("组件 ID", 100) }, ["id"])
  ),
  F(
    "query_widgets",
    "按名称、标题或类型查询组件；可批量读取指定 ID 的样式、字段和配置。代码只返回文件清单，精确源码用 read_code_file。",
    A(
      {
        query: _("名称或标题关键词", 100),
        type: T(tt.map((e) => e.type)),
        ids: ee(_("ID", 100), 40),
        offset: v(0, 200),
        limit: v(1, 50)
      },
      []
    )
  ),
  F(
    "get_scene_state",
    "读取已有场景的完整对象、材质、动画、标签、相机与代码文件清单，避免猜测对象参数。",
    A({ id: _("场景组件 ID", 100) }, ["id"])
  ),
  F(
    "inspect_runtime",
    "等待画布准备并读取指定组件的实际渲染、数据状态与字段样例。不会额外请求外部数据或声称截图审美评估。",
    A({ ids: ee(_("ID", 100), 40), waitMs: v(0, 5e3) })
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
        title: _("本轮设计目标", 80),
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
        style: _("视觉语言", 200),
        objectives: ee(_("可检查的具体目标", 120), 8),
        targetIds: ee(_("仅允许编辑的组件 ID；局部修改时提供", 100), 80),
        removeIds: ee(_("本轮明确需要删除的原有组件 ID", 100), 40),
        checks: ee(
          A(
            {
              kind: T(["count", "exists", "title", "prop"]),
              id: _("组件 ID，count 无需填写", 100),
              key: _("props 字段，prop 时填写", 80),
              value: {
                ...ua,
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
        name: _("作品名称", 80),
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
      name: _("名称", 80),
      theme: T(["midnight", "glacier", "violet", "amber", "jade", "paper"]),
      background: A({
        type: T(["mesh", "stars", "bokeh", "grid", "lines", "plain"]),
        color: _("HEX 背景颜色", 7),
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
    A({ type: T(tt.map((e) => e.type)), name: _("名称", 60), layout: nt }, [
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
          A({ id: _("真实组件 ID", 100), changes: mr }, ["id", "changes"]),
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
        items: ee(A({ id: _("ID", 100), layout: nt }, ["id", "layout"]), 60),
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
        ids: { ...ee(_("ID", 100), 20), minItems: 1 },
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
    A({ ids: ee(_("ID", 100), 40) }, ["ids"]),
    !0
  ),
  F(
    "set_static_data",
    "为图表、指标和列表设置静态 JSON 数据，明确作为演示数据；配置字段映射。",
    A(
      {
        id: _("ID", 100),
        rows: ee(vr, 500),
        fields: A({ name: _("字段", 60), value: _("字段", 60), secondary: _("字段", 60) })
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
        id: _("ID", 100),
        kind: T(["http", "websocket"]),
        url: _("公开 HTTPS/WSS URL 或 /api/examples/metrics", 2048),
        path: _("响应数组路径", 120),
        poll: v(5, 86400),
        method: T(["GET", "POST"]),
        maxRows: v(1, 2e3),
        fields: A({ name: _("字段", 60), value: _("字段", 60), secondary: _("字段", 60) })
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
        id: _("Header 组件 ID", 100),
        presetId: _("背景预设 ID", 60),
        patch: ca,
        backgroundOpacity: v(0, 1),
        effect: _("效果 ID", 30),
        duration: v(1, 20),
        lines: ee(
          A(
            {
              id: _("光轨 ID", 80),
              color: _("HEX", 7),
              width: v(0.3, 8),
              glow: v(0, 20),
              opacity: v(0.1, 1),
              mirror: Ie,
              visible: Ie,
              effect: _("效果", 30),
              points: { ...ee(hr, 200), minItems: 2 }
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
        id: _("场景组件 ID", 100),
        objects: ee(
          {
            type: "object",
            properties: { material: Xt },
            description: `kind:preset|model|label; preset:${Dt.map((e) => e.id).join("|")}; modelPreset:${ft.map((e) => e.id).join("|")}; position:[x,y,z]; material:{preset,color,metalness,roughness,opacity,emissive,texture,textureRepeat:[u,v],textureRotation}; label:{title,description,status,rows:[{label,value,unit}]}. ground 为可配置纹理的地面，mountains 为远山。`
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
        id: _("场景 ID", 100),
        updates: ee(
          A(
            {
              objectId: _("场景对象 ID", 100),
              changes: { type: "object", properties: { material: Xt } }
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
      { id: _("场景组件 ID", 100), objectIds: { ...ee(_("对象 ID", 100), 32), minItems: 1 } },
      ["id", "objectIds"]
    ),
    !0
  ),
  F(
    "configure_events",
    "配置图表、列表与 POI 的点击/悬浮联动。目标必须是草稿中的真实组件。",
    A(
      {
        id: _("ID", 100),
        events: ee(
          A(
            {
              on: T(["click", "hover"]),
              action: T(["filter", "refresh", "toggle", "drill"]),
              target: _("目标 ID 或 *", 100),
              key: _("字段", 60),
              value: _("值或 $name / $value", 160)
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
    A({ id: _("组件 ID", 100) }, ["id"])
  ),
  F(
    "read_code_file",
    "按行读取代码文件以便精确修改，默认返回前 180 行。",
    A(
      {
        id: _("组件 ID", 100),
        path: _("工作区相对文件路径", 160),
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
        id: _("组件 ID", 100),
        files: ee(
          A({ path: _("相对路径", 160), content: _("完整源代码", 6e4) }, [
            "path",
            "content"
          ]),
          20
        ),
        entry: _("JS 入口路径，默认 main.js", 160),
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
        id: _("组件 ID", 100),
        path: _("相对路径", 160),
        oldText: _("唯一旧文本", 6e4),
        newText: _("替换文本", 6e4),
        expectedHash: _("可选的工作区版本约束", 30)
      },
      ["id", "path", "oldText", "newText"]
    ),
    !0
  ),
  F(
    "delete_code_file",
    "从组件代码工作区删除文件；有检查点可回滚。之后必须重新 run_code 验证引用。",
    A({ id: _("组件 ID", 100), path: _("相对路径", 160) }, ["id", "path"]),
    !0
  ),
  F(
    "run_code",
    "编译和运行当前文件，接回实际画布；返回 JS/GLSL 诊断、运行状态与性能。失败保留上次成功画面，依据具体错误 edit_code_file 后重试。",
    A({ id: _("组件 ID", 100) }, ["id"]),
    !0
  ),
  F(
    "restore_code_checkpoint",
    "恢复一个文件检查点，保留其他组件；恢复后 run_code 验证。",
    A({ id: _("组件 ID", 100), checkpointId: _("检查点 ID", 100) }, ["id", "checkpointId"]),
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
it.map(({ type: e, function: a }) => ({ type: e, function: a }));
function at(e, a, c = "参数") {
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
    a.items && e.forEach((m, p) => at(m, a.items, c + "[" + p + "]"));
  }
  if (u === "object") {
    if (!e || Object.keys(e).length > (a.maxProperties ?? 100))
      throw Error(c + " 对象字段过多");
    for (const m of a.required || []) if (!(m in e)) throw Error(c + " 缺少 " + m);
    for (const [m, p] of Object.entries(e)) {
      if (["__proto__", "constructor", "prototype"].includes(m)) throw Error("不支持的字段");
      if (a.properties?.[m]) at(p, a.properties[m], c + "." + m);
      else {
        if (a.additionalProperties === !1) throw Error(c + " 不支持字段 " + m);
        typeof a.additionalProperties == "object" && at(p, a.additionalProperties, c + "." + m);
      }
    }
  }
}
const xt = new Set(
  it.filter((e) => !e.mutates).map((e) => e.function.name)
), Ct = (e, a) => e === a || JSON.stringify(e) === JSON.stringify(a), Ot = (e) => ({ id: e.id, type: e.type, name: e.name }), gr = {
  layout: ["x", "y", "w", "h", "rotation", "visible", "group"],
  content: ["name", "props"],
  style: ["style"],
  data: ["data"],
  interactions: ["events"]
}, Qt = (e, a) => {
  if (e !== "props" || !a?.codeWorkspace) return a;
  const { activation: c, checkpoints: s, ...u } = a.codeWorkspace;
  return { ...a, codeWorkspace: u };
};
function et(e, a) {
  const c = e.id !== a.id, s = new Map((c ? [] : e.nodes).map((o) => [o.id, o])), u = new Map(a.nodes.map((o) => [o.id, o])), m = [], p = [], g = [];
  for (const o of a.nodes) {
    const l = s.get(o.id);
    if (!l) {
      m.push(Ot(o));
      continue;
    }
    if (l === o) continue;
    const i = Object.entries(gr).filter(([, y]) => y.some((W) => !Ct(Qt(W, l[W]), Qt(W, o[W])))).map(([y]) => y);
    i.length && p.push({ ...Ot(o), fields: i });
  }
  if (!c) for (const o of e.nodes) u.has(o.id) || g.push(Ot(o));
  const b = [
    "name",
    "width",
    "height",
    "theme",
    "fit",
    "background",
    "filters",
    "variables",
    "assets"
  ].filter((o) => !Ct(e[o], a[o]));
  return {
    changed: e.id !== a.id || !!(m.length + p.length + g.length + b.length),
    createdProject: c,
    added: m,
    updated: p,
    removed: g,
    settings: b,
    retained: a.nodes.length - m.length - p.length,
    counts: {
      added: m.length,
      updated: p.length,
      removed: g.length,
      total: a.nodes.length
    }
  };
}
function yr(e = []) {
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
function br(e, a = []) {
  const c = [], s = e.nodes.filter((u) => u.type === "header");
  for (const u of a) {
    const m = u.id ? e.nodes.find((g) => g.id === u.id) : u.kind === "title" && s.length === 1 ? s[0] : void 0;
    let p;
    u.kind === "count" ? p = e.nodes.length : u.kind === "exists" ? p = !!m : u.kind === "title" ? p = m?.type === "header" ? Ne(m).title : m?.props.title : u.kind === "prop" && (p = m?.type === "header" && ["title", "text"].includes(u.key) ? Ne(m).title : m?.props[u.key]), Ct(p, u.value) || c.push({
      code: "acceptance",
      ...u.id ? { nodeId: u.id } : {},
      message: (m?.name || u.id || "画布") + " 未满足验收条件 " + u.kind + (u.key ? "." + u.key : "") + "：期望 " + JSON.stringify(u.value) + "，实际 " + JSON.stringify(p)
    });
  }
  return c;
}
const he = (e) => JSON.parse(JSON.stringify(e)), wr = (e, a, c) => typeof e == "number" && Number.isFinite(e) && e >= a && e <= c;
function Zt(e, a = !1) {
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
function Rt(e) {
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
function ea(e) {
  return _e({
    ...e,
    props: {
      ...e.props,
      ...e.type === "header" ? { title: Ne(e).title, text: Ne(e).title } : {},
      codeWorkspace: Rt(e.props.codeWorkspace)
    },
    data: { ...e.data, rows: e.data.rows.slice(0, 8) }
  });
}
function pt(e, {
  selectedIds: a = [],
  mode: c = "refine",
  scope: s = "all",
  brief: u = null,
  detail: m = "full",
  version: p = 0
} = {}) {
  const g = m === "summary" && e.nodes.length > 80, b = m === "full" ? e.nodes.slice(0, 50) : e.nodes, o = {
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
    components: b.map((l) => ({
      id: l.id,
      type: l.type,
      name: String(l.name || "组件").slice(0, 60),
      locked: l.locked,
      visible: l.visible,
      ...g ? {} : {
        layout: { x: l.x, y: l.y, w: l.w, h: l.h },
        fields: Object.fromEntries(
          ["name", "value", "secondary"].map((i) => [
            i,
            String(l.data.fields[i] || "").slice(0, 60)
          ])
        ),
        source: l.data.kind
      },
      title: String(l.type === "header" ? Ne(l).title : l.props.title || "").slice(
        0,
        160
      ),
      ...m === "full" ? {
        rows: l.data.rows.slice(0, 3),
        sceneObjects: l.props.sceneObjects?.map((i) => ({
          id: i.id,
          name: i.name,
          kind: i.kind,
          locked: i.locked
        })),
        codeWorkspace: Rt(l.props.codeWorkspace)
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
    catalog: tt.map((l) => ({ type: l.type, name: l.name, category: l.category })),
    themes: la.map((l) => ({ id: l.id, name: l.name })),
    headerPresets: sa.map((l) => ({ id: l.id, name: l.name, style: l.tag })),
    lineEffects: ct.map((l) => ({ id: l.id, name: l.name })),
    scenePresets: Dt,
    modelPresets: ft,
    codeCapabilities: {
      targets: ["custom", "scene", "model", "globe"],
      note: "多文件 JS/HTML/CSS/SVG/Canvas 与 Three.js/GLSL，不限制业务模型或动效种类。"
    },
    materials: rt.map((l) => ({ id: l.id, name: l.name })),
    skyPresets: At,
    surfaceTextures: Nt
  });
}
function kr(e, a) {
  return Math.max(0, Math.min(e.x + e.w, a.x + a.w) - Math.max(e.x, a.x)) * Math.max(0, Math.min(e.y + e.h, a.y + a.h) - Math.max(e.y, a.y));
}
function ut(e, a = {}, c = []) {
  const s = [], u = [], m = new Set(e.nodes.map((o) => o.id)), p = (o, l, i, y) => o.push({ code: l, message: i, ...y ? { nodeId: y } : {} });
  e.nodes.length || p(s, "empty", "画布中还没有组件");
  for (const o of e.nodes) {
    ([o.x, o.y, o.w, o.h].some((i) => !Number.isFinite(i)) || o.w < 20 || o.h < 20) && p(s, "geometry", "组件几何参数无效", o.id), o.visible && (o.x < 0 || o.y < 0 || o.x + o.w > e.width + 0.5 || o.y + o.h > e.height + 0.5) && p(s, "bounds", o.name + " 超出画布", o.id), o.props.assetId && !e.assets.some((i) => i.id === o.props.assetId) && p(s, "asset", "组件素材引用不存在", o.id);
    for (const i of o.events || [])
      i.target !== "*" && !m.has(i.target) && p(s, "event", "联动目标不存在", o.id);
    oa.includes(o.type) && o.data.kind === "static" && (o.data.rows.length ? !["heatmap", "sankey", "treemap"].includes(o.type) && !o.data.rows.some((i) => Number.isFinite(Number(i[o.data.fields.value]))) && p(s, "field", "数值字段没有匹配数据", o.id) : p(u, "data", "图表没有数据", o.id)), o.type === "custom" && !o.props.codeWorkspace?.activeFiles?.length && p(s, "code-empty", o.name + " 尚无实际运行通过的前端代码", o.id), o.props.codeWorkspace?.files?.length && Ca(o.props.codeWorkspace) && p(s, "code-unrun", o.name + " 的代码修改尚未实际运行通过", o.id);
    const l = o.props.sceneObjects || [];
    l.length > 32 && p(u, "scene-budget", "场景超过智能创作建议的 32 个附加对象", o.id), l.filter((i) => i.material?.opacity < 1).length > 12 && p(u, "transparency", "透明对象较多，建议减少透明材质", o.id);
    for (const i of l)
      i.assetId && !e.assets.some((y) => y.id === i.assetId) && p(s, "asset", "3D 对象引用的素材不存在", o.id);
    if (o.type === "number") {
      const i = o.props.title?.match(/[（(]([^）)]+)[）)]$/)?.[1];
      i && i !== o.props.unit && p(
        u,
        "unit-mismatch",
        o.name + " 标题中的单位 " + i + " 与指标单位 " + o.props.unit + " 不一致，请同时校对数值和单位",
        o.id
      );
    }
    if (o.type === "header") {
      const i = Ne(o);
      i.lines.length > 12 && p(u, "header-budget", "光轨数量较多，建议控制在 12 条内", o.id), i.titleY + i.subtitleOffset + i.subtitleSize > i.height && p(u, "title", "Header 副标题可能超出设计高度", o.id);
    }
  }
  const g = e.nodes.filter(
    (o) => o.visible && !["header", "text", "clock", "decoration"].includes(o.type)
  );
  for (let o = 0; o < g.length; o++)
    for (let l = o + 1; l < g.length; l++) {
      const i = g[o], y = g[l];
      kr(i, y) / Math.min(i.w * i.h, y.w * y.h) > 0.12 && p(u, "overlap", i.name + " 与 " + y.name + " 存在明显重叠", i.id);
    }
  for (const o of a.issues || [])
    p(
      o.severity === "error" ? s : u,
      o.code || "runtime",
      o.message,
      o.nodeId
    );
  return e.nodes.length > 80 && p(u, "widget-budget", "组件较多，建议减少重复展示"), s.push(...br(e, c)), {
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
const Ir = [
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
function ta(e, a, c) {
  if (!e || Array.isArray(e) || typeof e != "object") throw Error("场景对象格式不正确");
  for (const s of Object.keys(e))
    if (!Ir.includes(s)) throw Error("场景对象不支持字段 " + s);
  if (e.kind && !["preset", "model", "label"].includes(e.kind)) throw Error("场景对象 kind 不支持");
  if (e.preset && !Dt.some((s) => s.id === e.preset)) throw Error("场景预设不存在");
  if (e.modelPreset && !ft.some((s) => s.id === e.modelPreset))
    throw Error("内置 GLB 不存在");
  if (e.assetId && !a.assets.some((s) => s.id === e.assetId && s.type === "model"))
    throw Error("请选择素材库中已有的 3D 模型");
  for (const s of ["position", "rotation", "scale"])
    if (e[s] && (!Array.isArray(e[s]) || e[s].length !== 3 || !e[s].every(
      (u) => wr(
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
    if (e.material.preset && !rt.some((s) => s.id === e.material.preset))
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
function _r(e, {
  mode: a = "refine",
  scope: c = "all",
  selectedIds: s = [],
  inspect: u = async () => ({}),
  onChange: m = async () => {
  },
  contextProvided: p = !1
} = {}) {
  const g = a, b = c, o = he(e), l = new Set(o.nodes.map((x) => x.id));
  let i = o, y = null, W = !1, M = null, K = 0, P = 0, R = !1, z = p, Y = null;
  const Q = new Set(s);
  let pe = 0;
  function Z(x, t) {
    const J = new Set(
      x === "repair_layout" ? i.nodes.filter(
        (D) => !D.locked && (c !== "selection" || Q.has(D.id)) && (!Y || Y.has(D.id))
      ).map((D) => D.id) : t.id ? [t.id] : x === "remove_widgets" ? i.nodes.filter((D) => D.events.some((te) => t.ids.includes(te.target))).map((D) => D.id) : t.updates?.map((D) => D.id) || t.items?.map((D) => D.id) || []
    );
    return {
      ...i,
      nodes: i.nodes.map((D) => J.has(D.id) ? he(D) : D),
      ...x === "configure_canvas" ? { background: he(i.background), filters: he(i.filters) } : {}
    };
  }
  function S(x) {
    if (i.nodes.length > 200 || new Set(i.nodes.map((j) => j.id)).size !== i.nodes.length)
      throw Error("组件数量或 ID 无效");
    const t = new Map(x.nodes.map((j) => [j.id, j])), J = i.nodes.filter((j) => t.get(j.id) !== j), D = Ua({ ...i, nodes: J });
    if (D.nodes.length !== J.length) throw Error("项目校验失败");
    const te = new Map(D.nodes.map((j) => [j.id, j]));
    for (const j of Object.keys(D))
      j !== "nodes" && JSON.stringify(D[j]) === JSON.stringify(x[j]) && (D[j] = x[j]);
    if (i = { ...D, nodes: i.nodes.map((j) => te.get(j.id) || j) }, JSON.stringify(i).length > 8 * 1024 * 1024)
      throw Error("项目配置超过 8 MB，请精简源码或使用素材库");
  }
  function V(x) {
    const t = i.nodes.find((J) => J.id === x);
    if (!t) throw Error("组件不存在：" + x);
    if (t.locked) throw Error("组件已锁定：" + t.name);
    if (c === "selection" && !Q.has(x)) throw Error("只能修改选中的组件");
    if (a === "refine" && Y && !Y.has(x))
      throw Error("组件不在本轮计划的 targetIds 内");
    return t;
  }
  function B(x, t = !1) {
    const J = t ? V(x) : i.nodes.find((D) => D.id === x);
    if (!J || !["custom", "scene", "model", "globe"].includes(J.type))
      throw Error("代码可接入自定义前端组件或已有 3D 场景");
    return J;
  }
  function H(x) {
    return Gt(x.props.codeWorkspace) || La(x.type === "custom" ? "frontend" : "scene");
  }
  function ie() {
    if (a === "refine" && Y) throw Error("当前是局部修改计划，不能更改全局或添加组件");
    if (c === "selection") throw Error("选中范围模式不允许修改全局画布或添加组件");
  }
  function Ee(x, t) {
    const J = Yt(x.type);
    try {
      at(t, {
        type: "object",
        properties: {
          name: { type: "string", maxLength: 60 },
          layout: nt,
          style: Mt,
          props: J.props
        },
        additionalProperties: !1
      });
    } catch (D) {
      throw Error(
        x.name + "（" + x.type + "）：" + D.message + "；props 可编辑字段：" + Object.keys(J.props.properties).join(", ") + "。" + (J.note || "请按 get_component_schema 返回的字段修改。")
      );
    }
    if (t.name !== void 0 && (x.name = t.name), t.layout && Object.assign(x, t.layout), t.style && Object.assign(x.style, t.style), t.props) {
      const D = x.props.codeWorkspace;
      if (x.type === "globe" && Object.hasOwn(t.props, "surfaceColor") && D?.enabled !== !1 && D?.activeFiles?.length && (D.activeMode || D.mode) === "replace")
        throw Error(
          "当前地球由已运行的自定义代码替换，基础 surfaceColor 不控制可见球面。请读取并修改该组件代码中的实际材质或颜色参数，再 run_code / inspect_runtime 验证。"
        );
      if (x.type === "header") throw Error("Header 文字与光轨请使用 configure_header");
      if (["image", "video", "svg"].includes(x.type) && t.props.url && !Zt(t.props.url))
        throw Error("素材地址必须是公开 HTTPS URL");
      if (t.props.assetId && !i.assets.some((j) => j.id === t.props.assetId))
        throw Error("素材不存在");
      const te = t.props.sceneEnvironment ? {
        ...$t(x.props.sceneEnvironment),
        ...t.props.sceneEnvironment
      } : null;
      Object.assign(x.props, t.props), te && (x.props.sceneEnvironment = te);
    }
  }
  async function G(x, t = {}) {
    const J = it.find((j) => j.function.name === x);
    if (!J) return { ok: !1, error: "工具不存在：" + x };
    let D;
    const te = { version: K, modified: W, created: R, report: M, noops: P };
    try {
      if (at(t, J.function.parameters), J.mutates && x !== "plan_design" && a === "auto")
        throw Error("请先调用 plan_design，根据用户需求判断新建或优化以及编辑范围，再执行修改");
      if (J.mutates && x !== "plan_design") {
        if (a === "create" && !R && x !== "create_dashboard")
          throw Error("新建模式请先 create_dashboard 创建独立作品");
        D = i, i = Z(x, t);
      }
      let j = {}, be = J.mutates && x !== "plan_design";
      switch (x) {
        case "get_project_context":
          return z = !0, {
            ok: !0,
            ...pt(i, {
              selectedIds: s,
              mode: a,
              scope: c,
              brief: y,
              version: K,
              detail: t.detail || "summary"
            })
          };
        case "get_component_schema":
          return { ok: !0, ...Yt(t.type) };
        case "get_widget": {
          const r = i.nodes.find((n) => n.id === t.id);
          if (!r) throw Error("组件不存在");
          return { ok: !0, node: ea(r) };
        }
        case "query_widgets": {
          let r = i.nodes;
          if (t.ids) {
            for (const E of t.ids)
              if (!r.some((h) => h.id === E)) throw Error("组件不存在：" + E);
            r = r.filter((E) => t.ids.includes(E.id));
          }
          if (t.type && (r = r.filter((E) => E.type === t.type)), t.query) {
            const E = t.query.toLocaleLowerCase();
            r = r.filter(
              (h) => (h.name + " " + (h.type === "header" ? Ne(h).title : h.props.title || "")).toLocaleLowerCase().includes(E)
            );
          }
          const n = t.offset || 0, k = t.limit || 20;
          return {
            ok: !0,
            total: r.length,
            offset: n,
            components: r.slice(n, n + k).map(ea)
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
              accent: r.style.accent || la.find((n) => n.id === i.theme)?.accent,
              colorNote: "地球本体颜色使用 update_widgets.props.surfaceColor；style.accent 控制边界和光晕。修改后 inspect_runtime 的 appearance.surfaceColor 返回实际球面材质颜色。"
            } : {},
            quality: r.props.quality,
            sceneEnvironment: $t(r.props.sceneEnvironment),
            skyPresets: At,
            texturePresets: Nt,
            environmentNote: "使用 update_widgets.props.sceneEnvironment 增量配置天空；添加 ground 预设可获得可编辑地面，材质支持贴图、重复和方向。",
            modelNote: "kind=model 使用 url/assetId 加载 GLB；preset 字段只对 kind=preset 生效，不代表 GLB 被替换为该预设。",
            materialPresets: rt,
            materialNote: "对象材质 preset=original 保留原始外观；修改颜色、透明度或自发光必须切换到其他 preset。场景整体 material 与对象 material.preset 使用不同枚举。",
            objects: _e(r.props.sceneObjects || []),
            codeWorkspace: Rt(r.props.codeWorkspace)
          };
        }
        case "inspect_runtime": {
          for (const r of t.ids || [])
            if (!i.nodes.some((n) => n.id === r)) throw Error("组件不存在：" + r);
          return await m(i, { flush: !0 }), {
            ok: !0,
            ..._e(
              await u(i, { ids: t.ids, waitMs: t.waitMs ?? 1500 })
            ),
            version: K
          };
        }
        case "get_design_changes":
          return { ok: !0, ...et(o, i), version: K };
        case "plan_design": {
          if (yr(t.checks), !z) throw Error("请先读取 get_project_context，不能猜测当前画布");
          if (W && (t.mode !== a || t.scope !== c))
            throw Error("执行后不能改变本轮操作类型或扩大编辑范围");
          if (g !== "auto" && t.mode !== g)
            throw Error("不能改变调用方限制的操作类型");
          if (b === "selection" && t.scope !== "selection")
            throw Error("不能扩大调用方限制的编辑范围");
          if (t.mode === "create" && t.scope !== "all")
            throw Error("新建独立作品的范围必须为 all");
          if (t.scope === "selection" && !Q.size)
            throw Error("当前没有选中组件，请选择 all 并精准修改目标组件");
          if (t.targetIds?.length) {
            if (t.mode === "create") throw Error("新建计划不使用旧作品的 targetIds");
            for (const r of t.targetIds)
              if (!i.nodes.some((n) => n.id === r)) throw Error("计划组件不存在：" + r);
          }
          if (W && Y && (!t.targetIds?.length || t.targetIds.some((r) => !Y.has(r))))
            throw Error("执行后不能扩大 targetIds");
          for (const r of t.removeIds || [])
            if (!i.nodes.some((n) => n.id === r) || t.targetIds?.length && !t.targetIds.includes(r))
              throw Error("删除目标不在计划范围内：" + r);
          a = t.mode, c = t.scope, Y = t.targetIds?.length ? new Set(t.targetIds) : null, y = he(t), j = { brief: y, mode: a, scope: c };
          break;
        }
        case "create_dashboard": {
          if (ie(), a !== "create") throw Error("当前是优化模式，不能重建作品");
          if (R) throw Error("本轮已经创建作品，不能再次重建并清空已完成内容");
          if (i = Wa(t.industry), i.name = t.name, t.width || t.height) {
            const r = t.width || 1920, n = t.height || 1080, k = r / 1920, E = n / 1080;
            i.nodes.forEach((h) => {
              h.x *= k, h.w *= k, h.y *= E, h.h *= E;
              const O = Math.min(k, E);
              h.style.fontSize = Math.min(160, h.style.fontSize * O), h.style.padding = Math.min(100, h.style.padding * O), h.style.radius = Math.min(80, h.style.radius * O);
            }), i.width = r, i.height = n;
          }
          t.theme && (i.theme = t.theme), j = { project: pt(i, { selectedIds: s, mode: a, scope: c, brief: y }) };
          break;
        }
        case "configure_canvas":
          ie();
          for (const r of ["name", "theme"]) t[r] !== void 0 && (i[r] = t[r]);
          for (const r of ["background", "filters"])
            t[r] && Object.assign(i[r], t[r]);
          j = { theme: i.theme };
          break;
        case "add_widget": {
          if (ie(), i.nodes.length >= 200) throw Error("组件上限为 200");
          const r = ia(t.type, { ...t.layout });
          t.name && (r.name = t.name), i.nodes.push(r), j = { id: r.id, type: r.type };
          break;
        }
        case "update_widgets":
          for (const r of t.updates) Ee(V(r.id), r.changes);
          j = { updated: t.updates.map((r) => r.id) };
          break;
        case "arrange_widgets": {
          const r = t.items.map((n) => V(n.id));
          t.items.forEach((n, k) => Object.assign(r[k], n.layout)), t.align && t.align !== "none" && Ra(r, t.align, i), t.distribute && t.distribute !== "none" && Ta(r, t.distribute), j = { updated: r.map((n) => n.id) };
          break;
        }
        case "duplicate_widgets": {
          if (ie(), i.nodes.length + t.ids.length > 200) throw Error("组件上限为 200");
          const r = t.ids.map((h) => {
            const O = i.nodes.find((se) => se.id === h);
            if (!O) throw Error("组件不存在：" + h);
            return O;
          }), n = new Map(r.map((h) => [h.id, crypto.randomUUID()])), k = /* @__PURE__ */ new Map(), E = r.map((h) => {
            const O = he(h);
            return O.id = n.get(h.id), O.name = (O.name + " 副本").slice(0, 60), O.locked = !1, O.x = Math.max(0, Math.min(i.width - O.w, O.x + (t.offsetX ?? 24))), O.y = Math.max(0, Math.min(i.height - O.h, O.y + (t.offsetY ?? 24))), O.group && (k.has(O.group) || k.set(O.group, crypto.randomUUID()), O.group = k.get(O.group)), O.events = O.events.map((se) => ({
              ...se,
              id: crypto.randomUUID(),
              target: n.get(se.target) || se.target
            })), O;
          });
          i.nodes.push(...E), j = { added: E.map((h) => ({ id: h.id, name: h.name })) };
          break;
        }
        case "remove_widgets":
          if (t.ids.forEach(V), a === "refine" && t.ids.some((r) => l.has(r) && !y?.removeIds?.includes(r)))
            throw Error("删除原有组件前请在 plan_design.removeIds 中明确声明目标");
          if (i.nodes.length - new Set(t.ids).size < 1) throw Error("请至少保留一个组件");
          const ve = i.nodes.filter(
            (r) => !t.ids.includes(r.id) && r.events.some((n) => t.ids.includes(n.target))
          );
          ve.forEach((r) => V(r.id));
          for (const r of ve) r.events = r.events.filter((n) => !t.ids.includes(n.target));
          i.nodes = i.nodes.filter((r) => !t.ids.includes(r.id)), j = { removed: t.ids, detachedLinks: ve.map((r) => r.id) };
          break;
        case "set_static_data": {
          const r = V(t.id);
          r.data.kind = "static", r.data.rows = he(t.rows), t.fields && Object.assign(r.data.fields, t.fields), ["number", "progress"].includes(r.type) && (r.props.useDataValue = !0), j = { rows: t.rows.length, source: "演示数据 / 用户提供数据" };
          break;
        }
        case "bind_data_source": {
          const r = V(t.id);
          if (!Zt(t.url, t.kind === "websocket"))
            throw Error("仅支持公开 HTTPS / WSS 地址");
          Object.assign(r.data, {
            kind: t.kind,
            url: t.url,
            headers: "{}",
            path: t.path || "",
            poll: t.poll || 30,
            method: t.method || "GET",
            maxRows: t.maxRows || 500
          }), t.fields && Object.assign(r.data.fields, t.fields), j = { configured: !0, connectionTested: !1 };
          break;
        }
        case "configure_header": {
          const r = V(t.id);
          if (r.type !== "header") throw Error("请选择 Header 组件");
          let n = he(Ne(r));
          if (t.presetId) {
            const k = sa.find((E) => E.id === t.presetId);
            if (!k) throw Error("Header 预设不存在");
            n = Va(n, k);
          }
          if (t.patch) {
            for (const k of ["titleColor", "titleGradientTo", "accent", "bgColor"])
              if (t.patch[k] && !/^#[0-9a-f]{6}$/i.test(t.patch[k]))
                throw Error("Header 颜色格式错误");
            Object.assign(n, t.patch);
          }
          if (t.backgroundOpacity !== void 0 && (n.background.opacity = t.backgroundOpacity), t.effect && !ct.some((k) => k.id === t.effect))
            throw Error("飞线效果不存在");
          (t.effect || t.duration) && n.lines.forEach((k) => {
            if (t.effect) {
              const E = ct.find((h) => h.id === t.effect);
              Object.assign(k, {
                effect: E.id,
                width: E.width,
                tail: E.tail,
                glow: E.glow,
                duration: E.duration
              });
            }
            t.duration && (k.duration = t.duration);
          });
          for (const k of t.lines || []) {
            const E = n.lines.find((h) => h.id === k.id);
            if (!E) throw Error("光轨不存在");
            if (k.effect && !ct.some((h) => h.id === k.effect))
              throw Error("光轨效果不存在");
            Object.assign(E, k);
          }
          Ga(r, Ma(n)), j = { id: r.id, title: n.title, preset: n.presetId, tracks: n.lines.length };
          break;
        }
        case "add_scene_objects": {
          const r = V(t.id);
          if (!["scene", "model"].includes(r.type)) throw Error("请选择已有 3D 场景组件");
          const n = r.props.sceneObjects || [];
          if (n.length + t.objects.length > 32)
            throw Error("智能创作每个场景最多配置 32 个附加对象");
          const k = t.objects.map((E) => {
            ta(E, i);
            const h = he(E), O = h.modelPreset && ft.find((se) => se.id === h.modelPreset);
            if (delete h.modelPreset, O && (h.kind = "model", h.url = O.url, h.fitSize = h.fitSize || O.fitSize), h.kind === "model" && !h.assetId && !O)
              throw Error("GLB 需要 assetId 或 modelPreset");
            return Pa(
              h.kind === "label" ? "label" : h.kind === "model" ? "glb" : h.preset || "tower",
              h
            );
          });
          r.props.sceneObjects = [...n, ...k], j = {
            added: k.map((E) => ({ id: E.id, name: E.name })),
            baseScenePreserved: !0
          };
          break;
        }
        case "update_scene_objects": {
          const r = V(t.id);
          if (!["scene", "model"].includes(r.type)) throw Error("不是可编辑场景");
          for (const n of t.updates) {
            const k = r.props.sceneObjects?.find((O) => O.id === n.objectId);
            if (!k) throw Error("场景对象不存在");
            if (k.locked) throw Error("场景对象已锁定");
            ta(n.changes, i, k.material);
            const E = n.changes, h = E.material?.preset && E.material.preset !== k.material.preset ? {
              textureRepeat: k.material.textureRepeat,
              textureRotation: k.material.textureRotation,
              ...rt.find((O) => O.id === E.material.preset),
              ...E.material
            } : { ...k.material, ...E.material };
            Object.assign(k, {
              ...E,
              material: h,
              label: { ...k.label, ...E.label },
              animation: { ...k.animation, ...E.animation }
            });
          }
          r.props.sceneObjects = Na(r.props.sceneObjects), j = { updated: t.updates.map((n) => n.objectId) };
          break;
        }
        case "remove_scene_objects": {
          const r = V(t.id);
          if (!["scene", "model"].includes(r.type)) throw Error("不是可编辑场景");
          for (const n of t.objectIds) {
            const k = r.props.sceneObjects?.find((E) => E.id === n);
            if (!k) throw Error("场景对象不存在：" + n);
            if (k.locked) throw Error("场景对象已锁定：" + k.name);
          }
          r.props.sceneObjects = r.props.sceneObjects.filter((n) => !t.objectIds.includes(n.id)), j = { removed: t.objectIds, baseScenePreserved: !0 };
          break;
        }
        case "configure_events": {
          const r = V(t.id);
          for (const n of t.events)
            if (n.target !== "*" && !i.nodes.some((k) => k.id === n.target))
              throw Error("联动目标不存在");
          r.events = t.events.map((n) => ({ ...n, id: crypto.randomUUID() })), j = { events: r.events.length };
          break;
        }
        case "get_code_api":
          return {
            ok: !0,
            target: t.target,
            ...t.target === "scene" ? qa : Ha,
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
            files: r.files.map((n) => ({
              path: n.path,
              lines: n.content.split(`
`).length,
              bytes: n.content.length
            })),
            checkpoints: r.checkpoints.map((n) => ({
              id: n.id,
              label: n.label,
              files: n.files.map((k) => k.path)
            }))
          };
        }
        case "read_code_file": {
          const r = H(B(t.id)), n = r.files.find((O) => O.path === Vt(t.path));
          if (!n) throw Error("代码文件不存在");
          const k = n.content.split(`
`), E = Math.max(1, t.startLine || 1), h = Math.min(k.length, t.endLine || E + 179);
          if (h - E > 300) throw Error("单次最多读取 300 行");
          return {
            ok: !0,
            path: n.path,
            hash: Ae(r.files),
            totalLines: k.length,
            content: k.slice(E - 1, h).map((O, se) => E + se + " | " + O).join(`
`)
          };
        }
        case "write_code_files": {
          const r = B(t.id, !0), n = H(r);
          j = { written: Aa(n, t.files), requiresRun: !0 }, t.entry && (n.entry = Vt(t.entry)), t.mode && (n.mode = t.mode), t.parameters && (n.parameters = he(t.parameters)), r.props.codeWorkspace = Gt(n), j.hash = Ae(n.files);
          break;
        }
        case "edit_code_file": {
          const r = B(t.id, !0), n = H(r);
          if (t.expectedHash && t.expectedHash !== Ae(n.files))
            throw Error("工作区版本已变化，请先重新读取");
          j = {
            written: Da(n, t.path, t.oldText, t.newText),
            requiresRun: !0,
            hash: Ae(n.files)
          }, r.props.codeWorkspace = n;
          break;
        }
        case "delete_code_file": {
          const r = B(t.id, !0), n = H(r);
          if (!n.files.some((k) => k.path === t.path)) throw Error("文件不存在");
          Wt(n, "删除 " + t.path + " 前"), n.files = n.files.filter((k) => k.path !== t.path), r.props.codeWorkspace = n, j = { deleted: t.path, requiresRun: !0 };
          break;
        }
        case "restore_code_checkpoint": {
          const r = B(t.id, !0), n = H(r), k = n.checkpoints.find((h) => h.id === t.checkpointId);
          if (!k) throw Error("代码检查点不存在");
          const E = he(k);
          Wt(n, "恢复前"), Object.assign(n, {
            files: E.files,
            entry: E.entry,
            mode: E.mode,
            parameters: E.parameters
          }), r.props.codeWorkspace = n, j = { restored: E.id, requiresRun: !0 };
          break;
        }
        case "run_code": {
          const r = B(t.id, !0), n = H(r);
          if (!n.files.length) throw Error("请先编写代码文件");
          const k = r.type === "custom" ? "frontend" : "scene";
          Fa(n.files, n.entry, { target: k, instrument: !0 }), n.activation = crypto.randomUUID(), n.activeFiles = he(n.files), n.activeEntry = n.entry, n.activeMode = n.mode, n.activeParameters = he(n.parameters), n.enabled = !0, r.props.codeWorkspace = n, await m(i, { flush: !0 });
          const E = await u(i, {
            codeNodeId: r.id,
            hash: Ae(n.files),
            activation: n.activation
          });
          if (!E.code) throw Error("没有收到代码实际运行反馈，请在可预览的画布中运行");
          if (E.code.state !== "ready")
            throw Error(E.code.message || "代码尚未运行成功");
          j = {
            compiled: !0,
            rendered: !0,
            target: k,
            hash: Ae(n.files),
            ...E.code.stats,
            diagnostics: E.code.diagnostics || []
          };
          break;
        }
        case "repair_layout": {
          const r = [];
          for (const n of i.nodes) {
            if (n.locked || c === "selection" && !Q.has(n.id) || Y && !Y.has(n.id))
              continue;
            const k = [n.x, n.y, n.w, n.h].join(",");
            n.w = Math.min(n.w, i.width), n.h = Math.min(n.h, i.height), n.x = Math.max(0, Math.min(i.width - n.w, n.x)), n.y = Math.max(0, Math.min(i.height - n.h, n.y)), n.events = n.events.filter(
              (E) => E.target === "*" || i.nodes.some((h) => h.id === E.target)
            ), k !== [n.x, n.y, n.w, n.h].join(",") && r.push(n.id);
          }
          j = { repaired: r };
          break;
        }
        case "evaluate_design": {
          await m(i, { flush: !0 });
          const r = await u(i, { waitMs: 1500 });
          return M = ut(i, r, y?.checks), pe++, { ok: !0, ...M, evaluations: pe };
        }
      }
      if (be) {
        if (S(D), !et(D, i).changed)
          return i = D, P++, { ok: !0, ...j, changed: !1, version: K };
        x === "create_dashboard" && (R = !0), K++, W = et(o, i).changed, M = null, await m(i);
      }
      return { ok: !0, ...j, ...be ? { changed: !0, version: K } : {} };
    } catch (j) {
      if (D && (i = D, { version: K, modified: W, created: R, report: M, noops: P } = te, x === "run_code"))
        try {
          await m(i, { flush: !0 });
        } catch {
        }
      return { ok: !1, error: j.message, recoverable: !0 };
    }
  }
  return {
    execute: G,
    get project() {
      return i;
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
      return et(o, i);
    }
  };
}
function Er(e, { maxChars: a = 1e5, maxMessages: c = 72 } = {}) {
  const s = (b) => JSON.stringify(b).length;
  if (e.length <= c && s(e) <= a) return e;
  const u = [];
  for (const b of e.slice(1))
    b.role === "tool" && u.length ? u.at(-1).push(b) : u.push([b]);
  const m = [];
  let p = u.slice();
  for (; p.length > 1 && (p.flat().length + 2 > c || s([e[0], ...p.flat()]) > a); )
    m.push(...p.shift());
  if (!m.length) return e;
  const g = m.filter((b) => b.role === "tool").slice(-24).map((b) => {
    let o = {};
    try {
      o = JSON.parse(b.content);
    } catch {
    }
    return {
      toolCallId: b.tool_call_id,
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
        executionMemory: g,
        instruction: "较早的工具记录已压缩。操作已经执行，源代码和数据仍保存在当前完整草稿；不要重做添加、删除或重建操作。需要精确信息时重新查询组件或按行读取源码。"
      })
    },
    ...p.flat()
  ];
}
function Sr(e, a) {
  return JSON.stringify([e.function?.name, a]);
}
function xr(e, a = 32e3) {
  if (JSON.stringify(e).length <= a) return e;
  function c(s, u, m = 0) {
    return m > 12 ? "[省略深层内容]" : typeof s == "string" ? s.length > u * 100 ? s.slice(0, u * 100) + " [已省略，请缩小查询范围]" : s : Array.isArray(s) ? s.slice(0, u).map((p) => c(p, u, m + 1)) : s && typeof s == "object" ? Object.fromEntries(
      Object.entries(s).slice(0, 40).map(([p, g]) => [p, c(g, u, m + 1)])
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
async function Ue(e, a, c, s = {}) {
  const u = AbortSignal.timeout(65e3), m = c ? AbortSignal.any([c, u]) : u;
  let p;
  try {
    p = await fetch(za("/api/agent/" + e), {
      method: a ? "POST" : "GET",
      headers: a ? { "Content-Type": "application/json" } : {},
      ...a ? { body: JSON.stringify(a) } : {},
      signal: m
    });
  } catch (b) {
    throw u.aborted && !c?.aborted ? Object.assign(Error("模型响应超时，可继续完成已保留的草稿"), {
      code: "REQUEST_TIMEOUT",
      status: 504
    }) : b;
  }
  if (p.ok && p.headers.get("content-type")?.includes("text/event-stream"))
    return dr(p, { ...s, signal: m });
  let g;
  try {
    g = await p.json();
  } catch {
    throw Error("智能体接口不可用，请使用完整服务版");
  }
  if (!p.ok)
    throw Object.assign(Error(g.error || "智能体请求失败"), {
      status: p.status,
      code: g.code,
      retryAfter: g.retryAfter
    });
  return g;
}
const Tt = (e, a) => new Promise((c, s) => {
  if (a?.aborted) return s(new DOMException("Aborted", "AbortError"));
  const u = () => {
    a?.removeEventListener("abort", p), c();
  }, m = setTimeout(u, e), p = () => {
    clearTimeout(m), s(new DOMException("Aborted", "AbortError"));
  };
  a?.addEventListener("abort", p, { once: !0 });
});
function Or(e, a = document.querySelector(".aw-canvas-viewport"), { ids: c } = {}) {
  const s = [], u = [], m = [], p = new Map(e.nodes.map((o) => [o.id, o])), g = c?.length ? new Set(c) : null;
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
    if (!l?.visible || g && !g.has(l.id)) continue;
    for (const P of o.querySelectorAll(".aw-panel-title strong,.aw-number-caption,.aw-text"))
      P.clientWidth > 0 && P.scrollWidth > P.clientWidth + 4 && s.push({
        code: "text-overflow",
        severity: "warning",
        nodeId: l.id,
        message: l.name + " 的文字可能截断，请减少字数或字号"
      });
    const i = o.querySelector("[data-data-state]"), y = o.querySelector("[data-code-state]"), W = o.querySelector(".aw-scene-state"), M = {
      nodeId: l.id,
      name: l.name,
      type: l.type,
      data: {
        state: i?.dataset.dataState || "unknown",
        rows: Number(i?.dataset.rowCount || 0)
      }
    };
    for (const [P, R] of [
      ["fields", "dataFields"],
      ["sample", "dataSample"]
    ])
      try {
        M.data[P] = JSON.parse(i?.dataset[R] || "[]");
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
            const z = M.sceneObjects.find((Y) => Y.id === R.id);
            !z?.loaded || !z.textureReady || z.error ? (s.push({
              code: z?.error ? "scene-error" : "render-pending",
              severity: "error",
              nodeId: l.id,
              message: l.name + " 的 " + R.name + " 模型或纹理尚未就绪" + (z?.error ? "：" + z.error : "")
            }), M.pending = !z?.error) : R.material.preset !== "original" && (z.preset !== R.material.preset || z.color.toLowerCase() !== R.material.color.toLowerCase()) && s.push({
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
            const z = l.style.accent || Ja(e.theme).accent;
            M.appearance.accent?.toLowerCase() !== z.toLowerCase() && s.push({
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
        const R = Number(P.dataset.fps), z = Number(P.dataset.drawCalls || 0), Y = Number(P.dataset.triangles || 0);
        u.push({
          nodeId: l.id,
          fps: R,
          drawCalls: z,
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
  const b = e.nodes.filter((o) => o.visible && (!g || g.has(o.id)));
  for (const o of b)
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
      expected: b.length,
      measuredAt: Date.now()
    }
  };
}
async function jr(e, { ids: a, waitMs: c = 1500, signal: s } = {}) {
  const u = performance.now();
  let m;
  do {
    if (s?.aborted) throw new DOMException("Aborted", "AbortError");
    if (m = Or(e, void 0, { ids: a }), !(m.issues.some((g) => ["render-pending", "preview-unavailable"].includes(g.code)) || m.widgets.some((g) => g.data.state === "loading")) || performance.now() - u >= c) break;
    await Tt(100, s);
  } while (!0);
  return m;
}
async function Cr({
  project: e,
  selectedIds: a = [],
  mode: c = "auto",
  scope: s = "all",
  prompt: u,
  profileId: m,
  model: p,
  signal: g,
  history: b = [],
  canvasSource: o = "canvas",
  resume: l = !1,
  designError: i = "",
  onEvent: y = () => {
  },
  onDraft: W = async () => {
  },
  onCheckpoint: M = async () => {
  },
  inspect: K = async () => ({}),
  request: P = Ue,
  maxRounds: R = 16
}) {
  let z = null, Y = null, Q = 0, pe = -1;
  const Z = async () => {
    if (!z) return;
    const h = z;
    z = null, h !== Y && (await W(h), Y = h, Q++);
  }, S = _r(e, {
    mode: c,
    scope: s,
    selectedIds: a,
    contextProvided: !0,
    onChange: async (h, O) => {
      z = h, O?.flush && await Z();
    },
    inspect: K
  });
  let V = [
    {
      role: "user",
      content: JSON.stringify({
        request: u,
        responseLanguage: "zh-CN",
        mode: c,
        scope: s,
        selectedIds: a,
        resume: l,
        previousConversation: b.slice(-4).map((h) => ({ role: h.role, content: h.content.slice(0, 1200) })),
        currentContext: pt(e, { selectedIds: a, mode: c, scope: s, detail: "summary" }),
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
    ut(e).warnings.map((h) => JSON.stringify([h.code, h.nodeId, h.message]))
  ), H = /* @__PURE__ */ new Map(), ie = /* @__PURE__ */ new Map(), Ee = Date.now();
  let G = { input: 0, output: 0 }, x = 0, t = 0, J = "", D = 0, te = 0, j = 0, be = 0, ve = 0, r = "", n = 0;
  const k = async () => {
    !S.modified || pe === S.version || (pe = S.version, await M({
      project: S.project,
      mode: S.mode,
      scope: S.scope,
      brief: S.brief,
      modified: !0,
      interrupted: !0,
      changes: S.changes,
      report: ut(S.project, {}, S.brief?.checks),
      tokens: { ...G },
      summary: "已保留本轮执行进度，可继续完成。"
    }));
  }, E = (h, O = !1) => ({
    project: S.project,
    mode: S.mode,
    scope: S.scope,
    brief: S.brief,
    report: h,
    changes: S.changes,
    summary: x && r && r !== J ? r + `

最后一轮检查：` + J : J,
    modified: !O,
    noChange: O,
    tokens: G,
    rounds: n,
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
      if (g?.aborted) throw new DOMException("Aborted", "AbortError");
      if (Date.now() - Ee > 48e4)
        throw Error("本轮达到 8 分钟执行预算，完成的草稿已保留，可继续完成");
      n = h + 1, y({ type: "round", round: n, maxRounds: R });
      const O = JSON.parse(V[0].content);
      O.currentContext = pt(S.project, {
        selectedIds: a,
        mode: S.mode,
        scope: S.scope,
        brief: S.brief,
        detail: "summary",
        version: S.version
      }), V[0] = { ...V[0], content: JSON.stringify(O) };
      const se = Er(V);
      se !== V && (V = se, ve++, y({ type: "notice", message: "已整理较早的执行记录，源代码和完整草稿继续保留" }));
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
              messages: V,
              stream: !0,
              finalOnly: Se,
              replyLanguage: sr(u)
            },
            g,
            {
              onDelta: (X) => {
                (!S.brief || Se) && y({ type: "text-delta", text: X });
              },
              onReset: () => y({ type: "text-reset" })
            }
          );
          break;
        } catch (X) {
          if (y({ type: "text-reset" }), g?.aborted || q || ![429, 502, 503, 504].includes(X.status) || X.code && [
            "PROVIDER_AUTH",
            "PROVIDER_MODEL",
            "PROVIDER_RESPONSE_TOO_LARGE",
            "REPLY_LANGUAGE"
          ].includes(X.code))
            throw X;
          y({ type: "notice", message: "模型接口暂时繁忙，正在重试…" }), await Tt(Math.min(5e3, Math.max(1e3, Number(X.retryAfter || 1.5) * 1e3)), g);
        }
      if (D += Math.max(0, (ge.providerRequests || 1) - 1), G.input += ge.usage?.input_tokens || 0, G.output += ge.usage?.output_tokens || 0, y({ type: "usage", tokens: { ...G }, model: ge.model || p }), ["length", "max_tokens"].includes(ge.finishReason)) {
        if (++be > 2)
          throw Error("模型连续输出过长，草稿已保留。请缩小这一步的修改范围后继续。");
        y({ type: "notice", message: "模型输出被截断，正在要求拆分为更小的文件或修改" }), V.push({
          role: "user",
          content: "上轮输出被长度限制截断，工具未执行。请将代码拆成更小文件，减少单次输出后重试。"
        });
        continue;
      }
      const fe = ge.message;
      if (!fe) throw Error("模型没有返回可执行结果");
      const ce = fe.tool_calls || [];
      if (ce.length > 20 || new Set(ce.map((q) => q.id)).size !== ce.length || ce.some(
        (q) => !it.some((X) => X.function.name === q.function?.name) || String(q.function?.arguments || "").length > 8e4
      )) {
        if (++j > 2)
          throw Error("模型连续返回无效工具调用，已保留草稿，可更换支持工具的模型后继续");
        V.push({
          role: "user",
          content: "上轮包含未知工具、重复 ID 或超长参数，整批工具未执行。请使用已注册工具、唯一调用 ID，并拆分大型源码。"
        });
        continue;
      }
      for (const q of ce) q.id || (q.id = "tool-" + crypto.randomUUID());
      if (V.push({ ...fe, ...ce.length ? {} : { tool_calls: void 0 } }), J = fe.content || "", fe.content && y({ type: "assistant", content: fe.content }), ce.length) {
        if (y({ type: "text-reset" }), i && ce.some((q) => !xt.has(q.function.name)))
          throw Object.assign(Error(i), { code: "DESIGN_CONFLICT" });
        y({ type: "stage", stage: "executing", label: "执行设计器工具" });
        for (const q of ce) {
          if (g?.aborted) throw new DOMException("Aborted", "AbortError");
          if (++te > 96)
            throw Error("本轮达到 96 次工具执行预算，完成的草稿已保留，可继续完成");
          const X = q.function.name, Ge = performance.now(), ue = h + 1 + ":" + q.id;
          let Oe, me;
          try {
            Oe = JSON.parse(q.function.arguments || "{}");
          } catch {
            Oe = {}, me = { ok: !1, error: "参数必须为合法 JSON，请修正后重试" };
          }
          y({ type: "tool-start", id: ue, name: X, args: _e(Oe) });
          const Te = Sr(q, Oe), je = S.version + "|" + JSON.stringify(S.brief) + "|" + Te, $e = xt.has(X) ? je : q.id + "|" + Te, ot = xt.has(X) && !["evaluate_design", "inspect_runtime"].includes(X), Be = ["evaluate_design", "inspect_runtime"].includes(X);
          me || (!Be && H.has($e) ? me = { ...H.get($e), replayed: !0 } : ot && ie.has(je) ? me = { ...ie.get(je), cached: !0 } : (X === "evaluate_design" && y({ type: "stage", stage: "evaluating", label: "核对变更与实际运行状态" }), me = await S.execute(X, Oe))), X === "plan_design" && me.ok && y({ type: "brief", brief: S.brief }), X === "evaluate_design" && me.ok && y({ type: "evaluation", report: me });
          const ze = xr(
            _e(me, 0, X === "read_code_file" ? 16e3 : 4e3)
          );
          me.ok && (Be || H.set($e, ze), ot && ie.set(je, ze)), y({
            type: "tool-result",
            id: ue,
            name: X,
            ok: me.ok,
            result: ze,
            duration: Math.round(performance.now() - Ge)
          }), V.push({
            role: "tool",
            tool_call_id: q.id,
            content: JSON.stringify(ze)
          });
        }
        await Z(), await k();
        continue;
      }
      if (!S.brief && !S.modified && J.trim())
        return y({ type: "stage", stage: "complete", label: "已回复，画布保持不变" }), { ...E(null, !0), kind: "conversation" };
      const xe = S.mode === "refine" && S.report?.passed && S.brief?.checks?.length > 0;
      if (!S.modified && !S.noops && !xe) {
        if (++t > 1) throw Error("模型尚未执行实际设计修改，已有作品保持不变");
        V.push({
          role: "user",
          content: "请实际使用工具完成要求，不能只提供建议。若目标已经满足，可执行对应修改工具确认无需变更。"
        });
        continue;
      }
      let oe = S.report;
      if ((!oe || Date.now() - oe.checkedAt > 2500) && (y({ type: "stage", stage: "evaluating", label: "检查交付质量" }), oe = await S.execute("evaluate_design", {}), y({ type: "evaluation", report: oe })), r || (r = J), (oe.errors.length || oe.warnings.some(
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
        y({ type: "text-reset" }), x++, y({ type: "stage", stage: "repairing", label: "根据反馈修正 · " + x + "/2" }), V.push({
          role: "user",
          content: "请修复本次新增问题后再次 evaluate_design。尊重 targetIds、锁定对象与保留约束；渲染仍在加载时先 inspect_runtime，不要删除组件规避问题。最终说明汇总本轮全部已完成内容。" + JSON.stringify(oe)
        });
        continue;
      }
      return await Z(), y({
        type: "stage",
        stage: "complete",
        label: oe.errors.length ? "草稿已保留，仍有问题待修正" : S.modified ? "检查完成，准备自动应用" : "目标已经满足，无需修改"
      }), E(oe, !S.modified);
    }
    throw Error("本轮达到模型调用预算，完成的草稿已保留，可继续完成");
  } catch (h) {
    if (S.modified) {
      try {
        await Z();
      } catch {
      }
      let O = ut(S.project, {}, S.brief?.checks);
      if (!g?.aborted)
        try {
          O = await S.execute("evaluate_design", {});
        } catch {
        }
      y({ type: "evaluation", report: O }), h.partial = {
        ...E(O),
        interrupted: !0,
        summary: g?.aborted ? "已停止，完成的部分已保留" : h.message
      }, await M(h.partial);
    }
    throw h;
  }
}
async function Dr({ codeNodeId: e, hash: a, activation: c }, s) {
  const u = performance.now();
  for (; performance.now() - u < 14e3; ) {
    if (s?.aborted) throw new DOMException("Aborted", "AbortError");
    const m = [...document.querySelectorAll("[data-node-id]")].find(
      (g) => g.dataset.nodeId === e
    ), p = m?.querySelector("[data-code-state]");
    if (p?.dataset.codeHash === a && (!c || p.dataset.codeActivation === c)) {
      if (p.dataset.codeState === "error")
        return { code: { state: "error", message: p.dataset.codeError } };
      if (p.dataset.codeState === "ready") {
        let g = {};
        try {
          g = JSON.parse(p.dataset.codeStats || "{}");
        } catch {
        }
        return { code: { state: "ready", stats: g, diagnostics: [] } };
      }
    }
    await Tt(80, s);
  }
  return { code: { state: "error", message: "等待本次代码实际运行超时，请减少构建复杂度后重试" } };
}
function jt(e) {
  const a = JSON.parse(JSON.stringify(e));
  return delete a.updatedAt, JSON.stringify(a);
}
function aa({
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
  const g = (l) => JSON.parse(JSON.stringify(l)), b = p ? c.project : e, o = new Set(b.nodes.map((l) => l.id));
  return {
    project: g(b),
    origin: g(e),
    baseRevision: p ? u : a,
    selectedIds: m.filter((l) => o.has(l)),
    continuing: p
  };
}
function ra(e, a) {
  if (a.kind === "conversation" || !e.continuing) return a;
  const c = et(e.origin, a.project);
  return { ...a, changes: c, modified: c.changed, noChange: !c.changed };
}
const Ar = { key: 0 }, Nr = {
  __name: "AgentMessage",
  props: { content: { type: String, default: "" }, streaming: Boolean },
  setup(e) {
    const a = e, c = L(!1), s = We(() => a.content.length > 1600 && !a.streaming), u = We(
      () => s.value && !c.value ? a.content.slice(0, 1400) + "…" : a.content
    ), m = We(
      () => u.value.split(`
`).filter((p) => p.trim()).map((p) => ({
        bullet: /^[-•]\s/.test(p),
        text: p.replace(/^[-•]\s/, "").replace(/^#{1,4}\s/, "").split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((g) => ({
          bold: g.startsWith("**") && g.endsWith("**"),
          text: g.startsWith("**") && g.endsWith("**") ? g.slice(2, -2) : g
        }))
      }))
    );
    return (p, g) => (C(), N("div", {
      class: Fe(["aa-prose", { "is-streaming": e.streaming }])
    }, [
      (C(!0), N(de, null, Re(m.value, (b, o) => (C(), N("p", {
        key: o,
        class: Fe({ bullet: b.bullet })
      }, [
        (C(!0), N(de, null, Re(b.text, (l, i) => (C(), N(de, { key: i }, [
          l.bold ? (C(), N("strong", Ar, ne(l.text), 1)) : (C(), N(de, { key: 1 }, [
            $(ne(l.text), 1)
          ], 64))
        ], 64))), 128))
      ], 2))), 128)),
      s.value ? (C(), N("button", {
        key: 0,
        onClick: g[0] || (g[0] = (b) => c.value = !c.value)
      }, ne(c.value ? "收起说明" : "展开完整说明"), 1)) : re("", !0)
    ], 2));
  }
}, na = /* @__PURE__ */ $a(Nr, [["__scopeId", "data-v-afa9bd1f"]]), Pr = {
  class: "aw-agent-panel",
  "aria-label": "大屏设计智能体"
}, Mr = { class: "aa-heading" }, Rr = { class: "aa-orb" }, Tr = {
  class: "aa-tabs",
  "aria-label": "智能体导航"
}, Lr = ["onClick"], Ur = {
  key: 0,
  class: "aa-welcome"
}, zr = { class: "aa-suggestions" }, Jr = ["onClick"], qr = { class: "aa-message-author" }, Hr = { key: 1 }, Fr = {
  key: 1,
  class: "aa-message assistant aa-stream-message",
  "aria-label": "Astra 正在回复",
  "aria-busy": "true"
}, Wr = {
  key: 1,
  class: "aa-thinking",
  role: "status",
  "aria-label": "正在处理"
}, Vr = {
  key: 2,
  class: "aa-result-actions"
}, Gr = ["disabled"], $r = ["disabled"], Br = ["disabled"], Kr = {
  key: 3,
  class: "aa-inline-warning",
  role: "alert"
}, Yr = {
  key: 4,
  class: "aa-result-actions"
}, Xr = {
  key: 0,
  class: "aa-service-note"
}, Qr = ["disabled"], Zr = {
  key: 1,
  class: "aa-service-note"
}, en = {
  key: 2,
  class: "aa-service-note"
}, tn = ["href"], an = { class: "aa-field" }, rn = ["disabled"], nn = {
  key: 0,
  value: ""
}, on = ["value"], sn = {
  key: 0,
  class: "aa-profile-note"
}, ln = ["disabled"], dn = ["disabled"], cn = { class: "aa-field" }, un = { class: "aa-model-input" }, pn = ["disabled"], fn = ["disabled"], mn = { id: "aa-model-list" }, hn = ["value"], vn = ["disabled"], gn = ["disabled"], yn = { class: "aa-field" }, bn = ["value"], wn = { class: "aa-field" }, kn = { class: "aa-field" }, In = { class: "aa-field" }, _n = { class: "aa-field" }, En = ["placeholder"], Sn = ["disabled"], xn = {
  key: 4,
  class: "aa-empty"
}, On = {
  key: 5,
  class: "aa-error",
  role: "alert"
}, jn = {
  key: 0,
  class: "aa-composer"
}, Cn = { class: "aa-prompt-box" }, Dn = ["disabled"], An = ["disabled"], Jn = {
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
    const c = e, s = a, u = L("chat"), m = L(""), p = L([]), g = L([]), b = L(null), o = L(null), l = L(null), i = L(!1), y = L(!1), W = L("idle"), M = L("准备好，开始你的下一个作品。"), K = L(0), P = L({ input: 0, output: 0 }), R = L(-1), z = L(""), Y = L(""), Q = L(null), pe = L(!1), Z = L(""), S = L(!1), V = L([]), B = L(He), H = L(""), ie = L(null), Ee = L(!1), G = L({}), x = L(null), t = L(null), J = L(!1), D = L(!1), te = L(""), j = L(""), be = L(-1), ve = L(0), r = L("design"), n = L(""), k = L(!0);
    let E, h = null, O, se, Se, ge, fe = Promise.resolve(), ce, mt = 0, xe = !1, oe = c.project.id, Ve = oe;
    const q = {
      result: b,
      report: l,
      brief: o,
      applied: D,
      appliedRevision: be,
      baseRevision: R,
      lastPrompt: te,
      elapsed: ve,
      error: z,
      errorCode: j
    };
    function X(f) {
      for (const [d, w] of Object.entries(f)) q[d].value = w;
    }
    const Ge = We(
      () => !D.value && (R.value === -2 || R.value >= 0 && c.revision !== R.value)
    ), ue = We(() => Q.value?.profiles.find((f) => f.id === H.value)), Oe = We(
      () => r.value !== "conversation" && !!b.value?.modified && !i.value && !y.value && !D.value && !Ge.value && l.value?.errors?.length === 0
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
        () => qe("settings", {
          id: "agent-chat:" + f,
          value: p.value.slice(-16).map((d) => ({ role: d.role, content: d.content.slice(0, 5e3) }))
        }).catch(() => {
        }),
        500
      );
    }
    function je(f = !1) {
      f && (k.value = !0), !E && (E = requestAnimationFrame(() => {
        E = null, Xe(() => {
          x.value && k.value && (x.value.scrollTop = x.value.scrollHeight);
        });
      }));
    }
    function $e() {
      x.value && (k.value = x.value.scrollHeight - x.value.scrollTop - x.value.clientHeight < 72);
    }
    function ot(f) {
      const d = f.target;
      d.style.height = "auto", d.style.height = Math.min(150, Math.max(54, d.scrollHeight)) + "px";
    }
    async function Be() {
      if (Ze || !st) {
        Q.value = null, Z.value = "";
        return;
      }
      pe.value = !0, Z.value = "";
      try {
        Q.value = await Ue("settings"), H.value = Q.value.activeProfile, B.value = (await Qe("settings", "agent-model:" + H.value))?.value || ue.value?.model || He;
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
    async function ze() {
      const f = ue.value;
      if (B.value = (await Qe("settings", "agent-model:" + H.value).catch(() => null))?.value || f?.model || "", V.value = [], ie.value = null, st && !Ze && H.value)
        try {
          await Ue("settings", { activeProfile: H.value });
        } catch (d) {
          Z.value = d.message;
        }
    }
    function Lt(f) {
      G.value = {
        id: f?.managed ? void 0 : f?.id,
        name: f?.name || "",
        provider: f?.provider || "openrouter",
        baseUrl: f?.baseUrl || St("openrouter").baseUrl,
        model: f?.model || He,
        apiKey: ""
      }, Ee.value = !0, ie.value = null;
    }
    function pa() {
      const f = St(G.value.provider);
      G.value.baseUrl = f.baseUrl, G.value.model = f.model, G.value.apiKey = "", G.value.name || (G.value.name = f.name);
    }
    async function fa() {
      S.value = !0, Z.value = "";
      try {
        Q.value = await Ue("settings", { profile: G.value }), H.value = Q.value.activeProfile, B.value = ue.value?.model || "", G.value.apiKey = "", Ee.value = !1, ie.value = { ok: !0, message: "模型配置已加密保存" };
      } catch (f) {
        Z.value = f.message;
      } finally {
        S.value = !1;
      }
    }
    async function ma() {
      if (!(!ue.value || ue.value.managed)) {
        S.value = !0;
        try {
          Q.value = await Ue("settings", { remove: H.value }), H.value = Q.value.activeProfile, B.value = ue.value?.model || He;
        } catch (f) {
          Z.value = f.message;
        } finally {
          S.value = !1;
        }
      }
    }
    async function ha() {
      if (H.value) {
        S.value = !0, Z.value = "";
        try {
          const f = await Ue("models", { profileId: H.value, model: B.value });
          V.value = f.models, V.value.length || (Z.value = "厂商未返回模型列表，可直接填写模型 ID");
        } catch (f) {
          Z.value = f.message + "；仍可手动填写模型 ID";
        } finally {
          S.value = !1;
        }
      }
    }
    async function va() {
      S.value = !0, ie.value = null, Z.value = "";
      try {
        const f = await Ue("test", { profileId: H.value, model: B.value });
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
    function ga(f) {
      m.value = f.prompt, t.value?.focus();
    }
    async function ya(f) {
      if (!xe)
        switch (f.type) {
          case "text-delta":
            n.value += f.text, je();
            break;
          case "text-reset":
            n.value = "";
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
            r.value = "design", g.value.push({ id: f.id, name: f.name, args: f.args, state: "running", open: !1 });
            break;
          case "tool-result": {
            const d = g.value.find((w) => w.id === f.id);
            d && Object.assign(d, {
              state: f.ok ? "done" : "error",
              result: f.result,
              duration: f.duration
            });
            break;
          }
        }
    }
    function ba(f, d) {
      ge = { base: f, value: d }, Se || (Se = setTimeout(Ye, 900));
    }
    function Ke() {
      clearTimeout(Se), Se = null, ge = null;
    }
    async function Ye() {
      clearTimeout(Se), Se = null;
      const f = ge;
      ge = null, f && await gt(f.base, f.value);
    }
    async function ht(f = {}) {
      const d = f.retry ? te.value : m.value.trim();
      if (i.value || y.value || pe.value || !d) return;
      if (Ze) {
        await Jt();
        return;
      }
      if (!st) {
        u.value = "settings", Y.value = "纯前端本地模式下暂不可调用服务端 AI 智能体，请在 .env.local 启用独立后端后使用。";
        return;
      }
      if (!H.value || !B.value) {
        u.value = "settings", Z.value = "请先选择一个可用的模型配置";
        return;
      }
      const w = r.value === "conversation" ? h : { tools: g.value, round: K.value, usage: P.value }, le = Object.fromEntries(
        Object.entries(q).map(([ye, ke]) => [ye, ke.value])
      );
      let we;
      try {
        we = aa({
          project: c.project,
          revision: c.revision,
          result: b.value,
          applied: D.value,
          baseRevision: R.value,
          selectedIds: c.selectedIds
        });
      } catch (ye) {
        we = aa({
          project: c.project,
          revision: c.revision,
          selectedIds: c.selectedIds
        }), we.designError = ye.message;
      }
      const yt = !!f.retry && b.value?.modified && !D.value && b.value.intent === d, Pe = b.value && !D.value ? JSON.parse(
        JSON.stringify({
          result: b.value,
          tools: g.value,
          usage: P.value,
          round: K.value
        })
      ) : null;
      n.value = "", k.value = !0;
      let qt = !1;
      r.value = "pending";
      const Ia = we.project, Ce = we.origin, _a = we.selectedIds, Ea = [...p.value];
      Ke(), Ve = Ce.id, R.value = we.baseRevision, D.value = !1, b.value = null, l.value = null, o.value = null, z.value = "", j.value = "", Y.value = "", g.value = [], K.value = 0, P.value = { input: 0, output: 0 }, te.value = d, i.value = !0, s("busy", !0), m.value = "", u.value = "chat", p.value.push({ role: "user", content: yt ? "继续完成上一轮：" + d : d }), Te(), je(), O = new AbortController(), mt = Date.now(), ve.value = 0, clearInterval(ce), ce = setInterval(
        () => ve.value = Math.floor((Date.now() - mt) / 1e3),
        1e3
      );
      try {
        const ye = await Cr({
          project: Ia,
          selectedIds: _a,
          mode: yt ? "refine" : "auto",
          scope: "all",
          prompt: d,
          profileId: H.value,
          model: B.value,
          history: Ea,
          resume: yt,
          designError: we.designError,
          canvasSource: we.continuing ? "pending-draft" : "canvas",
          signal: O.signal,
          onEvent: ya,
          onDraft: async (Le) => {
            xe || c.project.id !== Ce.id || (s("draft", { project: Le, baseRevision: R.value }), await Xe());
          },
          onCheckpoint: (Le) => {
            !xe && c.project.id === Ce.id && ba(Ce, { ...Le, intent: d });
          },
          inspect: async (Le, bt) => (await Xe(), bt?.codeNodeId ? Dr(bt, O.signal) : jr(Le, { ...bt, signal: O.signal }))
        }), ke = ra(we, ye);
        if (xe || c.project.id !== Ce.id) return;
        if (Ke(), ke.kind === "conversation") {
          h = w, X(le), r.value = "conversation", W.value = "complete", M.value = "已回复，画布保持不变", p.value.push({ role: "assistant", content: ke.summary }), n.value = "";
          return;
        }
        h = null, r.value = "design", b.value = { ...ke, intent: d }, l.value = ke.report, qt = !0, ke.noChange ? (s("draft", null), R.value = -1, await fe, await qe("settings", { id: "agent-draft:" + Ce.id, value: null }).catch(() => {
        })) : await gt(Ce, b.value), p.value.push({
          role: "assistant",
          content: ke.summary || (ke.noChange ? "目标已满足，无需修改。" : "设计已完成，检查通过后自动应用。")
        });
      } catch (ye) {
        if (xe || c.project.id !== Ce.id) return;
        Ke(), ye.partial ? (b.value = { ...ra(we, ye.partial), intent: d }, l.value = ye.partial.report, await gt(Ce, b.value)) : Pe ? (R.value = le.baseRevision, b.value = Pe.result, l.value = Pe.result.report, o.value = Pe.result.brief, g.value = Pe.tools, P.value = Pe.usage, K.value = Pe.round, s("draft", { project: Pe.result.project, baseRevision: R.value })) : s("draft", null), !ye.partial && !g.value.some((ke) => it.find((Le) => Le.function.name === ke.name)?.mutates) ? (h = w, X(le), r.value = "conversation") : r.value = "design", j.value = ye.code || "", z.value = O.signal.aborted ? "已停止，完成的部分已保留，可继续完成。" : ye.message, W.value = O.signal.aborted ? "stopped" : "error", M.value = z.value, p.value.push({ role: "assistant", content: z.value });
      } finally {
        n.value = "", clearInterval(ce), i.value = !1, s("busy", !1), Te(), je();
      }
      qt && !xe && !O.signal.aborted && Oe.value && await zt(!0);
    }
    function Ut() {
      ht({ retry: !0 });
    }
    async function wa() {
      if (!(!c.undoDesign || be.value !== c.revision)) {
        y.value = !0;
        try {
          await c.undoDesign(be.value), D.value = !1, b.value = null, l.value = null, o.value = null, R.value = -1, M.value = "已撤销本轮，上一版本完整保留", p.value.push({ role: "assistant", content: M.value }), Te();
        } catch (f) {
          z.value = f.message;
        } finally {
          y.value = !1;
        }
      }
    }
    async function zt(f = !1) {
      if (!Oe.value) return;
      const d = Ve;
      y.value = !0, z.value = "";
      try {
        await c.applyDesign({
          project: b.value.project,
          baseRevision: R.value,
          mode: b.value.mode || "auto"
        }), D.value = !0, await Xe(), be.value = c.revision, R.value = -1, Ke(), await fe, await qe("settings", { id: "agent-draft:" + d, value: null }).catch(() => {
        }), M.value = f === !0 ? "已自动应用，可继续修改或撤销本轮操作" : "作品已应用，所有组件仍可继续编辑", s("draft", null);
      } catch (w) {
        z.value = w.message;
      } finally {
        y.value = !1;
      }
    }
    function ka() {
      i.value || (Ke(), fe.then(() => qe("settings", { id: "agent-draft:" + Ve, value: null })).catch(() => {
      }), s("draft", null), b.value = null, l.value = null, o.value = null, z.value = "", j.value = "", Y.value = "", h = null, R.value = -1, W.value = "idle", M.value = "草稿已收起，原稿保持不变");
    }
    async function Jt() {
      J.value = !0;
      try {
        await rr(JSON.parse(JSON.stringify(c.project)), { prompt: m.value }), s("notify", "当前项目和本机素材已带入完整服务版");
      } catch (f) {
        s("notify", f.message);
      } finally {
        J.value = !1;
      }
    }
    wt(
      () => c.project.id,
      async (f) => {
        if (oe !== f) {
          if (O?.abort(), Ye(), clearTimeout(se), oe = f, y.value) {
            Te();
            return;
          }
          p.value = [], g.value = [], h = null, r.value = "design", o.value = null, P.value = { input: 0, output: 0 }, K.value = 0, W.value = "idle", M.value = "准备好，开始你的下一个作品。", z.value = "", j.value = "", Y.value = "", D.value = !1, be.value = -1, te.value = "", ve.value = 0, y.value || (s("draft", null), b.value = null, l.value = null, R.value = -1);
          try {
            const d = await Qe("settings", "agent-chat:" + f);
            oe === f && (p.value = d?.value || []);
          } catch {
          }
        }
      }
    ), wt(B, (f) => {
      H.value && f.trim() && qe("settings", { id: "agent-model:" + H.value, value: f.trim() }).catch(
        () => {
        }
      );
    }), wt(
      () => c.visible,
      (f) => {
        f && Xe(() => t.value?.focus());
      }
    );
    function vt() {
      try {
        const f = JSON.parse(sessionStorage.getItem("astra:agent-intent") || "null");
        f && (m.value = f.prompt, sessionStorage.removeItem("astra:agent-intent"));
      } catch {
      }
    }
    async function gt(f, d) {
      const w = {
        id: "agent-draft:" + f.id,
        value: {
          result: d,
          baseProject: jt(f),
          mode: d.mode || "auto",
          lastPrompt: te.value,
          tools: g.value.slice(-40).map((le) => ({
            ...le,
            args: _e(le.args, 0, 600),
            result: _e(le.result, 0, 1e3)
          })),
          usage: P.value,
          round: K.value
        }
      };
      fe = fe.catch(() => {
      }).then(() => qe("settings", JSON.parse(JSON.stringify(w))));
      try {
        await fe;
      } catch {
        Y.value = "本机草稿存储不可用，请在关闭页面前应用或导出作品。";
      }
    }
    return Sa(async () => {
      window.addEventListener("astra:agent-intent", vt), window.addEventListener("pagehide", Ye), vt(), Be();
      try {
        const f = oe, d = await Qe("settings", "agent-chat:" + f);
        if (oe !== f) return;
        p.value.length || (p.value = d?.value || []), te.value = [...p.value].reverse().find((le) => le.role === "user")?.content || "";
        const w = await Qe("settings", "agent-draft:" + f);
        if (oe !== f) return;
        if (w?.value?.result) {
          Ve = f, te.value = w.value.lastPrompt || te.value, b.value = w.value.result, l.value = b.value.report, o.value = b.value.brief, g.value = w.value.tools || [], P.value = w.value.usage || b.value.tokens || { input: 0, output: 0 }, K.value = w.value.round || b.value.rounds || 0;
          let le = !1;
          try {
            le = jt(c.project) === jt(JSON.parse(w.value.baseProject));
          } catch {
          }
          R.value = le ? c.revision : -2, le ? s("draft", { project: b.value.project, baseRevision: R.value }) : z.value = "已恢复上次草稿，但原项目已经变化，请重新生成以保留手动修改", M.value = b.value.interrupted ? "已恢复执行进度，可继续完成" : "已恢复上次生成的草稿";
        }
      } catch {
      }
    }), xa(() => {
      window.removeEventListener("astra:agent-intent", vt), window.removeEventListener("pagehide", Ye), Ye(), clearInterval(ce), xe = !0, cancelAnimationFrame(E), O?.abort(), clearTimeout(se), G.value.apiKey = "";
    }), (f, d) => De((C(), N("aside", Pr, [
      I("header", Mr, [
        I("span", Rr, [
          ae(U(It), {
            size: 18,
            "stroke-width": 1.5
          })
        ]),
        d[17] || (d[17] = I("div", null, [
          I("strong", null, "Astra Copilot"),
          I("small", null, "让想法成为作品")
        ], -1)),
        I("button", {
          class: "aa-icon",
          "aria-label": "关闭智能体面板",
          onClick: d[0] || (d[0] = (w) => s("close"))
        }, [
          ae(U(Kt), { size: 17 })
        ])
      ]),
      I("nav", Tr, [
        (C(!0), N(de, null, Re([
          { id: "chat", name: "对话", icon: U(It) },
          { id: "settings", name: "模型设置", icon: U(Ba) }
        ], (w) => (C(), N("button", {
          key: w.id,
          class: Fe({ active: u.value === w.id }),
          onClick: (le) => u.value = w.id
        }, [
          (C(), Me(kt(w.icon), { size: 13 })),
          $(ne(w.name), 1)
        ], 10, Lr))), 128))
      ]),
      I("div", {
        ref_key: "content",
        ref: x,
        class: "aa-content",
        onScroll: $e
      }, [
        u.value === "chat" ? (C(), N(de, { key: 0 }, [
          p.value.length ? re("", !0) : (C(), N("div", Ur, [
            d[18] || (d[18] = I("span", { class: "aa-eyebrow" }, "YOUR CREATIVE PARTNER", -1)),
            d[19] || (d[19] = I("h2", null, [
              $("从一个想法开始，"),
              I("br"),
              $("让数据拥有形状。")
            ], -1)),
            d[20] || (d[20] = I("p", null, "描述你想要的作品，或继续修改当前画布。", -1)),
            I("div", zr, [
              (C(), N(de, null, Re(me, (w) => I("button", {
                key: w.label,
                onClick: (le) => ga(w)
              }, [
                I("span", null, [
                  ae(U(It), { size: 12 }),
                  $(ne(w.label), 1)
                ]),
                ae(U(Et), { size: 13 })
              ], 8, Jr)), 64))
            ])
          ])),
          (C(!0), N(de, null, Re(p.value, (w, le) => (C(), N("div", {
            key: le,
            class: Fe(["aa-message", w.role])
          }, [
            I("span", qr, ne(w.role === "user" ? "你" : "Astra"), 1),
            w.role === "assistant" ? (C(), Me(na, {
              key: 0,
              content: w.content
            }, null, 8, ["content"])) : (C(), N("p", Hr, ne(w.content), 1))
          ], 2))), 128)),
          i.value ? (C(), N("div", Fr, [
            d[22] || (d[22] = I("span", { class: "aa-message-author" }, "Astra", -1)),
            n.value ? (C(), Me(na, {
              key: 0,
              content: n.value,
              streaming: !0
            }, null, 8, ["content"])) : (C(), N("div", Wr, [...d[21] || (d[21] = [
              I("i", null, null, -1),
              I("i", null, null, -1),
              I("i", null, null, -1)
            ])]))
          ])) : re("", !0),
          !i.value && b.value ? (C(), N("div", Vr, [
            D.value ? (C(), N(de, { key: 0 }, [
              I("span", null, [
                ae(U(Ka), { size: 12 }),
                d[23] || (d[23] = $("已应用", -1))
              ]),
              I("button", {
                disabled: !e.undoDesign || y.value || be.value !== e.revision,
                onClick: wa
              }, [
                ae(U(Ya), { size: 12 }),
                d[24] || (d[24] = $("撤销本轮 ", -1))
              ], 8, Gr)
            ], 64)) : b.value.modified ? (C(), N(de, { key: 1 }, [
              Oe.value ? (C(), N("button", {
                key: 0,
                disabled: y.value,
                onClick: zt
              }, "应用到画布", 8, $r)) : re("", !0),
              b.value.interrupted || l.value?.errors?.length ? (C(), N("button", {
                key: 1,
                disabled: y.value || Ge.value,
                onClick: Ut
              }, " 继续完成", 8, Br)) : re("", !0),
              I("button", { onClick: ka }, "收起草稿")
            ], 64)) : re("", !0)
          ])) : re("", !0),
          !i.value && Ge.value && b.value?.modified && !D.value ? (C(), N("p", Kr, " 画布已有手动修改，请重新提出修改要求，以保留最新内容。 ")) : re("", !0),
          !i.value && z.value && !b.value ? (C(), N("div", Yr, [
            I("button", { onClick: Ut }, "重试本轮"),
            j.value.startsWith("PROVIDER_") ? (C(), N("button", {
              key: 0,
              onClick: d[1] || (d[1] = (w) => u.value = "settings")
            }, " 检查模型设置 ")) : re("", !0)
          ])) : re("", !0)
        ], 64)) : (C(), N(de, { key: 1 }, [
          d[45] || (d[45] = I("div", { class: "aa-section-intro" }, [
            I("span", { class: "aa-eyebrow" }, "MODEL CONNECTION"),
            I("h3", null, "选择你的创作引擎。"),
            I("p", null, "国内外模型与自定义兼容接口。默认使用 OpenRouter / Claude Haiku 5.5。")
          ], -1)),
          U(Ze) ? (C(), N("div", Xr, [
            ae(U(_t), { size: 19 }),
            d[25] || (d[25] = I("strong", null, "模型密钥由服务端保管", -1)),
            d[26] || (d[26] = I("p", null, " GitHub Pages 提供完整编辑能力。智能创作需要 Worker 服务；可携带当前作品与本机素材进入完整服务版。 ", -1)),
            I("button", {
              class: "aa-primary",
              disabled: J.value,
              onClick: Jt
            }, [
              $(ne(J.value ? "正在传递项目…" : "携带项目打开智能创作"), 1),
              ae(U(Et), { size: 13 })
            ], 8, Qr)
          ])) : U(st) ? Q.value?.signInRequired ? (C(), N("div", en, [
            ae(U(nr), { size: 19 }),
            d[30] || (d[30] = I("strong", null, "登录后连接你的模型", -1)),
            d[31] || (d[31] = I("p", null, " 默认模型仅向工作空间所有者开放。其他用户可以配置自己的 API Key，密钥在服务端加密保存。 ", -1)),
            I("a", {
              class: "aa-primary",
              href: Q.value.signInUrl,
              target: "_top"
            }, [
              d[29] || (d[29] = $("登录并继续 ", -1)),
              ae(U(Et), { size: 13 })
            ], 8, tn),
            I("button", {
              class: "aa-text-button",
              onClick: Be
            }, "已登录，刷新连接")
          ])) : pe.value ? (C(), N("div", xn, [
            ae(U(lt), {
              class: "spin",
              size: 20
            }),
            d[44] || (d[44] = $("正在读取安全配置…", -1))
          ])) : (C(), N(de, { key: 3 }, [
            I("label", an, [
              d[32] || (d[32] = $("模型配置", -1)),
              De(I("select", {
                "onUpdate:modelValue": d[2] || (d[2] = (w) => H.value = w),
                disabled: i.value || S.value,
                "aria-label": "模型配置",
                onChange: ze
              }, [
                Q.value?.profiles?.length ? re("", !0) : (C(), N("option", nn, "请添加模型配置")),
                (C(!0), N(de, null, Re(Q.value?.profiles || [], (w) => (C(), N("option", {
                  key: w.id,
                  value: w.id
                }, ne(w.name) + " · " + ne(U(St)(w.provider)?.name), 9, on))), 128))
              ], 40, rn), [
                [Ht, H.value]
              ])
            ]),
            ue.value ? (C(), N("div", sn, [
              I("span", null, [
                ae(U(_t), { size: 11 }),
                $(ne(ue.value.managed ? "工作空间运行时 Secret" : "服务端 AES-GCM 加密"), 1)
              ]),
              ue.value.managed ? re("", !0) : (C(), N("button", {
                key: 0,
                disabled: i.value,
                onClick: d[3] || (d[3] = (w) => Lt(ue.value))
              }, " 编辑", 8, ln)),
              ue.value.managed ? re("", !0) : (C(), N("button", {
                key: 1,
                class: "aa-icon",
                disabled: i.value,
                "aria-label": "删除模型配置",
                onClick: ma
              }, [
                ae(U(Xa), { size: 12 })
              ], 8, dn))
            ])) : re("", !0),
            I("label", cn, [
              d[33] || (d[33] = $("模型 ID ", -1)),
              I("div", un, [
                De(I("input", {
                  "onUpdate:modelValue": d[4] || (d[4] = (w) => B.value = w),
                  disabled: i.value,
                  "aria-label": "模型 ID",
                  list: "aa-model-list",
                  placeholder: "选择或填写模型 ID"
                }, null, 8, pn), [
                  [Je, B.value]
                ]),
                I("button", {
                  disabled: i.value || S.value || !H.value,
                  "aria-label": "刷新模型列表",
                  onClick: ha
                }, [
                  ae(U(ir), { size: 13 })
                ], 8, fn)
              ]),
              I("datalist", mn, [
                (C(!0), N(de, null, Re(V.value, (w) => (C(), N("option", {
                  key: w.id,
                  value: w.id
                }, ne(w.name), 9, hn))), 128))
              ]),
              d[34] || (d[34] = I("small", null, "可刷新厂商模型列表，也可手动输入。", -1))
            ]),
            I("button", {
              class: "aa-outline aa-wide",
              disabled: i.value || S.value || !H.value || !B.value,
              onClick: va
            }, [
              (C(), Me(kt(S.value ? U(lt) : U(Qa)), {
                class: Fe({ spin: S.value }),
                size: 13
              }, null, 8, ["class"])),
              $(ne(S.value ? "正在连接…" : "测试连接与工具调用"), 1)
            ], 8, vn),
            ie.value ? (C(), N("p", {
              key: 1,
              class: Fe(["aa-connection", { failed: !ie.value.ok }])
            }, [
              (C(), Me(kt(ie.value.ok ? U(Za) : U(Bt)), { size: 14 })),
              $(ne(ie.value.message), 1)
            ], 2)) : re("", !0),
            I("button", {
              class: "aa-new-profile",
              disabled: i.value,
              onClick: d[5] || (d[5] = (w) => Lt())
            }, [
              ae(U(er), { size: 14 }),
              d[35] || (d[35] = $("添加其他厂商或自定义接口 ", -1))
            ], 8, gn),
            Ee.value ? (C(), N("form", {
              key: 2,
              class: "aa-profile-form",
              onSubmit: Ft(fa, ["prevent"])
            }, [
              I("div", null, [
                I("strong", null, ne(G.value.id ? "编辑模型配置" : "新的模型连接"), 1),
                I("button", {
                  type: "button",
                  "aria-label": "关闭模型表单",
                  onClick: d[6] || (d[6] = (w) => {
                    Ee.value = !1, G.value.apiKey = "";
                  })
                }, [
                  ae(U(Kt), { size: 14 })
                ])
              ]),
              I("label", yn, [
                d[36] || (d[36] = $("模型厂商", -1)),
                De(I("select", {
                  "onUpdate:modelValue": d[7] || (d[7] = (w) => G.value.provider = w),
                  "aria-label": "模型厂商",
                  onChange: pa
                }, [
                  (C(!0), N(de, null, Re(U(da), (w) => (C(), N("option", {
                    key: w.id,
                    value: w.id
                  }, ne(w.name) + " · " + ne(w.region), 9, bn))), 128))
                ], 544), [
                  [Ht, G.value.provider]
                ])
              ]),
              I("label", wn, [
                d[37] || (d[37] = $("连接名称", -1)),
                De(I("input", {
                  "onUpdate:modelValue": d[8] || (d[8] = (w) => G.value.name = w),
                  "aria-label": "连接名称",
                  maxlength: "60",
                  placeholder: "我的创作模型"
                }, null, 512), [
                  [Je, G.value.name]
                ])
              ]),
              I("label", kn, [
                d[38] || (d[38] = $("API Base URL", -1)),
                De(I("input", {
                  "onUpdate:modelValue": d[9] || (d[9] = (w) => G.value.baseUrl = w),
                  "aria-label": "API Base URL",
                  required: "",
                  type: "url",
                  placeholder: "https://…/v1"
                }, null, 512), [
                  [Je, G.value.baseUrl]
                ])
              ]),
              I("label", In, [
                d[39] || (d[39] = $("模型 ID", -1)),
                De(I("input", {
                  "onUpdate:modelValue": d[10] || (d[10] = (w) => G.value.model = w),
                  "aria-label": "新配置模型 ID",
                  required: "",
                  maxlength: "180"
                }, null, 512), [
                  [Je, G.value.model]
                ])
              ]),
              I("label", _n, [
                d[40] || (d[40] = $("API Key", -1)),
                De(I("input", {
                  "onUpdate:modelValue": d[11] || (d[11] = (w) => G.value.apiKey = w),
                  "aria-label": "API Key",
                  type: "password",
                  autocomplete: "off",
                  spellcheck: "false",
                  placeholder: G.value.id ? "留空保留已保存的密钥" : "仅发送到服务端加密保存"
                }, null, 8, En), [
                  [Je, G.value.apiKey]
                ]),
                d[41] || (d[41] = I("small", null, "密钥不会写入项目、导出包或浏览器持久存储。更换接口后需重新填写。", -1))
              ]),
              I("button", {
                class: "aa-primary aa-wide",
                disabled: S.value
              }, [
                S.value ? (C(), Me(U(lt), {
                  key: 0,
                  class: "spin",
                  size: 13
                })) : re("", !0),
                d[42] || (d[42] = $("加密保存连接 ", -1))
              ], 8, Sn)
            ], 32)) : re("", !0),
            d[43] || (d[43] = I("p", { class: "aa-settings-foot" }, " 连接其他厂商时使用该厂商的密钥。OpenRouter 的模型也可以来自国内外不同提供方。模型需支持函数工具调用。 ", -1))
          ], 64)) : (C(), N("div", Zr, [
            ae(U(_t), { size: 19 }),
            d[27] || (d[27] = I("strong", null, "纯前端本地独立模式", -1)),
            d[28] || (d[28] = I("p", null, [
              $(" 大模型 API Key 校验、AES 加密存储与流式工具执行依赖独立后端 "),
              I("code", null, "big-screen-astra-pro-server"),
              $("。如需使用智能创作，请启动后端并在前端 "),
              I("code", null, ".env.local"),
              $(" 中设置 "),
              I("code", null, "VITE_ENABLE_BACKEND=true"),
              $("。 ")
            ], -1))
          ])),
          Z.value ? (C(), N("p", On, [
            ae(U(Bt), { size: 13 }),
            $(ne(Z.value), 1)
          ])) : re("", !0)
        ], 64))
      ], 544),
      u.value === "chat" ? (C(), N("footer", jn, [
        k.value ? re("", !0) : (C(), N("button", {
          key: 0,
          class: "aa-jump-latest",
          onClick: d[12] || (d[12] = (w) => je(!0))
        }, " 查看最新回复 ↓ ")),
        I("div", Cn, [
          De(I("textarea", {
            ref_key: "input",
            ref: t,
            "onUpdate:modelValue": d[13] || (d[13] = (w) => m.value = w),
            disabled: y.value,
            "aria-label": "描述你想要的大屏",
            rows: "2",
            maxlength: "3000",
            placeholder: "描述想法，或修改当前作品…",
            onInput: ot,
            onKeydown: d[14] || (d[14] = Oa(Ft((w) => !w.isComposing && (w.preventDefault(), !i.value && ht()), ["exact"]), ["enter"]))
          }, null, 40, Dn), [
            [Je, m.value]
          ]),
          I("div", null, [
            I("button", {
              class: "aa-model-chip",
              onClick: d[15] || (d[15] = (w) => u.value = "settings")
            }, [
              d[46] || (d[46] = I("span", null, null, -1)),
              $(ne(U(Ze) ? "连接智能服务" : B.value === U(He) ? "Claude Haiku 5.5" : B.value || "选择模型"), 1),
              ae(U(tr), { size: 10 })
            ]),
            i.value ? (C(), N("button", {
              key: 0,
              class: "aa-send aa-stop",
              "aria-label": "停止生成",
              onClick: d[16] || (d[16] = (w) => U(O)?.abort())
            }, [
              ae(U(or), {
                size: 12,
                fill: "currentColor"
              })
            ])) : (C(), N("button", {
              key: 1,
              class: "aa-send",
              disabled: y.value || pe.value || !m.value.trim() || J.value,
              "aria-label": "开始智能创作",
              onClick: ht
            }, [
              J.value ? (C(), Me(U(lt), {
                key: 0,
                class: "spin",
                size: 16
              })) : (C(), Me(U(ar), {
                key: 1,
                size: 17
              }))
            ], 8, An))
          ])
        ]),
        I("small", null, ne(pe.value ? "正在连接模型…" : e.selectedIds.length ? "已选 " + e.selectedIds.length + " 项 · Enter 发送" : "Enter 发送 · Shift + Enter 换行"), 1)
      ])) : re("", !0)
    ], 512)), [
      [ja, e.visible]
    ]);
  }
};
export {
  Jn as default
};
