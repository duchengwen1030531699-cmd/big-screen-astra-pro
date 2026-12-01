import { ref as M, computed as W, watch as Se, onBeforeUnmount as Vn, toRaw as Hn, onMounted as rl, openBlock as r, createElementBlock as u, createElementVNode as n, Fragment as j, renderList as G, normalizeStyle as be, toDisplayString as k, withModifiers as ge, normalizeClass as se, createVNode as d, withCtx as yn, createCommentVNode as w, createTextVNode as V, nextTick as Ct, unref as a, createBlock as X, resolveDynamicComponent as xe, withDirectives as ye, vModelText as Ce, defineAsyncComponent as At, shallowRef as Ol, renderSlot as nn, withKeys as xt, vShow as Rn, Transition as Hl, vModelSelect as Rl, defineComponent as Bl, h as ql } from "vue";
import { _ as Jl, b as dl, r as ul, H as Fl, d as Ht, h as Gl, i as Kl, e as Wl, f as Xl, a as Bn } from "./ScreenPlayer-Bw5lWU4C.js";
import { K as ml, L as Ne, f as cn, y as yt, P as ct, n as Yl, b as Zl, k as fn, aj as Ql, af as pl, E as Ue, F as _l, G as eo, B as to, H as $n, $ as ln, _ as qn, Y as vl, h as Mn, e as on, I as st, ah as Me, d as no, a2 as Xe, ae as gn, v as bn, w as lo, D as oo, a as ao, q as io, ag as Jn } from "./context-DoCWroS7.js";
import { m as Rt, c as so, r as an, l as ro, u as sn, t as Tt, s as uo } from "./ui-themes-IJz7m062.js";
import { c as P, a as rn, l as mo, X as Bt, A as We } from "./geography-BWtv032C.js";
import { l as po, b as vo, n as Fn, p as yo } from "./component-loader-DghWXccx.js";
const co = P("AlignCenterIcon", [
  ["path", { d: "M17 12H7", key: "16if0g" }],
  ["path", { d: "M19 18H5", key: "18s9l3" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const fo = P("AlignEndVerticalIcon", [
  ["rect", { width: "16", height: "6", x: "2", y: "4", rx: "2", key: "10wcwx" }],
  ["rect", { width: "9", height: "6", x: "9", y: "14", rx: "2", key: "4p5bwg" }],
  ["path", { d: "M22 22V2", key: "12ipfv" }]
]);
const Gn = P("AlignLeftIcon", [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const go = P("AlignRightIcon", [
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M21 18H7", key: "1ygte8" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const bo = P("AlignStartVerticalIcon", [
  ["rect", { width: "9", height: "6", x: "6", y: "14", rx: "2", key: "lpm2y7" }],
  ["rect", { width: "16", height: "6", x: "6", y: "4", rx: "2", key: "rdj6ps" }],
  ["path", { d: "M2 2v20", key: "1ivd8o" }]
]);
const wo = P("AlignVerticalJustifyCenterIcon", [
  ["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2", key: "1i8z2d" }],
  ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2", key: "ypihtt" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
const ko = P("ArrowDownToLineIcon", [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
]);
const ho = P("ArrowDownIcon", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const xo = P("ArrowUpToLineIcon", [
  ["path", { d: "M5 3h14", key: "7usisc" }],
  ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
  ["path", { d: "M12 7v14", key: "1akyts" }]
]);
const Co = P("ArrowUpIcon", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const dn = P("BlocksIcon", [
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  [
    "path",
    {
      d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
      key: "1fpvtg"
    }
  ]
]);
const Dt = P("BoxIcon", [
  [
    "path",
    {
      d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
      key: "hh9hay"
    }
  ],
  ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
  ["path", { d: "M12 22V12", key: "d0xqtd" }]
]);
const Vo = P("CheckCheckIcon", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const qt = P("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const un = P("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const Kn = P("ChevronLeftIcon", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const $t = P("ChevronRightIcon", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const $o = P("CircleAlertIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
const yl = P("CircleCheckIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Mo = P("CircleHelpIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const So = P("CloudUploadIcon", [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
]);
const jo = P("CloudIcon", [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
]);
const Uo = P("CodeXmlIcon", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
]);
const Nt = P("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const wn = P("DatabaseIcon", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
const kn = P("DownloadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const Lo = P("EarthIcon", [
  ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
  [
    "path",
    {
      d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
      key: "1tzkfa"
    }
  ],
  ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", key: "14pb5j" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
]);
const zo = P("EllipsisIcon", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
const mn = P("ExternalLinkIcon", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const Io = P("EyeOffIcon", [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
]);
const Wn = P("EyeIcon", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const Xn = P("FileJsonIcon", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "1oajmo" }
  ],
  [
    "path",
    { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "mpwhp6" }
  ]
]);
const Yn = P("FolderOpenIcon", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Eo = P("Grid2x2Icon", [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
]);
const Po = P("GroupIcon", [
  ["path", { d: "M3 7V5c0-1.1.9-2 2-2h2", key: "adw53z" }],
  ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2", key: "an4l38" }],
  ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2", key: "144t0e" }],
  ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2", key: "rtnfgi" }],
  ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1", key: "1eyiv7" }],
  ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1", key: "1qlmkx" }]
]);
const Ao = P("HandIcon", [
  ["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2", key: "1fvzgz" }],
  ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2", key: "1kc0my" }],
  ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8", key: "10h0bg" }],
  [
    "path",
    {
      d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
      key: "1s1gnw"
    }
  ]
]);
const pn = P("HistoryIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
const To = P("ImageIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
const Do = P("InfoIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
]);
const Zn = P("KeyboardIcon", [
  ["path", { d: "M10 8h.01", key: "1r9ogq" }],
  ["path", { d: "M12 12h.01", key: "1mp3jc" }],
  ["path", { d: "M14 8h.01", key: "1primd" }],
  ["path", { d: "M16 12h.01", key: "1l6xoz" }],
  ["path", { d: "M18 8h.01", key: "emo2bl" }],
  ["path", { d: "M6 8h.01", key: "x9i8wu" }],
  ["path", { d: "M7 16h10", key: "wp8him" }],
  ["path", { d: "M8 12h.01", key: "czm47f" }],
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }]
]);
const No = P("LayersIcon", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
]);
const Qn = P("LayoutTemplateIcon", [
  ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
  ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
  ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
]);
const _n = P("LoaderCircleIcon", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Oo = P("LockOpenIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
]);
const el = P("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
const Ho = P("LogInIcon", [
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
  ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
  ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }]
]);
const Ro = P("MagnetIcon", [
  [
    "path",
    {
      d: "m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15",
      key: "1i3lhw"
    }
  ],
  ["path", { d: "m5 8 4 4", key: "j6kj7e" }],
  ["path", { d: "m12 15 4 4", key: "lnac28" }]
]);
const tl = P("Maximize2Icon", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const Bo = P("Minimize2Icon", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const nl = P("MonitorIcon", [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
]);
const qo = P("MousePointer2Icon", [
  [
    "path",
    {
      d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
      key: "edeuup"
    }
  ]
]);
const Jo = P("MoveHorizontalIcon", [
  ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }]
]);
const Fo = P("MoveVerticalIcon", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m8 18 4 4 4-4", key: "bh5tu3" }],
  ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }]
]);
const Go = P("PaintbrushIcon", [
  ["path", { d: "m14.622 17.897-10.68-2.913", key: "vj2p1u" }],
  [
    "path",
    {
      d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
      key: "18tc5c"
    }
  ],
  [
    "path",
    {
      d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
      key: "ytzfxy"
    }
  ]
]);
const Ko = P("PaletteIcon", [
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  [
    "path",
    {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }
  ]
]);
const ll = P("PanelLeftIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
const Wo = P("PanelRightIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const hn = P("PanelTopIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }]
]);
const ol = P("PauseIcon", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
const Xo = P("PencilIcon", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Jt = P("PlayIcon", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
const Ye = P("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Yo = P("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
const Zo = P("RotateCcwIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Qo = P("SaveIcon", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);
const _o = P("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
const ea = P("Settings2Icon", [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const ta = P("ShapesIcon", [
  [
    "path",
    {
      d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",
      key: "1bo67w"
    }
  ],
  ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1", key: "1bkyp8" }],
  ["circle", { cx: "17.5", cy: "17.5", r: "3.5", key: "w3z12y" }]
]);
const vn = P("Share2Icon", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
const na = P("ShieldCheckIcon", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const la = P("SlidersHorizontalIcon", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);
const al = P("SparklesIcon", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
const ft = P("Trash2Icon", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const oa = P("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const aa = P("UngroupIcon", [
  ["rect", { width: "8", height: "6", x: "5", y: "4", rx: "1", key: "nzclkv" }],
  ["rect", { width: "8", height: "6", x: "11", y: "14", rx: "1", key: "4tytwb" }]
]);
const Mt = P("UploadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
const ia = P("VideoIcon", [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
]);
const il = P("WorkflowIcon", [
  ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
  ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
  ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
]);
function sa(l = {}) {
  const O = ml({ storage: l.storage, registry: l.registry }), m = O.storage, i = O.registry, y = M(
    /** @type {AstraProject} */
    l.initialProject ? Ne(JSON.parse(JSON.stringify(l.initialProject)), { registry: i }) : Rt()
  ), g = M(
    /** @type {string[]} */
    []
  ), R = M(!1), I = M(!0), v = M(!1), h = M(
    /** @type {Record<string, string>} */
    {}
  ), B = M(
    /** @type {any[]} */
    []
  ), J = M(
    /** @type {any[]} */
    []
  ), D = M(
    /** @type {any[]} */
    []
  ), x = M("正在恢复项目"), A = M(""), K = M(0), F = M(0), N = so();
  let de, me, ue = !1, we = 0;
  const Le = (b, S = "更新画布") => typeof b == "string" && b.trim() ? b : S;
  function je() {
    R.value && (x.value = "正在保存…", clearTimeout(de), de = setTimeout($e, 650));
  }
  const te = () => JSON.parse(JSON.stringify(Hn(y.value))), Z = W(
    () => y.value.nodes.filter((b) => g.value.includes(b.id))
  ), Ve = W(() => Z.value.length === 1 ? Z.value[0] : null), Ee = W(() => cn(Z.value));
  function ne(b) {
    A.value = b, clearTimeout(me), me = setTimeout(() => A.value = "", 3200);
  }
  function le(b = "更新画布") {
    const S = N.record(y.value, Le(b));
    return S && (F.value += 1), S;
  }
  function Oe(b = "批量操作") {
    N.beginTransaction(Le(b, "批量操作")), F.value += 1;
  }
  function ce(b) {
    const S = typeof b == "string" && b.trim() ? b : void 0, L = N.commitTransaction(y.value, S);
    return F.value += 1, L && (l.onChange?.(te()), je()), L;
  }
  function ze() {
    N.cancelTransaction(), F.value += 1;
  }
  function Ze() {
    const b = N.undo();
    if (!b) return;
    F.value += 1;
    const S = JSON.stringify(y.value.assets);
    y.value = b, S !== JSON.stringify(y.value.assets) && ie().catch(() => ne("素材恢复失败，请重新打开项目")), g.value = g.value.filter(
      (L) => y.value.nodes.some((H) => H.id === L)
    );
  }
  function nt() {
    const b = N.redo();
    if (!b) return;
    F.value += 1;
    const S = JSON.stringify(y.value.assets);
    y.value = b, S !== JSON.stringify(y.value.assets) && ie().catch(() => ne("素材恢复失败，请重新打开项目")), g.value = g.value.filter(
      (L) => y.value.nodes.some((H) => H.id === L)
    );
  }
  async function lt() {
    let b = !1;
    try {
      if (l.initialProject)
        y.value = Ne(JSON.parse(JSON.stringify(l.initialProject)), {
          registry: i
        }), b = !0;
      else if (l.autoHydrate !== !1) {
        const Y = await m.getActiveProjectId?.(), oe = Y ? await m.getProject(Y) : null;
        oe && (y.value = Ne(oe, { registry: i }), b = !0);
      }
      const [S, L, H] = await Promise.all([
        m.listAssets().catch(() => []),
        m.listProjects().catch(() => []),
        m.listSnapshots(y.value.id).catch(() => [])
      ]);
      B.value = S, await ie(), J.value = [...L].sort((Y, oe) => (oe.updatedAt || 0) - (Y.updatedAt || 0)), D.value = H.filter((Y) => Y.projectId === y.value.id).sort((Y, oe) => (oe.createdAt || 0) - (Y.createdAt || 0)), x.value = b ? "已恢复上次设计" : "所有修改自动保存";
    } catch {
      ne("本机存储不可用，请及时导出配置"), x.value = "存储不可用";
    }
    R.value = !0, le();
  }
  async function ie() {
    const b = ++we, S = await m.resolveAssets(y.value.assets);
    if (ue || b !== we) {
      yt(S);
      return;
    }
    const L = h.value;
    h.value = S, yt(L);
  }
  async function $e() {
    if (R.value)
      try {
        const b = { ...te(), updatedAt: Date.now() };
        await m.saveProject(b), await m.setActiveProjectId?.(y.value.id), await l.onSave?.(b), x.value = "已保存到本机";
      } catch {
        x.value = "保存失败，请导出备份";
      }
  }
  Se(
    y,
    () => {
      K.value++, !(!R.value || N.inTransaction()) && (l.onChange?.(te()), je());
    },
    { deep: !0 }
  );
  function qe(b, S = !1) {
    if (b.locked) return;
    const L = b.group ? y.value.nodes.filter((H) => H.group === b.group && !H.locked).map((H) => H.id) : [b.id];
    if (S) {
      const H = L.every((Y) => g.value.includes(Y));
      g.value = H ? g.value.filter((Y) => !L.includes(Y)) : [.../* @__PURE__ */ new Set([...g.value, ...L])];
    } else g.value.includes(b.id) || (g.value = L);
  }
  function Pe(b, S) {
    const L = fn(
      b,
      {
        x: S?.x ?? Math.round((y.value.width - 400) / 2),
        y: S?.y ?? Math.round((y.value.height - 300) / 2)
      },
      i
    );
    return b === "header" && (L.x = 0, L.y = 0, L.w = y.value.width), y.value.nodes.push(L), g.value = [L.id], le(), ne("已添加" + L.name), L;
  }
  function He() {
    const b = g.value.filter(
      (S) => !y.value.nodes.find((L) => L.id === S)?.locked
    );
    y.value.nodes = y.value.nodes.filter((S) => !b.includes(S.id)), g.value = [], le();
  }
  function Qe() {
    if (!Z.value.length) return;
    const b = /* @__PURE__ */ new Map(), S = Z.value.map((L) => {
      const H = JSON.parse(JSON.stringify(L));
      return H.id = ct(), H.x += 24, H.y += 24, H.name += " 副本", H.group && (b.has(H.group) || b.set(H.group, ct()), H.group = b.get(H.group)), H;
    });
    y.value.nodes.push(...S), g.value = S.map((L) => L.id), le();
  }
  function Je() {
    if (Z.value.length < 2) {
      ne("选择两个或更多组件后可组合");
      return;
    }
    const b = ct();
    Z.value.forEach((S) => S.group = b), le(), ne("已组合，双击组件可单独选择");
  }
  function Ae() {
    Z.value.forEach((b) => b.group = null), le();
  }
  function Fe(b) {
    const S = new Set(g.value), L = y.value.nodes;
    if (b === "front")
      y.value.nodes = [
        ...L.filter((H) => !S.has(H.id)),
        ...L.filter((H) => S.has(H.id))
      ];
    else if (b === "back")
      y.value.nodes = [
        ...L.filter((H) => S.has(H.id)),
        ...L.filter((H) => !S.has(H.id))
      ];
    else {
      const H = L.map((Y, oe) => S.has(Y.id) ? oe : -1).filter((Y) => Y >= 0);
      b === "up" && H.reverse();
      for (const Y of H) {
        const oe = b === "up" ? Y + 1 : Y - 1;
        oe >= 0 && oe < L.length && !S.has(L[oe].id) && ([L[Y], L[oe]] = [L[oe], L[Y]]);
      }
    }
    le();
  }
  function Re(b, S) {
    if (!b || !S || b === S) return;
    const L = [...y.value.nodes], H = L.findIndex((gt) => gt.id === b), Y = L.findIndex((gt) => gt.id === S);
    if (H < 0 || Y < 0) return;
    const [oe] = L.splice(H, 1);
    L.splice(Y, 0, oe), y.value.nodes = L, le("调整图层顺序");
  }
  function U(b) {
    Zl(
      Z.value.filter((S) => !S.locked),
      b,
      y.value
    ), le();
  }
  function z(b) {
    if (Z.value.length < 3) {
      ne("等间距排列需要选择至少三个组件");
      return;
    }
    Yl(
      Z.value.filter((S) => !S.locked),
      b
    ), le();
  }
  async function T(b, S) {
    if (S !== K.value) throw Error("原稿已经更新，请基于最新画布重新生成");
    const L = Ne(JSON.parse(JSON.stringify(b)), { registry: i }), H = await m.resolveAssets(L.assets);
    if (await $e(), ue || S !== K.value)
      throw yt(H), Error("准备应用期间原稿已更新，请保留手动修改后重试");
    le(), we++;
    const Y = h.value;
    return y.value = L, h.value = H, g.value = [], le(), yt(Y), await $e(), x.value === "保存失败，请导出备份" && ne("已应用，本机保存失败，请导出项目备份"), L;
  }
  async function f(b, { savePrevious: S = !0 } = {}) {
    S && await $e(), y.value = Ne(b, { registry: i }), g.value = [], N.reset(y.value, "切换项目"), F.value += 1, await ie(), D.value = (await m.listSnapshots(y.value.id).catch(() => [])).filter((L) => L.projectId === y.value.id).sort((L, H) => (H.createdAt || 0) - (L.createdAt || 0)), S && await $e(), J.value = (await m.listProjects().catch(() => [])).sort(
      (L, H) => (H.updatedAt || 0) - (L.updatedAt || 0)
    );
  }
  async function e(b) {
    await f(Rt(b)), ne("模板已创建，原项目已保存");
  }
  async function t(b) {
    const S = Ne(JSON.parse(JSON.stringify(b)), { registry: i });
    S.id = ct(), S.name = ((S.name || "未命名大屏") + " 副本").slice(0, 80), S.updatedAt = Date.now(), await m.saveProject(S), await f(S), ne("已复制项目「" + S.name + "」");
  }
  async function C(b) {
    if (!b) return;
    await m.deleteProject(b);
    const S = await m.listSnapshots(b).catch(() => []);
    for (const H of S)
      H.projectId === b && await m.deleteSnapshot(H.id);
    const L = (await m.listProjects().catch(() => [])).filter((H) => H.id !== b).sort((H, Y) => (Y.updatedAt || 0) - (H.updatedAt || 0));
    if (y.value.id === b) {
      const H = Ne(L.length ? L[0] : Rt("blank"), {
        registry: i
      });
      y.value = H, g.value = [], N.reset(y.value, "切换项目"), F.value += 1, await ie(), D.value = (await m.listSnapshots(y.value.id).catch(() => [])).filter((Y) => Y.projectId === y.value.id).sort((Y, oe) => (oe.createdAt || 0) - (Y.createdAt || 0)), await $e(), J.value = (await m.listProjects().catch(() => [])).sort(
        (Y, oe) => (oe.updatedAt || 0) - (Y.updatedAt || 0)
      );
    } else
      J.value = L;
    ne("已删除本地项目");
  }
  async function E(b) {
    const S = typeof b == "string" ? b.trim().slice(0, 60) : "", L = {
      id: ct(),
      projectId: y.value.id,
      name: S || "设计快照 " + (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      createdAt: Date.now(),
      project: te()
    };
    return await m.saveSnapshot(L), D.value.unshift(L), ne("快照已保存到本机"), L;
  }
  async function q(b, S) {
    const L = String(S || "").trim().slice(0, 60);
    if (!L) {
      ne("快照名称不能为空");
      return;
    }
    const H = D.value.find((oe) => oe.id === b);
    if (!H) return;
    const Y = { ...JSON.parse(JSON.stringify(Hn(H))), name: L };
    await m.saveSnapshot(Y), H.name = L, ne("快照已重命名");
  }
  async function Q(b) {
    await m.deleteSnapshot(b), D.value = D.value.filter((S) => S.id !== b), ne("快照已删除");
  }
  async function _(b) {
    if (b?.id) {
      if (!y.value.assets.some((S) => S.id === b.id)) {
        const { blob: S, ...L } = b;
        y.value.assets.push(L);
      }
      y.value.background.assetId = b.id, await ie(), le("设置画布背景"), ne("已设为画布背景，支持撤销");
    }
  }
  function pe() {
    !y.value.background.assetId && !y.value.background.image || (y.value.background.assetId = "", y.value.background.image = "", le("清除画布背景"), ne("已清除画布背景图"));
  }
  async function Be(b) {
    y.value = Ne(b.project, { registry: i }), g.value = [], le(), await ie(), ne("已恢复快照，可撤销");
  }
  async function ke(b) {
    const S = [];
    for (const L of b) {
      const H = await m.uploadAsset(L);
      B.value.unshift(H), S.push(H);
      const { blob: Y, ...oe } = H;
      y.value.assets.push(oe);
    }
    return await ie(), le(), ne("素材已加入本机素材库"), S;
  }
  async function he(b) {
    if (!y.value.assets.some((S) => S.id === b.id)) {
      const { blob: S, ...L } = b;
      y.value.assets.push(L), await ie();
    }
  }
  function _e(b) {
    if (!y.value.assets.some((L) => L.id === b.id)) {
      const { blob: L, ...H } = b;
      y.value.assets.push(H), ie();
    }
    const S = Pe(
      b.type === "model" ? "model" : b.type === "video" ? "video" : b.type === "svg" ? "svg" : "image"
    );
    S.props.assetId = b.id, S.name = b.name, le();
  }
  async function rt(b) {
    if (y.value.nodes.some(
      (S) => S.props.assetId === b.id || S.props.sceneObjects?.some((L) => L.assetId === b.id)
    ) || y.value.background.assetId === b.id) {
      ne("素材正在当前大屏中使用，请先解除引用");
      return;
    }
    await m.deleteAsset(b.id), B.value = B.value.filter((S) => S.id !== b.id), y.value.assets = y.value.assets.filter((S) => S.id !== b.id), await ie(), le();
  }
  return Vn(() => {
    ue = !0, clearTimeout(de), clearTimeout(me), yt(h.value);
  }), lt(), {
    project: y,
    revision: K,
    commitAgentDraft: T,
    selectedIds: g,
    selected: Z,
    selection: Ve,
    selectionBounds: Ee,
    ready: R,
    playing: I,
    preview: v,
    assetUrls: h,
    libraryAssets: B,
    projects: J,
    snapshots: D,
    saveStatus: x,
    toast: A,
    notify: ne,
    record: le,
    beginTransaction: Oe,
    commitTransaction: ce,
    cancelTransaction: ze,
    inTransaction: W(() => (F.value, N.inTransaction())),
    undo: Ze,
    redo: nt,
    canUndo: W(() => (F.value, N.canUndo())),
    canRedo: W(() => (F.value, N.canRedo())),
    historySize: W(() => (F.value, N.size())),
    historyBytes: W(() => (F.value, N.totalBytes())),
    historyLabel: W(() => (F.value, N.currentLabel())),
    select: qe,
    add: Pe,
    remove: He,
    duplicate: Qe,
    group: Je,
    ungroup: Ae,
    reorder: Fe,
    moveLayer: Re,
    align: U,
    distribute: z,
    applyTemplate: e,
    setProject: f,
    duplicateProject: t,
    deleteProject: C,
    snapshot: E,
    renameSnapshot: q,
    deleteSnapshot: Q,
    setBackgroundAsset: _,
    clearBackgroundImage: pe,
    restoreSnapshot: Be,
    addAssets: ke,
    includeAsset: he,
    useAsset: _e,
    deleteAsset: rt,
    save: $e,
    raw: te
  };
}
async function ra(l) {
  const O = new Uint8Array(await l.arrayBuffer()), m = new DataView(O.buffer), i = new TextDecoder(), y = /* @__PURE__ */ new Map();
  if (O.length > 160 * 1024 * 1024) throw Error("项目包最大 160 MB");
  let g = 0;
  for (; g + 30 <= O.length && m.getUint32(g, !0) === 67324752; ) {
    const I = m.getUint16(g + 8, !0), v = m.getUint32(g + 18, !0), h = m.getUint16(g + 26, !0), B = m.getUint16(g + 28, !0), J = i.decode(O.slice(g + 30, g + 30 + h)), D = g + 30 + h + B;
    if (I !== 0) throw Error("请使用 Astra Studio 导出的原始项目包");
    if (v > 50 * 1024 * 1024 || D + v > O.length || y.size > 501)
      throw Error("项目包数据不完整或过大");
    y.set(J, O.slice(D, D + v)), g = D + v;
  }
  if (!y.has("screen.astra.json")) throw Error("项目包内缺少 screen.astra.json");
  const R = Ne(JSON.parse(i.decode(y.get("screen.astra.json"))));
  for (const I of R.assets) {
    const v = [...y.entries()].find(([h]) => h.startsWith("assets/" + I.id + "-"));
    if (v) {
      let h = new Blob([v[1]], { type: I.mime });
      I.type === "svg" && (h = new Blob([Ql(await h.text())], { type: "image/svg+xml" })), await pl("assets", { ...I, cloud: !1, url: "", blob: h }), I.cloud = !1, I.url = "";
    }
  }
  return R;
}
const da = `<script setup>
import { sitePath } from '../paths.js';

import { useId, computed } from 'vue';
import { trimLinePaths } from './pathTrimming';
import { effectSegments, segmentDash, segmentStyle, rippleNodes, lineRadius } from './lineEffects';
const props = defineProps({
  config: { type: Object, required: true },
  playing: { type: Boolean, default: true },
  resolvedPaths: { type: Array, default: null },
});
const uid = 'hdr-' + useId().replace(/[^a-z0-9]/gi, '');
const layers = computed(() =>
  (props.resolvedPaths || trimLinePaths(props.config.lines, lineRadius)).map(({ line, paths }) => ({
    line,
    segments: effectSegments(line),
    paths: paths.filter((p) => p.d).map((path) => ({ ...path, nodes: rippleNodes(path.points) })),
  }))
);
<\/script>
<template>
  <svg
    class="header-composition"
    :viewBox="\`0 0 1600 \${config.height}\`"
    :style="{ aspectRatio: \`1600 / \${config.height}\` }"
    :preserveAspectRatio="
      config.fit === 'contain'
        ? 'xMidYMid meet'
        : config.fit === 'cover'
          ? 'xMidYMid slice'
          : 'none'
    "
    role="img"
    :aria-label="config.title"
    :class="{ 'header-paused': !playing }"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient :id="uid + '-title'" x1="0" y1="0" x2="1" y2="1">
        <stop :stop-color="config.titleColor" />
        <stop offset="1" :stop-color="config.titleGradientTo || config.titleColor" />
      </linearGradient>
      <filter
        v-for="l in config.lines"
        :id="uid + l.id"
        :key="l.id"
        filterUnits="userSpaceOnUse"
        x="-100"
        y="-100"
        width="1800"
        :height="config.height + 200"
        color-interpolation-filters="sRGB"
      >
        <feGaussianBlur :stdDeviation="l.glow / 2" />
      </filter>
    </defs>
    <rect
      width="1600"
      :height="config.height"
      :fill="config.bgColor"
      :opacity="config.bgOpacity ?? 1"
    />
    <svg
      width="1600"
      :height="config.height"
      :viewBox="\`\${config.background.crop.x} \${config.background.crop.y} \${config.background.crop.w} \${config.background.crop.h}\`"
      preserveAspectRatio="none"
    >
      <image
        :href="sitePath(config.background.url)"
        :width="config.background.width"
        :height="config.background.height"
        preserveAspectRatio="none"
        :opacity="config.background.opacity"
        :style="{ filter: config.background.filter || 'none' }"
      />
    </svg>
    <g
      v-for="{ line: l, segments, paths } in layers"
      :key="l.id"
      :stroke="l.color"
      fill="none"
      stroke-linecap="round"
      :opacity="l.opacity"
      :class="{ 'header-spectrum': l.effect === 'neon' }"
      :style="{ '--duration': l.duration + 's' }"
      :data-effect="l.effect"
    >
      <g v-for="(path, i) in paths" :key="i">
        <path :d="path.d" :stroke-width="l.width * 0.5" opacity=".16" />
        <path
          v-if="l.effect === 'trail' && l.glow > 0"
          :d="path.d"
          pathLength="1000"
          :stroke-width="l.width * 2.2"
          :filter="\`url(#\${uid + l.id})\`"
          opacity=".2"
          :stroke-dasharray="segmentDash(segments[0])"
          :style="segmentStyle(l, segments[0])"
          class="header-motion-travel"
        />
        <g
          v-for="(s, j) in segments"
          :key="l.effect + '-' + j"
          :transform="s.shift ? \`translate(0 \${s.shift * l.width})\` : undefined"
          :opacity="s.opacity"
        >
          <path
            v-if="l.glow > 0 && l.effect !== 'trail'"
            :d="path.d"
            pathLength="1000"
            :stroke-width="l.width * s.width * 2.5"
            :filter="\`url(#\${uid + l.id})\`"
            opacity=".55"
            :stroke-dasharray="segmentDash(s)"
            :style="segmentStyle(l, s)"
            :class="'header-motion-' + s.motion"
          />
          <path
            :d="path.d"
            pathLength="1000"
            :stroke="s.white ? '#f1fcff' : undefined"
            :stroke-width="l.width * s.width"
            :stroke-dasharray="segmentDash(s)"
            :style="segmentStyle(l, s)"
            :class="'header-motion-' + s.motion"
          />
        </g>
        <g v-if="l.effect === 'ripple'" :style="{ '--duration': l.duration + 's' }">
          <g v-for="(p, j) in path.nodes" :key="j" :transform="\`translate(\${p.x} \${p.y})\`">
            <circle
              class="header-node-ripple"
              r="5"
              :stroke-width="l.width * 0.65"
              :style="{ animationDelay: -((j * l.duration) / 3) + 's' }"
            />
            <circle r="2" fill="currentColor" :style="{ color: l.color }" stroke="none" />
          </g>
        </g>
      </g>
    </g>
    <g
      text-anchor="middle"
      :font-family="config.fontFamily || 'sans-serif'"
      :style="{
        filter: config.textGlow
          ? \`drop-shadow(0 0 \${config.textGlow}px \${config.titleColor})\`
          : undefined,
      }"
    >
      <text
        :x="config.titleX"
        :y="config.titleY"
        :fill="config.titleGradient ? \`url(#\${uid}-title)\` : config.titleColor"
        :font-size="config.fontSize"
        :letter-spacing="config.letterSpacing"
        :font-weight="config.fontWeight || 600"
        style="paint-order: stroke; stroke: #06121e33; stroke-width: 1px"
      >
        {{ config.title }}
      </text>
      <text
        :x="config.titleX"
        :y="config.titleY + (config.subtitleOffset ?? 31)"
        :fill="config.accent"
        :font-size="config.subtitleSize"
        :letter-spacing="config.subtitleSpacing"
        :opacity="config.subtitleOpacity ?? 0.68"
      >
        {{ config.subtitle }}
      </text>
    </g>
  </svg>
</template>
<style scoped>
.header-composition {
  display: block;
  width: 100%;
  height: auto;
  overflow: hidden;
}
.header-motion-travel {
  animation: header-travel var(--duration) linear infinite;
}
.header-motion-converge {
  animation: header-converge var(--duration) ease-in-out infinite;
}
.header-motion-breathe {
  animation: header-breathe var(--duration) ease-in-out infinite;
}
.header-motion-flicker {
  animation: header-flicker 1.4s steps(1) infinite;
}
.header-motion-spark {
  animation:
    header-travel var(--duration) linear infinite,
    header-flicker 0.65s steps(1) infinite;
}
.header-spectrum {
  animation: header-spectrum var(--duration) linear infinite;
}
.header-node-ripple {
  animation: header-node-ripple var(--duration) ease-out infinite;
  transform-origin: 0 0;
}
.header-paused * {
  animation-play-state: paused !important;
}
@keyframes header-travel {
  from {
    stroke-dashoffset: var(--offset-start);
  }
  to {
    stroke-dashoffset: var(--offset-end);
  }
}
@keyframes header-converge {
  0% {
    stroke-dashoffset: var(--offset-start);
    opacity: 0;
  }
  10%,
  70% {
    opacity: 1;
  }
  100% {
    stroke-dashoffset: var(--offset-end);
    opacity: 0;
  }
}
@keyframes header-breathe {
  0%,
  100% {
    opacity: 0.12;
  }
  50% {
    opacity: 1;
  }
}
@keyframes header-flicker {
  0%,
  15%,
  23%,
  44%,
  53%,
  69%,
  82%,
  100% {
    opacity: 1;
  }
  10%,
  19%,
  38%,
  49%,
  64%,
  77%,
  94% {
    opacity: 0.12;
  }
}
@keyframes header-spectrum {
  from {
    filter: hue-rotate(0deg);
  }
  to {
    filter: hue-rotate(360deg);
  }
}
@keyframes header-node-ripple {
  0% {
    transform: scale(0.5);
    opacity: 0;
  }
  15% {
    opacity: 0.9;
  }
  90%,
  100% {
    transform: scale(4);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .header-composition * {
    animation: none !important;
  }
  .header-motion-travel,
  .header-motion-converge,
  .header-motion-spark {
    stroke-dashoffset: -250px;
  }
  .header-node-ripple {
    opacity: 0.5;
  }
}
</style>
`, ua = `export const WIDTH = 1600;
export function pathData(points, kind = 'line') {
  if (!points?.length) return '';
  const n = (v) => Math.round(v * 100) / 100;
  const start = \`M\${n(points[0].x)} \${n(points[0].y)}\`;
  if (kind !== 'curve' || points.length < 3)
    return (
      start +
      points
        .slice(1)
        .map((p) => \`L\${n(p.x)} \${n(p.y)}\`)
        .join('')
    );
  let d = start;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)],
      b = points[i],
      c = points[i + 1],
      e = points[Math.min(i + 2, points.length - 1)];
    d += \`C\${n(b.x + (c.x - a.x) / 6)} \${n(b.y + (c.y - a.y) / 6)},\${n(c.x - (e.x - b.x) / 6)} \${n(c.y - (e.y - b.y) / 6)},\${n(c.x)} \${n(c.y)}\`;
  }
  return d;
}
export function mirrored(points) {
  return points.map((p) => ({ x: WIDTH - p.x, y: p.y }));
}
`, ma = `import { pathData, mirrored } from './geometry.js';

// Keep source anchors intact. Only the rendered interval is shortened, so moving
// a node away from a crossing immediately restores the original trajectory.
const TRIM_EPS = 0.04,
  FLATNESS = 0.12,
  CELL = 64;
const trimMix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const trimCross = (a, b) => a.x * b.y - a.y * b.x;
const trimSub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
const trimDistance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const trimNumber = (n) => Math.round(n * 100) / 100;

function trimSplit(c, t) {
  const a = trimMix(c[0], c[1], t),
    b = trimMix(c[1], c[2], t),
    d = trimMix(c[2], c[3], t),
    e = trimMix(a, b, t),
    f = trimMix(b, d, t),
    p = trimMix(e, f, t);
  return [
    [c[0], a, e, p],
    [p, f, d, c[3]],
  ];
}
function trimCubics(points, kind) {
  return points.slice(1).map((p, i) => {
    const b = points[i];
    if (kind !== 'curve' || points.length < 3) return [b, p];
    const a = points[Math.max(0, i - 1)],
      e = points[Math.min(points.length - 1, i + 2)];
    return [
      b,
      { x: b.x + (p.x - a.x) / 6, y: b.y + (p.y - a.y) / 6 },
      { x: p.x - (e.x - b.x) / 6, y: p.y - (e.y - b.y) / 6 },
      p,
    ];
  });
}
function trimRoute(points, line) {
  const curves = trimCubics(points, line.kind),
    edges = [],
    anchors = [0];
  let length = 0;
  function edge(a, b, segment, t0, t1) {
    const size = trimDistance(a, b);
    if (size < 1e-8) return;
    edges.push({ a, b, segment, t0, t1, start: length, end: length + size, index: edges.length });
    length += size;
  }
  function flatten(c, segment, t0 = 0, t1 = 1, depth = 0) {
    const chord = trimDistance(c[0], c[3]),
      polygon = trimDistance(c[0], c[1]) + trimDistance(c[1], c[2]) + trimDistance(c[2], c[3]);
    const bend =
      Math.max(
        Math.abs(trimCross(trimSub(c[1], c[0]), trimSub(c[3], c[0]))),
        Math.abs(trimCross(trimSub(c[2], c[0]), trimSub(c[3], c[0])))
      ) / Math.max(chord, 1e-8);
    if (depth >= 12 || (bend <= FLATNESS && polygon - chord <= FLATNESS)) {
      edge(c[0], c[3], segment, t0, t1);
      return;
    }
    const [a, b] = trimSplit(c, 0.5),
      mid = (t0 + t1) / 2;
    flatten(a, segment, t0, mid, depth + 1);
    flatten(b, segment, mid, t1, depth + 1);
  }
  curves.forEach((c, i) => {
    if (c.length === 2) edge(c[0], c[1], i, 0, 1);
    else flatten(c, i);
    anchors.push(length);
  });
  return { points, line, curves, edges, anchors, length, start: 0, end: length };
}
function trimPosition(route, s) {
  if (!route.edges.length) return { point: route.points[0], segment: 0, t: 0 };
  const distance = Math.max(0, Math.min(route.length, s));
  let low = 0,
    high = route.edges.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (route.edges[mid].end < distance) low = mid + 1;
    else high = mid;
  }
  const e = route.edges[low],
    t = e.t0 + ((e.t1 - e.t0) * (distance - e.start)) / (e.end - e.start),
    c = route.curves[e.segment];
  return {
    point: c.length === 2 ? trimMix(c[0], c[1], t) : trimSplit(c, t)[0][3],
    segment: e.segment,
    t,
  };
}
function trimCellKeys(e) {
  const keys = [];
  for (
    let x = Math.floor(Math.min(e.a.x, e.b.x) / CELL);
    x <= Math.floor(Math.max(e.a.x, e.b.x) / CELL);
    x++
  )
    for (
      let y = Math.floor(Math.min(e.a.y, e.b.y) / CELL);
      y <= Math.floor(Math.max(e.a.y, e.b.y) / CELL);
      y++
    )
      keys.push(x + ':' + y);
  return keys;
}
function trimGrid(route) {
  if (route.grid) return route.grid;
  const grid = new Map();
  for (const e of route.edges)
    for (const key of trimCellKeys(e)) {
      if (!grid.has(key)) grid.set(key, []);
      grid.get(key).push(e);
    }
  return (route.grid = grid);
}
function trimContact(a, b) {
  if (
    Math.max(a.a.x, a.b.x) < Math.min(b.a.x, b.b.x) - 1e-7 ||
    Math.max(b.a.x, b.b.x) < Math.min(a.a.x, a.b.x) - 1e-7 ||
    Math.max(a.a.y, a.b.y) < Math.min(b.a.y, b.b.y) - 1e-7 ||
    Math.max(b.a.y, b.b.y) < Math.min(a.a.y, a.b.y) - 1e-7
  )
    return null;
  const r = trimSub(a.b, a.a),
    s = trimSub(b.b, b.a),
    q = trimSub(b.a, a.a),
    den = trimCross(r, s),
    lr = a.end - a.start,
    ls = b.end - b.start;
  if (Math.abs(den) > 1e-8 * lr * ls) {
    const t = trimCross(q, s) / den,
      u = trimCross(q, r) / den;
    if (t < -1e-7 || t > 1 + 1e-7 || u < -1e-7 || u > 1 + 1e-7) return null;
    return {
      a: a.start + Math.max(0, Math.min(1, t)) * lr,
      b: b.start + Math.max(0, Math.min(1, u)) * ls,
      sine: Math.abs(den) / (lr * ls),
    };
  }
  if (Math.abs(trimCross(q, r)) / lr > 1e-5) return null;
  const dot = (v, w) => v.x * w.x + v.y * w.y,
    t0 = dot(q, r) / (lr * lr),
    t1 = t0 + dot(s, r) / (lr * lr),
    lo = Math.max(0, Math.min(t0, t1)),
    hi = Math.min(1, Math.max(t0, t1));
  if ((hi - lo) * lr < TRIM_EPS) return null;
  const at = (t) => {
    const p = trimMix(a.a, a.b, t);
    return b.start + dot(trimSub(p, b.a), s) / ls;
  };
  return { overlap: true, a: a.start + lo * lr, aEnd: a.start + hi * lr, b: at(lo), bEnd: at(hi) };
}
function trimContacts(a, b, self = false) {
  const contacts = [],
    grid = trimGrid(b);
  const active = (edge, route) => {
    const start = Math.max(edge.start, route.start),
      end = Math.min(edge.end, route.end);
    if (end - start < 1e-8) return null;
    return {
      ...edge,
      a: trimMix(edge.a, edge.b, (start - edge.start) / (edge.end - edge.start)),
      b: trimMix(edge.a, edge.b, (end - edge.start) / (edge.end - edge.start)),
      start,
      end,
    };
  };
  for (const original of a.edges) {
    const e = active(original, a);
    if (!e) continue;
    const seen = new Set();
    for (const key of trimCellKeys(e))
      for (const other of grid.get(key) || []) {
        if (seen.has(other.index)) continue;
        seen.add(other.index);
        if (
          (self && other.index <= e.index) ||
          other.end < b.start - TRIM_EPS ||
          other.start > b.end + TRIM_EPS
        )
          continue;
        const retained = active(other, b);
        if (!retained) continue;
        const contact = trimContact(e, retained);
        if (!contact) continue;
        if (!contact.overlap) {
          if (self && other.index === e.index + 1) continue;
          if (
            contact.a <= a.start + TRIM_EPS ||
            contact.a >= a.end - TRIM_EPS ||
            contact.b <= b.start + TRIM_EPS ||
            contact.b >= b.end - TRIM_EPS
          )
            continue;
          // A tangential touch or a corner resting on another line is not an X.
          const before = trimSub(
              trimPosition(a, contact.a - 0.75).point,
              trimPosition(b, contact.b).point
            ),
            after = trimSub(
              trimPosition(a, contact.a + 0.75).point,
              trimPosition(b, contact.b).point
            ),
            tangent = trimSub(
              trimPosition(b, contact.b + 0.75).point,
              trimPosition(b, contact.b - 0.75).point
            );
          if (trimCross(before, tangent) * trimCross(after, tangent) >= -1e-12) continue;
        }
        contacts.push(contact);
      }
  }
  return contacts;
}
function trimSelf(route) {
  const contacts = trimContacts(route, route, true);
  for (const c of contacts) {
    if (c.overlap) {
      route.end = Math.min(route.end, Math.max(0, c.a));
    } else route.end = Math.min(route.end, c.a);
  }
}
function trimMirrors(a, b) {
  const contacts = trimContacts(a, b),
    candidates = contacts.filter((c) => !c.overlap);
  // Several consecutive collinear edges form one overlap. Meet at its midpoint,
  // rather than letting segment subdivision move the symmetric join off-centre.
  const overlaps = contacts.filter((c) => c.overlap).sort((x, y) => x.a - y.a);
  for (let i = 0; i < overlaps.length;) {
    let end = overlaps[i].aEnd,
      j = i + 1;
    while (j < overlaps.length && overlaps[j].a <= end + TRIM_EPS) {
      end = Math.max(end, overlaps[j].aEnd);
      j++;
    }
    const mid = (overlaps[i].a + end) / 2,
      c = overlaps.slice(i, j).find((c) => mid >= c.a - TRIM_EPS && mid <= c.aEnd + TRIM_EPS);
    if (c) candidates.push({ a: mid, b: c.b + ((c.bEnd - c.b) * (mid - c.a)) / (c.aEnd - c.a) });
    i = j;
  }
  const first = candidates
    .filter((c) => c.a >= a.start && c.a <= a.end && c.b >= b.start && c.b <= b.end)
    .sort((x, y) => Math.max(x.a, x.b) - Math.max(y.a, y.b))[0];
  if (first) {
    a.end = Math.min(a.end, first.a);
    b.end = Math.min(b.end, first.b);
  }
}
function trimAgainst(route, obstacles, radiusFor) {
  const contacts = obstacles.flatMap((other) =>
      trimContacts(other, route).map((c) => ({ ...c, other }))
    ),
    overlaps = contacts
      .filter((c) => c.overlap)
      .map((c) => ({ start: Math.min(c.b, c.bEnd), end: Math.max(c.b, c.bEnd) }))
      .sort((a, b) => a.start - b.start);
  // Remove duplicate leading runs, while keeping the branch that leaves them.
  for (const span of overlaps) {
    if (span.end <= route.start + TRIM_EPS) continue;
    if (span.start <= route.start + TRIM_EPS) route.start = Math.min(route.end, span.end);
    else route.end = Math.min(route.end, span.start);
  }
  for (const c of contacts) {
    if (
      c.overlap ||
      c.b <= route.start + TRIM_EPS ||
      c.b >= route.end - TRIM_EPS ||
      c.a < c.other.start ||
      c.a > c.other.end
    )
      continue;
    // Independently traced halves can overshoot their shared tip by a subpixel.
    // Join both tips instead of applying an enormous gap at this shallow angle.
    if (route.end - c.b < 1.5 && c.other.end - c.a < 1.5) {
      route.end = c.b;
      c.other.end = c.a;
      continue;
    }
    const radii = radiusFor(route.line) + radiusFor(c.other.line) + 0.6,
      clearance = radii / Math.max(c.sine, 0.4);
    route.end = Math.max(route.start, Math.min(route.end, c.b - clearance));
  }
}
function trimResult(route) {
  const { points, line, length, start, end } = route,
    trimmed = start > TRIM_EPS || end < length - TRIM_EPS;
  if (end - start < TRIM_EPS) return { d: '', points: [], trimmed: true, start: null, end: null };
  if (!trimmed)
    return {
      d: pathData(points, line.kind),
      points,
      trimmed: false,
      start: points[0],
      end: points.at(-1),
    };
  const from = trimPosition(route, start),
    to = trimPosition(route, end),
    n = trimNumber;
  let d = \`M\${n(from.point.x)} \${n(from.point.y)}\`;
  for (let i = from.segment; i <= to.segment; i++) {
    let c = route.curves[i],
      t0 = i === from.segment ? from.t : 0,
      t1 = i === to.segment ? to.t : 1;
    if (t1 - t0 < 1e-8) continue;
    if (c.length === 2) {
      const p = trimMix(c[0], c[1], t1);
      d += \`L\${n(p.x)} \${n(p.y)}\`;
    } else {
      if (t1 < 1) c = trimSplit(c, t1)[0];
      if (t0 > 0) c = trimSplit(c, t0 / t1)[1];
      d += \`C\${n(c[1].x)} \${n(c[1].y)},\${n(c[2].x)} \${n(c[2].y)},\${n(c[3].x)} \${n(c[3].y)}\`;
    }
  }
  const kept = [
    from.point,
    ...points.filter(
      (_, i) => route.anchors[i] > start + TRIM_EPS && route.anchors[i] < end - TRIM_EPS
    ),
    to.point,
  ];
  return { d, points: kept, trimmed: true, start: from.point, end: to.point };
}

export function trimLinePaths(lines, radiusFor = (l) => (l.width || 1) / 2) {
  const obstacles = [],
    radii = new Map();
  const radiusOf = (line) => {
    if (!radii.has(line)) radii.set(line, radiusFor(line));
    return radii.get(line);
  };
  const layers = lines
    .filter((l) => l.visible !== false)
    .map((line) => {
      const routes = (line.mirror ? [line.points, mirrored(line.points)] : [line.points]).map(
        (points) => trimRoute(points, line)
      );
      routes.forEach(trimSelf);
      if (routes.length === 2) trimMirrors(...routes);
      for (const route of routes) trimAgainst(route, obstacles, radiusOf);
      obstacles.push(...routes.filter((r) => r.end - r.start > TRIM_EPS));
      return { line, routes };
    });
  return layers.map(({ line, routes }) => ({ line, paths: routes.map(trimResult) }));
}
`, pa = `// One catalogue drives the picker, renderer, config validation and exports.
export const lineEffects = [
  {
    id: 'comet',
    name: '彗星流光',
    family: '流光',
    description: '高亮光头沿轨迹匀速巡航',
    width: 1.8,
    duration: 5.5,
    tail: 100,
    glow: 5,
  },
  {
    id: 'trail',
    name: '渐隐拖尾',
    family: '流光',
    description: '柔和渐淡、自然收尖，匀速划过并平滑离场',
    width: 1.7,
    duration: 7.5,
    tail: 250,
    glow: 4,
  },
  {
    id: 'phantom',
    name: '多重幻影',
    family: '幻影',
    description: '三道错位残像与主光轨交叠',
    width: 1.5,
    duration: 6.5,
    tail: 160,
    glow: 4,
  },
  {
    id: 'dot',
    name: '单点巡航',
    family: '光点',
    description: '单颗发光圆点沿线移动',
    width: 2,
    duration: 5,
    tail: 30,
    glow: 7,
  },
  {
    id: 'particles',
    name: '粒子星流',
    family: '光点',
    description: '由小至大的粒子串组成星流',
    width: 1.8,
    duration: 5.5,
    tail: 180,
    glow: 5,
  },
  {
    id: 'beads',
    name: '串珠轨迹',
    family: '光点',
    description: '等距光珠连续流动，节奏均匀',
    width: 1.5,
    duration: 8,
    tail: 100,
    glow: 3,
  },
  {
    id: 'dash',
    name: '数据脉冲',
    family: '脉冲',
    description: '规则短光段持续传送数据',
    width: 1.8,
    duration: 7,
    tail: 100,
    glow: 3,
  },
  {
    id: 'barcode',
    name: '信号编码',
    family: '脉冲',
    description: '长短不一的光段组成编码序列',
    width: 1.6,
    duration: 7,
    tail: 100,
    glow: 2,
  },
  {
    id: 'scan',
    name: '扫描光带',
    family: '流光',
    description: '宽幅柔光带掠过，中心线锐利',
    width: 2.1,
    duration: 7,
    tail: 180,
    glow: 12,
  },
  {
    id: 'dual',
    name: '双向汇流',
    family: '脉冲',
    description: '两端光流相向汇聚于轨迹中点',
    width: 2,
    duration: 5,
    tail: 130,
    glow: 6,
  },
  {
    id: 'ripple',
    name: '节点涟漪',
    family: '光点',
    description: '节点光环呼吸扩散，搭配巡航点',
    width: 1.8,
    duration: 6,
    tail: 100,
    glow: 4,
  },
  {
    id: 'neon',
    name: '霓虹光谱',
    family: '幻影',
    description: '连续光轨在多种霓虹颜色间流转',
    width: 2.3,
    duration: 9,
    tail: 100,
    glow: 8,
  },
  {
    id: 'spark',
    name: '电弧闪烁',
    family: '幻影',
    description: '快速闪动电流与间歇高光交织',
    width: 1.6,
    duration: 4,
    tail: 100,
    glow: 5,
  },
  {
    id: 'pulse',
    name: '呼吸微光',
    family: '脉冲',
    description: '整条光轨缓缓明暗呼吸',
    width: 1.8,
    duration: 4.5,
    tail: 100,
    glow: 5,
  },
  {
    id: 'static',
    name: '静态轮廓',
    family: '静态',
    description: '纯净连续线条，保持稳定发光',
    width: 1.3,
    duration: 5.5,
    tail: 100,
    glow: 3,
  },
];
export const effectIds = lineEffects.map((e) => e.id);
export const tailEffects = ['comet', 'trail', 'phantom', 'particles', 'scan', 'dual'];
export function effectSegments(line) {
  const t = Math.min(400, Math.max(15, line.tail || 100));
  const s = (length, width = 1, opacity = 1, extra = {}) => ({
    length,
    width,
    opacity,
    motion: 'travel',
    ...extra,
  });
  const head = (size = 1.3, extra = {}) => s(2, size, 1, { white: true, ...extra });
  switch (line.effect) {
    case 'trail': {
      let previous = 0;
      const layers = Array.from({ length: 28 }, (_, i) => {
        const target = 0.9 * Math.pow((i + 1) / 28, 1.7),
          opacity = (target - previous) / (1 - previous);
        previous = target;
        return s(t * (1 - i / 28), 0.3 + Math.pow(i / 28, 0.8), opacity, { travel: 1000 + t });
      });
      return [...layers, s(0.7, 1.1, 0.65, { white: true, travel: 1000 + t })];
    }
    case 'phantom':
      return [
        s(t * 0.65, 0.8, 0.16, { phase: 100, shift: -4 }),
        s(t * 0.8, 1, 0.25, { phase: 55, shift: 3 }),
        s(t, 1, 0.55),
        head(),
      ];
    case 'dot':
      return [s(0.15, 4.8, 1), s(0.1, 1.7, 0.9, { white: true })];
    case 'particles':
      return Array.from({ length: 8 }, (_, i) =>
        s(0.1, 1 + i * 0.4, 0.15 + i * 0.11, { phase: ((7 - i) * t) / 7, white: i === 7 })
      );
    case 'beads':
      return [s(0.15, 2.3, 0.8, { dash: '.15 39.85' })];
    case 'dash':
      return [s(18, 1, 0.9, { dash: '18 22' })];
    case 'barcode':
      return [s(1, 1, 0.85, { dash: '3 8 18 8 3 8 3 8 23 18', travel: 1000 })];
    case 'scan':
      return [
        s(t, 10, 0.06),
        s(t * 0.8, 6, 0.12),
        s(t * 0.6, 3, 0.25),
        s(t * 0.28, 1.3, 0.95),
        head(1.4),
      ];
    case 'dual':
      return [
        s(t, 1.1, 0.8, { motion: 'converge' }),
        head(1.4, { motion: 'converge' }),
        s(t, 1.1, 0.8, { motion: 'converge', backward: true }),
        head(1.4, { motion: 'converge', backward: true }),
      ];
    case 'ripple':
      return [s(0, 1, 0.35, { motion: 'still' }), s(0.1, 3.4, 1)];
    case 'neon':
      return [s(0, 1, 1, { motion: 'still' })];
    case 'spark':
      return [
        s(0, 0.6, 0.3, { motion: 'flicker' }),
        s(12, 1.3, 1, { motion: 'spark', dash: '8 42 16 84 3 47' }),
      ];
    case 'pulse':
      return [s(0, 1, 1, { motion: 'breathe' })];
    case 'static':
      return [s(0, 1, 0.9, { motion: 'still' })];
    default:
      return [s(t, 1, 0.7), head()];
  }
}
export function segmentDash(s) {
  return s.dash || (s.length > 0 ? \`\${s.length} \${1000 - s.length}\` : undefined);
}
export function segmentStyle(line, s) {
  const phase = s.phase || 0,
    start = (s.backward ? s.length - 1000 : s.length) + phase,
    end =
      (s.motion === 'converge'
        ? s.length - 500
        : s.backward
          ? s.length
          : s.length - (s.travel || 1000)) + phase;
  return {
    '--duration': line.duration + 's',
    '--offset-start': start + 'px',
    '--offset-end': end + 'px',
    animationDirection: line.direction === 'reverse' ? 'reverse' : 'normal',
  };
}
export function rippleNodes(points) {
  return points.length > 2 ? points.slice(1, -1) : [points[0], points[points.length - 1]];
}
export function lineRadius(line) {
  const radius = Math.max(
    ...effectSegments(line).map((s) => (Math.abs(s.shift || 0) + s.width / 2) * line.width)
  );
  return (
    Math.max(radius, line.effect === 'ripple' ? 20 + line.width * 0.325 : 0) +
    Math.min((line.glow || 0) * 0.5, 4)
  );
}
`;
function cl(l, O = null) {
  const m = JSON.stringify(l, null, 2).replaceAll("<", "\\u003c"), i = `<script>
${O ? `import headerBackground from './${O}';
` : ""}const defaultConfig = ${m};
${O ? `defaultConfig.background.url = headerBackground;
` : ""}<\/script>
`, y = (R) => R.replace(/^export\s+/gm, ""), g = y(
    ma.replace(
      /^import\s*\{[^}]*\}\s*from\s*['"]\.\/geometry\.js['"];?/m,
      () => y(ua)
    )
  );
  return i + da.replace(
    /^import\s*\{\s*sitePath\s*\}\s*from\s*['"]\.\.\/paths\.js['"];?/m,
    "const sitePath = (value) => value;"
  ).replace(
    /^import\s*\{\s*trimLinePaths\s*\}\s*from\s*['"]\.\/pathTrimming(?:\.js)?['"];?/m,
    () => g
  ).replace(
    /^import\s*\{[^}]*\}\s*from\s*['"]\.\/lineEffects(?:\.js)?['"];?/m,
    () => y(pa)
  ).replace(
    /config\s*:\s*\{\s*type\s*:\s*Object\s*,\s*required\s*:\s*true\s*,?\s*\}/,
    "config: { type: Object, default: () => defaultConfig }"
  );
}
function xn(l, O) {
  const m = URL.createObjectURL(l), i = document.createElement("a");
  i.href = m, i.download = O, i.click(), setTimeout(() => URL.revokeObjectURL(m), 3e4);
}
const sl = new TextEncoder();
function va(l) {
  let O = 4294967295;
  for (const m of l) {
    O ^= m;
    for (let i = 0; i < 8; i++) O = O >>> 1 ^ (O & 1 ? 3988292384 : 0);
  }
  return (O ^ 4294967295) >>> 0;
}
function fl(l) {
  const O = [], m = [];
  let i = 0, y = 0;
  for (const I of l) {
    const v = sl.encode(I.name), h = typeof I.content == "string" ? sl.encode(I.content) : I.content, B = va(h), J = new Uint8Array(30 + v.length), D = new DataView(J.buffer);
    D.setUint32(0, 67324752, !0), D.setUint16(4, 20, !0), D.setUint16(6, 2048, !0), D.setUint32(14, B, !0), D.setUint32(18, h.length, !0), D.setUint32(22, h.length, !0), D.setUint16(26, v.length, !0), J.set(v, 30), O.push(J, h);
    const x = new Uint8Array(46 + v.length), A = new DataView(x.buffer);
    A.setUint32(0, 33639248, !0), A.setUint16(4, 20, !0), A.setUint16(6, 20, !0), A.setUint16(8, 2048, !0), A.setUint32(16, B, !0), A.setUint32(20, h.length, !0), A.setUint32(24, h.length, !0), A.setUint16(28, v.length, !0), A.setUint32(42, i, !0), x.set(v, 46), m.push(x), y += x.length, i += J.length + h.length;
  }
  const g = new Uint8Array(22), R = new DataView(g.buffer);
  return R.setUint32(0, 101010256, !0), R.setUint16(8, l.length, !0), R.setUint16(10, l.length, !0), R.setUint32(12, y, !0), R.setUint32(16, i, !0), new Blob([...O, ...m, g], { type: "application/zip" });
}
async function gl(l) {
  const O = await fetch(Ue(l.background.url));
  if (!O.ok) throw Error("背景素材未能加载，请检查网络后重试");
  const m = await O.blob(), i = new Uint8Array(await m.arrayBuffer()), y = m.type === "image/jpeg" ? "jpg" : m.type === "image/webp" ? "webp" : "png";
  return { bytes: i, ext: y, blob: m };
}
async function e1(l) {
  const O = await gl(l), m = "header-background." + O.ext;
  return fl([
    {
      name: "DashboardHeader.vue",
      content: cl(
        { ...l, background: { ...l.background, url: m } },
        m
      )
    },
    { name: m, content: O.bytes },
    { name: "header.config.json", content: JSON.stringify(l, null, 2) },
    {
      name: "README.md",
      content: `# Dashboard Header

Vue 3.5+。将 DashboardHeader.vue 和 header-background.` + O.ext + ` 放到同一目录。

\`\`\`vue
<script setup>
import DashboardHeader from "./DashboardHeader.vue";
<\/script>
<template><div style="width:100%;height:` + l.height + `px"><DashboardHeader /></div></template>
\`\`\`

组件只依赖 Vue，自带 SVG 动画、交点自动裁剪和响应式 viewBox。裁剪不改变原始节点，更新 config 后自动重算。通过 :playing="false" 暂停；可通过 config prop 覆盖完整配置。
header.config.json 可重新导入 Header Studio 继续编辑。
`
    }
  ]);
}
async function t1(l) {
  const { blob: O } = await gl(l), m = await new Promise((i, y) => {
    const g = new FileReader();
    g.onload = () => i(g.result), g.onerror = y, g.readAsDataURL(O);
  });
  return cl({ ...l, background: { ...l.background, url: m } });
}
const ya = { class: "aw-editor-region" }, ca = { class: "aw-ruler-h" }, fa = { class: "aw-ruler-v" }, ga = { class: "aw-selection-label" }, ba = ["aria-label", "onPointerdown"], wa = { class: "aw-canvas-floating" }, ka = {
  __name: "CanvasEditor",
  props: {
    project: Object,
    selectedIds: Array,
    playing: Boolean,
    assets: Object,
    readonly: Boolean
  },
  emits: [
    "select",
    "selection",
    "record",
    "add",
    "transaction-start",
    "transaction-end",
    "transaction-cancel",
    "context-menu"
  ],
  setup(l, { expose: O, emit: m }) {
    const i = l, y = m, g = M(), R = M(), I = M({ width: 0, height: 0 }), v = M(0.4), h = M(1), B = M([]), J = M([]), D = M(null), x = M(!1), A = M(!1), K = M(!1);
    let F, N = null, de, me, ue = !1;
    function we(U) {
      ue || (ue = !0, y("transaction-start", U));
    }
    function Le() {
      return ue ? (ue = !1, y("transaction-end"), !0) : !1;
    }
    function je() {
      ue && (ue = !1, y("transaction-cancel"));
    }
    const te = W(
      () => i.project.nodes.filter((U) => i.selectedIds.includes(U.id) && U.visible)
    ), Z = W(() => cn(te.value)), Ve = W(
      () => Array.from({ length: Math.ceil(i.project.width / 100) + 1 }, (U, z) => z * 100)
    ), Ee = W(
      () => Array.from({ length: Math.ceil(i.project.height / 100) + 1 }, (U, z) => z * 100)
    ), ne = W(
      () => Math.max(44, (I.value.width - i.project.width * v.value) / 2)
    ), le = W(
      () => Math.max(48, (I.value.height - i.project.height * v.value) / 2)
    ), Oe = W(() => {
      const U = 1 / Math.max(0.06, v.value), z = v.value < 0.35 ? 50 : 20;
      return {
        "--grid-major-w": Math.max(1, +(1.25 * U).toFixed(2)) + "px",
        "--grid-minor-w": Math.max(1, +(0.9 * U).toFixed(2)) + "px",
        backgroundSize: `100px 100px, 100px 100px, ${z}px ${z}px, ${z}px ${z}px`
      };
    });
    function ce() {
      if (!g.value) return;
      const U = g.value.getBoundingClientRect();
      I.value = { width: g.value.clientWidth, height: g.value.clientHeight }, v.value = Math.max(
        0.06,
        Math.min((U.width - 88) / i.project.width, (U.height - 100) / i.project.height)
      ) * h.value;
    }
    function ze(U) {
      const z = R.value.getBoundingClientRect();
      return { x: (U.clientX - z.left) / v.value, y: (U.clientY - z.top) / v.value };
    }
    function Ze(U) {
      return U.button === 1 || x.value || A.value ? (U.preventDefault(), N = {
        kind: "pan",
        x: U.clientX,
        y: U.clientY,
        left: g.value.scrollLeft,
        top: g.value.scrollTop
      }, K.value = !0, g.value.setPointerCapture(U.pointerId), !0) : !1;
    }
    function nt(U, z) {
      Ze(z) || z.button !== 0 || i.readonly || (z.stopPropagation(), !U.locked && (y("select", U, z.shiftKey || z.metaKey || z.ctrlKey), Ct(() => {
        const T = i.project.nodes.filter((e) => i.selectedIds.includes(e.id) && !e.locked), f = cn(T);
        f && (N = {
          kind: "move",
          point: ze(z),
          box: { ...f },
          original: T.map((e) => ({ id: e.id, x: e.x, y: e.y, w: e.w, h: e.h }))
        }, we("移动组件"), g.value.setPointerCapture(z.pointerId));
      })));
    }
    function lt(U) {
      if (Ze(U) || U.button !== 0 || i.readonly || U.target.closest(".aw-screen-widget,.aw-selection")) return;
      const z = ze(U);
      N = { kind: "marquee", point: z, extend: U.shiftKey, previous: [...i.selectedIds] }, U.shiftKey || y("selection", []), D.value = { x: z.x, y: z.y, w: 0, h: 0 }, g.value.setPointerCapture(U.pointerId);
    }
    function ie(U, z) {
      i.readonly || (U.preventDefault(), U.stopPropagation(), Z.value && (N = {
        kind: "resize",
        handle: z,
        point: ze(U),
        box: { ...Z.value },
        original: te.value.filter((T) => !T.locked).map((T) => ({ id: T.id, x: T.x, y: T.y, w: T.w, h: T.h }))
      }, we("缩放组件"), g.value.setPointerCapture(U.pointerId)));
    }
    function $e(U) {
      if (i.readonly || te.value.length !== 1) return;
      const z = te.value[0];
      if (z.locked) return;
      U.preventDefault(), U.stopPropagation();
      const T = z.x + z.w / 2, f = z.y + z.h / 2, e = ze(U);
      N = {
        kind: "rotate",
        nodeId: z.id,
        cx: T,
        cy: f,
        startAngle: Math.atan2(e.y - f, e.x - T),
        initialRotation: Number(z.rotation || 0)
      }, we("旋转组件"), g.value.setPointerCapture(U.pointerId);
    }
    function qe(U) {
      if (i.readonly) return;
      const z = U.target.closest?.("[data-node-id]");
      if (z) {
        const T = z.getAttribute("data-node-id"), f = i.project.nodes.find((e) => e.id === T);
        f && !i.selectedIds.includes(T) && !f.locked && y("selection", [T]);
      }
      y("context-menu", { x: U.clientX, y: U.clientY, hasTarget: !!z });
    }
    function Pe(U) {
      if (!N) return;
      if (N.kind === "pan") {
        g.value.scrollLeft = N.left - (U.clientX - N.x), g.value.scrollTop = N.top - (U.clientY - N.y);
        return;
      }
      const z = ze(U), T = z.x - (N.point?.x ?? 0), f = z.y - (N.point?.y ?? 0);
      if (N.kind === "rotate") {
        const C = i.project.nodes.find((Q) => Q.id === N.nodeId);
        if (!C) return;
        const E = (Math.atan2(z.y - N.cy, z.x - N.cx) - N.startAngle) * 180 / Math.PI;
        let q = N.initialRotation + E;
        for (q = U.shiftKey ? Math.round(q / 15) * 15 : Math.round(q); q > 180; ) q -= 360;
        for (; q < -180; ) q += 360;
        C.rotation = q;
        return;
      }
      if (N.kind === "marquee") {
        D.value = {
          x: Math.min(z.x, N.point.x),
          y: Math.min(z.y, N.point.y),
          w: Math.abs(T),
          h: Math.abs(f)
        };
        return;
      }
      const e = N.original, t = i.project.nodes.filter((C) => e.some((E) => E.id === C.id));
      if (N.kind === "move") {
        J.value = [];
        let C = N.box.x + T, E = N.box.y + f;
        if (i.project.snap && !U.altKey) {
          const q = _l(
            { ...N.box, x: C, y: E },
            i.project.nodes.filter((Q) => !e.some((_) => _.id === Q.id)),
            i.project.width,
            i.project.height,
            i.project.grid,
            8 / v.value
          );
          C = q.x, E = q.y, B.value = q.guides;
        } else B.value = [];
        for (const q of t) {
          const Q = e.find((_) => _.id === q.id);
          q.x = Math.round(Q.x + C - N.box.x), q.y = Math.round(Q.y + E - N.box.y);
        }
      }
      if (N.kind === "resize") {
        const C = N.box, E = N.handle;
        let q = C.x, Q = C.y, _ = C.w, pe = C.h;
        if (E.includes("e") && (_ = Math.max(24, C.w + T)), E.includes("s") && (pe = Math.max(24, C.h + f)), E.includes("w") && (_ = Math.max(24, C.w - T), q = C.x + C.w - _), E.includes("n") && (pe = Math.max(24, C.h - f), Q = C.y + C.h - pe), U.shiftKey) {
          const ke = C.w / C.h;
          Math.abs(T) > Math.abs(f) ? pe = _ / ke : _ = pe * ke, E.includes("w") && (q = C.x + C.w - _), E.includes("n") && (Q = C.y + C.h - pe);
        }
        if (i.project.snap && !U.altKey) {
          const ke = i.project.nodes.filter((_e) => !e.some((rt) => rt.id === _e.id)), he = eo(
            { x: q, y: Q, w: _, h: pe },
            E,
            ke,
            i.project.width,
            i.project.height,
            {
              threshold: 8 / v.value,
              minSize: 24,
              keepAspect: !!U.shiftKey,
              aspectRatio: C.w / Math.max(1, C.h)
            }
          );
          q = he.x, Q = he.y, _ = he.w, pe = he.h, B.value = he.guides, J.value = he.sizeGuides;
        } else
          B.value = [], J.value = [];
        const Be = e.map((ke) => ({ ...ke }));
        to(Be, C, { x: q, y: Q, w: _, h: pe });
        for (const ke of t) {
          const he = Be.find((_e) => _e.id === ke.id);
          Object.assign(ke, {
            x: Math.round(he.x),
            y: Math.round(he.y),
            w: Math.round(he.w),
            h: Math.round(he.h)
          });
        }
      }
    }
    function He(U) {
      N && (me = { clientX: U.clientX, clientY: U.clientY, altKey: U.altKey, shiftKey: U.shiftKey }, de || (de = requestAnimationFrame(() => {
        de = null, Pe(me);
      })));
    }
    function Qe(U) {
      if (N) {
        if (de && (cancelAnimationFrame(de), de = null, Pe(me)), N.kind === "marquee") {
          const z = D.value, T = i.project.nodes.filter(
            (f) => f.visible && !f.locked && f.x < z.x + z.w && f.x + f.w > z.x && f.y < z.y + z.h && f.y + f.h > z.y
          ).map((f) => f.id);
          y("selection", N.extend ? [.../* @__PURE__ */ new Set([...N.previous, ...T])] : T);
        } else N.kind !== "pan" && (Le() || y("record"));
        N = null, B.value = [], J.value = [], D.value = null, K.value = !1, g.value?.hasPointerCapture(U.pointerId) && g.value.releasePointerCapture(U.pointerId);
      }
    }
    function Je(U) {
      (U.ctrlKey || U.metaKey) && (U.preventDefault(), h.value = Math.min(4, Math.max(0.25, h.value * (U.deltaY > 0 ? 0.93 : 1.07))), ce());
    }
    function Ae(U) {
      /INPUT|TEXTAREA|SELECT/.test(U.target.tagName) || U.target.isContentEditable || U.code === "Space" && (U.preventDefault(), x.value = U.type === "keydown");
    }
    function Fe(U) {
      if (U.preventDefault(), i.readonly) return;
      const z = U.dataTransfer.getData("astra/component");
      if (z) {
        const T = ze(U);
        y("add", z, T);
      }
    }
    rl(() => {
      F = new ResizeObserver(ce), F.observe(g.value), g.value.addEventListener("wheel", Je, { passive: !1 }), window.addEventListener("keydown", Ae), window.addEventListener("keyup", Ae), ce();
    }), Se(
      () => [i.project.width, i.project.height],
      () => {
        h.value = 1, ce();
      }
    ), Vn(() => {
      je(), cancelAnimationFrame(de), F?.disconnect(), g.value?.removeEventListener("wheel", Je), window.removeEventListener("keydown", Ae), window.removeEventListener("keyup", Ae);
    });
    function Re(U) {
      h.value = Math.max(0.25, Math.min(4, h.value + U)), ce();
    }
    return O({
      fit() {
        h.value = 1, ce();
      },
      changeZoom: Re,
      hand: A
    }), (U, z) => (r(), u("div", ya, [
      z[8] || (z[8] = n("div", {
        class: "aw-ruler-corner",
        "aria-hidden": "true"
      }, "px", -1)),
      n("div", ca, [
        (r(!0), u(j, null, G(Ve.value, (T) => (r(), u("span", {
          key: T,
          style: be({ left: ne.value + T * v.value + "px" })
        }, k(T), 5))), 128))
      ]),
      n("div", fa, [
        (r(!0), u(j, null, G(Ee.value, (T) => (r(), u("span", {
          key: T,
          style: be({ top: le.value + T * v.value + "px" })
        }, k(T), 5))), 128))
      ]),
      n("div", {
        ref_key: "viewport",
        ref: g,
        class: se(["aw-canvas-viewport", { panning: x.value || A.value || K.value }]),
        onPointerdown: lt,
        onPointermove: He,
        onPointerup: Qe,
        onPointercancel: Qe,
        onDragover: z[2] || (z[2] = ge(() => {
        }, ["prevent"])),
        onDrop: Fe
      }, [
        n("div", {
          class: "aw-canvas-space",
          style: be({
            width: Math.max(l.project.width * v.value + 88, 100) + "px",
            height: Math.max(l.project.height * v.value + 100, 100) + "px"
          })
        }, [
          n("div", {
            ref_key: "stage",
            ref: R,
            class: "aw-stage",
            style: be({
              width: l.project.width + "px",
              height: l.project.height + "px",
              left: ne.value + "px",
              top: le.value + "px",
              transform: `scale(${v.value})`
            }),
            onContextmenu: ge(qe, ["prevent"])
          }, [
            d(Jl, {
              project: l.project,
              playing: l.playing,
              assets: l.assets,
              "selected-ids": l.selectedIds,
              interactive: !1,
              onNodeDown: nt,
              onNodeDoubleClick: z[1] || (z[1] = (T, f) => {
                f.stopPropagation(), l.readonly || y("selection", [T.id]);
              })
            }, {
              default: yn(() => [
                l.project.grid ? (r(), u("div", {
                  key: 0,
                  class: "aw-editor-grid",
                  style: be(Oe.value)
                }, null, 4)) : w("", !0),
                (r(!0), u(j, null, G(B.value, (T, f) => (r(), u("div", {
                  key: f,
                  class: se(["aw-alignment-guide", T.axis]),
                  style: be(T.axis === "x" ? { left: T.position + "px" } : { top: T.position + "px" })
                }, null, 6))), 128)),
                (r(!0), u(j, null, G(J.value, (T, f) => (r(), u("div", {
                  key: "sg-" + f,
                  class: se(["aw-size-guide", [T.axis, T.source]]),
                  style: be({
                    left: T.x + "px",
                    top: T.y + "px",
                    width: T.axis === "w" ? T.length + "px" : void 0,
                    height: T.axis === "h" ? T.length + "px" : void 0,
                    "--handle-scale": 1 / v.value
                  })
                }, [
                  n("span", null, k(T.axis === "w" ? "等宽 " : "等高 ") + k(T.value), 1)
                ], 6))), 128)),
                Z.value ? (r(), u("div", {
                  key: 1,
                  class: "aw-selection",
                  style: be({
                    left: Z.value.x + "px",
                    top: Z.value.y + "px",
                    width: Z.value.w + "px",
                    height: Z.value.h + "px",
                    "--handle-scale": 1 / v.value
                  })
                }, [
                  n("span", ga, [
                    V(k(te.value.length > 1 ? te.value.length + " 个组件" : te.value[0]?.name) + " ", 1),
                    n("i", null, k(Math.round(Z.value.w)) + " × " + k(Math.round(Z.value.h)), 1)
                  ]),
                  te.value.length === 1 && !te.value[0]?.locked ? (r(), u("button", {
                    key: 0,
                    class: "aw-rotate-handle",
                    "aria-label": "旋转组件",
                    title: "拖动旋转（按住 Shift 按 15° 步进）",
                    onPointerdown: z[0] || (z[0] = (T) => $e(T))
                  }, null, 32)) : w("", !0),
                  (r(), u(j, null, G(["nw", "n", "ne", "e", "se", "s", "sw", "w"], (T) => n("button", {
                    key: T,
                    class: se(["aw-resize-handle", T]),
                    "aria-label": "从" + T + "方向缩放",
                    onPointerdown: (f) => ie(f, T)
                  }, null, 42, ba)), 64))
                ], 4)) : w("", !0),
                D.value ? (r(), u("div", {
                  key: 2,
                  class: "aw-marquee",
                  style: be({
                    left: D.value.x + "px",
                    top: D.value.y + "px",
                    width: D.value.w + "px",
                    height: D.value.h + "px"
                  })
                }, null, 4)) : w("", !0)
              ]),
              _: 1
            }, 8, ["project", "playing", "assets", "selected-ids"])
          ], 36)
        ], 4)
      ], 34),
      n("div", wa, [
        n("span", null, [
          z[7] || (z[7] = n("i", null, null, -1)),
          V(k(l.project.width) + " × " + k(l.project.height), 1)
        ]),
        n("div", null, [
          n("button", {
            "aria-label": "缩小画布",
            onClick: z[3] || (z[3] = (T) => Re(-0.25))
          }, "−"),
          n("button", {
            class: "zoom-value",
            onClick: z[4] || (z[4] = (T) => {
              h.value = 1, ce();
            })
          }, k(Math.round(v.value * 100)) + "%", 1),
          n("button", {
            "aria-label": "放大画布",
            onClick: z[5] || (z[5] = (T) => Re(0.25))
          }, "+")
        ]),
        n("button", {
          "aria-label": "适应画布",
          onClick: z[6] || (z[6] = (T) => {
            h.value = 1, ce();
          })
        }, " ⌖ ")
      ]),
      z[9] || (z[9] = n("div", { class: "aw-canvas-hint" }, [
        V(" 拖拽组件开始设计 "),
        n("span", null, "·"),
        V(" Shift 多选 "),
        n("span", null, "·"),
        V(" Space 拖动画布 ")
      ], -1))
    ]));
  }
};
function St(l) {
  const O = String(l ?? "").trim();
  if (!O || !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(O)) return null;
  const m = Number(O);
  return Number.isFinite(m) ? m : null;
}
function Cn(l) {
  return l == null ? "" : String(l);
}
function ha(l, { min: O, max: m } = {}) {
  const i = St(l);
  return i === null || Number.isFinite(O) && i < O || Number.isFinite(m) && i > m ? null : i;
}
function xa(l, O, { min: m, max: i } = {}) {
  let y = St(l) ?? St(O) ?? (Number.isFinite(m) ? m : 0);
  return Number.isFinite(m) && (y = Math.max(m, y)), Number.isFinite(i) && (y = Math.min(i, y)), y;
}
function Ca(l, O, m) {
  return m && St(l) === St(O) ? l : Cn(O);
}
const Va = ["checked", "aria-label"], $a = ["value", "aria-label"], Ma = ["value"], Sa = {
  key: 2,
  class: "aw-range-control"
}, ja = ["value", "min", "max", "step", "aria-label"], Ua = {
  key: 3,
  class: "aw-color-control"
}, La = ["value", "aria-label"], za = ["value", "aria-label"], Ia = {
  key: 4,
  class: "aw-input-unit"
}, Ea = ["type", "value", "min", "max", "step", "aria-label"], Pa = { key: 0 }, c = {
  __name: "Control",
  props: {
    modelValue: [String, Number, Boolean],
    label: String,
    type: { default: "number" },
    min: Number,
    max: Number,
    step: { default: 1 },
    unit: String,
    options: Array
  },
  emits: ["update:modelValue", "commit"],
  setup(l, { emit: O }) {
    const m = l, i = O;
    function y(D) {
      let x = m.type === "toggle" ? D.target.checked : m.type === "number" || m.type === "range" ? Number(D.target.value) : D.target.value;
      if (typeof x == "number") {
        if (!Number.isFinite(x)) return;
        m.min !== void 0 && (x = Math.max(m.min, x)), m.max !== void 0 && (x = Math.min(m.max, x));
      }
      i("update:modelValue", x);
    }
    const g = M(Cn(m.modelValue));
    let R = !1, I = !1;
    Se(
      () => m.modelValue,
      (D) => {
        g.value = Ca(g.value, D, R);
      }
    );
    function v(D) {
      m.type === "number" && (R = !0, I = !1, g.value = D.target.value);
    }
    function h(D) {
      g.value = D.target.value, I = !0;
      const x = ha(g.value, m);
      x !== null && i("update:modelValue", x);
    }
    function B() {
      const D = xa(g.value, m.modelValue, m);
      g.value = Cn(D), I = !1, D !== m.modelValue && i("update:modelValue", D), i("commit");
    }
    function J() {
      m.type === "number" && (I && B(), R = !1);
    }
    return (D, x) => (r(), u("label", {
      class: se(["aw-control", ["control-" + l.type]])
    }, [
      n("span", null, k(l.label), 1),
      l.type === "toggle" ? (r(), u(j, { key: 0 }, [
        n("input", {
          type: "checkbox",
          checked: l.modelValue,
          "aria-label": l.label,
          onChange: x[0] || (x[0] = (A) => {
            y(A), i("commit");
          })
        }, null, 40, Va),
        x[7] || (x[7] = n("i", null, null, -1))
      ], 64)) : l.type === "select" ? (r(), u("select", {
        key: 1,
        value: l.modelValue,
        "aria-label": l.label,
        onChange: x[1] || (x[1] = (A) => {
          y(A), i("commit");
        })
      }, [
        (r(!0), u(j, null, G(l.options, (A) => (r(), u("option", {
          key: A.id ?? A,
          value: A.id ?? A
        }, k(A.name ?? A), 9, Ma))), 128))
      ], 40, $a)) : l.type === "range" ? (r(), u("div", Sa, [
        n("input", {
          type: "range",
          value: l.modelValue,
          min: l.min,
          max: l.max,
          step: l.step,
          "aria-label": l.label,
          onInput: y,
          onChange: x[2] || (x[2] = (A) => i("commit"))
        }, null, 40, ja),
        n("span", null, k(Number(l.modelValue).toFixed(l.step < 1 ? l.step < 0.1 ? 2 : 1 : 0)) + k(l.unit), 1)
      ])) : l.type === "color" ? (r(), u("div", Ua, [
        n("input", {
          type: "color",
          value: l.modelValue,
          "aria-label": l.label,
          onInput: y,
          onChange: x[3] || (x[3] = (A) => i("commit"))
        }, null, 40, La),
        n("input", {
          value: l.modelValue,
          "aria-label": l.label + " HEX",
          maxlength: "7",
          onChange: x[4] || (x[4] = (A) => /^#[0-9a-f]{6}$/i.test(A.target.value) ? (i("update:modelValue", A.target.value), i("commit")) : A.target.value = l.modelValue)
        }, null, 40, za)
      ])) : (r(), u("div", Ia, [
        n("input", {
          type: l.type,
          value: l.type === "number" ? g.value : l.modelValue,
          min: l.min,
          max: l.max,
          step: l.step,
          "aria-label": l.label,
          onFocus: v,
          onInput: x[5] || (x[5] = (A) => l.type === "number" ? h(A) : y(A)),
          onChange: x[6] || (x[6] = (A) => l.type === "number" ? B() : i("commit")),
          onBlur: J
        }, null, 40, Ea),
        l.unit ? (r(), u("small", Pa, k(l.unit), 1)) : w("", !0)
      ]))
    ], 2));
  }
}, Aa = { class: "ha-text" }, Ta = ["value"], Da = { class: "ha-text" }, Na = ["value"], Oa = { class: "ha-colors" }, Ha = ["value", "aria-label", "onInput"], Ra = ["value", "aria-label", "onChange"], Ba = ["open"], qa = { class: "ha-row" }, Ja = ["value"], Fa = ["value"], Ga = { class: "ha-row" }, Ka = ["value"], Wa = ["value"], Xa = { class: "ha-number" }, Ya = ["value", "aria-label", "min", "max", "step", "onInput"], Za = { class: "ha-row ha-toggle" }, Qa = ["checked"], _a = {
  key: 0,
  class: "ha-row"
}, ei = ["value"], ti = { class: "ha-row" }, ni = { class: "ha-range" }, li = ["value"], oi = { class: "ha-row" }, ai = ["value"], ii = { class: "ha-row" }, si = { class: "ha-number" }, ri = ["value"], di = { class: "ha-row" }, ui = ["value"], mi = {
  __name: "HeaderAppearance",
  props: { config: Object, compact: Boolean },
  emits: ["patch", "commit"],
  setup(l, { emit: O }) {
    const m = O;
    function i(I, v) {
      m("patch", { [I]: v });
    }
    const y = [
      ["sans-serif", "系统无衬线"],
      ["PingFang SC", "苹方"],
      ["Microsoft YaHei", "微软雅黑"],
      ["monospace", "等宽字体"],
      ["serif", "衬线字体"]
    ], g = [
      ["fontSize", "标题字号", 16, 80, 1, "px"],
      ["letterSpacing", "标题字距", 0, 24, 0.5, "px"],
      ["titleX", "标题 X", 0, 1600, 1, "px"],
      ["titleY", "标题 Y", 0, 600, 1, "px"],
      ["subtitleSize", "副标题字号", 6, 24, 1, "px"],
      ["subtitleSpacing", "副标题字距", 0, 12, 0.5, "px"],
      ["subtitleOffset", "副标题间距", 12, 100, 1, "px"],
      ["subtitleOpacity", "副标题透明度", 0, 1, 0.05, ""],
      ["textGlow", "文字辉光", 0, 20, 0.5, "px"]
    ];
    function R(I, v, h, B) {
      const J = Number(I.target.value);
      Number.isFinite(J) && i(v, Math.max(h, Math.min(B, J)));
    }
    return (I, v) => (r(), u("div", {
      class: se(["header-appearance", { "ha-compact": l.compact }])
    }, [
      n("label", Aa, [
        v[18] || (v[18] = V("主标题", -1)),
        n("input", {
          value: l.config.title,
          "aria-label": "主标题",
          maxlength: "160",
          onInput: v[0] || (v[0] = (h) => i("title", h.target.value)),
          onChange: v[1] || (v[1] = (h) => m("commit"))
        }, null, 40, Ta)
      ]),
      n("label", Da, [
        v[19] || (v[19] = V("副标题", -1)),
        n("input", {
          value: l.config.subtitle,
          "aria-label": "副标题",
          maxlength: "160",
          onInput: v[2] || (v[2] = (h) => i("subtitle", h.target.value)),
          onChange: v[3] || (v[3] = (h) => m("commit"))
        }, null, 40, Na)
      ]),
      n("div", Oa, [
        (r(), u(j, null, G([
          ["titleColor", "标题颜色"],
          ["accent", "副标题颜色"]
        ], ([h, B]) => n("label", { key: h }, [
          V(k(B), 1),
          n("span", null, [
            n("input", {
              type: "color",
              value: l.config[h],
              "aria-label": B,
              onInput: (J) => i(h, J.target.value),
              onChange: v[4] || (v[4] = (J) => m("commit"))
            }, null, 40, Ha),
            n("input", {
              value: l.config[h],
              "aria-label": B + " HEX",
              maxlength: "7",
              onChange: (J) => /^#[0-9a-f]{6}$/i.test(J.target.value) && (i(h, J.target.value), m("commit"))
            }, null, 40, Ra)
          ])
        ])), 64))
      ]),
      n("details", {
        open: !l.compact
      }, [
        v[24] || (v[24] = n("summary", null, [
          V("文字排版与光效 "),
          n("span", null, "TYPOGRAPHY")
        ], -1)),
        n("label", qa, [
          v[20] || (v[20] = V("字体", -1)),
          n("select", {
            value: l.config.fontFamily,
            "aria-label": "Header 字体",
            onChange: v[5] || (v[5] = (h) => {
              i("fontFamily", h.target.value), m("commit");
            })
          }, [
            (r(), u(j, null, G(y, ([h, B]) => n("option", {
              key: h,
              value: h
            }, k(B), 9, Fa)), 64))
          ], 40, Ja)
        ]),
        n("label", Ga, [
          v[21] || (v[21] = V("字重", -1)),
          n("select", {
            value: l.config.fontWeight,
            "aria-label": "Header 字重",
            onChange: v[6] || (v[6] = (h) => {
              i("fontWeight", Number(h.target.value)), m("commit");
            })
          }, [
            (r(), u(j, null, G([300, 400, 500, 600, 700], (h) => n("option", {
              key: h,
              value: h
            }, k(h), 9, Wa)), 64))
          ], 40, Ka)
        ]),
        (r(), u(j, null, G(g, ([h, B, J, D, x, A]) => n("label", {
          key: h,
          class: "ha-row"
        }, [
          V(k(B), 1),
          n("span", Xa, [
            n("input", {
              type: "number",
              value: l.config[h],
              "aria-label": B,
              min: J,
              max: D,
              step: x,
              onInput: (K) => R(K, h, J, D),
              onChange: v[7] || (v[7] = (K) => m("commit"))
            }, null, 40, Ya),
            n("small", null, k(A), 1)
          ])
        ])), 64)),
        n("label", Za, [
          v[22] || (v[22] = V("渐变标题", -1)),
          n("input", {
            type: "checkbox",
            checked: l.config.titleGradient,
            "aria-label": "渐变标题",
            onChange: v[8] || (v[8] = (h) => {
              i("titleGradient", h.target.checked), m("commit");
            })
          }, null, 40, Qa)
        ]),
        l.config.titleGradient ? (r(), u("label", _a, [
          v[23] || (v[23] = V("渐变终点", -1)),
          n("input", {
            type: "color",
            value: l.config.titleGradientTo,
            "aria-label": "标题渐变终点",
            onInput: v[9] || (v[9] = (h) => i("titleGradientTo", h.target.value)),
            onChange: v[10] || (v[10] = (h) => m("commit"))
          }, null, 40, ei)
        ])) : w("", !0)
      ], 8, Ba),
      n("details", null, [
        v[30] || (v[30] = n("summary", null, [
          V("背景与适配 "),
          n("span", null, "COMPOSITION")
        ], -1)),
        n("label", ti, [
          v[25] || (v[25] = V("背景可见度", -1)),
          n("span", ni, [
            n("input", {
              type: "range",
              value: l.config.background.opacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "背景可见度",
              onInput: v[11] || (v[11] = (h) => m("patch", {
                background: { ...l.config.background, opacity: Number(h.target.value) }
              })),
              onChange: v[12] || (v[12] = (h) => m("commit"))
            }, null, 40, li),
            n("small", null, k(Math.round(l.config.background.opacity * 100)) + "%", 1)
          ])
        ]),
        n("label", oi, [
          v[26] || (v[26] = V("画布底色", -1)),
          n("input", {
            type: "color",
            value: l.config.bgColor,
            "aria-label": "画布底色",
            onInput: v[13] || (v[13] = (h) => i("bgColor", h.target.value)),
            onChange: v[14] || (v[14] = (h) => m("commit"))
          }, null, 40, ai)
        ]),
        n("label", ii, [
          v[27] || (v[27] = V("底色透明度", -1)),
          n("span", si, [
            n("input", {
              type: "number",
              value: l.config.bgOpacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "底色透明度",
              onInput: v[15] || (v[15] = (h) => R(h, "bgOpacity", 0, 1)),
              onChange: v[16] || (v[16] = (h) => m("commit"))
            }, null, 40, ri)
          ])
        ]),
        n("label", di, [
          v[29] || (v[29] = V("组件适配", -1)),
          n("select", {
            value: l.config.fit,
            "aria-label": "Header 适配方式",
            onChange: v[17] || (v[17] = (h) => {
              i("fit", h.target.value), m("commit");
            })
          }, [...v[28] || (v[28] = [
            n("option", { value: "stretch" }, "填满组件", -1),
            n("option", { value: "contain" }, "等比完整显示", -1),
            n("option", { value: "cover" }, "等比铺满裁切", -1)
          ])], 40, ui)
        ])
      ])
    ], 2));
  }
}, pi = /* @__PURE__ */ dl(mi, [["__scopeId", "data-v-ba233704"]]), vi = { class: "aw-header-settings" }, yi = { class: "aw-header-sample" }, ci = { class: "aw-header-flight" }, fi = { class: "aw-header-config-actions" }, gi = {
  __name: "HeaderSettings",
  props: { node: Object, theme: String },
  emits: ["record", "edit", "notify"],
  setup(l, { emit: O }) {
    const m = l, i = O, y = W(() => ul(m.node, $n(m.theme))), g = W(() => ln.find((D) => D.id === y.value.presetId));
    function R(D) {
      m.node.props.headerConfig || Ht(m.node, y.value), Object.assign(m.node.props.headerConfig, D);
      const x = m.node.props.headerConfig;
      Object.assign(m.node.props, {
        preset: x.presetId,
        text: x.title,
        subtitle: x.subtitle,
        titleSize: x.fontSize
      });
    }
    function I(D) {
      const x = ln.find((A) => A.id === D);
      x && (Ht(m.node, Gl(y.value, x)), i("record"));
    }
    function v(D, x) {
      R({ lines: y.value.lines.map((A) => ({ ...A, [D]: x })) }), i("record");
    }
    function h(D) {
      const x = qn.find((A) => A.id === D);
      x && (R({
        lines: y.value.lines.map((A) => ({
          ...A,
          effect: x.id,
          width: x.width,
          duration: x.duration,
          tail: x.tail,
          glow: x.glow
        }))
      }), i("record"));
    }
    function B() {
      xn(
        new Blob([JSON.stringify(y.value, null, 2)], { type: "application/json" }),
        "header.config.json"
      );
    }
    async function J(D) {
      const x = D.target.files?.[0];
      if (D.target.value = "", !!x)
        try {
          if (x.size > 6 * 1024 * 1024) throw Error("配置文件最大 6 MB");
          Ht(m.node, vl(JSON.parse(await x.text()))), i("record"), i("notify", "Header 配置已导入，可继续进入设计器编辑");
        } catch (A) {
          i("notify", A.message);
        }
    }
    return (D, x) => (r(), u("div", vi, [
      n("div", yi, [
        d(Fl, {
          config: y.value,
          playing: !1
        }, null, 8, ["config"]),
        n("span", null, k(g.value?.en || "CUSTOM COMPOSITION"), 1)
      ]),
      n("button", {
        class: "aw-header-entry",
        onClick: x[0] || (x[0] = (A) => i("edit"))
      }, [
        n("span", null, [
          d(a(hn), { size: 17 }),
          n("span", null, [
            x[4] || (x[4] = n("strong", null, "进入 Header 设计器", -1)),
            n("small", null, k(y.value.lines.length) + " 条光轨 · 配置双向同步", 1)
          ])
        ]),
        d(a($t), { size: 16 })
      ]),
      d(c, {
        "model-value": y.value.presetId,
        label: "背景与光轨预设",
        type: "select",
        options: [
          ...y.value.presetId === "custom" ? [{ id: "custom", name: "自定义设计" }] : [],
          ...a(ln).map((A) => ({ id: A.id, name: A.name }))
        ],
        "onUpdate:modelValue": I
      }, null, 8, ["model-value", "options"]),
      x[9] || (x[9] = n("p", { class: "aw-field-note" }, "切换预设保留标题，背景、轮廓与光效成套应用。", -1)),
      d(pi, {
        config: y.value,
        compact: "",
        onPatch: R,
        onCommit: x[1] || (x[1] = (A) => i("record"))
      }, null, 8, ["config"]),
      n("details", ci, [
        n("summary", null, [
          x[5] || (x[5] = V(" 飞线快捷设置 ", -1)),
          n("span", null, k(y.value.lines.length) + " TRACKS", 1)
        ]),
        d(c, {
          "model-value": new Set(y.value.lines.map((A) => A.effect)).size === 1 ? y.value.lines[0]?.effect : "mixed",
          label: "全部光轨效果",
          type: "select",
          options: [
            { id: "mixed", name: "各轨道独立效果" },
            ...a(qn).map((A) => ({ id: A.id, name: A.name }))
          ],
          "onUpdate:modelValue": h
        }, null, 8, ["model-value", "options"]),
        d(c, {
          "model-value": y.value.lines[0]?.duration || 5.5,
          label: "统一运动周期",
          min: 1,
          max: 20,
          step: 0.5,
          unit: "s",
          "onUpdate:modelValue": x[2] || (x[2] = (A) => v("duration", A))
        }, null, 8, ["model-value"]),
        d(c, {
          "model-value": y.value.lines.some((A) => A.visible),
          label: "显示飞线",
          type: "toggle",
          "onUpdate:modelValue": x[3] || (x[3] = (A) => v("visible", A))
        }, null, 8, ["model-value"]),
        x[6] || (x[6] = n("p", { class: "aw-field-note" }, "逐条编辑、绘制节点、裁剪和背景上传均可在设计器中完成。", -1))
      ]),
      n("div", fi, [
        n("button", { onClick: B }, [
          d(a(kn), { size: 12 }),
          x[7] || (x[7] = V("导出配置", -1))
        ]),
        n("label", null, [
          d(a(Mt), { size: 12 }),
          x[8] || (x[8] = V("导入配置", -1)),
          n("input", {
            type: "file",
            accept: ".json,application/json",
            hidden: "",
            onChange: J
          }, null, 32)
        ])
      ])
    ]));
  }
}, bi = /* @__PURE__ */ dl(gi, [["__scopeId", "data-v-b77f8ded"]]), wi = { class: "aw-inspector" }, ki = { class: "aw-inspector-top" }, hi = { class: "aw-inspector-tabs" }, xi = ["onClick"], Ci = { key: 0 }, Vi = ["disabled"], $i = { class: "aw-object-name" }, Mi = { class: "aw-inspector-section" }, Si = { class: "aw-control-grid" }, ji = {
  key: 0,
  class: "aw-inspector-section"
}, Ui = { class: "aw-data-source-picker" }, Li = ["onClick"], zi = { class: "aw-control" }, Ii = ["value"], Ei = ["value", "title"], Pi = {
  key: 1,
  class: "aw-field-note"
}, Ai = {
  key: 2,
  class: "aw-form-error"
}, Ti = ["disabled"], Di = { class: "aw-inspector-section" }, Ni = { class: "aw-control-grid" }, Oi = {
  key: 1,
  class: "aw-field-note"
}, Hi = {
  key: 0,
  class: "aw-field-note"
}, Ri = { class: "aw-nested-details" }, Bi = { class: "aw-control-grid" }, qi = { class: "aw-nested-details" }, Ji = { class: "aw-control-grid" }, Fi = {
  key: 9,
  class: "aw-nested-details",
  open: ""
}, Gi = { class: "aw-control-grid" }, Ki = { class: "aw-inspector-section" }, Wi = { class: "aw-control-grid" }, Xi = {
  key: 1,
  class: "aw-inspector-section"
}, Yi = { class: "aw-control-grid" }, Zi = { class: "aw-inspector-section" }, Qi = { class: "aw-data-source-picker" }, _i = ["onClick"], es = {
  key: 0,
  class: "aw-form-error"
}, ts = {
  key: 0,
  class: "aw-form-error"
}, ns = ["disabled"], ls = ["disabled"], os = { key: 0 }, as = { class: "aw-inspector-section" }, is = {
  key: 3,
  class: "aw-inspector-section"
}, ss = ["onClick"], rs = { key: 3 }, ds = {
  key: 1,
  class: "aw-inspector-scroll"
}, us = { class: "aw-canvas-inspector-intro" }, ms = {
  key: 0,
  class: "aw-inspector-section"
}, ps = { class: "aw-control-grid" }, vs = { class: "aw-control-grid" }, ys = { class: "aw-inspector-section" }, cs = { class: "aw-control-grid" }, fs = { class: "aw-size-presets" }, gs = ["onClick"], bs = { class: "aw-inspector-section" }, ws = { class: "aw-theme-grid" }, ks = ["aria-label", "aria-pressed", "onClick"], hs = { class: "aw-inspector-section" }, xs = { class: "aw-inspector-section" }, Cs = ["title"], Vs = ["onUpdate:modelValue", "aria-label"], $s = ["aria-label", "onClick"], Ms = { class: "aw-var-add" }, Ss = { class: "aw-inspector-section" }, js = { class: "aw-nested-details" }, Us = { class: "aw-matrix" }, Ls = ["onUpdate:modelValue", "aria-label"], zs = { class: "aw-inspector-note" }, Is = {
  __name: "PropertyPanel",
  props: {
    project: Object,
    node: Object,
    count: Number,
    selected: { type: Array, default: () => [] }
  },
  emits: [
    "record",
    "notify",
    "assets",
    "close",
    "scene-edit",
    "header-edit",
    "code-edit",
    "clear-bg"
  ],
  setup(l, { emit: O }) {
    const m = l, i = O, y = ml(), g = W(() => m.node ? y.registry?.getWidget(m.node.type) : null), R = M("style"), I = M(""), v = M(""), h = M(!1), B = M(!1), J = M(null), D = M(""), x = M("{}"), A = M(""), K = M(""), F = M(""), N = M(""), de = M(1), me = M(65), ue = M(10), we = M(14), Le = M(""), je = M(""), te = M(400), Z = M(300);
    Se(
      () => m.selected?.map((f) => f.id).join(","),
      () => {
        const f = m.selected?.[0];
        f && (N.value = f.style?.border ?? "glass", de.value = f.style?.opacity ?? 1, me.value = f.style?.bgOpacity ?? 65, ue.value = f.style?.radius ?? 10, we.value = f.style?.fontSize ?? 14, Le.value = f.style?.color || "", je.value = f.style?.accent || "", te.value = Math.round(f.w || 400), Z.value = Math.round(f.h || 300));
      },
      { immediate: !0 }
    );
    function Ve(f, e) {
      const t = (m.selected || []).filter((C) => !C.locked);
      if (t.length) {
        for (const C of t)
          C.style[f] = e;
        i("record");
      }
    }
    function Ee(f, e) {
      const t = Math.max(20, Math.round(Number(e) || 0)), C = (m.selected || []).filter((E) => !E.locked);
      if (C.length) {
        for (const E of C)
          E[f] = t;
        i("record");
      }
    }
    function ne() {
      const f = K.value.trim();
      if (!/^[a-zA-Z0-9_-]+$/.test(f)) {
        i("notify", "变量名仅支持字母、数字、下划线或短横线");
        return;
      }
      m.project.variables ||= {}, m.project.variables[f] = F.value, K.value = "", F.value = "", i("record"), i("notify", `已添加变量 {{${f}}}`);
    }
    function le(f) {
      m.project.variables && (delete m.project.variables[f], i("record"));
    }
    const Oe = M([{ id: "all", name: "全国行政区" }]), ce = M(""), ze = W(
      () => rn[m.node?.props.geoRegion] || m.node?.props.geoRegion || "all"
    );
    Se(
      () => [m.node?.id, m.node?.props.variant, m.node?.props.geoCountry],
      async ([f, e, t], C, E) => {
        if (!f || e !== "regions") return;
        let q = !0;
        E(() => q = !1), ce.value = "";
        try {
          const Q = await mo(t);
          q && (Oe.value = [
            { id: "all", name: "全国行政区" },
            ...Q.features.map((_) => ({
              id: rn[_.properties.shapeName] || _.properties.shapeName,
              name: rn[_.properties.shapeName] || _.properties.shapeName
            }))
          ]);
        } catch {
          q && (ce.value = "行政区列表加载失败，请检查网络后重新选择国家。");
        }
      },
      { immediate: !0 }
    );
    function Ze(f) {
      f === "regions" && (m.node.props.camera = [0, 61, 53], m.node.props.target = [0, 0, 0], m.node.props.showHUD = !1), f === "machine" && (m.node.props.camera = [-39, 26, 47], m.node.props.target = [-1, 5, 0], m.node.props.energy = !1);
    }
    const nt = W(() => ["scene", "globe", "model", "map"].includes(m.node?.type)), lt = W(() => {
      const f = [
        { id: "style", name: "样式", icon: Go },
        { id: "data", name: "数据", icon: wn },
        { id: "events", name: "交互", icon: il }
      ];
      return m.node?.type === "custom" ? f.filter((e) => e.id !== "data") : f;
    }), ie = M([]);
    let $e = 0;
    Se(
      () => [y.components, m.node?.type === "custom"],
      async ([f, e]) => {
        const t = ++$e;
        if (ie.value = po(f), !f || !e) return;
        const C = await vo(f);
        t === $e && (ie.value = C);
      },
      { immediate: !0 }
    );
    const qe = W(() => {
      const f = String(m.node?.props?.componentPath || "").trim();
      if (!f) return "";
      const e = ie.value.find((C) => C.path === f);
      if (e) return e.path;
      const t = Fn(f);
      return t && ie.value.find((C) => C.normalized === t)?.path || "";
    });
    function Pe(f) {
      if (!m.node || !f) return;
      const e = String(m.node.props.componentPath || "").trim(), t = ie.value.find(
        (Q) => Q.path === e || e && Q.normalized === Fn(e)
      ), C = ie.value.find((Q) => Q.path === f);
      m.node.props.componentPath = f;
      const E = String(m.node.name || "").trim();
      if (!E || E === "代码组件" || t && (E === t.name || E === t.label))
        if (C?.name)
          m.node.name = C.name;
        else {
          const _ = (String(f).split("/").pop() || "").replace(/\.(?:vue|jsx|tsx|mjs|js|ts)$/i, "");
          _ && (m.node.name = _);
        }
      i("record");
    }
    function He() {
      if (!m.node) return;
      const f = yo(x.value);
      if (!f.ok) {
        A.value = f.error;
        return;
      }
      A.value = "";
      const e = JSON.stringify(f.value, null, 2);
      m.node.props.componentProps = e, x.value = e, i("record"), i("notify", "组件参数已更新");
    }
    Se(
      () => m.node?.id,
      () => {
        m.node?.type === "custom" && R.value === "data" && (R.value = "style"), I.value = JSON.stringify(m.node?.data.rows || [], null, 2), D.value = JSON.stringify(m.node?.props.poi || [], null, 2), x.value = m.node?.props?.componentProps || "{}", v.value = "", A.value = "", J.value = null;
      },
      { immediate: !0 }
    );
    function Qe() {
      const f = m.node.data;
      if (!Me) {
        if (f.kind === "websocket") {
          i("notify", "纯前端本地模式下示例 WebSocket 不可用，请填写外部 ws:// 地址或启用后端");
          return;
        }
        f.url = location.origin + Ue("/assets/scene/sources.json"), f.path = "", f.headers = "{}", f.method = "GET", i("record"), i("notify", "已填入本地静态 JSON 示例地址");
        return;
      }
      f.url = location.origin.replace(/^http/, f.kind === "websocket" ? "ws" : "http") + (f.kind === "websocket" ? "/api/examples/ws" : "/api/examples/metrics"), f.path = "rows", f.headers = "{}", f.method = "GET", i("record");
    }
    function Je() {
      try {
        const f = JSON.parse(I.value);
        if (!Array.isArray(f)) throw Error("数据应为 JSON 数组");
        if (f.length > 2e3) throw Error("最多支持 2,000 行数据");
        m.node.data.rows = f, ["number", "progress"].includes(m.node.type) && (m.node.props.useDataValue = !0), v.value = "", i("record"), i("notify", "静态数据已更新");
      } catch (f) {
        v.value = f.message;
      }
    }
    async function Ae() {
      h.value = !0, J.value = null;
      try {
        if (m.node.data.kind === "websocket") {
          const e = Kl(m.node.data.url, m.project.variables), t = await Wl(e);
          J.value = { ok: !0, message: t.message };
          return;
        }
        const f = await Xl(
          m.node,
          { ...m.project.variables, projectId: m.project.id },
          AbortSignal.timeout(1e4),
          void 0,
          {
            request: y.request,
            transformResponse: y.transformResponse
          }
        );
        J.value = {
          ok: !0,
          message: `连接成功 · 返回 ${f.length} 行`,
          data: f.slice(0, 4)
        };
      } catch (f) {
        J.value = { ok: !1, message: f.message };
      } finally {
        h.value = !1;
      }
    }
    async function Fe() {
      B.value = !0;
      try {
        const f = await fetch(Xe("/api/metrics"), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: m.project.id,
            rows: m.node.data.rows,
            fields: m.node.data.fields
          })
        }), e = await f.json();
        if (!f.ok) throw Error(e.error);
        i("notify", "演示数据已写入你的 SQL 数据表");
      } catch (f) {
        i("notify", f.message || "数据库同步失败，请检查服务连接");
      } finally {
        B.value = !1;
      }
    }
    function Re() {
      m.node.events.push({
        id: ct(),
        on: "click",
        action: "filter",
        target: m.project.nodes.find((f) => f.id !== m.node.id)?.id || "*",
        key: "name",
        value: "$name"
      }), i("record");
    }
    function U() {
      try {
        const f = JSON.parse(D.value);
        if (!Array.isArray(f) || f.length > 30 || !f.every((e) => typeof e.name == "string" && [e.x, e.y, e.z].every(Number.isFinite)))
          throw Error("请输入最多 30 个标签，包含 name、x、y、z");
        m.node.props.poi = f, i("record"), i("notify", "POI 标签已更新");
      } catch (f) {
        i("notify", f.message);
      }
    }
    function z(f, e) {
      const t = m.project, C = Math.min(f / t.width, e / t.height), E = (f - t.width * C) / 2, q = (e - t.height * C) / 2;
      for (const Q of t.nodes)
        Q.x = Q.x * C + E, Q.y = Q.y * C + q, Q.w *= C, Q.h *= C, Q.style.padding *= C, Q.style.fontSize *= C, Q.style.radius *= C;
      t.width = f, t.height = e, i("record");
    }
    function T() {
      m.project.filters.matrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0], i("record");
    }
    return (f, e) => (r(), u("aside", wi, [
      n("div", ki, [
        d(a(la), { size: 15 }),
        n("strong", null, k(l.node ? "组件设置" : l.count > 1 ? "多选设置" : "画布设置"), 1),
        e[301] || (e[301] = n("span", null, "实时生效", -1)),
        n("button", {
          class: "aw-inspector-close",
          "aria-label": "关闭配置面板",
          onClick: e[0] || (e[0] = (t) => i("close"))
        }, [
          d(a(Bt), { size: 15 })
        ])
      ]),
      l.node ? (r(), u(j, { key: 0 }, [
        n("div", hi, [
          (r(!0), u(j, null, G(lt.value, (t) => (r(), u("button", {
            key: t.id,
            class: se({ active: R.value === t.id }),
            onClick: (C) => R.value = t.id
          }, [
            (r(), X(xe(t.icon), { size: 13 })),
            V(k(t.name), 1),
            t.id === "events" && l.node.events.length ? (r(), u("i", Ci, k(l.node.events.length), 1)) : w("", !0)
          ], 10, xi))), 128))
        ]),
        (r(), u("div", {
          class: "aw-inspector-scroll",
          key: l.node.id
        }, [
          ["scene", "globe", "model"].includes(l.node.type) || l.node.type === "custom" && l.node.props.componentMode === "code" ? (r(), u("button", {
            key: 0,
            class: "aw-primary wide",
            disabled: l.node.locked,
            onClick: e[1] || (e[1] = (t) => i("code-edit"))
          }, " 打开前端代码工作区 ↗ ", 8, Vi)) : w("", !0),
          n("div", $i, [
            n("span", null, k(l.node.type.toUpperCase()), 1),
            ye(n("input", {
              "onUpdate:modelValue": e[2] || (e[2] = (t) => l.node.name = t),
              "aria-label": "组件名称",
              maxlength: "60",
              onChange: e[3] || (e[3] = (t) => i("record"))
            }, null, 544), [
              [Ce, l.node.name]
            ])
          ]),
          R.value === "style" ? (r(), u(j, { key: 1 }, [
            n("section", Mi, [
              e[302] || (e[302] = n("h3", null, [
                V("位置与尺寸 "),
                n("span", null, "PX")
              ], -1)),
              n("div", Si, [
                d(c, {
                  modelValue: l.node.x,
                  "onUpdate:modelValue": e[4] || (e[4] = (t) => l.node.x = t),
                  label: "X",
                  min: -l.project.width,
                  max: l.project.width * 2,
                  onCommit: e[5] || (e[5] = (t) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                d(c, {
                  modelValue: l.node.y,
                  "onUpdate:modelValue": e[6] || (e[6] = (t) => l.node.y = t),
                  label: "Y",
                  min: -l.project.height,
                  max: l.project.height * 2,
                  onCommit: e[7] || (e[7] = (t) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                d(c, {
                  modelValue: l.node.w,
                  "onUpdate:modelValue": e[8] || (e[8] = (t) => l.node.w = t),
                  label: "宽度",
                  min: 20,
                  max: l.project.width * 3,
                  onCommit: e[9] || (e[9] = (t) => i("record"))
                }, null, 8, ["modelValue", "max"]),
                d(c, {
                  modelValue: l.node.h,
                  "onUpdate:modelValue": e[10] || (e[10] = (t) => l.node.h = t),
                  label: "高度",
                  min: 20,
                  max: l.project.height * 3,
                  onCommit: e[11] || (e[11] = (t) => i("record"))
                }, null, 8, ["modelValue", "max"])
              ]),
              d(c, {
                modelValue: l.node.rotation,
                "onUpdate:modelValue": e[12] || (e[12] = (t) => l.node.rotation = t),
                label: "旋转角度",
                min: -360,
                max: 360,
                unit: "°",
                onCommit: e[13] || (e[13] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(c, {
                modelValue: l.node.style.opacity,
                "onUpdate:modelValue": e[14] || (e[14] = (t) => l.node.style.opacity = t),
                label: "不透明度",
                type: "range",
                min: 0,
                max: 1,
                step: 0.05,
                onCommit: e[15] || (e[15] = (t) => i("record"))
              }, null, 8, ["modelValue"])
            ]),
            l.node.type === "custom" ? (r(), u("section", ji, [
              e[309] || (e[309] = n("h3", null, "组件引入方式", -1)),
              n("div", Ui, [
                (r(), u(j, null, G([
                  { id: "component", name: "导入项目组件" },
                  { id: "code", name: "在线代码工作区" }
                ], (t) => n("button", {
                  key: t.id,
                  type: "button",
                  class: se({ active: (l.node.props.componentMode || "component") === t.id }),
                  onClick: (C) => {
                    l.node.props.componentMode = t.id, i("record");
                  }
                }, k(t.name), 11, Li)), 64))
              ]),
              (l.node.props.componentMode || "component") === "component" ? (r(), u(j, { key: 0 }, [
                d(c, {
                  modelValue: l.node.props.componentPath,
                  "onUpdate:modelValue": e[16] || (e[16] = (t) => l.node.props.componentPath = t),
                  label: "组件地址",
                  type: "text",
                  onCommit: e[17] || (e[17] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                ie.value.length ? (r(), u(j, { key: 0 }, [
                  n("label", zi, [
                    e[304] || (e[304] = n("span", null, "从项目组件库选择", -1)),
                    n("select", {
                      value: qe.value,
                      "aria-label": "从项目组件库选择",
                      onChange: e[18] || (e[18] = (t) => Pe(t.target.value))
                    }, [
                      e[303] || (e[303] = n("option", { value: "" }, "请选择已注册的 Vue 组件…", -1)),
                      (r(!0), u(j, null, G(ie.value, (t) => (r(), u("option", {
                        key: t.path,
                        value: t.path,
                        title: t.normalized
                      }, k(t.label), 9, Ei))), 128))
                    ], 40, Ii)
                  ]),
                  e[305] || (e[305] = n("p", { class: "aw-field-note" }, [
                    V(" 在组件内通过 "),
                    n("code", null, "defineOptions({ name: '组件名称' })"),
                    V(" 或 "),
                    n("code", null, "title"),
                    V(" 可自定义此处显示的中文名称。 ")
                  ], -1))
                ], 64)) : (r(), u("p", Pi, [...e[306] || (e[306] = [
                  V(" 支持填写宿主组件地址（如 ", -1),
                  n("code", null, "@/components/screen/SalesCard.vue", -1),
                  V("、短路径 ", -1),
                  n("code", null, "SalesCard", -1),
                  V(" 或远程 ESM ", -1),
                  n("code", null, ".js", -1),
                  V(" 地址）。宿主项目可通过 ", -1),
                  n("code", null, "createAstra({ components: import.meta.glob(...) })", -1),
                  V(" 自动扫描组件库。 ", -1)
                ])])),
                e[307] || (e[307] = n("label", { class: "aw-control" }, [
                  n("span", null, "组件 Props 参数 (JSON)")
                ], -1)),
                ye(n("textarea", {
                  "onUpdate:modelValue": e[19] || (e[19] = (t) => x.value = t),
                  class: "aw-code-input",
                  rows: "5",
                  spellcheck: "false",
                  "aria-label": "组件 Props 参数 JSON"
                }, null, 512), [
                  [Ce, x.value]
                ]),
                A.value ? (r(), u("p", Ai, k(A.value), 1)) : w("", !0),
                n("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  onClick: He
                }, " 应用组件参数 ")
              ], 64)) : (r(), u(j, { key: 1 }, [
                e[308] || (e[308] = n("p", { class: "aw-field-note" }, "在隔离沙箱中直接编写 HTML / CSS / JavaScript 代码组件。", -1)),
                n("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  disabled: l.node.locked,
                  onClick: e[20] || (e[20] = (t) => i("code-edit"))
                }, " 进入前端代码工作区 ↗ ", 8, Ti)
              ], 64))
            ])) : w("", !0),
            n("section", Di, [
              e[319] || (e[319] = n("h3", null, "内容与外观", -1)),
              ["scene", "globe", "model", "map", "header", "image", "video", "svg"].includes(
                l.node.type
              ) ? w("", !0) : (r(), X(c, {
                key: 0,
                modelValue: l.node.props.title,
                "onUpdate:modelValue": e[21] || (e[21] = (t) => l.node.props.title = t),
                label: "标题",
                type: "text",
                onCommit: e[22] || (e[22] = (t) => i("record"))
              }, null, 8, ["modelValue"])),
              l.node.type !== "header" ? (r(), X(c, {
                key: 1,
                modelValue: l.node.props.showTitle,
                "onUpdate:modelValue": e[23] || (e[23] = (t) => l.node.props.showTitle = t),
                label: "显示面板标题",
                type: "toggle",
                onCommit: e[24] || (e[24] = (t) => i("record"))
              }, null, 8, ["modelValue"])) : w("", !0),
              l.node.type === "number" || l.node.type === "progress" ? (r(), u(j, { key: 2 }, [
                d(c, {
                  modelValue: l.node.props.value,
                  "onUpdate:modelValue": [
                    e[25] || (e[25] = (t) => l.node.props.value = t),
                    e[26] || (e[26] = (t) => l.node.props.useDataValue = !1)
                  ],
                  label: "指标数值",
                  step: 0.1,
                  onCommit: e[27] || (e[27] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                n("div", Ni, [
                  d(c, {
                    modelValue: l.node.props.unit,
                    "onUpdate:modelValue": e[28] || (e[28] = (t) => l.node.props.unit = t),
                    label: "单位",
                    type: "text",
                    onCommit: e[29] || (e[29] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.decimals,
                    "onUpdate:modelValue": e[30] || (e[30] = (t) => l.node.props.decimals = t),
                    label: "小数位数",
                    min: 0,
                    max: 4,
                    onCommit: e[31] || (e[31] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ]),
                d(c, {
                  modelValue: l.node.props.compact,
                  "onUpdate:modelValue": e[32] || (e[32] = (t) => l.node.props.compact = t),
                  label: "紧凑指标",
                  type: "toggle",
                  onCommit: e[33] || (e[33] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.flip,
                  "onUpdate:modelValue": e[34] || (e[34] = (t) => l.node.props.flip = t),
                  label: "数字翻动特效",
                  type: "toggle",
                  onCommit: e[35] || (e[35] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.trend,
                  "onUpdate:modelValue": e[36] || (e[36] = (t) => l.node.props.trend = t),
                  label: "变化趋势",
                  min: -100,
                  max: 100,
                  step: 0.1,
                  unit: "%",
                  onCommit: e[37] || (e[37] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : w("", !0),
              l.node.type === "text" ? (r(), u(j, { key: 3 }, [
                ye(n("textarea", {
                  "onUpdate:modelValue": e[38] || (e[38] = (t) => l.node.props.text = t),
                  class: "aw-textarea",
                  "aria-label": "文字内容",
                  rows: "3",
                  onChange: e[39] || (e[39] = (t) => i("record"))
                }, null, 544), [
                  [Ce, l.node.props.text]
                ]),
                d(c, {
                  modelValue: l.node.props.align,
                  "onUpdate:modelValue": e[40] || (e[40] = (t) => l.node.props.align = t),
                  label: "文字对齐",
                  type: "select",
                  options: [
                    { id: "left", name: "左对齐" },
                    { id: "center", name: "居中" },
                    { id: "right", name: "右对齐" }
                  ],
                  onCommit: e[41] || (e[41] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.style.gradient,
                  "onUpdate:modelValue": e[42] || (e[42] = (t) => l.node.style.gradient = t),
                  label: "渐变文字",
                  type: "toggle",
                  onCommit: e[43] || (e[43] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.style.gradient ? (r(), X(c, {
                  key: 0,
                  modelValue: l.node.style.gradientTo,
                  "onUpdate:modelValue": e[44] || (e[44] = (t) => l.node.style.gradientTo = t),
                  label: "渐变终点",
                  type: "color",
                  onCommit: e[45] || (e[45] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : w("", !0)
              ], 64)) : w("", !0),
              l.node.type === "header" ? (r(), X(bi, {
                key: 4,
                node: l.node,
                theme: l.project.theme,
                onRecord: e[46] || (e[46] = (t) => i("record")),
                onEdit: e[47] || (e[47] = (t) => i("header-edit")),
                onNotify: e[48] || (e[48] = (t) => i("notify", t))
              }, null, 8, ["node", "theme"])) : w("", !0),
              a(Mn).includes(l.node.type) ? (r(), u(j, { key: 5 }, [
                d(c, {
                  modelValue: l.node.props.legend,
                  "onUpdate:modelValue": e[49] || (e[49] = (t) => l.node.props.legend = t),
                  label: "图例",
                  type: "toggle",
                  onCommit: e[50] || (e[50] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.grid,
                  "onUpdate:modelValue": e[51] || (e[51] = (t) => l.node.props.grid = t),
                  label: "参考网格",
                  type: "toggle",
                  onCommit: e[52] || (e[52] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                ["line", "area"].includes(l.node.type) ? (r(), X(c, {
                  key: 0,
                  modelValue: l.node.props.smooth,
                  "onUpdate:modelValue": e[53] || (e[53] = (t) => l.node.props.smooth = t),
                  label: "平滑曲线",
                  type: "toggle",
                  onCommit: e[54] || (e[54] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : w("", !0),
                d(c, {
                  modelValue: l.node.props.seriesName,
                  "onUpdate:modelValue": e[55] || (e[55] = (t) => l.node.props.seriesName = t),
                  label: "主系列名称",
                  type: "text",
                  onCommit: e[56] || (e[56] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.secondaryName,
                  "onUpdate:modelValue": e[57] || (e[57] = (t) => l.node.props.secondaryName = t),
                  label: "对比系列名称",
                  type: "text",
                  onCommit: e[58] || (e[58] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.chartDesign,
                  "onUpdate:modelValue": e[59] || (e[59] = (t) => l.node.props.chartDesign = t),
                  label: "图表视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典数据图表" },
                    { id: "command", name: "全息指挥 · 光感折线" },
                    { id: "precision", name: "精密仪表 · 硬朗矩阵" },
                    { id: "botanical", name: "生态曲线 · 柔和圆角" },
                    { id: "orbital", name: "光学玻璃 · 渐变轻盈" }
                  ],
                  onCommit: e[60] || (e[60] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.type === "donut" ? (r(), X(c, {
                  key: 1,
                  modelValue: l.node.props.centerLabel,
                  "onUpdate:modelValue": e[61] || (e[61] = (t) => l.node.props.centerLabel = t),
                  label: "中心说明",
                  type: "text",
                  onCommit: e[62] || (e[62] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : w("", !0),
                l.node.type === "donut" ? (r(), X(c, {
                  key: 2,
                  modelValue: l.node.props.centerValue,
                  "onUpdate:modelValue": e[63] || (e[63] = (t) => l.node.props.centerValue = t),
                  label: "中心数值（留空自动求和）",
                  type: "text",
                  onCommit: e[64] || (e[64] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : w("", !0),
                d(c, {
                  modelValue: l.node.props.chartPalette,
                  "onUpdate:modelValue": e[65] || (e[65] = (t) => l.node.props.chartPalette = t),
                  label: "配色方式",
                  type: "select",
                  options: [
                    { id: "theme", name: "跟随主题" },
                    { id: "mono", name: "单色强调" }
                  ],
                  onCommit: e[66] || (e[66] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : w("", !0),
              ["table", "ranking"].includes(l.node.type) ? (r(), u(j, { key: 6 }, [
                d(c, {
                  modelValue: l.node.props.autoScroll,
                  "onUpdate:modelValue": e[67] || (e[67] = (t) => l.node.props.autoScroll = t),
                  label: "动态轮播",
                  type: "toggle",
                  onCommit: e[68] || (e[68] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.rows,
                  "onUpdate:modelValue": e[69] || (e[69] = (t) => l.node.props.rows = t),
                  label: "可见行数",
                  min: 1,
                  max: 12,
                  onCommit: e[70] || (e[70] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.interval,
                  "onUpdate:modelValue": e[71] || (e[71] = (t) => l.node.props.interval = t),
                  label: "单行停留",
                  min: 1,
                  max: 20,
                  unit: "s",
                  onCommit: e[72] || (e[72] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : w("", !0),
              ["image", "video", "svg"].includes(l.node.type) ? (r(), u(j, { key: 7 }, [
                d(c, {
                  modelValue: l.node.props.url,
                  "onUpdate:modelValue": e[73] || (e[73] = (t) => l.node.props.url = t),
                  label: "素材地址",
                  type: "text",
                  onCommit: e[74] || (e[74] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                n("button", {
                  class: "aw-secondary wide",
                  onClick: e[75] || (e[75] = (t) => i("assets"))
                }, [
                  d(a(Mt), { size: 13 }),
                  e[310] || (e[310] = V("从素材库选择", -1))
                ]),
                d(c, {
                  modelValue: l.node.props.objectFit,
                  "onUpdate:modelValue": e[76] || (e[76] = (t) => l.node.props.objectFit = t),
                  label: "填充方式",
                  type: "select",
                  options: [
                    { id: "contain", name: "完整显示" },
                    { id: "cover", name: "裁切填满" },
                    { id: "fill", name: "拉伸填充" }
                  ],
                  onCommit: e[77] || (e[77] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : w("", !0),
              l.node.type === "decoration" ? (r(), X(c, {
                key: 8,
                modelValue: l.node.props.decoration,
                "onUpdate:modelValue": e[78] || (e[78] = (t) => l.node.props.decoration = t),
                label: "装饰类型",
                type: "select",
                options: [
                  { id: "flow", name: "科技流光线" },
                  { id: "ring", name: "能量旋转环" }
                ],
                onCommit: e[79] || (e[79] = (t) => i("record"))
              }, null, 8, ["modelValue"])) : w("", !0),
              nt.value ? (r(), u(j, { key: 9 }, [
                ["scene", "model"].includes(l.node.type) ? (r(), u("button", {
                  key: 0,
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[80] || (e[80] = (t) => i("scene-edit", "header-edit", "code-edit"))
                }, [
                  e[311] || (e[311] = V(" 进入 3D 场景编辑 ", -1)),
                  d(a($t), { size: 13 })
                ])) : w("", !0),
                ["scene", "model"].includes(l.node.type) ? (r(), u("p", Oi, " 在当前场景中添加模型、编辑材质与交互标签。已添加 " + k(l.node.props.sceneObjects?.length || 0) + " 个对象。 ", 1)) : w("", !0),
                l.node.type === "scene" || l.node.type === "map" ? (r(), X(c, {
                  key: 2,
                  modelValue: l.node.props.variant,
                  "onUpdate:modelValue": [
                    e[81] || (e[81] = (t) => l.node.props.variant = t),
                    Ze
                  ],
                  label: "内置场景",
                  type: "select",
                  options: [
                    { id: "city", name: "数字城市" },
                    { id: "park", name: "智慧园区" },
                    { id: "industry", name: "工业产线" },
                    { id: "agriculture", name: "智慧农业" },
                    { id: "regions", name: "行政区矢量地图" },
                    { id: "machine", name: "机械传动套件" }
                  ],
                  onCommit: e[82] || (e[82] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : w("", !0),
                l.node.type === "scene" && l.node.props.variant === "regions" ? (r(), u(j, { key: 3 }, [
                  d(c, {
                    modelValue: l.node.props.geoCountry,
                    "onUpdate:modelValue": [
                      e[83] || (e[83] = (t) => l.node.props.geoCountry = t),
                      e[84] || (e[84] = (t) => l.node.props.geoRegion = "all")
                    ],
                    label: "国家边界",
                    type: "select",
                    options: [
                      { id: "china", name: "中国 · 省级行政区" },
                      { id: "japan", name: "日本 · 都道府县" }
                    ],
                    onCommit: e[85] || (e[85] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    "model-value": ze.value,
                    label: "聚焦省份",
                    type: "select",
                    options: Oe.value,
                    "onUpdate:modelValue": e[86] || (e[86] = (t) => l.node.props.geoRegion = t),
                    onCommit: e[87] || (e[87] = (t) => i("record"))
                  }, null, 8, ["model-value", "options"]),
                  ce.value ? (r(), u("p", Hi, k(ce.value), 1)) : w("", !0),
                  d(c, {
                    modelValue: l.node.props.geoDepth,
                    "onUpdate:modelValue": e[88] || (e[88] = (t) => l.node.props.geoDepth = t),
                    label: "立体挤出高度",
                    type: "range",
                    min: 0.3,
                    max: 5,
                    step: 0.1,
                    onCommit: e[89] || (e[89] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : w("", !0),
                l.node.type === "scene" && l.node.props.variant === "machine" ? (r(), u(j, { key: 4 }, [
                  d(c, {
                    modelValue: l.node.props.machineExplode,
                    "onUpdate:modelValue": e[90] || (e[90] = (t) => l.node.props.machineExplode = t),
                    label: "机械拆解程度",
                    type: "range",
                    min: 0,
                    max: 1,
                    step: 0.05,
                    onCommit: e[91] || (e[91] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.machineCutaway,
                    "onUpdate:modelValue": e[92] || (e[92] = (t) => l.node.props.machineCutaway = t),
                    label: "剖面显示",
                    type: "toggle",
                    onCommit: e[93] || (e[93] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.machineWireframe,
                    "onUpdate:modelValue": e[94] || (e[94] = (t) => l.node.props.machineWireframe = t),
                    label: "线框显示",
                    type: "toggle",
                    onCommit: e[95] || (e[95] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.machineRunning,
                    "onUpdate:modelValue": e[96] || (e[96] = (t) => l.node.props.machineRunning = t),
                    label: "传动系统运转",
                    type: "toggle",
                    onCommit: e[97] || (e[97] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : w("", !0),
                l.node.type === "globe" ? (r(), u(j, { key: 5 }, [
                  d(c, {
                    "model-value": l.node.props.surfaceColor || l.node.style.accent || "#092b3c",
                    label: "地球主体颜色",
                    type: "color",
                    "onUpdate:modelValue": e[98] || (e[98] = (t) => l.node.props.surfaceColor = t),
                    onCommit: e[99] || (e[99] = (t) => i("record"))
                  }, null, 8, ["model-value"]),
                  l.node.props.surfaceColor ? (r(), u("button", {
                    key: 0,
                    class: "aw-inspector-link",
                    onClick: e[100] || (e[100] = (t) => {
                      l.node.props.surfaceColor = "", i("record");
                    })
                  }, " 恢复自动配色 ")) : w("", !0),
                  e[312] || (e[312] = n("p", { class: "aw-field-note" }, " 主体颜色直接修改球面材质；下方强调颜色控制边界、光晕与装饰。 ", -1))
                ], 64)) : w("", !0),
                d(c, {
                  modelValue: l.node.props.sceneStyle,
                  "onUpdate:modelValue": e[101] || (e[101] = (t) => l.node.props.sceneStyle = t),
                  label: "场景视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典能量光圈" },
                    { id: "command", name: "全息城市" },
                    { id: "precision", name: "精密车间" },
                    { id: "botanical", name: "生态测绘" },
                    { id: "orbital", name: "空间光学" }
                  ],
                  onCommit: e[102] || (e[102] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.showHUD,
                  "onUpdate:modelValue": e[103] || (e[103] = (t) => l.node.props.showHUD = t),
                  label: "空间信息装饰",
                  type: "toggle",
                  onCommit: e[104] || (e[104] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.props.showHUD ? (r(), u(j, { key: 6 }, [
                  d(c, {
                    modelValue: l.node.props.sceneTitle,
                    "onUpdate:modelValue": e[105] || (e[105] = (t) => l.node.props.sceneTitle = t),
                    label: "场景标题",
                    type: "text",
                    onCommit: e[106] || (e[106] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.sceneCode,
                    "onUpdate:modelValue": e[107] || (e[107] = (t) => l.node.props.sceneCode = t),
                    label: "场景编号",
                    type: "text",
                    onCommit: e[108] || (e[108] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.sceneNote,
                    "onUpdate:modelValue": e[109] || (e[109] = (t) => l.node.props.sceneNote = t),
                    label: "底部说明",
                    type: "text",
                    onCommit: e[110] || (e[110] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : w("", !0),
                d(c, {
                  modelValue: l.node.props.fov,
                  "onUpdate:modelValue": e[111] || (e[111] = (t) => l.node.props.fov = t),
                  label: "镜头视野",
                  type: "range",
                  min: 20,
                  max: 70,
                  unit: "°",
                  onCommit: e[112] || (e[112] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.autoRotate,
                  "onUpdate:modelValue": e[113] || (e[113] = (t) => l.node.props.autoRotate = t),
                  label: "定速巡航",
                  type: "toggle",
                  onCommit: e[114] || (e[114] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.rotateSpeed,
                  "onUpdate:modelValue": e[115] || (e[115] = (t) => l.node.props.rotateSpeed = t),
                  label: "巡航速度",
                  type: "range",
                  min: 0.05,
                  max: 2,
                  step: 0.05,
                  onCommit: e[116] || (e[116] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.energy,
                  "onUpdate:modelValue": e[117] || (e[117] = (t) => l.node.props.energy = t),
                  label: "能量光圈",
                  type: "toggle",
                  onCommit: e[118] || (e[118] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.shader,
                  "onUpdate:modelValue": e[119] || (e[119] = (t) => l.node.props.shader = t),
                  label: "Shader 扫描材质",
                  type: "toggle",
                  onCommit: e[120] || (e[120] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.material,
                  "onUpdate:modelValue": e[121] || (e[121] = (t) => l.node.props.material = t),
                  label: "模型材质",
                  type: "select",
                  options: [
                    { id: "original", name: "原始材质" },
                    { id: "glass", name: "光学玻璃" },
                    { id: "white", name: "建筑白模" },
                    { id: "metal", name: "金属质感" },
                    { id: "energy", name: "能量发光" }
                  ],
                  onCommit: e[122] || (e[122] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.ambient,
                  "onUpdate:modelValue": e[123] || (e[123] = (t) => l.node.props.ambient = t),
                  label: "环境光",
                  type: "range",
                  min: 0,
                  max: 5,
                  step: 0.1,
                  onCommit: e[124] || (e[124] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.directional,
                  "onUpdate:modelValue": e[125] || (e[125] = (t) => l.node.props.directional = t),
                  label: "平行光",
                  type: "range",
                  min: 0,
                  max: 8,
                  step: 0.1,
                  onCommit: e[126] || (e[126] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.shadows,
                  "onUpdate:modelValue": e[127] || (e[127] = (t) => l.node.props.shadows = t),
                  label: "柔和阴影",
                  type: "toggle",
                  onCommit: e[128] || (e[128] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.reflectionIntensity,
                  "onUpdate:modelValue": e[129] || (e[129] = (t) => l.node.props.reflectionIntensity = t),
                  label: "环境反射",
                  type: "range",
                  min: 0,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[130] || (e[130] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.exposure,
                  "onUpdate:modelValue": e[131] || (e[131] = (t) => l.node.props.exposure = t),
                  label: "镜头曝光",
                  type: "range",
                  min: 0.6,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[132] || (e[132] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.adaptiveQuality,
                  "onUpdate:modelValue": e[133] || (e[133] = (t) => l.node.props.adaptiveQuality = t),
                  label: "自适应性能",
                  type: "toggle",
                  onCommit: e[134] || (e[134] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.props.terrain,
                  "onUpdate:modelValue": e[135] || (e[135] = (t) => l.node.props.terrain = t),
                  label: "概念地形起伏",
                  type: "range",
                  min: 0,
                  max: 10,
                  step: 0.5,
                  onCommit: e[136] || (e[136] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                n("details", Ri, [
                  e[313] || (e[313] = n("summary", null, "初始视角与定点聚焦", -1)),
                  n("div", Bi, [
                    (r(!0), u(j, null, G(l.node.props.camera, (t, C) => (r(), X(c, {
                      key: "camera" + C,
                      modelValue: l.node.props.camera[C],
                      "onUpdate:modelValue": (E) => l.node.props.camera[C] = E,
                      label: "相机 " + ["X", "Y", "Z"][C],
                      min: -160,
                      max: 160,
                      step: 0.5,
                      onCommit: e[137] || (e[137] = (E) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128)),
                    (r(!0), u(j, null, G(l.node.props.target, (t, C) => (r(), X(c, {
                      key: "target" + C,
                      modelValue: l.node.props.target[C],
                      "onUpdate:modelValue": (E) => l.node.props.target[C] = E,
                      label: "目标 " + ["X", "Y", "Z"][C],
                      min: -100,
                      max: 100,
                      step: 0.5,
                      onCommit: e[138] || (e[138] = (E) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128))
                  ])
                ]),
                d(c, {
                  modelValue: l.node.props.quality,
                  "onUpdate:modelValue": e[139] || (e[139] = (t) => l.node.props.quality = t),
                  label: "渲染质量",
                  type: "select",
                  options: [
                    { id: "performance", name: "流畅 · 最高 30fps / 1×" },
                    { id: "balanced", name: "均衡 · 最高 30fps / 1.5×" },
                    { id: "high", name: "细腻 · 最高 60fps / 2×" }
                  ],
                  onCommit: e[140] || (e[140] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.type === "model" ? (r(), u(j, { key: 7 }, [
                  d(c, {
                    modelValue: l.node.props.url,
                    "onUpdate:modelValue": e[141] || (e[141] = (t) => l.node.props.url = t),
                    label: "GLB / glTF 地址",
                    type: "text",
                    onCommit: e[142] || (e[142] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  n("button", {
                    class: "aw-secondary wide",
                    onClick: e[143] || (e[143] = (t) => i("assets"))
                  }, " 从素材库选择模型"),
                  d(c, {
                    modelValue: l.node.props.modelScale,
                    "onUpdate:modelValue": e[144] || (e[144] = (t) => l.node.props.modelScale = t),
                    label: "模型缩放",
                    type: "range",
                    min: 0.1,
                    max: 4,
                    step: 0.1,
                    onCommit: e[145] || (e[145] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.modelSpin,
                    "onUpdate:modelValue": e[146] || (e[146] = (t) => l.node.props.modelSpin = t),
                    label: "模型自转",
                    type: "toggle",
                    onCommit: e[147] || (e[147] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.modelAnimation,
                    "onUpdate:modelValue": e[148] || (e[148] = (t) => l.node.props.modelAnimation = t),
                    label: "播放模型动画",
                    type: "toggle",
                    onCommit: e[149] || (e[149] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.draco,
                    "onUpdate:modelValue": e[150] || (e[150] = (t) => l.node.props.draco = t),
                    label: "启用 Draco 解码",
                    type: "toggle",
                    onCommit: e[151] || (e[151] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : w("", !0),
                n("details", qi, [
                  e[314] || (e[314] = n("summary", null, "POI 标签与场景交互", -1)),
                  d(c, {
                    modelValue: l.node.props.showPOI,
                    "onUpdate:modelValue": e[152] || (e[152] = (t) => l.node.props.showPOI = t),
                    label: "显示空间标签",
                    type: "toggle",
                    onCommit: e[153] || (e[153] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  e[315] || (e[315] = n("p", { class: "aw-field-note" }, "预览中点击标签或模型区域，弹出数据卡片并平滑聚焦。", -1)),
                  l.node.type === "model" ? (r(), u(j, { key: 0 }, [
                    ye(n("textarea", {
                      "onUpdate:modelValue": e[154] || (e[154] = (t) => D.value = t),
                      class: "aw-code-input",
                      rows: "7",
                      "aria-label": "POI 标签 JSON"
                    }, null, 512), [
                      [Ce, D.value]
                    ]),
                    n("button", {
                      class: "aw-secondary wide",
                      onClick: U
                    }, " 应用 POI 标签 ")
                  ], 64)) : w("", !0)
                ]),
                l.node.type === "map" ? (r(), u(j, { key: 8 }, [
                  d(c, {
                    modelValue: l.node.props.mapEngine,
                    "onUpdate:modelValue": e[155] || (e[155] = (t) => l.node.props.mapEngine = t),
                    label: "地图引擎",
                    type: "select",
                    options: [
                      { id: "mapbox", name: "Mapbox · 3D 地理地图" },
                      { id: "leaflet", name: "Leaflet · 卫星 / OSM" }
                    ],
                    onCommit: e[156] || (e[156] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  l.node.props.mapEngine === "leaflet" ? (r(), u(j, { key: 0 }, [
                    d(c, {
                      modelValue: l.node.props.tileLayer,
                      "onUpdate:modelValue": e[157] || (e[157] = (t) => l.node.props.tileLayer = t),
                      label: "默认底图",
                      type: "select",
                      options: [
                        { id: "satellite", name: "Esri 卫星影像" },
                        { id: "street", name: "OpenStreetMap 街道" }
                      ],
                      onCommit: e[158] || (e[158] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    d(c, {
                      modelValue: l.node.props.gisOverlays,
                      "onUpdate:modelValue": e[159] || (e[159] = (t) => l.node.props.gisOverlays = t),
                      label: "监测点与覆盖范围",
                      type: "toggle",
                      onCommit: e[160] || (e[160] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    n("div", Ji, [
                      d(c, {
                        modelValue: l.node.props.lng,
                        "onUpdate:modelValue": e[161] || (e[161] = (t) => l.node.props.lng = t),
                        label: "经度",
                        min: -180,
                        max: 180,
                        step: 1e-3,
                        onCommit: e[162] || (e[162] = (t) => i("record"))
                      }, null, 8, ["modelValue"]),
                      d(c, {
                        modelValue: l.node.props.lat,
                        "onUpdate:modelValue": e[163] || (e[163] = (t) => l.node.props.lat = t),
                        label: "纬度",
                        min: -85,
                        max: 85,
                        step: 1e-3,
                        onCommit: e[164] || (e[164] = (t) => i("record"))
                      }, null, 8, ["modelValue"]),
                      d(c, {
                        modelValue: l.node.props.zoom,
                        "onUpdate:modelValue": e[165] || (e[165] = (t) => l.node.props.zoom = t),
                        label: "地图层级",
                        min: 1,
                        max: 20,
                        step: 0.1,
                        onCommit: e[166] || (e[166] = (t) => i("record"))
                      }, null, 8, ["modelValue"])
                    ]),
                    e[316] || (e[316] = n("p", { class: "aw-field-note" }, " 静态数据中填写 name、lat、lng、value、status，可选 radius（米），即可配置监测点与点击详情。底图需要联网。 ", -1))
                  ], 64)) : w("", !0)
                ], 64)) : w("", !0),
                l.node.type === "map" && l.node.props.mapEngine !== "leaflet" ? (r(), u("details", Fi, [
                  e[317] || (e[317] = n("summary", null, "Mapbox 地理数据", -1)),
                  e[318] || (e[318] = n("p", { class: "aw-field-note" }, " 输入公开的 pk Token，启用真实地图、建筑白模与 DEM。未连接时展示概念场景。 ", -1)),
                  d(c, {
                    modelValue: l.node.props.mapToken,
                    "onUpdate:modelValue": e[167] || (e[167] = (t) => l.node.props.mapToken = t),
                    label: "公开 Mapbox Token",
                    type: "password",
                    onCommit: e[168] || (e[168] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.mapStyle,
                    "onUpdate:modelValue": e[169] || (e[169] = (t) => l.node.props.mapStyle = t),
                    label: "地图样式 URL",
                    type: "text",
                    onCommit: e[170] || (e[170] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  n("div", Gi, [
                    d(c, {
                      modelValue: l.node.props.lng,
                      "onUpdate:modelValue": e[171] || (e[171] = (t) => l.node.props.lng = t),
                      label: "经度",
                      min: -180,
                      max: 180,
                      step: 1e-3,
                      onCommit: e[172] || (e[172] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    d(c, {
                      modelValue: l.node.props.lat,
                      "onUpdate:modelValue": e[173] || (e[173] = (t) => l.node.props.lat = t),
                      label: "纬度",
                      min: -85,
                      max: 85,
                      step: 1e-3,
                      onCommit: e[174] || (e[174] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    d(c, {
                      modelValue: l.node.props.zoom,
                      "onUpdate:modelValue": e[175] || (e[175] = (t) => l.node.props.zoom = t),
                      label: "地图层级",
                      min: 1,
                      max: 22,
                      step: 0.1,
                      onCommit: e[176] || (e[176] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    d(c, {
                      modelValue: l.node.props.pitch,
                      "onUpdate:modelValue": e[177] || (e[177] = (t) => l.node.props.pitch = t),
                      label: "俯仰角",
                      min: 0,
                      max: 85,
                      onCommit: e[178] || (e[178] = (t) => i("record"))
                    }, null, 8, ["modelValue"])
                  ]),
                  d(c, {
                    modelValue: l.node.props.bearing,
                    "onUpdate:modelValue": e[179] || (e[179] = (t) => l.node.props.bearing = t),
                    label: "方位角",
                    min: -180,
                    max: 180,
                    onCommit: e[180] || (e[180] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.buildings,
                    "onUpdate:modelValue": e[181] || (e[181] = (t) => l.node.props.buildings = t),
                    label: "3D 建筑白模",
                    type: "toggle",
                    onCommit: e[182] || (e[182] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.props.dem,
                    "onUpdate:modelValue": e[183] || (e[183] = (t) => l.node.props.dem = t),
                    label: "DEM 地形",
                    type: "toggle",
                    onCommit: e[184] || (e[184] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ])) : w("", !0)
              ], 64)) : w("", !0),
              g.value?.inspector ? (r(), X(xe(g.value.inspector), {
                key: 10,
                node: l.node,
                project: l.project,
                onRecord: e[185] || (e[185] = (t) => i("record")),
                onNotify: e[186] || (e[186] = (t) => i("notify", t))
              }, null, 40, ["node", "project"])) : w("", !0)
            ]),
            n("section", Ki, [
              n("h3", null, k(l.node.type === "header" ? "外层容器与边框" : "面板与边框"), 1),
              l.node.type !== "header" ? (r(), u(j, { key: 0 }, [
                d(c, {
                  modelValue: l.node.style.skin,
                  "onUpdate:modelValue": e[187] || (e[187] = (t) => l.node.style.skin = t),
                  label: "面板风格",
                  type: "select",
                  options: [
                    { id: "default", name: "简约通用" },
                    { id: "command", name: "全息指挥舱" },
                    { id: "precision", name: "精密生产控制台" },
                    { id: "botanical", name: "有机生态" },
                    { id: "orbital", name: "光学玻璃" }
                  ],
                  onCommit: e[188] || (e[188] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.style.background,
                  "onUpdate:modelValue": e[189] || (e[189] = (t) => l.node.style.background = t),
                  label: "面板背景",
                  type: "toggle",
                  onCommit: e[190] || (e[190] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.style.border,
                  "onUpdate:modelValue": e[191] || (e[191] = (t) => l.node.style.border = t),
                  label: "边框样式",
                  type: "select",
                  options: a(on),
                  onCommit: e[192] || (e[192] = (t) => i("record"))
                }, null, 8, ["modelValue", "options"]),
                d(c, {
                  modelValue: l.node.style.texture,
                  "onUpdate:modelValue": e[193] || (e[193] = (t) => l.node.style.texture = t),
                  label: "面板材质",
                  type: "select",
                  options: [
                    { id: "none", name: "纯净玻璃" },
                    { id: "grid", name: "精密网格" },
                    { id: "diagonal", name: "斜纹科技" },
                    { id: "image", name: "科技纹理图片" }
                  ],
                  onCommit: e[194] || (e[194] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.style.backgroundImage,
                  "onUpdate:modelValue": e[195] || (e[195] = (t) => l.node.style.backgroundImage = t),
                  label: "自定义面板背景 URL",
                  type: "text",
                  onCommit: e[196] || (e[196] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.style.bgOpacity,
                  "onUpdate:modelValue": e[197] || (e[197] = (t) => l.node.style.bgOpacity = t),
                  label: "背景强度",
                  type: "range",
                  min: 0,
                  max: 100,
                  unit: "%",
                  onCommit: e[198] || (e[198] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : w("", !0),
              l.node.type === "header" ? (r(), X(c, {
                key: 1,
                modelValue: l.node.style.border,
                "onUpdate:modelValue": e[199] || (e[199] = (t) => l.node.style.border = t),
                label: "边框样式",
                type: "select",
                options: a(on).filter((t) => t.id !== "solid"),
                onCommit: e[200] || (e[200] = (t) => i("record"))
              }, null, 8, ["modelValue", "options"])) : w("", !0),
              n("div", Wi, [
                d(c, {
                  modelValue: l.node.style.radius,
                  "onUpdate:modelValue": e[201] || (e[201] = (t) => l.node.style.radius = t),
                  label: "圆角",
                  min: 0,
                  max: 80,
                  onCommit: e[202] || (e[202] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.style.padding,
                  "onUpdate:modelValue": e[203] || (e[203] = (t) => l.node.style.padding = t),
                  label: "内边距",
                  min: 0,
                  max: 100,
                  onCommit: e[204] || (e[204] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              l.node.type !== "header" || l.node.style.border !== "none" || l.node.style.glow > 0 ? (r(), X(c, {
                key: 2,
                "model-value": l.node.style.accent || a(st).find((t) => t.id === l.project.theme)?.accent,
                label: l.node.type === "header" ? "边框与辉光颜色" : "强调颜色",
                type: "color",
                "onUpdate:modelValue": e[205] || (e[205] = (t) => l.node.style.accent = t),
                onCommit: e[206] || (e[206] = (t) => i("record"))
              }, null, 8, ["model-value", "label"])) : w("", !0),
              d(c, {
                modelValue: l.node.style.shadow,
                "onUpdate:modelValue": e[207] || (e[207] = (t) => l.node.style.shadow = t),
                label: "面板阴影",
                type: "range",
                min: 0,
                max: 80,
                unit: "px",
                onCommit: e[208] || (e[208] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(c, {
                modelValue: l.node.style.glow,
                "onUpdate:modelValue": e[209] || (e[209] = (t) => l.node.style.glow = t),
                label: "局部辉光",
                type: "range",
                min: 0,
                max: 15,
                unit: "px",
                onCommit: e[210] || (e[210] = (t) => i("record"))
              }, null, 8, ["modelValue"])
            ]),
            l.node.type !== "header" ? (r(), u("details", Xi, [
              e[320] || (e[320] = n("summary", null, "字体与细节", -1)),
              d(c, {
                modelValue: l.node.style.fontFamily,
                "onUpdate:modelValue": e[211] || (e[211] = (t) => l.node.style.fontFamily = t),
                label: "字体",
                type: "select",
                options: [
                  { id: "sans-serif", name: "系统无衬线" },
                  { id: "PingFang SC", name: "苹方" },
                  { id: "Microsoft YaHei", name: "微软雅黑" },
                  { id: "monospace", name: "等宽字体" },
                  { id: "serif", name: "衬线字体" }
                ],
                onCommit: e[212] || (e[212] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              n("div", Yi, [
                d(c, {
                  modelValue: l.node.style.fontSize,
                  "onUpdate:modelValue": e[213] || (e[213] = (t) => l.node.style.fontSize = t),
                  label: "文字字号",
                  min: 8,
                  max: 160,
                  onCommit: e[214] || (e[214] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(c, {
                  modelValue: l.node.style.fontWeight,
                  "onUpdate:modelValue": e[215] || (e[215] = (t) => l.node.style.fontWeight = t),
                  label: "字重",
                  type: "select",
                  options: [300, 400, 500, 600, 700],
                  onCommit: e[216] || (e[216] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              d(c, {
                "model-value": l.node.style.color || a(st).find((t) => t.id === l.project.theme)?.text,
                label: "文字颜色",
                type: "color",
                "onUpdate:modelValue": e[217] || (e[217] = (t) => l.node.style.color = t),
                onCommit: e[218] || (e[218] = (t) => i("record"))
              }, null, 8, ["model-value"])
            ])) : w("", !0)
          ], 64)) : w("", !0),
          R.value === "data" && l.node.type !== "custom" ? (r(), u(j, { key: 2 }, [
            n("section", Zi, [
              n("h3", null, [
                e[321] || (e[321] = V("数据来源 ", -1)),
                d(a(wn), { size: 13 })
              ]),
              n("div", Qi, [
                (r(), u(j, null, G([
                  { id: "static", name: "静态 JSON" },
                  { id: "http", name: "HTTP API" },
                  { id: "sql", name: "SQL 数据库" },
                  { id: "websocket", name: "WebSocket" }
                ], (t) => n("button", {
                  key: t.id,
                  class: se({ active: l.node.data.kind === t.id }),
                  onClick: (C) => {
                    l.node.data.kind = t.id, i("record");
                  }
                }, k(t.name), 11, _i)), 64))
              ]),
              l.node.data.kind === "static" ? (r(), u(j, { key: 0 }, [
                ye(n("textarea", {
                  "onUpdate:modelValue": e[219] || (e[219] = (t) => I.value = t),
                  class: "aw-code-input",
                  rows: "15",
                  spellcheck: "false",
                  "aria-label": "静态数据 JSON"
                }, null, 512), [
                  [Ce, I.value]
                ]),
                v.value ? (r(), u("p", es, k(v.value), 1)) : w("", !0),
                n("button", {
                  class: "aw-primary wide",
                  onClick: Je
                }, "应用数据")
              ], 64)) : l.node.data.kind === "sql" ? (r(), u(j, { key: 1 }, [
                a(Me) ? w("", !0) : (r(), u("p", ts, " SQL 数据查询与写入功能依赖独立后端（请在 .env.local 启用 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server）。 ")),
                e[322] || (e[322] = n("p", { class: "aw-field-note" }, " 通过服务端安全查询你自己的 screen_metrics 数据表，支持 SELECT、筛选、聚合与排序。外部数据库可经 HTTP SQL 网关接入。 ", -1)),
                ye(n("textarea", {
                  "onUpdate:modelValue": e[220] || (e[220] = (t) => l.node.data.sql = t),
                  class: "aw-code-input",
                  rows: "6",
                  spellcheck: "false",
                  "aria-label": "SQL 查询",
                  onChange: e[221] || (e[221] = (t) => i("record"))
                }, null, 544), [
                  [Ce, l.node.data.sql]
                ]),
                d(c, {
                  modelValue: l.node.data.params,
                  "onUpdate:modelValue": e[222] || (e[222] = (t) => l.node.data.params = t),
                  label: "查询参数 JSON",
                  type: "text",
                  onCommit: e[223] || (e[223] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                n("button", {
                  class: "aw-secondary wide",
                  disabled: B.value || !a(Me),
                  onClick: Fe
                }, k(a(Me) ? B.value ? "正在写入 SQL 数据…" : "将当前静态数据写入 SQL 表" : "未连接后端（仅云端/联调模式可用）"), 9, ns)
              ], 64)) : (r(), u(j, { key: 2 }, [
                d(c, {
                  modelValue: l.node.data.url,
                  "onUpdate:modelValue": e[224] || (e[224] = (t) => l.node.data.url = t),
                  label: l.node.data.kind === "websocket" ? "WebSocket 地址" : "接口 URL",
                  type: "text",
                  onCommit: e[225] || (e[225] = (t) => i("record"))
                }, null, 8, ["modelValue", "label"]),
                n("button", {
                  class: "aw-inspector-link",
                  onClick: Qe
                }, [
                  e[323] || (e[323] = V(" 使用本地演示数据源 ", -1)),
                  d(a(Jt), { size: 12 })
                ]),
                e[324] || (e[324] = n("p", { class: "aw-field-note" }, " 支持变量：{{region}}、{{period}}。私有服务凭证请放在自己的 API 代理。 ", -1)),
                l.node.data.kind === "http" ? (r(), u(j, { key: 0 }, [
                  d(c, {
                    modelValue: l.node.data.method,
                    "onUpdate:modelValue": e[226] || (e[226] = (t) => l.node.data.method = t),
                    label: "请求方法",
                    type: "select",
                    options: ["GET", "POST"],
                    onCommit: e[227] || (e[227] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(c, {
                    modelValue: l.node.data.headers,
                    "onUpdate:modelValue": e[228] || (e[228] = (t) => l.node.data.headers = t),
                    label: "请求头 JSON",
                    type: "text",
                    onCommit: e[229] || (e[229] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : w("", !0),
                d(c, {
                  modelValue: l.node.data.path,
                  "onUpdate:modelValue": e[230] || (e[230] = (t) => l.node.data.path = t),
                  label: "响应数组路径",
                  type: "text",
                  onCommit: e[231] || (e[231] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                e[325] || (e[325] = n("p", { class: "aw-field-note" }, " 例如 data.items；留空表示根数组。WebSocket 每条推送应为 JSON。 ", -1))
              ], 64)),
              l.node.data.kind !== "static" ? (r(), u(j, { key: 3 }, [
                l.node.data.kind !== "websocket" ? (r(), X(c, {
                  key: 0,
                  modelValue: l.node.data.poll,
                  "onUpdate:modelValue": e[232] || (e[232] = (t) => l.node.data.poll = t),
                  label: "自动刷新周期",
                  min: 5,
                  max: 86400,
                  unit: "s",
                  onCommit: e[233] || (e[233] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : w("", !0),
                n("button", {
                  class: "aw-primary wide",
                  disabled: h.value || B.value,
                  onClick: Ae
                }, [
                  d(a(Jt), { size: 13 }),
                  V(k(h.value ? "正在测试…" : l.node.data.kind === "websocket" ? "测试 WebSocket 握手" : "测试连接"), 1)
                ], 8, ls),
                J.value ? (r(), u("div", {
                  key: 1,
                  class: se(["aw-test-result", { error: !J.value.ok }])
                }, [
                  (r(), X(xe(J.value.ok ? a(yl) : a($o)), { size: 13 })),
                  V(k(J.value.message) + " ", 1),
                  J.value.data ? (r(), u("pre", os, k(JSON.stringify(J.value.data, null, 2)), 1)) : w("", !0)
                ], 2)) : w("", !0)
              ], 64)) : w("", !0)
            ]),
            n("section", as, [
              e[326] || (e[326] = n("h3", null, "字段映射", -1)),
              d(c, {
                modelValue: l.node.data.fields.name,
                "onUpdate:modelValue": e[234] || (e[234] = (t) => l.node.data.fields.name = t),
                label: "名称字段",
                type: "text",
                onCommit: e[235] || (e[235] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(c, {
                modelValue: l.node.data.fields.value,
                "onUpdate:modelValue": e[236] || (e[236] = (t) => l.node.data.fields.value = t),
                label: "数值字段",
                type: "text",
                onCommit: e[237] || (e[237] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(c, {
                modelValue: l.node.data.fields.secondary,
                "onUpdate:modelValue": e[238] || (e[238] = (t) => l.node.data.fields.secondary = t),
                label: "对比字段",
                type: "text",
                onCommit: e[239] || (e[239] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(c, {
                modelValue: l.node.data.maxRows,
                "onUpdate:modelValue": e[240] || (e[240] = (t) => l.node.data.maxRows = t),
                label: "最大数据行数",
                min: 1,
                max: 2e3,
                onCommit: e[241] || (e[241] = (t) => i("record"))
              }, null, 8, ["modelValue"])
            ])
          ], 64)) : w("", !0),
          R.value === "events" ? (r(), u("section", is, [
            n("h3", null, [
              e[327] || (e[327] = V("交互与联动 ", -1)),
              d(a(il), { size: 13 })
            ]),
            e[329] || (e[329] = n("p", { class: "aw-field-note" }, " 在实时预览中点击或悬浮此组件，触发其他组件更新。图表、列表与 POI 会传递选中数据。 ", -1)),
            (r(!0), u(j, null, G(l.node.events, (t, C) => (r(), u("div", {
              key: t.id,
              class: "aw-event-card"
            }, [
              n("div", null, [
                n("strong", null, "联动 " + k(C + 1), 1),
                n("button", {
                  "aria-label": "删除联动",
                  onClick: (E) => {
                    l.node.events.splice(C, 1), i("record");
                  }
                }, [
                  d(a(ft), { size: 12 })
                ], 8, ss)
              ]),
              d(c, {
                modelValue: t.on,
                "onUpdate:modelValue": (E) => t.on = E,
                label: "触发事件",
                type: "select",
                options: [
                  { id: "click", name: "点击" },
                  { id: "hover", name: "悬浮" }
                ],
                onCommit: e[242] || (e[242] = (E) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              d(c, {
                modelValue: t.action,
                "onUpdate:modelValue": (E) => t.action = E,
                label: "执行动作",
                type: "select",
                options: [
                  { id: "filter", name: "数据筛选" },
                  { id: "refresh", name: "刷新数据" },
                  { id: "toggle", name: "显示 / 隐藏" },
                  { id: "drill", name: "数据下钻" },
                  { id: "link", name: "打开链接" },
                  { id: "emit", name: "通知宿主事件" }
                ],
                onCommit: e[243] || (e[243] = (E) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              ["link", "emit"].includes(t.action) ? w("", !0) : (r(), X(c, {
                key: 0,
                modelValue: t.target,
                "onUpdate:modelValue": (E) => t.target = E,
                label: "目标组件",
                type: "select",
                options: [
                  { id: "*", name: "全部组件" },
                  ...l.project.nodes.filter((E) => E.id !== l.node.id).map((E) => ({ id: E.id, name: E.name }))
                ],
                onCommit: e[244] || (e[244] = (E) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])),
              ["filter", "drill", "emit"].includes(t.action) ? (r(), X(c, {
                key: 1,
                modelValue: t.key,
                "onUpdate:modelValue": (E) => t.key = E,
                label: t.action === "drill" ? "子数据字段" : t.action === "emit" ? "事件名称" : "筛选字段",
                type: "text",
                onCommit: e[245] || (e[245] = (E) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : w("", !0),
              ["filter", "link", "emit"].includes(t.action) ? (r(), X(c, {
                key: 2,
                modelValue: t.value,
                "onUpdate:modelValue": (E) => t.value = E,
                label: t.action === "link" ? "链接地址" : "取值表达式",
                type: "text",
                onCommit: e[246] || (e[246] = (E) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : w("", !0),
              ["filter", "emit"].includes(t.action) ? (r(), u("small", rs, "$name / $value 表示选中项的数据。")) : w("", !0)
            ]))), 128)),
            n("button", {
              class: "aw-secondary wide",
              onClick: Re
            }, [
              d(a(Ye), { size: 13 }),
              e[328] || (e[328] = V("添加联动", -1))
            ])
          ])) : w("", !0)
        ]))
      ], 64)) : (r(), u("div", ds, [
        n("div", us, [
          n("span", null, k(l.count > 1 ? "MULTIPLE SELECTION" : "CANVAS SETTINGS"), 1),
          n("h2", null, k(l.count > 1 ? "已选择 " + l.count + " 个组件" : "让画面，自成一格。"), 1),
          n("p", null, k(l.count > 1 ? "支持批量统一外观与尺寸，或使用工具栏对齐排列。" : "从主题开始，每一处细节都可调整。"), 1)
        ]),
        l.count > 1 && l.selected.length > 1 ? (r(), u("section", ms, [
          n("h3", null, [
            e[330] || (e[330] = V(" 批量样式与尺寸 ", -1)),
            n("span", null, "BATCH · " + k(l.selected.length), 1)
          ]),
          d(c, {
            modelValue: N.value,
            "onUpdate:modelValue": [
              e[247] || (e[247] = (t) => N.value = t),
              e[248] || (e[248] = (t) => Ve("border", t))
            ],
            label: "统一边框",
            type: "select",
            options: a(on)
          }, null, 8, ["modelValue", "options"]),
          n("div", ps, [
            d(c, {
              modelValue: te.value,
              "onUpdate:modelValue": e[249] || (e[249] = (t) => te.value = t),
              label: "统一宽度",
              min: 20,
              max: l.project.width * 3,
              onCommit: e[250] || (e[250] = (t) => Ee("w", te.value))
            }, null, 8, ["modelValue", "max"]),
            d(c, {
              modelValue: Z.value,
              "onUpdate:modelValue": e[251] || (e[251] = (t) => Z.value = t),
              label: "统一高度",
              min: 20,
              max: l.project.height * 3,
              onCommit: e[252] || (e[252] = (t) => Ee("h", Z.value))
            }, null, 8, ["modelValue", "max"])
          ]),
          d(c, {
            modelValue: de.value,
            "onUpdate:modelValue": e[253] || (e[253] = (t) => de.value = t),
            label: "不透明度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[254] || (e[254] = (t) => Ve("opacity", de.value))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: me.value,
            "onUpdate:modelValue": e[255] || (e[255] = (t) => me.value = t),
            label: "背景浓度",
            type: "range",
            min: 0,
            max: 100,
            unit: "%",
            onCommit: e[256] || (e[256] = (t) => Ve("bgOpacity", me.value))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: ue.value,
            "onUpdate:modelValue": e[257] || (e[257] = (t) => ue.value = t),
            label: "圆角",
            type: "range",
            min: 0,
            max: 80,
            unit: "px",
            onCommit: e[258] || (e[258] = (t) => Ve("radius", ue.value))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: we.value,
            "onUpdate:modelValue": e[259] || (e[259] = (t) => we.value = t),
            label: "文字字号",
            min: 8,
            max: 160,
            unit: "px",
            onCommit: e[260] || (e[260] = (t) => Ve("fontSize", we.value))
          }, null, 8, ["modelValue"]),
          n("div", vs, [
            d(c, {
              "model-value": Le.value || a(st).find((t) => t.id === l.project.theme)?.text,
              label: "统一文字色",
              type: "color",
              "onUpdate:modelValue": e[261] || (e[261] = (t) => Le.value = t),
              onCommit: e[262] || (e[262] = (t) => Ve("color", Le.value))
            }, null, 8, ["model-value"]),
            d(c, {
              "model-value": je.value || a(st).find((t) => t.id === l.project.theme)?.accent,
              label: "统一强调色",
              type: "color",
              "onUpdate:modelValue": e[263] || (e[263] = (t) => je.value = t),
              onCommit: e[264] || (e[264] = (t) => Ve("accent", je.value))
            }, null, 8, ["model-value"])
          ])
        ])) : w("", !0),
        n("section", ys, [
          e[331] || (e[331] = n("h3", null, [
            V("画布尺寸 "),
            n("span", null, "PX")
          ], -1)),
          n("div", cs, [
            d(c, {
              modelValue: l.project.width,
              "onUpdate:modelValue": e[265] || (e[265] = (t) => l.project.width = t),
              label: "宽度",
              min: 320,
              max: 15360,
              onCommit: e[266] || (e[266] = (t) => i("record"))
            }, null, 8, ["modelValue"]),
            d(c, {
              modelValue: l.project.height,
              "onUpdate:modelValue": e[267] || (e[267] = (t) => l.project.height = t),
              label: "高度",
              min: 240,
              max: 8640,
              onCommit: e[268] || (e[268] = (t) => i("record"))
            }, null, 8, ["modelValue"])
          ]),
          n("div", fs, [
            (r(), u(j, null, G([
              ["1080P", 1920, 1080],
              ["4K", 3840, 2160],
              ["双联屏", 3840, 1080]
            ], ([t, C, E]) => n("button", {
              onClick: (q) => z(C, E)
            }, k(t), 9, gs)), 64))
          ]),
          d(c, {
            modelValue: l.project.fit,
            "onUpdate:modelValue": e[269] || (e[269] = (t) => l.project.fit = t),
            label: "屏幕适配",
            type: "select",
            options: [
              { id: "contain", name: "等比适应 · 完整显示" },
              { id: "cover", name: "等比铺满 · 裁切边缘" },
              { id: "width", name: "宽度自适应" },
              { id: "stretch", name: "全屏拉伸" }
            ],
            onCommit: e[270] || (e[270] = (t) => i("record"))
          }, null, 8, ["modelValue"])
        ]),
        n("section", bs, [
          n("h3", null, [
            e[332] || (e[332] = V(" 色彩主题 ", -1)),
            n("span", null, k(a(st).length) + " THEMES", 1)
          ]),
          n("div", ws, [
            (r(!0), u(j, null, G(a(st), (t) => (r(), u("button", {
              key: t.id,
              class: se({ active: l.project.theme === t.id }),
              "aria-label": "主题 " + t.name,
              "aria-pressed": l.project.theme === t.id,
              onClick: (C) => {
                l.project.theme = t.id, i("record");
              }
            }, [
              n("span", {
                style: be({ background: t.bg })
              }, [
                (r(!0), u(j, null, G(t.palette.slice(0, 3), (C) => (r(), u("i", {
                  style: be({ background: C })
                }, null, 4))), 256)),
                l.project.theme === t.id ? (r(), X(a(qt), {
                  key: 0,
                  size: 12,
                  style: be({ color: t.accent })
                }, null, 8, ["style"])) : w("", !0)
              ], 4),
              n("small", null, k(t.name), 1)
            ], 10, ks))), 128))
          ])
        ]),
        n("section", hs, [
          e[333] || (e[333] = n("h3", null, "科技背景", -1)),
          d(c, {
            modelValue: l.project.background.type,
            "onUpdate:modelValue": e[271] || (e[271] = (t) => l.project.background.type = t),
            label: "动态背景",
            type: "select",
            options: a(no),
            onCommit: e[272] || (e[272] = (t) => i("record"))
          }, null, 8, ["modelValue", "options"]),
          d(c, {
            "model-value": l.project.background.color || a(st).find((t) => t.id === l.project.theme)?.bg,
            label: "背景底色",
            type: "color",
            "onUpdate:modelValue": e[273] || (e[273] = (t) => l.project.background.color = t),
            onCommit: e[274] || (e[274] = (t) => i("record"))
          }, null, 8, ["model-value"]),
          d(c, {
            modelValue: l.project.background.density,
            "onUpdate:modelValue": e[275] || (e[275] = (t) => l.project.background.density = t),
            label: "粒子密度",
            type: "range",
            min: 10,
            max: 100,
            onCommit: e[276] || (e[276] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.background.opacity,
            "onUpdate:modelValue": e[277] || (e[277] = (t) => l.project.background.opacity = t),
            label: "背景强度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[278] || (e[278] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.background.speed,
            "onUpdate:modelValue": e[279] || (e[279] = (t) => l.project.background.speed = t),
            label: "运动速度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.1,
            onCommit: e[280] || (e[280] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.background.image,
            "onUpdate:modelValue": e[281] || (e[281] = (t) => l.project.background.image = t),
            label: "背景图片 URL",
            type: "text",
            onCommit: e[282] || (e[282] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          n("button", {
            class: "aw-secondary wide",
            onClick: e[283] || (e[283] = (t) => i("assets"))
          }, "打开素材库"),
          l.project.background.assetId || l.project.background.image ? (r(), u("button", {
            key: 0,
            class: "aw-secondary wide",
            onClick: e[284] || (e[284] = (t) => i("clear-bg"))
          }, " 清除背景图 ")) : w("", !0)
        ]),
        n("section", xs, [
          e[334] || (e[334] = n("h3", null, [
            V("全局变量 "),
            n("span", null, "VARIABLES")
          ], -1)),
          e[335] || (e[335] = n("p", { class: "aw-field-note" }, " 供动态接口使用，如 {{region}}、{{period}}。 ", -1)),
          (r(!0), u(j, null, G(Object.keys(l.project.variables || {}), (t) => (r(), u("div", {
            key: t,
            class: "aw-var-row"
          }, [
            n("span", {
              class: "aw-var-key",
              title: t
            }, k(t), 9, Cs),
            ye(n("input", {
              "onUpdate:modelValue": (C) => l.project.variables[t] = C,
              "aria-label": "变量值 " + t,
              maxlength: "120",
              onChange: e[285] || (e[285] = (C) => i("record"))
            }, null, 40, Vs), [
              [Ce, l.project.variables[t]]
            ]),
            n("button", {
              "aria-label": "删除变量 " + t,
              onClick: (C) => le(t)
            }, [
              d(a(ft), { size: 12 })
            ], 8, $s)
          ]))), 128)),
          n("div", Ms, [
            ye(n("input", {
              "onUpdate:modelValue": e[286] || (e[286] = (t) => K.value = t),
              "aria-label": "新增变量名",
              placeholder: "变量名 (如 region)"
            }, null, 512), [
              [Ce, K.value]
            ]),
            ye(n("input", {
              "onUpdate:modelValue": e[287] || (e[287] = (t) => F.value = t),
              "aria-label": "新增变量值",
              placeholder: "默认值 (如 shanghai)"
            }, null, 512), [
              [Ce, F.value]
            ]),
            n("button", {
              class: "aw-secondary",
              "aria-label": "添加变量",
              onClick: ne
            }, [
              d(a(Ye), { size: 13 })
            ])
          ])
        ]),
        n("section", Ss, [
          e[338] || (e[338] = n("h3", null, [
            V("画面滤镜 "),
            n("span", null, "CINEMATIC")
          ], -1)),
          d(c, {
            modelValue: l.project.filters.glow,
            "onUpdate:modelValue": e[288] || (e[288] = (t) => l.project.filters.glow = t),
            label: "全局辉光 Glow",
            type: "range",
            min: 0,
            max: 10,
            step: 0.5,
            unit: "px",
            onCommit: e[289] || (e[289] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.filters.vignette,
            "onUpdate:modelValue": e[290] || (e[290] = (t) => l.project.filters.vignette = t),
            label: "暗角",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[291] || (e[291] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.filters.brightness,
            "onUpdate:modelValue": e[292] || (e[292] = (t) => l.project.filters.brightness = t),
            label: "亮度",
            type: "range",
            min: 0.3,
            max: 2,
            step: 0.05,
            onCommit: e[293] || (e[293] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.filters.contrast,
            "onUpdate:modelValue": e[294] || (e[294] = (t) => l.project.filters.contrast = t),
            label: "对比度",
            type: "range",
            min: 0.5,
            max: 2,
            step: 0.05,
            onCommit: e[295] || (e[295] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.filters.saturation,
            "onUpdate:modelValue": e[296] || (e[296] = (t) => l.project.filters.saturation = t),
            label: "饱和度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.05,
            onCommit: e[297] || (e[297] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(c, {
            modelValue: l.project.filters.hue,
            "onUpdate:modelValue": e[298] || (e[298] = (t) => l.project.filters.hue = t),
            label: "色相",
            type: "range",
            min: -180,
            max: 180,
            unit: "°",
            onCommit: e[299] || (e[299] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          n("details", js, [
            e[337] || (e[337] = n("summary", null, "高级色彩矩阵 · 4 × 5", -1)),
            n("div", Us, [
              (r(!0), u(j, null, G(l.project.filters.matrix, (t, C) => ye((r(), u("input", {
                key: C,
                "onUpdate:modelValue": (E) => l.project.filters.matrix[C] = E,
                type: "number",
                min: "-3",
                max: "3",
                step: ".05",
                "aria-label": "色彩矩阵 " + (C + 1),
                onChange: e[300] || (e[300] = (E) => i("record"))
              }, null, 40, Ls)), [
                [
                  Ce,
                  l.project.filters.matrix[C],
                  void 0,
                  { number: !0 }
                ]
              ])), 128))
            ]),
            n("button", {
              class: "aw-secondary wide",
              onClick: T
            }, [
              d(a(Zo), { size: 12 }),
              e[336] || (e[336] = V("重置矩阵 ", -1))
            ])
          ])
        ]),
        n("div", zs, [
          d(a(Do), { size: 14 }),
          e[339] || (e[339] = n("p", null, "配置实时生效。选中画布组件，可单独调整样式、数据与交互。", -1))
        ])
      ]))
    ]));
  }
}, Es = { key: 0 }, Ps = {
  key: 0,
  d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18V49H8Z",
  fill: "currentColor",
  opacity: ".1"
}, As = {
  key: 1,
  fill: "none",
  stroke: "currentColor"
}, Ts = {
  key: 0,
  cx: "60",
  cy: "30",
  r: "13",
  "stroke-width": ".6"
}, Ds = {
  key: 1,
  x: "60",
  y: "34",
  fill: "currentColor",
  stroke: "none",
  "text-anchor": "middle",
  "font-size": "11"
}, Ns = { key: 2 }, Os = ["font-size"], Hs = {
  key: 3,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": ".9"
}, Rs = { key: 4 }, Bs = ["transform"], qs = ["width", "opacity"], Js = {
  key: 5,
  fill: "none",
  stroke: "currentColor"
}, Fs = {
  key: 6,
  fill: "none",
  stroke: "currentColor",
  opacity: ".6"
}, Gs = { key: 7 }, Ks = ["x", "y", "height", "opacity"], Ws = {
  __name: "MiniPreview",
  props: { type: String, color: { default: "#448f85" } },
  setup(l) {
    return (O, m) => (r(), u("svg", {
      class: "aw-mini-preview",
      viewBox: "0 0 120 60",
      "aria-hidden": "true",
      style: be({ color: l.color })
    }, [
      ["line", "area"].includes(l.type) ? (r(), u("g", Es, [
        m[0] || (m[0] = n("path", {
          d: "M8 47H112M8 29H112M8 11H112",
          stroke: "currentColor",
          opacity: ".08"
        }, null, -1)),
        l.type === "area" ? (r(), u("path", Ps)) : w("", !0),
        m[1] || (m[1] = n("path", {
          d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, null, -1)),
        m[2] || (m[2] = n("path", {
          d: "M8 49L24 41L39 43L55 31L72 35L87 24L112 29",
          fill: "none",
          stroke: "currentColor",
          opacity: ".24",
          "stroke-width": "1.5"
        }, null, -1))
      ])) : ["donut", "pie", "progress", "gauge", "globe"].includes(l.type) ? (r(), u("g", As, [
        m[3] || (m[3] = n("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          opacity: ".12",
          "stroke-width": "7"
        }, null, -1)),
        m[4] || (m[4] = n("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          "stroke-width": "7",
          "stroke-dasharray": "80 132",
          transform: "rotate(-90 60 30)"
        }, null, -1)),
        l.type === "globe" ? (r(), u("circle", Ts)) : (r(), u("text", Ds, " 78% "))
      ])) : ["number", "clock", "text", "header"].includes(l.type) ? (r(), u("g", Ns, [
        n("text", {
          x: "60",
          y: "33",
          "text-anchor": "middle",
          fill: "currentColor",
          "font-size": l.type === "number" ? 23 : 16,
          "font-weight": "500"
        }, k(l.type === "number" ? "36,892" : l.type === "clock" ? "14:32:08" : l.type === "header" ? "智慧 · 未来" : "Aa 标题"), 9, Os),
        m[5] || (m[5] = n("path", {
          d: "M35 45H85",
          stroke: "currentColor",
          opacity: ".2"
        }, null, -1))
      ])) : ["scene", "model", "map"].includes(l.type) ? (r(), u("g", Hs, [...m[6] || (m[6] = [
        n("path", {
          d: "M10 44L56 18L111 39L64 58Z",
          opacity: ".22"
        }, null, -1),
        n("path", { d: "M27 41V24L40 17L52 23V40L40 47ZM40 17V47M27 24L40 31L52 23M57 37V12L70 5L83 11V35L70 43ZM70 5V43M57 12L70 20L83 11M82 42V30L94 24L104 29V42L94 48ZM94 24V48M82 30L94 36L104 29" }, null, -1)
      ])])) : ["table", "ranking", "hbar"].includes(l.type) ? (r(), u("g", Rs, [
        (r(), u(j, null, G([83, 62, 72, 48], (i, y) => n("g", {
          transform: `translate(14 ${9 + y * 12})`
        }, [
          m[7] || (m[7] = n("circle", {
            cx: "0",
            cy: "3",
            r: "2",
            fill: "currentColor",
            opacity: ".3"
          }, null, -1)),
          m[8] || (m[8] = n("rect", {
            x: "9",
            width: "90",
            height: "6",
            rx: "2",
            fill: "currentColor",
            opacity: ".08"
          }, null, -1)),
          n("rect", {
            x: "9",
            width: i,
            height: "6",
            rx: "2",
            fill: "currentColor",
            opacity: 0.6 - y * 0.1
          }, null, 8, qs)
        ], 8, Bs)), 64))
      ])) : l.type === "radar" ? (r(), u("g", Js, [...m[9] || (m[9] = [
        n("path", {
          d: "M60 5L88 24L77 54H43L32 24ZM60 15L78 27L71 44H49L42 27Z",
          opacity: ".2"
        }, null, -1),
        n("path", {
          d: "M60 9L78 27L72 48L43 51L39 26Z",
          fill: "currentColor",
          "fill-opacity": ".13"
        }, null, -1)
      ])])) : ["image", "video", "svg"].includes(l.type) ? (r(), u("g", Fs, [...m[10] || (m[10] = [
        n("rect", {
          x: "27",
          y: "8",
          width: "66",
          height: "44",
          rx: "4"
        }, null, -1),
        n("path", { d: "M29 45L48 28L61 39L75 23L91 40" }, null, -1),
        n("circle", {
          cx: "46",
          cy: "19",
          r: "4"
        }, null, -1)
      ])])) : (r(), u("g", Gs, [
        (r(), u(j, null, G([17, 31, 24, 42, 34, 48, 38], (i, y) => n("rect", {
          key: y,
          x: 15 + y * 13,
          y: 54 - i,
          width: "7",
          height: i,
          rx: "2",
          fill: "currentColor",
          opacity: 0.3 + y * 0.08
        }, null, 8, Ks)), 64))
      ]))
    ], 4));
  }
}, Xs = ["fill"], Ys = {
  x: "960",
  y: "76",
  "text-anchor": "middle",
  fill: "currentColor",
  "font-size": "28",
  "letter-spacing": "12"
}, Zs = { key: 0 }, Qs = ["x", "y", "width", "height", "rx"], _s = ["x", "y"], er = ["x", "y"], tr = { key: 1 }, nr = ["x", "y", "width", "height", "rx"], lr = ["d"], or = ["transform"], ar = ["y", "width", "opacity"], ir = ["x", "y", "height", "opacity"], sr = ["transform"], rr = {
  key: 0,
  rx: "370",
  ry: "135",
  fill: "none",
  stroke: "currentColor",
  "stroke-dasharray": "4 15",
  opacity: ".3"
}, dr = {
  key: 1,
  transform: "scale(1 .5) rotate(-30)"
}, ur = ["x", "opacity"], mr = { key: 2 }, pr = ["transform"], vr = { key: 3 }, yr = { key: 4 }, cr = ["x", "y"], fr = ["cx", "cy"], gr = {
  key: 5,
  transform: "rotate(-12)"
}, br = ["d"], wr = { key: 6 }, kr = ["transform"], hr = ["d"], xr = ["d"], Cr = {
  __name: "TemplatePreview",
  props: { template: Object },
  setup(l) {
    const O = l, m = W(() => Rt(O.template.id)), i = W(() => $n(m.value.theme)), y = W(
      () => m.value.nodes.find((R) => ["scene", "globe", "map"].includes(R.type))
    ), g = [12, 31, 22, 46, 35, 55, 42, 61, 49, 70];
    return (R, I) => (r(), u("svg", {
      viewBox: "0 0 1920 1080",
      class: "aw-template-layout",
      "aria-hidden": "true",
      style: be({ color: l.template.color })
    }, [
      n("rect", {
        width: "1920",
        height: "1080",
        fill: i.value.bg
      }, null, 8, Xs),
      I[16] || (I[16] = n("path", {
        d: "M0 100H580L650 135H1270L1340 100H1920M0 115H560M1360 115H1920",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "4",
        opacity: ".6"
      }, null, -1)),
      n("text", Ys, k(l.template.en), 1),
      (r(!0), u(j, null, G(m.value.nodes, (v) => (r(), u(j, {
        key: v.id
      }, [
        v.type === "number" ? (r(), u("g", Zs, [
          n("rect", {
            x: v.x,
            y: v.y,
            width: v.w,
            height: v.h,
            rx: v.style.radius,
            fill: "currentColor",
            opacity: ".07"
          }, null, 8, Qs),
          n("text", {
            x: v.x + 22,
            y: v.y + 35,
            "font-size": "16",
            fill: "currentColor",
            opacity: ".55"
          }, k(v.props.title), 9, _s),
          n("text", {
            x: v.x + 22,
            y: v.y + 85,
            "font-size": "45",
            fill: "#e6eff1"
          }, k(v.props.value.toLocaleString()), 9, er)
        ])) : a(Mn).includes(v.type) || v.type === "table" || v.type === "ranking" ? (r(), u("g", tr, [
          n("rect", {
            x: v.x,
            y: v.y,
            width: v.w,
            height: v.h,
            rx: v.style.radius,
            fill: "currentColor",
            "fill-opacity": ".06",
            stroke: "currentColor",
            "stroke-opacity": ".22",
            "stroke-width": "2"
          }, null, 8, nr),
          n("path", {
            d: `M${v.x + 20} ${v.y + 34}H${v.x + v.w * 0.66}`,
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "5"
          }, null, 8, lr),
          n("g", {
            transform: `translate(${v.x + 25},${v.y + 60}) scale(${(v.w - 50) / 320},${(v.h - 90) / 160})`
          }, [
            ["donut", "gauge", "radar"].includes(v.type) ? (r(), u(j, { key: 0 }, [
              I[0] || (I[0] = n("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                opacity: ".15"
              }, null, -1)),
              I[1] || (I[1] = n("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                "stroke-dasharray": "255 377",
                transform: "rotate(-90 115 80)"
              }, null, -1)),
              I[2] || (I[2] = n("path", {
                d: "M225 40H310M225 80H290M225 120H300",
                stroke: "currentColor",
                "stroke-width": "7",
                opacity: ".45"
              }, null, -1))
            ], 64)) : ["area", "line"].includes(v.type) ? (r(), u(j, { key: 1 }, [
              I[3] || (I[3] = n("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30V160H0Z",
                fill: "currentColor",
                opacity: ".12"
              }, null, -1)),
              I[4] || (I[4] = n("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1))
            ], 64)) : ["hbar", "table", "ranking"].includes(v.type) ? (r(), u(j, { key: 2 }, G([280, 234, 260, 198], (h, B) => n("rect", {
              x: "0",
              y: B * 37,
              width: h,
              height: "11",
              rx: "3",
              fill: "currentColor",
              opacity: 0.65 - B * 0.1
            }, null, 8, ar)), 64)) : (r(), u(j, { key: 3 }, G(g, (h, B) => n("rect", {
              x: B * 32,
              y: 160 - h * 2,
              width: "19",
              height: h * 2,
              fill: "currentColor",
              opacity: 0.4 + B * 0.05
            }, null, 8, ir)), 64))
          ], 8, or)
        ])) : w("", !0)
      ], 64))), 128)),
      y.value ? (r(), u("g", {
        key: 0,
        transform: `translate(${y.value.x + y.value.w * 0.5},${y.value.y + y.value.h * 0.59}) scale(${y.value.w / 850})`
      }, [
        l.template.id === "campus" ? (r(), u("ellipse", rr)) : w("", !0),
        I[15] || (I[15] = n("g", {
          transform: "scale(1 .46) rotate(-30)",
          fill: "none",
          stroke: "currentColor",
          "stroke-opacity": ".25",
          "stroke-width": "2"
        }, [
          n("rect", {
            x: "-270",
            y: "-200",
            width: "540",
            height: "400"
          }),
          n("path", { d: "M-270 -100H270M-270 0H270M-270 100H270M-150 -200V200M0 -200V200M150 -200V200" })
        ], -1)),
        l.template.id === "agriculture" ? (r(), u("g", dr, [
          (r(), u(j, null, G(5, (v) => n("rect", {
            x: -245 + (v - 1) * 70,
            y: "-160",
            width: "52",
            height: "330",
            rx: "6",
            fill: "currentColor",
            opacity: 0.16 + v * 0.05
          }, null, 8, ur)), 64)),
          I[5] || (I[5] = n("rect", {
            x: "140",
            y: "-160",
            width: "100",
            height: "330",
            fill: "#75cbc5",
            opacity: ".3"
          }, null, -1))
        ])) : l.template.id === "industry" ? (r(), u("g", mr, [
          (r(), u(j, null, G(6, (v) => n("g", {
            transform: `translate(${v % 3 * 150 - 180},${Math.floor(v / 3) * 65 - 60})`
          }, [...I[6] || (I[6] = [
            n("path", {
              d: "M0 30V-20L30-45L60-20V30L30 50Z",
              fill: "#2b3035",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, -1),
            n("path", {
              d: "M30 15V-35L55-55L80-40",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "8"
            }, null, -1)
          ])], 8, pr)), 64))
        ])) : l.template.id === "regions" ? (r(), u("g", vr, [...I[7] || (I[7] = [
          n("path", {
            d: "M-310 -38L-265 -110L-196 -98L-158 -145L-96 -126L-30 -148L10 -105L96 -98L138 -158L213 -180L240 -124L320 -93L254 -32L279 20L218 67L194 132L116 145L89 100L24 118L-35 72L-124 82L-181 32L-245 40Z",
            fill: "#327cad",
            stroke: "currentColor",
            "stroke-width": "4"
          }, null, -1),
          n("path", {
            d: "M-155 -120L-124 82M-30 -148L-35 72M96 -98L89 100M194 -90L194 132M-260 -30H260M-200 30H230",
            fill: "none",
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "2"
          }, null, -1)
        ])])) : l.template.id === "gis" ? (r(), u("g", yr, [
          I[8] || (I[8] = n("rect", {
            x: "-355",
            y: "-200",
            width: "710",
            height: "400",
            fill: "#183c36"
          }, null, -1)),
          I[9] || (I[9] = n("path", {
            d: "M-355 100L355 -110M-200 -200L50 200M-355 -100L355 80",
            stroke: "#77ac8e",
            opacity: ".35",
            "stroke-width": "14"
          }, null, -1)),
          (r(), u(j, null, G(6, (v) => n("rect", {
            x: v % 3 * 180 - 290,
            y: Math.floor(v / 3) * 150 - 160,
            width: "120",
            height: "100",
            fill: "#358277",
            stroke: "currentColor",
            "stroke-dasharray": "8 6",
            "stroke-width": "3"
          }, null, 8, cr)), 64)),
          (r(), u(j, null, G(3, (v) => n("circle", {
            cx: v * 170 - 340,
            cy: v % 2 ? 30 : -100,
            r: "10",
            fill: "currentColor"
          }, null, 8, fr)), 64))
        ])) : l.template.id === "machine" ? (r(), u("g", gr, [
          I[10] || (I[10] = n("path", {
            d: "M-360 0H340",
            stroke: "currentColor",
            "stroke-width": "30"
          }, null, -1)),
          I[11] || (I[11] = n("rect", {
            x: "-120",
            y: "-100",
            width: "150",
            height: "200",
            rx: "28",
            fill: "#263850",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          I[12] || (I[12] = n("rect", {
            x: "125",
            y: "-78",
            width: "190",
            height: "156",
            rx: "20",
            fill: "#384f69",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          (r(), u(j, null, G(12, (v) => n("path", {
            d: `M${130 + v * 14} -72V72`,
            stroke: "currentColor",
            opacity: ".65",
            "stroke-width": "3"
          }, null, 8, br)), 64)),
          I[13] || (I[13] = n("ellipse", {
            cx: "-260",
            cy: "0",
            rx: "20",
            ry: "80",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "8"
          }, null, -1)),
          I[14] || (I[14] = n("path", {
            d: "M-280 -160V160M-310 0L-200 120M-300 10L-210 -130",
            stroke: "currentColor",
            "stroke-width": "18",
            opacity: ".4"
          }, null, -1))
        ])) : (r(), u("g", wr, [
          (r(!0), u(j, null, G(l.template.id === "city" ? 20 : 6, (v) => (r(), u("g", {
            transform: `translate(${v % 5 * 110 - 220},${Math.floor(v / 5) * 45 - 70})`
          }, [
            n("path", {
              d: `M0 30V${-g[v % 10]}L30 ${-g[v % 10] - 15}L60 ${-g[v % 10]}V30L30 45Z`,
              fill: "#142b45",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, 8, hr),
            n("path", {
              d: `M30 ${-g[v % 10] - 15}V45M0 ${-g[v % 10]}L30 ${-g[v % 10] + 15}L60 ${-g[v % 10]}`,
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              opacity: ".6"
            }, null, 8, xr)
          ], 8, kr))), 256))
        ]))
      ], 8, sr)) : w("", !0)
    ], 4));
  }
}, Vt = "https://shanghai-city-observatory.brainy-pony-0848.chatgpt.site", Ot = "https://yinweinidongle.github.io";
async function n1(l, O = {}) {
  const m = crypto.randomUUID(), i = window.open(Vt + "/?assistant=1&bridge=" + m, "_blank");
  if (!i) throw Error("请允许打开完整服务版窗口后重试");
  const y = (await Promise.all(l.assets.map((g) => gn("assets", g.id)))).filter(
    (g) => g?.blob
  );
  if (y.reduce((g, R) => g + R.blob.size, 0) > 100 * 1024 * 1024)
    throw Error("本机素材超过 100 MB，请导出项目包后在完整服务版导入");
  return new Promise((g, R) => {
    const I = setTimeout(() => {
      window.removeEventListener("message", v), R(Error("服务版已打开；未自动接收时可导入项目包"));
    }, 45e3);
    function v(h) {
      h.source !== i || h.origin !== Vt || h.data?.nonce !== m || (h.data.type === "astra:agent-ready" && i.postMessage(
        {
          type: "astra:agent-project",
          nonce: m,
          project: bn(l),
          assets: y,
          intent: O
        },
        Vt
      ), h.data.type === "astra:agent-received" && (clearTimeout(I), window.removeEventListener("message", v), g()));
    }
    window.addEventListener("message", v), i.postMessage({ type: "astra:agent-ping", nonce: m }, Vt);
  });
}
function Vr(l, O) {
  const m = new URLSearchParams(location.search).get("bridge");
  if (!m || !window.opener || location.origin !== Vt) return () => {
  };
  let i = !1;
  async function y(g) {
    if (!(g.source !== window.opener || g.origin !== Ot || g.data?.nonce !== m)) {
      if (g.data.type === "astra:agent-ping") {
        window.opener.postMessage({ type: "astra:agent-ready", nonce: m }, Ot);
        return;
      }
      if (!(g.data.type !== "astra:agent-project" || i)) {
        i = !0;
        try {
          const R = Ne(g.data.project), I = Array.isArray(g.data.assets) ? g.data.assets : [];
          if (I.length > 500 || I.reduce((v, h) => v + (h.blob?.size || 0), 0) > 100 * 1024 * 1024)
            throw Error("素材传输过大");
          for (const v of I)
            v.blob instanceof Blob && R.assets.some((h) => h.id === v.id) && await pl("assets", v);
          g.data.intent && typeof g.data.intent.prompt == "string" && sessionStorage.setItem(
            "astra:agent-intent",
            JSON.stringify({
              prompt: g.data.intent.prompt.slice(0, 3e3),
              mode: g.data.intent.mode,
              scope: g.data.intent.scope
            })
          ), await l(R), window.dispatchEvent(new Event("astra:agent-intent")), window.opener.postMessage({ type: "astra:agent-received", nonce: m }, Ot), history.replaceState({}, "", location.pathname + "?assistant=1");
        } catch (R) {
          O(R.message);
        }
      }
    }
  }
  return window.addEventListener("message", y), window.opener.postMessage({ type: "astra:agent-ready", nonce: m }, Ot), () => window.removeEventListener("message", y);
}
const $r = ["data-ui-theme"], Mr = { class: "aw-topbar" }, Sr = ["href"], jr = { class: "aw-workspace-breadcrumb" }, Ur = { class: "aw-top-actions" }, Lr = { class: "aw-save-status" }, zr = { class: "aw-theme-wrap" }, Ir = ["aria-expanded"], Er = {
  key: 0,
  class: "aw-popup-menu aw-theme-menu",
  role: "menu"
}, Pr = ["aria-checked", "onClick"], Ar = { class: "aw-theme-dots" }, Tr = { class: "aw-theme-meta" }, Dr = ["title"], Nr = { class: "aw-workspace" }, Or = {
  class: "aw-rail",
  "aria-label": "工作区导航"
}, Hr = ["aria-label", "aria-pressed", "aria-expanded", "onClick"], Rr = {
  id: "aw-library-panel",
  class: "aw-library",
  "aria-label": "资源面板"
}, Br = { class: "aw-library-heading" }, qr = { class: "aw-search" }, Jr = { class: "aw-component-categories" }, Fr = ["onClick"], Gr = { class: "aw-component-list" }, Kr = ["title", "onDragstart", "onClick"], Wr = {
  key: 0,
  class: "aw-empty-state"
}, Xr = { class: "aw-template-list" }, Yr = ["aria-label", "onClick"], Zr = { key: 0 }, Qr = { class: "aw-template-actions" }, _r = ["href"], ed = ["onClick"], td = { class: "aw-layer-list" }, nd = ["onDragstart", "onDragover", "onDragleave", "onDrop"], ld = ["onClick", "onDblclick"], od = ["onKeydown", "onBlur"], ad = { key: 1 }, id = ["aria-label", "onClick"], sd = ["aria-label", "onClick"], rd = {
  key: 0,
  class: "aw-empty-state"
}, dd = ["disabled"], ud = { class: "aw-asset-list" }, md = ["aria-label", "onClick"], pd = ["src", "alt"], vd = ["title"], yd = ["aria-label", "onClick"], cd = ["onClick"], fd = { class: "aw-project-list" }, gd = ["onClick"], bd = { class: "aw-item-actions" }, wd = ["aria-label", "onClick"], kd = ["aria-label", "onClick"], hd = {
  key: 0,
  class: "aw-cloud-project-list"
}, xd = ["onClick"], Cd = { class: "aw-project-import" }, Vd = { class: "aw-history-actions" }, $d = { class: "aw-snapshot-create" }, Md = ["onKeydown"], Sd = ["disabled", "title"], jd = { class: "aw-version-list" }, Ud = ["onKeydown", "onBlur"], Ld = { key: 1 }, zd = { class: "aw-snapshot-actions" }, Id = ["onClick"], Ed = ["aria-label", "onClick"], Pd = ["aria-label", "onClick"], Ad = {
  key: 0,
  class: "aw-empty-state"
}, Td = { class: "aw-main" }, Dd = { class: "aw-document-bar" }, Nd = { class: "aw-doc-wrap" }, Od = ["aria-expanded"], Hd = {
  key: 0,
  class: "aw-popup-menu"
}, Rd = ["disabled"], Bd = {
  class: "aw-panel-tools",
  role: "group",
  "aria-label": "面板布局"
}, qd = ["title", "aria-expanded"], Jd = ["aria-label", "title", "aria-pressed"], Fd = ["title", "aria-expanded", "aria-controls"], Gd = ["disabled"], Kd = ["disabled"], Wd = {
  key: 0,
  class: "aw-more-wrap"
}, Xd = {
  key: 0,
  class: "aw-popup-menu"
}, Yd = ["disabled"], Zd = ["href"], Qd = {
  class: "aw-edit-toolbar",
  role: "toolbar",
  "aria-label": "画布编辑工具"
}, _d = ["aria-pressed", "title"], eu = ["aria-pressed", "title"], tu = { class: "aw-align-wrap" }, nu = ["disabled", "aria-expanded"], lu = {
  key: 0,
  class: "aw-popup-menu align-menu"
}, ou = ["aria-label", "title", "onClick"], au = ["disabled"], iu = ["disabled"], su = ["disabled"], ru = ["disabled"], du = ["disabled"], uu = ["disabled"], mu = ["disabled"], pu = ["disabled"], vu = {
  key: 0,
  class: "aw-agent-draft-bar"
}, yu = ["title", "aria-label"], cu = ["title", "aria-expanded"], fu = {
  key: 1,
  class: "aw-workbench-loading"
}, gu = ["aria-label", "title", "aria-expanded"], bu = ["aria-label", "title", "aria-expanded", "aria-controls"], wu = {
  key: 0,
  class: "aw-panel-task-dot"
}, ku = { class: "aw-statusbar" }, hu = {
  key: 0,
  class: "aw-toast-message",
  role: "status"
}, xu = {
  class: "aw-dialog aw-preview-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "大屏实时预览"
}, Cu = {
  class: "aw-dialog aw-publish-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "发布大屏"
}, Vu = ["disabled"], $u = { class: "aw-publish-body" }, Mu = { class: "aw-publish-summary" }, Su = { class: "aw-access-modes" }, ju = ["onClick"], Uu = {
  key: 0,
  class: "aw-publish-password"
}, Lu = { class: "aw-publish-note" }, zu = {
  key: 1,
  class: "aw-signin-note"
}, Iu = ["href"], Eu = {
  key: 2,
  class: "aw-form-error"
}, Pu = ["disabled"], Au = { class: "aw-publish-success" }, Tu = { class: "aw-share-link" }, Du = ["value"], Nu = {
  key: 0,
  class: "aw-field-note"
}, Ou = ["href"], Hu = {
  class: "aw-dialog aw-help-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "快速上手"
}, Ru = { class: "aw-help-links" }, Bu = ["href"], qu = ["href"], Ju = ["href"], Fu = ["href"], Gu = ["href"], Ku = {
  __name: "Workbench",
  props: {
    project: { type: Object, default: null },
    embedded: { type: Boolean, default: !1 },
    storage: { type: Object, default: null },
    request: { type: Function, default: null },
    transformResponse: { type: Function, default: null },
    assetBaseUrl: { type: String, default: "" },
    registry: { type: Object, default: null },
    components: { type: Object, default: null },
    resolveComponent: { type: Function, default: null },
    features: { type: Object, default: null },
    uiTheme: { type: String, default: "" },
    readonly: { type: Boolean, default: !1 }
  },
  emits: [
    "update:project",
    "update:ui-theme",
    "save",
    "change",
    "preview",
    "publish",
    "exit",
    "widget-action",
    "ready"
  ],
  setup(l, { expose: O, emit: m }) {
    const i = l, y = m, g = lo({
      storage: i.storage || void 0,
      request: i.request || void 0,
      transformResponse: i.transformResponse || void 0,
      assetBaseUrl: i.assetBaseUrl || void 0,
      registry: i.registry || void 0,
      components: i.components || void 0,
      resolveComponent: i.resolveComponent || void 0,
      features: i.features || void 0,
      uiTheme: i.uiTheme || void 0,
      onAction: (p) => y("widget-action", p)
    }), R = M(an(i.uiTheme || g.uiTheme || ro())), I = W(
      () => sn.find((p) => p.id === R.value) || sn[0]
    ), v = M(!1);
    Se(
      () => i.uiTheme,
      (p) => {
        p && (R.value = an(p));
      }
    );
    function h(p) {
      const o = an(p);
      R.value = o, uo(o), y("update:ui-theme", o), v.value = !1;
    }
    const B = W(() => ({
      ...i.embedded ? oo : ao,
      ...g.features || {},
      ...i.features || {}
    })), J = M(), D = At(() => import("./AgentPanel-DjSKJvWl.js"));
    let x = {};
    try {
      x = JSON.parse(localStorage.getItem("astra:workbench-panels") || "{}") || {};
    } catch {
    }
    const A = !i.embedded && new URLSearchParams(location.search).get("assistant") === "1", K = M(
      typeof x.left == "boolean" ? x.left : window.innerWidth > 800
    ), F = M(
      A || (typeof x.right == "boolean" ? x.right : window.innerWidth > 980)
    ), N = M(A || x.panel === "agent" ? "agent" : "inspector"), de = W(() => F.value && N.value === "agent"), me = W(() => F.value && N.value === "inspector"), ue = W(() => !K.value && !F.value), we = M(de.value), Le = M(me.value), je = M(!1), te = Ol(null), Z = M(!0);
    let Ve = () => {
    }, Ee = {
      left: typeof x.restore?.left == "boolean" ? x.restore.left : !0,
      right: typeof x.restore?.right == "boolean" ? x.restore.right : window.innerWidth > 980
    };
    function ne() {
      we.value = !0, N.value = "agent", F.value = !0, window.innerWidth <= 800 && (K.value = !1);
    }
    function le() {
      F.value = !1;
    }
    function Oe() {
      K.value = !K.value, K.value && window.innerWidth <= 800 && (F.value = !1);
    }
    function ce() {
      F.value = !F.value, F.value && window.innerWidth <= 800 && (K.value = !1);
    }
    function ze() {
      me.value ? le() : (N.value = "inspector", F.value = !0, window.innerWidth <= 800 && (K.value = !1));
    }
    function Ze() {
      ue.value ? (K.value = Ee.left, F.value = Ee.right, !K.value && !F.value && (K.value = !0), window.innerWidth <= 800 && F.value && (K.value = !1)) : (Ee = { left: K.value, right: F.value }, K.value = !1, F.value = !1);
    }
    Se(de, (p) => {
      p && (we.value = !0);
    }), Se(me, (p) => {
      p && (Le.value = !0);
    }), Se([K, F, N], ([p, o, s]) => {
      try {
        localStorage.setItem(
          "astra:workbench-panels",
          JSON.stringify({ left: p, right: o, panel: s, restore: Ee })
        );
      } catch {
      }
    });
    function nt(p) {
      te.value = p?.project || null, p && (Z.value = !0);
    }
    async function lt(p) {
      await Ct(), await e.commitAgentDraft(p.project, p.baseRevision), te.value = null, e.notify("智能设计已应用，可整体撤销并继续手动编辑");
    }
    async function ie(p) {
      if (await Ct(), p !== L.value) throw Error("当前作品已有后续修改，请使用顶部撤销");
      e.undo(), te.value = null, await Ct(), e.notify("已撤销本轮，上一版本完整保留");
    }
    const $e = At(() => import("./Studio-Cahp7jbz.js")), qe = M(""), Pe = M(null), He = M(!1), Qe = At(() => import("./CodeEditor-DVZsTt2l.js")), Je = M(""), Ae = W(
      () => E.value ? ["scene", "model", "globe", "custom"].includes(E.value.type) ? E.value : null : t.value.nodes.find((p) => ["scene", "model", "globe", "custom"].includes(p.type))
    ), Fe = W(
      () => t.value.nodes.find((p) => p.id === Je.value)
    );
    function Re(p = Ae.value) {
      if (p) {
        if (p.locked) {
          e.notify("请先解锁组件再编辑代码");
          return;
        }
        Je.value = p.id, ee.value = "code";
      }
    }
    async function U(p) {
      const o = Fe.value;
      o && (o.props.codeWorkspace = p, e.record(), await e.save(), ee.value = null, e.notify("代码已应用，可整体撤销并继续编辑"));
    }
    const z = At(() => import("./SceneEditor-Cc0dUY-x.js")), T = M("");
    let f = i.project ? JSON.stringify(i.project) : "";
    const e = sa({
      storage: g.storage,
      registry: g.registry,
      initialProject: i.project,
      autoHydrate: !i.project,
      onSave: (p) => {
        f = JSON.stringify(p), y("save", p);
      },
      onChange: (p) => {
        f = JSON.stringify(p), y("change", p), y("update:project", p);
      }
    });
    Se(
      () => i.project,
      (p) => {
        if (!p) return;
        const o = JSON.stringify(p);
        o !== f && (f = o, e.setProject(p, { savePrevious: !1 }));
      }
    );
    const {
      project: t,
      selectedIds: C,
      selection: E,
      selected: q,
      ready: Q,
      playing: _,
      assetUrls: pe,
      libraryAssets: Be,
      projects: ke,
      snapshots: he,
      saveStatus: _e,
      toast: rt,
      canUndo: b,
      canRedo: S,
      revision: L
    } = e, H = W(
      () => E.value ? ["scene", "model"].includes(E.value.type) ? E.value : null : t.value.nodes.find((p) => ["scene", "model"].includes(p.type))
    ), Y = W(
      () => t.value.nodes.find((p) => p.id === T.value)
    );
    function oe(p = H.value) {
      p && (T.value = p.id, ee.value = "scene");
    }
    async function gt(p) {
      const o = Y.value;
      o && (Object.assign(o.props, p), C.value = [o.id], e.record(), await e.save(), ee.value = null, e.notify("场景已更新，原场景与大屏布局已保留"));
    }
    const Ft = W(
      () => t.value.nodes.find((p) => p.id === qe.value)
    );
    function Gt(p = E.value?.type === "header" ? E.value : t.value.nodes.find((s) => s.type === "header"), o = null) {
      qe.value = p?.id || "", Pe.value = JSON.parse(
        JSON.stringify(
          o || ul(p || { props: {}, style: {} }, Qt.value)
        )
      ), ee.value = "header";
    }
    function bl(p) {
      const o = e.raw(), s = o.nodes.find(($) => $.id === qe.value);
      if (s) s.props.headerConfig = p;
      else {
        const $ = fn("header", { x: 0, y: 0, w: o.width });
        $.props.headerConfig = p, o.nodes.push($);
      }
      return o;
    }
    async function wl(p) {
      if (!He.value) {
        He.value = !0;
        try {
          const o = Ft.value || fn("header", { x: 0, y: 0, w: t.value.width });
          Ht(o, p), Ft.value || t.value.nodes.push(o), C.value = [o.id], e.record(), await e.save(), ee.value = null, e.notify(
            _e.value === "保存失败，请导出备份" ? "Header 已应用，本机保存失败，请导出配置备份" : "Header 已应用，背景、光轨与文字配置已完整保存"
          );
        } catch (o) {
          e.notify(o.message);
        } finally {
          He.value = !1;
        }
      }
    }
    const re = M(
      !i.embedded && new URLSearchParams(location.search).get("panel") === "templates" ? "templates" : "components"
    ), bt = M("全部"), wt = M(""), Te = M(), Kt = M(), Wt = M(), ee = M(null), Ge = M(!1), et = M(!1), De = M(!1), fe = M(null), jt = M(""), ot = M(""), dt = M(""), ut = M(""), Ut = M(""), mt = M(""), Lt = M(""), kt = M(null), zt = M([]), Xt = M([]), ve = M(!1), tt = M("public"), ht = M(""), pt = M(""), at = M("");
    M(!1);
    let Yt = null, Sn = null, it = null;
    const It = /* @__PURE__ */ new Map(), jn = W(
      () => [
        { id: "components", name: "组件", icon: dn, enabled: !0 },
        {
          id: "templates",
          name: "模板",
          icon: Qn,
          enabled: B.value.templates
        },
        { id: "layers", name: "图层", icon: No, enabled: !0 },
        { id: "assets", name: "素材", icon: To, enabled: !0 },
        { id: "projects", name: "项目", icon: Yn, enabled: B.value.projects },
        { id: "history", name: "历史", icon: pn, enabled: B.value.snapshots }
      ].filter((p) => p.enabled)
    ), Zt = W(() => io(g.registry)), kl = W(() => {
      const p = ["全部", "基础", "图表", "空间", "信息", "装饰", "媒体"], o = [
        ...new Set(Zt.value.map((s) => s.category).filter((s) => s && !p.includes(s)))
      ];
      return [...p, ...o];
    }), Un = W(
      () => Zt.value.filter(
        (p) => (bt.value === "全部" || p.category === bt.value) && (p.name + p.description).includes(wt.value)
      )
    ), Ln = W(
      () => t.value.nodes.filter((p) => p.data?.kind && p.data.kind !== "static").length
    );
    W(() => Tt.find((p) => p.id === t.value.templateId));
    const Qt = W(() => $n(t.value.theme)), _t = W(() => t.value.nodes.length), hl = W(() => Zt.value.length), vt = W(() => !!kt.value?.user);
    async function xl() {
      if (Me)
        try {
          const p = await fetch(Xe("/api/session"));
          p.ok && (kt.value = await p.json());
        } catch {
        }
    }
    async function Cl(p) {
      try {
        const o = await fetch(Xe("/api/projects/" + p)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await e.setProject(s.project);
      } catch (o) {
        e.notify(o.message);
      }
    }
    async function Et(p, o = !1) {
      if (o && re.value === p && K.value) {
        K.value = !1;
        return;
      }
      if (re.value !== p && (wt.value = ""), re.value = p, K.value = !0, window.innerWidth <= 800 && (F.value = !1), p === "projects" && (await e.save(), ke.value = (await g.storage.listProjects().catch(() => [])).sort(
        (s, $) => ($.updatedAt || 0) - (s.updatedAt || 0)
      ), vt.value))
        try {
          const s = await fetch(Xe("/api/projects"));
          s.ok && (Xt.value = await s.json());
        } catch {
        }
      if (p === "history" && vt.value)
        try {
          const s = await fetch(Xe("/api/versions?projectId=" + t.value.id));
          s.ok && (zt.value = await s.json());
        } catch {
        }
    }
    function en(p, o) {
      return e.add(p, o);
    }
    function Vl(p, o) {
      p.dataTransfer.setData("astra/component", o.type), p.dataTransfer.effectAllowed = "copy";
    }
    function $l(p) {
      p.visible = !p.visible, e.record();
    }
    function zn(p) {
      p.locked = !p.locked, p.locked && (C.value = C.value.filter((o) => o !== p.id)), e.record();
    }
    function Ml(p) {
      return pe.value[p.id] ? pe.value[p.id] : (!It.has(p.id) && p.blob && It.set(p.id, URL.createObjectURL(p.blob)), It.get(p.id) || p.url || "");
    }
    async function Sl(p) {
      const o = [...p.target.files];
      if (p.target.value = "", !!o.length) {
        ve.value = !0;
        try {
          await e.addAssets(o);
        } catch (s) {
          e.notify(s.message);
        } finally {
          ve.value = !1;
        }
      }
    }
    async function jl(p) {
      const o = p.target.files?.[0];
      if (p.target.value = "", !!o)
        try {
          if (o.name.endsWith(".zip"))
            await e.setProject(await ra(o)), Be.value = await g.storage.listAssets().catch(() => []);
          else {
            if (o.size > 8 * 1024 * 1024) throw Error("配置文件最大 8 MB");
            await e.setProject(Ne(JSON.parse(await o.text()), { registry: g.registry }));
          }
          e.notify("项目已恢复，可继续设计");
        } catch (s) {
          e.notify(s.message);
        }
    }
    function In() {
      const p = bn(e.raw());
      xn(
        new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }),
        p.name + ".astra.json"
      ), et.value = !1, e.notify("项目配置已导出");
    }
    async function En() {
      ve.value = !0;
      try {
        const p = bn(e.raw()), o = [
          { name: "screen.astra.json", content: JSON.stringify(p, null, 2) },
          {
            name: "README.md",
            content: `# Astra 大屏项目

在 Astra Studio 中导入 screen.astra.json。也可以直接导入整个 .astra.zip 项目包，素材会自动恢复。

预览入口：` + location.origin + Ue("/") + `

该包包含可编辑布局、样式、数据源和交互配置；HTTP/SQL/WebSocket 仍需要相应数据服务。私有请求头未导出。
`
          }
        ];
        for (const s of p.assets) {
          const $ = Be.value.find((Ke) => Ke.id === s.id), ae = $?.blob ? $ : await gn("assets", s.id).catch(() => null);
          ae?.blob && o.push({
            name: "assets/" + s.id + "-" + s.name.replace(/[^\w.\u4e00-\u9fff-]/g, "_"),
            content: new Uint8Array(await ae.blob.arrayBuffer())
          });
        }
        xn(fl(o), p.name + ".astra.zip"), e.notify("可编辑项目与素材已打包");
      } catch (p) {
        e.notify(p.message);
      } finally {
        ve.value = !1, et.value = !1;
      }
    }
    async function Pt() {
      await e.snapshot(jt.value), jt.value = "";
    }
    function Pn() {
      it && (clearTimeout(it), it = null, e.record("微调组件位置"));
    }
    function An() {
      Ge.value = !1, et.value = !1, De.value = !1, v.value = !1, fe.value = null;
    }
    function Tn(p) {
      const o = p.target;
      o?.closest?.(".aw-more-wrap") || (et.value = !1), o?.closest?.(".aw-align-wrap") || (Ge.value = !1), o?.closest?.(".aw-doc-wrap") || (De.value = !1), o?.closest?.(".aw-theme-wrap") || (v.value = !1), o?.closest?.(".aw-context-menu") || (fe.value = null);
    }
    function Ul(p) {
      An();
      const o = Math.max(12, window.innerWidth - 190), s = Math.max(12, window.innerHeight - 280);
      fe.value = {
        x: Math.min(p.x, o),
        y: Math.min(p.y, s)
      };
    }
    async function tn() {
      await e.save(), window.open(
        Ue("/player?local=" + encodeURIComponent(t.value.id)),
        "_blank",
        "noopener"
      );
    }
    function Ll(p) {
      ut.value = p.id, Ut.value = p.name;
    }
    function Dn(p) {
      if (ut.value !== p.id) return;
      const o = Ut.value.trim().slice(0, 60);
      ut.value = "", o && o !== p.name && (p.name = o, e.record("重命名组件"));
    }
    function zl(p) {
      ot.value && ot.value !== p.id && e.moveLayer(ot.value, p.id), ot.value = "", dt.value = "";
    }
    function Il(p) {
      mt.value = p.id, Lt.value = p.name;
    }
    async function Nn(p) {
      if (mt.value !== p.id) return;
      const o = Lt.value.trim();
      mt.value = "", o && o !== p.name && await e.renameSnapshot(p.id, o);
    }
    async function El() {
      if (!vt.value) {
        ee.value = "publish";
        return;
      }
      ve.value = !0;
      try {
        const p = await fetch(Xe("/api/versions"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: e.raw(),
            name: "云端快照 " + (/* @__PURE__ */ new Date()).toLocaleString("zh-CN")
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        zt.value.unshift(o), e.notify("云端快照已保存");
      } catch (p) {
        e.notify(p.message);
      } finally {
        ve.value = !1;
      }
    }
    async function Pl(p) {
      try {
        const o = await fetch(Xe("/api/versions/" + p.id)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await e.restoreSnapshot({ project: s.project });
      } catch (o) {
        e.notify(o.message);
      }
    }
    async function Al() {
      if (at.value = "", !vt.value) {
        at.value = "请先登录，发布记录与素材会保存在你的账号下。";
        return;
      }
      if (tt.value === "password" && ht.value.length < 6) {
        at.value = "查看密码至少 6 位";
        return;
      }
      ve.value = !0;
      try {
        await e.save();
        for (const s of t.value.assets) {
          if (s.cloud) continue;
          const $ = await gn("assets", s.id);
          if ($?.blob) {
            const ae = new FormData();
            ae.set("file", $.blob, s.name), ae.set("id", s.id), ae.set("projectId", t.value.id);
            const Ke = await fetch(Xe("/api/assets"), { method: "POST", body: ae }), Ie = await Ke.json();
            if (!Ke.ok) throw Error(Ie.error);
            s.cloud = !0, s.url = Ie.url;
          }
        }
        const p = await fetch(Xe("/api/publish"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: e.raw(),
            mode: tt.value,
            password: tt.value === "password" ? ht.value : void 0
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        pt.value = o.url, ht.value = "", e.notify("大屏已发布，历史版本已自动保存");
      } catch (p) {
        at.value = p.message || "发布失败，请重试";
      } finally {
        ve.value = !1;
      }
    }
    async function Tl() {
      try {
        await navigator.clipboard.writeText(pt.value), e.notify("分享链接已复制");
      } catch {
        e.notify("请选中链接复制");
      }
    }
    function Dl() {
      y("preview", e.raw()), ee.value = "preview";
    }
    function Nl() {
      y("publish", e.raw()), ee.value = "publish", pt.value = "", at.value = "";
    }
    function On(p) {
      if (i.embedded && J.value && document.activeElement && document.activeElement !== document.body && !J.value.contains(document.activeElement) || ee.value === "header") return;
      if (te.value && Z.value && !/INPUT|TEXTAREA|SELECT/.test(p.target.tagName)) {
        (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "s" && (p.preventDefault(), e.notify("当前为智能草稿，点击应用后保存到项目"));
        return;
      }
      if (p.key === "Escape") {
        ee.value = null, An(), ut.value = "", mt.value = "";
        return;
      }
      if (ee.value) {
        if (p.key === "Tab") {
          const $ = document.querySelector(".aw-dialog"), ae = [
            ...$?.querySelectorAll(
              'button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]'
            ) || []
          ];
          p.shiftKey && document.activeElement === ae[0] ? (p.preventDefault(), ae.at(-1)?.focus()) : !p.shiftKey && document.activeElement === ae.at(-1) && (p.preventDefault(), ae[0]?.focus());
        }
        return;
      }
      if (/INPUT|TEXTAREA|SELECT/.test(p.target.tagName) || p.target.isContentEditable) return;
      const o = p.metaKey || p.ctrlKey, s = p.key.toLowerCase();
      if (o && s === "z")
        p.preventDefault(), Pn(), p.shiftKey ? e.redo() : e.undo();
      else if (o && s === "y")
        p.preventDefault(), Pn(), e.redo();
      else if (o && s === "a")
        p.preventDefault(), C.value = t.value.nodes.filter(($) => !$.locked && $.visible).map(($) => $.id);
      else if (o && s === "d")
        p.preventDefault(), e.duplicate();
      else if (o && s === "g")
        p.preventDefault(), p.shiftKey ? e.ungroup() : e.group();
      else if (o && s === "c")
        Yt = JSON.parse(JSON.stringify(q.value)), e.notify("组件已复制");
      else if (o && s === "v" && Yt) {
        const $ = /* @__PURE__ */ new Map(), ae = Yt.map((Ke) => {
          const Ie = structuredClone(Ke);
          return Ie.id = crypto.randomUUID(), Ie.x += 30, Ie.y += 30, Ie.group && ($.has(Ie.group) || $.set(Ie.group, crypto.randomUUID()), Ie.group = $.get(Ie.group)), Ie;
        });
        t.value.nodes.push(...ae), C.value = ae.map((Ke) => Ke.id), e.record();
      } else if (o && s === "s")
        p.preventDefault(), e.save(), e.notify("设计已保存到本机");
      else if (["Delete", "Backspace"].includes(p.key))
        p.preventDefault(), e.remove();
      else if (p.key.startsWith("Arrow") && q.value.length) {
        p.preventDefault();
        const $ = p.shiftKey ? 10 : 1;
        q.value.filter((ae) => !ae.locked).forEach((ae) => {
          p.key === "ArrowLeft" && (ae.x -= $), p.key === "ArrowRight" && (ae.x += $), p.key === "ArrowUp" && (ae.y -= $), p.key === "ArrowDown" && (ae.y += $);
        }), clearTimeout(it), it = setTimeout(() => {
          it = null, e.record("微调组件位置");
        }, 450);
      } else s === "v" && Te.value ? Te.value.hand = !1 : s === "h" && Te.value ? Te.value.hand = !Te.value.hand : s === "?" && (ee.value = "help");
    }
    return Se(ee, async (p) => {
      i.embedded || (document.body.style.overflow = p ? "hidden" : ""), p ? (Sn = document.activeElement, await Ct(), (J.value || document).querySelector(
        p === "header" ? ".header-studio.is-embedded button" : ".aw-dialog button,.aw-dialog input,.aw-dialog a"
      )?.focus()) : Sn?.focus?.();
    }), Se(Q, async (p) => {
      if (!p || (y("ready", {
        save: e.save,
        getProject: e.raw,
        setProject: e.setProject,
        undo: e.undo,
        redo: e.redo,
        applyTemplate: e.applyTemplate,
        notify: e.notify
      }), i.embedded)) return;
      const o = new URLSearchParams(location.search), s = o.get("template");
      if (o.get("headerImport") === "1") {
        try {
          const $ = JSON.parse(sessionStorage.getItem("astra:header-transfer") || "null");
          $?.config && Date.now() - $.createdAt < 36e5 ? Gt(void 0, vl($.config)) : e.notify("Header 设计已过期，请从设计器重新传递");
        } catch {
          e.notify("Header 配置读取失败，可通过导入配置恢复");
        }
        sessionStorage.removeItem("astra:header-transfer"), history.replaceState({}, "", Ue("/"));
        return;
      }
      s && Tt.some(($) => $.id === s) && (await e.applyTemplate(s), re.value = "templates", K.value = !0, history.replaceState({}, "", location.pathname + "?panel=templates"));
    }), rl(() => {
      document.addEventListener("keydown", On), window.addEventListener("pointerdown", Tn), i.embedded || (xl(), Ve = Vr(async (p) => {
        for (; !Q.value; ) await new Promise((o) => setTimeout(o, 40));
        await e.setProject(p), ne(), e.notify("已接收当前项目与素材，可继续智能创作");
      }, e.notify));
    }), Vn(() => {
      clearTimeout(it), Ve(), document.removeEventListener("keydown", On), window.removeEventListener("pointerdown", Tn), i.embedded || (document.body.style.overflow = ""), yt([...It.values()]);
    }), O({
      save: e.save,
      getProject: e.raw,
      setProject: e.setProject,
      undo: e.undo,
      redo: e.redo,
      applyTemplate: e.applyTemplate,
      notify: e.notify,
      setUiTheme: h,
      uiTheme: R
    }), (p, o) => (r(), u("div", {
      ref_key: "rootEl",
      ref: J,
      class: se(["astra-workbench", [
        l.embedded ? "is-embedded" : "is-standalone",
        {
          "library-collapsed": !K.value,
          "inspector-collapsed": !F.value,
          "agent-open": de.value,
          "is-readonly": l.readonly
        }
      ]]),
      "data-ui-theme": R.value
    }, [
      n("header", Mr, [
        nn(p.$slots, "brand", {}, () => [
          l.embedded ? (r(), u("button", {
            key: 1,
            type: "button",
            class: "aw-brand",
            "aria-label": "返回",
            onClick: o[0] || (o[0] = (s) => y("exit"))
          }, [
            n("span", null, [
              d(a(dn), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[88] || (o[88] = n("strong", null, [
              V("astra"),
              n("span", null, "studio")
            ], -1)),
            o[89] || (o[89] = n("i", null, "2.0", -1))
          ])) : (r(), u("a", {
            key: 0,
            class: "aw-brand",
            href: a(Ue)("/"),
            "aria-label": "Astra Studio 首页"
          }, [
            n("span", null, [
              d(a(dn), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[86] || (o[86] = n("strong", null, [
              V("astra"),
              n("span", null, "studio")
            ], -1)),
            o[87] || (o[87] = n("i", null, "2.0", -1))
          ], 8, Sr))
        ]),
        n("div", jr, [
          nn(p.$slots, "breadcrumb", {}, () => [
            o[90] || (o[90] = n("span", null, "我的工作空间", -1)),
            d(a($t), { size: 12 }),
            o[91] || (o[91] = n("strong", null, "大屏设计器", -1))
          ])
        ]),
        n("div", Ur, [
          B.value.ai ? (r(), u("button", {
            key: 0,
            class: se(["aw-copilot-launch", { "is-running": je.value }]),
            "aria-label": "打开大屏设计智能体",
            onClick: ne
          }, [
            d(a(al), { size: 14 }),
            o[92] || (o[92] = n("span", null, "智能创作", -1))
          ], 2)) : w("", !0),
          B.value.templates ? (r(), u("button", {
            key: 1,
            class: "aw-template-explore",
            onClick: o[1] || (o[1] = (s) => Et("templates"))
          }, [
            d(a(Qn), { size: 13 }),
            o[93] || (o[93] = V("行业模板 ", -1)),
            o[94] || (o[94] = n("i", null, "NEW", -1))
          ])) : w("", !0),
          n("span", Lr, [
            o[95] || (o[95] = n("i", null, null, -1)),
            V(k(a(_e)), 1)
          ]),
          n("div", zr, [
            n("button", {
              type: "button",
              class: "aw-secondary aw-theme-trigger",
              title: "切换工作台主题配色",
              "aria-label": "切换工作台主题配色",
              "aria-haspopup": "menu",
              "aria-expanded": v.value,
              onClick: o[2] || (o[2] = ge((s) => v.value = !v.value, ["stop"]))
            }, [
              d(a(Ko), { size: 14 }),
              n("i", {
                class: "aw-theme-swatch-dot",
                style: be({ background: I.value.swatches[2] })
              }, null, 4),
              n("span", null, k(I.value.name), 1),
              d(a(un), { size: 12 })
            ], 8, Ir),
            v.value ? (r(), u("div", Er, [
              o[96] || (o[96] = n("span", { class: "aw-theme-menu-title" }, "工作台主题配色", -1)),
              (r(!0), u(j, null, G(a(sn), (s) => (r(), u("button", {
                key: s.id,
                type: "button",
                role: "menuitemradio",
                "aria-checked": R.value === s.id,
                class: se(["aw-theme-option", { active: R.value === s.id }]),
                onClick: ($) => h(s.id)
              }, [
                n("span", Ar, [
                  (r(!0), u(j, null, G(s.swatches, ($, ae) => (r(), u("i", {
                    key: ae,
                    style: be({ background: $ })
                  }, null, 4))), 128))
                ]),
                n("span", Tr, [
                  n("strong", null, k(s.name), 1),
                  n("small", null, k(s.description), 1)
                ]),
                R.value === s.id ? (r(), X(a(qt), {
                  key: 0,
                  size: 13
                })) : w("", !0)
              ], 10, Pr))), 128))
            ])) : w("", !0)
          ]),
          n("button", {
            class: "aw-secondary",
            onClick: Dl
          }, [
            d(a(Wn), { size: 14 }),
            o[97] || (o[97] = V("预览", -1))
          ]),
          B.value.publish ? (r(), u("button", {
            key: 2,
            class: "aw-primary",
            onClick: Nl
          }, [
            d(a(vn), { size: 14 }),
            o[98] || (o[98] = V("发布大屏", -1))
          ])) : w("", !0),
          nn(p.$slots, "toolbar-actions", {
            project: a(t),
            save: a(e).save,
            raw: a(e).raw
          }),
          l.embedded ? w("", !0) : (r(), u("button", {
            key: 3,
            class: "aw-avatar",
            title: a(Me) ? kt.value?.user?.name || "登录以同步云端项目" : "本地独立工作空间 · 打开项目管理",
            onClick: o[3] || (o[3] = (s) => a(Me) ? ee.value = "publish" : Et("projects"))
          }, k(kt.value?.user?.name?.slice(0, 1) || "A"), 9, Dr))
        ])
      ]),
      n("div", Nr, [
        n("nav", Or, [
          n("div", null, [
            (r(!0), u(j, null, G(jn.value, (s) => (r(), u("button", {
              key: s.id,
              class: se({ active: re.value === s.id }),
              "aria-label": s.name,
              "aria-pressed": re.value === s.id,
              "aria-expanded": re.value === s.id && K.value,
              "aria-controls": "aw-library-panel",
              onClick: ($) => Et(s.id, !0)
            }, [
              (r(), X(xe(s.icon), {
                size: 19,
                "stroke-width": 1.6
              })),
              n("span", null, k(s.name), 1)
            ], 10, Hr))), 128))
          ]),
          n("div", null, [
            B.value.headerStudio ? (r(), u("button", {
              key: 0,
              title: "编辑科技 Header",
              "aria-label": "打开 Header 设计器",
              onClick: o[4] || (o[4] = (s) => Gt())
            }, [
              d(a(hn), { size: 18 }),
              o[99] || (o[99] = n("span", null, "Header", -1))
            ])) : w("", !0),
            n("button", {
              "aria-label": "帮助与快捷键",
              onClick: o[5] || (o[5] = (s) => ee.value = "help")
            }, [
              d(a(Mo), { size: 19 }),
              o[100] || (o[100] = n("span", null, "帮助", -1))
            ])
          ])
        ]),
        ye(n("aside", Rr, [
          n("div", Br, [
            n("h2", null, k(jn.value.find((s) => s.id === re.value)?.name) + k(re.value === "components" ? "库" : re.value === "templates" ? "市场" : re.value === "assets" ? "库" : ""), 1),
            n("span", null, k(re.value === "components" ? hl.value : re.value === "layers" ? _t.value : re.value === "templates" ? a(Tt).length : re.value === "assets" ? a(Be).length : ""), 1),
            re.value === "assets" ? (r(), u("button", {
              key: 0,
              title: "上传素材",
              onClick: o[6] || (o[6] = (s) => Kt.value.click())
            }, [
              d(a(Ye), { size: 16 })
            ])) : w("", !0),
            re.value === "projects" ? (r(), u("button", {
              key: 1,
              title: "新建项目",
              onClick: o[7] || (o[7] = (s) => a(e).applyTemplate("blank"))
            }, [
              d(a(Ye), { size: 16 })
            ])) : w("", !0),
            n("button", {
              class: "aw-library-collapse",
              "aria-label": "收起资源面板",
              title: "收起左侧面板",
              onClick: Oe
            }, [
              d(a(ll), { size: 16 })
            ])
          ]),
          re.value === "components" ? (r(), u(j, { key: 0 }, [
            o[105] || (o[105] = n("p", { class: "aw-library-subtitle" }, "拖入画布，让想法即刻呈现。", -1)),
            n("div", qr, [
              d(a(_o), { size: 14 }),
              ye(n("input", {
                "onUpdate:modelValue": o[8] || (o[8] = (s) => wt.value = s),
                placeholder: "搜索组件…",
                "aria-label": "搜索组件"
              }, null, 512), [
                [Ce, wt.value]
              ]),
              o[101] || (o[101] = n("span", null, "⌕", -1))
            ]),
            n("div", Jr, [
              (r(!0), u(j, null, G(kl.value, (s) => (r(), u("button", {
                key: s,
                class: se({ active: bt.value === s }),
                onClick: ($) => bt.value = s
              }, k(s), 11, Fr))), 128))
            ]),
            n("div", Gr, [
              (r(!0), u(j, null, G(Un.value, (s) => (r(), u("button", {
                key: s.type,
                draggable: "true",
                class: "aw-component-card",
                title: s.description,
                onDragstart: ($) => Vl($, s),
                onClick: ($) => en(s.type)
              }, [
                n("div", null, [
                  d(Ws, {
                    type: s.type
                  }, null, 8, ["type"]),
                  o[102] || (o[102] = n("span", { class: "aw-card-add" }, "+", -1))
                ]),
                n("strong", null, k(s.name), 1)
              ], 40, Kr))), 128)),
              Un.value.length ? w("", !0) : (r(), u("div", Wr, [
                o[103] || (o[103] = V(" 没有找到这个组件", -1)),
                o[104] || (o[104] = n("br", null, null, -1)),
                n("button", {
                  onClick: o[9] || (o[9] = (s) => {
                    wt.value = "", bt.value = "全部";
                  })
                }, " 查看全部组件 ")
              ]))
            ]),
            o[106] || (o[106] = n("div", { class: "aw-library-footer" }, [
              n("i"),
              V("原生 SVG · ECharts · Three.js")
            ], -1))
          ], 64)) : re.value === "templates" ? (r(), u(j, { key: 1 }, [
            o[109] || (o[109] = n("p", { class: "aw-library-subtitle" }, "城市、空间地图与机械孪生。预览后，自由创作。", -1)),
            n("div", Xr, [
              (r(!0), u(j, null, G(a(Tt), (s) => (r(), u("article", {
                key: s.id,
                class: "aw-template-card"
              }, [
                n("button", {
                  class: "aw-template-thumb",
                  "aria-label": "使用模板 " + s.name,
                  style: be({ "--template-accent": s.color }),
                  onClick: ($) => a(e).applyTemplate(s.id)
                }, [
                  s.id !== "blank" ? (r(), X(Cr, {
                    key: 0,
                    template: s
                  }, null, 8, ["template"])) : (r(), X(a(Ye), {
                    key: 1,
                    size: 27,
                    "stroke-width": 1
                  }))
                ], 12, Yr),
                n("div", null, [
                  n("strong", null, k(s.name), 1),
                  n("span", null, [
                    V(k(s.tag) + " ", 1),
                    [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), u("i", Zr, "NEW")) : w("", !0)
                  ]),
                  n("p", null, k(s.description), 1),
                  n("div", Qr, [
                    !l.embedded && [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), u("a", {
                      key: 0,
                      href: a(Ue)("/templates/" + s.id + "/"),
                      target: "_blank",
                      rel: "noopener"
                    }, [
                      o[107] || (o[107] = V("全屏预览 ", -1)),
                      d(a(We), { size: 10 })
                    ], 8, _r)) : w("", !0),
                    n("button", {
                      onClick: ($) => a(e).applyTemplate(s.id)
                    }, [
                      o[108] || (o[108] = V("使用模板 ", -1)),
                      d(a(Ye), { size: 10 })
                    ], 8, ed)
                  ])
                ])
              ]))), 128))
            ]),
            o[110] || (o[110] = n("div", { class: "aw-library-footer" }, "切换模板时，当前项目会自动保存。", -1))
          ], 64)) : re.value === "layers" ? (r(), u(j, { key: 2 }, [
            o[112] || (o[112] = n("p", { class: "aw-library-subtitle" }, "上方组件位于更高图层；支持拖拽调序，双击重命名。", -1)),
            n("div", td, [
              (r(!0), u(j, null, G([...a(t).nodes].reverse(), (s) => (r(), u("div", {
                key: s.id,
                draggable: "true",
                class: se(["aw-layer-row", {
                  active: a(C).includes(s.id),
                  hidden: !s.visible,
                  "is-drag-over": dt.value === s.id && ot.value !== s.id
                }]),
                onDragstart: ($) => ot.value = s.id,
                onDragend: o[13] || (o[13] = ($) => {
                  ot.value = "", dt.value = "";
                }),
                onDragover: ge(($) => dt.value = s.id, ["prevent"]),
                onDragleave: ($) => dt.value === s.id && (dt.value = ""),
                onDrop: ge(($) => zl(s), ["prevent"])
              }, [
                n("button", {
                  class: "aw-layer-select",
                  onClick: ($) => a(e).select(s, $.shiftKey),
                  onDblclick: ge(($) => Ll(s), ["stop"])
                }, [
                  (r(), X(xe(
                    ["scene", "globe", "model", "map"].includes(s.type) ? a(Dt) : a(Mn).includes(s.type) ? a(wn) : s.type === "header" ? a(hn) : a(ta)
                  ), { size: 14 })),
                  n("span", null, [
                    ut.value === s.id ? ye((r(), u("input", {
                      key: 0,
                      "onUpdate:modelValue": o[10] || (o[10] = ($) => Ut.value = $),
                      class: "aw-layer-rename-input",
                      "aria-label": "重命名图层",
                      maxlength: "60",
                      autofocus: "",
                      onClick: o[11] || (o[11] = ge(() => {
                      }, ["stop"])),
                      onKeydown: [
                        xt(ge(($) => Dn(s), ["prevent"]), ["enter"]),
                        o[12] || (o[12] = xt(ge(($) => ut.value = "", ["stop"]), ["esc"]))
                      ],
                      onBlur: ($) => Dn(s)
                    }, null, 40, od)), [
                      [Ce, Ut.value]
                    ]) : (r(), u("strong", ad, k(s.name), 1)),
                    n("small", null, k(s.group ? "组合 · " : "") + k(Math.round(s.w)) + " × " + k(Math.round(s.h)), 1)
                  ])
                ], 40, ld),
                n("button", {
                  "aria-label": (s.locked ? "解锁" : "锁定") + s.name,
                  onClick: ($) => zn(s)
                }, [
                  (r(), X(xe(s.locked ? a(el) : a(Oo)), { size: 12 }))
                ], 8, id),
                n("button", {
                  "aria-label": (s.visible ? "隐藏" : "显示") + s.name,
                  onClick: ($) => $l(s)
                }, [
                  (r(), X(xe(s.visible ? a(Wn) : a(Io)), { size: 13 }))
                ], 8, sd)
              ], 42, nd))), 128)),
              a(t).nodes.length ? w("", !0) : (r(), u("div", rd, [...o[111] || (o[111] = [
                V(" 画布还是空的", -1),
                n("br", null, null, -1),
                V("从组件库添加第一个组件吧。 ", -1)
              ])]))
            ]),
            o[113] || (o[113] = n("div", { class: "aw-library-footer" }, "拖拽调整层级 · 双击改名 · ⌘G 组合", -1))
          ], 64)) : re.value === "assets" ? (r(), u(j, { key: 3 }, [
            o[118] || (o[118] = n("p", { class: "aw-library-subtitle" }, "把你的品牌、场景和想象带进来。", -1)),
            n("button", {
              class: "aw-upload-zone",
              disabled: ve.value,
              onClick: o[14] || (o[14] = (s) => Kt.value.click())
            }, [
              d(a(Mt), {
                size: 22,
                "stroke-width": 1.4
              }),
              n("strong", null, k(ve.value ? "正在处理素材…" : "上传自定义素材"), 1),
              o[114] || (o[114] = n("span", null, "图片 / 视频 / SVG / GLB / glTF", -1)),
              o[115] || (o[115] = n("small", null, "单个文件最大 50 MB · 本机保存", -1))
            ], 8, dd),
            n("div", ud, [
              (r(!0), u(j, null, G(a(Be), (s) => (r(), u("article", {
                key: s.id
              }, [
                n("button", {
                  class: "aw-asset-thumb",
                  "aria-label": "添加素材 " + s.name,
                  onClick: ($) => a(e).useAsset(s)
                }, [
                  ["image", "svg"].includes(s.type) ? (r(), u("img", {
                    key: 0,
                    src: Ml(s),
                    alt: s.name,
                    loading: "lazy"
                  }, null, 8, pd)) : (r(), X(xe(s.type === "model" ? a(Dt) : a(ia)), {
                    key: 1,
                    size: 28,
                    "stroke-width": 1
                  })),
                  o[116] || (o[116] = n("i", null, "+", -1))
                ], 8, md),
                n("div", null, [
                  n("strong", {
                    title: s.name
                  }, k(s.name), 9, vd),
                  n("span", null, k(s.type.toUpperCase()) + " · " + k((s.size / 1024 / 1024).toFixed(1)) + " MB", 1),
                  n("button", {
                    "aria-label": "删除素材 " + s.name,
                    onClick: ($) => a(e).deleteAsset(s)
                  }, [
                    d(a(ft), { size: 11 })
                  ], 8, yd)
                ]),
                ["image", "svg"].includes(s.type) ? (r(), u("button", {
                  key: 0,
                  class: "aw-asset-bg",
                  onClick: ($) => a(t).background.assetId === s.id ? a(e).clearBackgroundImage() : a(e).setBackgroundAsset(s)
                }, k(a(t).background.assetId === s.id ? "清除画布背景" : "设为画布背景"), 9, cd)) : w("", !0)
              ]))), 128)),
              n("button", {
                class: "aw-model-sample",
                onClick: o[15] || (o[15] = (s) => en("model"))
              }, [
                d(a(Dt), { size: 21 }),
                o[117] || (o[117] = n("div", null, [
                  n("strong", null, "工业设备示例模型"),
                  n("span", null, "内置 GLB · 可拾取 · 带动画")
                ], -1)),
                d(a(Ye), { size: 14 })
              ])
            ])
          ], 64)) : re.value === "projects" ? (r(), u(j, { key: 4 }, [
            o[123] || (o[123] = n("p", { class: "aw-library-subtitle" }, "你的创作，始终在这里。", -1)),
            n("button", {
              class: "aw-new-project",
              onClick: o[16] || (o[16] = (s) => a(e).applyTemplate("blank"))
            }, [
              d(a(Ye), { size: 15 }),
              o[119] || (o[119] = V("新建空白大屏 ", -1))
            ]),
            n("div", fd, [
              (r(!0), u(j, null, G(a(ke), (s) => (r(), u("div", {
                key: s.id,
                class: "aw-project-row-wrap"
              }, [
                n("button", {
                  class: se({ active: s.id === a(t).id }),
                  onClick: ($) => a(e).setProject(s)
                }, [
                  n("span", null, [
                    d(a(nl), { size: 19 })
                  ]),
                  n("div", null, [
                    n("strong", null, k(s.name), 1),
                    n("small", null, k(s.width) + " × " + k(s.height) + " · " + k(s.nodes.length) + " 个组件", 1),
                    n("time", null, k(new Date(s.updatedAt).toLocaleDateString("zh-CN")), 1)
                  ]),
                  s.id === a(t).id ? (r(), X(a(qt), {
                    key: 0,
                    size: 13
                  })) : w("", !0)
                ], 10, gd),
                n("div", bd, [
                  n("button", {
                    "aria-label": "复制项目 " + s.name,
                    title: "复制项目",
                    onClick: ge(($) => a(e).duplicateProject(s), ["stop"])
                  }, [
                    d(a(Nt), { size: 12 })
                  ], 8, wd),
                  n("button", {
                    class: "danger",
                    "aria-label": "删除项目 " + s.name,
                    title: "删除项目",
                    onClick: ge(($) => a(e).deleteProject(s.id), ["stop"])
                  }, [
                    d(a(ft), { size: 12 })
                  ], 8, kd)
                ])
              ]))), 128))
            ]),
            Xt.value.some((s) => !a(ke).some(($) => $.id === s.id)) ? (r(), u("div", hd, [
              o[120] || (o[120] = n("h3", null, "云端项目", -1)),
              (r(!0), u(j, null, G(Xt.value.filter((s) => !a(ke).some(($) => $.id === s.id)), (s) => (r(), u("button", {
                key: s.id,
                onClick: ($) => Cl(s.id)
              }, [
                d(a(jo), { size: 15 }),
                n("span", null, k(s.name), 1),
                d(a(We), { size: 11 })
              ], 8, xd))), 128))
            ])) : w("", !0),
            n("div", Cd, [
              n("button", {
                class: "aw-secondary wide",
                onClick: o[17] || (o[17] = (s) => Wt.value.click())
              }, [
                d(a(Mt), { size: 13 }),
                o[121] || (o[121] = V("导入项目配置 ", -1))
              ]),
              o[122] || (o[122] = n("p", null, "本机草稿保存在当前浏览器。发布后获得跨设备分享链接。", -1))
            ])
          ], 64)) : re.value === "history" ? (r(), u(j, { key: 5 }, [
            o[128] || (o[128] = n("p", { class: "aw-library-subtitle" }, "每一次尝试，都有回到原点的自由。", -1)),
            n("div", Vd, [
              n("div", $d, [
                ye(n("input", {
                  "onUpdate:modelValue": o[18] || (o[18] = (s) => jt.value = s),
                  class: "aw-snapshot-input",
                  "aria-label": "快照备注名称",
                  placeholder: "快照备注名（可选）",
                  maxlength: "60",
                  onKeydown: xt(ge(Pt, ["prevent"]), ["enter"])
                }, null, 40, Md), [
                  [Ce, jt.value]
                ]),
                n("button", {
                  class: "aw-primary wide",
                  onClick: Pt
                }, [
                  d(a(Ye), { size: 13 }),
                  o[124] || (o[124] = V("保存设计快照 ", -1))
                ])
              ]),
              n("button", {
                class: "aw-secondary wide",
                disabled: ve.value || !a(Me),
                title: a(Me) ? "保存云端版本" : "纯前端本地模式未连接云端后端",
                onClick: El
              }, [
                d(a(So), { size: 13 }),
                V(k(a(Me) ? "保存云端版本" : "保存云端版本（需后端）"), 1)
              ], 8, Sd)
            ]),
            n("div", jd, [
              (r(!0), u(j, null, G([...a(he), ...zt.value], (s) => (r(), u("div", {
                key: s.id
              }, [
                o[126] || (o[126] = n("span", { class: "aw-version-dot" }, null, -1)),
                n("div", null, [
                  s.project && mt.value === s.id ? ye((r(), u("input", {
                    key: 0,
                    "onUpdate:modelValue": o[19] || (o[19] = ($) => Lt.value = $),
                    class: "aw-layer-rename-input",
                    "aria-label": "重命名快照",
                    maxlength: "60",
                    autofocus: "",
                    onKeydown: [
                      xt(ge(($) => Nn(s), ["prevent"]), ["enter"]),
                      o[20] || (o[20] = xt(ge(($) => mt.value = "", ["stop"]), ["esc"]))
                    ],
                    onBlur: ($) => Nn(s)
                  }, null, 40, Ud)), [
                    [Ce, Lt.value]
                  ]) : (r(), u("strong", Ld, k(s.name), 1)),
                  n("small", null, k(s.project ? "本机快照" : "云端版本") + " · " + k(new Date(s.createdAt || s.created_at).toLocaleString("zh-CN", {
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit"
                  })), 1),
                  n("div", zd, [
                    n("button", {
                      onClick: ($) => s.project ? a(e).restoreSnapshot(s) : Pl(s)
                    }, [
                      o[125] || (o[125] = V(" 恢复此版本 ", -1)),
                      d(a(pn), { size: 11 })
                    ], 8, Id),
                    s.project ? (r(), u("button", {
                      key: 0,
                      "aria-label": "重命名快照 " + s.name,
                      title: "重命名快照",
                      onClick: ($) => Il(s)
                    }, [
                      d(a(Xo), { size: 11 })
                    ], 8, Ed)) : w("", !0),
                    s.project ? (r(), u("button", {
                      key: 1,
                      class: "danger",
                      "aria-label": "删除快照 " + s.name,
                      title: "删除快照",
                      onClick: ($) => a(e).deleteSnapshot(s.id)
                    }, [
                      d(a(ft), { size: 11 })
                    ], 8, Pd)) : w("", !0)
                  ])
                ])
              ]))), 128)),
              !a(he).length && !zt.value.length ? (r(), u("div", Ad, [...o[127] || (o[127] = [
                V(" 还没有历史快照", -1),
                n("br", null, null, -1),
                V("在重要修改前，保存一个版本。 ", -1)
              ])])) : w("", !0)
            ]),
            o[129] || (o[129] = n("div", { class: "aw-library-footer" }, "恢复后仍可撤销。发布会自动保存云端版本。", -1))
          ], 64)) : w("", !0)
        ], 512), [
          [Rn, K.value]
        ]),
        n("main", Td, [
          n("div", Dd, [
            n("div", null, [
              d(a(Yn), { size: 15 }),
              ye(n("input", {
                "onUpdate:modelValue": o[21] || (o[21] = (s) => a(t).name = s),
                "aria-label": "大屏名称",
                maxlength: "80",
                onChange: o[22] || (o[22] = (s) => a(e).record())
              }, null, 544), [
                [Ce, a(t).name]
              ]),
              n("div", Nd, [
                n("button", {
                  class: "aw-document-tag-btn",
                  "aria-label": "大屏文档菜单",
                  "aria-haspopup": "menu",
                  "aria-expanded": De.value,
                  onClick: o[23] || (o[23] = ge((s) => De.value = !De.value, ["stop"]))
                }, [
                  o[130] || (o[130] = V(" 大屏 ", -1)),
                  d(a(un), { size: 12 })
                ], 8, Od),
                De.value ? (r(), u("div", Hd, [
                  n("button", {
                    onClick: o[24] || (o[24] = (s) => {
                      a(e).duplicateProject(a(t)), De.value = !1;
                    })
                  }, [
                    d(a(Nt), { size: 13 }),
                    o[131] || (o[131] = V("复制当前大屏 ", -1))
                  ]),
                  n("button", {
                    onClick: o[25] || (o[25] = (s) => {
                      Pt(), De.value = !1;
                    })
                  }, [
                    d(a(Qo), { size: 13 }),
                    o[132] || (o[132] = V("保存设计快照 ", -1))
                  ]),
                  n("button", {
                    onClick: o[26] || (o[26] = (s) => {
                      tn(), De.value = !1;
                    })
                  }, [
                    d(a(mn), { size: 13 }),
                    o[133] || (o[133] = V("新窗口全屏运行 ", -1))
                  ]),
                  n("button", {
                    onClick: o[27] || (o[27] = (s) => {
                      In(), De.value = !1;
                    })
                  }, [
                    d(a(Xn), { size: 13 }),
                    o[134] || (o[134] = V("导出 JSON 配置 ", -1))
                  ]),
                  n("button", {
                    disabled: ve.value,
                    onClick: o[28] || (o[28] = (s) => {
                      En(), De.value = !1;
                    })
                  }, [
                    d(a(kn), { size: 13 }),
                    o[135] || (o[135] = V("打包项目与素材 ", -1))
                  ], 8, Rd)
                ])) : w("", !0)
              ])
            ]),
            n("div", null, [
              n("div", Bd, [
                n("button", {
                  "aria-label": "切换左侧面板",
                  title: K.value ? "收起左侧面板" : "展开左侧面板",
                  "aria-expanded": K.value,
                  "aria-controls": "aw-library-panel",
                  onClick: Oe
                }, [
                  d(a(ll), { size: 16 })
                ], 8, qd),
                n("button", {
                  "aria-label": ue.value ? "退出专注模式" : "专注画布",
                  title: ue.value ? "恢复面板布局" : "同时收起左右面板",
                  "aria-pressed": ue.value,
                  onClick: Ze
                }, [
                  (r(), X(xe(ue.value ? a(Bo) : a(tl)), { size: 15 }))
                ], 8, Jd),
                n("button", {
                  "aria-label": "切换右侧面板",
                  title: F.value ? "收起右侧面板" : "展开右侧面板",
                  "aria-expanded": F.value,
                  "aria-controls": N.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
                  onClick: ce
                }, [
                  d(a(Wo), { size: 16 })
                ], 8, Fd)
              ]),
              n("button", {
                "aria-label": "撤销",
                title: "撤销 ⌘Z",
                disabled: !a(b),
                onClick: o[29] || (o[29] = (...s) => a(e).undo && a(e).undo(...s))
              }, [
                d(a(oa), { size: 15 })
              ], 8, Gd),
              n("button", {
                "aria-label": "重做",
                title: "重做 ⌘⇧Z",
                disabled: !a(S),
                onClick: o[30] || (o[30] = (...s) => a(e).redo && a(e).redo(...s))
              }, [
                d(a(Yo), { size: 15 })
              ], 8, Kd),
              o[140] || (o[140] = n("i", null, null, -1)),
              B.value.export ? (r(), u("div", Wd, [
                n("button", {
                  title: "导入导出与更多操作",
                  "aria-label": "导入导出菜单",
                  onClick: o[31] || (o[31] = (s) => et.value = !et.value)
                }, [
                  d(a(zo), { size: 18 })
                ]),
                et.value ? (r(), u("div", Xd, [
                  n("button", {
                    onClick: o[32] || (o[32] = (s) => {
                      Wt.value.click(), et.value = !1;
                    })
                  }, [
                    d(a(Mt), { size: 13 }),
                    o[136] || (o[136] = V("导入项目配置", -1))
                  ]),
                  n("button", { onClick: In }, [
                    d(a(Xn), { size: 13 }),
                    o[137] || (o[137] = V("导出 JSON 配置", -1))
                  ]),
                  n("button", {
                    disabled: ve.value,
                    onClick: En
                  }, [
                    d(a(kn), { size: 13 }),
                    o[138] || (o[138] = V("打包项目与素材", -1))
                  ], 8, Yd),
                  l.embedded ? w("", !0) : (r(), u("a", {
                    key: 0,
                    href: a(Ue)("/city/"),
                    target: "_blank"
                  }, [
                    d(a(mn), { size: 13 }),
                    o[139] || (o[139] = V("查看原智慧城市大屏", -1))
                  ], 8, Zd))
                ])) : w("", !0)
              ])) : w("", !0)
            ])
          ]),
          n("div", Qd, [
            n("div", null, [
              n("button", {
                class: se({ active: !Te.value?.hand }),
                "aria-label": "选择工具",
                title: "选择 V",
                onClick: o[33] || (o[33] = (s) => Te.value.hand = !1)
              }, [
                d(a(qo), { size: 16 })
              ], 2),
              n("button", {
                class: se({ active: Te.value?.hand }),
                "aria-label": "平移工具",
                title: "平移 H / Space",
                onClick: o[34] || (o[34] = (s) => Te.value.hand = !Te.value.hand)
              }, [
                d(a(Ao), { size: 16 })
              ], 2),
              o[144] || (o[144] = n("i", null, null, -1)),
              n("button", {
                class: se({ active: a(t).grid }),
                "aria-pressed": a(t).grid,
                title: a(t).grid ? "隐藏智能网格" : "显示智能网格",
                "aria-label": "显示智能网格",
                onClick: o[35] || (o[35] = (s) => {
                  a(t).grid = !a(t).grid, a(e).record();
                })
              }, [
                d(a(Eo), { size: 16 })
              ], 10, _d),
              n("button", {
                class: se({ active: a(t).snap }),
                "aria-pressed": a(t).snap,
                title: a(t).snap ? "关闭自动吸附对齐" : "开启自动吸附对齐",
                "aria-label": "自动吸附对齐",
                onClick: o[36] || (o[36] = (s) => {
                  a(t).snap = !a(t).snap, a(e).record();
                })
              }, [
                d(a(Ro), { size: 16 })
              ], 10, eu),
              o[145] || (o[145] = n("i", null, null, -1)),
              n("div", tu, [
                n("button", {
                  disabled: !a(q).length,
                  title: "对齐与排列",
                  "aria-label": "对齐与排列",
                  "aria-haspopup": "menu",
                  "aria-expanded": Ge.value,
                  onClick: o[37] || (o[37] = (s) => Ge.value = !Ge.value)
                }, [
                  d(a(Gn), { size: 16 }),
                  d(a(un), { size: 10 })
                ], 8, nu),
                Ge.value ? (r(), u("div", lu, [
                  o[143] || (o[143] = n("span", null, "对齐组件", -1)),
                  n("div", null, [
                    (r(!0), u(j, null, G([
                      ["left", "左对齐", a(Gn)],
                      ["center", "水平居中", a(co)],
                      ["right", "右对齐", a(go)],
                      ["top", "顶部对齐", a(bo)],
                      ["middle", "垂直居中", a(wo)],
                      ["bottom", "底部对齐", a(fo)]
                    ], ([s, $, ae]) => (r(), u("button", {
                      key: s,
                      "aria-label": $,
                      title: $,
                      onClick: (Ke) => {
                        a(e).align(s), Ge.value = !1;
                      }
                    }, [
                      (r(), X(xe(ae), { size: 16 }))
                    ], 8, ou))), 128))
                  ]),
                  n("button", {
                    onClick: o[38] || (o[38] = (s) => {
                      a(e).distribute("x"), Ge.value = !1;
                    })
                  }, [
                    d(a(Jo), { size: 14 }),
                    o[141] || (o[141] = V("水平等间距", -1))
                  ]),
                  n("button", {
                    onClick: o[39] || (o[39] = (s) => {
                      a(e).distribute("y"), Ge.value = !1;
                    })
                  }, [
                    d(a(Fo), { size: 14 }),
                    o[142] || (o[142] = V("垂直等间距 ", -1))
                  ])
                ])) : w("", !0)
              ]),
              n("button", {
                disabled: a(q).length < 2,
                title: "组合 ⌘G",
                "aria-label": "组合所选组件",
                onClick: o[40] || (o[40] = (...s) => a(e).group && a(e).group(...s))
              }, [
                d(a(Po), { size: 16 })
              ], 8, au),
              n("button", {
                disabled: !a(q).some((s) => s.group),
                title: "取消组合 ⌘⇧G",
                "aria-label": "取消组合",
                onClick: o[41] || (o[41] = (...s) => a(e).ungroup && a(e).ungroup(...s))
              }, [
                d(a(aa), { size: 16 })
              ], 8, iu),
              o[146] || (o[146] = n("i", null, null, -1)),
              n("button", {
                disabled: !a(q).length,
                title: "上移一层",
                "aria-label": "上移一层",
                onClick: o[42] || (o[42] = (s) => a(e).reorder("up"))
              }, [
                d(a(Co), { size: 15 })
              ], 8, su),
              n("button", {
                disabled: !a(q).length,
                title: "下移一层",
                "aria-label": "下移一层",
                onClick: o[43] || (o[43] = (s) => a(e).reorder("down"))
              }, [
                d(a(ho), { size: 15 })
              ], 8, ru),
              n("button", {
                disabled: !a(q).length,
                title: "置顶",
                "aria-label": "置顶",
                onClick: o[44] || (o[44] = (s) => a(e).reorder("front"))
              }, [
                d(a(xo), { size: 15 })
              ], 8, du),
              n("button", {
                disabled: !a(q).length,
                title: "置底",
                "aria-label": "置底",
                onClick: o[45] || (o[45] = (s) => a(e).reorder("back"))
              }, [
                d(a(ko), { size: 15 })
              ], 8, uu),
              n("button", {
                disabled: !a(q).length,
                title: "复制 ⌘D",
                "aria-label": "复制组件",
                onClick: o[46] || (o[46] = (...s) => a(e).duplicate && a(e).duplicate(...s))
              }, [
                d(a(Nt), { size: 15 })
              ], 8, mu),
              n("button", {
                disabled: !a(q).length,
                title: "删除 Delete",
                "aria-label": "删除组件",
                onClick: o[47] || (o[47] = (...s) => a(e).remove && a(e).remove(...s))
              }, [
                d(a(ft), { size: 15 })
              ], 8, pu)
            ]),
            n("div", null, [
              te.value ? (r(), u("div", vu, [
                d(a(al), { size: 12 }),
                n("span", null, k(Z.value ? "智能草稿 · 未应用" : "查看原稿"), 1),
                n("button", {
                  onClick: o[48] || (o[48] = (s) => Z.value = !Z.value)
                }, k(Z.value ? "对比原稿" : "预览草稿"), 1)
              ])) : w("", !0),
              B.value.codeEditor && Ae.value && !te.value ? (r(), u("button", {
                key: 1,
                class: "aw-code-edit-launch",
                "aria-label": "打开前端代码工作区",
                onClick: o[49] || (o[49] = (s) => Re())
              }, [
                d(a(Uo), { size: 13 }),
                o[147] || (o[147] = V("代码", -1))
              ])) : w("", !0),
              H.value && !te.value ? (r(), u("button", {
                key: 2,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前 3D 场景编辑",
                onClick: o[50] || (o[50] = (s) => oe())
              }, [
                d(a(Dt), { size: 14 }),
                o[148] || (o[148] = V("场景编辑", -1))
              ])) : w("", !0),
              n("span", null, k(a(q).length ? a(q).length + " 个已选" : _t.value + " 个组件"), 1),
              n("button", {
                title: a(_) ? "暂停动效" : "播放动效",
                "aria-label": a(_) ? "暂停动效" : "播放动效",
                onClick: o[51] || (o[51] = (s) => _.value = !a(_))
              }, [
                (r(), X(xe(a(_) ? a(ol) : a(Jt)), { size: 14 }))
              ], 8, yu),
              n("button", {
                title: me.value ? "收起配置面板" : "展开配置面板",
                "aria-label": "切换配置面板",
                "aria-expanded": me.value,
                "aria-controls": "aw-property-panel",
                onClick: ze
              }, [
                d(a(ea), { size: 16 })
              ], 8, cu)
            ])
          ]),
          a(Q) ? (r(), X(ka, {
            key: 0,
            ref_key: "editor",
            ref: Te,
            project: te.value && Z.value ? te.value : a(t),
            readonly: l.readonly || !!te.value && Z.value,
            "selected-ids": te.value && Z.value ? [] : a(C),
            playing: a(_) && !ee.value,
            assets: a(pe),
            onSelect: a(e).select,
            onSelection: o[52] || (o[52] = (s) => C.value = s),
            onRecord: a(e).record,
            onTransactionStart: a(e).beginTransaction,
            onTransactionEnd: a(e).commitTransaction,
            onTransactionCancel: a(e).cancelTransaction,
            onContextMenu: Ul,
            onAdd: en
          }, null, 8, ["project", "readonly", "selected-ids", "playing", "assets", "onSelect", "onRecord", "onTransactionStart", "onTransactionEnd", "onTransactionCancel"])) : (r(), u("div", fu, [
            d(a(_n), {
              size: 24,
              class: "spin"
            }),
            o[149] || (o[149] = V("正在恢复你的工作空间 ", -1))
          ])),
          n("button", {
            class: "aw-panel-handle aw-panel-handle-left",
            "aria-label": K.value ? "收起左侧面板" : "展开左侧面板",
            title: K.value ? "收起左侧面板" : "展开左侧面板",
            "aria-expanded": K.value,
            "aria-controls": "aw-library-panel",
            onClick: Oe
          }, [
            (r(), X(xe(K.value ? a(Kn) : a($t)), { size: 14 }))
          ], 8, gu),
          n("button", {
            class: "aw-panel-handle aw-panel-handle-right",
            "aria-label": F.value ? "收起右侧面板" : "展开右侧面板",
            title: F.value ? "收起右侧面板" : "展开右侧面板",
            "aria-expanded": F.value,
            "aria-controls": N.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
            onClick: ce
          }, [
            (r(), X(xe(F.value ? a($t) : a(Kn)), { size: 14 })),
            je.value && !F.value ? (r(), u("i", wu)) : w("", !0)
          ], 8, bu),
          n("footer", ku, [
            n("span", null, [
              o[150] || (o[150] = n("i", null, null, -1)),
              V(k(a(Me) ? "云端联调模式" : "纯前端本地模式") + " ", 1),
              n("b", null, k(Ln.value > 0 ? "已接入 " + Ln.value + " 个动态数据源" : "本地演示数据"), 1)
            ]),
            n("span", null, [
              o[152] || (o[152] = V("WebGL / SVG / ECharts ", -1)),
              n("button", {
                onClick: o[53] || (o[53] = (s) => ee.value = "help")
              }, [
                d(a(Zn), { size: 12 }),
                o[151] || (o[151] = V("快捷键", -1))
              ])
            ])
          ])
        ]),
        Le.value ? ye((r(), X(Is, {
          key: 0,
          onCodeEdit: o[54] || (o[54] = (s) => Re(a(E))),
          onHeaderEdit: o[55] || (o[55] = (s) => Gt(a(E))),
          onSceneEdit: o[56] || (o[56] = (s) => oe(a(E))),
          onClearBg: a(e).clearBackgroundImage,
          id: "aw-property-panel",
          "aria-label": "配置面板",
          project: a(t),
          node: a(E),
          selected: a(q),
          count: a(q).length,
          onRecord: a(e).record,
          onNotify: a(e).notify,
          onAssets: o[57] || (o[57] = (s) => Et("assets")),
          onClose: le
        }, null, 8, ["onClearBg", "project", "node", "selected", "count", "onRecord", "onNotify"])), [
          [Rn, me.value]
        ]) : w("", !0),
        B.value.ai && we.value ? (r(), X(a(D), {
          key: 1,
          id: "aw-agent-panel",
          visible: de.value,
          project: a(t),
          revision: a(L),
          "selected-ids": a(C),
          "apply-design": lt,
          "undo-design": ie,
          onClose: le,
          onDraft: nt,
          onBusy: o[58] || (o[58] = (s) => je.value = s),
          onNotify: a(e).notify
        }, null, 8, ["visible", "project", "revision", "selected-ids", "onNotify"])) : w("", !0),
        K.value || F.value ? (r(), u("button", {
          key: 2,
          class: "aw-panel-backdrop",
          "aria-label": "收起面板并返回画布",
          onClick: o[59] || (o[59] = (s) => {
            K.value = !1, F.value = !1;
          })
        })) : w("", !0)
      ]),
      n("input", {
        ref_key: "fileInput",
        ref: Kt,
        type: "file",
        multiple: "",
        accept: ".glb,.gltf,.svg,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm",
        hidden: "",
        onChange: Sl
      }, null, 544),
      n("input", {
        ref_key: "jsonInput",
        ref: Wt,
        type: "file",
        accept: ".json,.zip",
        hidden: "",
        onChange: jl
      }, null, 544),
      d(Hl, { name: "aw-toast" }, {
        default: yn(() => [
          a(rt) && ee.value !== "scene" && ee.value !== "header" ? (r(), u("div", hu, [
            d(a(Vo), { size: 16 }),
            V(k(a(rt)), 1)
          ])) : w("", !0)
        ]),
        _: 1
      }),
      ee.value === "header" && Pe.value ? (r(), X(a($e), {
        key: 0,
        embedded: "",
        "initial-config": Pe.value,
        "target-name": Ft.value?.name,
        applying: He.value,
        onApply: wl,
        onCancel: o[60] || (o[60] = (s) => ee.value = null)
      }, {
        preview: yn(({ config: s, playing: $ }) => [
          d(Bn, {
            project: bl(s),
            playing: $,
            assets: a(pe),
            mode: "contain"
          }, null, 8, ["project", "playing", "assets"])
        ]),
        _: 1
      }, 8, ["initial-config", "target-name", "applying"])) : w("", !0),
      ee.value === "code" && Fe.value ? (r(), X(a(Qe), {
        key: 1,
        node: Fe.value,
        theme: Qt.value,
        assets: a(pe),
        onApply: U,
        onCancel: o[61] || (o[61] = (s) => ee.value = null)
      }, null, 8, ["node", "theme", "assets"])) : w("", !0),
      ee.value === "scene" && Y.value ? (r(), X(a(z), {
        key: 2,
        node: Y.value,
        theme: Qt.value,
        assets: a(pe),
        "model-assets": a(Be),
        "upload-models": a(e).addAssets,
        "include-asset": a(e).includeAsset,
        onApply: gt,
        onCancel: o[62] || (o[62] = (s) => ee.value = null)
      }, null, 8, ["node", "theme", "assets", "model-assets", "upload-models", "include-asset"])) : w("", !0),
      ee.value === "preview" ? (r(), u("div", {
        key: 3,
        class: "aw-modal-backdrop preview-backdrop",
        onClick: o[68] || (o[68] = ge((s) => ee.value = null, ["self"]))
      }, [
        n("section", xu, [
          n("header", null, [
            n("div", null, [
              o[153] || (o[153] = n("span", { class: "aw-live-dot" }, null, -1)),
              n("strong", null, k(a(t).name), 1),
              o[154] || (o[154] = n("span", null, "实时预览 · 点击组件体验交互联动", -1))
            ]),
            n("div", null, [
              ye(n("select", {
                "onUpdate:modelValue": o[63] || (o[63] = (s) => a(t).fit = s),
                "aria-label": "预览适配方式"
              }, [...o[155] || (o[155] = [
                n("option", { value: "contain" }, "等比适应", -1),
                n("option", { value: "cover" }, "全屏铺满", -1),
                n("option", { value: "width" }, "宽度适应", -1),
                n("option", { value: "stretch" }, "拉伸填满", -1)
              ])], 512), [
                [Rl, a(t).fit]
              ]),
              l.embedded ? w("", !0) : (r(), u("button", {
                key: 0,
                title: "在新标签页全屏独立运行",
                "aria-label": "新窗口独立运行",
                onClick: tn
              }, [
                d(a(mn), { size: 15 })
              ])),
              n("button", {
                "aria-label": "预览全屏",
                onClick: o[64] || (o[64] = (s) => s.currentTarget.closest("section").requestFullscreen?.())
              }, [
                d(a(tl), { size: 16 })
              ]),
              n("button", {
                "aria-label": "关闭预览",
                onClick: o[65] || (o[65] = (s) => ee.value = null)
              }, [
                d(a(Bt), { size: 19 })
              ])
            ])
          ]),
          d(Bn, {
            project: a(t),
            playing: a(_),
            assets: a(pe),
            request: a(g).request,
            "transform-response": a(g).transformResponse,
            "asset-base-url": a(g).assetBaseUrl,
            onWidgetAction: o[66] || (o[66] = (s) => y("widget-action", s))
          }, null, 8, ["project", "playing", "assets", "request", "transform-response", "asset-base-url"]),
          n("footer", null, [
            o[156] || (o[156] = n("span", null, "真实场景交互 · 配置即所见", -1)),
            n("button", {
              onClick: o[67] || (o[67] = (s) => _.value = !a(_))
            }, [
              (r(), X(xe(a(_) ? a(ol) : a(Jt)), { size: 14 })),
              V(k(a(_) ? "暂停动效" : "播放动效"), 1)
            ])
          ])
        ])
      ])) : w("", !0),
      ee.value === "publish" ? (r(), u("div", {
        key: 4,
        class: "aw-modal-backdrop",
        onClick: o[71] || (o[71] = ge((s) => !ve.value && (ee.value = null), ["self"]))
      }, [
        n("section", Cu, [
          n("header", null, [
            n("div", null, [
              d(a(vn), { size: 17 }),
              o[157] || (o[157] = n("strong", null, "让你的设计，被看见。", -1))
            ]),
            n("button", {
              "aria-label": "关闭发布",
              disabled: ve.value,
              onClick: o[69] || (o[69] = (s) => ee.value = null)
            }, [
              d(a(Bt), { size: 18 })
            ], 8, Vu)
          ]),
          n("div", $u, [
            n("div", Mu, [
              n("span", null, [
                d(a(nl), {
                  size: 24,
                  "stroke-width": 1.3
                })
              ]),
              n("div", null, [
                n("strong", null, k(a(t).name), 1),
                n("small", null, k(a(t).width) + " × " + k(a(t).height) + " · " + k(_t.value) + " 个组件", 1)
              ]),
              o[158] || (o[158] = n("i", null, "READY", -1))
            ]),
            pt.value ? (r(), u(j, { key: 1 }, [
              n("div", Au, [
                d(a(yl), {
                  size: 30,
                  "stroke-width": 1.3
                }),
                o[163] || (o[163] = n("h3", null, "已经准备好，与你的观众见面。", -1)),
                o[164] || (o[164] = n("p", null, "大屏已发布，访问权限已在服务端生效。", -1))
              ]),
              n("label", Tu, [
                n("input", {
                  value: pt.value,
                  "aria-label": "大屏分享链接",
                  readonly: ""
                }, null, 8, Du),
                n("button", { onClick: Tl }, [
                  d(a(Nt), { size: 15 })
                ])
              ]),
              tt.value === "token" ? (r(), u("p", Nu, " 该链接含访问令牌，请仅分享给需要查看的人。重新发布将更新令牌。 ")) : w("", !0),
              n("a", {
                href: pt.value,
                class: "aw-primary wide",
                target: "_blank",
                rel: "noopener"
              }, [
                o[165] || (o[165] = V("打开已发布大屏 ", -1)),
                d(a(We), { size: 14 })
              ], 8, Ou)
            ], 64)) : (r(), u(j, { key: 0 }, [
              o[162] || (o[162] = n("p", { class: "aw-publish-label" }, "选择访问方式", -1)),
              n("div", Su, [
                (r(!0), u(j, null, G([
                  { id: "public", name: "公开分享", icon: a(Lo), description: "持有链接即可查看" },
                  {
                    id: "password",
                    name: "密码查看",
                    icon: a(el),
                    description: "输入正确密码后查看"
                  },
                  {
                    id: "token",
                    name: "Token 验证",
                    icon: a(na),
                    description: "使用独立访问令牌"
                  }
                ], (s) => (r(), u("button", {
                  class: se({ active: tt.value === s.id }),
                  onClick: ($) => tt.value = s.id
                }, [
                  (r(), X(xe(s.icon), { size: 18 })),
                  n("strong", null, k(s.name), 1),
                  n("span", null, k(s.description), 1),
                  tt.value === s.id ? (r(), X(a(qt), {
                    key: 0,
                    size: 13
                  })) : w("", !0)
                ], 10, ju))), 256))
              ]),
              tt.value === "password" ? (r(), u("label", Uu, [
                o[159] || (o[159] = V("查看密码", -1)),
                ye(n("input", {
                  "onUpdate:modelValue": o[70] || (o[70] = (s) => ht.value = s),
                  type: "password",
                  minlength: "6",
                  autocomplete: "new-password",
                  placeholder: "设置至少 6 位密码",
                  "aria-label": "大屏查看密码"
                }, null, 512), [
                  [Ce, ht.value]
                ])
              ])) : w("", !0),
              n("div", Lu, [
                d(a(pn), { size: 15 }),
                o[160] || (o[160] = n("p", null, "发布时自动保存云端快照，可在历史中恢复。上传素材会同步到你的账号。", -1))
              ]),
              vt.value ? w("", !0) : (r(), u("div", zu, [
                d(a(Ho), { size: 16 }),
                n("div", null, [
                  n("strong", null, k(a(Jn) ? "当前为静态托管本机模式" : a(Me) ? "登录后发布并同步到云端" : "当前为纯前端本地独立运行模式"), 1),
                  n("p", null, k(a(Jn) ? "可编辑、预览和导出项目；云端保存、SQL 与受保护分享需要连接独立后端服务。" : a(Me) ? "编辑与本机保存无需登录。" : "编辑、本地预览、IndexedDB 自动保存、快照与 JSON/ZIP 导出均可离线使用；如需云端发布，请在 .env.local 设置 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server。"), 1),
                  a(Me) ? (r(), u("a", {
                    key: 0,
                    href: kt.value?.signInUrl || "/signin-with-chatgpt?return_to=%2F",
                    target: "_top"
                  }, [
                    o[161] || (o[161] = V("使用 ChatGPT 登录 ", -1)),
                    d(a(We), { size: 13 })
                  ], 8, Iu)) : w("", !0)
                ])
              ])),
              at.value ? (r(), u("p", Eu, k(at.value), 1)) : w("", !0),
              n("button", {
                class: "aw-primary wide publish-action",
                disabled: ve.value || !vt.value,
                onClick: Al
              }, [
                (r(), X(xe(ve.value ? a(_n) : a(vn)), {
                  class: se({ spin: ve.value }),
                  size: 15
                }, null, 8, ["class"])),
                V(k(ve.value ? "正在同步素材并发布…" : "发布这个大屏"), 1)
              ], 8, Pu)
            ], 64))
          ])
        ])
      ])) : w("", !0),
      ee.value === "help" ? (r(), u("div", {
        key: 5,
        class: "aw-modal-backdrop",
        onClick: o[73] || (o[73] = ge((s) => ee.value = null, ["self"]))
      }, [
        n("section", Hu, [
          n("header", null, [
            n("div", null, [
              d(a(Zn), { size: 18 }),
              o[166] || (o[166] = n("strong", null, "让灵感，少一些等待。", -1))
            ]),
            n("button", {
              "aria-label": "关闭帮助",
              onClick: o[72] || (o[72] = (s) => ee.value = null)
            }, [
              d(a(Bt), { size: 18 })
            ])
          ]),
          n("div", null, [
            o[172] || (o[172] = n("p", null, "拖入组件 → 配置样式与数据 → 实时预览 → 发布分享", -1)),
            n("dl", null, [
              (r(), u(j, null, G([
                ["选择 / 平移", "V / H"],
                ["临时平移画布", "Space + 拖动"],
                ["多选组件", "Shift + 点击 / 框选"],
                ["单独选择组合内组件", "双击"],
                ["撤销 / 重做", "⌘ Z / ⌘ ⇧ Z / Ctrl Y"],
                ["复制组件", "⌘ D"],
                ["复制 / 粘贴", "⌘ C / ⌘ V"],
                ["组合 / 解组", "⌘ G / ⌘ ⇧ G"],
                ["精细移动 / 快速移动", "方向键 / Shift + 方向键"],
                ["旋转组件", "拖动顶部旋转手柄（Shift 15°）"],
                ["等比缩放 / 关闭吸附", "Shift / Alt + 拖动"],
                ["画布缩放", "⌘ + 滚轮"],
                ["保存 / 删除", "⌘ S / Delete"]
              ], ([s, $]) => (r(), u(j, null, [
                n("dt", null, k(s), 1),
                n("dd", null, k($), 1)
              ], 64))), 64))
            ]),
            o[173] || (o[173] = n("p", null, "Windows / Linux 使用 Ctrl 替代 ⌘。所有演示数据均可替换为真实数据源。", -1)),
            n("div", Ru, [
              n("a", {
                href: a(Ue)("/header-studio/"),
                target: "_blank"
              }, [
                o[167] || (o[167] = V("Header Studio ", -1)),
                d(a(We), { size: 12 })
              ], 8, Bu),
              n("a", {
                href: a(Ue)("/city/"),
                target: "_blank"
              }, [
                o[168] || (o[168] = V("城市大屏 ", -1)),
                d(a(We), { size: 12 })
              ], 8, qu),
              n("a", {
                href: a(Ue)("/demo01/"),
                target: "_blank"
              }, [
                o[169] || (o[169] = V("农业 ", -1)),
                d(a(We), { size: 12 })
              ], 8, Ju),
              n("a", {
                href: a(Ue)("/demo02/"),
                target: "_blank"
              }, [
                o[170] || (o[170] = V("工业 ", -1)),
                d(a(We), { size: 12 })
              ], 8, Fu),
              n("a", {
                href: a(Ue)("/demo03/"),
                target: "_blank"
              }, [
                o[171] || (o[171] = V("园区 ", -1)),
                d(a(We), { size: 12 })
              ], 8, Gu)
            ])
          ])
        ])
      ])) : w("", !0),
      fe.value ? (r(), u("div", {
        key: 6,
        class: "aw-context-menu",
        role: "menu",
        "aria-label": "画布快捷菜单",
        style: be({ left: fe.value.x + "px", top: fe.value.y + "px" })
      }, [
        a(q).length ? (r(), u(j, { key: 0 }, [
          n("button", {
            onClick: o[74] || (o[74] = (s) => {
              a(e).duplicate(), fe.value = null;
            })
          }, [...o[174] || (o[174] = [
            n("span", null, "复制组件", -1),
            n("small", null, "⌘D", -1)
          ])]),
          n("button", {
            onClick: o[75] || (o[75] = (s) => {
              a(e).reorder("up"), fe.value = null;
            })
          }, [...o[175] || (o[175] = [
            n("span", null, "上移一层", -1)
          ])]),
          n("button", {
            onClick: o[76] || (o[76] = (s) => {
              a(e).reorder("down"), fe.value = null;
            })
          }, [...o[176] || (o[176] = [
            n("span", null, "下移一层", -1)
          ])]),
          n("button", {
            onClick: o[77] || (o[77] = (s) => {
              a(e).reorder("front"), fe.value = null;
            })
          }, [...o[177] || (o[177] = [
            n("span", null, "置于顶层", -1)
          ])]),
          n("button", {
            onClick: o[78] || (o[78] = (s) => {
              a(e).reorder("back"), fe.value = null;
            })
          }, [...o[178] || (o[178] = [
            n("span", null, "置于底层", -1)
          ])]),
          o[182] || (o[182] = n("i", null, null, -1)),
          a(q).length >= 2 ? (r(), u("button", {
            key: 0,
            onClick: o[79] || (o[79] = (s) => {
              a(e).group(), fe.value = null;
            })
          }, [...o[179] || (o[179] = [
            n("span", null, "组合组件", -1),
            n("small", null, "⌘G", -1)
          ])])) : w("", !0),
          a(q).some((s) => s.group) ? (r(), u("button", {
            key: 1,
            onClick: o[80] || (o[80] = (s) => {
              a(e).ungroup(), fe.value = null;
            })
          }, [...o[180] || (o[180] = [
            n("span", null, "取消组合", -1),
            n("small", null, "⌘⇧G", -1)
          ])])) : w("", !0),
          a(E) ? (r(), u("button", {
            key: 2,
            onClick: o[81] || (o[81] = (s) => {
              zn(a(E)), fe.value = null;
            })
          }, [
            n("span", null, k(a(E).locked ? "解锁组件" : "锁定组件"), 1)
          ])) : w("", !0),
          n("button", {
            class: "danger",
            onClick: o[82] || (o[82] = (s) => {
              a(e).remove(), fe.value = null;
            })
          }, [...o[181] || (o[181] = [
            n("span", null, "删除组件", -1),
            n("small", null, "Del", -1)
          ])])
        ], 64)) : (r(), u(j, { key: 1 }, [
          n("button", {
            onClick: o[83] || (o[83] = (s) => {
              tn(), fe.value = null;
            })
          }, [...o[183] || (o[183] = [
            n("span", null, "新窗口全屏运行", -1)
          ])]),
          n("button", {
            onClick: o[84] || (o[84] = (s) => {
              Pt(), fe.value = null;
            })
          }, [...o[184] || (o[184] = [
            n("span", null, "保存设计快照", -1)
          ])]),
          n("button", {
            onClick: o[85] || (o[85] = (s) => {
              C.value = a(t).nodes.filter(($) => !$.locked && $.visible).map(($) => $.id), fe.value = null;
            })
          }, [...o[185] || (o[185] = [
            n("span", null, "全选可用组件", -1),
            n("small", null, "⌘A", -1)
          ])])
        ], 64))
      ], 4)) : w("", !0)
    ], 10, $r));
  }
}, l1 = Bl({
  name: "AstraWorkbench",
  inheritAttrs: !1,
  props: {
    embedded: { type: Boolean, default: !0 }
  },
  setup(l, { attrs: O, slots: m, expose: i }) {
    const y = M(null);
    return i({
      save: () => y.value?.save?.(),
      getProject: () => y.value?.getProject?.(),
      setProject: (g, R) => y.value?.setProject?.(g, R),
      undo: () => y.value?.undo?.(),
      redo: () => y.value?.redo?.(),
      applyTemplate: (g) => y.value?.applyTemplate?.(g),
      notify: (g) => y.value?.notify?.(g),
      setUiTheme: (g) => y.value?.setUiTheme?.(g)
    }), () => ql(Ku, { ...O, embedded: l.embedded, ref: y }, m);
  }
});
export {
  l1 as A,
  $o as B,
  Uo as C,
  kn as D,
  Wn as E,
  Xn as F,
  Eo as G,
  pi as H,
  To as I,
  Co as J,
  Zn as K,
  _n as L,
  qo as M,
  n1 as N,
  jo as O,
  Jt as P,
  c as Q,
  Zo as R,
  _o as S,
  ft as T,
  Mt as U,
  Dt as V,
  el as W,
  Oo as X,
  ko as Y,
  Ku as _,
  qt as a,
  Ye as b,
  ol as c,
  xn as d,
  cl as e,
  hn as f,
  $t as g,
  un as h,
  No as i,
  Io as j,
  oa as k,
  Yo as l,
  fl as m,
  Ro as n,
  Jo as o,
  la as p,
  Nt as q,
  Vo as r,
  Do as s,
  t1 as t,
  sa as u,
  e1 as v,
  al as w,
  ea as x,
  na as y,
  yl as z
};
