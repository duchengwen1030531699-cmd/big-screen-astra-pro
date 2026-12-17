/**
 * Generic Three.js controller for industrial cutaway shells, exploded views,
 * CAD blueprint wireframes, rotating parts, and click-through inspection.
 *
 * Supports both:
 * 1. Blender-authored GLBs carrying glTF `extras` (`is_shell`, `explode_offset`, `spin_axis`, ...).
 * 2. Arbitrary multi-part GLBs configured interactively via Scene Studio (`autoExplode` + per-node overrides).
 */

import * as THREE from 'three';

const SHELL_PREFIX = 'SHELL_';
const PART_PREFIX = 'PART_';
const SPIN_PREFIX = 'SPIN_';

/**
 * Create a lightweight procedural studio environment map using a 2D Canvas + PMREMGenerator.
 * Gives metallic internal parts realistic reflections with zero external HDR downloads.
 */
export function createStudioEnvironment(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#b8c9e5');
  grad.addColorStop(0.28, '#3d526b');
  grad.addColorStop(0.48, '#1c293c');
  grad.addColorStop(0.7, '#17212e');
  grad.addColorStop(1.0, '#263746');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Soft overhead studio lightboxes
  ctx.fillStyle = '#dce7ef';
  ctx.fillRect(90, 30, 30, 100);
  ctx.fillStyle = '#819cae';
  ctx.fillRect(350, 45, 45, 85);

  const envTex = new THREE.CanvasTexture(canvas);
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromEquirectangular(envTex);
  envTex.dispose();
  pmrem.dispose();
  return envTarget;
}

/**
 * Create the X-Ray transparent cutaway shell ShaderMaterial:
 * - Double-sided Fresnel rim highlight: abs(dot(N, V))
 * - Screen-space anti-aliased engineering grid via fwidth()
 * - Directional studio reflection stripe
 * - Smooth transition to blueprint wireframe mode (uWire) and cool/thermal tint (uCool)
 */
export function createCutawayShellMaterial(options = {}) {
  const {
    opacity = 0.25,
    gridScale = [22.0, 14.0],
    localGridScale = 3.5,
    useLocalGrid = false,
    fresnelPower = 2.6,
  } = options;

  const uniforms = {
    uTime: { value: 0 },
    uOpacity: { value: opacity },
    uWire: { value: 0 },
    uCool: { value: 0 },
    uUseLocalGrid: { value: useLocalGrid ? 1 : 0 },
    uGridScale: { value: new THREE.Vector2(gridScale[0], gridScale[1]) },
    uLocalGridScale: { value: localGridScale },
    uFresnelPower: { value: fresnelPower },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    extensions: { derivatives: true },
    vertexShader: /* glsl */ `
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vP;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vP = position;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      uniform float uWire;
      uniform float uCool;
      uniform float uUseLocalGrid;
      uniform vec2 uGridScale;
      uniform float uLocalGridScale;
      uniform float uFresnelPower;

      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vP;
      varying vec2 vUv;

      float gridLine(vec2 q) {
        vec2 d = abs(fract(q + 0.5) - 0.5) / max(fwidth(q), vec2(0.0001));
        return 1.0 - smoothstep(0.0, 0.65, min(d.x, d.y));
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(vV);

        // abs() ensures backfaces on DoubleSide meshes still produce bright grazing rims
        float fresnel = pow(1.0 - abs(dot(N, V)), uFresnelPower);

        float uvGrid = gridLine(vUv * uGridScale);
        float localGrid = max(
          gridLine(vP.xz * uLocalGridScale),
          gridLine(vP.xy * uLocalGridScale) * 0.65
        );
        float grid = mix(uvGrid, localGrid, uUseLocalGrid);

        // Directional top-front highlight stripe
        float stripe = pow(max(0.0, dot(N, normalize(vec3(-0.2, 0.9, 0.4)))), 14.0);

        vec3 tint = mix(vec3(0.47, 0.57, 0.68), vec3(0.09, 0.58, 0.70), uCool);
        vec3 color = tint * 0.48
                   + vec3(0.79, 0.90, 1.00) * fresnel * 0.90
                   + vec3(0.54, 0.66, 0.77) * grid * 0.28
                   + stripe * 0.32;

        float alpha = uOpacity + fresnel * 0.43 + grid * 0.09 + stripe * 0.12;

        // Wireframe / CAD blueprint blend
        float wireAlpha = grid * 0.40 + fresnel * 0.35;
        color = mix(color, vec3(0.20, 0.75, 0.86) * (grid + fresnel), uWire);
        alpha = mix(alpha, wireAlpha, uWire);

        gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
      }
    `,
  });
}

function buildNodeKeyMap(rootObject) {
  const keyToNode = new Map();
  const nodeToKey = new Map();

  function walk(obj, prefix) {
    const counts = new Map();
    for (const child of obj.children) {
      if (child.userData?._cutawayGenerated) continue;
      const rawName = (child.name || (child.isMesh ? 'Mesh' : 'Node')).replace(/[|/]/g, '_');
      const idx = counts.get(rawName) || 0;
      counts.set(rawName, idx + 1);
      const seg = idx === 0 ? rawName : `${rawName}#${idx}`;
      const key = prefix ? `${prefix}/${seg}` : seg;
      keyToNode.set(key, child);
      nodeToKey.set(child, key);
      walk(child, key);
    }
  }

  walk(rootObject, '');
  return { keyToNode, nodeToKey };
}

function hasAnyMeshDescendant(obj) {
  let found = false;
  obj.traverse((child) => {
    if (!found && child.isMesh && !child.userData?._cutawayGenerated) found = true;
  });
  return found;
}

function hasUVAttribute(obj) {
  let hasUv = true;
  obj.traverse((child) => {
    if (child.isMesh && !child.userData?._cutawayGenerated && !child.geometry?.attributes?.uv) {
      hasUv = false;
    }
  });
  return hasUv;
}

function isContractShell(obj) {
  return Boolean(obj.userData?.is_shell) || (obj.name || '').startsWith(SHELL_PREFIX);
}

function isContractNode(obj) {
  const name = obj.name || '';
  return (
    isContractShell(obj) ||
    name.startsWith(PART_PREFIX) ||
    name.startsWith(SPIN_PREFIX) ||
    Array.isArray(obj.userData?.explode_offset) ||
    Boolean(obj.userData?.spin_axis)
  );
}

/**
 * Inspect a loaded GLB `gltf.scene` and extract cutaway metadata + configurable assembly nodes.
 * Works both for Blender-prepared contract GLBs and arbitrary multi-part GLBs.
 */
export function inspectCutawayAsset(rootObject) {
  if (!rootObject) {
    return {
      hasContract: false,
      boundsRadius: 1,
      counts: { shells: 0, parts: 0, spinners: 0, meshes: 0 },
      nodes: [],
    };
  }

  rootObject.updateMatrixWorld(true);
  const { nodeToKey } = buildNodeKeyMap(rootObject);

  const rootInvWorld = new THREE.Matrix4().copy(rootObject.matrixWorld).invert();
  const rootBox = new THREE.Box3();
  let meshCount = 0;
  let contractDetected = false;

  rootObject.traverse((obj) => {
    if (obj === rootObject || obj.userData?._cutawayGenerated) return;
    if (isContractNode(obj)) contractDetected = true;
    if (obj.isMesh && obj.geometry) {
      meshCount++;
      obj.geometry.computeBoundingBox();
      if (obj.geometry.boundingBox) {
        const b = obj.geometry.boundingBox.clone();
        b.applyMatrix4(obj.matrixWorld).applyMatrix4(rootInvWorld);
        rootBox.union(b);
      }
    }
  });

  const rootCenter = rootBox.isEmpty() ? new THREE.Vector3() : rootBox.getCenter(new THREE.Vector3());
  const rootSize = rootBox.isEmpty() ? new THREE.Vector3(1, 1, 1) : rootBox.getSize(new THREE.Vector3());
  const boundsRadius = Math.max(0.02, rootSize.length() * 0.5);

  // Pick candidate assembly nodes:
  // - If contract exists: prefer every contract node (SHELL_*, PART_*, SPIN_*, explode_offset, spin_axis).
  // - Otherwise (generic GLB): collect top-level meaningful assemblies, or expand into meshes if flat/single-root.
  const candidates = [];
  if (contractDetected) {
    rootObject.traverse((obj) => {
      if (obj === rootObject || obj.userData?._cutawayGenerated) return;
      if (isContractNode(obj) && hasAnyMeshDescendant(obj)) {
        candidates.push(obj);
      }
    });
  } else {
    const direct = rootObject.children.filter(
      (c) => !c.userData?._cutawayGenerated && hasAnyMeshDescendant(c)
    );
    if (direct.length > 1) {
      candidates.push(...direct);
    } else if (direct.length === 1 && direct[0].children.length > 0 && !direct[0].isMesh) {
      const grand = direct[0].children.filter(
        (c) => !c.userData?._cutawayGenerated && hasAnyMeshDescendant(c)
      );
      candidates.push(...(grand.length > 1 ? grand : direct));
    } else {
      rootObject.traverse((obj) => {
        if (obj !== rootObject && obj.isMesh && !obj.userData?._cutawayGenerated) {
          candidates.push(obj);
        }
      });
    }
  }

  let shells = 0;
  let parts = 0;
  let spinners = 0;
  const nodes = candidates.slice(0, 64).map((obj) => {
    const key = nodeToKey.get(obj) || obj.name || 'Node';
    const isShell = isContractShell(obj);
    const spinAxis = obj.userData?.spin_axis ? String(obj.userData.spin_axis).toUpperCase() : '';
    const spinSpeed = Number(obj.userData?.spin_speed) || 0;
    const rawOffset = Array.isArray(obj.userData?.explode_offset)
      ? obj.userData.explode_offset.map((n) => Number(n) || 0)
      : [0, 0, 0];

    if (isShell) shells++;
    if (spinAxis) spinners++;
    if (rawOffset.some((v) => Math.abs(v) > 1e-6) || (obj.name || '').startsWith(PART_PREFIX)) {
      parts++;
    }

    // Compute local bounding box center relative to rootObject for automatic radial explosion
    const nodeBox = new THREE.Box3();
    obj.traverse((child) => {
      if (child.isMesh && child.geometry && !child.userData?._cutawayGenerated) {
        child.geometry.computeBoundingBox();
        if (child.geometry.boundingBox) {
          const b = child.geometry.boundingBox.clone();
          b.applyMatrix4(child.matrixWorld).applyMatrix4(rootInvWorld);
          nodeBox.union(b);
        }
      }
    });
    const nodeCenter = nodeBox.isEmpty()
      ? new THREE.Vector3()
      : nodeBox.getCenter(new THREE.Vector3());
    const delta = nodeCenter.sub(rootCenter);
    if (delta.length() < boundsRadius * 0.04) {
      delta.set(0, 1, 0);
    } else {
      delta.normalize();
    }

    return {
      key,
      name: obj.name || key.split('/').pop() || 'Part',
      isMesh: Boolean(obj.isMesh),
      hasUV: hasUVAttribute(obj),
      defaultIsShell: isShell,
      defaultPartId: obj.userData?.part_id || obj.userData?.part || obj.name || key,
      defaultPartLabel: obj.userData?.part_label || obj.name || key.split('/').pop() || 'Part',
      defaultExplodeOffset: rawOffset,
      defaultSpinAxis: ['X', 'Y', 'Z'].includes(spinAxis) ? spinAxis : '',
      defaultSpinSpeed: spinSpeed,
      autoRadialDir: [
        Number(delta.x.toFixed(4)),
        Number(delta.y.toFixed(4)),
        Number(delta.z.toFixed(4)),
      ],
    };
  });

  return {
    hasContract: contractDetected,
    boundsRadius: Number(boundsRadius.toFixed(5)),
    counts: {
      shells,
      parts,
      spinners,
      meshes: meshCount,
    },
    nodes,
  };
}

/**
 * Generic controller driving cutaway shells, exploded animation, blueprint wireframes,
 * rotating parts, and click-through selection on any GLB asset.
 */
export class IndustrialCutawayController {
  constructor(rootObject, options = {}) {
    this.root = rootObject;
    this.options = {
      creaseAngle: 28,
      shellOutlineOpacity: 0.48,
      wireOpacity: 0.48,
      wireColor: 0x67d3df,
      explodeDamping: 3.5,
      useLocalGrid: false,
      autoInit: true,
      onPartSelect: null,
      ...options,
    };

    this.active = false;
    this.shellMeshes = [];
    this.shellMaterials = [];
    this.partMeshes = [];
    this.exploded = [];
    this.spinners = [];
    this.wireLinks = [];
    this.internalOpaqueMeshes = [];
    this._shellOutlines = [];

    this._originals = new Map();
    this._basePositions = new Map();
    this._baseRotations = new Map();
    this._overrideLabels = new Map();
    this._externalOverrides = new Map();

    this.meta = inspectCutawayAsset(this.root);
    this._keyMap = buildNodeKeyMap(this.root);

    this.wireGroup = new THREE.Group();
    this.wireGroup.name = '__CutawayWireGroup';
    this.wireGroup.userData._cutawayGenerated = true;
    this.wireGroup.visible = false;
    this.root.add(this.wireGroup);

    this.explodeTarget = 0;
    this.explosion = 0;
    this.wireEnabled = false;
    this.coolEnabled = false;
    this.running = true;
    this.clock = 0;
    this._structureKey = '';

    this._raycaster = new THREE.Raycaster();
    this._pointer = new THREE.Vector2();
    this._invWireWorld = new THREE.Matrix4();
    this._wireMaterial = new THREE.LineBasicMaterial({
      color: this.options.wireColor,
      transparent: true,
      opacity: this.options.wireOpacity,
      depthWrite: false,
    });
    this._shellOutlineMaterial = new THREE.LineBasicMaterial({
      color: 0xcbe6ee,
      transparent: true,
      opacity: this.options.shellOutlineOpacity,
      depthWrite: false,
    });

    this._snapshotOriginals();

    if (this.options.autoInit !== false) {
      this._rebuildScene({});
      this.active = true;
    }
  }

  _snapshotOriginals() {
    this.root.traverse((obj) => {
      if (obj.userData?._cutawayGenerated) return;
      this._basePositions.set(obj, obj.position.clone());
      this._baseRotations.set(obj, obj.rotation.clone());
      if (obj.isMesh) {
        this._originals.set(obj, obj.material);
      }
    });
  }

  _clearGenerated() {
    for (const outline of this._shellOutlines) {
      outline.removeFromParent();
      outline.geometry?.dispose();
    }
    this._shellOutlines = [];

    for (const { line } of this.wireLinks) {
      line.removeFromParent();
      line.geometry?.dispose();
    }
    this.wireLinks = [];

    for (const mat of this.shellMaterials) {
      mat.dispose();
    }
    this.shellMaterials = [];

    for (const [mesh, originalMat] of this._originals) {
      mesh.material = this._externalOverrides.get(mesh) || originalMat;
      mesh.renderOrder = 0;
      mesh.visible = true;
      if (mesh.userData) delete mesh.userData._cutawayShell;
    }

    this.shellMeshes = [];
    this.partMeshes = [];
    this.exploded = [];
    this.spinners = [];
    this.internalOpaqueMeshes = [];
    this._overrideLabels.clear();
  }

  /**
   * Allows SceneComposer material overrides to apply to internal meshes without clobbering X-Ray shells.
   */
  setExternalMaterialOverride(mesh, materialOrNull) {
    if (materialOrNull) {
      this._externalOverrides.set(mesh, materialOrNull);
      if (!mesh.userData?._cutawayShell) {
        mesh.material = materialOrNull;
      }
    } else {
      this._externalOverrides.delete(mesh);
      if (!mesh.userData?._cutawayShell && this._originals.has(mesh)) {
        mesh.material = this._originals.get(mesh);
      }
    }
  }

  _rebuildScene(config = {}) {
    const prevSpinners = new Map(
      this.spinners.map((s) => [s.object, { axis: s.axis, speed: s.speed }])
    );
    this._clearGenerated();

    // Reset positions before reading base offsets so explosion state stays clean across rebuilds
    for (const [obj, basePos] of this._basePositions) {
      obj.position.copy(basePos);
    }

    this.root.updateMatrixWorld(true);
    this.wireGroup.updateMatrixWorld(true);
    this._invWireWorld.copy(this.wireGroup.matrixWorld).invert();

    const overrides = config.overrides || {};
    const useLocalGrid =
      config.useLocalGrid !== undefined
        ? Boolean(config.useLocalGrid)
        : Boolean(this.options.useLocalGrid);
    const autoExplode = Boolean(config.autoExplode);
    const autoDistance = Number.isFinite(Number(config.autoDistance))
      ? Number(config.autoDistance)
      : 0.8;
    const shellOpacityOverride = Number.isFinite(Number(config.shellOpacity))
      ? Number(config.shellOpacity)
      : null;

    const metaByKey = new Map(this.meta.nodes.map((n) => [n.key, n]));
    const shellOverrideByObj = new Map();
    const registeredExplode = new Set();

    // 1. Register shell flags, label overrides, spin overrides, and explicit/auto explode offsets
    for (const [key, nodeMeta] of metaByKey) {
      const obj = this._keyMap.keyToNode.get(key);
      if (!obj) continue;
      const ov = overrides[key] || {};

      const isShell = ov.isShell !== undefined ? Boolean(ov.isShell) : nodeMeta.defaultIsShell;
      shellOverrideByObj.set(obj, isShell);

      if (ov.partLabel) {
        this._overrideLabels.set(obj, ov.partLabel);
      }

      let offsetArr = null;
      if (Array.isArray(ov.explodeOffset) && ov.explodeOffset.length === 3) {
        offsetArr = ov.explodeOffset;
      } else if (
        autoExplode &&
        !this.meta.hasContract &&
        nodeMeta.defaultExplodeOffset.every((v) => Math.abs(v) < 1e-6)
      ) {
        const dist = this.meta.boundsRadius * autoDistance;
        offsetArr = nodeMeta.autoRadialDir.map((d) => d * dist);
      } else if (
        nodeMeta.defaultExplodeOffset.some((v) => Math.abs(v) > 1e-6) ||
        autoExplode
      ) {
        if (
          autoExplode &&
          nodeMeta.defaultExplodeOffset.every((v) => Math.abs(v) < 1e-6)
        ) {
          const dist = this.meta.boundsRadius * autoDistance;
          offsetArr = nodeMeta.autoRadialDir.map((d) => d * dist);
        } else {
          offsetArr = nodeMeta.defaultExplodeOffset;
        }
      }

      if (offsetArr && !registeredExplode.has(obj)) {
        registeredExplode.add(obj);
        this.exploded.push({
          object: obj,
          base: (this._basePositions.get(obj) || obj.position).clone(),
          offset: new THREE.Vector3(
            Number(offsetArr[0]) || 0,
            Number(offsetArr[1]) || 0,
            Number(offsetArr[2]) || 0
          ),
        });
      }

      const spinAxis = ov.spinAxis !== undefined ? ov.spinAxis : nodeMeta.defaultSpinAxis;
      const spinSpeed =
        ov.spinSpeed !== undefined ? Number(ov.spinSpeed) : nodeMeta.defaultSpinSpeed;
      if (spinAxis && ['X', 'Y', 'Z'].includes(String(spinAxis).toUpperCase())) {
        this.spinners.push({
          object: obj,
          axis: String(spinAxis).toUpperCase(),
          speed: Number.isFinite(spinSpeed) ? spinSpeed : 0.6,
        });
      }
    }

    // Also inspect any remaining contract nodes not capped by meta.nodes
    this.root.traverse((obj) => {
      if (obj === this.wireGroup || obj.userData?._cutawayGenerated) return;
      const key = this._keyMap.nodeToKey.get(obj);
      const ov = key ? overrides[key] : null;

      if (!shellOverrideByObj.has(obj)) {
        const isShell = ov?.isShell !== undefined ? Boolean(ov.isShell) : isContractShell(obj);
        if (isShell) shellOverrideByObj.set(obj, true);
      }

      const rawOffset = ov?.explodeOffset || obj.userData?.explode_offset;
      if (Array.isArray(rawOffset) && rawOffset.length === 3 && !registeredExplode.has(obj)) {
        registeredExplode.add(obj);
        this.exploded.push({
          object: obj,
          base: (this._basePositions.get(obj) || obj.position).clone(),
          offset: new THREE.Vector3(
            Number(rawOffset[0]) || 0,
            Number(rawOffset[1]) || 0,
            Number(rawOffset[2]) || 0
          ),
        });
      }
    });

    // Restore initial rotation for any node whose spin was removed, reset to default, or changed axis/speed
    const nextSpinners = new Map(
      this.spinners.map((s) => [s.object, { axis: s.axis, speed: s.speed }])
    );
    for (const [obj, baseRot] of this._baseRotations) {
      const prev = prevSpinners.get(obj);
      const next = nextSpinners.get(obj);
      if (!next) {
        if (prev || !obj.rotation.equals(baseRot)) {
          obj.rotation.copy(baseRot);
        }
      } else if (prev && (prev.axis !== next.axis || prev.speed !== next.speed)) {
        obj.rotation.copy(baseRot);
      }
    }
    this.root.updateMatrixWorld(true);
    this.wireGroup.updateMatrixWorld(true);
    this._invWireWorld.copy(this.wireGroup.matrixWorld).invert();

    // 2. Configure meshes (shell shader vs opaque internal part + local-space blueprint wireframes)
    this.root.traverse((obj) => {
      if (obj === this.wireGroup || obj.userData?._cutawayGenerated) return;
      if (!obj.isMesh) return;

      const shellOwner = this._findAncestorFlag(obj, (n) => shellOverrideByObj.get(n) === true);
      if (shellOwner) {
        const opacity =
          shellOpacityOverride ??
          Number(shellOwner.userData?.shell_opacity ?? obj.userData?.shell_opacity ?? 0.25);
        const renderOrder = Number(
          shellOwner.userData?.render_order ?? obj.userData?.render_order ?? 4
        );
        const meshHasUv = Boolean(obj.geometry?.attributes?.uv);
        const mat = createCutawayShellMaterial({
          opacity,
          useLocalGrid: useLocalGrid || !meshHasUv,
        });
        obj.material = mat;
        obj.renderOrder = renderOrder;
        obj.userData._cutawayShell = true;
        this.shellMeshes.push(obj);
        this.shellMaterials.push(mat);

        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(obj.geometry, this.options.creaseAngle),
          this._shellOutlineMaterial
        );
        edges.userData._cutawayGenerated = true;
        edges.raycast = () => {};
        obj.add(edges);
        this._shellOutlines.push(edges);
        return;
      }

      // Internal mesh: track for raycasting and blueprint wireframe sync
      this.partMeshes.push(obj);
      this.internalOpaqueMeshes.push(obj);
      obj.material = this._externalOverrides.get(obj) || this._originals.get(obj) || obj.material;

      const wireLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(obj.geometry, this.options.creaseAngle),
        this._wireMaterial
      );
      wireLine.userData._cutawayGenerated = true;
      wireLine.matrixAutoUpdate = false;
      wireLine.matrix.multiplyMatrices(this._invWireWorld, obj.matrixWorld);
      wireLine.raycast = () => {};
      this.wireGroup.add(wireLine);
      this.wireLinks.push({ source: obj, line: wireLine });
    });

    // Re-apply current explosion offset immediately so structural edits don't jump visually
    for (const { object, base, offset } of this.exploded) {
      object.position.copy(base).addScaledVector(offset, this.explosion);
    }
    this._syncWireframes();
  }

  _findAncestorFlag(obj, predicate) {
    let cur = obj;
    while (cur && cur !== this.root.parent) {
      if (predicate(cur)) return cur;
      cur = cur.parent;
    }
    return null;
  }

  _resolvePartInfo(obj) {
    let cur = obj;
    while (cur && cur !== this.root.parent) {
      const key = this._keyMap.nodeToKey.get(cur) || '';
      const overrideLabel = this._overrideLabels.get(cur);
      if (overrideLabel || cur.userData?.part_id || cur.userData?.part || isContractNode(cur)) {
        return {
          id: cur.userData?.part_id || cur.userData?.part || cur.name || key || 'part',
          label: overrideLabel || cur.userData?.part_label || cur.name || key || 'Part',
          key,
          object: cur,
        };
      }
      cur = cur.parent;
    }
    const fallbackKey = this._keyMap.nodeToKey.get(obj) || '';
    return {
      id: obj.name || fallbackKey || 'part',
      label: this._overrideLabels.get(obj) || obj.name || fallbackKey || 'Part',
      key: fallbackKey,
      object: obj,
    };
  }

  /**
   * Apply declarative cutaway configuration from SceneComposer / SceneEditor.
   */
  applyConfig(config = {}) {
    const structureKey = JSON.stringify({
      useLocalGrid: Boolean(config.useLocalGrid),
      autoExplode: Boolean(config.autoExplode),
      autoDistance: Number(config.autoDistance ?? 0.8),
      overrides: config.overrides || {},
    });

    if (!this.active || structureKey !== this._structureKey) {
      this._structureKey = structureKey;
      this._rebuildScene(config);
      this.active = true;
    }

    this.setExplode(Number(config.explode ?? 0));
    this.setWire(Boolean(config.wire));
    this.setCool(Boolean(config.cool));
    if (config.shellOpacity !== undefined) {
      this.setShellOpacity(Number(config.shellOpacity));
    }
    this.setRunning(config.running !== false);
  }

  /**
   * Deactivate cutaway presentation and restore all original materials & transforms cleanly.
   */
  deactivate() {
    if (!this.active) return;
    this.active = false;
    this._structureKey = '';
    this.explodeTarget = 0;
    this.explosion = 0;
    this.wireEnabled = false;
    this.coolEnabled = false;
    this.wireGroup.visible = false;
    this._clearGenerated();
    for (const [obj, basePos] of this._basePositions) {
      obj.position.copy(basePos);
    }
    for (const [obj, baseRot] of this._baseRotations) {
      obj.rotation.copy(baseRot);
    }
  }

  isSettling() {
    return this.active && Math.abs(this.explosion - this.explodeTarget) > 0.0008;
  }

  hasActiveSpinners() {
    return this.active && this.running && this.spinners.length > 0;
  }

  setExplode(target) {
    this.explodeTarget =
      typeof target === 'boolean' ? (target ? 1 : 0) : THREE.MathUtils.clamp(target, 0, 1);
  }

  setWire(enabled) {
    this.wireEnabled = Boolean(enabled);
    this.wireGroup.visible = this.wireEnabled;
    for (const mat of this.shellMaterials) {
      mat.uniforms.uWire.value = this.wireEnabled ? 1 : 0;
    }
    for (const mesh of this.internalOpaqueMeshes) {
      mesh.visible = !this.wireEnabled;
    }
    if (this.wireEnabled) {
      this._syncWireframes();
    }
  }

  setCool(enabled) {
    this.coolEnabled = Boolean(enabled);
    for (const mat of this.shellMaterials) {
      mat.uniforms.uCool.value = this.coolEnabled ? 1 : 0;
    }
  }

  setShellOpacity(opacity) {
    const val = THREE.MathUtils.clamp(Number(opacity), 0.02, 0.95);
    for (const mat of this.shellMaterials) {
      mat.uniforms.uOpacity.value = val;
    }
  }

  setRunning(enabled) {
    this.running = Boolean(enabled);
  }

  _syncWireframes() {
    if (!this.wireLinks.length) return;
    this.wireGroup.updateWorldMatrix(true, false);
    this._invWireWorld.copy(this.wireGroup.matrixWorld).invert();
    for (const { source, line } of this.wireLinks) {
      source.updateWorldMatrix(true, false);
      line.matrix.multiplyMatrices(this._invWireWorld, source.matrixWorld);
    }
  }

  update(dt, { allowSpin = true } = {}) {
    if (!this.active) return;
    const clampedDt = Math.min(Math.max(dt || 0, 0), 0.05);
    this.clock += clampedDt;

    for (const mat of this.shellMaterials) {
      mat.uniforms.uTime.value = this.clock;
    }

    if (this.running && allowSpin) {
      for (const { object, axis, speed } of this.spinners) {
        if (axis === 'X') object.rotation.x += clampedDt * speed;
        else if (axis === 'Y') object.rotation.y += clampedDt * speed;
        else if (axis === 'Z') object.rotation.z += clampedDt * speed;
      }
    }

    if (Math.abs(this.explosion - this.explodeTarget) <= 0.0005) {
      this.explosion = this.explodeTarget;
    } else {
      this.explosion = THREE.MathUtils.damp(
        this.explosion,
        this.explodeTarget,
        this.options.explodeDamping,
        clampedDt || 0.016
      );
    }

    for (const { object, base, offset } of this.exploded) {
      object.position.copy(base).addScaledVector(offset, this.explosion);
    }

    if (this.wireEnabled) {
      this._syncWireframes();
    }
  }

  /**
   * Click-through picking: intersects internal parts directly through transparent shells.
   */
  pick(clientX, clientY, camera, domElement) {
    if (!this.active || !this.partMeshes.length) return null;
    const rect = domElement.getBoundingClientRect();
    this._pointer.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this._raycaster.setFromCamera(this._pointer, camera);
    const hits = this._raycaster
      .intersectObjects(this.partMeshes, false)
      .filter((hit) => !hit.object.userData?._cutawayShell);

    if (!hits.length) return null;
    const hit = hits[0];
    const info = this._resolvePartInfo(hit.object);
    const explodedEntry = this.exploded.find((e) => e.object === info.object);
    const explodeOffset = explodedEntry
      ? explodedEntry.offset.toArray()
      : Array.isArray(info.object?.userData?.explode_offset)
        ? info.object.userData.explode_offset
        : [0, 0, 0];
    const result = {
      ...info,
      nodeName: info.object?.name || info.id,
      explodeOffset,
      hitPoint: hit.point.clone(),
      distance: hit.distance,
    };
    this.options.onPartSelect?.(result, hit);
    return result;
  }

  dispose() {
    this.deactivate();
    this._wireMaterial.dispose();
    this._shellOutlineMaterial.dispose();
    this.wireGroup.removeFromParent();
  }
}
