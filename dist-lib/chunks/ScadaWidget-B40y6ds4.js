import { ref as V, watch as b, computed as l, openBlock as r, createElementBlock as c, createVNode as p, unref as g, createElementVNode as o, toDisplayString as j, createCommentVNode as I } from "vue";
import { i as _, D as S } from "./scada-scope-I5VamiIE.js";
import { b as B } from "./ScreenPlayer-DRfxYDa_.js";
import { W as w } from "./workflow-Bb9RuY1G.js";
const N = { class: "aw-scada-widget" }, x = {
  key: 0,
  class: "aw-scada-display"
}, C = {
  key: 0,
  class: "aw-scada-empty-overlay"
}, O = {
  key: 1,
  class: "aw-scada-placeholder"
}, W = { class: "aw-scada-placeholder-icon" }, D = {
  __name: "ScadaWidget",
  props: {
    node: Object,
    rows: Array,
    theme: Object,
    playing: Boolean,
    interactive: Boolean
  },
  emits: ["action"],
  setup(d, { emit: y }) {
    const u = d, f = y, v = V("");
    b(
      () => u.node?.props?.scadaViewId,
      (e) => {
        v.value = e || "";
      },
      { immediate: !0 }
    );
    const m = l(() => u.node?.props?.scadaProject || null), s = l(() => (m.value?.hmi?.views || []).filter(_)), i = l(() => {
      if (!s.value.length) return null;
      const e = v.value || u.node?.props?.scadaViewId;
      if (e) {
        const a = s.value.find((n) => n.id === e || n.name === e);
        if (a) return a;
      }
      const t = m.value?.hmi?.layout?.start;
      if (t) {
        const a = s.value.find((n) => n.id === t || n.name === t);
        if (a) return a;
      }
      return s.value[0];
    }), h = l(() => {
      const e = i.value;
      if (!e) return !1;
      if (e.items && Object.keys(e.items).length > 0 || e.svgControls && Object.keys(e.svgControls).length > 0) return !0;
      const t = String(e.svgcontent || "");
      return /<(rect|circle|ellipse|line|polyline|polygon|path|text|image|use)\b/i.test(t);
    });
    function k(e) {
      s.value.some((t) => t.id === e) && (v.value = e, f("action", "scada", { name: "navigate", viewId: e }));
    }
    return (e, t) => (r(), c("div", N, [
      i.value ? (r(), c("div", x, [
        p(S, {
          view: i.value,
          project: m.value,
          fill: !0,
          interactive: !!(d.interactive && d.node?.props?.scadaInteractive !== !1),
          onNavigate: k,
          onAction: t[0] || (t[0] = (a) => f("action", "scada", a))
        }, null, 8, ["view", "project", "interactive"]),
        h.value ? I("", !0) : (r(), c("div", C, [
          p(g(w), {
            size: 26,
            "stroke-width": 1.6
          }),
          o("strong", null, j(i.value.name || "工业组态画面"), 1),
          t[1] || (t[1] = o("span", null, "点击顶部「组态编辑」开始绘制流程图元", -1))
        ]))
      ])) : (r(), c("div", O, [
        o("span", W, [
          p(g(w), {
            size: 28,
            "stroke-width": 1.6
          })
        ]),
        t[2] || (t[2] = o("strong", null, "工业组态画布", -1)),
        t[3] || (t[3] = o("small", null, "点击上方「组态编辑」或右侧属性栏进入组态编辑器", -1))
      ]))
    ]));
  }
}, q = /* @__PURE__ */ B(D, [["__scopeId", "data-v-deb54bc3"]]);
export {
  q as default
};
