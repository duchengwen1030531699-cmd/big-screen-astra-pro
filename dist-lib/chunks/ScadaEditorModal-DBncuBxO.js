import { shallowRef as Be, defineComponent as un, ref as B, watch as ht, openBlock as r, createElementBlock as d, createElementVNode as l, toDisplayString as H, createCommentVNode as j, Fragment as Y, renderList as de, computed as re, createTextVNode as ee, createVNode as W, unref as b, onMounted as ul, onUnmounted as dl, normalizeClass as St, withModifiers as pt, normalizeStyle as on, createBlock as vt, Teleport as Fl, nextTick as wn, withCtx as Se, withDirectives as _t, vShow as en, withKeys as Yn, resolveDynamicComponent as Vl } from "vue";
import { b as dn, e as zl, h as hn, g as Ll, o as Gl, q as Rl, s as jl, v as Kl, w as Hl } from "./ScreenPlayer-DRfxYDa_.js";
import { am as ql, E as Wn, K as Ul } from "./context-BTsW59Bx.js";
import { Input as Ge, Tag as Xn, Button as et, Alert as Yl, Modal as Wl, Spin as Xl, Select as Zn, SelectOption as Pn, Textarea as Zl, ConfigProvider as Jl } from "ant-design-vue";
import Bl from "ant-design-vue/es/locale/zh_CN";
import { u as Ql, r as _l, s as cl, e as st, t as Cn, a as Tn, k as Ye, b as eo, c as to, d as no, m as On, v as at, f as lo, p as En, g as oo, h as Dt, S as Kt, j as io, z as Jn, l as ao, n as kt, o as so, V as ro, q as uo, w as co, x as vo, y as fo, A as po, B as mo, C as yo, i as Fn, E as bo, F as tn, G as go, H as Bn, I as Qn, D as ho, J as _n, K as xn, L as nn, M as ln, N as xo, O as el, P as wo, Q as tl, R as ko, T as So, U as Co, W as Mo, X as Ao } from "./scada-scope-I5VamiIE.js";
import { EyeOutlined as Io, SaveOutlined as $o, SearchOutlined as No, HolderOutlined as Do, ArrowUpOutlined as Po, ArrowDownOutlined as To, SelectOutlined as Oo, DragOutlined as Eo, UndoOutlined as Fo, RedoOutlined as Vo, TableOutlined as zo, AimOutlined as Lo, ZoomOutOutlined as Go, ZoomInOutlined as Ro, FullscreenOutlined as jo } from "@ant-design/icons-vue";
import { L as Ko, g as Ho } from "./editor-Dp8H-WeZ.js";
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
    ht([() => p.source, () => p.id], () => {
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
        }, H(a.value), 9, Qo)) : j("", !0),
        (r(!0), d(Y, null, de(a.fields, (T) => (r(), d("option", {
          key: T,
          value: T
        }, H(T), 9, _o))), 128))
      ], 40, Bo)) : j("", !0),
      a.fields?.length ? (r(), d("button", {
        key: 1,
        type: "button",
        "aria-expanded": C.value,
        onClick: M[0] || (M[0] = (T) => C.value = !C.value)
      }, H(C.value ? "收起手动输入" : "手动输入路径"), 9, ei)) : j("", !0),
      C.value || !a.fields?.length ? (r(), d("input", {
        key: 2,
        id: a.fields?.length ? a.id + "-manual" : a.id,
        class: "native-input",
        "aria-label": a.label + "手动输入",
        value: a.value || "",
        placeholder: "例如 devices[id=P01].rpm",
        onInput: M[1] || (M[1] = (T) => v("change", T.target.value.trim()))
      }, null, 40, ti)) : j("", !0),
      a.source && !a.fields?.length ? (r(), d("small", ni, "可手动填写，或在数据源中测试并识别字段。")) : j("", !0)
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
    function h(D, k) {
      const m = [...M.value];
      k.action === "onSetValue" && (k.action = "studioSet"), k.action === "onToggleValue" && (k.action = "studioToggle"), m[D] = { ...m[D], ...k }, Ye(m[D].type) === "onLoad" && Ye(m[D].action) === "onpage" && (m[D] = { ...m[D], action: "emit", actparam: "" }), C("patch", { events: m });
    }
    function X() {
      const D = [...w.value];
      v.kind === "value" && !D.length && D.push({ type: 1 }), D.push({ type: "range", min: 0, max: 100, color: "#16a37c" }), C("patch", { ranges: D });
    }
    return (D, k) => (r(), d("div", ii, [
      l("section", ai, [
        k[8] || (k[8] = l("h3", null, "位掩码", -1)),
        l("label", null, [
          k[7] || (k[7] = ee("按位与，0 表示原值", -1)),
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
            }, H(a.property.alarmId), 9, ci)) : j("", !0),
            (r(!0), d(Y, null, de(a.tags, (m) => (r(), d("option", {
              key: m.id,
              value: m.id
            }, H(m.device) + " / " + H(m.name), 9, vi))), 128))
          ], 40, di)) : j("", !0),
          a.property.alarmId ? j("", !0) : (r(), d(Y, { key: 1 }, [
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
                }, H(a.property.alarmSourceId), 9, pi)) : j("", !0),
                (r(!0), d(Y, null, de(a.dataSources, (m) => (r(), d("option", {
                  key: m.id,
                  value: m.id
                }, H(m.name) + " (" + H(m.id) + ")", 9, mi))), 128))
              ], 40, fi)
            ], 64)) : j("", !0),
            W(zn, {
              id: "alarm-field",
              label: "报警业务字段",
              value: a.property.alarmField,
              source: a.property.alarmSourceId,
              fields: a.dataSources?.find((m) => m.id === a.property.alarmSourceId)?.sampleFields,
              onChange: k[3] || (k[3] = (m) => C("patch", { alarmField: m }))
            }, null, 8, ["value", "source", "fields"])
          ], 64)),
          b(Cn)(v.type)?.hasAlarmBadges ? (r(), d("small", yi, "0 正常，1/true 显示红色严重告警标志，2/warning 显示黄色警告标志。")) : j("", !0),
          l("label", bi, [
            k[12] || (k[12] = ee("报警颜色", -1)),
            l("input", {
              type: "color",
              value: a.property.alarmColor || "#dc2626",
              onInput: k[4] || (k[4] = (m) => C("patch", { alarmColor: F(m) }))
            }, null, 40, gi)
          ])
        ])
      ]),
      l("h3", null, [
        k[14] || (k[14] = ee(" 数值区间 ", -1)),
        l("button", {
          type: "button",
          class: "link-btn",
          onClick: X
        }, "添加区间")
      ]),
      (r(!0), d(Y, null, de(w.value, (m, Z) => (r(), d(Y, { key: Z }, [
        m && (m.min != null || m.max != null) ? (r(), d("div", hi, [
          l("div", xi, [
            l("label", null, [
              k[15] || (k[15] = ee("下限", -1)),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.min,
                onChange: ($) => U(Z, { min: +F($) })
              }, null, 40, wi)
            ]),
            l("label", null, [
              k[16] || (k[16] = ee("上限", -1)),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.max,
                onChange: ($) => U(Z, { max: +F($) })
              }, null, 40, ki)
            ]),
            l("label", Si, [
              ee(H(a.kind === "pipe" ? "管体" : "填充"), 1),
              l("input", {
                type: "color",
                value: m.color || "#16a37c",
                onInput: ($) => U(Z, { color: F($) })
              }, null, 40, Ci)
            ]),
            l("label", Mi, [
              ee(H(a.kind === "pipe" ? "流体" : "描边"), 1),
              l("input", {
                type: "color",
                value: m.stroke || "#254465",
                onInput: ($) => U(Z, { stroke: F($) })
              }, null, 40, Ai)
            ])
          ]),
          a.kind === "progress" ? (r(), d("label", Ii, [
            k[17] || (k[17] = ee("单位", -1)),
            l("input", {
              class: "native-input",
              value: m.text,
              onInput: ($) => U(Z, { text: F($) })
            }, null, 40, $i)
          ])) : j("", !0),
          Number(m.min) > Number(m.max) ? (r(), d("small", Ni, "下限应小于或等于上限")) : j("", !0),
          l("button", {
            type: "button",
            class: "danger-link",
            onClick: ($) => C("patch", { ranges: w.value.filter((ne, fe) => Z !== fe) })
          }, "移除区间", 8, Di)
        ])) : j("", !0)
      ], 64))), 128)),
      l("h3", null, [
        k[18] || (k[18] = ee(" 动态效果 ", -1)),
        l("button", {
          type: "button",
          class: "link-btn",
          onClick: k[5] || (k[5] = (m) => g(I.value.length, { type: "clockwise", range: { min: 1, max: 100 } }))
        }, "添加效果")
      ]),
      (r(!0), d(Y, null, de(I.value, (m, Z) => (r(), d("div", {
        key: Z,
        class: "rule"
      }, [
        m && Object.hasOwn(b(Tn), b(Ye)(m.type)) ? (r(), d(Y, { key: 0 }, [
          l("select", {
            class: "native-select",
            "aria-label": "效果类型",
            value: b(Ye)(m.type),
            onChange: ($) => g(Z, { type: F($), options: F($) === "blink" ? { fillA: "#16a37c", fillB: "#e05244" } : {} })
          }, [
            (r(!0), d(Y, null, de(T.value, ($, ne) => (r(), d("option", {
              key: ne,
              value: ne
            }, H($), 9, Ti))), 128))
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
            }, H(m.variableId), 9, Ei)) : j("", !0),
            (r(!0), d(Y, null, de(a.tags, ($) => (r(), d("option", {
              key: $.id,
              value: $.id
            }, H($.device) + " / " + H($.name), 9, Fi))), 128))
          ], 40, Oi)) : j("", !0),
          !m.variableId || m.followControl ? (r(), d("input", {
            key: 1,
            class: "native-input",
            "aria-label": "效果业务字段",
            value: m.field,
            placeholder: "默认跟随控件数据",
            onInput: ($) => g(Z, { field: F($).trim(), followControl: !F($).trim(), variableId: void 0 })
          }, null, 40, Vi)) : j("", !0),
          b(Ye)(m.type) !== "moveByTags" ? (r(), d("div", zi, [
            (r(), d(Y, null, de(["min", "max"], ($) => l("label", { key: $ }, [
              ee(H($ === "min" ? "触发下限" : "触发上限") + " ", 1),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.range?.[$],
                onChange: (ne) => g(Z, { range: { ...m.range, [$]: +F(ne) } })
              }, null, 40, Li)
            ])), 64))
          ])) : j("", !0),
          b(Ye)(m.type) === "moveByTags" ? (r(), d("select", {
            key: 3,
            class: "native-select",
            "aria-label": "移动方向",
            value: m.options?.axis ?? "x",
            onChange: ($) => g(Z, { options: { ...m.options, axis: F($) } })
          }, [...k[20] || (k[20] = [
            l("option", { value: "x" }, "水平", -1),
            l("option", { value: "y" }, "垂直", -1)
          ])], 40, Gi)) : j("", !0),
          b(Ye)(m.type) === "blink" ? (r(), d("div", Ri, [
            (r(), d(Y, null, de(A, ($, ne) => l("label", {
              key: ne,
              class: "color-line"
            }, [
              ee(H($) + " ", 1),
              l("input", {
                type: "color",
                value: m.options?.[ne] || "#254465",
                onInput: (fe) => g(Z, { options: { ...m.options, [ne]: F(fe) } })
              }, null, 40, ji)
            ])), 64))
          ])) : j("", !0),
          l("div", Ki, [
            (r(!0), d(Y, null, de(O[b(Ye)(m.type)], ([$, ne], fe) => (r(), d("label", { key: fe }, [
              ee(H($) + " ", 1),
              l("input", {
                class: "native-input",
                type: "number",
                value: m.options?.[fe] ?? ne,
                onChange: (ye) => g(Z, { options: { ...m.options, [fe]: +F(ye) } })
              }, null, 40, Hi)
            ]))), 128)),
            l("label", null, [
              k[21] || (k[21] = ee("效果位掩码", -1)),
              l("input", {
                class: "native-input",
                type: "number",
                min: "0",
                value: m.bitmask || 0,
                onChange: ($) => g(Z, { bitmask: +F($) })
              }, null, 40, qi)
            ])
          ])
        ], 64)) : (r(), d("small", Ui, "保留旧效果 " + H(m?.type), 1)),
        l("button", {
          type: "button",
          class: "danger-link",
          onClick: ($) => C("patch", { actions: I.value.filter((ne, fe) => Z !== fe) })
        }, "移除效果", 8, Yi)
      ]))), 128)),
      l("h3", null, [
        k[22] || (k[22] = ee(" 事件 ", -1)),
        l("button", {
          type: "button",
          class: "link-btn",
          onClick: k[6] || (k[6] = (m) => h(M.value.length, { type: "click", action: a.views.length ? "onpage" : "message" }))
        }, "添加事件")
      ]),
      (r(!0), d(Y, null, de(M.value, (m, Z) => (r(), d("div", {
        key: Z,
        class: "rule"
      }, [
        b(eo)(m) ? (r(), d(Y, { key: 0 }, [
          l("select", {
            class: "native-select",
            "aria-label": "触发事件",
            value: b(Ye)(m.type),
            onChange: ($) => h(Z, { type: F($) })
          }, [
            (r(!0), d(Y, null, de(b(to), ($, ne) => (r(), d("option", {
              key: ne,
              value: ne
            }, H($), 9, Xi))), 128))
          ], 40, Wi),
          l("select", {
            class: "native-select",
            "aria-label": "事件动作",
            value: b(Ye)(m.action),
            onChange: ($) => h(Z, { action: F($), actparam: "", actoptions: {} })
          }, [
            (r(!0), d(Y, null, de(b(no), ($, ne) => (r(), d("option", {
              key: ne,
              disabled: b(Ye)(m.type) === "onLoad" && ne === "onpage" || !a.views.length && p.includes(ne),
              value: ne
            }, H($), 9, Ji))), 128))
          ], 40, Zi),
          a.views.length ? j("", !0) : (r(), d("small", Bi, "当前组件为单画面模式，暂无可跳转的其他画面。")),
          p.includes(b(Ye)(m.action)) ? (r(), d("select", {
            key: 1,
            disabled: !a.views.length,
            class: "native-select",
            "aria-label": "事件目标画面",
            value: m.actparam || "",
            onChange: ($) => h(Z, { actparam: F($) })
          }, [
            l("option", _i, H(a.views.length ? "请选择画面" : "暂无其他画面"), 1),
            (r(!0), d(Y, null, de(a.views, ($) => (r(), d("option", {
              key: $.id,
              value: $.id
            }, H($.name), 9, ea))), 128))
          ], 40, Qi)) : (r(), d(Y, { key: 2 }, [
            ["onSetValue", "onToggleValue"].includes(b(Ye)(m.action)) ? (r(), d("label", ta, [
              k[23] || (k[23] = ee(" 本地字段 ", -1)),
              l("input", {
                class: "native-input",
                value: m.actoptions?.field ?? m.actoptions?.variable?.variableId ?? m.actoptions?.variableId,
                placeholder: "默认使用当前字段",
                onInput: ($) => h(Z, { actoptions: { ...m.actoptions, field: F($).trim() } })
              }, null, 40, na)
            ])) : j("", !0),
            ["onToggleValue", "onclose"].includes(b(Ye)(m.action)) ? j("", !0) : (r(), d("label", la, [
              ee(H(b(Ye)(m.action) === "message" ? "消息（支持 {value}）" : b(Ye)(m.action) === "emit" ? "业务事件名" : "设置值") + " ", 1),
              l("input", {
                class: "native-input",
                value: m.actparam,
                onInput: ($) => h(Z, { actparam: F($) })
              }, null, 40, oa)
            ]))
          ], 64))
        ], 64)) : (r(), d("small", ia, "保留旧事件 " + H(m?.action) + "，不执行", 1)),
        l("button", {
          type: "button",
          class: "danger-link",
          onClick: ($) => C("patch", { events: M.value.filter((ne, fe) => Z !== fe) })
        }, "移除事件", 8, aa)
      ]))), 128))
    ]));
  }
}), ra = /* @__PURE__ */ dn(sa, [["__scopeId", "data-v-f5ce6dfe"]]), ua = /* @__PURE__ */ new Set(["rect", "circle", "ellipse", "line", "text"]);
function te(a, c = 2) {
  const p = 10 ** c, v = Math.round(a * p) / p;
  return Object.is(v, -0) ? 0 : v;
}
function Re(a, c, p) {
  return !p || !Number.isFinite(c) || c <= 0 ? a : Math.round(a / c) * c;
}
function nl(a, c, p) {
  const v = a.getScreenCTM();
  return v ? new DOMPoint(c, p).matrixTransform(v.inverse()) : null;
}
function ft(a) {
  const p = a.transform?.baseVal;
  if (!p || p.numberOfItems === 0) return new DOMMatrix();
  const v = p.consolidate();
  return v ? DOMMatrix.fromMatrix(v.matrix) : new DOMMatrix();
}
function da(a) {
  const c = (p, v) => Math.abs(p - v) < 1e-5;
  return c(a.a, 1) && c(a.b, 0) && c(a.c, 0) && c(a.d, 1) ? c(a.e, 0) && c(a.f, 0) ? "" : `translate(${te(a.e)} ${te(a.f)})` : `matrix(${[a.a, a.b, a.c, a.d, a.e, a.f].map((p) => te(p, 8)).join(" ")})`;
}
function Tt(a, c) {
  const p = da(c);
  p ? a.setAttribute("transform", p) : a.removeAttribute("transform");
}
function ml(a, c) {
  const p = c.getScreenCTM(), v = a.getScreenCTM();
  return !p || !v ? ft(a) : DOMMatrix.fromMatrix(p.inverse().multiply(v));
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
      a.setAttribute("x", String(te((w.x ?? 0) + T.dx))), a.setAttribute("y", String(te((w.y ?? 0) + T.dy)));
      return;
    }
    if (a.localName === "circle" || a.localName === "ellipse") {
      a.setAttribute("cx", String(te((w.cx ?? 0) + T.dx))), a.setAttribute("cy", String(te((w.cy ?? 0) + T.dy)));
      return;
    }
    if (a.localName === "line") {
      a.setAttribute("x1", String(te((w.x1 ?? 0) + T.dx))), a.setAttribute("y1", String(te((w.y1 ?? 0) + T.dy))), a.setAttribute("x2", String(te((w.x2 ?? 0) + T.dx))), a.setAttribute("y2", String(te((w.y2 ?? 0) + T.dy)));
      return;
    }
  }
  const I = ol(p, v, a, c), M = new DOMMatrix().translate(I.dx, I.dy).multiply(C);
  Tt(a, M);
}
function Pt(a, c, p, v) {
  Sn(a, c, p, v, ft(a), kn(a));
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
  const T = Ut(a, c), O = T.multiply(p), A = T.inverse(), F = v.map((h) => {
    const X = new DOMPoint(h.x, h.y).matrixTransform(O);
    return new DOMPoint(C + (X.x - C) * I, w + (X.y - w) * M).matrixTransform(A);
  }), U = F[0], g = F.map((h, X) => X === 0 ? "M0 0" : `L${te(h.x - U.x)} ${te(h.y - U.y)}`).join(" ");
  a.querySelectorAll("path").forEach((h) => h.setAttribute("d", g)), Tt(a, new DOMMatrix().translate(te(U.x), te(U.y)));
}
function gl(a, c, p, v, C, w, I) {
  let T = c.x, O = c.y, A = c.x + c.width, F = c.y + c.height;
  const U = a.includes("w"), g = a.includes("e"), h = a.includes("n"), X = a.includes("s");
  if (U) {
    const ye = Re(c.x + p, w, C);
    T = Math.min(ye, A - (c.width >= 4 ? 4 : 0));
  }
  if (g) {
    const ye = Re(c.x + c.width + p, w, C);
    A = Math.max(ye, T + (c.width >= 4 ? 4 : 0));
  }
  if (h) {
    const ye = Re(c.y + v, w, C);
    O = Math.min(ye, F - (c.height >= 4 ? 4 : 0));
  }
  if (X) {
    const ye = Re(c.y + c.height + v, w, C);
    F = Math.max(ye, O + (c.height >= 4 ? 4 : 0));
  }
  let D = A - T, k = F - O, m = null;
  if (I && c.width > 0.5 && c.height > 0.5) {
    const ye = D / c.width, L = k / c.height;
    let Q = (U || g) && (h || X) ? Math.abs(ye - 1) >= Math.abs(L - 1) ? ye : L : U || g ? ye : L;
    if (Q = Math.max(Q, 4 / c.width, 4 / c.height), m = Q, D = c.width * Q, k = c.height * Q, U)
      A = c.x + c.width, T = A - D;
    else if (g)
      T = c.x, A = T + D;
    else {
      const be = c.x + c.width / 2;
      T = be - D / 2, A = be + D / 2;
    }
    if (h)
      F = c.y + c.height, O = F - k;
    else if (X)
      O = c.y, F = O + k;
    else {
      const be = c.y + c.height / 2;
      O = be - k / 2, F = be + k / 2;
    }
  }
  const Z = m ?? ((U || g) && c.width > 0.5 ? D / c.width : 1), $ = m ?? ((h || X) && c.height > 0.5 ? k / c.height : 1), ne = U ? c.x + c.width : g ? c.x : c.x + c.width / 2, fe = h ? c.y + c.height : X ? c.y : c.y + c.height / 2;
  return { left: T, top: O, nw: D, nh: k, sx: Z, sy: $, ax: ne, ay: fe, movesE: g, movesS: X, minSize: 4 };
}
function al(a, c, p, v, C, w, I, M, T, O, A = !1, F, U = 0) {
  const { left: g, top: h, nw: X, nh: D, sx: k, sy: m, ax: Z, ay: $, movesE: ne, movesS: fe, minSize: ye } = gl(
    p,
    v,
    I,
    M,
    T,
    O,
    A
  );
  if (U) {
    const ke = v.x + v.width / 2, q = v.y + v.height / 2, Ce = new DOMMatrix().translate(ke, q).rotate(U).translate(-ke, -q), R = Ut(a, c), je = R.multiply(C), Ae = Ce.translate(Z, $).scale(k, m).translate(-Z, -$).multiply(Ce.inverse()).multiply(je);
    if (F) {
      const tt = je.inverse().multiply(Ae), ut = F.map(($e) => tt.transformPoint($e)).map(($e, ue) => (ue ? "L" : "M") + te($e.x) + " " + te($e.y)).join(" ");
      a.querySelectorAll("path").forEach(($e) => $e.setAttribute("d", ut));
    } else
      Tt(a, R.inverse().multiply(Ae));
    return;
  }
  if (F) {
    bl(a, c, C, F, Z, $, k, m);
    return;
  }
  if (Gn(a) && a.localName !== "text") {
    if (a.localName === "rect") {
      a.setAttribute("x", String(te(g))), a.setAttribute("y", String(te(h))), a.setAttribute("width", String(te(Math.max(ye, X)))), a.setAttribute("height", String(te(Math.max(ye, D))));
      return;
    }
    if (a.localName === "circle") {
      const ke = Math.max(2, Math.min(X, D) / 2);
      a.setAttribute("cx", String(te(g + X / 2))), a.setAttribute("cy", String(te(h + D / 2))), a.setAttribute("r", String(te(ke)));
      return;
    }
    if (a.localName === "ellipse") {
      a.setAttribute("cx", String(te(g + X / 2))), a.setAttribute("cy", String(te(h + D / 2))), a.setAttribute("rx", String(te(Math.max(2, X / 2)))), a.setAttribute("ry", String(te(Math.max(2, D / 2))));
      return;
    }
    if (a.localName === "line") {
      const ke = (Ce) => v.width > 0.5 ? g + (Ce - v.x) / v.width * X : g + (ne ? X : 0), q = (Ce) => v.height > 0.5 ? h + (Ce - v.y) / v.height * D : h + (fe ? D : 0);
      a.setAttribute("x1", String(te(ke(w.x1 ?? v.x)))), a.setAttribute("y1", String(te(q(w.y1 ?? v.y)))), a.setAttribute("x2", String(te(ke(w.x2 ?? v.x + v.width)))), a.setAttribute("y2", String(te(q(w.y2 ?? v.y + v.height))));
      return;
    }
  }
  const L = Ut(a, c).inverse(), Q = new DOMPoint(Z, $).matrixTransform(L), be = new DOMMatrix().translate(Q.x, Q.y).scale(k, m).translate(-Q.x, -Q.y).multiply(C);
  Tt(a, be);
}
function pa(a, c, p, v, C, w, I, M, T = !1) {
  const { sx: O, sy: A, ax: F, ay: U } = gl(p, v, C, w, I, M, T);
  for (const g of a) {
    const { element: h, startBox: X, startMatrix: D, startAttrs: k, startPathPoints: m } = g;
    if (m) {
      bl(h, c, D, m, F, U, O, A);
      continue;
    }
    if (Gn(h) && h.localName !== "text") {
      const fe = F + (X.x - F) * O, ye = U + (X.y - U) * A, L = Math.max(2, X.width * O), Q = Math.max(2, X.height * A);
      if (h.localName === "rect") {
        h.setAttribute("x", String(te(fe))), h.setAttribute("y", String(te(ye))), h.setAttribute("width", String(te(L))), h.setAttribute("height", String(te(Q)));
        continue;
      }
      if (h.localName === "circle") {
        h.setAttribute("cx", String(te(fe + L / 2))), h.setAttribute("cy", String(te(ye + Q / 2))), h.setAttribute("r", String(te(Math.max(2, Math.min(L, Q) / 2))));
        continue;
      }
      if (h.localName === "ellipse") {
        h.setAttribute("cx", String(te(fe + L / 2))), h.setAttribute("cy", String(te(ye + Q / 2))), h.setAttribute("rx", String(te(Math.max(2, L / 2)))), h.setAttribute("ry", String(te(Math.max(2, Q / 2))));
        continue;
      }
      if (h.localName === "line") {
        h.setAttribute("x1", String(te(F + ((k.x1 ?? X.x) - F) * O))), h.setAttribute("y1", String(te(U + ((k.y1 ?? X.y) - U) * A))), h.setAttribute("x2", String(te(F + ((k.x2 ?? X.x + X.width) - F) * O))), h.setAttribute("y2", String(te(U + ((k.y2 ?? X.y + X.height) - U) * A)));
        continue;
      }
    }
    const Z = Ut(h, c).inverse(), $ = new DOMPoint(F, U).matrixTransform(Z), ne = new DOMMatrix().translate($.x, $.y).scale(O, A).translate(-$.x, -$.y).multiply(D);
    Tt(h, ne);
  }
}
function sl(a) {
  const c = ft(a);
  let p = te(Math.atan2(c.b, c.a) * 180 / Math.PI, 1);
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
    const h = B(1), X = B(!0), D = B(!1), k = B(20), m = B(0), Z = B(0), $ = B(0), ne = B(0), fe = re(() => $.value / 2 + m.value - F.value * h.value / 2), ye = re(() => ne.value / 2 + Z.value - U.value * h.value / 2), L = re(() => ({
      ...ql(h.value, !0),
      backgroundPosition: `${fe.value}px ${ye.value}px`
    })), Q = B("select"), be = B(!1), ke = B(!1), q = B([]), Ce = B(!1), R = B(!1), je = B(!1), Ae = B(!1), tt = B(!1), rt = B([]), ut = B(0), $e = Be(null), ue = Be(null), Ct = Be([]), Xe = Be(null);
    let Ke = !1, We = [], He = -1, he, xe, Me;
    const dt = Be([]);
    let Ne, qe, pe, me;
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
      const f = Dt(e), s = n.fixed !== void 0 && n.fixed !== "", S = s ? hn(n.fixed, n.transform) : void 0, y = s ? o?.bitmask ? On(S, o.bitmask) : S : void 0, E = Number(y), _ = Array.isArray(o?.ranges) ? o.ranges.filter((z) => z && (z.min != null || z.max != null)) : [], J = _.filter((z) => Number.isFinite(E) && E >= Number(z.min ?? -1 / 0) && E <= Number(z.max ?? 1 / 0)).at(-1), N = o?.alarmField && Number(On(n.alarmFixed)), K = N ? at(o?.alarmColor) || "#dc2626" : at(J?.color), le = at(J?.stroke), Te = Cn(e.getAttribute("type") ?? void 0);
      if (!Te && !s && !N) return null;
      if (Te) {
        const z = ao(e, Te.id);
        if (!z) return null;
        const ae = Array.isArray(o?.ranges) ? o.ranges[0] : void 0, ve = o?.unit ?? ([1, "1", "output", "unit"].includes(ae?.type ?? "") ? ae?.text : void 0), Oe = o?.fractionDigits ?? ae?.fractionDigits, Ie = n.powerFixed !== void 0 && n.powerFixed !== "", Ee = {
          raw: y,
          power: Ie ? hn(n.powerFixed, n.powerTransform) : void 0,
          alarm: n.alarmFixed ?? void 0,
          alarmColor: at(o?.alarmColor),
          rangeColor: K,
          title: n.title,
          min: n.min,
          max: n.max,
          unit: ve != null && ve !== "" ? String(ve) : void 0,
          digits: Oe,
          color: K,
          stroke: le
        }, Ue = {
          el: e,
          signature: u,
          tbDriver: z,
          tbCtx: Ee,
          restoreDom: () => z.restoreDom(),
          applyDom: () => z.update(Ue.tbCtx),
          dispose: () => z.dispose()
        };
        return Ue;
      }
      if (f === "value" || f === "text" && n.sourceId && n.field) {
        const z = e.localName === "text" ? e : e.querySelector("text");
        if (!z) return null;
        const ae = Array.from(z.childNodes), ve = z instanceof SVGElement ? z.style.getPropertyValue("fill") : "", Oe = At(y, o), Ie = () => {
          z.textContent = Oe, z instanceof SVGElement && (z.style.fill = K || ve);
        }, Ee = () => {
          z.replaceChildren(...ae), z instanceof SVGElement && (z.style.fill = ve);
        };
        return { el: e, signature: u, restoreDom: Ee, applyDom: Ie, dispose: Ee };
      }
      if (f === "progress") {
        const z = e.querySelector('[id^="A-GXP_"]') ?? e.firstElementChild, ae = kt(e, "progress"), ve = e.querySelector('[id^="V-GXP_"]') ?? e.querySelector("text");
        if (!z || !ae) return null;
        const Oe = ae.getAttribute("height") ?? "", Ie = ae.getAttribute("y") ?? "", Ee = ae instanceof SVGElement ? ae.style.getPropertyValue("fill") : "", Ue = ae instanceof SVGElement ? ae.style.getPropertyValue("stroke") : "", ze = ve?.textContent ?? "", Le = ve?.getAttribute("y") ?? "", jt = _.length ? Math.min(..._.map((Dn) => Number(Dn.min ?? 0))) : 0, Bt = _.length ? Math.max(..._.map((Dn) => Number(Dn.max ?? 100))) : 100, Nn = !Number.isFinite(E) || jt === Bt ? 0 : Math.max(0, Math.min(1, (E - jt) / (Bt - jt))), Qt = Number(z.getAttribute("height")) || 128, Je = Number(z.getAttribute("y")) || 0, Kn = Qt * Nn, Hn = Je + Qt - Kn, qn = J?.text ?? _[0]?.text, El = () => {
          ae.setAttribute("height", String(Kn)), ae.setAttribute("y", String(Hn)), ae instanceof SVGElement && (ae.style.fill = K || Ee, ae.style.stroke = le || Ue), ve && (ve.textContent = Number.isFinite(E) ? String(E) + (qn ? " " + qn : "") : "—", ve.localName === "text" && ve.setAttribute("y", String(Math.max(Hn + 5, Je + 12))));
        }, Un = () => {
          ae.setAttribute("height", Oe), ae.setAttribute("y", Ie), ae instanceof SVGElement && (ae.style.fill = Ee, ae.style.stroke = Ue), ve && (ve.textContent = ze, ve.setAttribute("y", Le));
        };
        return { el: e, signature: u, restoreDom: Un, applyDom: El, dispose: Un };
      }
      if (f === "bar") {
        const z = kt(e, "bar");
        if (!z) return null;
        const ae = z.getAttribute("width") ?? "", ve = z instanceof SVGElement ? z.style.getPropertyValue("fill") : "", Oe = Number(e.firstElementChild?.getAttribute("width")) || 180, Ie = Math.max(0, Math.min(1, E / (n.max || 100))), Ee = String(Number.isFinite(Ie) ? Oe * Ie : 0), Ue = () => {
          z.setAttribute("width", Ee), z instanceof SVGElement && (z.style.fill = K || ve);
        }, ze = () => {
          z.setAttribute("width", ae), z instanceof SVGElement && (z.style.fill = ve);
        };
        return { el: e, signature: u, restoreDom: ze, applyDom: Ue, dispose: ze };
      }
      if (f === "semaphore") {
        const z = kt(e, "semaphore");
        if (!(z instanceof SVGElement)) return null;
        const ae = z.style.getPropertyValue("fill"), ve = z.style.getPropertyValue("stroke"), Oe = () => {
          z.style.fill = K || ae, z.style.stroke = le || ve;
        }, Ie = () => {
          z.style.fill = ae, z.style.stroke = ve;
        };
        return { el: e, signature: u, restoreDom: Ie, applyDom: Oe, dispose: Ie };
      }
      if (["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(f)) {
        const z = kt(e, f);
        if (!(z instanceof SVGElement)) return null;
        const ae = z.style.getPropertyValue("fill"), ve = z.style.getPropertyValue("stroke"), Oe = y === "true" ? 1 : y === "false" ? 0 : Number(y), Ie = K || (!Number.isFinite(Oe) || Oe < (n.threshold ?? 1) ? "#9baabd" : ae), Ee = () => {
          z.style.fill = Ie, z.style.stroke = le || ve;
        }, Ue = () => {
          z.style.fill = ae, z.style.stroke = ve;
        };
        return { el: e, signature: u, restoreDom: Ue, applyDom: Ee, dispose: Ue };
      }
      if (f === "symbol") {
        const z = kt(e, f);
        if (!(z instanceof SVGElement)) return null;
        const ae = (e.getAttribute("fill") ?? "").trim().toLowerCase(), ve = (e.getAttribute("stroke") ?? "").trim();
        if (ae === "none" && !!ve) {
          const Le = z.style.getPropertyValue("stroke"), jt = Array.from(e.querySelectorAll("path, rect, circle, ellipse, polygon, polyline, text")).filter((Je) => Je instanceof SVGElement && (Je.getAttribute("fill") ?? "").trim().toLowerCase() === ve.toLowerCase()).map((Je) => ({ node: Je, origFill: Je.style.getPropertyValue("fill") })), Bt = le || K, Nn = () => {
            z.style.stroke = Bt || Le;
            for (const Je of jt) Je.node.style.fill = Bt || Je.origFill;
          }, Qt = () => {
            z.style.stroke = Le;
            for (const Je of jt) Je.node.style.fill = Je.origFill;
          };
          return { el: e, signature: u, restoreDom: Qt, applyDom: Nn, dispose: Qt };
        }
        const Ie = z.style.getPropertyValue("fill"), Ee = z.style.getPropertyValue("stroke"), Ue = () => {
          z.style.fill = K || Ie, z.style.stroke = le || Ee;
        }, ze = () => {
          z.style.fill = Ie, z.style.stroke = Ee;
        };
        return { el: e, signature: u, restoreDom: ze, applyDom: Ue, dispose: ze };
      }
      return null;
    }
    function Ot(e, n) {
      Mt = { controls: e, items: n };
      const o = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(n), ...Fe.keys()]), u = new Map(Array.from(A.value?.querySelectorAll("[id]") ?? [], (s) => [s.id, s]));
      let f = !1;
      for (const s of o) {
        const S = u.get(s), y = e[s] ?? {}, E = n[s]?.property ?? y.rules, _ = y.fixed !== void 0 && y.fixed !== "", J = _ || y.powerFixed !== void 0 && y.powerFixed !== "" || y.alarmFixed !== void 0 && y.alarmFixed !== "" || y.title !== void 0 && y.title !== "", N = Fe.get(s);
        if (!S || !J) {
          N && (N.dispose(), Fe.delete(s), q.value.includes(s) && (f = !0));
          continue;
        }
        const K = JSON.stringify({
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
          if (N.signature === K) continue;
          if (N.tbDriver) {
            const Te = _ ? hn(y.fixed, y.transform) : void 0, z = _ ? E?.bitmask ? On(Te, E.bitmask) : Te : void 0, ae = Number(z), Oe = (Array.isArray(E?.ranges) ? E.ranges.filter((Le) => Le && (Le.min != null || Le.max != null)) : []).filter((Le) => Number.isFinite(ae) && ae >= Number(Le.min ?? -1 / 0) && ae <= Number(Le.max ?? 1 / 0)).at(-1), Ie = Array.isArray(E?.ranges) ? E.ranges[0] : void 0, Ee = E?.unit ?? ([1, "1", "output", "unit"].includes(Ie?.type ?? "") ? Ie?.text : void 0), Ue = E?.fractionDigits ?? Ie?.fractionDigits, ze = y.powerFixed !== void 0 && y.powerFixed !== "";
            N.signature = K, N.tbCtx = {
              raw: z,
              power: ze ? hn(y.powerFixed, y.powerTransform) : void 0,
              alarm: y.alarmFixed ?? void 0,
              alarmColor: at(E?.alarmColor),
              rangeColor: at(Oe?.color),
              title: y.title,
              min: y.min,
              max: y.max,
              unit: Ee != null && Ee !== "" ? String(Ee) : void 0,
              digits: Ue,
              color: at(Oe?.color),
              stroke: at(Oe?.stroke)
            }, N.tbDriver.update(N.tbCtx), q.value.includes(s) && (f = !0);
            continue;
          }
          N.dispose(), Fe.delete(s);
        } else N && (N.dispose(), Fe.delete(s));
        const le = Mn(S, y, E, K);
        le && (le.applyDom(), Fe.set(s, le), q.value.includes(s) && (f = !0));
      }
      f && !Ne && !pe && !me && ce();
    }
    function mt(e) {
      const n = A.value;
      if (!n || !e) return null;
      for (const o of n.querySelectorAll("[id]"))
        if (o.id === e) return o;
      return null;
    }
    function V() {
      return q.value.map((e) => mt(e)).filter((e) => !!e);
    }
    function yt() {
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
    function ce() {
      const e = A.value, n = V();
      if (!e || !n.length) {
        ue.value = null, Ct.value = [], Ce.value = !1, R.value = !1, je.value = !1;
        return;
      }
      if (Ce.value = n.every(se), R.value = n.some(ie), je.value = n.every(ie), n.length === 1) {
        Ct.value = [], ue.value = va(n[0], e, h.value);
        return;
      }
      const o = fa(n, e, h.value);
      ue.value = o?.overlay ?? null, Ct.value = o?.members ?? [];
    }
    function Et(e, n) {
      return n === "lamp" ? e.firstElementChild : n === "pipe" ? null : kt(e, n);
    }
    function cn(e) {
      return Qe(() => {
        const n = Dt(e), o = kt(e, n), u = Et(e, n), f = u && getComputedStyle(u), s = f?.stroke.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/), S = s ? "#" + s.slice(1).map((_) => Number(_).toString(16).padStart(2, "0")).join("") : void 0, y = A.value, E = y ? rn(e, y)?.box : null;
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
    function bt() {
      const e = V();
      if (!e.length) {
        we.onSelection?.(null);
        return;
      }
      if (e.length === 1) {
        we.onSelection?.(cn(e[0]));
        return;
      }
      const n = A.value, o = n ? sn(e, n) : null;
      we.onSelection?.({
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
    function nt() {
      const e = F.value, n = U.value, o = A.value?.getBBox();
      return o ? so(o, e, n) : { x: 0, y: 0, width: e, height: n };
    }
    function Xt(e = !1) {
      const n = A.value;
      return n ? Qe(() => {
        const o = n.cloneNode(!0);
        if (o.querySelector("[data-editor-bounds]")?.remove(), he && o.querySelector("#" + CSS.escape(he.element.id))?.remove(), o.id === "svgcontent" && o.removeAttribute("id"), o.removeAttribute("x"), o.removeAttribute("y"), e) {
          const { x: u, y: f, width: s, height: S } = nt();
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
      Ae.value = He > 0, tt.value = He < We.length - 1;
    }
    function fn() {
      if (Ke) return;
      const e = Xt(), n = We[He];
      n && n.svg === e || (We = We.slice(0, He + 1), We.push({ svg: e, selectedIds: [...q.value] }), We.length > Ra && We.shift(), He = We.length - 1, Ft());
    }
    function Vt(e) {
      if (!(e < 0 || e >= We.length)) {
        Ke = !0;
        try {
          const n = We[e];
          He = e, vn(n.svg), q.value = n.selectedIds.filter((o) => !!mt(o)), Mt && Ot(Mt.controls, Mt.items), ce();
        } finally {
          Ke = !1;
        }
        Ft(), we.onChange?.(), bt();
      }
    }
    function oe() {
      Ke || (fn(), we.onChange?.(), bt());
    }
    function Ve(e) {
      const n = [...new Set(e.map((o) => o.id).filter(Boolean))];
      if (n.length === q.value.length && n.every((o, u) => o === q.value[u])) {
        ce();
        return;
      }
      q.value = n, ce(), bt();
    }
    function ot(e) {
      he?.element.remove(), he = void 0, qe = void 0, be.value = !1, Q.value = e, En(e), we.onTool?.(e);
    }
    function gt(e) {
      X.value = !1, we.onAutoFit?.(!1);
      const n = Math.round(Math.max(0.025, Math.min(32, e)) * 1e3) / 1e3;
      h.value !== n && (h.value = n, ce(), we.onZoom?.(n));
    }
    function zt() {
      X.value = !0, we.onAutoFit?.(!0);
      const e = T.value;
      if (!e || !e.clientWidth || !e.clientHeight) return;
      $.value = e.clientWidth, ne.value = e.clientHeight;
      const n = nt(), o = oo(e.clientWidth, e.clientHeight, n.width, n.height);
      m.value = ((F.value - n.width) / 2 - n.x) * o, Z.value = ((U.value - n.height) / 2 - n.y) * o, h.value !== o && (h.value = o), ce(), we.onZoom?.(h.value);
    }
    let It;
    function Zt(e) {
      const n = e.target;
      $e.value && !n?.closest(".canvas-context-menu") && t();
    }
    ul(() => {
      window.addEventListener("pointerdown", Zt, !0), !(!T.value || typeof ResizeObserver > "u") && (It = new ResizeObserver(([e]) => {
        $.value = e.contentRect.width, ne.value = e.contentRect.height, X.value && zt();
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
      const [E, _, J, N] = s.viewBox, le = Math.round(72 / Math.max(J, N, 1) * 1e4) / 1e4, Te = { id: st("wrp_") }, z = [];
      Math.abs(le - 1) > 1e-4 && z.push(`scale(${le})`), (E !== 0 || _ !== 0) && z.push(`translate(${-E} ${-_})`), z.length && (Te.transform = z.join(" "));
      const ae = Pe("g", Te);
      if (s.sourceKey === "custom")
        for (const ze of ["style", "color", "opacity", "fill-rule", "fill-opacity", "stroke-opacity", "stroke-dasharray", "font-size", "font-family"]) {
          const Le = y.getAttribute(ze);
          Le && ae.setAttribute(ze, Le);
        }
      for (const ze of Array.from(y.children))
        ae.append(document.importNode(ze, !0));
      const ve = {
        id: st("OSY_"),
        type: "svg-ext-open-" + s.id
      };
      for (const ze of ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"]) {
        const Le = y.getAttribute(ze);
        Le && (ve[ze] = Le);
      }
      const Oe = Pe("g", ve);
      Oe.append(ae);
      const Ie = G(Oe).element, Ee = u ? Re(o.x - J * le / 2, k.value, D.value) : Math.round(o.x), Ue = u ? Re(o.y - N * le / 2, k.value, D.value) : Math.round(o.y);
      Ie.setAttribute("transform", `translate(${Math.round(Ee)} ${Math.round(Ue)})`), ct().append(Ie), it(Ie);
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
        e === "rect" ? (N.x = Math.round(Re(s.x - 60, k.value, D.value)), N.y = Math.round(Re(s.y - 35, k.value, D.value)), N.width = 120, N.height = 70) : e === "circle" ? (N.cx = Math.round(s.x), N.cy = Math.round(s.y), N.r = 32) : e === "ellipse" ? (N.cx = Math.round(s.x), N.cy = Math.round(s.y), N.rx = 48, N.ry = 28) : (N.x1 = Math.round(Re(s.x - 50, k.value, D.value)), N.y1 = Math.round(s.y), N.x2 = Math.round(Number(N.x1) + 100), N.y2 = Math.round(s.y));
        const K = Pe(e, N);
        S.append(K), it(K);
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
      const E = y.getBBox(), _ = Re(s.x - E.x - E.width / 2, k.value, D.value), J = Re(s.y - E.y - E.height / 2, k.value, D.value);
      y.setAttribute("transform", `translate(${Math.round(_)} ${Math.round(J)})`), it(y);
    }
    const we = {
      load(e, n, o) {
        Ke = !0;
        try {
          he?.element.remove(), he = void 0, xe = void 0, Me = void 0, Xe.value = null, Ne = void 0, dt.value = [], pe = void 0, me = void 0, qe = void 0, be.value = !1, F.value = n, U.value = o, vn(e), q.value = [], ue.value = null, Ct.value = [], Ce.value = !1, ot("select");
          const u = Xt();
          return We = [{ svg: u, selectedIds: [] }], He = 0, Ft(), t(), zt(), wn(() => {
            X.value && zt();
          }), bt(), u;
        } finally {
          Ke = !1;
        }
      },
      snapshot: () => Xt(!0),
      tool: ot,
      select(e) {
        const n = mt(e);
        n && Ve([n]);
      },
      setText(e) {
        const n = yt();
        !n || !se(n) || ie(n) || Qe(() => {
          const o = Dt(n) === "button" ? n.querySelector("text") : n;
          o?.localName === "text" && !o.children.length && (o.textContent = e, ce(), oe());
        });
      },
      setFill(e) {
        const n = yt();
        !n || !se(n) || ie(n) || !at(e) || Qe(() => {
          const o = kt(n, Dt(n));
          o && (o.setAttribute("fill", e), oe());
        });
      },
      setPipe(e) {
        const n = yt();
        n && se(n) && !ie(n) && Dt(n) === "pipe" && Qe(() => {
          po(n, e), ce(), oe();
        });
      },
      style(e, n) {
        const o = yt();
        !o || !se(o) || ie(o) || (e === "stroke" ? !at(n) : !["stroke-width", "opacity", "font-size"].includes(e) || !Number.isFinite(+n) || +n < 0 || +n > (e === "opacity" ? 1 : 500)) || Qe(() => {
          const u = e === "opacity" ? o : e === "font-size" ? o.querySelector("text") ?? o : Et(o, Dt(o));
          u && (u instanceof SVGElement && u.style.getPropertyValue(e) ? u.style.setProperty(e, n) : u.setAttribute(e, n), ce(), oe());
        });
      },
      setGeometry(e) {
        const n = A.value, o = yt();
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
            const _ = s === "width";
            al(
              o,
              n,
              _ ? "e" : "s",
              y.box,
              ft(o),
              kn(o),
              _ ? E : 0,
              _ ? 0 : E,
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
                ft(o)
              ), u = !0);
            }
          }
        }), u && (ce(), oe());
      },
      align(e) {
        const n = A.value, o = V();
        if (!n || o.length < 2 || !o.every(se) || o.some(ie)) return;
        let u = !1;
        Qe(() => {
          const f = o.map((N) => ({ el: N, box: Ht(N, n) })).filter((N) => N.box !== null);
          if (f.length < 2) return;
          const s = Math.min(...f.map((N) => N.box.x)), S = Math.min(...f.map((N) => N.box.y)), y = Math.max(...f.map((N) => N.box.x + N.box.width)), E = Math.max(...f.map((N) => N.box.y + N.box.height)), _ = (s + y) / 2, J = (S + E) / 2;
          for (const { el: N, box: K } of f) {
            let le = 0, Te = 0;
            e === "left" ? le = s - K.x : e === "center-x" ? le = _ - (K.x + K.width / 2) : e === "right" ? le = y - (K.x + K.width) : e === "top" ? Te = S - K.y : e === "center-y" ? Te = J - (K.y + K.height / 2) : e === "bottom" && (Te = E - (K.y + K.height)), (Math.abs(le) > 1e-3 || Math.abs(Te) > 1e-3) && (Pt(N, n, le, Te), u = !0);
          }
        }), u && (ce(), oe());
      },
      distribute(e) {
        const n = A.value, o = V();
        if (!n || o.length < 3 || !o.every(se) || o.some(ie)) return;
        let u = !1;
        Qe(() => {
          const f = o.map((s) => ({ el: s, box: Ht(s, n) })).filter((s) => s.box !== null);
          if (!(f.length < 3))
            if (e === "horizontal") {
              const s = [...f].sort((K, le) => K.box.x - le.box.x || K.box.width - le.box.width), S = s[0].box, y = s[s.length - 1].box, E = y.x + y.width - S.x, _ = s.reduce((K, le) => K + le.box.width, 0), J = (E - _) / (s.length - 1);
              let N = S.x + S.width + J;
              for (let K = 1; K < s.length - 1; K++) {
                const le = s[K], Te = N - le.box.x;
                Math.abs(Te) > 1e-3 && (Pt(le.el, n, Te, 0), u = !0), N += le.box.width + J;
              }
            } else {
              const s = [...f].sort((K, le) => K.box.y - le.box.y || K.box.height - le.box.height), S = s[0].box, y = s[s.length - 1].box, E = y.y + y.height - S.y, _ = s.reduce((K, le) => K + le.box.height, 0), J = (E - _) / (s.length - 1);
              let N = S.y + S.height + J;
              for (let K = 1; K < s.length - 1; K++) {
                const le = s[K], Te = N - le.box.y;
                Math.abs(Te) > 1e-3 && (Pt(le.el, n, 0, Te), u = !0), N += le.box.height + J;
              }
            }
        }), u && (ce(), oe());
      },
      groupSelected() {
        const e = V();
        if (e.length < 2 || !e.every(se) || e.some(ie)) return;
        const n = [...e].sort(
          (f, s) => f.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
        ), o = Pe("g", { id: st("GRP_"), type: "svg-ext-group" }), u = n[n.length - 1];
        u.parentElement ? u.after(o) : ct().append(o);
        for (const f of n) o.append(f);
        q.value = [o.id], ce(), oe();
      },
      ungroupSelected() {
        const e = V().filter(
          (o) => o.getAttribute("type") === "svg-ext-group" && se(o) && !ie(o)
        );
        if (!e.length) return;
        const n = [];
        for (const o of e) {
          const u = o.parentElement ?? ct(), f = ft(o), s = Math.abs(f.a - 1) < 1e-5 && Math.abs(f.b) < 1e-5 && Math.abs(f.c) < 1e-5 && Math.abs(f.d - 1) < 1e-5 && Math.abs(f.e) < 1e-5 && Math.abs(f.f) < 1e-5, S = Array.from(o.children).filter(
            (y) => y instanceof SVGElement && y.localName !== "title"
          );
          for (const y of S)
            s || Tt(y, f.multiply(ft(y))), u.insertBefore(y, o), n.push(y);
          o.remove();
        }
        n.length && (q.value = n.map((o) => o.id), ce(), oe());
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
        const o = mt(e);
        !o || !se(o) || ie(o) || (Ve([o]), i(n));
      },
      moveLayer(e, n, o) {
        if (!e || !n || e === n) return;
        const u = mt(e), f = mt(n);
        if (!u || !f || !se(u) || !se(f) || ie(u) || u.contains(f) || !f.parentElement) return;
        const s = u.parentElement, S = u.nextElementSibling;
        o === "above" ? f.after(u) : f.before(u), (u.parentElement !== s || u.nextElementSibling !== S) && (Ve([u]), ce(), oe());
      },
      move(e, n) {
        const o = A.value, u = V();
        if (!(!o || !u.length || !u.every(se) || u.some(ie))) {
          for (const f of u) Pt(f, o, e, n);
          ce(), oe();
        }
      },
      remove() {
        const e = V();
        if (!(!e.length || !e.every(se) || e.some(ie))) {
          for (const n of e)
            Fe.get(n.id)?.dispose(), Fe.delete(n.id), n.remove();
          q.value = [], ce(), oe();
        }
      },
      undo() {
        He > 0 && Vt(He - 1);
      },
      redo() {
        He < We.length - 1 && Vt(He + 1);
      },
      setZoom: gt,
      fitToViewport: zt,
      setGridSnap: $t,
      insertAt: yn,
      syncPreviews: Ot
    };
    c(we);
    function _e(e) {
      return A.value ? nl(A.value, e.clientX, e.clientY) : null;
    }
    function Jt(e) {
      return new DOMPoint(
        Re(e.x, k.value, D.value),
        Re(e.y, k.value, D.value)
      );
    }
    function Pe(e, n) {
      const o = document.createElementNS(Kt, e);
      for (const [u, f] of Object.entries(n))
        o.setAttribute(u, String(f));
      return o;
    }
    function it(e) {
      ot("select"), q.value = [e.id], ce(), oe();
    }
    function Gt(e) {
      if (!he) return;
      const n = he.points[0], u = (e ? [...he.points, e] : he.points).map((f, s) => (s ? "L" : "M") + Math.round(f.x - n.x) + " " + Math.round(f.y - n.y)).join(" ");
      he.element.querySelectorAll("path").forEach((f) => f.setAttribute("d", u));
    }
    function bn() {
      if (!he || he.points.length < 2) return;
      Gt();
      const e = he.element;
      he = void 0, it(e);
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
    function x(e) {
      he && (e.preventDefault(), e.stopImmediatePropagation(), bn());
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
        const S = (J) => J.localName !== "title" && !J.hasAttribute("data-editor-bounds"), y = Array.from(f.children).filter(S), E = new Set(s), _ = y.filter((J) => E.has(J));
        if (_.length) {
          if (e === "front") {
            const J = _;
            if (y.slice(-J.length).every((K, le) => K === J[le])) continue;
            for (const K of _) f.append(K);
            u = !0;
          } else if (e === "back") {
            const J = y.slice(0, _.length).every((K, le) => K === _[le]), N = y.find((K) => !E.has(K));
            if (!N || J) continue;
            for (const K of _)
              f.insertBefore(K, N);
            u = !0;
          } else if (e === "forward")
            for (let J = _.length - 1; J >= 0; J--) {
              const N = _[J], K = N.nextElementSibling;
              K && !E.has(K) && (K.after(N), u = !0);
            }
          else if (e === "backward")
            for (const J of _) {
              const N = J.previousElementSibling;
              N && S(N) && !E.has(N) && (f.insertBefore(J, N), u = !0);
            }
        }
      }
      u && (ce(), oe());
    }
    function P() {
      const e = V();
      if (!e.length || !e.every(se)) return;
      const n = e.every(ie);
      for (const o of e)
        n ? o.removeAttribute("data-locked") : o.setAttribute("data-locked", "1");
      ce(), oe();
    }
    function G(e) {
      const n = e.cloneNode(!0);
      n.removeAttribute("data-locked");
      const o = /* @__PURE__ */ new Map(), u = [], f = [n, ...Array.from(n.querySelectorAll("[id]"))];
      for (const s of f) {
        const S = s.getAttribute("id");
        if (!S) continue;
        const y = S.lastIndexOf("_"), E = y >= 0 ? S.slice(0, y + 1) : "svg_", _ = st(E);
        o.set(S, _), s.setAttribute("id", _), u.push({ fromId: S, toId: _ });
      }
      if (o.size) {
        const s = [...o.entries()].sort((y, E) => E[0].length - y[0].length), S = [n, ...Array.from(n.querySelectorAll("*"))];
        for (const y of S)
          for (const { name: E, value: _, namespaceURI: J } of Array.from(y.attributes)) {
            let N = _;
            for (const [K, le] of s)
              N.includes(`#${K}`) && (N = N.split(`#${K}`).join(`#${le}`));
            N !== _ && y.setAttributeNS(J, E, N);
          }
      }
      return { element: n, pairs: u };
    }
    function ge() {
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
      !e.length || !e.every(se) || e.some(ie) || (ge(), we.remove());
    }
    function wt(e) {
      const n = A.value;
      if (!n || !rt.value.length) return;
      const o = ct(), u = [], f = [];
      for (const s of rt.value) {
        const y = v.parseFromString(`<svg xmlns="${Kt}">${s.svg}</svg>`, "image/svg+xml").documentElement.firstElementChild;
        if (!y) continue;
        const E = document.importNode(y, !0), _ = G(E);
        o.append(_.element), u.push(_.element), f.push(..._.pairs);
      }
      if (u.length) {
        if (e) {
          const s = sn(u, n);
          if (s) {
            const S = Re(e.x, k.value, D.value) - s.union.x, y = Re(e.y, k.value, D.value) - s.union.y;
            for (const E of u) Pt(E, n, S, y);
          }
        } else {
          ut.value += 1;
          const s = 20 * ut.value;
          for (const S of u) Pt(S, n, s, s);
        }
        we.onClone?.(f), ot("select"), q.value = u.map((s) => s.id), ce(), oe();
      }
    }
    function An(e) {
      if (t(), he) return;
      O.value?.focus({ preventScroll: !0 });
      const n = _e(e), o = gn(e.target);
      let u = null;
      o ? q.value.includes(o.id) || (ot("select"), Ve([o])) : n && ue.value && q.value.length && ll(ue.value, n) || (Ve([]), u = n);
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
    const $n = re(() => q.value.length > 0 && Ce.value), Rt = re(() => $n.value && !R.value), hl = re(() => {
      const e = V();
      return e.length >= 2 && e.every(se) && !e.some(ie);
    }), xl = re(() => V().some((n) => n.getAttribute("type") === "svg-ext-group" && se(n) && !ie(n)));
    function wl(e) {
      if (t(), Q.value === "pan" || e.button !== 0 || xe || Me || Ne || pe || me) return;
      const n = _e(e);
      if (!n) return;
      if (Q.value === "select") {
        O.value?.focus({ preventScroll: !0 });
        let s = gn(e.target);
        if (!s && ue.value && q.value.length) {
          const J = ue.value;
          ll(J, n) && (s = V()[0] ?? null);
        }
        if (!s) {
          e.preventDefault(), Me = { pointerId: e.pointerId, start: n, additive: e.shiftKey }, Xe.value = { x: n.x, y: n.y, width: 0, height: 0 }, O.value?.setPointerCapture(e.pointerId);
          return;
        }
        if (e.shiftKey) {
          const J = q.value.includes(s.id), N = V();
          Ve(J ? N.filter((K) => K.id !== s.id) : [...N, s]);
          return;
        }
        q.value.includes(s.id) ? ue.value || ce() : Ve([s]);
        const S = V();
        if (!S.length || !S.every(se) || S.some(ie) || !A.value) return;
        const y = sn(S, A.value);
        if (!y) return;
        e.preventDefault();
        const E = A.value, _ = [];
        if (p.smartGuides)
          for (const J of E.querySelectorAll("[id]")) {
            if (!se(J) || S.some((K) => K.contains(J) || J.contains(K)) || !J.getClientRects().length || getComputedStyle(J).visibility !== "visible") continue;
            const N = Ht(J, E);
            N && _.push(N);
          }
        Ne = {
          peers: _,
          pointerId: e.pointerId,
          start: n,
          startBox: y.union,
          items: S.map((J) => ({
            element: J,
            startMatrix: ft(J),
            startAttrs: kn(J)
          })),
          moved: !1
        }, O.value?.setPointerCapture(e.pointerId);
        return;
      }
      e.preventDefault(), O.value?.focus({ preventScroll: !0 });
      const o = Jt(n);
      if (he) {
        const s = he.points[he.points.length - 1];
        Math.hypot(s.x - o.x, s.y - o.y) > 1 && he.points.push(o), Gt();
        return;
      }
      const u = ct();
      if (Q.value === "rect" || Q.value === "circle" || Q.value === "ellipse" || Q.value === "line") {
        Ve([]);
        const s = Pe(Q.value, {
          id: st("svg_"),
          fill: "#dce8ff",
          stroke: "#2459ca",
          "stroke-width": 2
        });
        u.append(s), xe = { pointerId: e.pointerId, start: o, shape: s }, O.value?.setPointerCapture(e.pointerId);
        return;
      }
      if (Q.value.startsWith("open:")) {
        pn(Q.value.slice(5), o, !1);
        return;
      }
      if (Q.value !== "value" && Q.value !== "text") {
        const s = mn(Q.value, o.x, o.y);
        if (u.append(s), Q.value === "route") {
          Ve([]), he = { element: s, points: [o] }, Gt();
          return;
        }
        it(s);
        return;
      }
      const f = Nt(Q.value === "value", o.x, o.y);
      u.append(f), it(f);
    }
    function Rn(e) {
      if (!xe) return;
      const n = _e(e);
      if (!n) return;
      const { start: o, shape: u } = xe, { x: f, y: s } = n, S = Re(f, k.value, D.value), y = Re(s, k.value, D.value), E = u.localName === "rect" ? { x: Math.min(o.x, S), y: Math.min(o.y, y), width: Math.abs(S - o.x), height: Math.abs(y - o.y) } : u.localName === "line" ? { x1: o.x, y1: o.y, x2: S, y2: y } : u.localName === "ellipse" ? { cx: o.x, cy: o.y, rx: Math.abs(S - o.x), ry: Math.abs(y - o.y) } : { cx: o.x, cy: o.y, r: Math.hypot(S - o.x, y - o.y) };
      for (const [_, J] of Object.entries(E))
        u.setAttribute(_, String(Math.round(J)));
    }
    function kl(e) {
      if (he) {
        const n = _e(e);
        n && Gt(Jt(n));
        return;
      }
      if (xe && xe.pointerId === e.pointerId) {
        Rn(e);
        return;
      }
      if (Me && Me.pointerId === e.pointerId) {
        const n = _e(e);
        if (!n) return;
        Xe.value = {
          x: Math.min(Me.start.x, n.x),
          y: Math.min(Me.start.y, n.y),
          width: Math.abs(n.x - Me.start.x),
          height: Math.abs(n.y - Me.start.y)
        };
        return;
      }
      if (Ne && Ne.pointerId === e.pointerId && A.value) {
        const n = _e(e);
        if (!n) return;
        let o = n.x - Ne.start.x, u = n.y - Ne.start.y;
        if (!Ne.moved && Math.hypot(o, u) < 0.5) return;
        Ne.moved = !0;
        const f = Ne.startBox, s = io(
          { ...f, x: f.x + o, y: f.y + u },
          Ne.peers,
          F.value,
          U.value,
          h.value,
          D.value,
          p.smartGuides && !e.altKey
        );
        o = s.x - f.x, u = s.y - f.y, dt.value = s.guides;
        for (const S of Ne.items)
          Sn(S.element, A.value, o, u, S.startMatrix, S.startAttrs);
        ce();
        return;
      }
      if (pe && pe.pointerId === e.pointerId && A.value) {
        const n = _e(e);
        if (!n) return;
        const o = n.x - pe.start.x, u = n.y - pe.start.y;
        if (!pe.moved && Math.hypot(o, u) < 0.5) return;
        if (pe.moved = !0, pe.items.length === 1) {
          const f = pe.items[0], s = new DOMMatrix().rotate(-pe.angle).transformPoint(new DOMPoint(o, u));
          al(
            f.element,
            A.value,
            pe.handle,
            f.startBox,
            f.startMatrix,
            f.startAttrs,
            s.x,
            s.y,
            D.value,
            k.value,
            e.shiftKey,
            f.startPathPoints,
            pe.angle
          );
        } else
          pa(
            pe.items,
            A.value,
            pe.handle,
            pe.groupBox,
            o,
            u,
            D.value,
            k.value,
            e.shiftKey
          );
        ce();
        return;
      }
      if (me && me.pointerId === e.pointerId && A.value) {
        const n = _e(e);
        if (!n) return;
        let u = Math.atan2(n.y - me.cy, n.x - me.cx) * 180 / Math.PI - me.startAngle;
        if (e.shiftKey && (u = Math.round(u / 15) * 15), !me.moved && Math.abs(u) < 0.2) return;
        me.moved = !0;
        for (const f of me.items)
          rl(f.element, A.value, me.cx, me.cy, u, f.startMatrix);
        ce();
      }
    }
    function Sl(e) {
      if (Me && Me.pointerId === e.pointerId) {
        xt(e.pointerId);
        const n = Xe.value, o = Me.additive;
        Me = void 0, Xe.value = null;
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
      if (xe && xe.pointerId === e.pointerId) {
        xt(e.pointerId), Rn(e);
        const { shape: n } = xe;
        xe = void 0;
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
      if (pe && pe.pointerId === e.pointerId) {
        xt(e.pointerId);
        const n = pe.moved;
        pe = void 0, n && oe();
        return;
      }
      if (me && me.pointerId === e.pointerId) {
        xt(e.pointerId);
        const n = me.moved;
        me = void 0, n && oe();
      }
    }
    function Cl(e) {
      if (xt(e.pointerId), Me && Me.pointerId === e.pointerId && (Me = void 0, Xe.value = null), xe && xe.pointerId === e.pointerId && (xe.shape.remove(), xe = void 0), Ne && Ne.pointerId === e.pointerId && A.value) {
        for (const n of Ne.items)
          Sn(n.element, A.value, 0, 0, n.startMatrix, n.startAttrs);
        Ne = void 0, dt.value = [], ce();
      }
      if (pe && pe.pointerId === e.pointerId && A.value) {
        for (const n of pe.items)
          Sn(n.element, A.value, 0, 0, n.startMatrix, n.startAttrs);
        pe = void 0, ce();
      }
      me && me.pointerId === e.pointerId && (me = void 0, ce());
    }
    function Ml(e, n) {
      const o = V(), u = A.value;
      if (e.button !== 0 || !o.length || !u || !o.every(se) || o.some(ie)) return;
      const f = _e(e), s = sn(o, u);
      if (!f || !s) return;
      const S = [];
      for (const y of o) {
        const E = Ht(y, u);
        E && S.push({
          element: y,
          startBox: o.length === 1 && ue.value ? ue.value.box : E,
          startMatrix: ft(y),
          startAttrs: kn(y),
          startPathPoints: il(y)
        });
      }
      S.length && (e.preventDefault(), O.value?.focus({ preventScroll: !0 }), pe = {
        pointerId: e.pointerId,
        handle: n,
        start: f,
        angle: ue.value?.angle ?? 0,
        groupBox: s.union,
        items: S,
        moved: !1
      }, O.value?.setPointerCapture(e.pointerId));
    }
    function Al(e) {
      const n = V(), o = ue.value;
      if (e.button !== 0 || !n.length || !o || !n.every(se) || n.some(ie)) return;
      const u = _e(e);
      u && (e.preventDefault(), O.value?.focus({ preventScroll: !0 }), me = {
        pointerId: e.pointerId,
        cx: o.cx,
        cy: o.cy,
        startAngle: Math.atan2(u.y - o.cy, u.x - o.cx) * 180 / Math.PI,
        items: n.map((f) => ({ element: f, startMatrix: ft(f) })),
        moved: !1
      }, O.value?.setPointerCapture(e.pointerId));
    }
    function Il(e) {
      const n = e.button === 1, o = Q.value === "pan" && e.button === 0;
      if (!n && !o) return;
      const u = T.value;
      u && (t(), e.preventDefault(), O.value?.focus({ preventScroll: !0 }), X.value = !1, we.onAutoFit?.(!1), qe = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: m.value,
        startPanY: Z.value
      }, be.value = !0, u.setPointerCapture(e.pointerId));
    }
    function $l(e) {
      !qe || qe.pointerId !== e.pointerId || !T.value || (m.value = qe.startPanX + (e.clientX - qe.startX), Z.value = qe.startPanY + (e.clientY - qe.startY));
    }
    function jn(e) {
      !qe || qe.pointerId !== e.pointerId || (T.value?.hasPointerCapture(e.pointerId) && T.value.releasePointerCapture(e.pointerId), qe = void 0, be.value = !1);
    }
    function Nl(e) {
      const n = e.dataTransfer?.types;
      !n || n.includes("application/x-fuxa-layer") || !n.includes("application/x-fuxa-tool") && !n.includes("text/plain") || (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"), ke.value = !0);
    }
    function Dl(e) {
      e.currentTarget instanceof Node && e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget) || (ke.value = !1);
    }
    function Pl(e) {
      if (e.dataTransfer?.types?.includes("application/x-fuxa-layer")) return;
      e.preventDefault(), ke.value = !1;
      const o = e.dataTransfer?.getData("application/x-fuxa-tool") || e.dataTransfer?.getData("text/plain");
      !o || o === "select" || yn(o, e.clientX, e.clientY);
    }
    function Tl(e) {
      if (t(), e.deltaY === 0) return;
      e.preventDefault();
      const n = Math.exp(-e.deltaY * 18e-4), o = Math.round(Math.max(0.025, Math.min(32, h.value * n)) * 1e3) / 1e3, u = O.value?.getBoundingClientRect();
      if (!u || o === h.value) return;
      const f = o / h.value;
      m.value = Jn(m.value, e.clientX - u.left - u.width / 2, f), Z.value = Jn(Z.value, e.clientY - u.top - u.height / 2, f), gt(o);
    }
    function Ol(e) {
      const n = e.key.toLowerCase();
      if (he && n === "enter") {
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
        e.preventDefault(), n === "y" || e.shiftKey ? we.redo() : we.undo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && n === "g") {
        e.preventDefault(), e.shiftKey ? we.ungroupSelected() : we.groupSelected();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && n === "c") {
        e.preventDefault(), ge();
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
        e.preventDefault(), gt(n === "0" ? 1 : n === "-" ? h.value - 0.25 : h.value + 0.25);
        return;
      }
      if (n === "delete" || n === "backspace")
        e.preventDefault(), we.remove();
      else if (n === "escape") {
        if ($e.value) {
          t();
          return;
        }
        ot("select"), Ve([]);
      } else if (n in M) {
        e.preventDefault();
        const o = D.value ? k.value : e.shiftKey ? 10 : 1, [u, f] = M[n];
        we.move(u * o, f * o);
      }
    }
    return (e, n) => (r(), d("div", {
      ref_key: "viewport",
      ref: T,
      tabindex: "-1",
      class: St(["editor-viewport", { "is-pan-mode": Q.value === "pan", "is-panning": be.value }]),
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
          "data-tool": Q.value,
          "data-drag-over": ke.value || void 0,
          onDragover: Nl,
          onDragleave: Dl,
          onDrop: Pl,
          onPointerdown: wl,
          onPointermove: kl,
          onPointerup: Sl,
          onPointercancel: Cl,
          onDblclick: x,
          onContextmenu: pt(An, ["prevent"])
        }, [
          a.showGrid ? (r(), d("div", {
            key: 0,
            class: "aw-editor-grid",
            style: on(L.value)
          }, null, 4)) : j("", !0),
          (r(!0), d(Y, null, de(dt.value, (o) => (r(), d("div", {
            key: o.axis,
            class: St(["aw-alignment-guide", o.axis]),
            style: on(o.axis === "x" ? { left: `${fe.value + o.position * h.value}px` } : { top: `${ye.value + o.position * h.value}px` })
          }, null, 6))), 128)),
          (r(), d("svg", ba, [
            l("g", {
              transform: `translate(${fe.value} ${ye.value}) scale(${h.value})`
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
              ue.value ? (r(), d("g", {
                key: 0,
                id: "selectorParentGroup",
                transform: `rotate(${ue.value.angle} ${ue.value.cx} ${ue.value.cy})`
              }, [
                (r(!0), d(Y, null, de(Ct.value, (o, u) => (r(), d("rect", {
                  key: u,
                  class: "multi-member-box",
                  x: o.x,
                  y: o.y,
                  width: o.width,
                  height: o.height,
                  fill: "none",
                  stroke: "#0f6cbd",
                  "stroke-opacity": "0.45",
                  "stroke-width": 1 / h.value,
                  "pointer-events": "none"
                }, null, 8, wa))), 128)),
                l("rect", {
                  id: "selectedBox0",
                  x: ue.value.x,
                  y: ue.value.y,
                  width: ue.value.width,
                  height: ue.value.height,
                  fill: "none",
                  stroke: R.value ? "#f59e0b" : "#0f6cbd",
                  "stroke-width": 1.25 / h.value,
                  "stroke-dasharray": `${4 / h.value} ${3 / h.value}`,
                  "pointer-events": "none"
                }, null, 8, ka),
                Ce.value && !R.value ? (r(), d(Y, { key: 0 }, [
                  l("line", {
                    x1: ue.value.rotateLine[0],
                    y1: ue.value.rotateLine[1],
                    x2: ue.value.rotateLine[2],
                    y2: ue.value.rotateLine[3],
                    stroke: "#0f6cbd",
                    "stroke-width": 1 / h.value,
                    "pointer-events": "none"
                  }, null, 8, Sa),
                  l("circle", {
                    id: "selectorGrip_rotate",
                    cx: ue.value.rotateHandle[0],
                    cy: ue.value.rotateHandle[1],
                    r: 4.5 / h.value,
                    fill: "#ffffff",
                    stroke: "#0f6cbd",
                    "stroke-width": 1.5 / h.value,
                    style: { cursor: "grab" },
                    onPointerdown: n[0] || (n[0] = pt((o) => Al(o), ["stop"]))
                  }, null, 40, Ca),
                  (r(), d(Y, null, de(w, (o, u) => l("rect", {
                    key: o,
                    id: `selectorGrip_resize_${o}`,
                    x: ue.value.grips[o][0] - 3.5 / h.value,
                    y: ue.value.grips[o][1] - 3.5 / h.value,
                    width: 7 / h.value,
                    height: 7 / h.value,
                    fill: "#ffffff",
                    stroke: "#0f6cbd",
                    "stroke-width": 1.25 / h.value,
                    style: on({ cursor: I[w[(u + Math.round(ue.value.angle / 45) + 8) % 8]] }),
                    onPointerdown: pt((f) => Ml(f, o), ["stop"])
                  }, null, 44, Ma)), 64))
                ], 64)) : j("", !0)
              ], 8, xa)) : j("", !0),
              Xe.value ? (r(), d("rect", {
                key: 1,
                id: "marqueeBox",
                x: Xe.value.x,
                y: Xe.value.y,
                width: Xe.value.width,
                height: Xe.value.height,
                fill: "rgba(15, 108, 189, 0.12)",
                stroke: "#0f6cbd",
                "stroke-width": 1 / h.value,
                "stroke-dasharray": `${4 / h.value} ${3 / h.value}`,
                "pointer-events": "none"
              }, null, 8, Aa)) : j("", !0)
            ], 8, ga)
          ]))
        ], 40, ya)
      ]),
      (r(), vt(Fl, { to: "body" }, [
        $e.value ? (r(), d("div", {
          key: 0,
          class: "canvas-context-menu",
          role: "menu",
          "aria-label": "画布右键菜单",
          style: on({ left: $e.value.x + "px", top: $e.value.y + "px" }),
          onPointerdown: n[13] || (n[13] = pt(() => {
          }, ["stop"])),
          onContextmenu: n[14] || (n[14] = pt(() => {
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
            l("span", null, H(je.value ? "解锁" : "锁定"), 1)
          ], 8, Pa),
          n[29] || (n[29] = l("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !hl.value,
            onClick: n[6] || (n[6] = (o) => lt(() => we.groupSelected()))
          }, [...n[20] || (n[20] = [
            l("span", null, "组合", -1),
            l("kbd", null, "Ctrl + G", -1)
          ])], 8, Ta),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !xl.value,
            onClick: n[7] || (n[7] = (o) => lt(() => we.ungroupSelected()))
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
            onClick: n[8] || (n[8] = (o) => lt(() => we.remove()))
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
            disabled: !Ae.value,
            onClick: n[9] || (n[9] = (o) => lt(() => we.undo()))
          }, [...n[23] || (n[23] = [
            l("span", null, "撤销", -1),
            l("kbd", null, "Ctrl + Z", -1)
          ])], 8, Fa),
          l("button", {
            type: "button",
            role: "menuitem",
            disabled: !tt.value,
            onClick: n[10] || (n[10] = (o) => lt(() => we.redo()))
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
            onClick: n[12] || (n[12] = (o) => lt(ge))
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
        ], 36)) : j("", !0)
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
      ])])) : j("", !0)
    ]));
  }
}), as = /* @__PURE__ */ dn(is, [["__scopeId", "data-v-01043d73"]]), ss = { class: "workbench" }, rs = { class: "workbench-header" }, us = { class: "editor-title" }, ds = { class: "title-field-group" }, cs = {
  key: 1,
  class: "fallback-title"
}, vs = { class: "heading-actions" }, fs = {
  key: 0,
  class: "workbench-alert"
}, ps = {
  key: 1,
  class: "workspace-grid"
}, ms = {
  class: "workspace-side view-sidebar",
  "aria-label": "控件与图层"
}, ys = {
  class: "sidebar-tabs",
  role: "tablist",
  "aria-label": "左侧面板切换"
}, bs = ["aria-selected"], gs = ["aria-selected"], hs = { class: "tab-count" }, xs = { class: "tab-pane library-pane" }, ws = { class: "library-head" }, ks = { class: "side-heading" }, Ss = { class: "custom-import" }, Cs = { class: "search-box" }, Ms = ["open"], As = { class: "control-library" }, Is = ["disabled", "draggable", "aria-pressed", "onDragstart", "onClick"], $s = ["open"], Ns = ["onClick"], Ds = { class: "control-library" }, Ps = ["disabled", "draggable", "aria-label", "title", "aria-pressed", "onPointerenter", "onDragstart", "onClick"], Ts = ["src"], Os = {
  key: 0,
  style: { color: "#c62828" }
}, Es = ["open"], Fs = ["onClick"], Vs = { class: "control-library" }, zs = ["disabled", "draggable", "aria-label", "title", "aria-pressed", "onDragstart", "onClick"], Ls = ["src"], Gs = {
  key: 1,
  class: "empty-search-hint"
}, Rs = { class: "tab-pane" }, js = { class: "side-heading sticky-heading" }, Ks = { key: 0 }, Hs = {
  key: 0,
  class: "layer-list"
}, qs = ["draggable", "onDragstart", "onDragover", "onDrop"], Us = ["aria-pressed", "onClick"], Ys = { class: "layer-actions" }, Ws = ["disabled", "onClick"], Xs = ["disabled", "onClick"], Zs = {
  key: 1,
  class: "tab-empty-state"
}, Js = { class: "draw-workspace" }, Bs = {
  class: "drawing-toolbar",
  role: "toolbar",
  "aria-label": "绘图工具"
}, Qs = ["disabled", "aria-pressed"], _s = ["disabled", "aria-pressed"], er = ["disabled"], tr = ["disabled"], nr = ["aria-pressed"], lr = ["aria-pressed"], or = ["disabled"], ir = ["disabled"], ar = ["disabled"], sr = ["disabled", "aria-pressed"], rr = { class: "drawing-status" }, ur = { class: "ready-indicator" }, dr = {
  key: 0,
  class: "toolbar-hint"
}, cr = {
  key: 1,
  class: "toolbar-hint"
}, vr = {
  key: 2,
  class: "toolbar-hint"
}, fr = {
  class: "workspace-side inspector",
  "aria-label": "画面属性"
}, pr = {
  key: 0,
  class: "inspector-tabs",
  role: "tablist",
  "aria-label": "组件配置"
}, mr = ["id", "aria-selected", "aria-controls", "tabindex", "onClick", "onKeydown"], yr = {
  key: 1,
  class: "side-heading"
}, br = {
  id: "inspector-panel-0",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-0"
}, gr = { class: "inspector-section" }, hr = { for: "control-name" }, xr = { for: "element-text" }, wr = { class: "format-options" }, kr = { class: "format-stack" }, Sr = { class: "color-line" }, Cr = ["value"], Mr = { key: 1 }, Ar = {
  key: 0,
  class: "inspector-section"
}, Ir = { class: "color-line" }, $r = ["value", "onInput"], Nr = ["value", "onChange"], Dr = ["value"], Pr = { class: "inspector-section" }, Tr = { class: "rule-range" }, Or = ["value", "disabled"], Er = ["value", "disabled"], Fr = ["value", "disabled"], Vr = ["value", "disabled"], zr = ["value", "disabled"], Lr = { class: "element-id" }, Gr = {
  id: "inspector-panel-1",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-1"
}, Rr = { class: "control-data inspector-section" }, jr = ["value", "disabled"], Kr = ["value"], Hr = ["value"], qr = {
  key: 1,
  class: "format-options"
}, Ur = { class: "format-stack" }, Yr = { class: "rule-range" }, Wr = ["value", "disabled"], Xr = ["value", "disabled"], Zr = ["value", "disabled"], Jr = ["value", "disabled"], Br = ["value"], Qr = ["value", "disabled"], _r = { value: "1" }, eu = { value: "0" }, tu = ["value", "disabled"], nu = ["value", "disabled"], lu = ["value"], ou = ["value"], iu = ["value", "disabled"], au = {
  key: 5,
  class: "rule-range"
}, su = {
  key: 6,
  class: "rule-range"
}, ru = {
  key: 7,
  class: "inspector-hint"
}, uu = {
  key: 0,
  class: "inspector-section"
}, du = { class: "rule-range" }, cu = { class: "format-stack" }, vu = ["for"], fu = {
  id: "inspector-panel-2",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-2"
}, pu = { class: "inspector-section" }, mu = { class: "inspector-section" }, yu = ["value"], bu = {
  key: 0,
  value: "navigate"
}, gu = ["value"], hu = ["value"], xu = ["value"], wu = ["value"], ku = {
  key: 1,
  class: "inspector-section"
}, Su = { class: "inspector-hint" }, Cu = { class: "action-grid-3" }, Mu = { class: "action-grid-2" }, Au = {
  key: 2,
  class: "inspector-hint"
}, Iu = {
  key: 3,
  class: "inspector-hint"
}, $u = {
  key: 4,
  class: "unsupported-note"
}, Nu = /* @__PURE__ */ un({
  __name: "EditorView",
  props: {
    viewId: {},
    componentSize: {},
    panelStyle: {},
    hostTheme: {},
    screenBg: {}
  },
  emits: ["select-view", "saved", "dirty-change", "source-ids"],
  setup(a, { expose: c, emit: p }) {
    const v = a, C = p, w = mo(), I = B(), M = B(1), T = B(!0), O = B(!0), A = B(!0), F = re(() => {
      const x = v.screenBg || v.hostTheme?.bg || "#06141f", t = v.hostTheme?.panel || "#0d2330", i = v.panelStyle, P = i?.bgOpacity ?? 65, G = i?.background !== !1 ? `color-mix(in srgb, ${t} ${P}%, ${x})` : x, ge = i?.accent || v.hostTheme?.accent || "#6ce5c0", Ze = i?.color || v.hostTheme?.text || "#d8eced", wt = i?.backgroundImage ? `url(${Wn(i.backgroundImage)})` : i?.texture === "image" ? `url(${Wn("/assets/city-panel-glass.png")})` : void 0, An = i?.texture === "grid" ? "aw-texture-grid" : i?.texture === "diagonal" ? "aw-texture-diagonal" : void 0, In = i?.skin ? `aw-skin-${i.skin}` : void 0;
      return {
        background: G,
        backgroundImage: wt,
        textureClass: An,
        skinClass: In,
        cssVars: {
          "--aw-accent": ge,
          "--aw-text": Ze,
          "--aw-radius": `${i?.radius ?? 10}px`,
          color: Ze,
          fontFamily: i?.fontFamily || "sans-serif",
          fontSize: `${i?.fontSize ?? 14}px`,
          fontWeight: String(i?.fontWeight ?? 500)
        }
      };
    }), U = Be(), g = Be(null), h = Be({}), X = Be({}), D = Be([]), k = re(() => [...D.value].reverse()), m = B(null), Z = B(null), $ = B("library"), ne = Be(), fe = Be();
    ht(ne, () => {
      fe.value = void 0;
    });
    const ye = re(() => {
      const x = fe.value ?? v.componentSize;
      return x.width / x.height;
    }), L = re(() => X.value[g.value?.id ?? ""] ?? {}), Q = re(() => ["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(g.value?.kind ?? "")), be = B(""), ke = B("select"), q = B(!1), Ce = B(!1), R = B(!1), je = B(""), Ae = B(""), tt = B(""), rt = B(""), ut = re(() => v.viewId || ""), $e = re(() => yo(w.current.value)), { catalog: ue, runtime: Ct } = Ll(), Xe = re(() => oi(X.value, h.value, Ct?.payloads ?? {}));
    ht([X, h, D, q, ne], () => {
      const x = q.value ? D.value.map(({ id: i }) => [X.value[i], h.value[i]]) : [], t = ne.value ? [...x, ne.value] : x;
      C("source-ids", Gl({ nodes: [
        { type: "scada", props: { scadaProject: { hmi: { views: t } } } }
      ] }));
    }, { immediate: !0 });
    const Ke = re(() => ue?.sources.value ?? []), We = re(() => w.current.value?.hmi.views.filter(Fn) ?? []), He = re(() => We.value.filter((x) => x.id !== U.value?.id)), he = re(() => Object.values(h.value).filter(bo).length), xe = re(() => {
      const x = g.value?.id;
      return tn(g.value?.type) ? x && (h.value[x]?.property?.variableId || L.value.tag) || "" : L.value.tag ?? "";
    }), Me = re(() => tn(g.value?.type) ? h.value[g.value.id]?.property : L.value.rules), dt = re(() => ({ ...go, ...Me.value?.options })), Ne = { border: "外框", pipe: "管体", content: "流体" };
    function qe(x, t) {
      Nt({ options: { ...dt.value, [x]: t } });
    }
    const pe = ["属性", "数据", "功能"], me = B("属性"), Fe = B();
    ht(() => g.value?.id, () => {
      me.value = "属性", Fe.value && (Fe.value.scrollTop = 0);
    }), ht(me, () => {
      Fe.value && (Fe.value.scrollTop = 0);
    });
    function Mt(x, t) {
      const i = (t + (x.key === "ArrowRight" ? 1 : -1) + pe.length) % pe.length;
      me.value = pe[i], x.currentTarget.parentElement?.querySelectorAll("button")[i]?.focus();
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
    }), At = re(() => Me.value?.ranges?.[0]), Mn = [
      { key: "textId", label: "单位点位" },
      { key: "fractionDigitsId", label: "小数位点位" }
    ];
    function Ot(x, t) {
      const i = g.value && h.value[g.value.id];
      if (!i) return;
      if (x === "fractionDigits" && t && (!Number.isInteger(Number(t)) || Number(t) < 0 || Number(t) > 20)) {
        Ae.value = "小数位须为 0 到 20 的整数。";
        return;
      }
      Ae.value = "";
      const P = { ...i.property }, G = [...P.ranges ?? []];
      G[0] = { type: 1, ...G[0], [x]: t ?? "" }, P.ranges = G, x === "text" && P.unit !== void 0 && (P.unit = t), x === "fractionDigits" && P.fractionDigits !== void 0 && (P.fractionDigits = t), h.value = { ...h.value, [i.id]: { ...i, property: P } }, Ce.value = !0;
    }
    function mt(x, t) {
      if (x === "fractionDigits" && t !== "" && (!Number.isInteger(Number(t)) || Number(t) < 0 || Number(t) > 20)) {
        Ae.value = "小数位须为 0 到 20 的整数。";
        return;
      }
      Ae.value = "", Nt({ [x]: t });
    }
    let V, yt = "", Wt = "", ct = /* @__PURE__ */ new Set();
    const ie = B(""), se = B("tools"), ce = B();
    function Et(x, t) {
      if (ie.value.trim()) return;
      t.preventDefault();
      const i = se.value === x ? "" : x;
      if (se.value = i, !i) return;
      const P = t.currentTarget;
      wn(() => {
        const G = ce.value;
        if (!G || !P) return;
        const ge = G.getBoundingClientRect(), Ze = P.getBoundingClientRect();
        (Ze.top < ge.top || Ze.bottom > ge.bottom) && (G.scrollTop += Ze.top - ge.top);
      });
    }
    const cn = B(), bt = B(!1), nt = B(!1);
    ul(() => {
      try {
        Ln();
      } catch {
        Ae.value = "无法读取本地控件库，请检查浏览器存储。";
      }
    });
    async function Xt(x) {
      const t = x.target, i = Array.from(t.files || []);
      if (t.value = "", !(!i.length || bt.value)) {
        bt.value = !0, Ae.value = je.value = "";
        try {
          const P = await Xo(i);
          ie.value = "", se.value = "open:自定义控件", nt.value = !1, je.value = "已导入 " + P + " 个控件，可拖入画布。", await wn(), ce.value?.scrollTo(0, 0);
        } catch (P) {
          Ae.value = ln(P);
        } finally {
          bt.value = !1;
        }
      }
    }
    function vn(x, t) {
      if (window.confirm("从本机控件库移除“" + t + "”？画布上的实例会保留。"))
        try {
          ke.value === "open:" + x && V?.tool("select"), Zo(x), je.value = "已移除 " + t, Ae.value = "", an.value.length || (nt.value = !1);
        } catch (i) {
          Ae.value = ln(i);
        }
    }
    const Ft = re(() => {
      const x = ie.value.trim().toLowerCase(), t = /* @__PURE__ */ new Map();
      for (const i of [...an.value, ...Bn])
        x && !(i.source + i.title + i.id).toLowerCase().includes(x) || (t.has(i.source) || t.set(i.source, []), t.get(i.source).push(i));
      return Array.from(t);
    }), fn = re(() => {
      const x = /* @__PURE__ */ new Map();
      for (const t of Qn)
        (t.group + t.title + t.name).toLowerCase().includes(ie.value.trim().toLowerCase()) && (x.has(t.group) || x.set(t.group, []), x.get(t.group).push(t));
      return Array.from(x);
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
    function oe(x) {
      const t = g.value?.id;
      !t || R.value || (X.value = { ...X.value, [t]: { ...L.value, ...x } }, Ce.value = !0);
    }
    function Ve(x) {
      const t = { ...L.value.transform, ...x };
      t.scale === void 0 && delete t.scale, t.offset === void 0 && delete t.offset, (!t.valueMap || !Object.keys(t.valueMap).length) && delete t.valueMap, oe({ transform: Object.keys(t).length ? t : void 0 });
    }
    function ot(x) {
      return X.value[x.id]?.name || (xn(x.type) || nn[x.kind]) + " · " + (x.text || x.id.slice(-5));
    }
    function gt() {
      const x = V.snapshot(), t = tl(x), i = ([ge]) => t.has(ge) || !ct.has(ge) && !!(U.value?.items?.[ge] || U.value?.svgControls?.[ge]), P = Object.fromEntries(Object.entries(h.value).filter(i)), G = Object.fromEntries(Object.entries(X.value).filter(i));
      return {
        ...U.value,
        name: be.value.trim() || "未命名画面",
        svgcontent: So(yt, Wt, x),
        items: P,
        ...Object.keys(G).length || U.value?.svgControls ? { svgControls: G } : {}
      };
    }
    function zt() {
      try {
        ne.value = gt();
      } catch (x) {
        Ae.value = ln(x);
      }
    }
    function It() {
      V && (V.onChange = void 0, V.onSelection = void 0, V.onTool = void 0, V.onZoom = void 0, V.onAutoFit = void 0, V.onClone = void 0), V = void 0, q.value = !1;
    }
    ht([A, O], () => V?.setGridSnap(A.value && O.value, 20));
    function Zt(x) {
      V?.setZoom(M.value + x);
    }
    function $t(x) {
      !q.value || R.value || g.value?.locked || V?.setGeometry(x);
    }
    function Lt(x, t) {
      if (!q.value || R.value) {
        x.preventDefault();
        return;
      }
      En(t), x.dataTransfer?.setData("application/x-fuxa-tool", t), x.dataTransfer?.setData("text/plain", t), x.dataTransfer && (x.dataTransfer.effectAllowed = "copy");
    }
    function pn() {
      if (It(), U.value = void 0, Ae.value = "", tt.value = "", je.value = "", Ce.value = !1, g.value = null, !w.current.value || xo) return;
      const { width: x, height: t } = v.componentSize, i = ut.value ? w.current.value.hmi.views.find((P) => P.id === ut.value) : el("主组态画面", x, t);
      if (!i || !Fn(i)) {
        Ae.value = "找不到可编辑的 SVG 画面。";
        return;
      }
      U.value = i, be.value = i.name, h.value = { ...i.items ?? {} }, X.value = { ...i.svgControls ?? {} }, D.value = [], wn(() => {
        I.value && mn();
      });
    }
    function mn() {
      if (q.value || !U.value) return;
      const x = U.value;
      if (V = I.value, tt.value = "", !V) {
        tt.value = "SVG 画布初始化失败。";
        return;
      }
      try {
        const { width: t, height: i } = v.componentSize;
        yt = wo(x.svgcontent || el("", t, i).svgcontent, t, i), V.onTool = (P) => {
          ke.value = P;
        }, V.onZoom = (P) => {
          M.value = P;
        }, V.onAutoFit = (P) => {
          T.value = P;
        }, Wt = V.load(cl(yt), t, i), ct = tl(Wt), D.value = V.elements(), V.setGridSnap(A.value && O.value, 20), V.onSelection = (P) => {
          g.value = P, rt.value = P?.text ?? "", P?.type && tn(P.type) && !h.value[P.id] && (h.value = {
            ...h.value,
            [P.id]: ko(P.id, P.type, xn(P.type) || nn[P.kind])
          });
        }, V.onChange = () => {
          D.value = V?.elements() ?? [], Ce.value = !0;
        }, V.onClone = (P) => {
          const G = { ...h.value }, ge = { ...X.value };
          for (const { fromId: Ze, toId: wt } of P)
            G[Ze] && (G[wt] = { ...JSON.parse(JSON.stringify(G[Ze])), id: wt }), ge[Ze] && (ge[wt] = JSON.parse(JSON.stringify(ge[Ze])));
          h.value = G, X.value = ge, Ce.value = !0;
        }, ke.value = "select", q.value = !0;
      } catch (t) {
        tt.value = ln(t);
      }
    }
    function Nt(x) {
      const t = g.value && h.value[g.value.id], i = { ...Me.value, ...x };
      if (!t || !tn(t.type)) return oe({ rules: i });
      Array.isArray(i.actions) && (i.actions = i.actions.map(
        (P) => P?.followControl ? { ...P, variableId: i.variableId, variableSrc: i.variableSrc } : P
      )), x.options && g.value?.kind === "pipe" && V?.setPipe(x.options), h.value = { ...h.value, [t.id]: { ...t, property: i } }, Ce.value = !0;
    }
    function yn(x) {
      const t = g.value && h.value[g.value.id];
      t && (h.value = { ...h.value, [t.id]: { ...t, name: x } }), oe({ name: x });
    }
    function we(x) {
      if (!tn(g.value?.type)) return oe({ tag: x ?? "" });
      L.value.tag && oe({ tag: "" }), Nt({ variableId: x || "", variableSrc: void 0 });
    }
    async function _e() {
      if (!U.value || !V || !q.value || R.value) return;
      if (!be.value.trim()) {
        Ae.value = "请输入画面名称。";
        return;
      }
      Ae.value = "", je.value = "", R.value = !0;
      try {
        const t = gt();
        await w.saveView(t), Ce.value = !1, ut.value || C("select-view", t.id), C("saved"), je.value = w.imported.value ? "已保存到导入预览。" : "画面已保存并同步到大屏。";
      } catch (t) {
        Ae.value = ln(t);
      } finally {
        R.value = !1;
      }
    }
    async function Jt() {
      if (!U.value || !V || !q.value) return U.value ?? null;
      be.value.trim() || (be.value = U.value.name || "主组态画面");
      const x = gt();
      return await w.saveView(x), U.value = x, Ce.value = !1, x;
    }
    c({ commitCurrentView: Jt, isDirty: Ce });
    function Pe(x) {
      return x.target.value;
    }
    function it(x, t) {
      !q.value || R.value || V?.reorderLayer(x, t === "up" ? "forward" : "backward");
    }
    function Gt(x, t, i) {
      if (!q.value || R.value || i) {
        x.preventDefault();
        return;
      }
      m.value = t, Z.value = null, x.dataTransfer?.setData("application/x-fuxa-layer", t), x.dataTransfer && (x.dataTransfer.effectAllowed = "move");
    }
    function bn(x, t) {
      const i = m.value || (x.dataTransfer?.types.includes("application/x-fuxa-layer") ? "__drag__" : null);
      if (!i || i === t) return;
      x.preventDefault(), x.dataTransfer && (x.dataTransfer.dropEffect = "move");
      const P = x.currentTarget;
      if (!P) return;
      const G = P.getBoundingClientRect(), ge = x.clientY - G.top < G.height / 2 ? "above" : "below";
      Z.value = { id: t, pos: ge };
    }
    function gn(x, t) {
      const i = m.value || x.dataTransfer?.getData("application/x-fuxa-layer") || "", P = Z.value?.id === t ? Z.value.pos : "above";
      m.value = null, Z.value = null, !(!i || i === t || !q.value || R.value) && (x.preventDefault(), V?.moveLayer(i, t, P));
    }
    function xt() {
      m.value = null, Z.value = null;
    }
    return ht(Ce, (x) => {
      x && (je.value = ""), C("dirty-change", x);
    }), ht([ut, () => !!w.current.value], pn, { immediate: !0 }), ht(
      [q, Xe, h, D],
      () => {
        q.value && V?.syncPreviews(Xe.value, h.value);
      },
      { flush: "post" }
    ), dl(() => {
      It();
    }), (x, t) => (r(), d("section", ss, [
      l("header", rs, [
        l("div", us, [
          l("div", ds, [
            t[68] || (t[68] = l("label", {
              class: "context-label",
              for: "view-name"
            }, "SVG 画面", -1)),
            U.value ? (r(), vt(b(Ge), {
              key: 0,
              id: "view-name",
              value: be.value,
              "onUpdate:value": [
                t[0] || (t[0] = (i) => be.value = i),
                t[1] || (t[1] = (i) => Ce.value = !0)
              ],
              size: "small",
              class: "view-name-input",
              disabled: R.value,
              placeholder: "输入画面名称",
              onPressEnter: _e
            }, null, 8, ["value", "disabled"])) : (r(), d("h1", cs, "编辑画面"))
          ]),
          W(b(Xn), {
            color: b(w).imported.value ? "orange" : "blue",
            class: "status-pill"
          }, {
            default: Se(() => [
              ee(H(b(w).imported.value ? "导入预览" : "本地组态"), 1)
            ]),
            _: 1
          }, 8, ["color"]),
          Ce.value ? (r(), vt(b(Xn), {
            key: 0,
            color: "warning",
            class: "status-pill"
          }, {
            default: Se(() => [...t[69] || (t[69] = [
              ee("未保存", -1)
            ])]),
            _: 1
          })) : j("", !0)
        ]),
        l("div", vs, [
          W(b(et), {
            size: "small",
            disabled: !q.value || R.value,
            onClick: zt
          }, {
            icon: Se(() => [
              W(b(Io), { "aria-hidden": "true" })
            ]),
            default: Se(() => [
              t[70] || (t[70] = ee(" 预览 ", -1))
            ]),
            _: 1
          }, 8, ["disabled"]),
          W(b(et), {
            size: "small",
            type: "primary",
            disabled: !q.value,
            loading: R.value,
            onClick: _e
          }, {
            icon: Se(() => [
              W(b($o), { "aria-hidden": "true" })
            ]),
            default: Se(() => [
              t[71] || (t[71] = ee(" 保存画面 ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ]),
      Ae.value || tt.value || je.value ? (r(), d("div", fs, [
        W(b(Yl), {
          message: Ae.value || tt.value || je.value,
          type: Ae.value || tt.value ? "error" : "success",
          "show-icon": ""
        }, null, 8, ["message", "type"])
      ])) : j("", !0),
      W(b(Wl), {
        open: !!ne.value,
        "wrap-class-name": "preview-dialog aw-scada-scope",
        title: "画面预览",
        width: fe.value ? fe.value.width + 2 : `min(92vw, 1440px, calc((94dvh - 64px) * ${ye.value} + 2px))`,
        footer: null,
        "z-index": 1350,
        centered: "",
        "destroy-on-close": "",
        onCancel: t[4] || (t[4] = (i) => ne.value = void 0)
      }, {
        default: Se(() => [
          ne.value ? (r(), d("div", {
            key: 0,
            class: St(["preview-stage-wrap", [F.value.textureClass, F.value.skinClass]]),
            style: on({
              background: F.value.background,
              backgroundImage: F.value.backgroundImage,
              backgroundSize: F.value.backgroundImage ? "100% 100%" : void 0,
              "--preview-ratio": ye.value,
              ...F.value.cssVars
            })
          }, [
            W(ho, {
              view: ne.value,
              "fit-content": "",
              onFrame: t[2] || (t[2] = (i) => fe.value = i),
              project: b(w).current.value,
              onNavigate: t[3] || (t[3] = (i) => ne.value = We.value.find((P) => P.id === i))
            }, null, 8, ["view", "project"])
          ], 6)) : j("", !0)
        ]),
        _: 1
      }, 8, ["open", "width"]),
      U.value ? (r(), d("div", ps, [
        l("aside", ms, [
          l("div", ys, [
            l("button", {
              type: "button",
              role: "tab",
              class: St(["sidebar-tab", { active: $.value === "library" }]),
              "aria-selected": $.value === "library",
              onClick: t[5] || (t[5] = (i) => $.value = "library")
            }, " 控件库 ", 10, bs),
            l("button", {
              type: "button",
              role: "tab",
              class: St(["sidebar-tab", { active: $.value === "layers" }]),
              "aria-selected": $.value === "layers",
              onClick: t[6] || (t[6] = (i) => $.value = "layers")
            }, [
              t[72] || (t[72] = ee(" 图层 ", -1)),
              l("span", hs, H(D.value.length), 1)
            ], 10, gs)
          ]),
          _t(l("div", xs, [
            l("div", ws, [
              l("div", ks, [
                t[73] || (t[73] = l("h2", null, "控件库", -1)),
                l("small", null, "SVG · " + H(b(Qn).length + b(Bn).length + b(an).length), 1)
              ]),
              l("div", Ss, [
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
                W(b(et), {
                  size: "small",
                  loading: bt.value,
                  onClick: t[7] || (t[7] = (i) => cn.value?.click())
                }, {
                  default: Se(() => [...t[74] || (t[74] = [
                    ee("导入控件", -1)
                  ])]),
                  _: 1
                }, 8, ["loading"]),
                b(an).length ? (r(), vt(b(et), {
                  key: 0,
                  size: "small",
                  onClick: t[8] || (t[8] = (i) => {
                    nt.value = !nt.value, se.value = "open:自定义控件";
                  })
                }, {
                  default: Se(() => [
                    ee(H(nt.value ? "完成" : "管理"), 1)
                  ]),
                  _: 1
                })) : j("", !0),
                t[75] || (t[75] = l("small", null, "SVG / JSON · 保存在本机浏览器", -1))
              ]),
              l("div", Cs, [
                W(b(Ge), {
                  value: ie.value,
                  "onUpdate:value": t[9] || (t[9] = (i) => ie.value = i),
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
              ref: ce,
              class: "library-groups"
            }, [
              !ie.value || Vt.some((i) => i.label.includes(ie.value)) ? (r(), d("details", {
                key: 0,
                open: !!ie.value || se.value === "tools",
                class: "shape-group"
              }, [
                l("summary", {
                  onClick: t[10] || (t[10] = (i) => Et("tools", i))
                }, "常用工具"),
                l("div", As, [
                  (r(!0), d(Y, null, de(Vt.filter((i) => i.label.includes(ie.value)), (i) => (r(), d("button", {
                    key: i.id,
                    class: "tool-button",
                    type: "button",
                    disabled: !q.value || R.value,
                    draggable: q.value && !R.value,
                    "aria-pressed": ke.value === i.id,
                    onDragstart: (P) => Lt(P, i.id),
                    onClick: (P) => b(V)?.tool(i.id)
                  }, [
                    W(as, {
                      tool: i.id
                    }, null, 8, ["tool"]),
                    l("span", null, H(i.label), 1)
                  ], 40, Is))), 128))
                ])
              ], 8, Ms)) : j("", !0),
              (r(!0), d(Y, null, de(Ft.value, ([i, P]) => (r(), d("details", {
                key: i,
                class: "open-symbol-group",
                open: !!ie.value || se.value === "open:" + i
              }, [
                l("summary", {
                  onClick: (G) => Et("open:" + i, G)
                }, [
                  ee(H(i) + " ", 1),
                  l("small", null, H(P.length), 1)
                ], 8, Ns),
                l("div", Ds, [
                  (r(!0), d(Y, null, de(P, (G) => (r(), d("button", {
                    key: G.id,
                    class: "tool-button",
                    type: "button",
                    disabled: !q.value || R.value,
                    draggable: q.value && !R.value && !(nt.value && G.sourceKey === "custom"),
                    "aria-label": (nt.value && G.sourceKey === "custom" ? "移除" : "插入") + G.title,
                    title: G.title + " · " + G.id,
                    "aria-pressed": ke.value === "open:" + G.id,
                    onPointerenter: (ge) => b(En)("open:" + G.id),
                    onDragstart: (ge) => Lt(ge, `open:${G.id}`),
                    onClick: (ge) => nt.value && G.sourceKey === "custom" ? vn(G.id, G.title) : b(V)?.tool(`open:${G.id}`)
                  }, [
                    l("img", {
                      src: b(_n)(G.ico),
                      alt: "",
                      loading: "lazy",
                      draggable: "false"
                    }, null, 8, Ts),
                    l("span", null, [
                      nt.value && G.sourceKey === "custom" ? (r(), d("b", Os, "移除 ")) : j("", !0),
                      ee(H(G.title), 1)
                    ])
                  ], 40, Ps))), 128))
                ])
              ], 8, $s))), 128)),
              (r(!0), d(Y, null, de(fn.value, ([i, P]) => (r(), d("details", {
                key: i,
                class: "shape-group",
                open: !!ie.value || se.value === "shape:" + i
              }, [
                l("summary", {
                  onClick: (G) => Et("shape:" + i, G)
                }, [
                  ee(H(i) + " ", 1),
                  l("small", null, H(P.length), 1)
                ], 8, Fs),
                l("div", Vs, [
                  (r(!0), d(Y, null, de(P, (G) => (r(), d("button", {
                    key: G.name,
                    class: "tool-button",
                    type: "button",
                    disabled: !q.value || R.value,
                    draggable: q.value && !R.value,
                    "aria-label": "插入" + G.title,
                    title: G.title + " · " + G.name,
                    "aria-pressed": ke.value === "library:" + G.name,
                    onDragstart: (ge) => Lt(ge, `library:${G.name}`),
                    onClick: (ge) => b(V)?.tool(`library:${G.name}`)
                  }, [
                    l("img", {
                      src: b(_n)("/legacy/shapes/" + G.ico),
                      alt: "",
                      loading: "lazy",
                      draggable: "false"
                    }, null, 8, Ls),
                    l("span", null, H(G.title), 1)
                  ], 40, zs))), 128))
                ])
              ], 8, Es))), 128)),
              ie.value && !fn.value.length && !Ft.value.length && !Vt.some((i) => i.label.includes(ie.value)) ? (r(), d("p", Gs, " 没有匹配的图形 ")) : j("", !0)
            ], 512)
          ], 512), [
            [en, $.value === "library"]
          ]),
          _t(l("div", Rs, [
            l("div", js, [
              l("h2", null, "图层 · " + H(D.value.length), 1),
              D.value.length ? (r(), d("small", Ks, "拖动或点击箭头调层级")) : j("", !0)
            ]),
            k.value.length ? (r(), d("div", Hs, [
              (r(!0), d(Y, null, de(k.value, (i, P) => (r(), d("div", {
                key: i.id,
                class: St(["layer-row", {
                  "is-selected": g.value?.ids ? g.value.ids.includes(i.id) : g.value?.id === i.id,
                  "is-dragging": m.value === i.id,
                  "drop-above": Z.value?.id === i.id && Z.value.pos === "above",
                  "drop-below": Z.value?.id === i.id && Z.value.pos === "below"
                }]),
                draggable: q.value && !R.value && !i.locked,
                onDragstart: (G) => Gt(G, i.id, i.locked),
                onDragover: (G) => bn(G, i.id),
                onDrop: (G) => gn(G, i.id),
                onDragend: xt
              }, [
                l("button", {
                  type: "button",
                  class: "side-view layer-link",
                  "aria-pressed": g.value?.ids ? g.value.ids.includes(i.id) : g.value?.id === i.id,
                  onClick: (G) => {
                    b(V)?.tool("select"), b(V)?.select(i.id);
                  }
                }, [
                  W(b(Do), {
                    class: "layer-grip",
                    "aria-hidden": "true"
                  }),
                  l("span", null, H(ot(i)), 1)
                ], 8, Us),
                l("div", Ys, [
                  l("button", {
                    type: "button",
                    class: "layer-move-btn",
                    "aria-label": "上移一层",
                    title: "上移一层",
                    disabled: !q.value || R.value || P === 0 || i.locked,
                    onClick: pt((G) => it(i.id, "up"), ["stop"])
                  }, [
                    W(b(Po), { "aria-hidden": "true" })
                  ], 8, Ws),
                  l("button", {
                    type: "button",
                    class: "layer-move-btn",
                    "aria-label": "下移一层",
                    title: "下移一层",
                    disabled: !q.value || R.value || P === k.value.length - 1 || i.locked,
                    onClick: pt((G) => it(i.id, "down"), ["stop"])
                  }, [
                    W(b(To), { "aria-hidden": "true" })
                  ], 8, Xs)
                ])
              ], 42, qs))), 128))
            ])) : (r(), d("div", Zs, [
              t[77] || (t[77] = l("p", null, "当前画面暂无图层", -1)),
              W(b(et), {
                size: "small",
                onClick: t[11] || (t[11] = (i) => $.value = "library")
              }, {
                default: Se(() => [...t[76] || (t[76] = [
                  ee("前往控件库添加", -1)
                ])]),
                _: 1
              })
            ]))
          ], 512), [
            [en, $.value === "layers"]
          ])
        ]),
        l("div", Js, [
          l("div", Bs, [
            l("button", {
              class: "tool-button",
              type: "button",
              disabled: !q.value || R.value,
              "aria-label": "选择",
              title: "选择",
              "aria-pressed": ke.value === "select",
              onClick: t[12] || (t[12] = (i) => b(V)?.tool("select"))
            }, [
              W(b(Oo), { "aria-hidden": "true" }),
              t[78] || (t[78] = l("span", null, "选择", -1))
            ], 8, Qs),
            l("button", {
              class: "tool-button",
              type: "button",
              "aria-label": "拖拽",
              title: "拖动画布",
              disabled: !q.value || R.value,
              "aria-pressed": ke.value === "pan",
              onClick: t[13] || (t[13] = (i) => b(V)?.tool("pan"))
            }, [
              W(b(Eo), { "aria-hidden": "true" }),
              t[79] || (t[79] = l("span", null, "拖拽", -1))
            ], 8, _s),
            t[81] || (t[81] = l("span", { class: "tool-divider" }, null, -1)),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "撤销",
              title: "撤销",
              disabled: !q.value || R.value,
              onClick: t[14] || (t[14] = (i) => b(V)?.undo())
            }, [
              W(b(Fo), { "aria-hidden": "true" })
            ], 8, er),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "重做",
              title: "重做",
              disabled: !q.value || R.value,
              onClick: t[15] || (t[15] = (i) => b(V)?.redo())
            }, [
              W(b(Vo), { "aria-hidden": "true" })
            ], 8, tr),
            t[82] || (t[82] = l("span", { class: "tool-divider" }, null, -1)),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              title: "显示网格",
              "aria-label": "显示网格",
              "aria-pressed": O.value,
              onClick: t[16] || (t[16] = (i) => O.value = !O.value)
            }, [
              W(b(zo), { "aria-hidden": "true" })
            ], 8, nr),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              title: "智能吸附 · 边缘、中心和可见网格（Alt 临时关闭）",
              "aria-label": "智能吸附",
              "aria-pressed": A.value,
              onClick: t[17] || (t[17] = (i) => A.value = !A.value)
            }, [
              W(b(Lo), { "aria-hidden": "true" })
            ], 8, lr),
            t[83] || (t[83] = l("span", { class: "tool-divider" }, null, -1)),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "缩小画布",
              title: "缩小画布",
              disabled: !q.value || R.value || M.value <= 0.025,
              onClick: t[18] || (t[18] = (i) => Zt(-0.25))
            }, [
              W(b(Go), { "aria-hidden": "true" })
            ], 8, or),
            l("button", {
              class: "tool-button zoom-readout",
              type: "button",
              "aria-label": "重置缩放",
              title: "重置缩放 100%",
              disabled: !q.value || R.value,
              onClick: t[19] || (t[19] = (i) => b(V)?.setZoom(1))
            }, H(Math.round(M.value * 100)) + "% ", 9, ir),
            l("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "放大画布",
              title: "放大画布",
              disabled: !q.value || R.value || M.value >= 32,
              onClick: t[20] || (t[20] = (i) => Zt(0.25))
            }, [
              W(b(Ro), { "aria-hidden": "true" })
            ], 8, ar),
            l("button", {
              class: "tool-button",
              type: "button",
              "aria-label": "适应窗口",
              title: "适应窗口大小",
              disabled: !q.value || R.value,
              "aria-pressed": T.value,
              onClick: t[21] || (t[21] = (i) => b(V)?.fitToViewport())
            }, [
              W(b(jo), { "aria-hidden": "true" }),
              t[80] || (t[80] = l("span", null, "适应窗口", -1))
            ], 8, sr)
          ]),
          W(b(Xl), {
            spinning: R.value,
            "wrapper-class-name": "draw-spin"
          }, {
            default: Se(() => [
              (r(), vt(Ka, {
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
          l("footer", rr, [
            l("span", ur, [
              l("i", {
                class: St({ active: q.value })
              }, null, 2),
              ee(" " + H(q.value ? "画布就绪" : "正在载入画布"), 1)
            ]),
            ke.value === "route" ? (r(), d("span", dr, "单击添加折点，双击或回车完成，Esc 取消")) : ke.value === "pan" ? (r(), d("span", cr, "按住鼠标拖动画布平移，Esc 返回选择")) : ke.value !== "select" ? (r(), d("span", vr, "在画布上放置" + H(b(xn)(ke.value) || b(nn)[ke.value]), 1)) : j("", !0)
          ])
        ]),
        l("aside", fr, [
          g.value?.editable && g.value.id ? (r(), d("div", pr, [
            (r(), d(Y, null, de(pe, (i, P) => l("button", {
              id: "inspector-tab-" + P,
              key: i,
              type: "button",
              role: "tab",
              "aria-selected": me.value === i,
              "aria-controls": "inspector-panel-" + P,
              tabindex: me.value === i ? 0 : -1,
              onClick: (G) => me.value = i,
              onKeydown: [
                Yn(pt((G) => Mt(G, P), ["prevent"]), ["left"]),
                Yn(pt((G) => Mt(G, P), ["prevent"]), ["right"])
              ]
            }, H(i), 41, mr)), 64))
          ])) : (r(), d("div", yr, [...t[84] || (t[84] = [
            l("h2", null, "属性配置", -1)
          ])])),
          l("div", {
            ref_key: "inspectorBody",
            ref: Fe,
            class: "inspector-body"
          }, [
            g.value?.editable && g.value.id ? (r(), d(Y, { key: 0 }, [
              _t(l("div", br, [
                l("div", gr, [
                  l("label", hr, H(b(xn)(g.value.type) || b(nn)[g.value.kind]) + "名称", 1),
                  W(b(Ge), {
                    id: "control-name",
                    value: L.value.name ?? h.value[g.value.id]?.name,
                    placeholder: b(nn)[g.value.kind],
                    "onUpdate:value": yn
                  }, null, 8, ["value", "placeholder"]),
                  ["text", "button"].includes(g.value.kind) ? (r(), d(Y, { key: 0 }, [
                    l("label", xr, H(g.value.kind === "button" ? "按钮文字" : "文本内容"), 1),
                    W(b(Ge), {
                      id: "element-text",
                      value: rt.value,
                      "onUpdate:value": t[22] || (t[22] = (i) => rt.value = i),
                      disabled: R.value,
                      onChange: t[23] || (t[23] = (i) => b(V)?.setText(rt.value))
                    }, null, 8, ["value", "disabled"])
                  ], 64)) : j("", !0),
                  l("section", wr, [
                    t[89] || (t[89] = l("h3", null, "外观", -1)),
                    l("div", kr, [
                      g.value.strokeWidth !== void 0 ? (r(), d(Y, { key: 0 }, [
                        l("label", Sr, [
                          t[85] || (t[85] = ee(" 描边颜色 ", -1)),
                          l("input", {
                            type: "color",
                            value: g.value.stroke || "#254465",
                            onChange: t[24] || (t[24] = (i) => b(V)?.style("stroke", Pe(i)))
                          }, null, 40, Cr)
                        ]),
                        l("label", null, [
                          t[86] || (t[86] = ee(" 描边宽度 ", -1)),
                          W(b(Ge), {
                            type: "number",
                            min: "0",
                            max: "500",
                            value: g.value.strokeWidth,
                            onChange: t[25] || (t[25] = (i) => b(V)?.style("stroke-width", Pe(i)))
                          }, null, 8, ["value"])
                        ])
                      ], 64)) : j("", !0),
                      l("label", null, [
                        t[87] || (t[87] = ee(" 不透明度 ", -1)),
                        W(b(Ge), {
                          type: "number",
                          min: "0",
                          max: "1",
                          step: "0.1",
                          value: g.value.opacity,
                          onChange: t[26] || (t[26] = (i) => b(V)?.style("opacity", Pe(i)))
                        }, null, 8, ["value"])
                      ]),
                      ["text", "value", "button", "progress"].includes(g.value.kind) ? (r(), d("label", Mr, [
                        t[88] || (t[88] = ee(" 字号 ", -1)),
                        W(b(Ge), {
                          type: "number",
                          min: "1",
                          max: "500",
                          value: g.value.fontSize,
                          onChange: t[27] || (t[27] = (i) => b(V)?.style("font-size", Pe(i)))
                        }, null, 8, ["value"])
                      ])) : j("", !0)
                    ])
                  ])
                ]),
                g.value.kind === "pipe" ? (r(), d("div", Ar, [
                  t[92] || (t[92] = l("h3", null, "管道样式", -1)),
                  (r(), d(Y, null, de(Ne, (i, P) => l("div", {
                    key: P,
                    class: "rule-range"
                  }, [
                    l("label", Ir, [
                      ee(H(i), 1),
                      l("input", {
                        type: "color",
                        value: dt.value[P],
                        onInput: (G) => qe(P, Pe(G))
                      }, null, 40, $r)
                    ]),
                    l("label", null, [
                      t[90] || (t[90] = ee("宽度", -1)),
                      l("input", {
                        class: "native-input",
                        type: "number",
                        min: "1",
                        max: "500",
                        value: dt.value[P + "Width"],
                        onChange: (G) => qe(P + "Width", +Pe(G))
                      }, null, 40, Nr)
                    ])
                  ])), 64)),
                  l("label", null, [
                    t[91] || (t[91] = ee("流体间距", -1)),
                    l("input", {
                      class: "native-input",
                      type: "number",
                      min: "1",
                      max: "500",
                      value: dt.value.contentSpace,
                      onChange: t[28] || (t[28] = (i) => qe("contentSpace", +Pe(i)))
                    }, null, 40, Dr)
                  ])
                ])) : j("", !0),
                l("div", Pr, [
                  t[97] || (t[97] = l("h3", null, "位置与尺寸", -1)),
                  l("div", Tr, [
                    l("div", null, [
                      t[93] || (t[93] = l("label", { for: "geom-x" }, "X", -1)),
                      l("input", {
                        id: "geom-x",
                        class: "native-input",
                        type: "number",
                        step: "any",
                        value: g.value.x ?? "",
                        disabled: R.value || g.value.locked,
                        onChange: t[29] || (t[29] = (i) => $t({ x: Number(Pe(i)) }))
                      }, null, 40, Or)
                    ]),
                    l("div", null, [
                      t[94] || (t[94] = l("label", { for: "geom-y" }, "Y", -1)),
                      l("input", {
                        id: "geom-y",
                        class: "native-input",
                        type: "number",
                        step: "any",
                        value: g.value.y ?? "",
                        disabled: R.value || g.value.locked,
                        onChange: t[30] || (t[30] = (i) => $t({ y: Number(Pe(i)) }))
                      }, null, 40, Er)
                    ]),
                    l("div", null, [
                      t[95] || (t[95] = l("label", { for: "geom-w" }, "宽度", -1)),
                      l("input", {
                        id: "geom-w",
                        class: "native-input",
                        type: "number",
                        min: "4",
                        step: "any",
                        value: g.value.width ?? "",
                        disabled: R.value || g.value.locked,
                        onChange: t[31] || (t[31] = (i) => $t({ width: Number(Pe(i)) }))
                      }, null, 40, Fr)
                    ]),
                    l("div", null, [
                      t[96] || (t[96] = l("label", { for: "geom-h" }, "高度", -1)),
                      l("input", {
                        id: "geom-h",
                        class: "native-input",
                        type: "number",
                        min: "4",
                        step: "any",
                        value: g.value.height ?? "",
                        disabled: R.value || g.value.locked,
                        onChange: t[32] || (t[32] = (i) => $t({ height: Number(Pe(i)) }))
                      }, null, 40, Vr)
                    ])
                  ]),
                  t[98] || (t[98] = l("label", { for: "geom-angle" }, "旋转角度 (°)", -1)),
                  l("input", {
                    id: "geom-angle",
                    class: "native-input",
                    type: "number",
                    step: "any",
                    value: g.value.angle ?? 0,
                    disabled: R.value || g.value.locked,
                    onChange: t[33] || (t[33] = (i) => $t({ angle: Number(Pe(i)) }))
                  }, null, 40, zr),
                  l("code", Lr, H(g.value.id), 1)
                ])
              ], 512), [
                [en, me.value === "属性"]
              ]),
              _t(l("div", Gr, [
                l("div", Rr, [
                  t[127] || (t[127] = l("h3", null, "数据绑定", -1)),
                  $e.value.length || xe.value ? (r(), d(Y, { key: 0 }, [
                    t[99] || (t[99] = l("label", { for: "tag-picker" }, "绑定点位", -1)),
                    W(b(Zn), {
                      id: "tag-picker",
                      value: xe.value || void 0,
                      "show-search": "",
                      "allow-clear": "",
                      placeholder: $e.value.length ? "固定值或选择点位" : "暂无点位，使用固定值",
                      disabled: R.value,
                      "onUpdate:value": t[34] || (t[34] = (i) => we(i != null ? String(i) : void 0))
                    }, {
                      default: Se(() => [
                        xe.value && !$e.value.some((i) => i.id === xe.value) ? (r(), vt(b(Pn), {
                          key: 0,
                          value: xe.value
                        }, {
                          default: Se(() => [
                            ee(H(xe.value), 1)
                          ]),
                          _: 1
                        }, 8, ["value"])) : j("", !0),
                        (r(!0), d(Y, null, de($e.value, (i) => (r(), vt(b(Pn), {
                          key: i.id,
                          value: i.id
                        }, {
                          default: Se(() => [
                            ee(H(i.device) + " / " + H(i.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["value", "placeholder", "disabled"])
                  ], 64)) : j("", !0),
                  !xe.value && g.value.kind !== "text" ? (r(), d(Y, { key: 1 }, [
                    t[100] || (t[100] = l("label", { for: "fixed-value" }, "固定值", -1)),
                    W(b(Ge), {
                      id: "fixed-value",
                      value: L.value.fixed ?? (L.value.field ? "" : g.value.kind === "bar" ? "60" : g.value.kind === "progress" ? "50" : ["pump", "valve", "lamp", "semaphore"].includes(g.value.kind) ? "1" : ""),
                      placeholder: Q.value ? "留空保持原色" : "输入展示值",
                      "onUpdate:value": t[35] || (t[35] = (i) => oe({ fixed: i }))
                    }, null, 8, ["value", "placeholder"])
                  ], 64)) : j("", !0),
                  xe.value ? j("", !0) : (r(), d(Y, { key: 2 }, [
                    Ke.value.length || L.value.sourceId ? (r(), d(Y, { key: 0 }, [
                      t[102] || (t[102] = l("label", { for: "data-source" }, "数据来源", -1)),
                      l("select", {
                        id: "data-source",
                        class: "native-select",
                        value: L.value.sourceId ?? "",
                        disabled: R.value,
                        onChange: t[36] || (t[36] = (i) => oe({ sourceId: i.target.value || void 0 }))
                      }, [
                        t[101] || (t[101] = l("option", { value: "" }, "固定值 / 本地字段", -1)),
                        L.value.sourceId && !Ke.value.some((i) => i.id === L.value.sourceId) ? (r(), d("option", {
                          key: 0,
                          value: L.value.sourceId
                        }, H(L.value.sourceId), 9, Kr)) : j("", !0),
                        (r(!0), d(Y, null, de(Ke.value, (i) => (r(), d("option", {
                          key: i.id,
                          value: i.id
                        }, H(i.name) + " (" + H(i.id) + ")", 9, Hr))), 128))
                      ], 40, jr)
                    ], 64)) : j("", !0),
                    t[107] || (t[107] = l("label", { for: "field-name" }, "业务数据字段（可选）", -1)),
                    W(zn, {
                      id: "field-name",
                      label: "业务数据字段",
                      value: L.value.field,
                      source: L.value.sourceId,
                      fields: Ke.value?.find((i) => i.id === L.value.sourceId)?.sampleFields,
                      onChange: t[37] || (t[37] = (i) => oe({ field: i }))
                    }, null, 8, ["value", "source", "fields"]),
                    g.value.kind !== "text" || L.value.field || L.value.sourceId ? (r(), d("section", qr, [
                      t[106] || (t[106] = l("h3", null, "数据转换（换算 / 值映射）", -1)),
                      l("div", Ur, [
                        l("div", Yr, [
                          l("div", null, [
                            t[103] || (t[103] = l("label", { for: "tb-scale" }, "倍率", -1)),
                            l("input", {
                              id: "tb-scale",
                              class: "native-input",
                              type: "number",
                              step: "any",
                              placeholder: "1",
                              value: L.value.transform?.scale ?? "",
                              disabled: R.value,
                              onChange: t[38] || (t[38] = (i) => Ve({ scale: i.target.value === "" ? void 0 : Number(i.target.value) }))
                            }, null, 40, Wr)
                          ]),
                          l("div", null, [
                            t[104] || (t[104] = l("label", { for: "tb-offset" }, "偏移", -1)),
                            l("input", {
                              id: "tb-offset",
                              class: "native-input",
                              type: "number",
                              step: "any",
                              placeholder: "0",
                              value: L.value.transform?.offset ?? "",
                              disabled: R.value,
                              onChange: t[39] || (t[39] = (i) => Ve({ offset: i.target.value === "" ? void 0 : Number(i.target.value) }))
                            }, null, 40, Xr)
                          ])
                        ]),
                        t[105] || (t[105] = l("label", { for: "tb-valuemap" }, "值映射（每行 原值=目标值）", -1)),
                        l("textarea", {
                          id: "tb-valuemap",
                          class: "native-textarea",
                          rows: "2",
                          placeholder: `RUNNING=1
STOPPED=0`,
                          value: b(jl)(L.value.transform?.valueMap),
                          disabled: R.value,
                          onChange: t[40] || (t[40] = (i) => Ve({ valueMap: b(Rl)(i.target.value) }))
                        }, null, 40, Zr)
                      ])
                    ])) : j("", !0)
                  ], 64)),
                  Q.value && (xe.value || L.value.fixed || L.value.field || ["pump", "valve", "lamp"].includes(g.value.kind)) ? (r(), d(Y, { key: 3 }, [
                    t[108] || (t[108] = l("label", { for: "threshold" }, "亮起阈值（大于或等于）", -1)),
                    W(b(Ge), {
                      id: "threshold",
                      type: "number",
                      value: L.value.threshold ?? 1,
                      "onUpdate:value": t[41] || (t[41] = (i) => oe({ threshold: Number(i) }))
                    }, null, 8, ["value"]),
                    t[109] || (t[109] = l("p", { class: "inspector-hint" }, "达到阈值时使用填充色，低于阈值时显示灰色。", -1))
                  ], 64)) : j("", !0),
                  g.value.kind === "bar" ? (r(), d(Y, { key: 4 }, [
                    t[110] || (t[110] = l("label", { for: "bar-max" }, "最大值", -1)),
                    W(b(Ge), {
                      id: "bar-max",
                      type: "number",
                      min: "1",
                      value: L.value.max ?? 100,
                      onChange: t[42] || (t[42] = (i) => oe({ max: Math.max(1, Number(Pe(i)) || 100) }))
                    }, null, 8, ["value"])
                  ], 64)) : j("", !0),
                  De.value ? (r(), d(Y, { key: 5 }, [
                    De.value.hasTitleText ? (r(), d(Y, { key: 0 }, [
                      t[111] || (t[111] = l("label", { for: "tb-title" }, "面板标题", -1)),
                      W(b(Ge), {
                        id: "tb-title",
                        value: L.value.title ?? "",
                        placeholder: De.value.defaultTitle || "",
                        disabled: R.value,
                        "onUpdate:value": t[43] || (t[43] = (i) => oe({ title: i }))
                      }, null, 8, ["value", "placeholder", "disabled"])
                    ], 64)) : j("", !0),
                    !xe.value && De.value.modes?.length ? (r(), d(Y, { key: 1 }, [
                      t[113] || (t[113] = l("label", { for: "tb-mode" }, "当前模式", -1)),
                      l("select", {
                        id: "tb-mode",
                        class: "native-select",
                        value: L.value.fixed ?? "",
                        disabled: R.value,
                        onChange: t[44] || (t[44] = (i) => oe({ fixed: i.target.value }))
                      }, [
                        t[112] || (t[112] = l("option", { value: "" }, "默认 (Filter)", -1)),
                        (r(!0), d(Y, null, de(De.value.modes, (i) => (r(), d("option", {
                          key: i.value,
                          value: i.value
                        }, H(i.label), 9, Br))), 128))
                      ], 40, Jr)
                    ], 64)) : j("", !0),
                    !xe.value && De.value.hasStateSwitch ? (r(), d(Y, { key: 2 }, [
                      t[115] || (t[115] = l("label", { for: "tb-switch" }, "开关状态", -1)),
                      l("select", {
                        id: "tb-switch",
                        class: "native-select",
                        value: L.value.fixed ?? "",
                        disabled: R.value,
                        onChange: t[45] || (t[45] = (i) => oe({ fixed: i.target.value }))
                      }, [
                        t[114] || (t[114] = l("option", { value: "" }, "默认状态", -1)),
                        l("option", _r, H(De.value.stateLabels?.[0] || "开启"), 1),
                        l("option", eu, H(De.value.stateLabels?.[1] || "关闭"), 1)
                      ], 40, Qr)
                    ], 64)) : j("", !0),
                    De.value.hasPowerSwitch ? (r(), d(Y, { key: 3 }, [
                      t[119] || (t[119] = l("label", { for: "tb-power-fixed" }, "开关状态", -1)),
                      l("select", {
                        id: "tb-power-fixed",
                        class: "native-select",
                        value: L.value.powerFixed ?? "",
                        disabled: R.value,
                        onChange: t[46] || (t[46] = (i) => oe({ powerFixed: i.target.value }))
                      }, [...t[116] || (t[116] = [
                        l("option", { value: "" }, "默认状态", -1),
                        l("option", { value: "1" }, "运行 (开启)", -1),
                        l("option", { value: "0" }, "停止 (关闭)", -1)
                      ])], 40, tu),
                      Ke.value.length || L.value.powerSourceId ? (r(), d(Y, { key: 0 }, [
                        t[118] || (t[118] = l("label", { for: "tb-power-source" }, "开关数据源", -1)),
                        l("select", {
                          id: "tb-power-source",
                          class: "native-select",
                          value: L.value.powerSourceId ?? "",
                          disabled: R.value,
                          onChange: t[47] || (t[47] = (i) => oe({ powerSourceId: i.target.value || void 0 }))
                        }, [
                          t[117] || (t[117] = l("option", { value: "" }, "固定值 / 本地字段", -1)),
                          L.value.powerSourceId && !Ke.value.some((i) => i.id === L.value.powerSourceId) ? (r(), d("option", {
                            key: 0,
                            value: L.value.powerSourceId
                          }, H(L.value.powerSourceId), 9, lu)) : j("", !0),
                          (r(!0), d(Y, null, de(Ke.value, (i) => (r(), d("option", {
                            key: i.id,
                            value: i.id
                          }, H(i.name) + " (" + H(i.id) + ")", 9, ou))), 128))
                        ], 40, nu)
                      ], 64)) : j("", !0),
                      t[120] || (t[120] = l("label", { for: "tb-power-field" }, "开关业务字段（可选）", -1)),
                      W(zn, {
                        id: "tb-power-field",
                        label: "开关业务字段",
                        value: L.value.powerField,
                        source: L.value.powerSourceId,
                        fields: Ke.value?.find((i) => i.id === L.value.powerSourceId)?.sampleFields,
                        onChange: t[48] || (t[48] = (i) => oe({ powerField: i }))
                      }, null, 8, ["value", "source", "fields"])
                    ], 64)) : j("", !0),
                    Qe.value ? (r(), d(Y, { key: 4 }, [
                      t[122] || (t[122] = l("label", { for: "tb-alarm-fixed" }, "告警标志状态", -1)),
                      l("select", {
                        id: "tb-alarm-fixed",
                        class: "native-select",
                        value: L.value.alarmFixed ?? "",
                        disabled: R.value,
                        onChange: t[49] || (t[49] = (i) => oe({ alarmFixed: i.target.value }))
                      }, [...t[121] || (t[121] = [
                        l("option", { value: "" }, "正常（无告警）", -1),
                        l("option", { value: "1" }, "严重告警（红标）", -1),
                        l("option", { value: "warning" }, "警告（黄标）", -1)
                      ])], 40, iu)
                    ], 64)) : j("", !0),
                    De.value.hasLevel ? (r(), d("div", au, [
                      l("div", null, [
                        t[123] || (t[123] = l("label", { for: "tb-min" }, "量程下限", -1)),
                        W(b(Ge), {
                          id: "tb-min",
                          type: "number",
                          value: L.value.min ?? De.value.defaultMin ?? 0,
                          disabled: R.value,
                          "onUpdate:value": t[50] || (t[50] = (i) => oe({ min: i === "" ? void 0 : Number(i) }))
                        }, null, 8, ["value", "disabled"])
                      ]),
                      l("div", null, [
                        t[124] || (t[124] = l("label", { for: "tb-max" }, "量程上限", -1)),
                        W(b(Ge), {
                          id: "tb-max",
                          type: "number",
                          value: L.value.max ?? De.value.defaultMax ?? 100,
                          disabled: R.value,
                          "onUpdate:value": t[51] || (t[51] = (i) => oe({ max: i === "" ? void 0 : Number(i) }))
                        }, null, 8, ["value", "disabled"])
                      ])
                    ])) : j("", !0),
                    De.value.hasValueText ? (r(), d("div", su, [
                      l("div", null, [
                        t[125] || (t[125] = l("label", { for: "tb-unit" }, "单位", -1)),
                        W(b(Ge), {
                          id: "tb-unit",
                          value: Me.value?.unit ?? "",
                          placeholder: De.value.defaultUnit || "默认",
                          disabled: R.value,
                          "onUpdate:value": t[52] || (t[52] = (i) => mt("unit", i))
                        }, null, 8, ["value", "placeholder", "disabled"])
                      ]),
                      l("div", null, [
                        t[126] || (t[126] = l("label", { for: "tb-digits" }, "小数位", -1)),
                        W(b(Ge), {
                          id: "tb-digits",
                          type: "number",
                          min: "0",
                          max: "20",
                          value: Me.value?.fractionDigits ?? "",
                          disabled: R.value,
                          "onUpdate:value": t[53] || (t[53] = (i) => mt("fractionDigits", i))
                        }, null, 8, ["value", "disabled"])
                      ])
                    ])) : j("", !0),
                    Yt.value ? (r(), d("p", ru, H(Yt.value), 1)) : j("", !0)
                  ], 64)) : j("", !0)
                ]),
                g.value.kind === "value" && (!At.value?.type || [1, "1", "output", "unit"].includes(At.value.type)) ? (r(), d("div", uu, [
                  l("div", du, [
                    l("div", null, [
                      t[128] || (t[128] = l("label", { for: "unit" }, "单位", -1)),
                      W(b(Ge), {
                        id: "unit",
                        value: Me.value?.unit ?? At.value?.text,
                        disabled: R.value,
                        "onUpdate:value": t[54] || (t[54] = (i) => Ot("text", i))
                      }, null, 8, ["value", "disabled"])
                    ]),
                    l("div", null, [
                      t[129] || (t[129] = l("label", { for: "digits" }, "小数位", -1)),
                      W(b(Ge), {
                        id: "digits",
                        type: "number",
                        min: "0",
                        max: "20",
                        value: Me.value?.fractionDigits ?? At.value?.fractionDigits,
                        disabled: R.value,
                        "onUpdate:value": t[55] || (t[55] = (i) => Ot("fractionDigits", i))
                      }, null, 8, ["value", "disabled"])
                    ])
                  ]),
                  $e.value.length ? (r(), d("section", {
                    key: g.value.id,
                    class: "format-options"
                  }, [
                    t[130] || (t[130] = l("h3", null, "动态单位与小数位", -1)),
                    l("div", cu, [
                      (r(), d(Y, null, de(Mn, (i) => (r(), d(Y, {
                        key: i.key
                      }, [
                        l("label", {
                          for: i.key
                        }, H(i.label), 9, vu),
                        W(b(Zn), {
                          id: i.key,
                          "show-search": "",
                          "allow-clear": "",
                          placeholder: "使用固定设置",
                          value: At.value?.[i.key] || void 0,
                          disabled: R.value,
                          "onUpdate:value": (P) => Ot(i.key, P != null ? String(P) : void 0)
                        }, {
                          default: Se(() => [
                            (r(!0), d(Y, null, de($e.value, (P) => (r(), vt(b(Pn), {
                              key: P.id,
                              value: P.id
                            }, {
                              default: Se(() => [
                                ee(H(P.device) + " / " + H(P.name), 1)
                              ]),
                              _: 2
                            }, 1032, ["value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["id", "value", "disabled", "onUpdate:value"])
                      ], 64))), 64))
                    ])
                  ])) : j("", !0)
                ])) : j("", !0)
              ], 512), [
                [en, me.value === "数据"]
              ]),
              _t(l("div", fu, [
                l("div", pu, [
                  (r(), vt(ra, {
                    key: g.value.id,
                    kind: g.value.kind,
                    type: g.value.type,
                    property: Me.value || {},
                    tags: $e.value,
                    "data-sources": Ke.value,
                    views: He.value,
                    onPatch: Nt
                  }, null, 8, ["kind", "type", "property", "tags", "data-sources", "views"]))
                ]),
                l("div", mu, [
                  t[140] || (t[140] = l("h3", null, "快捷交互", -1)),
                  t[141] || (t[141] = l("label", { for: "click-action" }, "点击控件时", -1)),
                  l("select", {
                    id: "click-action",
                    class: "native-select",
                    value: L.value.action || "none",
                    onChange: t[56] || (t[56] = (i) => oe({ action: i.target.value }))
                  }, [
                    t[131] || (t[131] = l("option", { value: "none" }, "无操作", -1)),
                    t[132] || (t[132] = l("option", { value: "message" }, "弹出提示", -1)),
                    He.value.length ? (r(), d("option", bu, "切换画面")) : j("", !0),
                    t[133] || (t[133] = l("option", { value: "toggle" }, "切换控件显隐", -1))
                  ], 40, yu),
                  L.value.action === "message" ? (r(), d(Y, { key: 0 }, [
                    t[134] || (t[134] = l("label", { for: "click-message" }, "提示内容", -1)),
                    W(b(Zl), {
                      id: "click-message",
                      value: L.value.message,
                      rows: 2,
                      placeholder: "用 {value} 显示当前值",
                      "onUpdate:value": t[57] || (t[57] = (i) => oe({ message: i }))
                    }, null, 8, ["value"])
                  ], 64)) : j("", !0),
                  L.value.action === "navigate" && He.value.length ? (r(), d(Y, { key: 1 }, [
                    t[136] || (t[136] = l("label", { for: "click-view" }, "目标画面", -1)),
                    l("select", {
                      id: "click-view",
                      class: "native-select",
                      value: L.value.destination ?? "",
                      onChange: t[58] || (t[58] = (i) => oe({ destination: i.target.value }))
                    }, [
                      t[135] || (t[135] = l("option", { value: "" }, "请选择画面", -1)),
                      (r(!0), d(Y, null, de(He.value, (i) => (r(), d("option", {
                        key: i.id,
                        value: i.id
                      }, H(i.name), 9, hu))), 128))
                    ], 40, gu),
                    t[137] || (t[137] = l("p", { class: "inspector-hint" }, "在预览或运行时点击该控件，即可切换到目标画面。", -1))
                  ], 64)) : j("", !0),
                  L.value.action === "toggle" ? (r(), d(Y, { key: 2 }, [
                    t[139] || (t[139] = l("label", { for: "click-target" }, "目标控件", -1)),
                    l("select", {
                      id: "click-target",
                      class: "native-select",
                      value: L.value.target ?? "",
                      onChange: t[59] || (t[59] = (i) => oe({ target: i.target.value }))
                    }, [
                      t[138] || (t[138] = l("option", { value: "" }, "请选择控件", -1)),
                      (r(!0), d(Y, null, de(D.value.filter((i) => i.id !== g.value?.id), (i) => (r(), d("option", {
                        key: i.id,
                        value: i.id
                      }, H(ot(i)), 9, wu))), 128))
                    ], 40, xu)
                  ], 64)) : j("", !0)
                ])
              ], 512), [
                [en, me.value === "功能"]
              ])
            ], 64)) : (g.value?.count ?? 0) > 1 ? (r(), d("div", ku, [
              t[150] || (t[150] = l("h3", null, "多选操作", -1)),
              l("p", Su, "已选中 " + H(g.value?.count) + " 个控件", 1),
              t[151] || (t[151] = l("label", null, "对齐", -1)),
              l("div", Cu, [
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked,
                  onClick: t[60] || (t[60] = (i) => b(V)?.align("left"))
                }, {
                  default: Se(() => [...t[142] || (t[142] = [
                    ee("左对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked,
                  onClick: t[61] || (t[61] = (i) => b(V)?.align("center-x"))
                }, {
                  default: Se(() => [...t[143] || (t[143] = [
                    ee("水平居中", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked,
                  onClick: t[62] || (t[62] = (i) => b(V)?.align("right"))
                }, {
                  default: Se(() => [...t[144] || (t[144] = [
                    ee("右对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked,
                  onClick: t[63] || (t[63] = (i) => b(V)?.align("top"))
                }, {
                  default: Se(() => [...t[145] || (t[145] = [
                    ee("顶对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked,
                  onClick: t[64] || (t[64] = (i) => b(V)?.align("center-y"))
                }, {
                  default: Se(() => [...t[146] || (t[146] = [
                    ee("垂直居中", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked,
                  onClick: t[65] || (t[65] = (i) => b(V)?.align("bottom"))
                }, {
                  default: Se(() => [...t[147] || (t[147] = [
                    ee("底对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ]),
              t[152] || (t[152] = l("label", null, "分布", -1)),
              l("div", Mu, [
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked || (g.value?.count ?? 0) < 3,
                  onClick: t[66] || (t[66] = (i) => b(V)?.distribute("horizontal"))
                }, {
                  default: Se(() => [...t[148] || (t[148] = [
                    ee(" 水平等距 ", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                W(b(et), {
                  size: "small",
                  disabled: R.value || g.value?.locked || (g.value?.count ?? 0) < 3,
                  onClick: t[67] || (t[67] = (i) => b(V)?.distribute("vertical"))
                }, {
                  default: Se(() => [...t[149] || (t[149] = [
                    ee(" 垂直等距 ", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ])) : g.value ? (r(), d("p", Iu, "该旧控件暂不支持配置。")) : (r(), d("p", Au, "选择画布中的控件以配置属性。")),
            he.value ? (r(), d("p", $u, "已保留 " + H(he.value) + " 个旧版控件的配置。", 1)) : j("", !0)
          ], 512)
        ])
      ])) : j("", !0)
    ]));
  }
}), Du = /* @__PURE__ */ dn(Nu, [["__scopeId", "data-v-31aab7a5"]]), Pu = { class: "asce-backdrop" }, Tu = { class: "asce-topbar" }, Ou = { class: "asce-brand" }, Eu = ["disabled"], Fu = { class: "asce-brand-icon" }, Vu = { class: "asce-body" }, Wu = {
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
    const g = re(() => T.current.value.hmi.views.filter(Fn)), h = (() => {
      const L = p.node?.props?.scadaViewId;
      if (L && g.value.some((be) => be.id === L)) return L;
      const Q = T.current.value.hmi.layout?.start;
      return Q && g.value.some((be) => be.id === Q) ? Q : g.value[0]?.id || "";
    })(), X = B(h), D = B(!1), k = B(null), m = B(null), Z = {
      token: {
        colorPrimary: "#0f6cbd",
        borderRadius: 6
      }
    };
    function $() {
      return m.value || document.body;
    }
    function ne() {
      return {
        scadaProject: T.getSnapshot(),
        scadaViewId: X.value
      };
    }
    function fe() {
      v("save", ne());
    }
    async function ye() {
      if (!D.value) {
        D.value = !0;
        try {
          const L = await k.value?.commitCurrentView?.();
          L?.id && (X.value = L.id), v("apply", ne());
        } finally {
          D.value = !1;
        }
      }
    }
    return (L, Q) => (r(), d("div", Pu, [
      l("section", {
        ref_key: "modalRoot",
        ref: m,
        class: "asce-editor aw-scada-scope",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "工业组态编辑器",
        onKeydown: Q[2] || (Q[2] = pt(() => {
        }, ["stop"]))
      }, [
        W(b(Jl), {
          locale: b(Bl),
          theme: Z,
          "get-popup-container": $
        }, {
          default: Se(() => [
            l("header", Tu, [
              l("div", Ou, [
                l("button", {
                  type: "button",
                  class: "asce-back-btn",
                  "aria-label": "保存并返回大屏",
                  title: "保存并返回大屏",
                  disabled: D.value,
                  onClick: ye
                }, [
                  (r(), vt(Vl(D.value ? b(Ko) : b(qo)), {
                    class: St({ spin: D.value }),
                    size: 18
                  }, null, 8, ["class"]))
                ], 8, Eu),
                l("span", Fu, [
                  W(b(Uo), {
                    size: 20,
                    "stroke-width": 1.6
                  })
                ]),
                l("div", null, [
                  Q[4] || (Q[4] = l("strong", null, [
                    ee("SCADA Studio "),
                    l("i", null, "SVG")
                  ], -1)),
                  l("small", null, [
                    Q[3] || (Q[3] = ee("组态工作区", -1)),
                    W(b(Ho), { size: 10 }),
                    ee(H(a.node?.name || "工业组态"), 1)
                  ])
                ])
              ])
            ]),
            l("div", Vu, [
              W(Du, {
                ref_key: "editorRef",
                ref: k,
                "view-id": X.value,
                "component-size": { width: b(C), height: b(w) },
                "panel-style": a.node.style,
                "host-theme": a.theme,
                "screen-bg": I.value,
                onSelectView: Q[0] || (Q[0] = (be) => X.value = be),
                onSourceIds: Q[1] || (Q[1] = (be) => A.value = be),
                onSaved: fe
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
  Wu as default
};
