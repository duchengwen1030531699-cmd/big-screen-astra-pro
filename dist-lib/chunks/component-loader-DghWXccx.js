const O = /^(?:javascript|vbscript|data|file):/i, S = /^(?:https?:\/\/|\/(?!\/)).+\.(?:m?js)(?:[?#].*)?$/i, v = /\.(?:vue|jsx|tsx|mjs|js|ts)$/i, p = /* @__PURE__ */ new WeakMap();
function j(n) {
  const t = (h(n) || String(n || "").trim()).split("/").pop() || "";
  return k(t);
}
function y(n) {
  if (typeof n != "function") return !1;
  const e = (
    /** @type {any} */
    n
  );
  return !e.prototype?.render && !e.setup && !e.render;
}
function C(n) {
  return !!(n && typeof n == "object" && !Array.isArray(n) && "component" in n && !N(n));
}
function u(n) {
  return typeof n == "string" ? n.trim().slice(0, 80) : "";
}
function b(n) {
  const e = String(n || "").trim();
  return e ? O.test(e) ? !0 : /^https?:\/\//i.test(e) ? !1 : e.replaceAll("\\", "/").split("/").some((r) => r === "..") : !1;
}
function h(n) {
  const e = String(n || "").trim();
  if (!e || b(e)) return "";
  if (/^https?:\/\//i.test(e)) return e;
  let t = e.replaceAll("\\", "/").replace(/\/{2,}/g, "/");
  return t = t.replace(/^\/+/, ""), t = t.replace(/^(?:\.\/)+/, ""), (t.startsWith("@/") || t.startsWith("~/")) && (t = t.slice(2)), t.startsWith("src/") && (t = t.slice(4)), t;
}
function k(n) {
  return String(n || "").replace(v, "");
}
function _(n) {
  const e = String(n || "").trim();
  return !e || b(e) ? !1 : S.test(e);
}
function d(n, e = "") {
  const t = j(e) || String(e || "").trim(), r = C(n), o = r ? (
    /** @type {Record<string, any>} */
    n
  ) : null, s = r ? o?.component : n, c = s && typeof s == "object" && (s.default || s.Component) || s, f = s && typeof s == "object" ? (
    /** @type {Record<string, any>} */
    s
  ) : null, a = c && (typeof c == "object" || typeof c == "function") ? (
    /** @type {Record<string, any>} */
    c
  ) : null, l = u(o?.title) || u(o?.label) || u(o?.name) || u(f?.astraMeta?.title) || u(f?.astraMeta?.label) || u(f?.astraMeta?.name) || u(a?.astraTitle) || u(a?.astraName) || u(a?.title) || u(a?.label) || u(a?.name), i = u(a?.__name) || t, m = u(o?.description) || u(f?.astraMeta?.description) || u(a?.astraDescription) || "";
  return {
    name: l || i,
    description: m,
    hasCustomName: !!l
  };
}
function E(n) {
  const e = /* @__PURE__ */ new Map();
  for (const r of n)
    r.pendingLazy || e.set(r.name, (e.get(r.name) || 0) + 1);
  const t = n.map((r) => {
    let o;
    return r.pendingLazy ? o = r.normalized : (e.get(r.name) || 0) > 1 ? o = `${r.name} (${r.normalized})` : o = r.name, {
      path: r.path,
      name: r.name,
      label: o,
      normalized: r.normalized,
      ...r.description ? { description: r.description } : {}
    };
  });
  return t.sort((r, o) => r.label.localeCompare(o.label, "zh-CN")), t;
}
function z(n) {
  if (!n || typeof n != "object") return [];
  const e = [];
  for (const t of Object.keys(n)) {
    const r = n[t];
    if (!r) continue;
    const o = h(t) || t;
    if (y(r)) {
      const c = p.get(r);
      c ? e.push({
        path: t,
        name: c.name,
        normalized: o,
        description: c.description
      }) : e.push({
        path: t,
        name: j(t) || o,
        normalized: o,
        description: "",
        pendingLazy: !0
      });
      continue;
    }
    const s = d(r, t);
    e.push({
      path: t,
      name: s.name,
      normalized: o,
      description: s.description
    });
  }
  return E(e);
}
async function A(n) {
  if (!n || typeof n != "object") return [];
  const e = Object.keys(n).filter((r) => !!n[r]), t = await Promise.all(
    e.map(async (r) => {
      const o = n[r], s = h(r) || r, c = j(r) || s;
      if (C(o)) {
        const a = (
          /** @type {Record<string, any>} */
          o
        ), l = d(a, r);
        if (l.hasCustomName)
          return {
            path: r,
            name: l.name,
            normalized: s,
            description: l.description
          };
        if (y(a.component)) {
          let i = p.get(a.component);
          if (!i) {
            try {
              const m = await a.component();
              i = d({ ...a, component: m }, r);
            } catch {
              i = { name: c, description: l.description, hasCustomName: !1 };
            }
            p.set(a.component, i);
          }
          return {
            path: r,
            name: i.name || c,
            normalized: s,
            description: l.description || i.description || ""
          };
        }
        return {
          path: r,
          name: l.name,
          normalized: s,
          description: l.description
        };
      }
      if (y(o)) {
        let a = p.get(o);
        if (!a) {
          try {
            const l = await o();
            a = d(l, r);
          } catch {
            a = { name: c, description: "", hasCustomName: !1 };
          }
          p.set(o, a);
        }
        return {
          path: r,
          name: a.name || c,
          normalized: s,
          description: a.description || ""
        };
      }
      const f = d(o, r);
      return {
        path: r,
        name: f.name,
        normalized: s,
        description: f.description
      };
    })
  );
  return E(t);
}
function x(n, e) {
  if (!e || typeof e != "object") return null;
  const t = String(n || "").trim();
  if (!t || b(t)) return null;
  if (Object.hasOwn(e, t) && e[t])
    return { key: t, loader: e[t] };
  const r = h(t);
  if (!r) return null;
  const o = k(r), c = Object.keys(e).filter((i) => !!e[i]).map((i) => {
    const m = h(i);
    return { key: i, norm: m, noExt: k(m) };
  }), f = c.filter((i) => i.norm === r);
  if (f.length === 1)
    return { key: f[0].key, loader: e[f[0].key] };
  const a = c.filter((i) => i.noExt === o);
  if (a.length === 1)
    return { key: a[0].key, loader: e[a[0].key] };
  const l = c.filter(
    (i) => i.norm.endsWith("/" + r) || i.noExt.endsWith("/" + o)
  );
  if (l.length === 1)
    return { key: l[0].key, loader: e[l[0].key] };
  if (l.length > 1) {
    const i = l.slice(0, 3).map((m) => m.key).join("、");
    throw Error(`存在多个同名组件（${i}），请填写更完整的相对路径`);
  }
  return null;
}
function N(n) {
  if (!n) return !1;
  if (typeof n == "function") {
    const e = (
      /** @type {any} */
      n
    );
    return !!(e.prototype?.render || e.render || e.setup || e.__name || e.name);
  }
  if (typeof n == "object") {
    const e = (
      /** @type {Record<string, any>} */
      n
    );
    return !!(e.render || e.setup || e.template || e.__name || e.__vccOpts || e.__asyncLoader);
  }
  return !1;
}
async function g(n) {
  if (!n) return null;
  let e = C(n) ? n.component : n;
  y(e) && (e = e()), e && typeof e.then == "function" && (e = await e);
  const t = e?.default || e?.Component || e;
  return N(t) ? t : null;
}
async function M(n, e = {}) {
  const t = String(n || "").trim();
  if (!t)
    return { ok: !1, empty: !0, error: "" };
  if (b(t))
    return { ok: !1, error: "组件地址包含非法路径或协议" };
  try {
    if (typeof e.resolveComponent == "function") {
      const s = await g(await e.resolveComponent(t));
      if (s)
        return { ok: !0, component: s, matchedPath: t, source: "resolver" };
    }
    const o = x(t, e.components);
    if (o) {
      const s = await g(o.loader);
      return s ? { ok: !0, component: s, matchedPath: o.key, source: "registry" } : { ok: !1, error: `路径「${o.key}」导出的不是有效的 Vue 组件` };
    }
    if (_(t)) {
      const s = await import(
        /* @vite-ignore */
        t
      ), c = await g(s);
      return c ? { ok: !0, component: c, matchedPath: t, source: "remote-esm" } : { ok: !1, error: `远程模块「${t}」未导出有效的 Vue 组件` };
    }
  } catch (o) {
    return {
      ok: !1,
      error: o instanceof Error ? o.message : String(o)
    };
  }
  return e.components && typeof e.components == "object" && Object.keys(e.components).length > 0 ? {
    ok: !1,
    error: `未在宿主组件库中找到组件「${t}」，请核对路径或从组件库列表选择`
  } : {
    ok: !1,
    error: `无法加载组件「${t}」。请在宿主 Vue 3 项目中通过 createAstra({ components: import.meta.glob('@/components/**/*.vue') }) 或 :components 注入组件库`
  };
}
function $(n) {
  if (n && typeof n == "object" && !Array.isArray(n))
    return { ok: !0, value: (
      /** @type {Record<string, any>} */
      n
    ), error: "" };
  const e = String(n ?? "").trim();
  if (!e) return { ok: !0, value: {}, error: "" };
  try {
    const t = JSON.parse(e);
    return !t || typeof t != "object" || Array.isArray(t) ? {
      ok: !1,
      value: {},
      error: '组件参数必须为 JSON 对象，例如 {"title":"实时产线"}'
    } : { ok: !0, value: t, error: "" };
  } catch (t) {
    return {
      ok: !1,
      value: {},
      error: t instanceof Error ? `JSON 格式错误：${t.message}` : "JSON 格式错误"
    };
  }
}
export {
  b as a,
  A as b,
  d as e,
  _ as i,
  z as l,
  x as m,
  h as n,
  $ as p,
  M as r,
  k as s
};
