import { defineAsyncComponent as O, ref as h, computed as j, onMounted as q, watch as T, onBeforeUnmount as N, openBlock as m, createElementBlock as p, Fragment as M, createElementVNode as u, toDisplayString as g, createCommentVNode as F, withModifiers as R, createVNode as V, unref as E } from "vue";
const D = { class: "aw-map" }, U = {
  key: 0,
  class: "aw-map-note"
}, Z = {
  key: 1,
  class: "aw-map-popover"
}, G = {
  __name: "MapScene",
  props: {
    node: Object,
    theme: Object,
    playing: Boolean,
    assets: Object,
    interactive: Boolean
  },
  emits: ["action"],
  setup(r, { emit: B }) {
    const A = O(() => import("./SpatialScene-DAv4fzvR.js").then((n) => n.S)), t = r, b = B, s = h(), l = h(""), i = h(null);
    let e, v, f, y = 0;
    const x = j(() => !!t.node.props.mapToken), C = matchMedia("(prefers-reduced-motion: reduce)").matches;
    async function k() {
      if (!(!x.value || !s.value)) {
        l.value = "";
        try {
          let c = function(a) {
            f = requestAnimationFrame(c), !(document.hidden || !t.playing || !o.autoRotate || C || a - y < 50 || e.isMoving()) && (y = a, e.rotateTo(e.getBearing() + o.rotateSpeed * 0.18, { duration: 0 }));
          };
          const { default: n } = await import("mapbox-gl");
          if (await Promise.resolve({              }), !s.value) return;
          const o = t.node.props;
          e = new n.Map({
            container: s.value,
            accessToken: o.mapToken,
            style: o.mapStyle,
            center: [o.lng, o.lat],
            zoom: o.zoom,
            pitch: o.pitch,
            bearing: o.bearing,
            interactive: t.interactive,
            antialias: !0,
            attributionControl: !0
          }), e.on("style.load", () => {
            o.dem && !e.getSource("astra-dem") && (e.addSource("astra-dem", {
              type: "raster-dem",
              url: "mapbox://mapbox.mapbox-terrain-dem-v1",
              tileSize: 512,
              maxzoom: 14
            }), e.setTerrain({ source: "astra-dem", exaggeration: 1.5 })), o.buildings && e.getSource("composite") && !e.getLayer("astra-buildings") && e.addLayer({
              id: "astra-buildings",
              source: "composite",
              "source-layer": "building",
              filter: ["==", "extrude", "true"],
              type: "fill-extrusion",
              minzoom: 14,
              paint: {
                "fill-extrusion-color": t.theme.accent,
                "fill-extrusion-height": ["coalesce", ["get", "height"], 8],
                "fill-extrusion-base": ["coalesce", ["get", "min_height"], 0],
                "fill-extrusion-opacity": 0.45
              }
            }), e.setFog({
              color: t.theme.bg,
              "high-color": t.theme.bg,
              "space-color": t.theme.bg,
              "horizon-blend": 0.08
            });
          }), e.on(
            "error",
            (a) => l.value = a.error?.message?.includes("access token") ? "Mapbox Token 无效，请检查授权域名与权限" : "地图资源加载失败，请检查 Token、网络与样式地址"
          ), e.on("click", (a) => {
            const S = e.queryRenderedFeatures(a.point), w = S.find((L) => L.properties?.name) || S[0], d = {
              name: w?.properties?.name || "地图选中区域",
              lng: a.lngLat.lng,
              lat: a.lngLat.lat,
              ...w?.properties
            };
            i.value = d, e.flyTo({ center: [d.lng, d.lat], zoom: Math.max(16, e.getZoom()), duration: 1400 }), b("action", "click", d);
          }), v = new ResizeObserver(() => e?.resize()), v.observe(s.value), f = requestAnimationFrame(c);
        } catch (n) {
          l.value = "Mapbox 初始化失败：" + n.message;
        }
      }
    }
    function z() {
      cancelAnimationFrame(f), v?.disconnect(), e?.remove(), e = null;
    }
    return q(k), T(
      () => [
        t.node.props.mapToken,
        t.node.props.mapStyle,
        t.node.props.dem,
        t.node.props.buildings
      ],
      () => {
        z(), k();
      }
    ), T(
      () => [
        t.node.props.lng,
        t.node.props.lat,
        t.node.props.zoom,
        t.node.props.pitch,
        t.node.props.bearing
      ],
      () => {
        const n = t.node.props;
        e?.flyTo({
          center: [n.lng, n.lat],
          zoom: n.zoom,
          pitch: n.pitch,
          bearing: n.bearing,
          duration: 1600
        });
      }
    ), N(z), (n, o) => (m(), p("div", D, [
      x.value ? (m(), p(M, { key: 0 }, [
        u("div", {
          ref_key: "host",
          ref: s,
          class: "aw-map-host"
        }, null, 512),
        l.value ? (m(), p("div", U, g(l.value), 1)) : F("", !0),
        i.value ? (m(), p("div", Z, [
          u("button", {
            onClick: o[0] || (o[0] = R((c) => i.value = null, ["stop"]))
          }, "×"),
          u("strong", null, g(i.value.name), 1),
          u("small", null, g(i.value.lng.toFixed(4)) + ", " + g(i.value.lat.toFixed(4)), 1)
        ])) : F("", !0)
      ], 64)) : (m(), p(M, { key: 1 }, [
        V(E(A), {
          node: r.node,
          theme: r.theme,
          playing: r.playing,
          assets: r.assets,
          interactive: r.interactive,
          onAction: o[1] || (o[1] = (...c) => b("action", ...c))
        }, null, 8, ["node", "theme", "playing", "assets", "interactive"]),
        o[2] || (o[2] = u("div", { class: "aw-map-note" }, " 概念白模地图 · 在右侧配置公开 Mapbox Token 连接地理数据 ", -1))
      ], 64))
    ]));
  }
};
export {
  G as default
};
