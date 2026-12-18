import { shallowRef as Be, defineComponent as un, ref as B, watch as gt, openBlock as r, createElementBlock as d, createElementVNode as l, toDisplayString as K, createCommentVNode as R, Fragment as Y, renderList as ve, computed as re, createTextVNode as _, createVNode as W, unref as b, onMounted as ul, onUnmounted as dl, normalizeClass as St, withModifiers as ft, normalizeStyle as on, createBlock as ht, Teleport as Fl, nextTick as wn, withCtx as Se, withDirectives as _t, vShow as en, withKeys as Yn, resolveDynamicComponent as Vl } from "vue";
import { b as dn, e as zl, h as hn, g as Ll, o as Gl, q as Rl, s as jl, v as Kl, w as Hl } from "./ScreenPlayer-DRfxYDa_.js";
import { am as ql, E as Wn, K as Ul } from "./context-BTsW59Bx.js";
import { Tag as Xn, Button as _e, Alert as Yl, Modal as Wl, Input as qe, Spin as Xl, Select as Zn, SelectOption as Pn, Textarea as Zl, ConfigProvider as Jl } from "ant-design-vue";
import Bl from "ant-design-vue/es/locale/zh_CN";
import { u as Ql, r as _l, s as cl, e as st, t as Cn, a as Tn, k as Ue, b as eo, c as to, d as no, m as On, v as at, f as lo, p as En, g as oo, h as Dt, S as Kt, j as io, z as Jn, l as ao, n as kt, o as so, V as ro, q as uo, w as co, x as vo, y as fo, A as po, B as mo, C as yo, i as Fn, E as bo, F as tn, G as go, H as Bn, I as Qn, D as ho, J as _n, K as xn, L as nn, M as ln, N as xo, O as el, P as wo, Q as tl, R as ko, T as So, U as Co, W as Mo, X as Ao } from "./scada-scope-I5VamiIE.js";
import { EyeOutlined as Io, CheckOutlined as $o, SearchOutlined as No, HolderOutlined as Do, ArrowUpOutlined as Po, ArrowDownOutlined as To, SelectOutlined as Oo, DragOutlined as Eo, UndoOutlined as Fo, RedoOutlined as Vo, TableOutlined as zo, AimOutlined as Lo, ZoomOutOutlined as Go, ZoomInOutlined as Ro, FullscreenOutlined as jo } from "@ant-design/icons-vue";
import { L as Ko, g as Ho } from "./editor-BR9yGmK_.js";
import { A as qo } from "./arrow-left-DtaowkWz.js";
import { W as Uo } from "./workflow-Bb9RuY1G.js";
const vl = "astra.scada.custom-controls.v1", Yo = "自定义控件", an = Be([]);
let qt = [];
const Wo = new Set("svg g defs path rect circle ellipse polygon polyline line text tspan linearGradient radialGradient stop clipPath mask title desc".split(" "));
function Vn(a, c, p = st("custom-")) {
  if (typeof a != "string" || !a.trim() || typeof c != "string" || !/^custom-[a-f0-9]{32}$/.test(p))
    throw Error("控件需要 title 和 svg");
  if (c.length > 3e5 || /<!DOCTYPE|<!ENTITY/i.test(c)) throw Error("SVG 太大或包含文档类型声明");
  const v = new DOMParser().parseFromString(cl(c), "image/svg+xml").documentElement;
  if (v.localName !== "svg" || !v.querySelector("path, rect, circle, ellipse, polygon, polyline, line, text"))
    throw Error("未找到可导入的 SVG 图形");
  const C = [v, ...v.querySelectorAll("*")];
  if (C.length > 1500) throw Error("单个控件最多支持 1500 个元素");
  const w = /* @__PURE__ */ new Set();
  for (const M of C) {
    if (!Wo.has(M.localName)) throw Error("不支持 SVG 元素 " + M.localName);
    if (M.id && (w.has(M.id) || !/^[\w:.-]+$/.test(M.id))) throw Error("SVG 内部 ID 无效或重复");
    M.id && w.add(M.id);
    for (const T of [...M.attributes])
      if (/^(on|data-|class$|type$|href$|src$|tabindex$)/i.test(T.localName)) M.removeAttributeNode(T);
      else if (/url\s*\(|\\|\/\*/i.test(T.value.replace(/url\(\s*["']?#[\w:.-]+["']?\s*\)/gi, "")))
        throw Error("请使用不含外部资源的 SVG");
  }
  const I = v.getAttribute("viewBox")?.trim().split(/[\s,]+/).map(Number) ?? [0, 0, ...["width", "height"].map((M) => Number(v.getAttribute(M)?.replace(/px$/, "")))];
  if (I.length !== 4 || !I.every(Number.isFinite) || I[2] <= 0 || I[3] <= 0)
    throw Error("请提供有效的 viewBox 或像素宽高");
  return v.setAttribute("viewBox", I.join(" ")), { id: p, title: a.trim().slice(0, 60), svg: new XMLSerializer().serializeToString(v), viewBox: I };
}
function fl(a) {
  for (const c of qt) Ql(c.id);
  qt = a, an.value = qt.map(({ id: c, title: p, viewBox: v, svg: C }) => {
    const w = { id: c, title: p, viewBox: v, source: Yo, sourceKey: "custom", ico: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(C) };
    return _l(w, C), w;
  });
}
function Ln() {
  const a = JSON.parse(localStorage.getItem(vl) || "[]");
  fl(a.map((c) => Vn(c.title, c.svg, c.id)));
}
function pl(a) {
  const c = JSON.stringify(a);
  if (c.length > 2e6 || a.length > 150) throw Error("本地控件库已达上限，请先移除不用的控件");
  localStorage.setItem(vl, c), fl(a);
}
async function Xo(a) {
  const c = [];
  if (a.reduce((v, C) => v + C.size, 0) > 2e6) throw Error("单次导入不能超过 2 MB");
  for (const v of a)
    try {
      const C = await v.text();
      if (/\.svg$/i.test(v.name)) c.push(Vn(v.name.slice(0, -4), C));
      else if (/\.json$/i.test(v.name)) {
        const w = JSON.parse(C), I = Array.isArray(w) ? w : w.controls;
        if (!Array.isArray(I) || !I.length || I.length > 150) throw Error("JSON 需要包含 1 到 150 个控件的 controls 数组");
        for (const M of I) c.push(Vn(M.title, M.svg));
      } else throw Error("请选择 SVG 或 JSON 文件");
    } catch (C) {
      throw Error(v.name + " · " + C.message);
    }
  Ln();
  const p = new Set(qt.map((v) => v.title));
  for (const v of c) {
    if (p.has(v.title)) throw Error("已存在同名控件，请先更名或移除：" + v.title);
    p.add(v.title);
  }
  return pl([...qt, ...c]), c.length;
}
function Zo(a) {
  Ln(), pl(qt.filter((c) => c.id !== a));
}
const Jo = { class: "field-picker" }, Bo = ["id", "aria-label", "value", "title"], Qo = ["value"], _o = ["value"], ei = ["aria-expanded"], ti = ["id", "aria-label", "value"], ni = { key: 3 }, li = /* @__PURE__ */ un({
  __name: "FieldPicker",
  props: {
    id: {},
    label: {},
    value: {},
    fields: {},
    source: {}
  },
  emits: ["change"],
  setup(a, { emit: c }) {
    const p = a, v = c, C = B(!1);
    gt([() => p.source, () => p.id], () => {
      C.value = !1;
    });
    function w(I) {
      C.value = !1, v("change", I.target.value);
    }
    return (I, M) => (r(), d("div", Jo, [
      a.fields?.length ? (r(), d("select", {
        key: 0,
        id: a.id,
        "aria-label": a.label,
        class: "native-select",
        value: a.value || "",
        title: a.value,
        onChange: w
      }, [
        M[2] || (M[2] = l("option", { value: "" }, "请选择字段", -1)),
        a.value && !a.fields.includes(a.value) ? (r(), d("option", {
          key: 0,
          value: a.value
        }, K(a.value), 9, Qo)) : R("", !0),
        (r(!0), d(Y, null, ve(a.fields, (T) => (r(), d("option", {
          key: T,
          value: T
        }, K(T), 9, _o))), 128))
      ], 40, Bo)) : R("", !0),
      a.fields?.length ? (r(), d("button", {
        key: 1,
        type: "button",
        "aria-expanded": C.value,
        onClick: M[0] || (M[0] = (T) => C.value = !C.value)
      }, K(C.value ? "收起手动输入" : "手动输入路径"), 9, ei)) : R("", !0),
      C.value || !a.fields?.length ? (r(), d("input", {
        key: 2,
        id: a.fields?.length ? a.id + "-manual" : a.id,
        class: "native-input",
        "aria-label": a.label + "手动输入",
        value: a.value || "",
        placeholder: "例如 devices[id=P01].rpm",
        onInput: M[1] || (M[1] = (T) => v("change", T.target.value.trim()))
      }, null, 40, ti)) : R("", !0),
      a.source && !a.fields?.length ? (r(), d("small", ni, "可手动填写，或在数据源中测试并识别字段。")) : R("", !0)
    ]));
  }
}), zn = /* @__PURE__ */ dn(li, [["__scopeId", "data-v-05eb95f9"]]);
function oi(a, c, p) {
  const v = { ...a };
  function C(w, I) {
    if (!(!w || !I))
      return zl(p[w], I);
  }
  for (const w of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(c)])) {
    const I = a[w] ?? {}, M = c[w]?.property ?? I.rules, T = M?.variableId || I.tag ? void 0 : C(I.sourceId, I.field), O = C(I.powerSourceId, I.powerField), A = M?.alarmId ? void 0 : C(M?.alarmSourceId, M?.alarmField);
    T === void 0 && O === void 0 && A === void 0 || (v[w] = {
      ...I,
      fixed: T === void 0 ? I.fixed : T,
      powerFixed: O === void 0 ? I.powerFixed : O,
      alarmFixed: A === void 0 || A === "" ? I.alarmFixed : A
    });
  }
  return v;
}
const ii = { class: "rules" }, ai = { class: "rule-section" }, si = ["value"], ri = { class: "rule-section" }, ui = { class: "rule-stack" }, di = ["value"], ci = ["value"], vi = ["value"], fi = ["value"], pi = ["value"], mi = ["value"], yi = { key: 2 }, bi = { class: "color-line" }, gi = ["value"], hi = {
  key: 0,
  class: "rule"
}, xi = { class: "pair" }, wi = ["value", "onChange"], ki = ["value", "onChange"], Si = { class: "color-line" }, Ci = ["value", "onInput"], Mi = { class: "color-line" }, Ai = ["value", "onInput"], Ii = { key: 0 }, $i = ["value", "onInput"], Ni = { key: 1 }, Di = ["onClick"], Pi = ["value", "onChange"], Ti = ["value"], Oi = ["value", "onChange"], Ei = ["value"], Fi = ["value"], Vi = ["value", "onInput"], zi = {
  key: 2,
  class: "pair"
}, Li = ["value", "onChange"], Gi = ["value", "onChange"], Ri = {
  key: 4,
  class: "pair"
}, ji = ["value", "onInput"], Ki = { class: "pair" }, Hi = ["value", "onChange"], qi = ["value", "onChange"], Ui = { key: 1 }, Yi = ["onClick"], Wi = ["value", "onChange"], Xi = ["value"], Zi = ["value", "onChange"], Ji = ["disabled", "value"], Bi = { key: 0 }, Qi = ["disabled", "value", "onChange"], _i = { value: "" }, ea = ["value"], ta = { key: 0 }, na = ["value", "onInput"], la = { key: 1 }, oa = ["value", "onInput"], ia = { key: 1 }, aa = ["onClick"], sa = /* @__PURE__ */ un({
  __name: "RuleEditor",
  props: {
    kind: {},
    type: {},
    property: {},
    tags: {},
    views: {},
    dataSources: {}
  },
  emits: ["patch"],
  setup(a, { emit: c }) {
    const p = ["onpage", "ondialog", "onwindow"], v = a, C = c, w = re(() => Array.isArray(v.property.ranges) ? v.property.ranges : []), I = re(() => Array.isArray(v.property.actions) ? v.property.actions : []), M = re(() => Array.isArray(v.property.events) ? v.property.events : []), T = re(() => v.kind === "pipe" ? { clockwise: "正向流动", anticlockwise: "反向流动", stop: "停止流动", hidecontent: "隐藏流体", blink: "闪烁" } : Cn(v.type)?.hasFluid ? {
      ...Object.fromEntries(Object.entries(Tn).filter(([D]) => !["rotate", "downup"].includes(D))),
      clockwise: "正向流动",
      anticlockwise: "反向流动",
      stop: "停止流动"
    } : Object.fromEntries(Object.entries(Tn).filter(([D]) => D !== "hidecontent"))), O = {
      blink: { interval: ["间隔 (ms)", 500] },
      clockwise: { duration: ["周期 (ms)", 1200] },
      anticlockwise: { duration: ["周期 (ms)", 1200] },
      downup: { duration: ["周期 (ms)", 1200] },
      rotate: { minAngle: ["起始角度", 0], maxAngle: ["结束角度", 90], delay: ["过渡 (ms)", 0] },
      move: { toX: ["目标 X", 0], toY: ["目标 Y", 0], duration: ["过渡 (ms)", 100] },
      moveByTags: { valueMin: ["值下限", 0], valueMax: ["值上限", 100], positionMin: ["起点", 0], positionMax: ["终点", 100], duration: ["过渡 (ms)", 100] }
    }, A = { fillA: "填充 A", fillB: "填充 B", strokeA: "描边 A", strokeB: "描边 B" };
    function F(D) {
      return D.target.value;
    }
    function U(D, k) {
      const m = [...w.value];
      m[D] = { ...m[D], ...k }, C("patch", { ranges: m });
    }
    function g(D, k) {
      const m = [...I.value];
      m[D] = { followControl: !m[D]?.variableId && !m[D]?.field, ...m[D], ...k }, C("patch", { actions: m });
    }
    function x(D, k) {
      const m = [...M.value];
      k.action === "onSetValue" && (k.action = "studioSet"), k.action === "onToggleValue" && (k.action = "studioToggle"), m[D] = { ...m[D], ...k }, Ue(m[D].type) === "onLoad" && Ue(m[D].action) === "onpage" && (m[D] = { ...m[D], action: "emit", actparam: "" }), C("patch", { events: m });
    }
    function X() {
      const D = [...w.value];
      v.kind === "value" && !D.length && D.push({ type: 1 }), D.push({ type: "range", min: 0, max: 100, color: "#16a37c" }), C("patch", { ranges: D });
    }
    return (D, k) => (r(), d("div", ii, [
      l("section", ai, [
        k[8] || (k[8] = l("h3", null, "位掩码", -1)),
        l("label", null, [
          k[7] || (k[7] = _("按位与，0 表示原值", -1)),
          l("input", {
            class: "native-input",
            type: "number",
            min: "0",
            value: a.property.bitmask || 0,
            onChange: k[0] || (k[0] = (m) => C("patch", { bitmask: +F(m) }))
          }, null, 40, si)
        ])
      ]),
      l("section", ri, [
        k[13] || (k[13] = l("h3", null, "报警变色", -1)),
        l("div", ui, [
          a.tags.length || a.property.alarmId ? (r(), d("select", {
            key: 0,
            class: "native-select",
            "aria-label": "报警点位",
            value: a.property.alarmId || "",
            onChange: k[1] || (k[1] = (m) => C("patch", { alarmId: F(m), alarmSrc: void 0 }))
          }, [
            k[9] || (k[9] = l("option", { value: "" }, "使用业务字段", -1)),
            a.property.alarmId && !a.tags.some((m) => m.id === a.property.alarmId) ? (r(), d("option", {
              key: 0,
              value: a.property.alarmId
            }, K(a.property.alarmId), 9, ci)) : R("", !0),
            (r(!0), d(Y, null, ve(a.tags, (m) => (r(), d("option", {
              key: m.id,
              value: m.id
            }, K(m.device) + " / " + K(m.name), 9, vi))), 128))
          ], 40, di)) : R("", !0),
          a.property.alarmId ? R("", !0) : (r(), d(Y, { key: 1 }, [
            a.dataSources?.length || a.property.alarmSourceId ? (r(), d(Y, { key: 0 }, [
              k[11] || (k[11] = l("label", { for: "alarm-source" }, "报警数据源", -1)),
              l("select", {
                id: "alarm-source",
                class: "native-select",
                value: a.property.alarmSourceId || "",
                onChange: k[2] || (k[2] = (m) => C("patch", { alarmSourceId: F(m) || void 0 }))
              }, [
                k[10] || (k[10] = l("option", { value: "" }, "固定值 / 本地字段", -1)),
                a.property.alarmSourceId && !a.dataSources?.some((m) => m.id === a.property.alarmSourceId) ? (r(), d("option", {
                  key: 0,
                  value: a.property.alarmSourceId
                }, K(a.property.alarmSourceId), 9, pi)) : R("", !0),
                (r(!0), d(Y, null, ve(a.dataSources, (m) => (r(), d("option", {
                  key: m.id,
                  value: m.id
                }, K(m.name) + " (" + K(m.id) + ")", 9, mi))), 128))
              ], 40, fi)
            ], 64)) : R("", !0),
            W(zn, {
              id: "alarm-field",
              label: "报警业务字段",
              value: a.property.alarmField,
              source: a.property.alarmSourceId,
              fields: a.dataSources?.find((m) => m.id === a.property.alarmSourceId)?.sampleFields,
              onChange: k[3] || (k[3] = (m) => C("patch", { alarmField: m }))
            }, null, 8, ["value", "source", "fields"])
          ], 64)),
          b(Cn)(v.type)?.hasAlarmBadges ? (r(), d("small", yi, "0 正常，1/true 显示红色严重告警标志，2/warning 显示黄色警告标志。")) : R("", !0),
          l("label", bi, [
            k[12] || (k[12] = _("报警颜色", -1)),
            l("input", {
              type: "color",
              value: a.property.alarmColor || "#dc2626",
              onInput: k[4] || (k[4] = (m) => C("patch", { alarmColor: F(m) }))
            }, null, 40, gi)
          ])
        ])
      ]),
      l("h3", null, [
        k[14] || (k[14] = _(" 数值区间 ", -1)),
        l("button", {
          type: "button",
          class: "link-btn",
          onClick: X
        }, "添加区间")
      ]),
      (r(!0), d(Y, null, ve(w.value, (m, Z) => (r(), d(Y, { key: Z }, [
        m && (m.min != null || m.max != null) ? (r(), d("div", hi, [
          l("div", xi, [
            l("label", null, [
              k[15] || (k[15] = _("下限", -1)),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.min,
                onChange: ($) => U(Z, { min: +F($) })
              }, null, 40, wi)
            ]),
            l("label", null, [
              k[16] || (k[16] = _("上限", -1)),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.max,
                onChange: ($) => U(Z, { max: +F($) })
              }, null, 40, ki)
            ]),
            l("label", Si, [
              _(K(a.kind === "pipe" ? "管体" : "填充"), 1),
              l("input", {
                type: "color",
                value: m.color || "#16a37c",
                onInput: ($) => U(Z, { color: F($) })
              }, null, 40, Ci)
            ]),
            l("label", Mi, [
              _(K(a.kind === "pipe" ? "流体" : "描边"), 1),
              l("input", {
                type: "color",
                value: m.stroke || "#254465",
                onInput: ($) => U(Z, { stroke: F($) })
              }, null, 40, Ai)
            ])
          ]),
          a.kind === "progress" ? (r(), d("label", Ii, [
            k[17] || (k[17] = _("单位", -1)),
            l("input", {
              class: "native-input",
              value: m.text,
              onInput: ($) => U(Z, { text: F($) })
            }, null, 40, $i)
          ])) : R("", !0),
          Number(m.min) > Number(m.max) ? (r(), d("small", Ni, "下限应小于或等于上限")) : R("", !0),
          l("button", {
            type: "button",
            class: "danger-link",
            onClick: ($) => C("patch", { ranges: w.value.filter((te, me) => Z !== me) })
          }, "移除区间", 8, Di)
        ])) : R("", !0)
      ], 64))), 128)),
      l("h3", null, [
        k[18] || (k[18] = _(" 动态效果 ", -1)),
        l("button", {
          type: "button",
          class: "link-btn",
          onClick: k[5] || (k[5] = (m) => g(I.value.length, { type: "clockwise", range: { min: 1, max: 100 } }))
        }, "添加效果")
      ]),
      (r(!0), d(Y, null, ve(I.value, (m, Z) => (r(), d("div", {
        key: Z,
        class: "rule"
      }, [
        m && Object.hasOwn(b(Tn), b(Ue)(m.type)) ? (r(), d(Y, { key: 0 }, [
          l("select", {
            class: "native-select",
            "aria-label": "效果类型",
            value: b(Ue)(m.type),
            onChange: ($) => g(Z, { type: F($), options: F($) === "blink" ? { fillA: "#16a37c", fillB: "#e05244" } : {} })
          }, [
            (r(!0), d(Y, null, ve(T.value, ($, te) => (r(), d("option", {
              key: te,
              value: te
            }, K($), 9, Ti))), 128))
          ], 40, Pi),
          a.tags.length || m.variableId ? (r(), d("select", {
            key: 0,
            class: "native-select",
            "aria-label": "效果点位",
            value: m.followControl ? "" : m.variableId || "",
            onChange: ($) => g(Z, { variableId: F($), followControl: !F($), variableSrc: void 0, field: "" })
          }, [
            k[19] || (k[19] = l("option", { value: "" }, "跟随控件数据", -1)),
            m.variableId && !a.tags.some(($) => $.id === m.variableId) ? (r(), d("option", {
              key: 0,
              value: m.variableId
            }, K(m.variableId), 9, Ei)) : R("", !0),
            (r(!0), d(Y, null, ve(a.tags, ($) => (r(), d("option", {
              key: $.id,
              value: $.id
            }, K($.device) + " / " + K($.name), 9, Fi))), 128))
          ], 40, Oi)) : R("", !0),
          !m.variableId || m.followControl ? (r(), d("input", {
            key: 1,
            class: "native-input",
            "aria-label": "效果业务字段",
            value: m.field,
            placeholder: "默认跟随控件数据",
            onInput: ($) => g(Z, { field: F($).trim(), followControl: !F($).trim(), variableId: void 0 })
          }, null, 40, Vi)) : R("", !0),
          b(Ue)(m.type) !== "moveByTags" ? (r(), d("div", zi, [
            (r(), d(Y, null, ve(["min", "max"], ($) => l("label", { key: $ }, [
              _(K($ === "min" ? "触发下限" : "触发上限") + " ", 1),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.range?.[$],
                onChange: (te) => g(Z, { range: { ...m.range, [$]: +F(te) } })
              }, null, 40, Li)
            ])), 64))
          ])) : R("", !0),
          b(Ue)(m.type) === "moveByTags" ? (r(), d("select", {
            key: 3,
            class: "native-select",
            "aria-label": "移动方向",
            value: m.options?.axis ?? "x",
            onChange: ($) => g(Z, { options: { ...m.options, axis: F($) } })
          }, [...k[20] || (k[20] = [
            l("option", { value: "x" }, "水平", -1),
            l("option", { value: "y" }, "垂直", -1)
          ])], 40, Gi)) : R("", !0),
          b(Ue)(m.type) === "blink" ? (r(), d("div", Ri, [
            (r(), d(Y, null, ve(A, ($, te) => l("label", {
              key: te,
              class: "color-line"
            }, [
              _(K($) + " ", 1),
              l("input", {
                type: "color",
                value: m.options?.[te] || "#254465",
                onInput: (me) => g(Z, { options: { ...m.options, [te]: F(me) } })
              }, null, 40, ji)
            ])), 64))
          ])) : R("", !0),
          l("div", Ki, [
            (r(!0), d(Y, null, ve(O[b(Ue)(m.type)], ([$, te], me) => (r(), d("label", { key: me }, [
              _(K($) + " ", 1),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.options?.[me] ?? te,
                onChange: (ge) => g(Z, { options: { ...m.options, [me]: +F(ge) } })
              }, null, 40, Hi)
            ]))), 128)),
            l("label", null, [
              k[21] || (k[21] = _("效果位掩码", -1)),
              l("input", {
                class: "native-input",
                type: "number",
                min: "0",
                value: m.bitmask || 0,
                onChange: ($) => g(Z, { bitmask: +F($) })
              }, null, 40, qi)
            ])
          ])
        ], 64)) : (r(), d("small", Ui, "保留旧效果 " + K(m?.type), 1)),
        l("button", {
          type: "button",
          class: "danger-link",
          onClick: ($) => C("patch", { actions: I.value.filter((te, me) => Z !== me) })
        }, "移除效果", 8, Yi)
      ]))), 128)),
      l("h3", null, [
        k[22] || (k[22] = _(" 事件 ", -1)),
        l("button", {
          type: "button",
          class: "link-btn",
          onClick: k[6] || (k[6] = (m) => x(M.value.length, { type: "click", action: a.views.length ? "onpage" : "message" }))
        }, "添加事件")
      ]),
      (r(!0), d(Y, null, ve(M.value, (m, Z) => (r(), d("div", {
        key: Z,
        class: "rule"
      }, [
        b(eo)(m) ? (r(), d(Y, { key: 0 }, [
          l("select", {
            class: "native-select",
            "aria-label": "触发事件",
            value: b(Ue)(m.type),
            onChange: ($) => x(Z, { type: F($) })
          }, [
            (r(!0), d(Y, null, ve(b(to), ($, te) => (r(), d("option", {
              key: te,
              value: te
            }, K($), 9, Xi))), 128))
          ], 40, Wi),
          l("select", {
            class: "native-select",
            "aria-label": "事件动作",
            value: b(Ue)(m.action),
            onChange: ($) => x(Z, { action: F($), actparam: "", actoptions: {} })
          }, [
            (r(!0), d(Y, null, ve(b(no), ($, te) => (r(), d("option", {
              key: te,
              disabled: b(Ue)(m.type) === "onLoad" && te === "onpage" || !a.views.length && p.includes(te),
              value: te
            }, K($), 9, Ji))), 128))
          ], 40, Zi),
          a.views.length ? R("", !0) : (r(), d("small", Bi, "当前组件为单画面模式，暂无可跳转的其他画面。")),
          p.includes(b(Ue)(m.action)) ? (r(), d("select", {
            key: 1,
            disabled: !a.views.length,
            class: "native-select",
            "aria-label": "事件目标画面",
            value: m.actparam || "",
            onChange: ($) => x(Z, { actparam: F($) })
          }, [
            l("option", _i, K(a.views.length ? "请选择画面" : "暂无其他画面"), 1),
            (r(!0), d(Y, null, ve(a.views, ($) => (r(), d("option", {
              key: $.id,
              value: $.id
            }, K($.name), 9, ea))), 128))
          ], 40, Qi)) : (r(), d(Y, { key: 2 }, [
            ["onSetValue", "onToggleValue"].includes(b(Ue)(m.action)) ? (r(), d("label", ta, [
              k[23] || (k[23] = _(" 本地字段 ", -1)),
              l("input", {
                class: "native-input",
                value: m.actoptions?.field ?? m.actoptions?.variable?.variableId ?? m.actoptions?.variableId,
                placeholder: "默认使用当前字段",
                onInput: ($) => x(Z, { actoptions: { ...m.actoptions, field: F($).trim() } })
              }, null, 40, na)
            ])) : R("", !0),
            ["onToggleValue", "onclose"].includes(b(Ue)(m.action)) ? R("", !0) : (r(), d("label", la, [
              _(K(b(Ue)(m.action) === "message" ? "消息（支持 {value}）" : b(Ue)(m.action) === "emit" ? "业务事件名" : "设置值") + " ", 1),
              l("input", {
                class: "native-input",
                value: m.actparam,
                onInput: ($) => x(Z, { actparam: F($) })
              }, null, 40, oa)
            ]))
          ], 64))
        ], 64)) : (r(), d("small", ia, "保留旧事件 " + K(m?.action) + "，不执行", 1)),
        l("button", {
          type: "button",
          class: "danger-link",
          onClick: ($) => C("patch", { events: M.value.filter((te, me) => Z !== me) })
        }, "移除事件", 8, aa)
      ]))), 128))
    ]));
  }
}), ra = /* @__PURE__ */ dn(sa, [["__scopeId", "data-v-f5ce6dfe"]]), ua = /* @__PURE__ */ new Set(["rect", "circle", "ellipse", "line", "text"]);
function ee(a, c = 2) {
  const p = 10 ** c, v = Math.round(a * p) / p;
  return Object.is(v, -0) ? 0 : v;
}
function Ge(a, c, p) {
  return !p || !Number.isFinite(c) || c <= 0 ? a : Math.round(a / c) * c;
}
function nl(a, c, p) {
  const v = a.getScreenCTM();
  return v ? new DOMPoint(c, p).matrixTransform(v.inverse()) : null;
}
function vt(a) {
  const p = a.transform?.baseVal;
  if (!p || p.numberOfItems === 0) return new DOMMatrix();
  const v = p.consolidate();
  return v ? DOMMatrix.fromMatrix(v.matrix) : new DOMMatrix();
}
function da(a) {
  const c = (p, v) => Math.abs(p - v) < 1e-5;
  return c(a.a, 1) && c(a.b, 0) && c(a.c, 0) && c(a.d, 1) ? c(a.e, 0) && c(a.f, 0) ? "" : `translate(${ee(a.e)} ${ee(a.f)})` : `matrix(${[a.a, a.b, a.c, a.d, a.e, a.f].map((p) => ee(p, 8)).join(" ")})`;
}
function Tt(a, c) {
  const p = da(c);
  p ? a.setAttribute("transform", p) : a.removeAttribute("transform");
}
function ml(a, c) {
  const p = c.getScreenCTM(), v = a.getScreenCTM();
  return !p || !v ? vt(a) : DOMMatrix.fromMatrix(p.inverse().multiply(v));
}
function Ut(a, c) {
  const p = a.parentElement;
  if (!p || p === c) return new DOMMatrix();
  const v = c.getScreenCTM(), C = p.getScreenCTM?.();
  return !v || !C ? new DOMMatrix() : DOMMatrix.fromMatrix(v.inverse().multiply(C));
}
function Ht(a, c) {
  try {
    const p = a.getBBox(), v = ml(a, c), C = [
      new DOMPoint(p.x, p.y).matrixTransform(v),
      new DOMPoint(p.x + p.width, p.y).matrixTransform(v),
      new DOMPoint(p.x, p.y + p.height).matrixTransform(v),
      new DOMPoint(p.x + p.width, p.y + p.height).matrixTransform(v)
    ], w = C.map((F) => F.x), I = C.map((F) => F.y), M = Math.min(...w), T = Math.min(...I), O = Math.max(...w), A = Math.max(...I);
    return { x: M, y: T, width: O - M, height: A - T };
  } catch {
    return null;
  }
}
function ca(a, c) {
  return a.x <= c.x + c.width && a.x + a.width >= c.x && a.y <= c.y + c.height && a.y + a.height >= c.y;
}
function sn(a, c) {
  const p = [];
  for (const M of a) {
    const T = Ht(M, c);
    T && p.push(T);
  }
  if (!p.length) return null;
  const v = Math.min(...p.map((M) => M.x)), C = Math.min(...p.map((M) => M.y)), w = Math.max(...p.map((M) => M.x + M.width)), I = Math.max(...p.map((M) => M.y + M.height));
  return {
    union: { x: v, y: C, width: w - v, height: I - C },
    members: p
  };
}
function yl(a, c, p = 0) {
  const v = c > 0 ? c : 1, C = 3 / v, w = a.x - C, I = a.y - C, M = a.width + C * 2, T = a.height + C * 2, O = w + M / 2, A = I + T / 2, F = 20 / v;
  return {
    x: w,
    y: I,
    width: M,
    height: T,
    cx: O,
    cy: A,
    angle: p,
    box: a,
    grips: {
      nw: [w, I],
      n: [O, I],
      ne: [w + M, I],
      e: [w + M, A],
      se: [w + M, I + T],
      s: [O, I + T],
      sw: [w, I + T],
      w: [w, A]
    },
    rotateLine: [O, I, O, I - F],
    rotateHandle: [O, I - F]
  };
}
function rn(a, c) {
  try {
    const p = a.getBBox(), v = ml(a, c), C = Math.atan2(v.b, v.a) * 180 / Math.PI, w = v.transformPoint(new DOMPoint(p.x + p.width / 2, p.y + p.height / 2)), I = new DOMMatrix().rotate(-C).multiply(v), M = Math.abs(I.a) * p.width + Math.abs(I.c) * p.height, T = Math.abs(I.b) * p.width + Math.abs(I.d) * p.height;
    return { box: { x: w.x - M / 2, y: w.y - T / 2, width: M, height: T }, angle: C };
  } catch {
    return null;
  }
}
function va(a, c, p) {
  const v = rn(a, c);
  return v ? yl(v.box, p, v.angle) : null;
}
function ll(a, c) {
  const { cx: p, cy: v, angle: C, width: w, height: I } = a, M = new DOMMatrix().rotate(-C).transformPoint(new DOMPoint(c.x - p, c.y - v));
  return Math.abs(M.x) <= w / 2 && Math.abs(M.y) <= I / 2;
}
function fa(a, c, p) {
  const v = sn(a, c);
  return v ? {
    overlay: yl(v.union, p),
    members: v.members
  } : null;
}
function Gn(a) {
  return !ua.has(a.localName) || a.localName === "text" && a.children.length > 0 ? !1 : !a.getAttribute("transform");
}
function kn(a) {
  const c = {}, p = a.localName === "rect" ? ["x", "y", "width", "height"] : a.localName === "circle" ? ["cx", "cy", "r"] : a.localName === "ellipse" ? ["cx", "cy", "rx", "ry"] : a.localName === "line" ? ["x1", "y1", "x2", "y2"] : a.localName === "text" ? ["x", "y"] : [];
  for (const v of p)
    c[v] = Number.parseFloat(a.getAttribute(v) ?? "") || 0;
  return c;
}
function ol(a, c, p, v) {
  const C = Ut(p, v).inverse();
  return {
    dx: C.a * a + C.c * c,
    dy: C.b * a + C.d * c
  };
}
function Sn(a, c, p, v, C, w) {
  if (Gn(a) && w) {
    const T = ol(p, v, a, c);
    if (a.localName === "rect" || a.localName === "text") {
      a.setAttribute("x", String(ee((w.x ?? 0) + T.dx))), a.setAttribute("y", String(ee((w.y ?? 0) + T.dy)));
      return;
    }
    if (a.localName === "circle" || a.localName === "ellipse") {
      a.setAttribute("cx", String(ee((w.cx ?? 0) + T.dx))), a.setAttribute("cy", String(ee((w.cy ?? 0) + T.dy)));
      return;
    }
    if (a.localName === "line") {
      a.setAttribute("x1", String(ee((w.x1 ?? 0) + T.dx))), a.setAttribute("y1", String(ee((w.y1 ?? 0) + T.dy))), a.setAttribute("x2", String(ee((w.x2 ?? 0) + T.dx))), a.setAttribute("y2", String(ee((w.y2 ?? 0) + T.dy)));
      return;
    }
  }
  const I = ol(p, v, a, c), M = new DOMMatrix().translate(I.dx, I.dy).multiply(C);
  Tt(a, M);
}
function Pt(a, c, p, v) {
  Sn(a, c, p, v, vt(a), kn(a));
}
function il(a) {
  if (a.getAttribute("type") !== "svg-ext-pipe") return;
  const c = a.querySelector("path")?.getAttribute("d");
  if (!c) return;
  const p = c.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g);
  if (!p?.length) return;
  const v = [];
  let C = 0, w = "", I = 0, M = 0;
  const T = () => {
    const O = Number(p[C++]);
    return Number.isFinite(O) ? O : NaN;
  };
  for (; C < p.length; ) {
    if (/^[a-zA-Z]$/.test(p[C])) {
      if (w = p[C++], !"MmLlHhVv".includes(w)) return;
    } else if (!w)
      return;
    if (w === "M" || w === "m") {
      const O = T(), A = T();
      if (!Number.isFinite(O) || !Number.isFinite(A)) return;
      I = w === "m" && v.length > 0 ? I + O : O, M = w === "m" && v.length > 0 ? M + A : A, v.push({ x: I, y: M }), w = w === "m" ? "l" : "L";
    } else if (w === "L" || w === "l") {
      const O = T(), A = T();
      if (!Number.isFinite(O) || !Number.isFinite(A)) return;
      I = w === "l" ? I + O : O, M = w === "l" ? M + A : A, v.push({ x: I, y: M });
    } else if (w === "H" || w === "h") {
      const O = T();
      if (!Number.isFinite(O)) return;
      I = w === "h" ? I + O : O, v.push({ x: I, y: M });
    } else if (w === "V" || w === "v") {
      const O = T();
      if (!Number.isFinite(O)) return;
      M = w === "v" ? M + O : O, v.push({ x: I, y: M });
    }
  }
  return v.length >= 2 ? v : void 0;
}
function bl(a, c, p, v, C, w, I, M) {
  const T = Ut(a, c), O = T.multiply(p), A = T.inverse(), F = v.map((x) => {
    const X = new DOMPoint(x.x, x.y).matrixTransform(O);
    return new DOMPoint(C + (X.x - C) * I, w + (X.y - w) * M).matrixTransform(A);
  }), U = F[0], g = F.map((x, X) => X === 0 ? "M0 0" : `L${ee(x.x - U.x)} ${ee(x.y - U.y)}`).join(" ");
  a.querySelectorAll("path").forEach((x) => x.setAttribute("d", g)), Tt(a, new DOMMatrix().translate(ee(U.x), ee(U.y)));
}
function gl(a, c, p, v, C, w, I) {
  let T = c.x, O = c.y, A = c.x + c.width, F = c.y + c.height;
  const U = a.includes("w"), g = a.includes("e"), x = a.includes("n"), X = a.includes("s");
  if (U) {
    const ge = Ge(c.x + p, w, C);
    T = Math.min(ge, A - (c.width >= 4 ? 4 : 0));
  }
  if (g) {
    const ge = Ge(c.x + c.width + p, w, C);
    A = Math.max(ge, T + (c.width >= 4 ? 4 : 0));
  }
  if (x) {
    const ge = Ge(c.y + v, w, C);
    O = Math.min(ge, F - (c.height >= 4 ? 4 : 0));
  }
  if (X) {
    const ge = Ge(c.y + c.height + v, w, C);
    F = Math.max(ge, O + (c.height >= 4 ? 4 : 0));
  }
  let D = A - T, k = F - O, m = null;
  if (I && c.width > 0.5 && c.height > 0.5) {
    const ge = D / c.width, H = k / c.height;
    let ne = (U || g) && (x || X) ? Math.abs(ge - 1) >= Math.abs(H - 1) ? ge : H : U || g ? ge : H;
    if (ne = Math.max(ne, 4 / c.width, 4 / c.height), m = ne, D = c.width * ne, k = c.height * ne, U)
      A = c.x + c.width, T = A - D;
    else if (g)
      T = c.x, A = T + D;
    else {
      const ue = c.x + c.width / 2;
      T = ue - D / 2, A = ue + D / 2;
    }
    if (x)
      F = c.y + c.height, O = F - k;
    else if (X)
      O = c.y, F = O + k;
    else {
      const ue = c.y + c.height / 2;
      O = ue - k / 2, F = ue + k / 2;
    }
  }
  const Z = m ?? ((U || g) && c.width > 0.5 ? D / c.width : 1), $ = m ?? ((x || X) && c.height > 0.5 ? k / c.height : 1), te = U ? c.x + c.width : g ? c.x : c.x + c.width / 2, me = x ? c.y + c.height : X ? c.y : c.y + c.height / 2;
  return { left: T, top: O, nw: D, nh: k, sx: Z, sy: $, ax: te, ay: me, movesE: g, movesS: X, minSize: 4 };
}
function al(a, c, p, v, C, w, I, M, T, O, A = !1, F, U = 0) {
  const { left: g, top: x, nw: X, nh: D, sx: k, sy: m, ax: Z, ay: $, movesE: te, movesS: me, minSize: ge } = gl(
    p,
    v,
    I,
    M,
    T,
    O,
    A
  );
  if (U) {
    const de = v.x + v.width / 2, q = v.y + v.height / 2, Me = new DOMMatrix().translate(de, q).rotate(U).translate(-de, -q), G = Ut(a, c), Ye = G.multiply(C), Ie = Me.translate(Z, $).scale(k, m).translate(-Z, -$).multiply(Me.inverse()).multiply(Ye);
    if (F) {
      const et = Ye.inverse().multiply(Ie), ut = F.map(($e) => et.transformPoint($e)).map(($e, ce) => (ce ? "L" : "M") + ee($e.x) + " " + ee($e.y)).join(" ");
      a.querySelectorAll("path").forEach(($e) => $e.setAttribute("d", ut));
    } else
      Tt(a, G.inverse().multiply(Ie));
    return;
  }
  if (F) {
    bl(a, c, C, F, Z, $, k, m);
    return;
  }
  if (Gn(a) && a.localName !== "text") {
    if (a.localName === "rect") {
      a.setAttribute("x", String(ee(g))), a.setAttribute("y", String(ee(x))), a.setAttribute("width", String(ee(Math.max(ge, X)))), a.setAttribute("height", String(ee(Math.max(ge, D))));
      return;
    }
    if (a.localName === "circle") {
      const de = Math.max(2, Math.min(X, D) / 2);
      a.setAttribute("cx", String(ee(g + X / 2))), a.setAttribute("cy", String(ee(x + D / 2))), a.setAttribute("r", String(ee(de)));
      return;
    }
    if (a.localName === "ellipse") {
      a.setAttribute("cx", String(ee(g + X / 2))), a.setAttribute("cy", String(ee(x + D / 2))), a.setAttribute("rx", String(ee(Math.max(2, X / 2)))), a.setAttribute("ry", String(ee(Math.max(2, D / 2))));
      return;
    }
    if (a.localName === "line") {
      const de = (Me) => v.width > 0.5 ? g + (Me - v.x) / v.width * X : g + (te ? X : 0), q = (Me) => v.height > 0.5 ? x + (Me - v.y) / v.height * D : x + (me ? D : 0);
      a.setAttribute("x1", String(ee(de(w.x1 ?? v.x)))), a.setAttribute("y1", String(ee(q(w.y1 ?? v.y)))), a.setAttribute("x2", String(ee(de(w.x2 ?? v.x + v.width)))), a.setAttribute("y2", String(ee(q(w.y2 ?? v.y + v.height))));
      return;
    }
  }
  const H = Ut(a, c).inverse(), ne = new DOMPoint(Z, $).matrixTransform(H), ue = new DOMMatrix().translate(ne.x, ne.y).scale(k, m).translate(-ne.x, -ne.y).multiply(C);
  Tt(a, ue);
}
function pa(a, c, p, v, C, w, I, M, T = !1) {
  const { sx: O, sy: A, ax: F, ay: U } = gl(p, v, C, w, I, M, T);
  for (const g of a) {
    const { element: x, startBox: X, startMatrix: D, startAttrs: k, startPathPoints: m } = g;
    if (m) {
      bl(x, c, D, m, F, U, O, A);
      continue;
    }
    if (Gn(x) && x.localName !== "text") {
      const me = F + (X.x - F) * O, ge = U + (X.y - U) * A, H = Math.max(2, X.width * O), ne = Math.max(2, X.height * A);
      if (x.localName === "rect") {
        x.setAttribute("x", String(ee(me))), x.setAttribute("y", String(ee(ge))), x.setAttribute("width", String(ee(H))), x.setAttribute("height", String(ee(ne)));
        continue;
      }
      if (x.localName === "circle") {
        x.setAttribute("cx", String(ee(me + H / 2))), x.setAttribute("cy", String(ee(ge + ne / 2))), x.setAttribute("r", String(ee(Math.max(2, Math.min(H, ne) / 2))));
        continue;
      }
      if (x.localName === "ellipse") {
        x.setAttribute("cx", String(ee(me + H / 2))), x.setAttribute("cy", String(ee(ge + ne / 2))), x.setAttribute("rx", String(ee(Math.max(2, H / 2)))), x.setAttribute("ry", String(ee(Math.max(2, ne / 2))));
        continue;
      }
      if (x.localName === "line") {
        x.setAttribute("x1", String(ee(F + ((k.x1 ?? X.x) - F) * O))), x.setAttribute("y1", String(ee(U + ((k.y1 ?? X.y) - U) * A))), x.setAttribute("x2", String(ee(F + ((k.x2 ?? X.x + X.width) - F) * O))), x.setAttribute("y2", String(ee(U + ((k.y2 ?? X.y + X.height) - U) * A)));
        continue;
      }
    }
    const Z = Ut(x, c).inverse(), $ = new DOMPoint(F, U).matrixTransform(Z), te = new DOMMatrix().translate($.x, $.y).scale(O, A).translate(-$.x, -$.y).multiply(D);
    Tt(x, te);
  }
}
function sl(a) {
  const c = vt(a);
  let p = ee(Math.atan2(c.b, c.a) * 180 / Math.PI, 1);
  return p <= -180 && (p = 180), Object.is(p, -0) ? 0 : p;
}
function rl(a, c, p, v, C, w) {
  const I = Ut(a, c).inverse(), M = new DOMPoint(p, v).matrixTransform(I), T = new DOMMatrix().translate(M.x, M.y).rotate(C).translate(-M.x, -M.y).multiply(w);
  Tt(a, T);
}
const ma = { class: "editor-workarea" }, ya = ["data-tool", "data-drag-over"], ba = {
  id: "svgroot",
  xmlns: "http://www.w3.org/2000/svg",
  width: "100%",
  height: "100%"
}, ga = ["transform"], ha = ["width", "height"], xa = ["transform"], wa = ["x", "y", "width", "height", "stroke-width"], ka = ["x", "y", "width", "height", "stroke", "stroke-width", "stroke-dasharray"], Sa = ["x1", "y1", "x2", "y2", "stroke-width"], Ca = ["cx", "cy", "r", "stroke-width"], Ma = ["id", "x", "y", "width", "height", "stroke-width", "onPointerdown"], Aa = ["x", "y", "width", "height", "stroke-width", "stroke-dasharray"], Ia = ["disabled"], $a = ["disabled"], Na = ["disabled"], Da = ["disabled"], Pa = ["disabled"], Ta = ["disabled"], Oa = ["disabled"], Ea = ["disabled"], Fa = ["disabled"], Va = ["disabled"], za = ["disabled"], La = ["disabled"], Ga = ["disabled"], Ra = 100, ja = /* @__PURE__ */ un({
  __name: "EditorCanvas",
  props: {
    showGrid: { type: Boolean },
    smartGuides: { type: Boolean }
  },
  setup(a, { expose: c }) {
    const p = a, v = new DOMParser(), C = new XMLSerializer(), w = ["nw", "n", "ne", "e", "se", "s", "sw", "w"], I = {
      nw: "nwse-resize",
      n: "ns-resize",
      ne: "nesw-resize",
      e: "ew-resize",
      se: "nwse-resize",
      s: "ns-resize",
      sw: "nesw-resize",
      w: "ew-resize"
    }, M = {
      arrowup: [0, -1],
      arrowdown: [0, 1],
      arrowleft: [-1, 0],
      arrowright: [1, 0]
    }, T = B(), O = B(), A = B(), F = B(1920), U = B(1080);
    function g(e) {
      const n = Math.round(e * 10) / 10;
      return Object.is(n, -0) ? 0 : n;
    }
    const x = B(1), X = B(!0), D = B(!1), k = B(20), m = B(0), Z = B(0), $ = B(0), te = B(0), me = re(() => $.value / 2 + m.value - F.value * x.value / 2), ge = re(() => te.value / 2 + Z.value - U.value * x.value / 2), H = re(() => ({
      ...ql(x.value, !0),
      backgroundPosition: `${me.value}px ${ge.value}px`
    })), ne = B("select"), ue = B(!1), de = B(!1), q = B([]), Me = B(!1), G = B(!1), Ye = B(!1), Ie = B(!1), et = B(!1), rt = B([]), ut = B(0), $e = Be(null), ce = Be(null), Ct = Be([]), Xe = Be(null);
    let Re = !1, We = [], je = -1, xe, we, Ce;
    const dt = Be([]);
    let Ne, Ke, ye, be;
    const Fe = /* @__PURE__ */ new Map();
    let Mt = null, De = 0;
    function Qe(e) {
      if (De === 0)
        for (const n of Fe.values()) n.restoreDom();
      De += 1;
      try {
        return e();
      } finally {
        if (De -= 1, De === 0)
          for (const n of Fe.values()) n.applyDom();
      }
    }
    function Yt() {
      for (const e of Fe.values()) e.dispose();
      Fe.clear();
    }
    function At(e, n) {
      if (e == null) return "—";
      const o = Array.isArray(n?.ranges) ? n.ranges[0] : void 0, u = n?.fractionDigits ?? o?.fractionDigits, f = n?.unit ?? ([1, "1", "output", "unit"].includes(o?.type ?? "") ? o?.text : "");
      let s = String(typeof e == "boolean" ? Number(e) : e);
      const S = Number(typeof e == "boolean" ? e : s), y = Number(u);
      return u != null && u !== "" && s.trim() && Number.isFinite(S) && Number.isInteger(y) && y >= 0 && y <= 20 && (s = S.toFixed(y)), f != null && f !== "" ? s + " " + String(f) : s;
    }
    function Mn(e, n, o, u) {
      const f = Dt(e), s = n.fixed !== void 0 && n.fixed !== "", S = s ? hn(n.fixed, n.transform) : void 0, y = s ? o?.bitmask ? On(S, o.bitmask) : S : void 0, E = Number(y), Q = Array.isArray(o?.ranges) ? o.ranges.filter((z) => z && (z.min != null || z.max != null)) : [], J = Q.filter((z) => Number.isFinite(E) && E >= Number(z.min ?? -1 / 0) && E <= Number(z.max ?? 1 / 0)).at(-1), N = o?.alarmField && Number(On(n.alarmFixed)), j = N ? at(o?.alarmColor) || "#dc2626" : at(J?.color), le = at(J?.stroke), Te = Cn(e.getAttribute("type") ?? void 0);
      if (!Te && !s && !N) return null;
      if (Te) {
        const z = ao(e, Te.id);
        if (!z) return null;
        const ae = Array.isArray(o?.ranges) ? o.ranges[0] : void 0, pe = o?.unit ?? ([1, "1", "output", "unit"].includes(ae?.type ?? "") ? ae?.text : void 0), Oe = o?.fractionDigits ?? ae?.fractionDigits, Ae = n.powerFixed !== void 0 && n.powerFixed !== "", Ee = {
          raw: y,
          power: Ae ? hn(n.powerFixed, n.powerTransform) : void 0,
          alarm: n.alarmFixed ?? void 0,
          alarmColor: at(o?.alarmColor),
          rangeColor: j,
          title: n.title,
          min: n.min,
          max: n.max,
          unit: pe != null && pe !== "" ? String(pe) : void 0,
          digits: Oe,
          color: j,
          stroke: le
        }, He = {
          el: e,
          signature: u,
          tbDriver: z,
          tbCtx: Ee,
          restoreDom: () => z.restoreDom(),
          applyDom: () => z.update(He.tbCtx),
          dispose: () => z.dispose()
        };
        return He;
      }
      if (f === "value" || f === "text" && n.sourceId && n.field) {
        const z = e.localName === "text" ? e : e.querySelector("text");
        if (!z) return null;
        const ae = Array.from(z.childNodes), pe = z instanceof SVGElement ? z.style.getPropertyValue("fill") : "", Oe = At(y, o), Ae = () => {
          z.textContent = Oe, z instanceof SVGElement && (z.style.fill = j || pe);
        }, Ee = () => {
          z.replaceChildren(...ae), z instanceof SVGElement && (z.style.fill = pe);
        };
        return { el: e, signature: u, restoreDom: Ee, applyDom: Ae, dispose: Ee };
      }
      if (f === "progress") {
        const z = e.querySelector('[id^="A-GXP_"]') ?? e.firstElementChild, ae = kt(e, "progress"), pe = e.querySelector('[id^="V-GXP_"]') ?? e.querySelector("text");
        if (!z || !ae) return null;
        const Oe = ae.getAttribute("height") ?? "", Ae = ae.getAttribute("y") ?? "", Ee = ae instanceof SVGElement ? ae.style.getPropertyValue("fill") : "", He = ae instanceof SVGElement ? ae.style.getPropertyValue("stroke") : "", ze = pe?.textContent ?? "", Le = pe?.getAttribute("y") ?? "", jt = Q.length ? Math.min(...Q.map((Dn) => Number(Dn.min ?? 0))) : 0, Bt = Q.length ? Math.max(...Q.map((Dn) => Number(Dn.max ?? 100))) : 100, Nn = !Number.isFinite(E) || jt === Bt ? 0 : Math.max(0, Math.min(1, (E - jt) / (Bt - jt))), Qt = Number(z.getAttribute("height")) || 128, Je = Number(z.getAttribute("y")) || 0, Kn = Qt * Nn, Hn = Je + Qt - Kn, qn = J?.text ?? Q[0]?.text, El = () => {
          ae.setAttribute("height", String(Kn)), ae.setAttribute("y", String(Hn)), ae instanceof SVGElement && (ae.style.fill = j || Ee, ae.style.stroke = le || He), pe && (pe.textContent = Number.isFinite(E) ? String(E) + (qn ? " " + qn : "") : "—", pe.localName === "text" && pe.setAttribute("y", String(Math.max(Hn + 5, Je + 12))));
        }, Un = () => {
          ae.setAttribute("height", Oe), ae.setAttribute("y", Ae), ae instanceof SVGElement && (ae.style.fill = Ee, ae.style.stroke = He), pe && (pe.textContent = ze, pe.setAttribute("y", Le));
        };
        return { el: e, signature: u, restoreDom: Un, applyDom: El, dispose: Un };
      }
      if (f === "bar") {
        const z = kt(e, "bar");
        if (!z) return null;
        const ae = z.getAttribute("width") ?? "", pe = z instanceof SVGElement ? z.style.getPropertyValue("fill") : "", Oe = Number(e.firstElementChild?.getAttribute("width")) || 180, Ae = Math.max(0, Math.min(1, E / (n.max || 100))), Ee = String(Number.isFinite(Ae) ? Oe * Ae : 0), He = () => {
          z.setAttribute("width", Ee), z instanceof SVGElement && (z.style.fill = j || pe);
        }, ze = () => {
          z.setAttribute("width", ae), z instanceof SVGElement && (z.style.fill = pe);
        };
        return { el: e, signature: u, restoreDom: ze, applyDom: He, dispose: ze };
      }
      if (f === "semaphore") {
        const z = kt(e, "semaphore");
        if (!(z instanceof SVGElement)) return null;
        const ae = z.style.getPropertyValue("fill"), pe = z.style.getPropertyValue("stroke"), Oe = () => {
          z.style.fill = j || ae, z.style.stroke = le || pe;
        }, Ae = () => {
          z.style.fill = ae, z.style.stroke = pe;
        };
        return { el: e, signature: u, restoreDom: Ae, applyDom: Oe, dispose: Ae };
      }
      if (["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(f)) {
        const z = kt(e, f);
        if (!(z instanceof SVGElement)) return null;
        const ae = z.style.getPropertyValue("fill"), pe = z.style.getPropertyValue("stroke"), Oe = y === "true" ? 1 : y === "false" ? 0 : Number(y), Ae = j || (!Number.isFinite(Oe) || Oe < (n.threshold ?? 1) ? "#9baabd" : ae), Ee = () => {
          z.style.fill = Ae, z.style.stroke = le || pe;
        }, He = () => {
          z.style.fill = ae, z.style.stroke = pe;
        };
        return { el: e, signature: u, restoreDom: He, applyDom: Ee, dispose: He };
      }
      if (f === "symbol") {
        const z = kt(e, f);
        if (!(z instanceof SVGElement)) return null;
        const ae = (e.getAttribute("fill") ?? "").trim().toLowerCase(), pe = (e.getAttribute("stroke") ?? "").trim();
        if (ae === "none" && !!pe) {
          const Le = z.style.getPropertyValue("stroke"), jt = Array.from(e.querySelectorAll("path, rect, circle, ellipse, polygon, polyline, text")).filter((Je) => Je instanceof SVGElement && (Je.getAttribute("fill") ?? "").trim().toLowerCase() === pe.toLowerCase()).map((Je) => ({ node: Je, origFill: Je.style.getPropertyValue("fill") })), Bt = le || j, Nn = () => {
            z.style.stroke = Bt || Le;
            for (const Je of jt) Je.node.style.fill = Bt || Je.origFill;
          }, Qt = () => {
            z.style.stroke = Le;
            for (const Je of jt) Je.node.style.fill = Je.origFill;
          };
          return { el: e, signature: u, restoreDom: Qt, applyDom: Nn, dispose: Qt };
        }
        const Ae = z.style.getPropertyValue("fill"), Ee = z.style.getPropertyValue("stroke"), He = () => {
          z.style.fill = j || Ae, z.style.stroke = le || Ee;
        }, ze = () => {
          z.style.fill = Ae, z.style.stroke = Ee;
        };
        return { el: e, signature: u, restoreDom: ze, applyDom: He, dispose: ze };
      }
      return null;
    }
    function Ot(e, n) {
      Mt = { controls: e, items: n };
      const o = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(n), ...Fe.keys()]), u = new Map(Array.from(A.value?.querySelectorAll("[id]") ?? [], (s) => [s.id, s]));
      let f = !1;
      for (const s of o) {
        const S = u.get(s), y = e[s] ?? {}, E = n[s]?.property ?? y.rules, Q = y.fixed !== void 0 && y.fixed !== "", J = Q || y.powerFixed !== void 0 && y.powerFixed !== "" || y.alarmFixed !== void 0 && y.alarmFixed !== "" || y.title !== void 0 && y.title !== "", N = Fe.get(s);
        if (!S || !J) {
          N && (N.dispose(), Fe.delete(s), q.value.includes(s) && (f = !0));
          continue;
        }
        const j = JSON.stringify({
          fixed: y.fixed,
          powerFixed: y.powerFixed,
          alarmFixed: y.alarmFixed,
          transform: y.transform,
          powerTransform: y.powerTransform,
          title: y.title,
          alarmColor: E?.alarmColor,
          alarmField: E?.alarmField,
          sourceId: y.sourceId,
          field: y.field,
          min: y.min,
          max: y.max,
          threshold: y.threshold,
          transformAttr: S.getAttribute("transform") ?? "",
          bitmask: E?.bitmask,
          unit: E?.unit,
          fractionDigits: E?.fractionDigits,
          ranges: E?.ranges
        });
        if (N && N.el === S) {
          if (N.signature === j) continue;
          if (N.tbDriver) {
            const Te = Q ? hn(y.fixed, y.transform) : void 0, z = Q ? E?.bitmask ? On(Te, E.bitmask) : Te : void 0, ae = Number(z), Oe = (Array.isArray(E?.ranges) ? E.ranges.filter((Le) => Le && (Le.min != null || Le.max != null)) : []).filter((Le) => Number.isFinite(ae) && ae >= Number(Le.min ?? -1 / 0) && ae <= Number(Le.max ?? 1 / 0)).at(-1), Ae = Array.isArray(E?.ranges) ? E.ranges[0] : void 0, Ee = E?.unit ?? ([1, "1", "output", "unit"].includes(Ae?.type ?? "") ? Ae?.text : void 0), He = E?.fractionDigits ?? Ae?.fractionDigits, ze = y.powerFixed !== void 0 && y.powerFixed !== "";
            N.signature = j, N.tbCtx = {
              raw: z,
              power: ze ? hn(y.powerFixed, y.powerTransform) : void 0,
              alarm: y.alarmFixed ?? void 0,
              alarmColor: at(E?.alarmColor),
              rangeColor: at(Oe?.color),
              title: y.title,
              min: y.min,
              max: y.max,
              unit: Ee != null && Ee !== "" ? String(Ee) : void 0,
              digits: He,
              color: at(Oe?.color),
              stroke: at(Oe?.stroke)
            }, N.tbDriver.update(N.tbCtx), q.value.includes(s) && (f = !0);
            continue;
          }
          N.dispose(), Fe.delete(s);
        } else N && (N.dispose(), Fe.delete(s));
        const le = Mn(S, y, E, j);
        le && (le.applyDom(), Fe.set(s, le), q.value.includes(s) && (f = !0));
      }
      f && !Ne && !ye && !be && fe();
    }
    function pt(e) {
      const n = A.value;
      if (!n || !e) return null;
      for (const o of n.querySelectorAll("[id]"))
        if (o.id === e) return o;
      return null;
    }
    function V() {
      return q.value.map((e) => pt(e)).filter((e) => !!e);
    }
    function mt() {
      const e = V();
      return e.length === 1 ? e[0] : null;
    }
    function Wt(e) {
      return e.parentElement === A.value && e.localName === "g" && !e.hasAttribute("type");
    }
    function ct() {
      const e = A.value, n = Array.from(e.children).filter((f) => f.localName === "g" && !f.hasAttribute("type"));
      if (n.length) return n[n.length - 1];
      const o = document.createElementNS(Kt, "g"), u = document.createElementNS(Kt, "title");
      return u.textContent = "Layer 1", o.append(u), e.append(o), o;
    }
    function ie(e) {
      return e.getAttribute("data-locked") === "1";
    }
    function se(e) {
      const n = A.value;
      if (!n) return !1;
      for (let o = e; o && o !== n; o = o.parentElement)
        if ((o.getAttribute("type") ?? "").startsWith("svg-ext-") && o !== e) return !1;
      return lo(e);
    }
    function fe() {
      const e = A.value, n = V();
      if (!e || !n.length) {
        ce.value = null, Ct.value = [], Me.value = !1, G.value = !1, Ye.value = !1;
        return;
      }
      if (Me.value = n.every(se), G.value = n.some(ie), Ye.value = n.every(ie), n.length === 1) {
        Ct.value = [], ce.value = va(n[0], e, x.value);
        return;
      }
      const o = fa(n, e, x.value);
      ce.value = o?.overlay ?? null, Ct.value = o?.members ?? [];
    }
    function Et(e, n) {
      return n === "lamp" ? e.firstElementChild : n === "pipe" ? null : kt(e, n);
    }
    function cn(e) {
      return Qe(() => {
        const n = Dt(e), o = kt(e, n), u = Et(e, n), f = u && getComputedStyle(u), s = f?.stroke.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/), S = s ? "#" + s.slice(1).map((Q) => Number(Q).toString(16).padStart(2, "0")).join("") : void 0, y = A.value, E = y ? rn(e, y)?.box : null;
        return {
          id: e.id,
          ids: [e.id],
          count: 1,
          kind: n,
          type: e.getAttribute("type") ?? void 0,
          stroke: S,
          strokeWidth: S && f ? parseFloat(f.strokeWidth) : void 0,
          opacity: Number(e.getAttribute("opacity") ?? 1),
          fontSize: Number(e.querySelector("text")?.getAttribute("font-size") ?? e.getAttribute("font-size") ?? 16),
          editable: se(e),
          locked: ie(e),
          fill: at(o?.getAttribute("fill") ?? ""),
          text: n === "text" || n === "button" ? e.textContent?.trim() : void 0,
          x: E ? g(E.x) : void 0,
          y: E ? g(E.y) : void 0,
          width: E ? g(E.width) : void 0,
          height: E ? g(E.height) : void 0,
          angle: sl(e),
          isGroup: e.getAttribute("type") === "svg-ext-group"
        };
      });
    }
    function yt() {
      const e = V();
      if (!e.length) {
        ke.onSelection?.(null);
        return;
      }
      if (e.length === 1) {
        ke.onSelection?.(cn(e[0]));
        return;
      }
      const n = A.value, o = n ? sn(e, n) : null;
      ke.onSelection?.({
        id: "",
        ids: e.map((u) => u.id),
        count: e.length,
        kind: "multi",
        locked: e.some(ie),
        editable: e.every(se),
        x: o ? g(o.union.x) : void 0,
        y: o ? g(o.union.y) : void 0,
        width: o ? g(o.union.width) : void 0,
        height: o ? g(o.union.height) : void 0
      });
    }
    function tt() {
      const e = F.value, n = U.value, o = A.value?.getBBox();
      return o ? so(o, e, n) : { x: 0, y: 0, width: e, height: n };
    }
    function Xt(e = !1) {
      const n = A.value;
      return n ? Qe(() => {
        const o = n.cloneNode(!0);
        if (o.querySelector("[data-editor-bounds]")?.remove(), xe && o.querySelector("#" + CSS.escape(xe.element.id))?.remove(), o.id === "svgcontent" && o.removeAttribute("id"), o.removeAttribute("x"), o.removeAttribute("y"), e) {
          const { x: u, y: f, width: s, height: S } = tt();
          (u || f || s !== F.value || S !== U.value) && (o.setAttribute("viewBox", [u, f, s, S].join(" ")), o.setAttribute("data-auto-viewbox", "true"));
        }
        return o.setAttribute("width", String(F.value)), o.setAttribute("height", String(U.value)), C.serializeToString(o);
      }) : "";
    }
    function vn(e) {
      const n = A.value;
      if (!n) return;
      Yt();
      const u = v.parseFromString(e, "image/svg+xml").documentElement;
      if (u.namespaceURI !== Kt || u.localName !== "svg" || u.querySelector("parsererror"))
        throw new Error("SVG 引擎无法打开这张画面。");
      for (const s of n.getAttributeNames())
        s !== "id" && s !== "x" && s !== "y" && s !== "xmlns" && n.removeAttribute(s);
      for (const { name: s, value: S, namespaceURI: y } of u.attributes)
        s === "id" || s === "x" || s === "y" || s === "xmlns" || n.setAttributeNS(y, s, S);
      n.setAttribute("width", String(F.value)), n.setAttribute("height", String(U.value));
      const f = document.createElementNS(Kt, "rect");
      f.setAttribute("data-editor-bounds", "1"), f.setAttribute("x", "0"), f.setAttribute("y", "0"), f.setAttribute("width", String(F.value)), f.setAttribute("height", String(U.value)), f.setAttribute("fill", "none"), f.setAttribute("stroke", "none"), f.setAttribute("pointer-events", "all"), n.replaceChildren(f, ...Array.from(u.childNodes, (s) => document.importNode(s, !0))), ct();
    }
    function Ft() {
      Ie.value = je > 0, et.value = je < We.length - 1;
    }
    function fn() {
      if (Re) return;
      const e = Xt(), n = We[je];
      n && n.svg === e || (We = We.slice(0, je + 1), We.push({ svg: e, selectedIds: [...q.value] }), We.length > Ra && We.shift(), je = We.length - 1, Ft());
    }
    function Vt(e) {
      if (!(e < 0 || e >= We.length)) {
        Re = !0;
        try {
          const n = We[e];
          je = e, vn(n.svg), q.value = n.selectedIds.filter((o) => !!pt(o)), Mt && Ot(Mt.controls, Mt.items), fe();
        } finally {
          Re = !1;
        }
        Ft(), ke.onChange?.(), yt();
      }
    }
    function oe() {
      Re || (fn(), ke.onChange?.(), yt());
    }
    function Ve(e) {
      const n = [...new Set(e.map((o) => o.id).filter(Boolean))];
      if (n.length === q.value.length && n.every((o, u) => o === q.value[u])) {
        fe();
        return;
      }
      q.value = n, fe(), yt();
    }
    function ot(e) {
      xe?.element.remove(), xe = void 0, Ke = void 0, ue.value = !1, ne.value = e, En(e), ke.onTool?.(e);
    }
    function bt(e) {
      X.value = !1, ke.onAutoFit?.(!1);
      const n = Math.round(Math.max(0.025, Math.min(32, e)) * 1e3) / 1e3;
      x.value !== n && (x.value = n, fe(), ke.onZoom?.(n));
    }
    function zt() {
      X.value = !0, ke.onAutoFit?.(!0);
      const e = T.value;
      if (!e || !e.clientWidth || !e.clientHeight) return;
      $.value = e.clientWidth, te.value = e.clientHeight;
      const n = tt(), o = oo(e.clientWidth, e.clientHeight, n.width, n.height);
      m.value = ((F.value - n.width) / 2 - n.x) * o, Z.value = ((U.value - n.height) / 2 - n.y) * o, x.value !== o && (x.value = o), fe(), ke.onZoom?.(x.value);
    }
    let It;
    function Zt(e) {
      const n = e.target;
      $e.value && !n?.closest(".canvas-context-menu") && t();
    }
    ul(() => {
      window.addEventListener("pointerdown", Zt, !0), !(!T.value || typeof ResizeObserver > "u") && (It = new ResizeObserver(([e]) => {
        $.value = e.contentRect.width, te.value = e.contentRect.height, X.value && zt();
      }), It.observe(T.value));
    }), dl(() => {
      Yt(), window.removeEventListener("pointerdown", Zt, !0), It?.disconnect(), It = void 0;
    });
    function $t(e, n) {
      D.value = e, n !== void 0 && Number.isFinite(n) && (k.value = Math.max(4, Math.min(100, Math.round(n))));
    }
    function Lt(e, n, o, u) {
      const f = A.value, s = fo(e);
      if (!f || !s) return;
      const y = v.parseFromString(n, "image/svg+xml").documentElement;
      if (y.localName !== "svg" || y.querySelector("parsererror")) return;
      const [E, Q, J, N] = s.viewBox, le = Math.round(72 / Math.max(J, N, 1) * 1e4) / 1e4, Te = { id: st("wrp_") }, z = [];
      Math.abs(le - 1) > 1e-4 && z.push(`scale(${le})`), (E !== 0 || Q !== 0) && z.push(`translate(${-E} ${-Q})`), z.length && (Te.transform = z.join(" "));
      const ae = Pe("g", Te);
      if (s.sourceKey === "custom")
        for (const ze of ["style", "color", "opacity", "fill-rule", "fill-opacity", "stroke-opacity", "stroke-dasharray", "font-size", "font-family"]) {
          const Le = y.getAttribute(ze);
          Le && ae.setAttribute(ze, Le);
        }
      for (const ze of Array.from(y.children))
        ae.append(document.importNode(ze, !0));
      const pe = {
        id: st("OSY_"),
        type: "svg-ext-open-" + s.id
      };
      for (const ze of ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"]) {
        const Le = y.getAttribute(ze);
        Le && (pe[ze] = Le);
      }
      const Oe = Pe("g", pe);
      Oe.append(ae);
      const Ae = L(Oe).element, Ee = u ? Ge(o.x - J * le / 2, k.value, D.value) : Math.round(o.x), He = u ? Ge(o.y - N * le / 2, k.value, D.value) : Math.round(o.y);
      Ae.setAttribute("transform", `translate(${Math.round(Ee)} ${Math.round(He)})`), ct().append(Ae), it(Ae);
    }
    function pn(e, n, o) {
      const u = uo(e);
      if (u) {
        Lt(e, u, n, o);
        return;
      }
      ot("select"), co(e).then((f) => Lt(e, f, n, o)).catch(() => {
      });
    }
    function mn(e, n, o) {
      const { type: u, parts: f, attr: s } = vo(e === "route" ? "pipe" : e), S = Pe("g", {
        ...s,
        type: u,
        transform: `translate(${Math.round(n)} ${Math.round(o)})`
      });
      for (const y of f) {
        const E = Pe(y.element, { id: st("part_"), ...y.attr });
        y.text && (E.textContent = y.text), S.append(E);
      }
      return S;
    }
    function Nt(e, n, o) {
      const u = st(e ? "VAL_" : "svg_"), f = Pe("text", {
        id: e ? st("VAL_") : u,
        x: Math.round(n),
        y: Math.round(o),
        fill: "#172a46",
        "font-size": 22,
        "font-family": "sans-serif"
      });
      f.textContent = e ? "##.##" : "文本";
      const s = e ? Pe("g", { id: u, type: ro }) : f;
      return e && s.append(f), s;
    }
    function yn(e, n, o) {
      const u = A.value;
      if (!u || e === "select") return;
      const f = nl(u, n, o);
      if (!f) return;
      const s = Jt(f), S = ct();
      if (O.value?.focus({ preventScroll: !0 }), e === "rect" || e === "circle" || e === "ellipse" || e === "line") {
        const N = {
          id: st("svg_"),
          fill: "#dce8ff",
          stroke: "#2459ca",
          "stroke-width": 2
        };
        e === "rect" ? (N.x = Math.round(Ge(s.x - 60, k.value, D.value)), N.y = Math.round(Ge(s.y - 35, k.value, D.value)), N.width = 120, N.height = 70) : e === "circle" ? (N.cx = Math.round(s.x), N.cy = Math.round(s.y), N.r = 32) : e === "ellipse" ? (N.cx = Math.round(s.x), N.cy = Math.round(s.y), N.rx = 48, N.ry = 28) : (N.x1 = Math.round(Ge(s.x - 50, k.value, D.value)), N.y1 = Math.round(s.y), N.x2 = Math.round(Number(N.x1) + 100), N.y2 = Math.round(s.y));
        const j = Pe(e, N);
        S.append(j), it(j);
        return;
      }
      if (e === "text" || e === "value") {
        const N = Nt(e === "value", s.x, s.y);
        S.append(N), it(N);
        return;
      }
      if (e.startsWith("open:")) {
        pn(e.slice(5), s, !0);
        return;
      }
      const y = mn(e, s.x, s.y);
      S.append(y), e === "route" && y.querySelectorAll("path").forEach((N) => N.setAttribute("d", "M0 0 H100 V60"));
      const E = y.getBBox(), Q = Ge(s.x - E.x - E.width / 2, k.value, D.value), J = Ge(s.y - E.y - E.height / 2, k.value, D.value);
      y.setAttribute("transform", `translate(${Math.round(Q)} ${Math.round(J)})`), it(y);
    }
    const ke = {
      load(e, n, o) {
        Re = !0;
        try {
          xe?.element.remove(), xe = void 0, we = void 0, Ce = void 0, Xe.value = null, Ne = void 0, dt.value = [], ye = void 0, be = void 0, Ke = void 0, ue.value = !1, F.value = n, U.value = o, vn(e), q.value = [], ce.value = null, Ct.value = [], Me.value = !1, ot("select");
          const u = Xt();
          return We = [{ svg: u, selectedIds: [] }], je = 0, Ft(), t(), zt(), wn(() => {
            X.value && zt();
          }), yt(), u;
        } finally {
          Re = !1;
        }
      },
      snapshot: () => Xt(!0),
      tool: ot,
      select(e) {
        const n = pt(e);
        n && Ve([n]);
      },
      setText(e) {
        const n = mt();
        !n || !se(n) || ie(n) || Qe(() => {
          const o = Dt(n) === "button" ? n.querySelector("text") : n;
          o?.localName === "text" && !o.children.length && (o.textContent = e, fe(), oe());
        });
      },
      setFill(e) {
        const n = mt();
        !n || !se(n) || ie(n) || !at(e) || Qe(() => {
          const o = kt(n, Dt(n));
          o && (o.setAttribute("fill", e), oe());
        });
      },
      setPipe(e) {
        const n = mt();
        n && se(n) && !ie(n) && Dt(n) === "pipe" && Qe(() => {
          po(n, e), fe(), oe();
        });
      },
      style(e, n) {
        const o = mt();
        !o || !se(o) || ie(o) || (e === "stroke" ? !at(n) : !["stroke-width", "opacity", "font-size"].includes(e) || !Number.isFinite(+n) || +n < 0 || +n > (e === "opacity" ? 1 : 500)) || Qe(() => {
          const u = e === "opacity" ? o : e === "font-size" ? o.querySelector("text") ?? o : Et(o, Dt(o));
          u && (u instanceof SVGElement && u.style.getPropertyValue(e) ? u.style.setProperty(e, n) : u.setAttribute(e, n), fe(), oe());
        });
      },
      setGeometry(e) {
        const n = A.value, o = mt();
        if (!n || !o || !se(o) || ie(o)) return;
        let u = !1;
        Qe(() => {
          const f = o;
          if (e.x !== void 0 || e.y !== void 0) {
            const s = rn(f, n)?.box;
            if (s) {
              const S = e.x !== void 0 && Number.isFinite(e.x) ? e.x - s.x : 0, y = e.y !== void 0 && Number.isFinite(e.y) ? e.y - s.y : 0;
              (Math.abs(S) > 1e-4 || Math.abs(y) > 1e-4) && (Pt(o, n, S, y), u = !0);
            }
          }
          for (const s of ["width", "height"]) {
            const S = e[s];
            if (S === void 0 || !Number.isFinite(S)) continue;
            const y = rn(f, n);
            if (!y) continue;
            const E = Math.max(4, S) - y.box[s];
            if (Math.abs(E) <= 1e-4) continue;
            const Q = s === "width";
            al(
              o,
              n,
              Q ? "e" : "s",
              y.box,
              vt(o),
              kn(o),
              Q ? E : 0,
              Q ? 0 : E,
              !1,
              1,
              o.localName === "circle",
              il(o),
              y.angle
            ), u = !0;
          }
          if (e.angle !== void 0 && Number.isFinite(e.angle)) {
            const s = rn(f, n)?.box;
            if (s) {
              const S = e.angle - sl(o);
              Math.abs(S) > 1e-4 && (rl(
                o,
                n,
                s.x + s.width / 2,
                s.y + s.height / 2,
                S,
                vt(o)
              ), u = !0);
            }
          }
        }), u && (fe(), oe());
      },
      align(e) {
        const n = A.value, o = V();
        if (!n || o.length < 2 || !o.every(se) || o.some(ie)) return;
        let u = !1;
        Qe(() => {
          const f = o.map((N) => ({ el: N, box: Ht(N, n) })).filter((N) => N.box !== null);
          if (f.length < 2) return;
          const s = Math.min(...f.map((N) => N.box.x)), S = Math.min(...f.map((N) => N.box.y)), y = Math.max(...f.map((N) => N.box.x + N.box.width)), E = Math.max(...f.map((N) => N.box.y + N.box.height)), Q = (s + y) / 2, J = (S + E) / 2;
          for (const { el: N, box: j } of f) {
            let le = 0, Te = 0;
            e === "left" ? le = s - j.x : e === "center-x" ? le = Q - (j.x + j.width / 2) : e === "right" ? le = y - (j.x + j.width) : e === "top" ? Te = S - j.y : e === "center-y" ? Te = J - (j.y + j.height / 2) : e === "bottom" && (Te = E - (j.y + j.height)), (Math.abs(le) > 1e-3 || Math.abs(Te) > 1e-3) && (Pt(N, n, le, Te), u = !0);
          }
        }), u && (fe(), oe());
      },
      distribute(e) {
        const n = A.value, o = V();
        if (!n || o.length < 3 || !o.every(se) || o.some(ie)) return;
        let u = !1;
        Qe(() => {
          const f = o.map((s) => ({ el: s, box: Ht(s, n) })).filter((s) => s.box !== null);
          if (!(f.length < 3))
            if (e === "horizontal") {
              const s = [...f].sort((j, le) => j.box.x - le.box.x || j.box.width - le.box.width), S = s[0].box, y = s[s.length - 1].box, E = y.x + y.width - S.x, Q = s.reduce((j, le) => j + le.box.width, 0), J = (E - Q) / (s.length - 1);
              let N = S.x + S.width + J;
              for (let j = 1; j < s.length - 1; j++) {
                const le = s[j], Te = N - le.box.x;
                Math.abs(Te) > 1e-3 && (Pt(le.el, n, Te, 0), u = !0), N += le.box.width + J;
              }
            } else {
              const s = [...f].sort((j, le) => j.box.y - le.box.y || j.box.height - le.box.height), S = s[0].box, y = s[s.length - 1].box, E = y.y + y.height - S.y, Q = s.reduce((j, le) => j + le.box.height, 0), J = (E - Q) / (s.length - 1);
              let N = S.y + S.height + J;
              for (let j = 1; j < s.length - 1; j++) {
                const le = s[j], Te = N - le.box.y;
                Math.abs(Te) > 1e-3 && (Pt(le.el, n, 0, Te), u = !0), N += le.box.height + J;
              }
            }
        }), u && (fe(), oe());
      },
      groupSelected() {
        const e = V();
        if (e.length < 2 || !e.every(se) || e.some(ie)) return;
        const n = [...e].sort(
          (f, s) => f.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
        ), o = Pe("g", { id: st("GRP_"), type: "svg-ext-group" }), u = n[n.length - 1];
        u.parentElement ? u.after(o) : ct().append(o);
        for (const f of n) o.append(f);
        q.value = [o.id], fe(), oe();
      },
      ungroupSelected() {
        const e = V().filter(
          (o) => o.getAttribute("type") === "svg-ext-group" && se(o) && !ie(o)
        );
        if (!e.length) return;
        const n = [];
        for (const o of e) {
          const u = o.parentElement ?? ct(), f = vt(o), s = Math.abs(f.a - 1) < 1e-5 && Math.abs(f.b) < 1e-5 && Math.abs(f.c) < 1e-5 && Math.abs(f.d - 1) < 1e-5 && Math.abs(f.e) < 1e-5 && Math.abs(f.f) < 1e-5, S = Array.from(o.children).filter(
            (y) => y instanceof SVGElement && y.localName !== "title"
          );
          for (const y of S)
            s || Tt(y, f.multiply(vt(y))), u.insertBefore(y, o), n.push(y);
          o.remove();
        }
        n.length && (q.value = n.map((o) => o.id), fe(), oe());
      },
      elements() {
        const e = A.value;
        return e ? Qe(() => [...e.querySelectorAll("[id]")].filter(se).map((n) => ({
          id: n.id,
          kind: Dt(n),
          type: n.getAttribute("type") ?? void 0,
          text: n.querySelector("text")?.textContent ?? (n.localName === "text" ? n.textContent ?? "" : ""),
          locked: ie(n)
        }))) : [];
      },
      reorderLayer(e, n) {
        const o = pt(e);
        !o || !se(o) || ie(o) || (Ve([o]), i(n));
      },
      moveLayer(e, n, o) {
        if (!e || !n || e === n) return;
        const u = pt(e), f = pt(n);
        if (!u || !f || !se(u) || !se(f) || ie(u) || u.contains(f) || !f.parentElement) return;
        const s = u.parentElement, S = u.nextElementSibling;
        o === "above" ? f.after(u) : f.before(u), (u.parentElement !== s || u.nextElementSibling !== S) && (Ve([u]), fe(), oe());
      },
      move(e, n) {
        const o = A.value, u = V();
        if (!(!o || !u.length || !u.every(se) || u.some(ie))) {
          for (const f of u) Pt(f, o, e, n);
          fe(), oe();
        }
      },
      remove() {
        const e = V();
        if (!(!e.length || !e.every(se) || e.some(ie))) {
          for (const n of e)
            Fe.get(n.id)?.dispose(), Fe.delete(n.id), n.remove();
          q.value = [], fe(), oe();
        }
      },
      undo() {
        je > 0 && Vt(je - 1);
      },
      redo() {
        je < We.length - 1 && Vt(je + 1);
      },
      setZoom: bt,
      fitToViewport: zt,
      setGridSnap: $t,
      insertAt: yn,
      syncPreviews: Ot
    };
    c(ke);
    function nt(e) {
      return A.value ? nl(A.value, e.clientX, e.clientY) : null;
    }
    function Jt(e) {
      return new DOMPoint(
        Ge(e.x, k.value, D.value),
        Ge(e.y, k.value, D.value)
      );
    }
    function Pe(e, n) {
      const o = document.createElementNS(Kt, e);
      for (const [u, f] of Object.entries(n))
        o.setAttribute(u, String(f));
      return o;
    }
    function it(e) {
      ot("select"), q.value = [e.id], fe(), oe();
    }
    function Gt(e) {
      if (!xe) return;
      const n = xe.points[0], u = (e ? [...xe.points, e] : xe.points).map((f, s) => (s ? "L" : "M") + Math.round(f.x - n.x) + " " + Math.round(f.y - n.y)).join(" ");
      xe.element.querySelectorAll("path").forEach((f) => f.setAttribute("d", u));
    }
    function bn() {
      if (!xe || xe.points.length < 2) return;
      Gt();
      const e = xe.element;
      xe = void 0, it(e);
    }
    function gn(e) {
      const n = A.value;
      if (!n || !(e instanceof SVGElement)) return null;
      let o = e, u = null;
      for (; o && o !== n && !Wt(o); )
        o instanceof SVGElement && !o.hasAttribute("data-editor-bounds") && (o.hasAttribute("id") || o.hasAttribute("type")) && ((o.getAttribute("type") ?? "").startsWith("svg-ext-") || !u && ["rect", "circle", "ellipse", "line", "text", "path", "polygon", "polyline", "g"].includes(o.localName)) && (u = o), o = o.parentElement;
      return u ? (u.id || (u.id = st("svg_")), u) : null;
    }
    function xt(e) {
      try {
        O.value?.hasPointerCapture(e) && O.value.releasePointerCapture(e);
      } catch {
      }
    }
    function h(e) {
      xe && (e.preventDefault(), e.stopImmediatePropagation(), bn());
    }
    function t() {
      $e.value = null;
    }
    function i(e) {
      const n = V();
      if (!n.length || !n.every(se) || n.some(ie)) return;
      const o = /* @__PURE__ */ new Map();
      for (const f of n) {
        const s = f.parentElement;
        if (!s) continue;
        const S = o.get(s) ?? [];
        S.push(f), o.set(s, S);
      }
      let u = !1;
      for (const [f, s] of o) {
        const S = (J) => J.localName !== "title" && !J.hasAttribute("data-editor-bounds"), y = Array.from(f.children).filter(S), E = new Set(s), Q = y.filter((J) => E.has(J));
        if (Q.length) {
          if (e === "front") {
            const J = Q;
            if (y.slice(-J.length).every((j, le) => j === J[le])) continue;
            for (const j of Q) f.append(j);
            u = !0;
          } else if (e === "back") {
            const J = y.slice(0, Q.length).every((j, le) => j === Q[le]), N = y.find((j) => !E.has(j));
            if (!N || J) continue;
            for (const j of Q)
              f.insertBefore(j, N);
            u = !0;
          } else if (e === "forward")
            for (let J = Q.length - 1; J >= 0; J--) {
              const N = Q[J], j = N.nextElementSibling;
              j && !E.has(j) && (j.after(N), u = !0);
            }
          else if (e === "backward")
            for (const J of Q) {
              const N = J.previousElementSibling;
              N && S(N) && !E.has(N) && (f.insertBefore(J, N), u = !0);
            }
        }
      }
      u && (fe(), oe());
    }
    function P() {
      const e = V();
      if (!e.length || !e.every(se)) return;
      const n = e.every(ie);
      for (const o of e)
        n ? o.removeAttribute("data-locked") : o.setAttribute("data-locked", "1");
      fe(), oe();
    }
    function L(e) {
      const n = e.cloneNode(!0);
      n.removeAttribute("data-locked");
      const o = /* @__PURE__ */ new Map(), u = [], f = [n, ...Array.from(n.querySelectorAll("[id]"))];
      for (const s of f) {
        const S = s.getAttribute("id");
        if (!S) continue;
        const y = S.lastIndexOf("_"), E = y >= 0 ? S.slice(0, y + 1) : "svg_", Q = st(E);
        o.set(S, Q), s.setAttribute("id", Q), u.push({ fromId: S, toId: Q });
      }
      if (o.size) {
        const s = [...o.entries()].sort((y, E) => E[0].length - y[0].length), S = [n, ...Array.from(n.querySelectorAll("*"))];
        for (const y of S)
          for (const { name: E, value: Q, namespaceURI: J } of Array.from(y.attributes)) {
            let N = Q;
            for (const [j, le] of s)
              N.includes(`#${j}`) && (N = N.split(`#${j}`).join(`#${le}`));
            N !== Q && y.setAttributeNS(J, E, N);
          }
      }
      return { element: n, pairs: u };
    }
    function he() {
      const e = V();
      !e.length || !e.every(se) || (Qe(() => {
        rt.value = e.map((n) => {
          const o = n.cloneNode(!0);
          return o.removeAttribute("data-locked"), { id: n.id, svg: C.serializeToString(o) };
        });
      }), ut.value = 0);
    }
    function Ze() {
      const e = V();
      !e.length || !e.every(se) || e.some(ie) || (he(), ke.remove());
    }
    function wt(e) {
      const n = A.value;
      if (!n || !rt.value.length) return;
      const o = ct(), u = [], f = [];
      for (const s of rt.value) {
        const y = v.parseFromString(`<svg xmlns="${Kt}">${s.svg}</svg>`, "image/svg+xml").documentElement.firstElementChild;
        if (!y) continue;
        const E = document.importNode(y, !0), Q = L(E);
        o.append(Q.element), u.push(Q.element), f.push(...Q.pairs);
      }
      if (u.length) {
        if (e) {
          const s = sn(u, n);
          if (s) {
            const S = Ge(e.x, k.value, D.value) - s.union.x, y = Ge(e.y, k.value, D.value) - s.union.y;
            for (const E of u) Pt(E, n, S, y);
          }
        } else {
          ut.value += 1;
          const s = 20 * ut.value;
          for (const S of u) Pt(S, n, s, s);
        }
        ke.onClone?.(f), ot("select"), q.value = u.map((s) => s.id), fe(), oe();
      }
    }
    function An(e) {
      if (t(), xe) return;
      O.value?.focus({ preventScroll: !0 });
      const n = nt(e), o = gn(e.target);
      let u = null;
      o ? q.value.includes(o.id) || (ot("select"), Ve([o])) : n && ce.value && q.value.length && ll(ce.value, n) || (Ve([]), u = n);
      const f = 210, s = 444, S = Math.max(8, Math.min(window.innerWidth - f - 8, e.clientX)), y = Math.max(8, Math.min(window.innerHeight - s - 8, e.clientY));
      $e.value = { x: S, y, blankPoint: u };
    }
    function In() {
      const e = $e.value?.blankPoint ?? null;
      t(), wt(e);
    }
    function lt(e) {
      t(), e();
    }
    const $n = re(() => q.value.length > 0 && Me.value), Rt = re(() => $n.value && !G.value), hl = re(() => {
      const e = V();
      return e.length >= 2 && e.every(se) && !e.some(ie);
    }), xl = re(() => V().some((n) => n.getAttribute("type") === "svg-ext-group" && se(n) && !ie(n)));
    function wl(e) {
      if (t(), ne.value === "pan" || e.button !== 0 || we || Ce || Ne || ye || be) return;
      const n = nt(e);
      if (!n) return;
      if (ne.value === "select") {
        O.value?.focus({ preventScroll: !0 });
        let s = gn(e.target);
        if (!s && ce.value && q.value.length) {
          const J = ce.value;
          ll(J, n) && (s = V()[0] ?? null);
        }
        if (!s) {
          e.preventDefault(), Ce = { pointerId: e.pointerId, start: n, additive: e.shiftKey }, Xe.value = { x: n.x, y: n.y, width: 0, height: 0 }, O.value?.setPointerCapture(e.pointerId);
          return;
        }
        if (e.shiftKey) {
          const J = q.value.includes(s.id), N = V();
          Ve(J ? N.filter((j) => j.id !== s.id) : [...N, s]);
          return;
        }
        q.value.includes(s.id) ? ce.value || fe() : Ve([s]);
        const S = V();
        if (!S.length || !S.every(se) || S.some(ie) || !A.value) return;
        const y = sn(S, A.value);
        if (!y) return;
        e.preventDefault();
        const E = A.value, Q = [];
        if (p.smartGuides)
          for (const J of E.querySelectorAll("[id]")) {
            if (!se(J) || S.some((j) => j.contains(J) || J.contains(j)) || !J.getClientRects().length || getComputedStyle(J).visibility !== "visible") continue;
            const N = Ht(J, E);
            N && Q.push(N);
          }
        Ne = {
          peers: Q,
          pointerId: e.pointerId,
          start: n,
          startBox: y.union,
          items: S.map((J) => ({
            element: J,
            startMatrix: vt(J),
            startAttrs: kn(J)
          })),
          moved: !1
        }, O.value?.setPointerCapture(e.pointerId);
        return;
      }
      e.preventDefault(), O.value?.focus({ preventScroll: !0 });
      const o = Jt(n);
      if (xe) {
        const s = xe.points[xe.points.length - 1];
        Math.hypot(s.x - o.x, s.y - o.y) > 1 && xe.points.push(o), Gt();
        return;
      }
      const u = ct();
      if (ne.value === "rect" || ne.value === "circle" || ne.value === "ellipse" || ne.value === "line") {
        Ve([]);
        const s = Pe(ne.value, {
          id: st("svg_"),
          fill: "#dce8ff",
          stroke: "#2459ca",
          "stroke-width": 2
        });
        u.append(s), we = { pointerId: e.pointerId, start: o, shape: s }, O.value?.setPointerCapture(e.pointerId);
        return;
      }
      if (ne.value.startsWith("open:")) {
        pn(ne.value.slice(5), o, !1);
        return;
      }
      if (ne.value !== "value" && ne.value !== "text") {
        const s = mn(ne.value, o.x, o.y);
        if (u.append(s), ne.value === "route") {
          Ve([]), xe = { element: s, points: [o] }, Gt();
          return;
        }
        it(s);
        return;
      }
      const f = Nt(ne.value === "value", o.x, o.y);
      u.append(f), it(f);
    }
    function Rn(e) {
      if (!we) return;
      const n = nt(e);
      if (!n) return;
      const { start: o, shape: u } = we, { x: f, y: s } = n, S = Ge(f, k.value, D.value), y = Ge(s, k.value, D.value), E = u.localName === "rect" ? { x: Math.min(o.x, S), y: Math.min(o.y, y), width: Math.abs(S - o.x), height: Math.abs(y - o.y) } : u.localName === "line" ? { x1: o.x, y1: o.y, x2: S, y2: y } : u.localName === "ellipse" ? { cx: o.x, cy: o.y, rx: Math.abs(S - o.x), ry: Math.abs(y - o.y) } : { cx: o.x, cy: o.y, r: Math.hypot(S - o.x, y - o.y) };
      for (const [Q, J] of Object.entries(E))
        u.setAttribute(Q, String(Math.round(J)));
    }
    function kl(e) {
      if (xe) {
        const n = nt(e);
        n && Gt(Jt(n));
        return;
      }
      if (we && we.pointerId === e.pointerId) {
        Rn(e);
        return;
      }
      if (Ce && Ce.pointerId === e.pointerId) {
        const n = nt(e);
        if (!n) return;
        Xe.value = {
          x: Math.min(Ce.start.x, n.x),
          y: Math.min(Ce.start.y, n.y),
          width: Math.abs(n.x - Ce.start.x),
          height: Math.abs(n.y - Ce.start.y)
        };
        return;
      }
      if (Ne && Ne.pointerId === e.pointerId && A.value) {
        const n = nt(e);
        if (!n) return;
        let o = n.x - Ne.start.x, u = n.y - Ne.start.y;
        if (!Ne.moved && Math.hypot(o, u) < 0.5) return;
        Ne.moved = !0;
        const f = Ne.startBox, s = io(
          { ...f, x: f.x + o, y: f.y + u },
          Ne.peers,
          F.value,
          U.value,
          x.value,
          D.value,
          p.smartGuides && !e.altKey
        );
        o = s.x - f.x, u = s.y - f.y, dt.value = s.guides;
        for (const S of Ne.items)
          Sn(S.element, A.value, o, u, S.startMatrix, S.startAttrs);
        fe();
        return;
      }
      if (ye && ye.pointerId === e.pointerId && A.value) {
        const n = nt(e);
        if (!n) return;
        const o = n.x - ye.start.x, u = n.y - ye.start.y;
        if (!ye.moved && Math.hypot(o, u) < 0.5) return;
        if (ye.moved = !0, ye.items.length === 1) {
          const f = ye.items[0], s = new DOMMatrix().rotate(-ye.angle).transformPoint(new DOMPoint(o, u));
          al(
            f.element,
            A.value,
            ye.handle,
            f.startBox,
            f.startMatrix,
            f.startAttrs,
            s.x,
            s.y,
            D.value,
            k.value,
            e.shiftKey,
            f.startPathPoints,
            ye.angle
          );
        } else
          pa(
            ye.items,
            A.value,
            ye.handle,
            ye.groupBox,
            o,
            u,
            D.value,
            k.value,
            e.shiftKey
          );
        fe();
        return;
      }
      if (be && be.pointerId === e.pointerId && A.value) {
        const n = nt(e);
        if (!n) return;
        let u = Math.atan2(n.y - be.cy, n.x - be.cx) * 180 / Math.PI - be.startAngle;
        if (e.shiftKey && (u = Math.round(u / 15) * 15), !be.moved && Math.abs(u) < 0.2) return;
        be.moved = !0;
        for (const f of be.items)
          rl(f.element, A.value, be.cx, be.cy, u, f.startMatrix);
        fe();
      }
    }
    function Sl(e) {
      if (Ce && Ce.pointerId === e.pointerId) {
        xt(e.pointerId);
        const n = Xe.value, o = Ce.additive;
        Ce = void 0, Xe.value = null;
        const u = A.value;
        if (n && u && (n.width > 3 || n.height > 3)) {
          const f = [...u.querySelectorAll("[id]")].filter((s) => {
            if (!se(s)) return !1;
            const S = Ht(s, u);
            return S ? ca(n, S) : !1;
          });
          Ve(o ? [...V(), ...f] : f);
        } else o || Ve([]);
        return;
      }
      if (we && we.pointerId === e.pointerId) {
        xt(e.pointerId), Rn(e);
        const { shape: n } = we;
        we = void 0;
        const o = n.getBBox();
        n.localName === "line" ? !o.width && !o.height && n.setAttribute("x2", String(o.x + 100)) : n.localName === "ellipse" && (!o.width || !o.height) ? (n.setAttribute("rx", "48"), n.setAttribute("ry", "28")) : (o.width < 1 || o.height < 1) && (n.localName === "rect" ? (n.setAttribute("width", "120"), n.setAttribute("height", "70")) : n.setAttribute("r", "32")), it(n);
        return;
      }
      if (Ne && Ne.pointerId === e.pointerId) {
        xt(e.pointerId);
        const n = Ne.moved;
        Ne = void 0, dt.value = [], n && oe();
        return;
      }
      if (ye && ye.pointerId === e.pointerId) {
        xt(e.pointerId);
        const n = ye.moved;
        ye = void 0, n && oe();
        return;
      }
      if (be && be.pointerId === e.pointerId) {
        xt(e.pointerId);
        const n = be.moved;
        be = void 0, n && oe();
      }
    }
    function Cl(e) {
      if (xt(e.pointerId), Ce && Ce.pointerId === e.pointerId && (Ce = void 0, Xe.value = null), we && we.pointerId === e.pointerId && (we.shape.remove(), we = void 0), Ne && Ne.pointerId === e.pointerId && A.value) {
        for (const n of Ne.items)
          Sn(n.element, A.value, 0, 0, n.startMatrix, n.startAttrs);
        Ne = void 0, dt.value = [], fe();
      }
      if (ye && ye.pointerId === e.pointerId && A.value) {
        for (const n of ye.items)
          Sn(n.element, A.value, 0, 0, n.startMatrix, n.startAttrs);
        ye = void 0, fe();
      }
      be && be.pointerId === e.pointerId && (be = void 0, fe());
    }
    function Ml(e, n) {
      const o = V(), u = A.value;
      if (e.button !== 0 || !o.length || !u || !o.every(se) || o.some(ie)) return;
      const f = nt(e), s = sn(o, u);
      if (!f || !s) return;
      const S = [];
      for (const y of o) {
        const E = Ht(y, u);
        E && S.push({
          element: y,
          startBox: o.length === 1 && ce.value ? ce.value.box : E,
          startMatrix: vt(y),
          startAttrs: kn(y),
          startPathPoints: il(y)
        });
      }
      S.length && (e.preventDefault(), O.value?.focus({ preventScroll: !0 }), ye = {
        pointerId: e.pointerId,
        handle: n,
        start: f,
        angle: ce.value?.angle ?? 0,
        groupBox: s.union,
        items: S,
        moved: !1
      }, O.value?.setPointerCapture(e.pointerId));
    }
    function Al(e) {
      const n = V(), o = ce.value;
      if (e.button !== 0 || !n.length || !o || !n.every(se) || n.some(ie)) return;
      const u = nt(e);
      u && (e.preventDefault(), O.value?.focus({ preventScroll: !0 }), be = {
        pointerId: e.pointerId,
        cx: o.cx,
        cy: o.cy,
        startAngle: Math.atan2(u.y - o.cy, u.x - o.cx) * 180 / Math.PI,
        items: n.map((f) => ({ element: f, startMatrix: vt(f) })),
        moved: !1
      }, O.value?.setPointerCapture(e.pointerId));
    }
    function Il(e) {
      const n = e.button === 1, o = ne.value === "pan" && e.button === 0;
      if (!n && !o) return;
      const u = T.value;
      u && (t(), e.preventDefault(), O.value?.focus({ preventScroll: !0 }), X.value = !1, ke.onAutoFit?.(!1), Ke = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: m.value,
        startPanY: Z.value
      }, ue.value = !0, u.setPointerCapture(e.pointerId));
    }
    function $l(e) {
      !Ke || Ke.pointerId !== e.pointerId || !T.value || (m.value = Ke.startPanX + (e.clientX - Ke.startX), Z.value = Ke.startPanY + (e.clientY - Ke.startY));
    }
    function jn(e) {
      !Ke || Ke.pointerId !== e.pointerId || (T.value?.hasPointerCapture(e.pointerId) && T.value.releasePointerCapture(e.pointerId), Ke = void 0, ue.value = !1);
    }
    function Nl(e) {
      const n = e.dataTransfer?.types;
      !n || n.includes("application/x-fuxa-layer") || !n.includes("application/x-fuxa-tool") && !n.includes("text/plain") || (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"), de.value = !0);
    }
    function Dl(e) {
      e.currentTarget instanceof Node && e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget) || (de.value = !1);
    }
    function Pl(e) {
      if (e.dataTransfer?.types?.includes("application/x-fuxa-layer")) return;
      e.preventDefault(), de.value = !1;
      const o = e.dataTransfer?.getData("application/x-fuxa-tool") || e.dataTransfer?.getData("text/plain");
      !o || o === "select" || yn(o, e.clientX, e.clientY);
    }
    function Tl(e) {
      if (t(), e.deltaY === 0) return;
      e.preventDefault();
      const n = Math.exp(-e.deltaY * 18e-4), o = Math.round(Math.max(0.025, Math.min(32, x.value * n)) * 1e3) / 1e3, u = O.value?.getBoundingClientRect();
      if (!u || o === x.value) return;
      const f = o / x.value;
      m.value = Jn(m.value, e.clientX - u.left - u.width / 2, f), Z.value = Jn(Z.value, e.clientY - u.top - u.height / 2, f), bt(o);
    }
    function Ol(e) {
      const n = e.key.toLowerCase();
      if (xe && n === "enter") {
        e.preventDefault(), bn();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && n === "a") {
        e.preventDefault();
        const o = A.value;
        o && (ot("select"), Ve([...o.querySelectorAll("[id]")].filter(se)));
        return;
      }
      if ((e.metaKey || e.ctrlKey) && (n === "z" || n === "y")) {
        e.preventDefault(), n === "y" || e.shiftKey ? ke.redo() : ke.undo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && n === "g") {
        e.preventDefault(), e.shiftKey ? ke.ungroupSelected() : ke.groupSelected();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && n === "c") {
        e.preventDefault(), he();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && n === "x") {
        e.preventDefault(), Ze();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && n === "v") {
        e.preventDefault(), wt();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && (n === "=" || n === "+" || n === "-" || n === "0")) {
        e.preventDefault(), bt(n === "0" ? 1 : n === "-" ? x.value - 0.25 : x.value + 0.25);
        return;
      }
      if (n === "delete" || n === "backspace")
        e.preventDefault(), ke.remove();
      else if (n === "escape") {
        if ($e.value) {
          t();
          return;
        }
        ot("select"), Ve([]);
      } else if (n in M) {
        e.preventDefault();
        const o = D.value ? k.value : e.shiftKey ? 10 : 1, [u, f] = M[n];
        ke.move(u * o, f * o);
      }
    }
    return (e, n) => (r(), d("div", {
      ref_key: "viewport",
      ref: T,
      tabindex: "-1",
      class: St(["editor-viewport", { "is-pan-mode": ne.value === "pan", "is-panning": ue.value }]),
      onWheel: Tl,
      onKeydown: Ol,
      onMousedown: n[15] || (n[15] = (o) => o.button === 1 && o.preventDefault()),
      onPointerdown: Il,
      onPointermove: $l,
      onPointerup: jn,
      onPointercancel: jn
    }, [
      l("div", ma, [
        l("div", {
          ref_key: "host",
          ref: O,
          id: "svgcanvas",
          tabindex: "-1",
          "data-tool": ne.value,
          "data-drag-over": de.value || void 0,
          onDragover: Nl,
          onDragleave: Dl,
          onDrop: Pl,
          onPointerdown: wl,
          onPointermove: kl,
          onPointerup: Sl,
          onPointercancel: Cl,
          onDblclick: h,
          onContextmenu: ft(An, ["prevent"])
        }, [
          a.showGrid ? (r(), d("div", {
            key: 0,
            class: "aw-editor-grid",
            style: on(H.value)
          }, null, 4)) : R("", !0),
          (r(!0), d(Y, null, ve(dt.value, (o) => (r(), d("div", {
            key: o.axis,
            class: St(["aw-alignment-guide", o.axis]),
            style: on(o.axis === "x" ? { left: `${me.value + o.position * x.value}px` } : { top: `${ge.value + o.position * x.value}px` })
          }, null, 6))), 128)),
          (r(), d("svg", ba, [
            l("g", {
              transform: `translate(${me.value} ${ge.value}) scale(${x.value})`
            }, [
              (r(), d("svg", {
                ref_key: "svgContent",
                ref: A,
                id: "svgcontent",
                xmlns: "http://www.w3.org/2000/svg",
                x: "0",
                y: "0",
                width: F.value,
                height: U.value
              }, null, 8, ha)),
              ce.value ? (r(), d("g", {
                key: 0,
                id: "selectorParentGroup",
                transform: `rotate(${ce.value.angle} ${ce.value.cx} ${ce.value.cy})`
              }, [
                (r(!0), d(Y, null, ve(Ct.value, (o, u) => (r(), d("rect", {
                  key: u,
                  class: "multi-member-box",
                  x: o.x,
                  y: o.y,
                  width: o.width,
                  height: o.height,
                  fill: "none",
                  stroke: "#0f6cbd",
                  "stroke-opacity": "0.45",
                  "stroke-width": 1 / x.value,
                  "pointer-events": "none"
                }, null, 8, wa))), 128)),
                l("rect", {
                  id: "selectedBox0",
                  x: ce.value.x,
                  y: ce.value.y,
                  width: ce.value.width,
                  height: ce.value.height,
                  fill: "none",
                  stroke: G.value ? "#f59e0b" : "#0f6cbd",
                  "stroke-width": 1.25 / x.value,
                  "stroke-dasharray": `${4 / x.value} ${3 / x.value}`,
                  "pointer-events": "none"
                }, null, 8, ka),
                Me.value && !G.value ? (r(), d(Y, { key: 0 }, [
                  l("line", {
                    x1: ce.value.rotateLine[0],
                    y1: ce.value.rotateLine[1],
                    x2: ce.value.rotateLine[2],
                    y2: ce.value.rotateLine[3],
                    stroke: "#0f6cbd",
                    "stroke-width": 1 / x.value,
                    "pointer-events": "none"
                  }, null, 8, Sa),
                  l("circle", {
                    id: "selectorGrip_rotate",
                    cx: ce.value.rotateHandle[0],
                    cy: ce.value.rotateHandle[1],
                    r: 4.5 / x.value,
                    fill: "#ffffff",
                    stroke: "#0f6cbd",
                    "stroke-width": 1.5 / x.value,
                    style: { cursor: "grab" },
                    onPointerdown: n[0] || (n[0] = ft((o) => Al(o), ["stop"]))
                  }, null, 40, Ca),
                  (r(), d(Y, null, ve(w, (o, u) => l("rect", {
                    key: o,
                    id: `selectorGrip_resize_${o}`,
                    x: ce.value.grips[o][0] - 3.5 / x.value,
                    y: ce.value.grips[o][1] - 3.5 / x.value,
                    width: 7 / x.value,
                    height: 7 / x.value,
                    fill: "#ffffff",
                    stroke: "#0f6cbd",
                    "stroke-width": 1.25 / x.value,
                    style: on({ cursor: I[w[(u + Math.round(ce.value.angle / 45) + 8) % 8]] }),
                    onPointerdown: ft((f) => Ml(f, o), ["stop"])
                  }, null, 44, Ma)), 64))
                ], 64)) : R("", !0)
              ], 8, xa)) : R("", !0),
              Xe.value ? (r(), d("rect", {
                key: 1,
                id: "marqueeBox",
                x: Xe.value.x,
                y: Xe.value.y,
                width: Xe.value.width,
                height: Xe.value.height,
                fill: "rgba(15, 108, 189, 0.12)",
                stroke: "#0f6cbd",
                "stroke-width": 1 / x.value,
                "stroke-dasharray": `${4 / x.value} ${3 / x.value}`,
                "pointer-events": "none"
              }, null, 8, Aa)) : R("", !0)
            ], 8, ga)
          ]))
        ], 40, ya)
      ]),
      (r(), ht(Fl, { to: "body" }, [
        $e.value ? (r(), d("div", {
          key: 0,
          class: "canvas-context-menu",
          role: "menu",
          "aria-label": "画布右键菜单",
          style: on({ left: $e.value.x + "px", top: $e.value.y + "px" }),
          onPointerdown: n[13] || (n[13] = ft(() => {
          }, ["stop"])),
          onContextmenu: n[14] || (n[14] = ft(() => {
          }, ["prevent", "stop"]))
        }, [
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !Rt.value,
            onClick: n[1] || (n[1] = (o) => lt(() => i("front")))
          }, [...n[16] || (n[16] = [
            l("span", null, "置顶", -1)
          ])], 8, Ia),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !Rt.value,
            onClick: n[2] || (n[2] = (o) => lt(() => i("back")))
          }, [...n[17] || (n[17] = [
            l("span", null, "置底", -1)
          ])], 8, $a),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !Rt.value,
            onClick: n[3] || (n[3] = (o) => lt(() => i("forward")))
          }, [...n[18] || (n[18] = [
            l("span", null, "上一个图层", -1)
          ])], 8, Na),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !Rt.value,
            onClick: n[4] || (n[4] = (o) => lt(() => i("backward")))
          }, [...n[19] || (n[19] = [
            l("span", null, "下一个图层", -1)
          ])], 8, Da),
          n[28] || (n[28] = l("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !$n.value,
            onClick: n[5] || (n[5] = (o) => lt(P))
          }, [
            l("span", null, K(Ye.value ? "解锁" : "锁定"), 1)
          ], 8, Pa),
          n[29] || (n[29] = l("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !hl.value,
            onClick: n[6] || (n[6] = (o) => lt(() => ke.groupSelected()))
          }, [...n[20] || (n[20] = [
            l("span", null, "组合", -1),
            l("kbd", null, "Ctrl + G", -1)
          ])], 8, Ta),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !xl.value,
            onClick: n[7] || (n[7] = (o) => lt(() => ke.ungroupSelected()))
          }, [...n[21] || (n[21] = [
            l("span", null, "解组", -1),
            l("kbd", null, "Shift + Ctrl + G", -1)
          ])], 8, Oa),
          n[30] || (n[30] = l("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !Rt.value,
            onClick: n[8] || (n[8] = (o) => lt(() => ke.remove()))
          }, [...n[22] || (n[22] = [
            l("span", null, "删除", -1)
          ])], 8, Ea),
          n[31] || (n[31] = l("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !Ie.value,
            onClick: n[9] || (n[9] = (o) => lt(() => ke.undo()))
          }, [...n[23] || (n[23] = [
            l("span", null, "撤销", -1),
            l("kbd", null, "Ctrl + Z", -1)
          ])], 8, Fa),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !et.value,
            onClick: n[10] || (n[10] = (o) => lt(() => ke.redo()))
          }, [...n[24] || (n[24] = [
            l("span", null, "重做", -1),
            l("kbd", null, "Shift + Z", -1)
          ])], 8, Va),
          n[32] || (n[32] = l("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !Rt.value,
            onClick: n[11] || (n[11] = (o) => lt(Ze))
          }, [...n[25] || (n[25] = [
            l("span", null, "剪切", -1),
            l("kbd", null, "Ctrl + X", -1)
          ])], 8, za),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !$n.value,
            onClick: n[12] || (n[12] = (o) => lt(he))
          }, [...n[26] || (n[26] = [
            l("span", null, "复制", -1),
            l("kbd", null, "Ctrl + C", -1)
          ])], 8, La),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !rt.value.length,
            onClick: In
          }, [...n[27] || (n[27] = [
            l("span", null, "粘贴", -1),
            l("kbd", null, "Ctrl + V", -1)
          ])], 8, Ga)
        ], 36)) : R("", !0)
      ]))
    ], 34));
  }
}), Ka = /* @__PURE__ */ dn(ja, [["__scopeId", "data-v-14965be5"]]), Ha = {
  class: "tool-preview-svg",
  viewBox: "0 0 44 30",
  "aria-hidden": "true"
}, qa = {
  key: 0,
  x: "6",
  y: "5",
  width: "32",
  height: "20",
  rx: "1.5",
  fill: "#dce8ff",
  stroke: "#254465",
  "stroke-width": "1.8"
}, Ua = {
  key: 1,
  cx: "22",
  cy: "15",
  r: "11",
  fill: "#dce8ff",
  stroke: "#254465",
  "stroke-width": "1.8"
}, Ya = {
  key: 2,
  cx: "22",
  cy: "15",
  rx: "16",
  ry: "10",
  fill: "#dce8ff",
  stroke: "#254465",
  "stroke-width": "1.8"
}, Wa = { key: 3 }, Xa = {
  key: 4,
  x: "22",
  y: "20",
  "text-anchor": "middle",
  "font-size": "13",
  "font-weight": "600",
  fill: "#172a46",
  "font-family": "sans-serif"
}, Za = { key: 5 }, Ja = { key: 6 }, Ba = {
  key: 7,
  cx: "22",
  cy: "15",
  r: "10.5",
  fill: "#16a37c",
  stroke: "#254465",
  "stroke-width": "1.8"
}, Qa = { key: 8 }, _a = { key: 9 }, es = { key: 10 }, ts = {
  key: 11,
  transform: "translate(8 2) scale(0.39)"
}, ns = {
  key: 12,
  transform: "translate(8.5 3) scale(0.42)"
}, ls = { key: 13 }, os = { key: 14 }, is = /* @__PURE__ */ un({
  __name: "ToolPreviewIcon",
  props: {
    tool: {}
  },
  setup(a) {
    return (c, p) => (r(), d("svg", Ha, [
      a.tool === "rect" ? (r(), d("rect", qa)) : a.tool === "circle" ? (r(), d("circle", Ua)) : a.tool === "ellipse" ? (r(), d("ellipse", Ya)) : a.tool === "line" ? (r(), d("g", Wa, [...p[0] || (p[0] = [
        l("line", {
          x1: "8",
          y1: "23",
          x2: "36",
          y2: "7",
          stroke: "#254465",
          "stroke-width": "2.2",
          "stroke-linecap": "round"
        }, null, -1),
        l("circle", {
          cx: "8",
          cy: "23",
          r: "2.2",
          fill: "#254465"
        }, null, -1),
        l("circle", {
          cx: "36",
          cy: "7",
          r: "2.2",
          fill: "#254465"
        }, null, -1)
      ])])) : a.tool === "text" ? (r(), d("text", Xa, "文本")) : a.tool === "value" ? (r(), d("g", Za, [...p[1] || (p[1] = [
        l("rect", {
          x: "3",
          y: "5",
          width: "38",
          height: "20",
          rx: "3",
          fill: "#f4f7fc",
          stroke: "#94a3b8",
          "stroke-width": "1",
          "stroke-dasharray": "2.5 2"
        }, null, -1),
        l("text", {
          x: "22",
          y: "19",
          "text-anchor": "middle",
          "font-size": "11",
          "font-weight": "600",
          fill: "#172a46",
          "font-family": "monospace, sans-serif"
        }, "##.#", -1)
      ])])) : a.tool === "lamp" ? (r(), d("g", Ja, [...p[2] || (p[2] = [
        l("circle", {
          cx: "22",
          cy: "15",
          r: "11.5",
          fill: "#eef3f8",
          stroke: "#254465",
          "stroke-width": "1.6"
        }, null, -1),
        l("circle", {
          cx: "22",
          cy: "15",
          r: "7.8",
          fill: "#16a37c"
        }, null, -1)
      ])])) : a.tool === "semaphore" ? (r(), d("circle", Ba)) : a.tool === "bar" ? (r(), d("g", Qa, [...p[3] || (p[3] = [
        l("rect", {
          x: "4",
          y: "10",
          width: "36",
          height: "10",
          rx: "3",
          fill: "#dde5ee"
        }, null, -1),
        l("rect", {
          x: "4",
          y: "10",
          width: "22",
          height: "10",
          rx: "3",
          fill: "#2459ca"
        }, null, -1)
      ])])) : a.tool === "progress" ? (r(), d("g", _a, [...p[4] || (p[4] = [
        l("rect", {
          x: "9",
          y: "3",
          width: "8",
          height: "24",
          rx: "1",
          fill: "#dde5ee"
        }, null, -1),
        l("rect", {
          x: "9",
          y: "15",
          width: "8",
          height: "12",
          rx: "1",
          fill: "#2459ca"
        }, null, -1),
        l("text", {
          x: "20",
          y: "18.5",
          "font-size": "8.5",
          "font-weight": "600",
          fill: "#172a46",
          "font-family": "sans-serif"
        }, "50%", -1)
      ])])) : a.tool === "button" ? (r(), d("g", es, [...p[5] || (p[5] = [
        l("rect", {
          x: "4",
          y: "6",
          width: "36",
          height: "18",
          rx: "4",
          fill: "#2459ca"
        }, null, -1),
        l("text", {
          x: "22",
          y: "18.5",
          "text-anchor": "middle",
          "font-size": "8.5",
          "font-weight": "500",
          fill: "#ffffff",
          "font-family": "sans-serif"
        }, "按钮", -1)
      ])])) : a.tool === "pump" ? (r(), d("g", ts, [...p[6] || (p[6] = [
        l("path", {
          d: "M10 64 L22 44 H42 L54 64 Z",
          fill: "#c7d5e5",
          stroke: "#254465",
          "stroke-width": "2.6",
          "stroke-linejoin": "round"
        }, null, -1),
        l("path", {
          d: "M31 5 H70 V19 H56 A27 27 0 1 1 31 5 Z",
          fill: "#16a37c",
          stroke: "#254465",
          "stroke-width": "2.6",
          "stroke-linejoin": "round"
        }, null, -1),
        l("path", {
          d: "M22 18 L46 32 L22 46 Z",
          fill: "#ffffff"
        }, null, -1)
      ])])) : a.tool === "valve" ? (r(), d("g", ns, [...p[7] || (p[7] = [
        l("path", {
          d: "M0 14 L64 46 V14 L0 46 Z",
          fill: "#16a37c",
          stroke: "#254465",
          "stroke-width": "2.6",
          "stroke-linejoin": "round"
        }, null, -1),
        l("path", {
          d: "M32 30 V2 M17 2 H47",
          fill: "none",
          stroke: "#254465",
          "stroke-width": "2.8",
          "stroke-linecap": "round"
        }, null, -1),
        l("circle", {
          cx: "32",
          cy: "30",
          r: "5",
          fill: "#ffffff",
          stroke: "#254465",
          "stroke-width": "2.4"
        }, null, -1)
      ])])) : a.tool === "pipe" ? (r(), d("g", ls, [...p[8] || (p[8] = [
        l("path", {
          d: "M4 15 H40",
          fill: "none",
          stroke: "#3f4964",
          "stroke-width": "10",
          "stroke-linecap": "butt"
        }, null, -1),
        l("path", {
          d: "M4 15 H40",
          fill: "none",
          stroke: "#e79180",
          "stroke-width": "5.6",
          "stroke-linecap": "butt"
        }, null, -1),
        l("path", {
          d: "M4 15 H40",
          fill: "none",
          stroke: "#dadada",
          "stroke-width": "4.4",
          "stroke-dasharray": "6 6"
        }, null, -1)
      ])])) : a.tool === "route" ? (r(), d("g", os, [...p[9] || (p[9] = [
        l("path", {
          d: "M6 23 H21 V7 H38",
          fill: "none",
          stroke: "#3f4964",
          "stroke-width": "8.5",
          "stroke-linejoin": "round",
          "stroke-linecap": "butt"
        }, null, -1),
        l("path", {
          d: "M6 23 H21 V7 H38",
          fill: "none",
          stroke: "#e79180",
          "stroke-width": "4.8",
          "stroke-linejoin": "round",
          "stroke-linecap": "butt"
        }, null, -1),
        l("path", {
          d: "M6 23 H21 V7 H38",
          fill: "none",
          stroke: "#dadada",
          "stroke-width": "3.6",
          "stroke-linejoin": "round",
          "stroke-dasharray": "5 5"
        }, null, -1)
      ])])) : R("", !0)
    ]));
  }
}), as = /* @__PURE__ */ dn(is, [["__scopeId", "data-v-01043d73"]]), ss = { class: "workbench" }, rs = { class: "workbench-header" }, us = { class: "editor-title" }, ds = { class: "heading-actions" }, cs = {
  key: 0,
  class: "workbench-alert"
}, vs = {
  key: 1,
  class: "workspace-grid"
}, fs = {
  class: "workspace-side view-sidebar",
  "aria-label": "控件与图层"
}, ps = {
  class: "sidebar-tabs",
  role: "tablist",
  "aria-label": "左侧面板切换"
}, ms = ["aria-selected"], ys = ["aria-selected"], bs = { class: "tab-count" }, gs = { class: "tab-pane library-pane" }, hs = { class: "library-head" }, xs = { class: "side-heading" }, ws = { class: "custom-import" }, ks = { class: "search-box" }, Ss = ["open"], Cs = { class: "control-library" }, Ms = ["disabled", "draggable", "aria-pressed", "onDragstart", "onClick"], As = ["open"], Is = ["onClick"], $s = { class: "control-library" }, Ns = ["disabled", "draggable", "aria-label", "title", "aria-pressed", "onPointerenter", "onDragstart", "onClick"], Ds = ["src"], Ps = {
  key: 0,
  style: { color: "#c62828" }
}, Ts = ["open"], Os = ["onClick"], Es = { class: "control-library" }, Fs = ["disabled", "draggable", "aria-label", "title", "aria-pressed", "onDragstart", "onClick"], Vs = ["src"], zs = {
  key: 1,
  class: "empty-search-hint"
}, Ls = { class: "tab-pane" }, Gs = { class: "side-heading sticky-heading" }, Rs = { key: 0 }, js = {
  key: 0,
  class: "layer-list"
}, Ks = ["draggable", "onDragstart", "onDragover", "onDrop"], Hs = ["aria-pressed", "onClick"], qs = { class: "layer-actions" }, Us = ["disabled", "onClick"], Ys = ["disabled", "onClick"], Ws = {
  key: 1,
  class: "tab-empty-state"
}, Xs = { class: "draw-workspace" }, Zs = {
  class: "drawing-toolbar",
  role: "toolbar",
  "aria-label": "绘图工具"
}, Js = ["disabled", "aria-pressed"], Bs = ["disabled", "aria-pressed"], Qs = ["disabled"], _s = ["disabled"], er = ["aria-pressed"], tr = ["aria-pressed"], nr = ["disabled"], lr = ["disabled"], or = ["disabled"], ir = ["disabled", "aria-pressed"], ar = { class: "drawing-status" }, sr = { class: "ready-indicator" }, rr = {
  key: 0,
  class: "toolbar-hint"
}, ur = {
  key: 1,
  class: "toolbar-hint"
}, dr = {
  key: 2,
  class: "toolbar-hint"
}, cr = {
  class: "workspace-side inspector",
  "aria-label": "画面属性"
}, vr = {
  key: 0,
  class: "inspector-tabs",
  role: "tablist",
  "aria-label": "组件配置"
}, fr = ["id", "aria-selected", "aria-controls", "tabindex", "onClick", "onKeydown"], pr = {
  key: 1,
  class: "side-heading"
}, mr = {
  id: "inspector-panel-0",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-0"
}, yr = { class: "inspector-section" }, br = { for: "control-name" }, gr = { for: "element-text" }, hr = { class: "format-options" }, xr = { class: "format-stack" }, wr = { class: "color-line" }, kr = ["value"], Sr = { key: 1 }, Cr = {
  key: 0,
  class: "inspector-section"
}, Mr = { class: "color-line" }, Ar = ["value", "onInput"], Ir = ["value", "onChange"], $r = ["value"], Nr = { class: "inspector-section" }, Dr = { class: "rule-range" }, Pr = ["value", "disabled"], Tr = ["value", "disabled"], Or = ["value", "disabled"], Er = ["value", "disabled"], Fr = ["value", "disabled"], Vr = { class: "element-id" }, zr = {
  id: "inspector-panel-1",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-1"
}, Lr = { class: "control-data inspector-section" }, Gr = ["value", "disabled"], Rr = ["value"], jr = ["value"], Kr = {
  key: 1,
  class: "format-options"
}, Hr = { class: "format-stack" }, qr = { class: "rule-range" }, Ur = ["value", "disabled"], Yr = ["value", "disabled"], Wr = ["value", "disabled"], Xr = ["value", "disabled"], Zr = ["value"], Jr = ["value", "disabled"], Br = { value: "1" }, Qr = { value: "0" }, _r = ["value", "disabled"], eu = ["value", "disabled"], tu = ["value"], nu = ["value"], lu = ["value", "disabled"], ou = {
  key: 5,
  class: "rule-range"
}, iu = {
  key: 6,
  class: "rule-range"
}, au = {
  key: 7,
  class: "inspector-hint"
}, su = {
  key: 0,
  class: "inspector-section"
}, ru = { class: "rule-range" }, uu = { class: "format-stack" }, du = ["for"], cu = {
  id: "inspector-panel-2",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-2"
}, vu = { class: "inspector-section" }, fu = { class: "inspector-section" }, pu = ["value"], mu = {
  key: 0,
  value: "navigate"
}, yu = ["value"], bu = ["value"], gu = ["value"], hu = ["value"], xu = {
  key: 1,
  class: "inspector-section"
}, wu = { class: "inspector-hint" }, ku = { class: "action-grid-3" }, Su = { class: "action-grid-2" }, Cu = {
  key: 2,
  class: "inspector-hint"
}, Mu = {
  key: 3,
  class: "inspector-hint"
}, Au = {
  key: 4,
  class: "unsupported-note"
}, Iu = /* @__PURE__ */ un({
  __name: "EditorView",
  props: {
    viewId: {},
    componentSize: {},
    panelStyle: {},
    hostTheme: {},
    screenBg: {}
  },
  emits: ["select-view", "saved", "apply", "dirty-change", "source-ids"],
  setup(a, { expose: c, emit: p }) {
    const v = a, C = p, w = mo(), I = B(), M = B(1), T = B(!0), O = B(!0), A = B(!0), F = re(() => {
      const h = v.screenBg || v.hostTheme?.bg || "#06141f", t = v.hostTheme?.panel || "#0d2330", i = v.panelStyle, P = i?.bgOpacity ?? 65, L = i?.background !== !1 ? `color-mix(in srgb, ${t} ${P}%, ${h})` : h, he = i?.accent || v.hostTheme?.accent || "#6ce5c0", Ze = i?.color || v.hostTheme?.text || "#d8eced", wt = i?.backgroundImage ? `url(${Wn(i.backgroundImage)})` : i?.texture === "image" ? `url(${Wn("/assets/city-panel-glass.png")})` : void 0, An = i?.texture === "grid" ? "aw-texture-grid" : i?.texture === "diagonal" ? "aw-texture-diagonal" : void 0, In = i?.skin ? `aw-skin-${i.skin}` : void 0;
      return {
        background: L,
        backgroundImage: wt,
        textureClass: An,
        skinClass: In,
        cssVars: {
          "--aw-accent": he,
          "--aw-text": Ze,
          "--aw-radius": `${i?.radius ?? 10}px`,
          color: Ze,
          fontFamily: i?.fontFamily || "sans-serif",
          fontSize: `${i?.fontSize ?? 14}px`,
          fontWeight: String(i?.fontWeight ?? 500)
        }
      };
    }), U = Be(), g = Be(null), x = Be({}), X = Be({}), D = Be([]), k = re(() => [...D.value].reverse()), m = B(null), Z = B(null), $ = B("library"), te = Be(), me = Be();
    gt(te, () => {
      me.value = void 0;
    });
    const ge = re(() => {
      const h = me.value ?? v.componentSize;
      return h.width / h.height;
    }), H = re(() => X.value[g.value?.id ?? ""] ?? {}), ne = re(() => ["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(g.value?.kind ?? "")), ue = B(""), de = B("select"), q = B(!1), Me = B(!1), G = B(!1), Ye = B(""), Ie = B(""), et = B(""), rt = B(""), ut = re(() => v.viewId || ""), $e = re(() => yo(w.current.value)), { catalog: ce, runtime: Ct } = Ll(), Xe = re(() => oi(X.value, x.value, Ct?.payloads ?? {}));
    gt([X, x, D, q, te], () => {
      const h = q.value ? D.value.map(({ id: i }) => [X.value[i], x.value[i]]) : [], t = te.value ? [...h, te.value] : h;
      C("source-ids", Gl({ nodes: [
        { type: "scada", props: { scadaProject: { hmi: { views: t } } } }
      ] }));
    }, { immediate: !0 });
    const Re = re(() => ce?.sources.value ?? []), We = re(() => w.current.value?.hmi.views.filter(Fn) ?? []), je = re(() => We.value.filter((h) => h.id !== U.value?.id)), xe = re(() => Object.values(x.value).filter(bo).length), we = re(() => {
      const h = g.value?.id;
      return tn(g.value?.type) ? h && (x.value[h]?.property?.variableId || H.value.tag) || "" : H.value.tag ?? "";
    }), Ce = re(() => tn(g.value?.type) ? x.value[g.value.id]?.property : H.value.rules), dt = re(() => ({ ...go, ...Ce.value?.options })), Ne = { border: "外框", pipe: "管体", content: "流体" };
    function Ke(h, t) {
      Nt({ options: { ...dt.value, [h]: t } });
    }
    const ye = ["属性", "数据", "功能"], be = B("属性"), Fe = B();
    gt(() => g.value?.id, () => {
      be.value = "属性", Fe.value && (Fe.value.scrollTop = 0);
    }), gt(be, () => {
      Fe.value && (Fe.value.scrollTop = 0);
    });
    function Mt(h, t) {
      const i = (t + (h.key === "ArrowRight" ? 1 : -1) + ye.length) % ye.length;
      be.value = ye[i], h.currentTarget.parentElement?.querySelectorAll("button")[i]?.focus();
    }
    const De = re(() => Cn(g.value?.type)), Qe = re(
      () => !!De.value && (De.value.hasAlarmBadges || ["sand-filter", "valve", "pump", "filter", "sensor", "heat-pump", "drain-pipe", "connector", "analog-meter"].includes(
        De.value.category
      ))
    ), Yt = re(() => {
      switch (De.value?.category) {
        case "flow-meter":
          return "绑定数据后，表盘数字与管道流体将随数值自动变化。";
        case "tank":
          return "绑定数据后，罐内液位与数值将按量程自动变化，可配合数值区间设置液位颜色。";
        case "scale":
          return "绑定数据后，刻度指针与读数将按量程自动移动并显示上下限标签，支持自定义面板标题与数值区间颜色。";
        case "heat-pump":
          return "主数据控制温度读数（点击上下按钮可加减 1），开关状态控制电源按钮与风扇旋转，填写开关业务字段可与控制面板联动。";
        case "analog-meter":
          return "绑定数据后表盘指针按量程偏转，支持自定义面板标题与告警标志状态（触发时显示表盘警示遮罩）。";
        case "pipe":
          return "绑定数据或配置动态效果，可控制管道液体流动与变色。";
        case "drain-pipe":
          return "绑定开关状态可切换排水通流/关闭着色，触发告警标志时显示堵塞遮罩层并切换警示颜色；运行态点击可切换。";
        case "connector":
          return "绑定开关状态与报警字段可切换连接管通流/断开/告警着色，运行态点击可切换状态。";
        case "sand-filter":
          return "绑定数据或切换模式，运行态直接点击内部模式按钮可动态切换并派发事件。";
        case "control-panel":
          return "绑定开关字段后，运行态点击 On / Off 按钮可同步切换状态并联动其他控件。";
        case "valve":
          return "绑定开关与报警字段可控制阀门开合、状态着色与告警标志；运行态点击可切换开关。";
        case "pump":
          return "绑定开关与报警字段可控制水泵启停动画、状态着色与告警标志；运行态点击可切换启停。";
        case "filter":
          return "绑定状态与报警字段可切换过滤器颜色与告警标志；运行态点击可切换状态。";
        case "sensor":
          return "绑定状态或报警字段可切换泄漏告警（红/黄）与正常（绿）状态；运行态点击可切换。";
        default:
          return "";
      }
    }), At = re(() => Ce.value?.ranges?.[0]), Mn = [
      { key: "textId", label: "单位点位" },
      { key: "fractionDigitsId", label: "小数位点位" }
    ];
    function Ot(h, t) {
      const i = g.value && x.value[g.value.id];
      if (!i) return;
      if (h === "fractionDigits" && t && (!Number.isInteger(Number(t)) || Number(t) < 0 || Number(t) > 20)) {
        Ie.value = "小数位须为 0 到 20 的整数。";
        return;
      }
      Ie.value = "";
      const P = { ...i.property }, L = [...P.ranges ?? []];
      L[0] = { type: 1, ...L[0], [h]: t ?? "" }, P.ranges = L, h === "text" && P.unit !== void 0 && (P.unit = t), h === "fractionDigits" && P.fractionDigits !== void 0 && (P.fractionDigits = t), x.value = { ...x.value, [i.id]: { ...i, property: P } }, Me.value = !0;
    }
    function pt(h, t) {
      if (h === "fractionDigits" && t !== "" && (!Number.isInteger(Number(t)) || Number(t) < 0 || Number(t) > 20)) {
        Ie.value = "小数位须为 0 到 20 的整数。";
        return;
      }
      Ie.value = "", Nt({ [h]: t });
    }
    let V, mt = "", Wt = "", ct = /* @__PURE__ */ new Set();
    const ie = B(""), se = B("tools"), fe = B();
    function Et(h, t) {
      if (ie.value.trim()) return;
      t.preventDefault();
      const i = se.value === h ? "" : h;
      if (se.value = i, !i) return;
      const P = t.currentTarget;
      wn(() => {
        const L = fe.value;
        if (!L || !P) return;
        const he = L.getBoundingClientRect(), Ze = P.getBoundingClientRect();
        (Ze.top < he.top || Ze.bottom > he.bottom) && (L.scrollTop += Ze.top - he.top);
      });
    }
    const cn = B(), yt = B(!1), tt = B(!1);
    ul(() => {
      try {
        Ln();
      } catch {
        Ie.value = "无法读取本地控件库，请检查浏览器存储。";
      }
    });
    async function Xt(h) {
      const t = h.target, i = Array.from(t.files || []);
      if (t.value = "", !(!i.length || yt.value)) {
        yt.value = !0, Ie.value = Ye.value = "";
        try {
          const P = await Xo(i);
          ie.value = "", se.value = "open:自定义控件", tt.value = !1, Ye.value = "已导入 " + P + " 个控件，可拖入画布。", await wn(), fe.value?.scrollTo(0, 0);
        } catch (P) {
          Ie.value = ln(P);
        } finally {
          yt.value = !1;
        }
      }
    }
    function vn(h, t) {
      if (window.confirm("从本机控件库移除“" + t + "”？画布上的实例会保留。"))
        try {
          de.value === "open:" + h && V?.tool("select"), Zo(h), Ye.value = "已移除 " + t, Ie.value = "", an.value.length || (tt.value = !1);
        } catch (i) {
          Ie.value = ln(i);
        }
    }
    const Ft = re(() => {
      const h = ie.value.trim().toLowerCase(), t = /* @__PURE__ */ new Map();
      for (const i of [...an.value, ...Bn])
        h && !(i.source + i.title + i.id).toLowerCase().includes(h) || (t.has(i.source) || t.set(i.source, []), t.get(i.source).push(i));
      return Array.from(t);
    }), fn = re(() => {
      const h = /* @__PURE__ */ new Map();
      for (const t of Qn)
        (t.group + t.title + t.name).toLowerCase().includes(ie.value.trim().toLowerCase()) && (h.has(t.group) || h.set(t.group, []), h.get(t.group).push(t));
      return Array.from(h);
    }), Vt = [
      { id: "rect", label: "矩形" },
      { id: "circle", label: "圆形" },
      { id: "text", label: "文本" },
      { id: "value", label: "实时数值" },
      { id: "lamp", label: "指示灯" },
      { id: "bar", label: "进度条" },
      { id: "button", label: "按钮" },
      { id: "pump", label: "水泵" },
      { id: "valve", label: "阀门" },
      { id: "pipe", label: "管道" },
      { id: "semaphore", label: "信号灯" },
      { id: "progress", label: "进度表" },
      { id: "line", label: "直线" },
      { id: "ellipse", label: "椭圆" },
      { id: "route", label: "折线管道" }
    ];
    function oe(h) {
      const t = g.value?.id;
      !t || G.value || (X.value = { ...X.value, [t]: { ...H.value, ...h } }, Me.value = !0);
    }
    function Ve(h) {
      const t = { ...H.value.transform, ...h };
      t.scale === void 0 && delete t.scale, t.offset === void 0 && delete t.offset, (!t.valueMap || !Object.keys(t.valueMap).length) && delete t.valueMap, oe({ transform: Object.keys(t).length ? t : void 0 });
    }
    function ot(h) {
      return X.value[h.id]?.name || (xn(h.type) || nn[h.kind]) + " · " + (h.text || h.id.slice(-5));
    }
    function bt() {
      const h = V.snapshot(), t = tl(h), i = ([he]) => t.has(he) || !ct.has(he) && !!(U.value?.items?.[he] || U.value?.svgControls?.[he]), P = Object.fromEntries(Object.entries(x.value).filter(i)), L = Object.fromEntries(Object.entries(X.value).filter(i));
      return {
        ...U.value,
        name: ue.value.trim() || "未命名画面",
        svgcontent: So(mt, Wt, h),
        items: P,
        ...Object.keys(L).length || U.value?.svgControls ? { svgControls: L } : {}
      };
    }
    function zt() {
      try {
        te.value = bt();
      } catch (h) {
        Ie.value = ln(h);
      }
    }
    function It() {
      V && (V.onChange = void 0, V.onSelection = void 0, V.onTool = void 0, V.onZoom = void 0, V.onAutoFit = void 0, V.onClone = void 0), V = void 0, q.value = !1;
    }
    gt([A, O], () => V?.setGridSnap(A.value && O.value, 20));
    function Zt(h) {
      V?.setZoom(M.value + h);
    }
    function $t(h) {
      !q.value || G.value || g.value?.locked || V?.setGeometry(h);
    }
    function Lt(h, t) {
      if (!q.value || G.value) {
        h.preventDefault();
        return;
      }
      En(t), h.dataTransfer?.setData("application/x-fuxa-tool", t), h.dataTransfer?.setData("text/plain", t), h.dataTransfer && (h.dataTransfer.effectAllowed = "copy");
    }
    function pn() {
      if (It(), U.value = void 0, Ie.value = "", et.value = "", Ye.value = "", Me.value = !1, g.value = null, !w.current.value || xo) return;
      const { width: h, height: t } = v.componentSize, i = ut.value ? w.current.value.hmi.views.find((P) => P.id === ut.value) : el("主组态画面", h, t);
      if (!i || !Fn(i)) {
        Ie.value = "找不到可编辑的 SVG 画面。";
        return;
      }
      U.value = i, ue.value = i.name, x.value = { ...i.items ?? {} }, X.value = { ...i.svgControls ?? {} }, D.value = [], wn(() => {
        I.value && mn();
      });
    }
    function mn() {
      if (q.value || !U.value) return;
      const h = U.value;
      if (V = I.value, et.value = "", !V) {
        et.value = "SVG 画布初始化失败。";
        return;
      }
      try {
        const { width: t, height: i } = v.componentSize;
        mt = wo(h.svgcontent || el("", t, i).svgcontent, t, i), V.onTool = (P) => {
          de.value = P;
        }, V.onZoom = (P) => {
          M.value = P;
        }, V.onAutoFit = (P) => {
          T.value = P;
        }, Wt = V.load(cl(mt), t, i), ct = tl(Wt), D.value = V.elements(), V.setGridSnap(A.value && O.value, 20), V.onSelection = (P) => {
          g.value = P, rt.value = P?.text ?? "", P?.type && tn(P.type) && !x.value[P.id] && (x.value = {
            ...x.value,
            [P.id]: ko(P.id, P.type, xn(P.type) || nn[P.kind])
          });
        }, V.onChange = () => {
          D.value = V?.elements() ?? [], Me.value = !0;
        }, V.onClone = (P) => {
          const L = { ...x.value }, he = { ...X.value };
          for (const { fromId: Ze, toId: wt } of P)
            L[Ze] && (L[wt] = { ...JSON.parse(JSON.stringify(L[Ze])), id: wt }), he[Ze] && (he[wt] = JSON.parse(JSON.stringify(he[Ze])));
          x.value = L, X.value = he, Me.value = !0;
        }, de.value = "select", q.value = !0;
      } catch (t) {
        et.value = ln(t);
      }
    }
    function Nt(h) {
      const t = g.value && x.value[g.value.id], i = { ...Ce.value, ...h };
      if (!t || !tn(t.type)) return oe({ rules: i });
      Array.isArray(i.actions) && (i.actions = i.actions.map(
        (P) => P?.followControl ? { ...P, variableId: i.variableId, variableSrc: i.variableSrc } : P
      )), h.options && g.value?.kind === "pipe" && V?.setPipe(h.options), x.value = { ...x.value, [t.id]: { ...t, property: i } }, Me.value = !0;
    }
    function yn(h) {
      const t = g.value && x.value[g.value.id];
      t && (x.value = { ...x.value, [t.id]: { ...t, name: h } }), oe({ name: h });
    }
    function ke(h) {
      if (!tn(g.value?.type)) return oe({ tag: h ?? "" });
      H.value.tag && oe({ tag: "" }), Nt({ variableId: h || "", variableSrc: void 0 });
    }
    async function nt() {
      if (!(!U.value || !V || !q.value || G.value)) {
        ue.value.trim() || (ue.value = U.value.name || "主组态画面"), Ie.value = "", Ye.value = "", G.value = !0;
        try {
          const h = bt();
          await w.saveView(h), Me.value = !1, ut.value || C("select-view", h.id), C("apply");
        } catch (h) {
          Ie.value = ln(h);
        } finally {
          G.value = !1;
        }
      }
    }
    async function Jt() {
      if (!U.value || !V || !q.value) return U.value ?? null;
      ue.value.trim() || (ue.value = U.value.name || "主组态画面");
      const h = bt();
      return await w.saveView(h), U.value = h, Me.value = !1, h;
    }
    c({ commitCurrentView: Jt, isDirty: Me });
    function Pe(h) {
      return h.target.value;
    }
    function it(h, t) {
      !q.value || G.value || V?.reorderLayer(h, t === "up" ? "forward" : "backward");
    }
    function Gt(h, t, i) {
      if (!q.value || G.value || i) {
        h.preventDefault();
        return;
      }
      m.value = t, Z.value = null, h.dataTransfer?.setData("application/x-fuxa-layer", t), h.dataTransfer && (h.dataTransfer.effectAllowed = "move");
    }
    function bn(h, t) {
      const i = m.value || (h.dataTransfer?.types.includes("application/x-fuxa-layer") ? "__drag__" : null);
      if (!i || i === t) return;
      h.preventDefault(), h.dataTransfer && (h.dataTransfer.dropEffect = "move");
      const P = h.currentTarget;
      if (!P) return;
      const L = P.getBoundingClientRect(), he = h.clientY - L.top < L.height / 2 ? "above" : "below";
      Z.value = { id: t, pos: he };
    }
    function gn(h, t) {
      const i = m.value || h.dataTransfer?.getData("application/x-fuxa-layer") || "", P = Z.value?.id === t ? Z.value.pos : "above";
      m.value = null, Z.value = null, !(!i || i === t || !q.value || G.value) && (h.preventDefault(), V?.moveLayer(i, t, P));
    }
    function xt() {
      m.value = null, Z.value = null;
    }
    return gt(Me, (h) => {
      h && (Ye.value = ""), C("dirty-change", h);
    }), gt([ut, () => !!w.current.value], pn, { immediate: !0 }), gt(
      [q, Xe, x, D],
      () => {
        q.value && V?.syncPreviews(Xe.value, x.value);
      },
      { flush: "post" }
    ), dl(() => {
      It();
    }), (h, t) => (r(), d("section", ss, [
      l("header", rs, [
        l("div", us, [
          W(b(Xn), {
            color: b(w).imported.value ? "orange" : "blue",
            class: "status-pill"
          }, {
            default: Se(() => [
              _(K(b(w).imported.value ? "导入预览" : "本地组态"), 1)
            ]),
            _: 1
          }, 8, ["color"]),
          Me.value ? (r(), ht(b(Xn), {
            key: 0,
            color: "warning",
            class: "status-pill"
          }, {
            default: Se(() => [...t[66] || (t[66] = [
              _("未保存", -1)
            ])]),
            _: 1
          })) : R("", !0)
        ]),
        l("div", ds, [
          W(b(_e), {
            size: "small",
            disabled: !q.value || G.value,
            onClick: zt
          }, {
            icon: Se(() => [
              W(b(Io), { "aria-hidden": "true" })
            ]),
            default: Se(() => [
              t[67] || (t[67] = _(" 预览 ", -1))
            ]),
            _: 1
          }, 8, ["disabled"]),
          W(b(_e), {
            size: "small",
            type: "primary",
            disabled: !q.value,
            loading: G.value,
            onClick: nt
          }, {
            icon: Se(() => [
              W(b($o), { "aria-hidden": "true" })
            ]),
            default: Se(() => [
              t[68] || (t[68] = _(" 应用并返回 ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ]),
      Ie.value || et.value || Ye.value ? (r(), d("div", cs, [
        W(b(Yl), {
          message: Ie.value || et.value || Ye.value,
          type: Ie.value || et.value ? "error" : "success",
          "show-icon": ""
        }, null, 8, ["message", "type"])
      ])) : R("", !0),
      W(b(Wl), {
        open: !!te.value,
        "wrap-class-name": "preview-dialog aw-scada-scope",
        title: "画面预览",
        width: me.value ? me.value.width + 2 : `min(92vw, 1440px, calc((94dvh - 64px) * ${ge.value} + 2px))`,
        footer: null,
        "z-index": 1350,
        centered: "",
        "destroy-on-close": "",
        onCancel: t[2] || (t[2] = (i) => te.value = void 0)
      }, {
        default: Se(() => [
          te.value ? (r(), d("div", {
            key: 0,
            class: St(["preview-stage-wrap", [F.value.textureClass, F.value.skinClass]]),
            style: on({
              background: F.value.background,
              backgroundImage: F.value.backgroundImage,
              backgroundSize: F.value.backgroundImage ? "100% 100%" : void 0,
              "--preview-ratio": ge.value,
              ...F.value.cssVars
            })
          }, [
            W(ho, {
              view: te.value,
              "fit-content": "",
              onFrame: t[0] || (t[0] = (i) => me.value = i),
              project: b(w).current.value,
              onNavigate: t[1] || (t[1] = (i) => te.value = We.value.find((P) => P.id === i))
            }, null, 8, ["view", "project"])
          ], 6)) : R("", !0)
        ]),
        _: 1
      }, 8, ["open", "width"]),
      U.value ? (r(), d("div", vs, [
        l("aside", fs, [
          l("div", ps, [
            l("button", {
              type: "button",
              role: "tab",
              class: St(["sidebar-tab", { active: $.value === "library" }]),
              "aria-selected": $.value === "library",
              onClick: t[3] || (t[3] = (i) => $.value = "library")
            }, " 控件库 ", 10, ms),
            l("button", {
              type: "button",
              role: "tab",
              class: St(["sidebar-tab", { active: $.value === "layers" }]),
              "aria-selected": $.value === "layers",
              onClick: t[4] || (t[4] = (i) => $.value = "layers")
            }, [
              t[69] || (t[69] = _(" 图层 ", -1)),
              l("span", bs, K(D.value.length), 1)
            ], 10, ys)
          ]),
          _t(l("div", gs, [
            l("div", hs, [
              l("div", xs, [
                t[70] || (t[70] = l("h2", null, "控件库", -1)),
                l("small", null, "SVG · " + K(b(Qn).length + b(Bn).length + b(an).length), 1)
              ]),
              l("div", ws, [
                l("input", {
                  ref_key: "importInput",
                  ref: cn,
                  hidden: "",
                  type: "file",
                  multiple: "",
                  accept: ".svg,.json",
                  "aria-label": "选择控件文件",
                  onChange: Xt
                }, null, 544),
                W(b(_e), {
                  size: "small",
                  loading: yt.value,
                  onClick: t[5] || (t[5] = (i) => cn.value?.click())
                }, {
                  default: Se(() => [...t[71] || (t[71] = [
                    _("导入控件", -1)
                  ])]),
                  _: 1
                }, 8, ["loading"]),
                b(an).length ? (r(), ht(b(_e), {
                  key: 0,
                  size: "small",
                  onClick: t[6] || (t[6] = (i) => {
                    tt.value = !tt.value, se.value = "open:自定义控件";
                  })
                }, {
                  default: Se(() => [
                    _(K(tt.value ? "完成" : "管理"), 1)
                  ]),
                  _: 1
                })) : R("", !0),
                t[72] || (t[72] = l("small", null, "SVG / JSON · 保存在本机浏览器", -1))
              ]),
              l("div", ks, [
                W(b(qe), {
                  value: ie.value,
                  "onUpdate:value": t[7] || (t[7] = (i) => ie.value = i),
                  size: "small",
                  "aria-label": "搜索控件",
                  placeholder: "搜索名称或类型"
                }, {
                  prefix: Se(() => [
                    W(b(No), { class: "search-icon" })
                  ]),
                  _: 1
                }, 8, ["value"])
              ])
            ]),
            l("div", {
              ref_key: "libraryGroupsRef",
              ref: fe,
              class: "library-groups"
            }, [
              !ie.value || Vt.some((i) => i.label.includes(ie.value)) ? (r(), d("details", {
                key: 0,
                open: !!ie.value || se.value === "tools",
                class: "shape-group"
              }, [
                l("summary", {
                  onClick: t[8] || (t[8] = (i) => Et("tools", i))
                }, "常用工具"),
                l("div", Cs, [
                  (r(!0), d(Y, null, ve(Vt.filter((i) => i.label.includes(ie.value)), (i) => (r(), d("button", {
                    key: i.id,
                    class: "tool-button",
                    type: "button",
                    disabled: !q.value || G.value,
                    draggable: q.value && !G.value,
                    "aria-pressed": de.value === i.id,
                    onDragstart: (P) => Lt(P, i.id),
                    onClick: (P) => b(V)?.tool(i.id)
                  }, [
                    W(as, {
                      tool: i.id
                    }, null, 8, ["tool"]),
                    l("span", null, K(i.label), 1)
                  ], 40, Ms))), 128))
                ])
              ], 8, Ss)) : R("", !0),
              (r(!0), d(Y, null, ve(Ft.value, ([i, P]) => (r(), d("details", {
                key: i,
                class: "open-symbol-group",
                open: !!ie.value || se.value === "open:" + i
              }, [
                l("summary", {
                  onClick: (L) => Et("open:" + i, L)
                }, [
                  _(K(i) + " ", 1),
                  l("small", null, K(P.length), 1)
                ], 8, Is),
                l("div", $s, [
                  (r(!0), d(Y, null, ve(P, (L) => (r(), d("button", {
                    key: L.id,
                    class: "tool-button",
                    type: "button",
                    disabled: !q.value || G.value,
                    draggable: q.value && !G.value && !(tt.value && L.sourceKey === "custom"),
                    "aria-label": (tt.value && L.sourceKey === "custom" ? "移除" : "插入") + L.title,
                    title: L.title + " · " + L.id,
                    "aria-pressed": de.value === "open:" + L.id,
                    onPointerenter: (he) => b(En)("open:" + L.id),
                    onDragstart: (he) => Lt(he, `open:${L.id}`),
                    onClick: (he) => tt.value && L.sourceKey === "custom" ? vn(L.id, L.title) : b(V)?.tool(`open:${L.id}`)
                  }, [
                    l("img", {
                      src: b(_n)(L.ico),
                      alt: "",
                      loading: "lazy",
                      draggable: "false"
                    }, null, 8, Ds),
                    l("span", null, [
                      tt.value && L.sourceKey === "custom" ? (r(), d("b", Ps, "移除 ")) : R("", !0),
                      _(K(L.title), 1)
                    ])
                  ], 40, Ns))), 128))
                ])
              ], 8, As))), 128)),
              (r(!0), d(Y, null, ve(fn.value, ([i, P]) => (r(), d("details", {
                key: i,
                class: "shape-group",
                open: !!ie.value || se.value === "shape:" + i
              }, [
                l("summary", {
                  onClick: (L) => Et("shape:" + i, L)
                }, [
                  _(K(i) + " ", 1),
                  l("small", null, K(P.length), 1)
                ], 8, Os),
                l("div", Es, [
                  (r(!0), d(Y, null, ve(P, (L) => (r(), d("button", {
                    key: L.name,
                    class: "tool-button",
                    type: "button",
                    disabled: !q.value || G.value,
                    draggable: q.value && !G.value,
                    "aria-label": "插入" + L.title,
                    title: L.title + " · " + L.name,
                    "aria-pressed": de.value === "library:" + L.name,
                    onDragstart: (he) => Lt(he, `library:${L.name}`),
                    onClick: (he) => b(V)?.tool(`library:${L.name}`)
                  }, [
                    l("img", {
                      src: b(_n)("/legacy/shapes/" + L.ico),
                      alt: "",
                      loading: "lazy",
                      draggable: "false"
                    }, null, 8, Vs),
                    l("span", null, K(L.title), 1)
                  ], 40, Fs))), 128))
                ])
              ], 8, Ts))), 128)),
              ie.value && !fn.value.length && !Ft.value.length && !Vt.some((i) => i.label.includes(ie.value)) ? (r(), d("p", zs, " 没有匹配的图形 ")) : R("", !0)
            ], 512)
          ], 512), [
            [en, $.value === "library"]
          ]),
          _t(l("div", Ls, [
            l("div", Gs, [
              l("h2", null, "图层 · " + K(D.value.length), 1),
              D.value.length ? (r(), d("small", Rs, "拖动或点击箭头调层级")) : R("", !0)
            ]),
            k.value.length ? (r(), d("div", js, [
              (r(!0), d(Y, null, ve(k.value, (i, P) => (r(), d("div", {
                key: i.id,
                class: St(["layer-row", {
                  "is-selected": g.value?.ids ? g.value.ids.includes(i.id) : g.value?.id === i.id,
                  "is-dragging": m.value === i.id,
                  "drop-above": Z.value?.id === i.id && Z.value.pos === "above",
                  "drop-below": Z.value?.id === i.id && Z.value.pos === "below"
                }]),
                draggable: q.value && !G.value && !i.locked,
                onDragstart: (L) => Gt(L, i.id, i.locked),
                onDragover: (L) => bn(L, i.id),
                onDrop: (L) => gn(L, i.id),
                onDragend: xt
              }, [
                l("button", {
                  type: "button",
                  class: "side-view layer-link",
                  "aria-pressed": g.value?.ids ? g.value.ids.includes(i.id) : g.value?.id === i.id,
                  onClick: (L) => {
                    b(V)?.tool("select"), b(V)?.select(i.id);
                  }
                }, [
                  W(b(Do), {
                    class: "layer-grip",
                    "aria-hidden": "true"
                  }),
                  l("span", null, K(ot(i)), 1)
                ], 8, Hs),
                l("div", qs, [
                  l("button", {
                    type: "button",
                    class: "layer-move-btn",
                    "aria-label": "上移一层",
                    title: "上移一层",
                    disabled: !q.value || G.value || P === 0 || i.locked,
                    onClick: ft((L) => it(i.id, "up"), ["stop"])
                  }, [
                    W(b(Po), { "aria-hidden": "true" })
                  ], 8, Us),
                  l("button", {
                    type: "button",
                    class: "layer-move-btn",
                    "aria-label": "下移一层",
                    title: "下移一层",
                    disabled: !q.value || G.value || P === k.value.length - 1 || i.locked,
                    onClick: ft((L) => it(i.id, "down"), ["stop"])
                  }, [
                    W(b(To), { "aria-hidden": "true" })
                  ], 8, Ys)
                ])
              ], 42, Ks))), 128))
            ])) : (r(), d("div", Ws, [
              t[74] || (t[74] = l("p", null, "当前画面暂无图层", -1)),
              W(b(_e), {
                size: "small",
                onClick: t[9] || (t[9] = (i) => $.value = "library")
              }, {
                default: Se(() => [...t[73] || (t[73] = [
                  _("前往控件库添加", -1)
                ])]),
                _: 1
              })
            ]))
          ], 512), [
            [en, $.value === "layers"]
          ])
        ]),
        l("div", Xs, [
          l("div", Zs, [
            l("button", {
              class: "tool-button",
              type: "button",
              disabled: !q.value || G.value,
              "aria-label": "选择",
              title: "选择",
              "aria-pressed": de.value === "select",
              onClick: t[10] || (t[10] = (i) => b(V)?.tool("select"))
            }, [
              W(b(Oo), { "aria-hidden": "true" }),
              t[75] || (t[75] = l("span", null, "选择", -1))
            ], 8, Js),
            l("button", {
              class: "tool-button",
              type: "button",
              "aria-label": "拖拽",
              title: "拖动画布",
              disabled: !q.value || G.value,
              "aria-pressed": de.value === "pan",
              onClick: t[11] || (t[11] = (i) => b(V)?.tool("pan"))
            }, [
              W(b(Eo), { "aria-hidden": "true" }),
              t[76] || (t[76] = l("span", null, "拖拽", -1))
            ], 8, Bs),
            t[78] || (t[78] = l("span", { class: "tool-divider" }, null, -1)),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "撤销",
              title: "撤销",
              disabled: !q.value || G.value,
              onClick: t[12] || (t[12] = (i) => b(V)?.undo())
            }, [
              W(b(Fo), { "aria-hidden": "true" })
            ], 8, Qs),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "重做",
              title: "重做",
              disabled: !q.value || G.value,
              onClick: t[13] || (t[13] = (i) => b(V)?.redo())
            }, [
              W(b(Vo), { "aria-hidden": "true" })
            ], 8, _s),
            t[79] || (t[79] = l("span", { class: "tool-divider" }, null, -1)),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              title: "显示网格",
              "aria-label": "显示网格",
              "aria-pressed": O.value,
              onClick: t[14] || (t[14] = (i) => O.value = !O.value)
            }, [
              W(b(zo), { "aria-hidden": "true" })
            ], 8, er),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              title: "智能吸附 · 边缘、中心和可见网格（Alt 临时关闭）",
              "aria-label": "智能吸附",
              "aria-pressed": A.value,
              onClick: t[15] || (t[15] = (i) => A.value = !A.value)
            }, [
              W(b(Lo), { "aria-hidden": "true" })
            ], 8, tr),
            t[80] || (t[80] = l("span", { class: "tool-divider" }, null, -1)),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "缩小画布",
              title: "缩小画布",
              disabled: !q.value || G.value || M.value <= 0.025,
              onClick: t[16] || (t[16] = (i) => Zt(-0.25))
            }, [
              W(b(Go), { "aria-hidden": "true" })
            ], 8, nr),
            l("button", {
              class: "tool-button zoom-readout",
              type: "button",
              "aria-label": "重置缩放",
              title: "重置缩放 100%",
              disabled: !q.value || G.value,
              onClick: t[17] || (t[17] = (i) => b(V)?.setZoom(1))
            }, K(Math.round(M.value * 100)) + "% ", 9, lr),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "放大画布",
              title: "放大画布",
              disabled: !q.value || G.value || M.value >= 32,
              onClick: t[18] || (t[18] = (i) => Zt(0.25))
            }, [
              W(b(Ro), { "aria-hidden": "true" })
            ], 8, or),
            l("button", {
              class: "tool-button",
              type: "button",
              "aria-label": "适应窗口",
              title: "适应窗口大小",
              disabled: !q.value || G.value,
              "aria-pressed": T.value,
              onClick: t[19] || (t[19] = (i) => b(V)?.fitToViewport())
            }, [
              W(b(jo), { "aria-hidden": "true" }),
              t[77] || (t[77] = l("span", null, "适应窗口", -1))
            ], 8, ir)
          ]),
          W(b(Xl), {
            spinning: G.value,
            "wrapper-class-name": "draw-spin"
          }, {
            default: Se(() => [
              (r(), ht(Ka, {
                "show-grid": O.value,
                "smart-guides": A.value,
                key: U.value.id,
                ref_key: "canvasComp",
                ref: I,
                class: "drawing-frame"
              }, null, 8, ["show-grid", "smart-guides"]))
            ]),
            _: 1
          }, 8, ["spinning"]),
          l("footer", ar, [
            l("span", sr, [
              l("i", {
                class: St({ active: q.value })
              }, null, 2),
              _(" " + K(q.value ? "画布就绪" : "正在载入画布"), 1)
            ]),
            de.value === "route" ? (r(), d("span", rr, "单击添加折点，双击或回车完成，Esc 取消")) : de.value === "pan" ? (r(), d("span", ur, "按住鼠标拖动画布平移，Esc 返回选择")) : de.value !== "select" ? (r(), d("span", dr, "在画布上放置" + K(b(xn)(de.value) || b(nn)[de.value]), 1)) : R("", !0)
          ])
        ]),
        l("aside", cr, [
          g.value?.editable && g.value.id ? (r(), d("div", vr, [
            (r(), d(Y, null, ve(ye, (i, P) => l("button", {
              id: "inspector-tab-" + P,
              key: i,
              type: "button",
              role: "tab",
              "aria-selected": be.value === i,
              "aria-controls": "inspector-panel-" + P,
              tabindex: be.value === i ? 0 : -1,
              onClick: (L) => be.value = i,
              onKeydown: [
                Yn(ft((L) => Mt(L, P), ["prevent"]), ["left"]),
                Yn(ft((L) => Mt(L, P), ["prevent"]), ["right"])
              ]
            }, K(i), 41, fr)), 64))
          ])) : (r(), d("div", pr, [...t[81] || (t[81] = [
            l("h2", null, "属性配置", -1)
          ])])),
          l("div", {
            ref_key: "inspectorBody",
            ref: Fe,
            class: "inspector-body"
          }, [
            g.value?.editable && g.value.id ? (r(), d(Y, { key: 0 }, [
              _t(l("div", mr, [
                l("div", yr, [
                  l("label", br, K(b(xn)(g.value.type) || b(nn)[g.value.kind]) + "名称", 1),
                  W(b(qe), {
                    id: "control-name",
                    value: H.value.name ?? x.value[g.value.id]?.name,
                    placeholder: b(nn)[g.value.kind],
                    "onUpdate:value": yn
                  }, null, 8, ["value", "placeholder"]),
                  ["text", "button"].includes(g.value.kind) ? (r(), d(Y, { key: 0 }, [
                    l("label", gr, K(g.value.kind === "button" ? "按钮文字" : "文本内容"), 1),
                    W(b(qe), {
                      id: "element-text",
                      value: rt.value,
                      "onUpdate:value": t[20] || (t[20] = (i) => rt.value = i),
                      disabled: G.value,
                      onChange: t[21] || (t[21] = (i) => b(V)?.setText(rt.value))
                    }, null, 8, ["value", "disabled"])
                  ], 64)) : R("", !0),
                  l("section", hr, [
                    t[86] || (t[86] = l("h3", null, "外观", -1)),
                    l("div", xr, [
                      g.value.strokeWidth !== void 0 ? (r(), d(Y, { key: 0 }, [
                        l("label", wr, [
                          t[82] || (t[82] = _(" 描边颜色 ", -1)),
                          l("input", {
                            type: "color",
                            value: g.value.stroke || "#254465",
                            onChange: t[22] || (t[22] = (i) => b(V)?.style("stroke", Pe(i)))
                          }, null, 40, kr)
                        ]),
                        l("label", null, [
                          t[83] || (t[83] = _(" 描边宽度 ", -1)),
                          W(b(qe), {
                            type: "number",
                            min: "0",
                            max: "500",
                            value: g.value.strokeWidth,
                            onChange: t[23] || (t[23] = (i) => b(V)?.style("stroke-width", Pe(i)))
                          }, null, 8, ["value"])
                        ])
                      ], 64)) : R("", !0),
                      l("label", null, [
                        t[84] || (t[84] = _(" 不透明度 ", -1)),
                        W(b(qe), {
                          type: "number",
                          min: "0",
                          max: "1",
                          step: "0.1",
                          value: g.value.opacity,
                          onChange: t[24] || (t[24] = (i) => b(V)?.style("opacity", Pe(i)))
                        }, null, 8, ["value"])
                      ]),
                      ["text", "value", "button", "progress"].includes(g.value.kind) ? (r(), d("label", Sr, [
                        t[85] || (t[85] = _(" 字号 ", -1)),
                        W(b(qe), {
                          type: "number",
                          min: "1",
                          max: "500",
                          value: g.value.fontSize,
                          onChange: t[25] || (t[25] = (i) => b(V)?.style("font-size", Pe(i)))
                        }, null, 8, ["value"])
                      ])) : R("", !0)
                    ])
                  ])
                ]),
                g.value.kind === "pipe" ? (r(), d("div", Cr, [
                  t[89] || (t[89] = l("h3", null, "管道样式", -1)),
                  (r(), d(Y, null, ve(Ne, (i, P) => l("div", {
                    key: P,
                    class: "rule-range"
                  }, [
                    l("label", Mr, [
                      _(K(i), 1),
                      l("input", {
                        type: "color",
                        value: dt.value[P],
                        onInput: (L) => Ke(P, Pe(L))
                      }, null, 40, Ar)
                    ]),
                    l("label", null, [
                      t[87] || (t[87] = _("宽度", -1)),
                      l("input", {
                        class: "native-input",
                        type: "number",
                        min: "1",
                        max: "500",
                        value: dt.value[P + "Width"],
                        onChange: (L) => Ke(P + "Width", +Pe(L))
                      }, null, 40, Ir)
                    ])
                  ])), 64)),
                  l("label", null, [
                    t[88] || (t[88] = _("流体间距", -1)),
                    l("input", {
                      class: "native-input",
                      type: "number",
                      min: "1",
                      max: "500",
                      value: dt.value.contentSpace,
                      onChange: t[26] || (t[26] = (i) => Ke("contentSpace", +Pe(i)))
                    }, null, 40, $r)
                  ])
                ])) : R("", !0),
                l("div", Nr, [
                  t[94] || (t[94] = l("h3", null, "位置与尺寸", -1)),
                  l("div", Dr, [
                    l("div", null, [
                      t[90] || (t[90] = l("label", { for: "geom-x" }, "X", -1)),
                      l("input", {
                        id: "geom-x",
                        class: "native-input",
                        type: "number",
                        step: "any",
                        value: g.value.x ?? "",
                        disabled: G.value || g.value.locked,
                        onChange: t[27] || (t[27] = (i) => $t({ x: Number(Pe(i)) }))
                      }, null, 40, Pr)
                    ]),
                    l("div", null, [
                      t[91] || (t[91] = l("label", { for: "geom-y" }, "Y", -1)),
                      l("input", {
                        id: "geom-y",
                        class: "native-input",
                        type: "number",
                        step: "any",
                        value: g.value.y ?? "",
                        disabled: G.value || g.value.locked,
                        onChange: t[28] || (t[28] = (i) => $t({ y: Number(Pe(i)) }))
                      }, null, 40, Tr)
                    ]),
                    l("div", null, [
                      t[92] || (t[92] = l("label", { for: "geom-w" }, "宽度", -1)),
                      l("input", {
                        id: "geom-w",
                        class: "native-input",
                        type: "number",
                        min: "4",
                        step: "any",
                        value: g.value.width ?? "",
                        disabled: G.value || g.value.locked,
                        onChange: t[29] || (t[29] = (i) => $t({ width: Number(Pe(i)) }))
                      }, null, 40, Or)
                    ]),
                    l("div", null, [
                      t[93] || (t[93] = l("label", { for: "geom-h" }, "高度", -1)),
                      l("input", {
                        id: "geom-h",
                        class: "native-input",
                        type: "number",
                        min: "4",
                        step: "any",
                        value: g.value.height ?? "",
                        disabled: G.value || g.value.locked,
                        onChange: t[30] || (t[30] = (i) => $t({ height: Number(Pe(i)) }))
                      }, null, 40, Er)
                    ])
                  ]),
                  t[95] || (t[95] = l("label", { for: "geom-angle" }, "旋转角度 (°)", -1)),
                  l("input", {
                    id: "geom-angle",
                    class: "native-input",
                    type: "number",
                    step: "any",
                    value: g.value.angle ?? 0,
                    disabled: G.value || g.value.locked,
                    onChange: t[31] || (t[31] = (i) => $t({ angle: Number(Pe(i)) }))
                  }, null, 40, Fr),
                  l("code", Vr, K(g.value.id), 1)
                ])
              ], 512), [
                [en, be.value === "属性"]
              ]),
              _t(l("div", zr, [
                l("div", Lr, [
                  t[124] || (t[124] = l("h3", null, "数据绑定", -1)),
                  $e.value.length || we.value ? (r(), d(Y, { key: 0 }, [
                    t[96] || (t[96] = l("label", { for: "tag-picker" }, "绑定点位", -1)),
                    W(b(Zn), {
                      id: "tag-picker",
                      value: we.value || void 0,
                      "show-search": "",
                      "allow-clear": "",
                      placeholder: $e.value.length ? "固定值或选择点位" : "暂无点位，使用固定值",
                      disabled: G.value,
                      "onUpdate:value": t[32] || (t[32] = (i) => ke(i != null ? String(i) : void 0))
                    }, {
                      default: Se(() => [
                        we.value && !$e.value.some((i) => i.id === we.value) ? (r(), ht(b(Pn), {
                          key: 0,
                          value: we.value
                        }, {
                          default: Se(() => [
                            _(K(we.value), 1)
                          ]),
                          _: 1
                        }, 8, ["value"])) : R("", !0),
                        (r(!0), d(Y, null, ve($e.value, (i) => (r(), ht(b(Pn), {
                          key: i.id,
                          value: i.id
                        }, {
                          default: Se(() => [
                            _(K(i.device) + " / " + K(i.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["value", "placeholder", "disabled"])
                  ], 64)) : R("", !0),
                  !we.value && g.value.kind !== "text" ? (r(), d(Y, { key: 1 }, [
                    t[97] || (t[97] = l("label", { for: "fixed-value" }, "固定值", -1)),
                    W(b(qe), {
                      id: "fixed-value",
                      value: H.value.fixed ?? (H.value.field ? "" : g.value.kind === "bar" ? "60" : g.value.kind === "progress" ? "50" : ["pump", "valve", "lamp", "semaphore"].includes(g.value.kind) ? "1" : ""),
                      placeholder: ne.value ? "留空保持原色" : "输入展示值",
                      "onUpdate:value": t[33] || (t[33] = (i) => oe({ fixed: i }))
                    }, null, 8, ["value", "placeholder"])
                  ], 64)) : R("", !0),
                  we.value ? R("", !0) : (r(), d(Y, { key: 2 }, [
                    Re.value.length || H.value.sourceId ? (r(), d(Y, { key: 0 }, [
                      t[99] || (t[99] = l("label", { for: "data-source" }, "数据来源", -1)),
                      l("select", {
                        id: "data-source",
                        class: "native-select",
                        value: H.value.sourceId ?? "",
                        disabled: G.value,
                        onChange: t[34] || (t[34] = (i) => oe({ sourceId: i.target.value || void 0 }))
                      }, [
                        t[98] || (t[98] = l("option", { value: "" }, "固定值 / 本地字段", -1)),
                        H.value.sourceId && !Re.value.some((i) => i.id === H.value.sourceId) ? (r(), d("option", {
                          key: 0,
                          value: H.value.sourceId
                        }, K(H.value.sourceId), 9, Rr)) : R("", !0),
                        (r(!0), d(Y, null, ve(Re.value, (i) => (r(), d("option", {
                          key: i.id,
                          value: i.id
                        }, K(i.name) + " (" + K(i.id) + ")", 9, jr))), 128))
                      ], 40, Gr)
                    ], 64)) : R("", !0),
                    t[104] || (t[104] = l("label", { for: "field-name" }, "业务数据字段（可选）", -1)),
                    W(zn, {
                      id: "field-name",
                      label: "业务数据字段",
                      value: H.value.field,
                      source: H.value.sourceId,
                      fields: Re.value?.find((i) => i.id === H.value.sourceId)?.sampleFields,
                      onChange: t[35] || (t[35] = (i) => oe({ field: i }))
                    }, null, 8, ["value", "source", "fields"]),
                    g.value.kind !== "text" || H.value.field || H.value.sourceId ? (r(), d("section", Kr, [
                      t[103] || (t[103] = l("h3", null, "数据转换（换算 / 值映射）", -1)),
                      l("div", Hr, [
                        l("div", qr, [
                          l("div", null, [
                            t[100] || (t[100] = l("label", { for: "tb-scale" }, "倍率", -1)),
                            l("input", {
                              id: "tb-scale",
                              class: "native-input",
                              type: "number",
                              step: "any",
                              placeholder: "1",
                              value: H.value.transform?.scale ?? "",
                              disabled: G.value,
                              onChange: t[36] || (t[36] = (i) => Ve({ scale: i.target.value === "" ? void 0 : Number(i.target.value) }))
                            }, null, 40, Ur)
                          ]),
                          l("div", null, [
                            t[101] || (t[101] = l("label", { for: "tb-offset" }, "偏移", -1)),
                            l("input", {
                              id: "tb-offset",
                              class: "native-input",
                              type: "number",
                              step: "any",
                              placeholder: "0",
                              value: H.value.transform?.offset ?? "",
                              disabled: G.value,
                              onChange: t[37] || (t[37] = (i) => Ve({ offset: i.target.value === "" ? void 0 : Number(i.target.value) }))
                            }, null, 40, Yr)
                          ])
                        ]),
                        t[102] || (t[102] = l("label", { for: "tb-valuemap" }, "值映射（每行 原值=目标值）", -1)),
                        l("textarea", {
                          id: "tb-valuemap",
                          class: "native-textarea",
                          rows: "2",
                          placeholder: `RUNNING=1
STOPPED=0`,
                          value: b(jl)(H.value.transform?.valueMap),
                          disabled: G.value,
                          onChange: t[38] || (t[38] = (i) => Ve({ valueMap: b(Rl)(i.target.value) }))
                        }, null, 40, Wr)
                      ])
                    ])) : R("", !0)
                  ], 64)),
                  ne.value && (we.value || H.value.fixed || H.value.field || ["pump", "valve", "lamp"].includes(g.value.kind)) ? (r(), d(Y, { key: 3 }, [
                    t[105] || (t[105] = l("label", { for: "threshold" }, "亮起阈值（大于或等于）", -1)),
                    W(b(qe), {
                      id: "threshold",
                      type: "number",
                      value: H.value.threshold ?? 1,
                      "onUpdate:value": t[39] || (t[39] = (i) => oe({ threshold: Number(i) }))
                    }, null, 8, ["value"]),
                    t[106] || (t[106] = l("p", { class: "inspector-hint" }, "达到阈值时使用填充色，低于阈值时显示灰色。", -1))
                  ], 64)) : R("", !0),
                  g.value.kind === "bar" ? (r(), d(Y, { key: 4 }, [
                    t[107] || (t[107] = l("label", { for: "bar-max" }, "最大值", -1)),
                    W(b(qe), {
                      id: "bar-max",
                      type: "number",
                      min: "1",
                      value: H.value.max ?? 100,
                      onChange: t[40] || (t[40] = (i) => oe({ max: Math.max(1, Number(Pe(i)) || 100) }))
                    }, null, 8, ["value"])
                  ], 64)) : R("", !0),
                  De.value ? (r(), d(Y, { key: 5 }, [
                    De.value.hasTitleText ? (r(), d(Y, { key: 0 }, [
                      t[108] || (t[108] = l("label", { for: "tb-title" }, "面板标题", -1)),
                      W(b(qe), {
                        id: "tb-title",
                        value: H.value.title ?? "",
                        placeholder: De.value.defaultTitle || "",
                        disabled: G.value,
                        "onUpdate:value": t[41] || (t[41] = (i) => oe({ title: i }))
                      }, null, 8, ["value", "placeholder", "disabled"])
                    ], 64)) : R("", !0),
                    !we.value && De.value.modes?.length ? (r(), d(Y, { key: 1 }, [
                      t[110] || (t[110] = l("label", { for: "tb-mode" }, "当前模式", -1)),
                      l("select", {
                        id: "tb-mode",
                        class: "native-select",
                        value: H.value.fixed ?? "",
                        disabled: G.value,
                        onChange: t[42] || (t[42] = (i) => oe({ fixed: i.target.value }))
                      }, [
                        t[109] || (t[109] = l("option", { value: "" }, "默认 (Filter)", -1)),
                        (r(!0), d(Y, null, ve(De.value.modes, (i) => (r(), d("option", {
                          key: i.value,
                          value: i.value
                        }, K(i.label), 9, Zr))), 128))
                      ], 40, Xr)
                    ], 64)) : R("", !0),
                    !we.value && De.value.hasStateSwitch ? (r(), d(Y, { key: 2 }, [
                      t[112] || (t[112] = l("label", { for: "tb-switch" }, "开关状态", -1)),
                      l("select", {
                        id: "tb-switch",
                        class: "native-select",
                        value: H.value.fixed ?? "",
                        disabled: G.value,
                        onChange: t[43] || (t[43] = (i) => oe({ fixed: i.target.value }))
                      }, [
                        t[111] || (t[111] = l("option", { value: "" }, "默认状态", -1)),
                        l("option", Br, K(De.value.stateLabels?.[0] || "开启"), 1),
                        l("option", Qr, K(De.value.stateLabels?.[1] || "关闭"), 1)
                      ], 40, Jr)
                    ], 64)) : R("", !0),
                    De.value.hasPowerSwitch ? (r(), d(Y, { key: 3 }, [
                      t[116] || (t[116] = l("label", { for: "tb-power-fixed" }, "开关状态", -1)),
                      l("select", {
                        id: "tb-power-fixed",
                        class: "native-select",
                        value: H.value.powerFixed ?? "",
                        disabled: G.value,
                        onChange: t[44] || (t[44] = (i) => oe({ powerFixed: i.target.value }))
                      }, [...t[113] || (t[113] = [
                        l("option", { value: "" }, "默认状态", -1),
                        l("option", { value: "1" }, "运行 (开启)", -1),
                        l("option", { value: "0" }, "停止 (关闭)", -1)
                      ])], 40, _r),
                      Re.value.length || H.value.powerSourceId ? (r(), d(Y, { key: 0 }, [
                        t[115] || (t[115] = l("label", { for: "tb-power-source" }, "开关数据源", -1)),
                        l("select", {
                          id: "tb-power-source",
                          class: "native-select",
                          value: H.value.powerSourceId ?? "",
                          disabled: G.value,
                          onChange: t[45] || (t[45] = (i) => oe({ powerSourceId: i.target.value || void 0 }))
                        }, [
                          t[114] || (t[114] = l("option", { value: "" }, "固定值 / 本地字段", -1)),
                          H.value.powerSourceId && !Re.value.some((i) => i.id === H.value.powerSourceId) ? (r(), d("option", {
                            key: 0,
                            value: H.value.powerSourceId
                          }, K(H.value.powerSourceId), 9, tu)) : R("", !0),
                          (r(!0), d(Y, null, ve(Re.value, (i) => (r(), d("option", {
                            key: i.id,
                            value: i.id
                          }, K(i.name) + " (" + K(i.id) + ")", 9, nu))), 128))
                        ], 40, eu)
                      ], 64)) : R("", !0),
                      t[117] || (t[117] = l("label", { for: "tb-power-field" }, "开关业务字段（可选）", -1)),
                      W(zn, {
                        id: "tb-power-field",
                        label: "开关业务字段",
                        value: H.value.powerField,
                        source: H.value.powerSourceId,
                        fields: Re.value?.find((i) => i.id === H.value.powerSourceId)?.sampleFields,
                        onChange: t[46] || (t[46] = (i) => oe({ powerField: i }))
                      }, null, 8, ["value", "source", "fields"])
                    ], 64)) : R("", !0),
                    Qe.value ? (r(), d(Y, { key: 4 }, [
                      t[119] || (t[119] = l("label", { for: "tb-alarm-fixed" }, "告警标志状态", -1)),
                      l("select", {
                        id: "tb-alarm-fixed",
                        class: "native-select",
                        value: H.value.alarmFixed ?? "",
                        disabled: G.value,
                        onChange: t[47] || (t[47] = (i) => oe({ alarmFixed: i.target.value }))
                      }, [...t[118] || (t[118] = [
                        l("option", { value: "" }, "正常（无告警）", -1),
                        l("option", { value: "1" }, "严重告警（红标）", -1),
                        l("option", { value: "warning" }, "警告（黄标）", -1)
                      ])], 40, lu)
                    ], 64)) : R("", !0),
                    De.value.hasLevel ? (r(), d("div", ou, [
                      l("div", null, [
                        t[120] || (t[120] = l("label", { for: "tb-min" }, "量程下限", -1)),
                        W(b(qe), {
                          id: "tb-min",
                          type: "number",
                          value: H.value.min ?? De.value.defaultMin ?? 0,
                          disabled: G.value,
                          "onUpdate:value": t[48] || (t[48] = (i) => oe({ min: i === "" ? void 0 : Number(i) }))
                        }, null, 8, ["value", "disabled"])
                      ]),
                      l("div", null, [
                        t[121] || (t[121] = l("label", { for: "tb-max" }, "量程上限", -1)),
                        W(b(qe), {
                          id: "tb-max",
                          type: "number",
                          value: H.value.max ?? De.value.defaultMax ?? 100,
                          disabled: G.value,
                          "onUpdate:value": t[49] || (t[49] = (i) => oe({ max: i === "" ? void 0 : Number(i) }))
                        }, null, 8, ["value", "disabled"])
                      ])
                    ])) : R("", !0),
                    De.value.hasValueText ? (r(), d("div", iu, [
                      l("div", null, [
                        t[122] || (t[122] = l("label", { for: "tb-unit" }, "单位", -1)),
                        W(b(qe), {
                          id: "tb-unit",
                          value: Ce.value?.unit ?? "",
                          placeholder: De.value.defaultUnit || "默认",
                          disabled: G.value,
                          "onUpdate:value": t[50] || (t[50] = (i) => pt("unit", i))
                        }, null, 8, ["value", "placeholder", "disabled"])
                      ]),
                      l("div", null, [
                        t[123] || (t[123] = l("label", { for: "tb-digits" }, "小数位", -1)),
                        W(b(qe), {
                          id: "tb-digits",
                          type: "number",
                          min: "0",
                          max: "20",
                          value: Ce.value?.fractionDigits ?? "",
                          disabled: G.value,
                          "onUpdate:value": t[51] || (t[51] = (i) => pt("fractionDigits", i))
                        }, null, 8, ["value", "disabled"])
                      ])
                    ])) : R("", !0),
                    Yt.value ? (r(), d("p", au, K(Yt.value), 1)) : R("", !0)
                  ], 64)) : R("", !0)
                ]),
                g.value.kind === "value" && (!At.value?.type || [1, "1", "output", "unit"].includes(At.value.type)) ? (r(), d("div", su, [
                  l("div", ru, [
                    l("div", null, [
                      t[125] || (t[125] = l("label", { for: "unit" }, "单位", -1)),
                      W(b(qe), {
                        id: "unit",
                        value: Ce.value?.unit ?? At.value?.text,
                        disabled: G.value,
                        "onUpdate:value": t[52] || (t[52] = (i) => Ot("text", i))
                      }, null, 8, ["value", "disabled"])
                    ]),
                    l("div", null, [
                      t[126] || (t[126] = l("label", { for: "digits" }, "小数位", -1)),
                      W(b(qe), {
                        id: "digits",
                        type: "number",
                        min: "0",
                        max: "20",
                        value: Ce.value?.fractionDigits ?? At.value?.fractionDigits,
                        disabled: G.value,
                        "onUpdate:value": t[53] || (t[53] = (i) => Ot("fractionDigits", i))
                      }, null, 8, ["value", "disabled"])
                    ])
                  ]),
                  $e.value.length ? (r(), d("section", {
                    key: g.value.id,
                    class: "format-options"
                  }, [
                    t[127] || (t[127] = l("h3", null, "动态单位与小数位", -1)),
                    l("div", uu, [
                      (r(), d(Y, null, ve(Mn, (i) => (r(), d(Y, {
                        key: i.key
                      }, [
                        l("label", {
                          for: i.key
                        }, K(i.label), 9, du),
                        W(b(Zn), {
                          id: i.key,
                          "show-search": "",
                          "allow-clear": "",
                          placeholder: "使用固定设置",
                          value: At.value?.[i.key] || void 0,
                          disabled: G.value,
                          "onUpdate:value": (P) => Ot(i.key, P != null ? String(P) : void 0)
                        }, {
                          default: Se(() => [
                            (r(!0), d(Y, null, ve($e.value, (P) => (r(), ht(b(Pn), {
                              key: P.id,
                              value: P.id
                            }, {
                              default: Se(() => [
                                _(K(P.device) + " / " + K(P.name), 1)
                              ]),
                              _: 2
                            }, 1032, ["value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["id", "value", "disabled", "onUpdate:value"])
                      ], 64))), 64))
                    ])
                  ])) : R("", !0)
                ])) : R("", !0)
              ], 512), [
                [en, be.value === "数据"]
              ]),
              _t(l("div", cu, [
                l("div", vu, [
                  (r(), ht(ra, {
                    key: g.value.id,
                    kind: g.value.kind,
                    type: g.value.type,
                    property: Ce.value || {},
                    tags: $e.value,
                    "data-sources": Re.value,
                    views: je.value,
                    onPatch: Nt
                  }, null, 8, ["kind", "type", "property", "tags", "data-sources", "views"]))
                ]),
                l("div", fu, [
                  t[137] || (t[137] = l("h3", null, "快捷交互", -1)),
                  t[138] || (t[138] = l("label", { for: "click-action" }, "点击控件时", -1)),
                  l("select", {
                    id: "click-action",
                    class: "native-select",
                    value: H.value.action || "none",
                    onChange: t[54] || (t[54] = (i) => oe({ action: i.target.value }))
                  }, [
                    t[128] || (t[128] = l("option", { value: "none" }, "无操作", -1)),
                    t[129] || (t[129] = l("option", { value: "message" }, "弹出提示", -1)),
                    je.value.length ? (r(), d("option", mu, "切换画面")) : R("", !0),
                    t[130] || (t[130] = l("option", { value: "toggle" }, "切换控件显隐", -1))
                  ], 40, pu),
                  H.value.action === "message" ? (r(), d(Y, { key: 0 }, [
                    t[131] || (t[131] = l("label", { for: "click-message" }, "提示内容", -1)),
                    W(b(Zl), {
                      id: "click-message",
                      value: H.value.message,
                      rows: 2,
                      placeholder: "用 {value} 显示当前值",
                      "onUpdate:value": t[55] || (t[55] = (i) => oe({ message: i }))
                    }, null, 8, ["value"])
                  ], 64)) : R("", !0),
                  H.value.action === "navigate" && je.value.length ? (r(), d(Y, { key: 1 }, [
                    t[133] || (t[133] = l("label", { for: "click-view" }, "目标画面", -1)),
                    l("select", {
                      id: "click-view",
                      class: "native-select",
                      value: H.value.destination ?? "",
                      onChange: t[56] || (t[56] = (i) => oe({ destination: i.target.value }))
                    }, [
                      t[132] || (t[132] = l("option", { value: "" }, "请选择画面", -1)),
                      (r(!0), d(Y, null, ve(je.value, (i) => (r(), d("option", {
                        key: i.id,
                        value: i.id
                      }, K(i.name), 9, bu))), 128))
                    ], 40, yu),
                    t[134] || (t[134] = l("p", { class: "inspector-hint" }, "在预览或运行时点击该控件，即可切换到目标画面。", -1))
                  ], 64)) : R("", !0),
                  H.value.action === "toggle" ? (r(), d(Y, { key: 2 }, [
                    t[136] || (t[136] = l("label", { for: "click-target" }, "目标控件", -1)),
                    l("select", {
                      id: "click-target",
                      class: "native-select",
                      value: H.value.target ?? "",
                      onChange: t[57] || (t[57] = (i) => oe({ target: i.target.value }))
                    }, [
                      t[135] || (t[135] = l("option", { value: "" }, "请选择控件", -1)),
                      (r(!0), d(Y, null, ve(D.value.filter((i) => i.id !== g.value?.id), (i) => (r(), d("option", {
                        key: i.id,
                        value: i.id
                      }, K(ot(i)), 9, hu))), 128))
                    ], 40, gu)
                  ], 64)) : R("", !0)
                ])
              ], 512), [
                [en, be.value === "功能"]
              ])
            ], 64)) : (g.value?.count ?? 0) > 1 ? (r(), d("div", xu, [
              t[147] || (t[147] = l("h3", null, "多选操作", -1)),
              l("p", wu, "已选中 " + K(g.value?.count) + " 个控件", 1),
              t[148] || (t[148] = l("label", null, "对齐", -1)),
              l("div", ku, [
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked,
                  onClick: t[58] || (t[58] = (i) => b(V)?.align("left"))
                }, {
                  default: Se(() => [...t[139] || (t[139] = [
                    _("左对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked,
                  onClick: t[59] || (t[59] = (i) => b(V)?.align("center-x"))
                }, {
                  default: Se(() => [...t[140] || (t[140] = [
                    _("水平居中", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked,
                  onClick: t[60] || (t[60] = (i) => b(V)?.align("right"))
                }, {
                  default: Se(() => [...t[141] || (t[141] = [
                    _("右对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked,
                  onClick: t[61] || (t[61] = (i) => b(V)?.align("top"))
                }, {
                  default: Se(() => [...t[142] || (t[142] = [
                    _("顶对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked,
                  onClick: t[62] || (t[62] = (i) => b(V)?.align("center-y"))
                }, {
                  default: Se(() => [...t[143] || (t[143] = [
                    _("垂直居中", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked,
                  onClick: t[63] || (t[63] = (i) => b(V)?.align("bottom"))
                }, {
                  default: Se(() => [...t[144] || (t[144] = [
                    _("底对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ]),
              t[149] || (t[149] = l("label", null, "分布", -1)),
              l("div", Su, [
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked || (g.value?.count ?? 0) < 3,
                  onClick: t[64] || (t[64] = (i) => b(V)?.distribute("horizontal"))
                }, {
                  default: Se(() => [...t[145] || (t[145] = [
                    _(" 水平等距 ", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(_e), {
                  size: "small",
                  disabled: G.value || g.value?.locked || (g.value?.count ?? 0) < 3,
                  onClick: t[65] || (t[65] = (i) => b(V)?.distribute("vertical"))
                }, {
                  default: Se(() => [...t[146] || (t[146] = [
                    _(" 垂直等距 ", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ])) : g.value ? (r(), d("p", Mu, "该旧控件暂不支持配置。")) : (r(), d("p", Cu, "选择画布中的控件以配置属性。")),
            xe.value ? (r(), d("p", Au, "已保留 " + K(xe.value) + " 个旧版控件的配置。", 1)) : R("", !0)
          ], 512)
        ])
      ])) : R("", !0)
    ]));
  }
}), $u = /* @__PURE__ */ dn(Iu, [["__scopeId", "data-v-e290e3a5"]]), Nu = { class: "asce-backdrop" }, Du = { class: "asce-topbar" }, Pu = { class: "asce-brand" }, Tu = ["disabled"], Ou = { class: "asce-brand-icon" }, Eu = { class: "asce-body" }, Uu = {
  __name: "ScadaEditorModal",
  props: {
    node: Object,
    theme: Object,
    screenBg: String,
    sources: { type: Array, default: () => [] },
    variables: { type: Object, default: () => ({}) }
  },
  emits: ["apply", "save", "cancel"],
  setup(a, { emit: c }) {
    const p = a, v = c, C = Math.max(1, Math.round(p.node?.w || 1920)), w = Math.max(1, Math.round(p.node?.h || 1080)), I = re(() => p.screenBg || p.theme?.bg || "#06141f"), M = p.node?.props?.scadaProject?.hmi?.views?.length ? p.node.props.scadaProject : Co(C, w), T = Mo(M), O = re(() => p.sources), A = Be([]), F = Ul(), U = Kl(
      O,
      re(() => p.variables),
      re(() => A.value.length > 0),
      { usedIds: A, request: F.request, transformResponse: F.transformResponse }
    );
    Hl(U, { sources: O }), Ao(T);
    const g = re(() => T.current.value.hmi.views.filter(Fn)), x = (() => {
      const ne = p.node?.props?.scadaViewId;
      if (ne && g.value.some((de) => de.id === ne)) return ne;
      const ue = T.current.value.hmi.layout?.start;
      return ue && g.value.some((de) => de.id === ue) ? ue : g.value[0]?.id || "";
    })(), X = B(x), D = B(!1), k = B(null), m = B(null), Z = {
      token: {
        colorPrimary: "#0f6cbd",
        borderRadius: 6
      }
    };
    function $() {
      return m.value || document.body;
    }
    function te() {
      return {
        scadaProject: T.getSnapshot(),
        scadaViewId: X.value
      };
    }
    function me() {
      v("save", te());
    }
    function ge() {
      D.value || v("apply", te());
    }
    async function H() {
      if (!D.value) {
        D.value = !0;
        try {
          const ne = await k.value?.commitCurrentView?.();
          ne?.id && (X.value = ne.id), v("apply", te());
        } finally {
          D.value = !1;
        }
      }
    }
    return (ne, ue) => (r(), d("div", Nu, [
      l("section", {
        ref_key: "modalRoot",
        ref: m,
        class: "asce-editor aw-scada-scope",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "工业组态编辑器",
        onKeydown: ue[2] || (ue[2] = ft(() => {
        }, ["stop"]))
      }, [
        W(b(Jl), {
          locale: b(Bl),
          theme: Z,
          "get-popup-container": $
        }, {
          default: Se(() => [
            l("header", Du, [
              l("div", Pu, [
                l("button", {
                  type: "button",
                  class: "asce-back-btn",
                  "aria-label": "保存并返回大屏",
                  title: "保存并返回大屏",
                  disabled: D.value,
                  onClick: H
                }, [
                  (r(), ht(Vl(D.value ? b(Ko) : b(qo)), {
                    class: St({ spin: D.value }),
                    size: 18
                  }, null, 8, ["class"]))
                ], 8, Tu),
                l("span", Ou, [
                  W(b(Uo), {
                    size: 20,
                    "stroke-width": 1.6
                  })
                ]),
                l("div", null, [
                  ue[4] || (ue[4] = l("strong", null, [
                    _("SCADA Studio "),
                    l("i", null, "SVG")
                  ], -1)),
                  l("small", null, [
                    ue[3] || (ue[3] = _("组态工作区", -1)),
                    W(b(Ho), { size: 10 }),
                    _(K(a.node?.name || "工业组态"), 1)
                  ])
                ])
              ])
            ]),
            l("div", Eu, [
              W($u, {
                ref_key: "editorRef",
                ref: k,
                "view-id": X.value,
                "component-size": { width: b(C), height: b(w) },
                "panel-style": a.node.style,
                "host-theme": a.theme,
                "screen-bg": I.value,
                onSelectView: ue[0] || (ue[0] = (de) => X.value = de),
                onSourceIds: ue[1] || (ue[1] = (de) => A.value = de),
                onSaved: me,
                onApply: ge
              }, null, 8, ["view-id", "component-size", "panel-style", "host-theme", "screen-bg"])
            ])
          ]),
          _: 1
        }, 8, ["locale"])
      ], 544)
    ]));
  }
};
export {
  Uu as default
};
