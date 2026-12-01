import { openBlock as o, createElementBlock as d, normalizeStyle as pe, createElementVNode as e, Fragment as y, createCommentVNode as z, createTextVNode as b, renderList as S, unref as u, normalizeClass as x, createBlock as w, resolveDynamicComponent as Z, toDisplayString as L, createVNode as i, ref as M, computed as G, onBeforeUnmount as el, onMounted as ll, nextTick as ze, withModifiers as al, withDirectives as Y, vModelText as W, createStaticVNode as tl } from "vue";
import { M as nl, a as sl, s as ol, b as il, _ as ul } from "./SpatialScene-fZmAK6cK.js";
import { O as dl, i as ne, Q as f, b as le, R as Re, V as ae, g as $e, L as Ue, a as re, G as we, S as rl, U as vl, E as ve, j as ml, W as je, X as pl, k as bl, l as kl, n as yl, c as fl, P as Ll, M as Oe, Y as gl, q as Vl, T as Ml } from "./editor-C2WMBJuA.js";
import { a6 as Cl, E as be, a7 as ke, ab as me, ad as Ee, a4 as cl, a5 as Se, a8 as Te, ai as xl, ac as zl } from "./context-DoCWroS7.js";
import { c as T, X as Ae } from "./geography-BWtv032C.js";
import { F as $l } from "./focus-DRjnv0R4.js";
const Ul = T("ArrowLeftIcon", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
const wl = T("CameraIcon", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
]);
const jl = T("CloudRainIcon", [
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "M16 14v6", key: "1j4efv" }],
  ["path", { d: "M8 14v6", key: "17c4r9" }],
  ["path", { d: "M12 16v6", key: "c8a4gj" }]
]);
const Ol = T("Link2Icon", [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
]);
const te = T("MapPinIcon", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
]);
const El = T("Move3dIcon", [
  ["path", { d: "M5 3v16h16", key: "1mqmf9" }],
  ["path", { d: "m5 19 6-6", key: "jh6hbb" }],
  ["path", { d: "m2 6 3-3 3 3", key: "tkyvxa" }],
  ["path", { d: "m18 16 3 3-3 3", key: "1d4glt" }]
]);
const Sl = T("PackageOpenIcon", [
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
const Tl = T("Rotate3dIcon", [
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
const Al = T("ScalingIcon", [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
  ["path", { d: "M16 3h5v5", key: "1806ms" }],
  ["path", { d: "M21 3 9 15", key: "15kdhq" }]
]);
const Rl = T("SunIcon", [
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
const Il = T("TriangleAlertIcon", [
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
const Pl = T("Unlink2Icon", [
  ["path", { d: "M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2", key: "1re2ne" }]
]), Zl = {
  stroke: "currentColor",
  "stroke-width": "1.1",
  "stroke-linejoin": "round"
}, Bl = {
  key: 0,
  d: "M33 36L69 20L116 38M46 43L46 32L57 28L72 34V44"
}, Dl = {
  __name: "SceneAssetPreview",
  props: { kind: String, color: { default: "#93b8d5" } },
  setup(r) {
    return (F, n) => (o(), d("svg", {
      class: "ase-asset-preview",
      viewBox: "0 0 140 94",
      fill: "none",
      "aria-hidden": "true",
      style: pe({ color: r.color })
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
      e("g", Zl, [
        r.kind === "ground" ? (o(), d(y, { key: 0 }, [
          n[0] || (n[0] = e("path", {
            d: "M18 56L68 31L123 53L73 81Z",
            fill: "currentColor",
            "fill-opacity": ".15"
          }, null, -1)),
          n[1] || (n[1] = e("path", {
            d: "M18 56V61L73 86L123 58V53M73 81V86M35 64L85 39M54 72L104 47M34 48L90 73M51 39L108 64",
            opacity: ".65"
          }, null, -1))
        ], 64)) : r.kind === "mountains" || r.kind === "rock" ? (o(), d(y, { key: 1 }, [
          n[2] || (n[2] = e("path", {
            d: "M15 70L40 36L55 49L78 15L104 46L124 73L75 84Z",
            fill: "currentColor",
            "fill-opacity": ".18"
          }, null, -1)),
          n[3] || (n[3] = e("path", {
            d: "M40 36L46 64L15 70M78 15L70 59L55 49M70 59L75 84M70 59L104 46M70 59L124 73",
            opacity: ".65"
          }, null, -1))
        ], 64)) : r.kind === "grass" ? (o(), d(y, { key: 2 }, [
          n[4] || (n[4] = e("path", {
            d: "M27 75L31 36L47 69L55 20L65 66L78 30L82 73L102 42L105 78L72 85Z",
            fill: "currentColor",
            "fill-opacity": ".2"
          }, null, -1)),
          n[5] || (n[5] = e("path", { d: "M39 78L35 50M60 79L56 35M75 81L78 47M95 80L101 59" }, null, -1))
        ], 64)) : r.kind === "person" ? (o(), d(y, { key: 3 }, [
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
        ], 64)) : r.kind === "car" || r.kind === "truck" ? (o(), d(y, { key: 4 }, [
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
        ], 64)) : r.kind === "tower" ? (o(), d(y, { key: 5 }, [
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
        ], 64)) : r.kind === "warehouse" || r.kind === "container" ? (o(), d(y, { key: 6 }, [
          n[15] || (n[15] = e("path", {
            d: "M29 60V39L69 24L113 41V64L72 79Z",
            fill: "currentColor",
            "fill-opacity": ".13"
          }, null, -1)),
          n[16] || (n[16] = e("path", { d: "M29 39L72 55L113 41M72 55V79M38 43V63M46 46V66M54 49V69M62 52V72M82 52V73M92 48V70M103 45V66" }, null, -1)),
          r.kind === "warehouse" ? (o(), d("path", Bl)) : z("", !0)
        ], 64)) : r.kind === "solar" ? (o(), d(y, { key: 7 }, [
          n[17] || (n[17] = e("path", {
            d: "M27 50L43 28L78 41L62 63ZM69 64L85 42L119 55L103 77Z",
            fill: "currentColor",
            "fill-opacity": ".23"
          }, null, -1)),
          n[18] || (n[18] = e("path", { d: "M34 40L70 53M35 52L51 31M46 57L62 36M77 54L111 67M78 67L94 46M90 72L105 50M41 57V70M76 69V81M102 76V83" }, null, -1))
        ], 64)) : r.kind === "turbine" ? (o(), d(y, { key: 8 }, [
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
        ], 64)) : r.kind === "tree" ? (o(), d(y, { key: 9 }, [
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
        ], 64)) : r.kind === "robot" ? (o(), d(y, { key: 10 }, [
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
        ], 64)) : r.kind === "camera" ? (o(), d(y, { key: 11 }, [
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
        ], 64)) : r.kind === "pump" ? (o(), d(y, { key: 12 }, [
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
        ], 64)) : (o(), d(y, { key: 13 }, [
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
}, Nl = { class: "ase-environment-panel" }, Gl = { class: "ase-environment-section" }, Fl = { class: "ase-sky-grid" }, ql = ["aria-label", "aria-pressed", "onClick"], Hl = ["src"], Xl = { class: "ase-environment-section" }, Jl = { class: "ase-ground-grid" }, Kl = ["aria-label", "onClick"], Yl = ["src"], Wl = { class: "ase-environment-tip" }, Ql = {
  __name: "SceneEnvironmentPanel",
  props: { modelValue: Object },
  emits: ["change", "ground"],
  setup(r, { emit: F }) {
    const n = F, A = { none: ne, sunny: Rl, overcast: dl, rainy: jl };
    return (V, v) => (o(), d("div", Nl, [
      v[15] || (v[15] = e("div", { class: "ase-library-intro" }, [
        e("span", null, "LIGHT & LANDSCAPE"),
        e("h2", null, "为空间，添一层真实。"),
        e("p", null, "天空、光照与地面，融入已有场景。")
      ], -1)),
      e("section", Gl, [
        v[10] || (v[10] = e("h3", null, [
          b("天空环境 "),
          e("small", null, "360° PANORAMA")
        ], -1)),
        e("div", Fl, [
          (o(!0), d(y, null, S(u(Cl), (m) => (o(), d("button", {
            key: m.id,
            "aria-label": "天空环境 " + m.name,
            "aria-pressed": r.modelValue.sky === m.id,
            class: x({ active: r.modelValue.sky === m.id }),
            onClick: (C) => {
              r.modelValue.sky = m.id, n("change");
            }
          }, [
            e("div", {
              class: x({ "sky-transparent": m.id === "none" })
            }, [
              m.url ? (o(), d("img", {
                key: 0,
                src: u(be)(m.url.replace(".webp", "-thumb.webp")),
                alt: "",
                loading: "lazy"
              }, null, 8, Hl)) : z("", !0),
              (o(), w(Z(A[m.id]), { size: 18 }))
            ], 2),
            e("strong", null, L(m.name), 1),
            e("small", null, L(m.subtitle), 1)
          ], 10, ql))), 128))
        ]),
        r.modelValue.sky !== "none" ? (o(), d(y, { key: 0 }, [
          i(f, {
            modelValue: r.modelValue.brightness,
            "onUpdate:modelValue": v[0] || (v[0] = (m) => r.modelValue.brightness = m),
            label: "天空亮度",
            type: "range",
            min: 0.2,
            max: 2,
            step: 0.05,
            onCommit: v[1] || (v[1] = (m) => n("change"))
          }, null, 8, ["modelValue"]),
          i(f, {
            modelValue: r.modelValue.rotation,
            "onUpdate:modelValue": v[2] || (v[2] = (m) => r.modelValue.rotation = m),
            label: "天空朝向",
            type: "range",
            min: -180,
            max: 180,
            unit: "°",
            onCommit: v[3] || (v[3] = (m) => n("change"))
          }, null, 8, ["modelValue"]),
          i(f, {
            modelValue: r.modelValue.blur,
            "onUpdate:modelValue": v[4] || (v[4] = (m) => r.modelValue.blur = m),
            label: "背景柔化",
            type: "range",
            min: 0,
            max: 0.6,
            step: 0.02,
            onCommit: v[5] || (v[5] = (m) => n("change"))
          }, null, 8, ["modelValue"])
        ], 64)) : z("", !0),
        i(f, {
          "model-value": r.modelValue.fog * 1e3,
          label: "空间雾感",
          type: "range",
          min: 0,
          max: 15,
          step: 0.5,
          "onUpdate:modelValue": v[6] || (v[6] = (m) => r.modelValue.fog = m / 1e3),
          onCommit: v[7] || (v[7] = (m) => n("change"))
        }, null, 8, ["model-value"]),
        r.modelValue.sky === "rainy" ? (o(), w(f, {
          key: 1,
          modelValue: r.modelValue.rain,
          "onUpdate:modelValue": v[8] || (v[8] = (m) => r.modelValue.rain = m),
          label: "雨幕密度",
          type: "range",
          min: 0,
          max: 1,
          step: 0.05,
          onCommit: v[9] || (v[9] = (m) => n("change"))
        }, null, 8, ["modelValue"])) : z("", !0),
        v[11] || (v[11] = e("p", { class: "ase-field-note" }, " 天空同时参与环境反射。雨幕随场景播放与暂停，调整环境不重建原场景。 ", -1))
      ]),
      e("section", Xl, [
        v[12] || (v[12] = e("h3", null, [
          b("地面与铺装 "),
          e("small", null, "EDITABLE GROUND")
        ], -1)),
        e("div", Jl, [
          (o(!0), d(y, null, S(u(ke).filter(
            (m) => ["concrete", "grass", "tile", "wood"].includes(m.id)
          ), (m) => (o(), d("button", {
            key: m.id,
            "aria-label": "添加" + m.name + "地面",
            onClick: (C) => n("ground", m.id)
          }, [
            e("img", {
              src: u(be)(m.url),
              alt: "",
              loading: "lazy"
            }, null, 8, Yl),
            e("span", null, [
              b(L(m.name), 1),
              i(u(le), { size: 12 })
            ])
          ], 8, Kl))), 128))
        ]),
        v[13] || (v[13] = e("p", { class: "ase-field-note" }, " 加入可选中、移动、缩放的地面模型；在右侧调整贴图重复、方向和材质。原有建筑与对象保持不变。 ", -1))
      ]),
      e("section", Wl, [
        i(u(ne), { size: 16 }),
        v[14] || (v[14] = e("div", null, [
          e("strong", null, "环境素材，就在模型库"),
          e("p", null, "远山、岩石、草丛、人物与车辆，可与场景自由组合。")
        ], -1))
      ])
    ]));
  }
}, hl = { class: "ase-scale-heading" }, _l = ["aria-pressed", "title"], ea = { class: "ase-vector" }, la = { class: "ase-scale-presets" }, aa = {
  __name: "SceneScaleControls",
  props: { modelValue: Array, linked: Boolean },
  emits: ["update:modelValue", "update:linked", "commit"],
  setup(r, { emit: F }) {
    const n = r, A = F;
    function V(m, C) {
      A("update:modelValue", ol(n.modelValue, m, C, n.linked));
    }
    function v(m) {
      A("update:modelValue", m === null ? [1, 1, 1] : il(n.modelValue, m)), A("commit");
    }
    return (m, C) => (o(), d(y, null, [
      e("div", hl, [
        C[5] || (C[5] = e("span", null, [
          b("模型缩放 "),
          e("small", null, "×")
        ], -1)),
        e("button", {
          type: "button",
          "aria-pressed": r.linked,
          "aria-label": "保持缩放比例",
          title: r.linked ? "三个轴按当前比例同步调整" : "分别调整三个轴",
          onClick: C[0] || (C[0] = (g) => A("update:linked", !r.linked))
        }, [
          (o(), w(Z(r.linked ? u(Ol) : u(Pl)), { size: 12 })),
          b(L(r.linked ? "保持比例" : "独立轴向"), 1)
        ], 8, _l)
      ]),
      e("div", ea, [
        (o(), d(y, null, S(["X", "Y", "Z"], (g, E) => i(f, {
          key: g,
          "model-value": r.modelValue[E],
          label: "缩放 " + g,
          min: u(sl),
          max: u(nl),
          step: 0.05,
          "onUpdate:modelValue": (D) => V(E, D),
          onCommit: C[1] || (C[1] = (D) => A("commit"))
        }, null, 8, ["model-value", "label", "min", "max", "onUpdate:modelValue"])), 64))
      ]),
      e("div", la, [
        e("button", {
          type: "button",
          "aria-label": "选中模型缩小至一半",
          onClick: C[2] || (C[2] = (g) => v(0.5))
        }, "× 0.5"),
        e("button", {
          type: "button",
          "aria-label": "还原选中模型缩放",
          onClick: C[3] || (C[3] = (g) => v(null))
        }, [
          i(u(Re), { size: 10 }),
          C[6] || (C[6] = b("还原", -1))
        ]),
        e("button", {
          type: "button",
          "aria-label": "选中模型放大至两倍",
          onClick: C[4] || (C[4] = (g) => v(2))
        }, "× 2")
      ]),
      C[7] || (C[7] = e("p", { class: "ase-scale-note" }, "数值与拖动实时生效，滚轮仅调整视距。", -1))
    ], 64));
  }
}, ta = { class: "ase-backdrop" }, na = { class: "ase-topbar" }, sa = { class: "ase-brand" }, oa = ["disabled"], ia = { class: "ase-brand-icon" }, ua = { class: "ase-top-actions" }, da = ["disabled"], ra = ["disabled"], va = { class: "ase-library" }, ma = { class: "ase-library-tabs" }, pa = {
  key: 0,
  class: "ase-library-scroll"
}, ba = { class: "ase-search" }, ka = { class: "ase-categories" }, ya = ["onClick"], fa = { class: "ase-preset-grid" }, La = ["aria-label", "onClick"], ga = {
  key: 0,
  class: "ase-empty-small"
}, Va = { class: "ase-import-section" }, Ma = ["disabled"], Ca = ["onClick"], ca = ["title"], xa = {
  key: 1,
  class: "ase-object-scroll"
}, za = { class: "ase-scene-root" }, $a = { class: "ase-object-heading" }, Ua = {
  key: 0,
  class: "ase-object-empty"
}, wa = ["aria-label", "onClick"], ja = ["aria-label", "onClick"], Oa = ["aria-label", "onClick"], Ea = {
  key: 2,
  class: "ase-library-scroll"
}, Sa = { class: "ase-stage-caption" }, Ta = {
  class: "ase-toolbar",
  role: "toolbar",
  "aria-label": "3D 场景工具"
}, Aa = ["disabled"], Ra = ["disabled"], Ia = ["aria-pressed", "aria-label", "title", "disabled", "onClick"], Pa = { key: 0 }, Za = ["value", "disabled", "title"], Ba = ["aria-pressed", "disabled"], Da = ["aria-pressed", "disabled"], Na = ["disabled"], Ga = { class: "ase-stage-actions" }, Fa = ["aria-label"], qa = {
  key: 0,
  class: "ase-placement-hint"
}, Ha = {
  key: 1,
  class: "ase-stage-toast",
  role: "status"
}, Xa = { class: "ase-stage-bottom" }, Ja = { class: "ase-inspector" }, Ka = { class: "ase-selected-heading" }, Ya = ["disabled"], Wa = ["disabled"], Qa = ["disabled"], ha = ["disabled"], _a = ["disabled"], et = {
  key: 0,
  class: "ase-load-error"
}, lt = {
  key: 1,
  class: "ase-lock-note"
}, at = { class: "ase-property-tabs" }, tt = { key: 0 }, nt = ["disabled"], st = { class: "ase-section" }, ot = { class: "ase-vector" }, it = { class: "ase-vector" }, ut = {
  key: 0,
  class: "ase-section"
}, dt = { class: "ase-material-grid" }, rt = ["disabled", "aria-label", "onClick"], vt = { class: "ase-vector" }, mt = { class: "ase-section" }, pt = {
  key: 1,
  class: "ase-section"
}, bt = {
  key: 0,
  class: "ase-field-note"
}, kt = { class: "ase-section" }, yt = { class: "ase-vector" }, ft = { class: "ase-section" }, Lt = { class: "ase-description-label" }, gt = { class: "ase-data-heading" }, Vt = ["onUpdate:modelValue", "aria-label"], Mt = ["aria-label", "onClick"], Ct = ["onUpdate:modelValue", "aria-label"], ct = ["onUpdate:modelValue", "aria-label"], xt = ["disabled"], zt = {
  key: 1,
  class: "ase-inspector-empty"
}, $t = { class: "ase-inspector-footer" }, At = {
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
  setup(r, { emit: F }) {
    const n = r, A = F, V = M(JSON.parse(JSON.stringify(n.node)));
    V.value.props.sceneObjects = me(V.value.props.sceneObjects), V.value.props.sceneEnvironment = Ee(V.value.props.sceneEnvironment);
    const v = M(), m = M(), C = M(), g = M(""), E = M("assets"), D = M("全部"), se = M(""), q = M("properties"), R = M("translate"), oe = M(!0), ie = M("world"), Q = M(!1), h = M(!0), H = M(!1), c = M(!1), j = M(!1), O = M(!1), X = M(!1), _ = M(""), B = M(!1), J = M({}), P = M([]), N = M(-1), $ = G(() => V.value.props.sceneObjects), t = G(() => $.value.find((s) => s.id === g.value)), ye = G(
      () => [
        ...cl,
        ...Se.map((s) => ({
          ...s,
          id: "glb-" + s.id,
          modelPreset: s.id,
          subtitle: "GLB · 免费开源素材",
          color: "#9fbab7"
        }))
      ].filter(
        (s) => (D.value === "全部" || s.category === D.value) && (s.name + s.category).includes(se.value)
      )
    ), Ie = G(() => (n.modelAssets || []).filter((s) => s.type === "model")), fe = G(
      () => ({ city: "数字城市", park: "智慧园区", industry: "工业产线", agriculture: "智慧农业" })[n.node.props.variant] || "3D 场景"
    );
    let ee = !1, ue;
    const Pe = G(() => N.value > 0), Ze = G(() => N.value < P.value.length - 1);
    function Be() {
      return JSON.stringify({
        objects: $.value,
        camera: V.value.props.camera,
        target: V.value.props.target,
        sceneEnvironment: V.value.props.sceneEnvironment
      });
    }
    function Le() {
      const s = Be();
      s !== P.value[N.value] && (P.value.splice(N.value + 1), P.value.push(s), P.value.length > 60 && P.value.shift(), N.value = P.value.length - 1);
    }
    function p() {
      ee || (ee = !0, queueMicrotask(() => {
        ee && (ee = !1, Le());
      }));
    }
    function de(s) {
      ee = !1, Le();
      const l = N.value + s;
      if (l < 0 || l >= P.value.length) return;
      N.value = l;
      const a = JSON.parse(P.value[l]);
      V.value.props.sceneObjects = a.objects, V.value.props.camera = a.camera, V.value.props.target = a.target, V.value.props.sceneEnvironment = Ee(a.sceneEnvironment), $.value.some((k) => k.id === g.value) || (g.value = "");
    }
    function I(s) {
      _.value = s, clearTimeout(ue), ue = setTimeout(() => _.value = "", 3400);
    }
    function ge(s) {
      g.value = s, j.value = !1, O.value = !1;
    }
    function K(s, l = {}) {
      if ($.value.length >= 64) {
        I("每个场景最多添加 64 个对象");
        return;
      }
      c.value = !1, j.value = !1, O.value = !1;
      const a = $.value.length, k = zl(s, {
        position: s === "ground" ? [0, -0.02, 0] : s === "mountains" ? [0, 0, -55] : [(a % 4 - 1.5) * 3, 0, 14 + Math.floor(a / 4) * 2],
        ...l
      });
      return $.value.push(k), g.value = k.id, q.value = s === "label" ? "label" : "properties", p(), I("已加入当前场景，可拖动坐标轴调整位置"), k;
    }
    function De(s) {
      if (s.modelPreset) {
        const l = Se.find((a) => a.id === s.modelPreset);
        return K("glb", { name: l.name, url: l.url, fitSize: l.fitSize });
      }
      return K(s.id);
    }
    function Ne(s) {
      K("ground", { material: { preset: s, textureRepeat: [16, 16] }, label: { enabled: !1 } });
    }
    function Ve(s) {
      return ke.find((l) => l.id === s)?.url;
    }
    async function Ge(s) {
      try {
        await n.includeAsset?.(s), K("glb", { name: s.name, assetId: s.id });
      } catch (l) {
        I(l.message);
      }
    }
    async function Fe(s) {
      const l = [...s.target.files];
      if (s.target.value = "", !!l.length) {
        if (l.some((a) => !/^.*\.(glb|gltf)$/i.test(a.name))) {
          I("请选择 GLB 或 glTF 模型文件");
          return;
        }
        if ($.value.length + l.length > 64) {
          I("每个场景最多添加 64 个对象");
          return;
        }
        X.value = !0;
        try {
          const a = await n.uploadModels(l);
          for (const k of a) K("glb", { name: k.name, assetId: k.id });
        } catch (a) {
          I(a.message || "模型导入失败");
        } finally {
          X.value = !1;
        }
      }
    }
    function Me() {
      !t.value || t.value.locked || (V.value.props.sceneObjects = $.value.filter((s) => s.id !== g.value), g.value = "", p());
    }
    function Ce() {
      if (!t.value || t.value.locked || $.value.length >= 64) return;
      const s = xl(t.value);
      $.value.push(s), g.value = s.id, p();
    }
    function qe(s) {
      s.visible = !s.visible, p();
    }
    function ce(s) {
      s.locked = !s.locked, p();
    }
    function He(s) {
      !t.value || t.value.locked || (t.value.material = me([
        {
          ...t.value,
          material: {
            preset: s.id,
            ...s,
            textureRepeat: t.value.material.textureRepeat,
            textureRotation: t.value.material.textureRotation
          }
        }
      ])[0].material, p());
    }
    function Xe(s) {
      const l = $.value.find((a) => a.id === s.id);
      if (!(!l || l.locked))
        for (const a of ["position", "rotation", "scale"]) l[a] = s[a];
    }
    function Je(s) {
      O.value && t.value && !t.value.locked ? (t.value.position = s.map((l) => Math.round(l * 1e3) / 1e3), O.value = !1, p(), I("模型已放置到选中的场景表面")) : K("label", { position: s });
    }
    function Ke() {
      !t.value || t.value.locked || (O.value = !0, j.value = !1, c.value = !1);
    }
    function Ye() {
      const s = v.value?.getView();
      s?.camera && (V.value.props.camera = s.camera, V.value.props.target = s.target, p(), I("当前视角已设为大屏初始视角"));
    }
    function xe() {
      B.value || (B.value = !0, A("apply", {
        sceneObjects: me($.value),
        camera: V.value.props.camera,
        target: V.value.props.target,
        sceneEnvironment: V.value.props.sceneEnvironment
      }));
    }
    function We() {
      c.value = !c.value, j.value = !1, O.value = !1, H.value = c.value, I(c.value ? "点击标签或模型，体验配置的信息面板" : "已返回场景编辑");
    }
    function Qe(s) {
      J.value = { ...J.value, [s.id]: s };
    }
    function he(s) {
      if (s.key === "Tab") {
        const k = [
          ...m.value.querySelectorAll(
            'button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]'
          )
        ].filter((U) => U.getClientRects().length);
        s.shiftKey && document.activeElement === k[0] ? (s.preventDefault(), k.at(-1)?.focus()) : !s.shiftKey && document.activeElement === k.at(-1) && (s.preventDefault(), k[0]?.focus());
        return;
      }
      if (s.key === "Escape") {
        s.preventDefault(), j.value || O.value ? (j.value = !1, O.value = !1) : c.value ? c.value = !1 : g.value = "";
        return;
      }
      if (/INPUT|SELECT|TEXTAREA/.test(s.target.tagName) || s.target.isContentEditable) return;
      const l = s.metaKey || s.ctrlKey, a = s.key.toLowerCase();
      l && a === "z" ? (s.preventDefault(), de(s.shiftKey ? 1 : -1)) : l && a === "d" ? (s.preventDefault(), Ce()) : l && a === "s" ? (s.preventDefault(), xe()) : ["Delete", "Backspace"].includes(s.key) ? (s.preventDefault(), Me()) : a === "w" ? R.value = "translate" : a === "e" ? R.value = "rotate" : a === "r" ? R.value = "scale" : a === "f" && v.value?.focusObject(g.value);
    }
    return el(() => clearTimeout(ue)), p(), ll(() => ze(() => m.value?.querySelector("button")?.focus())), (s, l) => (o(), d("div", ta, [
      e("section", {
        ref_key: "root",
        ref: m,
        class: "aw-dialog ase-editor",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "3D 场景编辑器",
        onKeydown: al(he, ["stop"])
      }, [
        e("header", na, [
          e("div", sa, [
            e("button", {
              "aria-label": "取消场景编辑",
              title: "返回大屏，放弃本次场景修改",
              disabled: B.value,
              onClick: l[0] || (l[0] = (a) => A("cancel"))
            }, [
              i(u(Ul), { size: 18 })
            ], 8, oa),
            e("span", ia, [
              i(u(ae), {
                size: 21,
                "stroke-width": 1.5
              })
            ]),
            e("div", null, [
              l[54] || (l[54] = e("strong", null, [
                b("Scene Studio "),
                e("i", null, "BETA")
              ], -1)),
              e("small", null, [
                b(L(fe.value), 1),
                i(u($e), { size: 10 }),
                b(L(r.node.name), 1)
              ])
            ])
          ]),
          l[55] || (l[55] = e("div", { class: "ase-top-context" }, [
            e("span"),
            b("在当前场景中，自由搭建")
          ], -1)),
          e("div", ua, [
            e("button", {
              class: "ase-secondary",
              disabled: B.value,
              onClick: l[1] || (l[1] = (a) => A("cancel"))
            }, "取消", 8, da),
            e("button", {
              class: "ase-apply",
              disabled: B.value,
              onClick: xe
            }, [
              (o(), w(Z(B.value ? u(Ue) : u(re)), {
                class: x({ spin: B.value }),
                size: 14
              }, null, 8, ["class"])),
              b(L(B.value ? "正在保存…" : "应用并返回"), 1)
            ], 8, ra)
          ])
        ]),
        e("aside", va, [
          e("div", ma, [
            e("button", {
              class: x({ active: E.value === "assets" }),
              onClick: l[2] || (l[2] = (a) => E.value = "assets")
            }, [
              i(u(Sl), { size: 14 }),
              l[56] || (l[56] = b("模型素材", -1))
            ], 2),
            e("button", {
              class: x({ active: E.value === "environment" }),
              onClick: l[3] || (l[3] = (a) => E.value = "environment")
            }, [
              i(u(we), { size: 14 }),
              l[57] || (l[57] = b("环境", -1))
            ], 2),
            e("button", {
              class: x({ active: E.value === "objects" }),
              onClick: l[4] || (l[4] = (a) => E.value = "objects")
            }, [
              i(u(ne), { size: 14 }),
              l[58] || (l[58] = b("场景对象 ", -1)),
              e("i", null, L($.value.length), 1)
            ], 2)
          ]),
          E.value === "assets" ? (o(), d("div", pa, [
            l[63] || (l[63] = e("div", { class: "ase-library-intro" }, [
              e("span", null, "BUILD YOUR WORLD"),
              e("h2", null, "让场景，更有内容。"),
              e("p", null, "选择模型，直接加入当前空间。")
            ], -1)),
            e("label", ba, [
              i(u(rl), { size: 14 }),
              Y(e("input", {
                "onUpdate:modelValue": l[5] || (l[5] = (a) => se.value = a),
                "aria-label": "搜索场景模型",
                placeholder: "搜索建筑、设备、能源…"
              }, null, 512), [
                [W, se.value]
              ])
            ]),
            e("div", ka, [
              (o(), d(y, null, S(["全部", "建筑", "设备", "能源", "环境", "人物", "交通"], (a) => e("button", {
                key: a,
                class: x({ active: D.value === a }),
                onClick: (k) => D.value = a
              }, L(a), 11, ya)), 64))
            ]),
            e("div", fa, [
              (o(!0), d(y, null, S(ye.value, (a) => (o(), d("button", {
                key: a.id,
                "aria-label": "添加" + a.name + "到当前场景",
                onClick: (k) => De(a)
              }, [
                e("div", null, [
                  i(Dl, {
                    kind: a.preview || a.id,
                    color: a.color
                  }, null, 8, ["kind", "color"]),
                  e("i", null, [
                    i(u(le), { size: 12 })
                  ])
                ]),
                e("strong", null, L(a.name), 1),
                e("small", null, L(a.subtitle), 1)
              ], 8, La))), 128)),
              ye.value.length ? z("", !0) : (o(), d("p", ga, "未找到匹配模型"))
            ]),
            e("div", Va, [
              l[61] || (l[61] = e("h3", null, [
                b("你的模型 "),
                e("span", null, "GLB / glTF")
              ], -1)),
              e("button", {
                class: "ase-upload",
                disabled: X.value,
                onClick: l[6] || (l[6] = (a) => C.value.click())
              }, [
                (o(), w(Z(X.value ? u(Ue) : u(vl)), {
                  class: x({ spin: X.value }),
                  size: 18
                }, null, 8, ["class"])),
                e("strong", null, L(X.value ? "正在导入模型…" : "导入 GLB 模型"), 1),
                l[59] || (l[59] = e("small", null, "保留已有场景 · 单个最大 50 MB", -1))
              ], 8, Ma),
              (o(!0), d(y, null, S(Ie.value, (a) => (o(), d("button", {
                key: a.id,
                class: "ase-custom-model",
                onClick: (k) => Ge(a)
              }, [
                i(u(ae), { size: 16 }),
                e("span", {
                  title: a.name
                }, [
                  b(L(a.name), 1),
                  l[60] || (l[60] = e("small", null, "本机模型素材", -1))
                ], 8, ca),
                i(u(le), { size: 13 })
              ], 8, Ca))), 128)),
              l[62] || (l[62] = e("p", { class: "ase-library-note" }, " 推荐自包含 GLB。glTF 的外部贴图和缓冲区需通过可访问的 URL 提供。 ", -1))
            ])
          ])) : E.value === "objects" ? (o(), d("div", xa, [
            e("div", za, [
              i(u(ae), { size: 15 }),
              e("div", null, [
                e("strong", null, L(fe.value), 1),
                l[64] || (l[64] = e("small", null, "原有场景", -1))
              ]),
              l[65] || (l[65] = e("span", null, "BASE", -1))
            ]),
            e("div", $a, [
              l[66] || (l[66] = e("span", null, "新增对象", -1)),
              e("button", {
                "aria-label": "打开模型素材库",
                onClick: l[7] || (l[7] = (a) => E.value = "assets")
              }, [
                i(u(le), { size: 14 })
              ])
            ]),
            $.value.length ? z("", !0) : (o(), d("div", Ua, [
              i(u(ne), {
                size: 27,
                "stroke-width": 1.2
              }),
              l[68] || (l[68] = e("strong", null, "开始搭建你的场景", -1)),
              l[69] || (l[69] = e("p", null, "从模型素材库中加入建筑或设备，或在画面中放置一个交互标签。", -1)),
              e("button", {
                onClick: l[8] || (l[8] = (a) => E.value = "assets")
              }, [
                l[67] || (l[67] = b("浏览模型素材 ", -1)),
                i(u($e), { size: 12 })
              ])
            ])),
            (o(!0), d(y, null, S($.value, (a) => (o(), d("div", {
              key: a.id,
              class: x(["ase-object-row", { active: a.id === g.value, hidden: !a.visible }])
            }, [
              e("button", {
                class: "ase-object-select",
                "aria-label": "选择场景对象 " + a.name,
                onClick: (k) => ge(a.id)
              }, [
                (o(), w(Z(a.kind === "label" ? u(te) : u(ae)), { size: 14 })),
                e("span", null, [
                  b(L(a.name), 1),
                  e("small", null, L(J.value[a.id]?.status === "loading" ? "正在加载…" : J.value[a.id]?.status === "error" ? "加载失败" : a.kind === "model" ? "GLB / glTF" : a.kind === "label" ? "交互标签" : "预设模型"), 1)
                ])
              ], 8, wa),
              e("button", {
                "aria-label": (a.visible ? "隐藏" : "显示") + "场景对象 " + a.name,
                onClick: (k) => qe(a)
              }, [
                (o(), w(Z(a.visible ? u(ve) : u(ml)), { size: 12 }))
              ], 8, ja),
              e("button", {
                "aria-label": (a.locked ? "解锁" : "锁定") + "场景对象 " + a.name,
                onClick: (k) => ce(a)
              }, [
                (o(), w(Z(a.locked ? u(je) : u(pl)), { size: 12 }))
              ], 8, Oa)
            ], 2))), 128))
          ])) : (o(), d("div", Ea, [
            i(Ql, {
              "model-value": V.value.props.sceneEnvironment,
              onChange: p,
              onGround: Ne
            }, null, 8, ["model-value"])
          ])),
          l[70] || (l[70] = e("footer", { class: "ase-library-footer" }, [
            e("span", { class: "ase-library-led" }),
            b("修改应用到当前 3D 组件 ")
          ], -1))
        ]),
        e("main", {
          class: x(["ase-stage", { "has-environment": V.value.props.sceneEnvironment.sky !== "none" }]),
          style: pe({
            "--aw-accent": r.theme.accent,
            "--aw-bg": "#102131",
            "--aw-panel": "#182c3c",
            "--aw-text": "#d8e6f1",
            "--aw-muted": "#8199ac"
          })
        }, [
          l[79] || (l[79] = e("div", { class: "ase-stage-shade" }, null, -1)),
          i(ul, {
            ref_key: "spatial",
            ref: v,
            node: V.value,
            theme: r.theme,
            assets: r.assets,
            playing: H.value,
            interactive: !0,
            editing: !c.value,
            "selected-object-id": g.value,
            "transform-mode": R.value,
            "uniform-scale": oe.value,
            "transform-space": ie.value,
            snap: Q.value,
            "editor-grid": h.value,
            "placing-label": j.value,
            "placing-object": O.value,
            onObjectSelect: ge,
            onObjectChange: Xe,
            onObjectCommit: p,
            onPlace: Je,
            onObjectStatus: Qe
          }, null, 8, ["node", "theme", "assets", "playing", "editing", "selected-object-id", "transform-mode", "uniform-scale", "transform-space", "snap", "editor-grid", "placing-label", "placing-object"]),
          e("div", Sa, [
            e("span", null, "SCENE / " + L(r.node.props.variant?.toUpperCase() || "CUSTOM"), 1),
            e("strong", null, L(c.value ? "交互预览" : "空间编辑模式"), 1)
          ]),
          e("div", Ta, [
            e("div", null, [
              e("button", {
                disabled: !Pe.value,
                "aria-label": "撤销场景修改",
                title: "撤销 ⌘Z",
                onClick: l[9] || (l[9] = (a) => de(-1))
              }, [
                i(u(bl), { size: 15 })
              ], 8, Aa),
              e("button", {
                disabled: !Ze.value,
                "aria-label": "重做场景修改",
                title: "重做 ⌘⇧Z",
                onClick: l[10] || (l[10] = (a) => de(1))
              }, [
                i(u(kl), { size: 15 })
              ], 8, Ra)
            ]),
            l[72] || (l[72] = e("i", null, null, -1)),
            e("div", null, [
              (o(!0), d(y, null, S([
                ["translate", "移动", u(El), "W"],
                ["rotate", "旋转", u(Tl), "E"],
                ["scale", "缩放", u(Al), "R"]
              ], ([a, k, U, _e]) => (o(), d("button", {
                key: a,
                class: x({ active: R.value === a && !c.value, "ase-scale-tool": a === "scale" }),
                "aria-pressed": R.value === a && !c.value,
                "aria-label": k + "场景对象",
                title: k + " " + _e,
                disabled: c.value,
                onClick: (Ut) => R.value = a
              }, [
                (o(), w(Z(U), { size: 17 })),
                a === "scale" ? (o(), d("span", Pa, "缩放")) : z("", !0)
              ], 10, Ia))), 128))
            ]),
            l[73] || (l[73] = e("i", null, null, -1)),
            e("select", {
              value: R.value === "scale" ? "local" : ie.value,
              "aria-label": "坐标空间",
              disabled: c.value || R.value === "scale",
              title: R.value === "scale" ? "缩放沿模型自身轴向进行" : "选择变换坐标空间",
              onChange: l[11] || (l[11] = (a) => ie.value = a.target.value)
            }, [...l[71] || (l[71] = [
              e("option", { value: "world" }, "世界", -1),
              e("option", { value: "local" }, "局部", -1)
            ])], 40, Za),
            e("button", {
              class: x({ active: Q.value }),
              "aria-pressed": Q.value,
              "aria-label": "坐标吸附",
              title: "移动 1m / 旋转 15° / 缩放 0.1 吸附",
              disabled: c.value,
              onClick: l[12] || (l[12] = (a) => Q.value = !Q.value)
            }, [
              i(u(yl), { size: 15 })
            ], 10, Ba),
            e("button", {
              class: x({ active: h.value }),
              "aria-pressed": h.value,
              "aria-label": "场景参考网格",
              disabled: c.value,
              onClick: l[13] || (l[13] = (a) => h.value = !h.value)
            }, [
              i(u(we), { size: 15 })
            ], 10, Da),
            l[74] || (l[74] = e("i", null, null, -1)),
            e("button", {
              class: x({ active: j.value }),
              "aria-label": "在场景中放置交互标签",
              disabled: c.value,
              onClick: l[14] || (l[14] = (a) => {
                j.value = !j.value, O.value = !1;
              })
            }, [
              i(u(te), { size: 16 })
            ], 10, Na)
          ]),
          e("div", Ga, [
            e("button", {
              class: x({ active: c.value }),
              onClick: We
            }, [
              i(u(ve), { size: 14 }),
              b(L(c.value ? "返回编辑" : "交互预览"), 1)
            ], 2),
            e("button", {
              "aria-label": "重置场景视角",
              title: "重置场景视角",
              onClick: l[15] || (l[15] = (a) => v.value.reset())
            }, [
              i(u(Re), { size: 14 })
            ]),
            e("button", {
              "aria-label": H.value ? "暂停场景动画" : "播放场景动画",
              onClick: l[16] || (l[16] = (a) => H.value = !H.value)
            }, [
              (o(), w(Z(H.value ? u(fl) : u(Ll)), { size: 14 }))
            ], 8, Fa)
          ]),
          j.value || O.value ? (o(), d("div", qa, [
            i(u(te), { size: 15 }),
            b(L(O.value ? "点击场景表面，放置选中模型" : "点击场景表面，放置交互标签"), 1),
            e("button", {
              onClick: l[17] || (l[17] = (a) => {
                j.value = !1, O.value = !1;
              })
            }, [...l[75] || (l[75] = [
              b(" 取消 ", -1),
              e("kbd", null, "Esc", -1)
            ])])
          ])) : _.value ? (o(), d("div", Ha, [
            i(u(re), { size: 12 }),
            b(L(_.value), 1),
            e("button", {
              "aria-label": "关闭场景提示",
              onClick: l[18] || (l[18] = (a) => _.value = "")
            }, [
              i(u(Ae), { size: 11 })
            ])
          ])) : z("", !0),
          e("div", Xa, [
            e("span", null, [
              l[76] || (l[76] = e("i", null, null, -1)),
              b(L($.value.length) + " 个新增对象 ", 1),
              l[77] || (l[77] = e("b", null, "·", -1)),
              b(L(c.value ? "点击模型或标签查看信息面板" : R.value === "scale" ? t.value ? "拖动轴端方块缩放 · 中心方块等比缩放" : "先选择一个场景对象，再拖动方块缩放" : "拖动坐标轴编辑 · 拖动画面旋转 · 滚轮调整视距"), 1)
            ]),
            e("button", { onClick: Ye }, [
              i(u(wl), { size: 13 }),
              l[78] || (l[78] = b("设为初始视角", -1))
            ])
          ])
        ], 6),
        e("aside", Ja, [
          l[100] || (l[100] = e("div", { class: "ase-inspector-heading" }, [
            e("strong", null, "对象设置"),
            e("span", null, "实时预览")
          ], -1)),
          t.value ? (o(), d(y, { key: 0 }, [
            e("div", Ka, [
              e("span", null, L(t.value.kind === "label" ? "ANNOTATION" : t.value.kind === "model" ? "GLB MODEL" : "SCENE OBJECT"), 1),
              Y(e("input", {
                "onUpdate:modelValue": l[19] || (l[19] = (a) => t.value.name = a),
                "aria-label": "场景对象名称",
                disabled: t.value.locked,
                maxlength: "60",
                onChange: p
              }, null, 40, Ya), [
                [W, t.value.name]
              ]),
              e("div", null, [
                e("button", {
                  "aria-label": "聚焦选中场景对象",
                  title: "聚焦 F",
                  onClick: l[20] || (l[20] = (a) => v.value.focusObject(g.value))
                }, [
                  i(u($l), { size: 14 })
                ]),
                e("button", {
                  "aria-label": "将选中模型放置到场景表面",
                  title: "点选场景表面放置",
                  disabled: t.value.locked,
                  onClick: Ke
                }, [
                  i(u(Oe), { size: 14 })
                ], 8, Wa),
                e("button", {
                  "aria-label": "选中对象贴地",
                  title: "贴地",
                  disabled: t.value.locked,
                  onClick: l[21] || (l[21] = (a) => v.value.groundObject(g.value))
                }, [
                  i(u(gl), { size: 14 })
                ], 8, Qa),
                e("button", {
                  "aria-label": "复制选中场景对象",
                  disabled: t.value.locked,
                  onClick: Ce
                }, [
                  i(u(Vl), { size: 14 })
                ], 8, ha),
                e("button", {
                  "aria-label": "删除选中场景对象",
                  disabled: t.value.locked,
                  onClick: Me
                }, [
                  i(u(Ml), { size: 14 })
                ], 8, _a)
              ])
            ]),
            J.value[g.value]?.status === "error" ? (o(), d("div", et, [
              i(u(Il), { size: 15 }),
              e("p", null, L(J.value[g.value].message), 1),
              e("button", {
                onClick: l[22] || (l[22] = (a) => v.value.retryObject(g.value))
              }, "重试")
            ])) : z("", !0),
            t.value.locked ? (o(), d("div", lt, [
              i(u(je), { size: 12 }),
              l[80] || (l[80] = b("对象已锁定", -1)),
              e("button", {
                onClick: l[23] || (l[23] = (a) => ce(t.value))
              }, "解锁")
            ])) : z("", !0),
            e("div", at, [
              e("button", {
                class: x({ active: q.value === "properties" }),
                onClick: l[24] || (l[24] = (a) => q.value = "properties")
              }, " 属性与材质", 2),
              e("button", {
                class: x({ active: q.value === "label" }),
                onClick: l[25] || (l[25] = (a) => q.value = "label")
              }, [
                l[81] || (l[81] = b(" 标签与面板", -1)),
                t.value.label.enabled ? (o(), d("i", tt)) : z("", !0)
              ], 2)
            ]),
            (o(), d("div", {
              class: "ase-inspector-scroll",
              key: g.value
            }, [
              e("fieldset", {
                disabled: t.value.locked
              }, [
                q.value === "properties" ? (o(), d(y, { key: 0 }, [
                  e("section", st, [
                    l[82] || (l[82] = e("h3", null, [
                      b("空间变换 "),
                      e("span", null, "TRANSFORM")
                    ], -1)),
                    l[83] || (l[83] = e("p", { class: "ase-axis-caption" }, [
                      b("位置 "),
                      e("small", null, "m")
                    ], -1)),
                    e("div", ot, [
                      (o(), d(y, null, S(["X", "Y", "Z"], (a, k) => i(f, {
                        key: a,
                        modelValue: t.value.position[k],
                        "onUpdate:modelValue": (U) => t.value.position[k] = U,
                        label: "位置 " + a,
                        min: -200,
                        max: 200,
                        step: 0.1,
                        onCommit: p
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])), 64))
                    ]),
                    l[84] || (l[84] = e("p", { class: "ase-axis-caption" }, [
                      b("旋转 "),
                      e("small", null, "°")
                    ], -1)),
                    e("div", it, [
                      (o(), d(y, null, S(["X", "Y", "Z"], (a, k) => i(f, {
                        key: a,
                        modelValue: t.value.rotation[k],
                        "onUpdate:modelValue": (U) => t.value.rotation[k] = U,
                        label: "旋转 " + a,
                        min: -360,
                        max: 360,
                        onCommit: p
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])), 64))
                    ]),
                    (o(), w(aa, {
                      key: g.value,
                      modelValue: t.value.scale,
                      "onUpdate:modelValue": l[26] || (l[26] = (a) => t.value.scale = a),
                      linked: oe.value,
                      "onUpdate:linked": l[27] || (l[27] = (a) => oe.value = a),
                      onCommit: p
                    }, null, 8, ["modelValue", "linked"]))
                  ]),
                  t.value.kind !== "label" ? (o(), d("section", ut, [
                    e("h3", null, [
                      l[85] || (l[85] = b(" 材质预设 ", -1)),
                      e("span", null, L(u(Te).length) + " MATERIALS", 1)
                    ]),
                    e("div", dt, [
                      (o(!0), d(y, null, S(u(Te), (a) => (o(), d("button", {
                        key: a.id,
                        disabled: t.value.locked,
                        class: x({ active: t.value.material.preset === a.id }),
                        "aria-label": "应用材质 " + a.name,
                        onClick: (k) => He(a)
                      }, [
                        e("i", {
                          class: x("mat-" + a.id),
                          style: pe({
                            "--mat-color": a.color,
                            backgroundImage: Ve(a.texture) ? `url(${u(be)(Ve(a.texture))})` : void 0,
                            backgroundSize: "cover"
                          })
                        }, null, 6),
                        e("span", null, L(a.name), 1),
                        t.value.material.preset === a.id ? (o(), w(u(re), {
                          key: 0,
                          size: 10
                        })) : z("", !0)
                      ], 10, rt))), 128))
                    ]),
                    t.value.material.preset !== "original" ? (o(), d(y, { key: 0 }, [
                      i(f, {
                        modelValue: t.value.material.texture,
                        "onUpdate:modelValue": l[28] || (l[28] = (a) => t.value.material.texture = a),
                        label: "表面纹理",
                        type: "select",
                        options: u(ke),
                        onCommit: p
                      }, null, 8, ["modelValue", "options"]),
                      t.value.material.texture !== "none" ? (o(), d(y, { key: 0 }, [
                        e("div", vt, [
                          i(f, {
                            modelValue: t.value.material.textureRepeat[0],
                            "onUpdate:modelValue": l[29] || (l[29] = (a) => t.value.material.textureRepeat[0] = a),
                            label: "横向重复",
                            min: 0.1,
                            max: 64,
                            step: 0.1,
                            onCommit: p
                          }, null, 8, ["modelValue"]),
                          i(f, {
                            modelValue: t.value.material.textureRepeat[1],
                            "onUpdate:modelValue": l[30] || (l[30] = (a) => t.value.material.textureRepeat[1] = a),
                            label: "纵向重复",
                            min: 0.1,
                            max: 64,
                            step: 0.1,
                            onCommit: p
                          }, null, 8, ["modelValue"])
                        ]),
                        i(f, {
                          modelValue: t.value.material.textureRotation,
                          "onUpdate:modelValue": l[31] || (l[31] = (a) => t.value.material.textureRotation = a),
                          label: "纹理方向",
                          type: "range",
                          min: -180,
                          max: 180,
                          unit: "°",
                          onCommit: p
                        }, null, 8, ["modelValue"])
                      ], 64)) : z("", !0),
                      i(f, {
                        modelValue: t.value.material.color,
                        "onUpdate:modelValue": l[32] || (l[32] = (a) => t.value.material.color = a),
                        label: "材质颜色",
                        type: "color",
                        onCommit: p
                      }, null, 8, ["modelValue"]),
                      i(f, {
                        modelValue: t.value.material.metalness,
                        "onUpdate:modelValue": l[33] || (l[33] = (a) => t.value.material.metalness = a),
                        label: "金属度",
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        onCommit: p
                      }, null, 8, ["modelValue"]),
                      i(f, {
                        modelValue: t.value.material.roughness,
                        "onUpdate:modelValue": l[34] || (l[34] = (a) => t.value.material.roughness = a),
                        label: "粗糙度",
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        onCommit: p
                      }, null, 8, ["modelValue"]),
                      i(f, {
                        modelValue: t.value.material.opacity,
                        "onUpdate:modelValue": l[35] || (l[35] = (a) => t.value.material.opacity = a),
                        label: "材质不透明度",
                        type: "range",
                        min: 0.05,
                        max: 1,
                        step: 0.05,
                        onCommit: p
                      }, null, 8, ["modelValue"]),
                      i(f, {
                        modelValue: t.value.material.emissive,
                        "onUpdate:modelValue": l[36] || (l[36] = (a) => t.value.material.emissive = a),
                        label: "自发光强度",
                        type: "range",
                        min: 0,
                        max: 3,
                        step: 0.05,
                        onCommit: p
                      }, null, 8, ["modelValue"])
                    ], 64)) : z("", !0)
                  ])) : z("", !0),
                  e("section", mt, [
                    l[86] || (l[86] = e("h3", null, [
                      b("对象动效 "),
                      e("span", null, "MOTION")
                    ], -1)),
                    i(f, {
                      modelValue: t.value.animation.type,
                      "onUpdate:modelValue": l[37] || (l[37] = (a) => t.value.animation.type = a),
                      label: "动效预设",
                      type: "select",
                      options: [
                        { id: "none", name: "静止" },
                        { id: "rotate", name: "缓慢旋转" },
                        { id: "float", name: "悬浮起伏" },
                        { id: "pulse", name: "呼吸脉动" }
                      ],
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    t.value.animation.type !== "none" ? (o(), w(f, {
                      key: 0,
                      modelValue: t.value.animation.speed,
                      "onUpdate:modelValue": l[38] || (l[38] = (a) => t.value.animation.speed = a),
                      label: "动效速度",
                      type: "range",
                      min: 0.1,
                      max: 4,
                      step: 0.1,
                      onCommit: p
                    }, null, 8, ["modelValue"])) : z("", !0),
                    t.value.kind === "model" ? (o(), w(f, {
                      key: 1,
                      modelValue: t.value.animation.clips,
                      "onUpdate:modelValue": l[39] || (l[39] = (a) => t.value.animation.clips = a),
                      label: "播放 GLB 内置动画",
                      type: "toggle",
                      onCommit: p
                    }, null, 8, ["modelValue"])) : z("", !0),
                    l[87] || (l[87] = e("p", { class: "ase-field-note" }, "点击画面右上方播放按钮，预览材质与对象动效。", -1))
                  ]),
                  t.value.kind === "model" ? (o(), d("section", pt, [
                    l[88] || (l[88] = e("h3", null, [
                      b("模型来源 "),
                      e("span", null, "GLB / glTF")
                    ], -1)),
                    t.value.assetId ? (o(), d("p", bt, " 来自本机素材库，随项目包一同导出。 ")) : (o(), w(f, {
                      key: 1,
                      modelValue: t.value.url,
                      "onUpdate:modelValue": l[40] || (l[40] = (a) => t.value.url = a),
                      label: "GLB / glTF 地址",
                      type: "text",
                      onCommit: p
                    }, null, 8, ["modelValue"])),
                    i(f, {
                      modelValue: t.value.fitSize,
                      "onUpdate:modelValue": l[41] || (l[41] = (a) => t.value.fitSize = a),
                      label: "模型适配尺寸",
                      min: 0.1,
                      max: 80,
                      step: 0.1,
                      unit: "m",
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    i(f, {
                      modelValue: t.value.draco,
                      "onUpdate:modelValue": l[42] || (l[42] = (a) => t.value.draco = a),
                      label: "启用 Draco 解码",
                      type: "toggle",
                      onCommit: p
                    }, null, 8, ["modelValue"])
                  ])) : z("", !0)
                ], 64)) : (o(), d(y, { key: 1 }, [
                  e("section", kt, [
                    l[89] || (l[89] = e("h3", null, [
                      b("交互标签 "),
                      e("span", null, "POI")
                    ], -1)),
                    i(f, {
                      modelValue: t.value.label.enabled,
                      "onUpdate:modelValue": l[43] || (l[43] = (a) => t.value.label.enabled = a),
                      label: "显示交互标签",
                      type: "toggle",
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    i(f, {
                      modelValue: t.value.label.title,
                      "onUpdate:modelValue": l[44] || (l[44] = (a) => t.value.label.title = a),
                      label: "标签标题",
                      type: "text",
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    i(f, {
                      modelValue: t.value.label.color,
                      "onUpdate:modelValue": l[45] || (l[45] = (a) => t.value.label.color = a),
                      label: "标签强调色",
                      type: "color",
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    i(f, {
                      modelValue: t.value.label.status,
                      "onUpdate:modelValue": l[46] || (l[46] = (a) => t.value.label.status = a),
                      label: "运行状态",
                      type: "select",
                      options: [
                        { id: "normal", name: "运行正常" },
                        { id: "warning", name: "需要关注" },
                        { id: "offline", name: "离线" }
                      ],
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    l[90] || (l[90] = e("p", { class: "ase-axis-caption" }, [
                      b("标签偏移 "),
                      e("small", null, "m")
                    ], -1)),
                    e("div", yt, [
                      (o(), d(y, null, S(["X", "Y", "Z"], (a, k) => i(f, {
                        key: a,
                        modelValue: t.value.label.offset[k],
                        "onUpdate:modelValue": (U) => t.value.label.offset[k] = U,
                        label: "标签偏移 " + a,
                        min: -100,
                        max: 100,
                        step: 0.1,
                        onCommit: p
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])), 64))
                    ])
                  ]),
                  e("section", ft, [
                    l[95] || (l[95] = e("h3", null, [
                      b("弹出信息面板 "),
                      e("span", null, "DETAIL PANEL")
                    ], -1)),
                    i(f, {
                      modelValue: t.value.label.style,
                      "onUpdate:modelValue": l[47] || (l[47] = (a) => t.value.label.style = a),
                      label: "面板风格",
                      type: "select",
                      options: [
                        { id: "glass", name: "光学玻璃" },
                        { id: "solid", name: "深色实体" }
                      ],
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    e("label", Lt, [
                      l[91] || (l[91] = b("介绍说明", -1)),
                      Y(e("textarea", {
                        "onUpdate:modelValue": l[48] || (l[48] = (a) => t.value.label.description = a),
                        "aria-label": "弹出面板介绍说明",
                        rows: "3",
                        maxlength: "500",
                        onChange: p
                      }, null, 544), [
                        [W, t.value.label.description]
                      ])
                    ]),
                    e("div", gt, [
                      l[92] || (l[92] = e("span", null, "信息字段", -1)),
                      e("span", null, L(t.value.label.rows.length) + " / 8", 1)
                    ]),
                    (o(!0), d(y, null, S(t.value.label.rows, (a, k) => (o(), d("div", {
                      key: k,
                      class: "ase-data-row"
                    }, [
                      e("div", null, [
                        Y(e("input", {
                          "onUpdate:modelValue": (U) => a.label = U,
                          "aria-label": "信息字段" + (k + 1) + "名称",
                          placeholder: "指标名称",
                          maxlength: "30",
                          onChange: p
                        }, null, 40, Vt), [
                          [W, a.label]
                        ]),
                        e("button", {
                          "aria-label": "删除信息字段" + (k + 1),
                          onClick: (U) => {
                            t.value.label.rows.splice(k, 1), p();
                          }
                        }, [
                          i(u(Ae), { size: 11 })
                        ], 8, Mt)
                      ]),
                      e("div", null, [
                        Y(e("input", {
                          "onUpdate:modelValue": (U) => a.value = U,
                          "aria-label": "信息字段" + (k + 1) + "数值",
                          placeholder: "数值或文字",
                          maxlength: "100",
                          onChange: p
                        }, null, 40, Ct), [
                          [W, a.value]
                        ]),
                        Y(e("input", {
                          "onUpdate:modelValue": (U) => a.unit = U,
                          "aria-label": "信息字段" + (k + 1) + "单位",
                          placeholder: "单位",
                          maxlength: "16",
                          onChange: p
                        }, null, 40, ct), [
                          [W, a.unit]
                        ])
                      ])
                    ]))), 128)),
                    e("button", {
                      class: "ase-add-field",
                      disabled: t.value.label.rows.length >= 8,
                      onClick: l[49] || (l[49] = (a) => {
                        t.value.label.rows.push({ label: "新指标", value: "—", unit: "" }), p();
                      })
                    }, [
                      i(u(le), { size: 12 }),
                      l[93] || (l[93] = b("添加信息字段", -1))
                    ], 8, xt),
                    i(f, {
                      modelValue: t.value.label.link,
                      "onUpdate:modelValue": l[50] || (l[50] = (a) => t.value.label.link = a),
                      label: "详情链接（可选）",
                      type: "text",
                      onCommit: p
                    }, null, 8, ["modelValue"]),
                    t.value.label.link ? (o(), w(f, {
                      key: 0,
                      modelValue: t.value.label.linkText,
                      "onUpdate:modelValue": l[51] || (l[51] = (a) => t.value.label.linkText = a),
                      label: "链接按钮文字",
                      type: "text",
                      onCommit: p
                    }, null, 8, ["modelValue"])) : z("", !0),
                    l[96] || (l[96] = e("p", { class: "ase-field-note" }, " 支持 HTTP / HTTPS 链接。点击「交互预览」后，再点击标签查看效果。 ", -1)),
                    e("button", {
                      class: "ase-test-label",
                      onClick: l[52] || (l[52] = (a) => {
                        c.value = !0, j.value = !1, ze(() => I("点击场景中的标签，预览信息面板"));
                      })
                    }, [
                      i(u(ve), { size: 13 }),
                      l[94] || (l[94] = b("预览标签交互 ", -1))
                    ])
                  ])
                ], 64))
              ], 8, nt)
            ]))
          ], 64)) : (o(), d("div", zt, [
            i(u(Oe), {
              size: 33,
              "stroke-width": 1.2
            }),
            l[98] || (l[98] = tl("<h3>选中一个对象</h3><p>在画面或对象列表中选择模型，调整位置、材质与交互信息。</p><div><span>移动 / 旋转 / 缩放</span><kbd>W</kbd><kbd>E</kbd><kbd>R</kbd></div><div><span>聚焦选中对象</span><kbd>F</kbd></div><div><span>复制 / 撤销</span><kbd>⌘D</kbd><kbd>⌘Z</kbd></div>", 5)),
            e("button", {
              onClick: l[53] || (l[53] = (a) => {
                j.value = !0, O.value = !1, c.value = !1;
              })
            }, [
              i(u(te), { size: 14 }),
              l[97] || (l[97] = b("放置交互标签 ", -1))
            ])
          ])),
          e("footer", $t, [
            l[99] || (l[99] = e("span", null, null, -1)),
            b(L(c.value ? "预览中的数据来自当前配置" : "应用后随项目自动保存，可继续编辑"), 1)
          ])
        ]),
        e("input", {
          ref_key: "uploadInput",
          ref: C,
          type: "file",
          multiple: "",
          accept: ".glb,.gltf",
          hidden: "",
          onChange: Fe
        }, null, 544)
      ], 544)
    ]));
  }
};
export {
  At as default
};
