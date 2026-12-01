import { h as v } from "vue";
import { E as A } from "./context-DoCWroS7.js";
const j = (i) => i.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var u = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
const R = ({ size: i, strokeWidth: e = 2, absoluteStrokeWidth: a, color: o, iconNode: c, name: s, class: m, ...h }, { slots: t }) => v(
  "svg",
  {
    ...u,
    width: i || u.width,
    height: i || u.height,
    stroke: o || u.stroke,
    "stroke-width": a ? Number(e) * 24 / Number(i) : e,
    class: ["lucide", `lucide-${j(s ?? "icon")}`],
    ...h
  },
  [...c.map((p) => v(...p)), ...t.default ? [t.default()] : []]
);
const w = (i, e) => (a, { slots: o }) => v(
  R,
  {
    ...a,
    iconNode: e,
    name: i
  },
  o
);
const H = w("ArrowUpRightIcon", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const I = w("XIcon", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), y = {
  "Hainan Province": "海南",
  "Taiwan Province": "台湾",
  "Guangxi Zhuang Autonomous Region": "广西",
  "Fujian Province": "福建",
  "Yunnan Province": "云南",
  "Guizhou Province": "贵州",
  "Jiangxi Province": "江西",
  "Hunan Province": "湖南",
  "Zhejiang Province": "浙江",
  "Shanghai Municipality": "上海",
  "Chongqing Municipality": "重庆",
  "Hubei Province": "湖北",
  "Sichuan Province": "四川",
  "Anhui Province": "安徽",
  "Jiangsu Province": "江苏",
  "Henan Province": "河南",
  "Tibet Autonomous Region": "西藏",
  "Shandong Province": "山东",
  "Qinghai Province": "青海",
  "Ningxia Ningxia Hui Autonomous Region": "宁夏",
  "Shaanxi Province": "陕西",
  "Tianjin Municipality": "天津",
  "Shanxi Province": "山西",
  "Beijing Municipality": "北京",
  "Gansu Province": "甘肃",
  "Hebei Province": "河北",
  "Liaoning Province": "辽宁",
  "Jilin Province": "吉林",
  "Xinjiang Uyghur Autonomous Region": "新疆",
  "Inner Mongolia Autonomous Region": "内蒙古",
  "Heilongjiang Province": "黑龙江",
  "Macau Special Administrative Region": "澳门",
  "Hong Kong Special Administrative Region": "香港",
  "Guangzhou Province": "广东"
}, g = /* @__PURE__ */ new Map();
async function S(i = "china") {
  const e = i === "japan" ? "japan-prefectures" : "china-provinces";
  return g.has(e) || g.set(
    e,
    fetch(A("/assets/maps/" + e + ".geojson")).then((a) => {
      if (!a.ok) throw Error("行政区数据加载失败");
      return a.json();
    }).catch((a) => {
      throw g.delete(e), a;
    })
  ), g.get(e);
}
function X(i, e = "all") {
  const a = i.features.filter(
    (n) => e === "all" || n.properties.shapeName === e || y[n.properties.shapeName] === e
  );
  if (!a.length) throw Error("没有匹配的行政区");
  const o = ([n, r]) => [
    n,
    Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, r)) * Math.PI / 360)) * 180 / Math.PI
  ], c = (n) => n.geometry.type === "Polygon" ? [n.geometry.coordinates] : n.geometry.coordinates, s = a.flatMap((n) => c(n).flatMap((r) => r.flatMap((l) => l.map(o)))), m = s.map((n) => n[0]), h = s.map((n) => n[1]), t = Math.min(...m), p = Math.max(...m), P = Math.min(...h), M = Math.max(...h), d = 56 / Math.max(p - t, M - P);
  return a.map((n) => ({
    name: y[n.properties.shapeName] || n.properties.shapeName,
    polygons: c(n).map(
      (r) => r.map(
        (l) => l.map((x) => {
          const [f, k] = o(x);
          return [(f - (t + p) / 2) * d, (k - (P + M) / 2) * d];
        })
      )
    )
  }));
}
export {
  H as A,
  I as X,
  y as a,
  w as c,
  S as l,
  X as p
};
