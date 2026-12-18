import { defineAsyncComponent as B, ref as v, computed as j, onBeforeUnmount as pe, openBlock as n, createElementBlock as r, createElementVNode as a, withKeys as K, withModifiers as D, createVNode as c, unref as o, createTextVNode as p, toDisplayString as u, createBlock as I, resolveDynamicComponent as G, normalizeClass as J, Fragment as U, renderList as $, createCommentVNode as h, withDirectives as x, vModelText as R, vModelSelect as me, nextTick as X, normalizeStyle as fe } from "vue";
import { S as Q, T as ye, Q as W, R as Y, O as ke, U as be, V as Z } from "./context-BTsW59Bx.js";
import { b as ge } from "./compiler-DCXVgAJP.js";
import { S as Se, F as he } from "./api-B8rAjr4O.js";
import { C as Ce, D as Ne, L as Oe, P as _, a as we, b as Ee, R as Je, c as xe, d as Te, m as Fe } from "./editor-BR9yGmK_.js";
import { X as ee } from "./geography-B0ky-1NP.js";
import { c as ae } from "./createLucideIcon-CtAN6t5w.js";
const te = ae("FileCode2Icon", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "m5 12-3 3 3 3", key: "oke12k" }],
  ["path", { d: "m9 18 3-3-3-3", key: "112psh" }]
]);
const ze = ae("TerminalIcon", [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
]), Pe = { class: "ace-backdrop" }, Ve = { class: "ace-header" }, je = { class: "ace-brand" }, Ie = ["disabled"], Re = ["disabled"], Le = { class: "ace-body" }, Me = { class: "ace-files" }, Ae = ["onClick"], He = { key: 0 }, De = { "aria-label": "新增代码文件" }, Ue = { class: "ace-file-settings" }, $e = { key: 0 }, We = { class: "ace-checkpoints" }, qe = ["onClick"], Be = { class: "ace-code" }, Ke = { class: "ace-filebar" }, Ge = {
  key: 0,
  class: "ace-source"
}, Xe = { "aria-hidden": "true" }, Qe = { class: "ace-console" }, Ye = { key: 0 }, Ze = {
  key: 1,
  class: "ace-diagnostics"
}, _e = { key: 0 }, et = { class: "ace-preview-pane" }, tt = ["aria-label"], at = {
  key: 0,
  class: "ace-api"
}, vt = {
  __name: "CodeEditor",
  props: { node: Object, theme: Object, assets: Object },
  emits: ["apply", "cancel"],
  setup(b, { emit: le }) {
    const se = B(() => import("./SpatialScene-CLisiDSM.js").then((s) => s.S)), ne = B(() => import("./FrontendCode-cQLdWmOC.js")), T = b, L = le, C = v(JSON.parse(JSON.stringify(T.node))), l = v(
      Q(T.node.props.codeWorkspace) || ye(T.node.type === "custom" ? "frontend" : "scene")
    );
    C.value.props.codeWorkspace = l.value, C.value.props.showHUD = !1;
    const g = j(() => T.node.type !== "custom");
    l.value.files.length || (l.value.files = [
      {
        path: "main.js",
        content: g.value ? `export function build(THREE, ctx) {
  const root = new THREE.Group();
  // 在此创建几何体、材质、粒子和交互。
  return { root };
}
` : `export function mount(root, ctx) {
  // 自由构建 HTML、SVG 或 Canvas，并接入 ctx.data。
  root.textContent = "从代码开始，创造自己的组件。";
}
`
      }
    ]);
    const f = v(l.value.files[0].path), y = j(() => l.value.files.find((s) => s.path === f.value)), F = v(""), N = v(JSON.stringify(l.value.parameters, null, 2)), O = v(l.value.entry), q = v(), m = v(!1), w = v(!0), d = v([]), S = v(null), E = v("output"), z = v(!1);
    let M = !0, A = 0;
    const oe = j(() => y.value?.content.split(`
`).length || 1), P = j(
      () => W(l.value.files) !== W(l.value.activeFiles) || O.value !== l.value.activeEntry || N.value !== JSON.stringify(l.value.activeParameters || {}, null, 2) || l.value.mode !== l.value.activeMode
    );
    function re() {
      try {
        const s = ke(F.value.trim());
        if (l.value.files.some((e) => e.path === s)) throw Error("文件已存在");
        be(l.value, [{ path: s, content: "" }]), f.value = s, F.value = "";
      } catch (s) {
        d.value = [{ state: "error", message: s.message }];
      }
    }
    function ie() {
      Z(l.value, "删除前"), l.value.files = l.value.files.filter((s) => s.path !== f.value), f.value = l.value.files[0]?.path || "";
    }
    async function ue() {
      if (m.value) return;
      const s = ++A;
      m.value = !0, d.value = [], S.value = null;
      try {
        const e = JSON.parse(N.value);
        if (!e || typeof e != "object" || Array.isArray(e))
          throw Error("参数必须为 JSON 对象");
        l.value.activeFiles.length && P.value && (l.value.checkpoints = [
          ...l.value.checkpoints,
          {
            id: Y(),
            label: "上次成功运行",
            files: JSON.parse(JSON.stringify(l.value.activeFiles)),
            entry: l.value.activeEntry || l.value.entry,
            mode: l.value.activeMode || l.value.mode,
            parameters: JSON.parse(JSON.stringify(l.value.activeParameters || {}))
          }
        ].slice(-3));
        const t = Q({ ...l.value, entry: O.value, parameters: e });
        ge(t.files, t.entry, {
          target: g.value ? "scene" : "frontend",
          instrument: !0
        }), t.activation = Y(), t.activeFiles = JSON.parse(JSON.stringify(t.files)), t.activeEntry = t.entry, t.activeMode = t.mode, t.activeParameters = JSON.parse(JSON.stringify(e)), t.enabled = !0, l.value = t, C.value.props.codeWorkspace = t, await X();
        const i = W(t.activeFiles), V = performance.now();
        for (; M && s === A && performance.now() - V < 15e3; ) {
          const k = q.value?.querySelector("[data-code-state]");
          if (k?.dataset.codeHash === i && k.dataset.codeActivation === t.activation) {
            if (k.dataset.codeState === "error") throw Error(k.dataset.codeError);
            if (k.dataset.codeState === "ready") {
              S.value = JSON.parse(k.dataset.codeStats || "{}"), d.value = [
                { state: "ready", message: "编译与实际预览通过。源码、参数和交互均保存在当前组件。" },
                ...(S.value.logs || []).map((H) => ({ state: "log", message: H }))
              ];
              return;
            }
          }
          await new Promise((H) => setTimeout(H, 80));
        }
        throw Error("等待代码运行超时");
      } catch (e) {
        d.value = [{ state: "error", message: e.message }];
      } finally {
        M && (m.value = !1);
      }
    }
    function ve(s) {
      Z(l.value, "恢复前"), Object.assign(l.value, {
        files: JSON.parse(JSON.stringify(s.files)),
        entry: s.entry,
        mode: s.mode,
        parameters: JSON.parse(JSON.stringify(s.parameters))
      }), O.value = s.entry, N.value = JSON.stringify(s.parameters, null, 2), f.value = l.value.files[0]?.path || "", d.value = [{ state: "log", message: "文件已恢复，点击运行验证。" }];
    }
    async function de() {
      try {
        const s = l.value.files.map((e) => ({ name: e.path, content: e.content }));
        s.push({
          name: "astra-code.json",
          content: JSON.stringify(
            {
              entry: O.value,
              target: g.value ? "scene" : "frontend",
              mode: l.value.mode,
              parameters: JSON.parse(N.value)
            },
            null,
            2
          )
        }), Te(Fe(s), "astra-frontend-code.zip");
      } catch (s) {
        d.value = [{ state: "error", message: s.message }];
      }
    }
    function ce() {
      if (!m.value) {
        if (P.value) {
          d.value = [{ state: "error", message: "请先运行当前修改，通过后再应用。" }];
          return;
        }
        d.value.some((s) => s.state === "error") || L("apply", JSON.parse(JSON.stringify(l.value)));
      }
    }
    return pe(() => {
      M = !1, A++;
    }), (s, e) => (n(), r("div", Pe, [
      a("section", {
        class: "ace-editor",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "前端代码工作区",
        onKeydown: e[13] || (e[13] = K(D((t) => L("cancel"), ["stop"]), ["esc"]))
      }, [
        a("header", Ve, [
          a("span", je, [
            c(o(Ce), { size: 19 })
          ]),
          a("div", null, [
            e[14] || (e[14] = a("strong", null, [
              p("Code Studio "),
              a("small", null, "FRONTEND WORKSPACE")
            ], -1)),
            a("span", null, u(b.node.name) + " · " + u(g.value ? "Three.js / GLSL" : "HTML / CSS / SVG / Canvas"), 1)
          ]),
          a("button", {
            class: "ace-text",
            onClick: e[0] || (e[0] = (t) => z.value = !z.value)
          }, "接口说明"),
          a("button", {
            class: "ace-text",
            onClick: de
          }, [
            c(o(Ne), { size: 13 }),
            e[15] || (e[15] = p("源码", -1))
          ]),
          a("button", {
            class: "ace-run",
            disabled: m.value,
            onClick: ue
          }, [
            (n(), I(G(m.value ? o(Oe) : o(_)), {
              class: J({ spin: m.value }),
              size: 13
            }, null, 8, ["class"])),
            p(u(m.value ? "验证中" : "运行预览"), 1)
          ], 8, Ie),
          a("button", {
            class: "ace-apply",
            disabled: m.value || P.value || !l.value.activeFiles.length || d.value.some((t) => t.state === "error"),
            onClick: ce
          }, [
            c(o(we), { size: 13 }),
            e[16] || (e[16] = p("应用", -1))
          ], 8, Re),
          a("button", {
            class: "ace-icon",
            "aria-label": "关闭代码工作区",
            onClick: e[1] || (e[1] = (t) => L("cancel"))
          }, [
            c(o(ee), { size: 17 })
          ])
        ]),
        a("div", Le, [
          a("aside", Me, [
            a("label", null, [
              e[17] || (e[17] = p("EXPLORER ", -1)),
              a("span", null, u(l.value.files.length) + " FILES", 1)
            ]),
            (n(!0), r(U, null, $(l.value.files, (t) => (n(), r("button", {
              key: t.path,
              class: J(["ace-file", { active: f.value === t.path }]),
              onClick: (i) => f.value = t.path
            }, [
              c(o(te), { size: 13 }),
              a("span", null, u(t.path), 1),
              l.value.activeFiles.some((i) => i.path === t.path && i.content === t.content) ? h("", !0) : (n(), r("i", He))
            ], 10, Ae))), 128)),
            a("form", {
              class: "ace-add",
              onSubmit: D(re, ["prevent"])
            }, [
              x(a("input", {
                "onUpdate:modelValue": e[2] || (e[2] = (t) => F.value = t),
                "aria-label": "新增代码文件路径",
                placeholder: "新文件，如 lib/math.js"
              }, null, 512), [
                [R, F.value]
              ]),
              a("button", De, [
                c(o(Ee), { size: 14 })
              ])
            ], 32),
            a("div", Ue, [
              a("label", null, [
                e[18] || (e[18] = p("ENTRY POINT", -1)),
                x(a("input", {
                  "onUpdate:modelValue": e[3] || (e[3] = (t) => O.value = t),
                  "aria-label": "代码入口文件"
                }, null, 512), [
                  [R, O.value]
                ])
              ]),
              g.value ? (n(), r("label", $e, [
                e[20] || (e[20] = p("场景组合", -1)),
                x(a("select", {
                  "onUpdate:modelValue": e[4] || (e[4] = (t) => l.value.mode = t),
                  "aria-label": "代码场景组合方式"
                }, [...e[19] || (e[19] = [
                  a("option", { value: "overlay" }, "加入当前场景", -1),
                  a("option", { value: "replace" }, "替换基础场景", -1)
                ])], 512), [
                  [me, l.value.mode]
                ])
              ])) : h("", !0),
              y.value ? (n(), r("button", {
                key: 1,
                class: "ace-delete",
                onClick: ie
              }, "删除当前文件")) : h("", !0)
            ]),
            a("div", We, [
              e[21] || (e[21] = a("label", null, "CHECKPOINTS", -1)),
              (n(!0), r(U, null, $([...l.value.checkpoints].reverse(), (t) => (n(), r("button", {
                key: t.id,
                onClick: (i) => ve(t)
              }, [
                c(o(Je), { size: 11 }),
                p(u(t.label), 1)
              ], 8, qe))), 128))
            ])
          ]),
          a("main", Be, [
            a("div", Ke, [
              c(o(te), { size: 13 }),
              a("span", null, u(f.value || "选择或创建一个文件"), 1),
              a("small", null, u(P.value ? "有未运行的修改" : "与预览一致"), 1)
            ]),
            y.value ? (n(), r("div", Ge, [
              a("pre", Xe, u(Array.from({ length: oe.value }, (t, i) => i + 1).join(`
`)), 1),
              x(a("textarea", {
                "onUpdate:modelValue": e[5] || (e[5] = (t) => y.value.content = t),
                "aria-label": "源代码编辑器",
                spellcheck: "false",
                onScroll: e[6] || (e[6] = (t) => t.target.previousElementSibling.scrollTop = t.target.scrollTop),
                autocapitalize: "off",
                autocomplete: "off",
                onKeydown: e[7] || (e[7] = K(D(
                  (t) => {
                    const i = t.target, V = i.selectionStart, k = i.selectionEnd;
                    y.value.content = y.value.content.slice(0, V) + "  " + y.value.content.slice(k), X(() => i.selectionStart = i.selectionEnd = V + 2);
                  },
                  ["prevent"]
                ), ["tab"]))
              }, null, 544), [
                [R, y.value.content]
              ])
            ])) : h("", !0),
            a("div", Qe, [
              a("nav", null, [
                a("button", {
                  class: J({ active: E.value === "output" }),
                  onClick: e[8] || (e[8] = (t) => E.value = "output")
                }, [
                  c(o(ze), { size: 12 }),
                  e[22] || (e[22] = p("执行反馈", -1))
                ], 2),
                a("button", {
                  class: J({ active: E.value === "parameters" }),
                  onClick: e[9] || (e[9] = (t) => E.value = "parameters")
                }, " 参数 JSON", 2),
                S.value ? (n(), r("span", Ye, u(S.value.objects || 0) + " 节点 · " + u(S.value.drawCalls || 0) + " 绘制 · " + u(S.value.vertices || 0) + " 顶点", 1)) : h("", !0)
              ]),
              E.value === "parameters" ? x((n(), r("textarea", {
                key: 0,
                "onUpdate:modelValue": e[10] || (e[10] = (t) => N.value = t),
                "aria-label": "代码组件参数 JSON",
                spellcheck: "false"
              }, null, 512)), [
                [R, N.value]
              ]) : (n(), r("div", Ze, [
                d.value.length ? h("", !0) : (n(), r("p", _e, "修改源码后运行；错误将返回到这里，原稿保持不变。")),
                (n(!0), r(U, null, $(d.value, (t, i) => (n(), r("pre", {
                  key: i,
                  class: J(t.state)
                }, u(t.message), 3))), 128))
              ]))
            ])
          ]),
          a("div", et, [
            a("header", null, [
              e[23] || (e[23] = a("span", null, [
                a("i"),
                p("LIVE PREVIEW")
              ], -1)),
              a("button", {
                "aria-label": w.value ? "暂停代码预览" : "播放代码预览",
                onClick: e[11] || (e[11] = (t) => w.value = !w.value)
              }, [
                (n(), I(G(w.value ? o(xe) : o(_)), { size: 13 }))
              ], 8, tt)
            ]),
            a("div", {
              ref_key: "preview",
              ref: q,
              class: "ace-preview",
              style: fe({ "--aw-accent": b.theme.accent, "--aw-muted": b.theme.muted })
            }, [
              g.value ? (n(), I(o(se), {
                key: 0,
                node: C.value,
                theme: b.theme,
                assets: b.assets,
                playing: w.value,
                interactive: !0
              }, null, 8, ["node", "theme", "assets", "playing"])) : (n(), I(o(ne), {
                key: 1,
                node: C.value,
                rows: C.value.data.rows,
                theme: b.theme,
                playing: w.value,
                interactive: !0
              }, null, 8, ["node", "rows", "theme", "playing"]))
            ], 4),
            e[25] || (e[25] = a("footer", null, "独立代码运行环境 · 保留原稿 · 应用后可撤销", -1)),
            z.value ? (n(), r("div", at, [
              a("button", {
                "aria-label": "关闭代码接口说明",
                onClick: e[12] || (e[12] = (t) => z.value = !1)
              }, [
                c(o(ee), { size: 14 })
              ]),
              e[24] || (e[24] = a("h3", null, "运行接口", -1)),
              a("pre", null, u(JSON.stringify(g.value ? o(Se) : o(he), null, 2)), 1)
            ])) : h("", !0)
          ])
        ])
      ], 32)
    ]));
  }
};
export {
  vt as default
};
