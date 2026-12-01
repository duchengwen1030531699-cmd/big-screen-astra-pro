import { ref as f, onMounted as R, watch as C, onBeforeUnmount as U, openBlock as b, createElementBlock as g, createElementVNode as t, toDisplayString as n, withModifiers as y, createCommentVNode as S, unref as W, createTextVNode as k } from "vue";
import * as d from "leaflet";
const D = ["data-map-ready"], q = { class: "aw-gis-heading" }, H = {
  key: 0,
  class: "aw-gis-layers",
  "aria-label": "GIS 底图"
}, J = ["aria-pressed"], K = ["aria-pressed"], Q = {
  key: 1,
  class: "aw-gis-zoom"
}, X = {
  key: 2,
  class: "aw-gis-offline",
  role: "status"
}, Y = {
  key: 3,
  class: "aw-gis-detail"
}, ee = {
  __name: "LeafletScene",
  props: {
    node: Object,
    rows: Array,
    theme: Object,
    interactive: Boolean,
    playing: Boolean
  },
  emits: ["action"],
  setup(w, { emit: j }) {
    const o = w, M = j, h = f(), m = f(o.node.props.tileLayer || "satellite"), r = f(null), N = f(!1), G = f(!1);
    let a, p, x, z, T = 0, Z = !1;
    const A = {
      satellite: {
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        attribution: "Imagery © Esri, Maxar, Earthstar Geographics, GIS User Community",
        maxNativeZoom: 19
      },
      street: {
        url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>',
        maxNativeZoom: 19
      }
    };
    function v(i) {
      if (m.value = i, N.value = !1, T = 0, !a) return;
      p?.remove();
      const e = A[i] || A.satellite;
      p = d.tileLayer(e.url, {
        attribution: e.attribution,
        maxZoom: 20,
        maxNativeZoom: e.maxNativeZoom,
        keepBuffer: 1,
        updateWhenIdle: !0,
        crossOrigin: !0
      }), p.on("tileerror", () => {
        ++T >= 3 && (N.value = !0);
      }), p.on("tileload", () => {
        N.value = !1;
      }), p.addTo(a);
    }
    function B() {
      r.value = null, a?.flyTo([o.node.props.lat, o.node.props.lng], o.node.props.zoom, {
        duration: 0.8
      });
    }
    function E() {
      if (!a || (x?.remove(), x = d.layerGroup().addTo(a), o.node.props.gisOverlays === !1)) return;
      const { lat: i, lng: e } = o.node.props, s = (o.rows || o.node.data?.rows)?.filter(
        (c) => Number.isFinite(Number(c.lat)) && Number.isFinite(Number(c.lng))
      ) || [];
      for (const [c, l] of s.slice(0, 200).entries()) {
        const I = Number(l.lat), O = Number(l.lng), L = l.status === "待复核" ? "#f3bf70" : o.theme.accent;
        if (Math.abs(I) > 85 || Math.abs(O) > 180) continue;
        const u = document.createElement("button");
        u.className = "aw-gis-marker", u.type = "button", u.style.setProperty("--marker-color", L), u.setAttribute("aria-label", "查看 " + (l.name || "监测点") + " 详情");
        const F = d.marker([I, O], {
          icon: d.divIcon({
            html: u,
            className: "aw-gis-marker-host",
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          }),
          keyboard: !1
        }).addTo(x);
        u.addEventListener("click", (V) => {
          V.stopPropagation(), r.value = { ...l, index: c + 1 }, M("action", "click", l);
        });
        const P = document.createElement("span");
        P.textContent = l.name || "监测点", F.bindTooltip(P, {
          direction: "top",
          offset: [0, -7],
          permanent: !0,
          className: "aw-gis-label"
        }), F.on("click", () => {
          r.value = { ...l, index: c + 1 }, M("action", "click", l);
        }), l.radius && d.circle([I, O], {
          radius: Math.min(3e3, Math.max(20, Number(l.radius) || 100)),
          color: L,
          weight: 1,
          dashArray: "5 7",
          fillColor: L,
          fillOpacity: 0.08,
          interactive: !1
        }).addTo(x);
      }
    }
    function $() {
      if (a)
        for (const i of [
          "dragging",
          "scrollWheelZoom",
          "doubleClickZoom",
          "touchZoom",
          "boxZoom",
          "keyboard"
        ])
          a[i]?.[o.interactive ? "enable" : "disable"]();
    }
    return R(() => {
      Z || (a = d.map(h.value, {
        center: [o.node.props.lat, o.node.props.lng],
        zoom: o.node.props.zoom,
        zoomControl: !1,
        attributionControl: !0,
        preferCanvas: !0,
        zoomAnimation: !matchMedia("(prefers-reduced-motion: reduce)").matches
      }), a.attributionControl.setPrefix(
        '<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>'
      ), v(m.value), E(), $(), z = new ResizeObserver(() => a?.invalidateSize({ pan: !1 })), z.observe(h.value), G.value = !0);
    }), C(() => o.node.props.tileLayer, v), C(
      () => [o.node.props.lat, o.node.props.lng, o.node.props.zoom],
      () => {
        B(), E();
      }
    ), C(
      () => [o.rows, o.node.data.rows, o.node.props.gisOverlays, o.theme.accent],
      E,
      { deep: !0 }
    ), C(() => o.interactive, $), U(() => {
      Z = !0, z?.disconnect(), a?.remove(), a = null;
    }), (i, e) => (b(), g("section", {
      class: "aw-leaflet-scene",
      "data-map-ready": G.value,
      "aria-label": "卫星 GIS 地图"
    }, [
      t("div", {
        ref_key: "host",
        ref: h,
        class: "aw-leaflet-host"
      }, null, 512),
      t("div", q, [
        e[6] || (e[6] = t("small", null, "GEOSPATIAL INTELLIGENCE", -1)),
        t("strong", null, n(w.node.props.sceneTitle || "空间监测 · 卫星视图"), 1),
        e[7] || (e[7] = t("span", null, "WGS 84 · 实时底图 / 演示监测数据", -1))
      ]),
      w.interactive ? (b(), g("nav", H, [
        t("button", {
          "aria-pressed": m.value === "satellite",
          onClick: e[0] || (e[0] = y((s) => v("satellite"), ["stop"]))
        }, " 卫星影像", 8, J),
        t("button", {
          "aria-pressed": m.value === "street",
          onClick: e[1] || (e[1] = y((s) => v("street"), ["stop"]))
        }, "OSM 街道", 8, K)
      ])) : S("", !0),
      w.interactive ? (b(), g("div", Q, [
        t("button", {
          "aria-label": "放大地图",
          onClick: e[2] || (e[2] = y((s) => W(a)?.zoomIn(), ["stop"]))
        }, "＋"),
        t("button", {
          "aria-label": "缩小地图",
          onClick: e[3] || (e[3] = y((s) => W(a)?.zoomOut(), ["stop"]))
        }, "−"),
        t("button", {
          "aria-label": "复位地图",
          onClick: y(B, ["stop"])
        }, "⌖")
      ])) : S("", !0),
      N.value ? (b(), g("div", X, [
        e[8] || (e[8] = k(" 底图暂时无法连接 ", -1)),
        t("button", {
          onClick: e[4] || (e[4] = (s) => v(m.value))
        }, "重新加载")
      ])) : S("", !0),
      r.value ? (b(), g("aside", Y, [
        t("button", {
          "aria-label": "关闭 GIS 详情",
          onClick: e[5] || (e[5] = (s) => r.value = null)
        }, "×"),
        t("small", null, "SENSOR / " + n(String(r.value.index).padStart(2, "0")), 1),
        t("strong", null, n(r.value.name), 1),
        t("p", null, n(r.value.status || "运行正常") + " · 演示数据", 1),
        t("dl", null, [
          t("div", null, [
            e[10] || (e[10] = t("dt", null, "水温", -1)),
            t("dd", null, [
              k(n(r.value.value), 1),
              e[9] || (e[9] = t("em", null, " °C", -1))
            ])
          ]),
          t("div", null, [
            e[12] || (e[12] = t("dt", null, "溶解氧", -1)),
            t("dd", null, [
              k(n(r.value.oxygen || "6.8"), 1),
              e[11] || (e[11] = t("em", null, " mg/L", -1))
            ])
          ])
        ]),
        t("span", null, n(Number(r.value.lat).toFixed(4)) + "° N / " + n(Number(r.value.lng).toFixed(4)) + "° E", 1)
      ])) : S("", !0),
      e[13] || (e[13] = t("div", { class: "aw-gis-key" }, [
        t("i"),
        k(" 在线监测点 "),
        t("b"),
        k(" 感知覆盖范围 · 示意")
      ], -1))
    ], 8, D));
  }
};
export {
  ee as default
};
