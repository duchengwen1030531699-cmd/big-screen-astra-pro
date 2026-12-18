import { ref as z, computed as G, watch as Ie, onBeforeUnmount as Ln, toRaw as _n, onMounted as xl, openBlock as r, createElementBlock as m, createElementVNode as t, Fragment as E, renderList as W, normalizeStyle as Se, toDisplayString as C, withModifiers as Me, normalizeClass as ye, createVNode as u, withCtx as Gt, createCommentVNode as x, createTextVNode as $, nextTick as Lt, unref as a, createBlock as Z, resolveDynamicComponent as ze, withDirectives as oe, vModelText as ue, vModelSelect as Yt, createStaticVNode as io, defineAsyncComponent as jt, shallowRef as so, renderSlot as pn, withKeys as Ut, vShow as el, Transition as tl, defineComponent as ro, h as uo } from "vue";
import { _ as mo, b as zn, r as Cl, H as po, k as Kt, j as vo, x as yo, l as Vl, t as co, o as fo, a as nl } from "./ScreenPlayer-DRfxYDa_.js";
import { K as In, L as Re, f as kn, y as bt, ae as go, P as wt, n as bo, b as wo, k as hn, an as ko, ah as $l, E as Ne, am as ho, F as xo, G as Co, B as Vo, H as En, a0 as vn, $ as ll, Z as Ml, h as Pn, e as yn, I as mt, d as $o, R as Wt, ag as xn, v as Xt, w as Mo, D as So, aj as Le, a as jo, q as Uo, ai as ol, a4 as lt, a3 as Lo } from "./context-BTsW59Bx.js";
import { m as Zt, c as zo, r as Io, D as al, t as Bt } from "./ui-themes-DyiAeB3X.js";
import { a as cn, l as Eo, X as It, A as Xe } from "./geography-B0ky-1NP.js";
import { c as A } from "./createLucideIcon-CtAN6t5w.js";
import { l as Po, b as To, n as il, p as Ao } from "./component-loader-DghWXccx.js";
import { W as Cn } from "./workflow-Bb9RuY1G.js";
const No = A("AlignCenterIcon", [
  ["path", { d: "M17 12H7", key: "16if0g" }],
  ["path", { d: "M19 18H5", key: "18s9l3" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const Do = A("AlignEndVerticalIcon", [
  ["rect", { width: "16", height: "6", x: "2", y: "4", rx: "2", key: "10wcwx" }],
  ["rect", { width: "9", height: "6", x: "9", y: "14", rx: "2", key: "4p5bwg" }],
  ["path", { d: "M22 22V2", key: "12ipfv" }]
]);
const sl = A("AlignLeftIcon", [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const Oo = A("AlignRightIcon", [
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M21 18H7", key: "1ygte8" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const Ho = A("AlignStartVerticalIcon", [
  ["rect", { width: "9", height: "6", x: "6", y: "14", rx: "2", key: "lpm2y7" }],
  ["rect", { width: "16", height: "6", x: "6", y: "4", rx: "2", key: "rdj6ps" }],
  ["path", { d: "M2 2v20", key: "1ivd8o" }]
]);
const Ro = A("AlignVerticalJustifyCenterIcon", [
  ["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2", key: "1i8z2d" }],
  ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2", key: "ypihtt" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
const Bo = A("ArrowDownToLineIcon", [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
]);
const Jo = A("ArrowDownIcon", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const qo = A("ArrowUpToLineIcon", [
  ["path", { d: "M5 3h14", key: "7usisc" }],
  ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
  ["path", { d: "M12 7v14", key: "1akyts" }]
]);
const Fo = A("ArrowUpIcon", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const fn = A("BlocksIcon", [
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  [
    "path",
    {
      d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
      key: "1fpvtg"
    }
  ]
]);
const Jt = A("BoxIcon", [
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
const Go = A("CheckCheckIcon", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const Vn = A("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const rl = A("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const dl = A("ChevronLeftIcon", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const kt = A("ChevronRightIcon", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const Ko = A("CircleCheckIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Wo = A("CircleHelpIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const Xo = A("CloudUploadIcon", [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
]);
const Zo = A("CloudIcon", [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
]);
const Yo = A("CodeXmlIcon", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
]);
const qt = A("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const ht = A("DatabaseIcon", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
const $n = A("DownloadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const Qo = A("EarthIcon", [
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
const _o = A("EllipsisIcon", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
const gn = A("ExternalLinkIcon", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const ea = A("EyeOffIcon", [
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
const ul = A("EyeIcon", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const ml = A("FileJsonIcon", [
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
const pl = A("FolderOpenIcon", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const ta = A("Grid2x2Icon", [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
]);
const na = A("GroupIcon", [
  ["path", { d: "M3 7V5c0-1.1.9-2 2-2h2", key: "adw53z" }],
  ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2", key: "an4l38" }],
  ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2", key: "144t0e" }],
  ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2", key: "rtnfgi" }],
  ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1", key: "1eyiv7" }],
  ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1", key: "1qlmkx" }]
]);
const la = A("HandIcon", [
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
const bn = A("HistoryIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
const oa = A("ImageIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
const aa = A("InfoIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
]);
const vl = A("KeyboardIcon", [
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
const ia = A("LayersIcon", [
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
const sa = A("LayoutTemplateIcon", [
  ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
  ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
  ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
]);
const yl = A("LoaderCircleIcon", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const ra = A("LockOpenIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
]);
const cl = A("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
const da = A("LogInIcon", [
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
  ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
  ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }]
]);
const ua = A("MagnetIcon", [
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
const fl = A("Maximize2Icon", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const ma = A("Minimize2Icon", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const gl = A("MonitorIcon", [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
]);
const pa = A("MousePointer2Icon", [
  [
    "path",
    {
      d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
      key: "edeuup"
    }
  ]
]);
const va = A("MoveHorizontalIcon", [
  ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }]
]);
const ya = A("MoveVerticalIcon", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m8 18 4 4 4-4", key: "bh5tu3" }],
  ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }]
]);
const ca = A("PaintbrushIcon", [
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
const bl = A("PanelLeftIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
const fa = A("PanelRightIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Mn = A("PanelTopIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }]
]);
const wl = A("PauseIcon", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
const ga = A("PencilIcon", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Sn = A("PlayIcon", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
const He = A("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const ba = A("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
const wa = A("RotateCcwIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Sl = A("SaveIcon", [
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
const ka = A("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
const ha = A("Settings2Icon", [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const xa = A("ShapesIcon", [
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
const wn = A("Share2Icon", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
const Ca = A("ShieldCheckIcon", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Va = A("SlidersHorizontalIcon", [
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
const kl = A("SparklesIcon", [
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
const pt = A("Trash2Icon", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const $a = A("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const Ma = A("UngroupIcon", [
  ["rect", { width: "8", height: "6", x: "5", y: "4", rx: "1", key: "nzclkv" }],
  ["rect", { width: "8", height: "6", x: "11", y: "14", rx: "1", key: "4tytwb" }]
]);
const Et = A("UploadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
const Sa = A("VideoIcon", [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
]);
function ja(n = {}) {
  const D = In({ storage: n.storage, registry: n.registry }), v = D.storage, i = D.registry, c = z(
    /** @type {AstraProject} */
    n.initialProject ? Re(JSON.parse(JSON.stringify(n.initialProject)), { registry: i }) : Zt()
  ), b = z(
    /** @type {string[]} */
    []
  ), B = z(!1), w = z(!0), y = z(!1), V = z(
    /** @type {Record<string, string>} */
    {}
  ), J = z(
    /** @type {any[]} */
    []
  ), q = z(
    /** @type {any[]} */
    []
  ), N = z(
    /** @type {any[]} */
    []
  ), h = z("正在恢复项目"), j = z(""), X = z(0), U = z(0), M = zo();
  let me, H, ce = !1, fe = 0;
  const ne = (k, S = "更新画布") => typeof k == "string" && k.trim() ? k : S;
  function ie() {
    B.value && (h.value = "正在保存…", clearTimeout(me), me = setTimeout(Ue, 650));
  }
  const je = () => JSON.parse(JSON.stringify(_n(c.value))), ge = G(
    () => c.value.nodes.filter((k) => b.value.includes(k.id))
  ), Ze = G(() => ge.value.length === 1 ? ge.value[0] : null), Ce = G(() => kn(ge.value));
  function Y(k) {
    j.value = k, clearTimeout(H), H = setTimeout(() => j.value = "", 3200);
  }
  function de(k = "更新画布") {
    const S = M.record(c.value, ne(k));
    return S && (U.value += 1), S;
  }
  function ot(k = "批量操作") {
    M.beginTransaction(ne(k, "批量操作")), U.value += 1;
  }
  function Ye(k) {
    const S = typeof k == "string" && k.trim() ? k : void 0, P = M.commitTransaction(c.value, S);
    return U.value += 1, P && (n.onChange?.(je()), ie()), P;
  }
  function qe() {
    M.cancelTransaction(), U.value += 1;
  }
  function at() {
    const k = M.undo();
    if (!k) return;
    U.value += 1;
    const S = JSON.stringify(c.value.assets);
    c.value = k, S !== JSON.stringify(c.value.assets) && we().catch(() => Y("素材恢复失败，请重新打开项目")), b.value = b.value.filter(
      (P) => c.value.nodes.some((O) => O.id === P)
    );
  }
  function be() {
    const k = M.redo();
    if (!k) return;
    U.value += 1;
    const S = JSON.stringify(c.value.assets);
    c.value = k, S !== JSON.stringify(c.value.assets) && we().catch(() => Y("素材恢复失败，请重新打开项目")), b.value = b.value.filter(
      (P) => c.value.nodes.some((O) => O.id === P)
    );
  }
  async function Te() {
    let k = !1;
    try {
      if (n.initialProject)
        c.value = Re(JSON.parse(JSON.stringify(n.initialProject)), {
          registry: i
        }), k = !0;
      else if (n.autoHydrate !== !1) {
        const _ = await v.getActiveProjectId?.(), re = _ ? await v.getProject(_) : null;
        if (re)
          try {
            c.value = Re(re, { registry: i }), k = !0;
          } catch (st) {
            Y(st.message || "上次项目无法载入");
          }
      }
      const [S, P, O] = await Promise.all([
        v.listAssets().catch(() => []),
        v.listProjects().catch(() => []),
        v.listSnapshots(c.value.id).catch(() => [])
      ]);
      J.value = S, await we(), q.value = [...P].sort((_, re) => (re.updatedAt || 0) - (_.updatedAt || 0)), N.value = O.filter((_) => _.projectId === c.value.id).sort((_, re) => (re.createdAt || 0) - (_.createdAt || 0)), h.value = k ? "已恢复上次设计" : "所有修改自动保存";
    } catch {
      Y("本机存储不可用，请及时导出配置"), h.value = "存储不可用";
    }
    B.value = !0, de();
  }
  async function we() {
    const k = ++fe, S = await v.resolveAssets(c.value.assets);
    if (ce || k !== fe) {
      bt(S);
      return;
    }
    const P = V.value;
    V.value = S, bt(P);
  }
  async function Ue() {
    if (B.value)
      try {
        const k = { ...je(), updatedAt: Date.now() };
        await v.saveProject(k), await v.setActiveProjectId?.(c.value.id), await n.onSave?.(k), h.value = "已保存到本机";
      } catch {
        h.value = "保存失败，请导出备份";
      }
  }
  Ie(
    c,
    () => {
      X.value++, !(!B.value || M.inTransaction()) && (n.onChange?.(je()), ie());
    },
    { deep: !0 }
  );
  function Be(k, S = !1) {
    if (k.locked) return;
    const P = k.group ? c.value.nodes.filter((O) => O.group === k.group && !O.locked).map((O) => O.id) : [k.id];
    if (S) {
      const O = P.every((_) => b.value.includes(_));
      b.value = O ? b.value.filter((_) => !P.includes(_)) : [.../* @__PURE__ */ new Set([...b.value, ...P])];
    } else b.value.includes(k.id) || (b.value = P);
  }
  function Fe(k, S) {
    const P = hn(
      k,
      {
        x: S?.x ?? Math.round((c.value.width - 400) / 2),
        y: S?.y ?? Math.round((c.value.height - 300) / 2)
      },
      i
    );
    return k === "header" && (P.x = 0, P.y = 0, P.w = c.value.width), c.value.nodes.push(P), b.value = [P.id], de(), Y("已添加" + P.name), P;
  }
  function Qe() {
    const k = b.value.filter(
      (S) => !c.value.nodes.find((P) => P.id === S)?.locked
    );
    c.value.nodes = c.value.nodes.filter((S) => !k.includes(S.id)), b.value = [], de();
  }
  function _e() {
    if (!ge.value.length) return;
    const k = /* @__PURE__ */ new Map(), S = ge.value.map((P) => {
      const O = JSON.parse(JSON.stringify(P));
      return O.id = wt(), O.x += 24, O.y += 24, O.name += " 副本", O.group && (k.has(O.group) || k.set(O.group, wt()), O.group = k.get(O.group)), O;
    });
    c.value.nodes.push(...S), b.value = S.map((P) => P.id), de();
  }
  function Je() {
    if (ge.value.length < 2) {
      Y("选择两个或更多组件后可组合");
      return;
    }
    const k = wt();
    ge.value.forEach((S) => S.group = k), de(), Y("已组合，双击组件可单独选择");
  }
  function et() {
    ge.value.forEach((k) => k.group = null), de();
  }
  function T(k) {
    const S = new Set(b.value), P = c.value.nodes;
    if (k === "front")
      c.value.nodes = [
        ...P.filter((O) => !S.has(O.id)),
        ...P.filter((O) => S.has(O.id))
      ];
    else if (k === "back")
      c.value.nodes = [
        ...P.filter((O) => S.has(O.id)),
        ...P.filter((O) => !S.has(O.id))
      ];
    else {
      const O = P.map((_, re) => S.has(_.id) ? re : -1).filter((_) => _ >= 0);
      k === "up" && O.reverse();
      for (const _ of O) {
        const re = k === "up" ? _ + 1 : _ - 1;
        re >= 0 && re < P.length && !S.has(P[re].id) && ([P[_], P[re]] = [P[re], P[_]]);
      }
    }
    de();
  }
  function e(k, S) {
    if (!k || !S || k === S) return;
    const P = [...c.value.nodes], O = P.findIndex((st) => st.id === k), _ = P.findIndex((st) => st.id === S);
    if (O < 0 || _ < 0) return;
    const [re] = P.splice(O, 1);
    P.splice(_, 0, re), c.value.nodes = P, de("调整图层顺序");
  }
  function l(k) {
    wo(
      ge.value.filter((S) => !S.locked),
      k,
      c.value
    ), de();
  }
  function R(k) {
    if (ge.value.length < 3) {
      Y("等间距排列需要选择至少三个组件");
      return;
    }
    bo(
      ge.value.filter((S) => !S.locked),
      k
    ), de();
  }
  async function F(k, S) {
    if (S !== X.value) throw Error("原稿已经更新，请基于最新画布重新生成");
    const P = Re(JSON.parse(JSON.stringify(k)), { registry: i }), O = await v.resolveAssets(P.assets);
    if (await Ue(), ce || S !== X.value)
      throw bt(O), Error("准备应用期间原稿已更新，请保留手动修改后重试");
    de(), fe++;
    const _ = V.value;
    return c.value = P, V.value = O, b.value = [], de(), bt(_), await Ue(), h.value === "保存失败，请导出备份" && Y("已应用，本机保存失败，请导出项目备份"), P;
  }
  async function L(k, { savePrevious: S = !0 } = {}) {
    S && await Ue(), c.value = Re(k, { registry: i }), b.value = [], M.reset(c.value, "切换项目"), U.value += 1, await we(), N.value = (await v.listSnapshots(c.value.id).catch(() => [])).filter((P) => P.projectId === c.value.id).sort((P, O) => (O.createdAt || 0) - (P.createdAt || 0)), S && await Ue(), q.value = (await v.listProjects().catch(() => [])).sort(
      (P, O) => (O.updatedAt || 0) - (P.updatedAt || 0)
    );
  }
  async function d(k) {
    await L(Zt(k)), Y("模板已创建，原项目已保存");
  }
  async function f(k) {
    const S = Re(JSON.parse(JSON.stringify(k)), { registry: i });
    S.id = wt(), S.name = ((S.name || "未命名大屏") + " 副本").slice(0, 80), S.updatedAt = Date.now(), await v.saveProject(S), await L(S), Y("已复制项目「" + S.name + "」");
  }
  async function K(k) {
    if (!k) return;
    await v.deleteProject(k);
    const S = await v.listSnapshots(k).catch(() => []);
    for (const O of S)
      O.projectId === k && await v.deleteSnapshot(O.id);
    const P = (await v.listProjects().catch(() => [])).filter((O) => O.id !== k).sort((O, _) => (_.updatedAt || 0) - (O.updatedAt || 0));
    if (c.value.id === k) {
      const O = Re(P.length ? P[0] : Zt("blank"), {
        registry: i
      });
      c.value = O, b.value = [], M.reset(c.value, "切换项目"), U.value += 1, await we(), N.value = (await v.listSnapshots(c.value.id).catch(() => [])).filter((_) => _.projectId === c.value.id).sort((_, re) => (re.createdAt || 0) - (_.createdAt || 0)), await Ue(), q.value = (await v.listProjects().catch(() => [])).sort(
        (_, re) => (re.updatedAt || 0) - (_.updatedAt || 0)
      );
    } else
      q.value = P;
    Y("已删除本地项目");
  }
  async function Q(k) {
    const S = typeof k == "string" ? k.trim().slice(0, 60) : "", P = {
      id: wt(),
      projectId: c.value.id,
      name: S || "设计快照 " + (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      createdAt: Date.now(),
      project: je()
    };
    return await v.saveSnapshot(P), N.value.unshift(P), Y("快照已保存到本机"), P;
  }
  async function pe(k, S) {
    const P = String(S || "").trim().slice(0, 60);
    if (!P) {
      Y("快照名称不能为空");
      return;
    }
    const O = N.value.find((re) => re.id === k);
    if (!O) return;
    const _ = { ...JSON.parse(JSON.stringify(_n(O))), name: P };
    await v.saveSnapshot(_), O.name = P, Y("快照已重命名");
  }
  async function te(k) {
    await v.deleteSnapshot(k), N.value = N.value.filter((S) => S.id !== k), Y("快照已删除");
  }
  async function ae(k) {
    if (k?.id) {
      if (!c.value.assets.some((S) => S.id === k.id)) {
        const { blob: S, ...P } = k;
        c.value.assets.push(P);
      }
      c.value.background.assetId = k.id, await we(), de("设置画布背景"), Y("已设为画布背景，支持撤销");
    }
  }
  function le() {
    !c.value.background.assetId && !c.value.background.image || (c.value.background.assetId = "", c.value.background.image = "", de("清除画布背景"), Y("已清除画布背景图"));
  }
  async function ke(k) {
    c.value = Re(k.project, { registry: i }), b.value = [], de(), await we(), Y("已恢复快照，可撤销");
  }
  async function he(k) {
    const S = [];
    for (const P of k) {
      const O = await v.uploadAsset(P);
      J.value.unshift(O), S.push(O);
      const { blob: _, ...re } = O;
      c.value.assets.push(re);
    }
    return await we(), de(), Y("素材已加入本机素材库"), S;
  }
  async function Ee(k) {
    if (!c.value.assets.some((S) => S.id === k.id)) {
      const { blob: S, ...P } = k;
      c.value.assets.push(P), await we();
    }
  }
  function it(k) {
    if (!c.value.assets.some((S) => S.id === k.id)) {
      const { blob: S, ...P } = k;
      c.value.assets.push(P), we();
    }
    if (k.type === "model") {
      const S = Fe("model");
      S.name = k.name, S.props.assetId = "", S.props.url = "", S.props.poi = [], S.props.camera = [14, 10, 16], S.props.target = [0, 2.5, 0], S.props.sceneObjects = [
        go("glb", {
          name: k.name,
          assetId: k.id,
          position: [0, 0, 0],
          fitSize: 8
        })
      ];
    } else {
      const S = Fe(
        k.type === "video" ? "video" : k.type === "svg" ? "svg" : "image"
      );
      S.props.assetId = k.id, S.name = k.name;
    }
    de();
  }
  async function Pe(k) {
    if (c.value.nodes.some(
      (S) => S.props.assetId === k.id || S.props.sceneObjects?.some((P) => P.assetId === k.id)
    ) || c.value.background.assetId === k.id) {
      Y("素材正在当前大屏中使用，请先解除引用");
      return;
    }
    await v.deleteAsset(k.id), J.value = J.value.filter((S) => S.id !== k.id), c.value.assets = c.value.assets.filter((S) => S.id !== k.id), await we(), de();
  }
  return Ln(() => {
    ce = !0, clearTimeout(me), clearTimeout(H), bt(V.value);
  }), Te(), {
    project: c,
    revision: X,
    commitAgentDraft: F,
    selectedIds: b,
    selected: ge,
    selection: Ze,
    selectionBounds: Ce,
    ready: B,
    playing: w,
    preview: y,
    assetUrls: V,
    libraryAssets: J,
    projects: q,
    snapshots: N,
    saveStatus: h,
    toast: j,
    notify: Y,
    record: de,
    beginTransaction: ot,
    commitTransaction: Ye,
    cancelTransaction: qe,
    inTransaction: G(() => (U.value, M.inTransaction())),
    undo: at,
    redo: be,
    canUndo: G(() => (U.value, M.canUndo())),
    canRedo: G(() => (U.value, M.canRedo())),
    historySize: G(() => (U.value, M.size())),
    historyBytes: G(() => (U.value, M.totalBytes())),
    historyLabel: G(() => (U.value, M.currentLabel())),
    select: Be,
    add: Fe,
    remove: Qe,
    duplicate: _e,
    group: Je,
    ungroup: et,
    reorder: T,
    moveLayer: e,
    align: l,
    distribute: R,
    applyTemplate: d,
    setProject: L,
    duplicateProject: f,
    deleteProject: K,
    snapshot: Q,
    renameSnapshot: pe,
    deleteSnapshot: te,
    setBackgroundAsset: ae,
    clearBackgroundImage: le,
    restoreSnapshot: ke,
    addAssets: he,
    includeAsset: Ee,
    useAsset: it,
    deleteAsset: Pe,
    save: Ue,
    raw: je
  };
}
async function Ua(n) {
  const D = new Uint8Array(await n.arrayBuffer()), v = new DataView(D.buffer), i = new TextDecoder(), c = /* @__PURE__ */ new Map();
  if (D.length > 160 * 1024 * 1024) throw Error("项目包最大 160 MB");
  let b = 0;
  for (; b + 30 <= D.length && v.getUint32(b, !0) === 67324752; ) {
    const w = v.getUint16(b + 8, !0), y = v.getUint32(b + 18, !0), V = v.getUint16(b + 26, !0), J = v.getUint16(b + 28, !0), q = i.decode(D.slice(b + 30, b + 30 + V)), N = b + 30 + V + J;
    if (w !== 0) throw Error("请使用 Astra Studio 导出的原始项目包");
    if (y > 50 * 1024 * 1024 || N + y > D.length || c.size > 501)
      throw Error("项目包数据不完整或过大");
    c.set(q, D.slice(N, N + y)), b = N + y;
  }
  if (!c.has("screen.astra.json")) throw Error("项目包内缺少 screen.astra.json");
  const B = Re(JSON.parse(i.decode(c.get("screen.astra.json"))));
  for (const w of B.assets) {
    const y = [...c.entries()].find(([V]) => V.startsWith("assets/" + w.id + "-"));
    if (y) {
      let V = new Blob([y[1]], { type: w.mime });
      w.type === "svg" && (V = new Blob([ko(await V.text())], { type: "image/svg+xml" })), await $l("assets", { ...w, cloud: !1, url: "", blob: V }), w.cloud = !1, w.url = "";
    }
  }
  return B;
}
const La = `<script setup>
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
`, za = `export const WIDTH = 1600;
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
`, Ia = `import { pathData, mirrored } from './geometry.js';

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
`, Ea = `// One catalogue drives the picker, renderer, config validation and exports.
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
function jl(n, D = null) {
  const v = JSON.stringify(n, null, 2).replaceAll("<", "\\u003c"), i = `<script>
${D ? `import headerBackground from './${D}';
` : ""}const defaultConfig = ${v};
${D ? `defaultConfig.background.url = headerBackground;
` : ""}<\/script>
`, c = (B) => B.replace(/^export\s+/gm, ""), b = c(
    Ia.replace(
      /^import\s*\{[^}]*\}\s*from\s*['"]\.\/geometry\.js['"];?/m,
      () => c(za)
    )
  );
  return i + La.replace(
    /^import\s*\{\s*sitePath\s*\}\s*from\s*['"]\.\.\/paths\.js['"];?/m,
    "const sitePath = (value) => value;"
  ).replace(
    /^import\s*\{\s*trimLinePaths\s*\}\s*from\s*['"]\.\/pathTrimming(?:\.js)?['"];?/m,
    () => b
  ).replace(
    /^import\s*\{[^}]*\}\s*from\s*['"]\.\/lineEffects(?:\.js)?['"];?/m,
    () => c(Ea)
  ).replace(
    /config\s*:\s*\{\s*type\s*:\s*Object\s*,\s*required\s*:\s*true\s*,?\s*\}/,
    "config: { type: Object, default: () => defaultConfig }"
  );
}
function jn(n, D) {
  const v = URL.createObjectURL(n), i = document.createElement("a");
  i.href = v, i.download = D, i.click(), setTimeout(() => URL.revokeObjectURL(v), 3e4);
}
const hl = new TextEncoder();
function Pa(n) {
  let D = 4294967295;
  for (const v of n) {
    D ^= v;
    for (let i = 0; i < 8; i++) D = D >>> 1 ^ (D & 1 ? 3988292384 : 0);
  }
  return (D ^ 4294967295) >>> 0;
}
function Ul(n) {
  const D = [], v = [];
  let i = 0, c = 0;
  for (const w of n) {
    const y = hl.encode(w.name), V = typeof w.content == "string" ? hl.encode(w.content) : w.content, J = Pa(V), q = new Uint8Array(30 + y.length), N = new DataView(q.buffer);
    N.setUint32(0, 67324752, !0), N.setUint16(4, 20, !0), N.setUint16(6, 2048, !0), N.setUint32(14, J, !0), N.setUint32(18, V.length, !0), N.setUint32(22, V.length, !0), N.setUint16(26, y.length, !0), q.set(y, 30), D.push(q, V);
    const h = new Uint8Array(46 + y.length), j = new DataView(h.buffer);
    j.setUint32(0, 33639248, !0), j.setUint16(4, 20, !0), j.setUint16(6, 20, !0), j.setUint16(8, 2048, !0), j.setUint32(16, J, !0), j.setUint32(20, V.length, !0), j.setUint32(24, V.length, !0), j.setUint16(28, y.length, !0), j.setUint32(42, i, !0), h.set(y, 46), v.push(h), c += h.length, i += q.length + V.length;
  }
  const b = new Uint8Array(22), B = new DataView(b.buffer);
  return B.setUint32(0, 101010256, !0), B.setUint16(8, n.length, !0), B.setUint16(10, n.length, !0), B.setUint32(12, c, !0), B.setUint32(16, i, !0), new Blob([...D, ...v, b], { type: "application/zip" });
}
async function Ll(n) {
  const D = await fetch(Ne(n.background.url));
  if (!D.ok) throw Error("背景素材未能加载，请检查网络后重试");
  const v = await D.blob(), i = new Uint8Array(await v.arrayBuffer()), c = v.type === "image/jpeg" ? "jpg" : v.type === "image/webp" ? "webp" : "png";
  return { bytes: i, ext: c, blob: v };
}
async function X1(n) {
  const D = await Ll(n), v = "header-background." + D.ext;
  return Ul([
    {
      name: "DashboardHeader.vue",
      content: jl(
        { ...n, background: { ...n.background, url: v } },
        v
      )
    },
    { name: v, content: D.bytes },
    { name: "header.config.json", content: JSON.stringify(n, null, 2) },
    {
      name: "README.md",
      content: `# Dashboard Header

Vue 3.5+。将 DashboardHeader.vue 和 header-background.` + D.ext + ` 放到同一目录。

\`\`\`vue
<script setup>
import DashboardHeader from "./DashboardHeader.vue";
<\/script>
<template><div style="width:100%;height:` + n.height + `px"><DashboardHeader /></div></template>
\`\`\`

组件只依赖 Vue，自带 SVG 动画、交点自动裁剪和响应式 viewBox。裁剪不改变原始节点，更新 config 后自动重算。通过 :playing="false" 暂停；可通过 config prop 覆盖完整配置。
header.config.json 可重新导入 Header Studio 继续编辑。
`
    }
  ]);
}
async function Z1(n) {
  const { blob: D } = await Ll(n), v = await new Promise((i, c) => {
    const b = new FileReader();
    b.onload = () => i(b.result), b.onerror = c, b.readAsDataURL(D);
  });
  return jl({ ...n, background: { ...n.background, url: v } });
}
const Ta = { class: "aw-editor-region" }, Aa = { class: "aw-ruler-h" }, Na = { class: "aw-ruler-v" }, Da = { class: "aw-selection-label" }, Oa = ["aria-label", "onPointerdown"], Ha = { class: "aw-canvas-floating" }, Ra = {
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
  setup(n, { expose: D, emit: v }) {
    const i = n, c = v, b = z(), B = z(), w = z({ width: 0, height: 0 }), y = z(0.4), V = z(1), J = z([]), q = z([]), N = z(null), h = z(!1), j = z(!1), X = z(!1);
    let U, M = null, me, H, ce = null, fe = !1;
    function ne() {
      try {
        window.getSelection?.()?.removeAllRanges?.();
      } catch {
      }
    }
    function ie(L) {
      typeof document < "u" && document.body?.classList?.toggle("aw-canvas-dragging", !!L);
    }
    function je(L) {
      fe || (fe = !0, c("transaction-start", L));
    }
    function ge() {
      return fe ? (fe = !1, c("transaction-end"), !0) : !1;
    }
    function Ze() {
      fe && (fe = !1, c("transaction-cancel"));
    }
    const Ce = G(
      () => i.project.nodes.filter((L) => i.selectedIds.includes(L.id) && L.visible)
    ), Y = G(() => kn(Ce.value)), de = G(
      () => Array.from({ length: Math.ceil(i.project.width / 100) + 1 }, (L, d) => d * 100)
    ), ot = G(
      () => Array.from({ length: Math.ceil(i.project.height / 100) + 1 }, (L, d) => d * 100)
    ), Ye = G(
      () => Math.max(44, (w.value.width - i.project.width * y.value) / 2)
    ), qe = G(
      () => Math.max(48, (w.value.height - i.project.height * y.value) / 2)
    ), at = G(() => ho(y.value));
    function be() {
      if (!b.value) return;
      const L = b.value.getBoundingClientRect();
      w.value = { width: b.value.clientWidth, height: b.value.clientHeight }, y.value = Math.max(
        0.06,
        Math.min((L.width - 88) / i.project.width, (L.height - 100) / i.project.height)
      ) * V.value;
    }
    function Te(L) {
      const d = B.value.getBoundingClientRect();
      return { x: (L.clientX - d.left) / y.value, y: (L.clientY - d.top) / y.value };
    }
    function we(L) {
      return L.button === 1 || h.value || j.value ? (L.preventDefault(), ne(), ie(!0), M = {
        kind: "pan",
        x: L.clientX,
        y: L.clientY,
        left: b.value.scrollLeft,
        top: b.value.scrollTop
      }, X.value = !0, b.value.setPointerCapture(L.pointerId), !0) : !1;
    }
    function Ue(L, d) {
      we(d) || d.button !== 0 || i.readonly || (d.stopPropagation(), !L.locked && (ne(), ce = d.pointerId, c("select", L, d.shiftKey || d.metaKey || d.ctrlKey), Lt(() => {
        if (ce !== d.pointerId) return;
        ce = null;
        const f = i.project.nodes.filter((Q) => i.selectedIds.includes(Q.id) && !Q.locked), K = kn(f);
        if (K) {
          M = {
            kind: "move",
            point: Te(d),
            box: { ...K },
            original: f.map((Q) => ({ id: Q.id, x: Q.x, y: Q.y, w: Q.w, h: Q.h }))
          }, je("移动组件"), ie(!0);
          try {
            b.value?.setPointerCapture(d.pointerId);
          } catch {
          }
        }
      })));
    }
    function Be(L) {
      if (we(L) || L.button !== 0 || i.readonly || L.target.closest(".aw-screen-widget,.aw-selection")) return;
      ne(), ie(!0);
      const d = Te(L);
      M = { kind: "marquee", point: d, extend: L.shiftKey, previous: [...i.selectedIds] }, L.shiftKey || c("selection", []), N.value = { x: d.x, y: d.y, w: 0, h: 0 }, b.value.setPointerCapture(L.pointerId);
    }
    function Fe(L, d) {
      i.readonly || (L.preventDefault(), L.stopPropagation(), Y.value && (ne(), ie(!0), M = {
        kind: "resize",
        handle: d,
        point: Te(L),
        box: { ...Y.value },
        original: Ce.value.filter((f) => !f.locked).map((f) => ({ id: f.id, x: f.x, y: f.y, w: f.w, h: f.h }))
      }, je("缩放组件"), b.value.setPointerCapture(L.pointerId)));
    }
    function Qe(L) {
      if (i.readonly || Ce.value.length !== 1) return;
      const d = Ce.value[0];
      if (d.locked) return;
      L.preventDefault(), L.stopPropagation(), ne(), ie(!0);
      const f = d.x + d.w / 2, K = d.y + d.h / 2, Q = Te(L);
      M = {
        kind: "rotate",
        nodeId: d.id,
        cx: f,
        cy: K,
        startAngle: Math.atan2(Q.y - K, Q.x - f),
        initialRotation: Number(d.rotation || 0)
      }, je("旋转组件"), b.value.setPointerCapture(L.pointerId);
    }
    function _e(L) {
      if (i.readonly) return;
      const d = L.target.closest?.("[data-node-id]");
      if (d) {
        const f = d.getAttribute("data-node-id"), K = i.project.nodes.find((Q) => Q.id === f);
        K && !i.selectedIds.includes(f) && !K.locked && c("selection", [f]);
      }
      c("context-menu", { x: L.clientX, y: L.clientY, hasTarget: !!d });
    }
    function Je(L) {
      if (!M) return;
      if (M.kind === "pan") {
        b.value.scrollLeft = M.left - (L.clientX - M.x), b.value.scrollTop = M.top - (L.clientY - M.y);
        return;
      }
      const d = Te(L), f = d.x - (M.point?.x ?? 0), K = d.y - (M.point?.y ?? 0);
      if (M.kind === "rotate") {
        const te = i.project.nodes.find((ke) => ke.id === M.nodeId);
        if (!te) return;
        const ae = (Math.atan2(d.y - M.cy, d.x - M.cx) - M.startAngle) * 180 / Math.PI;
        let le = M.initialRotation + ae;
        for (le = L.shiftKey ? Math.round(le / 15) * 15 : Math.round(le); le > 180; ) le -= 360;
        for (; le < -180; ) le += 360;
        te.rotation = le;
        return;
      }
      if (M.kind === "marquee") {
        N.value = {
          x: Math.min(d.x, M.point.x),
          y: Math.min(d.y, M.point.y),
          w: Math.abs(f),
          h: Math.abs(K)
        };
        return;
      }
      const Q = M.original, pe = i.project.nodes.filter((te) => Q.some((ae) => ae.id === te.id));
      if (M.kind === "move") {
        q.value = [];
        let te = M.box.x + f, ae = M.box.y + K;
        if (i.project.snap && !L.altKey) {
          const le = xo(
            { ...M.box, x: te, y: ae },
            i.project.nodes.filter((ke) => !Q.some((he) => he.id === ke.id)),
            i.project.width,
            i.project.height,
            i.project.grid,
            8 / y.value
          );
          te = le.x, ae = le.y, J.value = le.guides;
        } else J.value = [];
        for (const le of pe) {
          const ke = Q.find((he) => he.id === le.id);
          le.x = Math.round(ke.x + te - M.box.x), le.y = Math.round(ke.y + ae - M.box.y);
        }
      }
      if (M.kind === "resize") {
        const te = M.box, ae = M.handle;
        let le = te.x, ke = te.y, he = te.w, Ee = te.h;
        if (ae.includes("e") && (he = Math.max(24, te.w + f)), ae.includes("s") && (Ee = Math.max(24, te.h + K)), ae.includes("w") && (he = Math.max(24, te.w - f), le = te.x + te.w - he), ae.includes("n") && (Ee = Math.max(24, te.h - K), ke = te.y + te.h - Ee), L.shiftKey) {
          const Pe = te.w / te.h;
          Math.abs(f) > Math.abs(K) ? Ee = he / Pe : he = Ee * Pe, ae.includes("w") && (le = te.x + te.w - he), ae.includes("n") && (ke = te.y + te.h - Ee);
        }
        if (i.project.snap && !L.altKey) {
          const Pe = i.project.nodes.filter((S) => !Q.some((P) => P.id === S.id)), k = Co(
            { x: le, y: ke, w: he, h: Ee },
            ae,
            Pe,
            i.project.width,
            i.project.height,
            {
              threshold: 8 / y.value,
              minSize: 24,
              keepAspect: !!L.shiftKey,
              aspectRatio: te.w / Math.max(1, te.h)
            }
          );
          le = k.x, ke = k.y, he = k.w, Ee = k.h, J.value = k.guides, q.value = k.sizeGuides;
        } else
          J.value = [], q.value = [];
        const it = Q.map((Pe) => ({ ...Pe }));
        Vo(it, te, { x: le, y: ke, w: he, h: Ee });
        for (const Pe of pe) {
          const k = it.find((S) => S.id === Pe.id);
          Object.assign(Pe, {
            x: Math.round(k.x),
            y: Math.round(k.y),
            w: Math.round(k.w),
            h: Math.round(k.h)
          });
        }
      }
    }
    function et(L) {
      M && (H = { clientX: L.clientX, clientY: L.clientY, altKey: L.altKey, shiftKey: L.shiftKey }, me || (me = requestAnimationFrame(() => {
        me = null, Je(H);
      })));
    }
    function T(L) {
      if (ce = null, ie(!1), !!M) {
        if (me && (cancelAnimationFrame(me), me = null, Je(H)), M.kind === "marquee") {
          const d = N.value, f = i.project.nodes.filter(
            (K) => K.visible && !K.locked && K.x < d.x + d.w && K.x + K.w > d.x && K.y < d.y + d.h && K.y + K.h > d.y
          ).map((K) => K.id);
          c("selection", M.extend ? [.../* @__PURE__ */ new Set([...M.previous, ...f])] : f);
        } else M.kind !== "pan" && (ge() || c("record"));
        M = null, J.value = [], q.value = [], N.value = null, X.value = !1, b.value?.hasPointerCapture(L.pointerId) && b.value.releasePointerCapture(L.pointerId);
      }
    }
    function e(L) {
      (L.ctrlKey || L.metaKey) && (L.preventDefault(), V.value = Math.min(4, Math.max(0.25, V.value * (L.deltaY > 0 ? 0.93 : 1.07))), be());
    }
    function l(L) {
      /INPUT|TEXTAREA|SELECT/.test(L.target.tagName) || L.target.isContentEditable || L.code === "Space" && (L.preventDefault(), h.value = L.type === "keydown");
    }
    function R(L) {
      if (L.preventDefault(), i.readonly) return;
      const d = L.dataTransfer.getData("astra/component");
      if (d) {
        const f = Te(L);
        c("add", d, f);
      }
    }
    xl(() => {
      U = new ResizeObserver(be), U.observe(b.value), b.value.addEventListener("wheel", e, { passive: !1 }), window.addEventListener("keydown", l), window.addEventListener("keyup", l), be();
    }), Ie(
      () => [i.project.width, i.project.height],
      () => {
        V.value = 1, be();
      }
    ), Ln(() => {
      ce = null, ie(!1), Ze(), cancelAnimationFrame(me), U?.disconnect(), b.value?.removeEventListener("wheel", e), window.removeEventListener("keydown", l), window.removeEventListener("keyup", l);
    });
    function F(L) {
      V.value = Math.max(0.25, Math.min(4, V.value + L)), be();
    }
    return D({
      fit() {
        V.value = 1, be();
      },
      changeZoom: F,
      hand: j
    }), (L, d) => (r(), m("div", Ta, [
      d[9] || (d[9] = t("div", {
        class: "aw-ruler-corner",
        "aria-hidden": "true"
      }, "px", -1)),
      t("div", Aa, [
        (r(!0), m(E, null, W(de.value, (f) => (r(), m("span", {
          key: f,
          style: Se({ left: Ye.value + f * y.value + "px" })
        }, C(f), 5))), 128))
      ]),
      t("div", Na, [
        (r(!0), m(E, null, W(ot.value, (f) => (r(), m("span", {
          key: f,
          style: Se({ top: qe.value + f * y.value + "px" })
        }, C(f), 5))), 128))
      ]),
      t("div", {
        ref_key: "viewport",
        ref: b,
        class: ye(["aw-canvas-viewport", { panning: h.value || j.value || X.value }]),
        onPointerdown: Be,
        onPointermove: et,
        onPointerup: T,
        onPointercancel: T,
        onSelectstart: d[2] || (d[2] = Me(() => {
        }, ["prevent"])),
        onDragover: d[3] || (d[3] = Me(() => {
        }, ["prevent"])),
        onDrop: R
      }, [
        t("div", {
          class: "aw-canvas-space",
          style: Se({
            width: Math.max(n.project.width * y.value + 88, 100) + "px",
            height: Math.max(n.project.height * y.value + 100, 100) + "px"
          })
        }, [
          t("div", {
            ref_key: "stage",
            ref: B,
            class: "aw-stage",
            style: Se({
              width: n.project.width + "px",
              height: n.project.height + "px",
              left: Ye.value + "px",
              top: qe.value + "px",
              transform: `scale(${y.value})`
            }),
            onContextmenu: Me(_e, ["prevent"])
          }, [
            u(mo, {
              project: n.project,
              playing: n.playing,
              assets: n.assets,
              "selected-ids": n.selectedIds,
              interactive: !1,
              onNodeDown: Ue,
              onNodeDoubleClick: d[1] || (d[1] = (f, K) => {
                K.stopPropagation(), n.readonly || c("selection", [f.id]);
              })
            }, {
              default: Gt(() => [
                n.project.grid ? (r(), m("div", {
                  key: 0,
                  class: "aw-editor-grid",
                  style: Se(at.value)
                }, null, 4)) : x("", !0),
                (r(!0), m(E, null, W(J.value, (f, K) => (r(), m("div", {
                  key: K,
                  class: ye(["aw-alignment-guide", f.axis]),
                  style: Se(f.axis === "x" ? { left: f.position + "px" } : { top: f.position + "px" })
                }, null, 6))), 128)),
                (r(!0), m(E, null, W(q.value, (f, K) => (r(), m("div", {
                  key: "sg-" + K,
                  class: ye(["aw-size-guide", [f.axis, f.source]]),
                  style: Se({
                    left: f.x + "px",
                    top: f.y + "px",
                    width: f.axis === "w" ? f.length + "px" : void 0,
                    height: f.axis === "h" ? f.length + "px" : void 0,
                    "--handle-scale": 1 / y.value
                  })
                }, [
                  t("span", null, C(f.axis === "w" ? "等宽 " : "等高 ") + C(f.value), 1)
                ], 6))), 128)),
                Y.value ? (r(), m("div", {
                  key: 1,
                  class: "aw-selection",
                  style: Se({
                    left: Y.value.x + "px",
                    top: Y.value.y + "px",
                    width: Y.value.w + "px",
                    height: Y.value.h + "px",
                    "--handle-scale": 1 / y.value
                  })
                }, [
                  t("span", Da, [
                    $(C(Ce.value.length > 1 ? Ce.value.length + " 个组件" : Ce.value[0]?.name) + " ", 1),
                    t("i", null, C(Math.round(Y.value.w)) + " × " + C(Math.round(Y.value.h)), 1)
                  ]),
                  Ce.value.length === 1 && !Ce.value[0]?.locked ? (r(), m("button", {
                    key: 0,
                    class: "aw-rotate-handle",
                    "aria-label": "旋转组件",
                    title: "拖动旋转（按住 Shift 按 15° 步进）",
                    onPointerdown: d[0] || (d[0] = (f) => Qe(f))
                  }, null, 32)) : x("", !0),
                  (r(), m(E, null, W(["nw", "n", "ne", "e", "se", "s", "sw", "w"], (f) => t("button", {
                    key: f,
                    class: ye(["aw-resize-handle", f]),
                    "aria-label": "从" + f + "方向缩放",
                    onPointerdown: (K) => Fe(K, f)
                  }, null, 42, Oa)), 64))
                ], 4)) : x("", !0),
                N.value ? (r(), m("div", {
                  key: 2,
                  class: "aw-marquee",
                  style: Se({
                    left: N.value.x + "px",
                    top: N.value.y + "px",
                    width: N.value.w + "px",
                    height: N.value.h + "px"
                  })
                }, null, 4)) : x("", !0)
              ]),
              _: 1
            }, 8, ["project", "playing", "assets", "selected-ids"])
          ], 36)
        ], 4)
      ], 34),
      t("div", Ha, [
        t("span", null, [
          d[8] || (d[8] = t("i", null, null, -1)),
          $(C(n.project.width) + " × " + C(n.project.height), 1)
        ]),
        t("div", null, [
          t("button", {
            "aria-label": "缩小画布",
            onClick: d[4] || (d[4] = (f) => F(-0.25))
          }, "−"),
          t("button", {
            class: "zoom-value",
            onClick: d[5] || (d[5] = (f) => {
              V.value = 1, be();
            })
          }, C(Math.round(y.value * 100)) + "%", 1),
          t("button", {
            "aria-label": "放大画布",
            onClick: d[6] || (d[6] = (f) => F(0.25))
          }, "+")
        ]),
        t("button", {
          "aria-label": "适应画布",
          onClick: d[7] || (d[7] = (f) => {
            V.value = 1, be();
          })
        }, " ⌖ ")
      ]),
      d[10] || (d[10] = t("div", { class: "aw-canvas-hint" }, [
        $(" 拖拽组件开始设计 "),
        t("span", null, "·"),
        $(" Shift 多选 "),
        t("span", null, "·"),
        $(" Space 拖动画布 ")
      ], -1))
    ]));
  }
};
function Pt(n) {
  const D = String(n ?? "").trim();
  if (!D || !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(D)) return null;
  const v = Number(D);
  return Number.isFinite(v) ? v : null;
}
function Un(n) {
  return n == null ? "" : String(n);
}
function Ba(n, { min: D, max: v } = {}) {
  const i = Pt(n);
  return i === null || Number.isFinite(D) && i < D || Number.isFinite(v) && i > v ? null : i;
}
function Ja(n, D, { min: v, max: i } = {}) {
  let c = Pt(n) ?? Pt(D) ?? (Number.isFinite(v) ? v : 0);
  return Number.isFinite(v) && (c = Math.max(v, c)), Number.isFinite(i) && (c = Math.min(i, c)), c;
}
function qa(n, D, v) {
  return v && Pt(n) === Pt(D) ? n : Un(D);
}
const Fa = ["checked", "aria-label"], Ga = ["value", "aria-label"], Ka = ["value"], Wa = {
  key: 2,
  class: "aw-range-control"
}, Xa = ["value", "min", "max", "step", "aria-label"], Za = {
  key: 3,
  class: "aw-color-control"
}, Ya = ["value", "aria-label"], Qa = ["value", "aria-label"], _a = {
  key: 4,
  class: "aw-input-unit"
}, ei = ["type", "value", "min", "max", "step", "aria-label"], ti = { key: 0 }, g = {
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
  setup(n, { emit: D }) {
    const v = n, i = D;
    function c(N) {
      let h = v.type === "toggle" ? N.target.checked : v.type === "number" || v.type === "range" ? Number(N.target.value) : N.target.value;
      if (typeof h == "number") {
        if (!Number.isFinite(h)) return;
        v.min !== void 0 && (h = Math.max(v.min, h)), v.max !== void 0 && (h = Math.min(v.max, h));
      }
      i("update:modelValue", h);
    }
    const b = z(Un(v.modelValue));
    let B = !1, w = !1;
    Ie(
      () => v.modelValue,
      (N) => {
        b.value = qa(b.value, N, B);
      }
    );
    function y(N) {
      v.type === "number" && (B = !0, w = !1, b.value = N.target.value);
    }
    function V(N) {
      b.value = N.target.value, w = !0;
      const h = Ba(b.value, v);
      h !== null && i("update:modelValue", h);
    }
    function J() {
      const N = Ja(b.value, v.modelValue, v);
      b.value = Un(N), w = !1, N !== v.modelValue && i("update:modelValue", N), i("commit");
    }
    function q() {
      v.type === "number" && (w && J(), B = !1);
    }
    return (N, h) => (r(), m("label", {
      class: ye(["aw-control", ["control-" + n.type]])
    }, [
      t("span", null, C(n.label), 1),
      n.type === "toggle" ? (r(), m(E, { key: 0 }, [
        t("input", {
          type: "checkbox",
          checked: n.modelValue,
          "aria-label": n.label,
          onChange: h[0] || (h[0] = (j) => {
            c(j), i("commit");
          })
        }, null, 40, Fa),
        h[7] || (h[7] = t("i", null, null, -1))
      ], 64)) : n.type === "select" ? (r(), m("select", {
        key: 1,
        value: n.modelValue,
        "aria-label": n.label,
        onChange: h[1] || (h[1] = (j) => {
          c(j), i("commit");
        })
      }, [
        (r(!0), m(E, null, W(n.options, (j) => (r(), m("option", {
          key: j.id ?? j,
          value: j.id ?? j
        }, C(j.name ?? j), 9, Ka))), 128))
      ], 40, Ga)) : n.type === "range" ? (r(), m("div", Wa, [
        t("input", {
          type: "range",
          value: n.modelValue,
          min: n.min,
          max: n.max,
          step: n.step,
          "aria-label": n.label,
          onInput: c,
          onChange: h[2] || (h[2] = (j) => i("commit"))
        }, null, 40, Xa),
        t("span", null, C(Number(n.modelValue).toFixed(n.step < 1 ? n.step < 0.1 ? 2 : 1 : 0)) + C(n.unit), 1)
      ])) : n.type === "color" ? (r(), m("div", Za, [
        t("input", {
          type: "color",
          value: n.modelValue,
          "aria-label": n.label,
          onInput: c,
          onChange: h[3] || (h[3] = (j) => i("commit"))
        }, null, 40, Ya),
        t("input", {
          value: n.modelValue,
          "aria-label": n.label + " HEX",
          maxlength: "7",
          onChange: h[4] || (h[4] = (j) => /^#[0-9a-f]{6}$/i.test(j.target.value) ? (i("update:modelValue", j.target.value), i("commit")) : j.target.value = n.modelValue)
        }, null, 40, Qa)
      ])) : (r(), m("div", _a, [
        t("input", {
          type: n.type,
          value: n.type === "number" ? b.value : n.modelValue,
          min: n.min,
          max: n.max,
          step: n.step,
          "aria-label": n.label,
          onFocus: y,
          onInput: h[5] || (h[5] = (j) => n.type === "number" ? V(j) : c(j)),
          onChange: h[6] || (h[6] = (j) => n.type === "number" ? J() : i("commit")),
          onBlur: q
        }, null, 40, ei),
        n.unit ? (r(), m("small", ti, C(n.unit), 1)) : x("", !0)
      ]))
    ], 2));
  }
}, ni = { class: "ha-text" }, li = ["value"], oi = { class: "ha-text" }, ai = ["value"], ii = { class: "ha-colors" }, si = ["value", "aria-label", "onInput"], ri = ["value", "aria-label", "onChange"], di = ["open"], ui = { class: "ha-row" }, mi = ["value"], pi = ["value"], vi = { class: "ha-row" }, yi = ["value"], ci = ["value"], fi = { class: "ha-number" }, gi = ["value", "aria-label", "min", "max", "step", "onInput"], bi = { class: "ha-row ha-toggle" }, wi = ["checked"], ki = {
  key: 0,
  class: "ha-row"
}, hi = ["value"], xi = { class: "ha-row" }, Ci = { class: "ha-range" }, Vi = ["value"], $i = { class: "ha-row" }, Mi = ["value"], Si = { class: "ha-row" }, ji = { class: "ha-number" }, Ui = ["value"], Li = { class: "ha-row" }, zi = ["value"], Ii = {
  __name: "HeaderAppearance",
  props: { config: Object, compact: Boolean },
  emits: ["patch", "commit"],
  setup(n, { emit: D }) {
    const v = D;
    function i(w, y) {
      v("patch", { [w]: y });
    }
    const c = [
      ["sans-serif", "系统无衬线"],
      ["PingFang SC", "苹方"],
      ["Microsoft YaHei", "微软雅黑"],
      ["monospace", "等宽字体"],
      ["serif", "衬线字体"]
    ], b = [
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
    function B(w, y, V, J) {
      const q = Number(w.target.value);
      Number.isFinite(q) && i(y, Math.max(V, Math.min(J, q)));
    }
    return (w, y) => (r(), m("div", {
      class: ye(["header-appearance", { "ha-compact": n.compact }])
    }, [
      t("label", ni, [
        y[18] || (y[18] = $("主标题", -1)),
        t("input", {
          value: n.config.title,
          "aria-label": "主标题",
          maxlength: "160",
          onInput: y[0] || (y[0] = (V) => i("title", V.target.value)),
          onChange: y[1] || (y[1] = (V) => v("commit"))
        }, null, 40, li)
      ]),
      t("label", oi, [
        y[19] || (y[19] = $("副标题", -1)),
        t("input", {
          value: n.config.subtitle,
          "aria-label": "副标题",
          maxlength: "160",
          onInput: y[2] || (y[2] = (V) => i("subtitle", V.target.value)),
          onChange: y[3] || (y[3] = (V) => v("commit"))
        }, null, 40, ai)
      ]),
      t("div", ii, [
        (r(), m(E, null, W([
          ["titleColor", "标题颜色"],
          ["accent", "副标题颜色"]
        ], ([V, J]) => t("label", { key: V }, [
          $(C(J), 1),
          t("span", null, [
            t("input", {
              type: "color",
              value: n.config[V],
              "aria-label": J,
              onInput: (q) => i(V, q.target.value),
              onChange: y[4] || (y[4] = (q) => v("commit"))
            }, null, 40, si),
            t("input", {
              value: n.config[V],
              "aria-label": J + " HEX",
              maxlength: "7",
              onChange: (q) => /^#[0-9a-f]{6}$/i.test(q.target.value) && (i(V, q.target.value), v("commit"))
            }, null, 40, ri)
          ])
        ])), 64))
      ]),
      t("details", {
        open: !n.compact
      }, [
        y[24] || (y[24] = t("summary", null, [
          $("文字排版与光效 "),
          t("span", null, "TYPOGRAPHY")
        ], -1)),
        t("label", ui, [
          y[20] || (y[20] = $("字体", -1)),
          t("select", {
            value: n.config.fontFamily,
            "aria-label": "Header 字体",
            onChange: y[5] || (y[5] = (V) => {
              i("fontFamily", V.target.value), v("commit");
            })
          }, [
            (r(), m(E, null, W(c, ([V, J]) => t("option", {
              key: V,
              value: V
            }, C(J), 9, pi)), 64))
          ], 40, mi)
        ]),
        t("label", vi, [
          y[21] || (y[21] = $("字重", -1)),
          t("select", {
            value: n.config.fontWeight,
            "aria-label": "Header 字重",
            onChange: y[6] || (y[6] = (V) => {
              i("fontWeight", Number(V.target.value)), v("commit");
            })
          }, [
            (r(), m(E, null, W([300, 400, 500, 600, 700], (V) => t("option", {
              key: V,
              value: V
            }, C(V), 9, ci)), 64))
          ], 40, yi)
        ]),
        (r(), m(E, null, W(b, ([V, J, q, N, h, j]) => t("label", {
          key: V,
          class: "ha-row"
        }, [
          $(C(J), 1),
          t("span", fi, [
            t("input", {
              type: "number",
              value: n.config[V],
              "aria-label": J,
              min: q,
              max: N,
              step: h,
              onInput: (X) => B(X, V, q, N),
              onChange: y[7] || (y[7] = (X) => v("commit"))
            }, null, 40, gi),
            t("small", null, C(j), 1)
          ])
        ])), 64)),
        t("label", bi, [
          y[22] || (y[22] = $("渐变标题", -1)),
          t("input", {
            type: "checkbox",
            checked: n.config.titleGradient,
            "aria-label": "渐变标题",
            onChange: y[8] || (y[8] = (V) => {
              i("titleGradient", V.target.checked), v("commit");
            })
          }, null, 40, wi)
        ]),
        n.config.titleGradient ? (r(), m("label", ki, [
          y[23] || (y[23] = $("渐变终点", -1)),
          t("input", {
            type: "color",
            value: n.config.titleGradientTo,
            "aria-label": "标题渐变终点",
            onInput: y[9] || (y[9] = (V) => i("titleGradientTo", V.target.value)),
            onChange: y[10] || (y[10] = (V) => v("commit"))
          }, null, 40, hi)
        ])) : x("", !0)
      ], 8, di),
      t("details", null, [
        y[30] || (y[30] = t("summary", null, [
          $("背景与适配 "),
          t("span", null, "COMPOSITION")
        ], -1)),
        t("label", xi, [
          y[25] || (y[25] = $("背景可见度", -1)),
          t("span", Ci, [
            t("input", {
              type: "range",
              value: n.config.background.opacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "背景可见度",
              onInput: y[11] || (y[11] = (V) => v("patch", {
                background: { ...n.config.background, opacity: Number(V.target.value) }
              })),
              onChange: y[12] || (y[12] = (V) => v("commit"))
            }, null, 40, Vi),
            t("small", null, C(Math.round(n.config.background.opacity * 100)) + "%", 1)
          ])
        ]),
        t("label", $i, [
          y[26] || (y[26] = $("画布底色", -1)),
          t("input", {
            type: "color",
            value: n.config.bgColor,
            "aria-label": "画布底色",
            onInput: y[13] || (y[13] = (V) => i("bgColor", V.target.value)),
            onChange: y[14] || (y[14] = (V) => v("commit"))
          }, null, 40, Mi)
        ]),
        t("label", Si, [
          y[27] || (y[27] = $("底色透明度", -1)),
          t("span", ji, [
            t("input", {
              type: "number",
              value: n.config.bgOpacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "底色透明度",
              onInput: y[15] || (y[15] = (V) => B(V, "bgOpacity", 0, 1)),
              onChange: y[16] || (y[16] = (V) => v("commit"))
            }, null, 40, Ui)
          ])
        ]),
        t("label", Li, [
          y[29] || (y[29] = $("组件适配", -1)),
          t("select", {
            value: n.config.fit,
            "aria-label": "Header 适配方式",
            onChange: y[17] || (y[17] = (V) => {
              i("fit", V.target.value), v("commit");
            })
          }, [...y[28] || (y[28] = [
            t("option", { value: "stretch" }, "填满组件", -1),
            t("option", { value: "contain" }, "等比完整显示", -1),
            t("option", { value: "cover" }, "等比铺满裁切", -1)
          ])], 40, zi)
        ])
      ])
    ], 2));
  }
}, Ei = /* @__PURE__ */ zn(Ii, [["__scopeId", "data-v-ba233704"]]), Pi = { class: "aw-header-settings" }, Ti = { class: "aw-header-sample" }, Ai = { class: "aw-header-flight" }, Ni = { class: "aw-header-config-actions" }, Di = {
  __name: "HeaderSettings",
  props: { node: Object, theme: String },
  emits: ["record", "edit", "notify"],
  setup(n, { emit: D }) {
    const v = n, i = D, c = G(() => Cl(v.node, En(v.theme))), b = G(() => vn.find((N) => N.id === c.value.presetId));
    function B(N) {
      v.node.props.headerConfig || Kt(v.node, c.value), Object.assign(v.node.props.headerConfig, N);
      const h = v.node.props.headerConfig;
      Object.assign(v.node.props, {
        preset: h.presetId,
        text: h.title,
        subtitle: h.subtitle,
        titleSize: h.fontSize
      });
    }
    function w(N) {
      const h = vn.find((j) => j.id === N);
      h && (Kt(v.node, vo(c.value, h)), i("record"));
    }
    function y(N, h) {
      B({ lines: c.value.lines.map((j) => ({ ...j, [N]: h })) }), i("record");
    }
    function V(N) {
      const h = ll.find((j) => j.id === N);
      h && (B({
        lines: c.value.lines.map((j) => ({
          ...j,
          effect: h.id,
          width: h.width,
          duration: h.duration,
          tail: h.tail,
          glow: h.glow
        }))
      }), i("record"));
    }
    function J() {
      jn(
        new Blob([JSON.stringify(c.value, null, 2)], { type: "application/json" }),
        "header.config.json"
      );
    }
    async function q(N) {
      const h = N.target.files?.[0];
      if (N.target.value = "", !!h)
        try {
          if (h.size > 6 * 1024 * 1024) throw Error("配置文件最大 6 MB");
          Kt(v.node, Ml(JSON.parse(await h.text()))), i("record"), i("notify", "Header 配置已导入，可继续进入设计器编辑");
        } catch (j) {
          i("notify", j.message);
        }
    }
    return (N, h) => (r(), m("div", Pi, [
      t("div", Ti, [
        u(po, {
          config: c.value,
          playing: !1
        }, null, 8, ["config"]),
        t("span", null, C(b.value?.en || "CUSTOM COMPOSITION"), 1)
      ]),
      t("button", {
        class: "aw-header-entry",
        onClick: h[0] || (h[0] = (j) => i("edit"))
      }, [
        t("span", null, [
          u(a(Mn), { size: 17 }),
          t("span", null, [
            h[4] || (h[4] = t("strong", null, "进入 Header 设计器", -1)),
            t("small", null, C(c.value.lines.length) + " 条光轨 · 配置双向同步", 1)
          ])
        ]),
        u(a(kt), { size: 16 })
      ]),
      u(g, {
        "model-value": c.value.presetId,
        label: "背景与光轨预设",
        type: "select",
        options: [
          ...c.value.presetId === "custom" ? [{ id: "custom", name: "自定义设计" }] : [],
          ...a(vn).map((j) => ({ id: j.id, name: j.name }))
        ],
        "onUpdate:modelValue": w
      }, null, 8, ["model-value", "options"]),
      h[9] || (h[9] = t("p", { class: "aw-field-note" }, "切换预设保留标题，背景、轮廓与光效成套应用。", -1)),
      u(Ei, {
        config: c.value,
        compact: "",
        onPatch: B,
        onCommit: h[1] || (h[1] = (j) => i("record"))
      }, null, 8, ["config"]),
      t("details", Ai, [
        t("summary", null, [
          h[5] || (h[5] = $(" 飞线快捷设置 ", -1)),
          t("span", null, C(c.value.lines.length) + " TRACKS", 1)
        ]),
        u(g, {
          "model-value": new Set(c.value.lines.map((j) => j.effect)).size === 1 ? c.value.lines[0]?.effect : "mixed",
          label: "全部光轨效果",
          type: "select",
          options: [
            { id: "mixed", name: "各轨道独立效果" },
            ...a(ll).map((j) => ({ id: j.id, name: j.name }))
          ],
          "onUpdate:modelValue": V
        }, null, 8, ["model-value", "options"]),
        u(g, {
          "model-value": c.value.lines[0]?.duration || 5.5,
          label: "统一运动周期",
          min: 1,
          max: 20,
          step: 0.5,
          unit: "s",
          "onUpdate:modelValue": h[2] || (h[2] = (j) => y("duration", j))
        }, null, 8, ["model-value"]),
        u(g, {
          "model-value": c.value.lines.some((j) => j.visible),
          label: "显示飞线",
          type: "toggle",
          "onUpdate:modelValue": h[3] || (h[3] = (j) => y("visible", j))
        }, null, 8, ["model-value"]),
        h[6] || (h[6] = t("p", { class: "aw-field-note" }, "逐条编辑、绘制节点、裁剪和背景上传均可在设计器中完成。", -1))
      ]),
      t("div", Ni, [
        t("button", { onClick: J }, [
          u(a($n), { size: 12 }),
          h[7] || (h[7] = $("导出配置", -1))
        ]),
        t("label", null, [
          u(a(Et), { size: 12 }),
          h[8] || (h[8] = $("导入配置", -1)),
          t("input", {
            type: "file",
            accept: ".json,application/json",
            hidden: "",
            onChange: q
          }, null, 32)
        ])
      ])
    ]));
  }
}, Oi = /* @__PURE__ */ zn(Di, [["__scopeId", "data-v-b77f8ded"]]), Hi = { class: "aw-inspector" }, Ri = { class: "aw-inspector-top" }, Bi = { class: "aw-inspector-tabs" }, Ji = ["onClick"], qi = { key: 0 }, Fi = ["disabled"], Gi = { class: "aw-object-name" }, Ki = { class: "aw-inspector-section" }, Wi = { class: "aw-control-grid" }, Xi = {
  key: 0,
  class: "aw-inspector-section"
}, Zi = { class: "aw-data-source-picker" }, Yi = ["onClick"], Qi = { class: "aw-control" }, _i = ["value"], es = ["value", "title"], ts = {
  key: 1,
  class: "aw-field-note"
}, ns = {
  key: 2,
  class: "aw-form-error"
}, ls = ["disabled"], os = { class: "aw-inspector-section" }, as = { class: "aw-control-grid" }, is = { class: "aw-field-note" }, ss = {
  key: 1,
  class: "aw-field-note"
}, rs = {
  key: 0,
  class: "aw-field-note"
}, ds = { class: "aw-nested-details" }, us = { class: "aw-control-grid" }, ms = {
  key: 8,
  class: "aw-field-note"
}, ps = { class: "aw-nested-details" }, vs = { class: "aw-control-grid" }, ys = {
  key: 10,
  class: "aw-nested-details",
  open: ""
}, cs = { class: "aw-control-grid" }, fs = { class: "aw-inspector-section" }, gs = { class: "aw-control-grid" }, bs = {
  key: 1,
  class: "aw-inspector-section"
}, ws = { class: "aw-control-grid" }, ks = { class: "aw-inspector-section" }, hs = { class: "aw-data-source-picker aw-source-modes" }, xs = {
  key: 0,
  class: "aw-form-error"
}, Cs = {
  key: 1,
  class: "aw-source-binding"
}, Vs = ["disabled"], $s = { value: "" }, Ms = ["value"], Ss = { class: "aw-inspector-section" }, js = {
  key: 3,
  class: "aw-inspector-section"
}, Us = ["onClick"], Ls = { key: 3 }, zs = {
  key: 1,
  class: "aw-inspector-scroll"
}, Is = { class: "aw-canvas-inspector-intro" }, Es = {
  key: 0,
  class: "aw-inspector-section"
}, Ps = { class: "aw-control-grid" }, Ts = { class: "aw-control-grid" }, As = { class: "aw-inspector-section" }, Ns = { class: "aw-control-grid" }, Ds = { class: "aw-size-presets" }, Os = ["onClick"], Hs = { class: "aw-inspector-section" }, Rs = { class: "aw-theme-grid" }, Bs = ["aria-label", "aria-pressed", "onClick"], Js = { class: "aw-inspector-section" }, qs = { class: "aw-inspector-section" }, Fs = ["title"], Gs = ["onUpdate:modelValue", "aria-label"], Ks = ["aria-label", "onClick"], Ws = { class: "aw-var-add" }, Xs = { class: "aw-inspector-section" }, Zs = { class: "aw-nested-details" }, Ys = { class: "aw-matrix" }, Qs = ["onUpdate:modelValue", "aria-label"], _s = { class: "aw-inspector-note" }, er = {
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
    "scada-edit",
    "open-sources",
    "header-edit",
    "code-edit",
    "clear-bg"
  ],
  setup(n, { emit: D }) {
    const v = n, i = D, c = In(), b = G(() => v.node ? c.registry?.getWidget(v.node.type) : null), B = z("style"), w = z(""), y = z(""), V = z(""), J = z("{}"), q = z(""), N = z(""), h = z(""), j = z(""), X = z(1), U = z(65), M = z(10), me = z(14), H = z(""), ce = z(""), fe = z(400), ne = z(300);
    Ie(
      () => v.selected?.map((T) => T.id).join(","),
      () => {
        const T = v.selected?.[0];
        T && (j.value = T.style?.border ?? "glass", X.value = T.style?.opacity ?? 1, U.value = T.style?.bgOpacity ?? 65, M.value = T.style?.radius ?? 10, me.value = T.style?.fontSize ?? 14, H.value = T.style?.color || "", ce.value = T.style?.accent || "", fe.value = Math.round(T.w || 400), ne.value = Math.round(T.h || 300));
      },
      { immediate: !0 }
    );
    function ie(T, e) {
      const l = (v.selected || []).filter((R) => !R.locked);
      if (l.length) {
        for (const R of l)
          R.style[T] = e;
        i("record");
      }
    }
    function je(T, e) {
      const l = Math.max(20, Math.round(Number(e) || 0)), R = (v.selected || []).filter((F) => !F.locked);
      if (R.length) {
        for (const F of R)
          F[T] = l;
        i("record");
      }
    }
    function ge() {
      const T = N.value.trim();
      if (!/^[a-zA-Z0-9_-]+$/.test(T)) {
        i("notify", "变量名仅支持字母、数字、下划线或短横线");
        return;
      }
      v.project.variables ||= {}, v.project.variables[T] = h.value, N.value = "", h.value = "", i("record"), i("notify", `已添加变量 {{${T}}}`);
    }
    function Ze(T) {
      v.project.variables && (delete v.project.variables[T], i("record"));
    }
    const Ce = z([{ id: "all", name: "全国行政区" }]), Y = z(""), de = G(
      () => cn[v.node?.props.geoRegion] || v.node?.props.geoRegion || "all"
    );
    Ie(
      () => [v.node?.id, v.node?.props.variant, v.node?.props.geoCountry],
      async ([T, e, l], R, F) => {
        if (!T || e !== "regions") return;
        let L = !0;
        F(() => L = !1), Y.value = "";
        try {
          const d = await Eo(l);
          L && (Ce.value = [
            { id: "all", name: "全国行政区" },
            ...d.features.map((f) => ({
              id: cn[f.properties.shapeName] || f.properties.shapeName,
              name: cn[f.properties.shapeName] || f.properties.shapeName
            }))
          ]);
        } catch {
          L && (Y.value = "行政区列表加载失败，请检查网络后重新选择国家。");
        }
      },
      { immediate: !0 }
    );
    function ot(T) {
      T === "regions" && (v.node.props.camera = [0, 61, 53], v.node.props.target = [0, 0, 0], v.node.props.showHUD = !1), T === "machine" && (v.node.props.camera = [-39, 26, 47], v.node.props.target = [-1, 5, 0], v.node.props.energy = !1);
    }
    const Ye = G(() => ["scene", "globe", "model", "map"].includes(v.node?.type)), qe = G(() => (v.node?.props?.scadaProject?.hmi?.views || []).filter((e) => e && (e.type === "svg" || !e.type && typeof e.svgcontent == "string")).map((e) => ({ id: e.id, name: e.name || e.id }))), at = G(() => {
      const T = [
        { id: "style", name: "样式", icon: ca },
        { id: "data", name: "数据", icon: ht },
        { id: "events", name: "交互", icon: Cn }
      ];
      return ["custom", "scada"].includes(v.node?.type) ? T.filter((e) => e.id !== "data") : T;
    }), be = z([]);
    let Te = 0;
    Ie(
      () => [c.components, v.node?.type === "custom"],
      async ([T, e]) => {
        const l = ++Te;
        if (be.value = Po(T), !T || !e) return;
        const R = await To(T);
        l === Te && (be.value = R);
      },
      { immediate: !0 }
    );
    const we = G(() => {
      const T = String(v.node?.props?.componentPath || "").trim();
      if (!T) return "";
      const e = be.value.find((R) => R.path === T);
      if (e) return e.path;
      const l = il(T);
      return l && be.value.find((R) => R.normalized === l)?.path || "";
    });
    function Ue(T) {
      if (!v.node || !T) return;
      const e = String(v.node.props.componentPath || "").trim(), l = be.value.find(
        (d) => d.path === e || e && d.normalized === il(e)
      ), R = be.value.find((d) => d.path === T);
      v.node.props.componentPath = T;
      const F = String(v.node.name || "").trim();
      if (!F || F === "代码组件" || l && (F === l.name || F === l.label))
        if (R?.name)
          v.node.name = R.name;
        else {
          const f = (String(T).split("/").pop() || "").replace(/\.(?:vue|jsx|tsx|mjs|js|ts)$/i, "");
          f && (v.node.name = f);
        }
      i("record");
    }
    function Be() {
      if (!v.node) return;
      const T = Ao(J.value);
      if (!T.ok) {
        q.value = T.error;
        return;
      }
      q.value = "";
      const e = JSON.stringify(T.value, null, 2);
      v.node.props.componentProps = e, J.value = e, i("record"), i("notify", "组件参数已更新");
    }
    Ie(
      () => v.node?.id,
      () => {
        v.node?.type === "custom" && B.value === "data" && (B.value = "style"), w.value = JSON.stringify(v.node?.data.rows || [], null, 2), V.value = JSON.stringify(v.node?.props.poi || [], null, 2), J.value = v.node?.props?.componentProps || "{}", y.value = "", q.value = "";
      },
      { immediate: !0 }
    );
    function Fe() {
      try {
        const T = JSON.parse(w.value);
        if (!Array.isArray(T)) throw Error("数据应为 JSON 数组");
        if (T.length > 2e3) throw Error("最多支持 2,000 行数据");
        v.node.data.rows = T, ["number", "progress"].includes(v.node.type) && (v.node.props.useDataValue = !0), y.value = "", i("record"), i("notify", "静态数据已更新");
      } catch (T) {
        y.value = T.message;
      }
    }
    function Qe() {
      v.node.events.push({
        id: wt(),
        on: "click",
        action: "filter",
        target: v.project.nodes.find((T) => T.id !== v.node.id)?.id || "*",
        key: "name",
        value: "$name"
      }), i("record");
    }
    function _e() {
      try {
        const T = JSON.parse(V.value);
        if (!Array.isArray(T) || T.length > 30 || !T.every((e) => typeof e.name == "string" && [e.x, e.y, e.z].every(Number.isFinite)))
          throw Error("请输入最多 30 个标签，包含 name、x、y、z");
        v.node.props.poi = T, i("record"), i("notify", "POI 标签已更新");
      } catch (T) {
        i("notify", T.message);
      }
    }
    function Je(T, e) {
      const l = v.project, R = Math.min(T / l.width, e / l.height), F = (T - l.width * R) / 2, L = (e - l.height * R) / 2;
      for (const d of l.nodes)
        d.x = d.x * R + F, d.y = d.y * R + L, d.w *= R, d.h *= R, d.style.padding *= R, d.style.fontSize *= R, d.style.radius *= R;
      l.width = T, l.height = e, i("record");
    }
    function et() {
      v.project.filters.matrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0], i("record");
    }
    return (T, e) => (r(), m("aside", Hi, [
      t("div", Ri, [
        u(a(Va), { size: 15 }),
        t("strong", null, C(n.node ? "组件设置" : n.count > 1 ? "多选设置" : "画布设置"), 1),
        e[300] || (e[300] = t("span", null, "实时生效", -1)),
        t("button", {
          class: "aw-inspector-close",
          "aria-label": "关闭配置面板",
          onClick: e[0] || (e[0] = (l) => i("close"))
        }, [
          u(a(It), { size: 15 })
        ])
      ]),
      n.node ? (r(), m(E, { key: 0 }, [
        t("div", Bi, [
          (r(!0), m(E, null, W(at.value, (l) => (r(), m("button", {
            key: l.id,
            class: ye({ active: B.value === l.id }),
            onClick: (R) => B.value = l.id
          }, [
            (r(), Z(ze(l.icon), { size: 13 })),
            $(C(l.name), 1),
            l.id === "events" && n.node.events.length ? (r(), m("i", qi, C(n.node.events.length), 1)) : x("", !0)
          ], 10, Ji))), 128))
        ]),
        (r(), m("div", {
          class: "aw-inspector-scroll",
          key: n.node.id
        }, [
          ["scene", "globe", "model"].includes(n.node.type) || n.node.type === "custom" && n.node.props.componentMode === "code" ? (r(), m("button", {
            key: 0,
            class: "aw-primary wide",
            disabled: n.node.locked,
            onClick: e[1] || (e[1] = (l) => i("code-edit"))
          }, " 打开前端代码工作区 ↗ ", 8, Fi)) : x("", !0),
          t("div", Gi, [
            t("span", null, C(n.node.type.toUpperCase()), 1),
            oe(t("input", {
              "onUpdate:modelValue": e[2] || (e[2] = (l) => n.node.name = l),
              "aria-label": "组件名称",
              maxlength: "60",
              onChange: e[3] || (e[3] = (l) => i("record"))
            }, null, 544), [
              [ue, n.node.name]
            ])
          ]),
          B.value === "style" ? (r(), m(E, { key: 1 }, [
            t("section", Ki, [
              e[301] || (e[301] = t("h3", null, [
                $("位置与尺寸 "),
                t("span", null, "PX")
              ], -1)),
              t("div", Wi, [
                u(g, {
                  modelValue: n.node.x,
                  "onUpdate:modelValue": e[4] || (e[4] = (l) => n.node.x = l),
                  label: "X",
                  min: -n.project.width,
                  max: n.project.width * 2,
                  onCommit: e[5] || (e[5] = (l) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                u(g, {
                  modelValue: n.node.y,
                  "onUpdate:modelValue": e[6] || (e[6] = (l) => n.node.y = l),
                  label: "Y",
                  min: -n.project.height,
                  max: n.project.height * 2,
                  onCommit: e[7] || (e[7] = (l) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                u(g, {
                  modelValue: n.node.w,
                  "onUpdate:modelValue": e[8] || (e[8] = (l) => n.node.w = l),
                  label: "宽度",
                  min: 20,
                  max: n.project.width * 3,
                  onCommit: e[9] || (e[9] = (l) => i("record"))
                }, null, 8, ["modelValue", "max"]),
                u(g, {
                  modelValue: n.node.h,
                  "onUpdate:modelValue": e[10] || (e[10] = (l) => n.node.h = l),
                  label: "高度",
                  min: 20,
                  max: n.project.height * 3,
                  onCommit: e[11] || (e[11] = (l) => i("record"))
                }, null, 8, ["modelValue", "max"])
              ]),
              u(g, {
                modelValue: n.node.rotation,
                "onUpdate:modelValue": e[12] || (e[12] = (l) => n.node.rotation = l),
                label: "旋转角度",
                min: -360,
                max: 360,
                unit: "°",
                onCommit: e[13] || (e[13] = (l) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: n.node.style.opacity,
                "onUpdate:modelValue": e[14] || (e[14] = (l) => n.node.style.opacity = l),
                label: "不透明度",
                type: "range",
                min: 0,
                max: 1,
                step: 0.05,
                onCommit: e[15] || (e[15] = (l) => i("record"))
              }, null, 8, ["modelValue"])
            ]),
            n.node.type === "custom" ? (r(), m("section", Xi, [
              e[308] || (e[308] = t("h3", null, "组件引入方式", -1)),
              t("div", Zi, [
                (r(), m(E, null, W([
                  { id: "component", name: "导入项目组件" },
                  { id: "code", name: "在线代码工作区" }
                ], (l) => t("button", {
                  key: l.id,
                  type: "button",
                  class: ye({ active: (n.node.props.componentMode || "component") === l.id }),
                  onClick: (R) => {
                    n.node.props.componentMode = l.id, i("record");
                  }
                }, C(l.name), 11, Yi)), 64))
              ]),
              (n.node.props.componentMode || "component") === "component" ? (r(), m(E, { key: 0 }, [
                u(g, {
                  modelValue: n.node.props.componentPath,
                  "onUpdate:modelValue": e[16] || (e[16] = (l) => n.node.props.componentPath = l),
                  label: "组件地址",
                  type: "text",
                  onCommit: e[17] || (e[17] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                be.value.length ? (r(), m(E, { key: 0 }, [
                  t("label", Qi, [
                    e[303] || (e[303] = t("span", null, "从项目组件库选择", -1)),
                    t("select", {
                      value: we.value,
                      "aria-label": "从项目组件库选择",
                      onChange: e[18] || (e[18] = (l) => Ue(l.target.value))
                    }, [
                      e[302] || (e[302] = t("option", { value: "" }, "请选择已注册的 Vue 组件…", -1)),
                      (r(!0), m(E, null, W(be.value, (l) => (r(), m("option", {
                        key: l.path,
                        value: l.path,
                        title: l.normalized
                      }, C(l.label), 9, es))), 128))
                    ], 40, _i)
                  ]),
                  e[304] || (e[304] = t("p", { class: "aw-field-note" }, [
                    $(" 在组件内通过 "),
                    t("code", null, "defineOptions({ name: '组件名称' })"),
                    $(" 或 "),
                    t("code", null, "title"),
                    $(" 可自定义此处显示的中文名称。 ")
                  ], -1))
                ], 64)) : (r(), m("p", ts, [...e[305] || (e[305] = [
                  $(" 支持填写宿主组件地址（如 ", -1),
                  t("code", null, "@/components/screen/SalesCard.vue", -1),
                  $("、短路径 ", -1),
                  t("code", null, "SalesCard", -1),
                  $(" 或远程 ESM ", -1),
                  t("code", null, ".js", -1),
                  $(" 地址）。宿主项目可通过 ", -1),
                  t("code", null, "createAstra({ components: import.meta.glob(...) })", -1),
                  $(" 自动扫描组件库。 ", -1)
                ])])),
                e[306] || (e[306] = t("label", { class: "aw-control" }, [
                  t("span", null, "组件 Props 参数 (JSON)")
                ], -1)),
                oe(t("textarea", {
                  "onUpdate:modelValue": e[19] || (e[19] = (l) => J.value = l),
                  class: "aw-code-input",
                  rows: "5",
                  spellcheck: "false",
                  "aria-label": "组件 Props 参数 JSON"
                }, null, 512), [
                  [ue, J.value]
                ]),
                q.value ? (r(), m("p", ns, C(q.value), 1)) : x("", !0),
                t("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  onClick: Be
                }, " 应用组件参数 ")
              ], 64)) : (r(), m(E, { key: 1 }, [
                e[307] || (e[307] = t("p", { class: "aw-field-note" }, "在隔离沙箱中直接编写 HTML / CSS / JavaScript 代码组件。", -1)),
                t("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  disabled: n.node.locked,
                  onClick: e[20] || (e[20] = (l) => i("code-edit"))
                }, " 进入前端代码工作区 ↗ ", 8, ls)
              ], 64))
            ])) : x("", !0),
            t("section", os, [
              e[319] || (e[319] = t("h3", null, "内容与外观", -1)),
              ["scene", "globe", "model", "map", "header", "image", "video", "svg"].includes(
                n.node.type
              ) ? x("", !0) : (r(), Z(g, {
                key: 0,
                modelValue: n.node.props.title,
                "onUpdate:modelValue": e[21] || (e[21] = (l) => n.node.props.title = l),
                label: "标题",
                type: "text",
                onCommit: e[22] || (e[22] = (l) => i("record"))
              }, null, 8, ["modelValue"])),
              n.node.type !== "header" ? (r(), Z(g, {
                key: 1,
                modelValue: n.node.props.showTitle,
                "onUpdate:modelValue": e[23] || (e[23] = (l) => n.node.props.showTitle = l),
                label: "显示面板标题",
                type: "toggle",
                onCommit: e[24] || (e[24] = (l) => i("record"))
              }, null, 8, ["modelValue"])) : x("", !0),
              n.node.type === "number" || n.node.type === "progress" ? (r(), m(E, { key: 2 }, [
                u(g, {
                  modelValue: n.node.props.value,
                  "onUpdate:modelValue": [
                    e[25] || (e[25] = (l) => n.node.props.value = l),
                    e[26] || (e[26] = (l) => n.node.props.useDataValue = !1)
                  ],
                  label: "指标数值",
                  step: 0.1,
                  onCommit: e[27] || (e[27] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                t("div", as, [
                  u(g, {
                    modelValue: n.node.props.unit,
                    "onUpdate:modelValue": e[28] || (e[28] = (l) => n.node.props.unit = l),
                    label: "单位",
                    type: "text",
                    onCommit: e[29] || (e[29] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.decimals,
                    "onUpdate:modelValue": e[30] || (e[30] = (l) => n.node.props.decimals = l),
                    label: "小数位数",
                    min: 0,
                    max: 4,
                    onCommit: e[31] || (e[31] = (l) => i("record"))
                  }, null, 8, ["modelValue"])
                ]),
                u(g, {
                  modelValue: n.node.props.compact,
                  "onUpdate:modelValue": e[32] || (e[32] = (l) => n.node.props.compact = l),
                  label: "紧凑指标",
                  type: "toggle",
                  onCommit: e[33] || (e[33] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.flip,
                  "onUpdate:modelValue": e[34] || (e[34] = (l) => n.node.props.flip = l),
                  label: "数字翻动特效",
                  type: "toggle",
                  onCommit: e[35] || (e[35] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.trend,
                  "onUpdate:modelValue": e[36] || (e[36] = (l) => n.node.props.trend = l),
                  label: "变化趋势",
                  min: -100,
                  max: 100,
                  step: 0.1,
                  unit: "%",
                  onCommit: e[37] || (e[37] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              n.node.type === "text" ? (r(), m(E, { key: 3 }, [
                oe(t("textarea", {
                  "onUpdate:modelValue": e[38] || (e[38] = (l) => n.node.props.text = l),
                  class: "aw-textarea",
                  "aria-label": "文字内容",
                  rows: "3",
                  onChange: e[39] || (e[39] = (l) => i("record"))
                }, null, 544), [
                  [ue, n.node.props.text]
                ]),
                u(g, {
                  modelValue: n.node.props.align,
                  "onUpdate:modelValue": e[40] || (e[40] = (l) => n.node.props.align = l),
                  label: "文字对齐",
                  type: "select",
                  options: [
                    { id: "left", name: "左对齐" },
                    { id: "center", name: "居中" },
                    { id: "right", name: "右对齐" }
                  ],
                  onCommit: e[41] || (e[41] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.style.gradient,
                  "onUpdate:modelValue": e[42] || (e[42] = (l) => n.node.style.gradient = l),
                  label: "渐变文字",
                  type: "toggle",
                  onCommit: e[43] || (e[43] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                n.node.style.gradient ? (r(), Z(g, {
                  key: 0,
                  modelValue: n.node.style.gradientTo,
                  "onUpdate:modelValue": e[44] || (e[44] = (l) => n.node.style.gradientTo = l),
                  label: "渐变终点",
                  type: "color",
                  onCommit: e[45] || (e[45] = (l) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0)
              ], 64)) : x("", !0),
              n.node.type === "header" ? (r(), Z(Oi, {
                key: 4,
                node: n.node,
                theme: n.project.theme,
                onRecord: e[46] || (e[46] = (l) => i("record")),
                onEdit: e[47] || (e[47] = (l) => i("header-edit")),
                onNotify: e[48] || (e[48] = (l) => i("notify", l))
              }, null, 8, ["node", "theme"])) : x("", !0),
              a(Pn).includes(n.node.type) ? (r(), m(E, { key: 5 }, [
                u(g, {
                  modelValue: n.node.props.legend,
                  "onUpdate:modelValue": e[49] || (e[49] = (l) => n.node.props.legend = l),
                  label: "图例",
                  type: "toggle",
                  onCommit: e[50] || (e[50] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.grid,
                  "onUpdate:modelValue": e[51] || (e[51] = (l) => n.node.props.grid = l),
                  label: "参考网格",
                  type: "toggle",
                  onCommit: e[52] || (e[52] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                ["line", "area"].includes(n.node.type) ? (r(), Z(g, {
                  key: 0,
                  modelValue: n.node.props.smooth,
                  "onUpdate:modelValue": e[53] || (e[53] = (l) => n.node.props.smooth = l),
                  label: "平滑曲线",
                  type: "toggle",
                  onCommit: e[54] || (e[54] = (l) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                u(g, {
                  modelValue: n.node.props.seriesName,
                  "onUpdate:modelValue": e[55] || (e[55] = (l) => n.node.props.seriesName = l),
                  label: "主系列名称",
                  type: "text",
                  onCommit: e[56] || (e[56] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.secondaryName,
                  "onUpdate:modelValue": e[57] || (e[57] = (l) => n.node.props.secondaryName = l),
                  label: "对比系列名称",
                  type: "text",
                  onCommit: e[58] || (e[58] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.chartDesign,
                  "onUpdate:modelValue": e[59] || (e[59] = (l) => n.node.props.chartDesign = l),
                  label: "图表视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典数据图表" },
                    { id: "command", name: "全息指挥 · 光感折线" },
                    { id: "precision", name: "精密仪表 · 硬朗矩阵" },
                    { id: "botanical", name: "生态曲线 · 柔和圆角" },
                    { id: "orbital", name: "光学玻璃 · 渐变轻盈" }
                  ],
                  onCommit: e[60] || (e[60] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                n.node.type === "donut" ? (r(), Z(g, {
                  key: 1,
                  modelValue: n.node.props.centerLabel,
                  "onUpdate:modelValue": e[61] || (e[61] = (l) => n.node.props.centerLabel = l),
                  label: "中心说明",
                  type: "text",
                  onCommit: e[62] || (e[62] = (l) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                n.node.type === "donut" ? (r(), Z(g, {
                  key: 2,
                  modelValue: n.node.props.centerValue,
                  "onUpdate:modelValue": e[63] || (e[63] = (l) => n.node.props.centerValue = l),
                  label: "中心数值（留空自动求和）",
                  type: "text",
                  onCommit: e[64] || (e[64] = (l) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                u(g, {
                  modelValue: n.node.props.chartPalette,
                  "onUpdate:modelValue": e[65] || (e[65] = (l) => n.node.props.chartPalette = l),
                  label: "配色方式",
                  type: "select",
                  options: [
                    { id: "theme", name: "跟随主题" },
                    { id: "mono", name: "单色强调" }
                  ],
                  onCommit: e[66] || (e[66] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              ["table", "ranking"].includes(n.node.type) ? (r(), m(E, { key: 6 }, [
                u(g, {
                  modelValue: n.node.props.autoScroll,
                  "onUpdate:modelValue": e[67] || (e[67] = (l) => n.node.props.autoScroll = l),
                  label: "动态轮播",
                  type: "toggle",
                  onCommit: e[68] || (e[68] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.rows,
                  "onUpdate:modelValue": e[69] || (e[69] = (l) => n.node.props.rows = l),
                  label: "可见行数",
                  min: 1,
                  max: 12,
                  onCommit: e[70] || (e[70] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.interval,
                  "onUpdate:modelValue": e[71] || (e[71] = (l) => n.node.props.interval = l),
                  label: "单行停留",
                  min: 1,
                  max: 20,
                  unit: "s",
                  onCommit: e[72] || (e[72] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              ["image", "video", "svg"].includes(n.node.type) ? (r(), m(E, { key: 7 }, [
                u(g, {
                  modelValue: n.node.props.url,
                  "onUpdate:modelValue": e[73] || (e[73] = (l) => n.node.props.url = l),
                  label: "素材地址",
                  type: "text",
                  onCommit: e[74] || (e[74] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                t("button", {
                  class: "aw-secondary wide",
                  onClick: e[75] || (e[75] = (l) => i("assets"))
                }, [
                  u(a(Et), { size: 13 }),
                  e[309] || (e[309] = $("从素材库选择", -1))
                ]),
                u(g, {
                  modelValue: n.node.props.objectFit,
                  "onUpdate:modelValue": e[76] || (e[76] = (l) => n.node.props.objectFit = l),
                  label: "填充方式",
                  type: "select",
                  options: [
                    { id: "contain", name: "完整显示" },
                    { id: "cover", name: "裁切填满" },
                    { id: "fill", name: "拉伸填充" }
                  ],
                  onCommit: e[77] || (e[77] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              n.node.type === "decoration" ? (r(), Z(g, {
                key: 8,
                modelValue: n.node.props.decoration,
                "onUpdate:modelValue": e[78] || (e[78] = (l) => n.node.props.decoration = l),
                label: "装饰类型",
                type: "select",
                options: [
                  { id: "flow", name: "科技流光线" },
                  { id: "ring", name: "能量旋转环" }
                ],
                onCommit: e[79] || (e[79] = (l) => i("record"))
              }, null, 8, ["modelValue"])) : x("", !0),
              n.node.type === "scada" ? (r(), m(E, { key: 9 }, [
                t("button", {
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[80] || (e[80] = (l) => i("scada-edit"))
                }, [
                  e[310] || (e[310] = $(" 进入组态编辑 ", -1)),
                  u(a(kt), { size: 13 })
                ]),
                t("p", is, " 在弹窗内绘制 SVG 工艺流程图、配置图元绑定与数据源。已配置 " + C(n.project.dataSources?.length || 0) + " 个项目数据源。 ", 1),
                qe.value.length > 1 ? (r(), Z(g, {
                  key: 0,
                  modelValue: n.node.props.scadaViewId,
                  "onUpdate:modelValue": e[81] || (e[81] = (l) => n.node.props.scadaViewId = l),
                  label: "展示画面",
                  type: "select",
                  options: qe.value,
                  onCommit: e[82] || (e[82] = (l) => i("record"))
                }, null, 8, ["modelValue", "options"])) : x("", !0),
                u(g, {
                  modelValue: n.node.props.scadaInteractive,
                  "onUpdate:modelValue": e[83] || (e[83] = (l) => n.node.props.scadaInteractive = l),
                  label: "预览态允许交互",
                  type: "toggle",
                  onCommit: e[84] || (e[84] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              Ye.value ? (r(), m(E, { key: 10 }, [
                ["scene", "model"].includes(n.node.type) ? (r(), m("button", {
                  key: 0,
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[85] || (e[85] = (l) => i("scene-edit", "header-edit", "code-edit"))
                }, [
                  e[311] || (e[311] = $(" 进入 3D 场景编辑 ", -1)),
                  u(a(kt), { size: 13 })
                ])) : x("", !0),
                ["scene", "model"].includes(n.node.type) ? (r(), m("p", ss, " 在当前场景中添加模型、编辑材质与交互标签。已添加 " + C(n.node.props.sceneObjects?.length || 0) + " 个对象。 ", 1)) : x("", !0),
                n.node.type === "scene" || n.node.type === "map" ? (r(), Z(g, {
                  key: 2,
                  modelValue: n.node.props.variant,
                  "onUpdate:modelValue": [
                    e[86] || (e[86] = (l) => n.node.props.variant = l),
                    ot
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
                  onCommit: e[87] || (e[87] = (l) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                n.node.type === "scene" && n.node.props.variant === "regions" ? (r(), m(E, { key: 3 }, [
                  u(g, {
                    modelValue: n.node.props.geoCountry,
                    "onUpdate:modelValue": [
                      e[88] || (e[88] = (l) => n.node.props.geoCountry = l),
                      e[89] || (e[89] = (l) => n.node.props.geoRegion = "all")
                    ],
                    label: "国家边界",
                    type: "select",
                    options: [
                      { id: "china", name: "中国 · 省级行政区" },
                      { id: "japan", name: "日本 · 都道府县" }
                    ],
                    onCommit: e[90] || (e[90] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    "model-value": de.value,
                    label: "聚焦省份",
                    type: "select",
                    options: Ce.value,
                    "onUpdate:modelValue": e[91] || (e[91] = (l) => n.node.props.geoRegion = l),
                    onCommit: e[92] || (e[92] = (l) => i("record"))
                  }, null, 8, ["model-value", "options"]),
                  Y.value ? (r(), m("p", rs, C(Y.value), 1)) : x("", !0),
                  u(g, {
                    modelValue: n.node.props.geoDepth,
                    "onUpdate:modelValue": e[93] || (e[93] = (l) => n.node.props.geoDepth = l),
                    label: "立体挤出高度",
                    type: "range",
                    min: 0.3,
                    max: 5,
                    step: 0.1,
                    onCommit: e[94] || (e[94] = (l) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : x("", !0),
                n.node.type === "scene" && n.node.props.variant === "machine" ? (r(), m(E, { key: 4 }, [
                  u(g, {
                    modelValue: n.node.props.machineExplode,
                    "onUpdate:modelValue": e[95] || (e[95] = (l) => n.node.props.machineExplode = l),
                    label: "机械拆解程度",
                    type: "range",
                    min: 0,
                    max: 1,
                    step: 0.05,
                    onCommit: e[96] || (e[96] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.machineCutaway,
                    "onUpdate:modelValue": e[97] || (e[97] = (l) => n.node.props.machineCutaway = l),
                    label: "剖面显示",
                    type: "toggle",
                    onCommit: e[98] || (e[98] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.machineWireframe,
                    "onUpdate:modelValue": e[99] || (e[99] = (l) => n.node.props.machineWireframe = l),
                    label: "线框显示",
                    type: "toggle",
                    onCommit: e[100] || (e[100] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.machineRunning,
                    "onUpdate:modelValue": e[101] || (e[101] = (l) => n.node.props.machineRunning = l),
                    label: "传动系统运转",
                    type: "toggle",
                    onCommit: e[102] || (e[102] = (l) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : x("", !0),
                n.node.type === "globe" ? (r(), m(E, { key: 5 }, [
                  u(g, {
                    "model-value": n.node.props.surfaceColor || n.node.style.accent || "#092b3c",
                    label: "地球主体颜色",
                    type: "color",
                    "onUpdate:modelValue": e[103] || (e[103] = (l) => n.node.props.surfaceColor = l),
                    onCommit: e[104] || (e[104] = (l) => i("record"))
                  }, null, 8, ["model-value"]),
                  n.node.props.surfaceColor ? (r(), m("button", {
                    key: 0,
                    class: "aw-inspector-link",
                    onClick: e[105] || (e[105] = (l) => {
                      n.node.props.surfaceColor = "", i("record");
                    })
                  }, " 恢复自动配色 ")) : x("", !0),
                  e[312] || (e[312] = t("p", { class: "aw-field-note" }, " 主体颜色直接修改球面材质；下方强调颜色控制边界、光晕与装饰。 ", -1))
                ], 64)) : x("", !0),
                u(g, {
                  modelValue: n.node.props.sceneStyle,
                  "onUpdate:modelValue": e[106] || (e[106] = (l) => n.node.props.sceneStyle = l),
                  label: "场景视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典能量光圈" },
                    { id: "command", name: "全息城市" },
                    { id: "precision", name: "精密车间" },
                    { id: "botanical", name: "生态测绘" },
                    { id: "orbital", name: "空间光学" }
                  ],
                  onCommit: e[107] || (e[107] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.showHUD,
                  "onUpdate:modelValue": e[108] || (e[108] = (l) => n.node.props.showHUD = l),
                  label: "空间信息装饰",
                  type: "toggle",
                  onCommit: e[109] || (e[109] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                n.node.props.showHUD ? (r(), m(E, { key: 6 }, [
                  u(g, {
                    modelValue: n.node.props.sceneTitle,
                    "onUpdate:modelValue": e[110] || (e[110] = (l) => n.node.props.sceneTitle = l),
                    label: "场景标题",
                    type: "text",
                    onCommit: e[111] || (e[111] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.sceneCode,
                    "onUpdate:modelValue": e[112] || (e[112] = (l) => n.node.props.sceneCode = l),
                    label: "场景编号",
                    type: "text",
                    onCommit: e[113] || (e[113] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.sceneNote,
                    "onUpdate:modelValue": e[114] || (e[114] = (l) => n.node.props.sceneNote = l),
                    label: "底部说明",
                    type: "text",
                    onCommit: e[115] || (e[115] = (l) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : x("", !0),
                u(g, {
                  modelValue: n.node.props.fov,
                  "onUpdate:modelValue": e[116] || (e[116] = (l) => n.node.props.fov = l),
                  label: "镜头视野",
                  type: "range",
                  min: 20,
                  max: 70,
                  unit: "°",
                  onCommit: e[117] || (e[117] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.autoRotate,
                  "onUpdate:modelValue": e[118] || (e[118] = (l) => n.node.props.autoRotate = l),
                  label: "定速巡航",
                  type: "toggle",
                  onCommit: e[119] || (e[119] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.rotateSpeed,
                  "onUpdate:modelValue": e[120] || (e[120] = (l) => n.node.props.rotateSpeed = l),
                  label: "巡航速度",
                  type: "range",
                  min: 0.05,
                  max: 2,
                  step: 0.05,
                  onCommit: e[121] || (e[121] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.energy,
                  "onUpdate:modelValue": e[122] || (e[122] = (l) => n.node.props.energy = l),
                  label: "能量光圈",
                  type: "toggle",
                  onCommit: e[123] || (e[123] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.shader,
                  "onUpdate:modelValue": e[124] || (e[124] = (l) => n.node.props.shader = l),
                  label: "Shader 扫描材质",
                  type: "toggle",
                  onCommit: e[125] || (e[125] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.material,
                  "onUpdate:modelValue": e[126] || (e[126] = (l) => n.node.props.material = l),
                  label: "模型材质",
                  type: "select",
                  options: [
                    { id: "original", name: "原始材质" },
                    { id: "glass", name: "光学玻璃" },
                    { id: "white", name: "建筑白模" },
                    { id: "metal", name: "金属质感" },
                    { id: "energy", name: "能量发光" }
                  ],
                  onCommit: e[127] || (e[127] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.ambient,
                  "onUpdate:modelValue": e[128] || (e[128] = (l) => n.node.props.ambient = l),
                  label: "环境光",
                  type: "range",
                  min: 0,
                  max: 5,
                  step: 0.1,
                  onCommit: e[129] || (e[129] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.directional,
                  "onUpdate:modelValue": e[130] || (e[130] = (l) => n.node.props.directional = l),
                  label: "平行光",
                  type: "range",
                  min: 0,
                  max: 8,
                  step: 0.1,
                  onCommit: e[131] || (e[131] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.shadows,
                  "onUpdate:modelValue": e[132] || (e[132] = (l) => n.node.props.shadows = l),
                  label: "柔和阴影",
                  type: "toggle",
                  onCommit: e[133] || (e[133] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.reflectionIntensity,
                  "onUpdate:modelValue": e[134] || (e[134] = (l) => n.node.props.reflectionIntensity = l),
                  label: "环境反射",
                  type: "range",
                  min: 0,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[135] || (e[135] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.exposure,
                  "onUpdate:modelValue": e[136] || (e[136] = (l) => n.node.props.exposure = l),
                  label: "镜头曝光",
                  type: "range",
                  min: 0.6,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[137] || (e[137] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.adaptiveQuality,
                  "onUpdate:modelValue": e[138] || (e[138] = (l) => n.node.props.adaptiveQuality = l),
                  label: "自适应性能",
                  type: "toggle",
                  onCommit: e[139] || (e[139] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.props.terrain,
                  "onUpdate:modelValue": e[140] || (e[140] = (l) => n.node.props.terrain = l),
                  label: "概念地形起伏",
                  type: "range",
                  min: 0,
                  max: 10,
                  step: 0.5,
                  onCommit: e[141] || (e[141] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                t("details", ds, [
                  e[313] || (e[313] = t("summary", null, "初始视角与定点聚焦", -1)),
                  t("div", us, [
                    (r(!0), m(E, null, W(n.node.props.camera, (l, R) => (r(), Z(g, {
                      key: "camera" + R,
                      modelValue: n.node.props.camera[R],
                      "onUpdate:modelValue": (F) => n.node.props.camera[R] = F,
                      label: "相机 " + ["X", "Y", "Z"][R],
                      min: -160,
                      max: 160,
                      step: 0.5,
                      onCommit: e[142] || (e[142] = (F) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128)),
                    (r(!0), m(E, null, W(n.node.props.target, (l, R) => (r(), Z(g, {
                      key: "target" + R,
                      modelValue: n.node.props.target[R],
                      "onUpdate:modelValue": (F) => n.node.props.target[R] = F,
                      label: "目标 " + ["X", "Y", "Z"][R],
                      min: -100,
                      max: 100,
                      step: 0.5,
                      onCommit: e[143] || (e[143] = (F) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128))
                  ])
                ]),
                u(g, {
                  modelValue: n.node.props.quality,
                  "onUpdate:modelValue": e[144] || (e[144] = (l) => n.node.props.quality = l),
                  label: "渲染质量",
                  type: "select",
                  options: [
                    { id: "performance", name: "流畅 · 最高 30fps / 1×" },
                    { id: "balanced", name: "均衡 · 最高 30fps / 1.5×" },
                    { id: "high", name: "细腻 · 最高 60fps / 2×" }
                  ],
                  onCommit: e[145] || (e[145] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                n.node.type === "model" && (n.node.props.url || n.node.props.assetId || !n.node.props.sceneObjects?.length) ? (r(), m(E, { key: 7 }, [
                  u(g, {
                    modelValue: n.node.props.url,
                    "onUpdate:modelValue": e[146] || (e[146] = (l) => n.node.props.url = l),
                    label: "GLB / glTF 地址",
                    type: "text",
                    onCommit: e[147] || (e[147] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  t("button", {
                    class: "aw-secondary wide",
                    onClick: e[148] || (e[148] = (l) => i("assets"))
                  }, " 从素材库选择模型"),
                  u(g, {
                    modelValue: n.node.props.modelScale,
                    "onUpdate:modelValue": e[149] || (e[149] = (l) => n.node.props.modelScale = l),
                    label: "模型缩放",
                    type: "range",
                    min: 0.1,
                    max: 4,
                    step: 0.1,
                    onCommit: e[150] || (e[150] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.modelSpin,
                    "onUpdate:modelValue": e[151] || (e[151] = (l) => n.node.props.modelSpin = l),
                    label: "模型自转",
                    type: "toggle",
                    onCommit: e[152] || (e[152] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.modelAnimation,
                    "onUpdate:modelValue": e[153] || (e[153] = (l) => n.node.props.modelAnimation = l),
                    label: "播放模型动画",
                    type: "toggle",
                    onCommit: e[154] || (e[154] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.draco,
                    "onUpdate:modelValue": e[155] || (e[155] = (l) => n.node.props.draco = l),
                    label: "启用 Draco 解码",
                    type: "toggle",
                    onCommit: e[156] || (e[156] = (l) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : n.node.type === "model" ? (r(), m("p", ms, " 该自定义 3D 模型由「3D 场景编辑」以可编辑对象托管，可在场景编辑器中调整变换、材质、交互标签与剖面拆解。 ")) : x("", !0),
                t("details", ps, [
                  e[314] || (e[314] = t("summary", null, "POI 标签与场景交互", -1)),
                  u(g, {
                    modelValue: n.node.props.showPOI,
                    "onUpdate:modelValue": e[157] || (e[157] = (l) => n.node.props.showPOI = l),
                    label: "显示空间标签",
                    type: "toggle",
                    onCommit: e[158] || (e[158] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  e[315] || (e[315] = t("p", { class: "aw-field-note" }, "预览中点击标签或模型区域，弹出数据卡片并平滑聚焦。", -1)),
                  n.node.type === "model" && (n.node.props.url || n.node.props.assetId || !n.node.props.sceneObjects?.length) ? (r(), m(E, { key: 0 }, [
                    oe(t("textarea", {
                      "onUpdate:modelValue": e[159] || (e[159] = (l) => V.value = l),
                      class: "aw-code-input",
                      rows: "7",
                      "aria-label": "POI 标签 JSON"
                    }, null, 512), [
                      [ue, V.value]
                    ]),
                    t("button", {
                      class: "aw-secondary wide",
                      onClick: _e
                    }, " 应用 POI 标签 ")
                  ], 64)) : x("", !0)
                ]),
                n.node.type === "map" ? (r(), m(E, { key: 9 }, [
                  u(g, {
                    modelValue: n.node.props.mapEngine,
                    "onUpdate:modelValue": e[160] || (e[160] = (l) => n.node.props.mapEngine = l),
                    label: "地图引擎",
                    type: "select",
                    options: [
                      { id: "mapbox", name: "Mapbox · 3D 地理地图" },
                      { id: "leaflet", name: "Leaflet · 卫星 / OSM" }
                    ],
                    onCommit: e[161] || (e[161] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  n.node.props.mapEngine === "leaflet" ? (r(), m(E, { key: 0 }, [
                    u(g, {
                      modelValue: n.node.props.tileLayer,
                      "onUpdate:modelValue": e[162] || (e[162] = (l) => n.node.props.tileLayer = l),
                      label: "默认底图",
                      type: "select",
                      options: [
                        { id: "satellite", name: "Esri 卫星影像" },
                        { id: "street", name: "OpenStreetMap 街道" }
                      ],
                      onCommit: e[163] || (e[163] = (l) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: n.node.props.gisOverlays,
                      "onUpdate:modelValue": e[164] || (e[164] = (l) => n.node.props.gisOverlays = l),
                      label: "监测点与覆盖范围",
                      type: "toggle",
                      onCommit: e[165] || (e[165] = (l) => i("record"))
                    }, null, 8, ["modelValue"]),
                    t("div", vs, [
                      u(g, {
                        modelValue: n.node.props.lng,
                        "onUpdate:modelValue": e[166] || (e[166] = (l) => n.node.props.lng = l),
                        label: "经度",
                        min: -180,
                        max: 180,
                        step: 1e-3,
                        onCommit: e[167] || (e[167] = (l) => i("record"))
                      }, null, 8, ["modelValue"]),
                      u(g, {
                        modelValue: n.node.props.lat,
                        "onUpdate:modelValue": e[168] || (e[168] = (l) => n.node.props.lat = l),
                        label: "纬度",
                        min: -85,
                        max: 85,
                        step: 1e-3,
                        onCommit: e[169] || (e[169] = (l) => i("record"))
                      }, null, 8, ["modelValue"]),
                      u(g, {
                        modelValue: n.node.props.zoom,
                        "onUpdate:modelValue": e[170] || (e[170] = (l) => n.node.props.zoom = l),
                        label: "地图层级",
                        min: 1,
                        max: 20,
                        step: 0.1,
                        onCommit: e[171] || (e[171] = (l) => i("record"))
                      }, null, 8, ["modelValue"])
                    ]),
                    e[316] || (e[316] = t("p", { class: "aw-field-note" }, " 静态数据中填写 name、lat、lng、value、status，可选 radius（米），即可配置监测点与点击详情。底图需要联网。 ", -1))
                  ], 64)) : x("", !0)
                ], 64)) : x("", !0),
                n.node.type === "map" && n.node.props.mapEngine !== "leaflet" ? (r(), m("details", ys, [
                  e[317] || (e[317] = t("summary", null, "Mapbox 地理数据", -1)),
                  e[318] || (e[318] = t("p", { class: "aw-field-note" }, " 输入公开的 pk Token，启用真实地图、建筑白模与 DEM。未连接时展示概念场景。 ", -1)),
                  u(g, {
                    modelValue: n.node.props.mapToken,
                    "onUpdate:modelValue": e[172] || (e[172] = (l) => n.node.props.mapToken = l),
                    label: "公开 Mapbox Token",
                    type: "password",
                    onCommit: e[173] || (e[173] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.mapStyle,
                    "onUpdate:modelValue": e[174] || (e[174] = (l) => n.node.props.mapStyle = l),
                    label: "地图样式 URL",
                    type: "text",
                    onCommit: e[175] || (e[175] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  t("div", cs, [
                    u(g, {
                      modelValue: n.node.props.lng,
                      "onUpdate:modelValue": e[176] || (e[176] = (l) => n.node.props.lng = l),
                      label: "经度",
                      min: -180,
                      max: 180,
                      step: 1e-3,
                      onCommit: e[177] || (e[177] = (l) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: n.node.props.lat,
                      "onUpdate:modelValue": e[178] || (e[178] = (l) => n.node.props.lat = l),
                      label: "纬度",
                      min: -85,
                      max: 85,
                      step: 1e-3,
                      onCommit: e[179] || (e[179] = (l) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: n.node.props.zoom,
                      "onUpdate:modelValue": e[180] || (e[180] = (l) => n.node.props.zoom = l),
                      label: "地图层级",
                      min: 1,
                      max: 22,
                      step: 0.1,
                      onCommit: e[181] || (e[181] = (l) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: n.node.props.pitch,
                      "onUpdate:modelValue": e[182] || (e[182] = (l) => n.node.props.pitch = l),
                      label: "俯仰角",
                      min: 0,
                      max: 85,
                      onCommit: e[183] || (e[183] = (l) => i("record"))
                    }, null, 8, ["modelValue"])
                  ]),
                  u(g, {
                    modelValue: n.node.props.bearing,
                    "onUpdate:modelValue": e[184] || (e[184] = (l) => n.node.props.bearing = l),
                    label: "方位角",
                    min: -180,
                    max: 180,
                    onCommit: e[185] || (e[185] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.buildings,
                    "onUpdate:modelValue": e[186] || (e[186] = (l) => n.node.props.buildings = l),
                    label: "3D 建筑白模",
                    type: "toggle",
                    onCommit: e[187] || (e[187] = (l) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: n.node.props.dem,
                    "onUpdate:modelValue": e[188] || (e[188] = (l) => n.node.props.dem = l),
                    label: "DEM 地形",
                    type: "toggle",
                    onCommit: e[189] || (e[189] = (l) => i("record"))
                  }, null, 8, ["modelValue"])
                ])) : x("", !0)
              ], 64)) : x("", !0),
              b.value?.inspector ? (r(), Z(ze(b.value.inspector), {
                key: 11,
                node: n.node,
                project: n.project,
                onRecord: e[190] || (e[190] = (l) => i("record")),
                onNotify: e[191] || (e[191] = (l) => i("notify", l))
              }, null, 40, ["node", "project"])) : x("", !0)
            ]),
            t("section", fs, [
              t("h3", null, C(n.node.type === "header" ? "外层容器与边框" : "面板与边框"), 1),
              n.node.type !== "header" ? (r(), m(E, { key: 0 }, [
                u(g, {
                  modelValue: n.node.style.skin,
                  "onUpdate:modelValue": e[192] || (e[192] = (l) => n.node.style.skin = l),
                  label: "面板风格",
                  type: "select",
                  options: [
                    { id: "default", name: "简约通用" },
                    { id: "command", name: "全息指挥舱" },
                    { id: "precision", name: "精密生产控制台" },
                    { id: "botanical", name: "有机生态" },
                    { id: "orbital", name: "光学玻璃" }
                  ],
                  onCommit: e[193] || (e[193] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.style.background,
                  "onUpdate:modelValue": e[194] || (e[194] = (l) => n.node.style.background = l),
                  label: "面板背景",
                  type: "toggle",
                  onCommit: e[195] || (e[195] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.style.border,
                  "onUpdate:modelValue": e[196] || (e[196] = (l) => n.node.style.border = l),
                  label: "边框样式",
                  type: "select",
                  options: a(yn),
                  onCommit: e[197] || (e[197] = (l) => i("record"))
                }, null, 8, ["modelValue", "options"]),
                u(g, {
                  modelValue: n.node.style.texture,
                  "onUpdate:modelValue": e[198] || (e[198] = (l) => n.node.style.texture = l),
                  label: "面板材质",
                  type: "select",
                  options: [
                    { id: "none", name: "纯净玻璃" },
                    { id: "grid", name: "精密网格" },
                    { id: "diagonal", name: "斜纹科技" },
                    { id: "image", name: "科技纹理图片" }
                  ],
                  onCommit: e[199] || (e[199] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.style.backgroundImage,
                  "onUpdate:modelValue": e[200] || (e[200] = (l) => n.node.style.backgroundImage = l),
                  label: "自定义面板背景 URL",
                  type: "text",
                  onCommit: e[201] || (e[201] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.style.bgOpacity,
                  "onUpdate:modelValue": e[202] || (e[202] = (l) => n.node.style.bgOpacity = l),
                  label: "背景强度",
                  type: "range",
                  min: 0,
                  max: 100,
                  unit: "%",
                  onCommit: e[203] || (e[203] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              n.node.type === "header" ? (r(), Z(g, {
                key: 1,
                modelValue: n.node.style.border,
                "onUpdate:modelValue": e[204] || (e[204] = (l) => n.node.style.border = l),
                label: "边框样式",
                type: "select",
                options: a(yn).filter((l) => l.id !== "solid"),
                onCommit: e[205] || (e[205] = (l) => i("record"))
              }, null, 8, ["modelValue", "options"])) : x("", !0),
              t("div", gs, [
                u(g, {
                  modelValue: n.node.style.radius,
                  "onUpdate:modelValue": e[206] || (e[206] = (l) => n.node.style.radius = l),
                  label: "圆角",
                  min: 0,
                  max: 80,
                  onCommit: e[207] || (e[207] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.style.padding,
                  "onUpdate:modelValue": e[208] || (e[208] = (l) => n.node.style.padding = l),
                  label: "内边距",
                  min: 0,
                  max: 100,
                  onCommit: e[209] || (e[209] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              n.node.type !== "header" || n.node.style.border !== "none" || n.node.style.glow > 0 ? (r(), Z(g, {
                key: 2,
                "model-value": n.node.style.accent || a(mt).find((l) => l.id === n.project.theme)?.accent,
                label: n.node.type === "header" ? "边框与辉光颜色" : "强调颜色",
                type: "color",
                "onUpdate:modelValue": e[210] || (e[210] = (l) => n.node.style.accent = l),
                onCommit: e[211] || (e[211] = (l) => i("record"))
              }, null, 8, ["model-value", "label"])) : x("", !0),
              u(g, {
                modelValue: n.node.style.shadow,
                "onUpdate:modelValue": e[212] || (e[212] = (l) => n.node.style.shadow = l),
                label: "面板阴影",
                type: "range",
                min: 0,
                max: 80,
                unit: "px",
                onCommit: e[213] || (e[213] = (l) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: n.node.style.glow,
                "onUpdate:modelValue": e[214] || (e[214] = (l) => n.node.style.glow = l),
                label: "局部辉光",
                type: "range",
                min: 0,
                max: 15,
                unit: "px",
                onCommit: e[215] || (e[215] = (l) => i("record"))
              }, null, 8, ["modelValue"])
            ]),
            n.node.type !== "header" ? (r(), m("details", bs, [
              e[320] || (e[320] = t("summary", null, "字体与细节", -1)),
              u(g, {
                modelValue: n.node.style.fontFamily,
                "onUpdate:modelValue": e[216] || (e[216] = (l) => n.node.style.fontFamily = l),
                label: "字体",
                type: "select",
                options: [
                  { id: "sans-serif", name: "系统无衬线" },
                  { id: "PingFang SC", name: "苹方" },
                  { id: "Microsoft YaHei", name: "微软雅黑" },
                  { id: "monospace", name: "等宽字体" },
                  { id: "serif", name: "衬线字体" }
                ],
                onCommit: e[217] || (e[217] = (l) => i("record"))
              }, null, 8, ["modelValue"]),
              t("div", ws, [
                u(g, {
                  modelValue: n.node.style.fontSize,
                  "onUpdate:modelValue": e[218] || (e[218] = (l) => n.node.style.fontSize = l),
                  label: "文字字号",
                  min: 8,
                  max: 160,
                  onCommit: e[219] || (e[219] = (l) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: n.node.style.fontWeight,
                  "onUpdate:modelValue": e[220] || (e[220] = (l) => n.node.style.fontWeight = l),
                  label: "字重",
                  type: "select",
                  options: [300, 400, 500, 600, 700],
                  onCommit: e[221] || (e[221] = (l) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              u(g, {
                "model-value": n.node.style.color || a(mt).find((l) => l.id === n.project.theme)?.text,
                label: "文字颜色",
                type: "color",
                "onUpdate:modelValue": e[222] || (e[222] = (l) => n.node.style.color = l),
                onCommit: e[223] || (e[223] = (l) => i("record"))
              }, null, 8, ["model-value"])
            ])) : x("", !0)
          ], 64)) : x("", !0),
          B.value === "data" && !["custom", "scada"].includes(n.node.type) ? (r(), m(E, { key: 2 }, [
            t("section", ks, [
              t("h3", null, [
                e[322] || (e[322] = $("数据来源 ", -1)),
                t("button", {
                  type: "button",
                  class: "aw-source-manage",
                  onClick: e[224] || (e[224] = (l) => i("open-sources"))
                }, [
                  u(a(ht), { size: 13 }),
                  e[321] || (e[321] = $("管理数据源 ", -1))
                ])
              ]),
              t("div", hs, [
                t("button", {
                  class: ye({ active: n.node.data.kind === "static" }),
                  onClick: e[225] || (e[225] = (l) => {
                    n.node.data.kind = "static", n.node.data.sourceId = "", n.node.data.path = "", i("record");
                  })
                }, "组件静态数据", 2),
                t("button", {
                  class: ye({ active: n.node.data.kind === "source" }),
                  onClick: e[226] || (e[226] = (l) => {
                    n.node.data.kind = "source", i("record");
                  })
                }, "项目数据源", 2)
              ]),
              n.node.data.kind === "static" ? (r(), m(E, { key: 0 }, [
                oe(t("textarea", {
                  "onUpdate:modelValue": e[227] || (e[227] = (l) => w.value = l),
                  class: "aw-code-input",
                  rows: "12",
                  spellcheck: "false",
                  "aria-label": "静态数据 JSON"
                }, null, 512), [
                  [ue, w.value]
                ]),
                y.value ? (r(), m("p", xs, C(y.value), 1)) : x("", !0),
                t("button", {
                  class: "aw-primary wide",
                  onClick: Fe
                }, "应用数据")
              ], 64)) : (r(), m("div", Cs, [
                t("label", null, [
                  e[323] || (e[323] = $("选择数据源 ", -1)),
                  oe(t("select", {
                    "onUpdate:modelValue": e[228] || (e[228] = (l) => n.node.data.sourceId = l),
                    disabled: !n.project.dataSources?.length,
                    onChange: e[229] || (e[229] = (l) => i("record"))
                  }, [
                    t("option", $s, C(n.project.dataSources?.length ? "请选择数据源" : "暂无项目数据源"), 1),
                    (r(!0), m(E, null, W(n.project.dataSources, (l) => (r(), m("option", {
                      key: l.id,
                      value: l.id
                    }, C(l.name), 9, Ms))), 128))
                  ], 40, Vs), [
                    [Yt, n.node.data.sourceId]
                  ])
                ]),
                n.project.dataSources?.length ? (r(), m(E, { key: 1 }, [
                  t("label", null, [
                    e[324] || (e[324] = $("组件数据路径（可选） ", -1)),
                    oe(t("input", {
                      "onUpdate:modelValue": e[231] || (e[231] = (l) => n.node.data.path = l),
                      type: "text",
                      placeholder: "例如 devices 或 data.rows",
                      onChange: e[232] || (e[232] = (l) => i("record"))
                    }, null, 544), [
                      [
                        ue,
                        n.node.data.path,
                        void 0,
                        { trim: !0 }
                      ]
                    ])
                  ]),
                  e[325] || (e[325] = t("small", null, "留空使用整个结果，填写路径可选取其中的数组或对象。", -1))
                ], 64)) : (r(), m("button", {
                  key: 0,
                  type: "button",
                  class: "aw-secondary wide",
                  onClick: e[230] || (e[230] = (l) => i("open-sources"))
                }, "新增数据源"))
              ]))
            ]),
            t("section", Ss, [
              e[326] || (e[326] = t("h3", null, "字段映射", -1)),
              u(g, {
                modelValue: n.node.data.fields.name,
                "onUpdate:modelValue": e[233] || (e[233] = (l) => n.node.data.fields.name = l),
                label: "名称字段",
                type: "text",
                onCommit: e[234] || (e[234] = (l) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: n.node.data.fields.value,
                "onUpdate:modelValue": e[235] || (e[235] = (l) => n.node.data.fields.value = l),
                label: "数值字段",
                type: "text",
                onCommit: e[236] || (e[236] = (l) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: n.node.data.fields.secondary,
                "onUpdate:modelValue": e[237] || (e[237] = (l) => n.node.data.fields.secondary = l),
                label: "对比字段",
                type: "text",
                onCommit: e[238] || (e[238] = (l) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: n.node.data.maxRows,
                "onUpdate:modelValue": e[239] || (e[239] = (l) => n.node.data.maxRows = l),
                label: "最大数据行数",
                min: 1,
                max: 2e3,
                onCommit: e[240] || (e[240] = (l) => i("record"))
              }, null, 8, ["modelValue"])
            ])
          ], 64)) : x("", !0),
          B.value === "events" ? (r(), m("section", js, [
            t("h3", null, [
              e[327] || (e[327] = $("交互与联动 ", -1)),
              u(a(Cn), { size: 13 })
            ]),
            e[329] || (e[329] = t("p", { class: "aw-field-note" }, " 在实时预览中点击或悬浮此组件，触发其他组件更新。图表、列表与 POI 会传递选中数据。 ", -1)),
            (r(!0), m(E, null, W(n.node.events, (l, R) => (r(), m("div", {
              key: l.id,
              class: "aw-event-card"
            }, [
              t("div", null, [
                t("strong", null, "联动 " + C(R + 1), 1),
                t("button", {
                  "aria-label": "删除联动",
                  onClick: (F) => {
                    n.node.events.splice(R, 1), i("record");
                  }
                }, [
                  u(a(pt), { size: 12 })
                ], 8, Us)
              ]),
              u(g, {
                modelValue: l.on,
                "onUpdate:modelValue": (F) => l.on = F,
                label: "触发事件",
                type: "select",
                options: [
                  { id: "click", name: "点击" },
                  { id: "hover", name: "悬浮" }
                ],
                onCommit: e[241] || (e[241] = (F) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              u(g, {
                modelValue: l.action,
                "onUpdate:modelValue": (F) => l.action = F,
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
                onCommit: e[242] || (e[242] = (F) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              ["link", "emit"].includes(l.action) ? x("", !0) : (r(), Z(g, {
                key: 0,
                modelValue: l.target,
                "onUpdate:modelValue": (F) => l.target = F,
                label: "目标组件",
                type: "select",
                options: [
                  { id: "*", name: "全部组件" },
                  ...n.project.nodes.filter((F) => F.id !== n.node.id).map((F) => ({ id: F.id, name: F.name }))
                ],
                onCommit: e[243] || (e[243] = (F) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])),
              ["filter", "drill", "emit"].includes(l.action) ? (r(), Z(g, {
                key: 1,
                modelValue: l.key,
                "onUpdate:modelValue": (F) => l.key = F,
                label: l.action === "drill" ? "子数据字段" : l.action === "emit" ? "事件名称" : "筛选字段",
                type: "text",
                onCommit: e[244] || (e[244] = (F) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : x("", !0),
              ["filter", "link", "emit"].includes(l.action) ? (r(), Z(g, {
                key: 2,
                modelValue: l.value,
                "onUpdate:modelValue": (F) => l.value = F,
                label: l.action === "link" ? "链接地址" : "取值表达式",
                type: "text",
                onCommit: e[245] || (e[245] = (F) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : x("", !0),
              ["filter", "emit"].includes(l.action) ? (r(), m("small", Ls, "$name / $value 表示选中项的数据。")) : x("", !0)
            ]))), 128)),
            t("button", {
              class: "aw-secondary wide",
              onClick: Qe
            }, [
              u(a(He), { size: 13 }),
              e[328] || (e[328] = $("添加联动", -1))
            ])
          ])) : x("", !0)
        ]))
      ], 64)) : (r(), m("div", zs, [
        t("div", Is, [
          t("span", null, C(n.count > 1 ? "MULTIPLE SELECTION" : "CANVAS SETTINGS"), 1),
          t("h2", null, C(n.count > 1 ? "已选择 " + n.count + " 个组件" : "让画面，自成一格。"), 1),
          t("p", null, C(n.count > 1 ? "支持批量统一外观与尺寸，或使用工具栏对齐排列。" : "从主题开始，每一处细节都可调整。"), 1)
        ]),
        n.count > 1 && n.selected.length > 1 ? (r(), m("section", Es, [
          t("h3", null, [
            e[330] || (e[330] = $(" 批量样式与尺寸 ", -1)),
            t("span", null, "BATCH · " + C(n.selected.length), 1)
          ]),
          u(g, {
            modelValue: j.value,
            "onUpdate:modelValue": [
              e[246] || (e[246] = (l) => j.value = l),
              e[247] || (e[247] = (l) => ie("border", l))
            ],
            label: "统一边框",
            type: "select",
            options: a(yn)
          }, null, 8, ["modelValue", "options"]),
          t("div", Ps, [
            u(g, {
              modelValue: fe.value,
              "onUpdate:modelValue": e[248] || (e[248] = (l) => fe.value = l),
              label: "统一宽度",
              min: 20,
              max: n.project.width * 3,
              onCommit: e[249] || (e[249] = (l) => je("w", fe.value))
            }, null, 8, ["modelValue", "max"]),
            u(g, {
              modelValue: ne.value,
              "onUpdate:modelValue": e[250] || (e[250] = (l) => ne.value = l),
              label: "统一高度",
              min: 20,
              max: n.project.height * 3,
              onCommit: e[251] || (e[251] = (l) => je("h", ne.value))
            }, null, 8, ["modelValue", "max"])
          ]),
          u(g, {
            modelValue: X.value,
            "onUpdate:modelValue": e[252] || (e[252] = (l) => X.value = l),
            label: "不透明度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[253] || (e[253] = (l) => ie("opacity", X.value))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: U.value,
            "onUpdate:modelValue": e[254] || (e[254] = (l) => U.value = l),
            label: "背景浓度",
            type: "range",
            min: 0,
            max: 100,
            unit: "%",
            onCommit: e[255] || (e[255] = (l) => ie("bgOpacity", U.value))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: M.value,
            "onUpdate:modelValue": e[256] || (e[256] = (l) => M.value = l),
            label: "圆角",
            type: "range",
            min: 0,
            max: 80,
            unit: "px",
            onCommit: e[257] || (e[257] = (l) => ie("radius", M.value))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: me.value,
            "onUpdate:modelValue": e[258] || (e[258] = (l) => me.value = l),
            label: "文字字号",
            min: 8,
            max: 160,
            unit: "px",
            onCommit: e[259] || (e[259] = (l) => ie("fontSize", me.value))
          }, null, 8, ["modelValue"]),
          t("div", Ts, [
            u(g, {
              "model-value": H.value || a(mt).find((l) => l.id === n.project.theme)?.text,
              label: "统一文字色",
              type: "color",
              "onUpdate:modelValue": e[260] || (e[260] = (l) => H.value = l),
              onCommit: e[261] || (e[261] = (l) => ie("color", H.value))
            }, null, 8, ["model-value"]),
            u(g, {
              "model-value": ce.value || a(mt).find((l) => l.id === n.project.theme)?.accent,
              label: "统一强调色",
              type: "color",
              "onUpdate:modelValue": e[262] || (e[262] = (l) => ce.value = l),
              onCommit: e[263] || (e[263] = (l) => ie("accent", ce.value))
            }, null, 8, ["model-value"])
          ])
        ])) : x("", !0),
        t("section", As, [
          e[331] || (e[331] = t("h3", null, [
            $("画布尺寸 "),
            t("span", null, "PX")
          ], -1)),
          t("div", Ns, [
            u(g, {
              modelValue: n.project.width,
              "onUpdate:modelValue": e[264] || (e[264] = (l) => n.project.width = l),
              label: "宽度",
              min: 320,
              max: 15360,
              onCommit: e[265] || (e[265] = (l) => i("record"))
            }, null, 8, ["modelValue"]),
            u(g, {
              modelValue: n.project.height,
              "onUpdate:modelValue": e[266] || (e[266] = (l) => n.project.height = l),
              label: "高度",
              min: 240,
              max: 8640,
              onCommit: e[267] || (e[267] = (l) => i("record"))
            }, null, 8, ["modelValue"])
          ]),
          t("div", Ds, [
            (r(), m(E, null, W([
              ["1080P", 1920, 1080],
              ["4K", 3840, 2160],
              ["双联屏", 3840, 1080]
            ], ([l, R, F]) => t("button", {
              onClick: (L) => Je(R, F)
            }, C(l), 9, Os)), 64))
          ]),
          u(g, {
            modelValue: n.project.fit,
            "onUpdate:modelValue": e[268] || (e[268] = (l) => n.project.fit = l),
            label: "屏幕适配",
            type: "select",
            options: [
              { id: "contain", name: "等比适应 · 完整显示" },
              { id: "cover", name: "等比铺满 · 裁切边缘" },
              { id: "width", name: "宽度自适应" },
              { id: "stretch", name: "全屏拉伸" }
            ],
            onCommit: e[269] || (e[269] = (l) => i("record"))
          }, null, 8, ["modelValue"])
        ]),
        t("section", Hs, [
          t("h3", null, [
            e[332] || (e[332] = $(" 色彩主题 ", -1)),
            t("span", null, C(a(mt).length) + " THEMES", 1)
          ]),
          t("div", Rs, [
            (r(!0), m(E, null, W(a(mt), (l) => (r(), m("button", {
              key: l.id,
              class: ye({ active: n.project.theme === l.id }),
              "aria-label": "主题 " + l.name,
              "aria-pressed": n.project.theme === l.id,
              onClick: (R) => {
                n.project.theme = l.id, i("record");
              }
            }, [
              t("span", {
                style: Se({ background: l.bg })
              }, [
                (r(!0), m(E, null, W(l.palette.slice(0, 3), (R) => (r(), m("i", {
                  style: Se({ background: R })
                }, null, 4))), 256)),
                n.project.theme === l.id ? (r(), Z(a(Vn), {
                  key: 0,
                  size: 12,
                  style: Se({ color: l.accent })
                }, null, 8, ["style"])) : x("", !0)
              ], 4),
              t("small", null, C(l.name), 1)
            ], 10, Bs))), 128))
          ])
        ]),
        t("section", Js, [
          e[333] || (e[333] = t("h3", null, "科技背景", -1)),
          u(g, {
            modelValue: n.project.background.type,
            "onUpdate:modelValue": e[270] || (e[270] = (l) => n.project.background.type = l),
            label: "动态背景",
            type: "select",
            options: a($o),
            onCommit: e[271] || (e[271] = (l) => i("record"))
          }, null, 8, ["modelValue", "options"]),
          u(g, {
            "model-value": n.project.background.color || a(mt).find((l) => l.id === n.project.theme)?.bg,
            label: "背景底色",
            type: "color",
            "onUpdate:modelValue": e[272] || (e[272] = (l) => n.project.background.color = l),
            onCommit: e[273] || (e[273] = (l) => i("record"))
          }, null, 8, ["model-value"]),
          u(g, {
            modelValue: n.project.background.density,
            "onUpdate:modelValue": e[274] || (e[274] = (l) => n.project.background.density = l),
            label: "粒子密度",
            type: "range",
            min: 10,
            max: 100,
            onCommit: e[275] || (e[275] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.background.opacity,
            "onUpdate:modelValue": e[276] || (e[276] = (l) => n.project.background.opacity = l),
            label: "背景强度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[277] || (e[277] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.background.speed,
            "onUpdate:modelValue": e[278] || (e[278] = (l) => n.project.background.speed = l),
            label: "运动速度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.1,
            onCommit: e[279] || (e[279] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.background.image,
            "onUpdate:modelValue": e[280] || (e[280] = (l) => n.project.background.image = l),
            label: "背景图片 URL",
            type: "text",
            onCommit: e[281] || (e[281] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          t("button", {
            class: "aw-secondary wide",
            onClick: e[282] || (e[282] = (l) => i("assets"))
          }, "打开素材库"),
          n.project.background.assetId || n.project.background.image ? (r(), m("button", {
            key: 0,
            class: "aw-secondary wide",
            onClick: e[283] || (e[283] = (l) => i("clear-bg"))
          }, " 清除背景图 ")) : x("", !0)
        ]),
        t("section", qs, [
          e[334] || (e[334] = t("h3", null, [
            $("全局变量 "),
            t("span", null, "VARIABLES")
          ], -1)),
          e[335] || (e[335] = t("p", { class: "aw-field-note" }, " 供动态接口使用，如 {{region}}、{{period}}。 ", -1)),
          (r(!0), m(E, null, W(Object.keys(n.project.variables || {}), (l) => (r(), m("div", {
            key: l,
            class: "aw-var-row"
          }, [
            t("span", {
              class: "aw-var-key",
              title: l
            }, C(l), 9, Fs),
            oe(t("input", {
              "onUpdate:modelValue": (R) => n.project.variables[l] = R,
              "aria-label": "变量值 " + l,
              maxlength: "120",
              onChange: e[284] || (e[284] = (R) => i("record"))
            }, null, 40, Gs), [
              [ue, n.project.variables[l]]
            ]),
            t("button", {
              "aria-label": "删除变量 " + l,
              onClick: (R) => Ze(l)
            }, [
              u(a(pt), { size: 12 })
            ], 8, Ks)
          ]))), 128)),
          t("div", Ws, [
            oe(t("input", {
              "onUpdate:modelValue": e[285] || (e[285] = (l) => N.value = l),
              "aria-label": "新增变量名",
              placeholder: "变量名 (如 region)"
            }, null, 512), [
              [ue, N.value]
            ]),
            oe(t("input", {
              "onUpdate:modelValue": e[286] || (e[286] = (l) => h.value = l),
              "aria-label": "新增变量值",
              placeholder: "默认值 (如 shanghai)"
            }, null, 512), [
              [ue, h.value]
            ]),
            t("button", {
              class: "aw-secondary",
              "aria-label": "添加变量",
              onClick: ge
            }, [
              u(a(He), { size: 13 })
            ])
          ])
        ]),
        t("section", Xs, [
          e[338] || (e[338] = t("h3", null, [
            $("画面滤镜 "),
            t("span", null, "CINEMATIC")
          ], -1)),
          u(g, {
            modelValue: n.project.filters.glow,
            "onUpdate:modelValue": e[287] || (e[287] = (l) => n.project.filters.glow = l),
            label: "全局辉光 Glow",
            type: "range",
            min: 0,
            max: 10,
            step: 0.5,
            unit: "px",
            onCommit: e[288] || (e[288] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.filters.vignette,
            "onUpdate:modelValue": e[289] || (e[289] = (l) => n.project.filters.vignette = l),
            label: "暗角",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[290] || (e[290] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.filters.brightness,
            "onUpdate:modelValue": e[291] || (e[291] = (l) => n.project.filters.brightness = l),
            label: "亮度",
            type: "range",
            min: 0.3,
            max: 2,
            step: 0.05,
            onCommit: e[292] || (e[292] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.filters.contrast,
            "onUpdate:modelValue": e[293] || (e[293] = (l) => n.project.filters.contrast = l),
            label: "对比度",
            type: "range",
            min: 0.5,
            max: 2,
            step: 0.05,
            onCommit: e[294] || (e[294] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.filters.saturation,
            "onUpdate:modelValue": e[295] || (e[295] = (l) => n.project.filters.saturation = l),
            label: "饱和度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.05,
            onCommit: e[296] || (e[296] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: n.project.filters.hue,
            "onUpdate:modelValue": e[297] || (e[297] = (l) => n.project.filters.hue = l),
            label: "色相",
            type: "range",
            min: -180,
            max: 180,
            unit: "°",
            onCommit: e[298] || (e[298] = (l) => i("record"))
          }, null, 8, ["modelValue"]),
          t("details", Zs, [
            e[337] || (e[337] = t("summary", null, "高级色彩矩阵 · 4 × 5", -1)),
            t("div", Ys, [
              (r(!0), m(E, null, W(n.project.filters.matrix, (l, R) => oe((r(), m("input", {
                key: R,
                "onUpdate:modelValue": (F) => n.project.filters.matrix[R] = F,
                type: "number",
                min: "-3",
                max: "3",
                step: ".05",
                "aria-label": "色彩矩阵 " + (R + 1),
                onChange: e[299] || (e[299] = (F) => i("record"))
              }, null, 40, Qs)), [
                [
                  ue,
                  n.project.filters.matrix[R],
                  void 0,
                  { number: !0 }
                ]
              ])), 128))
            ]),
            t("button", {
              class: "aw-secondary wide",
              onClick: et
            }, [
              u(a(wa), { size: 12 }),
              e[336] || (e[336] = $("重置矩阵 ", -1))
            ])
          ])
        ]),
        t("div", _s, [
          u(a(aa), { size: 14 }),
          e[339] || (e[339] = t("p", null, "配置实时生效。选中画布组件，可单独调整样式、数据与交互。", -1))
        ])
      ]))
    ]));
  }
}, tr = {
  class: "source-drawer",
  "aria-label": "数据源详情"
}, nr = { class: "drawer-title" }, lr = { class: "drawer-badge" }, or = { class: "source-drawer-body" }, ar = { class: "field-row" }, ir = ["value"], sr = ["value"], rr = { key: 0 }, dr = { key: 1 }, ur = { key: 0 }, mr = {
  key: 4,
  class: "field-row"
}, pr = { key: 0 }, vr = {
  key: 5,
  class: "hint"
}, yr = {
  key: 6,
  class: "fields"
}, cr = { class: "field-chips" }, fr = {
  key: 7,
  class: "error",
  role: "alert"
}, gr = {
  key: 8,
  class: "result",
  role: "status"
}, br = { class: "actions" }, wr = ["disabled"], kr = ["disabled"], hr = {
  __name: "DataSourcesPanel",
  props: {
    source: { type: Object, required: !0 },
    isNew: { type: Boolean, default: !1 },
    variables: { type: Object, default: () => ({}) },
    usedIds: { type: Array, default: () => [] }
  },
  emits: ["save", "delete", "close"],
  setup(n, { emit: D }) {
    const v = n, i = D, c = In(), b = {
      static: "静态 JSON",
      http: "HTTP",
      websocket: "WebSocket",
      sql: "SQL",
      host: "宿主推送"
    }, B = (X) => ({
      ...Vl(X?.kind || "http", X?.id),
      ...JSON.parse(JSON.stringify(X || {})),
      valueText: JSON.stringify(X?.value ?? [], null, 2),
      headersText: JSON.stringify(X?.headers || {}, null, 2),
      paramsText: JSON.stringify(X?.params || [], null, 2)
    }), w = z(B(v.source)), y = z(""), V = z(null), J = z(!1);
    Ie(
      () => v.source,
      (X) => {
        X && (w.value = B(X), y.value = "", V.value = null, J.value = !1);
      },
      { immediate: !0 }
    );
    function q(X) {
      const { valueText: U, headersText: M, paramsText: me, ...H } = X;
      if (!H.name.trim()) throw Error("请输入数据源名称");
      if (H.name = H.name.trim(), H.kind === "static")
        try {
          H.value = JSON.parse(U);
        } catch {
          throw Error("静态 JSON 格式无效");
        }
      if (H.kind === "http") {
        try {
          H.headers = JSON.parse(M || "{}");
        } catch {
          throw Error("请求头 JSON 格式无效");
        }
        if (!H.headers || typeof H.headers != "object" || Array.isArray(H.headers) || Object.values(H.headers).some((fe) => typeof fe != "string"))
          throw Error("请求头须为字符串值的 JSON 对象");
        if (!/^(https?:\/\/|\/(?!\/))/i.test(H.url.trim()))
          throw Error("请输入有效的 HTTP/HTTPS 或站内地址");
      }
      if (H.kind === "websocket" && !/^wss?:\/\//i.test(H.url.trim()))
        throw Error("请输入有效的 WS/WSS 地址");
      if (H.kind === "sql") {
        try {
          H.params = JSON.parse(me || "[]");
        } catch {
          throw Error("SQL 参数 JSON 格式无效");
        }
        if (!Array.isArray(H.params) || !H.sql.trim()) throw Error("请填写 SQL 和数组形式的参数");
      }
      H.interval = Math.max(0, Number(H.interval) || 0), H.timeout = Math.max(500, Number(H.timeout) || 1e4);
      const ce = {
        id: H.id,
        name: H.name,
        kind: H.kind,
        path: H.path || "",
        sampleFields: H.sampleFields || []
      };
      return H.kind === "static" ? { ...ce, value: H.value } : H.kind === "host" ? ce : H.kind === "sql" ? { ...ce, sql: H.sql, params: H.params, interval: H.interval, timeout: H.timeout } : H.kind === "websocket" ? { ...ce, url: H.url.trim(), timeout: H.timeout } : {
        ...ce,
        url: H.url.trim(),
        method: H.method,
        headers: H.headers,
        body: H.method === "POST" ? H.body : "",
        interval: H.interval,
        timeout: H.timeout
      };
    }
    function N() {
      y.value = "";
      try {
        const X = q(w.value);
        i("save", X), V.value = "数据源已保存";
      } catch (X) {
        y.value = X.message;
      }
    }
    function h() {
      if (w.value) {
        if (!v.isNew && v.usedIds.includes(w.value.id)) {
          y.value = "此数据源正在使用，请先解除组件和图元的绑定。";
          return;
        }
        i("delete", w.value.id);
      }
    }
    async function j() {
      if (!w.value || J.value) return;
      y.value = "", V.value = null, J.value = !0;
      const X = w.value;
      try {
        const U = q(X), M = await co(U, v.variables, {
          request: c.request,
          transformResponse: c.transformResponse
        });
        X.sampleFields = M.fields, w.value === X && (V.value = "连接成功，识别到 " + M.fields.length + " 个字段");
      } catch (U) {
        w.value === X && (y.value = U.message);
      } finally {
        J.value = !1;
      }
    }
    return (X, U) => (r(), m("aside", tr, [
      t("header", null, [
        t("div", nr, [
          t("span", lr, [
            u(a(ht), { size: 15 })
          ]),
          t("div", null, [
            t("strong", null, C(n.isNew ? "新增数据源" : w.value.name || "数据源详情"), 1),
            t("small", null, C(b[w.value.kind] || w.value.kind) + " · " + C(w.value.id), 1)
          ])
        ]),
        t("button", {
          type: "button",
          class: "close-btn",
          "aria-label": "关闭数据源详情",
          title: "关闭详情抽屉",
          onClick: U[0] || (U[0] = (M) => i("close"))
        }, [
          u(a(It), { size: 16 })
        ])
      ]),
      t("div", or, [
        t("div", ar, [
          t("label", null, [
            U[14] || (U[14] = $("名称", -1)),
            oe(t("input", {
              "onUpdate:modelValue": U[1] || (U[1] = (M) => w.value.name = M),
              maxlength: "80",
              placeholder: "例如：设备监测接口"
            }, null, 512), [
              [ue, w.value.name]
            ])
          ]),
          t("label", null, [
            U[15] || (U[15] = $("类型", -1)),
            oe(t("select", {
              "onUpdate:modelValue": U[2] || (U[2] = (M) => w.value.kind = M),
              onChange: U[3] || (U[3] = (M) => {
                y.value = "", V.value = null;
              })
            }, [
              (r(!0), m(E, null, W(a(yo), (M) => (r(), m("option", {
                key: M,
                value: M
              }, C(b[M]), 9, ir))), 128))
            ], 544), [
              [Yt, w.value.kind]
            ])
          ])
        ]),
        t("label", null, [
          U[16] || (U[16] = $("数据源 ID", -1)),
          t("input", {
            value: w.value.id,
            readonly: ""
          }, null, 8, sr)
        ]),
        w.value.kind === "static" ? (r(), m("label", rr, [
          U[17] || (U[17] = $("静态 JSON", -1)),
          oe(t("textarea", {
            "onUpdate:modelValue": U[4] || (U[4] = (M) => w.value.valueText = M),
            rows: "8",
            spellcheck: "false"
          }, null, 512), [
            [ue, w.value.valueText]
          ])
        ])) : x("", !0),
        ["http", "websocket"].includes(w.value.kind) ? (r(), m("label", dr, [
          $(C(w.value.kind === "http" ? "接口地址" : "WebSocket 地址"), 1),
          oe(t("input", {
            "onUpdate:modelValue": U[5] || (U[5] = (M) => w.value.url = M),
            placeholder: "https://api.example.com/metrics"
          }, null, 512), [
            [ue, w.value.url]
          ])
        ])) : x("", !0),
        w.value.kind === "http" ? (r(), m(E, { key: 2 }, [
          t("label", null, [
            U[19] || (U[19] = $("请求方法", -1)),
            oe(t("select", {
              "onUpdate:modelValue": U[6] || (U[6] = (M) => w.value.method = M)
            }, [...U[18] || (U[18] = [
              t("option", null, "GET", -1),
              t("option", null, "POST", -1)
            ])], 512), [
              [Yt, w.value.method]
            ])
          ]),
          t("label", null, [
            U[20] || (U[20] = $("请求头 JSON", -1)),
            oe(t("textarea", {
              "onUpdate:modelValue": U[7] || (U[7] = (M) => w.value.headersText = M),
              rows: "3",
              spellcheck: "false"
            }, null, 512), [
              [ue, w.value.headersText]
            ])
          ]),
          w.value.method === "POST" ? (r(), m("label", ur, [
            U[21] || (U[21] = $("请求体", -1)),
            oe(t("textarea", {
              "onUpdate:modelValue": U[8] || (U[8] = (M) => w.value.body = M),
              rows: "3",
              spellcheck: "false"
            }, null, 512), [
              [ue, w.value.body]
            ])
          ])) : x("", !0)
        ], 64)) : x("", !0),
        w.value.kind === "sql" ? (r(), m(E, { key: 3 }, [
          t("label", null, [
            U[22] || (U[22] = $("SQL 查询", -1)),
            oe(t("textarea", {
              "onUpdate:modelValue": U[9] || (U[9] = (M) => w.value.sql = M),
              rows: "4",
              spellcheck: "false"
            }, null, 512), [
              [ue, w.value.sql]
            ])
          ]),
          t("label", null, [
            U[23] || (U[23] = $("参数 JSON 数组", -1)),
            oe(t("textarea", {
              "onUpdate:modelValue": U[10] || (U[10] = (M) => w.value.paramsText = M),
              rows: "2"
            }, null, 512), [
              [ue, w.value.paramsText]
            ])
          ]),
          U[24] || (U[24] = t("small", { class: "hint" }, "需要可用的 SQL 查询后端。", -1))
        ], 64)) : x("", !0),
        ["static", "host"].includes(w.value.kind) ? x("", !0) : (r(), m("div", mr, [
          w.value.kind !== "websocket" ? (r(), m("label", pr, [
            U[25] || (U[25] = $("轮询间隔（ms，0 仅请求一次）", -1)),
            oe(t("input", {
              "onUpdate:modelValue": U[11] || (U[11] = (M) => w.value.interval = M),
              type: "number",
              min: "0"
            }, null, 512), [
              [
                ue,
                w.value.interval,
                void 0,
                { number: !0 }
              ]
            ])
          ])) : x("", !0),
          t("label", null, [
            U[26] || (U[26] = $("超时（ms）", -1)),
            oe(t("input", {
              "onUpdate:modelValue": U[12] || (U[12] = (M) => w.value.timeout = M),
              type: "number",
              min: "500"
            }, null, 512), [
              [
                ue,
                w.value.timeout,
                void 0,
                { number: !0 }
              ]
            ])
          ])
        ])),
        t("label", null, [
          U[27] || (U[27] = $("数据根路径（可选）", -1)),
          oe(t("input", {
            "onUpdate:modelValue": U[13] || (U[13] = (M) => w.value.path = M),
            placeholder: "例如 data.devices"
          }, null, 512), [
            [ue, w.value.path]
          ])
        ]),
        w.value.kind === "host" ? (r(), m("small", vr, "播放器通过 setSourceData(id, payload) 推送数据。")) : x("", !0),
        U[29] || (U[29] = t("small", {
          "v-else-if": "draft.kind === 'http'",
          class: "hint"
        }, "地址和请求内容可使用 {{ 变量名 }}。请勿在项目中保存密钥。", -1)),
        w.value.sampleFields?.length ? (r(), m("div", yr, [
          U[28] || (U[28] = t("strong", null, "识别字段", -1)),
          t("div", cr, [
            (r(!0), m(E, null, W(w.value.sampleFields, (M) => (r(), m("code", { key: M }, C(M), 1))), 128))
          ])
        ])) : x("", !0),
        y.value ? (r(), m("p", fr, C(y.value), 1)) : x("", !0),
        V.value ? (r(), m("p", gr, C(V.value), 1)) : x("", !0)
      ]),
      t("footer", null, [
        t("div", br, [
          w.value.kind !== "host" ? (r(), m("button", {
            key: 0,
            type: "button",
            disabled: J.value,
            onClick: j
          }, [
            u(a(Sn), { size: 14 }),
            $(" " + C(J.value ? "测试中" : "测试连接"), 1)
          ], 8, wr)) : x("", !0),
          t("button", {
            type: "button",
            class: "remove",
            onClick: h
          }, [
            u(a(pt), { size: 14 }),
            $(" " + C(n.isNew ? "取消新增" : "删除"), 1)
          ])
        ]),
        t("button", {
          type: "button",
          class: "primary",
          disabled: J.value,
          onClick: N
        }, [
          u(a(Sl), { size: 15 }),
          U[30] || (U[30] = $(" 保存数据源 ", -1))
        ], 8, kr)
      ])
    ]));
  }
}, xr = /* @__PURE__ */ zn(hr, [["__scopeId", "data-v-1a3e04c7"]]), Cr = { key: 0 }, Vr = {
  key: 0,
  d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18V49H8Z",
  fill: "currentColor",
  opacity: ".1"
}, $r = {
  key: 1,
  fill: "none",
  stroke: "currentColor"
}, Mr = {
  key: 0,
  cx: "60",
  cy: "30",
  r: "13",
  "stroke-width": ".6"
}, Sr = {
  key: 1,
  x: "60",
  y: "34",
  fill: "currentColor",
  stroke: "none",
  "text-anchor": "middle",
  "font-size": "11"
}, jr = { key: 2 }, Ur = ["font-size"], Lr = {
  key: 3,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": ".9"
}, zr = { key: 4 }, Ir = ["transform"], Er = ["width", "opacity"], Pr = {
  key: 5,
  fill: "none",
  stroke: "currentColor"
}, Tr = {
  key: 6,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.6",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, Ar = {
  key: 7,
  fill: "none",
  stroke: "currentColor",
  opacity: ".6"
}, Nr = { key: 8 }, Dr = ["x", "y", "height", "opacity"], Or = {
  __name: "MiniPreview",
  props: { type: String, color: { default: "#448f85" } },
  setup(n) {
    return (D, v) => (r(), m("svg", {
      class: "aw-mini-preview",
      viewBox: "0 0 120 60",
      "aria-hidden": "true",
      style: Se({ color: n.color })
    }, [
      ["line", "area"].includes(n.type) ? (r(), m("g", Cr, [
        v[0] || (v[0] = t("path", {
          d: "M8 47H112M8 29H112M8 11H112",
          stroke: "currentColor",
          opacity: ".08"
        }, null, -1)),
        n.type === "area" ? (r(), m("path", Vr)) : x("", !0),
        v[1] || (v[1] = t("path", {
          d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, null, -1)),
        v[2] || (v[2] = t("path", {
          d: "M8 49L24 41L39 43L55 31L72 35L87 24L112 29",
          fill: "none",
          stroke: "currentColor",
          opacity: ".24",
          "stroke-width": "1.5"
        }, null, -1))
      ])) : ["donut", "pie", "progress", "gauge", "globe"].includes(n.type) ? (r(), m("g", $r, [
        v[3] || (v[3] = t("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          opacity: ".12",
          "stroke-width": "7"
        }, null, -1)),
        v[4] || (v[4] = t("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          "stroke-width": "7",
          "stroke-dasharray": "80 132",
          transform: "rotate(-90 60 30)"
        }, null, -1)),
        n.type === "globe" ? (r(), m("circle", Mr)) : (r(), m("text", Sr, " 78% "))
      ])) : ["number", "clock", "text", "header"].includes(n.type) ? (r(), m("g", jr, [
        t("text", {
          x: "60",
          y: "33",
          "text-anchor": "middle",
          fill: "currentColor",
          "font-size": n.type === "number" ? 23 : 16,
          "font-weight": "500"
        }, C(n.type === "number" ? "36,892" : n.type === "clock" ? "14:32:08" : n.type === "header" ? "智慧 · 未来" : "Aa 标题"), 9, Ur),
        v[5] || (v[5] = t("path", {
          d: "M35 45H85",
          stroke: "currentColor",
          opacity: ".2"
        }, null, -1))
      ])) : ["scene", "model", "map"].includes(n.type) ? (r(), m("g", Lr, [...v[6] || (v[6] = [
        t("path", {
          d: "M10 44L56 18L111 39L64 58Z",
          opacity: ".22"
        }, null, -1),
        t("path", { d: "M27 41V24L40 17L52 23V40L40 47ZM40 17V47M27 24L40 31L52 23M57 37V12L70 5L83 11V35L70 43ZM70 5V43M57 12L70 20L83 11M82 42V30L94 24L104 29V42L94 48ZM94 24V48M82 30L94 36L104 29" }, null, -1)
      ])])) : ["table", "ranking", "hbar"].includes(n.type) ? (r(), m("g", zr, [
        (r(), m(E, null, W([83, 62, 72, 48], (i, c) => t("g", {
          transform: `translate(14 ${9 + c * 12})`
        }, [
          v[7] || (v[7] = t("circle", {
            cx: "0",
            cy: "3",
            r: "2",
            fill: "currentColor",
            opacity: ".3"
          }, null, -1)),
          v[8] || (v[8] = t("rect", {
            x: "9",
            width: "90",
            height: "6",
            rx: "2",
            fill: "currentColor",
            opacity: ".08"
          }, null, -1)),
          t("rect", {
            x: "9",
            width: i,
            height: "6",
            rx: "2",
            fill: "currentColor",
            opacity: 0.6 - c * 0.1
          }, null, 8, Er)
        ], 8, Ir)), 64))
      ])) : n.type === "radar" ? (r(), m("g", Pr, [...v[9] || (v[9] = [
        t("path", {
          d: "M60 5L88 24L77 54H43L32 24ZM60 15L78 27L71 44H49L42 27Z",
          opacity: ".2"
        }, null, -1),
        t("path", {
          d: "M60 9L78 27L72 48L43 51L39 26Z",
          fill: "currentColor",
          "fill-opacity": ".13"
        }, null, -1)
      ])])) : n.type === "scada" ? (r(), m("g", Tr, [...v[10] || (v[10] = [
        io('<rect x="12" y="14" width="22" height="32" rx="3" fill="currentColor" fill-opacity=".14"></rect><path d="M34 30H54M66 30H86"></path><circle cx="60" cy="30" r="8" fill="currentColor" fill-opacity=".16"></circle><path d="M57 26L64 30L57 34Z" fill="currentColor" stroke="none"></path><path d="M86 30V18H102"></path><rect x="96" y="12" width="12" height="12" rx="2" fill="currentColor" fill-opacity=".22"></rect><circle cx="23" cy="23" r="3" fill="currentColor" stroke="none"></circle>', 7)
      ])])) : ["image", "video", "svg"].includes(n.type) ? (r(), m("g", Ar, [...v[11] || (v[11] = [
        t("rect", {
          x: "27",
          y: "8",
          width: "66",
          height: "44",
          rx: "4"
        }, null, -1),
        t("path", { d: "M29 45L48 28L61 39L75 23L91 40" }, null, -1),
        t("circle", {
          cx: "46",
          cy: "19",
          r: "4"
        }, null, -1)
      ])])) : (r(), m("g", Nr, [
        (r(), m(E, null, W([17, 31, 24, 42, 34, 48, 38], (i, c) => t("rect", {
          key: c,
          x: 15 + c * 13,
          y: 54 - i,
          width: "7",
          height: i,
          rx: "2",
          fill: "currentColor",
          opacity: 0.3 + c * 0.08
        }, null, 8, Dr)), 64))
      ]))
    ], 4));
  }
}, Hr = ["fill"], Rr = {
  x: "960",
  y: "76",
  "text-anchor": "middle",
  fill: "currentColor",
  "font-size": "28",
  "letter-spacing": "12"
}, Br = { key: 0 }, Jr = ["x", "y", "width", "height", "rx"], qr = ["x", "y"], Fr = ["x", "y"], Gr = { key: 1 }, Kr = ["x", "y", "width", "height", "rx"], Wr = ["d"], Xr = ["transform"], Zr = ["y", "width", "opacity"], Yr = ["x", "y", "height", "opacity"], Qr = ["transform"], _r = {
  key: 0,
  rx: "370",
  ry: "135",
  fill: "none",
  stroke: "currentColor",
  "stroke-dasharray": "4 15",
  opacity: ".3"
}, ed = {
  key: 1,
  transform: "scale(1 .5) rotate(-30)"
}, td = ["x", "opacity"], nd = { key: 2 }, ld = ["transform"], od = { key: 3 }, ad = { key: 4 }, id = ["x", "y"], sd = ["cx", "cy"], rd = {
  key: 5,
  transform: "rotate(-12)"
}, dd = ["d"], ud = { key: 6 }, md = ["transform"], pd = ["d"], vd = ["d"], yd = {
  __name: "TemplatePreview",
  props: { template: Object },
  setup(n) {
    const D = n, v = G(() => Zt(D.template.id)), i = G(() => En(v.value.theme)), c = G(
      () => v.value.nodes.find((B) => ["scene", "globe", "map"].includes(B.type))
    ), b = [12, 31, 22, 46, 35, 55, 42, 61, 49, 70];
    return (B, w) => (r(), m("svg", {
      viewBox: "0 0 1920 1080",
      class: "aw-template-layout",
      "aria-hidden": "true",
      style: Se({ color: n.template.color })
    }, [
      t("rect", {
        width: "1920",
        height: "1080",
        fill: i.value.bg
      }, null, 8, Hr),
      w[16] || (w[16] = t("path", {
        d: "M0 100H580L650 135H1270L1340 100H1920M0 115H560M1360 115H1920",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "4",
        opacity: ".6"
      }, null, -1)),
      t("text", Rr, C(n.template.en), 1),
      (r(!0), m(E, null, W(v.value.nodes, (y) => (r(), m(E, {
        key: y.id
      }, [
        y.type === "number" ? (r(), m("g", Br, [
          t("rect", {
            x: y.x,
            y: y.y,
            width: y.w,
            height: y.h,
            rx: y.style.radius,
            fill: "currentColor",
            opacity: ".07"
          }, null, 8, Jr),
          t("text", {
            x: y.x + 22,
            y: y.y + 35,
            "font-size": "16",
            fill: "currentColor",
            opacity: ".55"
          }, C(y.props.title), 9, qr),
          t("text", {
            x: y.x + 22,
            y: y.y + 85,
            "font-size": "45",
            fill: "#e6eff1"
          }, C(y.props.value.toLocaleString()), 9, Fr)
        ])) : a(Pn).includes(y.type) || y.type === "table" || y.type === "ranking" ? (r(), m("g", Gr, [
          t("rect", {
            x: y.x,
            y: y.y,
            width: y.w,
            height: y.h,
            rx: y.style.radius,
            fill: "currentColor",
            "fill-opacity": ".06",
            stroke: "currentColor",
            "stroke-opacity": ".22",
            "stroke-width": "2"
          }, null, 8, Kr),
          t("path", {
            d: `M${y.x + 20} ${y.y + 34}H${y.x + y.w * 0.66}`,
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "5"
          }, null, 8, Wr),
          t("g", {
            transform: `translate(${y.x + 25},${y.y + 60}) scale(${(y.w - 50) / 320},${(y.h - 90) / 160})`
          }, [
            ["donut", "gauge", "radar"].includes(y.type) ? (r(), m(E, { key: 0 }, [
              w[0] || (w[0] = t("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                opacity: ".15"
              }, null, -1)),
              w[1] || (w[1] = t("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                "stroke-dasharray": "255 377",
                transform: "rotate(-90 115 80)"
              }, null, -1)),
              w[2] || (w[2] = t("path", {
                d: "M225 40H310M225 80H290M225 120H300",
                stroke: "currentColor",
                "stroke-width": "7",
                opacity: ".45"
              }, null, -1))
            ], 64)) : ["area", "line"].includes(y.type) ? (r(), m(E, { key: 1 }, [
              w[3] || (w[3] = t("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30V160H0Z",
                fill: "currentColor",
                opacity: ".12"
              }, null, -1)),
              w[4] || (w[4] = t("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1))
            ], 64)) : ["hbar", "table", "ranking"].includes(y.type) ? (r(), m(E, { key: 2 }, W([280, 234, 260, 198], (V, J) => t("rect", {
              x: "0",
              y: J * 37,
              width: V,
              height: "11",
              rx: "3",
              fill: "currentColor",
              opacity: 0.65 - J * 0.1
            }, null, 8, Zr)), 64)) : (r(), m(E, { key: 3 }, W(b, (V, J) => t("rect", {
              x: J * 32,
              y: 160 - V * 2,
              width: "19",
              height: V * 2,
              fill: "currentColor",
              opacity: 0.4 + J * 0.05
            }, null, 8, Yr)), 64))
          ], 8, Xr)
        ])) : x("", !0)
      ], 64))), 128)),
      c.value ? (r(), m("g", {
        key: 0,
        transform: `translate(${c.value.x + c.value.w * 0.5},${c.value.y + c.value.h * 0.59}) scale(${c.value.w / 850})`
      }, [
        n.template.id === "campus" ? (r(), m("ellipse", _r)) : x("", !0),
        w[15] || (w[15] = t("g", {
          transform: "scale(1 .46) rotate(-30)",
          fill: "none",
          stroke: "currentColor",
          "stroke-opacity": ".25",
          "stroke-width": "2"
        }, [
          t("rect", {
            x: "-270",
            y: "-200",
            width: "540",
            height: "400"
          }),
          t("path", { d: "M-270 -100H270M-270 0H270M-270 100H270M-150 -200V200M0 -200V200M150 -200V200" })
        ], -1)),
        n.template.id === "agriculture" ? (r(), m("g", ed, [
          (r(), m(E, null, W(5, (y) => t("rect", {
            x: -245 + (y - 1) * 70,
            y: "-160",
            width: "52",
            height: "330",
            rx: "6",
            fill: "currentColor",
            opacity: 0.16 + y * 0.05
          }, null, 8, td)), 64)),
          w[5] || (w[5] = t("rect", {
            x: "140",
            y: "-160",
            width: "100",
            height: "330",
            fill: "#75cbc5",
            opacity: ".3"
          }, null, -1))
        ])) : n.template.id === "industry" ? (r(), m("g", nd, [
          (r(), m(E, null, W(6, (y) => t("g", {
            transform: `translate(${y % 3 * 150 - 180},${Math.floor(y / 3) * 65 - 60})`
          }, [...w[6] || (w[6] = [
            t("path", {
              d: "M0 30V-20L30-45L60-20V30L30 50Z",
              fill: "#2b3035",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, -1),
            t("path", {
              d: "M30 15V-35L55-55L80-40",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "8"
            }, null, -1)
          ])], 8, ld)), 64))
        ])) : n.template.id === "regions" ? (r(), m("g", od, [...w[7] || (w[7] = [
          t("path", {
            d: "M-310 -38L-265 -110L-196 -98L-158 -145L-96 -126L-30 -148L10 -105L96 -98L138 -158L213 -180L240 -124L320 -93L254 -32L279 20L218 67L194 132L116 145L89 100L24 118L-35 72L-124 82L-181 32L-245 40Z",
            fill: "#327cad",
            stroke: "currentColor",
            "stroke-width": "4"
          }, null, -1),
          t("path", {
            d: "M-155 -120L-124 82M-30 -148L-35 72M96 -98L89 100M194 -90L194 132M-260 -30H260M-200 30H230",
            fill: "none",
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "2"
          }, null, -1)
        ])])) : n.template.id === "gis" ? (r(), m("g", ad, [
          w[8] || (w[8] = t("rect", {
            x: "-355",
            y: "-200",
            width: "710",
            height: "400",
            fill: "#183c36"
          }, null, -1)),
          w[9] || (w[9] = t("path", {
            d: "M-355 100L355 -110M-200 -200L50 200M-355 -100L355 80",
            stroke: "#77ac8e",
            opacity: ".35",
            "stroke-width": "14"
          }, null, -1)),
          (r(), m(E, null, W(6, (y) => t("rect", {
            x: y % 3 * 180 - 290,
            y: Math.floor(y / 3) * 150 - 160,
            width: "120",
            height: "100",
            fill: "#358277",
            stroke: "currentColor",
            "stroke-dasharray": "8 6",
            "stroke-width": "3"
          }, null, 8, id)), 64)),
          (r(), m(E, null, W(3, (y) => t("circle", {
            cx: y * 170 - 340,
            cy: y % 2 ? 30 : -100,
            r: "10",
            fill: "currentColor"
          }, null, 8, sd)), 64))
        ])) : n.template.id === "machine" ? (r(), m("g", rd, [
          w[10] || (w[10] = t("path", {
            d: "M-360 0H340",
            stroke: "currentColor",
            "stroke-width": "30"
          }, null, -1)),
          w[11] || (w[11] = t("rect", {
            x: "-120",
            y: "-100",
            width: "150",
            height: "200",
            rx: "28",
            fill: "#263850",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          w[12] || (w[12] = t("rect", {
            x: "125",
            y: "-78",
            width: "190",
            height: "156",
            rx: "20",
            fill: "#384f69",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          (r(), m(E, null, W(12, (y) => t("path", {
            d: `M${130 + y * 14} -72V72`,
            stroke: "currentColor",
            opacity: ".65",
            "stroke-width": "3"
          }, null, 8, dd)), 64)),
          w[13] || (w[13] = t("ellipse", {
            cx: "-260",
            cy: "0",
            rx: "20",
            ry: "80",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "8"
          }, null, -1)),
          w[14] || (w[14] = t("path", {
            d: "M-280 -160V160M-310 0L-200 120M-300 10L-210 -130",
            stroke: "currentColor",
            "stroke-width": "18",
            opacity: ".4"
          }, null, -1))
        ])) : (r(), m("g", ud, [
          (r(!0), m(E, null, W(n.template.id === "city" ? 20 : 6, (y) => (r(), m("g", {
            transform: `translate(${y % 5 * 110 - 220},${Math.floor(y / 5) * 45 - 70})`
          }, [
            t("path", {
              d: `M0 30V${-b[y % 10]}L30 ${-b[y % 10] - 15}L60 ${-b[y % 10]}V30L30 45Z`,
              fill: "#142b45",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, 8, pd),
            t("path", {
              d: `M30 ${-b[y % 10] - 15}V45M0 ${-b[y % 10]}L30 ${-b[y % 10] + 15}L60 ${-b[y % 10]}`,
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              opacity: ".6"
            }, null, 8, vd)
          ], 8, md))), 256))
        ]))
      ], 8, Qr)) : x("", !0)
    ], 4));
  }
}, zt = "https://shanghai-city-observatory.brainy-pony-0848.chatgpt.site", Ft = "https://yinweinidongle.github.io";
async function Y1(n, D = {}) {
  const v = Wt(), i = window.open(zt + "/?assistant=1&bridge=" + v, "_blank");
  if (!i) throw Error("请允许打开完整服务版窗口后重试");
  const c = (await Promise.all(n.assets.map((b) => xn("assets", b.id)))).filter(
    (b) => b?.blob
  );
  if (c.reduce((b, B) => b + B.blob.size, 0) > 100 * 1024 * 1024)
    throw Error("本机素材超过 100 MB，请导出项目包后在完整服务版导入");
  return new Promise((b, B) => {
    const w = setTimeout(() => {
      window.removeEventListener("message", y), B(Error("服务版已打开；未自动接收时可导入项目包"));
    }, 45e3);
    function y(V) {
      V.source !== i || V.origin !== zt || V.data?.nonce !== v || (V.data.type === "astra:agent-ready" && i.postMessage(
        {
          type: "astra:agent-project",
          nonce: v,
          project: Xt(n),
          assets: c,
          intent: D
        },
        zt
      ), V.data.type === "astra:agent-received" && (clearTimeout(w), window.removeEventListener("message", y), b()));
    }
    window.addEventListener("message", y), i.postMessage({ type: "astra:agent-ping", nonce: v }, zt);
  });
}
function cd(n, D) {
  const v = new URLSearchParams(location.search).get("bridge");
  if (!v || !window.opener || location.origin !== zt) return () => {
  };
  let i = !1;
  async function c(b) {
    if (!(b.source !== window.opener || b.origin !== Ft || b.data?.nonce !== v)) {
      if (b.data.type === "astra:agent-ping") {
        window.opener.postMessage({ type: "astra:agent-ready", nonce: v }, Ft);
        return;
      }
      if (!(b.data.type !== "astra:agent-project" || i)) {
        i = !0;
        try {
          const B = Re(b.data.project), w = Array.isArray(b.data.assets) ? b.data.assets : [];
          if (w.length > 500 || w.reduce((y, V) => y + (V.blob?.size || 0), 0) > 100 * 1024 * 1024)
            throw Error("素材传输过大");
          for (const y of w)
            y.blob instanceof Blob && B.assets.some((V) => V.id === y.id) && await $l("assets", y);
          b.data.intent && typeof b.data.intent.prompt == "string" && sessionStorage.setItem(
            "astra:agent-intent",
            JSON.stringify({
              prompt: b.data.intent.prompt.slice(0, 3e3),
              mode: b.data.intent.mode,
              scope: b.data.intent.scope
            })
          ), await n(B), window.dispatchEvent(new Event("astra:agent-intent")), window.opener.postMessage({ type: "astra:agent-received", nonce: v }, Ft), history.replaceState({}, "", location.pathname + "?assistant=1");
        } catch (B) {
          D(B.message);
        }
      }
    }
  }
  return window.addEventListener("message", c), window.opener.postMessage({ type: "astra:agent-ready", nonce: v }, Ft), () => window.removeEventListener("message", c);
}
const fd = ["data-ui-theme"], gd = { class: "aw-topbar" }, bd = ["href"], wd = { class: "aw-workspace-breadcrumb" }, kd = { class: "aw-top-actions" }, hd = { class: "aw-save-status" }, xd = ["title"], Cd = { class: "aw-workspace" }, Vd = {
  class: "aw-rail",
  "aria-label": "工作区导航"
}, $d = ["disabled", "aria-label", "aria-pressed", "aria-expanded", "onClick"], Md = {
  id: "aw-library-panel",
  class: "aw-library",
  "aria-label": "资源面板"
}, Sd = { class: "aw-library-heading" }, jd = ["disabled"], Ud = { class: "aw-search" }, Ld = { class: "aw-component-categories" }, zd = ["onClick"], Id = { class: "aw-component-list" }, Ed = ["title", "onDragstart", "onClick"], Pd = {
  key: 0,
  class: "aw-empty-state"
}, Td = { class: "aw-template-list" }, Ad = ["aria-label", "onClick"], Nd = { key: 0 }, Dd = { class: "aw-template-actions" }, Od = ["href"], Hd = ["onClick"], Rd = { class: "aw-layer-list" }, Bd = ["onDragstart", "onDragover", "onDragleave", "onDrop"], Jd = ["onClick", "onDblclick"], qd = ["onKeydown", "onBlur"], Fd = { key: 1 }, Gd = ["aria-label", "onClick"], Kd = ["aria-label", "onClick"], Wd = {
  key: 0,
  class: "aw-empty-state"
}, Xd = ["disabled"], Zd = { class: "aw-asset-list" }, Yd = ["aria-label", "onClick"], Qd = ["src", "alt"], _d = ["title"], eu = ["aria-label", "onClick"], tu = ["onClick"], nu = { class: "aw-project-list" }, lu = ["onClick"], ou = { class: "aw-item-actions" }, au = ["aria-label", "onClick"], iu = ["aria-label", "onClick"], su = {
  key: 0,
  class: "aw-cloud-project-list"
}, ru = ["onClick"], du = { class: "aw-project-import" }, uu = { class: "aw-history-actions" }, mu = { class: "aw-snapshot-create" }, pu = ["onKeydown"], vu = ["disabled", "title"], yu = { class: "aw-version-list" }, cu = ["onKeydown", "onBlur"], fu = { key: 1 }, gu = { class: "aw-snapshot-actions" }, bu = ["onClick"], wu = ["aria-label", "onClick"], ku = ["aria-label", "onClick"], hu = {
  key: 0,
  class: "aw-empty-state"
}, xu = ["disabled"], Cu = { class: "aw-source-list" }, Vu = ["onClick"], $u = { class: "aw-source-item-meta" }, Mu = {
  key: 0,
  class: "aw-source-unsaved"
}, Su = {
  key: 0,
  class: "aw-empty-state"
}, ju = {
  key: 0,
  class: "aw-source-drawer-layer"
}, Uu = { class: "aw-main" }, Lu = { class: "aw-document-bar" }, zu = { class: "aw-doc-wrap" }, Iu = ["aria-expanded"], Eu = {
  key: 0,
  class: "aw-popup-menu"
}, Pu = ["disabled"], Tu = {
  class: "aw-panel-tools",
  role: "group",
  "aria-label": "面板布局"
}, Au = ["title", "aria-expanded"], Nu = ["aria-label", "title", "aria-pressed"], Du = ["title", "aria-expanded", "aria-controls"], Ou = ["disabled"], Hu = ["disabled"], Ru = {
  key: 0,
  class: "aw-more-wrap"
}, Bu = {
  key: 0,
  class: "aw-popup-menu"
}, Ju = ["disabled"], qu = ["href"], Fu = {
  class: "aw-edit-toolbar",
  role: "toolbar",
  "aria-label": "画布编辑工具"
}, Gu = ["aria-pressed", "title"], Ku = ["aria-pressed", "title"], Wu = { class: "aw-align-wrap" }, Xu = ["disabled", "aria-expanded"], Zu = {
  key: 0,
  class: "aw-popup-menu align-menu"
}, Yu = ["aria-label", "title", "onClick"], Qu = ["disabled"], _u = ["disabled"], e1 = ["disabled"], t1 = ["disabled"], n1 = ["disabled"], l1 = ["disabled"], o1 = ["disabled"], a1 = ["disabled"], i1 = {
  key: 0,
  class: "aw-agent-draft-bar"
}, s1 = ["title", "aria-label"], r1 = ["title", "aria-expanded"], d1 = {
  key: 1,
  class: "aw-workbench-loading"
}, u1 = ["aria-label", "title", "aria-expanded"], m1 = ["aria-label", "title", "aria-expanded", "aria-controls"], p1 = {
  key: 0,
  class: "aw-panel-task-dot"
}, v1 = { class: "aw-statusbar" }, y1 = {
  key: 0,
  class: "aw-toast-message",
  role: "status"
}, c1 = {
  class: "aw-dialog aw-preview-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "大屏实时预览"
}, f1 = {
  class: "aw-dialog aw-publish-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "发布大屏"
}, g1 = ["disabled"], b1 = { class: "aw-publish-body" }, w1 = { class: "aw-publish-summary" }, k1 = { class: "aw-access-modes" }, h1 = ["onClick"], x1 = {
  key: 0,
  class: "aw-publish-password"
}, C1 = { class: "aw-publish-note" }, V1 = {
  key: 1,
  class: "aw-signin-note"
}, $1 = ["href"], M1 = {
  key: 2,
  class: "aw-form-error"
}, S1 = ["disabled"], j1 = { class: "aw-publish-success" }, U1 = { class: "aw-share-link" }, L1 = ["value"], z1 = {
  key: 0,
  class: "aw-field-note"
}, I1 = ["href"], E1 = {
  class: "aw-dialog aw-help-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "快速上手"
}, P1 = { class: "aw-help-links" }, T1 = ["href"], A1 = ["href"], N1 = ["href"], D1 = ["href"], O1 = ["href"], H1 = {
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
  setup(n, { expose: D, emit: v }) {
    const i = n, c = v, b = Mo({
      storage: i.storage || void 0,
      request: i.request || void 0,
      transformResponse: i.transformResponse || void 0,
      assetBaseUrl: i.assetBaseUrl || void 0,
      registry: i.registry || void 0,
      components: i.components || void 0,
      resolveComponent: i.resolveComponent || void 0,
      features: i.features || void 0,
      uiTheme: i.uiTheme || void 0,
      onAction: (p) => c("widget-action", p)
    }), B = z(Io(i.uiTheme || b.uiTheme || al));
    function w() {
      B.value = al;
    }
    const y = G(() => ({
      ...i.embedded ? So : {
        ...jo,
        ai: Le,
        publish: Le
      },
      ...b.features || {},
      ...i.features || {}
    })), V = z(), J = jt(() => import("./AgentPanel-Bp6U18b2.js"));
    let q = {};
    try {
      q = JSON.parse(localStorage.getItem("astra:workbench-panels") || "{}") || {};
    } catch {
    }
    const N = !i.embedded && y.value.ai && new URLSearchParams(location.search).get("assistant") === "1", h = z(
      typeof q.left == "boolean" ? q.left : window.innerWidth > 800
    ), j = z(
      N || (typeof q.right == "boolean" ? q.right : window.innerWidth > 980)
    ), X = z(
      y.value.ai && (N || q.panel === "agent") ? "agent" : "inspector"
    ), U = G(() => j.value && X.value === "agent"), M = G(() => j.value && X.value === "inspector"), me = G(() => !h.value && !j.value), H = z(U.value), ce = z(M.value), fe = z(!1), ne = so(null), ie = z(!0);
    let je = () => {
    }, ge = {
      left: typeof q.restore?.left == "boolean" ? q.restore.left : !0,
      right: typeof q.restore?.right == "boolean" ? q.restore.right : window.innerWidth > 980
    };
    function Ze() {
      y.value.ai && (H.value = !0, X.value = "agent", j.value = !0, window.innerWidth <= 800 && (h.value = !1));
    }
    function Ce() {
      j.value = !1;
    }
    function Y() {
      h.value = !h.value, h.value && window.innerWidth <= 800 && (j.value = !1);
    }
    function de() {
      j.value = !j.value, j.value && window.innerWidth <= 800 && (h.value = !1);
    }
    function ot() {
      M.value ? Ce() : (X.value = "inspector", j.value = !0, window.innerWidth <= 800 && (h.value = !1));
    }
    function Ye() {
      me.value ? (h.value = ge.left, j.value = ge.right, !h.value && !j.value && (h.value = !0), window.innerWidth <= 800 && j.value && (h.value = !1)) : (ge = { left: h.value, right: j.value }, h.value = !1, j.value = !1);
    }
    Ie(U, (p) => {
      p && (H.value = !0);
    }), Ie(M, (p) => {
      p && (ce.value = !0);
    }), Ie([h, j, X], ([p, o, s]) => {
      try {
        localStorage.setItem(
          "astra:workbench-panels",
          JSON.stringify({ left: p, right: o, panel: s, restore: ge })
        );
      } catch {
      }
    });
    function qe(p) {
      ne.value = p?.project || null, p && (ie.value = !0);
    }
    async function at(p) {
      await Lt(), await d.commitAgentDraft(p.project, p.baseRevision), ne.value = null, d.notify("智能设计已应用，可整体撤销并继续手动编辑");
    }
    async function be(p) {
      if (await Lt(), p !== P.value) throw Error("当前作品已有后续修改，请使用顶部撤销");
      d.undo(), ne.value = null, await Lt(), d.notify("已撤销本轮，上一版本完整保留");
    }
    const Te = jt(() => import("./Studio-CBq5M9Ch.js")), we = z(""), Ue = z(null), Be = z(!1), Fe = jt(() => import("./CodeEditor-DgEN6ril.js")), Qe = z(""), _e = G(
      () => Q.value ? ["scene", "model", "globe", "custom"].includes(Q.value.type) ? Q.value : null : f.value.nodes.find((p) => ["scene", "model", "globe", "custom"].includes(p.type))
    ), Je = G(
      () => f.value.nodes.find((p) => p.id === Qe.value)
    );
    function et(p = _e.value) {
      if (p) {
        if (p.locked) {
          d.notify("请先解锁组件再编辑代码");
          return;
        }
        Qe.value = p.id, ee.value = "code";
      }
    }
    async function T(p) {
      const o = Je.value;
      o && (o.props.codeWorkspace = p, d.record(), await d.save(), ee.value = null, d.notify("代码已应用，可整体撤销并继续编辑"));
    }
    const e = jt(() => import("./SceneEditor-Dd7UYcYW.js")), l = z(""), R = jt(() => import("./ScadaEditorModal-krgqKX5v.js")), F = z("");
    let L = i.project ? JSON.stringify(i.project) : "";
    const d = ja({
      storage: b.storage,
      registry: b.registry,
      initialProject: i.project,
      autoHydrate: !i.project,
      onSave: (p) => {
        L = JSON.stringify(p), c("save", p);
      },
      onChange: (p) => {
        L = JSON.stringify(p), c("change", p), c("update:project", p);
      }
    });
    Ie(
      () => i.project,
      (p) => {
        if (!p) return;
        const o = JSON.stringify(p);
        o !== L && (L = o, d.setProject(p, { savePrevious: !1 }));
      }
    );
    const {
      project: f,
      selectedIds: K,
      selection: Q,
      selected: pe,
      ready: te,
      playing: ae,
      assetUrls: le,
      libraryAssets: ke,
      projects: he,
      snapshots: Ee,
      saveStatus: it,
      toast: Pe,
      canUndo: k,
      canRedo: S,
      revision: P
    } = d, O = G(
      () => Q.value ? ["scene", "model"].includes(Q.value.type) ? Q.value : null : f.value.nodes.find((p) => ["scene", "model"].includes(p.type))
    ), _ = G(
      () => f.value.nodes.find((p) => p.id === l.value)
    );
    function re(p = O.value) {
      p && (l.value = p.id, ee.value = "scene");
    }
    async function st(p) {
      const o = _.value;
      o && (Object.assign(o.props, p), K.value = [o.id], d.record(), await d.save(), ee.value = null, d.notify("场景已更新，原场景与大屏布局已保留"));
    }
    const Tn = G(
      () => Q.value ? Q.value.type === "scada" ? Q.value : null : f.value.nodes.find((p) => p.type === "scada")
    ), Qt = G(
      () => f.value.nodes.find((p) => p.id === F.value)
    );
    function An(p = Tn.value) {
      p && (F.value = p.id, ee.value = "scada");
    }
    async function Nn(p, o = !0) {
      const s = Qt.value;
      s && (Object.assign(s.props, p), K.value = [s.id], d.record(), await d.save(), o && (ee.value = null, d.notify("组态已更新，大屏布局已保留")));
    }
    const _t = G(
      () => f.value.nodes.find((p) => p.id === we.value)
    );
    function en(p = Q.value?.type === "header" ? Q.value : f.value.nodes.find((s) => s.type === "header"), o = null) {
      we.value = p?.id || "", Ue.value = JSON.parse(
        JSON.stringify(
          o || Cl(p || { props: {}, style: {} }, St.value)
        )
      ), ee.value = "header";
    }
    function zl(p) {
      const o = d.raw(), s = o.nodes.find((I) => I.id === we.value);
      if (s) s.props.headerConfig = p;
      else {
        const I = hn("header", { x: 0, y: 0, w: o.width });
        I.props.headerConfig = p, o.nodes.push(I);
      }
      return o;
    }
    async function Il(p) {
      if (!Be.value) {
        Be.value = !0;
        try {
          const o = _t.value || hn("header", { x: 0, y: 0, w: f.value.width });
          Kt(o, p), _t.value || f.value.nodes.push(o), K.value = [o.id], d.record(), await d.save(), ee.value = null, d.notify(
            it.value === "保存失败，请导出备份" ? "Header 已应用，本机保存失败，请导出配置备份" : "Header 已应用，背景、光轨与文字配置已完整保存"
          );
        } catch (o) {
          d.notify(o.message);
        } finally {
          Be.value = !1;
        }
      }
    }
    const se = z(
      !i.embedded && new URLSearchParams(location.search).get("panel") === "templates" ? "templates" : "components"
    ), xt = z("全部"), Ct = z(""), De = z(), tn = z(), nn = z(), ee = z(null), Ge = z(!1), tt = z(!1), Oe = z(!1), Ve = z(null), Tt = z(""), rt = z(""), vt = z(""), yt = z(""), At = z(""), ct = z(""), Nt = z(""), Vt = z(null), Dt = z([]), ln = z([]), xe = z(!1), nt = z("public"), $t = z(""), ft = z(""), dt = z("");
    z(!1);
    let on = null, Dn = null, ut = null;
    const Ot = /* @__PURE__ */ new Map(), On = G(
      () => [
        { id: "components", name: "组件", icon: fn, enabled: !0 },
        {
          id: "templates",
          name: "模板",
          icon: sa,
          enabled: y.value.templates
        },
        { id: "layers", name: "图层", icon: ia, enabled: !0 },
        { id: "assets", name: "素材", icon: oa, enabled: !0 },
        { id: "projects", name: "项目", icon: pl, enabled: y.value.projects },
        { id: "history", name: "历史", icon: bn, enabled: y.value.snapshots },
        { id: "sources", name: "数据源", icon: ht, enabled: !0 }
      ].filter((p) => p.enabled)
    ), an = G(() => Uo(b.registry)), El = G(() => {
      const p = ["全部", "基础", "图表", "空间", "组态", "信息", "装饰", "媒体"], o = [
        ...new Set(an.value.map((s) => s.category).filter((s) => s && !p.includes(s)))
      ];
      return [...p, ...o];
    }), Hn = G(
      () => an.value.filter(
        (p) => (xt.value === "全部" || p.category === xt.value) && (p.name + p.description).includes(Ct.value)
      )
    ), Rn = G(
      () => (f.value.dataSources || []).filter((p) => p.kind !== "static").length
    ), Pl = G(() => fo(f.value)), Tl = {
      static: "静态 JSON",
      http: "HTTP",
      websocket: "WebSocket",
      sql: "SQL",
      host: "宿主推送"
    }, Ke = z(""), $e = z(null), sn = G(() => {
      const p = f.value.dataSources || [];
      return $e.value ? [...p, $e.value] : p;
    }), Bn = G(() => Ke.value ? $e.value?.id === Ke.value ? $e.value : (f.value.dataSources || []).find((p) => p.id === Ke.value) || null : null), Al = G(
      () => !!$e.value && $e.value.id === Ke.value
    ), Nl = G(
      () => se.value === "sources" && h.value && !!Bn.value && !i.readonly && !ne.value
    );
    function Mt() {
      Ke.value = "", $e.value = null;
    }
    function Dl(p) {
      $e.value && $e.value.id !== p && ($e.value = null), Ke.value = p;
    }
    function rn() {
      i.readonly || ne.value || ($e.value || ($e.value = Vl("http", "source_" + Wt())), Ke.value = $e.value.id);
    }
    async function Ol() {
      i.readonly || ne.value || (await Ht("sources"), !(f.value.dataSources || []).length && !$e.value && rn());
    }
    async function Jn(p) {
      f.value.dataSources = p, d.record("更新数据源"), await d.save();
    }
    async function Hl(p) {
      const o = [...f.value.dataSources || []], s = o.findIndex((I) => I.id === p.id);
      s >= 0 ? o[s] = p : o.push(p), $e.value?.id === p.id && ($e.value = null), Ke.value = p.id, await Jn(o), d.notify("数据源已保存");
    }
    async function Rl(p) {
      if ($e.value?.id === p) {
        Mt();
        return;
      }
      const o = (f.value.dataSources || []).filter((s) => s.id !== p);
      Mt(), await Jn(o), d.notify("数据源已删除");
    }
    Ie(
      [() => se.value, () => h.value, () => f.value?.id],
      ([p, o]) => {
        (p !== "sources" || !o) && Mt();
      }
    ), G(() => Bt.find((p) => p.id === f.value.templateId));
    const St = G(() => En(f.value.theme)), dn = G(() => f.value.nodes.length), Bl = G(() => an.value.length), gt = G(() => !!Vt.value?.user);
    async function Jl() {
      if (Le)
        try {
          const p = await fetch(lt("/api/session"));
          p.ok && (Vt.value = await p.json());
        } catch {
        }
    }
    async function ql(p) {
      try {
        const o = await fetch(lt("/api/projects/" + p)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await d.setProject(s.project);
      } catch (o) {
        d.notify(o.message);
      }
    }
    async function Ht(p, o = !1) {
      if (o && se.value === p && h.value) {
        h.value = !1;
        return;
      }
      if (se.value !== p && (Ct.value = ""), se.value = p, h.value = !0, window.innerWidth <= 800 && (j.value = !1), p === "projects" && (await d.save(), he.value = (await b.storage.listProjects().catch(() => [])).sort(
        (s, I) => (I.updatedAt || 0) - (s.updatedAt || 0)
      ), gt.value))
        try {
          const s = await fetch(lt("/api/projects"));
          s.ok && (ln.value = await s.json());
        } catch {
        }
      if (p === "history" && gt.value)
        try {
          const s = await fetch(lt("/api/versions?projectId=" + f.value.id));
          s.ok && (Dt.value = await s.json());
        } catch {
        }
    }
    function un(p, o) {
      return d.add(p, o);
    }
    function Fl(p, o) {
      p.dataTransfer.setData("astra/component", o.type), p.dataTransfer.effectAllowed = "copy";
    }
    function Gl(p) {
      p.visible = !p.visible, d.record();
    }
    function qn(p) {
      p.locked = !p.locked, p.locked && (K.value = K.value.filter((o) => o !== p.id)), d.record();
    }
    function Kl(p) {
      return le.value[p.id] ? le.value[p.id] : (!Ot.has(p.id) && p.blob && Ot.set(p.id, URL.createObjectURL(p.blob)), Ot.get(p.id) || p.url || "");
    }
    async function Wl(p) {
      const o = [...p.target.files];
      if (p.target.value = "", !!o.length) {
        xe.value = !0;
        try {
          await d.addAssets(o);
        } catch (s) {
          d.notify(s.message);
        } finally {
          xe.value = !1;
        }
      }
    }
    async function Xl(p) {
      const o = p.target.files?.[0];
      if (p.target.value = "", !!o)
        try {
          if (o.name.endsWith(".zip"))
            await d.setProject(await Ua(o)), ke.value = await b.storage.listAssets().catch(() => []);
          else {
            if (o.size > 8 * 1024 * 1024) throw Error("配置文件最大 8 MB");
            await d.setProject(Re(JSON.parse(await o.text()), { registry: b.registry }));
          }
          d.notify("项目已恢复，可继续设计");
        } catch (s) {
          d.notify(s.message);
        }
    }
    function Fn() {
      const p = Xt(d.raw());
      jn(
        new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }),
        p.name + ".astra.json"
      ), tt.value = !1, d.notify("项目配置已导出");
    }
    async function Gn() {
      xe.value = !0;
      try {
        const p = Xt(d.raw()), o = [
          { name: "screen.astra.json", content: JSON.stringify(p, null, 2) },
          {
            name: "README.md",
            content: `# Astra 大屏项目

在 Astra Studio 中导入 screen.astra.json。也可以直接导入整个 .astra.zip 项目包，素材会自动恢复。

预览入口：` + location.origin + Ne("/") + `

该包包含可编辑布局、样式、数据源和交互配置；HTTP/SQL/WebSocket 仍需要相应数据服务。私有请求头未导出。
`
          }
        ];
        for (const s of p.assets) {
          const I = ke.value.find((We) => We.id === s.id), ve = I?.blob ? I : await xn("assets", s.id).catch(() => null);
          ve?.blob && o.push({
            name: "assets/" + s.id + "-" + s.name.replace(/[^\w.\u4e00-\u9fff-]/g, "_"),
            content: new Uint8Array(await ve.blob.arrayBuffer())
          });
        }
        jn(Ul(o), p.name + ".astra.zip"), d.notify("可编辑项目与素材已打包");
      } catch (p) {
        d.notify(p.message);
      } finally {
        xe.value = !1, tt.value = !1;
      }
    }
    async function Rt() {
      await d.snapshot(Tt.value), Tt.value = "";
    }
    function Kn() {
      ut && (clearTimeout(ut), ut = null, d.record("微调组件位置"));
    }
    function Wn() {
      Ge.value = !1, tt.value = !1, Oe.value = !1, Ve.value = null;
    }
    function Xn(p) {
      const o = p.target;
      o?.closest?.(".aw-more-wrap") || (tt.value = !1), o?.closest?.(".aw-align-wrap") || (Ge.value = !1), o?.closest?.(".aw-doc-wrap") || (Oe.value = !1), o?.closest?.(".aw-context-menu") || (Ve.value = null);
    }
    function Zl(p) {
      Wn();
      const o = Math.max(12, window.innerWidth - 190), s = Math.max(12, window.innerHeight - 280);
      Ve.value = {
        x: Math.min(p.x, o),
        y: Math.min(p.y, s)
      };
    }
    async function mn() {
      await d.save(), window.open(
        Ne("/player?local=" + encodeURIComponent(f.value.id)),
        "_blank",
        "noopener"
      );
    }
    function Yl(p) {
      yt.value = p.id, At.value = p.name;
    }
    function Zn(p) {
      if (yt.value !== p.id) return;
      const o = At.value.trim().slice(0, 60);
      yt.value = "", o && o !== p.name && (p.name = o, d.record("重命名组件"));
    }
    function Ql(p) {
      rt.value && rt.value !== p.id && d.moveLayer(rt.value, p.id), rt.value = "", vt.value = "";
    }
    function _l(p) {
      ct.value = p.id, Nt.value = p.name;
    }
    async function Yn(p) {
      if (ct.value !== p.id) return;
      const o = Nt.value.trim();
      ct.value = "", o && o !== p.name && await d.renameSnapshot(p.id, o);
    }
    async function eo() {
      if (!gt.value) {
        ee.value = "publish";
        return;
      }
      xe.value = !0;
      try {
        const p = await fetch(lt("/api/versions"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: d.raw(),
            name: "云端快照 " + (/* @__PURE__ */ new Date()).toLocaleString("zh-CN")
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        Dt.value.unshift(o), d.notify("云端快照已保存");
      } catch (p) {
        d.notify(p.message);
      } finally {
        xe.value = !1;
      }
    }
    async function to(p) {
      try {
        const o = await fetch(lt("/api/versions/" + p.id)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await d.restoreSnapshot({ project: s.project });
      } catch (o) {
        d.notify(o.message);
      }
    }
    async function no() {
      if (dt.value = "", !gt.value) {
        dt.value = "请先登录，发布记录与素材会保存在你的账号下。";
        return;
      }
      if (nt.value === "password" && $t.value.length < 6) {
        dt.value = "查看密码至少 6 位";
        return;
      }
      xe.value = !0;
      try {
        await d.save();
        for (const s of f.value.assets) {
          if (s.cloud) continue;
          const I = await xn("assets", s.id);
          if (I?.blob) {
            const ve = new FormData();
            ve.set("file", I.blob, s.name), ve.set("id", s.id), ve.set("projectId", f.value.id);
            const We = await fetch(lt("/api/assets"), { method: "POST", body: ve }), Ae = await We.json();
            if (!We.ok) throw Error(Ae.error);
            s.cloud = !0, s.url = Ae.url;
          }
        }
        const p = await fetch(lt("/api/publish"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: Xt(d.raw()),
            mode: nt.value,
            password: nt.value === "password" ? $t.value : void 0
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        ft.value = o.url, $t.value = "", d.notify("大屏已发布，历史版本已自动保存");
      } catch (p) {
        dt.value = p.message || "发布失败，请重试";
      } finally {
        xe.value = !1;
      }
    }
    async function lo() {
      try {
        await Lo(ft.value), d.notify("分享链接已复制");
      } catch {
        d.notify("请选中链接复制");
      }
    }
    function oo() {
      c("preview", d.raw()), ee.value = "preview";
    }
    function ao() {
      y.value.publish && (c("publish", d.raw()), ee.value = "publish", ft.value = "", dt.value = "");
    }
    function Qn(p) {
      if (i.embedded && V.value && document.activeElement && document.activeElement !== document.body && !V.value.contains(document.activeElement) || ee.value === "header") return;
      if (ne.value && ie.value && !/INPUT|TEXTAREA|SELECT/.test(p.target.tagName)) {
        (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "s" && (p.preventDefault(), d.notify("当前为智能草稿，点击应用后保存到项目"));
        return;
      }
      if (p.key === "Escape") {
        ee.value = null, Mt(), Wn(), yt.value = "", ct.value = "";
        return;
      }
      if (ee.value) {
        if (p.key === "Tab") {
          const I = document.querySelector(".aw-dialog"), ve = [
            ...I?.querySelectorAll(
              'button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]'
            ) || []
          ];
          p.shiftKey && document.activeElement === ve[0] ? (p.preventDefault(), ve.at(-1)?.focus()) : !p.shiftKey && document.activeElement === ve.at(-1) && (p.preventDefault(), ve[0]?.focus());
        }
        return;
      }
      if (/INPUT|TEXTAREA|SELECT/.test(p.target.tagName) || p.target.isContentEditable) return;
      const o = p.metaKey || p.ctrlKey, s = p.key.toLowerCase();
      if (o && s === "z")
        p.preventDefault(), Kn(), p.shiftKey ? d.redo() : d.undo();
      else if (o && s === "y")
        p.preventDefault(), Kn(), d.redo();
      else if (o && s === "a")
        p.preventDefault(), K.value = f.value.nodes.filter((I) => !I.locked && I.visible).map((I) => I.id);
      else if (o && s === "d")
        p.preventDefault(), d.duplicate();
      else if (o && s === "g")
        p.preventDefault(), p.shiftKey ? d.ungroup() : d.group();
      else if (o && s === "c")
        on = JSON.parse(JSON.stringify(pe.value)), d.notify("组件已复制");
      else if (o && s === "v" && on) {
        const I = /* @__PURE__ */ new Map(), ve = on.map((We) => {
          const Ae = structuredClone(We);
          return Ae.id = Wt(), Ae.x += 30, Ae.y += 30, Ae.group && (I.has(Ae.group) || I.set(Ae.group, Wt()), Ae.group = I.get(Ae.group)), Ae;
        });
        f.value.nodes.push(...ve), K.value = ve.map((We) => We.id), d.record();
      } else if (o && s === "s")
        p.preventDefault(), d.save(), d.notify("设计已保存到本机");
      else if (["Delete", "Backspace"].includes(p.key))
        p.preventDefault(), d.remove();
      else if (p.key.startsWith("Arrow") && pe.value.length) {
        p.preventDefault();
        const I = p.shiftKey ? 10 : 1;
        pe.value.filter((ve) => !ve.locked).forEach((ve) => {
          p.key === "ArrowLeft" && (ve.x -= I), p.key === "ArrowRight" && (ve.x += I), p.key === "ArrowUp" && (ve.y -= I), p.key === "ArrowDown" && (ve.y += I);
        }), clearTimeout(ut), ut = setTimeout(() => {
          ut = null, d.record("微调组件位置");
        }, 450);
      } else s === "v" && De.value ? De.value.hand = !1 : s === "h" && De.value ? De.value.hand = !De.value.hand : s === "?" && (ee.value = "help");
    }
    return Ie(ee, async (p) => {
      i.embedded || (document.body.style.overflow = p ? "hidden" : ""), p ? (Dn = document.activeElement, await Lt(), (V.value || document).querySelector(
        p === "header" ? ".header-studio.is-embedded button" : ".aw-dialog button,.aw-dialog input,.aw-dialog a"
      )?.focus()) : Dn?.focus?.();
    }), Ie(te, async (p) => {
      if (!p || (c("ready", {
        save: d.save,
        getProject: d.raw,
        setProject: d.setProject,
        undo: d.undo,
        redo: d.redo,
        applyTemplate: d.applyTemplate,
        notify: d.notify
      }), i.embedded)) return;
      const o = new URLSearchParams(location.search), s = o.get("template");
      if (o.get("headerImport") === "1") {
        try {
          const I = JSON.parse(sessionStorage.getItem("astra:header-transfer") || "null");
          I?.config && Date.now() - I.createdAt < 36e5 ? en(void 0, Ml(I.config)) : d.notify("Header 设计已过期，请从设计器重新传递");
        } catch {
          d.notify("Header 配置读取失败，可通过导入配置恢复");
        }
        sessionStorage.removeItem("astra:header-transfer"), history.replaceState({}, "", Ne("/"));
        return;
      }
      s && Bt.some((I) => I.id === s) && (await d.applyTemplate(s), se.value = "templates", h.value = !0, history.replaceState({}, "", location.pathname + "?panel=templates"));
    }), xl(() => {
      document.addEventListener("keydown", Qn), window.addEventListener("pointerdown", Xn), i.embedded || (Jl(), je = cd(async (p) => {
        for (; !te.value; ) await new Promise((o) => setTimeout(o, 40));
        await d.setProject(p), Ze(), d.notify("已接收当前项目与素材，可继续智能创作");
      }, d.notify));
    }), Ln(() => {
      clearTimeout(ut), je(), document.removeEventListener("keydown", Qn), window.removeEventListener("pointerdown", Xn), i.embedded || (document.body.style.overflow = ""), bt([...Ot.values()]);
    }), D({
      save: d.save,
      getProject: d.raw,
      setProject: d.setProject,
      undo: d.undo,
      redo: d.redo,
      applyTemplate: d.applyTemplate,
      notify: d.notify,
      setUiTheme: w,
      uiTheme: B
    }), (p, o) => (r(), m("div", {
      ref_key: "rootEl",
      ref: V,
      class: ye(["astra-workbench", [
        n.embedded ? "is-embedded" : "is-standalone",
        {
          "library-collapsed": !h.value,
          "inspector-collapsed": !j.value,
          "agent-open": U.value,
          "is-readonly": n.readonly
        }
      ]]),
      "data-ui-theme": B.value
    }, [
      t("header", gd, [
        pn(p.$slots, "brand", {}, () => [
          n.embedded ? (r(), m("button", {
            key: 1,
            type: "button",
            class: "aw-brand",
            "aria-label": "返回",
            onClick: o[0] || (o[0] = (s) => c("exit"))
          }, [
            t("span", null, [
              u(a(fn), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[91] || (o[91] = t("strong", null, [
              $("astra"),
              t("span", null, "studio")
            ], -1)),
            o[92] || (o[92] = t("i", null, "2.0", -1))
          ])) : (r(), m("a", {
            key: 0,
            class: "aw-brand",
            href: a(Ne)("/"),
            "aria-label": "Astra Studio 首页"
          }, [
            t("span", null, [
              u(a(fn), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[89] || (o[89] = t("strong", null, [
              $("astra"),
              t("span", null, "studio")
            ], -1)),
            o[90] || (o[90] = t("i", null, "2.0", -1))
          ], 8, bd))
        ]),
        t("div", wd, [
          pn(p.$slots, "breadcrumb", {}, () => [
            o[93] || (o[93] = t("span", null, "我的工作空间", -1)),
            u(a(kt), { size: 12 }),
            o[94] || (o[94] = t("strong", null, "大屏设计器", -1))
          ])
        ]),
        t("div", kd, [
          y.value.ai ? (r(), m("button", {
            key: 0,
            class: ye(["aw-copilot-launch", { "is-running": fe.value }]),
            "aria-label": "打开大屏设计智能体",
            onClick: Ze
          }, [
            u(a(kl), { size: 14 }),
            o[95] || (o[95] = t("span", null, "智能创作", -1))
          ], 2)) : x("", !0),
          t("span", hd, [
            o[96] || (o[96] = t("i", null, null, -1)),
            $(C(a(it)), 1)
          ]),
          t("button", {
            class: "aw-secondary",
            onClick: oo
          }, [
            u(a(ul), { size: 14 }),
            o[97] || (o[97] = $("预览", -1))
          ]),
          y.value.publish ? (r(), m("button", {
            key: 1,
            class: "aw-primary",
            onClick: ao
          }, [
            u(a(wn), { size: 14 }),
            o[98] || (o[98] = $("发布大屏", -1))
          ])) : x("", !0),
          pn(p.$slots, "toolbar-actions", {
            project: a(f),
            save: a(d).save,
            raw: a(d).raw
          }),
          n.embedded ? x("", !0) : (r(), m("button", {
            key: 2,
            class: "aw-avatar",
            title: a(Le) ? Vt.value?.user?.name || "登录以同步云端项目" : "本地独立工作空间 · 打开项目管理",
            onClick: o[1] || (o[1] = (s) => a(Le) ? ee.value = "publish" : Ht("projects"))
          }, C(Vt.value?.user?.name?.slice(0, 1) || "A"), 9, xd))
        ])
      ]),
      t("div", Cd, [
        t("nav", Vd, [
          t("div", null, [
            (r(!0), m(E, null, W(On.value, (s) => (r(), m("button", {
              key: s.id,
              disabled: s.id === "sources" && (n.readonly || !!ne.value),
              class: ye({ active: se.value === s.id }),
              "aria-label": s.name,
              "aria-pressed": se.value === s.id,
              "aria-expanded": se.value === s.id && h.value,
              "aria-controls": "aw-library-panel",
              onClick: (I) => Ht(s.id, !0)
            }, [
              (r(), Z(ze(s.icon), {
                size: 19,
                "stroke-width": 1.6
              })),
              t("span", null, C(s.name), 1)
            ], 10, $d))), 128))
          ]),
          t("div", null, [
            y.value.headerStudio ? (r(), m("button", {
              key: 0,
              title: "编辑科技 Header",
              "aria-label": "打开 Header 设计器",
              onClick: o[2] || (o[2] = (s) => en())
            }, [
              u(a(Mn), { size: 18 }),
              o[99] || (o[99] = t("span", null, "Header", -1))
            ])) : x("", !0),
            t("button", {
              "aria-label": "帮助与快捷键",
              onClick: o[3] || (o[3] = (s) => ee.value = "help")
            }, [
              u(a(Wo), { size: 19 }),
              o[100] || (o[100] = t("span", null, "帮助", -1))
            ])
          ])
        ]),
        oe(t("aside", Md, [
          t("div", Sd, [
            t("h2", null, C(On.value.find((s) => s.id === se.value)?.name) + C(se.value === "components" ? "库" : se.value === "templates" ? "市场" : se.value === "assets" ? "库" : ""), 1),
            t("span", null, C(se.value === "components" ? Bl.value : se.value === "layers" ? dn.value : se.value === "templates" ? a(Bt).length : se.value === "assets" ? a(ke).length : se.value === "sources" ? sn.value.length : ""), 1),
            se.value === "assets" ? (r(), m("button", {
              key: 0,
              title: "上传素材",
              onClick: o[4] || (o[4] = (s) => tn.value.click())
            }, [
              u(a(He), { size: 16 })
            ])) : x("", !0),
            se.value === "projects" ? (r(), m("button", {
              key: 1,
              title: "新建项目",
              onClick: o[5] || (o[5] = (s) => a(d).applyTemplate("blank"))
            }, [
              u(a(He), { size: 16 })
            ])) : x("", !0),
            se.value === "sources" ? (r(), m("button", {
              key: 2,
              title: "新增数据源",
              disabled: n.readonly || !!ne.value,
              onClick: rn
            }, [
              u(a(He), { size: 16 })
            ], 8, jd)) : x("", !0),
            t("button", {
              class: "aw-library-collapse",
              "aria-label": "收起资源面板",
              title: "收起左侧面板",
              onClick: Y
            }, [
              u(a(bl), { size: 16 })
            ])
          ]),
          se.value === "components" ? (r(), m(E, { key: 0 }, [
            o[105] || (o[105] = t("p", { class: "aw-library-subtitle" }, "拖入画布，让想法即刻呈现。", -1)),
            t("div", Ud, [
              u(a(ka), { size: 14 }),
              oe(t("input", {
                "onUpdate:modelValue": o[6] || (o[6] = (s) => Ct.value = s),
                placeholder: "搜索组件…",
                "aria-label": "搜索组件"
              }, null, 512), [
                [ue, Ct.value]
              ]),
              o[101] || (o[101] = t("span", null, "⌕", -1))
            ]),
            t("div", Ld, [
              (r(!0), m(E, null, W(El.value, (s) => (r(), m("button", {
                key: s,
                class: ye({ active: xt.value === s }),
                onClick: (I) => xt.value = s
              }, C(s), 11, zd))), 128))
            ]),
            t("div", Id, [
              (r(!0), m(E, null, W(Hn.value, (s) => (r(), m("button", {
                key: s.type,
                draggable: "true",
                class: "aw-component-card",
                title: s.description,
                onDragstart: (I) => Fl(I, s),
                onClick: (I) => un(s.type)
              }, [
                t("div", null, [
                  u(Or, {
                    type: s.type
                  }, null, 8, ["type"]),
                  o[102] || (o[102] = t("span", { class: "aw-card-add" }, "+", -1))
                ]),
                t("strong", null, C(s.name), 1)
              ], 40, Ed))), 128)),
              Hn.value.length ? x("", !0) : (r(), m("div", Pd, [
                o[103] || (o[103] = $(" 没有找到这个组件", -1)),
                o[104] || (o[104] = t("br", null, null, -1)),
                t("button", {
                  onClick: o[7] || (o[7] = (s) => {
                    Ct.value = "", xt.value = "全部";
                  })
                }, " 查看全部组件 ")
              ]))
            ]),
            o[106] || (o[106] = t("div", { class: "aw-library-footer" }, [
              t("i"),
              $("原生 SVG · ECharts · Three.js")
            ], -1))
          ], 64)) : se.value === "templates" ? (r(), m(E, { key: 1 }, [
            o[109] || (o[109] = t("p", { class: "aw-library-subtitle" }, "城市、空间地图与机械孪生。预览后，自由创作。", -1)),
            t("div", Td, [
              (r(!0), m(E, null, W(a(Bt), (s) => (r(), m("article", {
                key: s.id,
                class: "aw-template-card"
              }, [
                t("button", {
                  class: "aw-template-thumb",
                  "aria-label": "使用模板 " + s.name,
                  style: Se({ "--template-accent": s.color }),
                  onClick: (I) => a(d).applyTemplate(s.id)
                }, [
                  s.id !== "blank" ? (r(), Z(yd, {
                    key: 0,
                    template: s
                  }, null, 8, ["template"])) : (r(), Z(a(He), {
                    key: 1,
                    size: 27,
                    "stroke-width": 1
                  }))
                ], 12, Ad),
                t("div", null, [
                  t("strong", null, C(s.name), 1),
                  t("span", null, [
                    $(C(s.tag) + " ", 1),
                    [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), m("i", Nd, "NEW")) : x("", !0)
                  ]),
                  t("p", null, C(s.description), 1),
                  t("div", Dd, [
                    !n.embedded && [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), m("a", {
                      key: 0,
                      href: a(Ne)("/templates/" + s.id + "/"),
                      target: "_blank",
                      rel: "noopener"
                    }, [
                      o[107] || (o[107] = $("全屏预览 ", -1)),
                      u(a(Xe), { size: 10 })
                    ], 8, Od)) : x("", !0),
                    t("button", {
                      onClick: (I) => a(d).applyTemplate(s.id)
                    }, [
                      o[108] || (o[108] = $("使用模板 ", -1)),
                      u(a(He), { size: 10 })
                    ], 8, Hd)
                  ])
                ])
              ]))), 128))
            ]),
            o[110] || (o[110] = t("div", { class: "aw-library-footer" }, "切换模板时，当前项目会自动保存。", -1))
          ], 64)) : se.value === "layers" ? (r(), m(E, { key: 2 }, [
            o[112] || (o[112] = t("p", { class: "aw-library-subtitle" }, "上方组件位于更高图层；支持拖拽调序，双击重命名。", -1)),
            t("div", Rd, [
              (r(!0), m(E, null, W([...a(f).nodes].reverse(), (s) => (r(), m("div", {
                key: s.id,
                draggable: "true",
                class: ye(["aw-layer-row", {
                  active: a(K).includes(s.id),
                  hidden: !s.visible,
                  "is-drag-over": vt.value === s.id && rt.value !== s.id
                }]),
                onDragstart: (I) => rt.value = s.id,
                onDragend: o[11] || (o[11] = (I) => {
                  rt.value = "", vt.value = "";
                }),
                onDragover: Me((I) => vt.value = s.id, ["prevent"]),
                onDragleave: (I) => vt.value === s.id && (vt.value = ""),
                onDrop: Me((I) => Ql(s), ["prevent"])
              }, [
                t("button", {
                  class: "aw-layer-select",
                  onClick: (I) => a(d).select(s, I.shiftKey),
                  onDblclick: Me((I) => Yl(s), ["stop"])
                }, [
                  (r(), Z(ze(
                    ["scene", "globe", "model", "map"].includes(s.type) ? a(Jt) : a(Pn).includes(s.type) ? a(ht) : s.type === "header" ? a(Mn) : a(xa)
                  ), { size: 14 })),
                  t("span", null, [
                    yt.value === s.id ? oe((r(), m("input", {
                      key: 0,
                      "onUpdate:modelValue": o[8] || (o[8] = (I) => At.value = I),
                      class: "aw-layer-rename-input",
                      "aria-label": "重命名图层",
                      maxlength: "60",
                      autofocus: "",
                      onClick: o[9] || (o[9] = Me(() => {
                      }, ["stop"])),
                      onKeydown: [
                        Ut(Me((I) => Zn(s), ["prevent"]), ["enter"]),
                        o[10] || (o[10] = Ut(Me((I) => yt.value = "", ["stop"]), ["esc"]))
                      ],
                      onBlur: (I) => Zn(s)
                    }, null, 40, qd)), [
                      [ue, At.value]
                    ]) : (r(), m("strong", Fd, C(s.name), 1)),
                    t("small", null, C(s.group ? "组合 · " : "") + C(Math.round(s.w)) + " × " + C(Math.round(s.h)), 1)
                  ])
                ], 40, Jd),
                t("button", {
                  "aria-label": (s.locked ? "解锁" : "锁定") + s.name,
                  onClick: (I) => qn(s)
                }, [
                  (r(), Z(ze(s.locked ? a(cl) : a(ra)), { size: 12 }))
                ], 8, Gd),
                t("button", {
                  "aria-label": (s.visible ? "隐藏" : "显示") + s.name,
                  onClick: (I) => Gl(s)
                }, [
                  (r(), Z(ze(s.visible ? a(ul) : a(ea)), { size: 13 }))
                ], 8, Kd)
              ], 42, Bd))), 128)),
              a(f).nodes.length ? x("", !0) : (r(), m("div", Wd, [...o[111] || (o[111] = [
                $(" 画布还是空的", -1),
                t("br", null, null, -1),
                $("从组件库添加第一个组件吧。 ", -1)
              ])]))
            ]),
            o[113] || (o[113] = t("div", { class: "aw-library-footer" }, "拖拽调整层级 · 双击改名 · ⌘G 组合", -1))
          ], 64)) : se.value === "assets" ? (r(), m(E, { key: 3 }, [
            o[118] || (o[118] = t("p", { class: "aw-library-subtitle" }, "把你的品牌、场景和想象带进来。", -1)),
            t("button", {
              class: "aw-upload-zone",
              disabled: xe.value,
              onClick: o[12] || (o[12] = (s) => tn.value.click())
            }, [
              u(a(Et), {
                size: 22,
                "stroke-width": 1.4
              }),
              t("strong", null, C(xe.value ? "正在处理素材…" : "上传自定义素材"), 1),
              o[114] || (o[114] = t("span", null, "图片 / 视频 / SVG / GLB / glTF", -1)),
              o[115] || (o[115] = t("small", null, "单个文件最大 50 MB · 本机保存", -1))
            ], 8, Xd),
            t("div", Zd, [
              (r(!0), m(E, null, W(a(ke), (s) => (r(), m("article", {
                key: s.id
              }, [
                t("button", {
                  class: "aw-asset-thumb",
                  "aria-label": "添加素材 " + s.name,
                  onClick: (I) => a(d).useAsset(s)
                }, [
                  ["image", "svg"].includes(s.type) ? (r(), m("img", {
                    key: 0,
                    src: Kl(s),
                    alt: s.name,
                    loading: "lazy"
                  }, null, 8, Qd)) : (r(), Z(ze(s.type === "model" ? a(Jt) : a(Sa)), {
                    key: 1,
                    size: 28,
                    "stroke-width": 1
                  })),
                  o[116] || (o[116] = t("i", null, "+", -1))
                ], 8, Yd),
                t("div", null, [
                  t("strong", {
                    title: s.name
                  }, C(s.name), 9, _d),
                  t("span", null, C(s.type.toUpperCase()) + " · " + C((s.size / 1024 / 1024).toFixed(1)) + " MB", 1),
                  t("button", {
                    "aria-label": "删除素材 " + s.name,
                    onClick: (I) => a(d).deleteAsset(s)
                  }, [
                    u(a(pt), { size: 11 })
                  ], 8, eu)
                ]),
                ["image", "svg"].includes(s.type) ? (r(), m("button", {
                  key: 0,
                  class: "aw-asset-bg",
                  onClick: (I) => a(f).background.assetId === s.id ? a(d).clearBackgroundImage() : a(d).setBackgroundAsset(s)
                }, C(a(f).background.assetId === s.id ? "清除画布背景" : "设为画布背景"), 9, tu)) : x("", !0)
              ]))), 128)),
              t("button", {
                class: "aw-model-sample",
                onClick: o[13] || (o[13] = (s) => un("model"))
              }, [
                u(a(Jt), { size: 21 }),
                o[117] || (o[117] = t("div", null, [
                  t("strong", null, "工业设备示例模型"),
                  t("span", null, "内置 GLB · 可拾取 · 带动画")
                ], -1)),
                u(a(He), { size: 14 })
              ])
            ])
          ], 64)) : se.value === "projects" ? (r(), m(E, { key: 4 }, [
            o[122] || (o[122] = t("p", { class: "aw-library-subtitle" }, "你的创作，始终在这里。", -1)),
            t("button", {
              class: "aw-new-project",
              onClick: o[14] || (o[14] = (s) => a(d).applyTemplate("blank"))
            }, [
              u(a(He), { size: 15 }),
              o[119] || (o[119] = $("新建空白大屏 ", -1))
            ]),
            t("div", nu, [
              (r(!0), m(E, null, W(a(he), (s) => (r(), m("div", {
                key: s.id,
                class: "aw-project-row-wrap"
              }, [
                t("button", {
                  class: ye({ active: s.id === a(f).id }),
                  onClick: (I) => a(d).setProject(s)
                }, [
                  t("span", null, [
                    u(a(gl), { size: 19 })
                  ]),
                  t("div", null, [
                    t("strong", null, C(s.name), 1),
                    t("small", null, C(s.width) + " × " + C(s.height) + " · " + C(s.nodes.length) + " 个组件", 1),
                    t("time", null, C(new Date(s.updatedAt).toLocaleDateString("zh-CN")), 1)
                  ]),
                  s.id === a(f).id ? (r(), Z(a(Vn), {
                    key: 0,
                    size: 13
                  })) : x("", !0)
                ], 10, lu),
                t("div", ou, [
                  t("button", {
                    "aria-label": "复制项目 " + s.name,
                    title: "复制项目",
                    onClick: Me((I) => a(d).duplicateProject(s), ["stop"])
                  }, [
                    u(a(qt), { size: 12 })
                  ], 8, au),
                  t("button", {
                    class: "danger",
                    "aria-label": "删除项目 " + s.name,
                    title: "删除项目",
                    onClick: Me((I) => a(d).deleteProject(s.id), ["stop"])
                  }, [
                    u(a(pt), { size: 12 })
                  ], 8, iu)
                ])
              ]))), 128))
            ]),
            ln.value.some((s) => !a(he).some((I) => I.id === s.id)) ? (r(), m("div", su, [
              o[120] || (o[120] = t("h3", null, "云端项目", -1)),
              (r(!0), m(E, null, W(ln.value.filter((s) => !a(he).some((I) => I.id === s.id)), (s) => (r(), m("button", {
                key: s.id,
                onClick: (I) => ql(s.id)
              }, [
                u(a(Zo), { size: 15 }),
                t("span", null, C(s.name), 1),
                u(a(Xe), { size: 11 })
              ], 8, ru))), 128))
            ])) : x("", !0),
            t("div", du, [
              t("button", {
                class: "aw-secondary wide",
                onClick: o[15] || (o[15] = (s) => nn.value.click())
              }, [
                u(a(Et), { size: 13 }),
                o[121] || (o[121] = $("导入项目配置 ", -1))
              ]),
              t("p", null, C(a(Le) ? "本机草稿保存在当前浏览器。发布后获得跨设备分享链接。" : "项目草稿保存在当前浏览器，支持导出 JSON / 项目包进行备份或迁移。"), 1)
            ])
          ], 64)) : se.value === "history" ? (r(), m(E, { key: 5 }, [
            o[127] || (o[127] = t("p", { class: "aw-library-subtitle" }, "每一次尝试，都有回到原点的自由。", -1)),
            t("div", uu, [
              t("div", mu, [
                oe(t("input", {
                  "onUpdate:modelValue": o[16] || (o[16] = (s) => Tt.value = s),
                  class: "aw-snapshot-input",
                  "aria-label": "快照备注名称",
                  placeholder: "快照备注名（可选）",
                  maxlength: "60",
                  onKeydown: Ut(Me(Rt, ["prevent"]), ["enter"])
                }, null, 40, pu), [
                  [ue, Tt.value]
                ]),
                t("button", {
                  class: "aw-primary wide",
                  onClick: Rt
                }, [
                  u(a(He), { size: 13 }),
                  o[123] || (o[123] = $("保存设计快照 ", -1))
                ])
              ]),
              a(Le) ? (r(), m("button", {
                key: 0,
                class: "aw-secondary wide",
                disabled: xe.value || !a(Le),
                title: a(Le) ? "保存云端版本" : "纯前端本地模式未连接云端后端",
                onClick: eo
              }, [
                u(a(Xo), { size: 13 }),
                $(C(a(Le) ? "保存云端版本" : "保存云端版本（需后端）"), 1)
              ], 8, vu)) : x("", !0)
            ]),
            t("div", yu, [
              (r(!0), m(E, null, W([...a(Ee), ...Dt.value], (s) => (r(), m("div", {
                key: s.id
              }, [
                o[125] || (o[125] = t("span", { class: "aw-version-dot" }, null, -1)),
                t("div", null, [
                  s.project && ct.value === s.id ? oe((r(), m("input", {
                    key: 0,
                    "onUpdate:modelValue": o[17] || (o[17] = (I) => Nt.value = I),
                    class: "aw-layer-rename-input",
                    "aria-label": "重命名快照",
                    maxlength: "60",
                    autofocus: "",
                    onKeydown: [
                      Ut(Me((I) => Yn(s), ["prevent"]), ["enter"]),
                      o[18] || (o[18] = Ut(Me((I) => ct.value = "", ["stop"]), ["esc"]))
                    ],
                    onBlur: (I) => Yn(s)
                  }, null, 40, cu)), [
                    [ue, Nt.value]
                  ]) : (r(), m("strong", fu, C(s.name), 1)),
                  t("small", null, C(s.project ? "本机快照" : "云端版本") + " · " + C(new Date(s.createdAt || s.created_at).toLocaleString("zh-CN", {
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit"
                  })), 1),
                  t("div", gu, [
                    t("button", {
                      onClick: (I) => s.project ? a(d).restoreSnapshot(s) : to(s)
                    }, [
                      o[124] || (o[124] = $(" 恢复此版本 ", -1)),
                      u(a(bn), { size: 11 })
                    ], 8, bu),
                    s.project ? (r(), m("button", {
                      key: 0,
                      "aria-label": "重命名快照 " + s.name,
                      title: "重命名快照",
                      onClick: (I) => _l(s)
                    }, [
                      u(a(ga), { size: 11 })
                    ], 8, wu)) : x("", !0),
                    s.project ? (r(), m("button", {
                      key: 1,
                      class: "danger",
                      "aria-label": "删除快照 " + s.name,
                      title: "删除快照",
                      onClick: (I) => a(d).deleteSnapshot(s.id)
                    }, [
                      u(a(pt), { size: 11 })
                    ], 8, ku)) : x("", !0)
                  ])
                ])
              ]))), 128)),
              !a(Ee).length && !Dt.value.length ? (r(), m("div", hu, [...o[126] || (o[126] = [
                $(" 还没有历史快照", -1),
                t("br", null, null, -1),
                $("在重要修改前，保存一个版本。 ", -1)
              ])])) : x("", !0)
            ]),
            o[128] || (o[128] = t("div", { class: "aw-library-footer" }, "恢复后仍可撤销。发布会自动保存云端版本。", -1))
          ], 64)) : se.value === "sources" ? (r(), m(E, { key: 6 }, [
            o[131] || (o[131] = t("p", { class: "aw-library-subtitle" }, "项目内的组件和组态图元共用数据源。", -1)),
            t("button", {
              type: "button",
              class: "aw-primary aw-source-add-btn",
              disabled: n.readonly || !!ne.value,
              onClick: rn
            }, [
              u(a(He), { size: 14 }),
              o[129] || (o[129] = $("新增数据源 ", -1))
            ], 8, xu),
            t("div", Cu, [
              (r(!0), m(E, null, W(sn.value, (s) => (r(), m("button", {
                key: s.id,
                type: "button",
                class: ye(["aw-source-item", { active: Ke.value === s.id }]),
                onClick: (I) => Dl(s.id)
              }, [
                u(a(ht), { size: 15 }),
                t("span", $u, [
                  t("strong", null, C(s.name || s.id), 1),
                  t("small", null, C(Tl[s.kind] || s.kind) + " · " + C(s.id), 1)
                ]),
                $e.value?.id === s.id ? (r(), m("em", Mu, "未保存")) : x("", !0)
              ], 10, Vu))), 128)),
              sn.value.length ? x("", !0) : (r(), m("div", Su, [...o[130] || (o[130] = [
                $(" 暂无项目数据源", -1),
                t("br", null, null, -1),
                $("点击上方「新增数据源」，即可供组件和组态图元共用。 ", -1)
              ])]))
            ]),
            o[132] || (o[132] = t("div", { class: "aw-library-footer" }, "点击列表项在右侧展开详情 · Esc 关闭", -1))
          ], 64)) : x("", !0)
        ], 512), [
          [el, h.value]
        ]),
        u(tl, { name: "aw-source-drawer" }, {
          default: Gt(() => [
            Nl.value ? (r(), m("div", ju, [
              u(xr, {
                source: Bn.value,
                "is-new": Al.value,
                variables: { ...a(f).variables, projectId: a(f).id },
                "used-ids": Pl.value,
                onSave: Hl,
                onDelete: Rl,
                onClose: Mt
              }, null, 8, ["source", "is-new", "variables", "used-ids"])
            ])) : x("", !0)
          ]),
          _: 1
        }),
        t("main", Uu, [
          t("div", Lu, [
            t("div", null, [
              u(a(pl), { size: 15 }),
              oe(t("input", {
                "onUpdate:modelValue": o[19] || (o[19] = (s) => a(f).name = s),
                "aria-label": "大屏名称",
                maxlength: "80",
                onChange: o[20] || (o[20] = (s) => a(d).record())
              }, null, 544), [
                [ue, a(f).name]
              ]),
              t("div", zu, [
                t("button", {
                  class: "aw-document-tag-btn",
                  "aria-label": "大屏文档菜单",
                  "aria-haspopup": "menu",
                  "aria-expanded": Oe.value,
                  onClick: o[21] || (o[21] = Me((s) => Oe.value = !Oe.value, ["stop"]))
                }, [
                  o[133] || (o[133] = $(" 大屏 ", -1)),
                  u(a(rl), { size: 12 })
                ], 8, Iu),
                Oe.value ? (r(), m("div", Eu, [
                  t("button", {
                    onClick: o[22] || (o[22] = (s) => {
                      a(d).duplicateProject(a(f)), Oe.value = !1;
                    })
                  }, [
                    u(a(qt), { size: 13 }),
                    o[134] || (o[134] = $("复制当前大屏 ", -1))
                  ]),
                  t("button", {
                    onClick: o[23] || (o[23] = (s) => {
                      Rt(), Oe.value = !1;
                    })
                  }, [
                    u(a(Sl), { size: 13 }),
                    o[135] || (o[135] = $("保存设计快照 ", -1))
                  ]),
                  t("button", {
                    onClick: o[24] || (o[24] = (s) => {
                      mn(), Oe.value = !1;
                    })
                  }, [
                    u(a(gn), { size: 13 }),
                    o[136] || (o[136] = $("新窗口全屏运行 ", -1))
                  ]),
                  t("button", {
                    onClick: o[25] || (o[25] = (s) => {
                      Fn(), Oe.value = !1;
                    })
                  }, [
                    u(a(ml), { size: 13 }),
                    o[137] || (o[137] = $("导出 JSON 配置 ", -1))
                  ]),
                  t("button", {
                    disabled: xe.value,
                    onClick: o[26] || (o[26] = (s) => {
                      Gn(), Oe.value = !1;
                    })
                  }, [
                    u(a($n), { size: 13 }),
                    o[138] || (o[138] = $("打包项目与素材 ", -1))
                  ], 8, Pu)
                ])) : x("", !0)
              ])
            ]),
            t("div", null, [
              t("div", Tu, [
                t("button", {
                  "aria-label": "切换左侧面板",
                  title: h.value ? "收起左侧面板" : "展开左侧面板",
                  "aria-expanded": h.value,
                  "aria-controls": "aw-library-panel",
                  onClick: Y
                }, [
                  u(a(bl), { size: 16 })
                ], 8, Au),
                t("button", {
                  "aria-label": me.value ? "退出专注模式" : "专注画布",
                  title: me.value ? "恢复面板布局" : "同时收起左右面板",
                  "aria-pressed": me.value,
                  onClick: Ye
                }, [
                  (r(), Z(ze(me.value ? a(ma) : a(fl)), { size: 15 }))
                ], 8, Nu),
                t("button", {
                  "aria-label": "切换右侧面板",
                  title: j.value ? "收起右侧面板" : "展开右侧面板",
                  "aria-expanded": j.value,
                  "aria-controls": X.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
                  onClick: de
                }, [
                  u(a(fa), { size: 16 })
                ], 8, Du)
              ]),
              t("button", {
                "aria-label": "撤销",
                title: "撤销 ⌘Z",
                disabled: !a(k),
                onClick: o[27] || (o[27] = (...s) => a(d).undo && a(d).undo(...s))
              }, [
                u(a($a), { size: 15 })
              ], 8, Ou),
              t("button", {
                "aria-label": "重做",
                title: "重做 ⌘⇧Z",
                disabled: !a(S),
                onClick: o[28] || (o[28] = (...s) => a(d).redo && a(d).redo(...s))
              }, [
                u(a(ba), { size: 15 })
              ], 8, Hu),
              o[143] || (o[143] = t("i", null, null, -1)),
              y.value.export ? (r(), m("div", Ru, [
                t("button", {
                  title: "导入导出与更多操作",
                  "aria-label": "导入导出菜单",
                  onClick: o[29] || (o[29] = (s) => tt.value = !tt.value)
                }, [
                  u(a(_o), { size: 18 })
                ]),
                tt.value ? (r(), m("div", Bu, [
                  t("button", {
                    onClick: o[30] || (o[30] = (s) => {
                      nn.value.click(), tt.value = !1;
                    })
                  }, [
                    u(a(Et), { size: 13 }),
                    o[139] || (o[139] = $("导入项目配置", -1))
                  ]),
                  t("button", { onClick: Fn }, [
                    u(a(ml), { size: 13 }),
                    o[140] || (o[140] = $("导出 JSON 配置", -1))
                  ]),
                  t("button", {
                    disabled: xe.value,
                    onClick: Gn
                  }, [
                    u(a($n), { size: 13 }),
                    o[141] || (o[141] = $("打包项目与素材", -1))
                  ], 8, Ju),
                  n.embedded ? x("", !0) : (r(), m("a", {
                    key: 0,
                    href: a(Ne)("/city/"),
                    target: "_blank"
                  }, [
                    u(a(gn), { size: 13 }),
                    o[142] || (o[142] = $("查看原智慧城市大屏", -1))
                  ], 8, qu))
                ])) : x("", !0)
              ])) : x("", !0)
            ])
          ]),
          t("div", Fu, [
            t("div", null, [
              t("button", {
                class: ye({ active: !De.value?.hand }),
                "aria-label": "选择工具",
                title: "选择 V",
                onClick: o[31] || (o[31] = (s) => De.value.hand = !1)
              }, [
                u(a(pa), { size: 16 })
              ], 2),
              t("button", {
                class: ye({ active: De.value?.hand }),
                "aria-label": "平移工具",
                title: "平移 H / Space",
                onClick: o[32] || (o[32] = (s) => De.value.hand = !De.value.hand)
              }, [
                u(a(la), { size: 16 })
              ], 2),
              o[147] || (o[147] = t("i", null, null, -1)),
              t("button", {
                class: ye({ active: a(f).grid }),
                "aria-pressed": a(f).grid,
                title: a(f).grid ? "隐藏智能网格" : "显示智能网格",
                "aria-label": "显示智能网格",
                onClick: o[33] || (o[33] = (s) => {
                  a(f).grid = !a(f).grid, a(d).record();
                })
              }, [
                u(a(ta), { size: 16 })
              ], 10, Gu),
              t("button", {
                class: ye({ active: a(f).snap }),
                "aria-pressed": a(f).snap,
                title: a(f).snap ? "关闭自动吸附对齐" : "开启自动吸附对齐",
                "aria-label": "自动吸附对齐",
                onClick: o[34] || (o[34] = (s) => {
                  a(f).snap = !a(f).snap, a(d).record();
                })
              }, [
                u(a(ua), { size: 16 })
              ], 10, Ku),
              o[148] || (o[148] = t("i", null, null, -1)),
              t("div", Wu, [
                t("button", {
                  disabled: !a(pe).length,
                  title: "对齐与排列",
                  "aria-label": "对齐与排列",
                  "aria-haspopup": "menu",
                  "aria-expanded": Ge.value,
                  onClick: o[35] || (o[35] = (s) => Ge.value = !Ge.value)
                }, [
                  u(a(sl), { size: 16 }),
                  u(a(rl), { size: 10 })
                ], 8, Xu),
                Ge.value ? (r(), m("div", Zu, [
                  o[146] || (o[146] = t("span", null, "对齐组件", -1)),
                  t("div", null, [
                    (r(!0), m(E, null, W([
                      ["left", "左对齐", a(sl)],
                      ["center", "水平居中", a(No)],
                      ["right", "右对齐", a(Oo)],
                      ["top", "顶部对齐", a(Ho)],
                      ["middle", "垂直居中", a(Ro)],
                      ["bottom", "底部对齐", a(Do)]
                    ], ([s, I, ve]) => (r(), m("button", {
                      key: s,
                      "aria-label": I,
                      title: I,
                      onClick: (We) => {
                        a(d).align(s), Ge.value = !1;
                      }
                    }, [
                      (r(), Z(ze(ve), { size: 16 }))
                    ], 8, Yu))), 128))
                  ]),
                  t("button", {
                    onClick: o[36] || (o[36] = (s) => {
                      a(d).distribute("x"), Ge.value = !1;
                    })
                  }, [
                    u(a(va), { size: 14 }),
                    o[144] || (o[144] = $("水平等间距", -1))
                  ]),
                  t("button", {
                    onClick: o[37] || (o[37] = (s) => {
                      a(d).distribute("y"), Ge.value = !1;
                    })
                  }, [
                    u(a(ya), { size: 14 }),
                    o[145] || (o[145] = $("垂直等间距 ", -1))
                  ])
                ])) : x("", !0)
              ]),
              t("button", {
                disabled: a(pe).length < 2,
                title: "组合 ⌘G",
                "aria-label": "组合所选组件",
                onClick: o[38] || (o[38] = (...s) => a(d).group && a(d).group(...s))
              }, [
                u(a(na), { size: 16 })
              ], 8, Qu),
              t("button", {
                disabled: !a(pe).some((s) => s.group),
                title: "取消组合 ⌘⇧G",
                "aria-label": "取消组合",
                onClick: o[39] || (o[39] = (...s) => a(d).ungroup && a(d).ungroup(...s))
              }, [
                u(a(Ma), { size: 16 })
              ], 8, _u),
              o[149] || (o[149] = t("i", null, null, -1)),
              t("button", {
                disabled: !a(pe).length,
                title: "上移一层",
                "aria-label": "上移一层",
                onClick: o[40] || (o[40] = (s) => a(d).reorder("up"))
              }, [
                u(a(Fo), { size: 15 })
              ], 8, e1),
              t("button", {
                disabled: !a(pe).length,
                title: "下移一层",
                "aria-label": "下移一层",
                onClick: o[41] || (o[41] = (s) => a(d).reorder("down"))
              }, [
                u(a(Jo), { size: 15 })
              ], 8, t1),
              t("button", {
                disabled: !a(pe).length,
                title: "置顶",
                "aria-label": "置顶",
                onClick: o[42] || (o[42] = (s) => a(d).reorder("front"))
              }, [
                u(a(qo), { size: 15 })
              ], 8, n1),
              t("button", {
                disabled: !a(pe).length,
                title: "置底",
                "aria-label": "置底",
                onClick: o[43] || (o[43] = (s) => a(d).reorder("back"))
              }, [
                u(a(Bo), { size: 15 })
              ], 8, l1),
              t("button", {
                disabled: !a(pe).length,
                title: "复制 ⌘D",
                "aria-label": "复制组件",
                onClick: o[44] || (o[44] = (...s) => a(d).duplicate && a(d).duplicate(...s))
              }, [
                u(a(qt), { size: 15 })
              ], 8, o1),
              t("button", {
                disabled: !a(pe).length,
                title: "删除 Delete",
                "aria-label": "删除组件",
                onClick: o[45] || (o[45] = (...s) => a(d).remove && a(d).remove(...s))
              }, [
                u(a(pt), { size: 15 })
              ], 8, a1)
            ]),
            t("div", null, [
              ne.value ? (r(), m("div", i1, [
                u(a(kl), { size: 12 }),
                t("span", null, C(ie.value ? "智能草稿 · 未应用" : "查看原稿"), 1),
                t("button", {
                  onClick: o[46] || (o[46] = (s) => ie.value = !ie.value)
                }, C(ie.value ? "对比原稿" : "预览草稿"), 1)
              ])) : x("", !0),
              y.value.codeEditor && _e.value && !ne.value ? (r(), m("button", {
                key: 1,
                class: "aw-code-edit-launch",
                "aria-label": "打开前端代码工作区",
                onClick: o[47] || (o[47] = (s) => et())
              }, [
                u(a(Yo), { size: 13 }),
                o[150] || (o[150] = $("代码", -1))
              ])) : x("", !0),
              O.value && !ne.value ? (r(), m("button", {
                key: 2,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前 3D 场景编辑",
                onClick: o[48] || (o[48] = (s) => re())
              }, [
                u(a(Jt), { size: 14 }),
                o[151] || (o[151] = $("场景编辑", -1))
              ])) : x("", !0),
              Tn.value && !ne.value ? (r(), m("button", {
                key: 3,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前组态编辑",
                onClick: o[49] || (o[49] = (s) => An())
              }, [
                u(a(Cn), { size: 14 }),
                o[152] || (o[152] = $("组态编辑", -1))
              ])) : x("", !0),
              t("span", null, C(a(pe).length ? a(pe).length + " 个已选" : dn.value + " 个组件"), 1),
              t("button", {
                title: a(ae) ? "暂停动效" : "播放动效",
                "aria-label": a(ae) ? "暂停动效" : "播放动效",
                onClick: o[50] || (o[50] = (s) => ae.value = !a(ae))
              }, [
                (r(), Z(ze(a(ae) ? a(wl) : a(Sn)), { size: 14 }))
              ], 8, s1),
              t("button", {
                title: M.value ? "收起配置面板" : "展开配置面板",
                "aria-label": "切换配置面板",
                "aria-expanded": M.value,
                "aria-controls": "aw-property-panel",
                onClick: ot
              }, [
                u(a(ha), { size: 16 })
              ], 8, r1)
            ])
          ]),
          a(te) ? (r(), Z(Ra, {
            key: 0,
            ref_key: "editor",
            ref: De,
            project: ne.value && ie.value ? ne.value : a(f),
            readonly: n.readonly || !!ne.value && ie.value,
            "selected-ids": ne.value && ie.value ? [] : a(K),
            playing: a(ae) && !ee.value,
            assets: a(le),
            onSelect: a(d).select,
            onSelection: o[51] || (o[51] = (s) => K.value = s),
            onRecord: a(d).record,
            onTransactionStart: a(d).beginTransaction,
            onTransactionEnd: a(d).commitTransaction,
            onTransactionCancel: a(d).cancelTransaction,
            onContextMenu: Zl,
            onAdd: un
          }, null, 8, ["project", "readonly", "selected-ids", "playing", "assets", "onSelect", "onRecord", "onTransactionStart", "onTransactionEnd", "onTransactionCancel"])) : (r(), m("div", d1, [
            u(a(yl), {
              size: 24,
              class: "spin"
            }),
            o[153] || (o[153] = $("正在恢复你的工作空间 ", -1))
          ])),
          t("button", {
            class: "aw-panel-handle aw-panel-handle-left",
            "aria-label": h.value ? "收起左侧面板" : "展开左侧面板",
            title: h.value ? "收起左侧面板" : "展开左侧面板",
            "aria-expanded": h.value,
            "aria-controls": "aw-library-panel",
            onClick: Y
          }, [
            (r(), Z(ze(h.value ? a(dl) : a(kt)), { size: 14 }))
          ], 8, u1),
          t("button", {
            class: "aw-panel-handle aw-panel-handle-right",
            "aria-label": j.value ? "收起右侧面板" : "展开右侧面板",
            title: j.value ? "收起右侧面板" : "展开右侧面板",
            "aria-expanded": j.value,
            "aria-controls": X.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
            onClick: de
          }, [
            (r(), Z(ze(j.value ? a(kt) : a(dl)), { size: 14 })),
            fe.value && !j.value ? (r(), m("i", p1)) : x("", !0)
          ], 8, m1),
          t("footer", v1, [
            t("span", null, [
              o[154] || (o[154] = t("i", null, null, -1)),
              $(C(a(Le) ? "云端联调模式" : "纯前端展示模式") + " ", 1),
              t("b", null, C(Rn.value > 0 ? "已接入 " + Rn.value + " 个动态数据源" : "本地演示数据"), 1)
            ]),
            t("span", null, [
              o[156] || (o[156] = $("WebGL / SVG / ECharts ", -1)),
              t("button", {
                onClick: o[52] || (o[52] = (s) => ee.value = "help")
              }, [
                u(a(vl), { size: 12 }),
                o[155] || (o[155] = $("快捷键", -1))
              ])
            ])
          ])
        ]),
        ce.value ? oe((r(), Z(er, {
          key: 0,
          onCodeEdit: o[53] || (o[53] = (s) => et(a(Q))),
          onHeaderEdit: o[54] || (o[54] = (s) => en(a(Q))),
          onSceneEdit: o[55] || (o[55] = (s) => re(a(Q))),
          onScadaEdit: o[56] || (o[56] = (s) => An(a(Q))),
          onOpenSources: Ol,
          onClearBg: a(d).clearBackgroundImage,
          id: "aw-property-panel",
          "aria-label": "配置面板",
          project: a(f),
          node: a(Q),
          selected: a(pe),
          count: a(pe).length,
          onRecord: a(d).record,
          onNotify: a(d).notify,
          onAssets: o[57] || (o[57] = (s) => Ht("assets")),
          onClose: Ce
        }, null, 8, ["onClearBg", "project", "node", "selected", "count", "onRecord", "onNotify"])), [
          [el, M.value]
        ]) : x("", !0),
        y.value.ai && H.value ? (r(), Z(a(J), {
          key: 1,
          id: "aw-agent-panel",
          visible: U.value,
          project: a(f),
          revision: a(P),
          "selected-ids": a(K),
          "apply-design": at,
          "undo-design": be,
          onClose: Ce,
          onDraft: qe,
          onBusy: o[58] || (o[58] = (s) => fe.value = s),
          onNotify: a(d).notify
        }, null, 8, ["visible", "project", "revision", "selected-ids", "onNotify"])) : x("", !0),
        h.value || j.value ? (r(), m("button", {
          key: 2,
          class: "aw-panel-backdrop",
          "aria-label": "收起面板并返回画布",
          onClick: o[59] || (o[59] = (s) => {
            h.value = !1, j.value = !1;
          })
        })) : x("", !0)
      ]),
      t("input", {
        ref_key: "fileInput",
        ref: tn,
        type: "file",
        multiple: "",
        accept: ".glb,.gltf,.svg,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm",
        hidden: "",
        onChange: Wl
      }, null, 544),
      t("input", {
        ref_key: "jsonInput",
        ref: nn,
        type: "file",
        accept: ".json,.zip",
        hidden: "",
        onChange: Xl
      }, null, 544),
      u(tl, { name: "aw-toast" }, {
        default: Gt(() => [
          a(Pe) && ee.value !== "scene" && ee.value !== "header" ? (r(), m("div", y1, [
            u(a(Go), { size: 16 }),
            $(C(a(Pe)), 1)
          ])) : x("", !0)
        ]),
        _: 1
      }),
      ee.value === "header" && Ue.value ? (r(), Z(a(Te), {
        key: 0,
        embedded: "",
        "initial-config": Ue.value,
        "target-name": _t.value?.name,
        applying: Be.value,
        onApply: Il,
        onCancel: o[60] || (o[60] = (s) => ee.value = null)
      }, {
        preview: Gt(({ config: s, playing: I }) => [
          u(nl, {
            project: zl(s),
            playing: I,
            assets: a(le),
            mode: "contain"
          }, null, 8, ["project", "playing", "assets"])
        ]),
        _: 1
      }, 8, ["initial-config", "target-name", "applying"])) : x("", !0),
      ee.value === "code" && Je.value ? (r(), Z(a(Fe), {
        key: 1,
        node: Je.value,
        theme: St.value,
        assets: a(le),
        onApply: T,
        onCancel: o[61] || (o[61] = (s) => ee.value = null)
      }, null, 8, ["node", "theme", "assets"])) : x("", !0),
      ee.value === "scene" && _.value ? (r(), Z(a(e), {
        key: 2,
        node: _.value,
        theme: St.value,
        assets: a(le),
        "model-assets": a(ke),
        "upload-models": a(d).addAssets,
        "include-asset": a(d).includeAsset,
        onApply: st,
        onCancel: o[62] || (o[62] = (s) => ee.value = null)
      }, null, 8, ["node", "theme", "assets", "model-assets", "upload-models", "include-asset"])) : x("", !0),
      ee.value === "scada" && Qt.value ? (r(), Z(a(R), {
        key: 3,
        node: Qt.value,
        theme: St.value,
        "screen-bg": a(f).background?.color || St.value.bg,
        sources: a(f).dataSources,
        variables: { ...a(f).variables, projectId: a(f).id },
        onApply: o[63] || (o[63] = (s) => Nn(s, !0)),
        onSave: o[64] || (o[64] = (s) => Nn(s, !1)),
        onCancel: o[65] || (o[65] = (s) => ee.value = null)
      }, null, 8, ["node", "theme", "screen-bg", "sources", "variables"])) : x("", !0),
      ee.value === "preview" ? (r(), m("div", {
        key: 4,
        class: "aw-modal-backdrop preview-backdrop",
        onClick: o[71] || (o[71] = Me((s) => ee.value = null, ["self"]))
      }, [
        t("section", c1, [
          t("header", null, [
            t("div", null, [
              o[157] || (o[157] = t("span", { class: "aw-live-dot" }, null, -1)),
              t("strong", null, C(a(f).name), 1),
              o[158] || (o[158] = t("span", null, "实时预览 · 点击组件体验交互联动", -1))
            ]),
            t("div", null, [
              oe(t("select", {
                "onUpdate:modelValue": o[66] || (o[66] = (s) => a(f).fit = s),
                "aria-label": "预览适配方式"
              }, [...o[159] || (o[159] = [
                t("option", { value: "contain" }, "等比适应", -1),
                t("option", { value: "cover" }, "全屏铺满", -1),
                t("option", { value: "width" }, "宽度适应", -1),
                t("option", { value: "stretch" }, "拉伸填满", -1)
              ])], 512), [
                [Yt, a(f).fit]
              ]),
              n.embedded ? x("", !0) : (r(), m("button", {
                key: 0,
                title: "在新标签页全屏独立运行",
                "aria-label": "新窗口独立运行",
                onClick: mn
              }, [
                u(a(gn), { size: 15 })
              ])),
              t("button", {
                "aria-label": "预览全屏",
                onClick: o[67] || (o[67] = (s) => s.currentTarget.closest("section").requestFullscreen?.())
              }, [
                u(a(fl), { size: 16 })
              ]),
              t("button", {
                "aria-label": "关闭预览",
                onClick: o[68] || (o[68] = (s) => ee.value = null)
              }, [
                u(a(It), { size: 19 })
              ])
            ])
          ]),
          u(nl, {
            project: a(f),
            playing: a(ae),
            assets: a(le),
            request: a(b).request,
            "transform-response": a(b).transformResponse,
            "asset-base-url": a(b).assetBaseUrl,
            onWidgetAction: o[69] || (o[69] = (s) => c("widget-action", s))
          }, null, 8, ["project", "playing", "assets", "request", "transform-response", "asset-base-url"]),
          t("footer", null, [
            o[160] || (o[160] = t("span", null, "真实场景交互 · 配置即所见", -1)),
            t("button", {
              onClick: o[70] || (o[70] = (s) => ae.value = !a(ae))
            }, [
              (r(), Z(ze(a(ae) ? a(wl) : a(Sn)), { size: 14 })),
              $(C(a(ae) ? "暂停动效" : "播放动效"), 1)
            ])
          ])
        ])
      ])) : x("", !0),
      y.value.publish && ee.value === "publish" ? (r(), m("div", {
        key: 5,
        class: "aw-modal-backdrop",
        onClick: o[74] || (o[74] = Me((s) => !xe.value && (ee.value = null), ["self"]))
      }, [
        t("section", f1, [
          t("header", null, [
            t("div", null, [
              u(a(wn), { size: 17 }),
              o[161] || (o[161] = t("strong", null, "让你的设计，被看见。", -1))
            ]),
            t("button", {
              "aria-label": "关闭发布",
              disabled: xe.value,
              onClick: o[72] || (o[72] = (s) => ee.value = null)
            }, [
              u(a(It), { size: 18 })
            ], 8, g1)
          ]),
          t("div", b1, [
            t("div", w1, [
              t("span", null, [
                u(a(gl), {
                  size: 24,
                  "stroke-width": 1.3
                })
              ]),
              t("div", null, [
                t("strong", null, C(a(f).name), 1),
                t("small", null, C(a(f).width) + " × " + C(a(f).height) + " · " + C(dn.value) + " 个组件", 1)
              ]),
              o[162] || (o[162] = t("i", null, "READY", -1))
            ]),
            ft.value ? (r(), m(E, { key: 1 }, [
              t("div", j1, [
                u(a(Ko), {
                  size: 30,
                  "stroke-width": 1.3
                }),
                o[167] || (o[167] = t("h3", null, "已经准备好，与你的观众见面。", -1)),
                o[168] || (o[168] = t("p", null, "大屏已发布，访问权限已在服务端生效。", -1))
              ]),
              t("label", U1, [
                t("input", {
                  value: ft.value,
                  "aria-label": "大屏分享链接",
                  readonly: ""
                }, null, 8, L1),
                t("button", { onClick: lo }, [
                  u(a(qt), { size: 15 })
                ])
              ]),
              nt.value === "token" ? (r(), m("p", z1, " 该链接含访问令牌，请仅分享给需要查看的人。重新发布将更新令牌。 ")) : x("", !0),
              t("a", {
                href: ft.value,
                class: "aw-primary wide",
                target: "_blank",
                rel: "noopener"
              }, [
                o[169] || (o[169] = $("打开已发布大屏 ", -1)),
                u(a(Xe), { size: 14 })
              ], 8, I1)
            ], 64)) : (r(), m(E, { key: 0 }, [
              o[166] || (o[166] = t("p", { class: "aw-publish-label" }, "选择访问方式", -1)),
              t("div", k1, [
                (r(!0), m(E, null, W([
                  { id: "public", name: "公开分享", icon: a(Qo), description: "持有链接即可查看" },
                  {
                    id: "password",
                    name: "密码查看",
                    icon: a(cl),
                    description: "输入正确密码后查看"
                  },
                  {
                    id: "token",
                    name: "Token 验证",
                    icon: a(Ca),
                    description: "使用独立访问令牌"
                  }
                ], (s) => (r(), m("button", {
                  class: ye({ active: nt.value === s.id }),
                  onClick: (I) => nt.value = s.id
                }, [
                  (r(), Z(ze(s.icon), { size: 18 })),
                  t("strong", null, C(s.name), 1),
                  t("span", null, C(s.description), 1),
                  nt.value === s.id ? (r(), Z(a(Vn), {
                    key: 0,
                    size: 13
                  })) : x("", !0)
                ], 10, h1))), 256))
              ]),
              nt.value === "password" ? (r(), m("label", x1, [
                o[163] || (o[163] = $("查看密码", -1)),
                oe(t("input", {
                  "onUpdate:modelValue": o[73] || (o[73] = (s) => $t.value = s),
                  type: "password",
                  minlength: "6",
                  autocomplete: "new-password",
                  placeholder: "设置至少 6 位密码",
                  "aria-label": "大屏查看密码"
                }, null, 512), [
                  [ue, $t.value]
                ])
              ])) : x("", !0),
              t("div", C1, [
                u(a(bn), { size: 15 }),
                o[164] || (o[164] = t("p", null, "发布时自动保存云端快照，可在历史中恢复。上传素材会同步到你的账号。", -1))
              ]),
              gt.value ? x("", !0) : (r(), m("div", V1, [
                u(a(da), { size: 16 }),
                t("div", null, [
                  t("strong", null, C(a(ol) ? "当前为静态托管本机模式" : a(Le) ? "登录后发布并同步到云端" : "当前为纯前端本地独立运行模式"), 1),
                  t("p", null, C(a(ol) ? "可编辑、预览和导出项目；云端保存、SQL 与受保护分享需要连接独立后端服务。" : a(Le) ? "编辑与本机保存无需登录。" : "编辑、本地预览、IndexedDB 自动保存、快照与 JSON/ZIP 导出均可离线使用；如需云端发布，请在 .env.local 设置 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server。"), 1),
                  a(Le) ? (r(), m("a", {
                    key: 0,
                    href: Vt.value?.signInUrl || "/signin-with-chatgpt?return_to=%2F",
                    target: "_top"
                  }, [
                    o[165] || (o[165] = $("使用 ChatGPT 登录 ", -1)),
                    u(a(Xe), { size: 13 })
                  ], 8, $1)) : x("", !0)
                ])
              ])),
              dt.value ? (r(), m("p", M1, C(dt.value), 1)) : x("", !0),
              t("button", {
                class: "aw-primary wide publish-action",
                disabled: xe.value || !gt.value,
                onClick: no
              }, [
                (r(), Z(ze(xe.value ? a(yl) : a(wn)), {
                  class: ye({ spin: xe.value }),
                  size: 15
                }, null, 8, ["class"])),
                $(C(xe.value ? "正在同步素材并发布…" : "发布这个大屏"), 1)
              ], 8, S1)
            ], 64))
          ])
        ])
      ])) : x("", !0),
      ee.value === "help" ? (r(), m("div", {
        key: 6,
        class: "aw-modal-backdrop",
        onClick: o[76] || (o[76] = Me((s) => ee.value = null, ["self"]))
      }, [
        t("section", E1, [
          t("header", null, [
            t("div", null, [
              u(a(vl), { size: 18 }),
              o[170] || (o[170] = t("strong", null, "让灵感，少一些等待。", -1))
            ]),
            t("button", {
              "aria-label": "关闭帮助",
              onClick: o[75] || (o[75] = (s) => ee.value = null)
            }, [
              u(a(It), { size: 18 })
            ])
          ]),
          t("div", null, [
            t("p", null, C(a(Le) ? "拖入组件 → 配置样式与数据 → 实时预览 → 发布分享" : "拖入组件 → 配置样式与数据 → 实时预览 → 导出配置"), 1),
            t("dl", null, [
              (r(), m(E, null, W([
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
              ], ([s, I]) => (r(), m(E, null, [
                t("dt", null, C(s), 1),
                t("dd", null, C(I), 1)
              ], 64))), 64))
            ]),
            o[176] || (o[176] = t("p", null, "Windows / Linux 使用 Ctrl 替代 ⌘。所有演示数据均可替换为真实数据源。", -1)),
            t("div", P1, [
              t("a", {
                href: a(Ne)("/header-studio/"),
                target: "_blank"
              }, [
                o[171] || (o[171] = $("Header Studio ", -1)),
                u(a(Xe), { size: 12 })
              ], 8, T1),
              t("a", {
                href: a(Ne)("/city/"),
                target: "_blank"
              }, [
                o[172] || (o[172] = $("城市大屏 ", -1)),
                u(a(Xe), { size: 12 })
              ], 8, A1),
              t("a", {
                href: a(Ne)("/demo01/"),
                target: "_blank"
              }, [
                o[173] || (o[173] = $("农业 ", -1)),
                u(a(Xe), { size: 12 })
              ], 8, N1),
              t("a", {
                href: a(Ne)("/demo02/"),
                target: "_blank"
              }, [
                o[174] || (o[174] = $("工业 ", -1)),
                u(a(Xe), { size: 12 })
              ], 8, D1),
              t("a", {
                href: a(Ne)("/demo03/"),
                target: "_blank"
              }, [
                o[175] || (o[175] = $("园区 ", -1)),
                u(a(Xe), { size: 12 })
              ], 8, O1)
            ])
          ])
        ])
      ])) : x("", !0),
      Ve.value ? (r(), m("div", {
        key: 7,
        class: "aw-context-menu",
        role: "menu",
        "aria-label": "画布快捷菜单",
        style: Se({ left: Ve.value.x + "px", top: Ve.value.y + "px" })
      }, [
        a(pe).length ? (r(), m(E, { key: 0 }, [
          t("button", {
            onClick: o[77] || (o[77] = (s) => {
              a(d).duplicate(), Ve.value = null;
            })
          }, [...o[177] || (o[177] = [
            t("span", null, "复制组件", -1),
            t("small", null, "⌘D", -1)
          ])]),
          t("button", {
            onClick: o[78] || (o[78] = (s) => {
              a(d).reorder("up"), Ve.value = null;
            })
          }, [...o[178] || (o[178] = [
            t("span", null, "上移一层", -1)
          ])]),
          t("button", {
            onClick: o[79] || (o[79] = (s) => {
              a(d).reorder("down"), Ve.value = null;
            })
          }, [...o[179] || (o[179] = [
            t("span", null, "下移一层", -1)
          ])]),
          t("button", {
            onClick: o[80] || (o[80] = (s) => {
              a(d).reorder("front"), Ve.value = null;
            })
          }, [...o[180] || (o[180] = [
            t("span", null, "置于顶层", -1)
          ])]),
          t("button", {
            onClick: o[81] || (o[81] = (s) => {
              a(d).reorder("back"), Ve.value = null;
            })
          }, [...o[181] || (o[181] = [
            t("span", null, "置于底层", -1)
          ])]),
          o[185] || (o[185] = t("i", null, null, -1)),
          a(pe).length >= 2 ? (r(), m("button", {
            key: 0,
            onClick: o[82] || (o[82] = (s) => {
              a(d).group(), Ve.value = null;
            })
          }, [...o[182] || (o[182] = [
            t("span", null, "组合组件", -1),
            t("small", null, "⌘G", -1)
          ])])) : x("", !0),
          a(pe).some((s) => s.group) ? (r(), m("button", {
            key: 1,
            onClick: o[83] || (o[83] = (s) => {
              a(d).ungroup(), Ve.value = null;
            })
          }, [...o[183] || (o[183] = [
            t("span", null, "取消组合", -1),
            t("small", null, "⌘⇧G", -1)
          ])])) : x("", !0),
          a(Q) ? (r(), m("button", {
            key: 2,
            onClick: o[84] || (o[84] = (s) => {
              qn(a(Q)), Ve.value = null;
            })
          }, [
            t("span", null, C(a(Q).locked ? "解锁组件" : "锁定组件"), 1)
          ])) : x("", !0),
          t("button", {
            class: "danger",
            onClick: o[85] || (o[85] = (s) => {
              a(d).remove(), Ve.value = null;
            })
          }, [...o[184] || (o[184] = [
            t("span", null, "删除组件", -1),
            t("small", null, "Del", -1)
          ])])
        ], 64)) : (r(), m(E, { key: 1 }, [
          t("button", {
            onClick: o[86] || (o[86] = (s) => {
              mn(), Ve.value = null;
            })
          }, [...o[186] || (o[186] = [
            t("span", null, "新窗口全屏运行", -1)
          ])]),
          t("button", {
            onClick: o[87] || (o[87] = (s) => {
              Rt(), Ve.value = null;
            })
          }, [...o[187] || (o[187] = [
            t("span", null, "保存设计快照", -1)
          ])]),
          t("button", {
            onClick: o[88] || (o[88] = (s) => {
              K.value = a(f).nodes.filter((I) => !I.locked && I.visible).map((I) => I.id), Ve.value = null;
            })
          }, [...o[188] || (o[188] = [
            t("span", null, "全选可用组件", -1),
            t("small", null, "⌘A", -1)
          ])])
        ], 64))
      ], 4)) : x("", !0)
    ], 10, fd));
  }
}, Q1 = ro({
  name: "AstraWorkbench",
  inheritAttrs: !1,
  props: {
    embedded: { type: Boolean, default: !0 }
  },
  setup(n, { attrs: D, slots: v, expose: i }) {
    const c = z(null);
    return i({
      save: () => c.value?.save?.(),
      getProject: () => c.value?.getProject?.(),
      setProject: (b, B) => c.value?.setProject?.(b, B),
      undo: () => c.value?.undo?.(),
      redo: () => c.value?.redo?.(),
      applyTemplate: (b) => c.value?.applyTemplate?.(b),
      notify: (b) => c.value?.notify?.(b),
      setUiTheme: (b) => c.value?.setUiTheme?.(b)
    }), () => uo(H1, { ...D, embedded: n.embedded, ref: c }, v);
  }
});
export {
  Q1 as A,
  Fo as B,
  Yo as C,
  $n as D,
  ul as E,
  ml as F,
  ta as G,
  Ei as H,
  oa as I,
  Y1 as J,
  vl as K,
  yl as L,
  pa as M,
  Zo as N,
  g as O,
  Sn as P,
  Jt as Q,
  wa as R,
  ka as S,
  pt as T,
  Et as U,
  cl as V,
  ra as W,
  Bo as X,
  H1 as _,
  Vn as a,
  He as b,
  wl as c,
  jn as d,
  jl as e,
  Mn as f,
  kt as g,
  rl as h,
  ia as i,
  ea as j,
  $a as k,
  ba as l,
  Ul as m,
  ua as n,
  va as o,
  Va as p,
  qt as q,
  Go as r,
  aa as s,
  Z1 as t,
  ja as u,
  X1 as v,
  kl as w,
  ha as x,
  Ca as y,
  Ko as z
};
