import { ref as d, shallowRef as V, computed as A, onErrorCaptured as I, watch as L, markRaw as K, onBeforeUnmount as Q, openBlock as u, createElementBlock as m, Fragment as H, normalizeClass as G, createBlock as X, resolveDynamicComponent as Y, mergeProps as Z, createElementVNode as f, toDisplayString as M, createCommentVNode as N, renderList as _, normalizeStyle as ee } from "vue";
import { b as te } from "./compiler-BIoVwDM2.js";
import { Q as U, K as ae } from "./context-DoCWroS7.js";
import { p as ne, r as oe } from "./component-loader-DghWXccx.js";
const re = (o) => o.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
function se(o, S) {
  const a = o.activeFiles?.length ? o.activeFiles : o.files, x = te(a, o.activeEntry || o.entry, {
    target: "frontend",
    instrument: !0
  }), w = a.find((r) => r.path === "index.html")?.content || '<div id="app"></div>', g = a.filter((r) => r.path.endsWith(".css")).map((r) => r.content).join(`
`), i = w.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<\/?(?:script|iframe|object|embed|base|meta|link|form)\b[^>]*>/gi, ""), v = `const token=${JSON.stringify(S)};const send=(type,value)=>parent.postMessage({astraCode:true,token,type,value},'*');let playing=true,rows=[],size={width:0,height:0},theme={},parameters={},callbacks=[],dataCallbacks=[],module,dispose,started=false;let count=0,begin=performance.now();function __astraStep(){if(++count>60000||performance.now()-begin>45)throw Error('代码执行超过当前帧 CPU 预算');}function resetBudget(){count=0;begin=performance.now();}for(const event of ['click','pointerdown','pointerup','mousemove','mouseover','keydown','keyup','input','change','wheel','touchstart','touchend'])document.addEventListener(event,resetBudget,true);function syncPlayback(){document.documentElement.classList.toggle('astra-code-paused',!playing);for(const animation of document.getAnimations())playing?animation.play():animation.pause();for(const svg of document.querySelectorAll('svg'))if(playing)svg.unpauseAnimations?.();else svg.pauseAnimations?.();}addEventListener('pagehide',()=>{try{resetBudget();if(typeof dispose==='function')dispose();}catch{}});const ctx={get data(){return rows},get theme(){return theme},get parameters(){return parameters},get size(){return size},get playing(){return playing},emit(name,value){if(['click','hover'].includes(name))send('action',{name,value})},onFrame(fn){callbacks.push(fn);return()=>callbacks=callbacks.filter(f=>f!==fn)},onData(fn){dataCallbacks.push(fn);return()=>dataCallbacks=dataCallbacks.filter(f=>f!==fn)}};const THREE=undefined;function fail(e){send('error',{message:e.message,stack:String(e.stack||'').slice(0,2000)});playing=false;}addEventListener('error',e=>fail(e.error||Error(e.message)));addEventListener('unhandledrejection',e=>fail(e.reason||Error('异步代码错误')));addEventListener('message',e=>{if(e.source!==parent||e.data?.token!==token)return;const m=e.data;playing=m.playing;rows=m.rows||[];size=m.size||size;theme=m.theme||theme;parameters=m.parameters||{};try{resetBudget();if(!started){started=true;module=${x.source};const mount=module.mount||module.default;if(typeof mount!=='function')throw Error('入口须 export function mount(root,ctx)');dispose=mount(document.getElementById('astra-root'),ctx);send('ready',{files:${x.files},hash:${JSON.stringify(U(a))}});}for(const fn of dataCallbacks)fn(rows,ctx);syncPlayback();}catch(e){fail(e);}});let last=0,time=0;function frame(now){requestAnimationFrame(frame);if(!playing||!started){last=now;return;}const delta=last?Math.min(.08,(now-last)/1000):0;last=now;time+=delta;try{resetBudget();for(const fn of callbacks)fn(time,delta,ctx);}catch(e){fail(e);}}requestAnimationFrame(frame);new ResizeObserver(()=>{size={width:innerWidth,height:innerHeight}}).observe(document.documentElement);send('boot',{});`;
  return `<!doctype html><html><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-` + S + `'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'; font-src 'none'; media-src 'none'; frame-src 'none'; worker-src 'none'; form-action 'none'; base-uri 'none'"><style>html,body,#astra-root{width:100%;height:100%;margin:0;overflow:hidden}*{box-sizing:border-box}html.astra-code-paused,html.astra-code-paused *{animation-play-state:paused!important}body{color:#d8eced;font-family:system-ui,sans-serif}` + g.replace(/<\/style/gi, "<\\/style") + '</style></head><body><div id="astra-root">' + i + '</div><script nonce="' + S + '">' + re(v) + "<\/script></body></html>";
}
const ie = ["data-code-mode", "data-code-state", "data-code-hash", "data-code-activation", "data-code-error"], le = {
  key: 1,
  class: "aw-code-placeholder"
}, ce = {
  key: 2,
  class: "aw-code-placeholder"
}, ue = {
  key: 3,
  class: "aw-code-error",
  role: "alert"
}, de = ["data-code-token", "srcdoc"], me = {
  key: 0,
  class: "aw-code-placeholder"
}, ve = {
  key: 1,
  class: "aw-code-error",
  role: "alert"
}, ye = {
  __name: "FrontendCode",
  props: {
    node: Object,
    rows: Array,
    theme: Object,
    playing: Boolean,
    interactive: Boolean
  },
  emits: ["action"],
  setup(o, { emit: S }) {
    const a = o, x = S, w = ae(), g = d(), i = d([]), v = d(""), r = d("idle"), h = d(""), F = d(""), J = d(""), P = d(""), b = V(null), p = d("idle"), y = d(""), E = d("");
    let z, B, R = 0;
    const l = A(() => a.node.props.codeWorkspace), k = A(
      () => a.node.props.componentMode !== "code" && (a.node.props.componentMode === "component" || !!a.node.props.componentPath || !l.value?.activeFiles?.length)
    ), T = A(() => ne(a.node.props.componentProps)), q = A(
      () => !k.value && l.value?.enabled !== !1 && l.value?.activeFiles?.length ? U(l.value.activeFiles) + "|" + (l.value.activeEntry || l.value.entry) + "|" + (l.value.activation || "") : ""
    );
    I((e) => k.value ? (E.value = e instanceof Error ? e.message : String(e), !1) : !0);
    function $(e, t = {}) {
      a.interactive && x("action", e, t);
    }
    L(
      () => [
        k.value,
        a.node.props.componentPath,
        w.components,
        w.resolveComponent
      ],
      async ([e, t]) => {
        const n = ++R;
        if (E.value = "", !e) {
          b.value = null, p.value = "idle", y.value = "";
          return;
        }
        const c = String(t || "").trim();
        if (!c) {
          b.value = null, p.value = "idle", y.value = "";
          return;
        }
        p.value = "loading", y.value = "";
        const s = await oe(c, {
          components: w.components,
          resolveComponent: w.resolveComponent
        });
        n === R && (s.ok && s.component ? (b.value = K(s.component), p.value = "ready", y.value = "") : (b.value = null, p.value = "error", y.value = s.error || "组件加载失败"));
      },
      { immediate: !0 }
    );
    function O(e) {
      const t = g.value?.getBoundingClientRect();
      for (const n of g.value?.querySelectorAll("iframe") || []) {
        if (e && e !== n.contentWindow) continue;
        const c = i.value.find((s) => s.token === n.dataset.codeToken);
        n.contentWindow?.postMessage(
          {
            token: n.dataset.codeToken,
            rows: JSON.parse(JSON.stringify(a.rows || [])),
            theme: JSON.parse(JSON.stringify(a.theme || {})),
            parameters: JSON.parse(JSON.stringify(c?.parameters || {})),
            playing: a.playing && !document.hidden && !c?.failed,
            size: { width: t?.width || a.node.w, height: t?.height || a.node.h }
          },
          "*"
        );
      }
    }
    function j(e) {
      const t = [...g.value?.querySelectorAll("iframe") || []].find(
        (C) => C.contentWindow === e.source
      );
      if (!t || e.data?.token !== t.dataset.codeToken || !e.data.astraCode) return;
      const { type: n, value: c, token: s } = e.data;
      if (n === "boot" && O(e.source), n === "ready") {
        if (s !== P.value) return;
        v.value = s, i.value = i.value.filter((C) => C.token === s), r.value = "ready", h.value = "", clearTimeout(B);
      }
      if (n === "error") {
        const C = i.value.find((W) => W.token === s);
        if (C && (C.failed = !0), s !== P.value) return;
        r.value = "error", h.value = c.message + (c.stack ? `
` + c.stack : ""), s !== v.value && (i.value = i.value.filter((W) => W.token !== s)), clearTimeout(B);
      }
      n === "action" && s === v.value && a.interactive && x("action", c.name, c.value || {});
    }
    L(
      q,
      () => {
        if (clearTimeout(B), h.value = "", !q.value) {
          r.value = "idle", i.value = [], v.value = "", F.value = "", J.value = "", P.value = "";
          return;
        }
        r.value = "building", F.value = q.value.split("|")[0];
        const e = crypto.randomUUID();
        P.value = e, J.value = l.value?.activation || "";
        try {
          const t = se(l.value, e);
          i.value = [
            ...i.value.filter((n) => n.token === v.value),
            {
              token: e,
              source: t,
              activation: l.value?.activation,
              parameters: JSON.parse(
                JSON.stringify(l.value?.activeParameters || l.value?.parameters || {})
              )
            }
          ], B = setTimeout(() => {
            r.value = "error", h.value = "前端组件启动超时，请检查入口与资源预算", i.value = i.value.filter((n) => n.token === v.value);
          }, 8e3);
        } catch (t) {
          r.value = "error", h.value = t.message;
        }
      },
      { immediate: !0 }
    ), L(
      () => [a.rows, a.theme, a.playing, l.value?.activeParameters],
      () => O(),
      { deep: !0 }
    ), L(g, (e) => {
      z?.disconnect(), e && (z = new ResizeObserver(() => O()), z.observe(e));
    }), window.addEventListener("message", j);
    const D = () => O();
    return document.addEventListener("visibilitychange", D), Q(() => {
      clearTimeout(B), z?.disconnect(), window.removeEventListener("message", j), document.removeEventListener("visibilitychange", D);
    }), (e, t) => (u(), m("div", {
      ref_key: "host",
      ref: g,
      class: "aw-frontend-code",
      "data-code-mode": k.value ? "component" : "code",
      "data-code-state": k.value ? p.value : r.value,
      "data-code-hash": F.value,
      "data-code-activation": J.value,
      "data-code-error": k.value ? y.value || E.value : h.value
    }, [
      k.value ? (u(), m(H, { key: 0 }, [
        p.value === "ready" && b.value && !E.value ? (u(), m("div", {
          key: 0,
          class: G(["aw-host-component-wrap", { "is-editing": !o.interactive }])
        }, [
          (u(), X(Y(b.value), Z(T.value.value, {
            "astra-node": o.node,
            "astra-theme": o.theme,
            "astra-rows": o.rows,
            playing: o.playing,
            interactive: o.interactive,
            width: o.node.w,
            height: o.node.h,
            onAction: $
          }), null, 16, ["astra-node", "astra-theme", "astra-rows", "playing", "interactive", "width", "height"]))
        ], 2)) : p.value === "loading" ? (u(), m("div", le, [
          t[1] || (t[1] = f("span", null, "⋯", -1)),
          t[2] || (t[2] = f("strong", null, "正在加载项目组件", -1)),
          f("small", null, M(o.node.props.componentPath), 1)
        ])) : p.value === "idle" ? (u(), m("div", ce, [...t[3] || (t[3] = [
          f("span", null, "⟨/⟩", -1),
          f("strong", null, "填入项目组件地址，直接导入大屏", -1),
          f("small", null, "支持 Vue 组件路径（如 @/components/screen/Card.vue）", -1)
        ])])) : N("", !0),
        p.value === "error" || E.value || !T.value.ok ? (u(), m("div", ue, M(E.value || y.value || T.value.error), 1)) : N("", !0)
      ], 64)) : (u(), m(H, { key: 1 }, [
        (u(!0), m(H, null, _(i.value, (n) => (u(), m("iframe", {
          key: n.token,
          "data-code-token": n.token,
          srcdoc: n.source,
          sandbox: "allow-scripts",
          title: "自定义前端组件",
          referrerpolicy: "no-referrer",
          style: ee({
            pointerEvents: o.interactive && v.value === n.token ? "auto" : "none",
            visibility: v.value === n.token ? "visible" : "hidden"
          }),
          onLoad: t[0] || (t[0] = (c) => O(c.target.contentWindow))
        }, null, 44, de))), 128)),
        r.value === "idle" ? (u(), m("div", me, [...t[4] || (t[4] = [
          f("span", null, "⟨/⟩", -1),
          f("strong", null, "自由编写，让想法不受组件限制", -1),
          f("small", null, "打开代码工作区，或切换为「导入项目组件」模式", -1)
        ])])) : N("", !0),
        r.value === "error" ? (u(), m("div", ve, M(h.value.split(`
`)[0]), 1)) : N("", !0)
      ], 64))
    ], 8, ie));
  }
};
export {
  ye as default
};
