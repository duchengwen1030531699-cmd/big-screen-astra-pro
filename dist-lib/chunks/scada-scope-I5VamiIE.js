import { shallowRef as ve, computed as oe, provide as lt, inject as ct, defineComponent as pt, watch as Ee, ref as Se, nextTick as ut, watchEffect as dt, resolveComponent as gt, openBlock as le, createElementBlock as ce, normalizeClass as Ve, toDisplayString as ge, createCommentVNode as fe, createElementVNode as re, withModifiers as $e, createVNode as ht, unref as me, Fragment as ft, renderList as mt } from "vue";
import { E as yt, F as vt } from "./context-BTsW59Bx.js";
import { g as bt, e as Lt, h as ye, b as Mt } from "./ScreenPlayer-DRfxYDa_.js";
import Qe from "dompurify";
const Xe = "http://www.w3.org/2000/svg", wt = "svg-ext-value";
function At(e) {
  let t;
  try {
    t = JSON.parse(e.replace(/^\uFEFF/, ""));
  } catch {
    throw new Error("项目文件需要包含有效的 JSON。");
  }
  if (!Ne(t) || !Ne(t.hmi) || !Array.isArray(t.hmi.views))
    throw new Error("项目文件缺少 FUXA 画面列表。");
  const o = /* @__PURE__ */ new Set();
  for (const r of t.hmi.views) {
    if (!Ne(r) || typeof r.id != "string" || !r.id || o.has(r.id) || typeof r.name != "string")
      throw new Error("项目包含无效或重复的画面标识。");
    o.add(r.id);
  }
  return t;
}
function Ne(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Ke(e) {
  return e.type === "svg" || !e.type && typeof e.svgcontent == "string";
}
function ue(e) {
  const t = crypto.getRandomValues(new Uint8Array(16)), o = Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  return e + o;
}
function Je(e, t = 1920, o = 1080) {
  return {
    id: ue("v_"),
    name: e,
    type: "svg",
    items: {},
    variables: {},
    property: { events: [] },
    svgcontent: `<svg xmlns="${Xe}" width="${t}" height="${o}"><g><title>Layer 1</title></g></svg>`
  };
}
function Ue(e = 1920, t = 1080) {
  const o = Je("主组态画面", e, t);
  return {
    name: "工业组态项目",
    hmi: {
      views: [o],
      layout: { start: o.id }
    }
  };
}
function Ct(e, t) {
  const o = [...e.hmi.views], r = o.findIndex((c) => c.id === t.id);
  return r < 0 ? o.push(t) : o[r] = t, { ...e, hmi: { ...e.hmi, views: o } };
}
function St(e) {
  const t = e?.server, o = t?.id ?? "0", r = Object.entries(e?.devices ?? {}).filter(([c, f]) => !!f && typeof f == "object" && (!t || (f.id ?? c) !== o));
  return t && r.unshift([o, t]), r;
}
function xt(e) {
  const t = /* @__PURE__ */ new Map(), o = St(e);
  for (const [r, c] of o)
    if (!(!c || typeof c != "object"))
      for (const [f, L] of Object.entries(c.tags ?? {})) {
        if (!L || typeof L != "object") continue;
        const u = L.id || f, l = c.name || r, m = L.name || f;
        let a = L.init;
        c.type === "internal" && (L.type === "boolean" ? a = ["1", "true"].includes(String(a).trim().toLowerCase()) ? "1" : "0" : a == null || a === "" ? a = L.type === "number" ? "0" : "" : a = String(a)), t.set(u, {
          id: u,
          name: m,
          device: l,
          local: c.type === "internal",
          initial: a,
          legacy: [m, f, L.address].filter(Boolean).map((s) => l + "^~^" + s)
        });
      }
  return [...t.values()];
}
function Lo(e) {
  return e instanceof Error ? e.message : "操作失败，请重试。";
}
const Mo = !1;
function Le(e) {
  return JSON.parse(JSON.stringify(e));
}
function Bt(e) {
  const t = e && e.hmi && Array.isArray(e.hmi.views) && e.hmi.views.length ? Le(e) : Ue(), o = ve(t), r = ve(null), c = oe(() => r.value ?? o.value);
  function f(n) {
    n && n.hmi && Array.isArray(n.hmi.views) && n.hmi.views.length ? o.value = Le(n) : o.value?.hmi?.views?.length ? o.value = Le(o.value) : o.value = Ue(), r.value = null;
  }
  function L(n) {
    r.value = At(n);
  }
  async function u(n) {
    const i = c.value;
    if (i.hmi.views.some((g) => g.id !== n.id && g.name === n.name))
      throw new Error("已有同名画面，请更换名称。");
    const y = Ct(i, Le(n));
    if (r.value) {
      r.value = y;
      return;
    }
    o.value = y;
  }
  function l(n) {
    const i = c.value, y = i.hmi.views.filter((w) => w.id !== n), g = y.length ? y : [Je("主组态画面")], d = i.hmi.layout?.start === n ? g[0].id : i.hmi.layout?.start, b = {
      ...i,
      hmi: {
        ...i.hmi,
        views: g,
        layout: { ...i.hmi.layout, start: d }
      }
    };
    if (r.value) {
      r.value = b;
      return;
    }
    o.value = b;
  }
  async function m() {
    r.value && (o.value = r.value, r.value = null);
  }
  function a() {
    r.value = null;
  }
  function s() {
    const n = URL.createObjectURL(
      new Blob([JSON.stringify(c.value, null, 2)], { type: "application/json" })
    ), i = document.createElement("a");
    i.download = (c.value.name || "scada-project").replace(/[\\/:*?"<>|]/g, "_") + ".fuxap", i.href = n, i.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  function p() {
    return Le(c.value);
  }
  return {
    current: c,
    imported: r,
    load: f,
    importFile: L,
    saveView: u,
    deleteView: l,
    applyImport: m,
    discardImport: a,
    exportFile: s,
    getSnapshot: p
  };
}
const Ye = /* @__PURE__ */ Symbol("aw-scada-store");
function wo(e) {
  return lt(Ye, e), e;
}
let Pe = null;
function qt() {
  const e = ct(Ye, null);
  return e || (Pe || (Pe = Bt()), Pe);
}
const et = {
  lamp: "指示灯",
  bar: "进度条",
  button: "按钮",
  pump: "水泵",
  valve: "阀门"
}, Te = {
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
  ...et
}, ke = "svg-ext-studio-", de = { pipe: "svg-ext-pipe", progress: "svg-ext-gauge_progress", semaphore: "svg-ext-gauge_semaphore", value: wt };
function tt(e) {
  return /^svg-ext-((shapes|ape|proceng|open)(-|$)|motor$|valve$)/.test(e ?? "") ? "symbol" : Object.entries(de).find(([, t]) => t === e)?.[0];
}
function ot(e) {
  const t = e.getAttribute("type") ?? "";
  if (t === "svg-ext-group") return "group";
  const o = tt(t);
  return o || (t.startsWith(ke) && Object.hasOwn(et, t.slice(ke.length)) ? t.slice(ke.length) : e.localName);
}
function ze(e) {
  const t = ot(e);
  return t === "symbol" || Object.hasOwn(Te, t);
}
function pe(e) {
  return e && /^#[0-9a-f]{6}$/i.test(e) ? e : void 0;
}
function Tt(e) {
  return ["pump", "valve", "lamp"].includes(e) ? "#16a37c" : ["button", "bar"].includes(e) ? "#2459ca" : ["text", "value"].includes(e) ? "#172a46" : "#dce8ff";
}
function kt(e) {
  const t = Tt(e), o = { stroke: "#254465", "stroke-width": 2, "stroke-linejoin": "round" }, r = [];
  function c(f, L, u) {
    r.push({ element: f, attr: L, text: u });
  }
  return e === "lamp" ? (c("circle", { cx: 18, cy: 18, r: 17, fill: "#eef3f8", ...o }), c("circle", { cx: 18, cy: 18, r: 12, fill: t })) : e === "bar" ? (c("rect", { width: 180, height: 20, rx: 4, fill: "#dde5ee" }), c("rect", { width: 108, height: 20, rx: 4, fill: t })) : e === "button" ? (c("rect", { width: 120, height: 40, rx: 6, fill: t }), c("text", { x: 60, y: 26, "text-anchor": "middle", "font-size": 16, fill: "#ffffff" }, "查看详情")) : e === "pump" ? (c("path", { d: "M10 64 L22 44 H42 L54 64 Z", fill: "#c7d5e5", ...o }), c("path", { d: "M31 5 H70 V19 H56 A27 27 0 1 1 31 5 Z", fill: t, ...o }), c("path", { d: "M22 18 L46 32 L22 46 Z", fill: "#ffffff" })) : (c("path", { d: "M0 14 L64 46 V14 L0 46 Z", fill: t, ...o }), c("path", { d: "M32 30 V2 M17 2 H47", fill: "none", ...o }), c("circle", { cx: 32, cy: 30, r: 5, fill: "#ffffff", ...o })), { type: ke + e, parts: r };
}
function Dt(e, t) {
  return t === "progress" ? e.querySelector('[id^="B-GXP_"]') ?? e.children[1] : t === "semaphore" ? e.querySelector("ellipse, circle") ?? e : t === "pipe" ? e.querySelector('[id^="pPIE_"]') ?? e.children[1] : t === "value" ? e.querySelector("text") : t === "lamp" || t === "bar" || t === "pump" ? e.children[1] : t === "button" || t === "valve" ? e.firstElementChild : e;
}
const Et = /* @__PURE__ */ JSON.parse('[{"name":"shapes-rectangle","ico":"shape-rectangle.svg","content":[{"id":"","type":"rect","attr":{"width":"40","height":"40"}}],"group":"基础图形","title":"矩形"},{"name":"shapes-circle","ico":"shape-circle.svg","content":[{"id":"","type":"ellipse","attr":{"cx":"20","cy":"20","rx":"20.5","ry":"20.5"}}],"group":"基础图形","title":"圆形"},{"name":"shapes-diamond","ico":"shape-diamond.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 0 L 40 20 L 20 40 L 0 20 Z"}}],"group":"基础图形","title":"菱形"},{"name":"shapes-triangle","ico":"shape-triangle.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 30 20 L 0 40 Z"}}],"group":"基础图形","title":"三角形"},{"name":"shapes-halfcircle","ico":"shape-halfcircle.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 C 0 11.05 8.95 20 20 20 C 31.05 20 40 11.05 40 0 Z"}}],"group":"基础图形","title":"半圆"},{"name":"shapes-delay","ico":"shape-delay.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 30 0 Q 40 0 40 10 Q 40 20 30 20 L 0 20 Z"}}],"group":"基础图形","title":"延迟"},{"name":"shapes-looplimit","ico":"shape-looplimit.svg","content":[{"id":"","type":"path","attr":{"d":"M 12 0 L 28 0 L 40 9.6 L 40 32 L 0 32 L 0 9.6 Z"}}],"group":"基础图形","title":"循环限制"},{"name":"shapes-prepara","ico":"shape-prepara.svg","content":[{"id":"","type":"path","attr":{"d":"M 10 0 L 30 0 L 40 13.34 L 30 26.67 L 10 26.67 L 0 13.34 Z"}}],"group":"基础图形","title":"准备"},{"name":"shapes-trape","ico":"shape-trape.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 L 8 0 L 32 0 L 40 20 Z"}}],"group":"基础图形","title":"梯形"},{"name":"shapes-offpage","ico":"shape-offpage.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 40 0 L 40 15 L 20 30 L 0 15 Z"}}],"group":"基础图形","title":"跨页连接"},{"name":"shapes-parallelogram","ico":"shape-parallelogram.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 60 L 24 0 L 120 0 L 96 60 Z"}}],"group":"基础图形","title":"平行四边形"},{"name":"shapes-maninput","ico":"shape-maninput.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 80 L 0 30 L 80 0 L 80 80 Z"}}],"group":"基础图形","title":"手动输入"},{"name":"shapes-pentagon","ico":"shape-pentagon.svg","content":[{"id":"","type":"path","attr":{"d":"M 17.16 80 L 0 29.33 L 45 0 L 90 29.33 L 72.84 80 Z"}}],"group":"基础图形","title":"五边形"},{"name":"shapes-octagon","ico":"shape-octagon.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 70 0 L 100 30 L 100 70 L 70 100 L 30 100 L 0 70 L 0 30 Z"}}],"group":"基础图形","title":"八边形"},{"name":"shapes-ticket","ico":"shape-ticket.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 29 0 L 29 0 L 40 10 L 29 20 L 29 20 L 0 20 L 0 10 Z"}}],"group":"基础图形","title":"票据"},{"name":"shapes-display","ico":"shape-display.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 L 22.5 0 L 70 0 Q 90 0 90 20 Q 90 40 70 40 L 22.5 40 Z"}}],"group":"基础图形","title":"显示器"},{"name":"shapes-or2","ico":"shape-or2.svg","content":[{"id":"","type":"path","attr":{"d":"M 80,40 A 40,40 0 0 1 40,80 40,40 0 0 1 0,40 40,40 0 0 1 40,0 40,40 0 0 1 80,40 M 0,40 H 80 M 40,0 V 80 Z"}}],"group":"基础图形","title":"或门Ⅱ"},{"name":"shapes-vor","ico":"shape-vor.svg","content":[{"id":"","type":"path","attr":{"d":"M 80,40 A 40,40 0 0 1 40,80 40,40 0 0 1 0,40 40,40 0 0 1 40,0 40,40 0 0 1 80,40 M 0,40 H 80 Z"}}],"group":"基础图形","title":"逻辑或"},{"name":"shapes-tape","ico":"shape-tape.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 Q 30 56 60 20 Q 90 -16 120 20 L 120 80 Q 90 44 60 80 Q 30 116 0 80 L 0 20 Z"}}],"group":"基础图形","title":"纸带"},{"name":"shapes-docu","ico":"shape-docu.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 120 0 L 120 59 Q 90 21.2 60 59 Q 30 96.8 0 59 L 0 21 Z"}}],"group":"基础图形","title":"文档"},{"name":"shapes-cloud","ico":"shape-cloud.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 17.5 C 4 17.5 0 35 12.8 38.5 C 0 46.2 14.4 63 24.8 56 C 32 70 56 70 64 56 C 80 56 80 42 70 35 C 80 21 64 7 50 14 C 40 3.5 24 3.5 20 17.5 Z"}}],"group":"基础图形","title":"云形"},{"name":"shapes-or","ico":"shape-or.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 Q 60 0 60 40 Q 60 80 0 80 Q 30 40 0 0 Z"}}],"group":"基础图形","title":"或门"},{"name":"shapes-switch","ico":"shape-switch.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 Q 40 40 80 0 Q 40 40 80 80 Q 40 40 0 80 Q 40 40 0 0 Z"}}],"group":"基础图形","title":"开关"},{"name":"shapes-star4","ico":"shape-star4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 40 L 32 32 L 40 0 L 48 32 L 80 40 L 48 48 L 40 80 L 32 48 Z"}}],"group":"基础图形","title":"四角星"},{"name":"shapes-poval","ico":"shape-poval.svg","content":[{"id":"","type":"path","attr":{"d":"M 25 0 C 0 22.78 0 57.22 25 80 C 49.99 57.22 49.99 22.78 25 0 Z"}}],"group":"基础图形","title":"椭圆"},{"name":"shapes-drop","ico":"shape-drop.svg","content":[{"id":"","type":"path","attr":{"d":"M 25 0 L 47.27 43.64 C 49.06 47.16 50 51.05 50 55 C 50 61.63 47.37 67.99 42.68 72.68 C 37.99 77.37 31.63 80 25 80 C 18.37 80 12.01 77.37 7.32 72.68 C 2.63 67.99 0 61.63 0 55 C 0 51.05 0.94 47.16 2.73 43.64 Z"}}],"group":"基础图形","title":"水滴"},{"name":"shapes-heart","ico":"shape-heart.svg","content":[{"id":"","type":"path","attr":{"d":"M 40 80 C 42.96 76.66 59.91 57.56 70.51 45.62 C 80 34.93 79.79 19.35 71.17 9.68 C 62.54 0 48.58 0.04 40 9.76 C 31.41 0.04 17.46 0 8.83 9.67 C 0.2 19.34 0 34.93 9.49 45.62 C 20.08 57.56 37.03 76.66 40 80 Z"}}],"group":"基础图形","title":"心形"},{"name":"shapes-nosymbol","ico":"shape-nosymbol.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 40 C 0 17.91 17.91 0 40 0 C 62.09 0 80 17.91 80 40 C 80 62.09 62.09 80 40 80 C 17.91 80 0 62.09 0 40 Z M 63.16 55.76 C 70.77 44.64 69.38 29.68 59.85 20.15 C 50.32 10.62 35.36 9.23 24.24 16.84 Z M 16.92 24.24 C 9.34 35.35 10.72 50.27 20.22 59.79 C 29.71 69.32 44.63 70.75 55.76 63.2 Z"}}],"group":"基础图形","title":"禁止"},{"name":"shapes-cylinder","ico":"shape-cylinder.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 16 C 0 -5.33 60 -5.33 60 16 L 60 64 C 60 85.33 0 85.33 0 64 Z"}},{"id":"","type":"path","attr":{"d":"M 0 16 C 0 32 60 32 60 16"}}],"group":"基础图形","title":"圆柱"},{"name":"shapes-cone","ico":"shape-cone.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 90.81 C 0 85.73 22.39 81.61 50 81.61 C 77.61 81.61 100 85.73 100 90.81 M 50 0 L 100 90.81 C 100 95.88 77.61 100 50 100 C 22.39 100 0 95.88 0 90.81 Z"}}],"group":"基础图形","title":"圆锥"},{"name":"shapes-cross","ico":"shape-cross.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 32 L 32 32 L 32 0 L 48 0 L 48 32 L 80 32 L 80 48 L 48 48 L 48 80 L 32 80 L 32 48 L 0 48 Z"}}],"group":"基础图形","title":"十字"},{"name":"shapes-corner","ico":"shape-corner.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 80 20 L 20 20 L 20 80 L 0 80 Z"}}],"group":"基础图形","title":"直角"},{"name":"shapes-tee","ico":"shape-tee.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 80 20 L 50 20 L 50 80 L 30 80 L 30 20 L 0 20 Z"}}],"group":"基础图形","title":"三通"},{"name":"shapes-arrow","ico":"shape-arrow.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 8.04 L 31 8.04 L 31 0 L 40 12 L 31 24 L 31 15.96 L 0 15.96 L 0 12 Z"}}],"group":"基础图形","title":"箭头"},{"name":"shapes-doublearrow","ico":"shape-doublearrow.svg","content":[{"id":"","type":"path","attr":{"d":"M 10 9 L 30 9 L 30 0 L 40 12 L 30 24 L 30 15 L 10 15 L 10 24 L 0 12 L 10 0 Z"}}],"group":"基础图形","title":"双向箭头"},{"name":"shapes-rectindi","ico":"shape-rectindi.svg","content":[{"id":"","type":"path","attr":{"d":"M 11.3,39.7 V 23 M 0,0 H 23 V 23 H 0 Z"}}],"group":"基础图形","title":"方形指示"},{"name":"shapes-circleindi","ico":"shape-circleindi.svg","content":[{"id":"","type":"path","attr":{"d":"M 12,40 V 24 M 24,12 A 12,12 0 0 1 12,24 12,12 0 0 1 0,12 12,12 0 0 1 12,0 12,12 0 0 1 24,12 Z"}}],"group":"基础图形","title":"圆形指示"},{"name":"shapes-radiuskorner","ico":"shape-radiuskorner.svg","content":[{"id":"","type":"path","attr":{"d":"M 24 4 A 20 20 0 0 1 44 24"}}],"group":"基础图形","title":"圆角"},{"name":"shapes-shape-circlehalf.svg","ico":"shape-circlehalf.svg","content":[{"id":"","type":"path","attr":{"d":"M 24 4 A 20 20 0 0 1 24 44"}}],"group":"基础图形","title":"半圆盘"},{"name":"proceng-centrifugal","ico":"centrifugal.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 20 40 M 0 20 L 20 0 L 40 20"}}],"group":"泵与电机","title":"离心泵"},{"name":"proceng-diaph","ico":"diaph.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 40 20 C 35.06 25.95 27.73 29.39 20 29.39 C 12.27 29.39 4.94 25.95 0 20 Z"}}],"group":"泵与电机","title":"隔膜泵"},{"name":"proceng-pumphidra","ico":"pumphidra.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 20 0 L 40 20"}}],"group":"泵与电机","title":"液压泵"},{"name":"proceng-pumpjet","ico":"pumpjet.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 20 0 L 40 20 M 8.8 11.2 C 14.87 18.58 14.87 29.22 8.8 36.6 M 31.2 11.2 C 25.13 18.58 25.13 29.22 31.2 36.6"}}],"group":"泵与电机","title":"喷射泵"},{"name":"proceng-pumpgear","ico":"pumpgear.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 20 0 L 40 20"}},{"id":"","type":"path","attr":{"d":"m 20,20 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}},{"id":"","type":"path","attr":{"d":"m 32,20 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}}],"group":"泵与电机","title":"齿轮泵"},{"name":"proceng-motor","ico":"motor-simb.svg","content":[{"id":"c","type":"ellipse","attr":{"cx":"20","cy":"20","rx":"20.5","ry":"20.5"}},{"id":"s","type":"path","attr":{"d":"M 20,1 40,20.25 20,39.5 Z","fill":"#000000"}}],"group":"泵与电机","title":"电机"},{"name":"proceng-pumpturbi","ico":"pumpturbi.svg","content":[{"id":"","type":"path","attr":{"d":"M -0.38 17.23 L 6.67 17.23 L 6.67 11.75 L 69.33 0 L 69.33 17.23 L 76.38 17.23 L 76.38 29.77 L 69.33 29.77 L 69.33 47 L 6.67 35.25 L 6.67 29.77 L -0.38 29.77 Z M 6.67 17.23 L 6.67 29.77 M 69.33 17.23 L 69.33 29.77"}}],"group":"泵与电机","title":"涡轮泵"},{"name":"proceng-pumpcentri1","ico":"pumpcentri1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.43 18.66 C 2.16 7.93 11.02 0.07 21.43 0 L 50 0 L 50 14.93 L 41.75 14.93 C 44.47 22.91 42.65 31.81 37.04 37.93 C 31.43 44.05 22.99 46.34 15.24 43.84 C 7.49 41.34 1.76 34.48 0.43 26.12"}}],"group":"泵与电机","title":"离心泵Ⅰ"},{"name":"proceng-pumpvacuum","ico":"pumpvacuum.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 20.49 L 13.68 20.49 L 13.68 13.35 L 24.68 13.35 C 28.3 5.24 36.47 0 45.5 0 C 54.53 0 62.7 5.24 66.32 13.35 L 77.32 13.35 L 77.32 20.49 L 90.5 20.49 L 90.5 24.06 L 77.32 24.06 L 77.32 31.2 L 66.32 31.2 C 62.7 39.31 54.53 44.55 45.5 44.55 C 36.47 44.55 28.3 39.31 24.68 31.2 L 13.68 31.2 L 13.68 24.06 L 0.5 24.06 Z"}},{"id":"","type":"path","attr":{"d":"M 13.68 20.49 L 13.68 24.06 M 77.32 20.49 L 77.32 24.06 M 24.68 31.2 C 22.15 25.51 22.15 19.04 24.68 13.35 M 66.32 13.35 C 68.85 19.04 68.85 25.51 66.32 31.2"}}],"group":"泵与电机","title":"真空泵"},{"name":"proceng-pumpcentri2","ico":"pumpcentri2.svg","content":[{"id":"","type":"path","attr":{"d":"M 49.57 17.86 C 47.84 7.6 38.98 0.06 28.57 0 L 0 0 L 0 14.29 L 8.25 14.29 C 5.53 21.93 7.35 30.45 12.96 36.31 C 18.57 42.17 27.01 44.35 34.76 41.96 C 42.51 39.57 48.24 33 49.57 25"}}],"group":"泵与电机","title":"离心泵Ⅱ"},{"name":"proceng-pumpscreew","ico":"pumpscreew.svg","content":[{"id":"","type":"path","attr":{"d":"M 86.46 0 C 82.18 3.8 79.73 9.26 79.73 15 C 79.73 20.74 82.18 26.2 86.46 30 L 116.27 30 C 120.55 26.2 123 20.74 123 15 C 123 9.26 120.55 3.8 116.27 0 Z M 74.53 15 L 79.5 15 M 14.91 25 L 14.91 35 M 59.63 25 L 59.63 35"}},{"id":"","type":"path","attr":{"d":"M 0,5 H 74.529999 V 25 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 4.47 15 C 5.42 11.35 7.57 9 9.94 9 C 12.31 9 14.46 11.35 15.4 15 C 16.35 18.65 18.5 21 20.87 21 C 23.24 21 25.39 18.65 26.34 15 C 27.28 11.35 29.43 9 31.8 9 C 34.17 9 36.32 11.35 37.27 15 C 38.21 18.65 40.36 21 42.73 21 C 45.1 21 47.25 18.65 48.2 15 C 49.15 11.35 51.29 9 53.66 9 C 56.04 9 58.18 11.35 59.13 15 C 60.08 18.65 62.22 21 64.6 21 C 66.97 21 69.11 18.65 70.06 15 M 86.46 0 L 86.46 30 M 116.27 0 L 116.27 30"}}],"group":"泵与电机","title":"螺杆泵"},{"name":"proceng-pumpblower","ico":"pumpblower.svg","content":[{"id":"","type":"path","attr":{"d":"M 15.71 37.5 L 7.41 46.53 L 48.9 46.53 L 40.61 37.5"}},{"id":"","type":"path","attr":{"d":"M 0.5 0 L 28.16 0 C 37.18 0.07 45.13 5.98 47.81 14.63 C 50.5 23.28 47.31 32.68 39.93 37.89 C 32.54 43.09 22.65 42.91 15.47 37.43 C 8.28 31.95 5.44 22.43 8.45 13.89 L 0.5 13.72 Z"}},{"id":"","type":"path","attr":{"d":"M 35.074673,20.83 A 6.9146729,6.9447761 0 0 1 28.16,27.774776 6.9146729,6.9447761 0 0 1 21.245327,20.83 6.9146729,6.9447761 0 0 1 28.16,13.885224 6.9146729,6.9447761 0 0 1 35.074673,20.83"}}],"group":"泵与电机","title":"鼓风机"},{"name":"proceng-pumpgear2","ico":"pumpgear2.svg","content":[{"id":"","type":"path","attr":{"d":"M 13.16 71.93 L 6.58 79.82 L 43.42 79.82 L 36.75 71.93"}},{"id":"","type":"path","attr":{"d":"M 42.54 8.77 L 42.54 65.79 C 42.54 70.63 34.69 74.56 25 74.56 C 15.31 74.56 7.46 70.63 7.46 65.79 L 7.46 8.77 C 7.46 3.93 15.31 0 25 0 C 34.69 0 42.54 3.93 42.54 8.77 Z"}},{"id":"","type":"path","attr":{"d":"M 39.035088,52.630001 A 14.035088,14.034286 0 0 1 25,66.664287 14.035088,14.034286 0 0 1 10.964912,52.630001 14.035088,14.034286 0 0 1 25,38.595716 14.035088,14.034286 0 0 1 39.035088,52.630001"}},{"id":"","type":"path","attr":{"d":"M 39.035088,20.17 A 14.035088,14.034286 0 0 1 25,34.204286 14.035088,14.034286 0 0 1 10.964912,20.17 14.035088,14.034286 0 0 1 25,6.1357145 14.035088,14.034286 0 0 1 39.035088,20.17"}},{"id":"","type":"path","attr":{"d":"M 50 27.63 L 50 45.17 M 42.54 36.4 L 50 36.4 M 0 28.07 L 0 45.61 M 0 36.4 L 7.46 36.4"}}],"group":"泵与电机","title":"齿轮泵Ⅱ"},{"name":"proceng-pumphorizo","ico":"pumphorizo.svg","content":[{"id":"","type":"path","attr":{"d":"m 39.73,70.360001 h 2.74 V 79.56 h -2.74 z"}},{"id":"","type":"path","attr":{"d":"M 30.82 4.61 C 33.42 1.68 37.16 0 41.09 0 C 45.03 0 48.77 1.68 51.37 4.61 L 51.37 65.93 C 48.77 68.87 45.03 70.55 41.1 70.55 C 37.16 70.55 33.42 68.87 30.82 65.93 Z M 71.92 79.56 C 74.86 82.15 76.55 85.87 76.55 89.78 C 76.55 93.69 74.86 97.41 71.92 100 L 10.27 100 C 7.33 97.41 5.64 93.69 5.64 89.78 C 5.64 85.87 7.33 82.15 10.27 79.56 Z M 76.37 89.78 L 82.19 89.78 M 82.19 82.97 L 82.19 96.59 M 0 89.78 L 5.82 89.78 M 0 82.97 L 0 96.59 M 30.82 65.93 L 51.37 65.93 M 30.82 4.61 L 51.37 4.61"}}],"group":"泵与电机","title":"卧式泵"},{"name":"proceng-pumpscreew2","ico":"pumpscreew2.svg","content":[{"id":"","type":"path","attr":{"d":"M 8.57 38.01 L 0 47.16 L 42.86 47.16 L 34.29 38.01"}},{"id":"","type":"path","attr":{"d":"M 0.43 17.58 C 2.18 7.43 11.11 0 21.55 0 C 32 0 40.93 7.43 42.68 17.58 L 50 17.58 L 50 24.63 L 42.68 24.63 C 40.93 34.78 32 42.21 21.55 42.21 C 11.11 42.21 2.18 34.78 0.43 24.63"}}],"group":"泵与电机","title":"双螺杆泵"},{"name":"proceng-pumpperis","ico":"pumpperis.svg","content":[{"id":"","type":"path","attr":{"d":"M 9.6 45.08 L 0 55.48 L 48 55.48 L 38.4 45.08"}},{"id":"","type":"path","attr":{"d":"m 48,25.879999 a 24,24 0 0 1 -24,24 24,24 0 0 1 -24,-24 A 24,24 0 0 1 24,1.8799992 24,24 0 0 1 48,25.879999"}},{"id":"","type":"path","attr":{"d":"M 32,9.8800001 A 8,8 0 0 1 24,17.88 8,8 0 0 1 16,9.8800001 a 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"m 18.88,35.080002 a 8,8 0 0 1 -8,8 8,8 0 0 1 -7.9999999,-8 8,8 0 0 1 7.9999999,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"m 45.119999,35.080002 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"M 17.04 6.04 L 3.68 31.48 M 30.96 6.04 L 44.32 31.48 M 10.88 43.08 L 37.12 43.08 M 16 0.28 L 16 9.88 M 32 0.28 L 32 9.88"}}],"group":"泵与电机","title":"蠕动泵"},{"name":"proceng-pumpfeed","ico":"pumpfeed.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0 L 52.5 0 L 52.5 8 L 80.5 8 L 80.5 24 L 52.5 24 L 52.5 32 L 0.5 32 Z"}}],"group":"泵与电机","title":"给料泵"},{"name":"proceng-compvoid","ico":"compressor-void.svg","content":[{"id":"","type":"path","attr":{"d":"m 10,3.3 28,8.4 m -28,26 28,-8.4 M 40,21 A 20,20 0 0 1 20,41 20,20 0 0 1 0,21 20,20 0 0 1 20,1 20,20 0 0 1 40,21 Z"}}],"group":"压缩机","title":"压缩机"},{"name":"proceng-compfan","ico":"compressor-fan.svg","content":[{"id":"","type":"path","attr":{"d":"m 17.41,14.62 c 2.15,2.52 3.49,4.91 2.99,5.34 -0.24,0.21 -0.88,-0.07 -1.79,-0.78 -0.9,-0.71 -1.99,-1.79 -3.02,-3 -2.15,-2.52 -3.49,-4.91 -2.99,-5.34 0.24,-0.21 0.88,0.07 1.79,0.78 0.9,0.71 1.99,1.79 3.02,3 z m -1.83,9.27 c 1.03,-1.22 2.11,-2.3 3,-3.02 0.9,-0.72 1.54,-1 1.78,-0.79 0.25,0.2 0.08,0.88 -0.48,1.88 -0.55,1.01 -1.43,2.26 -2.46,3.48 -1.03,1.22 -2.11,2.31 -3,3.02 -0.9,0.72 -1.54,1 -1.78,0.8 -0.25,-0.21 -0.08,-0.89 0.48,-1.89 0.55,-1.01 1.43,-2.26 2.46,-3.48 z M 33,20 A 6,1.2 0 0 1 27,21.2 6,1.2 0 0 1 21,20 6,1.2 0 0 1 27,18.8 6,1.2 0 0 1 33,20 M 10.5,2.8 l 28,8.4 m -28,26 28,-8.4 M 41,20 A 20,20 0 0 1 21,40 20,20 0 0 1 1,20 20,20 0 0 1 21,0 20,20 0 0 1 41,20 Z"}}],"group":"压缩机","title":"风机"},{"name":"proceng-comppiston","ico":"compressor-piston.svg","content":[{"id":"","type":"path","attr":{"d":"m 10,2.8 28,8.4 m -28,26 28,-8.4 M 14,20 h 12 m 0,-6 V 26 M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20 Z"}}],"group":"压缩机","title":"活塞压缩机"},{"name":"proceng-compring","ico":"compring.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"m 28,20 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 13.76 9.6 L 15.92 13.2 M 13.76 30.4 L 15.92 26.8 M 26.24 30.4 L 24.08 26.8 M 26.24 9.6 L 24.08 13.2 M 8 20 L 12 20 M 28 20 L 32 20"}}],"group":"压缩机","title":"液环压缩机"},{"name":"proceng-compejector","ico":"compejector.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 2.6 10 C 10.45 15.51 21.11 14.67 28 8 M 2.6 30 C 10.45 24.49 21.11 25.33 28 32"}}],"group":"压缩机","title":"喷射压缩机"},{"name":"proceng-compdiaph","ico":"compdiaph.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 10 2.8 C 4.82 13.68 4.82 26.32 10 37.2"}}],"group":"压缩机","title":"隔膜压缩机"},{"name":"proceng-comprotary","ico":"comprotary.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 12 20 L 28 20 M 26 14.8 C 28.56 17.79 28.56 22.21 26 25.2 M 14 14.8 C 11.44 17.79 11.44 22.21 14 25.2"}}],"group":"压缩机","title":"回转压缩机"},{"name":"proceng-compscrew","ico":"compscrew.svg","content":[{"id":"","type":"path","attr":{"d":"M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20"}},{"id":"","type":"path","attr":{"d":"M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 10 18 L 12 16 L 16 20 L 20 16 L 24 20 L 28 16 L 30 18 M 10 22 L 12 20 L 16 24 L 20 20 L 24 24 L 28 20 L 30 22"}}],"group":"压缩机","title":"螺杆压缩机"},{"name":"proceng-compair","ico":"compair.svg","content":[{"id":"","type":"path","attr":{"d":"M 7.79 25.33 L 92.21 25.33 C 100 37.64 100 53.17 92.21 65.48 L 7.79 65.48 C 0 53.17 0 37.64 7.79 25.33 Z"}},{"id":"","type":"path","attr":{"d":"M 7.9899998,25.33 H 91.809999 V 65.480001 H 7.9899998 Z"}},{"id":"","type":"path","attr":{"d":"m 40.186186,18.639999 a 3.9261878,3.8235295 0 0 1 -3.926188,3.82353 3.9261878,3.8235295 0 0 1 -3.926187,-3.82353 3.9261878,3.8235295 0 0 1 3.926187,-3.823529 3.9261878,3.8235295 0 0 1 3.926188,3.823529"}},{"id":"","type":"path","attr":{"d":"M 74.052372,15.77 A 7.8523755,7.647059 0 0 1 66.199997,23.417059 7.8523755,7.647059 0 0 1 58.347621,15.77 7.8523755,7.647059 0 0 1 66.199997,8.1229415 7.8523755,7.647059 0 0 1 74.052372,15.77"}},{"id":"","type":"path","attr":{"d":"M 35.4 14.91 L 64.09 8.53 M 36.29 22.6 L 66.05 23.49 M 17.12 25.33 L 17.12 21.03 M 12.7 21.03 L 17.12 16.25 M 17.12 0.48 L 17.12 16.25 M 13.68 8.51 L 20.75 14.53 M 14.66 5.93 L 20.26 10.52 M 15.25 3.35 L 19.57 7.17 M 86.81 25.33 L 86.81 21.99"}},{"id":"","type":"path","attr":{"d":"M 12.7 11.95 L 22.03 21.03 L 12.7 21.03 Z M 83.86 11.95 L 89.75 11.95 L 83.86 21.99 L 89.75 21.99 Z"}}],"group":"压缩机","title":"空压机"},{"name":"proceng-compreci","ico":"compreci.svg","content":[{"id":"","type":"path","attr":{"d":"M 14.8 39.98 L 14.8 -0.02 L 35.2 -0.02 L 35.2 12.98 L 76.02 12.98 L 76.02 39.98 Z"}},{"id":"","type":"path","attr":{"d":"m 0,22.98 h 14.29 v 4 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 76.02 22.98 L 89.29 22.98 L 89.29 21.48 L 100 24.98 L 89.29 28.48 L 89.29 26.98 L 76.02 26.98 Z"}}],"group":"压缩机","title":"往复压缩机"},{"name":"proceng-compreci2","ico":"compreci2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 40 V 40 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 18.4 L 40 18.4 M 0 21.6 L 40 21.6 M 20 21.6 L 20 52"}}],"group":"压缩机","title":"往复压缩机Ⅱ"},{"name":"proceng-compsilence","ico":"compsilence.svg","content":[{"id":"","type":"path","attr":{"d":"M 39.5 74.52 L 35.5 80.48 L 55.5 80.48 L 51.5 74.52 M 20.5 6 L 20.5 70.55 C 20.5 73.6 16.02 76.07 10.5 76.07 C 4.98 76.07 0.5 73.6 0.5 70.55 L 0.5 6 C 0.5 2.95 4.98 0.48 10.5 0.48 C 16.02 0.48 20.5 2.95 20.5 6 Z M 70.5 6 L 70.5 70.55 C 70.5 73.6 74.98 76.07 80.5 76.07 C 86.02 76.07 90.5 73.6 90.5 70.55 L 90.5 6 C 90.5 2.95 86.02 0.48 80.5 0.48 C 74.98 0.48 70.5 2.95 70.5 6 Z"}},{"id":"","type":"path","attr":{"d":"M 55.5 35.79 L 55.5 70.55 C 55.5 73.6 51.02 76.07 45.5 76.07 C 39.98 76.07 35.5 73.6 35.5 70.55 L 35.5 35.79 C 35.5 32.75 39.98 30.28 45.5 30.28 C 51.02 30.28 55.5 32.75 55.5 35.79 Z"}},{"id":"","type":"path","attr":{"d":"m 53.5,63.599998 a 8,7.9443893 0 0 1 -8,7.94439 8,7.9443893 0 0 1 -8,-7.94439 8,7.9443893 0 0 1 8,-7.944389 8,7.9443893 0 0 1 8,7.944389"}},{"id":"","type":"path","attr":{"d":"m 53.5,43.740002 a 8,7.9443893 0 0 1 -8,7.944389 8,7.9443893 0 0 1 -8,-7.944389 8,7.9443893 0 0 1 8,-7.94439 8,7.9443893 0 0 1 8,7.94439"}},{"id":"","type":"path","attr":{"d":"M 20.5 53.67 L 35.5 53.67 M 55.5 53.67 L 70.5 53.67"}},{"id":"","type":"path","attr":{"d":"M 28 45.72 L 28 61.61 M 63 45.72 L 63 61.61"}}],"group":"压缩机","title":"消声器"},{"name":"proceng-compturbo","ico":"compturbo.svg","content":[{"id":"","type":"path","attr":{"d":"M 65.82 2.09 L 89.29 2.09 L 89.29 0 L 100 4.7 L 89.29 9.4 L 89.29 7.31 L 70.92 7.31 L 70.92 27.16 L 65.82 26.12 Z M 25 17.76 L 76.02 28.21 L 76.02 59.55 L 25 70 Z M 19.9 33.43 L 19.9 54.33 L 0.51 49.1 L 0.51 38.66 Z M 0 2.09 L 40.31 2.09 L 40.31 20.9 L 35.2 19.85 L 35.2 7.31 L 0 7.31 Z"}},{"id":"","type":"path","attr":{"d":"M 19.9 40.75 L 25 40.75 M 19.9 47.01 L 25 47.01"}}],"group":"压缩机","title":"涡轮压缩机"},{"name":"proceng-comprotary2","ico":"comprotary2.svg","content":[{"id":"","type":"path","attr":{"d":"M 7.5 82 L 0 91 L 42 91 L 34.4 82"}},{"id":"","type":"path","attr":{"d":"M 41 10 L 41 75 C 41 80.52 32.05 85 21 85 C 9.95 85 1 80.52 1 75 L 1 10 C 1 4.48 9.95 0 21 0 C 32.05 0 41 4.48 41 10 Z"}},{"id":"","type":"path","attr":{"d":"M 37,23 A 16,16 0 0 1 21,39 16,16 0 0 1 5,23 16,16 0 0 1 21,7 16,16 0 0 1 37,23"}},{"id":"","type":"path","attr":{"d":"M 37,60 A 16,16 0 0 1 21,76 16,16 0 0 1 5,60 16,16 0 0 1 21,44 16,16 0 0 1 37,60"}}],"group":"压缩机","title":"回转压缩机Ⅱ"},{"name":"proceng-compring2","ico":"compring2.svg","content":[{"id":"","type":"path","attr":{"d":"m 60.5,30 a 30,30 0 0 1 -30,30 30,30 0 0 1 -30,-30 30,30 0 0 1 30,-30 30,30 0 0 1 30,30"}},{"id":"","type":"path","attr":{"d":"M 30.5 3.33 C 37.29 10.93 37.29 22.41 30.5 30 C 23.71 37.59 23.71 49.07 30.5 56.67 M 49.37 11.13 C 48.8 21.31 40.68 29.44 30.5 30 C 20.32 30.56 12.2 38.69 11.63 48.87 M 57.17 30 C 49.57 36.79 38.09 36.79 30.5 30 C 22.91 23.21 11.43 23.21 3.83 30 M 49.37 48.87 C 39.19 48.3 31.06 40.18 30.5 30 C 30 19.72 21.78 11.5 11.5 11"}},{"id":"","type":"path","attr":{"d":"m 32.5,30 a 2,2 0 0 1 -2,2 2,2 0 0 1 -2,-2 2,2 0 0 1 2,-2 2,2 0 0 1 2,2"}}],"group":"压缩机","title":"液环压缩机Ⅱ"},{"name":"proceng-valveax","ico":"valve-ax.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 20 12 L 0 24 Z M 40 0 L 20 12 L 40 24 Z"}}],"group":"阀门与搅拌","title":"阀门A"},{"name":"proceng-valvebx","ico":"valve-bx.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 12 L 40 0 L 40 24 Z M 20 12 L 32 32 L 8 32 Z"}}],"group":"阀门与搅拌","title":"阀门B"},{"name":"proceng-valvecx","ico":"valve-cx.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 20 12 L 0 24 Z M 40 0 L 20 12 L 40 24 Z M 20 12 L 32 32 L 8 32 Z"}}],"group":"阀门与搅拌","title":"阀门C"},{"name":"proceng-exchtube","ico":"exchanger-tube.svg","content":[{"id":"","type":"path","attr":{"d":"M 7.04,0 V 40 M 80.96,0 V 40 M 7.04,5 H 80.96 M 7.04,10 H 80.96 M 7.04,15 H 80.96 M 7.04,20 H 80.96 M 7.04,25 H 80.96 M 7.04,30 H 80.96 M 7.04,35 H 80.96 M 0,0 H 88 V 40 H 0 Z"}}],"group":"阀门与搅拌","title":"管式换热器"},{"name":"proceng-agitator-prop","ico":"agitator-prop.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 30 78.2 M 49.41 71.68 C 52.4 70.31 55.93 71.17 57.97 73.77 C 60 76.37 60 80.03 57.97 82.64 C 55.93 85.24 52.4 86.1 49.41 84.72 L 10.59 71.68 C 7.6 70.31 4.07 71.17 2.03 73.77 C 0 76.37 0 80.03 2.03 82.64 C 4.07 85.24 7.6 86.1 10.59 84.72 Z"}}],"group":"阀门与搅拌","title":"螺旋搅拌"},{"name":"proceng-agitator-turbo","ico":"agitator-turbo.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 30 68.12"}},{"id":"","type":"path","attr":{"d":"M 0,68.120003 H 15 V 87.580002 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 45,68.120003 H 60 V 87.580002 H 45 Z"}},{"id":"","type":"path","attr":{"d":"M 15,68.120003 H 30 V 87.580002 H 15 Z"}},{"id":"","type":"path","attr":{"d":"M 30,68.120003 H 45 V 87.580002 H 30 Z"}}],"group":"阀门与搅拌","title":"涡轮搅拌"},{"name":"proceng-agitator-disc","ico":"agitator-disc.svg","content":[{"id":"","type":"path","attr":{"d":"M 30 0 L 30 77.85 M 15 77.85 L 45 77.85"}},{"id":"","type":"path","attr":{"d":"M 0,68.120003 H 15 V 87.580002 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 45,67.790001 H 60 V 87.25 H 45 Z"}}],"group":"阀门与搅拌","title":"圆盘搅拌"},{"name":"proceng-agitator-paddle","ico":"agitator-paddle.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,59.790001 h 60 v 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 30 -0.21 L 30 59.79 M 0 89.79 L 30 59.79 L 30 89.79 L 60 59.79"}}],"group":"阀门与搅拌","title":"桨式搅拌"},{"name":"proceng-centrifuge1","ico":"centrifuge1.svg","content":[{"id":"","type":"path","attr":{"d":"M 6,0 H 66 V 60 H 6 Z"}},{"id":"","type":"path","attr":{"d":"M 60 6 L 12 6 L 12 54 L 60 54 M 0 30 L 60 30 M 18 30 L 27 15 L 45 45 L 54 30"}}],"group":"工艺设备","title":"离心机1"},{"name":"proceng-centrifuge2","ico":"centrifuge2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 60 V 60 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 21 15 L 6 54 L 54 54 L 39 15 M 30 54 L 30 66"}}],"group":"工艺设备","title":"离心机2"},{"name":"proceng-centrifuge3","ico":"centrifuge3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 60 V 60 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 30 54 L 30 66 M 6 6 L 6 54 L 54 54 L 54 6"}}],"group":"工艺设备","title":"离心机3"},{"name":"proceng-centrifuge4","ico":"centrifuge4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 60 V 60 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 30 6 L 30 66 M 6 54 L 54 54 M 6 21 L 30 6 L 54 21 M 6 30 L 30 15 L 54 30"}}],"group":"工艺设备","title":"离心机4"},{"name":"proceng-crusher1","ico":"crusher1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48"}}],"group":"工艺设备","title":"破碎机1"},{"name":"proceng-crusher2","ico":"crusher2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48 M 24 36 L 32 8 L 48 8 L 56 36 Z"}}],"group":"工艺设备","title":"破碎机2"},{"name":"proceng-crusher3","ico":"crusher3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48 M 32 32 L 48 16 M 32 16 L 48 32 M 34.4 13.6 L 29.6 18.4 M 29.6 29.6 L 34.4 34.4 M 50.4 29.6 L 45.6 34.4 M 45.6 13.6 L 50.4 18.4"}}],"group":"工艺设备","title":"破碎机3"},{"name":"proceng-crusher4","ico":"crusher4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0 L 80.5 0 L 64.5 48 L 16.5 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16.5 0 L 16.5 48 M 64.5 0 L 64.5 48 M 24.5 8 L 34.9 18.4 M 56.5 8 L 46.1 18.4 M 34.9 29.6 L 24.5 40 M 46.1 29.6 L 56.5 40"}},{"id":"","type":"path","attr":{"d":"m 48.5,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}}],"group":"工艺设备","title":"破碎机4"},{"name":"proceng-crusher5","ico":"crusher5.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 16 0 L 16 48 M 64 0 L 64 48"}},{"id":"","type":"path","attr":{"d":"m 56,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}},{"id":"","type":"path","attr":{"d":"m 40,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8"}}],"group":"工艺设备","title":"破碎机5"},{"name":"proceng-crusher6","ico":"crusher6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 80 0 L 64 48 L 16 48 Z"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 6.4 20 M 60 0 L 73.6 20"}}],"group":"工艺设备","title":"破碎机6"},{"name":"proceng-crusher7","ico":"crusher7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0 L 80.5 0 L 64.5 48 L 16.5 48 Z"}},{"id":"","type":"path","attr":{"d":"M 20.5 0 L 6.9 20 M 60.5 0 L 74.1 20"}},{"id":"","type":"path","attr":{"d":"M 40.5 20 L 48.5 20 M 32.5 28 L 40.5 28"}},{"id":"","type":"path","attr":{"d":"m 56.5,24 a 16,16 0 0 1 -16,16 16,16 0 0 1 -16,-16 16,16 0 0 1 16,-16 16,16 0 0 1 16,16"}},{"id":"","type":"path","attr":{"d":"M 40.5 18 L 40.5 22 L 34.1 20 Z M 40.5 26 L 40.5 30 L 46.9 28 Z"}}],"group":"工艺设备","title":"破碎机7"},{"name":"proceng-drier1","ico":"drier1.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}}],"group":"工艺设备","title":"干燥机1"},{"name":"proceng-drier2","ico":"drier2.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"M 19.8 15.24 C 25.94 11.01 34.06 11.01 40.2 15.24"}},{"id":"","type":"path","attr":{"d":"M 42,30 A 12,12 0 0 1 30,42 12,12 0 0 1 18,30 12,12 0 0 1 30,18 12,12 0 0 1 42,30"}}],"group":"工艺设备","title":"干燥机2"},{"name":"proceng-drier3","ico":"drier3.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"M 0 24 L 60 24 M 0 42 L 60 42"}},{"id":"","type":"path","attr":{"d":"M 15.3,30 A 0.30000001,0.30000001 0 0 1 15,30.3 0.30000001,0.30000001 0 0 1 14.7,30 0.30000001,0.30000001 0 0 1 15,29.7 0.30000001,0.30000001 0 0 1 15.3,30"}},{"id":"","type":"path","attr":{"d":"M 7.8,36 A 0.30000001,0.30000001 0 0 1 7.5,36.3 0.30000001,0.30000001 0 0 1 7.2,36 0.30000001,0.30000001 0 0 1 7.5,35.7 0.30000001,0.30000001 0 0 1 7.8,36"}},{"id":"","type":"path","attr":{"d":"M 22.8,36 A 0.30000001,0.30000001 0 0 1 22.5,36.3 0.30000001,0.30000001 0 0 1 22.2,36 0.30000001,0.30000001 0 0 1 22.5,35.7 0.30000001,0.30000001 0 0 1 22.8,36"}},{"id":"","type":"path","attr":{"d":"M 30.3,30 A 0.30000001,0.30000001 0 0 1 30,30.3 0.30000001,0.30000001 0 0 1 29.7,30 0.30000001,0.30000001 0 0 1 30,29.7 0.30000001,0.30000001 0 0 1 30.3,30"}},{"id":"","type":"path","attr":{"d":"M 37.8,36 A 0.30000001,0.30000001 0 0 1 37.5,36.3 0.30000001,0.30000001 0 0 1 37.2,36 0.30000001,0.30000001 0 0 1 37.5,35.7 0.30000001,0.30000001 0 0 1 37.8,36"}},{"id":"","type":"path","attr":{"d":"M 45.3,30 A 0.30000001,0.30000001 0 0 1 45,30.3 0.30000001,0.30000001 0 0 1 44.7,30 0.30000001,0.30000001 0 0 1 45,29.7 0.30000001,0.30000001 0 0 1 45.3,30"}},{"id":"","type":"path","attr":{"d":"M 52.8,36 A 0.30000001,0.30000001 0 0 1 52.5,36.3 0.30000001,0.30000001 0 0 1 52.2,36 0.30000001,0.30000001 0 0 1 52.5,35.7 0.30000001,0.30000001 0 0 1 52.8,36"}}],"group":"工艺设备","title":"干燥机3"},{"name":"proceng-drier4","ico":"drier4.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"m 54,27 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}},{"id":"","type":"path","attr":{"d":"m 18,27 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6"}},{"id":"","type":"path","attr":{"d":"M 12 21 L 48 21 M 12 33 L 48 33"}}],"group":"工艺设备","title":"干燥机4"},{"name":"proceng-drier5","ico":"drier5.svg","content":[{"id":"","type":"path","attr":{"d":"M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z"}},{"id":"","type":"path","attr":{"d":"M 30 0 L 30 42 M 15 42 L 45 42 M 15 24 L 45 24 M 39 33 L 60 33 M 21 33 L 0 33"}}],"group":"工艺设备","title":"干燥机5"},{"name":"proceng-nozzle","ico":"nozzle.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 40 L 40 0 L 80 40 M 40 0 L 40 40"}}],"group":"工艺设备","title":"喷嘴"},{"name":"proceng-nozzle2","ico":"nozzle2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 0 L 35 0 L 35 10 M 10 20 L 35 10 L 60 20 M 25 20 L 35 10 L 45 20"}}],"group":"工艺设备","title":"喷嘴Ⅱ"},{"name":"proceng-feeder","ico":"feeder.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 30 L 60 30 M 45.48 4.2 L 14.52 55.8 M 14.52 4.2 L 45.48 55.8"}},{"id":"","type":"path","attr":{"d":"M 0 30 L 60 30 M 45.48 4.2 L 14.52 55.8 M 14.52 4.2 L 45.48 55.8"}},{"id":"","type":"path","attr":{"d":"m 33,30 a 3,3 0 0 1 -3,3 3,3 0 0 1 -3,-3 3,3 0 0 1 3,-3 3,3 0 0 1 3,3"}}],"group":"工艺设备","title":"给料器1"},{"name":"proceng-feeder2","ico":"feeder2.svg","content":[{"id":"","type":"path","attr":{"d":"m 60.5,30 a 30,30 0 0 1 -30,30 30,30 0 0 1 -30,-30 30,30 0 0 1 30,-30 30,30 0 0 1 30,30"}},{"id":"","type":"path","attr":{"d":"M 6.5 12 L 54.5 12 L 6.5 48 L 54.5 48"}}],"group":"工艺设备","title":"给料器2"},{"name":"proceng-feeder3","ico":"feeder3.svg","content":[{"id":"","type":"path","attr":{"d":"M 80 0 C 80 22.09 62.09 40 40 40 C 17.91 40 0 22.09 0 0 L 300 0 C 300 22.09 282.09 40 260 40 C 237.91 40 220 22.09 220 0 Z M 150 1 L 180 50 L 120 50 Z"}}],"group":"工艺设备","title":"给料器3"},{"name":"proceng-exchheat","ico":"exchanger-heat.svg","content":[{"id":"","type":"path","attr":{"d":"M 70,0 0,40 M 0,0 H 70 V 40 H 0 Z"}}],"group":"工艺设备","title":"热交换器"},{"name":"proceng-filter2","ico":"filter2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 50 V 100 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 50 20 M 0 70 L 25 99.5 L 50 70"}}],"group":"工艺设备","title":"过滤器Ⅱ"},{"name":"proceng-filter3","ico":"filter3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 100 V 50 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 10 10 L 10 40 M 30 10 L 30 40 M 50 10 L 50 40 M 70 10 L 70 40 M 90 10 L 90 40"}},{"id":"","type":"path","attr":{"d":"M 20 0 L 20 50 M 40 0 L 40 50 M 60 0 L 60 50 M 80 0 L 80 50"}}],"group":"工艺设备","title":"过滤器Ⅲ"},{"name":"proceng-fitting1","ico":"fitting1.svg","content":[{"id":"","type":"path","attr":{"d":"M 50.497713,25.25 A 25.247713,25.247713 0 0 1 25.25,50.497713 25.247713,25.247713 0 0 1 0.00228691,25.25 25.247713,25.247713 0 0 1 25.25,0.00228691 25.247713,25.247713 0 0 1 50.497713,25.25"}},{"id":"","type":"path","attr":{"d":"M 43.12 7.37 C 53 17.24 53 33.25 43.12 43.12 C 33.25 53 17.24 53 7.37 43.12 Z","fill":"#000000"}}],"group":"管道与配件","title":"管件1"},{"name":"proceng-fitting2","ico":"fitting2.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.25 25.29 L 43.11 0.3 L 43.11 71.7 L 0.25 46.71 Z M 50.25 36 L 43.11 36"}}],"group":"管道与配件","title":"管件2"},{"name":"proceng-fitting3","ico":"fitting3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0.30000001 H 40 V 80.3 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0,0.30000001 H 40 V 80.3 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 20 0.3 L 20 80.3 M 0 20.3 L 40 20.3 M 0 40.3 L 40 40.3 M 0 60.3 L 40 60.3"}}],"group":"管道与配件","title":"管件3"},{"name":"proceng-fitting4","ico":"fitting4.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,0.5 h 40 v 40 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 40 10.5 L 80 0.5 L 80 40.5 L 40 30.5 Z"}}],"group":"管道与配件","title":"管件4"},{"name":"proceng-fitting5","ico":"fitting5.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0.30000001 H 50 V 100.3 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 10 0.3 L 10 20.3 C 26.57 20.3 40 33.73 40 50.3 C 40 66.87 26.57 80.3 10 80.3 L 10 100.3"}}],"group":"管道与配件","title":"管件5"},{"name":"proceng-fitting6","ico":"fitting6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 80 V 57.200001 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 20 28.6 L 20 57.2 M 40 0 L 40 28.6 M 60 28.6 L 60 57.2"}}],"group":"管道与配件","title":"管件6"},{"name":"proceng-fitting7","ico":"fitting7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.19 -0.4 C 16.06 6.88 34.32 6.88 50.19 -0.4 L 50.19 39.6 C 34.32 32.32 16.06 32.32 0.19 39.6 Z"}}],"group":"管道与配件","title":"管件7"},{"name":"proceng-fitting8","ico":"fitting8.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 -0.4 L 0 49.6 L 50 49.6 L 50 -0.4 L 25 14.6 Z"}}],"group":"管道与配件","title":"管件8"},{"name":"proceng-fitting9","ico":"fitting9.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 -0.2 C 6.79 4.13 27.32 7.01 50 6.8 L 50 17.8 C 27.32 17.59 6.79 20.47 0 24.8 Z"}}],"group":"管道与配件","title":"管件9"},{"name":"proceng-fitting10","ico":"fitting10.svg","content":[{"id":"","type":"path","attr":{"d":"M 37 4.5 L 0.5 25.5 L 37 46.5"}},{"id":"","type":"path","attr":{"d":"m 75.5,25.5 a 25,25 0 0 1 -25,25 25,25 0 0 1 -25,-25 25,25 0 0 1 25,-25 25,25 0 0 1 25,25"}}],"group":"管道与配件","title":"管件10"},{"name":"proceng-fitting11","ico":"fitting11.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 50 V 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 25,15 A 12.5,12.5 0 0 1 12.5,27.5 12.5,12.5 0 0 1 0,15 12.5,12.5 0 0 1 12.5,2.5 12.5,12.5 0 0 1 25,15"}},{"id":"","type":"path","attr":{"d":"M 50,15 A 12.5,12.5 0 0 1 37.5,27.5 12.5,12.5 0 0 1 25,15 12.5,12.5 0 0 1 37.5,2.5 12.5,12.5 0 0 1 50,15"}}],"group":"管道与配件","title":"管件11"},{"name":"proceng-fitting12","ico":"fitting12.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,-0.40000001 H 50 V 49.6 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 49.6 L 25 39.6 L 50 49.6 M 0 19.6 L 25 29.6 L 50 19.6 M 25 29.6 L 25 -0.4"}}],"group":"管道与配件","title":"管件12"},{"name":"proceng-fitting13","ico":"fitting13.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 15 C 0.5 6.72 7.22 0 15.5 0 C 23.78 0 30.5 6.72 30.5 15 C 30.5 23.28 37.22 30 45.5 30 C 53.78 30 60.5 23.28 60.5 15 C 60.5 6.72 67.22 0 75.5 0 C 83.78 0 90.5 6.72 90.5 15 C 90.5 23.28 97.22 30 105.5 30 C 113.78 30 120.5 23.28 120.5 15 C 120.5 6.72 127.22 0 135.5 0 C 143.78 0 150.5 6.72 150.5 15 C 150.5 23.28 157.22 30 165.5 30 C 173.78 30 180.5 23.28 180.5 15"}}],"group":"管道与配件","title":"管件13"},{"name":"proceng-misc1","ico":"misc1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,60 H 80 V 80 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 8 60 L 40 0 L 72 60 Z"}},{"id":"","type":"path","attr":{"d":"M 20 60 L 40 24 L 60 60"}}],"group":"其他设备","title":"设备1"},{"name":"proceng-misc2","ico":"misc2.svg","content":[{"id":"","type":"path","attr":{"d":"M 60 0 L 60 45 C 60 61.57 46.57 75 30 75 C 13.43 75 0 61.57 0 45 L 0 0 Z"}},{"id":"","type":"path","attr":{"d":"M 32.32 45.48 C 32.3 51.69 31.29 56.72 30.05 56.72 C 29.45 56.73 28.88 55.54 28.46 53.43 C 28.04 51.32 27.81 48.46 27.82 45.47 C 27.82 42.48 28.07 39.62 28.5 37.51 C 28.92 35.4 29.5 34.22 30.1 34.22 C 31.34 34.24 32.33 39.27 32.32 45.48 Z M 40.2 28.45 C 35.47 32.48 30.98 34.98 30.17 34.04 C 29.37 33.09 32.55 29.06 37.28 25.04 C 42.01 21.01 46.5 18.51 47.31 19.45 C 48.11 20.4 44.93 24.43 40.2 28.45 Z M 22.82 24.99 C 27.55 28.99 30.74 33.01 29.95 33.97 C 29.57 34.43 28.3 34.1 26.41 33.06 C 24.53 32.02 22.19 30.35 19.91 28.42 C 17.63 26.5 15.6 24.47 14.26 22.78 C 12.92 21.1 12.39 19.9 12.77 19.44 C 13.58 18.5 18.08 20.98 22.82 24.99 Z"}}],"group":"其他设备","title":"设备2"},{"name":"proceng-misc3","ico":"misc3.svg","content":[{"id":"","type":"path","attr":{"d":"M 10 100 L 20 0 L 40 0 L 50 100 Z M 0 100 L 60 100"}}],"group":"其他设备","title":"设备3"},{"name":"proceng-misc4","ico":"misc4.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,0.5 h 70 v 20 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 10 14.5 L 60 6.5 C 62.21 6.5 64 8.29 64 10.5 C 64 12.71 62.21 14.5 60 14.5 L 10 6.5 C 7.79 6.5 6 8.29 6 10.5 C 6 12.71 7.79 14.5 10 14.5 Z"}}],"group":"其他设备","title":"设备4"},{"name":"proceng-misc5","ico":"misc5.svg","content":[{"id":"","type":"path","attr":{"d":"M 15 100.5 L 0 85.5 L 0 0.5 L 80 0.5 L 80 85.5 L 65 100.5 Z"}},{"id":"","type":"path","attr":{"d":"M 10 0.5 L 10 80.5 L 20 90.5 L 60 90.5 L 70 80.5 L 70 0.5"}}],"group":"其他设备","title":"设备5"},{"name":"proceng-misc6","ico":"misc6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 100.5 L 0 83.83 L 22.5 0.5 L 67.5 0.5 L 90 83.83 L 90 100.5 Z M 90 83.83 L 0 83.83"}}],"group":"其他设备","title":"设备6"},{"name":"proceng-misc7","ico":"misc7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 60 L 0 0 L 7.5 0 L 7.5 52 L 56.25 52 L 56.25 0 L 63.75 0 L 63.75 52 L 112.5 52 L 112.5 0 L 120 0 L 120 60 Z M 0 4 L 3.75 0 M 0 12 L 7.5 4 M 0 20 L 7.5 12 M 0 28 L 7.5 20 M 0 36 L 7.5 28 M 0 44 L 7.5 36 M 30 60 L 37.5 52 M 0 52 L 7.5 44 M 0 60 L 7.5 52 M 7.5 60 L 15 52 M 15 60 L 22.5 52 M 22.5 60 L 30 52 M 37.5 60 L 45 52 M 45 60 L 52.5 52 M 52.5 60 L 63.75 48 M 60 60 L 67.5 52 M 67.5 60 L 75 52 M 82.5 60 L 90 52 M 90 60 L 97.5 52 M 97.5 60 L 105 52 M 105 60 L 120 44 M 112.5 60 L 120 52 M 112.5 44 L 120 36 M 112.5 36 L 120 28 M 112.5 28 L 120 20 M 112.5 20 L 120 12 M 112.5 12 L 120 4 M 112.5 4 L 116.25 0 M 75 60 L 82.5 52 M 56.25 48 L 63.75 40 M 56.25 40 L 63.75 32 M 56.25 32 L 63.75 24 M 56.25 24 L 63.75 16 M 56.25 16 L 63.75 8 M 56.25 8 L 63.75 0"}}],"group":"其他设备","title":"设备7"},{"name":"proceng-misc8","ico":"misc8.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.19 0 L 7.69 0 L 7.69 52 L 112.69 52 L 112.69 0 L 120.19 0 L 120.19 60 L 0.19 60 Z M 0.19 4 L 3.94 0 M 0.19 12 L 7.69 4 M 0.19 20 L 7.69 12 M 0.19 28 L 7.69 20 M 0.19 36 L 7.69 28 M 0.19 44 L 7.69 36 M 30.19 60 L 37.69 52 M 0.19 52 L 7.69 44 M 0.19 60 L 7.69 52 M 7.69 60 L 15.19 52 M 15.19 60 L 22.69 52 M 22.69 60 L 30.19 52 M 37.69 60 L 45.19 52 M 45.19 60 L 52.69 52 M 52.69 60 L 60.19 52 M 60.19 60 L 67.69 52 M 67.69 60 L 75.19 52 M 82.69 60 L 90.19 52 M 90.19 60 L 97.69 52 M 97.69 60 L 105.19 52 M 105.19 60 L 120.19 44 M 112.69 60 L 120.19 52 M 112.69 44 L 120.19 36 M 112.69 36 L 120.19 28 M 112.69 28 L 120.19 20 M 112.69 20 L 120.19 12 M 112.69 12 L 120.19 4 M 112.69 4 L 116.44 0 M 75.19 60 L 82.69 52"}}],"group":"其他设备","title":"设备8"},{"name":"proceng-tank1","ico":"tank1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0.5 0.25 L 80.5 0.25 L 90.5 20.25 L 100.5 20.25 L 100.5 40.25 L 90.5 40.25 L 80.5 60.25 L 0.5 60.25 Z"}}],"group":"容器与换热","title":"储罐1"},{"name":"proceng-tank2","ico":"tank2.svg","content":[{"id":"","type":"path","attr":{"d":"M 87.34 14.93 C 91.57 14.93 95.01 23.88 95.01 34.93 C 95.02 45.97 91.59 54.93 87.36 54.93 L 7.68 54.97 C 3.45 54.97 0.01 46.02 0.01 34.97 C 0 23.93 3.43 14.97 7.66 14.97 L 52.48 14.94 L 52.47 4.94 C 52.47 2.18 56.93 -0.06 62.43 -0.07 C 67.93 -0.07 72.39 2.17 72.39 4.93 L 72.4 14.93 Z"}}],"group":"容器与换热","title":"储罐2"},{"name":"proceng-tank3","ico":"tank3.svg","content":[{"id":"","type":"path","attr":{"d":"M 9.75 15.42 C 9.75 7.18 16.47 0.5 24.75 0.5 C 33.03 0.5 39.75 7.18 39.75 15.42 L 39.75 40.29 L 49.75 50.24 L 49.75 85.06 C 49.75 91.93 38.56 97.5 24.75 97.5 C 10.94 97.5 -0.25 91.93 -0.25 85.06 L -0.25 50.49 L 9.75 40.29 Z"}}],"group":"容器与换热","title":"储罐3"},{"name":"proceng-tank4","ico":"tank4.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 15 C 0 6.72 11.19 0 25 0 C 38.81 0 50 6.72 50 15 L 50 105 C 50 113.28 38.81 120 25 120 C 11.19 120 0 113.28 0 105 Z"}}],"group":"容器与换热","title":"储罐4"},{"name":"proceng-tank5","ico":"tank5.svg","content":[{"id":"","type":"path","attr":{"d":"M 40 8.16 L 40 87.84 C 40 92.07 31.05 95.5 20 95.5 C 8.95 95.5 0 92.07 0 87.84 L 0 8.16 C 0 3.93 8.95 0.5 20 0.5 C 31.05 0.5 40 3.93 40 8.16 Z M 0 8.16 L 40 8.16 M 0 87.84 L 40 87.84"}}],"group":"容器与换热","title":"储罐5"},{"name":"proceng-tank6","ico":"tank6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,25.34 H 100 V 95.000004 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 0 25.34 C 28.47 0 71.53 0 100 25.34 Z"}}],"group":"容器与换热","title":"储罐6"},{"name":"proceng-tank7","ico":"tank7.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 20 L 0 90 L 100 90 L 100 20 L 50 0 Z M 0 20 L 100 20"}}],"group":"容器与换热","title":"储罐7"},{"name":"proceng-tank8","ico":"tank8.svg","content":[{"id":"","type":"path","attr":{"d":"M 53 23 L 61.5 23 M 61.5 13 L 61.5 33 M 65.5 13 L 65.5 33 M 13 83 L 4.5 83 M 4.5 73 L 4.5 93 M 0 73 L 0 93 M 53 13 L 53 93 C 53 97.25 44.05 100.69 33 100.69 C 21.95 100.69 13 97.25 13 93 L 13 13 C 13 8.75 21.95 5.31 33 5.31 C 44.05 5.31 53 8.75 53 13 Z"}}],"group":"容器与换热","title":"储罐8"},{"name":"proceng-tank9","ico":"tank9.svg","content":[{"id":"","type":"path","attr":{"d":"M 147.39 12.95 C 151.6 12.95 155 21.86 155 32.86 C 155 43.86 151.6 52.77 147.39 52.77 L 18.8 52.77 C 14.59 52.77 11.19 43.86 11.19 32.86 C 11.19 21.86 14.59 12.95 18.8 12.95 Z"}},{"id":"","type":"path","attr":{"d":"M 147.39 72.69 C 151.6 72.69 155 81.6 155 92.6 C 155 103.6 151.6 112.51 147.39 112.51 L 18.8 112.51 C 14.59 112.51 11.19 103.6 11.19 92.6 C 11.19 81.6 14.59 72.69 18.8 72.69 Z"}},{"id":"","type":"path","attr":{"d":"M 3.96 79.66 L 12.86 79.66 M 3.96 105.54 L 12.86 105.54 M 3.96 69.7 L 3.96 89.61 M 0 69.7 L 0 89.61 M 3.96 95.59 L 3.96 115.5 M 0 95.59 L 0 115.5 M 137.5 12.95 L 137.5 4.48 M 127.61 4.48 L 147.39 4.48 M 127.61 0.5 L 147.39 0.5 M 28.69 12.95 L 28.69 4.48 M 18.8 4.48 L 38.58 4.48 M 18.8 0.5 L 38.58 0.5"}},{"id":"","type":"path","attr":{"d":"m 33.630001,52.77 h 9.89 v 19.91 h -9.89 z"}},{"id":"","type":"path","attr":{"d":"m 117.72,52.77 h 9.89 v 19.91 h -9.89 z"}}],"group":"容器与换热","title":"储罐9"},{"name":"proceng-exchanger1","ico":"exchanger1.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 100 V 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 15 0 L 15 30 M 85 0 L 85 30 M 85 7.5 L 15 7.5 M 85 15 L 15 15 M 85 22.5 L 15 22.5"}}],"group":"容器与换热","title":"换热器1"},{"name":"proceng-exchanger2","ico":"exchanger2.svg","content":[{"id":"","type":"path","attr":{"d":"m 0,0.5 h 100 v 30 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 15 0.5 L 15 30.5 M 85 0.5 L 85 30.5 M 26 10.5 L 26 20.5 M 42 10.5 L 42 20.5 M 58 10.5 L 58 20.5 M 74 10.5 L 74 20.5 M 66 10.5 L 66 20.5 M 50 10.5 L 50 20.5 M 34 10.5 L 34 20.5 M 15.12 15.5 L 85 15.5"}}],"group":"容器与换热","title":"换热器2"},{"name":"proceng-exchanger3","ico":"exchanger3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 30.5 L 15 30.5 L 15 24.5 L 75 24.5 L 75 30.5 L 90 30.5 L 90 0.5 L 75 0.5 L 75 6.5 L 15 6.5 L 15 0.5 L 0 0.5 Z M 15 6.5 L 15 24.5 M 75 6.5 L 75 24.5"}}],"group":"容器与换热","title":"换热器3"},{"name":"proceng-exchanger4","ico":"exchanger4.svg","content":[{"id":"","type":"path","attr":{"d":"M 14.88 24.5 L 14.88 30.5 L 0 30.5 L 0 0.5 L 14.88 0.5 L 14.88 6.5 L 84.31 6.5 C 88 6.5 91 10.53 91 15.5 C 91 20.47 88 24.5 84.31 24.5 L 14.88 24.5 Z M 14.88 6.5 L 14.88 24.5 M 0 15.5 L 14.88 15.5"}}],"group":"容器与换热","title":"换热器4"},{"name":"proceng-exchanger5","ico":"exchanger5.svg","content":[{"id":"","type":"path","attr":{"d":"M 4.48 15 L 16.41 15 L 16.41 30 L 4.48 30 C 2 30 0 26.64 0 22.5 C 0 18.36 2 15 4.48 15 M 19.39 15 L 26.36 15 L 41.27 0 L 86.03 0 C 88.77 0 91 6.72 91 15 C 91 23.28 88.77 30 86.03 30 L 19.39 30 Z M 4.48 15 L 4.48 30 M 41.27 0 L 41.27 30 M 86.03 0 L 86.03 30"}},{"id":"","type":"path","attr":{"d":"m 16.41,12 h 2.98 v 21 h -2.98 z"}}],"group":"容器与换热","title":"换热器5"},{"name":"proceng-exchanger6","ico":"exchanger6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 10 L 80 10 L 80 80 L 40 120 L 0 80 Z"}},{"id":"","type":"path","attr":{"d":"M 25 30 L 25 95 M 55 30 L 55 95 M 25 40 L 55 40 M 25 85 L 55 85 M 40 0 L 40 40 M 0 30 L 15 30 L 15 95 M 80 30 L 65 30 L 65 95"}}],"group":"容器与换热","title":"换热器6"},{"name":"proceng-exchanger7","ico":"exchanger7.svg","content":[{"id":"","type":"path","attr":{"d":"M 3 10.5 L 20 10.5 C 20 4.98 24.48 0.5 30 0.5 L 70 0.5 C 75.52 0.5 80 4.98 80 10.5 L 97 10.5 L 97 20.5 L 80 20.5 C 80 26.02 75.52 30.5 70 30.5 L 30 30.5 C 24.48 30.5 20 26.02 20 20.5 L 3 20.5 Z"}},{"id":"","type":"path","attr":{"d":"M 0 5.5 L 0 25.5 M 3 5.5 L 3 25.5 M 100 5.5 L 100 25.5 M 97 5.5 L 97 25.5"}}],"group":"容器与换热","title":"换热器7"},{"name":"proceng-exchanger8","ico":"exchanger8.svg","content":[{"id":"","type":"path","attr":{"d":"M 20 0 L 80 0 L 88.5 20 L 80 40 L 20 40 L 11.5 20 Z"}},{"id":"","type":"path","attr":{"d":"M 0 10 L 0 30 M 3 10 L 3 30 M 3 20 L 11.5 20 M 100 10 L 100 30 M 97 10 L 97 30 M 97 20 L 88.5 20 M 20 0 L 20 40 M 30 0 L 30 40 M 40 0 L 40 40 M 50 0 L 50 40 M 60 0 L 60 40 M 70 0 L 70 40 M 80 0 L 80 40"}}],"group":"容器与换热","title":"换热器8"},{"name":"proceng-exchanger9","ico":"exchanger9.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 H 100 V 40 H 0 Z"}},{"id":"","type":"path","attr":{"d":"M 8 0 L 8 40 M 92 0 L 92 40 M 8 5 L 92 5 M 8 10 L 92 10 M 8 15 L 92 15 M 8 20 L 92 20 M 8 25 L 92 25 M 8 30 L 92 30 M 8 35 L 92 35"}}],"group":"容器与换热","title":"换热器9"},{"name":"proceng-exchfilter","ico":"exchanger-filter.svg","content":[{"id":"","type":"path","attr":{"d":"M 0,0 70,70 M 14,0 70,56 M 28,0 70,42 M 42,0 70,28 M 56,0 70,14 M 0,14 56,70 M 0,28 42,70 M 0,42 28,70 M 0,56 14,70 M 0,14 14,0 M 0,28 28,0 M 0,42 42,0 M 0,56 56,0 M 0,70 70,0 M 70,14 14,70 M 28,70 70,28 M 70,42 42,70 M 56,70 70,56 M 0,0 H 70 V 70 H 0 Z"}}],"group":"容器与换热","title":"换热过滤器"},{"name":"proceng-pipi1","ico":"pipi1.svg","content":[{"id":"","type":"path","attr":{"d":"M 35,10.29 A 10,10.294118 0 0 1 25,20.584118 10,10.294118 0 0 1 15,10.29 10,10.294118 0 0 1 25,-0.00411797 10,10.294118 0 0 1 35,10.29"}},{"id":"","type":"path","attr":{"d":"M 0 10.29 L 50 10.29 M 50 0 L 50 20.59 M 0 0 L 0 20.59 M 40 35 L 50 26.25 M 45 30.88 L 32.2 17.5"}}],"group":"管道与配件","title":"管道1"},{"name":"proceng-pipi2","ico":"pipi2.svg","content":[{"id":"","type":"path","attr":{"d":"M 35,30 A 10,10 0 0 1 25,40 10,10 0 0 1 15,30 10,10 0 0 1 25,20 10,10 0 0 1 35,30"}},{"id":"","type":"path","attr":{"d":"M 35,10 A 10,10 0 0 1 25,20 10,10 0 0 1 15,10 10,10 0 0 1 25,0 10,10 0 0 1 35,10"}},{"id":"","type":"path","attr":{"d":"M 0 20 L 50 20 M 50 10 L 50 30 M 0 10 L 0 30"}}],"group":"管道与配件","title":"管道2"},{"name":"proceng-pipi3","ico":"pipi3.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 10.79 L 50 10.79 M 50 0.5 L 50 21.09 M 0 0.5 L 0 21.09 M 25 10.79 L 45 31.38 M 40 35.5 L 50 26.75"}}],"group":"管道与配件","title":"管道3"},{"name":"proceng-pipi4","ico":"pipi4.svg","content":[{"id":"","type":"path","attr":{"d":"M 40 0 L 40 30 C 40 38.28 33.28 45 25 45 C 16.72 45 10 38.28 10 30 L 10 0 Z M 50 15 L 50 35 M 0 15 L 0 35 M 0 25 L 10 25 M 40 25 L 50 25"}}],"group":"管道与配件","title":"管道4"},{"name":"proceng-pipi5","ico":"pipi5.svg","content":[{"id":"","type":"path","attr":{"d":"M 30,15 A 15,15 0 0 1 15,30 15,15 0 0 1 0,15 15,15 0 0 1 15,0 15,15 0 0 1 30,15"}},{"id":"","type":"path","attr":{"d":"M 24 3 L 0 15 L 24 27"}}],"group":"管道与配件","title":"管道5"},{"name":"proceng-pipi6","ico":"pipi6.svg","content":[{"id":"","type":"path","attr":{"d":"M 0 6 L 7 6 C 7 3.51 9.01 1.5 11.5 1.5 C 13.99 1.5 16 3.51 16 6 C 16 3.51 18.01 1.5 20.5 1.5 C 22.99 1.5 25 3.51 25 6 C 25 3.51 27.01 1.5 29.5 1.5 C 31.99 1.5 34 3.51 34 6 C 34 3.51 36.01 1.5 38.5 1.5 C 40.99 1.5 43 3.51 43 6 L 50 6 L 50 14 L 43 14 C 43 16.49 40.99 18.5 38.5 18.5 C 36.01 18.5 34 16.49 34 14 C 34 16.49 31.99 18.5 29.5 18.5 C 27.01 18.5 25 16.49 25 14 C 25 16.49 22.99 18.5 20.5 18.5 C 18.01 18.5 16 16.49 16 14 C 16 16.49 13.99 18.5 11.5 18.5 C 9.01 18.5 7 16.49 7 14 L 0 14 Z Z M 50 0 L 50 20 M 0 0 L 0 20"}}],"group":"管道与配件","title":"管道6"},{"name":"proceng-pipi7","ico":"pipi7.svg","content":[{"id":"","type":"path","attr":{"d":"m 35,10.5 a 10,10 0 0 1 -10,10 10,10 0 0 1 -10,-10 10,10 0 0 1 10,-10 10,10 0 0 1 10,10"}},{"id":"","type":"path","attr":{"d":"M 0 10.5 L 15 10.5 M 35 10.5 L 50 10.5"}}],"group":"管道与配件","title":"管道7"},{"name":"proceng-webcam","ico":"webcam.svg","content":[{"id":"","type":"path","attr":{"d":"M 11.351562 19.464844 L 9.113281 23.34375 L 1.347656 18.863281 L 3.589844 14.980469 L 2.296875 14.234375 L 10.511719 0 L 20.863281 5.976562 L 17.238281 12.253906 L 17.796875 15.035156 L 22.414062 15.035156 L 22.414062 12.046875 L 23.90625 12.046875 L 23.90625 19.515625 L 22.414062 19.515625 L 22.414062 16.527344 L 16.570312 16.527344 L 16.109375 14.214844 L 12.648438 20.210938 Z M 8.566406 21.304688 L 10.804688 17.421875 L 12.101562 18.167969 L 18.824219 6.523438 L 11.058594 2.042969 L 4.335938 13.6875 L 5.628906 14.433594 L 3.390625 18.316406 Z M 8.566406 21.304688 "}}],"group":"其他设备","title":"摄像头"},{"name":"ape-eli","ico":"anim-eli.svg","content":[{"id":"","type":"path","attr":{"d":"m32.8 0.344c-1.7 0-2.3 0.796-1.9 2.396l7 27.66a10 10 0 0 0-2.8 1.2l-4.9-8.5-8.5-14.36c-1-1.72-2.4-2.07-4.1-1.1l-4.3 2.46c-0.9 0.5-1.3 1.7-0.3 3.3l19.6 19.9a10 10 0 0 0-1.3 1.9l-8.5-4.9-14.7-8.5c-1.7-1-3.1-0.6-4.1 1.1l-2.5 4.3c-0.503 0.9-0.1 2.3 1.6 3.3l26.9 7.4a10 10 0 0 0-0.2 2.4h-27c-1.6 0-2.501 0.8-2.501 2.5v5c0 1.7 0.801 2.3 2.401 1.9l27.4-6.9a10 10 0 0 0 1.2 2.7l-8.5 4.9-15.4 9c-0.9 0.5-1.2 1.8-0.2 3.6l2.46 4.3c0.54 0.9 1.74 1.3 2.64 0.8l20.7-20.1a10 10 0 0 0 1.9 1.4l-4.8 8.2-9 15.6c-0.5 0.9-0.1 2.2 1.6 3.2l4.4 2.5c0.8 0.5 2.2 0.2 2.7-0.7l7.9-27.7a10 10 0 0 0 2.6 0.2v27.1c0 1.7 0.8 2.5 2.5 2.5h5c1.7 0 2.3-0.8 1.9-2.4l-6.9-27.6a10 10 0 0 0 2.4-1.1l4.9 8.5 9 15.6c0.6 0.9 2 1.2 2.8 0.8l4.4-2.6c1.7-0.9 2.1-2.4 0.6-2.7l-20-20.7a10 10 0 0 0 2.1-2.7l8.4 4.9 15.6 9c0.9 0.5 2.3 0.1 2.8-0.7l2.5-4.4c1-1.7 0.6-3.1-0.8-2.7l-27.7-7.9a10 10 0 0 0 0-0.1 10 10 0 0 0 0.2-0.6 10 10 0 0 0 0.3-2.6h27.5c1.7 0 2.5-0.8 2.5-2.5v-5c0-1.7-0.8-2.3-2.4-1.9l-27.9 7a10 10 0 0 0-0.3-0.9 10 10 0 0 0 0-0.1 10 10 0 0 0-0.2-0.5 10 10 0 0 0-0.3-0.6 10 10 0 0 0-0.2-0.5l8.4-4.8 15.3-9.2c1.5-0.8 1.7-2 1.2-2.9l-2.5-4.3c-1-1.7-2.2-2.2-3-0.6l-20.5 20.1a10 10 0 0 0-2.7-2.1l4.9-8.4 8.7-15.52c0.9-1.45 0.4-2.6-0.5-3.1l-4.3-2.5c-1.7-1.003-3-0.9-2.9 1l-7.7 27.62a10 10 0 0 0-3.1-0.5v-27.26c0-1.67-0.8-2.496-2.5-2.496z"}}],"group":"动画图形","title":"旋转风扇"},{"name":"ape-piston","ico":"anim-piston.svg","content":[{"id":"","type":"path","attr":{"d":"M 40.527149,0.87288138 V 53.042373","stroke-width":"5"}},{"id":"pm","type":"rect","attr":{"x":"2","y":"50","width":"76","height":"28"}}],"group":"动画图形","title":"往复活塞"}]'), Vt = /* @__PURE__ */ JSON.parse('[{"id":"tb-bottom-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"底部流量计","ico":"/open-symbols/thingsboard/bottom-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-bottom-right-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右下弯头接头(HP)","ico":"/open-symbols/thingsboard/bottom-right-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-bottom-right-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右下弯管","ico":"/open-symbols/thingsboard/bottom-right-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-bottom-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"下三通接头(HP)","ico":"/open-symbols/thingsboard/bottom-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-bottom-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"下三通管","ico":"/open-symbols/thingsboard/bottom-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-centrifugal-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"离心泵","ico":"/open-symbols/thingsboard/centrifugal-pump.svg","viewBox":[0,0,400,400]},{"id":"tb-conical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"锥底储罐","ico":"/open-symbols/thingsboard/conical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-control-panel-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"控制面板(HP)","ico":"/open-symbols/thingsboard/control-panel-hp.svg","viewBox":[0,0,400,200]},{"id":"tb-cross-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"四通接头(HP)","ico":"/open-symbols/thingsboard/cross-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-cross-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"四通管道","ico":"/open-symbols/thingsboard/cross-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"卧式圆柱罐","ico":"/open-symbols/thingsboard/cylindrical-tank.svg","viewBox":[0,0,600,1000]},{"id":"tb-dynamic-horizontal-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平动态刻度尺(HP)","ico":"/open-symbols/thingsboard/dynamic-horizontal-scale-hp.svg","viewBox":[0,0,800,400]},{"id":"tb-dynamic-vertical-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直动态刻度尺(HP)","ico":"/open-symbols/thingsboard/dynamic-vertical-scale-hp.svg","viewBox":[0,0,400,800]},{"id":"tb-elevated-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"高位水箱","ico":"/open-symbols/thingsboard/elevated-tank.svg","viewBox":[0,0,1400,2000]},{"id":"tb-extra-long-horizontal-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"超长水平管","ico":"/open-symbols/thingsboard/extra-long-horizontal-pipe.svg","viewBox":[0,0,800,200]},{"id":"tb-extra-long-vertical-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"超长垂直管","ico":"/open-symbols/thingsboard/extra-long-vertical-pipe.svg","viewBox":[0,0,200,800]},{"id":"tb-filter-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"过滤器(HP)","ico":"/open-symbols/thingsboard/filter-hp.svg","viewBox":[0,0,200,400]},{"id":"tb-heat-pump-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"热泵(HP)","ico":"/open-symbols/thingsboard/heat-pump-hp.svg","viewBox":[0,0,800,600]},{"id":"tb-horizontal-ball-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平球阀","ico":"/open-symbols/thingsboard/horizontal-ball-valve.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平断口管","ico":"/open-symbols/thingsboard/horizontal-broken-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平连接管(HP)","ico":"/open-symbols/thingsboard/horizontal-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-inline-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平管道流量计","ico":"/open-symbols/thingsboard/horizontal-inline-flow-meter.svg","viewBox":[0,0,400,200]},{"id":"tb-horizontal-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平管道","ico":"/open-symbols/thingsboard/horizontal-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-tank-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"卧式储罐(HP)","ico":"/open-symbols/thingsboard/horizontal-tank-hp.svg","viewBox":[0,0,1000,600]},{"id":"tb-horizontal-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"卧式储罐","ico":"/open-symbols/thingsboard/horizontal-tank.svg","viewBox":[0,0,1000,600]},{"id":"tb-horizontal-valve-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平阀门(HP)","ico":"/open-symbols/thingsboard/horizontal-valve-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-horizontal-wheel-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水平手轮阀","ico":"/open-symbols/thingsboard/horizontal-wheel-valve.svg","viewBox":[0,0,400,200]},{"id":"tb-large-conical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型锥底罐","ico":"/open-symbols/thingsboard/large-conical-tank.svg","viewBox":[0,0,1000,1400]},{"id":"tb-large-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型圆柱罐","ico":"/open-symbols/thingsboard/large-cylindrical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-large-stand-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型立架圆柱罐","ico":"/open-symbols/thingsboard/large-stand-cylindrical-tank.svg","viewBox":[0,0,1000,1200]},{"id":"tb-large-stand-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型立架立罐","ico":"/open-symbols/thingsboard/large-stand-vertical-tank.svg","viewBox":[0,0,1000,1200]},{"id":"tb-large-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"大型立式储罐","ico":"/open-symbols/thingsboard/large-vertical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-leak-sensor","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"泄漏传感器","ico":"/open-symbols/thingsboard/leak-sensor.svg","viewBox":[0,0,100,100]},{"id":"tb-left-analog-water-level-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左侧模拟液位计","ico":"/open-symbols/thingsboard/left-analog-water-level-meter.svg","viewBox":[0,0,200,200]},{"id":"tb-left-bottom-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左下弯头接头(HP)","ico":"/open-symbols/thingsboard/left-bottom-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-left-bottom-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左下弯管","ico":"/open-symbols/thingsboard/left-bottom-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-left-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左排水管","ico":"/open-symbols/thingsboard/left-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-left-elbow-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左弯头排水管","ico":"/open-symbols/thingsboard/left-elbow-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-left-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左侧流量计","ico":"/open-symbols/thingsboard/left-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-left-heat-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左向热泵","ico":"/open-symbols/thingsboard/left-heat-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-left-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左向电机泵","ico":"/open-symbols/thingsboard/left-motor-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-left-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左三通接头(HP)","ico":"/open-symbols/thingsboard/left-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-left-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左三通管","ico":"/open-symbols/thingsboard/left-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-left-top-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左上弯头接头(HP)","ico":"/open-symbols/thingsboard/left-top-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-left-top-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"左上弯管","ico":"/open-symbols/thingsboard/left-top-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-long-bottom-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长底过滤器","ico":"/open-symbols/thingsboard/long-bottom-filter.svg","viewBox":[0,0,200,600]},{"id":"tb-long-horizontal-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长水平断口管","ico":"/open-symbols/thingsboard/long-horizontal-broken-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-long-horizontal-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长水平连接管(HP)","ico":"/open-symbols/thingsboard/long-horizontal-connector-hp.svg","viewBox":[0,0,400,200]},{"id":"tb-long-horizontal-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长水平管道","ico":"/open-symbols/thingsboard/long-horizontal-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-long-top-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长顶过滤器","ico":"/open-symbols/thingsboard/long-top-filter.svg","viewBox":[0,0,200,600]},{"id":"tb-long-vertical-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长垂直断口管","ico":"/open-symbols/thingsboard/long-vertical-broken-pipe.svg","viewBox":[0,0,200,400]},{"id":"tb-long-vertical-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长垂直连接管(HP)","ico":"/open-symbols/thingsboard/long-vertical-connector-hp.svg","viewBox":[0,0,200,400]},{"id":"tb-long-vertical-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"长垂直管道","ico":"/open-symbols/thingsboard/long-vertical-pipe.svg","viewBox":[0,0,200,400]},{"id":"tb-pool-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水池(HP)","ico":"/open-symbols/thingsboard/pool-hp.svg","viewBox":[0,0,2400,800]},{"id":"tb-pool","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水池","ico":"/open-symbols/thingsboard/pool.svg","viewBox":[0,0,2400,800]},{"id":"tb-pump-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"水泵(HP)","ico":"/open-symbols/thingsboard/pump-hp.svg","viewBox":[0,0,400,400]},{"id":"tb-right-analog-water-level-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右侧模拟液位计","ico":"/open-symbols/thingsboard/right-analog-water-level-meter.svg","viewBox":[0,0,200,200]},{"id":"tb-right-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右排水管","ico":"/open-symbols/thingsboard/right-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-right-elbow-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右弯头排水管","ico":"/open-symbols/thingsboard/right-elbow-drain-pipe.svg","viewBox":[0,0,400,200]},{"id":"tb-right-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右侧流量计","ico":"/open-symbols/thingsboard/right-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-right-heat-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右向热泵","ico":"/open-symbols/thingsboard/right-heat-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-right-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右向电机泵","ico":"/open-symbols/thingsboard/right-motor-pump.svg","viewBox":[0,0,800,600]},{"id":"tb-right-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右三通接头(HP)","ico":"/open-symbols/thingsboard/right-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-right-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右三通管","ico":"/open-symbols/thingsboard/right-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-sand-filter-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"砂滤器(HP)","ico":"/open-symbols/thingsboard/sand-filter-hp.svg","viewBox":[0,0,600,1000]},{"id":"tb-sand-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"砂滤器","ico":"/open-symbols/thingsboard/sand-filter.svg","viewBox":[0,0,600,1000]},{"id":"tb-short-bottom-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短底过滤器","ico":"/open-symbols/thingsboard/short-bottom-filter.svg","viewBox":[0,0,200,400]},{"id":"tb-short-left-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短左排水管","ico":"/open-symbols/thingsboard/short-left-drain-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-short-right-drain-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短右排水管","ico":"/open-symbols/thingsboard/short-right-drain-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-short-top-filter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"短顶过滤器","ico":"/open-symbols/thingsboard/short-top-filter.svg","viewBox":[0,0,200,400]},{"id":"tb-short-vertical-tank-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"矮立式储罐(HP)","ico":"/open-symbols/thingsboard/short-vertical-tank-hp.svg","viewBox":[0,0,600,600]},{"id":"tb-simple-horizontal-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"简洁水平刻度(HP)","ico":"/open-symbols/thingsboard/simple-horizontal-scale-hp.svg","viewBox":[0,0,800,400]},{"id":"tb-simple-vertical-scale-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"简洁垂直刻度(HP)","ico":"/open-symbols/thingsboard/simple-vertical-scale-hp.svg","viewBox":[0,0,400,800]},{"id":"tb-small-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型圆柱罐","ico":"/open-symbols/thingsboard/small-cylindrical-tank.svg","viewBox":[0,0,600,600]},{"id":"tb-small-left-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型左电机泵","ico":"/open-symbols/thingsboard/small-left-motor-pump.svg","viewBox":[0,0,600,400]},{"id":"tb-small-right-motor-pump","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型右电机泵","ico":"/open-symbols/thingsboard/small-right-motor-pump.svg","viewBox":[0,0,600,400]},{"id":"tb-small-spherical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"小型球罐","ico":"/open-symbols/thingsboard/small-spherical-tank.svg","viewBox":[0,0,600,600]},{"id":"tb-spherical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"球形储罐","ico":"/open-symbols/thingsboard/spherical-tank.svg","viewBox":[0,0,1000,1000]},{"id":"tb-stand-cylindrical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架圆柱罐","ico":"/open-symbols/thingsboard/stand-cylindrical-tank.svg","viewBox":[0,0,600,1200]},{"id":"tb-stand-horizontal-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架卧罐","ico":"/open-symbols/thingsboard/stand-horizontal-tank.svg","viewBox":[0,0,1000,800]},{"id":"tb-stand-vertical-short-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架矮立罐","ico":"/open-symbols/thingsboard/stand-vertical-short-tank.svg","viewBox":[0,0,800,800]},{"id":"tb-stand-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立架立罐","ico":"/open-symbols/thingsboard/stand-vertical-tank.svg","viewBox":[0,0,600,1200]},{"id":"tb-top-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"顶部流量计","ico":"/open-symbols/thingsboard/top-flow-meter.svg","viewBox":[0,0,400,400]},{"id":"tb-top-right-elbow-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右上弯头接头(HP)","ico":"/open-symbols/thingsboard/top-right-elbow-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-top-right-elbow-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"右上弯管","ico":"/open-symbols/thingsboard/top-right-elbow-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-top-tee-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"上三通接头(HP)","ico":"/open-symbols/thingsboard/top-tee-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-top-tee-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"上三通管","ico":"/open-symbols/thingsboard/top-tee-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-ball-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直球阀","ico":"/open-symbols/thingsboard/vertical-ball-valve.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-broken-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直断口管","ico":"/open-symbols/thingsboard/vertical-broken-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-connector-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直连接管(HP)","ico":"/open-symbols/thingsboard/vertical-connector-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-inline-flow-meter","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直管道流量计","ico":"/open-symbols/thingsboard/vertical-inline-flow-meter.svg","viewBox":[0,0,200,400]},{"id":"tb-vertical-pipe","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直管道","ico":"/open-symbols/thingsboard/vertical-pipe.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-short-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"矮立式储罐","ico":"/open-symbols/thingsboard/vertical-short-tank.svg","viewBox":[0,0,800,600]},{"id":"tb-vertical-tank-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立式储罐(HP)","ico":"/open-symbols/thingsboard/vertical-tank-hp.svg","viewBox":[0,0,600,1000]},{"id":"tb-vertical-tank","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"立式储罐","ico":"/open-symbols/thingsboard/vertical-tank.svg","viewBox":[0,0,600,1000]},{"id":"tb-vertical-valve-hp","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直阀门(HP)","ico":"/open-symbols/thingsboard/vertical-valve-hp.svg","viewBox":[0,0,200,200]},{"id":"tb-vertical-wheel-valve","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"垂直手轮阀","ico":"/open-symbols/thingsboard/vertical-wheel-valve.svg","viewBox":[0,0,200,400]},{"id":"tb-waterstop","sourceKey":"thingsboard","source":"ThingsBoard SCADA","title":"止水装置","ico":"/open-symbols/thingsboard/waterstop.svg","viewBox":[0,0,200,200]},{"id":"eq-im005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM005A","ico":"/open-symbols/equinor/im005a.svg","viewBox":[0,0,48,48]},{"id":"eq-im017a","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM017A","ico":"/open-symbols/equinor/im017a.svg","viewBox":[0,0,48,48]},{"id":"eq-im017b","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM017B","ico":"/open-symbols/equinor/im017b.svg","viewBox":[0,0,48,24]},{"id":"eq-im017c","sourceKey":"equinor","source":"Equinor 工程符号","title":"仪表/电机 IM017C","ico":"/open-symbols/equinor/im017c.svg","viewBox":[0,0,48,48]},{"id":"eq-lz009a","sourceKey":"equinor","source":"Equinor 工程符号","title":"液位测量 LZ009A","ico":"/open-symbols/equinor/lz009a.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0001","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0001","ico":"/open-symbols/equinor/nd0001.svg","viewBox":[0,0,72,24]},{"id":"eq-nd0002","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0002","ico":"/open-symbols/equinor/nd0002.svg","viewBox":[0,0,24,24]},{"id":"eq-nd0005","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0005","ico":"/open-symbols/equinor/nd0005.svg","viewBox":[0,0,168,96]},{"id":"eq-nd0005option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0005Option1","ico":"/open-symbols/equinor/nd0005option1.svg","viewBox":[0,0,168,96]},{"id":"eq-nd0011","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0011","ico":"/open-symbols/equinor/nd0011.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0011option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0011Option1","ico":"/open-symbols/equinor/nd0011option1.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0012","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0012","ico":"/open-symbols/equinor/nd0012.svg","viewBox":[0,0,48,24]},{"id":"eq-nd0012option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0012Option1","ico":"/open-symbols/equinor/nd0012option1.svg","viewBox":[0,0,48,24]},{"id":"eq-nd0014","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0014","ico":"/open-symbols/equinor/nd0014.svg","viewBox":[0,0,48,24]},{"id":"eq-nd0015","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0015","ico":"/open-symbols/equinor/nd0015.svg","viewBox":[0,0,24,96]},{"id":"eq-nd0016","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0016","ico":"/open-symbols/equinor/nd0016.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0020","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0020","ico":"/open-symbols/equinor/nd0020.svg","viewBox":[0,0,48,72]},{"id":"eq-nd0020option1","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0020Option1","ico":"/open-symbols/equinor/nd0020option1.svg","viewBox":[0,0,48,72]},{"id":"eq-nd0023","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0023","ico":"/open-symbols/equinor/nd0023.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0024","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0024","ico":"/open-symbols/equinor/nd0024.svg","viewBox":[0,0,48,48]},{"id":"eq-nd0025","sourceKey":"equinor","source":"Equinor 工程符号","title":"管件/节点 ND0025","ico":"/open-symbols/equinor/nd0025.svg","viewBox":[0,0,48,48]},{"id":"eq-pa007a","sourceKey":"equinor","source":"Equinor 工程符号","title":"执行器/驱动 PA007A","ico":"/open-symbols/equinor/pa007a.svg","viewBox":[0,0,24,48]},{"id":"eq-pa008a","sourceKey":"equinor","source":"Equinor 工程符号","title":"执行器/驱动 PA008A","ico":"/open-symbols/equinor/pa008a.svg","viewBox":[0,0,24,48]},{"id":"eq-pd001a","sourceKey":"equinor","source":"Equinor 工程符号","title":"阻尼/挡板 PD001A","ico":"/open-symbols/equinor/pd001a.svg","viewBox":[0,0,96,168]},{"id":"eq-pp001a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP001A","ico":"/open-symbols/equinor/pp001a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp002a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP002A","ico":"/open-symbols/equinor/pp002a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp003a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP003A","ico":"/open-symbols/equinor/pp003a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp004a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP004A","ico":"/open-symbols/equinor/pp004a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP005A","ico":"/open-symbols/equinor/pp005a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp006a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP006A","ico":"/open-symbols/equinor/pp006a.svg","viewBox":[0,0,96,96]},{"id":"eq-pp007a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺泵 PP007A","ico":"/open-symbols/equinor/pp007a.svg","viewBox":[0,0,96,96]},{"id":"eq-ps005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"过滤/分离器 PS005A","ico":"/open-symbols/equinor/ps005a.svg","viewBox":[0,0,24,24]},{"id":"eq-ps006a","sourceKey":"equinor","source":"Equinor 工程符号","title":"过滤/分离器 PS006A","ico":"/open-symbols/equinor/ps006a.svg","viewBox":[0,0,24,24]},{"id":"eq-ps007a","sourceKey":"equinor","source":"Equinor 工程符号","title":"过滤/分离器 PS007A","ico":"/open-symbols/equinor/ps007a.svg","viewBox":[0,0,24,24]},{"id":"eq-pt002a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT002A","ico":"/open-symbols/equinor/pt002a.svg","viewBox":[0,0,96,216]},{"id":"eq-pt002aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT002AOption1","ico":"/open-symbols/equinor/pt002aoption1.svg","viewBox":[0,0,96,216]},{"id":"eq-pt005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT005A","ico":"/open-symbols/equinor/pt005a.svg","viewBox":[0,0,96,144]},{"id":"eq-pt006a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺容器/罐 PT006A","ico":"/open-symbols/equinor/pt006a.svg","viewBox":[0,0,96,144]},{"id":"eq-pv005a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005A","ico":"/open-symbols/equinor/pv005a.svg","viewBox":[0,0,48,24]},{"id":"eq-pv005aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005AOption1","ico":"/open-symbols/equinor/pv005aoption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv005aumbrella","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005AUmbrella","ico":"/open-symbols/equinor/pv005aumbrella.svg","viewBox":[0,0,48,48]},{"id":"eq-pv005aumbrellaoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV005AUmbrellaOption1","ico":"/open-symbols/equinor/pv005aumbrellaoption1.svg","viewBox":[0,0,48,48]},{"id":"eq-pv007b","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV007B","ico":"/open-symbols/equinor/pv007b.svg","viewBox":[0,0,48,24]},{"id":"eq-pv007boption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV007BOption1","ico":"/open-symbols/equinor/pv007boption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv016a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV016A","ico":"/open-symbols/equinor/pv016a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv016aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV016AOption1","ico":"/open-symbols/equinor/pv016aoption1.svg","viewBox":[0,0,48,48]},{"id":"eq-pv018a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV018A","ico":"/open-symbols/equinor/pv018a.svg","viewBox":[0,0,48,24]},{"id":"eq-pv018aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV018AOption1","ico":"/open-symbols/equinor/pv018aoption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv019b","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV019B","ico":"/open-symbols/equinor/pv019b.svg","viewBox":[0,0,48,24]},{"id":"eq-pv019boption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV019BOption1","ico":"/open-symbols/equinor/pv019boption1.svg","viewBox":[0,0,48,24]},{"id":"eq-pv021a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV021A","ico":"/open-symbols/equinor/pv021a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv022a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV022A","ico":"/open-symbols/equinor/pv022a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv023a","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV023A","ico":"/open-symbols/equinor/pv023a.svg","viewBox":[0,0,48,48]},{"id":"eq-pv023aoption1","sourceKey":"equinor","source":"Equinor 工程符号","title":"工艺阀门 PV023AOption1","ico":"/open-symbols/equinor/pv023aoption1.svg","viewBox":[0,0,48,48]},{"id":"eq-stpl008","sourceKey":"equinor","source":"Equinor 工程符号","title":"工程符号 STPL008","ico":"/open-symbols/equinor/stpl008.svg","viewBox":[0,0,48,24]},{"id":"cs-column","sourceKey":"consigne","source":"Consigne P&ID","title":"精馏/吸收塔","ico":"/open-symbols/consigne/column.svg","viewBox":[0,0,48,48]},{"id":"cs-compressor","sourceKey":"consigne","source":"Consigne P&ID","title":"压缩机","ico":"/open-symbols/consigne/compressor.svg","viewBox":[0,0,48,48]},{"id":"cs-fan","sourceKey":"consigne","source":"Consigne P&ID","title":"风机","ico":"/open-symbols/consigne/fan.svg","viewBox":[0,0,48,48]},{"id":"cs-filter","sourceKey":"consigne","source":"Consigne P&ID","title":"过滤器","ico":"/open-symbols/consigne/filter.svg","viewBox":[0,0,48,48]},{"id":"cs-flange","sourceKey":"consigne","source":"Consigne P&ID","title":"法兰","ico":"/open-symbols/consigne/flange.svg","viewBox":[0,0,48,48]},{"id":"cs-heat-exchanger-plate","sourceKey":"consigne","source":"Consigne P&ID","title":"板式换热器","ico":"/open-symbols/consigne/heat-exchanger-plate.svg","viewBox":[0,0,48,48]},{"id":"cs-heat-exchanger","sourceKey":"consigne","source":"Consigne P&ID","title":"管壳换热器","ico":"/open-symbols/consigne/heat-exchanger.svg","viewBox":[0,0,48,48]},{"id":"cs-instrument-field","sourceKey":"consigne","source":"Consigne P&ID","title":"现场仪表","ico":"/open-symbols/consigne/instrument-field.svg","viewBox":[0,0,48,48]},{"id":"cs-line-electric","sourceKey":"consigne","source":"Consigne P&ID","title":"信号/电气线","ico":"/open-symbols/consigne/line-electric.svg","viewBox":[0,0,48,48]},{"id":"cs-line-process","sourceKey":"consigne","source":"Consigne P&ID","title":"工艺管线","ico":"/open-symbols/consigne/line-process.svg","viewBox":[0,0,48,48]},{"id":"cs-motor","sourceKey":"consigne","source":"Consigne P&ID","title":"电动机","ico":"/open-symbols/consigne/motor.svg","viewBox":[0,0,48,48]},{"id":"cs-pump-centrifugal","sourceKey":"consigne","source":"Consigne P&ID","title":"离心泵","ico":"/open-symbols/consigne/pump-centrifugal.svg","viewBox":[0,0,48,48]},{"id":"cs-pump-metering","sourceKey":"consigne","source":"Consigne P&ID","title":"计量泵","ico":"/open-symbols/consigne/pump-metering.svg","viewBox":[0,0,48,48]},{"id":"cs-reducer","sourceKey":"consigne","source":"Consigne P&ID","title":"异径管","ico":"/open-symbols/consigne/reducer.svg","viewBox":[0,0,48,48]},{"id":"cs-strainer-y","sourceKey":"consigne","source":"Consigne P&ID","title":"Y型过滤器","ico":"/open-symbols/consigne/strainer-y.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-ft","sourceKey":"consigne","source":"Consigne P&ID","title":"流量变送器(FT)","ico":"/open-symbols/consigne/tag-ft.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-lt","sourceKey":"consigne","source":"Consigne P&ID","title":"液位变送器(LT)","ico":"/open-symbols/consigne/tag-lt.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-pt","sourceKey":"consigne","source":"Consigne P&ID","title":"压力变送器(PT)","ico":"/open-symbols/consigne/tag-pt.svg","viewBox":[0,0,48,48]},{"id":"cs-tag-tt","sourceKey":"consigne","source":"Consigne P&ID","title":"温度变送器(TT)","ico":"/open-symbols/consigne/tag-tt.svg","viewBox":[0,0,48,48]},{"id":"cs-tank-horizontal","sourceKey":"consigne","source":"Consigne P&ID","title":"卧式储罐","ico":"/open-symbols/consigne/tank-horizontal.svg","viewBox":[0,0,48,48]},{"id":"cs-tank-open","sourceKey":"consigne","source":"Consigne P&ID","title":"敞口容器","ico":"/open-symbols/consigne/tank-open.svg","viewBox":[0,0,48,48]},{"id":"cs-tank-vertical","sourceKey":"consigne","source":"Consigne P&ID","title":"立式储罐","ico":"/open-symbols/consigne/tank-vertical.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-ball","sourceKey":"consigne","source":"Consigne P&ID","title":"球阀","ico":"/open-symbols/consigne/valve-ball.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-butterfly","sourceKey":"consigne","source":"Consigne P&ID","title":"蝶阀","ico":"/open-symbols/consigne/valve-butterfly.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-check","sourceKey":"consigne","source":"Consigne P&ID","title":"止回阀","ico":"/open-symbols/consigne/valve-check.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-control","sourceKey":"consigne","source":"Consigne P&ID","title":"调节阀","ico":"/open-symbols/consigne/valve-control.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-gate","sourceKey":"consigne","source":"Consigne P&ID","title":"闸阀","ico":"/open-symbols/consigne/valve-gate.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-globe","sourceKey":"consigne","source":"Consigne P&ID","title":"截止阀","ico":"/open-symbols/consigne/valve-globe.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-relief","sourceKey":"consigne","source":"Consigne P&ID","title":"安全泄压阀","ico":"/open-symbols/consigne/valve-relief.svg","viewBox":[0,0,48,48]},{"id":"cs-valve-three-way","sourceKey":"consigne","source":"Consigne P&ID","title":"三通阀","ico":"/open-symbols/consigne/valve-three-way.svg","viewBox":[0,0,48,48]}]');
function Nt(e) {
  return e ? e.startsWith("/") ? yt(e) : e : "";
}
const Kt = Et, Pt = Vt, it = new Map(Kt.map((e) => [e.name, e])), be = new Map(Pt.map((e) => [e.id, e])), Ce = /* @__PURE__ */ new Map(), xe = /* @__PURE__ */ new Map();
function Ao(e) {
  return be.get(e);
}
function Co(e) {
  return Ce.get(e);
}
function Zt(e) {
  const t = Ce.get(e);
  if (t) return Promise.resolve(t);
  const o = xe.get(e);
  if (o) return o;
  const r = be.get(e);
  if (!r) return Promise.reject(new Error("未知开源图元"));
  const c = fetch(Nt(r.ico)).then((f) => {
    if (!f.ok) throw new Error(`加载图元失败: ${r.title}`);
    return f.text();
  }).then((f) => (Ce.set(e, f), xe.delete(e), f)).catch((f) => {
    throw xe.delete(e), f;
  });
  return xe.set(e, c), c;
}
function So(e) {
  e.startsWith("open:") && Zt(e.slice(5)).catch(() => {
  });
}
function xo(e = "") {
  return e.startsWith("open:") ? be.get(e.slice(5))?.title : e.startsWith("svg-ext-open-") ? be.get(e.slice(13))?.title : it.get(e.replace(/^(svg-ext-|library:)/, ""))?.title;
}
const Ge = {
  border: "#3f4964",
  borderWidth: 11,
  pipe: "#e79180",
  pipeWidth: 6,
  content: "#dadada",
  contentWidth: 6,
  contentSpace: 20
};
function Bo(e, t, o) {
  const r = t === de.pipe ? "Pipe" : t === de.progress ? "HtmlProgress" : t === de.semaphore ? "HtmlSemaphore" : t === de.value ? "Value" : t.startsWith("svg-ext-ape-") ? "AnimProcEng" : t.startsWith("svg-ext-proceng-") ? "Proc-Eng" : "Shapes", c = { events: [], actions: [] };
  return r === "Pipe" && (c.options = { ...Ge }), r === "HtmlProgress" && (c.ranges = [{ type: "range", min: 0, max: 100, text: "%" }]), r === "HtmlSemaphore" && (c.ranges = [
    { type: "range", min: 0, max: 0, color: "#9baabd" },
    { type: "range", min: 1, max: 1, color: "#16a37c" }
  ]), { id: e, type: t, label: r, name: o, property: c };
}
function qo(e) {
  if (e.startsWith("library:")) {
    const t = it.get(e.slice(8));
    if (!t) throw new Error("未知图形");
    return {
      type: "svg-ext-" + t.name,
      attr: { id: ue("SHE_"), fill: "#dce8ff", stroke: "#254465", "stroke-width": 1.5, "stroke-linejoin": "round" },
      parts: t.content.map((o) => ({
        element: o.type,
        attr: { ...o.attr, id: ue(o.id + "SHE_") }
      }))
    };
  }
  if (e === "pipe") {
    const t = ue("PIE_"), o = Ge, r = { d: "M0 0 H160", fill: "none", "stroke-linejoin": "round" };
    return { type: de.pipe, attr: { id: t }, parts: [
      { element: "path", attr: { ...r, id: "b" + t, stroke: o.border, "stroke-width": o.borderWidth } },
      { element: "path", attr: { ...r, id: "p" + t, stroke: o.pipe, "stroke-width": o.pipeWidth } },
      { element: "path", attr: { ...r, id: "c" + t, stroke: o.content, "stroke-width": o.contentWidth, "stroke-dasharray": "20 20" } }
    ] };
  }
  if (e === "progress") {
    const t = ue("GXP_");
    return { type: de.progress, attr: { id: t }, parts: [
      { element: "rect", attr: { id: "A-" + t, x: 0, y: 0, width: 30, height: 128, fill: "#dde5ee" } },
      { element: "rect", attr: { id: "B-" + t, x: 0, y: 64, width: 30, height: 64, fill: "#2459ca" } },
      { element: "text", attr: { id: "V-" + t, x: 38, y: 70, "font-size": 14, fill: "#172a46" }, text: "50 %" }
    ] };
  }
  return e === "semaphore" ? {
    type: de.semaphore,
    attr: { id: ue("GSE_") },
    parts: [{ element: "ellipse", attr: { id: ue("GSE_"), cx: 15, cy: 15, rx: 14, ry: 14, stroke: "#254465", "stroke-width": 2, fill: "#16a37c" } }]
  } : { ...kt(e), attr: { id: ue("ctl_") } };
}
function To(e, t) {
  be.set(e.id, e), Ce.set(e.id, t);
}
function ko(e) {
  e.startsWith("custom-") && (be.delete(e), Ce.delete(e));
}
const De = [
  { value: "Filter", label: "过滤 (Filter)", aliases: ["0", "filter", "过滤"] },
  { value: "Backwash", label: "反洗 (Backwash)", aliases: ["1", "backwash", "反洗"] },
  { value: "Rinse", label: "正洗 (Rinse)", aliases: ["2", "rinse", "正洗"] },
  { value: "Waste", label: "排污 (Waste)", aliases: ["3", "waste", "排污"] },
  { value: "Recirculate", label: "循环 (Recirculate)", aliases: ["4", "recirculate", "循环"] },
  { value: "Closed", label: "关闭 (Closed)", aliases: ["5", "closed", "off", "关闭"] }
], Ft = [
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
  ].map(([e, t, o, r]) => ({
    id: e,
    category: "tank",
    hasValueText: !0,
    hasUnitText: !1,
    hasLevel: !0,
    hasFluid: !1,
    defaultUnit: "%",
    defaultMin: 0,
    defaultMax: 100,
    tank: { rectBottom: t, tick0: o, tick100: r }
  })),
  // 4 HP Tanks & Pools
  ...[
    ["tb-horizontal-tank-hp", 596, 596.5, 3.5],
    ["tb-pool-hp", 798, 796.5, 3.5],
    ["tb-short-vertical-tank-hp", 596, 596.5, 2.5],
    ["tb-vertical-tank-hp", 995, 996.5, 3.5]
  ].map(([e, t, o, r]) => ({
    id: e,
    category: "tank",
    hasValueText: !1,
    hasUnitText: !1,
    hasLevel: !0,
    hasFluid: !1,
    hasAlarmBadges: !0,
    defaultMin: 0,
    defaultMax: 100,
    tank: { rectBottom: t, tick0: o, tick100: r }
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
    modes: De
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
    modes: De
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
], Ht = new Map(Ft.map((e) => [e.id, e]));
function _e(e) {
  if (!e) return;
  const t = e.startsWith("svg-ext-open-") ? e.slice(13) : e;
  return Ht.get(t);
}
function Z(e, t) {
  if (!e) return;
  const o = e.querySelector("tspan") ?? e;
  o.textContent = t;
}
function Be(e, t) {
  if (e == null) return "—";
  let o = String(typeof e == "boolean" ? Number(e) : e);
  const r = Number(typeof e == "boolean" ? e : o), c = Number(t);
  return t != null && t !== "" && o.trim() && Number.isFinite(r) && Number.isInteger(c) && c >= 0 && c <= 20 && (o = r.toFixed(c)), o;
}
const It = /* @__PURE__ */ new Set([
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
]), zt = /* @__PURE__ */ new Set([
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
function $(e) {
  if (e == null || e === "") return null;
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e !== 0 : null;
  const t = String(e).trim().toLowerCase();
  if (!t) return null;
  if (It.has(t)) return !0;
  if (zt.has(t)) return !1;
  const o = Number(t);
  return Number.isFinite(o) ? o !== 0 : null;
}
function ne(e) {
  if (e == null || e === "" || e === !1 || e === 0) return "none";
  if (e === !0 || e === 1) return "critical";
  const t = String(e).trim().toLowerCase();
  if (!t || t === "0" || t === "false" || t === "none" || t === "ok" || t === "normal") return "none";
  if (t === "2" || t === "warning" || t === "warn" || t === "minor" || t === "yellow" || t === "amber")
    return "warning";
  if (t === "1" || t === "true" || t === "critical" || t === "error" || t === "alarm" || t === "red")
    return "critical";
  const o = Number(t);
  return Number.isFinite(o) && o !== 0 ? "critical" : "none";
}
function Re(e) {
  if (e == null || e === "") return null;
  const t = String(e).trim().toLowerCase();
  if (!t) return null;
  for (const o of De)
    if (o.value.toLowerCase() === t || o.aliases?.some((r) => r.toLowerCase() === t))
      return o.value;
  return null;
}
function Ot(e) {
  const t = Array.from(e.querySelectorAll("g")), o = t.find((l) => (l.getAttribute("fill") ?? "").trim().toLowerCase() === "#d12730") ?? null, r = t.find((l) => (l.getAttribute("fill") ?? "").trim().toLowerCase() === "#faa405") ?? null, c = o?.style.display ?? "", f = r?.style.display ?? "";
  function L(l) {
    const m = ne(l);
    o && (o.style.display = m === "critical" ? "" : "none"), r && (r.style.display = m === "warning" ? "" : "none");
  }
  function u() {
    o && (o.style.display = c), r && (r.style.display = f);
  }
  return { update: L, restoreDom: u };
}
function qe(e, t, o) {
  const r = e?.style.transformBox ?? "", c = e?.style.transformOrigin ?? "";
  let f = null;
  function L(m, a = 1200) {
    if (!e) return;
    const s = Math.max(200, a || 1200);
    if (m) {
      e.style.transformBox = "view-box", e.style.transformOrigin = `${t}px ${o}px`;
      const p = String(s);
      if (f?.signature !== p) {
        f?.animation.cancel();
        const n = e.animate(
          [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
          { duration: s, iterations: 1 / 0 }
        );
        f = { signature: p, animation: n };
      }
    } else f && (f.animation.cancel(), f = null);
  }
  function u() {
    e && (e.style.transformBox = r, e.style.transformOrigin = c);
  }
  function l() {
    f?.animation.cancel(), f = null, u();
  }
  return { update: L, restoreDom: u, dispose: l };
}
const rt = 40;
function Gt(e, t) {
  if (!t) return null;
  const o = t.trim().match(/^url\(#([^)]+)\)$/);
  if (!o) return null;
  const r = e.querySelector("#" + CSS.escape(o[1]));
  if (!r || r.localName !== "pattern") return null;
  const c = r.querySelector("rect");
  if (!(c instanceof SVGElement)) return null;
  const f = Number(r.getAttribute("width")) || 172, u = (r.getAttribute("patternTransform") ?? "").match(/scale\(\s*([+-]?\d*\.?\d+)/i), l = u && Math.abs(Number(u[1])) || 1;
  return { patternWidth: f, patternScale: l, innerRect: c };
}
function _t(e, t, o, r) {
  const f = e.ownerSVGElement?.getScreenCTM(), L = t instanceof SVGGraphicsElement ? t.getScreenCTM() : null;
  if (f && L)
    try {
      const u = f.inverse().multiply(L), l = Math.hypot(u.a * o, u.b * o) * r;
      if (Number.isFinite(l) && l > 0.5) return l;
    } catch {
    }
  return rt;
}
function Ze(e, t, o) {
  return !Number.isFinite(e) || t === o ? 0 : Math.max(0, Math.min(1, (e - t) / (o - t)));
}
function Fe(e, t) {
  const o = e.min !== void 0 && Number.isFinite(e.min) ? e.min : t.defaultMin ?? 0, r = e.max !== void 0 && Number.isFinite(e.max) ? e.max : t.defaultMax ?? 100;
  return { min: o, max: r };
}
function $t(e) {
  const t = Array.from(e.querySelectorAll("rect, path")).filter(
    (a) => a instanceof SVGElement && !a.closest("defs")
  ), o = e.firstElementChild, r = (a) => {
    const s = a.parentElement;
    return s instanceof SVGElement && s !== e && s !== o && s.style.display === "none" && a.style.display !== "none" ? s : a;
  }, c = [], f = [];
  for (const a of t) {
    const s = (a.getAttribute("fill") ?? "").trim();
    if (s.toLowerCase() === "#1ec1f4") {
      const n = r(a);
      c.push({
        node: a,
        visTarget: n,
        origDisplay: n.style.display ?? "",
        origFill: a.style.getPropertyValue("fill") || s || "#1ec1f4",
        origFillStyle: a.style.getPropertyValue("fill") ?? ""
      });
      continue;
    }
    const p = Gt(e, s);
    if (p) {
      const n = r(a);
      f.push({
        host: a,
        visTarget: n,
        origDisplay: n.style.display ?? "",
        patternWidth: p.patternWidth,
        patternScale: p.patternScale,
        innerRect: p.innerRect
      });
    }
  }
  const L = /* @__PURE__ */ new Map();
  function u(a) {
    const s = Number(a.raw), p = a.flowMotion || "";
    let n = 0;
    p === "clockwise" ? n = 1 : p === "anticlockwise" ? n = -1 : p === "stop" || p === "hidecontent" ? n = 0 : a.raw !== void 0 && a.raw !== null && a.raw !== "" && Number.isFinite(s) && (n = s > 0 ? 1 : s < 0 ? -1 : 0);
    let i = !1;
    p === "hidecontent" ? i = !1 : p === "clockwise" || p === "anticlockwise" ? i = !0 : p === "stop" ? i = a.raw !== void 0 && a.raw !== null && a.raw !== "" && Number.isFinite(s) && s !== 0 : i = a.raw !== void 0 && a.raw !== null && a.raw !== "" && Number.isFinite(s) && Math.abs(s) > 0;
    for (const g of c)
      g.visTarget.style.display = i ? "" : "none", g.node.style.fill = a.color || g.origFill;
    for (const g of f)
      g.visTarget.style.display = i ? "" : "none";
    const y = Math.max(100, a.flowSpeed || 1200);
    for (const g of f)
      if (n !== 0 && i) {
        const d = _t(e, g.host, g.patternWidth, g.patternScale), b = Math.max(100, Math.round(d / rt * y)), w = `${n}:${b}:${g.patternWidth}`, N = L.get(g.innerRect);
        if (N?.signature !== w) {
          N?.animation.cancel();
          const K = g.innerRect.animate(
            [{ transform: "translateX(0px)" }, { transform: `translateX(${n * g.patternWidth}px)` }],
            { duration: b, iterations: 1 / 0 }
          );
          L.set(g.innerRect, { signature: w, animation: K });
        }
      } else {
        const d = L.get(g.innerRect);
        d && (d.animation.cancel(), L.delete(g.innerRect));
      }
  }
  function l() {
    for (const a of c)
      a.visTarget.style.display = a.origDisplay, a.node.style.fill = a.origFillStyle;
    for (const a of f)
      a.visTarget.style.display = a.origDisplay;
  }
  function m() {
    for (const a of L.values()) a.animation.cancel();
    L.clear(), l();
  }
  return { updateFluid: u, restoreFluidDom: l, disposeFluid: m };
}
function Ut(e, t) {
  const o = _e(t ?? e.getAttribute("type") ?? void 0);
  if (!o) return null;
  const r = o.hasAlarmBadges ? Ot(e) : null;
  if (o.category === "flow-meter" || o.category === "pipe") {
    const u = o.category === "flow-meter" ? Array.from(e.querySelectorAll("text")) : [], l = u[0] ?? null, m = u[1] ?? null, a = l?.textContent ?? "", s = m?.textContent ?? "", { updateFluid: p, restoreFluidDom: n, disposeFluid: i } = $t(e), y = () => {
      o.category === "flow-meter" && (l && Z(l, a), m && Z(m, s)), n();
    };
    return {
      meta: o,
      update(g) {
        o.category === "flow-meter" && (g.raw !== void 0 && g.raw !== null && g.raw !== "" ? Z(l, Be(g.raw, g.digits)) : l && Z(l, a), m && Z(m, g.unit != null && g.unit !== "" ? g.unit : s)), p(g);
      },
      restoreDom: y,
      dispose() {
        i(), y();
      }
    };
  }
  if (o.category === "tank") {
    const u = Array.from(e.querySelectorAll("rect")).filter(
      (y) => (y.getAttribute("transform") ?? "").replace(/\s+/g, "") === "scale(1,-1)"
    ), l = u.find((y) => !(y.getAttribute("fill") ?? "").startsWith("url(")) ?? null, m = l?.style.getPropertyValue("fill") || l?.getAttribute("fill") || "#1ec1f4", a = l?.style.getPropertyValue("fill") ?? "", s = u.map((y) => y.getAttribute("height") ?? ""), p = o.hasValueText ? e.querySelector("text") : null, n = p?.textContent ?? "", i = () => {
      l && (l.style.fill = a), u.forEach((y, g) => y.setAttribute("height", s[g])), p && Z(p, n), r?.restoreDom();
    };
    return {
      meta: o,
      update(y) {
        if (r?.update(y.alarm), l && (l.style.fill = y.color || m), y.raw === void 0 || y.raw === null || y.raw === "") {
          u.forEach((A, D) => A.setAttribute("height", s[D])), p && Z(p, n);
          return;
        }
        const g = Number(y.raw), { min: d, max: b } = Fe(y, o), w = Ze(g, d, b), { rectBottom: N, tick0: K, tick100: j } = o.tank, z = w <= 0 ? 0 : Math.max(0, Math.round((N - (K - w * (K - j))) * 100) / 100);
        for (const A of u)
          A.setAttribute("height", String(z));
        if (p) {
          const A = Be(y.raw, y.digits), D = y.unit != null && y.unit !== "" ? y.unit : d === 0 && b === 100 ? "%" : "";
          Z(p, D ? `${A} ${D}` : A);
        }
      },
      restoreDom: i,
      dispose: i
    };
  }
  if (o.category === "scale") {
    const u = e.firstElementChild ?? e, l = Array.from(u.children).filter(
      (M) => M.localName === "g" && (M.getAttribute("transform") ?? "").startsWith("translate(") && !/display\s*:\s*none/i.test(M.getAttribute("style") ?? "")
    ), m = l.find((M) => M.querySelector("text")) ?? null, a = l.find((M) => !M.querySelector("text") && M.querySelector("path")) ?? null, s = m?.querySelector("text") ?? null, p = a?.querySelector("path") ?? null, n = p?.style.getPropertyValue("fill") || p?.getAttribute("fill") || "#666", i = p?.style.getPropertyValue("fill") ?? "", y = a?.getAttribute("transform") ?? "", g = m?.getAttribute("transform") ?? "", d = s?.textContent ?? "", b = Array.from(u.children).filter((M) => M.localName === "text"), w = b[0] ?? null, N = b[1] ?? null, K = w?.textContent ?? "", j = N?.textContent ?? "", z = Array.from(u.children).find(
      (M) => M instanceof SVGElement && M.localName === "g" && M.querySelectorAll("text").length >= 2
    ) ?? null, A = z ? Array.from(z.querySelectorAll("text")) : [], D = z?.style.display ?? "", Q = A[0]?.textContent ?? "", _ = A[1]?.textContent ?? "", ee = () => {
      p && (p.style.fill = i), a && a.setAttribute("transform", y), m && m.setAttribute("transform", g), s && Z(s, d), w && Z(w, K), N && Z(N, j), z && (z.style.display = D), A[0] && Z(A[0], Q), A[1] && Z(A[1], _);
    };
    return {
      meta: o,
      update(M) {
        p && (p.style.fill = M.color || n), w && Z(w, M.title ? M.title : K), N && Z(N, M.unit != null && M.unit !== "" ? M.unit : j);
        const G = M.raw !== void 0 && M.raw !== null && M.raw !== "", X = M.min !== void 0 || M.max !== void 0, { min: F, max: Y } = Fe(M, o);
        if (z && (G || X ? (z.style.display = "", o.scale.axis === "y" ? (A[0] && Z(A[0], String(Y)), A[1] && Z(A[1], String(F))) : (A[0] && Z(A[0], String(F)), A[1] && Z(A[1], String(Y)))) : (z.style.display = D, A[0] && Z(A[0], Q), A[1] && Z(A[1], _))), !G) {
          a && a.setAttribute("transform", y), m && m.setAttribute("transform", g), s && Z(s, d);
          return;
        }
        const J = Number(M.raw), ae = Ze(J, F, Y), ie = Math.round(ae * o.scale.span * 100) / 100, v = o.scale.axis === "x" ? `translate(${ie})` : `translate(0,${-ie})`;
        a && a.setAttribute("transform", v), m && m.setAttribute("transform", v), Z(s, Be(M.raw, M.digits));
      },
      restoreDom: ee,
      dispose: ee
    };
  }
  if (o.category === "heat-pump") {
    const u = e.firstElementChild ?? e, l = e.querySelector("text"), m = l?.textContent ?? "", a = Number.parseFloat(m), s = Number.isFinite(a) ? a : 27;
    let p = null, n = null, i = null, y = null, g = "", d = null, b = "", w = null, N = "", K;
    if (o.hpStyle) {
      const A = Array.from(u.children).filter(
        (D) => D instanceof SVGElement && D.localName === "g" && !D.getAttribute("fill") && !/display\s*:\s*none/i.test(D.getAttribute("style") ?? "") && D.querySelectorAll("path").length === 3
      );
      p = A[0] ?? null, n = A[1] ?? null, y = Array.from(u.children).find(
        (D) => D instanceof SVGElement && D.localName === "g" && (D.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, g = y?.style.getPropertyValue("fill") ?? "", d = e.querySelector("g[clip-path]"), K = qe(d, 542, 284);
    } else {
      const A = Array.from(u.children).filter(
        (D) => D instanceof SVGElement && D.localName === "g" && !!D.querySelector('path[fill="#647484" i]')
      );
      p = A[0] ?? null, n = A[1] ?? null, d = e.querySelector('g[fill="#1c943e" i]'), b = d?.style.getPropertyValue("fill") ?? "", w = e.querySelector('path[fill="#1c943e" i]'), N = w?.style.getPropertyValue("fill") ?? "", i = w?.parentElement instanceof SVGElement ? w.parentElement : null, K = qe(d, 180, 180.2);
    }
    const j = () => {
      l && Z(l, m), y && (y.style.fill = g), d && (d.style.fill = b), w && (w.style.fill = N), r?.restoreDom(), K.restoreDom();
    }, z = [];
    return p && z.push({
      el: p,
      label: "升温 (+1)",
      actionName: "tb-step-up",
      channel: "value",
      resolveNext: (A) => {
        const D = Number(A);
        return (Number.isFinite(D) && A !== "" && A !== void 0 && A !== null ? D : s) + 1;
      }
    }), n && z.push({
      el: n,
      label: "降温 (-1)",
      actionName: "tb-step-down",
      channel: "value",
      resolveNext: (A) => {
        const D = Number(A);
        return (Number.isFinite(D) && A !== "" && A !== void 0 && A !== null ? D : s) - 1;
      }
    }), i && z.push({
      el: i,
      label: "切换电源开关",
      actionName: "tb-power",
      channel: "power",
      resolveNext: (A) => $(A) === !1 ? 1 : 0
    }), {
      meta: o,
      update(A) {
        if (r?.update(A.alarm), A.raw === void 0 || A.raw === null || A.raw === "")
          l && Z(l, m);
        else {
          const Q = Be(A.raw, A.digits);
          Z(l, A.unit != null && A.unit !== "" ? `${Q} ${A.unit}` : Q);
        }
        const D = $(A.power);
        if (o.hpStyle)
          y && (D === null && !A.rangeColor ? y.style.fill = g : y.style.fill = A.rangeColor || (D === !1 ? "#999999" : "#ffffff"));
        else {
          const Q = ne(A.alarm);
          let _ = null;
          Q === "critical" ? _ = A.alarmColor || "#d12730" : Q === "warning" ? _ = "#faa405" : A.rangeColor ? _ = A.rangeColor : D === !1 ? _ = "#9baabd" : D === !0 && (_ = "#1c943e"), d && (d.style.fill = _ ?? b), w && (w.style.fill = _ ?? N);
        }
        K.update(D === !0 && A.flowMotion !== "stop", A.flowSpeed);
      },
      restoreDom: j,
      dispose() {
        K.dispose(), j();
      },
      getInteractiveTargets: () => z
    };
  }
  if (o.category === "analog-meter") {
    const u = e.querySelector("text"), l = u?.textContent ?? "", m = Array.from(e.querySelectorAll("g")).find(
      (d) => /display\s*:\s*none/i.test(d.getAttribute("style") ?? "")
    ) ?? null, a = m?.style.display ?? "", s = Array.from(e.querySelectorAll("g")).find(
      (d) => /^rotate\(/.test(d.getAttribute("transform") ?? "")
    ) ?? null, p = s?.querySelector("path") ?? null, n = p?.style.getPropertyValue("fill") || p?.getAttribute("fill") || "#f46005", i = p?.style.getPropertyValue("fill") ?? "", y = s?.getAttribute("transform") ?? "", g = () => {
      u && Z(u, l), m && (m.style.display = a), p && (p.style.fill = i), s && s.setAttribute("transform", y);
    };
    return {
      meta: o,
      update(d) {
        u && Z(u, d.title ? d.title : l);
        const b = ne(d.alarm);
        if (m && (m.style.display = b !== "none" ? "" : a), p) {
          const ee = b === "critical" ? d.alarmColor || "#d12730" : b === "warning" ? "#faa405" : null;
          p.style.fill = ee || d.color || n;
        }
        if (d.raw === void 0 || d.raw === null || d.raw === "") {
          s && s.setAttribute("transform", y);
          return;
        }
        if (!s) return;
        const w = Number(d.raw), { min: N, max: K } = Fe(d, o), j = Ze(w, N, K), { cx: z, cy: A, minAngle: D, maxAngle: Q } = o.needle, _ = Math.round((D + j * (Q - D)) * 100) / 100;
        s.setAttribute("transform", `rotate(${_},${z},${A})`);
      },
      restoreDom: g,
      dispose: g
    };
  }
  if (o.category === "sand-filter") {
    const u = new Set(De.map((n) => n.value.toLowerCase())), l = Array.from(e.querySelectorAll("g")).find((n) => {
      const i = Array.from(n.children).filter((y) => y.localName === "g");
      return i.length >= 6 && i.some((y) => u.has((y.querySelector("text")?.textContent ?? "").trim().toLowerCase()));
    }), m = l ? Array.from(l.children).filter((n) => n instanceof SVGElement && n.localName === "g").map((n) => {
      const i = n.querySelector("text"), y = (i?.textContent ?? "").trim(), g = Re(y) ?? y, d = n.querySelector("rect, path"), b = n.querySelector("path[stroke]"), w = n.querySelector("circle");
      return {
        mode: g,
        btnEl: n,
        bgEl: d,
        borderEl: b,
        dotEl: w,
        textEl: i instanceof SVGElement ? i : null,
        origBgFill: d?.style.getPropertyValue("fill") ?? "",
        origBorderStroke: b?.style.getPropertyValue("stroke") ?? "",
        origBorderOp: b?.style.getPropertyValue("strokeOpacity") ?? "",
        origDotFill: w?.style.getPropertyValue("fill") ?? "",
        origDotOp: w?.style.getPropertyValue("fillOpacity") ?? "",
        origTextFill: i instanceof SVGElement ? i.style.getPropertyValue("fill") ?? "" : "",
        initiallyActive: (b?.getAttribute("stroke") ?? "").trim().toLowerCase() === "#198038"
      };
    }) : [], a = () => {
      for (const n of m)
        n.bgEl && (n.bgEl.style.fill = n.origBgFill), n.borderEl && (n.borderEl.style.stroke = n.origBorderStroke, n.borderEl.style.strokeOpacity = n.origBorderOp), n.dotEl && (n.dotEl.style.fill = n.origDotFill, n.dotEl.style.fillOpacity = n.origDotOp), n.textEl && (n.textEl.style.fill = n.origTextFill);
    }, s = () => {
      a(), r?.restoreDom();
    }, p = m.map((n) => ({
      el: n.btnEl,
      label: `切换模式 ${n.mode}`,
      actionName: "tb-mode",
      resolveNext: () => n.mode
    }));
    return {
      meta: o,
      update(n) {
        r?.update(n.alarm);
        const i = ne(n.alarm), y = Re(n.raw);
        if (!y) {
          if (a(), !o.hpStyle && i !== "none") {
            const g = i === "critical" ? n.alarmColor || "#d12730" : "#faa405";
            for (const d of m)
              d.initiallyActive && (d.borderEl && (d.borderEl.style.stroke = g), d.dotEl && (d.dotEl.style.fill = g));
          }
          return;
        }
        if (o.hpStyle) {
          const g = n.rangeColor || "#999999";
          for (const d of m)
            d.bgEl && (d.bgEl.style.fill = d.mode === y ? g : "#ffffff");
        } else {
          const g = i === "critical" ? n.alarmColor || "#d12730" : i === "warning" ? "#faa405" : n.rangeColor || "#198038";
          for (const d of m) {
            const b = d.mode === y;
            d.borderEl && (d.borderEl.style.stroke = b ? g : "#000", d.borderEl.style.strokeOpacity = b ? "1" : ".12"), d.dotEl && (d.dotEl.style.fill = b ? g : "#000", d.dotEl.style.fillOpacity = b ? "1" : ".12"), d.textEl && (d.textEl.style.fill = b ? "#000000" : "#727272");
          }
        }
      },
      restoreDom: s,
      dispose: s,
      getInteractiveTargets: () => p
    };
  }
  if (o.category === "control-panel") {
    const u = e.firstElementChild ?? e, l = Array.from(u.children).find((w) => w.localName === "text") ?? null, m = l?.textContent ?? "", a = Array.from(u.children).filter((w) => w instanceof SVGElement && w.localName === "g"), s = a.find((w) => (w.querySelector("text")?.textContent ?? "").trim().toLowerCase() === "on") ?? null, p = a.find((w) => (w.querySelector("text")?.textContent ?? "").trim().toLowerCase() === "off") ?? null, n = s?.querySelector("rect") ?? null, i = p?.querySelector("rect") ?? null, y = n instanceof SVGElement ? n.style.getPropertyValue("fill") ?? "" : "", g = i instanceof SVGElement ? i.style.getPropertyValue("fill") ?? "" : "", d = () => {
      l && Z(l, m), n instanceof SVGElement && (n.style.fill = y), i instanceof SVGElement && (i.style.fill = g);
    }, b = [];
    return s && b.push({ el: s, label: "开启 (On)", actionName: "tb-switch", resolveNext: () => 1 }), p && b.push({ el: p, label: "关闭 (Off)", actionName: "tb-switch", resolveNext: () => 0 }), {
      meta: o,
      update(w) {
        l && Z(l, w.title ? w.title : m);
        const N = $(w.raw);
        if (N === null) {
          n instanceof SVGElement && (n.style.fill = y), i instanceof SVGElement && (i.style.fill = g);
          return;
        }
        const K = w.rangeColor || "#999999";
        n instanceof SVGElement && (n.style.fill = N ? K : "#dedede"), i instanceof SVGElement && (i.style.fill = N ? "#dedede" : K);
      },
      restoreDom: d,
      dispose: d,
      getInteractiveTargets: () => b
    };
  }
  if (o.category === "valve") {
    const u = e.firstElementChild ?? e, l = o.valveVariant;
    if (l === "hp") {
      const i = Array.from(u.children).find(
        (b) => b instanceof SVGElement && b.localName === "g" && (b.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, y = i ? Array.from(i.querySelectorAll("path")).filter(
        (b) => (b.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) : [], g = [
        ...i ? [{ node: i, origFill: i.style.getPropertyValue("fill") ?? "" }] : [],
        ...y.map((b) => ({ node: b, origFill: b.style.getPropertyValue("fill") ?? "" }))
      ], d = () => {
        for (const b of g) b.node.style.fill = b.origFill;
        r?.restoreDom();
      };
      return {
        meta: o,
        update(b) {
          r?.update(b.alarm);
          const w = $(b.raw);
          if (w === null && !b.rangeColor) {
            for (const K of g) K.node.style.fill = K.origFill;
            return;
          }
          const N = b.rangeColor || (w === !1 ? "#999999" : "#ffffff");
          for (const K of g) K.node.style.fill = N;
        },
        restoreDom: d,
        dispose: d,
        getInteractiveTargets: () => [{
          el: e,
          label: "切换阀门开关",
          actionName: "tb-switch",
          resolveNext: (b) => $(b) === !1 ? 1 : 0
        }]
      };
    }
    const m = Array.from(e.querySelectorAll("path, circle, rect")).filter(
      (i) => i instanceof SVGElement && !i.closest("defs") && (i.getAttribute("fill") ?? "").trim().toLowerCase() === "#1c943e"
    ).map((i) => ({ node: i, origFill: i.style.getPropertyValue("fill") ?? "" }));
    let a = null, s = null;
    l === "ball-h" || l === "ball-v" ? (a = Array.from(u.children).find(
      (i) => i instanceof SVGElement && i.localName === "g" && !i.getAttribute("filter") && Array.from(i.querySelectorAll("path")).some((y) => (y.getAttribute("fill") ?? "").trim().startsWith("url("))
    ) ?? null, s = [100, 100, 90]) : (l === "wheel-h" || l === "wheel-v") && (a = Array.from(u.children).find(
      (i) => i instanceof SVGElement && i.localName === "g" && !i.getAttribute("filter") && i.querySelectorAll("path").length >= 4
    ) ?? null, s = l === "wheel-h" ? [200, 100, 45] : [100, 200, 45]);
    const p = a?.getAttribute("transform") ?? "", n = () => {
      for (const i of m) i.node.style.fill = i.origFill;
      a && (p ? a.setAttribute("transform", p) : a.removeAttribute("transform"));
    };
    return {
      meta: o,
      update(i) {
        const y = ne(i.alarm), g = $(i.raw);
        let d = null;
        y === "critical" ? d = i.alarmColor || "#d12730" : y === "warning" ? d = "#faa405" : i.rangeColor ? d = i.rangeColor : g === !1 ? d = "#9baabd" : g === !0 && (d = "#1c943e");
        for (const b of m)
          b.node.style.fill = d ?? b.origFill;
        if (a && s)
          if (g === !1) {
            const [b, w, N] = s, K = `rotate(${N},${b},${w})`;
            a.setAttribute("transform", p ? `${p} ${K}` : K);
          } else p ? a.setAttribute("transform", p) : a.removeAttribute("transform");
      },
      restoreDom: n,
      dispose: n,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换阀门开关",
        actionName: "tb-switch",
        resolveNext: (i) => $(i) === !1 ? 1 : 0
      }]
    };
  }
  if (o.category === "pump") {
    const u = e.firstElementChild ?? e, l = o.pumpVariant;
    if (l === "hp") {
      const i = Array.from(u.children).find(
        (w) => w instanceof SVGElement && w.localName === "g" && (w.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, y = i?.style.getPropertyValue("fill") ?? "", g = e.querySelector("g[clip-path]"), d = qe(g, 186.72, 187.12), b = () => {
        i && (i.style.fill = y), r?.restoreDom(), d.restoreDom();
      };
      return {
        meta: o,
        update(w) {
          r?.update(w.alarm);
          const N = $(w.raw);
          i && (N === null && !w.rangeColor ? i.style.fill = y : i.style.fill = w.rangeColor || (N === !1 ? "#999999" : "#ffffff")), d.update(N === !0 && w.flowMotion !== "stop", w.flowSpeed);
        },
        restoreDom: b,
        dispose() {
          d.dispose(), b();
        },
        getInteractiveTargets: () => [{
          el: e,
          label: "切换水泵启停",
          actionName: "tb-switch",
          resolveNext: (w) => $(w) === !1 ? 1 : 0
        }]
      };
    }
    const m = e.querySelector('path[fill="#1c943e" i]'), a = m?.style.getPropertyValue("fill") ?? "", s = l === "centrifugal" ? Array.from(u.children).find(
      (i) => i instanceof SVGElement && i.localName === "g" && i.querySelectorAll("rect").length >= 10
    ) ?? null : null, p = l === "centrifugal" ? qe(s, 200, 186) : null, n = () => {
      m && (m.style.fill = a), p?.restoreDom();
    };
    return {
      meta: o,
      update(i) {
        const y = ne(i.alarm), g = $(i.raw);
        let d = null;
        y === "critical" ? d = i.alarmColor || "#d12730" : y === "warning" ? d = "#faa405" : i.rangeColor ? d = i.rangeColor : g === !1 ? d = "#9baabd" : g === !0 && (d = "#1c943e"), m && (m.style.fill = d ?? a), p?.update(g === !0 && i.flowMotion !== "stop", i.flowSpeed);
      },
      restoreDom: n,
      dispose() {
        p?.dispose(), n();
      },
      getInteractiveTargets: () => [{
        el: e,
        label: "切换水泵启停",
        actionName: "tb-switch",
        resolveNext: (i) => $(i) === !1 ? 1 : 0
      }]
    };
  }
  if (o.category === "filter") {
    const u = e.firstElementChild ?? e;
    if (o.hpStyle) {
      const a = Array.from(u.children).find(
        (n) => n instanceof SVGElement && n.localName === "path" && (n.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
      ) ?? null, s = a?.style.getPropertyValue("fill") ?? "", p = () => {
        a && (a.style.fill = s), r?.restoreDom();
      };
      return {
        meta: o,
        update(n) {
          r?.update(n.alarm);
          const i = $(n.raw);
          a && (i === null && !n.rangeColor ? a.style.fill = s : a.style.fill = n.rangeColor || (i === !1 ? "#999999" : "#ffffff"));
        },
        restoreDom: p,
        dispose: p,
        getInteractiveTargets: () => [{
          el: e,
          label: "切换过滤器状态",
          actionName: "tb-switch",
          resolveNext: (n) => $(n) === !1 ? 1 : 0
        }]
      };
    }
    const l = Array.from(e.querySelectorAll("path")).filter(
      (a) => !a.closest("defs") && (a.getAttribute("fill") ?? "").trim().toLowerCase() === "#fff"
    ).map((a) => ({ node: a, origFill: a.style.getPropertyValue("fill") ?? "" })), m = () => {
      for (const a of l) a.node.style.fill = a.origFill;
    };
    return {
      meta: o,
      update(a) {
        const s = ne(a.alarm), p = $(a.raw);
        let n = null;
        s === "critical" ? n = a.alarmColor || "#d12730" : s === "warning" ? n = "#faa405" : a.rangeColor ? n = a.rangeColor : p === !1 ? n = "#9baabd" : p === !0 && (n = "#ffffff");
        for (const i of l) i.node.style.fill = n ?? i.origFill;
      },
      restoreDom: m,
      dispose: m,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换过滤器状态",
        actionName: "tb-switch",
        resolveNext: (a) => $(a) === !1 ? 1 : 0
      }]
    };
  }
  if (o.category === "drain-pipe") {
    const u = Array.from(e.querySelectorAll("path, rect")).filter(
      (s) => s instanceof SVGElement && !s.closest("defs") && (s.getAttribute("fill") ?? "").trim().toLowerCase() === "#518da0"
    ).map((s) => ({ node: s, origFill: s.style.getPropertyValue("fill") ?? "" })), l = Array.from(e.querySelectorAll("g")).find(
      (s) => /display\s*:\s*none/i.test(s.getAttribute("style") ?? "")
    ) ?? null, m = l?.style.display ?? "", a = () => {
      for (const s of u) s.node.style.fill = s.origFill;
      l && (l.style.display = m);
    };
    return {
      meta: o,
      update(s) {
        const p = ne(s.alarm), n = $(s.raw);
        l && (l.style.display = p !== "none" ? "" : n === null ? m : "none");
        let i = null;
        p === "critical" ? i = s.alarmColor || "#d12730" : p === "warning" ? i = "#faa405" : s.rangeColor ? i = s.rangeColor : n === !1 ? i = "#9baabd" : n === !0 && (i = "#518da0");
        for (const y of u) y.node.style.fill = i ?? y.origFill;
      },
      restoreDom: a,
      dispose: a,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换排水管状态",
        actionName: "tb-switch",
        resolveNext: (s) => $(s) === !1 ? 1 : 0
      }]
    };
  }
  if (o.category === "connector") {
    const u = Array.from(e.querySelectorAll("path")).filter((s) => !s.closest("defs")), l = u.filter((s) => (s.getAttribute("stroke") ?? "").trim().toLowerCase() === "#1a1a1a").map((s) => ({ node: s, origStroke: s.style.getPropertyValue("stroke") ?? "" })), m = u.filter((s) => (s.getAttribute("fill") ?? "").trim().toLowerCase() === "#1a1a1a").map((s) => ({ node: s, origFill: s.style.getPropertyValue("fill") ?? "" })), a = () => {
      for (const s of l) s.node.style.stroke = s.origStroke;
      for (const s of m) s.node.style.fill = s.origFill;
    };
    return {
      meta: o,
      update(s) {
        const p = ne(s.alarm), n = $(s.raw);
        let i = null;
        p === "critical" ? i = s.alarmColor || "#d12730" : p === "warning" ? i = "#faa405" : s.rangeColor ? i = s.rangeColor : n === !0 ? i = "#1ec1f4" : n === !1 && (i = "#9baabd");
        for (const y of l) y.node.style.stroke = i ?? y.origStroke;
        for (const y of m) y.node.style.fill = i ?? y.origFill;
      },
      restoreDom: a,
      dispose: a,
      getInteractiveTargets: () => [{
        el: e,
        label: "切换连接管状态",
        actionName: "tb-switch",
        resolveNext: (s) => $(s) ? 0 : 1
      }]
    };
  }
  const c = e.querySelector('path[stroke="#1c943e" i]'), f = c?.style.getPropertyValue("stroke") ?? "", L = () => {
    c && (c.style.stroke = f);
  };
  return {
    meta: o,
    update(u) {
      const l = ne(u.alarm), m = $(u.raw);
      let a = null;
      l === "critical" || m === !0 ? a = u.alarmColor || "#d12730" : l === "warning" ? a = "#faa405" : u.rangeColor ? a = u.rangeColor : m === !1 && (a = "#1c943e"), c && (c.style.stroke = a ?? f);
    },
    restoreDom: L,
    dispose: L,
    getInteractiveTargets: () => [{
      el: e,
      label: "切换传感器状态",
      actionName: "tb-switch",
      resolveNext: (u) => $(u) ? 0 : 1
    }]
  };
}
const Rt = {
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
}, Wt = {
  click: "单击",
  dblclick: "双击",
  mousedown: "按下",
  mouseup: "松开",
  mouseover: "移入",
  mouseout: "移出",
  enter: "回车",
  onLoad: "加载完成"
}, jt = {
  onpage: "切换画面",
  ondialog: "弹出画面",
  onwindow: "浮动画面",
  onclose: "关闭弹窗",
  onSetValue: "设置本地字段",
  onToggleValue: "切换本地字段",
  message: "弹出提示",
  emit: "通知业务页面"
};
function W(e = "") {
  const t = String(e).replace(/^shapes\.(action|event)-/, "").replace("pipe.action-hide-content", "hidecontent");
  return t === "studioSet" ? "onSetValue" : t === "studioToggle" ? "onToggleValue" : ["onSetValue", "onToggleValue", "onLoad", "moveByTags"].find((o) => o.toLowerCase() === t.toLowerCase()) ?? t;
}
function nt(e) {
  return !!e && !(W(e.type) === "onLoad" && W(e.action) === "onpage") && Object.hasOwn(Wt, W(e.type)) && Object.hasOwn(jt, W(e.action));
}
function Qt(e) {
  const t = e.property;
  return !tt(e.type) || Array.isArray(t?.actions) && t.actions.some((o) => !o || !Object.hasOwn(Rt, W(o.type))) || Array.isArray(t?.events) && t.events.some((o) => !nt(o)) || !!t?.options?.imageAnimation;
}
function we(e, t) {
  if (e == null || e === "") return;
  const o = e === "true" ? 1 : e === "false" ? 0 : e;
  return Number(t) ? Number(o) & Number(t) ? 1 : 0 : o;
}
const We = (e, t) => Number.isFinite(e) && e >= Number(t?.min ?? -1 / 0) && e <= Number(t?.max ?? 1 / 0), He = (e, t, o) => !Number.isFinite(e) || t === o ? 0 : Math.max(0, Math.min(1, (e - t) / (o - t))), Me = (e, t) => Math.max(0, Math.min(6e4, Number(e) || t));
function Xt(e, t) {
  const o = { ...Ge, ...t }, r = (c) => String(Math.min(500, Math.max(1, Number(c) || 1)));
  for (const [c, f, L] of [["b", o.border, o.borderWidth], ["p", o.pipe, o.pipeWidth], ["c", o.content, o.contentWidth]]) {
    const u = e.querySelector('[id^="' + c + 'PIE_"]');
    u && (pe(f) && u.setAttribute("stroke", f), u.setAttribute("stroke-width", r(L)), c === "c" && u.setAttribute("stroke-dasharray", r(o.contentSpace) + " " + r(o.contentSpace)));
  }
}
function Jt(e, t, o, r) {
  const c = o === "pipe";
  c && r.options && Xt(e, r.options);
  const f = e.querySelector('[id^="cPIE_"]'), L = e.querySelector('[id^="pm"]'), u = e.querySelector('[id^="A-GXP_"]') ?? e.firstElementChild;
  let l = e.querySelector('[id^="V-GXP_"]') ?? e.querySelector("text");
  o === "progress" && u && !l && (l = document.createElementNS("http://www.w3.org/2000/svg", "text"), l.setAttribute("x", String(Number(u.getAttribute("x")) + Number(u.getAttribute("width")) + 6)), l.setAttribute("fill", "#172a46"), l.setAttribute("stroke", "none"), e.append(l));
  const m = Array.isArray(r.ranges) ? r.ranges.filter((M) => M && (M.min != null || M.max != null)) : [], a = Array.isArray(r.actions) ? r.actions.filter(Boolean) : [], s = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  function n(M, G, X) {
    if (!(M instanceof SVGElement)) return;
    p.has(M) || p.set(M, /* @__PURE__ */ new Map());
    const F = p.get(M);
    F.has(G) || F.set(G, M.style.getPropertyValue(G)), M.style.setProperty(G, pe(X) || F.get(G));
  }
  function i(M, G, X, F = 1e3, Y = !1) {
    const J = s.get(M), ae = JSON.stringify([X, F]);
    if (J?.signature === ae || (J?.animation.cancel(), s.delete(M), !G || !X)) return;
    const ie = Y ? X.map((h) => ({ ...h, easing: "steps(1, end)" })) : X, v = G.animate(ie, { duration: Math.max(100, F), iterations: 1 / 0 });
    s.set(M, { signature: ae, animation: v });
  }
  const y = _e(e.getAttribute("type") ?? void 0), g = y ? Ut(e, y.id) : null, d = !!y?.hasFluid, b = (e.getAttribute("fill") ?? "").trim().toLowerCase(), w = (e.getAttribute("stroke") ?? "").trim(), N = o === "symbol" && !g && b === "none" && !!w, K = N ? Array.from(e.querySelectorAll("path, rect, circle, ellipse, polygon, polyline, text")).filter(
    (M) => (M.getAttribute("fill") ?? "").trim().toLowerCase() === w.toLowerCase()
  ) : [], j = a.some((M) => ["move", "moveByTags"].includes(W(M.type))), z = j ? e.getBoundingClientRect() : null, A = e.ownerSVGElement?.getScreenCTM(), D = z && A ? new DOMPoint(z.x, z.y).matrixTransform(A.inverse()) : new DOMPoint(), Q = a.some((M) => d ? W(M.type) === "rotate" : ["rotate", "clockwise", "anticlockwise"].includes(W(M.type)));
  if (Q && !c) {
    const M = e.getAttribute("transform");
    if (M) {
      const G = document.createElementNS("http://www.w3.org/2000/svg", "g");
      G.setAttribute("transform", M), e.before(G), G.append(e), e.removeAttribute("transform");
    }
    e.style.transformBox = "fill-box", e.style.transformOrigin = "center";
  }
  const _ = a.some((M) => W(M.type) === "show") && !a.some((M) => W(M.type) === "hide");
  function ee(M, G, X, F) {
    const Y = Number(M), J = m.filter((V) => We(Y, V)).at(-1), ae = !!Number(we(G)), ie = !!(m.length || r.alarmField || r.alarmId), v = ie ? pe(ae ? r.alarmColor || "#dc2626" : J?.color) : void 0;
    if (!g && ie && t)
      if (N) {
        const V = pe(ae ? r.alarmColor || "#dc2626" : J?.stroke || J?.color);
        n(t, "stroke", V);
        for (const T of K) n(T, "fill", V);
      } else
        n(t, c ? "stroke" : "fill", v), n(c ? f : t, "stroke", J?.stroke);
    if (o === "progress" && u && t) {
      const V = m.length ? Math.min(...m.map((I) => Number(I.min ?? 0))) : 0, T = m.length ? Math.max(...m.map((I) => Number(I.max ?? 100))) : 100, U = Number(u.getAttribute("height")) || 128, P = U * He(Y, V, T), k = Number(u.getAttribute("y")) + U - P;
      if (t.setAttribute("height", String(P)), t.setAttribute("y", String(k)), l) {
        const I = J?.text ?? m[0]?.text;
        l.textContent = Number.isFinite(Y) ? String(Y) + (I ? " " + I : "") : "—", l.localName === "text" && l.setAttribute("y", String(Math.max(k + 5, Number(u.getAttribute("y")) + 12)));
      }
    }
    let h = _, S = "", B = 1200, E = 0, x = 0, C = 0, q = 0, O;
    for (const V of a) {
      const T = W(V.type), U = Number(we(X(V), V.bitmask));
      if (!Number.isFinite(U) || T !== "moveByTags" && !We(U, V.range)) continue;
      const P = V.options ?? {};
      if ((T === "hide" || T === "show") && (h = T === "hide"), T === "blink" && (O = P), ["clockwise", "anticlockwise", "stop", "downup", "hidecontent"].includes(T) && (S = T, B = Me(P.duration, 1200)), T === "rotate") {
        const k = Number(P.minAngle ?? 0);
        C = k + (Number(P.maxAngle ?? 90) - k) * He(U, Number(V.range?.min ?? 0), Number(V.range?.max ?? 100)), q = Me(P.delay, 0);
      }
      if (T === "move" && (E = Number(P.toX ?? 0) - D.x, x = Number(P.toY ?? 0) - D.y, q = Me(P.duration, 100)), T === "moveByTags") {
        const k = Number(P.positionMin ?? 0), I = k + (Number(P.positionMax ?? 100) - k) * He(U, Number(P.valueMin ?? 0), Number(P.valueMax ?? 100));
        P.axis === "y" ? x = I - D.y : E = I - D.x, q = Me(P.duration, 100);
      }
    }
    if (g && g.update({
      raw: F && "raw" in F ? F.raw : M,
      power: F?.power,
      alarm: F && "alarm" in F ? F.alarm : G,
      alarmColor: pe(r.alarmColor),
      rangeColor: pe(J?.color),
      title: F?.title,
      min: F?.min,
      max: F?.max,
      unit: F?.unit ?? J?.text,
      digits: F?.digits,
      color: v,
      stroke: pe(J?.stroke),
      flowMotion: S,
      flowSpeed: B
    }), !a.length) return;
    e.classList.toggle("rule-hidden", h), f?.classList.toggle("rule-hidden", S === "hidecontent"), (Q || j) && (e.style.transition = "translate " + q + "ms linear, rotate " + q + "ms linear"), j && (e.style.translate = E + "px " + x + "px"), Q && !c && (e.style.rotate = C + "deg");
    const H = S === "clockwise" ? 1 : S === "anticlockwise" ? -1 : 0;
    if (H && c) {
      const V = parseFloat(f?.getAttribute("stroke-dasharray") ?? "") || 20;
      i("motion", f, [{ strokeDashoffset: "0" }, { strokeDashoffset: String(-2 * V * H) }], B);
    } else H && !d ? i("motion", e, [{ rotate: "0deg" }, { rotate: H * 360 + "deg" }], B) : S === "downup" ? i("motion", L ?? e, [{ translate: "0 0" }, { translate: "0 -25px" }, { translate: "0 0" }], B) : i("motion");
    for (const V of ["fill", "stroke"]) {
      const T = pe(String(O?.[V + "A"] ?? "")), U = pe(String(O?.[V + "B"] ?? "")), P = c ? "stroke" : V;
      i(
        V,
        c && V === "stroke" ? f : t,
        T || U ? [T ? { [P]: T } : {}, U ? { [P]: U } : {}, T ? { [P]: T } : {}] : void 0,
        Me(O?.interval, 500) * 2,
        !0
      );
    }
  }
  return {
    update: ee,
    dispose: () => {
      s.forEach((M) => M.animation.cancel()), g?.dispose();
    },
    interactiveTargets: () => g?.getInteractiveTargets?.() ?? []
  };
}
function je(e, t) {
  return !!e && t in e && Object.hasOwn(e, t);
}
function Do(e, t, o, r) {
  return Math.max(1e-3, Math.min(e / o, t / r));
}
function Eo(e, t, o) {
  return t - (t - e) * o;
}
function Vo(e, t, o, r, c, f, L) {
  const u = ({ x: l, y: m, width: a, height: s }) => ({ x: l, y: m, w: a, h: s, visible: !0 });
  return L ? vt(u(e), t.map(u), o, r, f, 8 / c) : { x: e.x, y: e.y, guides: [] };
}
function No(e, t, o) {
  const r = e.x < 0 ? Math.floor(e.x) - 8 : 0, c = e.y < 0 ? Math.floor(e.y) - 8 : 0, f = e.x + e.width, L = e.y + e.height;
  return {
    x: r,
    y: c,
    width: (f > t ? Math.ceil(f) + 8 : t) - r,
    height: (L > o ? Math.ceil(L) + 8 : o) - c
  };
}
function Yt(e, t, o) {
  const r = Math.max(1, Math.min(1440, t * 0.92) - 2), c = Math.max(1, o * 0.94 - 64), f = Math.min(
    48,
    Math.max(24, Math.min(r, c) * 0.06),
    r / 4,
    c / 4
  ), L = Math.min(
    2.5,
    (r - f * 2) / Math.max(1, e.width),
    (c - f * 2) / Math.max(1, e.height)
  ), u = Math.min(r, Math.max(320, e.width * L + f * 2)), l = Math.min(c, Math.max(180, e.height * L + f * 2)), m = u / L, a = l / L;
  return {
    width: u,
    height: l,
    viewBox: { x: e.x + (e.width - m) / 2, y: e.y + (e.height - a) / 2, width: m, height: a }
  };
}
const Oe = new XMLSerializer(), eo = new DOMParser(), to = /* @__PURE__ */ new Set([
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
Qe.addHook("uponSanitizeAttribute", (e, t) => {
  if (t.attrName !== "style") return;
  const o = document.createElement("span").style;
  o.cssText = t.attrValue;
  const r = Array.from(o).filter((c) => {
    const f = o.getPropertyValue(c);
    return to.has(c) && (!/url\(/i.test(f) || /^url\(["']?#[\w:.-]+["']?\)$/i.test(f));
  });
  t.attrValue = r.map((c) => c + ": " + o.getPropertyValue(c)).join("; "), t.keepAttr = r.length > 0;
});
function he(e) {
  const t = eo.parseFromString(e, "image/svg+xml").documentElement;
  if (t.namespaceURI !== Xe || t.localName !== "svg" || t.querySelector("parsererror"))
    throw new Error("画面没有可读取的 SVG 内容。");
  return t;
}
function oo(e) {
  return he(e), Qe.sanitize(e, {
    USE_PROFILES: { svg: !0, svgFilters: !0 },
    ADD_TAGS: ["title"],
    ADD_ATTR: ["type", "xmlns:svg", "xmlns:xlink", "data-locked"],
    FORBID_TAGS: ["style", "a", "animate", "set", "foreignObject"],
    KEEP_CONTENT: !0
  });
}
function Ae(e) {
  return new Map(Array.from(e.querySelectorAll("[id]"), (t) => [t.id, t]));
}
function Ie(e, t) {
  const o = t?.querySelector(":scope > title")?.textContent, r = Array.from(e.children).filter((c) => c.localName === "g");
  return r.find((c) => c.querySelector(":scope > title")?.textContent === o && o) ?? r.at(-1) ?? e;
}
function at(e, t, o, r) {
  const c = o.importNode(e, !1);
  c.id && (t.set(c.id, c), r.add(c.id));
  for (const f of Array.from(e.childNodes))
    if (f.nodeType === Node.ELEMENT_NODE) {
      const L = f;
      if (L.id && t.has(L.id)) continue;
      c.append(at(L, t, o, r));
    } else
      c.append(o.importNode(f, !0));
  return c;
}
function Ko(e, t, o) {
  if (t === o) return e;
  const r = he(e), c = he(t), f = he(o);
  f.hasAttribute("data-auto-viewbox") && (r.setAttribute("viewBox", f.getAttribute("viewBox")), r.setAttribute("data-auto-viewbox", "true"));
  for (const p of ["width", "height"]) {
    const n = f.getAttribute(p);
    n && c.getAttribute(p) !== n && r.setAttribute(p, n);
  }
  if (r.hasAttribute("viewBox") && (c.getAttribute("width") !== f.getAttribute("width") || c.getAttribute("height") !== f.getAttribute("height"))) {
    const p = f.getAttribute("width"), n = f.getAttribute("height");
    p && n && r.setAttribute("viewBox", `0 0 ${p} ${n}`);
  }
  const L = Ae(c), u = Ae(f), l = Ae(r), m = /* @__PURE__ */ new Set();
  for (const [p, n] of u) {
    if (L.has(p) || l.has(p)) continue;
    const i = n.parentElement;
    ((i?.id ? l.get(i.id) : void 0) ?? Ie(r, i)).append(at(n, l, r.ownerDocument, m));
  }
  for (const [p, n] of u) {
    if (m.has(p)) continue;
    const i = l.get(p);
    if (!i) continue;
    const y = L.get(p);
    if (y) {
      for (const b of y.getAttributeNames())
        n.hasAttribute(b) || i.removeAttribute(b);
      for (const { name: b, value: w, namespaceURI: N } of n.attributes)
        y.getAttribute(b) !== w && i.setAttributeNS(N, b, w);
      i.localName === "text" && !y.children.length && !n.children.length && !i.children.length && y.textContent !== n.textContent && (i.textContent = n.textContent);
    }
    const g = n.parentElement, d = (g?.id ? l.get(g.id) : void 0) ?? Ie(r, g);
    i.parentElement && i.parentElement !== d && d.append(i);
  }
  for (const [p, n] of L) {
    if (u.has(p)) continue;
    const i = l.get(p);
    i && ze(n) && i.remove();
  }
  const a = (p, n) => {
    const i = Array.from(p.children).filter((d) => d.id && !d.hasAttribute("data-editor-bounds")).map((d) => d.id);
    if (i.length < 2) return;
    const y = new Map(Array.from(n.children).filter((d) => d.id).map((d) => [d.id, d])), g = Array.from(n.children).filter((d) => d.id && i.includes(d.id)).map((d) => d.id);
    if (!(g.length !== i.length || g.every((d, b) => d === i[b])))
      for (const d of i) {
        const b = y.get(d);
        b && n.append(b);
      }
  }, s = Array.from(f.children).filter((p) => p.localName === "g" && !p.hasAttribute("type"));
  for (const p of s)
    a(p, Ie(r, p));
  for (const p of f.querySelectorAll('g[type="svg-ext-group"]')) {
    const n = l.get(p.id);
    n && a(p, n);
  }
  return a(f, r), Oe.serializeToString(r);
}
function Po(e) {
  return new Set(Ae(he(e)).keys());
}
function Zo(e, t, o) {
  const r = he(e);
  r.hasAttribute("data-auto-viewbox") && (r.removeAttribute("viewBox"), r.removeAttribute("data-auto-viewbox"), e = Oe.serializeToString(r));
  const c = r.getAttribute("viewBox")?.trim().split(/[\s,]+/).map(Number), [f, L, u, l] = c?.length === 4 ? c : [
    0,
    0,
    Number(r.getAttribute("width")),
    Number(r.getAttribute("height"))
  ];
  if (u === t && l === o && !f && !L && !c) return e;
  if (u > 0 && l > 0 && [f, L, u, l].every(Number.isFinite)) {
    let m = function(n) {
      for (const i of n.children) {
        if (i.matches("defs, title, desc, metadata, style, symbol")) continue;
        if (i.matches("g") && i.querySelector(":scope > title") && !i.hasAttribute("transform")) {
          m(i);
          continue;
        }
        const y = i.getAttribute("transform") || "";
        i.setAttribute("transform", `translate(${s} ${p}) scale(${a}) ${y}`.trim());
      }
    };
    const a = Math.min(t / u, o / l), s = (t - u * a) / 2 - f * a, p = (o - l * a) / 2 - L * a;
    (a !== 1 || s || p) && m(r);
  }
  return r.removeAttribute("viewBox"), r.setAttribute("width", String(t)), r.setAttribute("height", String(o)), Oe.serializeToString(r);
}
function io(e) {
  const t = e.querySelectorAll("defs [id], pattern[id]");
  if (!t.length) return;
  const o = ue("def_"), r = /* @__PURE__ */ new Map();
  for (const c of t) {
    const f = o + "_" + r.size;
    r.set(c.id, f), c.id = f;
  }
  for (const c of [e, ...e.querySelectorAll("*")])
    for (const f of c.attributes) {
      const L = f.value;
      if (L.includes("#"))
        if (f.localName === "href" && L.startsWith("#")) {
          const u = r.get(L.slice(1));
          u && (f.value = "#" + u);
        } else {
          const u = L.replace(
            /url\(\s*(['"]?)#([^'")\s]+)\1\s*\)/gi,
            (l, m, a) => r.has(a) ? "url(#" + r.get(a) + ")" : l
          );
          u !== L && (f.value = u);
        }
    }
}
function ro(e, t) {
  const o = he(oo(t.svgcontent ?? "")), r = (o.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number), c = r.length === 4 && r[2] > 0 ? r[2] : 0, f = r.length === 4 && r[3] > 0 ? r[3] : 0, L = Number.parseFloat(o.getAttribute("width") ?? "") || c, u = Number.parseFloat(o.getAttribute("height") ?? "") || f;
  L > 0 && u > 0 ? (o.hasAttribute("viewBox") || o.setAttribute("viewBox", [0, 0, L, u].join(" ")), e.style.setProperty("--canvas-w", String(L)), e.style.setProperty("--canvas-h", String(u))) : (e.style.removeProperty("--canvas-w"), e.style.removeProperty("--canvas-h")), L > 0 && o.setAttribute("width", String(L)), u > 0 && o.setAttribute("height", String(u));
  const l = e.ownerDocument.importNode(o, !0), m = Ae(l);
  return io(l), l.setAttribute("role", "img"), l.setAttribute("aria-label", t.name), e.replaceChildren(l), m;
}
const no = {
  key: 0,
  class: "directory-empty",
  role: "alert"
}, ao = ["aria-label"], so = { class: "scada-native-dialog-head" }, lo = { class: "scada-native-dialog-body" }, co = ["aria-label"], po = {
  key: 3,
  class: "monitor-foot"
}, uo = { key: 0 }, go = { key: 1 }, ho = ["data-state"], fo = /* @__PURE__ */ pt({
  __name: "DisplayCanvas",
  props: {
    view: {},
    project: {},
    present: { type: Boolean },
    nested: { type: Boolean },
    fitContent: { type: Boolean },
    fill: { type: Boolean },
    interactive: { type: Boolean, default: !0 },
    sharedFields: {}
  },
  emits: ["frame", "navigate", "close", "field", "action"],
  setup(e, { emit: t }) {
    const o = e, r = t, c = oe(() => o.view), f = qt(), L = oe(() => o.project ?? f.current.value), u = ve(/* @__PURE__ */ new Map()), l = ve(/* @__PURE__ */ new Map()), { runtime: m, catalog: a } = bt();
    Ee(() => Object.entries(m?.payloads || {}), (v, h = []) => {
      const S = new Set(v.filter(([E, x]) => h.find(([C]) => C === E)?.[1] !== x).map(([E]) => E));
      if (!S.size) return;
      const B = new Map(l.value);
      for (const E of B.keys()) S.has(E.split("::")[0]) && B.delete(E);
      B.size !== l.value.size && (l.value = B);
    });
    const s = Se(null);
    function p(v, h) {
      s.value = { title: v, content: h };
    }
    function n(v) {
      r("action", v);
    }
    const i = ve(), y = Se(!1), g = oe(() => o.sharedFields ?? u.value);
    function d(v, h) {
      o.sharedFields ? r("field", v, h) : u.value = new Map(u.value).set(v, h);
    }
    const b = Se(), w = Se(""), N = ve(/* @__PURE__ */ new Map()), K = oe(() => xt(L.value)), j = oe(() => new Map(K.value.map((v) => [v.id, v]))), z = oe(() => {
      const v = /* @__PURE__ */ new Map();
      for (const h of K.value)
        for (const S of h.legacy) v.has(S) || v.set(S, h.id);
      return v;
    }), A = oe(() => Object.values(c.value?.items ?? {})), D = oe(() => A.value.filter(Qt).length);
    function Q(v) {
      for (let h = v; h; h = h.parentElement ?? void 0)
        if (h.getAttribute("visibility") === "hidden" || h.getAttribute("display") === "none" || h instanceof SVGElement && (h.style.visibility === "hidden" || h.style.display === "none")) return !1;
      return !!v;
    }
    function _(v, h) {
      return !v || j.value.has(v) ? v : z.value.get((h ? h + "^~^" : "") + v) ?? z.value.get(v) ?? v;
    }
    const ee = oe(() => {
      const v = [];
      for (const [h, S] of N.value) {
        const B = c.value.items?.[h], E = c.value.svgControls?.[h] ?? {};
        if (!(S instanceof SVGElement) || !ze(S) || !Q(S)) continue;
        const x = ot(S);
        if (!B && !c.value.svgControls?.[h] && !_e(S.getAttribute("type") ?? void 0) && !["value", "bar", "pump", "valve", "lamp", "progress", "semaphore"].includes(x)) continue;
        const C = B?.property ?? E.rules ?? {}, q = C.ranges?.[0], O = Dt(S, x), H = Array.isArray(C.actions) ? C.actions.filter(Boolean) : [], V = Array.isArray(C.events) ? C.events.filter(nt) : [];
        v.push({
          id: h,
          el: S,
          kind: x,
          cfg: E,
          property: C,
          part: O,
          original: O?.getAttribute("fill"),
          events: V,
          effects: Jt(S, O, x, C),
          extra: H.map((T) => _(T.variableId, T.variableSrc)),
          alarm: _(C.alarmId, C.alarmSrc),
          value: _(C.variableId || E.tag, C.variableSrc),
          unit: _(q?.textId),
          digits: _(q?.fractionDigitsId)
        });
      }
      return v;
    });
    function M(v) {
      return g.value.has(v) ? g.value.get(v) : j.value.get(v)?.initial;
    }
    function G(v, h, S, B) {
      if (v == null) return "—";
      const E = Array.isArray(h?.ranges) ? h.ranges[0] : void 0, x = (B ? M(B) : void 0) ?? h?.fractionDigits ?? E?.fractionDigits, C = (S ? M(S) : void 0) ?? h?.unit ?? ([1, "1", "output", "unit"].includes(E?.type ?? "") ? E?.text : "");
      let q = String(typeof v == "boolean" ? Number(v) : v);
      const O = Number(typeof v == "boolean" ? v : q), H = Number(x);
      return x != null && x !== "" && q.trim() && Number.isFinite(O) && Number.isInteger(H) && H >= 0 && H <= 20 && (q = O.toFixed(H)), C != null && C !== "" ? q + " " + String(C) : q;
    }
    Ee(
      [b, c],
      ([v, h], S, B) => {
        if (i.value = void 0, N.value = /* @__PURE__ */ new Map(), w.value = "", v && h && Ke(h))
          try {
            N.value = ro(v, h);
            const E = v.firstElementChild;
            if (o.fitContent && E instanceof SVGSVGElement) {
              const x = () => {
                if (!E.isConnected) return;
                const C = E.getBBox();
                if (!C.width && !C.height) return;
                const { width: q, height: O, viewBox: H } = Yt(C, window.innerWidth, window.innerHeight);
                E.setAttribute("viewBox", [H.x, H.y, H.width, H.height].join(" ")), r("frame", { width: q, height: O });
              };
              ut(x), window.addEventListener("resize", x), B(() => window.removeEventListener("resize", x));
            }
          } catch {
            v.replaceChildren(), w.value = "无法显示该画面的 SVG 内容。";
          }
      },
      { flush: "post" }
    );
    function X(v, h, S, B, E) {
      if (v && h) {
        const x = `${v}::${h}`;
        if (l.value.has(x)) return l.value.get(x);
        let C;
        return je(m?.payloads, v) ? C = Lt(m.payloads[v], h) : g.value.has(x) ? C = g.value.get(x) : g.value.has(`${v}.${h}`) && (C = g.value.get(`${v}.${h}`)), ye(C === void 0 ? S : C, B);
      }
      return h && g.value.has(h) ? ye(g.value.get(h), B) : E && g.value.has(E) ? g.value.get(E) : ye(S, B);
    }
    function F(v) {
      if (v.value) return ye(M(v.value), v.cfg.transform);
      const { fixed: h, field: S, sourceId: B, transform: E } = v.cfg, x = h != null && h !== "" ? h : v.kind === "progress" ? 50 : v.kind === "semaphore" ? 1 : v.kind === "bar" ? 60 : ["lamp", "pump", "valve"].includes(v.kind) ? 1 : void 0;
      if (B && S)
        return X(B, S, h != null && h !== "" ? h : void 0, E);
      if (S) {
        if (g.value.has(S)) return ye(g.value.get(S), E);
        if (h == null && v.kind !== "text") return;
      }
      const C = "__el__:" + v.id;
      return !v.value && !S && g.value.has(C) ? g.value.get(C) : h != null ? h === "" ? void 0 : ye(h, E) : x;
    }
    function Y(v) {
      const { powerSourceId: h, powerField: S, powerFixed: B, powerTransform: E } = v.cfg;
      return X(
        h,
        S,
        B === "" ? void 0 : B,
        E,
        S ? void 0 : "__el_power__:" + v.id
      );
    }
    dt(() => {
      for (const v of ee.value) {
        const { kind: h, cfg: S, part: B, original: E, el: x, property: C, unit: q, digits: O, value: H } = v, V = F(v), T = C.bitmask ? we(V, C.bitmask) : V, U = h === "text" && (H || S.field && (g.value.has(S.field) || S.sourceId && je(m?.payloads, S.sourceId)));
        if (h === "value" || U) {
          const R = x.localName === "text" ? x : x.querySelector("text");
          R && (R.textContent = G(T, C, q, O));
        } else if (h === "bar" && B) {
          const R = Number(x.firstElementChild?.getAttribute("width")) || 180, te = Math.max(0, Math.min(1, Number(T) / (S.max || 100)));
          B.setAttribute("width", String(Number.isFinite(te) ? R * te : 0));
        } else if (B && ["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(h) && (T != null || H || h !== "text" && S.field)) {
          const R = T === "true" ? 1 : T === "false" ? 0 : Number(T);
          !Number.isFinite(R) || R < (S.threshold ?? 1) ? B.setAttribute("fill", "#9baabd") : E ? B.setAttribute("fill", E) : B.removeAttribute("fill");
        }
        const P = (q ? M(q) : void 0) ?? C.unit ?? ([1, "1", "output", "unit"].includes(C.ranges?.[0]?.type ?? "") ? C.ranges?.[0]?.text : void 0), k = (O ? M(O) : void 0) ?? C.fractionDigits ?? C.ranges?.[0]?.fractionDigits, I = v.alarm ? M(v.alarm) : C.alarmSourceId && C.alarmField ? X(C.alarmSourceId, C.alarmField, void 0) : C.alarmField && g.value.has(C.alarmField) ? g.value.get(C.alarmField) : void 0, se = I !== void 0 && I !== "" ? I : S.alarmFixed;
        v.effects.update(
          we(T),
          se,
          (R) => {
            const te = _(R.variableId, R.variableSrc);
            return te ? M(te) : R.field ? g.value.has(R.field) ? g.value.get(R.field) : X(S.sourceId, R.field, void 0) : T;
          },
          {
            raw: T,
            power: Y(v),
            alarm: se,
            title: S.title,
            min: S.min,
            max: S.max,
            unit: P != null && P !== "" ? String(P) : void 0,
            digits: k
          }
        );
      }
    });
    function J(v) {
      const { cfg: h, kind: S, id: B, el: E } = v;
      if (h.action === "navigate" && h.destination && L.value?.hmi.views.some((q) => q.id === h.destination && Ke(q))) {
        r("navigate", h.destination);
        return;
      }
      if (h.action === "toggle" && h.target && h.target !== B) {
        const q = N.value.get(h.target);
        if (q && ze(q) && Q(q)) {
          q.classList.toggle("studio-hidden");
          return;
        }
      }
      const x = F(v) ?? (["text", "button"].includes(S) ? E.textContent?.trim() : null), C = h.action === "message" ? (h.message || "{value}").replaceAll("{value}", () => G(x)) : "未找到目标，请检查交互配置。";
      p(h.name || Te[S], C);
    }
    function ae(v, h) {
      const { cfg: S, id: B, kind: E } = v, x = W(h.action), C = String(h.actparam ?? ""), q = h.actoptions, O = F(v), H = (V) => p(S.name || Te[E], V);
      if (["onpage", "ondialog", "onwindow"].includes(x)) {
        const V = L.value?.hmi.views.find((T) => Ke(T) && (T.id === C || T.name === C));
        if (!V) return H("目标画面不存在。");
        x === "onpage" ? r("navigate", V.id) : o.nested || (y.value = x === "onwindow", i.value = V);
      } else if (x === "onclose") r("close");
      else if (x === "message") H((C || "{value}").replaceAll("{value}", () => G(O)));
      else if (x === "emit")
        n({
          viewId: c.value.id,
          id: B,
          name: C,
          trigger: W(h.type),
          value: O
        });
      else if (x === "onSetValue" || x === "onToggleValue") {
        const V = q?.field || q?.variable?.variableId || q?.variableId || S.field || v.value;
        if (!V) return H("请为事件配置本地字段。");
        const T = g.value.get(V) ?? j.value.get(V)?.initial ?? (V === S.field ? O : ee.value.find((I) => !I.value && I.cfg.field === V && I.cfg.fixed != null)?.cfg.fixed), U = q?.variable?.bitmask, P = String(q?.function ?? "").replace("shapes.event-setvalue-", ""), k = x === "onToggleValue" ? U ? Number(T) ^ U : Number(we(T)) ? 0 : 1 : P === "add" ? Number(T ?? 0) + Number(C) : P === "remove" ? Number(T ?? 0) - Number(C) : C;
        d(V, k);
      }
    }
    Ee(ee, (v, h, S) => {
      const B = new AbortController(), E = B.signal;
      for (const x of v) {
        const { el: C, cfg: q, kind: O, events: H } = x, V = ["message", "toggle", "navigate"].includes(q.action ?? ""), T = (k) => {
          k === "click" && V && J(x);
          for (const I of H) W(I.type) === k && ae(x, I);
        };
        T("onLoad");
        const U = x.effects.interactiveTargets(), P = V || H.some((k) => W(k.type) === "click" && ["onSetValue", "onToggleValue"].includes(W(k.action)));
        for (const k of U) {
          if (k.el === C && P) continue;
          k.el.classList.add("tb-sub-action"), k.el.setAttribute("role", "button"), k.el.setAttribute("tabindex", "0"), k.el.setAttribute("aria-label", k.label);
          const I = (se) => {
            if (k.el !== C && se.stopPropagation(), k.channel === "power") {
              const te = k.resolveNext(Y(x));
              if (q.powerSourceId && q.powerField)
                l.value = new Map(l.value).set(`${q.powerSourceId}::${q.powerField}`, te);
              else {
                const st = q.powerField || "__el_power__:" + x.id;
                d(st, te);
              }
              n({
                viewId: c.value.id,
                id: x.id,
                name: k.actionName ?? "tb-power",
                trigger: "click",
                sourceId: q.powerSourceId || void 0,
                field: q.powerField || void 0,
                value: te
              });
              return;
            }
            const R = k.resolveNext(F(x));
            if (!x.value && q.sourceId && q.field)
              l.value = new Map(l.value).set(`${q.sourceId}::${q.field}`, R);
            else {
              const te = x.value || q.field || "__el__:" + x.id;
              d(te, R);
            }
            n({
              viewId: c.value.id,
              id: x.id,
              name: k.actionName ?? "tb-switch",
              trigger: "click",
              sourceId: x.value ? void 0 : q.sourceId || void 0,
              field: x.value || q.field || void 0,
              value: R
            });
          };
          k.el.addEventListener("click", I, { signal: E }), k.el.addEventListener("keydown", (se) => {
            se instanceof KeyboardEvent && ["Enter", " "].includes(se.key) && (se.preventDefault(), I(se));
          }, { signal: E });
        }
        if (!(!V && !H.some((k) => W(k.type) !== "onLoad"))) {
          C.setAttribute("role", "button"), C.setAttribute("tabindex", "0"), C.setAttribute("aria-label", q.name || C.textContent?.trim() || Te[O]), C.classList.add("studio-action");
          for (const k of ["click", "dblclick", "mousedown", "mouseup", "mouseover", "mouseout"]) {
            const I = k === "mouseover" ? "mouseenter" : k === "mouseout" ? "mouseleave" : k;
            C.addEventListener(I, () => T(k), { signal: E });
          }
          C.addEventListener("keydown", (k) => {
            k instanceof KeyboardEvent && ["Enter", " "].includes(k.key) && (k.preventDefault(), T(k.key === "Enter" && H.some((I) => W(I.type) === "enter") ? "enter" : "click"));
          }, { signal: E });
        }
      }
      S(() => {
        B.abort();
        for (const x of v) x.effects.dispose();
      });
    });
    const ie = oe(() => {
      const v = /* @__PURE__ */ new Set();
      for (const h of ee.value)
        h.cfg.sourceId && v.add(h.cfg.sourceId), h.cfg.powerSourceId && v.add(h.cfg.powerSourceId), h.property.alarmSourceId && v.add(h.property.alarmSourceId);
      return (a?.sources.value ?? []).filter((h) => v.has(h.id));
    });
    return (v, h) => {
      const S = gt("DisplayCanvas", !0);
      return le(), ce("section", {
        class: Ve(["display-canvas", { present: e.present, "is-fill": e.fill }])
      }, [
        w.value ? (le(), ce("div", no, ge(w.value), 1)) : fe("", !0),
        re("div", {
          ref_key: "stage",
          ref: b,
          class: Ve(["rendered-svg", { "is-noninteractive": e.interactive === !1 }])
        }, null, 2),
        i.value ? (le(), ce("div", {
          key: 1,
          class: "scada-native-backdrop",
          onClick: h[3] || (h[3] = $e((B) => i.value = void 0, ["self"]))
        }, [
          re("div", {
            class: Ve(["scada-native-dialog", { "is-floating": y.value }]),
            role: "dialog",
            "aria-modal": "true",
            "aria-label": i.value.name
          }, [
            re("header", so, [
              re("strong", null, ge(i.value.name), 1),
              re("button", {
                type: "button",
                class: "scada-native-close",
                "aria-label": "关闭",
                onClick: h[0] || (h[0] = (B) => i.value = void 0)
              }, "×")
            ]),
            re("div", lo, [
              ht(S, {
                view: i.value,
                project: L.value,
                nested: "",
                interactive: e.interactive,
                "shared-fields": g.value,
                onField: d,
                onAction: n,
                onClose: h[1] || (h[1] = (B) => i.value = void 0),
                onNavigate: h[2] || (h[2] = (B) => {
                  i.value = void 0, r("navigate", B);
                })
              }, null, 8, ["view", "project", "interactive", "shared-fields"])
            ])
          ], 10, ao)
        ])) : fe("", !0),
        s.value ? (le(), ce("div", {
          key: 2,
          class: "scada-native-backdrop",
          onClick: h[5] || (h[5] = $e((B) => s.value = null, ["self"]))
        }, [
          re("div", {
            class: "scada-native-alert",
            role: "alertdialog",
            "aria-modal": "true",
            "aria-label": s.value.title
          }, [
            re("strong", null, ge(s.value.title), 1),
            re("p", null, ge(s.value.content), 1),
            re("button", {
              type: "button",
              class: "scada-native-alert-btn",
              onClick: h[4] || (h[4] = (B) => s.value = null)
            }, "关闭")
          ], 8, co)
        ])) : fe("", !0),
        !e.fill && !e.present && (me(f).imported.value || D.value || ie.value.length) ? (le(), ce("footer", po, [
          me(f).imported.value ? (le(), ce("span", uo, "本地预览")) : fe("", !0),
          D.value ? (le(), ce("span", go, "已保留 " + ge(D.value) + " 个旧控件或交互的配置，暂不运行。", 1)) : fe("", !0),
          (le(!0), ce(ft, null, mt(ie.value, (B) => (le(), ce("span", {
            key: B.id,
            class: "source-status",
            "data-state": me(m)?.statuses[B.id]?.state || "waiting"
          }, ge(B.name || B.id) + "：" + ge(me(m)?.statuses[B.id]?.state === "ready" ? "正常" : me(m)?.statuses[B.id]?.state === "error" ? "异常 (" + me(m)?.statuses[B.id]?.message + ")" : "连接中"), 9, ho))), 128))
        ])) : fe("", !0)
      ], 2);
    };
  }
}), Fo = /* @__PURE__ */ Mt(fo, [["__scopeId", "data-v-0bda4e01"]]);
export {
  Xt as A,
  qt as B,
  xt as C,
  Fo as D,
  Qt as E,
  tt as F,
  Ge as G,
  Pt as H,
  Kt as I,
  Nt as J,
  xo as K,
  Te as L,
  Lo as M,
  Mo as N,
  Je as O,
  Zo as P,
  Po as Q,
  Bo as R,
  Xe as S,
  Ko as T,
  Ue as U,
  wt as V,
  Bt as W,
  wo as X,
  Rt as a,
  nt as b,
  Wt as c,
  jt as d,
  ue as e,
  ze as f,
  Do as g,
  ot as h,
  Ke as i,
  Vo as j,
  W as k,
  Ut as l,
  we as m,
  Dt as n,
  No as o,
  So as p,
  Co as q,
  To as r,
  oo as s,
  _e as t,
  ko as u,
  pe as v,
  Zt as w,
  qo as x,
  Ao as y,
  Eo as z
};
