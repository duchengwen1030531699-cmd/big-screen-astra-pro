import { defineComponent as sl, computed as ce, openBlock as r, createElementBlock as u, createElementVNode as n, createTextVNode as q, toDisplayString as W, createCommentVNode as U, Fragment as B, renderList as ve, unref as b, ref as X, shallowRef as xt, onMounted as In, onUnmounted as dn, normalizeClass as yt, withModifiers as kt, normalizeStyle as il, createBlock as Ye, Teleport as An, nextTick as Cl, watch as _t, createVNode as z, withCtx as ye, withDirectives as Je, vShow as el, withKeys as ql, resolveDynamicComponent as El, vModelText as Tt, vModelSelect as Kl, reactive as Nn } from "vue";
import { Input as je, Tag as Yl, Button as Re, Alert as zl, Modal as Dn, Spin as Tn, Select as Xl, SelectOption as Vl, Textarea as Pn, message as Vn, ConfigProvider as On } from "ant-design-vue";
import Fn from "ant-design-vue/es/locale/zh_CN";
import { t as $l, a as Ol, k as Ke, s as En, e as zn, b as Ln, c as xl, m as Jl, v as bt, d as Un, p as Ll, f as gt, g as zt, S as qt, h as Gn, j as Pt, V as Rn, l as jn, n as Wn, o as Hn, q as Bn, r as qn, u as vn, w as Kn, i as Ul, x as Yn, y as tl, z as Xn, A as Zl, B as Ql, D as Jn, C as _l, E as kl, F as ll, G as Zn, H as Qn, I as wl, J as _n, K as en, L as eo, M as tn, N as to, O as lo, P as no, Q as oo, R as ao, T as io } from "./scada-scope-CsXY1siw.js";
import { EyeOutlined as so, SaveOutlined as ro, SearchOutlined as uo, HolderOutlined as vo, ArrowUpOutlined as co, ArrowDownOutlined as po, SelectOutlined as fo, DragOutlined as mo, UndoOutlined as bo, RedoOutlined as go, TableOutlined as yo, ZoomOutOutlined as ho, ZoomInOutlined as xo, FullscreenOutlined as ko, ApiOutlined as wo, ThunderboltOutlined as So, CloudServerOutlined as Mo } from "@ant-design/icons-vue";
import { b as rl } from "./ScreenPlayer-8OJsaJO-.js";
import { O as ze, L as Co, g as $o } from "./editor-BOEWnTaE.js";
import { E as ln, e as Io } from "./context-mhyp4Uo8.js";
import { A as Ao } from "./arrow-left-DtaowkWz.js";
import { W as No } from "./workflow-Bb9RuY1G.js";
const Do = { class: "rules" }, To = { class: "rule-section" }, Po = ["value"], Vo = { class: "rule-section" }, Oo = { class: "rule-stack" }, Fo = ["value"], Eo = ["value"], zo = ["value"], Lo = ["value"], Uo = ["value"], Go = ["value"], Ro = ["value"], jo = { id: "alarm-field-suggestions" }, Wo = ["value"], Ho = { key: 2 }, Bo = { class: "color-line" }, qo = ["value"], Ko = {
  key: 0,
  class: "rule"
}, Yo = { class: "pair" }, Xo = ["value", "onChange"], Jo = ["value", "onChange"], Zo = { class: "color-line" }, Qo = ["value", "onInput"], _o = { class: "color-line" }, ea = ["value", "onInput"], ta = { key: 0 }, la = ["value", "onInput"], na = { key: 1 }, oa = ["onClick"], aa = ["value", "onChange"], ia = ["value"], sa = ["value", "onChange"], ra = ["value"], ua = ["value"], da = ["value", "onInput"], va = {
  key: 2,
  class: "pair"
}, ca = ["value", "onChange"], pa = ["value", "onChange"], fa = {
  key: 4,
  class: "pair"
}, ma = ["value", "onInput"], ba = { class: "pair" }, ga = ["value", "onChange"], ya = ["value", "onChange"], ha = { key: 1 }, xa = ["onClick"], ka = ["value", "onChange"], wa = ["value"], Sa = ["value", "onChange"], Ma = ["disabled", "value"], Ca = { key: 0 }, $a = ["disabled", "value", "onChange"], Ia = { value: "" }, Aa = ["value"], Na = { key: 0 }, Da = ["value", "onInput"], Ta = { key: 1 }, Pa = ["value", "onInput"], Va = { key: 1 }, Oa = ["onClick"], Fa = /* @__PURE__ */ sl({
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
  setup(i, { emit: p }) {
    const f = ["onpage", "ondialog", "onwindow"], h = i, G = p, C = ce(() => Array.isArray(h.property.ranges) ? h.property.ranges : []), O = ce(() => Array.isArray(h.property.actions) ? h.property.actions : []), F = ce(() => Array.isArray(h.property.events) ? h.property.events : []), H = ce(() => h.kind === "pipe" ? { clockwise: "正向流动", anticlockwise: "反向流动", stop: "停止流动", hidecontent: "隐藏流体", blink: "闪烁" } : $l(h.type)?.hasFluid ? {
      ...Object.fromEntries(Object.entries(Ol).filter(([Y]) => !["rotate", "downup"].includes(Y))),
      clockwise: "正向流动",
      anticlockwise: "反向流动",
      stop: "停止流动"
    } : Object.fromEntries(Object.entries(Ol).filter(([Y]) => Y !== "hidecontent"))), D = {
      blink: { interval: ["间隔 (ms)", 500] },
      clockwise: { duration: ["周期 (ms)", 1200] },
      anticlockwise: { duration: ["周期 (ms)", 1200] },
      downup: { duration: ["周期 (ms)", 1200] },
      rotate: { minAngle: ["起始角度", 0], maxAngle: ["结束角度", 90], delay: ["过渡 (ms)", 0] },
      move: { toX: ["目标 X", 0], toY: ["目标 Y", 0], duration: ["过渡 (ms)", 100] },
      moveByTags: { valueMin: ["值下限", 0], valueMax: ["值上限", 100], positionMin: ["起点", 0], positionMax: ["终点", 100], duration: ["过渡 (ms)", 100] }
    }, M = { fillA: "填充 A", fillB: "填充 B", strokeA: "描边 A", strokeB: "描边 B" };
    function $(Y) {
      return Y.target.value;
    }
    function _(Y, I) {
      const y = [...C.value];
      y[Y] = { ...y[Y], ...I }, G("patch", { ranges: y });
    }
    function Q(Y, I) {
      const y = [...O.value];
      y[Y] = { followControl: !y[Y]?.variableId && !y[Y]?.field, ...y[Y], ...I }, G("patch", { actions: y });
    }
    function w(Y, I) {
      const y = [...F.value];
      I.action === "onSetValue" && (I.action = "studioSet"), I.action === "onToggleValue" && (I.action = "studioToggle"), y[Y] = { ...y[Y], ...I }, Ke(y[Y].type) === "onLoad" && Ke(y[Y].action) === "onpage" && (y[Y] = { ...y[Y], action: "emit", actparam: "" }), G("patch", { events: y });
    }
    function le() {
      const Y = [...C.value];
      h.kind === "value" && !Y.length && Y.push({ type: 1 }), Y.push({ type: "range", min: 0, max: 100, color: "#16a37c" }), G("patch", { ranges: Y });
    }
    return (Y, I) => (r(), u("div", Do, [
      n("section", To, [
        I[8] || (I[8] = n("h3", null, "位掩码", -1)),
        n("label", null, [
          I[7] || (I[7] = q("按位与，0 表示原值", -1)),
          n("input", {
            class: "native-input",
            type: "number",
            min: "0",
            value: i.property.bitmask || 0,
            onChange: I[0] || (I[0] = (y) => G("patch", { bitmask: +$(y) }))
          }, null, 40, Po)
        ])
      ]),
      n("section", Vo, [
        I[13] || (I[13] = n("h3", null, "报警变色", -1)),
        n("div", Oo, [
          i.tags.length || i.property.alarmId ? (r(), u("select", {
            key: 0,
            class: "native-select",
            "aria-label": "报警点位",
            value: i.property.alarmId || "",
            onChange: I[1] || (I[1] = (y) => G("patch", { alarmId: $(y), alarmSrc: void 0 }))
          }, [
            I[9] || (I[9] = n("option", { value: "" }, "使用业务字段", -1)),
            i.property.alarmId && !i.tags.some((y) => y.id === i.property.alarmId) ? (r(), u("option", {
              key: 0,
              value: i.property.alarmId
            }, W(i.property.alarmId), 9, Eo)) : U("", !0),
            (r(!0), u(B, null, ve(i.tags, (y) => (r(), u("option", {
              key: y.id,
              value: y.id
            }, W(y.device) + " / " + W(y.name), 9, zo))), 128))
          ], 40, Fo)) : U("", !0),
          i.property.alarmId ? U("", !0) : (r(), u(B, { key: 1 }, [
            i.dataSources?.length || i.property.alarmSourceId ? (r(), u(B, { key: 0 }, [
              I[11] || (I[11] = n("label", { for: "alarm-source" }, "报警数据源", -1)),
              n("select", {
                id: "alarm-source",
                class: "native-select",
                value: i.property.alarmSourceId || "",
                onChange: I[2] || (I[2] = (y) => G("patch", { alarmSourceId: $(y) || void 0 }))
              }, [
                I[10] || (I[10] = n("option", { value: "" }, "默认 / 宿主推送", -1)),
                i.property.alarmSourceId && !i.dataSources?.some((y) => y.id === i.property.alarmSourceId) ? (r(), u("option", {
                  key: 0,
                  value: i.property.alarmSourceId
                }, W(i.property.alarmSourceId), 9, Uo)) : U("", !0),
                (r(!0), u(B, null, ve(i.dataSources, (y) => (r(), u("option", {
                  key: y.id,
                  value: y.id
                }, W(y.name) + " (" + W(y.id) + ")", 9, Go))), 128))
              ], 40, Lo)
            ], 64)) : U("", !0),
            n("input", {
              class: "native-input",
              "aria-label": "报警业务字段",
              list: "alarm-field-suggestions",
              value: i.property.alarmField,
              placeholder: "报警字段，非零时变色",
              onInput: I[3] || (I[3] = (y) => G("patch", { alarmField: $(y).trim() }))
            }, null, 40, Ro),
            n("datalist", jo, [
              (r(!0), u(B, null, ve(i.dataSources?.find((y) => y.id === i.property.alarmSourceId)?.sampleFields ?? [], (y) => (r(), u("option", {
                key: y,
                value: y
              }, null, 8, Wo))), 128))
            ])
          ], 64)),
          b($l)(h.type)?.hasAlarmBadges ? (r(), u("small", Ho, "0 正常，1/true 显示红色严重告警标志，2/warning 显示黄色警告标志。")) : U("", !0),
          n("label", Bo, [
            I[12] || (I[12] = q("报警颜色", -1)),
            n("input", {
              type: "color",
              value: i.property.alarmColor || "#dc2626",
              onInput: I[4] || (I[4] = (y) => G("patch", { alarmColor: $(y) }))
            }, null, 40, qo)
          ])
        ])
      ]),
      n("h3", null, [
        I[14] || (I[14] = q(" 数值区间 ", -1)),
        n("button", {
          type: "button",
          class: "link-btn",
          onClick: le
        }, "添加区间")
      ]),
      (r(!0), u(B, null, ve(C.value, (y, P) => (r(), u(B, { key: P }, [
        y && (y.min != null || y.max != null) ? (r(), u("div", Ko, [
          n("div", Yo, [
            n("label", null, [
              I[15] || (I[15] = q("下限", -1)),
              n("input", {
                class: "native-input",
                type: "number",
                value: y.min,
                onChange: (T) => _(P, { min: +$(T) })
              }, null, 40, Xo)
            ]),
            n("label", null, [
              I[16] || (I[16] = q("上限", -1)),
              n("input", {
                class: "native-input",
                type: "number",
                value: y.max,
                onChange: (T) => _(P, { max: +$(T) })
              }, null, 40, Jo)
            ]),
            n("label", Zo, [
              q(W(i.kind === "pipe" ? "管体" : "填充"), 1),
              n("input", {
                type: "color",
                value: y.color || "#16a37c",
                onInput: (T) => _(P, { color: $(T) })
              }, null, 40, Qo)
            ]),
            n("label", _o, [
              q(W(i.kind === "pipe" ? "流体" : "描边"), 1),
              n("input", {
                type: "color",
                value: y.stroke || "#254465",
                onInput: (T) => _(P, { stroke: $(T) })
              }, null, 40, ea)
            ])
          ]),
          i.kind === "progress" ? (r(), u("label", ta, [
            I[17] || (I[17] = q("单位", -1)),
            n("input", {
              class: "native-input",
              value: y.text,
              onInput: (T) => _(P, { text: $(T) })
            }, null, 40, la)
          ])) : U("", !0),
          Number(y.min) > Number(y.max) ? (r(), u("small", na, "下限应小于或等于上限")) : U("", !0),
          n("button", {
            type: "button",
            class: "danger-link",
            onClick: (T) => G("patch", { ranges: C.value.filter((S, s) => P !== s) })
          }, "移除区间", 8, oa)
        ])) : U("", !0)
      ], 64))), 128)),
      n("h3", null, [
        I[18] || (I[18] = q(" 动态效果 ", -1)),
        n("button", {
          type: "button",
          class: "link-btn",
          onClick: I[5] || (I[5] = (y) => Q(O.value.length, { type: "clockwise", range: { min: 1, max: 100 } }))
        }, "添加效果")
      ]),
      (r(!0), u(B, null, ve(O.value, (y, P) => (r(), u("div", {
        key: P,
        class: "rule"
      }, [
        y && Object.hasOwn(b(Ol), b(Ke)(y.type)) ? (r(), u(B, { key: 0 }, [
          n("select", {
            class: "native-select",
            "aria-label": "效果类型",
            value: b(Ke)(y.type),
            onChange: (T) => Q(P, { type: $(T), options: $(T) === "blink" ? { fillA: "#16a37c", fillB: "#e05244" } : {} })
          }, [
            (r(!0), u(B, null, ve(H.value, (T, S) => (r(), u("option", {
              key: S,
              value: S
            }, W(T), 9, ia))), 128))
          ], 40, aa),
          i.tags.length || y.variableId ? (r(), u("select", {
            key: 0,
            class: "native-select",
            "aria-label": "效果点位",
            value: y.followControl ? "" : y.variableId || "",
            onChange: (T) => Q(P, { variableId: $(T), followControl: !$(T), variableSrc: void 0, field: "" })
          }, [
            I[19] || (I[19] = n("option", { value: "" }, "跟随控件数据", -1)),
            y.variableId && !i.tags.some((T) => T.id === y.variableId) ? (r(), u("option", {
              key: 0,
              value: y.variableId
            }, W(y.variableId), 9, ra)) : U("", !0),
            (r(!0), u(B, null, ve(i.tags, (T) => (r(), u("option", {
              key: T.id,
              value: T.id
            }, W(T.device) + " / " + W(T.name), 9, ua))), 128))
          ], 40, sa)) : U("", !0),
          !y.variableId || y.followControl ? (r(), u("input", {
            key: 1,
            class: "native-input",
            "aria-label": "效果业务字段",
            value: y.field,
            placeholder: "默认跟随控件数据",
            onInput: (T) => Q(P, { field: $(T).trim(), followControl: !$(T).trim(), variableId: void 0 })
          }, null, 40, da)) : U("", !0),
          b(Ke)(y.type) !== "moveByTags" ? (r(), u("div", va, [
            (r(), u(B, null, ve(["min", "max"], (T) => n("label", { key: T }, [
              q(W(T === "min" ? "触发下限" : "触发上限") + " ", 1),
              n("input", {
                class: "native-input",
                type: "number",
                value: y.range?.[T],
                onChange: (S) => Q(P, { range: { ...y.range, [T]: +$(S) } })
              }, null, 40, ca)
            ])), 64))
          ])) : U("", !0),
          b(Ke)(y.type) === "moveByTags" ? (r(), u("select", {
            key: 3,
            class: "native-select",
            "aria-label": "移动方向",
            value: y.options?.axis ?? "x",
            onChange: (T) => Q(P, { options: { ...y.options, axis: $(T) } })
          }, [...I[20] || (I[20] = [
            n("option", { value: "x" }, "水平", -1),
            n("option", { value: "y" }, "垂直", -1)
          ])], 40, pa)) : U("", !0),
          b(Ke)(y.type) === "blink" ? (r(), u("div", fa, [
            (r(), u(B, null, ve(M, (T, S) => n("label", {
              key: S,
              class: "color-line"
            }, [
              q(W(T) + " ", 1),
              n("input", {
                type: "color",
                value: y.options?.[S] || "#254465",
                onInput: (s) => Q(P, { options: { ...y.options, [S]: $(s) } })
              }, null, 40, ma)
            ])), 64))
          ])) : U("", !0),
          n("div", ba, [
            (r(!0), u(B, null, ve(D[b(Ke)(y.type)], ([T, S], s) => (r(), u("label", { key: s }, [
              q(W(T) + " ", 1),
              n("input", {
                class: "native-input",
                type: "number",
                value: y.options?.[s] ?? S,
                onChange: (x) => Q(P, { options: { ...y.options, [s]: +$(x) } })
              }, null, 40, ga)
            ]))), 128)),
            n("label", null, [
              I[21] || (I[21] = q("效果位掩码", -1)),
              n("input", {
                class: "native-input",
                type: "number",
                min: "0",
                value: y.bitmask || 0,
                onChange: (T) => Q(P, { bitmask: +$(T) })
              }, null, 40, ya)
            ])
          ])
        ], 64)) : (r(), u("small", ha, "保留旧效果 " + W(y?.type), 1)),
        n("button", {
          type: "button",
          class: "danger-link",
          onClick: (T) => G("patch", { actions: O.value.filter((S, s) => P !== s) })
        }, "移除效果", 8, xa)
      ]))), 128)),
      n("h3", null, [
        I[22] || (I[22] = q(" 事件 ", -1)),
        n("button", {
          type: "button",
          class: "link-btn",
          onClick: I[6] || (I[6] = (y) => w(F.value.length, { type: "click", action: i.views.length ? "onpage" : "message" }))
        }, "添加事件")
      ]),
      (r(!0), u(B, null, ve(F.value, (y, P) => (r(), u("div", {
        key: P,
        class: "rule"
      }, [
        b(En)(y) ? (r(), u(B, { key: 0 }, [
          n("select", {
            class: "native-select",
            "aria-label": "触发事件",
            value: b(Ke)(y.type),
            onChange: (T) => w(P, { type: $(T) })
          }, [
            (r(!0), u(B, null, ve(b(zn), (T, S) => (r(), u("option", {
              key: S,
              value: S
            }, W(T), 9, wa))), 128))
          ], 40, ka),
          n("select", {
            class: "native-select",
            "aria-label": "事件动作",
            value: b(Ke)(y.action),
            onChange: (T) => w(P, { action: $(T), actparam: "", actoptions: {} })
          }, [
            (r(!0), u(B, null, ve(b(Ln), (T, S) => (r(), u("option", {
              key: S,
              disabled: b(Ke)(y.type) === "onLoad" && S === "onpage" || !i.views.length && f.includes(S),
              value: S
            }, W(T), 9, Ma))), 128))
          ], 40, Sa),
          i.views.length ? U("", !0) : (r(), u("small", Ca, "当前组件为单画面模式，暂无可跳转的其他画面。")),
          f.includes(b(Ke)(y.action)) ? (r(), u("select", {
            key: 1,
            disabled: !i.views.length,
            class: "native-select",
            "aria-label": "事件目标画面",
            value: y.actparam || "",
            onChange: (T) => w(P, { actparam: $(T) })
          }, [
            n("option", Ia, W(i.views.length ? "请选择画面" : "暂无其他画面"), 1),
            (r(!0), u(B, null, ve(i.views, (T) => (r(), u("option", {
              key: T.id,
              value: T.id
            }, W(T.name), 9, Aa))), 128))
          ], 40, $a)) : (r(), u(B, { key: 2 }, [
            ["onSetValue", "onToggleValue"].includes(b(Ke)(y.action)) ? (r(), u("label", Na, [
              I[23] || (I[23] = q(" 本地字段 ", -1)),
              n("input", {
                class: "native-input",
                value: y.actoptions?.field ?? y.actoptions?.variable?.variableId ?? y.actoptions?.variableId,
                placeholder: "默认使用当前字段",
                onInput: (T) => w(P, { actoptions: { ...y.actoptions, field: $(T).trim() } })
              }, null, 40, Da)
            ])) : U("", !0),
            ["onToggleValue", "onclose"].includes(b(Ke)(y.action)) ? U("", !0) : (r(), u("label", Ta, [
              q(W(b(Ke)(y.action) === "message" ? "消息（支持 {value}）" : b(Ke)(y.action) === "emit" ? "业务事件名" : "设置值") + " ", 1),
              n("input", {
                class: "native-input",
                value: y.actparam,
                onInput: (T) => w(P, { actparam: $(T) })
              }, null, 40, Pa)
            ]))
          ], 64))
        ], 64)) : (r(), u("small", Va, "保留旧事件 " + W(y?.action) + "，不执行", 1)),
        n("button", {
          type: "button",
          class: "danger-link",
          onClick: (T) => G("patch", { events: F.value.filter((S, s) => P !== s) })
        }, "移除事件", 8, Oa)
      ]))), 128))
    ]));
  }
}), Ea = /* @__PURE__ */ rl(Fa, [["__scopeId", "data-v-68c47f72"]]), za = /* @__PURE__ */ new Set(["rect", "circle", "ellipse", "line", "text"]);
function ie(i, p = 2) {
  const f = 10 ** p, h = Math.round(i * f) / f;
  return Object.is(h, -0) ? 0 : h;
}
function Ge(i, p, f) {
  return !f || !Number.isFinite(p) || p <= 0 ? i : Math.round(i / p) * p;
}
function Fl(i, p, f) {
  const h = i.getScreenCTM();
  return h ? new DOMPoint(p, f).matrixTransform(h.inverse()) : null;
}
function ht(i) {
  const f = i.transform?.baseVal;
  if (!f || f.numberOfItems === 0) return new DOMMatrix();
  const h = f.consolidate();
  return h ? DOMMatrix.fromMatrix(h.matrix) : new DOMMatrix();
}
function La(i) {
  const p = (f, h) => Math.abs(f - h) < 1e-5;
  return p(i.a, 1) && p(i.b, 0) && p(i.c, 0) && p(i.d, 1) ? p(i.e, 0) && p(i.f, 0) ? "" : `translate(${ie(i.e)} ${ie(i.f)})` : `matrix(${[i.a, i.b, i.c, i.d, i.e, i.f].map((f) => ie(f, 8)).join(" ")})`;
}
function Ut(i, p) {
  const f = La(p);
  f ? i.setAttribute("transform", f) : i.removeAttribute("transform");
}
function cn(i, p) {
  const f = p.getScreenCTM(), h = i.getScreenCTM();
  return !f || !h ? ht(i) : DOMMatrix.fromMatrix(f.inverse().multiply(h));
}
function Kt(i, p) {
  const f = i.parentElement;
  if (!f || f === p) return new DOMMatrix();
  const h = p.getScreenCTM(), G = f.getScreenCTM?.();
  return !h || !G ? new DOMMatrix() : DOMMatrix.fromMatrix(h.inverse().multiply(G));
}
function nl(i, p) {
  try {
    const f = i.getBBox(), h = cn(i, p), G = [
      new DOMPoint(f.x, f.y).matrixTransform(h),
      new DOMPoint(f.x + f.width, f.y).matrixTransform(h),
      new DOMPoint(f.x, f.y + f.height).matrixTransform(h),
      new DOMPoint(f.x + f.width, f.y + f.height).matrixTransform(h)
    ], C = G.map(($) => $.x), O = G.map(($) => $.y), F = Math.min(...C), H = Math.min(...O), D = Math.max(...C), M = Math.max(...O);
    return { x: F, y: H, width: D - F, height: M - H };
  } catch {
    return null;
  }
}
function Ua(i, p) {
  return i.x <= p.x + p.width && i.x + i.width >= p.x && i.y <= p.y + p.height && i.y + i.height >= p.y;
}
function ol(i, p) {
  const f = [];
  for (const F of i) {
    const H = nl(F, p);
    H && f.push(H);
  }
  if (!f.length) return null;
  const h = Math.min(...f.map((F) => F.x)), G = Math.min(...f.map((F) => F.y)), C = Math.max(...f.map((F) => F.x + F.width)), O = Math.max(...f.map((F) => F.y + F.height));
  return {
    union: { x: h, y: G, width: C - h, height: O - G },
    members: f
  };
}
function pn(i, p, f = 0) {
  const h = p > 0 ? p : 1, G = 3 / h, C = i.x - G, O = i.y - G, F = i.width + G * 2, H = i.height + G * 2, D = C + F / 2, M = O + H / 2, $ = 20 / h;
  return {
    x: C,
    y: O,
    width: F,
    height: H,
    cx: D,
    cy: M,
    angle: f,
    box: i,
    grips: {
      nw: [C, O],
      n: [D, O],
      ne: [C + F, O],
      e: [C + F, M],
      se: [C + F, O + H],
      s: [D, O + H],
      sw: [C, O + H],
      w: [C, M]
    },
    rotateLine: [D, O, D, O - $],
    rotateHandle: [D, O - $]
  };
}
function al(i, p) {
  try {
    const f = i.getBBox(), h = cn(i, p), G = Math.atan2(h.b, h.a) * 180 / Math.PI, C = h.transformPoint(new DOMPoint(f.x + f.width / 2, f.y + f.height / 2)), O = new DOMMatrix().rotate(-G).multiply(h), F = Math.abs(O.a) * f.width + Math.abs(O.c) * f.height, H = Math.abs(O.b) * f.width + Math.abs(O.d) * f.height;
    return { box: { x: C.x - F / 2, y: C.y - H / 2, width: F, height: H }, angle: G };
  } catch {
    return null;
  }
}
function Ga(i, p, f) {
  const h = al(i, p);
  return h ? pn(h.box, f, h.angle) : null;
}
function nn(i, p) {
  const { cx: f, cy: h, angle: G, width: C, height: O } = i, F = new DOMMatrix().rotate(-G).transformPoint(new DOMPoint(p.x - f, p.y - h));
  return Math.abs(F.x) <= C / 2 && Math.abs(F.y) <= O / 2;
}
function Ra(i, p, f) {
  const h = ol(i, p);
  return h ? {
    overlay: pn(h.union, f),
    members: h.members
  } : null;
}
function Gl(i) {
  return !za.has(i.localName) || i.localName === "text" && i.children.length > 0 ? !1 : !i.getAttribute("transform");
}
function Sl(i) {
  const p = {}, f = i.localName === "rect" ? ["x", "y", "width", "height"] : i.localName === "circle" ? ["cx", "cy", "r"] : i.localName === "ellipse" ? ["cx", "cy", "rx", "ry"] : i.localName === "line" ? ["x1", "y1", "x2", "y2"] : i.localName === "text" ? ["x", "y"] : [];
  for (const h of f)
    p[h] = Number.parseFloat(i.getAttribute(h) ?? "") || 0;
  return p;
}
function on(i, p, f, h) {
  const G = Kt(f, h).inverse();
  return {
    dx: G.a * i + G.c * p,
    dy: G.b * i + G.d * p
  };
}
function Ml(i, p, f, h, G, C) {
  if (Gl(i) && C) {
    const H = on(f, h, i, p);
    if (i.localName === "rect" || i.localName === "text") {
      i.setAttribute("x", String(ie((C.x ?? 0) + H.dx))), i.setAttribute("y", String(ie((C.y ?? 0) + H.dy)));
      return;
    }
    if (i.localName === "circle" || i.localName === "ellipse") {
      i.setAttribute("cx", String(ie((C.cx ?? 0) + H.dx))), i.setAttribute("cy", String(ie((C.cy ?? 0) + H.dy)));
      return;
    }
    if (i.localName === "line") {
      i.setAttribute("x1", String(ie((C.x1 ?? 0) + H.dx))), i.setAttribute("y1", String(ie((C.y1 ?? 0) + H.dy))), i.setAttribute("x2", String(ie((C.x2 ?? 0) + H.dx))), i.setAttribute("y2", String(ie((C.y2 ?? 0) + H.dy)));
      return;
    }
  }
  const O = on(f, h, i, p), F = new DOMMatrix().translate(O.dx, O.dy).multiply(G);
  Ut(i, F);
}
function Lt(i, p, f, h) {
  Ml(i, p, f, h, ht(i), Sl(i));
}
function an(i) {
  if (i.getAttribute("type") !== "svg-ext-pipe") return;
  const p = i.querySelector("path")?.getAttribute("d");
  if (!p) return;
  const f = p.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g);
  if (!f?.length) return;
  const h = [];
  let G = 0, C = "", O = 0, F = 0;
  const H = () => {
    const D = Number(f[G++]);
    return Number.isFinite(D) ? D : NaN;
  };
  for (; G < f.length; ) {
    if (/^[a-zA-Z]$/.test(f[G])) {
      if (C = f[G++], !"MmLlHhVv".includes(C)) return;
    } else if (!C)
      return;
    if (C === "M" || C === "m") {
      const D = H(), M = H();
      if (!Number.isFinite(D) || !Number.isFinite(M)) return;
      O = C === "m" && h.length > 0 ? O + D : D, F = C === "m" && h.length > 0 ? F + M : M, h.push({ x: O, y: F }), C = C === "m" ? "l" : "L";
    } else if (C === "L" || C === "l") {
      const D = H(), M = H();
      if (!Number.isFinite(D) || !Number.isFinite(M)) return;
      O = C === "l" ? O + D : D, F = C === "l" ? F + M : M, h.push({ x: O, y: F });
    } else if (C === "H" || C === "h") {
      const D = H();
      if (!Number.isFinite(D)) return;
      O = C === "h" ? O + D : D, h.push({ x: O, y: F });
    } else if (C === "V" || C === "v") {
      const D = H();
      if (!Number.isFinite(D)) return;
      F = C === "v" ? F + D : D, h.push({ x: O, y: F });
    }
  }
  return h.length >= 2 ? h : void 0;
}
function fn(i, p, f, h, G, C, O, F) {
  const H = Kt(i, p), D = H.multiply(f), M = H.inverse(), $ = h.map((w) => {
    const le = new DOMPoint(w.x, w.y).matrixTransform(D);
    return new DOMPoint(G + (le.x - G) * O, C + (le.y - C) * F).matrixTransform(M);
  }), _ = $[0], Q = $.map((w, le) => le === 0 ? "M0 0" : `L${ie(w.x - _.x)} ${ie(w.y - _.y)}`).join(" ");
  i.querySelectorAll("path").forEach((w) => w.setAttribute("d", Q)), Ut(i, new DOMMatrix().translate(ie(_.x), ie(_.y)));
}
function mn(i, p, f, h, G, C, O) {
  let H = p.x, D = p.y, M = p.x + p.width, $ = p.y + p.height;
  const _ = i.includes("w"), Q = i.includes("e"), w = i.includes("n"), le = i.includes("s");
  if (_) {
    const x = Ge(p.x + f, C, G);
    H = Math.min(x, M - (p.width >= 4 ? 4 : 0));
  }
  if (Q) {
    const x = Ge(p.x + p.width + f, C, G);
    M = Math.max(x, H + (p.width >= 4 ? 4 : 0));
  }
  if (w) {
    const x = Ge(p.y + h, C, G);
    D = Math.min(x, $ - (p.height >= 4 ? 4 : 0));
  }
  if (le) {
    const x = Ge(p.y + p.height + h, C, G);
    $ = Math.max(x, D + (p.height >= 4 ? 4 : 0));
  }
  let Y = M - H, I = $ - D, y = null;
  if (O && p.width > 0.5 && p.height > 0.5) {
    const x = Y / p.width, K = I / p.height;
    let ae = (_ || Q) && (w || le) ? Math.abs(x - 1) >= Math.abs(K - 1) ? x : K : _ || Q ? x : K;
    if (ae = Math.max(ae, 4 / p.width, 4 / p.height), y = ae, Y = p.width * ae, I = p.height * ae, _)
      M = p.x + p.width, H = M - Y;
    else if (Q)
      H = p.x, M = H + Y;
    else {
      const te = p.x + p.width / 2;
      H = te - Y / 2, M = te + Y / 2;
    }
    if (w)
      $ = p.y + p.height, D = $ - I;
    else if (le)
      D = p.y, $ = D + I;
    else {
      const te = p.y + p.height / 2;
      D = te - I / 2, $ = te + I / 2;
    }
  }
  const P = y ?? ((_ || Q) && p.width > 0.5 ? Y / p.width : 1), T = y ?? ((w || le) && p.height > 0.5 ? I / p.height : 1), S = _ ? p.x + p.width : Q ? p.x : p.x + p.width / 2, s = w ? p.y + p.height : le ? p.y : p.y + p.height / 2;
  return { left: H, top: D, nw: Y, nh: I, sx: P, sy: T, ax: S, ay: s, movesE: Q, movesS: le, minSize: 4 };
}
function sn(i, p, f, h, G, C, O, F, H, D, M = !1, $, _ = 0) {
  const { left: Q, top: w, nw: le, nh: Y, sx: I, sy: y, ax: P, ay: T, movesE: S, movesS: s, minSize: x } = mn(
    f,
    h,
    O,
    F,
    H,
    D,
    M
  );
  if (_) {
    const se = h.x + h.width / 2, pe = h.y + h.height / 2, Oe = new DOMMatrix().translate(se, pe).rotate(_).translate(-se, -pe), at = Kt(i, p), ne = at.multiply(G), ct = Oe.translate(P, T).scale(I, y).translate(-P, -T).multiply(Oe.inverse()).multiply(ne);
    if ($) {
      const Qe = ne.inverse().multiply(ct), j = $.map((Ce) => Qe.transformPoint(Ce)).map((Ce, A) => (A ? "L" : "M") + ie(Ce.x) + " " + ie(Ce.y)).join(" ");
      i.querySelectorAll("path").forEach((Ce) => Ce.setAttribute("d", j));
    } else
      Ut(i, at.inverse().multiply(ct));
    return;
  }
  if ($) {
    fn(i, p, G, $, P, T, I, y);
    return;
  }
  if (Gl(i) && i.localName !== "text") {
    if (i.localName === "rect") {
      i.setAttribute("x", String(ie(Q))), i.setAttribute("y", String(ie(w))), i.setAttribute("width", String(ie(Math.max(x, le)))), i.setAttribute("height", String(ie(Math.max(x, Y))));
      return;
    }
    if (i.localName === "circle") {
      const se = Math.max(2, Math.min(le, Y) / 2);
      i.setAttribute("cx", String(ie(Q + le / 2))), i.setAttribute("cy", String(ie(w + Y / 2))), i.setAttribute("r", String(ie(se)));
      return;
    }
    if (i.localName === "ellipse") {
      i.setAttribute("cx", String(ie(Q + le / 2))), i.setAttribute("cy", String(ie(w + Y / 2))), i.setAttribute("rx", String(ie(Math.max(2, le / 2)))), i.setAttribute("ry", String(ie(Math.max(2, Y / 2))));
      return;
    }
    if (i.localName === "line") {
      const se = (Oe) => h.width > 0.5 ? Q + (Oe - h.x) / h.width * le : Q + (S ? le : 0), pe = (Oe) => h.height > 0.5 ? w + (Oe - h.y) / h.height * Y : w + (s ? Y : 0);
      i.setAttribute("x1", String(ie(se(C.x1 ?? h.x)))), i.setAttribute("y1", String(ie(pe(C.y1 ?? h.y)))), i.setAttribute("x2", String(ie(se(C.x2 ?? h.x + h.width)))), i.setAttribute("y2", String(ie(pe(C.y2 ?? h.y + h.height))));
      return;
    }
  }
  const K = Kt(i, p).inverse(), ae = new DOMPoint(P, T).matrixTransform(K), te = new DOMMatrix().translate(ae.x, ae.y).scale(I, y).translate(-ae.x, -ae.y).multiply(G);
  Ut(i, te);
}
function ja(i, p, f, h, G, C, O, F, H = !1) {
  const { sx: D, sy: M, ax: $, ay: _ } = mn(f, h, G, C, O, F, H);
  for (const Q of i) {
    const { element: w, startBox: le, startMatrix: Y, startAttrs: I, startPathPoints: y } = Q;
    if (y) {
      fn(w, p, Y, y, $, _, D, M);
      continue;
    }
    if (Gl(w) && w.localName !== "text") {
      const s = $ + (le.x - $) * D, x = _ + (le.y - _) * M, K = Math.max(2, le.width * D), ae = Math.max(2, le.height * M);
      if (w.localName === "rect") {
        w.setAttribute("x", String(ie(s))), w.setAttribute("y", String(ie(x))), w.setAttribute("width", String(ie(K))), w.setAttribute("height", String(ie(ae)));
        continue;
      }
      if (w.localName === "circle") {
        w.setAttribute("cx", String(ie(s + K / 2))), w.setAttribute("cy", String(ie(x + ae / 2))), w.setAttribute("r", String(ie(Math.max(2, Math.min(K, ae) / 2))));
        continue;
      }
      if (w.localName === "ellipse") {
        w.setAttribute("cx", String(ie(s + K / 2))), w.setAttribute("cy", String(ie(x + ae / 2))), w.setAttribute("rx", String(ie(Math.max(2, K / 2)))), w.setAttribute("ry", String(ie(Math.max(2, ae / 2))));
        continue;
      }
      if (w.localName === "line") {
        w.setAttribute("x1", String(ie($ + ((I.x1 ?? le.x) - $) * D))), w.setAttribute("y1", String(ie(_ + ((I.y1 ?? le.y) - _) * M))), w.setAttribute("x2", String(ie($ + ((I.x2 ?? le.x + le.width) - $) * D))), w.setAttribute("y2", String(ie(_ + ((I.y2 ?? le.y + le.height) - _) * M)));
        continue;
      }
    }
    const P = Kt(w, p).inverse(), T = new DOMPoint($, _).matrixTransform(P), S = new DOMMatrix().translate(T.x, T.y).scale(D, M).translate(-T.x, -T.y).multiply(Y);
    Ut(w, S);
  }
}
function rn(i) {
  const p = ht(i);
  let f = ie(Math.atan2(p.b, p.a) * 180 / Math.PI, 1);
  return f <= -180 && (f = 180), Object.is(f, -0) ? 0 : f;
}
function un(i, p, f, h, G, C) {
  const O = Kt(i, p).inverse(), F = new DOMPoint(f, h).matrixTransform(O), H = new DOMMatrix().translate(F.x, F.y).rotate(G).translate(-F.x, -F.y).multiply(C);
  Ut(i, H);
}
const Wa = { class: "editor-workarea" }, Ha = ["data-tool", "data-drag-over"], Ba = ["width", "height", "viewBox"], qa = { key: 0 }, Ka = ["width", "height"], Ya = ["d", "stroke-width"], Xa = ["width", "height"], Ja = ["width", "height"], Za = ["transform"], Qa = ["x", "y", "width", "height", "stroke-width"], _a = ["x", "y", "width", "height", "stroke", "stroke-width", "stroke-dasharray"], ei = ["x1", "y1", "x2", "y2", "stroke-width"], ti = ["cx", "cy", "r", "stroke-width"], li = ["id", "x", "y", "width", "height", "stroke-width", "onPointerdown"], ni = ["x", "y", "width", "height", "stroke-width", "stroke-dasharray"], oi = ["disabled"], ai = ["disabled"], ii = ["disabled"], si = ["disabled"], ri = ["disabled"], ui = ["disabled"], di = ["disabled"], vi = ["disabled"], ci = ["disabled"], pi = ["disabled"], fi = ["disabled"], mi = ["disabled"], bi = ["disabled"], gi = 100, yi = /* @__PURE__ */ sl({
  __name: "EditorCanvas",
  props: {
    canvasSurface: {}
  },
  setup(i, { expose: p }) {
    const f = i, h = new DOMParser(), G = new XMLSerializer(), C = ["nw", "n", "ne", "e", "se", "s", "sw", "w"], O = {
      nw: "nwse-resize",
      n: "ns-resize",
      ne: "nesw-resize",
      e: "ew-resize",
      se: "nwse-resize",
      s: "ns-resize",
      sw: "nesw-resize",
      w: "ew-resize"
    }, F = {
      arrowup: [0, -1],
      arrowdown: [0, 1],
      arrowleft: [-1, 0],
      arrowright: [1, 0]
    }, H = X(), D = X(), M = X(), $ = X(1920), _ = X(1080), Q = X(""), w = X(""), le = X("contain");
    function Y(t) {
      const l = Math.round(t * 10) / 10;
      return Object.is(l, -0) ? 0 : l;
    }
    function I(t) {
      if (!t) return !1;
      const l = t.trim();
      return l.startsWith("data:image/") || l.startsWith("https://") || l.startsWith("http://") || l.startsWith("/");
    }
    function y(t) {
      return t && I(t) ? t.trim() : "";
    }
    const P = X(1), T = X(!0), S = X(!1), s = X(10), x = X("select"), K = X(!1), ae = X(!1), te = X([]), se = X(!1), pe = X(!1), Oe = X(!1), at = X(!1), ne = X(!1), ct = X([]), Qe = X(0), Pe = xt(null), j = xt(null), Ce = xt([]), A = xt(null);
    let _e = !1, he = [], Le = -1, Se, Fe, Ie, fe, Xe, xe, Ae;
    const Ne = /* @__PURE__ */ new Map();
    let et = null, wt = 0;
    function tt(t) {
      if (wt === 0)
        for (const l of Ne.values()) l.restoreDom();
      wt += 1;
      try {
        return t();
      } finally {
        if (wt -= 1, wt === 0)
          for (const l of Ne.values()) l.applyDom();
      }
    }
    function Gt() {
      for (const t of Ne.values()) t.dispose();
      Ne.clear();
    }
    function Rt(t, l) {
      if (t == null) return "—";
      const a = Array.isArray(l?.ranges) ? l.ranges[0] : void 0, d = l?.fractionDigits ?? a?.fractionDigits, v = l?.unit ?? ([1, "1", "output", "unit"].includes(a?.type ?? "") ? a?.text : "");
      let c = String(typeof t == "boolean" ? Number(t) : t);
      const m = Number(typeof t == "boolean" ? t : c), k = Number(d);
      return d != null && d !== "" && c.trim() && Number.isFinite(m) && Number.isInteger(k) && k >= 0 && k <= 20 && (c = m.toFixed(k)), v != null && v !== "" ? c + " " + String(v) : c;
    }
    function rt(t, l, a, d) {
      const v = zt(t), c = l.fixed !== void 0 && l.fixed !== "", m = c ? xl(l.fixed, l.transform) : void 0, k = c ? a?.bitmask ? Jl(m, a.bitmask) : m : void 0, R = Number(k), ee = Array.isArray(a?.ranges) ? a.ranges.filter((V) => V && (V.min != null || V.max != null)) : [], oe = ee.filter((V) => Number.isFinite(R) && R >= Number(V.min ?? -1 / 0) && R <= Number(V.max ?? 1 / 0)).at(-1), Z = bt(oe?.color), E = bt(oe?.stroke), re = $l(t.getAttribute("type") ?? void 0);
      if (!re && !c) return null;
      if (re) {
        const V = Gn(t, re.id);
        if (!V) return null;
        const ue = Array.isArray(a?.ranges) ? a.ranges[0] : void 0, ge = a?.unit ?? ([1, "1", "output", "unit"].includes(ue?.type ?? "") ? ue?.text : void 0), Ee = a?.fractionDigits ?? ue?.fractionDigits, Te = l.powerFixed !== void 0 && l.powerFixed !== "", Ve = {
          raw: k,
          power: Te ? xl(l.powerFixed, l.powerTransform) : void 0,
          alarm: l.alarmFixed || void 0,
          alarmColor: bt(a?.alarmColor),
          rangeColor: Z,
          title: l.title,
          min: l.min,
          max: l.max,
          unit: ge != null && ge !== "" ? String(ge) : void 0,
          digits: Ee,
          color: Z,
          stroke: E
        }, Be = {
          el: t,
          signature: d,
          tbDriver: V,
          tbCtx: Ve,
          restoreDom: () => V.restoreDom(),
          applyDom: () => V.update(Be.tbCtx),
          dispose: () => V.dispose()
        };
        return Be;
      }
      if (v === "value") {
        const V = t.localName === "text" ? t : t.querySelector("text");
        if (!V) return null;
        const ue = V.textContent ?? "", ge = V instanceof SVGElement ? V.style.getPropertyValue("fill") : "", Ee = Rt(k, a), Te = () => {
          V.textContent = Ee, V instanceof SVGElement && (V.style.fill = Z || ge);
        }, Ve = () => {
          V.textContent = ue, V instanceof SVGElement && (V.style.fill = ge);
        };
        return { el: t, signature: d, restoreDom: Ve, applyDom: Te, dispose: Ve };
      }
      if (v === "progress") {
        const V = t.querySelector('[id^="A-GXP_"]') ?? t.firstElementChild, ue = Pt(t, "progress"), ge = t.querySelector('[id^="V-GXP_"]') ?? t.querySelector("text");
        if (!V || !ue) return null;
        const Ee = ue.getAttribute("height") ?? "", Te = ue.getAttribute("y") ?? "", Ve = ue instanceof SVGElement ? ue.style.getPropertyValue("fill") : "", Be = ue instanceof SVGElement ? ue.style.getPropertyValue("stroke") : "", vt = ge?.textContent ?? "", qe = ge?.getAttribute("y") ?? "", $t = ee.length ? Math.min(...ee.map((Pl) => Number(Pl.min ?? 0))) : 0, Zt = ee.length ? Math.max(...ee.map((Pl) => Number(Pl.max ?? 100))) : 100, Tl = !Number.isFinite(R) || $t === Zt ? 0 : Math.max(0, Math.min(1, (R - $t) / (Zt - $t))), Qt = Number(V.getAttribute("height")) || 128, Ze = Number(V.getAttribute("y")) || 0, jl = Qt * Tl, Wl = Ze + Qt - jl, Hl = oe?.text ?? ee[0]?.text, $n = () => {
          ue.setAttribute("height", String(jl)), ue.setAttribute("y", String(Wl)), ue instanceof SVGElement && (ue.style.fill = Z || Ve, ue.style.stroke = E || Be), ge && (ge.textContent = Number.isFinite(R) ? String(R) + (Hl ? " " + Hl : "") : "—", ge.localName === "text" && ge.setAttribute("y", String(Math.max(Wl + 5, Ze + 12))));
        }, Bl = () => {
          ue.setAttribute("height", Ee), ue.setAttribute("y", Te), ue instanceof SVGElement && (ue.style.fill = Ve, ue.style.stroke = Be), ge && (ge.textContent = vt, ge.setAttribute("y", qe));
        };
        return { el: t, signature: d, restoreDom: Bl, applyDom: $n, dispose: Bl };
      }
      if (v === "bar") {
        const V = Pt(t, "bar");
        if (!V) return null;
        const ue = V.getAttribute("width") ?? "", ge = V instanceof SVGElement ? V.style.getPropertyValue("fill") : "", Ee = Number(t.firstElementChild?.getAttribute("width")) || 180, Te = Math.max(0, Math.min(1, R / (l.max || 100))), Ve = String(Number.isFinite(Te) ? Ee * Te : 0), Be = () => {
          V.setAttribute("width", Ve), V instanceof SVGElement && (V.style.fill = Z || ge);
        }, vt = () => {
          V.setAttribute("width", ue), V instanceof SVGElement && (V.style.fill = ge);
        };
        return { el: t, signature: d, restoreDom: vt, applyDom: Be, dispose: vt };
      }
      if (v === "semaphore") {
        const V = Pt(t, "semaphore");
        if (!(V instanceof SVGElement)) return null;
        const ue = V.style.getPropertyValue("fill"), ge = V.style.getPropertyValue("stroke"), Ee = () => {
          V.style.fill = Z || ue, V.style.stroke = E || ge;
        }, Te = () => {
          V.style.fill = ue, V.style.stroke = ge;
        };
        return { el: t, signature: d, restoreDom: Te, applyDom: Ee, dispose: Te };
      }
      if (["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(v)) {
        const V = Pt(t, v);
        if (!(V instanceof SVGElement)) return null;
        const ue = V.style.getPropertyValue("fill"), ge = V.style.getPropertyValue("stroke"), Ee = k === "true" ? 1 : k === "false" ? 0 : Number(k), Te = Z || (!Number.isFinite(Ee) || Ee < (l.threshold ?? 1) ? "#9baabd" : ue), Ve = () => {
          V.style.fill = Te, V.style.stroke = E || ge;
        }, Be = () => {
          V.style.fill = ue, V.style.stroke = ge;
        };
        return { el: t, signature: d, restoreDom: Be, applyDom: Ve, dispose: Be };
      }
      if (v === "symbol") {
        const V = Pt(t, v);
        if (!(V instanceof SVGElement)) return null;
        const ue = (t.getAttribute("fill") ?? "").trim().toLowerCase(), ge = (t.getAttribute("stroke") ?? "").trim();
        if (ue === "none" && !!ge) {
          const qe = V.style.getPropertyValue("stroke"), $t = Array.from(t.querySelectorAll("path, rect, circle, ellipse, polygon, polyline, text")).filter((Ze) => Ze instanceof SVGElement && (Ze.getAttribute("fill") ?? "").trim().toLowerCase() === ge.toLowerCase()).map((Ze) => ({ node: Ze, origFill: Ze.style.getPropertyValue("fill") })), Zt = E || Z, Tl = () => {
            V.style.stroke = Zt || qe;
            for (const Ze of $t) Ze.node.style.fill = Zt || Ze.origFill;
          }, Qt = () => {
            V.style.stroke = qe;
            for (const Ze of $t) Ze.node.style.fill = Ze.origFill;
          };
          return { el: t, signature: d, restoreDom: Qt, applyDom: Tl, dispose: Qt };
        }
        const Te = V.style.getPropertyValue("fill"), Ve = V.style.getPropertyValue("stroke"), Be = () => {
          V.style.fill = Z || Te, V.style.stroke = E || Ve;
        }, vt = () => {
          V.style.fill = Te, V.style.stroke = Ve;
        };
        return { el: t, signature: d, restoreDom: vt, applyDom: Be, dispose: vt };
      }
      return null;
    }
    function It(t, l) {
      et = { controls: t, items: l };
      const a = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(l), ...Ne.keys()]);
      let d = !1;
      for (const v of a) {
        const c = pt(v), m = t[v] ?? {}, k = l[v]?.property ?? m.rules, R = m.fixed !== void 0 && m.fixed !== "", ee = R || m.powerFixed !== void 0 && m.powerFixed !== "" || m.alarmFixed !== void 0 && m.alarmFixed !== "" || m.title !== void 0 && m.title !== "", oe = Ne.get(v);
        if (!c || !ee) {
          oe && (oe.dispose(), Ne.delete(v), te.value.includes(v) && (d = !0));
          continue;
        }
        const Z = JSON.stringify({
          fixed: m.fixed,
          powerFixed: m.powerFixed,
          alarmFixed: m.alarmFixed,
          transform: m.transform,
          powerTransform: m.powerTransform,
          title: m.title,
          alarmColor: k?.alarmColor,
          min: m.min,
          max: m.max,
          threshold: m.threshold,
          transformAttr: c.getAttribute("transform") ?? "",
          bitmask: k?.bitmask,
          unit: k?.unit,
          fractionDigits: k?.fractionDigits,
          ranges: k?.ranges
        });
        if (oe && oe.el === c) {
          if (oe.signature === Z) continue;
          if (oe.tbDriver) {
            const re = R ? xl(m.fixed, m.transform) : void 0, V = R ? k?.bitmask ? Jl(re, k.bitmask) : re : void 0, ue = Number(V), Ee = (Array.isArray(k?.ranges) ? k.ranges.filter((qe) => qe && (qe.min != null || qe.max != null)) : []).filter((qe) => Number.isFinite(ue) && ue >= Number(qe.min ?? -1 / 0) && ue <= Number(qe.max ?? 1 / 0)).at(-1), Te = Array.isArray(k?.ranges) ? k.ranges[0] : void 0, Ve = k?.unit ?? ([1, "1", "output", "unit"].includes(Te?.type ?? "") ? Te?.text : void 0), Be = k?.fractionDigits ?? Te?.fractionDigits, vt = m.powerFixed !== void 0 && m.powerFixed !== "";
            oe.signature = Z, oe.tbCtx = {
              raw: V,
              power: vt ? xl(m.powerFixed, m.powerTransform) : void 0,
              alarm: m.alarmFixed || void 0,
              alarmColor: bt(k?.alarmColor),
              rangeColor: bt(Ee?.color),
              title: m.title,
              min: m.min,
              max: m.max,
              unit: Ve != null && Ve !== "" ? String(Ve) : void 0,
              digits: Be,
              color: bt(Ee?.color),
              stroke: bt(Ee?.stroke)
            }, oe.tbDriver.update(oe.tbCtx), te.value.includes(v) && (d = !0);
            continue;
          }
          oe.dispose(), Ne.delete(v);
        } else oe && (oe.dispose(), Ne.delete(v));
        const E = rt(c, m, k, Z);
        E && (E.applyDom(), Ne.set(v, E), te.value.includes(v) && (d = !0));
      }
      d && !fe && !xe && !Ae && be();
    }
    function pt(t) {
      const l = M.value;
      if (!l || !t) return null;
      for (const a of l.querySelectorAll("[id]"))
        if (a.id === t) return a;
      return null;
    }
    function de() {
      return te.value.map((t) => pt(t)).filter((t) => !!t);
    }
    function Vt() {
      const t = de();
      return t.length === 1 ? t[0] : null;
    }
    function ul(t) {
      return t.parentElement === M.value && t.localName === "g" && !t.hasAttribute("type");
    }
    function lt() {
      const t = M.value, l = Array.from(t.children).filter((v) => v.localName === "g" && !v.hasAttribute("type"));
      if (l.length) return l[l.length - 1];
      const a = document.createElementNS(qt, "g"), d = document.createElementNS(qt, "title");
      return d.textContent = "Layer 1", a.append(d), t.append(a), a;
    }
    function Me(t) {
      return t.getAttribute("data-locked") === "1";
    }
    function me(t) {
      const l = M.value;
      if (!l) return !1;
      for (let a = t; a && a !== l; a = a.parentElement)
        if ((a.getAttribute("type") ?? "").startsWith("svg-ext-") && a !== t) return !1;
      return Un(t);
    }
    function be() {
      const t = M.value, l = de();
      if (!t || !l.length) {
        j.value = null, Ce.value = [], se.value = !1, pe.value = !1, Oe.value = !1;
        return;
      }
      if (se.value = l.every(me), pe.value = l.some(Me), Oe.value = l.every(Me), l.length === 1) {
        Ce.value = [], j.value = Ga(l[0], t, P.value);
        return;
      }
      const a = Ra(l, t, P.value);
      j.value = a?.overlay ?? null, Ce.value = a?.members ?? [];
    }
    function J(t, l) {
      return l === "lamp" ? t.firstElementChild : l === "pipe" ? null : Pt(t, l);
    }
    function Yt(t) {
      return tt(() => {
        const l = zt(t), a = Pt(t, l), d = J(t, l), v = d && getComputedStyle(d), c = v?.stroke.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/), m = c ? "#" + c.slice(1).map((ee) => Number(ee).toString(16).padStart(2, "0")).join("") : void 0, k = M.value, R = k ? al(t, k)?.box : null;
        return {
          id: t.id,
          ids: [t.id],
          count: 1,
          kind: l,
          type: t.getAttribute("type") ?? void 0,
          stroke: m,
          strokeWidth: m && v ? parseFloat(v.strokeWidth) : void 0,
          opacity: Number(t.getAttribute("opacity") ?? 1),
          fontSize: Number(t.querySelector("text")?.getAttribute("font-size") ?? t.getAttribute("font-size") ?? 16),
          editable: me(t),
          locked: Me(t),
          fill: bt(a?.getAttribute("fill") ?? ""),
          text: l === "text" || l === "button" ? t.textContent?.trim() : void 0,
          x: R ? Y(R.x) : void 0,
          y: R ? Y(R.y) : void 0,
          width: R ? Y(R.width) : void 0,
          height: R ? Y(R.height) : void 0,
          angle: rn(t),
          isGroup: t.getAttribute("type") === "svg-ext-group"
        };
      });
    }
    function At() {
      const t = de();
      if (!t.length) {
        $e.onSelection?.(null);
        return;
      }
      if (t.length === 1) {
        $e.onSelection?.(Yt(t[0]));
        return;
      }
      const l = M.value, a = l ? ol(t, l) : null;
      $e.onSelection?.({
        id: "",
        ids: t.map((d) => d.id),
        count: t.length,
        kind: "multi",
        locked: t.some(Me),
        editable: t.every(me),
        x: a ? Y(a.union.x) : void 0,
        y: a ? Y(a.union.y) : void 0,
        width: a ? Y(a.union.width) : void 0,
        height: a ? Y(a.union.height) : void 0
      });
    }
    function jt() {
      const t = M.value;
      return t ? tt(() => {
        const l = t.cloneNode(!0);
        return l.querySelector("[data-editor-bounds]")?.remove(), Se && l.querySelector("#" + CSS.escape(Se.element.id))?.remove(), l.id === "svgcontent" && l.removeAttribute("id"), l.removeAttribute("x"), l.removeAttribute("y"), l.setAttribute("width", String($.value)), l.setAttribute("height", String(_.value)), G.serializeToString(l);
      }) : "";
    }
    function We(t) {
      const l = M.value;
      if (!l) return;
      Gt();
      const d = h.parseFromString(t, "image/svg+xml").documentElement;
      if (d.namespaceURI !== qt || d.localName !== "svg" || d.querySelector("parsererror"))
        throw new Error("SVG 引擎无法打开这张画面。");
      for (const c of l.getAttributeNames())
        c !== "id" && c !== "x" && c !== "y" && c !== "xmlns" && l.removeAttribute(c);
      for (const { name: c, value: m, namespaceURI: k } of d.attributes)
        c === "id" || c === "x" || c === "y" || c === "xmlns" || l.setAttributeNS(k, c, m);
      l.setAttribute("width", String($.value)), l.setAttribute("height", String(_.value));
      const v = document.createElementNS(qt, "rect");
      v.setAttribute("data-editor-bounds", "1"), v.setAttribute("x", "0"), v.setAttribute("y", "0"), v.setAttribute("width", String($.value)), v.setAttribute("height", String(_.value)), v.setAttribute("fill", "none"), v.setAttribute("stroke", "none"), v.setAttribute("pointer-events", "all"), l.replaceChildren(v, ...Array.from(d.childNodes, (c) => document.importNode(c, !0))), lt();
    }
    function St() {
      at.value = Le > 0, ne.value = Le < he.length - 1;
    }
    function dl() {
      if (_e) return;
      const t = jt(), l = he[Le];
      l && l.svg === t || (he = he.slice(0, Le + 1), he.push({ svg: t, selectedIds: [...te.value] }), he.length > gi && he.shift(), Le = he.length - 1, St());
    }
    function Wt(t) {
      if (!(t < 0 || t >= he.length)) {
        _e = !0;
        try {
          const l = he[t];
          Le = t, We(l.svg), te.value = l.selectedIds.filter((a) => !!pt(a)), et && It(et.controls, et.items), be();
        } finally {
          _e = !1;
        }
        St(), $e.onChange?.(), At();
      }
    }
    function De() {
      _e || (dl(), $e.onChange?.(), At());
    }
    function He(t) {
      const l = [...new Set(t.map((a) => a.id).filter(Boolean))];
      if (l.length === te.value.length && l.every((a, d) => a === te.value[d])) {
        be();
        return;
      }
      te.value = l, be(), At();
    }
    function it(t) {
      Se?.element.remove(), Se = void 0, Xe = void 0, K.value = !1, x.value = t, Ll(t), $e.onTool?.(t);
    }
    function ke(t) {
      T.value = !1, $e.onAutoFit?.(!1);
      const l = Math.round(Math.max(0.1, Math.min(5, t)) * 1e3) / 1e3;
      P.value !== l && (P.value = l, be(), $e.onZoom?.(l));
    }
    function Mt() {
      T.value = !0, $e.onAutoFit?.(!0);
      const t = H.value;
      if (!t || !t.clientWidth || !t.clientHeight) return;
      const l = Math.max(100, t.clientWidth - 40), a = Math.max(100, t.clientHeight - 40), d = Math.min(l / $.value, a / _.value, 1), v = Math.round(Math.max(0.1, Math.min(5, d)) * 1e3) / 1e3;
      P.value !== v && (P.value = v), be(), $e.onZoom?.(P.value);
    }
    let Ot;
    function Ht(t) {
      const l = t.target;
      Pe.value && !l?.closest(".canvas-context-menu") && ut();
    }
    In(() => {
      window.addEventListener("pointerdown", Ht, !0), !(!H.value || typeof ResizeObserver > "u") && (Ot = new ResizeObserver(() => {
        T.value && Mt();
      }), Ot.observe(H.value));
    }), dn(() => {
      Gt(), window.removeEventListener("pointerdown", Ht, !0), Ot?.disconnect(), Ot = void 0;
    });
    function Il(t, l) {
      S.value = t, l !== void 0 && Number.isFinite(l) && (s.value = Math.max(4, Math.min(100, Math.round(l))));
    }
    function vl(t, l) {
      if (!Number.isFinite(t) || !Number.isFinite(l)) return;
      const a = Math.max(100, Math.min(4096, Math.round(t))), d = Math.max(100, Math.min(4096, Math.round(l)));
      if (a === $.value && d === _.value) return;
      $.value = a, _.value = d;
      const v = M.value;
      if (v) {
        v.setAttribute("width", String(a)), v.setAttribute("height", String(d)), v.hasAttribute("viewBox") && v.setAttribute("viewBox", `0 0 ${a} ${d}`);
        const c = v.querySelector("[data-editor-bounds]");
        c?.setAttribute("width", String(a)), c?.setAttribute("height", String(d));
      }
      T.value ? Mt() : be(), De();
    }
    function cl(t, l, a, d) {
      const v = M.value, c = Bn(t);
      if (!v || !c) return;
      const k = h.parseFromString(l, "image/svg+xml").documentElement;
      if (k.localName !== "svg" || k.querySelector("parsererror")) return;
      const [R, ee, oe, Z] = c.viewBox, re = Math.round(72 / Math.max(oe, Z, 1) * 1e4) / 1e4, V = { id: gt("wrp_") }, ue = [];
      Math.abs(re - 1) > 1e-4 && ue.push(`scale(${re})`), (R !== 0 || ee !== 0) && ue.push(`translate(${-R} ${-ee})`), ue.length && (V.transform = ue.join(" "));
      const ge = nt("g", V);
      for (const qe of Array.from(k.children))
        ge.append(document.importNode(qe, !0));
      const Ee = {
        id: gt("OSY_"),
        type: "svg-ext-open-" + c.id
      };
      for (const qe of ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"]) {
        const $t = k.getAttribute(qe);
        $t && (Ee[qe] = $t);
      }
      const Te = nt("g", Ee);
      Te.append(ge);
      const Ve = gl(Te).element, Be = d ? Ge(Math.max(0, a.x - oe * re / 2), s.value, S.value) : Math.round(a.x), vt = d ? Ge(Math.max(0, a.y - Z * re / 2), s.value, S.value) : Math.round(a.y);
      Ve.setAttribute("transform", `translate(${Math.round(Be)} ${Math.round(vt)})`), lt().append(Ve), mt(Ve);
    }
    function pl(t, l, a) {
      const d = jn(t);
      if (d) {
        cl(t, d, l, a);
        return;
      }
      it("select"), Wn(t).then((v) => cl(t, v, l, a)).catch(() => {
      });
    }
    function Xt(t, l, a) {
      const { type: d, parts: v, attr: c } = Hn(t === "route" ? "pipe" : t), m = nt("g", {
        ...c,
        type: d,
        transform: `translate(${Math.round(l)} ${Math.round(a)})`
      });
      for (const k of v) {
        const R = nt(k.element, { id: gt("part_"), ...k.attr });
        k.text && (R.textContent = k.text), m.append(R);
      }
      return m;
    }
    function Ft(t, l, a) {
      const d = gt(t ? "VAL_" : "svg_"), v = nt("text", {
        id: t ? gt("VAL_") : d,
        x: Math.round(l),
        y: Math.round(a),
        fill: "#172a46",
        "font-size": 22,
        "font-family": "sans-serif"
      });
      v.textContent = t ? "##.##" : "文本";
      const c = t ? nt("g", { id: d, type: Rn }) : v;
      return t && c.append(v), c;
    }
    function ft(t, l, a) {
      const d = M.value;
      if (!d || t === "select") return;
      const v = Fl(d, l, a);
      if (!v) return;
      const c = new DOMPoint(
        Math.max(0, Math.min($.value, v.x)),
        Math.max(0, Math.min(_.value, v.y))
      ), m = Ct(c), k = lt();
      if (D.value?.focus({ preventScroll: !0 }), t === "rect" || t === "circle" || t === "ellipse" || t === "line") {
        const E = {
          id: gt("svg_"),
          fill: "#dce8ff",
          stroke: "#2459ca",
          "stroke-width": 2
        };
        t === "rect" ? (E.x = Math.round(Ge(Math.max(0, m.x - 60), s.value, S.value)), E.y = Math.round(Ge(Math.max(0, m.y - 35), s.value, S.value)), E.width = 120, E.height = 70) : t === "circle" ? (E.cx = Math.round(m.x), E.cy = Math.round(m.y), E.r = 32) : t === "ellipse" ? (E.cx = Math.round(m.x), E.cy = Math.round(m.y), E.rx = 48, E.ry = 28) : (E.x1 = Math.round(Ge(Math.max(0, m.x - 50), s.value, S.value)), E.y1 = Math.round(m.y), E.x2 = Math.round(Math.min($.value, Number(E.x1) + 100)), E.y2 = Math.round(m.y));
        const re = nt(t, E);
        k.append(re), mt(re);
        return;
      }
      if (t === "text" || t === "value") {
        const E = Ft(t === "value", m.x, m.y);
        k.append(E), mt(E);
        return;
      }
      if (t.startsWith("open:")) {
        pl(t.slice(5), m, !0);
        return;
      }
      const R = Xt(t, m.x, m.y);
      k.append(R), t === "route" && R.querySelectorAll("path").forEach((E) => E.setAttribute("d", "M0 0 H100 V60"));
      const ee = R.getBBox(), oe = Ge(Math.max(0, m.x - ee.x - ee.width / 2), s.value, S.value), Z = Ge(Math.max(0, m.y - ee.y - ee.height / 2), s.value, S.value);
      R.setAttribute("transform", `translate(${Math.round(oe)} ${Math.round(Z)})`), mt(R);
    }
    const $e = {
      load(t, l, a, d, v, c) {
        _e = !0;
        try {
          Se?.element.remove(), Se = void 0, Fe = void 0, Ie = void 0, A.value = null, fe = void 0, xe = void 0, Ae = void 0, Xe = void 0, K.value = !1, $.value = l, _.value = a, Q.value = d && d !== "transparent" ? d : "", w.value = y(v), le.value = c || "contain", We(t), te.value = [], j.value = null, Ce.value = [], se.value = !1, it("select");
          const m = jt();
          return he = [{ svg: m, selectedIds: [] }], Le = 0, St(), ut(), Mt(), Cl(() => {
            T.value && Mt();
          }), At(), m;
        } finally {
          _e = !1;
        }
      },
      snapshot: jt,
      tool: it,
      select(t) {
        const l = pt(t);
        l && He([l]);
      },
      setText(t) {
        const l = Vt();
        !l || !me(l) || Me(l) || tt(() => {
          const a = zt(l) === "button" ? l.querySelector("text") : l;
          a?.localName === "text" && !a.children.length && (a.textContent = t, be(), De());
        });
      },
      setFill(t) {
        const l = Vt();
        !l || !me(l) || Me(l) || !bt(t) || tt(() => {
          const a = Pt(l, zt(l));
          a && (a.setAttribute("fill", t), De());
        });
      },
      setPipe(t) {
        const l = Vt();
        l && me(l) && !Me(l) && zt(l) === "pipe" && tt(() => {
          qn(l, t), be(), De();
        });
      },
      style(t, l) {
        const a = Vt();
        !a || !me(a) || Me(a) || (t === "stroke" ? !bt(l) : !["stroke-width", "opacity", "font-size"].includes(t) || !Number.isFinite(+l) || +l < 0 || +l > (t === "opacity" ? 1 : 500)) || tt(() => {
          const d = t === "opacity" ? a : t === "font-size" ? a.querySelector("text") ?? a : J(a, zt(a));
          d && (d instanceof SVGElement && d.style.getPropertyValue(t) ? d.style.setProperty(t, l) : d.setAttribute(t, l), be(), De());
        });
      },
      setBackground(t, l, a) {
        Q.value = t && t !== "transparent" ? t : "", l !== void 0 && (w.value = y(l)), a !== void 0 && (le.value = a);
      },
      setGeometry(t) {
        const l = M.value, a = Vt();
        if (!l || !a || !me(a) || Me(a)) return;
        let d = !1;
        tt(() => {
          const v = a;
          if (t.x !== void 0 || t.y !== void 0) {
            const c = al(v, l)?.box;
            if (c) {
              const m = t.x !== void 0 && Number.isFinite(t.x) ? t.x - c.x : 0, k = t.y !== void 0 && Number.isFinite(t.y) ? t.y - c.y : 0;
              (Math.abs(m) > 1e-4 || Math.abs(k) > 1e-4) && (Lt(a, l, m, k), d = !0);
            }
          }
          for (const c of ["width", "height"]) {
            const m = t[c];
            if (m === void 0 || !Number.isFinite(m)) continue;
            const k = al(v, l);
            if (!k) continue;
            const R = Math.max(4, m) - k.box[c];
            if (Math.abs(R) <= 1e-4) continue;
            const ee = c === "width";
            sn(
              a,
              l,
              ee ? "e" : "s",
              k.box,
              ht(a),
              Sl(a),
              ee ? R : 0,
              ee ? 0 : R,
              !1,
              1,
              a.localName === "circle",
              an(a),
              k.angle
            ), d = !0;
          }
          if (t.angle !== void 0 && Number.isFinite(t.angle)) {
            const c = al(v, l)?.box;
            if (c) {
              const m = t.angle - rn(a);
              Math.abs(m) > 1e-4 && (un(
                a,
                l,
                c.x + c.width / 2,
                c.y + c.height / 2,
                m,
                ht(a)
              ), d = !0);
            }
          }
        }), d && (be(), De());
      },
      align(t) {
        const l = M.value, a = de();
        if (!l || a.length < 2 || !a.every(me) || a.some(Me)) return;
        let d = !1;
        tt(() => {
          const v = a.map((Z) => ({ el: Z, box: nl(Z, l) })).filter((Z) => Z.box !== null);
          if (v.length < 2) return;
          const c = Math.min(...v.map((Z) => Z.box.x)), m = Math.min(...v.map((Z) => Z.box.y)), k = Math.max(...v.map((Z) => Z.box.x + Z.box.width)), R = Math.max(...v.map((Z) => Z.box.y + Z.box.height)), ee = (c + k) / 2, oe = (m + R) / 2;
          for (const { el: Z, box: E } of v) {
            let re = 0, V = 0;
            t === "left" ? re = c - E.x : t === "center-x" ? re = ee - (E.x + E.width / 2) : t === "right" ? re = k - (E.x + E.width) : t === "top" ? V = m - E.y : t === "center-y" ? V = oe - (E.y + E.height / 2) : t === "bottom" && (V = R - (E.y + E.height)), (Math.abs(re) > 1e-3 || Math.abs(V) > 1e-3) && (Lt(Z, l, re, V), d = !0);
          }
        }), d && (be(), De());
      },
      distribute(t) {
        const l = M.value, a = de();
        if (!l || a.length < 3 || !a.every(me) || a.some(Me)) return;
        let d = !1;
        tt(() => {
          const v = a.map((c) => ({ el: c, box: nl(c, l) })).filter((c) => c.box !== null);
          if (!(v.length < 3))
            if (t === "horizontal") {
              const c = [...v].sort((E, re) => E.box.x - re.box.x || E.box.width - re.box.width), m = c[0].box, k = c[c.length - 1].box, R = k.x + k.width - m.x, ee = c.reduce((E, re) => E + re.box.width, 0), oe = (R - ee) / (c.length - 1);
              let Z = m.x + m.width + oe;
              for (let E = 1; E < c.length - 1; E++) {
                const re = c[E], V = Z - re.box.x;
                Math.abs(V) > 1e-3 && (Lt(re.el, l, V, 0), d = !0), Z += re.box.width + oe;
              }
            } else {
              const c = [...v].sort((E, re) => E.box.y - re.box.y || E.box.height - re.box.height), m = c[0].box, k = c[c.length - 1].box, R = k.y + k.height - m.y, ee = c.reduce((E, re) => E + re.box.height, 0), oe = (R - ee) / (c.length - 1);
              let Z = m.y + m.height + oe;
              for (let E = 1; E < c.length - 1; E++) {
                const re = c[E], V = Z - re.box.y;
                Math.abs(V) > 1e-3 && (Lt(re.el, l, 0, V), d = !0), Z += re.box.height + oe;
              }
            }
        }), d && (be(), De());
      },
      groupSelected() {
        const t = de();
        if (t.length < 2 || !t.every(me) || t.some(Me)) return;
        const l = [...t].sort(
          (v, c) => v.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
        ), a = nt("g", { id: gt("GRP_"), type: "svg-ext-group" }), d = l[l.length - 1];
        d.parentElement ? d.after(a) : lt().append(a);
        for (const v of l) a.append(v);
        te.value = [a.id], be(), De();
      },
      ungroupSelected() {
        const t = de().filter(
          (a) => a.getAttribute("type") === "svg-ext-group" && me(a) && !Me(a)
        );
        if (!t.length) return;
        const l = [];
        for (const a of t) {
          const d = a.parentElement ?? lt(), v = ht(a), c = Math.abs(v.a - 1) < 1e-5 && Math.abs(v.b) < 1e-5 && Math.abs(v.c) < 1e-5 && Math.abs(v.d - 1) < 1e-5 && Math.abs(v.e) < 1e-5 && Math.abs(v.f) < 1e-5, m = Array.from(a.children).filter(
            (k) => k instanceof SVGElement && k.localName !== "title"
          );
          for (const k of m)
            c || Ut(k, v.multiply(ht(k))), d.insertBefore(k, a), l.push(k);
          a.remove();
        }
        l.length && (te.value = l.map((a) => a.id), be(), De());
      },
      elements() {
        const t = M.value;
        return t ? tt(() => [...t.querySelectorAll("[id]")].filter(me).map((l) => ({
          id: l.id,
          kind: zt(l),
          type: l.getAttribute("type") ?? void 0,
          text: l.querySelector("text")?.textContent ?? (l.localName === "text" ? l.textContent ?? "" : ""),
          locked: Me(l)
        }))) : [];
      },
      reorderLayer(t, l) {
        const a = pt(t);
        !a || !me(a) || Me(a) || (He([a]), Ue(l));
      },
      moveLayer(t, l, a) {
        if (!t || !l || t === l) return;
        const d = pt(t), v = pt(l);
        if (!d || !v || !me(d) || !me(v) || Me(d) || d.contains(v) || !v.parentElement) return;
        const c = d.parentElement, m = d.nextElementSibling;
        a === "above" ? v.after(d) : v.before(d), (d.parentElement !== c || d.nextElementSibling !== m) && (He([d]), be(), De());
      },
      move(t, l) {
        const a = M.value, d = de();
        if (!(!a || !d.length || !d.every(me) || d.some(Me))) {
          for (const v of d) Lt(v, a, t, l);
          be(), De();
        }
      },
      remove() {
        const t = de();
        if (!(!t.length || !t.every(me) || t.some(Me))) {
          for (const l of t)
            Ne.get(l.id)?.dispose(), Ne.delete(l.id), l.remove();
          te.value = [], be(), De();
        }
      },
      undo() {
        Le > 0 && Wt(Le - 1);
      },
      redo() {
        Le < he.length - 1 && Wt(Le + 1);
      },
      setZoom: ke,
      fitToViewport: Mt,
      setSize: vl,
      setGridSnap: Il,
      insertAt: ft,
      syncPreviews: It
    };
    p($e);
    function st(t) {
      return M.value ? Fl(M.value, t.clientX, t.clientY) : null;
    }
    function Ct(t) {
      return new DOMPoint(
        Ge(t.x, s.value, S.value),
        Ge(t.y, s.value, S.value)
      );
    }
    function nt(t, l) {
      const a = document.createElementNS(qt, t);
      for (const [d, v] of Object.entries(l))
        a.setAttribute(d, String(v));
      return a;
    }
    function mt(t) {
      it("select"), te.value = [t.id], be(), De();
    }
    function Bt(t) {
      if (!Se) return;
      const l = Se.points[0], d = (t ? [...Se.points, t] : Se.points).map((v, c) => (c ? "L" : "M") + Math.round(v.x - l.x) + " " + Math.round(v.y - l.y)).join(" ");
      Se.element.querySelectorAll("path").forEach((v) => v.setAttribute("d", d));
    }
    function Et() {
      if (!Se || Se.points.length < 2) return;
      Bt();
      const t = Se.element;
      Se = void 0, mt(t);
    }
    function fl(t) {
      const l = M.value;
      if (!l || !(t instanceof SVGElement)) return null;
      let a = t, d = null;
      for (; a && a !== l && !ul(a); )
        a instanceof SVGElement && !a.hasAttribute("data-editor-bounds") && (a.hasAttribute("id") || a.hasAttribute("type")) && ((a.getAttribute("type") ?? "").startsWith("svg-ext-") || !d && ["rect", "circle", "ellipse", "line", "text", "path", "polygon", "polyline", "g"].includes(a.localName)) && (d = a), a = a.parentElement;
      return d ? (d.id || (d.id = gt("svg_")), d) : null;
    }
    function Nt(t) {
      try {
        D.value?.hasPointerCapture(t) && D.value.releasePointerCapture(t);
      } catch {
      }
    }
    function ml(t) {
      Se && (t.preventDefault(), t.stopImmediatePropagation(), Et());
    }
    function ut() {
      Pe.value = null;
    }
    function Ue(t) {
      const l = de();
      if (!l.length || !l.every(me) || l.some(Me)) return;
      const a = /* @__PURE__ */ new Map();
      for (const v of l) {
        const c = v.parentElement;
        if (!c) continue;
        const m = a.get(c) ?? [];
        m.push(v), a.set(c, m);
      }
      let d = !1;
      for (const [v, c] of a) {
        const m = (oe) => oe.localName !== "title" && !oe.hasAttribute("data-editor-bounds"), k = Array.from(v.children).filter(m), R = new Set(c), ee = k.filter((oe) => R.has(oe));
        if (ee.length) {
          if (t === "front") {
            const oe = ee;
            if (k.slice(-oe.length).every((E, re) => E === oe[re])) continue;
            for (const E of ee) v.append(E);
            d = !0;
          } else if (t === "back") {
            const oe = k.slice(0, ee.length).every((E, re) => E === ee[re]), Z = k.find((E) => !R.has(E));
            if (!Z || oe) continue;
            for (const E of ee)
              v.insertBefore(E, Z);
            d = !0;
          } else if (t === "forward")
            for (let oe = ee.length - 1; oe >= 0; oe--) {
              const Z = ee[oe], E = Z.nextElementSibling;
              E && !R.has(E) && (E.after(Z), d = !0);
            }
          else if (t === "backward")
            for (const oe of ee) {
              const Z = oe.previousElementSibling;
              Z && m(Z) && !R.has(Z) && (v.insertBefore(oe, Z), d = !0);
            }
        }
      }
      d && (be(), De());
    }
    function bl() {
      const t = de();
      if (!t.length || !t.every(me)) return;
      const l = t.every(Me);
      for (const a of t)
        l ? a.removeAttribute("data-locked") : a.setAttribute("data-locked", "1");
      be(), De();
    }
    function gl(t) {
      const l = t.cloneNode(!0);
      l.removeAttribute("data-locked");
      const a = /* @__PURE__ */ new Map(), d = [], v = [l, ...Array.from(l.querySelectorAll("[id]"))];
      for (const c of v) {
        const m = c.getAttribute("id");
        if (!m) continue;
        const k = m.lastIndexOf("_"), R = k >= 0 ? m.slice(0, k + 1) : "svg_", ee = gt(R);
        a.set(m, ee), c.setAttribute("id", ee), d.push({ fromId: m, toId: ee });
      }
      if (a.size) {
        const c = [...a.entries()].sort((k, R) => R[0].length - k[0].length), m = [l, ...Array.from(l.querySelectorAll("*"))];
        for (const k of m)
          for (const { name: R, value: ee, namespaceURI: oe } of Array.from(k.attributes)) {
            let Z = ee;
            for (const [E, re] of c)
              Z.includes(`#${E}`) && (Z = Z.split(`#${E}`).join(`#${re}`));
            Z !== ee && k.setAttributeNS(oe, R, Z);
          }
      }
      return { element: l, pairs: d };
    }
    function Jt() {
      const t = de();
      !t.length || !t.every(me) || (tt(() => {
        ct.value = t.map((l) => {
          const a = l.cloneNode(!0);
          return a.removeAttribute("data-locked"), { id: l.id, svg: G.serializeToString(a) };
        });
      }), Qe.value = 0);
    }
    function yl() {
      const t = de();
      !t.length || !t.every(me) || t.some(Me) || (Jt(), $e.remove());
    }
    function hl(t) {
      const l = M.value;
      if (!l || !ct.value.length) return;
      const a = lt(), d = [], v = [];
      for (const c of ct.value) {
        const k = h.parseFromString(`<svg xmlns="${qt}">${c.svg}</svg>`, "image/svg+xml").documentElement.firstElementChild;
        if (!k) continue;
        const R = document.importNode(k, !0), ee = gl(R);
        a.append(ee.element), d.push(ee.element), v.push(...ee.pairs);
      }
      if (d.length) {
        if (t) {
          const c = ol(d, l);
          if (c) {
            const m = Ge(t.x, s.value, S.value) - c.union.x, k = Ge(t.y, s.value, S.value) - c.union.y;
            for (const R of d) Lt(R, l, m, k);
          }
        } else {
          Qe.value += 1;
          const c = 20 * Qe.value;
          for (const m of d) Lt(m, l, c, c);
        }
        $e.onClone?.(v), it("select"), te.value = d.map((c) => c.id), be(), De();
      }
    }
    function g(t) {
      if (ut(), Se) return;
      D.value?.focus({ preventScroll: !0 });
      const l = st(t), a = fl(t.target);
      let d = null;
      a ? te.value.includes(a.id) || (it("select"), He([a])) : l && j.value && te.value.length && nn(j.value, l) || (He([]), d = l);
      const v = 210, c = 444, m = Math.max(8, Math.min(window.innerWidth - v - 8, t.clientX)), k = Math.max(8, Math.min(window.innerHeight - c - 8, t.clientY));
      Pe.value = { x: m, y: k, blankPoint: d };
    }
    function e() {
      const t = Pe.value?.blankPoint ?? null;
      ut(), hl(t);
    }
    function o(t) {
      ut(), t();
    }
    const L = ce(() => te.value.length > 0 && se.value), N = ce(() => L.value && !pe.value), we = ce(() => {
      const t = de();
      return t.length >= 2 && t.every(me) && !t.some(Me);
    }), ot = ce(() => de().some((l) => l.getAttribute("type") === "svg-ext-group" && me(l) && !Me(l)));
    function dt(t) {
      if (ut(), x.value === "pan" || t.button !== 0 || Fe || Ie || fe || xe || Ae) return;
      const l = st(t);
      if (!l) return;
      if (x.value === "select") {
        D.value?.focus({ preventScroll: !0 });
        let c = fl(t.target);
        if (!c && j.value && te.value.length) {
          const R = j.value;
          nn(R, l) && (c = de()[0] ?? null);
        }
        if (!c) {
          t.preventDefault(), Ie = { pointerId: t.pointerId, start: l, additive: t.shiftKey }, A.value = { x: l.x, y: l.y, width: 0, height: 0 }, D.value?.setPointerCapture(t.pointerId);
          return;
        }
        if (t.shiftKey) {
          const R = te.value.includes(c.id), ee = de();
          He(R ? ee.filter((oe) => oe.id !== c.id) : [...ee, c]);
          return;
        }
        te.value.includes(c.id) ? j.value || be() : He([c]);
        const m = de();
        if (!m.length || !m.every(me) || m.some(Me) || !M.value) return;
        const k = ol(m, M.value);
        if (!k) return;
        t.preventDefault(), fe = {
          pointerId: t.pointerId,
          start: l,
          startBox: k.union,
          items: m.map((R) => ({
            element: R,
            startMatrix: ht(R),
            startAttrs: Sl(R)
          })),
          moved: !1
        }, D.value?.setPointerCapture(t.pointerId);
        return;
      }
      if (l.x < 0 || l.y < 0 || l.x > $.value || l.y > _.value) return;
      t.preventDefault(), D.value?.focus({ preventScroll: !0 });
      const a = Ct(l);
      if (Se) {
        const c = Se.points[Se.points.length - 1];
        Math.hypot(c.x - a.x, c.y - a.y) > 1 && Se.points.push(a), Bt();
        return;
      }
      const d = lt();
      if (x.value === "rect" || x.value === "circle" || x.value === "ellipse" || x.value === "line") {
        He([]);
        const c = nt(x.value, {
          id: gt("svg_"),
          fill: "#dce8ff",
          stroke: "#2459ca",
          "stroke-width": 2
        });
        d.append(c), Fe = { pointerId: t.pointerId, start: a, shape: c }, D.value?.setPointerCapture(t.pointerId);
        return;
      }
      if (x.value.startsWith("open:")) {
        pl(x.value.slice(5), a, !1);
        return;
      }
      if (x.value !== "value" && x.value !== "text") {
        const c = Xt(x.value, a.x, a.y);
        if (d.append(c), x.value === "route") {
          He([]), Se = { element: c, points: [a] }, Bt();
          return;
        }
        mt(c);
        return;
      }
      const v = Ft(x.value === "value", a.x, a.y);
      d.append(v), mt(v);
    }
    function Dt(t) {
      if (!Fe) return;
      const l = st(t);
      if (!l) return;
      const { start: a, shape: d } = Fe, v = Math.max(0, Math.min($.value, l.x)), c = Math.max(0, Math.min(_.value, l.y)), m = Ge(v, s.value, S.value), k = Ge(c, s.value, S.value), R = d.localName === "rect" ? { x: Math.min(a.x, m), y: Math.min(a.y, k), width: Math.abs(m - a.x), height: Math.abs(k - a.y) } : d.localName === "line" ? { x1: a.x, y1: a.y, x2: m, y2: k } : d.localName === "ellipse" ? { cx: a.x, cy: a.y, rx: Math.abs(m - a.x), ry: Math.abs(k - a.y) } : { cx: a.x, cy: a.y, r: Math.hypot(m - a.x, k - a.y) };
      for (const [ee, oe] of Object.entries(R))
        d.setAttribute(ee, String(Math.round(oe)));
    }
    function Al(t) {
      if (Se) {
        const l = st(t);
        l && Bt(Ct(l));
        return;
      }
      if (Fe && Fe.pointerId === t.pointerId) {
        Dt(t);
        return;
      }
      if (Ie && Ie.pointerId === t.pointerId) {
        const l = st(t);
        if (!l) return;
        A.value = {
          x: Math.min(Ie.start.x, l.x),
          y: Math.min(Ie.start.y, l.y),
          width: Math.abs(l.x - Ie.start.x),
          height: Math.abs(l.y - Ie.start.y)
        };
        return;
      }
      if (fe && fe.pointerId === t.pointerId && M.value) {
        const l = st(t);
        if (!l) return;
        let a = l.x - fe.start.x, d = l.y - fe.start.y;
        if (!fe.moved && Math.hypot(a, d) < 0.5) return;
        fe.moved = !0, S.value && (a = Ge(fe.startBox.x + a, s.value, !0) - fe.startBox.x, d = Ge(fe.startBox.y + d, s.value, !0) - fe.startBox.y);
        for (const v of fe.items)
          Ml(v.element, M.value, a, d, v.startMatrix, v.startAttrs);
        be();
        return;
      }
      if (xe && xe.pointerId === t.pointerId && M.value) {
        const l = st(t);
        if (!l) return;
        const a = l.x - xe.start.x, d = l.y - xe.start.y;
        if (!xe.moved && Math.hypot(a, d) < 0.5) return;
        if (xe.moved = !0, xe.items.length === 1) {
          const v = xe.items[0], c = new DOMMatrix().rotate(-xe.angle).transformPoint(new DOMPoint(a, d));
          sn(
            v.element,
            M.value,
            xe.handle,
            v.startBox,
            v.startMatrix,
            v.startAttrs,
            c.x,
            c.y,
            S.value,
            s.value,
            t.shiftKey,
            v.startPathPoints,
            xe.angle
          );
        } else
          ja(
            xe.items,
            M.value,
            xe.handle,
            xe.groupBox,
            a,
            d,
            S.value,
            s.value,
            t.shiftKey
          );
        be();
        return;
      }
      if (Ae && Ae.pointerId === t.pointerId && M.value) {
        const l = st(t);
        if (!l) return;
        let d = Math.atan2(l.y - Ae.cy, l.x - Ae.cx) * 180 / Math.PI - Ae.startAngle;
        if (t.shiftKey && (d = Math.round(d / 15) * 15), !Ae.moved && Math.abs(d) < 0.2) return;
        Ae.moved = !0;
        for (const v of Ae.items)
          un(v.element, M.value, Ae.cx, Ae.cy, d, v.startMatrix);
        be();
      }
    }
    function Nl(t) {
      if (Ie && Ie.pointerId === t.pointerId) {
        Nt(t.pointerId);
        const l = A.value, a = Ie.additive;
        Ie = void 0, A.value = null;
        const d = M.value;
        if (l && d && (l.width > 3 || l.height > 3)) {
          const v = [...d.querySelectorAll("[id]")].filter((c) => {
            if (!me(c)) return !1;
            const m = nl(c, d);
            return m ? Ua(l, m) : !1;
          });
          He(a ? [...de(), ...v] : v);
        } else a || He([]);
        return;
      }
      if (Fe && Fe.pointerId === t.pointerId) {
        Nt(t.pointerId), Dt(t);
        const { shape: l } = Fe;
        Fe = void 0;
        const a = l.getBBox();
        l.localName === "line" ? !a.width && !a.height && l.setAttribute("x2", String(a.x + 100)) : l.localName === "ellipse" && (!a.width || !a.height) ? (l.setAttribute("rx", "48"), l.setAttribute("ry", "28")) : (a.width < 1 || a.height < 1) && (l.localName === "rect" ? (l.setAttribute("width", "120"), l.setAttribute("height", "70")) : l.setAttribute("r", "32")), mt(l);
        return;
      }
      if (fe && fe.pointerId === t.pointerId) {
        Nt(t.pointerId);
        const l = fe.moved;
        fe = void 0, l && De();
        return;
      }
      if (xe && xe.pointerId === t.pointerId) {
        Nt(t.pointerId);
        const l = xe.moved;
        xe = void 0, l && De();
        return;
      }
      if (Ae && Ae.pointerId === t.pointerId) {
        Nt(t.pointerId);
        const l = Ae.moved;
        Ae = void 0, l && De();
      }
    }
    function Dl(t) {
      if (Nt(t.pointerId), Ie && Ie.pointerId === t.pointerId && (Ie = void 0, A.value = null), Fe && Fe.pointerId === t.pointerId && (Fe.shape.remove(), Fe = void 0), fe && fe.pointerId === t.pointerId && M.value) {
        for (const l of fe.items)
          Ml(l.element, M.value, 0, 0, l.startMatrix, l.startAttrs);
        fe = void 0, be();
      }
      if (xe && xe.pointerId === t.pointerId && M.value) {
        for (const l of xe.items)
          Ml(l.element, M.value, 0, 0, l.startMatrix, l.startAttrs);
        xe = void 0, be();
      }
      Ae && Ae.pointerId === t.pointerId && (Ae = void 0, be());
    }
    function bn(t, l) {
      const a = de(), d = M.value;
      if (t.button !== 0 || !a.length || !d || !a.every(me) || a.some(Me)) return;
      const v = st(t), c = ol(a, d);
      if (!v || !c) return;
      const m = [];
      for (const k of a) {
        const R = nl(k, d);
        R && m.push({
          element: k,
          startBox: a.length === 1 && j.value ? j.value.box : R,
          startMatrix: ht(k),
          startAttrs: Sl(k),
          startPathPoints: an(k)
        });
      }
      m.length && (t.preventDefault(), D.value?.focus({ preventScroll: !0 }), xe = {
        pointerId: t.pointerId,
        handle: l,
        start: v,
        angle: j.value?.angle ?? 0,
        groupBox: c.union,
        items: m,
        moved: !1
      }, D.value?.setPointerCapture(t.pointerId));
    }
    function gn(t) {
      const l = de(), a = j.value;
      if (t.button !== 0 || !l.length || !a || !l.every(me) || l.some(Me)) return;
      const d = st(t);
      d && (t.preventDefault(), D.value?.focus({ preventScroll: !0 }), Ae = {
        pointerId: t.pointerId,
        cx: a.cx,
        cy: a.cy,
        startAngle: Math.atan2(d.y - a.cy, d.x - a.cx) * 180 / Math.PI,
        items: l.map((v) => ({ element: v, startMatrix: ht(v) })),
        moved: !1
      }, D.value?.setPointerCapture(t.pointerId));
    }
    function yn(t) {
      const l = t.button === 1, a = x.value === "pan" && t.button === 0;
      if (!l && !a) return;
      const d = H.value;
      d && (ut(), t.preventDefault(), D.value?.focus({ preventScroll: !0 }), Xe = {
        pointerId: t.pointerId,
        startX: t.clientX,
        startY: t.clientY,
        startScrollLeft: d.scrollLeft,
        startScrollTop: d.scrollTop
      }, K.value = !0, d.setPointerCapture(t.pointerId));
    }
    function hn(t) {
      !Xe || Xe.pointerId !== t.pointerId || !H.value || (H.value.scrollLeft = Xe.startScrollLeft - (t.clientX - Xe.startX), H.value.scrollTop = Xe.startScrollTop - (t.clientY - Xe.startY));
    }
    function Rl(t) {
      !Xe || Xe.pointerId !== t.pointerId || (H.value?.hasPointerCapture(t.pointerId) && H.value.releasePointerCapture(t.pointerId), Xe = void 0, K.value = !1);
    }
    function xn(t) {
      const l = t.dataTransfer?.types;
      !l || l.includes("application/x-fuxa-layer") || !l.includes("application/x-fuxa-tool") && !l.includes("text/plain") || (t.preventDefault(), t.dataTransfer && (t.dataTransfer.dropEffect = "copy"), ae.value = !0);
    }
    function kn(t) {
      t.currentTarget instanceof Node && t.relatedTarget instanceof Node && t.currentTarget.contains(t.relatedTarget) || (ae.value = !1);
    }
    function wn(t) {
      if (t.dataTransfer?.types?.includes("application/x-fuxa-layer")) return;
      t.preventDefault(), ae.value = !1;
      const a = t.dataTransfer?.getData("application/x-fuxa-tool") || t.dataTransfer?.getData("text/plain");
      !a || a === "select" || ft(a, t.clientX, t.clientY);
    }
    function Sn(t) {
      if (ut(), t.deltaY === 0) return;
      t.preventDefault();
      const l = Math.exp(-t.deltaY * 18e-4), a = Math.round(Math.max(0.1, Math.min(5, P.value * l)) * 1e3) / 1e3;
      if (a === P.value) {
        ke(a);
        return;
      }
      const d = H.value, v = M.value, c = d && v ? Fl(v, t.clientX, t.clientY) : null, m = t.clientX, k = t.clientY;
      ke(a), d && v && c && Cl(() => {
        const R = v.getScreenCTM();
        if (!R) return;
        const ee = new DOMPoint(c.x, c.y).matrixTransform(R);
        d.scrollLeft += ee.x - m, d.scrollTop += ee.y - k;
      });
    }
    function Mn(t) {
      const l = t.key.toLowerCase();
      if (Se && l === "enter") {
        t.preventDefault(), Et();
        return;
      }
      if ((t.metaKey || t.ctrlKey) && l === "a") {
        t.preventDefault();
        const a = M.value;
        a && (it("select"), He([...a.querySelectorAll("[id]")].filter(me)));
        return;
      }
      if ((t.metaKey || t.ctrlKey) && (l === "z" || l === "y")) {
        t.preventDefault(), l === "y" || t.shiftKey ? $e.redo() : $e.undo();
        return;
      }
      if ((t.metaKey || t.ctrlKey) && l === "g") {
        t.preventDefault(), t.shiftKey ? $e.ungroupSelected() : $e.groupSelected();
        return;
      }
      if ((t.metaKey || t.ctrlKey) && l === "c") {
        t.preventDefault(), Jt();
        return;
      }
      if ((t.metaKey || t.ctrlKey) && l === "x") {
        t.preventDefault(), yl();
        return;
      }
      if ((t.metaKey || t.ctrlKey) && l === "v") {
        t.preventDefault(), hl();
        return;
      }
      if ((t.metaKey || t.ctrlKey) && (l === "=" || l === "+" || l === "-" || l === "0")) {
        t.preventDefault(), ke(l === "0" ? 1 : l === "-" ? P.value - 0.25 : P.value + 0.25);
        return;
      }
      if (l === "delete" || l === "backspace")
        t.preventDefault(), $e.remove();
      else if (l === "escape") {
        if (Pe.value) {
          ut();
          return;
        }
        it("select"), He([]);
      } else if (l in F) {
        t.preventDefault();
        const a = S.value ? s.value : t.shiftKey ? 10 : 1, [d, v] = F[l];
        $e.move(d * a, v * a);
      }
    }
    const Cn = ce(() => {
      const t = f.canvasSurface, a = t?.usePanelBg !== !1 && !Q.value && t?.background ? t.background : Q.value || "#0b1929", d = w.value ? `url(${JSON.stringify(w.value)})` : t?.backgroundImage, v = w.value ? le.value === "stretch" ? "100% 100%" : le.value : t?.backgroundImage ? "100% 100%" : void 0;
      return {
        width: Math.round($.value * P.value) + "px",
        height: Math.round(_.value * P.value) + "px",
        background: a,
        ...d ? {
          backgroundImage: d,
          backgroundSize: v,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        } : {},
        border: t?.border,
        borderRadius: t?.borderRadius,
        boxShadow: t?.boxShadow,
        filter: t?.filter,
        ...t?.cssVars ?? {}
      };
    });
    return (t, l) => (r(), u("div", {
      ref_key: "viewport",
      ref: H,
      tabindex: "-1",
      class: yt(["editor-viewport", { "is-pan-mode": x.value === "pan", "is-panning": K.value }]),
      onWheel: Sn,
      onKeydown: Mn,
      onMousedown: l[15] || (l[15] = (a) => a.button === 1 && a.preventDefault()),
      onPointerdown: yn,
      onPointermove: hn,
      onPointerup: Rl,
      onPointercancel: Rl
    }, [
      n("div", Wa, [
        n("div", {
          ref_key: "host",
          ref: D,
          id: "svgcanvas",
          tabindex: "-1",
          "data-tool": x.value,
          "data-drag-over": ae.value || void 0,
          class: yt([i.canvasSurface?.textureClass, i.canvasSurface?.skinClass]),
          style: il(Cn.value),
          onDragover: xn,
          onDragleave: kn,
          onDrop: wn,
          onPointerdown: dt,
          onPointermove: Al,
          onPointerup: Nl,
          onPointercancel: Dl,
          onDblclick: ml,
          onContextmenu: kt(g, ["prevent"])
        }, [
          (r(), u("svg", {
            id: "svgroot",
            xmlns: "http://www.w3.org/2000/svg",
            width: Math.round($.value * P.value),
            height: Math.round(_.value * P.value),
            viewBox: `0 0 ${$.value} ${_.value}`
          }, [
            S.value ? (r(), u("defs", qa, [
              n("pattern", {
                id: "editor-grid-pattern",
                width: s.value,
                height: s.value,
                patternUnits: "userSpaceOnUse"
              }, [
                n("path", {
                  d: `M ${s.value} 0 L 0 0 0 ${s.value}`,
                  fill: "none",
                  stroke: "#94a3b8",
                  "stroke-opacity": "0.32",
                  "stroke-width": 1 / P.value
                }, null, 8, Ya)
              ], 8, Ka)
            ])) : U("", !0),
            S.value ? (r(), u("rect", {
              key: 1,
              x: "0",
              y: "0",
              width: $.value,
              height: _.value,
              fill: "url(#editor-grid-pattern)",
              "pointer-events": "none"
            }, null, 8, Xa)) : U("", !0),
            (r(), u("svg", {
              ref_key: "svgContent",
              ref: M,
              id: "svgcontent",
              xmlns: "http://www.w3.org/2000/svg",
              x: "0",
              y: "0",
              width: $.value,
              height: _.value
            }, null, 8, Ja)),
            j.value ? (r(), u("g", {
              key: 2,
              id: "selectorParentGroup",
              transform: `rotate(${j.value.angle} ${j.value.cx} ${j.value.cy})`
            }, [
              (r(!0), u(B, null, ve(Ce.value, (a, d) => (r(), u("rect", {
                key: d,
                class: "multi-member-box",
                x: a.x,
                y: a.y,
                width: a.width,
                height: a.height,
                fill: "none",
                stroke: "#0f6cbd",
                "stroke-opacity": "0.45",
                "stroke-width": 1 / P.value,
                "pointer-events": "none"
              }, null, 8, Qa))), 128)),
              n("rect", {
                id: "selectedBox0",
                x: j.value.x,
                y: j.value.y,
                width: j.value.width,
                height: j.value.height,
                fill: "none",
                stroke: pe.value ? "#f59e0b" : "#0f6cbd",
                "stroke-width": 1.25 / P.value,
                "stroke-dasharray": `${4 / P.value} ${3 / P.value}`,
                "pointer-events": "none"
              }, null, 8, _a),
              se.value && !pe.value ? (r(), u(B, { key: 0 }, [
                n("line", {
                  x1: j.value.rotateLine[0],
                  y1: j.value.rotateLine[1],
                  x2: j.value.rotateLine[2],
                  y2: j.value.rotateLine[3],
                  stroke: "#0f6cbd",
                  "stroke-width": 1 / P.value,
                  "pointer-events": "none"
                }, null, 8, ei),
                n("circle", {
                  id: "selectorGrip_rotate",
                  cx: j.value.rotateHandle[0],
                  cy: j.value.rotateHandle[1],
                  r: 4.5 / P.value,
                  fill: "#ffffff",
                  stroke: "#0f6cbd",
                  "stroke-width": 1.5 / P.value,
                  style: { cursor: "grab" },
                  onPointerdown: l[0] || (l[0] = kt((a) => gn(a), ["stop"]))
                }, null, 40, ti),
                (r(), u(B, null, ve(C, (a, d) => n("rect", {
                  key: a,
                  id: `selectorGrip_resize_${a}`,
                  x: j.value.grips[a][0] - 3.5 / P.value,
                  y: j.value.grips[a][1] - 3.5 / P.value,
                  width: 7 / P.value,
                  height: 7 / P.value,
                  fill: "#ffffff",
                  stroke: "#0f6cbd",
                  "stroke-width": 1.25 / P.value,
                  style: il({ cursor: O[C[(d + Math.round(j.value.angle / 45) + 8) % 8]] }),
                  onPointerdown: kt((v) => bn(v, a), ["stop"])
                }, null, 44, li)), 64))
              ], 64)) : U("", !0)
            ], 8, Za)) : U("", !0),
            A.value ? (r(), u("rect", {
              key: 3,
              id: "marqueeBox",
              x: A.value.x,
              y: A.value.y,
              width: A.value.width,
              height: A.value.height,
              fill: "rgba(15, 108, 189, 0.12)",
              stroke: "#0f6cbd",
              "stroke-width": 1 / P.value,
              "stroke-dasharray": `${4 / P.value} ${3 / P.value}`,
              "pointer-events": "none"
            }, null, 8, ni)) : U("", !0)
          ], 8, Ba))
        ], 46, Ha)
      ]),
      (r(), Ye(An, { to: "body" }, [
        Pe.value ? (r(), u("div", {
          key: 0,
          class: "canvas-context-menu",
          role: "menu",
          "aria-label": "画布右键菜单",
          style: il({ left: Pe.value.x + "px", top: Pe.value.y + "px" }),
          onPointerdown: l[13] || (l[13] = kt(() => {
          }, ["stop"])),
          onContextmenu: l[14] || (l[14] = kt(() => {
          }, ["prevent", "stop"]))
        }, [
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !N.value,
            onClick: l[1] || (l[1] = (a) => o(() => Ue("front")))
          }, [...l[16] || (l[16] = [
            n("span", null, "置顶", -1)
          ])], 8, oi),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !N.value,
            onClick: l[2] || (l[2] = (a) => o(() => Ue("back")))
          }, [...l[17] || (l[17] = [
            n("span", null, "置底", -1)
          ])], 8, ai),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !N.value,
            onClick: l[3] || (l[3] = (a) => o(() => Ue("forward")))
          }, [...l[18] || (l[18] = [
            n("span", null, "上一个图层", -1)
          ])], 8, ii),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !N.value,
            onClick: l[4] || (l[4] = (a) => o(() => Ue("backward")))
          }, [...l[19] || (l[19] = [
            n("span", null, "下一个图层", -1)
          ])], 8, si),
          l[28] || (l[28] = n("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !L.value,
            onClick: l[5] || (l[5] = (a) => o(bl))
          }, [
            n("span", null, W(Oe.value ? "解锁" : "锁定"), 1)
          ], 8, ri),
          l[29] || (l[29] = n("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !we.value,
            onClick: l[6] || (l[6] = (a) => o(() => $e.groupSelected()))
          }, [...l[20] || (l[20] = [
            n("span", null, "组合", -1),
            n("kbd", null, "Ctrl + G", -1)
          ])], 8, ui),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !ot.value,
            onClick: l[7] || (l[7] = (a) => o(() => $e.ungroupSelected()))
          }, [...l[21] || (l[21] = [
            n("span", null, "解组", -1),
            n("kbd", null, "Shift + Ctrl + G", -1)
          ])], 8, di),
          l[30] || (l[30] = n("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !N.value,
            onClick: l[8] || (l[8] = (a) => o(() => $e.remove()))
          }, [...l[22] || (l[22] = [
            n("span", null, "删除", -1)
          ])], 8, vi),
          l[31] || (l[31] = n("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !at.value,
            onClick: l[9] || (l[9] = (a) => o(() => $e.undo()))
          }, [...l[23] || (l[23] = [
            n("span", null, "撤销", -1),
            n("kbd", null, "Ctrl + Z", -1)
          ])], 8, ci),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !ne.value,
            onClick: l[10] || (l[10] = (a) => o(() => $e.redo()))
          }, [...l[24] || (l[24] = [
            n("span", null, "重做", -1),
            n("kbd", null, "Shift + Z", -1)
          ])], 8, pi),
          l[32] || (l[32] = n("div", {
            class: "context-menu-divider",
            role: "separator"
          }, null, -1)),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !N.value,
            onClick: l[11] || (l[11] = (a) => o(yl))
          }, [...l[25] || (l[25] = [
            n("span", null, "剪切", -1),
            n("kbd", null, "Ctrl + X", -1)
          ])], 8, fi),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !L.value,
            onClick: l[12] || (l[12] = (a) => o(Jt))
          }, [...l[26] || (l[26] = [
            n("span", null, "复制", -1),
            n("kbd", null, "Ctrl + C", -1)
          ])], 8, mi),
          n("button", {
            type: "button",
            role: "menuitem",
            disabled: !ct.value.length,
            onClick: e
          }, [...l[27] || (l[27] = [
            n("span", null, "粘贴", -1),
            n("kbd", null, "Ctrl + V", -1)
          ])], 8, bi)
        ], 36)) : U("", !0)
      ]))
    ], 34));
  }
}), hi = /* @__PURE__ */ rl(yi, [["__scopeId", "data-v-6fe84e87"]]), xi = {
  class: "tool-preview-svg",
  viewBox: "0 0 44 30",
  "aria-hidden": "true"
}, ki = {
  key: 0,
  x: "6",
  y: "5",
  width: "32",
  height: "20",
  rx: "1.5",
  fill: "#dce8ff",
  stroke: "#254465",
  "stroke-width": "1.8"
}, wi = {
  key: 1,
  cx: "22",
  cy: "15",
  r: "11",
  fill: "#dce8ff",
  stroke: "#254465",
  "stroke-width": "1.8"
}, Si = {
  key: 2,
  cx: "22",
  cy: "15",
  rx: "16",
  ry: "10",
  fill: "#dce8ff",
  stroke: "#254465",
  "stroke-width": "1.8"
}, Mi = { key: 3 }, Ci = {
  key: 4,
  x: "22",
  y: "20",
  "text-anchor": "middle",
  "font-size": "13",
  "font-weight": "600",
  fill: "#172a46",
  "font-family": "sans-serif"
}, $i = { key: 5 }, Ii = { key: 6 }, Ai = {
  key: 7,
  cx: "22",
  cy: "15",
  r: "10.5",
  fill: "#16a37c",
  stroke: "#254465",
  "stroke-width": "1.8"
}, Ni = { key: 8 }, Di = { key: 9 }, Ti = { key: 10 }, Pi = {
  key: 11,
  transform: "translate(8 2) scale(0.39)"
}, Vi = {
  key: 12,
  transform: "translate(8.5 3) scale(0.42)"
}, Oi = { key: 13 }, Fi = { key: 14 }, Ei = /* @__PURE__ */ sl({
  __name: "ToolPreviewIcon",
  props: {
    tool: {}
  },
  setup(i) {
    return (p, f) => (r(), u("svg", xi, [
      i.tool === "rect" ? (r(), u("rect", ki)) : i.tool === "circle" ? (r(), u("circle", wi)) : i.tool === "ellipse" ? (r(), u("ellipse", Si)) : i.tool === "line" ? (r(), u("g", Mi, [...f[0] || (f[0] = [
        n("line", {
          x1: "8",
          y1: "23",
          x2: "36",
          y2: "7",
          stroke: "#254465",
          "stroke-width": "2.2",
          "stroke-linecap": "round"
        }, null, -1),
        n("circle", {
          cx: "8",
          cy: "23",
          r: "2.2",
          fill: "#254465"
        }, null, -1),
        n("circle", {
          cx: "36",
          cy: "7",
          r: "2.2",
          fill: "#254465"
        }, null, -1)
      ])])) : i.tool === "text" ? (r(), u("text", Ci, "文本")) : i.tool === "value" ? (r(), u("g", $i, [...f[1] || (f[1] = [
        n("rect", {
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
        n("text", {
          x: "22",
          y: "19",
          "text-anchor": "middle",
          "font-size": "11",
          "font-weight": "600",
          fill: "#172a46",
          "font-family": "monospace, sans-serif"
        }, "##.#", -1)
      ])])) : i.tool === "lamp" ? (r(), u("g", Ii, [...f[2] || (f[2] = [
        n("circle", {
          cx: "22",
          cy: "15",
          r: "11.5",
          fill: "#eef3f8",
          stroke: "#254465",
          "stroke-width": "1.6"
        }, null, -1),
        n("circle", {
          cx: "22",
          cy: "15",
          r: "7.8",
          fill: "#16a37c"
        }, null, -1)
      ])])) : i.tool === "semaphore" ? (r(), u("circle", Ai)) : i.tool === "bar" ? (r(), u("g", Ni, [...f[3] || (f[3] = [
        n("rect", {
          x: "4",
          y: "10",
          width: "36",
          height: "10",
          rx: "3",
          fill: "#dde5ee"
        }, null, -1),
        n("rect", {
          x: "4",
          y: "10",
          width: "22",
          height: "10",
          rx: "3",
          fill: "#2459ca"
        }, null, -1)
      ])])) : i.tool === "progress" ? (r(), u("g", Di, [...f[4] || (f[4] = [
        n("rect", {
          x: "9",
          y: "3",
          width: "8",
          height: "24",
          rx: "1",
          fill: "#dde5ee"
        }, null, -1),
        n("rect", {
          x: "9",
          y: "15",
          width: "8",
          height: "12",
          rx: "1",
          fill: "#2459ca"
        }, null, -1),
        n("text", {
          x: "20",
          y: "18.5",
          "font-size": "8.5",
          "font-weight": "600",
          fill: "#172a46",
          "font-family": "sans-serif"
        }, "50%", -1)
      ])])) : i.tool === "button" ? (r(), u("g", Ti, [...f[5] || (f[5] = [
        n("rect", {
          x: "4",
          y: "6",
          width: "36",
          height: "18",
          rx: "4",
          fill: "#2459ca"
        }, null, -1),
        n("text", {
          x: "22",
          y: "18.5",
          "text-anchor": "middle",
          "font-size": "8.5",
          "font-weight": "500",
          fill: "#ffffff",
          "font-family": "sans-serif"
        }, "按钮", -1)
      ])])) : i.tool === "pump" ? (r(), u("g", Pi, [...f[6] || (f[6] = [
        n("path", {
          d: "M10 64 L22 44 H42 L54 64 Z",
          fill: "#c7d5e5",
          stroke: "#254465",
          "stroke-width": "2.6",
          "stroke-linejoin": "round"
        }, null, -1),
        n("path", {
          d: "M31 5 H70 V19 H56 A27 27 0 1 1 31 5 Z",
          fill: "#16a37c",
          stroke: "#254465",
          "stroke-width": "2.6",
          "stroke-linejoin": "round"
        }, null, -1),
        n("path", {
          d: "M22 18 L46 32 L22 46 Z",
          fill: "#ffffff"
        }, null, -1)
      ])])) : i.tool === "valve" ? (r(), u("g", Vi, [...f[7] || (f[7] = [
        n("path", {
          d: "M0 14 L64 46 V14 L0 46 Z",
          fill: "#16a37c",
          stroke: "#254465",
          "stroke-width": "2.6",
          "stroke-linejoin": "round"
        }, null, -1),
        n("path", {
          d: "M32 30 V2 M17 2 H47",
          fill: "none",
          stroke: "#254465",
          "stroke-width": "2.8",
          "stroke-linecap": "round"
        }, null, -1),
        n("circle", {
          cx: "32",
          cy: "30",
          r: "5",
          fill: "#ffffff",
          stroke: "#254465",
          "stroke-width": "2.4"
        }, null, -1)
      ])])) : i.tool === "pipe" ? (r(), u("g", Oi, [...f[8] || (f[8] = [
        n("path", {
          d: "M4 15 H40",
          fill: "none",
          stroke: "#3f4964",
          "stroke-width": "10",
          "stroke-linecap": "butt"
        }, null, -1),
        n("path", {
          d: "M4 15 H40",
          fill: "none",
          stroke: "#e79180",
          "stroke-width": "5.6",
          "stroke-linecap": "butt"
        }, null, -1),
        n("path", {
          d: "M4 15 H40",
          fill: "none",
          stroke: "#dadada",
          "stroke-width": "4.4",
          "stroke-dasharray": "6 6"
        }, null, -1)
      ])])) : i.tool === "route" ? (r(), u("g", Fi, [...f[9] || (f[9] = [
        n("path", {
          d: "M6 23 H21 V7 H38",
          fill: "none",
          stroke: "#3f4964",
          "stroke-width": "8.5",
          "stroke-linejoin": "round",
          "stroke-linecap": "butt"
        }, null, -1),
        n("path", {
          d: "M6 23 H21 V7 H38",
          fill: "none",
          stroke: "#e79180",
          "stroke-width": "4.8",
          "stroke-linejoin": "round",
          "stroke-linecap": "butt"
        }, null, -1),
        n("path", {
          d: "M6 23 H21 V7 H38",
          fill: "none",
          stroke: "#dadada",
          "stroke-width": "3.6",
          "stroke-linejoin": "round",
          "stroke-dasharray": "5 5"
        }, null, -1)
      ])])) : U("", !0)
    ]));
  }
}), zi = /* @__PURE__ */ rl(Ei, [["__scopeId", "data-v-01043d73"]]), Li = { class: "workbench" }, Ui = { class: "workbench-header" }, Gi = { class: "editor-title" }, Ri = { class: "title-field-group" }, ji = {
  key: 1,
  class: "fallback-title"
}, Wi = { class: "heading-actions" }, Hi = {
  key: 0,
  class: "workbench-alert"
}, Bi = {
  key: 1,
  class: "workspace-grid"
}, qi = {
  class: "workspace-side view-sidebar",
  "aria-label": "控件与图层"
}, Ki = {
  class: "sidebar-tabs",
  role: "tablist",
  "aria-label": "左侧面板切换"
}, Yi = ["aria-selected"], Xi = ["aria-selected"], Ji = { class: "tab-count" }, Zi = { class: "tab-pane library-pane" }, Qi = { class: "library-head" }, _i = { class: "side-heading" }, es = { class: "search-box" }, ts = ["open"], ls = { class: "control-library" }, ns = ["disabled", "draggable", "aria-pressed", "onDragstart", "onClick"], os = ["open"], as = ["onClick"], is = { class: "control-library" }, ss = ["disabled", "draggable", "aria-label", "title", "aria-pressed", "onPointerenter", "onDragstart", "onClick"], rs = ["src"], us = ["open"], ds = ["onClick"], vs = { class: "control-library" }, cs = ["disabled", "draggable", "aria-label", "title", "aria-pressed", "onDragstart", "onClick"], ps = ["src"], fs = {
  key: 1,
  class: "empty-search-hint"
}, ms = { class: "tab-pane" }, bs = { class: "side-heading sticky-heading" }, gs = { key: 0 }, ys = {
  key: 0,
  class: "layer-list"
}, hs = ["draggable", "onDragstart", "onDragover", "onDrop"], xs = ["aria-pressed", "onClick"], ks = { class: "layer-actions" }, ws = ["disabled", "onClick"], Ss = ["disabled", "onClick"], Ms = {
  key: 1,
  class: "tab-empty-state"
}, Cs = { class: "draw-workspace" }, $s = {
  class: "drawing-toolbar",
  role: "toolbar",
  "aria-label": "绘图工具"
}, Is = ["disabled", "aria-pressed"], As = ["disabled", "aria-pressed"], Ns = ["disabled"], Ds = ["disabled"], Ts = ["disabled", "aria-pressed"], Ps = ["value", "disabled"], Vs = ["disabled"], Os = ["disabled"], Fs = ["disabled"], Es = ["disabled", "aria-pressed"], zs = { class: "drawing-status" }, Ls = { class: "ready-indicator" }, Us = {
  key: 0,
  class: "toolbar-hint"
}, Gs = {
  key: 1,
  class: "toolbar-hint"
}, Rs = {
  key: 2,
  class: "toolbar-hint"
}, js = {
  class: "canvas-size-control",
  "aria-label": "画布尺寸"
}, Ws = ["value", "disabled"], Hs = ["value", "disabled"], Bs = {
  class: "workspace-side inspector",
  "aria-label": "画面属性"
}, qs = {
  key: 0,
  class: "inspector-tabs",
  role: "tablist",
  "aria-label": "组件配置"
}, Ks = ["id", "aria-selected", "aria-controls", "tabindex", "onClick", "onKeydown"], Ys = {
  key: 1,
  class: "side-heading"
}, Xs = {
  id: "inspector-panel-0",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-0"
}, Js = { class: "inspector-section" }, Zs = { for: "control-name" }, Qs = { for: "element-text" }, _s = { class: "format-options" }, er = { class: "format-stack" }, tr = { class: "color-line" }, lr = ["value"], nr = { key: 1 }, or = {
  key: 0,
  class: "inspector-section"
}, ar = { class: "color-line" }, ir = ["value", "onInput"], sr = ["value", "onChange"], rr = ["value"], ur = { class: "inspector-section" }, dr = { class: "rule-range" }, vr = ["value", "disabled"], cr = ["value", "disabled"], pr = ["value", "disabled"], fr = ["value", "disabled"], mr = ["value", "disabled"], br = { class: "element-id" }, gr = {
  id: "inspector-panel-1",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-1"
}, yr = { class: "control-data inspector-section" }, hr = ["value", "disabled"], xr = ["value"], kr = ["value"], wr = ["value", "disabled"], Sr = { id: "tb-field-suggestions" }, Mr = ["value"], Cr = {
  key: 1,
  class: "format-options"
}, $r = { class: "format-stack" }, Ir = { class: "rule-range" }, Ar = ["value", "disabled"], Nr = ["value", "disabled"], Dr = ["value", "disabled"], Tr = ["value", "disabled"], Pr = ["value"], Vr = ["value", "disabled"], Or = { value: "1" }, Fr = { value: "0" }, Er = ["value", "disabled"], zr = ["value", "disabled"], Lr = ["value"], Ur = ["value"], Gr = ["value", "disabled"], Rr = { id: "tb-power-field-suggestions" }, jr = ["value"], Wr = ["value", "disabled"], Hr = {
  key: 5,
  class: "rule-range"
}, Br = {
  key: 6,
  class: "rule-range"
}, qr = {
  key: 7,
  class: "inspector-hint"
}, Kr = {
  key: 0,
  class: "inspector-section"
}, Yr = { class: "rule-range" }, Xr = { class: "format-stack" }, Jr = ["for"], Zr = {
  id: "inspector-panel-2",
  role: "tabpanel",
  "aria-labelledby": "inspector-tab-2"
}, Qr = { class: "inspector-section" }, _r = { class: "inspector-section" }, eu = ["value"], tu = {
  key: 0,
  value: "navigate"
}, lu = ["value"], nu = ["value"], ou = ["value"], au = ["value"], iu = {
  key: 1,
  class: "inspector-section"
}, su = { class: "inspector-hint" }, ru = { class: "action-grid-3" }, uu = { class: "action-grid-2" }, du = { class: "aw-inspector-section" }, vu = { class: "aw-control-grid" }, cu = {
  class: "bg-presets",
  role: "group",
  "aria-label": "背景色预设"
}, pu = ["aria-label", "disabled", "onClick"], fu = { class: "scada-bg-upload-row" }, mu = { class: "scada-bg-upload-actions" }, bu = { class: "bg-preview-box" }, gu = ["src"], yu = {
  key: 0,
  class: "aw-inspector-section"
}, hu = { class: "aw-control-grid" }, xu = {
  key: 1,
  open: "",
  class: "aw-inspector-section"
}, ku = { class: "aw-control-grid" }, wu = {
  key: 3,
  class: "inspector-hint"
}, Su = {
  key: 4,
  class: "unsupported-note"
}, Mu = /* @__PURE__ */ sl({
  __name: "EditorView",
  props: {
    viewId: {},
    defaultCanvasSize: {},
    panelStyle: {},
    hostTheme: {},
    screenBg: {},
    transparentBg: { type: Boolean }
  },
  emits: ["select-view", "open-sources", "saved", "dirty-change", "update:transparentBg"],
  setup(i, { expose: p, emit: f }) {
    const h = i, G = f, C = vn(), O = X(), F = X(1), H = X(!0), D = X(!1), M = X(10), $ = X(1920), _ = X(1080), Q = X(""), w = X(""), le = X("contain"), Y = X(), I = ce(
      () => [
        ...new Set(
          [
            h.hostTheme?.panel,
            h.screenBg || h.hostTheme?.bg,
            "#0b1929",
            "#0f172a",
            "#1e293b",
            "#ffffff"
          ].filter((g) => !!g)
        )
      ]
    ), y = ce(() => h.transparentBg !== !1 && !Q.value), P = ce(() => {
      const g = h.screenBg || h.hostTheme?.bg || "#06141f", e = h.hostTheme?.panel || "#0d2330", o = h.panelStyle, L = o?.bgOpacity ?? 65, N = o?.background !== !1 ? `color-mix(in srgb, ${e} ${L}%, ${g})` : g, we = o?.accent || h.hostTheme?.accent || "#6ce5c0", ot = o?.color || h.hostTheme?.text || "#d8eced", dt = o?.border || "glass", Dt = dt === "glass" ? `1px solid color-mix(in srgb, ${we} 18%, transparent)` : dt === "line" ? `1px solid color-mix(in srgb, ${we} 24%, transparent)` : dt === "gradient" ? `1px solid color-mix(in srgb, ${we} 38%, transparent)` : dt === "solid" ? `1px solid color-mix(in srgb, ${e} 80%, #fff 12%)` : void 0, Al = o?.backgroundImage ? `url(${ln(o.backgroundImage)})` : o?.texture === "image" ? `url(${ln("/assets/city-panel-glass.png")})` : void 0, Nl = o?.texture === "grid" ? "aw-texture-grid" : o?.texture === "diagonal" ? "aw-texture-diagonal" : void 0, Dl = o?.skin ? `aw-skin-${o.skin}` : void 0;
      return {
        usePanelBg: y.value,
        background: N,
        backgroundImage: Al,
        border: Dt,
        borderRadius: `${o?.radius ?? 10}px`,
        boxShadow: o?.shadow ? `0 ${o.shadow / 3}px ${o.shadow}px rgba(0, 0, 0, 0.35)` : void 0,
        filter: o?.glow ? `drop-shadow(0 0 ${o.glow}px ${we}55)` : void 0,
        textureClass: Nl,
        skinClass: Dl,
        cssVars: {
          "--aw-accent": we,
          "--aw-text": ot,
          "--aw-radius": `${o?.radius ?? 10}px`,
          color: ot,
          fontFamily: o?.fontFamily || "sans-serif",
          fontSize: `${o?.fontSize ?? 14}px`,
          fontWeight: String(o?.fontWeight ?? 500)
        }
      };
    });
    function T(g) {
      G("update:transparentBg", g), g ? ft({ bkcolor: "" }) : Q.value || ft({ bkcolor: h.hostTheme?.panel || "#0d2330" });
    }
    const S = xt(), s = xt(null), x = xt({}), K = xt({}), ae = xt([]), te = ce(() => [...ae.value].reverse()), se = X(null), pe = X(null), Oe = X("library"), at = xt(), ne = ce(() => K.value[s.value?.id ?? ""] ?? {}), ct = ce(() => ["rect", "circle", "ellipse", "pump", "valve", "lamp"].includes(s.value?.kind ?? "")), Qe = X(""), Pe = X("select"), j = X(!1), Ce = X(!1), A = X(!1), _e = X(""), he = X(""), Le = X(""), Se = X(""), Fe = ce(() => h.viewId || ""), Ie = ce(() => Kn(C.current.value)), fe = ce(() => C.current.value?.dataSources ?? []), Xe = ce(() => C.current.value?.hmi.views.filter(Ul) ?? []), xe = ce(() => Xe.value.filter((g) => g.id !== S.value?.id)), Ae = ce(() => Object.values(x.value).filter(Yn).length), Ne = ce(() => {
      const g = s.value?.id;
      return tl(s.value?.type) ? g && (x.value[g]?.property?.variableId || ne.value.tag) || "" : ne.value.tag ?? "";
    }), et = ce(() => tl(s.value?.type) ? x.value[s.value.id]?.property : ne.value.rules), wt = ce(() => ({ ...Xn, ...et.value?.options })), tt = { border: "外框", pipe: "管体", content: "流体" };
    function Gt(g, e) {
      Et({ options: { ...wt.value, [g]: e } });
    }
    const Rt = ["属性", "数据", "功能"], rt = X("属性"), It = X();
    _t(() => s.value?.id, () => {
      rt.value = "属性", It.value && (It.value.scrollTop = 0);
    }), _t(rt, () => {
      It.value && (It.value.scrollTop = 0);
    });
    function pt(g, e) {
      const o = (e + (g.key === "ArrowRight" ? 1 : -1) + Rt.length) % Rt.length;
      rt.value = Rt[o], g.currentTarget.parentElement?.querySelectorAll("button")[o]?.focus();
    }
    const de = ce(() => $l(s.value?.type)), Vt = ce(
      () => !!de.value && (de.value.hasAlarmBadges || ["sand-filter", "valve", "pump", "filter", "sensor", "heat-pump", "drain-pipe", "connector", "analog-meter"].includes(
        de.value.category
      ))
    ), ul = ce(() => {
      switch (de.value?.category) {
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
    }), lt = ce(() => et.value?.ranges?.[0]), Me = [
      { key: "textId", label: "单位点位" },
      { key: "fractionDigitsId", label: "小数位点位" }
    ];
    function me(g, e) {
      const o = s.value && x.value[s.value.id];
      if (!o) return;
      if (g === "fractionDigits" && e && (!Number.isInteger(Number(e)) || Number(e) < 0 || Number(e) > 20)) {
        he.value = "小数位须为 0 到 20 的整数。";
        return;
      }
      he.value = "";
      const L = { ...o.property }, N = [...L.ranges ?? []];
      N[0] = { type: 1, ...N[0], [g]: e ?? "" }, L.ranges = N, g === "text" && L.unit !== void 0 && (L.unit = e), g === "fractionDigits" && L.fractionDigits !== void 0 && (L.fractionDigits = e), x.value = { ...x.value, [o.id]: { ...o, property: L } }, Ce.value = !0;
    }
    function be(g, e) {
      if (g === "fractionDigits" && e !== "" && (!Number.isInteger(Number(e)) || Number(e) < 0 || Number(e) > 20)) {
        he.value = "小数位须为 0 到 20 的整数。";
        return;
      }
      he.value = "", Et({ [g]: e });
    }
    let J, Yt = "", At = "", jt = /* @__PURE__ */ new Set();
    const We = X(""), St = X("tools"), dl = X();
    function Wt(g, e) {
      if (We.value.trim()) return;
      e.preventDefault();
      const o = St.value === g ? "" : g;
      if (St.value = o, !o) return;
      const L = e.currentTarget;
      Cl(() => {
        const N = dl.value;
        if (!N || !L) return;
        const we = N.getBoundingClientRect(), ot = L.getBoundingClientRect();
        (ot.top < we.top || ot.bottom > we.bottom) && (N.scrollTop += ot.top - we.top);
      });
    }
    const De = ce(() => {
      const g = We.value.trim().toLowerCase(), e = /* @__PURE__ */ new Map();
      for (const o of Zl)
        g && !(o.source + o.title + o.id).toLowerCase().includes(g) || (e.has(o.source) || e.set(o.source, []), e.get(o.source).push(o));
      return Array.from(e);
    }), He = ce(() => {
      const g = /* @__PURE__ */ new Map();
      for (const e of Ql)
        (e.group + e.title + e.name).toLowerCase().includes(We.value.trim().toLowerCase()) && (g.has(e.group) || g.set(e.group, []), g.get(e.group).push(e));
      return Array.from(g);
    }), it = [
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
    function ke(g) {
      const e = s.value?.id;
      !e || A.value || (K.value = { ...K.value, [e]: { ...ne.value, ...g } }, Ce.value = !0);
    }
    function Mt(g) {
      const e = { ...ne.value.transform, ...g };
      e.scale === void 0 && delete e.scale, e.offset === void 0 && delete e.offset, (!e.valueMap || !Object.keys(e.valueMap).length) && delete e.valueMap, ke({ transform: Object.keys(e).length ? e : void 0 });
    }
    function Ot(g) {
      return K.value[g.id]?.name || (kl(g.type) || ll[g.kind]) + " · " + (g.text || g.id.slice(-5));
    }
    function Ht() {
      const g = J.snapshot(), e = tn(g), o = ([we]) => e.has(we) || !jt.has(we) && !!(S.value?.items?.[we] || S.value?.svgControls?.[we]), L = Object.fromEntries(Object.entries(x.value).filter(o)), N = Object.fromEntries(Object.entries(K.value).filter(o));
      return {
        ...S.value,
        name: Qe.value.trim() || "未命名画面",
        svgcontent: lo(Yt, At, g),
        items: L,
        ...Object.keys(N).length || S.value?.svgControls ? { svgControls: N } : {}
      };
    }
    function Il() {
      try {
        at.value = Ht();
      } catch (g) {
        he.value = wl(g);
      }
    }
    function vl() {
      J && (J.onChange = void 0, J.onSelection = void 0, J.onTool = void 0, J.onZoom = void 0, J.onAutoFit = void 0, J.onClone = void 0), J = void 0, j.value = !1;
    }
    function cl() {
      D.value = !D.value, J?.setGridSnap(D.value, M.value);
    }
    function pl(g) {
      M.value = g, J?.setGridSnap(D.value, g);
    }
    function Xt(g) {
      J?.setZoom(F.value + g);
    }
    function Ft(g, e) {
      const o = Math.max(100, Math.min(4096, Math.round(g || 1920))), L = Math.max(100, Math.min(4096, Math.round(e || 1080)));
      $.value = o, _.value = L, S.value && (S.value = { ...S.value, profile: { ...S.value.profile, width: o, height: L } }), J?.setSize(o, L), Ce.value = !0;
    }
    function ft(g) {
      g.bkcolor !== void 0 && (Q.value = g.bkcolor && g.bkcolor !== "transparent" ? g.bkcolor : "", Q.value && h.transparentBg !== !1 && G("update:transparentBg", !1)), g.bgImage !== void 0 && (w.value = g.bgImage), g.bgImageFit !== void 0 && (le.value = g.bgImageFit), S.value && (S.value = {
        ...S.value,
        profile: {
          ...S.value.profile,
          bkcolor: Q.value,
          bgImage: w.value || void 0,
          bgImageFit: w.value ? le.value : void 0
        }
      }), J?.setBackground(Q.value, w.value, le.value), Ce.value = !0;
    }
    function $e(g) {
      const e = g.target, o = e.files?.[0];
      if (e.value = "", !o) return;
      if (!o.type.startsWith("image/")) {
        he.value = "请选择图片格式的底图文件（PNG、JPG、SVG、WebP）。";
        return;
      }
      if (o.size > 3 * 1024 * 1024) {
        he.value = "底图文件大小不能超过 3MB。";
        return;
      }
      he.value = "";
      const L = new FileReader();
      L.onload = () => {
        typeof L.result == "string" && L.result.startsWith("data:image/") ? ft({ bgImage: L.result }) : he.value = "底图文件读取失败，请重试。";
      }, L.onerror = () => {
        he.value = "底图文件读取失败，请重试。";
      }, L.readAsDataURL(o);
    }
    function st() {
      ft({ bgImage: "" });
    }
    function Ct(g) {
      !j.value || A.value || s.value?.locked || J?.setGeometry(g);
    }
    function nt(g, e) {
      if (!j.value || A.value) {
        g.preventDefault();
        return;
      }
      Ll(e), g.dataTransfer?.setData("application/x-fuxa-tool", e), g.dataTransfer?.setData("text/plain", e), g.dataTransfer && (g.dataTransfer.effectAllowed = "copy");
    }
    function mt() {
      if (vl(), S.value = void 0, he.value = "", Le.value = "", _e.value = "", Ce.value = !1, s.value = null, !C.current.value || _n) return;
      const g = h.defaultCanvasSize?.width || 1920, e = h.defaultCanvasSize?.height || 1080, o = Fe.value ? C.current.value.hmi.views.find((N) => N.id === Fe.value) : en("主组态画面", g, e, "");
      if (!o || !Ul(o)) {
        he.value = "找不到可编辑的 SVG 画面。";
        return;
      }
      S.value = o, Qe.value = o.name, $.value = o.profile?.width || g, _.value = o.profile?.height || e;
      const L = o.profile?.bkcolor || "";
      Q.value = L && L !== "transparent" ? L : "", w.value = typeof o.profile?.bgImage == "string" ? o.profile.bgImage : "", le.value = o.profile?.bgImageFit === "cover" || o.profile?.bgImageFit === "stretch" ? o.profile.bgImageFit : "contain", x.value = { ...o.items ?? {} }, K.value = { ...o.svgControls ?? {} }, ae.value = [], Cl(() => {
        O.value && Bt();
      });
    }
    function Bt() {
      if (j.value || !S.value) return;
      const g = S.value;
      if (J = O.value, Le.value = "", !J) {
        Le.value = "SVG 画布初始化失败。";
        return;
      }
      try {
        Yt = g.svgcontent || en("").svgcontent;
        const e = Q.value, o = typeof g.profile?.bgImage == "string" ? g.profile.bgImage : "", L = g.profile?.bgImageFit === "cover" || g.profile?.bgImageFit === "stretch" ? g.profile.bgImageFit : "contain";
        J.onTool = (N) => {
          Pe.value = N;
        }, J.onZoom = (N) => {
          F.value = N;
        }, J.onAutoFit = (N) => {
          H.value = N;
        }, At = J.load(eo(Yt), g.profile?.width || 1920, g.profile?.height || 1080, e, o, L), jt = tn(At), ae.value = J.elements(), J.setGridSnap(D.value, M.value), J.onSelection = (N) => {
          s.value = N, Se.value = N?.text ?? "", N?.type && tl(N.type) && !x.value[N.id] && (x.value = {
            ...x.value,
            [N.id]: to(N.id, N.type, kl(N.type) || ll[N.kind])
          });
        }, J.onChange = () => {
          ae.value = J?.elements() ?? [], Ce.value = !0;
        }, J.onClone = (N) => {
          const we = { ...x.value }, ot = { ...K.value };
          for (const { fromId: dt, toId: Dt } of N)
            we[dt] && (we[Dt] = { ...JSON.parse(JSON.stringify(we[dt])), id: Dt }), ot[dt] && (ot[Dt] = JSON.parse(JSON.stringify(ot[dt])));
          x.value = we, K.value = ot, Ce.value = !0;
        }, Pe.value = "select", j.value = !0;
      } catch (e) {
        Le.value = wl(e);
      }
    }
    function Et(g) {
      const e = s.value && x.value[s.value.id], o = { ...et.value, ...g };
      if (!e || !tl(e.type)) return ke({ rules: o });
      Array.isArray(o.actions) && (o.actions = o.actions.map(
        (L) => L?.followControl ? { ...L, variableId: o.variableId, variableSrc: o.variableSrc } : L
      )), g.options && s.value?.kind === "pipe" && J?.setPipe(g.options), x.value = { ...x.value, [e.id]: { ...e, property: o } }, Ce.value = !0;
    }
    function fl(g) {
      const e = s.value && x.value[s.value.id];
      e && (x.value = { ...x.value, [e.id]: { ...e, name: g } }), ke({ name: g });
    }
    function Nt(g) {
      if (!tl(s.value?.type)) return ke({ tag: g ?? "" });
      ne.value.tag && ke({ tag: "" }), Et({ variableId: g || "", variableSrc: void 0 });
    }
    async function ml() {
      if (!S.value || !J || !j.value || A.value) return;
      if (!Qe.value.trim()) {
        he.value = "请输入画面名称。";
        return;
      }
      he.value = "", _e.value = "", A.value = !0;
      try {
        const e = Ht();
        await C.saveView(e), Ce.value = !1, Fe.value || G("select-view", e.id), G("saved"), _e.value = C.imported.value ? "已保存到导入预览。" : "画面已保存并同步到大屏。";
      } catch (e) {
        he.value = wl(e);
      } finally {
        A.value = !1;
      }
    }
    async function ut() {
      if (!S.value || !J || !j.value) return S.value ?? null;
      Qe.value.trim() || (Qe.value = S.value.name || "主组态画面");
      const g = Ht();
      return await C.saveView(g), S.value = g, Ce.value = !1, g;
    }
    p({ commitCurrentView: ut, isDirty: Ce });
    function Ue(g) {
      return g.target.value;
    }
    function bl(g, e) {
      !j.value || A.value || J?.reorderLayer(g, e === "up" ? "forward" : "backward");
    }
    function gl(g, e, o) {
      if (!j.value || A.value || o) {
        g.preventDefault();
        return;
      }
      se.value = e, pe.value = null, g.dataTransfer?.setData("application/x-fuxa-layer", e), g.dataTransfer && (g.dataTransfer.effectAllowed = "move");
    }
    function Jt(g, e) {
      const o = se.value || (g.dataTransfer?.types.includes("application/x-fuxa-layer") ? "__drag__" : null);
      if (!o || o === e) return;
      g.preventDefault(), g.dataTransfer && (g.dataTransfer.dropEffect = "move");
      const L = g.currentTarget;
      if (!L) return;
      const N = L.getBoundingClientRect(), we = g.clientY - N.top < N.height / 2 ? "above" : "below";
      pe.value = { id: e, pos: we };
    }
    function yl(g, e) {
      const o = se.value || g.dataTransfer?.getData("application/x-fuxa-layer") || "", L = pe.value?.id === e ? pe.value.pos : "above";
      se.value = null, pe.value = null, !(!o || o === e || !j.value || A.value) && (g.preventDefault(), J?.moveLayer(o, e, L));
    }
    function hl() {
      se.value = null, pe.value = null;
    }
    return _t(Ce, (g) => {
      g && (_e.value = ""), G("dirty-change", g);
    }), _t([Fe, () => !!C.current.value], mt, { immediate: !0 }), _t(
      [j, K, x, ae],
      () => {
        j.value && J?.syncPreviews(K.value, x.value);
      },
      { flush: "post" }
    ), dn(() => {
      vl();
    }), (g, e) => (r(), u("section", Li, [
      n("header", Ui, [
        n("div", Gi, [
          n("div", Ri, [
            e[87] || (e[87] = n("label", {
              class: "context-label",
              for: "view-name"
            }, "SVG 画面", -1)),
            S.value ? (r(), Ye(b(je), {
              key: 0,
              id: "view-name",
              value: Qe.value,
              "onUpdate:value": [
                e[0] || (e[0] = (o) => Qe.value = o),
                e[1] || (e[1] = (o) => Ce.value = !0)
              ],
              size: "small",
              class: "view-name-input",
              disabled: A.value,
              placeholder: "输入画面名称",
              onPressEnter: ml
            }, null, 8, ["value", "disabled"])) : (r(), u("h1", ji, "编辑画面"))
          ]),
          z(b(Yl), {
            color: b(C).imported.value ? "orange" : "blue",
            class: "status-pill"
          }, {
            default: ye(() => [
              q(W(b(C).imported.value ? "导入预览" : "本地组态"), 1)
            ]),
            _: 1
          }, 8, ["color"]),
          Ce.value ? (r(), Ye(b(Yl), {
            key: 0,
            color: "warning",
            class: "status-pill"
          }, {
            default: ye(() => [...e[88] || (e[88] = [
              q("未保存", -1)
            ])]),
            _: 1
          })) : U("", !0)
        ]),
        n("div", Wi, [
          z(b(Re), {
            size: "small",
            disabled: !j.value || A.value,
            onClick: e[2] || (e[2] = (o) => G("open-sources"))
          }, {
            default: ye(() => [...e[89] || (e[89] = [
              q("数据源", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          z(b(Re), {
            size: "small",
            disabled: !j.value || A.value,
            onClick: Il
          }, {
            icon: ye(() => [
              z(b(so), { "aria-hidden": "true" })
            ]),
            default: ye(() => [
              e[90] || (e[90] = q(" 预览 ", -1))
            ]),
            _: 1
          }, 8, ["disabled"]),
          z(b(Re), {
            size: "small",
            type: "primary",
            disabled: !j.value,
            loading: A.value,
            onClick: ml
          }, {
            icon: ye(() => [
              z(b(ro), { "aria-hidden": "true" })
            ]),
            default: ye(() => [
              e[91] || (e[91] = q(" 保存画面 ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ]),
      he.value || Le.value || _e.value ? (r(), u("div", Hi, [
        z(b(zl), {
          message: he.value || Le.value || _e.value,
          type: he.value || Le.value ? "error" : "success",
          "show-icon": ""
        }, null, 8, ["message", "type"])
      ])) : U("", !0),
      z(b(Dn), {
        open: !!at.value,
        "wrap-class-name": "preview-dialog aw-scada-scope",
        title: "画面预览",
        width: "min(92vw, 1440px)",
        footer: null,
        "z-index": 1350,
        centered: "",
        "destroy-on-close": "",
        onCancel: e[4] || (e[4] = (o) => at.value = void 0)
      }, {
        default: ye(() => [
          at.value ? (r(), u("div", {
            key: 0,
            class: yt(["preview-stage-wrap", [P.value.textureClass, P.value.skinClass]]),
            style: il({
              background: P.value.usePanelBg ? P.value.background : Q.value || "#0b1929",
              backgroundImage: P.value.backgroundImage,
              backgroundSize: P.value.backgroundImage ? "100% 100%" : void 0,
              borderRadius: P.value.borderRadius,
              border: P.value.border,
              ...P.value.cssVars
            })
          }, [
            z(Jn, {
              view: at.value,
              project: b(C).current.value,
              "transparent-bg": y.value,
              onNavigate: e[3] || (e[3] = (o) => at.value = Xe.value.find((L) => L.id === o))
            }, null, 8, ["view", "project", "transparent-bg"])
          ], 6)) : U("", !0)
        ]),
        _: 1
      }, 8, ["open"]),
      S.value ? (r(), u("div", Bi, [
        n("aside", qi, [
          n("div", Ki, [
            n("button", {
              type: "button",
              role: "tab",
              class: yt(["sidebar-tab", { active: Oe.value === "library" }]),
              "aria-selected": Oe.value === "library",
              onClick: e[5] || (e[5] = (o) => Oe.value = "library")
            }, " 控件库 ", 10, Yi),
            n("button", {
              type: "button",
              role: "tab",
              class: yt(["sidebar-tab", { active: Oe.value === "layers" }]),
              "aria-selected": Oe.value === "layers",
              onClick: e[6] || (e[6] = (o) => Oe.value = "layers")
            }, [
              e[92] || (e[92] = q(" 图层 ", -1)),
              n("span", Ji, W(ae.value.length), 1)
            ], 10, Xi)
          ]),
          Je(n("div", Zi, [
            n("div", Qi, [
              n("div", _i, [
                e[93] || (e[93] = n("h2", null, "控件库", -1)),
                n("small", null, "SVG · " + W(b(Ql).length + b(Zl).length), 1)
              ]),
              n("div", es, [
                z(b(je), {
                  value: We.value,
                  "onUpdate:value": e[7] || (e[7] = (o) => We.value = o),
                  size: "small",
                  "aria-label": "搜索控件",
                  placeholder: "搜索名称或类型"
                }, {
                  prefix: ye(() => [
                    z(b(uo), { class: "search-icon" })
                  ]),
                  _: 1
                }, 8, ["value"])
              ])
            ]),
            n("div", {
              ref_key: "libraryGroupsRef",
              ref: dl,
              class: "library-groups"
            }, [
              !We.value || it.some((o) => o.label.includes(We.value)) ? (r(), u("details", {
                key: 0,
                open: !!We.value || St.value === "tools",
                class: "shape-group"
              }, [
                n("summary", {
                  onClick: e[8] || (e[8] = (o) => Wt("tools", o))
                }, "常用工具"),
                n("div", ls, [
                  (r(!0), u(B, null, ve(it.filter((o) => o.label.includes(We.value)), (o) => (r(), u("button", {
                    key: o.id,
                    class: "tool-button",
                    type: "button",
                    disabled: !j.value || A.value,
                    draggable: j.value && !A.value,
                    "aria-pressed": Pe.value === o.id,
                    onDragstart: (L) => nt(L, o.id),
                    onClick: (L) => b(J)?.tool(o.id)
                  }, [
                    z(zi, {
                      tool: o.id
                    }, null, 8, ["tool"]),
                    n("span", null, W(o.label), 1)
                  ], 40, ns))), 128))
                ])
              ], 8, ts)) : U("", !0),
              (r(!0), u(B, null, ve(De.value, ([o, L]) => (r(), u("details", {
                key: o,
                class: "open-symbol-group",
                open: !!We.value || St.value === "open:" + o
              }, [
                n("summary", {
                  onClick: (N) => Wt("open:" + o, N)
                }, [
                  q(W(o) + " ", 1),
                  n("small", null, W(L.length), 1)
                ], 8, as),
                n("div", is, [
                  (r(!0), u(B, null, ve(L, (N) => (r(), u("button", {
                    key: N.id,
                    class: "tool-button",
                    type: "button",
                    disabled: !j.value || A.value,
                    draggable: j.value && !A.value,
                    "aria-label": "插入" + N.title,
                    title: N.title + " · " + N.id,
                    "aria-pressed": Pe.value === "open:" + N.id,
                    onPointerenter: (we) => b(Ll)("open:" + N.id),
                    onDragstart: (we) => nt(we, `open:${N.id}`),
                    onClick: (we) => b(J)?.tool(`open:${N.id}`)
                  }, [
                    n("img", {
                      src: b(_l)(N.ico),
                      alt: "",
                      loading: "lazy",
                      draggable: "false"
                    }, null, 8, rs),
                    n("span", null, W(N.title), 1)
                  ], 40, ss))), 128))
                ])
              ], 8, os))), 128)),
              (r(!0), u(B, null, ve(He.value, ([o, L]) => (r(), u("details", {
                key: o,
                class: "shape-group",
                open: !!We.value || St.value === "shape:" + o
              }, [
                n("summary", {
                  onClick: (N) => Wt("shape:" + o, N)
                }, [
                  q(W(o) + " ", 1),
                  n("small", null, W(L.length), 1)
                ], 8, ds),
                n("div", vs, [
                  (r(!0), u(B, null, ve(L, (N) => (r(), u("button", {
                    key: N.name,
                    class: "tool-button",
                    type: "button",
                    disabled: !j.value || A.value,
                    draggable: j.value && !A.value,
                    "aria-label": "插入" + N.title,
                    title: N.title + " · " + N.name,
                    "aria-pressed": Pe.value === "library:" + N.name,
                    onDragstart: (we) => nt(we, `library:${N.name}`),
                    onClick: (we) => b(J)?.tool(`library:${N.name}`)
                  }, [
                    n("img", {
                      src: b(_l)("/legacy/shapes/" + N.ico),
                      alt: "",
                      loading: "lazy",
                      draggable: "false"
                    }, null, 8, ps),
                    n("span", null, W(N.title), 1)
                  ], 40, cs))), 128))
                ])
              ], 8, us))), 128)),
              We.value && !He.value.length && !De.value.length && !it.some((o) => o.label.includes(We.value)) ? (r(), u("p", fs, " 没有匹配的图形 ")) : U("", !0)
            ], 512)
          ], 512), [
            [el, Oe.value === "library"]
          ]),
          Je(n("div", ms, [
            n("div", bs, [
              n("h2", null, "图层 · " + W(ae.value.length), 1),
              ae.value.length ? (r(), u("small", gs, "拖动或点击箭头调层级")) : U("", !0)
            ]),
            te.value.length ? (r(), u("div", ys, [
              (r(!0), u(B, null, ve(te.value, (o, L) => (r(), u("div", {
                key: o.id,
                class: yt(["layer-row", {
                  "is-selected": s.value?.ids ? s.value.ids.includes(o.id) : s.value?.id === o.id,
                  "is-dragging": se.value === o.id,
                  "drop-above": pe.value?.id === o.id && pe.value.pos === "above",
                  "drop-below": pe.value?.id === o.id && pe.value.pos === "below"
                }]),
                draggable: j.value && !A.value && !o.locked,
                onDragstart: (N) => gl(N, o.id, o.locked),
                onDragover: (N) => Jt(N, o.id),
                onDrop: (N) => yl(N, o.id),
                onDragend: hl
              }, [
                n("button", {
                  type: "button",
                  class: "side-view layer-link",
                  "aria-pressed": s.value?.ids ? s.value.ids.includes(o.id) : s.value?.id === o.id,
                  onClick: (N) => {
                    b(J)?.tool("select"), b(J)?.select(o.id);
                  }
                }, [
                  z(b(vo), {
                    class: "layer-grip",
                    "aria-hidden": "true"
                  }),
                  n("span", null, W(Ot(o)), 1)
                ], 8, xs),
                n("div", ks, [
                  n("button", {
                    type: "button",
                    class: "layer-move-btn",
                    "aria-label": "上移一层",
                    title: "上移一层",
                    disabled: !j.value || A.value || L === 0 || o.locked,
                    onClick: kt((N) => bl(o.id, "up"), ["stop"])
                  }, [
                    z(b(co), { "aria-hidden": "true" })
                  ], 8, ws),
                  n("button", {
                    type: "button",
                    class: "layer-move-btn",
                    "aria-label": "下移一层",
                    title: "下移一层",
                    disabled: !j.value || A.value || L === te.value.length - 1 || o.locked,
                    onClick: kt((N) => bl(o.id, "down"), ["stop"])
                  }, [
                    z(b(po), { "aria-hidden": "true" })
                  ], 8, Ss)
                ])
              ], 42, hs))), 128))
            ])) : (r(), u("div", Ms, [
              e[95] || (e[95] = n("p", null, "当前画面暂无图层", -1)),
              z(b(Re), {
                size: "small",
                onClick: e[9] || (e[9] = (o) => Oe.value = "library")
              }, {
                default: ye(() => [...e[94] || (e[94] = [
                  q("前往控件库添加", -1)
                ])]),
                _: 1
              })
            ]))
          ], 512), [
            [el, Oe.value === "layers"]
          ])
        ]),
        n("div", Cs, [
          n("div", $s, [
            n("button", {
              class: "tool-button",
              type: "button",
              disabled: !j.value || A.value,
              "aria-pressed": Pe.value === "select",
              onClick: e[10] || (e[10] = (o) => b(J)?.tool("select"))
            }, [
              z(b(fo), { "aria-hidden": "true" }),
              e[96] || (e[96] = n("span", null, "选择", -1))
            ], 8, Is),
            n("button", {
              class: "tool-button",
              type: "button",
              title: "拖动画布",
              disabled: !j.value || A.value,
              "aria-pressed": Pe.value === "pan",
              onClick: e[11] || (e[11] = (o) => b(J)?.tool("pan"))
            }, [
              z(b(mo), { "aria-hidden": "true" }),
              e[97] || (e[97] = n("span", null, "拖拽", -1))
            ], 8, As),
            e[101] || (e[101] = n("span", { class: "tool-divider" }, null, -1)),
            n("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "撤销",
              title: "撤销",
              disabled: !j.value || A.value,
              onClick: e[12] || (e[12] = (o) => b(J)?.undo())
            }, [
              z(b(bo), { "aria-hidden": "true" })
            ], 8, Ns),
            n("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "重做",
              title: "重做",
              disabled: !j.value || A.value,
              onClick: e[13] || (e[13] = (o) => b(J)?.redo())
            }, [
              z(b(go), { "aria-hidden": "true" })
            ], 8, Ds),
            e[102] || (e[102] = n("span", { class: "tool-divider" }, null, -1)),
            n("button", {
              class: "tool-button",
              type: "button",
              disabled: !j.value || A.value,
              "aria-pressed": D.value,
              onClick: cl
            }, [
              z(b(yo), { "aria-hidden": "true" }),
              e[98] || (e[98] = n("span", null, "网格吸附", -1))
            ], 8, Ts),
            D.value ? (r(), u("select", {
              key: 0,
              class: "toolbar-select",
              "aria-label": "网格间距",
              value: M.value,
              disabled: !j.value || A.value,
              onChange: e[14] || (e[14] = (o) => pl(Number(o.target.value)))
            }, [...e[99] || (e[99] = [
              n("option", { value: 8 }, "8px", -1),
              n("option", { value: 10 }, "10px", -1),
              n("option", { value: 20 }, "20px", -1),
              n("option", { value: 40 }, "40px", -1)
            ])], 40, Ps)) : U("", !0),
            e[103] || (e[103] = n("span", { class: "tool-divider" }, null, -1)),
            n("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "缩小画布",
              title: "缩小画布",
              disabled: !j.value || A.value || F.value <= 0.1,
              onClick: e[15] || (e[15] = (o) => Xt(-0.25))
            }, [
              z(b(ho), { "aria-hidden": "true" })
            ], 8, Vs),
            n("button", {
              class: "tool-button zoom-readout",
              type: "button",
              "aria-label": "重置缩放",
              title: "重置缩放 100%",
              disabled: !j.value || A.value,
              onClick: e[16] || (e[16] = (o) => b(J)?.setZoom(1))
            }, W(Math.round(F.value * 100)) + "% ", 9, Os),
            n("button", {
              class: "tool-button icon-only",
              type: "button",
              "aria-label": "放大画布",
              title: "放大画布",
              disabled: !j.value || A.value || F.value >= 5,
              onClick: e[17] || (e[17] = (o) => Xt(0.25))
            }, [
              z(b(xo), { "aria-hidden": "true" })
            ], 8, Fs),
            n("button", {
              class: "tool-button",
              type: "button",
              "aria-label": "适应窗口",
              title: "适应窗口大小",
              disabled: !j.value || A.value,
              "aria-pressed": H.value,
              onClick: e[18] || (e[18] = (o) => b(J)?.fitToViewport())
            }, [
              z(b(ko), { "aria-hidden": "true" }),
              e[100] || (e[100] = n("span", null, "适应窗口", -1))
            ], 8, Es)
          ]),
          z(b(Tn), {
            spinning: A.value,
            "wrapper-class-name": "draw-spin"
          }, {
            default: ye(() => [
              (r(), Ye(hi, {
                key: S.value.id,
                ref_key: "canvasComp",
                ref: O,
                class: "drawing-frame",
                "canvas-surface": P.value
              }, null, 8, ["canvas-surface"]))
            ]),
            _: 1
          }, 8, ["spinning"]),
          n("footer", zs, [
            n("span", Ls, [
              n("i", {
                class: yt({ active: j.value })
              }, null, 2),
              q(" " + W(j.value ? "画布就绪" : "正在载入画布"), 1)
            ]),
            Pe.value === "route" ? (r(), u("span", Us, "单击添加折点，双击或回车完成，Esc 取消")) : Pe.value === "pan" ? (r(), u("span", Gs, "按住鼠标拖动画布平移，Esc 返回选择")) : Pe.value !== "select" ? (r(), u("span", Rs, "在画布上放置" + W(b(kl)(Pe.value) || b(ll)[Pe.value]), 1)) : U("", !0),
            n("div", js, [
              n("label", null, [
                e[104] || (e[104] = q(" 宽 ", -1)),
                n("input", {
                  type: "number",
                  min: "100",
                  max: "4096",
                  step: "10",
                  "aria-label": "画布宽度",
                  value: $.value,
                  disabled: !j.value || A.value,
                  onChange: e[19] || (e[19] = (o) => Ft(Number(o.target.value), _.value))
                }, null, 40, Ws)
              ]),
              e[106] || (e[106] = n("span", null, "×", -1)),
              n("label", null, [
                e[105] || (e[105] = q(" 高 ", -1)),
                n("input", {
                  type: "number",
                  min: "100",
                  max: "4096",
                  step: "10",
                  "aria-label": "画布高度",
                  value: _.value,
                  disabled: !j.value || A.value,
                  onChange: e[20] || (e[20] = (o) => Ft($.value, Number(o.target.value)))
                }, null, 40, Hs)
              ]),
              e[107] || (e[107] = n("span", null, "px", -1))
            ])
          ])
        ]),
        n("aside", Bs, [
          s.value?.editable && s.value.id ? (r(), u("div", qs, [
            (r(), u(B, null, ve(Rt, (o, L) => n("button", {
              id: "inspector-tab-" + L,
              key: o,
              type: "button",
              role: "tab",
              "aria-selected": rt.value === o,
              "aria-controls": "inspector-panel-" + L,
              tabindex: rt.value === o ? 0 : -1,
              onClick: (N) => rt.value = o,
              onKeydown: [
                ql(kt((N) => pt(N, L), ["prevent"]), ["left"]),
                ql(kt((N) => pt(N, L), ["prevent"]), ["right"])
              ]
            }, W(o), 41, Ks)), 64))
          ])) : (r(), u("div", Ys, [...e[108] || (e[108] = [
            n("h2", null, "属性配置", -1)
          ])])),
          n("div", {
            ref_key: "inspectorBody",
            ref: It,
            class: yt(["inspector-body", { "is-canvas-style": !s.value }])
          }, [
            s.value?.editable && s.value.id ? (r(), u(B, { key: 0 }, [
              Je(n("div", Xs, [
                n("div", Js, [
                  n("label", Zs, W(b(kl)(s.value.type) || b(ll)[s.value.kind]) + "名称", 1),
                  z(b(je), {
                    id: "control-name",
                    value: ne.value.name ?? x.value[s.value.id]?.name,
                    placeholder: b(ll)[s.value.kind],
                    "onUpdate:value": fl
                  }, null, 8, ["value", "placeholder"]),
                  ["text", "button"].includes(s.value.kind) ? (r(), u(B, { key: 0 }, [
                    n("label", Qs, W(s.value.kind === "button" ? "按钮文字" : "文本内容"), 1),
                    z(b(je), {
                      id: "element-text",
                      value: Se.value,
                      "onUpdate:value": e[21] || (e[21] = (o) => Se.value = o),
                      disabled: A.value,
                      onChange: e[22] || (e[22] = (o) => b(J)?.setText(Se.value))
                    }, null, 8, ["value", "disabled"])
                  ], 64)) : U("", !0),
                  n("section", _s, [
                    e[113] || (e[113] = n("h3", null, "外观", -1)),
                    n("div", er, [
                      s.value.strokeWidth !== void 0 ? (r(), u(B, { key: 0 }, [
                        n("label", tr, [
                          e[109] || (e[109] = q(" 描边颜色 ", -1)),
                          n("input", {
                            type: "color",
                            value: s.value.stroke || "#254465",
                            onChange: e[23] || (e[23] = (o) => b(J)?.style("stroke", Ue(o)))
                          }, null, 40, lr)
                        ]),
                        n("label", null, [
                          e[110] || (e[110] = q(" 描边宽度 ", -1)),
                          z(b(je), {
                            type: "number",
                            min: "0",
                            max: "500",
                            value: s.value.strokeWidth,
                            onChange: e[24] || (e[24] = (o) => b(J)?.style("stroke-width", Ue(o)))
                          }, null, 8, ["value"])
                        ])
                      ], 64)) : U("", !0),
                      n("label", null, [
                        e[111] || (e[111] = q(" 不透明度 ", -1)),
                        z(b(je), {
                          type: "number",
                          min: "0",
                          max: "1",
                          step: "0.1",
                          value: s.value.opacity,
                          onChange: e[25] || (e[25] = (o) => b(J)?.style("opacity", Ue(o)))
                        }, null, 8, ["value"])
                      ]),
                      ["text", "value", "button", "progress"].includes(s.value.kind) ? (r(), u("label", nr, [
                        e[112] || (e[112] = q(" 字号 ", -1)),
                        z(b(je), {
                          type: "number",
                          min: "1",
                          max: "500",
                          value: s.value.fontSize,
                          onChange: e[26] || (e[26] = (o) => b(J)?.style("font-size", Ue(o)))
                        }, null, 8, ["value"])
                      ])) : U("", !0)
                    ])
                  ])
                ]),
                s.value.kind === "pipe" ? (r(), u("div", or, [
                  e[116] || (e[116] = n("h3", null, "管道样式", -1)),
                  (r(), u(B, null, ve(tt, (o, L) => n("div", {
                    key: L,
                    class: "rule-range"
                  }, [
                    n("label", ar, [
                      q(W(o), 1),
                      n("input", {
                        type: "color",
                        value: wt.value[L],
                        onInput: (N) => Gt(L, Ue(N))
                      }, null, 40, ir)
                    ]),
                    n("label", null, [
                      e[114] || (e[114] = q("宽度", -1)),
                      n("input", {
                        class: "native-input",
                        type: "number",
                        min: "1",
                        max: "500",
                        value: wt.value[L + "Width"],
                        onChange: (N) => Gt(L + "Width", +Ue(N))
                      }, null, 40, sr)
                    ])
                  ])), 64)),
                  n("label", null, [
                    e[115] || (e[115] = q("流体间距", -1)),
                    n("input", {
                      class: "native-input",
                      type: "number",
                      min: "1",
                      max: "500",
                      value: wt.value.contentSpace,
                      onChange: e[27] || (e[27] = (o) => Gt("contentSpace", +Ue(o)))
                    }, null, 40, rr)
                  ])
                ])) : U("", !0),
                n("div", ur, [
                  e[121] || (e[121] = n("h3", null, "位置与尺寸", -1)),
                  n("div", dr, [
                    n("div", null, [
                      e[117] || (e[117] = n("label", { for: "geom-x" }, "X", -1)),
                      n("input", {
                        id: "geom-x",
                        class: "native-input",
                        type: "number",
                        step: "any",
                        value: s.value.x ?? "",
                        disabled: A.value || s.value.locked,
                        onChange: e[28] || (e[28] = (o) => Ct({ x: Number(Ue(o)) }))
                      }, null, 40, vr)
                    ]),
                    n("div", null, [
                      e[118] || (e[118] = n("label", { for: "geom-y" }, "Y", -1)),
                      n("input", {
                        id: "geom-y",
                        class: "native-input",
                        type: "number",
                        step: "any",
                        value: s.value.y ?? "",
                        disabled: A.value || s.value.locked,
                        onChange: e[29] || (e[29] = (o) => Ct({ y: Number(Ue(o)) }))
                      }, null, 40, cr)
                    ]),
                    n("div", null, [
                      e[119] || (e[119] = n("label", { for: "geom-w" }, "宽度", -1)),
                      n("input", {
                        id: "geom-w",
                        class: "native-input",
                        type: "number",
                        min: "4",
                        step: "any",
                        value: s.value.width ?? "",
                        disabled: A.value || s.value.locked,
                        onChange: e[30] || (e[30] = (o) => Ct({ width: Number(Ue(o)) }))
                      }, null, 40, pr)
                    ]),
                    n("div", null, [
                      e[120] || (e[120] = n("label", { for: "geom-h" }, "高度", -1)),
                      n("input", {
                        id: "geom-h",
                        class: "native-input",
                        type: "number",
                        min: "4",
                        step: "any",
                        value: s.value.height ?? "",
                        disabled: A.value || s.value.locked,
                        onChange: e[31] || (e[31] = (o) => Ct({ height: Number(Ue(o)) }))
                      }, null, 40, fr)
                    ])
                  ]),
                  e[122] || (e[122] = n("label", { for: "geom-angle" }, "旋转角度 (°)", -1)),
                  n("input", {
                    id: "geom-angle",
                    class: "native-input",
                    type: "number",
                    step: "any",
                    value: s.value.angle ?? 0,
                    disabled: A.value || s.value.locked,
                    onChange: e[32] || (e[32] = (o) => Ct({ angle: Number(Ue(o)) }))
                  }, null, 40, mr),
                  n("code", br, W(s.value.id), 1)
                ])
              ], 512), [
                [el, rt.value === "属性"]
              ]),
              Je(n("div", gr, [
                n("div", yr, [
                  e[151] || (e[151] = n("h3", null, "数据绑定", -1)),
                  Ie.value.length || Ne.value ? (r(), u(B, { key: 0 }, [
                    e[123] || (e[123] = n("label", { for: "tag-picker" }, "绑定点位", -1)),
                    z(b(Xl), {
                      id: "tag-picker",
                      value: Ne.value || void 0,
                      "show-search": "",
                      "allow-clear": "",
                      placeholder: Ie.value.length ? "固定值或选择点位" : "暂无点位，使用固定值",
                      disabled: A.value,
                      "onUpdate:value": e[33] || (e[33] = (o) => Nt(o != null ? String(o) : void 0))
                    }, {
                      default: ye(() => [
                        Ne.value && !Ie.value.some((o) => o.id === Ne.value) ? (r(), Ye(b(Vl), {
                          key: 0,
                          value: Ne.value
                        }, {
                          default: ye(() => [
                            q(W(Ne.value), 1)
                          ]),
                          _: 1
                        }, 8, ["value"])) : U("", !0),
                        (r(!0), u(B, null, ve(Ie.value, (o) => (r(), Ye(b(Vl), {
                          key: o.id,
                          value: o.id
                        }, {
                          default: ye(() => [
                            q(W(o.device) + " / " + W(o.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["value", "placeholder", "disabled"])
                  ], 64)) : U("", !0),
                  !Ne.value && s.value.kind !== "text" ? (r(), u(B, { key: 1 }, [
                    e[124] || (e[124] = n("label", { for: "fixed-value" }, "固定值", -1)),
                    z(b(je), {
                      id: "fixed-value",
                      value: ne.value.fixed ?? (ne.value.field ? "" : s.value.kind === "bar" ? "60" : s.value.kind === "progress" ? "50" : ["pump", "valve", "lamp", "semaphore"].includes(s.value.kind) ? "1" : ""),
                      placeholder: ct.value ? "留空保持原色" : "输入展示值",
                      "onUpdate:value": e[34] || (e[34] = (o) => ke({ fixed: o }))
                    }, null, 8, ["value", "placeholder"])
                  ], 64)) : U("", !0),
                  Ne.value ? U("", !0) : (r(), u(B, { key: 2 }, [
                    fe.value.length || ne.value.sourceId ? (r(), u(B, { key: 0 }, [
                      e[126] || (e[126] = n("label", { for: "data-source" }, "数据来源", -1)),
                      n("select", {
                        id: "data-source",
                        class: "native-select",
                        value: ne.value.sourceId ?? "",
                        disabled: A.value,
                        onChange: e[35] || (e[35] = (o) => ke({ sourceId: o.target.value || void 0 }))
                      }, [
                        e[125] || (e[125] = n("option", { value: "" }, "默认 / 宿主推送", -1)),
                        ne.value.sourceId && !fe.value.some((o) => o.id === ne.value.sourceId) ? (r(), u("option", {
                          key: 0,
                          value: ne.value.sourceId
                        }, W(ne.value.sourceId), 9, xr)) : U("", !0),
                        (r(!0), u(B, null, ve(fe.value, (o) => (r(), u("option", {
                          key: o.id,
                          value: o.id
                        }, W(o.name) + " (" + W(o.id) + ")", 9, kr))), 128))
                      ], 40, hr)
                    ], 64)) : U("", !0),
                    e[131] || (e[131] = n("label", { for: "field-name" }, "业务数据字段（可选）", -1)),
                    n("input", {
                      id: "field-name",
                      class: "native-input",
                      list: "tb-field-suggestions",
                      placeholder: "例如 temperature 或 data.devices[id=P01].temp",
                      value: ne.value.field ?? "",
                      disabled: A.value,
                      onInput: e[36] || (e[36] = (o) => ke({ field: o.target.value.trim() }))
                    }, null, 40, wr),
                    n("datalist", Sr, [
                      (r(!0), u(B, null, ve(fe.value.find((o) => o.id === ne.value.sourceId)?.sampleFields ?? [], (o) => (r(), u("option", {
                        key: o,
                        value: o
                      }, null, 8, Mr))), 128))
                    ]),
                    s.value.kind !== "text" || ne.value.field || ne.value.sourceId ? (r(), u("section", Cr, [
                      e[130] || (e[130] = n("h3", null, "数据转换（换算 / 值映射）", -1)),
                      n("div", $r, [
                        n("div", Ir, [
                          n("div", null, [
                            e[127] || (e[127] = n("label", { for: "tb-scale" }, "倍率", -1)),
                            n("input", {
                              id: "tb-scale",
                              class: "native-input",
                              type: "number",
                              step: "any",
                              placeholder: "1",
                              value: ne.value.transform?.scale ?? "",
                              disabled: A.value,
                              onChange: e[37] || (e[37] = (o) => Mt({ scale: o.target.value === "" ? void 0 : Number(o.target.value) }))
                            }, null, 40, Ar)
                          ]),
                          n("div", null, [
                            e[128] || (e[128] = n("label", { for: "tb-offset" }, "偏移", -1)),
                            n("input", {
                              id: "tb-offset",
                              class: "native-input",
                              type: "number",
                              step: "any",
                              placeholder: "0",
                              value: ne.value.transform?.offset ?? "",
                              disabled: A.value,
                              onChange: e[38] || (e[38] = (o) => Mt({ offset: o.target.value === "" ? void 0 : Number(o.target.value) }))
                            }, null, 40, Nr)
                          ])
                        ]),
                        e[129] || (e[129] = n("label", { for: "tb-valuemap" }, "值映射（每行 原值=目标值）", -1)),
                        n("textarea", {
                          id: "tb-valuemap",
                          class: "native-textarea",
                          rows: "2",
                          placeholder: `RUNNING=1
STOPPED=0`,
                          value: b(Qn)(ne.value.transform?.valueMap),
                          disabled: A.value,
                          onChange: e[39] || (e[39] = (o) => Mt({ valueMap: b(Zn)(o.target.value) }))
                        }, null, 40, Dr)
                      ])
                    ])) : U("", !0)
                  ], 64)),
                  ct.value && (Ne.value || ne.value.fixed || ne.value.field || ["pump", "valve", "lamp"].includes(s.value.kind)) ? (r(), u(B, { key: 3 }, [
                    e[132] || (e[132] = n("label", { for: "threshold" }, "亮起阈值（大于或等于）", -1)),
                    z(b(je), {
                      id: "threshold",
                      type: "number",
                      value: ne.value.threshold ?? 1,
                      "onUpdate:value": e[40] || (e[40] = (o) => ke({ threshold: Number(o) }))
                    }, null, 8, ["value"]),
                    e[133] || (e[133] = n("p", { class: "inspector-hint" }, "达到阈值时使用填充色，低于阈值时显示灰色。", -1))
                  ], 64)) : U("", !0),
                  s.value.kind === "bar" ? (r(), u(B, { key: 4 }, [
                    e[134] || (e[134] = n("label", { for: "bar-max" }, "最大值", -1)),
                    z(b(je), {
                      id: "bar-max",
                      type: "number",
                      min: "1",
                      value: ne.value.max ?? 100,
                      onChange: e[41] || (e[41] = (o) => ke({ max: Math.max(1, Number(Ue(o)) || 100) }))
                    }, null, 8, ["value"])
                  ], 64)) : U("", !0),
                  de.value ? (r(), u(B, { key: 5 }, [
                    de.value.hasTitleText ? (r(), u(B, { key: 0 }, [
                      e[135] || (e[135] = n("label", { for: "tb-title" }, "面板标题", -1)),
                      z(b(je), {
                        id: "tb-title",
                        value: ne.value.title ?? "",
                        placeholder: de.value.defaultTitle || "",
                        disabled: A.value,
                        "onUpdate:value": e[42] || (e[42] = (o) => ke({ title: o }))
                      }, null, 8, ["value", "placeholder", "disabled"])
                    ], 64)) : U("", !0),
                    !Ne.value && de.value.modes?.length ? (r(), u(B, { key: 1 }, [
                      e[137] || (e[137] = n("label", { for: "tb-mode" }, "当前模式", -1)),
                      n("select", {
                        id: "tb-mode",
                        class: "native-select",
                        value: ne.value.fixed ?? "",
                        disabled: A.value,
                        onChange: e[43] || (e[43] = (o) => ke({ fixed: o.target.value }))
                      }, [
                        e[136] || (e[136] = n("option", { value: "" }, "默认 (Filter)", -1)),
                        (r(!0), u(B, null, ve(de.value.modes, (o) => (r(), u("option", {
                          key: o.value,
                          value: o.value
                        }, W(o.label), 9, Pr))), 128))
                      ], 40, Tr)
                    ], 64)) : U("", !0),
                    !Ne.value && de.value.hasStateSwitch ? (r(), u(B, { key: 2 }, [
                      e[139] || (e[139] = n("label", { for: "tb-switch" }, "开关状态", -1)),
                      n("select", {
                        id: "tb-switch",
                        class: "native-select",
                        value: ne.value.fixed ?? "",
                        disabled: A.value,
                        onChange: e[44] || (e[44] = (o) => ke({ fixed: o.target.value }))
                      }, [
                        e[138] || (e[138] = n("option", { value: "" }, "默认状态", -1)),
                        n("option", Or, W(de.value.stateLabels?.[0] || "开启"), 1),
                        n("option", Fr, W(de.value.stateLabels?.[1] || "关闭"), 1)
                      ], 40, Vr)
                    ], 64)) : U("", !0),
                    de.value.hasPowerSwitch ? (r(), u(B, { key: 3 }, [
                      e[143] || (e[143] = n("label", { for: "tb-power-fixed" }, "开关状态", -1)),
                      n("select", {
                        id: "tb-power-fixed",
                        class: "native-select",
                        value: ne.value.powerFixed ?? "",
                        disabled: A.value,
                        onChange: e[45] || (e[45] = (o) => ke({ powerFixed: o.target.value }))
                      }, [...e[140] || (e[140] = [
                        n("option", { value: "" }, "默认状态", -1),
                        n("option", { value: "1" }, "运行 (开启)", -1),
                        n("option", { value: "0" }, "停止 (关闭)", -1)
                      ])], 40, Er),
                      fe.value.length || ne.value.powerSourceId ? (r(), u(B, { key: 0 }, [
                        e[142] || (e[142] = n("label", { for: "tb-power-source" }, "开关数据源", -1)),
                        n("select", {
                          id: "tb-power-source",
                          class: "native-select",
                          value: ne.value.powerSourceId ?? "",
                          disabled: A.value,
                          onChange: e[46] || (e[46] = (o) => ke({ powerSourceId: o.target.value || void 0 }))
                        }, [
                          e[141] || (e[141] = n("option", { value: "" }, "默认 / 宿主推送", -1)),
                          ne.value.powerSourceId && !fe.value.some((o) => o.id === ne.value.powerSourceId) ? (r(), u("option", {
                            key: 0,
                            value: ne.value.powerSourceId
                          }, W(ne.value.powerSourceId), 9, Lr)) : U("", !0),
                          (r(!0), u(B, null, ve(fe.value, (o) => (r(), u("option", {
                            key: o.id,
                            value: o.id
                          }, W(o.name) + " (" + W(o.id) + ")", 9, Ur))), 128))
                        ], 40, zr)
                      ], 64)) : U("", !0),
                      e[144] || (e[144] = n("label", { for: "tb-power-field" }, "开关业务字段（可选）", -1)),
                      n("input", {
                        id: "tb-power-field",
                        class: "native-input",
                        list: "tb-power-field-suggestions",
                        placeholder: "例如 hp_power，可与控制面板联动",
                        value: ne.value.powerField ?? "",
                        disabled: A.value,
                        onInput: e[47] || (e[47] = (o) => ke({ powerField: o.target.value.trim() }))
                      }, null, 40, Gr),
                      n("datalist", Rr, [
                        (r(!0), u(B, null, ve(fe.value.find((o) => o.id === ne.value.powerSourceId)?.sampleFields ?? [], (o) => (r(), u("option", {
                          key: o,
                          value: o
                        }, null, 8, jr))), 128))
                      ])
                    ], 64)) : U("", !0),
                    Vt.value ? (r(), u(B, { key: 4 }, [
                      e[146] || (e[146] = n("label", { for: "tb-alarm-fixed" }, "告警标志状态", -1)),
                      n("select", {
                        id: "tb-alarm-fixed",
                        class: "native-select",
                        value: ne.value.alarmFixed ?? "",
                        disabled: A.value,
                        onChange: e[48] || (e[48] = (o) => ke({ alarmFixed: o.target.value }))
                      }, [...e[145] || (e[145] = [
                        n("option", { value: "" }, "正常（无告警）", -1),
                        n("option", { value: "1" }, "严重告警（红标）", -1),
                        n("option", { value: "warning" }, "警告（黄标）", -1)
                      ])], 40, Wr)
                    ], 64)) : U("", !0),
                    de.value.hasLevel ? (r(), u("div", Hr, [
                      n("div", null, [
                        e[147] || (e[147] = n("label", { for: "tb-min" }, "量程下限", -1)),
                        z(b(je), {
                          id: "tb-min",
                          type: "number",
                          value: ne.value.min ?? de.value.defaultMin ?? 0,
                          disabled: A.value,
                          "onUpdate:value": e[49] || (e[49] = (o) => ke({ min: o === "" ? void 0 : Number(o) }))
                        }, null, 8, ["value", "disabled"])
                      ]),
                      n("div", null, [
                        e[148] || (e[148] = n("label", { for: "tb-max" }, "量程上限", -1)),
                        z(b(je), {
                          id: "tb-max",
                          type: "number",
                          value: ne.value.max ?? de.value.defaultMax ?? 100,
                          disabled: A.value,
                          "onUpdate:value": e[50] || (e[50] = (o) => ke({ max: o === "" ? void 0 : Number(o) }))
                        }, null, 8, ["value", "disabled"])
                      ])
                    ])) : U("", !0),
                    de.value.hasValueText ? (r(), u("div", Br, [
                      n("div", null, [
                        e[149] || (e[149] = n("label", { for: "tb-unit" }, "单位", -1)),
                        z(b(je), {
                          id: "tb-unit",
                          value: et.value?.unit ?? "",
                          placeholder: de.value.defaultUnit || "默认",
                          disabled: A.value,
                          "onUpdate:value": e[51] || (e[51] = (o) => be("unit", o))
                        }, null, 8, ["value", "placeholder", "disabled"])
                      ]),
                      n("div", null, [
                        e[150] || (e[150] = n("label", { for: "tb-digits" }, "小数位", -1)),
                        z(b(je), {
                          id: "tb-digits",
                          type: "number",
                          min: "0",
                          max: "20",
                          value: et.value?.fractionDigits ?? "",
                          disabled: A.value,
                          "onUpdate:value": e[52] || (e[52] = (o) => be("fractionDigits", o))
                        }, null, 8, ["value", "disabled"])
                      ])
                    ])) : U("", !0),
                    ul.value ? (r(), u("p", qr, W(ul.value), 1)) : U("", !0)
                  ], 64)) : U("", !0)
                ]),
                s.value.kind === "value" && (!lt.value?.type || [1, "1", "output", "unit"].includes(lt.value.type)) ? (r(), u("div", Kr, [
                  n("div", Yr, [
                    n("div", null, [
                      e[152] || (e[152] = n("label", { for: "unit" }, "单位", -1)),
                      z(b(je), {
                        id: "unit",
                        value: et.value?.unit ?? lt.value?.text,
                        disabled: A.value,
                        "onUpdate:value": e[53] || (e[53] = (o) => me("text", o))
                      }, null, 8, ["value", "disabled"])
                    ]),
                    n("div", null, [
                      e[153] || (e[153] = n("label", { for: "digits" }, "小数位", -1)),
                      z(b(je), {
                        id: "digits",
                        type: "number",
                        min: "0",
                        max: "20",
                        value: et.value?.fractionDigits ?? lt.value?.fractionDigits,
                        disabled: A.value,
                        "onUpdate:value": e[54] || (e[54] = (o) => me("fractionDigits", o))
                      }, null, 8, ["value", "disabled"])
                    ])
                  ]),
                  Ie.value.length ? (r(), u("section", {
                    key: s.value.id,
                    class: "format-options"
                  }, [
                    e[154] || (e[154] = n("h3", null, "动态单位与小数位", -1)),
                    n("div", Xr, [
                      (r(), u(B, null, ve(Me, (o) => (r(), u(B, {
                        key: o.key
                      }, [
                        n("label", {
                          for: o.key
                        }, W(o.label), 9, Jr),
                        z(b(Xl), {
                          id: o.key,
                          "show-search": "",
                          "allow-clear": "",
                          placeholder: "使用固定设置",
                          value: lt.value?.[o.key] || void 0,
                          disabled: A.value,
                          "onUpdate:value": (L) => me(o.key, L != null ? String(L) : void 0)
                        }, {
                          default: ye(() => [
                            (r(!0), u(B, null, ve(Ie.value, (L) => (r(), Ye(b(Vl), {
                              key: L.id,
                              value: L.id
                            }, {
                              default: ye(() => [
                                q(W(L.device) + " / " + W(L.name), 1)
                              ]),
                              _: 2
                            }, 1032, ["value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["id", "value", "disabled", "onUpdate:value"])
                      ], 64))), 64))
                    ])
                  ])) : U("", !0)
                ])) : U("", !0)
              ], 512), [
                [el, rt.value === "数据"]
              ]),
              Je(n("div", Zr, [
                n("div", Qr, [
                  (r(), Ye(Ea, {
                    key: s.value.id,
                    kind: s.value.kind,
                    type: s.value.type,
                    property: et.value || {},
                    tags: Ie.value,
                    "data-sources": fe.value,
                    views: xe.value,
                    onPatch: Et
                  }, null, 8, ["kind", "type", "property", "tags", "data-sources", "views"]))
                ]),
                n("div", _r, [
                  e[164] || (e[164] = n("h3", null, "快捷交互", -1)),
                  e[165] || (e[165] = n("label", { for: "click-action" }, "点击控件时", -1)),
                  n("select", {
                    id: "click-action",
                    class: "native-select",
                    value: ne.value.action || "none",
                    onChange: e[55] || (e[55] = (o) => ke({ action: o.target.value }))
                  }, [
                    e[155] || (e[155] = n("option", { value: "none" }, "无操作", -1)),
                    e[156] || (e[156] = n("option", { value: "message" }, "弹出提示", -1)),
                    xe.value.length ? (r(), u("option", tu, "切换画面")) : U("", !0),
                    e[157] || (e[157] = n("option", { value: "toggle" }, "切换控件显隐", -1))
                  ], 40, eu),
                  ne.value.action === "message" ? (r(), u(B, { key: 0 }, [
                    e[158] || (e[158] = n("label", { for: "click-message" }, "提示内容", -1)),
                    z(b(Pn), {
                      id: "click-message",
                      value: ne.value.message,
                      rows: 2,
                      placeholder: "用 {value} 显示当前值",
                      "onUpdate:value": e[56] || (e[56] = (o) => ke({ message: o }))
                    }, null, 8, ["value"])
                  ], 64)) : U("", !0),
                  ne.value.action === "navigate" && xe.value.length ? (r(), u(B, { key: 1 }, [
                    e[160] || (e[160] = n("label", { for: "click-view" }, "目标画面", -1)),
                    n("select", {
                      id: "click-view",
                      class: "native-select",
                      value: ne.value.destination ?? "",
                      onChange: e[57] || (e[57] = (o) => ke({ destination: o.target.value }))
                    }, [
                      e[159] || (e[159] = n("option", { value: "" }, "请选择画面", -1)),
                      (r(!0), u(B, null, ve(xe.value, (o) => (r(), u("option", {
                        key: o.id,
                        value: o.id
                      }, W(o.name), 9, nu))), 128))
                    ], 40, lu),
                    e[161] || (e[161] = n("p", { class: "inspector-hint" }, "在预览或运行时点击该控件，即可切换到目标画面。", -1))
                  ], 64)) : U("", !0),
                  ne.value.action === "toggle" ? (r(), u(B, { key: 2 }, [
                    e[163] || (e[163] = n("label", { for: "click-target" }, "目标控件", -1)),
                    n("select", {
                      id: "click-target",
                      class: "native-select",
                      value: ne.value.target ?? "",
                      onChange: e[58] || (e[58] = (o) => ke({ target: o.target.value }))
                    }, [
                      e[162] || (e[162] = n("option", { value: "" }, "请选择控件", -1)),
                      (r(!0), u(B, null, ve(ae.value.filter((o) => o.id !== s.value?.id), (o) => (r(), u("option", {
                        key: o.id,
                        value: o.id
                      }, W(Ot(o)), 9, au))), 128))
                    ], 40, ou)
                  ], 64)) : U("", !0)
                ])
              ], 512), [
                [el, rt.value === "功能"]
              ])
            ], 64)) : (s.value?.count ?? 0) > 1 ? (r(), u("div", iu, [
              e[174] || (e[174] = n("h3", null, "多选操作", -1)),
              n("p", su, "已选中 " + W(s.value?.count) + " 个控件", 1),
              e[175] || (e[175] = n("label", null, "对齐", -1)),
              n("div", ru, [
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked,
                  onClick: e[59] || (e[59] = (o) => b(J)?.align("left"))
                }, {
                  default: ye(() => [...e[166] || (e[166] = [
                    q("左对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked,
                  onClick: e[60] || (e[60] = (o) => b(J)?.align("center-x"))
                }, {
                  default: ye(() => [...e[167] || (e[167] = [
                    q("水平居中", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked,
                  onClick: e[61] || (e[61] = (o) => b(J)?.align("right"))
                }, {
                  default: ye(() => [...e[168] || (e[168] = [
                    q("右对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked,
                  onClick: e[62] || (e[62] = (o) => b(J)?.align("top"))
                }, {
                  default: ye(() => [...e[169] || (e[169] = [
                    q("顶对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked,
                  onClick: e[63] || (e[63] = (o) => b(J)?.align("center-y"))
                }, {
                  default: ye(() => [...e[170] || (e[170] = [
                    q("垂直居中", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked,
                  onClick: e[64] || (e[64] = (o) => b(J)?.align("bottom"))
                }, {
                  default: ye(() => [...e[171] || (e[171] = [
                    q("底对齐", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ]),
              e[176] || (e[176] = n("label", null, "分布", -1)),
              n("div", uu, [
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked || (s.value?.count ?? 0) < 3,
                  onClick: e[65] || (e[65] = (o) => b(J)?.distribute("horizontal"))
                }, {
                  default: ye(() => [...e[172] || (e[172] = [
                    q(" 水平等距 ", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"]),
                z(b(Re), {
                  size: "small",
                  disabled: A.value || s.value?.locked || (s.value?.count ?? 0) < 3,
                  onClick: e[66] || (e[66] = (o) => b(J)?.distribute("vertical"))
                }, {
                  default: ye(() => [...e[173] || (e[173] = [
                    q(" 垂直等距 ", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ])) : s.value ? (r(), u("p", wu, "该旧控件暂不支持配置。")) : (r(), u(B, { key: 2 }, [
              n("section", du, [
                e[180] || (e[180] = n("h3", null, "画布尺寸与背景", -1)),
                n("div", vu, [
                  z(ze, {
                    "model-value": $.value,
                    label: "宽",
                    min: 100,
                    max: 4096,
                    step: 10,
                    "onUpdate:modelValue": e[67] || (e[67] = (o) => Ft(Number(o), _.value))
                  }, null, 8, ["model-value"]),
                  z(ze, {
                    "model-value": _.value,
                    label: "高",
                    min: 100,
                    max: 4096,
                    step: 10,
                    "onUpdate:modelValue": e[68] || (e[68] = (o) => Ft($.value, Number(o)))
                  }, null, 8, ["model-value"])
                ]),
                z(ze, {
                  "model-value": y.value,
                  label: "跟随组件背景色",
                  type: "toggle",
                  "onUpdate:modelValue": T
                }, null, 8, ["model-value"]),
                y.value ? U("", !0) : (r(), u(B, { key: 0 }, [
                  z(ze, {
                    "model-value": Q.value || i.hostTheme?.panel || "#0d2330",
                    label: "自定义画布色",
                    type: "color",
                    "onUpdate:modelValue": e[69] || (e[69] = (o) => ft({ bkcolor: String(o) }))
                  }, null, 8, ["model-value"]),
                  n("div", cu, [
                    (r(!0), u(B, null, ve(I.value, (o) => (r(), u("button", {
                      key: o,
                      type: "button",
                      class: yt(["bg-swatch", { active: (Q.value || "").toLowerCase() === o.toLowerCase() }]),
                      style: il({ backgroundColor: o }),
                      "aria-label": "背景色 " + o,
                      disabled: !j.value || A.value,
                      onClick: (L) => ft({ bkcolor: o })
                    }, null, 14, pu))), 128))
                  ])
                ], 64)),
                n("div", fu, [
                  e[179] || (e[179] = n("span", null, "画布底图", -1)),
                  n("div", mu, [
                    z(b(Re), {
                      size: "small",
                      disabled: !j.value || A.value,
                      onClick: e[70] || (e[70] = (o) => Y.value?.click())
                    }, {
                      default: ye(() => [...e[177] || (e[177] = [
                        q("上传底图", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    w.value ? (r(), Ye(b(Re), {
                      key: 0,
                      size: "small",
                      danger: "",
                      disabled: !j.value || A.value,
                      onClick: st
                    }, {
                      default: ye(() => [...e[178] || (e[178] = [
                        q(" 清除 ", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])) : U("", !0)
                  ])
                ]),
                n("input", {
                  ref_key: "bgFileInput",
                  ref: Y,
                  type: "file",
                  hidden: "",
                  "aria-label": "选择底图文件",
                  accept: "image/png,image/jpeg,image/webp,image/svg+xml,image/gif",
                  onChange: $e
                }, null, 544),
                w.value ? (r(), u(B, { key: 1 }, [
                  n("div", bu, [
                    n("img", {
                      src: w.value,
                      alt: "画布底图预览"
                    }, null, 8, gu)
                  ]),
                  z(ze, {
                    "model-value": le.value,
                    label: "底图填充方式",
                    type: "select",
                    options: [
                      { id: "contain", name: "适应画布（保持比例）" },
                      { id: "cover", name: "铺满裁剪" },
                      { id: "stretch", name: "拉伸填充" }
                    ],
                    "onUpdate:modelValue": e[71] || (e[71] = (o) => ft({ bgImageFit: o }))
                  }, null, 8, ["model-value"])
                ], 64)) : U("", !0)
              ]),
              i.panelStyle ? (r(), u("section", yu, [
                e[181] || (e[181] = n("h3", null, "面板与边框", -1)),
                z(ze, {
                  modelValue: i.panelStyle.skin,
                  "onUpdate:modelValue": e[72] || (e[72] = (o) => i.panelStyle.skin = o),
                  label: "面板风格",
                  type: "select",
                  options: [
                    { id: "default", name: "简约通用" },
                    { id: "command", name: "全息指挥舱" },
                    { id: "precision", name: "精密生产控制台" },
                    { id: "botanical", name: "有机生态" },
                    { id: "orbital", name: "光学玻璃" }
                  ]
                }, null, 8, ["modelValue"]),
                z(ze, {
                  modelValue: i.panelStyle.background,
                  "onUpdate:modelValue": e[73] || (e[73] = (o) => i.panelStyle.background = o),
                  label: "面板背景",
                  type: "toggle"
                }, null, 8, ["modelValue"]),
                z(ze, {
                  modelValue: i.panelStyle.border,
                  "onUpdate:modelValue": e[74] || (e[74] = (o) => i.panelStyle.border = o),
                  label: "边框样式",
                  type: "select",
                  options: b(Io)
                }, null, 8, ["modelValue", "options"]),
                z(ze, {
                  modelValue: i.panelStyle.texture,
                  "onUpdate:modelValue": e[75] || (e[75] = (o) => i.panelStyle.texture = o),
                  label: "面板材质",
                  type: "select",
                  options: [
                    { id: "none", name: "纯净玻璃" },
                    { id: "grid", name: "精密网格" },
                    { id: "diagonal", name: "斜纹科技" },
                    { id: "image", name: "科技纹理图片" }
                  ]
                }, null, 8, ["modelValue"]),
                z(ze, {
                  modelValue: i.panelStyle.backgroundImage,
                  "onUpdate:modelValue": e[76] || (e[76] = (o) => i.panelStyle.backgroundImage = o),
                  label: "自定义面板背景 URL",
                  type: "text"
                }, null, 8, ["modelValue"]),
                z(ze, {
                  modelValue: i.panelStyle.bgOpacity,
                  "onUpdate:modelValue": e[77] || (e[77] = (o) => i.panelStyle.bgOpacity = o),
                  label: "背景强度",
                  type: "range",
                  min: 0,
                  max: 100,
                  unit: "%"
                }, null, 8, ["modelValue"]),
                n("div", hu, [
                  z(ze, {
                    modelValue: i.panelStyle.radius,
                    "onUpdate:modelValue": e[78] || (e[78] = (o) => i.panelStyle.radius = o),
                    label: "圆角",
                    min: 0,
                    max: 80
                  }, null, 8, ["modelValue"]),
                  z(ze, {
                    modelValue: i.panelStyle.padding,
                    "onUpdate:modelValue": e[79] || (e[79] = (o) => i.panelStyle.padding = o),
                    label: "内边距",
                    min: 0,
                    max: 100
                  }, null, 8, ["modelValue"])
                ]),
                z(ze, {
                  "model-value": i.panelStyle.accent || i.hostTheme?.accent || "#6ce5c0",
                  label: "强调颜色",
                  type: "color",
                  "onUpdate:modelValue": e[80] || (e[80] = (o) => i.panelStyle.accent = o)
                }, null, 8, ["model-value"]),
                z(ze, {
                  modelValue: i.panelStyle.shadow,
                  "onUpdate:modelValue": e[81] || (e[81] = (o) => i.panelStyle.shadow = o),
                  label: "面板阴影",
                  type: "range",
                  min: 0,
                  max: 80,
                  unit: "px"
                }, null, 8, ["modelValue"]),
                z(ze, {
                  modelValue: i.panelStyle.glow,
                  "onUpdate:modelValue": e[82] || (e[82] = (o) => i.panelStyle.glow = o),
                  label: "局部辉光",
                  type: "range",
                  min: 0,
                  max: 15,
                  unit: "px"
                }, null, 8, ["modelValue"])
              ])) : U("", !0),
              i.panelStyle ? (r(), u("details", xu, [
                e[182] || (e[182] = n("summary", null, "字体与细节", -1)),
                z(ze, {
                  modelValue: i.panelStyle.fontFamily,
                  "onUpdate:modelValue": e[83] || (e[83] = (o) => i.panelStyle.fontFamily = o),
                  label: "字体",
                  type: "select",
                  options: [
                    { id: "sans-serif", name: "系统无衬线" },
                    { id: "PingFang SC", name: "苹方" },
                    { id: "Microsoft YaHei", name: "微软雅黑" },
                    { id: "monospace", name: "等宽字体" },
                    { id: "serif", name: "衬线字体" }
                  ]
                }, null, 8, ["modelValue"]),
                n("div", ku, [
                  z(ze, {
                    modelValue: i.panelStyle.fontSize,
                    "onUpdate:modelValue": e[84] || (e[84] = (o) => i.panelStyle.fontSize = o),
                    label: "文字字号",
                    min: 8,
                    max: 160
                  }, null, 8, ["modelValue"]),
                  z(ze, {
                    modelValue: i.panelStyle.fontWeight,
                    "onUpdate:modelValue": e[85] || (e[85] = (o) => i.panelStyle.fontWeight = o),
                    label: "字重",
                    type: "select",
                    options: [300, 400, 500, 600, 700]
                  }, null, 8, ["modelValue"])
                ]),
                z(ze, {
                  "model-value": i.panelStyle.color || i.hostTheme?.text || "#d8eced",
                  label: "文字颜色",
                  type: "color",
                  "onUpdate:modelValue": e[86] || (e[86] = (o) => i.panelStyle.color = o)
                }, null, 8, ["model-value"])
              ])) : U("", !0),
              e[183] || (e[183] = n("p", { class: "inspector-hint scada-canvas-tip" }, " 画布背景默认同步大屏组件面板样式；点击「应用并返回」将同步更新组态画面与组件外观。 ", -1))
            ], 64)),
            Ae.value ? (r(), u("p", Su, "已保留 " + W(Ae.value) + " 个旧版控件的配置。", 1)) : U("", !0)
          ], 2)
        ])
      ])) : U("", !0)
    ]));
  }
}), Cu = /* @__PURE__ */ rl(Mu, [["__scopeId", "data-v-aa55aa4f"]]), $u = {
  class: "sources",
  "aria-label": "数据源管理"
}, Iu = { key: 0 }, Au = { class: "ds-layout" }, Nu = { class: "ds-list" }, Du = { key: 0 }, Tu = ["aria-pressed", "onClick"], Pu = {
  key: 0,
  class: "ds-form"
}, Vu = { class: "ds-row" }, Ou = { class: "ds-row" }, Fu = { key: 0 }, Eu = ["placeholder"], zu = { class: "ds-row" }, Lu = { key: 0 }, Uu = { key: 1 }, Gu = {
  key: 0,
  class: "inspector-hint"
}, Ru = { key: 1 }, ju = { key: 2 }, Wu = { class: "ds-actions" }, Hu = { class: "inspector-hint" }, Bu = { class: "ds-actions" }, qu = {
  key: 3,
  class: "ds-fields"
}, Ku = { class: "ds-chips" }, Yu = {
  key: 1,
  class: "empty"
}, Xu = ["onClick"], Ju = /* @__PURE__ */ sl({
  __name: "DataSourceView",
  emits: ["back-to-editor", "saved"],
  setup(i, { expose: p, emit: f }) {
    const h = f, G = vn(), C = {
      http: { name: "HTTP 轮询", icon: Mo, hint: "按间隔请求接口，读取 JSON 数据" },
      ws: { name: "WebSocket", icon: So, hint: "建立长连接，实时接收服务端消息" },
      host: { name: "宿主推送", icon: wo, hint: "通过 svg-data 事件或大屏数据通道接收数据" }
    }, O = X([]), F = X(-1), H = X(!1), D = X(null), M = X("");
    function $(S) {
      return {
        ...S,
        method: S.method ?? "GET",
        interval: S.interval ?? 3e3,
        timeout: S.timeout ?? 5e3,
        headersText: S.headers && Object.keys(S.headers).length ? JSON.stringify(S.headers, null, 2) : ""
      };
    }
    O.value = (G.current.value?.dataSources ?? []).map($), F.value = O.value.length ? 0 : -1;
    const _ = X(JSON.stringify(O.value)), Q = ce(() => JSON.stringify(O.value) !== _.value), w = ce(() => F.value >= 0 ? O.value[F.value] : void 0);
    function le(S = "http") {
      const s = O.value.length + 1;
      let x = `api_${s}`;
      const K = new Set(O.value.map((te) => te.id));
      let ae = s;
      for (; K.has(x); )
        ae += 1, x = `api_${ae}`;
      O.value.push({
        id: x,
        name: `${C[S].name} ${ae}`,
        kind: S,
        method: "GET",
        url: "",
        interval: 3e3,
        timeout: 5e3,
        rootPath: "",
        headersText: "",
        sampleFields: []
      }), F.value = O.value.length - 1, D.value = null, M.value = "";
    }
    function Y() {
      F.value < 0 || (O.value.splice(F.value, 1), F.value = O.value.length ? Math.min(F.value, O.value.length - 1) : -1, D.value = null, M.value = "");
    }
    function I(S) {
      const s = S.trim();
      if (!s) return { ok: !0, headers: void 0 };
      try {
        const x = JSON.parse(s);
        if (!x || typeof x != "object" || Array.isArray(x))
          return { ok: !1, error: '请求头须为 JSON 对象，例如 {"Authorization": "Bearer {{env.token}}"}' };
        const K = {};
        for (const [ae, te] of Object.entries(x))
          te != null && (K[ae] = String(te));
        return { ok: !0, headers: Object.keys(K).length ? K : void 0 };
      } catch {
        return { ok: !1, error: "请求头 JSON 格式无效" };
      }
    }
    async function y() {
      const S = w.value;
      if (!S || S.kind === "host" || H.value) return;
      M.value = "", D.value = null;
      const s = I(S.kind === "http" ? S.headersText : "");
      if (!s.ok) {
        M.value = s.error;
        return;
      }
      H.value = !0;
      try {
        const x = await no({
          ...S,
          headers: s.headers
        });
        if (w.value !== S) return;
        x.ok ? (S.sampleFields = x.fields, D.value = {
          ok: !0,
          message: `连接成功（${x.durationMs}ms），识别到 ${x.fields.length} 个字段路径。`,
          fields: x.fields
        }) : D.value = {
          ok: !1,
          message: `测试失败（${x.durationMs}ms）：${x.error}`,
          fields: []
        };
      } finally {
        H.value = !1;
      }
    }
    async function P(S = !1) {
      M.value = "";
      const s = /* @__PURE__ */ new Set(), x = [];
      for (const K of O.value) {
        const ae = K.id.trim(), te = K.name.trim() || ae;
        if (!ae)
          return M.value = "数据源 ID 不能为空", !1;
        if (s.has(ae))
          return M.value = `数据源 ID "${ae}" 重复，请修改为唯一标识`, !1;
        if (K.kind === "ws" && !K.url?.trim())
          return M.value = te + " 缺少 WebSocket 地址", !1;
        s.add(ae);
        const se = I(K.kind === "http" ? K.headersText : "");
        if (!se.ok)
          return M.value = `${te}：${se.error}`, !1;
        x.push({
          id: ae,
          name: te,
          kind: K.kind,
          method: K.kind === "http" ? K.method ?? "GET" : void 0,
          url: K.kind !== "host" ? (K.url ?? "").trim() : void 0,
          headers: K.kind === "http" ? se.headers : void 0,
          body: K.kind === "http" && K.method === "POST" ? K.body : void 0,
          interval: K.kind === "http" ? Math.max(0, Number(K.interval ?? 3e3)) : void 0,
          timeout: K.kind !== "host" ? Math.max(500, Number(K.timeout ?? 5e3)) : void 0,
          rootPath: K.rootPath?.trim() || void 0,
          sampleFields: K.sampleFields?.length ? K.sampleFields : void 0
        });
      }
      try {
        return await G.saveDataSources(x), O.value = x.map($), _.value = JSON.stringify(O.value), h("saved"), S || Vn.success("数据源配置已保存。"), !0;
      } catch (K) {
        return M.value = wl(K), !1;
      }
    }
    async function T() {
      return Q.value ? P(!0) : !0;
    }
    return p({ commitSources: T, isDirty: Q }), (S, s) => (r(), u("section", $u, [
      n("header", null, [
        s[14] || (s[14] = n("h1", null, "数据源管理", -1)),
        Q.value ? (r(), u("span", Iu, "未保存")) : U("", !0),
        n("button", {
          type: "button",
          class: "action-secondary",
          onClick: s[0] || (s[0] = (x) => h("back-to-editor"))
        }, "返回设计"),
        z(b(Re), {
          type: "primary",
          disabled: !Q.value || H.value,
          onClick: s[1] || (s[1] = (x) => P())
        }, {
          default: ye(() => [...s[13] || (s[13] = [
            q("保存数据源", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ]),
      M.value ? (r(), Ye(b(zl), {
        key: 0,
        message: M.value,
        type: "error",
        "show-icon": ""
      }, null, 8, ["message"])) : U("", !0),
      n("div", Au, [
        n("div", Nu, [
          n("h2", null, [
            s[15] || (s[15] = q("数据源列表 ", -1)),
            n("small", null, W(O.value.length), 1)
          ]),
          z(b(Re), {
            type: "primary",
            ghost: "",
            block: "",
            onClick: s[2] || (s[2] = (x) => le())
          }, {
            default: ye(() => [...s[16] || (s[16] = [
              q("+ 新增数据源", -1)
            ])]),
            _: 1
          }),
          O.value.length ? U("", !0) : (r(), u("p", Du, "尚未添加数据源")),
          (r(!0), u(B, null, ve(O.value, (x, K) => (r(), u("button", {
            key: K,
            type: "button",
            class: "ds-item",
            "aria-pressed": F.value === K,
            onClick: (ae) => {
              F.value = K, D.value = null, M.value = "";
            }
          }, [
            (r(), Ye(El(C[x.kind].icon))),
            n("strong", null, W(x.name || x.id), 1),
            n("small", null, W(x.kind === "http" ? x.method || "GET" : x.kind === "ws" ? "WebSocket" : "宿主推送") + " · " + W(x.id), 1)
          ], 8, Tu))), 128))
        ]),
        w.value ? (r(), u("div", Pu, [
          s[33] || (s[33] = n("h2", null, "基本信息", -1)),
          n("div", Vu, [
            n("label", null, [
              s[17] || (s[17] = q(" 数据源 ID（唯一标识） ", -1)),
              Je(n("input", {
                id: "ds-id",
                "onUpdate:modelValue": s[3] || (s[3] = (x) => w.value.id = x),
                class: "native-input",
                placeholder: "例如 pump_station_a"
              }, null, 512), [
                [Tt, w.value.id]
              ])
            ]),
            n("label", null, [
              s[18] || (s[18] = q(" 显示名称 ", -1)),
              Je(n("input", {
                id: "ds-name",
                "onUpdate:modelValue": s[4] || (s[4] = (x) => w.value.name = x),
                class: "native-input",
                placeholder: "例如 1号泵站接口"
              }, null, 512), [
                [Tt, w.value.name]
              ])
            ])
          ]),
          s[34] || (s[34] = n("h2", null, "接入配置", -1)),
          n("div", Ou, [
            n("label", null, [
              s[20] || (s[20] = q(" 接入类型 ", -1)),
              Je(n("select", {
                id: "ds-kind",
                "onUpdate:modelValue": s[5] || (s[5] = (x) => w.value.kind = x),
                class: "native-select"
              }, [...s[19] || (s[19] = [
                n("option", { value: "http" }, "HTTP 轮询接口", -1),
                n("option", { value: "ws" }, "WebSocket 实时推送", -1),
                n("option", { value: "host" }, "宿主页面推送 (svg-data)", -1)
              ])], 512), [
                [Kl, w.value.kind]
              ])
            ]),
            w.value.kind === "http" ? (r(), u("label", Fu, [
              s[22] || (s[22] = q(" 请求方式 ", -1)),
              Je(n("select", {
                id: "ds-method",
                "onUpdate:modelValue": s[6] || (s[6] = (x) => w.value.method = x),
                class: "native-select"
              }, [...s[21] || (s[21] = [
                n("option", { value: "GET" }, "GET", -1),
                n("option", { value: "POST" }, "POST", -1)
              ])], 512), [
                [Kl, w.value.method]
              ])
            ])) : U("", !0)
          ]),
          w.value.kind !== "host" ? (r(), u(B, { key: 0 }, [
            n("label", null, [
              q(W(w.value.kind === "ws" ? "WebSocket 地址" : "接口地址 (URL)") + " ", 1),
              Je(n("input", {
                id: "ds-url",
                "onUpdate:modelValue": s[7] || (s[7] = (x) => w.value.url = x),
                class: "native-input",
                placeholder: w.value.kind === "ws" ? "ws://127.0.0.1:8787/ws" : "例如 /api/pumps/status"
              }, null, 8, Eu), [
                [Tt, w.value.url]
              ])
            ]),
            n("div", zu, [
              w.value.kind === "ws" ? (r(), u("label", Lu, [
                s[23] || (s[23] = q(" 首条消息超时 (ms) ", -1)),
                Je(n("input", {
                  id: "ds-timeout",
                  "onUpdate:modelValue": s[8] || (s[8] = (x) => w.value.timeout = x),
                  class: "native-input",
                  type: "number",
                  min: "500",
                  step: "500"
                }, null, 512), [
                  [
                    Tt,
                    w.value.timeout,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : (r(), u("label", Uu, [
                s[24] || (s[24] = q(" 轮询间隔 (ms，0 表示只拉取一次) ", -1)),
                Je(n("input", {
                  id: "ds-interval",
                  "onUpdate:modelValue": s[9] || (s[9] = (x) => w.value.interval = x),
                  class: "native-input",
                  type: "number",
                  min: "0",
                  step: "500"
                }, null, 512), [
                  [
                    Tt,
                    w.value.interval,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])),
              n("label", null, [
                s[25] || (s[25] = q(" 数据根路径（可选） ", -1)),
                Je(n("input", {
                  id: "ds-root",
                  "onUpdate:modelValue": s[10] || (s[10] = (x) => w.value.rootPath = x),
                  class: "native-input",
                  placeholder: "例如 data.result"
                }, null, 512), [
                  [Tt, w.value.rootPath]
                ])
              ])
            ]),
            w.value.kind === "ws" ? (r(), u("p", Gu, " 连接后接收 JSON 文本，每条消息更新完整数据。断线后自动重连。 ")) : (r(), u("label", Ru, [
              s[26] || (s[26] = n("span", null, [
                q("请求头 JSON（可选，支持 "),
                n("code", null, "{{env.token}}"),
                q("）")
              ], -1)),
              Je(n("textarea", {
                id: "ds-headers",
                "onUpdate:modelValue": s[11] || (s[11] = (x) => w.value.headersText = x),
                class: "native-textarea",
                rows: "2",
                placeholder: '{"Authorization": "Bearer {{env.token}}"}'
              }, null, 512), [
                [Tt, w.value.headersText]
              ])
            ])),
            w.value.kind === "http" && w.value.method === "POST" ? (r(), u("label", ju, [
              s[27] || (s[27] = q(" 请求体 (POST Body) ", -1)),
              Je(n("textarea", {
                id: "ds-body",
                "onUpdate:modelValue": s[12] || (s[12] = (x) => w.value.body = x),
                class: "native-textarea",
                rows: "2",
                placeholder: '{"station": "A"}'
              }, null, 512), [
                [Tt, w.value.body]
              ])
            ])) : U("", !0),
            n("div", Wu, [
              z(b(Re), {
                loading: H.value,
                onClick: y
              }, {
                default: ye(() => [...s[28] || (s[28] = [
                  q("测试连接并识别字段", -1)
                ])]),
                _: 1
              }, 8, ["loading"]),
              z(b(Re), {
                danger: "",
                onClick: Y
              }, {
                default: ye(() => [...s[29] || (s[29] = [
                  q("删除此数据源", -1)
                ])]),
                _: 1
              })
            ])
          ], 64)) : (r(), u(B, { key: 1 }, [
            n("p", Hu, [
              s[30] || (s[30] = q(" 宿主页面可通过 ", -1)),
              n("code", null, "window.dispatchEvent(new CustomEvent('svg-data', { detail: { source: '" + W(w.value.id) + "', data: { ... } } }))", 1),
              s[31] || (s[31] = q(" 定向推送该数据源。 ", -1))
            ]),
            n("div", Bu, [
              z(b(Re), {
                danger: "",
                onClick: Y
              }, {
                default: ye(() => [...s[32] || (s[32] = [
                  q("删除此数据源", -1)
                ])]),
                _: 1
              })
            ])
          ], 64)),
          D.value ? (r(), Ye(b(zl), {
            key: 2,
            message: D.value.message,
            type: D.value.ok ? "success" : "error",
            "show-icon": ""
          }, null, 8, ["message", "type"])) : U("", !0),
          w.value.sampleFields?.length ? (r(), u("div", qu, [
            n("small", null, "已识别字段（" + W(w.value.sampleFields.length) + "）", 1),
            n("div", Ku, [
              (r(!0), u(B, null, ve(w.value.sampleFields, (x) => (r(), u("code", { key: x }, W(x), 1))), 128))
            ])
          ])) : U("", !0)
        ])) : (r(), u("div", Yu, [
          s[35] || (s[35] = n("h2", null, "选择接入方式", -1)),
          (r(), u(B, null, ve(C, (x, K) => n("button", {
            key: K,
            onClick: (ae) => le(K)
          }, [
            (r(), Ye(El(x.icon))),
            n("strong", null, W(x.name), 1),
            n("small", null, W(x.hint), 1)
          ], 8, Xu)), 64))
        ]))
      ])
    ]));
  }
}), Zu = /* @__PURE__ */ rl(Ju, [["__scopeId", "data-v-b5cfb217"]]), Qu = { class: "asce-backdrop" }, _u = { class: "asce-topbar" }, ed = { class: "asce-brand" }, td = ["disabled"], ld = { class: "asce-brand-icon" }, nd = { class: "asce-body" }, od = "", md = {
  __name: "ScadaEditorModal",
  props: {
    node: Object,
    theme: Object,
    screenBg: String
  },
  emits: ["apply", "save", "cancel"],
  setup(i, { emit: p }) {
    const f = i, h = p, G = Math.max(800, Math.round(f.node?.w || 1920)), C = Math.max(480, Math.round(f.node?.h || 1080)), O = Nn(JSON.parse(JSON.stringify(f.node?.style || {}))), F = X(f.node?.props?.scadaTransparentBg !== !1), H = ce(() => f.screenBg || f.theme?.bg || "#06141f"), D = f.node?.props?.scadaProject?.hmi?.views?.length ? f.node.props.scadaProject : oo(G, C, od), M = ao(D);
    io(M);
    const $ = ce(() => M.current.value.hmi.views.filter(Ul)), _ = (() => {
      const te = f.node?.props?.scadaViewId;
      if (te && $.value.some((pe) => pe.id === te)) return te;
      const se = M.current.value.hmi.layout?.start;
      return se && $.value.some((pe) => pe.id === se) ? se : $.value[0]?.id || "";
    })(), Q = X("editor"), w = X(_), le = X(!1), Y = X(null), I = X(null), y = X(null), P = {
      token: {
        colorPrimary: "#0f6cbd",
        borderRadius: 6
      }
    };
    function T() {
      return y.value || document.body;
    }
    function S() {
      return {
        scadaProject: M.getSnapshot(),
        scadaViewId: w.value,
        scadaTransparentBg: F.value,
        nodeStyle: JSON.parse(JSON.stringify(O))
      };
    }
    function s() {
      h("save", S());
    }
    async function x() {
      if (Q.value === "editor" && Y.value?.commitCurrentView) {
        const te = await Y.value.commitCurrentView();
        te?.id && (w.value = te.id);
      } else if (Q.value === "sources" && I.value?.commitSources && !await I.value.commitSources())
        return !1;
      return !0;
    }
    async function K(te) {
      if (te === Q.value || le.value) return;
      const se = Q.value;
      await x() && (se === "sources" && te === "editor" && s(), Q.value = te);
    }
    async function ae() {
      if (!le.value) {
        le.value = !0;
        try {
          if (!await x()) return;
          h("apply", S());
        } finally {
          le.value = !1;
        }
      }
    }
    return (te, se) => (r(), u("div", Qu, [
      n("section", {
        ref_key: "modalRoot",
        ref: y,
        class: "asce-editor aw-scada-scope",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "工业组态编辑器",
        onKeydown: se[4] || (se[4] = kt(() => {
        }, ["stop"]))
      }, [
        z(b(On), {
          locale: b(Fn),
          theme: P,
          "get-popup-container": T
        }, {
          default: ye(() => [
            n("header", _u, [
              n("div", ed, [
                n("button", {
                  type: "button",
                  class: "asce-back-btn",
                  "aria-label": "保存并返回大屏",
                  title: "保存并返回大屏",
                  disabled: le.value,
                  onClick: ae
                }, [
                  (r(), Ye(El(le.value ? b(Co) : b(Ao)), {
                    class: yt({ spin: le.value }),
                    size: 18
                  }, null, 8, ["class"]))
                ], 8, td),
                n("span", ld, [
                  z(b(No), {
                    size: 20,
                    "stroke-width": 1.6
                  })
                ]),
                n("div", null, [
                  se[6] || (se[6] = n("strong", null, [
                    q("SCADA Studio "),
                    n("i", null, "SVG")
                  ], -1)),
                  n("small", null, [
                    se[5] || (se[5] = q("组态工作区", -1)),
                    z(b($o), { size: 10 }),
                    q(W(Q.value === "sources" ? "数据源管理" : i.node?.name || "工业组态"), 1)
                  ])
                ])
              ])
            ]),
            n("div", nd, [
              Q.value === "editor" ? (r(), Ye(Cu, {
                key: 0,
                ref_key: "editorRef",
                ref: Y,
                "view-id": w.value,
                "default-canvas-size": { width: b(G), height: b(C) },
                "panel-style": O,
                "host-theme": i.theme,
                "screen-bg": H.value,
                "transparent-bg": F.value,
                "onUpdate:transparentBg": se[0] || (se[0] = (pe) => F.value = pe),
                onSelectView: se[1] || (se[1] = (pe) => w.value = pe),
                onOpenSources: se[2] || (se[2] = (pe) => K("sources")),
                onSaved: s
              }, null, 8, ["view-id", "default-canvas-size", "panel-style", "host-theme", "screen-bg", "transparent-bg"])) : Q.value === "sources" ? (r(), Ye(Zu, {
                key: 1,
                ref_key: "sourcesRef",
                ref: I,
                onBackToEditor: se[3] || (se[3] = (pe) => K("editor")),
                onSaved: s
              }, null, 512)) : U("", !0)
            ])
          ]),
          _: 1
        }, 8, ["locale"])
      ], 544)
    ]));
  }
};
export {
  md as default
};
