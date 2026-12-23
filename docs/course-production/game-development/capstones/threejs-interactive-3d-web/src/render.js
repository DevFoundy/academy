// three.js view for Tilt Labyrinth. Reads game state; never changes game rules.
import * as THREE from "three";
import { CSS2DRenderer, CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

const TILE = 1;
const MAX_PIXEL_RATIO = 2;

/**
 * Create the renderer and persistent resources. Returns null if WebGL 2 is unavailable.
 * @param {HTMLCanvasElement} canvas
 * @param {HTMLElement} stage
 */
export function createView(canvas, stage) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  } catch (error) {
    console.warn("Tilt Labyrinth: WebGL 2 unavailable", error);
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
  renderer.shadowMap.enabled = true; // default PCFShadowMap (PCFSoftShadowMap is removed in r187)

  const labelRenderer = new CSS2DRenderer();
  Object.assign(labelRenderer.domElement.style, { position: "absolute", inset: "0", pointerEvents: "none" });
  stage.insertBefore(labelRenderer.domElement, canvas.nextSibling);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070a12);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  const cameraBase = new THREE.Vector3(0, 12, 9);
  const lookTarget = new THREE.Vector3();
  const desiredLook = new THREE.Vector3();

  scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x262033, 1.4));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(4, 10, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  // Persistent resources: shared by every level and never disposed on level change.
  const geo = {
    floor: new THREE.BoxGeometry(TILE, 0.2, TILE),
    wall: new THREE.BoxGeometry(TILE, 0.6, TILE),
    gem: new THREE.OctahedronGeometry(0.22),
    goal: new THREE.TorusGeometry(0.32, 0.06, 12, 32),
    marble: new THREE.SphereGeometry(0.3, 32, 16),
  };
  const mat = {
    // White base colours: InstancedMesh multiplies instanceColor into the material colour, so tints live per instance.
    floor: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }),
    wall: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }),
    marble: new THREE.MeshStandardMaterial({ color: 0xe8eefc, roughness: 0.25, metalness: 0.3 }),
    goal: new THREE.MeshStandardMaterial({ color: 0xb04a5a, emissive: 0x3a0c14, roughness: 0.4 }),
  };
  const persistent = new Set([...Object.values(geo), ...Object.values(mat)]);

  const board = new THREE.Group();
  scene.add(board);
  const marble = new THREE.Mesh(geo.marble, mat.marble);
  marble.castShadow = true;
  board.add(marble);

  let levelRoot = null; // level-owned objects live under this group
  let gemMeshes = [];
  let goalMesh = null;
  let goalLabel = null;
  let boardSize = 10;
  let reducedMotion = false;
  const rollAxis = new THREE.Vector3();
  const rollQuat = new THREE.Quaternion();
  const prevMarble = new THREE.Vector3();
  const currMarble = new THREE.Vector3();

  function disposeLevel() {
    if (!levelRoot) return;
    const seen = new Set();
    levelRoot.traverse((obj) => {
      if (obj.isInstancedMesh) obj.dispose(); // frees per-instance buffers
      if (obj.geometry && !persistent.has(obj.geometry) && !seen.has(obj.geometry)) { seen.add(obj.geometry); obj.geometry.dispose(); }
      const list = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
      for (const m of list) {
        if (persistent.has(m) || seen.has(m)) continue;
        seen.add(m);
        for (const v of Object.values(m)) if (v && v.isTexture) v.dispose();
        m.dispose();
      }
    });
    if (goalLabel) { goalLabel.removeFromParent(); goalLabel.element.remove(); goalLabel = null; }
    board.remove(levelRoot);
    levelRoot = null;
    gemMeshes = [];
    goalMesh = null;
  }

  function instanced(geometry, material, cells, y, hue, saturation, lightness) {
    const mesh = new THREE.InstancedMesh(geometry, material, cells.length);
    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    cells.forEach((cell, i) => {
      mesh.setMatrixAt(i, matrix.makeTranslation(cell.x, y, cell.z));
      color.setHSL(hue, saturation, lightness + ((cell.col * 7 + cell.row * 3) % 5) * 0.02); // deterministic variation
      mesh.setColorAt(i, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  /** Build meshes for a parsed level. */
  function buildLevel(level) {
    disposeLevel();
    levelRoot = new THREE.Group();
    levelRoot.name = "level";
    board.add(levelRoot);

    levelRoot.add(instanced(geo.floor, mat.floor, level.floors, -0.1, 0.62, 0.28, 0.32)); // blue-grey floor; holes read as gaps
    levelRoot.add(instanced(geo.wall, mat.wall, level.walls, 0.3, 0.6, 0.1, 0.6)); // lighter stone walls

    gemMeshes = level.gems.map((g, i) => {
      const m = new THREE.Mesh(geo.gem, new THREE.MeshStandardMaterial({ color: 0x4fd1c5, emissive: 0x0b4b46, roughness: 0.3, transparent: true }));
      m.position.set(g.x, 0.45, g.z);
      m.castShadow = true;
      m.userData = { phase: i * 1.3, popAge: -1 };
      levelRoot.add(m);
      return m;
    });

    goalMesh = new THREE.Mesh(geo.goal, mat.goal);
    goalMesh.rotation.x = Math.PI / 2;
    goalMesh.position.set(level.goal.x, 0.08, level.goal.z);
    levelRoot.add(goalMesh);

    const el = document.createElement("div");
    el.className = "world-label";
    goalLabel = new CSS2DObject(el);
    goalLabel.position.set(level.goal.x, 0.9, level.goal.z);
    board.add(goalLabel);

    boardSize = Math.max(level.cols, level.rows) * TILE;
    const half = boardSize * 0.75;
    Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 30 });
    sun.shadow.camera.updateProjectionMatrix();
    cameraBase.set(0, boardSize * 1.05, boardSize * 0.8);
    camera.position.copy(cameraBase);
    lookTarget.set(0, 0, 0);
    camera.lookAt(lookTarget);
  }

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (width === 0 || height === 0) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
    renderer.setSize(width, height, false);
    labelRenderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  /** Copy state into meshes. alpha interpolates between the last two fixed steps. */
  function sync(state, alpha, dt) {
    reducedMotion = state.settings.reducedMotion;
    board.rotation.z = -state.tilt.x; // +x side down when tilt.x > 0
    board.rotation.x = state.tilt.z; // +z side down when tilt.z > 0

    const m = state.marble;
    prevMarble.set(m.px, m.py, m.pz);
    currMarble.set(m.x, m.y, m.z);
    marble.position.lerpVectors(prevMarble, currMarble, alpha);
    const speed = Math.hypot(m.vx, m.vz);
    if (speed > 1e-4 && dt > 0) {
      rollAxis.set(m.vz, 0, -m.vx).normalize(); // perpendicular to motion on the board plane
      rollQuat.setFromAxisAngle(rollAxis, (speed * dt) / 0.3);
      marble.quaternion.premultiply(rollQuat);
    }
    marble.visible = m.y > -2;

    const t = state.elapsed;
    state.gems.forEach((g, i) => {
      const mesh = gemMeshes[i];
      if (!mesh) return;
      if (g.collected) {
        if (mesh.userData.popAge < 0) mesh.userData.popAge = 0;
        mesh.userData.popAge += dt;
        const p = Math.min(mesh.userData.popAge / 0.35, 1);
        mesh.scale.setScalar(reducedMotion ? 1 : 1 + 0.8 * easeOutBack(p));
        mesh.material.opacity = 1 - p;
        mesh.visible = p < 1;
      } else {
        mesh.visible = true;
        mesh.material.opacity = 1;
        mesh.scale.setScalar(1);
        if (!reducedMotion) {
          mesh.rotation.y += 1.4 * dt;
          mesh.position.y = 0.45 + Math.sin(t * 2 + mesh.userData.phase) * 0.06;
        }
      }
    });

    if (goalMesh) {
      mat.goal.color.setHex(state.goalOpen ? 0x4cc38a : 0xb04a5a);
      mat.goal.emissive.setHex(state.goalOpen ? 0x0f5a33 : 0x3a0c14);
    }
    if (goalLabel) {
      const text = state.goalOpen ? "Exit open" : `Exit locked: ${state.gemsTotal - state.gemsCollected} gems left`;
      if (goalLabel.element.textContent !== text) goalLabel.element.textContent = text;
      goalLabel.element.classList.toggle("open", state.goalOpen);
    }

    // Camera: gentle damped follow, or a fixed framing with reduced motion.
    if (reducedMotion) {
      desiredLook.set(0, 0, 0);
      lookTarget.copy(desiredLook);
    } else {
      desiredLook.set(marble.position.x * 0.3, 0, marble.position.z * 0.3);
      lookTarget.x = THREE.MathUtils.damp(lookTarget.x, desiredLook.x, 3, dt);
      lookTarget.z = THREE.MathUtils.damp(lookTarget.z, desiredLook.z, 3, dt);
    }
    camera.position.set(cameraBase.x + lookTarget.x, cameraBase.y, cameraBase.z + lookTarget.z);
    camera.lookAt(lookTarget);
  }

  function render() {
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
  }

  function setShadows(on) {
    sun.castShadow = on;
  }

  return { renderer, scene, camera, board, sun, buildLevel, disposeLevel, sync, render, resize, setShadows };
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

/** Optional debug tools, loaded only with ?debug in the URL. */
export async function attachDebug(view, game, infoEl) {
  const { default: GUI } = await import("three/addons/libs/lil-gui.module.min.js");
  const helpers = new THREE.Group();
  helpers.visible = true;
  view.scene.add(helpers);
  helpers.add(new THREE.AxesHelper(2));
  helpers.add(new THREE.CameraHelper(view.sun.shadow.camera));
  const wallBoxes = new THREE.Group();
  view.board.add(wallBoxes);

  function rebuildBoxes() {
    for (const h of wallBoxes.children) { h.geometry.dispose(); h.material.dispose(); }
    wallBoxes.clear();
    for (const w of game.level().walls) {
      const box = new THREE.Box3(new THREE.Vector3(w.x - 0.5, 0, w.z - 0.5), new THREE.Vector3(w.x + 0.5, 0.6, w.z + 0.5));
      wallBoxes.add(new THREE.Box3Helper(box, 0xff4d6d));
    }
  }
  game.events.on("level", rebuildBoxes);
  rebuildBoxes();

  const gui = new GUI({ title: "Tuning (debug)" });
  gui.add(game.tuning, "maxTilt", 0.05, 0.4, 0.01);
  gui.add(game.tuning, "rollingFriction", 0, 2, 0.05);
  gui.add(game.tuning, "restitution", 0, 1, 0.05);
  gui.add(helpers, "visible").name("helpers");
  gui.add(wallBoxes, "visible").name("collision boxes");

  infoEl.hidden = false;
  setInterval(() => {
    const { calls, triangles } = view.renderer.info.render;
    const { geometries, textures } = view.renderer.info.memory;
    infoEl.textContent = `calls ${calls}\ntris ${triangles}\ngeometries ${geometries}\ntextures ${textures}`;
  }, 500);
}
