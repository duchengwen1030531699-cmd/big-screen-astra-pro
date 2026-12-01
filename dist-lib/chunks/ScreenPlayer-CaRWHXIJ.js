import { reactive as K, watch as Y, onBeforeUnmount as ee, ref as J, onMounted as se, openBlock as g, createElementBlock as v, useId as ye, computed as L, normalizeStyle as j, normalizeClass as P, createElementVNode as m, Fragment as T, renderList as W, unref as A, createCommentVNode as N, toDisplayString as $, defineAsyncComponent as Z, createBlock as V, createTextVNode as oe, createVNode as ae, resolveDynamicComponent as xe, toRef as ue, withModifiers as $e, renderSlot as Me } from "vue";
import { a2 as fe, Z as ve, $ as he, Y as Se, a1 as Ce, a3 as je, V as Ae, E as _, W as re, X as le, K as Re, h as we, C as Ee, w as be, H as Oe, o as Te } from "./context-DoCWroS7.js";
function ne(e, a) {
  let i = e;
  for (const n of String(a || "").replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean)) {
    if (["__proto__", "constructor", "prototype"].includes(n)) return;
    i = i?.[n];
  }
  return i;
}
function ce(e, a = 500) {
  return (Array.isArray(e) ? e : Array.isArray(e?.data) ? e.data : Array.isArray(e?.rows) ? e.rows : e && typeof e == "object" ? [e] : []).slice(0, Math.min(2e3, a || 500)).map(
    (n, c) => typeof n == "number" ? { name: String(c + 1), value: n } : n && typeof n == "object" ? n : { name: String(c + 1), value: String(n) }
  );
}
function ke(e, a) {
  return String(e || "").replace(
    /\{\{\s*([a-z0-9_-]+)\s*\}\}/gi,
    (i, n) => encodeURIComponent(String(a[n] ?? ""))
  );
}
function sn(e, a = 4e3) {
  return /^wss?:\/\//i.test(String(e || "")) ? typeof WebSocket > "u" ? Promise.reject(Error("当前运行环境不支持 WebSocket")) : new Promise((i, n) => {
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
    }, a), r = (o, f) => {
      if (!c) {
        c = !0, clearTimeout(t);
        try {
          s?.close();
        } catch {
        }
        o(f);
      }
    };
    try {
      s = new WebSocket(e), s.onopen = () => r(i, { ok: !0, message: "WebSocket 握手成功" }), s.onerror = () => r(n, Error("WebSocket 连接失败，请检查地址与服务端状态")), s.onclose = (o) => {
        !c && o && o.code !== 1e3 && r(n, Error(`WebSocket 连接已关闭（${o.code}）`));
      };
    } catch (o) {
      r(n, o instanceof Error ? o : Error(String(o)));
    }
  }) : Promise.reject(Error("请输入有效的 ws:// 或 wss:// 地址"));
}
async function Be(e, a = {}, i, n, c = {}) {
  const s = e.data;
  let t;
  if (s.kind === "sql" || n) {
    const o = await fetch(
      fe(n ? `/api/public/${n}/query` : "/api/query"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          n ? { nodeId: e.id, variables: a } : { projectId: a.projectId, query: s.sql, params: JSON.parse(s.params || "[]") }
        ),
        signal: i
      }
    );
    if (!o.ok) {
      let f;
      try {
        f = (await o.json()).error;
      } catch {
      }
      throw Error(f || `接口返回 ${o.status}`);
    }
    t = await o.json();
  } else {
    const o = ke(s.url, a), f = typeof c.request == "function";
    if (f ? !/^(https?:\/\/|\/)/i.test(o) : !/^https?:\/\//i.test(o) && !o.startsWith("/api/"))
      throw Error("请输入 HTTP/HTTPS 接口地址");
    const p = JSON.parse(s.headers || "{}");
    if (f)
      t = await c.request({
        url: o,
        method: s.method || "GET",
        headers: p,
        body: s.method === "POST" ? a : void 0,
        signal: i,
        node: e,
        variables: a
      });
    else {
      const b = await fetch(o.startsWith("/api/") ? fe(o) : o, {
        method: s.method || "GET",
        headers: p,
        signal: i,
        ...s.method === "POST" ? { body: JSON.stringify(a) } : {}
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
    ["kind", "url", "path", "headers", "method", "poll", "sql", "params", "maxRows"].map((a) => [
      a,
      e.data[a]
    ])
  )
);
function Le(e, a, i = {}) {
  const n = K({}), c = K({}), s = K({}), t = K({}), r = K({}), o = /* @__PURE__ */ new Map();
  let f, p, b = !1;
  function w(u) {
    let h = n[u.id] || u.data.rows || [];
    const k = s[u.id];
    return k && h.some((S) => Object.hasOwn(S, k.key)) && (h = h.filter((S) => String(S[k.key]) === String(k.value))), r[u.id]?.rows || h;
  }
  function l(u) {
    const h = o.get(u);
    h && (h.active = !1, h.controller?.abort(), h.socket?.close(), clearTimeout(h.timer), o.delete(u));
  }
  async function y(u) {
    const h = o.get(u.id);
    if (!h || !h.active || document.hidden || !a.value) return;
    c[u.id] = { state: "loading", message: "更新中" }, h.controller?.abort();
    const k = new AbortController();
    h.controller = k;
    const S = () => h.active && o.get(u.id) === h && h.controller === k, C = setTimeout(() => k.abort(), 1e4);
    try {
      const O = {
        ...e.value.variables,
        projectId: e.value.id,
        ...s[u.id] ? { [s[u.id].key]: s[u.id].value } : {}
      }, H = await Be(u, O, k.signal, i.publicSlug, i);
      if (!S() || k.signal.aborted) return;
      n[u.id] = H, c[u.id] = { state: "ready", message: "已更新", time: Date.now() };
    } catch (O) {
      S() && (c[u.id] = {
        state: "error",
        message: O.name === "AbortError" ? "接口请求超时或已取消" : O.message
      });
    } finally {
      clearTimeout(C), S() && u.data.kind !== "websocket" && (clearTimeout(h.timer), h.timer = setTimeout(() => y(u), Math.max(5, Number(u.data.poll) || 30) * 1e3));
    }
  }
  function d(u) {
    const h = me(u);
    if (o.get(u.id)?.signature === h) return;
    l(u.id);
    const k = { active: !0, signature: h, timer: null, controller: null, socket: null, retry: 1e3 };
    if (o.set(u.id, k), u.data.kind === "static") {
      c[u.id] = { state: "static", message: "静态数据" }, delete n[u.id];
      return;
    }
    if (u.data.kind !== "websocket") {
      y(u);
      return;
    }
    function S() {
      if (!k.active || b || document.hidden || !a.value) return;
      const C = ke(u.data.url, e.value.variables);
      if (!/^wss?:\/\//i.test(C)) {
        c[u.id] = { state: "error", message: "请输入 ws:// 或 wss:// 地址" };
        return;
      }
      c[u.id] = { state: "loading", message: "连接中" };
      try {
        const O = new WebSocket(C);
        k.socket = O;
        const H = () => k.active && o.get(u.id) === k && k.socket === O;
        O.onopen = () => {
          H() && (k.retry = 1e3, c[u.id] = { state: "ready", message: "实时连接" });
        }, O.onmessage = (z) => {
          if (H())
            try {
              const X = JSON.parse(z.data);
              n[u.id] = ce(
                u.data.path ? ne(X, u.data.path) : X,
                u.data.maxRows
              ), c[u.id] = { state: "ready", message: "实时推送", time: Date.now() };
            } catch {
              c[u.id] = { state: "error", message: "推送内容不是有效的 JSON" };
            }
        }, O.onerror = () => {
          H() && (c[u.id] = { state: "error", message: "连接中断，正在重连" });
        }, O.onclose = () => {
          H() && (k.timer = setTimeout(S, k.retry), k.retry = Math.min(3e4, k.retry * 2));
        };
      } catch (O) {
        c[u.id] = { state: "error", message: O.message };
      }
    }
    k.open = S, S();
  }
  function x() {
    for (const u of o.keys())
      if (!e.value.nodes.some((h) => h.id === u)) {
        l(u);
        for (const h of [n, c, s, t, r]) delete h[u];
      }
    e.value.nodes.forEach(d);
  }
  x(), f = Y(
    () => e.value.nodes.map((u) => [u.id, me(u)]),
    () => {
      clearTimeout(p), p = setTimeout(x, 200);
    }
  );
  const R = Y(
    () => e.value.variables,
    () => e.value.nodes.filter((u) => !["static", "websocket"].includes(u.data.kind)).forEach(y),
    { deep: !0 }
  );
  function B() {
    for (const u of e.value.nodes) {
      const h = o.get(u.id);
      h && (document.hidden || !a.value ? (h.socket?.close(), clearTimeout(h.timer)) : u.data.kind === "websocket" ? h.open?.() : u.data.kind !== "static" && y(u));
    }
  }
  const M = Y(a, B);
  document.addEventListener("visibilitychange", B);
  function q(u = {}) {
    !u || typeof u != "object" || (e.value.variables = { ...e.value.variables || {}, ...u });
  }
  function D(u, h, k = {}) {
    const S = u.events.filter((C) => C.on === h);
    if (!S.length) {
      i.emitAllActions && i.onAction?.({ node: u, on: h, row: k, event: null, value: void 0 });
      return;
    }
    for (const C of S) {
      const O = typeof C.value == "string" && C.value.startsWith("$") ? ne(k, C.value.slice(1)) : C.value;
      if (C.action === "emit") {
        i.onAction?.({ node: u, on: h, row: k, event: C, value: O });
        continue;
      }
      if (C.action === "link") {
        try {
          const z = new URL(String(O || C.url || ""), location.origin);
          ["http:", "https:"].includes(z.protocol) && window.open(z.href, "_blank", "noopener,noreferrer");
        } catch {
        }
        continue;
      }
      const H = C.target === "*" ? e.value.nodes : e.value.nodes.filter((z) => z.id === C.target);
      for (const z of H)
        if (C.action === "filter" && (s[z.id] = { key: C.key || "name", value: O }, ["static", "websocket"].includes(z.data.kind) || y(z)), C.action === "refresh" && y(z), C.action === "toggle" && (t[z.id] = !t[z.id]), C.action === "drill") {
          const X = ne(k, C.key || "children");
          Array.isArray(X) && (r[z.id] = { rows: ce(X), name: k.name || "下钻数据" });
        }
    }
  }
  return ee(() => {
    b = !0, clearTimeout(p), f(), R(), M();
    for (const u of o.keys()) l(u);
    document.removeEventListener("visibilitychange", B);
  }), {
    rows: w,
    status: c,
    filters: s,
    hidden: t,
    drill: r,
    refresh: y,
    setVariables: q,
    handle: D,
    clear(u) {
      delete s[u], delete r[u];
    }
  };
}
const ze = {
  __name: "ParticleBackground",
  props: { background: Object, color: String, playing: Boolean },
  setup(e) {
    const a = e, i = J();
    let n, c, s, t = 0, r = 0, o = 0, f = [];
    const p = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function b() {
      const l = i.value.parentElement.getBoundingClientRect();
      r = Math.max(1, l.width), o = Math.max(1, l.height);
      const y = Math.min(devicePixelRatio, 1.5);
      i.value.width = r * y, i.value.height = o * y, n.setTransform(y, 0, 0, y, 0, 0), f = Array.from(
        { length: Math.min(100, Math.max(10, a.background.density || 50)) },
        (d, x) => ({
          x: (Math.sin(x * 43.7) * 4253.2 % 1 + 1) % 1 * r,
          y: (Math.cos(x * 29.4) * 3451.7 % 1 + 1) % 1 * o,
          r: 1 + x % 3 * 0.4,
          vx: (x % 2 ? 1 : -1) * (0.06 + x % 4 * 0.02),
          vy: (x % 3 - 1) * 0.08
        })
      ), w(0, !0);
    }
    function w(l, y = !1) {
      if (y || (s = requestAnimationFrame(w)), !n || !y && (document.hidden || (!a.playing || p) && t > 0 || l - t < 40))
        return;
      const d = t ? Math.min(50, l - t) : 16;
      t = l, n.clearRect(0, 0, r, o);
      const x = a.background.type, R = a.color || "#6ce5c0";
      if (n.strokeStyle = R, n.fillStyle = R, n.globalAlpha = a.background.opacity ?? 0.35, !["plain", "grid"].includes(x))
        for (let B = 0; B < f.length; B++) {
          const M = f[B];
          if (a.playing && !p && (M.x = (M.x + M.vx * d / 16 * (a.background.speed || 0.5) + r) % r, M.y = (M.y + M.vy * d / 16 * (a.background.speed || 0.5) + o) % o), n.beginPath(), x === "bokeh") {
            const q = n.createRadialGradient(M.x, M.y, 0, M.x, M.y, 14 + M.r * 10);
            q.addColorStop(0, R + "30"), q.addColorStop(1, R + "00"), n.fillStyle = q, n.arc(M.x, M.y, 14 + M.r * 10, 0, Math.PI * 2);
          } else
            n.fillStyle = R, n.arc(M.x, M.y, M.r * 0.6, 0, Math.PI * 2);
          if (n.fill(), x === "mesh") {
            for (let q = B + 1; q < f.length; q++) {
              const D = f[q], u = Math.hypot(D.x - M.x, D.y - M.y);
              u < r * 0.13 && (n.globalAlpha = (1 - u / (r * 0.13)) * 0.07 * (a.background.opacity || 0.35), n.beginPath(), n.moveTo(M.x, M.y), n.lineTo(D.x, D.y), n.lineWidth = 0.6, n.stroke());
            }
            n.globalAlpha = a.background.opacity ?? 0.35;
          }
          x === "lines" && B % 5 === 0 && (n.globalAlpha = 0.1, n.beginPath(), n.moveTo(M.x, M.y), n.lineTo(M.x + r * 0.09, M.y - r * 0.06), n.stroke(), n.globalAlpha = a.background.opacity ?? 0.35);
        }
    }
    return se(() => {
      n = i.value.getContext("2d"), c = new ResizeObserver(b), c.observe(i.value.parentElement), b(), s = requestAnimationFrame(w);
    }), Y(
      () => a.background.density,
      () => {
        n && b();
      }
    ), ee(() => {
      cancelAnimationFrame(s), c?.disconnect();
    }), (l, y) => (g(), v("canvas", {
      ref_key: "host",
      ref: i,
      class: "aw-particles",
      "aria-hidden": "true"
    }, null, 512));
  }
};
function Pe(e, a = {}) {
  if (e.props.headerConfig) return e.props.headerConfig;
  const i = ve(he.find((n) => n.id === e.props.preset) || he[0]);
  return i.title = e.props.text ?? i.title, i.subtitle = e.props.subtitle ?? i.subtitle, i.fontSize = e.props.titleSize || (e.style.fontSize !== 14 ? e.style.fontSize : 34), i.titleColor = e.style.color || a.text || i.titleColor, i.fontFamily = e.style.fontFamily || i.fontFamily, i.fontWeight = Number(e.style.fontWeight) || i.fontWeight, i.titleGradient = !!e.style.gradient, i.titleGradientTo = e.style.gradientTo || i.titleGradientTo, i;
}
function on(e, a) {
  const i = Se(a);
  return e.props.headerConfig = i, Object.assign(e.props, {
    preset: i.presetId,
    title: i.title,
    text: i.title,
    subtitle: i.subtitle,
    titleSize: i.fontSize
  }), i;
}
function rn(e, a) {
  const i = ve(a);
  return i.title = e.title, i.subtitle = e.subtitle, i;
}
const Ne = 1600;
function qe(e, a = "line") {
  if (!e?.length) return "";
  const i = (s) => Math.round(s * 100) / 100, n = `M${i(e[0].x)} ${i(e[0].y)}`;
  if (a !== "curve" || e.length < 3)
    return n + e.slice(1).map((s) => `L${i(s.x)} ${i(s.y)}`).join("");
  let c = n;
  for (let s = 0; s < e.length - 1; s++) {
    const t = e[Math.max(0, s - 1)], r = e[s], o = e[s + 1], f = e[Math.min(s + 2, e.length - 1)];
    c += `C${i(r.x + (o.x - t.x) / 6)} ${i(r.y + (o.y - t.y) / 6)},${i(o.x - (f.x - r.x) / 6)} ${i(o.y - (f.y - r.y) / 6)},${i(o.x)} ${i(o.y)}`;
  }
  return c;
}
function Fe(e) {
  return e.map((a) => ({ x: Ne - a.x, y: a.y }));
}
const E = 0.04, ge = 0.12, te = 64, F = (e, a, i) => ({ x: e.x + (a.x - e.x) * i, y: e.y + (a.y - e.y) * i }), U = (e, a) => e.x * a.y - e.y * a.x, I = (e, a) => ({ x: e.x - a.x, y: e.y - a.y }), Q = (e, a) => Math.hypot(e.x - a.x, e.y - a.y), Ie = (e) => Math.round(e * 100) / 100;
function ie(e, a) {
  const i = F(e[0], e[1], a), n = F(e[1], e[2], a), c = F(e[2], e[3], a), s = F(i, n, a), t = F(n, c, a), r = F(s, t, a);
  return [
    [e[0], i, s, r],
    [r, t, c, e[3]]
  ];
}
function We(e, a) {
  return e.slice(1).map((i, n) => {
    const c = e[n];
    if (a !== "curve" || e.length < 3) return [c, i];
    const s = e[Math.max(0, n - 1)], t = e[Math.min(e.length - 1, n + 2)];
    return [
      c,
      { x: c.x + (i.x - s.x) / 6, y: c.y + (i.y - s.y) / 6 },
      { x: i.x - (t.x - c.x) / 6, y: i.y - (t.y - c.y) / 6 },
      i
    ];
  });
}
function De(e, a) {
  const i = We(e, a.kind), n = [], c = [0];
  let s = 0;
  function t(o, f, p, b, w) {
    const l = Q(o, f);
    l < 1e-8 || (n.push({ a: o, b: f, segment: p, t0: b, t1: w, start: s, end: s + l, index: n.length }), s += l);
  }
  function r(o, f, p = 0, b = 1, w = 0) {
    const l = Q(o[0], o[3]), y = Q(o[0], o[1]) + Q(o[1], o[2]) + Q(o[2], o[3]), d = Math.max(
      Math.abs(U(I(o[1], o[0]), I(o[3], o[0]))),
      Math.abs(U(I(o[2], o[0]), I(o[3], o[0])))
    ) / Math.max(l, 1e-8);
    if (w >= 12 || d <= ge && y - l <= ge) {
      t(o[0], o[3], f, p, b);
      return;
    }
    const [x, R] = ie(o, 0.5), B = (p + b) / 2;
    r(x, f, p, B, w + 1), r(R, f, B, b, w + 1);
  }
  return i.forEach((o, f) => {
    o.length === 2 ? t(o[0], o[1], f, 0, 1) : r(o, f), c.push(s);
  }), { points: e, line: a, curves: i, edges: n, anchors: c, length: s, start: 0, end: s };
}
function G(e, a) {
  if (!e.edges.length) return { point: e.points[0], segment: 0, t: 0 };
  const i = Math.max(0, Math.min(e.length, a));
  let n = 0, c = e.edges.length - 1;
  for (; n < c; ) {
    const o = n + c >> 1;
    e.edges[o].end < i ? n = o + 1 : c = o;
  }
  const s = e.edges[n], t = s.t0 + (s.t1 - s.t0) * (i - s.start) / (s.end - s.start), r = e.curves[s.segment];
  return {
    point: r.length === 2 ? F(r[0], r[1], t) : ie(r, t)[0][3],
    segment: s.segment,
    t
  };
}
function pe(e) {
  const a = [];
  for (let i = Math.floor(Math.min(e.a.x, e.b.x) / te); i <= Math.floor(Math.max(e.a.x, e.b.x) / te); i++)
    for (let n = Math.floor(Math.min(e.a.y, e.b.y) / te); n <= Math.floor(Math.max(e.a.y, e.b.y) / te); n++)
      a.push(i + ":" + n);
  return a;
}
function He(e) {
  if (e.grid) return e.grid;
  const a = /* @__PURE__ */ new Map();
  for (const i of e.edges)
    for (const n of pe(i))
      a.has(n) || a.set(n, []), a.get(n).push(i);
  return e.grid = a;
}
function Ge(e, a) {
  if (Math.max(e.a.x, e.b.x) < Math.min(a.a.x, a.b.x) - 1e-7 || Math.max(a.a.x, a.b.x) < Math.min(e.a.x, e.b.x) - 1e-7 || Math.max(e.a.y, e.b.y) < Math.min(a.a.y, a.b.y) - 1e-7 || Math.max(a.a.y, a.b.y) < Math.min(e.a.y, e.b.y) - 1e-7)
    return null;
  const i = I(e.b, e.a), n = I(a.b, a.a), c = I(a.a, e.a), s = U(i, n), t = e.end - e.start, r = a.end - a.start;
  if (Math.abs(s) > 1e-8 * t * r) {
    const y = U(c, n) / s, d = U(c, i) / s;
    return y < -1e-7 || y > 1 + 1e-7 || d < -1e-7 || d > 1 + 1e-7 ? null : {
      a: e.start + Math.max(0, Math.min(1, y)) * t,
      b: a.start + Math.max(0, Math.min(1, d)) * r,
      sine: Math.abs(s) / (t * r)
    };
  }
  if (Math.abs(U(c, i)) / t > 1e-5) return null;
  const o = (y, d) => y.x * d.x + y.y * d.y, f = o(c, i) / (t * t), p = f + o(n, i) / (t * t), b = Math.max(0, Math.min(f, p)), w = Math.min(1, Math.max(f, p));
  if ((w - b) * t < E) return null;
  const l = (y) => {
    const d = F(e.a, e.b, y);
    return a.start + o(I(d, a.a), n) / r;
  };
  return { overlap: !0, a: e.start + b * t, aEnd: e.start + w * t, b: l(b), bEnd: l(w) };
}
function de(e, a, i = !1) {
  const n = [], c = He(a), s = (t, r) => {
    const o = Math.max(t.start, r.start), f = Math.min(t.end, r.end);
    return f - o < 1e-8 ? null : {
      ...t,
      a: F(t.a, t.b, (o - t.start) / (t.end - t.start)),
      b: F(t.a, t.b, (f - t.start) / (t.end - t.start)),
      start: o,
      end: f
    };
  };
  for (const t of e.edges) {
    const r = s(t, e);
    if (!r) continue;
    const o = /* @__PURE__ */ new Set();
    for (const f of pe(r))
      for (const p of c.get(f) || []) {
        if (o.has(p.index) || (o.add(p.index), i && p.index <= r.index || p.end < a.start - E || p.start > a.end + E))
          continue;
        const b = s(p, a);
        if (!b) continue;
        const w = Ge(r, b);
        if (w) {
          if (!w.overlap) {
            if (i && p.index === r.index + 1 || w.a <= e.start + E || w.a >= e.end - E || w.b <= a.start + E || w.b >= a.end - E)
              continue;
            const l = I(
              G(e, w.a - 0.75).point,
              G(a, w.b).point
            ), y = I(
              G(e, w.a + 0.75).point,
              G(a, w.b).point
            ), d = I(
              G(a, w.b + 0.75).point,
              G(a, w.b - 0.75).point
            );
            if (U(l, d) * U(y, d) >= -1e-12) continue;
          }
          n.push(w);
        }
      }
  }
  return n;
}
function Ue(e) {
  const a = de(e, e, !0);
  for (const i of a)
    i.overlap ? e.end = Math.min(e.end, Math.max(0, i.a)) : e.end = Math.min(e.end, i.a);
}
function Ve(e, a) {
  const i = de(e, a), n = i.filter((t) => !t.overlap), c = i.filter((t) => t.overlap).sort((t, r) => t.a - r.a);
  for (let t = 0; t < c.length; ) {
    let r = c[t].aEnd, o = t + 1;
    for (; o < c.length && c[o].a <= r + E; )
      r = Math.max(r, c[o].aEnd), o++;
    const f = (c[t].a + r) / 2, p = c.slice(t, o).find((b) => f >= b.a - E && f <= b.aEnd + E);
    p && n.push({ a: f, b: p.b + (p.bEnd - p.b) * (f - p.a) / (p.aEnd - p.a) }), t = o;
  }
  const s = n.filter((t) => t.a >= e.start && t.a <= e.end && t.b >= a.start && t.b <= a.end).sort((t, r) => Math.max(t.a, t.b) - Math.max(r.a, r.b))[0];
  s && (e.end = Math.min(e.end, s.a), a.end = Math.min(a.end, s.b));
}
function Je(e, a, i) {
  const n = a.flatMap(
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
    const t = i(e.line) + i(s.other.line) + 0.6, r = t / Math.max(s.sine, 0.4);
    e.end = Math.max(e.start, Math.min(e.end, s.b - r));
  }
}
function Ye(e) {
  const { points: a, line: i, length: n, start: c, end: s } = e, t = c > E || s < n - E;
  if (s - c < E) return { d: "", points: [], trimmed: !0, start: null, end: null };
  if (!t)
    return {
      d: qe(a, i.kind),
      points: a,
      trimmed: !1,
      start: a[0],
      end: a.at(-1)
    };
  const r = G(e, c), o = G(e, s), f = Ie;
  let p = `M${f(r.point.x)} ${f(r.point.y)}`;
  for (let w = r.segment; w <= o.segment; w++) {
    let l = e.curves[w], y = w === r.segment ? r.t : 0, d = w === o.segment ? o.t : 1;
    if (!(d - y < 1e-8))
      if (l.length === 2) {
        const x = F(l[0], l[1], d);
        p += `L${f(x.x)} ${f(x.y)}`;
      } else
        d < 1 && (l = ie(l, d)[0]), y > 0 && (l = ie(l, y / d)[1]), p += `C${f(l[1].x)} ${f(l[1].y)},${f(l[2].x)} ${f(l[2].y)},${f(l[3].x)} ${f(l[3].y)}`;
  }
  const b = [
    r.point,
    ...a.filter(
      (w, l) => e.anchors[l] > c + E && e.anchors[l] < s - E
    ),
    o.point
  ];
  return { d: p, points: b, trimmed: !0, start: r.point, end: o.point };
}
function Xe(e, a = (i) => (i.width || 1) / 2) {
  const i = [], n = /* @__PURE__ */ new Map(), c = (t) => (n.has(t) || n.set(t, a(t)), n.get(t));
  return e.filter((t) => t.visible !== !1).map((t) => {
    const r = (t.mirror ? [t.points, Fe(t.points)] : [t.points]).map(
      (o) => De(o, t)
    );
    r.forEach(Ue), r.length === 2 && Ve(...r);
    for (const o of r) Je(o, i, c);
    return i.push(...r.filter((o) => o.end - o.start > E)), { line: t, routes: r };
  }).map(({ line: t, routes: r }) => ({ line: t, paths: r.map(Ye) }));
}
const Ke = (e, a) => {
  const i = e.__vccOpts || e;
  for (const [n, c] of a)
    i[n] = c;
  return i;
}, Ze = ["viewBox", "preserveAspectRatio", "aria-label"], Qe = ["id"], _e = ["stop-color"], et = ["stop-color"], tt = ["id", "height"], nt = ["stdDeviation"], at = ["height", "fill", "opacity"], it = ["height", "viewBox"], st = ["href", "width", "height", "opacity"], ot = ["stroke", "opacity", "data-effect"], rt = ["d", "stroke-width"], lt = ["d", "stroke-width", "filter", "stroke-dasharray"], ct = ["transform", "opacity"], dt = ["d", "stroke-width", "filter", "stroke-dasharray"], ut = ["d", "stroke", "stroke-width", "stroke-dasharray"], ft = ["transform"], ht = ["stroke-width"], mt = ["font-family"], gt = ["x", "y", "fill", "font-size", "letter-spacing", "font-weight"], yt = ["x", "y", "fill", "font-size", "letter-spacing", "opacity"], vt = {
  __name: "HeaderRenderer",
  props: {
    config: { type: Object, required: !0 },
    playing: { type: Boolean, default: !0 },
    resolvedPaths: { type: Array, default: null }
  },
  setup(e) {
    const a = e, i = "hdr-" + ye().replace(/[^a-z0-9]/gi, ""), n = L(
      () => (a.resolvedPaths || Xe(a.config.lines, Ce)).map(({ line: c, paths: s }) => ({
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
      m("defs", null, [
        m("linearGradient", {
          id: i + "-title",
          x1: "0",
          y1: "0",
          x2: "1",
          y2: "1"
        }, [
          m("stop", {
            "stop-color": e.config.titleColor
          }, null, 8, _e),
          m("stop", {
            offset: "1",
            "stop-color": e.config.titleGradientTo || e.config.titleColor
          }, null, 8, et)
        ], 8, Qe),
        (g(!0), v(T, null, W(e.config.lines, (t) => (g(), v("filter", {
          id: i + t.id,
          key: t.id,
          filterUnits: "userSpaceOnUse",
          x: "-100",
          y: "-100",
          width: "1800",
          height: e.config.height + 200,
          "color-interpolation-filters": "sRGB"
        }, [
          m("feGaussianBlur", {
            stdDeviation: t.glow / 2
          }, null, 8, nt)
        ], 8, tt))), 128))
      ]),
      m("rect", {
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
        m("image", {
          href: A(_)(e.config.background.url),
          width: e.config.background.width,
          height: e.config.background.height,
          preserveAspectRatio: "none",
          opacity: e.config.background.opacity,
          style: j({ filter: e.config.background.filter || "none" })
        }, null, 12, st)
      ], 8, it)),
      (g(!0), v(T, null, W(n.value, ({ line: t, segments: r, paths: o }) => (g(), v("g", {
        key: t.id,
        stroke: t.color,
        fill: "none",
        "stroke-linecap": "round",
        opacity: t.opacity,
        class: P({ "header-spectrum": t.effect === "neon" }),
        style: j({ "--duration": t.duration + "s" }),
        "data-effect": t.effect
      }, [
        (g(!0), v(T, null, W(o, (f, p) => (g(), v("g", { key: p }, [
          m("path", {
            d: f.d,
            "stroke-width": t.width * 0.5,
            opacity: ".16"
          }, null, 8, rt),
          t.effect === "trail" && t.glow > 0 ? (g(), v("path", {
            key: 0,
            d: f.d,
            pathLength: "1000",
            "stroke-width": t.width * 2.2,
            filter: `url(#${i + t.id})`,
            opacity: ".2",
            "stroke-dasharray": A(le)(r[0]),
            style: j(A(re)(t, r[0])),
            class: "header-motion-travel"
          }, null, 12, lt)) : N("", !0),
          (g(!0), v(T, null, W(r, (b, w) => (g(), v("g", {
            key: t.effect + "-" + w,
            transform: b.shift ? `translate(0 ${b.shift * t.width})` : void 0,
            opacity: b.opacity
          }, [
            t.glow > 0 && t.effect !== "trail" ? (g(), v("path", {
              key: 0,
              d: f.d,
              pathLength: "1000",
              "stroke-width": t.width * b.width * 2.5,
              filter: `url(#${i + t.id})`,
              opacity: ".55",
              "stroke-dasharray": A(le)(b),
              style: j(A(re)(t, b)),
              class: P("header-motion-" + b.motion)
            }, null, 14, dt)) : N("", !0),
            m("path", {
              d: f.d,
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
            (g(!0), v(T, null, W(f.nodes, (b, w) => (g(), v("g", {
              key: w,
              transform: `translate(${b.x} ${b.y})`
            }, [
              m("circle", {
                class: "header-node-ripple",
                r: "5",
                "stroke-width": t.width * 0.65,
                style: j({ animationDelay: -(w * t.duration / 3) + "s" })
              }, null, 12, ht),
              m("circle", {
                r: "2",
                fill: "currentColor",
                style: j({ color: t.color }),
                stroke: "none"
              }, null, 4)
            ], 8, ft))), 128))
          ], 4)) : N("", !0)
        ]))), 128))
      ], 14, ot))), 128)),
      m("g", {
        "text-anchor": "middle",
        "font-family": e.config.fontFamily || "sans-serif",
        style: j({
          filter: e.config.textGlow ? `drop-shadow(0 0 ${e.config.textGlow}px ${e.config.titleColor})` : void 0
        })
      }, [
        m("text", {
          x: e.config.titleX,
          y: e.config.titleY,
          fill: e.config.titleGradient ? `url(#${i}-title)` : e.config.titleColor,
          "font-size": e.config.fontSize,
          "letter-spacing": e.config.letterSpacing,
          "font-weight": e.config.fontWeight || 600,
          style: { "paint-order": "stroke", stroke: "#06121e33", "stroke-width": "1px" }
        }, $(e.config.title), 9, gt),
        m("text", {
          x: e.config.titleX,
          y: e.config.titleY + (e.config.subtitleOffset ?? 31),
          fill: e.config.accent,
          "font-size": e.config.subtitleSize,
          "letter-spacing": e.config.subtitleSpacing,
          opacity: e.config.subtitleOpacity ?? 0.68
        }, $(e.config.subtitle), 9, yt)
      ], 12, mt)
    ], 14, Ze));
  }
}, wt = /* @__PURE__ */ Ke(vt, [["__scopeId", "data-v-f6d21a66"]]), bt = ["aria-label"], kt = { key: 1 }, pt = {
  __name: "FlipNumber",
  props: { value: Number, decimals: Number, animate: Boolean },
  setup(e) {
    const a = e, i = J(!1);
    let n;
    se(() => n = requestAnimationFrame(() => i.value = !0)), ee(() => cancelAnimationFrame(n));
    const c = L(
      () => Number(a.value || 0).toLocaleString("en-US", {
        minimumFractionDigits: a.decimals || 0,
        maximumFractionDigits: a.decimals || 0
      }).split("")
    );
    return (s, t) => (g(), v("span", {
      class: P(["aw-flip-number", { "no-motion": !e.animate }]),
      "aria-label": String(e.value)
    }, [
      (g(!0), v(T, null, W(c.value, (r, o) => (g(), v("span", {
        key: c.value.length - o,
        class: P(/\d/.test(r) ? "digit-window" : "digit-separator"),
        "aria-hidden": "true"
      }, [
        /\d/.test(r) ? (g(), v("span", {
          key: 0,
          class: "digit-reel",
          style: j({ transform: `translateY(-${(i.value ? Number(r) : 0) * 10}%)` })
        }, [
          (g(), v(T, null, W(10, (f) => m("span", null, $(f - 1), 1)), 64))
        ], 4)) : (g(), v("span", kt, $(r), 1))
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
}, Ot = { viewBox: "0 0 160 160" }, Tt = ["stroke-dasharray"], Bt = { class: "aw-list-heading" }, Lt = { class: "aw-list-scroll" }, zt = ["aria-hidden", "tabindex", "onClick", "onMouseenter"], Pt = ["src", "alt"], Nt = ["src", "autoplay", "controls"], qt = {
  key: 14,
  class: "aw-media-placeholder"
}, Ft = {
  key: 0,
  viewBox: "0 0 200 200"
}, It = {
  key: 1,
  viewBox: "0 0 400 40",
  preserveAspectRatio: "none"
}, Wt = ["title"], Dt = {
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
  setup(e, { emit: a }) {
    const i = Z(() => import("./LeafletScene-D6sgLd8X.js")), n = Z(() => import("./FrontendCode-ClidWwEb.js")), c = Z(() => import("./AdvancedChart-wU1oVvCe.js")), s = Z(() => import("./SpatialScene-fZmAK6cK.js").then((u) => u.S)), t = Z(() => import("./MapScene-CN3UtZeE.js")), r = e, o = a, f = Re(), p = L(() => f.registry?.getWidget(r.node.type)), b = J(/* @__PURE__ */ new Date()), w = J();
    Y(
      () => r.playing,
      (u) => {
        w.value && (u ? w.value.play().catch(() => {
        }) : w.value.pause());
      }
    );
    let l;
    se(() => {
      r.node.type === "clock" && (l = setInterval(() => {
        document.hidden || (b.value = /* @__PURE__ */ new Date());
      }, 1e3));
    }), ee(() => clearInterval(l));
    const y = L(() => Pe(r.node, r.theme)), d = L(
      () => _(r.assets?.[r.node.props.assetId] || r.node.props.url || "")
    ), x = L(
      () => r.node.data.kind !== "static" || r.node.props.useDataValue ? Number(r.rows?.[0]?.[r.node.data.fields.value]) || 0 : r.node.props.value
    ), R = L(() => r.rows || []), B = L(() => Math.min(12, Math.max(1, r.node.props.rows || 5))), M = L(
      () => Math.max(...R.value.map((u) => Number(u[r.node.data.fields.value]) || 0), 1)
    ), q = L(
      () => (r.rows || []).slice(0, 2).map(
        (u) => Object.fromEntries(
          Object.entries(u).slice(0, 24).filter(
            ([h, k]) => !/password|token|secret|authorization|cookie|api.?key/i.test(h) && ["string", "number", "boolean"].includes(typeof k)
          ).map(([h, k]) => [h, typeof k == "string" ? k.slice(0, 120) : k])
        )
      )
    );
    function D(u, h) {
      r.interactive && o("action", u, h);
    }
    return (u, h) => (g(), v("div", {
      "data-data-state": e.status?.state || (e.node.data.kind === "static" ? "static" : "loading"),
      "data-row-count": e.rows?.length || 0,
      "data-data-fields": JSON.stringify(
        Object.keys(e.rows?.[0] || {}).filter((k) => !/password|token|secret|authorization|cookie|api.?key/i.test(k)).slice(0, 30)
      ),
      "data-data-sample": JSON.stringify(q.value),
      class: P(["aw-widget-content", ["widget-" + e.node.type, { "is-compact": e.node.props.compact }]])
    }, [
      e.node.props.showTitle ? (g(), v(T, { key: 0 }, [
        m("header", $t, [
          h[6] || (h[6] = m("i", null, null, -1)),
          m("strong", null, $(e.node.props.title), 1),
          m("span", null, $(e.node.props.panelCode || { command: "LIVE", precision: "SYS", botanical: "FIELD", orbital: "LIVE" }[e.node.style.skin] || "⌁"), 1)
        ]),
        e.node.props.subtitle ? (g(), v("p", Mt, $(e.node.props.subtitle), 1)) : N("", !0)
      ], 64)) : N("", !0),
      A(we).includes(e.node.type) ? (g(), V(A(c), {
        key: 1,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        onAction: h[0] || (h[0] = (...k) => o("action", ...k))
      }, null, 8, ["node", "rows", "theme", "playing"])) : e.node.type === "header" ? (g(), V(wt, {
        key: 2,
        config: y.value,
        playing: e.playing
      }, null, 8, ["config", "playing"])) : e.node.type === "number" ? (g(), v(T, { key: 3 }, [
        m("div", St, [
          m("span", null, $(e.node.props.prefix || "↗"), 1),
          oe($(e.node.props.title), 1)
        ]),
        m("div", Ct, [
          ae(pt, {
            value: x.value,
            decimals: e.node.props.decimals,
            animate: e.node.props.flip && e.playing
          }, null, 8, ["value", "decimals", "animate"]),
          m("small", null, $(e.node.props.unit), 1)
        ]),
        m("div", jt, [
          m("span", At, $(e.node.props.trend >= 0 ? "↗" : "↘") + " " + $(Math.abs(e.node.props.trend)) + "%", 1),
          h[7] || (h[7] = m("span", null, "较上一统计周期", -1)),
          h[8] || (h[8] = m("svg", { viewBox: "0 0 90 24" }, [
            m("path", {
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
      }, $(e.node.props.text), 7)) : e.node.type === "clock" ? (g(), v("div", Rt, [
        m("span", null, $(b.value.toLocaleDateString("zh-CN")), 1),
        m("strong", null, $(b.value.toLocaleTimeString("en-GB")), 1)
      ])) : e.node.type === "progress" ? (g(), v("div", Et, [
        (g(), v("svg", Ot, [
          h[9] || (h[9] = m("circle", {
            cx: "80",
            cy: "80",
            r: "62",
            fill: "none",
            stroke: "currentColor",
            opacity: ".09",
            "stroke-width": "8"
          }, null, -1)),
          m("circle", {
            cx: "80",
            cy: "80",
            r: "62",
            fill: "none",
            stroke: "var(--aw-accent)",
            "stroke-width": "8",
            "stroke-linecap": "round",
            "stroke-dasharray": `${Math.min(100, Math.max(0, x.value)) * 3.896} 389.6`,
            transform: "rotate(-90 80 80)"
          }, null, 8, Tt)
        ])),
        m("div", null, [
          m("strong", null, [
            oe($(x.value), 1),
            m("small", null, $(e.node.props.unit), 1)
          ]),
          m("span", null, $(e.node.props.title), 1)
        ])
      ])) : ["table", "ranking"].includes(e.node.type) ? (g(), v(T, { key: 7 }, [
        m("div", Bt, [
          m("span", null, $(e.node.props.listName || (e.node.type === "ranking" ? "排名 / 名称" : "事件名称")), 1),
          m("span", null, $(e.node.props.listValue || (e.node.type === "ranking" ? "综合指数" : "最新状态")), 1)
        ]),
        m("div", {
          class: P(["aw-list-viewport", { "is-scrolling": e.node.props.autoScroll && R.value.length > B.value && e.playing }]),
          style: j({
            "--row-count": R.value.length,
            "--list-duration": Math.max(5, R.value.length * e.node.props.interval) + "s",
            "--visible-rows": B.value
          })
        }, [
          m("div", Lt, [
            (g(!0), v(T, null, W(e.node.props.autoScroll && R.value.length > B.value ? 2 : 1, (k) => (g(), v(T, null, [
              (g(!0), v(T, null, W(R.value, (S, C) => (g(), v("button", {
                key: k + "-" + C,
                class: "aw-list-row",
                "aria-hidden": k === 2 ? !0 : void 0,
                tabindex: k === 2 ? -1 : void 0,
                onClick: (O) => D("click", S),
                onMouseenter: (O) => D("hover", S)
              }, [
                e.node.type === "ranking" ? (g(), v(T, { key: 0 }, [
                  m("b", null, $(String(C + 1).padStart(2, "0")), 1),
                  m("div", null, [
                    m("span", null, $(S[e.node.data.fields.name]), 1),
                    m("i", null, [
                      m("em", {
                        style: j({
                          width: Number(S[e.node.data.fields.value]) / M.value * 100 + "%"
                        })
                      }, null, 4)
                    ])
                  ]),
                  m("strong", null, $(S[e.node.data.fields.value]), 1)
                ], 64)) : (g(), v(T, { key: 1 }, [
                  m("span", {
                    class: P(["aw-list-dot", {
                      "is-warn": String(S.status).includes("待") || String(S.status).includes("中")
                    }])
                  }, null, 2),
                  m("span", null, $(S[e.node.data.fields.name]), 1),
                  m("small", null, $(S.status || S[e.node.data.fields.value]), 1),
                  m("time", null, $(S.time), 1)
                ], 64))
              ], 40, zt))), 128))
            ], 64))), 256))
          ])
        ], 6)
      ], 64)) : e.node.type === "custom" ? (g(), V(A(n), {
        key: 8,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: h[1] || (h[1] = (...k) => o("action", ...k))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : ["scene", "globe", "model"].includes(e.node.type) ? (g(), V(A(s), {
        key: 9,
        node: e.node,
        theme: e.theme,
        rows: e.rows,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        onAction: h[2] || (h[2] = (...k) => o("action", ...k))
      }, null, 8, ["node", "theme", "rows", "playing", "assets", "interactive"])) : e.node.type === "map" && e.node.props.mapEngine === "leaflet" ? (g(), V(A(i), {
        key: 10,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: h[3] || (h[3] = (...k) => o("action", ...k))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : e.node.type === "map" ? (g(), V(A(t), {
        key: 11,
        node: e.node,
        theme: e.theme,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        onAction: h[4] || (h[4] = (...k) => o("action", ...k))
      }, null, 8, ["node", "theme", "playing", "assets", "interactive"])) : ["image", "svg"].includes(e.node.type) && d.value ? (g(), v("img", {
        key: 12,
        class: "aw-image",
        src: d.value,
        alt: e.node.props.title,
        draggable: "false",
        style: j({ objectFit: e.node.props.objectFit || "contain" })
      }, null, 12, Pt)) : e.node.type === "video" && d.value ? (g(), v("video", {
        key: 13,
        ref_key: "video",
        ref: w,
        class: "aw-video",
        src: d.value,
        muted: "",
        loop: "",
        autoplay: e.playing,
        playsinline: "",
        controls: e.interactive,
        style: j({ objectFit: e.node.props.objectFit || "cover" })
      }, null, 12, Nt)) : ["image", "video", "svg"].includes(e.node.type) ? (g(), v("div", qt, [
        m("span", null, $(e.node.type === "video" ? "▷" : "▧"), 1),
        m("strong", null, "选择" + $(e.node.type === "video" ? "视频" : "图片") + "素材", 1),
        h[10] || (h[10] = m("small", null, "从素材库添加或配置资源地址", -1))
      ])) : e.node.type === "decoration" ? (g(), v("div", {
        key: 15,
        class: P(["aw-decoration", [e.node.props.decoration, { "aw-paused": !e.playing }]])
      }, [
        e.node.props.decoration === "ring" ? (g(), v("svg", Ft, [...h[11] || (h[11] = [
          m("circle", {
            cx: "100",
            cy: "100",
            r: "80",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1",
            "stroke-dasharray": "40 12"
          }, null, -1),
          m("circle", {
            cx: "100",
            cy: "100",
            r: "62",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-dasharray": "60 330"
          }, null, -1)
        ])])) : (g(), v("svg", It, [...h[12] || (h[12] = [
          m("path", {
            d: "M0 20H130L146 8H254L270 20H400",
            stroke: "currentColor",
            fill: "none",
            opacity: ".2"
          }, null, -1),
          m("path", {
            class: "aw-flow-path",
            d: "M0 20H130L146 8H254L270 20H400",
            stroke: "currentColor",
            fill: "none",
            "stroke-width": "2",
            "stroke-dasharray": "32 480"
          }, null, -1)
        ])]))
      ], 2)) : p.value?.component ? (g(), V(xe(p.value.component), {
        key: 16,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        status: e.status,
        onAction: h[5] || (h[5] = (...k) => o("action", ...k))
      }, null, 40, ["node", "rows", "theme", "playing", "assets", "interactive", "status"])) : N("", !0),
      e.status?.state === "error" ? (g(), v("div", {
        key: 17,
        class: "aw-data-error",
        title: e.status.message
      }, [
        h[13] || (h[13] = m("span", null, "!", -1)),
        oe($(e.status.message), 1)
      ], 8, Wt)) : N("", !0)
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
  setup(e, { expose: a, emit: i }) {
    const n = e, c = i;
    Y(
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
    }), o = "screen-" + ye().replace(/[^a-z0-9]/gi, ""), f = L(
      () => n.project.filters.matrix?.length === 20 ? n.project.filters.matrix.join(" ") : "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"
    ), p = L(() => {
      const l = n.project.filters, y = [];
      return f.value !== "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0" && y.push(`url(#${o}-matrix)`), l.brightness !== 1 && y.push(`brightness(${l.brightness})`), l.contrast !== 1 && y.push(`contrast(${l.contrast})`), l.saturation !== 1 && y.push(`saturate(${l.saturation})`), l.hue && y.push(`hue-rotate(${l.hue}deg)`), l.glow > 0 && y.push(`drop-shadow(0 0 ${l.glow}px ${t.value.accent}40)`), { filter: y.join(" ") || "none" };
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
    return a({ runtime: r }), (l, y) => (g(), v("div", {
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
        m("defs", null, [
          m("filter", {
            id: o + "-matrix",
            "color-interpolation-filters": "sRGB"
          }, [
            m("feColorMatrix", {
              type: "matrix",
              values: f.value
            }, null, 8, Ut)
          ], 8, Gt)
        ])
      ])),
      m("div", {
        class: "aw-screen-art",
        style: j(p.value)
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
        (g(!0), v(T, null, W(e.project.nodes, (d) => (g(), v(T, {
          key: d.id
        }, [
          d.visible && !A(r).hidden[d.id] ? (g(), v("div", {
            key: 0,
            class: P(["aw-screen-widget", [
              "aw-border-" + d.style.border,
              "aw-texture-" + d.style.texture,
              "aw-skin-" + (d.style.skin || "default"),
              { selected: e.selectedIds.includes(d.id), locked: d.locked }
            ]]),
            "data-node-id": d.id,
            "data-widget": d.type,
            style: j(b(d)),
            onPointerdown: (x) => c("nodeDown", d, x),
            onDblclick: (x) => c("nodeDoubleClick", d, x),
            onClick: (x) => w(d, "click"),
            onMouseenter: (x) => w(d, "hover")
          }, [
            ["corners", "sweep", "orbit", "gradient"].includes(d.style.border) ? (g(), v("svg", {
              key: 0,
              class: "aw-tech-border",
              viewBox: `0 0 ${d.w} ${d.h}`,
              preserveAspectRatio: "none",
              "aria-hidden": "true"
            }, [
              m("defs", null, [
                m("linearGradient", {
                  id: o + d.id
                }, [...y[0] || (y[0] = [
                  m("stop", {
                    "stop-color": "var(--aw-accent)",
                    "stop-opacity": ".05"
                  }, null, -1),
                  m("stop", {
                    offset: ".5",
                    "stop-color": "var(--aw-accent)"
                  }, null, -1),
                  m("stop", {
                    offset: "1",
                    "stop-color": "var(--aw-accent)",
                    "stop-opacity": ".05"
                  }, null, -1)
                ])], 8, Kt)
              ]),
              d.style.border === "corners" ? (g(), v("path", {
                key: 0,
                d: `M1 26V1H26M${d.w - 26} 1H${d.w - 1}V26M${d.w - 1} ${d.h - 26}V${d.h - 1}H${d.w - 26}M26 ${d.h - 1}H1V${d.h - 26}`,
                fill: "none",
                stroke: "var(--aw-accent)",
                opacity: ".55",
                "stroke-width": "1.4"
              }, null, 8, Zt)) : (g(), v("rect", {
                key: 1,
                x: "1",
                y: "1",
                width: d.w - 2,
                height: d.h - 2,
                rx: d.style.radius,
                fill: "none",
                stroke: `url(#${o + d.id})`,
                "stroke-width": "1",
                class: P({ "aw-border-motion": ["sweep", "orbit"].includes(d.style.border) }),
                "stroke-dasharray": ["sweep", "orbit"].includes(d.style.border) ? `90 ${2 * (d.w + d.h) - 90}` : void 0,
                style: j({ "--border-length": 2 * (d.w + d.h) + "px" })
              }, null, 14, Qt))
            ], 8, Xt)) : N("", !0),
            ae(Dt, {
              node: d,
              rows: A(r).rows(d),
              theme: t.value,
              playing: e.playing,
              assets: e.assets,
              interactive: e.interactive,
              status: A(r).status[d.id],
              onAction: (x, R) => A(r).handle(d, x, R)
            }, null, 8, ["node", "rows", "theme", "playing", "assets", "interactive", "status", "onAction"]),
            A(r).filters[d.id] || A(r).drill[d.id] ? (g(), v("div", _t, [
              m("button", {
                onClick: $e((x) => A(r).clear(d.id), ["stop"])
              }, "← 返回", 8, en),
              m("span", null, $(A(r).drill[d.id]?.name || A(r).filters[d.id]?.value), 1)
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
  setup(e, { expose: a, emit: i }) {
    const n = e, c = i;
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
    let o;
    const f = L(
      () => n.variables && n.project ? {
        ...n.project,
        variables: { ...n.project.variables || {}, ...n.variables }
      } : n.project
    ), p = L(
      () => Te(
        f.value.width,
        f.value.height,
        r.value.w,
        r.value.h,
        n.mode || f.value.fit
      )
    );
    function b(y) {
      const d = t.value?.runtime;
      if (!(!d || !f.value)) {
        if (y) {
          const x = f.value.nodes?.find((R) => R.id === y);
          x && d.refresh(x);
          return;
        }
        f.value.nodes?.filter((x) => !["static", "websocket"].includes(x.data?.kind)).forEach((x) => d.refresh(x));
      }
    }
    function w(y) {
      t.value?.runtime?.setVariables(y);
    }
    function l() {
      return t.value?.runtime;
    }
    return a({ refresh: b, setVariables: w, getRuntime: l }), se(() => {
      o = new ResizeObserver(
        ([y]) => r.value = { w: y.contentRect.width, h: y.contentRect.height }
      ), o.observe(s.value), c("ready", { refresh: b, setVariables: w, getRuntime: l });
    }), ee(() => o?.disconnect()), (y, d) => (g(), v("div", {
      ref_key: "host",
      ref: s,
      class: "aw-player-host"
    }, [
      m("div", {
        class: "aw-player-scaled",
        style: j({
          width: f.value.width * p.value.x + "px",
          height: f.value.height * p.value.y + "px"
        })
      }, [
        ae(tn, {
          ref_key: "canvas",
          ref: t,
          project: f.value,
          playing: e.playing,
          assets: e.assets,
          "public-slug": e.publicSlug,
          request: e.request,
          "transform-response": e.transformResponse,
          "asset-base-url": e.assetBaseUrl,
          components: e.components,
          "resolve-component": e.resolveComponent,
          interactive: !0,
          style: j({ transform: `scale(${p.value.x},${p.value.y})` }),
          onWidgetAction: d[0] || (d[0] = (x) => c("widget-action", x))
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
  qe as c,
  on as d,
  sn as e,
  Be as f,
  rn as h,
  ke as i,
  Fe as m,
  ce as n,
  ne as p,
  Pe as r,
  Xe as t,
  Le as u
};
