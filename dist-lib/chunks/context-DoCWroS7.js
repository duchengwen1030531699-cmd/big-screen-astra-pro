import { shallowRef as fe, getCurrentInstance as le, provide as pe, inject as he } from "vue";
const Q = {}, ge = Q?.VITE_STATIC_MODE === "true", ae = String(Q?.VITE_API_BASE_URL || "").trim().replace(/\/+$/, ""), st = !ge && Q?.VITE_ENABLE_BACKEND === "true";
let S = "";
function ye(e = "") {
  return S = typeof e == "string" ? e.trim().replace(/\/+$/, "") : "", S;
}
function be() {
  return S;
}
function it(e = "") {
  return typeof e != "string" || !e ? e : S ? /^(https?:|blob:|data:|\/\/)/i.test(e) ? e : e.startsWith("/assets/") ? S.endsWith("/assets") ? `${S}${e.slice(7)}` : `${S}${e}` : e.startsWith("assets/") ? S.endsWith("/assets") ? `${S}/${e.slice(7)}` : `${S}/${e}` : v(e) : v(e);
}
function v(e = "/") {
  return typeof e != "string" || !e.startsWith("/") || e.startsWith("//") ? e : S && e.startsWith("/assets/") ? S.endsWith("/assets") ? `${S}${e.slice(7)}` : `${S}${e}` : e;
}
function at(e) {
  return typeof e != "string" || !e.startsWith("/") ? e : ae ? `${ae}${e}` : e;
}
const we = [
  {
    id: "comet",
    name: "彗星流光",
    family: "流光",
    description: "高亮光头沿轨迹匀速巡航",
    width: 1.8,
    duration: 5.5,
    tail: 100,
    glow: 5
  },
  {
    id: "trail",
    name: "渐隐拖尾",
    family: "流光",
    description: "柔和渐淡、自然收尖，匀速划过并平滑离场",
    width: 1.7,
    duration: 7.5,
    tail: 250,
    glow: 4
  },
  {
    id: "phantom",
    name: "多重幻影",
    family: "幻影",
    description: "三道错位残像与主光轨交叠",
    width: 1.5,
    duration: 6.5,
    tail: 160,
    glow: 4
  },
  {
    id: "dot",
    name: "单点巡航",
    family: "光点",
    description: "单颗发光圆点沿线移动",
    width: 2,
    duration: 5,
    tail: 30,
    glow: 7
  },
  {
    id: "particles",
    name: "粒子星流",
    family: "光点",
    description: "由小至大的粒子串组成星流",
    width: 1.8,
    duration: 5.5,
    tail: 180,
    glow: 5
  },
  {
    id: "beads",
    name: "串珠轨迹",
    family: "光点",
    description: "等距光珠连续流动，节奏均匀",
    width: 1.5,
    duration: 8,
    tail: 100,
    glow: 3
  },
  {
    id: "dash",
    name: "数据脉冲",
    family: "脉冲",
    description: "规则短光段持续传送数据",
    width: 1.8,
    duration: 7,
    tail: 100,
    glow: 3
  },
  {
    id: "barcode",
    name: "信号编码",
    family: "脉冲",
    description: "长短不一的光段组成编码序列",
    width: 1.6,
    duration: 7,
    tail: 100,
    glow: 2
  },
  {
    id: "scan",
    name: "扫描光带",
    family: "流光",
    description: "宽幅柔光带掠过，中心线锐利",
    width: 2.1,
    duration: 7,
    tail: 180,
    glow: 12
  },
  {
    id: "dual",
    name: "双向汇流",
    family: "脉冲",
    description: "两端光流相向汇聚于轨迹中点",
    width: 2,
    duration: 5,
    tail: 130,
    glow: 6
  },
  {
    id: "ripple",
    name: "节点涟漪",
    family: "光点",
    description: "节点光环呼吸扩散，搭配巡航点",
    width: 1.8,
    duration: 6,
    tail: 100,
    glow: 4
  },
  {
    id: "neon",
    name: "霓虹光谱",
    family: "幻影",
    description: "连续光轨在多种霓虹颜色间流转",
    width: 2.3,
    duration: 9,
    tail: 100,
    glow: 8
  },
  {
    id: "spark",
    name: "电弧闪烁",
    family: "幻影",
    description: "快速闪动电流与间歇高光交织",
    width: 1.6,
    duration: 4,
    tail: 100,
    glow: 5
  },
  {
    id: "pulse",
    name: "呼吸微光",
    family: "脉冲",
    description: "整条光轨缓缓明暗呼吸",
    width: 1.8,
    duration: 4.5,
    tail: 100,
    glow: 5
  },
  {
    id: "static",
    name: "静态轮廓",
    family: "静态",
    description: "纯净连续线条，保持稳定发光",
    width: 1.3,
    duration: 5.5,
    tail: 100,
    glow: 3
  }
], xe = we.map((e) => e.id), rt = ["comet", "trail", "phantom", "particles", "scan", "dual"];
function Se(e) {
  const t = Math.min(400, Math.max(15, e.tail || 100)), s = (r, i = 1, l = 1, n = {}) => ({
    length: r,
    width: i,
    opacity: l,
    motion: "travel",
    ...n
  }), a = (r = 1.3, i = {}) => s(2, r, 1, { white: !0, ...i });
  switch (e.effect) {
    case "trail": {
      let r = 0;
      return [...Array.from({ length: 28 }, (l, n) => {
        const c = 0.9 * Math.pow((n + 1) / 28, 1.7), f = (c - r) / (1 - r);
        return r = c, s(t * (1 - n / 28), 0.3 + Math.pow(n / 28, 0.8), f, { travel: 1e3 + t });
      }), s(0.7, 1.1, 0.65, { white: !0, travel: 1e3 + t })];
    }
    case "phantom":
      return [
        s(t * 0.65, 0.8, 0.16, { phase: 100, shift: -4 }),
        s(t * 0.8, 1, 0.25, { phase: 55, shift: 3 }),
        s(t, 1, 0.55),
        a()
      ];
    case "dot":
      return [s(0.15, 4.8, 1), s(0.1, 1.7, 0.9, { white: !0 })];
    case "particles":
      return Array.from(
        { length: 8 },
        (r, i) => s(0.1, 1 + i * 0.4, 0.15 + i * 0.11, { phase: (7 - i) * t / 7, white: i === 7 })
      );
    case "beads":
      return [s(0.15, 2.3, 0.8, { dash: ".15 39.85" })];
    case "dash":
      return [s(18, 1, 0.9, { dash: "18 22" })];
    case "barcode":
      return [s(1, 1, 0.85, { dash: "3 8 18 8 3 8 3 8 23 18", travel: 1e3 })];
    case "scan":
      return [
        s(t, 10, 0.06),
        s(t * 0.8, 6, 0.12),
        s(t * 0.6, 3, 0.25),
        s(t * 0.28, 1.3, 0.95),
        a(1.4)
      ];
    case "dual":
      return [
        s(t, 1.1, 0.8, { motion: "converge" }),
        a(1.4, { motion: "converge" }),
        s(t, 1.1, 0.8, { motion: "converge", backward: !0 }),
        a(1.4, { motion: "converge", backward: !0 })
      ];
    case "ripple":
      return [s(0, 1, 0.35, { motion: "still" }), s(0.1, 3.4, 1)];
    case "neon":
      return [s(0, 1, 1, { motion: "still" })];
    case "spark":
      return [
        s(0, 0.6, 0.3, { motion: "flicker" }),
        s(12, 1.3, 1, { motion: "spark", dash: "8 42 16 84 3 47" })
      ];
    case "pulse":
      return [s(0, 1, 1, { motion: "breathe" })];
    case "static":
      return [s(0, 1, 0.9, { motion: "still" })];
    default:
      return [s(t, 1, 0.7), a()];
  }
}
function nt(e) {
  return e.dash || (e.length > 0 ? `${e.length} ${1e3 - e.length}` : void 0);
}
function ot(e, t) {
  const s = t.phase || 0, a = (t.backward ? t.length - 1e3 : t.length) + s, r = (t.motion === "converge" ? t.length - 500 : t.backward ? t.length : t.length - (t.travel || 1e3)) + s;
  return {
    "--duration": e.duration + "s",
    "--offset-start": a + "px",
    "--offset-end": r + "px",
    animationDirection: e.direction === "reverse" ? "reverse" : "normal"
  };
}
function ct(e) {
  return e.length > 2 ? e.slice(1, -1) : [e[0], e[e.length - 1]];
}
function lt(e) {
  const t = Math.max(
    ...Se(e).map((s) => (Math.abs(s.shift || 0) + s.width / 2) * e.width)
  );
  return Math.max(t, e.effect === "ripple" ? 20 + e.width * 0.325 : 0) + Math.min((e.glow || 0) * 0.5, 4);
}
const Ee = { width: 2172, height: 724, rails: { "rim-left": { points: [[0, 103.602], [53.039, 87.391], [77.348, 81.733], [103.867, 76.795], [148.066, 73.133], [167.956, 72.784], [194.475, 74.176], [198.895, 71.242], [203.315, 70.902], [243.094, 80.534], [247.514, 83.529], [256.354, 86.03], [274.033, 93.236], [287.293, 102.708], [309.392, 128.077], [320.442, 136.647], [340.331, 144.863], [351.381, 151.908], [373.481, 161.603], [397.79, 174.395], [415.47, 181.154], [453.039, 192.99], [470.718, 196.849], [472.928, 196.513], [512.707, 203.008], [552.486, 207.751], [585.635, 210.622], [685.083, 215.943], [740.331, 217.43], [800, 217.888]], samples: 370, meanRimBrightness: 225.04, minRimBrightness: 68.85, maxDeviation: 0.5144 }, "rim-right": { points: [[1599.263, 103.588], [1546.225, 87.474], [1519.705, 81.075], [1495.396, 76.617], [1479.926, 74.726], [1477.716, 75.254], [1437.937, 72.774], [1402.578, 74.233], [1398.158, 71.942], [1391.529, 71.969], [1371.639, 76.332], [1353.959, 81.322], [1349.54, 82.735], [1345.12, 85.638], [1325.23, 92.652], [1314.18, 102.093], [1294.291, 125.569], [1287.661, 131.655], [1281.031, 135.974], [1265.562, 142.335], [1239.042, 156.497], [1225.783, 161.603], [1214.733, 167.893], [1192.634, 178.31], [1168.324, 186.937], [1144.015, 193.695], [1088.766, 203.111], [1051.197, 207.402], [1004.788, 211.32], [896.501, 216.655], [799.263, 217.888]], samples: 370, meanRimBrightness: 226.83, minRimBrightness: 66.35, maxDeviation: 0.5483 } } }, ve = { width: 2172, height: 724, rails: { "rim-left": { points: [[0, 32.586], [103.867, 85.624], [106.077, 87.808], [202.578, 88.141], [251.934, 110.037], [320.442, 138.403], [324.862, 137.182], [327.072, 138.139], [340.331, 144.241], [342.541, 146.477], [360.221, 153.907], [362.431, 155.613], [366.851, 162.501], [404.42, 177.989], [426.519, 188.689], [428.729, 188.645], [433.149, 190.516], [640.884, 190.163]], samples: 293, meanRimBrightness: 231.89, minRimBrightness: 16.37, maxDeviation: 0.5331 }, "rim-right": { points: [[1599.263, 32.479], [1586.004, 39.965], [1526.335, 70.208], [1495.396, 84.671], [1493.186, 87.804], [1396.685, 88.165], [1327.44, 117.932], [1243.462, 151.437], [1236.832, 155.263], [1232.413, 162.18], [1166.114, 190.161], [958.379, 190.172]], samples: 293, meanRimBrightness: 232.61, minRimBrightness: 11.27, maxDeviation: 0.4108 } } }, Ae = { width: 2172, height: 724, rails: { "rim-left": { points: [[0, 32.18], [143.646, 87.093], [156.906, 88.492], [159.116, 90.466], [163.536, 91.037], [243.094, 99.193], [249.724, 98.271], [342.541, 109.227], [344.751, 110.663], [348.435, 111.225], [386.74, 141.092], [468.508, 156.382], [511.971, 165.848]], samples: 236, meanRimBrightness: 216.61, minRimBrightness: 152.92, maxDeviation: 0.4955 }, "rim-right": { points: [[1599.263, 32.41], [1455.617, 87.329], [1448.987, 88.022], [1444.567, 90.041], [1440.147, 90.652], [1329.65, 101.854], [1252.302, 111.035], [1243.462, 116.947], [1212.523, 141.306], [1141.805, 154.265], [1087.293, 166.049]], samples: 236, meanRimBrightness: 219.06, minRimBrightness: 148.38, maxDeviation: 0.5025 }, "base-left": { points: [[0, 199.493], [33.149, 199.492], [37.569, 198.637], [156.906, 199.053], [172.376, 206.283], [176.796, 206.643], [681.4, 205.231]], samples: 311, meanRimBrightness: 218.94, minRimBrightness: 145.58, maxDeviation: 0.509 }, "base-right": { points: [[1599.263, 198.408], [1583.794, 198.495], [1579.374, 199.52], [1566.114, 199.493], [1563.904, 198.72], [1442.357, 199.104], [1426.888, 206.319], [1422.468, 206.673], [917.864, 205.278]], samples: 311, meanRimBrightness: 222.23, minRimBrightness: 141.52, maxDeviation: 0.5082 } } }, ke = { width: 2172, height: 724, rails: { "rim-left": { points: [[29.466, 22.062], [47.145, 37.532], [51.565, 46.195], [53.775, 47.943], [177.532, 117.938], [328.545, 144.198], [457.459, 205.844]], samples: 198, meanRimBrightness: 249.41, minRimBrightness: 138.87, maxDeviation: 0.4163 }, "rim-right": { points: [[1569.797, 21.775], [1554.328, 35.064], [1552.118, 37.462], [1547.698, 45.834], [1545.488, 47.585], [1421.731, 117.569], [1271.455, 143.831], [1141.805, 205.548]], samples: 198, meanRimBrightness: 249.15, minRimBrightness: 137.93, maxDeviation: 0.4518 } } }, Re = { width: 2172, height: 724, rails: { "rim-left": { points: [[130.387, 127.696], [132.597, 132.028], [134.807, 134.16], [141.436, 138.024], [154.696, 143.108], [181.215, 149.513], [243.094, 159.994], [309.392, 167.536], [388.95, 172.901], [395.58, 174.002], [528.177, 179.385], [632.044, 181.976], [800, 183.32]], samples: 308, meanRimBrightness: 242.33, minRimBrightness: 185.82, maxDeviation: 0.5066 }, "rim-right": { points: [[1468.877, 128.009], [1466.667, 131.657], [1462.983, 135.071], [1453.407, 139.879], [1435.727, 145.638], [1422.468, 148.821], [1369.429, 158.205], [1309.761, 165.378], [1274.401, 168.568], [1205.893, 173.663], [1068.877, 179.347], [918.6, 182.617], [799.263, 183.32]], samples: 308, meanRimBrightness: 241.52, minRimBrightness: 175.22, maxDeviation: 0.4949 } } }, Ce = { width: 2172, height: 724, rails: { "rim-left": { points: [[0, 124.069], [19.89, 122.632], [33.149, 119.735], [46.409, 115.44], [57.459, 110.751], [92.818, 92.11], [108.287, 87.885], [121.547, 87.821], [132.597, 90.733], [141.436, 95.698], [150.276, 103.572], [163.536, 119.051], [170.166, 125.498], [183.425, 135.093], [194.475, 140.196], [224.678, 149.928], [251.934, 162.83], [262.983, 166.723], [280.663, 170.718], [293.923, 171.537], [304.972, 170.982], [329.282, 167.152], [342.541, 167.168], [355.801, 170.088], [388.95, 184.289], [406.63, 189.404], [433.149, 193.663], [468.508, 196.57]], samples: 227, meanRimBrightness: 237.69, minRimBrightness: 199.02, maxDeviation: 0.4546 }, "rim-right": { points: [[1599.263, 124.469], [1590.424, 124.768], [1577.164, 123.604], [1559.484, 119.636], [1539.595, 111.568], [1510.866, 95.775], [1502.026, 91.799], [1495.396, 89.665], [1486.556, 88.182], [1474.77, 88.573], [1464.457, 91.435], [1455.617, 96.416], [1447.514, 103.644], [1431.308, 122.548], [1424.678, 128.274], [1413.628, 135.552], [1398.158, 142.329], [1376.059, 148.924], [1347.33, 162.105], [1331.86, 167.486], [1314.18, 170.735], [1303.131, 171.405], [1292.081, 170.722], [1263.352, 166.085], [1252.302, 166.092], [1236.832, 169.345], [1210.313, 180.422], [1190.424, 186.161], [1166.114, 189.363], [1130.755, 189.781]], samples: 227, meanRimBrightness: 241.73, minRimBrightness: 205.7, maxDeviation: 0.429 } } }, Ie = {
  aurora: Ee,
  gold: ve,
  scarlet: Ae,
  glacier: ke,
  orbit: Re,
  jade: Ce
}, Te = [
  {
    id: "aurora",
    name: "极光折翼",
    en: "AURORA GLASS",
    tag: "通用 · 极光",
    color: "#a9f5d5",
    title: "绿色智慧生态运营中心",
    subtitle: "AURORA · INTELLIGENT ECOLOGY",
    effect: "trail",
    width: 1.05,
    duration: 9,
    tail: 190,
    glow: 2.5,
    titleColor: "#daf5e9"
  },
  {
    id: "gold",
    name: "曜金矩阵",
    en: "CHAMPAGNE MATRIX",
    tag: "城市 · 曜金",
    color: "#f4d39b",
    title: "智慧城市全域指挥中心",
    subtitle: "AUREUM · CITY COMMAND CENTER",
    effect: "comet",
    width: 1.15,
    duration: 7.5,
    tail: 95,
    glow: 3,
    titleColor: "#f3e5cd"
  },
  {
    id: "scarlet",
    name: "赤曜电路",
    en: "SCARLET CIRCUIT",
    tag: "工业 · 赤曜",
    color: "#ffb1a9",
    title: "工业智能协同指挥中心",
    subtitle: "SCARLET · INDUSTRIAL INTELLIGENCE",
    effect: "dash",
    width: 1.1,
    duration: 8,
    tail: 100,
    glow: 2,
    titleColor: "#f4dddb"
  },
  {
    id: "glacier",
    name: "冰川棱镜",
    en: "GLACIER PRISM",
    tag: "通用 · 棱镜",
    color: "#c0e7ff",
    title: "数字孪生智能决策中心",
    subtitle: "GLACIER · DIGITAL TWIN PLATFORM",
    effect: "dot",
    width: 1.3,
    duration: 8,
    tail: 30,
    glow: 3,
    titleColor: "#e0effb"
  },
  {
    id: "orbit",
    name: "星环引力",
    en: "CELESTIAL ORBIT",
    tag: "园区 · 星环",
    color: "#dfcaf8",
    title: "未来科技创新运营中心",
    subtitle: "ORBIT · INNOVATION OBSERVATORY",
    effect: "particles",
    width: 1.15,
    duration: 10,
    tail: 130,
    glow: 2.5,
    titleColor: "#ece1f6"
  },
  {
    id: "jade",
    name: "墨玉山河",
    en: "JADE LANDSCAPE",
    tag: "农业 · 墨玉",
    color: "#e9cf9b",
    title: "山水智慧生态管理中心",
    subtitle: "JADE · NATURE MEETS INTELLIGENCE",
    effect: "dot",
    width: 1.1,
    duration: 10,
    tail: 45,
    glow: 2,
    titleColor: "#ece8d8"
  }
], je = Te.map((e) => {
  const t = Ie[e.id];
  return {
    id: e.id,
    name: e.name,
    en: e.en,
    tag: e.tag,
    color: e.color,
    fresh: !0,
    thumbnail: v(`/assets/header-${e.id}-thumb.jpg`),
    background: {
      url: v(`/assets/header-${e.id}.png`),
      width: t.width,
      height: t.height,
      crop: { x: 0, y: 0, w: t.width, h: t.height }
    },
    title: e.title,
    subtitle: e.subtitle,
    settings: {
      titleColor: e.titleColor,
      titleY: e.id === "orbit" ? 108 : 112,
      fontSize: 32,
      letterSpacing: 6,
      bgColor: "#05121d"
    },
    lines: Object.entries(t.rails).map(([s, a]) => ({
      id: `${e.id}-${s}`,
      name: `${s.startsWith("base") ? "底部光槽" : "轮廓光轨"} · ${s.endsWith("left") ? "左" : "右"}`,
      points: a.points.map(([r, i]) => ({ x: r, y: i })),
      color: e.color,
      width: s.startsWith("base") ? 0.8 : e.width,
      duration: s.startsWith("base") ? 11 : e.duration,
      tail: e.tail,
      glow: s.startsWith("base") ? 1 : e.glow,
      opacity: s.startsWith("base") ? 0.55 : 0.9,
      mirror: !1,
      visible: !0,
      kind: "line",
      effect: s.startsWith("base") ? "barcode" : e.effect,
      direction: "forward"
    }))
  };
}), k = (e, t, s, a, r = {}) => ({
  id: e,
  name: t,
  points: s.map(([i, l]) => ({ x: i, y: l })),
  color: a,
  width: 1.8,
  duration: 5.5,
  tail: 100,
  glow: 5,
  opacity: 0.95,
  mirror: !0,
  visible: !0,
  kind: "line",
  effect: "comet",
  direction: "forward",
  ...r
}), W = [
  ...je,
  {
    id: "city",
    name: "深海指挥舱",
    en: "DEEP BLUE",
    tag: "城市 · 冷蓝",
    color: "#80e6ff",
    background: {
      url: v("/assets/header-command-frame.png"),
      width: 1774,
      height: 887,
      crop: { x: 0, y: 328, w: 1774, h: 276 }
    },
    title: "智慧城市运行中心",
    subtitle: "SHANGHAI · CITY INTELLIGENCE CENTER",
    lines: [
      k(
        "city-main",
        "主轮廓光轨",
        [
          [0, 139],
          [395, 139],
          [475, 224],
          [800, 224]
        ],
        "#a3edff"
      ),
      k(
        "city-detail",
        "内侧辅助光轨",
        [
          [0, 122],
          [382, 122],
          [462, 207],
          [682, 207]
        ],
        "#508fb5",
        { width: 0.9, tail: 65, opacity: 0.7, glow: 2, duration: 7 }
      )
    ]
  },
  {
    id: "park",
    name: "星屿光学",
    en: "VIOLET ORBIT",
    tag: "园区 · 星紫",
    color: "#b9a4ff",
    background: {
      url: v("/assets/park-header.png"),
      width: 1419,
      height: 1108,
      crop: { x: 0, y: 380, w: 1419, h: 330 }
    },
    title: "智慧园区运营中心",
    subtitle: "STAR ISLE · CONNECTED CAMPUS",
    lines: [
      k(
        "park-main",
        "光学弧线",
        [
          [0, 32],
          [214, 58],
          [400, 146],
          [654, 213]
        ],
        "#cfb9ff",
        { kind: "curve", duration: 6.5, width: 1.7 }
      ),
      k(
        "park-base",
        "底部光轨",
        [
          [0, 213],
          [400, 213],
          [650, 213]
        ],
        "#718fef",
        { width: 0.8, tail: 60, duration: 8, opacity: 0.6 }
      )
    ]
  },
  {
    id: "farm",
    name: "禾境生态",
    en: "VERDANT GOLD",
    tag: "农业 · 翡翠",
    color: "#dce7a0",
    background: {
      url: v("/assets/agriculture-header.png"),
      width: 2172,
      height: 724,
      crop: { x: 0, y: 220, w: 2172, h: 400 }
    },
    title: "智慧农业生态管理中心",
    subtitle: "AGRIVERSE · GROWING A BETTER FUTURE",
    lines: [
      k(
        "farm-main",
        "生态弧光",
        [
          [0, 124],
          [140, 145],
          [340, 196],
          [610, 229],
          [780, 231]
        ],
        "#e8edb3",
        { kind: "curve", duration: 7, width: 1.9 }
      ),
      k(
        "farm-detail",
        "叶脉辅助线",
        [
          [0, 110],
          [148, 128],
          [350, 175],
          [610, 210]
        ],
        "#83bc9c",
        { kind: "curve", width: 0.8, opacity: 0.55, duration: 9, tail: 70 }
      )
    ]
  },
  {
    id: "industry",
    name: "钛金工场",
    en: "TITANIUM AMBER",
    tag: "工业 · 琥珀",
    color: "#edb369",
    background: {
      url: v("/assets/industry-header.png"),
      width: 2172,
      height: 724,
      crop: { x: 0, y: 105, w: 2172, h: 505 }
    },
    title: "智慧工业数字运营中心",
    subtitle: "NEXUS · INDUSTRIAL INTELLIGENCE",
    lines: [
      k(
        "ind-main",
        "机械边缘光轨",
        [
          [0, 202],
          [270, 202],
          [314, 229],
          [482, 229],
          [524, 258]
        ],
        "#ffd69c",
        { duration: 5, width: 1.7 }
      ),
      k(
        "ind-detail",
        "金属细节光轨",
        [
          [0, 212],
          [259, 212],
          [303, 239],
          [460, 239]
        ],
        "#a97540",
        { width: 0.9, duration: 6.5, opacity: 0.75, tail: 60 }
      )
    ]
  },
  {
    id: "ice",
    name: "极地银翼",
    en: "ARCTIC SILVER",
    tag: "通用 · 冰银",
    color: "#cbeafa",
    background: {
      url: v("/assets/header-command-frame.png"),
      width: 1774,
      height: 887,
      crop: { x: 0, y: 328, w: 1774, h: 276 },
      filter: "saturate(.25) brightness(1.2)"
    },
    title: "数字孪生指挥中心",
    subtitle: "DIGITAL TWIN · OPERATIONS CENTER",
    lines: [
      k(
        "ice-main",
        "银翼光轨",
        [
          [0, 139],
          [395, 139],
          [475, 224],
          [800, 224]
        ],
        "#e5f8ff",
        { duration: 7, width: 1.4, glow: 3 }
      )
    ]
  },
  {
    id: "rose",
    name: "绯光边界",
    en: "ROSE HORIZON",
    tag: "通用 · 玫瑰",
    color: "#efb8e4",
    background: {
      url: v("/assets/park-header.png"),
      width: 1419,
      height: 1108,
      crop: { x: 0, y: 380, w: 1419, h: 330 },
      filter: "hue-rotate(55deg) saturate(.8)"
    },
    title: "未来科技创新中心",
    subtitle: "HORIZON · TOMORROW STARTS HERE",
    lines: [
      k(
        "rose-main",
        "绯光曲线",
        [
          [0, 32],
          [214, 58],
          [400, 146],
          [654, 213]
        ],
        "#ffc0e6",
        { kind: "curve", duration: 6, width: 1.6 }
      )
    ]
  }
];
function Oe(e = W[0]) {
  return structuredClone({
    version: 1,
    width: 1600,
    height: 260,
    presetId: e.id,
    background: {
      ...e.background,
      url: e.background.url.slice(e.background.url.indexOf("/assets/")),
      opacity: 0.9
    },
    title: e.title,
    subtitle: e.subtitle,
    titleColor: "#e0f1fa",
    accent: e.color,
    fontSize: 34,
    letterSpacing: 7,
    titleX: 800,
    titleY: 112,
    subtitleSize: 10,
    subtitleSpacing: 4,
    subtitleOffset: 31,
    subtitleOpacity: 0.68,
    fontFamily: "sans-serif",
    fontWeight: 600,
    titleGradient: !1,
    titleGradientTo: "#79a5f0",
    textGlow: 0,
    bgOpacity: 1,
    fit: "stretch",
    bgColor: "#06121e",
    lines: e.lines,
    ...e.settings
  });
}
function Ne(e) {
  if (!e || typeof e != "object" || e.version !== 1 || !Array.isArray(e.lines) || e.lines.length > 80)
    throw Error("配置格式不正确，请导入由本编辑器导出的 JSON");
  const t = Oe(W.find((i) => i.id === e.presetId) || W[0]);
  e.presetId === "custom" && (t.presetId = "custom");
  const s = (i, l, n) => typeof i == "number" && Number.isFinite(i) && i >= l && i <= n, a = (i) => typeof i == "string" && /^#[0-9a-f]{6}$/i.test(i);
  for (const [i, l, n] of [
    ["height", 120, 600],
    ["fontSize", 16, 80],
    ["letterSpacing", 0, 24],
    ["titleX", 0, 1600],
    ["titleY", 0, 600],
    ["subtitleSize", 6, 24],
    ["subtitleSpacing", 0, 12],
    ["subtitleOffset", 12, 100],
    ["subtitleOpacity", 0, 1],
    ["textGlow", 0, 20],
    ["bgOpacity", 0, 1]
  ])
    s(e[i], l, n) && (t[i] = e[i]);
  for (const i of ["title", "subtitle"])
    typeof e[i] == "string" && (t[i] = e[i].slice(0, 160));
  for (const i of ["titleColor", "accent", "bgColor", "titleGradientTo"])
    a(e[i]) && (t[i] = e[i]);
  if (["sans-serif", "PingFang SC", "Microsoft YaHei", "monospace", "serif"].includes(e.fontFamily) && (t.fontFamily = e.fontFamily), [300, 400, 500, 600, 700].includes(Number(e.fontWeight)) && (t.fontWeight = Number(e.fontWeight)), t.titleGradient = e.titleGradient === !0, ["stretch", "contain", "cover"].includes(e.fit) && (t.fit = e.fit), e.background && typeof e.background.url == "string") {
    const i = e.background;
    if (!(/^\/(?:[a-z0-9_-]+\/)*assets\/[a-z0-9-]+\.png$/i.test(i.url) || /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(i.url)))
      throw Error("背景地址不受支持，请在编辑器内上传图片");
    if (!s(i.width, 1, 12e3) || !s(i.height, 1, 12e3) || !i.crop || !["x", "y", "w", "h"].every((l) => s(i.crop[l], l === "w" || l === "h" ? 1 : 0, 12e3)))
      throw Error("背景裁切参数不正确");
    t.background = {
      url: i.url.startsWith("data:") ? i.url : i.url.slice(i.url.indexOf("/assets/")),
      width: i.width,
      height: i.height,
      crop: { ...i.crop },
      opacity: s(i.opacity, 0, 1) ? i.opacity : 0.9
    }, typeof i.filter == "string" && W.some((l) => l.background.filter === i.filter) && (t.background.filter = i.filter);
  }
  const r = /* @__PURE__ */ new Set();
  return t.lines = e.lines.map((i, l) => {
    if (!i || !Array.isArray(i.points) || i.points.length < 2 || i.points.length > 200 || !i.points.every((c) => s(c.x, 0, 1600) && s(c.y, 0, 600)))
      throw Error("线条节点数据不正确");
    const n = typeof i.id == "string" && /^[a-z0-9_-]{1,80}$/i.test(i.id) && !r.has(i.id) ? i.id : "import-" + l;
    return r.add(n), {
      id: n,
      name: typeof i.name == "string" ? i.name.slice(0, 40) : "光轨 " + (l + 1),
      points: i.points.map((c) => ({ x: c.x, y: c.y })),
      color: a(i.color) ? i.color : t.accent,
      width: s(i.width, 0.3, 8) ? i.width : 1.8,
      duration: s(i.duration, 1, 20) ? i.duration : 5.5,
      tail: s(i.tail, 15, 400) ? i.tail : 100,
      glow: s(i.glow, 0, 20) ? i.glow : 5,
      opacity: s(i.opacity, 0.1, 1) ? i.opacity : 1,
      mirror: !!i.mirror,
      visible: i.visible !== !1,
      kind: i.kind === "curve" ? "curve" : "line",
      effect: xe.includes(i.effect) ? i.effect : "comet",
      direction: i.direction === "reverse" ? "reverse" : "forward"
    };
  }), t;
}
const H = Object.freeze({
  files: 20,
  fileSize: 6e4,
  totalSize: 22e4,
  objects: 400,
  vertices: 18e4,
  instances: 3e3,
  drawCalls: 240,
  triangles: 5e5,
  sourceVersion: 1
});
function M(e) {
  if (typeof e != "string" || e.length > 160 || !/^([\w-]+\/)*[\w.-]+\.(js|glsl|vert|frag|json|html|css)$/.test(e) || e.split("/").some((t) => t === "." || t === ".."))
    throw Error("代码文件必须是工作区内的相对路径，支持 JS / GLSL / JSON / HTML / CSS");
  return e;
}
function B(e) {
  if (!Array.isArray(e) || e.length > H.files)
    throw Error("每个组件最多 20 个代码文件");
  const t = /* @__PURE__ */ new Set();
  let s = 0;
  return e.map((a) => {
    const r = M(a.path);
    if (t.has(r)) throw Error("文件路径重复：" + r);
    if (t.add(r), typeof a.content != "string" || a.content.length > H.fileSize)
      throw Error(r + " 超过单文件 60 KB 限制");
    if (s += a.content.length, s > H.totalSize) throw Error("代码工作区超过 220 KB");
    return { path: r, content: a.content };
  });
}
function re(e) {
  let t = 2166136261;
  for (const s of e || [])
    for (const a of s.path + `
` + s.content) t = Math.imul(t ^ a.charCodeAt(0), 16777619);
  return (t >>> 0).toString(16);
}
function Pe(e) {
  if (!e || typeof e != "object") return null;
  const t = B(e.files || []), s = B(e.activeFiles || []), a = M(e.entry || "main.js");
  if (!a.endsWith(".js")) throw Error("入口必须为 JavaScript 文件");
  const r = e.parameters && typeof e.parameters == "object" && !Array.isArray(e.parameters) ? JSON.parse(JSON.stringify(e.parameters)) : {};
  if (JSON.stringify(r).length > 12e3) throw Error("代码参数超过 12 KB");
  return {
    version: 1,
    activation: String(e.activation || "").slice(0, 100),
    files: t,
    activeFiles: s,
    entry: a,
    activeEntry: M(e.activeEntry || a),
    activeMode: e.activeMode === "replace" ? "replace" : e.activeMode === "overlay" ? "overlay" : e.mode === "replace" ? "replace" : "overlay",
    activeParameters: e.activeParameters && typeof e.activeParameters == "object" ? JSON.parse(JSON.stringify(e.activeParameters)) : r,
    mode: e.mode === "replace" ? "replace" : "overlay",
    parameters: r,
    enabled: e.enabled !== !1,
    checkpoints: (Array.isArray(e.checkpoints) ? e.checkpoints : []).slice(-3).map((i) => ({
      id: String(i.id).slice(0, 100),
      label: String(i.label).slice(0, 80),
      files: B(i.files || []),
      entry: M(i.entry || "main.js"),
      mode: i.mode === "replace" ? "replace" : "overlay",
      parameters: i.parameters || {}
    }))
  };
}
function dt(e = "scene") {
  return {
    version: 1,
    entry: "main.js",
    files: [],
    activeFiles: [],
    mode: e === "scene" ? "overlay" : "replace",
    parameters: {},
    enabled: !0,
    checkpoints: []
  };
}
function ut(e) {
  return re(e.files) !== re(e.activeFiles) || e.entry !== (e.activeEntry || e.entry) || e.mode !== (e.activeMode || e.mode) || JSON.stringify(e.parameters || {}) !== JSON.stringify(e.activeParameters || e.parameters || {});
}
function De(e, t = "编辑前") {
  e.files.length && (e.checkpoints = [
    ...e.checkpoints || [],
    {
      id: crypto.randomUUID(),
      label: t,
      files: JSON.parse(JSON.stringify(e.files)),
      entry: e.entry,
      mode: e.mode,
      parameters: JSON.parse(JSON.stringify(e.parameters))
    }
  ].slice(-3));
}
function Me(e, t) {
  const s = B(t), a = new Map(e.files.map((i) => [i.path, i]));
  for (const i of s) a.set(i.path, i);
  const r = B([...a.values()]);
  return De(e), e.files = r, s.map((i) => ({
    path: i.path,
    lines: i.content.split(`
`).length,
    bytes: i.content.length
  }));
}
function mt(e, t, s, a) {
  M(t);
  const r = e.files.find((i) => i.path === t);
  if (!r) throw Error("文件不存在");
  if (!s || r.content.split(s).length !== 2)
    throw Error("替换内容必须在文件中精确匹配一次，请重新读取文件");
  return Me(e, [{ path: t, content: r.content.replace(s, a) }]);
}
const Be = [
  { id: "none", name: "透明背景", subtitle: "沿用大屏背景" },
  { id: "sunny", name: "晴天", subtitle: "蓝天 · 自然日光", url: "/assets/scene/skies/sunny.webp" },
  {
    id: "overcast",
    name: "阴天",
    subtitle: "柔和天光 · 云层",
    url: "/assets/scene/skies/overcast.webp"
  },
  { id: "rainy", name: "雨天", subtitle: "低云 · 动态雨幕", url: "/assets/scene/skies/rainy.webp" }
], Le = [
  { id: "none", name: "无贴图" },
  { id: "concrete", name: "水泥地", url: "/assets/scene/textures/concrete.webp" },
  {
    id: "grass",
    name: "草地",
    url: "/assets/scene/textures/grass.webp",
    normal: "/assets/scene/textures/grass-normal.webp"
  },
  {
    id: "tile",
    name: "瓷砖",
    url: "/assets/scene/textures/tile.webp",
    normal: "/assets/scene/textures/tile-normal.webp"
  },
  {
    id: "wood",
    name: "木地板",
    url: "/assets/scene/textures/wood.webp",
    normal: "/assets/scene/textures/wood-normal.webp"
  },
  {
    id: "wall",
    name: "砖墙",
    url: "/assets/scene/textures/wall.webp",
    normal: "/assets/scene/textures/wall-normal.webp"
  }
], P = (e, t, s, a) => Number.isFinite(Number(e)) ? Math.max(t, Math.min(s, Number(e))) : a;
function Ue(e) {
  const t = e && typeof e == "object" ? e : {};
  return {
    sky: Be.some((s) => s.id === t.sky) ? t.sky : "none",
    brightness: P(t.brightness, 0.2, 2, 1),
    rotation: P(t.rotation, -180, 180, 0),
    blur: P(t.blur, 0, 0.6, 0),
    fog: P(t.fog, 0, 0.015, 25e-4),
    rain: P(t.rain, 0, 1, 0.5)
  };
}
const $ = [
  {
    id: "ground",
    name: "可编辑地面",
    category: "环境",
    subtitle: "纹理铺装 · 自由缩放",
    color: "#b2b8ba"
  },
  {
    id: "mountains",
    name: "远山地形",
    category: "环境",
    subtitle: "低面地形 · 远景山脊",
    color: "#8a9b91"
  },
  {
    id: "tower",
    name: "科创办公楼",
    category: "建筑",
    subtitle: "玻璃幕墙 · 屋顶设备",
    color: "#8ebae1"
  },
  {
    id: "warehouse",
    name: "标准厂房",
    category: "建筑",
    subtitle: "金属屋面 · 装卸入口",
    color: "#b5c2d1"
  },
  {
    id: "solar",
    name: "光伏阵列",
    category: "能源",
    subtitle: "双排组件 · 倾斜支架",
    color: "#5c91d2"
  },
  {
    id: "turbine",
    name: "风力机组",
    category: "能源",
    subtitle: "三叶转子 · 发电设施",
    color: "#d2e1ed"
  },
  {
    id: "charger",
    name: "充电桩",
    category: "能源",
    subtitle: "双枪终端 · 状态灯",
    color: "#74d5c3"
  },
  {
    id: "robot",
    name: "工业机械臂",
    category: "设备",
    subtitle: "多节关节 · 精密夹爪",
    color: "#e8b16b"
  },
  {
    id: "pump",
    name: "水泵机组",
    category: "设备",
    subtitle: "电机 · 管路 · 阀门",
    color: "#7bb7c4"
  },
  {
    id: "camera",
    name: "安防摄像头",
    category: "设备",
    subtitle: "立杆 · 摄像机 · 光学镜头",
    color: "#9db2d4"
  },
  {
    id: "tree",
    name: "景观乔木",
    category: "环境",
    subtitle: "层次树冠 · 种植池",
    color: "#6cab8d"
  },
  {
    id: "container",
    name: "物流集装箱",
    category: "设备",
    subtitle: "箱体压筋 · 门锁细节",
    color: "#b79075"
  }
], ft = [
  {
    id: "pump",
    name: "循环水泵 GLB",
    category: "设备",
    preview: "pump",
    fitSize: 4.5,
    url: "/assets/models/pump.glb"
  },
  {
    id: "robot",
    name: "精密机械臂 GLB",
    category: "设备",
    preview: "robot",
    fitSize: 5,
    url: "/assets/models/robot.glb"
  },
  {
    id: "charger",
    name: "智慧充电桩 GLB",
    category: "能源",
    preview: "charger",
    fitSize: 3.4,
    url: "/assets/models/charger.glb"
  },
  {
    id: "rock",
    name: "景观岩石",
    category: "环境",
    preview: "rock",
    fitSize: 3.4,
    url: "/assets/scene/models/rock.glb"
  },
  {
    id: "grass",
    name: "草丛组合",
    category: "环境",
    preview: "grass",
    fitSize: 2.4,
    url: "/assets/scene/models/grass.glb"
  },
  {
    id: "person",
    name: "工作人员",
    category: "人物",
    preview: "person",
    fitSize: 1.8,
    url: "/assets/scene/models/person.glb"
  },
  {
    id: "car",
    name: "城市轿车",
    category: "交通",
    preview: "car",
    fitSize: 4.5,
    url: "/assets/scene/models/car.glb"
  },
  {
    id: "truck",
    name: "物流货车",
    category: "交通",
    preview: "truck",
    fitSize: 6.5,
    url: "/assets/scene/models/truck.glb"
  }
], ne = [
  {
    id: "original",
    name: "原始材质",
    color: "#b8c7d8",
    metalness: 0.5,
    roughness: 0.35,
    opacity: 1,
    emissive: 0
  },
  {
    id: "concrete",
    name: "水泥地面",
    color: "#ffffff",
    texture: "concrete",
    metalness: 0.05,
    roughness: 0.86,
    opacity: 1,
    emissive: 0
  },
  {
    id: "grass",
    name: "自然草地",
    color: "#ffffff",
    texture: "grass",
    metalness: 0,
    roughness: 0.96,
    opacity: 1,
    emissive: 0
  },
  {
    id: "tile",
    name: "灰色瓷砖",
    color: "#ffffff",
    texture: "tile",
    metalness: 0.1,
    roughness: 0.3,
    opacity: 1,
    emissive: 0
  },
  {
    id: "wood",
    name: "原木地板",
    color: "#ffffff",
    texture: "wood",
    metalness: 0,
    roughness: 0.6,
    opacity: 1,
    emissive: 0
  },
  {
    id: "wall",
    name: "砌筑墙面",
    color: "#ffffff",
    texture: "wall",
    metalness: 0,
    roughness: 0.88,
    opacity: 1,
    emissive: 0
  },
  {
    id: "water",
    name: "动态水面",
    color: "#286b82",
    metalness: 0.32,
    roughness: 0.16,
    opacity: 0.88,
    emissive: 0
  },
  {
    id: "porcelain",
    name: "月白陶瓷",
    color: "#dce6ec",
    metalness: 0.15,
    roughness: 0.3,
    opacity: 1,
    emissive: 0
  },
  {
    id: "titanium",
    name: "拉丝钛金",
    color: "#a8b8c9",
    metalness: 0.9,
    roughness: 0.26,
    opacity: 1,
    emissive: 0
  },
  {
    id: "graphite",
    name: "石墨金属",
    color: "#354252",
    metalness: 0.8,
    roughness: 0.4,
    opacity: 1,
    emissive: 0
  },
  {
    id: "glass",
    name: "冰蓝玻璃",
    color: "#87c7e7",
    metalness: 0.35,
    roughness: 0.12,
    opacity: 0.48,
    emissive: 0.04
  },
  {
    id: "jade",
    name: "翡翠涂层",
    color: "#5da998",
    metalness: 0.55,
    roughness: 0.3,
    opacity: 1,
    emissive: 0.03
  },
  {
    id: "amber",
    name: "琥珀合金",
    color: "#d8a36b",
    metalness: 0.75,
    roughness: 0.28,
    opacity: 1,
    emissive: 0.03
  },
  {
    id: "hologram",
    name: "全息能量",
    color: "#7ddfe9",
    metalness: 0.2,
    roughness: 0.3,
    opacity: 0.72,
    emissive: 0.65
  }
], R = (e, t = "", s = 120) => String(e ?? t).slice(0, s), I = (e, t, s, a) => Number.isFinite(Number(e)) ? Math.max(t, Math.min(s, Number(e))) : a, D = (e, t, s, a) => t.map((r, i) => I(e?.[i], s, a, r)), oe = (e, t) => /^#[\da-f]{6}$/i.test(e || "") ? e : t;
function pt(e = "tower", t = {}) {
  const s = $.find((r) => r.id === e) || $.find((r) => r.id === "tower"), a = e === "ground" ? { material: { preset: "concrete", textureRepeat: [16, 16] }, label: { enabled: !1 } } : e === "mountains" ? { label: { enabled: !1 } } : {};
  return de([
    {
      id: crypto.randomUUID(),
      kind: e === "label" ? "label" : e === "glb" ? "model" : "preset",
      preset: s.id,
      name: e === "label" ? "空间标签" : e === "glb" ? "GLB 模型" : s.name,
      ...a,
      ...t
    }
  ])[0];
}
function de(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  return e.slice(0, 64).filter((s) => s && typeof s == "object").map((s) => {
    let a = typeof s.id == "string" ? s.id.slice(0, 100) : "";
    (!a || t.has(a)) && (a = crypto.randomUUID()), t.add(a);
    const r = $.some((o) => o.id === s.preset) ? s.preset : "tower", i = ["preset", "model", "label"].includes(s.kind) ? s.kind : "preset", l = s.material || {}, n = ne.find((o) => o.id === l.preset) || ne.find((o) => o.id === "original"), c = s.label || {};
    let f = R(s.url, "", 2048);
    f && !/^(https?:\/\/|\/assets\/)/i.test(f) && !f.startsWith("/api/") && (f = "");
    let d = R(c.link, "", 2048);
    /^https?:\/\//i.test(d) || (d = "");
    const h = R(
      s.name,
      i === "label" ? "空间标签" : $.find((o) => o.id === r).name,
      60
    );
    return {
      id: a,
      kind: i,
      preset: r,
      name: h,
      url: f,
      assetId: R(s.assetId, "", 100),
      draco: s.draco === !0,
      fitSize: I(s.fitSize, 0.1, 80, 8),
      position: D(s.position, [0, 0, 0], -200, 200),
      rotation: D(s.rotation, [0, 0, 0], -360, 360),
      scale: D(s.scale, [1, 1, 1], 0.02, 40),
      visible: s.visible !== !1,
      locked: s.locked === !0,
      material: {
        preset: n.id,
        color: oe(l.color, n.color),
        metalness: I(l.metalness, 0, 1, n.metalness),
        roughness: I(l.roughness, 0, 1, n.roughness),
        opacity: I(l.opacity, 0.05, 1, n.opacity),
        emissive: I(l.emissive, 0, 3, n.emissive),
        texture: Le.some((o) => o.id === l.texture) ? l.texture : n.texture || "none",
        textureRepeat: D(l.textureRepeat, [2, 2], 0.1, 64),
        textureRotation: I(l.textureRotation, -180, 180, 0)
      },
      animation: {
        type: ["none", "rotate", "float", "pulse"].includes(s.animation?.type) ? s.animation.type : "none",
        speed: I(s.animation?.speed, 0.1, 4, 1),
        clips: s.animation?.clips !== !1
      },
      label: {
        enabled: c.enabled !== !1,
        title: R(c.title, h, 60),
        description: R(c.description, "在这里填写设备说明或空间介绍。", 500),
        status: ["normal", "warning", "offline"].includes(c.status) ? c.status : "normal",
        color: oe(c.color, "#8cc9e8"),
        offset: D(c.offset, [0, 0.7, 0], -100, 100),
        style: ["glass", "solid"].includes(c.style) ? c.style : "glass",
        link: d,
        linkText: R(c.linkText, "查看详情", 24),
        rows: (Array.isArray(c.rows) ? c.rows : [
          { label: "运行状态", value: "正常", unit: "" },
          { label: "所属区域", value: "示范区域", unit: "" }
        ]).slice(0, 8).map((o) => ({
          label: R(o?.label, "指标", 30),
          value: R(o?.value, "—", 100),
          unit: R(o?.unit, "", 16)
        }))
      }
    };
  });
}
function ht(e) {
  const t = JSON.parse(JSON.stringify(e));
  return t.id = crypto.randomUUID(), t.name += " 副本", t.position[0] += 2, t.position[2] += 2, t;
}
function ze() {
  const e = /* @__PURE__ */ new Map(), t = fe(0);
  function s(c) {
    if (!c || typeof c.type != "string" || !c.type.trim())
      throw Error("自定义组件必须提供有效的 type 标识");
    if (!c.name || typeof c.name != "string")
      throw Error(`自定义组件 "${c.type}" 必须提供 name 显示名称`);
    if (!c.component)
      throw Error(`自定义组件 "${c.type}" 必须提供 component Vue 组件`);
    const f = {
      category: "业务组件",
      icon: "Box",
      description: "宿主项目自定义组件",
      ...c,
      type: c.type.trim()
    };
    return e.set(f.type, f), t.value += 1, f;
  }
  function a(c) {
    const f = e.delete(c);
    return f && (t.value += 1), f;
  }
  function r(c) {
    return t.value, e.get(c);
  }
  function i(c) {
    return t.value, e.has(c);
  }
  function l() {
    return t.value, [...e.values()];
  }
  function n() {
    e.size && (e.clear(), t.value += 1);
  }
  return {
    registerWidget: s,
    unregisterWidget: a,
    getWidget: r,
    hasWidget: i,
    listWidgets: l,
    clear: n
  };
}
const C = ze();
function gt(e) {
  return C.registerWidget(e);
}
function yt(e) {
  return C.unregisterWidget(e);
}
function bt(e) {
  return C.getWidget(e);
}
function wt(e) {
  return C.hasWidget(e);
}
function xt() {
  return C.listWidgets();
}
const X = [
  {
    id: "midnight",
    name: "深海青",
    bg: "#06141f",
    panel: "#0d2330",
    accent: "#6ce5c0",
    text: "#d8eced",
    muted: "#6f929d",
    palette: ["#65dfbf", "#638ff2", "#dbc184", "#917bd5", "#50b4ca"]
  },
  {
    id: "glacier",
    name: "冰川蓝",
    bg: "#081426",
    panel: "#0d223c",
    accent: "#79c9ff",
    text: "#deedff",
    muted: "#7893b6",
    palette: ["#79c9ff", "#698bff", "#5ee2d1", "#aa92f3", "#d4c99b"]
  },
  {
    id: "violet",
    name: "星云紫",
    bg: "#100e26",
    panel: "#201a3c",
    accent: "#b7a2ff",
    text: "#eee5ff",
    muted: "#9488b0",
    palette: ["#b7a2ff", "#7f9dff", "#e0a6dc", "#73d1d0", "#dac590"]
  },
  {
    id: "amber",
    name: "钛金橙",
    bg: "#14171b",
    panel: "#252a30",
    accent: "#e8b875",
    text: "#f2e9db",
    muted: "#a2998c",
    palette: ["#e8b875", "#b18f6f", "#83b4b4", "#9caa83", "#ac97bd"]
  },
  {
    id: "jade",
    name: "墨玉绿",
    bg: "#071b18",
    panel: "#102f28",
    accent: "#a3d9af",
    text: "#e4f0df",
    muted: "#7eaa94",
    palette: ["#a3d9af", "#d1c28d", "#56aa96", "#80aebb", "#b0a9d0"]
  },
  {
    id: "paper",
    name: "云雾白",
    bg: "#eef2f5",
    panel: "#ffffff",
    accent: "#267c72",
    text: "#263c49",
    muted: "#8b9ca4",
    palette: ["#448f84", "#5d81bf", "#b59257", "#a18abb", "#5d9ead"]
  }
], St = [
  { id: "glass", name: "微光玻璃" },
  { id: "corners", name: "四角定位" },
  { id: "sweep", name: "流光边框" },
  { id: "orbit", name: "环绕光束" },
  { id: "line", name: "极简线框" },
  { id: "gradient", name: "渐变描边" },
  { id: "solid", name: "纯色面板" },
  { id: "none", name: "无边框" }
], Et = [
  { id: "mesh", name: "连线粒子" },
  { id: "stars", name: "星空粒子" },
  { id: "bokeh", name: "柔光光斑" },
  { id: "grid", name: "空间网格" },
  { id: "lines", name: "几何光线" },
  { id: "plain", name: "纯净底色" }
], p = (e, t, s, a, r, i = {}) => ({
  type: e,
  name: t,
  category: s,
  icon: a,
  description: r,
  ...i
}), L = [
  p("number", "翻动指标", "基础", "Hash", "有节奏的数字翻动与趋势变化"),
  p("text", "文字标题", "基础", "Type", "标题、正文与渐变文字"),
  p("clock", "数字时钟", "基础", "Clock3", "日期、时间与时区"),
  p("progress", "进度环", "基础", "CircleGauge", "目标进度与完成度"),
  p("line", "趋势折线", "图表", "ChartNoAxesCombined", "平滑折线与多系列趋势"),
  p("area", "面积趋势", "图表", "ChartArea", "层次透明的渐变面积"),
  p("bar", "对比柱状", "图表", "ChartColumn", "清晰呈现类别对比"),
  p("hbar", "横向条形", "图表", "ChartBar", "排名与分类统计"),
  p("stack", "堆叠柱状", "图表", "ChartColumnStacked", "结构与总量同时呈现"),
  p("donut", "环形占比", "图表", "ChartPie", "带中央指标的占比图"),
  p("pie", "玫瑰饼图", "图表", "ChartPie", "玫瑰面积映射"),
  p("radar", "能力雷达", "图表", "Radar", "多维度综合评价"),
  p("gauge", "仪表盘", "图表", "Gauge", "运行状态与阈值"),
  p("scatter", "气泡散点", "图表", "ScatterChart", "发现数据分布与关联"),
  p("heatmap", "矩阵热力", "图表", "Grid3X3", "多维热度分布"),
  p("funnel", "转化漏斗", "图表", "Filter", "业务环节转化"),
  p("treemap", "矩形树图", "图表", "PanelsTopLeft", "层级面积与结构"),
  p("sankey", "流向桑基", "图表", "Workflow", "资源流向与去向"),
  p("table", "轮播列表", "信息", "List", "支持自动滚动与悬停暂停"),
  p("ranking", "动态排名", "信息", "ListOrdered", "数值排名与比例条"),
  p("header", "科技 Header", "装饰", "PanelTop", "12 款文生图背景与 SVG 流光"),
  p("decoration", "科技装饰", "装饰", "Sparkles", "流光分隔、扫描环与定位角"),
  p("image", "图片素材", "媒体", "Image", "上传图片与背景装饰"),
  p("video", "背景视频", "媒体", "Video", "静音循环与封面"),
  p("svg", "SVG 图标", "媒体", "Shapes", "安全 SVG 与图形素材"),
  p("scene", "数字孪生场景", "空间", "Building2", "真实 Three.js 城市、园区与产线"),
  p("globe", "智慧地球", "空间", "Globe2", "三维地球、城市光点与飞线"),
  p("map", "3D 地图", "空间", "Map", "建筑白模、DEM 地形与定点聚焦"),
  p("model", "3D 模型", "空间", "Box", "GLB / glTF、材质、动画与 POI"),
  p("custom", "代码组件", "基础", "Code2", "导入宿主项目组件地址，或在线编写自定义代码组件")
], We = L.filter((e) => e.category === "图表").map((e) => e.type), Ge = [
  { name: "00:00", value: 126, secondary: 86 },
  { name: "04:00", value: 182, secondary: 118 },
  { name: "08:00", value: 145, secondary: 109 },
  { name: "12:00", value: 248, secondary: 176 },
  { name: "16:00", value: 205, secondary: 142 },
  { name: "20:00", value: 318, secondary: 224 },
  { name: "24:00", value: 276, secondary: 198 }
], $e = [
  { name: "城市治理", value: 420 },
  { name: "交通出行", value: 320 },
  { name: "公共服务", value: 260 },
  { name: "生态环境", value: 180 }
], Fe = [
  { name: "黄浦江滨江片区", value: 98.6, status: "运行正常", time: "14:32:08" },
  { name: "陆家嘴金融城区", value: 96.2, status: "运行正常", time: "14:31:46" },
  { name: "张江科学城片区", value: 94.8, status: "待复核", time: "14:30:12" },
  { name: "临港新城示范区", value: 97.3, status: "运行正常", time: "14:29:55" },
  { name: "虹桥综合交通枢纽", value: 92.5, status: "运行正常", time: "14:28:17" }
], _e = () => crypto.randomUUID();
function vt(e = C) {
  const t = (e?.listWidgets() || []).map((s) => ({
    type: s.type,
    name: s.name,
    category: s.category || "业务组件",
    icon: s.icon || "Box",
    description: s.description || "宿主项目自定义组件",
    custom: !0
  }));
  return [...L, ...t];
}
function Je(e, t = {}, s = C) {
  const a = s?.getWidget(e), r = a || L.find((c) => c.type === e) || L[0], i = We.includes(e), l = ["table", "ranking"].includes(e) ? Fe : ["donut", "pie", "hbar", "radar", "treemap", "funnel", "sankey"].includes(e) ? $e : Ge, n = (
    /** @type {AstraNode} */
    {
      id: _e(),
      type: e,
      name: r.name,
      x: 120,
      y: 180,
      w: ["scene", "globe", "map", "model"].includes(e) ? 800 : e === "header" ? 1920 : 400,
      h: e === "number" ? 110 : e === "text" ? 70 : e === "header" ? 180 : 300,
      rotation: 0,
      locked: !1,
      visible: !0,
      group: null,
      style: {
        skin: "default",
        background: e !== "header",
        texture: "none",
        backgroundImage: "",
        border: ["number", "header"].includes(e) ? "none" : "glass",
        radius: 10,
        opacity: 1,
        padding: e === "header" ? 0 : 22,
        fontFamily: "sans-serif",
        fontSize: e === "text" ? 30 : 14,
        fontWeight: 500,
        color: "",
        accent: "",
        gradient: !1,
        gradientTo: "#79a5f0",
        shadow: 0,
        bgOpacity: 65,
        glow: 0
      },
      props: {
        codeWorkspace: null,
        componentMode: "component",
        componentPath: "",
        componentProps: "{}",
        sceneObjects: [],
        sceneEnvironment: null,
        title: r.name,
        subtitle: i ? "实时运行 · 近 24 小时" : "",
        showTitle: ![
          "custom",
          "header",
          "text",
          "number",
          "decoration",
          "image",
          "video",
          "svg",
          "scene",
          "globe",
          "map",
          "model"
        ].includes(e),
        value: e === "progress" ? 78 : 36892,
        unit: e === "number" ? "个" : "%",
        decimals: 0,
        compact: !1,
        flip: !0,
        prefix: "",
        trend: 2.8,
        seriesName: "今日",
        secondaryName: "昨日",
        smooth: !0,
        legend: !0,
        grid: !0,
        chartDesign: "default",
        centerLabel: "",
        centerValue: "",
        chartPalette: "theme",
        preset: "aurora",
        text: "全域感知，让城市更有温度",
        align: "left",
        interval: 3,
        rows: 5,
        autoScroll: !0,
        variant: "city",
        sceneStyle: "default",
        showHUD: !1,
        sceneTitle: "数字孪生场景",
        sceneCode: "DIGITAL TWIN / LIVE",
        sceneNote: "点击场景标签查看详情",
        fov: 38,
        autoRotate: !1,
        rotateSpeed: 0.35,
        energy: !0,
        shader: !0,
        material: e === "model" ? "original" : "glass",
        ambient: 2,
        directional: 3,
        exposure: 1.12,
        reflectionIntensity: 0.6,
        shadows: !0,
        adaptiveQuality: !0,
        terrain: 0,
        quality: "balanced",
        modelScale: 1,
        modelSpin: !1,
        modelAnimation: !0,
        showPOI: !0,
        poi: [{ id: "poi-1", name: "运营中心", x: 0, y: 10, z: 0, value: 98.6, unit: "运行指数" }],
        camera: e === "globe" ? [25, 12, 34] : [42, 34, 46],
        target: e === "globe" ? [0, 0, 0] : [0, 3, 0],
        url: e === "model" ? v("/assets/factory-sample.glb") : "",
        assetId: "",
        surfaceColor: "",
        geoCountry: "china",
        geoRegion: "all",
        geoDepth: 1.8,
        machineExplode: 0,
        machineCutaway: !0,
        machineWireframe: !1,
        machineRunning: !0,
        mapEngine: "mapbox",
        tileLayer: "satellite",
        gisOverlays: !0,
        mapToken: "",
        mapStyle: "mapbox://styles/mapbox/dark-v11",
        lng: 121.49,
        lat: 31.23,
        zoom: 15.2,
        pitch: 60,
        bearing: -25,
        buildings: !0,
        dem: !0,
        draco: !1,
        decoration: "flow"
      },
      data: {
        kind: "static",
        rows: structuredClone(l),
        url: "",
        method: "GET",
        headers: "{}",
        path: "",
        poll: 30,
        sql: "SELECT name, value FROM screen_metrics ORDER BY value DESC LIMIT 20",
        params: "[]",
        fields: { name: "name", value: "value", secondary: "secondary" },
        maxRows: 500
      },
      events: []
    }
  );
  return a && (a.defaultSize?.w && (n.w = a.defaultSize.w), a.defaultSize?.h && (n.h = a.defaultSize.h), a.defaultStyle && Object.assign(n.style, structuredClone(a.defaultStyle)), a.defaultProps && Object.assign(n.props, structuredClone(a.defaultProps)), a.defaultData && (Object.assign(n.data, structuredClone(a.defaultData)), a.defaultData.fields && (n.data.fields = { ...n.data.fields, ...a.defaultData.fields }))), {
    ...n,
    ...t
  };
}
function At(e) {
  return X.find((t) => t.id === e) || X[0];
}
const g = (e, t, s, a) => Number.isFinite(Number(e)) ? Math.min(s, Math.max(t, Number(e))) : a, F = (e) => Array.isArray(e) ? (
  /** @type {any} */
  e.map(F)
) : e && typeof e == "object" ? (
  /** @type {any} */
  Object.fromEntries(Object.entries(e).map(([t, s]) => [t, F(s)]))
) : e;
function kt(e) {
  return e;
}
function Rt(e, t = {}) {
  const s = e;
  if (!s || s.schema !== 2 || !Array.isArray(s.nodes) || s.nodes.length > 200)
    throw Error("请选择 Astra Studio 导出的项目配置，最多支持 200 个组件");
  if (JSON.stringify(s).length > 8 * 1024 * 1024) throw Error("项目配置过大，请将媒体素材放入素材库");
  const r = t.registry || C, i = /* @__PURE__ */ new Set([
    ...L.map((d) => d.type),
    ...(r?.listWidgets() || []).map((d) => d.type)
  ]), l = /* @__PURE__ */ new Set(), n = F(s);
  n.id = typeof n.id == "string" ? n.id : crypto.randomUUID(), n.name = String(n.name || "未命名大屏").slice(0, 80), n.width = g(n.width, 320, 15360, 1920), n.height = g(n.height, 240, 8640, 1080), n.theme = X.some((d) => d.id === n.theme) ? n.theme : "midnight", n.fit = ["contain", "cover", "width", "stretch"].includes(n.fit) ? n.fit : "contain", n.background = {
    type: "mesh",
    color: "",
    image: "",
    opacity: 0.35,
    density: 50,
    speed: 0.5,
    ...n.background
  }, ["mesh", "stars", "bokeh", "grid", "lines", "plain"].includes(n.background.type) || (n.background.type = "mesh"), n.filters = {
    glow: 0,
    vignette: 0.18,
    brightness: 1,
    contrast: 1,
    saturation: 1,
    hue: 0,
    ...n.filters
  };
  const c = [
    ["glow", 0, 10, 0],
    ["vignette", 0, 1, 0.18],
    ["brightness", 0.3, 2, 1],
    ["contrast", 0.5, 2, 1],
    ["saturation", 0, 2, 1],
    ["hue", -180, 180, 0]
  ];
  for (const [d, h, o, u] of c)
    n.filters[d] = g(n.filters[d], h, o, u);
  const f = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
  return n.filters.matrix = Array.isArray(n.filters.matrix) && n.filters.matrix.length === 20 ? n.filters.matrix.map((d, h) => g(d, -3, 3, f[h])) : f, n.grid = n.grid !== !1, n.snap = n.snap !== !1, n.assets = Array.isArray(n.assets) ? n.assets.filter((d) => d && typeof d.id == "string" && typeof d.name == "string").slice(0, 500) : [], n.variables = n.variables && typeof n.variables == "object" ? n.variables : {}, n.nodes = n.nodes.map((d) => {
    if (!i.has(d.type)) throw Error("配置包含不支持的组件类型：" + d.type);
    const h = Je(d.type, {}, r);
    (typeof d.id != "string" || l.has(d.id)) && (d.id = crypto.randomUUID()), l.add(d.id);
    const o = {
      ...h,
      ...d,
      props: { ...h.props, ...d.props },
      style: { ...h.style, ...d.style },
      data: { ...h.data, ...d.data, fields: { ...h.data.fields, ...d.data?.fields } }
    };
    if (o.x = g(d.x, -n.width, n.width * 2, 0), o.y = g(d.y, -n.height, n.height * 2, 0), o.w = g(d.w, 20, n.width * 3, 400), o.h = g(d.h, 20, n.height * 3, 300), o.props.surfaceColor = /^#[0-9a-f]{6}$/i.test(o.props.surfaceColor || "") ? o.props.surfaceColor : "", o.props.geoCountry = ["china", "japan"].includes(o.props.geoCountry) ? o.props.geoCountry : "china", o.props.geoRegion = String(o.props.geoRegion || "all").slice(0, 100), o.props.geoDepth = g(o.props.geoDepth, 0.3, 5, 1.8), o.props.machineExplode = g(o.props.machineExplode, 0, 1, 0), o.props.mapEngine = o.props.mapEngine === "leaflet" ? "leaflet" : "mapbox", o.props.tileLayer = o.props.tileLayer === "street" ? "street" : "satellite", o.props.lat = g(o.props.lat, -85, 85, 31.23), o.props.lng = g(o.props.lng, -180, 180, 121.49), o.props.zoom = g(o.props.zoom, 1, 22, 15.2), o.props.exposure = g(o.props.exposure, 0.6, 1.8, 1.12), o.props.reflectionIntensity = g(o.props.reflectionIntensity, 0, 1.8, 0.6), o.props.quality = ["performance", "balanced", "high"].includes(o.props.quality) ? o.props.quality : "balanced", o.props.sceneObjects = de(o.props.sceneObjects), o.props.sceneEnvironment = o.props.sceneEnvironment ? Ue(o.props.sceneEnvironment) : null, o.props.codeWorkspace = Pe(o.props.codeWorkspace), o.type === "custom") {
      const u = d.props?.componentMode, y = !!(o.props.codeWorkspace?.files?.length || o.props.codeWorkspace?.activeFiles?.length);
      o.props.componentPath = String(d.props?.componentPath || "").trim().slice(0, 240), o.props.componentProps = typeof d.props?.componentProps == "string" ? d.props.componentProps.slice(0, 16e3) : "{}", o.props.componentMode = u === "component" || u === "code" ? u : y && !o.props.componentPath ? "code" : "component";
    }
    return o.type === "header" && o.props.headerConfig && (o.props.headerConfig = Ne(o.props.headerConfig)), o.rotation = g(d.rotation, -360, 360, 0), o.events = Array.isArray(d.events) ? d.events.filter(
      (u) => ["click", "hover"].includes(u.on) && ["filter", "refresh", "toggle", "drill", "link", "emit"].includes(u.action)
    ).slice(0, 20) : [], o.data.kind = ["static", "http", "sql", "websocket"].includes(o.data.kind) ? o.data.kind : "static", o.style.opacity = g(o.style.opacity, 0, 1, 1), o.style.fontSize = g(o.style.fontSize, 8, 160, 14), o.style.padding = g(o.style.padding, 0, 100, 22), o.style.radius = g(o.style.radius, 0, 80, 10), o.data.rows = Array.isArray(d.data?.rows) ? d.data.rows.slice(0, 2e3).map(
      (u, y) => u && typeof u == "object" ? u : { name: String(y + 1), value: typeof u == "number" ? u : 0 }
    ) : [], o;
  }), n;
}
function Ct(e) {
  const t = F(e);
  for (const s of t.nodes)
    s.props.mapToken && !s.props.mapToken.startsWith("pk.") && (s.props.mapToken = ""), s.data.kind !== "static" && (s.data.headers = "{}");
  return t;
}
function It(e) {
  if (typeof e != "string") return "";
  try {
    const t = new URL(e, location.origin);
    return ["https:", "http:", "blob:"].includes(t.protocol) || /^data:image\/(png|jpeg|webp|gif);base64,/.test(e) ? e : "";
  } catch {
    return "";
  }
}
function Ve(e) {
  if (!e.length) return null;
  const t = Math.min(...e.map((a) => a.x)), s = Math.min(...e.map((a) => a.y));
  return {
    x: t,
    y: s,
    w: Math.max(...e.map((a) => a.x + a.w)) - t,
    h: Math.max(...e.map((a) => a.y + a.h)) - s
  };
}
function Tt(e, t, s, a, r = !0, i = 7) {
  const l = [], n = [0, s / 2, s], c = [0, a / 2, a];
  for (const u of t)
    u.visible && (n.push(u.x, u.x + u.w / 2, u.x + u.w), c.push(u.y, u.y + u.h / 2, u.y + u.h));
  let f = r ? Math.round(e.x / 20) * 20 : e.x, d = r ? Math.round(e.y / 20) * 20 : e.y, h = i + 1, o = i + 1;
  for (const u of [0, e.w / 2, e.w])
    for (const y of n) {
      const m = Math.abs(e.x + u - y);
      m < h && m < i && (h = m, f = y - u, l[0] = { axis: "x", position: y });
    }
  for (const u of [0, e.h / 2, e.h])
    for (const y of c) {
      const m = Math.abs(e.y + u - y);
      m < o && m < i && (o = m, d = y - u, l[1] = { axis: "y", position: y });
    }
  return { x: f, y: d, guides: l.filter(Boolean) };
}
function ue(e, t) {
  return Math.hypot(e.x + e.w / 2 - (t.x + t.w / 2), e.y + e.h / 2 - (t.y + t.h / 2));
}
function ce({
  pos: e,
  size: t,
  anchorStart: s,
  anchorEnd: a,
  canvasSize: r,
  peers: i,
  rect: l,
  posKey: n,
  sizeKey: c,
  threshold: f,
  minSize: d
}) {
  if (!s && !a)
    return { pos: e, size: t, diff: 1 / 0, kind: "none" };
  const h = e + t, o = a ? e + t : e;
  let u = null;
  const y = (m) => {
    m.diff >= f || m.size < d || (!u || m.diff + 0.5 < u.diff || Math.abs(m.diff - u.diff) <= 0.5 && m.dist < u.dist) && (u = m);
  };
  for (const m of [0, r / 2, r]) {
    const w = a ? m - e : h - m;
    y({
      pos: a ? e : m,
      size: w,
      diff: Math.abs(o - m),
      dist: 1 / 0,
      kind: "edge",
      guidePos: m
    });
  }
  for (const m of i) {
    const w = ue(l, m), A = m[n], b = m[c];
    for (const E of [A, A + b / 2, A + b]) {
      const x = a ? E - e : h - E;
      y({
        pos: a ? e : E,
        size: x,
        diff: Math.abs(o - E),
        dist: w,
        kind: "edge",
        guidePos: E
      });
    }
    y({
      pos: a ? e : h - b,
      size: b,
      diff: Math.abs(t - b),
      dist: w,
      kind: "size",
      matchedPeer: m
    });
  }
  return u || { pos: e, size: t, diff: 1 / 0, kind: "none" };
}
function jt(e, t, s, a, r, i = {}) {
  const l = i.threshold ?? 8, n = i.minSize ?? 24, c = !!i.keepAspect, f = i.aspectRatio || e.w / Math.max(1, e.h), d = s.filter((O) => O.visible !== !1), h = t.includes("w"), o = t.includes("e"), u = t.includes("n"), y = t.includes("s"), m = ce({
    pos: e.x,
    size: e.w,
    anchorStart: h,
    anchorEnd: o,
    canvasSize: a,
    peers: d,
    rect: e,
    posKey: "x",
    sizeKey: "w",
    threshold: l,
    minSize: n
  }), w = ce({
    pos: e.y,
    size: e.h,
    anchorStart: u,
    anchorEnd: y,
    canvasSize: r,
    peers: d,
    rect: e,
    posKey: "y",
    sizeKey: "h",
    threshold: l,
    minSize: n
  });
  let A = m.pos, b = m.size, E = w.pos, x = w.size, U = m.kind !== "none", N = w.kind !== "none";
  if (c && (h || o) && (u || y)) {
    const O = e.x + e.w, z = e.y + e.h;
    U && (!N || m.diff <= w.diff) ? (x = Math.max(n, b / f), b = x * f, A = h ? O - b : e.x, E = u ? z - x : e.y, N = !1) : N && (b = Math.max(n, x * f), x = b / f, A = h ? O - b : e.x, E = u ? z - x : e.y, U = !1);
  }
  const J = [];
  U && m.kind === "edge" && m.guidePos !== void 0 && J.push({ axis: "x", position: m.guidePos }), N && w.kind === "edge" && w.guidePos !== void 0 && J.push({ axis: "y", position: w.guidePos });
  const V = [], ee = (O, z) => {
    let te = null, se = 1 / 0;
    for (const q of d)
      if (Math.abs(q[O] - z) < 0.5) {
        const ie = ue({ x: A, y: E, w: b, h: x }, q);
        ie < se && (se = ie, te = q);
      }
    return te;
  }, T = U && m.kind === "size" ? m.matchedPeer : h || o ? ee("w", b) : null;
  T && V.push(
    { axis: "w", x: A, y: E + x + 8, length: b, value: Math.round(b), source: "active" },
    {
      axis: "w",
      x: T.x,
      y: T.y + T.h + 8,
      length: T.w,
      value: Math.round(T.w),
      source: "peer"
    }
  );
  const j = N && w.kind === "size" ? w.matchedPeer : u || y ? ee("h", x) : null;
  return j && V.push(
    { axis: "h", x: A + b + 8, y: E, length: x, value: Math.round(x), source: "active" },
    {
      axis: "h",
      x: j.x + j.w + 8,
      y: j.y,
      length: j.h,
      value: Math.round(j.h),
      source: "peer"
    }
  ), { x: A, y: E, w: b, h: x, guides: J, sizeGuides: V };
}
function Ot(e, t, s) {
  if (e.length < 1) return;
  const a = e.length === 1 ? { x: 0, y: 0, w: s.width, h: s.height } : Ve(e);
  if (a)
    for (const r of e)
      t === "left" && (r.x = a.x), t === "center" && (r.x = a.x + (a.w - r.w) / 2), t === "right" && (r.x = a.x + a.w - r.w), t === "top" && (r.y = a.y), t === "middle" && (r.y = a.y + (a.h - r.h) / 2), t === "bottom" && (r.y = a.y + a.h - r.h);
}
function Nt(e, t) {
  if (e.length < 3) return;
  const s = [...e].sort((c, f) => c[t] - f[t]), a = t === "x" ? "w" : "h", r = s[0][t], i = s.at(-1)[t] + s.at(-1)[a], l = (i - r - s.reduce((c, f) => c + f[a], 0)) / (s.length - 1);
  let n = r;
  for (const c of s)
    c[t] = n, n += c[a] + l;
}
function Pt(e, t, s) {
  const a = s.w / t.w, r = s.h / t.h;
  for (const i of e)
    i.x = s.x + (i.x - t.x) * a, i.y = s.y + (i.y - t.y) * r, i.w = Math.max(20, i.w * a), i.h = Math.max(20, i.h * r);
}
function Dt(e, t, s, a, r = "contain") {
  if (r === "stretch") return { x: s / e, y: a / t };
  const i = r === "cover" ? Math.max(s / e, a / t) : r === "width" ? s / e : Math.min(s / e, a / t);
  return { x: i, y: i };
}
let qe;
function _() {
  return qe ||= new Promise((e, t) => {
    const s = indexedDB.open("astra-screen-studio", 1);
    s.onupgradeneeded = () => {
      for (const a of ["projects", "assets", "snapshots", "settings"])
        s.result.objectStoreNames.contains(a) || s.result.createObjectStore(a, { keyPath: "id" });
    }, s.onsuccess = () => e(s.result), s.onerror = () => t(s.error);
  });
}
async function Z(e, t) {
  const s = await _();
  return new Promise((a, r) => {
    const i = s.transaction(e).objectStore(e).get(t);
    i.onsuccess = () => a(i.result), i.onerror = () => r(i.error);
  });
}
async function Y(e) {
  const t = await _();
  return new Promise((s, a) => {
    const r = t.transaction(e).objectStore(e).getAll();
    r.onsuccess = () => s(r.result), r.onerror = () => a(r.error);
  });
}
async function G(e, t) {
  const s = await _();
  return new Promise((a, r) => {
    const i = s.transaction(e, "readwrite");
    i.objectStore(e).put(t), i.oncomplete = () => a(t), i.onerror = () => r(i.error);
  });
}
async function K(e, t) {
  const s = await _();
  return new Promise((a, r) => {
    const i = s.transaction(e, "readwrite");
    i.objectStore(e).delete(t), i.oncomplete = () => a(), i.onerror = () => r(i.error);
  });
}
function He(e) {
  const t = new DOMParser().parseFromString(e, "image/svg+xml");
  if (t.querySelector("parsererror") || t.documentElement.tagName.toLowerCase() !== "svg")
    throw Error("SVG 文件格式不正确");
  for (const s of [
    ...t.querySelectorAll(
      "script,foreignObject,iframe,object,embed,audio,video,animate,set,animateMotion,animateTransform"
    )
  ])
    s.remove();
  for (const s of [t.documentElement, ...t.querySelectorAll("*")])
    for (const a of [...s.attributes])
      (/^on/i.test(a.name) || /href$/i.test(a.name) && !a.value.startsWith("#") || /url\(/i.test(a.value) && !/url\(#[a-z0-9_-]+\)/i.test(a.value) || /javascript:/i.test(a.value)) && s.removeAttribute(a.name);
  return new XMLSerializer().serializeToString(t.documentElement);
}
async function Ye(e) {
  const t = (e.name.split(".").at(-1) || "").toLowerCase();
  if (!["glb", "gltf", "png", "jpg", "jpeg", "webp", "gif", "mp4", "webm", "svg"].includes(t))
    throw Error("支持 GLB、glTF、图片、视频与 SVG");
  if (e.size > 50 * 1024 * 1024) throw Error("单个素材最大 50 MB");
  let s = e;
  t === "svg" && (s = new Blob([He(await e.text())], { type: "image/svg+xml" }));
  const a = ["glb", "gltf"].includes(t) ? "model" : ["mp4", "webm"].includes(t) ? "video" : t === "svg" ? "svg" : "image", r = {
    id: crypto.randomUUID(),
    name: e.name,
    type: a,
    size: s.size,
    createdAt: Date.now(),
    blob: s,
    mime: s.type || "application/octet-stream"
  };
  return await G("assets", r), r;
}
async function Ke(e) {
  const t = {};
  try {
    for (const s of e) {
      const a = await Z("assets", s.id);
      a?.blob ? t[s.id] = URL.createObjectURL(a.blob) : s.url && (t[s.id] = s.url);
    }
    return t;
  } catch (s) {
    throw Object.values(t).filter((a) => a.startsWith("blob:")).forEach(URL.revokeObjectURL), s;
  }
}
function Mt(e) {
  if (!e) return;
  const t = Array.isArray(e) ? e : Object.values(e);
  for (const s of t)
    typeof s == "string" && s.startsWith("blob:") && typeof URL < "u" && URL.revokeObjectURL(s);
}
function Xe() {
  return {
    async getActiveProjectId() {
      const e = await Z("settings", "active");
      return e?.value ? String(e.value) : null;
    },
    async setActiveProjectId(e) {
      await G("settings", { id: "active", value: e });
    },
    async getProject(e) {
      return await Z("projects", e) || null;
    },
    async saveProject(e) {
      await G("projects", e);
    },
    async listProjects() {
      return await Y("projects");
    },
    async deleteProject(e) {
      await K("projects", e);
    },
    async listSnapshots(e) {
      return (await Y("snapshots")).filter((s) => s.projectId === e);
    },
    async saveSnapshot(e) {
      await G("snapshots", e);
    },
    async deleteSnapshot(e) {
      await K("snapshots", e);
    },
    async listAssets() {
      return await Y("assets");
    },
    async uploadAsset(e) {
      return await Ye(e);
    },
    async deleteAsset(e) {
      await K("assets", e);
    },
    async resolveAssets(e) {
      return await Ke(e);
    }
  };
}
function Bt(e = {}) {
  const t = String(e.baseUrl || "/api/astra").replace(/\/+$/, ""), s = () => typeof e.headers == "function" ? e.headers() : e.headers || {};
  async function a(r, i = {}) {
    const l = r.startsWith("http") ? r : `${t}${r}`;
    if (typeof e.fetcher == "function")
      return await e.fetcher(l, {
        ...i,
        headers: { ...s(), ...i.headers || {} }
      });
    const n = await fetch(l, {
      ...i,
      headers: {
        ...i.body instanceof FormData ? {} : { "Content-Type": "application/json" },
        ...s(),
        ...i.headers || {}
      }
    });
    if (!n.ok) throw Error(`存储接口请求失败 (${n.status})`);
    return n.status === 204 ? null : await n.json();
  }
  return {
    async getActiveProjectId() {
      return null;
    },
    async setActiveProjectId() {
    },
    async getProject(r) {
      return await a(`/projects/${encodeURIComponent(r)}`);
    },
    async saveProject(r) {
      await a(`/projects/${encodeURIComponent(r.id)}`, {
        method: "PUT",
        body: JSON.stringify(r)
      });
    },
    async listProjects() {
      const r = await a("/projects");
      return Array.isArray(r) ? r : r?.items || [];
    },
    async deleteProject(r) {
      await a(`/projects/${encodeURIComponent(r)}`, { method: "DELETE" });
    },
    async listSnapshots(r) {
      const i = await a(`/projects/${encodeURIComponent(r)}/snapshots`);
      return Array.isArray(i) ? i : i?.items || [];
    },
    async saveSnapshot(r) {
      await a(`/projects/${encodeURIComponent(r.projectId)}/snapshots`, {
        method: "POST",
        body: JSON.stringify(r)
      });
    },
    async deleteSnapshot(r) {
      await a(`/snapshots/${encodeURIComponent(r)}`, { method: "DELETE" });
    },
    async listAssets() {
      const r = await a("/assets");
      return Array.isArray(r) ? r : r?.items || [];
    },
    async uploadAsset(r) {
      const i = new FormData();
      i.append("file", r);
      const l = e.uploadUrl || "/assets";
      return await a(l, { method: "POST", body: i });
    },
    async deleteAsset(r) {
      await a(`/assets/${encodeURIComponent(r)}`, { method: "DELETE" });
    },
    async resolveAssets(r) {
      const i = {};
      for (const l of r || [])
        l?.id && l.url && (i[l.id] = l.url);
      return i;
    }
  };
}
const me = /* @__PURE__ */ Symbol("astra-context"), Lt = (
  /** @type {Required<AstraFeatureFlags>} */
  {
    ai: !1,
    templates: !0,
    headerStudio: !0,
    codeEditor: !0,
    publish: !1,
    projects: !0,
    snapshots: !0,
    export: !0
  }
), Ut = (
  /** @type {Required<AstraFeatureFlags>} */
  {
    ai: !0,
    templates: !0,
    headerStudio: !0,
    codeEditor: !0,
    publish: !0,
    projects: !0,
    snapshots: !0,
    export: !0
  }
);
let Ze;
function Qe() {
  return Ze ||= Xe();
}
function et(e = {}) {
  const t = le() ? he(me, null) : null, s = typeof e.assetBaseUrl == "string" && e.assetBaseUrl ? e.assetBaseUrl : t?.assetBaseUrl || be() || "", a = t?.components || e.components ? { ...t?.components || {}, ...e.components || {} } : null;
  return {
    storage: e.storage || t?.storage || Qe(),
    request: e.request || t?.request,
    transformResponse: e.transformResponse || t?.transformResponse,
    assetBaseUrl: s,
    registry: e.registry || t?.registry || C,
    components: a,
    resolveComponent: e.resolveComponent || t?.resolveComponent,
    features: {
      ...t?.features || {},
      ...e.features || {}
    },
    uiTheme: e.uiTheme || t?.uiTheme,
    onAction: e.onAction || t?.onAction
  };
}
function zt(e = {}) {
  const t = et(e);
  if (typeof e.assetBaseUrl == "string" && e.assetBaseUrl && ye(e.assetBaseUrl), Array.isArray(e.widgets))
    for (const s of e.widgets)
      t.registry.registerWidget(s);
  return le() && pe(me, t), t;
}
export {
  W as $,
  me as A,
  Pt as B,
  ye as C,
  Lt as D,
  v as E,
  Tt as F,
  jt as G,
  At as H,
  X as I,
  yt as J,
  et as K,
  Rt as L,
  H as M,
  B as N,
  M as O,
  _e as P,
  re as Q,
  Pe as R,
  dt as S,
  Me as T,
  De as U,
  Se as V,
  ot as W,
  nt as X,
  Ne as Y,
  Oe as Z,
  we as _,
  Ut as a,
  rt as a0,
  lt as a1,
  at as a2,
  ct as a3,
  $ as a4,
  ft as a5,
  Be as a6,
  Le as a7,
  ne as a8,
  ut as a9,
  mt as aa,
  de as ab,
  pt as ac,
  Ue as ad,
  Z as ae,
  G as af,
  ge as ag,
  st as ah,
  ht as ai,
  He as aj,
  Ot as b,
  it as c,
  Et as d,
  St as e,
  Ve as f,
  L as g,
  We as h,
  Bt as i,
  Xe as j,
  Je as k,
  ze as l,
  C as m,
  Nt as n,
  Dt as o,
  be as p,
  vt as q,
  bt as r,
  wt as s,
  xt as t,
  kt as u,
  Ct as v,
  zt as w,
  gt as x,
  Mt as y,
  It as z
};
