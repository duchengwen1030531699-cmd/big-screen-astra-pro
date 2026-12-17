import { reactive as Z, watch as X, onBeforeUnmount as ee, ref as J, onMounted as oe, openBlock as g, createElementBlock as v, useId as ye, computed as L, normalizeStyle as j, normalizeClass as P, createElementVNode as h, Fragment as B, renderList as D, unref as A, createCommentVNode as N, toDisplayString as C, defineAsyncComponent as Y, createBlock as G, createTextVNode as se, createVNode as ae, resolveDynamicComponent as xe, toRef as ue, withModifiers as $e, renderSlot as Me } from "vue";
import { a4 as fe, _ as ve, a0 as he, Z as Se, a2 as Ce, a5 as je, W as Ae, E as _, X as re, Y as le, K as Re, h as we, C as Ee, w as be, H as Oe, o as Te } from "./context-mhyp4Uo8.js";
function ne(e, i) {
  let o = e;
  for (const n of String(i || "").replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean)) {
    if (["__proto__", "constructor", "prototype"].includes(n)) return;
    o = o?.[n];
  }
  return o;
}
function ce(e, i = 500) {
  return (Array.isArray(e) ? e : Array.isArray(e?.data) ? e.data : Array.isArray(e?.rows) ? e.rows : e && typeof e == "object" ? [e] : []).slice(0, Math.min(2e3, i || 500)).map(
    (n, c) => typeof n == "number" ? { name: String(c + 1), value: n } : n && typeof n == "object" ? n : { name: String(c + 1), value: String(n) }
  );
}
function ke(e, i) {
  return String(e || "").replace(
    /\{\{\s*([a-z0-9_-]+)\s*\}\}/gi,
    (o, n) => encodeURIComponent(String(i[n] ?? ""))
  );
}
function on(e, i = 4e3) {
  return /^wss?:\/\//i.test(String(e || "")) ? typeof WebSocket > "u" ? Promise.reject(Error("当前运行环境不支持 WebSocket")) : new Promise((o, n) => {
    let c = !1, s;
    const t = setTimeout(() => {
      if (!c) {
        c = !0;
        try {
          s?.close();
        } catch {
        }
        n(Error("WebSocket 连接超时"));
      }
    }, i), r = (a, d) => {
      if (!c) {
        c = !0, clearTimeout(t);
        try {
          s?.close();
        } catch {
        }
        a(d);
      }
    };
    try {
      s = new WebSocket(e), s.onopen = () => r(o, { ok: !0, message: "WebSocket 握手成功" }), s.onerror = () => r(n, Error("WebSocket 连接失败，请检查地址与服务端状态")), s.onclose = (a) => {
        !c && a && a.code !== 1e3 && r(n, Error(`WebSocket 连接已关闭（${a.code}）`));
      };
    } catch (a) {
      r(n, a instanceof Error ? a : Error(String(a)));
    }
  }) : Promise.reject(Error("请输入有效的 ws:// 或 wss:// 地址"));
}
async function Be(e, i = {}, o, n, c = {}) {
  const s = e.data;
  let t;
  if (s.kind === "sql" || n) {
    const a = await fetch(
      fe(n ? `/api/public/${n}/query` : "/api/query"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          n ? { nodeId: e.id, variables: i } : { projectId: i.projectId, query: s.sql, params: JSON.parse(s.params || "[]") }
        ),
        signal: o
      }
    );
    if (!a.ok) {
      let d;
      try {
        d = (await a.json()).error;
      } catch {
      }
      throw Error(d || `接口返回 ${a.status}`);
    }
    t = await a.json();
  } else {
    const a = ke(s.url, i), d = typeof c.request == "function";
    if (d ? !/^(https?:\/\/|\/)/i.test(a) : !/^https?:\/\//i.test(a) && !a.startsWith("/api/"))
      throw Error("请输入 HTTP/HTTPS 接口地址");
    const k = JSON.parse(s.headers || "{}");
    if (d)
      t = await c.request({
        url: a,
        method: s.method || "GET",
        headers: k,
        body: s.method === "POST" ? i : void 0,
        signal: o,
        node: e,
        variables: i
      });
    else {
      const b = await fetch(a.startsWith("/api/") ? fe(a) : a, {
        method: s.method || "GET",
        headers: k,
        signal: o,
        ...s.method === "POST" ? { body: JSON.stringify(i) } : {}
      });
      if (!b.ok) {
        let w;
        try {
          w = (await b.json()).error;
        } catch {
        }
        throw Error(w || `接口返回 ${b.status}`);
      }
      t = await b.json();
    }
  }
  const r = typeof c.transformResponse == "function" ? c.transformResponse(t, e) : t;
  return ce(
    s.kind === "sql" || n ? r : s.path ? ne(r, s.path) : r,
    s.maxRows
  );
}
const me = (e) => JSON.stringify(
  Object.fromEntries(
    ["kind", "url", "path", "headers", "method", "poll", "sql", "params", "maxRows"].map((i) => [
      i,
      e.data[i]
    ])
  )
);
function Le(e, i, o = {}) {
  const n = Z({}), c = Z({}), s = Z({}), t = Z({}), r = Z({}), a = /* @__PURE__ */ new Map();
  let d, k, b = !1;
  function w(f) {
    let p = n[f.id] || f.data.rows || [];
    const m = s[f.id];
    return m && p.some(($) => Object.hasOwn($, m.key)) && (p = p.filter(($) => String($[m.key]) === String(m.value))), r[f.id]?.rows || p;
  }
  function l(f) {
    const p = a.get(f);
    p && (p.active = !1, p.controller?.abort(), p.socket?.close(), clearTimeout(p.timer), a.delete(f));
  }
  async function y(f) {
    const p = a.get(f.id);
    if (!p || !p.active || document.hidden || !i.value) return;
    c[f.id] = { state: "loading", message: "更新中" }, p.controller?.abort();
    const m = new AbortController();
    p.controller = m;
    const $ = () => p.active && a.get(f.id) === p && p.controller === m, M = setTimeout(() => m.abort(), 1e4);
    try {
      const R = {
        ...e.value.variables,
        projectId: e.value.id,
        ...s[f.id] ? { [s[f.id].key]: s[f.id].value } : {}
      }, I = await Be(f, R, m.signal, o.publicSlug, o);
      if (!$() || m.signal.aborted) return;
      n[f.id] = I, c[f.id] = { state: "ready", message: "已更新", time: Date.now() };
    } catch (R) {
      $() && (c[f.id] = {
        state: "error",
        message: R.name === "AbortError" ? "接口请求超时或已取消" : R.message
      });
    } finally {
      clearTimeout(M), $() && f.data.kind !== "websocket" && (clearTimeout(p.timer), p.timer = setTimeout(() => y(f), Math.max(5, Number(f.data.poll) || 30) * 1e3));
    }
  }
  function u(f) {
    const p = me(f);
    if (a.get(f.id)?.signature === p) return;
    l(f.id);
    const m = { active: !0, signature: p, timer: null, controller: null, socket: null, retry: 1e3 };
    if (a.set(f.id, m), f.data.kind === "static") {
      c[f.id] = { state: "static", message: "静态数据" }, delete n[f.id];
      return;
    }
    if (f.data.kind !== "websocket") {
      y(f);
      return;
    }
    function $() {
      if (!m.active || b || document.hidden || !i.value) return;
      const M = ke(f.data.url, e.value.variables);
      if (!/^wss?:\/\//i.test(M)) {
        c[f.id] = { state: "error", message: "请输入 ws:// 或 wss:// 地址" };
        return;
      }
      c[f.id] = { state: "loading", message: "连接中" };
      try {
        const R = new WebSocket(M);
        m.socket = R;
        const I = () => m.active && a.get(f.id) === m && m.socket === R;
        R.onopen = () => {
          I() && (m.retry = 1e3, c[f.id] = { state: "ready", message: "实时连接" });
        }, R.onmessage = (z) => {
          if (I())
            try {
              const K = JSON.parse(z.data);
              n[f.id] = ce(
                f.data.path ? ne(K, f.data.path) : K,
                f.data.maxRows
              ), c[f.id] = { state: "ready", message: "实时推送", time: Date.now() };
            } catch {
              c[f.id] = { state: "error", message: "推送内容不是有效的 JSON" };
            }
        }, R.onerror = () => {
          I() && (c[f.id] = { state: "error", message: "连接中断，正在重连" });
        }, R.onclose = () => {
          I() && (m.timer = setTimeout($, m.retry), m.retry = Math.min(3e4, m.retry * 2));
        };
      } catch (R) {
        c[f.id] = { state: "error", message: R.message };
      }
    }
    m.open = $, $();
  }
  function x() {
    for (const f of a.keys())
      if (!e.value.nodes.some((p) => p.id === f)) {
        l(f);
        for (const p of [n, c, s, t, r]) delete p[f];
      }
    e.value.nodes.forEach(u);
  }
  x(), d = X(
    () => e.value.nodes.map((f) => [f.id, me(f)]),
    () => {
      clearTimeout(k), k = setTimeout(x, 200);
    }
  );
  const T = X(
    () => e.value.variables,
    () => e.value.nodes.filter((f) => !["static", "websocket"].includes(f.data.kind)).forEach(y),
    { deep: !0 }
  );
  function O() {
    for (const f of e.value.nodes) {
      const p = a.get(f.id);
      p && (document.hidden || !i.value ? (p.socket?.close(), clearTimeout(p.timer)) : f.data.kind === "websocket" ? p.open?.() : f.data.kind !== "static" && y(f));
    }
  }
  const S = X(i, O);
  document.addEventListener("visibilitychange", O);
  function W(f = {}) {
    !f || typeof f != "object" || (e.value.variables = { ...e.value.variables || {}, ...f });
  }
  function H(f, p, m = {}) {
    const $ = f.events.filter((M) => M.on === p);
    if (!$.length) {
      o.emitAllActions && o.onAction?.({ node: f, on: p, row: m, event: null, value: void 0 });
      return;
    }
    for (const M of $) {
      const R = typeof M.value == "string" && M.value.startsWith("$") ? ne(m, M.value.slice(1)) : M.value;
      if (M.action === "emit") {
        o.onAction?.({ node: f, on: p, row: m, event: M, value: R });
        continue;
      }
      if (M.action === "link") {
        try {
          const z = new URL(String(R || M.url || ""), location.origin);
          ["http:", "https:"].includes(z.protocol) && window.open(z.href, "_blank", "noopener,noreferrer");
        } catch {
        }
        continue;
      }
      const I = M.target === "*" ? e.value.nodes : e.value.nodes.filter((z) => z.id === M.target);
      for (const z of I)
        if (M.action === "filter" && (s[z.id] = { key: M.key || "name", value: R }, ["static", "websocket"].includes(z.data.kind) || y(z)), M.action === "refresh" && y(z), M.action === "toggle" && (t[z.id] = !t[z.id]), M.action === "drill") {
          const K = ne(m, M.key || "children");
          Array.isArray(K) && (r[z.id] = { rows: ce(K), name: m.name || "下钻数据" });
        }
    }
  }
  return ee(() => {
    b = !0, clearTimeout(k), d(), T(), S();
    for (const f of a.keys()) l(f);
    document.removeEventListener("visibilitychange", O);
  }), {
    rows: w,
    status: c,
    filters: s,
    hidden: t,
    drill: r,
    refresh: y,
    setVariables: W,
    handle: H,
    clear(f) {
      delete s[f], delete r[f];
    }
  };
}
const ze = {
  __name: "ParticleBackground",
  props: { background: Object, color: String, playing: Boolean },
  setup(e) {
    const i = e, o = J();
    let n, c, s, t = 0, r = 0, a = 0, d = [];
    const k = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function b() {
      const l = o.value.parentElement.getBoundingClientRect();
      r = Math.max(1, l.width), a = Math.max(1, l.height);
      const y = Math.min(devicePixelRatio, 1.5);
      o.value.width = r * y, o.value.height = a * y, n.setTransform(y, 0, 0, y, 0, 0), d = Array.from(
        { length: Math.min(100, Math.max(10, i.background.density || 50)) },
        (u, x) => ({
          x: (Math.sin(x * 43.7) * 4253.2 % 1 + 1) % 1 * r,
          y: (Math.cos(x * 29.4) * 3451.7 % 1 + 1) % 1 * a,
          r: 1 + x % 3 * 0.4,
          vx: (x % 2 ? 1 : -1) * (0.06 + x % 4 * 0.02),
          vy: (x % 3 - 1) * 0.08
        })
      ), w(0, !0);
    }
    function w(l, y = !1) {
      if (y || (s = requestAnimationFrame(w)), !n || !y && (document.hidden || (!i.playing || k) && t > 0 || l - t < 40))
        return;
      const u = t ? Math.min(50, l - t) : 16;
      t = l, n.clearRect(0, 0, r, a);
      const x = i.background.type, T = i.color || "#6ce5c0";
      if (n.strokeStyle = T, n.fillStyle = T, n.globalAlpha = i.background.opacity ?? 0.35, !["plain", "grid"].includes(x))
        for (let O = 0; O < d.length; O++) {
          const S = d[O];
          if (i.playing && !k && (S.x = (S.x + S.vx * u / 16 * (i.background.speed || 0.5) + r) % r, S.y = (S.y + S.vy * u / 16 * (i.background.speed || 0.5) + a) % a), n.beginPath(), x === "bokeh") {
            const W = n.createRadialGradient(S.x, S.y, 0, S.x, S.y, 14 + S.r * 10);
            W.addColorStop(0, T + "30"), W.addColorStop(1, T + "00"), n.fillStyle = W, n.arc(S.x, S.y, 14 + S.r * 10, 0, Math.PI * 2);
          } else
            n.fillStyle = T, n.arc(S.x, S.y, S.r * 0.6, 0, Math.PI * 2);
          if (n.fill(), x === "mesh") {
            for (let W = O + 1; W < d.length; W++) {
              const H = d[W], f = Math.hypot(H.x - S.x, H.y - S.y);
              f < r * 0.13 && (n.globalAlpha = (1 - f / (r * 0.13)) * 0.07 * (i.background.opacity || 0.35), n.beginPath(), n.moveTo(S.x, S.y), n.lineTo(H.x, H.y), n.lineWidth = 0.6, n.stroke());
            }
            n.globalAlpha = i.background.opacity ?? 0.35;
          }
          x === "lines" && O % 5 === 0 && (n.globalAlpha = 0.1, n.beginPath(), n.moveTo(S.x, S.y), n.lineTo(S.x + r * 0.09, S.y - r * 0.06), n.stroke(), n.globalAlpha = i.background.opacity ?? 0.35);
        }
    }
    return oe(() => {
      n = o.value.getContext("2d"), c = new ResizeObserver(b), c.observe(o.value.parentElement), b(), s = requestAnimationFrame(w);
    }), X(
      () => i.background.density,
      () => {
        n && b();
      }
    ), ee(() => {
      cancelAnimationFrame(s), c?.disconnect();
    }), (l, y) => (g(), v("canvas", {
      ref_key: "host",
      ref: o,
      class: "aw-particles",
      "aria-hidden": "true"
    }, null, 512));
  }
};
function Pe(e, i = {}) {
  if (e.props.headerConfig) return e.props.headerConfig;
  const o = ve(he.find((n) => n.id === e.props.preset) || he[0]);
  return o.title = e.props.text ?? o.title, o.subtitle = e.props.subtitle ?? o.subtitle, o.fontSize = e.props.titleSize || (e.style.fontSize !== 14 ? e.style.fontSize : 34), o.titleColor = e.style.color || i.text || o.titleColor, o.fontFamily = e.style.fontFamily || o.fontFamily, o.fontWeight = Number(e.style.fontWeight) || o.fontWeight, o.titleGradient = !!e.style.gradient, o.titleGradientTo = e.style.gradientTo || o.titleGradientTo, o;
}
function sn(e, i) {
  const o = Se(i);
  return e.props.headerConfig = o, Object.assign(e.props, {
    preset: o.presetId,
    title: o.title,
    text: o.title,
    subtitle: o.subtitle,
    titleSize: o.fontSize
  }), o;
}
function rn(e, i) {
  const o = ve(i);
  return o.title = e.title, o.subtitle = e.subtitle, o;
}
const Ne = 1600;
function We(e, i = "line") {
  if (!e?.length) return "";
  const o = (s) => Math.round(s * 100) / 100, n = `M${o(e[0].x)} ${o(e[0].y)}`;
  if (i !== "curve" || e.length < 3)
    return n + e.slice(1).map((s) => `L${o(s.x)} ${o(s.y)}`).join("");
  let c = n;
  for (let s = 0; s < e.length - 1; s++) {
    const t = e[Math.max(0, s - 1)], r = e[s], a = e[s + 1], d = e[Math.min(s + 2, e.length - 1)];
    c += `C${o(r.x + (a.x - t.x) / 6)} ${o(r.y + (a.y - t.y) / 6)},${o(a.x - (d.x - r.x) / 6)} ${o(a.y - (d.y - r.y) / 6)},${o(a.x)} ${o(a.y)}`;
  }
  return c;
}
function qe(e) {
  return e.map((i) => ({ x: Ne - i.x, y: i.y }));
}
const E = 0.04, ge = 0.12, te = 64, q = (e, i, o) => ({ x: e.x + (i.x - e.x) * o, y: e.y + (i.y - e.y) * o }), V = (e, i) => e.x * i.y - e.y * i.x, F = (e, i) => ({ x: e.x - i.x, y: e.y - i.y }), Q = (e, i) => Math.hypot(e.x - i.x, e.y - i.y), Fe = (e) => Math.round(e * 100) / 100;
function ie(e, i) {
  const o = q(e[0], e[1], i), n = q(e[1], e[2], i), c = q(e[2], e[3], i), s = q(o, n, i), t = q(n, c, i), r = q(s, t, i);
  return [
    [e[0], o, s, r],
    [r, t, c, e[3]]
  ];
}
function Ie(e, i) {
  return e.slice(1).map((o, n) => {
    const c = e[n];
    if (i !== "curve" || e.length < 3) return [c, o];
    const s = e[Math.max(0, n - 1)], t = e[Math.min(e.length - 1, n + 2)];
    return [
      c,
      { x: c.x + (o.x - s.x) / 6, y: c.y + (o.y - s.y) / 6 },
      { x: o.x - (t.x - c.x) / 6, y: o.y - (t.y - c.y) / 6 },
      o
    ];
  });
}
function De(e, i) {
  const o = Ie(e, i.kind), n = [], c = [0];
  let s = 0;
  function t(a, d, k, b, w) {
    const l = Q(a, d);
    l < 1e-8 || (n.push({ a, b: d, segment: k, t0: b, t1: w, start: s, end: s + l, index: n.length }), s += l);
  }
  function r(a, d, k = 0, b = 1, w = 0) {
    const l = Q(a[0], a[3]), y = Q(a[0], a[1]) + Q(a[1], a[2]) + Q(a[2], a[3]), u = Math.max(
      Math.abs(V(F(a[1], a[0]), F(a[3], a[0]))),
      Math.abs(V(F(a[2], a[0]), F(a[3], a[0])))
    ) / Math.max(l, 1e-8);
    if (w >= 12 || u <= ge && y - l <= ge) {
      t(a[0], a[3], d, k, b);
      return;
    }
    const [x, T] = ie(a, 0.5), O = (k + b) / 2;
    r(x, d, k, O, w + 1), r(T, d, O, b, w + 1);
  }
  return o.forEach((a, d) => {
    a.length === 2 ? t(a[0], a[1], d, 0, 1) : r(a, d), c.push(s);
  }), { points: e, line: i, curves: o, edges: n, anchors: c, length: s, start: 0, end: s };
}
function U(e, i) {
  if (!e.edges.length) return { point: e.points[0], segment: 0, t: 0 };
  const o = Math.max(0, Math.min(e.length, i));
  let n = 0, c = e.edges.length - 1;
  for (; n < c; ) {
    const a = n + c >> 1;
    e.edges[a].end < o ? n = a + 1 : c = a;
  }
  const s = e.edges[n], t = s.t0 + (s.t1 - s.t0) * (o - s.start) / (s.end - s.start), r = e.curves[s.segment];
  return {
    point: r.length === 2 ? q(r[0], r[1], t) : ie(r, t)[0][3],
    segment: s.segment,
    t
  };
}
function pe(e) {
  const i = [];
  for (let o = Math.floor(Math.min(e.a.x, e.b.x) / te); o <= Math.floor(Math.max(e.a.x, e.b.x) / te); o++)
    for (let n = Math.floor(Math.min(e.a.y, e.b.y) / te); n <= Math.floor(Math.max(e.a.y, e.b.y) / te); n++)
      i.push(o + ":" + n);
  return i;
}
function He(e) {
  if (e.grid) return e.grid;
  const i = /* @__PURE__ */ new Map();
  for (const o of e.edges)
    for (const n of pe(o))
      i.has(n) || i.set(n, []), i.get(n).push(o);
  return e.grid = i;
}
function Ge(e, i) {
  if (Math.max(e.a.x, e.b.x) < Math.min(i.a.x, i.b.x) - 1e-7 || Math.max(i.a.x, i.b.x) < Math.min(e.a.x, e.b.x) - 1e-7 || Math.max(e.a.y, e.b.y) < Math.min(i.a.y, i.b.y) - 1e-7 || Math.max(i.a.y, i.b.y) < Math.min(e.a.y, e.b.y) - 1e-7)
    return null;
  const o = F(e.b, e.a), n = F(i.b, i.a), c = F(i.a, e.a), s = V(o, n), t = e.end - e.start, r = i.end - i.start;
  if (Math.abs(s) > 1e-8 * t * r) {
    const y = V(c, n) / s, u = V(c, o) / s;
    return y < -1e-7 || y > 1 + 1e-7 || u < -1e-7 || u > 1 + 1e-7 ? null : {
      a: e.start + Math.max(0, Math.min(1, y)) * t,
      b: i.start + Math.max(0, Math.min(1, u)) * r,
      sine: Math.abs(s) / (t * r)
    };
  }
  if (Math.abs(V(c, o)) / t > 1e-5) return null;
  const a = (y, u) => y.x * u.x + y.y * u.y, d = a(c, o) / (t * t), k = d + a(n, o) / (t * t), b = Math.max(0, Math.min(d, k)), w = Math.min(1, Math.max(d, k));
  if ((w - b) * t < E) return null;
  const l = (y) => {
    const u = q(e.a, e.b, y);
    return i.start + a(F(u, i.a), n) / r;
  };
  return { overlap: !0, a: e.start + b * t, aEnd: e.start + w * t, b: l(b), bEnd: l(w) };
}
function de(e, i, o = !1) {
  const n = [], c = He(i), s = (t, r) => {
    const a = Math.max(t.start, r.start), d = Math.min(t.end, r.end);
    return d - a < 1e-8 ? null : {
      ...t,
      a: q(t.a, t.b, (a - t.start) / (t.end - t.start)),
      b: q(t.a, t.b, (d - t.start) / (t.end - t.start)),
      start: a,
      end: d
    };
  };
  for (const t of e.edges) {
    const r = s(t, e);
    if (!r) continue;
    const a = /* @__PURE__ */ new Set();
    for (const d of pe(r))
      for (const k of c.get(d) || []) {
        if (a.has(k.index) || (a.add(k.index), o && k.index <= r.index || k.end < i.start - E || k.start > i.end + E))
          continue;
        const b = s(k, i);
        if (!b) continue;
        const w = Ge(r, b);
        if (w) {
          if (!w.overlap) {
            if (o && k.index === r.index + 1 || w.a <= e.start + E || w.a >= e.end - E || w.b <= i.start + E || w.b >= i.end - E)
              continue;
            const l = F(
              U(e, w.a - 0.75).point,
              U(i, w.b).point
            ), y = F(
              U(e, w.a + 0.75).point,
              U(i, w.b).point
            ), u = F(
              U(i, w.b + 0.75).point,
              U(i, w.b - 0.75).point
            );
            if (V(l, u) * V(y, u) >= -1e-12) continue;
          }
          n.push(w);
        }
      }
  }
  return n;
}
function Ue(e) {
  const i = de(e, e, !0);
  for (const o of i)
    o.overlap ? e.end = Math.min(e.end, Math.max(0, o.a)) : e.end = Math.min(e.end, o.a);
}
function Ve(e, i) {
  const o = de(e, i), n = o.filter((t) => !t.overlap), c = o.filter((t) => t.overlap).sort((t, r) => t.a - r.a);
  for (let t = 0; t < c.length; ) {
    let r = c[t].aEnd, a = t + 1;
    for (; a < c.length && c[a].a <= r + E; )
      r = Math.max(r, c[a].aEnd), a++;
    const d = (c[t].a + r) / 2, k = c.slice(t, a).find((b) => d >= b.a - E && d <= b.aEnd + E);
    k && n.push({ a: d, b: k.b + (k.bEnd - k.b) * (d - k.a) / (k.aEnd - k.a) }), t = a;
  }
  const s = n.filter((t) => t.a >= e.start && t.a <= e.end && t.b >= i.start && t.b <= i.end).sort((t, r) => Math.max(t.a, t.b) - Math.max(r.a, r.b))[0];
  s && (e.end = Math.min(e.end, s.a), i.end = Math.min(i.end, s.b));
}
function Je(e, i, o) {
  const n = i.flatMap(
    (s) => de(s, e).map((t) => ({ ...t, other: s }))
  ), c = n.filter((s) => s.overlap).map((s) => ({ start: Math.min(s.b, s.bEnd), end: Math.max(s.b, s.bEnd) })).sort((s, t) => s.start - t.start);
  for (const s of c)
    s.end <= e.start + E || (s.start <= e.start + E ? e.start = Math.min(e.end, s.end) : e.end = Math.min(e.end, s.start));
  for (const s of n) {
    if (s.overlap || s.b <= e.start + E || s.b >= e.end - E || s.a < s.other.start || s.a > s.other.end)
      continue;
    if (e.end - s.b < 1.5 && s.other.end - s.a < 1.5) {
      e.end = s.b, s.other.end = s.a;
      continue;
    }
    const t = o(e.line) + o(s.other.line) + 0.6, r = t / Math.max(s.sine, 0.4);
    e.end = Math.max(e.start, Math.min(e.end, s.b - r));
  }
}
function Ye(e) {
  const { points: i, line: o, length: n, start: c, end: s } = e, t = c > E || s < n - E;
  if (s - c < E) return { d: "", points: [], trimmed: !0, start: null, end: null };
  if (!t)
    return {
      d: We(i, o.kind),
      points: i,
      trimmed: !1,
      start: i[0],
      end: i.at(-1)
    };
  const r = U(e, c), a = U(e, s), d = Fe;
  let k = `M${d(r.point.x)} ${d(r.point.y)}`;
  for (let w = r.segment; w <= a.segment; w++) {
    let l = e.curves[w], y = w === r.segment ? r.t : 0, u = w === a.segment ? a.t : 1;
    if (!(u - y < 1e-8))
      if (l.length === 2) {
        const x = q(l[0], l[1], u);
        k += `L${d(x.x)} ${d(x.y)}`;
      } else
        u < 1 && (l = ie(l, u)[0]), y > 0 && (l = ie(l, y / u)[1]), k += `C${d(l[1].x)} ${d(l[1].y)},${d(l[2].x)} ${d(l[2].y)},${d(l[3].x)} ${d(l[3].y)}`;
  }
  const b = [
    r.point,
    ...i.filter(
      (w, l) => e.anchors[l] > c + E && e.anchors[l] < s - E
    ),
    a.point
  ];
  return { d: k, points: b, trimmed: !0, start: r.point, end: a.point };
}
function Xe(e, i = (o) => (o.width || 1) / 2) {
  const o = [], n = /* @__PURE__ */ new Map(), c = (t) => (n.has(t) || n.set(t, i(t)), n.get(t));
  return e.filter((t) => t.visible !== !1).map((t) => {
    const r = (t.mirror ? [t.points, qe(t.points)] : [t.points]).map(
      (a) => De(a, t)
    );
    r.forEach(Ue), r.length === 2 && Ve(...r);
    for (const a of r) Je(a, o, c);
    return o.push(...r.filter((a) => a.end - a.start > E)), { line: t, routes: r };
  }).map(({ line: t, routes: r }) => ({ line: t, paths: r.map(Ye) }));
}
const Ke = (e, i) => {
  const o = e.__vccOpts || e;
  for (const [n, c] of i)
    o[n] = c;
  return o;
}, Ze = ["viewBox", "preserveAspectRatio", "aria-label"], Qe = ["id"], _e = ["stop-color"], et = ["stop-color"], tt = ["id", "height"], nt = ["stdDeviation"], at = ["height", "fill", "opacity"], it = ["height", "viewBox"], ot = ["href", "width", "height", "opacity"], st = ["stroke", "opacity", "data-effect"], rt = ["d", "stroke-width"], lt = ["d", "stroke-width", "filter", "stroke-dasharray"], ct = ["transform", "opacity"], dt = ["d", "stroke-width", "filter", "stroke-dasharray"], ut = ["d", "stroke", "stroke-width", "stroke-dasharray"], ft = ["transform"], ht = ["stroke-width"], mt = ["font-family"], gt = ["x", "y", "fill", "font-size", "letter-spacing", "font-weight"], yt = ["x", "y", "fill", "font-size", "letter-spacing", "opacity"], vt = {
  __name: "HeaderRenderer",
  props: {
    config: { type: Object, required: !0 },
    playing: { type: Boolean, default: !0 },
    resolvedPaths: { type: Array, default: null }
  },
  setup(e) {
    const i = e, o = "hdr-" + ye().replace(/[^a-z0-9]/gi, ""), n = L(
      () => (i.resolvedPaths || Xe(i.config.lines, Ce)).map(({ line: c, paths: s }) => ({
        line: c,
        segments: Ae(c),
        paths: s.filter((t) => t.d).map((t) => ({ ...t, nodes: je(t.points) }))
      }))
    );
    return (c, s) => (g(), v("svg", {
      class: P(["header-composition", { "header-paused": !e.playing }]),
      viewBox: `0 0 1600 ${e.config.height}`,
      style: j({ aspectRatio: `1600 / ${e.config.height}` }),
      preserveAspectRatio: e.config.fit === "contain" ? "xMidYMid meet" : e.config.fit === "cover" ? "xMidYMid slice" : "none",
      role: "img",
      "aria-label": e.config.title,
      xmlns: "http://www.w3.org/2000/svg"
    }, [
      h("defs", null, [
        h("linearGradient", {
          id: o + "-title",
          x1: "0",
          y1: "0",
          x2: "1",
          y2: "1"
        }, [
          h("stop", {
            "stop-color": e.config.titleColor
          }, null, 8, _e),
          h("stop", {
            offset: "1",
            "stop-color": e.config.titleGradientTo || e.config.titleColor
          }, null, 8, et)
        ], 8, Qe),
        (g(!0), v(B, null, D(e.config.lines, (t) => (g(), v("filter", {
          id: o + t.id,
          key: t.id,
          filterUnits: "userSpaceOnUse",
          x: "-100",
          y: "-100",
          width: "1800",
          height: e.config.height + 200,
          "color-interpolation-filters": "sRGB"
        }, [
          h("feGaussianBlur", {
            stdDeviation: t.glow / 2
          }, null, 8, nt)
        ], 8, tt))), 128))
      ]),
      h("rect", {
        width: "1600",
        height: e.config.height,
        fill: e.config.bgColor,
        opacity: e.config.bgOpacity ?? 1
      }, null, 8, at),
      (g(), v("svg", {
        width: "1600",
        height: e.config.height,
        viewBox: `${e.config.background.crop.x} ${e.config.background.crop.y} ${e.config.background.crop.w} ${e.config.background.crop.h}`,
        preserveAspectRatio: "none"
      }, [
        h("image", {
          href: A(_)(e.config.background.url),
          width: e.config.background.width,
          height: e.config.background.height,
          preserveAspectRatio: "none",
          opacity: e.config.background.opacity,
          style: j({ filter: e.config.background.filter || "none" })
        }, null, 12, ot)
      ], 8, it)),
      (g(!0), v(B, null, D(n.value, ({ line: t, segments: r, paths: a }) => (g(), v("g", {
        key: t.id,
        stroke: t.color,
        fill: "none",
        "stroke-linecap": "round",
        opacity: t.opacity,
        class: P({ "header-spectrum": t.effect === "neon" }),
        style: j({ "--duration": t.duration + "s" }),
        "data-effect": t.effect
      }, [
        (g(!0), v(B, null, D(a, (d, k) => (g(), v("g", { key: k }, [
          h("path", {
            d: d.d,
            "stroke-width": t.width * 0.5,
            opacity: ".16"
          }, null, 8, rt),
          t.effect === "trail" && t.glow > 0 ? (g(), v("path", {
            key: 0,
            d: d.d,
            pathLength: "1000",
            "stroke-width": t.width * 2.2,
            filter: `url(#${o + t.id})`,
            opacity: ".2",
            "stroke-dasharray": A(le)(r[0]),
            style: j(A(re)(t, r[0])),
            class: "header-motion-travel"
          }, null, 12, lt)) : N("", !0),
          (g(!0), v(B, null, D(r, (b, w) => (g(), v("g", {
            key: t.effect + "-" + w,
            transform: b.shift ? `translate(0 ${b.shift * t.width})` : void 0,
            opacity: b.opacity
          }, [
            t.glow > 0 && t.effect !== "trail" ? (g(), v("path", {
              key: 0,
              d: d.d,
              pathLength: "1000",
              "stroke-width": t.width * b.width * 2.5,
              filter: `url(#${o + t.id})`,
              opacity: ".55",
              "stroke-dasharray": A(le)(b),
              style: j(A(re)(t, b)),
              class: P("header-motion-" + b.motion)
            }, null, 14, dt)) : N("", !0),
            h("path", {
              d: d.d,
              pathLength: "1000",
              stroke: b.white ? "#f1fcff" : void 0,
              "stroke-width": t.width * b.width,
              "stroke-dasharray": A(le)(b),
              style: j(A(re)(t, b)),
              class: P("header-motion-" + b.motion)
            }, null, 14, ut)
          ], 8, ct))), 128)),
          t.effect === "ripple" ? (g(), v("g", {
            key: 1,
            style: j({ "--duration": t.duration + "s" })
          }, [
            (g(!0), v(B, null, D(d.nodes, (b, w) => (g(), v("g", {
              key: w,
              transform: `translate(${b.x} ${b.y})`
            }, [
              h("circle", {
                class: "header-node-ripple",
                r: "5",
                "stroke-width": t.width * 0.65,
                style: j({ animationDelay: -(w * t.duration / 3) + "s" })
              }, null, 12, ht),
              h("circle", {
                r: "2",
                fill: "currentColor",
                style: j({ color: t.color }),
                stroke: "none"
              }, null, 4)
            ], 8, ft))), 128))
          ], 4)) : N("", !0)
        ]))), 128))
      ], 14, st))), 128)),
      h("g", {
        "text-anchor": "middle",
        "font-family": e.config.fontFamily || "sans-serif",
        style: j({
          filter: e.config.textGlow ? `drop-shadow(0 0 ${e.config.textGlow}px ${e.config.titleColor})` : void 0
        })
      }, [
        h("text", {
          x: e.config.titleX,
          y: e.config.titleY,
          fill: e.config.titleGradient ? `url(#${o}-title)` : e.config.titleColor,
          "font-size": e.config.fontSize,
          "letter-spacing": e.config.letterSpacing,
          "font-weight": e.config.fontWeight || 600,
          style: { "paint-order": "stroke", stroke: "#06121e33", "stroke-width": "1px" }
        }, C(e.config.title), 9, gt),
        h("text", {
          x: e.config.titleX,
          y: e.config.titleY + (e.config.subtitleOffset ?? 31),
          fill: e.config.accent,
          "font-size": e.config.subtitleSize,
          "letter-spacing": e.config.subtitleSpacing,
          opacity: e.config.subtitleOpacity ?? 0.68
        }, C(e.config.subtitle), 9, yt)
      ], 12, mt)
    ], 14, Ze));
  }
}, wt = /* @__PURE__ */ Ke(vt, [["__scopeId", "data-v-f6d21a66"]]), bt = ["aria-label"], kt = { key: 1 }, pt = {
  __name: "FlipNumber",
  props: { value: Number, decimals: Number, animate: Boolean },
  setup(e) {
    const i = e, o = J(!1);
    let n;
    oe(() => n = requestAnimationFrame(() => o.value = !0)), ee(() => cancelAnimationFrame(n));
    const c = L(
      () => Number(i.value || 0).toLocaleString("en-US", {
        minimumFractionDigits: i.decimals || 0,
        maximumFractionDigits: i.decimals || 0
      }).split("")
    );
    return (s, t) => (g(), v("span", {
      class: P(["aw-flip-number", { "no-motion": !e.animate }]),
      "aria-label": String(e.value)
    }, [
      (g(!0), v(B, null, D(c.value, (r, a) => (g(), v("span", {
        key: c.value.length - a,
        class: P(/\d/.test(r) ? "digit-window" : "digit-separator"),
        "aria-hidden": "true"
      }, [
        /\d/.test(r) ? (g(), v("span", {
          key: 0,
          class: "digit-reel",
          style: j({ transform: `translateY(-${(o.value ? Number(r) : 0) * 10}%)` })
        }, [
          (g(), v(B, null, D(10, (d) => h("span", null, C(d - 1), 1)), 64))
        ], 4)) : (g(), v("span", kt, C(r), 1))
      ], 2))), 128))
    ], 10, bt));
  }
}, xt = ["data-data-state", "data-row-count", "data-data-fields", "data-data-sample"], $t = { class: "aw-panel-title" }, Mt = {
  key: 0,
  class: "aw-panel-subtitle"
}, St = { class: "aw-number-caption" }, Ct = { class: "aw-number-value" }, jt = { class: "aw-number-bottom" }, At = { class: "aw-number-trend" }, Rt = {
  key: 5,
  class: "aw-clock"
}, Et = {
  key: 6,
  class: "aw-progress"
}, Ot = { viewBox: "0 0 160 160" }, Tt = ["stroke-dasharray"], Bt = { class: "aw-list-heading" }, Lt = { class: "aw-list-scroll" }, zt = ["aria-hidden", "tabindex", "onClick", "onMouseenter"], Pt = ["src", "alt"], Nt = ["src", "autoplay", "controls"], Wt = {
  key: 15,
  class: "aw-media-placeholder"
}, qt = {
  key: 0,
  viewBox: "0 0 200 200"
}, Ft = {
  key: 1,
  viewBox: "0 0 400 40",
  preserveAspectRatio: "none"
}, It = ["title"], Dt = {
  __name: "WidgetView",
  props: {
    node: Object,
    rows: Array,
    theme: Object,
    playing: Boolean,
    assets: Object,
    interactive: Boolean,
    status: Object
  },
  emits: ["action"],
  setup(e, { emit: i }) {
    const o = Y(() => import("./LeafletScene-D6sgLd8X.js")), n = Y(() => import("./FrontendCode-MbUlr2d3.js")), c = Y(() => import("./AdvancedChart-wU1oVvCe.js")), s = Y(() => import("./SpatialScene-D49z2yti.js").then((p) => p.S)), t = Y(() => import("./MapScene-P4nKeQNS.js")), r = Y(() => import("./ScadaWidget-BCw55FZz.js")), a = e, d = i, k = Re(), b = L(() => k.registry?.getWidget(a.node.type)), w = J(/* @__PURE__ */ new Date()), l = J();
    X(
      () => a.playing,
      (p) => {
        l.value && (p ? l.value.play().catch(() => {
        }) : l.value.pause());
      }
    );
    let y;
    oe(() => {
      a.node.type === "clock" && (y = setInterval(() => {
        document.hidden || (w.value = /* @__PURE__ */ new Date());
      }, 1e3));
    }), ee(() => clearInterval(y));
    const u = L(() => Pe(a.node, a.theme)), x = L(
      () => _(a.assets?.[a.node.props.assetId] || a.node.props.url || "")
    ), T = L(
      () => a.node.data.kind !== "static" || a.node.props.useDataValue ? Number(a.rows?.[0]?.[a.node.data.fields.value]) || 0 : a.node.props.value
    ), O = L(() => a.rows || []), S = L(() => Math.min(12, Math.max(1, a.node.props.rows || 5))), W = L(
      () => Math.max(...O.value.map((p) => Number(p[a.node.data.fields.value]) || 0), 1)
    ), H = L(
      () => (a.rows || []).slice(0, 2).map(
        (p) => Object.fromEntries(
          Object.entries(p).slice(0, 24).filter(
            ([m, $]) => !/password|token|secret|authorization|cookie|api.?key/i.test(m) && ["string", "number", "boolean"].includes(typeof $)
          ).map(([m, $]) => [m, typeof $ == "string" ? $.slice(0, 120) : $])
        )
      )
    );
    function f(p, m) {
      a.interactive && d("action", p, m);
    }
    return (p, m) => (g(), v("div", {
      "data-data-state": e.status?.state || (e.node.data.kind === "static" ? "static" : "loading"),
      "data-row-count": e.rows?.length || 0,
      "data-data-fields": JSON.stringify(
        Object.keys(e.rows?.[0] || {}).filter(($) => !/password|token|secret|authorization|cookie|api.?key/i.test($)).slice(0, 30)
      ),
      "data-data-sample": JSON.stringify(H.value),
      class: P(["aw-widget-content", ["widget-" + e.node.type, { "is-compact": e.node.props.compact }]])
    }, [
      e.node.props.showTitle ? (g(), v(B, { key: 0 }, [
        h("header", $t, [
          m[7] || (m[7] = h("i", null, null, -1)),
          h("strong", null, C(e.node.props.title), 1),
          h("span", null, C(e.node.props.panelCode || { command: "LIVE", precision: "SYS", botanical: "FIELD", orbital: "LIVE" }[e.node.style.skin] || "⌁"), 1)
        ]),
        e.node.props.subtitle ? (g(), v("p", Mt, C(e.node.props.subtitle), 1)) : N("", !0)
      ], 64)) : N("", !0),
      A(we).includes(e.node.type) ? (g(), G(A(c), {
        key: 1,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        onAction: m[0] || (m[0] = (...$) => d("action", ...$))
      }, null, 8, ["node", "rows", "theme", "playing"])) : e.node.type === "header" ? (g(), G(wt, {
        key: 2,
        config: u.value,
        playing: e.playing
      }, null, 8, ["config", "playing"])) : e.node.type === "number" ? (g(), v(B, { key: 3 }, [
        h("div", St, [
          h("span", null, C(e.node.props.prefix || "↗"), 1),
          se(C(e.node.props.title), 1)
        ]),
        h("div", Ct, [
          ae(pt, {
            value: T.value,
            decimals: e.node.props.decimals,
            animate: e.node.props.flip && e.playing
          }, null, 8, ["value", "decimals", "animate"]),
          h("small", null, C(e.node.props.unit), 1)
        ]),
        h("div", jt, [
          h("span", At, C(e.node.props.trend >= 0 ? "↗" : "↘") + " " + C(Math.abs(e.node.props.trend)) + "%", 1),
          m[8] || (m[8] = h("span", null, "较上一统计周期", -1)),
          m[9] || (m[9] = h("svg", { viewBox: "0 0 90 24" }, [
            h("path", {
              d: "M0 20L12 16L22 19L32 10L45 13L55 5L65 9L75 3L90 6",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1))
        ])
      ], 64)) : e.node.type === "text" ? (g(), v("div", {
        key: 4,
        class: P(["aw-text", { "gradient-text": e.node.style.gradient }]),
        style: j({
          textAlign: e.node.props.align,
          backgroundImage: e.node.style.gradient ? `linear-gradient(110deg,${e.node.style.color || e.theme.text},${e.node.style.gradientTo})` : void 0
        })
      }, C(e.node.props.text), 7)) : e.node.type === "clock" ? (g(), v("div", Rt, [
        h("span", null, C(w.value.toLocaleDateString("zh-CN")), 1),
        h("strong", null, C(w.value.toLocaleTimeString("en-GB")), 1)
      ])) : e.node.type === "progress" ? (g(), v("div", Et, [
        (g(), v("svg", Ot, [
          m[10] || (m[10] = h("circle", {
            cx: "80",
            cy: "80",
            r: "62",
            fill: "none",
            stroke: "currentColor",
            opacity: ".09",
            "stroke-width": "8"
          }, null, -1)),
          h("circle", {
            cx: "80",
            cy: "80",
            r: "62",
            fill: "none",
            stroke: "var(--aw-accent)",
            "stroke-width": "8",
            "stroke-linecap": "round",
            "stroke-dasharray": `${Math.min(100, Math.max(0, T.value)) * 3.896} 389.6`,
            transform: "rotate(-90 80 80)"
          }, null, 8, Tt)
        ])),
        h("div", null, [
          h("strong", null, [
            se(C(T.value), 1),
            h("small", null, C(e.node.props.unit), 1)
          ]),
          h("span", null, C(e.node.props.title), 1)
        ])
      ])) : ["table", "ranking"].includes(e.node.type) ? (g(), v(B, { key: 7 }, [
        h("div", Bt, [
          h("span", null, C(e.node.props.listName || (e.node.type === "ranking" ? "排名 / 名称" : "事件名称")), 1),
          h("span", null, C(e.node.props.listValue || (e.node.type === "ranking" ? "综合指数" : "最新状态")), 1)
        ]),
        h("div", {
          class: P(["aw-list-viewport", { "is-scrolling": e.node.props.autoScroll && O.value.length > S.value && e.playing }]),
          style: j({
            "--row-count": O.value.length,
            "--list-duration": Math.max(5, O.value.length * e.node.props.interval) + "s",
            "--visible-rows": S.value
          })
        }, [
          h("div", Lt, [
            (g(!0), v(B, null, D(e.node.props.autoScroll && O.value.length > S.value ? 2 : 1, ($) => (g(), v(B, null, [
              (g(!0), v(B, null, D(O.value, (M, R) => (g(), v("button", {
                key: $ + "-" + R,
                class: "aw-list-row",
                "aria-hidden": $ === 2 ? !0 : void 0,
                tabindex: $ === 2 ? -1 : void 0,
                onClick: (I) => f("click", M),
                onMouseenter: (I) => f("hover", M)
              }, [
                e.node.type === "ranking" ? (g(), v(B, { key: 0 }, [
                  h("b", null, C(String(R + 1).padStart(2, "0")), 1),
                  h("div", null, [
                    h("span", null, C(M[e.node.data.fields.name]), 1),
                    h("i", null, [
                      h("em", {
                        style: j({
                          width: Number(M[e.node.data.fields.value]) / W.value * 100 + "%"
                        })
                      }, null, 4)
                    ])
                  ]),
                  h("strong", null, C(M[e.node.data.fields.value]), 1)
                ], 64)) : (g(), v(B, { key: 1 }, [
                  h("span", {
                    class: P(["aw-list-dot", {
                      "is-warn": String(M.status).includes("待") || String(M.status).includes("中")
                    }])
                  }, null, 2),
                  h("span", null, C(M[e.node.data.fields.name]), 1),
                  h("small", null, C(M.status || M[e.node.data.fields.value]), 1),
                  h("time", null, C(M.time), 1)
                ], 64))
              ], 40, zt))), 128))
            ], 64))), 256))
          ])
        ], 6)
      ], 64)) : e.node.type === "custom" ? (g(), G(A(n), {
        key: 8,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: m[1] || (m[1] = (...$) => d("action", ...$))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : ["scene", "globe", "model"].includes(e.node.type) ? (g(), G(A(s), {
        key: 9,
        node: e.node,
        theme: e.theme,
        rows: e.rows,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        onAction: m[2] || (m[2] = (...$) => d("action", ...$))
      }, null, 8, ["node", "theme", "rows", "playing", "assets", "interactive"])) : e.node.type === "map" && e.node.props.mapEngine === "leaflet" ? (g(), G(A(o), {
        key: 10,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: m[3] || (m[3] = (...$) => d("action", ...$))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : e.node.type === "map" ? (g(), G(A(t), {
        key: 11,
        node: e.node,
        theme: e.theme,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        onAction: m[4] || (m[4] = (...$) => d("action", ...$))
      }, null, 8, ["node", "theme", "playing", "assets", "interactive"])) : e.node.type === "scada" ? (g(), G(A(r), {
        key: 12,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: m[5] || (m[5] = (...$) => d("action", ...$))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : ["image", "svg"].includes(e.node.type) && x.value ? (g(), v("img", {
        key: 13,
        class: "aw-image",
        src: x.value,
        alt: e.node.props.title,
        draggable: "false",
        style: j({ objectFit: e.node.props.objectFit || "contain" })
      }, null, 12, Pt)) : e.node.type === "video" && x.value ? (g(), v("video", {
        key: 14,
        ref_key: "video",
        ref: l,
        class: "aw-video",
        src: x.value,
        muted: "",
        loop: "",
        autoplay: e.playing,
        playsinline: "",
        controls: e.interactive,
        style: j({ objectFit: e.node.props.objectFit || "cover" })
      }, null, 12, Nt)) : ["image", "video", "svg"].includes(e.node.type) ? (g(), v("div", Wt, [
        h("span", null, C(e.node.type === "video" ? "▷" : "▧"), 1),
        h("strong", null, "选择" + C(e.node.type === "video" ? "视频" : "图片") + "素材", 1),
        m[11] || (m[11] = h("small", null, "从素材库添加或配置资源地址", -1))
      ])) : e.node.type === "decoration" ? (g(), v("div", {
        key: 16,
        class: P(["aw-decoration", [e.node.props.decoration, { "aw-paused": !e.playing }]])
      }, [
        e.node.props.decoration === "ring" ? (g(), v("svg", qt, [...m[12] || (m[12] = [
          h("circle", {
            cx: "100",
            cy: "100",
            r: "80",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1",
            "stroke-dasharray": "40 12"
          }, null, -1),
          h("circle", {
            cx: "100",
            cy: "100",
            r: "62",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-dasharray": "60 330"
          }, null, -1)
        ])])) : (g(), v("svg", Ft, [...m[13] || (m[13] = [
          h("path", {
            d: "M0 20H130L146 8H254L270 20H400",
            stroke: "currentColor",
            fill: "none",
            opacity: ".2"
          }, null, -1),
          h("path", {
            class: "aw-flow-path",
            d: "M0 20H130L146 8H254L270 20H400",
            stroke: "currentColor",
            fill: "none",
            "stroke-width": "2",
            "stroke-dasharray": "32 480"
          }, null, -1)
        ])]))
      ], 2)) : b.value?.component ? (g(), G(xe(b.value.component), {
        key: 17,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        status: e.status,
        onAction: m[6] || (m[6] = (...$) => d("action", ...$))
      }, null, 40, ["node", "rows", "theme", "playing", "assets", "interactive", "status"])) : N("", !0),
      e.status?.state === "error" ? (g(), v("div", {
        key: 18,
        class: "aw-data-error",
        title: e.status.message
      }, [
        m[14] || (m[14] = h("span", null, "!", -1)),
        se(C(e.status.message), 1)
      ], 8, It)) : N("", !0)
    ], 10, xt));
  }
}, Ht = {
  class: "aw-filter-defs",
  width: "0",
  height: "0",
  "aria-hidden": "true"
}, Gt = ["id"], Ut = ["values"], Vt = {
  key: 0,
  class: "aw-grid-background"
}, Jt = ["src"], Yt = ["data-node-id", "data-widget", "onPointerdown", "onDblclick", "onClick", "onMouseenter"], Xt = ["viewBox"], Kt = ["id"], Zt = ["d"], Qt = ["width", "height", "rx", "stroke", "stroke-dasharray"], _t = {
  key: 1,
  class: "aw-data-breadcrumb"
}, en = ["onClick"], tn = {
  __name: "ScreenCanvas",
  props: {
    project: Object,
    playing: Boolean,
    assets: Object,
    interactive: Boolean,
    selectedIds: { type: Array, default: () => [] },
    publicSlug: String,
    request: Function,
    transformResponse: Function,
    assetBaseUrl: String,
    components: Object,
    resolveComponent: Function
  },
  emits: ["nodeDown", "nodeDoubleClick", "widget-action"],
  setup(e, { expose: i, emit: o }) {
    const n = e, c = o;
    X(
      () => n.assetBaseUrl,
      (l) => {
        typeof l == "string" && l && Ee(l);
      },
      { immediate: !0 }
    );
    const s = be({
      request: n.request,
      transformResponse: n.transformResponse,
      assetBaseUrl: n.assetBaseUrl,
      components: n.components,
      resolveComponent: n.resolveComponent
    }), t = L(() => Oe(n.project.theme)), r = Le(ue(n, "project"), ue(n, "playing"), {
      publicSlug: n.publicSlug,
      request: s.request,
      transformResponse: s.transformResponse,
      onAction: (l) => {
        s.onAction?.(l), c("widget-action", l);
      }
    }), a = "screen-" + ye().replace(/[^a-z0-9]/gi, ""), d = L(
      () => n.project.filters.matrix?.length === 20 ? n.project.filters.matrix.join(" ") : "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"
    ), k = L(() => {
      const l = n.project.filters, y = [];
      return d.value !== "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0" && y.push(`url(#${a}-matrix)`), l.brightness !== 1 && y.push(`brightness(${l.brightness})`), l.contrast !== 1 && y.push(`contrast(${l.contrast})`), l.saturation !== 1 && y.push(`saturate(${l.saturation})`), l.hue && y.push(`hue-rotate(${l.hue}deg)`), l.glow > 0 && y.push(`drop-shadow(0 0 ${l.glow}px ${t.value.accent}40)`), { filter: y.join(" ") || "none" };
    });
    function b(l) {
      return {
        left: l.x + "px",
        top: l.y + "px",
        width: l.w + "px",
        height: l.h + "px",
        transform: `rotate(${l.rotation}deg)`,
        opacity: l.style.opacity,
        padding: l.style.padding + "px",
        borderRadius: l.style.radius + "px",
        background: l.style.background ? `color-mix(in srgb,${t.value.panel} ${l.style.bgOpacity}%,transparent)` : "transparent",
        color: l.style.color || t.value.text,
        fontFamily: l.style.fontFamily,
        fontSize: l.style.fontSize + "px",
        fontWeight: l.style.fontWeight,
        backgroundImage: l.style.backgroundImage ? `url(${_(l.style.backgroundImage)})` : l.style.texture === "image" ? `url(${_("/assets/city-panel-glass.png")})` : void 0,
        backgroundSize: "100% 100%",
        "--aw-widget-color": l.style.color || void 0,
        "--aw-text": l.style.color || t.value.text,
        "--aw-type-scale": l.style.fontSize / 14,
        "--aw-accent": l.style.accent || t.value.accent,
        "--aw-radius": l.style.radius + "px",
        boxShadow: l.style.shadow ? `0 ${l.style.shadow / 3}px ${l.style.shadow}px #0004` : void 0,
        filter: l.style.glow ? `drop-shadow(0 0 ${l.style.glow}px ${l.style.accent || t.value.accent}55)` : void 0
      };
    }
    function w(l, y) {
      n.interactive && !we.includes(l.type) && !["scene", "globe", "model", "map", "table", "ranking"].includes(l.type) && r.handle(l, y, { name: l.name, value: l.props.value });
    }
    return i({ runtime: r }), (l, y) => (g(), v("div", {
      class: P(["aw-screen", [
        { paused: !e.playing, "is-editing": !e.interactive },
        "theme-" + e.project.theme,
        "aw-layout-" + e.project.templateId
      ]]),
      style: j({
        width: e.project.width + "px",
        height: e.project.height + "px",
        backgroundColor: e.project.background.color || t.value.bg,
        "--aw-accent": t.value.accent,
        "--aw-text": t.value.text,
        "--aw-muted": t.value.muted,
        "--aw-panel": t.value.panel,
        "--aw-bg": t.value.bg
      })
    }, [
      (g(), v("svg", Ht, [
        h("defs", null, [
          h("filter", {
            id: a + "-matrix",
            "color-interpolation-filters": "sRGB"
          }, [
            h("feColorMatrix", {
              type: "matrix",
              values: d.value
            }, null, 8, Ut)
          ], 8, Gt)
        ])
      ])),
      h("div", {
        class: "aw-screen-art",
        style: j(k.value)
      }, [
        e.project.background.type === "grid" ? (g(), v("div", Vt)) : N("", !0),
        e.assets?.[e.project.background.assetId] || e.project.background.image ? (g(), v("img", {
          key: 1,
          class: "aw-background-image",
          src: A(_)(e.assets?.[e.project.background.assetId] || e.project.background.image),
          style: j({ opacity: e.project.background.opacity }),
          alt: ""
        }, null, 12, Jt)) : N("", !0),
        ae(ze, {
          background: e.project.background,
          color: t.value.accent,
          playing: e.playing
        }, null, 8, ["background", "color", "playing"]),
        (g(!0), v(B, null, D(e.project.nodes, (u) => (g(), v(B, {
          key: u.id
        }, [
          u.visible && !A(r).hidden[u.id] ? (g(), v("div", {
            key: 0,
            class: P(["aw-screen-widget", [
              "aw-border-" + u.style.border,
              "aw-texture-" + u.style.texture,
              "aw-skin-" + (u.style.skin || "default"),
              { selected: e.selectedIds.includes(u.id), locked: u.locked }
            ]]),
            "data-node-id": u.id,
            "data-widget": u.type,
            style: j(b(u)),
            onPointerdown: (x) => c("nodeDown", u, x),
            onDblclick: (x) => c("nodeDoubleClick", u, x),
            onClick: (x) => w(u, "click"),
            onMouseenter: (x) => w(u, "hover")
          }, [
            ["corners", "sweep", "orbit", "gradient"].includes(u.style.border) ? (g(), v("svg", {
              key: 0,
              class: "aw-tech-border",
              viewBox: `0 0 ${u.w} ${u.h}`,
              preserveAspectRatio: "none",
              "aria-hidden": "true"
            }, [
              h("defs", null, [
                h("linearGradient", {
                  id: a + u.id
                }, [...y[0] || (y[0] = [
                  h("stop", {
                    "stop-color": "var(--aw-accent)",
                    "stop-opacity": ".05"
                  }, null, -1),
                  h("stop", {
                    offset: ".5",
                    "stop-color": "var(--aw-accent)"
                  }, null, -1),
                  h("stop", {
                    offset: "1",
                    "stop-color": "var(--aw-accent)",
                    "stop-opacity": ".05"
                  }, null, -1)
                ])], 8, Kt)
              ]),
              u.style.border === "corners" ? (g(), v("path", {
                key: 0,
                d: `M1 26V1H26M${u.w - 26} 1H${u.w - 1}V26M${u.w - 1} ${u.h - 26}V${u.h - 1}H${u.w - 26}M26 ${u.h - 1}H1V${u.h - 26}`,
                fill: "none",
                stroke: "var(--aw-accent)",
                opacity: ".55",
                "stroke-width": "1.4"
              }, null, 8, Zt)) : (g(), v("rect", {
                key: 1,
                x: "1",
                y: "1",
                width: u.w - 2,
                height: u.h - 2,
                rx: u.style.radius,
                fill: "none",
                stroke: `url(#${a + u.id})`,
                "stroke-width": "1",
                class: P({ "aw-border-motion": ["sweep", "orbit"].includes(u.style.border) }),
                "stroke-dasharray": ["sweep", "orbit"].includes(u.style.border) ? `90 ${2 * (u.w + u.h) - 90}` : void 0,
                style: j({ "--border-length": 2 * (u.w + u.h) + "px" })
              }, null, 14, Qt))
            ], 8, Xt)) : N("", !0),
            ae(Dt, {
              node: u,
              rows: A(r).rows(u),
              theme: t.value,
              playing: e.playing,
              assets: e.assets,
              interactive: e.interactive,
              status: A(r).status[u.id],
              onAction: (x, T) => A(r).handle(u, x, T)
            }, null, 8, ["node", "rows", "theme", "playing", "assets", "interactive", "status", "onAction"]),
            A(r).filters[u.id] || A(r).drill[u.id] ? (g(), v("div", _t, [
              h("button", {
                onClick: $e((x) => A(r).clear(u.id), ["stop"])
              }, "← 返回", 8, en),
              h("span", null, C(A(r).drill[u.id]?.name || A(r).filters[u.id]?.value), 1)
            ])) : N("", !0)
          ], 46, Yt)) : N("", !0)
        ], 64))), 128)),
        e.project.filters.vignette > 0 ? (g(), v("div", {
          key: 2,
          class: "aw-vignette",
          style: j({ opacity: e.project.filters.vignette })
        }, null, 4)) : N("", !0)
      ], 4),
      Me(l.$slots, "default")
    ], 6));
  }
}, ln = {
  __name: "ScreenPlayer",
  props: {
    project: Object,
    playing: { default: !0 },
    assets: Object,
    publicSlug: String,
    mode: String,
    variables: Object,
    request: Function,
    transformResponse: Function,
    assetBaseUrl: String,
    storage: Object,
    registry: Object,
    components: Object,
    resolveComponent: Function
  },
  emits: ["widget-action", "ready"],
  setup(e, { expose: i, emit: o }) {
    const n = e, c = o;
    be({
      request: n.request,
      transformResponse: n.transformResponse,
      assetBaseUrl: n.assetBaseUrl,
      storage: n.storage,
      registry: n.registry,
      components: n.components,
      resolveComponent: n.resolveComponent
    });
    const s = J(), t = J(), r = J({ w: 1920, h: 1080 });
    let a;
    const d = L(
      () => n.variables && n.project ? {
        ...n.project,
        variables: { ...n.project.variables || {}, ...n.variables }
      } : n.project
    ), k = L(
      () => Te(
        d.value.width,
        d.value.height,
        r.value.w,
        r.value.h,
        n.mode || d.value.fit
      )
    );
    function b(y) {
      const u = t.value?.runtime;
      if (!(!u || !d.value)) {
        if (y) {
          const x = d.value.nodes?.find((T) => T.id === y);
          x && u.refresh(x);
          return;
        }
        d.value.nodes?.filter((x) => !["static", "websocket"].includes(x.data?.kind)).forEach((x) => u.refresh(x));
      }
    }
    function w(y) {
      t.value?.runtime?.setVariables(y);
    }
    function l() {
      return t.value?.runtime;
    }
    return i({ refresh: b, setVariables: w, getRuntime: l }), oe(() => {
      a = new ResizeObserver(
        ([y]) => r.value = { w: y.contentRect.width, h: y.contentRect.height }
      ), a.observe(s.value), c("ready", { refresh: b, setVariables: w, getRuntime: l });
    }), ee(() => a?.disconnect()), (y, u) => (g(), v("div", {
      ref_key: "host",
      ref: s,
      class: "aw-player-host"
    }, [
      h("div", {
        class: "aw-player-scaled",
        style: j({
          width: d.value.width * k.value.x + "px",
          height: d.value.height * k.value.y + "px"
        })
      }, [
        ae(tn, {
          ref_key: "canvas",
          ref: t,
          project: d.value,
          playing: e.playing,
          assets: e.assets,
          "public-slug": e.publicSlug,
          request: e.request,
          "transform-response": e.transformResponse,
          "asset-base-url": e.assetBaseUrl,
          components: e.components,
          "resolve-component": e.resolveComponent,
          interactive: !0,
          style: j({ transform: `scale(${k.value.x},${k.value.y})` }),
          onWidgetAction: u[0] || (u[0] = (x) => c("widget-action", x))
        }, null, 8, ["project", "playing", "assets", "public-slug", "request", "transform-response", "asset-base-url", "components", "resolve-component", "style"])
      ], 4)
    ], 512));
  }
};
export {
  wt as H,
  Ne as W,
  tn as _,
  ln as a,
  Ke as b,
  We as c,
  sn as d,
  on as e,
  Be as f,
  rn as h,
  ke as i,
  qe as m,
  ce as n,
  ne as p,
  Pe as r,
  Xe as t,
  Le as u
};
