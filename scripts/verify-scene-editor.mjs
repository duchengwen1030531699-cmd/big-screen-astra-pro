import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { SceneComposer } from '../src/workbench/scene/composer.js';
import { createPrefab } from '../src/workbench/scene/prefabs.js';
import {
  makeSceneObject,
  normalizeSceneObjects,
  cloneSceneObject,
  promoteLegacyModelAsset,
  scenePresets,
  materialPresets,
  modelPresets,
} from '../src/workbench/scene/config.js';
import {
  scaleObjectBy,
  scaleObjectAxis,
  MIN_OBJECT_SCALE,
  MAX_OBJECT_SCALE,
} from '../src/workbench/scene/scaling.js';
import { makeProject } from '../src/workbench/templates.js';
import { validateProject, projectForExport } from '../src/workbench/schema.js';
import { buildWorld, disposeObject } from '../src/workbench/runtime/world.js';
import { themeById } from '../src/workbench/catalog.js';
const turn = () => new Promise((resolve) => setTimeout(resolve, 0));
const finish = async (c) => {
  for (let i = 0; i < 30 && [...c.entries.values()].some((e) => !e.loaded && !e.error); i++)
    await turn();
};
const near = (actual, expected, message) =>
  assert(
    Math.abs(actual - expected) < 1e-6 * Math.max(1, Math.abs(expected)),
    `${message}: expected ${expected}, received ${actual}`
  );
const nearVector = (actual, expected, message) =>
  actual.forEach((value, i) => near(value, expected[i], `${message} axis ${i}`));
const proportions = [1, 2, 4];
assert.deepEqual(scaleObjectBy(proportions, 2), [2, 4, 8]);
assert.deepEqual(proportions, [1, 2, 4], 'scale helpers must not mutate undo snapshots');
assert.deepEqual(
  scaleObjectBy(proportions, 100),
  [10, 20, MAX_OBJECT_SCALE],
  'uniform enlargement must preserve proportions at the upper bound'
);
assert.deepEqual(
  scaleObjectBy(proportions, 0.0001),
  [MIN_OBJECT_SCALE, 0.04, 0.08],
  'uniform shrinking must preserve proportions at the lower bound'
);
assert.deepEqual(
  scaleObjectAxis(proportions, 1, 4, true),
  [2, 4, 8],
  'linked axis input scales the whole object'
);
assert.deepEqual(
  scaleObjectAxis(proportions, 1, 4, false),
  [1, 4, 4],
  'independent axis input preserves the other dimensions'
);
assert.deepEqual(scaleObjectAxis(proportions, 0, 100, true), [10, 20, 40]);
assert.deepEqual(scaleObjectAxis(proportions, 2, -1, false), [1, 2, MIN_OBJECT_SCALE]);
assert.deepEqual(scaleObjectAxis(proportions, 2, 100, false), [1, 2, MAX_OBJECT_SCALE]);
for (const factor of [0, -1, NaN, Infinity])
  assert.deepEqual(
    scaleObjectBy(proportions, factor),
    proportions,
    'invalid scale factors must be ignored'
  );
for (const axis of [-1, 3, 0.5, NaN])
  assert.deepEqual(
    scaleObjectAxis(proportions, axis, 2, false),
    proportions,
    'invalid axes must not change objects'
  );
for (const value of [NaN, Infinity, undefined, '2'])
  assert.deepEqual(
    scaleObjectAxis(proportions, 0, value, true),
    proportions,
    'non-numeric scale inputs must not change objects'
  );
assert.deepEqual(
  scaleObjectBy([NaN, -1, Infinity], 2),
  [MIN_OBJECT_SCALE, MIN_OBJECT_SCALE, MAX_OBJECT_SCALE],
  'invalid source scales must become finite and bounded'
);
for (const p of scenePresets) {
  const model = createPrefab(p.id);
  let calls = 0,
    triangles = 0;
  model.root.traverse((o) => {
    if (!o.isMesh) return;
    calls++;
    triangles += (o.geometry.index?.count || o.geometry.attributes.position.count) / 3;
    for (const n of o.geometry.attributes.position.array) assert(Number.isFinite(n), p.id);
  });
  assert(calls <= 7, p.id + ' must stay batched');
  assert(triangles < 10000, p.id);
  model.update(1200);
  disposeObject(model.root);
}
for (const p of modelPresets) {
  const bytes = readFileSync('public' + p.url),
    gltf = await new GLTFLoader().parseAsync(
      bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
      ''
    );
  assert(!new THREE.Box3().setFromObject(gltf.scene).isEmpty(), p.id);
  disposeObject(gltf.scene);
}
const scene = new THREE.Scene(),
  project = makeProject('city'),
  node = project.nodes.find((n) => n.type === 'scene'),
  world = await buildWorld(scene, 'city', node.props, themeById(project.theme)),
  base = world.root;
const statuses = [];
let resolves;
const composer = new SceneComposer(scene, {
  status: (id, status, message) => statuses.push({ id, status, message }),
  loadModel: async () => {
    const bytes = readFileSync('public/assets/factory-sample.glb');
    return new GLTFLoader().parseAsync(
      bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
      ''
    );
  },
});
const tower = makeSceneObject('tower', { position: [12, 1, 13] }),
  label = makeSceneObject('label', {
    position: [1, 2, 3],
    label: { title: '设备状态', rows: [{ label: '温度', value: '27.5', unit: '°C' }] },
  }),
  glb = makeSceneObject('glb', { url: '/assets/factory-sample.glb' });
composer.sync([tower, label, glb]);
await finish(composer);
assert.equal(scene.children.includes(base), true);
assert.equal(composer.entries.size, 3);
assert([...composer.entries.values()].every((e) => e.loaded));
const entry = composer.entries.get(tower.id),
  visual = entry.visual,
  geometry = [...entry.originals.keys()][0].geometry;
tower.position = [14, 2, 9];
tower.rotation = [0, 45, 0];
composer.sync([tower, label, glb]);
assert.equal(entry.visual, visual);
assert.equal([...entry.originals.keys()][0].geometry, geometry);
assert.deepEqual(composer.transform(tower.id).position, [14, 2, 9]);
assert(Math.abs(composer.transform(tower.id).rotation[1] - 45) < 0.001);
for (const mat of materialPresets) {
  tower.material = { preset: mat.id, ...mat };
  composer.sync([tower, label, glb]);
  assert.equal(entry.visual, visual);
  for (const [mesh, original] of entry.originals)
    assert.equal(mesh.material, mat.id === 'original' ? original : entry.override);
}
const gb = composer.entries.get(glb.id);
for (let i = 0; i < 200; i++) composer.update(0, 0, false);
assert(
  new THREE.Box3().setFromObject(gb.anchor).getSize(new THREE.Vector3()).length() < 15,
  'normalized GLB size must survive updates'
);
// Measure rendered dimensions, including the GLB normalization group. Config-only
// checks would miss a per-frame animation update that resets the model's scale.
tower.rotation = [0, 0, 0];
glb.animation.clips = false;
composer.sync([tower, label, glb]);
composer.update(0, 0, false);
const sizeOf = (anchor) => {
  anchor.updateWorldMatrix(true, true);
  return new THREE.Box3().setFromObject(anchor).getSize(new THREE.Vector3()).toArray();
};
const towerSize = sizeOf(entry.anchor),
  glbSize = sizeOf(gb.anchor),
  baseSize = sizeOf(base),
  labelTransform = composer.transform(label.id),
  loadCount = statuses.length;
const meshGeometry = new Map(
    [...entry.originals.keys(), ...gb.originals.keys()].map((mesh) => [mesh, mesh.geometry])
  ),
  glbVisual = gb.visual,
  fitScale = gb.visual.children[0].scale.toArray();
assert(
  [...towerSize, ...glbSize].every((value) => value > 0),
  'test models must have measurable three-dimensional bounds'
);
tower.scale = [0.5, 2, 1.25];
composer.sync([tower, label, glb]);
nearVector(
  sizeOf(entry.anchor),
  towerSize.map((value, i) => value * tower.scale[i]),
  'prefab non-uniform scale changes actual bounds'
);
nearVector(sizeOf(gb.anchor), glbSize, 'scaling a prefab must leave the GLB unchanged');
assert.deepEqual(composer.transform(tower.id).scale, tower.scale);
const scaledTowerSize = sizeOf(entry.anchor);
glb.scale = [2, 0.75, 1.5];
composer.sync([tower, label, glb]);
nearVector(
  sizeOf(gb.anchor),
  glbSize.map((value, i) => value * glb.scale[i]),
  'GLB non-uniform scale composes with its normalized fit'
);
nearVector(sizeOf(entry.anchor), scaledTowerSize, 'scaling a GLB must leave the prefab unchanged');
for (const playing of [false, true])
  for (let i = 0; i < 100; i++) composer.update(i / 30, 1 / 30, playing);
nearVector(
  sizeOf(entry.anchor),
  scaledTowerSize,
  'playing and paused updates preserve prefab scale'
);
nearVector(
  sizeOf(gb.anchor),
  glbSize.map((value, i) => value * glb.scale[i]),
  'playing and paused updates preserve GLB scale'
);
// Object pulse and imported clips use child wrappers, never the user transform.
tower.animation.type = 'pulse';
glb.animation.type = 'pulse';
glb.animation.clips = true;
composer.sync([tower, label, glb]);
for (let i = 0; i < 100; i++) {
  composer.update(i / 30, 1 / 30, true);
  assert.deepEqual(composer.transform(tower.id).scale, tower.scale);
  assert.deepEqual(composer.transform(glb.id).scale, glb.scale);
}
nearVector(
  gb.visual.children[0].scale.toArray(),
  fitScale,
  'GLB fit scale survives object and imported animations'
);
tower.animation.type = 'none';
glb.animation.type = 'none';
composer.sync([tower, label, glb]);
composer.update(0, 0, false);
assert.equal(entry.visual, visual);
assert.equal(gb.visual, glbVisual);
for (const [mesh, originalGeometry] of meshGeometry)
  assert.equal(mesh.geometry, originalGeometry, 'scaling must reuse loaded mesh geometry');
assert.equal(statuses.length, loadCount, 'scaling must not reload models');
assert.deepEqual(
  composer.transform(label.id),
  labelTransform,
  'scaling must not change another object'
);
nearVector(sizeOf(base), baseSize, 'scaling must not change the original scene');
const poi = composer.labels().find((p) => p.objectId === label.id);
assert.equal(poi.rows[0].value, '27.5');
assert.equal(poi.name, '设备状态');
assert.equal(poi.world, true);
label.visible = false;
composer.sync([tower, label, glb]);
assert(!composer.labels().some((p) => p.objectId === label.id));
const before = composer.transform(tower.id);
composer.update(6, 0, false);
assert.deepEqual(composer.transform(tower.id), before);
const copy = cloneSceneObject(tower);
assert.notEqual(copy.id, tower.id);
assert.equal(copy.position[0], tower.position[0] + 2);
composer.sync([tower, glb]);
assert(!composer.entries.has(label.id));
assert.equal(scene.children.includes(base), true);
node.props.sceneObjects = [tower, glb];
project.assets.push({ id: 'custom-glb', name: 'equipment.glb', type: 'model', url: '' });
node.props.sceneObjects[1].assetId = 'custom-glb';
const roundTrip = validateProject(projectForExport(project));
assert.equal(
  roundTrip.nodes.find((n) => n.id === node.id).props.sceneObjects[1].assetId,
  'custom-glb'
);
assert.deepEqual(
  roundTrip.nodes.find((n) => n.id === node.id).props.sceneObjects[0].position,
  tower.position
);
assert.deepEqual(
  roundTrip.nodes.find((n) => n.id === node.id).props.sceneObjects.map((o) => o.scale),
  [tower.scale, glb.scale],
  'project export/import preserves independent GLB and prefab scales'
);
const invalid = normalizeSceneObjects([
  {
    id: 'same',
    position: [NaN, Infinity, -999],
    scale: [0, -2, 100],
    url: 'javascript:alert(1)',
    label: { link: 'javascript:alert(1)' },
  },
  { id: 'same' },
]);
assert.notEqual(invalid[0].id, invalid[1].id);
assert.equal(invalid[0].url, '');
assert.equal(invalid[0].label.link, '');
assert.deepEqual(invalid[0].scale, [0.02, 0.02, 40]);
assert(invalid[0].position.every(Number.isFinite));
assert.equal(normalizeSceneObjects(Array.from({ length: 100 }, () => ({}))).length, 64);
const delayed = new SceneComposer(scene, {
  loadModel: () => new Promise((resolve) => (resolves = resolve)),
});
const stale = makeSceneObject('glb', { url: '/assets/stale.glb' });
delayed.sync([stale]);
delayed.sync([]);
const staleRoot = new THREE.Group();
staleRoot.add(new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial()));
let disposed = false;
staleRoot.children[0].geometry.addEventListener('dispose', () => (disposed = true));
resolves({ scene: staleRoot, animations: [] });
await turn();
assert(disposed);
assert.equal(delayed.entries.size, 0);
delayed.dispose();
composer.dispose();

function createContractFixtureScene() {
  const sceneRoot = new THREE.Group();
  const root = new THREE.Group();
  root.name = 'Fixture_Root';
  sceneRoot.add(root);
  const addPart = (name, pos, size, extra) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(...size),
      new THREE.MeshStandardMaterial({ color: '#9ab0c4', roughness: 0.4, metalness: 0.3 })
    );
    mesh.name = name;
    mesh.position.set(...pos);
    mesh.userData = { ...extra };
    root.add(mesh);
    return mesh;
  };
  addPart('SHELL_TopBody', [0, 0.05, 0], [0.06, 0.02, 0.1], {
    is_shell: true,
    explode_offset: [0, 0.06, 0],
    part_label: '顶盖外壳',
  });
  addPart('SHELL_SideCap', [0.04, 0.02, 0], [0.015, 0.03, 0.08], {
    is_shell: true,
    explode_offset: [0.05, 0, 0],
    part_label: '侧翼壳体',
  });
  addPart('SHELL_Base', [0, -0.02, 0], [0.06, 0.01, 0.1], {
    is_shell: true,
    explode_offset: [0, -0.04, 0],
    part_label: '底壳',
  });
  addPart('PART_Core', [0, 0.01, 0], [0.04, 0.012, 0.07], {
    is_shell: false,
    explode_offset: [0, 0.02, 0],
    part_label: '核心主板',
  });
  addPart('PART_Sensor', [0, 0.0, -0.02], [0.02, 0.01, 0.02], {
    is_shell: false,
    explode_offset: [0, -0.015, -0.03],
    part_label: '光学传感器',
  });
  addPart('SPIN_Wheel', [0, 0.035, 0.03], [0.01, 0.02, 0.02], {
    is_shell: false,
    explode_offset: [0, 0.04, 0],
    spin_axis: 'X',
    spin_speed: 2.4,
    part_label: '测试滚轮',
  });
  return sceneRoot;
}

// Cutaway & Exploded View verification on contract fixture & real GLB under non-identity parent transforms
{
  const inspected = [];
  const cutawayComposer = new SceneComposer(scene, {
    inspect: (id, meta) => inspected.push({ id, meta }),
    loadModel: async (url) => {
      if (url.includes('contract-fixture.glb')) {
        return { scene: createContractFixtureScene(), animations: [] };
      }
      const cleanPath = 'public' + url.replace(/^\/bigscreen/, '');
      const bytes = readFileSync(cleanPath);
      return new GLTFLoader().parseAsync(
        bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
        ''
      );
    },
  });

  // 1. Cutaway schema clamping & backward compatibility
  const clampedCutaway = normalizeSceneObjects([
    {
      kind: 'model',
      url: '/assets/models/contract-fixture.glb',
      cutaway: {
        enabled: true,
        explode: 5,
        shellOpacity: -2,
        autoDistance: 99,
        overrides: {
          'SHELL_TopBody': { isShell: false, partLabel: '上壳测试', explodeOffset: [999, -999, 0.2], spinAxis: 'y', spinSpeed: 50 },
        },
      },
    },
  ])[0];
  assert.equal(clampedCutaway.cutaway.enabled, true);
  assert.equal(clampedCutaway.cutaway.explode, 1);
  assert.equal(clampedCutaway.cutaway.shellOpacity, 0.05);
  assert.equal(clampedCutaway.cutaway.autoDistance, 3);
  assert.equal(clampedCutaway.cutaway.showRuntimeRunning, true);
  assert.equal(clampedCutaway.cutaway.showRuntimeExplode, true);
  assert.equal(clampedCutaway.cutaway.showRuntimeWire, true);
  assert.deepEqual(clampedCutaway.cutaway.overrides.SHELL_TopBody.explodeOffset, [50, -50, 0.2]);
  assert.equal(clampedCutaway.cutaway.overrides.SHELL_TopBody.spinAxis, 'Y');
  assert.equal(clampedCutaway.cutaway.overrides.SHELL_TopBody.spinSpeed, 20);

  const customButtons = normalizeSceneObjects([
    {
      kind: 'model',
      url: '/assets/models/contract-fixture.glb',
      cutaway: {
        enabled: true,
        showRuntimeRunning: false,
        showRuntimeExplode: true,
        showRuntimeWire: false,
      },
    },
  ])[0];
  assert.equal(customButtons.cutaway.showRuntimeRunning, false);
  assert.equal(customButtons.cutaway.showRuntimeExplode, true);
  assert.equal(customButtons.cutaway.showRuntimeWire, false);

  // 2. Blender-contract fixture under non-identity position, rotation, scale, and fitSize
  const fixtureObj = makeSceneObject('glb', {
    name: 'ContractFixtureTest',
    url: '/assets/models/contract-fixture.glb',
    fitSize: 4,
    position: [12, 3, -8],
    rotation: [15, 45, 0],
    scale: [1.5, 1.5, 1.5],
    cutaway: { enabled: true, explode: 1, wire: true, cool: true, running: true },
  });
  cutawayComposer.sync([fixtureObj]);
  await finish(cutawayComposer);

  const fixtureEntry = cutawayComposer.entries.get(fixtureObj.id);
  assert(fixtureEntry?.loaded, 'contract-fixture.glb must load in SceneComposer');
  assert.equal(fixtureEntry.cutawayMeta?.hasContract, true);
  assert.equal(fixtureEntry.cutawayMeta?.counts.shells, 3);
  assert.equal(fixtureEntry.cutawayMeta?.counts.spinners, 1);

  for (let i = 0; i < 60; i++) cutawayComposer.update(i * 0.05, 0.05, true);
  assert(Math.abs(fixtureEntry.cutaway.explosion - 1) < 0.01, 'explosion should settle to 1');

  // Assert blueprint wireframes align pixel-accurately with exploded & scaled internal meshes
  fixtureEntry.anchor.updateMatrixWorld(true);
  fixtureEntry.cutaway.wireGroup.updateMatrixWorld(true);
  const wireGroupWorld = fixtureEntry.cutaway.wireGroup.matrixWorld;
  const computedWorld = new THREE.Matrix4();
  for (const { source, line } of fixtureEntry.cutaway.wireLinks) {
    source.updateMatrixWorld(true);
    computedWorld.multiplyMatrices(wireGroupWorld, line.matrix);
    for (let k = 0; k < 16; k++) {
      assert(
        Math.abs(computedWorld.elements[k] - source.matrixWorld.elements[k]) < 1e-4,
        `wireframe world matrix mismatch on ${source.name} element ${k}`
      );
    }
  }

  // Spin override followed by reset must restore node's exact initial rotation
  const topShellNode = fixtureEntry.cutaway._keyMap.keyToNode.get('Fixture_Root/SHELL_TopBody');
  assert(topShellNode, 'Fixture_Root/SHELL_TopBody node must exist');
  const initialRotY = topShellNode.rotation.y;
  fixtureObj.cutaway.overrides = {
    'Fixture_Root/SHELL_TopBody': { spinAxis: 'Y', spinSpeed: 3.0 },
  };
  cutawayComposer.sync([fixtureObj]);
  for (let i = 0; i < 20; i++) cutawayComposer.update(i * 0.05, 0.05, true);
  assert(
    Math.abs(topShellNode.rotation.y - initialRotY) > 0.5,
    'spin override should rotate SHELL_TopBody when playing=true'
  );
  // Pause (playing=false) stops spin immediately
  const pausedRotY = topShellNode.rotation.y;
  cutawayComposer.update(1.0, 0.05, false);
  assert.equal(topShellNode.rotation.y, pausedRotY, 'playing=false must pause cutaway spin');
  // Removing override (恢复默认) restores initial rotation exactly
  fixtureObj.cutaway.overrides = {};
  cutawayComposer.sync([fixtureObj]);
  assert(
    Math.abs(topShellNode.rotation.y - initialRotY) < 1e-6,
    `resetting spin override must restore initial rotation (got ${topShellNode.rotation.y}, expected ${initialRotY})`
  );

  // Deactivating cutaway must restore all original materials cleanly
  const firstShellMesh = fixtureEntry.cutaway.shellMeshes[0];
  const originalShellMat = fixtureEntry.originals.get(firstShellMesh);
  assert.notEqual(firstShellMesh.material, originalShellMat);
  fixtureObj.cutaway.enabled = false;
  cutawayComposer.sync([fixtureObj]);
  assert.equal(firstShellMesh.material, originalShellMat, 'original material must restore on deactivate');

  // 3. Generic GLB (pump.glb without Blender cutaway extras) with autoExplode
  const pumpObj = makeSceneObject('glb', {
    name: 'GenericPump',
    url: '/assets/models/pump.glb',
    fitSize: 4,
    cutaway: { enabled: true, autoExplode: true, autoDistance: 1.0, explode: 1 },
  });
  cutawayComposer.sync([pumpObj]);
  await finish(cutawayComposer);
  const pumpEntry = cutawayComposer.entries.get(pumpObj.id);
  assert(pumpEntry?.loaded, 'pump.glb must load');
  assert.equal(pumpEntry.cutawayMeta?.hasContract, false);
  assert(pumpEntry.cutaway.exploded.length > 0, 'autoExplode must generate radial offsets for generic GLB');
  for (let i = 0; i < 50; i++) cutawayComposer.update(i * 0.05, 0.05, false);
  assert(
    pumpEntry.cutaway.exploded.some((item) => item.offset.length() > 1e-4),
    'generic GLB autoExplode offsets must be non-zero'
  );

  cutawayComposer.dispose();
}

// Legacy model assetId promotion into editable sceneObjects
{
  const legacyProps = {
    assetId: 'asset-legacy',
    url: '/assets/factory-sample.glb',
    modelScale: 1,
    draco: false,
    camera: [42, 34, 46],
    target: [0, 3, 0],
    poi: [{ id: 'poi-1', name: '运营中心', x: 0, y: 10, z: 0, value: 98.6, unit: '运行指数' }],
    sceneObjects: [],
  };
  const res = promoteLegacyModelAsset(legacyProps, { assetName: 'legacy-mouse.glb' });
  assert.equal(res.migrated, true);
  assert.ok(res.objectId);
  assert.equal(legacyProps.assetId, '');
  assert.equal(legacyProps.url, '');
  assert.deepEqual(legacyProps.poi, []);
  assert.deepEqual(legacyProps.camera, [14, 10, 16]);
  assert.deepEqual(legacyProps.target, [0, 2.5, 0]);
  assert.equal(legacyProps.sceneObjects.length, 1);
  assert.equal(legacyProps.sceneObjects[0].kind, 'model');
  assert.equal(legacyProps.sceneObjects[0].assetId, 'asset-legacy');
  assert.equal(legacyProps.sceneObjects[0].fitSize, 8);

  const dupProps = {
    assetId: 'asset-legacy',
    url: '/assets/factory-sample.glb',
    sceneObjects: [makeSceneObject('glb', { name: 'existing', assetId: 'asset-legacy' })],
  };
  const resDup = promoteLegacyModelAsset(dupProps);
  assert.equal(resDup.migrated, true);
  assert.equal(dupProps.sceneObjects.length, 1);
  assert.equal(dupProps.assetId, '');
  assert.equal(dupProps.url, '');

  const builtinProps = {
    assetId: '',
    url: '/assets/factory-sample.glb',
    sceneObjects: [],
  };
  const resBuiltin = promoteLegacyModelAsset(builtinProps);
  assert.equal(resBuiltin.migrated, false);
  assert.equal(builtinProps.url, '/assets/factory-sample.glb');
}

assert.equal(scene.children.includes(base), true);
disposeObject(base);
console.log(
  `Scene editor: ${scenePresets.length} batched prefabs, ${materialPresets.length} materials, same-scene GLB composition, proportional and independent scaling with rendered bounds, animation isolation, annotations, project round-trip, normalization, stale-load disposal, and generic/contract cutaway explosion & wireframe sync passed.`
);
