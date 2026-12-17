import { openBlock as o, createElementBlock as r, normalizeStyle as ce, createElementVNode as e, Fragment as M, createCommentVNode as x, createTextVNode as f, renderList as B, unref as v, normalizeClass as U, createBlock as E, resolveDynamicComponent as K, toDisplayString as L, createVNode as d, ref as z, watch as ul, computed as X, withDirectives as ae, vModelText as ne, onBeforeUnmount as dl, onMounted as rl, nextTick as Ae, withModifiers as vl, createStaticVNode as ml } from "vue";
import { M as pl, a as bl, s as yl, b as kl, _ as fl } from "./SpatialScene-CLisiDSM.js";
import { N as cl, i as me, O as g, b as de, R as Me, w as gl, Q as re, G as ge, S as Ze, h as Ll, g as Le, L as Pe, a as ye, U as Vl, E as ke, j as Cl, V as Te, W as Ml, k as xl, l as $l, n as wl, c as Ul, P as zl, M as Re, X as Sl, q as Ol, T as jl } from "./editor-Dp8H-WeZ.js";
import { a8 as El, E as Ve, a9 as Ce, ad as fe, af as Ie, ak as Al, a6 as Pl, a7 as Ne, aa as Be, al as Tl, ae as Rl } from "./context-BTsW59Bx.js";
import { c as F } from "./createLucideIcon-CtAN6t5w.js";
import { b as Il } from "./ScreenPlayer-DRfxYDa_.js";
import { S as Nl } from "./scan-line-BwIHlnrA.js";
import { A as Bl } from "./arrow-left-DtaowkWz.js";
import { X as De } from "./geography-B0ky-1NP.js";
import { F as Dl } from "./focus-DWiUluCm.js";
const Zl = F("CameraIcon", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
]);
const Gl = F("CloudRainIcon", [
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "M16 14v6", key: "1j4efv" }],
  ["path", { d: "M8 14v6", key: "17c4r9" }],
  ["path", { d: "M12 16v6", key: "c8a4gj" }]
]);
const Fl = F("CrosshairIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
]);
const ql = F("Link2Icon", [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
]);
const ve = F("MapPinIcon", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
]);
const Xl = F("Move3dIcon", [
  ["path", { d: "M5 3v16h16", key: "1mqmf9" }],
  ["path", { d: "m5 19 6-6", key: "jh6hbb" }],
  ["path", { d: "m2 6 3-3 3 3", key: "tkyvxa" }],
  ["path", { d: "m18 16 3 3-3 3", key: "1d4glt" }]
]);
const Hl = F("PackageOpenIcon", [
  ["path", { d: "M12 22v-9", key: "x3hkom" }],
  [
    "path",
    {
      d: "M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",
      key: "2ntwy6"
    }
  ],
  [
    "path",
    {
      d: "M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",
      key: "1pmm1c"
    }
  ],
  [
    "path",
    {
      d: "M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",
      key: "12ttoo"
    }
  ]
]);
const Kl = F("Rotate3dIcon", [
  [
    "path",
    {
      d: "M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",
      key: "10n0gc"
    }
  ],
  ["path", { d: "m15.194 13.707 3.814 1.86-1.86 3.814", key: "16shm9" }],
  [
    "path",
    {
      d: "M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",
      key: "1lxi77"
    }
  ]
]);
const Yl = F("ScalingIcon", [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
  ["path", { d: "M16 3h5v5", key: "1806ms" }],
  ["path", { d: "M21 3 9 15", key: "15kdhq" }]
]);
const Jl = F("SunIcon", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);
const Wl = F("ThermometerSnowflakeIcon", [
  ["path", { d: "M2 12h10", key: "19562f" }],
  ["path", { d: "M9 4v16", key: "81ygyz" }],
  ["path", { d: "m3 9 3 3-3 3", key: "1sas0l" }],
  ["path", { d: "M12 6 9 9 6 6", key: "pfrgxu" }],
  ["path", { d: "m6 18 3-3 1.5 1.5", key: "1e277p" }],
  ["path", { d: "M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "iof6y5" }]
]);
const Ql = F("TriangleAlertIcon", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const hl = F("Unlink2Icon", [
  ["path", { d: "M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2", key: "1re2ne" }]
]), _l = {
  stroke: "currentColor",
  "stroke-width": "1.1",
  "stroke-linejoin": "round"
}, et = {
  key: 0,
  d: "M33 36L69 20L116 38M46 43L46 32L57 28L72 34V44"
}, lt = {
  __name: "SceneAssetPreview",
  props: { kind: String, color: { default: "#93b8d5" } },
  setup(p) {
    return (Q, n) => (o(), r("svg", {
      class: "ase-asset-preview",
      viewBox: "0 0 140 94",
      fill: "none",
      "aria-hidden": "true",
      style: ce({ color: p.color })
    }, [
      n[39] || (n[39] = e("ellipse", {
        cx: "70",
        cy: "78",
        rx: "47",
        ry: "10",
        fill: "currentColor",
        opacity: ".04"
      }, null, -1)),
      n[40] || (n[40] = e("path", {
        d: "M20 72L70 86L120 72M32 77L82 63M58 84L107 69",
        stroke: "currentColor",
        opacity: ".1"
      }, null, -1)),
      e("g", _l, [
        p.kind === "ground" ? (o(), r(M, { key: 0 }, [
          n[0] || (n[0] = e("path", {
            d: "M18 56L68 31L123 53L73 81Z",
            fill: "currentColor",
            "fill-opacity": ".15"
          }, null, -1)),
          n[1] || (n[1] = e("path", {
            d: "M18 56V61L73 86L123 58V53M73 81V86M35 64L85 39M54 72L104 47M34 48L90 73M51 39L108 64",
            opacity: ".65"
          }, null, -1))
        ], 64)) : p.kind === "mountains" || p.kind === "rock" ? (o(), r(M, { key: 1 }, [
          n[2] || (n[2] = e("path", {
            d: "M15 70L40 36L55 49L78 15L104 46L124 73L75 84Z",
            fill: "currentColor",
            "fill-opacity": ".18"
          }, null, -1)),
          n[3] || (n[3] = e("path", {
            d: "M40 36L46 64L15 70M78 15L70 59L55 49M70 59L75 84M70 59L104 46M70 59L124 73",
            opacity: ".65"
          }, null, -1))
        ], 64)) : p.kind === "grass" ? (o(), r(M, { key: 2 }, [
          n[4] || (n[4] = e("path", {
            d: "M27 75L31 36L47 69L55 20L65 66L78 30L82 73L102 42L105 78L72 85Z",
            fill: "currentColor",
            "fill-opacity": ".2"
          }, null, -1)),
          n[5] || (n[5] = e("path", { d: "M39 78L35 50M60 79L56 35M75 81L78 47M95 80L101 59" }, null, -1))
        ], 64)) : p.kind === "person" ? (o(), r(M, { key: 3 }, [
          n[6] || (n[6] = e("circle", {
            cx: "70",
            cy: "23",
            r: "10",
            fill: "currentColor",
            "fill-opacity": ".2"
          }, null, -1)),
          n[7] || (n[7] = e("path", {
            d: "M59 38L81 38L86 61L79 63L77 46L76 80L68 80L66 59L64 80L57 80L60 46L52 62L46 58Z",
            fill: "currentColor",
            "fill-opacity": ".16"
          }, null, -1))
        ], 64)) : p.kind === "car" || p.kind === "truck" ? (o(), r(M, { key: 4 }, [
          n[8] || (n[8] = e("path", {
            d: "M22 60L24 47L42 41L55 26L89 31L107 49L119 57V71L45 82L22 70Z",
            fill: "currentColor",
            "fill-opacity": ".18"
          }, null, -1)),
          n[9] || (n[9] = e("path", { d: "M42 41L74 48L107 49M55 26L74 34L89 31M74 34V48M22 60L45 67L119 57M45 67V82" }, null, -1)),
          n[10] || (n[10] = e("ellipse", {
            cx: "38",
            cy: "70",
            rx: "8",
            ry: "10",
            fill: "#fff"
          }, null, -1)),
          n[11] || (n[11] = e("ellipse", {
            cx: "100",
            cy: "68",
            rx: "8",
            ry: "10",
            fill: "#fff"
          }, null, -1))
        ], 64)) : p.kind === "tower" ? (o(), r(M, { key: 5 }, [
          n[12] || (n[12] = e("path", {
            d: "M49 74V25L76 15L96 24V68L70 80Z",
            fill: "currentColor",
            "fill-opacity": ".13"
          }, null, -1)),
          n[13] || (n[13] = e("path", {
            d: "M49 25L70 34L96 24M70 34V80M49 35L70 44L96 34M49 45L70 54L96 44M49 55L70 64L96 54M49 65L70 74L96 64M59 30V77M82 29V75",
            opacity: ".7"
          }, null, -1)),
          n[14] || (n[14] = e("path", { d: "M61 23V17L79 12L88 17V24" }, null, -1))
        ], 64)) : p.kind === "warehouse" || p.kind === "container" ? (o(), r(M, { key: 6 }, [
          n[15] || (n[15] = e("path", {
            d: "M29 60V39L69 24L113 41V64L72 79Z",
            fill: "currentColor",
            "fill-opacity": ".13"
          }, null, -1)),
          n[16] || (n[16] = e("path", { d: "M29 39L72 55L113 41M72 55V79M38 43V63M46 46V66M54 49V69M62 52V72M82 52V73M92 48V70M103 45V66" }, null, -1)),
          p.kind === "warehouse" ? (o(), r("path", et)) : x("", !0)
        ], 64)) : p.kind === "solar" ? (o(), r(M, { key: 7 }, [
          n[17] || (n[17] = e("path", {
            d: "M27 50L43 28L78 41L62 63ZM69 64L85 42L119 55L103 77Z",
            fill: "currentColor",
            "fill-opacity": ".23"
          }, null, -1)),
          n[18] || (n[18] = e("path", { d: "M34 40L70 53M35 52L51 31M46 57L62 36M77 54L111 67M78 67L94 46M90 72L105 50M41 57V70M76 69V81M102 76V83" }, null, -1))
        ], 64)) : p.kind === "turbine" ? (o(), r(M, { key: 8 }, [
          n[19] || (n[19] = e("path", {
            d: "M67 78L71 37L74 78ZM71 37L68 12L74 13ZM71 37L96 48L93 53ZM71 37L49 54L46 49Z",
            fill: "currentColor",
            "fill-opacity": ".2"
          }, null, -1)),
          n[20] || (n[20] = e("circle", {
            cx: "71",
            cy: "37",
            r: "4"
          }, null, -1)),
          n[21] || (n[21] = e("ellipse", {
            cx: "71",
            cy: "79",
            rx: "13",
            ry: "4"
          }, null, -1))
        ], 64)) : p.kind === "tree" ? (o(), r(M, { key: 9 }, [
          n[22] || (n[22] = e("path", { d: "M68 76V49L73 46V76" }, null, -1)),
          n[23] || (n[23] = e("path", {
            d: "M70 15L48 29L41 48L53 60L77 63L96 48L94 31L81 18Z",
            fill: "currentColor",
            "fill-opacity": ".15"
          }, null, -1)),
          n[24] || (n[24] = e("path", {
            d: "M70 15L69 41L41 48M69 41L94 31M69 41L77 63M48 29L69 41",
            opacity: ".5"
          }, null, -1)),
          n[25] || (n[25] = e("path", { d: "M48 76L69 84L91 76L70 69Z" }, null, -1))
        ], 64)) : p.kind === "robot" ? (o(), r(M, { key: 10 }, [
          n[26] || (n[26] = e("path", {
            d: "M42 74L65 82L92 73L68 65ZM65 70V53L53 37L61 31L77 48V60M57 31L78 20L99 32L93 40L77 31L66 40M96 36L101 49L94 54M102 49L108 55",
            "stroke-width": "4"
          }, null, -1)),
          n[27] || (n[27] = e("circle", {
            cx: "60",
            cy: "36",
            r: "6",
            fill: "#192a3a"
          }, null, -1)),
          n[28] || (n[28] = e("circle", {
            cx: "96",
            cy: "34",
            r: "5",
            fill: "#192a3a"
          }, null, -1))
        ], 64)) : p.kind === "camera" ? (o(), r(M, { key: 11 }, [
          n[29] || (n[29] = e("path", {
            d: "M61 78V36L68 33V78M65 36L85 33M79 25L101 20L113 25V36L91 41L79 35Z",
            fill: "currentColor",
            "fill-opacity": ".15"
          }, null, -1)),
          n[30] || (n[30] = e("path", { d: "M79 25L91 31L113 25M91 31V41" }, null, -1)),
          n[31] || (n[31] = e("ellipse", {
            cx: "103",
            cy: "32",
            rx: "4",
            ry: "3"
          }, null, -1)),
          n[32] || (n[32] = e("ellipse", {
            cx: "65",
            cy: "79",
            rx: "13",
            ry: "4"
          }, null, -1))
        ], 64)) : p.kind === "pump" ? (o(), r(M, { key: 12 }, [
          n[33] || (n[33] = e("path", {
            d: "M26 69L66 83L114 67L73 54ZM37 58V42L58 34L74 41V58L54 65Z",
            fill: "currentColor",
            "fill-opacity": ".15"
          }, null, -1)),
          n[34] || (n[34] = e("path", { d: "M37 42L54 49L74 41M54 49V65M73 52L95 44V28L102 25V53L81 61M92 36L105 40" }, null, -1)),
          n[35] || (n[35] = e("ellipse", {
            cx: "80",
            cy: "54",
            rx: "8",
            ry: "10"
          }, null, -1))
        ], 64)) : (o(), r(M, { key: 13 }, [
          n[36] || (n[36] = e("path", {
            d: "M52 76V28L72 20L88 26V70L69 79Z",
            fill: "currentColor",
            "fill-opacity": ".13"
          }, null, -1)),
          n[37] || (n[37] = e("path", { d: "M52 28L69 35L88 26M69 35V79M56 42L64 45V55L56 52ZM75 49L83 46M75 55L83 52M88 36Q106 34 103 64Q94 72 92 56" }, null, -1)),
          n[38] || (n[38] = e("path", { d: "M52 25L71 16L91 23" }, null, -1))
        ], 64))
      ])
    ], 4));
  }
}, tt = { class: "ase-environment-panel" }, at = { class: "ase-environment-section" }, nt = { class: "ase-sky-grid" }, st = ["aria-label", "aria-pressed", "onClick"], ot = ["src"], it = { class: "ase-environment-section" }, ut = { class: "ase-ground-grid" }, dt = ["aria-label", "onClick"], rt = ["src"], vt = { class: "ase-environment-tip" }, mt = {
  __name: "SceneEnvironmentPanel",
  props: { modelValue: Object },
  emits: ["change", "ground"],
  setup(p, { emit: Q }) {
    const n = Q, w = { none: me, sunny: Jl, overcast: cl, rainy: Gl };
    return (V, k) => (o(), r("div", tt, [
      k[15] || (k[15] = e("div", { class: "ase-library-intro" }, [
        e("span", null, "LIGHT & LANDSCAPE"),
        e("h2", null, "为空间，添一层真实。"),
        e("p", null, "天空、光照与地面，融入已有场景。")
      ], -1)),
      e("section", at, [
        k[10] || (k[10] = e("h3", null, [
          f("天空环境 "),
          e("small", null, "360° PANORAMA")
        ], -1)),
        e("div", nt, [
          (o(!0), r(M, null, B(v(El), (y) => (o(), r("button", {
            key: y.id,
            "aria-label": "天空环境 " + y.name,
            "aria-pressed": p.modelValue.sky === y.id,
            class: U({ active: p.modelValue.sky === y.id }),
            onClick: (m) => {
              p.modelValue.sky = y.id, n("change");
            }
          }, [
            e("div", {
              class: U({ "sky-transparent": y.id === "none" })
            }, [
              y.url ? (o(), r("img", {
                key: 0,
                src: v(Ve)(y.url.replace(".webp", "-thumb.webp")),
                alt: "",
                loading: "lazy"
              }, null, 8, ot)) : x("", !0),
              (o(), E(K(w[y.id]), { size: 18 }))
            ], 2),
            e("strong", null, L(y.name), 1),
            e("small", null, L(y.subtitle), 1)
          ], 10, st))), 128))
        ]),
        p.modelValue.sky !== "none" ? (o(), r(M, { key: 0 }, [
          d(g, {
            modelValue: p.modelValue.brightness,
            "onUpdate:modelValue": k[0] || (k[0] = (y) => p.modelValue.brightness = y),
            label: "天空亮度",
            type: "range",
            min: 0.2,
            max: 2,
            step: 0.05,
            onCommit: k[1] || (k[1] = (y) => n("change"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: p.modelValue.rotation,
            "onUpdate:modelValue": k[2] || (k[2] = (y) => p.modelValue.rotation = y),
            label: "天空朝向",
            type: "range",
            min: -180,
            max: 180,
            unit: "°",
            onCommit: k[3] || (k[3] = (y) => n("change"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: p.modelValue.blur,
            "onUpdate:modelValue": k[4] || (k[4] = (y) => p.modelValue.blur = y),
            label: "背景柔化",
            type: "range",
            min: 0,
            max: 0.6,
            step: 0.02,
            onCommit: k[5] || (k[5] = (y) => n("change"))
          }, null, 8, ["modelValue"])
        ], 64)) : x("", !0),
        d(g, {
          "model-value": p.modelValue.fog * 1e3,
          label: "空间雾感",
          type: "range",
          min: 0,
          max: 15,
          step: 0.5,
          "onUpdate:modelValue": k[6] || (k[6] = (y) => p.modelValue.fog = y / 1e3),
          onCommit: k[7] || (k[7] = (y) => n("change"))
        }, null, 8, ["model-value"]),
        p.modelValue.sky === "rainy" ? (o(), E(g, {
          key: 1,
          modelValue: p.modelValue.rain,
          "onUpdate:modelValue": k[8] || (k[8] = (y) => p.modelValue.rain = y),
          label: "雨幕密度",
          type: "range",
          min: 0,
          max: 1,
          step: 0.05,
          onCommit: k[9] || (k[9] = (y) => n("change"))
        }, null, 8, ["modelValue"])) : x("", !0),
        k[11] || (k[11] = e("p", { class: "ase-field-note" }, " 天空同时参与环境反射。雨幕随场景播放与暂停，调整环境不重建原场景。 ", -1))
      ]),
      e("section", it, [
        k[12] || (k[12] = e("h3", null, [
          f("地面与铺装 "),
          e("small", null, "EDITABLE GROUND")
        ], -1)),
        e("div", ut, [
          (o(!0), r(M, null, B(v(Ce).filter(
            (y) => ["concrete", "grass", "tile", "wood"].includes(y.id)
          ), (y) => (o(), r("button", {
            key: y.id,
            "aria-label": "添加" + y.name + "地面",
            onClick: (m) => n("ground", y.id)
          }, [
            e("img", {
              src: v(Ve)(y.url),
              alt: "",
              loading: "lazy"
            }, null, 8, rt),
            e("span", null, [
              f(L(y.name), 1),
              d(v(de), { size: 12 })
            ])
          ], 8, dt))), 128))
        ]),
        k[13] || (k[13] = e("p", { class: "ase-field-note" }, " 加入可选中、移动、缩放的地面模型；在右侧调整贴图重复、方向和材质。原有建筑与对象保持不变。 ", -1))
      ]),
      e("section", vt, [
        d(v(me), { size: 16 }),
        k[14] || (k[14] = e("div", null, [
          e("strong", null, "环境素材，就在模型库"),
          e("p", null, "远山、岩石、草丛、人物与车辆，可与场景自由组合。")
        ], -1))
      ])
    ]));
  }
}, pt = { class: "ase-scale-heading" }, bt = ["aria-pressed", "title"], yt = { class: "ase-vector" }, kt = { class: "ase-scale-presets" }, ft = {
  __name: "SceneScaleControls",
  props: { modelValue: Array, linked: Boolean },
  emits: ["update:modelValue", "update:linked", "commit"],
  setup(p, { emit: Q }) {
    const n = p, w = Q;
    function V(y, m) {
      w("update:modelValue", yl(n.modelValue, y, m, n.linked));
    }
    function k(y) {
      w("update:modelValue", y === null ? [1, 1, 1] : kl(n.modelValue, y)), w("commit");
    }
    return (y, m) => (o(), r(M, null, [
      e("div", pt, [
        m[5] || (m[5] = e("span", null, [
          f("模型缩放 "),
          e("small", null, "×")
        ], -1)),
        e("button", {
          type: "button",
          "aria-pressed": p.linked,
          "aria-label": "保持缩放比例",
          title: p.linked ? "三个轴按当前比例同步调整" : "分别调整三个轴",
          onClick: m[0] || (m[0] = (D) => w("update:linked", !p.linked))
        }, [
          (o(), E(K(p.linked ? v(ql) : v(hl)), { size: 12 })),
          f(L(p.linked ? "保持比例" : "独立轴向"), 1)
        ], 8, bt)
      ]),
      e("div", yt, [
        (o(), r(M, null, B(["X", "Y", "Z"], (D, Y) => d(g, {
          key: D,
          "model-value": p.modelValue[Y],
          label: "缩放 " + D,
          min: v(bl),
          max: v(pl),
          step: 0.05,
          "onUpdate:modelValue": (S) => V(Y, S),
          onCommit: m[1] || (m[1] = (S) => w("commit"))
        }, null, 8, ["model-value", "label", "min", "max", "onUpdate:modelValue"])), 64))
      ]),
      e("div", kt, [
        e("button", {
          type: "button",
          "aria-label": "选中模型缩小至一半",
          onClick: m[2] || (m[2] = (D) => k(0.5))
        }, "× 0.5"),
        e("button", {
          type: "button",
          "aria-label": "还原选中模型缩放",
          onClick: m[3] || (m[3] = (D) => k(null))
        }, [
          d(v(Me), { size: 10 }),
          m[6] || (m[6] = f("还原", -1))
        ]),
        e("button", {
          type: "button",
          "aria-label": "选中模型放大至两倍",
          onClick: m[4] || (m[4] = (D) => k(2))
        }, "× 2")
      ]),
      m[7] || (m[7] = e("p", { class: "ase-scale-note" }, "数值与拖动实时生效，滚轮仅调整视距。", -1))
    ], 64));
  }
}, ct = { class: "asc-panel" }, gt = { class: "ase-section" }, Lt = { key: 0 }, Vt = { key: 1 }, Ct = {
  key: 1,
  class: "asc-badge-bar"
}, Mt = { class: "asc-chip-grid" }, xt = { class: "asc-runtime-group" }, $t = {
  key: 0,
  class: "asc-runtime-card"
}, wt = {
  key: 0,
  class: "ase-section"
}, Ut = {
  key: 1,
  class: "ase-section asc-tree-section"
}, zt = {
  key: 0,
  class: "asc-filter-pills"
}, St = {
  key: 1,
  class: "asc-search"
}, Ot = {
  key: 2,
  class: "asc-override-bar"
}, jt = {
  class: "asc-tree",
  "data-testid": "assembly-tree"
}, Et = ["data-node-key"], At = ["onClick"], Pt = ["title"], Tt = {
  key: 0,
  class: "asc-tag is-spin"
}, Rt = {
  key: 0,
  class: "asc-node-body"
}, It = { class: "asc-node-path-row" }, Nt = ["title"], Bt = ["onClick"], Dt = { class: "asc-offset-block" }, Zt = { class: "ase-vector asc-vector-tight" }, Gt = {
  key: 1,
  class: "ase-field-note asc-spin-note"
}, Ft = {
  key: 0,
  class: "ase-field-note"
}, qt = {
  __name: "SceneCutawayPanel",
  props: {
    object: { type: Object, required: !0 },
    meta: { type: Object, default: null },
    inspectPick: { type: Boolean, default: !1 },
    pickedPartKey: { type: String, default: "" }
  },
  emits: ["commit", "update:inspectPick", "select-part"],
  setup(p, { emit: Q }) {
    const n = p, w = Q, V = z(""), k = z("all"), y = z("");
    ul(
      () => n.pickedPartKey,
      (b) => {
        b && (y.value = b);
      }
    );
    const m = X(() => n.object.cutaway), D = X(() => {
      const b = n.meta?.nodes || [];
      let a = 0, u = 0;
      for (const $ of b)
        q($) ? a++ : u++;
      return { all: b.length, shell: a, part: u };
    }), Y = X(() => {
      const b = n.meta?.nodes || [], a = V.value.trim().toLowerCase();
      return b.filter((u) => {
        const $ = q(u);
        return k.value === "shell" && !$ || k.value === "part" && $ ? !1 : a ? ee(u).toLowerCase().includes(a) || u.name.toLowerCase().includes(a) || u.key.toLowerCase().includes(a) : !0;
      });
    });
    function S(b) {
      return (!m.value.overrides || typeof m.value.overrides != "object") && (m.value.overrides = {}), m.value.overrides[b] || (m.value.overrides[b] = {}), m.value.overrides[b];
    }
    function A(b) {
      return m.value.overrides?.[b] || null;
    }
    function q(b) {
      const a = A(b.key);
      return a?.isShell !== void 0 ? !!a.isShell : !!b.defaultIsShell;
    }
    function ee(b) {
      return A(b.key)?.partLabel || b.defaultPartLabel || b.name;
    }
    function N(b) {
      const a = A(b.key);
      if (Array.isArray(a?.explodeOffset) && a.explodeOffset.length === 3)
        return a.explodeOffset;
      if (m.value.autoExplode && b.defaultExplodeOffset.every((u) => Math.abs(u) < 1e-6)) {
        const u = (n.meta?.boundsRadius || 1) * (m.value.autoDistance || 0.8);
        return b.autoRadialDir.map(($) => Number(($ * u).toFixed(4)));
      }
      return b.defaultExplodeOffset;
    }
    function P(b) {
      const a = A(b.key);
      return a?.spinAxis !== void 0 ? a.spinAxis : b.defaultSpinAxis || "";
    }
    function se(b) {
      const a = A(b.key);
      return a?.spinSpeed !== void 0 ? a.spinSpeed : b.defaultSpinSpeed || 0;
    }
    function ie() {
      m.value.explode = m.value.explode > 0.5 ? 0 : 1, w("commit");
    }
    function J(b) {
      m.value[b] = !m.value[b], w("commit");
    }
    function le(b) {
      y.value = y.value === b.key ? "" : b.key, w("select-part", b.key);
    }
    function h(b, a) {
      const u = S(b.key);
      u.isShell = !!a, w("commit");
    }
    function O(b, a) {
      const u = S(b.key);
      u.partLabel = String(a || "").slice(0, 60), w("commit");
    }
    function T(b, a, u) {
      const $ = Number(u);
      if (!Number.isFinite($)) return;
      const Z = S(b.key), j = [...N(b)];
      j[a] = Math.max(-50, Math.min(50, $)), Z.explodeOffset = j, w("commit");
    }
    function R(b, a) {
      const u = S(b.key);
      u.spinAxis = a, a && !se(b) && (u.spinSpeed = 1.6), w("commit");
    }
    function _(b, a) {
      const u = Number(a);
      if (!Number.isFinite(u)) return;
      const $ = S(b.key);
      $.spinSpeed = Math.max(-20, Math.min(20, u)), w("commit");
    }
    function te(b) {
      m.value.overrides && m.value.overrides[b.key] && (delete m.value.overrides[b.key], w("commit"));
    }
    function H() {
      m.value.overrides = {}, w("commit");
    }
    const W = X(() => Object.keys(m.value.overrides || {}).length);
    return (b, a) => (o(), r("div", ct, [
      e("section", gt, [
        a[30] || (a[30] = e("h3", null, [
          f("剖面与爆炸拆解 "),
          e("span", null, "CUTAWAY & EXPLODE")
        ], -1)),
        p.meta ? (o(), r("div", {
          key: 0,
          class: U(["asc-badge-bar", { contract: p.meta.hasContract }])
        }, [
          d(v(gl), { size: 13 }),
          p.meta.hasContract ? (o(), r("span", Lt, " 已识别工业剖面契约 · " + L(p.meta.counts.shells) + " 外壳 / " + L(p.meta.counts.parts) + " 组件 / " + L(p.meta.counts.spinners) + " 旋转轴 ", 1)) : (o(), r("span", Vt, " 通用多部件 GLB（" + L(p.meta.nodes.length) + " 节点）· 支持自动径向爆炸与外壳标记 ", 1))
        ], 2)) : (o(), r("div", Ct, "正在解析 GLB 节点结构…")),
        d(g, {
          modelValue: m.value.enabled,
          "onUpdate:modelValue": a[0] || (a[0] = (u) => m.value.enabled = u),
          label: "启用剖面与爆炸拆解",
          type: "toggle",
          onCommit: a[1] || (a[1] = (u) => w("commit"))
        }, null, 8, ["modelValue"]),
        m.value.enabled ? (o(), r(M, { key: 2 }, [
          e("button", {
            type: "button",
            class: U(["asc-primary-btn", { active: m.value.explode > 0.5 }]),
            "data-testid": "scene-cutaway-toggle-explode",
            onClick: ie
          }, [
            d(v(re), { size: 14 }),
            e("span", null, L(m.value.explode > 0.5 ? "一键复位装配" : "一键爆炸拆解"), 1)
          ], 2),
          d(g, {
            modelValue: m.value.explode,
            "onUpdate:modelValue": a[2] || (a[2] = (u) => m.value.explode = u),
            label: "爆炸展开程度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.01,
            onCommit: a[3] || (a[3] = (u) => w("commit"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: m.value.shellOpacity,
            "onUpdate:modelValue": a[4] || (a[4] = (u) => m.value.shellOpacity = u),
            label: "外壳透明度",
            type: "range",
            min: 0.05,
            max: 0.75,
            step: 0.01,
            onCommit: a[5] || (a[5] = (u) => w("commit"))
          }, null, 8, ["modelValue"]),
          e("div", Mt, [
            e("button", {
              type: "button",
              class: U(["asc-chip", { active: m.value.wire }]),
              "data-testid": "scene-cutaway-toggle-wire",
              onClick: a[6] || (a[6] = (u) => J("wire"))
            }, [
              d(v(Nl), { size: 13 }),
              a[26] || (a[26] = e("span", null, "蓝图线框", -1))
            ], 2),
            e("button", {
              type: "button",
              class: U(["asc-chip", { active: m.value.cool }]),
              "data-testid": "scene-cutaway-toggle-cool",
              onClick: a[7] || (a[7] = (u) => J("cool"))
            }, [
              d(v(Wl), { size: 13 }),
              a[27] || (a[27] = e("span", null, "冷蓝着色", -1))
            ], 2),
            e("button", {
              type: "button",
              class: U(["asc-chip", { active: m.value.useLocalGrid }]),
              onClick: a[8] || (a[8] = (u) => J("useLocalGrid"))
            }, [
              d(v(ge), { size: 13 }),
              a[28] || (a[28] = e("span", null, "三平面网格", -1))
            ], 2)
          ]),
          e("div", xt, [
            d(g, {
              modelValue: m.value.showRuntimeControls,
              "onUpdate:modelValue": a[9] || (a[9] = (u) => m.value.showRuntimeControls = u),
              label: "大屏运行态显示拆解控制栏",
              type: "toggle",
              onCommit: a[10] || (a[10] = (u) => w("commit"))
            }, null, 8, ["modelValue"]),
            m.value.showRuntimeControls ? (o(), r("div", $t, [
              a[29] || (a[29] = e("p", { class: "asc-runtime-caption" }, "大屏底部栏显示按钮", -1)),
              d(g, {
                modelValue: m.value.showRuntimeRunning,
                "onUpdate:modelValue": a[11] || (a[11] = (u) => m.value.showRuntimeRunning = u),
                label: "显示「运转」按钮",
                type: "toggle",
                "data-testid": "toggle-runtime-running",
                onCommit: a[12] || (a[12] = (u) => w("commit"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: m.value.showRuntimeExplode,
                "onUpdate:modelValue": a[13] || (a[13] = (u) => m.value.showRuntimeExplode = u),
                label: "显示「拆解」按钮",
                type: "toggle",
                "data-testid": "toggle-runtime-explode",
                onCommit: a[14] || (a[14] = (u) => w("commit"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: m.value.showRuntimeWire,
                "onUpdate:modelValue": a[15] || (a[15] = (u) => m.value.showRuntimeWire = u),
                label: "显示「线框」按钮",
                type: "toggle",
                "data-testid": "toggle-runtime-wire",
                onCommit: a[16] || (a[16] = (u) => w("commit"))
              }, null, 8, ["modelValue"])
            ])) : x("", !0)
          ])
        ], 64)) : x("", !0)
      ]),
      m.value.enabled ? (o(), r("section", wt, [
        a[31] || (a[31] = e("h3", null, [
          f("通用 GLB 爆炸向导 "),
          e("span", null, "AUTHORING")
        ], -1)),
        d(g, {
          modelValue: m.value.autoExplode,
          "onUpdate:modelValue": a[17] || (a[17] = (u) => m.value.autoExplode = u),
          label: "自动径向爆炸（无契约 GLB 适用）",
          type: "toggle",
          onCommit: a[18] || (a[18] = (u) => w("commit"))
        }, null, 8, ["modelValue"]),
        m.value.autoExplode ? (o(), E(g, {
          key: 0,
          modelValue: m.value.autoDistance,
          "onUpdate:modelValue": a[19] || (a[19] = (u) => m.value.autoDistance = u),
          label: "径向扩散倍率",
          type: "range",
          min: 0.1,
          max: 3,
          step: 0.05,
          onCommit: a[20] || (a[20] = (u) => w("commit"))
        }, null, 8, ["modelValue"])) : x("", !0),
        e("button", {
          type: "button",
          class: U(["asc-inspect-btn", { active: p.inspectPick }]),
          "data-testid": "scene-cutaway-inspect-pick",
          onClick: a[21] || (a[21] = (u) => w("update:inspectPick", !p.inspectPick))
        }, [
          d(v(Fl), { size: 13 }),
          e("span", null, L(p.inspectPick ? "退出穿透拾取（当前点击定位子部件）" : "画布穿透拾取子部件"), 1)
        ], 2),
        a[32] || (a[32] = e("p", { class: "ase-field-note" }, " 开启后点击模型透明外壳，可直接穿透选中内部零件并在下方装配树高亮定位。 ", -1))
      ])) : x("", !0),
      m.value.enabled && p.meta ? (o(), r("section", Ut, [
        e("h3", null, [
          a[33] || (a[33] = f(" 节点装配树 ", -1)),
          e("span", null, L(Y.value.length) + " / " + L(p.meta.nodes.length), 1)
        ]),
        p.meta.nodes.length > 0 ? (o(), r("div", zt, [
          e("button", {
            type: "button",
            class: U({ active: k.value === "all" }),
            onClick: a[22] || (a[22] = (u) => k.value = "all")
          }, " 全部 (" + L(D.value.all) + ") ", 3),
          e("button", {
            type: "button",
            class: U({ active: k.value === "shell" }),
            onClick: a[23] || (a[23] = (u) => k.value = "shell")
          }, " 外壳 (" + L(D.value.shell) + ") ", 3),
          e("button", {
            type: "button",
            class: U({ active: k.value === "part" }),
            onClick: a[24] || (a[24] = (u) => k.value = "part")
          }, " 部件 (" + L(D.value.part) + ") ", 3)
        ])) : x("", !0),
        p.meta.nodes.length > 6 ? (o(), r("div", St, [
          d(v(Ze), { size: 12 }),
          ae(e("input", {
            "onUpdate:modelValue": a[25] || (a[25] = (u) => V.value = u),
            type: "text",
            placeholder: "搜索节点名称或路径…",
            "aria-label": "搜索 GLB 节点"
          }, null, 512), [
            [ne, V.value]
          ])
        ])) : x("", !0),
        W.value > 0 ? (o(), r("div", Ot, [
          e("span", null, "已自定义 " + L(W.value) + " 个节点", 1),
          e("button", {
            type: "button",
            onClick: H
          }, [
            d(v(Me), { size: 11 }),
            a[34] || (a[34] = f("全部恢复默认 ", -1))
          ])
        ])) : x("", !0),
        e("div", jt, [
          (o(!0), r(M, null, B(Y.value, (u) => (o(), r("div", {
            key: u.key,
            class: U(["asc-node", {
              expanded: y.value === u.key,
              picked: p.pickedPartKey === u.key,
              overridden: !!A(u.key)
            }]),
            "data-node-key": u.key
          }, [
            e("button", {
              type: "button",
              class: "asc-node-head",
              onClick: ($) => le(u)
            }, [
              (o(), E(K(y.value === u.key ? v(Ll) : v(Le)), {
                size: 12,
                class: "asc-chevron"
              })),
              e("span", {
                class: U(["asc-node-dot", { shell: q(u) }])
              }, null, 2),
              e("span", {
                class: "asc-node-name",
                title: u.key
              }, L(ee(u)), 9, Pt),
              P(u) ? (o(), r("span", Tt, "SPIN")) : x("", !0),
              e("span", {
                class: U(["asc-tag", { shell: q(u) }])
              }, L(q(u) ? "SHELL" : "PART"), 3)
            ], 8, At),
            y.value === u.key ? (o(), r("div", Rt, [
              e("div", It, [
                e("code", {
                  class: "asc-node-path",
                  title: u.key
                }, L(u.key), 9, Nt),
                A(u.key) ? (o(), r("button", {
                  key: 0,
                  type: "button",
                  class: "asc-mini-reset",
                  onClick: ($) => te(u)
                }, " 恢复默认 ", 8, Bt)) : x("", !0)
              ]),
              d(g, {
                "model-value": q(u),
                label: "设为透视外壳 (is_shell)",
                type: "toggle",
                "onUpdate:modelValue": ($) => h(u, $)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              d(g, {
                "model-value": ee(u),
                label: "部件显示名称",
                type: "text",
                "onUpdate:modelValue": ($) => O(u, $)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              e("div", Dt, [
                a[35] || (a[35] = e("div", { class: "asc-offset-head" }, [
                  e("span", null, "爆炸偏移"),
                  e("small", null, "GLB 局部坐标 (m)")
                ], -1)),
                e("div", Zt, [
                  (o(), r(M, null, B(["X", "Y", "Z"], ($, Z) => d(g, {
                    key: $,
                    "model-value": N(u)[Z],
                    label: $,
                    min: -50,
                    max: 50,
                    step: 0.01,
                    "onUpdate:modelValue": (j) => T(u, Z, j)
                  }, null, 8, ["model-value", "label", "onUpdate:modelValue"])), 64))
                ])
              ]),
              d(g, {
                "model-value": P(u),
                label: "自转轴",
                type: "select",
                options: [
                  { id: "", name: "无自转" },
                  { id: "X", name: "绕 X 轴" },
                  { id: "Y", name: "绕 Y 轴" },
                  { id: "Z", name: "绕 Z 轴" }
                ],
                "onUpdate:modelValue": ($) => R(u, $)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              P(u) ? (o(), E(g, {
                key: 0,
                "model-value": se(u),
                label: "自转速度 (rad/s)",
                type: "range",
                min: -10,
                max: 10,
                step: 0.1,
                "onUpdate:modelValue": ($) => _(u, $)
              }, null, 8, ["model-value", "onUpdate:modelValue"])) : x("", !0),
              P(u) ? (o(), r("p", Gt, " 点击画布右上角播放/暂停按钮预览自转效果。 ")) : x("", !0)
            ])) : x("", !0)
          ], 10, Et))), 128)),
          Y.value.length ? x("", !0) : (o(), r("p", Ft, "未找到匹配的 GLB 节点"))
        ])
      ])) : x("", !0)
    ]));
  }
}, Xt = /* @__PURE__ */ Il(qt, [["__scopeId", "data-v-25c04472"]]), Ht = { class: "ase-backdrop" }, Kt = { class: "ase-topbar" }, Yt = { class: "ase-brand" }, Jt = ["disabled"], Wt = { class: "ase-brand-icon" }, Qt = { class: "ase-top-actions" }, ht = ["disabled"], _t = ["disabled"], ea = { class: "ase-library" }, la = { class: "ase-library-tabs" }, ta = {
  key: 0,
  class: "ase-library-scroll"
}, aa = { class: "ase-search" }, na = { class: "ase-categories" }, sa = ["onClick"], oa = { class: "ase-preset-grid" }, ia = ["aria-label", "onClick"], ua = {
  key: 0,
  class: "ase-empty-small"
}, da = { class: "ase-import-section" }, ra = ["disabled"], va = ["onClick"], ma = ["title"], pa = {
  key: 1,
  class: "ase-object-scroll"
}, ba = { class: "ase-scene-root" }, ya = { class: "ase-object-heading" }, ka = {
  key: 0,
  class: "ase-object-empty"
}, fa = ["aria-label", "onClick", "onDblclick"], ca = ["aria-label", "onClick"], ga = ["aria-label", "onClick"], La = {
  key: 2,
  class: "ase-library-scroll"
}, Va = { class: "ase-stage-caption" }, Ca = {
  class: "ase-toolbar",
  role: "toolbar",
  "aria-label": "3D 场景工具"
}, Ma = ["disabled"], xa = ["disabled"], $a = ["aria-pressed", "aria-label", "title", "disabled", "onClick"], wa = { key: 0 }, Ua = ["value", "disabled", "title"], za = ["aria-pressed", "disabled"], Sa = ["aria-pressed", "disabled"], Oa = ["disabled"], ja = { class: "ase-stage-actions" }, Ea = ["aria-label"], Aa = {
  key: 0,
  class: "ase-placement-hint"
}, Pa = {
  key: 1,
  class: "ase-stage-toast",
  role: "status"
}, Ta = { class: "ase-stage-bottom" }, Ra = { class: "ase-inspector" }, Ia = { class: "ase-selected-heading" }, Na = ["disabled"], Ba = ["disabled"], Da = ["disabled"], Za = ["disabled"], Ga = ["disabled"], Fa = {
  key: 0,
  class: "ase-load-error"
}, qa = {
  key: 1,
  class: "ase-lock-note"
}, Xa = { class: "ase-property-tabs" }, Ha = { key: 0 }, Ka = { key: 0 }, Ya = ["disabled"], Ja = { class: "ase-section" }, Wa = { class: "ase-vector" }, Qa = { class: "ase-vector" }, ha = {
  key: 0,
  class: "ase-section"
}, _a = { class: "ase-material-grid" }, en = ["disabled", "aria-label", "onClick"], ln = { class: "ase-vector" }, tn = { class: "ase-section" }, an = {
  key: 1,
  class: "ase-section"
}, nn = {
  key: 0,
  class: "ase-field-note"
}, sn = { class: "ase-section" }, on = { class: "ase-vector" }, un = { class: "ase-section" }, dn = { class: "ase-description-label" }, rn = { class: "ase-data-heading" }, vn = ["onUpdate:modelValue", "aria-label"], mn = ["aria-label", "onClick"], pn = ["onUpdate:modelValue", "aria-label"], bn = ["onUpdate:modelValue", "aria-label"], yn = ["disabled"], kn = {
  key: 1,
  class: "ase-inspector-empty"
}, fn = { class: "ase-inspector-footer" }, Sn = {
  __name: "SceneEditor",
  props: {
    node: Object,
    theme: Object,
    assets: Object,
    modelAssets: Array,
    uploadModels: Function,
    includeAsset: Function
  },
  emits: ["apply", "cancel"],
  setup(p, { emit: Q }) {
    const n = p, w = Q, V = z(JSON.parse(JSON.stringify(n.node)));
    V.value.props.sceneObjects = fe(V.value.props.sceneObjects), V.value.props.sceneEnvironment = Ie(V.value.props.sceneEnvironment);
    let k = "", y = !1;
    if (V.value.type === "model" && V.value.props.assetId) {
      const i = (n.modelAssets || []).find((t) => t.id === V.value.props.assetId)?.name || "", l = Al(V.value.props, {
        name: V.value.name,
        assetName: i
      });
      y = l.migrated, k = l.objectId;
    } else V.value.type === "model" && !V.value.props.assetId && !V.value.props.url && V.value.props.sceneObjects.length === 1 && (k = V.value.props.sceneObjects[0].id);
    const m = z(), D = z(), Y = z(), S = z(k), A = z("assets"), q = z("全部"), ee = z(""), N = z("properties"), P = z("translate"), se = z(!0), ie = z("world"), J = z(!1), le = z(!0), h = z(!1), O = z(!1), T = z(!1), R = z(!1), _ = z(!1), te = z(""), H = z(!1), W = z({}), b = z({}), a = z(!1), u = z(""), $ = z([]), Z = z(-1), j = X(() => V.value.props.sceneObjects), s = X(() => j.value.find((i) => i.id === S.value)), xe = X(
      () => [
        ...Pl,
        ...Ne.map((i) => ({
          ...i,
          id: "glb-" + i.id,
          modelPreset: i.id,
          subtitle: "GLB · 免费开源素材",
          color: "#9fbab7"
        }))
      ].filter(
        (i) => (q.value === "全部" || i.category === q.value) && (i.name + i.category).includes(ee.value)
      )
    ), Ge = X(() => (n.modelAssets || []).filter((i) => i.type === "model")), $e = X(
      () => n.node.type === "model" ? "3D 模型" : { city: "数字城市", park: "智慧园区", industry: "工业产线", agriculture: "智慧农业" }[n.node.props.variant] || "3D 场景"
    );
    let ue = !1, pe;
    const Fe = X(() => Z.value > 0), qe = X(() => Z.value < $.value.length - 1);
    function Xe() {
      return JSON.stringify({
        objects: j.value,
        camera: V.value.props.camera,
        target: V.value.props.target,
        sceneEnvironment: V.value.props.sceneEnvironment
      });
    }
    function we() {
      const i = Xe();
      i !== $.value[Z.value] && ($.value.splice(Z.value + 1), $.value.push(i), $.value.length > 60 && $.value.shift(), Z.value = $.value.length - 1);
    }
    function c() {
      ue || (ue = !0, queueMicrotask(() => {
        ue && (ue = !1, we());
      }));
    }
    function be(i) {
      ue = !1, we();
      const l = Z.value + i;
      if (l < 0 || l >= $.value.length) return;
      Z.value = l;
      const t = JSON.parse($.value[l]);
      V.value.props.sceneObjects = t.objects, V.value.props.camera = t.camera, V.value.props.target = t.target, V.value.props.sceneEnvironment = Ie(t.sceneEnvironment), j.value.some((C) => C.id === S.value) || (S.value = "");
    }
    function G(i) {
      te.value = i, clearTimeout(pe), pe = setTimeout(() => te.value = "", 3400);
    }
    function Ue(i) {
      S.value = i, T.value = !1, R.value = !1, a.value = !1, u.value = "";
      const l = j.value.find((t) => t.id === i);
      N.value === "cutaway" && l?.kind !== "model" && (N.value = "properties");
    }
    function oe(i, l = {}) {
      if (j.value.length >= 64) {
        G("每个场景最多添加 64 个对象");
        return;
      }
      O.value = !1, T.value = !1, R.value = !1;
      const t = j.value.length, C = Rl(i, {
        position: i === "ground" ? [0, -0.02, 0] : i === "mountains" ? [0, 0, -55] : [(t % 4 - 1.5) * 3, 0, 14 + Math.floor(t / 4) * 2],
        ...l
      });
      return j.value.push(C), S.value = C.id, N.value = i === "label" ? "label" : "properties", c(), G("已加入当前场景，可拖动坐标轴调整位置"), C;
    }
    function He(i) {
      if (i.modelPreset) {
        const l = Ne.find((t) => t.id === i.modelPreset);
        return oe("glb", { name: l.name, url: l.url, fitSize: l.fitSize });
      }
      return oe(i.id);
    }
    function Ke(i) {
      oe("ground", { material: { preset: i, textureRepeat: [16, 16] }, label: { enabled: !1 } });
    }
    function ze(i) {
      return Ce.find((l) => l.id === i)?.url;
    }
    async function Ye(i) {
      try {
        await n.includeAsset?.(i), oe("glb", { name: i.name, assetId: i.id });
      } catch (l) {
        G(l.message);
      }
    }
    async function Je(i) {
      const l = [...i.target.files];
      if (i.target.value = "", !!l.length) {
        if (l.some((t) => !/^.*\.(glb|gltf)$/i.test(t.name))) {
          G("请选择 GLB 或 glTF 模型文件");
          return;
        }
        if (j.value.length + l.length > 64) {
          G("每个场景最多添加 64 个对象");
          return;
        }
        _.value = !0;
        try {
          const t = await n.uploadModels(l);
          for (const C of t) oe("glb", { name: C.name, assetId: C.id });
        } catch (t) {
          G(t.message || "模型导入失败");
        } finally {
          _.value = !1;
        }
      }
    }
    function Se() {
      !s.value || s.value.locked || (V.value.props.sceneObjects = j.value.filter((i) => i.id !== S.value), S.value = "", c());
    }
    function Oe() {
      if (!s.value || s.value.locked || j.value.length >= 64) return;
      const i = Tl(s.value);
      j.value.push(i), S.value = i.id, c();
    }
    function We(i) {
      i.visible = !i.visible, c();
    }
    function je(i) {
      i.locked = !i.locked, c();
    }
    function Qe(i) {
      !s.value || s.value.locked || (s.value.material = fe([
        {
          ...s.value,
          material: {
            preset: i.id,
            ...i,
            textureRepeat: s.value.material.textureRepeat,
            textureRotation: s.value.material.textureRotation
          }
        }
      ])[0].material, c());
    }
    function he(i) {
      const l = j.value.find((t) => t.id === i.id);
      if (!(!l || l.locked))
        for (const t of ["position", "rotation", "scale"]) l[t] = i[t];
    }
    function _e(i) {
      R.value && s.value && !s.value.locked ? (s.value.position = i.map((l) => Math.round(l * 1e3) / 1e3), R.value = !1, c(), G("模型已放置到选中的场景表面")) : oe("label", { position: i });
    }
    function el() {
      !s.value || s.value.locked || (R.value = !0, T.value = !1, O.value = !1);
    }
    function ll() {
      const i = m.value?.getView();
      i?.camera && (V.value.props.camera = i.camera, V.value.props.target = i.target, c(), G("当前视角已设为大屏初始视角"));
    }
    function Ee() {
      H.value || (H.value = !0, w("apply", {
        sceneObjects: fe(j.value),
        camera: V.value.props.camera,
        target: V.value.props.target,
        sceneEnvironment: V.value.props.sceneEnvironment,
        ...V.value.type === "model" ? {
          assetId: V.value.props.assetId || "",
          url: V.value.props.url || "",
          poi: V.value.props.poi || []
        } : {}
      }));
    }
    function tl() {
      O.value = !O.value, T.value = !1, R.value = !1, a.value = !1, h.value = O.value, G(O.value ? "点击标签或模型，体验配置的信息面板" : "已返回场景编辑");
    }
    function al(i) {
      W.value = { ...W.value, [i.id]: i };
    }
    function nl({ id: i, meta: l }) {
      b.value = { ...b.value, [i]: l };
      const t = j.value.find((C) => C.id === i);
      t && t.kind === "model" && l?.hasContract && !t.cutaway?.autoDetected && (t.cutaway.autoDetected = !0, t.cutaway.enabled || (t.cutaway.enabled = !0, c(), G("已识别工业剖面 GLB，自动启用透视与爆炸拆解")));
    }
    function sl(i) {
      i?.key && (u.value = i.key, G(`已定位子部件：${i.label}`));
    }
    function ol(i) {
      if (i.key === "Tab") {
        const C = [
          ...D.value.querySelectorAll(
            'button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]'
          )
        ].filter((I) => I.getClientRects().length);
        i.shiftKey && document.activeElement === C[0] ? (i.preventDefault(), C.at(-1)?.focus()) : !i.shiftKey && document.activeElement === C.at(-1) && (i.preventDefault(), C[0]?.focus());
        return;
      }
      if (i.key === "Escape") {
        i.preventDefault(), T.value || R.value ? (T.value = !1, R.value = !1) : O.value ? O.value = !1 : S.value = "";
        return;
      }
      if (/INPUT|SELECT|TEXTAREA/.test(i.target.tagName) || i.target.isContentEditable) return;
      const l = i.metaKey || i.ctrlKey, t = i.key.toLowerCase();
      l && t === "z" ? (i.preventDefault(), be(i.shiftKey ? 1 : -1)) : l && t === "d" ? (i.preventDefault(), Oe()) : l && t === "s" ? (i.preventDefault(), Ee()) : ["Delete", "Backspace"].includes(i.key) ? (i.preventDefault(), Se()) : t === "w" ? P.value = "translate" : t === "e" ? P.value = "rotate" : t === "r" ? P.value = "scale" : t === "f" && m.value?.focusObject(S.value);
    }
    return dl(() => clearTimeout(pe)), c(), rl(() => {
      y && G("已将自定义模型转为可编辑对象，可直接点击编辑或配置剖面拆解"), Ae(() => D.value?.querySelector("button")?.focus());
    }), (i, l) => (o(), r("div", Ht, [
      e("section", {
        ref_key: "root",
        ref: D,
        class: "aw-dialog ase-editor",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "3D 场景编辑器",
        onKeydown: vl(ol, ["stop"])
      }, [
        e("header", Kt, [
          e("div", Yt, [
            e("button", {
              "aria-label": "取消场景编辑",
              title: "返回大屏，放弃本次场景修改",
              disabled: H.value,
              onClick: l[0] || (l[0] = (t) => w("cancel"))
            }, [
              d(v(Bl), { size: 18 })
            ], 8, Jt),
            e("span", Wt, [
              d(v(re), {
                size: 21,
                "stroke-width": 1.5
              })
            ]),
            e("div", null, [
              l[57] || (l[57] = e("strong", null, [
                f("Scene Studio "),
                e("i", null, "BETA")
              ], -1)),
              e("small", null, [
                f(L($e.value), 1),
                d(v(Le), { size: 10 }),
                f(L(p.node.name), 1)
              ])
            ])
          ]),
          l[58] || (l[58] = e("div", { class: "ase-top-context" }, [
            e("span"),
            f("在当前场景中，自由搭建")
          ], -1)),
          e("div", Qt, [
            e("button", {
              class: "ase-secondary",
              disabled: H.value,
              onClick: l[1] || (l[1] = (t) => w("cancel"))
            }, "取消", 8, ht),
            e("button", {
              class: "ase-apply",
              disabled: H.value,
              onClick: Ee
            }, [
              (o(), E(K(H.value ? v(Pe) : v(ye)), {
                class: U({ spin: H.value }),
                size: 14
              }, null, 8, ["class"])),
              f(L(H.value ? "正在保存…" : "应用并返回"), 1)
            ], 8, _t)
          ])
        ]),
        e("aside", ea, [
          e("div", la, [
            e("button", {
              class: U({ active: A.value === "assets" }),
              onClick: l[2] || (l[2] = (t) => A.value = "assets")
            }, [
              d(v(Hl), { size: 14 }),
              l[59] || (l[59] = f("模型素材", -1))
            ], 2),
            e("button", {
              class: U({ active: A.value === "environment" }),
              onClick: l[3] || (l[3] = (t) => A.value = "environment")
            }, [
              d(v(ge), { size: 14 }),
              l[60] || (l[60] = f("环境", -1))
            ], 2),
            e("button", {
              class: U({ active: A.value === "objects" }),
              onClick: l[4] || (l[4] = (t) => A.value = "objects")
            }, [
              d(v(me), { size: 14 }),
              l[61] || (l[61] = f("场景对象 ", -1)),
              e("i", null, L(j.value.length), 1)
            ], 2)
          ]),
          A.value === "assets" ? (o(), r("div", ta, [
            l[66] || (l[66] = e("div", { class: "ase-library-intro" }, [
              e("span", null, "BUILD YOUR WORLD"),
              e("h2", null, "让场景，更有内容。"),
              e("p", null, "选择模型，直接加入当前空间。")
            ], -1)),
            e("label", aa, [
              d(v(Ze), { size: 14 }),
              ae(e("input", {
                "onUpdate:modelValue": l[5] || (l[5] = (t) => ee.value = t),
                "aria-label": "搜索场景模型",
                placeholder: "搜索建筑、设备、能源…"
              }, null, 512), [
                [ne, ee.value]
              ])
            ]),
            e("div", na, [
              (o(), r(M, null, B(["全部", "建筑", "设备", "能源", "环境", "人物", "交通"], (t) => e("button", {
                key: t,
                class: U({ active: q.value === t }),
                onClick: (C) => q.value = t
              }, L(t), 11, sa)), 64))
            ]),
            e("div", oa, [
              (o(!0), r(M, null, B(xe.value, (t) => (o(), r("button", {
                key: t.id,
                "aria-label": "添加" + t.name + "到当前场景",
                onClick: (C) => He(t)
              }, [
                e("div", null, [
                  d(lt, {
                    kind: t.preview || t.id,
                    color: t.color
                  }, null, 8, ["kind", "color"]),
                  e("i", null, [
                    d(v(de), { size: 12 })
                  ])
                ]),
                e("strong", null, L(t.name), 1),
                e("small", null, L(t.subtitle), 1)
              ], 8, ia))), 128)),
              xe.value.length ? x("", !0) : (o(), r("p", ua, "未找到匹配模型"))
            ]),
            e("div", da, [
              l[64] || (l[64] = e("h3", null, [
                f("你的模型 "),
                e("span", null, "GLB / glTF")
              ], -1)),
              e("button", {
                class: "ase-upload",
                disabled: _.value,
                onClick: l[6] || (l[6] = (t) => Y.value.click())
              }, [
                (o(), E(K(_.value ? v(Pe) : v(Vl)), {
                  class: U({ spin: _.value }),
                  size: 18
                }, null, 8, ["class"])),
                e("strong", null, L(_.value ? "正在导入模型…" : "导入 GLB 模型"), 1),
                l[62] || (l[62] = e("small", null, "保留已有场景 · 单个最大 50 MB", -1))
              ], 8, ra),
              (o(!0), r(M, null, B(Ge.value, (t) => (o(), r("button", {
                key: t.id,
                class: "ase-custom-model",
                onClick: (C) => Ye(t)
              }, [
                d(v(re), { size: 16 }),
                e("span", {
                  title: t.name
                }, [
                  f(L(t.name), 1),
                  l[63] || (l[63] = e("small", null, "本机模型素材", -1))
                ], 8, ma),
                d(v(de), { size: 13 })
              ], 8, va))), 128)),
              l[65] || (l[65] = e("p", { class: "ase-library-note" }, " 推荐自包含 GLB。glTF 的外部贴图和缓冲区需通过可访问的 URL 提供。 ", -1))
            ])
          ])) : A.value === "objects" ? (o(), r("div", pa, [
            e("div", ba, [
              d(v(re), { size: 15 }),
              e("div", null, [
                e("strong", null, L($e.value), 1),
                l[67] || (l[67] = e("small", null, "原有场景", -1))
              ]),
              l[68] || (l[68] = e("span", null, "BASE", -1))
            ]),
            e("div", ya, [
              l[69] || (l[69] = e("span", null, "新增对象", -1)),
              e("button", {
                "aria-label": "打开模型素材库",
                onClick: l[7] || (l[7] = (t) => A.value = "assets")
              }, [
                d(v(de), { size: 14 })
              ])
            ]),
            j.value.length ? x("", !0) : (o(), r("div", ka, [
              d(v(me), {
                size: 27,
                "stroke-width": 1.2
              }),
              l[71] || (l[71] = e("strong", null, "开始搭建你的场景", -1)),
              l[72] || (l[72] = e("p", null, "从模型素材库中加入建筑或设备，或在画面中放置一个交互标签。", -1)),
              e("button", {
                onClick: l[8] || (l[8] = (t) => A.value = "assets")
              }, [
                l[70] || (l[70] = f("浏览模型素材 ", -1)),
                d(v(Le), { size: 12 })
              ])
            ])),
            (o(!0), r(M, null, B(j.value, (t) => (o(), r("div", {
              key: t.id,
              class: U(["ase-object-row", { active: t.id === S.value, hidden: !t.visible }])
            }, [
              e("button", {
                class: "ase-object-select",
                "aria-label": "选择场景对象 " + t.name,
                onClick: (C) => Ue(t.id),
                onDblclick: (C) => m.value?.focusObject(t.id)
              }, [
                (o(), E(K(t.kind === "label" ? v(ve) : v(re)), { size: 14 })),
                e("span", null, [
                  f(L(t.name), 1),
                  e("small", null, L(W.value[t.id]?.status === "loading" ? "正在加载…" : W.value[t.id]?.status === "error" ? "加载失败" : t.kind === "model" ? "GLB / glTF" : t.kind === "label" ? "交互标签" : "预设模型"), 1)
                ])
              ], 40, fa),
              e("button", {
                "aria-label": (t.visible ? "隐藏" : "显示") + "场景对象 " + t.name,
                onClick: (C) => We(t)
              }, [
                (o(), E(K(t.visible ? v(ke) : v(Cl)), { size: 12 }))
              ], 8, ca),
              e("button", {
                "aria-label": (t.locked ? "解锁" : "锁定") + "场景对象 " + t.name,
                onClick: (C) => je(t)
              }, [
                (o(), E(K(t.locked ? v(Te) : v(Ml)), { size: 12 }))
              ], 8, ga)
            ], 2))), 128))
          ])) : (o(), r("div", La, [
            d(mt, {
              "model-value": V.value.props.sceneEnvironment,
              onChange: c,
              onGround: Ke
            }, null, 8, ["model-value"])
          ])),
          l[73] || (l[73] = e("footer", { class: "ase-library-footer" }, [
            e("span", { class: "ase-library-led" }),
            f("修改应用到当前 3D 组件 ")
          ], -1))
        ]),
        e("main", {
          class: U(["ase-stage", { "has-environment": V.value.props.sceneEnvironment.sky !== "none" }]),
          style: ce({
            "--aw-accent": p.theme.accent,
            "--aw-bg": "#102131",
            "--aw-panel": "#182c3c",
            "--aw-text": "#d8e6f1",
            "--aw-muted": "#8199ac"
          })
        }, [
          l[82] || (l[82] = e("div", { class: "ase-stage-shade" }, null, -1)),
          d(fl, {
            ref_key: "spatial",
            ref: m,
            node: V.value,
            theme: p.theme,
            assets: p.assets,
            playing: h.value,
            interactive: !0,
            editing: !O.value,
            "selected-object-id": S.value,
            "transform-mode": P.value,
            "uniform-scale": se.value,
            "transform-space": ie.value,
            snap: J.value,
            "editor-grid": le.value,
            "placing-label": T.value,
            "placing-object": R.value,
            "cutaway-inspect": a.value && N.value === "cutaway" && !O.value,
            onObjectSelect: Ue,
            onObjectChange: he,
            onObjectCommit: c,
            onPlace: _e,
            onObjectStatus: al,
            onObjectInspect: nl,
            onCutawayPartPick: sl
          }, null, 8, ["node", "theme", "assets", "playing", "editing", "selected-object-id", "transform-mode", "uniform-scale", "transform-space", "snap", "editor-grid", "placing-label", "placing-object", "cutaway-inspect"]),
          e("div", Va, [
            e("span", null, "SCENE / " + L(p.node.props.variant?.toUpperCase() || "CUSTOM"), 1),
            e("strong", null, L(O.value ? "交互预览" : "空间编辑模式"), 1)
          ]),
          e("div", Ca, [
            e("div", null, [
              e("button", {
                disabled: !Fe.value,
                "aria-label": "撤销场景修改",
                title: "撤销 ⌘Z",
                onClick: l[9] || (l[9] = (t) => be(-1))
              }, [
                d(v(xl), { size: 15 })
              ], 8, Ma),
              e("button", {
                disabled: !qe.value,
                "aria-label": "重做场景修改",
                title: "重做 ⌘⇧Z",
                onClick: l[10] || (l[10] = (t) => be(1))
              }, [
                d(v($l), { size: 15 })
              ], 8, xa)
            ]),
            l[75] || (l[75] = e("i", null, null, -1)),
            e("div", null, [
              (o(!0), r(M, null, B([
                ["translate", "移动", v(Xl), "W"],
                ["rotate", "旋转", v(Kl), "E"],
                ["scale", "缩放", v(Yl), "R"]
              ], ([t, C, I, il]) => (o(), r("button", {
                key: t,
                class: U({ active: P.value === t && !O.value, "ase-scale-tool": t === "scale" }),
                "aria-pressed": P.value === t && !O.value,
                "aria-label": C + "场景对象",
                title: C + " " + il,
                disabled: O.value,
                onClick: (cn) => P.value = t
              }, [
                (o(), E(K(I), { size: 17 })),
                t === "scale" ? (o(), r("span", wa, "缩放")) : x("", !0)
              ], 10, $a))), 128))
            ]),
            l[76] || (l[76] = e("i", null, null, -1)),
            e("select", {
              value: P.value === "scale" ? "local" : ie.value,
              "aria-label": "坐标空间",
              disabled: O.value || P.value === "scale",
              title: P.value === "scale" ? "缩放沿模型自身轴向进行" : "选择变换坐标空间",
              onChange: l[11] || (l[11] = (t) => ie.value = t.target.value)
            }, [...l[74] || (l[74] = [
              e("option", { value: "world" }, "世界", -1),
              e("option", { value: "local" }, "局部", -1)
            ])], 40, Ua),
            e("button", {
              class: U({ active: J.value }),
              "aria-pressed": J.value,
              "aria-label": "坐标吸附",
              title: "移动 1m / 旋转 15° / 缩放 0.1 吸附",
              disabled: O.value,
              onClick: l[12] || (l[12] = (t) => J.value = !J.value)
            }, [
              d(v(wl), { size: 15 })
            ], 10, za),
            e("button", {
              class: U({ active: le.value }),
              "aria-pressed": le.value,
              "aria-label": "场景参考网格",
              disabled: O.value,
              onClick: l[13] || (l[13] = (t) => le.value = !le.value)
            }, [
              d(v(ge), { size: 15 })
            ], 10, Sa),
            l[77] || (l[77] = e("i", null, null, -1)),
            e("button", {
              class: U({ active: T.value }),
              "aria-label": "在场景中放置交互标签",
              disabled: O.value,
              onClick: l[14] || (l[14] = (t) => {
                T.value = !T.value, R.value = !1;
              })
            }, [
              d(v(ve), { size: 16 })
            ], 10, Oa)
          ]),
          e("div", ja, [
            e("button", {
              class: U({ active: O.value }),
              onClick: tl
            }, [
              d(v(ke), { size: 14 }),
              f(L(O.value ? "返回编辑" : "交互预览"), 1)
            ], 2),
            e("button", {
              "aria-label": "重置场景视角",
              title: "重置场景视角",
              onClick: l[15] || (l[15] = (t) => m.value.reset())
            }, [
              d(v(Me), { size: 14 })
            ]),
            e("button", {
              "aria-label": h.value ? "暂停场景动画" : "播放场景动画",
              onClick: l[16] || (l[16] = (t) => h.value = !h.value)
            }, [
              (o(), E(K(h.value ? v(Ul) : v(zl)), { size: 14 }))
            ], 8, Ea)
          ]),
          T.value || R.value ? (o(), r("div", Aa, [
            d(v(ve), { size: 15 }),
            f(L(R.value ? "点击场景表面，放置选中模型" : "点击场景表面，放置交互标签"), 1),
            e("button", {
              onClick: l[17] || (l[17] = (t) => {
                T.value = !1, R.value = !1;
              })
            }, [...l[78] || (l[78] = [
              f(" 取消 ", -1),
              e("kbd", null, "Esc", -1)
            ])])
          ])) : te.value ? (o(), r("div", Pa, [
            d(v(ye), { size: 12 }),
            f(L(te.value), 1),
            e("button", {
              "aria-label": "关闭场景提示",
              onClick: l[18] || (l[18] = (t) => te.value = "")
            }, [
              d(v(De), { size: 11 })
            ])
          ])) : x("", !0),
          e("div", Ta, [
            e("span", null, [
              l[79] || (l[79] = e("i", null, null, -1)),
              f(L(j.value.length) + " 个新增对象 ", 1),
              l[80] || (l[80] = e("b", null, "·", -1)),
              f(L(O.value ? "点击模型或标签查看信息面板" : P.value === "scale" ? s.value ? "拖动轴端方块缩放 · 中心方块等比缩放" : "先选择一个场景对象，再拖动方块缩放" : "拖动坐标轴编辑 · 双击模型聚焦 · 拖动画面旋转 · 滚轮调整视距"), 1)
            ]),
            e("button", { onClick: ll }, [
              d(v(Zl), { size: 13 }),
              l[81] || (l[81] = f("设为初始视角", -1))
            ])
          ])
        ], 6),
        e("aside", Ra, [
          l[104] || (l[104] = e("div", { class: "ase-inspector-heading" }, [
            e("strong", null, "对象设置"),
            e("span", null, "实时预览")
          ], -1)),
          s.value ? (o(), r(M, { key: 0 }, [
            e("div", Ia, [
              e("span", null, L(s.value.kind === "label" ? "ANNOTATION" : s.value.kind === "model" ? "GLB MODEL" : "SCENE OBJECT"), 1),
              ae(e("input", {
                "onUpdate:modelValue": l[19] || (l[19] = (t) => s.value.name = t),
                "aria-label": "场景对象名称",
                disabled: s.value.locked,
                maxlength: "60",
                onChange: c
              }, null, 40, Na), [
                [ne, s.value.name]
              ]),
              e("div", null, [
                e("button", {
                  "aria-label": "聚焦选中场景对象",
                  title: "聚焦 F",
                  onClick: l[20] || (l[20] = (t) => m.value.focusObject(S.value))
                }, [
                  d(v(Dl), { size: 14 })
                ]),
                e("button", {
                  "aria-label": "将选中模型放置到场景表面",
                  title: "点选场景表面放置",
                  disabled: s.value.locked,
                  onClick: el
                }, [
                  d(v(Re), { size: 14 })
                ], 8, Ba),
                e("button", {
                  "aria-label": "选中对象贴地",
                  title: "贴地",
                  disabled: s.value.locked,
                  onClick: l[21] || (l[21] = (t) => m.value.groundObject(S.value))
                }, [
                  d(v(Sl), { size: 14 })
                ], 8, Da),
                e("button", {
                  "aria-label": "复制选中场景对象",
                  disabled: s.value.locked,
                  onClick: Oe
                }, [
                  d(v(Ol), { size: 14 })
                ], 8, Za),
                e("button", {
                  "aria-label": "删除选中场景对象",
                  disabled: s.value.locked,
                  onClick: Se
                }, [
                  d(v(jl), { size: 14 })
                ], 8, Ga)
              ])
            ]),
            W.value[S.value]?.status === "error" ? (o(), r("div", Fa, [
              d(v(Ql), { size: 15 }),
              e("p", null, L(W.value[S.value].message), 1),
              e("button", {
                onClick: l[22] || (l[22] = (t) => m.value.retryObject(S.value))
              }, "重试")
            ])) : x("", !0),
            s.value.locked ? (o(), r("div", qa, [
              d(v(Te), { size: 12 }),
              l[83] || (l[83] = f("对象已锁定", -1)),
              e("button", {
                onClick: l[23] || (l[23] = (t) => je(s.value))
              }, "解锁")
            ])) : x("", !0),
            e("div", Xa, [
              e("button", {
                class: U({ active: N.value === "properties" }),
                onClick: l[24] || (l[24] = (t) => N.value = "properties")
              }, " 属性与材质", 2),
              s.value.kind === "model" ? (o(), r("button", {
                key: 0,
                class: U({ active: N.value === "cutaway" }),
                "data-testid": "tab-cutaway",
                onClick: l[25] || (l[25] = (t) => N.value = "cutaway")
              }, [
                l[84] || (l[84] = f(" 剖面拆解", -1)),
                s.value.cutaway?.enabled ? (o(), r("i", Ha)) : x("", !0)
              ], 2)) : x("", !0),
              e("button", {
                class: U({ active: N.value === "label" }),
                onClick: l[26] || (l[26] = (t) => N.value = "label")
              }, [
                l[85] || (l[85] = f(" 标签与面板", -1)),
                s.value.label.enabled ? (o(), r("i", Ka)) : x("", !0)
              ], 2)
            ]),
            (o(), r("div", {
              class: "ase-inspector-scroll",
              key: S.value
            }, [
              e("fieldset", {
                disabled: s.value.locked
              }, [
                N.value === "properties" ? (o(), r(M, { key: 0 }, [
                  e("section", Ja, [
                    l[86] || (l[86] = e("h3", null, [
                      f("空间变换 "),
                      e("span", null, "TRANSFORM")
                    ], -1)),
                    l[87] || (l[87] = e("p", { class: "ase-axis-caption" }, [
                      f("位置 "),
                      e("small", null, "m")
                    ], -1)),
                    e("div", Wa, [
                      (o(), r(M, null, B(["X", "Y", "Z"], (t, C) => d(g, {
                        key: t,
                        modelValue: s.value.position[C],
                        "onUpdate:modelValue": (I) => s.value.position[C] = I,
                        label: "位置 " + t,
                        min: -200,
                        max: 200,
                        step: 0.1,
                        onCommit: c
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])), 64))
                    ]),
                    l[88] || (l[88] = e("p", { class: "ase-axis-caption" }, [
                      f("旋转 "),
                      e("small", null, "°")
                    ], -1)),
                    e("div", Qa, [
                      (o(), r(M, null, B(["X", "Y", "Z"], (t, C) => d(g, {
                        key: t,
                        modelValue: s.value.rotation[C],
                        "onUpdate:modelValue": (I) => s.value.rotation[C] = I,
                        label: "旋转 " + t,
                        min: -360,
                        max: 360,
                        onCommit: c
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])), 64))
                    ]),
                    (o(), E(ft, {
                      key: S.value,
                      modelValue: s.value.scale,
                      "onUpdate:modelValue": l[27] || (l[27] = (t) => s.value.scale = t),
                      linked: se.value,
                      "onUpdate:linked": l[28] || (l[28] = (t) => se.value = t),
                      onCommit: c
                    }, null, 8, ["modelValue", "linked"]))
                  ]),
                  s.value.kind !== "label" ? (o(), r("section", ha, [
                    e("h3", null, [
                      l[89] || (l[89] = f(" 材质预设 ", -1)),
                      e("span", null, L(v(Be).length) + " MATERIALS", 1)
                    ]),
                    e("div", _a, [
                      (o(!0), r(M, null, B(v(Be), (t) => (o(), r("button", {
                        key: t.id,
                        disabled: s.value.locked,
                        class: U({ active: s.value.material.preset === t.id }),
                        "aria-label": "应用材质 " + t.name,
                        onClick: (C) => Qe(t)
                      }, [
                        e("i", {
                          class: U("mat-" + t.id),
                          style: ce({
                            "--mat-color": t.color,
                            backgroundImage: ze(t.texture) ? `url(${v(Ve)(ze(t.texture))})` : void 0,
                            backgroundSize: "cover"
                          })
                        }, null, 6),
                        e("span", null, L(t.name), 1),
                        s.value.material.preset === t.id ? (o(), E(v(ye), {
                          key: 0,
                          size: 10
                        })) : x("", !0)
                      ], 10, en))), 128))
                    ]),
                    s.value.material.preset !== "original" ? (o(), r(M, { key: 0 }, [
                      d(g, {
                        modelValue: s.value.material.texture,
                        "onUpdate:modelValue": l[29] || (l[29] = (t) => s.value.material.texture = t),
                        label: "表面纹理",
                        type: "select",
                        options: v(Ce),
                        onCommit: c
                      }, null, 8, ["modelValue", "options"]),
                      s.value.material.texture !== "none" ? (o(), r(M, { key: 0 }, [
                        e("div", ln, [
                          d(g, {
                            modelValue: s.value.material.textureRepeat[0],
                            "onUpdate:modelValue": l[30] || (l[30] = (t) => s.value.material.textureRepeat[0] = t),
                            label: "横向重复",
                            min: 0.1,
                            max: 64,
                            step: 0.1,
                            onCommit: c
                          }, null, 8, ["modelValue"]),
                          d(g, {
                            modelValue: s.value.material.textureRepeat[1],
                            "onUpdate:modelValue": l[31] || (l[31] = (t) => s.value.material.textureRepeat[1] = t),
                            label: "纵向重复",
                            min: 0.1,
                            max: 64,
                            step: 0.1,
                            onCommit: c
                          }, null, 8, ["modelValue"])
                        ]),
                        d(g, {
                          modelValue: s.value.material.textureRotation,
                          "onUpdate:modelValue": l[32] || (l[32] = (t) => s.value.material.textureRotation = t),
                          label: "纹理方向",
                          type: "range",
                          min: -180,
                          max: 180,
                          unit: "°",
                          onCommit: c
                        }, null, 8, ["modelValue"])
                      ], 64)) : x("", !0),
                      d(g, {
                        modelValue: s.value.material.color,
                        "onUpdate:modelValue": l[33] || (l[33] = (t) => s.value.material.color = t),
                        label: "材质颜色",
                        type: "color",
                        onCommit: c
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: s.value.material.metalness,
                        "onUpdate:modelValue": l[34] || (l[34] = (t) => s.value.material.metalness = t),
                        label: "金属度",
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        onCommit: c
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: s.value.material.roughness,
                        "onUpdate:modelValue": l[35] || (l[35] = (t) => s.value.material.roughness = t),
                        label: "粗糙度",
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        onCommit: c
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: s.value.material.opacity,
                        "onUpdate:modelValue": l[36] || (l[36] = (t) => s.value.material.opacity = t),
                        label: "材质不透明度",
                        type: "range",
                        min: 0.05,
                        max: 1,
                        step: 0.05,
                        onCommit: c
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: s.value.material.emissive,
                        "onUpdate:modelValue": l[37] || (l[37] = (t) => s.value.material.emissive = t),
                        label: "自发光强度",
                        type: "range",
                        min: 0,
                        max: 3,
                        step: 0.05,
                        onCommit: c
                      }, null, 8, ["modelValue"])
                    ], 64)) : x("", !0)
                  ])) : x("", !0),
                  e("section", tn, [
                    l[90] || (l[90] = e("h3", null, [
                      f("对象动效 "),
                      e("span", null, "MOTION")
                    ], -1)),
                    d(g, {
                      modelValue: s.value.animation.type,
                      "onUpdate:modelValue": l[38] || (l[38] = (t) => s.value.animation.type = t),
                      label: "动效预设",
                      type: "select",
                      options: [
                        { id: "none", name: "静止" },
                        { id: "rotate", name: "缓慢旋转" },
                        { id: "float", name: "悬浮起伏" },
                        { id: "pulse", name: "呼吸脉动" }
                      ],
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    s.value.animation.type !== "none" ? (o(), E(g, {
                      key: 0,
                      modelValue: s.value.animation.speed,
                      "onUpdate:modelValue": l[39] || (l[39] = (t) => s.value.animation.speed = t),
                      label: "动效速度",
                      type: "range",
                      min: 0.1,
                      max: 4,
                      step: 0.1,
                      onCommit: c
                    }, null, 8, ["modelValue"])) : x("", !0),
                    s.value.kind === "model" ? (o(), E(g, {
                      key: 1,
                      modelValue: s.value.animation.clips,
                      "onUpdate:modelValue": l[40] || (l[40] = (t) => s.value.animation.clips = t),
                      label: "播放 GLB 内置动画",
                      type: "toggle",
                      onCommit: c
                    }, null, 8, ["modelValue"])) : x("", !0),
                    l[91] || (l[91] = e("p", { class: "ase-field-note" }, "点击画面右上方播放按钮，预览材质与对象动效。", -1))
                  ]),
                  s.value.kind === "model" ? (o(), r("section", an, [
                    l[92] || (l[92] = e("h3", null, [
                      f("模型来源 "),
                      e("span", null, "GLB / glTF")
                    ], -1)),
                    s.value.assetId ? (o(), r("p", nn, " 来自本机素材库，随项目包一同导出。 ")) : (o(), E(g, {
                      key: 1,
                      modelValue: s.value.url,
                      "onUpdate:modelValue": l[41] || (l[41] = (t) => s.value.url = t),
                      label: "GLB / glTF 地址",
                      type: "text",
                      onCommit: c
                    }, null, 8, ["modelValue"])),
                    d(g, {
                      modelValue: s.value.fitSize,
                      "onUpdate:modelValue": l[42] || (l[42] = (t) => s.value.fitSize = t),
                      label: "模型适配尺寸",
                      min: 0.1,
                      max: 80,
                      step: 0.1,
                      unit: "m",
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: s.value.draco,
                      "onUpdate:modelValue": l[43] || (l[43] = (t) => s.value.draco = t),
                      label: "启用 Draco 解码",
                      type: "toggle",
                      onCommit: c
                    }, null, 8, ["modelValue"])
                  ])) : x("", !0)
                ], 64)) : N.value === "cutaway" && s.value.kind === "model" ? (o(), E(Xt, {
                  key: 1,
                  object: s.value,
                  meta: b.value[S.value] || null,
                  "inspect-pick": a.value,
                  "picked-part-key": u.value,
                  "onUpdate:inspectPick": l[44] || (l[44] = (t) => a.value = t),
                  onSelectPart: l[45] || (l[45] = (t) => u.value = t),
                  onCommit: c
                }, null, 8, ["object", "meta", "inspect-pick", "picked-part-key"])) : (o(), r(M, { key: 2 }, [
                  e("section", sn, [
                    l[93] || (l[93] = e("h3", null, [
                      f("交互标签 "),
                      e("span", null, "POI")
                    ], -1)),
                    d(g, {
                      modelValue: s.value.label.enabled,
                      "onUpdate:modelValue": l[46] || (l[46] = (t) => s.value.label.enabled = t),
                      label: "显示交互标签",
                      type: "toggle",
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: s.value.label.title,
                      "onUpdate:modelValue": l[47] || (l[47] = (t) => s.value.label.title = t),
                      label: "标签标题",
                      type: "text",
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: s.value.label.color,
                      "onUpdate:modelValue": l[48] || (l[48] = (t) => s.value.label.color = t),
                      label: "标签强调色",
                      type: "color",
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: s.value.label.status,
                      "onUpdate:modelValue": l[49] || (l[49] = (t) => s.value.label.status = t),
                      label: "运行状态",
                      type: "select",
                      options: [
                        { id: "normal", name: "运行正常" },
                        { id: "warning", name: "需要关注" },
                        { id: "offline", name: "离线" }
                      ],
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    l[94] || (l[94] = e("p", { class: "ase-axis-caption" }, [
                      f("标签偏移 "),
                      e("small", null, "m")
                    ], -1)),
                    e("div", on, [
                      (o(), r(M, null, B(["X", "Y", "Z"], (t, C) => d(g, {
                        key: t,
                        modelValue: s.value.label.offset[C],
                        "onUpdate:modelValue": (I) => s.value.label.offset[C] = I,
                        label: "标签偏移 " + t,
                        min: -100,
                        max: 100,
                        step: 0.1,
                        onCommit: c
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])), 64))
                    ])
                  ]),
                  e("section", un, [
                    l[99] || (l[99] = e("h3", null, [
                      f("弹出信息面板 "),
                      e("span", null, "DETAIL PANEL")
                    ], -1)),
                    d(g, {
                      modelValue: s.value.label.style,
                      "onUpdate:modelValue": l[50] || (l[50] = (t) => s.value.label.style = t),
                      label: "面板风格",
                      type: "select",
                      options: [
                        { id: "glass", name: "光学玻璃" },
                        { id: "solid", name: "深色实体" }
                      ],
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    e("label", dn, [
                      l[95] || (l[95] = f("介绍说明", -1)),
                      ae(e("textarea", {
                        "onUpdate:modelValue": l[51] || (l[51] = (t) => s.value.label.description = t),
                        "aria-label": "弹出面板介绍说明",
                        rows: "3",
                        maxlength: "500",
                        onChange: c
                      }, null, 544), [
                        [ne, s.value.label.description]
                      ])
                    ]),
                    e("div", rn, [
                      l[96] || (l[96] = e("span", null, "信息字段", -1)),
                      e("span", null, L(s.value.label.rows.length) + " / 8", 1)
                    ]),
                    (o(!0), r(M, null, B(s.value.label.rows, (t, C) => (o(), r("div", {
                      key: C,
                      class: "ase-data-row"
                    }, [
                      e("div", null, [
                        ae(e("input", {
                          "onUpdate:modelValue": (I) => t.label = I,
                          "aria-label": "信息字段" + (C + 1) + "名称",
                          placeholder: "指标名称",
                          maxlength: "30",
                          onChange: c
                        }, null, 40, vn), [
                          [ne, t.label]
                        ]),
                        e("button", {
                          "aria-label": "删除信息字段" + (C + 1),
                          onClick: (I) => {
                            s.value.label.rows.splice(C, 1), c();
                          }
                        }, [
                          d(v(De), { size: 11 })
                        ], 8, mn)
                      ]),
                      e("div", null, [
                        ae(e("input", {
                          "onUpdate:modelValue": (I) => t.value = I,
                          "aria-label": "信息字段" + (C + 1) + "数值",
                          placeholder: "数值或文字",
                          maxlength: "100",
                          onChange: c
                        }, null, 40, pn), [
                          [ne, t.value]
                        ]),
                        ae(e("input", {
                          "onUpdate:modelValue": (I) => t.unit = I,
                          "aria-label": "信息字段" + (C + 1) + "单位",
                          placeholder: "单位",
                          maxlength: "16",
                          onChange: c
                        }, null, 40, bn), [
                          [ne, t.unit]
                        ])
                      ])
                    ]))), 128)),
                    e("button", {
                      class: "ase-add-field",
                      disabled: s.value.label.rows.length >= 8,
                      onClick: l[52] || (l[52] = (t) => {
                        s.value.label.rows.push({ label: "新指标", value: "—", unit: "" }), c();
                      })
                    }, [
                      d(v(de), { size: 12 }),
                      l[97] || (l[97] = f("添加信息字段", -1))
                    ], 8, yn),
                    d(g, {
                      modelValue: s.value.label.link,
                      "onUpdate:modelValue": l[53] || (l[53] = (t) => s.value.label.link = t),
                      label: "详情链接（可选）",
                      type: "text",
                      onCommit: c
                    }, null, 8, ["modelValue"]),
                    s.value.label.link ? (o(), E(g, {
                      key: 0,
                      modelValue: s.value.label.linkText,
                      "onUpdate:modelValue": l[54] || (l[54] = (t) => s.value.label.linkText = t),
                      label: "链接按钮文字",
                      type: "text",
                      onCommit: c
                    }, null, 8, ["modelValue"])) : x("", !0),
                    l[100] || (l[100] = e("p", { class: "ase-field-note" }, " 支持 HTTP / HTTPS 链接。点击「交互预览」后，再点击标签查看效果。 ", -1)),
                    e("button", {
                      class: "ase-test-label",
                      onClick: l[55] || (l[55] = (t) => {
                        O.value = !0, T.value = !1, Ae(() => G("点击场景中的标签，预览信息面板"));
                      })
                    }, [
                      d(v(ke), { size: 13 }),
                      l[98] || (l[98] = f("预览标签交互 ", -1))
                    ])
                  ])
                ], 64))
              ], 8, Ya)
            ]))
          ], 64)) : (o(), r("div", kn, [
            d(v(Re), {
              size: 33,
              "stroke-width": 1.2
            }),
            l[102] || (l[102] = ml("<h3>选中一个对象</h3><p>在画面或对象列表中选择模型，调整位置、材质与交互信息。</p><div><span>移动 / 旋转 / 缩放</span><kbd>W</kbd><kbd>E</kbd><kbd>R</kbd></div><div><span>聚焦选中对象</span><kbd>F</kbd></div><div><span>复制 / 撤销</span><kbd>⌘D</kbd><kbd>⌘Z</kbd></div>", 5)),
            e("button", {
              onClick: l[56] || (l[56] = (t) => {
                T.value = !0, R.value = !1, O.value = !1;
              })
            }, [
              d(v(ve), { size: 14 }),
              l[101] || (l[101] = f("放置交互标签 ", -1))
            ])
          ])),
          e("footer", fn, [
            l[103] || (l[103] = e("span", null, null, -1)),
            f(L(O.value ? "预览中的数据来自当前配置" : "应用后随项目自动保存，可继续编辑"), 1)
          ])
        ]),
        e("input", {
          ref_key: "uploadInput",
          ref: Y,
          type: "file",
          multiple: "",
          accept: ".glb,.gltf",
          hidden: "",
          onChange: Je
        }, null, 544)
      ], 544)
    ]));
  }
};
export {
  Sn as default
};
