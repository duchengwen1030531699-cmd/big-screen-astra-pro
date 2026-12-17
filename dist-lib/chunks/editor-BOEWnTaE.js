import { ref as U, computed as q, watch as Le, onBeforeUnmount as Vn, toRaw as qn, onMounted as pl, openBlock as r, createElementBlock as m, createElementVNode as l, Fragment as L, renderList as G, normalizeStyle as Ve, toDisplayString as C, withModifiers as ge, normalizeClass as re, createVNode as d, withCtx as mn, createCommentVNode as h, createTextVNode as M, nextTick as Mt, unref as i, createBlock as F, resolveDynamicComponent as xe, withDirectives as ce, vModelText as Ce, createStaticVNode as ql, defineAsyncComponent as Vt, shallowRef as Jl, renderSlot as nn, withKeys as $t, vShow as Jn, Transition as Fl, vModelSelect as Gl, defineComponent as Wl, h as Kl } from "vue";
import { _ as Xl, b as vl, r as yl, H as Zl, d as Rt, h as Yl, i as Ql, e as _l, f as eo, a as Fn } from "./ScreenPlayer-8OJsaJO-.js";
import { K as cl, L as Ne, f as pn, y as yt, ae as to, P as ct, n as no, b as lo, k as vn, am as oo, ah as fl, E as Ue, F as ao, G as io, B as so, H as $n, a0 as ln, $ as Gn, Z as gl, aj as me, h as Mn, e as on, I as rt, d as ro, a4 as Ge, R as yn, ag as cn, v as fn, w as uo, D as mo, a as po, q as vo, ai as Wn, a3 as yo } from "./context-mhyp4Uo8.js";
import { m as Bt, c as co, r as fo, D as Kn, t as Dt } from "./ui-themes-DsoKjBUi.js";
import { a as an, l as go, X as qt, A as Fe } from "./geography-B944MqV7.js";
import { c as T } from "./createLucideIcon-CtAN6t5w.js";
import { l as bo, b as wo, n as Xn, p as ko } from "./component-loader-DghWXccx.js";
import { W as gn } from "./workflow-Bb9RuY1G.js";
const ho = T("AlignCenterIcon", [
  ["path", { d: "M17 12H7", key: "16if0g" }],
  ["path", { d: "M19 18H5", key: "18s9l3" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const xo = T("AlignEndVerticalIcon", [
  ["rect", { width: "16", height: "6", x: "2", y: "4", rx: "2", key: "10wcwx" }],
  ["rect", { width: "9", height: "6", x: "9", y: "14", rx: "2", key: "4p5bwg" }],
  ["path", { d: "M22 22V2", key: "12ipfv" }]
]);
const Zn = T("AlignLeftIcon", [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const Co = T("AlignRightIcon", [
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M21 18H7", key: "1ygte8" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const Vo = T("AlignStartVerticalIcon", [
  ["rect", { width: "9", height: "6", x: "6", y: "14", rx: "2", key: "lpm2y7" }],
  ["rect", { width: "16", height: "6", x: "6", y: "4", rx: "2", key: "rdj6ps" }],
  ["path", { d: "M2 2v20", key: "1ivd8o" }]
]);
const $o = T("AlignVerticalJustifyCenterIcon", [
  ["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2", key: "1i8z2d" }],
  ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2", key: "ypihtt" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
const Mo = T("ArrowDownToLineIcon", [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
]);
const So = T("ArrowDownIcon", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const jo = T("ArrowUpToLineIcon", [
  ["path", { d: "M5 3h14", key: "7usisc" }],
  ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
  ["path", { d: "M12 7v14", key: "1akyts" }]
]);
const Uo = T("ArrowUpIcon", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const sn = T("BlocksIcon", [
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  [
    "path",
    {
      d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
      key: "1fpvtg"
    }
  ]
]);
const Nt = T("BoxIcon", [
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
const Lo = T("CheckCheckIcon", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const bn = T("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Yn = T("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const Qn = T("ChevronLeftIcon", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const gt = T("ChevronRightIcon", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const zo = T("CircleAlertIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
const bl = T("CircleCheckIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Io = T("CircleHelpIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const Eo = T("CloudUploadIcon", [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
]);
const Po = T("CloudIcon", [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
]);
const Ao = T("CodeXmlIcon", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
]);
const Ot = T("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const wn = T("DatabaseIcon", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
const kn = T("DownloadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const To = T("EarthIcon", [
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
const Do = T("EllipsisIcon", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
const rn = T("ExternalLinkIcon", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const No = T("EyeOffIcon", [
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
const _n = T("EyeIcon", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const el = T("FileJsonIcon", [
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
const tl = T("FolderOpenIcon", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Oo = T("Grid2x2Icon", [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
]);
const Ho = T("GroupIcon", [
  ["path", { d: "M3 7V5c0-1.1.9-2 2-2h2", key: "adw53z" }],
  ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2", key: "an4l38" }],
  ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2", key: "144t0e" }],
  ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2", key: "rtnfgi" }],
  ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1", key: "1eyiv7" }],
  ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1", key: "1qlmkx" }]
]);
const Ro = T("HandIcon", [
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
const dn = T("HistoryIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
const Bo = T("ImageIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
const qo = T("InfoIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
]);
const nl = T("KeyboardIcon", [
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
const Jo = T("LayersIcon", [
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
const ll = T("LayoutTemplateIcon", [
  ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
  ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
  ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
]);
const ol = T("LoaderCircleIcon", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Fo = T("LockOpenIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
]);
const al = T("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
const Go = T("LogInIcon", [
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
  ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
  ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }]
]);
const Wo = T("MagnetIcon", [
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
const il = T("Maximize2Icon", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const Ko = T("Minimize2Icon", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const sl = T("MonitorIcon", [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
]);
const Xo = T("MousePointer2Icon", [
  [
    "path",
    {
      d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
      key: "edeuup"
    }
  ]
]);
const Zo = T("MoveHorizontalIcon", [
  ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }]
]);
const Yo = T("MoveVerticalIcon", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m8 18 4 4 4-4", key: "bh5tu3" }],
  ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }]
]);
const Qo = T("PaintbrushIcon", [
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
const rl = T("PanelLeftIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
const _o = T("PanelRightIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const hn = T("PanelTopIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }]
]);
const dl = T("PauseIcon", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
const ea = T("PencilIcon", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Jt = T("PlayIcon", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
const We = T("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const ta = T("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
const na = T("RotateCcwIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const la = T("SaveIcon", [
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
const oa = T("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
const aa = T("Settings2Icon", [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const ia = T("ShapesIcon", [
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
const un = T("Share2Icon", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
const sa = T("ShieldCheckIcon", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const ra = T("SlidersHorizontalIcon", [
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
const ul = T("SparklesIcon", [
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
const ft = T("Trash2Icon", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const da = T("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const ua = T("UngroupIcon", [
  ["rect", { width: "8", height: "6", x: "5", y: "4", rx: "1", key: "nzclkv" }],
  ["rect", { width: "8", height: "6", x: "11", y: "14", rx: "1", key: "4tytwb" }]
]);
const jt = T("UploadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
const ma = T("VideoIcon", [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
]);
function pa(n = {}) {
  const N = cl({ storage: n.storage, registry: n.registry }), f = N.storage, y = N.registry, a = U(
    /** @type {AstraProject} */
    n.initialProject ? Ne(JSON.parse(JSON.stringify(n.initialProject)), { registry: y }) : Bt()
  ), b = U(
    /** @type {string[]} */
    []
  ), H = U(!1), I = U(!0), c = U(!1), x = U(
    /** @type {Record<string, string>} */
    {}
  ), J = U(
    /** @type {any[]} */
    []
  ), R = U(
    /** @type {any[]} */
    []
  ), A = U(
    /** @type {any[]} */
    []
  ), k = U("正在恢复项目"), $ = U(""), le = U(0), Y = U(0), D = co();
  let de, he, be = !1, ve = 0;
  const ee = (w, V = "更新画布") => typeof w == "string" && w.trim() ? w : V;
  function oe() {
    H.value && (k.value = "正在保存…", clearTimeout(de), de = setTimeout($e, 650));
  }
  const we = () => JSON.parse(JSON.stringify(qn(a.value))), ae = q(
    () => a.value.nodes.filter((w) => b.value.includes(w.id))
  ), Ee = q(() => ae.value.length === 1 ? ae.value[0] : null), ie = q(() => pn(ae.value));
  function X(w) {
    $.value = w, clearTimeout(he), he = setTimeout(() => $.value = "", 3200);
  }
  function te(w = "更新画布") {
    const V = D.record(a.value, ee(w));
    return V && (Y.value += 1), V;
  }
  function tt(w = "批量操作") {
    D.beginTransaction(ee(w, "批量操作")), Y.value += 1;
  }
  function Be(w) {
    const V = typeof w == "string" && w.trim() ? w : void 0, z = D.commitTransaction(a.value, V);
    return Y.value += 1, z && (n.onChange?.(we()), oe()), z;
  }
  function Pe() {
    D.cancelTransaction(), Y.value += 1;
  }
  function nt() {
    const w = D.undo();
    if (!w) return;
    Y.value += 1;
    const V = JSON.stringify(a.value.assets);
    a.value = w, V !== JSON.stringify(a.value.assets) && ue().catch(() => X("素材恢复失败，请重新打开项目")), b.value = b.value.filter(
      (z) => a.value.nodes.some((O) => O.id === z)
    );
  }
  function Me() {
    const w = D.redo();
    if (!w) return;
    Y.value += 1;
    const V = JSON.stringify(a.value.assets);
    a.value = w, V !== JSON.stringify(a.value.assets) && ue().catch(() => X("素材恢复失败，请重新打开项目")), b.value = b.value.filter(
      (z) => a.value.nodes.some((O) => O.id === z)
    );
  }
  async function ze() {
    let w = !1;
    try {
      if (n.initialProject)
        a.value = Ne(JSON.parse(JSON.stringify(n.initialProject)), {
          registry: y
        }), w = !0;
      else if (n.autoHydrate !== !1) {
        const W = await f.getActiveProjectId?.(), _ = W ? await f.getProject(W) : null;
        _ && (a.value = Ne(_, { registry: y }), w = !0);
      }
      const [V, z, O] = await Promise.all([
        f.listAssets().catch(() => []),
        f.listProjects().catch(() => []),
        f.listSnapshots(a.value.id).catch(() => [])
      ]);
      J.value = V, await ue(), R.value = [...z].sort((W, _) => (_.updatedAt || 0) - (W.updatedAt || 0)), A.value = O.filter((W) => W.projectId === a.value.id).sort((W, _) => (_.createdAt || 0) - (W.createdAt || 0)), k.value = w ? "已恢复上次设计" : "所有修改自动保存";
    } catch {
      X("本机存储不可用，请及时导出配置"), k.value = "存储不可用";
    }
    H.value = !0, te();
  }
  async function ue() {
    const w = ++ve, V = await f.resolveAssets(a.value.assets);
    if (be || w !== ve) {
      yt(V);
      return;
    }
    const z = x.value;
    x.value = V, yt(z);
  }
  async function $e() {
    if (H.value)
      try {
        const w = { ...we(), updatedAt: Date.now() };
        await f.saveProject(w), await f.setActiveProjectId?.(a.value.id), await n.onSave?.(w), k.value = "已保存到本机";
      } catch {
        k.value = "保存失败，请导出备份";
      }
  }
  Le(
    a,
    () => {
      le.value++, !(!H.value || D.inTransaction()) && (n.onChange?.(we()), oe());
    },
    { deep: !0 }
  );
  function ke(w, V = !1) {
    if (w.locked) return;
    const z = w.group ? a.value.nodes.filter((O) => O.group === w.group && !O.locked).map((O) => O.id) : [w.id];
    if (V) {
      const O = z.every((W) => b.value.includes(W));
      b.value = O ? b.value.filter((W) => !z.includes(W)) : [.../* @__PURE__ */ new Set([...b.value, ...z])];
    } else b.value.includes(w.id) || (b.value = z);
  }
  function Oe(w, V) {
    const z = vn(
      w,
      {
        x: V?.x ?? Math.round((a.value.width - 400) / 2),
        y: V?.y ?? Math.round((a.value.height - 300) / 2)
      },
      y
    );
    return w === "header" && (z.x = 0, z.y = 0, z.w = a.value.width), a.value.nodes.push(z), b.value = [z.id], te(), X("已添加" + z.name), z;
  }
  function Ke() {
    const w = b.value.filter(
      (V) => !a.value.nodes.find((z) => z.id === V)?.locked
    );
    a.value.nodes = a.value.nodes.filter((V) => !w.includes(V.id)), b.value = [], te();
  }
  function Xe() {
    if (!ae.value.length) return;
    const w = /* @__PURE__ */ new Map(), V = ae.value.map((z) => {
      const O = JSON.parse(JSON.stringify(z));
      return O.id = ct(), O.x += 24, O.y += 24, O.name += " 副本", O.group && (w.has(O.group) || w.set(O.group, ct()), O.group = w.get(O.group)), O;
    });
    a.value.nodes.push(...V), b.value = V.map((z) => z.id), te();
  }
  function He() {
    if (ae.value.length < 2) {
      X("选择两个或更多组件后可组合");
      return;
    }
    const w = ct();
    ae.value.forEach((V) => V.group = w), te(), X("已组合，双击组件可单独选择");
  }
  function Ze() {
    ae.value.forEach((w) => w.group = null), te();
  }
  function Ye(w) {
    const V = new Set(b.value), z = a.value.nodes;
    if (w === "front")
      a.value.nodes = [
        ...z.filter((O) => !V.has(O.id)),
        ...z.filter((O) => V.has(O.id))
      ];
    else if (w === "back")
      a.value.nodes = [
        ...z.filter((O) => V.has(O.id)),
        ...z.filter((O) => !V.has(O.id))
      ];
    else {
      const O = z.map((W, _) => V.has(W.id) ? _ : -1).filter((W) => W >= 0);
      w === "up" && O.reverse();
      for (const W of O) {
        const _ = w === "up" ? W + 1 : W - 1;
        _ >= 0 && _ < z.length && !V.has(z[_].id) && ([z[W], z[_]] = [z[_], z[W]]);
      }
    }
    te();
  }
  function Qe(w, V) {
    if (!w || !V || w === V) return;
    const z = [...a.value.nodes], O = z.findIndex((bt) => bt.id === w), W = z.findIndex((bt) => bt.id === V);
    if (O < 0 || W < 0) return;
    const [_] = z.splice(O, 1);
    z.splice(W, 0, _), a.value.nodes = z, te("调整图层顺序");
  }
  function Ae(w) {
    lo(
      ae.value.filter((V) => !V.locked),
      w,
      a.value
    ), te();
  }
  function lt(w) {
    if (ae.value.length < 3) {
      X("等间距排列需要选择至少三个组件");
      return;
    }
    no(
      ae.value.filter((V) => !V.locked),
      w
    ), te();
  }
  async function Re(w, V) {
    if (V !== le.value) throw Error("原稿已经更新，请基于最新画布重新生成");
    const z = Ne(JSON.parse(JSON.stringify(w)), { registry: y }), O = await f.resolveAssets(z.assets);
    if (await $e(), be || V !== le.value)
      throw yt(O), Error("准备应用期间原稿已更新，请保留手动修改后重试");
    te(), ve++;
    const W = x.value;
    return a.value = z, x.value = O, b.value = [], te(), yt(W), await $e(), k.value === "保存失败，请导出备份" && X("已应用，本机保存失败，请导出项目备份"), z;
  }
  async function S(w, { savePrevious: V = !0 } = {}) {
    V && await $e(), a.value = Ne(w, { registry: y }), b.value = [], D.reset(a.value, "切换项目"), Y.value += 1, await ue(), A.value = (await f.listSnapshots(a.value.id).catch(() => [])).filter((z) => z.projectId === a.value.id).sort((z, O) => (O.createdAt || 0) - (z.createdAt || 0)), V && await $e(), R.value = (await f.listProjects().catch(() => [])).sort(
      (z, O) => (O.updatedAt || 0) - (z.updatedAt || 0)
    );
  }
  async function u(w) {
    await S(Bt(w)), X("模板已创建，原项目已保存");
  }
  async function p(w) {
    const V = Ne(JSON.parse(JSON.stringify(w)), { registry: y });
    V.id = ct(), V.name = ((V.name || "未命名大屏") + " 副本").slice(0, 80), V.updatedAt = Date.now(), await f.saveProject(V), await S(V), X("已复制项目「" + V.name + "」");
  }
  async function e(w) {
    if (!w) return;
    await f.deleteProject(w);
    const V = await f.listSnapshots(w).catch(() => []);
    for (const O of V)
      O.projectId === w && await f.deleteSnapshot(O.id);
    const z = (await f.listProjects().catch(() => [])).filter((O) => O.id !== w).sort((O, W) => (W.updatedAt || 0) - (O.updatedAt || 0));
    if (a.value.id === w) {
      const O = Ne(z.length ? z[0] : Bt("blank"), {
        registry: y
      });
      a.value = O, b.value = [], D.reset(a.value, "切换项目"), Y.value += 1, await ue(), A.value = (await f.listSnapshots(a.value.id).catch(() => [])).filter((W) => W.projectId === a.value.id).sort((W, _) => (_.createdAt || 0) - (W.createdAt || 0)), await $e(), R.value = (await f.listProjects().catch(() => [])).sort(
        (W, _) => (_.updatedAt || 0) - (W.updatedAt || 0)
      );
    } else
      R.value = z;
    X("已删除本地项目");
  }
  async function t(w) {
    const V = typeof w == "string" ? w.trim().slice(0, 60) : "", z = {
      id: ct(),
      projectId: a.value.id,
      name: V || "设计快照 " + (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      createdAt: Date.now(),
      project: we()
    };
    return await f.saveSnapshot(z), A.value.unshift(z), X("快照已保存到本机"), z;
  }
  async function E(w, V) {
    const z = String(V || "").trim().slice(0, 60);
    if (!z) {
      X("快照名称不能为空");
      return;
    }
    const O = A.value.find((_) => _.id === w);
    if (!O) return;
    const W = { ...JSON.parse(JSON.stringify(qn(O))), name: z };
    await f.saveSnapshot(W), O.name = z, X("快照已重命名");
  }
  async function P(w) {
    await f.deleteSnapshot(w), A.value = A.value.filter((V) => V.id !== w), X("快照已删除");
  }
  async function Z(w) {
    if (w?.id) {
      if (!a.value.assets.some((V) => V.id === w.id)) {
        const { blob: V, ...z } = w;
        a.value.assets.push(z);
      }
      a.value.background.assetId = w.id, await ue(), te("设置画布背景"), X("已设为画布背景，支持撤销");
    }
  }
  function B() {
    !a.value.background.assetId && !a.value.background.image || (a.value.background.assetId = "", a.value.background.image = "", te("清除画布背景"), X("已清除画布背景图"));
  }
  async function Q(w) {
    a.value = Ne(w.project, { registry: y }), b.value = [], te(), await ue(), X("已恢复快照，可撤销");
  }
  async function pe(w) {
    const V = [];
    for (const z of w) {
      const O = await f.uploadAsset(z);
      J.value.unshift(O), V.push(O);
      const { blob: W, ..._ } = O;
      a.value.assets.push(_);
    }
    return await ue(), te(), X("素材已加入本机素材库"), V;
  }
  async function Se(w) {
    if (!a.value.assets.some((V) => V.id === w.id)) {
      const { blob: V, ...z } = w;
      a.value.assets.push(z), await ue();
    }
  }
  function ot(w) {
    if (!a.value.assets.some((V) => V.id === w.id)) {
      const { blob: V, ...z } = w;
      a.value.assets.push(z), ue();
    }
    if (w.type === "model") {
      const V = Oe("model");
      V.name = w.name, V.props.assetId = "", V.props.url = "", V.props.poi = [], V.props.camera = [14, 10, 16], V.props.target = [0, 2.5, 0], V.props.sceneObjects = [
        to("glb", {
          name: w.name,
          assetId: w.id,
          position: [0, 0, 0],
          fitSize: 8
        })
      ];
    } else {
      const V = Oe(
        w.type === "video" ? "video" : w.type === "svg" ? "svg" : "image"
      );
      V.props.assetId = w.id, V.name = w.name;
    }
    te();
  }
  async function je(w) {
    if (a.value.nodes.some(
      (V) => V.props.assetId === w.id || V.props.sceneObjects?.some((z) => z.assetId === w.id)
    ) || a.value.background.assetId === w.id) {
      X("素材正在当前大屏中使用，请先解除引用");
      return;
    }
    await f.deleteAsset(w.id), J.value = J.value.filter((V) => V.id !== w.id), a.value.assets = a.value.assets.filter((V) => V.id !== w.id), await ue(), te();
  }
  return Vn(() => {
    be = !0, clearTimeout(de), clearTimeout(he), yt(x.value);
  }), ze(), {
    project: a,
    revision: le,
    commitAgentDraft: Re,
    selectedIds: b,
    selected: ae,
    selection: Ee,
    selectionBounds: ie,
    ready: H,
    playing: I,
    preview: c,
    assetUrls: x,
    libraryAssets: J,
    projects: R,
    snapshots: A,
    saveStatus: k,
    toast: $,
    notify: X,
    record: te,
    beginTransaction: tt,
    commitTransaction: Be,
    cancelTransaction: Pe,
    inTransaction: q(() => (Y.value, D.inTransaction())),
    undo: nt,
    redo: Me,
    canUndo: q(() => (Y.value, D.canUndo())),
    canRedo: q(() => (Y.value, D.canRedo())),
    historySize: q(() => (Y.value, D.size())),
    historyBytes: q(() => (Y.value, D.totalBytes())),
    historyLabel: q(() => (Y.value, D.currentLabel())),
    select: ke,
    add: Oe,
    remove: Ke,
    duplicate: Xe,
    group: He,
    ungroup: Ze,
    reorder: Ye,
    moveLayer: Qe,
    align: Ae,
    distribute: lt,
    applyTemplate: u,
    setProject: S,
    duplicateProject: p,
    deleteProject: e,
    snapshot: t,
    renameSnapshot: E,
    deleteSnapshot: P,
    setBackgroundAsset: Z,
    clearBackgroundImage: B,
    restoreSnapshot: Q,
    addAssets: pe,
    includeAsset: Se,
    useAsset: ot,
    deleteAsset: je,
    save: $e,
    raw: we
  };
}
async function va(n) {
  const N = new Uint8Array(await n.arrayBuffer()), f = new DataView(N.buffer), y = new TextDecoder(), a = /* @__PURE__ */ new Map();
  if (N.length > 160 * 1024 * 1024) throw Error("项目包最大 160 MB");
  let b = 0;
  for (; b + 30 <= N.length && f.getUint32(b, !0) === 67324752; ) {
    const I = f.getUint16(b + 8, !0), c = f.getUint32(b + 18, !0), x = f.getUint16(b + 26, !0), J = f.getUint16(b + 28, !0), R = y.decode(N.slice(b + 30, b + 30 + x)), A = b + 30 + x + J;
    if (I !== 0) throw Error("请使用 Astra Studio 导出的原始项目包");
    if (c > 50 * 1024 * 1024 || A + c > N.length || a.size > 501)
      throw Error("项目包数据不完整或过大");
    a.set(R, N.slice(A, A + c)), b = A + c;
  }
  if (!a.has("screen.astra.json")) throw Error("项目包内缺少 screen.astra.json");
  const H = Ne(JSON.parse(y.decode(a.get("screen.astra.json"))));
  for (const I of H.assets) {
    const c = [...a.entries()].find(([x]) => x.startsWith("assets/" + I.id + "-"));
    if (c) {
      let x = new Blob([c[1]], { type: I.mime });
      I.type === "svg" && (x = new Blob([oo(await x.text())], { type: "image/svg+xml" })), await fl("assets", { ...I, cloud: !1, url: "", blob: x }), I.cloud = !1, I.url = "";
    }
  }
  return H;
}
const ya = `<script setup>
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
`, ca = `export const WIDTH = 1600;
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
`, fa = `import { pathData, mirrored } from './geometry.js';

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
`, ga = `// One catalogue drives the picker, renderer, config validation and exports.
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
function wl(n, N = null) {
  const f = JSON.stringify(n, null, 2).replaceAll("<", "\\u003c"), y = `<script>
${N ? `import headerBackground from './${N}';
` : ""}const defaultConfig = ${f};
${N ? `defaultConfig.background.url = headerBackground;
` : ""}<\/script>
`, a = (H) => H.replace(/^export\s+/gm, ""), b = a(
    fa.replace(
      /^import\s*\{[^}]*\}\s*from\s*['"]\.\/geometry\.js['"];?/m,
      () => a(ca)
    )
  );
  return y + ya.replace(
    /^import\s*\{\s*sitePath\s*\}\s*from\s*['"]\.\.\/paths\.js['"];?/m,
    "const sitePath = (value) => value;"
  ).replace(
    /^import\s*\{\s*trimLinePaths\s*\}\s*from\s*['"]\.\/pathTrimming(?:\.js)?['"];?/m,
    () => b
  ).replace(
    /^import\s*\{[^}]*\}\s*from\s*['"]\.\/lineEffects(?:\.js)?['"];?/m,
    () => a(ga)
  ).replace(
    /config\s*:\s*\{\s*type\s*:\s*Object\s*,\s*required\s*:\s*true\s*,?\s*\}/,
    "config: { type: Object, default: () => defaultConfig }"
  );
}
function xn(n, N) {
  const f = URL.createObjectURL(n), y = document.createElement("a");
  y.href = f, y.download = N, y.click(), setTimeout(() => URL.revokeObjectURL(f), 3e4);
}
const ml = new TextEncoder();
function ba(n) {
  let N = 4294967295;
  for (const f of n) {
    N ^= f;
    for (let y = 0; y < 8; y++) N = N >>> 1 ^ (N & 1 ? 3988292384 : 0);
  }
  return (N ^ 4294967295) >>> 0;
}
function kl(n) {
  const N = [], f = [];
  let y = 0, a = 0;
  for (const I of n) {
    const c = ml.encode(I.name), x = typeof I.content == "string" ? ml.encode(I.content) : I.content, J = ba(x), R = new Uint8Array(30 + c.length), A = new DataView(R.buffer);
    A.setUint32(0, 67324752, !0), A.setUint16(4, 20, !0), A.setUint16(6, 2048, !0), A.setUint32(14, J, !0), A.setUint32(18, x.length, !0), A.setUint32(22, x.length, !0), A.setUint16(26, c.length, !0), R.set(c, 30), N.push(R, x);
    const k = new Uint8Array(46 + c.length), $ = new DataView(k.buffer);
    $.setUint32(0, 33639248, !0), $.setUint16(4, 20, !0), $.setUint16(6, 20, !0), $.setUint16(8, 2048, !0), $.setUint32(16, J, !0), $.setUint32(20, x.length, !0), $.setUint32(24, x.length, !0), $.setUint16(28, c.length, !0), $.setUint32(42, y, !0), k.set(c, 46), f.push(k), a += k.length, y += R.length + x.length;
  }
  const b = new Uint8Array(22), H = new DataView(b.buffer);
  return H.setUint32(0, 101010256, !0), H.setUint16(8, n.length, !0), H.setUint16(10, n.length, !0), H.setUint32(12, a, !0), H.setUint32(16, y, !0), new Blob([...N, ...f, b], { type: "application/zip" });
}
async function hl(n) {
  const N = await fetch(Ue(n.background.url));
  if (!N.ok) throw Error("背景素材未能加载，请检查网络后重试");
  const f = await N.blob(), y = new Uint8Array(await f.arrayBuffer()), a = f.type === "image/jpeg" ? "jpg" : f.type === "image/webp" ? "webp" : "png";
  return { bytes: y, ext: a, blob: f };
}
async function o1(n) {
  const N = await hl(n), f = "header-background." + N.ext;
  return kl([
    {
      name: "DashboardHeader.vue",
      content: wl(
        { ...n, background: { ...n.background, url: f } },
        f
      )
    },
    { name: f, content: N.bytes },
    { name: "header.config.json", content: JSON.stringify(n, null, 2) },
    {
      name: "README.md",
      content: `# Dashboard Header

Vue 3.5+。将 DashboardHeader.vue 和 header-background.` + N.ext + ` 放到同一目录。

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
async function a1(n) {
  const { blob: N } = await hl(n), f = await new Promise((y, a) => {
    const b = new FileReader();
    b.onload = () => y(b.result), b.onerror = a, b.readAsDataURL(N);
  });
  return wl({ ...n, background: { ...n.background, url: f } });
}
const wa = { class: "aw-editor-region" }, ka = { class: "aw-ruler-h" }, ha = { class: "aw-ruler-v" }, xa = { class: "aw-selection-label" }, Ca = ["aria-label", "onPointerdown"], Va = { class: "aw-canvas-floating" }, $a = {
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
  setup(n, { expose: N, emit: f }) {
    const y = n, a = f, b = U(), H = U(), I = U({ width: 0, height: 0 }), c = U(0.4), x = U(1), J = U([]), R = U([]), A = U(null), k = U(!1), $ = U(!1), le = U(!1);
    let Y, D = null, de, he, be = null, ve = !1;
    function ee() {
      try {
        window.getSelection?.()?.removeAllRanges?.();
      } catch {
      }
    }
    function oe(S) {
      typeof document < "u" && document.body?.classList?.toggle("aw-canvas-dragging", !!S);
    }
    function we(S) {
      ve || (ve = !0, a("transaction-start", S));
    }
    function ae() {
      return ve ? (ve = !1, a("transaction-end"), !0) : !1;
    }
    function Ee() {
      ve && (ve = !1, a("transaction-cancel"));
    }
    const ie = q(
      () => y.project.nodes.filter((S) => y.selectedIds.includes(S.id) && S.visible)
    ), X = q(() => pn(ie.value)), te = q(
      () => Array.from({ length: Math.ceil(y.project.width / 100) + 1 }, (S, u) => u * 100)
    ), tt = q(
      () => Array.from({ length: Math.ceil(y.project.height / 100) + 1 }, (S, u) => u * 100)
    ), Be = q(
      () => Math.max(44, (I.value.width - y.project.width * c.value) / 2)
    ), Pe = q(
      () => Math.max(48, (I.value.height - y.project.height * c.value) / 2)
    ), nt = q(() => {
      const S = 1 / Math.max(0.06, c.value), u = c.value < 0.35 ? 50 : 20;
      return {
        "--grid-major-w": Math.max(1, +(1.25 * S).toFixed(2)) + "px",
        "--grid-minor-w": Math.max(1, +(0.9 * S).toFixed(2)) + "px",
        backgroundSize: `100px 100px, 100px 100px, ${u}px ${u}px, ${u}px ${u}px`
      };
    });
    function Me() {
      if (!b.value) return;
      const S = b.value.getBoundingClientRect();
      I.value = { width: b.value.clientWidth, height: b.value.clientHeight }, c.value = Math.max(
        0.06,
        Math.min((S.width - 88) / y.project.width, (S.height - 100) / y.project.height)
      ) * x.value;
    }
    function ze(S) {
      const u = H.value.getBoundingClientRect();
      return { x: (S.clientX - u.left) / c.value, y: (S.clientY - u.top) / c.value };
    }
    function ue(S) {
      return S.button === 1 || k.value || $.value ? (S.preventDefault(), ee(), oe(!0), D = {
        kind: "pan",
        x: S.clientX,
        y: S.clientY,
        left: b.value.scrollLeft,
        top: b.value.scrollTop
      }, le.value = !0, b.value.setPointerCapture(S.pointerId), !0) : !1;
    }
    function $e(S, u) {
      ue(u) || u.button !== 0 || y.readonly || (u.stopPropagation(), !S.locked && (ee(), be = u.pointerId, a("select", S, u.shiftKey || u.metaKey || u.ctrlKey), Mt(() => {
        if (be !== u.pointerId) return;
        be = null;
        const p = y.project.nodes.filter((t) => y.selectedIds.includes(t.id) && !t.locked), e = pn(p);
        if (e) {
          D = {
            kind: "move",
            point: ze(u),
            box: { ...e },
            original: p.map((t) => ({ id: t.id, x: t.x, y: t.y, w: t.w, h: t.h }))
          }, we("移动组件"), oe(!0);
          try {
            b.value?.setPointerCapture(u.pointerId);
          } catch {
          }
        }
      })));
    }
    function ke(S) {
      if (ue(S) || S.button !== 0 || y.readonly || S.target.closest(".aw-screen-widget,.aw-selection")) return;
      ee(), oe(!0);
      const u = ze(S);
      D = { kind: "marquee", point: u, extend: S.shiftKey, previous: [...y.selectedIds] }, S.shiftKey || a("selection", []), A.value = { x: u.x, y: u.y, w: 0, h: 0 }, b.value.setPointerCapture(S.pointerId);
    }
    function Oe(S, u) {
      y.readonly || (S.preventDefault(), S.stopPropagation(), X.value && (ee(), oe(!0), D = {
        kind: "resize",
        handle: u,
        point: ze(S),
        box: { ...X.value },
        original: ie.value.filter((p) => !p.locked).map((p) => ({ id: p.id, x: p.x, y: p.y, w: p.w, h: p.h }))
      }, we("缩放组件"), b.value.setPointerCapture(S.pointerId)));
    }
    function Ke(S) {
      if (y.readonly || ie.value.length !== 1) return;
      const u = ie.value[0];
      if (u.locked) return;
      S.preventDefault(), S.stopPropagation(), ee(), oe(!0);
      const p = u.x + u.w / 2, e = u.y + u.h / 2, t = ze(S);
      D = {
        kind: "rotate",
        nodeId: u.id,
        cx: p,
        cy: e,
        startAngle: Math.atan2(t.y - e, t.x - p),
        initialRotation: Number(u.rotation || 0)
      }, we("旋转组件"), b.value.setPointerCapture(S.pointerId);
    }
    function Xe(S) {
      if (y.readonly) return;
      const u = S.target.closest?.("[data-node-id]");
      if (u) {
        const p = u.getAttribute("data-node-id"), e = y.project.nodes.find((t) => t.id === p);
        e && !y.selectedIds.includes(p) && !e.locked && a("selection", [p]);
      }
      a("context-menu", { x: S.clientX, y: S.clientY, hasTarget: !!u });
    }
    function He(S) {
      if (!D) return;
      if (D.kind === "pan") {
        b.value.scrollLeft = D.left - (S.clientX - D.x), b.value.scrollTop = D.top - (S.clientY - D.y);
        return;
      }
      const u = ze(S), p = u.x - (D.point?.x ?? 0), e = u.y - (D.point?.y ?? 0);
      if (D.kind === "rotate") {
        const P = y.project.nodes.find((Q) => Q.id === D.nodeId);
        if (!P) return;
        const Z = (Math.atan2(u.y - D.cy, u.x - D.cx) - D.startAngle) * 180 / Math.PI;
        let B = D.initialRotation + Z;
        for (B = S.shiftKey ? Math.round(B / 15) * 15 : Math.round(B); B > 180; ) B -= 360;
        for (; B < -180; ) B += 360;
        P.rotation = B;
        return;
      }
      if (D.kind === "marquee") {
        A.value = {
          x: Math.min(u.x, D.point.x),
          y: Math.min(u.y, D.point.y),
          w: Math.abs(p),
          h: Math.abs(e)
        };
        return;
      }
      const t = D.original, E = y.project.nodes.filter((P) => t.some((Z) => Z.id === P.id));
      if (D.kind === "move") {
        R.value = [];
        let P = D.box.x + p, Z = D.box.y + e;
        if (y.project.snap && !S.altKey) {
          const B = ao(
            { ...D.box, x: P, y: Z },
            y.project.nodes.filter((Q) => !t.some((pe) => pe.id === Q.id)),
            y.project.width,
            y.project.height,
            y.project.grid,
            8 / c.value
          );
          P = B.x, Z = B.y, J.value = B.guides;
        } else J.value = [];
        for (const B of E) {
          const Q = t.find((pe) => pe.id === B.id);
          B.x = Math.round(Q.x + P - D.box.x), B.y = Math.round(Q.y + Z - D.box.y);
        }
      }
      if (D.kind === "resize") {
        const P = D.box, Z = D.handle;
        let B = P.x, Q = P.y, pe = P.w, Se = P.h;
        if (Z.includes("e") && (pe = Math.max(24, P.w + p)), Z.includes("s") && (Se = Math.max(24, P.h + e)), Z.includes("w") && (pe = Math.max(24, P.w - p), B = P.x + P.w - pe), Z.includes("n") && (Se = Math.max(24, P.h - e), Q = P.y + P.h - Se), S.shiftKey) {
          const je = P.w / P.h;
          Math.abs(p) > Math.abs(e) ? Se = pe / je : pe = Se * je, Z.includes("w") && (B = P.x + P.w - pe), Z.includes("n") && (Q = P.y + P.h - Se);
        }
        if (y.project.snap && !S.altKey) {
          const je = y.project.nodes.filter((V) => !t.some((z) => z.id === V.id)), w = io(
            { x: B, y: Q, w: pe, h: Se },
            Z,
            je,
            y.project.width,
            y.project.height,
            {
              threshold: 8 / c.value,
              minSize: 24,
              keepAspect: !!S.shiftKey,
              aspectRatio: P.w / Math.max(1, P.h)
            }
          );
          B = w.x, Q = w.y, pe = w.w, Se = w.h, J.value = w.guides, R.value = w.sizeGuides;
        } else
          J.value = [], R.value = [];
        const ot = t.map((je) => ({ ...je }));
        so(ot, P, { x: B, y: Q, w: pe, h: Se });
        for (const je of E) {
          const w = ot.find((V) => V.id === je.id);
          Object.assign(je, {
            x: Math.round(w.x),
            y: Math.round(w.y),
            w: Math.round(w.w),
            h: Math.round(w.h)
          });
        }
      }
    }
    function Ze(S) {
      D && (he = { clientX: S.clientX, clientY: S.clientY, altKey: S.altKey, shiftKey: S.shiftKey }, de || (de = requestAnimationFrame(() => {
        de = null, He(he);
      })));
    }
    function Ye(S) {
      if (be = null, oe(!1), !!D) {
        if (de && (cancelAnimationFrame(de), de = null, He(he)), D.kind === "marquee") {
          const u = A.value, p = y.project.nodes.filter(
            (e) => e.visible && !e.locked && e.x < u.x + u.w && e.x + e.w > u.x && e.y < u.y + u.h && e.y + e.h > u.y
          ).map((e) => e.id);
          a("selection", D.extend ? [.../* @__PURE__ */ new Set([...D.previous, ...p])] : p);
        } else D.kind !== "pan" && (ae() || a("record"));
        D = null, J.value = [], R.value = [], A.value = null, le.value = !1, b.value?.hasPointerCapture(S.pointerId) && b.value.releasePointerCapture(S.pointerId);
      }
    }
    function Qe(S) {
      (S.ctrlKey || S.metaKey) && (S.preventDefault(), x.value = Math.min(4, Math.max(0.25, x.value * (S.deltaY > 0 ? 0.93 : 1.07))), Me());
    }
    function Ae(S) {
      /INPUT|TEXTAREA|SELECT/.test(S.target.tagName) || S.target.isContentEditable || S.code === "Space" && (S.preventDefault(), k.value = S.type === "keydown");
    }
    function lt(S) {
      if (S.preventDefault(), y.readonly) return;
      const u = S.dataTransfer.getData("astra/component");
      if (u) {
        const p = ze(S);
        a("add", u, p);
      }
    }
    pl(() => {
      Y = new ResizeObserver(Me), Y.observe(b.value), b.value.addEventListener("wheel", Qe, { passive: !1 }), window.addEventListener("keydown", Ae), window.addEventListener("keyup", Ae), Me();
    }), Le(
      () => [y.project.width, y.project.height],
      () => {
        x.value = 1, Me();
      }
    ), Vn(() => {
      be = null, oe(!1), Ee(), cancelAnimationFrame(de), Y?.disconnect(), b.value?.removeEventListener("wheel", Qe), window.removeEventListener("keydown", Ae), window.removeEventListener("keyup", Ae);
    });
    function Re(S) {
      x.value = Math.max(0.25, Math.min(4, x.value + S)), Me();
    }
    return N({
      fit() {
        x.value = 1, Me();
      },
      changeZoom: Re,
      hand: $
    }), (S, u) => (r(), m("div", wa, [
      u[9] || (u[9] = l("div", {
        class: "aw-ruler-corner",
        "aria-hidden": "true"
      }, "px", -1)),
      l("div", ka, [
        (r(!0), m(L, null, G(te.value, (p) => (r(), m("span", {
          key: p,
          style: Ve({ left: Be.value + p * c.value + "px" })
        }, C(p), 5))), 128))
      ]),
      l("div", ha, [
        (r(!0), m(L, null, G(tt.value, (p) => (r(), m("span", {
          key: p,
          style: Ve({ top: Pe.value + p * c.value + "px" })
        }, C(p), 5))), 128))
      ]),
      l("div", {
        ref_key: "viewport",
        ref: b,
        class: re(["aw-canvas-viewport", { panning: k.value || $.value || le.value }]),
        onPointerdown: ke,
        onPointermove: Ze,
        onPointerup: Ye,
        onPointercancel: Ye,
        onSelectstart: u[2] || (u[2] = ge(() => {
        }, ["prevent"])),
        onDragover: u[3] || (u[3] = ge(() => {
        }, ["prevent"])),
        onDrop: lt
      }, [
        l("div", {
          class: "aw-canvas-space",
          style: Ve({
            width: Math.max(n.project.width * c.value + 88, 100) + "px",
            height: Math.max(n.project.height * c.value + 100, 100) + "px"
          })
        }, [
          l("div", {
            ref_key: "stage",
            ref: H,
            class: "aw-stage",
            style: Ve({
              width: n.project.width + "px",
              height: n.project.height + "px",
              left: Be.value + "px",
              top: Pe.value + "px",
              transform: `scale(${c.value})`
            }),
            onContextmenu: ge(Xe, ["prevent"])
          }, [
            d(Xl, {
              project: n.project,
              playing: n.playing,
              assets: n.assets,
              "selected-ids": n.selectedIds,
              interactive: !1,
              onNodeDown: $e,
              onNodeDoubleClick: u[1] || (u[1] = (p, e) => {
                e.stopPropagation(), n.readonly || a("selection", [p.id]);
              })
            }, {
              default: mn(() => [
                n.project.grid ? (r(), m("div", {
                  key: 0,
                  class: "aw-editor-grid",
                  style: Ve(nt.value)
                }, null, 4)) : h("", !0),
                (r(!0), m(L, null, G(J.value, (p, e) => (r(), m("div", {
                  key: e,
                  class: re(["aw-alignment-guide", p.axis]),
                  style: Ve(p.axis === "x" ? { left: p.position + "px" } : { top: p.position + "px" })
                }, null, 6))), 128)),
                (r(!0), m(L, null, G(R.value, (p, e) => (r(), m("div", {
                  key: "sg-" + e,
                  class: re(["aw-size-guide", [p.axis, p.source]]),
                  style: Ve({
                    left: p.x + "px",
                    top: p.y + "px",
                    width: p.axis === "w" ? p.length + "px" : void 0,
                    height: p.axis === "h" ? p.length + "px" : void 0,
                    "--handle-scale": 1 / c.value
                  })
                }, [
                  l("span", null, C(p.axis === "w" ? "等宽 " : "等高 ") + C(p.value), 1)
                ], 6))), 128)),
                X.value ? (r(), m("div", {
                  key: 1,
                  class: "aw-selection",
                  style: Ve({
                    left: X.value.x + "px",
                    top: X.value.y + "px",
                    width: X.value.w + "px",
                    height: X.value.h + "px",
                    "--handle-scale": 1 / c.value
                  })
                }, [
                  l("span", xa, [
                    M(C(ie.value.length > 1 ? ie.value.length + " 个组件" : ie.value[0]?.name) + " ", 1),
                    l("i", null, C(Math.round(X.value.w)) + " × " + C(Math.round(X.value.h)), 1)
                  ]),
                  ie.value.length === 1 && !ie.value[0]?.locked ? (r(), m("button", {
                    key: 0,
                    class: "aw-rotate-handle",
                    "aria-label": "旋转组件",
                    title: "拖动旋转（按住 Shift 按 15° 步进）",
                    onPointerdown: u[0] || (u[0] = (p) => Ke(p))
                  }, null, 32)) : h("", !0),
                  (r(), m(L, null, G(["nw", "n", "ne", "e", "se", "s", "sw", "w"], (p) => l("button", {
                    key: p,
                    class: re(["aw-resize-handle", p]),
                    "aria-label": "从" + p + "方向缩放",
                    onPointerdown: (e) => Oe(e, p)
                  }, null, 42, Ca)), 64))
                ], 4)) : h("", !0),
                A.value ? (r(), m("div", {
                  key: 2,
                  class: "aw-marquee",
                  style: Ve({
                    left: A.value.x + "px",
                    top: A.value.y + "px",
                    width: A.value.w + "px",
                    height: A.value.h + "px"
                  })
                }, null, 4)) : h("", !0)
              ]),
              _: 1
            }, 8, ["project", "playing", "assets", "selected-ids"])
          ], 36)
        ], 4)
      ], 34),
      l("div", Va, [
        l("span", null, [
          u[8] || (u[8] = l("i", null, null, -1)),
          M(C(n.project.width) + " × " + C(n.project.height), 1)
        ]),
        l("div", null, [
          l("button", {
            "aria-label": "缩小画布",
            onClick: u[4] || (u[4] = (p) => Re(-0.25))
          }, "−"),
          l("button", {
            class: "zoom-value",
            onClick: u[5] || (u[5] = (p) => {
              x.value = 1, Me();
            })
          }, C(Math.round(c.value * 100)) + "%", 1),
          l("button", {
            "aria-label": "放大画布",
            onClick: u[6] || (u[6] = (p) => Re(0.25))
          }, "+")
        ]),
        l("button", {
          "aria-label": "适应画布",
          onClick: u[7] || (u[7] = (p) => {
            x.value = 1, Me();
          })
        }, " ⌖ ")
      ]),
      u[10] || (u[10] = l("div", { class: "aw-canvas-hint" }, [
        M(" 拖拽组件开始设计 "),
        l("span", null, "·"),
        M(" Shift 多选 "),
        l("span", null, "·"),
        M(" Space 拖动画布 ")
      ], -1))
    ]));
  }
};
function Ut(n) {
  const N = String(n ?? "").trim();
  if (!N || !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(N)) return null;
  const f = Number(N);
  return Number.isFinite(f) ? f : null;
}
function Cn(n) {
  return n == null ? "" : String(n);
}
function Ma(n, { min: N, max: f } = {}) {
  const y = Ut(n);
  return y === null || Number.isFinite(N) && y < N || Number.isFinite(f) && y > f ? null : y;
}
function Sa(n, N, { min: f, max: y } = {}) {
  let a = Ut(n) ?? Ut(N) ?? (Number.isFinite(f) ? f : 0);
  return Number.isFinite(f) && (a = Math.max(f, a)), Number.isFinite(y) && (a = Math.min(y, a)), a;
}
function ja(n, N, f) {
  return f && Ut(n) === Ut(N) ? n : Cn(N);
}
const Ua = ["checked", "aria-label"], La = ["value", "aria-label"], za = ["value"], Ia = {
  key: 2,
  class: "aw-range-control"
}, Ea = ["value", "min", "max", "step", "aria-label"], Pa = {
  key: 3,
  class: "aw-color-control"
}, Aa = ["value", "aria-label"], Ta = ["value", "aria-label"], Da = {
  key: 4,
  class: "aw-input-unit"
}, Na = ["type", "value", "min", "max", "step", "aria-label"], Oa = { key: 0 }, g = {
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
  setup(n, { emit: N }) {
    const f = n, y = N;
    function a(A) {
      let k = f.type === "toggle" ? A.target.checked : f.type === "number" || f.type === "range" ? Number(A.target.value) : A.target.value;
      if (typeof k == "number") {
        if (!Number.isFinite(k)) return;
        f.min !== void 0 && (k = Math.max(f.min, k)), f.max !== void 0 && (k = Math.min(f.max, k));
      }
      y("update:modelValue", k);
    }
    const b = U(Cn(f.modelValue));
    let H = !1, I = !1;
    Le(
      () => f.modelValue,
      (A) => {
        b.value = ja(b.value, A, H);
      }
    );
    function c(A) {
      f.type === "number" && (H = !0, I = !1, b.value = A.target.value);
    }
    function x(A) {
      b.value = A.target.value, I = !0;
      const k = Ma(b.value, f);
      k !== null && y("update:modelValue", k);
    }
    function J() {
      const A = Sa(b.value, f.modelValue, f);
      b.value = Cn(A), I = !1, A !== f.modelValue && y("update:modelValue", A), y("commit");
    }
    function R() {
      f.type === "number" && (I && J(), H = !1);
    }
    return (A, k) => (r(), m("label", {
      class: re(["aw-control", ["control-" + n.type]])
    }, [
      l("span", null, C(n.label), 1),
      n.type === "toggle" ? (r(), m(L, { key: 0 }, [
        l("input", {
          type: "checkbox",
          checked: n.modelValue,
          "aria-label": n.label,
          onChange: k[0] || (k[0] = ($) => {
            a($), y("commit");
          })
        }, null, 40, Ua),
        k[7] || (k[7] = l("i", null, null, -1))
      ], 64)) : n.type === "select" ? (r(), m("select", {
        key: 1,
        value: n.modelValue,
        "aria-label": n.label,
        onChange: k[1] || (k[1] = ($) => {
          a($), y("commit");
        })
      }, [
        (r(!0), m(L, null, G(n.options, ($) => (r(), m("option", {
          key: $.id ?? $,
          value: $.id ?? $
        }, C($.name ?? $), 9, za))), 128))
      ], 40, La)) : n.type === "range" ? (r(), m("div", Ia, [
        l("input", {
          type: "range",
          value: n.modelValue,
          min: n.min,
          max: n.max,
          step: n.step,
          "aria-label": n.label,
          onInput: a,
          onChange: k[2] || (k[2] = ($) => y("commit"))
        }, null, 40, Ea),
        l("span", null, C(Number(n.modelValue).toFixed(n.step < 1 ? n.step < 0.1 ? 2 : 1 : 0)) + C(n.unit), 1)
      ])) : n.type === "color" ? (r(), m("div", Pa, [
        l("input", {
          type: "color",
          value: n.modelValue,
          "aria-label": n.label,
          onInput: a,
          onChange: k[3] || (k[3] = ($) => y("commit"))
        }, null, 40, Aa),
        l("input", {
          value: n.modelValue,
          "aria-label": n.label + " HEX",
          maxlength: "7",
          onChange: k[4] || (k[4] = ($) => /^#[0-9a-f]{6}$/i.test($.target.value) ? (y("update:modelValue", $.target.value), y("commit")) : $.target.value = n.modelValue)
        }, null, 40, Ta)
      ])) : (r(), m("div", Da, [
        l("input", {
          type: n.type,
          value: n.type === "number" ? b.value : n.modelValue,
          min: n.min,
          max: n.max,
          step: n.step,
          "aria-label": n.label,
          onFocus: c,
          onInput: k[5] || (k[5] = ($) => n.type === "number" ? x($) : a($)),
          onChange: k[6] || (k[6] = ($) => n.type === "number" ? J() : y("commit")),
          onBlur: R
        }, null, 40, Na),
        n.unit ? (r(), m("small", Oa, C(n.unit), 1)) : h("", !0)
      ]))
    ], 2));
  }
}, Ha = { class: "ha-text" }, Ra = ["value"], Ba = { class: "ha-text" }, qa = ["value"], Ja = { class: "ha-colors" }, Fa = ["value", "aria-label", "onInput"], Ga = ["value", "aria-label", "onChange"], Wa = ["open"], Ka = { class: "ha-row" }, Xa = ["value"], Za = ["value"], Ya = { class: "ha-row" }, Qa = ["value"], _a = ["value"], ei = { class: "ha-number" }, ti = ["value", "aria-label", "min", "max", "step", "onInput"], ni = { class: "ha-row ha-toggle" }, li = ["checked"], oi = {
  key: 0,
  class: "ha-row"
}, ai = ["value"], ii = { class: "ha-row" }, si = { class: "ha-range" }, ri = ["value"], di = { class: "ha-row" }, ui = ["value"], mi = { class: "ha-row" }, pi = { class: "ha-number" }, vi = ["value"], yi = { class: "ha-row" }, ci = ["value"], fi = {
  __name: "HeaderAppearance",
  props: { config: Object, compact: Boolean },
  emits: ["patch", "commit"],
  setup(n, { emit: N }) {
    const f = N;
    function y(I, c) {
      f("patch", { [I]: c });
    }
    const a = [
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
    function H(I, c, x, J) {
      const R = Number(I.target.value);
      Number.isFinite(R) && y(c, Math.max(x, Math.min(J, R)));
    }
    return (I, c) => (r(), m("div", {
      class: re(["header-appearance", { "ha-compact": n.compact }])
    }, [
      l("label", Ha, [
        c[18] || (c[18] = M("主标题", -1)),
        l("input", {
          value: n.config.title,
          "aria-label": "主标题",
          maxlength: "160",
          onInput: c[0] || (c[0] = (x) => y("title", x.target.value)),
          onChange: c[1] || (c[1] = (x) => f("commit"))
        }, null, 40, Ra)
      ]),
      l("label", Ba, [
        c[19] || (c[19] = M("副标题", -1)),
        l("input", {
          value: n.config.subtitle,
          "aria-label": "副标题",
          maxlength: "160",
          onInput: c[2] || (c[2] = (x) => y("subtitle", x.target.value)),
          onChange: c[3] || (c[3] = (x) => f("commit"))
        }, null, 40, qa)
      ]),
      l("div", Ja, [
        (r(), m(L, null, G([
          ["titleColor", "标题颜色"],
          ["accent", "副标题颜色"]
        ], ([x, J]) => l("label", { key: x }, [
          M(C(J), 1),
          l("span", null, [
            l("input", {
              type: "color",
              value: n.config[x],
              "aria-label": J,
              onInput: (R) => y(x, R.target.value),
              onChange: c[4] || (c[4] = (R) => f("commit"))
            }, null, 40, Fa),
            l("input", {
              value: n.config[x],
              "aria-label": J + " HEX",
              maxlength: "7",
              onChange: (R) => /^#[0-9a-f]{6}$/i.test(R.target.value) && (y(x, R.target.value), f("commit"))
            }, null, 40, Ga)
          ])
        ])), 64))
      ]),
      l("details", {
        open: !n.compact
      }, [
        c[24] || (c[24] = l("summary", null, [
          M("文字排版与光效 "),
          l("span", null, "TYPOGRAPHY")
        ], -1)),
        l("label", Ka, [
          c[20] || (c[20] = M("字体", -1)),
          l("select", {
            value: n.config.fontFamily,
            "aria-label": "Header 字体",
            onChange: c[5] || (c[5] = (x) => {
              y("fontFamily", x.target.value), f("commit");
            })
          }, [
            (r(), m(L, null, G(a, ([x, J]) => l("option", {
              key: x,
              value: x
            }, C(J), 9, Za)), 64))
          ], 40, Xa)
        ]),
        l("label", Ya, [
          c[21] || (c[21] = M("字重", -1)),
          l("select", {
            value: n.config.fontWeight,
            "aria-label": "Header 字重",
            onChange: c[6] || (c[6] = (x) => {
              y("fontWeight", Number(x.target.value)), f("commit");
            })
          }, [
            (r(), m(L, null, G([300, 400, 500, 600, 700], (x) => l("option", {
              key: x,
              value: x
            }, C(x), 9, _a)), 64))
          ], 40, Qa)
        ]),
        (r(), m(L, null, G(b, ([x, J, R, A, k, $]) => l("label", {
          key: x,
          class: "ha-row"
        }, [
          M(C(J), 1),
          l("span", ei, [
            l("input", {
              type: "number",
              value: n.config[x],
              "aria-label": J,
              min: R,
              max: A,
              step: k,
              onInput: (le) => H(le, x, R, A),
              onChange: c[7] || (c[7] = (le) => f("commit"))
            }, null, 40, ti),
            l("small", null, C($), 1)
          ])
        ])), 64)),
        l("label", ni, [
          c[22] || (c[22] = M("渐变标题", -1)),
          l("input", {
            type: "checkbox",
            checked: n.config.titleGradient,
            "aria-label": "渐变标题",
            onChange: c[8] || (c[8] = (x) => {
              y("titleGradient", x.target.checked), f("commit");
            })
          }, null, 40, li)
        ]),
        n.config.titleGradient ? (r(), m("label", oi, [
          c[23] || (c[23] = M("渐变终点", -1)),
          l("input", {
            type: "color",
            value: n.config.titleGradientTo,
            "aria-label": "标题渐变终点",
            onInput: c[9] || (c[9] = (x) => y("titleGradientTo", x.target.value)),
            onChange: c[10] || (c[10] = (x) => f("commit"))
          }, null, 40, ai)
        ])) : h("", !0)
      ], 8, Wa),
      l("details", null, [
        c[30] || (c[30] = l("summary", null, [
          M("背景与适配 "),
          l("span", null, "COMPOSITION")
        ], -1)),
        l("label", ii, [
          c[25] || (c[25] = M("背景可见度", -1)),
          l("span", si, [
            l("input", {
              type: "range",
              value: n.config.background.opacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "背景可见度",
              onInput: c[11] || (c[11] = (x) => f("patch", {
                background: { ...n.config.background, opacity: Number(x.target.value) }
              })),
              onChange: c[12] || (c[12] = (x) => f("commit"))
            }, null, 40, ri),
            l("small", null, C(Math.round(n.config.background.opacity * 100)) + "%", 1)
          ])
        ]),
        l("label", di, [
          c[26] || (c[26] = M("画布底色", -1)),
          l("input", {
            type: "color",
            value: n.config.bgColor,
            "aria-label": "画布底色",
            onInput: c[13] || (c[13] = (x) => y("bgColor", x.target.value)),
            onChange: c[14] || (c[14] = (x) => f("commit"))
          }, null, 40, ui)
        ]),
        l("label", mi, [
          c[27] || (c[27] = M("底色透明度", -1)),
          l("span", pi, [
            l("input", {
              type: "number",
              value: n.config.bgOpacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "底色透明度",
              onInput: c[15] || (c[15] = (x) => H(x, "bgOpacity", 0, 1)),
              onChange: c[16] || (c[16] = (x) => f("commit"))
            }, null, 40, vi)
          ])
        ]),
        l("label", yi, [
          c[29] || (c[29] = M("组件适配", -1)),
          l("select", {
            value: n.config.fit,
            "aria-label": "Header 适配方式",
            onChange: c[17] || (c[17] = (x) => {
              y("fit", x.target.value), f("commit");
            })
          }, [...c[28] || (c[28] = [
            l("option", { value: "stretch" }, "填满组件", -1),
            l("option", { value: "contain" }, "等比完整显示", -1),
            l("option", { value: "cover" }, "等比铺满裁切", -1)
          ])], 40, ci)
        ])
      ])
    ], 2));
  }
}, gi = /* @__PURE__ */ vl(fi, [["__scopeId", "data-v-ba233704"]]), bi = { class: "aw-header-settings" }, wi = { class: "aw-header-sample" }, ki = { class: "aw-header-flight" }, hi = { class: "aw-header-config-actions" }, xi = {
  __name: "HeaderSettings",
  props: { node: Object, theme: String },
  emits: ["record", "edit", "notify"],
  setup(n, { emit: N }) {
    const f = n, y = N, a = q(() => yl(f.node, $n(f.theme))), b = q(() => ln.find((A) => A.id === a.value.presetId));
    function H(A) {
      f.node.props.headerConfig || Rt(f.node, a.value), Object.assign(f.node.props.headerConfig, A);
      const k = f.node.props.headerConfig;
      Object.assign(f.node.props, {
        preset: k.presetId,
        text: k.title,
        subtitle: k.subtitle,
        titleSize: k.fontSize
      });
    }
    function I(A) {
      const k = ln.find(($) => $.id === A);
      k && (Rt(f.node, Yl(a.value, k)), y("record"));
    }
    function c(A, k) {
      H({ lines: a.value.lines.map(($) => ({ ...$, [A]: k })) }), y("record");
    }
    function x(A) {
      const k = Gn.find(($) => $.id === A);
      k && (H({
        lines: a.value.lines.map(($) => ({
          ...$,
          effect: k.id,
          width: k.width,
          duration: k.duration,
          tail: k.tail,
          glow: k.glow
        }))
      }), y("record"));
    }
    function J() {
      xn(
        new Blob([JSON.stringify(a.value, null, 2)], { type: "application/json" }),
        "header.config.json"
      );
    }
    async function R(A) {
      const k = A.target.files?.[0];
      if (A.target.value = "", !!k)
        try {
          if (k.size > 6 * 1024 * 1024) throw Error("配置文件最大 6 MB");
          Rt(f.node, gl(JSON.parse(await k.text()))), y("record"), y("notify", "Header 配置已导入，可继续进入设计器编辑");
        } catch ($) {
          y("notify", $.message);
        }
    }
    return (A, k) => (r(), m("div", bi, [
      l("div", wi, [
        d(Zl, {
          config: a.value,
          playing: !1
        }, null, 8, ["config"]),
        l("span", null, C(b.value?.en || "CUSTOM COMPOSITION"), 1)
      ]),
      l("button", {
        class: "aw-header-entry",
        onClick: k[0] || (k[0] = ($) => y("edit"))
      }, [
        l("span", null, [
          d(i(hn), { size: 17 }),
          l("span", null, [
            k[4] || (k[4] = l("strong", null, "进入 Header 设计器", -1)),
            l("small", null, C(a.value.lines.length) + " 条光轨 · 配置双向同步", 1)
          ])
        ]),
        d(i(gt), { size: 16 })
      ]),
      d(g, {
        "model-value": a.value.presetId,
        label: "背景与光轨预设",
        type: "select",
        options: [
          ...a.value.presetId === "custom" ? [{ id: "custom", name: "自定义设计" }] : [],
          ...i(ln).map(($) => ({ id: $.id, name: $.name }))
        ],
        "onUpdate:modelValue": I
      }, null, 8, ["model-value", "options"]),
      k[9] || (k[9] = l("p", { class: "aw-field-note" }, "切换预设保留标题，背景、轮廓与光效成套应用。", -1)),
      d(gi, {
        config: a.value,
        compact: "",
        onPatch: H,
        onCommit: k[1] || (k[1] = ($) => y("record"))
      }, null, 8, ["config"]),
      l("details", ki, [
        l("summary", null, [
          k[5] || (k[5] = M(" 飞线快捷设置 ", -1)),
          l("span", null, C(a.value.lines.length) + " TRACKS", 1)
        ]),
        d(g, {
          "model-value": new Set(a.value.lines.map(($) => $.effect)).size === 1 ? a.value.lines[0]?.effect : "mixed",
          label: "全部光轨效果",
          type: "select",
          options: [
            { id: "mixed", name: "各轨道独立效果" },
            ...i(Gn).map(($) => ({ id: $.id, name: $.name }))
          ],
          "onUpdate:modelValue": x
        }, null, 8, ["model-value", "options"]),
        d(g, {
          "model-value": a.value.lines[0]?.duration || 5.5,
          label: "统一运动周期",
          min: 1,
          max: 20,
          step: 0.5,
          unit: "s",
          "onUpdate:modelValue": k[2] || (k[2] = ($) => c("duration", $))
        }, null, 8, ["model-value"]),
        d(g, {
          "model-value": a.value.lines.some(($) => $.visible),
          label: "显示飞线",
          type: "toggle",
          "onUpdate:modelValue": k[3] || (k[3] = ($) => c("visible", $))
        }, null, 8, ["model-value"]),
        k[6] || (k[6] = l("p", { class: "aw-field-note" }, "逐条编辑、绘制节点、裁剪和背景上传均可在设计器中完成。", -1))
      ]),
      l("div", hi, [
        l("button", { onClick: J }, [
          d(i(kn), { size: 12 }),
          k[7] || (k[7] = M("导出配置", -1))
        ]),
        l("label", null, [
          d(i(jt), { size: 12 }),
          k[8] || (k[8] = M("导入配置", -1)),
          l("input", {
            type: "file",
            accept: ".json,application/json",
            hidden: "",
            onChange: R
          }, null, 32)
        ])
      ])
    ]));
  }
}, Ci = /* @__PURE__ */ vl(xi, [["__scopeId", "data-v-b77f8ded"]]), Vi = { class: "aw-inspector" }, $i = { class: "aw-inspector-top" }, Mi = { class: "aw-inspector-tabs" }, Si = ["onClick"], ji = { key: 0 }, Ui = ["disabled"], Li = { class: "aw-object-name" }, zi = { class: "aw-inspector-section" }, Ii = { class: "aw-control-grid" }, Ei = {
  key: 0,
  class: "aw-inspector-section"
}, Pi = { class: "aw-data-source-picker" }, Ai = ["onClick"], Ti = { class: "aw-control" }, Di = ["value"], Ni = ["value", "title"], Oi = {
  key: 1,
  class: "aw-field-note"
}, Hi = {
  key: 2,
  class: "aw-form-error"
}, Ri = ["disabled"], Bi = { class: "aw-inspector-section" }, qi = { class: "aw-control-grid" }, Ji = { class: "aw-field-note" }, Fi = {
  key: 1,
  class: "aw-field-note"
}, Gi = {
  key: 0,
  class: "aw-field-note"
}, Wi = { class: "aw-nested-details" }, Ki = { class: "aw-control-grid" }, Xi = {
  key: 8,
  class: "aw-field-note"
}, Zi = { class: "aw-nested-details" }, Yi = { class: "aw-control-grid" }, Qi = {
  key: 10,
  class: "aw-nested-details",
  open: ""
}, _i = { class: "aw-control-grid" }, es = { class: "aw-inspector-section" }, ts = { class: "aw-control-grid" }, ns = {
  key: 1,
  class: "aw-inspector-section"
}, ls = { class: "aw-control-grid" }, os = { class: "aw-inspector-section" }, as = { class: "aw-data-source-picker" }, is = ["onClick"], ss = {
  key: 0,
  class: "aw-form-error"
}, rs = {
  key: 0,
  class: "aw-form-error"
}, ds = ["disabled"], us = ["disabled"], ms = { key: 0 }, ps = { class: "aw-inspector-section" }, vs = {
  key: 3,
  class: "aw-inspector-section"
}, ys = ["onClick"], cs = { key: 3 }, fs = {
  key: 1,
  class: "aw-inspector-scroll"
}, gs = { class: "aw-canvas-inspector-intro" }, bs = {
  key: 0,
  class: "aw-inspector-section"
}, ws = { class: "aw-control-grid" }, ks = { class: "aw-control-grid" }, hs = { class: "aw-inspector-section" }, xs = { class: "aw-control-grid" }, Cs = { class: "aw-size-presets" }, Vs = ["onClick"], $s = { class: "aw-inspector-section" }, Ms = { class: "aw-theme-grid" }, Ss = ["aria-label", "aria-pressed", "onClick"], js = { class: "aw-inspector-section" }, Us = { class: "aw-inspector-section" }, Ls = ["title"], zs = ["onUpdate:modelValue", "aria-label"], Is = ["aria-label", "onClick"], Es = { class: "aw-var-add" }, Ps = { class: "aw-inspector-section" }, As = { class: "aw-nested-details" }, Ts = { class: "aw-matrix" }, Ds = ["onUpdate:modelValue", "aria-label"], Ns = { class: "aw-inspector-note" }, Os = {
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
    "header-edit",
    "code-edit",
    "clear-bg"
  ],
  setup(n, { emit: N }) {
    const f = q(
      () => [
        { id: "static", name: "静态 JSON" },
        { id: "http", name: "HTTP API" },
        { id: "sql", name: "SQL 数据库" },
        { id: "websocket", name: "WebSocket" }
      ].filter((p) => me || p.id !== "sql")
    ), y = n, a = N, b = cl(), H = q(() => y.node ? b.registry?.getWidget(y.node.type) : null), I = U("style"), c = U(""), x = U(""), J = U(!1), R = U(!1), A = U(null), k = U(""), $ = U("{}"), le = U(""), Y = U(""), D = U(""), de = U(""), he = U(1), be = U(65), ve = U(10), ee = U(14), oe = U(""), we = U(""), ae = U(400), Ee = U(300);
    Le(
      () => y.selected?.map((p) => p.id).join(","),
      () => {
        const p = y.selected?.[0];
        p && (de.value = p.style?.border ?? "glass", he.value = p.style?.opacity ?? 1, be.value = p.style?.bgOpacity ?? 65, ve.value = p.style?.radius ?? 10, ee.value = p.style?.fontSize ?? 14, oe.value = p.style?.color || "", we.value = p.style?.accent || "", ae.value = Math.round(p.w || 400), Ee.value = Math.round(p.h || 300));
      },
      { immediate: !0 }
    );
    function ie(p, e) {
      const t = (y.selected || []).filter((E) => !E.locked);
      if (t.length) {
        for (const E of t)
          E.style[p] = e;
        a("record");
      }
    }
    function X(p, e) {
      const t = Math.max(20, Math.round(Number(e) || 0)), E = (y.selected || []).filter((P) => !P.locked);
      if (E.length) {
        for (const P of E)
          P[p] = t;
        a("record");
      }
    }
    function te() {
      const p = Y.value.trim();
      if (!/^[a-zA-Z0-9_-]+$/.test(p)) {
        a("notify", "变量名仅支持字母、数字、下划线或短横线");
        return;
      }
      y.project.variables ||= {}, y.project.variables[p] = D.value, Y.value = "", D.value = "", a("record"), a("notify", `已添加变量 {{${p}}}`);
    }
    function tt(p) {
      y.project.variables && (delete y.project.variables[p], a("record"));
    }
    const Be = U([{ id: "all", name: "全国行政区" }]), Pe = U(""), nt = q(
      () => an[y.node?.props.geoRegion] || y.node?.props.geoRegion || "all"
    );
    Le(
      () => [y.node?.id, y.node?.props.variant, y.node?.props.geoCountry],
      async ([p, e, t], E, P) => {
        if (!p || e !== "regions") return;
        let Z = !0;
        P(() => Z = !1), Pe.value = "";
        try {
          const B = await go(t);
          Z && (Be.value = [
            { id: "all", name: "全国行政区" },
            ...B.features.map((Q) => ({
              id: an[Q.properties.shapeName] || Q.properties.shapeName,
              name: an[Q.properties.shapeName] || Q.properties.shapeName
            }))
          ]);
        } catch {
          Z && (Pe.value = "行政区列表加载失败，请检查网络后重新选择国家。");
        }
      },
      { immediate: !0 }
    );
    function Me(p) {
      p === "regions" && (y.node.props.camera = [0, 61, 53], y.node.props.target = [0, 0, 0], y.node.props.showHUD = !1), p === "machine" && (y.node.props.camera = [-39, 26, 47], y.node.props.target = [-1, 5, 0], y.node.props.energy = !1);
    }
    const ze = q(() => ["scene", "globe", "model", "map"].includes(y.node?.type)), ue = q(() => (y.node?.props?.scadaProject?.hmi?.views || []).filter((e) => e && (e.type === "svg" || !e.type && typeof e.svgcontent == "string")).map((e) => ({ id: e.id, name: e.name || e.id }))), $e = q(() => {
      const p = [
        { id: "style", name: "样式", icon: Qo },
        { id: "data", name: "数据", icon: wn },
        { id: "events", name: "交互", icon: gn }
      ];
      return y.node?.type === "custom" ? p.filter((e) => e.id !== "data") : p;
    }), ke = U([]);
    let Oe = 0;
    Le(
      () => [b.components, y.node?.type === "custom"],
      async ([p, e]) => {
        const t = ++Oe;
        if (ke.value = bo(p), !p || !e) return;
        const E = await wo(p);
        t === Oe && (ke.value = E);
      },
      { immediate: !0 }
    );
    const Ke = q(() => {
      const p = String(y.node?.props?.componentPath || "").trim();
      if (!p) return "";
      const e = ke.value.find((E) => E.path === p);
      if (e) return e.path;
      const t = Xn(p);
      return t && ke.value.find((E) => E.normalized === t)?.path || "";
    });
    function Xe(p) {
      if (!y.node || !p) return;
      const e = String(y.node.props.componentPath || "").trim(), t = ke.value.find(
        (B) => B.path === e || e && B.normalized === Xn(e)
      ), E = ke.value.find((B) => B.path === p);
      y.node.props.componentPath = p;
      const P = String(y.node.name || "").trim();
      if (!P || P === "代码组件" || t && (P === t.name || P === t.label))
        if (E?.name)
          y.node.name = E.name;
        else {
          const Q = (String(p).split("/").pop() || "").replace(/\.(?:vue|jsx|tsx|mjs|js|ts)$/i, "");
          Q && (y.node.name = Q);
        }
      a("record");
    }
    function He() {
      if (!y.node) return;
      const p = ko($.value);
      if (!p.ok) {
        le.value = p.error;
        return;
      }
      le.value = "";
      const e = JSON.stringify(p.value, null, 2);
      y.node.props.componentProps = e, $.value = e, a("record"), a("notify", "组件参数已更新");
    }
    Le(
      () => y.node?.id,
      () => {
        y.node?.type === "custom" && I.value === "data" && (I.value = "style"), c.value = JSON.stringify(y.node?.data.rows || [], null, 2), k.value = JSON.stringify(y.node?.props.poi || [], null, 2), $.value = y.node?.props?.componentProps || "{}", x.value = "", le.value = "", A.value = null;
      },
      { immediate: !0 }
    );
    function Ze() {
      const p = y.node.data;
      if (!me) {
        if (p.kind === "websocket") {
          a("notify", "纯前端本地模式下示例 WebSocket 不可用，请填写外部 ws:// 地址或启用后端");
          return;
        }
        p.url = location.origin + Ue("/assets/scene/sources.json"), p.path = "", p.headers = "{}", p.method = "GET", a("record"), a("notify", "已填入本地静态 JSON 示例地址");
        return;
      }
      p.url = location.origin.replace(/^http/, p.kind === "websocket" ? "ws" : "http") + (p.kind === "websocket" ? "/api/examples/ws" : "/api/examples/metrics"), p.path = "rows", p.headers = "{}", p.method = "GET", a("record");
    }
    function Ye() {
      try {
        const p = JSON.parse(c.value);
        if (!Array.isArray(p)) throw Error("数据应为 JSON 数组");
        if (p.length > 2e3) throw Error("最多支持 2,000 行数据");
        y.node.data.rows = p, ["number", "progress"].includes(y.node.type) && (y.node.props.useDataValue = !0), x.value = "", a("record"), a("notify", "静态数据已更新");
      } catch (p) {
        x.value = p.message;
      }
    }
    async function Qe() {
      J.value = !0, A.value = null;
      try {
        if (y.node.data.kind === "websocket") {
          const e = Ql(y.node.data.url, y.project.variables), t = await _l(e);
          A.value = { ok: !0, message: t.message };
          return;
        }
        const p = await eo(
          y.node,
          { ...y.project.variables, projectId: y.project.id },
          AbortSignal.timeout(1e4),
          void 0,
          {
            request: b.request,
            transformResponse: b.transformResponse
          }
        );
        A.value = {
          ok: !0,
          message: `连接成功 · 返回 ${p.length} 行`,
          data: p.slice(0, 4)
        };
      } catch (p) {
        A.value = { ok: !1, message: p.message };
      } finally {
        J.value = !1;
      }
    }
    async function Ae() {
      R.value = !0;
      try {
        const p = await fetch(Ge("/api/metrics"), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: y.project.id,
            rows: y.node.data.rows,
            fields: y.node.data.fields
          })
        }), e = await p.json();
        if (!p.ok) throw Error(e.error);
        a("notify", "演示数据已写入你的 SQL 数据表");
      } catch (p) {
        a("notify", p.message || "数据库同步失败，请检查服务连接");
      } finally {
        R.value = !1;
      }
    }
    function lt() {
      y.node.events.push({
        id: ct(),
        on: "click",
        action: "filter",
        target: y.project.nodes.find((p) => p.id !== y.node.id)?.id || "*",
        key: "name",
        value: "$name"
      }), a("record");
    }
    function Re() {
      try {
        const p = JSON.parse(k.value);
        if (!Array.isArray(p) || p.length > 30 || !p.every((e) => typeof e.name == "string" && [e.x, e.y, e.z].every(Number.isFinite)))
          throw Error("请输入最多 30 个标签，包含 name、x、y、z");
        y.node.props.poi = p, a("record"), a("notify", "POI 标签已更新");
      } catch (p) {
        a("notify", p.message);
      }
    }
    function S(p, e) {
      const t = y.project, E = Math.min(p / t.width, e / t.height), P = (p - t.width * E) / 2, Z = (e - t.height * E) / 2;
      for (const B of t.nodes)
        B.x = B.x * E + P, B.y = B.y * E + Z, B.w *= E, B.h *= E, B.style.padding *= E, B.style.fontSize *= E, B.style.radius *= E;
      t.width = p, t.height = e, a("record");
    }
    function u() {
      y.project.filters.matrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0], a("record");
    }
    return (p, e) => (r(), m("aside", Vi, [
      l("div", $i, [
        d(i(ra), { size: 15 }),
        l("strong", null, C(n.node ? "组件设置" : n.count > 1 ? "多选设置" : "画布设置"), 1),
        e[308] || (e[308] = l("span", null, "实时生效", -1)),
        l("button", {
          class: "aw-inspector-close",
          "aria-label": "关闭配置面板",
          onClick: e[0] || (e[0] = (t) => a("close"))
        }, [
          d(i(qt), { size: 15 })
        ])
      ]),
      n.node ? (r(), m(L, { key: 0 }, [
        l("div", Mi, [
          (r(!0), m(L, null, G($e.value, (t) => (r(), m("button", {
            key: t.id,
            class: re({ active: I.value === t.id }),
            onClick: (E) => I.value = t.id
          }, [
            (r(), F(xe(t.icon), { size: 13 })),
            M(C(t.name), 1),
            t.id === "events" && n.node.events.length ? (r(), m("i", ji, C(n.node.events.length), 1)) : h("", !0)
          ], 10, Si))), 128))
        ]),
        (r(), m("div", {
          class: "aw-inspector-scroll",
          key: n.node.id
        }, [
          ["scene", "globe", "model"].includes(n.node.type) || n.node.type === "custom" && n.node.props.componentMode === "code" ? (r(), m("button", {
            key: 0,
            class: "aw-primary wide",
            disabled: n.node.locked,
            onClick: e[1] || (e[1] = (t) => a("code-edit"))
          }, " 打开前端代码工作区 ↗ ", 8, Ui)) : h("", !0),
          l("div", Li, [
            l("span", null, C(n.node.type.toUpperCase()), 1),
            ce(l("input", {
              "onUpdate:modelValue": e[2] || (e[2] = (t) => n.node.name = t),
              "aria-label": "组件名称",
              maxlength: "60",
              onChange: e[3] || (e[3] = (t) => a("record"))
            }, null, 544), [
              [Ce, n.node.name]
            ])
          ]),
          I.value === "style" ? (r(), m(L, { key: 1 }, [
            l("section", zi, [
              e[309] || (e[309] = l("h3", null, [
                M("位置与尺寸 "),
                l("span", null, "PX")
              ], -1)),
              l("div", Ii, [
                d(g, {
                  modelValue: n.node.x,
                  "onUpdate:modelValue": e[4] || (e[4] = (t) => n.node.x = t),
                  label: "X",
                  min: -n.project.width,
                  max: n.project.width * 2,
                  onCommit: e[5] || (e[5] = (t) => a("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                d(g, {
                  modelValue: n.node.y,
                  "onUpdate:modelValue": e[6] || (e[6] = (t) => n.node.y = t),
                  label: "Y",
                  min: -n.project.height,
                  max: n.project.height * 2,
                  onCommit: e[7] || (e[7] = (t) => a("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                d(g, {
                  modelValue: n.node.w,
                  "onUpdate:modelValue": e[8] || (e[8] = (t) => n.node.w = t),
                  label: "宽度",
                  min: 20,
                  max: n.project.width * 3,
                  onCommit: e[9] || (e[9] = (t) => a("record"))
                }, null, 8, ["modelValue", "max"]),
                d(g, {
                  modelValue: n.node.h,
                  "onUpdate:modelValue": e[10] || (e[10] = (t) => n.node.h = t),
                  label: "高度",
                  min: 20,
                  max: n.project.height * 3,
                  onCommit: e[11] || (e[11] = (t) => a("record"))
                }, null, 8, ["modelValue", "max"])
              ]),
              d(g, {
                modelValue: n.node.rotation,
                "onUpdate:modelValue": e[12] || (e[12] = (t) => n.node.rotation = t),
                label: "旋转角度",
                min: -360,
                max: 360,
                unit: "°",
                onCommit: e[13] || (e[13] = (t) => a("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: n.node.style.opacity,
                "onUpdate:modelValue": e[14] || (e[14] = (t) => n.node.style.opacity = t),
                label: "不透明度",
                type: "range",
                min: 0,
                max: 1,
                step: 0.05,
                onCommit: e[15] || (e[15] = (t) => a("record"))
              }, null, 8, ["modelValue"])
            ]),
            n.node.type === "custom" ? (r(), m("section", Ei, [
              e[316] || (e[316] = l("h3", null, "组件引入方式", -1)),
              l("div", Pi, [
                (r(), m(L, null, G([
                  { id: "component", name: "导入项目组件" },
                  { id: "code", name: "在线代码工作区" }
                ], (t) => l("button", {
                  key: t.id,
                  type: "button",
                  class: re({ active: (n.node.props.componentMode || "component") === t.id }),
                  onClick: (E) => {
                    n.node.props.componentMode = t.id, a("record");
                  }
                }, C(t.name), 11, Ai)), 64))
              ]),
              (n.node.props.componentMode || "component") === "component" ? (r(), m(L, { key: 0 }, [
                d(g, {
                  modelValue: n.node.props.componentPath,
                  "onUpdate:modelValue": e[16] || (e[16] = (t) => n.node.props.componentPath = t),
                  label: "组件地址",
                  type: "text",
                  onCommit: e[17] || (e[17] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                ke.value.length ? (r(), m(L, { key: 0 }, [
                  l("label", Ti, [
                    e[311] || (e[311] = l("span", null, "从项目组件库选择", -1)),
                    l("select", {
                      value: Ke.value,
                      "aria-label": "从项目组件库选择",
                      onChange: e[18] || (e[18] = (t) => Xe(t.target.value))
                    }, [
                      e[310] || (e[310] = l("option", { value: "" }, "请选择已注册的 Vue 组件…", -1)),
                      (r(!0), m(L, null, G(ke.value, (t) => (r(), m("option", {
                        key: t.path,
                        value: t.path,
                        title: t.normalized
                      }, C(t.label), 9, Ni))), 128))
                    ], 40, Di)
                  ]),
                  e[312] || (e[312] = l("p", { class: "aw-field-note" }, [
                    M(" 在组件内通过 "),
                    l("code", null, "defineOptions({ name: '组件名称' })"),
                    M(" 或 "),
                    l("code", null, "title"),
                    M(" 可自定义此处显示的中文名称。 ")
                  ], -1))
                ], 64)) : (r(), m("p", Oi, [...e[313] || (e[313] = [
                  M(" 支持填写宿主组件地址（如 ", -1),
                  l("code", null, "@/components/screen/SalesCard.vue", -1),
                  M("、短路径 ", -1),
                  l("code", null, "SalesCard", -1),
                  M(" 或远程 ESM ", -1),
                  l("code", null, ".js", -1),
                  M(" 地址）。宿主项目可通过 ", -1),
                  l("code", null, "createAstra({ components: import.meta.glob(...) })", -1),
                  M(" 自动扫描组件库。 ", -1)
                ])])),
                e[314] || (e[314] = l("label", { class: "aw-control" }, [
                  l("span", null, "组件 Props 参数 (JSON)")
                ], -1)),
                ce(l("textarea", {
                  "onUpdate:modelValue": e[19] || (e[19] = (t) => $.value = t),
                  class: "aw-code-input",
                  rows: "5",
                  spellcheck: "false",
                  "aria-label": "组件 Props 参数 JSON"
                }, null, 512), [
                  [Ce, $.value]
                ]),
                le.value ? (r(), m("p", Hi, C(le.value), 1)) : h("", !0),
                l("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  onClick: He
                }, " 应用组件参数 ")
              ], 64)) : (r(), m(L, { key: 1 }, [
                e[315] || (e[315] = l("p", { class: "aw-field-note" }, "在隔离沙箱中直接编写 HTML / CSS / JavaScript 代码组件。", -1)),
                l("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  disabled: n.node.locked,
                  onClick: e[20] || (e[20] = (t) => a("code-edit"))
                }, " 进入前端代码工作区 ↗ ", 8, Ri)
              ], 64))
            ])) : h("", !0),
            l("section", Bi, [
              e[327] || (e[327] = l("h3", null, "内容与外观", -1)),
              ["scene", "globe", "model", "map", "header", "image", "video", "svg"].includes(
                n.node.type
              ) ? h("", !0) : (r(), F(g, {
                key: 0,
                modelValue: n.node.props.title,
                "onUpdate:modelValue": e[21] || (e[21] = (t) => n.node.props.title = t),
                label: "标题",
                type: "text",
                onCommit: e[22] || (e[22] = (t) => a("record"))
              }, null, 8, ["modelValue"])),
              n.node.type !== "header" ? (r(), F(g, {
                key: 1,
                modelValue: n.node.props.showTitle,
                "onUpdate:modelValue": e[23] || (e[23] = (t) => n.node.props.showTitle = t),
                label: "显示面板标题",
                type: "toggle",
                onCommit: e[24] || (e[24] = (t) => a("record"))
              }, null, 8, ["modelValue"])) : h("", !0),
              n.node.type === "number" || n.node.type === "progress" ? (r(), m(L, { key: 2 }, [
                d(g, {
                  modelValue: n.node.props.value,
                  "onUpdate:modelValue": [
                    e[25] || (e[25] = (t) => n.node.props.value = t),
                    e[26] || (e[26] = (t) => n.node.props.useDataValue = !1)
                  ],
                  label: "指标数值",
                  step: 0.1,
                  onCommit: e[27] || (e[27] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                l("div", qi, [
                  d(g, {
                    modelValue: n.node.props.unit,
                    "onUpdate:modelValue": e[28] || (e[28] = (t) => n.node.props.unit = t),
                    label: "单位",
                    type: "text",
                    onCommit: e[29] || (e[29] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.decimals,
                    "onUpdate:modelValue": e[30] || (e[30] = (t) => n.node.props.decimals = t),
                    label: "小数位数",
                    min: 0,
                    max: 4,
                    onCommit: e[31] || (e[31] = (t) => a("record"))
                  }, null, 8, ["modelValue"])
                ]),
                d(g, {
                  modelValue: n.node.props.compact,
                  "onUpdate:modelValue": e[32] || (e[32] = (t) => n.node.props.compact = t),
                  label: "紧凑指标",
                  type: "toggle",
                  onCommit: e[33] || (e[33] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.flip,
                  "onUpdate:modelValue": e[34] || (e[34] = (t) => n.node.props.flip = t),
                  label: "数字翻动特效",
                  type: "toggle",
                  onCommit: e[35] || (e[35] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.trend,
                  "onUpdate:modelValue": e[36] || (e[36] = (t) => n.node.props.trend = t),
                  label: "变化趋势",
                  min: -100,
                  max: 100,
                  step: 0.1,
                  unit: "%",
                  onCommit: e[37] || (e[37] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : h("", !0),
              n.node.type === "text" ? (r(), m(L, { key: 3 }, [
                ce(l("textarea", {
                  "onUpdate:modelValue": e[38] || (e[38] = (t) => n.node.props.text = t),
                  class: "aw-textarea",
                  "aria-label": "文字内容",
                  rows: "3",
                  onChange: e[39] || (e[39] = (t) => a("record"))
                }, null, 544), [
                  [Ce, n.node.props.text]
                ]),
                d(g, {
                  modelValue: n.node.props.align,
                  "onUpdate:modelValue": e[40] || (e[40] = (t) => n.node.props.align = t),
                  label: "文字对齐",
                  type: "select",
                  options: [
                    { id: "left", name: "左对齐" },
                    { id: "center", name: "居中" },
                    { id: "right", name: "右对齐" }
                  ],
                  onCommit: e[41] || (e[41] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.style.gradient,
                  "onUpdate:modelValue": e[42] || (e[42] = (t) => n.node.style.gradient = t),
                  label: "渐变文字",
                  type: "toggle",
                  onCommit: e[43] || (e[43] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                n.node.style.gradient ? (r(), F(g, {
                  key: 0,
                  modelValue: n.node.style.gradientTo,
                  "onUpdate:modelValue": e[44] || (e[44] = (t) => n.node.style.gradientTo = t),
                  label: "渐变终点",
                  type: "color",
                  onCommit: e[45] || (e[45] = (t) => a("record"))
                }, null, 8, ["modelValue"])) : h("", !0)
              ], 64)) : h("", !0),
              n.node.type === "header" ? (r(), F(Ci, {
                key: 4,
                node: n.node,
                theme: n.project.theme,
                onRecord: e[46] || (e[46] = (t) => a("record")),
                onEdit: e[47] || (e[47] = (t) => a("header-edit")),
                onNotify: e[48] || (e[48] = (t) => a("notify", t))
              }, null, 8, ["node", "theme"])) : h("", !0),
              i(Mn).includes(n.node.type) ? (r(), m(L, { key: 5 }, [
                d(g, {
                  modelValue: n.node.props.legend,
                  "onUpdate:modelValue": e[49] || (e[49] = (t) => n.node.props.legend = t),
                  label: "图例",
                  type: "toggle",
                  onCommit: e[50] || (e[50] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.grid,
                  "onUpdate:modelValue": e[51] || (e[51] = (t) => n.node.props.grid = t),
                  label: "参考网格",
                  type: "toggle",
                  onCommit: e[52] || (e[52] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                ["line", "area"].includes(n.node.type) ? (r(), F(g, {
                  key: 0,
                  modelValue: n.node.props.smooth,
                  "onUpdate:modelValue": e[53] || (e[53] = (t) => n.node.props.smooth = t),
                  label: "平滑曲线",
                  type: "toggle",
                  onCommit: e[54] || (e[54] = (t) => a("record"))
                }, null, 8, ["modelValue"])) : h("", !0),
                d(g, {
                  modelValue: n.node.props.seriesName,
                  "onUpdate:modelValue": e[55] || (e[55] = (t) => n.node.props.seriesName = t),
                  label: "主系列名称",
                  type: "text",
                  onCommit: e[56] || (e[56] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.secondaryName,
                  "onUpdate:modelValue": e[57] || (e[57] = (t) => n.node.props.secondaryName = t),
                  label: "对比系列名称",
                  type: "text",
                  onCommit: e[58] || (e[58] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.chartDesign,
                  "onUpdate:modelValue": e[59] || (e[59] = (t) => n.node.props.chartDesign = t),
                  label: "图表视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典数据图表" },
                    { id: "command", name: "全息指挥 · 光感折线" },
                    { id: "precision", name: "精密仪表 · 硬朗矩阵" },
                    { id: "botanical", name: "生态曲线 · 柔和圆角" },
                    { id: "orbital", name: "光学玻璃 · 渐变轻盈" }
                  ],
                  onCommit: e[60] || (e[60] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                n.node.type === "donut" ? (r(), F(g, {
                  key: 1,
                  modelValue: n.node.props.centerLabel,
                  "onUpdate:modelValue": e[61] || (e[61] = (t) => n.node.props.centerLabel = t),
                  label: "中心说明",
                  type: "text",
                  onCommit: e[62] || (e[62] = (t) => a("record"))
                }, null, 8, ["modelValue"])) : h("", !0),
                n.node.type === "donut" ? (r(), F(g, {
                  key: 2,
                  modelValue: n.node.props.centerValue,
                  "onUpdate:modelValue": e[63] || (e[63] = (t) => n.node.props.centerValue = t),
                  label: "中心数值（留空自动求和）",
                  type: "text",
                  onCommit: e[64] || (e[64] = (t) => a("record"))
                }, null, 8, ["modelValue"])) : h("", !0),
                d(g, {
                  modelValue: n.node.props.chartPalette,
                  "onUpdate:modelValue": e[65] || (e[65] = (t) => n.node.props.chartPalette = t),
                  label: "配色方式",
                  type: "select",
                  options: [
                    { id: "theme", name: "跟随主题" },
                    { id: "mono", name: "单色强调" }
                  ],
                  onCommit: e[66] || (e[66] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : h("", !0),
              ["table", "ranking"].includes(n.node.type) ? (r(), m(L, { key: 6 }, [
                d(g, {
                  modelValue: n.node.props.autoScroll,
                  "onUpdate:modelValue": e[67] || (e[67] = (t) => n.node.props.autoScroll = t),
                  label: "动态轮播",
                  type: "toggle",
                  onCommit: e[68] || (e[68] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.rows,
                  "onUpdate:modelValue": e[69] || (e[69] = (t) => n.node.props.rows = t),
                  label: "可见行数",
                  min: 1,
                  max: 12,
                  onCommit: e[70] || (e[70] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.interval,
                  "onUpdate:modelValue": e[71] || (e[71] = (t) => n.node.props.interval = t),
                  label: "单行停留",
                  min: 1,
                  max: 20,
                  unit: "s",
                  onCommit: e[72] || (e[72] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : h("", !0),
              ["image", "video", "svg"].includes(n.node.type) ? (r(), m(L, { key: 7 }, [
                d(g, {
                  modelValue: n.node.props.url,
                  "onUpdate:modelValue": e[73] || (e[73] = (t) => n.node.props.url = t),
                  label: "素材地址",
                  type: "text",
                  onCommit: e[74] || (e[74] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                l("button", {
                  class: "aw-secondary wide",
                  onClick: e[75] || (e[75] = (t) => a("assets"))
                }, [
                  d(i(jt), { size: 13 }),
                  e[317] || (e[317] = M("从素材库选择", -1))
                ]),
                d(g, {
                  modelValue: n.node.props.objectFit,
                  "onUpdate:modelValue": e[76] || (e[76] = (t) => n.node.props.objectFit = t),
                  label: "填充方式",
                  type: "select",
                  options: [
                    { id: "contain", name: "完整显示" },
                    { id: "cover", name: "裁切填满" },
                    { id: "fill", name: "拉伸填充" }
                  ],
                  onCommit: e[77] || (e[77] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : h("", !0),
              n.node.type === "decoration" ? (r(), F(g, {
                key: 8,
                modelValue: n.node.props.decoration,
                "onUpdate:modelValue": e[78] || (e[78] = (t) => n.node.props.decoration = t),
                label: "装饰类型",
                type: "select",
                options: [
                  { id: "flow", name: "科技流光线" },
                  { id: "ring", name: "能量旋转环" }
                ],
                onCommit: e[79] || (e[79] = (t) => a("record"))
              }, null, 8, ["modelValue"])) : h("", !0),
              n.node.type === "scada" ? (r(), m(L, { key: 9 }, [
                l("button", {
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[80] || (e[80] = (t) => a("scada-edit"))
                }, [
                  e[318] || (e[318] = M(" 进入组态编辑 ", -1)),
                  d(i(gt), { size: 13 })
                ]),
                l("p", Ji, " 在弹窗内绘制 SVG 工艺流程图、配置图元绑定与数据源。已配置 " + C(n.node.props.scadaProject?.dataSources?.length || 0) + " 个数据源。 ", 1),
                ue.value.length > 1 ? (r(), F(g, {
                  key: 0,
                  modelValue: n.node.props.scadaViewId,
                  "onUpdate:modelValue": e[81] || (e[81] = (t) => n.node.props.scadaViewId = t),
                  label: "展示画面",
                  type: "select",
                  options: ue.value,
                  onCommit: e[82] || (e[82] = (t) => a("record"))
                }, null, 8, ["modelValue", "options"])) : h("", !0),
                d(g, {
                  modelValue: n.node.props.scadaTransparentBg,
                  "onUpdate:modelValue": e[83] || (e[83] = (t) => n.node.props.scadaTransparentBg = t),
                  label: "透明画布背景",
                  type: "toggle",
                  onCommit: e[84] || (e[84] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.scadaInteractive,
                  "onUpdate:modelValue": e[85] || (e[85] = (t) => n.node.props.scadaInteractive = t),
                  label: "预览态允许交互",
                  type: "toggle",
                  onCommit: e[86] || (e[86] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : h("", !0),
              ze.value ? (r(), m(L, { key: 10 }, [
                ["scene", "model"].includes(n.node.type) ? (r(), m("button", {
                  key: 0,
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[87] || (e[87] = (t) => a("scene-edit", "header-edit", "code-edit"))
                }, [
                  e[319] || (e[319] = M(" 进入 3D 场景编辑 ", -1)),
                  d(i(gt), { size: 13 })
                ])) : h("", !0),
                ["scene", "model"].includes(n.node.type) ? (r(), m("p", Fi, " 在当前场景中添加模型、编辑材质与交互标签。已添加 " + C(n.node.props.sceneObjects?.length || 0) + " 个对象。 ", 1)) : h("", !0),
                n.node.type === "scene" || n.node.type === "map" ? (r(), F(g, {
                  key: 2,
                  modelValue: n.node.props.variant,
                  "onUpdate:modelValue": [
                    e[88] || (e[88] = (t) => n.node.props.variant = t),
                    Me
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
                  onCommit: e[89] || (e[89] = (t) => a("record"))
                }, null, 8, ["modelValue"])) : h("", !0),
                n.node.type === "scene" && n.node.props.variant === "regions" ? (r(), m(L, { key: 3 }, [
                  d(g, {
                    modelValue: n.node.props.geoCountry,
                    "onUpdate:modelValue": [
                      e[90] || (e[90] = (t) => n.node.props.geoCountry = t),
                      e[91] || (e[91] = (t) => n.node.props.geoRegion = "all")
                    ],
                    label: "国家边界",
                    type: "select",
                    options: [
                      { id: "china", name: "中国 · 省级行政区" },
                      { id: "japan", name: "日本 · 都道府县" }
                    ],
                    onCommit: e[92] || (e[92] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    "model-value": nt.value,
                    label: "聚焦省份",
                    type: "select",
                    options: Be.value,
                    "onUpdate:modelValue": e[93] || (e[93] = (t) => n.node.props.geoRegion = t),
                    onCommit: e[94] || (e[94] = (t) => a("record"))
                  }, null, 8, ["model-value", "options"]),
                  Pe.value ? (r(), m("p", Gi, C(Pe.value), 1)) : h("", !0),
                  d(g, {
                    modelValue: n.node.props.geoDepth,
                    "onUpdate:modelValue": e[95] || (e[95] = (t) => n.node.props.geoDepth = t),
                    label: "立体挤出高度",
                    type: "range",
                    min: 0.3,
                    max: 5,
                    step: 0.1,
                    onCommit: e[96] || (e[96] = (t) => a("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : h("", !0),
                n.node.type === "scene" && n.node.props.variant === "machine" ? (r(), m(L, { key: 4 }, [
                  d(g, {
                    modelValue: n.node.props.machineExplode,
                    "onUpdate:modelValue": e[97] || (e[97] = (t) => n.node.props.machineExplode = t),
                    label: "机械拆解程度",
                    type: "range",
                    min: 0,
                    max: 1,
                    step: 0.05,
                    onCommit: e[98] || (e[98] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.machineCutaway,
                    "onUpdate:modelValue": e[99] || (e[99] = (t) => n.node.props.machineCutaway = t),
                    label: "剖面显示",
                    type: "toggle",
                    onCommit: e[100] || (e[100] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.machineWireframe,
                    "onUpdate:modelValue": e[101] || (e[101] = (t) => n.node.props.machineWireframe = t),
                    label: "线框显示",
                    type: "toggle",
                    onCommit: e[102] || (e[102] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.machineRunning,
                    "onUpdate:modelValue": e[103] || (e[103] = (t) => n.node.props.machineRunning = t),
                    label: "传动系统运转",
                    type: "toggle",
                    onCommit: e[104] || (e[104] = (t) => a("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : h("", !0),
                n.node.type === "globe" ? (r(), m(L, { key: 5 }, [
                  d(g, {
                    "model-value": n.node.props.surfaceColor || n.node.style.accent || "#092b3c",
                    label: "地球主体颜色",
                    type: "color",
                    "onUpdate:modelValue": e[105] || (e[105] = (t) => n.node.props.surfaceColor = t),
                    onCommit: e[106] || (e[106] = (t) => a("record"))
                  }, null, 8, ["model-value"]),
                  n.node.props.surfaceColor ? (r(), m("button", {
                    key: 0,
                    class: "aw-inspector-link",
                    onClick: e[107] || (e[107] = (t) => {
                      n.node.props.surfaceColor = "", a("record");
                    })
                  }, " 恢复自动配色 ")) : h("", !0),
                  e[320] || (e[320] = l("p", { class: "aw-field-note" }, " 主体颜色直接修改球面材质；下方强调颜色控制边界、光晕与装饰。 ", -1))
                ], 64)) : h("", !0),
                d(g, {
                  modelValue: n.node.props.sceneStyle,
                  "onUpdate:modelValue": e[108] || (e[108] = (t) => n.node.props.sceneStyle = t),
                  label: "场景视觉",
                  type: "select",
                  options: [
                    { id: "default", name: "经典能量光圈" },
                    { id: "command", name: "全息城市" },
                    { id: "precision", name: "精密车间" },
                    { id: "botanical", name: "生态测绘" },
                    { id: "orbital", name: "空间光学" }
                  ],
                  onCommit: e[109] || (e[109] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.showHUD,
                  "onUpdate:modelValue": e[110] || (e[110] = (t) => n.node.props.showHUD = t),
                  label: "空间信息装饰",
                  type: "toggle",
                  onCommit: e[111] || (e[111] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                n.node.props.showHUD ? (r(), m(L, { key: 6 }, [
                  d(g, {
                    modelValue: n.node.props.sceneTitle,
                    "onUpdate:modelValue": e[112] || (e[112] = (t) => n.node.props.sceneTitle = t),
                    label: "场景标题",
                    type: "text",
                    onCommit: e[113] || (e[113] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.sceneCode,
                    "onUpdate:modelValue": e[114] || (e[114] = (t) => n.node.props.sceneCode = t),
                    label: "场景编号",
                    type: "text",
                    onCommit: e[115] || (e[115] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.sceneNote,
                    "onUpdate:modelValue": e[116] || (e[116] = (t) => n.node.props.sceneNote = t),
                    label: "底部说明",
                    type: "text",
                    onCommit: e[117] || (e[117] = (t) => a("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : h("", !0),
                d(g, {
                  modelValue: n.node.props.fov,
                  "onUpdate:modelValue": e[118] || (e[118] = (t) => n.node.props.fov = t),
                  label: "镜头视野",
                  type: "range",
                  min: 20,
                  max: 70,
                  unit: "°",
                  onCommit: e[119] || (e[119] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.autoRotate,
                  "onUpdate:modelValue": e[120] || (e[120] = (t) => n.node.props.autoRotate = t),
                  label: "定速巡航",
                  type: "toggle",
                  onCommit: e[121] || (e[121] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.rotateSpeed,
                  "onUpdate:modelValue": e[122] || (e[122] = (t) => n.node.props.rotateSpeed = t),
                  label: "巡航速度",
                  type: "range",
                  min: 0.05,
                  max: 2,
                  step: 0.05,
                  onCommit: e[123] || (e[123] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.energy,
                  "onUpdate:modelValue": e[124] || (e[124] = (t) => n.node.props.energy = t),
                  label: "能量光圈",
                  type: "toggle",
                  onCommit: e[125] || (e[125] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.shader,
                  "onUpdate:modelValue": e[126] || (e[126] = (t) => n.node.props.shader = t),
                  label: "Shader 扫描材质",
                  type: "toggle",
                  onCommit: e[127] || (e[127] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.material,
                  "onUpdate:modelValue": e[128] || (e[128] = (t) => n.node.props.material = t),
                  label: "模型材质",
                  type: "select",
                  options: [
                    { id: "original", name: "原始材质" },
                    { id: "glass", name: "光学玻璃" },
                    { id: "white", name: "建筑白模" },
                    { id: "metal", name: "金属质感" },
                    { id: "energy", name: "能量发光" }
                  ],
                  onCommit: e[129] || (e[129] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.ambient,
                  "onUpdate:modelValue": e[130] || (e[130] = (t) => n.node.props.ambient = t),
                  label: "环境光",
                  type: "range",
                  min: 0,
                  max: 5,
                  step: 0.1,
                  onCommit: e[131] || (e[131] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.directional,
                  "onUpdate:modelValue": e[132] || (e[132] = (t) => n.node.props.directional = t),
                  label: "平行光",
                  type: "range",
                  min: 0,
                  max: 8,
                  step: 0.1,
                  onCommit: e[133] || (e[133] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.shadows,
                  "onUpdate:modelValue": e[134] || (e[134] = (t) => n.node.props.shadows = t),
                  label: "柔和阴影",
                  type: "toggle",
                  onCommit: e[135] || (e[135] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.reflectionIntensity,
                  "onUpdate:modelValue": e[136] || (e[136] = (t) => n.node.props.reflectionIntensity = t),
                  label: "环境反射",
                  type: "range",
                  min: 0,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[137] || (e[137] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.exposure,
                  "onUpdate:modelValue": e[138] || (e[138] = (t) => n.node.props.exposure = t),
                  label: "镜头曝光",
                  type: "range",
                  min: 0.6,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[139] || (e[139] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.adaptiveQuality,
                  "onUpdate:modelValue": e[140] || (e[140] = (t) => n.node.props.adaptiveQuality = t),
                  label: "自适应性能",
                  type: "toggle",
                  onCommit: e[141] || (e[141] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.props.terrain,
                  "onUpdate:modelValue": e[142] || (e[142] = (t) => n.node.props.terrain = t),
                  label: "概念地形起伏",
                  type: "range",
                  min: 0,
                  max: 10,
                  step: 0.5,
                  onCommit: e[143] || (e[143] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                l("details", Wi, [
                  e[321] || (e[321] = l("summary", null, "初始视角与定点聚焦", -1)),
                  l("div", Ki, [
                    (r(!0), m(L, null, G(n.node.props.camera, (t, E) => (r(), F(g, {
                      key: "camera" + E,
                      modelValue: n.node.props.camera[E],
                      "onUpdate:modelValue": (P) => n.node.props.camera[E] = P,
                      label: "相机 " + ["X", "Y", "Z"][E],
                      min: -160,
                      max: 160,
                      step: 0.5,
                      onCommit: e[144] || (e[144] = (P) => a("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128)),
                    (r(!0), m(L, null, G(n.node.props.target, (t, E) => (r(), F(g, {
                      key: "target" + E,
                      modelValue: n.node.props.target[E],
                      "onUpdate:modelValue": (P) => n.node.props.target[E] = P,
                      label: "目标 " + ["X", "Y", "Z"][E],
                      min: -100,
                      max: 100,
                      step: 0.5,
                      onCommit: e[145] || (e[145] = (P) => a("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128))
                  ])
                ]),
                d(g, {
                  modelValue: n.node.props.quality,
                  "onUpdate:modelValue": e[146] || (e[146] = (t) => n.node.props.quality = t),
                  label: "渲染质量",
                  type: "select",
                  options: [
                    { id: "performance", name: "流畅 · 最高 30fps / 1×" },
                    { id: "balanced", name: "均衡 · 最高 30fps / 1.5×" },
                    { id: "high", name: "细腻 · 最高 60fps / 2×" }
                  ],
                  onCommit: e[147] || (e[147] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                n.node.type === "model" && (n.node.props.url || n.node.props.assetId || !n.node.props.sceneObjects?.length) ? (r(), m(L, { key: 7 }, [
                  d(g, {
                    modelValue: n.node.props.url,
                    "onUpdate:modelValue": e[148] || (e[148] = (t) => n.node.props.url = t),
                    label: "GLB / glTF 地址",
                    type: "text",
                    onCommit: e[149] || (e[149] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  l("button", {
                    class: "aw-secondary wide",
                    onClick: e[150] || (e[150] = (t) => a("assets"))
                  }, " 从素材库选择模型"),
                  d(g, {
                    modelValue: n.node.props.modelScale,
                    "onUpdate:modelValue": e[151] || (e[151] = (t) => n.node.props.modelScale = t),
                    label: "模型缩放",
                    type: "range",
                    min: 0.1,
                    max: 4,
                    step: 0.1,
                    onCommit: e[152] || (e[152] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.modelSpin,
                    "onUpdate:modelValue": e[153] || (e[153] = (t) => n.node.props.modelSpin = t),
                    label: "模型自转",
                    type: "toggle",
                    onCommit: e[154] || (e[154] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.modelAnimation,
                    "onUpdate:modelValue": e[155] || (e[155] = (t) => n.node.props.modelAnimation = t),
                    label: "播放模型动画",
                    type: "toggle",
                    onCommit: e[156] || (e[156] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.draco,
                    "onUpdate:modelValue": e[157] || (e[157] = (t) => n.node.props.draco = t),
                    label: "启用 Draco 解码",
                    type: "toggle",
                    onCommit: e[158] || (e[158] = (t) => a("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : n.node.type === "model" ? (r(), m("p", Xi, " 该自定义 3D 模型由「3D 场景编辑」以可编辑对象托管，可在场景编辑器中调整变换、材质、交互标签与剖面拆解。 ")) : h("", !0),
                l("details", Zi, [
                  e[322] || (e[322] = l("summary", null, "POI 标签与场景交互", -1)),
                  d(g, {
                    modelValue: n.node.props.showPOI,
                    "onUpdate:modelValue": e[159] || (e[159] = (t) => n.node.props.showPOI = t),
                    label: "显示空间标签",
                    type: "toggle",
                    onCommit: e[160] || (e[160] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  e[323] || (e[323] = l("p", { class: "aw-field-note" }, "预览中点击标签或模型区域，弹出数据卡片并平滑聚焦。", -1)),
                  n.node.type === "model" && (n.node.props.url || n.node.props.assetId || !n.node.props.sceneObjects?.length) ? (r(), m(L, { key: 0 }, [
                    ce(l("textarea", {
                      "onUpdate:modelValue": e[161] || (e[161] = (t) => k.value = t),
                      class: "aw-code-input",
                      rows: "7",
                      "aria-label": "POI 标签 JSON"
                    }, null, 512), [
                      [Ce, k.value]
                    ]),
                    l("button", {
                      class: "aw-secondary wide",
                      onClick: Re
                    }, " 应用 POI 标签 ")
                  ], 64)) : h("", !0)
                ]),
                n.node.type === "map" ? (r(), m(L, { key: 9 }, [
                  d(g, {
                    modelValue: n.node.props.mapEngine,
                    "onUpdate:modelValue": e[162] || (e[162] = (t) => n.node.props.mapEngine = t),
                    label: "地图引擎",
                    type: "select",
                    options: [
                      { id: "mapbox", name: "Mapbox · 3D 地理地图" },
                      { id: "leaflet", name: "Leaflet · 卫星 / OSM" }
                    ],
                    onCommit: e[163] || (e[163] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  n.node.props.mapEngine === "leaflet" ? (r(), m(L, { key: 0 }, [
                    d(g, {
                      modelValue: n.node.props.tileLayer,
                      "onUpdate:modelValue": e[164] || (e[164] = (t) => n.node.props.tileLayer = t),
                      label: "默认底图",
                      type: "select",
                      options: [
                        { id: "satellite", name: "Esri 卫星影像" },
                        { id: "street", name: "OpenStreetMap 街道" }
                      ],
                      onCommit: e[165] || (e[165] = (t) => a("record"))
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: n.node.props.gisOverlays,
                      "onUpdate:modelValue": e[166] || (e[166] = (t) => n.node.props.gisOverlays = t),
                      label: "监测点与覆盖范围",
                      type: "toggle",
                      onCommit: e[167] || (e[167] = (t) => a("record"))
                    }, null, 8, ["modelValue"]),
                    l("div", Yi, [
                      d(g, {
                        modelValue: n.node.props.lng,
                        "onUpdate:modelValue": e[168] || (e[168] = (t) => n.node.props.lng = t),
                        label: "经度",
                        min: -180,
                        max: 180,
                        step: 1e-3,
                        onCommit: e[169] || (e[169] = (t) => a("record"))
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: n.node.props.lat,
                        "onUpdate:modelValue": e[170] || (e[170] = (t) => n.node.props.lat = t),
                        label: "纬度",
                        min: -85,
                        max: 85,
                        step: 1e-3,
                        onCommit: e[171] || (e[171] = (t) => a("record"))
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: n.node.props.zoom,
                        "onUpdate:modelValue": e[172] || (e[172] = (t) => n.node.props.zoom = t),
                        label: "地图层级",
                        min: 1,
                        max: 20,
                        step: 0.1,
                        onCommit: e[173] || (e[173] = (t) => a("record"))
                      }, null, 8, ["modelValue"])
                    ]),
                    e[324] || (e[324] = l("p", { class: "aw-field-note" }, " 静态数据中填写 name、lat、lng、value、status，可选 radius（米），即可配置监测点与点击详情。底图需要联网。 ", -1))
                  ], 64)) : h("", !0)
                ], 64)) : h("", !0),
                n.node.type === "map" && n.node.props.mapEngine !== "leaflet" ? (r(), m("details", Qi, [
                  e[325] || (e[325] = l("summary", null, "Mapbox 地理数据", -1)),
                  e[326] || (e[326] = l("p", { class: "aw-field-note" }, " 输入公开的 pk Token，启用真实地图、建筑白模与 DEM。未连接时展示概念场景。 ", -1)),
                  d(g, {
                    modelValue: n.node.props.mapToken,
                    "onUpdate:modelValue": e[174] || (e[174] = (t) => n.node.props.mapToken = t),
                    label: "公开 Mapbox Token",
                    type: "password",
                    onCommit: e[175] || (e[175] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.mapStyle,
                    "onUpdate:modelValue": e[176] || (e[176] = (t) => n.node.props.mapStyle = t),
                    label: "地图样式 URL",
                    type: "text",
                    onCommit: e[177] || (e[177] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  l("div", _i, [
                    d(g, {
                      modelValue: n.node.props.lng,
                      "onUpdate:modelValue": e[178] || (e[178] = (t) => n.node.props.lng = t),
                      label: "经度",
                      min: -180,
                      max: 180,
                      step: 1e-3,
                      onCommit: e[179] || (e[179] = (t) => a("record"))
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: n.node.props.lat,
                      "onUpdate:modelValue": e[180] || (e[180] = (t) => n.node.props.lat = t),
                      label: "纬度",
                      min: -85,
                      max: 85,
                      step: 1e-3,
                      onCommit: e[181] || (e[181] = (t) => a("record"))
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: n.node.props.zoom,
                      "onUpdate:modelValue": e[182] || (e[182] = (t) => n.node.props.zoom = t),
                      label: "地图层级",
                      min: 1,
                      max: 22,
                      step: 0.1,
                      onCommit: e[183] || (e[183] = (t) => a("record"))
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: n.node.props.pitch,
                      "onUpdate:modelValue": e[184] || (e[184] = (t) => n.node.props.pitch = t),
                      label: "俯仰角",
                      min: 0,
                      max: 85,
                      onCommit: e[185] || (e[185] = (t) => a("record"))
                    }, null, 8, ["modelValue"])
                  ]),
                  d(g, {
                    modelValue: n.node.props.bearing,
                    "onUpdate:modelValue": e[186] || (e[186] = (t) => n.node.props.bearing = t),
                    label: "方位角",
                    min: -180,
                    max: 180,
                    onCommit: e[187] || (e[187] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.buildings,
                    "onUpdate:modelValue": e[188] || (e[188] = (t) => n.node.props.buildings = t),
                    label: "3D 建筑白模",
                    type: "toggle",
                    onCommit: e[189] || (e[189] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.props.dem,
                    "onUpdate:modelValue": e[190] || (e[190] = (t) => n.node.props.dem = t),
                    label: "DEM 地形",
                    type: "toggle",
                    onCommit: e[191] || (e[191] = (t) => a("record"))
                  }, null, 8, ["modelValue"])
                ])) : h("", !0)
              ], 64)) : h("", !0),
              H.value?.inspector ? (r(), F(xe(H.value.inspector), {
                key: 11,
                node: n.node,
                project: n.project,
                onRecord: e[192] || (e[192] = (t) => a("record")),
                onNotify: e[193] || (e[193] = (t) => a("notify", t))
              }, null, 40, ["node", "project"])) : h("", !0)
            ]),
            l("section", es, [
              l("h3", null, C(n.node.type === "header" ? "外层容器与边框" : "面板与边框"), 1),
              n.node.type !== "header" ? (r(), m(L, { key: 0 }, [
                d(g, {
                  modelValue: n.node.style.skin,
                  "onUpdate:modelValue": e[194] || (e[194] = (t) => n.node.style.skin = t),
                  label: "面板风格",
                  type: "select",
                  options: [
                    { id: "default", name: "简约通用" },
                    { id: "command", name: "全息指挥舱" },
                    { id: "precision", name: "精密生产控制台" },
                    { id: "botanical", name: "有机生态" },
                    { id: "orbital", name: "光学玻璃" }
                  ],
                  onCommit: e[195] || (e[195] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.style.background,
                  "onUpdate:modelValue": e[196] || (e[196] = (t) => n.node.style.background = t),
                  label: "面板背景",
                  type: "toggle",
                  onCommit: e[197] || (e[197] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.style.border,
                  "onUpdate:modelValue": e[198] || (e[198] = (t) => n.node.style.border = t),
                  label: "边框样式",
                  type: "select",
                  options: i(on),
                  onCommit: e[199] || (e[199] = (t) => a("record"))
                }, null, 8, ["modelValue", "options"]),
                d(g, {
                  modelValue: n.node.style.texture,
                  "onUpdate:modelValue": e[200] || (e[200] = (t) => n.node.style.texture = t),
                  label: "面板材质",
                  type: "select",
                  options: [
                    { id: "none", name: "纯净玻璃" },
                    { id: "grid", name: "精密网格" },
                    { id: "diagonal", name: "斜纹科技" },
                    { id: "image", name: "科技纹理图片" }
                  ],
                  onCommit: e[201] || (e[201] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.style.backgroundImage,
                  "onUpdate:modelValue": e[202] || (e[202] = (t) => n.node.style.backgroundImage = t),
                  label: "自定义面板背景 URL",
                  type: "text",
                  onCommit: e[203] || (e[203] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.style.bgOpacity,
                  "onUpdate:modelValue": e[204] || (e[204] = (t) => n.node.style.bgOpacity = t),
                  label: "背景强度",
                  type: "range",
                  min: 0,
                  max: 100,
                  unit: "%",
                  onCommit: e[205] || (e[205] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : h("", !0),
              n.node.type === "header" ? (r(), F(g, {
                key: 1,
                modelValue: n.node.style.border,
                "onUpdate:modelValue": e[206] || (e[206] = (t) => n.node.style.border = t),
                label: "边框样式",
                type: "select",
                options: i(on).filter((t) => t.id !== "solid"),
                onCommit: e[207] || (e[207] = (t) => a("record"))
              }, null, 8, ["modelValue", "options"])) : h("", !0),
              l("div", ts, [
                d(g, {
                  modelValue: n.node.style.radius,
                  "onUpdate:modelValue": e[208] || (e[208] = (t) => n.node.style.radius = t),
                  label: "圆角",
                  min: 0,
                  max: 80,
                  onCommit: e[209] || (e[209] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.style.padding,
                  "onUpdate:modelValue": e[210] || (e[210] = (t) => n.node.style.padding = t),
                  label: "内边距",
                  min: 0,
                  max: 100,
                  onCommit: e[211] || (e[211] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ]),
              n.node.type !== "header" || n.node.style.border !== "none" || n.node.style.glow > 0 ? (r(), F(g, {
                key: 2,
                "model-value": n.node.style.accent || i(rt).find((t) => t.id === n.project.theme)?.accent,
                label: n.node.type === "header" ? "边框与辉光颜色" : "强调颜色",
                type: "color",
                "onUpdate:modelValue": e[212] || (e[212] = (t) => n.node.style.accent = t),
                onCommit: e[213] || (e[213] = (t) => a("record"))
              }, null, 8, ["model-value", "label"])) : h("", !0),
              d(g, {
                modelValue: n.node.style.shadow,
                "onUpdate:modelValue": e[214] || (e[214] = (t) => n.node.style.shadow = t),
                label: "面板阴影",
                type: "range",
                min: 0,
                max: 80,
                unit: "px",
                onCommit: e[215] || (e[215] = (t) => a("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: n.node.style.glow,
                "onUpdate:modelValue": e[216] || (e[216] = (t) => n.node.style.glow = t),
                label: "局部辉光",
                type: "range",
                min: 0,
                max: 15,
                unit: "px",
                onCommit: e[217] || (e[217] = (t) => a("record"))
              }, null, 8, ["modelValue"])
            ]),
            n.node.type !== "header" ? (r(), m("details", ns, [
              e[328] || (e[328] = l("summary", null, "字体与细节", -1)),
              d(g, {
                modelValue: n.node.style.fontFamily,
                "onUpdate:modelValue": e[218] || (e[218] = (t) => n.node.style.fontFamily = t),
                label: "字体",
                type: "select",
                options: [
                  { id: "sans-serif", name: "系统无衬线" },
                  { id: "PingFang SC", name: "苹方" },
                  { id: "Microsoft YaHei", name: "微软雅黑" },
                  { id: "monospace", name: "等宽字体" },
                  { id: "serif", name: "衬线字体" }
                ],
                onCommit: e[219] || (e[219] = (t) => a("record"))
              }, null, 8, ["modelValue"]),
              l("div", ls, [
                d(g, {
                  modelValue: n.node.style.fontSize,
                  "onUpdate:modelValue": e[220] || (e[220] = (t) => n.node.style.fontSize = t),
                  label: "文字字号",
                  min: 8,
                  max: 160,
                  onCommit: e[221] || (e[221] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: n.node.style.fontWeight,
                  "onUpdate:modelValue": e[222] || (e[222] = (t) => n.node.style.fontWeight = t),
                  label: "字重",
                  type: "select",
                  options: [300, 400, 500, 600, 700],
                  onCommit: e[223] || (e[223] = (t) => a("record"))
                }, null, 8, ["modelValue"])
              ]),
              d(g, {
                "model-value": n.node.style.color || i(rt).find((t) => t.id === n.project.theme)?.text,
                label: "文字颜色",
                type: "color",
                "onUpdate:modelValue": e[224] || (e[224] = (t) => n.node.style.color = t),
                onCommit: e[225] || (e[225] = (t) => a("record"))
              }, null, 8, ["model-value"])
            ])) : h("", !0)
          ], 64)) : h("", !0),
          I.value === "data" && n.node.type !== "custom" ? (r(), m(L, { key: 2 }, [
            l("section", os, [
              l("h3", null, [
                e[329] || (e[329] = M("数据来源 ", -1)),
                d(i(wn), { size: 13 })
              ]),
              l("div", as, [
                (r(!0), m(L, null, G(f.value, (t) => (r(), m("button", {
                  key: t.id,
                  class: re({ active: n.node.data.kind === t.id }),
                  onClick: (E) => {
                    n.node.data.kind = t.id, a("record");
                  }
                }, C(t.name), 11, is))), 128))
              ]),
              n.node.data.kind === "static" ? (r(), m(L, { key: 0 }, [
                ce(l("textarea", {
                  "onUpdate:modelValue": e[226] || (e[226] = (t) => c.value = t),
                  class: "aw-code-input",
                  rows: "15",
                  spellcheck: "false",
                  "aria-label": "静态数据 JSON"
                }, null, 512), [
                  [Ce, c.value]
                ]),
                x.value ? (r(), m("p", ss, C(x.value), 1)) : h("", !0),
                l("button", {
                  class: "aw-primary wide",
                  onClick: Ye
                }, "应用数据")
              ], 64)) : n.node.data.kind === "sql" ? (r(), m(L, { key: 1 }, [
                i(me) ? h("", !0) : (r(), m("p", rs, " 当前为纯前端展示模式，暂未接入 SQL 后端服务。 ")),
                e[330] || (e[330] = l("p", { class: "aw-field-note" }, " 通过服务端安全查询你自己的 screen_metrics 数据表，支持 SELECT、筛选、聚合与排序。外部数据库可经 HTTP SQL 网关接入。 ", -1)),
                ce(l("textarea", {
                  "onUpdate:modelValue": e[227] || (e[227] = (t) => n.node.data.sql = t),
                  class: "aw-code-input",
                  rows: "6",
                  spellcheck: "false",
                  "aria-label": "SQL 查询",
                  onChange: e[228] || (e[228] = (t) => a("record"))
                }, null, 544), [
                  [Ce, n.node.data.sql]
                ]),
                d(g, {
                  modelValue: n.node.data.params,
                  "onUpdate:modelValue": e[229] || (e[229] = (t) => n.node.data.params = t),
                  label: "查询参数 JSON",
                  type: "text",
                  onCommit: e[230] || (e[230] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                i(me) ? (r(), m("button", {
                  key: 1,
                  class: "aw-secondary wide",
                  disabled: R.value || !i(me),
                  onClick: Ae
                }, C(i(me) ? R.value ? "正在写入 SQL 数据…" : "将当前静态数据写入 SQL 表" : "未连接后端（仅云端/联调模式可用）"), 9, ds)) : h("", !0)
              ], 64)) : (r(), m(L, { key: 2 }, [
                d(g, {
                  modelValue: n.node.data.url,
                  "onUpdate:modelValue": e[231] || (e[231] = (t) => n.node.data.url = t),
                  label: n.node.data.kind === "websocket" ? "WebSocket 地址" : "接口 URL",
                  type: "text",
                  onCommit: e[232] || (e[232] = (t) => a("record"))
                }, null, 8, ["modelValue", "label"]),
                l("button", {
                  class: "aw-inspector-link",
                  onClick: Ze
                }, [
                  e[331] || (e[331] = M(" 使用本地演示数据源 ", -1)),
                  d(i(Jt), { size: 12 })
                ]),
                e[332] || (e[332] = l("p", { class: "aw-field-note" }, " 支持变量：{{region}}、{{period}}。私有服务凭证请放在自己的 API 代理。 ", -1)),
                n.node.data.kind === "http" ? (r(), m(L, { key: 0 }, [
                  d(g, {
                    modelValue: n.node.data.method,
                    "onUpdate:modelValue": e[233] || (e[233] = (t) => n.node.data.method = t),
                    label: "请求方法",
                    type: "select",
                    options: ["GET", "POST"],
                    onCommit: e[234] || (e[234] = (t) => a("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: n.node.data.headers,
                    "onUpdate:modelValue": e[235] || (e[235] = (t) => n.node.data.headers = t),
                    label: "请求头 JSON",
                    type: "text",
                    onCommit: e[236] || (e[236] = (t) => a("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : h("", !0),
                d(g, {
                  modelValue: n.node.data.path,
                  "onUpdate:modelValue": e[237] || (e[237] = (t) => n.node.data.path = t),
                  label: "响应数组路径",
                  type: "text",
                  onCommit: e[238] || (e[238] = (t) => a("record"))
                }, null, 8, ["modelValue"]),
                e[333] || (e[333] = l("p", { class: "aw-field-note" }, " 例如 data.items；留空表示根数组。WebSocket 每条推送应为 JSON。 ", -1))
              ], 64)),
              n.node.data.kind !== "static" ? (r(), m(L, { key: 3 }, [
                n.node.data.kind !== "websocket" ? (r(), F(g, {
                  key: 0,
                  modelValue: n.node.data.poll,
                  "onUpdate:modelValue": e[239] || (e[239] = (t) => n.node.data.poll = t),
                  label: "自动刷新周期",
                  min: 5,
                  max: 86400,
                  unit: "s",
                  onCommit: e[240] || (e[240] = (t) => a("record"))
                }, null, 8, ["modelValue"])) : h("", !0),
                l("button", {
                  class: "aw-primary wide",
                  disabled: J.value || R.value,
                  onClick: Qe
                }, [
                  d(i(Jt), { size: 13 }),
                  M(C(J.value ? "正在测试…" : n.node.data.kind === "websocket" ? "测试 WebSocket 握手" : "测试连接"), 1)
                ], 8, us),
                A.value ? (r(), m("div", {
                  key: 1,
                  class: re(["aw-test-result", { error: !A.value.ok }])
                }, [
                  (r(), F(xe(A.value.ok ? i(bl) : i(zo)), { size: 13 })),
                  M(C(A.value.message) + " ", 1),
                  A.value.data ? (r(), m("pre", ms, C(JSON.stringify(A.value.data, null, 2)), 1)) : h("", !0)
                ], 2)) : h("", !0)
              ], 64)) : h("", !0)
            ]),
            l("section", ps, [
              e[334] || (e[334] = l("h3", null, "字段映射", -1)),
              d(g, {
                modelValue: n.node.data.fields.name,
                "onUpdate:modelValue": e[241] || (e[241] = (t) => n.node.data.fields.name = t),
                label: "名称字段",
                type: "text",
                onCommit: e[242] || (e[242] = (t) => a("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: n.node.data.fields.value,
                "onUpdate:modelValue": e[243] || (e[243] = (t) => n.node.data.fields.value = t),
                label: "数值字段",
                type: "text",
                onCommit: e[244] || (e[244] = (t) => a("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: n.node.data.fields.secondary,
                "onUpdate:modelValue": e[245] || (e[245] = (t) => n.node.data.fields.secondary = t),
                label: "对比字段",
                type: "text",
                onCommit: e[246] || (e[246] = (t) => a("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: n.node.data.maxRows,
                "onUpdate:modelValue": e[247] || (e[247] = (t) => n.node.data.maxRows = t),
                label: "最大数据行数",
                min: 1,
                max: 2e3,
                onCommit: e[248] || (e[248] = (t) => a("record"))
              }, null, 8, ["modelValue"])
            ])
          ], 64)) : h("", !0),
          I.value === "events" ? (r(), m("section", vs, [
            l("h3", null, [
              e[335] || (e[335] = M("交互与联动 ", -1)),
              d(i(gn), { size: 13 })
            ]),
            e[337] || (e[337] = l("p", { class: "aw-field-note" }, " 在实时预览中点击或悬浮此组件，触发其他组件更新。图表、列表与 POI 会传递选中数据。 ", -1)),
            (r(!0), m(L, null, G(n.node.events, (t, E) => (r(), m("div", {
              key: t.id,
              class: "aw-event-card"
            }, [
              l("div", null, [
                l("strong", null, "联动 " + C(E + 1), 1),
                l("button", {
                  "aria-label": "删除联动",
                  onClick: (P) => {
                    n.node.events.splice(E, 1), a("record");
                  }
                }, [
                  d(i(ft), { size: 12 })
                ], 8, ys)
              ]),
              d(g, {
                modelValue: t.on,
                "onUpdate:modelValue": (P) => t.on = P,
                label: "触发事件",
                type: "select",
                options: [
                  { id: "click", name: "点击" },
                  { id: "hover", name: "悬浮" }
                ],
                onCommit: e[249] || (e[249] = (P) => a("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              d(g, {
                modelValue: t.action,
                "onUpdate:modelValue": (P) => t.action = P,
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
                onCommit: e[250] || (e[250] = (P) => a("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              ["link", "emit"].includes(t.action) ? h("", !0) : (r(), F(g, {
                key: 0,
                modelValue: t.target,
                "onUpdate:modelValue": (P) => t.target = P,
                label: "目标组件",
                type: "select",
                options: [
                  { id: "*", name: "全部组件" },
                  ...n.project.nodes.filter((P) => P.id !== n.node.id).map((P) => ({ id: P.id, name: P.name }))
                ],
                onCommit: e[251] || (e[251] = (P) => a("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])),
              ["filter", "drill", "emit"].includes(t.action) ? (r(), F(g, {
                key: 1,
                modelValue: t.key,
                "onUpdate:modelValue": (P) => t.key = P,
                label: t.action === "drill" ? "子数据字段" : t.action === "emit" ? "事件名称" : "筛选字段",
                type: "text",
                onCommit: e[252] || (e[252] = (P) => a("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : h("", !0),
              ["filter", "link", "emit"].includes(t.action) ? (r(), F(g, {
                key: 2,
                modelValue: t.value,
                "onUpdate:modelValue": (P) => t.value = P,
                label: t.action === "link" ? "链接地址" : "取值表达式",
                type: "text",
                onCommit: e[253] || (e[253] = (P) => a("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : h("", !0),
              ["filter", "emit"].includes(t.action) ? (r(), m("small", cs, "$name / $value 表示选中项的数据。")) : h("", !0)
            ]))), 128)),
            l("button", {
              class: "aw-secondary wide",
              onClick: lt
            }, [
              d(i(We), { size: 13 }),
              e[336] || (e[336] = M("添加联动", -1))
            ])
          ])) : h("", !0)
        ]))
      ], 64)) : (r(), m("div", fs, [
        l("div", gs, [
          l("span", null, C(n.count > 1 ? "MULTIPLE SELECTION" : "CANVAS SETTINGS"), 1),
          l("h2", null, C(n.count > 1 ? "已选择 " + n.count + " 个组件" : "让画面，自成一格。"), 1),
          l("p", null, C(n.count > 1 ? "支持批量统一外观与尺寸，或使用工具栏对齐排列。" : "从主题开始，每一处细节都可调整。"), 1)
        ]),
        n.count > 1 && n.selected.length > 1 ? (r(), m("section", bs, [
          l("h3", null, [
            e[338] || (e[338] = M(" 批量样式与尺寸 ", -1)),
            l("span", null, "BATCH · " + C(n.selected.length), 1)
          ]),
          d(g, {
            modelValue: de.value,
            "onUpdate:modelValue": [
              e[254] || (e[254] = (t) => de.value = t),
              e[255] || (e[255] = (t) => ie("border", t))
            ],
            label: "统一边框",
            type: "select",
            options: i(on)
          }, null, 8, ["modelValue", "options"]),
          l("div", ws, [
            d(g, {
              modelValue: ae.value,
              "onUpdate:modelValue": e[256] || (e[256] = (t) => ae.value = t),
              label: "统一宽度",
              min: 20,
              max: n.project.width * 3,
              onCommit: e[257] || (e[257] = (t) => X("w", ae.value))
            }, null, 8, ["modelValue", "max"]),
            d(g, {
              modelValue: Ee.value,
              "onUpdate:modelValue": e[258] || (e[258] = (t) => Ee.value = t),
              label: "统一高度",
              min: 20,
              max: n.project.height * 3,
              onCommit: e[259] || (e[259] = (t) => X("h", Ee.value))
            }, null, 8, ["modelValue", "max"])
          ]),
          d(g, {
            modelValue: he.value,
            "onUpdate:modelValue": e[260] || (e[260] = (t) => he.value = t),
            label: "不透明度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[261] || (e[261] = (t) => ie("opacity", he.value))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: be.value,
            "onUpdate:modelValue": e[262] || (e[262] = (t) => be.value = t),
            label: "背景浓度",
            type: "range",
            min: 0,
            max: 100,
            unit: "%",
            onCommit: e[263] || (e[263] = (t) => ie("bgOpacity", be.value))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: ve.value,
            "onUpdate:modelValue": e[264] || (e[264] = (t) => ve.value = t),
            label: "圆角",
            type: "range",
            min: 0,
            max: 80,
            unit: "px",
            onCommit: e[265] || (e[265] = (t) => ie("radius", ve.value))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: ee.value,
            "onUpdate:modelValue": e[266] || (e[266] = (t) => ee.value = t),
            label: "文字字号",
            min: 8,
            max: 160,
            unit: "px",
            onCommit: e[267] || (e[267] = (t) => ie("fontSize", ee.value))
          }, null, 8, ["modelValue"]),
          l("div", ks, [
            d(g, {
              "model-value": oe.value || i(rt).find((t) => t.id === n.project.theme)?.text,
              label: "统一文字色",
              type: "color",
              "onUpdate:modelValue": e[268] || (e[268] = (t) => oe.value = t),
              onCommit: e[269] || (e[269] = (t) => ie("color", oe.value))
            }, null, 8, ["model-value"]),
            d(g, {
              "model-value": we.value || i(rt).find((t) => t.id === n.project.theme)?.accent,
              label: "统一强调色",
              type: "color",
              "onUpdate:modelValue": e[270] || (e[270] = (t) => we.value = t),
              onCommit: e[271] || (e[271] = (t) => ie("accent", we.value))
            }, null, 8, ["model-value"])
          ])
        ])) : h("", !0),
        l("section", hs, [
          e[339] || (e[339] = l("h3", null, [
            M("画布尺寸 "),
            l("span", null, "PX")
          ], -1)),
          l("div", xs, [
            d(g, {
              modelValue: n.project.width,
              "onUpdate:modelValue": e[272] || (e[272] = (t) => n.project.width = t),
              label: "宽度",
              min: 320,
              max: 15360,
              onCommit: e[273] || (e[273] = (t) => a("record"))
            }, null, 8, ["modelValue"]),
            d(g, {
              modelValue: n.project.height,
              "onUpdate:modelValue": e[274] || (e[274] = (t) => n.project.height = t),
              label: "高度",
              min: 240,
              max: 8640,
              onCommit: e[275] || (e[275] = (t) => a("record"))
            }, null, 8, ["modelValue"])
          ]),
          l("div", Cs, [
            (r(), m(L, null, G([
              ["1080P", 1920, 1080],
              ["4K", 3840, 2160],
              ["双联屏", 3840, 1080]
            ], ([t, E, P]) => l("button", {
              onClick: (Z) => S(E, P)
            }, C(t), 9, Vs)), 64))
          ]),
          d(g, {
            modelValue: n.project.fit,
            "onUpdate:modelValue": e[276] || (e[276] = (t) => n.project.fit = t),
            label: "屏幕适配",
            type: "select",
            options: [
              { id: "contain", name: "等比适应 · 完整显示" },
              { id: "cover", name: "等比铺满 · 裁切边缘" },
              { id: "width", name: "宽度自适应" },
              { id: "stretch", name: "全屏拉伸" }
            ],
            onCommit: e[277] || (e[277] = (t) => a("record"))
          }, null, 8, ["modelValue"])
        ]),
        l("section", $s, [
          l("h3", null, [
            e[340] || (e[340] = M(" 色彩主题 ", -1)),
            l("span", null, C(i(rt).length) + " THEMES", 1)
          ]),
          l("div", Ms, [
            (r(!0), m(L, null, G(i(rt), (t) => (r(), m("button", {
              key: t.id,
              class: re({ active: n.project.theme === t.id }),
              "aria-label": "主题 " + t.name,
              "aria-pressed": n.project.theme === t.id,
              onClick: (E) => {
                n.project.theme = t.id, a("record");
              }
            }, [
              l("span", {
                style: Ve({ background: t.bg })
              }, [
                (r(!0), m(L, null, G(t.palette.slice(0, 3), (E) => (r(), m("i", {
                  style: Ve({ background: E })
                }, null, 4))), 256)),
                n.project.theme === t.id ? (r(), F(i(bn), {
                  key: 0,
                  size: 12,
                  style: Ve({ color: t.accent })
                }, null, 8, ["style"])) : h("", !0)
              ], 4),
              l("small", null, C(t.name), 1)
            ], 10, Ss))), 128))
          ])
        ]),
        l("section", js, [
          e[341] || (e[341] = l("h3", null, "科技背景", -1)),
          d(g, {
            modelValue: n.project.background.type,
            "onUpdate:modelValue": e[278] || (e[278] = (t) => n.project.background.type = t),
            label: "动态背景",
            type: "select",
            options: i(ro),
            onCommit: e[279] || (e[279] = (t) => a("record"))
          }, null, 8, ["modelValue", "options"]),
          d(g, {
            "model-value": n.project.background.color || i(rt).find((t) => t.id === n.project.theme)?.bg,
            label: "背景底色",
            type: "color",
            "onUpdate:modelValue": e[280] || (e[280] = (t) => n.project.background.color = t),
            onCommit: e[281] || (e[281] = (t) => a("record"))
          }, null, 8, ["model-value"]),
          d(g, {
            modelValue: n.project.background.density,
            "onUpdate:modelValue": e[282] || (e[282] = (t) => n.project.background.density = t),
            label: "粒子密度",
            type: "range",
            min: 10,
            max: 100,
            onCommit: e[283] || (e[283] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.background.opacity,
            "onUpdate:modelValue": e[284] || (e[284] = (t) => n.project.background.opacity = t),
            label: "背景强度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[285] || (e[285] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.background.speed,
            "onUpdate:modelValue": e[286] || (e[286] = (t) => n.project.background.speed = t),
            label: "运动速度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.1,
            onCommit: e[287] || (e[287] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.background.image,
            "onUpdate:modelValue": e[288] || (e[288] = (t) => n.project.background.image = t),
            label: "背景图片 URL",
            type: "text",
            onCommit: e[289] || (e[289] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          l("button", {
            class: "aw-secondary wide",
            onClick: e[290] || (e[290] = (t) => a("assets"))
          }, "打开素材库"),
          n.project.background.assetId || n.project.background.image ? (r(), m("button", {
            key: 0,
            class: "aw-secondary wide",
            onClick: e[291] || (e[291] = (t) => a("clear-bg"))
          }, " 清除背景图 ")) : h("", !0)
        ]),
        l("section", Us, [
          e[342] || (e[342] = l("h3", null, [
            M("全局变量 "),
            l("span", null, "VARIABLES")
          ], -1)),
          e[343] || (e[343] = l("p", { class: "aw-field-note" }, " 供动态接口使用，如 {{region}}、{{period}}。 ", -1)),
          (r(!0), m(L, null, G(Object.keys(n.project.variables || {}), (t) => (r(), m("div", {
            key: t,
            class: "aw-var-row"
          }, [
            l("span", {
              class: "aw-var-key",
              title: t
            }, C(t), 9, Ls),
            ce(l("input", {
              "onUpdate:modelValue": (E) => n.project.variables[t] = E,
              "aria-label": "变量值 " + t,
              maxlength: "120",
              onChange: e[292] || (e[292] = (E) => a("record"))
            }, null, 40, zs), [
              [Ce, n.project.variables[t]]
            ]),
            l("button", {
              "aria-label": "删除变量 " + t,
              onClick: (E) => tt(t)
            }, [
              d(i(ft), { size: 12 })
            ], 8, Is)
          ]))), 128)),
          l("div", Es, [
            ce(l("input", {
              "onUpdate:modelValue": e[293] || (e[293] = (t) => Y.value = t),
              "aria-label": "新增变量名",
              placeholder: "变量名 (如 region)"
            }, null, 512), [
              [Ce, Y.value]
            ]),
            ce(l("input", {
              "onUpdate:modelValue": e[294] || (e[294] = (t) => D.value = t),
              "aria-label": "新增变量值",
              placeholder: "默认值 (如 shanghai)"
            }, null, 512), [
              [Ce, D.value]
            ]),
            l("button", {
              class: "aw-secondary",
              "aria-label": "添加变量",
              onClick: te
            }, [
              d(i(We), { size: 13 })
            ])
          ])
        ]),
        l("section", Ps, [
          e[346] || (e[346] = l("h3", null, [
            M("画面滤镜 "),
            l("span", null, "CINEMATIC")
          ], -1)),
          d(g, {
            modelValue: n.project.filters.glow,
            "onUpdate:modelValue": e[295] || (e[295] = (t) => n.project.filters.glow = t),
            label: "全局辉光 Glow",
            type: "range",
            min: 0,
            max: 10,
            step: 0.5,
            unit: "px",
            onCommit: e[296] || (e[296] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.filters.vignette,
            "onUpdate:modelValue": e[297] || (e[297] = (t) => n.project.filters.vignette = t),
            label: "暗角",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[298] || (e[298] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.filters.brightness,
            "onUpdate:modelValue": e[299] || (e[299] = (t) => n.project.filters.brightness = t),
            label: "亮度",
            type: "range",
            min: 0.3,
            max: 2,
            step: 0.05,
            onCommit: e[300] || (e[300] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.filters.contrast,
            "onUpdate:modelValue": e[301] || (e[301] = (t) => n.project.filters.contrast = t),
            label: "对比度",
            type: "range",
            min: 0.5,
            max: 2,
            step: 0.05,
            onCommit: e[302] || (e[302] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.filters.saturation,
            "onUpdate:modelValue": e[303] || (e[303] = (t) => n.project.filters.saturation = t),
            label: "饱和度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.05,
            onCommit: e[304] || (e[304] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: n.project.filters.hue,
            "onUpdate:modelValue": e[305] || (e[305] = (t) => n.project.filters.hue = t),
            label: "色相",
            type: "range",
            min: -180,
            max: 180,
            unit: "°",
            onCommit: e[306] || (e[306] = (t) => a("record"))
          }, null, 8, ["modelValue"]),
          l("details", As, [
            e[345] || (e[345] = l("summary", null, "高级色彩矩阵 · 4 × 5", -1)),
            l("div", Ts, [
              (r(!0), m(L, null, G(n.project.filters.matrix, (t, E) => ce((r(), m("input", {
                key: E,
                "onUpdate:modelValue": (P) => n.project.filters.matrix[E] = P,
                type: "number",
                min: "-3",
                max: "3",
                step: ".05",
                "aria-label": "色彩矩阵 " + (E + 1),
                onChange: e[307] || (e[307] = (P) => a("record"))
              }, null, 40, Ds)), [
                [
                  Ce,
                  n.project.filters.matrix[E],
                  void 0,
                  { number: !0 }
                ]
              ])), 128))
            ]),
            l("button", {
              class: "aw-secondary wide",
              onClick: u
            }, [
              d(i(na), { size: 12 }),
              e[344] || (e[344] = M("重置矩阵 ", -1))
            ])
          ])
        ]),
        l("div", Ns, [
          d(i(qo), { size: 14 }),
          e[347] || (e[347] = l("p", null, "配置实时生效。选中画布组件，可单独调整样式、数据与交互。", -1))
        ])
      ]))
    ]));
  }
}, Hs = { key: 0 }, Rs = {
  key: 0,
  d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18V49H8Z",
  fill: "currentColor",
  opacity: ".1"
}, Bs = {
  key: 1,
  fill: "none",
  stroke: "currentColor"
}, qs = {
  key: 0,
  cx: "60",
  cy: "30",
  r: "13",
  "stroke-width": ".6"
}, Js = {
  key: 1,
  x: "60",
  y: "34",
  fill: "currentColor",
  stroke: "none",
  "text-anchor": "middle",
  "font-size": "11"
}, Fs = { key: 2 }, Gs = ["font-size"], Ws = {
  key: 3,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": ".9"
}, Ks = { key: 4 }, Xs = ["transform"], Zs = ["width", "opacity"], Ys = {
  key: 5,
  fill: "none",
  stroke: "currentColor"
}, Qs = {
  key: 6,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.6",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, _s = {
  key: 7,
  fill: "none",
  stroke: "currentColor",
  opacity: ".6"
}, er = { key: 8 }, tr = ["x", "y", "height", "opacity"], nr = {
  __name: "MiniPreview",
  props: { type: String, color: { default: "#448f85" } },
  setup(n) {
    return (N, f) => (r(), m("svg", {
      class: "aw-mini-preview",
      viewBox: "0 0 120 60",
      "aria-hidden": "true",
      style: Ve({ color: n.color })
    }, [
      ["line", "area"].includes(n.type) ? (r(), m("g", Hs, [
        f[0] || (f[0] = l("path", {
          d: "M8 47H112M8 29H112M8 11H112",
          stroke: "currentColor",
          opacity: ".08"
        }, null, -1)),
        n.type === "area" ? (r(), m("path", Rs)) : h("", !0),
        f[1] || (f[1] = l("path", {
          d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, null, -1)),
        f[2] || (f[2] = l("path", {
          d: "M8 49L24 41L39 43L55 31L72 35L87 24L112 29",
          fill: "none",
          stroke: "currentColor",
          opacity: ".24",
          "stroke-width": "1.5"
        }, null, -1))
      ])) : ["donut", "pie", "progress", "gauge", "globe"].includes(n.type) ? (r(), m("g", Bs, [
        f[3] || (f[3] = l("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          opacity: ".12",
          "stroke-width": "7"
        }, null, -1)),
        f[4] || (f[4] = l("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          "stroke-width": "7",
          "stroke-dasharray": "80 132",
          transform: "rotate(-90 60 30)"
        }, null, -1)),
        n.type === "globe" ? (r(), m("circle", qs)) : (r(), m("text", Js, " 78% "))
      ])) : ["number", "clock", "text", "header"].includes(n.type) ? (r(), m("g", Fs, [
        l("text", {
          x: "60",
          y: "33",
          "text-anchor": "middle",
          fill: "currentColor",
          "font-size": n.type === "number" ? 23 : 16,
          "font-weight": "500"
        }, C(n.type === "number" ? "36,892" : n.type === "clock" ? "14:32:08" : n.type === "header" ? "智慧 · 未来" : "Aa 标题"), 9, Gs),
        f[5] || (f[5] = l("path", {
          d: "M35 45H85",
          stroke: "currentColor",
          opacity: ".2"
        }, null, -1))
      ])) : ["scene", "model", "map"].includes(n.type) ? (r(), m("g", Ws, [...f[6] || (f[6] = [
        l("path", {
          d: "M10 44L56 18L111 39L64 58Z",
          opacity: ".22"
        }, null, -1),
        l("path", { d: "M27 41V24L40 17L52 23V40L40 47ZM40 17V47M27 24L40 31L52 23M57 37V12L70 5L83 11V35L70 43ZM70 5V43M57 12L70 20L83 11M82 42V30L94 24L104 29V42L94 48ZM94 24V48M82 30L94 36L104 29" }, null, -1)
      ])])) : ["table", "ranking", "hbar"].includes(n.type) ? (r(), m("g", Ks, [
        (r(), m(L, null, G([83, 62, 72, 48], (y, a) => l("g", {
          transform: `translate(14 ${9 + a * 12})`
        }, [
          f[7] || (f[7] = l("circle", {
            cx: "0",
            cy: "3",
            r: "2",
            fill: "currentColor",
            opacity: ".3"
          }, null, -1)),
          f[8] || (f[8] = l("rect", {
            x: "9",
            width: "90",
            height: "6",
            rx: "2",
            fill: "currentColor",
            opacity: ".08"
          }, null, -1)),
          l("rect", {
            x: "9",
            width: y,
            height: "6",
            rx: "2",
            fill: "currentColor",
            opacity: 0.6 - a * 0.1
          }, null, 8, Zs)
        ], 8, Xs)), 64))
      ])) : n.type === "radar" ? (r(), m("g", Ys, [...f[9] || (f[9] = [
        l("path", {
          d: "M60 5L88 24L77 54H43L32 24ZM60 15L78 27L71 44H49L42 27Z",
          opacity: ".2"
        }, null, -1),
        l("path", {
          d: "M60 9L78 27L72 48L43 51L39 26Z",
          fill: "currentColor",
          "fill-opacity": ".13"
        }, null, -1)
      ])])) : n.type === "scada" ? (r(), m("g", Qs, [...f[10] || (f[10] = [
        ql('<rect x="12" y="14" width="22" height="32" rx="3" fill="currentColor" fill-opacity=".14"></rect><path d="M34 30H54M66 30H86"></path><circle cx="60" cy="30" r="8" fill="currentColor" fill-opacity=".16"></circle><path d="M57 26L64 30L57 34Z" fill="currentColor" stroke="none"></path><path d="M86 30V18H102"></path><rect x="96" y="12" width="12" height="12" rx="2" fill="currentColor" fill-opacity=".22"></rect><circle cx="23" cy="23" r="3" fill="currentColor" stroke="none"></circle>', 7)
      ])])) : ["image", "video", "svg"].includes(n.type) ? (r(), m("g", _s, [...f[11] || (f[11] = [
        l("rect", {
          x: "27",
          y: "8",
          width: "66",
          height: "44",
          rx: "4"
        }, null, -1),
        l("path", { d: "M29 45L48 28L61 39L75 23L91 40" }, null, -1),
        l("circle", {
          cx: "46",
          cy: "19",
          r: "4"
        }, null, -1)
      ])])) : (r(), m("g", er, [
        (r(), m(L, null, G([17, 31, 24, 42, 34, 48, 38], (y, a) => l("rect", {
          key: a,
          x: 15 + a * 13,
          y: 54 - y,
          width: "7",
          height: y,
          rx: "2",
          fill: "currentColor",
          opacity: 0.3 + a * 0.08
        }, null, 8, tr)), 64))
      ]))
    ], 4));
  }
}, lr = ["fill"], or = {
  x: "960",
  y: "76",
  "text-anchor": "middle",
  fill: "currentColor",
  "font-size": "28",
  "letter-spacing": "12"
}, ar = { key: 0 }, ir = ["x", "y", "width", "height", "rx"], sr = ["x", "y"], rr = ["x", "y"], dr = { key: 1 }, ur = ["x", "y", "width", "height", "rx"], mr = ["d"], pr = ["transform"], vr = ["y", "width", "opacity"], yr = ["x", "y", "height", "opacity"], cr = ["transform"], fr = {
  key: 0,
  rx: "370",
  ry: "135",
  fill: "none",
  stroke: "currentColor",
  "stroke-dasharray": "4 15",
  opacity: ".3"
}, gr = {
  key: 1,
  transform: "scale(1 .5) rotate(-30)"
}, br = ["x", "opacity"], wr = { key: 2 }, kr = ["transform"], hr = { key: 3 }, xr = { key: 4 }, Cr = ["x", "y"], Vr = ["cx", "cy"], $r = {
  key: 5,
  transform: "rotate(-12)"
}, Mr = ["d"], Sr = { key: 6 }, jr = ["transform"], Ur = ["d"], Lr = ["d"], zr = {
  __name: "TemplatePreview",
  props: { template: Object },
  setup(n) {
    const N = n, f = q(() => Bt(N.template.id)), y = q(() => $n(f.value.theme)), a = q(
      () => f.value.nodes.find((H) => ["scene", "globe", "map"].includes(H.type))
    ), b = [12, 31, 22, 46, 35, 55, 42, 61, 49, 70];
    return (H, I) => (r(), m("svg", {
      viewBox: "0 0 1920 1080",
      class: "aw-template-layout",
      "aria-hidden": "true",
      style: Ve({ color: n.template.color })
    }, [
      l("rect", {
        width: "1920",
        height: "1080",
        fill: y.value.bg
      }, null, 8, lr),
      I[16] || (I[16] = l("path", {
        d: "M0 100H580L650 135H1270L1340 100H1920M0 115H560M1360 115H1920",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "4",
        opacity: ".6"
      }, null, -1)),
      l("text", or, C(n.template.en), 1),
      (r(!0), m(L, null, G(f.value.nodes, (c) => (r(), m(L, {
        key: c.id
      }, [
        c.type === "number" ? (r(), m("g", ar, [
          l("rect", {
            x: c.x,
            y: c.y,
            width: c.w,
            height: c.h,
            rx: c.style.radius,
            fill: "currentColor",
            opacity: ".07"
          }, null, 8, ir),
          l("text", {
            x: c.x + 22,
            y: c.y + 35,
            "font-size": "16",
            fill: "currentColor",
            opacity: ".55"
          }, C(c.props.title), 9, sr),
          l("text", {
            x: c.x + 22,
            y: c.y + 85,
            "font-size": "45",
            fill: "#e6eff1"
          }, C(c.props.value.toLocaleString()), 9, rr)
        ])) : i(Mn).includes(c.type) || c.type === "table" || c.type === "ranking" ? (r(), m("g", dr, [
          l("rect", {
            x: c.x,
            y: c.y,
            width: c.w,
            height: c.h,
            rx: c.style.radius,
            fill: "currentColor",
            "fill-opacity": ".06",
            stroke: "currentColor",
            "stroke-opacity": ".22",
            "stroke-width": "2"
          }, null, 8, ur),
          l("path", {
            d: `M${c.x + 20} ${c.y + 34}H${c.x + c.w * 0.66}`,
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "5"
          }, null, 8, mr),
          l("g", {
            transform: `translate(${c.x + 25},${c.y + 60}) scale(${(c.w - 50) / 320},${(c.h - 90) / 160})`
          }, [
            ["donut", "gauge", "radar"].includes(c.type) ? (r(), m(L, { key: 0 }, [
              I[0] || (I[0] = l("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                opacity: ".15"
              }, null, -1)),
              I[1] || (I[1] = l("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                "stroke-dasharray": "255 377",
                transform: "rotate(-90 115 80)"
              }, null, -1)),
              I[2] || (I[2] = l("path", {
                d: "M225 40H310M225 80H290M225 120H300",
                stroke: "currentColor",
                "stroke-width": "7",
                opacity: ".45"
              }, null, -1))
            ], 64)) : ["area", "line"].includes(c.type) ? (r(), m(L, { key: 1 }, [
              I[3] || (I[3] = l("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30V160H0Z",
                fill: "currentColor",
                opacity: ".12"
              }, null, -1)),
              I[4] || (I[4] = l("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1))
            ], 64)) : ["hbar", "table", "ranking"].includes(c.type) ? (r(), m(L, { key: 2 }, G([280, 234, 260, 198], (x, J) => l("rect", {
              x: "0",
              y: J * 37,
              width: x,
              height: "11",
              rx: "3",
              fill: "currentColor",
              opacity: 0.65 - J * 0.1
            }, null, 8, vr)), 64)) : (r(), m(L, { key: 3 }, G(b, (x, J) => l("rect", {
              x: J * 32,
              y: 160 - x * 2,
              width: "19",
              height: x * 2,
              fill: "currentColor",
              opacity: 0.4 + J * 0.05
            }, null, 8, yr)), 64))
          ], 8, pr)
        ])) : h("", !0)
      ], 64))), 128)),
      a.value ? (r(), m("g", {
        key: 0,
        transform: `translate(${a.value.x + a.value.w * 0.5},${a.value.y + a.value.h * 0.59}) scale(${a.value.w / 850})`
      }, [
        n.template.id === "campus" ? (r(), m("ellipse", fr)) : h("", !0),
        I[15] || (I[15] = l("g", {
          transform: "scale(1 .46) rotate(-30)",
          fill: "none",
          stroke: "currentColor",
          "stroke-opacity": ".25",
          "stroke-width": "2"
        }, [
          l("rect", {
            x: "-270",
            y: "-200",
            width: "540",
            height: "400"
          }),
          l("path", { d: "M-270 -100H270M-270 0H270M-270 100H270M-150 -200V200M0 -200V200M150 -200V200" })
        ], -1)),
        n.template.id === "agriculture" ? (r(), m("g", gr, [
          (r(), m(L, null, G(5, (c) => l("rect", {
            x: -245 + (c - 1) * 70,
            y: "-160",
            width: "52",
            height: "330",
            rx: "6",
            fill: "currentColor",
            opacity: 0.16 + c * 0.05
          }, null, 8, br)), 64)),
          I[5] || (I[5] = l("rect", {
            x: "140",
            y: "-160",
            width: "100",
            height: "330",
            fill: "#75cbc5",
            opacity: ".3"
          }, null, -1))
        ])) : n.template.id === "industry" ? (r(), m("g", wr, [
          (r(), m(L, null, G(6, (c) => l("g", {
            transform: `translate(${c % 3 * 150 - 180},${Math.floor(c / 3) * 65 - 60})`
          }, [...I[6] || (I[6] = [
            l("path", {
              d: "M0 30V-20L30-45L60-20V30L30 50Z",
              fill: "#2b3035",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, -1),
            l("path", {
              d: "M30 15V-35L55-55L80-40",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "8"
            }, null, -1)
          ])], 8, kr)), 64))
        ])) : n.template.id === "regions" ? (r(), m("g", hr, [...I[7] || (I[7] = [
          l("path", {
            d: "M-310 -38L-265 -110L-196 -98L-158 -145L-96 -126L-30 -148L10 -105L96 -98L138 -158L213 -180L240 -124L320 -93L254 -32L279 20L218 67L194 132L116 145L89 100L24 118L-35 72L-124 82L-181 32L-245 40Z",
            fill: "#327cad",
            stroke: "currentColor",
            "stroke-width": "4"
          }, null, -1),
          l("path", {
            d: "M-155 -120L-124 82M-30 -148L-35 72M96 -98L89 100M194 -90L194 132M-260 -30H260M-200 30H230",
            fill: "none",
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "2"
          }, null, -1)
        ])])) : n.template.id === "gis" ? (r(), m("g", xr, [
          I[8] || (I[8] = l("rect", {
            x: "-355",
            y: "-200",
            width: "710",
            height: "400",
            fill: "#183c36"
          }, null, -1)),
          I[9] || (I[9] = l("path", {
            d: "M-355 100L355 -110M-200 -200L50 200M-355 -100L355 80",
            stroke: "#77ac8e",
            opacity: ".35",
            "stroke-width": "14"
          }, null, -1)),
          (r(), m(L, null, G(6, (c) => l("rect", {
            x: c % 3 * 180 - 290,
            y: Math.floor(c / 3) * 150 - 160,
            width: "120",
            height: "100",
            fill: "#358277",
            stroke: "currentColor",
            "stroke-dasharray": "8 6",
            "stroke-width": "3"
          }, null, 8, Cr)), 64)),
          (r(), m(L, null, G(3, (c) => l("circle", {
            cx: c * 170 - 340,
            cy: c % 2 ? 30 : -100,
            r: "10",
            fill: "currentColor"
          }, null, 8, Vr)), 64))
        ])) : n.template.id === "machine" ? (r(), m("g", $r, [
          I[10] || (I[10] = l("path", {
            d: "M-360 0H340",
            stroke: "currentColor",
            "stroke-width": "30"
          }, null, -1)),
          I[11] || (I[11] = l("rect", {
            x: "-120",
            y: "-100",
            width: "150",
            height: "200",
            rx: "28",
            fill: "#263850",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          I[12] || (I[12] = l("rect", {
            x: "125",
            y: "-78",
            width: "190",
            height: "156",
            rx: "20",
            fill: "#384f69",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          (r(), m(L, null, G(12, (c) => l("path", {
            d: `M${130 + c * 14} -72V72`,
            stroke: "currentColor",
            opacity: ".65",
            "stroke-width": "3"
          }, null, 8, Mr)), 64)),
          I[13] || (I[13] = l("ellipse", {
            cx: "-260",
            cy: "0",
            rx: "20",
            ry: "80",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "8"
          }, null, -1)),
          I[14] || (I[14] = l("path", {
            d: "M-280 -160V160M-310 0L-200 120M-300 10L-210 -130",
            stroke: "currentColor",
            "stroke-width": "18",
            opacity: ".4"
          }, null, -1))
        ])) : (r(), m("g", Sr, [
          (r(!0), m(L, null, G(n.template.id === "city" ? 20 : 6, (c) => (r(), m("g", {
            transform: `translate(${c % 5 * 110 - 220},${Math.floor(c / 5) * 45 - 70})`
          }, [
            l("path", {
              d: `M0 30V${-b[c % 10]}L30 ${-b[c % 10] - 15}L60 ${-b[c % 10]}V30L30 45Z`,
              fill: "#142b45",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, 8, Ur),
            l("path", {
              d: `M30 ${-b[c % 10] - 15}V45M0 ${-b[c % 10]}L30 ${-b[c % 10] + 15}L60 ${-b[c % 10]}`,
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              opacity: ".6"
            }, null, 8, Lr)
          ], 8, jr))), 256))
        ]))
      ], 8, cr)) : h("", !0)
    ], 4));
  }
}, St = "https://shanghai-city-observatory.brainy-pony-0848.chatgpt.site", Ht = "https://yinweinidongle.github.io";
async function i1(n, N = {}) {
  const f = yn(), y = window.open(St + "/?assistant=1&bridge=" + f, "_blank");
  if (!y) throw Error("请允许打开完整服务版窗口后重试");
  const a = (await Promise.all(n.assets.map((b) => cn("assets", b.id)))).filter(
    (b) => b?.blob
  );
  if (a.reduce((b, H) => b + H.blob.size, 0) > 100 * 1024 * 1024)
    throw Error("本机素材超过 100 MB，请导出项目包后在完整服务版导入");
  return new Promise((b, H) => {
    const I = setTimeout(() => {
      window.removeEventListener("message", c), H(Error("服务版已打开；未自动接收时可导入项目包"));
    }, 45e3);
    function c(x) {
      x.source !== y || x.origin !== St || x.data?.nonce !== f || (x.data.type === "astra:agent-ready" && y.postMessage(
        {
          type: "astra:agent-project",
          nonce: f,
          project: fn(n),
          assets: a,
          intent: N
        },
        St
      ), x.data.type === "astra:agent-received" && (clearTimeout(I), window.removeEventListener("message", c), b()));
    }
    window.addEventListener("message", c), y.postMessage({ type: "astra:agent-ping", nonce: f }, St);
  });
}
function Ir(n, N) {
  const f = new URLSearchParams(location.search).get("bridge");
  if (!f || !window.opener || location.origin !== St) return () => {
  };
  let y = !1;
  async function a(b) {
    if (!(b.source !== window.opener || b.origin !== Ht || b.data?.nonce !== f)) {
      if (b.data.type === "astra:agent-ping") {
        window.opener.postMessage({ type: "astra:agent-ready", nonce: f }, Ht);
        return;
      }
      if (!(b.data.type !== "astra:agent-project" || y)) {
        y = !0;
        try {
          const H = Ne(b.data.project), I = Array.isArray(b.data.assets) ? b.data.assets : [];
          if (I.length > 500 || I.reduce((c, x) => c + (x.blob?.size || 0), 0) > 100 * 1024 * 1024)
            throw Error("素材传输过大");
          for (const c of I)
            c.blob instanceof Blob && H.assets.some((x) => x.id === c.id) && await fl("assets", c);
          b.data.intent && typeof b.data.intent.prompt == "string" && sessionStorage.setItem(
            "astra:agent-intent",
            JSON.stringify({
              prompt: b.data.intent.prompt.slice(0, 3e3),
              mode: b.data.intent.mode,
              scope: b.data.intent.scope
            })
          ), await n(H), window.dispatchEvent(new Event("astra:agent-intent")), window.opener.postMessage({ type: "astra:agent-received", nonce: f }, Ht), history.replaceState({}, "", location.pathname + "?assistant=1");
        } catch (H) {
          N(H.message);
        }
      }
    }
  }
  return window.addEventListener("message", a), window.opener.postMessage({ type: "astra:agent-ready", nonce: f }, Ht), () => window.removeEventListener("message", a);
}
const Er = ["data-ui-theme"], Pr = { class: "aw-topbar" }, Ar = ["href"], Tr = { class: "aw-workspace-breadcrumb" }, Dr = { class: "aw-top-actions" }, Nr = { class: "aw-save-status" }, Or = ["title"], Hr = { class: "aw-workspace" }, Rr = {
  class: "aw-rail",
  "aria-label": "工作区导航"
}, Br = ["aria-label", "aria-pressed", "aria-expanded", "onClick"], qr = {
  id: "aw-library-panel",
  class: "aw-library",
  "aria-label": "资源面板"
}, Jr = { class: "aw-library-heading" }, Fr = { class: "aw-search" }, Gr = { class: "aw-component-categories" }, Wr = ["onClick"], Kr = { class: "aw-component-list" }, Xr = ["title", "onDragstart", "onClick"], Zr = {
  key: 0,
  class: "aw-empty-state"
}, Yr = { class: "aw-template-list" }, Qr = ["aria-label", "onClick"], _r = { key: 0 }, ed = { class: "aw-template-actions" }, td = ["href"], nd = ["onClick"], ld = { class: "aw-layer-list" }, od = ["onDragstart", "onDragover", "onDragleave", "onDrop"], ad = ["onClick", "onDblclick"], id = ["onKeydown", "onBlur"], sd = { key: 1 }, rd = ["aria-label", "onClick"], dd = ["aria-label", "onClick"], ud = {
  key: 0,
  class: "aw-empty-state"
}, md = ["disabled"], pd = { class: "aw-asset-list" }, vd = ["aria-label", "onClick"], yd = ["src", "alt"], cd = ["title"], fd = ["aria-label", "onClick"], gd = ["onClick"], bd = { class: "aw-project-list" }, wd = ["onClick"], kd = { class: "aw-item-actions" }, hd = ["aria-label", "onClick"], xd = ["aria-label", "onClick"], Cd = {
  key: 0,
  class: "aw-cloud-project-list"
}, Vd = ["onClick"], $d = { class: "aw-project-import" }, Md = { class: "aw-history-actions" }, Sd = { class: "aw-snapshot-create" }, jd = ["onKeydown"], Ud = ["disabled", "title"], Ld = { class: "aw-version-list" }, zd = ["onKeydown", "onBlur"], Id = { key: 1 }, Ed = { class: "aw-snapshot-actions" }, Pd = ["onClick"], Ad = ["aria-label", "onClick"], Td = ["aria-label", "onClick"], Dd = {
  key: 0,
  class: "aw-empty-state"
}, Nd = { class: "aw-main" }, Od = { class: "aw-document-bar" }, Hd = { class: "aw-doc-wrap" }, Rd = ["aria-expanded"], Bd = {
  key: 0,
  class: "aw-popup-menu"
}, qd = ["disabled"], Jd = {
  class: "aw-panel-tools",
  role: "group",
  "aria-label": "面板布局"
}, Fd = ["title", "aria-expanded"], Gd = ["aria-label", "title", "aria-pressed"], Wd = ["title", "aria-expanded", "aria-controls"], Kd = ["disabled"], Xd = ["disabled"], Zd = {
  key: 0,
  class: "aw-more-wrap"
}, Yd = {
  key: 0,
  class: "aw-popup-menu"
}, Qd = ["disabled"], _d = ["href"], eu = {
  class: "aw-edit-toolbar",
  role: "toolbar",
  "aria-label": "画布编辑工具"
}, tu = ["aria-pressed", "title"], nu = ["aria-pressed", "title"], lu = { class: "aw-align-wrap" }, ou = ["disabled", "aria-expanded"], au = {
  key: 0,
  class: "aw-popup-menu align-menu"
}, iu = ["aria-label", "title", "onClick"], su = ["disabled"], ru = ["disabled"], du = ["disabled"], uu = ["disabled"], mu = ["disabled"], pu = ["disabled"], vu = ["disabled"], yu = ["disabled"], cu = {
  key: 0,
  class: "aw-agent-draft-bar"
}, fu = ["title", "aria-label"], gu = ["title", "aria-expanded"], bu = {
  key: 1,
  class: "aw-workbench-loading"
}, wu = ["aria-label", "title", "aria-expanded"], ku = ["aria-label", "title", "aria-expanded", "aria-controls"], hu = {
  key: 0,
  class: "aw-panel-task-dot"
}, xu = { class: "aw-statusbar" }, Cu = {
  key: 0,
  class: "aw-toast-message",
  role: "status"
}, Vu = {
  class: "aw-dialog aw-preview-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "大屏实时预览"
}, $u = {
  class: "aw-dialog aw-publish-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "发布大屏"
}, Mu = ["disabled"], Su = { class: "aw-publish-body" }, ju = { class: "aw-publish-summary" }, Uu = { class: "aw-access-modes" }, Lu = ["onClick"], zu = {
  key: 0,
  class: "aw-publish-password"
}, Iu = { class: "aw-publish-note" }, Eu = {
  key: 1,
  class: "aw-signin-note"
}, Pu = ["href"], Au = {
  key: 2,
  class: "aw-form-error"
}, Tu = ["disabled"], Du = { class: "aw-publish-success" }, Nu = { class: "aw-share-link" }, Ou = ["value"], Hu = {
  key: 0,
  class: "aw-field-note"
}, Ru = ["href"], Bu = {
  class: "aw-dialog aw-help-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "快速上手"
}, qu = { class: "aw-help-links" }, Ju = ["href"], Fu = ["href"], Gu = ["href"], Wu = ["href"], Ku = ["href"], Xu = {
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
  setup(n, { expose: N, emit: f }) {
    const y = n, a = f, b = uo({
      storage: y.storage || void 0,
      request: y.request || void 0,
      transformResponse: y.transformResponse || void 0,
      assetBaseUrl: y.assetBaseUrl || void 0,
      registry: y.registry || void 0,
      components: y.components || void 0,
      resolveComponent: y.resolveComponent || void 0,
      features: y.features || void 0,
      uiTheme: y.uiTheme || void 0,
      onAction: (v) => a("widget-action", v)
    }), H = U(fo(y.uiTheme || b.uiTheme || Kn));
    function I() {
      H.value = Kn;
    }
    const c = q(() => ({
      ...y.embedded ? mo : {
        ...po,
        ai: me,
        publish: me
      },
      ...b.features || {},
      ...y.features || {}
    })), x = U(), J = Vt(() => import("./AgentPanel-NFdv8ddB.js"));
    let R = {};
    try {
      R = JSON.parse(localStorage.getItem("astra:workbench-panels") || "{}") || {};
    } catch {
    }
    const A = !y.embedded && c.value.ai && new URLSearchParams(location.search).get("assistant") === "1", k = U(
      typeof R.left == "boolean" ? R.left : window.innerWidth > 800
    ), $ = U(
      A || (typeof R.right == "boolean" ? R.right : window.innerWidth > 980)
    ), le = U(
      c.value.ai && (A || R.panel === "agent") ? "agent" : "inspector"
    ), Y = q(() => $.value && le.value === "agent"), D = q(() => $.value && le.value === "inspector"), de = q(() => !k.value && !$.value), he = U(Y.value), be = U(D.value), ve = U(!1), ee = Jl(null), oe = U(!0);
    let we = () => {
    }, ae = {
      left: typeof R.restore?.left == "boolean" ? R.restore.left : !0,
      right: typeof R.restore?.right == "boolean" ? R.restore.right : window.innerWidth > 980
    };
    function Ee() {
      c.value.ai && (he.value = !0, le.value = "agent", $.value = !0, window.innerWidth <= 800 && (k.value = !1));
    }
    function ie() {
      $.value = !1;
    }
    function X() {
      k.value = !k.value, k.value && window.innerWidth <= 800 && ($.value = !1);
    }
    function te() {
      $.value = !$.value, $.value && window.innerWidth <= 800 && (k.value = !1);
    }
    function tt() {
      D.value ? ie() : (le.value = "inspector", $.value = !0, window.innerWidth <= 800 && (k.value = !1));
    }
    function Be() {
      de.value ? (k.value = ae.left, $.value = ae.right, !k.value && !$.value && (k.value = !0), window.innerWidth <= 800 && $.value && (k.value = !1)) : (ae = { left: k.value, right: $.value }, k.value = !1, $.value = !1);
    }
    Le(Y, (v) => {
      v && (he.value = !0);
    }), Le(D, (v) => {
      v && (be.value = !0);
    }), Le([k, $, le], ([v, o, s]) => {
      try {
        localStorage.setItem(
          "astra:workbench-panels",
          JSON.stringify({ left: v, right: o, panel: s, restore: ae })
        );
      } catch {
      }
    });
    function Pe(v) {
      ee.value = v?.project || null, v && (oe.value = !0);
    }
    async function nt(v) {
      await Mt(), await u.commitAgentDraft(v.project, v.baseRevision), ee.value = null, u.notify("智能设计已应用，可整体撤销并继续手动编辑");
    }
    async function Me(v) {
      if (await Mt(), v !== z.value) throw Error("当前作品已有后续修改，请使用顶部撤销");
      u.undo(), ee.value = null, await Mt(), u.notify("已撤销本轮，上一版本完整保留");
    }
    const ze = Vt(() => import("./Studio-BMgVcnZP.js")), ue = U(""), $e = U(null), ke = U(!1), Oe = Vt(() => import("./CodeEditor-B7PzWHxR.js")), Ke = U(""), Xe = q(
      () => t.value ? ["scene", "model", "globe", "custom"].includes(t.value.type) ? t.value : null : p.value.nodes.find((v) => ["scene", "model", "globe", "custom"].includes(v.type))
    ), He = q(
      () => p.value.nodes.find((v) => v.id === Ke.value)
    );
    function Ze(v = Xe.value) {
      if (v) {
        if (v.locked) {
          u.notify("请先解锁组件再编辑代码");
          return;
        }
        Ke.value = v.id, K.value = "code";
      }
    }
    async function Ye(v) {
      const o = He.value;
      o && (o.props.codeWorkspace = v, u.record(), await u.save(), K.value = null, u.notify("代码已应用，可整体撤销并继续编辑"));
    }
    const Qe = Vt(() => import("./SceneEditor-Dn86AApy.js")), Ae = U(""), lt = Vt(() => import("./ScadaEditorModal-BXlnpx8e.js")), Re = U("");
    let S = y.project ? JSON.stringify(y.project) : "";
    const u = pa({
      storage: b.storage,
      registry: b.registry,
      initialProject: y.project,
      autoHydrate: !y.project,
      onSave: (v) => {
        S = JSON.stringify(v), a("save", v);
      },
      onChange: (v) => {
        S = JSON.stringify(v), a("change", v), a("update:project", v);
      }
    });
    Le(
      () => y.project,
      (v) => {
        if (!v) return;
        const o = JSON.stringify(v);
        o !== S && (S = o, u.setProject(v, { savePrevious: !1 }));
      }
    );
    const {
      project: p,
      selectedIds: e,
      selection: t,
      selected: E,
      ready: P,
      playing: Z,
      assetUrls: B,
      libraryAssets: Q,
      projects: pe,
      snapshots: Se,
      saveStatus: ot,
      toast: je,
      canUndo: w,
      canRedo: V,
      revision: z
    } = u, O = q(
      () => t.value ? ["scene", "model"].includes(t.value.type) ? t.value : null : p.value.nodes.find((v) => ["scene", "model"].includes(v.type))
    ), W = q(
      () => p.value.nodes.find((v) => v.id === Ae.value)
    );
    function _(v = O.value) {
      v && (Ae.value = v.id, K.value = "scene");
    }
    async function bt(v) {
      const o = W.value;
      o && (Object.assign(o.props, v), e.value = [o.id], u.record(), await u.save(), K.value = null, u.notify("场景已更新，原场景与大屏布局已保留"));
    }
    const Sn = q(
      () => t.value ? t.value.type === "scada" ? t.value : null : p.value.nodes.find((v) => v.type === "scada")
    ), Ft = q(
      () => p.value.nodes.find((v) => v.id === Re.value)
    );
    function jn(v = Sn.value) {
      v && (Re.value = v.id, K.value = "scada");
    }
    async function Un(v, o = !0) {
      const s = Ft.value;
      if (!s) return;
      const { nodeStyle: j, ...ne } = v || {};
      Object.assign(s.props, ne), j && typeof j == "object" && Object.assign(s.style, j), e.value = [s.id], u.record(), await u.save(), o && (K.value = null, u.notify("组态已更新，大屏布局已保留"));
    }
    const Gt = q(
      () => p.value.nodes.find((v) => v.id === ue.value)
    );
    function Wt(v = t.value?.type === "header" ? t.value : p.value.nodes.find((s) => s.type === "header"), o = null) {
      ue.value = v?.id || "", $e.value = JSON.parse(
        JSON.stringify(
          o || yl(v || { props: {}, style: {} }, Ct.value)
        )
      ), K.value = "header";
    }
    function xl(v) {
      const o = u.raw(), s = o.nodes.find((j) => j.id === ue.value);
      if (s) s.props.headerConfig = v;
      else {
        const j = vn("header", { x: 0, y: 0, w: o.width });
        j.props.headerConfig = v, o.nodes.push(j);
      }
      return o;
    }
    async function Cl(v) {
      if (!ke.value) {
        ke.value = !0;
        try {
          const o = Gt.value || vn("header", { x: 0, y: 0, w: p.value.width });
          Rt(o, v), Gt.value || p.value.nodes.push(o), e.value = [o.id], u.record(), await u.save(), K.value = null, u.notify(
            ot.value === "保存失败，请导出备份" ? "Header 已应用，本机保存失败，请导出配置备份" : "Header 已应用，背景、光轨与文字配置已完整保存"
          );
        } catch (o) {
          u.notify(o.message);
        } finally {
          ke.value = !1;
        }
      }
    }
    const se = U(
      !y.embedded && new URLSearchParams(location.search).get("panel") === "templates" ? "templates" : "components"
    ), wt = U("全部"), kt = U(""), Te = U(), Kt = U(), Xt = U(), K = U(null), qe = U(!1), _e = U(!1), De = U(!1), fe = U(null), Lt = U(""), at = U(""), dt = U(""), ut = U(""), zt = U(""), mt = U(""), It = U(""), ht = U(null), Et = U([]), Zt = U([]), ye = U(!1), et = U("public"), xt = U(""), pt = U(""), it = U("");
    U(!1);
    let Yt = null, Ln = null, st = null;
    const Pt = /* @__PURE__ */ new Map(), zn = q(
      () => [
        { id: "components", name: "组件", icon: sn, enabled: !0 },
        {
          id: "templates",
          name: "模板",
          icon: ll,
          enabled: c.value.templates
        },
        { id: "layers", name: "图层", icon: Jo, enabled: !0 },
        { id: "assets", name: "素材", icon: Bo, enabled: !0 },
        { id: "projects", name: "项目", icon: tl, enabled: c.value.projects },
        { id: "history", name: "历史", icon: dn, enabled: c.value.snapshots }
      ].filter((v) => v.enabled)
    ), Qt = q(() => vo(b.registry)), Vl = q(() => {
      const v = ["全部", "基础", "图表", "空间", "组态", "信息", "装饰", "媒体"], o = [
        ...new Set(Qt.value.map((s) => s.category).filter((s) => s && !v.includes(s)))
      ];
      return [...v, ...o];
    }), In = q(
      () => Qt.value.filter(
        (v) => (wt.value === "全部" || v.category === wt.value) && (v.name + v.description).includes(kt.value)
      )
    ), En = q(
      () => p.value.nodes.filter((v) => v.data?.kind && v.data.kind !== "static").length
    );
    q(() => Dt.find((v) => v.id === p.value.templateId));
    const Ct = q(() => $n(p.value.theme)), _t = q(() => p.value.nodes.length), $l = q(() => Qt.value.length), vt = q(() => !!ht.value?.user);
    async function Ml() {
      if (me)
        try {
          const v = await fetch(Ge("/api/session"));
          v.ok && (ht.value = await v.json());
        } catch {
        }
    }
    async function Sl(v) {
      try {
        const o = await fetch(Ge("/api/projects/" + v)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await u.setProject(s.project);
      } catch (o) {
        u.notify(o.message);
      }
    }
    async function At(v, o = !1) {
      if (o && se.value === v && k.value) {
        k.value = !1;
        return;
      }
      if (se.value !== v && (kt.value = ""), se.value = v, k.value = !0, window.innerWidth <= 800 && ($.value = !1), v === "projects" && (await u.save(), pe.value = (await b.storage.listProjects().catch(() => [])).sort(
        (s, j) => (j.updatedAt || 0) - (s.updatedAt || 0)
      ), vt.value))
        try {
          const s = await fetch(Ge("/api/projects"));
          s.ok && (Zt.value = await s.json());
        } catch {
        }
      if (v === "history" && vt.value)
        try {
          const s = await fetch(Ge("/api/versions?projectId=" + p.value.id));
          s.ok && (Et.value = await s.json());
        } catch {
        }
    }
    function en(v, o) {
      return u.add(v, o);
    }
    function jl(v, o) {
      v.dataTransfer.setData("astra/component", o.type), v.dataTransfer.effectAllowed = "copy";
    }
    function Ul(v) {
      v.visible = !v.visible, u.record();
    }
    function Pn(v) {
      v.locked = !v.locked, v.locked && (e.value = e.value.filter((o) => o !== v.id)), u.record();
    }
    function Ll(v) {
      return B.value[v.id] ? B.value[v.id] : (!Pt.has(v.id) && v.blob && Pt.set(v.id, URL.createObjectURL(v.blob)), Pt.get(v.id) || v.url || "");
    }
    async function zl(v) {
      const o = [...v.target.files];
      if (v.target.value = "", !!o.length) {
        ye.value = !0;
        try {
          await u.addAssets(o);
        } catch (s) {
          u.notify(s.message);
        } finally {
          ye.value = !1;
        }
      }
    }
    async function Il(v) {
      const o = v.target.files?.[0];
      if (v.target.value = "", !!o)
        try {
          if (o.name.endsWith(".zip"))
            await u.setProject(await va(o)), Q.value = await b.storage.listAssets().catch(() => []);
          else {
            if (o.size > 8 * 1024 * 1024) throw Error("配置文件最大 8 MB");
            await u.setProject(Ne(JSON.parse(await o.text()), { registry: b.registry }));
          }
          u.notify("项目已恢复，可继续设计");
        } catch (s) {
          u.notify(s.message);
        }
    }
    function An() {
      const v = fn(u.raw());
      xn(
        new Blob([JSON.stringify(v, null, 2)], { type: "application/json" }),
        v.name + ".astra.json"
      ), _e.value = !1, u.notify("项目配置已导出");
    }
    async function Tn() {
      ye.value = !0;
      try {
        const v = fn(u.raw()), o = [
          { name: "screen.astra.json", content: JSON.stringify(v, null, 2) },
          {
            name: "README.md",
            content: `# Astra 大屏项目

在 Astra Studio 中导入 screen.astra.json。也可以直接导入整个 .astra.zip 项目包，素材会自动恢复。

预览入口：` + location.origin + Ue("/") + `

该包包含可编辑布局、样式、数据源和交互配置；HTTP/SQL/WebSocket 仍需要相应数据服务。私有请求头未导出。
`
          }
        ];
        for (const s of v.assets) {
          const j = Q.value.find((Je) => Je.id === s.id), ne = j?.blob ? j : await cn("assets", s.id).catch(() => null);
          ne?.blob && o.push({
            name: "assets/" + s.id + "-" + s.name.replace(/[^\w.\u4e00-\u9fff-]/g, "_"),
            content: new Uint8Array(await ne.blob.arrayBuffer())
          });
        }
        xn(kl(o), v.name + ".astra.zip"), u.notify("可编辑项目与素材已打包");
      } catch (v) {
        u.notify(v.message);
      } finally {
        ye.value = !1, _e.value = !1;
      }
    }
    async function Tt() {
      await u.snapshot(Lt.value), Lt.value = "";
    }
    function Dn() {
      st && (clearTimeout(st), st = null, u.record("微调组件位置"));
    }
    function Nn() {
      qe.value = !1, _e.value = !1, De.value = !1, fe.value = null;
    }
    function On(v) {
      const o = v.target;
      o?.closest?.(".aw-more-wrap") || (_e.value = !1), o?.closest?.(".aw-align-wrap") || (qe.value = !1), o?.closest?.(".aw-doc-wrap") || (De.value = !1), o?.closest?.(".aw-context-menu") || (fe.value = null);
    }
    function El(v) {
      Nn();
      const o = Math.max(12, window.innerWidth - 190), s = Math.max(12, window.innerHeight - 280);
      fe.value = {
        x: Math.min(v.x, o),
        y: Math.min(v.y, s)
      };
    }
    async function tn() {
      await u.save(), window.open(
        Ue("/player?local=" + encodeURIComponent(p.value.id)),
        "_blank",
        "noopener"
      );
    }
    function Pl(v) {
      ut.value = v.id, zt.value = v.name;
    }
    function Hn(v) {
      if (ut.value !== v.id) return;
      const o = zt.value.trim().slice(0, 60);
      ut.value = "", o && o !== v.name && (v.name = o, u.record("重命名组件"));
    }
    function Al(v) {
      at.value && at.value !== v.id && u.moveLayer(at.value, v.id), at.value = "", dt.value = "";
    }
    function Tl(v) {
      mt.value = v.id, It.value = v.name;
    }
    async function Rn(v) {
      if (mt.value !== v.id) return;
      const o = It.value.trim();
      mt.value = "", o && o !== v.name && await u.renameSnapshot(v.id, o);
    }
    async function Dl() {
      if (!vt.value) {
        K.value = "publish";
        return;
      }
      ye.value = !0;
      try {
        const v = await fetch(Ge("/api/versions"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: u.raw(),
            name: "云端快照 " + (/* @__PURE__ */ new Date()).toLocaleString("zh-CN")
          })
        }), o = await v.json();
        if (!v.ok) throw Error(o.error);
        Et.value.unshift(o), u.notify("云端快照已保存");
      } catch (v) {
        u.notify(v.message);
      } finally {
        ye.value = !1;
      }
    }
    async function Nl(v) {
      try {
        const o = await fetch(Ge("/api/versions/" + v.id)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await u.restoreSnapshot({ project: s.project });
      } catch (o) {
        u.notify(o.message);
      }
    }
    async function Ol() {
      if (it.value = "", !vt.value) {
        it.value = "请先登录，发布记录与素材会保存在你的账号下。";
        return;
      }
      if (et.value === "password" && xt.value.length < 6) {
        it.value = "查看密码至少 6 位";
        return;
      }
      ye.value = !0;
      try {
        await u.save();
        for (const s of p.value.assets) {
          if (s.cloud) continue;
          const j = await cn("assets", s.id);
          if (j?.blob) {
            const ne = new FormData();
            ne.set("file", j.blob, s.name), ne.set("id", s.id), ne.set("projectId", p.value.id);
            const Je = await fetch(Ge("/api/assets"), { method: "POST", body: ne }), Ie = await Je.json();
            if (!Je.ok) throw Error(Ie.error);
            s.cloud = !0, s.url = Ie.url;
          }
        }
        const v = await fetch(Ge("/api/publish"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: u.raw(),
            mode: et.value,
            password: et.value === "password" ? xt.value : void 0
          })
        }), o = await v.json();
        if (!v.ok) throw Error(o.error);
        pt.value = o.url, xt.value = "", u.notify("大屏已发布，历史版本已自动保存");
      } catch (v) {
        it.value = v.message || "发布失败，请重试";
      } finally {
        ye.value = !1;
      }
    }
    async function Hl() {
      try {
        await yo(pt.value), u.notify("分享链接已复制");
      } catch {
        u.notify("请选中链接复制");
      }
    }
    function Rl() {
      a("preview", u.raw()), K.value = "preview";
    }
    function Bl() {
      c.value.publish && (a("publish", u.raw()), K.value = "publish", pt.value = "", it.value = "");
    }
    function Bn(v) {
      if (y.embedded && x.value && document.activeElement && document.activeElement !== document.body && !x.value.contains(document.activeElement) || K.value === "header") return;
      if (ee.value && oe.value && !/INPUT|TEXTAREA|SELECT/.test(v.target.tagName)) {
        (v.metaKey || v.ctrlKey) && v.key.toLowerCase() === "s" && (v.preventDefault(), u.notify("当前为智能草稿，点击应用后保存到项目"));
        return;
      }
      if (v.key === "Escape") {
        K.value = null, Nn(), ut.value = "", mt.value = "";
        return;
      }
      if (K.value) {
        if (v.key === "Tab") {
          const j = document.querySelector(".aw-dialog"), ne = [
            ...j?.querySelectorAll(
              'button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]'
            ) || []
          ];
          v.shiftKey && document.activeElement === ne[0] ? (v.preventDefault(), ne.at(-1)?.focus()) : !v.shiftKey && document.activeElement === ne.at(-1) && (v.preventDefault(), ne[0]?.focus());
        }
        return;
      }
      if (/INPUT|TEXTAREA|SELECT/.test(v.target.tagName) || v.target.isContentEditable) return;
      const o = v.metaKey || v.ctrlKey, s = v.key.toLowerCase();
      if (o && s === "z")
        v.preventDefault(), Dn(), v.shiftKey ? u.redo() : u.undo();
      else if (o && s === "y")
        v.preventDefault(), Dn(), u.redo();
      else if (o && s === "a")
        v.preventDefault(), e.value = p.value.nodes.filter((j) => !j.locked && j.visible).map((j) => j.id);
      else if (o && s === "d")
        v.preventDefault(), u.duplicate();
      else if (o && s === "g")
        v.preventDefault(), v.shiftKey ? u.ungroup() : u.group();
      else if (o && s === "c")
        Yt = JSON.parse(JSON.stringify(E.value)), u.notify("组件已复制");
      else if (o && s === "v" && Yt) {
        const j = /* @__PURE__ */ new Map(), ne = Yt.map((Je) => {
          const Ie = structuredClone(Je);
          return Ie.id = yn(), Ie.x += 30, Ie.y += 30, Ie.group && (j.has(Ie.group) || j.set(Ie.group, yn()), Ie.group = j.get(Ie.group)), Ie;
        });
        p.value.nodes.push(...ne), e.value = ne.map((Je) => Je.id), u.record();
      } else if (o && s === "s")
        v.preventDefault(), u.save(), u.notify("设计已保存到本机");
      else if (["Delete", "Backspace"].includes(v.key))
        v.preventDefault(), u.remove();
      else if (v.key.startsWith("Arrow") && E.value.length) {
        v.preventDefault();
        const j = v.shiftKey ? 10 : 1;
        E.value.filter((ne) => !ne.locked).forEach((ne) => {
          v.key === "ArrowLeft" && (ne.x -= j), v.key === "ArrowRight" && (ne.x += j), v.key === "ArrowUp" && (ne.y -= j), v.key === "ArrowDown" && (ne.y += j);
        }), clearTimeout(st), st = setTimeout(() => {
          st = null, u.record("微调组件位置");
        }, 450);
      } else s === "v" && Te.value ? Te.value.hand = !1 : s === "h" && Te.value ? Te.value.hand = !Te.value.hand : s === "?" && (K.value = "help");
    }
    return Le(K, async (v) => {
      y.embedded || (document.body.style.overflow = v ? "hidden" : ""), v ? (Ln = document.activeElement, await Mt(), (x.value || document).querySelector(
        v === "header" ? ".header-studio.is-embedded button" : ".aw-dialog button,.aw-dialog input,.aw-dialog a"
      )?.focus()) : Ln?.focus?.();
    }), Le(P, async (v) => {
      if (!v || (a("ready", {
        save: u.save,
        getProject: u.raw,
        setProject: u.setProject,
        undo: u.undo,
        redo: u.redo,
        applyTemplate: u.applyTemplate,
        notify: u.notify
      }), y.embedded)) return;
      const o = new URLSearchParams(location.search), s = o.get("template");
      if (o.get("headerImport") === "1") {
        try {
          const j = JSON.parse(sessionStorage.getItem("astra:header-transfer") || "null");
          j?.config && Date.now() - j.createdAt < 36e5 ? Wt(void 0, gl(j.config)) : u.notify("Header 设计已过期，请从设计器重新传递");
        } catch {
          u.notify("Header 配置读取失败，可通过导入配置恢复");
        }
        sessionStorage.removeItem("astra:header-transfer"), history.replaceState({}, "", Ue("/"));
        return;
      }
      s && Dt.some((j) => j.id === s) && (await u.applyTemplate(s), se.value = "templates", k.value = !0, history.replaceState({}, "", location.pathname + "?panel=templates"));
    }), pl(() => {
      document.addEventListener("keydown", Bn), window.addEventListener("pointerdown", On), y.embedded || (Ml(), we = Ir(async (v) => {
        for (; !P.value; ) await new Promise((o) => setTimeout(o, 40));
        await u.setProject(v), Ee(), u.notify("已接收当前项目与素材，可继续智能创作");
      }, u.notify));
    }), Vn(() => {
      clearTimeout(st), we(), document.removeEventListener("keydown", Bn), window.removeEventListener("pointerdown", On), y.embedded || (document.body.style.overflow = ""), yt([...Pt.values()]);
    }), N({
      save: u.save,
      getProject: u.raw,
      setProject: u.setProject,
      undo: u.undo,
      redo: u.redo,
      applyTemplate: u.applyTemplate,
      notify: u.notify,
      setUiTheme: I,
      uiTheme: H
    }), (v, o) => (r(), m("div", {
      ref_key: "rootEl",
      ref: x,
      class: re(["astra-workbench", [
        n.embedded ? "is-embedded" : "is-standalone",
        {
          "library-collapsed": !k.value,
          "inspector-collapsed": !$.value,
          "agent-open": Y.value,
          "is-readonly": n.readonly
        }
      ]]),
      "data-ui-theme": H.value
    }, [
      l("header", Pr, [
        nn(v.$slots, "brand", {}, () => [
          n.embedded ? (r(), m("button", {
            key: 1,
            type: "button",
            class: "aw-brand",
            "aria-label": "返回",
            onClick: o[0] || (o[0] = (s) => a("exit"))
          }, [
            l("span", null, [
              d(i(sn), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[92] || (o[92] = l("strong", null, [
              M("astra"),
              l("span", null, "studio")
            ], -1)),
            o[93] || (o[93] = l("i", null, "2.0", -1))
          ])) : (r(), m("a", {
            key: 0,
            class: "aw-brand",
            href: i(Ue)("/"),
            "aria-label": "Astra Studio 首页"
          }, [
            l("span", null, [
              d(i(sn), {
                size: 21,
                "stroke-width": 1.6
              })
            ]),
            o[90] || (o[90] = l("strong", null, [
              M("astra"),
              l("span", null, "studio")
            ], -1)),
            o[91] || (o[91] = l("i", null, "2.0", -1))
          ], 8, Ar))
        ]),
        l("div", Tr, [
          nn(v.$slots, "breadcrumb", {}, () => [
            o[94] || (o[94] = l("span", null, "我的工作空间", -1)),
            d(i(gt), { size: 12 }),
            o[95] || (o[95] = l("strong", null, "大屏设计器", -1))
          ])
        ]),
        l("div", Dr, [
          c.value.ai ? (r(), m("button", {
            key: 0,
            class: re(["aw-copilot-launch", { "is-running": ve.value }]),
            "aria-label": "打开大屏设计智能体",
            onClick: Ee
          }, [
            d(i(ul), { size: 14 }),
            o[96] || (o[96] = l("span", null, "智能创作", -1))
          ], 2)) : h("", !0),
          c.value.templates ? (r(), m("button", {
            key: 1,
            class: "aw-template-explore",
            onClick: o[1] || (o[1] = (s) => At("templates"))
          }, [
            d(i(ll), { size: 13 }),
            o[97] || (o[97] = M("行业模板 ", -1)),
            o[98] || (o[98] = l("i", null, "NEW", -1))
          ])) : h("", !0),
          l("span", Nr, [
            o[99] || (o[99] = l("i", null, null, -1)),
            M(C(i(ot)), 1)
          ]),
          l("button", {
            class: "aw-secondary",
            onClick: Rl
          }, [
            d(i(_n), { size: 14 }),
            o[100] || (o[100] = M("预览", -1))
          ]),
          c.value.publish ? (r(), m("button", {
            key: 2,
            class: "aw-primary",
            onClick: Bl
          }, [
            d(i(un), { size: 14 }),
            o[101] || (o[101] = M("发布大屏", -1))
          ])) : h("", !0),
          nn(v.$slots, "toolbar-actions", {
            project: i(p),
            save: i(u).save,
            raw: i(u).raw
          }),
          n.embedded ? h("", !0) : (r(), m("button", {
            key: 3,
            class: "aw-avatar",
            title: i(me) ? ht.value?.user?.name || "登录以同步云端项目" : "本地独立工作空间 · 打开项目管理",
            onClick: o[2] || (o[2] = (s) => i(me) ? K.value = "publish" : At("projects"))
          }, C(ht.value?.user?.name?.slice(0, 1) || "A"), 9, Or))
        ])
      ]),
      l("div", Hr, [
        l("nav", Rr, [
          l("div", null, [
            (r(!0), m(L, null, G(zn.value, (s) => (r(), m("button", {
              key: s.id,
              class: re({ active: se.value === s.id }),
              "aria-label": s.name,
              "aria-pressed": se.value === s.id,
              "aria-expanded": se.value === s.id && k.value,
              "aria-controls": "aw-library-panel",
              onClick: (j) => At(s.id, !0)
            }, [
              (r(), F(xe(s.icon), {
                size: 19,
                "stroke-width": 1.6
              })),
              l("span", null, C(s.name), 1)
            ], 10, Br))), 128))
          ]),
          l("div", null, [
            c.value.headerStudio ? (r(), m("button", {
              key: 0,
              title: "编辑科技 Header",
              "aria-label": "打开 Header 设计器",
              onClick: o[3] || (o[3] = (s) => Wt())
            }, [
              d(i(hn), { size: 18 }),
              o[102] || (o[102] = l("span", null, "Header", -1))
            ])) : h("", !0),
            l("button", {
              "aria-label": "帮助与快捷键",
              onClick: o[4] || (o[4] = (s) => K.value = "help")
            }, [
              d(i(Io), { size: 19 }),
              o[103] || (o[103] = l("span", null, "帮助", -1))
            ])
          ])
        ]),
        ce(l("aside", qr, [
          l("div", Jr, [
            l("h2", null, C(zn.value.find((s) => s.id === se.value)?.name) + C(se.value === "components" ? "库" : se.value === "templates" ? "市场" : se.value === "assets" ? "库" : ""), 1),
            l("span", null, C(se.value === "components" ? $l.value : se.value === "layers" ? _t.value : se.value === "templates" ? i(Dt).length : se.value === "assets" ? i(Q).length : ""), 1),
            se.value === "assets" ? (r(), m("button", {
              key: 0,
              title: "上传素材",
              onClick: o[5] || (o[5] = (s) => Kt.value.click())
            }, [
              d(i(We), { size: 16 })
            ])) : h("", !0),
            se.value === "projects" ? (r(), m("button", {
              key: 1,
              title: "新建项目",
              onClick: o[6] || (o[6] = (s) => i(u).applyTemplate("blank"))
            }, [
              d(i(We), { size: 16 })
            ])) : h("", !0),
            l("button", {
              class: "aw-library-collapse",
              "aria-label": "收起资源面板",
              title: "收起左侧面板",
              onClick: X
            }, [
              d(i(rl), { size: 16 })
            ])
          ]),
          se.value === "components" ? (r(), m(L, { key: 0 }, [
            o[108] || (o[108] = l("p", { class: "aw-library-subtitle" }, "拖入画布，让想法即刻呈现。", -1)),
            l("div", Fr, [
              d(i(oa), { size: 14 }),
              ce(l("input", {
                "onUpdate:modelValue": o[7] || (o[7] = (s) => kt.value = s),
                placeholder: "搜索组件…",
                "aria-label": "搜索组件"
              }, null, 512), [
                [Ce, kt.value]
              ]),
              o[104] || (o[104] = l("span", null, "⌕", -1))
            ]),
            l("div", Gr, [
              (r(!0), m(L, null, G(Vl.value, (s) => (r(), m("button", {
                key: s,
                class: re({ active: wt.value === s }),
                onClick: (j) => wt.value = s
              }, C(s), 11, Wr))), 128))
            ]),
            l("div", Kr, [
              (r(!0), m(L, null, G(In.value, (s) => (r(), m("button", {
                key: s.type,
                draggable: "true",
                class: "aw-component-card",
                title: s.description,
                onDragstart: (j) => jl(j, s),
                onClick: (j) => en(s.type)
              }, [
                l("div", null, [
                  d(nr, {
                    type: s.type
                  }, null, 8, ["type"]),
                  o[105] || (o[105] = l("span", { class: "aw-card-add" }, "+", -1))
                ]),
                l("strong", null, C(s.name), 1)
              ], 40, Xr))), 128)),
              In.value.length ? h("", !0) : (r(), m("div", Zr, [
                o[106] || (o[106] = M(" 没有找到这个组件", -1)),
                o[107] || (o[107] = l("br", null, null, -1)),
                l("button", {
                  onClick: o[8] || (o[8] = (s) => {
                    kt.value = "", wt.value = "全部";
                  })
                }, " 查看全部组件 ")
              ]))
            ]),
            o[109] || (o[109] = l("div", { class: "aw-library-footer" }, [
              l("i"),
              M("原生 SVG · ECharts · Three.js")
            ], -1))
          ], 64)) : se.value === "templates" ? (r(), m(L, { key: 1 }, [
            o[112] || (o[112] = l("p", { class: "aw-library-subtitle" }, "城市、空间地图与机械孪生。预览后，自由创作。", -1)),
            l("div", Yr, [
              (r(!0), m(L, null, G(i(Dt), (s) => (r(), m("article", {
                key: s.id,
                class: "aw-template-card"
              }, [
                l("button", {
                  class: "aw-template-thumb",
                  "aria-label": "使用模板 " + s.name,
                  style: Ve({ "--template-accent": s.color }),
                  onClick: (j) => i(u).applyTemplate(s.id)
                }, [
                  s.id !== "blank" ? (r(), F(zr, {
                    key: 0,
                    template: s
                  }, null, 8, ["template"])) : (r(), F(i(We), {
                    key: 1,
                    size: 27,
                    "stroke-width": 1
                  }))
                ], 12, Qr),
                l("div", null, [
                  l("strong", null, C(s.name), 1),
                  l("span", null, [
                    M(C(s.tag) + " ", 1),
                    [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), m("i", _r, "NEW")) : h("", !0)
                  ]),
                  l("p", null, C(s.description), 1),
                  l("div", ed, [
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
                      href: i(Ue)("/templates/" + s.id + "/"),
                      target: "_blank",
                      rel: "noopener"
                    }, [
                      o[110] || (o[110] = M("全屏预览 ", -1)),
                      d(i(Fe), { size: 10 })
                    ], 8, td)) : h("", !0),
                    l("button", {
                      onClick: (j) => i(u).applyTemplate(s.id)
                    }, [
                      o[111] || (o[111] = M("使用模板 ", -1)),
                      d(i(We), { size: 10 })
                    ], 8, nd)
                  ])
                ])
              ]))), 128))
            ]),
            o[113] || (o[113] = l("div", { class: "aw-library-footer" }, "切换模板时，当前项目会自动保存。", -1))
          ], 64)) : se.value === "layers" ? (r(), m(L, { key: 2 }, [
            o[115] || (o[115] = l("p", { class: "aw-library-subtitle" }, "上方组件位于更高图层；支持拖拽调序，双击重命名。", -1)),
            l("div", ld, [
              (r(!0), m(L, null, G([...i(p).nodes].reverse(), (s) => (r(), m("div", {
                key: s.id,
                draggable: "true",
                class: re(["aw-layer-row", {
                  active: i(e).includes(s.id),
                  hidden: !s.visible,
                  "is-drag-over": dt.value === s.id && at.value !== s.id
                }]),
                onDragstart: (j) => at.value = s.id,
                onDragend: o[12] || (o[12] = (j) => {
                  at.value = "", dt.value = "";
                }),
                onDragover: ge((j) => dt.value = s.id, ["prevent"]),
                onDragleave: (j) => dt.value === s.id && (dt.value = ""),
                onDrop: ge((j) => Al(s), ["prevent"])
              }, [
                l("button", {
                  class: "aw-layer-select",
                  onClick: (j) => i(u).select(s, j.shiftKey),
                  onDblclick: ge((j) => Pl(s), ["stop"])
                }, [
                  (r(), F(xe(
                    ["scene", "globe", "model", "map"].includes(s.type) ? i(Nt) : i(Mn).includes(s.type) ? i(wn) : s.type === "header" ? i(hn) : i(ia)
                  ), { size: 14 })),
                  l("span", null, [
                    ut.value === s.id ? ce((r(), m("input", {
                      key: 0,
                      "onUpdate:modelValue": o[9] || (o[9] = (j) => zt.value = j),
                      class: "aw-layer-rename-input",
                      "aria-label": "重命名图层",
                      maxlength: "60",
                      autofocus: "",
                      onClick: o[10] || (o[10] = ge(() => {
                      }, ["stop"])),
                      onKeydown: [
                        $t(ge((j) => Hn(s), ["prevent"]), ["enter"]),
                        o[11] || (o[11] = $t(ge((j) => ut.value = "", ["stop"]), ["esc"]))
                      ],
                      onBlur: (j) => Hn(s)
                    }, null, 40, id)), [
                      [Ce, zt.value]
                    ]) : (r(), m("strong", sd, C(s.name), 1)),
                    l("small", null, C(s.group ? "组合 · " : "") + C(Math.round(s.w)) + " × " + C(Math.round(s.h)), 1)
                  ])
                ], 40, ad),
                l("button", {
                  "aria-label": (s.locked ? "解锁" : "锁定") + s.name,
                  onClick: (j) => Pn(s)
                }, [
                  (r(), F(xe(s.locked ? i(al) : i(Fo)), { size: 12 }))
                ], 8, rd),
                l("button", {
                  "aria-label": (s.visible ? "隐藏" : "显示") + s.name,
                  onClick: (j) => Ul(s)
                }, [
                  (r(), F(xe(s.visible ? i(_n) : i(No)), { size: 13 }))
                ], 8, dd)
              ], 42, od))), 128)),
              i(p).nodes.length ? h("", !0) : (r(), m("div", ud, [...o[114] || (o[114] = [
                M(" 画布还是空的", -1),
                l("br", null, null, -1),
                M("从组件库添加第一个组件吧。 ", -1)
              ])]))
            ]),
            o[116] || (o[116] = l("div", { class: "aw-library-footer" }, "拖拽调整层级 · 双击改名 · ⌘G 组合", -1))
          ], 64)) : se.value === "assets" ? (r(), m(L, { key: 3 }, [
            o[121] || (o[121] = l("p", { class: "aw-library-subtitle" }, "把你的品牌、场景和想象带进来。", -1)),
            l("button", {
              class: "aw-upload-zone",
              disabled: ye.value,
              onClick: o[13] || (o[13] = (s) => Kt.value.click())
            }, [
              d(i(jt), {
                size: 22,
                "stroke-width": 1.4
              }),
              l("strong", null, C(ye.value ? "正在处理素材…" : "上传自定义素材"), 1),
              o[117] || (o[117] = l("span", null, "图片 / 视频 / SVG / GLB / glTF", -1)),
              o[118] || (o[118] = l("small", null, "单个文件最大 50 MB · 本机保存", -1))
            ], 8, md),
            l("div", pd, [
              (r(!0), m(L, null, G(i(Q), (s) => (r(), m("article", {
                key: s.id
              }, [
                l("button", {
                  class: "aw-asset-thumb",
                  "aria-label": "添加素材 " + s.name,
                  onClick: (j) => i(u).useAsset(s)
                }, [
                  ["image", "svg"].includes(s.type) ? (r(), m("img", {
                    key: 0,
                    src: Ll(s),
                    alt: s.name,
                    loading: "lazy"
                  }, null, 8, yd)) : (r(), F(xe(s.type === "model" ? i(Nt) : i(ma)), {
                    key: 1,
                    size: 28,
                    "stroke-width": 1
                  })),
                  o[119] || (o[119] = l("i", null, "+", -1))
                ], 8, vd),
                l("div", null, [
                  l("strong", {
                    title: s.name
                  }, C(s.name), 9, cd),
                  l("span", null, C(s.type.toUpperCase()) + " · " + C((s.size / 1024 / 1024).toFixed(1)) + " MB", 1),
                  l("button", {
                    "aria-label": "删除素材 " + s.name,
                    onClick: (j) => i(u).deleteAsset(s)
                  }, [
                    d(i(ft), { size: 11 })
                  ], 8, fd)
                ]),
                ["image", "svg"].includes(s.type) ? (r(), m("button", {
                  key: 0,
                  class: "aw-asset-bg",
                  onClick: (j) => i(p).background.assetId === s.id ? i(u).clearBackgroundImage() : i(u).setBackgroundAsset(s)
                }, C(i(p).background.assetId === s.id ? "清除画布背景" : "设为画布背景"), 9, gd)) : h("", !0)
              ]))), 128)),
              l("button", {
                class: "aw-model-sample",
                onClick: o[14] || (o[14] = (s) => en("model"))
              }, [
                d(i(Nt), { size: 21 }),
                o[120] || (o[120] = l("div", null, [
                  l("strong", null, "工业设备示例模型"),
                  l("span", null, "内置 GLB · 可拾取 · 带动画")
                ], -1)),
                d(i(We), { size: 14 })
              ])
            ])
          ], 64)) : se.value === "projects" ? (r(), m(L, { key: 4 }, [
            o[125] || (o[125] = l("p", { class: "aw-library-subtitle" }, "你的创作，始终在这里。", -1)),
            l("button", {
              class: "aw-new-project",
              onClick: o[15] || (o[15] = (s) => i(u).applyTemplate("blank"))
            }, [
              d(i(We), { size: 15 }),
              o[122] || (o[122] = M("新建空白大屏 ", -1))
            ]),
            l("div", bd, [
              (r(!0), m(L, null, G(i(pe), (s) => (r(), m("div", {
                key: s.id,
                class: "aw-project-row-wrap"
              }, [
                l("button", {
                  class: re({ active: s.id === i(p).id }),
                  onClick: (j) => i(u).setProject(s)
                }, [
                  l("span", null, [
                    d(i(sl), { size: 19 })
                  ]),
                  l("div", null, [
                    l("strong", null, C(s.name), 1),
                    l("small", null, C(s.width) + " × " + C(s.height) + " · " + C(s.nodes.length) + " 个组件", 1),
                    l("time", null, C(new Date(s.updatedAt).toLocaleDateString("zh-CN")), 1)
                  ]),
                  s.id === i(p).id ? (r(), F(i(bn), {
                    key: 0,
                    size: 13
                  })) : h("", !0)
                ], 10, wd),
                l("div", kd, [
                  l("button", {
                    "aria-label": "复制项目 " + s.name,
                    title: "复制项目",
                    onClick: ge((j) => i(u).duplicateProject(s), ["stop"])
                  }, [
                    d(i(Ot), { size: 12 })
                  ], 8, hd),
                  l("button", {
                    class: "danger",
                    "aria-label": "删除项目 " + s.name,
                    title: "删除项目",
                    onClick: ge((j) => i(u).deleteProject(s.id), ["stop"])
                  }, [
                    d(i(ft), { size: 12 })
                  ], 8, xd)
                ])
              ]))), 128))
            ]),
            Zt.value.some((s) => !i(pe).some((j) => j.id === s.id)) ? (r(), m("div", Cd, [
              o[123] || (o[123] = l("h3", null, "云端项目", -1)),
              (r(!0), m(L, null, G(Zt.value.filter((s) => !i(pe).some((j) => j.id === s.id)), (s) => (r(), m("button", {
                key: s.id,
                onClick: (j) => Sl(s.id)
              }, [
                d(i(Po), { size: 15 }),
                l("span", null, C(s.name), 1),
                d(i(Fe), { size: 11 })
              ], 8, Vd))), 128))
            ])) : h("", !0),
            l("div", $d, [
              l("button", {
                class: "aw-secondary wide",
                onClick: o[16] || (o[16] = (s) => Xt.value.click())
              }, [
                d(i(jt), { size: 13 }),
                o[124] || (o[124] = M("导入项目配置 ", -1))
              ]),
              l("p", null, C(i(me) ? "本机草稿保存在当前浏览器。发布后获得跨设备分享链接。" : "项目草稿保存在当前浏览器，支持导出 JSON / 项目包进行备份或迁移。"), 1)
            ])
          ], 64)) : se.value === "history" ? (r(), m(L, { key: 5 }, [
            o[130] || (o[130] = l("p", { class: "aw-library-subtitle" }, "每一次尝试，都有回到原点的自由。", -1)),
            l("div", Md, [
              l("div", Sd, [
                ce(l("input", {
                  "onUpdate:modelValue": o[17] || (o[17] = (s) => Lt.value = s),
                  class: "aw-snapshot-input",
                  "aria-label": "快照备注名称",
                  placeholder: "快照备注名（可选）",
                  maxlength: "60",
                  onKeydown: $t(ge(Tt, ["prevent"]), ["enter"])
                }, null, 40, jd), [
                  [Ce, Lt.value]
                ]),
                l("button", {
                  class: "aw-primary wide",
                  onClick: Tt
                }, [
                  d(i(We), { size: 13 }),
                  o[126] || (o[126] = M("保存设计快照 ", -1))
                ])
              ]),
              i(me) ? (r(), m("button", {
                key: 0,
                class: "aw-secondary wide",
                disabled: ye.value || !i(me),
                title: i(me) ? "保存云端版本" : "纯前端本地模式未连接云端后端",
                onClick: Dl
              }, [
                d(i(Eo), { size: 13 }),
                M(C(i(me) ? "保存云端版本" : "保存云端版本（需后端）"), 1)
              ], 8, Ud)) : h("", !0)
            ]),
            l("div", Ld, [
              (r(!0), m(L, null, G([...i(Se), ...Et.value], (s) => (r(), m("div", {
                key: s.id
              }, [
                o[128] || (o[128] = l("span", { class: "aw-version-dot" }, null, -1)),
                l("div", null, [
                  s.project && mt.value === s.id ? ce((r(), m("input", {
                    key: 0,
                    "onUpdate:modelValue": o[18] || (o[18] = (j) => It.value = j),
                    class: "aw-layer-rename-input",
                    "aria-label": "重命名快照",
                    maxlength: "60",
                    autofocus: "",
                    onKeydown: [
                      $t(ge((j) => Rn(s), ["prevent"]), ["enter"]),
                      o[19] || (o[19] = $t(ge((j) => mt.value = "", ["stop"]), ["esc"]))
                    ],
                    onBlur: (j) => Rn(s)
                  }, null, 40, zd)), [
                    [Ce, It.value]
                  ]) : (r(), m("strong", Id, C(s.name), 1)),
                  l("small", null, C(s.project ? "本机快照" : "云端版本") + " · " + C(new Date(s.createdAt || s.created_at).toLocaleString("zh-CN", {
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit"
                  })), 1),
                  l("div", Ed, [
                    l("button", {
                      onClick: (j) => s.project ? i(u).restoreSnapshot(s) : Nl(s)
                    }, [
                      o[127] || (o[127] = M(" 恢复此版本 ", -1)),
                      d(i(dn), { size: 11 })
                    ], 8, Pd),
                    s.project ? (r(), m("button", {
                      key: 0,
                      "aria-label": "重命名快照 " + s.name,
                      title: "重命名快照",
                      onClick: (j) => Tl(s)
                    }, [
                      d(i(ea), { size: 11 })
                    ], 8, Ad)) : h("", !0),
                    s.project ? (r(), m("button", {
                      key: 1,
                      class: "danger",
                      "aria-label": "删除快照 " + s.name,
                      title: "删除快照",
                      onClick: (j) => i(u).deleteSnapshot(s.id)
                    }, [
                      d(i(ft), { size: 11 })
                    ], 8, Td)) : h("", !0)
                  ])
                ])
              ]))), 128)),
              !i(Se).length && !Et.value.length ? (r(), m("div", Dd, [...o[129] || (o[129] = [
                M(" 还没有历史快照", -1),
                l("br", null, null, -1),
                M("在重要修改前，保存一个版本。 ", -1)
              ])])) : h("", !0)
            ]),
            o[131] || (o[131] = l("div", { class: "aw-library-footer" }, "恢复后仍可撤销。发布会自动保存云端版本。", -1))
          ], 64)) : h("", !0)
        ], 512), [
          [Jn, k.value]
        ]),
        l("main", Nd, [
          l("div", Od, [
            l("div", null, [
              d(i(tl), { size: 15 }),
              ce(l("input", {
                "onUpdate:modelValue": o[20] || (o[20] = (s) => i(p).name = s),
                "aria-label": "大屏名称",
                maxlength: "80",
                onChange: o[21] || (o[21] = (s) => i(u).record())
              }, null, 544), [
                [Ce, i(p).name]
              ]),
              l("div", Hd, [
                l("button", {
                  class: "aw-document-tag-btn",
                  "aria-label": "大屏文档菜单",
                  "aria-haspopup": "menu",
                  "aria-expanded": De.value,
                  onClick: o[22] || (o[22] = ge((s) => De.value = !De.value, ["stop"]))
                }, [
                  o[132] || (o[132] = M(" 大屏 ", -1)),
                  d(i(Yn), { size: 12 })
                ], 8, Rd),
                De.value ? (r(), m("div", Bd, [
                  l("button", {
                    onClick: o[23] || (o[23] = (s) => {
                      i(u).duplicateProject(i(p)), De.value = !1;
                    })
                  }, [
                    d(i(Ot), { size: 13 }),
                    o[133] || (o[133] = M("复制当前大屏 ", -1))
                  ]),
                  l("button", {
                    onClick: o[24] || (o[24] = (s) => {
                      Tt(), De.value = !1;
                    })
                  }, [
                    d(i(la), { size: 13 }),
                    o[134] || (o[134] = M("保存设计快照 ", -1))
                  ]),
                  l("button", {
                    onClick: o[25] || (o[25] = (s) => {
                      tn(), De.value = !1;
                    })
                  }, [
                    d(i(rn), { size: 13 }),
                    o[135] || (o[135] = M("新窗口全屏运行 ", -1))
                  ]),
                  l("button", {
                    onClick: o[26] || (o[26] = (s) => {
                      An(), De.value = !1;
                    })
                  }, [
                    d(i(el), { size: 13 }),
                    o[136] || (o[136] = M("导出 JSON 配置 ", -1))
                  ]),
                  l("button", {
                    disabled: ye.value,
                    onClick: o[27] || (o[27] = (s) => {
                      Tn(), De.value = !1;
                    })
                  }, [
                    d(i(kn), { size: 13 }),
                    o[137] || (o[137] = M("打包项目与素材 ", -1))
                  ], 8, qd)
                ])) : h("", !0)
              ])
            ]),
            l("div", null, [
              l("div", Jd, [
                l("button", {
                  "aria-label": "切换左侧面板",
                  title: k.value ? "收起左侧面板" : "展开左侧面板",
                  "aria-expanded": k.value,
                  "aria-controls": "aw-library-panel",
                  onClick: X
                }, [
                  d(i(rl), { size: 16 })
                ], 8, Fd),
                l("button", {
                  "aria-label": de.value ? "退出专注模式" : "专注画布",
                  title: de.value ? "恢复面板布局" : "同时收起左右面板",
                  "aria-pressed": de.value,
                  onClick: Be
                }, [
                  (r(), F(xe(de.value ? i(Ko) : i(il)), { size: 15 }))
                ], 8, Gd),
                l("button", {
                  "aria-label": "切换右侧面板",
                  title: $.value ? "收起右侧面板" : "展开右侧面板",
                  "aria-expanded": $.value,
                  "aria-controls": le.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
                  onClick: te
                }, [
                  d(i(_o), { size: 16 })
                ], 8, Wd)
              ]),
              l("button", {
                "aria-label": "撤销",
                title: "撤销 ⌘Z",
                disabled: !i(w),
                onClick: o[28] || (o[28] = (...s) => i(u).undo && i(u).undo(...s))
              }, [
                d(i(da), { size: 15 })
              ], 8, Kd),
              l("button", {
                "aria-label": "重做",
                title: "重做 ⌘⇧Z",
                disabled: !i(V),
                onClick: o[29] || (o[29] = (...s) => i(u).redo && i(u).redo(...s))
              }, [
                d(i(ta), { size: 15 })
              ], 8, Xd),
              o[142] || (o[142] = l("i", null, null, -1)),
              c.value.export ? (r(), m("div", Zd, [
                l("button", {
                  title: "导入导出与更多操作",
                  "aria-label": "导入导出菜单",
                  onClick: o[30] || (o[30] = (s) => _e.value = !_e.value)
                }, [
                  d(i(Do), { size: 18 })
                ]),
                _e.value ? (r(), m("div", Yd, [
                  l("button", {
                    onClick: o[31] || (o[31] = (s) => {
                      Xt.value.click(), _e.value = !1;
                    })
                  }, [
                    d(i(jt), { size: 13 }),
                    o[138] || (o[138] = M("导入项目配置", -1))
                  ]),
                  l("button", { onClick: An }, [
                    d(i(el), { size: 13 }),
                    o[139] || (o[139] = M("导出 JSON 配置", -1))
                  ]),
                  l("button", {
                    disabled: ye.value,
                    onClick: Tn
                  }, [
                    d(i(kn), { size: 13 }),
                    o[140] || (o[140] = M("打包项目与素材", -1))
                  ], 8, Qd),
                  n.embedded ? h("", !0) : (r(), m("a", {
                    key: 0,
                    href: i(Ue)("/city/"),
                    target: "_blank"
                  }, [
                    d(i(rn), { size: 13 }),
                    o[141] || (o[141] = M("查看原智慧城市大屏", -1))
                  ], 8, _d))
                ])) : h("", !0)
              ])) : h("", !0)
            ])
          ]),
          l("div", eu, [
            l("div", null, [
              l("button", {
                class: re({ active: !Te.value?.hand }),
                "aria-label": "选择工具",
                title: "选择 V",
                onClick: o[32] || (o[32] = (s) => Te.value.hand = !1)
              }, [
                d(i(Xo), { size: 16 })
              ], 2),
              l("button", {
                class: re({ active: Te.value?.hand }),
                "aria-label": "平移工具",
                title: "平移 H / Space",
                onClick: o[33] || (o[33] = (s) => Te.value.hand = !Te.value.hand)
              }, [
                d(i(Ro), { size: 16 })
              ], 2),
              o[146] || (o[146] = l("i", null, null, -1)),
              l("button", {
                class: re({ active: i(p).grid }),
                "aria-pressed": i(p).grid,
                title: i(p).grid ? "隐藏智能网格" : "显示智能网格",
                "aria-label": "显示智能网格",
                onClick: o[34] || (o[34] = (s) => {
                  i(p).grid = !i(p).grid, i(u).record();
                })
              }, [
                d(i(Oo), { size: 16 })
              ], 10, tu),
              l("button", {
                class: re({ active: i(p).snap }),
                "aria-pressed": i(p).snap,
                title: i(p).snap ? "关闭自动吸附对齐" : "开启自动吸附对齐",
                "aria-label": "自动吸附对齐",
                onClick: o[35] || (o[35] = (s) => {
                  i(p).snap = !i(p).snap, i(u).record();
                })
              }, [
                d(i(Wo), { size: 16 })
              ], 10, nu),
              o[147] || (o[147] = l("i", null, null, -1)),
              l("div", lu, [
                l("button", {
                  disabled: !i(E).length,
                  title: "对齐与排列",
                  "aria-label": "对齐与排列",
                  "aria-haspopup": "menu",
                  "aria-expanded": qe.value,
                  onClick: o[36] || (o[36] = (s) => qe.value = !qe.value)
                }, [
                  d(i(Zn), { size: 16 }),
                  d(i(Yn), { size: 10 })
                ], 8, ou),
                qe.value ? (r(), m("div", au, [
                  o[145] || (o[145] = l("span", null, "对齐组件", -1)),
                  l("div", null, [
                    (r(!0), m(L, null, G([
                      ["left", "左对齐", i(Zn)],
                      ["center", "水平居中", i(ho)],
                      ["right", "右对齐", i(Co)],
                      ["top", "顶部对齐", i(Vo)],
                      ["middle", "垂直居中", i($o)],
                      ["bottom", "底部对齐", i(xo)]
                    ], ([s, j, ne]) => (r(), m("button", {
                      key: s,
                      "aria-label": j,
                      title: j,
                      onClick: (Je) => {
                        i(u).align(s), qe.value = !1;
                      }
                    }, [
                      (r(), F(xe(ne), { size: 16 }))
                    ], 8, iu))), 128))
                  ]),
                  l("button", {
                    onClick: o[37] || (o[37] = (s) => {
                      i(u).distribute("x"), qe.value = !1;
                    })
                  }, [
                    d(i(Zo), { size: 14 }),
                    o[143] || (o[143] = M("水平等间距", -1))
                  ]),
                  l("button", {
                    onClick: o[38] || (o[38] = (s) => {
                      i(u).distribute("y"), qe.value = !1;
                    })
                  }, [
                    d(i(Yo), { size: 14 }),
                    o[144] || (o[144] = M("垂直等间距 ", -1))
                  ])
                ])) : h("", !0)
              ]),
              l("button", {
                disabled: i(E).length < 2,
                title: "组合 ⌘G",
                "aria-label": "组合所选组件",
                onClick: o[39] || (o[39] = (...s) => i(u).group && i(u).group(...s))
              }, [
                d(i(Ho), { size: 16 })
              ], 8, su),
              l("button", {
                disabled: !i(E).some((s) => s.group),
                title: "取消组合 ⌘⇧G",
                "aria-label": "取消组合",
                onClick: o[40] || (o[40] = (...s) => i(u).ungroup && i(u).ungroup(...s))
              }, [
                d(i(ua), { size: 16 })
              ], 8, ru),
              o[148] || (o[148] = l("i", null, null, -1)),
              l("button", {
                disabled: !i(E).length,
                title: "上移一层",
                "aria-label": "上移一层",
                onClick: o[41] || (o[41] = (s) => i(u).reorder("up"))
              }, [
                d(i(Uo), { size: 15 })
              ], 8, du),
              l("button", {
                disabled: !i(E).length,
                title: "下移一层",
                "aria-label": "下移一层",
                onClick: o[42] || (o[42] = (s) => i(u).reorder("down"))
              }, [
                d(i(So), { size: 15 })
              ], 8, uu),
              l("button", {
                disabled: !i(E).length,
                title: "置顶",
                "aria-label": "置顶",
                onClick: o[43] || (o[43] = (s) => i(u).reorder("front"))
              }, [
                d(i(jo), { size: 15 })
              ], 8, mu),
              l("button", {
                disabled: !i(E).length,
                title: "置底",
                "aria-label": "置底",
                onClick: o[44] || (o[44] = (s) => i(u).reorder("back"))
              }, [
                d(i(Mo), { size: 15 })
              ], 8, pu),
              l("button", {
                disabled: !i(E).length,
                title: "复制 ⌘D",
                "aria-label": "复制组件",
                onClick: o[45] || (o[45] = (...s) => i(u).duplicate && i(u).duplicate(...s))
              }, [
                d(i(Ot), { size: 15 })
              ], 8, vu),
              l("button", {
                disabled: !i(E).length,
                title: "删除 Delete",
                "aria-label": "删除组件",
                onClick: o[46] || (o[46] = (...s) => i(u).remove && i(u).remove(...s))
              }, [
                d(i(ft), { size: 15 })
              ], 8, yu)
            ]),
            l("div", null, [
              ee.value ? (r(), m("div", cu, [
                d(i(ul), { size: 12 }),
                l("span", null, C(oe.value ? "智能草稿 · 未应用" : "查看原稿"), 1),
                l("button", {
                  onClick: o[47] || (o[47] = (s) => oe.value = !oe.value)
                }, C(oe.value ? "对比原稿" : "预览草稿"), 1)
              ])) : h("", !0),
              c.value.codeEditor && Xe.value && !ee.value ? (r(), m("button", {
                key: 1,
                class: "aw-code-edit-launch",
                "aria-label": "打开前端代码工作区",
                onClick: o[48] || (o[48] = (s) => Ze())
              }, [
                d(i(Ao), { size: 13 }),
                o[149] || (o[149] = M("代码", -1))
              ])) : h("", !0),
              O.value && !ee.value ? (r(), m("button", {
                key: 2,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前 3D 场景编辑",
                onClick: o[49] || (o[49] = (s) => _())
              }, [
                d(i(Nt), { size: 14 }),
                o[150] || (o[150] = M("场景编辑", -1))
              ])) : h("", !0),
              Sn.value && !ee.value ? (r(), m("button", {
                key: 3,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前组态编辑",
                onClick: o[50] || (o[50] = (s) => jn())
              }, [
                d(i(gn), { size: 14 }),
                o[151] || (o[151] = M("组态编辑", -1))
              ])) : h("", !0),
              l("span", null, C(i(E).length ? i(E).length + " 个已选" : _t.value + " 个组件"), 1),
              l("button", {
                title: i(Z) ? "暂停动效" : "播放动效",
                "aria-label": i(Z) ? "暂停动效" : "播放动效",
                onClick: o[51] || (o[51] = (s) => Z.value = !i(Z))
              }, [
                (r(), F(xe(i(Z) ? i(dl) : i(Jt)), { size: 14 }))
              ], 8, fu),
              l("button", {
                title: D.value ? "收起配置面板" : "展开配置面板",
                "aria-label": "切换配置面板",
                "aria-expanded": D.value,
                "aria-controls": "aw-property-panel",
                onClick: tt
              }, [
                d(i(aa), { size: 16 })
              ], 8, gu)
            ])
          ]),
          i(P) ? (r(), F($a, {
            key: 0,
            ref_key: "editor",
            ref: Te,
            project: ee.value && oe.value ? ee.value : i(p),
            readonly: n.readonly || !!ee.value && oe.value,
            "selected-ids": ee.value && oe.value ? [] : i(e),
            playing: i(Z) && !K.value,
            assets: i(B),
            onSelect: i(u).select,
            onSelection: o[52] || (o[52] = (s) => e.value = s),
            onRecord: i(u).record,
            onTransactionStart: i(u).beginTransaction,
            onTransactionEnd: i(u).commitTransaction,
            onTransactionCancel: i(u).cancelTransaction,
            onContextMenu: El,
            onAdd: en
          }, null, 8, ["project", "readonly", "selected-ids", "playing", "assets", "onSelect", "onRecord", "onTransactionStart", "onTransactionEnd", "onTransactionCancel"])) : (r(), m("div", bu, [
            d(i(ol), {
              size: 24,
              class: "spin"
            }),
            o[152] || (o[152] = M("正在恢复你的工作空间 ", -1))
          ])),
          l("button", {
            class: "aw-panel-handle aw-panel-handle-left",
            "aria-label": k.value ? "收起左侧面板" : "展开左侧面板",
            title: k.value ? "收起左侧面板" : "展开左侧面板",
            "aria-expanded": k.value,
            "aria-controls": "aw-library-panel",
            onClick: X
          }, [
            (r(), F(xe(k.value ? i(Qn) : i(gt)), { size: 14 }))
          ], 8, wu),
          l("button", {
            class: "aw-panel-handle aw-panel-handle-right",
            "aria-label": $.value ? "收起右侧面板" : "展开右侧面板",
            title: $.value ? "收起右侧面板" : "展开右侧面板",
            "aria-expanded": $.value,
            "aria-controls": le.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
            onClick: te
          }, [
            (r(), F(xe($.value ? i(gt) : i(Qn)), { size: 14 })),
            ve.value && !$.value ? (r(), m("i", hu)) : h("", !0)
          ], 8, ku),
          l("footer", xu, [
            l("span", null, [
              o[153] || (o[153] = l("i", null, null, -1)),
              M(C(i(me) ? "云端联调模式" : "纯前端展示模式") + " ", 1),
              l("b", null, C(En.value > 0 ? "已接入 " + En.value + " 个动态数据源" : "本地演示数据"), 1)
            ]),
            l("span", null, [
              o[155] || (o[155] = M("WebGL / SVG / ECharts ", -1)),
              l("button", {
                onClick: o[53] || (o[53] = (s) => K.value = "help")
              }, [
                d(i(nl), { size: 12 }),
                o[154] || (o[154] = M("快捷键", -1))
              ])
            ])
          ])
        ]),
        be.value ? ce((r(), F(Os, {
          key: 0,
          onCodeEdit: o[54] || (o[54] = (s) => Ze(i(t))),
          onHeaderEdit: o[55] || (o[55] = (s) => Wt(i(t))),
          onSceneEdit: o[56] || (o[56] = (s) => _(i(t))),
          onScadaEdit: o[57] || (o[57] = (s) => jn(i(t))),
          onClearBg: i(u).clearBackgroundImage,
          id: "aw-property-panel",
          "aria-label": "配置面板",
          project: i(p),
          node: i(t),
          selected: i(E),
          count: i(E).length,
          onRecord: i(u).record,
          onNotify: i(u).notify,
          onAssets: o[58] || (o[58] = (s) => At("assets")),
          onClose: ie
        }, null, 8, ["onClearBg", "project", "node", "selected", "count", "onRecord", "onNotify"])), [
          [Jn, D.value]
        ]) : h("", !0),
        c.value.ai && he.value ? (r(), F(i(J), {
          key: 1,
          id: "aw-agent-panel",
          visible: Y.value,
          project: i(p),
          revision: i(z),
          "selected-ids": i(e),
          "apply-design": nt,
          "undo-design": Me,
          onClose: ie,
          onDraft: Pe,
          onBusy: o[59] || (o[59] = (s) => ve.value = s),
          onNotify: i(u).notify
        }, null, 8, ["visible", "project", "revision", "selected-ids", "onNotify"])) : h("", !0),
        k.value || $.value ? (r(), m("button", {
          key: 2,
          class: "aw-panel-backdrop",
          "aria-label": "收起面板并返回画布",
          onClick: o[60] || (o[60] = (s) => {
            k.value = !1, $.value = !1;
          })
        })) : h("", !0)
      ]),
      l("input", {
        ref_key: "fileInput",
        ref: Kt,
        type: "file",
        multiple: "",
        accept: ".glb,.gltf,.svg,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm",
        hidden: "",
        onChange: zl
      }, null, 544),
      l("input", {
        ref_key: "jsonInput",
        ref: Xt,
        type: "file",
        accept: ".json,.zip",
        hidden: "",
        onChange: Il
      }, null, 544),
      d(Fl, { name: "aw-toast" }, {
        default: mn(() => [
          i(je) && K.value !== "scene" && K.value !== "header" ? (r(), m("div", Cu, [
            d(i(Lo), { size: 16 }),
            M(C(i(je)), 1)
          ])) : h("", !0)
        ]),
        _: 1
      }),
      K.value === "header" && $e.value ? (r(), F(i(ze), {
        key: 0,
        embedded: "",
        "initial-config": $e.value,
        "target-name": Gt.value?.name,
        applying: ke.value,
        onApply: Cl,
        onCancel: o[61] || (o[61] = (s) => K.value = null)
      }, {
        preview: mn(({ config: s, playing: j }) => [
          d(Fn, {
            project: xl(s),
            playing: j,
            assets: i(B),
            mode: "contain"
          }, null, 8, ["project", "playing", "assets"])
        ]),
        _: 1
      }, 8, ["initial-config", "target-name", "applying"])) : h("", !0),
      K.value === "code" && He.value ? (r(), F(i(Oe), {
        key: 1,
        node: He.value,
        theme: Ct.value,
        assets: i(B),
        onApply: Ye,
        onCancel: o[62] || (o[62] = (s) => K.value = null)
      }, null, 8, ["node", "theme", "assets"])) : h("", !0),
      K.value === "scene" && W.value ? (r(), F(i(Qe), {
        key: 2,
        node: W.value,
        theme: Ct.value,
        assets: i(B),
        "model-assets": i(Q),
        "upload-models": i(u).addAssets,
        "include-asset": i(u).includeAsset,
        onApply: bt,
        onCancel: o[63] || (o[63] = (s) => K.value = null)
      }, null, 8, ["node", "theme", "assets", "model-assets", "upload-models", "include-asset"])) : h("", !0),
      K.value === "scada" && Ft.value ? (r(), F(i(lt), {
        key: 3,
        node: Ft.value,
        theme: Ct.value,
        "screen-bg": i(p).background?.color || Ct.value.bg,
        onApply: o[64] || (o[64] = (s) => Un(s, !0)),
        onSave: o[65] || (o[65] = (s) => Un(s, !1)),
        onCancel: o[66] || (o[66] = (s) => K.value = null)
      }, null, 8, ["node", "theme", "screen-bg"])) : h("", !0),
      K.value === "preview" ? (r(), m("div", {
        key: 4,
        class: "aw-modal-backdrop preview-backdrop",
        onClick: o[72] || (o[72] = ge((s) => K.value = null, ["self"]))
      }, [
        l("section", Vu, [
          l("header", null, [
            l("div", null, [
              o[156] || (o[156] = l("span", { class: "aw-live-dot" }, null, -1)),
              l("strong", null, C(i(p).name), 1),
              o[157] || (o[157] = l("span", null, "实时预览 · 点击组件体验交互联动", -1))
            ]),
            l("div", null, [
              ce(l("select", {
                "onUpdate:modelValue": o[67] || (o[67] = (s) => i(p).fit = s),
                "aria-label": "预览适配方式"
              }, [...o[158] || (o[158] = [
                l("option", { value: "contain" }, "等比适应", -1),
                l("option", { value: "cover" }, "全屏铺满", -1),
                l("option", { value: "width" }, "宽度适应", -1),
                l("option", { value: "stretch" }, "拉伸填满", -1)
              ])], 512), [
                [Gl, i(p).fit]
              ]),
              n.embedded ? h("", !0) : (r(), m("button", {
                key: 0,
                title: "在新标签页全屏独立运行",
                "aria-label": "新窗口独立运行",
                onClick: tn
              }, [
                d(i(rn), { size: 15 })
              ])),
              l("button", {
                "aria-label": "预览全屏",
                onClick: o[68] || (o[68] = (s) => s.currentTarget.closest("section").requestFullscreen?.())
              }, [
                d(i(il), { size: 16 })
              ]),
              l("button", {
                "aria-label": "关闭预览",
                onClick: o[69] || (o[69] = (s) => K.value = null)
              }, [
                d(i(qt), { size: 19 })
              ])
            ])
          ]),
          d(Fn, {
            project: i(p),
            playing: i(Z),
            assets: i(B),
            request: i(b).request,
            "transform-response": i(b).transformResponse,
            "asset-base-url": i(b).assetBaseUrl,
            onWidgetAction: o[70] || (o[70] = (s) => a("widget-action", s))
          }, null, 8, ["project", "playing", "assets", "request", "transform-response", "asset-base-url"]),
          l("footer", null, [
            o[159] || (o[159] = l("span", null, "真实场景交互 · 配置即所见", -1)),
            l("button", {
              onClick: o[71] || (o[71] = (s) => Z.value = !i(Z))
            }, [
              (r(), F(xe(i(Z) ? i(dl) : i(Jt)), { size: 14 })),
              M(C(i(Z) ? "暂停动效" : "播放动效"), 1)
            ])
          ])
        ])
      ])) : h("", !0),
      c.value.publish && K.value === "publish" ? (r(), m("div", {
        key: 5,
        class: "aw-modal-backdrop",
        onClick: o[75] || (o[75] = ge((s) => !ye.value && (K.value = null), ["self"]))
      }, [
        l("section", $u, [
          l("header", null, [
            l("div", null, [
              d(i(un), { size: 17 }),
              o[160] || (o[160] = l("strong", null, "让你的设计，被看见。", -1))
            ]),
            l("button", {
              "aria-label": "关闭发布",
              disabled: ye.value,
              onClick: o[73] || (o[73] = (s) => K.value = null)
            }, [
              d(i(qt), { size: 18 })
            ], 8, Mu)
          ]),
          l("div", Su, [
            l("div", ju, [
              l("span", null, [
                d(i(sl), {
                  size: 24,
                  "stroke-width": 1.3
                })
              ]),
              l("div", null, [
                l("strong", null, C(i(p).name), 1),
                l("small", null, C(i(p).width) + " × " + C(i(p).height) + " · " + C(_t.value) + " 个组件", 1)
              ]),
              o[161] || (o[161] = l("i", null, "READY", -1))
            ]),
            pt.value ? (r(), m(L, { key: 1 }, [
              l("div", Du, [
                d(i(bl), {
                  size: 30,
                  "stroke-width": 1.3
                }),
                o[166] || (o[166] = l("h3", null, "已经准备好，与你的观众见面。", -1)),
                o[167] || (o[167] = l("p", null, "大屏已发布，访问权限已在服务端生效。", -1))
              ]),
              l("label", Nu, [
                l("input", {
                  value: pt.value,
                  "aria-label": "大屏分享链接",
                  readonly: ""
                }, null, 8, Ou),
                l("button", { onClick: Hl }, [
                  d(i(Ot), { size: 15 })
                ])
              ]),
              et.value === "token" ? (r(), m("p", Hu, " 该链接含访问令牌，请仅分享给需要查看的人。重新发布将更新令牌。 ")) : h("", !0),
              l("a", {
                href: pt.value,
                class: "aw-primary wide",
                target: "_blank",
                rel: "noopener"
              }, [
                o[168] || (o[168] = M("打开已发布大屏 ", -1)),
                d(i(Fe), { size: 14 })
              ], 8, Ru)
            ], 64)) : (r(), m(L, { key: 0 }, [
              o[165] || (o[165] = l("p", { class: "aw-publish-label" }, "选择访问方式", -1)),
              l("div", Uu, [
                (r(!0), m(L, null, G([
                  { id: "public", name: "公开分享", icon: i(To), description: "持有链接即可查看" },
                  {
                    id: "password",
                    name: "密码查看",
                    icon: i(al),
                    description: "输入正确密码后查看"
                  },
                  {
                    id: "token",
                    name: "Token 验证",
                    icon: i(sa),
                    description: "使用独立访问令牌"
                  }
                ], (s) => (r(), m("button", {
                  class: re({ active: et.value === s.id }),
                  onClick: (j) => et.value = s.id
                }, [
                  (r(), F(xe(s.icon), { size: 18 })),
                  l("strong", null, C(s.name), 1),
                  l("span", null, C(s.description), 1),
                  et.value === s.id ? (r(), F(i(bn), {
                    key: 0,
                    size: 13
                  })) : h("", !0)
                ], 10, Lu))), 256))
              ]),
              et.value === "password" ? (r(), m("label", zu, [
                o[162] || (o[162] = M("查看密码", -1)),
                ce(l("input", {
                  "onUpdate:modelValue": o[74] || (o[74] = (s) => xt.value = s),
                  type: "password",
                  minlength: "6",
                  autocomplete: "new-password",
                  placeholder: "设置至少 6 位密码",
                  "aria-label": "大屏查看密码"
                }, null, 512), [
                  [Ce, xt.value]
                ])
              ])) : h("", !0),
              l("div", Iu, [
                d(i(dn), { size: 15 }),
                o[163] || (o[163] = l("p", null, "发布时自动保存云端快照，可在历史中恢复。上传素材会同步到你的账号。", -1))
              ]),
              vt.value ? h("", !0) : (r(), m("div", Eu, [
                d(i(Go), { size: 16 }),
                l("div", null, [
                  l("strong", null, C(i(Wn) ? "当前为静态托管本机模式" : i(me) ? "登录后发布并同步到云端" : "当前为纯前端本地独立运行模式"), 1),
                  l("p", null, C(i(Wn) ? "可编辑、预览和导出项目；云端保存、SQL 与受保护分享需要连接独立后端服务。" : i(me) ? "编辑与本机保存无需登录。" : "编辑、本地预览、IndexedDB 自动保存、快照与 JSON/ZIP 导出均可离线使用；如需云端发布，请在 .env.local 设置 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server。"), 1),
                  i(me) ? (r(), m("a", {
                    key: 0,
                    href: ht.value?.signInUrl || "/signin-with-chatgpt?return_to=%2F",
                    target: "_top"
                  }, [
                    o[164] || (o[164] = M("使用 ChatGPT 登录 ", -1)),
                    d(i(Fe), { size: 13 })
                  ], 8, Pu)) : h("", !0)
                ])
              ])),
              it.value ? (r(), m("p", Au, C(it.value), 1)) : h("", !0),
              l("button", {
                class: "aw-primary wide publish-action",
                disabled: ye.value || !vt.value,
                onClick: Ol
              }, [
                (r(), F(xe(ye.value ? i(ol) : i(un)), {
                  class: re({ spin: ye.value }),
                  size: 15
                }, null, 8, ["class"])),
                M(C(ye.value ? "正在同步素材并发布…" : "发布这个大屏"), 1)
              ], 8, Tu)
            ], 64))
          ])
        ])
      ])) : h("", !0),
      K.value === "help" ? (r(), m("div", {
        key: 6,
        class: "aw-modal-backdrop",
        onClick: o[77] || (o[77] = ge((s) => K.value = null, ["self"]))
      }, [
        l("section", Bu, [
          l("header", null, [
            l("div", null, [
              d(i(nl), { size: 18 }),
              o[169] || (o[169] = l("strong", null, "让灵感，少一些等待。", -1))
            ]),
            l("button", {
              "aria-label": "关闭帮助",
              onClick: o[76] || (o[76] = (s) => K.value = null)
            }, [
              d(i(qt), { size: 18 })
            ])
          ]),
          l("div", null, [
            l("p", null, C(i(me) ? "拖入组件 → 配置样式与数据 → 实时预览 → 发布分享" : "拖入组件 → 配置样式与数据 → 实时预览 → 导出配置"), 1),
            l("dl", null, [
              (r(), m(L, null, G([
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
              ], ([s, j]) => (r(), m(L, null, [
                l("dt", null, C(s), 1),
                l("dd", null, C(j), 1)
              ], 64))), 64))
            ]),
            o[175] || (o[175] = l("p", null, "Windows / Linux 使用 Ctrl 替代 ⌘。所有演示数据均可替换为真实数据源。", -1)),
            l("div", qu, [
              l("a", {
                href: i(Ue)("/header-studio/"),
                target: "_blank"
              }, [
                o[170] || (o[170] = M("Header Studio ", -1)),
                d(i(Fe), { size: 12 })
              ], 8, Ju),
              l("a", {
                href: i(Ue)("/city/"),
                target: "_blank"
              }, [
                o[171] || (o[171] = M("城市大屏 ", -1)),
                d(i(Fe), { size: 12 })
              ], 8, Fu),
              l("a", {
                href: i(Ue)("/demo01/"),
                target: "_blank"
              }, [
                o[172] || (o[172] = M("农业 ", -1)),
                d(i(Fe), { size: 12 })
              ], 8, Gu),
              l("a", {
                href: i(Ue)("/demo02/"),
                target: "_blank"
              }, [
                o[173] || (o[173] = M("工业 ", -1)),
                d(i(Fe), { size: 12 })
              ], 8, Wu),
              l("a", {
                href: i(Ue)("/demo03/"),
                target: "_blank"
              }, [
                o[174] || (o[174] = M("园区 ", -1)),
                d(i(Fe), { size: 12 })
              ], 8, Ku)
            ])
          ])
        ])
      ])) : h("", !0),
      fe.value ? (r(), m("div", {
        key: 7,
        class: "aw-context-menu",
        role: "menu",
        "aria-label": "画布快捷菜单",
        style: Ve({ left: fe.value.x + "px", top: fe.value.y + "px" })
      }, [
        i(E).length ? (r(), m(L, { key: 0 }, [
          l("button", {
            onClick: o[78] || (o[78] = (s) => {
              i(u).duplicate(), fe.value = null;
            })
          }, [...o[176] || (o[176] = [
            l("span", null, "复制组件", -1),
            l("small", null, "⌘D", -1)
          ])]),
          l("button", {
            onClick: o[79] || (o[79] = (s) => {
              i(u).reorder("up"), fe.value = null;
            })
          }, [...o[177] || (o[177] = [
            l("span", null, "上移一层", -1)
          ])]),
          l("button", {
            onClick: o[80] || (o[80] = (s) => {
              i(u).reorder("down"), fe.value = null;
            })
          }, [...o[178] || (o[178] = [
            l("span", null, "下移一层", -1)
          ])]),
          l("button", {
            onClick: o[81] || (o[81] = (s) => {
              i(u).reorder("front"), fe.value = null;
            })
          }, [...o[179] || (o[179] = [
            l("span", null, "置于顶层", -1)
          ])]),
          l("button", {
            onClick: o[82] || (o[82] = (s) => {
              i(u).reorder("back"), fe.value = null;
            })
          }, [...o[180] || (o[180] = [
            l("span", null, "置于底层", -1)
          ])]),
          o[184] || (o[184] = l("i", null, null, -1)),
          i(E).length >= 2 ? (r(), m("button", {
            key: 0,
            onClick: o[83] || (o[83] = (s) => {
              i(u).group(), fe.value = null;
            })
          }, [...o[181] || (o[181] = [
            l("span", null, "组合组件", -1),
            l("small", null, "⌘G", -1)
          ])])) : h("", !0),
          i(E).some((s) => s.group) ? (r(), m("button", {
            key: 1,
            onClick: o[84] || (o[84] = (s) => {
              i(u).ungroup(), fe.value = null;
            })
          }, [...o[182] || (o[182] = [
            l("span", null, "取消组合", -1),
            l("small", null, "⌘⇧G", -1)
          ])])) : h("", !0),
          i(t) ? (r(), m("button", {
            key: 2,
            onClick: o[85] || (o[85] = (s) => {
              Pn(i(t)), fe.value = null;
            })
          }, [
            l("span", null, C(i(t).locked ? "解锁组件" : "锁定组件"), 1)
          ])) : h("", !0),
          l("button", {
            class: "danger",
            onClick: o[86] || (o[86] = (s) => {
              i(u).remove(), fe.value = null;
            })
          }, [...o[183] || (o[183] = [
            l("span", null, "删除组件", -1),
            l("small", null, "Del", -1)
          ])])
        ], 64)) : (r(), m(L, { key: 1 }, [
          l("button", {
            onClick: o[87] || (o[87] = (s) => {
              tn(), fe.value = null;
            })
          }, [...o[185] || (o[185] = [
            l("span", null, "新窗口全屏运行", -1)
          ])]),
          l("button", {
            onClick: o[88] || (o[88] = (s) => {
              Tt(), fe.value = null;
            })
          }, [...o[186] || (o[186] = [
            l("span", null, "保存设计快照", -1)
          ])]),
          l("button", {
            onClick: o[89] || (o[89] = (s) => {
              e.value = i(p).nodes.filter((j) => !j.locked && j.visible).map((j) => j.id), fe.value = null;
            })
          }, [...o[187] || (o[187] = [
            l("span", null, "全选可用组件", -1),
            l("small", null, "⌘A", -1)
          ])])
        ], 64))
      ], 4)) : h("", !0)
    ], 10, Er));
  }
}, s1 = Wl({
  name: "AstraWorkbench",
  inheritAttrs: !1,
  props: {
    embedded: { type: Boolean, default: !0 }
  },
  setup(n, { attrs: N, slots: f, expose: y }) {
    const a = U(null);
    return y({
      save: () => a.value?.save?.(),
      getProject: () => a.value?.getProject?.(),
      setProject: (b, H) => a.value?.setProject?.(b, H),
      undo: () => a.value?.undo?.(),
      redo: () => a.value?.redo?.(),
      applyTemplate: (b) => a.value?.applyTemplate?.(b),
      notify: (b) => a.value?.notify?.(b),
      setUiTheme: (b) => a.value?.setUiTheme?.(b)
    }), () => Kl(Xu, { ...N, embedded: n.embedded, ref: a }, f);
  }
});
export {
  s1 as A,
  zo as B,
  Ao as C,
  kn as D,
  _n as E,
  el as F,
  Oo as G,
  gi as H,
  Bo as I,
  Uo as J,
  nl as K,
  ol as L,
  Xo as M,
  i1 as N,
  g as O,
  Jt as P,
  Po as Q,
  na as R,
  oa as S,
  ft as T,
  jt as U,
  Nt as V,
  al as W,
  Fo as X,
  Mo as Y,
  Xu as _,
  bn as a,
  We as b,
  dl as c,
  xn as d,
  wl as e,
  hn as f,
  gt as g,
  Yn as h,
  Jo as i,
  No as j,
  da as k,
  ta as l,
  kl as m,
  Wo as n,
  Zo as o,
  ra as p,
  Ot as q,
  Lo as r,
  qo as s,
  a1 as t,
  pa as u,
  o1 as v,
  ul as w,
  aa as x,
  sa as y,
  bl as z
};
