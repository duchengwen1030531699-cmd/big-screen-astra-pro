import { computed as P, openBlock as a, createElementBlock as r, normalizeStyle as D, normalizeClass as y, createElementVNode as t, Fragment as S, renderList as E, unref as l, createCommentVNode as h, toDisplayString as d, createTextVNode as v, ref as b, watch as Pt, onBeforeUnmount as Vt, useSlots as Wt, nextTick as qt, onMounted as Ft, createVNode as u, withDirectives as ke, vModelText as Je, createBlock as Y, resolveDynamicComponent as ee, withModifiers as ve, vModelCheckbox as Zt, Transition as Qt, withCtx as _t, vModelSelect as el, renderSlot as tl } from "vue";
import { W as ll, X as nl, Y as sl, Z as ze, _ as Qe, R as _e, $ as Xe, a0 as Ye, E as Ke, a1 as il, a2 as ol, a3 as al } from "./context-mhyp4Uo8.js";
import { b as ul, c as ct, t as rl, H as mt, m as bt, W as dl } from "./ScreenPlayer-8OJsaJO-.js";
import { e as vl, f as he, g as gt, E as yt, a as Ce, D as We, h as pl, i as kt, C as Ie, F as fl, I as qe, S as ht, U as Ct, b as Ne, j as cl, K as Fe, k as ml, l as bl, M as wt, G as gl, n as yl, o as kl, c as xt, P as zt, p as hl, q as St, r as $t, T as Cl, H as wl, R as xl, s as zl, t as Sl, d as Ze, v as $l } from "./editor-BOEWnTaE.js";
import { c as Oe } from "./createLucideIcon-CtAN6t5w.js";
import { S as Ml } from "./scan-line-BwIHlnrA.js";
import { A as El, X as Te } from "./geography-B944MqV7.js";
import { F as Pl } from "./focus-DWiUluCm.js";
const Vl = Oe("MinusIcon", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const we = Oe("PenLineIcon", [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
]);
const xe = Oe("SplineIcon", [
  ["circle", { cx: "19", cy: "5", r: "2", key: "mhkx31" }],
  ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }],
  ["path", { d: "M5 17A12 12 0 0 1 17 5", key: "1okkup" }]
]);
const He = Oe("TypeIcon", [
  ["polyline", { points: "4 7 4 4 20 4 20 7", key: "1nosan" }],
  ["line", { x1: "9", x2: "15", y1: "20", y2: "20", key: "swin9y" }],
  ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
]), Dl = ["opacity", "transform"], Il = ["stroke-width", "stroke", "stroke-dasharray"], Nl = {
  key: 0,
  transform: "translate(56 12)"
}, Mt = "M7 28H39L56 12H131", Tl = {
  __name: "EffectSwatch",
  props: { effect: Object },
  setup(p) {
    const I = p, U = P(() => ({
      ...I.effect,
      duration: I.effect.duration * 0.65,
      effect: I.effect.id,
      direction: "forward"
    })), M = P(() => ll(U.value));
    return (B, o) => (a(), r("svg", {
      class: y(["effect-swatch", { "swatch-spectrum": p.effect.id === "neon" }]),
      viewBox: "0 0 138 40",
      fill: "none",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "aria-hidden": "true",
      style: D({ "--duration": U.value.duration + "s" })
    }, [
      t("path", {
        d: Mt,
        "stroke-width": ".7",
        opacity: ".2"
      }),
      (a(!0), r(S, null, E(M.value, (c, i) => (a(), r("g", {
        key: i,
        opacity: c.opacity,
        transform: c.shift ? `translate(0 ${c.shift * 0.65})` : void 0
      }, [
        t("path", {
          d: Mt,
          pathLength: "1000",
          "stroke-width": c.width * 0.9,
          stroke: c.white ? "#e5fff1" : void 0,
          "stroke-dasharray": l(sl)(c),
          style: D(l(nl)(U.value, c)),
          class: y("swatch-motion-" + c.motion)
        }, null, 14, Il)
      ], 8, Dl))), 128)),
      p.effect.id === "ripple" ? (a(), r("g", Nl, [...o[0] || (o[0] = [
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
}, Hl = /* @__PURE__ */ ul(Tl, [["__scopeId", "data-v-efd4970f"]]), Ol = { class: "studio-range" }, Rl = { class: "range-value" }, Al = ["aria-label", "value", "min", "max", "step"], Ll = ["aria-label", "value", "min", "max", "step"], te = {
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
    const U = p, M = I;
    function B(o, c = !1) {
      const i = Number(o.target.value);
      Number.isFinite(i) && (M("update:modelValue", Math.min(U.max, Math.max(U.min, i))), c && M("change"));
    }
    return (o, c) => (a(), r("div", Ol, [
      t("label", null, [
        t("span", null, d(p.label), 1),
        t("span", Rl, [
          t("input", {
            type: "number",
            "aria-label": p.label + "数值",
            value: p.modelValue,
            min: p.min,
            max: p.max,
            step: p.step,
            onChange: c[0] || (c[0] = (i) => B(i, !0))
          }, null, 40, Al),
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
        onInput: c[1] || (c[1] = (i) => B(i)),
        onChange: c[2] || (c[2] = (i) => M("change"))
      }, null, 44, Ll)
    ]));
  }
}, Et = "header-studio:v1";
function Ul({ initialConfig: p = null, persist: I = !0, preserveContent: U = !1 } = {}) {
  let M = p ? ze(p) : Qe(), B = !1;
  try {
    const g = I && localStorage.getItem(Et);
    g && (M = ze(JSON.parse(g)), B = !0);
  } catch {
  }
  const o = /* @__PURE__ */ new Map();
  function c(g) {
    const z = { ...g.background };
    if (z.url.startsWith("data:")) {
      let K = [...o.entries()].find(([, Q]) => Q === z.url)?.[0];
      K || (K = "@image-" + _e(), o.set(K, z.url)), z.url = K;
    }
    return JSON.stringify({ ...g, background: z });
  }
  const i = b(M), k = b(M.lines[0]?.id || "title"), x = b("select"), le = b(!0), j = b(!0), N = b(!0), F = b(!0), Re = b(!0), T = b([c(M)]), H = b(0), oe = b(""), C = b(
    I ? B ? "已恢复上次草稿" : "本地自动保存" : "编辑草稿 · 应用后保存"
  ), pe = b(!0);
  let m, ae;
  const Z = P(() => i.value.lines.find((g) => g.id === k.value)), Se = P(
    () => H.value > 0 || c(i.value) !== T.value[H.value]
  ), ue = P(() => H.value < T.value.length - 1);
  function re(g) {
    oe.value = g, clearTimeout(m), m = setTimeout(() => oe.value = "", 3200);
  }
  function O() {
    const g = c(i.value);
    T.value[H.value] !== g && (T.value = T.value.slice(0, H.value + 1), T.value.push(g), T.value.length > 60 && T.value.shift(), H.value = T.value.length - 1);
  }
  function $e() {
    const g = JSON.parse(T.value[H.value]);
    o.has(g.background.url) && (g.background.url = o.get(g.background.url)), i.value = g, k.value !== "title" && !i.value.lines.some((z) => z.id === k.value) && (k.value = i.value.lines[0]?.id || "title");
  }
  function fe() {
    Se.value && (O(), H.value--, $e());
  }
  function Me() {
    ue.value && (H.value++, $e());
  }
  function Ae(g) {
    const z = i.value;
    i.value = Qe(g), U && (i.value.title = z.title, i.value.subtitle = z.subtitle), k.value = i.value.lines[0]?.id || "title", O(), re("已应用「" + g.name + "」，可撤销恢复");
  }
  function ne() {
    if (!Z.value) return;
    const g = i.value.lines.findIndex((z) => z.id === k.value);
    i.value.lines.splice(g, 1), k.value = i.value.lines[Math.max(0, g - 1)]?.id || "title", O(), re("光轨已删除");
  }
  function Le() {
    if (!Z.value) return;
    const g = JSON.parse(JSON.stringify(Z.value));
    g.id = "line-" + _e(), g.name += " 副本", g.points = g.points.map((z) => ({ x: z.x, y: Math.min(i.value.height, z.y + 10) })), i.value.lines.push(g), k.value = g.id, O();
  }
  function ce() {
    if (!I) return !0;
    clearTimeout(ae);
    try {
      return localStorage.setItem(Et, JSON.stringify(i.value)), C.value = "已保存到本机", pe.value = !0, !0;
    } catch {
      return C.value = "草稿空间已满，请下载配置保存", pe.value = !1, !1;
    }
  }
  return Pt(
    i,
    () => {
      I && (C.value = "正在保存…", clearTimeout(ae), ae = setTimeout(ce, 500));
    },
    { deep: !0 }
  ), Vt(() => {
    clearTimeout(m), clearTimeout(ae), ce();
  }), {
    config: i,
    selectedId: k,
    selected: Z,
    tool: x,
    playing: le,
    snap: j,
    showGrid: N,
    showGuides: F,
    mirrorDraw: Re,
    canUndo: Se,
    canRedo: ue,
    saveState: C,
    storageAvailable: pe,
    toast: oe,
    message: re,
    saveDraft: ce,
    record: O,
    undo: fe,
    redo: Me,
    choosePreset: Ae,
    remove: ne,
    duplicate: Le
  };
}
const Bl = ["role", "aria-modal", "aria-label"], jl = { class: "studio-topbar" }, Gl = ["href"], Jl = {
  key: 1,
  class: "studio-embedded-brand"
}, Xl = { class: "studio-breadcrumb" }, Yl = ["href"], Kl = { class: "studio-top-actions" }, Wl = ["disabled"], ql = { class: "studio-save" }, Fl = ["disabled"], Zl = { class: "export-group" }, Ql = ["disabled"], _l = ["aria-expanded"], en = {
  key: 0,
  class: "studio-export-menu"
}, tn = {
  key: 0,
  class: "studio-cancel-prompt",
  role: "alert"
}, ln = ["disabled"], nn = ["disabled"], sn = {
  key: 1,
  class: "studio-connected-note"
}, on = { class: "studio-workspace" }, an = { class: "studio-library" }, un = { class: "studio-library-tabs" }, rn = { class: "studio-library-intro" }, dn = { class: "studio-search" }, vn = { class: "studio-categories" }, pn = ["onClick"], fn = { class: "studio-preset-list" }, cn = ["onClick"], mn = { class: "preset-art" }, bn = {
  viewBox: "0 0 1600 300",
  preserveAspectRatio: "none"
}, gn = ["viewBox"], yn = ["href", "width", "height"], kn = {
  x: "800",
  y: "155",
  "text-anchor": "middle",
  fill: "#dfebf4",
  "font-size": "55",
  "letter-spacing": "18"
}, hn = {
  key: 0,
  class: "preset-new"
}, Cn = {
  key: 1,
  class: "preset-check"
}, wn = { class: "preset-info" }, xn = {
  key: 0,
  class: "studio-empty"
}, zn = ["disabled"], Sn = { class: "studio-layer-list" }, $n = ["onClick"], Mn = ["aria-label", "onClick"], En = { class: "studio-library-bottom" }, Pn = { class: "studio-main" }, Vn = { class: "studio-document-bar" }, Dn = { class: "studio-history" }, In = ["disabled"], Nn = ["disabled"], Tn = { class: "studio-canvas-area" }, Hn = {
  class: "studio-toolbar",
  role: "toolbar",
  "aria-label": "绘图与视图工具"
}, On = { class: "tool-segment" }, Rn = ["aria-pressed"], An = ["aria-pressed"], Ln = ["aria-pressed"], Un = ["aria-pressed"], Bn = ["title", "aria-label"], jn = { class: "studio-board-scroller" }, Gn = { class: "studio-board-meta" }, Jn = ["viewBox"], Xn = ["height"], Yn = {
  key: 1,
  stroke: "#73a3b2",
  "stroke-width": ".65",
  "stroke-dasharray": "5 7",
  opacity: ".45",
  "pointer-events": "none"
}, Kn = ["d"], Wn = ["d"], qn = ["x", "y", "width", "height", "stroke"], Fn = ["d", "onPointerdown"], Zn = ["d"], Qn = ["cx", "cy", "onPointerdown", "onDblclick"], _n = {
  key: 3,
  fill: "none",
  stroke: "#9af1da",
  "stroke-width": "1.7",
  "pointer-events": "none"
}, es = ["d"], ts = ["d"], ls = ["cx", "cy"], ns = { class: "studio-board-bottom" }, ss = {
  key: 0,
  class: "studio-coordinates"
}, is = { class: "studio-workflow-cards" }, os = { class: "studio-canvas-footer" }, as = ["disabled"], us = ["disabled"], rs = { class: "studio-statusbar" }, ds = { class: "studio-inspector" }, vs = { class: "inspector-heading" }, ps = { class: "studio-inspector-scroll" }, fs = { class: "inspector-selection" }, cs = { class: "studio-eyebrow" }, ms = { key: 1 }, bs = {
  key: 2,
  class: "selection-badge"
}, gs = { class: "inspector-section" }, ys = { class: "inspector-section-title" }, ks = { class: "property-field effect-library" }, hs = {
  class: "effect-categories",
  role: "group",
  "aria-label": "效果分类"
}, Cs = ["aria-pressed", "onClick"], ws = { class: "effect-picker" }, xs = ["title", "aria-pressed", "onClick"], zs = { class: "effect-description" }, Ss = { class: "property-color" }, $s = ["value"], Ms = { class: "inspector-section" }, Es = { class: "property-field" }, Ps = { class: "segmented-control" }, Vs = { class: "studio-toggle-row" }, Ds = { class: "inspector-section" }, Is = { class: "inspector-section-title" }, Ns = { class: "segmented-control" }, Ts = {
  key: 0,
  class: "studio-trim-hint"
}, Hs = { class: "inspector-node-list" }, Os = ["value", "aria-label", "onInput"], Rs = ["value", "max", "aria-label", "onInput"], As = ["aria-label", "onClick"], Ls = { class: "inspector-section" }, Us = { class: "inspector-section-title" }, Bs = { class: "inspector-section" }, js = { class: "inspector-section-title" }, Gs = { class: "inspector-tip" }, Js = { class: "studio-inspector-bottom" }, Xs = {
  key: 0,
  class: "studio-toast-message",
  role: "status"
}, Ys = {
  class: "studio-preview-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "Header 实时预览"
}, Ks = { class: "studio-modal-heading" }, Ws = ["aria-label"], qs = { class: "preview-dashboard-context" }, Fs = { class: "preview-kpi" }, Zs = { class: "preview-context-grid" }, Qs = { class: "preview-context-panel" }, _s = { class: "preview-context-panel" }, ei = { class: "preview-caption" }, ti = {
  class: "studio-code-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "组件代码"
}, li = { class: "studio-modal-heading" }, ni = { class: "studio-code-tabs" }, si = { tabindex: "0" }, ii = { class: "studio-code-footer" }, oi = {
  class: "studio-shortcuts-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "快捷键"
}, ai = { class: "studio-modal-heading" }, ui = { class: "shortcut-list" }, gi = {
  __name: "Studio",
  props: {
    initialConfig: Object,
    embedded: Boolean,
    targetName: String,
    applying: Boolean
  },
  emits: ["apply", "cancel"],
  setup(p, { emit: I }) {
    const U = Wt(), M = p, B = I, {
      config: o,
      selectedId: c,
      selected: i,
      tool: k,
      playing: x,
      snap: le,
      showGrid: j,
      showGuides: N,
      mirrorDraw: F,
      canUndo: Re,
      canRedo: T,
      saveState: H,
      toast: oe,
      message: C,
      saveDraft: pe,
      record: m,
      undo: ae,
      redo: Z,
      choosePreset: Se,
      remove: ue,
      duplicate: re
    } = Ul({
      initialConfig: M.initialConfig,
      persist: !M.embedded,
      preserveContent: M.embedded
    }), O = b(!1), $e = JSON.stringify(o.value);
    function fe() {
      JSON.stringify(o.value) === $e ? B("cancel") : O.value = !0;
    }
    function Me() {
      try {
        B("apply", ze(o.value));
      } catch (s) {
        C(s.message);
      }
    }
    function Ae() {
      try {
        sessionStorage.setItem(
          "astra:header-transfer",
          JSON.stringify({ config: ze(o.value), createdAt: Date.now() })
        ), pe(), location.assign(Ke("/?headerImport=1"));
      } catch {
        C("无法传递设计，请导出配置后在组件设置中导入");
      }
    }
    const ne = b("全部"), Le = P(
      () => Xe.filter((s) => ne.value === "全部" || s.family === ne.value)
    ), ce = P(() => Xe.find((s) => s.id === i.value?.effect));
    function g(s) {
      i.value && (Object.assign(i.value, {
        effect: s.id,
        width: s.width,
        duration: s.duration,
        tail: s.tail,
        glow: s.glow
      }), m());
    }
    const z = b("presets"), K = b(""), Q = b("全部"), _ = b(!1), G = b(!1), W = b(!1), R = b(!1), me = b(!1), be = b("vue"), Ee = b(!1), $ = b([]), q = b(null), se = b(null), de = b(null), et = b(null), tt = b(null), A = b(1), Pe = b("header"), Ve = b(1600), De = b(!1);
    let L = null, lt = !0, nt = null;
    Pt([_, G, R], async ([s, e, n]) => {
      s || e || n ? (nt = document.activeElement, await qt(), document.querySelector(".studio-modal-backdrop [role=dialog]")?.querySelector("button,select")?.focus()) : nt?.focus?.();
    });
    const st = P(
      () => Ye.filter(
        (s) => (Q.value === "全部" || (Q.value === "新作" ? s.fresh : s.tag.startsWith(Q.value))) && (s.name + s.en + s.tag).toLowerCase().includes(K.value.toLowerCase())
      )
    ), Ue = P(() => Ye.find((s) => s.id === o.value.presetId)), Dt = P(
      () => ct(
        [...$.value, ...q.value ? [q.value] : []],
        k.value === "curve" ? "curve" : "line"
      )
    ), it = P(
      () => be.value === "json" ? JSON.stringify(o.value, null, 2) : vl(o.value)
    ), ge = P(() => rl(o.value.lines, ol)), ot = P(
      () => ge.value.find((s) => s.line.id === c.value)?.paths || []
    ), at = P(
      () => ge.value.reduce((s, e) => s + e.paths.filter((n) => n.trimmed).length, 0)
    ), It = P(() => o.value.lines.reduce((s, e) => s + e.points.length, 0));
    function Nt(s) {
      Se(s), s.fresh && (j.value = !1, N.value = !1);
    }
    function J(s) {
      $.value = [], q.value = null, k.value = s;
    }
    function Be(s) {
      const e = de.value.getBoundingClientRect(), n = {
        x: (s.clientX - e.left) / e.width * dl,
        y: (s.clientY - e.top) / e.height * o.value.height
      };
      return le.value && (n.x = Math.round(n.x / 10) * 10, n.y = Math.round(n.y / 10) * 10), n.x = Math.max(0, Math.min(1600, n.x)), n.y = Math.max(0, Math.min(o.value.height, n.y)), n;
    }
    function Tt(s) {
      if (s.button !== 0) return;
      if (k.value === "select") {
        c.value = null;
        return;
      }
      const e = Be(s);
      if (s.shiftKey && $.value.length) {
        const n = $.value.at(-1);
        Math.abs(e.x - n.x) > Math.abs(e.y - n.y) ? e.y = n.y : e.x = n.x;
      }
      s.detail !== 2 && ($.value.push(e), q.value = e);
    }
    function Ht(s) {
      if (se.value = Be(s), L) {
        const e = se.value;
        if (L.kind === "node") {
          const n = o.value.lines.find((f) => f.id === L.id);
          n && (n.points[L.index] = { x: L.mirrored ? 1600 - e.x : e.x, y: e.y });
        } else
          o.value.titleX = Math.max(0, Math.min(1600, e.x - L.offsetX)), o.value.titleY = Math.max(0, Math.min(o.value.height, e.y - L.offsetY));
        return;
      }
      $.value.length && (q.value = se.value);
    }
    function Ot(s, e, n = !1) {
      k.value === "select" && (s.preventDefault(), L = { kind: "node", id: c.value, index: e, mirrored: n }, de.value.setPointerCapture(s.pointerId), s.stopPropagation());
    }
    function Rt(s) {
      if (k.value !== "select") return;
      s.preventDefault(), c.value = "title";
      const e = Be(s);
      L = {
        kind: "title",
        offsetX: e.x - o.value.titleX,
        offsetY: e.y - o.value.titleY
      }, de.value.setPointerCapture(s.pointerId), s.stopPropagation();
    }
    function ut(s) {
      L && (L = null, m(), de.value?.hasPointerCapture(s.pointerId) && de.value.releasePointerCapture(s.pointerId));
    }
    function je() {
      if ($.value.length < 2) {
        $.value.length && C("再添加一个节点即可完成线条");
        return;
      }
      const s = "line-" + _e();
      o.value.lines.push({
        id: s,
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
      }), c.value = s, $.value = [], q.value = null, k.value = "select", m(), C("光轨已完成，交点已自动裁剪");
    }
    function At(s) {
      k.value === "select" && (c.value = s, N.value = !0);
    }
    function Lt(s) {
      s.visible = !s.visible, m();
    }
    function rt(s) {
      if (i.value) {
        if (i.value.points.length <= 2) {
          C("一条光轨至少需要两个节点");
          return;
        }
        i.value.points.splice(s, 1), m();
      }
    }
    function Ut() {
      if (!i.value) return;
      const s = i.value.points, e = Math.floor((s.length - 1) / 2), n = s[e], f = s[e + 1];
      s.splice(e + 1, 0, { x: Math.round((n.x + f.x) / 2), y: Math.round((n.y + f.y) / 2) }), m(), C("已在中间增加节点，可拖动调整");
    }
    function dt() {
      if ($.value.length) {
        $.value.pop();
        return;
      }
      ae();
    }
    function vt(s) {
      if (M.embedded && s.key === "Tab" && !_.value && !G.value && !R.value) {
        const n = document.querySelector(".header-studio.is-embedded"), f = [
          ...n.querySelectorAll(
            'button:not([disabled]),a[href],input:not([hidden]),select,textarea,[tabindex="0"]'
          )
        ].filter((w) => w.getClientRects().length);
        s.shiftKey && (document.activeElement === f[0] || !n.contains(document.activeElement)) ? (s.preventDefault(), f.at(-1)?.focus()) : !s.shiftKey && (document.activeElement === f.at(-1) || !n.contains(document.activeElement)) && (s.preventDefault(), f[0]?.focus());
      }
      if (s.key === "Tab" && (_.value || G.value || R.value)) {
        const n = document.querySelector(".studio-modal-backdrop [role=dialog]"), f = [
          ...n?.querySelectorAll(
            "button:not([disabled]),select,input,textarea,pre[tabindex]"
          ) || []
        ], w = f[0], V = f.at(-1);
        s.shiftKey && (document.activeElement === w || !n?.contains(document.activeElement)) ? (s.preventDefault(), V?.focus()) : !s.shiftKey && (document.activeElement === V || !n?.contains(document.activeElement)) && (s.preventDefault(), w?.focus());
        return;
      }
      const e = /INPUT|TEXTAREA|SELECT/.test(s.target.tagName) || s.target.isContentEditable;
      if (s.key === "Escape") {
        if (O.value) {
          O.value = !1;
          return;
        }
        G.value ? G.value = !1 : _.value ? Ge() : R.value ? R.value = !1 : $.value.length ? J("select") : W.value ? W.value = !1 : M.embedded && fe();
        return;
      }
      if (!e && !(G.value || _.value || R.value)) {
        if ((s.metaKey || s.ctrlKey) && s.key.toLowerCase() === "z") {
          s.preventDefault(), s.shiftKey ? Z() : dt();
          return;
        }
        if ((s.metaKey || s.ctrlKey) && s.key.toLowerCase() === "d") {
          s.preventDefault(), re();
          return;
        }
        s.key === "Enter" ? (s.preventDefault(), je()) : s.key === "Delete" || s.key === "Backspace" ? (s.preventDefault(), $.value.length ? $.value.pop() : ue()) : s.code === "Space" ? (s.preventDefault(), x.value = !x.value) : s.key.toLowerCase() === "v" ? J("select") : s.key.toLowerCase() === "p" ? J("line") : s.key.toLowerCase() === "b" ? J("curve") : s.key.toLowerCase() === "g" && (j.value = !j.value);
      }
    }
    function pt(s) {
      s.target.closest(".export-group") || (W.value = !1);
    }
    Ft(() => {
      M.embedded && document.querySelector(".header-studio.is-embedded .studio-top-actions button")?.focus(), document.addEventListener("keydown", vt), document.addEventListener("pointerdown", pt);
    }), Vt(() => {
      document.body.style.overflow = "", document.removeEventListener("keydown", vt), document.removeEventListener("pointerdown", pt);
    });
    function ft() {
      _.value = !0, lt = x.value, x.value = !0, document.body.style.overflow = "hidden";
    }
    function Ge() {
      _.value = !1, x.value = lt, document.body.style.overflow = "";
    }
    function Bt() {
      Ze(
        new Blob([JSON.stringify(o.value, null, 2)], { type: "application/json" }),
        "header.config.json"
      ), W.value = !1, C("可编辑配置已下载");
    }
    async function ye(s = "zip") {
      if (!me.value) {
        me.value = !0, W.value = !1;
        try {
          if (s === "vue") {
            const e = await Sl(o.value);
            Ze(new Blob([e], { type: "text/plain;charset=utf-8" }), "DashboardHeader.vue");
          } else Ze(await $l(o.value), "header-studio-component.zip");
          C(
            s === "vue" ? "Vue 组件已下载，背景已内嵌" : "组件包已下载，包含背景、配置和使用说明"
          );
        } catch (e) {
          C(e.message || "导出失败，请重试");
        } finally {
          me.value = !1;
        }
      }
    }
    async function jt() {
      try {
        await al(it.value), Ee.value = !0, setTimeout(() => Ee.value = !1, 2e3);
      } catch {
        C("无法访问剪贴板，请选择代码后复制");
      }
    }
    async function Gt(s) {
      const e = s.target.files?.[0];
      if (s.target.value = "", !!e) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(e.type)) {
          C("请选择 PNG、JPG 或 WebP 图片");
          return;
        }
        if (e.size > 3 * 1024 * 1024) {
          C("请选择 3 MB 以内的图片，以便自动保存草稿");
          return;
        }
        De.value = !0;
        try {
          const n = await new Promise((V, ie) => {
            const X = new FileReader();
            X.onload = () => V(X.result), X.onerror = ie, X.readAsDataURL(e);
          }), f = await new Promise((V, ie) => {
            const X = new window.Image();
            X.onload = () => V({ width: X.naturalWidth, height: X.naturalHeight }), X.onerror = ie, X.src = n;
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
          De.value = !1;
        }
      }
    }
    async function Jt(s) {
      const e = s.target.files?.[0];
      if (s.target.value = "", !!e) {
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
    function Xt() {
      re(), C("光轨已复制");
    }
    function Yt() {
      c.value = "title", J("select");
    }
    function Kt() {
      const s = Ue.value;
      s && (o.value.background = Qe(s).background, m(), C("背景裁切已恢复"));
    }
    return (s, e) => (a(), r("div", {
      class: y(["header-studio", { "is-embedded": p.embedded }]),
      role: p.embedded ? "dialog" : void 0,
      "aria-modal": p.embedded ? !0 : void 0,
      "aria-label": p.embedded ? "编辑科技 Header" : void 0
    }, [
      t("header", jl, [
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
        ], 8, Gl)),
        p.embedded ? (a(), r("div", Jl, [
          u(l(he), { size: 20 }),
          e[68] || (e[68] = t("strong", null, "Header Studio", -1)),
          e[69] || (e[69] = t("span", null, "编辑组件", -1))
        ])) : h("", !0),
        t("div", Xl, [
          p.embedded ? (a(), r("button", {
            key: 0,
            onClick: fe
          }, d(p.targetName || "新的科技 Header"), 1)) : (a(), r("a", {
            key: 1,
            href: l(Ke)("/")
          }, "大屏工作空间", 8, Yl)),
          u(l(gt), { size: 12 }),
          e[70] || (e[70] = t("span", null, "Header 设计器", -1))
        ]),
        t("div", Kl, [
          p.embedded ? (a(), r("button", {
            key: 1,
            class: "studio-btn secondary",
            disabled: p.applying,
            onClick: fe
          }, " 取消", 8, Wl)) : (a(), r("button", {
            key: 0,
            class: "studio-btn secondary",
            onClick: Ae
          }, [
            u(l(he), { size: 14 }),
            e[71] || (e[71] = v("用于大屏", -1))
          ])),
          t("span", ql, [
            e[72] || (e[72] = t("i", null, null, -1)),
            v(d(l(H)), 1)
          ]),
          t("button", {
            class: "studio-btn secondary",
            onClick: ft
          }, [
            u(l(yt), { size: 15 }),
            e[73] || (e[73] = v("预览", -1))
          ]),
          p.embedded ? (a(), r("button", {
            key: 2,
            class: "studio-btn primary",
            disabled: p.applying,
            onClick: Me
          }, [
            u(l(Ce), { size: 15 }),
            v(d(p.applying ? "正在保存…" : "应用到组件"), 1)
          ], 8, Fl)) : h("", !0),
          t("div", Zl, [
            t("button", {
              class: y(["studio-btn", p.embedded ? "secondary" : "primary"]),
              disabled: me.value,
              onClick: e[0] || (e[0] = (n) => ye())
            }, [
              u(l(We), { size: 15 }),
              v(d(me.value ? "正在打包…" : "导出组件"), 1)
            ], 10, Ql),
            t("button", {
              class: "studio-export-more",
              "aria-expanded": W.value,
              "aria-label": "更多导出方式",
              onClick: e[1] || (e[1] = (n) => W.value = !W.value)
            }, [
              u(l(pl), { size: 14 })
            ], 8, _l),
            W.value ? (a(), r("div", en, [
              e[77] || (e[77] = t("span", null, "导出你的设计", -1)),
              t("button", {
                onClick: e[2] || (e[2] = (n) => ye())
              }, [
                u(l(kt), { size: 15 }),
                e[74] || (e[74] = t("div", null, [
                  v("完整组件包 "),
                  t("small", null, ".zip · 组件 + 背景 + 配置")
                ], -1))
              ]),
              t("button", {
                onClick: e[3] || (e[3] = (n) => ye("vue"))
              }, [
                u(l(Ie), { size: 15 }),
                e[75] || (e[75] = t("div", null, [
                  v("Vue 单文件组件 "),
                  t("small", null, ".vue · 背景内嵌，即拿即用")
                ], -1))
              ]),
              t("button", { onClick: Bt }, [
                u(l(fl), { size: 15 }),
                e[76] || (e[76] = t("div", null, [
                  v("可编辑配置 "),
                  t("small", null, ".json · 随时导入继续设计")
                ], -1))
              ])
            ])) : h("", !0)
          ])
        ])
      ]),
      O.value ? (a(), r("div", tn, [
        e[78] || (e[78] = t("span", null, "还有未应用的修改，离开后将丢弃本次编辑。", -1)),
        t("button", {
          onClick: e[4] || (e[4] = (n) => O.value = !1)
        }, "继续编辑"),
        t("button", {
          disabled: p.applying,
          onClick: e[5] || (e[5] = (n) => B("cancel"))
        }, "放弃修改", 8, ln),
        t("button", {
          disabled: p.applying,
          onClick: Me
        }, "应用并返回", 8, nn)
      ])) : h("", !0),
      p.embedded ? (a(), r("div", sn, [
        e[79] || (e[79] = t("i", null, null, -1)),
        v("正在编辑「" + d(p.targetName || "新的科技 Header") + "」 · 与画布共用同一套渲染和配置 · 应用后可整体撤销 ", 1)
      ])) : h("", !0),
      t("div", on, [
        t("aside", an, [
          t("div", un, [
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
              u(l(kt), { size: 15 }),
              e[81] || (e[81] = v("图层 ", -1)),
              t("small", null, d(l(o).lines.length + 1), 1)
            ], 2)
          ]),
          z.value === "presets" ? (a(), r(S, { key: 0 }, [
            t("div", rn, [
              e[83] || (e[83] = t("span", { class: "studio-eyebrow" }, "CURATED COLLECTION", -1)),
              t("h2", null, [
                e[82] || (e[82] = v(" 从一张好背景开始", -1)),
                t("span", null, d(String(l(Ye).length).padStart(2, "0")), 1)
              ]),
              e[84] || (e[84] = t("p", null, "为大屏而生，光轨已经为你对齐。", -1))
            ]),
            t("div", dn, [
              u(l(ht), { size: 14 }),
              ke(t("input", {
                "onUpdate:modelValue": e[8] || (e[8] = (n) => K.value = n),
                "aria-label": "搜索背景",
                placeholder: "搜索风格、场景…"
              }, null, 512), [
                [Je, K.value]
              ]),
              e[85] || (e[85] = t("span", null, "⌕", -1))
            ]),
            t("div", vn, [
              (a(), r(S, null, E(["全部", "新作", "城市", "园区", "农业", "工业", "通用"], (n) => t("button", {
                class: y({ active: Q.value === n }),
                onClick: (f) => Q.value = n
              }, d(n), 11, pn)), 64))
            ]),
            t("div", fn, [
              (a(!0), r(S, null, E(st.value, (n) => (a(), r("button", {
                key: n.id,
                class: y(["studio-preset", { active: l(o).presetId === n.id }]),
                onClick: (f) => Nt(n)
              }, [
                t("div", mn, [
                  (a(), r("svg", bn, [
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
                      }, null, 12, yn)
                    ], 8, gn)),
                    t("text", kn, d(n.title.slice(0, 6)), 1)
                  ])),
                  n.fresh ? (a(), r("span", hn, "NEW")) : h("", !0),
                  l(o).presetId === n.id ? (a(), r("span", Cn, [
                    u(l(Ce), { size: 11 })
                  ])) : h("", !0)
                ]),
                t("div", wn, [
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
              ], 10, cn))), 128)),
              st.value.length ? h("", !0) : (a(), r("div", xn, [
                u(l(ht), { size: 22 }),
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
              disabled: De.value,
              onClick: e[10] || (e[10] = (n) => et.value.click())
            }, [
              u(l(Ct), { size: 17 }),
              t("div", null, [
                t("strong", null, d(De.value ? "正在读取图片…" : "上传自己的背景"), 1),
                e[88] || (e[88] = t("span", null, "PNG / JPG / WebP · 最大 3 MB", -1))
              ]),
              u(l(Ne), { size: 14 })
            ], 8, zn),
            t("input", {
              ref_key: "fileInput",
              ref: et,
              type: "file",
              accept: "image/png,image/jpeg,image/webp",
              hidden: "",
              onChange: Gt
            }, null, 544)
          ], 64)) : (a(), r(S, { key: 1 }, [
            e[92] || (e[92] = t("div", { class: "studio-library-intro" }, [
              t("span", { class: "studio-eyebrow" }, "COMPOSITION"),
              t("h2", null, "每一层，都可掌控"),
              t("p", null, "选择光轨，在画布上拖动节点。")
            ], -1)),
            t("div", Sn, [
              t("button", {
                class: y(["studio-layer", { active: l(c) === "title" }]),
                onClick: Yt
              }, [
                u(l(He), { size: 17 }),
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
                ], 8, $n),
                t("button", {
                  class: "layer-eye",
                  "aria-label": n.visible ? "隐藏" + n.name : "显示" + n.name,
                  onClick: (f) => Lt(n)
                }, [
                  (a(), Y(ee(n.visible ? l(yt) : l(cl)), { size: 14 }))
                ], 8, Mn)
              ], 2))), 128)),
              t("div", {
                class: "studio-layer studio-bg-layer",
                onClick: e[11] || (e[11] = (n) => c.value = null)
              }, [
                u(l(qe), { size: 17 }),
                t("span", null, [
                  e[90] || (e[90] = t("strong", null, "背景素材", -1)),
                  t("small", null, d(Ue.value?.name || "自定义图片"), 1)
                ])
              ])
            ]),
            t("button", {
              class: "studio-add-layer",
              onClick: e[12] || (e[12] = (n) => {
                J("line"), l(C)("在画布上点击添加节点，Enter 完成绘制");
              })
            }, [
              u(l(Ne), { size: 15 }),
              e[91] || (e[91] = v("绘制新光轨 ", -1))
            ])
          ], 64)),
          t("div", En, [
            e[94] || (e[94] = t("span", null, [
              t("i"),
              v("所有设计在你的浏览器中完成")
            ], -1)),
            t("button", {
              onClick: e[13] || (e[13] = (n) => R.value = !0)
            }, [
              u(l(Fe), { size: 14 }),
              e[93] || (e[93] = v("快捷键", -1))
            ])
          ])
        ]),
        t("main", Pn, [
          t("div", Vn, [
            t("div", null, [
              e[95] || (e[95] = t("span", { class: "studio-document-dot" }, null, -1)),
              t("strong", null, d(Ue.value?.name || "自定义 Header"), 1),
              e[96] || (e[96] = t("span", { class: "studio-document-type" }, "HEADER", -1))
            ]),
            t("div", Dn, [
              t("button", {
                disabled: !l(Re) && !$.value.length,
                title: "撤销 ⌘Z",
                "aria-label": "撤销",
                onClick: dt
              }, [
                u(l(ml), { size: 16 })
              ], 8, In),
              t("button", {
                disabled: !l(T),
                title: "重做 ⌘⇧Z",
                "aria-label": "重做",
                onClick: e[14] || (e[14] = (...n) => l(Z) && l(Z)(...n))
              }, [
                u(l(bl), { size: 16 })
              ], 8, Nn),
              e[99] || (e[99] = t("i", null, null, -1)),
              t("button", {
                title: "导入配置",
                "aria-label": "导入配置",
                onClick: e[15] || (e[15] = (n) => tt.value.click())
              }, [
                u(l(Ct), { size: 14 }),
                e[97] || (e[97] = t("span", null, "导入", -1))
              ]),
              t("button", {
                title: "查看组件代码",
                "aria-label": "查看组件代码",
                onClick: e[16] || (e[16] = (n) => G.value = !0)
              }, [
                u(l(Ie), { size: 16 }),
                e[98] || (e[98] = t("span", null, "代码", -1))
              ])
            ])
          ]),
          t("div", Tn, [
            t("div", Hn, [
              t("div", On, [
                t("button", {
                  class: y({ active: l(k) === "select" }),
                  title: "选择 / 移动 V",
                  "aria-label": "选择工具",
                  onClick: e[17] || (e[17] = (n) => J("select"))
                }, [
                  u(l(wt), { size: 17 })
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
                u(l(gl), { size: 16 })
              ], 10, Rn),
              t("button", {
                class: y({ active: l(le) }),
                title: "吸附到 10px 网格",
                "aria-label": "网格吸附",
                "aria-pressed": l(le),
                onClick: e[21] || (e[21] = (n) => le.value = !l(le))
              }, [
                u(l(yl), { size: 16 })
              ], 10, An),
              t("button", {
                class: y({ active: l(N) }),
                title: "显示参考线与节点",
                "aria-label": "显示参考线",
                "aria-pressed": l(N),
                onClick: e[22] || (e[22] = (n) => N.value = !l(N))
              }, [
                u(l(Ml), { size: 16 })
              ], 10, Ln),
              e[101] || (e[101] = t("i", null, null, -1)),
              t("button", {
                class: y({ active: l(F) }),
                title: "新线条左右镜像",
                "aria-label": "绘制镜像",
                "aria-pressed": l(F),
                onClick: e[23] || (e[23] = (n) => F.value = !l(F))
              }, [
                u(l(kl), { size: 17 })
              ], 10, Un),
              e[102] || (e[102] = t("i", null, null, -1)),
              t("button", {
                class: "tool-play",
                title: l(x) ? "暂停动画 Space" : "播放动画 Space",
                "aria-label": l(x) ? "暂停动画" : "播放动画",
                onClick: e[24] || (e[24] = (n) => x.value = !l(x))
              }, [
                (a(), Y(ee(l(x) ? l(xt) : l(zt)), { size: 15 })),
                t("span", null, d(l(x) ? "播放中" : "已暂停"), 1),
                t("span", {
                  class: y(["playing-dot", { paused: !l(x) }])
                }, null, 2)
              ], 8, Bn)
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
            t("div", jn, [
              t("div", {
                class: "studio-board-wrap",
                style: D({ width: A.value * 100 + "%" })
              }, [
                t("div", Gn, [
                  t("span", null, [
                    e[103] || (e[103] = t("i", null, null, -1)),
                    e[104] || (e[104] = v("HEADER CANVAS ", -1)),
                    t("b", null, d(l(o).width) + " × " + d(l(o).height), 1)
                  ]),
                  t("span", null, [
                    v(d(Math.round(A.value * 100)) + "% ", 1),
                    e[105] || (e[105] = t("small", null, "适应画布", -1))
                  ])
                ]),
                t("div", {
                  ref_key: "stage",
                  ref: de,
                  class: y(["studio-board", { drawing: l(k) !== "select" }]),
                  style: D({ aspectRatio: `1600 / ${l(o).height}` }),
                  onPointermove: Ht,
                  onPointerup: ut,
                  onPointercancel: ut,
                  onPointerleave: e[25] || (e[25] = (n) => {
                    se.value = null, q.value = null;
                  })
                }, [
                  u(mt, {
                    config: l(o),
                    playing: l(x),
                    "resolved-paths": ge.value
                  }, null, 8, ["config", "playing", "resolved-paths"]),
                  (a(), r("svg", {
                    class: "studio-interaction",
                    viewBox: `0 0 1600 ${l(o).height}`,
                    preserveAspectRatio: "none",
                    onPointerdown: Tt,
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
                    }, null, 8, Xn)) : h("", !0),
                    l(N) ? (a(), r("g", Yn, [
                      t("path", {
                        d: `M800 0V${l(o).height}`
                      }, null, 8, Kn),
                      t("path", {
                        d: `M0 ${l(o).titleY}H1600`
                      }, null, 8, Wn)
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
                        onPointerdown: Rt
                      }, null, 40, qn),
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
                          onPointerdown: ve((ie) => At(n.id), ["stop"])
                        }, null, 40, Fn))), 128))
                      ]))), 128)),
                      l(i) && l(i).visible && l(N) ? (a(!0), r(S, { key: 0 }, E(l(i).mirror ? [l(i).points, l(bt)(l(i).points)] : [l(i).points], (n, f) => (a(), r("g", { key: f }, [
                        t("path", {
                          d: ot.value[f]?.d,
                          fill: "none",
                          stroke: "#b1fff0",
                          "stroke-width": ".8",
                          "stroke-dasharray": "4 5",
                          opacity: ".85",
                          "pointer-events": "none"
                        }, null, 8, Zn),
                        (a(!0), r(S, null, E(n, (w, V) => (a(), r("circle", {
                          key: V,
                          cx: w.x,
                          cy: w.y,
                          r: "5",
                          fill: "#0b2833",
                          stroke: "#9af1da",
                          "stroke-width": "1.4",
                          class: "studio-node",
                          onPointerdown: (ie) => Ot(ie, V, f === 1),
                          onDblclick: ve((ie) => rt(V), ["stop", "prevent"])
                        }, [
                          t("title", null, " 节点 " + d(V + 1) + " · " + d(Math.round(w.x)) + ", " + d(Math.round(w.y)) + " · 双击删除 ", 1)
                        ], 40, Qn))), 128))
                      ]))), 128)) : h("", !0)
                    ], 64)) : h("", !0),
                    $.value.length ? (a(), r("g", _n, [
                      t("path", { d: Dt.value }, null, 8, es),
                      l(F) ? (a(), r("path", {
                        key: 0,
                        d: l(ct)(
                          l(bt)([...$.value, ...q.value ? [q.value] : []]),
                          l(k) === "curve" ? "curve" : "line"
                        ),
                        opacity: ".55"
                      }, null, 8, ts)) : h("", !0),
                      (a(!0), r(S, null, E($.value, (n, f) => (a(), r("circle", {
                        key: f,
                        cx: n.x,
                        cy: n.y,
                        r: "4",
                        fill: "#08232d"
                      }, null, 8, ls))), 128))
                    ])) : h("", !0)
                  ], 40, Jn))
                ], 38),
                t("div", ns, [
                  t("span", null, [
                    (a(), Y(ee(l(k) === "select" ? l(wt) : l(we)), { size: 12 })),
                    v(d(l(k) === "select" ? l(N) ? "选择光轨可拖动节点 · 拖动标题调整位置" : "点击光轨进入节点编辑 · 拖动标题调整位置" : "点击添加节点 · Shift 水平/垂直 · Enter 或双击完成"), 1)
                  ]),
                  se.value ? (a(), r("span", ss, [
                    v("X " + d(Math.round(se.value.x).toString().padStart(4, "0")) + " ", 1),
                    e[107] || (e[107] = t("i", null, "/", -1)),
                    v(" Y " + d(Math.round(se.value.y).toString().padStart(3, "0")), 1)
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
            t("div", is, [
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
                  u(l(Ie), { size: 18 })
                ]),
                e[113] || (e[113] = t("span", null, [
                  v("03"),
                  t("small", null, "交付代码")
                ], -1)),
                e[114] || (e[114] = t("p", null, "独立 Vue 组件，直接使用", -1))
              ])
            ]),
            t("div", os, [
              t("div", null, [
                e[116] || (e[116] = t("span", { class: "canvas-view-label" }, "视图", -1)),
                t("button", {
                  class: y({ active: Pe.value === "header" }),
                  onClick: e[26] || (e[26] = (n) => Pe.value = "header")
                }, " Header", 2),
                t("button", {
                  class: y({ active: Pe.value === "screen" }),
                  onClick: e[27] || (e[27] = (n) => {
                    Pe.value = "screen", ft();
                  })
                }, [
                  e[115] || (e[115] = v(" 大屏预览 ", -1)),
                  u(l(El), { size: 11 })
                ], 2)
              ]),
              t("div", null, [
                t("button", {
                  "aria-label": "缩小画布",
                  disabled: A.value <= 0.75,
                  onClick: e[28] || (e[28] = (n) => A.value = Math.max(0.75, A.value - 0.25))
                }, [
                  u(l(Vl), { size: 14 })
                ], 8, as),
                t("button", {
                  class: "zoom-fit",
                  onClick: e[29] || (e[29] = (n) => A.value = 1)
                }, d(Math.round(A.value * 100)) + "%", 1),
                t("button", {
                  "aria-label": "放大画布",
                  disabled: A.value >= 2,
                  onClick: e[30] || (e[30] = (n) => A.value = Math.min(2, A.value + 0.25))
                }, [
                  u(l(Ne), { size: 14 })
                ], 8, us),
                e[117] || (e[117] = t("i", null, null, -1)),
                t("button", {
                  "aria-label": "适应画布",
                  title: "适应画布",
                  onClick: e[31] || (e[31] = (n) => A.value = 1)
                }, [
                  u(l(Pl), { size: 15 })
                ])
              ])
            ])
          ]),
          t("footer", rs, [
            t("span", null, [
              e[120] || (e[120] = t("i", null, null, -1)),
              e[121] || (e[121] = v("Vue 3 / SVG Animation ", -1)),
              t("b", null, "交点自动裁剪" + d(at.value ? " · " + at.value + " 段已收口" : ""), 1)
            ]),
            t("span", null, [
              v(d(l(o).lines.length) + " 条光轨 · " + d(It.value) + " 个节点", 1),
              t("button", {
                onClick: e[32] || (e[32] = (n) => R.value = !0)
              }, [
                u(l(Fe), { size: 13 }),
                e[122] || (e[122] = v("快捷键 ", -1))
              ])
            ])
          ])
        ]),
        t("aside", ds, [
          t("div", vs, [
            u(l(hl), { size: 16 }),
            e[123] || (e[123] = t("h2", null, "设计参数", -1)),
            e[124] || (e[124] = t("span", null, "实时生效", -1))
          ]),
          t("div", ps, [
            t("div", fs, [
              t("span", cs, d(l(i) ? "PATH PROPERTIES" : l(c) === "title" ? "TYPOGRAPHY" : "CANVAS SETTINGS"), 1),
              t("div", null, [
                (a(), Y(ee(
                  l(i) ? l(i).kind === "curve" ? l(xe) : l(we) : l(c) === "title" ? l(He) : l(he)
                ), { size: 18 })),
                l(i) ? ke((a(), r("input", {
                  key: 0,
                  "onUpdate:modelValue": e[33] || (e[33] = (n) => l(i).name = n),
                  "aria-label": "光轨名称",
                  maxlength: "40",
                  onChange: e[34] || (e[34] = (...n) => l(m) && l(m)(...n))
                }, null, 544)), [
                  [Je, l(i).name]
                ]) : (a(), r("strong", ms, d(l(c) === "title" ? "标题与副标题" : "画布与背景"), 1)),
                l(i) ? (a(), r("span", bs, d(l(i).mirror ? "镜像" : "单线"), 1)) : h("", !0)
              ])
            ]),
            l(i) ? (a(), r(S, { key: 0 }, [
              t("section", gs, [
                t("div", ys, [
                  e[125] || (e[125] = t("h3", null, "光轨样式", -1)),
                  t("button", {
                    "aria-label": "复制当前光轨",
                    title: "复制 ⌘D",
                    onClick: Xt
                  }, [
                    u(l(St), { size: 13 })
                  ])
                ]),
                t("div", ks, [
                  t("label", null, [
                    e[126] || (e[126] = v("效果预设 ", -1)),
                    t("span", null, d(l(Xe).length) + " 款", 1)
                  ]),
                  t("div", hs, [
                    (a(), r(S, null, E(["全部", "流光", "光点", "幻影", "脉冲"], (n) => t("button", {
                      key: n,
                      class: y({ active: ne.value === n }),
                      "aria-pressed": ne.value === n,
                      onClick: (f) => ne.value = n
                    }, d(n), 11, Cs)), 64))
                  ]),
                  t("div", ws, [
                    (a(!0), r(S, null, E(Le.value, (n) => (a(), r("button", {
                      key: n.id,
                      class: y({ active: l(i).effect === n.id }),
                      title: n.description,
                      "aria-pressed": l(i).effect === n.id,
                      onClick: (f) => g(n)
                    }, [
                      u(Hl, { effect: n }, null, 8, ["effect"]),
                      t("span", null, [
                        v(d(n.name), 1),
                        l(i).effect === n.id ? (a(), Y(l(Ce), {
                          key: 0,
                          size: 10
                        })) : h("", !0)
                      ])
                    ], 10, xs))), 128))
                  ]),
                  t("p", zs, [
                    e[127] || (e[127] = t("i", null, null, -1)),
                    v(d(ce.value?.description), 1)
                  ])
                ]),
                t("div", Ss, [
                  e[128] || (e[128] = t("label", null, "光轨颜色", -1)),
                  t("div", null, [
                    ke(t("input", {
                      type: "color",
                      "onUpdate:modelValue": e[35] || (e[35] = (n) => l(i).color = n),
                      "aria-label": "光轨颜色",
                      onChange: e[36] || (e[36] = (...n) => l(m) && l(m)(...n))
                    }, null, 544), [
                      [Je, l(i).color]
                    ]),
                    t("input", {
                      value: l(i).color.toUpperCase(),
                      "aria-label": "光轨颜色 HEX",
                      maxlength: "7",
                      onChange: e[37] || (e[37] = (n) => /^#[0-9a-f]{6}$/i.test(n.target.value) ? (l(i).color = n.target.value, l(m)()) : n.target.value = l(i).color)
                    }, null, 40, $s)
                  ])
                ]),
                u(te, {
                  modelValue: l(i).width,
                  "onUpdate:modelValue": e[38] || (e[38] = (n) => l(i).width = n),
                  label: "线条宽度",
                  min: 0.3,
                  max: 8,
                  step: 0.1,
                  unit: "px",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"]),
                u(te, {
                  modelValue: l(i).glow,
                  "onUpdate:modelValue": e[39] || (e[39] = (n) => l(i).glow = n),
                  label: "发光强度",
                  min: 0,
                  max: 20,
                  unit: "px",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"]),
                u(te, {
                  modelValue: l(i).opacity,
                  "onUpdate:modelValue": e[40] || (e[40] = (n) => l(i).opacity = n),
                  label: "不透明度",
                  min: 0.1,
                  max: 1,
                  step: 0.05,
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"])
              ]),
              t("section", Ms, [
                e[132] || (e[132] = t("div", { class: "inspector-section-title" }, [
                  t("h3", null, "运动节奏"),
                  t("span", { class: "subtle-live" }, [
                    t("i"),
                    v("SYNC")
                  ])
                ], -1)),
                u(te, {
                  modelValue: l(i).duration,
                  "onUpdate:modelValue": e[41] || (e[41] = (n) => l(i).duration = n),
                  label: "单次时长",
                  min: 1,
                  max: 20,
                  step: 0.5,
                  unit: "s",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"]),
                l(il).includes(l(i).effect) ? (a(), Y(te, {
                  key: 0,
                  modelValue: l(i).tail,
                  "onUpdate:modelValue": e[42] || (e[42] = (n) => l(i).tail = n),
                  label: "光尾长度",
                  min: 15,
                  max: 400,
                  unit: "‰",
                  onChange: l(m)
                }, null, 8, ["modelValue", "onChange"])) : h("", !0),
                t("div", Es, [
                  e[129] || (e[129] = t("label", null, "运动方向", -1)),
                  t("div", Ps, [
                    t("button", {
                      class: y({ active: l(i).direction === "forward" }),
                      onClick: e[43] || (e[43] = (n) => {
                        l(i).direction = "forward", l(m)();
                      })
                    }, " 起点 → 终点", 2),
                    t("button", {
                      class: y({ active: l(i).direction === "reverse" }),
                      onClick: e[44] || (e[44] = (n) => {
                        l(i).direction = "reverse", l(m)();
                      })
                    }, " 终点 → 起点 ", 2)
                  ])
                ]),
                t("label", Vs, [
                  e[130] || (e[130] = t("span", null, [
                    t("strong", null, "左右镜像"),
                    t("small", null, "共享运动节奏，始终同步")
                  ], -1)),
                  ke(t("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": e[45] || (e[45] = (n) => l(i).mirror = n),
                    onChange: e[46] || (e[46] = (...n) => l(m) && l(m)(...n))
                  }, null, 544), [
                    [Zt, l(i).mirror]
                  ]),
                  e[131] || (e[131] = t("i", null, null, -1))
                ])
              ]),
              t("section", Ds, [
                t("div", Is, [
                  e[133] || (e[133] = t("h3", null, "几何与节点", -1)),
                  t("span", null, d(l(i).points.length) + " POINTS", 1)
                ]),
                t("div", Ns, [
                  t("button", {
                    class: y({ active: l(i).kind === "line" }),
                    onClick: e[47] || (e[47] = (n) => {
                      l(i).kind = "line", l(m)();
                    })
                  }, [
                    u(l(we), { size: 13 }),
                    e[134] || (e[134] = v("折线", -1))
                  ], 2),
                  t("button", {
                    class: y({ active: l(i).kind === "curve" }),
                    onClick: e[48] || (e[48] = (n) => {
                      l(i).kind = "curve", l(m)();
                    })
                  }, [
                    u(l(xe), { size: 13 }),
                    e[135] || (e[135] = v("平滑曲线 ", -1))
                  ], 2)
                ]),
                ot.value.some((n) => n.trimmed) ? (a(), r("p", Ts, [
                  u(l($t), { size: 13 }),
                  e[136] || (e[136] = v("交点后的多余部分已裁剪，原始节点可继续编辑。 ", -1))
                ])) : h("", !0),
                t("button", {
                  class: "add-point-button",
                  onClick: Ut
                }, [
                  u(l(Ne), { size: 13 }),
                  e[137] || (e[137] = v("增加节点", -1))
                ]),
                t("div", Hs, [
                  (a(!0), r(S, null, E(l(i).points, (n, f) => (a(), r("div", { key: f }, [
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
                      }, null, 40, Os)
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
                      }, null, 40, Rs)
                    ]),
                    t("button", {
                      "aria-label": "删除节点" + (f + 1),
                      onClick: (w) => rt(f)
                    }, [
                      u(l(Te), { size: 11 })
                    ], 8, As)
                  ]))), 128))
                ])
              ]),
              t("button", {
                class: "inspector-delete",
                onClick: e[51] || (e[51] = (...n) => l(ue) && l(ue)(...n))
              }, [
                u(l(Cl), { size: 13 }),
                e[140] || (e[140] = v("删除光轨 ", -1)),
                e[141] || (e[141] = t("span", null, "⌫", -1))
              ])
            ], 64)) : (a(), r(S, { key: 1 }, [
              t("section", Ls, [
                t("div", Us, [
                  e[142] || (e[142] = t("h3", null, "文字内容", -1)),
                  u(l(He), { size: 13 })
                ]),
                u(wl, {
                  config: l(o),
                  onPatch: e[52] || (e[52] = (n) => Object.assign(l(o), n)),
                  onCommit: l(m)
                }, null, 8, ["config", "onCommit"])
              ]),
              t("section", Bs, [
                t("div", js, [
                  e[143] || (e[143] = t("h3", null, "画布与背景", -1)),
                  t("button", {
                    title: "恢复背景裁切",
                    "aria-label": "恢复背景裁切",
                    onClick: Kt
                  }, [
                    u(l(xl), { size: 13 })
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
            t("div", Gs, [
              u(l(zl), { size: 14 }),
              t("p", null, d(l(i) ? l(N) ? "拖动画布中的节点精调轨迹。双击节点删除，⌘D 快速复制。" : "点击画布光轨或开启参考线可编辑节点。选择效果预设后仍可继续精调。" : p.embedded ? "拖动标题调整位置，应用后返回原大屏。" : "拖动画布中的标题调整位置。所有修改自动保存到当前浏览器。"), 1)
            ])
          ]),
          t("div", Js, [
            t("button", {
              onClick: e[56] || (e[56] = (n) => c.value = l(c) === "title" ? null : "title")
            }, [
              (a(), Y(ee(l(c) === "title" ? l(he) : l(He)), { size: 14 })),
              v(d(l(c) === "title" ? "画布设置" : "编辑标题与背景"), 1),
              u(l(gt), { size: 13 })
            ])
          ])
        ])
      ]),
      t("input", {
        ref_key: "jsonInput",
        ref: tt,
        type: "file",
        accept: "application/json,.json",
        hidden: "",
        onChange: Jt
      }, null, 544),
      u(Qt, { name: "studio-toast" }, {
        default: _t(() => [
          l(oe) ? (a(), r("div", Xs, [
            u(l($t), { size: 16 }),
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
        t("section", Ys, [
          t("div", Ks, [
            e[145] || (e[145] = t("div", null, [
              t("span", { class: "preview-live-dot" }),
              t("strong", null, "实时预览"),
              t("span", null, "像交付时一样，审视每一个细节。")
            ], -1)),
            t("div", null, [
              ke(t("select", {
                "onUpdate:modelValue": e[57] || (e[57] = (n) => Ve.value = n),
                "aria-label": "预览宽度"
              }, [...e[144] || (e[144] = [
                t("option", { value: 1920 }, "1920 · 大屏", -1),
                t("option", { value: 1600 }, "1600 · 桌面", -1),
                t("option", { value: 1280 }, "1280 · 笔记本", -1),
                t("option", { value: 768 }, "768 · 平板", -1)
              ])], 512), [
                [
                  el,
                  Ve.value,
                  void 0,
                  { number: !0 }
                ]
              ]),
              t("button", {
                onClick: e[58] || (e[58] = (n) => x.value = !l(x)),
                "aria-label": l(x) ? "暂停预览" : "播放预览"
              }, [
                (a(), Y(ee(l(x) ? l(xt) : l(zt)), { size: 16 }))
              ], 8, Ws),
              t("button", {
                onClick: Ge,
                "aria-label": "关闭预览"
              }, [
                u(l(Te), { size: 19 })
              ])
            ])
          ]),
          l(U).preview ? (a(), r("div", {
            key: 0,
            class: "studio-screen-preview",
            style: D({ maxWidth: Ve.value + "px" })
          }, [
            tl(s.$slots, "preview", {
              config: l(o),
              playing: l(x)
            })
          ], 4)) : (a(), r("div", {
            key: 1,
            class: "preview-context",
            style: D({ maxWidth: Ve.value + "px" })
          }, [
            t("div", {
              style: D({ aspectRatio: `1600 / ${l(o).height}` }),
              class: "preview-header"
            }, [
              u(mt, {
                config: l(o),
                playing: l(x),
                "resolved-paths": ge.value
              }, null, 8, ["config", "playing", "resolved-paths"])
            ], 4),
            t("div", qs, [
              (a(), r(S, null, E(["98.6", "36,892", "99.2", "128"], (n, f) => t("div", Fs, [
                t("span", null, d(["综合运行指数", "在线感知设备", "服务可用率", "今日处置事件"][f]), 1),
                t("strong", null, d(n), 1),
                t("small", null, "↑ " + d([0.8, 2.6, 0.12, 3.2][f]) + "%", 1)
              ])), 64)),
              t("div", Zs, [
                t("div", Qs, [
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
                t("div", _s, [
                  e[147] || (e[147] = t("span", null, "设备状态", -1)),
                  (a(), r(S, null, E(5, (n) => t("div", {
                    style: D({ width: 94 - n * 10 + "%" })
                  }, null, 4)), 64))
                ])
              ])
            ])
          ], 4)),
          t("div", ei, [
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
        t("section", ti, [
          t("div", li, [
            t("div", null, [
              u(l(Ie), { size: 18 }),
              e[151] || (e[151] = t("strong", null, "你的设计，已是代码", -1))
            ]),
            t("button", {
              onClick: e[60] || (e[60] = (n) => G.value = !1),
              "aria-label": "关闭代码"
            }, [
              u(l(Te), { size: 19 })
            ])
          ]),
          t("div", ni, [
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
            t("button", { onClick: jt }, [
              (a(), Y(ee(Ee.value ? l(Ce) : l(St)), { size: 13 })),
              v(d(Ee.value ? "已复制" : "复制代码"), 1)
            ])
          ]),
          t("pre", si, [
            t("code", null, d(it.value), 1)
          ]),
          t("div", ii, [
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
      R.value ? (a(), r("div", {
        key: 4,
        class: "studio-modal-backdrop",
        onClick: e[66] || (e[66] = ve((n) => R.value = !1, ["self"]))
      }, [
        t("section", oi, [
          t("div", ai, [
            t("div", null, [
              u(l(Fe), { size: 18 }),
              e[154] || (e[154] = t("strong", null, "让创作更顺手", -1))
            ]),
            t("button", {
              onClick: e[65] || (e[65] = (n) => R.value = !1),
              "aria-label": "关闭快捷键"
            }, [
              u(l(Te), { size: 18 })
            ])
          ]),
          t("div", ui, [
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
    ], 10, Bl));
  }
};
export {
  gi as default
};
