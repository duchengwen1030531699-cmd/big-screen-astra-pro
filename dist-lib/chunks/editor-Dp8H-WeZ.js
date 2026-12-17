import { ref as U, computed as K, watch as Pe, onBeforeUnmount as $n, toRaw as Gn, onMounted as fl, openBlock as r, createElementBlock as m, createElementVNode as t, Fragment as z, renderList as X, normalizeStyle as Se, toDisplayString as V, withModifiers as Ve, normalizeClass as pe, createVNode as u, withCtx as yn, createCommentVNode as x, createTextVNode as C, nextTick as St, unref as a, createBlock as Y, resolveDynamicComponent as Le, withDirectives as oe, vModelText as me, vModelSelect as Ft, createStaticVNode as Gl, defineAsyncComponent as $t, shallowRef as Kl, renderSlot as an, withKeys as Mt, vShow as Kn, Transition as Wl, defineComponent as Xl, h as Zl } from "vue";
import { _ as Yl, b as Mn, r as cl, H as Ql, k as Bt, j as _l, x as eo, l as Wn, t as to, o as no, a as Xn } from "./ScreenPlayer-DRfxYDa_.js";
import { K as Sn, L as Oe, f as fn, y as ct, ae as lo, P as gt, n as oo, b as ao, k as cn, an as io, ah as gl, E as Te, am as so, F as ro, G as uo, B as mo, H as jn, a0 as sn, $ as Zn, Z as bl, h as Un, e as rn, I as dt, d as po, R as Gt, ag as gn, v as Jt, w as vo, D as yo, aj as Ue, a as fo, q as co, ai as Yn, a4 as tt, a3 as go } from "./context-BTsW59Bx.js";
import { m as qt, c as bo, r as ko, D as Qn, t as Dt } from "./ui-themes-DyiAeB3X.js";
import { a as dn, l as wo, X as Ut, A as Ke } from "./geography-B0ky-1NP.js";
import { c as T } from "./createLucideIcon-CtAN6t5w.js";
import { l as ho, b as xo, n as _n, p as Co } from "./component-loader-DghWXccx.js";
import { W as bn } from "./workflow-Bb9RuY1G.js";
const Vo = T("AlignCenterIcon", [
  ["path", { d: "M17 12H7", key: "16if0g" }],
  ["path", { d: "M19 18H5", key: "18s9l3" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const $o = T("AlignEndVerticalIcon", [
  ["rect", { width: "16", height: "6", x: "2", y: "4", rx: "2", key: "10wcwx" }],
  ["rect", { width: "9", height: "6", x: "9", y: "14", rx: "2", key: "4p5bwg" }],
  ["path", { d: "M22 22V2", key: "12ipfv" }]
]);
const el = T("AlignLeftIcon", [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const Mo = T("AlignRightIcon", [
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M21 18H7", key: "1ygte8" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const So = T("AlignStartVerticalIcon", [
  ["rect", { width: "9", height: "6", x: "6", y: "14", rx: "2", key: "lpm2y7" }],
  ["rect", { width: "16", height: "6", x: "6", y: "4", rx: "2", key: "rdj6ps" }],
  ["path", { d: "M2 2v20", key: "1ivd8o" }]
]);
const jo = T("AlignVerticalJustifyCenterIcon", [
  ["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2", key: "1i8z2d" }],
  ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2", key: "ypihtt" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
const Uo = T("ArrowDownToLineIcon", [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
]);
const Lo = T("ArrowDownIcon", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const zo = T("ArrowUpToLineIcon", [
  ["path", { d: "M5 3h14", key: "7usisc" }],
  ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
  ["path", { d: "M12 7v14", key: "1akyts" }]
]);
const Io = T("ArrowUpIcon", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const un = T("BlocksIcon", [
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  [
    "path",
    {
      d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
      key: "1fpvtg"
    }
  ]
]);
const Ot = T("BoxIcon", [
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
const Eo = T("CheckCheckIcon", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const kn = T("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const tl = T("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const nl = T("ChevronLeftIcon", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const bt = T("ChevronRightIcon", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const Po = T("CircleCheckIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Ao = T("CircleHelpIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const To = T("CloudUploadIcon", [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
]);
const No = T("CloudIcon", [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
]);
const Do = T("CodeXmlIcon", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
]);
const Ht = T("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const kt = T("DatabaseIcon", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
const wn = T("DownloadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const Oo = T("EarthIcon", [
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
const Ho = T("EllipsisIcon", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
const mn = T("ExternalLinkIcon", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const Ro = T("EyeOffIcon", [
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
const ll = T("EyeIcon", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const ol = T("FileJsonIcon", [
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
const al = T("FolderOpenIcon", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Bo = T("Grid2x2Icon", [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
]);
const Jo = T("GroupIcon", [
  ["path", { d: "M3 7V5c0-1.1.9-2 2-2h2", key: "adw53z" }],
  ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2", key: "an4l38" }],
  ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2", key: "144t0e" }],
  ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2", key: "rtnfgi" }],
  ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1", key: "1eyiv7" }],
  ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1", key: "1qlmkx" }]
]);
const qo = T("HandIcon", [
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
const pn = T("HistoryIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
const Fo = T("ImageIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
const Go = T("InfoIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
]);
const il = T("KeyboardIcon", [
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
const Ko = T("LayersIcon", [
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
const Wo = T("LayoutTemplateIcon", [
  ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
  ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
  ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
]);
const sl = T("LoaderCircleIcon", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Xo = T("LockOpenIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
]);
const rl = T("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
const Zo = T("LogInIcon", [
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
  ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
  ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }]
]);
const Yo = T("MagnetIcon", [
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
const dl = T("Maximize2Icon", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const Qo = T("Minimize2Icon", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const ul = T("MonitorIcon", [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
]);
const _o = T("MousePointer2Icon", [
  [
    "path",
    {
      d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
      key: "edeuup"
    }
  ]
]);
const ea = T("MoveHorizontalIcon", [
  ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }]
]);
const ta = T("MoveVerticalIcon", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m8 18 4 4 4-4", key: "bh5tu3" }],
  ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }]
]);
const na = T("PaintbrushIcon", [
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
const ml = T("PanelLeftIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
const la = T("PanelRightIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const hn = T("PanelTopIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }]
]);
const pl = T("PauseIcon", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
const oa = T("PencilIcon", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const xn = T("PlayIcon", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
const Be = T("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const aa = T("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
const ia = T("RotateCcwIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const kl = T("SaveIcon", [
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
const sa = T("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
const ra = T("Settings2Icon", [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const da = T("ShapesIcon", [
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
const vn = T("Share2Icon", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
const ua = T("ShieldCheckIcon", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const ma = T("SlidersHorizontalIcon", [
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
const vl = T("SparklesIcon", [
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
const ut = T("Trash2Icon", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const pa = T("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const va = T("UngroupIcon", [
  ["rect", { width: "8", height: "6", x: "5", y: "4", rx: "1", key: "nzclkv" }],
  ["rect", { width: "8", height: "6", x: "11", y: "14", rx: "1", key: "4tytwb" }]
]);
const Lt = T("UploadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
const ya = T("VideoIcon", [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
]);
function fa(l = {}) {
  const O = Sn({ storage: l.storage, registry: l.registry }), v = O.storage, i = O.registry, f = U(
    /** @type {AstraProject} */
    l.initialProject ? Oe(JSON.parse(JSON.stringify(l.initialProject)), { registry: i }) : qt()
  ), k = U(
    /** @type {string[]} */
    []
  ), q = U(!1), L = U(!0), y = U(!1), c = U(
    /** @type {Record<string, string>} */
    {}
  ), F = U(
    /** @type {any[]} */
    []
  ), J = U(
    /** @type {any[]} */
    []
  ), P = U(
    /** @type {any[]} */
    []
  ), h = U("正在恢复项目"), M = U(""), re = U(0), ae = U(0), D = bo();
  let ve, Q, S = !1, R = 0;
  const ie = (w, $ = "更新画布") => typeof w == "string" && w.trim() ? w : $;
  function N() {
    q.value && (h.value = "正在保存…", clearTimeout(ve), ve = setTimeout(je, 650));
  }
  const be = () => JSON.parse(JSON.stringify(Gn(f.value))), ce = K(
    () => f.value.nodes.filter((w) => k.value.includes(w.id))
  ), We = K(() => ce.value.length === 1 ? ce.value[0] : null), $e = K(() => fn(ce.value));
  function _(w) {
    M.value = w, clearTimeout(Q), Q = setTimeout(() => M.value = "", 3200);
  }
  function ue(w = "更新画布") {
    const $ = D.record(f.value, ie(w));
    return $ && (ae.value += 1), $;
  }
  function nt(w = "批量操作") {
    D.beginTransaction(ie(w, "批量操作")), ae.value += 1;
  }
  function Xe(w) {
    const $ = typeof w == "string" && w.trim() ? w : void 0, E = D.commitTransaction(f.value, $);
    return ae.value += 1, E && (l.onChange?.(be()), N()), E;
  }
  function Je() {
    D.cancelTransaction(), ae.value += 1;
  }
  function lt() {
    const w = D.undo();
    if (!w) return;
    ae.value += 1;
    const $ = JSON.stringify(f.value.assets);
    f.value = w, $ !== JSON.stringify(f.value.assets) && we().catch(() => _("素材恢复失败，请重新打开项目")), k.value = k.value.filter(
      (E) => f.value.nodes.some((H) => H.id === E)
    );
  }
  function ke() {
    const w = D.redo();
    if (!w) return;
    ae.value += 1;
    const $ = JSON.stringify(f.value.assets);
    f.value = w, $ !== JSON.stringify(f.value.assets) && we().catch(() => _("素材恢复失败，请重新打开项目")), k.value = k.value.filter(
      (E) => f.value.nodes.some((H) => H.id === E)
    );
  }
  async function Ee() {
    let w = !1;
    try {
      if (l.initialProject)
        f.value = Oe(JSON.parse(JSON.stringify(l.initialProject)), {
          registry: i
        }), w = !0;
      else if (l.autoHydrate !== !1) {
        const te = await v.getActiveProjectId?.(), de = te ? await v.getProject(te) : null;
        if (de)
          try {
            f.value = Oe(de, { registry: i }), w = !0;
          } catch (at) {
            _(at.message || "上次项目无法载入");
          }
      }
      const [$, E, H] = await Promise.all([
        v.listAssets().catch(() => []),
        v.listProjects().catch(() => []),
        v.listSnapshots(f.value.id).catch(() => [])
      ]);
      F.value = $, await we(), J.value = [...E].sort((te, de) => (de.updatedAt || 0) - (te.updatedAt || 0)), P.value = H.filter((te) => te.projectId === f.value.id).sort((te, de) => (de.createdAt || 0) - (te.createdAt || 0)), h.value = w ? "已恢复上次设计" : "所有修改自动保存";
    } catch {
      _("本机存储不可用，请及时导出配置"), h.value = "存储不可用";
    }
    q.value = !0, ue();
  }
  async function we() {
    const w = ++R, $ = await v.resolveAssets(f.value.assets);
    if (S || w !== R) {
      ct($);
      return;
    }
    const E = c.value;
    c.value = $, ct(E);
  }
  async function je() {
    if (q.value)
      try {
        const w = { ...be(), updatedAt: Date.now() };
        await v.saveProject(w), await v.setActiveProjectId?.(f.value.id), await l.onSave?.(w), h.value = "已保存到本机";
      } catch {
        h.value = "保存失败，请导出备份";
      }
  }
  Pe(
    f,
    () => {
      re.value++, !(!q.value || D.inTransaction()) && (l.onChange?.(be()), N());
    },
    { deep: !0 }
  );
  function He(w, $ = !1) {
    if (w.locked) return;
    const E = w.group ? f.value.nodes.filter((H) => H.group === w.group && !H.locked).map((H) => H.id) : [w.id];
    if ($) {
      const H = E.every((te) => k.value.includes(te));
      k.value = H ? k.value.filter((te) => !E.includes(te)) : [.../* @__PURE__ */ new Set([...k.value, ...E])];
    } else k.value.includes(w.id) || (k.value = E);
  }
  function qe(w, $) {
    const E = cn(
      w,
      {
        x: $?.x ?? Math.round((f.value.width - 400) / 2),
        y: $?.y ?? Math.round((f.value.height - 300) / 2)
      },
      i
    );
    return w === "header" && (E.x = 0, E.y = 0, E.w = f.value.width), f.value.nodes.push(E), k.value = [E.id], ue(), _("已添加" + E.name), E;
  }
  function Ze() {
    const w = k.value.filter(
      ($) => !f.value.nodes.find((E) => E.id === $)?.locked
    );
    f.value.nodes = f.value.nodes.filter(($) => !w.includes($.id)), k.value = [], ue();
  }
  function Ye() {
    if (!ce.value.length) return;
    const w = /* @__PURE__ */ new Map(), $ = ce.value.map((E) => {
      const H = JSON.parse(JSON.stringify(E));
      return H.id = gt(), H.x += 24, H.y += 24, H.name += " 副本", H.group && (w.has(H.group) || w.set(H.group, gt()), H.group = w.get(H.group)), H;
    });
    f.value.nodes.push(...$), k.value = $.map((E) => E.id), ue();
  }
  function Re() {
    if (ce.value.length < 2) {
      _("选择两个或更多组件后可组合");
      return;
    }
    const w = gt();
    ce.value.forEach(($) => $.group = w), ue(), _("已组合，双击组件可单独选择");
  }
  function Qe() {
    ce.value.forEach((w) => w.group = null), ue();
  }
  function A(w) {
    const $ = new Set(k.value), E = f.value.nodes;
    if (w === "front")
      f.value.nodes = [
        ...E.filter((H) => !$.has(H.id)),
        ...E.filter((H) => $.has(H.id))
      ];
    else if (w === "back")
      f.value.nodes = [
        ...E.filter((H) => $.has(H.id)),
        ...E.filter((H) => !$.has(H.id))
      ];
    else {
      const H = E.map((te, de) => $.has(te.id) ? de : -1).filter((te) => te >= 0);
      w === "up" && H.reverse();
      for (const te of H) {
        const de = w === "up" ? te + 1 : te - 1;
        de >= 0 && de < E.length && !$.has(E[de].id) && ([E[te], E[de]] = [E[de], E[te]]);
      }
    }
    ue();
  }
  function e(w, $) {
    if (!w || !$ || w === $) return;
    const E = [...f.value.nodes], H = E.findIndex((at) => at.id === w), te = E.findIndex((at) => at.id === $);
    if (H < 0 || te < 0) return;
    const [de] = E.splice(H, 1);
    E.splice(te, 0, de), f.value.nodes = E, ue("调整图层顺序");
  }
  function n(w) {
    ao(
      ce.value.filter(($) => !$.locked),
      w,
      f.value
    ), ue();
  }
  function B(w) {
    if (ce.value.length < 3) {
      _("等间距排列需要选择至少三个组件");
      return;
    }
    oo(
      ce.value.filter(($) => !$.locked),
      w
    ), ue();
  }
  async function G(w, $) {
    if ($ !== re.value) throw Error("原稿已经更新，请基于最新画布重新生成");
    const E = Oe(JSON.parse(JSON.stringify(w)), { registry: i }), H = await v.resolveAssets(E.assets);
    if (await je(), S || $ !== re.value)
      throw ct(H), Error("准备应用期间原稿已更新，请保留手动修改后重试");
    ue(), R++;
    const te = c.value;
    return f.value = E, c.value = H, k.value = [], ue(), ct(te), await je(), h.value === "保存失败，请导出备份" && _("已应用，本机保存失败，请导出项目备份"), E;
  }
  async function j(w, { savePrevious: $ = !0 } = {}) {
    $ && await je(), f.value = Oe(w, { registry: i }), k.value = [], D.reset(f.value, "切换项目"), ae.value += 1, await we(), P.value = (await v.listSnapshots(f.value.id).catch(() => [])).filter((E) => E.projectId === f.value.id).sort((E, H) => (H.createdAt || 0) - (E.createdAt || 0)), $ && await je(), J.value = (await v.listProjects().catch(() => [])).sort(
      (E, H) => (H.updatedAt || 0) - (E.updatedAt || 0)
    );
  }
  async function d(w) {
    await j(qt(w)), _("模板已创建，原项目已保存");
  }
  async function b(w) {
    const $ = Oe(JSON.parse(JSON.stringify(w)), { registry: i });
    $.id = gt(), $.name = (($.name || "未命名大屏") + " 副本").slice(0, 80), $.updatedAt = Date.now(), await v.saveProject($), await j($), _("已复制项目「" + $.name + "」");
  }
  async function W(w) {
    if (!w) return;
    await v.deleteProject(w);
    const $ = await v.listSnapshots(w).catch(() => []);
    for (const H of $)
      H.projectId === w && await v.deleteSnapshot(H.id);
    const E = (await v.listProjects().catch(() => [])).filter((H) => H.id !== w).sort((H, te) => (te.updatedAt || 0) - (H.updatedAt || 0));
    if (f.value.id === w) {
      const H = Oe(E.length ? E[0] : qt("blank"), {
        registry: i
      });
      f.value = H, k.value = [], D.reset(f.value, "切换项目"), ae.value += 1, await we(), P.value = (await v.listSnapshots(f.value.id).catch(() => [])).filter((te) => te.projectId === f.value.id).sort((te, de) => (de.createdAt || 0) - (te.createdAt || 0)), await je(), J.value = (await v.listProjects().catch(() => [])).sort(
        (te, de) => (de.updatedAt || 0) - (te.updatedAt || 0)
      );
    } else
      J.value = E;
    _("已删除本地项目");
  }
  async function ee(w) {
    const $ = typeof w == "string" ? w.trim().slice(0, 60) : "", E = {
      id: gt(),
      projectId: f.value.id,
      name: $ || "设计快照 " + (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      createdAt: Date.now(),
      project: be()
    };
    return await v.saveSnapshot(E), P.value.unshift(E), _("快照已保存到本机"), E;
  }
  async function ye(w, $) {
    const E = String($ || "").trim().slice(0, 60);
    if (!E) {
      _("快照名称不能为空");
      return;
    }
    const H = P.value.find((de) => de.id === w);
    if (!H) return;
    const te = { ...JSON.parse(JSON.stringify(Gn(H))), name: E };
    await v.saveSnapshot(te), H.name = E, _("快照已重命名");
  }
  async function ne(w) {
    await v.deleteSnapshot(w), P.value = P.value.filter(($) => $.id !== w), _("快照已删除");
  }
  async function se(w) {
    if (w?.id) {
      if (!f.value.assets.some(($) => $.id === w.id)) {
        const { blob: $, ...E } = w;
        f.value.assets.push(E);
      }
      f.value.background.assetId = w.id, await we(), ue("设置画布背景"), _("已设为画布背景，支持撤销");
    }
  }
  function le() {
    !f.value.background.assetId && !f.value.background.image || (f.value.background.assetId = "", f.value.background.image = "", ue("清除画布背景"), _("已清除画布背景图"));
  }
  async function he(w) {
    f.value = Oe(w.project, { registry: i }), k.value = [], ue(), await we(), _("已恢复快照，可撤销");
  }
  async function xe(w) {
    const $ = [];
    for (const E of w) {
      const H = await v.uploadAsset(E);
      F.value.unshift(H), $.push(H);
      const { blob: te, ...de } = H;
      f.value.assets.push(de);
    }
    return await we(), ue(), _("素材已加入本机素材库"), $;
  }
  async function ze(w) {
    if (!f.value.assets.some(($) => $.id === w.id)) {
      const { blob: $, ...E } = w;
      f.value.assets.push(E), await we();
    }
  }
  function ot(w) {
    if (!f.value.assets.some(($) => $.id === w.id)) {
      const { blob: $, ...E } = w;
      f.value.assets.push(E), we();
    }
    if (w.type === "model") {
      const $ = qe("model");
      $.name = w.name, $.props.assetId = "", $.props.url = "", $.props.poi = [], $.props.camera = [14, 10, 16], $.props.target = [0, 2.5, 0], $.props.sceneObjects = [
        lo("glb", {
          name: w.name,
          assetId: w.id,
          position: [0, 0, 0],
          fitSize: 8
        })
      ];
    } else {
      const $ = qe(
        w.type === "video" ? "video" : w.type === "svg" ? "svg" : "image"
      );
      $.props.assetId = w.id, $.name = w.name;
    }
    ue();
  }
  async function Ie(w) {
    if (f.value.nodes.some(
      ($) => $.props.assetId === w.id || $.props.sceneObjects?.some((E) => E.assetId === w.id)
    ) || f.value.background.assetId === w.id) {
      _("素材正在当前大屏中使用，请先解除引用");
      return;
    }
    await v.deleteAsset(w.id), F.value = F.value.filter(($) => $.id !== w.id), f.value.assets = f.value.assets.filter(($) => $.id !== w.id), await we(), ue();
  }
  return $n(() => {
    S = !0, clearTimeout(ve), clearTimeout(Q), ct(c.value);
  }), Ee(), {
    project: f,
    revision: re,
    commitAgentDraft: G,
    selectedIds: k,
    selected: ce,
    selection: We,
    selectionBounds: $e,
    ready: q,
    playing: L,
    preview: y,
    assetUrls: c,
    libraryAssets: F,
    projects: J,
    snapshots: P,
    saveStatus: h,
    toast: M,
    notify: _,
    record: ue,
    beginTransaction: nt,
    commitTransaction: Xe,
    cancelTransaction: Je,
    inTransaction: K(() => (ae.value, D.inTransaction())),
    undo: lt,
    redo: ke,
    canUndo: K(() => (ae.value, D.canUndo())),
    canRedo: K(() => (ae.value, D.canRedo())),
    historySize: K(() => (ae.value, D.size())),
    historyBytes: K(() => (ae.value, D.totalBytes())),
    historyLabel: K(() => (ae.value, D.currentLabel())),
    select: He,
    add: qe,
    remove: Ze,
    duplicate: Ye,
    group: Re,
    ungroup: Qe,
    reorder: A,
    moveLayer: e,
    align: n,
    distribute: B,
    applyTemplate: d,
    setProject: j,
    duplicateProject: b,
    deleteProject: W,
    snapshot: ee,
    renameSnapshot: ye,
    deleteSnapshot: ne,
    setBackgroundAsset: se,
    clearBackgroundImage: le,
    restoreSnapshot: he,
    addAssets: xe,
    includeAsset: ze,
    useAsset: ot,
    deleteAsset: Ie,
    save: je,
    raw: be
  };
}
async function ca(l) {
  const O = new Uint8Array(await l.arrayBuffer()), v = new DataView(O.buffer), i = new TextDecoder(), f = /* @__PURE__ */ new Map();
  if (O.length > 160 * 1024 * 1024) throw Error("项目包最大 160 MB");
  let k = 0;
  for (; k + 30 <= O.length && v.getUint32(k, !0) === 67324752; ) {
    const L = v.getUint16(k + 8, !0), y = v.getUint32(k + 18, !0), c = v.getUint16(k + 26, !0), F = v.getUint16(k + 28, !0), J = i.decode(O.slice(k + 30, k + 30 + c)), P = k + 30 + c + F;
    if (L !== 0) throw Error("请使用 Astra Studio 导出的原始项目包");
    if (y > 50 * 1024 * 1024 || P + y > O.length || f.size > 501)
      throw Error("项目包数据不完整或过大");
    f.set(J, O.slice(P, P + y)), k = P + y;
  }
  if (!f.has("screen.astra.json")) throw Error("项目包内缺少 screen.astra.json");
  const q = Oe(JSON.parse(i.decode(f.get("screen.astra.json"))));
  for (const L of q.assets) {
    const y = [...f.entries()].find(([c]) => c.startsWith("assets/" + L.id + "-"));
    if (y) {
      let c = new Blob([y[1]], { type: L.mime });
      L.type === "svg" && (c = new Blob([io(await c.text())], { type: "image/svg+xml" })), await gl("assets", { ...L, cloud: !1, url: "", blob: c }), L.cloud = !1, L.url = "";
    }
  }
  return q;
}
const ga = `<script setup>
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
`, ba = `export const WIDTH = 1600;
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
`, ka = `import { pathData, mirrored } from './geometry.js';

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
`, wa = `// One catalogue drives the picker, renderer, config validation and exports.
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
function wl(l, O = null) {
  const v = JSON.stringify(l, null, 2).replaceAll("<", "\\u003c"), i = `<script>
${O ? `import headerBackground from './${O}';
` : ""}const defaultConfig = ${v};
${O ? `defaultConfig.background.url = headerBackground;
` : ""}<\/script>
`, f = (q) => q.replace(/^export\s+/gm, ""), k = f(
    ka.replace(
      /^import\s*\{[^}]*\}\s*from\s*['"]\.\/geometry\.js['"];?/m,
      () => f(ba)
    )
  );
  return i + ga.replace(
    /^import\s*\{\s*sitePath\s*\}\s*from\s*['"]\.\.\/paths\.js['"];?/m,
    "const sitePath = (value) => value;"
  ).replace(
    /^import\s*\{\s*trimLinePaths\s*\}\s*from\s*['"]\.\/pathTrimming(?:\.js)?['"];?/m,
    () => k
  ).replace(
    /^import\s*\{[^}]*\}\s*from\s*['"]\.\/lineEffects(?:\.js)?['"];?/m,
    () => f(wa)
  ).replace(
    /config\s*:\s*\{\s*type\s*:\s*Object\s*,\s*required\s*:\s*true\s*,?\s*\}/,
    "config: { type: Object, default: () => defaultConfig }"
  );
}
function Cn(l, O) {
  const v = URL.createObjectURL(l), i = document.createElement("a");
  i.href = v, i.download = O, i.click(), setTimeout(() => URL.revokeObjectURL(v), 3e4);
}
const yl = new TextEncoder();
function ha(l) {
  let O = 4294967295;
  for (const v of l) {
    O ^= v;
    for (let i = 0; i < 8; i++) O = O >>> 1 ^ (O & 1 ? 3988292384 : 0);
  }
  return (O ^ 4294967295) >>> 0;
}
function hl(l) {
  const O = [], v = [];
  let i = 0, f = 0;
  for (const L of l) {
    const y = yl.encode(L.name), c = typeof L.content == "string" ? yl.encode(L.content) : L.content, F = ha(c), J = new Uint8Array(30 + y.length), P = new DataView(J.buffer);
    P.setUint32(0, 67324752, !0), P.setUint16(4, 20, !0), P.setUint16(6, 2048, !0), P.setUint32(14, F, !0), P.setUint32(18, c.length, !0), P.setUint32(22, c.length, !0), P.setUint16(26, y.length, !0), J.set(y, 30), O.push(J, c);
    const h = new Uint8Array(46 + y.length), M = new DataView(h.buffer);
    M.setUint32(0, 33639248, !0), M.setUint16(4, 20, !0), M.setUint16(6, 20, !0), M.setUint16(8, 2048, !0), M.setUint32(16, F, !0), M.setUint32(20, c.length, !0), M.setUint32(24, c.length, !0), M.setUint16(28, y.length, !0), M.setUint32(42, i, !0), h.set(y, 46), v.push(h), f += h.length, i += J.length + c.length;
  }
  const k = new Uint8Array(22), q = new DataView(k.buffer);
  return q.setUint32(0, 101010256, !0), q.setUint16(8, l.length, !0), q.setUint16(10, l.length, !0), q.setUint32(12, f, !0), q.setUint32(16, i, !0), new Blob([...O, ...v, k], { type: "application/zip" });
}
async function xl(l) {
  const O = await fetch(Te(l.background.url));
  if (!O.ok) throw Error("背景素材未能加载，请检查网络后重试");
  const v = await O.blob(), i = new Uint8Array(await v.arrayBuffer()), f = v.type === "image/jpeg" ? "jpg" : v.type === "image/webp" ? "webp" : "png";
  return { bytes: i, ext: f, blob: v };
}
async function S1(l) {
  const O = await xl(l), v = "header-background." + O.ext;
  return hl([
    {
      name: "DashboardHeader.vue",
      content: wl(
        { ...l, background: { ...l.background, url: v } },
        v
      )
    },
    { name: v, content: O.bytes },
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
async function j1(l) {
  const { blob: O } = await xl(l), v = await new Promise((i, f) => {
    const k = new FileReader();
    k.onload = () => i(k.result), k.onerror = f, k.readAsDataURL(O);
  });
  return wl({ ...l, background: { ...l.background, url: v } });
}
const xa = { class: "aw-editor-region" }, Ca = { class: "aw-ruler-h" }, Va = { class: "aw-ruler-v" }, $a = { class: "aw-selection-label" }, Ma = ["aria-label", "onPointerdown"], Sa = { class: "aw-canvas-floating" }, ja = {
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
  setup(l, { expose: O, emit: v }) {
    const i = l, f = v, k = U(), q = U(), L = U({ width: 0, height: 0 }), y = U(0.4), c = U(1), F = U([]), J = U([]), P = U(null), h = U(!1), M = U(!1), re = U(!1);
    let ae, D = null, ve, Q, S = null, R = !1;
    function ie() {
      try {
        window.getSelection?.()?.removeAllRanges?.();
      } catch {
      }
    }
    function N(j) {
      typeof document < "u" && document.body?.classList?.toggle("aw-canvas-dragging", !!j);
    }
    function be(j) {
      R || (R = !0, f("transaction-start", j));
    }
    function ce() {
      return R ? (R = !1, f("transaction-end"), !0) : !1;
    }
    function We() {
      R && (R = !1, f("transaction-cancel"));
    }
    const $e = K(
      () => i.project.nodes.filter((j) => i.selectedIds.includes(j.id) && j.visible)
    ), _ = K(() => fn($e.value)), ue = K(
      () => Array.from({ length: Math.ceil(i.project.width / 100) + 1 }, (j, d) => d * 100)
    ), nt = K(
      () => Array.from({ length: Math.ceil(i.project.height / 100) + 1 }, (j, d) => d * 100)
    ), Xe = K(
      () => Math.max(44, (L.value.width - i.project.width * y.value) / 2)
    ), Je = K(
      () => Math.max(48, (L.value.height - i.project.height * y.value) / 2)
    ), lt = K(() => so(y.value));
    function ke() {
      if (!k.value) return;
      const j = k.value.getBoundingClientRect();
      L.value = { width: k.value.clientWidth, height: k.value.clientHeight }, y.value = Math.max(
        0.06,
        Math.min((j.width - 88) / i.project.width, (j.height - 100) / i.project.height)
      ) * c.value;
    }
    function Ee(j) {
      const d = q.value.getBoundingClientRect();
      return { x: (j.clientX - d.left) / y.value, y: (j.clientY - d.top) / y.value };
    }
    function we(j) {
      return j.button === 1 || h.value || M.value ? (j.preventDefault(), ie(), N(!0), D = {
        kind: "pan",
        x: j.clientX,
        y: j.clientY,
        left: k.value.scrollLeft,
        top: k.value.scrollTop
      }, re.value = !0, k.value.setPointerCapture(j.pointerId), !0) : !1;
    }
    function je(j, d) {
      we(d) || d.button !== 0 || i.readonly || (d.stopPropagation(), !j.locked && (ie(), S = d.pointerId, f("select", j, d.shiftKey || d.metaKey || d.ctrlKey), St(() => {
        if (S !== d.pointerId) return;
        S = null;
        const b = i.project.nodes.filter((ee) => i.selectedIds.includes(ee.id) && !ee.locked), W = fn(b);
        if (W) {
          D = {
            kind: "move",
            point: Ee(d),
            box: { ...W },
            original: b.map((ee) => ({ id: ee.id, x: ee.x, y: ee.y, w: ee.w, h: ee.h }))
          }, be("移动组件"), N(!0);
          try {
            k.value?.setPointerCapture(d.pointerId);
          } catch {
          }
        }
      })));
    }
    function He(j) {
      if (we(j) || j.button !== 0 || i.readonly || j.target.closest(".aw-screen-widget,.aw-selection")) return;
      ie(), N(!0);
      const d = Ee(j);
      D = { kind: "marquee", point: d, extend: j.shiftKey, previous: [...i.selectedIds] }, j.shiftKey || f("selection", []), P.value = { x: d.x, y: d.y, w: 0, h: 0 }, k.value.setPointerCapture(j.pointerId);
    }
    function qe(j, d) {
      i.readonly || (j.preventDefault(), j.stopPropagation(), _.value && (ie(), N(!0), D = {
        kind: "resize",
        handle: d,
        point: Ee(j),
        box: { ..._.value },
        original: $e.value.filter((b) => !b.locked).map((b) => ({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h }))
      }, be("缩放组件"), k.value.setPointerCapture(j.pointerId)));
    }
    function Ze(j) {
      if (i.readonly || $e.value.length !== 1) return;
      const d = $e.value[0];
      if (d.locked) return;
      j.preventDefault(), j.stopPropagation(), ie(), N(!0);
      const b = d.x + d.w / 2, W = d.y + d.h / 2, ee = Ee(j);
      D = {
        kind: "rotate",
        nodeId: d.id,
        cx: b,
        cy: W,
        startAngle: Math.atan2(ee.y - W, ee.x - b),
        initialRotation: Number(d.rotation || 0)
      }, be("旋转组件"), k.value.setPointerCapture(j.pointerId);
    }
    function Ye(j) {
      if (i.readonly) return;
      const d = j.target.closest?.("[data-node-id]");
      if (d) {
        const b = d.getAttribute("data-node-id"), W = i.project.nodes.find((ee) => ee.id === b);
        W && !i.selectedIds.includes(b) && !W.locked && f("selection", [b]);
      }
      f("context-menu", { x: j.clientX, y: j.clientY, hasTarget: !!d });
    }
    function Re(j) {
      if (!D) return;
      if (D.kind === "pan") {
        k.value.scrollLeft = D.left - (j.clientX - D.x), k.value.scrollTop = D.top - (j.clientY - D.y);
        return;
      }
      const d = Ee(j), b = d.x - (D.point?.x ?? 0), W = d.y - (D.point?.y ?? 0);
      if (D.kind === "rotate") {
        const ne = i.project.nodes.find((he) => he.id === D.nodeId);
        if (!ne) return;
        const se = (Math.atan2(d.y - D.cy, d.x - D.cx) - D.startAngle) * 180 / Math.PI;
        let le = D.initialRotation + se;
        for (le = j.shiftKey ? Math.round(le / 15) * 15 : Math.round(le); le > 180; ) le -= 360;
        for (; le < -180; ) le += 360;
        ne.rotation = le;
        return;
      }
      if (D.kind === "marquee") {
        P.value = {
          x: Math.min(d.x, D.point.x),
          y: Math.min(d.y, D.point.y),
          w: Math.abs(b),
          h: Math.abs(W)
        };
        return;
      }
      const ee = D.original, ye = i.project.nodes.filter((ne) => ee.some((se) => se.id === ne.id));
      if (D.kind === "move") {
        J.value = [];
        let ne = D.box.x + b, se = D.box.y + W;
        if (i.project.snap && !j.altKey) {
          const le = ro(
            { ...D.box, x: ne, y: se },
            i.project.nodes.filter((he) => !ee.some((xe) => xe.id === he.id)),
            i.project.width,
            i.project.height,
            i.project.grid,
            8 / y.value
          );
          ne = le.x, se = le.y, F.value = le.guides;
        } else F.value = [];
        for (const le of ye) {
          const he = ee.find((xe) => xe.id === le.id);
          le.x = Math.round(he.x + ne - D.box.x), le.y = Math.round(he.y + se - D.box.y);
        }
      }
      if (D.kind === "resize") {
        const ne = D.box, se = D.handle;
        let le = ne.x, he = ne.y, xe = ne.w, ze = ne.h;
        if (se.includes("e") && (xe = Math.max(24, ne.w + b)), se.includes("s") && (ze = Math.max(24, ne.h + W)), se.includes("w") && (xe = Math.max(24, ne.w - b), le = ne.x + ne.w - xe), se.includes("n") && (ze = Math.max(24, ne.h - W), he = ne.y + ne.h - ze), j.shiftKey) {
          const Ie = ne.w / ne.h;
          Math.abs(b) > Math.abs(W) ? ze = xe / Ie : xe = ze * Ie, se.includes("w") && (le = ne.x + ne.w - xe), se.includes("n") && (he = ne.y + ne.h - ze);
        }
        if (i.project.snap && !j.altKey) {
          const Ie = i.project.nodes.filter(($) => !ee.some((E) => E.id === $.id)), w = uo(
            { x: le, y: he, w: xe, h: ze },
            se,
            Ie,
            i.project.width,
            i.project.height,
            {
              threshold: 8 / y.value,
              minSize: 24,
              keepAspect: !!j.shiftKey,
              aspectRatio: ne.w / Math.max(1, ne.h)
            }
          );
          le = w.x, he = w.y, xe = w.w, ze = w.h, F.value = w.guides, J.value = w.sizeGuides;
        } else
          F.value = [], J.value = [];
        const ot = ee.map((Ie) => ({ ...Ie }));
        mo(ot, ne, { x: le, y: he, w: xe, h: ze });
        for (const Ie of ye) {
          const w = ot.find(($) => $.id === Ie.id);
          Object.assign(Ie, {
            x: Math.round(w.x),
            y: Math.round(w.y),
            w: Math.round(w.w),
            h: Math.round(w.h)
          });
        }
      }
    }
    function Qe(j) {
      D && (Q = { clientX: j.clientX, clientY: j.clientY, altKey: j.altKey, shiftKey: j.shiftKey }, ve || (ve = requestAnimationFrame(() => {
        ve = null, Re(Q);
      })));
    }
    function A(j) {
      if (S = null, N(!1), !!D) {
        if (ve && (cancelAnimationFrame(ve), ve = null, Re(Q)), D.kind === "marquee") {
          const d = P.value, b = i.project.nodes.filter(
            (W) => W.visible && !W.locked && W.x < d.x + d.w && W.x + W.w > d.x && W.y < d.y + d.h && W.y + W.h > d.y
          ).map((W) => W.id);
          f("selection", D.extend ? [.../* @__PURE__ */ new Set([...D.previous, ...b])] : b);
        } else D.kind !== "pan" && (ce() || f("record"));
        D = null, F.value = [], J.value = [], P.value = null, re.value = !1, k.value?.hasPointerCapture(j.pointerId) && k.value.releasePointerCapture(j.pointerId);
      }
    }
    function e(j) {
      (j.ctrlKey || j.metaKey) && (j.preventDefault(), c.value = Math.min(4, Math.max(0.25, c.value * (j.deltaY > 0 ? 0.93 : 1.07))), ke());
    }
    function n(j) {
      /INPUT|TEXTAREA|SELECT/.test(j.target.tagName) || j.target.isContentEditable || j.code === "Space" && (j.preventDefault(), h.value = j.type === "keydown");
    }
    function B(j) {
      if (j.preventDefault(), i.readonly) return;
      const d = j.dataTransfer.getData("astra/component");
      if (d) {
        const b = Ee(j);
        f("add", d, b);
      }
    }
    fl(() => {
      ae = new ResizeObserver(ke), ae.observe(k.value), k.value.addEventListener("wheel", e, { passive: !1 }), window.addEventListener("keydown", n), window.addEventListener("keyup", n), ke();
    }), Pe(
      () => [i.project.width, i.project.height],
      () => {
        c.value = 1, ke();
      }
    ), $n(() => {
      S = null, N(!1), We(), cancelAnimationFrame(ve), ae?.disconnect(), k.value?.removeEventListener("wheel", e), window.removeEventListener("keydown", n), window.removeEventListener("keyup", n);
    });
    function G(j) {
      c.value = Math.max(0.25, Math.min(4, c.value + j)), ke();
    }
    return O({
      fit() {
        c.value = 1, ke();
      },
      changeZoom: G,
      hand: M
    }), (j, d) => (r(), m("div", xa, [
      d[9] || (d[9] = t("div", {
        class: "aw-ruler-corner",
        "aria-hidden": "true"
      }, "px", -1)),
      t("div", Ca, [
        (r(!0), m(z, null, X(ue.value, (b) => (r(), m("span", {
          key: b,
          style: Se({ left: Xe.value + b * y.value + "px" })
        }, V(b), 5))), 128))
      ]),
      t("div", Va, [
        (r(!0), m(z, null, X(nt.value, (b) => (r(), m("span", {
          key: b,
          style: Se({ top: Je.value + b * y.value + "px" })
        }, V(b), 5))), 128))
      ]),
      t("div", {
        ref_key: "viewport",
        ref: k,
        class: pe(["aw-canvas-viewport", { panning: h.value || M.value || re.value }]),
        onPointerdown: He,
        onPointermove: Qe,
        onPointerup: A,
        onPointercancel: A,
        onSelectstart: d[2] || (d[2] = Ve(() => {
        }, ["prevent"])),
        onDragover: d[3] || (d[3] = Ve(() => {
        }, ["prevent"])),
        onDrop: B
      }, [
        t("div", {
          class: "aw-canvas-space",
          style: Se({
            width: Math.max(l.project.width * y.value + 88, 100) + "px",
            height: Math.max(l.project.height * y.value + 100, 100) + "px"
          })
        }, [
          t("div", {
            ref_key: "stage",
            ref: q,
            class: "aw-stage",
            style: Se({
              width: l.project.width + "px",
              height: l.project.height + "px",
              left: Xe.value + "px",
              top: Je.value + "px",
              transform: `scale(${y.value})`
            }),
            onContextmenu: Ve(Ye, ["prevent"])
          }, [
            u(Yl, {
              project: l.project,
              playing: l.playing,
              assets: l.assets,
              "selected-ids": l.selectedIds,
              interactive: !1,
              onNodeDown: je,
              onNodeDoubleClick: d[1] || (d[1] = (b, W) => {
                W.stopPropagation(), l.readonly || f("selection", [b.id]);
              })
            }, {
              default: yn(() => [
                l.project.grid ? (r(), m("div", {
                  key: 0,
                  class: "aw-editor-grid",
                  style: Se(lt.value)
                }, null, 4)) : x("", !0),
                (r(!0), m(z, null, X(F.value, (b, W) => (r(), m("div", {
                  key: W,
                  class: pe(["aw-alignment-guide", b.axis]),
                  style: Se(b.axis === "x" ? { left: b.position + "px" } : { top: b.position + "px" })
                }, null, 6))), 128)),
                (r(!0), m(z, null, X(J.value, (b, W) => (r(), m("div", {
                  key: "sg-" + W,
                  class: pe(["aw-size-guide", [b.axis, b.source]]),
                  style: Se({
                    left: b.x + "px",
                    top: b.y + "px",
                    width: b.axis === "w" ? b.length + "px" : void 0,
                    height: b.axis === "h" ? b.length + "px" : void 0,
                    "--handle-scale": 1 / y.value
                  })
                }, [
                  t("span", null, V(b.axis === "w" ? "等宽 " : "等高 ") + V(b.value), 1)
                ], 6))), 128)),
                _.value ? (r(), m("div", {
                  key: 1,
                  class: "aw-selection",
                  style: Se({
                    left: _.value.x + "px",
                    top: _.value.y + "px",
                    width: _.value.w + "px",
                    height: _.value.h + "px",
                    "--handle-scale": 1 / y.value
                  })
                }, [
                  t("span", $a, [
                    C(V($e.value.length > 1 ? $e.value.length + " 个组件" : $e.value[0]?.name) + " ", 1),
                    t("i", null, V(Math.round(_.value.w)) + " × " + V(Math.round(_.value.h)), 1)
                  ]),
                  $e.value.length === 1 && !$e.value[0]?.locked ? (r(), m("button", {
                    key: 0,
                    class: "aw-rotate-handle",
                    "aria-label": "旋转组件",
                    title: "拖动旋转（按住 Shift 按 15° 步进）",
                    onPointerdown: d[0] || (d[0] = (b) => Ze(b))
                  }, null, 32)) : x("", !0),
                  (r(), m(z, null, X(["nw", "n", "ne", "e", "se", "s", "sw", "w"], (b) => t("button", {
                    key: b,
                    class: pe(["aw-resize-handle", b]),
                    "aria-label": "从" + b + "方向缩放",
                    onPointerdown: (W) => qe(W, b)
                  }, null, 42, Ma)), 64))
                ], 4)) : x("", !0),
                P.value ? (r(), m("div", {
                  key: 2,
                  class: "aw-marquee",
                  style: Se({
                    left: P.value.x + "px",
                    top: P.value.y + "px",
                    width: P.value.w + "px",
                    height: P.value.h + "px"
                  })
                }, null, 4)) : x("", !0)
              ]),
              _: 1
            }, 8, ["project", "playing", "assets", "selected-ids"])
          ], 36)
        ], 4)
      ], 34),
      t("div", Sa, [
        t("span", null, [
          d[8] || (d[8] = t("i", null, null, -1)),
          C(V(l.project.width) + " × " + V(l.project.height), 1)
        ]),
        t("div", null, [
          t("button", {
            "aria-label": "缩小画布",
            onClick: d[4] || (d[4] = (b) => G(-0.25))
          }, "−"),
          t("button", {
            class: "zoom-value",
            onClick: d[5] || (d[5] = (b) => {
              c.value = 1, ke();
            })
          }, V(Math.round(y.value * 100)) + "%", 1),
          t("button", {
            "aria-label": "放大画布",
            onClick: d[6] || (d[6] = (b) => G(0.25))
          }, "+")
        ]),
        t("button", {
          "aria-label": "适应画布",
          onClick: d[7] || (d[7] = (b) => {
            c.value = 1, ke();
          })
        }, " ⌖ ")
      ]),
      d[10] || (d[10] = t("div", { class: "aw-canvas-hint" }, [
        C(" 拖拽组件开始设计 "),
        t("span", null, "·"),
        C(" Shift 多选 "),
        t("span", null, "·"),
        C(" Space 拖动画布 ")
      ], -1))
    ]));
  }
};
function zt(l) {
  const O = String(l ?? "").trim();
  if (!O || !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(O)) return null;
  const v = Number(O);
  return Number.isFinite(v) ? v : null;
}
function Vn(l) {
  return l == null ? "" : String(l);
}
function Ua(l, { min: O, max: v } = {}) {
  const i = zt(l);
  return i === null || Number.isFinite(O) && i < O || Number.isFinite(v) && i > v ? null : i;
}
function La(l, O, { min: v, max: i } = {}) {
  let f = zt(l) ?? zt(O) ?? (Number.isFinite(v) ? v : 0);
  return Number.isFinite(v) && (f = Math.max(v, f)), Number.isFinite(i) && (f = Math.min(i, f)), f;
}
function za(l, O, v) {
  return v && zt(l) === zt(O) ? l : Vn(O);
}
const Ia = ["checked", "aria-label"], Ea = ["value", "aria-label"], Pa = ["value"], Aa = {
  key: 2,
  class: "aw-range-control"
}, Ta = ["value", "min", "max", "step", "aria-label"], Na = {
  key: 3,
  class: "aw-color-control"
}, Da = ["value", "aria-label"], Oa = ["value", "aria-label"], Ha = {
  key: 4,
  class: "aw-input-unit"
}, Ra = ["type", "value", "min", "max", "step", "aria-label"], Ba = { key: 0 }, g = {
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
    const v = l, i = O;
    function f(P) {
      let h = v.type === "toggle" ? P.target.checked : v.type === "number" || v.type === "range" ? Number(P.target.value) : P.target.value;
      if (typeof h == "number") {
        if (!Number.isFinite(h)) return;
        v.min !== void 0 && (h = Math.max(v.min, h)), v.max !== void 0 && (h = Math.min(v.max, h));
      }
      i("update:modelValue", h);
    }
    const k = U(Vn(v.modelValue));
    let q = !1, L = !1;
    Pe(
      () => v.modelValue,
      (P) => {
        k.value = za(k.value, P, q);
      }
    );
    function y(P) {
      v.type === "number" && (q = !0, L = !1, k.value = P.target.value);
    }
    function c(P) {
      k.value = P.target.value, L = !0;
      const h = Ua(k.value, v);
      h !== null && i("update:modelValue", h);
    }
    function F() {
      const P = La(k.value, v.modelValue, v);
      k.value = Vn(P), L = !1, P !== v.modelValue && i("update:modelValue", P), i("commit");
    }
    function J() {
      v.type === "number" && (L && F(), q = !1);
    }
    return (P, h) => (r(), m("label", {
      class: pe(["aw-control", ["control-" + l.type]])
    }, [
      t("span", null, V(l.label), 1),
      l.type === "toggle" ? (r(), m(z, { key: 0 }, [
        t("input", {
          type: "checkbox",
          checked: l.modelValue,
          "aria-label": l.label,
          onChange: h[0] || (h[0] = (M) => {
            f(M), i("commit");
          })
        }, null, 40, Ia),
        h[7] || (h[7] = t("i", null, null, -1))
      ], 64)) : l.type === "select" ? (r(), m("select", {
        key: 1,
        value: l.modelValue,
        "aria-label": l.label,
        onChange: h[1] || (h[1] = (M) => {
          f(M), i("commit");
        })
      }, [
        (r(!0), m(z, null, X(l.options, (M) => (r(), m("option", {
          key: M.id ?? M,
          value: M.id ?? M
        }, V(M.name ?? M), 9, Pa))), 128))
      ], 40, Ea)) : l.type === "range" ? (r(), m("div", Aa, [
        t("input", {
          type: "range",
          value: l.modelValue,
          min: l.min,
          max: l.max,
          step: l.step,
          "aria-label": l.label,
          onInput: f,
          onChange: h[2] || (h[2] = (M) => i("commit"))
        }, null, 40, Ta),
        t("span", null, V(Number(l.modelValue).toFixed(l.step < 1 ? l.step < 0.1 ? 2 : 1 : 0)) + V(l.unit), 1)
      ])) : l.type === "color" ? (r(), m("div", Na, [
        t("input", {
          type: "color",
          value: l.modelValue,
          "aria-label": l.label,
          onInput: f,
          onChange: h[3] || (h[3] = (M) => i("commit"))
        }, null, 40, Da),
        t("input", {
          value: l.modelValue,
          "aria-label": l.label + " HEX",
          maxlength: "7",
          onChange: h[4] || (h[4] = (M) => /^#[0-9a-f]{6}$/i.test(M.target.value) ? (i("update:modelValue", M.target.value), i("commit")) : M.target.value = l.modelValue)
        }, null, 40, Oa)
      ])) : (r(), m("div", Ha, [
        t("input", {
          type: l.type,
          value: l.type === "number" ? k.value : l.modelValue,
          min: l.min,
          max: l.max,
          step: l.step,
          "aria-label": l.label,
          onFocus: y,
          onInput: h[5] || (h[5] = (M) => l.type === "number" ? c(M) : f(M)),
          onChange: h[6] || (h[6] = (M) => l.type === "number" ? F() : i("commit")),
          onBlur: J
        }, null, 40, Ra),
        l.unit ? (r(), m("small", Ba, V(l.unit), 1)) : x("", !0)
      ]))
    ], 2));
  }
}, Ja = { class: "ha-text" }, qa = ["value"], Fa = { class: "ha-text" }, Ga = ["value"], Ka = { class: "ha-colors" }, Wa = ["value", "aria-label", "onInput"], Xa = ["value", "aria-label", "onChange"], Za = ["open"], Ya = { class: "ha-row" }, Qa = ["value"], _a = ["value"], ei = { class: "ha-row" }, ti = ["value"], ni = ["value"], li = { class: "ha-number" }, oi = ["value", "aria-label", "min", "max", "step", "onInput"], ai = { class: "ha-row ha-toggle" }, ii = ["checked"], si = {
  key: 0,
  class: "ha-row"
}, ri = ["value"], di = { class: "ha-row" }, ui = { class: "ha-range" }, mi = ["value"], pi = { class: "ha-row" }, vi = ["value"], yi = { class: "ha-row" }, fi = { class: "ha-number" }, ci = ["value"], gi = { class: "ha-row" }, bi = ["value"], ki = {
  __name: "HeaderAppearance",
  props: { config: Object, compact: Boolean },
  emits: ["patch", "commit"],
  setup(l, { emit: O }) {
    const v = O;
    function i(L, y) {
      v("patch", { [L]: y });
    }
    const f = [
      ["sans-serif", "系统无衬线"],
      ["PingFang SC", "苹方"],
      ["Microsoft YaHei", "微软雅黑"],
      ["monospace", "等宽字体"],
      ["serif", "衬线字体"]
    ], k = [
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
    function q(L, y, c, F) {
      const J = Number(L.target.value);
      Number.isFinite(J) && i(y, Math.max(c, Math.min(F, J)));
    }
    return (L, y) => (r(), m("div", {
      class: pe(["header-appearance", { "ha-compact": l.compact }])
    }, [
      t("label", Ja, [
        y[18] || (y[18] = C("主标题", -1)),
        t("input", {
          value: l.config.title,
          "aria-label": "主标题",
          maxlength: "160",
          onInput: y[0] || (y[0] = (c) => i("title", c.target.value)),
          onChange: y[1] || (y[1] = (c) => v("commit"))
        }, null, 40, qa)
      ]),
      t("label", Fa, [
        y[19] || (y[19] = C("副标题", -1)),
        t("input", {
          value: l.config.subtitle,
          "aria-label": "副标题",
          maxlength: "160",
          onInput: y[2] || (y[2] = (c) => i("subtitle", c.target.value)),
          onChange: y[3] || (y[3] = (c) => v("commit"))
        }, null, 40, Ga)
      ]),
      t("div", Ka, [
        (r(), m(z, null, X([
          ["titleColor", "标题颜色"],
          ["accent", "副标题颜色"]
        ], ([c, F]) => t("label", { key: c }, [
          C(V(F), 1),
          t("span", null, [
            t("input", {
              type: "color",
              value: l.config[c],
              "aria-label": F,
              onInput: (J) => i(c, J.target.value),
              onChange: y[4] || (y[4] = (J) => v("commit"))
            }, null, 40, Wa),
            t("input", {
              value: l.config[c],
              "aria-label": F + " HEX",
              maxlength: "7",
              onChange: (J) => /^#[0-9a-f]{6}$/i.test(J.target.value) && (i(c, J.target.value), v("commit"))
            }, null, 40, Xa)
          ])
        ])), 64))
      ]),
      t("details", {
        open: !l.compact
      }, [
        y[24] || (y[24] = t("summary", null, [
          C("文字排版与光效 "),
          t("span", null, "TYPOGRAPHY")
        ], -1)),
        t("label", Ya, [
          y[20] || (y[20] = C("字体", -1)),
          t("select", {
            value: l.config.fontFamily,
            "aria-label": "Header 字体",
            onChange: y[5] || (y[5] = (c) => {
              i("fontFamily", c.target.value), v("commit");
            })
          }, [
            (r(), m(z, null, X(f, ([c, F]) => t("option", {
              key: c,
              value: c
            }, V(F), 9, _a)), 64))
          ], 40, Qa)
        ]),
        t("label", ei, [
          y[21] || (y[21] = C("字重", -1)),
          t("select", {
            value: l.config.fontWeight,
            "aria-label": "Header 字重",
            onChange: y[6] || (y[6] = (c) => {
              i("fontWeight", Number(c.target.value)), v("commit");
            })
          }, [
            (r(), m(z, null, X([300, 400, 500, 600, 700], (c) => t("option", {
              key: c,
              value: c
            }, V(c), 9, ni)), 64))
          ], 40, ti)
        ]),
        (r(), m(z, null, X(k, ([c, F, J, P, h, M]) => t("label", {
          key: c,
          class: "ha-row"
        }, [
          C(V(F), 1),
          t("span", li, [
            t("input", {
              type: "number",
              value: l.config[c],
              "aria-label": F,
              min: J,
              max: P,
              step: h,
              onInput: (re) => q(re, c, J, P),
              onChange: y[7] || (y[7] = (re) => v("commit"))
            }, null, 40, oi),
            t("small", null, V(M), 1)
          ])
        ])), 64)),
        t("label", ai, [
          y[22] || (y[22] = C("渐变标题", -1)),
          t("input", {
            type: "checkbox",
            checked: l.config.titleGradient,
            "aria-label": "渐变标题",
            onChange: y[8] || (y[8] = (c) => {
              i("titleGradient", c.target.checked), v("commit");
            })
          }, null, 40, ii)
        ]),
        l.config.titleGradient ? (r(), m("label", si, [
          y[23] || (y[23] = C("渐变终点", -1)),
          t("input", {
            type: "color",
            value: l.config.titleGradientTo,
            "aria-label": "标题渐变终点",
            onInput: y[9] || (y[9] = (c) => i("titleGradientTo", c.target.value)),
            onChange: y[10] || (y[10] = (c) => v("commit"))
          }, null, 40, ri)
        ])) : x("", !0)
      ], 8, Za),
      t("details", null, [
        y[30] || (y[30] = t("summary", null, [
          C("背景与适配 "),
          t("span", null, "COMPOSITION")
        ], -1)),
        t("label", di, [
          y[25] || (y[25] = C("背景可见度", -1)),
          t("span", ui, [
            t("input", {
              type: "range",
              value: l.config.background.opacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "背景可见度",
              onInput: y[11] || (y[11] = (c) => v("patch", {
                background: { ...l.config.background, opacity: Number(c.target.value) }
              })),
              onChange: y[12] || (y[12] = (c) => v("commit"))
            }, null, 40, mi),
            t("small", null, V(Math.round(l.config.background.opacity * 100)) + "%", 1)
          ])
        ]),
        t("label", pi, [
          y[26] || (y[26] = C("画布底色", -1)),
          t("input", {
            type: "color",
            value: l.config.bgColor,
            "aria-label": "画布底色",
            onInput: y[13] || (y[13] = (c) => i("bgColor", c.target.value)),
            onChange: y[14] || (y[14] = (c) => v("commit"))
          }, null, 40, vi)
        ]),
        t("label", yi, [
          y[27] || (y[27] = C("底色透明度", -1)),
          t("span", fi, [
            t("input", {
              type: "number",
              value: l.config.bgOpacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "底色透明度",
              onInput: y[15] || (y[15] = (c) => q(c, "bgOpacity", 0, 1)),
              onChange: y[16] || (y[16] = (c) => v("commit"))
            }, null, 40, ci)
          ])
        ]),
        t("label", gi, [
          y[29] || (y[29] = C("组件适配", -1)),
          t("select", {
            value: l.config.fit,
            "aria-label": "Header 适配方式",
            onChange: y[17] || (y[17] = (c) => {
              i("fit", c.target.value), v("commit");
            })
          }, [...y[28] || (y[28] = [
            t("option", { value: "stretch" }, "填满组件", -1),
            t("option", { value: "contain" }, "等比完整显示", -1),
            t("option", { value: "cover" }, "等比铺满裁切", -1)
          ])], 40, bi)
        ])
      ])
    ], 2));
  }
}, wi = /* @__PURE__ */ Mn(ki, [["__scopeId", "data-v-ba233704"]]), hi = { class: "aw-header-settings" }, xi = { class: "aw-header-sample" }, Ci = { class: "aw-header-flight" }, Vi = { class: "aw-header-config-actions" }, $i = {
  __name: "HeaderSettings",
  props: { node: Object, theme: String },
  emits: ["record", "edit", "notify"],
  setup(l, { emit: O }) {
    const v = l, i = O, f = K(() => cl(v.node, jn(v.theme))), k = K(() => sn.find((P) => P.id === f.value.presetId));
    function q(P) {
      v.node.props.headerConfig || Bt(v.node, f.value), Object.assign(v.node.props.headerConfig, P);
      const h = v.node.props.headerConfig;
      Object.assign(v.node.props, {
        preset: h.presetId,
        text: h.title,
        subtitle: h.subtitle,
        titleSize: h.fontSize
      });
    }
    function L(P) {
      const h = sn.find((M) => M.id === P);
      h && (Bt(v.node, _l(f.value, h)), i("record"));
    }
    function y(P, h) {
      q({ lines: f.value.lines.map((M) => ({ ...M, [P]: h })) }), i("record");
    }
    function c(P) {
      const h = Zn.find((M) => M.id === P);
      h && (q({
        lines: f.value.lines.map((M) => ({
          ...M,
          effect: h.id,
          width: h.width,
          duration: h.duration,
          tail: h.tail,
          glow: h.glow
        }))
      }), i("record"));
    }
    function F() {
      Cn(
        new Blob([JSON.stringify(f.value, null, 2)], { type: "application/json" }),
        "header.config.json"
      );
    }
    async function J(P) {
      const h = P.target.files?.[0];
      if (P.target.value = "", !!h)
        try {
          if (h.size > 6 * 1024 * 1024) throw Error("配置文件最大 6 MB");
          Bt(v.node, bl(JSON.parse(await h.text()))), i("record"), i("notify", "Header 配置已导入，可继续进入设计器编辑");
        } catch (M) {
          i("notify", M.message);
        }
    }
    return (P, h) => (r(), m("div", hi, [
      t("div", xi, [
        u(Ql, {
          config: f.value,
          playing: !1
        }, null, 8, ["config"]),
        t("span", null, V(k.value?.en || "CUSTOM COMPOSITION"), 1)
      ]),
      t("button", {
        class: "aw-header-entry",
        onClick: h[0] || (h[0] = (M) => i("edit"))
      }, [
        t("span", null, [
          u(a(hn), { size: 17 }),
          t("span", null, [
            h[4] || (h[4] = t("strong", null, "进入 Header 设计器", -1)),
            t("small", null, V(f.value.lines.length) + " 条光轨 · 配置双向同步", 1)
          ])
        ]),
        u(a(bt), { size: 16 })
      ]),
      u(g, {
        "model-value": f.value.presetId,
        label: "背景与光轨预设",
        type: "select",
        options: [
          ...f.value.presetId === "custom" ? [{ id: "custom", name: "自定义设计" }] : [],
          ...a(sn).map((M) => ({ id: M.id, name: M.name }))
        ],
        "onUpdate:modelValue": L
      }, null, 8, ["model-value", "options"]),
      h[9] || (h[9] = t("p", { class: "aw-field-note" }, "切换预设保留标题，背景、轮廓与光效成套应用。", -1)),
      u(wi, {
        config: f.value,
        compact: "",
        onPatch: q,
        onCommit: h[1] || (h[1] = (M) => i("record"))
      }, null, 8, ["config"]),
      t("details", Ci, [
        t("summary", null, [
          h[5] || (h[5] = C(" 飞线快捷设置 ", -1)),
          t("span", null, V(f.value.lines.length) + " TRACKS", 1)
        ]),
        u(g, {
          "model-value": new Set(f.value.lines.map((M) => M.effect)).size === 1 ? f.value.lines[0]?.effect : "mixed",
          label: "全部光轨效果",
          type: "select",
          options: [
            { id: "mixed", name: "各轨道独立效果" },
            ...a(Zn).map((M) => ({ id: M.id, name: M.name }))
          ],
          "onUpdate:modelValue": c
        }, null, 8, ["model-value", "options"]),
        u(g, {
          "model-value": f.value.lines[0]?.duration || 5.5,
          label: "统一运动周期",
          min: 1,
          max: 20,
          step: 0.5,
          unit: "s",
          "onUpdate:modelValue": h[2] || (h[2] = (M) => y("duration", M))
        }, null, 8, ["model-value"]),
        u(g, {
          "model-value": f.value.lines.some((M) => M.visible),
          label: "显示飞线",
          type: "toggle",
          "onUpdate:modelValue": h[3] || (h[3] = (M) => y("visible", M))
        }, null, 8, ["model-value"]),
        h[6] || (h[6] = t("p", { class: "aw-field-note" }, "逐条编辑、绘制节点、裁剪和背景上传均可在设计器中完成。", -1))
      ]),
      t("div", Vi, [
        t("button", { onClick: F }, [
          u(a(wn), { size: 12 }),
          h[7] || (h[7] = C("导出配置", -1))
        ]),
        t("label", null, [
          u(a(Lt), { size: 12 }),
          h[8] || (h[8] = C("导入配置", -1)),
          t("input", {
            type: "file",
            accept: ".json,application/json",
            hidden: "",
            onChange: J
          }, null, 32)
        ])
      ])
    ]));
  }
}, Mi = /* @__PURE__ */ Mn($i, [["__scopeId", "data-v-b77f8ded"]]), Si = { class: "aw-inspector" }, ji = { class: "aw-inspector-top" }, Ui = { class: "aw-inspector-tabs" }, Li = ["onClick"], zi = { key: 0 }, Ii = ["disabled"], Ei = { class: "aw-object-name" }, Pi = { class: "aw-inspector-section" }, Ai = { class: "aw-control-grid" }, Ti = {
  key: 0,
  class: "aw-inspector-section"
}, Ni = { class: "aw-data-source-picker" }, Di = ["onClick"], Oi = { class: "aw-control" }, Hi = ["value"], Ri = ["value", "title"], Bi = {
  key: 1,
  class: "aw-field-note"
}, Ji = {
  key: 2,
  class: "aw-form-error"
}, qi = ["disabled"], Fi = { class: "aw-inspector-section" }, Gi = { class: "aw-control-grid" }, Ki = { class: "aw-field-note" }, Wi = {
  key: 1,
  class: "aw-field-note"
}, Xi = {
  key: 0,
  class: "aw-field-note"
}, Zi = { class: "aw-nested-details" }, Yi = { class: "aw-control-grid" }, Qi = {
  key: 8,
  class: "aw-field-note"
}, _i = { class: "aw-nested-details" }, es = { class: "aw-control-grid" }, ts = {
  key: 10,
  class: "aw-nested-details",
  open: ""
}, ns = { class: "aw-control-grid" }, ls = { class: "aw-inspector-section" }, os = { class: "aw-control-grid" }, as = {
  key: 1,
  class: "aw-inspector-section"
}, is = { class: "aw-control-grid" }, ss = { class: "aw-inspector-section" }, rs = { class: "aw-data-source-picker aw-source-modes" }, ds = {
  key: 0,
  class: "aw-form-error"
}, us = {
  key: 1,
  class: "aw-source-binding"
}, ms = ["disabled"], ps = { value: "" }, vs = ["value"], ys = { class: "aw-inspector-section" }, fs = {
  key: 3,
  class: "aw-inspector-section"
}, cs = ["onClick"], gs = { key: 3 }, bs = {
  key: 1,
  class: "aw-inspector-scroll"
}, ks = { class: "aw-canvas-inspector-intro" }, ws = {
  key: 0,
  class: "aw-inspector-section"
}, hs = { class: "aw-control-grid" }, xs = { class: "aw-control-grid" }, Cs = { class: "aw-inspector-section" }, Vs = { class: "aw-control-grid" }, $s = { class: "aw-size-presets" }, Ms = ["onClick"], Ss = { class: "aw-inspector-section" }, js = { class: "aw-theme-grid" }, Us = ["aria-label", "aria-pressed", "onClick"], Ls = { class: "aw-inspector-section" }, zs = { class: "aw-inspector-section" }, Is = ["title"], Es = ["onUpdate:modelValue", "aria-label"], Ps = ["aria-label", "onClick"], As = { class: "aw-var-add" }, Ts = { class: "aw-inspector-section" }, Ns = { class: "aw-nested-details" }, Ds = { class: "aw-matrix" }, Os = ["onUpdate:modelValue", "aria-label"], Hs = { class: "aw-inspector-note" }, Rs = {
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
  setup(l, { emit: O }) {
    const v = l, i = O, f = Sn(), k = K(() => v.node ? f.registry?.getWidget(v.node.type) : null), q = U("style"), L = U(""), y = U(""), c = U(""), F = U("{}"), J = U(""), P = U(""), h = U(""), M = U(""), re = U(1), ae = U(65), D = U(10), ve = U(14), Q = U(""), S = U(""), R = U(400), ie = U(300);
    Pe(
      () => v.selected?.map((A) => A.id).join(","),
      () => {
        const A = v.selected?.[0];
        A && (M.value = A.style?.border ?? "glass", re.value = A.style?.opacity ?? 1, ae.value = A.style?.bgOpacity ?? 65, D.value = A.style?.radius ?? 10, ve.value = A.style?.fontSize ?? 14, Q.value = A.style?.color || "", S.value = A.style?.accent || "", R.value = Math.round(A.w || 400), ie.value = Math.round(A.h || 300));
      },
      { immediate: !0 }
    );
    function N(A, e) {
      const n = (v.selected || []).filter((B) => !B.locked);
      if (n.length) {
        for (const B of n)
          B.style[A] = e;
        i("record");
      }
    }
    function be(A, e) {
      const n = Math.max(20, Math.round(Number(e) || 0)), B = (v.selected || []).filter((G) => !G.locked);
      if (B.length) {
        for (const G of B)
          G[A] = n;
        i("record");
      }
    }
    function ce() {
      const A = P.value.trim();
      if (!/^[a-zA-Z0-9_-]+$/.test(A)) {
        i("notify", "变量名仅支持字母、数字、下划线或短横线");
        return;
      }
      v.project.variables ||= {}, v.project.variables[A] = h.value, P.value = "", h.value = "", i("record"), i("notify", `已添加变量 {{${A}}}`);
    }
    function We(A) {
      v.project.variables && (delete v.project.variables[A], i("record"));
    }
    const $e = U([{ id: "all", name: "全国行政区" }]), _ = U(""), ue = K(
      () => dn[v.node?.props.geoRegion] || v.node?.props.geoRegion || "all"
    );
    Pe(
      () => [v.node?.id, v.node?.props.variant, v.node?.props.geoCountry],
      async ([A, e, n], B, G) => {
        if (!A || e !== "regions") return;
        let j = !0;
        G(() => j = !1), _.value = "";
        try {
          const d = await wo(n);
          j && ($e.value = [
            { id: "all", name: "全国行政区" },
            ...d.features.map((b) => ({
              id: dn[b.properties.shapeName] || b.properties.shapeName,
              name: dn[b.properties.shapeName] || b.properties.shapeName
            }))
          ]);
        } catch {
          j && (_.value = "行政区列表加载失败，请检查网络后重新选择国家。");
        }
      },
      { immediate: !0 }
    );
    function nt(A) {
      A === "regions" && (v.node.props.camera = [0, 61, 53], v.node.props.target = [0, 0, 0], v.node.props.showHUD = !1), A === "machine" && (v.node.props.camera = [-39, 26, 47], v.node.props.target = [-1, 5, 0], v.node.props.energy = !1);
    }
    const Xe = K(() => ["scene", "globe", "model", "map"].includes(v.node?.type)), Je = K(() => (v.node?.props?.scadaProject?.hmi?.views || []).filter((e) => e && (e.type === "svg" || !e.type && typeof e.svgcontent == "string")).map((e) => ({ id: e.id, name: e.name || e.id }))), lt = K(() => {
      const A = [
        { id: "style", name: "样式", icon: na },
        { id: "data", name: "数据", icon: kt },
        { id: "events", name: "交互", icon: bn }
      ];
      return ["custom", "scada"].includes(v.node?.type) ? A.filter((e) => e.id !== "data") : A;
    }), ke = U([]);
    let Ee = 0;
    Pe(
      () => [f.components, v.node?.type === "custom"],
      async ([A, e]) => {
        const n = ++Ee;
        if (ke.value = ho(A), !A || !e) return;
        const B = await xo(A);
        n === Ee && (ke.value = B);
      },
      { immediate: !0 }
    );
    const we = K(() => {
      const A = String(v.node?.props?.componentPath || "").trim();
      if (!A) return "";
      const e = ke.value.find((B) => B.path === A);
      if (e) return e.path;
      const n = _n(A);
      return n && ke.value.find((B) => B.normalized === n)?.path || "";
    });
    function je(A) {
      if (!v.node || !A) return;
      const e = String(v.node.props.componentPath || "").trim(), n = ke.value.find(
        (d) => d.path === e || e && d.normalized === _n(e)
      ), B = ke.value.find((d) => d.path === A);
      v.node.props.componentPath = A;
      const G = String(v.node.name || "").trim();
      if (!G || G === "代码组件" || n && (G === n.name || G === n.label))
        if (B?.name)
          v.node.name = B.name;
        else {
          const b = (String(A).split("/").pop() || "").replace(/\.(?:vue|jsx|tsx|mjs|js|ts)$/i, "");
          b && (v.node.name = b);
        }
      i("record");
    }
    function He() {
      if (!v.node) return;
      const A = Co(F.value);
      if (!A.ok) {
        J.value = A.error;
        return;
      }
      J.value = "";
      const e = JSON.stringify(A.value, null, 2);
      v.node.props.componentProps = e, F.value = e, i("record"), i("notify", "组件参数已更新");
    }
    Pe(
      () => v.node?.id,
      () => {
        v.node?.type === "custom" && q.value === "data" && (q.value = "style"), L.value = JSON.stringify(v.node?.data.rows || [], null, 2), c.value = JSON.stringify(v.node?.props.poi || [], null, 2), F.value = v.node?.props?.componentProps || "{}", y.value = "", J.value = "";
      },
      { immediate: !0 }
    );
    function qe() {
      try {
        const A = JSON.parse(L.value);
        if (!Array.isArray(A)) throw Error("数据应为 JSON 数组");
        if (A.length > 2e3) throw Error("最多支持 2,000 行数据");
        v.node.data.rows = A, ["number", "progress"].includes(v.node.type) && (v.node.props.useDataValue = !0), y.value = "", i("record"), i("notify", "静态数据已更新");
      } catch (A) {
        y.value = A.message;
      }
    }
    function Ze() {
      v.node.events.push({
        id: gt(),
        on: "click",
        action: "filter",
        target: v.project.nodes.find((A) => A.id !== v.node.id)?.id || "*",
        key: "name",
        value: "$name"
      }), i("record");
    }
    function Ye() {
      try {
        const A = JSON.parse(c.value);
        if (!Array.isArray(A) || A.length > 30 || !A.every((e) => typeof e.name == "string" && [e.x, e.y, e.z].every(Number.isFinite)))
          throw Error("请输入最多 30 个标签，包含 name、x、y、z");
        v.node.props.poi = A, i("record"), i("notify", "POI 标签已更新");
      } catch (A) {
        i("notify", A.message);
      }
    }
    function Re(A, e) {
      const n = v.project, B = Math.min(A / n.width, e / n.height), G = (A - n.width * B) / 2, j = (e - n.height * B) / 2;
      for (const d of n.nodes)
        d.x = d.x * B + G, d.y = d.y * B + j, d.w *= B, d.h *= B, d.style.padding *= B, d.style.fontSize *= B, d.style.radius *= B;
      n.width = A, n.height = e, i("record");
    }
    function Qe() {
      v.project.filters.matrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0], i("record");
    }
    return (A, e) => (r(), m("aside", Si, [
      t("div", ji, [
        u(a(ma), { size: 15 }),
        t("strong", null, V(l.node ? "组件设置" : l.count > 1 ? "多选设置" : "画布设置"), 1),
        e[300] || (e[300] = t("span", null, "实时生效", -1)),
        t("button", {
          class: "aw-inspector-close",
          "aria-label": "关闭配置面板",
          onClick: e[0] || (e[0] = (n) => i("close"))
        }, [
          u(a(Ut), { size: 15 })
        ])
      ]),
      l.node ? (r(), m(z, { key: 0 }, [
        t("div", Ui, [
          (r(!0), m(z, null, X(lt.value, (n) => (r(), m("button", {
            key: n.id,
            class: pe({ active: q.value === n.id }),
            onClick: (B) => q.value = n.id
          }, [
            (r(), Y(Le(n.icon), { size: 13 })),
            C(V(n.name), 1),
            n.id === "events" && l.node.events.length ? (r(), m("i", zi, V(l.node.events.length), 1)) : x("", !0)
          ], 10, Li))), 128))
        ]),
        (r(), m("div", {
          class: "aw-inspector-scroll",
          key: l.node.id
        }, [
          ["scene", "globe", "model"].includes(l.node.type) || l.node.type === "custom" && l.node.props.componentMode === "code" ? (r(), m("button", {
            key: 0,
            class: "aw-primary wide",
            disabled: l.node.locked,
            onClick: e[1] || (e[1] = (n) => i("code-edit"))
          }, " 打开前端代码工作区 ↗ ", 8, Ii)) : x("", !0),
          t("div", Ei, [
            t("span", null, V(l.node.type.toUpperCase()), 1),
            oe(t("input", {
              "onUpdate:modelValue": e[2] || (e[2] = (n) => l.node.name = n),
              "aria-label": "组件名称",
              maxlength: "60",
              onChange: e[3] || (e[3] = (n) => i("record"))
            }, null, 544), [
              [me, l.node.name]
            ])
          ]),
          q.value === "style" ? (r(), m(z, { key: 1 }, [
            t("section", Pi, [
              e[301] || (e[301] = t("h3", null, [
                C("位置与尺寸 "),
                t("span", null, "PX")
              ], -1)),
              t("div", Ai, [
                u(g, {
                  modelValue: l.node.x,
                  "onUpdate:modelValue": e[4] || (e[4] = (n) => l.node.x = n),
                  label: "X",
                  min: -l.project.width,
                  max: l.project.width * 2,
                  onCommit: e[5] || (e[5] = (n) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                u(g, {
                  modelValue: l.node.y,
                  "onUpdate:modelValue": e[6] || (e[6] = (n) => l.node.y = n),
                  label: "Y",
                  min: -l.project.height,
                  max: l.project.height * 2,
                  onCommit: e[7] || (e[7] = (n) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                u(g, {
                  modelValue: l.node.w,
                  "onUpdate:modelValue": e[8] || (e[8] = (n) => l.node.w = n),
                  label: "宽度",
                  min: 20,
                  max: l.project.width * 3,
                  onCommit: e[9] || (e[9] = (n) => i("record"))
                }, null, 8, ["modelValue", "max"]),
                u(g, {
                  modelValue: l.node.h,
                  "onUpdate:modelValue": e[10] || (e[10] = (n) => l.node.h = n),
                  label: "高度",
                  min: 20,
                  max: l.project.height * 3,
                  onCommit: e[11] || (e[11] = (n) => i("record"))
                }, null, 8, ["modelValue", "max"])
              ]),
              u(g, {
                modelValue: l.node.rotation,
                "onUpdate:modelValue": e[12] || (e[12] = (n) => l.node.rotation = n),
                label: "旋转角度",
                min: -360,
                max: 360,
                unit: "°",
                onCommit: e[13] || (e[13] = (n) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: l.node.style.opacity,
                "onUpdate:modelValue": e[14] || (e[14] = (n) => l.node.style.opacity = n),
                label: "不透明度",
                type: "range",
                min: 0,
                max: 1,
                step: 0.05,
                onCommit: e[15] || (e[15] = (n) => i("record"))
              }, null, 8, ["modelValue"])
            ]),
            l.node.type === "custom" ? (r(), m("section", Ti, [
              e[308] || (e[308] = t("h3", null, "组件引入方式", -1)),
              t("div", Ni, [
                (r(), m(z, null, X([
                  { id: "component", name: "导入项目组件" },
                  { id: "code", name: "在线代码工作区" }
                ], (n) => t("button", {
                  key: n.id,
                  type: "button",
                  class: pe({ active: (l.node.props.componentMode || "component") === n.id }),
                  onClick: (B) => {
                    l.node.props.componentMode = n.id, i("record");
                  }
                }, V(n.name), 11, Di)), 64))
              ]),
              (l.node.props.componentMode || "component") === "component" ? (r(), m(z, { key: 0 }, [
                u(g, {
                  modelValue: l.node.props.componentPath,
                  "onUpdate:modelValue": e[16] || (e[16] = (n) => l.node.props.componentPath = n),
                  label: "组件地址",
                  type: "text",
                  onCommit: e[17] || (e[17] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                ke.value.length ? (r(), m(z, { key: 0 }, [
                  t("label", Oi, [
                    e[303] || (e[303] = t("span", null, "从项目组件库选择", -1)),
                    t("select", {
                      value: we.value,
                      "aria-label": "从项目组件库选择",
                      onChange: e[18] || (e[18] = (n) => je(n.target.value))
                    }, [
                      e[302] || (e[302] = t("option", { value: "" }, "请选择已注册的 Vue 组件…", -1)),
                      (r(!0), m(z, null, X(ke.value, (n) => (r(), m("option", {
                        key: n.path,
                        value: n.path,
                        title: n.normalized
                      }, V(n.label), 9, Ri))), 128))
                    ], 40, Hi)
                  ]),
                  e[304] || (e[304] = t("p", { class: "aw-field-note" }, [
                    C(" 在组件内通过 "),
                    t("code", null, "defineOptions({ name: '组件名称' })"),
                    C(" 或 "),
                    t("code", null, "title"),
                    C(" 可自定义此处显示的中文名称。 ")
                  ], -1))
                ], 64)) : (r(), m("p", Bi, [...e[305] || (e[305] = [
                  C(" 支持填写宿主组件地址（如 ", -1),
                  t("code", null, "@/components/screen/SalesCard.vue", -1),
                  C("、短路径 ", -1),
                  t("code", null, "SalesCard", -1),
                  C(" 或远程 ESM ", -1),
                  t("code", null, ".js", -1),
                  C(" 地址）。宿主项目可通过 ", -1),
                  t("code", null, "createAstra({ components: import.meta.glob(...) })", -1),
                  C(" 自动扫描组件库。 ", -1)
                ])])),
                e[306] || (e[306] = t("label", { class: "aw-control" }, [
                  t("span", null, "组件 Props 参数 (JSON)")
                ], -1)),
                oe(t("textarea", {
                  "onUpdate:modelValue": e[19] || (e[19] = (n) => F.value = n),
                  class: "aw-code-input",
                  rows: "5",
                  spellcheck: "false",
                  "aria-label": "组件 Props 参数 JSON"
                }, null, 512), [
                  [me, F.value]
                ]),
                J.value ? (r(), m("p", Ji, V(J.value), 1)) : x("", !0),
                t("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  onClick: He
                }, " 应用组件参数 ")
              ], 64)) : (r(), m(z, { key: 1 }, [
                e[307] || (e[307] = t("p", { class: "aw-field-note" }, "在隔离沙箱中直接编写 HTML / CSS / JavaScript 代码组件。", -1)),
                t("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  disabled: l.node.locked,
                  onClick: e[20] || (e[20] = (n) => i("code-edit"))
                }, " 进入前端代码工作区 ↗ ", 8, qi)
              ], 64))
            ])) : x("", !0),
            t("section", Fi, [
              e[319] || (e[319] = t("h3", null, "内容与外观", -1)),
              ["scene", "globe", "model", "map", "header", "image", "video", "svg"].includes(
                l.node.type
              ) ? x("", !0) : (r(), Y(g, {
                key: 0,
                modelValue: l.node.props.title,
                "onUpdate:modelValue": e[21] || (e[21] = (n) => l.node.props.title = n),
                label: "标题",
                type: "text",
                onCommit: e[22] || (e[22] = (n) => i("record"))
              }, null, 8, ["modelValue"])),
              l.node.type !== "header" ? (r(), Y(g, {
                key: 1,
                modelValue: l.node.props.showTitle,
                "onUpdate:modelValue": e[23] || (e[23] = (n) => l.node.props.showTitle = n),
                label: "显示面板标题",
                type: "toggle",
                onCommit: e[24] || (e[24] = (n) => i("record"))
              }, null, 8, ["modelValue"])) : x("", !0),
              l.node.type === "number" || l.node.type === "progress" ? (r(), m(z, { key: 2 }, [
                u(g, {
                  modelValue: l.node.props.value,
                  "onUpdate:modelValue": [
                    e[25] || (e[25] = (n) => l.node.props.value = n),
                    e[26] || (e[26] = (n) => l.node.props.useDataValue = !1)
                  ],
                  label: "指标数值",
                  step: 0.1,
                  onCommit: e[27] || (e[27] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                t("div", Gi, [
                  u(g, {
                    modelValue: l.node.props.unit,
                    "onUpdate:modelValue": e[28] || (e[28] = (n) => l.node.props.unit = n),
                    label: "单位",
                    type: "text",
                    onCommit: e[29] || (e[29] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.decimals,
                    "onUpdate:modelValue": e[30] || (e[30] = (n) => l.node.props.decimals = n),
                    label: "小数位数",
                    min: 0,
                    max: 4,
                    onCommit: e[31] || (e[31] = (n) => i("record"))
                  }, null, 8, ["modelValue"])
                ]),
                u(g, {
                  modelValue: l.node.props.compact,
                  "onUpdate:modelValue": e[32] || (e[32] = (n) => l.node.props.compact = n),
                  label: "紧凑指标",
                  type: "toggle",
                  onCommit: e[33] || (e[33] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.flip,
                  "onUpdate:modelValue": e[34] || (e[34] = (n) => l.node.props.flip = n),
                  label: "数字翻动特效",
                  type: "toggle",
                  onCommit: e[35] || (e[35] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.trend,
                  "onUpdate:modelValue": e[36] || (e[36] = (n) => l.node.props.trend = n),
                  label: "变化趋势",
                  min: -100,
                  max: 100,
                  step: 0.1,
                  unit: "%",
                  onCommit: e[37] || (e[37] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              l.node.type === "text" ? (r(), m(z, { key: 3 }, [
                oe(t("textarea", {
                  "onUpdate:modelValue": e[38] || (e[38] = (n) => l.node.props.text = n),
                  class: "aw-textarea",
                  "aria-label": "文字内容",
                  rows: "3",
                  onChange: e[39] || (e[39] = (n) => i("record"))
                }, null, 544), [
                  [me, l.node.props.text]
                ]),
                u(g, {
                  modelValue: l.node.props.align,
                  "onUpdate:modelValue": e[40] || (e[40] = (n) => l.node.props.align = n),
                  label: "文字对齐",
                  type: "select",
                  options: [
                    { id: "left", name: "左对齐" },
                    { id: "center", name: "居中" },
                    { id: "right", name: "右对齐" }
                  ],
                  onCommit: e[41] || (e[41] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.style.gradient,
                  "onUpdate:modelValue": e[42] || (e[42] = (n) => l.node.style.gradient = n),
                  label: "渐变文字",
                  type: "toggle",
                  onCommit: e[43] || (e[43] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.style.gradient ? (r(), Y(g, {
                  key: 0,
                  modelValue: l.node.style.gradientTo,
                  "onUpdate:modelValue": e[44] || (e[44] = (n) => l.node.style.gradientTo = n),
                  label: "渐变终点",
                  type: "color",
                  onCommit: e[45] || (e[45] = (n) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0)
              ], 64)) : x("", !0),
              l.node.type === "header" ? (r(), Y(Mi, {
                key: 4,
                node: l.node,
                theme: l.project.theme,
                onRecord: e[46] || (e[46] = (n) => i("record")),
                onEdit: e[47] || (e[47] = (n) => i("header-edit")),
                onNotify: e[48] || (e[48] = (n) => i("notify", n))
              }, null, 8, ["node", "theme"])) : x("", !0),
              a(Un).includes(l.node.type) ? (r(), m(z, { key: 5 }, [
                u(g, {
                  modelValue: l.node.props.legend,
                  "onUpdate:modelValue": e[49] || (e[49] = (n) => l.node.props.legend = n),
                  label: "图例",
                  type: "toggle",
                  onCommit: e[50] || (e[50] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.grid,
                  "onUpdate:modelValue": e[51] || (e[51] = (n) => l.node.props.grid = n),
                  label: "参考网格",
                  type: "toggle",
                  onCommit: e[52] || (e[52] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                ["line", "area"].includes(l.node.type) ? (r(), Y(g, {
                  key: 0,
                  modelValue: l.node.props.smooth,
                  "onUpdate:modelValue": e[53] || (e[53] = (n) => l.node.props.smooth = n),
                  label: "平滑曲线",
                  type: "toggle",
                  onCommit: e[54] || (e[54] = (n) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                u(g, {
                  modelValue: l.node.props.seriesName,
                  "onUpdate:modelValue": e[55] || (e[55] = (n) => l.node.props.seriesName = n),
                  label: "主系列名称",
                  type: "text",
                  onCommit: e[56] || (e[56] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.secondaryName,
                  "onUpdate:modelValue": e[57] || (e[57] = (n) => l.node.props.secondaryName = n),
                  label: "对比系列名称",
                  type: "text",
                  onCommit: e[58] || (e[58] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.chartDesign,
                  "onUpdate:modelValue": e[59] || (e[59] = (n) => l.node.props.chartDesign = n),
                  label: "图表视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典数据图表" },
                    { id: "command", name: "全息指挥 · 光感折线" },
                    { id: "precision", name: "精密仪表 · 硬朗矩阵" },
                    { id: "botanical", name: "生态曲线 · 柔和圆角" },
                    { id: "orbital", name: "光学玻璃 · 渐变轻盈" }
                  ],
                  onCommit: e[60] || (e[60] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.type === "donut" ? (r(), Y(g, {
                  key: 1,
                  modelValue: l.node.props.centerLabel,
                  "onUpdate:modelValue": e[61] || (e[61] = (n) => l.node.props.centerLabel = n),
                  label: "中心说明",
                  type: "text",
                  onCommit: e[62] || (e[62] = (n) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                l.node.type === "donut" ? (r(), Y(g, {
                  key: 2,
                  modelValue: l.node.props.centerValue,
                  "onUpdate:modelValue": e[63] || (e[63] = (n) => l.node.props.centerValue = n),
                  label: "中心数值（留空自动求和）",
                  type: "text",
                  onCommit: e[64] || (e[64] = (n) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                u(g, {
                  modelValue: l.node.props.chartPalette,
                  "onUpdate:modelValue": e[65] || (e[65] = (n) => l.node.props.chartPalette = n),
                  label: "配色方式",
                  type: "select",
                  options: [
                    { id: "theme", name: "跟随主题" },
                    { id: "mono", name: "单色强调" }
                  ],
                  onCommit: e[66] || (e[66] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              ["table", "ranking"].includes(l.node.type) ? (r(), m(z, { key: 6 }, [
                u(g, {
                  modelValue: l.node.props.autoScroll,
                  "onUpdate:modelValue": e[67] || (e[67] = (n) => l.node.props.autoScroll = n),
                  label: "动态轮播",
                  type: "toggle",
                  onCommit: e[68] || (e[68] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.rows,
                  "onUpdate:modelValue": e[69] || (e[69] = (n) => l.node.props.rows = n),
                  label: "可见行数",
                  min: 1,
                  max: 12,
                  onCommit: e[70] || (e[70] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.interval,
                  "onUpdate:modelValue": e[71] || (e[71] = (n) => l.node.props.interval = n),
                  label: "单行停留",
                  min: 1,
                  max: 20,
                  unit: "s",
                  onCommit: e[72] || (e[72] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              ["image", "video", "svg"].includes(l.node.type) ? (r(), m(z, { key: 7 }, [
                u(g, {
                  modelValue: l.node.props.url,
                  "onUpdate:modelValue": e[73] || (e[73] = (n) => l.node.props.url = n),
                  label: "素材地址",
                  type: "text",
                  onCommit: e[74] || (e[74] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                t("button", {
                  class: "aw-secondary wide",
                  onClick: e[75] || (e[75] = (n) => i("assets"))
                }, [
                  u(a(Lt), { size: 13 }),
                  e[309] || (e[309] = C("从素材库选择", -1))
                ]),
                u(g, {
                  modelValue: l.node.props.objectFit,
                  "onUpdate:modelValue": e[76] || (e[76] = (n) => l.node.props.objectFit = n),
                  label: "填充方式",
                  type: "select",
                  options: [
                    { id: "contain", name: "完整显示" },
                    { id: "cover", name: "裁切填满" },
                    { id: "fill", name: "拉伸填充" }
                  ],
                  onCommit: e[77] || (e[77] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              l.node.type === "decoration" ? (r(), Y(g, {
                key: 8,
                modelValue: l.node.props.decoration,
                "onUpdate:modelValue": e[78] || (e[78] = (n) => l.node.props.decoration = n),
                label: "装饰类型",
                type: "select",
                options: [
                  { id: "flow", name: "科技流光线" },
                  { id: "ring", name: "能量旋转环" }
                ],
                onCommit: e[79] || (e[79] = (n) => i("record"))
              }, null, 8, ["modelValue"])) : x("", !0),
              l.node.type === "scada" ? (r(), m(z, { key: 9 }, [
                t("button", {
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[80] || (e[80] = (n) => i("scada-edit"))
                }, [
                  e[310] || (e[310] = C(" 进入组态编辑 ", -1)),
                  u(a(bt), { size: 13 })
                ]),
                t("p", Ki, " 在弹窗内绘制 SVG 工艺流程图、配置图元绑定与数据源。已配置 " + V(l.project.dataSources?.length || 0) + " 个项目数据源。 ", 1),
                Je.value.length > 1 ? (r(), Y(g, {
                  key: 0,
                  modelValue: l.node.props.scadaViewId,
                  "onUpdate:modelValue": e[81] || (e[81] = (n) => l.node.props.scadaViewId = n),
                  label: "展示画面",
                  type: "select",
                  options: Je.value,
                  onCommit: e[82] || (e[82] = (n) => i("record"))
                }, null, 8, ["modelValue", "options"])) : x("", !0),
                u(g, {
                  modelValue: l.node.props.scadaInteractive,
                  "onUpdate:modelValue": e[83] || (e[83] = (n) => l.node.props.scadaInteractive = n),
                  label: "预览态允许交互",
                  type: "toggle",
                  onCommit: e[84] || (e[84] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              Xe.value ? (r(), m(z, { key: 10 }, [
                ["scene", "model"].includes(l.node.type) ? (r(), m("button", {
                  key: 0,
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[85] || (e[85] = (n) => i("scene-edit", "header-edit", "code-edit"))
                }, [
                  e[311] || (e[311] = C(" 进入 3D 场景编辑 ", -1)),
                  u(a(bt), { size: 13 })
                ])) : x("", !0),
                ["scene", "model"].includes(l.node.type) ? (r(), m("p", Wi, " 在当前场景中添加模型、编辑材质与交互标签。已添加 " + V(l.node.props.sceneObjects?.length || 0) + " 个对象。 ", 1)) : x("", !0),
                l.node.type === "scene" || l.node.type === "map" ? (r(), Y(g, {
                  key: 2,
                  modelValue: l.node.props.variant,
                  "onUpdate:modelValue": [
                    e[86] || (e[86] = (n) => l.node.props.variant = n),
                    nt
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
                  onCommit: e[87] || (e[87] = (n) => i("record"))
                }, null, 8, ["modelValue"])) : x("", !0),
                l.node.type === "scene" && l.node.props.variant === "regions" ? (r(), m(z, { key: 3 }, [
                  u(g, {
                    modelValue: l.node.props.geoCountry,
                    "onUpdate:modelValue": [
                      e[88] || (e[88] = (n) => l.node.props.geoCountry = n),
                      e[89] || (e[89] = (n) => l.node.props.geoRegion = "all")
                    ],
                    label: "国家边界",
                    type: "select",
                    options: [
                      { id: "china", name: "中国 · 省级行政区" },
                      { id: "japan", name: "日本 · 都道府县" }
                    ],
                    onCommit: e[90] || (e[90] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    "model-value": ue.value,
                    label: "聚焦省份",
                    type: "select",
                    options: $e.value,
                    "onUpdate:modelValue": e[91] || (e[91] = (n) => l.node.props.geoRegion = n),
                    onCommit: e[92] || (e[92] = (n) => i("record"))
                  }, null, 8, ["model-value", "options"]),
                  _.value ? (r(), m("p", Xi, V(_.value), 1)) : x("", !0),
                  u(g, {
                    modelValue: l.node.props.geoDepth,
                    "onUpdate:modelValue": e[93] || (e[93] = (n) => l.node.props.geoDepth = n),
                    label: "立体挤出高度",
                    type: "range",
                    min: 0.3,
                    max: 5,
                    step: 0.1,
                    onCommit: e[94] || (e[94] = (n) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : x("", !0),
                l.node.type === "scene" && l.node.props.variant === "machine" ? (r(), m(z, { key: 4 }, [
                  u(g, {
                    modelValue: l.node.props.machineExplode,
                    "onUpdate:modelValue": e[95] || (e[95] = (n) => l.node.props.machineExplode = n),
                    label: "机械拆解程度",
                    type: "range",
                    min: 0,
                    max: 1,
                    step: 0.05,
                    onCommit: e[96] || (e[96] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.machineCutaway,
                    "onUpdate:modelValue": e[97] || (e[97] = (n) => l.node.props.machineCutaway = n),
                    label: "剖面显示",
                    type: "toggle",
                    onCommit: e[98] || (e[98] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.machineWireframe,
                    "onUpdate:modelValue": e[99] || (e[99] = (n) => l.node.props.machineWireframe = n),
                    label: "线框显示",
                    type: "toggle",
                    onCommit: e[100] || (e[100] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.machineRunning,
                    "onUpdate:modelValue": e[101] || (e[101] = (n) => l.node.props.machineRunning = n),
                    label: "传动系统运转",
                    type: "toggle",
                    onCommit: e[102] || (e[102] = (n) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : x("", !0),
                l.node.type === "globe" ? (r(), m(z, { key: 5 }, [
                  u(g, {
                    "model-value": l.node.props.surfaceColor || l.node.style.accent || "#092b3c",
                    label: "地球主体颜色",
                    type: "color",
                    "onUpdate:modelValue": e[103] || (e[103] = (n) => l.node.props.surfaceColor = n),
                    onCommit: e[104] || (e[104] = (n) => i("record"))
                  }, null, 8, ["model-value"]),
                  l.node.props.surfaceColor ? (r(), m("button", {
                    key: 0,
                    class: "aw-inspector-link",
                    onClick: e[105] || (e[105] = (n) => {
                      l.node.props.surfaceColor = "", i("record");
                    })
                  }, " 恢复自动配色 ")) : x("", !0),
                  e[312] || (e[312] = t("p", { class: "aw-field-note" }, " 主体颜色直接修改球面材质；下方强调颜色控制边界、光晕与装饰。 ", -1))
                ], 64)) : x("", !0),
                u(g, {
                  modelValue: l.node.props.sceneStyle,
                  "onUpdate:modelValue": e[106] || (e[106] = (n) => l.node.props.sceneStyle = n),
                  label: "场景视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典能量光圈" },
                    { id: "command", name: "全息城市" },
                    { id: "precision", name: "精密车间" },
                    { id: "botanical", name: "生态测绘" },
                    { id: "orbital", name: "空间光学" }
                  ],
                  onCommit: e[107] || (e[107] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.showHUD,
                  "onUpdate:modelValue": e[108] || (e[108] = (n) => l.node.props.showHUD = n),
                  label: "空间信息装饰",
                  type: "toggle",
                  onCommit: e[109] || (e[109] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.props.showHUD ? (r(), m(z, { key: 6 }, [
                  u(g, {
                    modelValue: l.node.props.sceneTitle,
                    "onUpdate:modelValue": e[110] || (e[110] = (n) => l.node.props.sceneTitle = n),
                    label: "场景标题",
                    type: "text",
                    onCommit: e[111] || (e[111] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.sceneCode,
                    "onUpdate:modelValue": e[112] || (e[112] = (n) => l.node.props.sceneCode = n),
                    label: "场景编号",
                    type: "text",
                    onCommit: e[113] || (e[113] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.sceneNote,
                    "onUpdate:modelValue": e[114] || (e[114] = (n) => l.node.props.sceneNote = n),
                    label: "底部说明",
                    type: "text",
                    onCommit: e[115] || (e[115] = (n) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : x("", !0),
                u(g, {
                  modelValue: l.node.props.fov,
                  "onUpdate:modelValue": e[116] || (e[116] = (n) => l.node.props.fov = n),
                  label: "镜头视野",
                  type: "range",
                  min: 20,
                  max: 70,
                  unit: "°",
                  onCommit: e[117] || (e[117] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.autoRotate,
                  "onUpdate:modelValue": e[118] || (e[118] = (n) => l.node.props.autoRotate = n),
                  label: "定速巡航",
                  type: "toggle",
                  onCommit: e[119] || (e[119] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.rotateSpeed,
                  "onUpdate:modelValue": e[120] || (e[120] = (n) => l.node.props.rotateSpeed = n),
                  label: "巡航速度",
                  type: "range",
                  min: 0.05,
                  max: 2,
                  step: 0.05,
                  onCommit: e[121] || (e[121] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.energy,
                  "onUpdate:modelValue": e[122] || (e[122] = (n) => l.node.props.energy = n),
                  label: "能量光圈",
                  type: "toggle",
                  onCommit: e[123] || (e[123] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.shader,
                  "onUpdate:modelValue": e[124] || (e[124] = (n) => l.node.props.shader = n),
                  label: "Shader 扫描材质",
                  type: "toggle",
                  onCommit: e[125] || (e[125] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.material,
                  "onUpdate:modelValue": e[126] || (e[126] = (n) => l.node.props.material = n),
                  label: "模型材质",
                  type: "select",
                  options: [
                    { id: "original", name: "原始材质" },
                    { id: "glass", name: "光学玻璃" },
                    { id: "white", name: "建筑白模" },
                    { id: "metal", name: "金属质感" },
                    { id: "energy", name: "能量发光" }
                  ],
                  onCommit: e[127] || (e[127] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.ambient,
                  "onUpdate:modelValue": e[128] || (e[128] = (n) => l.node.props.ambient = n),
                  label: "环境光",
                  type: "range",
                  min: 0,
                  max: 5,
                  step: 0.1,
                  onCommit: e[129] || (e[129] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.directional,
                  "onUpdate:modelValue": e[130] || (e[130] = (n) => l.node.props.directional = n),
                  label: "平行光",
                  type: "range",
                  min: 0,
                  max: 8,
                  step: 0.1,
                  onCommit: e[131] || (e[131] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.shadows,
                  "onUpdate:modelValue": e[132] || (e[132] = (n) => l.node.props.shadows = n),
                  label: "柔和阴影",
                  type: "toggle",
                  onCommit: e[133] || (e[133] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.reflectionIntensity,
                  "onUpdate:modelValue": e[134] || (e[134] = (n) => l.node.props.reflectionIntensity = n),
                  label: "环境反射",
                  type: "range",
                  min: 0,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[135] || (e[135] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.exposure,
                  "onUpdate:modelValue": e[136] || (e[136] = (n) => l.node.props.exposure = n),
                  label: "镜头曝光",
                  type: "range",
                  min: 0.6,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[137] || (e[137] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.adaptiveQuality,
                  "onUpdate:modelValue": e[138] || (e[138] = (n) => l.node.props.adaptiveQuality = n),
                  label: "自适应性能",
                  type: "toggle",
                  onCommit: e[139] || (e[139] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.props.terrain,
                  "onUpdate:modelValue": e[140] || (e[140] = (n) => l.node.props.terrain = n),
                  label: "概念地形起伏",
                  type: "range",
                  min: 0,
                  max: 10,
                  step: 0.5,
                  onCommit: e[141] || (e[141] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                t("details", Zi, [
                  e[313] || (e[313] = t("summary", null, "初始视角与定点聚焦", -1)),
                  t("div", Yi, [
                    (r(!0), m(z, null, X(l.node.props.camera, (n, B) => (r(), Y(g, {
                      key: "camera" + B,
                      modelValue: l.node.props.camera[B],
                      "onUpdate:modelValue": (G) => l.node.props.camera[B] = G,
                      label: "相机 " + ["X", "Y", "Z"][B],
                      min: -160,
                      max: 160,
                      step: 0.5,
                      onCommit: e[142] || (e[142] = (G) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128)),
                    (r(!0), m(z, null, X(l.node.props.target, (n, B) => (r(), Y(g, {
                      key: "target" + B,
                      modelValue: l.node.props.target[B],
                      "onUpdate:modelValue": (G) => l.node.props.target[B] = G,
                      label: "目标 " + ["X", "Y", "Z"][B],
                      min: -100,
                      max: 100,
                      step: 0.5,
                      onCommit: e[143] || (e[143] = (G) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128))
                  ])
                ]),
                u(g, {
                  modelValue: l.node.props.quality,
                  "onUpdate:modelValue": e[144] || (e[144] = (n) => l.node.props.quality = n),
                  label: "渲染质量",
                  type: "select",
                  options: [
                    { id: "performance", name: "流畅 · 最高 30fps / 1×" },
                    { id: "balanced", name: "均衡 · 最高 30fps / 1.5×" },
                    { id: "high", name: "细腻 · 最高 60fps / 2×" }
                  ],
                  onCommit: e[145] || (e[145] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.type === "model" && (l.node.props.url || l.node.props.assetId || !l.node.props.sceneObjects?.length) ? (r(), m(z, { key: 7 }, [
                  u(g, {
                    modelValue: l.node.props.url,
                    "onUpdate:modelValue": e[146] || (e[146] = (n) => l.node.props.url = n),
                    label: "GLB / glTF 地址",
                    type: "text",
                    onCommit: e[147] || (e[147] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  t("button", {
                    class: "aw-secondary wide",
                    onClick: e[148] || (e[148] = (n) => i("assets"))
                  }, " 从素材库选择模型"),
                  u(g, {
                    modelValue: l.node.props.modelScale,
                    "onUpdate:modelValue": e[149] || (e[149] = (n) => l.node.props.modelScale = n),
                    label: "模型缩放",
                    type: "range",
                    min: 0.1,
                    max: 4,
                    step: 0.1,
                    onCommit: e[150] || (e[150] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.modelSpin,
                    "onUpdate:modelValue": e[151] || (e[151] = (n) => l.node.props.modelSpin = n),
                    label: "模型自转",
                    type: "toggle",
                    onCommit: e[152] || (e[152] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.modelAnimation,
                    "onUpdate:modelValue": e[153] || (e[153] = (n) => l.node.props.modelAnimation = n),
                    label: "播放模型动画",
                    type: "toggle",
                    onCommit: e[154] || (e[154] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.draco,
                    "onUpdate:modelValue": e[155] || (e[155] = (n) => l.node.props.draco = n),
                    label: "启用 Draco 解码",
                    type: "toggle",
                    onCommit: e[156] || (e[156] = (n) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : l.node.type === "model" ? (r(), m("p", Qi, " 该自定义 3D 模型由「3D 场景编辑」以可编辑对象托管，可在场景编辑器中调整变换、材质、交互标签与剖面拆解。 ")) : x("", !0),
                t("details", _i, [
                  e[314] || (e[314] = t("summary", null, "POI 标签与场景交互", -1)),
                  u(g, {
                    modelValue: l.node.props.showPOI,
                    "onUpdate:modelValue": e[157] || (e[157] = (n) => l.node.props.showPOI = n),
                    label: "显示空间标签",
                    type: "toggle",
                    onCommit: e[158] || (e[158] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  e[315] || (e[315] = t("p", { class: "aw-field-note" }, "预览中点击标签或模型区域，弹出数据卡片并平滑聚焦。", -1)),
                  l.node.type === "model" && (l.node.props.url || l.node.props.assetId || !l.node.props.sceneObjects?.length) ? (r(), m(z, { key: 0 }, [
                    oe(t("textarea", {
                      "onUpdate:modelValue": e[159] || (e[159] = (n) => c.value = n),
                      class: "aw-code-input",
                      rows: "7",
                      "aria-label": "POI 标签 JSON"
                    }, null, 512), [
                      [me, c.value]
                    ]),
                    t("button", {
                      class: "aw-secondary wide",
                      onClick: Ye
                    }, " 应用 POI 标签 ")
                  ], 64)) : x("", !0)
                ]),
                l.node.type === "map" ? (r(), m(z, { key: 9 }, [
                  u(g, {
                    modelValue: l.node.props.mapEngine,
                    "onUpdate:modelValue": e[160] || (e[160] = (n) => l.node.props.mapEngine = n),
                    label: "地图引擎",
                    type: "select",
                    options: [
                      { id: "mapbox", name: "Mapbox · 3D 地理地图" },
                      { id: "leaflet", name: "Leaflet · 卫星 / OSM" }
                    ],
                    onCommit: e[161] || (e[161] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  l.node.props.mapEngine === "leaflet" ? (r(), m(z, { key: 0 }, [
                    u(g, {
                      modelValue: l.node.props.tileLayer,
                      "onUpdate:modelValue": e[162] || (e[162] = (n) => l.node.props.tileLayer = n),
                      label: "默认底图",
                      type: "select",
                      options: [
                        { id: "satellite", name: "Esri 卫星影像" },
                        { id: "street", name: "OpenStreetMap 街道" }
                      ],
                      onCommit: e[163] || (e[163] = (n) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: l.node.props.gisOverlays,
                      "onUpdate:modelValue": e[164] || (e[164] = (n) => l.node.props.gisOverlays = n),
                      label: "监测点与覆盖范围",
                      type: "toggle",
                      onCommit: e[165] || (e[165] = (n) => i("record"))
                    }, null, 8, ["modelValue"]),
                    t("div", es, [
                      u(g, {
                        modelValue: l.node.props.lng,
                        "onUpdate:modelValue": e[166] || (e[166] = (n) => l.node.props.lng = n),
                        label: "经度",
                        min: -180,
                        max: 180,
                        step: 1e-3,
                        onCommit: e[167] || (e[167] = (n) => i("record"))
                      }, null, 8, ["modelValue"]),
                      u(g, {
                        modelValue: l.node.props.lat,
                        "onUpdate:modelValue": e[168] || (e[168] = (n) => l.node.props.lat = n),
                        label: "纬度",
                        min: -85,
                        max: 85,
                        step: 1e-3,
                        onCommit: e[169] || (e[169] = (n) => i("record"))
                      }, null, 8, ["modelValue"]),
                      u(g, {
                        modelValue: l.node.props.zoom,
                        "onUpdate:modelValue": e[170] || (e[170] = (n) => l.node.props.zoom = n),
                        label: "地图层级",
                        min: 1,
                        max: 20,
                        step: 0.1,
                        onCommit: e[171] || (e[171] = (n) => i("record"))
                      }, null, 8, ["modelValue"])
                    ]),
                    e[316] || (e[316] = t("p", { class: "aw-field-note" }, " 静态数据中填写 name、lat、lng、value、status，可选 radius（米），即可配置监测点与点击详情。底图需要联网。 ", -1))
                  ], 64)) : x("", !0)
                ], 64)) : x("", !0),
                l.node.type === "map" && l.node.props.mapEngine !== "leaflet" ? (r(), m("details", ts, [
                  e[317] || (e[317] = t("summary", null, "Mapbox 地理数据", -1)),
                  e[318] || (e[318] = t("p", { class: "aw-field-note" }, " 输入公开的 pk Token，启用真实地图、建筑白模与 DEM。未连接时展示概念场景。 ", -1)),
                  u(g, {
                    modelValue: l.node.props.mapToken,
                    "onUpdate:modelValue": e[172] || (e[172] = (n) => l.node.props.mapToken = n),
                    label: "公开 Mapbox Token",
                    type: "password",
                    onCommit: e[173] || (e[173] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.mapStyle,
                    "onUpdate:modelValue": e[174] || (e[174] = (n) => l.node.props.mapStyle = n),
                    label: "地图样式 URL",
                    type: "text",
                    onCommit: e[175] || (e[175] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  t("div", ns, [
                    u(g, {
                      modelValue: l.node.props.lng,
                      "onUpdate:modelValue": e[176] || (e[176] = (n) => l.node.props.lng = n),
                      label: "经度",
                      min: -180,
                      max: 180,
                      step: 1e-3,
                      onCommit: e[177] || (e[177] = (n) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: l.node.props.lat,
                      "onUpdate:modelValue": e[178] || (e[178] = (n) => l.node.props.lat = n),
                      label: "纬度",
                      min: -85,
                      max: 85,
                      step: 1e-3,
                      onCommit: e[179] || (e[179] = (n) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: l.node.props.zoom,
                      "onUpdate:modelValue": e[180] || (e[180] = (n) => l.node.props.zoom = n),
                      label: "地图层级",
                      min: 1,
                      max: 22,
                      step: 0.1,
                      onCommit: e[181] || (e[181] = (n) => i("record"))
                    }, null, 8, ["modelValue"]),
                    u(g, {
                      modelValue: l.node.props.pitch,
                      "onUpdate:modelValue": e[182] || (e[182] = (n) => l.node.props.pitch = n),
                      label: "俯仰角",
                      min: 0,
                      max: 85,
                      onCommit: e[183] || (e[183] = (n) => i("record"))
                    }, null, 8, ["modelValue"])
                  ]),
                  u(g, {
                    modelValue: l.node.props.bearing,
                    "onUpdate:modelValue": e[184] || (e[184] = (n) => l.node.props.bearing = n),
                    label: "方位角",
                    min: -180,
                    max: 180,
                    onCommit: e[185] || (e[185] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.buildings,
                    "onUpdate:modelValue": e[186] || (e[186] = (n) => l.node.props.buildings = n),
                    label: "3D 建筑白模",
                    type: "toggle",
                    onCommit: e[187] || (e[187] = (n) => i("record"))
                  }, null, 8, ["modelValue"]),
                  u(g, {
                    modelValue: l.node.props.dem,
                    "onUpdate:modelValue": e[188] || (e[188] = (n) => l.node.props.dem = n),
                    label: "DEM 地形",
                    type: "toggle",
                    onCommit: e[189] || (e[189] = (n) => i("record"))
                  }, null, 8, ["modelValue"])
                ])) : x("", !0)
              ], 64)) : x("", !0),
              k.value?.inspector ? (r(), Y(Le(k.value.inspector), {
                key: 11,
                node: l.node,
                project: l.project,
                onRecord: e[190] || (e[190] = (n) => i("record")),
                onNotify: e[191] || (e[191] = (n) => i("notify", n))
              }, null, 40, ["node", "project"])) : x("", !0)
            ]),
            t("section", ls, [
              t("h3", null, V(l.node.type === "header" ? "外层容器与边框" : "面板与边框"), 1),
              l.node.type !== "header" ? (r(), m(z, { key: 0 }, [
                u(g, {
                  modelValue: l.node.style.skin,
                  "onUpdate:modelValue": e[192] || (e[192] = (n) => l.node.style.skin = n),
                  label: "面板风格",
                  type: "select",
                  options: [
                    { id: "default", name: "简约通用" },
                    { id: "command", name: "全息指挥舱" },
                    { id: "precision", name: "精密生产控制台" },
                    { id: "botanical", name: "有机生态" },
                    { id: "orbital", name: "光学玻璃" }
                  ],
                  onCommit: e[193] || (e[193] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.style.background,
                  "onUpdate:modelValue": e[194] || (e[194] = (n) => l.node.style.background = n),
                  label: "面板背景",
                  type: "toggle",
                  onCommit: e[195] || (e[195] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.style.border,
                  "onUpdate:modelValue": e[196] || (e[196] = (n) => l.node.style.border = n),
                  label: "边框样式",
                  type: "select",
                  options: a(rn),
                  onCommit: e[197] || (e[197] = (n) => i("record"))
                }, null, 8, ["modelValue", "options"]),
                u(g, {
                  modelValue: l.node.style.texture,
                  "onUpdate:modelValue": e[198] || (e[198] = (n) => l.node.style.texture = n),
                  label: "面板材质",
                  type: "select",
                  options: [
                    { id: "none", name: "纯净玻璃" },
                    { id: "grid", name: "精密网格" },
                    { id: "diagonal", name: "斜纹科技" },
                    { id: "image", name: "科技纹理图片" }
                  ],
                  onCommit: e[199] || (e[199] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.style.backgroundImage,
                  "onUpdate:modelValue": e[200] || (e[200] = (n) => l.node.style.backgroundImage = n),
                  label: "自定义面板背景 URL",
                  type: "text",
                  onCommit: e[201] || (e[201] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.style.bgOpacity,
                  "onUpdate:modelValue": e[202] || (e[202] = (n) => l.node.style.bgOpacity = n),
                  label: "背景强度",
                  type: "range",
                  min: 0,
                  max: 100,
                  unit: "%",
                  onCommit: e[203] || (e[203] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : x("", !0),
              l.node.type === "header" ? (r(), Y(g, {
                key: 1,
                modelValue: l.node.style.border,
                "onUpdate:modelValue": e[204] || (e[204] = (n) => l.node.style.border = n),
                label: "边框样式",
                type: "select",
                options: a(rn).filter((n) => n.id !== "solid"),
                onCommit: e[205] || (e[205] = (n) => i("record"))
              }, null, 8, ["modelValue", "options"])) : x("", !0),
              t("div", os, [
                u(g, {
                  modelValue: l.node.style.radius,
                  "onUpdate:modelValue": e[206] || (e[206] = (n) => l.node.style.radius = n),
                  label: "圆角",
                  min: 0,
                  max: 80,
                  onCommit: e[207] || (e[207] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.style.padding,
                  "onUpdate:modelValue": e[208] || (e[208] = (n) => l.node.style.padding = n),
                  label: "内边距",
                  min: 0,
                  max: 100,
                  onCommit: e[209] || (e[209] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              l.node.type !== "header" || l.node.style.border !== "none" || l.node.style.glow > 0 ? (r(), Y(g, {
                key: 2,
                "model-value": l.node.style.accent || a(dt).find((n) => n.id === l.project.theme)?.accent,
                label: l.node.type === "header" ? "边框与辉光颜色" : "强调颜色",
                type: "color",
                "onUpdate:modelValue": e[210] || (e[210] = (n) => l.node.style.accent = n),
                onCommit: e[211] || (e[211] = (n) => i("record"))
              }, null, 8, ["model-value", "label"])) : x("", !0),
              u(g, {
                modelValue: l.node.style.shadow,
                "onUpdate:modelValue": e[212] || (e[212] = (n) => l.node.style.shadow = n),
                label: "面板阴影",
                type: "range",
                min: 0,
                max: 80,
                unit: "px",
                onCommit: e[213] || (e[213] = (n) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: l.node.style.glow,
                "onUpdate:modelValue": e[214] || (e[214] = (n) => l.node.style.glow = n),
                label: "局部辉光",
                type: "range",
                min: 0,
                max: 15,
                unit: "px",
                onCommit: e[215] || (e[215] = (n) => i("record"))
              }, null, 8, ["modelValue"])
            ]),
            l.node.type !== "header" ? (r(), m("details", as, [
              e[320] || (e[320] = t("summary", null, "字体与细节", -1)),
              u(g, {
                modelValue: l.node.style.fontFamily,
                "onUpdate:modelValue": e[216] || (e[216] = (n) => l.node.style.fontFamily = n),
                label: "字体",
                type: "select",
                options: [
                  { id: "sans-serif", name: "系统无衬线" },
                  { id: "PingFang SC", name: "苹方" },
                  { id: "Microsoft YaHei", name: "微软雅黑" },
                  { id: "monospace", name: "等宽字体" },
                  { id: "serif", name: "衬线字体" }
                ],
                onCommit: e[217] || (e[217] = (n) => i("record"))
              }, null, 8, ["modelValue"]),
              t("div", is, [
                u(g, {
                  modelValue: l.node.style.fontSize,
                  "onUpdate:modelValue": e[218] || (e[218] = (n) => l.node.style.fontSize = n),
                  label: "文字字号",
                  min: 8,
                  max: 160,
                  onCommit: e[219] || (e[219] = (n) => i("record"))
                }, null, 8, ["modelValue"]),
                u(g, {
                  modelValue: l.node.style.fontWeight,
                  "onUpdate:modelValue": e[220] || (e[220] = (n) => l.node.style.fontWeight = n),
                  label: "字重",
                  type: "select",
                  options: [300, 400, 500, 600, 700],
                  onCommit: e[221] || (e[221] = (n) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              u(g, {
                "model-value": l.node.style.color || a(dt).find((n) => n.id === l.project.theme)?.text,
                label: "文字颜色",
                type: "color",
                "onUpdate:modelValue": e[222] || (e[222] = (n) => l.node.style.color = n),
                onCommit: e[223] || (e[223] = (n) => i("record"))
              }, null, 8, ["model-value"])
            ])) : x("", !0)
          ], 64)) : x("", !0),
          q.value === "data" && !["custom", "scada"].includes(l.node.type) ? (r(), m(z, { key: 2 }, [
            t("section", ss, [
              t("h3", null, [
                e[322] || (e[322] = C("数据来源 ", -1)),
                t("button", {
                  type: "button",
                  class: "aw-source-manage",
                  onClick: e[224] || (e[224] = (n) => i("open-sources"))
                }, [
                  u(a(kt), { size: 13 }),
                  e[321] || (e[321] = C("管理数据源 ", -1))
                ])
              ]),
              t("div", rs, [
                t("button", {
                  class: pe({ active: l.node.data.kind === "static" }),
                  onClick: e[225] || (e[225] = (n) => {
                    l.node.data.kind = "static", l.node.data.sourceId = "", l.node.data.path = "", i("record");
                  })
                }, "组件静态数据", 2),
                t("button", {
                  class: pe({ active: l.node.data.kind === "source" }),
                  onClick: e[226] || (e[226] = (n) => {
                    l.node.data.kind = "source", i("record");
                  })
                }, "项目数据源", 2)
              ]),
              l.node.data.kind === "static" ? (r(), m(z, { key: 0 }, [
                oe(t("textarea", {
                  "onUpdate:modelValue": e[227] || (e[227] = (n) => L.value = n),
                  class: "aw-code-input",
                  rows: "12",
                  spellcheck: "false",
                  "aria-label": "静态数据 JSON"
                }, null, 512), [
                  [me, L.value]
                ]),
                y.value ? (r(), m("p", ds, V(y.value), 1)) : x("", !0),
                t("button", {
                  class: "aw-primary wide",
                  onClick: qe
                }, "应用数据")
              ], 64)) : (r(), m("div", us, [
                t("label", null, [
                  e[323] || (e[323] = C("选择数据源 ", -1)),
                  oe(t("select", {
                    "onUpdate:modelValue": e[228] || (e[228] = (n) => l.node.data.sourceId = n),
                    disabled: !l.project.dataSources?.length,
                    onChange: e[229] || (e[229] = (n) => i("record"))
                  }, [
                    t("option", ps, V(l.project.dataSources?.length ? "请选择数据源" : "暂无项目数据源"), 1),
                    (r(!0), m(z, null, X(l.project.dataSources, (n) => (r(), m("option", {
                      key: n.id,
                      value: n.id
                    }, V(n.name), 9, vs))), 128))
                  ], 40, ms), [
                    [Ft, l.node.data.sourceId]
                  ])
                ]),
                l.project.dataSources?.length ? (r(), m(z, { key: 1 }, [
                  t("label", null, [
                    e[324] || (e[324] = C("组件数据路径（可选） ", -1)),
                    oe(t("input", {
                      "onUpdate:modelValue": e[231] || (e[231] = (n) => l.node.data.path = n),
                      type: "text",
                      placeholder: "例如 devices 或 data.rows",
                      onChange: e[232] || (e[232] = (n) => i("record"))
                    }, null, 544), [
                      [
                        me,
                        l.node.data.path,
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
                  onClick: e[230] || (e[230] = (n) => i("open-sources"))
                }, "新增数据源"))
              ]))
            ]),
            t("section", ys, [
              e[326] || (e[326] = t("h3", null, "字段映射", -1)),
              u(g, {
                modelValue: l.node.data.fields.name,
                "onUpdate:modelValue": e[233] || (e[233] = (n) => l.node.data.fields.name = n),
                label: "名称字段",
                type: "text",
                onCommit: e[234] || (e[234] = (n) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: l.node.data.fields.value,
                "onUpdate:modelValue": e[235] || (e[235] = (n) => l.node.data.fields.value = n),
                label: "数值字段",
                type: "text",
                onCommit: e[236] || (e[236] = (n) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: l.node.data.fields.secondary,
                "onUpdate:modelValue": e[237] || (e[237] = (n) => l.node.data.fields.secondary = n),
                label: "对比字段",
                type: "text",
                onCommit: e[238] || (e[238] = (n) => i("record"))
              }, null, 8, ["modelValue"]),
              u(g, {
                modelValue: l.node.data.maxRows,
                "onUpdate:modelValue": e[239] || (e[239] = (n) => l.node.data.maxRows = n),
                label: "最大数据行数",
                min: 1,
                max: 2e3,
                onCommit: e[240] || (e[240] = (n) => i("record"))
              }, null, 8, ["modelValue"])
            ])
          ], 64)) : x("", !0),
          q.value === "events" ? (r(), m("section", fs, [
            t("h3", null, [
              e[327] || (e[327] = C("交互与联动 ", -1)),
              u(a(bn), { size: 13 })
            ]),
            e[329] || (e[329] = t("p", { class: "aw-field-note" }, " 在实时预览中点击或悬浮此组件，触发其他组件更新。图表、列表与 POI 会传递选中数据。 ", -1)),
            (r(!0), m(z, null, X(l.node.events, (n, B) => (r(), m("div", {
              key: n.id,
              class: "aw-event-card"
            }, [
              t("div", null, [
                t("strong", null, "联动 " + V(B + 1), 1),
                t("button", {
                  "aria-label": "删除联动",
                  onClick: (G) => {
                    l.node.events.splice(B, 1), i("record");
                  }
                }, [
                  u(a(ut), { size: 12 })
                ], 8, cs)
              ]),
              u(g, {
                modelValue: n.on,
                "onUpdate:modelValue": (G) => n.on = G,
                label: "触发事件",
                type: "select",
                options: [
                  { id: "click", name: "点击" },
                  { id: "hover", name: "悬浮" }
                ],
                onCommit: e[241] || (e[241] = (G) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              u(g, {
                modelValue: n.action,
                "onUpdate:modelValue": (G) => n.action = G,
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
                onCommit: e[242] || (e[242] = (G) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              ["link", "emit"].includes(n.action) ? x("", !0) : (r(), Y(g, {
                key: 0,
                modelValue: n.target,
                "onUpdate:modelValue": (G) => n.target = G,
                label: "目标组件",
                type: "select",
                options: [
                  { id: "*", name: "全部组件" },
                  ...l.project.nodes.filter((G) => G.id !== l.node.id).map((G) => ({ id: G.id, name: G.name }))
                ],
                onCommit: e[243] || (e[243] = (G) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])),
              ["filter", "drill", "emit"].includes(n.action) ? (r(), Y(g, {
                key: 1,
                modelValue: n.key,
                "onUpdate:modelValue": (G) => n.key = G,
                label: n.action === "drill" ? "子数据字段" : n.action === "emit" ? "事件名称" : "筛选字段",
                type: "text",
                onCommit: e[244] || (e[244] = (G) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : x("", !0),
              ["filter", "link", "emit"].includes(n.action) ? (r(), Y(g, {
                key: 2,
                modelValue: n.value,
                "onUpdate:modelValue": (G) => n.value = G,
                label: n.action === "link" ? "链接地址" : "取值表达式",
                type: "text",
                onCommit: e[245] || (e[245] = (G) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : x("", !0),
              ["filter", "emit"].includes(n.action) ? (r(), m("small", gs, "$name / $value 表示选中项的数据。")) : x("", !0)
            ]))), 128)),
            t("button", {
              class: "aw-secondary wide",
              onClick: Ze
            }, [
              u(a(Be), { size: 13 }),
              e[328] || (e[328] = C("添加联动", -1))
            ])
          ])) : x("", !0)
        ]))
      ], 64)) : (r(), m("div", bs, [
        t("div", ks, [
          t("span", null, V(l.count > 1 ? "MULTIPLE SELECTION" : "CANVAS SETTINGS"), 1),
          t("h2", null, V(l.count > 1 ? "已选择 " + l.count + " 个组件" : "让画面，自成一格。"), 1),
          t("p", null, V(l.count > 1 ? "支持批量统一外观与尺寸，或使用工具栏对齐排列。" : "从主题开始，每一处细节都可调整。"), 1)
        ]),
        l.count > 1 && l.selected.length > 1 ? (r(), m("section", ws, [
          t("h3", null, [
            e[330] || (e[330] = C(" 批量样式与尺寸 ", -1)),
            t("span", null, "BATCH · " + V(l.selected.length), 1)
          ]),
          u(g, {
            modelValue: M.value,
            "onUpdate:modelValue": [
              e[246] || (e[246] = (n) => M.value = n),
              e[247] || (e[247] = (n) => N("border", n))
            ],
            label: "统一边框",
            type: "select",
            options: a(rn)
          }, null, 8, ["modelValue", "options"]),
          t("div", hs, [
            u(g, {
              modelValue: R.value,
              "onUpdate:modelValue": e[248] || (e[248] = (n) => R.value = n),
              label: "统一宽度",
              min: 20,
              max: l.project.width * 3,
              onCommit: e[249] || (e[249] = (n) => be("w", R.value))
            }, null, 8, ["modelValue", "max"]),
            u(g, {
              modelValue: ie.value,
              "onUpdate:modelValue": e[250] || (e[250] = (n) => ie.value = n),
              label: "统一高度",
              min: 20,
              max: l.project.height * 3,
              onCommit: e[251] || (e[251] = (n) => be("h", ie.value))
            }, null, 8, ["modelValue", "max"])
          ]),
          u(g, {
            modelValue: re.value,
            "onUpdate:modelValue": e[252] || (e[252] = (n) => re.value = n),
            label: "不透明度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[253] || (e[253] = (n) => N("opacity", re.value))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: ae.value,
            "onUpdate:modelValue": e[254] || (e[254] = (n) => ae.value = n),
            label: "背景浓度",
            type: "range",
            min: 0,
            max: 100,
            unit: "%",
            onCommit: e[255] || (e[255] = (n) => N("bgOpacity", ae.value))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: D.value,
            "onUpdate:modelValue": e[256] || (e[256] = (n) => D.value = n),
            label: "圆角",
            type: "range",
            min: 0,
            max: 80,
            unit: "px",
            onCommit: e[257] || (e[257] = (n) => N("radius", D.value))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: ve.value,
            "onUpdate:modelValue": e[258] || (e[258] = (n) => ve.value = n),
            label: "文字字号",
            min: 8,
            max: 160,
            unit: "px",
            onCommit: e[259] || (e[259] = (n) => N("fontSize", ve.value))
          }, null, 8, ["modelValue"]),
          t("div", xs, [
            u(g, {
              "model-value": Q.value || a(dt).find((n) => n.id === l.project.theme)?.text,
              label: "统一文字色",
              type: "color",
              "onUpdate:modelValue": e[260] || (e[260] = (n) => Q.value = n),
              onCommit: e[261] || (e[261] = (n) => N("color", Q.value))
            }, null, 8, ["model-value"]),
            u(g, {
              "model-value": S.value || a(dt).find((n) => n.id === l.project.theme)?.accent,
              label: "统一强调色",
              type: "color",
              "onUpdate:modelValue": e[262] || (e[262] = (n) => S.value = n),
              onCommit: e[263] || (e[263] = (n) => N("accent", S.value))
            }, null, 8, ["model-value"])
          ])
        ])) : x("", !0),
        t("section", Cs, [
          e[331] || (e[331] = t("h3", null, [
            C("画布尺寸 "),
            t("span", null, "PX")
          ], -1)),
          t("div", Vs, [
            u(g, {
              modelValue: l.project.width,
              "onUpdate:modelValue": e[264] || (e[264] = (n) => l.project.width = n),
              label: "宽度",
              min: 320,
              max: 15360,
              onCommit: e[265] || (e[265] = (n) => i("record"))
            }, null, 8, ["modelValue"]),
            u(g, {
              modelValue: l.project.height,
              "onUpdate:modelValue": e[266] || (e[266] = (n) => l.project.height = n),
              label: "高度",
              min: 240,
              max: 8640,
              onCommit: e[267] || (e[267] = (n) => i("record"))
            }, null, 8, ["modelValue"])
          ]),
          t("div", $s, [
            (r(), m(z, null, X([
              ["1080P", 1920, 1080],
              ["4K", 3840, 2160],
              ["双联屏", 3840, 1080]
            ], ([n, B, G]) => t("button", {
              onClick: (j) => Re(B, G)
            }, V(n), 9, Ms)), 64))
          ]),
          u(g, {
            modelValue: l.project.fit,
            "onUpdate:modelValue": e[268] || (e[268] = (n) => l.project.fit = n),
            label: "屏幕适配",
            type: "select",
            options: [
              { id: "contain", name: "等比适应 · 完整显示" },
              { id: "cover", name: "等比铺满 · 裁切边缘" },
              { id: "width", name: "宽度自适应" },
              { id: "stretch", name: "全屏拉伸" }
            ],
            onCommit: e[269] || (e[269] = (n) => i("record"))
          }, null, 8, ["modelValue"])
        ]),
        t("section", Ss, [
          t("h3", null, [
            e[332] || (e[332] = C(" 色彩主题 ", -1)),
            t("span", null, V(a(dt).length) + " THEMES", 1)
          ]),
          t("div", js, [
            (r(!0), m(z, null, X(a(dt), (n) => (r(), m("button", {
              key: n.id,
              class: pe({ active: l.project.theme === n.id }),
              "aria-label": "主题 " + n.name,
              "aria-pressed": l.project.theme === n.id,
              onClick: (B) => {
                l.project.theme = n.id, i("record");
              }
            }, [
              t("span", {
                style: Se({ background: n.bg })
              }, [
                (r(!0), m(z, null, X(n.palette.slice(0, 3), (B) => (r(), m("i", {
                  style: Se({ background: B })
                }, null, 4))), 256)),
                l.project.theme === n.id ? (r(), Y(a(kn), {
                  key: 0,
                  size: 12,
                  style: Se({ color: n.accent })
                }, null, 8, ["style"])) : x("", !0)
              ], 4),
              t("small", null, V(n.name), 1)
            ], 10, Us))), 128))
          ])
        ]),
        t("section", Ls, [
          e[333] || (e[333] = t("h3", null, "科技背景", -1)),
          u(g, {
            modelValue: l.project.background.type,
            "onUpdate:modelValue": e[270] || (e[270] = (n) => l.project.background.type = n),
            label: "动态背景",
            type: "select",
            options: a(po),
            onCommit: e[271] || (e[271] = (n) => i("record"))
          }, null, 8, ["modelValue", "options"]),
          u(g, {
            "model-value": l.project.background.color || a(dt).find((n) => n.id === l.project.theme)?.bg,
            label: "背景底色",
            type: "color",
            "onUpdate:modelValue": e[272] || (e[272] = (n) => l.project.background.color = n),
            onCommit: e[273] || (e[273] = (n) => i("record"))
          }, null, 8, ["model-value"]),
          u(g, {
            modelValue: l.project.background.density,
            "onUpdate:modelValue": e[274] || (e[274] = (n) => l.project.background.density = n),
            label: "粒子密度",
            type: "range",
            min: 10,
            max: 100,
            onCommit: e[275] || (e[275] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.background.opacity,
            "onUpdate:modelValue": e[276] || (e[276] = (n) => l.project.background.opacity = n),
            label: "背景强度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[277] || (e[277] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.background.speed,
            "onUpdate:modelValue": e[278] || (e[278] = (n) => l.project.background.speed = n),
            label: "运动速度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.1,
            onCommit: e[279] || (e[279] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.background.image,
            "onUpdate:modelValue": e[280] || (e[280] = (n) => l.project.background.image = n),
            label: "背景图片 URL",
            type: "text",
            onCommit: e[281] || (e[281] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          t("button", {
            class: "aw-secondary wide",
            onClick: e[282] || (e[282] = (n) => i("assets"))
          }, "打开素材库"),
          l.project.background.assetId || l.project.background.image ? (r(), m("button", {
            key: 0,
            class: "aw-secondary wide",
            onClick: e[283] || (e[283] = (n) => i("clear-bg"))
          }, " 清除背景图 ")) : x("", !0)
        ]),
        t("section", zs, [
          e[334] || (e[334] = t("h3", null, [
            C("全局变量 "),
            t("span", null, "VARIABLES")
          ], -1)),
          e[335] || (e[335] = t("p", { class: "aw-field-note" }, " 供动态接口使用，如 {{region}}、{{period}}。 ", -1)),
          (r(!0), m(z, null, X(Object.keys(l.project.variables || {}), (n) => (r(), m("div", {
            key: n,
            class: "aw-var-row"
          }, [
            t("span", {
              class: "aw-var-key",
              title: n
            }, V(n), 9, Is),
            oe(t("input", {
              "onUpdate:modelValue": (B) => l.project.variables[n] = B,
              "aria-label": "变量值 " + n,
              maxlength: "120",
              onChange: e[284] || (e[284] = (B) => i("record"))
            }, null, 40, Es), [
              [me, l.project.variables[n]]
            ]),
            t("button", {
              "aria-label": "删除变量 " + n,
              onClick: (B) => We(n)
            }, [
              u(a(ut), { size: 12 })
            ], 8, Ps)
          ]))), 128)),
          t("div", As, [
            oe(t("input", {
              "onUpdate:modelValue": e[285] || (e[285] = (n) => P.value = n),
              "aria-label": "新增变量名",
              placeholder: "变量名 (如 region)"
            }, null, 512), [
              [me, P.value]
            ]),
            oe(t("input", {
              "onUpdate:modelValue": e[286] || (e[286] = (n) => h.value = n),
              "aria-label": "新增变量值",
              placeholder: "默认值 (如 shanghai)"
            }, null, 512), [
              [me, h.value]
            ]),
            t("button", {
              class: "aw-secondary",
              "aria-label": "添加变量",
              onClick: ce
            }, [
              u(a(Be), { size: 13 })
            ])
          ])
        ]),
        t("section", Ts, [
          e[338] || (e[338] = t("h3", null, [
            C("画面滤镜 "),
            t("span", null, "CINEMATIC")
          ], -1)),
          u(g, {
            modelValue: l.project.filters.glow,
            "onUpdate:modelValue": e[287] || (e[287] = (n) => l.project.filters.glow = n),
            label: "全局辉光 Glow",
            type: "range",
            min: 0,
            max: 10,
            step: 0.5,
            unit: "px",
            onCommit: e[288] || (e[288] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.filters.vignette,
            "onUpdate:modelValue": e[289] || (e[289] = (n) => l.project.filters.vignette = n),
            label: "暗角",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[290] || (e[290] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.filters.brightness,
            "onUpdate:modelValue": e[291] || (e[291] = (n) => l.project.filters.brightness = n),
            label: "亮度",
            type: "range",
            min: 0.3,
            max: 2,
            step: 0.05,
            onCommit: e[292] || (e[292] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.filters.contrast,
            "onUpdate:modelValue": e[293] || (e[293] = (n) => l.project.filters.contrast = n),
            label: "对比度",
            type: "range",
            min: 0.5,
            max: 2,
            step: 0.05,
            onCommit: e[294] || (e[294] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.filters.saturation,
            "onUpdate:modelValue": e[295] || (e[295] = (n) => l.project.filters.saturation = n),
            label: "饱和度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.05,
            onCommit: e[296] || (e[296] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          u(g, {
            modelValue: l.project.filters.hue,
            "onUpdate:modelValue": e[297] || (e[297] = (n) => l.project.filters.hue = n),
            label: "色相",
            type: "range",
            min: -180,
            max: 180,
            unit: "°",
            onCommit: e[298] || (e[298] = (n) => i("record"))
          }, null, 8, ["modelValue"]),
          t("details", Ns, [
            e[337] || (e[337] = t("summary", null, "高级色彩矩阵 · 4 × 5", -1)),
            t("div", Ds, [
              (r(!0), m(z, null, X(l.project.filters.matrix, (n, B) => oe((r(), m("input", {
                key: B,
                "onUpdate:modelValue": (G) => l.project.filters.matrix[B] = G,
                type: "number",
                min: "-3",
                max: "3",
                step: ".05",
                "aria-label": "色彩矩阵 " + (B + 1),
                onChange: e[299] || (e[299] = (G) => i("record"))
              }, null, 40, Os)), [
                [
                  me,
                  l.project.filters.matrix[B],
                  void 0,
                  { number: !0 }
                ]
              ])), 128))
            ]),
            t("button", {
              class: "aw-secondary wide",
              onClick: Qe
            }, [
              u(a(ia), { size: 12 }),
              e[336] || (e[336] = C("重置矩阵 ", -1))
            ])
          ])
        ]),
        t("div", Hs, [
          u(a(Go), { size: 14 }),
          e[339] || (e[339] = t("p", null, "配置实时生效。选中画布组件，可单独调整样式、数据与交互。", -1))
        ])
      ]))
    ]));
  }
}, Bs = {
  class: "source-panel",
  "aria-label": "统一数据源管理"
}, Js = { class: "source-layout" }, qs = ["onClick"], Fs = ["value"], Gs = ["value"], Ks = { key: 0 }, Ws = { key: 1 }, Xs = { key: 0 }, Zs = { key: 4 }, Ys = { key: 5 }, Qs = { key: 6 }, _s = {
  key: 7,
  class: "fields"
}, er = {
  key: 1,
  class: "empty"
}, tr = {
  key: 0,
  class: "error",
  role: "alert"
}, nr = {
  key: 1,
  class: "result",
  role: "status"
}, lr = {
  key: 0,
  class: "actions"
}, or = ["disabled"], ar = ["disabled"], ir = {
  __name: "DataSourcesPanel",
  props: {
    sources: { type: Array, default: () => [] },
    variables: { type: Object, default: () => ({}) },
    usedIds: { type: Array, default: () => [] }
  },
  emits: ["save", "close"],
  setup(l, { emit: O }) {
    const v = l, i = O, f = Sn(), k = {
      static: "静态 JSON",
      http: "HTTP",
      websocket: "WebSocket",
      sql: "SQL",
      host: "宿主推送"
    }, q = (Q) => ({
      ...Wn(Q.kind, Q.id),
      ...JSON.parse(JSON.stringify(Q)),
      valueText: JSON.stringify(Q.value ?? [], null, 2),
      headersText: JSON.stringify(Q.headers || {}, null, 2),
      paramsText: JSON.stringify(Q.params || [], null, 2)
    }), L = U(v.sources.map(q)), y = U(L.value[0]?.id || ""), c = K(() => L.value.find((Q) => Q.id === y.value)), F = U(""), J = U(null), P = U(!1);
    function h() {
      const Q = q(Wn("http", "source_" + Gt()));
      L.value.push(Q), y.value = Q.id, F.value = "", J.value = null;
    }
    L.value.length || h();
    function M() {
      if (c.value) {
        if (v.usedIds.includes(c.value.id)) {
          F.value = "此数据源正在使用，请先解除组件和图元的绑定。";
          return;
        }
        L.value = L.value.filter((Q) => Q.id !== y.value), y.value = L.value[0]?.id || "", F.value = "", J.value = null;
      }
    }
    function re(Q) {
      const { valueText: S, headersText: R, paramsText: ie, ...N } = Q;
      if (!N.name.trim()) throw Error("请输入数据源名称");
      if (N.name = N.name.trim(), N.kind === "static")
        try {
          N.value = JSON.parse(S);
        } catch {
          throw Error("静态 JSON 格式无效");
        }
      if (N.kind === "http") {
        try {
          N.headers = JSON.parse(R || "{}");
        } catch {
          throw Error("请求头 JSON 格式无效");
        }
        if (!N.headers || typeof N.headers != "object" || Array.isArray(N.headers) || Object.values(N.headers).some((ce) => typeof ce != "string"))
          throw Error("请求头须为字符串值的 JSON 对象");
        if (!/^(https?:\/\/|\/(?!\/))/i.test(N.url.trim()))
          throw Error("请输入有效的 HTTP/HTTPS 或站内地址");
      }
      if (N.kind === "websocket" && !/^wss?:\/\//i.test(N.url.trim()))
        throw Error("请输入有效的 WS/WSS 地址");
      if (N.kind === "sql") {
        try {
          N.params = JSON.parse(ie || "[]");
        } catch {
          throw Error("SQL 参数 JSON 格式无效");
        }
        if (!Array.isArray(N.params) || !N.sql.trim()) throw Error("请填写 SQL 和数组形式的参数");
      }
      N.interval = Math.max(0, Number(N.interval) || 0), N.timeout = Math.max(500, Number(N.timeout) || 1e4);
      const be = {
        id: N.id,
        name: N.name,
        kind: N.kind,
        path: N.path || "",
        sampleFields: N.sampleFields || []
      };
      return N.kind === "static" ? { ...be, value: N.value } : N.kind === "host" ? be : N.kind === "sql" ? { ...be, sql: N.sql, params: N.params, interval: N.interval, timeout: N.timeout } : N.kind === "websocket" ? { ...be, url: N.url.trim(), timeout: N.timeout } : {
        ...be,
        url: N.url.trim(),
        method: N.method,
        headers: N.headers,
        body: N.method === "POST" ? N.body : "",
        interval: N.interval,
        timeout: N.timeout
      };
    }
    function ae() {
      F.value = "";
      try {
        i("save", L.value.map(re));
      } catch (Q) {
        F.value = Q.message;
      }
    }
    async function D() {
      if (!c.value || P.value) return;
      F.value = "", J.value = null, P.value = !0;
      const Q = c.value;
      try {
        const S = re(Q), R = await to(S, v.variables, {
          request: f.request,
          transformResponse: f.transformResponse
        });
        Q.sampleFields = R.fields, c.value === Q && (J.value = "连接成功，识别到 " + R.fields.length + " 个字段");
      } catch (S) {
        c.value === Q && (F.value = S.message);
      } finally {
        P.value = !1;
      }
    }
    function ve(Q) {
      y.value = Q, F.value = "", J.value = null;
    }
    return (Q, S) => (r(), m("section", Bs, [
      t("header", null, [
        S[15] || (S[15] = t("div", null, [
          t("strong", null, "数据源管理"),
          t("small", null, "项目内的组件和组态图元共用数据源")
        ], -1)),
        t("button", {
          type: "button",
          onClick: S[0] || (S[0] = (R) => i("close"))
        }, [
          u(a(Ut), { size: 16 }),
          S[14] || (S[14] = C(" 关闭", -1))
        ])
      ]),
      t("div", Js, [
        t("aside", null, [
          t("button", {
            type: "button",
            class: "primary",
            onClick: h
          }, [
            u(a(Be), { size: 15 }),
            S[16] || (S[16] = C(" 新增数据源", -1))
          ]),
          (r(!0), m(z, null, X(L.value, (R) => (r(), m("button", {
            key: R.id,
            type: "button",
            class: pe({ selected: R.id === y.value }),
            onClick: (ie) => ve(R.id)
          }, [
            u(a(kt), { size: 15 }),
            t("span", null, [
              C(V(R.name), 1),
              t("small", null, V(k[R.kind]), 1)
            ])
          ], 10, qs))), 128))
        ]),
        c.value ? (r(), m("article", {
          key: c.value.id
        }, [
          t("label", null, [
            S[17] || (S[17] = C("名称", -1)),
            oe(t("input", {
              "onUpdate:modelValue": S[1] || (S[1] = (R) => c.value.name = R),
              maxlength: "80"
            }, null, 512), [
              [me, c.value.name]
            ])
          ]),
          t("label", null, [
            S[18] || (S[18] = C("类型", -1)),
            oe(t("select", {
              "onUpdate:modelValue": S[2] || (S[2] = (R) => c.value.kind = R),
              onChange: S[3] || (S[3] = (R) => {
                F.value = "", J.value = null;
              })
            }, [
              (r(!0), m(z, null, X(a(eo), (R) => (r(), m("option", {
                key: R,
                value: R
              }, V(k[R]), 9, Fs))), 128))
            ], 544), [
              [Ft, c.value.kind]
            ])
          ]),
          t("label", null, [
            S[19] || (S[19] = C("数据源 ID", -1)),
            t("input", {
              value: c.value.id,
              readonly: ""
            }, null, 8, Gs)
          ]),
          c.value.kind === "static" ? (r(), m("label", Ks, [
            S[20] || (S[20] = C("静态 JSON", -1)),
            oe(t("textarea", {
              "onUpdate:modelValue": S[4] || (S[4] = (R) => c.value.valueText = R),
              rows: "8",
              spellcheck: "false"
            }, null, 512), [
              [me, c.value.valueText]
            ])
          ])) : x("", !0),
          ["http", "websocket"].includes(c.value.kind) ? (r(), m("label", Ws, [
            C(V(c.value.kind === "http" ? "接口地址" : "WebSocket 地址"), 1),
            oe(t("input", {
              "onUpdate:modelValue": S[5] || (S[5] = (R) => c.value.url = R),
              placeholder: "https://api.example.com/metrics"
            }, null, 512), [
              [me, c.value.url]
            ])
          ])) : x("", !0),
          c.value.kind === "http" ? (r(), m(z, { key: 2 }, [
            t("label", null, [
              S[22] || (S[22] = C("请求方法", -1)),
              oe(t("select", {
                "onUpdate:modelValue": S[6] || (S[6] = (R) => c.value.method = R)
              }, [...S[21] || (S[21] = [
                t("option", null, "GET", -1),
                t("option", null, "POST", -1)
              ])], 512), [
                [Ft, c.value.method]
              ])
            ]),
            t("label", null, [
              S[23] || (S[23] = C("请求头 JSON", -1)),
              oe(t("textarea", {
                "onUpdate:modelValue": S[7] || (S[7] = (R) => c.value.headersText = R),
                rows: "3",
                spellcheck: "false"
              }, null, 512), [
                [me, c.value.headersText]
              ])
            ]),
            c.value.method === "POST" ? (r(), m("label", Xs, [
              S[24] || (S[24] = C("请求体", -1)),
              oe(t("textarea", {
                "onUpdate:modelValue": S[8] || (S[8] = (R) => c.value.body = R),
                rows: "3",
                spellcheck: "false"
              }, null, 512), [
                [me, c.value.body]
              ])
            ])) : x("", !0)
          ], 64)) : x("", !0),
          c.value.kind === "sql" ? (r(), m(z, { key: 3 }, [
            t("label", null, [
              S[25] || (S[25] = C("SQL 查询", -1)),
              oe(t("textarea", {
                "onUpdate:modelValue": S[9] || (S[9] = (R) => c.value.sql = R),
                rows: "4",
                spellcheck: "false"
              }, null, 512), [
                [me, c.value.sql]
              ])
            ]),
            t("label", null, [
              S[26] || (S[26] = C("参数 JSON 数组", -1)),
              oe(t("textarea", {
                "onUpdate:modelValue": S[10] || (S[10] = (R) => c.value.paramsText = R),
                rows: "2"
              }, null, 512), [
                [me, c.value.paramsText]
              ])
            ]),
            S[27] || (S[27] = t("small", null, "需要可用的 SQL 查询后端。", -1))
          ], 64)) : x("", !0),
          !["static", "host"].includes(c.value.kind) && c.value.kind !== "websocket" ? (r(), m("label", Zs, [
            S[28] || (S[28] = C("轮询间隔（毫秒，0 为仅请求一次）", -1)),
            oe(t("input", {
              "onUpdate:modelValue": S[11] || (S[11] = (R) => c.value.interval = R),
              type: "number",
              min: "0"
            }, null, 512), [
              [
                me,
                c.value.interval,
                void 0,
                { number: !0 }
              ]
            ])
          ])) : x("", !0),
          ["static", "host"].includes(c.value.kind) ? x("", !0) : (r(), m("label", Ys, [
            S[29] || (S[29] = C("超时（毫秒）", -1)),
            oe(t("input", {
              "onUpdate:modelValue": S[12] || (S[12] = (R) => c.value.timeout = R),
              type: "number",
              min: "500"
            }, null, 512), [
              [
                me,
                c.value.timeout,
                void 0,
                { number: !0 }
              ]
            ])
          ])),
          t("label", null, [
            S[30] || (S[30] = C("数据根路径（可选）", -1)),
            oe(t("input", {
              "onUpdate:modelValue": S[13] || (S[13] = (R) => c.value.path = R),
              placeholder: "例如 data.devices"
            }, null, 512), [
              [me, c.value.path]
            ])
          ]),
          c.value.kind === "host" ? (r(), m("small", Qs, "播放器通过 setSourceData(id, payload) 推送数据。")) : x("", !0),
          S[32] || (S[32] = t("small", { "v-else-if": "current.kind === 'http'" }, "地址和请求内容可使用 {{ 变量名 }}。请勿在项目中保存密钥。", -1)),
          c.value.sampleFields?.length ? (r(), m("div", _s, [
            S[31] || (S[31] = t("strong", null, "识别字段", -1)),
            (r(!0), m(z, null, X(c.value.sampleFields, (R) => (r(), m("code", { key: R }, V(R), 1))), 128))
          ])) : x("", !0)
        ])) : (r(), m("article", er, [
          u(a(kt), { size: 32 }),
          S[33] || (S[33] = t("strong", null, "暂无项目数据源", -1)),
          S[34] || (S[34] = t("p", null, "点击「新增数据源」，即可供组件和组态图元共用。", -1))
        ]))
      ]),
      F.value ? (r(), m("p", tr, V(F.value), 1)) : x("", !0),
      J.value ? (r(), m("p", nr, V(J.value), 1)) : x("", !0),
      t("footer", null, [
        c.value ? (r(), m("div", lr, [
          c.value.kind !== "host" ? (r(), m("button", {
            key: 0,
            type: "button",
            disabled: P.value,
            onClick: D
          }, [
            u(a(xn), { size: 14 }),
            C(" " + V(P.value ? "测试中" : "测试并识别字段"), 1)
          ], 8, or)) : x("", !0),
          t("button", {
            type: "button",
            class: "remove",
            onClick: M
          }, [
            u(a(ut), { size: 14 }),
            S[35] || (S[35] = C(" 删除", -1))
          ])
        ])) : x("", !0),
        t("button", {
          type: "button",
          class: "primary",
          disabled: P.value,
          onClick: ae
        }, [
          u(a(kl), { size: 15 }),
          S[36] || (S[36] = C(" 保存数据源 ", -1))
        ], 8, ar)
      ])
    ]));
  }
}, sr = /* @__PURE__ */ Mn(ir, [["__scopeId", "data-v-583721bc"]]), rr = { key: 0 }, dr = {
  key: 0,
  d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18V49H8Z",
  fill: "currentColor",
  opacity: ".1"
}, ur = {
  key: 1,
  fill: "none",
  stroke: "currentColor"
}, mr = {
  key: 0,
  cx: "60",
  cy: "30",
  r: "13",
  "stroke-width": ".6"
}, pr = {
  key: 1,
  x: "60",
  y: "34",
  fill: "currentColor",
  stroke: "none",
  "text-anchor": "middle",
  "font-size": "11"
}, vr = { key: 2 }, yr = ["font-size"], fr = {
  key: 3,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": ".9"
}, cr = { key: 4 }, gr = ["transform"], br = ["width", "opacity"], kr = {
  key: 5,
  fill: "none",
  stroke: "currentColor"
}, wr = {
  key: 6,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.6",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, hr = {
  key: 7,
  fill: "none",
  stroke: "currentColor",
  opacity: ".6"
}, xr = { key: 8 }, Cr = ["x", "y", "height", "opacity"], Vr = {
  __name: "MiniPreview",
  props: { type: String, color: { default: "#448f85" } },
  setup(l) {
    return (O, v) => (r(), m("svg", {
      class: "aw-mini-preview",
      viewBox: "0 0 120 60",
      "aria-hidden": "true",
      style: Se({ color: l.color })
    }, [
      ["line", "area"].includes(l.type) ? (r(), m("g", rr, [
        v[0] || (v[0] = t("path", {
          d: "M8 47H112M8 29H112M8 11H112",
          stroke: "currentColor",
          opacity: ".08"
        }, null, -1)),
        l.type === "area" ? (r(), m("path", dr)) : x("", !0),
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
      ])) : ["donut", "pie", "progress", "gauge", "globe"].includes(l.type) ? (r(), m("g", ur, [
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
        l.type === "globe" ? (r(), m("circle", mr)) : (r(), m("text", pr, " 78% "))
      ])) : ["number", "clock", "text", "header"].includes(l.type) ? (r(), m("g", vr, [
        t("text", {
          x: "60",
          y: "33",
          "text-anchor": "middle",
          fill: "currentColor",
          "font-size": l.type === "number" ? 23 : 16,
          "font-weight": "500"
        }, V(l.type === "number" ? "36,892" : l.type === "clock" ? "14:32:08" : l.type === "header" ? "智慧 · 未来" : "Aa 标题"), 9, yr),
        v[5] || (v[5] = t("path", {
          d: "M35 45H85",
          stroke: "currentColor",
          opacity: ".2"
        }, null, -1))
      ])) : ["scene", "model", "map"].includes(l.type) ? (r(), m("g", fr, [...v[6] || (v[6] = [
        t("path", {
          d: "M10 44L56 18L111 39L64 58Z",
          opacity: ".22"
        }, null, -1),
        t("path", { d: "M27 41V24L40 17L52 23V40L40 47ZM40 17V47M27 24L40 31L52 23M57 37V12L70 5L83 11V35L70 43ZM70 5V43M57 12L70 20L83 11M82 42V30L94 24L104 29V42L94 48ZM94 24V48M82 30L94 36L104 29" }, null, -1)
      ])])) : ["table", "ranking", "hbar"].includes(l.type) ? (r(), m("g", cr, [
        (r(), m(z, null, X([83, 62, 72, 48], (i, f) => t("g", {
          transform: `translate(14 ${9 + f * 12})`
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
            opacity: 0.6 - f * 0.1
          }, null, 8, br)
        ], 8, gr)), 64))
      ])) : l.type === "radar" ? (r(), m("g", kr, [...v[9] || (v[9] = [
        t("path", {
          d: "M60 5L88 24L77 54H43L32 24ZM60 15L78 27L71 44H49L42 27Z",
          opacity: ".2"
        }, null, -1),
        t("path", {
          d: "M60 9L78 27L72 48L43 51L39 26Z",
          fill: "currentColor",
          "fill-opacity": ".13"
        }, null, -1)
      ])])) : l.type === "scada" ? (r(), m("g", wr, [...v[10] || (v[10] = [
        Gl('<rect x="12" y="14" width="22" height="32" rx="3" fill="currentColor" fill-opacity=".14"></rect><path d="M34 30H54M66 30H86"></path><circle cx="60" cy="30" r="8" fill="currentColor" fill-opacity=".16"></circle><path d="M57 26L64 30L57 34Z" fill="currentColor" stroke="none"></path><path d="M86 30V18H102"></path><rect x="96" y="12" width="12" height="12" rx="2" fill="currentColor" fill-opacity=".22"></rect><circle cx="23" cy="23" r="3" fill="currentColor" stroke="none"></circle>', 7)
      ])])) : ["image", "video", "svg"].includes(l.type) ? (r(), m("g", hr, [...v[11] || (v[11] = [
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
      ])])) : (r(), m("g", xr, [
        (r(), m(z, null, X([17, 31, 24, 42, 34, 48, 38], (i, f) => t("rect", {
          key: f,
          x: 15 + f * 13,
          y: 54 - i,
          width: "7",
          height: i,
          rx: "2",
          fill: "currentColor",
          opacity: 0.3 + f * 0.08
        }, null, 8, Cr)), 64))
      ]))
    ], 4));
  }
}, $r = ["fill"], Mr = {
  x: "960",
  y: "76",
  "text-anchor": "middle",
  fill: "currentColor",
  "font-size": "28",
  "letter-spacing": "12"
}, Sr = { key: 0 }, jr = ["x", "y", "width", "height", "rx"], Ur = ["x", "y"], Lr = ["x", "y"], zr = { key: 1 }, Ir = ["x", "y", "width", "height", "rx"], Er = ["d"], Pr = ["transform"], Ar = ["y", "width", "opacity"], Tr = ["x", "y", "height", "opacity"], Nr = ["transform"], Dr = {
  key: 0,
  rx: "370",
  ry: "135",
  fill: "none",
  stroke: "currentColor",
  "stroke-dasharray": "4 15",
  opacity: ".3"
}, Or = {
  key: 1,
  transform: "scale(1 .5) rotate(-30)"
}, Hr = ["x", "opacity"], Rr = { key: 2 }, Br = ["transform"], Jr = { key: 3 }, qr = { key: 4 }, Fr = ["x", "y"], Gr = ["cx", "cy"], Kr = {
  key: 5,
  transform: "rotate(-12)"
}, Wr = ["d"], Xr = { key: 6 }, Zr = ["transform"], Yr = ["d"], Qr = ["d"], _r = {
  __name: "TemplatePreview",
  props: { template: Object },
  setup(l) {
    const O = l, v = K(() => qt(O.template.id)), i = K(() => jn(v.value.theme)), f = K(
      () => v.value.nodes.find((q) => ["scene", "globe", "map"].includes(q.type))
    ), k = [12, 31, 22, 46, 35, 55, 42, 61, 49, 70];
    return (q, L) => (r(), m("svg", {
      viewBox: "0 0 1920 1080",
      class: "aw-template-layout",
      "aria-hidden": "true",
      style: Se({ color: l.template.color })
    }, [
      t("rect", {
        width: "1920",
        height: "1080",
        fill: i.value.bg
      }, null, 8, $r),
      L[16] || (L[16] = t("path", {
        d: "M0 100H580L650 135H1270L1340 100H1920M0 115H560M1360 115H1920",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "4",
        opacity: ".6"
      }, null, -1)),
      t("text", Mr, V(l.template.en), 1),
      (r(!0), m(z, null, X(v.value.nodes, (y) => (r(), m(z, {
        key: y.id
      }, [
        y.type === "number" ? (r(), m("g", Sr, [
          t("rect", {
            x: y.x,
            y: y.y,
            width: y.w,
            height: y.h,
            rx: y.style.radius,
            fill: "currentColor",
            opacity: ".07"
          }, null, 8, jr),
          t("text", {
            x: y.x + 22,
            y: y.y + 35,
            "font-size": "16",
            fill: "currentColor",
            opacity: ".55"
          }, V(y.props.title), 9, Ur),
          t("text", {
            x: y.x + 22,
            y: y.y + 85,
            "font-size": "45",
            fill: "#e6eff1"
          }, V(y.props.value.toLocaleString()), 9, Lr)
        ])) : a(Un).includes(y.type) || y.type === "table" || y.type === "ranking" ? (r(), m("g", zr, [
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
          }, null, 8, Ir),
          t("path", {
            d: `M${y.x + 20} ${y.y + 34}H${y.x + y.w * 0.66}`,
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "5"
          }, null, 8, Er),
          t("g", {
            transform: `translate(${y.x + 25},${y.y + 60}) scale(${(y.w - 50) / 320},${(y.h - 90) / 160})`
          }, [
            ["donut", "gauge", "radar"].includes(y.type) ? (r(), m(z, { key: 0 }, [
              L[0] || (L[0] = t("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                opacity: ".15"
              }, null, -1)),
              L[1] || (L[1] = t("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                "stroke-dasharray": "255 377",
                transform: "rotate(-90 115 80)"
              }, null, -1)),
              L[2] || (L[2] = t("path", {
                d: "M225 40H310M225 80H290M225 120H300",
                stroke: "currentColor",
                "stroke-width": "7",
                opacity: ".45"
              }, null, -1))
            ], 64)) : ["area", "line"].includes(y.type) ? (r(), m(z, { key: 1 }, [
              L[3] || (L[3] = t("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30V160H0Z",
                fill: "currentColor",
                opacity: ".12"
              }, null, -1)),
              L[4] || (L[4] = t("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1))
            ], 64)) : ["hbar", "table", "ranking"].includes(y.type) ? (r(), m(z, { key: 2 }, X([280, 234, 260, 198], (c, F) => t("rect", {
              x: "0",
              y: F * 37,
              width: c,
              height: "11",
              rx: "3",
              fill: "currentColor",
              opacity: 0.65 - F * 0.1
            }, null, 8, Ar)), 64)) : (r(), m(z, { key: 3 }, X(k, (c, F) => t("rect", {
              x: F * 32,
              y: 160 - c * 2,
              width: "19",
              height: c * 2,
              fill: "currentColor",
              opacity: 0.4 + F * 0.05
            }, null, 8, Tr)), 64))
          ], 8, Pr)
        ])) : x("", !0)
      ], 64))), 128)),
      f.value ? (r(), m("g", {
        key: 0,
        transform: `translate(${f.value.x + f.value.w * 0.5},${f.value.y + f.value.h * 0.59}) scale(${f.value.w / 850})`
      }, [
        l.template.id === "campus" ? (r(), m("ellipse", Dr)) : x("", !0),
        L[15] || (L[15] = t("g", {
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
        l.template.id === "agriculture" ? (r(), m("g", Or, [
          (r(), m(z, null, X(5, (y) => t("rect", {
            x: -245 + (y - 1) * 70,
            y: "-160",
            width: "52",
            height: "330",
            rx: "6",
            fill: "currentColor",
            opacity: 0.16 + y * 0.05
          }, null, 8, Hr)), 64)),
          L[5] || (L[5] = t("rect", {
            x: "140",
            y: "-160",
            width: "100",
            height: "330",
            fill: "#75cbc5",
            opacity: ".3"
          }, null, -1))
        ])) : l.template.id === "industry" ? (r(), m("g", Rr, [
          (r(), m(z, null, X(6, (y) => t("g", {
            transform: `translate(${y % 3 * 150 - 180},${Math.floor(y / 3) * 65 - 60})`
          }, [...L[6] || (L[6] = [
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
          ])], 8, Br)), 64))
        ])) : l.template.id === "regions" ? (r(), m("g", Jr, [...L[7] || (L[7] = [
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
        ])])) : l.template.id === "gis" ? (r(), m("g", qr, [
          L[8] || (L[8] = t("rect", {
            x: "-355",
            y: "-200",
            width: "710",
            height: "400",
            fill: "#183c36"
          }, null, -1)),
          L[9] || (L[9] = t("path", {
            d: "M-355 100L355 -110M-200 -200L50 200M-355 -100L355 80",
            stroke: "#77ac8e",
            opacity: ".35",
            "stroke-width": "14"
          }, null, -1)),
          (r(), m(z, null, X(6, (y) => t("rect", {
            x: y % 3 * 180 - 290,
            y: Math.floor(y / 3) * 150 - 160,
            width: "120",
            height: "100",
            fill: "#358277",
            stroke: "currentColor",
            "stroke-dasharray": "8 6",
            "stroke-width": "3"
          }, null, 8, Fr)), 64)),
          (r(), m(z, null, X(3, (y) => t("circle", {
            cx: y * 170 - 340,
            cy: y % 2 ? 30 : -100,
            r: "10",
            fill: "currentColor"
          }, null, 8, Gr)), 64))
        ])) : l.template.id === "machine" ? (r(), m("g", Kr, [
          L[10] || (L[10] = t("path", {
            d: "M-360 0H340",
            stroke: "currentColor",
            "stroke-width": "30"
          }, null, -1)),
          L[11] || (L[11] = t("rect", {
            x: "-120",
            y: "-100",
            width: "150",
            height: "200",
            rx: "28",
            fill: "#263850",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          L[12] || (L[12] = t("rect", {
            x: "125",
            y: "-78",
            width: "190",
            height: "156",
            rx: "20",
            fill: "#384f69",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          (r(), m(z, null, X(12, (y) => t("path", {
            d: `M${130 + y * 14} -72V72`,
            stroke: "currentColor",
            opacity: ".65",
            "stroke-width": "3"
          }, null, 8, Wr)), 64)),
          L[13] || (L[13] = t("ellipse", {
            cx: "-260",
            cy: "0",
            rx: "20",
            ry: "80",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "8"
          }, null, -1)),
          L[14] || (L[14] = t("path", {
            d: "M-280 -160V160M-310 0L-200 120M-300 10L-210 -130",
            stroke: "currentColor",
            "stroke-width": "18",
            opacity: ".4"
          }, null, -1))
        ])) : (r(), m("g", Xr, [
          (r(!0), m(z, null, X(l.template.id === "city" ? 20 : 6, (y) => (r(), m("g", {
            transform: `translate(${y % 5 * 110 - 220},${Math.floor(y / 5) * 45 - 70})`
          }, [
            t("path", {
              d: `M0 30V${-k[y % 10]}L30 ${-k[y % 10] - 15}L60 ${-k[y % 10]}V30L30 45Z`,
              fill: "#142b45",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, 8, Yr),
            t("path", {
              d: `M30 ${-k[y % 10] - 15}V45M0 ${-k[y % 10]}L30 ${-k[y % 10] + 15}L60 ${-k[y % 10]}`,
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              opacity: ".6"
            }, null, 8, Qr)
          ], 8, Zr))), 256))
        ]))
      ], 8, Nr)) : x("", !0)
    ], 4));
  }
}, jt = "https://shanghai-city-observatory.brainy-pony-0848.chatgpt.site", Rt = "https://yinweinidongle.github.io";
async function U1(l, O = {}) {
  const v = Gt(), i = window.open(jt + "/?assistant=1&bridge=" + v, "_blank");
  if (!i) throw Error("请允许打开完整服务版窗口后重试");
  const f = (await Promise.all(l.assets.map((k) => gn("assets", k.id)))).filter(
    (k) => k?.blob
  );
  if (f.reduce((k, q) => k + q.blob.size, 0) > 100 * 1024 * 1024)
    throw Error("本机素材超过 100 MB，请导出项目包后在完整服务版导入");
  return new Promise((k, q) => {
    const L = setTimeout(() => {
      window.removeEventListener("message", y), q(Error("服务版已打开；未自动接收时可导入项目包"));
    }, 45e3);
    function y(c) {
      c.source !== i || c.origin !== jt || c.data?.nonce !== v || (c.data.type === "astra:agent-ready" && i.postMessage(
        {
          type: "astra:agent-project",
          nonce: v,
          project: Jt(l),
          assets: f,
          intent: O
        },
        jt
      ), c.data.type === "astra:agent-received" && (clearTimeout(L), window.removeEventListener("message", y), k()));
    }
    window.addEventListener("message", y), i.postMessage({ type: "astra:agent-ping", nonce: v }, jt);
  });
}
function ed(l, O) {
  const v = new URLSearchParams(location.search).get("bridge");
  if (!v || !window.opener || location.origin !== jt) return () => {
  };
  let i = !1;
  async function f(k) {
    if (!(k.source !== window.opener || k.origin !== Rt || k.data?.nonce !== v)) {
      if (k.data.type === "astra:agent-ping") {
        window.opener.postMessage({ type: "astra:agent-ready", nonce: v }, Rt);
        return;
      }
      if (!(k.data.type !== "astra:agent-project" || i)) {
        i = !0;
        try {
          const q = Oe(k.data.project), L = Array.isArray(k.data.assets) ? k.data.assets : [];
          if (L.length > 500 || L.reduce((y, c) => y + (c.blob?.size || 0), 0) > 100 * 1024 * 1024)
            throw Error("素材传输过大");
          for (const y of L)
            y.blob instanceof Blob && q.assets.some((c) => c.id === y.id) && await gl("assets", y);
          k.data.intent && typeof k.data.intent.prompt == "string" && sessionStorage.setItem(
            "astra:agent-intent",
            JSON.stringify({
              prompt: k.data.intent.prompt.slice(0, 3e3),
              mode: k.data.intent.mode,
              scope: k.data.intent.scope
            })
          ), await l(q), window.dispatchEvent(new Event("astra:agent-intent")), window.opener.postMessage({ type: "astra:agent-received", nonce: v }, Rt), history.replaceState({}, "", location.pathname + "?assistant=1");
        } catch (q) {
          O(q.message);
        }
      }
    }
  }
  return window.addEventListener("message", f), window.opener.postMessage({ type: "astra:agent-ready", nonce: v }, Rt), () => window.removeEventListener("message", f);
}
const td = ["data-ui-theme"], nd = { class: "aw-topbar" }, ld = ["href"], od = { class: "aw-workspace-breadcrumb" }, ad = { class: "aw-top-actions" }, id = { class: "aw-save-status" }, sd = ["title"], rd = { class: "aw-workspace" }, dd = {
  class: "aw-rail",
  "aria-label": "工作区导航"
}, ud = ["aria-label", "aria-pressed", "aria-expanded", "onClick"], md = ["disabled"], pd = {
  id: "aw-library-panel",
  class: "aw-library",
  "aria-label": "资源面板"
}, vd = { class: "aw-library-heading" }, yd = { class: "aw-search" }, fd = { class: "aw-component-categories" }, cd = ["onClick"], gd = { class: "aw-component-list" }, bd = ["title", "onDragstart", "onClick"], kd = {
  key: 0,
  class: "aw-empty-state"
}, wd = { class: "aw-template-list" }, hd = ["aria-label", "onClick"], xd = { key: 0 }, Cd = { class: "aw-template-actions" }, Vd = ["href"], $d = ["onClick"], Md = { class: "aw-layer-list" }, Sd = ["onDragstart", "onDragover", "onDragleave", "onDrop"], jd = ["onClick", "onDblclick"], Ud = ["onKeydown", "onBlur"], Ld = { key: 1 }, zd = ["aria-label", "onClick"], Id = ["aria-label", "onClick"], Ed = {
  key: 0,
  class: "aw-empty-state"
}, Pd = ["disabled"], Ad = { class: "aw-asset-list" }, Td = ["aria-label", "onClick"], Nd = ["src", "alt"], Dd = ["title"], Od = ["aria-label", "onClick"], Hd = ["onClick"], Rd = { class: "aw-project-list" }, Bd = ["onClick"], Jd = { class: "aw-item-actions" }, qd = ["aria-label", "onClick"], Fd = ["aria-label", "onClick"], Gd = {
  key: 0,
  class: "aw-cloud-project-list"
}, Kd = ["onClick"], Wd = { class: "aw-project-import" }, Xd = { class: "aw-history-actions" }, Zd = { class: "aw-snapshot-create" }, Yd = ["onKeydown"], Qd = ["disabled", "title"], _d = { class: "aw-version-list" }, eu = ["onKeydown", "onBlur"], tu = { key: 1 }, nu = { class: "aw-snapshot-actions" }, lu = ["onClick"], ou = ["aria-label", "onClick"], au = ["aria-label", "onClick"], iu = {
  key: 0,
  class: "aw-empty-state"
}, su = { class: "aw-main" }, ru = { class: "aw-document-bar" }, du = { class: "aw-doc-wrap" }, uu = ["aria-expanded"], mu = {
  key: 0,
  class: "aw-popup-menu"
}, pu = ["disabled"], vu = {
  class: "aw-panel-tools",
  role: "group",
  "aria-label": "面板布局"
}, yu = ["title", "aria-expanded"], fu = ["aria-label", "title", "aria-pressed"], cu = ["title", "aria-expanded", "aria-controls"], gu = ["disabled"], bu = ["disabled"], ku = {
  key: 0,
  class: "aw-more-wrap"
}, wu = {
  key: 0,
  class: "aw-popup-menu"
}, hu = ["disabled"], xu = ["href"], Cu = {
  class: "aw-edit-toolbar",
  role: "toolbar",
  "aria-label": "画布编辑工具"
}, Vu = ["aria-pressed", "title"], $u = ["aria-pressed", "title"], Mu = { class: "aw-align-wrap" }, Su = ["disabled", "aria-expanded"], ju = {
  key: 0,
  class: "aw-popup-menu align-menu"
}, Uu = ["aria-label", "title", "onClick"], Lu = ["disabled"], zu = ["disabled"], Iu = ["disabled"], Eu = ["disabled"], Pu = ["disabled"], Au = ["disabled"], Tu = ["disabled"], Nu = ["disabled"], Du = {
  key: 0,
  class: "aw-agent-draft-bar"
}, Ou = ["title", "aria-label"], Hu = ["title", "aria-expanded"], Ru = {
  key: 1,
  class: "aw-workbench-loading"
}, Bu = ["aria-label", "title", "aria-expanded"], Ju = ["aria-label", "title", "aria-expanded", "aria-controls"], qu = {
  key: 0,
  class: "aw-panel-task-dot"
}, Fu = { class: "aw-statusbar" }, Gu = {
  key: 0,
  class: "aw-toast-message",
  role: "status"
}, Ku = {
  class: "aw-dialog aw-preview-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "大屏实时预览"
}, Wu = {
  class: "aw-dialog aw-publish-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "发布大屏"
}, Xu = ["disabled"], Zu = { class: "aw-publish-body" }, Yu = { class: "aw-publish-summary" }, Qu = { class: "aw-access-modes" }, _u = ["onClick"], e1 = {
  key: 0,
  class: "aw-publish-password"
}, t1 = { class: "aw-publish-note" }, n1 = {
  key: 1,
  class: "aw-signin-note"
}, l1 = ["href"], o1 = {
  key: 2,
  class: "aw-form-error"
}, a1 = ["disabled"], i1 = { class: "aw-publish-success" }, s1 = { class: "aw-share-link" }, r1 = ["value"], d1 = {
  key: 0,
  class: "aw-field-note"
}, u1 = ["href"], m1 = {
  class: "aw-dialog aw-help-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "快速上手"
}, p1 = { class: "aw-help-links" }, v1 = ["href"], y1 = ["href"], f1 = ["href"], c1 = ["href"], g1 = ["href"], b1 = {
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
  setup(l, { expose: O, emit: v }) {
    const i = l, f = v, k = vo({
      storage: i.storage || void 0,
      request: i.request || void 0,
      transformResponse: i.transformResponse || void 0,
      assetBaseUrl: i.assetBaseUrl || void 0,
      registry: i.registry || void 0,
      components: i.components || void 0,
      resolveComponent: i.resolveComponent || void 0,
      features: i.features || void 0,
      uiTheme: i.uiTheme || void 0,
      onAction: (p) => f("widget-action", p)
    }), q = U(ko(i.uiTheme || k.uiTheme || Qn));
    function L() {
      q.value = Qn;
    }
    const y = K(() => ({
      ...i.embedded ? yo : {
        ...fo,
        ai: Ue,
        publish: Ue
      },
      ...k.features || {},
      ...i.features || {}
    })), c = U(), F = $t(() => import("./AgentPanel-BD5quuCM.js"));
    let J = {};
    try {
      J = JSON.parse(localStorage.getItem("astra:workbench-panels") || "{}") || {};
    } catch {
    }
    const P = !i.embedded && y.value.ai && new URLSearchParams(location.search).get("assistant") === "1", h = U(
      typeof J.left == "boolean" ? J.left : window.innerWidth > 800
    ), M = U(
      P || (typeof J.right == "boolean" ? J.right : window.innerWidth > 980)
    ), re = U(
      y.value.ai && (P || J.panel === "agent") ? "agent" : "inspector"
    ), ae = K(() => M.value && re.value === "agent"), D = K(() => M.value && re.value === "inspector"), ve = K(() => !h.value && !M.value), Q = U(ae.value), S = U(D.value), R = U(!1), ie = Kl(null), N = U(!0);
    let be = () => {
    }, ce = {
      left: typeof J.restore?.left == "boolean" ? J.restore.left : !0,
      right: typeof J.restore?.right == "boolean" ? J.restore.right : window.innerWidth > 980
    };
    function We() {
      y.value.ai && (Q.value = !0, re.value = "agent", M.value = !0, window.innerWidth <= 800 && (h.value = !1));
    }
    function $e() {
      M.value = !1;
    }
    function _() {
      h.value = !h.value, h.value && window.innerWidth <= 800 && (M.value = !1);
    }
    function ue() {
      M.value = !M.value, M.value && window.innerWidth <= 800 && (h.value = !1);
    }
    function nt() {
      D.value ? $e() : (re.value = "inspector", M.value = !0, window.innerWidth <= 800 && (h.value = !1));
    }
    function Xe() {
      ve.value ? (h.value = ce.left, M.value = ce.right, !h.value && !M.value && (h.value = !0), window.innerWidth <= 800 && M.value && (h.value = !1)) : (ce = { left: h.value, right: M.value }, h.value = !1, M.value = !1);
    }
    Pe(ae, (p) => {
      p && (Q.value = !0);
    }), Pe(D, (p) => {
      p && (S.value = !0);
    }), Pe([h, M, re], ([p, o, s]) => {
      try {
        localStorage.setItem(
          "astra:workbench-panels",
          JSON.stringify({ left: p, right: o, panel: s, restore: ce })
        );
      } catch {
      }
    });
    function Je(p) {
      ie.value = p?.project || null, p && (N.value = !0);
    }
    async function lt(p) {
      await St(), await d.commitAgentDraft(p.project, p.baseRevision), ie.value = null, d.notify("智能设计已应用，可整体撤销并继续手动编辑");
    }
    async function ke(p) {
      if (await St(), p !== E.value) throw Error("当前作品已有后续修改，请使用顶部撤销");
      d.undo(), ie.value = null, await St(), d.notify("已撤销本轮，上一版本完整保留");
    }
    const Ee = $t(() => import("./Studio-CZUsoMn5.js")), we = U(""), je = U(null), He = U(!1), qe = $t(() => import("./CodeEditor-CICtxbLs.js")), Ze = U(""), Ye = K(
      () => ee.value ? ["scene", "model", "globe", "custom"].includes(ee.value.type) ? ee.value : null : b.value.nodes.find((p) => ["scene", "model", "globe", "custom"].includes(p.type))
    ), Re = K(
      () => b.value.nodes.find((p) => p.id === Ze.value)
    );
    function Qe(p = Ye.value) {
      if (p) {
        if (p.locked) {
          d.notify("请先解锁组件再编辑代码");
          return;
        }
        Ze.value = p.id, Z.value = "code";
      }
    }
    async function A(p) {
      const o = Re.value;
      o && (o.props.codeWorkspace = p, d.record(), await d.save(), Z.value = null, d.notify("代码已应用，可整体撤销并继续编辑"));
    }
    const e = $t(() => import("./SceneEditor-B9Rdm0OF.js")), n = U(""), B = $t(() => import("./ScadaEditorModal-DBncuBxO.js")), G = U("");
    let j = i.project ? JSON.stringify(i.project) : "";
    const d = fa({
      storage: k.storage,
      registry: k.registry,
      initialProject: i.project,
      autoHydrate: !i.project,
      onSave: (p) => {
        j = JSON.stringify(p), f("save", p);
      },
      onChange: (p) => {
        j = JSON.stringify(p), f("change", p), f("update:project", p);
      }
    });
    Pe(
      () => i.project,
      (p) => {
        if (!p) return;
        const o = JSON.stringify(p);
        o !== j && (j = o, d.setProject(p, { savePrevious: !1 }));
      }
    );
    const {
      project: b,
      selectedIds: W,
      selection: ee,
      selected: ye,
      ready: ne,
      playing: se,
      assetUrls: le,
      libraryAssets: he,
      projects: xe,
      snapshots: ze,
      saveStatus: ot,
      toast: Ie,
      canUndo: w,
      canRedo: $,
      revision: E
    } = d, H = K(
      () => ee.value ? ["scene", "model"].includes(ee.value.type) ? ee.value : null : b.value.nodes.find((p) => ["scene", "model"].includes(p.type))
    ), te = K(
      () => b.value.nodes.find((p) => p.id === n.value)
    );
    function de(p = H.value) {
      p && (n.value = p.id, Z.value = "scene");
    }
    async function at(p) {
      const o = te.value;
      o && (Object.assign(o.props, p), W.value = [o.id], d.record(), await d.save(), Z.value = null, d.notify("场景已更新，原场景与大屏布局已保留"));
    }
    const Ln = K(
      () => ee.value ? ee.value.type === "scada" ? ee.value : null : b.value.nodes.find((p) => p.type === "scada")
    ), Kt = K(
      () => b.value.nodes.find((p) => p.id === G.value)
    );
    function zn(p = Ln.value) {
      p && (G.value = p.id, Z.value = "scada");
    }
    async function In(p, o = !0) {
      const s = Kt.value;
      s && (Object.assign(s.props, p), W.value = [s.id], d.record(), await d.save(), o && (Z.value = null, d.notify("组态已更新，大屏布局已保留")));
    }
    const Wt = K(
      () => b.value.nodes.find((p) => p.id === we.value)
    );
    function Xt(p = ee.value?.type === "header" ? ee.value : b.value.nodes.find((s) => s.type === "header"), o = null) {
      we.value = p?.id || "", je.value = JSON.parse(
        JSON.stringify(
          o || cl(p || { props: {}, style: {} }, Vt.value)
        )
      ), Z.value = "header";
    }
    function Cl(p) {
      const o = d.raw(), s = o.nodes.find((I) => I.id === we.value);
      if (s) s.props.headerConfig = p;
      else {
        const I = cn("header", { x: 0, y: 0, w: o.width });
        I.props.headerConfig = p, o.nodes.push(I);
      }
      return o;
    }
    async function Vl(p) {
      if (!He.value) {
        He.value = !0;
        try {
          const o = Wt.value || cn("header", { x: 0, y: 0, w: b.value.width });
          Bt(o, p), Wt.value || b.value.nodes.push(o), W.value = [o.id], d.record(), await d.save(), Z.value = null, d.notify(
            ot.value === "保存失败，请导出备份" ? "Header 已应用，本机保存失败，请导出配置备份" : "Header 已应用，背景、光轨与文字配置已完整保存"
          );
        } catch (o) {
          d.notify(o.message);
        } finally {
          He.value = !1;
        }
      }
    }
    const ge = U(
      !i.embedded && new URLSearchParams(location.search).get("panel") === "templates" ? "templates" : "components"
    ), wt = U("全部"), ht = U(""), Ne = U(), Zt = U(), Yt = U(), Z = U(null), Fe = U(!1), _e = U(!1), De = U(!1), Me = U(null), It = U(""), it = U(""), mt = U(""), pt = U(""), Et = U(""), vt = U(""), Pt = U(""), xt = U(null), At = U([]), Qt = U([]), Ce = U(!1), et = U("public"), Ct = U(""), yt = U(""), st = U("");
    U(!1);
    let _t = null, En = null, rt = null;
    const Tt = /* @__PURE__ */ new Map(), Pn = K(
      () => [
        { id: "components", name: "组件", icon: un, enabled: !0 },
        {
          id: "templates",
          name: "模板",
          icon: Wo,
          enabled: y.value.templates
        },
        { id: "layers", name: "图层", icon: Ko, enabled: !0 },
        { id: "assets", name: "素材", icon: Fo, enabled: !0 },
        { id: "projects", name: "项目", icon: al, enabled: y.value.projects },
        { id: "history", name: "历史", icon: pn, enabled: y.value.snapshots }
      ].filter((p) => p.enabled)
    ), en = K(() => co(k.registry)), $l = K(() => {
      const p = ["全部", "基础", "图表", "空间", "组态", "信息", "装饰", "媒体"], o = [
        ...new Set(en.value.map((s) => s.category).filter((s) => s && !p.includes(s)))
      ];
      return [...p, ...o];
    }), An = K(
      () => en.value.filter(
        (p) => (wt.value === "全部" || p.category === wt.value) && (p.name + p.description).includes(ht.value)
      )
    ), Tn = K(
      () => (b.value.dataSources || []).filter((p) => p.kind !== "static").length
    ), Ml = K(() => no(b.value));
    async function Sl(p) {
      b.value.dataSources = p, d.record("更新数据源"), await d.save();
    }
    K(() => Dt.find((p) => p.id === b.value.templateId));
    const Vt = K(() => jn(b.value.theme)), tn = K(() => b.value.nodes.length), jl = K(() => en.value.length), ft = K(() => !!xt.value?.user);
    async function Ul() {
      if (Ue)
        try {
          const p = await fetch(tt("/api/session"));
          p.ok && (xt.value = await p.json());
        } catch {
        }
    }
    async function Ll(p) {
      try {
        const o = await fetch(tt("/api/projects/" + p)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await d.setProject(s.project);
      } catch (o) {
        d.notify(o.message);
      }
    }
    async function nn(p, o = !1) {
      if (o && ge.value === p && h.value) {
        h.value = !1;
        return;
      }
      if (ge.value !== p && (ht.value = ""), ge.value = p, h.value = !0, window.innerWidth <= 800 && (M.value = !1), p === "projects" && (await d.save(), xe.value = (await k.storage.listProjects().catch(() => [])).sort(
        (s, I) => (I.updatedAt || 0) - (s.updatedAt || 0)
      ), ft.value))
        try {
          const s = await fetch(tt("/api/projects"));
          s.ok && (Qt.value = await s.json());
        } catch {
        }
      if (p === "history" && ft.value)
        try {
          const s = await fetch(tt("/api/versions?projectId=" + b.value.id));
          s.ok && (At.value = await s.json());
        } catch {
        }
    }
    function ln(p, o) {
      return d.add(p, o);
    }
    function zl(p, o) {
      p.dataTransfer.setData("astra/component", o.type), p.dataTransfer.effectAllowed = "copy";
    }
    function Il(p) {
      p.visible = !p.visible, d.record();
    }
    function Nn(p) {
      p.locked = !p.locked, p.locked && (W.value = W.value.filter((o) => o !== p.id)), d.record();
    }
    function El(p) {
      return le.value[p.id] ? le.value[p.id] : (!Tt.has(p.id) && p.blob && Tt.set(p.id, URL.createObjectURL(p.blob)), Tt.get(p.id) || p.url || "");
    }
    async function Pl(p) {
      const o = [...p.target.files];
      if (p.target.value = "", !!o.length) {
        Ce.value = !0;
        try {
          await d.addAssets(o);
        } catch (s) {
          d.notify(s.message);
        } finally {
          Ce.value = !1;
        }
      }
    }
    async function Al(p) {
      const o = p.target.files?.[0];
      if (p.target.value = "", !!o)
        try {
          if (o.name.endsWith(".zip"))
            await d.setProject(await ca(o)), he.value = await k.storage.listAssets().catch(() => []);
          else {
            if (o.size > 8 * 1024 * 1024) throw Error("配置文件最大 8 MB");
            await d.setProject(Oe(JSON.parse(await o.text()), { registry: k.registry }));
          }
          d.notify("项目已恢复，可继续设计");
        } catch (s) {
          d.notify(s.message);
        }
    }
    function Dn() {
      const p = Jt(d.raw());
      Cn(
        new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }),
        p.name + ".astra.json"
      ), _e.value = !1, d.notify("项目配置已导出");
    }
    async function On() {
      Ce.value = !0;
      try {
        const p = Jt(d.raw()), o = [
          { name: "screen.astra.json", content: JSON.stringify(p, null, 2) },
          {
            name: "README.md",
            content: `# Astra 大屏项目

在 Astra Studio 中导入 screen.astra.json。也可以直接导入整个 .astra.zip 项目包，素材会自动恢复。

预览入口：` + location.origin + Te("/") + `

该包包含可编辑布局、样式、数据源和交互配置；HTTP/SQL/WebSocket 仍需要相应数据服务。私有请求头未导出。
`
          }
        ];
        for (const s of p.assets) {
          const I = he.value.find((Ge) => Ge.id === s.id), fe = I?.blob ? I : await gn("assets", s.id).catch(() => null);
          fe?.blob && o.push({
            name: "assets/" + s.id + "-" + s.name.replace(/[^\w.\u4e00-\u9fff-]/g, "_"),
            content: new Uint8Array(await fe.blob.arrayBuffer())
          });
        }
        Cn(hl(o), p.name + ".astra.zip"), d.notify("可编辑项目与素材已打包");
      } catch (p) {
        d.notify(p.message);
      } finally {
        Ce.value = !1, _e.value = !1;
      }
    }
    async function Nt() {
      await d.snapshot(It.value), It.value = "";
    }
    function Hn() {
      rt && (clearTimeout(rt), rt = null, d.record("微调组件位置"));
    }
    function Rn() {
      Fe.value = !1, _e.value = !1, De.value = !1, Me.value = null;
    }
    function Bn(p) {
      const o = p.target;
      o?.closest?.(".aw-more-wrap") || (_e.value = !1), o?.closest?.(".aw-align-wrap") || (Fe.value = !1), o?.closest?.(".aw-doc-wrap") || (De.value = !1), o?.closest?.(".aw-context-menu") || (Me.value = null);
    }
    function Tl(p) {
      Rn();
      const o = Math.max(12, window.innerWidth - 190), s = Math.max(12, window.innerHeight - 280);
      Me.value = {
        x: Math.min(p.x, o),
        y: Math.min(p.y, s)
      };
    }
    async function on() {
      await d.save(), window.open(
        Te("/player?local=" + encodeURIComponent(b.value.id)),
        "_blank",
        "noopener"
      );
    }
    function Nl(p) {
      pt.value = p.id, Et.value = p.name;
    }
    function Jn(p) {
      if (pt.value !== p.id) return;
      const o = Et.value.trim().slice(0, 60);
      pt.value = "", o && o !== p.name && (p.name = o, d.record("重命名组件"));
    }
    function Dl(p) {
      it.value && it.value !== p.id && d.moveLayer(it.value, p.id), it.value = "", mt.value = "";
    }
    function Ol(p) {
      vt.value = p.id, Pt.value = p.name;
    }
    async function qn(p) {
      if (vt.value !== p.id) return;
      const o = Pt.value.trim();
      vt.value = "", o && o !== p.name && await d.renameSnapshot(p.id, o);
    }
    async function Hl() {
      if (!ft.value) {
        Z.value = "publish";
        return;
      }
      Ce.value = !0;
      try {
        const p = await fetch(tt("/api/versions"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: d.raw(),
            name: "云端快照 " + (/* @__PURE__ */ new Date()).toLocaleString("zh-CN")
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        At.value.unshift(o), d.notify("云端快照已保存");
      } catch (p) {
        d.notify(p.message);
      } finally {
        Ce.value = !1;
      }
    }
    async function Rl(p) {
      try {
        const o = await fetch(tt("/api/versions/" + p.id)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await d.restoreSnapshot({ project: s.project });
      } catch (o) {
        d.notify(o.message);
      }
    }
    async function Bl() {
      if (st.value = "", !ft.value) {
        st.value = "请先登录，发布记录与素材会保存在你的账号下。";
        return;
      }
      if (et.value === "password" && Ct.value.length < 6) {
        st.value = "查看密码至少 6 位";
        return;
      }
      Ce.value = !0;
      try {
        await d.save();
        for (const s of b.value.assets) {
          if (s.cloud) continue;
          const I = await gn("assets", s.id);
          if (I?.blob) {
            const fe = new FormData();
            fe.set("file", I.blob, s.name), fe.set("id", s.id), fe.set("projectId", b.value.id);
            const Ge = await fetch(tt("/api/assets"), { method: "POST", body: fe }), Ae = await Ge.json();
            if (!Ge.ok) throw Error(Ae.error);
            s.cloud = !0, s.url = Ae.url;
          }
        }
        const p = await fetch(tt("/api/publish"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: Jt(d.raw()),
            mode: et.value,
            password: et.value === "password" ? Ct.value : void 0
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        yt.value = o.url, Ct.value = "", d.notify("大屏已发布，历史版本已自动保存");
      } catch (p) {
        st.value = p.message || "发布失败，请重试";
      } finally {
        Ce.value = !1;
      }
    }
    async function Jl() {
      try {
        await go(yt.value), d.notify("分享链接已复制");
      } catch {
        d.notify("请选中链接复制");
      }
    }
    function ql() {
      f("preview", d.raw()), Z.value = "preview";
    }
    function Fl() {
      y.value.publish && (f("publish", d.raw()), Z.value = "publish", yt.value = "", st.value = "");
    }
    function Fn(p) {
      if (i.embedded && c.value && document.activeElement && document.activeElement !== document.body && !c.value.contains(document.activeElement) || Z.value === "header") return;
      if (ie.value && N.value && !/INPUT|TEXTAREA|SELECT/.test(p.target.tagName)) {
        (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "s" && (p.preventDefault(), d.notify("当前为智能草稿，点击应用后保存到项目"));
        return;
      }
      if (p.key === "Escape") {
        Z.value = null, Rn(), pt.value = "", vt.value = "";
        return;
      }
      if (Z.value) {
        if (p.key === "Tab") {
          const I = document.querySelector(".aw-dialog"), fe = [
            ...I?.querySelectorAll(
              'button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]'
            ) || []
          ];
          p.shiftKey && document.activeElement === fe[0] ? (p.preventDefault(), fe.at(-1)?.focus()) : !p.shiftKey && document.activeElement === fe.at(-1) && (p.preventDefault(), fe[0]?.focus());
        }
        return;
      }
      if (/INPUT|TEXTAREA|SELECT/.test(p.target.tagName) || p.target.isContentEditable) return;
      const o = p.metaKey || p.ctrlKey, s = p.key.toLowerCase();
      if (o && s === "z")
        p.preventDefault(), Hn(), p.shiftKey ? d.redo() : d.undo();
      else if (o && s === "y")
        p.preventDefault(), Hn(), d.redo();
      else if (o && s === "a")
        p.preventDefault(), W.value = b.value.nodes.filter((I) => !I.locked && I.visible).map((I) => I.id);
      else if (o && s === "d")
        p.preventDefault(), d.duplicate();
      else if (o && s === "g")
        p.preventDefault(), p.shiftKey ? d.ungroup() : d.group();
      else if (o && s === "c")
        _t = JSON.parse(JSON.stringify(ye.value)), d.notify("组件已复制");
      else if (o && s === "v" && _t) {
        const I = /* @__PURE__ */ new Map(), fe = _t.map((Ge) => {
          const Ae = structuredClone(Ge);
          return Ae.id = Gt(), Ae.x += 30, Ae.y += 30, Ae.group && (I.has(Ae.group) || I.set(Ae.group, Gt()), Ae.group = I.get(Ae.group)), Ae;
        });
        b.value.nodes.push(...fe), W.value = fe.map((Ge) => Ge.id), d.record();
      } else if (o && s === "s")
        p.preventDefault(), d.save(), d.notify("设计已保存到本机");
      else if (["Delete", "Backspace"].includes(p.key))
        p.preventDefault(), d.remove();
      else if (p.key.startsWith("Arrow") && ye.value.length) {
        p.preventDefault();
        const I = p.shiftKey ? 10 : 1;
        ye.value.filter((fe) => !fe.locked).forEach((fe) => {
          p.key === "ArrowLeft" && (fe.x -= I), p.key === "ArrowRight" && (fe.x += I), p.key === "ArrowUp" && (fe.y -= I), p.key === "ArrowDown" && (fe.y += I);
        }), clearTimeout(rt), rt = setTimeout(() => {
          rt = null, d.record("微调组件位置");
        }, 450);
      } else s === "v" && Ne.value ? Ne.value.hand = !1 : s === "h" && Ne.value ? Ne.value.hand = !Ne.value.hand : s === "?" && (Z.value = "help");
    }
    return Pe(Z, async (p) => {
      i.embedded || (document.body.style.overflow = p ? "hidden" : ""), p ? (En = document.activeElement, await St(), (c.value || document).querySelector(
        p === "header" ? ".header-studio.is-embedded button" : ".aw-dialog button,.aw-dialog input,.aw-dialog a"
      )?.focus()) : En?.focus?.();
    }), Pe(ne, async (p) => {
      if (!p || (f("ready", {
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
          I?.config && Date.now() - I.createdAt < 36e5 ? Xt(void 0, bl(I.config)) : d.notify("Header 设计已过期，请从设计器重新传递");
        } catch {
          d.notify("Header 配置读取失败，可通过导入配置恢复");
        }
        sessionStorage.removeItem("astra:header-transfer"), history.replaceState({}, "", Te("/"));
        return;
      }
      s && Dt.some((I) => I.id === s) && (await d.applyTemplate(s), ge.value = "templates", h.value = !0, history.replaceState({}, "", location.pathname + "?panel=templates"));
    }), fl(() => {
      document.addEventListener("keydown", Fn), window.addEventListener("pointerdown", Bn), i.embedded || (Ul(), be = ed(async (p) => {
        for (; !ne.value; ) await new Promise((o) => setTimeout(o, 40));
        await d.setProject(p), We(), d.notify("已接收当前项目与素材，可继续智能创作");
      }, d.notify));
    }), $n(() => {
      clearTimeout(rt), be(), document.removeEventListener("keydown", Fn), window.removeEventListener("pointerdown", Bn), i.embedded || (document.body.style.overflow = ""), ct([...Tt.values()]);
    }), O({
      save: d.save,
      getProject: d.raw,
      setProject: d.setProject,
      undo: d.undo,
      redo: d.redo,
      applyTemplate: d.applyTemplate,
      notify: d.notify,
      setUiTheme: L,
      uiTheme: q
    }), (p, o) => (r(), m("div", {
      ref_key: "rootEl",
      ref: c,
      class: pe(["astra-workbench", [
        l.embedded ? "is-embedded" : "is-standalone",
        {
          "library-collapsed": !h.value,
          "inspector-collapsed": !M.value,
          "agent-open": ae.value,
          "is-readonly": l.readonly
        }
      ]]),
      "data-ui-theme": q.value
    }, [
      t("header", nd, [
        an(p.$slots, "brand", {}, () => [
          l.embedded ? (r(), m("button", {
            key: 1,
            type: "button",
            class: "aw-brand",
            "aria-label": "返回",
            onClick: o[0] || (o[0] = (s) => f("exit"))
          }, [
            t("span", null, [
              u(a(un), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[96] || (o[96] = t("strong", null, [
              C("astra"),
              t("span", null, "studio")
            ], -1)),
            o[97] || (o[97] = t("i", null, "2.0", -1))
          ])) : (r(), m("a", {
            key: 0,
            class: "aw-brand",
            href: a(Te)("/"),
            "aria-label": "Astra Studio 首页"
          }, [
            t("span", null, [
              u(a(un), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[94] || (o[94] = t("strong", null, [
              C("astra"),
              t("span", null, "studio")
            ], -1)),
            o[95] || (o[95] = t("i", null, "2.0", -1))
          ], 8, ld))
        ]),
        t("div", od, [
          an(p.$slots, "breadcrumb", {}, () => [
            o[98] || (o[98] = t("span", null, "我的工作空间", -1)),
            u(a(bt), { size: 12 }),
            o[99] || (o[99] = t("strong", null, "大屏设计器", -1))
          ])
        ]),
        t("div", ad, [
          y.value.ai ? (r(), m("button", {
            key: 0,
            class: pe(["aw-copilot-launch", { "is-running": R.value }]),
            "aria-label": "打开大屏设计智能体",
            onClick: We
          }, [
            u(a(vl), { size: 14 }),
            o[100] || (o[100] = t("span", null, "智能创作", -1))
          ], 2)) : x("", !0),
          t("span", id, [
            o[101] || (o[101] = t("i", null, null, -1)),
            C(V(a(ot)), 1)
          ]),
          t("button", {
            class: "aw-secondary",
            onClick: ql
          }, [
            u(a(ll), { size: 14 }),
            o[102] || (o[102] = C("预览", -1))
          ]),
          y.value.publish ? (r(), m("button", {
            key: 1,
            class: "aw-primary",
            onClick: Fl
          }, [
            u(a(vn), { size: 14 }),
            o[103] || (o[103] = C("发布大屏", -1))
          ])) : x("", !0),
          an(p.$slots, "toolbar-actions", {
            project: a(b),
            save: a(d).save,
            raw: a(d).raw
          }),
          l.embedded ? x("", !0) : (r(), m("button", {
            key: 2,
            class: "aw-avatar",
            title: a(Ue) ? xt.value?.user?.name || "登录以同步云端项目" : "本地独立工作空间 · 打开项目管理",
            onClick: o[1] || (o[1] = (s) => a(Ue) ? Z.value = "publish" : nn("projects"))
          }, V(xt.value?.user?.name?.slice(0, 1) || "A"), 9, sd))
        ])
      ]),
      t("div", rd, [
        t("nav", dd, [
          t("div", null, [
            (r(!0), m(z, null, X(Pn.value, (s) => (r(), m("button", {
              key: s.id,
              class: pe({ active: ge.value === s.id }),
              "aria-label": s.name,
              "aria-pressed": ge.value === s.id,
              "aria-expanded": ge.value === s.id && h.value,
              "aria-controls": "aw-library-panel",
              onClick: (I) => nn(s.id, !0)
            }, [
              (r(), Y(Le(s.icon), {
                size: 19,
                "stroke-width": 1.6
              })),
              t("span", null, V(s.name), 1)
            ], 10, ud))), 128)),
            t("button", {
              type: "button",
              disabled: l.readonly || !!ie.value,
              class: pe({ active: Z.value === "sources" }),
              "aria-haspopup": "dialog",
              onClick: o[2] || (o[2] = (s) => Z.value = "sources")
            }, [
              u(a(kt), {
                size: 19,
                "stroke-width": 1.6
              }),
              o[104] || (o[104] = t("span", null, "数据源", -1))
            ], 10, md)
          ]),
          t("div", null, [
            y.value.headerStudio ? (r(), m("button", {
              key: 0,
              title: "编辑科技 Header",
              "aria-label": "打开 Header 设计器",
              onClick: o[3] || (o[3] = (s) => Xt())
            }, [
              u(a(hn), { size: 18 }),
              o[105] || (o[105] = t("span", null, "Header", -1))
            ])) : x("", !0),
            t("button", {
              "aria-label": "帮助与快捷键",
              onClick: o[4] || (o[4] = (s) => Z.value = "help")
            }, [
              u(a(Ao), { size: 19 }),
              o[106] || (o[106] = t("span", null, "帮助", -1))
            ])
          ])
        ]),
        oe(t("aside", pd, [
          t("div", vd, [
            t("h2", null, V(Pn.value.find((s) => s.id === ge.value)?.name) + V(ge.value === "components" ? "库" : ge.value === "templates" ? "市场" : ge.value === "assets" ? "库" : ""), 1),
            t("span", null, V(ge.value === "components" ? jl.value : ge.value === "layers" ? tn.value : ge.value === "templates" ? a(Dt).length : ge.value === "assets" ? a(he).length : ""), 1),
            ge.value === "assets" ? (r(), m("button", {
              key: 0,
              title: "上传素材",
              onClick: o[5] || (o[5] = (s) => Zt.value.click())
            }, [
              u(a(Be), { size: 16 })
            ])) : x("", !0),
            ge.value === "projects" ? (r(), m("button", {
              key: 1,
              title: "新建项目",
              onClick: o[6] || (o[6] = (s) => a(d).applyTemplate("blank"))
            }, [
              u(a(Be), { size: 16 })
            ])) : x("", !0),
            t("button", {
              class: "aw-library-collapse",
              "aria-label": "收起资源面板",
              title: "收起左侧面板",
              onClick: _
            }, [
              u(a(ml), { size: 16 })
            ])
          ]),
          ge.value === "components" ? (r(), m(z, { key: 0 }, [
            o[111] || (o[111] = t("p", { class: "aw-library-subtitle" }, "拖入画布，让想法即刻呈现。", -1)),
            t("div", yd, [
              u(a(sa), { size: 14 }),
              oe(t("input", {
                "onUpdate:modelValue": o[7] || (o[7] = (s) => ht.value = s),
                placeholder: "搜索组件…",
                "aria-label": "搜索组件"
              }, null, 512), [
                [me, ht.value]
              ]),
              o[107] || (o[107] = t("span", null, "⌕", -1))
            ]),
            t("div", fd, [
              (r(!0), m(z, null, X($l.value, (s) => (r(), m("button", {
                key: s,
                class: pe({ active: wt.value === s }),
                onClick: (I) => wt.value = s
              }, V(s), 11, cd))), 128))
            ]),
            t("div", gd, [
              (r(!0), m(z, null, X(An.value, (s) => (r(), m("button", {
                key: s.type,
                draggable: "true",
                class: "aw-component-card",
                title: s.description,
                onDragstart: (I) => zl(I, s),
                onClick: (I) => ln(s.type)
              }, [
                t("div", null, [
                  u(Vr, {
                    type: s.type
                  }, null, 8, ["type"]),
                  o[108] || (o[108] = t("span", { class: "aw-card-add" }, "+", -1))
                ]),
                t("strong", null, V(s.name), 1)
              ], 40, bd))), 128)),
              An.value.length ? x("", !0) : (r(), m("div", kd, [
                o[109] || (o[109] = C(" 没有找到这个组件", -1)),
                o[110] || (o[110] = t("br", null, null, -1)),
                t("button", {
                  onClick: o[8] || (o[8] = (s) => {
                    ht.value = "", wt.value = "全部";
                  })
                }, " 查看全部组件 ")
              ]))
            ]),
            o[112] || (o[112] = t("div", { class: "aw-library-footer" }, [
              t("i"),
              C("原生 SVG · ECharts · Three.js")
            ], -1))
          ], 64)) : ge.value === "templates" ? (r(), m(z, { key: 1 }, [
            o[115] || (o[115] = t("p", { class: "aw-library-subtitle" }, "城市、空间地图与机械孪生。预览后，自由创作。", -1)),
            t("div", wd, [
              (r(!0), m(z, null, X(a(Dt), (s) => (r(), m("article", {
                key: s.id,
                class: "aw-template-card"
              }, [
                t("button", {
                  class: "aw-template-thumb",
                  "aria-label": "使用模板 " + s.name,
                  style: Se({ "--template-accent": s.color }),
                  onClick: (I) => a(d).applyTemplate(s.id)
                }, [
                  s.id !== "blank" ? (r(), Y(_r, {
                    key: 0,
                    template: s
                  }, null, 8, ["template"])) : (r(), Y(a(Be), {
                    key: 1,
                    size: 27,
                    "stroke-width": 1
                  }))
                ], 12, hd),
                t("div", null, [
                  t("strong", null, V(s.name), 1),
                  t("span", null, [
                    C(V(s.tag) + " ", 1),
                    [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), m("i", xd, "NEW")) : x("", !0)
                  ]),
                  t("p", null, V(s.description), 1),
                  t("div", Cd, [
                    !l.embedded && [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), m("a", {
                      key: 0,
                      href: a(Te)("/templates/" + s.id + "/"),
                      target: "_blank",
                      rel: "noopener"
                    }, [
                      o[113] || (o[113] = C("全屏预览 ", -1)),
                      u(a(Ke), { size: 10 })
                    ], 8, Vd)) : x("", !0),
                    t("button", {
                      onClick: (I) => a(d).applyTemplate(s.id)
                    }, [
                      o[114] || (o[114] = C("使用模板 ", -1)),
                      u(a(Be), { size: 10 })
                    ], 8, $d)
                  ])
                ])
              ]))), 128))
            ]),
            o[116] || (o[116] = t("div", { class: "aw-library-footer" }, "切换模板时，当前项目会自动保存。", -1))
          ], 64)) : ge.value === "layers" ? (r(), m(z, { key: 2 }, [
            o[118] || (o[118] = t("p", { class: "aw-library-subtitle" }, "上方组件位于更高图层；支持拖拽调序，双击重命名。", -1)),
            t("div", Md, [
              (r(!0), m(z, null, X([...a(b).nodes].reverse(), (s) => (r(), m("div", {
                key: s.id,
                draggable: "true",
                class: pe(["aw-layer-row", {
                  active: a(W).includes(s.id),
                  hidden: !s.visible,
                  "is-drag-over": mt.value === s.id && it.value !== s.id
                }]),
                onDragstart: (I) => it.value = s.id,
                onDragend: o[12] || (o[12] = (I) => {
                  it.value = "", mt.value = "";
                }),
                onDragover: Ve((I) => mt.value = s.id, ["prevent"]),
                onDragleave: (I) => mt.value === s.id && (mt.value = ""),
                onDrop: Ve((I) => Dl(s), ["prevent"])
              }, [
                t("button", {
                  class: "aw-layer-select",
                  onClick: (I) => a(d).select(s, I.shiftKey),
                  onDblclick: Ve((I) => Nl(s), ["stop"])
                }, [
                  (r(), Y(Le(
                    ["scene", "globe", "model", "map"].includes(s.type) ? a(Ot) : a(Un).includes(s.type) ? a(kt) : s.type === "header" ? a(hn) : a(da)
                  ), { size: 14 })),
                  t("span", null, [
                    pt.value === s.id ? oe((r(), m("input", {
                      key: 0,
                      "onUpdate:modelValue": o[9] || (o[9] = (I) => Et.value = I),
                      class: "aw-layer-rename-input",
                      "aria-label": "重命名图层",
                      maxlength: "60",
                      autofocus: "",
                      onClick: o[10] || (o[10] = Ve(() => {
                      }, ["stop"])),
                      onKeydown: [
                        Mt(Ve((I) => Jn(s), ["prevent"]), ["enter"]),
                        o[11] || (o[11] = Mt(Ve((I) => pt.value = "", ["stop"]), ["esc"]))
                      ],
                      onBlur: (I) => Jn(s)
                    }, null, 40, Ud)), [
                      [me, Et.value]
                    ]) : (r(), m("strong", Ld, V(s.name), 1)),
                    t("small", null, V(s.group ? "组合 · " : "") + V(Math.round(s.w)) + " × " + V(Math.round(s.h)), 1)
                  ])
                ], 40, jd),
                t("button", {
                  "aria-label": (s.locked ? "解锁" : "锁定") + s.name,
                  onClick: (I) => Nn(s)
                }, [
                  (r(), Y(Le(s.locked ? a(rl) : a(Xo)), { size: 12 }))
                ], 8, zd),
                t("button", {
                  "aria-label": (s.visible ? "隐藏" : "显示") + s.name,
                  onClick: (I) => Il(s)
                }, [
                  (r(), Y(Le(s.visible ? a(ll) : a(Ro)), { size: 13 }))
                ], 8, Id)
              ], 42, Sd))), 128)),
              a(b).nodes.length ? x("", !0) : (r(), m("div", Ed, [...o[117] || (o[117] = [
                C(" 画布还是空的", -1),
                t("br", null, null, -1),
                C("从组件库添加第一个组件吧。 ", -1)
              ])]))
            ]),
            o[119] || (o[119] = t("div", { class: "aw-library-footer" }, "拖拽调整层级 · 双击改名 · ⌘G 组合", -1))
          ], 64)) : ge.value === "assets" ? (r(), m(z, { key: 3 }, [
            o[124] || (o[124] = t("p", { class: "aw-library-subtitle" }, "把你的品牌、场景和想象带进来。", -1)),
            t("button", {
              class: "aw-upload-zone",
              disabled: Ce.value,
              onClick: o[13] || (o[13] = (s) => Zt.value.click())
            }, [
              u(a(Lt), {
                size: 22,
                "stroke-width": 1.4
              }),
              t("strong", null, V(Ce.value ? "正在处理素材…" : "上传自定义素材"), 1),
              o[120] || (o[120] = t("span", null, "图片 / 视频 / SVG / GLB / glTF", -1)),
              o[121] || (o[121] = t("small", null, "单个文件最大 50 MB · 本机保存", -1))
            ], 8, Pd),
            t("div", Ad, [
              (r(!0), m(z, null, X(a(he), (s) => (r(), m("article", {
                key: s.id
              }, [
                t("button", {
                  class: "aw-asset-thumb",
                  "aria-label": "添加素材 " + s.name,
                  onClick: (I) => a(d).useAsset(s)
                }, [
                  ["image", "svg"].includes(s.type) ? (r(), m("img", {
                    key: 0,
                    src: El(s),
                    alt: s.name,
                    loading: "lazy"
                  }, null, 8, Nd)) : (r(), Y(Le(s.type === "model" ? a(Ot) : a(ya)), {
                    key: 1,
                    size: 28,
                    "stroke-width": 1
                  })),
                  o[122] || (o[122] = t("i", null, "+", -1))
                ], 8, Td),
                t("div", null, [
                  t("strong", {
                    title: s.name
                  }, V(s.name), 9, Dd),
                  t("span", null, V(s.type.toUpperCase()) + " · " + V((s.size / 1024 / 1024).toFixed(1)) + " MB", 1),
                  t("button", {
                    "aria-label": "删除素材 " + s.name,
                    onClick: (I) => a(d).deleteAsset(s)
                  }, [
                    u(a(ut), { size: 11 })
                  ], 8, Od)
                ]),
                ["image", "svg"].includes(s.type) ? (r(), m("button", {
                  key: 0,
                  class: "aw-asset-bg",
                  onClick: (I) => a(b).background.assetId === s.id ? a(d).clearBackgroundImage() : a(d).setBackgroundAsset(s)
                }, V(a(b).background.assetId === s.id ? "清除画布背景" : "设为画布背景"), 9, Hd)) : x("", !0)
              ]))), 128)),
              t("button", {
                class: "aw-model-sample",
                onClick: o[14] || (o[14] = (s) => ln("model"))
              }, [
                u(a(Ot), { size: 21 }),
                o[123] || (o[123] = t("div", null, [
                  t("strong", null, "工业设备示例模型"),
                  t("span", null, "内置 GLB · 可拾取 · 带动画")
                ], -1)),
                u(a(Be), { size: 14 })
              ])
            ])
          ], 64)) : ge.value === "projects" ? (r(), m(z, { key: 4 }, [
            o[128] || (o[128] = t("p", { class: "aw-library-subtitle" }, "你的创作，始终在这里。", -1)),
            t("button", {
              class: "aw-new-project",
              onClick: o[15] || (o[15] = (s) => a(d).applyTemplate("blank"))
            }, [
              u(a(Be), { size: 15 }),
              o[125] || (o[125] = C("新建空白大屏 ", -1))
            ]),
            t("div", Rd, [
              (r(!0), m(z, null, X(a(xe), (s) => (r(), m("div", {
                key: s.id,
                class: "aw-project-row-wrap"
              }, [
                t("button", {
                  class: pe({ active: s.id === a(b).id }),
                  onClick: (I) => a(d).setProject(s)
                }, [
                  t("span", null, [
                    u(a(ul), { size: 19 })
                  ]),
                  t("div", null, [
                    t("strong", null, V(s.name), 1),
                    t("small", null, V(s.width) + " × " + V(s.height) + " · " + V(s.nodes.length) + " 个组件", 1),
                    t("time", null, V(new Date(s.updatedAt).toLocaleDateString("zh-CN")), 1)
                  ]),
                  s.id === a(b).id ? (r(), Y(a(kn), {
                    key: 0,
                    size: 13
                  })) : x("", !0)
                ], 10, Bd),
                t("div", Jd, [
                  t("button", {
                    "aria-label": "复制项目 " + s.name,
                    title: "复制项目",
                    onClick: Ve((I) => a(d).duplicateProject(s), ["stop"])
                  }, [
                    u(a(Ht), { size: 12 })
                  ], 8, qd),
                  t("button", {
                    class: "danger",
                    "aria-label": "删除项目 " + s.name,
                    title: "删除项目",
                    onClick: Ve((I) => a(d).deleteProject(s.id), ["stop"])
                  }, [
                    u(a(ut), { size: 12 })
                  ], 8, Fd)
                ])
              ]))), 128))
            ]),
            Qt.value.some((s) => !a(xe).some((I) => I.id === s.id)) ? (r(), m("div", Gd, [
              o[126] || (o[126] = t("h3", null, "云端项目", -1)),
              (r(!0), m(z, null, X(Qt.value.filter((s) => !a(xe).some((I) => I.id === s.id)), (s) => (r(), m("button", {
                key: s.id,
                onClick: (I) => Ll(s.id)
              }, [
                u(a(No), { size: 15 }),
                t("span", null, V(s.name), 1),
                u(a(Ke), { size: 11 })
              ], 8, Kd))), 128))
            ])) : x("", !0),
            t("div", Wd, [
              t("button", {
                class: "aw-secondary wide",
                onClick: o[16] || (o[16] = (s) => Yt.value.click())
              }, [
                u(a(Lt), { size: 13 }),
                o[127] || (o[127] = C("导入项目配置 ", -1))
              ]),
              t("p", null, V(a(Ue) ? "本机草稿保存在当前浏览器。发布后获得跨设备分享链接。" : "项目草稿保存在当前浏览器，支持导出 JSON / 项目包进行备份或迁移。"), 1)
            ])
          ], 64)) : ge.value === "history" ? (r(), m(z, { key: 5 }, [
            o[133] || (o[133] = t("p", { class: "aw-library-subtitle" }, "每一次尝试，都有回到原点的自由。", -1)),
            t("div", Xd, [
              t("div", Zd, [
                oe(t("input", {
                  "onUpdate:modelValue": o[17] || (o[17] = (s) => It.value = s),
                  class: "aw-snapshot-input",
                  "aria-label": "快照备注名称",
                  placeholder: "快照备注名（可选）",
                  maxlength: "60",
                  onKeydown: Mt(Ve(Nt, ["prevent"]), ["enter"])
                }, null, 40, Yd), [
                  [me, It.value]
                ]),
                t("button", {
                  class: "aw-primary wide",
                  onClick: Nt
                }, [
                  u(a(Be), { size: 13 }),
                  o[129] || (o[129] = C("保存设计快照 ", -1))
                ])
              ]),
              a(Ue) ? (r(), m("button", {
                key: 0,
                class: "aw-secondary wide",
                disabled: Ce.value || !a(Ue),
                title: a(Ue) ? "保存云端版本" : "纯前端本地模式未连接云端后端",
                onClick: Hl
              }, [
                u(a(To), { size: 13 }),
                C(V(a(Ue) ? "保存云端版本" : "保存云端版本（需后端）"), 1)
              ], 8, Qd)) : x("", !0)
            ]),
            t("div", _d, [
              (r(!0), m(z, null, X([...a(ze), ...At.value], (s) => (r(), m("div", {
                key: s.id
              }, [
                o[131] || (o[131] = t("span", { class: "aw-version-dot" }, null, -1)),
                t("div", null, [
                  s.project && vt.value === s.id ? oe((r(), m("input", {
                    key: 0,
                    "onUpdate:modelValue": o[18] || (o[18] = (I) => Pt.value = I),
                    class: "aw-layer-rename-input",
                    "aria-label": "重命名快照",
                    maxlength: "60",
                    autofocus: "",
                    onKeydown: [
                      Mt(Ve((I) => qn(s), ["prevent"]), ["enter"]),
                      o[19] || (o[19] = Mt(Ve((I) => vt.value = "", ["stop"]), ["esc"]))
                    ],
                    onBlur: (I) => qn(s)
                  }, null, 40, eu)), [
                    [me, Pt.value]
                  ]) : (r(), m("strong", tu, V(s.name), 1)),
                  t("small", null, V(s.project ? "本机快照" : "云端版本") + " · " + V(new Date(s.createdAt || s.created_at).toLocaleString("zh-CN", {
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit"
                  })), 1),
                  t("div", nu, [
                    t("button", {
                      onClick: (I) => s.project ? a(d).restoreSnapshot(s) : Rl(s)
                    }, [
                      o[130] || (o[130] = C(" 恢复此版本 ", -1)),
                      u(a(pn), { size: 11 })
                    ], 8, lu),
                    s.project ? (r(), m("button", {
                      key: 0,
                      "aria-label": "重命名快照 " + s.name,
                      title: "重命名快照",
                      onClick: (I) => Ol(s)
                    }, [
                      u(a(oa), { size: 11 })
                    ], 8, ou)) : x("", !0),
                    s.project ? (r(), m("button", {
                      key: 1,
                      class: "danger",
                      "aria-label": "删除快照 " + s.name,
                      title: "删除快照",
                      onClick: (I) => a(d).deleteSnapshot(s.id)
                    }, [
                      u(a(ut), { size: 11 })
                    ], 8, au)) : x("", !0)
                  ])
                ])
              ]))), 128)),
              !a(ze).length && !At.value.length ? (r(), m("div", iu, [...o[132] || (o[132] = [
                C(" 还没有历史快照", -1),
                t("br", null, null, -1),
                C("在重要修改前，保存一个版本。 ", -1)
              ])])) : x("", !0)
            ]),
            o[134] || (o[134] = t("div", { class: "aw-library-footer" }, "恢复后仍可撤销。发布会自动保存云端版本。", -1))
          ], 64)) : x("", !0)
        ], 512), [
          [Kn, h.value]
        ]),
        t("main", su, [
          t("div", ru, [
            t("div", null, [
              u(a(al), { size: 15 }),
              oe(t("input", {
                "onUpdate:modelValue": o[20] || (o[20] = (s) => a(b).name = s),
                "aria-label": "大屏名称",
                maxlength: "80",
                onChange: o[21] || (o[21] = (s) => a(d).record())
              }, null, 544), [
                [me, a(b).name]
              ]),
              t("div", du, [
                t("button", {
                  class: "aw-document-tag-btn",
                  "aria-label": "大屏文档菜单",
                  "aria-haspopup": "menu",
                  "aria-expanded": De.value,
                  onClick: o[22] || (o[22] = Ve((s) => De.value = !De.value, ["stop"]))
                }, [
                  o[135] || (o[135] = C(" 大屏 ", -1)),
                  u(a(tl), { size: 12 })
                ], 8, uu),
                De.value ? (r(), m("div", mu, [
                  t("button", {
                    onClick: o[23] || (o[23] = (s) => {
                      a(d).duplicateProject(a(b)), De.value = !1;
                    })
                  }, [
                    u(a(Ht), { size: 13 }),
                    o[136] || (o[136] = C("复制当前大屏 ", -1))
                  ]),
                  t("button", {
                    onClick: o[24] || (o[24] = (s) => {
                      Nt(), De.value = !1;
                    })
                  }, [
                    u(a(kl), { size: 13 }),
                    o[137] || (o[137] = C("保存设计快照 ", -1))
                  ]),
                  t("button", {
                    onClick: o[25] || (o[25] = (s) => {
                      on(), De.value = !1;
                    })
                  }, [
                    u(a(mn), { size: 13 }),
                    o[138] || (o[138] = C("新窗口全屏运行 ", -1))
                  ]),
                  t("button", {
                    onClick: o[26] || (o[26] = (s) => {
                      Dn(), De.value = !1;
                    })
                  }, [
                    u(a(ol), { size: 13 }),
                    o[139] || (o[139] = C("导出 JSON 配置 ", -1))
                  ]),
                  t("button", {
                    disabled: Ce.value,
                    onClick: o[27] || (o[27] = (s) => {
                      On(), De.value = !1;
                    })
                  }, [
                    u(a(wn), { size: 13 }),
                    o[140] || (o[140] = C("打包项目与素材 ", -1))
                  ], 8, pu)
                ])) : x("", !0)
              ])
            ]),
            t("div", null, [
              t("div", vu, [
                t("button", {
                  "aria-label": "切换左侧面板",
                  title: h.value ? "收起左侧面板" : "展开左侧面板",
                  "aria-expanded": h.value,
                  "aria-controls": "aw-library-panel",
                  onClick: _
                }, [
                  u(a(ml), { size: 16 })
                ], 8, yu),
                t("button", {
                  "aria-label": ve.value ? "退出专注模式" : "专注画布",
                  title: ve.value ? "恢复面板布局" : "同时收起左右面板",
                  "aria-pressed": ve.value,
                  onClick: Xe
                }, [
                  (r(), Y(Le(ve.value ? a(Qo) : a(dl)), { size: 15 }))
                ], 8, fu),
                t("button", {
                  "aria-label": "切换右侧面板",
                  title: M.value ? "收起右侧面板" : "展开右侧面板",
                  "aria-expanded": M.value,
                  "aria-controls": re.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
                  onClick: ue
                }, [
                  u(a(la), { size: 16 })
                ], 8, cu)
              ]),
              t("button", {
                "aria-label": "撤销",
                title: "撤销 ⌘Z",
                disabled: !a(w),
                onClick: o[28] || (o[28] = (...s) => a(d).undo && a(d).undo(...s))
              }, [
                u(a(pa), { size: 15 })
              ], 8, gu),
              t("button", {
                "aria-label": "重做",
                title: "重做 ⌘⇧Z",
                disabled: !a($),
                onClick: o[29] || (o[29] = (...s) => a(d).redo && a(d).redo(...s))
              }, [
                u(a(aa), { size: 15 })
              ], 8, bu),
              o[145] || (o[145] = t("i", null, null, -1)),
              y.value.export ? (r(), m("div", ku, [
                t("button", {
                  title: "导入导出与更多操作",
                  "aria-label": "导入导出菜单",
                  onClick: o[30] || (o[30] = (s) => _e.value = !_e.value)
                }, [
                  u(a(Ho), { size: 18 })
                ]),
                _e.value ? (r(), m("div", wu, [
                  t("button", {
                    onClick: o[31] || (o[31] = (s) => {
                      Yt.value.click(), _e.value = !1;
                    })
                  }, [
                    u(a(Lt), { size: 13 }),
                    o[141] || (o[141] = C("导入项目配置", -1))
                  ]),
                  t("button", { onClick: Dn }, [
                    u(a(ol), { size: 13 }),
                    o[142] || (o[142] = C("导出 JSON 配置", -1))
                  ]),
                  t("button", {
                    disabled: Ce.value,
                    onClick: On
                  }, [
                    u(a(wn), { size: 13 }),
                    o[143] || (o[143] = C("打包项目与素材", -1))
                  ], 8, hu),
                  l.embedded ? x("", !0) : (r(), m("a", {
                    key: 0,
                    href: a(Te)("/city/"),
                    target: "_blank"
                  }, [
                    u(a(mn), { size: 13 }),
                    o[144] || (o[144] = C("查看原智慧城市大屏", -1))
                  ], 8, xu))
                ])) : x("", !0)
              ])) : x("", !0)
            ])
          ]),
          t("div", Cu, [
            t("div", null, [
              t("button", {
                class: pe({ active: !Ne.value?.hand }),
                "aria-label": "选择工具",
                title: "选择 V",
                onClick: o[32] || (o[32] = (s) => Ne.value.hand = !1)
              }, [
                u(a(_o), { size: 16 })
              ], 2),
              t("button", {
                class: pe({ active: Ne.value?.hand }),
                "aria-label": "平移工具",
                title: "平移 H / Space",
                onClick: o[33] || (o[33] = (s) => Ne.value.hand = !Ne.value.hand)
              }, [
                u(a(qo), { size: 16 })
              ], 2),
              o[149] || (o[149] = t("i", null, null, -1)),
              t("button", {
                class: pe({ active: a(b).grid }),
                "aria-pressed": a(b).grid,
                title: a(b).grid ? "隐藏智能网格" : "显示智能网格",
                "aria-label": "显示智能网格",
                onClick: o[34] || (o[34] = (s) => {
                  a(b).grid = !a(b).grid, a(d).record();
                })
              }, [
                u(a(Bo), { size: 16 })
              ], 10, Vu),
              t("button", {
                class: pe({ active: a(b).snap }),
                "aria-pressed": a(b).snap,
                title: a(b).snap ? "关闭自动吸附对齐" : "开启自动吸附对齐",
                "aria-label": "自动吸附对齐",
                onClick: o[35] || (o[35] = (s) => {
                  a(b).snap = !a(b).snap, a(d).record();
                })
              }, [
                u(a(Yo), { size: 16 })
              ], 10, $u),
              o[150] || (o[150] = t("i", null, null, -1)),
              t("div", Mu, [
                t("button", {
                  disabled: !a(ye).length,
                  title: "对齐与排列",
                  "aria-label": "对齐与排列",
                  "aria-haspopup": "menu",
                  "aria-expanded": Fe.value,
                  onClick: o[36] || (o[36] = (s) => Fe.value = !Fe.value)
                }, [
                  u(a(el), { size: 16 }),
                  u(a(tl), { size: 10 })
                ], 8, Su),
                Fe.value ? (r(), m("div", ju, [
                  o[148] || (o[148] = t("span", null, "对齐组件", -1)),
                  t("div", null, [
                    (r(!0), m(z, null, X([
                      ["left", "左对齐", a(el)],
                      ["center", "水平居中", a(Vo)],
                      ["right", "右对齐", a(Mo)],
                      ["top", "顶部对齐", a(So)],
                      ["middle", "垂直居中", a(jo)],
                      ["bottom", "底部对齐", a($o)]
                    ], ([s, I, fe]) => (r(), m("button", {
                      key: s,
                      "aria-label": I,
                      title: I,
                      onClick: (Ge) => {
                        a(d).align(s), Fe.value = !1;
                      }
                    }, [
                      (r(), Y(Le(fe), { size: 16 }))
                    ], 8, Uu))), 128))
                  ]),
                  t("button", {
                    onClick: o[37] || (o[37] = (s) => {
                      a(d).distribute("x"), Fe.value = !1;
                    })
                  }, [
                    u(a(ea), { size: 14 }),
                    o[146] || (o[146] = C("水平等间距", -1))
                  ]),
                  t("button", {
                    onClick: o[38] || (o[38] = (s) => {
                      a(d).distribute("y"), Fe.value = !1;
                    })
                  }, [
                    u(a(ta), { size: 14 }),
                    o[147] || (o[147] = C("垂直等间距 ", -1))
                  ])
                ])) : x("", !0)
              ]),
              t("button", {
                disabled: a(ye).length < 2,
                title: "组合 ⌘G",
                "aria-label": "组合所选组件",
                onClick: o[39] || (o[39] = (...s) => a(d).group && a(d).group(...s))
              }, [
                u(a(Jo), { size: 16 })
              ], 8, Lu),
              t("button", {
                disabled: !a(ye).some((s) => s.group),
                title: "取消组合 ⌘⇧G",
                "aria-label": "取消组合",
                onClick: o[40] || (o[40] = (...s) => a(d).ungroup && a(d).ungroup(...s))
              }, [
                u(a(va), { size: 16 })
              ], 8, zu),
              o[151] || (o[151] = t("i", null, null, -1)),
              t("button", {
                disabled: !a(ye).length,
                title: "上移一层",
                "aria-label": "上移一层",
                onClick: o[41] || (o[41] = (s) => a(d).reorder("up"))
              }, [
                u(a(Io), { size: 15 })
              ], 8, Iu),
              t("button", {
                disabled: !a(ye).length,
                title: "下移一层",
                "aria-label": "下移一层",
                onClick: o[42] || (o[42] = (s) => a(d).reorder("down"))
              }, [
                u(a(Lo), { size: 15 })
              ], 8, Eu),
              t("button", {
                disabled: !a(ye).length,
                title: "置顶",
                "aria-label": "置顶",
                onClick: o[43] || (o[43] = (s) => a(d).reorder("front"))
              }, [
                u(a(zo), { size: 15 })
              ], 8, Pu),
              t("button", {
                disabled: !a(ye).length,
                title: "置底",
                "aria-label": "置底",
                onClick: o[44] || (o[44] = (s) => a(d).reorder("back"))
              }, [
                u(a(Uo), { size: 15 })
              ], 8, Au),
              t("button", {
                disabled: !a(ye).length,
                title: "复制 ⌘D",
                "aria-label": "复制组件",
                onClick: o[45] || (o[45] = (...s) => a(d).duplicate && a(d).duplicate(...s))
              }, [
                u(a(Ht), { size: 15 })
              ], 8, Tu),
              t("button", {
                disabled: !a(ye).length,
                title: "删除 Delete",
                "aria-label": "删除组件",
                onClick: o[46] || (o[46] = (...s) => a(d).remove && a(d).remove(...s))
              }, [
                u(a(ut), { size: 15 })
              ], 8, Nu)
            ]),
            t("div", null, [
              ie.value ? (r(), m("div", Du, [
                u(a(vl), { size: 12 }),
                t("span", null, V(N.value ? "智能草稿 · 未应用" : "查看原稿"), 1),
                t("button", {
                  onClick: o[47] || (o[47] = (s) => N.value = !N.value)
                }, V(N.value ? "对比原稿" : "预览草稿"), 1)
              ])) : x("", !0),
              y.value.codeEditor && Ye.value && !ie.value ? (r(), m("button", {
                key: 1,
                class: "aw-code-edit-launch",
                "aria-label": "打开前端代码工作区",
                onClick: o[48] || (o[48] = (s) => Qe())
              }, [
                u(a(Do), { size: 13 }),
                o[152] || (o[152] = C("代码", -1))
              ])) : x("", !0),
              H.value && !ie.value ? (r(), m("button", {
                key: 2,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前 3D 场景编辑",
                onClick: o[49] || (o[49] = (s) => de())
              }, [
                u(a(Ot), { size: 14 }),
                o[153] || (o[153] = C("场景编辑", -1))
              ])) : x("", !0),
              Ln.value && !ie.value ? (r(), m("button", {
                key: 3,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前组态编辑",
                onClick: o[50] || (o[50] = (s) => zn())
              }, [
                u(a(bn), { size: 14 }),
                o[154] || (o[154] = C("组态编辑", -1))
              ])) : x("", !0),
              t("span", null, V(a(ye).length ? a(ye).length + " 个已选" : tn.value + " 个组件"), 1),
              t("button", {
                title: a(se) ? "暂停动效" : "播放动效",
                "aria-label": a(se) ? "暂停动效" : "播放动效",
                onClick: o[51] || (o[51] = (s) => se.value = !a(se))
              }, [
                (r(), Y(Le(a(se) ? a(pl) : a(xn)), { size: 14 }))
              ], 8, Ou),
              t("button", {
                title: D.value ? "收起配置面板" : "展开配置面板",
                "aria-label": "切换配置面板",
                "aria-expanded": D.value,
                "aria-controls": "aw-property-panel",
                onClick: nt
              }, [
                u(a(ra), { size: 16 })
              ], 8, Hu)
            ])
          ]),
          a(ne) ? (r(), Y(ja, {
            key: 0,
            ref_key: "editor",
            ref: Ne,
            project: ie.value && N.value ? ie.value : a(b),
            readonly: l.readonly || !!ie.value && N.value,
            "selected-ids": ie.value && N.value ? [] : a(W),
            playing: a(se) && !Z.value,
            assets: a(le),
            onSelect: a(d).select,
            onSelection: o[52] || (o[52] = (s) => W.value = s),
            onRecord: a(d).record,
            onTransactionStart: a(d).beginTransaction,
            onTransactionEnd: a(d).commitTransaction,
            onTransactionCancel: a(d).cancelTransaction,
            onContextMenu: Tl,
            onAdd: ln
          }, null, 8, ["project", "readonly", "selected-ids", "playing", "assets", "onSelect", "onRecord", "onTransactionStart", "onTransactionEnd", "onTransactionCancel"])) : (r(), m("div", Ru, [
            u(a(sl), {
              size: 24,
              class: "spin"
            }),
            o[155] || (o[155] = C("正在恢复你的工作空间 ", -1))
          ])),
          t("button", {
            class: "aw-panel-handle aw-panel-handle-left",
            "aria-label": h.value ? "收起左侧面板" : "展开左侧面板",
            title: h.value ? "收起左侧面板" : "展开左侧面板",
            "aria-expanded": h.value,
            "aria-controls": "aw-library-panel",
            onClick: _
          }, [
            (r(), Y(Le(h.value ? a(nl) : a(bt)), { size: 14 }))
          ], 8, Bu),
          t("button", {
            class: "aw-panel-handle aw-panel-handle-right",
            "aria-label": M.value ? "收起右侧面板" : "展开右侧面板",
            title: M.value ? "收起右侧面板" : "展开右侧面板",
            "aria-expanded": M.value,
            "aria-controls": re.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
            onClick: ue
          }, [
            (r(), Y(Le(M.value ? a(bt) : a(nl)), { size: 14 })),
            R.value && !M.value ? (r(), m("i", qu)) : x("", !0)
          ], 8, Ju),
          t("footer", Fu, [
            t("span", null, [
              o[156] || (o[156] = t("i", null, null, -1)),
              C(V(a(Ue) ? "云端联调模式" : "纯前端展示模式") + " ", 1),
              t("b", null, V(Tn.value > 0 ? "已接入 " + Tn.value + " 个动态数据源" : "本地演示数据"), 1)
            ]),
            t("span", null, [
              o[158] || (o[158] = C("WebGL / SVG / ECharts ", -1)),
              t("button", {
                onClick: o[53] || (o[53] = (s) => Z.value = "help")
              }, [
                u(a(il), { size: 12 }),
                o[157] || (o[157] = C("快捷键", -1))
              ])
            ])
          ])
        ]),
        S.value ? oe((r(), Y(Rs, {
          key: 0,
          onCodeEdit: o[54] || (o[54] = (s) => Qe(a(ee))),
          onHeaderEdit: o[55] || (o[55] = (s) => Xt(a(ee))),
          onSceneEdit: o[56] || (o[56] = (s) => de(a(ee))),
          onScadaEdit: o[57] || (o[57] = (s) => zn(a(ee))),
          onOpenSources: o[58] || (o[58] = (s) => Z.value = "sources"),
          onClearBg: a(d).clearBackgroundImage,
          id: "aw-property-panel",
          "aria-label": "配置面板",
          project: a(b),
          node: a(ee),
          selected: a(ye),
          count: a(ye).length,
          onRecord: a(d).record,
          onNotify: a(d).notify,
          onAssets: o[59] || (o[59] = (s) => nn("assets")),
          onClose: $e
        }, null, 8, ["onClearBg", "project", "node", "selected", "count", "onRecord", "onNotify"])), [
          [Kn, D.value]
        ]) : x("", !0),
        y.value.ai && Q.value ? (r(), Y(a(F), {
          key: 1,
          id: "aw-agent-panel",
          visible: ae.value,
          project: a(b),
          revision: a(E),
          "selected-ids": a(W),
          "apply-design": lt,
          "undo-design": ke,
          onClose: $e,
          onDraft: Je,
          onBusy: o[60] || (o[60] = (s) => R.value = s),
          onNotify: a(d).notify
        }, null, 8, ["visible", "project", "revision", "selected-ids", "onNotify"])) : x("", !0),
        h.value || M.value ? (r(), m("button", {
          key: 2,
          class: "aw-panel-backdrop",
          "aria-label": "收起面板并返回画布",
          onClick: o[61] || (o[61] = (s) => {
            h.value = !1, M.value = !1;
          })
        })) : x("", !0)
      ]),
      t("input", {
        ref_key: "fileInput",
        ref: Zt,
        type: "file",
        multiple: "",
        accept: ".glb,.gltf,.svg,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm",
        hidden: "",
        onChange: Pl
      }, null, 544),
      t("input", {
        ref_key: "jsonInput",
        ref: Yt,
        type: "file",
        accept: ".json,.zip",
        hidden: "",
        onChange: Al
      }, null, 544),
      u(Wl, { name: "aw-toast" }, {
        default: yn(() => [
          a(Ie) && Z.value !== "scene" && Z.value !== "header" ? (r(), m("div", Gu, [
            u(a(Eo), { size: 16 }),
            C(V(a(Ie)), 1)
          ])) : x("", !0)
        ]),
        _: 1
      }),
      Z.value === "header" && je.value ? (r(), Y(a(Ee), {
        key: 0,
        embedded: "",
        "initial-config": je.value,
        "target-name": Wt.value?.name,
        applying: He.value,
        onApply: Vl,
        onCancel: o[62] || (o[62] = (s) => Z.value = null)
      }, {
        preview: yn(({ config: s, playing: I }) => [
          u(Xn, {
            project: Cl(s),
            playing: I,
            assets: a(le),
            mode: "contain"
          }, null, 8, ["project", "playing", "assets"])
        ]),
        _: 1
      }, 8, ["initial-config", "target-name", "applying"])) : x("", !0),
      Z.value === "code" && Re.value ? (r(), Y(a(qe), {
        key: 1,
        node: Re.value,
        theme: Vt.value,
        assets: a(le),
        onApply: A,
        onCancel: o[63] || (o[63] = (s) => Z.value = null)
      }, null, 8, ["node", "theme", "assets"])) : x("", !0),
      Z.value === "scene" && te.value ? (r(), Y(a(e), {
        key: 2,
        node: te.value,
        theme: Vt.value,
        assets: a(le),
        "model-assets": a(he),
        "upload-models": a(d).addAssets,
        "include-asset": a(d).includeAsset,
        onApply: at,
        onCancel: o[64] || (o[64] = (s) => Z.value = null)
      }, null, 8, ["node", "theme", "assets", "model-assets", "upload-models", "include-asset"])) : x("", !0),
      Z.value === "sources" ? (r(), m("div", {
        key: 3,
        class: "aw-modal-backdrop",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "数据源管理",
        onClick: o[67] || (o[67] = Ve((s) => Z.value = null, ["self"]))
      }, [
        u(sr, {
          sources: a(b).dataSources,
          variables: { ...a(b).variables, projectId: a(b).id },
          "used-ids": Ml.value,
          onClose: o[65] || (o[65] = (s) => Z.value = null),
          onSave: o[66] || (o[66] = async (s) => {
            await Sl(s), Z.value = null;
          })
        }, null, 8, ["sources", "variables", "used-ids"])
      ])) : x("", !0),
      Z.value === "scada" && Kt.value ? (r(), Y(a(B), {
        key: 4,
        node: Kt.value,
        theme: Vt.value,
        "screen-bg": a(b).background?.color || Vt.value.bg,
        sources: a(b).dataSources,
        variables: { ...a(b).variables, projectId: a(b).id },
        onApply: o[68] || (o[68] = (s) => In(s, !0)),
        onSave: o[69] || (o[69] = (s) => In(s, !1)),
        onCancel: o[70] || (o[70] = (s) => Z.value = null)
      }, null, 8, ["node", "theme", "screen-bg", "sources", "variables"])) : x("", !0),
      Z.value === "preview" ? (r(), m("div", {
        key: 5,
        class: "aw-modal-backdrop preview-backdrop",
        onClick: o[76] || (o[76] = Ve((s) => Z.value = null, ["self"]))
      }, [
        t("section", Ku, [
          t("header", null, [
            t("div", null, [
              o[159] || (o[159] = t("span", { class: "aw-live-dot" }, null, -1)),
              t("strong", null, V(a(b).name), 1),
              o[160] || (o[160] = t("span", null, "实时预览 · 点击组件体验交互联动", -1))
            ]),
            t("div", null, [
              oe(t("select", {
                "onUpdate:modelValue": o[71] || (o[71] = (s) => a(b).fit = s),
                "aria-label": "预览适配方式"
              }, [...o[161] || (o[161] = [
                t("option", { value: "contain" }, "等比适应", -1),
                t("option", { value: "cover" }, "全屏铺满", -1),
                t("option", { value: "width" }, "宽度适应", -1),
                t("option", { value: "stretch" }, "拉伸填满", -1)
              ])], 512), [
                [Ft, a(b).fit]
              ]),
              l.embedded ? x("", !0) : (r(), m("button", {
                key: 0,
                title: "在新标签页全屏独立运行",
                "aria-label": "新窗口独立运行",
                onClick: on
              }, [
                u(a(mn), { size: 15 })
              ])),
              t("button", {
                "aria-label": "预览全屏",
                onClick: o[72] || (o[72] = (s) => s.currentTarget.closest("section").requestFullscreen?.())
              }, [
                u(a(dl), { size: 16 })
              ]),
              t("button", {
                "aria-label": "关闭预览",
                onClick: o[73] || (o[73] = (s) => Z.value = null)
              }, [
                u(a(Ut), { size: 19 })
              ])
            ])
          ]),
          u(Xn, {
            project: a(b),
            playing: a(se),
            assets: a(le),
            request: a(k).request,
            "transform-response": a(k).transformResponse,
            "asset-base-url": a(k).assetBaseUrl,
            onWidgetAction: o[74] || (o[74] = (s) => f("widget-action", s))
          }, null, 8, ["project", "playing", "assets", "request", "transform-response", "asset-base-url"]),
          t("footer", null, [
            o[162] || (o[162] = t("span", null, "真实场景交互 · 配置即所见", -1)),
            t("button", {
              onClick: o[75] || (o[75] = (s) => se.value = !a(se))
            }, [
              (r(), Y(Le(a(se) ? a(pl) : a(xn)), { size: 14 })),
              C(V(a(se) ? "暂停动效" : "播放动效"), 1)
            ])
          ])
        ])
      ])) : x("", !0),
      y.value.publish && Z.value === "publish" ? (r(), m("div", {
        key: 6,
        class: "aw-modal-backdrop",
        onClick: o[79] || (o[79] = Ve((s) => !Ce.value && (Z.value = null), ["self"]))
      }, [
        t("section", Wu, [
          t("header", null, [
            t("div", null, [
              u(a(vn), { size: 17 }),
              o[163] || (o[163] = t("strong", null, "让你的设计，被看见。", -1))
            ]),
            t("button", {
              "aria-label": "关闭发布",
              disabled: Ce.value,
              onClick: o[77] || (o[77] = (s) => Z.value = null)
            }, [
              u(a(Ut), { size: 18 })
            ], 8, Xu)
          ]),
          t("div", Zu, [
            t("div", Yu, [
              t("span", null, [
                u(a(ul), {
                  size: 24,
                  "stroke-width": 1.3
                })
              ]),
              t("div", null, [
                t("strong", null, V(a(b).name), 1),
                t("small", null, V(a(b).width) + " × " + V(a(b).height) + " · " + V(tn.value) + " 个组件", 1)
              ]),
              o[164] || (o[164] = t("i", null, "READY", -1))
            ]),
            yt.value ? (r(), m(z, { key: 1 }, [
              t("div", i1, [
                u(a(Po), {
                  size: 30,
                  "stroke-width": 1.3
                }),
                o[169] || (o[169] = t("h3", null, "已经准备好，与你的观众见面。", -1)),
                o[170] || (o[170] = t("p", null, "大屏已发布，访问权限已在服务端生效。", -1))
              ]),
              t("label", s1, [
                t("input", {
                  value: yt.value,
                  "aria-label": "大屏分享链接",
                  readonly: ""
                }, null, 8, r1),
                t("button", { onClick: Jl }, [
                  u(a(Ht), { size: 15 })
                ])
              ]),
              et.value === "token" ? (r(), m("p", d1, " 该链接含访问令牌，请仅分享给需要查看的人。重新发布将更新令牌。 ")) : x("", !0),
              t("a", {
                href: yt.value,
                class: "aw-primary wide",
                target: "_blank",
                rel: "noopener"
              }, [
                o[171] || (o[171] = C("打开已发布大屏 ", -1)),
                u(a(Ke), { size: 14 })
              ], 8, u1)
            ], 64)) : (r(), m(z, { key: 0 }, [
              o[168] || (o[168] = t("p", { class: "aw-publish-label" }, "选择访问方式", -1)),
              t("div", Qu, [
                (r(!0), m(z, null, X([
                  { id: "public", name: "公开分享", icon: a(Oo), description: "持有链接即可查看" },
                  {
                    id: "password",
                    name: "密码查看",
                    icon: a(rl),
                    description: "输入正确密码后查看"
                  },
                  {
                    id: "token",
                    name: "Token 验证",
                    icon: a(ua),
                    description: "使用独立访问令牌"
                  }
                ], (s) => (r(), m("button", {
                  class: pe({ active: et.value === s.id }),
                  onClick: (I) => et.value = s.id
                }, [
                  (r(), Y(Le(s.icon), { size: 18 })),
                  t("strong", null, V(s.name), 1),
                  t("span", null, V(s.description), 1),
                  et.value === s.id ? (r(), Y(a(kn), {
                    key: 0,
                    size: 13
                  })) : x("", !0)
                ], 10, _u))), 256))
              ]),
              et.value === "password" ? (r(), m("label", e1, [
                o[165] || (o[165] = C("查看密码", -1)),
                oe(t("input", {
                  "onUpdate:modelValue": o[78] || (o[78] = (s) => Ct.value = s),
                  type: "password",
                  minlength: "6",
                  autocomplete: "new-password",
                  placeholder: "设置至少 6 位密码",
                  "aria-label": "大屏查看密码"
                }, null, 512), [
                  [me, Ct.value]
                ])
              ])) : x("", !0),
              t("div", t1, [
                u(a(pn), { size: 15 }),
                o[166] || (o[166] = t("p", null, "发布时自动保存云端快照，可在历史中恢复。上传素材会同步到你的账号。", -1))
              ]),
              ft.value ? x("", !0) : (r(), m("div", n1, [
                u(a(Zo), { size: 16 }),
                t("div", null, [
                  t("strong", null, V(a(Yn) ? "当前为静态托管本机模式" : a(Ue) ? "登录后发布并同步到云端" : "当前为纯前端本地独立运行模式"), 1),
                  t("p", null, V(a(Yn) ? "可编辑、预览和导出项目；云端保存、SQL 与受保护分享需要连接独立后端服务。" : a(Ue) ? "编辑与本机保存无需登录。" : "编辑、本地预览、IndexedDB 自动保存、快照与 JSON/ZIP 导出均可离线使用；如需云端发布，请在 .env.local 设置 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server。"), 1),
                  a(Ue) ? (r(), m("a", {
                    key: 0,
                    href: xt.value?.signInUrl || "/signin-with-chatgpt?return_to=%2F",
                    target: "_top"
                  }, [
                    o[167] || (o[167] = C("使用 ChatGPT 登录 ", -1)),
                    u(a(Ke), { size: 13 })
                  ], 8, l1)) : x("", !0)
                ])
              ])),
              st.value ? (r(), m("p", o1, V(st.value), 1)) : x("", !0),
              t("button", {
                class: "aw-primary wide publish-action",
                disabled: Ce.value || !ft.value,
                onClick: Bl
              }, [
                (r(), Y(Le(Ce.value ? a(sl) : a(vn)), {
                  class: pe({ spin: Ce.value }),
                  size: 15
                }, null, 8, ["class"])),
                C(V(Ce.value ? "正在同步素材并发布…" : "发布这个大屏"), 1)
              ], 8, a1)
            ], 64))
          ])
        ])
      ])) : x("", !0),
      Z.value === "help" ? (r(), m("div", {
        key: 7,
        class: "aw-modal-backdrop",
        onClick: o[81] || (o[81] = Ve((s) => Z.value = null, ["self"]))
      }, [
        t("section", m1, [
          t("header", null, [
            t("div", null, [
              u(a(il), { size: 18 }),
              o[172] || (o[172] = t("strong", null, "让灵感，少一些等待。", -1))
            ]),
            t("button", {
              "aria-label": "关闭帮助",
              onClick: o[80] || (o[80] = (s) => Z.value = null)
            }, [
              u(a(Ut), { size: 18 })
            ])
          ]),
          t("div", null, [
            t("p", null, V(a(Ue) ? "拖入组件 → 配置样式与数据 → 实时预览 → 发布分享" : "拖入组件 → 配置样式与数据 → 实时预览 → 导出配置"), 1),
            t("dl", null, [
              (r(), m(z, null, X([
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
              ], ([s, I]) => (r(), m(z, null, [
                t("dt", null, V(s), 1),
                t("dd", null, V(I), 1)
              ], 64))), 64))
            ]),
            o[178] || (o[178] = t("p", null, "Windows / Linux 使用 Ctrl 替代 ⌘。所有演示数据均可替换为真实数据源。", -1)),
            t("div", p1, [
              t("a", {
                href: a(Te)("/header-studio/"),
                target: "_blank"
              }, [
                o[173] || (o[173] = C("Header Studio ", -1)),
                u(a(Ke), { size: 12 })
              ], 8, v1),
              t("a", {
                href: a(Te)("/city/"),
                target: "_blank"
              }, [
                o[174] || (o[174] = C("城市大屏 ", -1)),
                u(a(Ke), { size: 12 })
              ], 8, y1),
              t("a", {
                href: a(Te)("/demo01/"),
                target: "_blank"
              }, [
                o[175] || (o[175] = C("农业 ", -1)),
                u(a(Ke), { size: 12 })
              ], 8, f1),
              t("a", {
                href: a(Te)("/demo02/"),
                target: "_blank"
              }, [
                o[176] || (o[176] = C("工业 ", -1)),
                u(a(Ke), { size: 12 })
              ], 8, c1),
              t("a", {
                href: a(Te)("/demo03/"),
                target: "_blank"
              }, [
                o[177] || (o[177] = C("园区 ", -1)),
                u(a(Ke), { size: 12 })
              ], 8, g1)
            ])
          ])
        ])
      ])) : x("", !0),
      Me.value ? (r(), m("div", {
        key: 8,
        class: "aw-context-menu",
        role: "menu",
        "aria-label": "画布快捷菜单",
        style: Se({ left: Me.value.x + "px", top: Me.value.y + "px" })
      }, [
        a(ye).length ? (r(), m(z, { key: 0 }, [
          t("button", {
            onClick: o[82] || (o[82] = (s) => {
              a(d).duplicate(), Me.value = null;
            })
          }, [...o[179] || (o[179] = [
            t("span", null, "复制组件", -1),
            t("small", null, "⌘D", -1)
          ])]),
          t("button", {
            onClick: o[83] || (o[83] = (s) => {
              a(d).reorder("up"), Me.value = null;
            })
          }, [...o[180] || (o[180] = [
            t("span", null, "上移一层", -1)
          ])]),
          t("button", {
            onClick: o[84] || (o[84] = (s) => {
              a(d).reorder("down"), Me.value = null;
            })
          }, [...o[181] || (o[181] = [
            t("span", null, "下移一层", -1)
          ])]),
          t("button", {
            onClick: o[85] || (o[85] = (s) => {
              a(d).reorder("front"), Me.value = null;
            })
          }, [...o[182] || (o[182] = [
            t("span", null, "置于顶层", -1)
          ])]),
          t("button", {
            onClick: o[86] || (o[86] = (s) => {
              a(d).reorder("back"), Me.value = null;
            })
          }, [...o[183] || (o[183] = [
            t("span", null, "置于底层", -1)
          ])]),
          o[187] || (o[187] = t("i", null, null, -1)),
          a(ye).length >= 2 ? (r(), m("button", {
            key: 0,
            onClick: o[87] || (o[87] = (s) => {
              a(d).group(), Me.value = null;
            })
          }, [...o[184] || (o[184] = [
            t("span", null, "组合组件", -1),
            t("small", null, "⌘G", -1)
          ])])) : x("", !0),
          a(ye).some((s) => s.group) ? (r(), m("button", {
            key: 1,
            onClick: o[88] || (o[88] = (s) => {
              a(d).ungroup(), Me.value = null;
            })
          }, [...o[185] || (o[185] = [
            t("span", null, "取消组合", -1),
            t("small", null, "⌘⇧G", -1)
          ])])) : x("", !0),
          a(ee) ? (r(), m("button", {
            key: 2,
            onClick: o[89] || (o[89] = (s) => {
              Nn(a(ee)), Me.value = null;
            })
          }, [
            t("span", null, V(a(ee).locked ? "解锁组件" : "锁定组件"), 1)
          ])) : x("", !0),
          t("button", {
            class: "danger",
            onClick: o[90] || (o[90] = (s) => {
              a(d).remove(), Me.value = null;
            })
          }, [...o[186] || (o[186] = [
            t("span", null, "删除组件", -1),
            t("small", null, "Del", -1)
          ])])
        ], 64)) : (r(), m(z, { key: 1 }, [
          t("button", {
            onClick: o[91] || (o[91] = (s) => {
              on(), Me.value = null;
            })
          }, [...o[188] || (o[188] = [
            t("span", null, "新窗口全屏运行", -1)
          ])]),
          t("button", {
            onClick: o[92] || (o[92] = (s) => {
              Nt(), Me.value = null;
            })
          }, [...o[189] || (o[189] = [
            t("span", null, "保存设计快照", -1)
          ])]),
          t("button", {
            onClick: o[93] || (o[93] = (s) => {
              W.value = a(b).nodes.filter((I) => !I.locked && I.visible).map((I) => I.id), Me.value = null;
            })
          }, [...o[190] || (o[190] = [
            t("span", null, "全选可用组件", -1),
            t("small", null, "⌘A", -1)
          ])])
        ], 64))
      ], 4)) : x("", !0)
    ], 10, td));
  }
}, L1 = Xl({
  name: "AstraWorkbench",
  inheritAttrs: !1,
  props: {
    embedded: { type: Boolean, default: !0 }
  },
  setup(l, { attrs: O, slots: v, expose: i }) {
    const f = U(null);
    return i({
      save: () => f.value?.save?.(),
      getProject: () => f.value?.getProject?.(),
      setProject: (k, q) => f.value?.setProject?.(k, q),
      undo: () => f.value?.undo?.(),
      redo: () => f.value?.redo?.(),
      applyTemplate: (k) => f.value?.applyTemplate?.(k),
      notify: (k) => f.value?.notify?.(k),
      setUiTheme: (k) => f.value?.setUiTheme?.(k)
    }), () => Zl(b1, { ...O, embedded: l.embedded, ref: f }, v);
  }
});
export {
  L1 as A,
  Io as B,
  Do as C,
  wn as D,
  ll as E,
  ol as F,
  Bo as G,
  wi as H,
  Fo as I,
  U1 as J,
  il as K,
  sl as L,
  _o as M,
  No as N,
  g as O,
  xn as P,
  Ot as Q,
  ia as R,
  sa as S,
  ut as T,
  Lt as U,
  rl as V,
  Xo as W,
  Uo as X,
  b1 as _,
  kn as a,
  Be as b,
  pl as c,
  Cn as d,
  wl as e,
  hn as f,
  bt as g,
  tl as h,
  Ko as i,
  Ro as j,
  pa as k,
  aa as l,
  hl as m,
  Yo as n,
  ea as o,
  ma as p,
  Ht as q,
  Eo as r,
  Go as s,
  j1 as t,
  fa as u,
  S1 as v,
  vl as w,
  ra as x,
  ua as y,
  Po as z
};
