import { c as y } from "./createLucideIcon-CtAN6t5w.js";
import { E as j } from "./context-BTsW59Bx.js";
const H = y("ArrowUpRightIcon", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const k = y("XIcon", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), M = {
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
}, o = /* @__PURE__ */ new Map();
async function w(t = "china") {
  const a = t === "japan" ? "japan-prefectures" : "china-provinces";
  return o.has(a) || o.set(
    a,
    fetch(j("/assets/maps/" + a + ".geojson")).then((i) => {
      if (!i.ok) throw Error("行政区数据加载失败");
      return i.json();
    }).catch((i) => {
      throw o.delete(a), i;
    })
  ), o.get(a);
}
function I(t, a = "all") {
  const i = t.features.filter(
    (n) => a === "all" || n.properties.shapeName === a || M[n.properties.shapeName] === a
  );
  if (!i.length) throw Error("没有匹配的行政区");
  const c = ([n, e]) => [
    n,
    Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, e)) * Math.PI / 360)) * 180 / Math.PI
  ], s = (n) => n.geometry.type === "Polygon" ? [n.geometry.coordinates] : n.geometry.coordinates, h = i.flatMap((n) => s(n).flatMap((e) => e.flatMap((r) => r.map(c)))), p = h.map((n) => n[0]), g = h.map((n) => n[1]), m = Math.min(...p), u = Math.max(...p), v = Math.min(...g), l = Math.max(...g), P = 56 / Math.max(u - m, l - v);
  return i.map((n) => ({
    name: M[n.properties.shapeName] || n.properties.shapeName,
    polygons: s(n).map(
      (e) => e.map(
        (r) => r.map((x) => {
          const [d, f] = c(x);
          return [(d - (m + u) / 2) * P, (f - (v + l) / 2) * P];
        })
      )
    )
  }));
}
export {
  H as A,
  k as X,
  M as a,
  w as l,
  I as p
};
