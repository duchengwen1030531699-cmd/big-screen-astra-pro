const k = /^(?:javascript|vbscript|data|file):/i, g = /^(?:https?:\/\/|\/(?!\/)).+\.(?:m?js)(?:[?#].*)?$/i, d = /\.(?:vue|jsx|tsx|mjs|js|ts)$/i;
function c(r) {
  const e = String(r || "").trim();
  return e ? k.test(e) ? !0 : /^https?:\/\//i.test(e) ? !1 : e.replaceAll("\\", "/").split("/").some((s) => s === "..") : !1;
}
function y(r) {
  const e = String(r || "").trim();
  if (!e || c(e)) return "";
  if (/^https?:\/\//i.test(e)) return e;
  let t = e.replaceAll("\\", "/").replace(/\/{2,}/g, "/");
  return t = t.replace(/^\/+/, ""), t = t.replace(/^(?:\.\/)+/, ""), (t.startsWith("@/") || t.startsWith("~/")) && (t = t.slice(2)), t.startsWith("src/") && (t = t.slice(4)), t;
}
function h(r) {
  return String(r || "").replace(d, "");
}
function v(r) {
  const e = String(r || "").trim();
  return !e || c(e) ? !1 : g.test(e);
}
function j(r) {
  if (!r || typeof r != "object") return [];
  const e = [];
  for (const t of Object.keys(r)) {
    if (!r[t]) continue;
    const n = y(t) || t;
    e.push({
      path: t,
      label: n,
      normalized: n
    });
  }
  return e.sort((t, s) => t.label.localeCompare(s.label, "zh-CN")), e;
}
function E(r, e) {
  if (!e || typeof e != "object") return null;
  const t = String(r || "").trim();
  if (!t || c(t)) return null;
  if (Object.hasOwn(e, t) && e[t])
    return { key: t, loader: e[t] };
  const s = y(t);
  if (!s) return null;
  const n = h(s), a = Object.keys(e).filter((o) => !!e[o]).map((o) => {
    const l = y(o);
    return { key: o, norm: l, noExt: h(l) };
  }), f = a.filter((o) => o.norm === s);
  if (f.length === 1)
    return { key: f[0].key, loader: e[f[0].key] };
  const m = a.filter((o) => o.noExt === n);
  if (m.length === 1)
    return { key: m[0].key, loader: e[m[0].key] };
  const u = a.filter(
    (o) => o.norm.endsWith("/" + s) || o.noExt.endsWith("/" + n)
  );
  if (u.length === 1)
    return { key: u[0].key, loader: e[u[0].key] };
  if (u.length > 1) {
    const o = u.slice(0, 3).map((l) => l.key).join("、");
    throw Error(`存在多个同名组件（${o}），请填写更完整的相对路径`);
  }
  return null;
}
function b(r) {
  if (!r) return !1;
  if (typeof r == "function") {
    const e = (
      /** @type {any} */
      r
    );
    return !!(e.prototype?.render || e.render || e.setup || e.__name || e.name);
  }
  if (typeof r == "object") {
    const e = (
      /** @type {Record<string, any>} */
      r
    );
    return !!(e.render || e.setup || e.template || e.__name || e.__vccOpts || e.__asyncLoader || typeof e.name == "string");
  }
  return !1;
}
async function p(r) {
  if (!r) return null;
  let e = r;
  typeof e == "function" && !e.prototype?.render && !e.setup && !e.render && (e = e()), e && typeof e.then == "function" && (e = await e);
  const t = e?.default || e?.Component || e;
  return b(t) ? t : null;
}
async function C(r, e = {}) {
  const t = String(r || "").trim();
  if (!t)
    return { ok: !1, empty: !0, error: "" };
  if (c(t))
    return { ok: !1, error: "组件地址包含非法路径或协议" };
  try {
    if (typeof e.resolveComponent == "function") {
      const i = await p(await e.resolveComponent(t));
      if (i)
        return { ok: !0, component: i, matchedPath: t, source: "resolver" };
    }
    const n = E(t, e.components);
    if (n) {
      const i = await p(n.loader);
      return i ? { ok: !0, component: i, matchedPath: n.key, source: "registry" } : { ok: !1, error: `路径「${n.key}」导出的不是有效的 Vue 组件` };
    }
    if (v(t)) {
      const i = await import(
        /* @vite-ignore */
        t
      ), a = await p(i);
      return a ? { ok: !0, component: a, matchedPath: t, source: "remote-esm" } : { ok: !1, error: `远程模块「${t}」未导出有效的 Vue 组件` };
    }
  } catch (n) {
    return {
      ok: !1,
      error: n instanceof Error ? n.message : String(n)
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
function O(r) {
  if (r && typeof r == "object" && !Array.isArray(r))
    return { ok: !0, value: (
      /** @type {Record<string, any>} */
      r
    ), error: "" };
  const e = String(r ?? "").trim();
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
  c as a,
  v as i,
  j as l,
  E as m,
  y as n,
  O as p,
  C as r,
  h as s
};
