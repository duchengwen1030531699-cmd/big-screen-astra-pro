import {
  THREE,
  DetailBatch,
  vec,
  rng,
  metal,
  glow,
  instances,
  contactShadows,
  facadeMaterial,
  waterMaterial,
} from './detailKit.js';
export function buildDetailedCity(scene, props, theme) {
  const root = new THREE.Group();
  root.name = 'metropolitan-digital-twin';
  scene.add(root);
  const clock = { value: 0 },
    b = new DetailBatch(root),
    steel = metal('#526f84', 0.34, 0.68),
    concrete = metal('#253f51', 0.75, 0.2),
    road = metal('#0d1e2b', 0.82, 0.1),
    trim = glow('#85d4f2', 0.38),
    warm = glow('#e0bc7e', 0.45),
    glass =
      props.material === 'white'
        ? metal('#b6cfde', 0.6, 0.12)
        : facadeMaterial('#2c566f', theme.accent, clock, { floor: 1.5, window: 0.5, warm: 0.3 });
  b.box(0, -0.65, 0, 73, 1, 55, metal('#122a3c', 0.45, 0.5), true);
  b.box(0, -0.12, 0, 71, 0.14, 53, road);
  // A road hierarchy with river setbacks, sidewalks and a lit waterfront.
  for (const x of [-30, -20, -10, 0, 10, 20, 30]) {
    b.box(x, 0.005, 0, 1.35, 0.05, 51, road);
    for (const side of [-1, 1]) b.box(x + side * 0.84, 0.08, 0, 0.16, 0.12, 51, concrete);
    for (let z = -24; z < 25; z += 2.6) b.box(x, 0.046, z, 0.035, 0.015, 0.7, trim);
  }
  for (const z of [-20, -10, 10, 20]) {
    b.box(0, 0.015, z, 69, 0.06, 1.25, road);
    for (const side of [-1, 1]) b.box(0, 0.08, z + side * 0.8, 69, 0.12, 0.15, concrete);
    for (let x = -33; x < 34; x += 2.6) b.box(x, 0.055, z, 0.7, 0.015, 0.035, trim);
  }
  const riverZ = (x) => Math.sin(x * 0.08) * 5.3;
  const riverGeo = new THREE.PlaneGeometry(71, 5.8, 120, 6),
    a = riverGeo.attributes.position;
  for (let i = 0; i < a.count; i++) a.setY(i, a.getY(i) + riverZ(a.getX(i)));
  riverGeo.computeVertexNormals();
  const river = new THREE.Mesh(riverGeo, waterMaterial(clock));
  river.rotation.x = -Math.PI / 2;
  river.position.y = 0.08;
  river.receiveShadow = true;
  root.add(river);
  for (const side of [-1, 1]) {
    const points = Array.from({ length: 70 }, (_, i) => {
      const x = -35 + (i * 70) / 69;
      return [x, 0.19, riverZ(x) + side * 3.12];
    });
    b.pipe(points, 0.08, concrete);
    b.pipe(
      points.map((p) => [p[0], 0.24, p[2] + side * 0.12]),
      0.022,
      trim
    );
  }
  const plots = [],
    shadows = [];
  let index = 0;
  for (let ix = 0; ix < 40; ix++)
    for (let iz = 0; iz < 27; iz++) {
      const x = -33.15 + ix * 1.7,
        z = -24.7 + iz * 1.9,
        s = index++;
      if (
        Math.abs(x - Math.round(x / 10) * 10) < 1.6 ||
        Math.abs(z - Math.round(z / 10) * 10) < 1.5 ||
        Math.abs(z - riverZ(x)) < 4.4 ||
        Math.hypot(x - 6, z + 9) < 8 ||
        rng(s) < 0.02
      )
        continue;
      const h = 2.3 + rng(s + 700) * 7.5 + (Math.abs(x) < 18 ? 1.6 : 0),
        w = 1.0 + rng(s + 20) * 0.45,
        d = 1.12 + rng(s + 40) * 0.5;
      plots.push({
        p: [x, h / 2, z],
        s: [w, h, d],
        color:
          props.material === 'white'
            ? '#e0edf2'
            : ['#294b62', '#355c73', '#254a66', '#456375'][s % 4],
        h,
        x,
        z,
        w,
        d,
      });
      shadows.push([x, 0.13, z, w * 2.2, d * 2.2]);
    }
  const towers = instances(root, new THREE.BoxGeometry(1, 1, 1), glass, plots, {
    cast: true,
    name: 'city-buildings',
  });
  towers.userData.instances = plots.map((p, i) => ({
    name: '智慧楼宇 ' + String(i + 1).padStart(3, '0'),
    value: 92 + rng(i) * 7.8,
    unit: '运行指数',
    region: ['浦东新区', '黄浦区', '徐汇区', '静安区', '长宁区'][i % 5],
    position: vec(p.x, p.h, p.z),
  }));
  const rooftop = [];
  plots.forEach((p, i) => {
    b.box(p.x, p.h + 0.06, p.z, p.w * 1.05, 0.12, p.d * 1.05, steel);
    if (i % 3 === 0) b.box(p.x, p.h + 0.25, p.z, p.w * 0.46, 0.32, p.d * 0.48, concrete);
    if (i % 5 === 0) b.box(p.x, p.h * 0.35, p.z, p.w * 1.18, 0.14, p.d * 1.18, concrete);
    if (i % 4 === 0) rooftop.push({ p: [p.x, p.h + 0.48, p.z], s: [0.07, 0.07, 0.07] });
  });
  instances(root, new THREE.SphereGeometry(1, 6, 4), glow('#b1efff', 1), rooftop, {
    name: 'rooftop-beacons',
  });
  contactShadows(root, shadows);
  const names = ['上海中心', '东方明珠', '环球金融中心'],
    positions = [
      [6, -9, 24, 2.2],
      [-6, -8, 18, 1.8],
      [13, -7, 18, 2.2],
    ];
  positions.forEach(([x, z, h, w], i) => {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.name = names[i];
    root.add(group);
    const lb = new DetailBatch(group),
      gmat = facadeMaterial(i === 0 ? '#487b98' : '#3a5d78', theme.accent, clock, {
        floor: 1.7,
        window: 0.46,
        warm: 0.14,
      });
    lb.box(0, 0.5, 0, w * 2.5, 1, w * 2.2, concrete, true);
    lb.box(0, 1.2, 0, w * 2, 1, w * 1.8, gmat, true);
    contactShadows(group, [[0, 0.14, 0, w * 4, w * 3.5]]);
    let body;
    if (i === 0) {
      const geo = new THREE.CylinderGeometry(w * 0.56, w * 0.95, h, 16, 32),
        a = geo.attributes.position;
      for (let j = 0; j < a.count; j++) {
        const y = a.getY(j),
          angle = (y / h + 0.5) * 1.05,
          px = a.getX(j),
          pz = a.getZ(j);
        a.setXYZ(
          j,
          px * Math.cos(angle) - pz * Math.sin(angle),
          y,
          px * Math.sin(angle) + pz * Math.cos(angle)
        );
      }
      geo.computeVertexNormals();
      body = new THREE.Mesh(geo, gmat);
      body.position.y = h / 2;
      for (let j = 0; j < 8; j++) {
        const pts = [];
        for (let k = 0; k <= 40; k++) {
          const y = (k / 40) * h,
            angle = (j * Math.PI) / 4 + (y / h) * 1.05,
            r = w * (0.95 - (0.39 * y) / h) + 0.025;
          pts.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
        }
        lb.pipe(pts, 0.022, trim);
      }
      lb.cylinder(0, h + 1, 0, 0.07, 2.2, trim, 0.025, 8);
      lb.ring(0, h - 1, 0, w * 0.58, 0.06, warm);
    } else if (i === 1) {
      lb.cylinder(0, h * 0.44, 0, 0.28, h * 0.87, steel, 0.2, 12);
      for (const [y, r] of [
        [h * 0.25, 1.9],
        [h * 0.66, 1.3],
        [h * 0.89, 0.48],
      ]) {
        lb.add(new THREE.SphereGeometry(r, 24, 16), gmat, 0, y, 0);
        for (const dy of [-0.25, 0.25])
          lb.ring(0, y + dy, 0, Math.sqrt(r * r - dy * dy) + 0.02, 0.035, warm);
      }
      for (let j = 0; j < 3; j++) {
        const angle = (j / 3) * Math.PI * 2;
        lb.beam(
          vec(Math.cos(angle) * 1.7, 0.5, Math.sin(angle) * 1.7),
          vec(Math.cos(angle) * 0.65, h * 0.34, Math.sin(angle) * 0.65),
          0.25,
          0.25,
          steel
        );
      }
      lb.cylinder(0, h * 0.98, 0, 0.045, 3.4, trim, 0.018, 8);
    } else {
      const shape = new THREE.Shape();
      shape.moveTo(-w, 1.5);
      shape.lineTo(w, 1.5);
      shape.lineTo(w * 0.55, h);
      shape.lineTo(-w * 0.55, h);
      shape.closePath();
      const hole = new THREE.Path();
      hole.moveTo(-w * 0.32, h - 2.7);
      hole.lineTo(-w * 0.32, h - 0.8);
      hole.lineTo(w * 0.32, h - 0.8);
      hole.lineTo(w * 0.32, h - 2.7);
      hole.closePath();
      shape.holes.push(hole);
      const g = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
      g.translate(0, 0, -w / 2);
      body = new THREE.Mesh(g, gmat);
      for (const side of [-1, 1])
        lb.beam(
          vec(side * w, 1.5, w / 2 + 0.03),
          vec(side * w * 0.55, h, w / 2 + 0.03),
          0.045,
          0.045,
          trim
        );
      lb.box(0, h - 0.65, w / 2 + 0.03, w * 1.16, 0.07, 0.07, warm);
    }
    if (body) {
      body.userData.poi = {
        name: names[i],
        value: 98.6 - i,
        unit: '运行指数',
        region: ['浦东新区', '黄浦区', '徐汇区'][i],
      };
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);
    }
    lb.flush('landmark-structure');
  });
  // Two bridges, a transit ribbon, riverfront landscaping and street furniture.
  for (const x of [-20, 20]) {
    const z = riverZ(x);
    b.box(x, 0.5, z, 2.7, 0.3, 8.2, steel, true);
    for (const side of [-1, 1]) {
      b.box(x + side * 1.22, 0.92, z, 0.08, 0.6, 8.2, trim);
      b.beam(vec(x + side * 1.1, 0.65, z - 3.7), vec(x + side * 0.5, 3.2, z), 0.08, 0.08, steel);
      b.beam(vec(x + side * 0.5, 3.2, z), vec(x + side * 1.1, 0.65, z + 3.7), 0.08, 0.08, steel);
    }
  }
  const poles = [],
    crowns = [],
    lamps = [];
  for (let i = 0; i < 54; i++) {
    const x = -33 + (i * 66) / 53,
      z = riverZ(x) + (i % 2 ? 3.9 : -3.9);
    poles.push({ p: [x, 0.72, z], s: [0.035, 1.2, 0.035] });
    lamps.push({ p: [x, 1.34, z], s: [0.1, 0.05, 0.1] });
    if (i % 2 === 0)
      crowns.push({
        p: [x, 0.8, z + (i % 2 ? 1 : -1)],
        s: [0.38, 0.6, 0.38],
        color: i % 3 ? '#3e7477' : '#527878',
      });
  }
  instances(root, new THREE.BoxGeometry(1, 1, 1), steel, poles, { name: 'street-light-poles' });
  instances(root, new THREE.SphereGeometry(1, 8, 6), glow('#b7dff2', 1.2), lamps, {
    name: 'street-lights',
  });
  instances(root, new THREE.IcosahedronGeometry(1, 1), metal('#38686d', 0.9, 0.05), crowns, {
    name: 'waterfront-trees',
  });
  const trafficItems = Array.from({ length: 36 }, (_, i) => ({
      p: [-30, 0.3, -24 + (i % 24) * 2],
      s: [0.33, 0.18, 0.65],
      color: i % 4 ? '#b7d4e5' : '#70c9eb',
    })),
    traffic = instances(
      root,
      new THREE.BoxGeometry(1, 1, 1),
      metal('#a8cfe0', 0.3, 0.45),
      trafficItems,
      { name: 'city-traffic' }
    ),
    dummy = new THREE.Object3D();
  traffic.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  traffic.frustumCulled = false;
  b.flush('city-infrastructure');
  root.userData.features = [
    'curtain-wall',
    'tiered-rooftops',
    'waterfront',
    'landmark-architecture',
    'bridges',
    'traffic',
  ];
  const labels = positions.map(([x, z, h], i) => ({
    id: 'city-' + i,
    name: names[i],
    value: [98.6, 96.4, 99.2][i],
    unit: '运行指数',
    region: ['浦东新区', '黄浦区', '徐汇区'][i],
    position: vec(x, h + 2, z),
  }));
  return {
    root,
    labels,
    home: [63, 51, 65],
    target: [0, 5, 0],
    dynamicShadows: false,
    update(t, running) {
      if (!running) return;
      clock.value = props.shader ? t : 0;
      for (let i = 0; i < trafficItems.length; i++) {
        const x = [-30, -10, 10, 30][i % 4],
          z = ((t * 1.6 + i * 6.1) % 48) - 24;
        dummy.position.set(x, 0.28, z);
        dummy.scale.set(0.32, 0.19, 0.65);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        traffic.setMatrixAt(i, dummy.matrix);
      }
      traffic.instanceMatrix.needsUpdate = true;
    },
  };
}
