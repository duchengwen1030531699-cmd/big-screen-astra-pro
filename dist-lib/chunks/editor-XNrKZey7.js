import { ref as S, computed as K, watch as Ue, onBeforeUnmount as Vn, toRaw as Hn, onMounted as sl, openBlock as r, createElementBlock as u, createElementVNode as n, Fragment as U, renderList as J, normalizeStyle as ge, toDisplayString as h, withModifiers as fe, normalizeClass as ae, createVNode as d, withCtx as yn, createCommentVNode as k, createTextVNode as V, nextTick as Ct, unref as a, createBlock as G, resolveDynamicComponent as xe, withDirectives as pe, vModelText as Ce, defineAsyncComponent as At, shallowRef as Nl, renderSlot as nn, withKeys as xt, vShow as Rn, Transition as Ol, vModelSelect as Hl, defineComponent as Rl, h as Bl } from "vue";
import { _ as ql, b as rl, r as dl, H as Jl, d as Ht, h as Fl, i as Gl, e as Kl, f as Wl, a as Bn } from "./ScreenPlayer-CaRWHXIJ.js";
import { K as ul, L as Ne, f as cn, y as yt, P as ct, n as Xl, b as Yl, k as fn, aj as Zl, af as ml, E as je, F as Ql, G as _l, B as eo, H as $n, $ as ln, _ as qn, Y as pl, h as Mn, e as on, I as st, ah as $e, d as to, a2 as Xe, ae as gn, v as bn, w as no, D as lo, a as oo, q as ao, ag as Jn } from "./context-DoCWroS7.js";
import { m as Rt, c as io, r as an, l as so, u as sn, t as Tt, s as ro } from "./ui-themes-IJz7m062.js";
import { c as I, a as rn, l as uo, X as Bt, A as We } from "./geography-BWtv032C.js";
import { l as mo, p as po } from "./component-loader-C-cNuCPO.js";
const vo = I("AlignCenterIcon", [
  ["path", { d: "M17 12H7", key: "16if0g" }],
  ["path", { d: "M19 18H5", key: "18s9l3" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const yo = I("AlignEndVerticalIcon", [
  ["rect", { width: "16", height: "6", x: "2", y: "4", rx: "2", key: "10wcwx" }],
  ["rect", { width: "9", height: "6", x: "9", y: "14", rx: "2", key: "4p5bwg" }],
  ["path", { d: "M22 22V2", key: "12ipfv" }]
]);
const Fn = I("AlignLeftIcon", [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const co = I("AlignRightIcon", [
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M21 18H7", key: "1ygte8" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
const fo = I("AlignStartVerticalIcon", [
  ["rect", { width: "9", height: "6", x: "6", y: "14", rx: "2", key: "lpm2y7" }],
  ["rect", { width: "16", height: "6", x: "6", y: "4", rx: "2", key: "rdj6ps" }],
  ["path", { d: "M2 2v20", key: "1ivd8o" }]
]);
const go = I("AlignVerticalJustifyCenterIcon", [
  ["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2", key: "1i8z2d" }],
  ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2", key: "ypihtt" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
const bo = I("ArrowDownToLineIcon", [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
]);
const wo = I("ArrowDownIcon", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const ko = I("ArrowUpToLineIcon", [
  ["path", { d: "M5 3h14", key: "7usisc" }],
  ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
  ["path", { d: "M12 7v14", key: "1akyts" }]
]);
const ho = I("ArrowUpIcon", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const dn = I("BlocksIcon", [
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  [
    "path",
    {
      d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
      key: "1fpvtg"
    }
  ]
]);
const Dt = I("BoxIcon", [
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
const xo = I("CheckCheckIcon", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const qt = I("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const un = I("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const Gn = I("ChevronLeftIcon", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const $t = I("ChevronRightIcon", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const Co = I("CircleAlertIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
const vl = I("CircleCheckIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Vo = I("CircleHelpIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const $o = I("CloudUploadIcon", [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
]);
const Mo = I("CloudIcon", [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
]);
const So = I("CodeXmlIcon", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
]);
const Nt = I("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const wn = I("DatabaseIcon", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
const kn = I("DownloadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const jo = I("EarthIcon", [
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
const Uo = I("EllipsisIcon", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
const mn = I("ExternalLinkIcon", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const Lo = I("EyeOffIcon", [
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
const Kn = I("EyeIcon", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const Wn = I("FileJsonIcon", [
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
const Xn = I("FolderOpenIcon", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const zo = I("Grid2x2Icon", [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
]);
const Io = I("GroupIcon", [
  ["path", { d: "M3 7V5c0-1.1.9-2 2-2h2", key: "adw53z" }],
  ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2", key: "an4l38" }],
  ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2", key: "144t0e" }],
  ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2", key: "rtnfgi" }],
  ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1", key: "1eyiv7" }],
  ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1", key: "1qlmkx" }]
]);
const Eo = I("HandIcon", [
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
const pn = I("HistoryIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
const Po = I("ImageIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
const Ao = I("InfoIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
]);
const Yn = I("KeyboardIcon", [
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
const To = I("LayersIcon", [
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
const Zn = I("LayoutTemplateIcon", [
  ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
  ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
  ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
]);
const Qn = I("LoaderCircleIcon", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Do = I("LockOpenIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
]);
const _n = I("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
const No = I("LogInIcon", [
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
  ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
  ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }]
]);
const Oo = I("MagnetIcon", [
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
const el = I("Maximize2Icon", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const Ho = I("Minimize2Icon", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const tl = I("MonitorIcon", [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
]);
const Ro = I("MousePointer2Icon", [
  [
    "path",
    {
      d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
      key: "edeuup"
    }
  ]
]);
const Bo = I("MoveHorizontalIcon", [
  ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }]
]);
const qo = I("MoveVerticalIcon", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m8 18 4 4 4-4", key: "bh5tu3" }],
  ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }]
]);
const Jo = I("PaintbrushIcon", [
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
const Fo = I("PaletteIcon", [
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
const nl = I("PanelLeftIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
const Go = I("PanelRightIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const hn = I("PanelTopIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }]
]);
const ll = I("PauseIcon", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
const Ko = I("PencilIcon", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Jt = I("PlayIcon", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
const Ye = I("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Wo = I("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
const Xo = I("RotateCcwIcon", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Yo = I("SaveIcon", [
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
const Zo = I("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
const Qo = I("Settings2Icon", [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const _o = I("ShapesIcon", [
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
const vn = I("Share2Icon", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
const ea = I("ShieldCheckIcon", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const ta = I("SlidersHorizontalIcon", [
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
const ol = I("SparklesIcon", [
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
const ft = I("Trash2Icon", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const na = I("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const la = I("UngroupIcon", [
  ["rect", { width: "8", height: "6", x: "5", y: "4", rx: "1", key: "nzclkv" }],
  ["rect", { width: "8", height: "6", x: "11", y: "14", rx: "1", key: "4tytwb" }]
]);
const Mt = I("UploadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
const oa = I("VideoIcon", [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
]);
const al = I("WorkflowIcon", [
  ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
  ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
  ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
]);
function aa(l = {}) {
  const T = ul({ storage: l.storage, registry: l.registry }), v = T.storage, i = T.registry, c = S(
    /** @type {AstraProject} */
    l.initialProject ? Ne(JSON.parse(JSON.stringify(l.initialProject)), { registry: i }) : Rt()
  ), b = S(
    /** @type {string[]} */
    []
  ), O = S(!1), z = S(!0), y = S(!1), x = S(
    /** @type {Record<string, string>} */
    {}
  ), H = S(
    /** @type {any[]} */
    []
  ), B = S(
    /** @type {any[]} */
    []
  ), P = S(
    /** @type {any[]} */
    []
  ), C = S("正在恢复项目"), E = S(""), F = S(0), q = S(0), A = io();
  let se, de, re = !1, we = 0;
  const Le = (w, j = "更新画布") => typeof w == "string" && w.trim() ? w : j;
  function Me() {
    O.value && (C.value = "正在保存…", clearTimeout(se), se = setTimeout(Se, 650));
  }
  const _ = () => JSON.parse(JSON.stringify(Hn(c.value))), Z = K(
    () => c.value.nodes.filter((w) => b.value.includes(w.id))
  ), Ve = K(() => Z.value.length === 1 ? Z.value[0] : null), Ee = K(() => cn(Z.value));
  function ee(w) {
    E.value = w, clearTimeout(de), de = setTimeout(() => E.value = "", 3200);
  }
  function te(w = "更新画布") {
    const j = A.record(c.value, Le(w));
    return j && (q.value += 1), j;
  }
  function Oe(w = "批量操作") {
    A.beginTransaction(Le(w, "批量操作")), q.value += 1;
  }
  function ve(w) {
    const j = typeof w == "string" && w.trim() ? w : void 0, L = A.commitTransaction(c.value, j);
    return q.value += 1, L && (l.onChange?.(_()), Me()), L;
  }
  function ze() {
    A.cancelTransaction(), q.value += 1;
  }
  function Ze() {
    const w = A.undo();
    if (!w) return;
    q.value += 1;
    const j = JSON.stringify(c.value.assets);
    c.value = w, j !== JSON.stringify(c.value.assets) && be().catch(() => ee("素材恢复失败，请重新打开项目")), b.value = b.value.filter(
      (L) => c.value.nodes.some((D) => D.id === L)
    );
  }
  function lt() {
    const w = A.redo();
    if (!w) return;
    q.value += 1;
    const j = JSON.stringify(c.value.assets);
    c.value = w, j !== JSON.stringify(c.value.assets) && be().catch(() => ee("素材恢复失败，请重新打开项目")), b.value = b.value.filter(
      (L) => c.value.nodes.some((D) => D.id === L)
    );
  }
  async function Qe() {
    let w = !1;
    try {
      if (l.initialProject)
        c.value = Ne(JSON.parse(JSON.stringify(l.initialProject)), {
          registry: i
        }), w = !0;
      else if (l.autoHydrate !== !1) {
        const X = await v.getActiveProjectId?.(), le = X ? await v.getProject(X) : null;
        le && (c.value = Ne(le, { registry: i }), w = !0);
      }
      const [j, L, D] = await Promise.all([
        v.listAssets().catch(() => []),
        v.listProjects().catch(() => []),
        v.listSnapshots(c.value.id).catch(() => [])
      ]);
      H.value = j, await be(), B.value = [...L].sort((X, le) => (le.updatedAt || 0) - (X.updatedAt || 0)), P.value = D.filter((X) => X.projectId === c.value.id).sort((X, le) => (le.createdAt || 0) - (X.createdAt || 0)), C.value = w ? "已恢复上次设计" : "所有修改自动保存";
    } catch {
      ee("本机存储不可用，请及时导出配置"), C.value = "存储不可用";
    }
    O.value = !0, te();
  }
  async function be() {
    const w = ++we, j = await v.resolveAssets(c.value.assets);
    if (re || w !== we) {
      yt(j);
      return;
    }
    const L = x.value;
    x.value = j, yt(L);
  }
  async function Se() {
    if (O.value)
      try {
        const w = { ..._(), updatedAt: Date.now() };
        await v.saveProject(w), await v.setActiveProjectId?.(c.value.id), await l.onSave?.(w), C.value = "已保存到本机";
      } catch {
        C.value = "保存失败，请导出备份";
      }
  }
  Ue(
    c,
    () => {
      F.value++, !(!O.value || A.inTransaction()) && (l.onChange?.(_()), Me());
    },
    { deep: !0 }
  );
  function qe(w, j = !1) {
    if (w.locked) return;
    const L = w.group ? c.value.nodes.filter((D) => D.group === w.group && !D.locked).map((D) => D.id) : [w.id];
    if (j) {
      const D = L.every((X) => b.value.includes(X));
      b.value = D ? b.value.filter((X) => !L.includes(X)) : [.../* @__PURE__ */ new Set([...b.value, ...L])];
    } else b.value.includes(w.id) || (b.value = L);
  }
  function Pe(w, j) {
    const L = fn(
      w,
      {
        x: j?.x ?? Math.round((c.value.width - 400) / 2),
        y: j?.y ?? Math.round((c.value.height - 300) / 2)
      },
      i
    );
    return w === "header" && (L.x = 0, L.y = 0, L.w = c.value.width), c.value.nodes.push(L), b.value = [L.id], te(), ee("已添加" + L.name), L;
  }
  function He() {
    const w = b.value.filter(
      (j) => !c.value.nodes.find((L) => L.id === j)?.locked
    );
    c.value.nodes = c.value.nodes.filter((j) => !w.includes(j.id)), b.value = [], te();
  }
  function _e() {
    if (!Z.value.length) return;
    const w = /* @__PURE__ */ new Map(), j = Z.value.map((L) => {
      const D = JSON.parse(JSON.stringify(L));
      return D.id = ct(), D.x += 24, D.y += 24, D.name += " 副本", D.group && (w.has(D.group) || w.set(D.group, ct()), D.group = w.get(D.group)), D;
    });
    c.value.nodes.push(...j), b.value = j.map((L) => L.id), te();
  }
  function Je() {
    if (Z.value.length < 2) {
      ee("选择两个或更多组件后可组合");
      return;
    }
    const w = ct();
    Z.value.forEach((j) => j.group = w), te(), ee("已组合，双击组件可单独选择");
  }
  function Ae() {
    Z.value.forEach((w) => w.group = null), te();
  }
  function Fe(w) {
    const j = new Set(b.value), L = c.value.nodes;
    if (w === "front")
      c.value.nodes = [
        ...L.filter((D) => !j.has(D.id)),
        ...L.filter((D) => j.has(D.id))
      ];
    else if (w === "back")
      c.value.nodes = [
        ...L.filter((D) => j.has(D.id)),
        ...L.filter((D) => !j.has(D.id))
      ];
    else {
      const D = L.map((X, le) => j.has(X.id) ? le : -1).filter((X) => X >= 0);
      w === "up" && D.reverse();
      for (const X of D) {
        const le = w === "up" ? X + 1 : X - 1;
        le >= 0 && le < L.length && !j.has(L[le].id) && ([L[X], L[le]] = [L[le], L[X]]);
      }
    }
    te();
  }
  function Re(w, j) {
    if (!w || !j || w === j) return;
    const L = [...c.value.nodes], D = L.findIndex((gt) => gt.id === w), X = L.findIndex((gt) => gt.id === j);
    if (D < 0 || X < 0) return;
    const [le] = L.splice(D, 1);
    L.splice(X, 0, le), c.value.nodes = L, te("调整图层顺序");
  }
  function f(w) {
    Yl(
      Z.value.filter((j) => !j.locked),
      w,
      c.value
    ), te();
  }
  function e(w) {
    if (Z.value.length < 3) {
      ee("等间距排列需要选择至少三个组件");
      return;
    }
    Xl(
      Z.value.filter((j) => !j.locked),
      w
    ), te();
  }
  async function t(w, j) {
    if (j !== F.value) throw Error("原稿已经更新，请基于最新画布重新生成");
    const L = Ne(JSON.parse(JSON.stringify(w)), { registry: i }), D = await v.resolveAssets(L.assets);
    if (await Se(), re || j !== F.value)
      throw yt(D), Error("准备应用期间原稿已更新，请保留手动修改后重试");
    te(), we++;
    const X = x.value;
    return c.value = L, x.value = D, b.value = [], te(), yt(X), await Se(), C.value === "保存失败，请导出备份" && ee("已应用，本机保存失败，请导出项目备份"), L;
  }
  async function M(w, { savePrevious: j = !0 } = {}) {
    j && await Se(), c.value = Ne(w, { registry: i }), b.value = [], A.reset(c.value, "切换项目"), q.value += 1, await be(), P.value = (await v.listSnapshots(c.value.id).catch(() => [])).filter((L) => L.projectId === c.value.id).sort((L, D) => (D.createdAt || 0) - (L.createdAt || 0)), j && await Se(), B.value = (await v.listProjects().catch(() => [])).sort(
      (L, D) => (D.updatedAt || 0) - (L.updatedAt || 0)
    );
  }
  async function m(w) {
    await M(Rt(w)), ee("模板已创建，原项目已保存");
  }
  async function N(w) {
    const j = Ne(JSON.parse(JSON.stringify(w)), { registry: i });
    j.id = ct(), j.name = ((j.name || "未命名大屏") + " 副本").slice(0, 80), j.updatedAt = Date.now(), await v.saveProject(j), await M(j), ee("已复制项目「" + j.name + "」");
  }
  async function R(w) {
    if (!w) return;
    await v.deleteProject(w);
    const j = await v.listSnapshots(w).catch(() => []);
    for (const D of j)
      D.projectId === w && await v.deleteSnapshot(D.id);
    const L = (await v.listProjects().catch(() => [])).filter((D) => D.id !== w).sort((D, X) => (X.updatedAt || 0) - (D.updatedAt || 0));
    if (c.value.id === w) {
      const D = Ne(L.length ? L[0] : Rt("blank"), {
        registry: i
      });
      c.value = D, b.value = [], A.reset(c.value, "切换项目"), q.value += 1, await be(), P.value = (await v.listSnapshots(c.value.id).catch(() => [])).filter((X) => X.projectId === c.value.id).sort((X, le) => (le.createdAt || 0) - (X.createdAt || 0)), await Se(), B.value = (await v.listProjects().catch(() => [])).sort(
        (X, le) => (le.updatedAt || 0) - (X.updatedAt || 0)
      );
    } else
      B.value = L;
    ee("已删除本地项目");
  }
  async function Y(w) {
    const j = typeof w == "string" ? w.trim().slice(0, 60) : "", L = {
      id: ct(),
      projectId: c.value.id,
      name: j || "设计快照 " + (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      createdAt: Date.now(),
      project: _()
    };
    return await v.saveSnapshot(L), P.value.unshift(L), ee("快照已保存到本机"), L;
  }
  async function W(w, j) {
    const L = String(j || "").trim().slice(0, 60);
    if (!L) {
      ee("快照名称不能为空");
      return;
    }
    const D = P.value.find((le) => le.id === w);
    if (!D) return;
    const X = { ...JSON.parse(JSON.stringify(Hn(D))), name: L };
    await v.saveSnapshot(X), D.name = L, ee("快照已重命名");
  }
  async function ye(w) {
    await v.deleteSnapshot(w), P.value = P.value.filter((j) => j.id !== w), ee("快照已删除");
  }
  async function ne(w) {
    if (w?.id) {
      if (!c.value.assets.some((j) => j.id === w.id)) {
        const { blob: j, ...L } = w;
        c.value.assets.push(L);
      }
      c.value.background.assetId = w.id, await be(), te("设置画布背景"), ee("已设为画布背景，支持撤销");
    }
  }
  function ue() {
    !c.value.background.assetId && !c.value.background.image || (c.value.background.assetId = "", c.value.background.image = "", te("清除画布背景"), ee("已清除画布背景图"));
  }
  async function Be(w) {
    c.value = Ne(w.project, { registry: i }), b.value = [], te(), await be(), ee("已恢复快照，可撤销");
  }
  async function ke(w) {
    const j = [];
    for (const L of w) {
      const D = await v.uploadAsset(L);
      H.value.unshift(D), j.push(D);
      const { blob: X, ...le } = D;
      c.value.assets.push(le);
    }
    return await be(), te(), ee("素材已加入本机素材库"), j;
  }
  async function he(w) {
    if (!c.value.assets.some((j) => j.id === w.id)) {
      const { blob: j, ...L } = w;
      c.value.assets.push(L), await be();
    }
  }
  function et(w) {
    if (!c.value.assets.some((L) => L.id === w.id)) {
      const { blob: L, ...D } = w;
      c.value.assets.push(D), be();
    }
    const j = Pe(
      w.type === "model" ? "model" : w.type === "video" ? "video" : w.type === "svg" ? "svg" : "image"
    );
    j.props.assetId = w.id, j.name = w.name, te();
  }
  async function rt(w) {
    if (c.value.nodes.some(
      (j) => j.props.assetId === w.id || j.props.sceneObjects?.some((L) => L.assetId === w.id)
    ) || c.value.background.assetId === w.id) {
      ee("素材正在当前大屏中使用，请先解除引用");
      return;
    }
    await v.deleteAsset(w.id), H.value = H.value.filter((j) => j.id !== w.id), c.value.assets = c.value.assets.filter((j) => j.id !== w.id), await be(), te();
  }
  return Vn(() => {
    re = !0, clearTimeout(se), clearTimeout(de), yt(x.value);
  }), Qe(), {
    project: c,
    revision: F,
    commitAgentDraft: t,
    selectedIds: b,
    selected: Z,
    selection: Ve,
    selectionBounds: Ee,
    ready: O,
    playing: z,
    preview: y,
    assetUrls: x,
    libraryAssets: H,
    projects: B,
    snapshots: P,
    saveStatus: C,
    toast: E,
    notify: ee,
    record: te,
    beginTransaction: Oe,
    commitTransaction: ve,
    cancelTransaction: ze,
    inTransaction: K(() => (q.value, A.inTransaction())),
    undo: Ze,
    redo: lt,
    canUndo: K(() => (q.value, A.canUndo())),
    canRedo: K(() => (q.value, A.canRedo())),
    historySize: K(() => (q.value, A.size())),
    historyBytes: K(() => (q.value, A.totalBytes())),
    historyLabel: K(() => (q.value, A.currentLabel())),
    select: qe,
    add: Pe,
    remove: He,
    duplicate: _e,
    group: Je,
    ungroup: Ae,
    reorder: Fe,
    moveLayer: Re,
    align: f,
    distribute: e,
    applyTemplate: m,
    setProject: M,
    duplicateProject: N,
    deleteProject: R,
    snapshot: Y,
    renameSnapshot: W,
    deleteSnapshot: ye,
    setBackgroundAsset: ne,
    clearBackgroundImage: ue,
    restoreSnapshot: Be,
    addAssets: ke,
    includeAsset: he,
    useAsset: et,
    deleteAsset: rt,
    save: Se,
    raw: _
  };
}
async function ia(l) {
  const T = new Uint8Array(await l.arrayBuffer()), v = new DataView(T.buffer), i = new TextDecoder(), c = /* @__PURE__ */ new Map();
  if (T.length > 160 * 1024 * 1024) throw Error("项目包最大 160 MB");
  let b = 0;
  for (; b + 30 <= T.length && v.getUint32(b, !0) === 67324752; ) {
    const z = v.getUint16(b + 8, !0), y = v.getUint32(b + 18, !0), x = v.getUint16(b + 26, !0), H = v.getUint16(b + 28, !0), B = i.decode(T.slice(b + 30, b + 30 + x)), P = b + 30 + x + H;
    if (z !== 0) throw Error("请使用 Astra Studio 导出的原始项目包");
    if (y > 50 * 1024 * 1024 || P + y > T.length || c.size > 501)
      throw Error("项目包数据不完整或过大");
    c.set(B, T.slice(P, P + y)), b = P + y;
  }
  if (!c.has("screen.astra.json")) throw Error("项目包内缺少 screen.astra.json");
  const O = Ne(JSON.parse(i.decode(c.get("screen.astra.json"))));
  for (const z of O.assets) {
    const y = [...c.entries()].find(([x]) => x.startsWith("assets/" + z.id + "-"));
    if (y) {
      let x = new Blob([y[1]], { type: z.mime });
      z.type === "svg" && (x = new Blob([Zl(await x.text())], { type: "image/svg+xml" })), await ml("assets", { ...z, cloud: !1, url: "", blob: x }), z.cloud = !1, z.url = "";
    }
  }
  return O;
}
const sa = `<script setup>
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
`, ra = `export const WIDTH = 1600;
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
`, da = `import { pathData, mirrored } from './geometry.js';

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
`, ua = `// One catalogue drives the picker, renderer, config validation and exports.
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
function yl(l, T = null) {
  const v = JSON.stringify(l, null, 2).replaceAll("<", "\\u003c"), i = `<script>
${T ? `import headerBackground from './${T}';
` : ""}const defaultConfig = ${v};
${T ? `defaultConfig.background.url = headerBackground;
` : ""}<\/script>
`, c = (O) => O.replace(/^export\s+/gm, ""), b = c(
    da.replace(
      /^import\s*\{[^}]*\}\s*from\s*['"]\.\/geometry\.js['"];?/m,
      () => c(ra)
    )
  );
  return i + sa.replace(
    /^import\s*\{\s*sitePath\s*\}\s*from\s*['"]\.\.\/paths\.js['"];?/m,
    "const sitePath = (value) => value;"
  ).replace(
    /^import\s*\{\s*trimLinePaths\s*\}\s*from\s*['"]\.\/pathTrimming(?:\.js)?['"];?/m,
    () => b
  ).replace(
    /^import\s*\{[^}]*\}\s*from\s*['"]\.\/lineEffects(?:\.js)?['"];?/m,
    () => c(ua)
  ).replace(
    /config\s*:\s*\{\s*type\s*:\s*Object\s*,\s*required\s*:\s*true\s*,?\s*\}/,
    "config: { type: Object, default: () => defaultConfig }"
  );
}
function xn(l, T) {
  const v = URL.createObjectURL(l), i = document.createElement("a");
  i.href = v, i.download = T, i.click(), setTimeout(() => URL.revokeObjectURL(v), 3e4);
}
const il = new TextEncoder();
function ma(l) {
  let T = 4294967295;
  for (const v of l) {
    T ^= v;
    for (let i = 0; i < 8; i++) T = T >>> 1 ^ (T & 1 ? 3988292384 : 0);
  }
  return (T ^ 4294967295) >>> 0;
}
function cl(l) {
  const T = [], v = [];
  let i = 0, c = 0;
  for (const z of l) {
    const y = il.encode(z.name), x = typeof z.content == "string" ? il.encode(z.content) : z.content, H = ma(x), B = new Uint8Array(30 + y.length), P = new DataView(B.buffer);
    P.setUint32(0, 67324752, !0), P.setUint16(4, 20, !0), P.setUint16(6, 2048, !0), P.setUint32(14, H, !0), P.setUint32(18, x.length, !0), P.setUint32(22, x.length, !0), P.setUint16(26, y.length, !0), B.set(y, 30), T.push(B, x);
    const C = new Uint8Array(46 + y.length), E = new DataView(C.buffer);
    E.setUint32(0, 33639248, !0), E.setUint16(4, 20, !0), E.setUint16(6, 20, !0), E.setUint16(8, 2048, !0), E.setUint32(16, H, !0), E.setUint32(20, x.length, !0), E.setUint32(24, x.length, !0), E.setUint16(28, y.length, !0), E.setUint32(42, i, !0), C.set(y, 46), v.push(C), c += C.length, i += B.length + x.length;
  }
  const b = new Uint8Array(22), O = new DataView(b.buffer);
  return O.setUint32(0, 101010256, !0), O.setUint16(8, l.length, !0), O.setUint16(10, l.length, !0), O.setUint32(12, c, !0), O.setUint32(16, i, !0), new Blob([...T, ...v, b], { type: "application/zip" });
}
async function fl(l) {
  const T = await fetch(je(l.background.url));
  if (!T.ok) throw Error("背景素材未能加载，请检查网络后重试");
  const v = await T.blob(), i = new Uint8Array(await v.arrayBuffer()), c = v.type === "image/jpeg" ? "jpg" : v.type === "image/webp" ? "webp" : "png";
  return { bytes: i, ext: c, blob: v };
}
async function Qu(l) {
  const T = await fl(l), v = "header-background." + T.ext;
  return cl([
    {
      name: "DashboardHeader.vue",
      content: yl(
        { ...l, background: { ...l.background, url: v } },
        v
      )
    },
    { name: v, content: T.bytes },
    { name: "header.config.json", content: JSON.stringify(l, null, 2) },
    {
      name: "README.md",
      content: `# Dashboard Header

Vue 3.5+。将 DashboardHeader.vue 和 header-background.` + T.ext + ` 放到同一目录。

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
async function _u(l) {
  const { blob: T } = await fl(l), v = await new Promise((i, c) => {
    const b = new FileReader();
    b.onload = () => i(b.result), b.onerror = c, b.readAsDataURL(T);
  });
  return yl({ ...l, background: { ...l.background, url: v } });
}
const pa = { class: "aw-editor-region" }, va = { class: "aw-ruler-h" }, ya = { class: "aw-ruler-v" }, ca = { class: "aw-selection-label" }, fa = ["aria-label", "onPointerdown"], ga = { class: "aw-canvas-floating" }, ba = {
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
  setup(l, { expose: T, emit: v }) {
    const i = l, c = v, b = S(), O = S(), z = S({ width: 0, height: 0 }), y = S(0.4), x = S(1), H = S([]), B = S([]), P = S(null), C = S(!1), E = S(!1), F = S(!1);
    let q, A = null, se, de, re = !1;
    function we(f) {
      re || (re = !0, c("transaction-start", f));
    }
    function Le() {
      return re ? (re = !1, c("transaction-end"), !0) : !1;
    }
    function Me() {
      re && (re = !1, c("transaction-cancel"));
    }
    const _ = K(
      () => i.project.nodes.filter((f) => i.selectedIds.includes(f.id) && f.visible)
    ), Z = K(() => cn(_.value)), Ve = K(
      () => Array.from({ length: Math.ceil(i.project.width / 100) + 1 }, (f, e) => e * 100)
    ), Ee = K(
      () => Array.from({ length: Math.ceil(i.project.height / 100) + 1 }, (f, e) => e * 100)
    ), ee = K(
      () => Math.max(44, (z.value.width - i.project.width * y.value) / 2)
    ), te = K(
      () => Math.max(48, (z.value.height - i.project.height * y.value) / 2)
    ), Oe = K(() => {
      const f = 1 / Math.max(0.06, y.value), e = y.value < 0.35 ? 50 : 20;
      return {
        "--grid-major-w": Math.max(1, +(1.25 * f).toFixed(2)) + "px",
        "--grid-minor-w": Math.max(1, +(0.9 * f).toFixed(2)) + "px",
        backgroundSize: `100px 100px, 100px 100px, ${e}px ${e}px, ${e}px ${e}px`
      };
    });
    function ve() {
      if (!b.value) return;
      const f = b.value.getBoundingClientRect();
      z.value = { width: b.value.clientWidth, height: b.value.clientHeight }, y.value = Math.max(
        0.06,
        Math.min((f.width - 88) / i.project.width, (f.height - 100) / i.project.height)
      ) * x.value;
    }
    function ze(f) {
      const e = O.value.getBoundingClientRect();
      return { x: (f.clientX - e.left) / y.value, y: (f.clientY - e.top) / y.value };
    }
    function Ze(f) {
      return f.button === 1 || C.value || E.value ? (f.preventDefault(), A = {
        kind: "pan",
        x: f.clientX,
        y: f.clientY,
        left: b.value.scrollLeft,
        top: b.value.scrollTop
      }, F.value = !0, b.value.setPointerCapture(f.pointerId), !0) : !1;
    }
    function lt(f, e) {
      Ze(e) || e.button !== 0 || i.readonly || (e.stopPropagation(), !f.locked && (c("select", f, e.shiftKey || e.metaKey || e.ctrlKey), Ct(() => {
        const t = i.project.nodes.filter((m) => i.selectedIds.includes(m.id) && !m.locked), M = cn(t);
        M && (A = {
          kind: "move",
          point: ze(e),
          box: { ...M },
          original: t.map((m) => ({ id: m.id, x: m.x, y: m.y, w: m.w, h: m.h }))
        }, we("移动组件"), b.value.setPointerCapture(e.pointerId));
      })));
    }
    function Qe(f) {
      if (Ze(f) || f.button !== 0 || i.readonly || f.target.closest(".aw-screen-widget,.aw-selection")) return;
      const e = ze(f);
      A = { kind: "marquee", point: e, extend: f.shiftKey, previous: [...i.selectedIds] }, f.shiftKey || c("selection", []), P.value = { x: e.x, y: e.y, w: 0, h: 0 }, b.value.setPointerCapture(f.pointerId);
    }
    function be(f, e) {
      i.readonly || (f.preventDefault(), f.stopPropagation(), Z.value && (A = {
        kind: "resize",
        handle: e,
        point: ze(f),
        box: { ...Z.value },
        original: _.value.filter((t) => !t.locked).map((t) => ({ id: t.id, x: t.x, y: t.y, w: t.w, h: t.h }))
      }, we("缩放组件"), b.value.setPointerCapture(f.pointerId)));
    }
    function Se(f) {
      if (i.readonly || _.value.length !== 1) return;
      const e = _.value[0];
      if (e.locked) return;
      f.preventDefault(), f.stopPropagation();
      const t = e.x + e.w / 2, M = e.y + e.h / 2, m = ze(f);
      A = {
        kind: "rotate",
        nodeId: e.id,
        cx: t,
        cy: M,
        startAngle: Math.atan2(m.y - M, m.x - t),
        initialRotation: Number(e.rotation || 0)
      }, we("旋转组件"), b.value.setPointerCapture(f.pointerId);
    }
    function qe(f) {
      if (i.readonly) return;
      const e = f.target.closest?.("[data-node-id]");
      if (e) {
        const t = e.getAttribute("data-node-id"), M = i.project.nodes.find((m) => m.id === t);
        M && !i.selectedIds.includes(t) && !M.locked && c("selection", [t]);
      }
      c("context-menu", { x: f.clientX, y: f.clientY, hasTarget: !!e });
    }
    function Pe(f) {
      if (!A) return;
      if (A.kind === "pan") {
        b.value.scrollLeft = A.left - (f.clientX - A.x), b.value.scrollTop = A.top - (f.clientY - A.y);
        return;
      }
      const e = ze(f), t = e.x - (A.point?.x ?? 0), M = e.y - (A.point?.y ?? 0);
      if (A.kind === "rotate") {
        const R = i.project.nodes.find((ye) => ye.id === A.nodeId);
        if (!R) return;
        const Y = (Math.atan2(e.y - A.cy, e.x - A.cx) - A.startAngle) * 180 / Math.PI;
        let W = A.initialRotation + Y;
        for (W = f.shiftKey ? Math.round(W / 15) * 15 : Math.round(W); W > 180; ) W -= 360;
        for (; W < -180; ) W += 360;
        R.rotation = W;
        return;
      }
      if (A.kind === "marquee") {
        P.value = {
          x: Math.min(e.x, A.point.x),
          y: Math.min(e.y, A.point.y),
          w: Math.abs(t),
          h: Math.abs(M)
        };
        return;
      }
      const m = A.original, N = i.project.nodes.filter((R) => m.some((Y) => Y.id === R.id));
      if (A.kind === "move") {
        B.value = [];
        let R = A.box.x + t, Y = A.box.y + M;
        if (i.project.snap && !f.altKey) {
          const W = Ql(
            { ...A.box, x: R, y: Y },
            i.project.nodes.filter((ye) => !m.some((ne) => ne.id === ye.id)),
            i.project.width,
            i.project.height,
            i.project.grid,
            8 / y.value
          );
          R = W.x, Y = W.y, H.value = W.guides;
        } else H.value = [];
        for (const W of N) {
          const ye = m.find((ne) => ne.id === W.id);
          W.x = Math.round(ye.x + R - A.box.x), W.y = Math.round(ye.y + Y - A.box.y);
        }
      }
      if (A.kind === "resize") {
        const R = A.box, Y = A.handle;
        let W = R.x, ye = R.y, ne = R.w, ue = R.h;
        if (Y.includes("e") && (ne = Math.max(24, R.w + t)), Y.includes("s") && (ue = Math.max(24, R.h + M)), Y.includes("w") && (ne = Math.max(24, R.w - t), W = R.x + R.w - ne), Y.includes("n") && (ue = Math.max(24, R.h - M), ye = R.y + R.h - ue), f.shiftKey) {
          const ke = R.w / R.h;
          Math.abs(t) > Math.abs(M) ? ue = ne / ke : ne = ue * ke, Y.includes("w") && (W = R.x + R.w - ne), Y.includes("n") && (ye = R.y + R.h - ue);
        }
        if (i.project.snap && !f.altKey) {
          const ke = i.project.nodes.filter((et) => !m.some((rt) => rt.id === et.id)), he = _l(
            { x: W, y: ye, w: ne, h: ue },
            Y,
            ke,
            i.project.width,
            i.project.height,
            {
              threshold: 8 / y.value,
              minSize: 24,
              keepAspect: !!f.shiftKey,
              aspectRatio: R.w / Math.max(1, R.h)
            }
          );
          W = he.x, ye = he.y, ne = he.w, ue = he.h, H.value = he.guides, B.value = he.sizeGuides;
        } else
          H.value = [], B.value = [];
        const Be = m.map((ke) => ({ ...ke }));
        eo(Be, R, { x: W, y: ye, w: ne, h: ue });
        for (const ke of N) {
          const he = Be.find((et) => et.id === ke.id);
          Object.assign(ke, {
            x: Math.round(he.x),
            y: Math.round(he.y),
            w: Math.round(he.w),
            h: Math.round(he.h)
          });
        }
      }
    }
    function He(f) {
      A && (de = { clientX: f.clientX, clientY: f.clientY, altKey: f.altKey, shiftKey: f.shiftKey }, se || (se = requestAnimationFrame(() => {
        se = null, Pe(de);
      })));
    }
    function _e(f) {
      if (A) {
        if (se && (cancelAnimationFrame(se), se = null, Pe(de)), A.kind === "marquee") {
          const e = P.value, t = i.project.nodes.filter(
            (M) => M.visible && !M.locked && M.x < e.x + e.w && M.x + M.w > e.x && M.y < e.y + e.h && M.y + M.h > e.y
          ).map((M) => M.id);
          c("selection", A.extend ? [.../* @__PURE__ */ new Set([...A.previous, ...t])] : t);
        } else A.kind !== "pan" && (Le() || c("record"));
        A = null, H.value = [], B.value = [], P.value = null, F.value = !1, b.value?.hasPointerCapture(f.pointerId) && b.value.releasePointerCapture(f.pointerId);
      }
    }
    function Je(f) {
      (f.ctrlKey || f.metaKey) && (f.preventDefault(), x.value = Math.min(4, Math.max(0.25, x.value * (f.deltaY > 0 ? 0.93 : 1.07))), ve());
    }
    function Ae(f) {
      /INPUT|TEXTAREA|SELECT/.test(f.target.tagName) || f.target.isContentEditable || f.code === "Space" && (f.preventDefault(), C.value = f.type === "keydown");
    }
    function Fe(f) {
      if (f.preventDefault(), i.readonly) return;
      const e = f.dataTransfer.getData("astra/component");
      if (e) {
        const t = ze(f);
        c("add", e, t);
      }
    }
    sl(() => {
      q = new ResizeObserver(ve), q.observe(b.value), b.value.addEventListener("wheel", Je, { passive: !1 }), window.addEventListener("keydown", Ae), window.addEventListener("keyup", Ae), ve();
    }), Ue(
      () => [i.project.width, i.project.height],
      () => {
        x.value = 1, ve();
      }
    ), Vn(() => {
      Me(), cancelAnimationFrame(se), q?.disconnect(), b.value?.removeEventListener("wheel", Je), window.removeEventListener("keydown", Ae), window.removeEventListener("keyup", Ae);
    });
    function Re(f) {
      x.value = Math.max(0.25, Math.min(4, x.value + f)), ve();
    }
    return T({
      fit() {
        x.value = 1, ve();
      },
      changeZoom: Re,
      hand: E
    }), (f, e) => (r(), u("div", pa, [
      e[8] || (e[8] = n("div", {
        class: "aw-ruler-corner",
        "aria-hidden": "true"
      }, "px", -1)),
      n("div", va, [
        (r(!0), u(U, null, J(Ve.value, (t) => (r(), u("span", {
          key: t,
          style: ge({ left: ee.value + t * y.value + "px" })
        }, h(t), 5))), 128))
      ]),
      n("div", ya, [
        (r(!0), u(U, null, J(Ee.value, (t) => (r(), u("span", {
          key: t,
          style: ge({ top: te.value + t * y.value + "px" })
        }, h(t), 5))), 128))
      ]),
      n("div", {
        ref_key: "viewport",
        ref: b,
        class: ae(["aw-canvas-viewport", { panning: C.value || E.value || F.value }]),
        onPointerdown: Qe,
        onPointermove: He,
        onPointerup: _e,
        onPointercancel: _e,
        onDragover: e[2] || (e[2] = fe(() => {
        }, ["prevent"])),
        onDrop: Fe
      }, [
        n("div", {
          class: "aw-canvas-space",
          style: ge({
            width: Math.max(l.project.width * y.value + 88, 100) + "px",
            height: Math.max(l.project.height * y.value + 100, 100) + "px"
          })
        }, [
          n("div", {
            ref_key: "stage",
            ref: O,
            class: "aw-stage",
            style: ge({
              width: l.project.width + "px",
              height: l.project.height + "px",
              left: ee.value + "px",
              top: te.value + "px",
              transform: `scale(${y.value})`
            }),
            onContextmenu: fe(qe, ["prevent"])
          }, [
            d(ql, {
              project: l.project,
              playing: l.playing,
              assets: l.assets,
              "selected-ids": l.selectedIds,
              interactive: !1,
              onNodeDown: lt,
              onNodeDoubleClick: e[1] || (e[1] = (t, M) => {
                M.stopPropagation(), l.readonly || c("selection", [t.id]);
              })
            }, {
              default: yn(() => [
                l.project.grid ? (r(), u("div", {
                  key: 0,
                  class: "aw-editor-grid",
                  style: ge(Oe.value)
                }, null, 4)) : k("", !0),
                (r(!0), u(U, null, J(H.value, (t, M) => (r(), u("div", {
                  key: M,
                  class: ae(["aw-alignment-guide", t.axis]),
                  style: ge(t.axis === "x" ? { left: t.position + "px" } : { top: t.position + "px" })
                }, null, 6))), 128)),
                (r(!0), u(U, null, J(B.value, (t, M) => (r(), u("div", {
                  key: "sg-" + M,
                  class: ae(["aw-size-guide", [t.axis, t.source]]),
                  style: ge({
                    left: t.x + "px",
                    top: t.y + "px",
                    width: t.axis === "w" ? t.length + "px" : void 0,
                    height: t.axis === "h" ? t.length + "px" : void 0,
                    "--handle-scale": 1 / y.value
                  })
                }, [
                  n("span", null, h(t.axis === "w" ? "等宽 " : "等高 ") + h(t.value), 1)
                ], 6))), 128)),
                Z.value ? (r(), u("div", {
                  key: 1,
                  class: "aw-selection",
                  style: ge({
                    left: Z.value.x + "px",
                    top: Z.value.y + "px",
                    width: Z.value.w + "px",
                    height: Z.value.h + "px",
                    "--handle-scale": 1 / y.value
                  })
                }, [
                  n("span", ca, [
                    V(h(_.value.length > 1 ? _.value.length + " 个组件" : _.value[0]?.name) + " ", 1),
                    n("i", null, h(Math.round(Z.value.w)) + " × " + h(Math.round(Z.value.h)), 1)
                  ]),
                  _.value.length === 1 && !_.value[0]?.locked ? (r(), u("button", {
                    key: 0,
                    class: "aw-rotate-handle",
                    "aria-label": "旋转组件",
                    title: "拖动旋转（按住 Shift 按 15° 步进）",
                    onPointerdown: e[0] || (e[0] = (t) => Se(t))
                  }, null, 32)) : k("", !0),
                  (r(), u(U, null, J(["nw", "n", "ne", "e", "se", "s", "sw", "w"], (t) => n("button", {
                    key: t,
                    class: ae(["aw-resize-handle", t]),
                    "aria-label": "从" + t + "方向缩放",
                    onPointerdown: (M) => be(M, t)
                  }, null, 42, fa)), 64))
                ], 4)) : k("", !0),
                P.value ? (r(), u("div", {
                  key: 2,
                  class: "aw-marquee",
                  style: ge({
                    left: P.value.x + "px",
                    top: P.value.y + "px",
                    width: P.value.w + "px",
                    height: P.value.h + "px"
                  })
                }, null, 4)) : k("", !0)
              ]),
              _: 1
            }, 8, ["project", "playing", "assets", "selected-ids"])
          ], 36)
        ], 4)
      ], 34),
      n("div", ga, [
        n("span", null, [
          e[7] || (e[7] = n("i", null, null, -1)),
          V(h(l.project.width) + " × " + h(l.project.height), 1)
        ]),
        n("div", null, [
          n("button", {
            "aria-label": "缩小画布",
            onClick: e[3] || (e[3] = (t) => Re(-0.25))
          }, "−"),
          n("button", {
            class: "zoom-value",
            onClick: e[4] || (e[4] = (t) => {
              x.value = 1, ve();
            })
          }, h(Math.round(y.value * 100)) + "%", 1),
          n("button", {
            "aria-label": "放大画布",
            onClick: e[5] || (e[5] = (t) => Re(0.25))
          }, "+")
        ]),
        n("button", {
          "aria-label": "适应画布",
          onClick: e[6] || (e[6] = (t) => {
            x.value = 1, ve();
          })
        }, " ⌖ ")
      ]),
      e[9] || (e[9] = n("div", { class: "aw-canvas-hint" }, [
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
  const T = String(l ?? "").trim();
  if (!T || !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(T)) return null;
  const v = Number(T);
  return Number.isFinite(v) ? v : null;
}
function Cn(l) {
  return l == null ? "" : String(l);
}
function wa(l, { min: T, max: v } = {}) {
  const i = St(l);
  return i === null || Number.isFinite(T) && i < T || Number.isFinite(v) && i > v ? null : i;
}
function ka(l, T, { min: v, max: i } = {}) {
  let c = St(l) ?? St(T) ?? (Number.isFinite(v) ? v : 0);
  return Number.isFinite(v) && (c = Math.max(v, c)), Number.isFinite(i) && (c = Math.min(i, c)), c;
}
function ha(l, T, v) {
  return v && St(l) === St(T) ? l : Cn(T);
}
const xa = ["checked", "aria-label"], Ca = ["value", "aria-label"], Va = ["value"], $a = {
  key: 2,
  class: "aw-range-control"
}, Ma = ["value", "min", "max", "step", "aria-label"], Sa = {
  key: 3,
  class: "aw-color-control"
}, ja = ["value", "aria-label"], Ua = ["value", "aria-label"], La = {
  key: 4,
  class: "aw-input-unit"
}, za = ["type", "value", "min", "max", "step", "aria-label"], Ia = { key: 0 }, g = {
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
  setup(l, { emit: T }) {
    const v = l, i = T;
    function c(P) {
      let C = v.type === "toggle" ? P.target.checked : v.type === "number" || v.type === "range" ? Number(P.target.value) : P.target.value;
      if (typeof C == "number") {
        if (!Number.isFinite(C)) return;
        v.min !== void 0 && (C = Math.max(v.min, C)), v.max !== void 0 && (C = Math.min(v.max, C));
      }
      i("update:modelValue", C);
    }
    const b = S(Cn(v.modelValue));
    let O = !1, z = !1;
    Ue(
      () => v.modelValue,
      (P) => {
        b.value = ha(b.value, P, O);
      }
    );
    function y(P) {
      v.type === "number" && (O = !0, z = !1, b.value = P.target.value);
    }
    function x(P) {
      b.value = P.target.value, z = !0;
      const C = wa(b.value, v);
      C !== null && i("update:modelValue", C);
    }
    function H() {
      const P = ka(b.value, v.modelValue, v);
      b.value = Cn(P), z = !1, P !== v.modelValue && i("update:modelValue", P), i("commit");
    }
    function B() {
      v.type === "number" && (z && H(), O = !1);
    }
    return (P, C) => (r(), u("label", {
      class: ae(["aw-control", ["control-" + l.type]])
    }, [
      n("span", null, h(l.label), 1),
      l.type === "toggle" ? (r(), u(U, { key: 0 }, [
        n("input", {
          type: "checkbox",
          checked: l.modelValue,
          "aria-label": l.label,
          onChange: C[0] || (C[0] = (E) => {
            c(E), i("commit");
          })
        }, null, 40, xa),
        C[7] || (C[7] = n("i", null, null, -1))
      ], 64)) : l.type === "select" ? (r(), u("select", {
        key: 1,
        value: l.modelValue,
        "aria-label": l.label,
        onChange: C[1] || (C[1] = (E) => {
          c(E), i("commit");
        })
      }, [
        (r(!0), u(U, null, J(l.options, (E) => (r(), u("option", {
          key: E.id ?? E,
          value: E.id ?? E
        }, h(E.name ?? E), 9, Va))), 128))
      ], 40, Ca)) : l.type === "range" ? (r(), u("div", $a, [
        n("input", {
          type: "range",
          value: l.modelValue,
          min: l.min,
          max: l.max,
          step: l.step,
          "aria-label": l.label,
          onInput: c,
          onChange: C[2] || (C[2] = (E) => i("commit"))
        }, null, 40, Ma),
        n("span", null, h(Number(l.modelValue).toFixed(l.step < 1 ? l.step < 0.1 ? 2 : 1 : 0)) + h(l.unit), 1)
      ])) : l.type === "color" ? (r(), u("div", Sa, [
        n("input", {
          type: "color",
          value: l.modelValue,
          "aria-label": l.label,
          onInput: c,
          onChange: C[3] || (C[3] = (E) => i("commit"))
        }, null, 40, ja),
        n("input", {
          value: l.modelValue,
          "aria-label": l.label + " HEX",
          maxlength: "7",
          onChange: C[4] || (C[4] = (E) => /^#[0-9a-f]{6}$/i.test(E.target.value) ? (i("update:modelValue", E.target.value), i("commit")) : E.target.value = l.modelValue)
        }, null, 40, Ua)
      ])) : (r(), u("div", La, [
        n("input", {
          type: l.type,
          value: l.type === "number" ? b.value : l.modelValue,
          min: l.min,
          max: l.max,
          step: l.step,
          "aria-label": l.label,
          onFocus: y,
          onInput: C[5] || (C[5] = (E) => l.type === "number" ? x(E) : c(E)),
          onChange: C[6] || (C[6] = (E) => l.type === "number" ? H() : i("commit")),
          onBlur: B
        }, null, 40, za),
        l.unit ? (r(), u("small", Ia, h(l.unit), 1)) : k("", !0)
      ]))
    ], 2));
  }
}, Ea = { class: "ha-text" }, Pa = ["value"], Aa = { class: "ha-text" }, Ta = ["value"], Da = { class: "ha-colors" }, Na = ["value", "aria-label", "onInput"], Oa = ["value", "aria-label", "onChange"], Ha = ["open"], Ra = { class: "ha-row" }, Ba = ["value"], qa = ["value"], Ja = { class: "ha-row" }, Fa = ["value"], Ga = ["value"], Ka = { class: "ha-number" }, Wa = ["value", "aria-label", "min", "max", "step", "onInput"], Xa = { class: "ha-row ha-toggle" }, Ya = ["checked"], Za = {
  key: 0,
  class: "ha-row"
}, Qa = ["value"], _a = { class: "ha-row" }, ei = { class: "ha-range" }, ti = ["value"], ni = { class: "ha-row" }, li = ["value"], oi = { class: "ha-row" }, ai = { class: "ha-number" }, ii = ["value"], si = { class: "ha-row" }, ri = ["value"], di = {
  __name: "HeaderAppearance",
  props: { config: Object, compact: Boolean },
  emits: ["patch", "commit"],
  setup(l, { emit: T }) {
    const v = T;
    function i(z, y) {
      v("patch", { [z]: y });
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
    function O(z, y, x, H) {
      const B = Number(z.target.value);
      Number.isFinite(B) && i(y, Math.max(x, Math.min(H, B)));
    }
    return (z, y) => (r(), u("div", {
      class: ae(["header-appearance", { "ha-compact": l.compact }])
    }, [
      n("label", Ea, [
        y[18] || (y[18] = V("主标题", -1)),
        n("input", {
          value: l.config.title,
          "aria-label": "主标题",
          maxlength: "160",
          onInput: y[0] || (y[0] = (x) => i("title", x.target.value)),
          onChange: y[1] || (y[1] = (x) => v("commit"))
        }, null, 40, Pa)
      ]),
      n("label", Aa, [
        y[19] || (y[19] = V("副标题", -1)),
        n("input", {
          value: l.config.subtitle,
          "aria-label": "副标题",
          maxlength: "160",
          onInput: y[2] || (y[2] = (x) => i("subtitle", x.target.value)),
          onChange: y[3] || (y[3] = (x) => v("commit"))
        }, null, 40, Ta)
      ]),
      n("div", Da, [
        (r(), u(U, null, J([
          ["titleColor", "标题颜色"],
          ["accent", "副标题颜色"]
        ], ([x, H]) => n("label", { key: x }, [
          V(h(H), 1),
          n("span", null, [
            n("input", {
              type: "color",
              value: l.config[x],
              "aria-label": H,
              onInput: (B) => i(x, B.target.value),
              onChange: y[4] || (y[4] = (B) => v("commit"))
            }, null, 40, Na),
            n("input", {
              value: l.config[x],
              "aria-label": H + " HEX",
              maxlength: "7",
              onChange: (B) => /^#[0-9a-f]{6}$/i.test(B.target.value) && (i(x, B.target.value), v("commit"))
            }, null, 40, Oa)
          ])
        ])), 64))
      ]),
      n("details", {
        open: !l.compact
      }, [
        y[24] || (y[24] = n("summary", null, [
          V("文字排版与光效 "),
          n("span", null, "TYPOGRAPHY")
        ], -1)),
        n("label", Ra, [
          y[20] || (y[20] = V("字体", -1)),
          n("select", {
            value: l.config.fontFamily,
            "aria-label": "Header 字体",
            onChange: y[5] || (y[5] = (x) => {
              i("fontFamily", x.target.value), v("commit");
            })
          }, [
            (r(), u(U, null, J(c, ([x, H]) => n("option", {
              key: x,
              value: x
            }, h(H), 9, qa)), 64))
          ], 40, Ba)
        ]),
        n("label", Ja, [
          y[21] || (y[21] = V("字重", -1)),
          n("select", {
            value: l.config.fontWeight,
            "aria-label": "Header 字重",
            onChange: y[6] || (y[6] = (x) => {
              i("fontWeight", Number(x.target.value)), v("commit");
            })
          }, [
            (r(), u(U, null, J([300, 400, 500, 600, 700], (x) => n("option", {
              key: x,
              value: x
            }, h(x), 9, Ga)), 64))
          ], 40, Fa)
        ]),
        (r(), u(U, null, J(b, ([x, H, B, P, C, E]) => n("label", {
          key: x,
          class: "ha-row"
        }, [
          V(h(H), 1),
          n("span", Ka, [
            n("input", {
              type: "number",
              value: l.config[x],
              "aria-label": H,
              min: B,
              max: P,
              step: C,
              onInput: (F) => O(F, x, B, P),
              onChange: y[7] || (y[7] = (F) => v("commit"))
            }, null, 40, Wa),
            n("small", null, h(E), 1)
          ])
        ])), 64)),
        n("label", Xa, [
          y[22] || (y[22] = V("渐变标题", -1)),
          n("input", {
            type: "checkbox",
            checked: l.config.titleGradient,
            "aria-label": "渐变标题",
            onChange: y[8] || (y[8] = (x) => {
              i("titleGradient", x.target.checked), v("commit");
            })
          }, null, 40, Ya)
        ]),
        l.config.titleGradient ? (r(), u("label", Za, [
          y[23] || (y[23] = V("渐变终点", -1)),
          n("input", {
            type: "color",
            value: l.config.titleGradientTo,
            "aria-label": "标题渐变终点",
            onInput: y[9] || (y[9] = (x) => i("titleGradientTo", x.target.value)),
            onChange: y[10] || (y[10] = (x) => v("commit"))
          }, null, 40, Qa)
        ])) : k("", !0)
      ], 8, Ha),
      n("details", null, [
        y[30] || (y[30] = n("summary", null, [
          V("背景与适配 "),
          n("span", null, "COMPOSITION")
        ], -1)),
        n("label", _a, [
          y[25] || (y[25] = V("背景可见度", -1)),
          n("span", ei, [
            n("input", {
              type: "range",
              value: l.config.background.opacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "背景可见度",
              onInput: y[11] || (y[11] = (x) => v("patch", {
                background: { ...l.config.background, opacity: Number(x.target.value) }
              })),
              onChange: y[12] || (y[12] = (x) => v("commit"))
            }, null, 40, ti),
            n("small", null, h(Math.round(l.config.background.opacity * 100)) + "%", 1)
          ])
        ]),
        n("label", ni, [
          y[26] || (y[26] = V("画布底色", -1)),
          n("input", {
            type: "color",
            value: l.config.bgColor,
            "aria-label": "画布底色",
            onInput: y[13] || (y[13] = (x) => i("bgColor", x.target.value)),
            onChange: y[14] || (y[14] = (x) => v("commit"))
          }, null, 40, li)
        ]),
        n("label", oi, [
          y[27] || (y[27] = V("底色透明度", -1)),
          n("span", ai, [
            n("input", {
              type: "number",
              value: l.config.bgOpacity,
              min: "0",
              max: "1",
              step: ".05",
              "aria-label": "底色透明度",
              onInput: y[15] || (y[15] = (x) => O(x, "bgOpacity", 0, 1)),
              onChange: y[16] || (y[16] = (x) => v("commit"))
            }, null, 40, ii)
          ])
        ]),
        n("label", si, [
          y[29] || (y[29] = V("组件适配", -1)),
          n("select", {
            value: l.config.fit,
            "aria-label": "Header 适配方式",
            onChange: y[17] || (y[17] = (x) => {
              i("fit", x.target.value), v("commit");
            })
          }, [...y[28] || (y[28] = [
            n("option", { value: "stretch" }, "填满组件", -1),
            n("option", { value: "contain" }, "等比完整显示", -1),
            n("option", { value: "cover" }, "等比铺满裁切", -1)
          ])], 40, ri)
        ])
      ])
    ], 2));
  }
}, ui = /* @__PURE__ */ rl(di, [["__scopeId", "data-v-ba233704"]]), mi = { class: "aw-header-settings" }, pi = { class: "aw-header-sample" }, vi = { class: "aw-header-flight" }, yi = { class: "aw-header-config-actions" }, ci = {
  __name: "HeaderSettings",
  props: { node: Object, theme: String },
  emits: ["record", "edit", "notify"],
  setup(l, { emit: T }) {
    const v = l, i = T, c = K(() => dl(v.node, $n(v.theme))), b = K(() => ln.find((P) => P.id === c.value.presetId));
    function O(P) {
      v.node.props.headerConfig || Ht(v.node, c.value), Object.assign(v.node.props.headerConfig, P);
      const C = v.node.props.headerConfig;
      Object.assign(v.node.props, {
        preset: C.presetId,
        text: C.title,
        subtitle: C.subtitle,
        titleSize: C.fontSize
      });
    }
    function z(P) {
      const C = ln.find((E) => E.id === P);
      C && (Ht(v.node, Fl(c.value, C)), i("record"));
    }
    function y(P, C) {
      O({ lines: c.value.lines.map((E) => ({ ...E, [P]: C })) }), i("record");
    }
    function x(P) {
      const C = qn.find((E) => E.id === P);
      C && (O({
        lines: c.value.lines.map((E) => ({
          ...E,
          effect: C.id,
          width: C.width,
          duration: C.duration,
          tail: C.tail,
          glow: C.glow
        }))
      }), i("record"));
    }
    function H() {
      xn(
        new Blob([JSON.stringify(c.value, null, 2)], { type: "application/json" }),
        "header.config.json"
      );
    }
    async function B(P) {
      const C = P.target.files?.[0];
      if (P.target.value = "", !!C)
        try {
          if (C.size > 6 * 1024 * 1024) throw Error("配置文件最大 6 MB");
          Ht(v.node, pl(JSON.parse(await C.text()))), i("record"), i("notify", "Header 配置已导入，可继续进入设计器编辑");
        } catch (E) {
          i("notify", E.message);
        }
    }
    return (P, C) => (r(), u("div", mi, [
      n("div", pi, [
        d(Jl, {
          config: c.value,
          playing: !1
        }, null, 8, ["config"]),
        n("span", null, h(b.value?.en || "CUSTOM COMPOSITION"), 1)
      ]),
      n("button", {
        class: "aw-header-entry",
        onClick: C[0] || (C[0] = (E) => i("edit"))
      }, [
        n("span", null, [
          d(a(hn), { size: 17 }),
          n("span", null, [
            C[4] || (C[4] = n("strong", null, "进入 Header 设计器", -1)),
            n("small", null, h(c.value.lines.length) + " 条光轨 · 配置双向同步", 1)
          ])
        ]),
        d(a($t), { size: 16 })
      ]),
      d(g, {
        "model-value": c.value.presetId,
        label: "背景与光轨预设",
        type: "select",
        options: [
          ...c.value.presetId === "custom" ? [{ id: "custom", name: "自定义设计" }] : [],
          ...a(ln).map((E) => ({ id: E.id, name: E.name }))
        ],
        "onUpdate:modelValue": z
      }, null, 8, ["model-value", "options"]),
      C[9] || (C[9] = n("p", { class: "aw-field-note" }, "切换预设保留标题，背景、轮廓与光效成套应用。", -1)),
      d(ui, {
        config: c.value,
        compact: "",
        onPatch: O,
        onCommit: C[1] || (C[1] = (E) => i("record"))
      }, null, 8, ["config"]),
      n("details", vi, [
        n("summary", null, [
          C[5] || (C[5] = V(" 飞线快捷设置 ", -1)),
          n("span", null, h(c.value.lines.length) + " TRACKS", 1)
        ]),
        d(g, {
          "model-value": new Set(c.value.lines.map((E) => E.effect)).size === 1 ? c.value.lines[0]?.effect : "mixed",
          label: "全部光轨效果",
          type: "select",
          options: [
            { id: "mixed", name: "各轨道独立效果" },
            ...a(qn).map((E) => ({ id: E.id, name: E.name }))
          ],
          "onUpdate:modelValue": x
        }, null, 8, ["model-value", "options"]),
        d(g, {
          "model-value": c.value.lines[0]?.duration || 5.5,
          label: "统一运动周期",
          min: 1,
          max: 20,
          step: 0.5,
          unit: "s",
          "onUpdate:modelValue": C[2] || (C[2] = (E) => y("duration", E))
        }, null, 8, ["model-value"]),
        d(g, {
          "model-value": c.value.lines.some((E) => E.visible),
          label: "显示飞线",
          type: "toggle",
          "onUpdate:modelValue": C[3] || (C[3] = (E) => y("visible", E))
        }, null, 8, ["model-value"]),
        C[6] || (C[6] = n("p", { class: "aw-field-note" }, "逐条编辑、绘制节点、裁剪和背景上传均可在设计器中完成。", -1))
      ]),
      n("div", yi, [
        n("button", { onClick: H }, [
          d(a(kn), { size: 12 }),
          C[7] || (C[7] = V("导出配置", -1))
        ]),
        n("label", null, [
          d(a(Mt), { size: 12 }),
          C[8] || (C[8] = V("导入配置", -1)),
          n("input", {
            type: "file",
            accept: ".json,application/json",
            hidden: "",
            onChange: B
          }, null, 32)
        ])
      ])
    ]));
  }
}, fi = /* @__PURE__ */ rl(ci, [["__scopeId", "data-v-b77f8ded"]]), gi = { class: "aw-inspector" }, bi = { class: "aw-inspector-top" }, wi = { class: "aw-inspector-tabs" }, ki = ["onClick"], hi = { key: 0 }, xi = ["disabled"], Ci = { class: "aw-object-name" }, Vi = { class: "aw-inspector-section" }, $i = { class: "aw-control-grid" }, Mi = {
  key: 0,
  class: "aw-inspector-section"
}, Si = { class: "aw-data-source-picker" }, ji = ["onClick"], Ui = {
  key: 0,
  class: "aw-control"
}, Li = ["value"], zi = ["value"], Ii = {
  key: 1,
  class: "aw-field-note"
}, Ei = {
  key: 2,
  class: "aw-form-error"
}, Pi = ["disabled"], Ai = { class: "aw-inspector-section" }, Ti = { class: "aw-control-grid" }, Di = {
  key: 1,
  class: "aw-field-note"
}, Ni = {
  key: 0,
  class: "aw-field-note"
}, Oi = { class: "aw-nested-details" }, Hi = { class: "aw-control-grid" }, Ri = { class: "aw-nested-details" }, Bi = { class: "aw-control-grid" }, qi = {
  key: 9,
  class: "aw-nested-details",
  open: ""
}, Ji = { class: "aw-control-grid" }, Fi = { class: "aw-inspector-section" }, Gi = { class: "aw-control-grid" }, Ki = {
  key: 1,
  class: "aw-inspector-section"
}, Wi = { class: "aw-control-grid" }, Xi = { class: "aw-inspector-section" }, Yi = { class: "aw-data-source-picker" }, Zi = ["onClick"], Qi = {
  key: 0,
  class: "aw-form-error"
}, _i = {
  key: 0,
  class: "aw-form-error"
}, es = ["disabled"], ts = ["disabled"], ns = { key: 0 }, ls = { class: "aw-inspector-section" }, os = {
  key: 3,
  class: "aw-inspector-section"
}, as = ["onClick"], is = { key: 3 }, ss = {
  key: 1,
  class: "aw-inspector-scroll"
}, rs = { class: "aw-canvas-inspector-intro" }, ds = {
  key: 0,
  class: "aw-inspector-section"
}, us = { class: "aw-control-grid" }, ms = { class: "aw-control-grid" }, ps = { class: "aw-inspector-section" }, vs = { class: "aw-control-grid" }, ys = { class: "aw-size-presets" }, cs = ["onClick"], fs = { class: "aw-inspector-section" }, gs = { class: "aw-theme-grid" }, bs = ["aria-label", "aria-pressed", "onClick"], ws = { class: "aw-inspector-section" }, ks = { class: "aw-inspector-section" }, hs = ["title"], xs = ["onUpdate:modelValue", "aria-label"], Cs = ["aria-label", "onClick"], Vs = { class: "aw-var-add" }, $s = { class: "aw-inspector-section" }, Ms = { class: "aw-nested-details" }, Ss = { class: "aw-matrix" }, js = ["onUpdate:modelValue", "aria-label"], Us = { class: "aw-inspector-note" }, Ls = {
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
  setup(l, { emit: T }) {
    const v = l, i = T, c = ul(), b = K(() => v.node ? c.registry?.getWidget(v.node.type) : null), O = S("style"), z = S(""), y = S(""), x = S(!1), H = S(!1), B = S(null), P = S(""), C = S("{}"), E = S(""), F = S(""), q = S(""), A = S(""), se = S(1), de = S(65), re = S(10), we = S(14), Le = S(""), Me = S(""), _ = S(400), Z = S(300);
    Ue(
      () => v.selected?.map((f) => f.id).join(","),
      () => {
        const f = v.selected?.[0];
        f && (A.value = f.style?.border ?? "glass", se.value = f.style?.opacity ?? 1, de.value = f.style?.bgOpacity ?? 65, re.value = f.style?.radius ?? 10, we.value = f.style?.fontSize ?? 14, Le.value = f.style?.color || "", Me.value = f.style?.accent || "", _.value = Math.round(f.w || 400), Z.value = Math.round(f.h || 300));
      },
      { immediate: !0 }
    );
    function Ve(f, e) {
      const t = (v.selected || []).filter((M) => !M.locked);
      if (t.length) {
        for (const M of t)
          M.style[f] = e;
        i("record");
      }
    }
    function Ee(f, e) {
      const t = Math.max(20, Math.round(Number(e) || 0)), M = (v.selected || []).filter((m) => !m.locked);
      if (M.length) {
        for (const m of M)
          m[f] = t;
        i("record");
      }
    }
    function ee() {
      const f = F.value.trim();
      if (!/^[a-zA-Z0-9_-]+$/.test(f)) {
        i("notify", "变量名仅支持字母、数字、下划线或短横线");
        return;
      }
      v.project.variables ||= {}, v.project.variables[f] = q.value, F.value = "", q.value = "", i("record"), i("notify", `已添加变量 {{${f}}}`);
    }
    function te(f) {
      v.project.variables && (delete v.project.variables[f], i("record"));
    }
    const Oe = S([{ id: "all", name: "全国行政区" }]), ve = S(""), ze = K(
      () => rn[v.node?.props.geoRegion] || v.node?.props.geoRegion || "all"
    );
    Ue(
      () => [v.node?.id, v.node?.props.variant, v.node?.props.geoCountry],
      async ([f, e, t], M, m) => {
        if (!f || e !== "regions") return;
        let N = !0;
        m(() => N = !1), ve.value = "";
        try {
          const R = await uo(t);
          N && (Oe.value = [
            { id: "all", name: "全国行政区" },
            ...R.features.map((Y) => ({
              id: rn[Y.properties.shapeName] || Y.properties.shapeName,
              name: rn[Y.properties.shapeName] || Y.properties.shapeName
            }))
          ]);
        } catch {
          N && (ve.value = "行政区列表加载失败，请检查网络后重新选择国家。");
        }
      },
      { immediate: !0 }
    );
    function Ze(f) {
      f === "regions" && (v.node.props.camera = [0, 61, 53], v.node.props.target = [0, 0, 0], v.node.props.showHUD = !1), f === "machine" && (v.node.props.camera = [-39, 26, 47], v.node.props.target = [-1, 5, 0], v.node.props.energy = !1);
    }
    const lt = K(() => ["scene", "globe", "model", "map"].includes(v.node?.type)), Qe = K(() => mo(c.components));
    function be(f) {
      if (!(!v.node || !f)) {
        if (v.node.props.componentPath = f, !v.node.name || v.node.name === "代码组件") {
          const t = (String(f).split("/").pop() || "").replace(/\.(?:vue|jsx|tsx|mjs|js|ts)$/i, "");
          t && (v.node.name = t);
        }
        i("record");
      }
    }
    function Se() {
      if (!v.node) return;
      const f = po(C.value);
      if (!f.ok) {
        E.value = f.error;
        return;
      }
      E.value = "";
      const e = JSON.stringify(f.value, null, 2);
      v.node.props.componentProps = e, C.value = e, i("record"), i("notify", "组件参数已更新");
    }
    Ue(
      () => v.node?.id,
      () => {
        z.value = JSON.stringify(v.node?.data.rows || [], null, 2), P.value = JSON.stringify(v.node?.props.poi || [], null, 2), C.value = v.node?.props?.componentProps || "{}", y.value = "", E.value = "", B.value = null;
      },
      { immediate: !0 }
    );
    function qe() {
      const f = v.node.data;
      if (!$e) {
        if (f.kind === "websocket") {
          i("notify", "纯前端本地模式下示例 WebSocket 不可用，请填写外部 ws:// 地址或启用后端");
          return;
        }
        f.url = location.origin + je("/assets/scene/sources.json"), f.path = "", f.headers = "{}", f.method = "GET", i("record"), i("notify", "已填入本地静态 JSON 示例地址");
        return;
      }
      f.url = location.origin.replace(/^http/, f.kind === "websocket" ? "ws" : "http") + (f.kind === "websocket" ? "/api/examples/ws" : "/api/examples/metrics"), f.path = "rows", f.headers = "{}", f.method = "GET", i("record");
    }
    function Pe() {
      try {
        const f = JSON.parse(z.value);
        if (!Array.isArray(f)) throw Error("数据应为 JSON 数组");
        if (f.length > 2e3) throw Error("最多支持 2,000 行数据");
        v.node.data.rows = f, ["number", "progress"].includes(v.node.type) && (v.node.props.useDataValue = !0), y.value = "", i("record"), i("notify", "静态数据已更新");
      } catch (f) {
        y.value = f.message;
      }
    }
    async function He() {
      x.value = !0, B.value = null;
      try {
        if (v.node.data.kind === "websocket") {
          const e = Gl(v.node.data.url, v.project.variables), t = await Kl(e);
          B.value = { ok: !0, message: t.message };
          return;
        }
        const f = await Wl(
          v.node,
          { ...v.project.variables, projectId: v.project.id },
          AbortSignal.timeout(1e4),
          void 0,
          {
            request: c.request,
            transformResponse: c.transformResponse
          }
        );
        B.value = {
          ok: !0,
          message: `连接成功 · 返回 ${f.length} 行`,
          data: f.slice(0, 4)
        };
      } catch (f) {
        B.value = { ok: !1, message: f.message };
      } finally {
        x.value = !1;
      }
    }
    async function _e() {
      H.value = !0;
      try {
        const f = await fetch(Xe("/api/metrics"), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: v.project.id,
            rows: v.node.data.rows,
            fields: v.node.data.fields
          })
        }), e = await f.json();
        if (!f.ok) throw Error(e.error);
        i("notify", "演示数据已写入你的 SQL 数据表");
      } catch (f) {
        i("notify", f.message || "数据库同步失败，请检查服务连接");
      } finally {
        H.value = !1;
      }
    }
    function Je() {
      v.node.events.push({
        id: ct(),
        on: "click",
        action: "filter",
        target: v.project.nodes.find((f) => f.id !== v.node.id)?.id || "*",
        key: "name",
        value: "$name"
      }), i("record");
    }
    function Ae() {
      try {
        const f = JSON.parse(P.value);
        if (!Array.isArray(f) || f.length > 30 || !f.every((e) => typeof e.name == "string" && [e.x, e.y, e.z].every(Number.isFinite)))
          throw Error("请输入最多 30 个标签，包含 name、x、y、z");
        v.node.props.poi = f, i("record"), i("notify", "POI 标签已更新");
      } catch (f) {
        i("notify", f.message);
      }
    }
    function Fe(f, e) {
      const t = v.project, M = Math.min(f / t.width, e / t.height), m = (f - t.width * M) / 2, N = (e - t.height * M) / 2;
      for (const R of t.nodes)
        R.x = R.x * M + m, R.y = R.y * M + N, R.w *= M, R.h *= M, R.style.padding *= M, R.style.fontSize *= M, R.style.radius *= M;
      t.width = f, t.height = e, i("record");
    }
    function Re() {
      v.project.filters.matrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0], i("record");
    }
    return (f, e) => (r(), u("aside", gi, [
      n("div", bi, [
        d(a(ta), { size: 15 }),
        n("strong", null, h(l.node ? "组件设置" : l.count > 1 ? "多选设置" : "画布设置"), 1),
        e[301] || (e[301] = n("span", null, "实时生效", -1)),
        n("button", {
          class: "aw-inspector-close",
          "aria-label": "关闭配置面板",
          onClick: e[0] || (e[0] = (t) => i("close"))
        }, [
          d(a(Bt), { size: 15 })
        ])
      ]),
      l.node ? (r(), u(U, { key: 0 }, [
        n("div", wi, [
          (r(!0), u(U, null, J([
            { id: "style", name: "样式", icon: a(Jo) },
            { id: "data", name: "数据", icon: a(wn) },
            { id: "events", name: "交互", icon: a(al) }
          ], (t) => (r(), u("button", {
            key: t.id,
            class: ae({ active: O.value === t.id }),
            onClick: (M) => O.value = t.id
          }, [
            (r(), G(xe(t.icon), { size: 13 })),
            V(h(t.name), 1),
            t.id === "events" && l.node.events.length ? (r(), u("i", hi, h(l.node.events.length), 1)) : k("", !0)
          ], 10, ki))), 128))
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
          }, " 打开前端代码工作区 ↗ ", 8, xi)) : k("", !0),
          n("div", Ci, [
            n("span", null, h(l.node.type.toUpperCase()), 1),
            pe(n("input", {
              "onUpdate:modelValue": e[2] || (e[2] = (t) => l.node.name = t),
              "aria-label": "组件名称",
              maxlength: "60",
              onChange: e[3] || (e[3] = (t) => i("record"))
            }, null, 544), [
              [Ce, l.node.name]
            ])
          ]),
          O.value === "style" ? (r(), u(U, { key: 1 }, [
            n("section", Vi, [
              e[302] || (e[302] = n("h3", null, [
                V("位置与尺寸 "),
                n("span", null, "PX")
              ], -1)),
              n("div", $i, [
                d(g, {
                  modelValue: l.node.x,
                  "onUpdate:modelValue": e[4] || (e[4] = (t) => l.node.x = t),
                  label: "X",
                  min: -l.project.width,
                  max: l.project.width * 2,
                  onCommit: e[5] || (e[5] = (t) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                d(g, {
                  modelValue: l.node.y,
                  "onUpdate:modelValue": e[6] || (e[6] = (t) => l.node.y = t),
                  label: "Y",
                  min: -l.project.height,
                  max: l.project.height * 2,
                  onCommit: e[7] || (e[7] = (t) => i("record"))
                }, null, 8, ["modelValue", "min", "max"]),
                d(g, {
                  modelValue: l.node.w,
                  "onUpdate:modelValue": e[8] || (e[8] = (t) => l.node.w = t),
                  label: "宽度",
                  min: 20,
                  max: l.project.width * 3,
                  onCommit: e[9] || (e[9] = (t) => i("record"))
                }, null, 8, ["modelValue", "max"]),
                d(g, {
                  modelValue: l.node.h,
                  "onUpdate:modelValue": e[10] || (e[10] = (t) => l.node.h = t),
                  label: "高度",
                  min: 20,
                  max: l.project.height * 3,
                  onCommit: e[11] || (e[11] = (t) => i("record"))
                }, null, 8, ["modelValue", "max"])
              ]),
              d(g, {
                modelValue: l.node.rotation,
                "onUpdate:modelValue": e[12] || (e[12] = (t) => l.node.rotation = t),
                label: "旋转角度",
                min: -360,
                max: 360,
                unit: "°",
                onCommit: e[13] || (e[13] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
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
            l.node.type === "custom" ? (r(), u("section", Mi, [
              e[308] || (e[308] = n("h3", null, "组件引入方式", -1)),
              n("div", Si, [
                (r(), u(U, null, J([
                  { id: "component", name: "导入项目组件" },
                  { id: "code", name: "在线代码工作区" }
                ], (t) => n("button", {
                  key: t.id,
                  type: "button",
                  class: ae({ active: (l.node.props.componentMode || "component") === t.id }),
                  onClick: (M) => {
                    l.node.props.componentMode = t.id, i("record");
                  }
                }, h(t.name), 11, ji)), 64))
              ]),
              (l.node.props.componentMode || "component") === "component" ? (r(), u(U, { key: 0 }, [
                d(g, {
                  modelValue: l.node.props.componentPath,
                  "onUpdate:modelValue": e[16] || (e[16] = (t) => l.node.props.componentPath = t),
                  label: "组件地址",
                  type: "text",
                  onCommit: e[17] || (e[17] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                Qe.value.length ? (r(), u("label", Ui, [
                  e[304] || (e[304] = n("span", null, "从项目组件库选择", -1)),
                  n("select", {
                    value: l.node.props.componentPath,
                    "aria-label": "从项目组件库选择",
                    onChange: e[18] || (e[18] = (t) => be(t.target.value))
                  }, [
                    e[303] || (e[303] = n("option", { value: "" }, "请选择已注册的 Vue 组件…", -1)),
                    (r(!0), u(U, null, J(Qe.value, (t) => (r(), u("option", {
                      key: t.path,
                      value: t.path
                    }, h(t.label), 9, zi))), 128))
                  ], 40, Li)
                ])) : (r(), u("p", Ii, [...e[305] || (e[305] = [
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
                e[306] || (e[306] = n("label", { class: "aw-control" }, [
                  n("span", null, "组件 Props 参数 (JSON)")
                ], -1)),
                pe(n("textarea", {
                  "onUpdate:modelValue": e[19] || (e[19] = (t) => C.value = t),
                  class: "aw-code-input",
                  rows: "5",
                  spellcheck: "false",
                  "aria-label": "组件 Props 参数 JSON"
                }, null, 512), [
                  [Ce, C.value]
                ]),
                E.value ? (r(), u("p", Ei, h(E.value), 1)) : k("", !0),
                n("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  onClick: Se
                }, " 应用组件参数 ")
              ], 64)) : (r(), u(U, { key: 1 }, [
                e[307] || (e[307] = n("p", { class: "aw-field-note" }, "在隔离沙箱中直接编写 HTML / CSS / JavaScript 代码组件。", -1)),
                n("button", {
                  type: "button",
                  class: "aw-secondary wide",
                  disabled: l.node.locked,
                  onClick: e[20] || (e[20] = (t) => i("code-edit"))
                }, " 进入前端代码工作区 ↗ ", 8, Pi)
              ], 64))
            ])) : k("", !0),
            n("section", Ai, [
              e[318] || (e[318] = n("h3", null, "内容与外观", -1)),
              ["scene", "globe", "model", "map", "header", "image", "video", "svg"].includes(
                l.node.type
              ) ? k("", !0) : (r(), G(g, {
                key: 0,
                modelValue: l.node.props.title,
                "onUpdate:modelValue": e[21] || (e[21] = (t) => l.node.props.title = t),
                label: "标题",
                type: "text",
                onCommit: e[22] || (e[22] = (t) => i("record"))
              }, null, 8, ["modelValue"])),
              l.node.type !== "header" ? (r(), G(g, {
                key: 1,
                modelValue: l.node.props.showTitle,
                "onUpdate:modelValue": e[23] || (e[23] = (t) => l.node.props.showTitle = t),
                label: "显示面板标题",
                type: "toggle",
                onCommit: e[24] || (e[24] = (t) => i("record"))
              }, null, 8, ["modelValue"])) : k("", !0),
              l.node.type === "number" || l.node.type === "progress" ? (r(), u(U, { key: 2 }, [
                d(g, {
                  modelValue: l.node.props.value,
                  "onUpdate:modelValue": [
                    e[25] || (e[25] = (t) => l.node.props.value = t),
                    e[26] || (e[26] = (t) => l.node.props.useDataValue = !1)
                  ],
                  label: "指标数值",
                  step: 0.1,
                  onCommit: e[27] || (e[27] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                n("div", Ti, [
                  d(g, {
                    modelValue: l.node.props.unit,
                    "onUpdate:modelValue": e[28] || (e[28] = (t) => l.node.props.unit = t),
                    label: "单位",
                    type: "text",
                    onCommit: e[29] || (e[29] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.decimals,
                    "onUpdate:modelValue": e[30] || (e[30] = (t) => l.node.props.decimals = t),
                    label: "小数位数",
                    min: 0,
                    max: 4,
                    onCommit: e[31] || (e[31] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ]),
                d(g, {
                  modelValue: l.node.props.compact,
                  "onUpdate:modelValue": e[32] || (e[32] = (t) => l.node.props.compact = t),
                  label: "紧凑指标",
                  type: "toggle",
                  onCommit: e[33] || (e[33] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.flip,
                  "onUpdate:modelValue": e[34] || (e[34] = (t) => l.node.props.flip = t),
                  label: "数字翻动特效",
                  type: "toggle",
                  onCommit: e[35] || (e[35] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.trend,
                  "onUpdate:modelValue": e[36] || (e[36] = (t) => l.node.props.trend = t),
                  label: "变化趋势",
                  min: -100,
                  max: 100,
                  step: 0.1,
                  unit: "%",
                  onCommit: e[37] || (e[37] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : k("", !0),
              l.node.type === "text" ? (r(), u(U, { key: 3 }, [
                pe(n("textarea", {
                  "onUpdate:modelValue": e[38] || (e[38] = (t) => l.node.props.text = t),
                  class: "aw-textarea",
                  "aria-label": "文字内容",
                  rows: "3",
                  onChange: e[39] || (e[39] = (t) => i("record"))
                }, null, 544), [
                  [Ce, l.node.props.text]
                ]),
                d(g, {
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
                d(g, {
                  modelValue: l.node.style.gradient,
                  "onUpdate:modelValue": e[42] || (e[42] = (t) => l.node.style.gradient = t),
                  label: "渐变文字",
                  type: "toggle",
                  onCommit: e[43] || (e[43] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.style.gradient ? (r(), G(g, {
                  key: 0,
                  modelValue: l.node.style.gradientTo,
                  "onUpdate:modelValue": e[44] || (e[44] = (t) => l.node.style.gradientTo = t),
                  label: "渐变终点",
                  type: "color",
                  onCommit: e[45] || (e[45] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : k("", !0)
              ], 64)) : k("", !0),
              l.node.type === "header" ? (r(), G(fi, {
                key: 4,
                node: l.node,
                theme: l.project.theme,
                onRecord: e[46] || (e[46] = (t) => i("record")),
                onEdit: e[47] || (e[47] = (t) => i("header-edit")),
                onNotify: e[48] || (e[48] = (t) => i("notify", t))
              }, null, 8, ["node", "theme"])) : k("", !0),
              a(Mn).includes(l.node.type) ? (r(), u(U, { key: 5 }, [
                d(g, {
                  modelValue: l.node.props.legend,
                  "onUpdate:modelValue": e[49] || (e[49] = (t) => l.node.props.legend = t),
                  label: "图例",
                  type: "toggle",
                  onCommit: e[50] || (e[50] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.grid,
                  "onUpdate:modelValue": e[51] || (e[51] = (t) => l.node.props.grid = t),
                  label: "参考网格",
                  type: "toggle",
                  onCommit: e[52] || (e[52] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                ["line", "area"].includes(l.node.type) ? (r(), G(g, {
                  key: 0,
                  modelValue: l.node.props.smooth,
                  "onUpdate:modelValue": e[53] || (e[53] = (t) => l.node.props.smooth = t),
                  label: "平滑曲线",
                  type: "toggle",
                  onCommit: e[54] || (e[54] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : k("", !0),
                d(g, {
                  modelValue: l.node.props.seriesName,
                  "onUpdate:modelValue": e[55] || (e[55] = (t) => l.node.props.seriesName = t),
                  label: "主系列名称",
                  type: "text",
                  onCommit: e[56] || (e[56] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.secondaryName,
                  "onUpdate:modelValue": e[57] || (e[57] = (t) => l.node.props.secondaryName = t),
                  label: "对比系列名称",
                  type: "text",
                  onCommit: e[58] || (e[58] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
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
                l.node.type === "donut" ? (r(), G(g, {
                  key: 1,
                  modelValue: l.node.props.centerLabel,
                  "onUpdate:modelValue": e[61] || (e[61] = (t) => l.node.props.centerLabel = t),
                  label: "中心说明",
                  type: "text",
                  onCommit: e[62] || (e[62] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : k("", !0),
                l.node.type === "donut" ? (r(), G(g, {
                  key: 2,
                  modelValue: l.node.props.centerValue,
                  "onUpdate:modelValue": e[63] || (e[63] = (t) => l.node.props.centerValue = t),
                  label: "中心数值（留空自动求和）",
                  type: "text",
                  onCommit: e[64] || (e[64] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : k("", !0),
                d(g, {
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
              ], 64)) : k("", !0),
              ["table", "ranking"].includes(l.node.type) ? (r(), u(U, { key: 6 }, [
                d(g, {
                  modelValue: l.node.props.autoScroll,
                  "onUpdate:modelValue": e[67] || (e[67] = (t) => l.node.props.autoScroll = t),
                  label: "动态轮播",
                  type: "toggle",
                  onCommit: e[68] || (e[68] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.rows,
                  "onUpdate:modelValue": e[69] || (e[69] = (t) => l.node.props.rows = t),
                  label: "可见行数",
                  min: 1,
                  max: 12,
                  onCommit: e[70] || (e[70] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.interval,
                  "onUpdate:modelValue": e[71] || (e[71] = (t) => l.node.props.interval = t),
                  label: "单行停留",
                  min: 1,
                  max: 20,
                  unit: "s",
                  onCommit: e[72] || (e[72] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : k("", !0),
              ["image", "video", "svg"].includes(l.node.type) ? (r(), u(U, { key: 7 }, [
                d(g, {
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
                  e[309] || (e[309] = V("从素材库选择", -1))
                ]),
                d(g, {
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
              ], 64)) : k("", !0),
              l.node.type === "decoration" ? (r(), G(g, {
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
              }, null, 8, ["modelValue"])) : k("", !0),
              lt.value ? (r(), u(U, { key: 9 }, [
                ["scene", "model"].includes(l.node.type) ? (r(), u("button", {
                  key: 0,
                  class: "aw-secondary wide aw-scene-editor-entry",
                  onClick: e[80] || (e[80] = (t) => i("scene-edit", "header-edit", "code-edit"))
                }, [
                  e[310] || (e[310] = V(" 进入 3D 场景编辑 ", -1)),
                  d(a($t), { size: 13 })
                ])) : k("", !0),
                ["scene", "model"].includes(l.node.type) ? (r(), u("p", Di, " 在当前场景中添加模型、编辑材质与交互标签。已添加 " + h(l.node.props.sceneObjects?.length || 0) + " 个对象。 ", 1)) : k("", !0),
                l.node.type === "scene" || l.node.type === "map" ? (r(), G(g, {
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
                }, null, 8, ["modelValue"])) : k("", !0),
                l.node.type === "scene" && l.node.props.variant === "regions" ? (r(), u(U, { key: 3 }, [
                  d(g, {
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
                  d(g, {
                    "model-value": ze.value,
                    label: "聚焦省份",
                    type: "select",
                    options: Oe.value,
                    "onUpdate:modelValue": e[86] || (e[86] = (t) => l.node.props.geoRegion = t),
                    onCommit: e[87] || (e[87] = (t) => i("record"))
                  }, null, 8, ["model-value", "options"]),
                  ve.value ? (r(), u("p", Ni, h(ve.value), 1)) : k("", !0),
                  d(g, {
                    modelValue: l.node.props.geoDepth,
                    "onUpdate:modelValue": e[88] || (e[88] = (t) => l.node.props.geoDepth = t),
                    label: "立体挤出高度",
                    type: "range",
                    min: 0.3,
                    max: 5,
                    step: 0.1,
                    onCommit: e[89] || (e[89] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : k("", !0),
                l.node.type === "scene" && l.node.props.variant === "machine" ? (r(), u(U, { key: 4 }, [
                  d(g, {
                    modelValue: l.node.props.machineExplode,
                    "onUpdate:modelValue": e[90] || (e[90] = (t) => l.node.props.machineExplode = t),
                    label: "机械拆解程度",
                    type: "range",
                    min: 0,
                    max: 1,
                    step: 0.05,
                    onCommit: e[91] || (e[91] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.machineCutaway,
                    "onUpdate:modelValue": e[92] || (e[92] = (t) => l.node.props.machineCutaway = t),
                    label: "剖面显示",
                    type: "toggle",
                    onCommit: e[93] || (e[93] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.machineWireframe,
                    "onUpdate:modelValue": e[94] || (e[94] = (t) => l.node.props.machineWireframe = t),
                    label: "线框显示",
                    type: "toggle",
                    onCommit: e[95] || (e[95] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.machineRunning,
                    "onUpdate:modelValue": e[96] || (e[96] = (t) => l.node.props.machineRunning = t),
                    label: "传动系统运转",
                    type: "toggle",
                    onCommit: e[97] || (e[97] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : k("", !0),
                l.node.type === "globe" ? (r(), u(U, { key: 5 }, [
                  d(g, {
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
                  }, " 恢复自动配色 ")) : k("", !0),
                  e[311] || (e[311] = n("p", { class: "aw-field-note" }, " 主体颜色直接修改球面材质；下方强调颜色控制边界、光晕与装饰。 ", -1))
                ], 64)) : k("", !0),
                d(g, {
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
                d(g, {
                  modelValue: l.node.props.showHUD,
                  "onUpdate:modelValue": e[103] || (e[103] = (t) => l.node.props.showHUD = t),
                  label: "空间信息装饰",
                  type: "toggle",
                  onCommit: e[104] || (e[104] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                l.node.props.showHUD ? (r(), u(U, { key: 6 }, [
                  d(g, {
                    modelValue: l.node.props.sceneTitle,
                    "onUpdate:modelValue": e[105] || (e[105] = (t) => l.node.props.sceneTitle = t),
                    label: "场景标题",
                    type: "text",
                    onCommit: e[106] || (e[106] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.sceneCode,
                    "onUpdate:modelValue": e[107] || (e[107] = (t) => l.node.props.sceneCode = t),
                    label: "场景编号",
                    type: "text",
                    onCommit: e[108] || (e[108] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.sceneNote,
                    "onUpdate:modelValue": e[109] || (e[109] = (t) => l.node.props.sceneNote = t),
                    label: "底部说明",
                    type: "text",
                    onCommit: e[110] || (e[110] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : k("", !0),
                d(g, {
                  modelValue: l.node.props.fov,
                  "onUpdate:modelValue": e[111] || (e[111] = (t) => l.node.props.fov = t),
                  label: "镜头视野",
                  type: "range",
                  min: 20,
                  max: 70,
                  unit: "°",
                  onCommit: e[112] || (e[112] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.autoRotate,
                  "onUpdate:modelValue": e[113] || (e[113] = (t) => l.node.props.autoRotate = t),
                  label: "定速巡航",
                  type: "toggle",
                  onCommit: e[114] || (e[114] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.rotateSpeed,
                  "onUpdate:modelValue": e[115] || (e[115] = (t) => l.node.props.rotateSpeed = t),
                  label: "巡航速度",
                  type: "range",
                  min: 0.05,
                  max: 2,
                  step: 0.05,
                  onCommit: e[116] || (e[116] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.energy,
                  "onUpdate:modelValue": e[117] || (e[117] = (t) => l.node.props.energy = t),
                  label: "能量光圈",
                  type: "toggle",
                  onCommit: e[118] || (e[118] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.shader,
                  "onUpdate:modelValue": e[119] || (e[119] = (t) => l.node.props.shader = t),
                  label: "Shader 扫描材质",
                  type: "toggle",
                  onCommit: e[120] || (e[120] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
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
                d(g, {
                  modelValue: l.node.props.ambient,
                  "onUpdate:modelValue": e[123] || (e[123] = (t) => l.node.props.ambient = t),
                  label: "环境光",
                  type: "range",
                  min: 0,
                  max: 5,
                  step: 0.1,
                  onCommit: e[124] || (e[124] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.directional,
                  "onUpdate:modelValue": e[125] || (e[125] = (t) => l.node.props.directional = t),
                  label: "平行光",
                  type: "range",
                  min: 0,
                  max: 8,
                  step: 0.1,
                  onCommit: e[126] || (e[126] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.shadows,
                  "onUpdate:modelValue": e[127] || (e[127] = (t) => l.node.props.shadows = t),
                  label: "柔和阴影",
                  type: "toggle",
                  onCommit: e[128] || (e[128] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.reflectionIntensity,
                  "onUpdate:modelValue": e[129] || (e[129] = (t) => l.node.props.reflectionIntensity = t),
                  label: "环境反射",
                  type: "range",
                  min: 0,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[130] || (e[130] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.exposure,
                  "onUpdate:modelValue": e[131] || (e[131] = (t) => l.node.props.exposure = t),
                  label: "镜头曝光",
                  type: "range",
                  min: 0.6,
                  max: 1.8,
                  step: 0.05,
                  onCommit: e[132] || (e[132] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.adaptiveQuality,
                  "onUpdate:modelValue": e[133] || (e[133] = (t) => l.node.props.adaptiveQuality = t),
                  label: "自适应性能",
                  type: "toggle",
                  onCommit: e[134] || (e[134] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.props.terrain,
                  "onUpdate:modelValue": e[135] || (e[135] = (t) => l.node.props.terrain = t),
                  label: "概念地形起伏",
                  type: "range",
                  min: 0,
                  max: 10,
                  step: 0.5,
                  onCommit: e[136] || (e[136] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                n("details", Oi, [
                  e[312] || (e[312] = n("summary", null, "初始视角与定点聚焦", -1)),
                  n("div", Hi, [
                    (r(!0), u(U, null, J(l.node.props.camera, (t, M) => (r(), G(g, {
                      key: "camera" + M,
                      modelValue: l.node.props.camera[M],
                      "onUpdate:modelValue": (m) => l.node.props.camera[M] = m,
                      label: "相机 " + ["X", "Y", "Z"][M],
                      min: -160,
                      max: 160,
                      step: 0.5,
                      onCommit: e[137] || (e[137] = (m) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128)),
                    (r(!0), u(U, null, J(l.node.props.target, (t, M) => (r(), G(g, {
                      key: "target" + M,
                      modelValue: l.node.props.target[M],
                      "onUpdate:modelValue": (m) => l.node.props.target[M] = m,
                      label: "目标 " + ["X", "Y", "Z"][M],
                      min: -100,
                      max: 100,
                      step: 0.5,
                      onCommit: e[138] || (e[138] = (m) => i("record"))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]))), 128))
                  ])
                ]),
                d(g, {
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
                l.node.type === "model" ? (r(), u(U, { key: 7 }, [
                  d(g, {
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
                  d(g, {
                    modelValue: l.node.props.modelScale,
                    "onUpdate:modelValue": e[144] || (e[144] = (t) => l.node.props.modelScale = t),
                    label: "模型缩放",
                    type: "range",
                    min: 0.1,
                    max: 4,
                    step: 0.1,
                    onCommit: e[145] || (e[145] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.modelSpin,
                    "onUpdate:modelValue": e[146] || (e[146] = (t) => l.node.props.modelSpin = t),
                    label: "模型自转",
                    type: "toggle",
                    onCommit: e[147] || (e[147] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.modelAnimation,
                    "onUpdate:modelValue": e[148] || (e[148] = (t) => l.node.props.modelAnimation = t),
                    label: "播放模型动画",
                    type: "toggle",
                    onCommit: e[149] || (e[149] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.draco,
                    "onUpdate:modelValue": e[150] || (e[150] = (t) => l.node.props.draco = t),
                    label: "启用 Draco 解码",
                    type: "toggle",
                    onCommit: e[151] || (e[151] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : k("", !0),
                n("details", Ri, [
                  e[313] || (e[313] = n("summary", null, "POI 标签与场景交互", -1)),
                  d(g, {
                    modelValue: l.node.props.showPOI,
                    "onUpdate:modelValue": e[152] || (e[152] = (t) => l.node.props.showPOI = t),
                    label: "显示空间标签",
                    type: "toggle",
                    onCommit: e[153] || (e[153] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  e[314] || (e[314] = n("p", { class: "aw-field-note" }, "预览中点击标签或模型区域，弹出数据卡片并平滑聚焦。", -1)),
                  l.node.type === "model" ? (r(), u(U, { key: 0 }, [
                    pe(n("textarea", {
                      "onUpdate:modelValue": e[154] || (e[154] = (t) => P.value = t),
                      class: "aw-code-input",
                      rows: "7",
                      "aria-label": "POI 标签 JSON"
                    }, null, 512), [
                      [Ce, P.value]
                    ]),
                    n("button", {
                      class: "aw-secondary wide",
                      onClick: Ae
                    }, " 应用 POI 标签 ")
                  ], 64)) : k("", !0)
                ]),
                l.node.type === "map" ? (r(), u(U, { key: 8 }, [
                  d(g, {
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
                  l.node.props.mapEngine === "leaflet" ? (r(), u(U, { key: 0 }, [
                    d(g, {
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
                    d(g, {
                      modelValue: l.node.props.gisOverlays,
                      "onUpdate:modelValue": e[159] || (e[159] = (t) => l.node.props.gisOverlays = t),
                      label: "监测点与覆盖范围",
                      type: "toggle",
                      onCommit: e[160] || (e[160] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    n("div", Bi, [
                      d(g, {
                        modelValue: l.node.props.lng,
                        "onUpdate:modelValue": e[161] || (e[161] = (t) => l.node.props.lng = t),
                        label: "经度",
                        min: -180,
                        max: 180,
                        step: 1e-3,
                        onCommit: e[162] || (e[162] = (t) => i("record"))
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: l.node.props.lat,
                        "onUpdate:modelValue": e[163] || (e[163] = (t) => l.node.props.lat = t),
                        label: "纬度",
                        min: -85,
                        max: 85,
                        step: 1e-3,
                        onCommit: e[164] || (e[164] = (t) => i("record"))
                      }, null, 8, ["modelValue"]),
                      d(g, {
                        modelValue: l.node.props.zoom,
                        "onUpdate:modelValue": e[165] || (e[165] = (t) => l.node.props.zoom = t),
                        label: "地图层级",
                        min: 1,
                        max: 20,
                        step: 0.1,
                        onCommit: e[166] || (e[166] = (t) => i("record"))
                      }, null, 8, ["modelValue"])
                    ]),
                    e[315] || (e[315] = n("p", { class: "aw-field-note" }, " 静态数据中填写 name、lat、lng、value、status，可选 radius（米），即可配置监测点与点击详情。底图需要联网。 ", -1))
                  ], 64)) : k("", !0)
                ], 64)) : k("", !0),
                l.node.type === "map" && l.node.props.mapEngine !== "leaflet" ? (r(), u("details", qi, [
                  e[316] || (e[316] = n("summary", null, "Mapbox 地理数据", -1)),
                  e[317] || (e[317] = n("p", { class: "aw-field-note" }, " 输入公开的 pk Token，启用真实地图、建筑白模与 DEM。未连接时展示概念场景。 ", -1)),
                  d(g, {
                    modelValue: l.node.props.mapToken,
                    "onUpdate:modelValue": e[167] || (e[167] = (t) => l.node.props.mapToken = t),
                    label: "公开 Mapbox Token",
                    type: "password",
                    onCommit: e[168] || (e[168] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.mapStyle,
                    "onUpdate:modelValue": e[169] || (e[169] = (t) => l.node.props.mapStyle = t),
                    label: "地图样式 URL",
                    type: "text",
                    onCommit: e[170] || (e[170] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  n("div", Ji, [
                    d(g, {
                      modelValue: l.node.props.lng,
                      "onUpdate:modelValue": e[171] || (e[171] = (t) => l.node.props.lng = t),
                      label: "经度",
                      min: -180,
                      max: 180,
                      step: 1e-3,
                      onCommit: e[172] || (e[172] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: l.node.props.lat,
                      "onUpdate:modelValue": e[173] || (e[173] = (t) => l.node.props.lat = t),
                      label: "纬度",
                      min: -85,
                      max: 85,
                      step: 1e-3,
                      onCommit: e[174] || (e[174] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: l.node.props.zoom,
                      "onUpdate:modelValue": e[175] || (e[175] = (t) => l.node.props.zoom = t),
                      label: "地图层级",
                      min: 1,
                      max: 22,
                      step: 0.1,
                      onCommit: e[176] || (e[176] = (t) => i("record"))
                    }, null, 8, ["modelValue"]),
                    d(g, {
                      modelValue: l.node.props.pitch,
                      "onUpdate:modelValue": e[177] || (e[177] = (t) => l.node.props.pitch = t),
                      label: "俯仰角",
                      min: 0,
                      max: 85,
                      onCommit: e[178] || (e[178] = (t) => i("record"))
                    }, null, 8, ["modelValue"])
                  ]),
                  d(g, {
                    modelValue: l.node.props.bearing,
                    "onUpdate:modelValue": e[179] || (e[179] = (t) => l.node.props.bearing = t),
                    label: "方位角",
                    min: -180,
                    max: 180,
                    onCommit: e[180] || (e[180] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.buildings,
                    "onUpdate:modelValue": e[181] || (e[181] = (t) => l.node.props.buildings = t),
                    label: "3D 建筑白模",
                    type: "toggle",
                    onCommit: e[182] || (e[182] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.props.dem,
                    "onUpdate:modelValue": e[183] || (e[183] = (t) => l.node.props.dem = t),
                    label: "DEM 地形",
                    type: "toggle",
                    onCommit: e[184] || (e[184] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ])) : k("", !0)
              ], 64)) : k("", !0),
              b.value?.inspector ? (r(), G(xe(b.value.inspector), {
                key: 10,
                node: l.node,
                project: l.project,
                onRecord: e[185] || (e[185] = (t) => i("record")),
                onNotify: e[186] || (e[186] = (t) => i("notify", t))
              }, null, 40, ["node", "project"])) : k("", !0)
            ]),
            n("section", Fi, [
              n("h3", null, h(l.node.type === "header" ? "外层容器与边框" : "面板与边框"), 1),
              l.node.type !== "header" ? (r(), u(U, { key: 0 }, [
                d(g, {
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
                d(g, {
                  modelValue: l.node.style.background,
                  "onUpdate:modelValue": e[189] || (e[189] = (t) => l.node.style.background = t),
                  label: "面板背景",
                  type: "toggle",
                  onCommit: e[190] || (e[190] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.style.border,
                  "onUpdate:modelValue": e[191] || (e[191] = (t) => l.node.style.border = t),
                  label: "边框样式",
                  type: "select",
                  options: a(on),
                  onCommit: e[192] || (e[192] = (t) => i("record"))
                }, null, 8, ["modelValue", "options"]),
                d(g, {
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
                d(g, {
                  modelValue: l.node.style.backgroundImage,
                  "onUpdate:modelValue": e[195] || (e[195] = (t) => l.node.style.backgroundImage = t),
                  label: "自定义面板背景 URL",
                  type: "text",
                  onCommit: e[196] || (e[196] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.style.bgOpacity,
                  "onUpdate:modelValue": e[197] || (e[197] = (t) => l.node.style.bgOpacity = t),
                  label: "背景强度",
                  type: "range",
                  min: 0,
                  max: 100,
                  unit: "%",
                  onCommit: e[198] || (e[198] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ], 64)) : k("", !0),
              l.node.type === "header" ? (r(), G(g, {
                key: 1,
                modelValue: l.node.style.border,
                "onUpdate:modelValue": e[199] || (e[199] = (t) => l.node.style.border = t),
                label: "边框样式",
                type: "select",
                options: a(on).filter((t) => t.id !== "solid"),
                onCommit: e[200] || (e[200] = (t) => i("record"))
              }, null, 8, ["modelValue", "options"])) : k("", !0),
              n("div", Gi, [
                d(g, {
                  modelValue: l.node.style.radius,
                  "onUpdate:modelValue": e[201] || (e[201] = (t) => l.node.style.radius = t),
                  label: "圆角",
                  min: 0,
                  max: 80,
                  onCommit: e[202] || (e[202] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.style.padding,
                  "onUpdate:modelValue": e[203] || (e[203] = (t) => l.node.style.padding = t),
                  label: "内边距",
                  min: 0,
                  max: 100,
                  onCommit: e[204] || (e[204] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              l.node.type !== "header" || l.node.style.border !== "none" || l.node.style.glow > 0 ? (r(), G(g, {
                key: 2,
                "model-value": l.node.style.accent || a(st).find((t) => t.id === l.project.theme)?.accent,
                label: l.node.type === "header" ? "边框与辉光颜色" : "强调颜色",
                type: "color",
                "onUpdate:modelValue": e[205] || (e[205] = (t) => l.node.style.accent = t),
                onCommit: e[206] || (e[206] = (t) => i("record"))
              }, null, 8, ["model-value", "label"])) : k("", !0),
              d(g, {
                modelValue: l.node.style.shadow,
                "onUpdate:modelValue": e[207] || (e[207] = (t) => l.node.style.shadow = t),
                label: "面板阴影",
                type: "range",
                min: 0,
                max: 80,
                unit: "px",
                onCommit: e[208] || (e[208] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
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
            l.node.type !== "header" ? (r(), u("details", Ki, [
              e[319] || (e[319] = n("summary", null, "字体与细节", -1)),
              d(g, {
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
              n("div", Wi, [
                d(g, {
                  modelValue: l.node.style.fontSize,
                  "onUpdate:modelValue": e[213] || (e[213] = (t) => l.node.style.fontSize = t),
                  label: "文字字号",
                  min: 8,
                  max: 160,
                  onCommit: e[214] || (e[214] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                d(g, {
                  modelValue: l.node.style.fontWeight,
                  "onUpdate:modelValue": e[215] || (e[215] = (t) => l.node.style.fontWeight = t),
                  label: "字重",
                  type: "select",
                  options: [300, 400, 500, 600, 700],
                  onCommit: e[216] || (e[216] = (t) => i("record"))
                }, null, 8, ["modelValue"])
              ]),
              d(g, {
                "model-value": l.node.style.color || a(st).find((t) => t.id === l.project.theme)?.text,
                label: "文字颜色",
                type: "color",
                "onUpdate:modelValue": e[217] || (e[217] = (t) => l.node.style.color = t),
                onCommit: e[218] || (e[218] = (t) => i("record"))
              }, null, 8, ["model-value"])
            ])) : k("", !0)
          ], 64)) : k("", !0),
          O.value === "data" ? (r(), u(U, { key: 2 }, [
            n("section", Xi, [
              n("h3", null, [
                e[320] || (e[320] = V("数据来源 ", -1)),
                d(a(wn), { size: 13 })
              ]),
              n("div", Yi, [
                (r(), u(U, null, J([
                  { id: "static", name: "静态 JSON" },
                  { id: "http", name: "HTTP API" },
                  { id: "sql", name: "SQL 数据库" },
                  { id: "websocket", name: "WebSocket" }
                ], (t) => n("button", {
                  key: t.id,
                  class: ae({ active: l.node.data.kind === t.id }),
                  onClick: (M) => {
                    l.node.data.kind = t.id, i("record");
                  }
                }, h(t.name), 11, Zi)), 64))
              ]),
              l.node.data.kind === "static" ? (r(), u(U, { key: 0 }, [
                pe(n("textarea", {
                  "onUpdate:modelValue": e[219] || (e[219] = (t) => z.value = t),
                  class: "aw-code-input",
                  rows: "15",
                  spellcheck: "false",
                  "aria-label": "静态数据 JSON"
                }, null, 512), [
                  [Ce, z.value]
                ]),
                y.value ? (r(), u("p", Qi, h(y.value), 1)) : k("", !0),
                n("button", {
                  class: "aw-primary wide",
                  onClick: Pe
                }, "应用数据")
              ], 64)) : l.node.data.kind === "sql" ? (r(), u(U, { key: 1 }, [
                a($e) ? k("", !0) : (r(), u("p", _i, " SQL 数据查询与写入功能依赖独立后端（请在 .env.local 启用 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server）。 ")),
                e[321] || (e[321] = n("p", { class: "aw-field-note" }, " 通过服务端安全查询你自己的 screen_metrics 数据表，支持 SELECT、筛选、聚合与排序。外部数据库可经 HTTP SQL 网关接入。 ", -1)),
                pe(n("textarea", {
                  "onUpdate:modelValue": e[220] || (e[220] = (t) => l.node.data.sql = t),
                  class: "aw-code-input",
                  rows: "6",
                  spellcheck: "false",
                  "aria-label": "SQL 查询",
                  onChange: e[221] || (e[221] = (t) => i("record"))
                }, null, 544), [
                  [Ce, l.node.data.sql]
                ]),
                d(g, {
                  modelValue: l.node.data.params,
                  "onUpdate:modelValue": e[222] || (e[222] = (t) => l.node.data.params = t),
                  label: "查询参数 JSON",
                  type: "text",
                  onCommit: e[223] || (e[223] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                n("button", {
                  class: "aw-secondary wide",
                  disabled: H.value || !a($e),
                  onClick: _e
                }, h(a($e) ? H.value ? "正在写入 SQL 数据…" : "将当前静态数据写入 SQL 表" : "未连接后端（仅云端/联调模式可用）"), 9, es)
              ], 64)) : (r(), u(U, { key: 2 }, [
                d(g, {
                  modelValue: l.node.data.url,
                  "onUpdate:modelValue": e[224] || (e[224] = (t) => l.node.data.url = t),
                  label: l.node.data.kind === "websocket" ? "WebSocket 地址" : "接口 URL",
                  type: "text",
                  onCommit: e[225] || (e[225] = (t) => i("record"))
                }, null, 8, ["modelValue", "label"]),
                n("button", {
                  class: "aw-inspector-link",
                  onClick: qe
                }, [
                  e[322] || (e[322] = V(" 使用本地演示数据源 ", -1)),
                  d(a(Jt), { size: 12 })
                ]),
                e[323] || (e[323] = n("p", { class: "aw-field-note" }, " 支持变量：{{region}}、{{period}}。私有服务凭证请放在自己的 API 代理。 ", -1)),
                l.node.data.kind === "http" ? (r(), u(U, { key: 0 }, [
                  d(g, {
                    modelValue: l.node.data.method,
                    "onUpdate:modelValue": e[226] || (e[226] = (t) => l.node.data.method = t),
                    label: "请求方法",
                    type: "select",
                    options: ["GET", "POST"],
                    onCommit: e[227] || (e[227] = (t) => i("record"))
                  }, null, 8, ["modelValue"]),
                  d(g, {
                    modelValue: l.node.data.headers,
                    "onUpdate:modelValue": e[228] || (e[228] = (t) => l.node.data.headers = t),
                    label: "请求头 JSON",
                    type: "text",
                    onCommit: e[229] || (e[229] = (t) => i("record"))
                  }, null, 8, ["modelValue"])
                ], 64)) : k("", !0),
                d(g, {
                  modelValue: l.node.data.path,
                  "onUpdate:modelValue": e[230] || (e[230] = (t) => l.node.data.path = t),
                  label: "响应数组路径",
                  type: "text",
                  onCommit: e[231] || (e[231] = (t) => i("record"))
                }, null, 8, ["modelValue"]),
                e[324] || (e[324] = n("p", { class: "aw-field-note" }, " 例如 data.items；留空表示根数组。WebSocket 每条推送应为 JSON。 ", -1))
              ], 64)),
              l.node.data.kind !== "static" ? (r(), u(U, { key: 3 }, [
                l.node.data.kind !== "websocket" ? (r(), G(g, {
                  key: 0,
                  modelValue: l.node.data.poll,
                  "onUpdate:modelValue": e[232] || (e[232] = (t) => l.node.data.poll = t),
                  label: "自动刷新周期",
                  min: 5,
                  max: 86400,
                  unit: "s",
                  onCommit: e[233] || (e[233] = (t) => i("record"))
                }, null, 8, ["modelValue"])) : k("", !0),
                n("button", {
                  class: "aw-primary wide",
                  disabled: x.value || H.value,
                  onClick: He
                }, [
                  d(a(Jt), { size: 13 }),
                  V(h(x.value ? "正在测试…" : l.node.data.kind === "websocket" ? "测试 WebSocket 握手" : "测试连接"), 1)
                ], 8, ts),
                B.value ? (r(), u("div", {
                  key: 1,
                  class: ae(["aw-test-result", { error: !B.value.ok }])
                }, [
                  (r(), G(xe(B.value.ok ? a(vl) : a(Co)), { size: 13 })),
                  V(h(B.value.message) + " ", 1),
                  B.value.data ? (r(), u("pre", ns, h(JSON.stringify(B.value.data, null, 2)), 1)) : k("", !0)
                ], 2)) : k("", !0)
              ], 64)) : k("", !0)
            ]),
            n("section", ls, [
              e[325] || (e[325] = n("h3", null, "字段映射", -1)),
              d(g, {
                modelValue: l.node.data.fields.name,
                "onUpdate:modelValue": e[234] || (e[234] = (t) => l.node.data.fields.name = t),
                label: "名称字段",
                type: "text",
                onCommit: e[235] || (e[235] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: l.node.data.fields.value,
                "onUpdate:modelValue": e[236] || (e[236] = (t) => l.node.data.fields.value = t),
                label: "数值字段",
                type: "text",
                onCommit: e[237] || (e[237] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: l.node.data.fields.secondary,
                "onUpdate:modelValue": e[238] || (e[238] = (t) => l.node.data.fields.secondary = t),
                label: "对比字段",
                type: "text",
                onCommit: e[239] || (e[239] = (t) => i("record"))
              }, null, 8, ["modelValue"]),
              d(g, {
                modelValue: l.node.data.maxRows,
                "onUpdate:modelValue": e[240] || (e[240] = (t) => l.node.data.maxRows = t),
                label: "最大数据行数",
                min: 1,
                max: 2e3,
                onCommit: e[241] || (e[241] = (t) => i("record"))
              }, null, 8, ["modelValue"])
            ])
          ], 64)) : k("", !0),
          O.value === "events" ? (r(), u("section", os, [
            n("h3", null, [
              e[326] || (e[326] = V("交互与联动 ", -1)),
              d(a(al), { size: 13 })
            ]),
            e[328] || (e[328] = n("p", { class: "aw-field-note" }, " 在实时预览中点击或悬浮此组件，触发其他组件更新。图表、列表与 POI 会传递选中数据。 ", -1)),
            (r(!0), u(U, null, J(l.node.events, (t, M) => (r(), u("div", {
              key: t.id,
              class: "aw-event-card"
            }, [
              n("div", null, [
                n("strong", null, "联动 " + h(M + 1), 1),
                n("button", {
                  "aria-label": "删除联动",
                  onClick: (m) => {
                    l.node.events.splice(M, 1), i("record");
                  }
                }, [
                  d(a(ft), { size: 12 })
                ], 8, as)
              ]),
              d(g, {
                modelValue: t.on,
                "onUpdate:modelValue": (m) => t.on = m,
                label: "触发事件",
                type: "select",
                options: [
                  { id: "click", name: "点击" },
                  { id: "hover", name: "悬浮" }
                ],
                onCommit: e[242] || (e[242] = (m) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              d(g, {
                modelValue: t.action,
                "onUpdate:modelValue": (m) => t.action = m,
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
                onCommit: e[243] || (e[243] = (m) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              ["link", "emit"].includes(t.action) ? k("", !0) : (r(), G(g, {
                key: 0,
                modelValue: t.target,
                "onUpdate:modelValue": (m) => t.target = m,
                label: "目标组件",
                type: "select",
                options: [
                  { id: "*", name: "全部组件" },
                  ...l.project.nodes.filter((m) => m.id !== l.node.id).map((m) => ({ id: m.id, name: m.name }))
                ],
                onCommit: e[244] || (e[244] = (m) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])),
              ["filter", "drill", "emit"].includes(t.action) ? (r(), G(g, {
                key: 1,
                modelValue: t.key,
                "onUpdate:modelValue": (m) => t.key = m,
                label: t.action === "drill" ? "子数据字段" : t.action === "emit" ? "事件名称" : "筛选字段",
                type: "text",
                onCommit: e[245] || (e[245] = (m) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : k("", !0),
              ["filter", "link", "emit"].includes(t.action) ? (r(), G(g, {
                key: 2,
                modelValue: t.value,
                "onUpdate:modelValue": (m) => t.value = m,
                label: t.action === "link" ? "链接地址" : "取值表达式",
                type: "text",
                onCommit: e[246] || (e[246] = (m) => i("record"))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : k("", !0),
              ["filter", "emit"].includes(t.action) ? (r(), u("small", is, "$name / $value 表示选中项的数据。")) : k("", !0)
            ]))), 128)),
            n("button", {
              class: "aw-secondary wide",
              onClick: Je
            }, [
              d(a(Ye), { size: 13 }),
              e[327] || (e[327] = V("添加联动", -1))
            ])
          ])) : k("", !0)
        ]))
      ], 64)) : (r(), u("div", ss, [
        n("div", rs, [
          n("span", null, h(l.count > 1 ? "MULTIPLE SELECTION" : "CANVAS SETTINGS"), 1),
          n("h2", null, h(l.count > 1 ? "已选择 " + l.count + " 个组件" : "让画面，自成一格。"), 1),
          n("p", null, h(l.count > 1 ? "支持批量统一外观与尺寸，或使用工具栏对齐排列。" : "从主题开始，每一处细节都可调整。"), 1)
        ]),
        l.count > 1 && l.selected.length > 1 ? (r(), u("section", ds, [
          n("h3", null, [
            e[329] || (e[329] = V(" 批量样式与尺寸 ", -1)),
            n("span", null, "BATCH · " + h(l.selected.length), 1)
          ]),
          d(g, {
            modelValue: A.value,
            "onUpdate:modelValue": [
              e[247] || (e[247] = (t) => A.value = t),
              e[248] || (e[248] = (t) => Ve("border", t))
            ],
            label: "统一边框",
            type: "select",
            options: a(on)
          }, null, 8, ["modelValue", "options"]),
          n("div", us, [
            d(g, {
              modelValue: _.value,
              "onUpdate:modelValue": e[249] || (e[249] = (t) => _.value = t),
              label: "统一宽度",
              min: 20,
              max: l.project.width * 3,
              onCommit: e[250] || (e[250] = (t) => Ee("w", _.value))
            }, null, 8, ["modelValue", "max"]),
            d(g, {
              modelValue: Z.value,
              "onUpdate:modelValue": e[251] || (e[251] = (t) => Z.value = t),
              label: "统一高度",
              min: 20,
              max: l.project.height * 3,
              onCommit: e[252] || (e[252] = (t) => Ee("h", Z.value))
            }, null, 8, ["modelValue", "max"])
          ]),
          d(g, {
            modelValue: se.value,
            "onUpdate:modelValue": e[253] || (e[253] = (t) => se.value = t),
            label: "不透明度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[254] || (e[254] = (t) => Ve("opacity", se.value))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: de.value,
            "onUpdate:modelValue": e[255] || (e[255] = (t) => de.value = t),
            label: "背景浓度",
            type: "range",
            min: 0,
            max: 100,
            unit: "%",
            onCommit: e[256] || (e[256] = (t) => Ve("bgOpacity", de.value))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: re.value,
            "onUpdate:modelValue": e[257] || (e[257] = (t) => re.value = t),
            label: "圆角",
            type: "range",
            min: 0,
            max: 80,
            unit: "px",
            onCommit: e[258] || (e[258] = (t) => Ve("radius", re.value))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: we.value,
            "onUpdate:modelValue": e[259] || (e[259] = (t) => we.value = t),
            label: "文字字号",
            min: 8,
            max: 160,
            unit: "px",
            onCommit: e[260] || (e[260] = (t) => Ve("fontSize", we.value))
          }, null, 8, ["modelValue"]),
          n("div", ms, [
            d(g, {
              "model-value": Le.value || a(st).find((t) => t.id === l.project.theme)?.text,
              label: "统一文字色",
              type: "color",
              "onUpdate:modelValue": e[261] || (e[261] = (t) => Le.value = t),
              onCommit: e[262] || (e[262] = (t) => Ve("color", Le.value))
            }, null, 8, ["model-value"]),
            d(g, {
              "model-value": Me.value || a(st).find((t) => t.id === l.project.theme)?.accent,
              label: "统一强调色",
              type: "color",
              "onUpdate:modelValue": e[263] || (e[263] = (t) => Me.value = t),
              onCommit: e[264] || (e[264] = (t) => Ve("accent", Me.value))
            }, null, 8, ["model-value"])
          ])
        ])) : k("", !0),
        n("section", ps, [
          e[330] || (e[330] = n("h3", null, [
            V("画布尺寸 "),
            n("span", null, "PX")
          ], -1)),
          n("div", vs, [
            d(g, {
              modelValue: l.project.width,
              "onUpdate:modelValue": e[265] || (e[265] = (t) => l.project.width = t),
              label: "宽度",
              min: 320,
              max: 15360,
              onCommit: e[266] || (e[266] = (t) => i("record"))
            }, null, 8, ["modelValue"]),
            d(g, {
              modelValue: l.project.height,
              "onUpdate:modelValue": e[267] || (e[267] = (t) => l.project.height = t),
              label: "高度",
              min: 240,
              max: 8640,
              onCommit: e[268] || (e[268] = (t) => i("record"))
            }, null, 8, ["modelValue"])
          ]),
          n("div", ys, [
            (r(), u(U, null, J([
              ["1080P", 1920, 1080],
              ["4K", 3840, 2160],
              ["双联屏", 3840, 1080]
            ], ([t, M, m]) => n("button", {
              onClick: (N) => Fe(M, m)
            }, h(t), 9, cs)), 64))
          ]),
          d(g, {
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
        n("section", fs, [
          n("h3", null, [
            e[331] || (e[331] = V(" 色彩主题 ", -1)),
            n("span", null, h(a(st).length) + " THEMES", 1)
          ]),
          n("div", gs, [
            (r(!0), u(U, null, J(a(st), (t) => (r(), u("button", {
              key: t.id,
              class: ae({ active: l.project.theme === t.id }),
              "aria-label": "主题 " + t.name,
              "aria-pressed": l.project.theme === t.id,
              onClick: (M) => {
                l.project.theme = t.id, i("record");
              }
            }, [
              n("span", {
                style: ge({ background: t.bg })
              }, [
                (r(!0), u(U, null, J(t.palette.slice(0, 3), (M) => (r(), u("i", {
                  style: ge({ background: M })
                }, null, 4))), 256)),
                l.project.theme === t.id ? (r(), G(a(qt), {
                  key: 0,
                  size: 12,
                  style: ge({ color: t.accent })
                }, null, 8, ["style"])) : k("", !0)
              ], 4),
              n("small", null, h(t.name), 1)
            ], 10, bs))), 128))
          ])
        ]),
        n("section", ws, [
          e[332] || (e[332] = n("h3", null, "科技背景", -1)),
          d(g, {
            modelValue: l.project.background.type,
            "onUpdate:modelValue": e[271] || (e[271] = (t) => l.project.background.type = t),
            label: "动态背景",
            type: "select",
            options: a(to),
            onCommit: e[272] || (e[272] = (t) => i("record"))
          }, null, 8, ["modelValue", "options"]),
          d(g, {
            "model-value": l.project.background.color || a(st).find((t) => t.id === l.project.theme)?.bg,
            label: "背景底色",
            type: "color",
            "onUpdate:modelValue": e[273] || (e[273] = (t) => l.project.background.color = t),
            onCommit: e[274] || (e[274] = (t) => i("record"))
          }, null, 8, ["model-value"]),
          d(g, {
            modelValue: l.project.background.density,
            "onUpdate:modelValue": e[275] || (e[275] = (t) => l.project.background.density = t),
            label: "粒子密度",
            type: "range",
            min: 10,
            max: 100,
            onCommit: e[276] || (e[276] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: l.project.background.opacity,
            "onUpdate:modelValue": e[277] || (e[277] = (t) => l.project.background.opacity = t),
            label: "背景强度",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[278] || (e[278] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: l.project.background.speed,
            "onUpdate:modelValue": e[279] || (e[279] = (t) => l.project.background.speed = t),
            label: "运动速度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.1,
            onCommit: e[280] || (e[280] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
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
          }, " 清除背景图 ")) : k("", !0)
        ]),
        n("section", ks, [
          e[333] || (e[333] = n("h3", null, [
            V("全局变量 "),
            n("span", null, "VARIABLES")
          ], -1)),
          e[334] || (e[334] = n("p", { class: "aw-field-note" }, " 供动态接口使用，如 {{region}}、{{period}}。 ", -1)),
          (r(!0), u(U, null, J(Object.keys(l.project.variables || {}), (t) => (r(), u("div", {
            key: t,
            class: "aw-var-row"
          }, [
            n("span", {
              class: "aw-var-key",
              title: t
            }, h(t), 9, hs),
            pe(n("input", {
              "onUpdate:modelValue": (M) => l.project.variables[t] = M,
              "aria-label": "变量值 " + t,
              maxlength: "120",
              onChange: e[285] || (e[285] = (M) => i("record"))
            }, null, 40, xs), [
              [Ce, l.project.variables[t]]
            ]),
            n("button", {
              "aria-label": "删除变量 " + t,
              onClick: (M) => te(t)
            }, [
              d(a(ft), { size: 12 })
            ], 8, Cs)
          ]))), 128)),
          n("div", Vs, [
            pe(n("input", {
              "onUpdate:modelValue": e[286] || (e[286] = (t) => F.value = t),
              "aria-label": "新增变量名",
              placeholder: "变量名 (如 region)"
            }, null, 512), [
              [Ce, F.value]
            ]),
            pe(n("input", {
              "onUpdate:modelValue": e[287] || (e[287] = (t) => q.value = t),
              "aria-label": "新增变量值",
              placeholder: "默认值 (如 shanghai)"
            }, null, 512), [
              [Ce, q.value]
            ]),
            n("button", {
              class: "aw-secondary",
              "aria-label": "添加变量",
              onClick: ee
            }, [
              d(a(Ye), { size: 13 })
            ])
          ])
        ]),
        n("section", $s, [
          e[337] || (e[337] = n("h3", null, [
            V("画面滤镜 "),
            n("span", null, "CINEMATIC")
          ], -1)),
          d(g, {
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
          d(g, {
            modelValue: l.project.filters.vignette,
            "onUpdate:modelValue": e[290] || (e[290] = (t) => l.project.filters.vignette = t),
            label: "暗角",
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            onCommit: e[291] || (e[291] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: l.project.filters.brightness,
            "onUpdate:modelValue": e[292] || (e[292] = (t) => l.project.filters.brightness = t),
            label: "亮度",
            type: "range",
            min: 0.3,
            max: 2,
            step: 0.05,
            onCommit: e[293] || (e[293] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: l.project.filters.contrast,
            "onUpdate:modelValue": e[294] || (e[294] = (t) => l.project.filters.contrast = t),
            label: "对比度",
            type: "range",
            min: 0.5,
            max: 2,
            step: 0.05,
            onCommit: e[295] || (e[295] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: l.project.filters.saturation,
            "onUpdate:modelValue": e[296] || (e[296] = (t) => l.project.filters.saturation = t),
            label: "饱和度",
            type: "range",
            min: 0,
            max: 2,
            step: 0.05,
            onCommit: e[297] || (e[297] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          d(g, {
            modelValue: l.project.filters.hue,
            "onUpdate:modelValue": e[298] || (e[298] = (t) => l.project.filters.hue = t),
            label: "色相",
            type: "range",
            min: -180,
            max: 180,
            unit: "°",
            onCommit: e[299] || (e[299] = (t) => i("record"))
          }, null, 8, ["modelValue"]),
          n("details", Ms, [
            e[336] || (e[336] = n("summary", null, "高级色彩矩阵 · 4 × 5", -1)),
            n("div", Ss, [
              (r(!0), u(U, null, J(l.project.filters.matrix, (t, M) => pe((r(), u("input", {
                key: M,
                "onUpdate:modelValue": (m) => l.project.filters.matrix[M] = m,
                type: "number",
                min: "-3",
                max: "3",
                step: ".05",
                "aria-label": "色彩矩阵 " + (M + 1),
                onChange: e[300] || (e[300] = (m) => i("record"))
              }, null, 40, js)), [
                [
                  Ce,
                  l.project.filters.matrix[M],
                  void 0,
                  { number: !0 }
                ]
              ])), 128))
            ]),
            n("button", {
              class: "aw-secondary wide",
              onClick: Re
            }, [
              d(a(Xo), { size: 12 }),
              e[335] || (e[335] = V("重置矩阵 ", -1))
            ])
          ])
        ]),
        n("div", Us, [
          d(a(Ao), { size: 14 }),
          e[338] || (e[338] = n("p", null, "配置实时生效。选中画布组件，可单独调整样式、数据与交互。", -1))
        ])
      ]))
    ]));
  }
}, zs = { key: 0 }, Is = {
  key: 0,
  d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18V49H8Z",
  fill: "currentColor",
  opacity: ".1"
}, Es = {
  key: 1,
  fill: "none",
  stroke: "currentColor"
}, Ps = {
  key: 0,
  cx: "60",
  cy: "30",
  r: "13",
  "stroke-width": ".6"
}, As = {
  key: 1,
  x: "60",
  y: "34",
  fill: "currentColor",
  stroke: "none",
  "text-anchor": "middle",
  "font-size": "11"
}, Ts = { key: 2 }, Ds = ["font-size"], Ns = {
  key: 3,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": ".9"
}, Os = { key: 4 }, Hs = ["transform"], Rs = ["width", "opacity"], Bs = {
  key: 5,
  fill: "none",
  stroke: "currentColor"
}, qs = {
  key: 6,
  fill: "none",
  stroke: "currentColor",
  opacity: ".6"
}, Js = { key: 7 }, Fs = ["x", "y", "height", "opacity"], Gs = {
  __name: "MiniPreview",
  props: { type: String, color: { default: "#448f85" } },
  setup(l) {
    return (T, v) => (r(), u("svg", {
      class: "aw-mini-preview",
      viewBox: "0 0 120 60",
      "aria-hidden": "true",
      style: ge({ color: l.color })
    }, [
      ["line", "area"].includes(l.type) ? (r(), u("g", zs, [
        v[0] || (v[0] = n("path", {
          d: "M8 47H112M8 29H112M8 11H112",
          stroke: "currentColor",
          opacity: ".08"
        }, null, -1)),
        l.type === "area" ? (r(), u("path", Is)) : k("", !0),
        v[1] || (v[1] = n("path", {
          d: "M8 42L24 33L39 38L55 19L72 26L87 13L112 18",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, null, -1)),
        v[2] || (v[2] = n("path", {
          d: "M8 49L24 41L39 43L55 31L72 35L87 24L112 29",
          fill: "none",
          stroke: "currentColor",
          opacity: ".24",
          "stroke-width": "1.5"
        }, null, -1))
      ])) : ["donut", "pie", "progress", "gauge", "globe"].includes(l.type) ? (r(), u("g", Es, [
        v[3] || (v[3] = n("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          opacity: ".12",
          "stroke-width": "7"
        }, null, -1)),
        v[4] || (v[4] = n("circle", {
          cx: "60",
          cy: "30",
          r: "21",
          "stroke-width": "7",
          "stroke-dasharray": "80 132",
          transform: "rotate(-90 60 30)"
        }, null, -1)),
        l.type === "globe" ? (r(), u("circle", Ps)) : (r(), u("text", As, " 78% "))
      ])) : ["number", "clock", "text", "header"].includes(l.type) ? (r(), u("g", Ts, [
        n("text", {
          x: "60",
          y: "33",
          "text-anchor": "middle",
          fill: "currentColor",
          "font-size": l.type === "number" ? 23 : 16,
          "font-weight": "500"
        }, h(l.type === "number" ? "36,892" : l.type === "clock" ? "14:32:08" : l.type === "header" ? "智慧 · 未来" : "Aa 标题"), 9, Ds),
        v[5] || (v[5] = n("path", {
          d: "M35 45H85",
          stroke: "currentColor",
          opacity: ".2"
        }, null, -1))
      ])) : ["scene", "model", "map"].includes(l.type) ? (r(), u("g", Ns, [...v[6] || (v[6] = [
        n("path", {
          d: "M10 44L56 18L111 39L64 58Z",
          opacity: ".22"
        }, null, -1),
        n("path", { d: "M27 41V24L40 17L52 23V40L40 47ZM40 17V47M27 24L40 31L52 23M57 37V12L70 5L83 11V35L70 43ZM70 5V43M57 12L70 20L83 11M82 42V30L94 24L104 29V42L94 48ZM94 24V48M82 30L94 36L104 29" }, null, -1)
      ])])) : ["table", "ranking", "hbar"].includes(l.type) ? (r(), u("g", Os, [
        (r(), u(U, null, J([83, 62, 72, 48], (i, c) => n("g", {
          transform: `translate(14 ${9 + c * 12})`
        }, [
          v[7] || (v[7] = n("circle", {
            cx: "0",
            cy: "3",
            r: "2",
            fill: "currentColor",
            opacity: ".3"
          }, null, -1)),
          v[8] || (v[8] = n("rect", {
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
            opacity: 0.6 - c * 0.1
          }, null, 8, Rs)
        ], 8, Hs)), 64))
      ])) : l.type === "radar" ? (r(), u("g", Bs, [...v[9] || (v[9] = [
        n("path", {
          d: "M60 5L88 24L77 54H43L32 24ZM60 15L78 27L71 44H49L42 27Z",
          opacity: ".2"
        }, null, -1),
        n("path", {
          d: "M60 9L78 27L72 48L43 51L39 26Z",
          fill: "currentColor",
          "fill-opacity": ".13"
        }, null, -1)
      ])])) : ["image", "video", "svg"].includes(l.type) ? (r(), u("g", qs, [...v[10] || (v[10] = [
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
      ])])) : (r(), u("g", Js, [
        (r(), u(U, null, J([17, 31, 24, 42, 34, 48, 38], (i, c) => n("rect", {
          key: c,
          x: 15 + c * 13,
          y: 54 - i,
          width: "7",
          height: i,
          rx: "2",
          fill: "currentColor",
          opacity: 0.3 + c * 0.08
        }, null, 8, Fs)), 64))
      ]))
    ], 4));
  }
}, Ks = ["fill"], Ws = {
  x: "960",
  y: "76",
  "text-anchor": "middle",
  fill: "currentColor",
  "font-size": "28",
  "letter-spacing": "12"
}, Xs = { key: 0 }, Ys = ["x", "y", "width", "height", "rx"], Zs = ["x", "y"], Qs = ["x", "y"], _s = { key: 1 }, er = ["x", "y", "width", "height", "rx"], tr = ["d"], nr = ["transform"], lr = ["y", "width", "opacity"], or = ["x", "y", "height", "opacity"], ar = ["transform"], ir = {
  key: 0,
  rx: "370",
  ry: "135",
  fill: "none",
  stroke: "currentColor",
  "stroke-dasharray": "4 15",
  opacity: ".3"
}, sr = {
  key: 1,
  transform: "scale(1 .5) rotate(-30)"
}, rr = ["x", "opacity"], dr = { key: 2 }, ur = ["transform"], mr = { key: 3 }, pr = { key: 4 }, vr = ["x", "y"], yr = ["cx", "cy"], cr = {
  key: 5,
  transform: "rotate(-12)"
}, fr = ["d"], gr = { key: 6 }, br = ["transform"], wr = ["d"], kr = ["d"], hr = {
  __name: "TemplatePreview",
  props: { template: Object },
  setup(l) {
    const T = l, v = K(() => Rt(T.template.id)), i = K(() => $n(v.value.theme)), c = K(
      () => v.value.nodes.find((O) => ["scene", "globe", "map"].includes(O.type))
    ), b = [12, 31, 22, 46, 35, 55, 42, 61, 49, 70];
    return (O, z) => (r(), u("svg", {
      viewBox: "0 0 1920 1080",
      class: "aw-template-layout",
      "aria-hidden": "true",
      style: ge({ color: l.template.color })
    }, [
      n("rect", {
        width: "1920",
        height: "1080",
        fill: i.value.bg
      }, null, 8, Ks),
      z[16] || (z[16] = n("path", {
        d: "M0 100H580L650 135H1270L1340 100H1920M0 115H560M1360 115H1920",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "4",
        opacity: ".6"
      }, null, -1)),
      n("text", Ws, h(l.template.en), 1),
      (r(!0), u(U, null, J(v.value.nodes, (y) => (r(), u(U, {
        key: y.id
      }, [
        y.type === "number" ? (r(), u("g", Xs, [
          n("rect", {
            x: y.x,
            y: y.y,
            width: y.w,
            height: y.h,
            rx: y.style.radius,
            fill: "currentColor",
            opacity: ".07"
          }, null, 8, Ys),
          n("text", {
            x: y.x + 22,
            y: y.y + 35,
            "font-size": "16",
            fill: "currentColor",
            opacity: ".55"
          }, h(y.props.title), 9, Zs),
          n("text", {
            x: y.x + 22,
            y: y.y + 85,
            "font-size": "45",
            fill: "#e6eff1"
          }, h(y.props.value.toLocaleString()), 9, Qs)
        ])) : a(Mn).includes(y.type) || y.type === "table" || y.type === "ranking" ? (r(), u("g", _s, [
          n("rect", {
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
          }, null, 8, er),
          n("path", {
            d: `M${y.x + 20} ${y.y + 34}H${y.x + y.w * 0.66}`,
            stroke: "currentColor",
            opacity: ".5",
            "stroke-width": "5"
          }, null, 8, tr),
          n("g", {
            transform: `translate(${y.x + 25},${y.y + 60}) scale(${(y.w - 50) / 320},${(y.h - 90) / 160})`
          }, [
            ["donut", "gauge", "radar"].includes(y.type) ? (r(), u(U, { key: 0 }, [
              z[0] || (z[0] = n("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                opacity: ".15"
              }, null, -1)),
              z[1] || (z[1] = n("circle", {
                cx: "115",
                cy: "80",
                r: "60",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "14",
                "stroke-dasharray": "255 377",
                transform: "rotate(-90 115 80)"
              }, null, -1)),
              z[2] || (z[2] = n("path", {
                d: "M225 40H310M225 80H290M225 120H300",
                stroke: "currentColor",
                "stroke-width": "7",
                opacity: ".45"
              }, null, -1))
            ], 64)) : ["area", "line"].includes(y.type) ? (r(), u(U, { key: 1 }, [
              z[3] || (z[3] = n("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30V160H0Z",
                fill: "currentColor",
                opacity: ".12"
              }, null, -1)),
              z[4] || (z[4] = n("path", {
                d: "M0 130L35 115L75 124L110 65L150 89L195 35L240 54L280 17L320 30",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1))
            ], 64)) : ["hbar", "table", "ranking"].includes(y.type) ? (r(), u(U, { key: 2 }, J([280, 234, 260, 198], (x, H) => n("rect", {
              x: "0",
              y: H * 37,
              width: x,
              height: "11",
              rx: "3",
              fill: "currentColor",
              opacity: 0.65 - H * 0.1
            }, null, 8, lr)), 64)) : (r(), u(U, { key: 3 }, J(b, (x, H) => n("rect", {
              x: H * 32,
              y: 160 - x * 2,
              width: "19",
              height: x * 2,
              fill: "currentColor",
              opacity: 0.4 + H * 0.05
            }, null, 8, or)), 64))
          ], 8, nr)
        ])) : k("", !0)
      ], 64))), 128)),
      c.value ? (r(), u("g", {
        key: 0,
        transform: `translate(${c.value.x + c.value.w * 0.5},${c.value.y + c.value.h * 0.59}) scale(${c.value.w / 850})`
      }, [
        l.template.id === "campus" ? (r(), u("ellipse", ir)) : k("", !0),
        z[15] || (z[15] = n("g", {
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
        l.template.id === "agriculture" ? (r(), u("g", sr, [
          (r(), u(U, null, J(5, (y) => n("rect", {
            x: -245 + (y - 1) * 70,
            y: "-160",
            width: "52",
            height: "330",
            rx: "6",
            fill: "currentColor",
            opacity: 0.16 + y * 0.05
          }, null, 8, rr)), 64)),
          z[5] || (z[5] = n("rect", {
            x: "140",
            y: "-160",
            width: "100",
            height: "330",
            fill: "#75cbc5",
            opacity: ".3"
          }, null, -1))
        ])) : l.template.id === "industry" ? (r(), u("g", dr, [
          (r(), u(U, null, J(6, (y) => n("g", {
            transform: `translate(${y % 3 * 150 - 180},${Math.floor(y / 3) * 65 - 60})`
          }, [...z[6] || (z[6] = [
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
          ])], 8, ur)), 64))
        ])) : l.template.id === "regions" ? (r(), u("g", mr, [...z[7] || (z[7] = [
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
        ])])) : l.template.id === "gis" ? (r(), u("g", pr, [
          z[8] || (z[8] = n("rect", {
            x: "-355",
            y: "-200",
            width: "710",
            height: "400",
            fill: "#183c36"
          }, null, -1)),
          z[9] || (z[9] = n("path", {
            d: "M-355 100L355 -110M-200 -200L50 200M-355 -100L355 80",
            stroke: "#77ac8e",
            opacity: ".35",
            "stroke-width": "14"
          }, null, -1)),
          (r(), u(U, null, J(6, (y) => n("rect", {
            x: y % 3 * 180 - 290,
            y: Math.floor(y / 3) * 150 - 160,
            width: "120",
            height: "100",
            fill: "#358277",
            stroke: "currentColor",
            "stroke-dasharray": "8 6",
            "stroke-width": "3"
          }, null, 8, vr)), 64)),
          (r(), u(U, null, J(3, (y) => n("circle", {
            cx: y * 170 - 340,
            cy: y % 2 ? 30 : -100,
            r: "10",
            fill: "currentColor"
          }, null, 8, yr)), 64))
        ])) : l.template.id === "machine" ? (r(), u("g", cr, [
          z[10] || (z[10] = n("path", {
            d: "M-360 0H340",
            stroke: "currentColor",
            "stroke-width": "30"
          }, null, -1)),
          z[11] || (z[11] = n("rect", {
            x: "-120",
            y: "-100",
            width: "150",
            height: "200",
            rx: "28",
            fill: "#263850",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          z[12] || (z[12] = n("rect", {
            x: "125",
            y: "-78",
            width: "190",
            height: "156",
            rx: "20",
            fill: "#384f69",
            stroke: "currentColor",
            "stroke-width": "3"
          }, null, -1)),
          (r(), u(U, null, J(12, (y) => n("path", {
            d: `M${130 + y * 14} -72V72`,
            stroke: "currentColor",
            opacity: ".65",
            "stroke-width": "3"
          }, null, 8, fr)), 64)),
          z[13] || (z[13] = n("ellipse", {
            cx: "-260",
            cy: "0",
            rx: "20",
            ry: "80",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "8"
          }, null, -1)),
          z[14] || (z[14] = n("path", {
            d: "M-280 -160V160M-310 0L-200 120M-300 10L-210 -130",
            stroke: "currentColor",
            "stroke-width": "18",
            opacity: ".4"
          }, null, -1))
        ])) : (r(), u("g", gr, [
          (r(!0), u(U, null, J(l.template.id === "city" ? 20 : 6, (y) => (r(), u("g", {
            transform: `translate(${y % 5 * 110 - 220},${Math.floor(y / 5) * 45 - 70})`
          }, [
            n("path", {
              d: `M0 30V${-b[y % 10]}L30 ${-b[y % 10] - 15}L60 ${-b[y % 10]}V30L30 45Z`,
              fill: "#142b45",
              stroke: "currentColor",
              "stroke-width": "2"
            }, null, 8, wr),
            n("path", {
              d: `M30 ${-b[y % 10] - 15}V45M0 ${-b[y % 10]}L30 ${-b[y % 10] + 15}L60 ${-b[y % 10]}`,
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              opacity: ".6"
            }, null, 8, kr)
          ], 8, br))), 256))
        ]))
      ], 8, ar)) : k("", !0)
    ], 4));
  }
}, Vt = "https://shanghai-city-observatory.brainy-pony-0848.chatgpt.site", Ot = "https://yinweinidongle.github.io";
async function e1(l, T = {}) {
  const v = crypto.randomUUID(), i = window.open(Vt + "/?assistant=1&bridge=" + v, "_blank");
  if (!i) throw Error("请允许打开完整服务版窗口后重试");
  const c = (await Promise.all(l.assets.map((b) => gn("assets", b.id)))).filter(
    (b) => b?.blob
  );
  if (c.reduce((b, O) => b + O.blob.size, 0) > 100 * 1024 * 1024)
    throw Error("本机素材超过 100 MB，请导出项目包后在完整服务版导入");
  return new Promise((b, O) => {
    const z = setTimeout(() => {
      window.removeEventListener("message", y), O(Error("服务版已打开；未自动接收时可导入项目包"));
    }, 45e3);
    function y(x) {
      x.source !== i || x.origin !== Vt || x.data?.nonce !== v || (x.data.type === "astra:agent-ready" && i.postMessage(
        {
          type: "astra:agent-project",
          nonce: v,
          project: bn(l),
          assets: c,
          intent: T
        },
        Vt
      ), x.data.type === "astra:agent-received" && (clearTimeout(z), window.removeEventListener("message", y), b()));
    }
    window.addEventListener("message", y), i.postMessage({ type: "astra:agent-ping", nonce: v }, Vt);
  });
}
function xr(l, T) {
  const v = new URLSearchParams(location.search).get("bridge");
  if (!v || !window.opener || location.origin !== Vt) return () => {
  };
  let i = !1;
  async function c(b) {
    if (!(b.source !== window.opener || b.origin !== Ot || b.data?.nonce !== v)) {
      if (b.data.type === "astra:agent-ping") {
        window.opener.postMessage({ type: "astra:agent-ready", nonce: v }, Ot);
        return;
      }
      if (!(b.data.type !== "astra:agent-project" || i)) {
        i = !0;
        try {
          const O = Ne(b.data.project), z = Array.isArray(b.data.assets) ? b.data.assets : [];
          if (z.length > 500 || z.reduce((y, x) => y + (x.blob?.size || 0), 0) > 100 * 1024 * 1024)
            throw Error("素材传输过大");
          for (const y of z)
            y.blob instanceof Blob && O.assets.some((x) => x.id === y.id) && await ml("assets", y);
          b.data.intent && typeof b.data.intent.prompt == "string" && sessionStorage.setItem(
            "astra:agent-intent",
            JSON.stringify({
              prompt: b.data.intent.prompt.slice(0, 3e3),
              mode: b.data.intent.mode,
              scope: b.data.intent.scope
            })
          ), await l(O), window.dispatchEvent(new Event("astra:agent-intent")), window.opener.postMessage({ type: "astra:agent-received", nonce: v }, Ot), history.replaceState({}, "", location.pathname + "?assistant=1");
        } catch (O) {
          T(O.message);
        }
      }
    }
  }
  return window.addEventListener("message", c), window.opener.postMessage({ type: "astra:agent-ready", nonce: v }, Ot), () => window.removeEventListener("message", c);
}
const Cr = ["data-ui-theme"], Vr = { class: "aw-topbar" }, $r = ["href"], Mr = { class: "aw-workspace-breadcrumb" }, Sr = { class: "aw-top-actions" }, jr = { class: "aw-save-status" }, Ur = { class: "aw-theme-wrap" }, Lr = ["aria-expanded"], zr = {
  key: 0,
  class: "aw-popup-menu aw-theme-menu",
  role: "menu"
}, Ir = ["aria-checked", "onClick"], Er = { class: "aw-theme-dots" }, Pr = { class: "aw-theme-meta" }, Ar = ["title"], Tr = { class: "aw-workspace" }, Dr = {
  class: "aw-rail",
  "aria-label": "工作区导航"
}, Nr = ["aria-label", "aria-pressed", "aria-expanded", "onClick"], Or = {
  id: "aw-library-panel",
  class: "aw-library",
  "aria-label": "资源面板"
}, Hr = { class: "aw-library-heading" }, Rr = { class: "aw-search" }, Br = { class: "aw-component-categories" }, qr = ["onClick"], Jr = { class: "aw-component-list" }, Fr = ["title", "onDragstart", "onClick"], Gr = {
  key: 0,
  class: "aw-empty-state"
}, Kr = { class: "aw-template-list" }, Wr = ["aria-label", "onClick"], Xr = { key: 0 }, Yr = { class: "aw-template-actions" }, Zr = ["href"], Qr = ["onClick"], _r = { class: "aw-layer-list" }, ed = ["onDragstart", "onDragover", "onDragleave", "onDrop"], td = ["onClick", "onDblclick"], nd = ["onKeydown", "onBlur"], ld = { key: 1 }, od = ["aria-label", "onClick"], ad = ["aria-label", "onClick"], id = {
  key: 0,
  class: "aw-empty-state"
}, sd = ["disabled"], rd = { class: "aw-asset-list" }, dd = ["aria-label", "onClick"], ud = ["src", "alt"], md = ["title"], pd = ["aria-label", "onClick"], vd = ["onClick"], yd = { class: "aw-project-list" }, cd = ["onClick"], fd = { class: "aw-item-actions" }, gd = ["aria-label", "onClick"], bd = ["aria-label", "onClick"], wd = {
  key: 0,
  class: "aw-cloud-project-list"
}, kd = ["onClick"], hd = { class: "aw-project-import" }, xd = { class: "aw-history-actions" }, Cd = { class: "aw-snapshot-create" }, Vd = ["onKeydown"], $d = ["disabled", "title"], Md = { class: "aw-version-list" }, Sd = ["onKeydown", "onBlur"], jd = { key: 1 }, Ud = { class: "aw-snapshot-actions" }, Ld = ["onClick"], zd = ["aria-label", "onClick"], Id = ["aria-label", "onClick"], Ed = {
  key: 0,
  class: "aw-empty-state"
}, Pd = { class: "aw-main" }, Ad = { class: "aw-document-bar" }, Td = { class: "aw-doc-wrap" }, Dd = ["aria-expanded"], Nd = {
  key: 0,
  class: "aw-popup-menu"
}, Od = ["disabled"], Hd = {
  class: "aw-panel-tools",
  role: "group",
  "aria-label": "面板布局"
}, Rd = ["title", "aria-expanded"], Bd = ["aria-label", "title", "aria-pressed"], qd = ["title", "aria-expanded", "aria-controls"], Jd = ["disabled"], Fd = ["disabled"], Gd = {
  key: 0,
  class: "aw-more-wrap"
}, Kd = {
  key: 0,
  class: "aw-popup-menu"
}, Wd = ["disabled"], Xd = ["href"], Yd = {
  class: "aw-edit-toolbar",
  role: "toolbar",
  "aria-label": "画布编辑工具"
}, Zd = ["aria-pressed", "title"], Qd = ["aria-pressed", "title"], _d = { class: "aw-align-wrap" }, eu = ["disabled", "aria-expanded"], tu = {
  key: 0,
  class: "aw-popup-menu align-menu"
}, nu = ["aria-label", "title", "onClick"], lu = ["disabled"], ou = ["disabled"], au = ["disabled"], iu = ["disabled"], su = ["disabled"], ru = ["disabled"], du = ["disabled"], uu = ["disabled"], mu = {
  key: 0,
  class: "aw-agent-draft-bar"
}, pu = ["title", "aria-label"], vu = ["title", "aria-expanded"], yu = {
  key: 1,
  class: "aw-workbench-loading"
}, cu = ["aria-label", "title", "aria-expanded"], fu = ["aria-label", "title", "aria-expanded", "aria-controls"], gu = {
  key: 0,
  class: "aw-panel-task-dot"
}, bu = { class: "aw-statusbar" }, wu = {
  key: 0,
  class: "aw-toast-message",
  role: "status"
}, ku = {
  class: "aw-dialog aw-preview-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "大屏实时预览"
}, hu = {
  class: "aw-dialog aw-publish-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "发布大屏"
}, xu = ["disabled"], Cu = { class: "aw-publish-body" }, Vu = { class: "aw-publish-summary" }, $u = { class: "aw-access-modes" }, Mu = ["onClick"], Su = {
  key: 0,
  class: "aw-publish-password"
}, ju = { class: "aw-publish-note" }, Uu = {
  key: 1,
  class: "aw-signin-note"
}, Lu = ["href"], zu = {
  key: 2,
  class: "aw-form-error"
}, Iu = ["disabled"], Eu = { class: "aw-publish-success" }, Pu = { class: "aw-share-link" }, Au = ["value"], Tu = {
  key: 0,
  class: "aw-field-note"
}, Du = ["href"], Nu = {
  class: "aw-dialog aw-help-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "快速上手"
}, Ou = { class: "aw-help-links" }, Hu = ["href"], Ru = ["href"], Bu = ["href"], qu = ["href"], Ju = ["href"], Fu = {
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
  setup(l, { expose: T, emit: v }) {
    const i = l, c = v, b = no({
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
    }), O = S(an(i.uiTheme || b.uiTheme || so())), z = K(
      () => sn.find((p) => p.id === O.value) || sn[0]
    ), y = S(!1);
    Ue(
      () => i.uiTheme,
      (p) => {
        p && (O.value = an(p));
      }
    );
    function x(p) {
      const o = an(p);
      O.value = o, ro(o), c("update:ui-theme", o), y.value = !1;
    }
    const H = K(() => ({
      ...i.embedded ? lo : oo,
      ...b.features || {},
      ...i.features || {}
    })), B = S(), P = At(() => import("./AgentPanel-mN4J89Uv.js"));
    let C = {};
    try {
      C = JSON.parse(localStorage.getItem("astra:workbench-panels") || "{}") || {};
    } catch {
    }
    const E = !i.embedded && new URLSearchParams(location.search).get("assistant") === "1", F = S(
      typeof C.left == "boolean" ? C.left : window.innerWidth > 800
    ), q = S(
      E || (typeof C.right == "boolean" ? C.right : window.innerWidth > 980)
    ), A = S(E || C.panel === "agent" ? "agent" : "inspector"), se = K(() => q.value && A.value === "agent"), de = K(() => q.value && A.value === "inspector"), re = K(() => !F.value && !q.value), we = S(se.value), Le = S(de.value), Me = S(!1), _ = Nl(null), Z = S(!0);
    let Ve = () => {
    }, Ee = {
      left: typeof C.restore?.left == "boolean" ? C.restore.left : !0,
      right: typeof C.restore?.right == "boolean" ? C.restore.right : window.innerWidth > 980
    };
    function ee() {
      we.value = !0, A.value = "agent", q.value = !0, window.innerWidth <= 800 && (F.value = !1);
    }
    function te() {
      q.value = !1;
    }
    function Oe() {
      F.value = !F.value, F.value && window.innerWidth <= 800 && (q.value = !1);
    }
    function ve() {
      q.value = !q.value, q.value && window.innerWidth <= 800 && (F.value = !1);
    }
    function ze() {
      de.value ? te() : (A.value = "inspector", q.value = !0, window.innerWidth <= 800 && (F.value = !1));
    }
    function Ze() {
      re.value ? (F.value = Ee.left, q.value = Ee.right, !F.value && !q.value && (F.value = !0), window.innerWidth <= 800 && q.value && (F.value = !1)) : (Ee = { left: F.value, right: q.value }, F.value = !1, q.value = !1);
    }
    Ue(se, (p) => {
      p && (we.value = !0);
    }), Ue(de, (p) => {
      p && (Le.value = !0);
    }), Ue([F, q, A], ([p, o, s]) => {
      try {
        localStorage.setItem(
          "astra:workbench-panels",
          JSON.stringify({ left: p, right: o, panel: s, restore: Ee })
        );
      } catch {
      }
    });
    function lt(p) {
      _.value = p?.project || null, p && (Z.value = !0);
    }
    async function Qe(p) {
      await Ct(), await m.commitAgentDraft(p.project, p.baseRevision), _.value = null, m.notify("智能设计已应用，可整体撤销并继续手动编辑");
    }
    async function be(p) {
      if (await Ct(), p !== L.value) throw Error("当前作品已有后续修改，请使用顶部撤销");
      m.undo(), _.value = null, await Ct(), m.notify("已撤销本轮，上一版本完整保留");
    }
    const Se = At(() => import("./Studio-DKGgPNNd.js")), qe = S(""), Pe = S(null), He = S(!1), _e = At(() => import("./CodeEditor-oqV3nvAD.js")), Je = S(""), Ae = K(
      () => Y.value ? ["scene", "model", "globe", "custom"].includes(Y.value.type) ? Y.value : null : N.value.nodes.find((p) => ["scene", "model", "globe", "custom"].includes(p.type))
    ), Fe = K(
      () => N.value.nodes.find((p) => p.id === Je.value)
    );
    function Re(p = Ae.value) {
      if (p) {
        if (p.locked) {
          m.notify("请先解锁组件再编辑代码");
          return;
        }
        Je.value = p.id, Q.value = "code";
      }
    }
    async function f(p) {
      const o = Fe.value;
      o && (o.props.codeWorkspace = p, m.record(), await m.save(), Q.value = null, m.notify("代码已应用，可整体撤销并继续编辑"));
    }
    const e = At(() => import("./SceneEditor-srldXWxR.js")), t = S("");
    let M = i.project ? JSON.stringify(i.project) : "";
    const m = aa({
      storage: b.storage,
      registry: b.registry,
      initialProject: i.project,
      autoHydrate: !i.project,
      onSave: (p) => {
        M = JSON.stringify(p), c("save", p);
      },
      onChange: (p) => {
        M = JSON.stringify(p), c("change", p), c("update:project", p);
      }
    });
    Ue(
      () => i.project,
      (p) => {
        if (!p) return;
        const o = JSON.stringify(p);
        o !== M && (M = o, m.setProject(p, { savePrevious: !1 }));
      }
    );
    const {
      project: N,
      selectedIds: R,
      selection: Y,
      selected: W,
      ready: ye,
      playing: ne,
      assetUrls: ue,
      libraryAssets: Be,
      projects: ke,
      snapshots: he,
      saveStatus: et,
      toast: rt,
      canUndo: w,
      canRedo: j,
      revision: L
    } = m, D = K(
      () => Y.value ? ["scene", "model"].includes(Y.value.type) ? Y.value : null : N.value.nodes.find((p) => ["scene", "model"].includes(p.type))
    ), X = K(
      () => N.value.nodes.find((p) => p.id === t.value)
    );
    function le(p = D.value) {
      p && (t.value = p.id, Q.value = "scene");
    }
    async function gt(p) {
      const o = X.value;
      o && (Object.assign(o.props, p), R.value = [o.id], m.record(), await m.save(), Q.value = null, m.notify("场景已更新，原场景与大屏布局已保留"));
    }
    const Ft = K(
      () => N.value.nodes.find((p) => p.id === qe.value)
    );
    function Gt(p = Y.value?.type === "header" ? Y.value : N.value.nodes.find((s) => s.type === "header"), o = null) {
      qe.value = p?.id || "", Pe.value = JSON.parse(
        JSON.stringify(
          o || dl(p || { props: {}, style: {} }, Qt.value)
        )
      ), Q.value = "header";
    }
    function gl(p) {
      const o = m.raw(), s = o.nodes.find(($) => $.id === qe.value);
      if (s) s.props.headerConfig = p;
      else {
        const $ = fn("header", { x: 0, y: 0, w: o.width });
        $.props.headerConfig = p, o.nodes.push($);
      }
      return o;
    }
    async function bl(p) {
      if (!He.value) {
        He.value = !0;
        try {
          const o = Ft.value || fn("header", { x: 0, y: 0, w: N.value.width });
          Ht(o, p), Ft.value || N.value.nodes.push(o), R.value = [o.id], m.record(), await m.save(), Q.value = null, m.notify(
            et.value === "保存失败，请导出备份" ? "Header 已应用，本机保存失败，请导出配置备份" : "Header 已应用，背景、光轨与文字配置已完整保存"
          );
        } catch (o) {
          m.notify(o.message);
        } finally {
          He.value = !1;
        }
      }
    }
    const ie = S(
      !i.embedded && new URLSearchParams(location.search).get("panel") === "templates" ? "templates" : "components"
    ), bt = S("全部"), wt = S(""), Te = S(), Kt = S(), Wt = S(), Q = S(null), Ge = S(!1), tt = S(!1), De = S(!1), ce = S(null), jt = S(""), ot = S(""), dt = S(""), ut = S(""), Ut = S(""), mt = S(""), Lt = S(""), kt = S(null), zt = S([]), Xt = S([]), me = S(!1), nt = S("public"), ht = S(""), pt = S(""), at = S("");
    S(!1);
    let Yt = null, Sn = null, it = null;
    const It = /* @__PURE__ */ new Map(), jn = K(
      () => [
        { id: "components", name: "组件", icon: dn, enabled: !0 },
        {
          id: "templates",
          name: "模板",
          icon: Zn,
          enabled: H.value.templates
        },
        { id: "layers", name: "图层", icon: To, enabled: !0 },
        { id: "assets", name: "素材", icon: Po, enabled: !0 },
        { id: "projects", name: "项目", icon: Xn, enabled: H.value.projects },
        { id: "history", name: "历史", icon: pn, enabled: H.value.snapshots }
      ].filter((p) => p.enabled)
    ), Zt = K(() => ao(b.registry)), wl = K(() => {
      const p = ["全部", "基础", "图表", "空间", "信息", "装饰", "媒体"], o = [
        ...new Set(Zt.value.map((s) => s.category).filter((s) => s && !p.includes(s)))
      ];
      return [...p, ...o];
    }), Un = K(
      () => Zt.value.filter(
        (p) => (bt.value === "全部" || p.category === bt.value) && (p.name + p.description).includes(wt.value)
      )
    ), Ln = K(
      () => N.value.nodes.filter((p) => p.data?.kind && p.data.kind !== "static").length
    );
    K(() => Tt.find((p) => p.id === N.value.templateId));
    const Qt = K(() => $n(N.value.theme)), _t = K(() => N.value.nodes.length), kl = K(() => Zt.value.length), vt = K(() => !!kt.value?.user);
    async function hl() {
      if ($e)
        try {
          const p = await fetch(Xe("/api/session"));
          p.ok && (kt.value = await p.json());
        } catch {
        }
    }
    async function xl(p) {
      try {
        const o = await fetch(Xe("/api/projects/" + p)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await m.setProject(s.project);
      } catch (o) {
        m.notify(o.message);
      }
    }
    async function Et(p, o = !1) {
      if (o && ie.value === p && F.value) {
        F.value = !1;
        return;
      }
      if (ie.value !== p && (wt.value = ""), ie.value = p, F.value = !0, window.innerWidth <= 800 && (q.value = !1), p === "projects" && (await m.save(), ke.value = (await b.storage.listProjects().catch(() => [])).sort(
        (s, $) => ($.updatedAt || 0) - (s.updatedAt || 0)
      ), vt.value))
        try {
          const s = await fetch(Xe("/api/projects"));
          s.ok && (Xt.value = await s.json());
        } catch {
        }
      if (p === "history" && vt.value)
        try {
          const s = await fetch(Xe("/api/versions?projectId=" + N.value.id));
          s.ok && (zt.value = await s.json());
        } catch {
        }
    }
    function en(p, o) {
      return m.add(p, o);
    }
    function Cl(p, o) {
      p.dataTransfer.setData("astra/component", o.type), p.dataTransfer.effectAllowed = "copy";
    }
    function Vl(p) {
      p.visible = !p.visible, m.record();
    }
    function zn(p) {
      p.locked = !p.locked, p.locked && (R.value = R.value.filter((o) => o !== p.id)), m.record();
    }
    function $l(p) {
      return ue.value[p.id] ? ue.value[p.id] : (!It.has(p.id) && p.blob && It.set(p.id, URL.createObjectURL(p.blob)), It.get(p.id) || p.url || "");
    }
    async function Ml(p) {
      const o = [...p.target.files];
      if (p.target.value = "", !!o.length) {
        me.value = !0;
        try {
          await m.addAssets(o);
        } catch (s) {
          m.notify(s.message);
        } finally {
          me.value = !1;
        }
      }
    }
    async function Sl(p) {
      const o = p.target.files?.[0];
      if (p.target.value = "", !!o)
        try {
          if (o.name.endsWith(".zip"))
            await m.setProject(await ia(o)), Be.value = await b.storage.listAssets().catch(() => []);
          else {
            if (o.size > 8 * 1024 * 1024) throw Error("配置文件最大 8 MB");
            await m.setProject(Ne(JSON.parse(await o.text()), { registry: b.registry }));
          }
          m.notify("项目已恢复，可继续设计");
        } catch (s) {
          m.notify(s.message);
        }
    }
    function In() {
      const p = bn(m.raw());
      xn(
        new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }),
        p.name + ".astra.json"
      ), tt.value = !1, m.notify("项目配置已导出");
    }
    async function En() {
      me.value = !0;
      try {
        const p = bn(m.raw()), o = [
          { name: "screen.astra.json", content: JSON.stringify(p, null, 2) },
          {
            name: "README.md",
            content: `# Astra 大屏项目

在 Astra Studio 中导入 screen.astra.json。也可以直接导入整个 .astra.zip 项目包，素材会自动恢复。

预览入口：` + location.origin + je("/") + `

该包包含可编辑布局、样式、数据源和交互配置；HTTP/SQL/WebSocket 仍需要相应数据服务。私有请求头未导出。
`
          }
        ];
        for (const s of p.assets) {
          const $ = Be.value.find((Ke) => Ke.id === s.id), oe = $?.blob ? $ : await gn("assets", s.id).catch(() => null);
          oe?.blob && o.push({
            name: "assets/" + s.id + "-" + s.name.replace(/[^\w.\u4e00-\u9fff-]/g, "_"),
            content: new Uint8Array(await oe.blob.arrayBuffer())
          });
        }
        xn(cl(o), p.name + ".astra.zip"), m.notify("可编辑项目与素材已打包");
      } catch (p) {
        m.notify(p.message);
      } finally {
        me.value = !1, tt.value = !1;
      }
    }
    async function Pt() {
      await m.snapshot(jt.value), jt.value = "";
    }
    function Pn() {
      it && (clearTimeout(it), it = null, m.record("微调组件位置"));
    }
    function An() {
      Ge.value = !1, tt.value = !1, De.value = !1, y.value = !1, ce.value = null;
    }
    function Tn(p) {
      const o = p.target;
      o?.closest?.(".aw-more-wrap") || (tt.value = !1), o?.closest?.(".aw-align-wrap") || (Ge.value = !1), o?.closest?.(".aw-doc-wrap") || (De.value = !1), o?.closest?.(".aw-theme-wrap") || (y.value = !1), o?.closest?.(".aw-context-menu") || (ce.value = null);
    }
    function jl(p) {
      An();
      const o = Math.max(12, window.innerWidth - 190), s = Math.max(12, window.innerHeight - 280);
      ce.value = {
        x: Math.min(p.x, o),
        y: Math.min(p.y, s)
      };
    }
    async function tn() {
      await m.save(), window.open(
        je("/player?local=" + encodeURIComponent(N.value.id)),
        "_blank",
        "noopener"
      );
    }
    function Ul(p) {
      ut.value = p.id, Ut.value = p.name;
    }
    function Dn(p) {
      if (ut.value !== p.id) return;
      const o = Ut.value.trim().slice(0, 60);
      ut.value = "", o && o !== p.name && (p.name = o, m.record("重命名组件"));
    }
    function Ll(p) {
      ot.value && ot.value !== p.id && m.moveLayer(ot.value, p.id), ot.value = "", dt.value = "";
    }
    function zl(p) {
      mt.value = p.id, Lt.value = p.name;
    }
    async function Nn(p) {
      if (mt.value !== p.id) return;
      const o = Lt.value.trim();
      mt.value = "", o && o !== p.name && await m.renameSnapshot(p.id, o);
    }
    async function Il() {
      if (!vt.value) {
        Q.value = "publish";
        return;
      }
      me.value = !0;
      try {
        const p = await fetch(Xe("/api/versions"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: m.raw(),
            name: "云端快照 " + (/* @__PURE__ */ new Date()).toLocaleString("zh-CN")
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        zt.value.unshift(o), m.notify("云端快照已保存");
      } catch (p) {
        m.notify(p.message);
      } finally {
        me.value = !1;
      }
    }
    async function El(p) {
      try {
        const o = await fetch(Xe("/api/versions/" + p.id)), s = await o.json();
        if (!o.ok) throw Error(s.error);
        await m.restoreSnapshot({ project: s.project });
      } catch (o) {
        m.notify(o.message);
      }
    }
    async function Pl() {
      if (at.value = "", !vt.value) {
        at.value = "请先登录，发布记录与素材会保存在你的账号下。";
        return;
      }
      if (nt.value === "password" && ht.value.length < 6) {
        at.value = "查看密码至少 6 位";
        return;
      }
      me.value = !0;
      try {
        await m.save();
        for (const s of N.value.assets) {
          if (s.cloud) continue;
          const $ = await gn("assets", s.id);
          if ($?.blob) {
            const oe = new FormData();
            oe.set("file", $.blob, s.name), oe.set("id", s.id), oe.set("projectId", N.value.id);
            const Ke = await fetch(Xe("/api/assets"), { method: "POST", body: oe }), Ie = await Ke.json();
            if (!Ke.ok) throw Error(Ie.error);
            s.cloud = !0, s.url = Ie.url;
          }
        }
        const p = await fetch(Xe("/api/publish"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project: m.raw(),
            mode: nt.value,
            password: nt.value === "password" ? ht.value : void 0
          })
        }), o = await p.json();
        if (!p.ok) throw Error(o.error);
        pt.value = o.url, ht.value = "", m.notify("大屏已发布，历史版本已自动保存");
      } catch (p) {
        at.value = p.message || "发布失败，请重试";
      } finally {
        me.value = !1;
      }
    }
    async function Al() {
      try {
        await navigator.clipboard.writeText(pt.value), m.notify("分享链接已复制");
      } catch {
        m.notify("请选中链接复制");
      }
    }
    function Tl() {
      c("preview", m.raw()), Q.value = "preview";
    }
    function Dl() {
      c("publish", m.raw()), Q.value = "publish", pt.value = "", at.value = "";
    }
    function On(p) {
      if (i.embedded && B.value && document.activeElement && document.activeElement !== document.body && !B.value.contains(document.activeElement) || Q.value === "header") return;
      if (_.value && Z.value && !/INPUT|TEXTAREA|SELECT/.test(p.target.tagName)) {
        (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "s" && (p.preventDefault(), m.notify("当前为智能草稿，点击应用后保存到项目"));
        return;
      }
      if (p.key === "Escape") {
        Q.value = null, An(), ut.value = "", mt.value = "";
        return;
      }
      if (Q.value) {
        if (p.key === "Tab") {
          const $ = document.querySelector(".aw-dialog"), oe = [
            ...$?.querySelectorAll(
              'button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]'
            ) || []
          ];
          p.shiftKey && document.activeElement === oe[0] ? (p.preventDefault(), oe.at(-1)?.focus()) : !p.shiftKey && document.activeElement === oe.at(-1) && (p.preventDefault(), oe[0]?.focus());
        }
        return;
      }
      if (/INPUT|TEXTAREA|SELECT/.test(p.target.tagName) || p.target.isContentEditable) return;
      const o = p.metaKey || p.ctrlKey, s = p.key.toLowerCase();
      if (o && s === "z")
        p.preventDefault(), Pn(), p.shiftKey ? m.redo() : m.undo();
      else if (o && s === "y")
        p.preventDefault(), Pn(), m.redo();
      else if (o && s === "a")
        p.preventDefault(), R.value = N.value.nodes.filter(($) => !$.locked && $.visible).map(($) => $.id);
      else if (o && s === "d")
        p.preventDefault(), m.duplicate();
      else if (o && s === "g")
        p.preventDefault(), p.shiftKey ? m.ungroup() : m.group();
      else if (o && s === "c")
        Yt = JSON.parse(JSON.stringify(W.value)), m.notify("组件已复制");
      else if (o && s === "v" && Yt) {
        const $ = /* @__PURE__ */ new Map(), oe = Yt.map((Ke) => {
          const Ie = structuredClone(Ke);
          return Ie.id = crypto.randomUUID(), Ie.x += 30, Ie.y += 30, Ie.group && ($.has(Ie.group) || $.set(Ie.group, crypto.randomUUID()), Ie.group = $.get(Ie.group)), Ie;
        });
        N.value.nodes.push(...oe), R.value = oe.map((Ke) => Ke.id), m.record();
      } else if (o && s === "s")
        p.preventDefault(), m.save(), m.notify("设计已保存到本机");
      else if (["Delete", "Backspace"].includes(p.key))
        p.preventDefault(), m.remove();
      else if (p.key.startsWith("Arrow") && W.value.length) {
        p.preventDefault();
        const $ = p.shiftKey ? 10 : 1;
        W.value.filter((oe) => !oe.locked).forEach((oe) => {
          p.key === "ArrowLeft" && (oe.x -= $), p.key === "ArrowRight" && (oe.x += $), p.key === "ArrowUp" && (oe.y -= $), p.key === "ArrowDown" && (oe.y += $);
        }), clearTimeout(it), it = setTimeout(() => {
          it = null, m.record("微调组件位置");
        }, 450);
      } else s === "v" && Te.value ? Te.value.hand = !1 : s === "h" && Te.value ? Te.value.hand = !Te.value.hand : s === "?" && (Q.value = "help");
    }
    return Ue(Q, async (p) => {
      i.embedded || (document.body.style.overflow = p ? "hidden" : ""), p ? (Sn = document.activeElement, await Ct(), (B.value || document).querySelector(
        p === "header" ? ".header-studio.is-embedded button" : ".aw-dialog button,.aw-dialog input,.aw-dialog a"
      )?.focus()) : Sn?.focus?.();
    }), Ue(ye, async (p) => {
      if (!p || (c("ready", {
        save: m.save,
        getProject: m.raw,
        setProject: m.setProject,
        undo: m.undo,
        redo: m.redo,
        applyTemplate: m.applyTemplate,
        notify: m.notify
      }), i.embedded)) return;
      const o = new URLSearchParams(location.search), s = o.get("template");
      if (o.get("headerImport") === "1") {
        try {
          const $ = JSON.parse(sessionStorage.getItem("astra:header-transfer") || "null");
          $?.config && Date.now() - $.createdAt < 36e5 ? Gt(void 0, pl($.config)) : m.notify("Header 设计已过期，请从设计器重新传递");
        } catch {
          m.notify("Header 配置读取失败，可通过导入配置恢复");
        }
        sessionStorage.removeItem("astra:header-transfer"), history.replaceState({}, "", je("/"));
        return;
      }
      s && Tt.some(($) => $.id === s) && (await m.applyTemplate(s), ie.value = "templates", F.value = !0, history.replaceState({}, "", location.pathname + "?panel=templates"));
    }), sl(() => {
      document.addEventListener("keydown", On), window.addEventListener("pointerdown", Tn), i.embedded || (hl(), Ve = xr(async (p) => {
        for (; !ye.value; ) await new Promise((o) => setTimeout(o, 40));
        await m.setProject(p), ee(), m.notify("已接收当前项目与素材，可继续智能创作");
      }, m.notify));
    }), Vn(() => {
      clearTimeout(it), Ve(), document.removeEventListener("keydown", On), window.removeEventListener("pointerdown", Tn), i.embedded || (document.body.style.overflow = ""), yt([...It.values()]);
    }), T({
      save: m.save,
      getProject: m.raw,
      setProject: m.setProject,
      undo: m.undo,
      redo: m.redo,
      applyTemplate: m.applyTemplate,
      notify: m.notify,
      setUiTheme: x,
      uiTheme: O
    }), (p, o) => (r(), u("div", {
      ref_key: "rootEl",
      ref: B,
      class: ae(["astra-workbench", [
        l.embedded ? "is-embedded" : "is-standalone",
        {
          "library-collapsed": !F.value,
          "inspector-collapsed": !q.value,
          "agent-open": se.value,
          "is-readonly": l.readonly
        }
      ]]),
      "data-ui-theme": O.value
    }, [
      n("header", Vr, [
        nn(p.$slots, "brand", {}, () => [
          l.embedded ? (r(), u("button", {
            key: 1,
            type: "button",
            class: "aw-brand",
            "aria-label": "返回",
            onClick: o[0] || (o[0] = (s) => c("exit"))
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
            href: a(je)("/"),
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
          ], 8, $r))
        ]),
        n("div", Mr, [
          nn(p.$slots, "breadcrumb", {}, () => [
            o[90] || (o[90] = n("span", null, "我的工作空间", -1)),
            d(a($t), { size: 12 }),
            o[91] || (o[91] = n("strong", null, "大屏设计器", -1))
          ])
        ]),
        n("div", Sr, [
          H.value.ai ? (r(), u("button", {
            key: 0,
            class: ae(["aw-copilot-launch", { "is-running": Me.value }]),
            "aria-label": "打开大屏设计智能体",
            onClick: ee
          }, [
            d(a(ol), { size: 14 }),
            o[92] || (o[92] = n("span", null, "智能创作", -1))
          ], 2)) : k("", !0),
          H.value.templates ? (r(), u("button", {
            key: 1,
            class: "aw-template-explore",
            onClick: o[1] || (o[1] = (s) => Et("templates"))
          }, [
            d(a(Zn), { size: 13 }),
            o[93] || (o[93] = V("行业模板 ", -1)),
            o[94] || (o[94] = n("i", null, "NEW", -1))
          ])) : k("", !0),
          n("span", jr, [
            o[95] || (o[95] = n("i", null, null, -1)),
            V(h(a(et)), 1)
          ]),
          n("div", Ur, [
            n("button", {
              type: "button",
              class: "aw-secondary aw-theme-trigger",
              title: "切换工作台主题配色",
              "aria-label": "切换工作台主题配色",
              "aria-haspopup": "menu",
              "aria-expanded": y.value,
              onClick: o[2] || (o[2] = fe((s) => y.value = !y.value, ["stop"]))
            }, [
              d(a(Fo), { size: 14 }),
              n("i", {
                class: "aw-theme-swatch-dot",
                style: ge({ background: z.value.swatches[2] })
              }, null, 4),
              n("span", null, h(z.value.name), 1),
              d(a(un), { size: 12 })
            ], 8, Lr),
            y.value ? (r(), u("div", zr, [
              o[96] || (o[96] = n("span", { class: "aw-theme-menu-title" }, "工作台主题配色", -1)),
              (r(!0), u(U, null, J(a(sn), (s) => (r(), u("button", {
                key: s.id,
                type: "button",
                role: "menuitemradio",
                "aria-checked": O.value === s.id,
                class: ae(["aw-theme-option", { active: O.value === s.id }]),
                onClick: ($) => x(s.id)
              }, [
                n("span", Er, [
                  (r(!0), u(U, null, J(s.swatches, ($, oe) => (r(), u("i", {
                    key: oe,
                    style: ge({ background: $ })
                  }, null, 4))), 128))
                ]),
                n("span", Pr, [
                  n("strong", null, h(s.name), 1),
                  n("small", null, h(s.description), 1)
                ]),
                O.value === s.id ? (r(), G(a(qt), {
                  key: 0,
                  size: 13
                })) : k("", !0)
              ], 10, Ir))), 128))
            ])) : k("", !0)
          ]),
          n("button", {
            class: "aw-secondary",
            onClick: Tl
          }, [
            d(a(Kn), { size: 14 }),
            o[97] || (o[97] = V("预览", -1))
          ]),
          H.value.publish ? (r(), u("button", {
            key: 2,
            class: "aw-primary",
            onClick: Dl
          }, [
            d(a(vn), { size: 14 }),
            o[98] || (o[98] = V("发布大屏", -1))
          ])) : k("", !0),
          nn(p.$slots, "toolbar-actions", {
            project: a(N),
            save: a(m).save,
            raw: a(m).raw
          }),
          l.embedded ? k("", !0) : (r(), u("button", {
            key: 3,
            class: "aw-avatar",
            title: a($e) ? kt.value?.user?.name || "登录以同步云端项目" : "本地独立工作空间 · 打开项目管理",
            onClick: o[3] || (o[3] = (s) => a($e) ? Q.value = "publish" : Et("projects"))
          }, h(kt.value?.user?.name?.slice(0, 1) || "A"), 9, Ar))
        ])
      ]),
      n("div", Tr, [
        n("nav", Dr, [
          n("div", null, [
            (r(!0), u(U, null, J(jn.value, (s) => (r(), u("button", {
              key: s.id,
              class: ae({ active: ie.value === s.id }),
              "aria-label": s.name,
              "aria-pressed": ie.value === s.id,
              "aria-expanded": ie.value === s.id && F.value,
              "aria-controls": "aw-library-panel",
              onClick: ($) => Et(s.id, !0)
            }, [
              (r(), G(xe(s.icon), {
                size: 19,
                "stroke-width": 1.6
              })),
              n("span", null, h(s.name), 1)
            ], 10, Nr))), 128))
          ]),
          n("div", null, [
            H.value.headerStudio ? (r(), u("button", {
              key: 0,
              title: "编辑科技 Header",
              "aria-label": "打开 Header 设计器",
              onClick: o[4] || (o[4] = (s) => Gt())
            }, [
              d(a(hn), { size: 18 }),
              o[99] || (o[99] = n("span", null, "Header", -1))
            ])) : k("", !0),
            n("button", {
              "aria-label": "帮助与快捷键",
              onClick: o[5] || (o[5] = (s) => Q.value = "help")
            }, [
              d(a(Vo), { size: 19 }),
              o[100] || (o[100] = n("span", null, "帮助", -1))
            ])
          ])
        ]),
        pe(n("aside", Or, [
          n("div", Hr, [
            n("h2", null, h(jn.value.find((s) => s.id === ie.value)?.name) + h(ie.value === "components" ? "库" : ie.value === "templates" ? "市场" : ie.value === "assets" ? "库" : ""), 1),
            n("span", null, h(ie.value === "components" ? kl.value : ie.value === "layers" ? _t.value : ie.value === "templates" ? a(Tt).length : ie.value === "assets" ? a(Be).length : ""), 1),
            ie.value === "assets" ? (r(), u("button", {
              key: 0,
              title: "上传素材",
              onClick: o[6] || (o[6] = (s) => Kt.value.click())
            }, [
              d(a(Ye), { size: 16 })
            ])) : k("", !0),
            ie.value === "projects" ? (r(), u("button", {
              key: 1,
              title: "新建项目",
              onClick: o[7] || (o[7] = (s) => a(m).applyTemplate("blank"))
            }, [
              d(a(Ye), { size: 16 })
            ])) : k("", !0),
            n("button", {
              class: "aw-library-collapse",
              "aria-label": "收起资源面板",
              title: "收起左侧面板",
              onClick: Oe
            }, [
              d(a(nl), { size: 16 })
            ])
          ]),
          ie.value === "components" ? (r(), u(U, { key: 0 }, [
            o[105] || (o[105] = n("p", { class: "aw-library-subtitle" }, "拖入画布，让想法即刻呈现。", -1)),
            n("div", Rr, [
              d(a(Zo), { size: 14 }),
              pe(n("input", {
                "onUpdate:modelValue": o[8] || (o[8] = (s) => wt.value = s),
                placeholder: "搜索组件…",
                "aria-label": "搜索组件"
              }, null, 512), [
                [Ce, wt.value]
              ]),
              o[101] || (o[101] = n("span", null, "⌕", -1))
            ]),
            n("div", Br, [
              (r(!0), u(U, null, J(wl.value, (s) => (r(), u("button", {
                key: s,
                class: ae({ active: bt.value === s }),
                onClick: ($) => bt.value = s
              }, h(s), 11, qr))), 128))
            ]),
            n("div", Jr, [
              (r(!0), u(U, null, J(Un.value, (s) => (r(), u("button", {
                key: s.type,
                draggable: "true",
                class: "aw-component-card",
                title: s.description,
                onDragstart: ($) => Cl($, s),
                onClick: ($) => en(s.type)
              }, [
                n("div", null, [
                  d(Gs, {
                    type: s.type
                  }, null, 8, ["type"]),
                  o[102] || (o[102] = n("span", { class: "aw-card-add" }, "+", -1))
                ]),
                n("strong", null, h(s.name), 1)
              ], 40, Fr))), 128)),
              Un.value.length ? k("", !0) : (r(), u("div", Gr, [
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
          ], 64)) : ie.value === "templates" ? (r(), u(U, { key: 1 }, [
            o[109] || (o[109] = n("p", { class: "aw-library-subtitle" }, "城市、空间地图与机械孪生。预览后，自由创作。", -1)),
            n("div", Kr, [
              (r(!0), u(U, null, J(a(Tt), (s) => (r(), u("article", {
                key: s.id,
                class: "aw-template-card"
              }, [
                n("button", {
                  class: "aw-template-thumb",
                  "aria-label": "使用模板 " + s.name,
                  style: ge({ "--template-accent": s.color }),
                  onClick: ($) => a(m).applyTemplate(s.id)
                }, [
                  s.id !== "blank" ? (r(), G(hr, {
                    key: 0,
                    template: s
                  }, null, 8, ["template"])) : (r(), G(a(Ye), {
                    key: 1,
                    size: 27,
                    "stroke-width": 1
                  }))
                ], 12, Wr),
                n("div", null, [
                  n("strong", null, h(s.name), 1),
                  n("span", null, [
                    V(h(s.tag) + " ", 1),
                    [
                      "city",
                      "industry",
                      "agriculture",
                      "campus",
                      "regions",
                      "gis",
                      "machine"
                    ].includes(s.id) ? (r(), u("i", Xr, "NEW")) : k("", !0)
                  ]),
                  n("p", null, h(s.description), 1),
                  n("div", Yr, [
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
                      href: a(je)("/templates/" + s.id + "/"),
                      target: "_blank",
                      rel: "noopener"
                    }, [
                      o[107] || (o[107] = V("全屏预览 ", -1)),
                      d(a(We), { size: 10 })
                    ], 8, Zr)) : k("", !0),
                    n("button", {
                      onClick: ($) => a(m).applyTemplate(s.id)
                    }, [
                      o[108] || (o[108] = V("使用模板 ", -1)),
                      d(a(Ye), { size: 10 })
                    ], 8, Qr)
                  ])
                ])
              ]))), 128))
            ]),
            o[110] || (o[110] = n("div", { class: "aw-library-footer" }, "切换模板时，当前项目会自动保存。", -1))
          ], 64)) : ie.value === "layers" ? (r(), u(U, { key: 2 }, [
            o[112] || (o[112] = n("p", { class: "aw-library-subtitle" }, "上方组件位于更高图层；支持拖拽调序，双击重命名。", -1)),
            n("div", _r, [
              (r(!0), u(U, null, J([...a(N).nodes].reverse(), (s) => (r(), u("div", {
                key: s.id,
                draggable: "true",
                class: ae(["aw-layer-row", {
                  active: a(R).includes(s.id),
                  hidden: !s.visible,
                  "is-drag-over": dt.value === s.id && ot.value !== s.id
                }]),
                onDragstart: ($) => ot.value = s.id,
                onDragend: o[13] || (o[13] = ($) => {
                  ot.value = "", dt.value = "";
                }),
                onDragover: fe(($) => dt.value = s.id, ["prevent"]),
                onDragleave: ($) => dt.value === s.id && (dt.value = ""),
                onDrop: fe(($) => Ll(s), ["prevent"])
              }, [
                n("button", {
                  class: "aw-layer-select",
                  onClick: ($) => a(m).select(s, $.shiftKey),
                  onDblclick: fe(($) => Ul(s), ["stop"])
                }, [
                  (r(), G(xe(
                    ["scene", "globe", "model", "map"].includes(s.type) ? a(Dt) : a(Mn).includes(s.type) ? a(wn) : s.type === "header" ? a(hn) : a(_o)
                  ), { size: 14 })),
                  n("span", null, [
                    ut.value === s.id ? pe((r(), u("input", {
                      key: 0,
                      "onUpdate:modelValue": o[10] || (o[10] = ($) => Ut.value = $),
                      class: "aw-layer-rename-input",
                      "aria-label": "重命名图层",
                      maxlength: "60",
                      autofocus: "",
                      onClick: o[11] || (o[11] = fe(() => {
                      }, ["stop"])),
                      onKeydown: [
                        xt(fe(($) => Dn(s), ["prevent"]), ["enter"]),
                        o[12] || (o[12] = xt(fe(($) => ut.value = "", ["stop"]), ["esc"]))
                      ],
                      onBlur: ($) => Dn(s)
                    }, null, 40, nd)), [
                      [Ce, Ut.value]
                    ]) : (r(), u("strong", ld, h(s.name), 1)),
                    n("small", null, h(s.group ? "组合 · " : "") + h(Math.round(s.w)) + " × " + h(Math.round(s.h)), 1)
                  ])
                ], 40, td),
                n("button", {
                  "aria-label": (s.locked ? "解锁" : "锁定") + s.name,
                  onClick: ($) => zn(s)
                }, [
                  (r(), G(xe(s.locked ? a(_n) : a(Do)), { size: 12 }))
                ], 8, od),
                n("button", {
                  "aria-label": (s.visible ? "隐藏" : "显示") + s.name,
                  onClick: ($) => Vl(s)
                }, [
                  (r(), G(xe(s.visible ? a(Kn) : a(Lo)), { size: 13 }))
                ], 8, ad)
              ], 42, ed))), 128)),
              a(N).nodes.length ? k("", !0) : (r(), u("div", id, [...o[111] || (o[111] = [
                V(" 画布还是空的", -1),
                n("br", null, null, -1),
                V("从组件库添加第一个组件吧。 ", -1)
              ])]))
            ]),
            o[113] || (o[113] = n("div", { class: "aw-library-footer" }, "拖拽调整层级 · 双击改名 · ⌘G 组合", -1))
          ], 64)) : ie.value === "assets" ? (r(), u(U, { key: 3 }, [
            o[118] || (o[118] = n("p", { class: "aw-library-subtitle" }, "把你的品牌、场景和想象带进来。", -1)),
            n("button", {
              class: "aw-upload-zone",
              disabled: me.value,
              onClick: o[14] || (o[14] = (s) => Kt.value.click())
            }, [
              d(a(Mt), {
                size: 22,
                "stroke-width": 1.4
              }),
              n("strong", null, h(me.value ? "正在处理素材…" : "上传自定义素材"), 1),
              o[114] || (o[114] = n("span", null, "图片 / 视频 / SVG / GLB / glTF", -1)),
              o[115] || (o[115] = n("small", null, "单个文件最大 50 MB · 本机保存", -1))
            ], 8, sd),
            n("div", rd, [
              (r(!0), u(U, null, J(a(Be), (s) => (r(), u("article", {
                key: s.id
              }, [
                n("button", {
                  class: "aw-asset-thumb",
                  "aria-label": "添加素材 " + s.name,
                  onClick: ($) => a(m).useAsset(s)
                }, [
                  ["image", "svg"].includes(s.type) ? (r(), u("img", {
                    key: 0,
                    src: $l(s),
                    alt: s.name,
                    loading: "lazy"
                  }, null, 8, ud)) : (r(), G(xe(s.type === "model" ? a(Dt) : a(oa)), {
                    key: 1,
                    size: 28,
                    "stroke-width": 1
                  })),
                  o[116] || (o[116] = n("i", null, "+", -1))
                ], 8, dd),
                n("div", null, [
                  n("strong", {
                    title: s.name
                  }, h(s.name), 9, md),
                  n("span", null, h(s.type.toUpperCase()) + " · " + h((s.size / 1024 / 1024).toFixed(1)) + " MB", 1),
                  n("button", {
                    "aria-label": "删除素材 " + s.name,
                    onClick: ($) => a(m).deleteAsset(s)
                  }, [
                    d(a(ft), { size: 11 })
                  ], 8, pd)
                ]),
                ["image", "svg"].includes(s.type) ? (r(), u("button", {
                  key: 0,
                  class: "aw-asset-bg",
                  onClick: ($) => a(N).background.assetId === s.id ? a(m).clearBackgroundImage() : a(m).setBackgroundAsset(s)
                }, h(a(N).background.assetId === s.id ? "清除画布背景" : "设为画布背景"), 9, vd)) : k("", !0)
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
          ], 64)) : ie.value === "projects" ? (r(), u(U, { key: 4 }, [
            o[123] || (o[123] = n("p", { class: "aw-library-subtitle" }, "你的创作，始终在这里。", -1)),
            n("button", {
              class: "aw-new-project",
              onClick: o[16] || (o[16] = (s) => a(m).applyTemplate("blank"))
            }, [
              d(a(Ye), { size: 15 }),
              o[119] || (o[119] = V("新建空白大屏 ", -1))
            ]),
            n("div", yd, [
              (r(!0), u(U, null, J(a(ke), (s) => (r(), u("div", {
                key: s.id,
                class: "aw-project-row-wrap"
              }, [
                n("button", {
                  class: ae({ active: s.id === a(N).id }),
                  onClick: ($) => a(m).setProject(s)
                }, [
                  n("span", null, [
                    d(a(tl), { size: 19 })
                  ]),
                  n("div", null, [
                    n("strong", null, h(s.name), 1),
                    n("small", null, h(s.width) + " × " + h(s.height) + " · " + h(s.nodes.length) + " 个组件", 1),
                    n("time", null, h(new Date(s.updatedAt).toLocaleDateString("zh-CN")), 1)
                  ]),
                  s.id === a(N).id ? (r(), G(a(qt), {
                    key: 0,
                    size: 13
                  })) : k("", !0)
                ], 10, cd),
                n("div", fd, [
                  n("button", {
                    "aria-label": "复制项目 " + s.name,
                    title: "复制项目",
                    onClick: fe(($) => a(m).duplicateProject(s), ["stop"])
                  }, [
                    d(a(Nt), { size: 12 })
                  ], 8, gd),
                  n("button", {
                    class: "danger",
                    "aria-label": "删除项目 " + s.name,
                    title: "删除项目",
                    onClick: fe(($) => a(m).deleteProject(s.id), ["stop"])
                  }, [
                    d(a(ft), { size: 12 })
                  ], 8, bd)
                ])
              ]))), 128))
            ]),
            Xt.value.some((s) => !a(ke).some(($) => $.id === s.id)) ? (r(), u("div", wd, [
              o[120] || (o[120] = n("h3", null, "云端项目", -1)),
              (r(!0), u(U, null, J(Xt.value.filter((s) => !a(ke).some(($) => $.id === s.id)), (s) => (r(), u("button", {
                key: s.id,
                onClick: ($) => xl(s.id)
              }, [
                d(a(Mo), { size: 15 }),
                n("span", null, h(s.name), 1),
                d(a(We), { size: 11 })
              ], 8, kd))), 128))
            ])) : k("", !0),
            n("div", hd, [
              n("button", {
                class: "aw-secondary wide",
                onClick: o[17] || (o[17] = (s) => Wt.value.click())
              }, [
                d(a(Mt), { size: 13 }),
                o[121] || (o[121] = V("导入项目配置 ", -1))
              ]),
              o[122] || (o[122] = n("p", null, "本机草稿保存在当前浏览器。发布后获得跨设备分享链接。", -1))
            ])
          ], 64)) : ie.value === "history" ? (r(), u(U, { key: 5 }, [
            o[128] || (o[128] = n("p", { class: "aw-library-subtitle" }, "每一次尝试，都有回到原点的自由。", -1)),
            n("div", xd, [
              n("div", Cd, [
                pe(n("input", {
                  "onUpdate:modelValue": o[18] || (o[18] = (s) => jt.value = s),
                  class: "aw-snapshot-input",
                  "aria-label": "快照备注名称",
                  placeholder: "快照备注名（可选）",
                  maxlength: "60",
                  onKeydown: xt(fe(Pt, ["prevent"]), ["enter"])
                }, null, 40, Vd), [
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
                disabled: me.value || !a($e),
                title: a($e) ? "保存云端版本" : "纯前端本地模式未连接云端后端",
                onClick: Il
              }, [
                d(a($o), { size: 13 }),
                V(h(a($e) ? "保存云端版本" : "保存云端版本（需后端）"), 1)
              ], 8, $d)
            ]),
            n("div", Md, [
              (r(!0), u(U, null, J([...a(he), ...zt.value], (s) => (r(), u("div", {
                key: s.id
              }, [
                o[126] || (o[126] = n("span", { class: "aw-version-dot" }, null, -1)),
                n("div", null, [
                  s.project && mt.value === s.id ? pe((r(), u("input", {
                    key: 0,
                    "onUpdate:modelValue": o[19] || (o[19] = ($) => Lt.value = $),
                    class: "aw-layer-rename-input",
                    "aria-label": "重命名快照",
                    maxlength: "60",
                    autofocus: "",
                    onKeydown: [
                      xt(fe(($) => Nn(s), ["prevent"]), ["enter"]),
                      o[20] || (o[20] = xt(fe(($) => mt.value = "", ["stop"]), ["esc"]))
                    ],
                    onBlur: ($) => Nn(s)
                  }, null, 40, Sd)), [
                    [Ce, Lt.value]
                  ]) : (r(), u("strong", jd, h(s.name), 1)),
                  n("small", null, h(s.project ? "本机快照" : "云端版本") + " · " + h(new Date(s.createdAt || s.created_at).toLocaleString("zh-CN", {
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit"
                  })), 1),
                  n("div", Ud, [
                    n("button", {
                      onClick: ($) => s.project ? a(m).restoreSnapshot(s) : El(s)
                    }, [
                      o[125] || (o[125] = V(" 恢复此版本 ", -1)),
                      d(a(pn), { size: 11 })
                    ], 8, Ld),
                    s.project ? (r(), u("button", {
                      key: 0,
                      "aria-label": "重命名快照 " + s.name,
                      title: "重命名快照",
                      onClick: ($) => zl(s)
                    }, [
                      d(a(Ko), { size: 11 })
                    ], 8, zd)) : k("", !0),
                    s.project ? (r(), u("button", {
                      key: 1,
                      class: "danger",
                      "aria-label": "删除快照 " + s.name,
                      title: "删除快照",
                      onClick: ($) => a(m).deleteSnapshot(s.id)
                    }, [
                      d(a(ft), { size: 11 })
                    ], 8, Id)) : k("", !0)
                  ])
                ])
              ]))), 128)),
              !a(he).length && !zt.value.length ? (r(), u("div", Ed, [...o[127] || (o[127] = [
                V(" 还没有历史快照", -1),
                n("br", null, null, -1),
                V("在重要修改前，保存一个版本。 ", -1)
              ])])) : k("", !0)
            ]),
            o[129] || (o[129] = n("div", { class: "aw-library-footer" }, "恢复后仍可撤销。发布会自动保存云端版本。", -1))
          ], 64)) : k("", !0)
        ], 512), [
          [Rn, F.value]
        ]),
        n("main", Pd, [
          n("div", Ad, [
            n("div", null, [
              d(a(Xn), { size: 15 }),
              pe(n("input", {
                "onUpdate:modelValue": o[21] || (o[21] = (s) => a(N).name = s),
                "aria-label": "大屏名称",
                maxlength: "80",
                onChange: o[22] || (o[22] = (s) => a(m).record())
              }, null, 544), [
                [Ce, a(N).name]
              ]),
              n("div", Td, [
                n("button", {
                  class: "aw-document-tag-btn",
                  "aria-label": "大屏文档菜单",
                  "aria-haspopup": "menu",
                  "aria-expanded": De.value,
                  onClick: o[23] || (o[23] = fe((s) => De.value = !De.value, ["stop"]))
                }, [
                  o[130] || (o[130] = V(" 大屏 ", -1)),
                  d(a(un), { size: 12 })
                ], 8, Dd),
                De.value ? (r(), u("div", Nd, [
                  n("button", {
                    onClick: o[24] || (o[24] = (s) => {
                      a(m).duplicateProject(a(N)), De.value = !1;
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
                    d(a(Yo), { size: 13 }),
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
                    d(a(Wn), { size: 13 }),
                    o[134] || (o[134] = V("导出 JSON 配置 ", -1))
                  ]),
                  n("button", {
                    disabled: me.value,
                    onClick: o[28] || (o[28] = (s) => {
                      En(), De.value = !1;
                    })
                  }, [
                    d(a(kn), { size: 13 }),
                    o[135] || (o[135] = V("打包项目与素材 ", -1))
                  ], 8, Od)
                ])) : k("", !0)
              ])
            ]),
            n("div", null, [
              n("div", Hd, [
                n("button", {
                  "aria-label": "切换左侧面板",
                  title: F.value ? "收起左侧面板" : "展开左侧面板",
                  "aria-expanded": F.value,
                  "aria-controls": "aw-library-panel",
                  onClick: Oe
                }, [
                  d(a(nl), { size: 16 })
                ], 8, Rd),
                n("button", {
                  "aria-label": re.value ? "退出专注模式" : "专注画布",
                  title: re.value ? "恢复面板布局" : "同时收起左右面板",
                  "aria-pressed": re.value,
                  onClick: Ze
                }, [
                  (r(), G(xe(re.value ? a(Ho) : a(el)), { size: 15 }))
                ], 8, Bd),
                n("button", {
                  "aria-label": "切换右侧面板",
                  title: q.value ? "收起右侧面板" : "展开右侧面板",
                  "aria-expanded": q.value,
                  "aria-controls": A.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
                  onClick: ve
                }, [
                  d(a(Go), { size: 16 })
                ], 8, qd)
              ]),
              n("button", {
                "aria-label": "撤销",
                title: "撤销 ⌘Z",
                disabled: !a(w),
                onClick: o[29] || (o[29] = (...s) => a(m).undo && a(m).undo(...s))
              }, [
                d(a(na), { size: 15 })
              ], 8, Jd),
              n("button", {
                "aria-label": "重做",
                title: "重做 ⌘⇧Z",
                disabled: !a(j),
                onClick: o[30] || (o[30] = (...s) => a(m).redo && a(m).redo(...s))
              }, [
                d(a(Wo), { size: 15 })
              ], 8, Fd),
              o[140] || (o[140] = n("i", null, null, -1)),
              H.value.export ? (r(), u("div", Gd, [
                n("button", {
                  title: "导入导出与更多操作",
                  "aria-label": "导入导出菜单",
                  onClick: o[31] || (o[31] = (s) => tt.value = !tt.value)
                }, [
                  d(a(Uo), { size: 18 })
                ]),
                tt.value ? (r(), u("div", Kd, [
                  n("button", {
                    onClick: o[32] || (o[32] = (s) => {
                      Wt.value.click(), tt.value = !1;
                    })
                  }, [
                    d(a(Mt), { size: 13 }),
                    o[136] || (o[136] = V("导入项目配置", -1))
                  ]),
                  n("button", { onClick: In }, [
                    d(a(Wn), { size: 13 }),
                    o[137] || (o[137] = V("导出 JSON 配置", -1))
                  ]),
                  n("button", {
                    disabled: me.value,
                    onClick: En
                  }, [
                    d(a(kn), { size: 13 }),
                    o[138] || (o[138] = V("打包项目与素材", -1))
                  ], 8, Wd),
                  l.embedded ? k("", !0) : (r(), u("a", {
                    key: 0,
                    href: a(je)("/city/"),
                    target: "_blank"
                  }, [
                    d(a(mn), { size: 13 }),
                    o[139] || (o[139] = V("查看原智慧城市大屏", -1))
                  ], 8, Xd))
                ])) : k("", !0)
              ])) : k("", !0)
            ])
          ]),
          n("div", Yd, [
            n("div", null, [
              n("button", {
                class: ae({ active: !Te.value?.hand }),
                "aria-label": "选择工具",
                title: "选择 V",
                onClick: o[33] || (o[33] = (s) => Te.value.hand = !1)
              }, [
                d(a(Ro), { size: 16 })
              ], 2),
              n("button", {
                class: ae({ active: Te.value?.hand }),
                "aria-label": "平移工具",
                title: "平移 H / Space",
                onClick: o[34] || (o[34] = (s) => Te.value.hand = !Te.value.hand)
              }, [
                d(a(Eo), { size: 16 })
              ], 2),
              o[144] || (o[144] = n("i", null, null, -1)),
              n("button", {
                class: ae({ active: a(N).grid }),
                "aria-pressed": a(N).grid,
                title: a(N).grid ? "隐藏智能网格" : "显示智能网格",
                "aria-label": "显示智能网格",
                onClick: o[35] || (o[35] = (s) => {
                  a(N).grid = !a(N).grid, a(m).record();
                })
              }, [
                d(a(zo), { size: 16 })
              ], 10, Zd),
              n("button", {
                class: ae({ active: a(N).snap }),
                "aria-pressed": a(N).snap,
                title: a(N).snap ? "关闭自动吸附对齐" : "开启自动吸附对齐",
                "aria-label": "自动吸附对齐",
                onClick: o[36] || (o[36] = (s) => {
                  a(N).snap = !a(N).snap, a(m).record();
                })
              }, [
                d(a(Oo), { size: 16 })
              ], 10, Qd),
              o[145] || (o[145] = n("i", null, null, -1)),
              n("div", _d, [
                n("button", {
                  disabled: !a(W).length,
                  title: "对齐与排列",
                  "aria-label": "对齐与排列",
                  "aria-haspopup": "menu",
                  "aria-expanded": Ge.value,
                  onClick: o[37] || (o[37] = (s) => Ge.value = !Ge.value)
                }, [
                  d(a(Fn), { size: 16 }),
                  d(a(un), { size: 10 })
                ], 8, eu),
                Ge.value ? (r(), u("div", tu, [
                  o[143] || (o[143] = n("span", null, "对齐组件", -1)),
                  n("div", null, [
                    (r(!0), u(U, null, J([
                      ["left", "左对齐", a(Fn)],
                      ["center", "水平居中", a(vo)],
                      ["right", "右对齐", a(co)],
                      ["top", "顶部对齐", a(fo)],
                      ["middle", "垂直居中", a(go)],
                      ["bottom", "底部对齐", a(yo)]
                    ], ([s, $, oe]) => (r(), u("button", {
                      key: s,
                      "aria-label": $,
                      title: $,
                      onClick: (Ke) => {
                        a(m).align(s), Ge.value = !1;
                      }
                    }, [
                      (r(), G(xe(oe), { size: 16 }))
                    ], 8, nu))), 128))
                  ]),
                  n("button", {
                    onClick: o[38] || (o[38] = (s) => {
                      a(m).distribute("x"), Ge.value = !1;
                    })
                  }, [
                    d(a(Bo), { size: 14 }),
                    o[141] || (o[141] = V("水平等间距", -1))
                  ]),
                  n("button", {
                    onClick: o[39] || (o[39] = (s) => {
                      a(m).distribute("y"), Ge.value = !1;
                    })
                  }, [
                    d(a(qo), { size: 14 }),
                    o[142] || (o[142] = V("垂直等间距 ", -1))
                  ])
                ])) : k("", !0)
              ]),
              n("button", {
                disabled: a(W).length < 2,
                title: "组合 ⌘G",
                "aria-label": "组合所选组件",
                onClick: o[40] || (o[40] = (...s) => a(m).group && a(m).group(...s))
              }, [
                d(a(Io), { size: 16 })
              ], 8, lu),
              n("button", {
                disabled: !a(W).some((s) => s.group),
                title: "取消组合 ⌘⇧G",
                "aria-label": "取消组合",
                onClick: o[41] || (o[41] = (...s) => a(m).ungroup && a(m).ungroup(...s))
              }, [
                d(a(la), { size: 16 })
              ], 8, ou),
              o[146] || (o[146] = n("i", null, null, -1)),
              n("button", {
                disabled: !a(W).length,
                title: "上移一层",
                "aria-label": "上移一层",
                onClick: o[42] || (o[42] = (s) => a(m).reorder("up"))
              }, [
                d(a(ho), { size: 15 })
              ], 8, au),
              n("button", {
                disabled: !a(W).length,
                title: "下移一层",
                "aria-label": "下移一层",
                onClick: o[43] || (o[43] = (s) => a(m).reorder("down"))
              }, [
                d(a(wo), { size: 15 })
              ], 8, iu),
              n("button", {
                disabled: !a(W).length,
                title: "置顶",
                "aria-label": "置顶",
                onClick: o[44] || (o[44] = (s) => a(m).reorder("front"))
              }, [
                d(a(ko), { size: 15 })
              ], 8, su),
              n("button", {
                disabled: !a(W).length,
                title: "置底",
                "aria-label": "置底",
                onClick: o[45] || (o[45] = (s) => a(m).reorder("back"))
              }, [
                d(a(bo), { size: 15 })
              ], 8, ru),
              n("button", {
                disabled: !a(W).length,
                title: "复制 ⌘D",
                "aria-label": "复制组件",
                onClick: o[46] || (o[46] = (...s) => a(m).duplicate && a(m).duplicate(...s))
              }, [
                d(a(Nt), { size: 15 })
              ], 8, du),
              n("button", {
                disabled: !a(W).length,
                title: "删除 Delete",
                "aria-label": "删除组件",
                onClick: o[47] || (o[47] = (...s) => a(m).remove && a(m).remove(...s))
              }, [
                d(a(ft), { size: 15 })
              ], 8, uu)
            ]),
            n("div", null, [
              _.value ? (r(), u("div", mu, [
                d(a(ol), { size: 12 }),
                n("span", null, h(Z.value ? "智能草稿 · 未应用" : "查看原稿"), 1),
                n("button", {
                  onClick: o[48] || (o[48] = (s) => Z.value = !Z.value)
                }, h(Z.value ? "对比原稿" : "预览草稿"), 1)
              ])) : k("", !0),
              H.value.codeEditor && Ae.value && !_.value ? (r(), u("button", {
                key: 1,
                class: "aw-code-edit-launch",
                "aria-label": "打开前端代码工作区",
                onClick: o[49] || (o[49] = (s) => Re())
              }, [
                d(a(So), { size: 13 }),
                o[147] || (o[147] = V("代码", -1))
              ])) : k("", !0),
              D.value && !_.value ? (r(), u("button", {
                key: 2,
                class: "aw-scene-edit-launch",
                "aria-label": "进入当前 3D 场景编辑",
                onClick: o[50] || (o[50] = (s) => le())
              }, [
                d(a(Dt), { size: 14 }),
                o[148] || (o[148] = V("场景编辑", -1))
              ])) : k("", !0),
              n("span", null, h(a(W).length ? a(W).length + " 个已选" : _t.value + " 个组件"), 1),
              n("button", {
                title: a(ne) ? "暂停动效" : "播放动效",
                "aria-label": a(ne) ? "暂停动效" : "播放动效",
                onClick: o[51] || (o[51] = (s) => ne.value = !a(ne))
              }, [
                (r(), G(xe(a(ne) ? a(ll) : a(Jt)), { size: 14 }))
              ], 8, pu),
              n("button", {
                title: de.value ? "收起配置面板" : "展开配置面板",
                "aria-label": "切换配置面板",
                "aria-expanded": de.value,
                "aria-controls": "aw-property-panel",
                onClick: ze
              }, [
                d(a(Qo), { size: 16 })
              ], 8, vu)
            ])
          ]),
          a(ye) ? (r(), G(ba, {
            key: 0,
            ref_key: "editor",
            ref: Te,
            project: _.value && Z.value ? _.value : a(N),
            readonly: l.readonly || !!_.value && Z.value,
            "selected-ids": _.value && Z.value ? [] : a(R),
            playing: a(ne) && !Q.value,
            assets: a(ue),
            onSelect: a(m).select,
            onSelection: o[52] || (o[52] = (s) => R.value = s),
            onRecord: a(m).record,
            onTransactionStart: a(m).beginTransaction,
            onTransactionEnd: a(m).commitTransaction,
            onTransactionCancel: a(m).cancelTransaction,
            onContextMenu: jl,
            onAdd: en
          }, null, 8, ["project", "readonly", "selected-ids", "playing", "assets", "onSelect", "onRecord", "onTransactionStart", "onTransactionEnd", "onTransactionCancel"])) : (r(), u("div", yu, [
            d(a(Qn), {
              size: 24,
              class: "spin"
            }),
            o[149] || (o[149] = V("正在恢复你的工作空间 ", -1))
          ])),
          n("button", {
            class: "aw-panel-handle aw-panel-handle-left",
            "aria-label": F.value ? "收起左侧面板" : "展开左侧面板",
            title: F.value ? "收起左侧面板" : "展开左侧面板",
            "aria-expanded": F.value,
            "aria-controls": "aw-library-panel",
            onClick: Oe
          }, [
            (r(), G(xe(F.value ? a(Gn) : a($t)), { size: 14 }))
          ], 8, cu),
          n("button", {
            class: "aw-panel-handle aw-panel-handle-right",
            "aria-label": q.value ? "收起右侧面板" : "展开右侧面板",
            title: q.value ? "收起右侧面板" : "展开右侧面板",
            "aria-expanded": q.value,
            "aria-controls": A.value === "agent" ? "aw-agent-panel" : "aw-property-panel",
            onClick: ve
          }, [
            (r(), G(xe(q.value ? a($t) : a(Gn)), { size: 14 })),
            Me.value && !q.value ? (r(), u("i", gu)) : k("", !0)
          ], 8, fu),
          n("footer", bu, [
            n("span", null, [
              o[150] || (o[150] = n("i", null, null, -1)),
              V(h(a($e) ? "云端联调模式" : "纯前端本地模式") + " ", 1),
              n("b", null, h(Ln.value > 0 ? "已接入 " + Ln.value + " 个动态数据源" : "本地演示数据"), 1)
            ]),
            n("span", null, [
              o[152] || (o[152] = V("WebGL / SVG / ECharts ", -1)),
              n("button", {
                onClick: o[53] || (o[53] = (s) => Q.value = "help")
              }, [
                d(a(Yn), { size: 12 }),
                o[151] || (o[151] = V("快捷键", -1))
              ])
            ])
          ])
        ]),
        Le.value ? pe((r(), G(Ls, {
          key: 0,
          onCodeEdit: o[54] || (o[54] = (s) => Re(a(Y))),
          onHeaderEdit: o[55] || (o[55] = (s) => Gt(a(Y))),
          onSceneEdit: o[56] || (o[56] = (s) => le(a(Y))),
          onClearBg: a(m).clearBackgroundImage,
          id: "aw-property-panel",
          "aria-label": "配置面板",
          project: a(N),
          node: a(Y),
          selected: a(W),
          count: a(W).length,
          onRecord: a(m).record,
          onNotify: a(m).notify,
          onAssets: o[57] || (o[57] = (s) => Et("assets")),
          onClose: te
        }, null, 8, ["onClearBg", "project", "node", "selected", "count", "onRecord", "onNotify"])), [
          [Rn, de.value]
        ]) : k("", !0),
        H.value.ai && we.value ? (r(), G(a(P), {
          key: 1,
          id: "aw-agent-panel",
          visible: se.value,
          project: a(N),
          revision: a(L),
          "selected-ids": a(R),
          "apply-design": Qe,
          "undo-design": be,
          onClose: te,
          onDraft: lt,
          onBusy: o[58] || (o[58] = (s) => Me.value = s),
          onNotify: a(m).notify
        }, null, 8, ["visible", "project", "revision", "selected-ids", "onNotify"])) : k("", !0),
        F.value || q.value ? (r(), u("button", {
          key: 2,
          class: "aw-panel-backdrop",
          "aria-label": "收起面板并返回画布",
          onClick: o[59] || (o[59] = (s) => {
            F.value = !1, q.value = !1;
          })
        })) : k("", !0)
      ]),
      n("input", {
        ref_key: "fileInput",
        ref: Kt,
        type: "file",
        multiple: "",
        accept: ".glb,.gltf,.svg,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm",
        hidden: "",
        onChange: Ml
      }, null, 544),
      n("input", {
        ref_key: "jsonInput",
        ref: Wt,
        type: "file",
        accept: ".json,.zip",
        hidden: "",
        onChange: Sl
      }, null, 544),
      d(Ol, { name: "aw-toast" }, {
        default: yn(() => [
          a(rt) && Q.value !== "scene" && Q.value !== "header" ? (r(), u("div", wu, [
            d(a(xo), { size: 16 }),
            V(h(a(rt)), 1)
          ])) : k("", !0)
        ]),
        _: 1
      }),
      Q.value === "header" && Pe.value ? (r(), G(a(Se), {
        key: 0,
        embedded: "",
        "initial-config": Pe.value,
        "target-name": Ft.value?.name,
        applying: He.value,
        onApply: bl,
        onCancel: o[60] || (o[60] = (s) => Q.value = null)
      }, {
        preview: yn(({ config: s, playing: $ }) => [
          d(Bn, {
            project: gl(s),
            playing: $,
            assets: a(ue),
            mode: "contain"
          }, null, 8, ["project", "playing", "assets"])
        ]),
        _: 1
      }, 8, ["initial-config", "target-name", "applying"])) : k("", !0),
      Q.value === "code" && Fe.value ? (r(), G(a(_e), {
        key: 1,
        node: Fe.value,
        theme: Qt.value,
        assets: a(ue),
        onApply: f,
        onCancel: o[61] || (o[61] = (s) => Q.value = null)
      }, null, 8, ["node", "theme", "assets"])) : k("", !0),
      Q.value === "scene" && X.value ? (r(), G(a(e), {
        key: 2,
        node: X.value,
        theme: Qt.value,
        assets: a(ue),
        "model-assets": a(Be),
        "upload-models": a(m).addAssets,
        "include-asset": a(m).includeAsset,
        onApply: gt,
        onCancel: o[62] || (o[62] = (s) => Q.value = null)
      }, null, 8, ["node", "theme", "assets", "model-assets", "upload-models", "include-asset"])) : k("", !0),
      Q.value === "preview" ? (r(), u("div", {
        key: 3,
        class: "aw-modal-backdrop preview-backdrop",
        onClick: o[68] || (o[68] = fe((s) => Q.value = null, ["self"]))
      }, [
        n("section", ku, [
          n("header", null, [
            n("div", null, [
              o[153] || (o[153] = n("span", { class: "aw-live-dot" }, null, -1)),
              n("strong", null, h(a(N).name), 1),
              o[154] || (o[154] = n("span", null, "实时预览 · 点击组件体验交互联动", -1))
            ]),
            n("div", null, [
              pe(n("select", {
                "onUpdate:modelValue": o[63] || (o[63] = (s) => a(N).fit = s),
                "aria-label": "预览适配方式"
              }, [...o[155] || (o[155] = [
                n("option", { value: "contain" }, "等比适应", -1),
                n("option", { value: "cover" }, "全屏铺满", -1),
                n("option", { value: "width" }, "宽度适应", -1),
                n("option", { value: "stretch" }, "拉伸填满", -1)
              ])], 512), [
                [Hl, a(N).fit]
              ]),
              l.embedded ? k("", !0) : (r(), u("button", {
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
                d(a(el), { size: 16 })
              ]),
              n("button", {
                "aria-label": "关闭预览",
                onClick: o[65] || (o[65] = (s) => Q.value = null)
              }, [
                d(a(Bt), { size: 19 })
              ])
            ])
          ]),
          d(Bn, {
            project: a(N),
            playing: a(ne),
            assets: a(ue),
            request: a(b).request,
            "transform-response": a(b).transformResponse,
            "asset-base-url": a(b).assetBaseUrl,
            onWidgetAction: o[66] || (o[66] = (s) => c("widget-action", s))
          }, null, 8, ["project", "playing", "assets", "request", "transform-response", "asset-base-url"]),
          n("footer", null, [
            o[156] || (o[156] = n("span", null, "真实场景交互 · 配置即所见", -1)),
            n("button", {
              onClick: o[67] || (o[67] = (s) => ne.value = !a(ne))
            }, [
              (r(), G(xe(a(ne) ? a(ll) : a(Jt)), { size: 14 })),
              V(h(a(ne) ? "暂停动效" : "播放动效"), 1)
            ])
          ])
        ])
      ])) : k("", !0),
      Q.value === "publish" ? (r(), u("div", {
        key: 4,
        class: "aw-modal-backdrop",
        onClick: o[71] || (o[71] = fe((s) => !me.value && (Q.value = null), ["self"]))
      }, [
        n("section", hu, [
          n("header", null, [
            n("div", null, [
              d(a(vn), { size: 17 }),
              o[157] || (o[157] = n("strong", null, "让你的设计，被看见。", -1))
            ]),
            n("button", {
              "aria-label": "关闭发布",
              disabled: me.value,
              onClick: o[69] || (o[69] = (s) => Q.value = null)
            }, [
              d(a(Bt), { size: 18 })
            ], 8, xu)
          ]),
          n("div", Cu, [
            n("div", Vu, [
              n("span", null, [
                d(a(tl), {
                  size: 24,
                  "stroke-width": 1.3
                })
              ]),
              n("div", null, [
                n("strong", null, h(a(N).name), 1),
                n("small", null, h(a(N).width) + " × " + h(a(N).height) + " · " + h(_t.value) + " 个组件", 1)
              ]),
              o[158] || (o[158] = n("i", null, "READY", -1))
            ]),
            pt.value ? (r(), u(U, { key: 1 }, [
              n("div", Eu, [
                d(a(vl), {
                  size: 30,
                  "stroke-width": 1.3
                }),
                o[163] || (o[163] = n("h3", null, "已经准备好，与你的观众见面。", -1)),
                o[164] || (o[164] = n("p", null, "大屏已发布，访问权限已在服务端生效。", -1))
              ]),
              n("label", Pu, [
                n("input", {
                  value: pt.value,
                  "aria-label": "大屏分享链接",
                  readonly: ""
                }, null, 8, Au),
                n("button", { onClick: Al }, [
                  d(a(Nt), { size: 15 })
                ])
              ]),
              nt.value === "token" ? (r(), u("p", Tu, " 该链接含访问令牌，请仅分享给需要查看的人。重新发布将更新令牌。 ")) : k("", !0),
              n("a", {
                href: pt.value,
                class: "aw-primary wide",
                target: "_blank",
                rel: "noopener"
              }, [
                o[165] || (o[165] = V("打开已发布大屏 ", -1)),
                d(a(We), { size: 14 })
              ], 8, Du)
            ], 64)) : (r(), u(U, { key: 0 }, [
              o[162] || (o[162] = n("p", { class: "aw-publish-label" }, "选择访问方式", -1)),
              n("div", $u, [
                (r(!0), u(U, null, J([
                  { id: "public", name: "公开分享", icon: a(jo), description: "持有链接即可查看" },
                  {
                    id: "password",
                    name: "密码查看",
                    icon: a(_n),
                    description: "输入正确密码后查看"
                  },
                  {
                    id: "token",
                    name: "Token 验证",
                    icon: a(ea),
                    description: "使用独立访问令牌"
                  }
                ], (s) => (r(), u("button", {
                  class: ae({ active: nt.value === s.id }),
                  onClick: ($) => nt.value = s.id
                }, [
                  (r(), G(xe(s.icon), { size: 18 })),
                  n("strong", null, h(s.name), 1),
                  n("span", null, h(s.description), 1),
                  nt.value === s.id ? (r(), G(a(qt), {
                    key: 0,
                    size: 13
                  })) : k("", !0)
                ], 10, Mu))), 256))
              ]),
              nt.value === "password" ? (r(), u("label", Su, [
                o[159] || (o[159] = V("查看密码", -1)),
                pe(n("input", {
                  "onUpdate:modelValue": o[70] || (o[70] = (s) => ht.value = s),
                  type: "password",
                  minlength: "6",
                  autocomplete: "new-password",
                  placeholder: "设置至少 6 位密码",
                  "aria-label": "大屏查看密码"
                }, null, 512), [
                  [Ce, ht.value]
                ])
              ])) : k("", !0),
              n("div", ju, [
                d(a(pn), { size: 15 }),
                o[160] || (o[160] = n("p", null, "发布时自动保存云端快照，可在历史中恢复。上传素材会同步到你的账号。", -1))
              ]),
              vt.value ? k("", !0) : (r(), u("div", Uu, [
                d(a(No), { size: 16 }),
                n("div", null, [
                  n("strong", null, h(a(Jn) ? "当前为静态托管本机模式" : a($e) ? "登录后发布并同步到云端" : "当前为纯前端本地独立运行模式"), 1),
                  n("p", null, h(a(Jn) ? "可编辑、预览和导出项目；云端保存、SQL 与受保护分享需要连接独立后端服务。" : a($e) ? "编辑与本机保存无需登录。" : "编辑、本地预览、IndexedDB 自动保存、快照与 JSON/ZIP 导出均可离线使用；如需云端发布，请在 .env.local 设置 VITE_ENABLE_BACKEND=true 并启动 big-screen-astra-pro-server。"), 1),
                  a($e) ? (r(), u("a", {
                    key: 0,
                    href: kt.value?.signInUrl || "/signin-with-chatgpt?return_to=%2F",
                    target: "_top"
                  }, [
                    o[161] || (o[161] = V("使用 ChatGPT 登录 ", -1)),
                    d(a(We), { size: 13 })
                  ], 8, Lu)) : k("", !0)
                ])
              ])),
              at.value ? (r(), u("p", zu, h(at.value), 1)) : k("", !0),
              n("button", {
                class: "aw-primary wide publish-action",
                disabled: me.value || !vt.value,
                onClick: Pl
              }, [
                (r(), G(xe(me.value ? a(Qn) : a(vn)), {
                  class: ae({ spin: me.value }),
                  size: 15
                }, null, 8, ["class"])),
                V(h(me.value ? "正在同步素材并发布…" : "发布这个大屏"), 1)
              ], 8, Iu)
            ], 64))
          ])
        ])
      ])) : k("", !0),
      Q.value === "help" ? (r(), u("div", {
        key: 5,
        class: "aw-modal-backdrop",
        onClick: o[73] || (o[73] = fe((s) => Q.value = null, ["self"]))
      }, [
        n("section", Nu, [
          n("header", null, [
            n("div", null, [
              d(a(Yn), { size: 18 }),
              o[166] || (o[166] = n("strong", null, "让灵感，少一些等待。", -1))
            ]),
            n("button", {
              "aria-label": "关闭帮助",
              onClick: o[72] || (o[72] = (s) => Q.value = null)
            }, [
              d(a(Bt), { size: 18 })
            ])
          ]),
          n("div", null, [
            o[172] || (o[172] = n("p", null, "拖入组件 → 配置样式与数据 → 实时预览 → 发布分享", -1)),
            n("dl", null, [
              (r(), u(U, null, J([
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
              ], ([s, $]) => (r(), u(U, null, [
                n("dt", null, h(s), 1),
                n("dd", null, h($), 1)
              ], 64))), 64))
            ]),
            o[173] || (o[173] = n("p", null, "Windows / Linux 使用 Ctrl 替代 ⌘。所有演示数据均可替换为真实数据源。", -1)),
            n("div", Ou, [
              n("a", {
                href: a(je)("/header-studio/"),
                target: "_blank"
              }, [
                o[167] || (o[167] = V("Header Studio ", -1)),
                d(a(We), { size: 12 })
              ], 8, Hu),
              n("a", {
                href: a(je)("/city/"),
                target: "_blank"
              }, [
                o[168] || (o[168] = V("城市大屏 ", -1)),
                d(a(We), { size: 12 })
              ], 8, Ru),
              n("a", {
                href: a(je)("/demo01/"),
                target: "_blank"
              }, [
                o[169] || (o[169] = V("农业 ", -1)),
                d(a(We), { size: 12 })
              ], 8, Bu),
              n("a", {
                href: a(je)("/demo02/"),
                target: "_blank"
              }, [
                o[170] || (o[170] = V("工业 ", -1)),
                d(a(We), { size: 12 })
              ], 8, qu),
              n("a", {
                href: a(je)("/demo03/"),
                target: "_blank"
              }, [
                o[171] || (o[171] = V("园区 ", -1)),
                d(a(We), { size: 12 })
              ], 8, Ju)
            ])
          ])
        ])
      ])) : k("", !0),
      ce.value ? (r(), u("div", {
        key: 6,
        class: "aw-context-menu",
        role: "menu",
        "aria-label": "画布快捷菜单",
        style: ge({ left: ce.value.x + "px", top: ce.value.y + "px" })
      }, [
        a(W).length ? (r(), u(U, { key: 0 }, [
          n("button", {
            onClick: o[74] || (o[74] = (s) => {
              a(m).duplicate(), ce.value = null;
            })
          }, [...o[174] || (o[174] = [
            n("span", null, "复制组件", -1),
            n("small", null, "⌘D", -1)
          ])]),
          n("button", {
            onClick: o[75] || (o[75] = (s) => {
              a(m).reorder("up"), ce.value = null;
            })
          }, [...o[175] || (o[175] = [
            n("span", null, "上移一层", -1)
          ])]),
          n("button", {
            onClick: o[76] || (o[76] = (s) => {
              a(m).reorder("down"), ce.value = null;
            })
          }, [...o[176] || (o[176] = [
            n("span", null, "下移一层", -1)
          ])]),
          n("button", {
            onClick: o[77] || (o[77] = (s) => {
              a(m).reorder("front"), ce.value = null;
            })
          }, [...o[177] || (o[177] = [
            n("span", null, "置于顶层", -1)
          ])]),
          n("button", {
            onClick: o[78] || (o[78] = (s) => {
              a(m).reorder("back"), ce.value = null;
            })
          }, [...o[178] || (o[178] = [
            n("span", null, "置于底层", -1)
          ])]),
          o[182] || (o[182] = n("i", null, null, -1)),
          a(W).length >= 2 ? (r(), u("button", {
            key: 0,
            onClick: o[79] || (o[79] = (s) => {
              a(m).group(), ce.value = null;
            })
          }, [...o[179] || (o[179] = [
            n("span", null, "组合组件", -1),
            n("small", null, "⌘G", -1)
          ])])) : k("", !0),
          a(W).some((s) => s.group) ? (r(), u("button", {
            key: 1,
            onClick: o[80] || (o[80] = (s) => {
              a(m).ungroup(), ce.value = null;
            })
          }, [...o[180] || (o[180] = [
            n("span", null, "取消组合", -1),
            n("small", null, "⌘⇧G", -1)
          ])])) : k("", !0),
          a(Y) ? (r(), u("button", {
            key: 2,
            onClick: o[81] || (o[81] = (s) => {
              zn(a(Y)), ce.value = null;
            })
          }, [
            n("span", null, h(a(Y).locked ? "解锁组件" : "锁定组件"), 1)
          ])) : k("", !0),
          n("button", {
            class: "danger",
            onClick: o[82] || (o[82] = (s) => {
              a(m).remove(), ce.value = null;
            })
          }, [...o[181] || (o[181] = [
            n("span", null, "删除组件", -1),
            n("small", null, "Del", -1)
          ])])
        ], 64)) : (r(), u(U, { key: 1 }, [
          n("button", {
            onClick: o[83] || (o[83] = (s) => {
              tn(), ce.value = null;
            })
          }, [...o[183] || (o[183] = [
            n("span", null, "新窗口全屏运行", -1)
          ])]),
          n("button", {
            onClick: o[84] || (o[84] = (s) => {
              Pt(), ce.value = null;
            })
          }, [...o[184] || (o[184] = [
            n("span", null, "保存设计快照", -1)
          ])]),
          n("button", {
            onClick: o[85] || (o[85] = (s) => {
              R.value = a(N).nodes.filter(($) => !$.locked && $.visible).map(($) => $.id), ce.value = null;
            })
          }, [...o[185] || (o[185] = [
            n("span", null, "全选可用组件", -1),
            n("small", null, "⌘A", -1)
          ])])
        ], 64))
      ], 4)) : k("", !0)
    ], 10, Cr));
  }
}, t1 = Rl({
  name: "AstraWorkbench",
  inheritAttrs: !1,
  props: {
    embedded: { type: Boolean, default: !0 }
  },
  setup(l, { attrs: T, slots: v, expose: i }) {
    const c = S(null);
    return i({
      save: () => c.value?.save?.(),
      getProject: () => c.value?.getProject?.(),
      setProject: (b, O) => c.value?.setProject?.(b, O),
      undo: () => c.value?.undo?.(),
      redo: () => c.value?.redo?.(),
      applyTemplate: (b) => c.value?.applyTemplate?.(b),
      notify: (b) => c.value?.notify?.(b),
      setUiTheme: (b) => c.value?.setUiTheme?.(b)
    }), () => Bl(Fu, { ...T, embedded: l.embedded, ref: c }, v);
  }
});
export {
  t1 as A,
  Co as B,
  So as C,
  kn as D,
  Kn as E,
  Wn as F,
  zo as G,
  ui as H,
  Po as I,
  ho as J,
  Yn as K,
  Qn as L,
  Ro as M,
  e1 as N,
  Mo as O,
  Jt as P,
  g as Q,
  Xo as R,
  Zo as S,
  ft as T,
  Mt as U,
  Dt as V,
  _n as W,
  Do as X,
  bo as Y,
  Fu as _,
  qt as a,
  Ye as b,
  ll as c,
  xn as d,
  yl as e,
  hn as f,
  $t as g,
  un as h,
  To as i,
  Lo as j,
  na as k,
  Wo as l,
  cl as m,
  Oo as n,
  Bo as o,
  ta as p,
  Nt as q,
  xo as r,
  Ao as s,
  _u as t,
  aa as u,
  Qu as v,
  ol as w,
  Qo as x,
  ea as y,
  vl as z
};
