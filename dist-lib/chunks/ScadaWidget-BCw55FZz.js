import { ref as V, watch as I, computed as r, openBlock as d, createElementBlock as u, createVNode as m, unref as g, createElementVNode as i, toDisplayString as _, createCommentVNode as B } from "vue";
import { i as S, D as N } from "./scada-scope-CsXY1siw.js";
import { b as O } from "./ScreenPlayer-8OJsaJO-.js";
import { W as w } from "./workflow-Bb9RuY1G.js";
const x = { class: "aw-scada-widget" }, C = {
  key: 0,
  class: "aw-scada-display"
}, D = {
  key: 0,
  class: "aw-scada-empty-overlay"
}, W = {
  key: 1,
  class: "aw-scada-placeholder"
}, A = { class: "aw-scada-placeholder-icon" }, E = {
  __name: "ScadaWidget",
  props: {
    node: Object,
    rows: Array,
    theme: Object,
    playing: Boolean,
    interactive: Boolean
  },
  emits: ["action"],
  setup(l, { emit: y }) {
    const s = l, h = y, v = V("");
    I(
      () => s.node?.props?.scadaViewId,
      (e) => {
        v.value = e || "";
      },
      { immediate: !0 }
    );
    const f = r(() => s.node?.props?.scadaProject || null), o = r(() => (f.value?.hmi?.views || []).filter(S)), c = r(() => {
      if (!o.value.length) return null;
      const e = v.value || s.node?.props?.scadaViewId;
      if (e) {
        const n = o.value.find((a) => a.id === e || a.name === e);
        if (n) return n;
      }
      const t = f.value?.hmi?.layout?.start;
      if (t) {
        const n = o.value.find((a) => a.id === t || a.name === t);
        if (n) return n;
      }
      return o.value[0];
    }), b = r(() => {
      const e = c.value;
      if (!e) return !1;
      if (e.profile?.bgImage || e.items && Object.keys(e.items).length > 0 || e.svgControls && Object.keys(e.svgControls).length > 0) return !0;
      const t = String(e.svgcontent || "");
      return /<(rect|circle|ellipse|line|polyline|polygon|path|text|image|use)\b/i.test(t);
    }), k = r(() => {
      const e = Array.isArray(s.rows) ? s.rows : [];
      if (!e.length) return;
      const t = {}, n = e[0];
      if (n && typeof n == "object")
        for (const [a, p] of Object.entries(n))
          (p == null || ["string", "number", "boolean"].includes(typeof p)) && (t[a] = p);
      for (const a of e)
        a && typeof a.name == "string" && a.name && "value" in a && (t[a.name] = a.value);
      return t;
    });
    function j(e) {
      o.value.some((t) => t.id === e) && (v.value = e, h("action", "navigate", { viewId: e }));
    }
    return (e, t) => (d(), u("div", x, [
      c.value ? (d(), u("div", C, [
        m(N, {
          view: c.value,
          project: f.value,
          fill: !0,
          "transparent-bg": !!l.node?.props?.scadaTransparentBg,
          interactive: !!(l.interactive && l.node?.props?.scadaInteractive !== !1),
          "host-data": k.value,
          onNavigate: j
        }, null, 8, ["view", "project", "transparent-bg", "interactive", "host-data"]),
        b.value ? B("", !0) : (d(), u("div", D, [
          m(g(w), {
            size: 26,
            "stroke-width": 1.6
          }),
          i("strong", null, _(c.value.name || "工业组态画面"), 1),
          t[0] || (t[0] = i("span", null, "点击顶部「组态编辑」开始绘制流程图元", -1))
        ]))
      ])) : (d(), u("div", W, [
        i("span", A, [
          m(g(w), {
            size: 28,
            "stroke-width": 1.6
          })
        ]),
        t[1] || (t[1] = i("strong", null, "工业组态画布", -1)),
        t[2] || (t[2] = i("small", null, "点击上方「组态编辑」或右侧属性栏进入组态编辑器", -1))
      ]))
    ]));
  }
}, F = /* @__PURE__ */ O(E, [["__scopeId", "data-v-d9004dd9"]]);
export {
  F as default
};
