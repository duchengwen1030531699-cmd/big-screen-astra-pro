import { ref as G, onMounted as _, watch as B, onBeforeUnmount as F, openBlock as T, createElementBlock as E } from "vue";
import { e as m } from "./ScreenPlayer-DRfxYDa_.js";
import * as y from "echarts/core";
import { LineChart as O, BarChart as P, PieChart as H, RadarChart as j, GaugeChart as D, ScatterChart as U, HeatmapChart as V, FunnelChart as q, TreemapChart as I, SankeyChart as J } from "echarts/charts";
import { TooltipComponent as K, GridComponent as Q, LegendComponent as X, RadarComponent as Y, VisualMapComponent as Z, TitleComponent as $ } from "echarts/components";
import { CanvasRenderer as ee } from "echarts/renderers";
const te = ["aria-label"], ne = {
  __name: "AdvancedChart",
  props: { node: Object, rows: Array, theme: Object, playing: Boolean },
  emits: ["action"],
  setup(L, { emit: M }) {
    y.use([
      O,
      P,
      H,
      j,
      D,
      U,
      V,
      q,
      I,
      J,
      K,
      Q,
      X,
      Y,
      Z,
      $,
      ee
    ]);
    const i = L, A = M, S = G();
    let u, w, v;
    const N = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function W() {
      const a = i.node, r = a.props, x = r.chartDesign || "default", h = a.data.fields, d = i.rows || [], p = d.map((e) => String(m(e, h.name) ?? "")), s = d.map((e) => Number(m(e, h.value)) || 0), z = d.map((e) => Number(m(e, h.secondary)) || 0), n = a.style.accent || i.theme.accent, g = r.chartPalette === "mono" ? [n] : i.theme.palette, c = i.theme.muted, f = {
        axisLine: { show: !1 },
        axisTick: { show: !1 },
        axisLabel: {
          color: c,
          fontSize: 11 * a.style.fontSize / 14,
          margin: 12,
          hideOverlap: !0
        },
        splitLine: { show: r.grid, lineStyle: { color: i.theme.text + "0c", type: "dashed" } }
      };
      let t = {
        animation: i.playing && !N,
        animationDuration: 650,
        color: g,
        textStyle: { fontFamily: a.style.fontFamily || "Inter,PingFang SC,sans-serif", color: c },
        tooltip: {
          trigger: "axis",
          backgroundColor: i.theme.panel,
          borderColor: n + "33",
          textStyle: { color: i.theme.text, fontSize: 12 },
          confine: !0
        },
        grid: { top: 16, left: 10, right: 12, bottom: 8, containLabel: !0 },
        legend: {
          show: r.legend,
          bottom: 0,
          right: 8,
          textStyle: { color: c, fontSize: 10 * a.style.fontSize / 14 },
          itemWidth: 12,
          itemHeight: 5
        },
        xAxis: { ...f, type: "category", data: p, boundaryGap: !1 },
        yAxis: { ...f, type: "value", splitNumber: 3 },
        series: []
      };
      r.legend && (t.grid.bottom = 30), a.h < 260 && (t.grid.top = 8, t.yAxis.splitNumber = 2), a.h < 200 && (t.yAxis.show = !1, t.grid.left = 0, t.grid.right = 8, t.grid.top = 4, t.grid.bottom = r.legend ? 24 : 4);
      const k = (e, o, l) => ({
        name: o,
        type: "line",
        data: e,
        smooth: r.smooth,
        showSymbol: !1,
        lineStyle: { width: 2, color: l },
        itemStyle: { color: l },
        ...a.type === "area" ? {
          areaStyle: {
            color: new y.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: l + "48" },
              { offset: 1, color: l + "00" }
            ])
          }
        } : {}
      });
      ["line", "area"].includes(a.type) && (t.series = [
        k(s, r.seriesName, n),
        ...z.some((e) => e) ? [k(z, r.secondaryName, g[1] || n)] : []
      ]), ["bar", "stack", "hbar"].includes(a.type) && (t.xAxis.boundaryGap = !0, t.series = [
        {
          name: r.seriesName,
          type: "bar",
          barMaxWidth: 18,
          stack: a.type === "stack" ? "total" : void 0,
          data: s,
          itemStyle: {
            borderRadius: a.type === "stack" ? 0 : [3, 3, 0, 0],
            color: new y.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: n },
              { offset: 1, color: n + "44" }
            ])
          }
        }
      ], a.type === "stack" && t.series.push({
        name: r.secondaryName,
        type: "bar",
        stack: "total",
        data: z,
        barMaxWidth: 18,
        itemStyle: { color: g[1] }
      }), a.type === "hbar" && (t.xAxis = { ...f, type: "value", show: !1 }, t.yAxis = {
        ...f,
        type: "category",
        inverse: !0,
        data: p,
        splitLine: { show: !1 }
      }, t.series[0].showBackground = !0, t.series[0].backgroundStyle = { color: i.theme.text + "08", borderRadius: 3 }, t.series[0].itemStyle = { color: n, borderRadius: 3 }, t.series[0].label = {
        show: !0,
        position: "right",
        fontSize: 11,
        color: i.theme.text
      }, t.grid.right = 42, t.legend.show = !1));
      const b = () => {
        delete t.xAxis, delete t.yAxis, delete t.grid, t.tooltip.trigger = "item";
      };
      if (["donut", "pie"].includes(a.type)) {
        b();
        const e = s.reduce((o, l) => o + l, 0);
        t.legend = {
          show: r.legend,
          orient: "vertical",
          right: 0,
          top: "middle",
          textStyle: { color: c, fontSize: 11 },
          itemWidth: 7,
          itemHeight: 7,
          itemGap: 14
        }, t.series = [
          {
            type: "pie",
            radius: a.type === "donut" ? ["58%", "72%"] : ["20%", "74%"],
            roseType: a.type === "pie" ? "area" : void 0,
            center: [r.legend ? "32%" : "50%", "50%"],
            avoidLabelOverlap: !0,
            label: { show: !1 },
            itemStyle: { borderColor: i.theme.panel, borderWidth: 4, borderRadius: 4 },
            data: s.map((o, l) => ({ name: p[l], value: o }))
          }
        ], a.type === "donut" && (t.title = {
          text: r.centerValue || e.toLocaleString(),
          subtext: r.centerLabel || "设备总数",
          left: r.legend ? "30%" : "48%",
          top: "37%",
          textAlign: "center",
          textStyle: { fontSize: 25, fontWeight: 500, color: i.theme.text },
          subtextStyle: { fontSize: 10, color: c }
        });
      }
      if (a.type === "radar" && (b(), t.radar = {
        indicator: p.map((e) => ({
          name: e,
          max: r.radarMax || Math.max(...s) * 1.25 || 100
        })),
        axisName: { color: c, fontSize: 11 },
        splitLine: { lineStyle: { color: i.theme.text + "12" } },
        splitArea: { areaStyle: { color: [i.theme.text + "03", "transparent"] } },
        axisLine: { lineStyle: { color: i.theme.text + "12" } }
      }, t.series = [
        {
          type: "radar",
          data: [{ name: r.seriesName, value: s }],
          lineStyle: { width: 2 },
          symbolSize: 3,
          areaStyle: { opacity: 0.16 }
        }
      ], t.legend.show = !1), a.type === "gauge" && (b(), t.series = [
        {
          type: "gauge",
          radius: "88%",
          startAngle: 220,
          endAngle: -40,
          min: 0,
          max: 100,
          progress: { show: !0, width: 10, roundCap: !0 },
          axisLine: { lineStyle: { width: 10, color: [[1, i.theme.text + "10"]] } },
          axisTick: { show: !1 },
          splitLine: { show: !1 },
          axisLabel: { color: c, distance: 18, fontSize: 9 },
          pointer: { show: !1 },
          anchor: { show: !1 },
          detail: {
            valueAnimation: !0,
            color: i.theme.text,
            fontSize: 36,
            offsetCenter: [0, "5%"],
            formatter: "{value}%"
          },
          title: { show: !1 },
          data: [{ value: Math.min(100, d.length ? s[0] : r.value ?? 78) }]
        }
      ], t.legend.show = !1), a.type === "scatter" && (t.xAxis = { ...f, type: "value" }, t.series = [
        {
          type: "scatter",
          symbolSize: (e) => Math.max(8, Math.min(32, e[1] / 10)),
          itemStyle: { opacity: 0.7 },
          data: d.map((e, o) => [Number(e.x ?? o * 16 + 4), Number(m(e, h.value)) || 0])
        }
      ], t.legend.show = !1), a.type === "heatmap" && (t.xAxis = {
        ...f,
        type: "category",
        data: r.xCategories || ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
        splitLine: { show: !1 }
      }, t.yAxis = {
        ...f,
        type: "category",
        data: r.yCategories || ["凌晨", "上午", "中午", "下午", "夜间"],
        splitLine: { show: !1 }
      }, t.visualMap = {
        show: !1,
        min: 0,
        max: 100,
        inRange: { color: [i.theme.panel, n] }
      }, t.series = [
        {
          type: "heatmap",
          data: d.some((e) => e.x !== void 0 && e.y !== void 0) ? d.map((e) => [Number(e.x), Number(e.y), Number(m(e, h.value)) || 0]) : Array.from({ length: 35 }, (e, o) => [
            o % 7,
            Math.floor(o / 7),
            s[o % s.length] % 100 || 0
          ]),
          itemStyle: { borderColor: i.theme.bg, borderWidth: 3 }
        }
      ], t.legend.show = !1), a.type === "funnel" && (b(), t.series = [
        {
          type: "funnel",
          left: "10%",
          top: 8,
          bottom: 12,
          width: "80%",
          gap: 4,
          sort: "descending",
          label: { color: i.theme.text, fontSize: 11, position: "inside" },
          itemStyle: { borderWidth: 0 },
          data: s.map((e, o) => ({ name: p[o], value: e }))
        }
      ], t.legend.show = !1), a.type === "treemap" && (b(), t.series = [
        {
          type: "treemap",
          width: "100%",
          height: "100%",
          roam: !1,
          breadcrumb: { show: !1 },
          label: { color: i.theme.text, fontSize: 12 },
          itemStyle: { borderColor: i.theme.bg, borderWidth: 3, gapWidth: 3 },
          data: d.map((e) => ({
            name: String(m(e, h.name)),
            value: Number(m(e, h.value)),
            children: e.children
          }))
        }
      ], t.legend.show = !1), a.type === "sankey") {
        b();
        const e = d.filter((l) => l.source && l.target).map((l) => ({
          source: String(l.source),
          target: String(l.target),
          value: Number(m(l, h.value)) || 1
        })), o = e.length ? e : p.slice(1).map((l, R) => ({ source: p[0] || "来源", target: l, value: s[R + 1] }));
        t.series = [
          {
            type: "sankey",
            left: 12,
            right: 70,
            top: 18,
            bottom: 18,
            nodeWidth: 8,
            nodeGap: 24,
            emphasis: { focus: "adjacency" },
            data: [...new Set(o.flatMap((l) => [l.source, l.target]))].map((l) => ({ name: l })),
            links: o,
            lineStyle: { color: "source", curveness: 0.5, opacity: 0.2 },
            label: { color: c, fontSize: 11 },
            itemStyle: { borderWidth: 0 }
          }
        ], t.legend.show = !1;
      }
      if (x === "command" && (t.series.forEach((e) => {
        e.type === "line" && (e.lineStyle = { ...e.lineStyle, width: 2, shadowColor: n + "90", shadowBlur: 8 }), e.type === "bar" && (e.itemStyle = { ...e.itemStyle, borderRadius: 0 }, e.barMaxWidth = a.type === "hbar" ? 13 : 16);
      }), a.type === "donut" && (t.series[0].padAngle = 5, t.series[0].itemStyle = { borderWidth: 0, borderRadius: 0 }, t.series[0].radius = ["62%", "72%"])), x === "botanical" && (t.series.forEach((e) => {
        e.type === "bar" && (e.barMaxWidth = 28, e.itemStyle = {
          ...e.itemStyle,
          borderRadius: [10, 10, 2, 2],
          color: new y.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: g[1] || n },
            { offset: 1, color: n + "70" }
          ])
        }), e.type === "radar" && (e.areaStyle = { opacity: 0.3 }, e.lineStyle = { width: 1.6, color: n }, e.symbol = "circle", e.symbolSize = 5);
      }), a.type === "radar" && (t.radar = {
        ...t.radar,
        radius: "64%",
        center: ["50%", "53%"],
        shape: "circle",
        splitNumber: 3
      }), ["line", "area"].includes(a.type) && t.series.forEach((e, o) => {
        e.lineStyle = { ...e.lineStyle, width: o ? 1 : 2 }, o && (e.lineStyle.type = "dashed");
      })), x === "precision") {
        if (t.series.forEach((e) => {
          e.type === "bar" && (e.itemStyle = {
            ...e.itemStyle,
            borderRadius: 0,
            color: e.name === r.secondaryName ? g[2] : n
          }, e.barMaxWidth = 24), e.type === "line" && (e.smooth = !1);
        }), a.type === "gauge") {
          const e = t.series[0];
          e.startAngle = 225, e.endAngle = -45, e.radius = "83%", e.progress = { show: !0, width: 8, roundCap: !1 }, e.axisLine.lineStyle.width = 8, e.splitNumber = 5, e.axisTick = {
            show: !0,
            distance: -18,
            length: 3,
            lineStyle: { color: n + "55", width: 1 }
          }, e.splitLine = {
            show: !0,
            distance: -20,
            length: 7,
            lineStyle: { color: n + "80", width: 1 }
          }, e.axisLabel = { color: c, distance: 14, fontSize: 9 }, e.detail = { ...e.detail, fontSize: 33, offsetCenter: [0, "5%"] }, e.title = { show: !0, offsetCenter: [0, "38%"], color: c, fontSize: 10 }, e.data[0].name = r.centerLabel || d[0]?.name || "运行指数";
        }
        a.type === "heatmap" && (t.grid = { top: 5, left: 5, right: 2, bottom: 2, containLabel: !0 }, t.visualMap.inRange.color = [i.theme.panel, "#706244", n], t.series[0].itemStyle = {
          borderColor: i.theme.panel,
          borderWidth: 4,
          borderRadius: 2
        }), a.type === "sankey" && (t.series[0].nodeWidth = 5, t.series[0].nodeGap = 14, t.series[0].lineStyle = { color: "gradient", curveness: 0.45, opacity: 0.33 }, t.series[0].label.fontSize = 10, t.series[0].levels = [
          { depth: 0, label: { position: "right" } },
          { depth: 1, label: { position: "right" } },
          { depth: 2, label: { position: "left" } }
        ]);
      }
      if (x === "orbital" && (t.series.forEach((e) => {
        e.type === "line" && (e.smooth = 0.45, e.lineStyle = { ...e.lineStyle, width: 2 }, e.areaStyle = {
          color: new y.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: n + "26" },
            { offset: 1, color: n + "00" }
          ])
        }), e.type === "bar" && a.type === "hbar" && (e.barMaxWidth = 8, e.itemStyle = {
          borderRadius: 6,
          color: new y.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: g[1] },
            { offset: 1, color: n }
          ])
        });
      }), a.type === "donut" && (t.series[0].radius = ["66%", "74%"], t.series[0].padAngle = 6, t.series[0].itemStyle = { borderWidth: 0, borderRadius: 8 }, t.title.textStyle.fontSize = 23, t.legend.itemGap = 16)), a.type === "gauge") {
        const e = t.series[0], o = S.value?.clientHeight || 200;
        e.detail.fontSize = Math.min(e.detail.fontSize, Math.max(16, o * 0.16)), e.axisLabel.show = o > 150, e.title.show = e.title.show && o > 130;
      }
      return t;
    }
    function C() {
      cancelAnimationFrame(v), v = requestAnimationFrame(
        () => u?.setOption(W(), { notMerge: !0, lazyUpdate: !0 })
      );
    }
    return _(() => {
      u = y.init(S.value, null, {
        renderer: "canvas",
        devicePixelRatio: Math.min(devicePixelRatio, 1.5)
      }), u.on("click", (a) => A("action", "click", { ...a.data, name: a.name, value: a.value })), u.on(
        "mouseover",
        (a) => A("action", "hover", { ...a.data, name: a.name, value: a.value })
      ), w = new ResizeObserver(() => {
        u?.resize(), C();
      }), w.observe(S.value), C();
    }), B(() => [i.node.props, i.node.style, i.rows, i.theme, i.playing], C, {
      deep: !0
    }), F(() => {
      cancelAnimationFrame(v), w?.disconnect(), u?.dispose();
    }), (a, r) => (T(), E("div", {
      ref_key: "host",
      ref: S,
      class: "aw-chart",
      role: "img",
      "aria-label": L.node.props.title + "图表"
    }, null, 8, te));
  }
};
export {
  ne as default
};
