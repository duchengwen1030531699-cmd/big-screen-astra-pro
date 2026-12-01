import { ref as fe, computed as lt, openBlock as Q, createElementBlock as X, withModifiers as Ie, normalizeStyle as Gt, normalizeClass as ct, createElementVNode as O, createTextVNode as Fe, createVNode as St, unref as Pt, toDisplayString as ce, createCommentVNode as ye, Fragment as Te, renderList as it, watch as le, nextTick as lo, onMounted as Ut, onBeforeUnmount as qt, createBlock as jt } from "vue";
import { E as Xe, Q as co, a7 as uo, ab as fo, ad as Wt, a6 as mo } from "./context-DoCWroS7.js";
import * as o from "three";
import { p as ho, l as po, X as go, A as vo } from "./geography-BWtv032C.js";
import { mergeGeometries as mt } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry as yo } from "three/addons/geometries/RoundedBoxGeometry.js";
import { GLTFLoader as Jt } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader as _t } from "three/addons/loaders/DRACOLoader.js";
import { F as bo } from "./focus-DRjnv0R4.js";
import { OrbitControls as wo } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment as xo } from "three/addons/environments/RoomEnvironment.js";
const dt = 0.02, At = 40, st = (c) => Math.max(dt, Math.min(At, Number(c) || dt));
function Qt(c, e) {
  const a = c.map(st);
  if (!Number.isFinite(e) || e <= 0) return a;
  const t = Math.max(...a.map((i) => dt / i)), n = Math.min(...a.map((i) => At / i)), r = Math.max(t, Math.min(n, e));
  return a.map((i) => Math.round(i * r * 1e6) / 1e6);
}
function Ba(c, e, a, t) {
  const n = c.map(st);
  return !Number.isInteger(e) || e < 0 || e > 2 || !Number.isFinite(a) ? n : t ? Qt(n, st(a) / n[e]) : (n[e] = st(a), n);
}
async function Mo(c, e, a) {
  const t = ho(await po(e.geoCountry), e.geoRegion || "all"), n = new o.Group(), r = { value: 0 }, i = [], l = [], u = [];
  c.add(n);
  const h = Math.max(0.3, Math.min(5, Number(e.geoDepth) || 1.8)), d = new o.Color(a.accent), g = new o.MeshStandardMaterial({
    color: "#103651",
    metalness: 0.65,
    roughness: 0.28,
    emissive: d,
    emissiveIntensity: 0.12
  }), A = new o.LineBasicMaterial({ color: d, transparent: !0, opacity: 0.9 });
  for (let b = 0; b < t.length; b++) {
    const m = t[b], y = new o.Group();
    n.add(y);
    const S = new o.MeshStandardMaterial({
      color: new o.Color(e.material === "white" ? "#d6e5ef" : "#255d82").lerp(
        d,
        0.1 + b % 5 * 0.055
      ),
      metalness: 0.45,
      roughness: 0.4,
      emissive: d,
      emissiveIntensity: e.material === "energy" ? 0.45 : 0.07,
      transparent: e.material === "glass",
      opacity: e.material === "glass" ? 0.58 : 1,
      depthWrite: e.material !== "glass"
    });
    e.shader && (S.onBeforeCompile = (s) => {
      s.uniforms.geoTime = r, s.fragmentShader = `uniform float geoTime;
` + s.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.2,.6,.8)*pow(max(0.,1.-abs(mod(vViewPosition.y+geoTime*2.,28.)-14.)*.7),5.)*.35;`
      );
    });
    for (const s of m.polygons) {
      const p = new o.Shape(s[0].map((E) => new o.Vector2(...E)));
      for (const E of s.slice(1))
        p.holes.push(new o.Path(E.map((T) => new o.Vector2(...T))));
      const I = new o.ExtrudeGeometry(p, {
        depth: h,
        bevelEnabled: !1,
        steps: 1,
        curveSegments: 1
      }), M = new o.Mesh(I, [S, g]);
      M.rotation.x = -Math.PI / 2, M.castShadow = !0, M.receiveShadow = !0, M.userData.poi = {
        name: m.name,
        value: 96.2 + b % 7 * 0.4,
        unit: "运行指数",
        region: m.name,
        description: "行政区矢量边界 · 指标为演示数据"
      }, y.add(M), l.push({ mesh: M, top: S });
      for (const E of s)
        y.add(
          new o.Line(
            new o.BufferGeometry().setFromPoints(
              E.map(([T, _]) => new o.Vector3(T, h + 0.035, -_))
            ),
            A
          )
        );
    }
    const v = new o.Box3().setFromObject(y), x = v.getCenter(new o.Vector3());
    x.y = h + 1.4, u.push({ name: m.name, group: y, defaultValue: 96.2 + b % 7 * 0.4 }), (["上海", "北京", "四川", "广东", "浙江", "新疆", "湖北"].includes(m.name) || t.length === 1 || ["Tokyo", "Osaka Prefecture", "Hokkaido", "Fukuoka Prefecture"].includes(m.name)) && i.push({ id: "geo-" + b, ...l.at(-1).mesh.userData.poi, position: x });
  }
  const f = new o.Mesh(
    new o.CircleGeometry(39, 100),
    new o.MeshStandardMaterial({
      color: "#051826",
      roughness: 0.65,
      metalness: 0.35,
      transparent: !0,
      opacity: 0.8
    })
  );
  f.rotation.x = -Math.PI / 2, f.position.y = -0.8, n.add(f);
  const w = new o.GridHelper(76, 38, d, d);
  w.material.transparent = !0, w.material.opacity = 0.07, w.position.y = -0.7, n.add(w);
  for (const b of [33, 36, 38]) {
    const m = Array.from(
      { length: 181 },
      (y, S) => new o.Vector3(
        Math.cos(S * Math.PI / 90) * b,
        -0.6,
        Math.sin(S * Math.PI / 90) * b
      )
    );
    n.add(
      new o.Line(
        new o.BufferGeometry().setFromPoints(m),
        new o.LineBasicMaterial({
          color: d,
          transparent: !0,
          opacity: b === 36 ? 0.22 : 0.08
        })
      )
    );
  }
  return {
    root: n,
    labels: i,
    setData(b = [], m = { name: "name", value: "value" }) {
      const y = new Map(b.map((S) => [String(S[m.name] || S.region || ""), S]));
      for (const S of u) {
        const v = y.get(S.name), x = Number(v?.[m.value]), s = {
          value: Number.isFinite(x) ? x : S.defaultValue,
          unit: String(v?.unit || "运行指数")
        };
        S.group.traverse((I) => {
          I.userData.poi && Object.assign(I.userData.poi, s);
        });
        const p = i.find((I) => I.name === S.name);
        p && Object.assign(p, s);
      }
    },
    home: [0, 61, 53],
    target: [0, 0, 0],
    update(b) {
      r.value = b;
    }
  };
}
function So(c, e, a) {
  const t = new o.Group();
  c.add(t);
  const n = new o.Color(a.accent), r = [], i = [], l = [], u = { value: 0 };
  let h = {
    explode: e.machineExplode || 0,
    cutaway: e.machineCutaway !== !1,
    wireframe: !!e.machineWireframe,
    running: e.machineRunning !== !1
  }, d = h.explode;
  const g = new o.MeshStandardMaterial({
    color: e.material === "energy" ? n : e.material === "white" ? "#e6eef7" : "#a4b3c4",
    metalness: 0.85,
    roughness: 0.26
  }), A = new o.MeshStandardMaterial({
    color: "#1b2a40",
    metalness: 0.8,
    roughness: 0.35
  }), f = new o.MeshStandardMaterial({ color: "#b08454", metalness: 0.9, roughness: 0.3 }), w = new o.MeshStandardMaterial({
    color: n,
    metalness: 0.5,
    roughness: 0.25,
    emissive: n,
    emissiveIntensity: 0.3
  }), b = new o.MeshPhysicalMaterial({
    color: "#9bc9e4",
    transparent: !0,
    opacity: 0.12,
    metalness: 0.25,
    roughness: 0.2,
    side: o.DoubleSide,
    depthWrite: !1
  }), m = [g, A, f, w];
  for (const j of m)
    e.material === "glass" && (j.transparent = !0, j.opacity = 0.48, j.depthWrite = !1), e.material === "energy" && (j.emissive.copy(n), j.emissiveIntensity = 0.55);
  if (e.shader)
    for (const j of m)
      j.onBeforeCompile = (k) => {
        k.uniforms.machineTime = u, k.fragmentShader = `uniform float machineTime;
` + k.fragmentShader.replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(.13,.47,.7)*pow(max(0.,1.-abs(mod(vViewPosition.x-machineTime*3.,32.)-16.)*.6),4.)*.4;`
        );
      };
  function y(j, k, F, R) {
    const q = new o.Group();
    return q.position.set(j, 5, 0), t.add(q), q.userData.poi = { name: k, description: "风机传动系统 · 演示工况", status: "运行正常", rows: F }, r.push({ g: q, x: j, offset: R }), i.push({
      id: "machine-" + r.length,
      ...q.userData.poi,
      position: new o.Vector3(j, 9, 0)
    }), q;
  }
  function S(j, k, F, R = 0, q = 0, oe = 0) {
    const H = new o.Mesh(k, F);
    return H.position.set(R, q, oe), H.castShadow = !0, H.receiveShadow = !0, H.userData.poi = j.userData.poi, j.add(H), H;
  }
  function v(j, k, F, R, q = 0, oe = 0) {
    const H = oe ? new o.LatheGeometry(
      [
        new o.Vector2(oe, -F / 2),
        new o.Vector2(k, -F / 2),
        new o.Vector2(k, F / 2),
        new o.Vector2(oe, F / 2)
      ],
      64
    ) : new o.CylinderGeometry(k, k, F, 64), U = S(j, H, R, q);
    return U.rotation.z = Math.PI / 2, U;
  }
  function x(j, k, F, R = 24) {
    const q = new o.InstancedMesh(new o.CylinderGeometry(0.1, 0.1, 0.2, 6), A, R), oe = new o.Matrix4(), H = new o.Quaternion().setFromAxisAngle(new o.Vector3(0, 0, 1), Math.PI / 2);
    for (let U = 0; U < R; U++) {
      const ne = U * Math.PI * 2 / R;
      oe.compose(
        new o.Vector3(F, Math.cos(ne) * k, Math.sin(ne) * k),
        H,
        new o.Vector3(1, 1, 1)
      ), q.setMatrixAt(U, oe);
    }
    j.add(q);
  }
  const s = y(
    -13,
    "01 / 主轴与轴承",
    [
      { label: "主轴转速", value: "18.6", unit: "rpm" },
      { label: "轴承温度", value: "42.8", unit: "°C" }
    ],
    -7
  );
  v(s, 1.25, 12, g, 0);
  for (const j of [-3.5, 2])
    v(s, 3.3, 0.6, g, j, 1.3), x(s, 2.8, j - 0.35, 28), v(s, 2.7, 1.4, A, j, 1.4);
  const p = y(
    -3,
    "02 / 行星增速箱",
    [
      { label: "传动比", value: "1 : 94.7" },
      { label: "油压", value: "3.6", unit: "bar" }
    ],
    0
  ), I = v(p, 4, 4.5, A);
  for (const j of [-2.35, 2.35])
    v(p, 4.15, 0.3, g, j, 3.35), x(p, 3.7, j, 32);
  const M = new o.Group();
  p.add(M), l.push({ g: M, speed: 0.13 }), v(M, 1.1, 5.2, g);
  for (let j = 0; j < 3; j++) {
    const k = j * Math.PI * 2 / 3, F = new o.Group();
    F.position.set(0, Math.cos(k) * 2.3, Math.sin(k) * 2.3), M.add(F), v(F, 1.15, 3.8, f);
    const R = new o.InstancedMesh(new o.BoxGeometry(3.5, 0.22, 0.32), g, 18), q = new o.Matrix4();
    for (let oe = 0; oe < 18; oe++) {
      const H = oe * Math.PI * 2 / 18;
      q.compose(
        new o.Vector3(0, Math.cos(H) * 1.15, Math.sin(H) * 1.15),
        new o.Quaternion().setFromAxisAngle(new o.Vector3(1, 0, 0), H),
        new o.Vector3(1, 1, 1)
      ), R.setMatrixAt(oe, q);
    }
    F.add(R);
  }
  const E = y(
    4,
    "03 / 高速联轴器",
    [
      { label: "振动", value: "1.2", unit: "mm/s" },
      { label: "转速", value: "1,762", unit: "rpm" }
    ],
    4
  );
  v(E, 0.85, 5, g);
  for (let j = 0; j < 14; j++) v(E, 2.4, 0.14, j % 2 ? g : A, -1.4 + j * 0.21, 0.9);
  x(E, 1.8, -1.6, 12);
  const T = y(
    12,
    "04 / 永磁发电机",
    [
      { label: "有功功率", value: "1,563", unit: "kW" },
      { label: "效率", value: "98.4", unit: "%" },
      { label: "绕组温度", value: "58.2", unit: "°C" }
    ],
    9
  );
  v(T, 3.3, 7.6, A);
  for (let j = 0; j < 24; j++) {
    const k = j * Math.PI / 12;
    S(
      T,
      new o.BoxGeometry(6.9, 0.18, 0.35),
      g,
      0,
      Math.cos(k) * 3.4,
      Math.sin(k) * 3.4
    ).rotation.x = k;
  }
  for (const j of [-3.9, 3.9])
    v(T, 3.7, 0.45, g, j, 0.8), x(T, 3.2, j, 24);
  v(T, 2.2, 7.9, f);
  const _ = v(T, 0.75, 9, g);
  l.push({ g: _, speed: 1 });
  for (const j of [-2.5, 2.5])
    S(T, new o.BoxGeometry(1.6, 1.7, 3.8), A, j, -3.5, 0), S(T, new o.BoxGeometry(2, 1.2, 3), g, j, 4.2, 0);
  for (const j of [-2.5, 2.5]) {
    const k = new o.CatmullRomCurve3([
      new o.Vector3(7, 2, j),
      new o.Vector3(7, 7, j),
      new o.Vector3(11, 9, j),
      new o.Vector3(16, 9, j),
      new o.Vector3(17, 6, j)
    ]);
    S(t, new o.TubeGeometry(k, 32, 0.09, 6, !1), w);
  }
  const ae = new o.Group();
  ae.position.set(-21, 5, 0), t.add(ae), l.push({ g: ae, speed: 0.15 }), v(ae, 2.8, 2.2, g);
  for (let j = 0; j < 3; j++) {
    const k = new o.Group();
    k.rotation.x = j * Math.PI * 2 / 3, ae.add(k);
    const F = new o.Shape();
    F.moveTo(0, 2), F.bezierCurveTo(-2.7, 7, -2.5, 15, -0.1, 22), F.bezierCurveTo(1, 13, 1.8, 7, 0.9, 2);
    const R = S(k, new o.ExtrudeGeometry(F, { depth: 0.2, bevelEnabled: !1 }), b);
    R.rotation.y = Math.PI / 2;
    const q = new o.LineSegments(
      new o.EdgesGeometry(R.geometry, 25),
      new o.LineBasicMaterial({ color: "#9ab9d3", transparent: !0, opacity: 0.22 })
    );
    R.add(q);
  }
  const Z = S(
    t,
    new o.CylinderGeometry(5.4, 5.4, 42, 56, 1, !0, 0, Math.PI * 1.45),
    b,
    -0.5,
    5
  );
  Z.rotation.z = Math.PI / 2;
  const G = new o.LineSegments(
    new o.EdgesGeometry(Z.geometry, 18),
    new o.LineBasicMaterial({ color: "#9ab9d3", transparent: !0, opacity: 0.3 })
  );
  Z.add(G), S(t, new o.BoxGeometry(40, 0.8, 8), A, 0, 0.1, 0);
  for (const j of [-16, 0, 16]) S(t, new o.BoxGeometry(1, 2, 9), g, j, -0.8, 0);
  const z = new o.Mesh(
    new o.CircleGeometry(34, 96),
    new o.MeshStandardMaterial({
      color: "#071020",
      metalness: 0.5,
      roughness: 0.5,
      transparent: !0,
      opacity: 0.6
    })
  );
  z.rotation.x = -Math.PI / 2, z.position.y = -2, t.add(z);
  const B = new o.GridHelper(64, 32, "#91b5d2", "#91b5d2");
  return B.position.y = -1.95, B.material.transparent = !0, B.material.opacity = 0.07, t.add(B), {
    root: t,
    labels: i,
    home: [-39, 26, 47],
    target: [-1, 5, 0],
    configure(j) {
      h = { ...h, ...j };
    },
    update(j, k) {
      u.value = j, d = k ? d + (Number(h.explode) - d) * 0.13 : Number(h.explode), r.forEach((F, R) => {
        F.g.position.x = F.x + F.offset * d, i[R].position.x = F.g.position.x;
      }), I.visible = !h.cutaway, Z.visible = !h.cutaway, Z.material.opacity = h.wireframe ? 0.05 : 0.18;
      for (const F of m) F.wireframe = !!h.wireframe;
      if (k && h.running) for (const F of l) F.g.rotation.x = j * F.speed;
    }
  };
}
function Nt(c, e, a, t) {
  const n = new o.Group();
  n.name = "sector-presentation", c.root.add(n);
  const r = t.accent, i = [], l = [], u = new o.LineBasicMaterial({
    color: r,
    transparent: !0,
    opacity: e === "agriculture" ? 0.18 : 0.32,
    depthWrite: !1
  }), h = (v) => {
    const x = new o.Line(new o.BufferGeometry().setFromPoints(v), u);
    return x.raycast = () => {
    }, n.add(x), x;
  }, d = (v, x, s) => new o.Vector3(v, x, s), g = (v, x, s = 9) => {
    const p = v.clone().add(x).multiplyScalar(0.5);
    p.y += s;
    const I = new o.QuadraticBezierCurve3(v, p, x);
    h(I.getPoints(72)), i.push(I);
  };
  if (e === "city") {
    for (const v of [-17, -9, 9, 17]) h([d(-31, 0.2, v), d(31, 0.2, v)]);
    for (const v of [-25, -15, 15, 25]) h([d(v, 0.2, -22), d(v, 0.2, 22)]);
    g(d(-22, 2, 14), d(6, 24, -8), 12), g(d(6, 24, -8), d(24, 3, 10), 10), g(d(-6, 19, -8), d(-24, 3, -16), 8);
    for (const v of [-17, 17])
      for (const x of [-25, 25]) {
        const s = new o.Mesh(
          new o.RingGeometry(1.25, 1.34, 48),
          new o.MeshBasicMaterial({
            color: r,
            transparent: !0,
            opacity: 0.45,
            side: o.DoubleSide,
            depthWrite: !1
          })
        );
        s.rotation.x = -Math.PI / 2, s.position.set(x, 0.22, v), s.raycast = () => {
        }, n.add(s);
      }
  } else if (e === "agriculture") {
    for (let v = 0; v < 5; v++) {
      const x = [];
      for (let s = 0; s <= 160; s++) {
        const p = s / 160 * Math.PI * 2, I = 18 + v * 1.1, M = 13.4 + v * 0.7;
        x.push(d(Math.cos(p) * I, 0.05 - v * 0.1, Math.sin(p) * M + Math.sin(p * 4) * 0.3));
      }
      h(x);
    }
    g(d(11, 2, 5), d(-10, 0.8, 5), 3.5), g(d(11, 2, 5), d(2, 1, -6), 4);
  } else if (e === "industry") {
    const v = [];
    for (const s of [-18.5, 18.5])
      for (const p of [-14.5, 14.5])
        v.push(
          d(s, 0.2, p),
          d(s, 5, p),
          d(s, 5, p),
          d(s - Math.sign(s) * 2.2, 5, p),
          d(s, 5, p),
          d(s, 5, p - Math.sign(p) * 2.2)
        );
    const x = new o.LineSegments(
      new o.BufferGeometry().setFromPoints(v),
      u
    );
    n.add(x);
    for (const s of [-4, 5]) {
      const p = new o.LineCurve3(d(-13, 1.3, s), d(13, 1.3, s));
      i.push(p);
    }
  } else if (e === "park") {
    for (const [v, x] of [
      [
        [5, 10.5, -4],
        [-6, 7.5, -4]
      ],
      [
        [-6, 7.5, -4],
        [-6, 4.5, 5]
      ],
      [
        [-6, 4.5, 5],
        [6, 5.5, 5]
      ],
      [
        [6, 5.5, 5],
        [5, 10.5, -4]
      ]
    ])
      g(d(...v), d(...x), 4);
    for (const v of [21, 22.5]) {
      const x = [];
      for (let p = 0; p <= 160; p++) {
        const I = p / 160 * Math.PI * 2;
        x.push(d(Math.cos(I) * v, -0.5, Math.sin(I) * v * 0.76));
      }
      const s = h(x);
      s.material = u.clone(), s.material.opacity = 0.2;
    }
  }
  const A = new o.SphereGeometry(e === "city" ? 0.16 : 0.1, 8, 6), f = new o.MeshBasicMaterial({ color: e === "agriculture" ? "#e8e5ad" : r });
  i.forEach((v, x) => {
    const s = new o.Mesh(A, f);
    s.raycast = () => {
    }, n.add(s), l.push({ dot: s, path: v, offset: x * 0.23 });
  });
  const w = { value: 0 }, b = new o.ShaderMaterial({
    transparent: !0,
    depthWrite: !1,
    blending: o.AdditiveBlending,
    uniforms: {
      flowTime: w,
      tint: { value: new o.Color(e === "agriculture" ? "#d9edb4" : r) }
    },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v;uniform float flowTime;uniform vec3 tint;void main(){float u=fract(v.x-flowTime*.13);float head=exp(-pow((u-.72)*54.,2.));float tail=pow(clamp(1.-(.72-u)*3.2,0.,1.),2.)*step(u,.72);float edge=pow(max(0.,sin(v.y*3.14159)),.6);gl_FragColor=vec4(mix(tint,vec3(1.),head*.8)*(1.+head),edge*(.035+tail*.25+head*.8));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
  }), m = i.map(
    (v) => new o.TubeGeometry(v, 72, e === "industry" ? 0.04 : 0.032, 5, !1)
  );
  if (m.length) {
    const v = new o.Mesh(mt(m, !1), b);
    m.forEach((x) => x.dispose()), v.raycast = () => {
    }, n.add(v);
  }
  let y;
  if (e === "city" || e === "industry") {
    const v = new o.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      side: o.DoubleSide,
      blending: o.AdditiveBlending,
      uniforms: { time: { value: 0 }, tint: { value: new o.Color(r) } },
      vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: e === "city" ? "varying vec2 v;uniform float time;uniform vec3 tint;void main(){float r=length((v-.5)*vec2(1.35,1.));float b=pow(max(0.,1.-abs(r-mod(time*.045,.9))*90.),2.);gl_FragColor=vec4(tint,b*.28);}" : "varying vec2 v;uniform float time;uniform vec3 tint;void main(){float b=pow(max(0.,1.-abs(v.x-mod(time*.045,1.))*80.),2.);float d=step(.5,fract(v.y*34.));gl_FragColor=vec4(tint,b*.22+d*.008);}"
    });
    y = new o.Mesh(
      new o.PlaneGeometry(e === "city" ? 76 : 38, e === "city" ? 58 : 29),
      v
    ), y.rotation.x = -Math.PI / 2, y.position.y = e === "city" ? 0.08 : 0.22, y.raycast = () => {
    }, n.add(y);
  }
  const S = c.update.bind(c);
  return c.update = (v, x) => {
    S(v, x), n.visible = a.energy, x && (w.value = a.shader ? v : 0, l.forEach(
      ({ dot: s, path: p, offset: I }) => s.position.copy(p.getPoint((v * (e === "industry" ? 0.12 : 0.08) + I) % 1))
    ), y && (y.material.uniforms.time.value = a.shader ? v : 0));
  }, c;
}
const ee = (c, e, a) => new o.Vector3(c, e, a), De = (c) => {
  const e = Math.sin(c * 127.1 + 31.7) * 43758.5453;
  return e - Math.floor(e);
}, te = (c, e = 0.38, a = 0.65) => new o.MeshStandardMaterial({ color: c, roughness: e, metalness: a }), Be = (c, e = 0.4) => new o.MeshStandardMaterial({
  color: c,
  emissive: c,
  emissiveIntensity: e,
  roughness: 0.4,
  metalness: 0.2
});
class Ve {
  constructor(e) {
    this.root = e, this.buckets = /* @__PURE__ */ new Map(), this.parts = 0;
  }
  add(e, a, t = 0, n = 0, r = 0, i = null) {
    e.index || e.setIndex(Array.from({ length: e.getAttribute("position").count }, (u, h) => h));
    const l = i instanceof o.Quaternion ? i : new o.Quaternion().setFromEuler(new o.Euler(...i || [0, 0, 0]));
    e.applyMatrix4(new o.Matrix4().compose(ee(t, n, r), l, ee(1, 1, 1))), this.buckets.has(a) || this.buckets.set(a, []), this.buckets.get(a).push(e), this.parts++;
  }
  box(e, a, t, n, r, i, l, u = !1, h = null) {
    this.add(
      u ? new yo(n, r, i, 1, Math.min(n, r, i, 0.24) * 0.17) : new o.BoxGeometry(n, r, i),
      l,
      e,
      a,
      t,
      h
    );
  }
  cylinder(e, a, t, n, r, i, l = n, u = 12) {
    this.add(new o.CylinderGeometry(l, n, r, u), i, e, a, t);
  }
  beam(e, a, t, n, r) {
    const i = a.clone().sub(e), l = e.clone().add(a).multiplyScalar(0.5);
    this.add(
      new o.BoxGeometry(t, i.length(), n),
      r,
      l.x,
      l.y,
      l.z,
      new o.Quaternion().setFromUnitVectors(ee(0, 1, 0), i.normalize())
    );
  }
  pipe(e, a, t) {
    const n = new o.CatmullRomCurve3(e.map((r) => ee(...r)));
    this.add(new o.TubeGeometry(n, Math.max(12, e.length * 6), a, 6, !1), t);
  }
  ring(e, a, t, n, r, i, l = [Math.PI / 2, 0, 0]) {
    this.add(new o.TorusGeometry(n, r, 6, 40), i, e, a, t, l);
  }
  flush(e = "architectural-detail") {
    let a = 0;
    for (const [t, n] of this.buckets) {
      const r = mt(n, !1);
      if (n.forEach((l) => l.dispose()), !r) continue;
      const i = new o.Mesh(r, t);
      i.name = e, i.castShadow = !t.transparent, i.receiveShadow = !0, this.root.add(i), a++;
    }
    return this.buckets.clear(), { parts: this.parts, draws: a };
  }
}
function Ee(c, e, a, t, { cast: n = !1, name: r = "detail-instances" } = {}) {
  const i = new o.InstancedMesh(e, a, t.length), l = new o.Object3D();
  return t.forEach((u, h) => {
    l.position.fromArray(u.p), l.scale.fromArray(u.s || [1, 1, 1]), l.rotation.set(...u.r || [0, 0, 0]), l.updateMatrix(), i.setMatrixAt(h, l.matrix), u.color && i.setColorAt(h, new o.Color(u.color));
  }), i.name = r, i.castShadow = n, i.receiveShadow = !0, c.add(i), i;
}
function Ye(c, e) {
  const t = new Uint8Array(16384);
  for (let l = 0; l < 64; l++)
    for (let u = 0; u < 64; u++) {
      const h = ((u / 63 - 0.5) ** 2 + (l / 63 - 0.5) ** 2) * 4, d = (l * 64 + u) * 4;
      t[d + 3] = Math.round(Math.exp(-h * 4) * 210 * Math.max(0, 1 - h * 0.55));
    }
  const n = new o.DataTexture(t, 64, 64);
  n.needsUpdate = !0;
  const r = new o.MeshBasicMaterial({
    color: "#02070e",
    map: n,
    transparent: !0,
    opacity: 0.48,
    depthWrite: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -1
  }), i = Ee(
    c,
    new o.PlaneGeometry(1, 1),
    r,
    e.map((l) => ({ p: [l[0], l[1], l[2]], s: [l[3], l[4], 1], r: [-Math.PI / 2, 0, 0] })),
    { name: "contact-shadows" }
  );
  return i.raycast = () => {
  }, i;
}
function ut(c, e, a, { floor: t = 1.8, window: n = 0.58, warm: r = 0.25 } = {}) {
  const i = new o.MeshPhysicalMaterial({
    color: c,
    metalness: 0.48,
    roughness: 0.24,
    clearcoat: 0.75,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.05
  });
  return i.onBeforeCompile = (l) => {
    l.uniforms.detailTime = a, l.uniforms.detailTint = { value: new o.Color(e) }, l.uniforms.detailGrid = { value: new o.Vector3(t, n, r) }, l.vertexShader = `varying vec3 vDetailPosition;varying vec3 vDetailNormal;
` + l.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
 vDetailPosition=position;vDetailNormal=normal;
 #ifdef USE_INSTANCING
 vDetailPosition=(instanceMatrix*vec4(position,1.)).xyz;
 #endif
 `
    ), l.fragmentShader = `varying vec3 vDetailPosition;varying vec3 vDetailNormal;uniform float detailTime;uniform vec3 detailTint;uniform vec3 detailGrid;
` + l.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      `#include <emissivemap_fragment>
 vec2 coord=vec2(abs(vDetailNormal.z)>.5?vDetailPosition.x:vDetailPosition.z,vDetailPosition.y)*vec2(1.9,detailGrid.x);
 vec2 cell=fract(coord);vec2 index=floor(coord);
 float hash=fract(sin(dot(index,vec2(127.1,311.7)))*43758.54);
 float mask=smoothstep(.12,.2,cell.x)*(1.-smoothstep(.70,.78,cell.x))*smoothstep(.18,.25,cell.y)*(1.-smoothstep(.70,.78,cell.y));
 float lit=step(detailGrid.y,hash)*(1.-step(.6,abs(vDetailNormal.y)));
 vec3 windowColor=mix(detailTint,vec3(1.,.70,.35),step(1.-detailGrid.z,hash));
 float sweep=pow(max(0.,1.-abs(vDetailPosition.y-mod(detailTime*1.2,32.))*.8),5.);
 totalEmissiveRadiance+=windowColor*mask*lit*(.24+.08*sin(detailTime*.32+hash*6.28))+detailTint*sweep*.09;
 `
    );
  }, i.customProgramCacheKey = () => "astra-facade-v3", i;
}
function ht(c, { color: e = "#174859", tint: a = "#62dce9" } = {}) {
  const t = new o.MeshPhysicalMaterial({
    color: e,
    metalness: 0.42,
    roughness: 0.19,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.3
  });
  return t.onBeforeCompile = (n) => {
    n.uniforms.waterTime = c, n.uniforms.waterTint = { value: new o.Color(a) }, n.vertexShader = `varying vec2 vWaterUV;
` + n.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
 vWaterUV=uv;`
    ), n.fragmentShader = `varying vec2 vWaterUV;uniform float waterTime;uniform vec3 waterTint;
` + n.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      `#include <normal_fragment_begin>
 float waveA=sin(vWaterUV.x*96.+vWaterUV.y*41.+waterTime*.9);float waveB=cos(vWaterUV.y*132.-waterTime*1.4);
 normal=normalize(normal+vec3(waveA*.075,waveB*.055,0.));
 `
    ).replace(
      "#include <emissivemap_fragment>",
      `#include <emissivemap_fragment>
 float caustic=pow(max(0.,sin(vWaterUV.x*75.+vWaterUV.y*45.+waterTime*.6)*cos(vWaterUV.y*99.-waterTime*.8)),9.);
 totalEmissiveRadiance+=waterTint*caustic*.15;
 `
    );
  }, t.customProgramCacheKey = () => "astra-water-v3", t;
}
function Po(c, e, a) {
  const t = new o.Group();
  t.name = "metropolitan-digital-twin", c.add(t);
  const n = { value: 0 }, r = new Ve(t), i = te("#526f84", 0.34, 0.68), l = te("#253f51", 0.75, 0.2), u = te("#0d1e2b", 0.82, 0.1), h = Be("#85d4f2", 0.38), d = Be("#e0bc7e", 0.45), g = e.material === "white" ? te("#b6cfde", 0.6, 0.12) : ut("#2c566f", a.accent, n, { floor: 1.5, window: 0.5, warm: 0.3 });
  r.box(0, -0.65, 0, 73, 1, 55, te("#122a3c", 0.45, 0.5), !0), r.box(0, -0.12, 0, 71, 0.14, 53, u);
  for (const G of [-30, -20, -10, 0, 10, 20, 30]) {
    r.box(G, 5e-3, 0, 1.35, 0.05, 51, u);
    for (const z of [-1, 1]) r.box(G + z * 0.84, 0.08, 0, 0.16, 0.12, 51, l);
    for (let z = -24; z < 25; z += 2.6) r.box(G, 0.046, z, 0.035, 0.015, 0.7, h);
  }
  for (const G of [-20, -10, 10, 20]) {
    r.box(0, 0.015, G, 69, 0.06, 1.25, u);
    for (const z of [-1, 1]) r.box(0, 0.08, G + z * 0.8, 69, 0.12, 0.15, l);
    for (let z = -33; z < 34; z += 2.6) r.box(z, 0.055, G, 0.7, 0.015, 0.035, h);
  }
  const A = (G) => Math.sin(G * 0.08) * 5.3, f = new o.PlaneGeometry(71, 5.8, 120, 6), w = f.attributes.position;
  for (let G = 0; G < w.count; G++) w.setY(G, w.getY(G) + A(w.getX(G)));
  f.computeVertexNormals();
  const b = new o.Mesh(f, ht(n));
  b.rotation.x = -Math.PI / 2, b.position.y = 0.08, b.receiveShadow = !0, t.add(b);
  for (const G of [-1, 1]) {
    const z = Array.from({ length: 70 }, (B, j) => {
      const k = -35 + j * 70 / 69;
      return [k, 0.19, A(k) + G * 3.12];
    });
    r.pipe(z, 0.08, l), r.pipe(
      z.map((B) => [B[0], 0.24, B[2] + G * 0.12]),
      0.022,
      h
    );
  }
  const m = [], y = [];
  let S = 0;
  for (let G = 0; G < 40; G++)
    for (let z = 0; z < 27; z++) {
      const B = -33.15 + G * 1.7, j = -24.7 + z * 1.9, k = S++;
      if (Math.abs(B - Math.round(B / 10) * 10) < 1.6 || Math.abs(j - Math.round(j / 10) * 10) < 1.5 || Math.abs(j - A(B)) < 4.4 || Math.hypot(B - 6, j + 9) < 8 || De(k) < 0.02)
        continue;
      const F = 2.3 + De(k + 700) * 7.5 + (Math.abs(B) < 18 ? 1.6 : 0), R = 1 + De(k + 20) * 0.45, q = 1.12 + De(k + 40) * 0.5;
      m.push({
        p: [B, F / 2, j],
        s: [R, F, q],
        color: e.material === "white" ? "#e0edf2" : ["#294b62", "#355c73", "#254a66", "#456375"][k % 4],
        h: F,
        x: B,
        z: j,
        w: R,
        d: q
      }), y.push([B, 0.13, j, R * 2.2, q * 2.2]);
    }
  const v = Ee(t, new o.BoxGeometry(1, 1, 1), g, m, {
    cast: !0,
    name: "city-buildings"
  });
  v.userData.instances = m.map((G, z) => ({
    name: "智慧楼宇 " + String(z + 1).padStart(3, "0"),
    value: 92 + De(z) * 7.8,
    unit: "运行指数",
    region: ["浦东新区", "黄浦区", "徐汇区", "静安区", "长宁区"][z % 5],
    position: ee(G.x, G.h, G.z)
  }));
  const x = [];
  m.forEach((G, z) => {
    r.box(G.x, G.h + 0.06, G.z, G.w * 1.05, 0.12, G.d * 1.05, i), z % 3 === 0 && r.box(G.x, G.h + 0.25, G.z, G.w * 0.46, 0.32, G.d * 0.48, l), z % 5 === 0 && r.box(G.x, G.h * 0.35, G.z, G.w * 1.18, 0.14, G.d * 1.18, l), z % 4 === 0 && x.push({ p: [G.x, G.h + 0.48, G.z], s: [0.07, 0.07, 0.07] });
  }), Ee(t, new o.SphereGeometry(1, 6, 4), Be("#b1efff", 1), x, {
    name: "rooftop-beacons"
  }), Ye(t, y);
  const s = ["上海中心", "东方明珠", "环球金融中心"], p = [
    [6, -9, 24, 2.2],
    [-6, -8, 18, 1.8],
    [13, -7, 18, 2.2]
  ];
  p.forEach(([G, z, B, j], k) => {
    const F = new o.Group();
    F.position.set(G, 0, z), F.name = s[k], t.add(F);
    const R = new Ve(F), q = ut(k === 0 ? "#487b98" : "#3a5d78", a.accent, n, {
      floor: 1.7,
      window: 0.46,
      warm: 0.14
    });
    R.box(0, 0.5, 0, j * 2.5, 1, j * 2.2, l, !0), R.box(0, 1.2, 0, j * 2, 1, j * 1.8, q, !0), Ye(F, [[0, 0.14, 0, j * 4, j * 3.5]]);
    let oe;
    if (k === 0) {
      const H = new o.CylinderGeometry(j * 0.56, j * 0.95, B, 16, 32), U = H.attributes.position;
      for (let ne = 0; ne < U.count; ne++) {
        const me = U.getY(ne), be = (me / B + 0.5) * 1.05, ke = U.getX(ne), K = U.getZ(ne);
        U.setXYZ(
          ne,
          ke * Math.cos(be) - K * Math.sin(be),
          me,
          ke * Math.sin(be) + K * Math.cos(be)
        );
      }
      H.computeVertexNormals(), oe = new o.Mesh(H, q), oe.position.y = B / 2;
      for (let ne = 0; ne < 8; ne++) {
        const me = [];
        for (let be = 0; be <= 40; be++) {
          const ke = be / 40 * B, K = ne * Math.PI / 4 + ke / B * 1.05, J = j * (0.95 - 0.39 * ke / B) + 0.025;
          me.push([Math.cos(K) * J, ke, Math.sin(K) * J]);
        }
        R.pipe(me, 0.022, h);
      }
      R.cylinder(0, B + 1, 0, 0.07, 2.2, h, 0.025, 8), R.ring(0, B - 1, 0, j * 0.58, 0.06, d);
    } else if (k === 1) {
      R.cylinder(0, B * 0.44, 0, 0.28, B * 0.87, i, 0.2, 12);
      for (const [H, U] of [
        [B * 0.25, 1.9],
        [B * 0.66, 1.3],
        [B * 0.89, 0.48]
      ]) {
        R.add(new o.SphereGeometry(U, 24, 16), q, 0, H, 0);
        for (const ne of [-0.25, 0.25])
          R.ring(0, H + ne, 0, Math.sqrt(U * U - ne * ne) + 0.02, 0.035, d);
      }
      for (let H = 0; H < 3; H++) {
        const U = H / 3 * Math.PI * 2;
        R.beam(
          ee(Math.cos(U) * 1.7, 0.5, Math.sin(U) * 1.7),
          ee(Math.cos(U) * 0.65, B * 0.34, Math.sin(U) * 0.65),
          0.25,
          0.25,
          i
        );
      }
      R.cylinder(0, B * 0.98, 0, 0.045, 3.4, h, 0.018, 8);
    } else {
      const H = new o.Shape();
      H.moveTo(-j, 1.5), H.lineTo(j, 1.5), H.lineTo(j * 0.55, B), H.lineTo(-j * 0.55, B), H.closePath();
      const U = new o.Path();
      U.moveTo(-j * 0.32, B - 2.7), U.lineTo(-j * 0.32, B - 0.8), U.lineTo(j * 0.32, B - 0.8), U.lineTo(j * 0.32, B - 2.7), U.closePath(), H.holes.push(U);
      const ne = new o.ExtrudeGeometry(H, { depth: j, bevelEnabled: !1 });
      ne.translate(0, 0, -j / 2), oe = new o.Mesh(ne, q);
      for (const me of [-1, 1])
        R.beam(
          ee(me * j, 1.5, j / 2 + 0.03),
          ee(me * j * 0.55, B, j / 2 + 0.03),
          0.045,
          0.045,
          h
        );
      R.box(0, B - 0.65, j / 2 + 0.03, j * 1.16, 0.07, 0.07, d);
    }
    oe && (oe.userData.poi = {
      name: s[k],
      value: 98.6 - k,
      unit: "运行指数",
      region: ["浦东新区", "黄浦区", "徐汇区"][k]
    }, oe.castShadow = !0, oe.receiveShadow = !0, F.add(oe)), R.flush("landmark-structure");
  });
  for (const G of [-20, 20]) {
    const z = A(G);
    r.box(G, 0.5, z, 2.7, 0.3, 8.2, i, !0);
    for (const B of [-1, 1])
      r.box(G + B * 1.22, 0.92, z, 0.08, 0.6, 8.2, h), r.beam(ee(G + B * 1.1, 0.65, z - 3.7), ee(G + B * 0.5, 3.2, z), 0.08, 0.08, i), r.beam(ee(G + B * 0.5, 3.2, z), ee(G + B * 1.1, 0.65, z + 3.7), 0.08, 0.08, i);
  }
  const I = [], M = [], E = [];
  for (let G = 0; G < 54; G++) {
    const z = -33 + G * 66 / 53, B = A(z) + (G % 2 ? 3.9 : -3.9);
    I.push({ p: [z, 0.72, B], s: [0.035, 1.2, 0.035] }), E.push({ p: [z, 1.34, B], s: [0.1, 0.05, 0.1] }), G % 2 === 0 && M.push({
      p: [z, 0.8, B + (G % 2 ? 1 : -1)],
      s: [0.38, 0.6, 0.38],
      color: G % 3 ? "#3e7477" : "#527878"
    });
  }
  Ee(t, new o.BoxGeometry(1, 1, 1), i, I, { name: "street-light-poles" }), Ee(t, new o.SphereGeometry(1, 8, 6), Be("#b7dff2", 1.2), E, {
    name: "street-lights"
  }), Ee(t, new o.IcosahedronGeometry(1, 1), te("#38686d", 0.9, 0.05), M, {
    name: "waterfront-trees"
  });
  const T = Array.from({ length: 36 }, (G, z) => ({
    p: [-30, 0.3, -24 + z % 24 * 2],
    s: [0.33, 0.18, 0.65],
    color: z % 4 ? "#b7d4e5" : "#70c9eb"
  })), _ = Ee(
    t,
    new o.BoxGeometry(1, 1, 1),
    te("#a8cfe0", 0.3, 0.45),
    T,
    { name: "city-traffic" }
  ), ae = new o.Object3D();
  _.instanceMatrix.setUsage(o.DynamicDrawUsage), _.frustumCulled = !1, r.flush("city-infrastructure"), t.userData.features = [
    "curtain-wall",
    "tiered-rooftops",
    "waterfront",
    "landmark-architecture",
    "bridges",
    "traffic"
  ];
  const Z = p.map(([G, z, B], j) => ({
    id: "city-" + j,
    name: s[j],
    value: [98.6, 96.4, 99.2][j],
    unit: "运行指数",
    region: ["浦东新区", "黄浦区", "徐汇区"][j],
    position: ee(G, B + 2, z)
  }));
  return {
    root: t,
    labels: Z,
    home: [63, 51, 65],
    target: [0, 5, 0],
    dynamicShadows: !1,
    update(G, z) {
      if (z) {
        n.value = e.shader ? G : 0;
        for (let B = 0; B < T.length; B++) {
          const j = [-30, -10, 10, 30][B % 4], k = (G * 1.6 + B * 6.1) % 48 - 24;
          ae.position.set(j, 0.28, k), ae.scale.set(0.32, 0.19, 0.65), ae.rotation.set(0, 0, 0), ae.updateMatrix(), _.setMatrixAt(B, ae.matrix);
        }
        _.instanceMatrix.needsUpdate = !0;
      }
    }
  };
}
function ft(c, e, a) {
  const t = /* @__PURE__ */ new Set();
  c.traverse((n) => {
    if (!n.material) return;
    const r = (i) => i.color?.getHexString() !== e ? i : (t.add(i), a);
    n.material = Array.isArray(n.material) ? n.material.map(r) : r(n.material);
  }), t.forEach((n) => n.dispose());
}
function jo() {
  const c = [new o.CylinderGeometry(0.018, 0.035, 0.42, 5)];
  for (let t = 0; t < 7; t++) {
    const n = t * 2.399, r = 0.01 + t * 0.035, i = 0.25 + De(t) * 0.18, l = [], u = [];
    for (let d = 0; d < 4; d++) {
      const g = d / 3, A = Math.sin(g * Math.PI) * 0.07;
      for (const f of [-1, 1]) {
        const w = Math.cos(n) * g * i - Math.sin(n) * A * f, b = Math.sin(n) * g * i + Math.cos(n) * A * f;
        l.push(w, r + Math.sin(g * 1.4) * 0.22, b), u.push((f + 1) / 2, g);
      }
    }
    const h = new o.BufferGeometry();
    h.setAttribute("position", new o.Float32BufferAttribute(l, 3)), h.setAttribute("uv", new o.Float32BufferAttribute(u, 2)), h.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6, 5, 7, 6]), h.computeVertexNormals(), c.push(h);
  }
  const e = c.map((t) => t.toNonIndexed()), a = mt(e, !1);
  return e.forEach((t) => t.dispose()), c.forEach((t) => t.dispose()), a.computeVertexNormals(), a;
}
function Yt(c, e, a, t, n = 18) {
  const r = [], i = [], l = [];
  a.forEach((g, A) => {
    for (let f = 0; f < n; f++)
      r.push(...g.start), i.push(...g.direction), l.push(f / n + A * 0.31);
  });
  const u = new o.BufferGeometry();
  u.setAttribute("position", new o.Float32BufferAttribute(r, 3)), u.setAttribute("jetDirection", new o.Float32BufferAttribute(i, 3)), u.setAttribute("jetPhase", new o.Float32BufferAttribute(l, 1));
  const h = new o.ShaderMaterial({
    transparent: !0,
    depthWrite: !1,
    blending: o.AdditiveBlending,
    uniforms: { jetTime: e, tint: { value: new o.Color(t) } },
    vertexShader: "attribute vec3 jetDirection;attribute float jetPhase;uniform float jetTime;varying float opacity;void main(){float t=fract(jetTime*.36+jetPhase);vec3 p=position+vec3(jetDirection.x*t,sin(t*3.14159)*jetDirection.y,jetDirection.z*t);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(160./-mv.z,1.,3.4);opacity=sin(t*3.14159)*.5;}",
    fragmentShader: "uniform vec3 tint;varying float opacity;void main(){float a=1.-smoothstep(.08,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(tint,a*opacity);}"
  }), d = new o.Points(u, h);
  return d.name = "shader-water-jets", d.frustumCulled = !1, d.raycast = () => {
  }, c.add(d), d;
}
function Co(c, e, a, t) {
  const n = c.root, r = new o.Group();
  r.name = "agriculture-detail", n.add(r);
  const i = new Ve(r), l = te("#9fbcae", 0.36, 0.65), u = te("#294c43", 0.62, 0.35), h = te("#c2d5b9", 0.5, 0.22), d = te("#7e8861", 0.88, 0.05), g = te("#538579", 0.3, 0.7), A = Be("#addfbc", 0.6), f = te("#2f4628", 0.95, 0.02), w = te("#244b5d", 0.2, 0.75), b = c.parts.crop;
  b.geometry.dispose(), b.geometry = jo(), b.castShadow = !1, b.material.side = o.DoubleSide, b.material.roughness = 0.85, b.material.onBeforeCompile = (s) => {
    s.uniforms.cropTime = t, s.vertexShader = `uniform float cropTime;
` + s.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
 float phase=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;float sway=sin(cropTime*1.2+phase)*.07*pow(max(0.,position.y+.22),1.5);transformed.x+=sway;transformed.z+=sway*.45;
 `
    );
  }, b.material.customProgramCacheKey = () => "astra-leaf-wind-v2";
  const m = new o.MeshPhysicalMaterial({
    color: "#7bb9a7",
    roughness: 0.12,
    metalness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    transparent: !0,
    opacity: 0.23,
    depthWrite: !1,
    side: o.DoubleSide,
    envMapIntensity: 1.4
  });
  ft(n, "72bca0", m), n.traverse((s) => {
    s.material?.isShaderMaterial && s.material.uniforms?.uTime && s.geometry?.parameters?.width === 6.2 && (s.material.dispose(), s.material = ht(t, { color: "#215e50", tint: "#9ae5c2" }));
  });
  for (let s = 0; s < 3; s++) {
    const p = -0.7 + s * 2.8, I = -6.5;
    for (const M of [-1, 1]) {
      const E = I + M * 4.02;
      i.box(p, 1.36, E, 2.5, 0.08, 0.08, l);
      for (const T of [-1.2, 1.2]) i.box(p + T, 1, E, 0.075, 1, 0.08, l);
      i.box(p, 0.95, E + 0.02, 0.84, 1.15, 0.055, m);
      for (const T of [-0.43, 0.43]) i.box(p + T, 0.95, E + 0.06, 0.04, 1.2, 0.045, l);
      i.box(p, 0.39, E + 0.1, 1, 0.1, 0.24, u), i.ring(p + 1.05, 1.85, E, 0.24, 0.032, l, [0, 0, 0]);
    }
    for (let M = 0; M < 4; M++)
      i.box(p, 2.62, -9.4 + M * 1.8, 1, 0.06, 1, h, !1, [-0.11, 0, 0]), i.box(p, 2.69, -9.4 + M * 1.8, 0.84, 0.025, 0.84, u, !1, [-0.11, 0, 0]);
    for (const M of [-0.75, 0, 0.75])
      i.box(p + M, 0.85, I, 0.42, 0.05, 7.4, h), i.pipe(
        [
          [p + M, 0.96, I - 3.6],
          [p + M, 0.96, I + 3.6]
        ],
        0.024,
        g
      );
    i.pipe(
      [
        [p - 1.1, 2.2, I - 3.7],
        [p - 1.1, 2.2, I + 3.7]
      ],
      0.032,
      g
    );
  }
  for (const s of [8, 14]) {
    i.box(s, 0.52, 5, 0.34, 0.18, 9.4, l);
    for (let p = 0; p < 12; p++) i.box(s, 0.63, 0.6 + p * 0.8, 0.48, 0.04, 0.045, h);
    for (const p of [0.5, 3.5, 6.5, 9.5]) i.cylinder(s, 1, p, 0.025, 0.9, l, 0.025, 6);
    i.pipe(
      [
        [s, 1.44, 0.5],
        [s, 1.44, 9.5]
      ],
      0.025,
      l
    );
  }
  for (let s = 0; s < 3; s++) {
    const p = 8.5 + s * 1.3;
    i.cylinder(p, 0.7, -1.8, 0.39, 0.92, l, 0.39, 16), i.ring(p, 1.17, -1.8, 0.4, 0.035, g), i.pipe(
      [
        [p, 0.7, -1.8],
        [p, 0.7, -0.8],
        [6.4, 0.7, -0.8],
        [6.4, 0.38, 5]
      ],
      0.065,
      g
    ), i.ring(p, 0.86, -0.75, 0.12, 0.028, A, [0, 0, 0]), i.box(p, 1.36, -1.8, 0.12, 0.3, 0.12, u);
  }
  i.box(12.8, 0.54, -1.8, 1.9, 0.85, 1.25, u, !0), i.box(12.8, 0.75, -1.15, 1.3, 0.42, 0.035, A);
  const y = [];
  for (const [s, p, I, M] of [
    [-10, 5, 8, 9],
    [1.5, 5, 8.5, 9],
    [-10, -6, 8, 8]
  ]) {
    for (let E = 0; E < 3; E++) {
      const T = s - I * 0.35 + E * I * 0.35;
      i.pipe(
        [
          [T, 0.4, p - M * 0.44],
          [T, 0.4, p + M * 0.44]
        ],
        0.025,
        g
      ), i.cylinder(T, 0.58, p, 0.035, 0.4, l, 0.035, 6), y.push({ start: [T, 0.8, p], direction: [1.6, 1, 1.9] });
    }
    i.box(s, 0.36, p, I + 0.15, 0.08, M + 0.15, f);
  }
  Yt(r, t, y, "#b3ead6", 16);
  for (const s of [8.6, 10, 12, 13.4])
    i.box(s, 1.3, -3.95, 0.7, 0.85, 0.04, u), i.box(s, 1.3, -3.91, 0.62, 0.68, 0.025, m);
  for (let s = 0; s < 4; s++)
    for (let p = 0; p < 3; p++) {
      const I = 9.4 + s * 1.05, M = -8.8 + p * 1.6;
      i.box(I, 2.43, M, 0.98, 0.09, 1.44, l, !1, [-0.18, 0, 0]), i.box(I, 2.49, M, 0.88, 0.035, 1.32, w, !1, [-0.18, 0, 0]);
    }
  for (let s = 0; s < 5; s++) {
    i.box(8.3 + s * 1.18, 0.42, -11, 0.92, 0.7, 0.84, d, !0);
    for (let p = 0; p < 4; p++)
      i.box(8.3 + s * 1.18, 0.2 + p * 0.14, -10.56, 0.94, 0.035, 0.04, h);
  }
  for (const [s, p] of [
    [-14, -10],
    [14, -10]
  ])
    i.cylinder(s, 0.35, p, 0.52, 0.4, l, 0.42, 12), i.box(s + 0.3, 0.8, p, 0.22, 0.5, 0.23, u);
  const S = [];
  for (let s = 0; s < 20; s++) {
    const p = -15 + s * 1.58, I = 11.85;
    for (let M = 0; M < 3; M++)
      S.push({
        p: [p + (De(s + M) - 0.5) * 0.4, 1 + M * 0.27, I],
        s: [0.48, 0.34, 0.43],
        color: M % 2 ? "#739a71" : "#52785b"
      });
  }
  Ee(r, new o.IcosahedronGeometry(1, 1), te("#6a9067", 0.9, 0.03), S, {
    name: "orchard-canopies"
  });
  const v = new o.Group();
  v.name = "autonomous-farm-rover", r.add(v);
  const x = new Ve(v);
  x.box(0, 0.37, 0, 0.63, 0.35, 1.1, h, !0), x.box(0, 0.79, -0.1, 0.48, 0.55, 0.55, u, !0), x.box(0, 1.08, -0.1, 0.58, 0.06, 0.64, h), x.box(0, 0.8, 0.19, 0.42, 0.3, 0.03, m);
  for (const s of [-0.38, 0.38])
    for (const p of [-0.35, 0.38])
      x.add(
        new o.CylinderGeometry(0.2, 0.2, 0.13, 12),
        te("#15261f", 0.85, 0.1),
        s,
        0.25,
        p,
        [0, 0, Math.PI / 2]
      );
  x.box(0, 0.45, 0.59, 0.42, 0.08, 0.04, A), x.flush("farm-rover-parts"), v.position.set(-4, 0, 5);
  for (const s of [c.parts.drone, ...c.parts.turbines])
    s.traverse((p) => p.castShadow = !1);
  return Ye(r, [
    [-10, 0.38, 5, 9, 10],
    [1.5, 0.38, 5, 9, 10],
    [-10, 0.38, -6, 9, 9],
    [11, 0.18, -7, 7, 8]
  ]), i.flush("farm-infrastructure"), n.userData.features = [
    "leaf-canopies",
    "wind-shader",
    "greenhouse-vents",
    "hydroponics",
    "filtration",
    "irrigation-jets",
    "autonomous-rover"
  ], c.dynamicShadows = !0, (s) => {
    v.position.z = Math.sin(s * 0.12) * 7, v.rotation.y = Math.cos(s * 0.12) > 0 ? 0 : Math.PI;
  };
}
function Go(c, e, a, t) {
  const n = new o.Group();
  n.name = "industrial-detail", c.root.add(n);
  const r = new Ve(n), i = te("#9eafb9", 0.28, 0.78), l = te("#25343e", 0.48, 0.65), u = te("#c48b44", 0.45, 0.55), h = Be("#a3dae6", 0.7), d = te("#172127", 0.9, 0.05), g = ut("#193c4c", "#7ce7ed", t, { floor: 3, window: 0.82, warm: 0 });
  ft(c.root, "152e39", g);
  for (const w of [-15, 0, 15]) {
    for (const b of [-11, 10])
      r.box(w, 3.2, b, 0.22, 6.3, 0.25, i), r.box(w, 0.2, b, 0.68, 0.26, 0.7, l, !0);
    r.box(w, 6.25, -0.5, 0.22, 0.3, 21.5, i);
    for (const b of [-8, -2, 5, 9]) r.box(w, 6.45, b, 0.4, 0.13, 1.2, u);
  }
  for (const w of [-9, 9]) {
    r.box(0, 6.35, w, 31, 0.25, 0.2, i);
    for (let b = -14; b < 15; b += 3.5)
      r.beam(ee(b, 5.65, w), ee(b + 3.5, 6.3, w), 0.07, 0.07, i), r.box(b + 1.6, 5.65, w, 2.2, 0.08, 0.22, l), r.box(b + 1.6, 5.59, w, 1.9, 0.035, 0.18, h);
  }
  for (const w of [-1, 1.4]) {
    r.box(0, 0.18, w, 29, 0.035, 0.06, u);
    for (let b = 0; b < 15; b++)
      r.box(-14 + b * 2, 0.19, w, 0.45, 0.02, 0.35, l, !1, [0, 0.55, 0]);
  }
  for (let w = 0; w < 3; w++) {
    const b = -10 + w * 7;
    for (const m of [-1, 1])
      r.pipe(
        [
          [b + m * 1.9, 0.3, -10],
          [b + m * 1.9, 3.6, -10],
          [b + m * 1.9, 3.9, -11],
          [b + m * 1.9, 5.6, -11]
        ],
        0.055,
        i
      );
    for (let m = 0; m < 7; m++) r.box(b - 1.7 + m * 0.45, 3.51, -10, 0.24, 0.05, 1.5, l);
    for (let m = 0; m < 4; m++) r.box(b - 1.2 + m * 0.8, 1.45, -8.65, 0.05, 0.88, 0.025, i);
    r.box(b + 1.65, 1.85, -8.47, 0.4, 0.7, 0.06, l);
    for (let m = 0; m < 3; m++)
      r.cylinder(b + 1.62 + m * 0.05, 2.2, -8.4, 0.025, 0.04, m === 0 ? h : u, 0.025, 6);
  }
  for (let w = 0; w < 4; w++) {
    const b = -8 + w * 2.4;
    for (let m = 0; m < 7; m++) r.box(13.96, 0.5 + m * 0.17, b, 0.025, 0.055, 1.3, l);
    r.box(13.93, 1.65, b, 0.03, 0.2, 0.45, u), r.pipe(
      [
        [15, 2.2, b],
        [15, 3, b],
        [15, 3, b + 0.5],
        [13, 3, b + 0.5]
      ],
      0.045,
      i
    );
  }
  for (const w of [-10, -6])
    r.cylinder(-15, 1.1, w, 0.6, 1.6, i, 0.6, 20), r.ring(-15, 1.98, w, 0.59, 0.035, l), r.pipe(
      [
        [-15, 1.6, w],
        [-13, 1.6, w],
        [-13, 0.4, w]
      ],
      0.11,
      u
    ), r.ring(-13, 1, w, 0.2, 0.035, i, [0, 0, 0]);
  r.box(-14.6, 2.7, 1, 1.8, 0.15, 16, l);
  for (const w of [-6, -2, 2, 6, 9])
    r.box(-15.4, 3.2, w, 0.04, 1, 0.04, i), r.box(-13.8, 3.2, w, 0.04, 1, 0.04, i);
  for (const w of [-15.4, -13.8])
    r.pipe(
      [
        [w, 3.7, -7],
        [w, 3.7, 9]
      ],
      0.035,
      u
    );
  for (let w = 0; w < 7; w++) r.box(-14.5, 0.3 + w * 0.36, 10.8 - w * 0.36, 1.5, 0.08, 0.38, i);
  const A = new o.ShaderMaterial({
    uniforms: { screenTime: t },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec2 v;uniform float screenTime;void main(){float grid=step(.95,fract(v.x*12.))+step(.95,fract(v.y*8.));float wave=pow(max(0.,1.-abs(v.y-(.52+sin(v.x*18.+screenTime*2.)*.14))*35.),2.);float bar=step(.1,v.x)*step(v.x,.7)*step(.1,v.y)*step(v.y,.16);vec3 c=vec3(.025,.1,.12)+vec3(.12,.65,.72)*(wave*.9+bar*.5+grid*.05);gl_FragColor=vec4(c,1.);}"
  });
  for (let w = 0; w < 3; w++)
    r.add(new o.PlaneGeometry(0.35, 0.5), A, -8.35 + w * 7, 1.95, -8.425);
  for (const [w, b] of c.parts.arms.entries()) {
    const m = new Ve(b.elbow);
    m.box(0, 1.87, 0, 0.43, 0.3, 0.5, l, !0);
    for (const y of [-1, 1])
      m.box(y * 0.24, 2.2, 0, 0.07, 0.48, 0.15, i), m.cylinder(y * 0.29, 1.98, 0, 0.055, 0.06, u, 0.055, 8);
    m.pipe(
      [
        [0.26, 0.1, 0.16],
        [0.32, 0.7, 0.23],
        [0.22, 1.4, 0.17],
        [0.2, 1.85, 0.12]
      ],
      0.035,
      d
    ), m.flush("robot-gripper-detail");
  }
  const f = [];
  for (let w = 0; w < 64; w++)
    f.push({
      p: [-15 + w % 16 * 1.9, 0.24, w < 32 ? -10.8 : 10.8],
      s: [0.035, 0.035, 0.035]
    });
  Ee(n, new o.CylinderGeometry(1, 1, 1, 6), i, f, {
    name: "anchor-bolts"
  }), Ye(n, [
    [-10, 0.17, -10, 5.5, 4],
    [-3, 0.17, -10, 5.5, 4],
    [4, 0.17, -10, 5.5, 4]
  ]), r.flush("factory-structural-detail"), c.root.userData.features = [
    "gantry",
    "roof-bracing",
    "pneumatic-manifolds",
    "service-walkway",
    "diagnostic-screens",
    "articulated-grippers"
  ], c.dynamicShadows = !0;
}
function Ao(c, e, a, t) {
  const n = new o.Group();
  n.name = "campus-detail", c.root.add(n);
  const r = new Ve(n), i = te("#afc3d5", 0.3, 0.62), l = te("#253551", 0.62, 0.3), u = te("#557187", 0.85, 0.08), h = te("#467467", 0.92, 0.02), d = Be("#b29af0", 0.42), g = Be("#97dbe8", 0.45), A = te("#244b5d", 0.2, 0.75), f = ut("#3a527b", "#9ab9ed", t, { floor: 1.7, window: 0.62, warm: 0.18 });
  ft(c.root, "697ab0", f), ft(c.root, "70eaff", Be("#769ebf", 0.17));
  const w = [];
  c.parts.towers.forEach(([y, S, v, x, s], p) => {
    r.box(y, 0.4, S, x + 1.1, 0.7, s + 1, u, !0), r.box(y, 1.15, S + s / 2 + 0.25, x + 0.6, 0.12, 0.62, i);
    for (const I of [-1, 1])
      r.box(y + I * (x / 2 - 0.1), 0.8, S + s / 2 + 0.35, 0.14, 1.1, 0.2, i);
    r.box(y, v + 0.28, S, x + 0.12, 0.12, s + 0.12, l);
    for (const I of [-1, 1])
      r.box(y + I * x / 2, v + 0.51, S, 0.1, 0.38, s + 0.2, i), r.box(y, v + 0.51, S + I * s / 2, x + 0.2, 0.38, 0.1, i);
    r.box(y - x * 0.2, v + 0.66, S - s * 0.2, x * 0.28, 0.6, s * 0.3, u, !0);
    for (let I = 0; I < 3; I++) {
      r.box(y + x * 0.1 + I * 0.42, v + 0.58, S - s * 0.2, 0.32, 0.35, 0.8, i, !0);
      for (let M = 0; M < 4; M++)
        r.box(y + x * 0.1 + I * 0.42, v + 0.77, S - s * 0.48 + M * 0.18, 0.25, 0.025, 0.035, l);
    }
    for (let I = 0; I < 3; I++) {
      const M = y - x * 0.3 + I * x * 0.29;
      r.box(M, v + 0.52, S + s * 0.18, x * 0.23, 0.1, s * 0.37, i, !1, [-0.16, 0, 0]), r.box(M, v + 0.58, S + s * 0.18, x * 0.21, 0.025, s * 0.33, A, !1, [-0.16, 0, 0]);
      for (let E = 0; E < 3; E++)
        r.box(
          M - x * 0.07 + E * x * 0.07,
          v + 0.61,
          S + s * 0.18,
          0.012,
          0.01,
          s * 0.33,
          g,
          !1,
          [-0.16, 0, 0]
        );
    }
    for (let I = 0; I < 5; I++)
      r.box(y - x * 0.4 + I * x * 0.2, v * 0.52, S + s / 2 + 0.06, 0.045, v * 0.85, 0.08, i);
    p < 2 && (r.box(y, v * 0.5, S + s / 2 + 0.09, x * 0.86, 0.04, 0.08, d), r.box(y + x / 2 + 0.09, v * 0.5, S, 0.08, 0.04, s * 0.9, d)), w.push([y, 0.07, S, x * 1.7, s * 1.8]);
  });
  for (const [y, S, v, x] of [
    [-4, 4.7, -3.8, 2.8],
    [5, 2.6, -2.8, 3.3]
  ]) {
    r.box((v + x) / 2, S, y, x - v, 0.17, 1.4, i), r.box((v + x) / 2, S + 1.2, y, x - v, 0.09, 1.4, l);
    for (const s of [-1, 1])
      r.box((v + x) / 2, S + 0.65, y + s * 0.66, x - v, 1.12, 0.025, f), r.box((v + x) / 2, S + 0.08, y + s * 0.57, x - v, 0.04, 0.04, d);
    for (let s = v; s <= x; s += 0.6)
      for (const p of [-1, 1]) r.box(s, S + 0.65, y + p * 0.68, 0.035, 1.15, 0.035, i);
  }
  r.cylinder(0, 0.18, 4, 2.7, 0.22, u, 2.7, 48), r.cylinder(0, 2, 4, 0.08, 3.7, i, 0.08, 10), r.cylinder(0, 3.7, 4, 2.3, 0.08, l, 1.9, 48);
  for (let y = 0; y < 12; y++) {
    const S = y * Math.PI / 6;
    r.beam(
      ee(0, 3.9, 4),
      ee(Math.cos(S) * 2.3, 3.68, 4 + Math.sin(S) * 2.3),
      0.035,
      0.045,
      i
    );
  }
  r.ring(0, 3.72, 4, 2.3, 0.035, d);
  const b = new o.Mesh(
    new o.CircleGeometry(1.3, 48),
    ht(t, { color: "#344e6b", tint: "#a8b8ed" })
  );
  b.rotation.x = -Math.PI / 2, b.position.set(0, 0.31, 4), n.add(b), Yt(
    n,
    t,
    Array.from({ length: 10 }, (y, S) => {
      const v = S * Math.PI / 5;
      return {
        start: [Math.cos(v) * 1.1, 0.33, 4 + Math.sin(v) * 1.1],
        direction: [-Math.cos(v) * 0.8, 0.9, -Math.sin(v) * 0.8]
      };
    }),
    "#c3d3f5",
    10
  );
  for (const [y, S] of [
    [-3, 9],
    [3, 9],
    [-14, 1],
    [13, -4]
  ]) {
    r.box(y, 0.35, S, 1.8, 0.55, 0.9, l, !0), r.box(y, 0.67, S, 1.6, 0.12, 0.8, h, !0);
    for (const v of [-1, 1]) r.box(y + v * 0.8, 0.68, S, 0.04, 0.035, 0.85, d);
  }
  for (const y of [-9, 0, 9])
    for (let S = 0; S < 5; S++) r.box(-0.65 + S * 0.3, 0.08, y, 0.15, 0.025, 1.35, i);
  for (let y = 0; y < 6; y++) {
    const S = -8 + y * 2.8;
    r.box(S, 0.09, 11.6, 1.6, 0.025, 1.9, u), r.box(S, 1, 12.1, 0.28, 1.7, 0.25, l, !0), r.box(S, 1.45, 11.95, 0.19, 0.25, 0.035, g), r.pipe(
      [
        [S + 0.14, 1.4, 12.1],
        [S + 0.3, 0.9, 12],
        [S + 0.25, 0.4, 11.7]
      ],
      0.024,
      i
    );
  }
  const m = [];
  for (let y = 0; y < 32; y++) {
    const S = -14.6 + y % 16 * 1.94, v = y < 16 ? -11.4 : 11.4;
    for (let x = 0; x < 3; x++)
      m.push({
        p: [S + (De(y + x) - 0.5) * 0.35, 1.18 + x * 0.22, v],
        s: [0.48, 0.34, 0.43],
        color: x === 1 ? "#5a8a83" : "#3b6b63"
      });
  }
  Ee(n, new o.IcosahedronGeometry(1, 1), h, m, {
    name: "campus-tree-canopies"
  });
  for (const y of c.parts.cars) {
    const S = new Ve(y);
    for (const v of [-0.35, 0.35])
      for (const x of [-0.36, 0.36])
        S.add(new o.CylinderGeometry(0.12, 0.12, 0.08, 8), l, v, 0.19, x, [
          0,
          0,
          Math.PI / 2
        ]);
    S.box(0, 0.32, 0.63, 0.4, 0.06, 0.035, g), S.flush("ev-detail"), y.traverse((v) => v.castShadow = !1);
  }
  r.flush("campus-architecture"), Ye(n, w), c.root.userData.features = [
    "curtain-wall",
    "terraced-podiums",
    "rooftop-hvac",
    "photovoltaics",
    "skybridges",
    "arrival-pavilion",
    "fountain",
    "ev-charging"
  ], c.dynamicShadows = !1;
}
function Io(c, e, a, t) {
  const n = { value: 0 }, r = e === "agriculture" ? Co(c, a, t, n) : e === "industry" ? Go(c, a, t, n) : Ao(c, a, t, n), i = c.update.bind(c);
  return c.update = (l, u) => {
    i(l, u), u && (n.value = a.shader ? l : 0, r?.(l));
  }, c;
}
function L(c, e, a, t, n, r, i, l) {
  const u = new o.Mesh(new o.BoxGeometry(n, r, i), l);
  return u.position.set(e, a, t), u.castShadow = !0, u.receiveShadow = !0, c.add(u), u;
}
function Se(c, e, a, t, n, r, i, l = n) {
  const u = new o.Mesh(new o.CylinderGeometry(l, n, r, 24), i);
  return u.position.set(e, a, t), u.castShadow = !0, c.add(u), u;
}
function we(c, e, a, t = 1) {
  const n = new o.Line(
    new o.BufferGeometry().setFromPoints(e.map((r) => new o.Vector3(...r))),
    new o.LineBasicMaterial({ color: a, transparent: t < 1, opacity: t })
  );
  return c.add(n), n;
}
function $(c, e = {}) {
  return new o.MeshStandardMaterial({ color: c, roughness: 0.65, metalness: 0.2, ...e });
}
function ze(c, e = 1) {
  return new o.MeshBasicMaterial({ color: c, transparent: e < 1, opacity: e });
}
function Oe(c, e, a) {
  return { name: c, position: new o.Vector3(...e), detail: a };
}
function Ne(c) {
  return (Math.sin(c * 127.1 + 311.7) * 43758.5453 % 1 + 1) % 1;
}
function Xt(c, e, a, t, n = 2) {
  const r = new o.Mesh(
    new o.PlaneGeometry(n * 2, n * 2),
    new o.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: o.AdditiveBlending,
      uniforms: { tint: { value: new o.Color(t) } },
      vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec2 v;uniform vec3 tint;void main(){float d=length(v-.5)*2.;gl_FragColor=vec4(tint,pow(max(0.,1.-d),3.)*.6);}"
    })
  );
  return r.rotation.x = -Math.PI / 2, r.position.set(e, 0.17, a), c.add(r), r;
}
function xe(c, e = []) {
  c.updateWorldMatrix(!0, !0);
  const a = new Set(e), t = /* @__PURE__ */ new Map();
  function n(i) {
    if (!a.has(i)) {
      if (i.isMesh && !i.isInstancedMesh && !Array.isArray(i.material) && !i.material.transparent && !i.material.isShaderMaterial) {
        const l = i.material, u = [
          l.type,
          l.color?.getHex(),
          l.roughness,
          l.metalness,
          l.emissive?.getHex(),
          l.side
        ].join(":");
        t.has(u) || t.set(u, []), t.get(u).push(i);
      }
      for (const l of i.children) n(l);
    }
  }
  n(c);
  const r = new o.Matrix4().copy(c.matrixWorld).invert();
  for (const i of t.values()) {
    if (i.length < 2) continue;
    const l = i.map(
      (d) => d.geometry.clone().applyMatrix4(new o.Matrix4().multiplyMatrices(r, d.matrixWorld))
    ), u = mt(l, !1);
    if (l.forEach((d) => d.dispose()), !u) continue;
    const h = new o.Mesh(u, i[0].material);
    h.castShadow = i.some((d) => d.castShadow), h.receiveShadow = i.some((d) => d.receiveShadow), c.add(h);
    for (const d of i)
      d.removeFromParent(), d.geometry.dispose();
  }
}
function Re(c, e = []) {
  c.updateWorldMatrix(!0, !0);
  const a = new Set(e), t = /* @__PURE__ */ new Map(), n = c.matrixWorld.clone().invert();
  function r(i) {
    if (!a.has(i)) {
      if (i.isLine && !i.material?.isShaderMaterial) {
        const l = i.material, u = [l.color?.getHex(), l.opacity, l.depthWrite, l.blending].join(":");
        t.has(u) || t.set(u, { material: l, objects: [], points: [] });
        const h = t.get(u), d = i.geometry.getAttribute("position"), g = new o.Matrix4().multiplyMatrices(n, i.matrixWorld), A = i.isLineSegments ? 2 : 1;
        for (let f = 0; f < d.count - 1; f += A)
          for (const w of [f, f + 1]) {
            const b = new o.Vector3().fromBufferAttribute(d, w).applyMatrix4(g);
            h.points.push(b.x, b.y, b.z);
          }
        h.objects.push(i);
      }
      for (const l of i.children) r(l);
    }
  }
  r(c);
  for (const { material: i, objects: l, points: u } of t.values()) {
    if (l.length < 2) continue;
    const h = new o.BufferGeometry().setAttribute(
      "position",
      new o.Float32BufferAttribute(u, 3)
    ), d = new o.LineSegments(h, i);
    d.name = "batched-architectural-lines", d.raycast = () => {
    }, c.add(d), l.forEach((g) => {
      g.removeFromParent(), g.geometry.dispose();
    });
  }
}
function Eo(c) {
  const e = new o.Group();
  c.add(e);
  const a = new o.Group(), t = new o.Group();
  e.add(a, t);
  const n = $("#394048", { metalness: 0.45 }), r = $("#b5bdc2", { metalness: 0.75, roughness: 0.3 }), i = $("#252d34", { metalness: 0.65 }), l = $("#e69538", { metalness: 0.4 }), u = ze("#ffb34e"), h = $("#1a2026");
  L(e, 0, -0.6, 0, 34, 1.2, 26, i), L(e, 0, 0.04, 0, 33.6, 0.12, 25.6, n);
  for (let s = -16; s <= 16; s += 2)
    we(
      e,
      [
        [s, 0.12, -12.6],
        [s, 0.12, 12.6]
      ],
      "#77818b",
      0.17
    );
  for (let s = -12; s <= 12; s += 2)
    we(
      e,
      [
        [-16.7, 0.12, s],
        [16.7, 0.12, s]
      ],
      "#77818b",
      0.17
    );
  we(
    e,
    [
      [-17, -0.4, -13],
      [17, -0.4, -13],
      [17, -0.4, 13],
      [-17, -0.4, 13],
      [-17, -0.4, -13]
    ],
    "#9b6934"
  ), L(e, 0, 2.3, -12.5, 33.5, 4.5, 0.25, $("#434c55")), L(e, -16.5, 1.3, 0, 0.25, 2.5, 25, i);
  for (let s = -15; s <= 15; s += 3)
    L(e, s, 2.7, -12.1, 0.25, 5.2, 0.3, r), L(e, s, 4.8, -12.25, 2.3, 0.14, 0.18, ze("#bedcea")), L(e, s, 2.2, -12.3, 2, 1.2, 0.12, $("#1d3945", { metalness: 0.7, roughness: 0.2 }));
  const d = [], g = new o.InstancedMesh(new o.BoxGeometry(1.5, 0.12, 1.3), r, 12), A = new o.InstancedMesh(
    new o.BoxGeometry(1.25, 0.9, 1.1),
    $("#91a2aa"),
    12
  ), f = new o.InstancedMesh(
    new o.BoxGeometry(0.7, 0.18, 0.02),
    ze("#c6e3e6"),
    12
  ), w = new o.Object3D();
  a.add(g, A, f);
  for (const s of [g, A, f])
    s.instanceMatrix.setUsage(o.DynamicDrawUsage), s.receiveShadow = !0, s.frustumCulled = !1;
  function b(s, p) {
    const I = (p * 0.7 + s.offset) % 25 - 12.5;
    for (const [M, E, T] of [
      [g, 1.15, s.z],
      [A, 1.65, s.z],
      [f, 1.67, s.z + 0.56]
    ])
      w.position.set(I, E, T), w.updateMatrix(), M.setMatrixAt(s.index, w.matrix);
  }
  for (const s of [-4, 5]) {
    L(a, 0, 0.7, s, 26, 0.4, 2.2, i);
    for (const p of [s - 1.1, s + 1.1]) L(a, 0, 1, p, 26, 0.2, 0.13, r);
    for (let p = 0; p < 53; p++) {
      const I = new o.Mesh(new o.CylinderGeometry(0.09, 0.09, 1.85, 8), r);
      I.rotation.x = Math.PI / 2, I.position.set(-12.7 + p * 0.49, 0.96, s), a.add(I);
    }
    for (let p = 0; p < 6; p++) {
      const I = { index: d.length, offset: p * 4, z: s };
      b(I, 0), d.push(I), A.setColorAt(I.index, new o.Color(p % 2 ? "#97a9b2" : "#c3cdd0"));
    }
    for (const p of [-7, 8]) {
      L(a, p, 2.1, s - 1.4, 0.3, 3, 0.3, i), L(a, p, 2.1, s + 1.4, 0.3, 3, 0.3, i), L(a, p, 3.55, s, 0.4, 0.3, 3.1, r), L(a, p, 3.36, s, 0.15, 0.04, 2.6, u);
      const I = new o.Mesh(
        new o.PlaneGeometry(2.3, 2.4),
        new o.ShaderMaterial({
          transparent: !0,
          depthWrite: !1,
          side: o.DoubleSide,
          uniforms: { time: { value: 0 } },
          vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader: "varying vec2 v;uniform float time;void main(){float b=pow(max(0.,1.-abs(v.y-fract(time*.3))*52.),3.);gl_FragColor=vec4(1.,.58,.18,.018+b*.55);}"
        })
      );
      I.rotation.y = Math.PI / 2, I.position.set(p, 2.1, s), a.add(I);
    }
  }
  const m = [];
  for (const [s, p, I] of [
    [-10, -7, 1],
    [-1, -7, 1],
    [11, -7, 1],
    [-11, 8, -1],
    [0, 8, -1],
    [10, 8, -1]
  ]) {
    L(a, s, 0.45, p, 2.2, 0.7, 2, $("#69737a")), Se(a, s, 0.98, p, 0.55, 0.45, i);
    const M = new o.Group();
    M.position.set(s, 1.18, p), M.rotation.y = I > 0 ? 0 : Math.PI, a.add(M);
    const E = new o.Group();
    M.add(E), E.rotation.x = 0.35, L(E, 0, 1, 0, 0.57, 2, 0.6, l);
    const T = Se(E, 0, 0.1, 0, 0.4, 0.74, r);
    T.rotation.z = Math.PI / 2;
    const _ = new o.Group();
    _.position.y = 2, E.add(_), _.rotation.x = 1.2, L(_, 0, 0.9, 0, 0.4, 1.8, 0.45, l);
    const ae = Se(_, 0, 0, 0, 0.3, 0.7, i);
    ae.rotation.z = Math.PI / 2;
    const Z = new o.Group();
    Z.position.y = 1.9, _.add(Z), Se(Z, 0, 0, 0, 0.22, 0.5, r);
    for (const G of [-0.2, 0.2]) L(Z, G, 0.35, 0, 0.09, 0.5, 0.14, i);
    m.push({ base: M, shoulder: E, elbow: _ }), Xt(t, s, p, "#ffae46", 2);
  }
  for (let s = 0; s < 3; s++) {
    const p = -10 + s * 7;
    L(a, p, 1.7, -10, 4.5, 3.2, 2.5, $("#85939b")), L(
      a,
      p,
      1.9,
      -8.71,
      2.7,
      1.8,
      0.08,
      $("#152e39", { roughness: 0.1, metalness: 0.8 })
    ), L(a, p + 1.65, 1.8, -8.6, 0.47, 0.8, 0.15, i), L(a, p + 1.65, 1.9, -8.5, 0.3, 0.4, 0.02, ze("#83bcc6")), L(a, p, 3.38, -10, 4.2, 0.12, 2.2, i), Se(t, p + 1.7, 3.7, -9.2, 0.07, 0.55, i), Se(t, p + 1.7, 3.95, -9.2, 0.09, 0.13, ze("#72d9a6"));
  }
  for (let s = 0; s < 4; s++) {
    L(t, 15, 1.1, -8 + s * 2.4, 2, 2, 1.8, $("#687782"));
    for (let p = 0; p < 4; p++)
      L(t, 13.98, 1 + p * 0.15, -8 + s * 2.4, 0.02, 0.05, 1.2, i);
  }
  for (const s of [-0.7, 1.3])
    we(
      t,
      [
        [-15, 0.17, s],
        [14, 0.17, s]
      ],
      "#e5a14c",
      0.9
    );
  for (let s = 0; s < 15; s++) {
    const p = L(t, -14 + s * 2, 0.15, 11.6, 0.7, 0.025, 0.32, ze("#d19948"));
    p.rotation.y = -0.5;
  }
  const y = new o.Group();
  e.add(y), L(y, 0, 0.4, 0, 1.8, 0.6, 1.1, l), L(y, 0, 0.82, 0, 1.25, 0.25, 0.9, r);
  for (const s of [-0.6, 0.6])
    for (const p of [-0.57, 0.57]) {
      const I = Se(y, s, 0.3, p, 0.19, 0.1, h);
      I.rotation.x = Math.PI / 2;
    }
  L(y, 0.9, 0.4, 0, 0.04, 0.1, 0.7, u);
  const S = new o.Group();
  t.add(S);
  for (let s = 0; s < 3; s++)
    we(
      S,
      [
        [-15, 5 + s * 0.12, -11],
        [-15, 5 + s * 0.12, 10],
        [14, 5 + s * 0.12, 10]
      ],
      "#81939b",
      0.45
    );
  const v = new o.Mesh(
    new o.PlaneGeometry(33, 25),
    new o.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      uniforms: { time: { value: 0 } },
      vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec2 v;uniform float time;void main(){float a=pow(max(0.,1.-abs(v.x-fract(time*.05))*45.),2.);gl_FragColor=vec4(1.,.65,.2,a*.14);}"
    })
  );
  v.rotation.x = -Math.PI / 2, v.position.y = 0.19, t.add(v), xe(
    a,
    m.map((s) => s.base)
  ), xe(t), xe(e, [a, t, y]), xe(y);
  for (const s of m)
    xe(s.elbow), xe(s.shoulder, [s.elbow]);
  Re(t), Re(
    a,
    m.map((s) => s.base)
  ), Re(e, [a, t, y]);
  const x = [];
  return e.traverse((s) => {
    s.material?.uniforms?.time && x.push(s.material);
  }), {
    root: e,
    parts: { arms: m, agv: y, machines: a, utilities: t },
    home: [36, 32, 42],
    target: [0, 0, 0],
    labels: [
      Oe("01 / 自动装配线", [-3, 3, 5], "运行中 · 节拍 24.8 s · 完成率 98.6%"),
      Oe("02 / 精密加工单元", [4, 4, -10], "主轴 8,600 rpm · 温度 42.1°C"),
      Oe("AGV 物流通道", [-3, 1, 0.3], "任务执行中 · 电量 86%")
    ],
    update(s, p) {
      if (p) {
        m.forEach((I, M) => {
          I.base.rotation.y = (M < 3 ? 0 : Math.PI) + Math.sin(s * 0.55 + M) * 0.3, I.shoulder.rotation.x = 0.35 + Math.sin(s * 0.7 + M) * 0.25, I.elbow.rotation.x = 1.2 + Math.cos(s * 0.7 + M) * 0.35;
        }), d.forEach((I) => b(I, s));
        for (const I of [g, A, f])
          I.instanceMatrix.needsUpdate = !0;
        y.position.set(Math.sin(s * 0.12) * 12, 0, 0.3), y.rotation.y = Math.cos(s * 0.12) > 0 ? 0 : Math.PI, x.forEach((I) => I.uniforms.time.value = s);
      }
    },
    setLayer(s) {
      a.visible = s !== "utilities", t.visible = s !== "machines";
    }
  };
}
function zo(c) {
  const e = new o.Group();
  c.add(e);
  const a = new o.Group(), t = new o.Group(), n = new o.Group();
  e.add(a, t, n);
  const r = $("#151b37"), i = $("#222b47"), l = $("#697ab0", { metalness: 0.75, roughness: 0.22 }), u = $("#b6c9e8", { metalness: 0.4 }), h = ze("#aa92ff"), d = ze("#70eaff"), g = $("#325f64");
  L(e, 0, -0.65, 0, 35, 1, 27, r), L(e, 0, -0.1, 0, 33, 0.15, 25, i);
  for (const m of [-11, 0, 11]) L(e, m, 0.01, 0, 1.8, 0.08, 24, r);
  for (const m of [-9, 0, 9]) L(e, 0, 0.02, m, 33, 0.08, 1.8, r);
  for (const m of [-11, 0, 11])
    for (let y = -11; y < 12; y += 1.5) L(e, m, 0.09, y, 0.06, 0.02, 0.65, u);
  for (const m of [-9, 0, 9])
    for (let y = -15; y < 16; y += 1.5) L(e, y, 0.09, m, 0.65, 0.02, 0.06, u);
  const A = [
    [-6, -4, 7, 4, 4],
    [5, -4, 10, 4.2, 4],
    [-6, 5, 4, 6, 4],
    [6, 5, 5, 5, 4],
    [-14, -4, 3, 3, 4],
    [14, 5, 3.4, 3, 4]
  ];
  A.forEach(([m, y, S, v, x], s) => {
    L(a, m, S / 2, y, v, S, x, l), L(a, m, S + 0.1, y, v + 0.2, 0.2, x + 0.2, u);
    for (let p = 0.7; p < S; p += 0.65)
      L(a, m, p, y + x / 2 + 0.02, v, 0.045, 0.035, s % 2 ? d : h), L(a, m + v / 2 + 0.02, p, y, 0.035, 0.045, x, d);
    for (let p = m - v / 2 + 0.5; p < m + v / 2; p += 0.65)
      L(a, p, S / 2, y + x / 2 + 0.04, 0.035, S, 0.025, u);
    L(a, m, S + 0.24, y, v * 0.6, 0.1, x * 0.65, r);
    for (let p = 0; p < 3; p++)
      L(t, m - v * 0.25 + p * v * 0.24, S + 0.35, y, v * 0.19, 0.08, x * 0.55, d);
  });
  for (let m = 0; m < 34; m++) {
    const y = -15 + m % 17 * 1.9, S = m < 17 ? -11.3 : 11.3;
    Se(e, y, 0.55, S, 0.07, 1, u);
    const v = new o.Mesh(new o.IcosahedronGeometry(0.55, 0), g);
    v.position.set(y, 1.35, S), e.add(v);
  }
  Se(e, 0, 0.12, 4, 2.5, 0.16, r);
  const f = new o.Mesh(new o.TorusGeometry(2.25, 0.035, 6, 80), d);
  f.rotation.x = Math.PI / 2, f.position.set(0, 0.25, 4), e.add(f);
  for (const m of [-15, 15])
    for (const y of [-8, 8])
      Se(n, m, 1.4, y, 0.05, 2.8, u), L(n, m, 2.8, y, 0.45, 0.2, 0.2, d);
  const w = new o.Mesh(
    new o.PlaneGeometry(35, 27),
    new o.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: o.AdditiveBlending,
      uniforms: { time: { value: 0 } },
      vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec2 v;uniform float time;void main(){float r=length((v-.5)*vec2(1.3,1.));float wave=1.-smoothstep(0.,.024,abs(r-mod(time*.065,.8)));float grid=pow(max(0.,1.-abs(sin(v.x*180.)*sin(v.y*140.))),18.);gl_FragColor=vec4(.37,.49,1.,wave*.36+grid*.035);}"
    })
  );
  w.rotation.x = -Math.PI / 2, w.position.y = 0.18, e.add(w), we(
    e,
    [
      [-17, 0.2, -13],
      [17, 0.2, -13],
      [17, 0.2, 13],
      [-17, 0.2, 13],
      [-17, 0.2, -13]
    ],
    "#8178ff",
    0.8
  );
  const b = [];
  for (let m = 0; m < 7; m++) {
    const y = new o.Group();
    L(y, 0, 0.3, 0, 0.7, 0.35, 1.2, m % 2 ? u : h), L(y, 0, 0.5, 0, 0.5, 0.15, 0.6, l), e.add(y), b.push(y);
  }
  return xe(a), xe(t), xe(n), xe(e, [a, t, n, w, ...b]), Re(e, [a, t, n, w, ...b]), {
    root: e,
    parts: { buildings: a, energy: t, security: n, cars: b, towers: A },
    home: [36, 31, 42],
    target: [0, 1, 0],
    labels: [
      Oe(
        "01 · 科创总部",
        [5, 11, -4],
        "科创总部 · 入驻企业 42 家 · 使用率 96.2% · 设备运行正常"
      ),
      Oe("02 · 研发中心", [-6, 8, -4], "研发中心 · 在园人员 1,286 人 · 环境温度 24.6°C"),
      Oe("03 · 活力中心", [6, 6, 5], "活力中心 · 今日客流 2,408 人 · 停车余位 128 个")
    ],
    setLayer(m) {
      t.visible = m !== "security", n.visible = m !== "energy", a.children.forEach((y) => {
        y.material?.color && (y.material.opacity = 1);
      });
    },
    update(m, y = !0) {
      y && (w.material.uniforms.time.value = m, b.forEach((S, v) => {
        const x = (m * 1.7 + v * 10) % 88;
        S.position.set(
          x < 28 ? -14 + x : x < 44 ? 14 : x < 72 ? 14 - (x - 44) : -14,
          0,
          x < 28 ? -8 : x < 44 ? -8 + x - 28 : x < 72 ? 8 : 8 - (x - 72)
        ), S.rotation.y = x < 28 || x >= 44 && x < 72 ? Math.PI / 2 : 0;
      }));
    }
  };
}
function Bo(c) {
  const e = new o.Group();
  c.add(e);
  const a = new o.Group(), t = new o.Group(), n = new o.Group();
  e.add(a, t, n);
  const r = $("#263e2b"), i = $("#16281f"), l = $("#748075"), u = $("#354732"), h = ze("#88e7a0"), d = $("#72bca0", {
    transparent: !0,
    opacity: 0.28,
    metalness: 0.55,
    roughness: 0.15,
    depthWrite: !1,
    side: o.DoubleSide
  });
  L(e, 0, -0.65, 0, 32, 1.3, 25, i), L(e, 0, 0.03, 0, 31.8, 0.15, 24.8, r);
  for (const M of [-0.7, -0.15])
    we(
      e,
      [
        [-16, M, -12.5],
        [16, M, -12.5],
        [16, M, 12.5],
        [-16, M, 12.5],
        [-16, M, -12.5]
      ],
      M === -0.7 ? "#365a47" : "#94c580",
      0.65
    );
  for (const M of [-15, -4, 7, 15]) L(e, M, 0.14, 0, M === -4 ? 1 : 0.45, 0.12, 24.7, l);
  for (const M of [-11.5, -1, 10.8]) L(e, 0, 0.14, M, 31.7, 0.12, 0.6, l);
  const g = new o.ConeGeometry(0.15, 0.55, 5), A = $("#8db955", { roughness: 0.9 }), f = new o.InstancedMesh(g, A, 1500);
  f.castShadow = !0;
  const w = new o.Object3D();
  let b = 0;
  [
    [-10, 5, 8, 9, "#8ea757"],
    [1.5, 5, 8.5, 9, "#b5b45e"],
    [-10, -6, 8, 8, "#5e9a62"]
  ].forEach(([M, E, T, _, ae], Z) => {
    L(a, M, 0.2, E, T, 0.24, _, u);
    for (let G = 0; G < 14; G++) {
      const z = E - _ * 0.45 + G * _ * 0.9 / 13;
      L(a, M, 0.33, z, T - 0.4, 0.08, 0.15, $("#526640"));
      for (let B = 0; B < 27; B++) {
        const j = M - T * 0.46 + B * T * 0.92 / 26;
        w.position.set(j, 0.64 + Ne(b) * 0.09, z), w.scale.setScalar(0.85 + Ne(b + 33) * 0.35), w.rotation.y = Ne(b + 7) * 3, w.updateMatrix(), f.setMatrixAt(b, w.matrix), f.setColorAt(b, new o.Color(ae).multiplyScalar(0.8 + Ne(b) * 0.4)), b++;
      }
    }
  }), f.count = b, a.add(f);
  for (let M = 0; M < 3; M++) {
    const E = -0.7 + M * 2.8, T = -6.5;
    L(e, E, 0.38, T, 2.5, 0.4, 8, $("#879d86"));
    for (let Z = 0; Z < 3; Z++)
      L(a, E - 0.75 + Z * 0.75, 0.71, T, 0.4, 0.3, 7.3, $("#6ca66d"));
    const _ = new o.CylinderGeometry(1.23, 1.23, 8, 20, 1, !0, 0, Math.PI);
    _.rotateZ(Math.PI / 2), _.rotateY(Math.PI / 2);
    const ae = new o.Mesh(_, d);
    ae.position.set(E, 1.35, T), e.add(ae);
    for (let Z = 0; Z < 6; Z++) {
      const G = T - 4 + Z * 1.6, z = [];
      for (let B = 0; B <= 20; B++) {
        const j = B / 20 * Math.PI;
        z.push([E + Math.cos(j) * 1.25, 1.35 + Math.sin(j) * 1.25, G]);
      }
      we(e, z, "#b0d9c0", 0.8), we(
        e,
        [
          [E - 1.25, 0.6, G],
          [E - 1.25, 1.35, G]
        ],
        "#96c7ab"
      ), we(
        e,
        [
          [E + 1.25, 0.6, G],
          [E + 1.25, 1.35, G]
        ],
        "#96c7ab"
      );
    }
    L(e, E - 1.24, 0.97, T, 0.045, 0.75, 8, d), L(e, E + 1.24, 0.97, T, 0.045, 0.75, 8, d), we(
      e,
      [
        [E, 2.6, T - 4],
        [E, 2.6, T + 4]
      ],
      "#d4ebd5",
      0.8
    );
  }
  L(t, 11, 0, 5, 6.7, 0.45, 9.7, $("#456557"));
  const y = new o.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "uniform float uTime;varying vec2 v;void main(){float a=sin(v.x*75.+v.y*32.+uTime*1.4)*.5+.5;float b=sin(v.y*97.-uTime)*.5+.5;vec3 c=mix(vec3(.035,.22,.20),vec3(.23,.57,.43),a*b*.6);gl_FragColor=vec4(c,1.);}"
  }), S = new o.Mesh(new o.PlaneGeometry(6.2, 9.2), y);
  S.rotation.x = -Math.PI / 2, S.position.set(11, 0.26, 5), t.add(S);
  for (let M = 0; M < 3; M++)
    we(
      t,
      [
        [7.7 + M * 0.15, 0.42, 5],
        [6.2, 0.42, 5],
        [6.2, 0.42, -0.7],
        [-14, 0.42, -0.7]
      ],
      "#65d7b6",
      0.5
    );
  L(e, 11, 1.1, -7, 5, 2, 6, $("#c2d2bc")), L(e, 11, 2.18, -7, 5.3, 0.2, 6.3, $("#647b70"));
  for (let M = 0; M < 4; M++)
    for (let E = 0; E < 3; E++) {
      const T = L(
        e,
        9.4 + M * 1.05,
        2.4,
        -8.8 + E * 1.6,
        0.93,
        0.08,
        1.4,
        $("#244b53", { metalness: 0.7, roughness: 0.2 })
      );
      T.rotation.x = -0.18, we(
        e,
        [
          [8.98 + M * 1.05, 2.53, -8.8 + E * 1.6],
          [9.83 + M * 1.05, 2.53, -8.8 + E * 1.6]
        ],
        "#698f96"
      );
    }
  L(e, 11, 1, -3.97, 1.2, 1.8, 0.06, $("#204644"));
  for (const M of [9.2, 12.8]) L(e, M, 1.25, -3.96, 1.2, 0.85, 0.06, ze("#a3dac4", 0.7));
  for (let M = 0; M < 17; M++) {
    const E = -15.2 + M * 1.88;
    Se(e, E, 0.55, 12, 0.09, 0.7, $("#5c6450"));
    const T = new o.Mesh(
      new o.IcosahedronGeometry(0.58, 1),
      $(M % 2 ? "#6a9770" : "#527954")
    );
    T.position.set(E, 1.12, 12), T.castShadow = !0, e.add(T);
  }
  const v = [];
  for (const [M, E] of [
    [-14, -10],
    [14, -10]
  ]) {
    Se(e, M, 2.5, E, 0.13, 4.6, $("#d8dfce"), 0.07);
    const T = new o.Group();
    T.position.set(M, 4.8, E), e.add(T);
    const _ = new o.Mesh(new o.SphereGeometry(0.16, 12, 8), $("#cedec7"));
    T.add(_);
    for (let ae = 0; ae < 3; ae++) {
      const Z = new o.Group();
      Z.rotation.z = ae * Math.PI * 2 / 3, L(Z, 0, 1.05, 0, 0.12, 1.85, 0.065, $("#c5d7c0")), T.add(Z);
    }
    v.push(T);
  }
  const x = new o.Group();
  e.add(x), L(x, 0, 0, 0, 0.6, 0.2, 0.4, $("#d5e5c8"));
  const s = [];
  for (const M of [-0.6, 0.6])
    for (const E of [-0.6, 0.6]) {
      we(
        x,
        [
          [0, 0, 0],
          [M, 0, E]
        ],
        "#c6d5c3"
      );
      const T = L(x, M, 0.1, E, 0.7, 0.025, 0.09, $("#bcc5ac"));
      s.push(T);
    }
  for (const [M, E] of [
    [-9, 5],
    [1, 5],
    [-9, -6],
    [3, -6],
    [11, 5]
  ]) {
    Se(n, M, 1.1, E, 0.045, 1.6, $("#abd6ac"));
    const T = new o.Mesh(new o.SphereGeometry(0.12, 10, 8), h);
    T.position.set(M, 1.95, E), n.add(T), Xt(n, M, E, "#86e4a0", 1.6);
  }
  const p = [];
  for (let M = 0; M < 90; M++)
    p.push((Ne(M) - 0.5) * 33, Ne(M + 100) * 7, (Ne(M + 200) - 0.5) * 25);
  const I = new o.Points(
    new o.BufferGeometry().setAttribute(
      "position",
      new o.Float32BufferAttribute(p, 3)
    ),
    new o.PointsMaterial({ color: "#c8e9a6", size: 0.045, transparent: !0, opacity: 0.6 })
  );
  return e.add(I), xe(a), xe(t), xe(n), xe(e, [a, t, n, x, ...v]), Re(a), Re(t), Re(n), Re(e, [a, t, n, x, ...v]), {
    root: e,
    parts: { crop: f, plants: a, waterSystem: t, sensors: n, drone: x, turbines: v },
    home: [32, 30, 38],
    target: [0, 0, 0],
    labels: [
      Oe("A01 · 智慧温室", [3, 3, -6], "温度 24.6°C · 湿度 68% · 生长正常"),
      Oe("B02 · 高标准农田", [-9, 1, 5], "水稻长势优良 · 土壤墒情 72%"),
      Oe("智能蓄水池", [11, 1, 5], "蓄水量 2,840 m³ · 水质达标")
    ],
    update(M, E) {
      if (!E) return;
      y.uniforms.uTime.value = M;
      const T = 1;
      for (const _ of v) _.rotation.z = M * 0.6 * T;
      x.position.set(Math.sin(M * 0.15) * 10, 5.5 + Math.sin(M) * 0.15, Math.cos(M * 0.15) * 6), x.rotation.y = -M * 0.15;
      for (const _ of s) _.rotation.y = M * 30;
      I.rotation.y = Math.sin(M * 0.1) * 5e-3;
    },
    setLayer(M) {
      a.visible = M !== "infrastructure", t.visible = M !== "crops", n.visible = M !== "crops";
    }
  };
}
function Le(c) {
  const e = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
  c?.traverse((n) => {
    n.isLight && n.shadow?.dispose(), n.geometry && e.add(n.geometry);
    for (const r of n.material ? Array.isArray(n.material) ? n.material : [n.material] : []) {
      a.add(r);
      for (const i of Object.values(r)) i?.isTexture && t.add(i);
    }
  }), e.forEach((n) => n.dispose()), t.forEach((n) => {
    n.image?.close?.(), n.dispose();
  }), a.forEach((n) => n.dispose());
}
const rt = (c, e, a = 15) => {
  const t = (90 - e) * Math.PI / 180, n = (c + 180) * Math.PI / 180;
  return new o.Vector3(
    -a * Math.sin(t) * Math.cos(n),
    a * Math.cos(t),
    a * Math.sin(t) * Math.sin(n)
  );
};
async function Vo(c, e, a) {
  const t = new o.Group();
  c.add(t);
  let n = a.accent.toLowerCase();
  const r = 15, i = new o.Mesh(
    new o.SphereGeometry(r, 64, 40),
    new o.MeshStandardMaterial({
      color: e.surfaceColor || "#092b3c",
      roughness: 0.7,
      metalness: 0.2
    })
  );
  i.name = "globe-surface", t.add(i);
  const l = new o.Mesh(
    new o.SphereGeometry(r + 0.04, 36, 18),
    new o.MeshBasicMaterial({
      wireframe: !0,
      color: a.accent,
      transparent: !0,
      opacity: 0.07
    })
  );
  t.add(l);
  const u = new o.Mesh(
    new o.SphereGeometry(r * 1.035, 48, 32),
    new o.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: o.AdditiveBlending,
      side: o.BackSide,
      uniforms: { tint: { value: new o.Color(a.accent) } },
      vertexShader: "varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",
      fragmentShader: "varying vec3 n;varying vec3 v;uniform vec3 tint;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(tint,f*.5);}"
    })
  );
  t.add(u);
  const h = [];
  try {
    const A = await (await fetch(Xe("/assets/world-land.geojson"))).json();
    for (const f of A.features) {
      const w = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
      for (const b of w)
        for (const m of b) {
          const y = m.map(([S, v]) => rt(S, v, r + 0.06));
          t.add(
            new o.Line(
              new o.BufferGeometry().setFromPoints(y),
              new o.LineBasicMaterial({ color: a.accent, transparent: !0, opacity: 0.42 })
            )
          );
          for (const S of y) h.push(S.x, S.y, S.z);
        }
    }
    t.add(
      new o.Points(
        new o.BufferGeometry().setAttribute(
          "position",
          new o.Float32BufferAttribute(h, 3)
        ),
        new o.PointsMaterial({
          color: a.accent,
          size: 0.07,
          transparent: !0,
          opacity: 0.5
        })
      )
    );
  } catch {
  }
  const d = [
    ["上海", 121.49, 31.23],
    ["新加坡", 103.82, 1.35],
    ["东京", 139.69, 35.68],
    ["伦敦", -0.12, 51.5],
    ["纽约", -74, 40.7],
    ["悉尼", 151.2, -33.86]
  ], g = d.map(([A, f, w], b) => ({
    id: "earth-" + b,
    name: A,
    value: 92.6 + b,
    unit: "节点可用率",
    region: ["亚太", "亚太", "亚太", "欧洲", "美洲", "大洋洲"][b],
    position: rt(f, w, r + 1.2)
  }));
  return d.forEach(([A, f, w], b) => {
    const m = rt(f, w, r + 0.2), y = new o.Mesh(
      new o.SphereGeometry(0.18, 10, 8),
      new o.MeshBasicMaterial({ color: a.accent })
    );
    if (y.position.copy(m), y.userData.poi = g[b], t.add(y), b) {
      const S = rt(121.49, 31.23, r), v = m.clone(), x = S.clone().add(v).normalize().multiplyScalar(23), s = new o.QuadraticBezierCurve3(S, x, v), p = new o.Line(
        new o.BufferGeometry().setFromPoints(s.getPoints(64)),
        new o.LineBasicMaterial({
          color: b % 2 ? a.accent : "#8bafff",
          transparent: !0,
          opacity: 0.6
        })
      );
      t.add(p);
    }
  }), {
    root: t,
    labels: g,
    home: [25, 12, 34],
    target: [0, 0, 0],
    setAppearance(A, f) {
      i.material.color.set(A.surfaceColor || "#092b3c"), n !== f.accent.toLowerCase() && (n = f.accent.toLowerCase(), t.traverse((w) => {
        const b = w.material;
        !b || w === i || (b.color && b.color.set(f.accent), b.uniforms?.tint && b.uniforms.tint.value.set(f.accent));
      }));
    },
    getAppearance() {
      return {
        source: "builtin",
        surfaceColor: "#" + i.material.color.getHexString(),
        accent: "#" + l.material.color.getHexString()
      };
    },
    update() {
    }
  };
}
async function To(c, e, a, t) {
  if (e === "regions") return Mo(c, a, t);
  if (e === "machine") return So(c, a, t);
  if (e === "globe") return Vo(c, a, t);
  if (["park", "industry", "agriculture"].includes(e)) {
    const r = e === "park" ? zo(c) : e === "industry" ? Eo(c) : Bo(c);
    return Io(r, e, a, t), r.labels = r.labels.map((i, l) => ({
      ...i,
      id: "poi-" + l,
      value: 96.2 + l * 0.8,
      unit: "运行指数",
      region: (e === "park" ? ["科创总部", "研发中心", "活力中心"] : e === "industry" ? ["装配车间", "加工车间", "物流单元", "能源单元"] : ["生态农田", "智能温室", "水肥中心"])[l % 3]
    })), a.sceneStyle && a.sceneStyle !== "default" ? Nt(r, e, a, t) : r;
  }
  const n = Po(c, a, t);
  return a.sceneStyle && a.sceneStyle !== "default" ? Nt(n, "city", a, t) : n;
}
function Lo(c, e) {
  const a = new o.Mesh(
    new o.PlaneGeometry(80, 80),
    new o.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: o.AdditiveBlending,
      uniforms: { time: { value: 0 }, tint: { value: new o.Color(e.accent) } },
      vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec2 v;uniform float time;uniform vec3 tint;void main(){float d=length(v-.5)*2.;float wave=mod(time*.12,1.);float band=pow(max(0.,1.-abs(d-wave)*60.),2.)*(1.-wave);float grid=pow(max(0.,1.-abs(sin(v.x*180.)*sin(v.y*180.))),25.);gl_FragColor=vec4(tint,band*.45+grid*.02);}"
    })
  );
  return a.rotation.x = -Math.PI / 2, a.position.y = 0.14, c.add(a), a;
}
class Oo {
  constructor(e, { status: a = () => {
  }, changed: t = () => {
  }, renderer: n } = {}) {
    this.scene = e, this.status = a, this.changed = t, this.renderer = n, this.generation = 0, this.active = null, this.staged = null, this.dead = !1;
  }
  sync(e, a = {}) {
    e = e ? JSON.parse(JSON.stringify(e)) : null, a = JSON.parse(JSON.stringify(a)), e && (e = {
      ...e,
      entry: e.activeEntry || e.entry,
      mode: e.activeMode || e.mode,
      parameters: e.activeParameters || e.parameters
    });
    const t = e?.activeFiles || [], n = e?.enabled !== !1 && t.length ? co(t) + "|" + JSON.stringify(e.parameters) + "|" + e.mode + "|" + e.entry + "|" + (e.activation || "") : "";
    if (n === this.signature) return;
    this.signature = n;
    const r = ++this.generation;
    if (this.stopStaged(), !n) {
      this.release(this.active), this.active = null, this.status("idle", "", n), this.changed();
      return;
    }
    this.status("building", "正在编译并运行前端场景代码", n);
    const i = new Worker(new URL(
      /* @vite-ignore */
      "/assets/scene.worker-x0txeBkH.js",
      import.meta.url
    ), { type: "module" }), l = {
      worker: i,
      pending: !1,
      timer: setTimeout(() => this.fail(l, "场景代码启动超时", r), 15e3)
    };
    this.staged = l, i.onerror = (u) => this.fail(l, u.message || "场景代码执行错误", r), i.onmessage = async (u) => {
      if (this.dead || r !== this.generation && l !== this.active) return;
      const h = u.data;
      if (h.type === "boot")
        clearTimeout(l.timer), l.timer = setTimeout(
          () => this.fail(l, "场景构建超过 2 秒，已终止并保留上次成功结果", r),
          2e3
        ), i.postMessage({
          type: "build",
          workspace: e,
          context: { ...a, ...this.context, parameters: e.parameters || {} }
        });
      else if (h.type === "error")
        this.fail(l, h.message + (h.stack ? `
` + h.stack : ""), r);
      else if (h.type === "built") {
        clearTimeout(l.timer);
        try {
          const d = new o.ObjectLoader().parse(h.json);
          l.root = d, l.stats = h.stats, l.dynamic = h.dynamic, l.mode = e.mode, l.nodes = /* @__PURE__ */ new Map(), l.materials = /* @__PURE__ */ new Map(), l.geometries = /* @__PURE__ */ new Map(), d.traverse((f) => {
            l.nodes.set(f.uuid, f), f.geometry && l.geometries.set(f.geometry.uuid, f.geometry);
            for (const w of f.material ? Array.isArray(f.material) ? f.material : [f.material] : [])
              l.materials.set(w.uuid, w);
          }), d.userData.codeLayer = !0, this.scene.add(d);
          const g = [], A = this.renderer?.debug.onShaderError;
          this.renderer && (this.renderer.debug.onShaderError = (f, w, b, m) => g.push(
            [f.getProgramInfoLog(w), f.getShaderInfoLog(b), f.getShaderInfoLog(m)].filter(Boolean).join(`
`).slice(0, 3e3)
          ));
          try {
            this.renderer && this.camera && await this.renderer.compileAsync(this.scene, this.camera), this.renderer && this.camera && this.renderer.render(this.scene, this.camera);
          } finally {
            this.renderer && (this.renderer.debug.onShaderError = A);
          }
          if (this.dead || r !== this.generation) {
            this.release(l);
            return;
          }
          if (g.length) throw Error(`GLSL 编译失败：
` + g.join(`
`));
          this.release(this.active), this.active = l, this.staged = null, this.status("ready", "", n, { ...h.stats, logs: h.logs }), this.changed();
        } catch (d) {
          this.fail(l, d.message, r);
        }
      } else if (h.type === "patch") {
        if (clearTimeout(l.timer), l.pending = !1, l !== this.active) return;
        try {
          this.patch(l, h), this.changed();
        } catch (d) {
          this.fail(l, d.message, r);
        }
      }
    };
  }
  patch(e, a) {
    for (const t of a.changes || []) {
      const n = e.nodes.get(t.id);
      if (n) {
        if ([...t.p, ...t.q, ...t.s].some((r) => !Number.isFinite(r) || Math.abs(r) > 1e5))
          throw Error("动画产生了无效变换");
        n.position.fromArray(t.p), n.quaternion.fromArray(t.q), n.scale.fromArray(t.s), n.visible = t.v, n.isLight && (n.intensity = t.intensity, n.color.fromArray(t.color));
      }
    }
    for (const t of a.materials || []) {
      const n = e.materials.get(t.id);
      if (n) {
        t.color && n.color?.fromArray(t.color), t.emissive && n.emissive?.fromArray(t.emissive), t.emissiveIntensity !== void 0 && (n.emissiveIntensity = t.emissiveIntensity), Number.isFinite(t.opacity) && (n.opacity = Math.max(0, Math.min(1, t.opacity)));
        for (const [r, i] of Object.entries(t.uniforms || {})) {
          const l = n.uniforms?.[r];
          l && (Array.isArray(i) && l.value?.fromArray ? l.value.fromArray(i) : l.value = i);
        }
      }
    }
    for (const t of a.attrs || []) {
      const n = t.name === "instanceMatrix" ? e.nodes.get(t.id)?.instanceMatrix : e.geometries.get(t.id)?.attributes[t.name];
      n && n.array.length === t.array.length && (n.array.set(t.array), n.needsUpdate = !0);
    }
  }
  setContext(e) {
    e = JSON.parse(JSON.stringify(e)), this.context = e, this.active?.worker.postMessage({ type: "context", context: e });
  }
  update(e, a, t, n, r) {
    this.camera = n;
    for (const l of [this.active, this.staged])
      if (l?.root)
        for (const u of l.materials.values()) {
          for (const h of ["uTime", "time"])
            u.uniforms?.[h] && (u.uniforms[h].value = e);
          for (const h of ["uResolution", "resolution"])
            u.uniforms?.[h]?.value?.set && u.uniforms[h].value.set(r[0], r[1]);
        }
    const i = this.active;
    !i || i.failed || !i.dynamic || !t || i.pending || (i.pending = !0, i.timer = setTimeout(
      () => this.fail(i, "动画计算超时，已停止当前代码动画", this.generation),
      250
    ), i.worker.postMessage({ type: "tick", time: e, delta: a }));
  }
  event(e) {
    const a = this.active;
    if (!(!a || a.failed || a.pending)) {
      a.pending = !0, a.timer = setTimeout(() => this.fail(a, "交互代码超时", this.generation), 250);
      try {
        a.worker.postMessage({ type: "event", event: JSON.parse(JSON.stringify(e)) });
      } catch (t) {
        this.fail(a, t.message, this.generation);
      }
    }
  }
  fail(e, a, t) {
    clearTimeout(e.timer), e.worker.terminate(), e.pending = !1, e.failed = !0, !(this.dead || t !== this.generation && e !== this.active) && (e === this.staged && (this.release(e), this.staged = null), this.status("error", a, this.signature, e.stats), this.changed());
  }
  labels() {
    const e = [];
    return this.active?.root?.updateMatrixWorld(!0), this.active?.root?.traverse((a) => {
      const t = a.userData.poi;
      t && e.length < 40 && e.push({
        ...t,
        id: "code-" + a.uuid,
        codeObjectId: a.uuid,
        name: String(t.name || a.name || "空间信息").slice(0, 80),
        world: !0,
        position: a.getWorldPosition(new o.Vector3())
      });
    }), e;
  }
  get replacesBase() {
    return this.active?.mode === "replace";
  }
  stopStaged() {
    this.staged && (this.release(this.staged), this.staged = null);
  }
  release(e) {
    e && (clearTimeout(e.timer), e.worker?.terminate(), e.root && (e.root.removeFromParent(), Le(e.root)));
  }
  dispose() {
    this.dead = !0, this.generation++, this.stopStaged(), this.release(this.active), this.active = null;
  }
}
class ko {
  constructor({ time: e = { value: 0 }, changed: a = () => {
  }, textureLoader: t } = {}) {
    this.time = e, this.changed = a, this.textureLoader = t || new o.TextureLoader(), this.sources = /* @__PURE__ */ new Map(), this.materials = /* @__PURE__ */ new Map(), this.dead = !1;
  }
  source(e, a = !1) {
    if (this.sources.has(e)) return this.sources.get(e);
    const t = new o.Texture();
    t.colorSpace = a ? o.NoColorSpace : o.SRGBColorSpace, t.wrapS = t.wrapT = o.RepeatWrapping, t.anisotropy = 4;
    const n = { texture: t, clones: /* @__PURE__ */ new Set() };
    return this.sources.set(e, n), typeof document < "u" && this.textureLoader.load(
      Xe(e),
      (r) => {
        if (this.dead) {
          r.dispose();
          return;
        }
        t.image = r.image, t.needsUpdate = !0;
        for (const i of n.clones)
          i.image = r.image, i.needsUpdate = !0;
        r.dispose(), this.changed();
      },
      void 0,
      () => {
        this.dead || this.changed();
      }
    ), n;
  }
  map(e, a, t = !1) {
    const n = this.source(e, t), r = n.texture.clone();
    return r.repeat.fromArray(a.textureRepeat || [2, 2]), r.center.set(0.5, 0.5), r.rotation = o.MathUtils.degToRad(a.textureRotation || 0), r.needsUpdate = !!r.image, n.clones.add(r), {
      map: r,
      release: () => {
        n.clones.delete(r), r.dispose();
      }
    };
  }
  acquire(e) {
    const a = JSON.stringify(e);
    let t = this.materials.get(a);
    if (!t) {
      const r = e.preset === "water" ? ht(this.time, { color: e.color, tint: "#83d3de" }) : new o.MeshPhysicalMaterial();
      r.color.set(e.color), r.metalness = e.metalness, r.roughness = e.roughness, r.transparent = e.opacity < 1, r.opacity = e.opacity, r.depthWrite = e.opacity > 0.9, r.emissive.set(e.color), r.emissiveIntensity = e.emissive, r.clearcoat = e.preset === "water" ? 1 : 0.18;
      const i = [], l = uo.find((u) => u.id === e.texture);
      if (l?.url) {
        const u = this.map(l.url, e);
        if (i.push(u), r.map = u.map, l.normal) {
          const h = this.map(l.normal, e, !0);
          i.push(h), r.normalMap = h.map, r.normalScale.setScalar(0.45);
        } else
          r.bumpMap = u.map, r.bumpScale = 0.025;
      }
      e.preset === "hologram" && (r.onBeforeCompile = (u) => {
        u.uniforms.astraObjectTime = this.time, u.vertexShader = `varying vec3 asObjectPosition;
` + u.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
 asObjectPosition=position;`
        ), u.fragmentShader = `uniform float astraObjectTime;varying vec3 asObjectPosition;
` + u.fragmentShader.replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
 float scan=pow(max(0.,1.-abs(fract(asObjectPosition.y*.12-astraObjectTime*.15)-.5)*12.),3.);totalEmissiveRadiance+=diffuseColor.rgb*scan*.8;`
        );
      }, r.customProgramCacheKey = () => "astra-object-hologram-v1"), t = { material: r, leases: i, refs: 0 }, this.materials.set(a, t);
    }
    t.refs++;
    let n = !1;
    return {
      material: t.material,
      release: () => {
        n || (n = !0, --t.refs === 0 && (t.material.dispose(), t.leases.forEach((r) => r.release()), this.materials.delete(a)));
      }
    };
  }
  dispose() {
    this.dead = !0;
    for (const e of this.materials.values())
      e.material.dispose(), e.leases.forEach((a) => a.release());
    this.materials.clear();
    for (const e of this.sources.values()) e.texture.dispose();
    this.sources.clear();
  }
}
function Do(c) {
  const e = new o.Group(), a = new Ve(e), t = te("#9db7cc", 0.3, 0.6), n = te("#263947", 0.5, 0.65), r = te("#4884a8", 0.18, 0.7), i = Be("#9ae1ee", 0.5), l = te("#487b60", 0.7, 0.1), u = te("#d7a360", 0.3, 0.6);
  let h = () => {
  }, d = !1;
  const g = (f, w, b, m, y, S, v = t, x = !1) => a.box(f, w, b, m, y, S, v, x);
  if (c === "ground")
    g(0, -0.16, 0, 100, 0.3, 100, t), e.userData.isGround = !0;
  else if (c === "mountains") {
    const f = new o.PlaneGeometry(64, 30, 48, 22), w = f.attributes.position;
    for (let b = 0; b < w.count; b++) {
      const m = w.getX(b), y = w.getY(b), S = Math.max(0, 1 - Math.pow(y / 15, 2)), v = Math.exp(-(((m + 19) / 9) ** 2)) * 11 + Math.exp(-(((m - 2) / 10) ** 2)) * 16 + Math.exp(-(((m - 23) / 8) ** 2)) * 10;
      w.setZ(
        b,
        Math.max(
          0,
          v * S * (0.72 + 0.17 * Math.sin(m * 0.55 + y * 0.28) + 0.1 * Math.cos(m * 0.9 - y * 0.51))
        )
      );
    }
    f.computeVertexNormals(), a.add(f, l, 0, 0, 0, [-Math.PI / 2, 0, 0]);
  } else if (c === "tower") {
    g(0, 0.2, 0, 5.2, 0.4, 4.5, n), g(0, 4, 0, 4, 7.2, 3.6, r), g(0, 7.8, 0, 4.5, 0.45, 4.1, t), g(0, 8.15, 0, 2.4, 0.4, 2, t), g(0.8, 8.45, 0, 0.7, 0.25, 0.8, n);
    for (let f = 1; f < 7.8; f += 0.7)
      g(0, f, 1.84, 4.05, 0.06, 0.06, i), g(0, f, -1.84, 4.05, 0.06, 0.06, t), g(2.03, f, 0, 0.06, 0.06, 3.7, t), g(-2.03, f, 0, 0.06, 0.06, 3.7, t);
    for (let f = -1.6; f < 2; f += 0.8)
      g(f, 4, 1.87, 0.045, 7, 0.04, t), g(f, 4, -1.87, 0.045, 7, 0.04, t);
    g(0, 0.9, 1.95, 0.9, 1.4, 0.2, n);
  } else if (c === "warehouse") {
    g(0, 0.15, 0, 8, 0.3, 5.5, n), g(0, 1.8, 0, 7.6, 3.1, 5, t), g(0, 3.5, 0, 8, 0.22, 5.5, n), g(0, 3.8, 0, 2, 0.5, 1.5, t);
    for (let f = -3.5; f < 4; f += 0.6)
      g(f, 3.65, 0, 0.035, 0.08, 5.25, i);
    for (let f of [-2, 2]) {
      g(f, 1.3, 2.56, 2, 2.3, 0.12, n);
      for (let w = 0.4; w < 2.5; w += 0.3) g(f, w, 2.64, 1.9, 0.035, 0.02, t);
      g(f, 2.7, 2.65, 2.2, 0.1, 0.12, u);
    }
  } else if (c === "solar")
    for (let f of [-1.7, 1.7])
      for (let w of [-1.4, 1.4]) {
        g(f, 0.12, w, 2.8, 0.24, 2.4, n), a.beam(ee(f, 0.2, w), ee(f, 1.5, w + 0.5), 0.12, 0.12, t);
        const b = (m, y, S, v, x, s, p) => a.box(
          f + m,
          1.45 + y * Math.cos(-0.2) - S * Math.sin(-0.2),
          w + y * Math.sin(-0.2) + S * Math.cos(-0.2),
          v,
          x,
          s,
          p,
          !1,
          [-0.2, 0, 0]
        );
        b(0, 0, 0, 2.7, 0.12, 2.2, r);
        for (let m = -1; m <= 1; m++) b(m * 0.8, 0.08, 0, 0.035, 0.02, 2.1, i);
        for (let m = -2; m <= 2; m++) b(0, 0.09, m * 0.4, 2.6, 0.02, 0.025, t);
      }
  else if (c === "turbine") {
    a.cylinder(0, 0.2, 0, 1, 0.4, t), a.cylinder(0, 4, 0, 0.24, 7.6, t, 0.12), g(0, 7.85, 0, 0.65, 0.6, 1.5, t, !0);
    const f = new o.Group();
    f.position.set(0, 7.85, 1), e.add(f);
    const w = new Ve(f);
    w.add(new o.SphereGeometry(0.23, 12, 8), n);
    for (let b = 0; b < 3; b++) {
      const m = b * Math.PI * 2 / 3;
      w.beam(
        ee(Math.sin(m) * 0.15, Math.cos(m) * 0.15, 0),
        ee(Math.sin(m) * 2.8, Math.cos(m) * 2.8, 0),
        0.2,
        0.08,
        t
      );
    }
    w.flush("turbine-rotor"), h = (b) => f.rotation.z = -b * 0.65, d = !0;
  } else if (c === "charger") {
    g(0, 0.12, 0, 2.8, 0.24, 1.9, n), g(0, 1.65, 0, 1.35, 2.9, 0.8, t, !0), g(0, 2.1, 0.43, 0.8, 0.65, 0.03, r), g(0, 1.4, 0.45, 0.8, 0.1, 0.04, i), g(0, 3.2, 0, 1.5, 0.2, 0.95, i, !0);
    for (const f of [-0.8, 0.8])
      a.pipe(
        [
          [f, 2.5, 0.2],
          [f * 1.5, 1.7, 0.35],
          [f * 1.4, 0.65, 0.35],
          [f, 0.8, 0.2]
        ],
        0.045,
        n
      ), g(f, 2.35, 0.15, 0.16, 0.45, 0.16, n, !0);
  } else if (c === "robot") {
    g(0, 0.2, 0, 3, 0.4, 2.7, n), a.cylinder(0, 0.8, 0, 0.7, 1.2, u), a.cylinder(0, 1.5, 0, 0.5, 0.4, t), a.beam(ee(0, 1.5, 0), ee(0, 3.5, -0.7), 0.48, 0.5, u), a.add(new o.SphereGeometry(0.4, 12, 10), n, 0, 3.5, -0.7), a.beam(ee(0, 3.5, -0.7), ee(1.6, 4.5, 0.2), 0.38, 0.4, u), a.add(new o.SphereGeometry(0.3, 12, 10), n, 1.6, 4.5, 0.2), a.beam(ee(1.6, 4.5, 0.2), ee(2, 4, 0.8), 0.24, 0.25, t);
    for (const f of [1.7, 2.3]) g(f, 3.7, 0.8, 0.12, 0.5, 0.3, n);
    a.pipe(
      [
        [0, 1.1, 0.3],
        [-0.4, 2, 0.4],
        [-0.4, 3.5, -0.2],
        [1.5, 4.7, 0.4]
      ],
      0.06,
      n
    );
  } else if (c === "pump") {
    g(0, 0.15, 0, 4.5, 0.3, 2.7, n), g(-0.8, 0.7, 0, 1.7, 0.3, 1.6, t), a.add(new o.CylinderGeometry(0.65, 0.65, 1.8, 16), t, -0.8, 1.25, 0, [
      0,
      0,
      Math.PI / 2
    ]), a.add(new o.CylinderGeometry(0.8, 0.8, 0.55, 16), n, 0.5, 1.2, 0, [0, 0, Math.PI / 2]), a.pipe(
      [
        [0.5, 1.2, 0],
        [1.4, 1.2, 0],
        [1.6, 2.1, 0],
        [1.6, 2.7, 0]
      ],
      0.22,
      t
    ), a.ring(1.6, 2, 0, 0.35, 0.07, u);
    for (let f = -1.6; f < 0.1; f += 0.2) g(f, 1.8, 0, 0.05, 0.12, 0.8, n);
    g(-1, 1.2, 0.8, 0.7, 0.7, 0.1, i);
  } else if (c === "camera")
    a.cylinder(0, 0.12, 0, 0.55, 0.24, n), a.cylinder(0, 3, 0, 0.11, 5.8, t), a.beam(ee(0, 5.7, 0), ee(1, 5.7, 0), 0.15, 0.15, t), g(1.2, 5.6, 0.15, 0.65, 0.5, 1.3, t, !0), g(1.2, 5.6, 0.82, 0.45, 0.3, 0.05, n), a.add(new o.CylinderGeometry(0.12, 0.12, 0.08, 16), r, 1.2, 5.6, 0.88, [
      Math.PI / 2,
      0,
      0
    ]), g(1.2, 5.9, 0.1, 0.85, 0.08, 1.6, n, !0);
  else if (c === "tree") {
    g(0, 0.2, 0, 3, 0.4, 3, t, !0), g(0, 0.43, 0, 2.6, 0.08, 2.6, n), a.cylinder(0, 1.8, 0, 0.18, 2.8, u, 0.12);
    for (const [f, w, b, m] of [
      [0, 3.7, 0, 1.25],
      [-0.7, 3.1, 0.3, 0.85],
      [0.65, 3.15, 0.15, 0.9],
      [0.1, 4.4, -0.2, 0.85]
    ])
      a.add(new o.IcosahedronGeometry(m, 1), l, f, w, b);
  } else if (c === "container") {
    g(0, 1.45, 0, 6, 2.9, 2.8, u);
    for (let f = -2.8; f <= 2.8; f += 0.35)
      g(f, 1.45, 1.43, 0.06, 2.65, 0.07, n), g(f, 1.45, -1.43, 0.06, 2.65, 0.07, n);
    for (const f of [-0.65, 0.65])
      g(3.06, 1.45, f, 0.06, 2.65, 1.25, t), g(3.13, 1.45, f, 0.08, 2.4, 0.06, n);
    for (const f of [0.08, 2.85]) g(0, f, 0, 6.15, 0.15, 2.9, n);
  } else c === "label" && (a.cylinder(0, 0.65, 0, 0.045, 1.3, i), a.add(new o.OctahedronGeometry(0.3), i, 0, 1.45, 0), a.ring(0, 0.08, 0, 0.55, 0.035, i));
  a.flush("preset-" + c), e.name = c;
  const A = /* @__PURE__ */ new Set();
  e.traverse((f) => {
    f.material && A.add(f.material);
  });
  for (const f of [t, n, r, i, l, u]) A.has(f) || f.dispose();
  return { root: e, update: h, dynamic: d };
}
class Fo {
  constructor(e, { changed: a = () => {
  }, status: t = () => {
  }, loadModel: n } = {}) {
    this.scene = e, this.changed = a, this.status = t, this.entries = /* @__PURE__ */ new Map(), this.dead = !1, this.time = { value: 0 }, this.materials = new ko({ time: this.time, changed: this.changed }), this.loader = new Jt(), this.loadModel = n || ((r, i) => (i ? (this.draco ||= new _t(), this.draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/"), this.loader.setDRACOLoader(this.draco)) : this.loader.setDRACOLoader(null), this.loader.loadAsync(r)));
  }
  sync(e, a = {}) {
    const t = fo(e), n = new Set(t.map((r) => r.id));
    for (const [r, i] of this.entries)
      n.has(r) || (this.release(i), this.entries.delete(r));
    for (const r of t) {
      const i = a[r.assetId] || r.url, l = [r.kind, r.preset, i, r.draco, r.fitSize].join("|");
      let u = this.entries.get(r.id);
      if (!u || u.source !== l) {
        u && this.release(u);
        const h = new o.Group();
        h.userData.sceneObjectId = r.id, h.name = r.name, this.scene.add(h), u = {
          id: r.id,
          config: r,
          source: l,
          anchor: h,
          url: i,
          originals: /* @__PURE__ */ new Map(),
          loaded: !1,
          removed: !1
        }, this.entries.set(u.id, u), this.load(u);
      } else u.config = r;
      this.apply(u);
    }
    this.changed();
  }
  async load(e) {
    this.status(e.id, "loading", "");
    try {
      let a, t, n = () => {
      }, r = !1;
      if (e.config.kind === "model") {
        if (!e.url) throw Error("模型素材不存在，请重新选择 GLB 文件或填写地址");
        const u = await this.loadModel(Xe(e.url), e.config.draco);
        if (a = u.scene, e.removed || this.dead) {
          Le(a);
          return;
        }
        a.updateWorldMatrix(!0, !0);
        const h = new o.Box3().setFromObject(a), d = h.getSize(new o.Vector3()), g = h.getCenter(new o.Vector3());
        if (h.isEmpty() || !Number.isFinite(d.length()))
          throw Le(a), Error("模型中没有可显示的几何体");
        const A = new o.Group();
        if (A.add(a), a.position.sub(new o.Vector3(g.x, h.min.y, g.z)), A.scale.setScalar(e.config.fitSize / Math.max(d.x, d.y, d.z, 0.01)), u.animations?.length) {
          t = new o.AnimationMixer(a);
          const f = u.animations.find((w) => /idle/i.test(w.name)) || u.animations[0];
          t.clipAction(f).play(), r = !0;
        }
        a = A;
      } else {
        const u = Do(e.config.kind === "label" ? "label" : e.config.preset);
        a = u.root, n = u.update, r = u.dynamic;
      }
      if (e.removed || this.dead) {
        t?.stopAllAction(), Le(a);
        return;
      }
      const i = new o.Box3().setFromObject(a);
      e.labelHeight = i.isEmpty() ? 2 : Math.max(0.5, i.max.y);
      const l = new o.Group();
      l.add(a), e.visual = l, e.mixer = t, e.update = n, e.dynamic = r, e.anchor.add(l), a.traverse((u) => {
        u.isMesh && (u.castShadow = !0, u.receiveShadow = !0, e.originals.set(u, u.material));
      }), e.loaded = !0, this.apply(e), this.status(e.id, "ready", ""), this.changed();
    } catch (a) {
      !e.removed && !this.dead && (e.error = a.message, this.status(e.id, "error", e.error), this.changed());
    }
  }
  apply(e) {
    const a = e.config;
    if (e.anchor.position.fromArray(a.position), e.anchor.rotation.set(...a.rotation.map(o.MathUtils.degToRad)), e.anchor.scale.fromArray(a.scale), e.anchor.visible = a.visible, e.anchor.name = a.name, !e.loaded) return;
    const t = JSON.stringify(a.material);
    if (t !== e.materialKey) {
      e.materialKey = t;
      const n = e.materialLease;
      if (a.material.preset === "original") {
        for (const [r, i] of e.originals) r.material = i;
        e.override = null, e.materialLease = null;
      } else {
        e.materialLease = this.materials.acquire(a.material), e.override = e.materialLease.material;
        for (const [r] of e.originals) r.material = e.override;
      }
      n?.release();
    }
    e.anchor.updateWorldMatrix(!0, !0);
  }
  update(e, a, t) {
    this.time.value = e;
    for (const n of this.entries.values()) {
      if (!n.loaded || !n.anchor.visible) continue;
      t && n.config.animation.clips && n.mixer?.update(a), n.update?.(e);
      const r = n.config.animation, i = r.speed;
      n.visual.rotation.y = r.type === "rotate" ? e * i * 0.3 : 0, n.visual.position.y = r.type === "float" ? Math.sin(e * i) * 0.35 : 0, n.visual.scale.setScalar(r.type === "pulse" ? 1 + Math.sin(e * i * 2) * 0.035 : 1);
    }
  }
  telemetry() {
    return [...this.entries.values()].map((e) => ({
      id: e.id,
      loaded: e.loaded,
      error: e.error || "",
      position: e.anchor.position.toArray(),
      rotation: [e.anchor.rotation.x, e.anchor.rotation.y, e.anchor.rotation.z].map(
        o.MathUtils.radToDeg
      ),
      scale: e.anchor.scale.toArray(),
      preset: e.config.material.preset,
      color: e.override ? "#" + e.override.color.getHexString() : "original",
      texture: e.config.material.texture,
      textureReady: !e.override?.map || !!e.override.map.image,
      textureRepeat: e.override?.map?.repeat.toArray(),
      textureRotation: e.override?.map ? o.MathUtils.radToDeg(e.override.map.rotation) : 0
    }));
  }
  get dynamicShadows() {
    return [...this.entries.values()].some(
      (e) => e.loaded && e.anchor.visible && (e.dynamic || e.config.animation.type !== "none")
    );
  }
  poi(e) {
    if (!e.loaded) return null;
    const a = e.config, t = a.label, n = new o.Vector3(t.offset[0], e.labelHeight + t.offset[1], t.offset[2]);
    return e.anchor.updateWorldMatrix(!0, !0), {
      id: "object-" + e.id,
      objectId: e.id,
      world: !0,
      name: t.title || a.name,
      description: t.description,
      status: t.status,
      color: t.color,
      style: t.style,
      rows: t.rows,
      link: t.link,
      linkText: t.linkText,
      value: t.rows[0]?.value,
      unit: t.rows[0]?.unit,
      position: e.anchor.localToWorld(n)
    };
  }
  labels() {
    return [...this.entries.values()].filter((e) => e.config.visible && e.config.label.enabled).map((e) => this.poi(e)).filter(Boolean);
  }
  pick(e) {
    let a = e;
    for (; a; ) {
      const t = a.userData.sceneObjectId;
      if (t) return this.entries.get(t);
      a = a.parent;
    }
    return null;
  }
  transform(e) {
    const a = this.entries.get(e);
    return a ? {
      id: e,
      position: a.anchor.position.toArray().map(Ct),
      rotation: [a.anchor.rotation.x, a.anchor.rotation.y, a.anchor.rotation.z].map(
        (t) => Ct(o.MathUtils.radToDeg(t))
      ),
      scale: a.anchor.scale.toArray().map((t) => Math.max(dt, Math.min(At, Ct(t))))
    } : null;
  }
  ground(e) {
    const a = this.entries.get(e);
    if (!a?.loaded) return null;
    a.anchor.updateWorldMatrix(!0, !0);
    const t = new o.Box3().setFromObject(a.anchor);
    return a.anchor.position.y -= t.min.y, this.transform(e);
  }
  retry(e) {
    const a = this.entries.get(e);
    !a || a.loaded || (a.error = "", this.load(a));
  }
  release(e) {
    e.removed = !0, e.mixer?.stopAllAction(), e.mixer?.uncacheRoot(e.mixer.getRoot());
    for (const [a, t] of e.originals) a.material = t;
    e.materialLease?.release(), Le(e.anchor), e.anchor.removeFromParent();
  }
  dispose() {
    this.dead = !0;
    for (const e of this.entries.values()) this.release(e);
    this.entries.clear(), this.materials.dispose(), this.draco?.dispose();
  }
}
const Ct = (c) => Math.round(c * 1e3) / 1e3, Ro = ["aria-label"], Ho = { class: "ase-info-title" }, Wo = {
  key: 0,
  class: "ase-info-description"
}, No = { key: 1 }, $o = { key: 0 }, Uo = {
  key: 2,
  class: "ase-info-metric"
}, qo = ["href"], Jo = { key: 1 }, _o = {
  __name: "SceneInfoCard",
  props: { poi: Object },
  emits: ["close", "focus"],
  setup(c, { expose: e, emit: a }) {
    const t = c, n = a, r = fe();
    e({ getElement: () => r.value });
    const i = lt(
      () => ({ normal: "运行正常", warning: "需要关注", offline: "离线" })[t.poi.status] || "运行正常"
    ), l = lt(() => /^https?:\/\//i.test(t.poi.link || "") ? t.poi.link : "");
    return (u, h) => (Q(), X("section", {
      ref_key: "card",
      ref: r,
      class: ct(["aw-poi-card ase-info-card", ["info-" + (c.poi.style || "glass"), "status-" + (c.poi.status || "normal")]]),
      style: Gt({ "--poi-color": c.poi.color || "#9ccdeb" }),
      role: "dialog",
      "aria-label": c.poi.name + "详情",
      onPointerdown: h[2] || (h[2] = Ie(() => {
      }, ["stop"])),
      onClick: h[3] || (h[3] = Ie(() => {
      }, ["stop"]))
    }, [
      O("header", null, [
        h[4] || (h[4] = O("span", null, [
          Fe("SPATIAL INSIGHT "),
          O("i", null, "空间信息")
        ], -1)),
        O("button", {
          "aria-label": "关闭空间信息",
          onClick: h[0] || (h[0] = (d) => n("close"))
        }, [
          St(Pt(go), { size: 15 })
        ])
      ]),
      O("div", Ho, [
        h[5] || (h[5] = O("i", null, null, -1)),
        O("h3", null, ce(c.poi.name), 1),
        O("span", null, ce(i.value), 1)
      ]),
      c.poi.description ? (Q(), X("p", Wo, ce(c.poi.description), 1)) : ye("", !0),
      c.poi.rows?.length ? (Q(), X("dl", No, [
        (Q(!0), X(Te, null, it(c.poi.rows, (d, g) => (Q(), X("div", { key: g }, [
          O("dt", null, ce(d.label), 1),
          O("dd", null, [
            Fe(ce(d.value), 1),
            d.unit ? (Q(), X("small", $o, ce(d.unit), 1)) : ye("", !0)
          ])
        ]))), 128))
      ])) : (Q(), X("div", Uo, [
        O("strong", null, ce(Number.isFinite(Number(c.poi.value)) ? Number(c.poi.value).toFixed(1) : c.poi.value || "—"), 1),
        O("small", null, ce(c.poi.unit), 1)
      ])),
      O("footer", null, [
        O("button", {
          onClick: h[1] || (h[1] = (d) => n("focus"))
        }, [
          St(Pt(bo), { size: 13 }),
          h[6] || (h[6] = Fe("聚焦此位置", -1))
        ]),
        l.value ? (Q(), X("a", {
          key: 0,
          href: l.value,
          target: "_blank",
          rel: "noopener noreferrer"
        }, [
          Fe(ce(c.poi.linkText || "查看详情"), 1),
          St(Pt(vo), { size: 13 })
        ], 8, qo)) : (Q(), X("span", Jo, ce(c.poi.objectId ? "场景信息 · 自定义" : "模板演示数据"), 1))
      ])
    ], 46, Ro));
  }
}, $t = (c, e, a) => Math.max(e, Math.min(a, c));
function Qo(c, e) {
  if (!c || !e || ![c.x, c.y, e.x, e.y, e.width, e.height].every(Number.isFinite))
    return null;
  const a = e.x > c.x, t = a ? e.x : e.x + e.width;
  if (c.x >= e.x && c.x <= e.x + e.width && c.y >= e.y && c.y <= e.y + e.height)
    return null;
  if (c.x >= e.x && c.x <= e.x + e.width) {
    const u = c.y > e.y + e.height, h = u ? -1 : 1, d = {
      x: c.x,
      y: c.y + h * (Number.isFinite(c.height) ? c.height : 0) / 2
    }, g = {
      x: $t(c.x, e.x + 24, e.x + e.width - 24),
      y: u ? e.y + e.height : e.y
    }, A = Math.min(42, Math.abs(d.y - g.y) * 0.45);
    return {
      start: d,
      end: g,
      path: `M ${d.x} ${d.y} C ${d.x} ${d.y + h * A}, ${g.x} ${g.y - h * A}, ${g.x} ${g.y}`
    };
  }
  const n = { x: t, y: $t(e.y + 82, e.y + 24, e.y + e.height - 24) }, r = a ? 1 : -1, i = {
    x: c.x + r * (Number.isFinite(c.width) ? c.width : 0) / 2,
    y: c.y
  };
  if (Math.abs(n.x - i.x) < 8) return null;
  const l = Math.min(42, Math.abs(n.x - i.x) * 0.45);
  return {
    start: i,
    end: n,
    path: `M ${i.x} ${i.y} C ${i.x + r * l} ${i.y}, ${n.x - r * l} ${n.y}, ${n.x} ${n.y}`
  };
}
const Yo = ["viewBox"], Xo = ["d"], Zo = ["d"], Ko = ["d"], ea = ["cx", "cy"], ta = ["cx", "cy"], oa = {
  __name: "ScenePoiConnector",
  props: {
    host: Object,
    panel: Object,
    poi: Object,
    target: Object,
    labels: Array
  },
  setup(c) {
    const e = c, a = fe(null), t = fe({ width: 1, height: 1 });
    let n, r;
    function i() {
      r = 0;
      const u = e.host, h = e.panel?.getElement?.();
      if (!u || !h || !e.target?.visible) {
        a.value = null;
        return;
      }
      if (!u.clientWidth || !u.clientHeight) {
        a.value = null;
        return;
      }
      t.value = { width: u.clientWidth, height: u.clientHeight };
      const d = [...u.querySelectorAll("[data-poi-id]")].find(
        (f) => f.dataset.poiId === String(e.poi.id) && f.getClientRects().length
      ), g = d ? new DOMMatrixReadOnly(getComputedStyle(d).transform) : null, A = d ? {
        x: d.offsetLeft + d.offsetWidth / 2 + g.m41,
        y: d.offsetTop + d.offsetHeight / 2 + g.m42,
        width: d.offsetWidth,
        height: d.offsetHeight
      } : e.target;
      a.value = Qo(A, {
        x: h.offsetLeft,
        y: h.offsetTop,
        width: h.offsetWidth,
        height: h.offsetHeight
      });
    }
    function l() {
      r || (r = requestAnimationFrame(i));
    }
    return le(() => [e.target, e.labels, e.poi], l, { flush: "post" }), le(
      () => [e.host, e.panel],
      async () => {
        await lo(), n?.disconnect(), e.host && n?.observe(e.host);
        const u = e.panel?.getElement?.();
        u && n?.observe(u), l();
      },
      { flush: "post" }
    ), Ut(() => {
      n = new ResizeObserver(l), e.host && n.observe(e.host);
      const u = e.panel?.getElement?.();
      u && n.observe(u), l();
    }), qt(() => {
      n?.disconnect(), cancelAnimationFrame(r);
    }), (u, h) => a.value ? (Q(), X("svg", {
      key: 0,
      class: "aw-poi-panel-connector",
      viewBox: `0 0 ${t.value.width} ${t.value.height}`,
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      style: Gt({ "--connector-color": c.poi.color || "#8cc9e8" })
    }, [
      O("path", {
        class: "connector-halo",
        d: a.value.path
      }, null, 8, Xo),
      O("path", {
        class: "connector-line",
        d: a.value.path
      }, null, 8, Zo),
      O("path", {
        class: "connector-flow",
        d: a.value.path
      }, null, 8, Ko),
      O("circle", {
        cx: a.value.start.x,
        cy: a.value.start.y,
        r: "2.5"
      }, null, 8, ea),
      O("circle", {
        cx: a.value.end.x,
        cy: a.value.end.y,
        r: "3"
      }, null, 8, ta)
    ], 12, Yo)) : ye("", !0);
  }
};
class aa {
  constructor(e, a, { fallback: t, changed: n = () => {
  }, status: r = () => {
  }, loadTexture: i, makeEnvironment: l } = {}) {
    this.scene = e, this.renderer = a, this.fallback = t, this.changed = n, this.status = r, this.cache = /* @__PURE__ */ new Map(), this.config = Wt(), this.time = { value: 0 }, this.generation = 0, this.dead = !1, this.activeSky = "none", this.state = "ready", this.loadTexture = i || ((u) => new o.TextureLoader().loadAsync(u)), this.makeEnvironment = l || ((u) => {
      const h = new o.PMREMGenerator(this.renderer);
      try {
        return h.fromEquirectangular(u);
      } finally {
        h.dispose();
      }
    });
  }
  async sync(e, { quality: a = "balanced", reflectionIntensity: t = 0.6, bg: n = "#0a1427" } = {}) {
    this.config = Wt(e), this.quality = a, this.reflectionIntensity = t, this.bg = n, this.apply();
    const r = this.config.sky;
    if (this.desiredSky !== r && (this.desiredSky = r, this.generation++, this.requested = ""), r === "none") {
      this.generation++, this.requested = "", this.activeSky = "none", this.scene.background = null, this.scene.environment = this.fallback || null, this.state = "ready", this.status("ready", ""), this.changed();
      return;
    }
    if (this.cache.has(r)) {
      this.activate(r);
      return;
    }
    if (this.requested === r) return;
    this.requested = r;
    const i = ++this.generation;
    this.state = "loading", this.status("loading", "正在加载天空环境"), this.changed();
    let l, u;
    try {
      if (l = await this.loadTexture(Xe(mo.find((h) => h.id === r).url)), this.dead || i !== this.generation || r !== this.config.sky) {
        l.dispose();
        return;
      }
      l.mapping = o.EquirectangularReflectionMapping, l.colorSpace = o.SRGBColorSpace, u = this.makeEnvironment(l), this.cache.set(r, { texture: l, target: u }), this.requested = "", this.activate(r);
    } catch {
      l?.dispose(), u?.dispose(), !this.dead && i === this.generation && (this.requested = "", this.state = "error", this.status("error", "天空加载失败，请重新选择天空"), this.changed());
    }
  }
  activate(e) {
    const a = this.cache.get(e);
    !a || this.dead || (this.activeSky = e, this.scene.background = a.texture, this.scene.environment = a.target.texture, this.apply(), this.state = "ready", this.status("ready", ""), this.changed());
  }
  apply() {
    const e = this.config;
    if (this.scene.backgroundIntensity = e.brightness, this.scene.backgroundBlurriness = e.blur, this.scene.backgroundRotation.y = o.MathUtils.degToRad(e.rotation), this.scene.environmentRotation.y = o.MathUtils.degToRad(e.rotation), this.scene.environmentIntensity = this.reflectionIntensity, this.scene.fog = new o.FogExp2(
      e.sky === "none" ? this.bg : e.sky === "sunny" ? "#b6cedb" : e.sky === "rainy" ? "#596b78" : "#a7b5be",
      e.fog
    ), e.sky === "rainy" && e.rain > 0) {
      const a = Math.round(
        (this.quality === "performance" ? 250 : this.quality === "high" ? 1e3 : 600) * e.rain
      );
      if (this.rainCount !== a) {
        this.removeRain(), this.rainCount = a;
        const t = new Float32Array(a * 6);
        for (let i = 0; i < a; i++) {
          const l = Math.sin(i * 127.1) * 43758.5 % 1 * 65, u = i * 7.73 % 70, h = Math.sin(i * 311.7) * 23421.4 % 1 * 65;
          t.set([l, u, h, l - 0.12, u - 0.9, h], i * 6);
        }
        const n = new o.BufferGeometry();
        n.setAttribute("position", new o.BufferAttribute(t, 3));
        const r = new o.ShaderMaterial({
          transparent: !0,
          depthWrite: !1,
          uniforms: { time: this.time },
          vertexShader: "uniform float time;varying float fade;void main(){vec3 p=position;p.y=mod(p.y-time*20.0,70.0)-3.0;vec4 mv=modelViewMatrix*vec4(p,1.0);fade=clamp(1.0-length(mv.xyz)/160.0,0.0,1.0);gl_Position=projectionMatrix*mv;}",
          fragmentShader: "varying float fade;void main(){gl_FragColor=vec4(0.67,0.8,0.9,fade*0.42);}"
        });
        this.rain = new o.LineSegments(n, r), this.rain.name = "environment-rain", this.rain.frustumCulled = !1, this.rain.raycast = () => {
        }, this.scene.add(this.rain);
      }
    } else this.removeRain();
    this.changed();
  }
  telemetry() {
    return {
      ...this.config,
      renderedSky: this.activeSky,
      state: this.state,
      rainCount: this.rainCount || 0
    };
  }
  update(e) {
    this.time.value = e;
  }
  removeRain() {
    this.rain && (this.rain.removeFromParent(), this.rain.geometry.dispose(), this.rain.material.dispose(), this.rain = null), this.rainCount = 0;
  }
  reset() {
    this.removeRain(), this.generation++, this.requested = "", this.desiredSky = "", this.activeSky = "none", this.scene.background = null, this.scene.environment = this.fallback || null;
  }
  dispose() {
    this.dead = !0, this.reset();
    for (const { texture: e, target: a } of this.cache.values())
      e.dispose(), a.dispose();
    this.cache.clear();
  }
}
const na = {
  class: "aw-hud-frame",
  viewBox: "0 0 1000 500",
  preserveAspectRatio: "none"
}, ra = { class: "aw-hud-heading" }, ia = { class: "aw-hud-coordinate" }, sa = { class: "aw-hud-footer" }, la = {
  __name: "SceneOverlay",
  props: { node: Object },
  setup(c) {
    const e = c, a = lt(() => e.node.props.sceneStyle || "default");
    return (t, n) => (Q(), X("div", {
      class: ct(["aw-scene-hud", "hud-" + a.value]),
      "aria-hidden": "true"
    }, [
      (Q(), X("svg", na, [
        a.value === "command" ? (Q(), X(Te, { key: 0 }, [
          n[0] || (n[0] = O("path", { d: "M0 50V14H36M964 14H999V50M999 450V486H964M36 486H0V450" }, null, -1)),
          n[1] || (n[1] = O("path", {
            class: "hud-frame-faint",
            d: "M60 14H300M700 14H940M60 486H300M700 486H940M0 85V415M999 85V415"
          }, null, -1)),
          n[2] || (n[2] = O("path", {
            class: "hud-cross",
            d: "M475 250H490M510 250H525M500 225V240M500 260V275"
          }, null, -1)),
          n[3] || (n[3] = O("path", {
            class: "hud-scanner",
            d: "M100 440H900"
          }, null, -1))
        ], 64)) : a.value === "precision" ? (Q(), X(Te, { key: 1 }, [
          n[4] || (n[4] = O("path", { d: "M0 80V18L18 0H982L1000 18V482L982 500H18L0 482V420" }, null, -1)),
          n[5] || (n[5] = O("path", {
            class: "hud-frame-faint",
            d: "M16 80V25L25 16H300M700 16H974L984 25V110M984 400V474L974 484H700M300 484H25L16 475V420"
          }, null, -1)),
          n[6] || (n[6] = O("path", {
            class: "hud-index",
            d: "M8 150H16M8 180H16M8 210H16M8 240H22M8 270H16M8 300H16M8 330H16"
          }, null, -1))
        ], 64)) : a.value === "botanical" ? (Q(), X(Te, { key: 2 }, [
          n[7] || (n[7] = O("path", {
            class: "hud-contour",
            d: "M110 405C40 330 105 240 210 210S380 130 330 70M130 420C70 330 150 250 230 230S410 150 360 65M800 80C930 100 990 230 910 320S800 380 800 440M815 50C970 90 1010 230 945 330S840 390 830 465"
          }, null, -1)),
          n[8] || (n[8] = O("path", {
            class: "hud-frame-faint",
            d: "M0 440V475Q0 500 25 500H180M820 500H975Q1000 500 1000 475V440"
          }, null, -1))
        ], 64)) : a.value === "orbital" ? (Q(), X(Te, { key: 3 }, [
          n[9] || (n[9] = O("ellipse", {
            class: "hud-orbit",
            cx: "500",
            cy: "340",
            rx: "438",
            ry: "121"
          }, null, -1)),
          n[10] || (n[10] = O("path", {
            class: "hud-frame-faint",
            d: "M40 160V110Q40 70 80 70H170M830 70H920Q960 70 960 110V160M40 380V420Q40 460 80 460H170M830 460H920Q960 460 960 420V380"
          }, null, -1)),
          n[11] || (n[11] = O("circle", {
            cx: "500",
            cy: "340",
            r: "4",
            fill: "currentColor"
          }, null, -1)),
          n[12] || (n[12] = O("path", {
            class: "hud-orbit-track",
            d: "M65 340C65 407 260 461 500 461"
          }, null, -1))
        ], 64)) : ye("", !0)
      ])),
      O("div", ra, [
        O("span", null, ce(c.node.props.sceneCode), 1),
        O("strong", null, ce(c.node.props.sceneTitle), 1),
        O("i", null, [
          n[13] || (n[13] = O("b", null, null, -1)),
          Fe(ce(a.value === "precision" ? "SYSTEM RUNNING" : a.value === "botanical" ? "生长状态 · 优良" : "DIGITAL TWIN / LIVE"), 1)
        ])
      ]),
      O("div", ia, [
        O("span", null, ce(a.value === "botanical" ? "生态监测" : a.value === "precision" ? "设备互联" : "全域感知"), 1),
        O("b", null, ce(a.value === "precision" ? "IIoT" : a.value === "botanical" ? "A-01" : a.value === "orbital" ? "S-01" : "31.23° N"), 1),
        n[14] || (n[14] = O("svg", { viewBox: "0 0 40 40" }, [
          O("path", { d: "M20 3V9M20 31V37M3 20H9M31 20H37" }),
          O("circle", {
            cx: "20",
            cy: "20",
            r: "11"
          }),
          O("path", {
            d: "M16 25L20 13L24 25L20 22Z",
            fill: "currentColor"
          })
        ], -1))
      ]),
      O("div", sa, [
        n[15] || (n[15] = O("i", null, null, -1)),
        O("span", null, ce(c.node.props.sceneNote), 1),
        O("b", null, ce(a.value === "precision" ? "01 / 06" : a.value === "botanical" ? "REALTIME FIELD" : "SPATIAL INTELLIGENCE"), 1)
      ])
    ], 2));
  }
};
function ca(c, e) {
  const a = new xo(), t = new o.PMREMGenerator(c);
  try {
    return t.fromScene(a, 0.04, 0.1, 100, {
      size: e === "high" ? 256 : e === "performance" ? 64 : 128
    });
  } finally {
    a.dispose(), t.dispose();
  }
}
function da(c, e, a, t, n) {
  const r = a.variant === "agriculture", i = a.variant === "city", l = a.variant === "park";
  c.environment = n?.texture || null, c.environmentIntensity = a.reflectionIntensity ?? 0.6, c.fog = new o.FogExp2(t.bg, i ? 38e-4 : 25e-4), e.toneMappingExposure = a.exposure ?? 1.12;
  const u = new o.AmbientLight(r ? "#e2ecd3" : "#b4ccdf", a.ambient * 0.3), h = new o.DirectionalLight(
    r ? "#ffe8bc" : l ? "#dce9ff" : "#e6f2ff",
    a.directional
  );
  h.position.set(r ? -12 : -18, i ? 52 : 32, i ? 34 : 22);
  const d = new o.HemisphereLight(
    r ? "#cfe8db" : "#b6d8ef",
    r ? "#23382a" : "#0a1427",
    0.8
  ), g = new o.DirectionalLight(
    r ? "#83cbb5" : l ? "#9c82f1" : "#66b4dc",
    r ? 0.65 : 1
  );
  g.position.set(18, 12, -24), c.add(u, h, d, g), e.shadowMap.enabled = a.shadows !== !1 && a.quality !== "performance", e.shadowMap.type = o.PCFSoftShadowMap, e.shadowMap.autoUpdate = !1, e.shadowMap.needsUpdate = !0, h.castShadow = e.shadowMap.enabled, h.shadow.mapSize.setScalar(a.quality === "high" ? 2048 : 1024);
  const A = i ? 46 : 24;
  return Object.assign(h.shadow.camera, {
    left: -A,
    right: A,
    top: A,
    bottom: -A,
    near: 1,
    far: i ? 155 : 100
  }), h.shadow.camera.updateProjectionMatrix(), h.shadow.bias = -18e-5, h.shadow.normalBias = 0.045, h.shadow.radius = 2, { ambient: u, key: h };
}
const ua = ["data-code-state", "data-code-hash", "data-code-activation", "data-code-error", "data-code-stats"], fa = {
  key: 1,
  class: "aw-scene-state"
}, ma = {
  key: 2,
  class: "aw-scene-state error"
}, ha = {
  class: "aw-poi-leaders",
  "aria-hidden": "true"
}, pa = ["d"], ga = ["data-poi-id", "onClick"], va = {
  key: 4,
  class: "aw-environment-status",
  role: "status"
}, ya = {
  key: 5,
  class: "aw-code-error",
  role: "alert"
}, ba = {
  key: 6,
  class: "aw-map-credit"
}, wa = ["aria-pressed", "onClick"], xa = {
  __name: "SpatialScene",
  props: {
    node: Object,
    theme: Object,
    rows: Array,
    playing: Boolean,
    assets: Object,
    interactive: Boolean,
    editing: Boolean,
    selectedObjectId: String,
    transformMode: { default: "translate" },
    uniformScale: Boolean,
    transformSpace: { default: "world" },
    snap: Boolean,
    editorGrid: Boolean,
    placingLabel: Boolean,
    placingObject: Boolean
  },
  emits: [
    "action",
    "object-select",
    "object-change",
    "object-commit",
    "object-status",
    "place",
    "ready"
  ],
  setup(c, { expose: e, emit: a }) {
    const t = c, n = a, r = fe(), i = fe([]), l = fe(null), u = fe(""), h = fe(!0);
    let d, g, A, f, w, b, m, y, S, v, x = !0, s = 0, p = 0, I = 0, M = 0, E, T, _, ae, Z, G = !0, z = !0, B = 0, j = 0, k, F = 0, R = 0, q = 0, oe = 0, H = 0, U = 0, ne = 0, me = 0, be = 0, ke = 0, K, J, pt, Pe, he, gt = !1, vt = !1, Ze, re, Ke = !1;
    const et = fe("idle"), tt = fe(""), It = fe(""), Et = fe(""), zt = fe({}), ot = fe(), yt = fe(null), bt = fe("");
    let $e;
    function Bt() {
      $e?.sync(
        t.node.props.sceneEnvironment || {
          fog: t.node.props.variant === "city" ? 38e-4 : 25e-4
        },
        {
          quality: t.node.props.quality,
          reflectionIntensity: t.node.props.reflectionIntensity ?? 0.6,
          bg: pe.value.bg
        }
      );
    }
    function Vt() {
      const C = l.value;
      if (!C || !A || !r.value) return null;
      const V = C.position?.clone?.() || new o.Vector3(Number(C.x) || 0, Number(C.y) || 0, Number(C.z) || 0);
      t.node.type === "model" && !C.world && m?.root.localToWorld(V);
      const P = V.project(A);
      return {
        x: (P.x + 1) * r.value.clientWidth / 2,
        y: (1 - P.y) * r.value.clientHeight / 2,
        visible: P.z > -1 && P.z < 1 && Math.abs(P.x) < 1 && Math.abs(P.y) < 1
      };
    }
    const pe = lt(() => ({
      ...t.theme,
      accent: t.node.style?.accent || t.theme.accent
    }));
    function Tt() {
      return {
        ...t.node.props,
        surfaceColor: t.node.props.surfaceColor || t.node.style?.accent || ""
      };
    }
    function wt() {
      if (d) {
        const C = re?.replacesBase ? { source: "custom-code" } : m?.getAppearance?.();
        d.domElement.dataset.sceneAppearance = JSON.stringify(
          C || { source: "builtin", accent: pe.value.accent }
        );
      }
    }
    function Zt(C, V, P, W) {
      et.value = C, tt.value = V, It.value = P?.split("|")[0] || "", Et.value = P?.split("|").at(-1) || "", zt.value = W || {}, G = !0, z = !0, m && (m.root.visible = !re?.replacesBase), wt(), C === "idle" && (Ke = !1), C === "ready" && re?.replacesBase && !Ke && (Ke = !0, xt(1, !0));
    }
    function Lt() {
      g && (re ||= new Oo(g, {
        renderer: d,
        status: Zt,
        changed: () => {
          G = !0, z = !0, m && (m.root.visible = !re.replacesBase);
        }
      }), re.camera = A, re.sync(t.node.props.codeWorkspace, {
        theme: pe.value,
        data: t.rows || t.node.data?.rows || [],
        size: { width: B, height: j }
      }));
    }
    const He = fe({
      explode: t.node.props.machineExplode || 0,
      cutaway: t.node.props.machineCutaway !== !1,
      wireframe: !!t.node.props.machineWireframe,
      running: t.node.props.machineRunning !== !1
    });
    function Kt(C) {
      He.value[C] = C === "explode" ? He.value.explode ? 0 : 1 : !He.value[C], m?.configure?.(He.value), G = !0;
    }
    const Je = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function Ot() {
      d && delete d.domElement.dataset.fps, R = 0, q = 0, oe = 0, H = 0, U = 0, be = 0, me = 0, ne = 0;
    }
    function Ae(C, V) {
      A && (z = !0, E = {
        start: performance.now(),
        from: A.position.clone(),
        to: new o.Vector3(...C),
        oldTarget: f.target.clone(),
        target: new o.Vector3(...V)
      });
    }
    function xt(C = 1, V = !1) {
      const P = re?.active?.root;
      if (!P) return !1;
      const W = new o.Box3().setFromObject(P);
      if (W.isEmpty()) return !1;
      const N = W.getCenter(new o.Vector3()), se = Math.max(0.1, W.getSize(new o.Vector3()).length() / 2), Y = o.MathUtils.degToRad(A.fov / 2), ue = Math.min(Y, Math.atan(Math.tan(Y) * A.aspect)), de = se / Math.sin(ue) * 1.18 * C, je = A.position.clone().sub(f.target).normalize(), ge = N.clone().addScaledVector(je, de);
      return f.minDistance = Math.max(0.05, se * 0.12), V ? (E = null, A.position.copy(ge), f.target.copy(N), f.update(), G = !0, z = !0) : Ae(ge.toArray(), N.toArray()), !0;
    }
    function eo() {
      if (re?.replacesBase && re.active?.root) {
        const C = new o.Box3().setFromObject(re.active.root), V = C.getCenter(new o.Vector3()), P = Math.max(1, C.getSize(new o.Vector3()).length() * 2);
        Ae(
          V.clone().add(new o.Vector3(0.01, P, 0.01)).toArray(),
          V.toArray()
        );
      } else Ae([0.1, 65, 0.1], [0, 0, 0]);
    }
    function to() {
      if (re?.replacesBase && xt(0.8)) return;
      const C = t.node.props.variant;
      if (["machine", "regions"].includes(C)) {
        const V = new o.Vector3(...t.node.props.camera || m.home), P = new o.Vector3(...t.node.props.target || m.target);
        Ae(V.sub(P).multiplyScalar(0.78).add(P).toArray(), P.toArray());
        return;
      }
      Ae(
        C === "city" ? [41, 32, 43] : C === "agriculture" ? [19, 18, 23] : [23, 19, 27],
        C === "city" ? [1, 7, -2] : [0, 2, 0]
      );
    }
    function kt() {
      if (re?.replacesBase && xt() || !m) return;
      const C = new o.Vector3(...t.node.props.camera || m.home), V = new o.Vector3(...t.node.props.target || m.target);
      t.editing && A.aspect < 1.45 && C.sub(V).multiplyScalar(Math.min(1.7, 1.45 / A.aspect)).add(V), Ae(C.toArray(), V.toArray());
    }
    function _e(C) {
      if (C.codeObjectId && re?.event({
        kind: "click",
        objectId: C.codeObjectId,
        poi: { name: C.name, rows: C.rows }
      }), t.editing) {
        n("object-select", C.objectId || "");
        return;
      }
      const V = C.position?.clone?.() || new o.Vector3(Number(C.x) || 0, Number(C.y) || 0, Number(C.z) || 0);
      t.node.type === "model" && !C.world && m?.root.localToWorld(V);
      const P = C.codeObjectId ? A.position.clone().sub(f.target).multiplyScalar(0.8) : new o.Vector3(17, 14, 20);
      Ae(V.clone().add(P).toArray(), V.toArray()), l.value = {
        ...C,
        name: C.name || "模型区域",
        value: C.value ?? 98.6,
        unit: C.unit || "运行指数"
      }, n("action", "click", { ...C, name: C.name, value: C.value });
    }
    async function Qe() {
      const C = ++s;
      for (Ke = !1, re?.dispose(), re = null, et.value = "idle", tt.value = "", J?.detach(), J?.dispose(), J = null, Pe = null, he = null, K?.dispose(), K = null, $e?.reset(), m = null, h.value = !0, u.value = "", l.value = null, i.value = [], z = !0, S?.stopAllAction(), S = null; g.children.length; ) {
        const P = g.children[0];
        g.remove(P), Le(P);
      }
      const V = da(g, d, t.node.props, pe.value, k);
      T = V.ambient, _ = V.key, F = 0, G = !0;
      try {
        const P = t.node.props;
        if (t.node.type === "model" && (t.assets[P.assetId] || P.url)) {
          const W = new Jt();
          P.draco && (ae ||= new _t(), ae.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/"), W.setDRACOLoader(ae));
          const N = await W.loadAsync(Xe(t.assets[P.assetId] || P.url));
          if (C !== s) {
            Le(N.scene);
            return;
          }
          const se = N.scene, Y = new o.Box3().setFromObject(se), ue = Y.getCenter(new o.Vector3()), de = Y.getSize(new o.Vector3()), je = 30 / Math.max(de.x, de.y, de.z, 0.01);
          se.position.sub(ue);
          const ge = new o.Group();
          ge.add(se), ge.scale.setScalar(je * P.modelScale), g.add(ge), se.traverse((D) => {
            if (D.isMesh && (D.castShadow = !0, D.receiveShadow = !0, D.userData.poi = { name: D.name || "模型区域", value: 98.6, unit: "运行指数" }, P.material !== "original")) {
              const ie = D.material, Me = P.material === "white" ? "#cbdce2" : pe.value.accent, ve = new o.MeshStandardMaterial({
                color: Me,
                metalness: P.material === "metal" ? 0.95 : 0.45,
                roughness: 0.25,
                transparent: P.material === "glass",
                opacity: P.material === "glass" ? 0.68 : 1,
                emissive: pe.value.accent,
                emissiveIntensity: P.material === "energy" ? 0.7 : 0.08
              });
              D.material = ve, (Array.isArray(ie) ? ie : [ie]).forEach((Ge) => {
                for (const Ue of Object.values(Ge))
                  Ue?.isTexture && (Ue.image?.close?.(), Ue.dispose());
                Ge.dispose();
              });
            }
          });
          const Ce = { value: 0 };
          P.shader && se.traverse((D) => {
            for (const ie of D.material ? Array.isArray(D.material) ? D.material : [D.material] : [])
              ie.isMeshStandardMaterial && (ie.onBeforeCompile = (Me) => {
                Me.uniforms.astraTime = Ce, Me.uniforms.astraAccent = { value: new o.Color(pe.value.accent) }, Me.fragmentShader = `uniform float astraTime;uniform vec3 astraAccent;
` + Me.fragmentShader.replace(
                  "#include <emissivemap_fragment>",
                  `#include <emissivemap_fragment>
 totalEmissiveRadiance += astraAccent * pow(max(0.0,1.0-abs(vViewPosition.y+mod(astraTime*3.0,40.0)-20.0)*0.4),5.0)*0.6;`
                );
              }, ie.needsUpdate = !0);
          }), m = {
            root: ge,
            labels: P.poi.map((D, ie) => ({
              ...D,
              id: D.id || "custom-" + ie,
              position: new o.Vector3(D.x, D.y, D.z)
            })),
            home: [40, 25, 40],
            target: [0, 0, 0],
            update(D) {
              Ce.value = D;
            }
          }, N.animations.length && (S = new o.AnimationMixer(se), N.animations.forEach((D) => S.clipAction(D).play()));
        } else {
          const W = await To(
            g,
            t.node.type === "globe" ? "globe" : t.node.type === "model" ? "industry" : P.variant,
            t.node.type === "globe" ? Tt() : P,
            pe.value
          );
          if (C !== s) {
            Le(W.root), W.root.removeFromParent();
            return;
          }
          m = W;
        }
        if (C !== s) return;
        if (t.node.type !== "globe" && (!P.sceneStyle || P.sceneStyle === "default") ? y = Lo(g, pe.value) : y = null, P.terrain > 0 && t.node.type !== "globe") {
          const W = new o.PlaneGeometry(85, 65, 64, 48), N = W.attributes.position;
          for (let Y = 0; Y < N.count; Y++) {
            const ue = N.getX(Y), de = N.getY(Y);
            N.setZ(Y, (Math.sin(ue * 0.14) * Math.cos(de * 0.12) + 1) * P.terrain * 0.2 - 1.2);
          }
          W.computeVertexNormals();
          const se = new o.Mesh(
            W,
            new o.MeshStandardMaterial({
              color: "#173e45",
              roughness: 1,
              wireframe: P.material === "energy",
              transparent: !0,
              opacity: 0.5
            })
          );
          se.rotation.x = -Math.PI / 2, g.add(se);
        }
        if (wt(), m?.setData?.(t.rows || t.node.data?.rows, t.node.data?.fields), m?.update(p, !0), A.fov = P.fov || 38, A.updateProjectionMatrix(), A.position.fromArray(P.camera || m.home), f.target.fromArray(P.target || m.target), f.minDistance = t.node.type === "globe" ? 20 : 2, f.maxDistance = t.editing ? 250 : 160, t.editing && A.aspect < 1.45) {
          const W = A.position.clone().sub(f.target);
          A.position.copy(f.target).add(W.multiplyScalar(Math.min(1.7, 1.45 / A.aspect)));
        }
        f.update(), K = new Fo(g, {
          changed: () => {
            if (G = !0, z = !0, d.shadowMap.needsUpdate = !0, d.domElement.dataset.sceneObjects = K?.entries.size || 0, d.domElement.dataset.sceneObjectMaterials = JSON.stringify(
              K?.telemetry() || []
            ), d.domElement.dataset.sceneBuild = s, l.value?.objectId) {
              const W = K?.entries.get(l.value.objectId);
              l.value = W ? K.poi(W) : null;
            }
            Mt();
          },
          status: (W, N, se) => n("object-status", { id: W, status: N, message: se })
        }), K.sync(P.sceneObjects, t.assets), await Rt(C), Lt(), Bt(), h.value = !1, n("ready");
      } catch {
        C === s && (u.value = "模型加载失败，请检查文件、地址与跨域权限", h.value = !1);
      }
    }
    function Dt(C) {
      Z = { x: C.clientX, y: C.clientY };
    }
    function Ft(C) {
      if (!t.interactive || !Z || Math.hypot(C.clientX - Z.x, C.clientY - Z.y) > 5 || gt || vt)
        return;
      const V = d.domElement.getBoundingClientRect(), P = new o.Raycaster();
      P.setFromCamera(
        new o.Vector2(
          (C.clientX - V.left) / V.width * 2 - 1,
          -(C.clientY - V.top) / V.height * 2 + 1
        ),
        A
      );
      const W = P.intersectObjects(g.children, !0).filter((D) => {
        let ie = D.object;
        for (; ie; ) {
          if (ie.userData.editorHelper || !ie.visible) return !1;
          ie = ie.parent;
        }
        return D.object !== y;
      });
      if (t.editing) {
        if (t.placingLabel || t.placingObject) {
          const Me = W.find(
            (ve) => ve.object.isMesh && (!t.placingObject || K?.pick(ve.object)?.id !== t.selectedObjectId)
          )?.point || P.ray.intersectPlane(new o.Plane(new o.Vector3(0, 1, 0), 0), new o.Vector3());
          Me && n("place", Me.toArray());
          return;
        }
        const D = W.find((ie) => ie.object.isMesh);
        n("object-select", D && K?.pick(D.object)?.id || "");
        return;
      }
      const N = W.find((D) => D.object.isMesh);
      if (!N) return;
      const se = K?.pick(N.object);
      if (se) {
        if (se.config.preset === "ground" && !se.config.label.enabled) return;
        const D = K.poi(se);
        D && _e(D);
        return;
      }
      let Y = N.object, ue = N.object.userData.poi, de;
      for (; Y; ) {
        if (!ue && Y.userData.poi && (ue = Y.userData.poi), Y.userData.codeLayer) {
          de = N.object.uuid;
          break;
        }
        Y = Y.parent;
      }
      const je = !re?.replacesBase && m?.labels?.reduce(
        (D, ie) => !D || ie.position.distanceTo(N.point) < D.position.distanceTo(N.point) ? ie : D,
        null
      ), ge = N.object.userData.instances?.[N.instanceId] || ue || je;
      if (!ge) {
        de && re.event({ kind: "click", objectId: de });
        return;
      }
      const Ce = ge.position?.clone() || N.point.clone();
      t.node.type === "model" && ge.position && !de && m.root.localToWorld(Ce), _e({ ...ge, world: !0, position: Ce, ...de ? { codeObjectId: de } : {} });
    }
    function Mt() {
      if (!g || !t.editing) {
        J?.detach(), he && (he.visible = !1), Pe && (Pe.visible = !1);
        return;
      }
      Pe && (Pe.visible = t.editorGrid);
      const C = K?.entries.get(t.selectedObjectId);
      if (d && (d.domElement.dataset.selectedObject = C?.id || "", d.domElement.dataset.selectedPosition = C ? C.anchor.position.toArray().join(",") : "", d.domElement.dataset.selectedScale = C ? C.anchor.scale.toArray().join(",") : ""), !C?.loaded || !C.config.visible || t.placingLabel || t.placingObject) {
        J?.detach(), he && (he.visible = !1);
        return;
      }
      J && (C.config.locked ? J.detach() : J.object !== C.anchor && J.attach(C.anchor), J.setMode(t.transformMode), J.setSpace(t.transformMode === "scale" ? "local" : t.transformSpace), J.setTranslationSnap(t.snap ? 1 : null), J.setRotationSnap(t.snap ? Math.PI / 12 : null), J.setScaleSnap(t.snap ? 0.1 : null)), he && (he.box.setFromObject(C.anchor), he.visible = !0);
    }
    async function Rt(C) {
      if (!t.editing || J) return;
      const { TransformControls: V } = await import("three/addons/controls/TransformControls.js");
      C !== s || !r.value || (J = new V(A, d.domElement), J.setSize(0.8), pt = J.getHelper(), pt.userData.editorHelper = !0, g.add(pt), J.addEventListener("dragging-changed", (P) => {
        gt = P.value, Ze = P.value ? J.object?.scale.toArray() : null, f.enabled = !P.value, P.value || (vt = !0, queueMicrotask(() => vt = !1), n("object-commit")), G = !0;
      }), J.addEventListener("objectChange", () => {
        if (!J.object) return;
        if (t.transformMode === "scale" && t.uniformScale && Ze) {
          const W = J.object.scale.toArray(), N = W.map((ue, de) => ue / Ze[de]), se = ["X", "Y", "Z"].indexOf(J.axis), Y = se >= 0 ? N[se] : N.reduce((ue, de) => Math.abs(1 - de) > Math.abs(1 - ue) ? de : ue, 1);
          J.object.scale.fromArray(
            Qt(Ze, Math.max(Number.EPSILON, Y))
          );
        }
        const P = K?.transform(t.selectedObjectId);
        P && n("object-change", P), he?.box.setFromObject(J.object), G = !0, z = !0, d.shadowMap.needsUpdate = !0;
      }), J.addEventListener("change", () => G = !0), Pe = new o.GridHelper(120, 60, 6914965, 2504519), Pe.position.y = 0.12, Pe.material.transparent = !0, Pe.material.opacity = 0.4, Pe.userData.editorHelper = !0, Pe.raycast = () => {
      }, g.add(Pe), he = new o.Box3Helper(new o.Box3(), 9226728), he.userData.editorHelper = !0, he.raycast = () => {
      }, g.add(he), Mt(), G = !0);
    }
    function oo(C) {
      const V = K?.entries.get(C);
      if (!V?.loaded) return;
      const P = new o.Box3().setFromObject(V.anchor), W = P.getCenter(new o.Vector3()), N = Math.max(6, P.getSize(new o.Vector3()).length() * 1.2);
      Ae(
        W.clone().add(new o.Vector3(N * 0.8, N * 0.6, N)).toArray(),
        W.toArray()
      );
    }
    function ao() {
      return { camera: A?.position.toArray(), target: f?.target.toArray() };
    }
    function no(C) {
      const V = K?.ground(C);
      V && (n("object-change", V), n("object-commit"));
    }
    function ro(C) {
      K?.retry(C);
    }
    function at() {
      if (!r.value || !d) return;
      const C = r.value.getBoundingClientRect();
      if (!C.width || !C.height) return;
      const V = Math.max(1, Math.round(C.width)), P = Math.max(1, Math.round(C.height));
      V === B && P === j || (B = V, j = P, d.setSize(V, P, !1), A.aspect = r.value.clientWidth / Math.max(1, r.value.clientHeight), A.updateProjectionMatrix(), G = !0, z = !0);
    }
    Ut(async () => {
      try {
        let V = function(P) {
          if (v = requestAnimationFrame(V), !x || document.hidden) {
            R = P, q = 0, oe = 0, H = 0, U = 0, be = 0, me = 0, I = 0;
            return;
          }
          const W = 1e3 / (t.node.props.quality === "high" ? 60 : 30);
          if (P + 1 < me) return;
          P - me > W * 2 && (me = P), me += W;
          const N = I ? Math.min(0.08, (P - I) / 1e3) : 0;
          if (I = P, f.enabled = t.interactive && !gt, f.autoRotate = !t.editing && t.playing && !Je && t.node.props.autoRotate, f.autoRotateSpeed = t.node.props.rotateSpeed, E) {
            const Y = Math.min(1, (P - E.start) / 1400), ue = Y * Y * (3 - 2 * Y);
            A.position.lerpVectors(E.from, E.to, ue), f.target.lerpVectors(E.oldTarget, E.target, ue), Y === 1 && (E = null);
          }
          t.playing && !Je && (p += N, S && t.node.props.modelAnimation && S.update(N), t.node.props.modelSpin && m && (m.root.rotation.y += N * 0.15));
          const se = performance.now();
          if (re?.replacesBase || m?.update(p, t.playing && !Je), K?.update(p, N, t.playing && !Je), $e?.update(p), re?.update(p, N, t.playing && !Je, A, [
            B,
            j
          ]), he?.visible && J?.object && he.box.setFromObject(J.object), y && (y.visible = t.node.props.energy && !re?.replacesBase, y.material.uniforms.time.value = p), f.update(), !(!t.playing && !E && !G)) {
            if (G = !1, d.shadowMap.enabled && (K?.dynamicShadows || m?.dynamicShadows || t.node.props.modelSpin || S && t.node.props.modelAnimation) && t.playing && P - F > (t.node.props.quality === "high" ? 80 : 180) && (d.shadowMap.needsUpdate = !0, F = P), d.render(g, A), be += performance.now() - se, q++, oe += d.info.render.calls, H = Math.max(H, d.info.render.calls), U = Math.max(U, d.info.render.triangles), R || (R = P), P - R >= 1200) {
              const Y = q * 1e3 / (P - R);
              Object.assign(d.domElement.dataset, {
                fps: Y.toFixed(1),
                sample: ++ke,
                quality: t.node.props.quality,
                frameCpuMs: (be / q).toFixed(2),
                drawCalls: Math.round(oe / q),
                peakCalls: H,
                triangles: U,
                dpr: d.getPixelRatio().toFixed(2),
                geometries: d.info.memory.geometries,
                textures: d.info.memory.textures,
                sceneObjects: K?.entries.size || 0,
                sceneBuild: s
              }), t.node.props.adaptiveQuality !== !1 && t.playing && (ne = Y < 23 ? ne + 1 : 0, ne >= 3 && d.getPixelRatio() > 1 && (d.setPixelRatio(Math.max(1, d.getPixelRatio() - 0.25)), G = !0, ne = 0)), R = P, q = 0, oe = 0, H = 0, U = 0, be = 0;
            }
            if (l.value && (yt.value = Vt()), t.node.props.showPOI && (z || P - M > (l.value ? 80 : 250))) {
              z = !1, M = P;
              const Y = r.value.clientWidth, ue = r.value.clientHeight;
              m?.root.updateWorldMatrix(!0, !1);
              const de = [];
              i.value = [
                ...re?.replacesBase ? [] : m?.labels || [],
                ...K?.labels() || [],
                ...re?.labels() || []
              ].map((je) => {
                const ge = je.position.clone();
                t.node.type === "model" && !je.world && m.root.localToWorld(ge);
                const Ce = ge.project(A), D = Math.min(250, je.name.length * 10 + 46), ie = (Ce.x + 1) * Y / 2, Me = (1 - Ce.y) * ue / 2;
                let ve = Math.max(D / 2 + 10, Math.min(Y - D / 2 - 10, ie)), Ge = Math.max(t.node.props.showHUD ? 96 : 42, Math.min(ue - 62, Me));
                const Ue = Ce.z < 1 && Ce.z > -1 && Math.abs(Ce.x) < 0.94 && Math.abs(Ce.y) < 0.9 && (t.node.type !== "globe" || je.position.dot(A.position) > 0);
                if (Ue) {
                  for (let We = 0; We < 4 && de.find(
                    (qe) => Math.abs(qe.x - ve) < (qe.width + D) / 2 + 10 && Math.abs(qe.y - Ge) < 39
                  ); We++)
                    Ge + 44 < ue - 54 ? Ge += 44 : ve = Math.max(D / 2 + 10, Math.min(Y - D / 2 - 10, ve + D * 0.8));
                  if (l.value?.id === je.id && ot.value?.getElement()) {
                    const We = ot.value.getElement(), nt = We.offsetLeft, qe = We.offsetTop, io = nt + We.offsetWidth, so = qe + We.offsetHeight;
                    ve + D / 2 > nt - 14 && ve - D / 2 < io + 14 && Ge > qe - 22 && Ge < so + 22 && (ve = Math.max(D / 2 + 10, Math.min(ve, nt - D / 2 - 64)));
                  }
                  de.push({ x: ve, y: Ge, width: D });
                }
                return {
                  ...je,
                  x: ve,
                  y: Ge,
                  anchorX: ie,
                  anchorY: Me,
                  adjusted: Math.hypot(ve - ie, Ge - Me) > 18,
                  visible: Ue
                };
              });
            }
          }
        };
        g = new o.Scene(), A = new o.PerspectiveCamera(38, 1, 0.1, 500), d = new o.WebGLRenderer({
          alpha: !0,
          antialias: t.node.props.quality !== "performance",
          powerPreference: "high-performance"
        }), d.setPixelRatio(
          Math.min(
            devicePixelRatio,
            t.node.props.quality === "high" ? 2 : t.node.props.quality === "performance" ? 1 : 1.5
          )
        ), d.setClearColor(0, 0), d.outputColorSpace = o.SRGBColorSpace, d.toneMapping = o.ACESFilmicToneMapping, d.toneMappingExposure = t.node.props.exposure ?? 1.12;
        try {
          k = ca(d, t.node.props.quality);
        } catch (P) {
          console.warn("Scene reflections unavailable; using direct lighting.", P);
        }
        $e = new aa(g, d, {
          fallback: k?.texture,
          changed: () => {
            G = !0, d && (d.domElement.dataset.sceneEnvironment = JSON.stringify(
              $e?.telemetry() || {}
            ));
          },
          status: (P, W) => bt.value = W
        }), r.value.prepend(d.domElement), f = new wo(A, d.domElement), f.addEventListener("change", () => {
          G = !0, z = !0;
        }), f.enableDamping = !0, f.enablePan = !0, f.maxPolarAngle = Math.PI * 0.48, f.autoRotateSpeed = t.node.props.rotateSpeed, d.domElement.addEventListener("pointerdown", Dt), d.domElement.addEventListener("pointerup", Ft), d.domElement.addEventListener("webglcontextlost", Ht), w = new ResizeObserver(at), w.observe(r.value);
        const C = r.value.closest(".aw-player-scaled,.aw-canvas-space");
        if (C && w.observe(C), window.addEventListener("resize", at), b = new IntersectionObserver((P) => x = P[0].isIntersecting), b.observe(r.value), at(), await Qe(), !r.value) return;
        v = requestAnimationFrame(V);
      } catch {
        u.value = "当前设备无法启用 WebGL，请启用硬件加速", h.value = !1;
      }
    });
    function Ht(C) {
      C.preventDefault(), u.value = "WebGL 上下文已丢失，请重新加载场景", cancelAnimationFrame(v);
    }
    return le(
      () => [
        t.node.type,
        t.node.props.variant,
        t.node.props.material,
        t.node.props.shader,
        t.node.props.terrain,
        t.node.props.assetId,
        t.node.props.url,
        t.node.props.modelScale,
        t.node.props.draco,
        t.node.props.sceneStyle,
        t.node.props.quality,
        t.node.props.geoCountry,
        t.node.props.geoRegion,
        t.node.props.geoDepth,
        t.node.props.shadows,
        pe.value.id
      ],
      () => {
        g && Qe();
      }
    ), le(
      () => [...t.node.props.camera, ...t.node.props.target],
      () => {
        A && Ae(t.node.props.camera, t.node.props.target);
      }
    ), le(
      () => t.node.props.fov,
      (C) => {
        A && (A.fov = Number(C) || 38, A.updateProjectionMatrix(), G = !0);
      }
    ), le(
      () => t.node.props.showPOI,
      () => {
        G = !0, z = !0;
      }
    ), le(
      () => t.node.props.poi,
      (C) => {
        m && t.node.type === "model" && (m.labels = C.map((V, P) => ({
          ...V,
          id: V.id || "custom-" + P,
          position: new o.Vector3(V.x, V.y, V.z)
        })));
      },
      { deep: !0 }
    ), le(
      () => t.assets,
      () => {
        g && t.node.props.assetId ? Qe() : K?.sync(t.node.props.sceneObjects, t.assets);
      }
    ), le(
      () => [pe.value.id, pe.value.accent, t.node.props.surfaceColor],
      (C, V) => {
        !g || C[0] !== V?.[0] || (m?.setAppearance ? (m.setAppearance(Tt(), pe.value), wt(), G = !0, z = !0) : Qe());
      }
    ), le(
      () => [t.rows, pe.value],
      () => {
        m?.setData?.(t.rows || t.node.data?.rows, t.node.data?.fields), re?.setContext({
          data: t.rows || t.node.data?.rows || [],
          theme: pe.value,
          size: { width: B, height: j }
        }), z = !0, G = !0;
      },
      { deep: !0 }
    ), le(
      () => [
        t.node.props.machineExplode,
        t.node.props.machineCutaway,
        t.node.props.machineWireframe,
        t.node.props.machineRunning
      ],
      () => {
        He.value = {
          explode: t.node.props.machineExplode || 0,
          cutaway: t.node.props.machineCutaway !== !1,
          wireframe: !!t.node.props.machineWireframe,
          running: t.node.props.machineRunning !== !1
        }, m?.configure?.(He.value), G = !0;
      }
    ), le(() => t.node.props.codeWorkspace, Lt, { deep: !0 }), le(() => t.node.props.sceneEnvironment, Bt, { deep: !0 }), le(
      () => t.editing,
      (C) => {
        C && (l.value = null);
      }
    ), le(l, () => {
      yt.value = Vt(), z = !0, G = !0;
    }), le(
      () => t.node.props.sceneObjects,
      () => K?.sync(t.node.props.sceneObjects, t.assets),
      { deep: !0 }
    ), le(
      () => [
        t.editing,
        t.selectedObjectId,
        t.transformMode,
        t.transformSpace,
        t.snap,
        t.editorGrid,
        t.placingLabel,
        t.placingObject
      ],
      async () => {
        g && t.editing && !J && await Rt(s), Mt(), G = !0, z = !0;
      }
    ), le(
      () => [t.playing, t.node.props.energy],
      () => G = !0
    ), le(() => t.playing, Ot), le(
      () => t.node.props.exposure,
      (C) => {
        d && (d.toneMappingExposure = C, G = !0);
      }
    ), le(
      () => t.node.props.reflectionIntensity,
      (C) => {
        g && (g.environmentIntensity = C, G = !0);
      }
    ), le(
      () => t.node.props.quality,
      (C) => {
        d && (d.setPixelRatio(
          Math.min(devicePixelRatio, C === "high" ? 2 : C === "performance" ? 1 : 1.5)
        ), Ot(), G = !0);
      }
    ), le(
      () => t.node.props.ambient,
      (C) => {
        T && (T.intensity = C * 0.3, G = !0);
      }
    ), le(
      () => t.node.props.directional,
      (C) => {
        _ && (_.intensity = C, d.shadowMap.needsUpdate = !0, G = !0);
      }
    ), qt(() => {
      s++, cancelAnimationFrame(v), w?.disconnect(), window.removeEventListener("resize", at), b?.disconnect(), S?.stopAllAction(), f?.dispose(), d?.domElement.removeEventListener("pointerdown", Dt), d?.domElement.removeEventListener("pointerup", Ft), d?.domElement.removeEventListener("webglcontextlost", Ht), J?.detach(), J?.dispose(), K?.dispose(), re?.dispose(), $e?.dispose(), Le(g), k?.dispose(), ae?.dispose(), d?.dispose(), d?.forceContextLoss();
    }), e({ reset: kt, focus: _e, startFly: Ae, focusObject: oo, getView: ao, groundObject: no, retryObject: ro }), (C, V) => (Q(), X("div", {
      ref_key: "host",
      ref: r,
      class: ct(["aw-spatial", {
        "is-interactive": c.interactive,
        "is-scene-editing": c.editing,
        "is-placing-label": c.placingLabel || c.placingObject
      }]),
      "data-code-state": et.value,
      "data-code-hash": It.value,
      "data-code-activation": Et.value,
      "data-code-error": tt.value,
      "data-code-stats": JSON.stringify(zt.value)
    }, [
      c.node.props.showHUD && !u.value ? (Q(), jt(la, {
        key: 0,
        node: c.node
      }, null, 8, ["node"])) : ye("", !0),
      h.value ? (Q(), X("div", fa, [...V[4] || (V[4] = [
        O("span", { class: "aw-loading-ring" }, null, -1),
        Fe("正在构建空间场景 ", -1)
      ])])) : ye("", !0),
      u.value ? (Q(), X("div", ma, [
        Fe(ce(u.value), 1),
        O("button", {
          onClick: Ie(Qe, ["stop"])
        }, "重新加载")
      ])) : ye("", !0),
      c.node.props.showPOI && !h.value && !u.value ? (Q(), X(Te, { key: 3 }, [
        (Q(), X("svg", ha, [
          (Q(!0), X(Te, null, it(i.value.filter((P) => P.visible && P.adjusted), (P) => (Q(), X("path", {
            key: P.id,
            d: `M${P.x} ${P.y}V${P.y + 12}L${P.anchorX} ${P.anchorY}`
          }, null, 8, pa))), 128))
        ])),
        (Q(!0), X(Te, null, it(i.value.filter((P) => P.visible), (P) => (Q(), X("button", {
          key: P.id,
          "data-poi-id": P.id,
          class: ct(["aw-poi", { "has-leader": P.adjusted, "is-selected": l.value?.id === P.id }]),
          style: Gt({ left: P.x + "px", top: P.y + "px", "--aw-accent": P.color || c.theme.accent }),
          onClick: Ie((W) => _e(P), ["stop"])
        }, [
          V[5] || (V[5] = O("i", null, null, -1)),
          Fe(ce(P.name), 1),
          V[6] || (V[6] = O("span", null, "↗", -1))
        ], 14, ga))), 128))
      ], 64)) : ye("", !0),
      bt.value && c.editing ? (Q(), X("div", va, ce(bt.value), 1)) : ye("", !0),
      et.value === "error" ? (Q(), X("div", ya, ce(tt.value.split(`
`)[0]), 1)) : ye("", !0),
      c.node.props.variant === "regions" && !h.value ? (Q(), X("div", ba, " 边界：geoBoundaries / " + ce(c.node.props.geoCountry === "japan" ? "© OpenStreetMap · ODbL" : "Wikimedia · Public Domain"), 1)) : ye("", !0),
      c.node.props.variant === "machine" && c.interactive && !c.editing && !h.value ? (Q(), X("div", {
        key: 7,
        class: "aw-machine-modes",
        onPointerdown: V[0] || (V[0] = Ie(() => {
        }, ["stop"]))
      }, [
        (Q(), X(Te, null, it([
          ["running", "运转"],
          ["cutaway", "剖面"],
          ["explode", "拆解"],
          ["wireframe", "线框"]
        ], ([P, W]) => O("button", {
          key: P,
          "aria-pressed": !!He.value[P],
          onClick: Ie((N) => Kt(P), ["stop"])
        }, ce(W), 9, wa)), 64))
      ], 32)) : ye("", !0),
      l.value ? (Q(), jt(oa, {
        key: 8,
        host: r.value,
        panel: ot.value,
        poi: l.value,
        target: yt.value,
        labels: i.value
      }, null, 8, ["host", "panel", "poi", "target", "labels"])) : ye("", !0),
      l.value ? (Q(), jt(_o, {
        key: 9,
        ref_key: "infoCard",
        ref: ot,
        poi: l.value,
        onClose: V[1] || (V[1] = (P) => l.value = null),
        onFocus: V[2] || (V[2] = (P) => _e(l.value))
      }, null, 8, ["poi"])) : ye("", !0),
      c.interactive && !c.editing && !u.value ? (Q(), X("div", {
        key: 10,
        class: "aw-scene-controls",
        onPointerdown: V[3] || (V[3] = Ie(() => {
        }, ["stop"]))
      }, [
        O("button", {
          onClick: Ie(to, ["stop"]),
          title: "近看场景细节",
          "aria-label": "近看场景细节"
        }, [...V[7] || (V[7] = [
          O("svg", {
            viewBox: "0 0 20 20",
            "aria-hidden": "true"
          }, [
            O("path", { d: "M6 2H2V6M14 2H18V6M2 14V18H6M18 14V18H14M7 10H13M10 7V13" })
          ], -1)
        ])]),
        O("button", {
          onClick: Ie(kt, ["stop"]),
          title: "重置视角",
          "aria-label": "重置视角"
        }, [...V[8] || (V[8] = [
          O("svg", {
            viewBox: "0 0 20 20",
            "aria-hidden": "true"
          }, [
            O("path", { d: "M3 8A7 7 0 1 1 4 15M3 3V8H8" })
          ], -1)
        ])]),
        O("button", {
          onClick: Ie(eo, ["stop"]),
          title: "俯视场景",
          "aria-label": "俯视场景"
        }, [...V[9] || (V[9] = [
          O("svg", {
            viewBox: "0 0 20 20",
            "aria-hidden": "true"
          }, [
            O("path", { d: "M3 3H17V17H3ZM3 10H17M10 3V17" })
          ], -1)
        ])])
      ], 32)) : ye("", !0)
    ], 10, ua));
  }
}, Va = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xa
}, Symbol.toStringTag, { value: "Module" }));
export {
  At as M,
  Va as S,
  xa as _,
  dt as a,
  Qt as b,
  Ba as s
};
