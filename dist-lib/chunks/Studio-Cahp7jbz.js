import { computed as P, openBlock as a, createElementBlock as r, normalizeStyle as D, normalizeClass as y, createElementVNode as t, Fragment as S, renderList as E, unref as l, createCommentVNode as h, toDisplayString as d, createTextVNode as v, ref as b, watch as Et, onBeforeUnmount as Pt, useSlots as Kt, nextTick as Wt, onMounted as qt, createVNode as u, withDirectives as ke, vModelText as Je, createBlock as Y, resolveDynamicComponent as ee, withModifiers as ve, vModelCheckbox as Ft, Transition as Zt, withCtx as Qt, vModelSelect as _t, renderSlot as el } from "vue";
import { V as tl, W as ll, X as nl, Y as ze, Z as Qe, _ as Xe, $ as Ye, E as Ke, a0 as il, a1 as sl } from "./context-DoCWroS7.js";
import { b as ol, c as ft, t as al, H as ct, m as mt, W as ul } from "./ScreenPlayer-Bw5lWU4C.js";
import { e as rl, f as he, g as bt, E as gt, a as Ce, D as We, h as dl, i as yt, C as Ne, F as vl, I as qe, S as kt, U as ht, b as Te, j as pl, K as Fe, k as fl, l as cl, M as Ct, G as ml, n as bl, o as gl, c as wt, P as xt, p as yl, q as zt, r as St, T as kl, H as hl, R as Cl, s as wl, t as xl, d as Ze, v as zl } from "./editor-C2WMBJuA.js";
import { c as Se, A as Sl, X as He } from "./geography-BWtv032C.js";
import { F as $l } from "./focus-DRjnv0R4.js";
const Ml = Se("MinusIcon", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const we = Se("PenLineIcon", [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
]);
const El = Se("ScanLineIcon", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
  ["path", { d: "M7 12h10", key: "b7w52i" }]
]);
const xe = Se("SplineIcon", [
  ["circle", { cx: "19", cy: "5", r: "2", key: "mhkx31" }],
  ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }],
  ["path", { d: "M5 17A12 12 0 0 1 17 5", key: "1okkup" }]
]);
const Ue = Se("TypeIcon", [
  ["polyline", { points: "4 7 4 4 20 4 20 7", key: "1nosan" }],
  ["line", { x1: "9", x2: "15", y1: "20", y2: "20", key: "swin9y" }],
  ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
]), Pl = ["opacity", "transform"], Vl = ["stroke-width", "stroke", "stroke-dasharray"], Dl = {
  key: 0,
  transform: "translate(56 12)"
}, $t = "M7 28H39L56 12H131", Il = {
  __name: "EffectSwatch",
  props: { effect: Object },
  setup(p) {
    const I = p, L = P(() => ({
      ...I.effect,
      duration: I.effect.duration * 0.65,
      effect: I.effect.id,
      direction: "forward"
    })), M = P(() => tl(L.value));
    return (B, o) => (a(), r("svg", {
      class: y(["effect-swatch", { "swatch-spectrum": p.effect.id === "neon" }]),
      viewBox: "0 0 138 40",
      fill: "none",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "aria-hidden": "true",
      style: D({ "--duration": L.value.duration + "s" })
    }, [
      t("path", {
        d: $t,
        "stroke-width": ".7",
        opacity: ".2"
      }),
      (a(!0), r(S, null, E(M.value, (c, s) => (a(), r("g", {
        key: s,
        opacity: c.opacity,
        transform: c.shift ? `translate(0 ${c.shift * 0.65})` : void 0
      }, [
        t("path", {
          d: $t,
          pathLength: "1000",
          "stroke-width": c.width * 0.9,
          stroke: c.white ? "#e5fff1" : void 0,
          "stroke-dasharray": l(nl)(c),
          style: D(l(ll)(L.value, c)),
          class: y("swatch-motion-" + c.motion)
        }, null, 14, Vl)
      ], 8, Pl))), 128)),
      p.effect.id === "ripple" ? (a(), r("g", Dl, [...o[0] || (o[0] = [
        t("circle", {
          r: "2",
          fill: "currentColor",
          stroke: "none"
        }, null, -1),
        t("circle", {
          class: "swatch-ripple",
          r: "3",
          "stroke-width": ".7"
        }, null, -1)
      ])])) : h("", !0)
    ], 6));
  }
}, Nl = /* @__PURE__ */ ol(Il, [["__scopeId", "data-v-efd4970f"]]), Tl = { class: "studio-range" }, Hl = { class: "range-value" }, Ul = ["aria-label", "value", "min", "max", "step"], Ol = ["aria-label", "value", "min", "max", "step"], te = {
  __name: "StudioRange",
  props: {
    modelValue: Number,
    label: String,
    min: Number,
    max: Number,
    step: { default: 1 },
    unit: { default: "" }
  },
  emits: ["update:modelValue", "change"],
  setup(p, { emit: I }) {
    const L = p, M = I;
    function B(o, c = !1) {
      const s = Number(o.target.value);
      Number.isFinite(s) && (M("update:modelValue", Math.min(L.max, Math.max(L.min, s))), c && M("change"));
    }
    return (o, c) => (a(), r("div", Tl, [
      t("label", null, [
        t("span", null, d(p.label), 1),
        t("span", Hl, [
          t("input", {
            type: "number",
            "aria-label": p.label + "数值",
            value: p.modelValue,
            min: p.min,
            max: p.max,
            step: p.step,
            onChange: c[0] || (c[0] = (s) => B(s, !0))
          }, null, 40, Ul),
          v(d(p.unit), 1)
        ])
      ]),
      t("input", {
        type: "range",
        "aria-label": p.label,
        value: p.modelValue,
        min: p.min,
        max: p.max,
        step: p.step,
        style: D({ "--range-progress": (p.modelValue - p.min) / (p.max - p.min) * 100 + "%" }),
        onInput: c[1] || (c[1] = (s) => B(s)),
        onChange: c[2] || (c[2] = (s) => M("change"))
      }, null, 44, Ol)
    ]));
  }
}, Mt = "header-studio:v1";
function Rl({ initialConfig: p = null, persist: I = !0, preserveContent: L = !1 } = {}) {
  let M = p ? ze(p) : Qe(), B = !1;
  try {
    const g = I && localStorage.getItem(Mt);
    g && (M = ze(JSON.parse(g)), B = !0);
  } catch {
  }
  const o = /* @__PURE__ */ new Map();
  function c(g) {
    const z = { ...g.background };
    if (z.url.startsWith("data:")) {
      let K = [...o.entries()].find(([, Q]) => Q === z.url)?.[0];
      K || (K = "@image-" + crypto.randomUUID(), o.set(K, z.url)), z.url = K;
    }
    return JSON.stringify({ ...g, background: z });
  }
  const s = b(M), k = b(M.lines[0]?.id || "title"), x = b("select"), le = b(!0), j = b(!0), N = b(!0), F = b(!0), Oe = b(!0), T = b([c(M)]), H = b(0), oe = b(""), C = b(
    I ? B ? "已恢复上次草稿" : "本地自动保存" : "编辑草稿 · 应用后保存"
  ), pe = b(!0);
  let m, ae;
  const Z = P(() => s.value.lines.find((g) => g.id === k.value)), $e = P(
    () => H.value > 0 || c(s.value) !== T.value[H.value]
  ), ue = P(() => H.value < T.value.length - 1);
  function re(g) {
    oe.value = g, clearTimeout(m), m = setTimeout(() => oe.value = "", 3200);
  }
  function U() {
    const g = c(s.value);
    T.value[H.value] !== g && (T.value = T.value.slice(0, H.value + 1), T.value.push(g), T.value.length > 60 && T.value.shift(), H.value = T.value.length - 1);
  }
  function Me() {
    const g = JSON.parse(T.value[H.value]);
    o.has(g.background.url) && (g.background.url = o.get(g.background.url)), s.value = g, k.value !== "title" && !s.value.lines.some((z) => z.id === k.value) && (k.value = s.value.lines[0]?.id || "title");
  }
  function fe() {
    $e.value && (U(), H.value--, Me());
  }
  function Ee() {
    ue.value && (H.value++, Me());
  }
  function Re(g) {
    const z = s.value;
    s.value = Qe(g), L && (s.value.title = z.title, s.value.subtitle = z.subtitle), k.value = s.value.lines[0]?.id || "title", U(), re("已应用「" + g.name + "」，可撤销恢复");
  }
  function ne() {
    if (!Z.value) return;
    const g = s.value.lines.findIndex((z) => z.id === k.value);
    s.value.lines.splice(g, 1), k.value = s.value.lines[Math.max(0, g - 1)]?.id || "title", U(), re("光轨已删除");
  }
  function Ae() {
    if (!Z.value) return;
    const g = JSON.parse(JSON.stringify(Z.value));
    g.id = "line-" + crypto.randomUUID(), g.name += " 副本", g.points = g.points.map((z) => ({ x: z.x, y: Math.min(s.value.height, z.y + 10) })), s.value.lines.push(g), k.value = g.id, U();
  }
  function ce() {
    if (!I) return !0;
    clearTimeout(ae);
    try {
      return localStorage.setItem(Mt, JSON.stringify(s.value)), C.value = "已保存到本机", pe.value = !0, !0;
    } catch {
      return C.value = "草稿空间已满，请下载配置保存", pe.value = !1, !1;
    }
  }
  return Et(
    s,
    () => {
      I && (C.value = "正在保存…", clearTimeout(ae), ae = setTimeout(ce, 500));
    },
    { deep: !0 }
  ), Pt(() => {
    clearTimeout(m), clearTimeout(ae), ce();
  }), {
    config: s,
    selectedId: k,
    selected: Z,
    tool: x,
    playing: le,
    snap: j,
    showGrid: N,
    showGuides: F,
    mirrorDraw: Oe,
    canUndo: $e,
    canRedo: ue,
    saveState: C,
    storageAvailable: pe,
    toast: oe,
    message: re,
    saveDraft: ce,
    record: U,
    undo: fe,
    redo: Ee,
    choosePreset: Re,
    remove: ne,
    duplicate: Ae
  };
}
const Al = ["role", "aria-modal", "aria-label"], Ll = { class: "studio-topbar" }, Bl = ["href"], jl = {
  key: 1,
  class: "studio-embedded-brand"
}, Gl = { class: "studio-breadcrumb" }, Jl = ["href"], Xl = { class: "studio-top-actions" }, Yl = ["disabled"], Kl = { class: "studio-save" }, Wl = ["disabled"], ql = { class: "export-group" }, Fl = ["disabled"], Zl = ["aria-expanded"], Ql = {
  key: 0,
  class: "studio-export-menu"
}, _l = {
  key: 0,
  class: "studio-cancel-prompt",
  role: "alert"
}, en = ["disabled"], tn = ["disabled"], ln = {
  key: 1,
  class: "studio-connected-note"
}, nn = { class: "studio-workspace" }, sn = { class: "studio-library" }, on = { class: "studio-library-tabs" }, an = { class: "studio-library-intro" }, un = { class: "studio-search" }, rn = { class: "studio-categories" }, dn = ["onClick"], vn = { class: "studio-preset-list" }, pn = ["onClick"], fn = { class: "preset-art" }, cn = {
  viewBox: "0 0 1600 300",
  preserveAspectRatio: "none"
}, mn = ["viewBox"], bn = ["href", "width", "height"], gn = {
  x: "800",
  y: "155",
  "text-anchor": "middle",
  fill: "#dfebf4",
  "font-size": "55",
  "letter-spacing": "18"
}, yn = {
  key: 0,
  class: "preset-new"
}, kn = {
  key: 1,
  class: "preset-check"
}, hn = { class: "preset-info" }, Cn = {
  key: 0,
  class: "studio-empty"
}, wn = ["disabled"], xn = { class: "studio-layer-list" }, zn = ["onClick"], Sn = ["aria-label", "onClick"], $n = { class: "studio-library-bottom" }, Mn = { class: "studio-main" }, En = { class: "studio-document-bar" }, Pn = { class: "studio-history" }, Vn = ["disabled"], Dn = ["disabled"], In = { class: "studio-canvas-area" }, Nn = {
  class: "studio-toolbar",
  role: "toolbar",
  "aria-label": "绘图与视图工具"
}, Tn = { class: "tool-segment" }, Hn = ["aria-pressed"], Un = ["aria-pressed"], On = ["aria-pressed"], Rn = ["aria-pressed"], An = ["title", "aria-label"], Ln = { class: "studio-board-scroller" }, Bn = { class: "studio-board-meta" }, jn = ["viewBox"], Gn = ["height"], Jn = {
  key: 1,
  stroke: "#73a3b2",
  "stroke-width": ".65",
  "stroke-dasharray": "5 7",
  opacity: ".45",
  "pointer-events": "none"
}, Xn = ["d"], Yn = ["d"], Kn = ["x", "y", "width", "height", "stroke"], Wn = ["d", "onPointerdown"], qn = ["d"], Fn = ["cx", "cy", "onPointerdown", "onDblclick"], Zn = {
  key: 3,
  fill: "none",
  stroke: "#9af1da",
  "stroke-width": "1.7",
  "pointer-events": "none"
}, Qn = ["d"], _n = ["d"], ei = ["cx", "cy"], ti = { class: "studio-board-bottom" }, li = {
  key: 0,
  class: "studio-coordinates"
}, ni = { class: "studio-workflow-cards" }, ii = { class: "studio-canvas-footer" }, si = ["disabled"], oi = ["disabled"], ai = { class: "studio-statusbar" }, ui = { class: "studio-inspector" }, ri = { class: "inspector-heading" }, di = { class: "studio-inspector-scroll" }, vi = { class: "inspector-selection" }, pi = { class: "studio-eyebrow" }, fi = { key: 1 }, ci = {
  key: 2,
  class: "selection-badge"
}, mi = { class: "inspector-section" }, bi = { class: "inspector-section-title" }, gi = { class: "property-field effect-library" }, yi = {
  class: "effect-categories",
  role: "group",
  "aria-label": "效果分类"
}, ki = ["aria-pressed", "onClick"], hi = { class: "effect-picker" }, Ci = ["title", "aria-pressed", "onClick"], wi = { class: "effect-description" }, xi = { class: "property-color" }, zi = ["value"], Si = { class: "inspector-section" }, $i = { class: "property-field" }, Mi = { class: "segmented-control" }, Ei = { class: "studio-toggle-row" }, Pi = { class: "inspector-section" }, Vi = { class: "inspector-section-title" }, Di = { class: "segmented-control" }, Ii = {
  key: 0,
  class: "studio-trim-hint"
}, Ni = { class: "inspector-node-list" }, Ti = ["value", "aria-label", "onInput"], Hi = ["value", "max", "aria-label", "onInput"], Ui = ["aria-label", "onClick"], Oi = { class: "inspector-section" }, Ri = { class: "inspector-section-title" }, Ai = { class: "inspector-section" }, Li = { class: "inspector-section-title" }, Bi = { class: "inspector-tip" }, ji = { class: "studio-inspector-bottom" }, Gi = {
  key: 0,
  class: "studio-toast-message",
  role: "status"
}, Ji = {
  class: "studio-preview-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "Header 实时预览"
}, Xi = { class: "studio-modal-heading" }, Yi = ["aria-label"], Ki = { class: "preview-dashboard-context" }, Wi = { class: "preview-kpi" }, qi = { class: "preview-context-grid" }, Fi = { class: "preview-context-panel" }, Zi = { class: "preview-context-panel" }, Qi = { class: "preview-caption" }, _i = {
  class: "studio-code-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "组件代码"
}, es = { class: "studio-modal-heading" }, ts = { class: "studio-code-tabs" }, ls = { tabindex: "0" }, ns = { class: "studio-code-footer" }, is = {
  class: "studio-shortcuts-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "快捷键"
}, ss = { class: "studio-modal-heading" }, os = { class: "shortcut-list" }, fs = {
  __name: "Studio",
  props: {
    initialConfig: Object,
    embedded: Boolean,
    targetName: String,
    applying: Boolean
  },
  emits: ["apply", "cancel"],
  setup(p, { emit: I }) {
    const L = Kt(), M = p, B = I, {
      config: o,
      selectedId: c,
      selected: s,
      tool: k,
      playing: x,
      snap: le,
      showGrid: j,
      showGuides: N,
      mirrorDraw: F,
      canUndo: Oe,
      canRedo: T,
      saveState: H,
      toast: oe,
      message: C,
      saveDraft: pe,
      record: m,
      undo: ae,
      redo: Z,
      choosePreset: $e,
      remove: ue,
      duplicate: re
    } = Rl({
      initialConfig: M.initialConfig,
      persist: !M.embedded,
      preserveContent: M.embedded
    }), U = b(!1), Me = JSON.stringify(o.value);
    function fe() {
      JSON.stringify(o.value) === Me ? B("cancel") : U.value = !0;
    }
    function Ee() {
      try {
        B("apply", ze(o.value));
      } catch (i) {
        C(i.message);
      }
    }
    function Re() {
      try {
        sessionStorage.setItem(
          "astra:header-transfer",
          JSON.stringify({ config: ze(o.value), createdAt: Date.now() })
        ), pe(), location.assign(Ke("/?headerImport=1"));
      } catch {
        C("无法传递设计，请导出配置后在组件设置中导入");
      }
    }
    const ne = b("全部"), Ae = P(
      () => Xe.filter((i) => ne.value === "全部" || i.family === ne.value)
    ), ce = P(() => Xe.find((i) => i.id === s.value?.effect));
    function g(i) {
      s.value && (Object.assign(s.value, {
        effect: i.id,
        width: i.width,
        duration: i.duration,
        tail: i.tail,
        glow: i.glow
      }), m());
    }
    const z = b("presets"), K = b(""), Q = b("全部"), _ = b(!1), G = b(!1), W = b(!1), O = b(!1), me = b(!1), be = b("vue"), Pe = b(!1), $ = b([]), q = b(null), ie = b(null), de = b(null), _e = b(null), et = b(null), R = b(1), Ve = b("header"), De = b(1600), Ie = b(!1);
    let A = null, tt = !0, lt = null;
    Et([_, G, O], async ([i, e, n]) => {
      i || e || n ? (lt = document.activeElement, await Wt(), document.querySelector(".studio-modal-backdrop [role=dialog]")?.querySelector("button,select")?.focus()) : lt?.focus?.();
    });
    const nt = P(
      () => Ye.filter(
        (i) => (Q.value === "全部" || (Q.value === "新作" ? i.fresh : i.tag.startsWith(Q.value))) && (i.name + i.en + i.tag).toLowerCase().includes(K.value.toLowerCase())
      )
    ), Le = P(() => Ye.find((i) => i.id === o.value.presetId)), Vt = P(
      () => ft(
        [...$.value, ...q.value ? [q.value] : []],
        k.value === "curve" ? "curve" : "line"
      )
    ), it = P(
      () => be.value === "json" ? JSON.stringify(o.value, null, 2) : rl(o.value)
    ), ge = P(() => al(o.value.lines, sl)), st = P(
      () => ge.value.find((i) => i.line.id === c.value)?.paths || []
    ), ot = P(
      () => ge.value.reduce((i, e) => i + e.paths.filter((n) => n.trimmed).length, 0)
    ), Dt = P(() => o.value.lines.reduce((i, e) => i + e.points.length, 0));
    function It(i) {
      $e(i), i.fresh && (j.value = !1, N.value = !1);
    }
    function J(i) {
      $.value = [], q.value = null, k.value = i;
    }
    function Be(i) {
      const e = de.value.getBoundingClientRect(), n = {
        x: (i.clientX - e.left) / e.width * ul,
        y: (i.clientY - e.top) / e.height * o.value.height
      };
      return le.value && (n.x = Math.round(n.x / 10) * 10, n.y = Math.round(n.y / 10) * 10), n.x = Math.max(0, Math.min(1600, n.x)), n.y = Math.max(0, Math.min(o.value.height, n.y)), n;
    }
    function Nt(i) {
      if (i.button !== 0) return;
      if (k.value === "select") {
        c.value = null;
        return;
      }
      const e = Be(i);
      if (i.shiftKey && $.value.length) {
        const n = $.value.at(-1);
        Math.abs(e.x - n.x) > Math.abs(e.y - n.y) ? e.y = n.y : e.x = n.x;
      }
      i.detail !== 2 && ($.value.push(e), q.value = e);
    }
    function Tt(i) {
      if (ie.value = Be(i), A) {
        const e = ie.value;
        if (A.kind === "node") {
          const n = o.value.lines.find((f) => f.id === A.id);
          n && (n.points[A.index] = { x: A.mirrored ? 1600 - e.x : e.x, y: e.y });
        } else
          o.value.titleX = Math.max(0, Math.min(1600, e.x - A.offsetX)), o.value.titleY = Math.max(0, Math.min(o.value.height, e.y - A.offsetY));
        return;
      }
      $.value.length && (q.value = ie.value);
    }
    function Ht(i, e, n = !1) {
      k.value === "select" && (i.preventDefault(), A = { kind: "node", id: c.value, index: e, mirrored: n }, de.value.setPointerCapture(i.pointerId), i.stopPropagation());
    }
    function Ut(i) {
      if (k.value !== "select") return;
      i.preventDefault(), c.value = "title";
      const e = Be(i);
      A = {
        kind: "title",
        offsetX: e.x - o.value.titleX,
        offsetY: e.y - o.value.titleY
      }, de.value.setPointerCapture(i.pointerId), i.stopPropagation();
    }
    function at(i) {
      A && (A = null, m(), de.value?.hasPointerCapture(i.pointerId) && de.value.releasePointerCapture(i.pointerId));
    }
    function je() {
      if ($.value.length < 2) {
        $.value.length && C("再添加一个节点即可完成线条");
        return;
      }
      const i = "line-" + crypto.randomUUID();
      o.value.lines.push({
        id: i,
        name: "自定义光轨 " + (o.value.lines.length + 1),
        points: $.value.map((e) => ({ ...e })),
        kind: k.value === "curve" ? "curve" : "line",
        color: o.value.accent,
        width: 1.8,
        duration: 5.5,
        tail: 100,
        glow: 5,
        opacity: 1,
        mirror: F.value,
        visible: !0,
        effect: "comet",
        direction: "forward"
      }), c.value = i, $.value = [], q.value = null, k.value = "select", m(), C("光轨已完成，交点已自动裁剪");
    }
    function Ot(i) {
      k.value === "select" && (c.value = i, N.value = !0);
    }
    function Rt(i) {
      i.visible = !i.visible, m();
    }
    function ut(i) {
      if (s.value) {
        if (s.value.points.length <= 2) {
          C("一条光轨至少需要两个节点");
          return;
        }
        s.value.points.splice(i, 1), m();
      }
    }
    function At() {
      if (!s.value) return;
      const i = s.value.points, e = Math.floor((i.length - 1) / 2), n = i[e], f = i[e + 1];
      i.splice(e + 1, 0, { x: Math.round((n.x + f.x) / 2), y: Math.round((n.y + f.y) / 2) }), m(), C("已在中间增加节点，可拖动调整");
    }
    function rt() {
      if ($.value.length) {
        $.value.pop();
        return;
      }
      ae();
    }
    function dt(i) {
      if (M.embedded && i.key === "Tab" && !_.value && !G.value && !O.value) {
        const n = document.querySelector(".header-studio.is-embedded"), f = [
          ...n.querySelectorAll(
            'button:not([disabled]),a[href],input:not([hidden]),select,textarea,[tabindex="0"]'
          )
        ].filter((w) => w.getClientRects().length);
        i.shiftKey && (document.activeElement === f[0] || !n.contains(document.activeElement)) ? (i.preventDefault(), f.at(-1)?.focus()) : !i.shiftKey && (document.activeElement === f.at(-1) || !n.contains(document.activeElement)) && (i.preventDefault(), f[0]?.focus());
      }
      if (i.key === "Tab" && (_.value || G.value || O.value)) {
        const n = document.querySelector(".studio-modal-backdrop [role=dialog]"), f = [
          ...n?.querySelectorAll(
            "button:not([disabled]),select,input,textarea,pre[tabindex]"
          ) || []
        ], w = f[0], V = f.at(-1);
        i.shiftKey && (document.activeElement === w || !n?.contains(document.activeElement)) ? (i.preventDefault(), V?.focus()) : !i.shiftKey && (document.activeElement === V || !n?.contains(document.activeElement)) && (i.preventDefault(), w?.focus());
        return;
      }
      const e = /INPUT|TEXTAREA|SELECT/.test(i.target.tagName) || i.target.isContentEditable;
      if (i.key === "Escape") {
        if (U.value) {
          U.value = !1;
          return;
        }
        G.value ? G.value = !1 : _.value ? Ge() : O.value ? O.value = !1 : $.value.length ? J("select") : W.value ? W.value = !1 : M.embedded && fe();
        return;
      }
      if (!e && !(G.value || _.value || O.value)) {
        if ((i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "z") {
          i.preventDefault(), i.shiftKey ? Z() : rt();
          return;
        }
        if ((i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "d") {
          i.preventDefault(), re();
          return;
        }
        i.key === "Enter" ? (i.preventDefault(), je()) : i.key === "Delete" || i.key === "Backspace" ? (i.preventDefault(), $.value.length ? $.value.pop() : ue()) : i.code === "Space" ? (i.preventDefault(), x.value = !x.value) : i.key.toLowerCase() === "v" ? J("select") : i.key.toLowerCase() === "p" ? J("line") : i.key.toLowerCase() === "b" ? J("curve") : i.key.toLowerCase() === "g" && (j.value = !j.value);
      }
    }
    function vt(i) {
      i.target.closest(".export-group") || (W.value = !1);
    }
    qt(() => {
      M.embedded && document.querySelector(".header-studio.is-embedded .studio-top-actions button")?.focus(), document.addEventListener("keydown", dt), document.addEventListener("pointerdown", vt);
    }), Pt(() => {
      document.body.style.overflow = "", document.removeEventListener("keydown", dt), document.removeEventListener("pointerdown", vt);
    });
    function pt() {
      _.value = !0, tt = x.value, x.value = !0, document.body.style.overflow = "hidden";
    }
    function Ge() {
      _.value = !1, x.value = tt, document.body.style.overflow = "";
    }
    function Lt() {
      Ze(
        new Blob([JSON.stringify(o.value, null, 2)], { type: "application/json" }),
        "header.config.json"
      ), W.value = !1, C("可编辑配置已下载");
    }
    async function ye(i = "zip") {
      if (!me.value) {
        me.value = !0, W.value = !1;
        try {
          if (i === "vue") {
            const e = await xl(o.value);
            Ze(new Blob([e], { type: "text/plain;charset=utf-8" }), "DashboardHeader.vue");
          } else Ze(await zl(o.value), "header-studio-component.zip");
          C(
            i === "vue" ? "Vue 组件已下载，背景已内嵌" : "组件包已下载，包含背景、配置和使用说明"
          );
        } catch (e) {
          C(e.message || "导出失败，请重试");
        } finally {
          me.value = !1;
        }
      }
    }
    async function Bt() {
      try {
        await navigator.clipboard.writeText(it.value), Pe.value = !0, setTimeout(() => Pe.value = !1, 2e3);
      } catch {
        C("无法访问剪贴板，请选择代码后复制");
      }
    }
    async function jt(i) {
      const e = i.target.files?.[0];
      if (i.target.value = "", !!e) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(e.type)) {
          C("请选择 PNG、JPG 或 WebP 图片");
          return;
        }
        if (e.size > 3 * 1024 * 1024) {
          C("请选择 3 MB 以内的图片，以便自动保存草稿");
          return;
        }
        Ie.value = !0;
        try {
          const n = await new Promise((V, se) => {
            const X = new FileReader();
            X.onload = () => V(X.result), X.onerror = se, X.readAsDataURL(e);
          }), f = await new Promise((V, se) => {
            const X = new window.Image();
            X.onload = () => V({ width: X.naturalWidth, height: X.naturalHeight }), X.onerror = se, X.src = n;
          }), w = Math.min(f.height, f.width * o.value.height / 1600);
          o.value.background = {
            url: n,
            ...f,
            crop: { x: 0, y: (f.height - w) / 2, w: f.width, h: w },
            opacity: 1
          }, o.value.presetId = "custom", m(), C("背景已导入，可在画布参数中调整裁切");
        } catch {
          C("图片读取失败，请更换图片");
        } finally {
          Ie.value = !1;
        }
      }
    }
    async function Gt(i) {
      const e = i.target.files?.[0];
      if (i.target.value = "", !!e) {
        if (e.size > 6 * 1024 * 1024) {
          C("配置文件过大，请选择 6 MB 以内的 JSON");
          return;
        }
        try {
          o.value = ze(JSON.parse(await e.text())), c.value = o.value.lines[0]?.id || "title", m(), C("配置已恢复，可继续编辑");
        } catch (n) {
          C(n.message || "配置导入失败");
        }
      }
    }
    function Jt() {
      re(), C("光轨已复制");
    }
    function Xt() {
      c.value = "title", J("select");
    }
    function Yt() {
      const i = Le.value;
      i && (o.value.background = Qe(i).background, m(), C("背景裁切已恢复"));
    }
    return (i, e) => (a(), r("div", {
      class: y(["header-studio", { "is-embedded": p.embedded }]),
      role: p.embedded ? "dialog" : void 0,
      "aria-modal": p.embedded ? !0 : void 0,
      "aria-label": p.embedded ? "编辑科技 Header" : void 0
    }, [
      t("header", Ll, [
        p.embedded ? h("", !0) : (a(), r("a", {
          key: 0,
          class: "studio-logo",
          href: l(Ke)("/header-studio/"),
          "aria-label": "Header Studio 首页"
        }, [
          t("span", null, [
            u(l(he), {
              size: 20,
              "stroke-width": 1.7
            })
          ]),
          e[67] || (e[67] = t("strong", null, [
            v("Header"),
            t("span", null, "Studio"),
            t("i", null, "BETA")
          ], -1))
        ], 8, Bl)),
        p.embedded ? (a(), r("div", jl, [
          u(l(he), { size: 20 }),
          e[68] || (e[68] = t("strong", null, "Header Studio", -1)),
          e[69] || (e[69] = t("span", null, "编辑组件", -1))
        ])) : h("", !0),
        t("div", Gl, [
          p.embedded ? (a(), r("button", {
            key: 0,
            onClick: fe
          }, d(p.targetName || "新的科技 Header"), 1)) : (a(), r("a", {
            key: 1,
            href: l(Ke)("/")
          }, "大屏工作空间", 8, Jl)),
          u(l(bt), { size: 12 }),
          e[70] || (e[70] = t("span", null, "Header 设计器", -1))
        ]),
        t("div", Xl, [
          p.embedded ? (a(), r("button", {
            key: 1,
            class: "studio-btn secondary",
            disabled: p.applying,
            onClick: fe
          }, " 取消", 8, Yl)) : (a(), r("button", {
            key: 0,
            class: "studio-btn secondary",
            onClick: Re
          }, [
            u(l(he), { size: 14 }),
            e[71] || (e[71] = v("用于大屏", -1))
          ])),
          t("span", Kl, [
            e[72] || (e[72] = t("i", null, null, -1)),
            v(d(l(H)), 1)
          ]),
          t("button", {
            class: "studio-btn secondary",
            onClick: pt
          }, [
            u(l(gt), { size: 15 }),
            e[73] || (e[73] = v("预览", -1))
          ]),
          p.embedded ? (a(), r("button", {
            key: 2,
            class: "studio-btn primary",
            disabled: p.applying,
            onClick: Ee
          }, [
            u(l(Ce), { size: 15 }),
            v(d(p.applying ? "正在保存…" : "应用到组件"), 1)
          ], 8, Wl)) : h("", !0),
          t("div", ql, [
            t("button", {
              class: y(["studio-btn", p.embedded ? "secondary" : "primary"]),
              disabled: me.value,
              onClick: e[0] || (e[0] = (n) => ye())
            }, [
              u(l(We), { size: 15 }),
              v(d(me.value ? "正在打包…" : "导出组件"), 1)
            ], 10, Fl),
            t("button", {
              class: "studio-export-more",
              "aria-expanded": W.value,
              "aria-label": "更多导出方式",
              onClick: e[1] || (e[1] = (n) => W.value = !W.value)
            }, [
              u(l(dl), { size: 14 })
            ], 8, Zl),
            W.value ? (a(), r("div", Ql, [
              e[77] || (e[77] = t("span", null, "导出你的设计", -1)),
              t("button", {
                onClick: e[2] || (e[2] = (n) => ye())
              }, [
                u(l(yt), { size: 15 }),
                e[74] || (e[74] = t("div", null, [
                  v("完整组件包 "),
                  t("small", null, ".zip · 组件 + 背景 + 配置")
                ], -1))
              ]),
              t("button", {
                onClick: e[3] || (e[3] = (n) => ye("vue"))
              }, [
                u(l(Ne), { size: 15 }),
                e[75] || (e[75] = t("div", null, [
                  v("Vue 单文件组件 "),
                  t("small", null, ".vue · 背景内嵌，即拿即用")
                ], -1))
              ]),
              t("button", { onClick: Lt }, [
                u(l(vl), { size: 15 }),
                e[76] || (e[76] = t("div", null, [
                  v("可编辑配置 "),
                  t("small", null, ".json · 随时导入继续设计")
                ], -1))
              ])
            ])) : h("", !0)
          ])
        ])
      ]),
      U.value ? (a(), r("div", _l, [
        e[78] || (e[78] = t("span", null, "还有未应用的修改，离开后将丢弃本次编辑。", -1)),
        t("button", {
          onClick: e[4] || (e[4] = (n) => U.value = !1)
        }, "继续编辑"),
        t("button", {
          disabled: p.applying,
          onClick: e[5] || (e[5] = (n) => B("cancel"))
        }, "放弃修改", 8, en),
        t("button", {
          disabled: p.applying,
          onClick: Ee
        }, "应用并返回", 8, tn)
      ])) : h("", !0),
      p.embedded ? (a(), r("div", ln, [
        e[79] || (e[79] = t("i", null, null, -1)),
        v("正在编辑「" + d(p.targetName || "新的科技 Header") + "」 · 与画布共用同一套渲染和配置 · 应用后可整体撤销 ", 1)
      ])) : h("", !0),
      t("div", nn, [
        t("aside", sn, [
          t("div", on, [
            t("button", {
              class: y({ active: z.value === "presets" }),
              onClick: e[6] || (e[6] = (n) => z.value = "presets")
            }, [
              u(l(qe), { size: 15 }),
              e[80] || (e[80] = v("背景素材", -1))
            ], 2),
            t("button", {
              class: y({ active: z.value === "layers" }),
              onClick: e[7] || (e[7] = (n) => z.value = "layers")
            }, [
              u(l(yt), { size: 15 }),
              e[81] || (e[81] = v("图层 ", -1)),
              t("small", null, d(l(o).lines.length + 1), 1)
            ], 2)
          ]),
          z.value === "presets" ? (a(), r(S, { key: 0 }, [
            t("div", an, [
              e[83] || (e[83] = t("span", { class: "studio-eyebrow" }, "CURATED COLLECTION", -1)),
              t("h2", null, [
                e[82] || (e[82] = v(" 从一张好背景开始", -1)),
                t("span", null, d(String(l(Ye).length).padStart(2, "0")), 1)
              ]),
              e[84] || (e[84] = t("p", null, "为大屏而生，光轨已经为你对齐。", -1))
            ]),
            t("div", un, [
              u(l(kt), { size: 14 }),
              ke(t("input", {
                "onUpdate:modelValue": e[8] || (e[8] = (n) => K.value = n),
                "aria-label": "搜索背景",
                placeholder: "搜索风格、场景…"
              }, null, 512), [
                [Je, K.value]
              ]),
              e[85] || (e[85] = t("span", null, "⌕", -1))
            ]),
            t("div", rn, [
              (a(), r(S, null, E(["全部", "新作", "城市", "园区", "农业", "工业", "通用"], (n) => t("button", {
                class: y({ active: Q.value === n }),
                onClick: (f) => Q.value = n
              }, d(n), 11, dn)), 64))
            ]),
            t("div", vn, [
              (a(!0), r(S, null, E(nt.value, (n) => (a(), r("button", {
                key: n.id,
                class: y(["studio-preset", { active: l(o).presetId === n.id }]),
                onClick: (f) => It(n)
              }, [
                t("div", fn, [
                  (a(), r("svg", cn, [
                    e[86] || (e[86] = t("rect", {
                      width: "1600",
                      height: "300",
                      fill: "#06121e"
                    }, null, -1)),
                    (a(), r("svg", {
                      width: "1600",
                      height: "300",
                      viewBox: `${n.background.crop.x} ${n.background.crop.y} ${n.background.crop.w} ${n.background.crop.h}`,
                      preserveAspectRatio: "none"
                    }, [
                      t("image", {
                        href: n.thumbnail || n.background.url,
                        width: n.background.width,
                        height: n.background.height,
                        style: D({ filter: n.background.filter || "none" })
                      }, null, 12, bn)
                    ], 8, mn)),
                    t("text", gn, d(n.title.slice(0, 6)), 1)
                  ])),
                  n.fresh ? (a(), r("span", yn, "NEW")) : h("", !0),
                  l(o).presetId === n.id ? (a(), r("span", kn, [
                    u(l(Ce), { size: 11 })
                  ])) : h("", !0)
                ]),
                t("div", hn, [
                  t("div", null, [
                    t("strong", null, d(n.name), 1),
                    t("span", null, d(n.en), 1)
                  ]),
                  t("small", null, [
                    t("i", {
                      style: D({ background: n.color })
                    }, null, 4),
                    v(d(n.tag), 1)
                  ])
                ])
              ], 10, pn))), 128)),
              nt.value.length ? h("", !0) : (a(), r("div", Cn, [
                u(l(kt), { size: 22 }),
                e[87] || (e[87] = t("p", null, "没有找到匹配背景", -1)),
                t("button", {
                  onClick: e[9] || (e[9] = (n) => {
                    K.value = "", Q.value = "全部";
                  })
                }, " 查看全部预设 ")
              ]))
            ]),
            t("button", {
              class: "studio-upload",
              disabled: Ie.value,
              onClick: e[10] || (e[10] = (n) => _e.value.click())
            }, [
              u(l(ht), { size: 17 }),
              t("div", null, [
                t("strong", null, d(Ie.value ? "正在读取图片…" : "上传自己的背景"), 1),
                e[88] || (e[88] = t("span", null, "PNG / JPG / WebP · 最大 3 MB", -1))
              ]),
              u(l(Te), { size: 14 })
            ], 8, wn),
            t("input", {
              ref_key: "fileInput",
              ref: _e,
              type: "file",
              accept: "image/png,image/jpeg,image/webp",
              hidden: "",
              onChange: jt
            }, null, 544)
          ], 64)) : (a(), r(S, { key: 1 }, [
            e[92] || (e[92] = t("div", { class: "studio-library-intro" }, [
              t("span", { class: "studio-eyebrow" }, "COMPOSITION"),
              t("h2", null, "每一层，都可掌控"),
              t("p", null, "选择光轨，在画布上拖动节点。")
            ], -1)),
            t("div", xn, [
              t("button", {
                class: y(["studio-layer", { active: l(c) === "title" }]),
                onClick: Xt
              }, [
                u(l(Ue), { size: 17 }),
                t("span", null, [
                  e[89] || (e[89] = t("strong", null, "标题与副标题", -1)),
                  t("small", null, d(l(o).title), 1)
                ])
              ], 2),
              (a(!0), r(S, null, E([...l(o).lines].reverse(), (n) => (a(), r("div", {
                key: n.id,
                class: y(["studio-layer", { active: l(c) === n.id, hidden: !n.visible }])
              }, [
                t("button", {
                  class: "layer-select",
                  onClick: (f) => {
                    c.value = n.id, J("select");
                  }
                }, [
                  (a(), Y(ee(n.kind === "curve" ? l(xe) : l(we)), { size: 17 })),
                  t("span", null, [
                    t("strong", null, d(n.name), 1),
                    t("small", null, d(n.points.length) + " 个节点 " + d(n.mirror ? "· 镜像" : ""), 1)
                  ]),
                  t("i", {
                    style: D({ background: n.color })
                  }, null, 4)
                ], 8, zn),
                t("button", {
                  class: "layer-eye",
                  "aria-label": n.visible ? "隐藏" + n.name : "显示" + n.name,
                  onClick: (f) => Rt(n)
                }, [
                  (a(), Y(ee(n.visible ? l(gt) : l(pl)), { size: 14 }))
                ], 8, Sn)
              ], 2))), 128)),
              t("div", {
                class: "studio-layer studio-bg-layer",
                onClick: e[11] || (e[11] = (n) => c.value = null)
              }, [
                u(l(qe), { size: 17 }),
                t("span", null, [
                  e[90] || (e[90] = t("strong", null, "背景素材", -1)),
                  t("small", null, d(Le.value?.name || "自定义图片"), 1)
                ])
              ])
            ]),
            t("button", {
              class: "studio-add-layer",
              onClick: e[12] || (e[12] = (n) => {
                J("line"), l(C)("在画布上点击添加节点，Enter 完成绘制");
              })
            }, [
              u(l(Te), { size: 15 }),
              e[91] || (e[91] = v("绘制新光轨 ", -1))
            ])
          ], 64)),
          t("div", $n, [
            e[94] || (e[94] = t("span", null, [
              t("i"),
              v("所有设计在你的浏览器中完成")
            ], -1)),
            t("button", {
              onClick: e[13] || (e[13] = (n) => O.value = !0)
            }, [
              u(l(Fe), { size: 14 }),
              e[93] || (e[93] = v("快捷键", -1))
            ])
          ])
        ]),
        t("main", Mn, [
          t("div", En, [
            t("div", null, [
              e[95] || (e[95] = t("span", { class: "studio-document-dot" }, null, -1)),
              t("strong", null, d(Le.value?.name || "自定义 Header"), 1),
              e[96] || (e[96] = t("span", { class: "studio-document-type" }, "HEADER", -1))
            ]),
            t("div", Pn, [
              t("button", {
                disabled: !l(Oe) && !$.value.length,
                title: "撤销 ⌘Z",
                "aria-label": "撤销",
                onClick: rt
              }, [
                u(l(fl), { size: 16 })
              ], 8, Vn),
              t("button", {
                disabled: !l(T),
                title: "重做 ⌘⇧Z",
                "aria-label": "重做",
                onClick: e[14] || (e[14] = (...n) => l(Z) && l(Z)(...n))
              }, [
                u(l(cl), { size: 16 })
              ], 8, Dn),
              e[99] || (e[99] = t("i", null, null, -1)),
              t("button", {
                title: "导入配置",
                "aria-label": "导入配置",
                onClick: e[15] || (e[15] = (n) => et.value.click())
              }, [
                u(l(ht), { size: 14 }),
                e[97] || (e[97] = t("span", null, "导入", -1))
              ]),
              t("button", {
                title: "查看组件代码",
                "aria-label": "查看组件代码",
                onClick: e[16] || (e[16] = (n) => G.value = !0)
              }, [
                u(l(Ne), { size: 16 }),
                e[98] || (e[98] = t("span", null, "代码", -1))
              ])
            ])
          ]),
          t("div", In, [
            t("div", Nn, [
              t("div", Tn, [
                t("button", {
                  class: y({ active: l(k) === "select" }),
                  title: "选择 / 移动 V",
                  "aria-label": "选择工具",
                  onClick: e[17] || (e[17] = (n) => J("select"))
                }, [
                  u(l(Ct), { size: 17 })
                ], 2),
                t("button", {
                  class: y({ active: l(k) === "line" }),
                  title: "绘制折线 P",
                  "aria-label": "绘制折线",
                  onClick: e[18] || (e[18] = (n) => J("line"))
                }, [
                  u(l(we), { size: 18 })
                ], 2),
                t("button", {
                  class: y({ active: l(k) === "curve" }),
                  title: "绘制曲线 B",
                  "aria-label": "绘制曲线",
                  onClick: e[19] || (e[19] = (n) => J("curve"))
                }, [
                  u(l(xe), { size: 19 })
                ], 2)
              ]),
              e[100] || (e[100] = t("i", null, null, -1)),
              t("button", {
                class: y({ active: l(j) }),
                title: "显示网格 G",
                "aria-label": "显示网格",
                "aria-pressed": l(j),
                onClick: e[20] || (e[20] = (n) => j.value = !l(j))
              }, [
                u(l(ml), { size: 16 })
              ], 10, Hn),
              t("button", {
                class: y({ active: l(le) }),
                title: "吸附到 10px 网格",
                "aria-label": "网格吸附",
                "aria-pressed": l(le),
                onClick: e[21] || (e[21] = (n) => le.value = !l(le))
              }, [
                u(l(bl), { size: 16 })
              ], 10, Un),
              t("button", {
                class: y({ active: l(N) }),
                title: "显示参考线与节点",
                "aria-label": "显示参考线",
                "aria-pressed": l(N),
                onClick: e[22] || (e[22] = (n) => N.value = !l(N))
              }, [
                u(l(El), { size: 16 })
              ], 10, On),
              e[101] || (e[101] = t("i", null, null, -1)),
              t("button", {
                class: y({ active: l(F) }),
                title: "新线条左右镜像",
                "aria-label": "绘制镜像",
                "aria-pressed": l(F),
                onClick: e[23] || (e[23] = (n) => F.value = !l(F))
              }, [
                u(l(gl), { size: 17 })
              ], 10, Rn),
              e[102] || (e[102] = t("i", null, null, -1)),
              t("button", {
                class: "tool-play",
                title: l(x) ? "暂停动画 Space" : "播放动画 Space",
                "aria-label": l(x) ? "暂停动画" : "播放动画",
                onClick: e[24] || (e[24] = (n) => x.value = !l(x))
              }, [
                (a(), Y(ee(l(x) ? l(wt) : l(xt)), { size: 15 })),
                t("span", null, d(l(x) ? "播放中" : "已暂停"), 1),
                t("span", {
                  class: y(["playing-dot", { paused: !l(x) }])
                }, null, 2)
              ], 8, An)
            ]),
            e[118] || (e[118] = t("div", { class: "studio-canvas-heading" }, [
              t("div", null, [
                t("span", { class: "studio-eyebrow" }, "YOUR NEXT GREAT HEADER"),
                t("h1", null, [
                  v("让灵感，沿着光的轨迹发生"),
                  t("span", null, "。")
                ])
              ]),
              t("p", null, "自由绘制 · 实时呈现 · 即刻交付")
            ], -1)),
            t("div", Ln, [
              t("div", {
                class: "studio-board-wrap",
                style: D({ width: R.value * 100 + "%" })
              }, [
                t("div", Bn, [
                  t("span", null, [
                    e[103] || (e[103] = t("i", null, null, -1)),
                    e[104] || (e[104] = v("HEADER CANVAS ", -1)),
                    t("b", null, d(l(o).width) + " × " + d(l(o).height), 1)
                  ]),
                  t("span", null, [
                    v(d(Math.round(R.value * 100)) + "% ", 1),
                    e[105] || (e[105] = t("small", null, "适应画布", -1))
                  ])
                ]),
                t("div", {
                  ref_key: "stage",
                  ref: de,
                  class: y(["studio-board", { drawing: l(k) !== "select" }]),
                  style: D({ aspectRatio: `1600 / ${l(o).height}` }),
                  onPointermove: Tt,
                  onPointerup: at,
                  onPointercancel: at,
                  onPointerleave: e[25] || (e[25] = (n) => {
                    ie.value = null, q.value = null;
                  })
                }, [
                  u(ct, {
                    config: l(o),
                    playing: l(x),
                    "resolved-paths": ge.value
                  }, null, 8, ["config", "playing", "resolved-paths"]),
                  (a(), r("svg", {
                    class: "studio-interaction",
                    viewBox: `0 0 1600 ${l(o).height}`,
                    preserveAspectRatio: "none",
                    onPointerdown: Nt,
                    onDblclick: ve(je, ["prevent"])
                  }, [
                    e[106] || (e[106] = t("defs", null, [
                      t("pattern", {
                        id: "studio-grid",
                        width: "40",
                        height: "40",
                        patternUnits: "userSpaceOnUse"
                      }, [
                        t("path", {
                          d: "M40 0H0V40",
                          fill: "none",
                          stroke: "#7facc0",
                          "stroke-width": ".4",
                          opacity: ".3"
                        })
                      ])
                    ], -1)),
                    l(j) ? (a(), r("rect", {
                      key: 0,
                      width: "1600",
                      height: l(o).height,
                      fill: "url(#studio-grid)",
                      "pointer-events": "none"
                    }, null, 8, Gn)) : h("", !0),
                    l(N) ? (a(), r("g", Jn, [
                      t("path", {
                        d: `M800 0V${l(o).height}`
                      }, null, 8, Xn),
                      t("path", {
                        d: `M0 ${l(o).titleY}H1600`
                      }, null, 8, Yn)
                    ])) : h("", !0),
                    l(k) === "select" ? (a(), r(S, { key: 2 }, [
                      t("rect", {
                        x: l(o).titleX - Math.max(
                          210,
                          l(o).title.length * (l(o).fontSize + l(o).letterSpacing) * 0.48
                        ),
                        y: l(o).titleY - l(o).fontSize,
                        width: Math.max(
                          420,
                          l(o).title.length * (l(o).fontSize + l(o).letterSpacing) * 0.96
                        ),
                        height: l(o).fontSize + 46,
                        fill: "transparent",
                        class: "studio-title-hit",
                        stroke: l(c) === "title" ? "#70ddca" : "none",
                        "stroke-dasharray": "4 4",
                        "stroke-width": ".8",
                        onPointerdown: Ut
                      }, null, 40, Kn),
                      (a(!0), r(S, null, E(ge.value, ({ line: n, paths: f }) => (a(), r("g", {
                        key: n.id
                      }, [
                        (a(!0), r(S, null, E(f, (w, V) => (a(), r("path", {
                          key: V,
                          d: w.d,
                          fill: "none",
                          stroke: "transparent",
                          "stroke-width": "18",
                          class: "studio-line-hit",
                          onPointerdown: ve((se) => Ot(n.id), ["stop"])
                        }, null, 40, Wn))), 128))
                      ]))), 128)),
                      l(s) && l(s).visible && l(N) ? (a(!0), r(S, { key: 0 }, E(l(s).mirror ? [l(s).points, l(mt)(l(s).points)] : [l(s).points], (n, f) => (a(), r("g", { key: f }, [
                        t("path", {
                          d: st.value[f]?.d,
                          fill: "none",
                          stroke: "#b1fff0",
                          "stroke-width": ".8",
                          "stroke-dasharray": "4 5",
                          opacity: ".85",
                          "pointer-events": "none"
                        }, null, 8, qn),
                        (a(!0), r(S, null, E(n, (w, V) => (a(), r("circle", {
                          key: V,
                          cx: w.x,
                          cy: w.y,
                          r: "5",
                          fill: "#0b2833",
                          stroke: "#9af1da",
                          "stroke-width": "1.4",
                          class: "studio-node",
                          onPointerdown: (se) => Ht(se, V, f === 1),
                          onDblclick: ve((se) => ut(V), ["stop", "prevent"])
                        }, [
                          t("title", null, " 节点 " + d(V + 1) + " · " + d(Math.round(w.x)) + ", " + d(Math.round(w.y)) + " · 双击删除 ", 1)
                        ], 40, Fn))), 128))
                      ]))), 128)) : h("", !0)
                    ], 64)) : h("", !0),
                    $.value.length ? (a(), r("g", Zn, [
                      t("path", { d: Vt.value }, null, 8, Qn),
                      l(F) ? (a(), r("path", {
                        key: 0,
                        d: l(ft)(
                          l(mt)([...$.value, ...q.value ? [q.value] : []]),
                          l(k) === "curve" ? "curve" : "line"
                        ),
                        opacity: ".55"
                      }, null, 8, _n)) : h("", !0),
                      (a(!0), r(S, null, E($.value, (n, f) => (a(), r("circle", {
                        key: f,
                        cx: n.x,
                        cy: n.y,
                        r: "4",
                        fill: "#08232d"
                      }, null, 8, ei))), 128))
                    ])) : h("", !0)
                  ], 40, jn))
                ], 38),
                t("div", ti, [
                  t("span", null, [
                    (a(), Y(ee(l(k) === "select" ? l(Ct) : l(we)), { size: 12 })),
                    v(d(l(k) === "select" ? l(N) ? "选择光轨可拖动节点 · 拖动标题调整位置" : "点击光轨进入节点编辑 · 拖动标题调整位置" : "点击添加节点 · Shift 水平/垂直 · Enter 或双击完成"), 1)
                  ]),
                  ie.value ? (a(), r("span", li, [
                    v("X " + d(Math.round(ie.value.x).toString().padStart(4, "0")) + " ", 1),
                    e[107] || (e[107] = t("i", null, "/", -1)),
                    v(" Y " + d(Math.round(ie.value.y).toString().padStart(3, "0")), 1)
                  ])) : h("", !0),
                  $.value.length ? (a(), r("button", {
                    key: 1,
                    class: "finish-drawing",
                    onClick: je
                  }, [
                    u(l(Ce), { size: 12 }),
                    e[108] || (e[108] = v("完成绘制 ", -1))
                  ])) : h("", !0)
                ])
              ], 4)
            ]),
            e[119] || (e[119] = t("div", { class: "studio-canvas-note" }, [
              t("span", { class: "canvas-note-line" }),
              t("span", null, "设计可见，灵感可用"),
              t("span", { class: "canvas-note-line" })
            ], -1)),
            t("div", ni, [
              t("article", null, [
                t("div", null, [
                  u(l(qe), { size: 17 })
                ]),
                e[109] || (e[109] = t("span", null, [
                  v("01"),
                  t("small", null, "精选背景")
                ], -1)),
                e[110] || (e[110] = t("p", null, "从精心调校的风格开始", -1))
              ]),
              t("article", null, [
                t("div", null, [
                  u(l(xe), { size: 18 })
                ]),
                e[111] || (e[111] = t("span", null, [
                  v("02"),
                  t("small", null, "勾勒光轨")
                ], -1)),
                e[112] || (e[112] = t("p", null, "让每条线与设计自然契合", -1))
              ]),
              t("article", null, [
                t("div", null, [
                  u(l(Ne), { size: 18 })
                ]),
                e[113] || (e[113] = t("span", null, [
                  v("03"),
                  t("small", null, "交付代码")
                ], -1)),
                e[114] || (e[114] = t("p", null, "独立 Vue 组件，直接使用", -1))
              ])
            ]),
            t("div", ii, [
              t("div", null, [
                e[116] || (e[116] = t("span", { class: "canvas-view-label" }, "视图", -1)),
                t("button", {
                  class: y({ active: Ve.value === "header" }),
                  onClick: e[26] || (e[26] = (n) => Ve.value = "header")
                }, " Header", 2),
                t("button", {
                  class: y({ active: Ve.value === "screen" }),
                  onClick: e[27] || (e[27] = (n) => {
                    Ve.value = "screen", pt();
                  })
                }, [
                  e[115] || (e[115] = v(" 大屏预览 ", -1)),
                  u(l(Sl), { size: 11 })
                ], 2)
              ]),
              t("div", null, [
                t("button", {
                  "aria-label": "缩小画布",
                  disabled: R.value <= 0.75,
                  onClick: e[28] || (e[28] = (n) => R.value = Math.max(0.75, R.value - 0.25))
                }, [
                  u(l(Ml), { size: 14 })
                ], 8, si),
                t("button", {
                  class: "zoom-fit",
                  onClick: e[29] || (e[29] = (n) => R.value = 1)
                }, d(Math.round(R.value * 100)) + "%", 1),
                t("button", {
                  "aria-label": "放大画布",
                  disabled: R.value >= 2,
                  onClick: e[30] || (e[30] = (n) => R.value = Math.min(2, R.value + 0.25))
                }, [
                  u(l(Te), { size: 14 })
                ], 8, oi),
                e[117] || (e[117] = t("i", null, null, -1)),
                t("button", {
                  "aria-label": "适应画布",
                  title: "适应画布",
                  onClick: e[31] || (e[31] = (n) => R.value = 1)
                }, [
                  u(l($l), { size: 15 })
                ])
              ])
            ])
          ]),
          t("footer", ai, [
            t("span", null, [
              e[120] || (e[120] = t("i", null, null, -1)),
              e[121] || (e[121] = v("Vue 3 / SVG Animation ", -1)),
              t("b", null, "交点自动裁剪" + d(ot.value ? " · " + ot.value + " 段已收口" : ""), 1)
            ]),
            t("span", null, [
              v(d(l(o).lines.length) + " 条光轨 · " + d(Dt.value) + " 个节点", 1),
              t("button", {
                onClick: e[32] || (e[32] = (n) => O.value = !0)
              }, [
                u(l(Fe), { size: 13 }),
                e[122] || (e[122] = v("快捷键 ", -1))
              ])
            ])
          ])
        ]),
        t("aside", ui, [
          t("div", ri, [
            u(l(yl), { size: 16 }),
            e[123] || (e[123] = t("h2", null, "设计参数", -1)),
            e[124] || (e[124] = t("span", null, "实时生效", -1))
          ]),
          t("div", di, [
            t("div", vi, [
              t("span", pi, d(l(s) ? "PATH PROPERTIES" : l(c) === "title" ? "TYPOGRAPHY" : "CANVAS SETTINGS"), 1),
              t("div", null, [
                (a(), Y(ee(
                  l(s) ? l(s).kind === "curve" ? l(xe) : l(we) : l(c) === "title" ? l(Ue) : l(he)
                ), { size: 18 })),
                l(s) ? ke((a(), r("input", {
                  key: 0,
                  "onUpdate:modelValue": e[33] || (e[33] = (n) => l(s).name = n),
                  "aria-label": "光轨名称",
                  maxlength: "40",
                  onChange: e[34] || (e[34] = (...n) => l(m) && l(m)(...n))
                }, null, 544)), [
                  [Je, l(s).name]
                ]) : (a(), r("strong", fi, d(l(c) === "title" ? "标题与副标题" : "画布与背景"), 1)),
                l(s) ? (a(), r("span", ci, d(l(s).mirror ? "镜像" : "单线"), 1)) : h("", !0)
              ])
            ]),
            l(s) ? (a(), r(S, { key: 0 }, [
              t("section", mi, [
                t("div", bi, [
                  e[125] || (e[125] = t("h3", null, "光轨样式", -1)),
                  t("button", {
                    "aria-label": "复制当前光轨",
                    title: "复制 ⌘D",
                    onClick: Jt
                  }, [
                    u(l(zt), { size: 13 })
                  ])
                ]),
                t("div", gi, [
                  t("label", null, [
                    e[126] || (e[126] = v("效果预设 ", -1)),
                    t("span", null, d(l(Xe).length) + " 款", 1)
                  ]),
                  t("div", yi, [
                    (a(), r(S, null, E(["全部", "流光", "光点", "幻影", "脉冲"], (n) => t("button", {
                      key: n,
                      class: y({ active: ne.value === n }),
                      "aria-pressed": ne.value === n,
                      onClick: (f) => ne.value = n
                    }, d(n), 11, ki)), 64))
                  ]),
                  t("div", hi, [
                    (a(!0), r(S, null, E(Ae.value, (n) => (a(), r("button", {
                      key: n.id,
                      class: y({ active: l(s).effect === n.id }),
                      title: n.description,
                      "aria-pressed": l(s).effect === n.id,
                      onClick: (f) => g(n)
                    }, [
                      u(Nl, { effect: n }, null, 8, ["effect"]),
                      t("span", null, [
                        v(d(n.name), 1),
                        l(s).effect === n.id ? (a(), Y(l(Ce), {
                          key: 0,
                          size: 10
                        })) : h("", !0)
                      ])
                    ], 10, Ci))), 128))
                  ]),
                  t("p", wi, [
                    e[127] || (e[127] = t("i", null, null, -1)),
                    v(d(ce.value?.description), 1)
                  ])
                ]),
                t("div", xi, [
                  e[128] || (e[128] = t("label", null, "光轨颜色", -1)),
                  t("div", null, [
                    ke(t("input", {
                      type: "color",
                      "onUpdate:modelValue": e[35] || (e[35] = (n) => l(s).color = n),
                      "aria-label": "光轨颜色",
                      onChange: e[36] || (e[36] = (...n) => l(m) && l(m)(...n))
                    }, null, 544), [
                      [Je, l(s).color]
                    ]),
                    t("input", {
                      value: l(s).color.toUpperCase(),
                      "aria-label": "光轨颜色 HEX",
                      maxlength: "7",
                      onChange: e[37] || (e[37] = (n) => /^#[0-9a-f]{6}$/i.test(n.target.value) ? (l(s).color = n.target.value, l(m)()) : n.target.value = l(s).color)
                    }, null, 40, zi)
                  ])
                ]),
                u(te, {
                  modelValue: l(s).width,
                  "onUpdate:modelValue": e[38] || (e[38] = (n) => l(s).width = n),
                  label: "线条宽度",
                  min: 0.3,
                  max: 8,
                  step: 0.1,
                  unit: "px",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"]),
                u(te, {
                  modelValue: l(s).glow,
                  "onUpdate:modelValue": e[39] || (e[39] = (n) => l(s).glow = n),
                  label: "发光强度",
                  min: 0,
                  max: 20,
                  unit: "px",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"]),
                u(te, {
                  modelValue: l(s).opacity,
                  "onUpdate:modelValue": e[40] || (e[40] = (n) => l(s).opacity = n),
                  label: "不透明度",
                  min: 0.1,
                  max: 1,
                  step: 0.05,
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"])
              ]),
              t("section", Si, [
                e[132] || (e[132] = t("div", { class: "inspector-section-title" }, [
                  t("h3", null, "运动节奏"),
                  t("span", { class: "subtle-live" }, [
                    t("i"),
                    v("SYNC")
                  ])
                ], -1)),
                u(te, {
                  modelValue: l(s).duration,
                  "onUpdate:modelValue": e[41] || (e[41] = (n) => l(s).duration = n),
                  label: "单次时长",
                  min: 1,
                  max: 20,
                  step: 0.5,
                  unit: "s",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"]),
                l(il).includes(l(s).effect) ? (a(), Y(te, {
                  key: 0,
                  modelValue: l(s).tail,
                  "onUpdate:modelValue": e[42] || (e[42] = (n) => l(s).tail = n),
                  label: "光尾长度",
                  min: 15,
                  max: 400,
                  unit: "‰",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"])) : h("", !0),
                t("div", $i, [
                  e[129] || (e[129] = t("label", null, "运动方向", -1)),
                  t("div", Mi, [
                    t("button", {
                      class: y({ active: l(s).direction === "forward" }),
                      onClick: e[43] || (e[43] = (n) => {
                        l(s).direction = "forward", l(m)();
                      })
                    }, " 起点 → 终点", 2),
                    t("button", {
                      class: y({ active: l(s).direction === "reverse" }),
                      onClick: e[44] || (e[44] = (n) => {
                        l(s).direction = "reverse", l(m)();
                      })
                    }, " 终点 → 起点 ", 2)
                  ])
                ]),
                t("label", Ei, [
                  e[130] || (e[130] = t("span", null, [
                    t("strong", null, "左右镜像"),
                    t("small", null, "共享运动节奏，始终同步")
                  ], -1)),
                  ke(t("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": e[45] || (e[45] = (n) => l(s).mirror = n),
                    onChange: e[46] || (e[46] = (...n) => l(m) && l(m)(...n))
                  }, null, 544), [
                    [Ft, l(s).mirror]
                  ]),
                  e[131] || (e[131] = t("i", null, null, -1))
                ])
              ]),
              t("section", Pi, [
                t("div", Vi, [
                  e[133] || (e[133] = t("h3", null, "几何与节点", -1)),
                  t("span", null, d(l(s).points.length) + " POINTS", 1)
                ]),
                t("div", Di, [
                  t("button", {
                    class: y({ active: l(s).kind === "line" }),
                    onClick: e[47] || (e[47] = (n) => {
                      l(s).kind = "line", l(m)();
                    })
                  }, [
                    u(l(we), { size: 13 }),
                    e[134] || (e[134] = v("折线", -1))
                  ], 2),
                  t("button", {
                    class: y({ active: l(s).kind === "curve" }),
                    onClick: e[48] || (e[48] = (n) => {
                      l(s).kind = "curve", l(m)();
                    })
                  }, [
                    u(l(xe), { size: 13 }),
                    e[135] || (e[135] = v("平滑曲线 ", -1))
                  ], 2)
                ]),
                st.value.some((n) => n.trimmed) ? (a(), r("p", Ii, [
                  u(l(St), { size: 13 }),
                  e[136] || (e[136] = v("交点后的多余部分已裁剪，原始节点可继续编辑。 ", -1))
                ])) : h("", !0),
                t("button", {
                  class: "add-point-button",
                  onClick: At
                }, [
                  u(l(Te), { size: 13 }),
                  e[137] || (e[137] = v("增加节点", -1))
                ]),
                t("div", Ni, [
                  (a(!0), r(S, null, E(l(s).points, (n, f) => (a(), r("div", { key: f }, [
                    t("span", null, d(String(f + 1).padStart(2, "0")), 1),
                    t("label", null, [
                      e[138] || (e[138] = v("X", -1)),
                      t("input", {
                        type: "number",
                        value: Math.round(n.x),
                        min: "0",
                        max: "1600",
                        "aria-label": "节点" + (f + 1) + "横坐标",
                        onInput: (w) => n.x = Math.max(0, Math.min(1600, Number(w.target.value) || 0)),
                        onChange: e[49] || (e[49] = (...w) => l(m) && l(m)(...w))
                      }, null, 40, Ti)
                    ]),
                    t("label", null, [
                      e[139] || (e[139] = v("Y", -1)),
                      t("input", {
                        type: "number",
                        value: Math.round(n.y),
                        min: "0",
                        max: l(o).height,
                        "aria-label": "节点" + (f + 1) + "纵坐标",
                        onInput: (w) => n.y = Math.max(0, Math.min(l(o).height, Number(w.target.value) || 0)),
                        onChange: e[50] || (e[50] = (...w) => l(m) && l(m)(...w))
                      }, null, 40, Hi)
                    ]),
                    t("button", {
                      "aria-label": "删除节点" + (f + 1),
                      onClick: (w) => ut(f)
                    }, [
                      u(l(He), { size: 11 })
                    ], 8, Ui)
                  ]))), 128))
                ])
              ]),
              t("button", {
                class: "inspector-delete",
                onClick: e[51] || (e[51] = (...n) => l(ue) && l(ue)(...n))
              }, [
                u(l(kl), { size: 13 }),
                e[140] || (e[140] = v("删除光轨 ", -1)),
                e[141] || (e[141] = t("span", null, "⌫", -1))
              ])
            ], 64)) : (a(), r(S, { key: 1 }, [
              t("section", Oi, [
                t("div", Ri, [
                  e[142] || (e[142] = t("h3", null, "文字内容", -1)),
                  u(l(Ue), { size: 13 })
                ]),
                u(hl, {
                  config: l(o),
                  onPatch: e[52] || (e[52] = (n) => Object.assign(l(o), n)),
                  onCommit: l(m)
                }, null, 8, ["config", "onCommit"])
              ]),
              t("section", Ai, [
                t("div", Li, [
                  e[143] || (e[143] = t("h3", null, "画布与背景", -1)),
                  t("button", {
                    title: "恢复背景裁切",
                    "aria-label": "恢复背景裁切",
                    onClick: Yt
                  }, [
                    u(l(Cl), { size: 13 })
                  ])
                ]),
                u(te, {
                  modelValue: l(o).height,
                  "onUpdate:modelValue": e[53] || (e[53] = (n) => l(o).height = n),
                  label: "画布高度",
                  min: 120,
                  max: 600,
                  step: 10,
                  unit: "px",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"]),
                u(te, {
                  modelValue: l(o).background.crop.y,
                  "onUpdate:modelValue": e[54] || (e[54] = (n) => l(o).background.crop.y = n),
                  label: "垂直裁切位置",
                  min: 0,
                  max: l(o).background.height,
                  unit: "px",
                  onChange: l(m)
                }, null, 8, ["modelValue", "max", "onChange"]),
                u(te, {
                  modelValue: l(o).background.crop.h,
                  "onUpdate:modelValue": e[55] || (e[55] = (n) => l(o).background.crop.h = n),
                  label: "裁切高度",
                  min: 20,
                  max: l(o).background.height,
                  unit: "px",
                  onChange: l(m)
                }, null, 8, ["modelValue", "max", "onChange"])
              ])
            ], 64)),
            t("div", Bi, [
              u(l(wl), { size: 14 }),
              t("p", null, d(l(s) ? l(N) ? "拖动画布中的节点精调轨迹。双击节点删除，⌘D 快速复制。" : "点击画布光轨或开启参考线可编辑节点。选择效果预设后仍可继续精调。" : p.embedded ? "拖动标题调整位置，应用后返回原大屏。" : "拖动画布中的标题调整位置。所有修改自动保存到当前浏览器。"), 1)
            ])
          ]),
          t("div", ji, [
            t("button", {
              onClick: e[56] || (e[56] = (n) => c.value = l(c) === "title" ? null : "title")
            }, [
              (a(), Y(ee(l(c) === "title" ? l(he) : l(Ue)), { size: 14 })),
              v(d(l(c) === "title" ? "画布设置" : "编辑标题与背景"), 1),
              u(l(bt), { size: 13 })
            ])
          ])
        ])
      ]),
      t("input", {
        ref_key: "jsonInput",
        ref: et,
        type: "file",
        accept: "application/json,.json",
        hidden: "",
        onChange: Gt
      }, null, 544),
      u(Zt, { name: "studio-toast" }, {
        default: Qt(() => [
          l(oe) ? (a(), r("div", Gi, [
            u(l(St), { size: 16 }),
            v(d(l(oe)), 1)
          ])) : h("", !0)
        ]),
        _: 1
      }),
      _.value ? (a(), r("div", {
        key: 2,
        class: "studio-modal-backdrop studio-preview-backdrop",
        onClick: ve(Ge, ["self"])
      }, [
        t("section", Ji, [
          t("div", Xi, [
            e[145] || (e[145] = t("div", null, [
              t("span", { class: "preview-live-dot" }),
              t("strong", null, "实时预览"),
              t("span", null, "像交付时一样，审视每一个细节。")
            ], -1)),
            t("div", null, [
              ke(t("select", {
                "onUpdate:modelValue": e[57] || (e[57] = (n) => De.value = n),
                "aria-label": "预览宽度"
              }, [...e[144] || (e[144] = [
                t("option", { value: 1920 }, "1920 · 大屏", -1),
                t("option", { value: 1600 }, "1600 · 桌面", -1),
                t("option", { value: 1280 }, "1280 · 笔记本", -1),
                t("option", { value: 768 }, "768 · 平板", -1)
              ])], 512), [
                [
                  _t,
                  De.value,
                  void 0,
                  { number: !0 }
                ]
              ]),
              t("button", {
                onClick: e[58] || (e[58] = (n) => x.value = !l(x)),
                "aria-label": l(x) ? "暂停预览" : "播放预览"
              }, [
                (a(), Y(ee(l(x) ? l(wt) : l(xt)), { size: 16 }))
              ], 8, Yi),
              t("button", {
                onClick: Ge,
                "aria-label": "关闭预览"
              }, [
                u(l(He), { size: 19 })
              ])
            ])
          ]),
          l(L).preview ? (a(), r("div", {
            key: 0,
            class: "studio-screen-preview",
            style: D({ maxWidth: De.value + "px" })
          }, [
            el(i.$slots, "preview", {
              config: l(o),
              playing: l(x)
            })
          ], 4)) : (a(), r("div", {
            key: 1,
            class: "preview-context",
            style: D({ maxWidth: De.value + "px" })
          }, [
            t("div", {
              style: D({ aspectRatio: `1600 / ${l(o).height}` }),
              class: "preview-header"
            }, [
              u(ct, {
                config: l(o),
                playing: l(x),
                "resolved-paths": ge.value
              }, null, 8, ["config", "playing", "resolved-paths"])
            ], 4),
            t("div", Ki, [
              (a(), r(S, null, E(["98.6", "36,892", "99.2", "128"], (n, f) => t("div", Wi, [
                t("span", null, d(["综合运行指数", "在线感知设备", "服务可用率", "今日处置事件"][f]), 1),
                t("strong", null, d(n), 1),
                t("small", null, "↑ " + d([0.8, 2.6, 0.12, 3.2][f]) + "%", 1)
              ])), 64)),
              t("div", qi, [
                t("div", Fi, [
                  e[146] || (e[146] = t("span", null, "运行态势", -1)),
                  (a(), r(S, null, E(5, (n) => t("div", {
                    style: D({ width: 32 + n * 12 + "%" })
                  }, null, 4)), 64))
                ]),
                e[148] || (e[148] = t("div", { class: "preview-context-center" }, [
                  t("span", { class: "context-orbit" }),
                  t("small", null, "HEADER IN CONTEXT"),
                  t("p", null, "你的设计，已经准备就绪")
                ], -1)),
                t("div", Zi, [
                  e[147] || (e[147] = t("span", null, "设备状态", -1)),
                  (a(), r(S, null, E(5, (n) => t("div", {
                    style: D({ width: 94 - n * 10 + "%" })
                  }, null, 4)), 64))
                ])
              ])
            ])
          ], 4)),
          t("div", Qi, [
            e[150] || (e[150] = t("span", null, "预览不会改变原始画布尺寸 · 所见即所得", -1)),
            t("button", {
              class: "studio-btn primary",
              onClick: e[59] || (e[59] = (n) => ye())
            }, [
              u(l(We), { size: 14 }),
              e[149] || (e[149] = v("导出这个设计 ", -1))
            ])
          ])
        ])
      ])) : h("", !0),
      G.value ? (a(), r("div", {
        key: 3,
        class: "studio-modal-backdrop",
        onClick: e[64] || (e[64] = ve((n) => G.value = !1, ["self"]))
      }, [
        t("section", _i, [
          t("div", es, [
            t("div", null, [
              u(l(Ne), { size: 18 }),
              e[151] || (e[151] = t("strong", null, "你的设计，已是代码", -1))
            ]),
            t("button", {
              onClick: e[60] || (e[60] = (n) => G.value = !1),
              "aria-label": "关闭代码"
            }, [
              u(l(He), { size: 19 })
            ])
          ]),
          t("div", ts, [
            t("div", null, [
              t("button", {
                class: y({ active: be.value === "vue" }),
                onClick: e[61] || (e[61] = (n) => be.value = "vue")
              }, " DashboardHeader.vue", 2),
              t("button", {
                class: y({ active: be.value === "json" }),
                onClick: e[62] || (e[62] = (n) => be.value = "json")
              }, " header.config.json ", 2)
            ]),
            t("button", { onClick: Bt }, [
              (a(), Y(ee(Pe.value ? l(Ce) : l(zt)), { size: 13 })),
              v(d(Pe.value ? "已复制" : "复制代码"), 1)
            ])
          ]),
          t("pre", ls, [
            t("code", null, d(it.value), 1)
          ]),
          t("div", ns, [
            e[153] || (e[153] = t("span", null, "Vue 3.5+ · 原生 SVG 动画 · 响应式 · 支持暂停", -1)),
            t("button", {
              class: "studio-btn primary",
              onClick: e[63] || (e[63] = (n) => ye())
            }, [
              u(l(We), { size: 14 }),
              e[152] || (e[152] = v("下载完整组件包 ", -1))
            ])
          ])
        ])
      ])) : h("", !0),
      O.value ? (a(), r("div", {
        key: 4,
        class: "studio-modal-backdrop",
        onClick: e[66] || (e[66] = ve((n) => O.value = !1, ["self"]))
      }, [
        t("section", is, [
          t("div", ss, [
            t("div", null, [
              u(l(Fe), { size: 18 }),
              e[154] || (e[154] = t("strong", null, "让创作更顺手", -1))
            ]),
            t("button", {
              onClick: e[65] || (e[65] = (n) => O.value = !1),
              "aria-label": "关闭快捷键"
            }, [
              u(l(He), { size: 18 })
            ])
          ]),
          t("div", os, [
            (a(), r(S, null, E([
              ["选择与移动", "V"],
              ["绘制折线", "P"],
              ["绘制平滑曲线", "B"],
              ["完成绘制", "Enter / 双击"],
              ["水平或垂直连线", "Shift + 点击"],
              ["撤销 / 重做", "⌘ Z / ⌘ ⇧ Z"],
              ["复制光轨", "⌘ D"],
              ["删除光轨或最后节点", "⌫"],
              ["播放 / 暂停", "Space"],
              ["显示 / 隐藏网格", "G"],
              ["关闭窗口或取消绘制", "Esc"]
            ], ([n, f]) => t("div", null, [
              t("span", null, d(n), 1),
              t("kbd", null, d(f), 1)
            ])), 64))
          ]),
          e[155] || (e[155] = t("p", null, "Windows / Linux 使用 Ctrl 替代 ⌘。", -1))
        ])
      ])) : h("", !0)
    ], 10, Al));
  }
};
export {
  fs as default
};
