import { reactive as Y, watch as te, onScopeDispose as je, provide as ce, inject as de, computed as L, watchEffect as Ce, ref as H, onMounted as ne, onBeforeUnmount as ae, openBlock as g, createElementBlock as w, useId as ge, normalizeStyle as E, normalizeClass as P, createElementVNode as m, Fragment as B, renderList as D, unref as A, createCommentVNode as N, toDisplayString as C, defineAsyncComponent as V, createBlock as W, createTextVNode as ie, createVNode as _, resolveDynamicComponent as Ae, toRef as ue, withModifiers as Oe, renderSlot as Ee } from "vue";
import { a4 as fe, _ as ve, a0 as he, Z as Re, a2 as Te, a5 as Ie, W as Le, E as X, X as oe, Y as se, K as Be, h as be, C as Pe, w as we, H as Ne, o as Fe } from "./context-BTsW59Bx.js";
function F(e, a = "") {
  const n = String(a).trim();
  if (!n) return e;
  const i = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
  if (i.has(n)) return;
  if (e && typeof e == "object" && Object.hasOwn(e, n)) return e[n];
  const l = n.match(/[^.[\]]+|\[[^\]]*\]/g) || [];
  let o = e;
  for (let t of l) {
    if (o == null || typeof o != "object") return;
    if (t.startsWith("[")) {
      t = t.slice(1, -1).trim();
      const r = t.indexOf("=");
      if (r > 0) {
        const s = t.slice(0, r).trim(), u = t.slice(r + 1).trim().replace(/^['"]|['"]$/g, "");
        if (!Array.isArray(o) || i.has(s)) return;
        o = o.find(
          (h) => h && typeof h == "object" && Object.hasOwn(h, s) && String(h[s]) === u
        );
        continue;
      }
      t = t.replace(/^['"]|['"]$/g, "");
    }
    if (i.has(t) || !Object.hasOwn(o, t)) return;
    o = o[t];
  }
  return o;
}
function qe(e, a = 4, n = 120) {
  const i = [], l = (t) => {
    t && !i.includes(t) && i.length < n && i.push(t);
  };
  function o(t, r, s) {
    if (!(i.length >= n)) {
      if (t == null || typeof t != "object" || s >= a) return l(r);
      if (Array.isArray(t)) {
        const u = ["id", "code", "deviceId", "key"].find(
          (h) => t.some((v) => v && typeof v == "object" && v[h] != null && typeof v[h] != "object")
        );
        t.slice(0, 8).forEach((h, v) => {
          const b = u && h && h[u] != null ? `[${u}=${h[u]}]` : `[${v}]`;
          o(h, r + b, s + 1);
        });
      } else
        for (const [u, h] of Object.entries(t))
          o(h, r ? r + "." + u : u, s + 1);
    }
  }
  return o(e, "", 0), i;
}
function gn(e, a) {
  if (e == null || e === "" || !a) return e;
  let n = e;
  if (a.valueMap) {
    const i = String(e).trim().toLowerCase(), l = Object.entries(a.valueMap).find(([o]) => o.trim().toLowerCase() === i);
    l && (n = l[1]);
  }
  if (a.scale !== void 0 || a.offset !== void 0) {
    const i = Number(typeof n == "boolean" ? n : String(n).trim());
    String(n).trim() !== "" && Number.isFinite(i) && (n = Math.round((i * (a.scale ?? 1) + (a.offset ?? 0)) * 1e9) / 1e9);
  }
  return n;
}
function me(e, a = 500) {
  return (Array.isArray(e) ? e : Array.isArray(e?.data) ? e.data : Array.isArray(e?.rows) ? e.rows : e && typeof e == "object" ? [e] : []).slice(0, Math.min(2e3, Math.max(1, Number(a) || 500))).map(
    (i, l) => i && typeof i == "object" && !Array.isArray(i) ? i : { name: String(l + 1), value: i }
  );
}
function vn(e) {
  return Object.entries(e || {}).map(([a, n]) => `${a}=${n}`).join(`
`);
}
function bn(e) {
  const a = e.split(/\r?\n/).map((n) => {
    const i = n.indexOf("=");
    return i > 0 ? [n.slice(0, i).trim(), n.slice(i + 1).trim()] : null;
  }).filter(
    (n) => n && n[0] && !["__proto__", "constructor", "prototype"].includes(n[0])
  );
  return a.length ? Object.fromEntries(a) : void 0;
}
const pe = /* @__PURE__ */ Symbol("astra-source-runtime"), ke = /* @__PURE__ */ Symbol("astra-source-catalog"), wn = ["static", "http", "websocket", "sql", "host"];
function pn(e = "http", a = "") {
  return {
    id: a,
    name: "新数据源",
    kind: e,
    value: [],
    url: "",
    method: "GET",
    headers: {},
    body: "",
    path: "",
    interval: 3e3,
    timeout: 1e4,
    sql: "SELECT name, value FROM screen_metrics ORDER BY value DESC LIMIT 20",
    params: [],
    sampleFields: []
  };
}
function Q(e, a = {}, n = !1) {
  return String(e || "").replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (i, l) => {
    const o = String(Object.hasOwn(a, l) ? a[l] ?? "" : "");
    return n ? encodeURIComponent(o) : o;
  });
}
function ze(e) {
  const a = /* @__PURE__ */ new Set();
  function n(i) {
    if (!(!i || typeof i != "object"))
      for (const [l, o] of Object.entries(i))
        ["sourceId", "powerSourceId", "alarmSourceId"].includes(l) && typeof o == "string" && o ? a.add(o) : o && typeof o == "object" && n(o);
  }
  for (const i of e?.nodes || [])
    i.data?.kind === "source" && i.data.sourceId && a.add(i.data.sourceId), i.type === "scada" && n(i.props?.scadaProject?.hmi?.views);
  return [...a].sort();
}
function J(e, a) {
  if (!a.path?.trim()) return e;
  const n = F(e, a.path);
  if (n === void 0) throw Error("未找到数据路径 " + a.path);
  return n;
}
function De(e, a) {
  const n = Q(e.url, a, !0);
  if (!/^wss?:\/\//i.test(n)) throw Error("请输入 ws:// 或 wss:// 地址");
  return n;
}
function We(e, a) {
  return a ? new Promise((n, i) => {
    const l = () => {
      const o = Error("请求已取消");
      o.name = "AbortError", i(o);
    };
    if (a.aborted) {
      Promise.resolve(e).catch(() => {
      }), l();
      return;
    }
    a.addEventListener("abort", l, { once: !0 }), Promise.resolve(e).then(n, i).finally(() => a.removeEventListener("abort", l));
  }) : e;
}
async function xe(e, a = {}, n = {}) {
  if (e.kind === "static") return J(e.value, e);
  if (e.kind === "host") throw Error("宿主推送数据源需要由播放器提供数据");
  if (e.kind === "websocket") throw Error("WebSocket 数据源需要建立连接");
  let i;
  if (e.kind === "sql") {
    const l = await fetch(
      fe(
        n.publicSlug ? `/api/public/${encodeURIComponent(n.publicSlug)}/query` : "/api/query"
      ),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: n.signal,
        body: JSON.stringify(
          n.publicSlug ? { sourceId: e.id, variables: a } : { projectId: a.projectId, query: e.sql, params: e.params || [] }
        )
      }
    );
    if (!l.ok) throw Error("SQL 请求失败（" + l.status + "）");
    i = await l.json();
  } else if (e.kind === "http") {
    const l = Q(e.url, a, !0);
    if (!/^(https?:\/\/|\/(?!\/))/i.test(l)) throw Error("请输入 HTTP/HTTPS 或站内接口地址");
    const o = Object.fromEntries(
      Object.entries(e.headers || {}).map(([s, u]) => [s, Q(u, a)])
    ), t = e.method === "POST" ? "POST" : "GET", r = t === "POST" && e.body ? Q(e.body, a) : void 0;
    if (typeof n.request == "function")
      i = await We(
        n.request({
          url: l,
          method: t,
          headers: o,
          body: r,
          signal: n.signal,
          source: e,
          variables: a
        }),
        n.signal
      );
    else {
      r && !Object.keys(o).some((u) => u.toLowerCase() === "content-type") && (o["Content-Type"] = "application/json");
      const s = await fetch(l.startsWith("/api/") ? fe(l) : l, {
        method: t,
        headers: o,
        body: r,
        signal: n.signal,
        cache: "no-store"
      });
      if (!s.ok) throw Error("HTTP " + s.status);
      i = await s.json();
    }
  } else throw Error("不支持的数据源类型");
  return typeof n.transformResponse == "function" && (i = n.transformResponse(i, e)), J(i, e);
}
function Se(e, a, n, i) {
  const l = new WebSocket(De(e, a));
  let o = setTimeout(() => s("等待首条消息超时"), Math.max(500, e.timeout || 1e4)), t = !1;
  function r() {
    t || (t = !0, clearTimeout(o), l.onmessage = l.onerror = l.onclose = null, l.close());
  }
  function s(u) {
    t || (r(), i(u));
  }
  return l.onmessage = (u) => {
    if (!t)
      try {
        const h = J(JSON.parse(u.data), e);
        clearTimeout(o), n(h);
      } catch (h) {
        s(h.message || "WebSocket 消息不是有效 JSON");
      }
  }, l.onerror = () => s("WebSocket 连接失败"), l.onclose = (u) => s("WebSocket 已断开（" + u.code + "）"), r;
}
async function kn(e, a = {}, n = {}) {
  const i = new AbortController(), l = setTimeout(() => i.abort(), Math.max(500, e.timeout || 1e4));
  let o;
  try {
    const t = e.kind === "websocket" ? await new Promise((r, s) => {
      try {
        o = Se(e, a, r, (u) => s(Error(u))), i.signal.addEventListener("abort", () => s(Error("连接超时")), {
          once: !0
        });
      } catch (u) {
        s(u);
      }
    }) : await xe(e, a, { ...n, signal: i.signal });
    return { payload: t, fields: qe(t) };
  } finally {
    clearTimeout(l), o?.(), i.abort();
  }
}
function Ue(e, a, n, i = {}) {
  const l = Y({}), o = Y({}), t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  let s = !1;
  const u = () => i.usedIds ? new Set(i.usedIds.value) : null;
  function h(y) {
    const f = t.get(y);
    f && (f.active = !1, f.controller?.abort(), f.close?.(), clearTimeout(f.timer), t.delete(y));
  }
  function v(y, f) {
    l[y] = f, o[y] = { state: "ready", message: "已更新", time: Date.now() };
  }
  function b(y, f) {
    const $ = y.id, x = { active: !0, signature: f, retry: 1e3 };
    t.set($, x);
    const O = () => !s && x.active && t.get($) === x;
    if (y.kind === "static") {
      try {
        v($, J(y.value, y));
      } catch (k) {
        o[$] = { state: "error", message: k.message };
      }
      return;
    }
    if (y.kind === "host") {
      o[$] = { state: "waiting", message: "等待宿主推送" }, r.has($) && n.value && v($, J(r.get($), y));
      return;
    }
    if (!n.value || typeof document < "u" && document.hidden) {
      o[$] = { state: "paused", message: "已暂停" };
      return;
    }
    if (y.kind === "websocket") {
      const k = () => {
        if (!O()) return;
        o[$] = { state: "loading", message: "连接中" };
        const j = (R) => {
          O() && (o[$] = { state: "error", message: R }, x.timer = setTimeout(k, x.retry), x.retry = Math.min(3e4, x.retry * 2));
        };
        try {
          x.close = Se(
            y,
            a.value,
            (R) => {
              O() && (x.retry = 1e3, v($, R));
            },
            j
          );
        } catch (R) {
          j(R.message);
        }
      };
      k();
      return;
    }
    const T = async () => {
      if (!O() || !n.value || typeof document < "u" && document.hidden)
        return;
      x.controller?.abort();
      const k = new AbortController();
      x.controller = k, o[$] = { state: "loading", message: "更新中" };
      const j = setTimeout(() => k.abort(), Math.max(500, y.timeout || 1e4));
      try {
        const R = await xe(y, a.value, {
          ...i,
          signal: k.signal
        });
        O() && x.controller === k && !k.signal.aborted && v($, R);
      } catch (R) {
        O() && x.controller === k && (o[$] = {
          state: "error",
          message: R.name === "AbortError" ? "请求超时或已取消" : R.message
        });
      } finally {
        clearTimeout(j), O() && x.controller === k && y.interval !== 0 && (clearTimeout(x.timer), x.timer = setTimeout(T, Math.max(500, y.interval || 3e3)));
      }
    };
    x.poll = T, T();
  }
  function c() {
    const y = u(), f = (e.value || []).filter((x) => !y || y.has(x.id)), $ = new Set(f.map((x) => x.id));
    for (const x of t.keys())
      $.has(x) || (h(x), delete l[x], delete o[x], r.delete(x));
    for (const x of f) {
      const O = JSON.stringify([
        x,
        a.value,
        n.value,
        typeof document < "u" && document.hidden
      ]);
      if (t.get(x.id)?.signature === O) continue;
      const T = t.get(x.id);
      h(x.id), T && T.sourceSignature !== JSON.stringify(x) && delete l[x.id], b(x, O);
      const k = t.get(x.id);
      k && (k.sourceSignature = JSON.stringify(x));
    }
  }
  const S = te(
    () => [e.value, a.value, n.value, i.usedIds?.value],
    c,
    { deep: !0, immediate: !0 }
  );
  typeof document < "u" && document.addEventListener("visibilitychange", c);
  function d(y) {
    const f = t.get(y);
    if (!f) return;
    if (f.poll) {
      clearTimeout(f.timer), f.poll();
      return;
    }
    const $ = e.value?.find((x) => x.id === y);
    $ && ["websocket", "static"].includes($.kind) && (h(y), b($, f.signature), t.get(y).sourceSignature = JSON.stringify($));
  }
  function p() {
    for (const y of t.keys()) d(y);
  }
  function M(y, f) {
    const $ = e.value?.find((x) => x.id === y);
    return !$ || $.kind !== "host" ? !1 : (r.set(y, f), t.has(y) && n.value && v(y, J(f, $)), !0);
  }
  return je(() => {
    s = !0, S();
    for (const y of t.keys()) h(y);
    typeof document < "u" && document.removeEventListener("visibilitychange", c);
  }), { payloads: l, statuses: o, refresh: d, refreshAll: p, publish: M };
}
function He(e, a) {
  ce(pe, e), ce(ke, a);
}
function xn() {
  return { runtime: de(pe, null), catalog: de(ke, null) };
}
const Sn = F, $n = (e, a) => Q(e, a, !0);
function Ge(e, a, n = {}) {
  const i = L(() => e.value.dataSources || []), l = L(() => ({ ...e.value.variables, projectId: e.value.id })), o = L(() => ze(e.value)), t = Ue(i, l, a, { ...n, usedIds: o }), r = Y({}), s = Y({}), u = Y({}), h = Y({});
  Ce(() => {
    const d = new Set(e.value.nodes.map((p) => p.id));
    for (const p of Object.keys(r)) d.has(p) || delete r[p];
    for (const p of e.value.nodes)
      r[p.id] = p.data.kind === "static" ? { state: "static", message: "静态数据" } : t.statuses[p.data.sourceId] || {
        state: "waiting",
        message: "请选择数据源"
      };
  });
  function v(d) {
    const p = d.data, M = p.kind === "static" ? p.rows : F(t.payloads[p.sourceId], p.path || "");
    let y = me(M, p.maxRows);
    const f = s[d.id];
    return f && y.some(($) => Object.hasOwn($, f.key)) && (y = y.filter(($) => String($[f.key]) === String(f.value))), h[d.id]?.rows || y;
  }
  function b(d) {
    d?.data?.kind === "source" && d.data.sourceId && t.refresh(d.data.sourceId);
  }
  function c(d = {}) {
    d && typeof d == "object" && (e.value.variables = { ...e.value.variables || {}, ...d });
  }
  function S(d, p, M = {}) {
    if (p === "scada") {
      n.onAction?.({ node: d, on: p, row: M, event: null, value: M?.value });
      return;
    }
    const y = (d.events || []).filter((f) => f.on === p);
    if (!y.length) {
      n.emitAllActions && n.onAction?.({ node: d, on: p, row: M, event: null, value: void 0 });
      return;
    }
    for (const f of y) {
      const $ = typeof f.value == "string" && f.value.startsWith("$") ? F(M, f.value.slice(1)) : f.value;
      if (f.action === "emit") {
        n.onAction?.({ node: d, on: p, row: M, event: f, value: $ });
        continue;
      }
      if (f.action === "link") {
        try {
          const O = new URL(String($ || f.url || ""), location.origin);
          ["http:", "https:"].includes(O.protocol) && window.open(O.href, "_blank", "noopener,noreferrer");
        } catch {
        }
        continue;
      }
      const x = f.target === "*" ? e.value.nodes : e.value.nodes.filter((O) => O.id === f.target);
      for (const O of x)
        if (f.action === "filter" && (s[O.id] = { key: f.key || "name", value: $ }), f.action === "refresh" && b(O), f.action === "toggle" && (u[O.id] = !u[O.id]), f.action === "drill") {
          const T = F(M, f.key || "children");
          Array.isArray(T) && (h[O.id] = { rows: me(T), name: M.name || "下钻数据" });
        }
    }
  }
  return {
    rows: v,
    status: r,
    filters: s,
    hidden: u,
    drill: h,
    refresh: b,
    setVariables: c,
    handle: S,
    sourceRuntime: t,
    publish: t.publish,
    clear(d) {
      delete s[d], delete h[d];
    }
  };
}
const Ve = {
  __name: "ParticleBackground",
  props: { background: Object, color: String, playing: Boolean },
  setup(e) {
    const a = e, n = H();
    let i, l, o, t = 0, r = 0, s = 0, u = [];
    const h = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function v() {
      const c = n.value.parentElement.getBoundingClientRect();
      r = Math.max(1, c.width), s = Math.max(1, c.height);
      const S = Math.min(devicePixelRatio, 1.5);
      n.value.width = r * S, n.value.height = s * S, i.setTransform(S, 0, 0, S, 0, 0), u = Array.from(
        { length: Math.min(100, Math.max(10, a.background.density || 50)) },
        (d, p) => ({
          x: (Math.sin(p * 43.7) * 4253.2 % 1 + 1) % 1 * r,
          y: (Math.cos(p * 29.4) * 3451.7 % 1 + 1) % 1 * s,
          r: 1 + p % 3 * 0.4,
          vx: (p % 2 ? 1 : -1) * (0.06 + p % 4 * 0.02),
          vy: (p % 3 - 1) * 0.08
        })
      ), b(0, !0);
    }
    function b(c, S = !1) {
      if (S || (o = requestAnimationFrame(b)), !i || !S && (document.hidden || (!a.playing || h) && t > 0 || c - t < 40))
        return;
      const d = t ? Math.min(50, c - t) : 16;
      t = c, i.clearRect(0, 0, r, s);
      const p = a.background.type, M = a.color || "#6ce5c0";
      if (i.strokeStyle = M, i.fillStyle = M, i.globalAlpha = a.background.opacity ?? 0.35, !["plain", "grid"].includes(p))
        for (let y = 0; y < u.length; y++) {
          const f = u[y];
          if (a.playing && !h && (f.x = (f.x + f.vx * d / 16 * (a.background.speed || 0.5) + r) % r, f.y = (f.y + f.vy * d / 16 * (a.background.speed || 0.5) + s) % s), i.beginPath(), p === "bokeh") {
            const $ = i.createRadialGradient(f.x, f.y, 0, f.x, f.y, 14 + f.r * 10);
            $.addColorStop(0, M + "30"), $.addColorStop(1, M + "00"), i.fillStyle = $, i.arc(f.x, f.y, 14 + f.r * 10, 0, Math.PI * 2);
          } else
            i.fillStyle = M, i.arc(f.x, f.y, f.r * 0.6, 0, Math.PI * 2);
          if (i.fill(), p === "mesh") {
            for (let $ = y + 1; $ < u.length; $++) {
              const x = u[$], O = Math.hypot(x.x - f.x, x.y - f.y);
              O < r * 0.13 && (i.globalAlpha = (1 - O / (r * 0.13)) * 0.07 * (a.background.opacity || 0.35), i.beginPath(), i.moveTo(f.x, f.y), i.lineTo(x.x, x.y), i.lineWidth = 0.6, i.stroke());
            }
            i.globalAlpha = a.background.opacity ?? 0.35;
          }
          p === "lines" && y % 5 === 0 && (i.globalAlpha = 0.1, i.beginPath(), i.moveTo(f.x, f.y), i.lineTo(f.x + r * 0.09, f.y - r * 0.06), i.stroke(), i.globalAlpha = a.background.opacity ?? 0.35);
        }
    }
    return ne(() => {
      i = n.value.getContext("2d"), l = new ResizeObserver(v), l.observe(n.value.parentElement), v(), o = requestAnimationFrame(b);
    }), te(
      () => a.background.density,
      () => {
        i && v();
      }
    ), ae(() => {
      cancelAnimationFrame(o), l?.disconnect();
    }), (c, S) => (g(), w("canvas", {
      ref_key: "host",
      ref: n,
      class: "aw-particles",
      "aria-hidden": "true"
    }, null, 512));
  }
};
function Ye(e, a = {}) {
  if (e.props.headerConfig) return e.props.headerConfig;
  const n = ve(he.find((i) => i.id === e.props.preset) || he[0]);
  return n.title = e.props.text ?? n.title, n.subtitle = e.props.subtitle ?? n.subtitle, n.fontSize = e.props.titleSize || (e.style.fontSize !== 14 ? e.style.fontSize : 34), n.titleColor = e.style.color || a.text || n.titleColor, n.fontFamily = e.style.fontFamily || n.fontFamily, n.fontWeight = Number(e.style.fontWeight) || n.fontWeight, n.titleGradient = !!e.style.gradient, n.titleGradientTo = e.style.gradientTo || n.titleGradientTo, n;
}
function Mn(e, a) {
  const n = Re(a);
  return e.props.headerConfig = n, Object.assign(e.props, {
    preset: n.presetId,
    title: n.title,
    text: n.title,
    subtitle: n.subtitle,
    titleSize: n.fontSize
  }), n;
}
function jn(e, a) {
  const n = ve(a);
  return n.title = e.title, n.subtitle = e.subtitle, n;
}
const Je = 1600;
function Ke(e, a = "line") {
  if (!e?.length) return "";
  const n = (o) => Math.round(o * 100) / 100, i = `M${n(e[0].x)} ${n(e[0].y)}`;
  if (a !== "curve" || e.length < 3)
    return i + e.slice(1).map((o) => `L${n(o.x)} ${n(o.y)}`).join("");
  let l = i;
  for (let o = 0; o < e.length - 1; o++) {
    const t = e[Math.max(0, o - 1)], r = e[o], s = e[o + 1], u = e[Math.min(o + 2, e.length - 1)];
    l += `C${n(r.x + (s.x - t.x) / 6)} ${n(r.y + (s.y - t.y) / 6)},${n(s.x - (u.x - r.x) / 6)} ${n(s.y - (u.y - r.y) / 6)},${n(s.x)} ${n(s.y)}`;
  }
  return l;
}
function Xe(e) {
  return e.map((a) => ({ x: Je - a.x, y: a.y }));
}
const I = 0.04, ye = 0.12, Z = 64, q = (e, a, n) => ({ x: e.x + (a.x - e.x) * n, y: e.y + (a.y - e.y) * n }), G = (e, a) => e.x * a.y - e.y * a.x, z = (e, a) => ({ x: e.x - a.x, y: e.y - a.y }), K = (e, a) => Math.hypot(e.x - a.x, e.y - a.y), Qe = (e) => Math.round(e * 100) / 100;
function ee(e, a) {
  const n = q(e[0], e[1], a), i = q(e[1], e[2], a), l = q(e[2], e[3], a), o = q(n, i, a), t = q(i, l, a), r = q(o, t, a);
  return [
    [e[0], n, o, r],
    [r, t, l, e[3]]
  ];
}
function Ze(e, a) {
  return e.slice(1).map((n, i) => {
    const l = e[i];
    if (a !== "curve" || e.length < 3) return [l, n];
    const o = e[Math.max(0, i - 1)], t = e[Math.min(e.length - 1, i + 2)];
    return [
      l,
      { x: l.x + (n.x - o.x) / 6, y: l.y + (n.y - o.y) / 6 },
      { x: n.x - (t.x - l.x) / 6, y: n.y - (t.y - l.y) / 6 },
      n
    ];
  });
}
function _e(e, a) {
  const n = Ze(e, a.kind), i = [], l = [0];
  let o = 0;
  function t(s, u, h, v, b) {
    const c = K(s, u);
    c < 1e-8 || (i.push({ a: s, b: u, segment: h, t0: v, t1: b, start: o, end: o + c, index: i.length }), o += c);
  }
  function r(s, u, h = 0, v = 1, b = 0) {
    const c = K(s[0], s[3]), S = K(s[0], s[1]) + K(s[1], s[2]) + K(s[2], s[3]), d = Math.max(
      Math.abs(G(z(s[1], s[0]), z(s[3], s[0]))),
      Math.abs(G(z(s[2], s[0]), z(s[3], s[0])))
    ) / Math.max(c, 1e-8);
    if (b >= 12 || d <= ye && S - c <= ye) {
      t(s[0], s[3], u, h, v);
      return;
    }
    const [p, M] = ee(s, 0.5), y = (h + v) / 2;
    r(p, u, h, y, b + 1), r(M, u, y, v, b + 1);
  }
  return n.forEach((s, u) => {
    s.length === 2 ? t(s[0], s[1], u, 0, 1) : r(s, u), l.push(o);
  }), { points: e, line: a, curves: n, edges: i, anchors: l, length: o, start: 0, end: o };
}
function U(e, a) {
  if (!e.edges.length) return { point: e.points[0], segment: 0, t: 0 };
  const n = Math.max(0, Math.min(e.length, a));
  let i = 0, l = e.edges.length - 1;
  for (; i < l; ) {
    const s = i + l >> 1;
    e.edges[s].end < n ? i = s + 1 : l = s;
  }
  const o = e.edges[i], t = o.t0 + (o.t1 - o.t0) * (n - o.start) / (o.end - o.start), r = e.curves[o.segment];
  return {
    point: r.length === 2 ? q(r[0], r[1], t) : ee(r, t)[0][3],
    segment: o.segment,
    t
  };
}
function $e(e) {
  const a = [];
  for (let n = Math.floor(Math.min(e.a.x, e.b.x) / Z); n <= Math.floor(Math.max(e.a.x, e.b.x) / Z); n++)
    for (let i = Math.floor(Math.min(e.a.y, e.b.y) / Z); i <= Math.floor(Math.max(e.a.y, e.b.y) / Z); i++)
      a.push(n + ":" + i);
  return a;
}
function et(e) {
  if (e.grid) return e.grid;
  const a = /* @__PURE__ */ new Map();
  for (const n of e.edges)
    for (const i of $e(n))
      a.has(i) || a.set(i, []), a.get(i).push(n);
  return e.grid = a;
}
function tt(e, a) {
  if (Math.max(e.a.x, e.b.x) < Math.min(a.a.x, a.b.x) - 1e-7 || Math.max(a.a.x, a.b.x) < Math.min(e.a.x, e.b.x) - 1e-7 || Math.max(e.a.y, e.b.y) < Math.min(a.a.y, a.b.y) - 1e-7 || Math.max(a.a.y, a.b.y) < Math.min(e.a.y, e.b.y) - 1e-7)
    return null;
  const n = z(e.b, e.a), i = z(a.b, a.a), l = z(a.a, e.a), o = G(n, i), t = e.end - e.start, r = a.end - a.start;
  if (Math.abs(o) > 1e-8 * t * r) {
    const S = G(l, i) / o, d = G(l, n) / o;
    return S < -1e-7 || S > 1 + 1e-7 || d < -1e-7 || d > 1 + 1e-7 ? null : {
      a: e.start + Math.max(0, Math.min(1, S)) * t,
      b: a.start + Math.max(0, Math.min(1, d)) * r,
      sine: Math.abs(o) / (t * r)
    };
  }
  if (Math.abs(G(l, n)) / t > 1e-5) return null;
  const s = (S, d) => S.x * d.x + S.y * d.y, u = s(l, n) / (t * t), h = u + s(i, n) / (t * t), v = Math.max(0, Math.min(u, h)), b = Math.min(1, Math.max(u, h));
  if ((b - v) * t < I) return null;
  const c = (S) => {
    const d = q(e.a, e.b, S);
    return a.start + s(z(d, a.a), i) / r;
  };
  return { overlap: !0, a: e.start + v * t, aEnd: e.start + b * t, b: c(v), bEnd: c(b) };
}
function re(e, a, n = !1) {
  const i = [], l = et(a), o = (t, r) => {
    const s = Math.max(t.start, r.start), u = Math.min(t.end, r.end);
    return u - s < 1e-8 ? null : {
      ...t,
      a: q(t.a, t.b, (s - t.start) / (t.end - t.start)),
      b: q(t.a, t.b, (u - t.start) / (t.end - t.start)),
      start: s,
      end: u
    };
  };
  for (const t of e.edges) {
    const r = o(t, e);
    if (!r) continue;
    const s = /* @__PURE__ */ new Set();
    for (const u of $e(r))
      for (const h of l.get(u) || []) {
        if (s.has(h.index) || (s.add(h.index), n && h.index <= r.index || h.end < a.start - I || h.start > a.end + I))
          continue;
        const v = o(h, a);
        if (!v) continue;
        const b = tt(r, v);
        if (b) {
          if (!b.overlap) {
            if (n && h.index === r.index + 1 || b.a <= e.start + I || b.a >= e.end - I || b.b <= a.start + I || b.b >= a.end - I)
              continue;
            const c = z(
              U(e, b.a - 0.75).point,
              U(a, b.b).point
            ), S = z(
              U(e, b.a + 0.75).point,
              U(a, b.b).point
            ), d = z(
              U(a, b.b + 0.75).point,
              U(a, b.b - 0.75).point
            );
            if (G(c, d) * G(S, d) >= -1e-12) continue;
          }
          i.push(b);
        }
      }
  }
  return i;
}
function nt(e) {
  const a = re(e, e, !0);
  for (const n of a)
    n.overlap ? e.end = Math.min(e.end, Math.max(0, n.a)) : e.end = Math.min(e.end, n.a);
}
function at(e, a) {
  const n = re(e, a), i = n.filter((t) => !t.overlap), l = n.filter((t) => t.overlap).sort((t, r) => t.a - r.a);
  for (let t = 0; t < l.length; ) {
    let r = l[t].aEnd, s = t + 1;
    for (; s < l.length && l[s].a <= r + I; )
      r = Math.max(r, l[s].aEnd), s++;
    const u = (l[t].a + r) / 2, h = l.slice(t, s).find((v) => u >= v.a - I && u <= v.aEnd + I);
    h && i.push({ a: u, b: h.b + (h.bEnd - h.b) * (u - h.a) / (h.aEnd - h.a) }), t = s;
  }
  const o = i.filter((t) => t.a >= e.start && t.a <= e.end && t.b >= a.start && t.b <= a.end).sort((t, r) => Math.max(t.a, t.b) - Math.max(r.a, r.b))[0];
  o && (e.end = Math.min(e.end, o.a), a.end = Math.min(a.end, o.b));
}
function it(e, a, n) {
  const i = a.flatMap(
    (o) => re(o, e).map((t) => ({ ...t, other: o }))
  ), l = i.filter((o) => o.overlap).map((o) => ({ start: Math.min(o.b, o.bEnd), end: Math.max(o.b, o.bEnd) })).sort((o, t) => o.start - t.start);
  for (const o of l)
    o.end <= e.start + I || (o.start <= e.start + I ? e.start = Math.min(e.end, o.end) : e.end = Math.min(e.end, o.start));
  for (const o of i) {
    if (o.overlap || o.b <= e.start + I || o.b >= e.end - I || o.a < o.other.start || o.a > o.other.end)
      continue;
    if (e.end - o.b < 1.5 && o.other.end - o.a < 1.5) {
      e.end = o.b, o.other.end = o.a;
      continue;
    }
    const t = n(e.line) + n(o.other.line) + 0.6, r = t / Math.max(o.sine, 0.4);
    e.end = Math.max(e.start, Math.min(e.end, o.b - r));
  }
}
function ot(e) {
  const { points: a, line: n, length: i, start: l, end: o } = e, t = l > I || o < i - I;
  if (o - l < I) return { d: "", points: [], trimmed: !0, start: null, end: null };
  if (!t)
    return {
      d: Ke(a, n.kind),
      points: a,
      trimmed: !1,
      start: a[0],
      end: a.at(-1)
    };
  const r = U(e, l), s = U(e, o), u = Qe;
  let h = `M${u(r.point.x)} ${u(r.point.y)}`;
  for (let b = r.segment; b <= s.segment; b++) {
    let c = e.curves[b], S = b === r.segment ? r.t : 0, d = b === s.segment ? s.t : 1;
    if (!(d - S < 1e-8))
      if (c.length === 2) {
        const p = q(c[0], c[1], d);
        h += `L${u(p.x)} ${u(p.y)}`;
      } else
        d < 1 && (c = ee(c, d)[0]), S > 0 && (c = ee(c, S / d)[1]), h += `C${u(c[1].x)} ${u(c[1].y)},${u(c[2].x)} ${u(c[2].y)},${u(c[3].x)} ${u(c[3].y)}`;
  }
  const v = [
    r.point,
    ...a.filter(
      (b, c) => e.anchors[c] > l + I && e.anchors[c] < o - I
    ),
    s.point
  ];
  return { d: h, points: v, trimmed: !0, start: r.point, end: s.point };
}
function st(e, a = (n) => (n.width || 1) / 2) {
  const n = [], i = /* @__PURE__ */ new Map(), l = (t) => (i.has(t) || i.set(t, a(t)), i.get(t));
  return e.filter((t) => t.visible !== !1).map((t) => {
    const r = (t.mirror ? [t.points, Xe(t.points)] : [t.points]).map(
      (s) => _e(s, t)
    );
    r.forEach(nt), r.length === 2 && at(...r);
    for (const s of r) it(s, n, l);
    return n.push(...r.filter((s) => s.end - s.start > I)), { line: t, routes: r };
  }).map(({ line: t, routes: r }) => ({ line: t, paths: r.map(ot) }));
}
const rt = (e, a) => {
  const n = e.__vccOpts || e;
  for (const [i, l] of a)
    n[i] = l;
  return n;
}, lt = ["viewBox", "preserveAspectRatio", "aria-label"], ct = ["id"], dt = ["stop-color"], ut = ["stop-color"], ft = ["id", "height"], ht = ["stdDeviation"], mt = ["height", "fill", "opacity"], yt = ["height", "viewBox"], gt = ["href", "width", "height", "opacity"], vt = ["stroke", "opacity", "data-effect"], bt = ["d", "stroke-width"], wt = ["d", "stroke-width", "filter", "stroke-dasharray"], pt = ["transform", "opacity"], kt = ["d", "stroke-width", "filter", "stroke-dasharray"], xt = ["d", "stroke", "stroke-width", "stroke-dasharray"], St = ["transform"], $t = ["stroke-width"], Mt = ["font-family"], jt = ["x", "y", "fill", "font-size", "letter-spacing", "font-weight"], Ct = ["x", "y", "fill", "font-size", "letter-spacing", "opacity"], At = {
  __name: "HeaderRenderer",
  props: {
    config: { type: Object, required: !0 },
    playing: { type: Boolean, default: !0 },
    resolvedPaths: { type: Array, default: null }
  },
  setup(e) {
    const a = e, n = "hdr-" + ge().replace(/[^a-z0-9]/gi, ""), i = L(
      () => (a.resolvedPaths || st(a.config.lines, Te)).map(({ line: l, paths: o }) => ({
        line: l,
        segments: Le(l),
        paths: o.filter((t) => t.d).map((t) => ({ ...t, nodes: Ie(t.points) }))
      }))
    );
    return (l, o) => (g(), w("svg", {
      class: P(["header-composition", { "header-paused": !e.playing }]),
      viewBox: `0 0 1600 ${e.config.height}`,
      style: E({ aspectRatio: `1600 / ${e.config.height}` }),
      preserveAspectRatio: e.config.fit === "contain" ? "xMidYMid meet" : e.config.fit === "cover" ? "xMidYMid slice" : "none",
      role: "img",
      "aria-label": e.config.title,
      xmlns: "http://www.w3.org/2000/svg"
    }, [
      m("defs", null, [
        m("linearGradient", {
          id: n + "-title",
          x1: "0",
          y1: "0",
          x2: "1",
          y2: "1"
        }, [
          m("stop", {
            "stop-color": e.config.titleColor
          }, null, 8, dt),
          m("stop", {
            offset: "1",
            "stop-color": e.config.titleGradientTo || e.config.titleColor
          }, null, 8, ut)
        ], 8, ct),
        (g(!0), w(B, null, D(e.config.lines, (t) => (g(), w("filter", {
          id: n + t.id,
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
          }, null, 8, ht)
        ], 8, ft))), 128))
      ]),
      m("rect", {
        width: "1600",
        height: e.config.height,
        fill: e.config.bgColor,
        opacity: e.config.bgOpacity ?? 1
      }, null, 8, mt),
      (g(), w("svg", {
        width: "1600",
        height: e.config.height,
        viewBox: `${e.config.background.crop.x} ${e.config.background.crop.y} ${e.config.background.crop.w} ${e.config.background.crop.h}`,
        preserveAspectRatio: "none"
      }, [
        m("image", {
          href: A(X)(e.config.background.url),
          width: e.config.background.width,
          height: e.config.background.height,
          preserveAspectRatio: "none",
          opacity: e.config.background.opacity,
          style: E({ filter: e.config.background.filter || "none" })
        }, null, 12, gt)
      ], 8, yt)),
      (g(!0), w(B, null, D(i.value, ({ line: t, segments: r, paths: s }) => (g(), w("g", {
        key: t.id,
        stroke: t.color,
        fill: "none",
        "stroke-linecap": "round",
        opacity: t.opacity,
        class: P({ "header-spectrum": t.effect === "neon" }),
        style: E({ "--duration": t.duration + "s" }),
        "data-effect": t.effect
      }, [
        (g(!0), w(B, null, D(s, (u, h) => (g(), w("g", { key: h }, [
          m("path", {
            d: u.d,
            "stroke-width": t.width * 0.5,
            opacity: ".16"
          }, null, 8, bt),
          t.effect === "trail" && t.glow > 0 ? (g(), w("path", {
            key: 0,
            d: u.d,
            pathLength: "1000",
            "stroke-width": t.width * 2.2,
            filter: `url(#${n + t.id})`,
            opacity: ".2",
            "stroke-dasharray": A(se)(r[0]),
            style: E(A(oe)(t, r[0])),
            class: "header-motion-travel"
          }, null, 12, wt)) : N("", !0),
          (g(!0), w(B, null, D(r, (v, b) => (g(), w("g", {
            key: t.effect + "-" + b,
            transform: v.shift ? `translate(0 ${v.shift * t.width})` : void 0,
            opacity: v.opacity
          }, [
            t.glow > 0 && t.effect !== "trail" ? (g(), w("path", {
              key: 0,
              d: u.d,
              pathLength: "1000",
              "stroke-width": t.width * v.width * 2.5,
              filter: `url(#${n + t.id})`,
              opacity: ".55",
              "stroke-dasharray": A(se)(v),
              style: E(A(oe)(t, v)),
              class: P("header-motion-" + v.motion)
            }, null, 14, kt)) : N("", !0),
            m("path", {
              d: u.d,
              pathLength: "1000",
              stroke: v.white ? "#f1fcff" : void 0,
              "stroke-width": t.width * v.width,
              "stroke-dasharray": A(se)(v),
              style: E(A(oe)(t, v)),
              class: P("header-motion-" + v.motion)
            }, null, 14, xt)
          ], 8, pt))), 128)),
          t.effect === "ripple" ? (g(), w("g", {
            key: 1,
            style: E({ "--duration": t.duration + "s" })
          }, [
            (g(!0), w(B, null, D(u.nodes, (v, b) => (g(), w("g", {
              key: b,
              transform: `translate(${v.x} ${v.y})`
            }, [
              m("circle", {
                class: "header-node-ripple",
                r: "5",
                "stroke-width": t.width * 0.65,
                style: E({ animationDelay: -(b * t.duration / 3) + "s" })
              }, null, 12, $t),
              m("circle", {
                r: "2",
                fill: "currentColor",
                style: E({ color: t.color }),
                stroke: "none"
              }, null, 4)
            ], 8, St))), 128))
          ], 4)) : N("", !0)
        ]))), 128))
      ], 14, vt))), 128)),
      m("g", {
        "text-anchor": "middle",
        "font-family": e.config.fontFamily || "sans-serif",
        style: E({
          filter: e.config.textGlow ? `drop-shadow(0 0 ${e.config.textGlow}px ${e.config.titleColor})` : void 0
        })
      }, [
        m("text", {
          x: e.config.titleX,
          y: e.config.titleY,
          fill: e.config.titleGradient ? `url(#${n}-title)` : e.config.titleColor,
          "font-size": e.config.fontSize,
          "letter-spacing": e.config.letterSpacing,
          "font-weight": e.config.fontWeight || 600,
          style: { "paint-order": "stroke", stroke: "#06121e33", "stroke-width": "1px" }
        }, C(e.config.title), 9, jt),
        m("text", {
          x: e.config.titleX,
          y: e.config.titleY + (e.config.subtitleOffset ?? 31),
          fill: e.config.accent,
          "font-size": e.config.subtitleSize,
          "letter-spacing": e.config.subtitleSpacing,
          opacity: e.config.subtitleOpacity ?? 0.68
        }, C(e.config.subtitle), 9, Ct)
      ], 12, Mt)
    ], 14, lt));
  }
}, Ot = /* @__PURE__ */ rt(At, [["__scopeId", "data-v-f6d21a66"]]), Et = ["aria-label"], Rt = { key: 1 }, Tt = {
  __name: "FlipNumber",
  props: { value: Number, decimals: Number, animate: Boolean },
  setup(e) {
    const a = e, n = H(!1);
    let i;
    ne(() => i = requestAnimationFrame(() => n.value = !0)), ae(() => cancelAnimationFrame(i));
    const l = L(
      () => Number(a.value || 0).toLocaleString("en-US", {
        minimumFractionDigits: a.decimals || 0,
        maximumFractionDigits: a.decimals || 0
      }).split("")
    );
    return (o, t) => (g(), w("span", {
      class: P(["aw-flip-number", { "no-motion": !e.animate }]),
      "aria-label": String(e.value)
    }, [
      (g(!0), w(B, null, D(l.value, (r, s) => (g(), w("span", {
        key: l.value.length - s,
        class: P(/\d/.test(r) ? "digit-window" : "digit-separator"),
        "aria-hidden": "true"
      }, [
        /\d/.test(r) ? (g(), w("span", {
          key: 0,
          class: "digit-reel",
          style: E({ transform: `translateY(-${(n.value ? Number(r) : 0) * 10}%)` })
        }, [
          (g(), w(B, null, D(10, (u) => m("span", null, C(u - 1), 1)), 64))
        ], 4)) : (g(), w("span", Rt, C(r), 1))
      ], 2))), 128))
    ], 10, Et));
  }
}, It = ["data-data-state", "data-row-count", "data-data-fields", "data-data-sample"], Lt = { class: "aw-panel-title" }, Bt = {
  key: 0,
  class: "aw-panel-subtitle"
}, Pt = { class: "aw-number-caption" }, Nt = { class: "aw-number-value" }, Ft = { class: "aw-number-bottom" }, qt = { class: "aw-number-trend" }, zt = {
  key: 5,
  class: "aw-clock"
}, Dt = {
  key: 6,
  class: "aw-progress"
}, Wt = { viewBox: "0 0 160 160" }, Ut = ["stroke-dasharray"], Ht = { class: "aw-list-heading" }, Gt = { class: "aw-list-scroll" }, Vt = ["aria-hidden", "tabindex", "onClick", "onMouseenter"], Yt = ["src", "alt"], Jt = ["src", "autoplay", "controls"], Kt = {
  key: 15,
  class: "aw-media-placeholder"
}, Xt = {
  key: 0,
  viewBox: "0 0 200 200"
}, Qt = {
  key: 1,
  viewBox: "0 0 400 40",
  preserveAspectRatio: "none"
}, Zt = ["title"], _t = {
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
    const n = V(() => import("./LeafletScene-D6sgLd8X.js")), i = V(() => import("./FrontendCode-cQLdWmOC.js")), l = V(() => import("./AdvancedChart-BkTb6HCu.js")), o = V(() => import("./SpatialScene-CLisiDSM.js").then((T) => T.S)), t = V(() => import("./MapScene-XTb5jyob.js")), r = V(() => import("./ScadaWidget-B40y6ds4.js")), s = e, u = a, h = Be(), v = L(() => h.registry?.getWidget(s.node.type)), b = H(/* @__PURE__ */ new Date()), c = H();
    te(
      () => s.playing,
      (T) => {
        c.value && (T ? c.value.play().catch(() => {
        }) : c.value.pause());
      }
    );
    let S;
    ne(() => {
      s.node.type === "clock" && (S = setInterval(() => {
        document.hidden || (b.value = /* @__PURE__ */ new Date());
      }, 1e3));
    }), ae(() => clearInterval(S));
    const d = L(() => Ye(s.node, s.theme)), p = L(
      () => X(s.assets?.[s.node.props.assetId] || s.node.props.url || "")
    ), M = L(
      () => s.node.data.kind !== "static" || s.node.props.useDataValue ? Number(F(s.rows?.[0], s.node.data.fields.value)) || 0 : s.node.props.value
    ), y = L(() => s.rows || []), f = L(() => Math.min(12, Math.max(1, s.node.props.rows || 5))), $ = L(
      () => Math.max(...y.value.map((T) => Number(F(T, s.node.data.fields.value)) || 0), 1)
    ), x = L(
      () => (s.rows || []).slice(0, 2).map(
        (T) => Object.fromEntries(
          Object.entries(T).slice(0, 24).filter(
            ([k, j]) => !/password|token|secret|authorization|cookie|api.?key/i.test(k) && ["string", "number", "boolean"].includes(typeof j)
          ).map(([k, j]) => [k, typeof j == "string" ? j.slice(0, 120) : j])
        )
      )
    );
    function O(T, k) {
      s.interactive && u("action", T, k);
    }
    return (T, k) => (g(), w("div", {
      "data-data-state": e.status?.state || (e.node.data.kind === "static" ? "static" : "loading"),
      "data-row-count": e.rows?.length || 0,
      "data-data-fields": JSON.stringify(
        Object.keys(e.rows?.[0] || {}).filter((j) => !/password|token|secret|authorization|cookie|api.?key/i.test(j)).slice(0, 30)
      ),
      "data-data-sample": JSON.stringify(x.value),
      class: P(["aw-widget-content", ["widget-" + e.node.type, { "is-compact": e.node.props.compact }]])
    }, [
      e.node.props.showTitle ? (g(), w(B, { key: 0 }, [
        m("header", Lt, [
          k[7] || (k[7] = m("i", null, null, -1)),
          m("strong", null, C(e.node.props.title), 1),
          m("span", null, C(e.node.props.panelCode || { command: "LIVE", precision: "SYS", botanical: "FIELD", orbital: "LIVE" }[e.node.style.skin] || "⌁"), 1)
        ]),
        e.node.props.subtitle ? (g(), w("p", Bt, C(e.node.props.subtitle), 1)) : N("", !0)
      ], 64)) : N("", !0),
      A(be).includes(e.node.type) ? (g(), W(A(l), {
        key: 1,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        onAction: k[0] || (k[0] = (...j) => u("action", ...j))
      }, null, 8, ["node", "rows", "theme", "playing"])) : e.node.type === "header" ? (g(), W(Ot, {
        key: 2,
        config: d.value,
        playing: e.playing
      }, null, 8, ["config", "playing"])) : e.node.type === "number" ? (g(), w(B, { key: 3 }, [
        m("div", Pt, [
          m("span", null, C(e.node.props.prefix || "↗"), 1),
          ie(C(e.node.props.title), 1)
        ]),
        m("div", Nt, [
          _(Tt, {
            value: M.value,
            decimals: e.node.props.decimals,
            animate: e.node.props.flip && e.playing
          }, null, 8, ["value", "decimals", "animate"]),
          m("small", null, C(e.node.props.unit), 1)
        ]),
        m("div", Ft, [
          m("span", qt, C(e.node.props.trend >= 0 ? "↗" : "↘") + " " + C(Math.abs(e.node.props.trend)) + "%", 1),
          k[8] || (k[8] = m("span", null, "较上一统计周期", -1)),
          k[9] || (k[9] = m("svg", { viewBox: "0 0 90 24" }, [
            m("path", {
              d: "M0 20L12 16L22 19L32 10L45 13L55 5L65 9L75 3L90 6",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1))
        ])
      ], 64)) : e.node.type === "text" ? (g(), w("div", {
        key: 4,
        class: P(["aw-text", { "gradient-text": e.node.style.gradient }]),
        style: E({
          textAlign: e.node.props.align,
          backgroundImage: e.node.style.gradient ? `linear-gradient(110deg,${e.node.style.color || e.theme.text},${e.node.style.gradientTo})` : void 0
        })
      }, C(e.node.props.text), 7)) : e.node.type === "clock" ? (g(), w("div", zt, [
        m("span", null, C(b.value.toLocaleDateString("zh-CN")), 1),
        m("strong", null, C(b.value.toLocaleTimeString("en-GB")), 1)
      ])) : e.node.type === "progress" ? (g(), w("div", Dt, [
        (g(), w("svg", Wt, [
          k[10] || (k[10] = m("circle", {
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
            "stroke-dasharray": `${Math.min(100, Math.max(0, M.value)) * 3.896} 389.6`,
            transform: "rotate(-90 80 80)"
          }, null, 8, Ut)
        ])),
        m("div", null, [
          m("strong", null, [
            ie(C(M.value), 1),
            m("small", null, C(e.node.props.unit), 1)
          ]),
          m("span", null, C(e.node.props.title), 1)
        ])
      ])) : ["table", "ranking"].includes(e.node.type) ? (g(), w(B, { key: 7 }, [
        m("div", Ht, [
          m("span", null, C(e.node.props.listName || (e.node.type === "ranking" ? "排名 / 名称" : "事件名称")), 1),
          m("span", null, C(e.node.props.listValue || (e.node.type === "ranking" ? "综合指数" : "最新状态")), 1)
        ]),
        m("div", {
          class: P(["aw-list-viewport", { "is-scrolling": e.node.props.autoScroll && y.value.length > f.value && e.playing }]),
          style: E({
            "--row-count": y.value.length,
            "--list-duration": Math.max(5, y.value.length * e.node.props.interval) + "s",
            "--visible-rows": f.value
          })
        }, [
          m("div", Gt, [
            (g(!0), w(B, null, D(e.node.props.autoScroll && y.value.length > f.value ? 2 : 1, (j) => (g(), w(B, null, [
              (g(!0), w(B, null, D(y.value, (R, le) => (g(), w("button", {
                key: j + "-" + le,
                class: "aw-list-row",
                "aria-hidden": j === 2 ? !0 : void 0,
                tabindex: j === 2 ? -1 : void 0,
                onClick: (Me) => O("click", R),
                onMouseenter: (Me) => O("hover", R)
              }, [
                e.node.type === "ranking" ? (g(), w(B, { key: 0 }, [
                  m("b", null, C(String(le + 1).padStart(2, "0")), 1),
                  m("div", null, [
                    m("span", null, C(A(F)(R, e.node.data.fields.name)), 1),
                    m("i", null, [
                      m("em", {
                        style: E({
                          width: Number(A(F)(R, e.node.data.fields.value)) / $.value * 100 + "%"
                        })
                      }, null, 4)
                    ])
                  ]),
                  m("strong", null, C(A(F)(R, e.node.data.fields.value)), 1)
                ], 64)) : (g(), w(B, { key: 1 }, [
                  m("span", {
                    class: P(["aw-list-dot", {
                      "is-warn": String(R.status).includes("待") || String(R.status).includes("中")
                    }])
                  }, null, 2),
                  m("span", null, C(A(F)(R, e.node.data.fields.name)), 1),
                  m("small", null, C(R.status || A(F)(R, e.node.data.fields.value)), 1),
                  m("time", null, C(R.time), 1)
                ], 64))
              ], 40, Vt))), 128))
            ], 64))), 256))
          ])
        ], 6)
      ], 64)) : e.node.type === "custom" ? (g(), W(A(i), {
        key: 8,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: k[1] || (k[1] = (...j) => u("action", ...j))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : ["scene", "globe", "model"].includes(e.node.type) ? (g(), W(A(o), {
        key: 9,
        node: e.node,
        theme: e.theme,
        rows: e.rows,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        onAction: k[2] || (k[2] = (...j) => u("action", ...j))
      }, null, 8, ["node", "theme", "rows", "playing", "assets", "interactive"])) : e.node.type === "map" && e.node.props.mapEngine === "leaflet" ? (g(), W(A(n), {
        key: 10,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: k[3] || (k[3] = (...j) => u("action", ...j))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : e.node.type === "map" ? (g(), W(A(t), {
        key: 11,
        node: e.node,
        theme: e.theme,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        onAction: k[4] || (k[4] = (...j) => u("action", ...j))
      }, null, 8, ["node", "theme", "playing", "assets", "interactive"])) : e.node.type === "scada" ? (g(), W(A(r), {
        key: 12,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        interactive: e.interactive,
        onAction: k[5] || (k[5] = (...j) => u("action", ...j))
      }, null, 8, ["node", "rows", "theme", "playing", "interactive"])) : ["image", "svg"].includes(e.node.type) && p.value ? (g(), w("img", {
        key: 13,
        class: "aw-image",
        src: p.value,
        alt: e.node.props.title,
        draggable: "false",
        style: E({ objectFit: e.node.props.objectFit || "contain" })
      }, null, 12, Yt)) : e.node.type === "video" && p.value ? (g(), w("video", {
        key: 14,
        ref_key: "video",
        ref: c,
        class: "aw-video",
        src: p.value,
        muted: "",
        loop: "",
        autoplay: e.playing,
        playsinline: "",
        controls: e.interactive,
        style: E({ objectFit: e.node.props.objectFit || "cover" })
      }, null, 12, Jt)) : ["image", "video", "svg"].includes(e.node.type) ? (g(), w("div", Kt, [
        m("span", null, C(e.node.type === "video" ? "▷" : "▧"), 1),
        m("strong", null, "选择" + C(e.node.type === "video" ? "视频" : "图片") + "素材", 1),
        k[11] || (k[11] = m("small", null, "从素材库添加或配置资源地址", -1))
      ])) : e.node.type === "decoration" ? (g(), w("div", {
        key: 16,
        class: P(["aw-decoration", [e.node.props.decoration, { "aw-paused": !e.playing }]])
      }, [
        e.node.props.decoration === "ring" ? (g(), w("svg", Xt, [...k[12] || (k[12] = [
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
        ])])) : (g(), w("svg", Qt, [...k[13] || (k[13] = [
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
      ], 2)) : v.value?.component ? (g(), W(Ae(v.value.component), {
        key: 17,
        node: e.node,
        rows: e.rows,
        theme: e.theme,
        playing: e.playing,
        assets: e.assets,
        interactive: e.interactive,
        status: e.status,
        onAction: k[6] || (k[6] = (...j) => u("action", ...j))
      }, null, 40, ["node", "rows", "theme", "playing", "assets", "interactive", "status"])) : N("", !0),
      e.status?.state === "error" ? (g(), w("div", {
        key: 18,
        class: "aw-data-error",
        title: e.status.message
      }, [
        k[14] || (k[14] = m("span", null, "!", -1)),
        ie(C(e.status.message), 1)
      ], 8, Zt)) : N("", !0)
    ], 10, It));
  }
}, en = {
  class: "aw-filter-defs",
  width: "0",
  height: "0",
  "aria-hidden": "true"
}, tn = ["id"], nn = ["values"], an = {
  key: 0,
  class: "aw-grid-background"
}, on = ["src"], sn = ["data-node-id", "data-widget", "onPointerdown", "onDblclick", "onClick", "onMouseenter"], rn = ["viewBox"], ln = ["id"], cn = ["d"], dn = ["width", "height", "rx", "stroke", "stroke-dasharray"], un = {
  key: 1,
  class: "aw-data-breadcrumb"
}, fn = ["onClick"], hn = {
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
  setup(e, { expose: a, emit: n }) {
    const i = e, l = n;
    te(
      () => i.assetBaseUrl,
      (c) => {
        typeof c == "string" && c && Pe(c);
      },
      { immediate: !0 }
    );
    const o = we({
      request: i.request,
      transformResponse: i.transformResponse,
      assetBaseUrl: i.assetBaseUrl,
      components: i.components,
      resolveComponent: i.resolveComponent
    }), t = L(() => Ne(i.project.theme)), r = Ge(ue(i, "project"), ue(i, "playing"), {
      publicSlug: i.publicSlug,
      request: o.request,
      transformResponse: o.transformResponse,
      onAction: (c) => {
        o.onAction?.(c), l("widget-action", c);
      }
    });
    He(r.sourceRuntime, { sources: L(() => i.project.dataSources || []) });
    const s = "screen-" + ge().replace(/[^a-z0-9]/gi, ""), u = L(
      () => i.project.filters.matrix?.length === 20 ? i.project.filters.matrix.join(" ") : "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"
    ), h = L(() => {
      const c = i.project.filters, S = [];
      return u.value !== "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0" && S.push(`url(#${s}-matrix)`), c.brightness !== 1 && S.push(`brightness(${c.brightness})`), c.contrast !== 1 && S.push(`contrast(${c.contrast})`), c.saturation !== 1 && S.push(`saturate(${c.saturation})`), c.hue && S.push(`hue-rotate(${c.hue}deg)`), c.glow > 0 && S.push(`drop-shadow(0 0 ${c.glow}px ${t.value.accent}40)`), { filter: S.join(" ") || "none" };
    });
    function v(c) {
      return {
        left: c.x + "px",
        top: c.y + "px",
        width: c.w + "px",
        height: c.h + "px",
        transform: `rotate(${c.rotation}deg)`,
        opacity: c.style.opacity,
        padding: c.style.padding + "px",
        borderRadius: c.style.radius + "px",
        background: c.style.background ? `color-mix(in srgb,${t.value.panel} ${c.style.bgOpacity}%,transparent)` : "transparent",
        color: c.style.color || t.value.text,
        fontFamily: c.style.fontFamily,
        fontSize: c.style.fontSize + "px",
        fontWeight: c.style.fontWeight,
        backgroundImage: c.style.backgroundImage ? `url(${X(c.style.backgroundImage)})` : c.style.texture === "image" ? `url(${X("/assets/city-panel-glass.png")})` : void 0,
        backgroundSize: "100% 100%",
        "--aw-widget-color": c.style.color || void 0,
        "--aw-text": c.style.color || t.value.text,
        "--aw-type-scale": c.style.fontSize / 14,
        "--aw-accent": c.style.accent || t.value.accent,
        "--aw-radius": c.style.radius + "px",
        boxShadow: c.style.shadow ? `0 ${c.style.shadow / 3}px ${c.style.shadow}px #0004` : void 0,
        filter: c.style.glow ? `drop-shadow(0 0 ${c.style.glow}px ${c.style.accent || t.value.accent}55)` : void 0
      };
    }
    function b(c, S) {
      i.interactive && !be.includes(c.type) && !["scene", "globe", "model", "map", "table", "ranking"].includes(c.type) && r.handle(c, S, { name: c.name, value: c.props.value });
    }
    return a({ runtime: r }), (c, S) => (g(), w("div", {
      class: P(["aw-screen", [
        { paused: !e.playing, "is-editing": !e.interactive },
        "theme-" + e.project.theme,
        "aw-layout-" + e.project.templateId
      ]]),
      style: E({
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
      (g(), w("svg", en, [
        m("defs", null, [
          m("filter", {
            id: s + "-matrix",
            "color-interpolation-filters": "sRGB"
          }, [
            m("feColorMatrix", {
              type: "matrix",
              values: u.value
            }, null, 8, nn)
          ], 8, tn)
        ])
      ])),
      m("div", {
        class: "aw-screen-art",
        style: E(h.value)
      }, [
        e.project.background.type === "grid" ? (g(), w("div", an)) : N("", !0),
        e.assets?.[e.project.background.assetId] || e.project.background.image ? (g(), w("img", {
          key: 1,
          class: "aw-background-image",
          src: A(X)(e.assets?.[e.project.background.assetId] || e.project.background.image),
          style: E({ opacity: e.project.background.opacity }),
          alt: ""
        }, null, 12, on)) : N("", !0),
        _(Ve, {
          background: e.project.background,
          color: t.value.accent,
          playing: e.playing
        }, null, 8, ["background", "color", "playing"]),
        (g(!0), w(B, null, D(e.project.nodes, (d) => (g(), w(B, {
          key: d.id
        }, [
          d.visible && !A(r).hidden[d.id] ? (g(), w("div", {
            key: 0,
            class: P(["aw-screen-widget", [
              "aw-border-" + d.style.border,
              "aw-texture-" + d.style.texture,
              "aw-skin-" + (d.style.skin || "default"),
              { selected: e.selectedIds.includes(d.id), locked: d.locked }
            ]]),
            "data-node-id": d.id,
            "data-widget": d.type,
            style: E(v(d)),
            onPointerdown: (p) => l("nodeDown", d, p),
            onDblclick: (p) => l("nodeDoubleClick", d, p),
            onClick: (p) => b(d, "click"),
            onMouseenter: (p) => b(d, "hover")
          }, [
            ["corners", "sweep", "orbit", "gradient"].includes(d.style.border) ? (g(), w("svg", {
              key: 0,
              class: "aw-tech-border",
              viewBox: `0 0 ${d.w} ${d.h}`,
              preserveAspectRatio: "none",
              "aria-hidden": "true"
            }, [
              m("defs", null, [
                m("linearGradient", {
                  id: s + d.id
                }, [...S[0] || (S[0] = [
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
                ])], 8, ln)
              ]),
              d.style.border === "corners" ? (g(), w("path", {
                key: 0,
                d: `M1 26V1H26M${d.w - 26} 1H${d.w - 1}V26M${d.w - 1} ${d.h - 26}V${d.h - 1}H${d.w - 26}M26 ${d.h - 1}H1V${d.h - 26}`,
                fill: "none",
                stroke: "var(--aw-accent)",
                opacity: ".55",
                "stroke-width": "1.4"
              }, null, 8, cn)) : (g(), w("rect", {
                key: 1,
                x: "1",
                y: "1",
                width: d.w - 2,
                height: d.h - 2,
                rx: d.style.radius,
                fill: "none",
                stroke: `url(#${s + d.id})`,
                "stroke-width": "1",
                class: P({ "aw-border-motion": ["sweep", "orbit"].includes(d.style.border) }),
                "stroke-dasharray": ["sweep", "orbit"].includes(d.style.border) ? `90 ${2 * (d.w + d.h) - 90}` : void 0,
                style: E({ "--border-length": 2 * (d.w + d.h) + "px" })
              }, null, 14, dn))
            ], 8, rn)) : N("", !0),
            _(_t, {
              node: d,
              rows: A(r).rows(d),
              theme: t.value,
              playing: e.playing,
              assets: e.assets,
              interactive: e.interactive,
              status: A(r).status[d.id],
              onAction: (p, M) => A(r).handle(d, p, M)
            }, null, 8, ["node", "rows", "theme", "playing", "assets", "interactive", "status", "onAction"]),
            A(r).filters[d.id] || A(r).drill[d.id] ? (g(), w("div", un, [
              m("button", {
                onClick: Oe((p) => A(r).clear(d.id), ["stop"])
              }, "← 返回", 8, fn),
              m("span", null, C(A(r).drill[d.id]?.name || A(r).filters[d.id]?.value), 1)
            ])) : N("", !0)
          ], 46, sn)) : N("", !0)
        ], 64))), 128)),
        e.project.filters.vignette > 0 ? (g(), w("div", {
          key: 2,
          class: "aw-vignette",
          style: E({ opacity: e.project.filters.vignette })
        }, null, 4)) : N("", !0)
      ], 4),
      Ee(c.$slots, "default")
    ], 6));
  }
}, Cn = {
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
  setup(e, { expose: a, emit: n }) {
    const i = e, l = n;
    we({
      request: i.request,
      transformResponse: i.transformResponse,
      assetBaseUrl: i.assetBaseUrl,
      storage: i.storage,
      registry: i.registry,
      components: i.components,
      resolveComponent: i.resolveComponent
    });
    const o = H({}), t = H(), r = H(), s = H({ w: 1920, h: 1080 });
    let u;
    const h = L(() => i.project ? {
      ...i.project,
      variables: { ...i.project.variables || {}, ...i.variables || {}, ...o.value }
    } : i.project), v = L(
      () => Fe(
        h.value.width,
        h.value.height,
        s.value.w,
        s.value.h,
        i.mode || h.value.fit
      )
    );
    function b(M) {
      const y = r.value?.runtime;
      if (!(!y || !h.value)) {
        if (M) {
          const f = h.value.nodes?.find(($) => $.id === M);
          f && y.refresh(f);
          return;
        }
        y.sourceRuntime.refreshAll();
      }
    }
    function c(M) {
      M && typeof M == "object" && (o.value = { ...o.value, ...M });
    }
    function S(M) {
      r.value?.runtime?.sourceRuntime.refresh(M);
    }
    function d(M, y) {
      return r.value?.runtime?.publish(M, y) ?? !1;
    }
    function p() {
      return r.value?.runtime;
    }
    return a({ refresh: b, refreshSource: S, setVariables: c, setSourceData: d, getRuntime: p }), ne(() => {
      u = new ResizeObserver(
        ([M]) => s.value = { w: M.contentRect.width, h: M.contentRect.height }
      ), u.observe(t.value), l("ready", { refresh: b, refreshSource: S, setVariables: c, setSourceData: d, getRuntime: p });
    }), ae(() => u?.disconnect()), (M, y) => (g(), w("div", {
      ref_key: "host",
      ref: t,
      class: "aw-player-host"
    }, [
      m("div", {
        class: "aw-player-scaled",
        style: E({
          width: h.value.width * v.value.x + "px",
          height: h.value.height * v.value.y + "px"
        })
      }, [
        _(hn, {
          ref_key: "canvas",
          ref: r,
          project: h.value,
          playing: e.playing,
          assets: e.assets,
          "public-slug": e.publicSlug,
          request: e.request,
          "transform-response": e.transformResponse,
          "asset-base-url": e.assetBaseUrl,
          components: e.components,
          "resolve-component": e.resolveComponent,
          interactive: !0,
          style: E({ transform: `scale(${v.value.x},${v.value.y})` }),
          onWidgetAction: y[0] || (y[0] = (f) => l("widget-action", f))
        }, null, 8, ["project", "playing", "assets", "public-slug", "request", "transform-response", "asset-base-url", "components", "resolve-component", "style"])
      ], 4)
    ], 512));
  }
};
export {
  Ot as H,
  Je as W,
  hn as _,
  Cn as a,
  rt as b,
  Ke as c,
  st as d,
  F as e,
  xe as f,
  xn as g,
  gn as h,
  $n as i,
  jn as j,
  Mn as k,
  pn as l,
  Xe as m,
  me as n,
  ze as o,
  Sn as p,
  bn as q,
  Ye as r,
  vn as s,
  kn as t,
  Ge as u,
  Ue as v,
  He as w,
  wn as x
};
