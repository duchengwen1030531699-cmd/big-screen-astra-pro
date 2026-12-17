import { shallowRef as ue, computed as te, provide as bt, inject as Lt, defineComponent as Mt, ref as Te, watch as De, onScopeDispose as wt, watchEffect as At, resolveComponent as Ct, openBlock as le, createElementBlock as ce, normalizeClass as Ie, toDisplayString as ye, createCommentVNode as Le, createElementVNode as ne, normalizeStyle as St, withModifiers as et, createVNode as xt, unref as tt, Fragment as Bt, renderList as kt } from "vue";
import { E as qt } from "./context-mhyp4Uo8.js";
import nt from "dompurify";
import { b as Tt } from "./ScreenPlayer-8OJsaJO-.js";
const at = "http://www.w3.org/2000/svg", Dt = "svg-ext-value";
function Et(e) {
  let o;
  try {
    o = JSON.parse(e.replace(/^\uFEFF/, ""));
  } catch {
    throw new Error("项目文件需要包含有效的 JSON。");
  }
  if (!ze(o) || !ze(o.hmi) || !Array.isArray(o.hmi.views))
    throw new Error("项目文件缺少 FUXA 画面列表。");
  const t = /* @__PURE__ */ new Set();
  for (const i of o.hmi.views) {
    if (!ze(i) || typeof i.id != "string" || !i.id || t.has(i.id) || typeof i.name != "string")
      throw new Error("项目包含无效或重复的画面标识。");
    t.add(i.id);
  }
  return o;
}
function ze(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function _e(e) {
  return e.type === "svg" || !e.type && typeof e.svgcontent == "string";
}
function he(e) {
  const o = crypto.getRandomValues(new Uint8Array(16)), t = Array.from(o, (i) => i.toString(16).padStart(2, "0")).join("");
  return e + t;
}
function st(e, o = 1920, t = 1080, i = "") {
  return {
    id: he("v_"),
    name: e,
    type: "svg",
    profile: { width: o, height: t, bkcolor: i },
    items: {},
    variables: {},
    property: { events: [] },
    svgcontent: `<svg xmlns="${at}" width="${o}" height="${t}"><g><title>Layer 1</title></g></svg>`
  };
}
function ot(e = 1920, o = 1080, t = "") {
  const i = st("主组态画面", e, o, t);
  return {
    name: "工业组态项目",
    hmi: {
      views: [i],
      layout: { start: i.id }
    },
    dataSources: []
  };
}
function Nt(e, o) {
  const t = [...e.hmi.views], i = t.findIndex((l) => l.id === o.id);
  return i < 0 ? t.push(o) : t[i] = o, { ...e, hmi: { ...e.hmi, views: t } };
}
function Vt(e) {
  const o = e?.server, t = o?.id ?? "0", i = Object.entries(e?.devices ?? {}).filter(([l, m]) => !!m && typeof m == "object" && (!o || (m.id ?? l) !== t));
  return o && i.unshift([t, o]), i;
}
function Pt(e) {
  const o = /* @__PURE__ */ new Map(), t = Vt(e);
  for (const [i, l] of t)
    if (!(!l || typeof l != "object"))
      for (const [m, b] of Object.entries(l.tags ?? {})) {
        if (!b || typeof b != "object") continue;
        const d = b.id || m, p = l.name || i, f = b.name || m;
        let a = b.init;
        l.type === "internal" && (b.type === "boolean" ? a = ["1", "true"].includes(String(a).trim().toLowerCase()) ? "1" : "0" : a == null || a === "" ? a = b.type === "number" ? "0" : "" : a = String(a)), o.set(d, {
          id: d,
          name: f,
          device: p,
          local: l.type === "internal",
          initial: a,
          legacy: [f, m, b.address].filter(Boolean).map((s) => p + "^~^" + s)
        });
      }
  return [...o.values()];
}
function Eo(e) {
  return e instanceof Error ? e.message : "操作失败，请重试。";
}
const No = !1;
function Se(e) {
  return JSON.parse(JSON.stringify(e));
}
function Kt(e) {
  const o = e && e.hmi && Array.isArray(e.hmi.views) && e.hmi.views.length ? Se(e) : ot(), t = ue(o), i = ue(null), l = te(() => i.value ?? t.value);
  function m(r) {
    r && r.hmi && Array.isArray(r.hmi.views) && r.hmi.views.length ? t.value = Se(r) : t.value?.hmi?.views?.length ? t.value = Se(t.value) : t.value = ot(), i.value = null;
  }
  function b(r) {
    i.value = Et(r);
  }
  async function d(r) {
    const y = l.value;
    if (y.hmi.views.some((h) => h.id !== r.id && h.name === r.name))
      throw new Error("已有同名画面，请更换名称。");
    const L = Nt(y, Se(r));
    if (i.value) {
      i.value = L;
      return;
    }
    t.value = L;
  }
  function p(r) {
    const y = l.value, L = y.hmi.views.filter((D) => D.id !== r), h = L.length ? L : [st("主组态画面")], C = y.hmi.layout?.start === r ? h[0].id : y.hmi.layout?.start, x = {
      ...y,
      hmi: {
        ...y.hmi,
        views: h,
        layout: { ...y.hmi.layout, start: C }
      }
    };
    if (i.value) {
      i.value = x;
      return;
    }
    t.value = x;
  }
  async function f(r) {
    const L = { ...l.value, dataSources: JSON.parse(JSON.stringify(r)) };
    if (i.value) {
      i.value = L;
      return;
    }
    t.value = L;
  }
  async function a() {
    i.value && (t.value = i.value, i.value = null);
  }
  function s() {
    i.value = null;
  }
  function c() {
    const r = URL.createObjectURL(
      new Blob([JSON.stringify(l.value, null, 2)], { type: "application/json" })
    ), y = document.createElement("a");
    y.download = (l.value.name || "scada-project").replace(/[\\/:*?"<>|]/g, "_") + ".fuxap", y.href = r, y.click(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
  }
  function n() {
    return Se(l.value);
  }
  return {
    current: l,
    imported: i,
    load: m,
    importFile: b,
    saveView: d,
    deleteView: p,
    saveDataSources: f,
    applyImport: a,
    discardImport: s,
    exportFile: c,
    getSnapshot: n
  };
}
const lt = /* @__PURE__ */ Symbol("aw-scada-store");
function Vo(e) {
  return bt(lt, e), e;
}
let Ge = null;
function Zt() {
  const e = Lt(lt, null);
  return e || (Ge || (Ge = Kt()), Ge);
}
const ct = {
  lamp: "指示灯",
  bar: "进度条",
  button: "按钮",
  pump: "水泵",
  valve: "阀门"
}, Pe = {
  route: "折线管道",
  pipe: "管道",
  progress: "进度表",
  semaphore: "信号灯",
  line: "直线",
  rect: "矩形",
  circle: "圆形",
  ellipse: "椭圆",
  text: "文本",
  value: "实时数值",
  symbol: "工业图形",
  group: "组合",
  ...ct
}, Ke = "svg-ext-studio-", me = { pipe: "svg-ext-pipe", progress: "svg-ext-gauge_progress", semaphore: "svg-ext-gauge_semaphore", value: Dt };
function pt(e) {
  return /^svg-ext-((shapes|ape|proceng|open)(-|$)|motor$|valve$)/.test(e ?? "") ? "symbol" : Object.entries(me).find(([, o]) => o === e)?.[0];
}
function ut(e) {
  const o = e.getAttribute("type") ?? "";
  if (o === "svg-ext-group") return "group";
  const t = pt(o);
  return t || (o.startsWith(Ke) && Object.hasOwn(ct, o.slice(Ke.length)) ? o.slice(Ke.length) : e.localName);
}
function Re(e) {
  const o = ut(e);
  return o === "symbol" || Object.hasOwn(Pe, o);
}
function pe(e) {
  return e && /^#[0-9a-f]{6}$/i.test(e) ? e : void 0;
}
function Ft(e) {
  return ["pump", "valve", "lamp"].includes(e) ? "#16a37c" : ["button", "bar"].includes(e) ? "#2459ca" : ["text", "value"].includes(e) ? "#172a46" : "#dce8ff";
}
function Ht(e) {
  const o = Ft(e), t = { stroke: "#254465", "stroke-width": 2, "stroke-linejoin": "round" }, i = [];
  function l(m, b, d) {
    i.push({ element: m, attr: b, text: d });
  }
  return e === "lamp" ? (l("circle", { cx: 18, cy: 18, r: 17, fill: "#eef3f8", ...t }), l("circle", { cx: 18, cy: 18, r: 12, fill: o })) : e === "bar" ? (l("rect", { width: 180, height: 20, rx: 4, fill: "#dde5ee" }), l("rect", { width: 108, height: 20, rx: 4, fill: o })) : e === "button" ? (l("rect", { width: 120, height: 40, rx: 6, fill: o }), l("text", { x: 60, y: 26, "text-anchor": "middle", "font-size": 16, fill: "#ffffff" }, "查看详情")) : e === "pump" ? (l("path", { d: "M10 64 L22 44 H42 L54 64 Z", fill: "#c7d5e5", ...t }), l("path", { d: "M31 5 H70 V19 H56 A27 27 0 1 1 31 5 Z", fill: o, ...t }), l("path", { d: "M22 18 L46 32 L22 46 Z", fill: "#ffffff" })) : (l("path", { d: "M0 14 L64 46 V14 L0 46 Z", fill: o, ...t }), l("path", { d: "M32 30 V2 M17 2 H47", fill: "none", ...t }), l("circle", { cx: 32, cy: 30, r: 5, fill: "#ffffff", ...t })), { type: Ke + e, parts: i };
}
function Ot(e, o) {
  return o === "progress" ? e.querySelector('[id^="B-GXP_"]') ?? e.children[1] : o === "semaphore" ? e.querySelector("ellipse, circle") ?? e : o === "pipe" ? e.querySelector('[id^="pPIE_"]') ?? e.children[1] : o === "value" ? e.querySelector("text") : o === "lamp" || o === "bar" || o === "pump" ? e.children[1] : o === "button" || o === "valve" ? e.firstElementChild : e;
}
const It = /* @__PURE__ */ JSON.parse('[{"name":"shapes-rectangle","ico":"shape-rectangle.svg","content":[{"id":"","type":"rect","attr":{"width":"40","height":"40"}}],"group":"基础图形","title":"矩形"},{"name":"shapes-circle","ico":"shape-circle.svg","content":[{"id":"","type":"ellipse","attr":{"cx":"20","cy":"20","rx":"20.5","ry":"20.5"}}],"group":"基础图形","title":"圆形"},{"name":"shapes-diamond","ico":"shape-diamond.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 0 L 40 20 L 20 40 L 0 20 Z"}}],"group":"基础图形","title":"菱形"},{"name":"shapes-triangle","ico":"shape-triangle.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 30 20 L 0 40 Z"}}],"group":"基础图形","title":"三角形"},{"name":"shapes-halfcircle","ico":"shape-halfcircle.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 C 0 11.05 8.95 20 20 20 C 31.05 20 40 11.05 40 0 Z"}}],"group":"基础图形","title":"半圆"},{"name":"shapes-delay","ico":"shape-delay.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 30 0 Q 40 0 40 10 Q 40 20 30 20 L 0 20 Z"}}],"group":"基础图形","title":"延迟"},{"name":"shapes-looplimit","ico":"shape-looplimit.svg","content":[{"id":"","type":"path","attr":{"d":"M 12 0 L 28 0 L 40 9.6 L 40 32 L 0 32 L 0 9.6 Z"}}],"group":"基础图形","title":"循环限制"},{"name":"shapes-prepara","ico":"shape-prepara.svg","content":[{"id":"","type":"path","attr":{"d":"M 10 0 L 30 0 L 40 13.34 L 30 26.67 L 10 26.67 L 0 13.34 Z"}}],"group":"基础图形","title":"准备"},{"name":"shapes-trape","ico":"shape-trape.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 L 8 0 L 32 0 L 40 20 Z"}}],"group":"基础图形","title":"梯形"},{"name":"shapes-offpage","ico":"shape-offpage.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 40 0 L 40 15 L 20 30 L 0 15 Z"}}],"group":"基础图形","title":"跨页连接"},{"name":"shapes-parallelogram","ico":"shape-parallelogram.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 60 L 24 0 L 120 0 L 96 60 Z"}}],"group":"基础图形","title":"平行四边形"},{"name":"shapes-maninput","ico":"shape-maninput.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 80 L 0 30 L 80 0 L 80 80 Z"}}],"group":"基础图形","title":"手动输入"},{"name":"shapes-pentagon","ico":"shape-pentagon.svg","content":[{"id":"","type":"path","attr":{"d":"M 17.16 80 L 0 29.33 L 45 0 L 90 29.33 L 72.84 80 Z"}}],"group":"基础图形","title":"五边形"},{"name":"shapes-octagon","ico":"shape-octagon.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 70 0 L 100 30 L 100 70 L 70 100 L 30 100 L 0 70 L 0 30 Z"}}],"group":"基础图形","title":"八边形"},{"name":"shapes-ticket","ico":"shape-ticket.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 29 0 L 29 0 L 40 10 L 29 20 L 29 20 L 0 20 L 0 10 Z"}}],"group":"基础图形","title":"票据"},{"name":"shapes-display","ico":"shape-display.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 L 22.5 0 L 70 0 Q 90 0 90 20 Q 90 40 70 40 L 22.5 40 Z"}}],"group":"基础图形","title":"显示器"},{"name":"shapes-or2","ico":"shape-or2.svg","content":[{"id":"","type":"path","attr":{"d":"M 80,40 A 40,40 0 0 1 40,80 40,40 0 0 1 0,40 40,40 0 0 1 40,0 40,40 0 0 1 80,40 M 0,40 H 80 M 40,0 V 80 Z"}}],"group":"基础图形","title":"或门Ⅱ"},{"name":"shapes-vor","ico":"shape-vor.svg","content":[{"id":"","type":"path","attr":{"d":"M 80,40 A 40,40 0 0 1 40,80 40,40 0 0 1 0,40 40,40 0 0 1 40,0 40,40 0 0 1 80,40 M 0,40 H 80 Z"}}],"group":"基础图形","title":"逻辑或"},{"name":"shapes-tape","ico":"shape-tape.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 Q 30 56 60 20 Q 90 -16 120 20 L 120 80 Q 90 44 60 80 Q 30 116 0 80 L 0 20 Z"}}],"group":"基础图形","title":"纸带"},{"name":"shapes-docu","ico":"shape-docu.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 120 0 L 120 59 Q 90 21.2 60 59 Q 30 96.8 0 59 L 0 21 Z"}}],"group":"基础图形","title":"文档"},{"name":"shapes-cloud","ico":"shape-cloud.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 17.5 C 4 17.5 0 35 12.8 38.5 C 0 46.2 14.4 63 24.8 56 C 32 70 56 70 64 56 C 80 56 80 42 70 35 C 80 21 64 7 50 14 C 40 3.5 24 3.5 20 17.5 Z"}}],"group":"基础图形","title":"云形"},{"name":"shapes-or","ico":"shape-or.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 Q 60 0 60 40 Q 60 80 0 80 Q 30 40 0 0 Z"}}],"group":"基础图形","title":"或门"},{"name":"shapes-switch","ico":"shape-switch.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 Q 40 40 80 0 Q 40 40 80 80 Q 40 40 0 80 Q 40 40 0 0 Z"}}],"group":"基础图形","title":"开关"},{"name":"shapes-star4","ico":"shape-star4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 40 L 32 32 L 40 0 L 48 32 L 80 40 L 48 48 L 40 80 L 32 48 Z"}}],"group":"基础图形","title":"四角星"},{"name":"shapes-poval","ico":"shape-poval.svg","content":[{"id":"","type":"path","attr":{"d":"M 25 0 C 0 22.78 0 57.22 25 80 C 49.99 57.22 49.99 22.78 25 0 Z"}}],"group":"基础图形","title":"椭圆"},{"name":"shapes-drop","ico":"shape-drop.svg","content":[{"id":"","type":"path","attr":{"d":"M 25 0 L 47.27 43.64 C 49.06 47.16 50 51.05 50 55 C 50 61.63 47.37 67.99 42.68 72.68 C 37.99 77.37 31.63 80 25 80 C 18.37 80 12.01 77.37 7.32 72.68 C 2.63 67.99 0 61.63 0 55 C 0 51.05 0.94 47.16 2.73 43.64 Z"}}],"group":"基础图形","title":"水滴"},{"name":"shapes-heart","ico":"shape-heart.svg","content":[{"id":"","type":"path","attr":{"d":"M 40 80 C 42.96 76.66 59.91 57.56 70.51 45.62 C 80 34.93 79.79 19.35 71.17 9.68 C 62.54 0 48.58 0.04 40 9.76 C 31.41 0.04 17.46 0 8.83 9.67 C 0.2 19.34 0 34.93 9.49 45.62 C 20.08 57.56 37.03 76.66 40 80 Z"}}],"group":"基础图形","title":"心形"},{"name":"shapes-nosymbol","ico":"shape-nosymbol.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 40 C 0 17.91 17.91 0 40 0 C 62.09 0 80 17.91 80 40 C 80 62.09 62.09 80 40 80 C 17.91 80 0 62.09 0 40 Z M 63.16 55.76 C 70.77 44.64 69.38 29.68 59.85 20.15 C 50.32 10.62 35.36 9.23 24.24 16.84 Z M 16.92 24.24 C 9.34 35.35 10.72 50.27 20.22 59.79 C 29.71 69.32 44.63 70.75 55.76 63.2 Z"}}],"group":"基础图形","title":"禁止"},{"name":"shapes-cylinder","ico":"shape-cylinder.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 16 C 0 -5.33 60 -5.33 60 16 L 60 64 C 60 85.33 0 85.33 0 64 Z"}},{"id":"","type":"path","attr":{"d":"M 0 16 C 0 32 60 32 60 16"}}],"group":"基础图形","title":"圆柱"},{"name":"shapes-cone","ico":"shape-cone.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 90.81 C 0 85.73 22.39 81.61 50 81.61 C 77.61 81.61 100 85.73 100 90.81 M 50 0 L 100 90.81 C 100 95.88 77.61 100 50 100 C 22.39 100 0 95.88 0 90.81 Z"}}],"group":"基础图形","title":"圆锥"},{"name":"shapes-cross","ico":"shape-cross.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 32 L 32 32 L 32 0 L 48 0 L 48 32 L 80 32 L 80 48 L 48 48 L 48 80 L 32 80 L 32 48 L 0 48 Z"}}],"group":"基础图形","title":"十字"},{"name":"shapes-corner","ico":"shape-corner.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 80 20 L 20 20 L 20 80 L 0 80 Z"}}],"group":"基础图形","title":"直角"},{"name":"shapes-tee","ico":"shape-tee.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 80 20 L 50 20 L 50 80 L 30 80 L 30 20 L 0 20 Z"}}],"group":"基础图形","title":"三通"},{"name":"shapes-arrow","ico":"shape-arrow.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 8.04 L 31 8.04 L 31 0 L 40 12 L 31 24 L 31 15.96 L 0 15.96 L 0 12 Z"}}],"group":"基础图形","title":"箭头"},{"name":"shapes-doublearrow","ico":"shape-doublearrow.svg","content":[{"id":"","type":"path","attr":{"d":"M 10 9 L 30 9 L 30 0 L 40 12 L 30 24 L 30 15 L 10 15 L 10 24 L 0 12 L 10 0 Z"}}],"group":"基础图形","title":"双向箭头"},{"name":"shapes-rectindi","ico":"shape-rectindi.svg","content":[{"id":"","type":"path","attr":{"d":"M 11.3,39.7 V 23 M 0,0 H 23 V 23 H 0 Z"}}],"group":"基础图形","title":"方形指示"},{"name":"shapes-circleindi","ico":"shape-circleindi.svg","content":[{"id":"","type":"path","attr":{"d":"M 12,40 V 24 M 24,12 A 12,12 0 0 1 12,24 12,12 0 0 1 0,12 12,12 0 0 1 12,0 12,12 0 0 1 24,12 Z"}}],"group":"基础图形","title":"圆形指示"},{"name":"shapes-radiuskorner","ico":"shape-radiuskorner.svg","content":[{"id":"","type":"path","attr":{"d":"M 24 4 A 20 20 0 0 1 44 24"}}],"group":"基础图形","title":"圆角"},{"name":"shapes-shape-circlehalf.svg","ico":"shape-circlehalf.svg","content":[{"id":"","type":"path","attr":{"d":"M 24 4 A 20 20 0 0 1 24 44"}}],"group":"基础图形","title":"半圆盘"},{"name":"proceng-centrifugal","ico":"centrifugal.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 20 40 M 0 20 L 20 0 L 40 20"}}],"group":"泵与电机","title":"离心泵"},{"name":"proceng-diaph","ico":"diaph.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 40 20 C 35.06 25.95 27.73 29.39 20 29.39 C 12.27 29.39 4.94 25.95 0 20 Z"}}],"group":"泵与电机","title":"隔膜泵"},{"name":"proceng-pumphidra","ico":"pumphidra.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 20 0 L 40 20"}}],"group":"泵与电机","title":"液压泵"},{"name":"proceng-pumpjet","ico":"pumpjet.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 20 0 L 40 20 M 8.8 11.2 C 14.87 18.58 14.87 29.22 8.8 36.6 M 31.2 11.2 C 25.13 18.58 25.13 29.22 31.2 36.6"}}],"group":"泵与电机","title":"喷射泵"},{"name":"proceng-pumpgear","ico":"pumpgear.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 20 0 L 40 20"}},{"id":"","type":"path","attr":{"d":"m 20,20 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}},{"id":"","type":"path","attr":{"d":"m 32,20 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}}],"group":"泵与电机","title":"齿轮泵"},{"name":"proceng-motor","ico":"motor-simb.svg","content":[{"id":"c","type":"ellipse","attr":{"cx":"20","cy":"20","rx":"20.5","ry":"20.5"}},{"id":"s","type":"path","attr":{"d":"M 20,1 40,20.25 20,39.5 Z","fill":"#000000"}}],"group":"泵与电机","title":"电机"},{"name":"proceng-pumpturbi","ico":"pumpturbi.svg","content":[{"id":"","type":"path","attr":{"d":"M -0.38 17.23 L 6.67 17.23 L 6.67 11.75 L 69.33 0 L 69.33 17.23 L 76.38 17.23 L 76.38 29.77 L 69.33 29.77 L 69.33 47 L 6.67 35.25 L 6.67 29.77 L -0.38 29.77 Z M 6.67 17.23 L 6.67 29.77 M 69.33 17.23 L 69.33 29.77"}}],"group":"泵与电机","title":"涡轮泵"},{"name":"proceng-pumpcentri1","ico":"pumpcentri1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.43 18.66 C 2.16 7.93 11.02 0.07 21.43 0 L 50 0 L 50 14.93 L 41.75 14.93 C 44.47 22.91 42.65 31.81 37.04 37.93 C 31.43 44.05 22.99 46.34 15.24 43.84 C 7.49 41.34 1.76 34.48 0.43 26.12"}}],"group":"泵与电机","title":"离心泵Ⅰ"},{"name":"proceng-pumpvacuum","ico":"pumpvacuum.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 20.49 L 13.68 20.49 L 13.68 13.35 L 24.68 13.35 C 28.3 5.24 36.47 0 45.5 0 C 54.53 0 62.7 5.24 66.32 13.35 L 77.32 13.35 L 77.32 20.49 L 90.5 20.49 L 90.5 24.06 L 77.32 24.06 L 77.32 31.2 L 66.32 31.2 C 62.7 39.31 54.53 44.55 45.5 44.55 C 36.47 44.55 28.3 39.31 24.68 31.2 L 13.68 31.2 L 13.68 24.06 L 0.5 24.06 Z"}},{"id":"","type":"path","attr":{"d":"M 13.68 20.49 L 13.68 24.06 M 77.32 20.49 L 77.32 24.06 M 24.68 31.2 C 22.15 25.51 22.15 19.04 24.68 13.35 M 66.32 13.35 C 68.85 19.04 68.85 25.51 66.32 31.2"}}],"group":"泵与电机","title":"真空泵"},{"name":"proceng-pumpcentri2","ico":"pumpcentri2.svg","content":[{"id":"","type":"path","attr":{"d":"M 49.57 17.86 C 47.84 7.6 38.98 0.06 28.57 0 L 0 0 L 0 14.29 L 8.25 14.29 C 5.53 21.93 7.35 30.45 12.96 36.31 C 18.57 42.17 27.01 44.35 34.76 41.96 C 42.51 39.57 48.24 33 49.57 25"}}],"group":"泵与电机","title":"离心泵Ⅱ"},{"name":"proceng-pumpscreew","ico":"pumpscreew.svg","content":[{"id":"","type":"path","attr":{"d":"M 86.46 0 C 82.18 3.8 79.73 9.26 79.73 15 C 79.73 20.74 82.18 26.2 86.46 30 L 116.27 30 C 120.55 26.2 123 20.74 123 15 C 123 9.26 120.55 3.8 116.27 0 Z M 74.53 15 L 79.5 15 M 14.91 25 L 14.91 35 M 59.63 25 L 59.63 35"}},{"id":"","type":"path","attr":{"d":"M 0,5 H 74.529999 V 25 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 4.47 15 C 5.42 11.35 7.57 9 9.94 9 C 12.31 9 14.46 11.35 15.4 15 C 16.35 18.65 18.5 21 20.87 21 C 23.24 21 25.39 18.65 26.34 15 C 27.28 11.35 29.43 9 31.8 9 C 34.17 9 36.32 11.35 37.27 15 C 38.21 18.65 40.36 21 42.73 21 C 45.1 21 47.25 18.65 48.2 15 C 49.15 11.35 51.29 9 53.66 9 C 56.04 9 58.18 11.35 59.13 15 C 60.08 18.65 62.22 21 64.6 21 C 66.97 21 69.11 18.65 70.06 15 M 86.46 0 L 86.46 30 M 116.27 0 L 116.27 30"}}],"group":"泵与电机","title":"螺杆泵"},{"name":"proceng-pumpblower","ico":"pumpblower.svg","content":[{"id":"","type":"path","attr":{"d":"M 15.71 37.5 L 7.41 46.53 L 48.9 46.53 L 40.61 37.5"}},{"id":"","type":"path","attr":{"d":"M 0.5 0 L 28.16 0 C 37.18 0.07 45.13 5.98 47.81 14.63 C 50.5 23.28 47.31 32.68 39.93 37.89 C 32.54 43.09 22.65 42.91 15.47 37.43 C 8.28 31.95 5.44 22.43 8.45 13.89 L 0.5 13.72 Z"}},{"id":"","type":"path","attr":{"d":"M 35.074673,20.83 A 6.9146729,6.9447761 0 0 1 28.16,27.774776 6.9146729,6.9447761 0 0 1 21.245327,20.83 6.9146729,6.9447761 0 0 1 28.16,13.885224 6.9146729,6.9447761 0 0 1 35.074673,20.83"}}],"group":"泵与电机","title":"鼓风机"},{"name":"proceng-pumpgear2","ico":"pumpgear2.svg","content":[{"id":"","type":"path","attr":{"d":"M 13.16 71.93 L 6.58 79.82 L 43.42 79.82 L 36.75 71.93"}},{"id":"","type":"path","attr":{"d":"M 42.54 8.77 L 42.54 65.79 C 42.54 70.63 34.69 74.56 25 74.56 C 15.31 74.56 7.46 70.63 7.46 65.79 L 7.46 8.77 C 7.46 3.93 15.31 0 25 0 C 34.69 0 42.54 3.93 42.54 8.77 Z"}},{"id":"","type":"path","attr":{"d":"M 39.035088,52.630001 A 14.035088,14.034286 0 0 1 25,66.664287 14.035088,14.034286 0 0 1 10.964912,52.630001 14.035088,14.034286 0 0 1 25,38.595716 14.035088,14.034286 0 0 1 39.035088,52.630001"}},{"id":"","type":"path","attr":{"d":"M 39.035088,20.17 A 14.035088,14.034286 0 0 1 25,34.204286 14.035088,14.034286 0 0 1 10.964912,20.17 14.035088,14.034286 0 0 1 25,6.1357145 14.035088,14.034286 0 0 1 39.035088,20.17"}},{"id":"","type":"path","attr":{"d":"M 50 27.63 L 50 45.17 M 42.54 36.4 L 50 36.4 M 0 28.07 L 0 45.61 M 0 36.4 L 7.46 36.4"}}],"group":"泵与电机","title":"齿轮泵Ⅱ"},{"name":"proceng-pumphorizo","ico":"pumphorizo.svg","content":[{"id":"","type":"path","attr":{"d":"m 39.73,70.360001 h 2.74 V 79.56 h -2.74 z"}},{"id":"","type":"path","attr":{"d":"M 30.82 4.61 C 33.42 1.68 37.16 0 41.09 0 C 45.03 0 48.77 1.68 51.37 4.61 L 51.37 65.93 C 48.77 68.87 45.03 70.55 41.1 70.55 C 37.16 70.55 33.42 68.87 30.82 65.93 Z M 71.92 79.56 C 74.86 82.15 76.55 85.87 76.55 89.78 C 76.55 93.69 74.86 97.41 71.92 100 L 10.27 100 C 7.33 97.41 5.64 93.69 5.64 89.78 C 5.64 85.87 7.33 82.15 10.27 79.56 Z M 76.37 89.78 L 82.19 89.78 M 82.19 82.97 L 82.19 96.59 M 0 89.78 L 5.82 89.78 M 0 82.97 L 0 96.59 M 30.82 65.93 L 51.37 65.93 M 30.82 4.61 L 51.37 4.61"}}],"group":"泵与电机","title":"卧式泵"},{"name":"proceng-pumpscreew2","ico":"pumpscreew2.svg","content":[{"id":"","type":"path","attr":{"d":"M 8.57 38.01 L 0 47.16 L 42.86 47.16 L 34.29 38.01"}},{"id":"","type":"path","attr":{"d":"M 0.43 17.58 C 2.18 7.43 11.11 0 21.55 0 C 32 0 40.93 7.43 42.68 17.58 L 50 17.58 L 50 24.63 L 42.68 24.63 C 40.93 34.78 32 42.21 21.55 42.21 C 11.11 42.21 2.18 34.78 0.43 24.63"}}],"group":"泵与电机","title":"双螺杆泵"},{"name":"proceng-pumpperis","ico":"pumpperis.svg","content":[{"id":"","type":"path","attr":{"d":"M 9.6 45.08 L 0 55.48 L 48 55.48 L 38.4 45.08"}},{"id":"","type":"path","attr":{"d":"m 48,25.879999 a 24,24 0 0 1 -24,24 24,24 0 0 1 -24,-24 A 24,24 0 0 1 24,1.8799992 24,24 0 0 1 48,25.879999"}},{"id":"","type":"path","attr":{"d":"M 32,9.8800001 A 8,8 0 0 1 24,17.88 8,8 0 0 1 16,9.8800001 a 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"m 18.88,35.080002 a 8,8 0 0 1 -8,8 8,8 0 0 1 -7.9999999,-8 8,8 0 0 1 7.9999999,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"m 45.119999,35.080002 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"M 17.04 6.04 L 3.68 31.48 M 30.96 6.04 L 44.32 31.48 M 10.88 43.08 L 37.12 43.08 M 16 0.28 L 16 9.88 M 32 0.28 L 32 9.88"}}],"group":"泵与电机","title":"蠕动泵"},{"name":"proceng-pumpfeed","ico":"pumpfeed.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0 L 52.5 0 L 52.5 8 L 80.5 8 L 80.5 24 L 52.5 24 L 52.5 32 L 0.5 32 Z"}}],"group":"泵与电机","title":"给料泵"},{"name":"proceng-compvoid","ico":"compressor-void.svg","content":[{"id":"","type":"path","attr":{"d":"m 10,3.3 28,8.4 m -28,26 28,-8.4 M 40,21 A 20,20 0 0 1 20,41 20,20 0 0 1 0,21 20,20 0 0 1 20,1 20,20 0 0 1 40,21 Z"}}],"group":"压缩机","title":"压缩机"},{"name":"proceng-compfan","ico":"compressor-fan.svg","content":[{"id":"","type":"path","attr":{"d":"m 17.41,14.62 c 2.15,2.52 3.49,4.91 2.99,5.34 -0.24,0.21 -0.88,-0.07 -1.79,-0.78 -0.9,-0.71 -1.99,-1.79 -3.02,-3 -2.15,-2.52 -3.49,-4.91 -2.99,-5.34 0.24,-0.21 0.88,0.07 1.79,0.78 0.9,0.71 1.99,1.79 3.02,3 z m -1.83,9.27 c 1.03,-1.22 2.11,-2.3 3,-3.02 0.9,-0.72 1.54,-1 1.78,-0.79 0.25,0.2 0.08,0.88 -0.48,1.88 -0.55,1.01 -1.43,2.26 -2.46,3.48 -1.03,1.22 -2.11,2.31 -3,3.02 -0.9,0.72 -1.54,1 -1.78,0.8 -0.25,-0.21 -0.08,-0.89 0.48,-1.89 0.55,-1.01 1.43,-2.26 2.46,-3.48 z M 33,20 A 6,1.2 0 0 1 27,21.2 6,1.2 0 0 1 21,20 6,1.2 0 0 1 27,18.8 6,1.2 0 0 1 33,20 M 10.5,2.8 l 28,8.4 m -28,26 28,-8.4 M 41,20 A 20,20 0 0 1 21,40 20,20 0 0 1 1,20 20,20 0 0 1 21,0 20,20 0 0 1 41,20 Z"}}],"group":"压缩机","title":"风机"},{"name":"proceng-comppiston","ico":"compressor-piston.svg","content":[{"id":"","type":"path","attr":{"d":"m 10,2.8 28,8.4 m -28,26 28,-8.4 M 14,20 h 12 m 0,-6 V 26 M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20 Z"}}],"group":"压缩机","title":"活塞压缩机"},{"name":"proceng-compring","ico":"compring.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"m 28,20 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 13.76 9.6 L 15.92 13.2 M 13.76 30.4 L 15.92 26.8 M 26.24 30.4 L 24.08 26.8 M 26.24 9.6 L 24.08 13.2 M 8 20 L 12 20 M 28 20 L 32 20"}}],"group":"压缩机","title":"液环压缩机"},{"name":"proceng-compejector","ico":"compejector.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 2.6 10 C 10.45 15.51 21.11 14.67 28 8 M 2.6 30 C 10.45 24.49 21.11 25.33 28 32"}}],"group":"压缩机","title":"喷射压缩机"},{"name":"proceng-compdiaph","ico":"compdiaph.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 10 2.8 C 4.82 13.68 4.82 26.32 10 37.2"}}],"group":"压缩机","title":"隔膜压缩机"},{"name":"proceng-comprotary","ico":"comprotary.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 12 20 L 28 20 M 26 14.8 C 28.56 17.79 28.56 22.21 26 25.2 M 14 14.8 C 11.44 17.79 11.44 22.21 14 25.2"}}],"group":"压缩机","title":"回转压缩机"},{"name":"proceng-compscrew","ico":"compscrew.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 10 18 L 12 16 L 16 20 L 20 16 L 24 20 L 28 16 L 30 18 M 10 22 L 12 20 L 16 24 L 20 20 L 24 24 L 28 20 L 30 22"}}],"group":"压缩机","title":"螺杆压缩机"},{"name":"proceng-compair","ico":"compair.svg","content":[{"id":"","type":"path","attr":{"d":"M 7.79 25.33 L 92.21 25.33 C 100 37.64 100 53.17 92.21 65.48 L 7.79 65.48 C 0 53.17 0 37.64 7.79 25.33 Z"}},{"id":"","type":"path","attr":{"d":"M 7.9899998,25.33 H 91.809999 V 65.480001 H 7.9899998 Z"}},{"id":"","type":"path","attr":{"d":"m 40.186186,18.639999 a 3.9261878,3.8235295 0 0 1 -3.926188,3.82353 3.9261878,3.8235295 0 0 1 -3.926187,-3.82353 3.9261878,3.8235295 0 0 1 3.926187,-3.823529 3.9261878,3.8235295 0 0 1 3.926188,3.823529"}},{"id":"","type":"path","attr":{"d":"M 74.052372,15.77 A 7.8523755,7.647059 0 0 1 66.199997,23.417059 7.8523755,7.647059 0 0 1 58.347621,15.77 7.8523755,7.647059 0 0 1 66.199997,8.1229415 7.8523755,7.647059 0 0 1 74.052372,15.77"}},{"id":"","type":"path","attr":{"d":"M 35.4 14.91 L 64.09 8.53 M 36.29 22.6 L 66.05 23.49 M 17.12 25.33 L 17.12 21.03 M 12.7 21.03 L 17.12 16.25 M 17.12 0.48 L 17.12 16.25 M 13.68 8.51 L 20.75 14.53 M 14.66 5.93 L 20.26 10.52 M 15.25 3.35 L 19.57 7.17 M 86.81 25.33 L 86.81 21.99"}},{"id":"","type":"path","attr":{"d":"M 12.7 11.95 L 22.03 21.03 L 12.7 21.03 Z M 83.86 11.95 L 89.75 11.95 L 83.86 21.99 L 89.75 21.99 Z"}}],"group":"压缩机","title":"空压机"},{"name":"proceng-compreci","ico":"compreci.svg","content":[{"id":"","type":"path","attr":{"d":"M 14.8 39.98 L 14.8 -0.02 L 35.2 -0.02 L 35.2 12.98 L 76.02 12.98 L 76.02 39.98 Z"}},{"id":"","type":"path","attr":{"d":"m 0,22.98 h 14.29 v 4 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 76.02 22.98 L 89.29 22.98 L 89.29 21.48 L 100 24.98 L 89.29 28.48 L 89.29 26.98 L 76.02 26.98 Z"}}],"group":"压缩机","title":"往复压缩机"},{"name":"proceng-compreci2","ico":"compreci2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 40 V 40 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 18.4 L 40 18.4 M 0 21.6 L 40 21.6 M 20 21.6 L 20 52"}}],"group":"压缩机","title":"往复压缩机Ⅱ"},{"name":"proceng-compsilence","ico":"compsilence.svg","content":[{"id":"","type":"path","attr":{"d":"M 39.5 74.52 L 35.5 80.48 L 55.5 80.48 L 51.5 74.52 M 20.5 6 L 20.5 70.55 C 20.5 73.6 16.02 76.07 10.5 76.07 C 4.98 76.07 0.5 73.6 0.5 70.55 L 0.5 6 C 0.5 2.95 4.98 0.48 10.5 0.48 C 16.02 0.48 20.5 2.95 20.5 6 Z M 70.5 6 L 70.5 70.55 C 70.5 73.6 74.98 76.07 80.5 76.07 C 86.02 76.07 90.5 73.6 90.5 70.55 L 90.5 6 C 90.5 2.95 86.02 0.48 80.5 0.48 C 74.98 0.48 70.5 2.95 70.5 6 Z"}},{"id":"","type":"path","attr":{"d":"M 55.5 35.79 L 55.5 70.55 C 55.5 73.6 51.02 76.07 45.5 76.07 C 39.98 76.07 35.5 73.6 35.5 70.55 L 35.5 35.79 C 35.5 32.75 39.98 30.28 45.5 30.28 C 51.02 30.28 55.5 32.75 55.5 35.79 Z"}},{"id":"","type":"path","attr":{"d":"m 53.5,63.599998 a 8,7.9443893 0 0 1 -8,7.94439 8,7.9443893 0 0 1 -8,-7.94439 8,7.9443893 0 0 1 8,-7.944389 8,7.9443893 0 0 1 8,7.944389"}},{"id":"","type":"path","attr":{"d":"m 53.5,43.740002 a 8,7.9443893 0 0 1 -8,7.944389 8,7.9443893 0 0 1 -8,-7.944389 8,7.9443893 0 0 1 8,-7.94439 8,7.9443893 0 0 1 8,7.94439"}},{"id":"","type":"path","attr":{"d":"M 20.5 53.67 L 35.5 53.67 M 55.5 53.67 L 70.5 53.67"}},{"id":"","type":"path","attr":{"d":"M 28 45.72 L 28 61.61 M 63 45.72 L 63 61.61"}}],"group":"压缩机","title":"消声器"},{"name":"proceng-compturbo","ico":"compturbo.svg","content":[{"id":"","type":"path","attr":{"d":"M 65.82 2.09 L 89.29 2.09 L 89.29 0 L 100 4.7 L 89.29 9.4 L 89.29 7.31 L 70.92 7.31 L 70.92 27.16 L 65.82 26.12 Z M 25 17.76 L 76.02 28.21 L 76.02 59.55 L 25 70 Z M 19.9 33.43 L 19.9 54.33 L 0.51 49.1 L 0.51 38.66 Z M 0 2.09 L 40.31 2.09 L 40.31 20.9 L 35.2 19.85 L 35.2 7.31 L 0 7.31 Z"}},{"id":"","type":"path","attr":{"d":"M 19.9 40.75 L 25 40.75 M 19.9 47.01 L 25 47.01"}}],"group":"压缩机","title":"涡轮压缩机"},{"name":"proceng-comprotary2","ico":"comprotary2.svg","content":[{"id":"","type":"path","attr":{"d":"M 7.5 82 L 0 91 L 42 91 L 34.4 82"}},{"id":"","type":"path","attr":{"d":"M 41 10 L 41 75 C 41 80.52 32.05 85 21 85 C 9.95 85 1 80.52 1 75 L 1 10 C 1 4.48 9.95 0 21 0 C 32.05 0 41 4.48 41 10 Z"}},{"id":"","type":"path","attr":{"d":"M 37,23 A 16,16 0 0 1 21,39 16,16 0 0 1 5,23 16,16 0 0 1 21,7 16,16 0 0 1 37,23"}},{"id":"","type":"path","attr":{"d":"M 37,60 A 16,16 0 0 1 21,76 16,16 0 0 1 5,60 16,16 0 0 1 21,44 16,16 0 0 1 37,60"}}],"group":"压缩机","title":"回转压缩机Ⅱ"},{"name":"proceng-compring2","ico":"compring2.svg","content":[{"id":"","type":"path","attr":{"d":"m 60.5,30 a 30,30 0 0 1 -30,30 30,30 0 0 1 -30,-30 30,30 0 0 1 30,-30 30,30 0 0 1 30,30"}},{"id":"","type":"path","attr":{"d":"M 30.5 3.33 C 37.29 10.93 37.29 22.41 30.5 30 C 23.71 37.59 23.71 49.07 30.5 56.67 M 49.37 11.13 C 48.8 21.31 40.68 29.44 30.5 30 C 20.32 30.56 12.2 38.69 11.63 48.87 M 57.17 30 C 49.57 36.79 38.09 36.79 30.5 30 C 22.91 23.21 11.43 23.21 3.83 30 M 49.37 48.87 C 39.19 48.3 31.06 40.18 30.5 30 C 30 19.72 21.78 11.5 11.5 11"}},{"id":"","type":"path","attr":{"d":"m 32.5,30 a 2,2 0 0 1 -2,2 2,2 0 0 1 -2,-2 2,2 0 0 1 2,-2 2,2 0 0 1 2,2"}}],"group":"压缩机","title":"液环压缩机Ⅱ"},{"name":"proceng-valveax","ico":"valve-ax.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 20 12 L 0 24 Z M 40 0 L 20 12 L 40 24 Z"}}],"group":"阀门与搅拌","title":"阀门A"},{"name":"proceng-valvebx","ico":"valve-bx.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 12 L 40 0 L 40 24 Z M 20 12 L 32 32 L 8 32 Z"}}],"group":"阀门与搅拌","title":"阀门B"},{"name":"proceng-valvecx","ico":"valve-cx.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 20 12 L 0 24 Z M 40 0 L 20 12 L 40 24 Z M 20 12 L 32 32 L 8 32 Z"}}],"group":"阀门与搅拌","title":"阀门C"},{"name":"proceng-exchtube","ico":"exchanger-tube.svg","content":[{"id":"","type":"path","attr":{"d":"M 7.04,0 V 40 M 80.96,0 V 40 M 7.04,5 H 80.96 M 7.04,10 H 80.96 M 7.04,15 H 80.96 M 7.04,20 H 80.96 M 7.04,25 H 80.96 M 7.04,30 H 80.96 M 7.04,35 H 80.96 M 0,0 H 88 V 40 H 0 Z"}}],"group":"阀门与搅拌","title":"管式换热器"},{"name":"proceng-agitator-prop","ico":"agitator-prop.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 30 78.2 M 49.41 71.68 C 52.4 70.31 55.93 71.17 57.97 73.77 C 60 76.37 60 80.03 57.97 82.64 C 55.93 85.24 52.4 86.1 49.41 84.72 L 10.59 71.68 C 7.6 70.31 4.07 71.17 2.03 73.77 C 0 76.37 0 80.03 2.03 82.64 C 4.07 85.24 7.6 86.1 10.59 84.72 Z"}}],"group":"阀门与搅拌","title":"螺旋搅拌"},{"name":"proceng-agitator-turbo","ico":"agitator-turbo.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 30 68.12"}},{"id":"","type":"path","attr":{"d":"M 0,68.120003 H 15 V 87.580002 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 45,68.120003 H 60 V 87.580002 H 45 Z"}},{"id":"","type":"path","attr":{"d":"M 15,68.120003 H 30 V 87.580002 H 15 Z"}},{"id":"","type":"path","attr":{"d":"M 30,68.120003 H 45 V 87.580002 H 30 Z"}}],"group":"阀门与搅拌","title":"涡轮搅拌"},{"name":"proceng-agitator-disc","ico":"agitator-disc.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 30 77.85 M 15 77.85 L 45 77.85"}},{"id":"","type":"path","attr":{"d":"M 0,68.120003 H 15 V 87.580002 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 45,67.790001 H 60 V 87.25 H 45 Z"}}],"group":"阀门与搅拌","title":"圆盘搅拌"},{"name":"proceng-agitator-paddle","ico":"agitator-paddle.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,59.790001 h 60 v 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 30 -0.21 L 30 59.79 M 0 89.79 L 30 59.79 L 30 89.79 L 60 59.79"}}],"group":"阀门与搅拌","title":"桨式搅拌"},{"name":"proceng-centrifuge1","ico":"centrifuge1.svg","content":[{"id":"","type":"path","attr":{"d":"M 6,0 H 66 V 60 H 6 Z"}},{"id":"","type":"path","attr":{"d":"M 60 6 L 12 6 L 12 54 L 60 54 M 0 30 L 60 30 M 18 30 L 27 15 L 45 45 L 54 30"}}],"group":"工艺设备","title":"离心机1"},{"name":"proceng-centrifuge2","ico":"centrifuge2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 60 V 60 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 21 15 L 6 54 L 54 54 L 39 15 M 30 54 L 30 66"}}],"group":"工艺设备","title":"离心机2"},{"name":"proceng-centrifuge3","ico":"centrifuge3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 60 V 60 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 30 54 L 30 66 M 6 6 L 6 54 L 54 54 L 54 6"}}],"group":"工艺设备","title":"离心机3"},{"name":"proceng-centrifuge4","ico":"centrifuge4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 60 V 60 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 30 6 L 30 66 M 6 54 L 54 54 M 6 21 L 30 6 L 54 21 M 6 30 L 30 15 L 54 30"}}],"group":"工艺设备","title":"离心机4"},{"name":"proceng-crusher1","ico":"crusher1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48"}}],"group":"工艺设备","title":"破碎机1"},{"name":"proceng-crusher2","ico":"crusher2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48 M 24 36 L 32 8 L 48 8 L 56 36 Z"}}],"group":"工艺设备","title":"破碎机2"},{"name":"proceng-crusher3","ico":"crusher3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48 M 32 32 L 48 16 M 32 16 L 48 32 M 34.4 13.6 L 29.6 18.4 M 29.6 29.6 L 34.4 34.4 M 50.4 29.6 L 45.6 34.4 M 45.6 13.6 L 50.4 18.4"}}],"group":"工艺设备","title":"破碎机3"},{"name":"proceng-crusher4","ico":"crusher4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0 L 80.5 0 L 64.5 48 L 16.5 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16.5 0 L 16.5 48 M 64.5 0 L 64.5 48 M 24.5 8 L 34.9 18.4 M 56.5 8 L 46.1 18.4 M 34.9 29.6 L 24.5 40 M 46.1 29.6 L 56.5 40"}},{"id":"","type":"path","attr":{"d":"m 48.5,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}}],"group":"工艺设备","title":"破碎机4"},{"name":"proceng-crusher5","ico":"crusher5.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48"}},{"id":"","type":"path","attr":{"d":"m 56,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"m 40,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}}],"group":"工艺设备","title":"破碎机5"},{"name":"proceng-crusher6","ico":"crusher6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 6.4 20 M 60 0 L 73.6 20"}}],"group":"工艺设备","title":"破碎机6"},{"name":"proceng-crusher7","ico":"crusher7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0 L 80.5 0 L 64.5 48 L 16.5 48 Z"}},{"id":"","type":"path","attr":{"d":"M 20.5 0 L 6.9 20 M 60.5 0 L 74.1 20"}},{"id":"","type":"path","attr":{"d":"M 40.5 20 L 48.5 20 M 32.5 28 L 40.5 28"}},{"id":"","type":"path","attr":{"d":"m 56.5,24 a 16,16 0 0 1 -16,16 16,16 0 0 1 -16,-16 16,16 0 0 1 16,-16 16,16 0 0 1 16,16"}},{"id":"","type":"path","attr":{"d":"M 40.5 18 L 40.5 22 L 34.1 20 Z M 40.5 26 L 40.5 30 L 46.9 28 Z"}}],"group":"工艺设备","title":"破碎机7"},{"name":"proceng-drier1","ico":"drier1.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}}],"group":"工艺设备","title":"干燥机1"},{"name":"proceng-drier2","ico":"drier2.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"M 19.8 15.24 C 25.94 11.01 34.06 11.01 40.2 15.24"}},{"id":"","type":"path","attr":{"d":"M 42,30 A 12,12 0 0 1 30,42 12,12 0 0 1 18,30 12,12 0 0 1 30,18 12,12 0 0 1 42,30"}}],"group":"工艺设备","title":"干燥机2"},{"name":"proceng-drier3","ico":"drier3.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"M 0 24 L 60 24 M 0 42 L 60 42"}},{"id":"","type":"path","attr":{"d":"M 15.3,30 A 0.30000001,0.30000001 0 0 1 15,30.3 0.30000001,0.30000001 0 0 1 14.7,30 0.30000001,0.30000001 0 0 1 15,29.7 0.30000001,0.30000001 0 0 1 15.3,30"}},{"id":"","type":"path","attr":{"d":"M 7.8,36 A 0.30000001,0.30000001 0 0 1 7.5,36.3 0.30000001,0.30000001 0 0 1 7.2,36 0.30000001,0.30000001 0 0 1 7.5,35.7 0.30000001,0.30000001 0 0 1 7.8,36"}},{"id":"","type":"path","attr":{"d":"M 22.8,36 A 0.30000001,0.30000001 0 0 1 22.5,36.3 0.30000001,0.30000001 0 0 1 22.2,36 0.30000001,0.30000001 0 0 1 22.5,35.7 0.30000001,0.30000001 0 0 1 22.8,36"}},{"id":"","type":"path","attr":{"d":"M 30.3,30 A 0.30000001,0.30000001 0 0 1 30,30.3 0.30000001,0.30000001 0 0 1 29.7,30 0.30000001,0.30000001 0 0 1 30,29.7 0.30000001,0.30000001 0 0 1 30.3,30"}},{"id":"","type":"path","attr":{"d":"M 37.8,36 A 0.30000001,0.30000001 0 0 1 37.5,36.3 0.30000001,0.30000001 0 0 1 37.2,36 0.30000001,0.30000001 0 0 1 37.5,35.7 0.30000001,0.30000001 0 0 1 37.8,36"}},{"id":"","type":"path","attr":{"d":"M 45.3,30 A 0.30000001,0.30000001 0 0 1 45,30.3 0.30000001,0.30000001 0 0 1 44.7,30 0.30000001,0.30000001 0 0 1 45,29.7 0.30000001,0.30000001 0 0 1 45.3,30"}},{"id":"","type":"path","attr":{"d":"M 52.8,36 A 0.30000001,0.30000001 0 0 1 52.5,36.3 0.30000001,0.30000001 0 0 1 52.2,36 0.30000001,0.30000001 0 0 1 52.5,35.7 0.30000001,0.30000001 0 0 1 52.8,36"}}],"group":"工艺设备","title":"干燥机3"},{"name":"proceng-drier4","ico":"drier4.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"m 54,27 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}},{"id":"","type":"path","attr":{"d":"m 18,27 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}},{"id":"","type":"path","attr":{"d":"M 12 21 L 48 21 M 12 33 L 48 33"}}],"group":"工艺设备","title":"干燥机4"},{"name":"proceng-drier5","ico":"drier5.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"M 30 0 L 30 42 M 15 42 L 45 42 M 15 24 L 45 24 M 39 33 L 60 33 M 21 33 L 0 33"}}],"group":"工艺设备","title":"干燥机5"},{"name":"proceng-nozzle","ico":"nozzle.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 40 L 40 0 L 80 40 M 40 0 L 40 40"}}],"group":"工艺设备","title":"喷嘴"},{"name":"proceng-nozzle2","ico":"nozzle2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 35 0 L 35 10 M 10 20 L 35 10 L 60 20 M 25 20 L 35 10 L 45 20"}}],"group":"工艺设备","title":"喷嘴Ⅱ"},{"name":"proceng-feeder","ico":"feeder.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 30 L 60 30 M 45.48 4.2 L 14.52 55.8 M 14.52 4.2 L 45.48 55.8"}},{"id":"","type":"path","attr":{"d":"M 0 30 L 60 30 M 45.48 4.2 L 14.52 55.8 M 14.52 4.2 L 45.48 55.8"}},{"id":"","type":"path","attr":{"d":"m 33,30 a 3,3 0 0 1 -3,3 3,3 0 0 1 -3,-3 3,3 0 0 1 3,-3 3,3 0 0 1 3,3"}}],"group":"工艺设备","title":"给料器1"},{"name":"proceng-feeder2","ico":"feeder2.svg","content":[{"id":"","type":"path","attr":{"d":"m 60.5,30 a 30,30 0 0 1 -30,30 30,30 0 0 1 -30,-30 30,30 0 0 1 30,-30 30,30 0 0 1 30,30"}},{"id":"","type":"path","attr":{"d":"M 6.5 12 L 54.5 12 L 6.5 48 L 54.5 48"}}],"group":"工艺设备","title":"给料器2"},{"name":"proceng-feeder3","ico":"feeder3.svg","content":[{"id":"","type":"path","attr":{"d":"M 80 0 C 80 22.09 62.09 40 40 40 C 17.91 40 0 22.09 0 0 L 300 0 C 300 22.09 282.09 40 260 40 C 237.91 40 220 22.09 220 0 Z M 150 1 L 180 50 L 120 50 Z"}}],"group":"工艺设备","title":"给料器3"},{"name":"proceng-exchheat","ico":"exchanger-heat.svg","content":[{"id":"","type":"path","attr":{"d":"M 70,0 0,40 M 0,0 H 70 V 40 H 0 Z"}}],"group":"工艺设备","title":"热交换器"},{"name":"proceng-filter2","ico":"filter2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 50 V 100 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 50 20 M 0 70 L 25 99.5 L 50 70"}}],"group":"工艺设备","title":"过滤器Ⅱ"},{"name":"proceng-filter3","ico":"filter3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 100 V 50 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 10 10 L 10 40 M 30 10 L 30 40 M 50 10 L 50 40 M 70 10 L 70 40 M 90 10 L 90 40"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 20 50 M 40 0 L 40 50 M 60 0 L 60 50 M 80 0 L 80 50"}}],"group":"工艺设备","title":"过滤器Ⅲ"},{"name":"proceng-fitting1","ico":"fitting1.svg","content":[{"id":"","type":"path","attr":{"d":"M 50.497713,25.25 A 25.247713,25.247713 0 0 1 25.25,50.497713 25.247713,25.247713 0 0 1 0.00228691,25.25 25.247713,25.247713 0 0 1 25.25,0.00228691 25.247713,25.247713 0 0 1 50.497713,25.25"}},{"id":"","type":"path","attr":{"d":"M 43.12 7.37 C 53 17.24 53 33.25 43.12 43.12 C 33.25 53 17.24 53 7.37 43.12 Z","fill":"#000000"}}],"group":"管道与配件","title":"管件1"},{"name":"proceng-fitting2","ico":"fitting2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.25 25.29 L 43.11 0.3 L 43.11 71.7 L 0.25 46.71 Z M 50.25 36 L 43.11 36"}}],"group":"管道与配件","title":"管件2"},{"name":"proceng-fitting3","ico":"fitting3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0.30000001 H 40 V 80.3 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0,0.30000001 H 40 V 80.3 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 20 0.3 L 20 80.3 M 0 20.3 L 40 20.3 M 0 40.3 L 40 40.3 M 0 60.3 L 40 60.3"}}],"group":"管道与配件","title":"管件3"},{"name":"proceng-fitting4","ico":"fitting4.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,0.5 h 40 v 40 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 40 10.5 L 80 0.5 L 80 40.5 L 40 30.5 Z"}}],"group":"管道与配件","title":"管件4"},{"name":"proceng-fitting5","ico":"fitting5.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0.30000001 H 50 V 100.3 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 10 0.3 L 10 20.3 C 26.57 20.3 40 33.73 40 50.3 C 40 66.87 26.57 80.3 10 80.3 L 10 100.3"}}],"group":"管道与配件","title":"管件5"},{"name":"proceng-fitting6","ico":"fitting6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 80 V 57.200001 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 20 28.6 L 20 57.2 M 40 0 L 40 28.6 M 60 28.6 L 60 57.2"}}],"group":"管道与配件","title":"管件6"},{"name":"proceng-fitting7","ico":"fitting7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.19 -0.4 C 16.06 6.88 34.32 6.88 50.19 -0.4 L 50.19 39.6 C 34.32 32.32 16.06 32.32 0.19 39.6 Z"}}],"group":"管道与配件","title":"管件7"},{"name":"proceng-fitting8","ico":"fitting8.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 -0.4 L 0 49.6 L 50 49.6 L 50 -0.4 L 25 14.6 Z"}}],"group":"管道与配件","title":"管件8"},{"name":"proceng-fitting9","ico":"fitting9.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 -0.2 C 6.79 4.13 27.32 7.01 50 6.8 L 50 17.8 C 27.32 17.59 6.79 20.47 0 24.8 Z"}}],"group":"管道与配件","title":"管件9"},{"name":"proceng-fitting10","ico":"fitting10.svg","content":[{"id":"","type":"path","attr":{"d":"M 37 4.5 L 0.5 25.5 L 37 46.5"}},{"id":"","type":"path","attr":{"d":"m 75.5,25.5 a 25,25 0 0 1 -25,25 25,25 0 0 1 -25,-25 25,25 0 0 1 25,-25 25,25 0 0 1 25,25"}}],"group":"管道与配件","title":"管件10"},{"name":"proceng-fitting11","ico":"fitting11.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 50 V 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 25,15 A 12.5,12.5 0 0 1 12.5,27.5 12.5,12.5 0 0 1 0,15 12.5,12.5 0 0 1 12.5,2.5 12.5,12.5 0 0 1 25,15"}},{"id":"","type":"path","attr":{"d":"M 50,15 A 12.5,12.5 0 0 1 37.5,27.5 12.5,12.5 0 0 1 25,15 12.5,12.5 0 0 1 37.5,2.5 12.5,12.5 0 0 1 50,15"}}],"group":"管道与配件","title":"管件11"},{"name":"proceng-fitting12","ico":"fitting12.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,-0.40000001 H 50 V 49.6 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 49.6 L 25 39.6 L 50 49.6 M 0 19.6 L 25 29.6 L 50 19.6 M 25 29.6 L 25 -0.4"}}],"group":"管道与配件","title":"管件12"},{"name":"proceng-fitting13","ico":"fitting13.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 15 C 0.5 6.72 7.22 0 15.5 0 C 23.78 0 30.5 6.72 30.5 15 C 30.5 23.28 37.22 30 45.5 30 C 53.78 30 60.5 23.28 60.5 15 C 60.5 6.72 67.22 0 75.5 0 C 83.78 0 90.5 6.72 90.5 15 C 90.5 23.28 97.22 30 105.5 30 C 113.78 30 120.5 23.28 120.5 15 C 120.5 6.72 127.22 0 135.5 0 C 143.78 0 150.5 6.72 150.5 15 C 150.5 23.28 157.22 30 165.5 30 C 173.78 30 180.5 23.28 180.5 15"}}],"group":"管道与配件","title":"管件13"},{"name":"proceng-misc1","ico":"misc1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,60 H 80 V 80 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 8 60 L 40 0 L 72 60 Z"}},{"id":"","type":"path","attr":{"d":"M 20 60 L 40 24 L 60 60"}}],"group":"其他设备","title":"设备1"},{"name":"proceng-misc2","ico":"misc2.svg","content":[{"id":"","type":"path","attr":{"d":"M 60 0 L 60 45 C 60 61.57 46.57 75 30 75 C 13.43 75 0 61.57 0 45 L 0 0 Z"}},{"id":"","type":"path","attr":{"d":"M 32.32 45.48 C 32.3 51.69 31.29 56.72 30.05 56.72 C 29.45 56.73 28.88 55.54 28.46 53.43 C 28.04 51.32 27.81 48.46 27.82 45.47 C 27.82 42.48 28.07 39.62 28.5 37.51 C 28.92 35.4 29.5 34.22 30.1 34.22 C 31.34 34.24 32.33 39.27 32.32 45.48 Z M 40.2 28.45 C 35.47 32.48 30.98 34.98 30.17 34.04 C 29.37 33.09 32.55 29.06 37.28 25.04 C 42.01 21.01 46.5 18.51 47.31 19.45 C 48.11 20.4 44.93 24.43 40.2 28.45 Z M 22.82 24.99 C 27.55 28.99 30.74 33.01 29.95 33.97 C 29.57 34.43 28.3 34.1 26.41 33.06 C 24.53 32.02 22.19 30.35 19.91 28.42 C 17.63 26.5 15.6 24.47 14.26 22.78 C 12.92 21.1 12.39 19.9 12.77 19.44 C 13.58 18.5 18.08 20.98 22.82 24.99 Z"}}],"group":"其他设备","title":"设备2"},{"name":"proceng-misc3","ico":"misc3.svg","content":[{"id":"","type":"path","attr":{"d":"M 10 100 L 20 0 L 40 0 L 50 100 Z M 0 100 L 60 100"}}],"group":"其他设备","title":"设备3"},{"name":"proceng-misc4","ico":"misc4.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,0.5 h 70 v 20 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 10 14.5 L 60 6.5 C 62.21 6.5 64 8.29 64 10.5 C 64 12.71 62.21 14.5 60 14.5 L 10 6.5 C 7.79 6.5 6 8.29 6 10.5 C 6 12.71 7.79 14.5 10 14.5 Z"}}],"group":"其他设备","title":"设备4"},{"name":"proceng-misc5","ico":"misc5.svg","content":[{"id":"","type":"path","attr":{"d":"M 15 100.5 L 0 85.5 L 0 0.5 L 80 0.5 L 80 85.5 L 65 100.5 Z"}},{"id":"","type":"path","attr":{"d":"M 10 0.5 L 10 80.5 L 20 90.5 L 60 90.5 L 70 80.5 L 70 0.5"}}],"group":"其他设备","title":"设备5"},{"name":"proceng-misc6","ico":"misc6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 100.5 L 0 83.83 L 22.5 0.5 L 67.5 0.5 L 90 83.83 L 90 100.5 Z M 90 83.83 L 0 83.83"}}],"group":"其他设备","title":"设备6"},{"name":"proceng-misc7","ico":"misc7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 60 L 0 0 L 7.5 0 L 7.5 52 L 56.25 52 L 56.25 0 L 63.75 0 L 63.75 52 L 112.5 52 L 112.5 0 L 120 0 L 120 60 Z M 0 4 L 3.75 0 M 0 12 L 7.5 4 M 0 20 L 7.5 12 M 0 28 L 7.5 20 M 0 36 L 7.5 28 M 0 44 L 7.5 36 M 30 60 L 37.5 52 M 0 52 L 7.5 44 M 0 60 L 7.5 52 M 7.5 60 L 15 52 M 15 60 L 22.5 52 M 22.5 60 L 30 52 M 37.5 60 L 45 52 M 45 60 L 52.5 52 M 52.5 60 L 63.75 48 M 60 60 L 67.5 52 M 67.5 60 L 75 52 M 82.5 60 L 90 52 M 90 60 L 97.5 52 M 97.5 60 L 105 52 M 105 60 L 120 44 M 112.5 60 L 120 52 M 112.5 44 L 120 36 M 112.5 36 L 120 28 M 112.5 28 L 120 20 M 112.5 20 L 120 12 M 112.5 12 L 120 4 M 112.5 4 L 116.25 0 M 75 60 L 82.5 52 M 56.25 48 L 63.75 40 M 56.25 40 L 63.75 32 M 56.25 32 L 63.75 24 M 56.25 24 L 63.75 16 M 56.25 16 L 63.75 8 M 56.25 8 L 63.75 0"}}],"group":"其他设备","title":"设备7"},{"name":"proceng-misc8","ico":"misc8.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.19 0 L 7.69 0 L 7.69 52 L 112.69 52 L 112.69 0 L 120.19 0 L 120.19 60 L 0.19 60 Z M 0.19 4 L 3.94 0 M 0.19 12 L 7.69 4 M 0.19 20 L 7.69 12 M 0.19 28 L 7.69 20 M 0.19 36 L 7.69 28 M 0.19 44 L 7.69 36 M 30.19 60 L 37.69 52 M 0.19 52 L 7.69 44 M 0.19 60 L 7.69 52 M 7.69 60 L 15.19 52 M 15.19 60 L 22.69 52 M 22.69 60 L 30.19 52 M 37.69 60 L 45.19 52 M 45.19 60 L 52.69 52 M 52.69 60 L 60.19 52 M 60.19 60 L 67.69 52 M 67.69 60 L 75.19 52 M 82.69 60 L 90.19 52 M 90.19 60 L 97.69 52 M 97.69 60 L 105.19 52 M 105.19 60 L 120.19 44 M 112.69 60 L 120.19 52 M 112.69 44 L 120.19 36 M 112.69 36 L 120.19 28 M 112.69 28 L 120.19 20 M 112.69 20 L 120.19 12 M 112.69 12 L 120.19 4 M 112.69 4 L 116.44 0 M 75.19 60 L 82.69 52"}}],"group":"其他设备","title":"设备8"},{"name":"proceng-tank1","ico":"tank1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0.25 L 80.5 0.25 L 90.5 20.25 L 100.5 20.25 L 100.5 40.25 L 90.5 40.25 L 80.5 60.25 L 0.5 60.25 Z"}}],"group":"容器与换热","title":"储罐1"},{"name":"proceng-tank2","ico":"tank2.svg","content":[{"id":"","type":"path","attr":{"d":"M 87.34 14.93 C 91.57 14.93 95.01 23.88 95.01 34.93 C 95.02 45.97 91.59 54.93 87.36 54.93 L 7.68 54.97 C 3.45 54.97 0.01 46.02 0.01 34.97 C 0 23.93 3.43 14.97 7.66 14.97 L 52.48 14.94 L 52.47 4.94 C 52.47 2.18 56.93 -0.06 62.43 -0.07 C 67.93 -0.07 72.39 2.17 72.39 4.93 L 72.4 14.93 Z"}}],"group":"容器与换热","title":"储罐2"},{"name":"proceng-tank3","ico":"tank3.svg","content":[{"id":"","type":"path","attr":{"d":"M 9.75 15.42 C 9.75 7.18 16.47 0.5 24.75 0.5 C 33.03 0.5 39.75 7.18 39.75 15.42 L 39.75 40.29 L 49.75 50.24 L 49.75 85.06 C 49.75 91.93 38.56 97.5 24.75 97.5 C 10.94 97.5 -0.25 91.93 -0.25 85.06 L -0.25 50.49 L 9.75 40.29 Z"}}],"group":"容器与换热","title":"储罐3"},{"name":"proceng-tank4","ico":"tank4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 15 C 0 6.72 11.19 0 25 0 C 38.81 0 50 6.72 50 15 L 50 105 C 50 113.28 38.81 120 25 120 C 11.19 120 0 113.28 0 105 Z"}}],"group":"容器与换热","title":"储罐4"},{"name":"proceng-tank5","ico":"tank5.svg","content":[{"id":"","type":"path","attr":{"d":"M 40 8.16 L 40 87.84 C 40 92.07 31.05 95.5 20 95.5 C 8.95 95.5 0 92.07 0 87.84 L 0 8.16 C 0 3.93 8.95 0.5 20 0.5 C 31.05 0.5 40 3.93 40 8.16 Z M 0 8.16 L 40 8.16 M 0 87.84 L 40 87.84"}}],"group":"容器与换热","title":"储罐5"},{"name":"proceng-tank6","ico":"tank6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,25.34 H 100 V 95.000004 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 25.34 C 28.47 0 71.53 0 100 25.34 Z"}}],"group":"容器与换热","title":"储罐6"},{"name":"proceng-tank7","ico":"tank7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 L 0 90 L 100 90 L 100 20 L 50 0 Z M 0 20 L 100 20"}}],"group":"容器与换热","title":"储罐7"},{"name":"proceng-tank8","ico":"tank8.svg","content":[{"id":"","type":"path","attr":{"d":"M 53 23 L 61.5 23 M 61.5 13 L 61.5 33 M 65.5 13 L 65.5 33 M 13 83 L 4.5 83 M 4.5 73 L 4.5 93 M 0 73 L 0 93 M 53 13 L 53 93 C 53 97.25 44.05 100.69 33 100.69 C 21.95 100.69 13 97.25 13 93 L 13 13 C 13 8.75 21.95 5.31 33 5.31 C 44.05 5.31 53 8.75 53 13 Z"}}],"group":"容器与换热","title":"储罐8"},{"name":"proceng-tank9","ico":"tank9.svg","content":[{"id":"","type":"path","attr":{"d":"M 147.39 12.95 C 151.6 12.95 155 21.86 155 32.86 C 155 43.86 151.6 52.77 147.39 52.77 L 18.8 52.77 C 14.59 52.77 11.19 43.86 11.19 32.86 C 11.19 21.86 14.59 12.95 18.8 12.95 Z"}},{"id":"","type":"path","attr":{"d":"M 147.39 72.69 C 151.6 72.69 155 81.6 155 92.6 C 155 103.6 151.6 112.51 147.39 112.51 L 18.8 112.51 C 14.59 112.51 11.19 103.6 11.19 92.6 C 11.19 81.6 14.59 72.69 18.8 72.69 Z"}},{"id":"","type":"path","attr":{"d":"M 3.96 79.66 L 12.86 79.66 M 3.96 105.54 L 12.86 105.54 M 3.96 69.7 L 3.96 89.61 M 0 69.7 L 0 89.61 M 3.96 95.59 L 3.96 115.5 M 0 95.59 L 0 115.5 M 137.5 12.95 L 137.5 4.48 M 127.61 4.48 L 147.39 4.48 M 127.61 0.5 L 147.39 0.5 M 28.69 12.95 L 28.69 4.48 M 18.8 4.48 L 38.58 4.48 M 18.8 0.5 L 38.58 0.5"}},{"id":"","type":"path","attr":{"d":"m 33.630001,52.77 h 9.89 v 19.91 h -9.89 z"}},{"id":"","type":"path","attr":{"d":"m 117.72,52.77 h 9.89 v 19.91 h -9.89 z"}}],"group":"容器与换热","title":"储罐9"},{"name":"proceng-exchanger1","ico":"exchanger1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 100 V 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 15 0 L 15 30 M 85 0 L 85 30 M 85 7.5 L 15 7.5 M 85 15 L 15 15 M 85 22.5 L 15 22.5"}}],"group":"容器与换热","title":"换热器1"},{"name":"proceng-exchanger2","ico":"exchanger2.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,0.5 h 100 v 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 15 0.5 L 15 30.5 M 85 0.5 L 85 30.5 M 26 10.5 L 26 20.5 M 42 10.5 L 42 20.5 M 58 10.5 L 58 20.5 M 74 10.5 L 74 20.5 M 66 10.5 L 66 20.5 M 50 10.5 L 50 20.5 M 34 10.5 L 34 20.5 M 15.12 15.5 L 85 15.5"}}],"group":"容器与换热","title":"换热器2"},{"name":"proceng-exchanger3","ico":"exchanger3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 30.5 L 15 30.5 L 15 24.5 L 75 24.5 L 75 30.5 L 90 30.5 L 90 0.5 L 75 0.5 L 75 6.5 L 15 6.5 L 15 0.5 L 0 0.5 Z M 15 6.5 L 15 24.5 M 75 6.5 L 75 24.5"}}],"group":"容器与换热","title":"换热器3"},{"name":"proceng-exchanger4","ico":"exchanger4.svg","content":[{"id":"","type":"path","attr":{"d":"M 14.88 24.5 L 14.88 30.5 L 0 30.5 L 0 0.5 L 14.88 0.5 L 14.88 6.5 L 84.31 6.5 C 88 6.5 91 10.53 91 15.5 C 91 20.47 88 24.5 84.31 24.5 L 14.88 24.5 Z M 14.88 6.5 L 14.88 24.5 M 0 15.5 L 14.88 15.5"}}],"group":"容器与换热","title":"换热器4"},{"name":"proceng-exchanger5","ico":"exchanger5.svg","content":[{"id":"","type":"path","attr":{"d":"M 4.48 15 L 16.41 15 L 16.41 30 L 4.48 30 C 2 30 0 26.64 0 22.5 C 0 18.36 2 15 4.48 15 M 19.39 15 L 26.36 15 L 41.27 0 L 86.03 0 C 88.77 0 91 6.72 91 15 C 91 23.28 88.77 30 86.03 30 L 19.39 30 Z M 4.48 15 L 4.48 30 M 41.27 0 L 41.27 30 M 86.03 0 L 86.03 30"}},{"id":"","type":"path","attr":{"d":"m 16.41,12 h 2.98 v 21 h -2.98 z"}}],"group":"容器与换热","title":"换热器5"},{"name":"proceng-exchanger6","ico":"exchanger6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 10 L 80 10 L 80 80 L 40 120 L 0 80 Z"}},{"id":"","type":"path","attr":{"d":"M 25 30 L 25 95 M 55 30 L 55 95 M 25 40 L 55 40 M 25 85 L 55 85 M 40 0 L 40 40 M 0 30 L 15 30 L 15 95 M 80 30 L 65 30 L 65 95"}}],"group":"容器与换热","title":"换热器6"},{"name":"proceng-exchanger7","ico":"exchanger7.svg","content":[{"id":"","type":"path","attr":{"d":"M 3 10.5 L 20 10.5 C 20 4.98 24.48 0.5 30 0.5 L 70 0.5 C 75.52 0.5 80 4.98 80 10.5 L 97 10.5 L 97 20.5 L 80 20.5 C 80 26.02 75.52 30.5 70 30.5 L 30 30.5 C 24.48 30.5 20 26.02 20 20.5 L 3 20.5 Z"}},{"id":"","type":"path","attr":{"d":"M 0 5.5 L 0 25.5 M 3 5.5 L 3 25.5 M 100 5.5 L 100 25.5 M 97 5.5 L 97 25.5"}}],"group":"容器与换热","title":"换热器7"},{"name":"proceng-exchanger8","ico":"exchanger8.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 0 L 80 0 L 88.5 20 L 80 40 L 20 40 L 11.5 20 Z"}},{"id":"","type":"path","attr":{"d":"M 0 10 L 0 30 M 3 10 L 3 30 M 3 20 L 11.5 20 M 100 10 L 100 30 M 97 10 L 97 30 M 97 20 L 88.5 20 M 20 0 L 20 40 M 30 0 L 30 40 M 40 0 L 40 40 M 50 0 L 50 40 M 60 0 L 60 40 M 70 0 L 70 40 M 80 0 L 80 40"}}],"group":"容器与换热","title":"换热器8"},{"name":"proceng-exchanger9","ico":"exchanger9.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 100 V 40 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 8 0 L 8 40 M 92 0 L 92 40 M 8 5 L 92 5 M 8 10 L 92 10 M 8 15 L 92 15 M 8 20 L 92 20 M 8 25 L 92 25 M 8 30 L 92 30 M 8 35 L 92 35"}}],"group":"容器与换热","title":"换热器9"},{"name":"proceng-exchfilter","ico":"exchanger-filter.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 70,70 M 14,0 70,56 M 28,0 70,42 M 42,0 70,28 M 56,0 70,14 M 0,14 56,70 M 0,28 42,70 M 0,42 28,70 M 0,56 14,70 M 0,14 14,0 M 0,28 28,0 M 0,42 42,0 M 0,56 56,0 M 0,70 70,0 M 70,14 14,70 M 28,70 70,28 M 70,42 42,70 M 56,70 70,56 M 0,0 H 70 V 70 H 0 Z"}}],"group":"容器与换热","title":"换热过滤器"},{"name":"proceng-pipi1","ico":"pipi1.svg","content":[{"id":"","type":"path","attr":{"d":"M 35,10.29 A 10,10.294118 0 0 1 25,20.584118 10,10.294118 0 0 1 15,10.29 10,10.294118 0 0 1 25,-0.00411797 10,10.294118 0 0 1 35,10.29"}},{"id":"","type":"path","attr":{"d":"M 0 10.29 L 50 10.29 M 50 0 L 50 20.59 M 0 0 L 0 20.59 M 40 35 L 50 26.25 M 45 30.88 L 32.2 17.5"}}],"group":"管道与配件","title":"管道1"},{"name":"proceng-pipi2","ico":"pipi2.svg","content":[{"id":"","type":"path","attr":{"d":"M 35,30 A 10,10 0 0 1 25,40 10,10 0 0 1 15,30 10,10 0 0 1 25,20 10,10 0 0 1 35,30"}},{"id":"","type":"path","attr":{"d":"M 35,10 A 10,10 0 0 1 25,20 10,10 0 0 1 15,10 10,10 0 0 1 25,0 10,10 0 0 1 35,10"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 50 20 M 50 10 L 50 30 M 0 10 L 0 30"}}],"group":"管道与配件","title":"管道2"},{"name":"proceng-pipi3","ico":"pipi3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 10.79 L 50 10.79 M 50 0.5 L 50 21.09 M 0 0.5 L 0 21.09 M 25 10.79 L 45 31.38 M 40 35.5 L 50 26.75"}}],"group":"管道与配件","title":"管道3"},{"name":"proceng-pipi4","ico":"pipi4.svg","content":[{"id":"","type":"path","attr":{"d":"M 40 0 L 40 30 C 40 38.28 33.28 45 25 45 C 16.72 45 10 38.28 10 30 L 10 0 Z M 50 15 L 50 35 M 0 15 L 0 35 M 0 25 L 10 25 M 40 25 L 50 25"}}],"group":"管道与配件","title":"管道4"},{"name":"proceng-pipi5","ico":"pipi5.svg","content":[{"id":"","type":"path","attr":{"d":"M 30,15 A 15,15 0 0 1 15,30 15,15 0 0 1 0,15 15,15 0 0 1 15,0 15,15 0 0 1 30,15"}},{"id":"","type":"path","attr":{"d":"M 24 3 L 0 15 L 24 27"}}],"group":"管道与配件","title":"管道5"},{"name":"proceng-pipi6","ico":"pipi6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 6 L 7 6 C 7 3.51 9.01 1.5 11.5 1.5 C 13.99 1.5 16 3.51 16 6 C 16 3.51 18.01 1.5 20.5 1.5 C 22.99 1.5 25 3.51 25 6 C 25 3.51 27.01 1.5 29.5 1.5 C 31.99 1.5 34 3.51 34 6 C 34 3.51 36.01 1.5 38.5 1.5 C 40.99 1.5 43 3.51 43 6 L 50 6 L 50 14 L 43 14 C 43 16.49 40.99 18.5 38.5 18.5 C 36.01 18.5 34 16.49 34 14 C 34 16.49 31.99 18.5 29.5 18.5 C 27.01 18.5 25 16.49 25 14 C 25 16.49 22.99 18.5 20.5 18.5 C 18.01 18.5 16 16.49 16 14 C 16 16.49 13.99 18.5 11.5 18.5 C 9.01 18.5 7 16.49 7 14 L 0 14 Z Z M 50 0 L 50 20 M 0 0 L 0 20"}}],"group":"管道与配件","title":"管道6"},{"name":"proceng-pipi7","ico":"pipi7.svg","content":[{"id":"","type":"path","attr":{"d":"m 35,10.5 a 10,10 0 0 1 -10,10 10,10 0 0 1 -10,-10 10,10 0 0 1 10,-10 10,10 0 0 1 10,10"}},{"id":"","type":"path","attr":{"d":"M 0 10.5 L 15 10.5 M 35 10.5 L 50 10.5"}}],"group":"管道与配件","title":"管道7"},{"name":"proceng-webcam","ico":"webcam.svg","content":[{"id":"","type":"path","attr":{"d":"M 11.351562 19.464844 L 9.113281 23.34375 L 1.347656 18.863281 L 3.589844 14.980469 L 2.296875 14.234375 L 10.511719 0 L 20.863281 5.976562 L 17.238281 12.253906 L 17.796875 15.035156 L 22.414062 15.035156 L 22.414062 12.046875 L 23.90625 12.046875 L 23.90625 19.515625 L 22.414062 19.515625 L 22.414062 16.527344 L 16.570312 16.527344 L 16.109375 14.214844 L 12.648438 20.210938 Z M 8.566406 21.304688 L 10.804688 17.421875 L 12.101562 18.167969 L 18.824219 6.523438 L 11.058594 2.042969 L 4.335938 13.6875 L 5.628906 14.433594 L 3.390625 18.316406 Z M 8.566406 21.304688 "}}],"group":"其他设备","title":"摄像头"},{"name":"ape-eli","ico":"anim-eli.svg","content":[{"id":"","type":"path","attr":{"d":"m32.8 0.344c-1.7 0-2.3 0.796-1.9 2.396l7 27.66a10 10 0 0 0-2.8 1.2l-4.9-8.5-8.5-14.36c-1-1.72-2.4-2.07-4.1-1.1l-4.3 2.46c-0.9 0.5-1.3 1.7-0.3 3.3l19.6 19.9a10 10 0 0 0-1.3 1.9l-8.5-4.9-14.7-8.5c-1.7-1-3.1-0.6-4.1 1.1l-2.5 4.3c-0.503 0.9-0.1 2.3 1.6 3.3l26.9 7.4a10 10 0 0 0-0.2 2.4h-27c-1.6 0-2.501 0.8-2.501 2.5v5c0 1.7 0.801 2.3 2.401 1.9l27.4-6.9a10 10 0 0 0 1.2 2.7l-8.5 4.9-15.4 9c-0.9 0.5-1.2 1.8-0.2 3.6l2.46 4.3c0.54 0.9 1.74 1.3 2.64 0.8l20.7-20.1a10 10 0 0 0 1.9 1.4l-4.8 8.2-9 15.6c-0.5 0.9-0.1 2.2 1.6 3.2l4.4 2.5c0.8 0.5 2.2 0.2 2.7-0.7l7.9-27.7a10 10 0 0 0 2.6 0.2v27.1c0 1.7 0.8 2.5 2.5 2.5h5c1.7 0 2.3-0.8 1.9-2.4l-6.9-27.6a10 10 0 0 0 2.4-1.1l4.9 8.5 9 15.6c0.6 0.9 2 1.2 2.8 0.8l4.4-2.6c1.7-0.9 2.1-2.4 0.6-2.7l-20-20.7a10 10 0 0 0 2.1-2.7l8.4 4.9 15.6 9c0.9 0.5 2.3 0.1 2.8-0.7l2.5-4.4c1-1.7 0.6-3.1-0.8-2.7l-27.7-7.9a10 10 0 0 0 0-0.1 10 10 0 0 0 0.2-0.6 10 10 0 0 0 0.3-2.6h27.5c1.7 0 2.5-0.8 2.5-2.5v-5c0-1.7-0.8-2.3-2.4-1.9l-27.9 7a10 10 0 0 0-0.3-0.9 10 10 0 0 0 0-0.1 10 10 0 0 0-0.2-0.5 10 10 0 0 0-0.3-0.6 10 10 0 0 0-0.2-0.5l8.4-4.8 15.3-9.2c1.5-0.8 1.7-2 1.2-2.9l-2.5-4.3c-1-1.7-2.2-2.2-3-0.6l-20.5 20.1a10 10 0 0 0-2.7-2.1l4.9-8.4 8.7-15.52c0.9-1.45 0.4-2.6-0.5-3.1l-4.3-2.5c-1.7-1.003-3-0.9-2.9 1l-7.7 27.62a10 10 0 0 0-3.1-0.5v-27.26c0-1.67-0.8-2.496-2.5-2.496z"}}],"group":"动画图形","title":"旋转风扇"},{"name":"ape-piston","ico":"anim-piston.svg","content":[{"id":"","type":"path","attr":{"d":"M 40.527149,0.87288138 V 53.042373","stroke-width":"5"}},{"id":"pm","type":"rect","attr":{"x":"2","y":"50","width":"76","height":"28"}}],"group":"动画图形","title":"往复活塞"}]'), zt = /* @__PURE__ */ JSON.parse('[{"id":"tb-bottom-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"底部流量计","ico":"/open-symbols/thingsboard/bottom-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-bottom-right-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右下弯头接头(HP)","ico":"/open-symbols/thingsboard/bottom-right-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-bottom-right-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右下弯管","ico":"/open-symbols/thingsboard/bottom-right-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-bottom-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"下三通接头(HP)","ico":"/open-symbols/thingsboard/bottom-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-bottom-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"下三通管","ico":"/open-symbols/thingsboard/bottom-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-centrifugal-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"离心泵","ico":"/open-symbols/thingsboard/centrifugal-pump.svg","viewBox":[0,0,400,400]},{"id":"tb-conical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"锥底储罐","ico":"/open-symbols/thingsboard/conical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-control-panel-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"控制面板(HP)","ico":"/open-symbols/thingsboard/control-panel-hp.svg","viewBox":[0,0,400,200]},{"id":"tb-cross-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"四通接头(HP)","ico":"/open-symbols/thingsboard/cross-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-cross-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"四通管道","ico":"/open-symbols/thingsboard/cross-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"卧式圆柱罐","ico":"/open-symbols/thingsboard/cylindrical-tank.svg","viewBox":[0,0,600,1000]},{"id":"tb-dynamic-horizontal-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平动态刻度尺(HP)","ico":"/open-symbols/thingsboard/dynamic-horizontal-scale-hp.svg","viewBox":[0,0,800,400]},{"id":"tb-dynamic-vertical-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直动态刻度尺(HP)","ico":"/open-symbols/thingsboard/dynamic-vertical-scale-hp.svg","viewBox":[0,0,400,800]},{"id":"tb-elevated-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"高位水箱","ico":"/open-symbols/thingsboard/elevated-tank.svg","viewBox":[0,0,1400,2000]},{"id":"tb-extra-long-horizontal-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"超长水平管","ico":"/open-symbols/thingsboard/extra-long-horizontal-pipe.svg","viewBox":[0,0,800,200]},{"id":"tb-extra-long-vertical-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"超长垂直管","ico":"/open-symbols/thingsboard/extra-long-vertical-pipe.svg","viewBox":[0,0,200,800]},{"id":"tb-filter-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"过滤器(HP)","ico":"/open-symbols/thingsboard/filter-hp.svg","viewBox":[0,0,200,400]},{"id":"tb-heat-pump-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"热泵(HP)","ico":"/open-symbols/thingsboard/heat-pump-hp.svg","viewBox":[0,0,800,600]},{"id":"tb-horizontal-ball-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平球阀","ico":"/open-symbols/thingsboard/horizontal-ball-valve.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平断口管","ico":"/open-symbols/thingsboard/horizontal-broken-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平连接管(HP)","ico":"/open-symbols/thingsboard/horizontal-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-inline-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平管道流量计","ico":"/open-symbols/thingsboard/horizontal-inline-flow-meter.svg","viewBox":[0,0,400,200]},{"id":"tb-horizontal-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平管道","ico":"/open-symbols/thingsboard/horizontal-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-tank-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"卧式储罐(HP)","ico":"/open-symbols/thingsboard/horizontal-tank-hp.svg","viewBox":[0,0,1000,600]},{"id":"tb-horizontal-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"卧式储罐","ico":"/open-symbols/thingsboard/horizontal-tank.svg","viewBox":[0,0,1000,600]},{"id":"tb-horizontal-valve-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平阀门(HP)","ico":"/open-symbols/thingsboard/horizontal-valve-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-wheel-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平手轮阀","ico":"/open-symbols/thingsboard/horizontal-wheel-valve.svg","viewBox":[0,0,400,200]},{"id":"tb-large-conical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型锥底罐","ico":"/open-symbols/thingsboard/large-conical-tank.svg","viewBox":[0,0,1000,1400]},{"id":"tb-large-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型圆柱罐","ico":"/open-symbols/thingsboard/large-cylindrical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-large-stand-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型立架圆柱罐","ico":"/open-symbols/thingsboard/large-stand-cylindrical-tank.svg","viewBox":[0,0,1000,1200]},{"id":"tb-large-stand-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型立架立罐","ico":"/open-symbols/thingsboard/large-stand-vertical-tank.svg","viewBox":[0,0,1000,1200]},{"id":"tb-large-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型立式储罐","ico":"/open-symbols/thingsboard/large-vertical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-leak-sensor","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"泄漏传感器","ico":"/open-symbols/thingsboard/leak-sensor.svg","viewBox":[0,0,100,100]},{"id":"tb-left-analog-water-level-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左侧模拟液位计","ico":"/open-symbols/thingsboard/left-analog-water-level-meter.svg","viewBox":[0,0,200,200]},{"id":"tb-left-bottom-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左下弯头接头(HP)","ico":"/open-symbols/thingsboard/left-bottom-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-left-bottom-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左下弯管","ico":"/open-symbols/thingsboard/left-bottom-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-left-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左排水管","ico":"/open-symbols/thingsboard/left-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-left-elbow-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左弯头排水管","ico":"/open-symbols/thingsboard/left-elbow-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-left-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左侧流量计","ico":"/open-symbols/thingsboard/left-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-left-heat-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左向热泵","ico":"/open-symbols/thingsboard/left-heat-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-left-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左向电机泵","ico":"/open-symbols/thingsboard/left-motor-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-left-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左三通接头(HP)","ico":"/open-symbols/thingsboard/left-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-left-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左三通管","ico":"/open-symbols/thingsboard/left-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-left-top-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左上弯头接头(HP)","ico":"/open-symbols/thingsboard/left-top-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-left-top-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左上弯管","ico":"/open-symbols/thingsboard/left-top-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-long-bottom-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长底过滤器","ico":"/open-symbols/thingsboard/long-bottom-filter.svg","viewBox":[0,0,200,600]},{"id":"tb-long-horizontal-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长水平断口管","ico":"/open-symbols/thingsboard/long-horizontal-broken-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-long-horizontal-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长水平连接管(HP)","ico":"/open-symbols/thingsboard/long-horizontal-connector-hp.svg","viewBox":[0,0,400,200]},{"id":"tb-long-horizontal-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长水平管道","ico":"/open-symbols/thingsboard/long-horizontal-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-long-top-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长顶过滤器","ico":"/open-symbols/thingsboard/long-top-filter.svg","viewBox":[0,0,200,600]},{"id":"tb-long-vertical-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长垂直断口管","ico":"/open-symbols/thingsboard/long-vertical-broken-pipe.svg","viewBox":[0,0,200,400]},{"id":"tb-long-vertical-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长垂直连接管(HP)","ico":"/open-symbols/thingsboard/long-vertical-connector-hp.svg","viewBox":[0,0,200,400]},{"id":"tb-long-vertical-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长垂直管道","ico":"/open-symbols/thingsboard/long-vertical-pipe.svg","viewBox":[0,0,200,400]},{"id":"tb-pool-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水池(HP)","ico":"/open-symbols/thingsboard/pool-hp.svg","viewBox":[0,0,2400,800]},{"id":"tb-pool","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水池","ico":"/open-symbols/thingsboard/pool.svg","viewBox":[0,0,2400,800]},{"id":"tb-pump-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水泵(HP)","ico":"/open-symbols/thingsboard/pump-hp.svg","viewBox":[0,0,400,400]},{"id":"tb-right-analog-water-level-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右侧模拟液位计","ico":"/open-symbols/thingsboard/right-analog-water-level-meter.svg","viewBox":[0,0,200,200]},{"id":"tb-right-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右排水管","ico":"/open-symbols/thingsboard/right-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-right-elbow-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右弯头排水管","ico":"/open-symbols/thingsboard/right-elbow-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-right-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右侧流量计","ico":"/open-symbols/thingsboard/right-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-right-heat-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右向热泵","ico":"/open-symbols/thingsboard/right-heat-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-right-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右向电机泵","ico":"/open-symbols/thingsboard/right-motor-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-right-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右三通接头(HP)","ico":"/open-symbols/thingsboard/right-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-right-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右三通管","ico":"/open-symbols/thingsboard/right-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-sand-filter-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"砂滤器(HP)","ico":"/open-symbols/thingsboard/sand-filter-hp.svg","viewBox":[0,0,600,1000]},{"id":"tb-sand-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"砂滤器","ico":"/open-symbols/thingsboard/sand-filter.svg","viewBox":[0,0,600,1000]},{"id":"tb-short-bottom-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短底过滤器","ico":"/open-symbols/thingsboard/short-bottom-filter.svg","viewBox":[0,0,200,400]},{"id":"tb-short-left-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短左排水管","ico":"/open-symbols/thingsboard/short-left-drain-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-short-right-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短右排水管","ico":"/open-symbols/thingsboard/short-right-drain-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-short-top-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短顶过滤器","ico":"/open-symbols/thingsboard/short-top-filter.svg","viewBox":[0,0,200,400]},{"id":"tb-short-vertical-tank-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"矮立式储罐(HP)","ico":"/open-symbols/thingsboard/short-vertical-tank-hp.svg","viewBox":[0,0,600,600]},{"id":"tb-simple-horizontal-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"简洁水平刻度(HP)","ico":"/open-symbols/thingsboard/simple-horizontal-scale-hp.svg","viewBox":[0,0,800,400]},{"id":"tb-simple-vertical-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"简洁垂直刻度(HP)","ico":"/open-symbols/thingsboard/simple-vertical-scale-hp.svg","viewBox":[0,0,400,800]},{"id":"tb-small-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型圆柱罐","ico":"/open-symbols/thingsboard/small-cylindrical-tank.svg","viewBox":[0,0,600,600]},{"id":"tb-small-left-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型左电机泵","ico":"/open-symbols/thingsboard/small-left-motor-pump.svg","viewBox":[0,0,600,400]},{"id":"tb-small-right-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型右电机泵","ico":"/open-symbols/thingsboard/small-right-motor-pump.svg","viewBox":[0,0,600,400]},{"id":"tb-small-spherical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型球罐","ico":"/open-symbols/thingsboard/small-spherical-tank.svg","viewBox":[0,0,600,600]},{"id":"tb-spherical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"球形储罐","ico":"/open-symbols/thingsboard/spherical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-stand-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架圆柱罐","ico":"/open-symbols/thingsboard/stand-cylindrical-tank.svg","viewBox":[0,0,600,1200]},{"id":"tb-stand-horizontal-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架卧罐","ico":"/open-symbols/thingsboard/stand-horizontal-tank.svg","viewBox":[0,0,1000,800]},{"id":"tb-stand-vertical-short-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架矮立罐","ico":"/open-symbols/thingsboard/stand-vertical-short-tank.svg","viewBox":[0,0,800,800]},{"id":"tb-stand-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架立罐","ico":"/open-symbols/thingsboard/stand-vertical-tank.svg","viewBox":[0,0,600,1200]},{"id":"tb-top-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"顶部流量计","ico":"/open-symbols/thingsboard/top-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-top-right-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右上弯头接头(HP)","ico":"/open-symbols/thingsboard/top-right-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-top-right-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右上弯管","ico":"/open-symbols/thingsboard/top-right-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-top-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"上三通接头(HP)","ico":"/open-symbols/thingsboard/top-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-top-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"上三通管","ico":"/open-symbols/thingsboard/top-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-ball-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直球阀","ico":"/open-symbols/thingsboard/vertical-ball-valve.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直断口管","ico":"/open-symbols/thingsboard/vertical-broken-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直连接管(HP)","ico":"/open-symbols/thingsboard/vertical-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-inline-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直管道流量计","ico":"/open-symbols/thingsboard/vertical-inline-flow-meter.svg","viewBox":[0,0,200,400]},{"id":"tb-vertical-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直管道","ico":"/open-symbols/thingsboard/vertical-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-short-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"矮立式储罐","ico":"/open-symbols/thingsboard/vertical-short-tank.svg","viewBox":[0,0,800,600]},{"id":"tb-vertical-tank-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立式储罐(HP)","ico":"/open-symbols/thingsboard/vertical-tank-hp.svg","viewBox":[0,0,600,1000]},{"id":"tb-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立式储罐","ico":"/open-symbols/thingsboard/vertical-tank.svg","viewBox":[0,0,600,1000]},{"id":"tb-vertical-valve-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直阀门(HP)","ico":"/open-symbols/thingsboard/vertical-valve-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-wheel-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直手轮阀","ico":"/open-symbols/thingsboard/vertical-wheel-valve.svg","viewBox":[0,0,200,400]},{"id":"tb-waterstop","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"止水装置","ico":"/open-symbols/thingsboard/waterstop.svg","viewBox":[0,0,200,200]},{"id":"eq-im005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM005A","ico":"/open-symbols/equinor/im005a.svg","viewBox":[0,0,48,48]},{"id":"eq-im017a","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM017A","ico":"/open-symbols/equinor/im017a.svg","viewBox":[0,0,48,48]},{"id":"eq-im017b","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM017B","ico":"/open-symbols/equinor/im017b.svg","viewBox":[0,0,48,24]},{"id":"eq-im017c","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM017C","ico":"/open-symbols/equinor/im017c.svg","viewBox":[0,0,48,48]},{"id":"eq-lz009a","sourceKey":"equinor","source":"Equinor 工程符号","title":"液位测量 LZ009A","ico":"/open-symbols/equinor/lz009a.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0001","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0001","ico":"/open-symbols/equinor/nd0001.svg","viewBox":[0,0,72,24]},{"id":"eq-nd0002","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0002","ico":"/open-symbols/equinor/nd0002.svg","viewBox":[0,0,24,24]},{"id":"eq-nd0005","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0005","ico":"/open-symbols/equinor/nd0005.svg","viewBox":[0,0,168,96]},{"id":"eq-nd0005option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0005Option1","ico":"/open-symbols/equinor/nd0005option1.svg","viewBox":[0,0,168,96]},{"id":"eq-nd0011","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0011","ico":"/open-symbols/equinor/nd0011.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0011option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0011Option1","ico":"/open-symbols/equinor/nd0011option1.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0012","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0012","ico":"/open-symbols/equinor/nd0012.svg","viewBox":[0,0,48,24]},{"id":"eq-nd0012option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0012Option1","ico":"/open-symbols/equinor/nd0012option1.svg","viewBox":[0,0,48,24]},{"id":"eq-nd0014","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0014","ico":"/open-symbols/equinor/nd0014.svg","viewBox":[0,0,48,24]},{"id":"eq-nd0015","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0015","ico":"/open-symbols/equinor/nd0015.svg","viewBox":[0,0,24,96]},{"id":"eq-nd0016","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0016","ico":"/open-symbols/equinor/nd0016.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0020","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0020","ico":"/open-symbols/equinor/nd0020.svg","viewBox":[0,0,48,72]},{"id":"eq-nd0020option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0020Option1","ico":"/open-symbols/equinor/nd0020option1.svg","viewBox":[0,0,48,72]},{"id":"eq-nd0023","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0023","ico":"/open-symbols/equinor/nd0023.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0024","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0024","ico":"/open-symbols/equinor/nd0024.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0025","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0025","ico":"/open-symbols/equinor/nd0025.svg","viewBox":[0,0,48,48]},{"id":"eq-pa007a","sourceKey":"equinor","source":"Equinor 工程符号","title":"执行器/驱动 PA007A","ico":"/open-symbols/equinor/pa007a.svg","viewBox":[0,0,24,48]},{"id":"eq-pa008a","sourceKey":"equinor","source":"Equinor 工程符号","title":"执行器/驱动 PA008A","ico":"/open-symbols/equinor/pa008a.svg","viewBox":[0,0,24,48]},{"id":"eq-pd001a","sourceKey":"equinor","source":"Equinor 工程符号","title":"阻尼/挡板 PD001A","ico":"/open-symbols/equinor/pd001a.svg","viewBox":[0,0,96,168]},{"id":"eq-pp001a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP001A","ico":"/open-symbols/equinor/pp001a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp002a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP002A","ico":"/open-symbols/equinor/pp002a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp003a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP003A","ico":"/open-symbols/equinor/pp003a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp004a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP004A","ico":"/open-symbols/equinor/pp004a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP005A","ico":"/open-symbols/equinor/pp005a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp006a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP006A","ico":"/open-symbols/equinor/pp006a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp007a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP007A","ico":"/open-symbols/equinor/pp007a.svg","viewBox":[0,0,96,96]},{"id":"eq-ps005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"过滤/分离器 PS005A","ico":"/open-symbols/equinor/ps005a.svg","viewBox":[0,0,24,24]},{"id":"eq-ps006a","sourceKey":"equinor","source":"Equinor 工程符号","title":"过滤/分离器 PS006A","ico":"/open-symbols/equinor/ps006a.svg","viewBox":[0,0,24,24]},{"id":"eq-ps007a","sourceKey":"equinor","source":"Equinor 工程符号","title":"过滤/分离器 PS007A","ico":"/open-symbols/equinor/ps007a.svg","viewBox":[0,0,24,24]},{"id":"eq-pt002a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT002A","ico":"/open-symbols/equinor/pt002a.svg","viewBox":[0,0,96,216]},{"id":"eq-pt002aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT002AOption1","ico":"/open-symbols/equinor/pt002aoption1.svg","viewBox":[0,0,96,216]},{"id":"eq-pt005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT005A","ico":"/open-symbols/equinor/pt005a.svg","viewBox":[0,0,96,144]},{"id":"eq-pt006a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT006A","ico":"/open-symbols/equinor/pt006a.svg","viewBox":[0,0,96,144]},{"id":"eq-pv005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005A","ico":"/open-symbols/equinor/pv005a.svg","viewBox":[0,0,48,24]},{"id":"eq-pv005aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005AOption1","ico":"/open-symbols/equinor/pv005aoption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv005aumbrella","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005AUmbrella","ico":"/open-symbols/equinor/pv005aumbrella.svg","viewBox":[0,0,48,48]},{"id":"eq-pv005aumbrellaoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005AUmbrellaOption1","ico":"/open-symbols/equinor/pv005aumbrellaoption1.svg","viewBox":[0,0,48,48]},{"id":"eq-pv007b","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV007B","ico":"/open-symbols/equinor/pv007b.svg","viewBox":[0,0,48,24]},{"id":"eq-pv007boption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV007BOption1","ico":"/open-symbols/equinor/pv007boption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv016a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV016A","ico":"/open-symbols/equinor/pv016a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv016aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV016AOption1","ico":"/open-symbols/equinor/pv016aoption1.svg","viewBox":[0,0,48,48]},{"id":"eq-pv018a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV018A","ico":"/open-symbols/equinor/pv018a.svg","viewBox":[0,0,48,24]},{"id":"eq-pv018aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV018AOption1","ico":"/open-symbols/equinor/pv018aoption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv019b","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV019B","ico":"/open-symbols/equinor/pv019b.svg","viewBox":[0,0,48,24]},{"id":"eq-pv019boption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV019BOption1","ico":"/open-symbols/equinor/pv019boption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv021a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV021A","ico":"/open-symbols/equinor/pv021a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv022a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV022A","ico":"/open-symbols/equinor/pv022a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv023a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV023A","ico":"/open-symbols/equinor/pv023a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv023aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV023AOption1","ico":"/open-symbols/equinor/pv023aoption1.svg","viewBox":[0,0,48,48]},{"id":"eq-stpl008","sourceKey":"equinor","source":"Equinor 工程符号","title":"工程符号 STPL008","ico":"/open-symbols/equinor/stpl008.svg","viewBox":[0,0,48,24]},{"id":"cs-column","sourceKey":"consigne","source":"Consigne P&ID","title":"精馏/吸收塔","ico":"/open-symbols/consigne/column.svg","viewBox":[0,0,48,48]},{"id":"cs-compressor","sourceKey":"consigne","source":"Consigne P&ID","title":"压缩机","ico":"/open-symbols/consigne/compressor.svg","viewBox":[0,0,48,48]},{"id":"cs-fan","sourceKey":"consigne","source":"Consigne P&ID","title":"风机","ico":"/open-symbols/consigne/fan.svg","viewBox":[0,0,48,48]},{"id":"cs-filter","sourceKey":"consigne","source":"Consigne P&ID","title":"过滤器","ico":"/open-symbols/consigne/filter.svg","viewBox":[0,0,48,48]},{"id":"cs-flange","sourceKey":"consigne","source":"Consigne P&ID","title":"法兰","ico":"/open-symbols/consigne/flange.svg","viewBox":[0,0,48,48]},{"id":"cs-heat-exchanger-plate","sourceKey":"consigne","source":"Consigne P&ID","title":"板式换热器","ico":"/open-symbols/consigne/heat-exchanger-plate.svg","viewBox":[0,0,48,48]},{"id":"cs-heat-exchanger","sourceKey":"consigne","source":"Consigne P&ID","title":"管壳换热器","ico":"/open-symbols/consigne/heat-exchanger.svg","viewBox":[0,0,48,48]},{"id":"cs-instrument-field","sourceKey":"consigne","source":"Consigne P&ID","title":"现场仪表","ico":"/open-symbols/consigne/instrument-field.svg","viewBox":[0,0,48,48]},{"id":"cs-line-electric","sourceKey":"consigne","source":"Consigne P&ID","title":"信号/电气线","ico":"/open-symbols/consigne/line-electric.svg","viewBox":[0,0,48,48]},{"id":"cs-line-process","sourceKey":"consigne","source":"Consigne P&ID","title":"工艺管线","ico":"/open-symbols/consigne/line-process.svg","viewBox":[0,0,48,48]},{"id":"cs-motor","sourceKey":"consigne","source":"Consigne P&ID","title":"电动机","ico":"/open-symbols/consigne/motor.svg","viewBox":[0,0,48,48]},{"id":"cs-pump-centrifugal","sourceKey":"consigne","source":"Consigne P&ID","title":"离心泵","ico":"/open-symbols/consigne/pump-centrifugal.svg","viewBox":[0,0,48,48]},{"id":"cs-pump-metering","sourceKey":"consigne","source":"Consigne P&ID","title":"计量泵","ico":"/open-symbols/consigne/pump-metering.svg","viewBox":[0,0,48,48]},{"id":"cs-reducer","sourceKey":"consigne","source":"Consigne P&ID","title":"异径管","ico":"/open-symbols/consigne/reducer.svg","viewBox":[0,0,48,48]},{"id":"cs-strainer-y","sourceKey":"consigne","source":"Consigne P&ID","title":"Y型过滤器","ico":"/open-symbols/consigne/strainer-y.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-ft","sourceKey":"consigne","source":"Consigne P&ID","title":"流量变送器(FT)","ico":"/open-symbols/consigne/tag-ft.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-lt","sourceKey":"consigne","source":"Consigne P&ID","title":"液位变送器(LT)","ico":"/open-symbols/consigne/tag-lt.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-pt","sourceKey":"consigne","source":"Consigne P&ID","title":"压力变送器(PT)","ico":"/open-symbols/consigne/tag-pt.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-tt","sourceKey":"consigne","source":"Consigne P&ID","title":"温度变送器(TT)","ico":"/open-symbols/consigne/tag-tt.svg","viewBox":[0,0,48,48]},{"id":"cs-tank-horizontal","sourceKey":"consigne","source":"Consigne P&ID","title":"卧式储罐","ico":"/open-symbols/consigne/tank-horizontal.svg","viewBox":[0,0,48,48]},{"id":"cs-tank-open","sourceKey":"consigne","source":"Consigne P&ID","title":"敞口容器","ico":"/open-symbols/consigne/tank-open.svg","viewBox":[0,0,48,48]},{"id":"cs-tank-vertical","sourceKey":"consigne","source":"Consigne P&ID","title":"立式储罐","ico":"/open-symbols/consigne/tank-vertical.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-ball","sourceKey":"consigne","source":"Consigne P&ID","title":"球阀","ico":"/open-symbols/consigne/valve-ball.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-butterfly","sourceKey":"consigne","source":"Consigne P&ID","title":"蝶阀","ico":"/open-symbols/consigne/valve-butterfly.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-check","sourceKey":"consigne","source":"Consigne P&ID","title":"止回阀","ico":"/open-symbols/consigne/valve-check.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-control","sourceKey":"consigne","source":"Consigne P&ID","title":"调节阀","ico":"/open-symbols/consigne/valve-control.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-gate","sourceKey":"consigne","source":"Consigne P&ID","title":"闸阀","ico":"/open-symbols/consigne/valve-gate.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-globe","sourceKey":"consigne","source":"Consigne P&ID","title":"截止阀","ico":"/open-symbols/consigne/valve-globe.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-relief","sourceKey":"consigne","source":"Consigne P&ID","title":"安全泄压阀","ico":"/open-symbols/consigne/valve-relief.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-three-way","sourceKey":"consigne","source":"Consigne P&ID","title":"三通阀","ico":"/open-symbols/consigne/valve-three-way.svg","viewBox":[0,0,48,48]}]');
function _t(e) {
  return e ? e.startsWith("/") ? qt(e) : e : "";
}
const Gt = It, $t = zt, dt = new Map(Gt.map((e) => [e.name, e])), Fe = new Map($t.map((e) => [e.id, e])), Qe = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map();
function Po(e) {
  return Fe.get(e);
}
function Ko(e) {
  return Qe.get(e);
}
function jt(e) {
  const o = Qe.get(e);
  if (o) return Promise.resolve(o);
  const t = Ee.get(e);
  if (t) return t;
  const i = Fe.get(e);
  if (!i) return Promise.reject(new Error("未知开源图元"));
  const l = fetch(_t(i.ico)).then((m) => {
    if (!m.ok) throw new Error(`加载图元失败: ${i.title}`);
    return m.text();
  }).then((m) => (Qe.set(e, m), Ee.delete(e), m)).catch((m) => {
    throw Ee.delete(e), m;
  });
  return Ee.set(e, l), l;
}
function Zo(e) {
  e.startsWith("open:") && jt(e.slice(5)).catch(() => {
  });
}
function Fo(e = "") {
  return e.startsWith("open:") ? Fe.get(e.slice(5))?.title : e.startsWith("svg-ext-open-") ? Fe.get(e.slice(13))?.title : dt.get(e.replace(/^(svg-ext-|library:)/, ""))?.title;
}
const Je = {
  border: "#3f4964",
  borderWidth: 11,
  pipe: "#e79180",
  pipeWidth: 6,
  content: "#dadada",
  contentWidth: 6,
  contentSpace: 20
};
function Ho(e, o, t) {
  const i = o === me.pipe ? "Pipe" : o === me.progress ? "HtmlProgress" : o === me.semaphore ? "HtmlSemaphore" : o === me.value ? "Value" : o.startsWith("svg-ext-ape-") ? "AnimProcEng" : o.startsWith("svg-ext-proceng-") ? "Proc-Eng" : "Shapes", l = { events: [], actions: [] };
  return i === "Pipe" && (l.options = { ...Je }), i === "HtmlProgress" && (l.ranges = [{ type: "range", min: 0, max: 100, text: "%" }]), i === "HtmlSemaphore" && (l.ranges = [
    { type: "range", min: 0, max: 0, color: "#9baabd" },
    { type: "range", min: 1, max: 1, color: "#16a37c" }
  ]), { id: e, type: o, label: i, name: t, property: l };
}
function Oo(e) {
  if (e.startsWith("library:")) {
    const o = dt.get(e.slice(8));
    if (!o) throw new Error("未知图形");
    return {
      type: "svg-ext-" + o.name,
      attr: { id: he("SHE_"), fill: "#dce8ff", stroke: "#254465", "stroke-width": 1.5, "stroke-linejoin": "round" },
      parts: o.content.map((t) => ({
        element: t.type,
        attr: { ...t.attr, id: he(t.id + "SHE_") }
      }))
    };
  }
  if (e === "pipe") {
    const o = he("PIE_"), t = Je, i = { d: "M0 0 H160", fill: "none", "stroke-linejoin": "round" };
    return { type: me.pipe, attr: { id: o }, parts: [
      { element: "path", attr: { ...i, id: "b" + o, stroke: t.border, "stroke-width": t.borderWidth } },
      { element: "path", attr: { ...i, id: "p" + o, stroke: t.pipe, "stroke-width": t.pipeWidth } },
      { element: "path", attr: { ...i, id: "c" + o, stroke: t.content, "stroke-width": t.contentWidth, "stroke-dasharray": "20 20" } }
    ] };
  }
  if (e === "progress") {
    const o = he("GXP_");
    return { type: me.progress, attr: { id: o }, parts: [
      { element: "rect", attr: { id: "A-" + o, x: 0, y: 0, width: 30, height: 128, fill: "#dde5ee" } },
      { element: "rect", attr: { id: "B-" + o, x: 0, y: 64, width: 30, height: 64, fill: "#2459ca" } },
      { element: "text", attr: { id: "V-" + o, x: 38, y: 70, "font-size": 14, fill: "#172a46" }, text: "50 %" }
    ] };
  }
  return e === "semaphore" ? {
    type: me.semaphore,
    attr: { id: he("GSE_") },
    parts: [{ element: "ellipse", attr: { id: he("GSE_"), cx: 15, cy: 15, rx: 14, ry: 14, stroke: "#254465", "stroke-width": 2, fill: "#16a37c" } }]
  } : { ...Ht(e), attr: { id: he("ctl_") } };
}
const He = [
  { value: "Filter", label: "过滤 (Filter)", aliases: ["0", "filter", "过滤"] },
  { value: "Backwash", label: "反洗 (Backwash)", aliases: ["1", "backwash", "反洗"] },
  { value: "Rinse", label: "正洗 (Rinse)", aliases: ["2", "rinse", "正洗"] },
  { value: "Waste", label: "排污 (Waste)", aliases: ["3", "waste", "排污"] },
  { value: "Recirculate", label: "循环 (Recirculate)", aliases: ["4", "recirculate", "循环"] },
  { value: "Closed", label: "关闭 (Closed)", aliases: ["5", "closed", "off", "关闭"] }
], Ut = [
  // 6 Flow Meters
  ...[
    "tb-bottom-flow-meter",
    "tb-top-flow-meter",
    "tb-left-flow-meter",
    "tb-right-flow-meter",
    "tb-horizontal-inline-flow-meter",
    "tb-vertical-inline-flow-meter"
  ].map((e) => ({
    id: e,
    category: "flow-meter",
    hasValueText: !0,
    hasUnitText: !0,
    hasLevel: !1,
    hasFluid: !0,
    defaultUnit: "m³/hr"
  })),
  // 19 Traditional Tanks & Pools
  ...[
    ["tb-conical-tank", 980, 976, 30],
    ["tb-cylindrical-tank", 968, 964.4, 69.9],
    ["tb-elevated-tank", 1160, 1161, 267.6],
    ["tb-horizontal-tank", 585, 583.2, 18.7],
    ["tb-large-conical-tank", 1380, 1374, 22],
    ["tb-large-cylindrical-tank", 972, 970.8, 63.8],
    ["tb-large-stand-cylindrical-tank", 972, 970.8, 63.8],
    ["tb-large-stand-vertical-tank", 966, 964.7, 204.2],
    ["tb-large-vertical-tank", 966, 964.7, 204.2],
    ["tb-pool", 790, 784, 56],
    ["tb-small-cylindrical-tank", 568, 565.8, 47.8],
    ["tb-small-spherical-tank", 584, 582.3, 19.6],
    ["tb-spherical-tank", 984, 982.2, 22.8],
    ["tb-stand-cylindrical-tank", 968, 964.4, 69.9],
    ["tb-stand-horizontal-tank", 585, 583.2, 18.7],
    ["tb-stand-vertical-short-tank", 579, 577.9, 138.4],
    ["tb-stand-vertical-tank", 968, 965.7, 205.2],
    ["tb-vertical-short-tank", 579, 577.9, 138.4],
    ["tb-vertical-tank", 968, 965.7, 205.2]
  ].map(([e, o, t, i]) => ({
    id: e,
    category: "tank",
    hasValueText: !0,
    hasUnitText: !1,
    hasLevel: !0,
    hasFluid: !1,
    defaultUnit: "%",
    defaultMin: 0,
    defaultMax: 100,
    tank: { rectBottom: o, tick0: t, tick100: i }
  })),
  // 4 HP Tanks & Pools
  ...[
    ["tb-horizontal-tank-hp", 596, 596.5, 3.5],
    ["tb-pool-hp", 798, 796.5, 3.5],
    ["tb-short-vertical-tank-hp", 596, 596.5, 2.5],
    ["tb-vertical-tank-hp", 995, 996.5, 3.5]
  ].map(([e, o, t, i]) => ({
    id: e,
    category: "tank",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !0,
    hasFluid: !1,
    hasAlarmBadges: !0,
    defaultMin: 0,
    defaultMax: 100,
    tank: { rectBottom: o, tick0: t, tick100: i }
  })),
  // 4 HP Scales
  ...["tb-dynamic-horizontal-scale-hp", "tb-simple-horizontal-scale-hp"].map((e) => ({
    id: e,
    category: "scale",
    hasValueText: !0,
    hasUnitText: !0,
    hasLevel: !0,
    hasFluid: !1,
    hasTitleText: !0,
    defaultTitle: "Outdoor",
    defaultUnit: "°C",
    defaultMin: 0,
    defaultMax: 100,
    scale: { axis: "x", span: 652 }
  })),
  ...["tb-dynamic-vertical-scale-hp", "tb-simple-vertical-scale-hp"].map((e) => ({
    id: e,
    category: "scale",
    hasValueText: !0,
    hasUnitText: !0,
    hasLevel: !0,
    hasFluid: !1,
    hasTitleText: !0,
    defaultTitle: "Outdoor",
    defaultUnit: "°C",
    defaultMin: 0,
    defaultMax: 100,
    scale: { axis: "y", span: 652 }
  })),
  // 3 Heat Pumps
  {
    id: "tb-heat-pump-hp",
    category: "heat-pump",
    hasValueText: !0,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasAlarmBadges: !0,
    hpStyle: !0,
    hasPowerSwitch: !0,
    interactive: !0
  },
  ...["tb-left-heat-pump", "tb-right-heat-pump"].map((e) => ({
    id: e,
    category: "heat-pump",
    hasValueText: !0,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasPowerSwitch: !0,
    interactive: !0
  })),
  // 2 Analog Water Level Meters
  {
    id: "tb-left-analog-water-level-meter",
    category: "analog-meter",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !0,
    hasFluid: !1,
    hasTitleText: !0,
    defaultTitle: "Water",
    defaultMin: 0,
    defaultMax: 100,
    needle: { cx: 82, cy: 100, minAngle: -45, maxAngle: 225 }
  },
  {
    id: "tb-right-analog-water-level-meter",
    category: "analog-meter",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !0,
    hasFluid: !1,
    hasTitleText: !0,
    defaultTitle: "Water",
    defaultMin: 0,
    defaultMax: 100,
    needle: { cx: 117, cy: 100, minAngle: -45, maxAngle: 225 }
  },
  // 6 Straight Pipes & 9 Fitting Pipes
  ...[
    "tb-horizontal-pipe",
    "tb-long-horizontal-pipe",
    "tb-extra-long-horizontal-pipe",
    "tb-vertical-pipe",
    "tb-long-vertical-pipe",
    "tb-extra-long-vertical-pipe",
    "tb-bottom-right-elbow-pipe",
    "tb-left-bottom-elbow-pipe",
    "tb-left-top-elbow-pipe",
    "tb-top-right-elbow-pipe",
    "tb-bottom-tee-pipe",
    "tb-left-tee-pipe",
    "tb-right-tee-pipe",
    "tb-top-tee-pipe",
    "tb-cross-pipe"
  ].map((e) => ({
    id: e,
    category: "pipe",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !0
  })),
  // 2 Sand Filters
  {
    id: "tb-sand-filter",
    category: "sand-filter",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !1,
    interactive: !0,
    modes: He
  },
  {
    id: "tb-sand-filter-hp",
    category: "sand-filter",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !0,
    hasAlarmBadges: !0,
    interactive: !0,
    modes: He
  },
  // 1 Control Panel
  {
    id: "tb-control-panel-hp",
    category: "control-panel",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !0,
    hasTitleText: !0,
    defaultTitle: "Heat pump",
    hasStateSwitch: !0,
    stateLabels: ["开启 (On)", "关闭 (Off)"],
    interactive: !0
  },
  // 7 Valves
  {
    id: "tb-horizontal-ball-valve",
    category: "valve",
    valveVariant: "ball-h",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["打开", "关闭"],
    interactive: !0
  },
  {
    id: "tb-vertical-ball-valve",
    category: "valve",
    valveVariant: "ball-v",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["打开", "关闭"],
    interactive: !0
  },
  {
    id: "tb-horizontal-wheel-valve",
    category: "valve",
    valveVariant: "wheel-h",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["打开", "关闭"],
    interactive: !0
  },
  {
    id: "tb-vertical-wheel-valve",
    category: "valve",
    valveVariant: "wheel-v",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["打开", "关闭"],
    interactive: !0
  },
  {
    id: "tb-horizontal-valve-hp",
    category: "valve",
    valveVariant: "hp",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !0,
    hasAlarmBadges: !0,
    hasStateSwitch: !0,
    stateLabels: ["打开", "关闭"],
    interactive: !0
  },
  {
    id: "tb-vertical-valve-hp",
    category: "valve",
    valveVariant: "hp",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !0,
    hasAlarmBadges: !0,
    hasStateSwitch: !0,
    stateLabels: ["打开", "关闭"],
    interactive: !0
  },
  {
    id: "tb-waterstop",
    category: "valve",
    valveVariant: "waterstop",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["打开", "关闭"],
    interactive: !0
  },
  // 6 Pumps
  {
    id: "tb-centrifugal-pump",
    category: "pump",
    pumpVariant: "centrifugal",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["运行", "停止"],
    interactive: !0
  },
  {
    id: "tb-pump-hp",
    category: "pump",
    pumpVariant: "hp",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !0,
    hasAlarmBadges: !0,
    hasStateSwitch: !0,
    stateLabels: ["运行", "停止"],
    interactive: !0
  },
  ...["tb-left-motor-pump", "tb-right-motor-pump", "tb-small-left-motor-pump", "tb-small-right-motor-pump"].map((e) => ({
    id: e,
    category: "pump",
    pumpVariant: "motor",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["运行", "停止"],
    interactive: !0
  })),
  // 5 Filters
  {
    id: "tb-filter-hp",
    category: "filter",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !0,
    hasAlarmBadges: !0,
    hasStateSwitch: !0,
    stateLabels: ["运行", "停止"],
    interactive: !0
  },
  ...["tb-long-bottom-filter", "tb-long-top-filter", "tb-short-bottom-filter", "tb-short-top-filter"].map((e) => ({
    id: e,
    category: "filter",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hpStyle: !1,
    hasStateSwitch: !0,
    stateLabels: ["正常", "停用"],
    interactive: !0
  })),
  // 1 Sensor
  {
    id: "tb-leak-sensor",
    category: "sensor",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["泄漏告警", "正常"],
    interactive: !0
  },
  // 6 Drain Pipes
  ...[
    "tb-left-drain-pipe",
    "tb-right-drain-pipe",
    "tb-left-elbow-drain-pipe",
    "tb-right-elbow-drain-pipe",
    "tb-short-left-drain-pipe",
    "tb-short-right-drain-pipe"
  ].map((e) => ({
    id: e,
    category: "drain-pipe",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["通流", "关闭"],
    interactive: !0
  })),
  // 13 HP Connectors
  ...[
    "tb-horizontal-connector-hp",
    "tb-long-horizontal-connector-hp",
    "tb-vertical-connector-hp",
    "tb-long-vertical-connector-hp",
    "tb-bottom-right-elbow-connector-hp",
    "tb-left-bottom-elbow-connector-hp",
    "tb-left-top-elbow-connector-hp",
    "tb-top-right-elbow-connector-hp",
    "tb-bottom-tee-connector-hp",
    "tb-left-tee-connector-hp",
    "tb-right-tee-connector-hp",
    "tb-top-tee-connector-hp",
    "tb-cross-connector-hp"
  ].map((e) => ({
    id: e,
    category: "connector",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !1,
    hasFluid: !1,
    hasStateSwitch: !0,
    stateLabels: ["通流", "断开"],
    interactive: !0
  }))
], Wt = new Map(Ut.map((e) => [e.id, e]));
function Xe(e) {
  if (!e) return;
  const o = e.startsWith("svg-ext-open-") ? e.slice(13) : e;
  return Wt.get(o);
}
function V(e, o) {
  if (!e) return;
  const t = e.querySelector("tspan") ?? e;
  t.textContent = o;
}
function Ne(e, o) {
  if (e == null) return "—";
  let t = String(typeof e == "boolean" ? Number(e) : e);
  const i = Number(typeof e == "boolean" ? e : t), l = Number(o);
  return o != null && o !== "" && t.trim() && Number.isFinite(i) && Number.isInteger(l) && l >= 0 && l <= 20 && (t = i.toFixed(l)), t;
}
const Rt = /* @__PURE__ */ new Set([
  "1",
  "true",
  "on",
  "open",
  "opened",
  "run",
  "running",
  "start",
  "active",
  "enable",
  "enabled",
  "开",
  "开启",
  "打开",
  "运行",
  "alarm",
  "leak"
]), Qt = /* @__PURE__ */ new Set([
  "0",
  "false",
  "off",
  "close",
  "closed",
  "stop",
  "stopped",
  "inactive",
  "disable",
  "disabled",
  "关",
  "关闭",
  "停止",
  "normal",
  "ok"
]);
function z(e) {
  if (e == null || e === "") return null;
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e !== 0 : null;
  const o = String(e).trim().toLowerCase();
  if (!o) return null;
  if (Rt.has(o)) return !0;
  if (Qt.has(o)) return !1;
  const t = Number(o);
  return Number.isFinite(t) ? t !== 0 : null;
}
function ae(e) {
  if (e == null || e === "" || e === !1 || e === 0) return "none";
  if (e === !0 || e === 1) return "critical";
  const o = String(e).trim().toLowerCase();
  if (!o || o === "0" || o === "false" || o === "none" || o === "ok" || o === "normal") return "none";
  if (o === "2" || o === "warning" || o === "warn" || o === "minor" || o === "yellow" || o === "amber")
    return "warning";
  if (o === "1" || o === "true" || o === "critical" || o === "error" || o === "alarm" || o === "red")
    return "critical";
  const t = Number(o);
  return Number.isFinite(t) && t !== 0 ? "critical" : "none";
}
function it(e) {
  if (e == null || e === "") return null;
  const o = String(e).trim().toLowerCase();
  if (!o) return null;
  for (const t of He)
    if (t.value.toLowerCase() === o || t.aliases?.some((i) => i.toLowerCase() === o))
      return t.value;
  return null;
}
function Jt(e) {
  const o = Array.from(e.querySelectorAll("g")), t = o.find((p) => (p.getAttribute("fill") ?? "").trim().toLowerCase() === "#d12730") ?? null, i = o.find((p) => (p.getAttribute("fill") ?? "").trim().toLowerCase() === "#faa405") ?? null, l = t?.style.display ?? "", m = i?.style.display ?? "";
  function b(p) {
    const f = ae(p);
    t && (t.style.display = f === "critical" ? "" : "none"), i && (i.style.display = f === "warning" ? "" : "none");
  }
  function d() {
    t && (t.style.display = l), i && (i.style.display = m);
  }
  return { update: b, restoreDom: d };
}
function Ve(e, o, t) {
  const i = e?.style.transformBox ?? "", l = e?.style.transformOrigin ?? "";
  let m = null;
  function b(f, a = 1200) {
    if (!e) return;
    const s = Math.max(200, a || 1200);
    if (f) {
      e.style.transformBox = "view-box", e.style.transformOrigin = `${o}px ${t}px`;
      const c = String(s);
      if (m?.signature !== c) {
        m?.animation.cancel();
        const n = e.animate(
          [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
          { duration: s, iterations: 1 / 0 }
        );
        m = { signature: c, animation: n };
      }
    } else m && (m.animation.cancel(), m = null);
  }
  function d() {
    e && (e.style.transformBox = i, e.style.transformOrigin = l);
  }
  function p() {
    m?.animation.cancel(), m = null, d();
  }
  return { update: b, restoreDom: d, dispose: p };
}
const gt = 40;
function Xt(e, o) {
  if (!o) return null;
  const t = o.trim().match(/^url\(#([^)]+)\)$/);
  if (!t) return null;
  const i = e.querySelector("#" + CSS.escape(t[1]));
  if (!i || i.localName !== "pattern") return null;
  const l = i.querySelector("rect");
  if (!(l instanceof SVGElement)) return null;
  const m = Number(i.getAttribute("width")) || 172, d = (i.getAttribute("patternTransform") ?? "").match(/scale\(\s*([+-]?\d*\.?\d+)/i), p = d && Math.abs(Number(d[1])) || 1;
  return { patternWidth: m, patternScale: p, innerRect: l };
}
function Yt(e, o, t, i) {
  const m = e.ownerSVGElement?.getScreenCTM(), b = o instanceof SVGGraphicsElement ? o.getScreenCTM() : null;
  if (m && b)
    try {
      const d = m.inverse().multiply(b), p = Math.hypot(d.a * t, d.b * t) * i;
      if (Number.isFinite(p) && p > 0.5) return p;
    } catch {
    }
  return gt;
}
function $e(e, o, t) {
  return !Number.isFinite(e) || o === t ? 0 : Math.max(0, Math.min(1, (e - o) / (t - o)));
}
function je(e, o) {
  const t = e.min !== void 0 && Number.isFinite(e.min) ? e.min : o.defaultMin ?? 0, i = e.max !== void 0 && Number.isFinite(e.max) ? e.max : o.defaultMax ?? 100;
  return { min: t, max: i };
}
function eo(e) {
  const o = Array.from(e.querySelectorAll("rect, path")).filter(
    (a) => a instanceof SVGElement && !a.closest("defs")
  ), t = e.firstElementChild, i = (a) => {
    const s = a.parentElement;
    return s instanceof SVGElement && s !== e && s !== t && s.style.display === "none" && a.style.display !== "none" ? s : a;
  }, l = [], m = [];
  for (const a of o) {
    const s = (a.getAttribute("fill") ?? "").trim();
    if (s.toLowerCase() === "#1ec1f4") {
      const n = i(a);
      l.push({
        node: a,
        visTarget: n,
        origDisplay: n.style.display ?? "",
        origFill: a.style.getPropertyValue("fill") || s || "#1ec1f4",
        origFillStyle: a.style.getPropertyValue("fill") ?? ""
      });
      continue;
    }
    const c = Xt(e, s);
    if (c) {
      const n = i(a);
      m.push({
        host: a,
        visTarget: n,
        origDisplay: n.style.display ?? "",
        patternWidth: c.patternWidth,
        patternScale: c.patternScale,
        innerRect: c.innerRect
      });
    }
  }
  const b = /* @__PURE__ */ new Map();
  function d(a) {
    const s = Number(a.raw), c = a.flowMotion || "";
    let n = 0;
    c === "clockwise" ? n = 1 : c === "anticlockwise" ? n = -1 : c === "stop" || c === "hidecontent" ? n = 0 : a.raw !== void 0 && a.raw !== null && a.raw !== "" && Number.isFinite(s) && (n = s > 0 ? 1 : s < 0 ? -1 : 0);
    let r = !1;
    c === "hidecontent" ? r = !1 : c === "clockwise" || c === "anticlockwise" ? r = !0 : c === "stop" ? r = a.raw !== void 0 && a.raw !== null && a.raw !== "" && Number.isFinite(s) && s !== 0 : r = a.raw !== void 0 && a.raw !== null && a.raw !== "" && Number.isFinite(s) && Math.abs(s) > 0;
    for (const L of l)
      L.visTarget.style.display = r ? "" : "none", L.node.style.fill = a.color || L.origFill;
    for (const L of m)
      L.visTarget.style.display = r ? "" : "none";
    const y = Math.max(100, a.flowSpeed || 1200);
    for (const L of m)
      if (n !== 0 && r) {
        const h = Yt(e, L.host, L.patternWidth, L.patternScale), C = Math.max(100, Math.round(h / gt * y)), x = `${n}:${C}:${L.patternWidth}`, D = b.get(L.innerRect);
        if (D?.signature !== x) {
          D?.animation.cancel();
          const N = L.innerRect.animate(
            [{ transform: "translateX(0px)" }, { transform: `translateX(${n * L.patternWidth}px)` }],
            { duration: C, iterations: 1 / 0 }
          );
          b.set(L.innerRect, { signature: x, animation: N });
        }
      } else {
        const h = b.get(L.innerRect);
        h && (h.animation.cancel(), b.delete(L.innerRect));
      }
  }
  function p() {
    for (const a of l)
      a.visTarget.style.display = a.origDisplay, a.node.style.fill = a.origFillStyle;
    for (const a of m)
      a.visTarget.style.display = a.origDisplay;
  }
  function f() {
    for (const a of b.values()) a.animation.cancel();
    b.clear(), p();
  }
  return { updateFluid: d, restoreFluidDom: p, disposeFluid: f };
}
function to(e, o) {
  const t = Xe(o ?? e.getAttribute("type") ?? void 0);
  if (!t) return null;
  const i = t.hasAlarmBadges ? Jt(e) : null;
  if (t.category === "flow-meter" || t.category === "pipe") {
    const d = t.category === "flow-meter" ? Array.from(e.querySelectorAll("text")) : [], p = d[0] ?? null, f = d[1] ?? null, a = p?.textContent ?? "", s = f?.textContent ?? "", { updateFluid: c, restoreFluidDom: n, disposeFluid: r } = eo(e), y = () => {
      t.category === "flow-meter" && (p && V(p, a), f && V(f, s)), n();
    };
    return {
      meta: t,
      update(L) {
        t.category === "flow-meter" && (L.raw !== void 0 && L.raw !== null && L.raw !== "" ? V(p, Ne(L.raw, L.digits)) : p && V(p, a), f && V(f, L.unit != null && L.unit !== "" ? L.unit : s)), c(L);
      },
      restoreDom: y,
      dispose() {
        r(), y();
      }
    };
  }
  if (t.category === "tank") {
    const d = Array.from(e.querySelectorAll("rect")).filter(
      (y) => (y.getAttribute("transform") ?? "").replace(/\s+/g, "") === "scale(1,-1)"
    ), p = d.find((y) => !(y.getAttribute("fill") ?? "").startsWith("url(")) ?? null, f = p?.style.getPropertyValue("fill") || p?.getAttribute("fill") || "#1ec1f4", a = p?.style.getPropertyValue("fill") ?? "", s = d.map((y) => y.getAttribute("height") ?? ""), c = t.hasValueText ? e.querySelector("text") : null, n = c?.textContent ?? "", r = () => {
      p && (p.style.fill = a), d.forEach((y, L) => y.setAttribute("height", s[L])), c && V(c, n), i?.restoreDom();
    };
    return {
      meta: t,
      update(y) {
        if (i?.update(y.alarm), p && (p.style.fill = y.color || f), y.raw === void 0 || y.raw === null || y.raw === "") {
          d.forEach((w, T) => w.setAttribute("height", s[T])), c && V(c, n);
          return;
        }
        const L = Number(y.raw), { min: h, max: C } = je(y, t), x = $e(L, h, C), { rectBottom: D, tick0: N, tick100: Z } = t.tank, F = x <= 0 ? 0 : Math.max(0, Math.round((D - (N - x * (N - Z))) * 100) / 100);
        for (const w of d)
          w.setAttribute("height", String(F));
        if (c) {
          const w = Ne(y.raw, y.digits), T = y.unit != null && y.unit !== "" ? y.unit : h === 0 && C === 100 ? "%" : "";
          V(c, T ? `${w} ${T}` : w);
        }
      },
      restoreDom: r,
      dispose: r
    };
  }
  if (t.category === "scale") {
    const d = e.firstElementChild ?? e, p = Array.from(d.children).filter(
      (k) => k.localName === "g" && (k.getAttribute("transform") ?? "").startsWith("translate(") && !/display\s*:\s*none/i.test(k.getAttribute("style") ?? "")
    ), f = p.find((k) => k.querySelector("text")) ?? null, a = p.find((k) => !k.querySelector("text") && k.querySelector("path")) ?? null, s = f?.querySelector("text") ?? null, c = a?.querySelector("path") ?? null, n = c?.style.getPropertyValue("fill") || c?.getAttribute("fill") || "#666", r = c?.style.getPropertyValue("fill") ?? "", y = a?.getAttribute("transform") ?? "", L = f?.getAttribute("transform") ?? "", h = s?.textContent ?? "", C = Array.from(d.children).filter((k) => k.localName === "text"), x = C[0] ?? null, D = C[1] ?? null, N = x?.textContent ?? "", Z = D?.textContent ?? "", F = Array.from(d.children).find(
      (k) => k instanceof SVGElement && k.localName === "g" && k.querySelectorAll("text").length >= 2
    ) ?? null, w = F ? Array.from(F.querySelectorAll("text")) : [], T = F?.style.display ?? "", U = w[0]?.textContent ?? "", G = w[1]?.textContent ?? "", oe = () => {
      c && (c.style.fill = r), a && a.setAttribute("transform", y), f && f.setAttribute("transform", L), s && V(s, h), x && V(x, N), D && V(D, Z), F && (F.style.display = T), w[0] && V(w[0], U), w[1] && V(w[1], G);
    };
    return {
      meta: t,
      update(k) {
        c && (c.style.fill = k.color || n), x && V(x, k.title ? k.title : N), D && V(D, k.unit != null && k.unit !== "" ? k.unit : Z);
        const H = k.raw !== void 0 && k.raw !== null && k.raw !== "", Y = k.min !== void 0 || k.max !== void 0, { min: P, max: J } = je(k, t);
        if (F && (H || Y ? (F.style.display = "", t.scale.axis === "y" ? (w[0] && V(w[0], String(J)), w[1] && V(w[1], String(P))) : (w[0] && V(w[0], String(P)), w[1] && V(w[1], String(J)))) : (F.style.display = T, w[0] && V(w[0], U), w[1] && V(w[1], G))), !H) {
          a && a.setAttribute("transform", y), f && f.setAttribute("transform", L), s && V(s, h);
          return;
        }
        const W = Number(k.raw), X = $e(W, P, J), ee = Math.round(X * t.scale.span * 100) / 100, Q = t.scale.axis === "x" ? `translate(${ee})` : `translate(0,${-ee})`;
        a && a.setAttribute("transform", Q), f && f.setAttribute("transform", Q), V(s, Ne(k.raw, k.digits));
      },
      restoreDom: oe,
      dispose: oe
    };
  }
  if (t.category === "heat-pump") {
    const d = e.firstElementChild ?? e, p = e.querySelector("text"), f = p?.textContent ?? "", a = Number.parseFloat(f), s = Number.isFinite(a) ? a : 27;
    let c = null, n = null, r = null, y = null, L = "", h = null, C = "", x = null, D = "", N;
    if (t.hpStyle) {
      const w = Array.from(d.children).filter(
        (T) => T instanceof SVGElement && T.localName === "g" && !T.getAttribute("fill") && !/display\s*:\s*none/i.test(T.getAttribute("style") ?? "") && T.querySelectorAll("path").length === 3
      );
      c = w[0] ?? null, n = w[1] ?? null, y = Array.from(d.children).find(
        (T) => T instanceof SVGElement && T.localName === "g" && (T.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, L = y?.style.getPropertyValue("fill") ?? "", h = e.querySelector("g[clip-path]"), N = Ve(h, 542, 284);
    } else {
      const w = Array.from(d.children).filter(
        (T) => T instanceof SVGElement && T.localName === "g" && !!T.querySelector('path[fill="#647484" i]')
      );
      c = w[0] ?? null, n = w[1] ?? null, h = e.querySelector('g[fill="#1c943e" i]'), C = h?.style.getPropertyValue("fill") ?? "", x = e.querySelector('path[fill="#1c943e" i]'), D = x?.style.getPropertyValue("fill") ?? "", r = x?.parentElement instanceof SVGElement ? x.parentElement : null, N = Ve(h, 180, 180.2);
    }
    const Z = () => {
      p && V(p, f), y && (y.style.fill = L), h && (h.style.fill = C), x && (x.style.fill = D), i?.restoreDom(), N.restoreDom();
    }, F = [];
    return c && F.push({
      el: c,
      label: "升温 (+1)",
      actionName: "tb-step-up",
      channel: "value",
      resolveNext: (w) => {
        const T = Number(w);
        return (Number.isFinite(T) && w !== "" && w !== void 0 && w !== null ? T : s) + 1;
      }
    }), n && F.push({
      el: n,
      label: "降温 (-1)",
      actionName: "tb-step-down",
      channel: "value",
      resolveNext: (w) => {
        const T = Number(w);
        return (Number.isFinite(T) && w !== "" && w !== void 0 && w !== null ? T : s) - 1;
      }
    }), r && F.push({
      el: r,
      label: "切换电源开关",
      actionName: "tb-power",
      channel: "power",
      resolveNext: (w) => z(w) === !1 ? 1 : 0
    }), {
      meta: t,
      update(w) {
        if (i?.update(w.alarm), w.raw === void 0 || w.raw === null || w.raw === "")
          p && V(p, f);
        else {
          const U = Ne(w.raw, w.digits);
          V(p, w.unit != null && w.unit !== "" ? `${U} ${w.unit}` : U);
        }
        const T = z(w.power);
        if (t.hpStyle)
          y && (T === null && !w.rangeColor ? y.style.fill = L : y.style.fill = w.rangeColor || (T === !1 ? "#999999" : "#ffffff"));
        else {
          const U = ae(w.alarm);
          let G = null;
          U === "critical" ? G = w.alarmColor || "#d12730" : U === "warning" ? G = "#faa405" : w.rangeColor ? G = w.rangeColor : T === !1 ? G = "#9baabd" : T === !0 && (G = "#1c943e"), h && (h.style.fill = G ?? C), x && (x.style.fill = G ?? D);
        }
        N.update(T === !0 && w.flowMotion !== "stop", w.flowSpeed);
      },
      restoreDom: Z,
      dispose() {
        N.dispose(), Z();
      },
      getInteractiveTargets: () => F
    };
  }
  if (t.category === "analog-meter") {
    const d = e.querySelector("text"), p = d?.textContent ?? "", f = Array.from(e.querySelectorAll("g")).find(
      (h) => /display\s*:\s*none/i.test(h.getAttribute("style") ?? "")
    ) ?? null, a = f?.style.display ?? "", s = Array.from(e.querySelectorAll("g")).find(
      (h) => /^rotate\(/.test(h.getAttribute("transform") ?? "")
    ) ?? null, c = s?.querySelector("path") ?? null, n = c?.style.getPropertyValue("fill") || c?.getAttribute("fill") || "#f46005", r = c?.style.getPropertyValue("fill") ?? "", y = s?.getAttribute("transform") ?? "", L = () => {
      d && V(d, p), f && (f.style.display = a), c && (c.style.fill = r), s && s.setAttribute("transform", y);
    };
    return {
      meta: t,
      update(h) {
        d && V(d, h.title ? h.title : p);
        const C = ae(h.alarm);
        if (f && (f.style.display = C !== "none" ? "" : a), c) {
          const oe = C === "critical" ? h.alarmColor || "#d12730" : C === "warning" ? "#faa405" : null;
          c.style.fill = oe || h.color || n;
        }
        if (h.raw === void 0 || h.raw === null || h.raw === "") {
          s && s.setAttribute("transform", y);
          return;
        }
        if (!s) return;
        const x = Number(h.raw), { min: D, max: N } = je(h, t), Z = $e(x, D, N), { cx: F, cy: w, minAngle: T, maxAngle: U } = t.needle, G = Math.round((T + Z * (U - T)) * 100) / 100;
        s.setAttribute("transform", `rotate(${G},${F},${w})`);
      },
      restoreDom: L,
      dispose: L
    };
  }
  if (t.category === "sand-filter") {
    const d = new Set(He.map((n) => n.value.toLowerCase())), p = Array.from(e.querySelectorAll("g")).find((n) => {
      const r = Array.from(n.children).filter((y) => y.localName === "g");
      return r.length >= 6 && r.some((y) => d.has((y.querySelector("text")?.textContent ?? "").trim().toLowerCase()));
    }), f = p ? Array.from(p.children).filter((n) => n instanceof SVGElement && n.localName === "g").map((n) => {
      const r = n.querySelector("text"), y = (r?.textContent ?? "").trim(), L = it(y) ?? y, h = n.querySelector("rect, path"), C = n.querySelector("path[stroke]"), x = n.querySelector("circle");
      return {
        mode: L,
        btnEl: n,
        bgEl: h,
        borderEl: C,
        dotEl: x,
        textEl: r instanceof SVGElement ? r : null,
        origBgFill: h?.style.getPropertyValue("fill") ?? "",
        origBorderStroke: C?.style.getPropertyValue("stroke") ?? "",
        origBorderOp: C?.style.getPropertyValue("strokeOpacity") ?? "",
        origDotFill: x?.style.getPropertyValue("fill") ?? "",
        origDotOp: x?.style.getPropertyValue("fillOpacity") ?? "",
        origTextFill: r instanceof SVGElement ? r.style.getPropertyValue("fill") ?? "" : "",
        initiallyActive: (C?.getAttribute("stroke") ?? "").trim().toLowerCase() === "#198038"
      };
    }) : [], a = () => {
      for (const n of f)
        n.bgEl && (n.bgEl.style.fill = n.origBgFill), n.borderEl && (n.borderEl.style.stroke = n.origBorderStroke, n.borderEl.style.strokeOpacity = n.origBorderOp), n.dotEl && (n.dotEl.style.fill = n.origDotFill, n.dotEl.style.fillOpacity = n.origDotOp), n.textEl && (n.textEl.style.fill = n.origTextFill);
    }, s = () => {
      a(), i?.restoreDom();
    }, c = f.map((n) => ({
      el: n.btnEl,
      label: `切换模式 ${n.mode}`,
      actionName: "tb-mode",
      resolveNext: () => n.mode
    }));
    return {
      meta: t,
      update(n) {
        i?.update(n.alarm);
        const r = ae(n.alarm), y = it(n.raw);
        if (!y) {
          if (a(), !t.hpStyle && r !== "none") {
            const L = r === "critical" ? n.alarmColor || "#d12730" : "#faa405";
            for (const h of f)
              h.initiallyActive && (h.borderEl && (h.borderEl.style.stroke = L), h.dotEl && (h.dotEl.style.fill = L));
          }
          return;
        }
        if (t.hpStyle) {
          const L = n.rangeColor || "#999999";
          for (const h of f)
            h.bgEl && (h.bgEl.style.fill = h.mode === y ? L : "#ffffff");
        } else {
          const L = r === "critical" ? n.alarmColor || "#d12730" : r === "warning" ? "#faa405" : n.rangeColor || "#198038";
          for (const h of f) {
            const C = h.mode === y;
            h.borderEl && (h.borderEl.style.stroke = C ? L : "#000", h.borderEl.style.strokeOpacity = C ? "1" : ".12"), h.dotEl && (h.dotEl.style.fill = C ? L : "#000", h.dotEl.style.fillOpacity = C ? "1" : ".12"), h.textEl && (h.textEl.style.fill = C ? "#000000" : "#727272");
          }
        }
      },
      restoreDom: s,
      dispose: s,
      getInteractiveTargets: () => c
    };
  }
  if (t.category === "control-panel") {
    const d = e.firstElementChild ?? e, p = Array.from(d.children).find((x) => x.localName === "text") ?? null, f = p?.textContent ?? "", a = Array.from(d.children).filter((x) => x instanceof SVGElement && x.localName === "g"), s = a.find((x) => (x.querySelector("text")?.textContent ?? "").trim().toLowerCase() === "on") ?? null, c = a.find((x) => (x.querySelector("text")?.textContent ?? "").trim().toLowerCase() === "off") ?? null, n = s?.querySelector("rect") ?? null, r = c?.querySelector("rect") ?? null, y = n instanceof SVGElement ? n.style.getPropertyValue("fill") ?? "" : "", L = r instanceof SVGElement ? r.style.getPropertyValue("fill") ?? "" : "", h = () => {
      p && V(p, f), n instanceof SVGElement && (n.style.fill = y), r instanceof SVGElement && (r.style.fill = L);
    }, C = [];
    return s && C.push({ el: s, label: "开启 (On)", actionName: "tb-switch", resolveNext: () => 1 }), c && C.push({ el: c, label: "关闭 (Off)", actionName: "tb-switch", resolveNext: () => 0 }), {
      meta: t,
      update(x) {
        p && V(p, x.title ? x.title : f);
        const D = z(x.raw);
        if (D === null) {
          n instanceof SVGElement && (n.style.fill = y), r instanceof SVGElement && (r.style.fill = L);
          return;
        }
        const N = x.rangeColor || "#999999";
        n instanceof SVGElement && (n.style.fill = D ? N : "#dedede"), r instanceof SVGElement && (r.style.fill = D ? "#dedede" : N);
      },
      restoreDom: h,
      dispose: h,
      getInteractiveTargets: () => C
    };
  }
  if (t.category === "valve") {
    const d = e.firstElementChild ?? e, p = t.valveVariant;
    if (p === "hp") {
      const r = Array.from(d.children).find(
        (C) => C instanceof SVGElement && C.localName === "g" && (C.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, y = r ? Array.from(r.querySelectorAll("path")).filter(
        (C) => (C.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) : [], L = [
        ...r ? [{ node: r, origFill: r.style.getPropertyValue("fill") ?? "" }] : [],
        ...y.map((C) => ({ node: C, origFill: C.style.getPropertyValue("fill") ?? "" }))
      ], h = () => {
        for (const C of L) C.node.style.fill = C.origFill;
        i?.restoreDom();
      };
      return {
        meta: t,
        update(C) {
          i?.update(C.alarm);
          const x = z(C.raw);
          if (x === null && !C.rangeColor) {
            for (const N of L) N.node.style.fill = N.origFill;
            return;
          }
          const D = C.rangeColor || (x === !1 ? "#999999" : "#ffffff");
          for (const N of L) N.node.style.fill = D;
        },
        restoreDom: h,
        dispose: h,
        getInteractiveTargets: () => [{
          el: e,
          label: "切换阀门开关",
          actionName: "tb-switch",
          resolveNext: (C) => z(C) === !1 ? 1 : 0
        }]
      };
    }
    const f = Array.from(e.querySelectorAll("path, circle, rect")).filter(
      (r) => r instanceof SVGElement && !r.closest("defs") && (r.getAttribute("fill") ?? "").trim().toLowerCase() === "#1c943e"
    ).map((r) => ({ node: r, origFill: r.style.getPropertyValue("fill") ?? "" }));
    let a = null, s = null;
    p === "ball-h" || p === "ball-v" ? (a = Array.from(d.children).find(
      (r) => r instanceof SVGElement && r.localName === "g" && !r.getAttribute("filter") && Array.from(r.querySelectorAll("path")).some((y) => (y.getAttribute("fill") ?? "").trim().startsWith("url("))
    ) ?? null, s = [100, 100, 90]) : (p === "wheel-h" || p === "wheel-v") && (a = Array.from(d.children).find(
      (r) => r instanceof SVGElement && r.localName === "g" && !r.getAttribute("filter") && r.querySelectorAll("path").length >= 4
    ) ?? null, s = p === "wheel-h" ? [200, 100, 45] : [100, 200, 45]);
    const c = a?.getAttribute("transform") ?? "", n = () => {
      for (const r of f) r.node.style.fill = r.origFill;
      a && (c ? a.setAttribute("transform", c) : a.removeAttribute("transform"));
    };
    return {
      meta: t,
      update(r) {
        const y = ae(r.alarm), L = z(r.raw);
        let h = null;
        y === "critical" ? h = r.alarmColor || "#d12730" : y === "warning" ? h = "#faa405" : r.rangeColor ? h = r.rangeColor : L === !1 ? h = "#9baabd" : L === !0 && (h = "#1c943e");
        for (const C of f)
          C.node.style.fill = h ?? C.origFill;
        if (a && s)
          if (L === !1) {
            const [C, x, D] = s, N = `rotate(${D},${C},${x})`;
            a.setAttribute("transform", c ? `${c} ${N}` : N);
          } else c ? a.setAttribute("transform", c) : a.removeAttribute("transform");
      },
      restoreDom: n,
      dispose: n,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换阀门开关",
        actionName: "tb-switch",
        resolveNext: (r) => z(r) === !1 ? 1 : 0
      }]
    };
  }
  if (t.category === "pump") {
    const d = e.firstElementChild ?? e, p = t.pumpVariant;
    if (p === "hp") {
      const r = Array.from(d.children).find(
        (x) => x instanceof SVGElement && x.localName === "g" && (x.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, y = r?.style.getPropertyValue("fill") ?? "", L = e.querySelector("g[clip-path]"), h = Ve(L, 186.72, 187.12), C = () => {
        r && (r.style.fill = y), i?.restoreDom(), h.restoreDom();
      };
      return {
        meta: t,
        update(x) {
          i?.update(x.alarm);
          const D = z(x.raw);
          r && (D === null && !x.rangeColor ? r.style.fill = y : r.style.fill = x.rangeColor || (D === !1 ? "#999999" : "#ffffff")), h.update(D === !0 && x.flowMotion !== "stop", x.flowSpeed);
        },
        restoreDom: C,
        dispose() {
          h.dispose(), C();
        },
        getInteractiveTargets: () => [{
          el: e,
          label: "切换水泵启停",
          actionName: "tb-switch",
          resolveNext: (x) => z(x) === !1 ? 1 : 0
        }]
      };
    }
    const f = e.querySelector('path[fill="#1c943e" i]'), a = f?.style.getPropertyValue("fill") ?? "", s = p === "centrifugal" ? Array.from(d.children).find(
      (r) => r instanceof SVGElement && r.localName === "g" && r.querySelectorAll("rect").length >= 10
    ) ?? null : null, c = p === "centrifugal" ? Ve(s, 200, 186) : null, n = () => {
      f && (f.style.fill = a), c?.restoreDom();
    };
    return {
      meta: t,
      update(r) {
        const y = ae(r.alarm), L = z(r.raw);
        let h = null;
        y === "critical" ? h = r.alarmColor || "#d12730" : y === "warning" ? h = "#faa405" : r.rangeColor ? h = r.rangeColor : L === !1 ? h = "#9baabd" : L === !0 && (h = "#1c943e"), f && (f.style.fill = h ?? a), c?.update(L === !0 && r.flowMotion !== "stop", r.flowSpeed);
      },
      restoreDom: n,
      dispose() {
        c?.dispose(), n();
      },
      getInteractiveTargets: () => [{
        el: e,
        label: "切换水泵启停",
        actionName: "tb-switch",
        resolveNext: (r) => z(r) === !1 ? 1 : 0
      }]
    };
  }
  if (t.category === "filter") {
    const d = e.firstElementChild ?? e;
    if (t.hpStyle) {
      const a = Array.from(d.children).find(
        (n) => n instanceof SVGElement && n.localName === "path" && (n.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, s = a?.style.getPropertyValue("fill") ?? "", c = () => {
        a && (a.style.fill = s), i?.restoreDom();
      };
      return {
        meta: t,
        update(n) {
          i?.update(n.alarm);
          const r = z(n.raw);
          a && (r === null && !n.rangeColor ? a.style.fill = s : a.style.fill = n.rangeColor || (r === !1 ? "#999999" : "#ffffff"));
        },
        restoreDom: c,
        dispose: c,
        getInteractiveTargets: () => [{
          el: e,
          label: "切换过滤器状态",
          actionName: "tb-switch",
          resolveNext: (n) => z(n) === !1 ? 1 : 0
        }]
      };
    }
    const p = Array.from(e.querySelectorAll("path")).filter(
      (a) => !a.closest("defs") && (a.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
    ).map((a) => ({ node: a, origFill: a.style.getPropertyValue("fill") ?? "" })), f = () => {
      for (const a of p) a.node.style.fill = a.origFill;
    };
    return {
      meta: t,
      update(a) {
        const s = ae(a.alarm), c = z(a.raw);
        let n = null;
        s === "critical" ? n = a.alarmColor || "#d12730" : s === "warning" ? n = "#faa405" : a.rangeColor ? n = a.rangeColor : c === !1 ? n = "#9baabd" : c === !0 && (n = "#ffffff");
        for (const r of p) r.node.style.fill = n ?? r.origFill;
      },
      restoreDom: f,
      dispose: f,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换过滤器状态",
        actionName: "tb-switch",
        resolveNext: (a) => z(a) === !1 ? 1 : 0
      }]
    };
  }
  if (t.category === "drain-pipe") {
    const d = Array.from(e.querySelectorAll("path, rect")).filter(
      (s) => s instanceof SVGElement && !s.closest("defs") && (s.getAttribute("fill") ?? "").trim().toLowerCase() === "#518da0"
    ).map((s) => ({ node: s, origFill: s.style.getPropertyValue("fill") ?? "" })), p = Array.from(e.querySelectorAll("g")).find(
      (s) => /display\s*:\s*none/i.test(s.getAttribute("style") ?? "")
    ) ?? null, f = p?.style.display ?? "", a = () => {
      for (const s of d) s.node.style.fill = s.origFill;
      p && (p.style.display = f);
    };
    return {
      meta: t,
      update(s) {
        const c = ae(s.alarm), n = z(s.raw);
        p && (p.style.display = c !== "none" ? "" : n === null ? f : "none");
        let r = null;
        c === "critical" ? r = s.alarmColor || "#d12730" : c === "warning" ? r = "#faa405" : s.rangeColor ? r = s.rangeColor : n === !1 ? r = "#9baabd" : n === !0 && (r = "#518da0");
        for (const y of d) y.node.style.fill = r ?? y.origFill;
      },
      restoreDom: a,
      dispose: a,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换排水管状态",
        actionName: "tb-switch",
        resolveNext: (s) => z(s) === !1 ? 1 : 0
      }]
    };
  }
  if (t.category === "connector") {
    const d = Array.from(e.querySelectorAll("path")).filter((s) => !s.closest("defs")), p = d.filter((s) => (s.getAttribute("stroke") ?? "").trim().toLowerCase() === "#1a1a1a").map((s) => ({ node: s, origStroke: s.style.getPropertyValue("stroke") ?? "" })), f = d.filter((s) => (s.getAttribute("fill") ?? "").trim().toLowerCase() === "#1a1a1a").map((s) => ({ node: s, origFill: s.style.getPropertyValue("fill") ?? "" })), a = () => {
      for (const s of p) s.node.style.stroke = s.origStroke;
      for (const s of f) s.node.style.fill = s.origFill;
    };
    return {
      meta: t,
      update(s) {
        const c = ae(s.alarm), n = z(s.raw);
        let r = null;
        c === "critical" ? r = s.alarmColor || "#d12730" : c === "warning" ? r = "#faa405" : s.rangeColor ? r = s.rangeColor : n === !0 ? r = "#1ec1f4" : n === !1 && (r = "#9baabd");
        for (const y of p) y.node.style.stroke = r ?? y.origStroke;
        for (const y of f) y.node.style.fill = r ?? y.origFill;
      },
      restoreDom: a,
      dispose: a,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换连接管状态",
        actionName: "tb-switch",
        resolveNext: (s) => z(s) ? 0 : 1
      }]
    };
  }
  const l = e.querySelector('path[stroke="#1c943e" i]'), m = l?.style.getPropertyValue("stroke") ?? "", b = () => {
    l && (l.style.stroke = m);
  };
  return {
    meta: t,
    update(d) {
      const p = ae(d.alarm), f = z(d.raw);
      let a = null;
      p === "critical" || f === !0 ? a = d.alarmColor || "#d12730" : p === "warning" ? a = "#faa405" : d.rangeColor ? a = d.rangeColor : f === !1 && (a = "#1c943e"), l && (l.style.stroke = a ?? m);
    },
    restoreDom: b,
    dispose: b,
    getInteractiveTargets: () => [{
      el: e,
      label: "切换传感器状态",
      actionName: "tb-switch",
      resolveNext: (d) => z(d) ? 0 : 1
    }]
  };
}
const oo = {
  hide: "隐藏",
  show: "显示",
  blink: "闪烁",
  clockwise: "顺时针旋转",
  anticlockwise: "逆时针旋转",
  stop: "停止动画",
  downup: "往复运动",
  rotate: "按值旋转",
  move: "移动到位置",
  moveByTags: "按值移动",
  hidecontent: "隐藏流体"
}, io = {
  click: "单击",
  dblclick: "双击",
  mousedown: "按下",
  mouseup: "松开",
  mouseover: "移入",
  mouseout: "移出",
  enter: "回车",
  onLoad: "加载完成"
}, ro = {
  onpage: "切换画面",
  ondialog: "弹出画面",
  onwindow: "浮动画面",
  onclose: "关闭弹窗",
  onSetValue: "设置本地字段",
  onToggleValue: "切换本地字段",
  message: "弹出提示",
  emit: "通知业务页面"
};
function j(e = "") {
  const o = String(e).replace(/^shapes\.(action|event)-/, "").replace("pipe.action-hide-content", "hidecontent");
  return o === "studioSet" ? "onSetValue" : o === "studioToggle" ? "onToggleValue" : ["onSetValue", "onToggleValue", "onLoad", "moveByTags"].find((t) => t.toLowerCase() === o.toLowerCase()) ?? o;
}
function ft(e) {
  return !!e && !(j(e.type) === "onLoad" && j(e.action) === "onpage") && Object.hasOwn(io, j(e.type)) && Object.hasOwn(ro, j(e.action));
}
function no(e) {
  const o = e.property;
  return !pt(e.type) || Array.isArray(o?.actions) && o.actions.some((t) => !t || !Object.hasOwn(oo, j(t.type))) || Array.isArray(o?.events) && o.events.some((t) => !ft(t)) || !!o?.options?.imageAnimation;
}
function Be(e, o) {
  if (e == null || e === "") return;
  const t = e === "true" ? 1 : e === "false" ? 0 : e;
  return Number(o) ? Number(t) & Number(o) ? 1 : 0 : t;
}
const rt = (e, o) => Number.isFinite(e) && e >= Number(o?.min ?? -1 / 0) && e <= Number(o?.max ?? 1 / 0), Ue = (e, o, t) => !Number.isFinite(e) || o === t ? 0 : Math.max(0, Math.min(1, (e - o) / (t - o))), xe = (e, o) => Math.max(0, Math.min(6e4, Number(e) || o));
function ao(e, o) {
  const t = { ...Je, ...o }, i = (l) => String(Math.min(500, Math.max(1, Number(l) || 1)));
  for (const [l, m, b] of [["b", t.border, t.borderWidth], ["p", t.pipe, t.pipeWidth], ["c", t.content, t.contentWidth]]) {
    const d = e.querySelector('[id^="' + l + 'PIE_"]');
    d && (pe(m) && d.setAttribute("stroke", m), d.setAttribute("stroke-width", i(b)), l === "c" && d.setAttribute("stroke-dasharray", i(t.contentSpace) + " " + i(t.contentSpace)));
  }
}
function so(e, o, t, i) {
  const l = t === "pipe";
  l && i.options && ao(e, i.options);
  const m = e.querySelector('[id^="cPIE_"]'), b = e.querySelector('[id^="pm"]'), d = e.querySelector('[id^="A-GXP_"]') ?? e.firstElementChild;
  let p = e.querySelector('[id^="V-GXP_"]') ?? e.querySelector("text");
  t === "progress" && d && !p && (p = document.createElementNS("http://www.w3.org/2000/svg", "text"), p.setAttribute("x", String(Number(d.getAttribute("x")) + Number(d.getAttribute("width")) + 6)), p.setAttribute("fill", "#172a46"), p.setAttribute("stroke", "none"), e.append(p));
  const f = Array.isArray(i.ranges) ? i.ranges.filter((k) => k && (k.min != null || k.max != null)) : [], a = Array.isArray(i.actions) ? i.actions.filter(Boolean) : [], s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  function n(k, H, Y) {
    if (!(k instanceof SVGElement)) return;
    c.has(k) || c.set(k, /* @__PURE__ */ new Map());
    const P = c.get(k);
    P.has(H) || P.set(H, k.style.getPropertyValue(H)), k.style.setProperty(H, pe(Y) || P.get(H));
  }
  function r(k, H, Y, P = 1e3, J = !1) {
    const W = s.get(k), X = JSON.stringify([Y, P]);
    if (W?.signature === X || (W?.animation.cancel(), s.delete(k), !H || !Y)) return;
    const ee = J ? Y.map((de) => ({ ...de, easing: "steps(1, end)" })) : Y, Q = H.animate(ee, { duration: Math.max(100, P), iterations: 1 / 0 });
    s.set(k, { signature: X, animation: Q });
  }
  const y = Xe(e.getAttribute("type") ?? void 0), L = y ? to(e, y.id) : null, h = !!y?.hasFluid, C = (e.getAttribute("fill") ?? "").trim().toLowerCase(), x = (e.getAttribute("stroke") ?? "").trim(), D = t === "symbol" && !L && C === "none" && !!x, N = D ? Array.from(e.querySelectorAll("path, rect, circle, ellipse, polygon, polyline, text")).filter(
    (k) => (k.getAttribute("fill") ?? "").trim().toLowerCase() === x.toLowerCase()
  ) : [], Z = a.some((k) => ["move", "moveByTags"].includes(j(k.type))), F = Z ? e.getBoundingClientRect() : null, w = e.ownerSVGElement?.getScreenCTM(), T = F && w ? new DOMPoint(F.x, F.y).matrixTransform(w.inverse()) : new DOMPoint(), U = a.some((k) => h ? j(k.type) === "rotate" : ["rotate", "clockwise", "anticlockwise"].includes(j(k.type)));
  if (U && !l) {
    const k = e.getAttribute("transform");
    if (k) {
      const H = document.createElementNS("http://www.w3.org/2000/svg", "g");
      H.setAttribute("transform", k), e.before(H), H.append(e), e.removeAttribute("transform");
    }
    e.style.transformBox = "fill-box", e.style.transformOrigin = "center";
  }
  const G = a.some((k) => j(k.type) === "show") && !a.some((k) => j(k.type) === "hide");
  function oe(k, H, Y, P) {
    const J = Number(k), W = f.filter((v) => rt(J, v)).at(-1), X = !!Number(Be(H)), ee = !!(f.length || i.alarmField || i.alarmId), Q = ee ? pe(X ? i.alarmColor || "#dc2626" : W?.color) : void 0;
    if (!L && ee && o)
      if (D) {
        const v = pe(X ? i.alarmColor || "#dc2626" : W?.stroke || W?.color);
        n(o, "stroke", v);
        for (const M of N) n(M, "fill", v);
      } else
        n(o, l ? "stroke" : "fill", Q), n(l ? m : o, "stroke", W?.stroke);
    if (t === "progress" && d && o) {
      const v = f.length ? Math.min(...f.map((B) => Number(B.min ?? 0))) : 0, M = f.length ? Math.max(...f.map((B) => Number(B.max ?? 100))) : 100, q = Number(d.getAttribute("height")) || 128, A = q * Ue(J, v, M), S = Number(d.getAttribute("y")) + q - A;
      if (o.setAttribute("height", String(A)), o.setAttribute("y", String(S)), p) {
        const B = W?.text ?? f[0]?.text;
        p.textContent = Number.isFinite(J) ? String(J) + (B ? " " + B : "") : "—", p.localName === "text" && p.setAttribute("y", String(Math.max(S + 5, Number(d.getAttribute("y")) + 12)));
      }
    }
    let de = G, ie = "", re = 1200, ve = 0, Ae = 0, qe = 0, ge = 0, g;
    for (const v of a) {
      const M = j(v.type), q = Number(Be(Y(v), v.bitmask));
      if (!Number.isFinite(q) || M !== "moveByTags" && !rt(q, v.range)) continue;
      const A = v.options ?? {};
      if ((M === "hide" || M === "show") && (de = M === "hide"), M === "blink" && (g = A), ["clockwise", "anticlockwise", "stop", "downup", "hidecontent"].includes(M) && (ie = M, re = xe(A.duration, 1200)), M === "rotate") {
        const S = Number(A.minAngle ?? 0);
        qe = S + (Number(A.maxAngle ?? 90) - S) * Ue(q, Number(v.range?.min ?? 0), Number(v.range?.max ?? 100)), ge = xe(A.delay, 0);
      }
      if (M === "move" && (ve = Number(A.toX ?? 0) - T.x, Ae = Number(A.toY ?? 0) - T.y, ge = xe(A.duration, 100)), M === "moveByTags") {
        const S = Number(A.positionMin ?? 0), B = S + (Number(A.positionMax ?? 100) - S) * Ue(q, Number(A.valueMin ?? 0), Number(A.valueMax ?? 100));
        A.axis === "y" ? Ae = B - T.y : ve = B - T.x, ge = xe(A.duration, 100);
      }
    }
    if (L && L.update({
      raw: P && "raw" in P ? P.raw : k,
      power: P?.power,
      alarm: P && "alarm" in P ? P.alarm : H,
      alarmColor: pe(i.alarmColor),
      rangeColor: pe(W?.color),
      title: P?.title,
      min: P?.min,
      max: P?.max,
      unit: P?.unit ?? W?.text,
      digits: P?.digits,
      color: Q,
      stroke: pe(W?.stroke),
      flowMotion: ie,
      flowSpeed: re
    }), !a.length) return;
    e.classList.toggle("rule-hidden", de), m?.classList.toggle("rule-hidden", ie === "hidecontent"), (U || Z) && (e.style.transition = "translate " + ge + "ms linear, rotate " + ge + "ms linear"), Z && (e.style.translate = ve + "px " + Ae + "px"), U && !l && (e.style.rotate = qe + "deg");
    const u = ie === "clockwise" ? 1 : ie === "anticlockwise" ? -1 : 0;
    if (u && l) {
      const v = parseFloat(m?.getAttribute("stroke-dasharray") ?? "") || 20;
      r("motion", m, [{ strokeDashoffset: "0" }, { strokeDashoffset: String(-2 * v * u) }], re);
    } else u && !h ? r("motion", e, [{ rotate: "0deg" }, { rotate: u * 360 + "deg" }], re) : ie === "downup" ? r("motion", b ?? e, [{ translate: "0 0" }, { translate: "0 -25px" }, { translate: "0 0" }], re) : r("motion");
    for (const v of ["fill", "stroke"]) {
      const M = pe(String(g?.[v + "A"] ?? "")), q = pe(String(g?.[v + "B"] ?? "")), A = l ? "stroke" : v;
      r(
        v,
        l && v === "stroke" ? m : o,
        M || q ? [M ? { [A]: M } : {}, q ? { [A]: q } : {}, M ? { [A]: M } : {}] : void 0,
        xe(g?.interval, 500) * 2,
        !0
      );
    }
  }
  return {
    update: oe,
    dispose: () => {
      s.forEach((k) => k.animation.cancel()), L?.dispose();
    },
    interactiveTargets: () => L?.getInteractiveTargets?.() ?? []
  };
}
function Ze(e, o) {
  return e ? e.replace(
    /\{\{\s*(?:(?:env|auth)\.)?([a-zA-Z0-9_.-]+)\s*\}\}/g,
    (t, i) => Object.hasOwn(o, i) ? o[i] : ""
  ) : "";
}
function Oe(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Ye(e, o) {
  if (e == null || !o) return;
  const t = o.trim();
  if (!t) return;
  if (Oe(e) && Object.hasOwn(e, t)) return e[t];
  const i = [];
  let l = 0;
  for (; l < t.length; ) {
    if (t[l] === ".") {
      l++;
      continue;
    }
    if (t[l] === "[") {
      const p = t.indexOf("]", l + 1);
      if (p < 0) break;
      const f = t.slice(l + 1, p).trim(), a = f.indexOf("=");
      if (a > 0) {
        const s = f.slice(0, a).trim(), c = f.slice(a + 1).trim().replace(/^['"]|['"]$/g, "");
        i.push({ type: "filter", key: s, val: c });
      } else /^\d+$/.test(f) ? i.push({ type: "index", idx: Number(f) }) : f && i.push({ type: "prop", key: f.replace(/^['"]|['"]$/g, "") });
      l = p + 1;
      continue;
    }
    let b = l;
    for (; b < t.length && t[b] !== "." && t[b] !== "["; ) b++;
    const d = t.slice(l, b).trim();
    d && (/^\d+$/.test(d) ? i.push({ type: "index", idx: Number(d) }) : i.push({ type: "prop", key: d })), l = b;
  }
  let m = e;
  for (const b of i) {
    if (m == null) return;
    if (b.type === "prop") {
      if (typeof m != "object") return;
      m = m[b.key];
    } else if (b.type === "index") {
      if (!Array.isArray(m)) return;
      m = m[b.idx];
    } else {
      if (!Array.isArray(m)) return;
      m = m.find((d) => Oe(d) && String(d[b.key] ?? "") === b.val);
    }
  }
  return m;
}
const lo = ["id", "code", "deviceId", "key"];
function co(e, o = 4, t = 120) {
  const i = [], l = /* @__PURE__ */ new Set(), m = (d) => {
    !d || l.has(d) || i.length >= t || (l.add(d), i.push(d));
  };
  function b(d, p, f) {
    if (!(i.length >= t || d == null)) {
      if (typeof d != "object") {
        m(p);
        return;
      }
      if (Array.isArray(d)) {
        if (f >= o) return;
        const a = lo.find((c) => d.some((n) => Oe(n) && n[c] != null && typeof n[c] != "object")), s = a ? 8 : 4;
        for (let c = 0; c < Math.min(d.length, s); c++) {
          const n = d[c];
          if (n == null) continue;
          const r = a && Oe(n) && n[a] != null && typeof n[a] != "object" ? `${p}[${a}=${String(n[a])}]` : `${p}[${c}]`;
          typeof n == "object" ? b(n, r, f + 1) : m(r);
        }
        return;
      }
      if (f >= o) {
        p && m(p);
        return;
      }
      for (const [a, s] of Object.entries(d)) {
        if (i.length >= t) break;
        const c = p ? `${p}.${a}` : a;
        s != null && typeof s == "object" ? b(s, c, f + 1) : m(c);
      }
    }
  }
  return b(e, "", 0), i;
}
function Me(e, o) {
  if (e == null || e === "" || !o) return e;
  let t = e;
  if (o.valueMap) {
    const i = String(e);
    if (Object.hasOwn(o.valueMap, i))
      t = o.valueMap[i];
    else {
      const l = i.trim().toLowerCase(), m = Object.entries(o.valueMap).find(([b]) => b.trim().toLowerCase() === l);
      m && (t = m[1]);
    }
  }
  if (o.scale !== void 0 || o.offset !== void 0) {
    const i = typeof t == "boolean" ? String(Number(t)) : String(t).trim(), l = Number(i);
    if (i !== "" && Number.isFinite(l)) {
      const m = o.scale ?? 1, b = o.offset ?? 0;
      t = Math.round((l * m + b) * 1e9) / 1e9;
    }
  }
  return t;
}
function Io(e) {
  const o = {};
  for (const t of e.split(/\r?\n/)) {
    const i = t.trim();
    if (!i) continue;
    const l = i.includes("=") ? i.indexOf("=") : i.indexOf(":");
    if (l <= 0) continue;
    const m = i.slice(0, l).trim(), b = i.slice(l + 1).trim();
    m && (o[m] = b);
  }
  return Object.keys(o).length ? o : void 0;
}
function zo(e) {
  return e ? Object.entries(e).map(([o, t]) => `${o}=${t}`).join(`
`) : "";
}
async function ht(e, o, t) {
  const i = Ze(e.url ?? "", o).trim();
  if (!i) throw new Error("接口地址不能为空");
  const l = Math.max(500, e.timeout || 5e3), m = new AbortController(), b = () => m.abort();
  t?.addEventListener("abort", b, { once: !0 });
  const d = setTimeout(() => m.abort(), l);
  try {
    const p = {};
    for (const [n, r] of Object.entries(e.headers ?? {}))
      n.trim() && (p[n.trim()] = Ze(String(r ?? ""), o));
    const f = e.method === "POST" ? "POST" : "GET", a = { method: f, headers: p, signal: m.signal, cache: "no-store" };
    f === "POST" && e.body && (Object.keys(p).some((n) => n.toLowerCase() === "content-type") || (p["Content-Type"] = "application/json"), a.body = Ze(e.body, o));
    const s = await fetch(i, a);
    if (!s.ok) throw new Error(`HTTP ${s.status} ${s.statusText}`);
    const c = await s.json();
    return e.rootPath?.trim() ? Ye(c, e.rootPath.trim()) : c;
  } finally {
    clearTimeout(d), t?.removeEventListener("abort", b);
  }
}
function mt(e, o, t, i, l) {
  const m = Ze(e.url ?? "", o).trim();
  if (!/^wss?:\/\//i.test(m)) return l("请输入 ws:// 或 wss:// 地址");
  let b;
  try {
    b = new WebSocket(m);
  } catch {
    return l("无法创建 WebSocket，请检查地址和页面安全设置");
  }
  const d = setTimeout(() => f("等待首条消息超时"), Math.max(500, e.timeout || 5e3)), p = () => f();
  function f(a) {
    clearTimeout(d), t.removeEventListener("abort", p), b.onclose = b.onerror = b.onmessage = null, b.close(), a && l(a);
  }
  t.addEventListener("abort", p, { once: !0 }), b.onerror = () => f("WebSocket 连接失败"), b.onclose = (a) => f("连接已关闭 (" + a.code + ")"), b.onmessage = (a) => {
    let s;
    try {
      s = JSON.parse(a.data);
    } catch {
      return f("消息不是有效的 JSON 文本");
    }
    const c = e.rootPath?.trim(), n = c ? Ye(s, c) : s;
    if (n === void 0) return f("未找到数据根路径 " + c);
    clearTimeout(d), i(n);
  };
}
async function po(e, o) {
  const t = new AbortController();
  try {
    return await new Promise((i, l) => {
      mt(e, o, t.signal, i, (m) => l(new Error(m)));
    });
  } finally {
    t.abort();
  }
}
async function _o(e, o = {}) {
  const t = performance.now();
  try {
    const i = e.kind === "ws" ? await po(e, o) : await ht(e, o), l = co(i);
    return { ok: !0, payload: i, fields: l, durationMs: Math.round(performance.now() - t) };
  } catch (i) {
    return {
      ok: !1,
      fields: [],
      error: i instanceof Error ? i.message : "请求失败",
      durationMs: Math.round(performance.now() - t)
    };
  }
}
function uo(e, o, t, i, l) {
  const m = new AbortController(), b = /* @__PURE__ */ new Set();
  let d = !1;
  const p = e.filter((f) => f.kind !== "host" && o.has(f.id));
  for (const f of p) {
    if (f.kind === "ws") {
      let s = 1e3;
      const c = () => {
        d || (l(f.id, { state: "loading" }), mt(f, t(), m.signal, (n) => {
          s = 1e3, i(f.id, n), l(f.id, { state: "online", updatedAt: Date.now() });
        }, (n) => {
          if (d) return;
          l(f.id, { state: "error", error: n });
          const r = setTimeout(() => {
            b.delete(r), c();
          }, s);
          b.add(r), s = Math.min(3e4, s * 2);
        }));
      };
      c();
      continue;
    }
    const a = async () => {
      if (d) return;
      l(f.id, { state: "loading" });
      try {
        const n = await ht(f, t(), m.signal);
        if (d) return;
        i(f.id, n), l(f.id, { state: "online", updatedAt: Date.now() });
      } catch (n) {
        if (d) return;
        l(f.id, {
          state: "error",
          error: n instanceof Error ? n.message : "请求失败"
        });
      }
      if (d || f.interval === 0) return;
      const s = Math.max(500, f.interval || 3e3), c = setTimeout(() => {
        b.delete(c), a();
      }, s);
      b.add(c);
    };
    a();
  }
  return {
    dispose() {
      d = !0, m.abort();
      for (const f of b) clearTimeout(f);
      b.clear();
    }
  };
}
const go = new XMLSerializer(), fo = new DOMParser(), ho = /* @__PURE__ */ new Set([
  "display",
  "visibility",
  "opacity",
  "fill",
  "fill-opacity",
  "fill-rule",
  "clip-path",
  "clip-rule",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-miterlimit",
  "vector-effect",
  "paint-order",
  "color",
  "stop-color",
  "stop-opacity",
  "font-family",
  "font-size",
  "font-style",
  "font-weight",
  "text-anchor",
  "dominant-baseline",
  "letter-spacing",
  "white-space",
  "transform",
  "transform-origin",
  "mask",
  "filter",
  "marker-start",
  "marker-mid",
  "marker-end"
]);
nt.addHook("uponSanitizeAttribute", (e, o) => {
  if (o.attrName !== "style") return;
  const t = document.createElement("span").style;
  t.cssText = o.attrValue;
  const i = Array.from(t).filter((l) => {
    const m = t.getPropertyValue(l);
    return ho.has(l) && (!/url\(/i.test(m) || /^url\(["']?#[\w:.-]+["']?\)$/i.test(m));
  });
  o.attrValue = i.map((l) => l + ": " + t.getPropertyValue(l)).join("; "), o.keepAttr = i.length > 0;
});
function we(e) {
  const o = fo.parseFromString(e, "image/svg+xml").documentElement;
  if (o.namespaceURI !== at || o.localName !== "svg" || o.querySelector("parsererror"))
    throw new Error("画面没有可读取的 SVG 内容。");
  return o;
}
function mo(e) {
  return we(e), nt.sanitize(e, {
    USE_PROFILES: { svg: !0, svgFilters: !0 },
    ADD_TAGS: ["title"],
    ADD_ATTR: ["type", "xmlns:svg", "xmlns:xlink", "data-locked"],
    FORBID_TAGS: ["style", "a", "animate", "set", "foreignObject"],
    KEEP_CONTENT: !0
  });
}
function ke(e) {
  return new Map(Array.from(e.querySelectorAll("[id]"), (o) => [o.id, o]));
}
function We(e, o) {
  const t = o?.querySelector(":scope > title")?.textContent, i = Array.from(e.children).filter((l) => l.localName === "g");
  return i.find((l) => l.querySelector(":scope > title")?.textContent === t && t) ?? i.at(-1) ?? e;
}
function yt(e, o, t, i) {
  const l = t.importNode(e, !1);
  l.id && (o.set(l.id, l), i.add(l.id));
  for (const m of Array.from(e.childNodes))
    if (m.nodeType === Node.ELEMENT_NODE) {
      const b = m;
      if (b.id && o.has(b.id)) continue;
      l.append(yt(b, o, t, i));
    } else
      l.append(t.importNode(m, !0));
  return l;
}
function Go(e, o, t) {
  if (o === t) return e;
  const i = we(e), l = we(o), m = we(t);
  for (const c of ["width", "height"]) {
    const n = m.getAttribute(c);
    n && l.getAttribute(c) !== n && i.setAttribute(c, n);
  }
  if (i.hasAttribute("viewBox") && (l.getAttribute("width") !== m.getAttribute("width") || l.getAttribute("height") !== m.getAttribute("height"))) {
    const c = m.getAttribute("width"), n = m.getAttribute("height");
    c && n && i.setAttribute("viewBox", `0 0 ${c} ${n}`);
  }
  const b = ke(l), d = ke(m), p = ke(i), f = /* @__PURE__ */ new Set();
  for (const [c, n] of d) {
    if (b.has(c) || p.has(c)) continue;
    const r = n.parentElement;
    ((r?.id ? p.get(r.id) : void 0) ?? We(i, r)).append(yt(n, p, i.ownerDocument, f));
  }
  for (const [c, n] of d) {
    if (f.has(c)) continue;
    const r = p.get(c);
    if (!r) continue;
    const y = b.get(c);
    if (y) {
      for (const C of y.getAttributeNames())
        n.hasAttribute(C) || r.removeAttribute(C);
      for (const { name: C, value: x, namespaceURI: D } of n.attributes)
        y.getAttribute(C) !== x && r.setAttributeNS(D, C, x);
      r.localName === "text" && !y.children.length && !n.children.length && !r.children.length && y.textContent !== n.textContent && (r.textContent = n.textContent);
    }
    const L = n.parentElement, h = (L?.id ? p.get(L.id) : void 0) ?? We(i, L);
    r.parentElement && r.parentElement !== h && h.append(r);
  }
  for (const [c, n] of b) {
    if (d.has(c)) continue;
    const r = p.get(c);
    r && Re(n) && r.remove();
  }
  const a = (c, n) => {
    const r = Array.from(c.children).filter((h) => h.id && !h.hasAttribute("data-editor-bounds")).map((h) => h.id);
    if (r.length < 2) return;
    const y = new Map(Array.from(n.children).filter((h) => h.id).map((h) => [h.id, h])), L = Array.from(n.children).filter((h) => h.id && r.includes(h.id)).map((h) => h.id);
    if (!(L.length !== r.length || L.every((h, C) => h === r[C])))
      for (const h of r) {
        const C = y.get(h);
        C && n.append(C);
      }
  }, s = Array.from(m.children).filter((c) => c.localName === "g" && !c.hasAttribute("type"));
  for (const c of s)
    a(c, We(i, c));
  for (const c of m.querySelectorAll('g[type="svg-ext-group"]')) {
    const n = p.get(c.id);
    n && a(c, n);
  }
  return a(m, i), go.serializeToString(i);
}
function $o(e) {
  return new Set(ke(we(e)).keys());
}
function yo(e, o) {
  const t = we(mo(o.svgcontent ?? "")), i = (t.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number), l = i.length === 4 && i[2] > 0 ? i[2] : 0, m = i.length === 4 && i[3] > 0 ? i[3] : 0, b = Number(o.profile?.width) || Number.parseFloat(t.getAttribute("width") ?? "") || l, d = Number(o.profile?.height) || Number.parseFloat(t.getAttribute("height") ?? "") || m;
  b > 0 && d > 0 ? (t.hasAttribute("viewBox") || t.setAttribute("viewBox", [0, 0, b, d].join(" ")), e.style.setProperty("--canvas-w", String(b)), e.style.setProperty("--canvas-h", String(d))) : (e.style.removeProperty("--canvas-w"), e.style.removeProperty("--canvas-h")), b > 0 && t.setAttribute("width", String(b)), d > 0 && t.setAttribute("height", String(d));
  const p = e.ownerDocument.importNode(t, !0);
  return p.setAttribute("role", "img"), p.setAttribute("aria-label", o.name), e.replaceChildren(p), ke(p);
}
const vo = {
  key: 0,
  class: "directory-empty",
  role: "alert"
}, bo = ["aria-label"], Lo = { class: "scada-native-dialog-head" }, Mo = { class: "scada-native-dialog-body" }, wo = ["aria-label"], Ao = {
  key: 3,
  class: "monitor-foot"
}, Co = { key: 0 }, So = { key: 1 }, xo = ["data-state"], Bo = /* @__PURE__ */ Mt({
  __name: "DisplayCanvas",
  props: {
    view: {},
    project: {},
    present: { type: Boolean },
    nested: { type: Boolean },
    fill: { type: Boolean },
    transparentBg: { type: Boolean },
    interactive: { type: Boolean, default: !0 },
    hostData: {},
    sharedFields: {}
  },
  emits: ["navigate", "close", "field"],
  setup(e, { emit: o }) {
    function t(g) {
      return typeof g == "object" && g !== null && !Array.isArray(g);
    }
    function i() {
      const g = window.__SVG_STUDIO_ENV__;
      return t(g) ? Object.fromEntries(Object.entries(g).filter((u) => typeof u[1] == "string")) : {};
    }
    const l = e, m = o, b = te(() => l.view);
    function d(g) {
      if (typeof g != "string") return "";
      const u = g.trim();
      return u.startsWith("data:image/") || u.startsWith("https://") || u.startsWith("http://") || u.startsWith("/") ? u : "";
    }
    const p = te(() => {
      const g = b.value?.profile, u = d(g?.bgImage), v = g?.bgImageFit === "cover" ? "cover" : g?.bgImageFit === "stretch" ? "100% 100%" : "contain", M = g?.bkcolor;
      return {
        backgroundColor: l.transparentBg || !M || M === "transparent" ? "transparent" : M,
        ...u ? {
          backgroundImage: `url(${JSON.stringify(u)})`,
          backgroundSize: v,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        } : {}
      };
    }), f = Zt(), a = te(() => l.project ?? f.current.value), s = ue(/* @__PURE__ */ new Map()), c = ue(/* @__PURE__ */ new Map()), n = ue(/* @__PURE__ */ new Map()), r = ue(/* @__PURE__ */ new Map()), y = ue(i()), L = Te(null);
    function h(g, u) {
      L.value = { title: g, content: u };
    }
    De(
      () => l.hostData,
      (g) => {
        if (!g || !t(g)) return;
        const u = new Map(s.value);
        let v = !1;
        for (const [M, q] of Object.entries(g))
          q == null || ["boolean", "number", "string"].includes(typeof q) ? u.get(M) !== q && (u.set(M, q), v = !0) : t(q) && a.value?.dataSources?.some((A) => A.id === M) && x(M, q);
        v && (s.value = u);
      },
      { immediate: !0, deep: !0 }
    );
    function C(g) {
      const u = g + "::";
      if (!Array.from(n.value.keys()).some((M) => M.startsWith(u))) return;
      const v = new Map(n.value);
      for (const M of v.keys()) M.startsWith(u) && v.delete(M);
      n.value = v;
    }
    function x(g, u) {
      const v = new Map(c.value), M = v.get(g);
      t(M) && t(u) ? v.set(g, { ...M, ...u }) : v.set(g, u), c.value = v, C(g);
    }
    function D(g) {
      if (!(g instanceof CustomEvent) || !g.detail || typeof g.detail != "object") return;
      const u = g.detail;
      if (typeof u.source == "string" && "data" in u) {
        x(u.source, u.data);
        return;
      }
      const v = new Map(s.value);
      for (const [M, q] of Object.entries(u))
        q == null || ["boolean", "number", "string"].includes(typeof q) ? v.set(M, q) : t(q) && a.value?.dataSources?.some((A) => A.id === M) && x(M, q);
      s.value = v;
    }
    function N(g) {
      if (!(g instanceof CustomEvent) || !t(g.detail)) return;
      const u = g.detail.env;
      if (!t(u)) return;
      const v = { ...y.value };
      for (const [M, q] of Object.entries(u))
        q != null && ["string", "number", "boolean"].includes(typeof q) && (v[M] = String(q));
      y.value = v;
    }
    window.addEventListener("svg-data", D), window.addEventListener("svg-config", N), wt(() => {
      window.removeEventListener("svg-data", D), window.removeEventListener("svg-config", N);
    });
    const Z = ue(), F = Te(!1), w = te(() => l.sharedFields ?? s.value);
    function T(g, u) {
      l.sharedFields ? m("field", g, u) : s.value = new Map(s.value).set(g, u);
    }
    const U = Te(), G = Te(""), oe = ue(/* @__PURE__ */ new Map()), k = te(() => Pt(a.value)), H = te(() => new Map(k.value.map((g) => [g.id, g]))), Y = te(() => {
      const g = /* @__PURE__ */ new Map();
      for (const u of k.value)
        for (const v of u.legacy) g.has(v) || g.set(v, u.id);
      return g;
    }), P = te(() => Object.values(b.value?.items ?? {})), J = te(() => P.value.filter(no).length);
    function W(g) {
      for (let u = g; u; u = u.parentElement ?? void 0)
        if (u.getAttribute("visibility") === "hidden" || u.getAttribute("display") === "none" || u instanceof SVGElement && (u.style.visibility === "hidden" || u.style.display === "none")) return !1;
      return !!g;
    }
    function X(g, u) {
      return !g || H.value.has(g) ? g : Y.value.get((u ? u + "^~^" : "") + g) ?? Y.value.get(g) ?? g;
    }
    const ee = te(() => {
      const g = [];
      for (const [u, v] of oe.value) {
        const M = b.value.items?.[u], q = b.value.svgControls?.[u] ?? {};
        if (!(v instanceof SVGElement) || !Re(v) || !W(v)) continue;
        const A = ut(v);
        if (!M && !b.value.svgControls?.[u] && !Xe(v.getAttribute("type") ?? void 0) && !["value", "bar", "pump", "valve", "lamp", "progress", "semaphore"].includes(A)) continue;
        const S = M?.property ?? q.rules ?? {}, B = S.ranges?.[0], _ = Ot(v, A), O = Array.isArray(S.actions) ? S.actions.filter(Boolean) : [], I = Array.isArray(S.events) ? S.events.filter(ft) : [];
        g.push({
          id: u,
          el: v,
          kind: A,
          cfg: q,
          property: S,
          part: _,
          original: _?.getAttribute("fill"),
          events: I,
          effects: so(v, _, A, S),
          extra: O.map((K) => X(K.variableId, K.variableSrc)),
          alarm: X(S.alarmId, S.alarmSrc),
          value: X(S.variableId || q.tag, S.variableSrc),
          unit: X(B?.textId),
          digits: X(B?.fractionDigitsId)
        });
      }
      return g;
    });
    function Q(g) {
      return w.value.has(g) ? w.value.get(g) : H.value.get(g)?.initial;
    }
    function de(g, u, v, M) {
      if (g == null) return "—";
      const q = Array.isArray(u?.ranges) ? u.ranges[0] : void 0, A = (M ? Q(M) : void 0) ?? u?.fractionDigits ?? q?.fractionDigits, S = (v ? Q(v) : void 0) ?? u?.unit ?? ([1, "1", "output", "unit"].includes(q?.type ?? "") ? q?.text : "");
      let B = String(typeof g == "boolean" ? Number(g) : g);
      const _ = Number(typeof g == "boolean" ? g : B), O = Number(A);
      return A != null && A !== "" && B.trim() && Number.isFinite(_) && Number.isInteger(O) && O >= 0 && O <= 20 && (B = _.toFixed(O)), S != null && S !== "" ? B + " " + String(S) : B;
    }
    De(
      [U, b],
      ([g, u]) => {
        if (Z.value = void 0, oe.value = /* @__PURE__ */ new Map(), G.value = "", g && u && _e(u))
          try {
            oe.value = yo(g, u);
          } catch {
            g.replaceChildren(), G.value = "无法显示该画面的 SVG 内容。";
          }
      },
      { flush: "post" }
    );
    function ie(g, u, v, M, q) {
      if (g && u) {
        const A = `${g}::${u}`;
        if (n.value.has(A)) return n.value.get(A);
        let S;
        return c.value.has(g) ? S = Ye(c.value.get(g), u) : w.value.has(A) ? S = w.value.get(A) : w.value.has(`${g}.${u}`) && (S = w.value.get(`${g}.${u}`)), Me(S === void 0 ? v : S, M);
      }
      return u && w.value.has(u) ? Me(w.value.get(u), M) : q && w.value.has(q) ? w.value.get(q) : Me(v, M);
    }
    function re(g) {
      if (g.value) return Me(Q(g.value), g.cfg.transform);
      const { fixed: u, field: v, sourceId: M, transform: q } = g.cfg, A = u != null && u !== "" ? u : g.kind === "progress" ? 50 : g.kind === "semaphore" ? 1 : g.kind === "bar" ? 60 : ["lamp", "pump", "valve"].includes(g.kind) ? 1 : void 0;
      if (M && v)
        return ie(M, v, u != null && u !== "" ? u : void 0, q);
      if (v) {
        if (w.value.has(v)) return Me(w.value.get(v), q);
        if (u == null && g.kind !== "text") return;
      }
      const S = "__el__:" + g.id;
      return !g.value && !v && w.value.has(S) ? w.value.get(S) : u != null ? u === "" ? void 0 : Me(u, q) : A;
    }
    function ve(g) {
      const { powerSourceId: u, powerField: v, powerFixed: M, powerTransform: q } = g.cfg;
      return ie(
        u,
        v,
        M === "" ? void 0 : M,
        q,
        v ? void 0 : "__el_power__:" + g.id
      );
    }
    At(() => {
      for (const g of ee.value) {
        const { kind: u, cfg: v, part: M, original: q, el: A, property: S, unit: B, digits: _, value: O } = g, I = re(g), K = S.bitmask ? Be(I, S.bitmask) : I;
        if (u === "value" || u === "text" && (O || v.field && (w.value.has(v.field) || v.sourceId && c.value.has(v.sourceId)))) {
          const $ = A.localName === "text" ? A : A.querySelector("text");
          $ && ($.textContent = de(K, S, B, _));
        } else if (u === "bar" && M) {
          const $ = Number(A.firstElementChild?.getAttribute("width")) || 180, se = Math.max(0, Math.min(1, Number(K) / (v.max || 100)));
          M.setAttribute("width", String(Number.isFinite(se) ? $ * se : 0));
        } else if (M && ["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(u) && (K != null || O || u !== "text" && v.field)) {
          const $ = K === "true" ? 1 : K === "false" ? 0 : Number(K);
          !Number.isFinite($) || $ < (v.threshold ?? 1) ? M.setAttribute("fill", "#9baabd") : q ? M.setAttribute("fill", q) : M.removeAttribute("fill");
        }
        const fe = (B ? Q(B) : void 0) ?? S.unit ?? ([1, "1", "output", "unit"].includes(S.ranges?.[0]?.type ?? "") ? S.ranges?.[0]?.text : void 0), be = (_ ? Q(_) : void 0) ?? S.fractionDigits ?? S.ranges?.[0]?.fractionDigits, E = g.alarm ? Q(g.alarm) : S.alarmSourceId && S.alarmField ? ie(S.alarmSourceId, S.alarmField, void 0) : S.alarmField && w.value.has(S.alarmField) ? w.value.get(S.alarmField) : void 0, R = E !== void 0 && E !== "" ? E : v.alarmFixed;
        g.effects.update(
          Be(K),
          R,
          ($) => {
            const se = X($.variableId, $.variableSrc);
            return se ? Q(se) : $.field ? w.value.get($.field) : K;
          },
          {
            raw: K,
            power: ve(g),
            alarm: R,
            title: v.title,
            min: v.min,
            max: v.max,
            unit: fe != null && fe !== "" ? String(fe) : void 0,
            digits: be
          }
        );
      }
    });
    function Ae(g) {
      const { cfg: u, kind: v, id: M, el: q } = g;
      if (u.action === "navigate" && u.destination && a.value?.hmi.views.some((B) => B.id === u.destination && _e(B))) {
        m("navigate", u.destination);
        return;
      }
      if (u.action === "toggle" && u.target && u.target !== M) {
        const B = oe.value.get(u.target);
        if (B && Re(B) && W(B)) {
          B.classList.toggle("studio-hidden");
          return;
        }
      }
      const A = re(g) ?? (["text", "button"].includes(v) ? q.textContent?.trim() : null), S = u.action === "message" ? (u.message || "{value}").replaceAll("{value}", () => de(A)) : "未找到目标，请检查交互配置。";
      h(u.name || Pe[v], S);
    }
    function qe(g, u) {
      const { cfg: v, id: M, kind: q } = g, A = j(u.action), S = String(u.actparam ?? ""), B = u.actoptions, _ = re(g), O = (I) => h(v.name || Pe[q], I);
      if (["onpage", "ondialog", "onwindow"].includes(A)) {
        const I = a.value?.hmi.views.find((K) => _e(K) && (K.id === S || K.name === S));
        if (!I) return O("目标画面不存在。");
        A === "onpage" ? m("navigate", I.id) : l.nested || (F.value = A === "onwindow", Z.value = I);
      } else if (A === "onclose") m("close");
      else if (A === "message") O((S || "{value}").replaceAll("{value}", () => de(_)));
      else if (A === "emit")
        window.dispatchEvent(new CustomEvent("svg-action", {
          detail: {
            viewId: b.value.id,
            id: M,
            name: S,
            trigger: j(u.type),
            value: _
          }
        }));
      else if (A === "onSetValue" || A === "onToggleValue") {
        const I = B?.field || B?.variable?.variableId || B?.variableId || v.field || g.value;
        if (!I) return O("请为事件配置本地字段。");
        const K = w.value.get(I) ?? H.value.get(I)?.initial ?? (I === v.field ? _ : ee.value.find((R) => !R.value && R.cfg.field === I && R.cfg.fixed != null)?.cfg.fixed), fe = B?.variable?.bitmask, be = String(B?.function ?? "").replace("shapes.event-setvalue-", ""), E = A === "onToggleValue" ? fe ? Number(K) ^ fe : Number(Be(K)) ? 0 : 1 : be === "add" ? Number(K ?? 0) + Number(S) : be === "remove" ? Number(K ?? 0) - Number(S) : S;
        T(I, E);
      }
    }
    De(ee, (g, u, v) => {
      const M = new AbortController(), q = M.signal;
      for (const A of g) {
        const { el: S, cfg: B, kind: _, events: O } = A, I = ["message", "toggle", "navigate"].includes(B.action ?? ""), K = (E) => {
          E === "click" && I && Ae(A);
          for (const R of O) j(R.type) === E && qe(A, R);
        };
        K("onLoad");
        const fe = A.effects.interactiveTargets(), be = I || O.some((E) => j(E.type) === "click" && ["onSetValue", "onToggleValue"].includes(j(E.action)));
        for (const E of fe) {
          if (E.el === S && be) continue;
          E.el.classList.add("tb-sub-action"), E.el.setAttribute("role", "button"), E.el.setAttribute("tabindex", "0"), E.el.setAttribute("aria-label", E.label);
          const R = ($) => {
            if (E.el !== S && $.stopPropagation(), E.channel === "power") {
              const Ce = E.resolveNext(ve(A));
              if (B.powerSourceId && B.powerField)
                n.value = new Map(n.value).set(`${B.powerSourceId}::${B.powerField}`, Ce);
              else {
                const vt = B.powerField || "__el_power__:" + A.id;
                T(vt, Ce);
              }
              window.dispatchEvent(new CustomEvent("svg-action", {
                detail: {
                  viewId: b.value.id,
                  id: A.id,
                  name: E.actionName ?? "tb-power",
                  trigger: "click",
                  sourceId: B.powerSourceId || void 0,
                  field: B.powerField || void 0,
                  value: Ce
                }
              }));
              return;
            }
            const se = E.resolveNext(re(A));
            if (!A.value && B.sourceId && B.field)
              n.value = new Map(n.value).set(`${B.sourceId}::${B.field}`, se);
            else {
              const Ce = A.value || B.field || "__el__:" + A.id;
              T(Ce, se);
            }
            window.dispatchEvent(new CustomEvent("svg-action", {
              detail: {
                viewId: b.value.id,
                id: A.id,
                name: E.actionName ?? "tb-switch",
                trigger: "click",
                sourceId: A.value ? void 0 : B.sourceId || void 0,
                field: A.value || B.field || void 0,
                value: se
              }
            }));
          };
          E.el.addEventListener("click", R, { signal: q }), E.el.addEventListener("keydown", ($) => {
            $ instanceof KeyboardEvent && ["Enter", " "].includes($.key) && ($.preventDefault(), R($));
          }, { signal: q });
        }
        if (!(!I && !O.some((E) => j(E.type) !== "onLoad"))) {
          S.setAttribute("role", "button"), S.setAttribute("tabindex", "0"), S.setAttribute("aria-label", B.name || S.textContent?.trim() || Pe[_]), S.classList.add("studio-action");
          for (const E of ["click", "dblclick", "mousedown", "mouseup", "mouseover", "mouseout"]) {
            const R = E === "mouseover" ? "mouseenter" : E === "mouseout" ? "mouseleave" : E;
            S.addEventListener(R, () => K(E), { signal: q });
          }
          S.addEventListener("keydown", (E) => {
            E instanceof KeyboardEvent && ["Enter", " "].includes(E.key) && (E.preventDefault(), K(E.key === "Enter" && O.some((R) => j(R.type) === "enter") ? "enter" : "click"));
          }, { signal: q });
        }
      }
      v(() => {
        M.abort();
        for (const A of g) A.effects.dispose();
      });
    });
    const ge = te(() => {
      const g = /* @__PURE__ */ new Set();
      for (const v of ee.value)
        v.cfg.sourceId && g.add(v.cfg.sourceId), v.cfg.powerSourceId && g.add(v.cfg.powerSourceId), v.property.alarmSourceId && g.add(v.property.alarmSourceId);
      return (a.value?.dataSources ?? []).filter((v) => v.kind !== "host" && g.has(v.id));
    });
    return De([ee, () => a.value?.dataSources], ([g, u], v, M) => {
      const q = /* @__PURE__ */ new Set();
      for (const B of g)
        B.cfg.sourceId && q.add(B.cfg.sourceId), B.cfg.powerSourceId && q.add(B.cfg.powerSourceId), B.property.alarmSourceId && q.add(B.property.alarmSourceId);
      const A = u ?? [];
      if (!q.size || !A.some((B) => B.kind !== "host" && q.has(B.id))) {
        r.value = /* @__PURE__ */ new Map();
        return;
      }
      const S = uo(
        A,
        q,
        () => y.value,
        (B, _) => {
          const O = new Map(c.value);
          O.set(B, _), c.value = O, C(B);
        },
        (B, _) => {
          r.value = new Map(r.value).set(B, _);
        }
      );
      M(() => S.dispose());
    }), (g, u) => {
      const v = Ct("DisplayCanvas", !0);
      return le(), ce("section", {
        class: Ie(["display-canvas", { present: e.present, "is-fill": e.fill }])
      }, [
        G.value ? (le(), ce("div", vo, ye(G.value), 1)) : Le("", !0),
        ne("div", {
          ref_key: "stage",
          ref: U,
          class: Ie(["rendered-svg", { "is-noninteractive": e.interactive === !1 }]),
          style: St(p.value)
        }, null, 6),
        Z.value ? (le(), ce("div", {
          key: 1,
          class: "scada-native-backdrop",
          onClick: u[3] || (u[3] = et((M) => Z.value = void 0, ["self"]))
        }, [
          ne("div", {
            class: Ie(["scada-native-dialog", { "is-floating": F.value }]),
            role: "dialog",
            "aria-modal": "true",
            "aria-label": Z.value.name
          }, [
            ne("header", Lo, [
              ne("strong", null, ye(Z.value.name), 1),
              ne("button", {
                type: "button",
                class: "scada-native-close",
                "aria-label": "关闭",
                onClick: u[0] || (u[0] = (M) => Z.value = void 0)
              }, "×")
            ]),
            ne("div", Mo, [
              xt(v, {
                view: Z.value,
                project: a.value,
                nested: "",
                interactive: e.interactive,
                "shared-fields": w.value,
                onField: T,
                onClose: u[1] || (u[1] = (M) => Z.value = void 0),
                onNavigate: u[2] || (u[2] = (M) => {
                  Z.value = void 0, m("navigate", M);
                })
              }, null, 8, ["view", "project", "interactive", "shared-fields"])
            ])
          ], 10, bo)
        ])) : Le("", !0),
        L.value ? (le(), ce("div", {
          key: 2,
          class: "scada-native-backdrop",
          onClick: u[5] || (u[5] = et((M) => L.value = null, ["self"]))
        }, [
          ne("div", {
            class: "scada-native-alert",
            role: "alertdialog",
            "aria-modal": "true",
            "aria-label": L.value.title
          }, [
            ne("strong", null, ye(L.value.title), 1),
            ne("p", null, ye(L.value.content), 1),
            ne("button", {
              type: "button",
              class: "scada-native-alert-btn",
              onClick: u[4] || (u[4] = (M) => L.value = null)
            }, "关闭")
          ], 8, wo)
        ])) : Le("", !0),
        !e.fill && !e.present && (tt(f).imported.value || J.value || ge.value.length) ? (le(), ce("footer", Ao, [
          tt(f).imported.value ? (le(), ce("span", Co, "本地预览")) : Le("", !0),
          J.value ? (le(), ce("span", So, "已保留 " + ye(J.value) + " 个旧控件或交互的配置，暂不运行。", 1)) : Le("", !0),
          (le(!0), ce(Bt, null, kt(ge.value, (M) => (le(), ce("span", {
            key: M.id,
            class: "source-status",
            "data-state": r.value.get(M.id)?.state || "idle"
          }, ye(M.name || M.id) + "：" + ye(r.value.get(M.id)?.state === "online" ? "正常" : r.value.get(M.id)?.state === "error" ? "异常 (" + r.value.get(M.id)?.error + ")" : "连接中"), 9, xo))), 128))
        ])) : Le("", !0)
      ], 2);
    };
  }
}), jo = /* @__PURE__ */ Tt(Bo, [["__scopeId", "data-v-c4f2ee7b"]]);
export {
  $t as A,
  Gt as B,
  _t as C,
  jo as D,
  Fo as E,
  Pe as F,
  Io as G,
  zo as H,
  Eo as I,
  No as J,
  st as K,
  mo as L,
  $o as M,
  Ho as N,
  Go as O,
  _o as P,
  ot as Q,
  Kt as R,
  at as S,
  Vo as T,
  Dt as V,
  oo as a,
  ro as b,
  Me as c,
  Re as d,
  io as e,
  he as f,
  ut as g,
  to as h,
  _e as i,
  Ot as j,
  j as k,
  Ko as l,
  Be as m,
  jt as n,
  Oo as o,
  Zo as p,
  Po as q,
  ao as r,
  ft as s,
  Xe as t,
  Zt as u,
  pe as v,
  Pt as w,
  no as x,
  pt as y,
  Je as z
};
