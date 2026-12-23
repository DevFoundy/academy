export default {
  id: "threejs-interactive-3d-web",
  version: 1,
  status: "published",
  title: "Three.js and Interactive 3D Web Development",
  subtitle: "Build playable 3D games for the browser with three.js r187",
  summary:
    "Learn three.js r187 by building interactive 3D games for the web: scenes and cameras, a fixed-step game loop, input, animation, hand-written collision, HTML HUDs, data-driven levels, accessibility, performance and debugging.",
  description: `Three.js is the most widely used JavaScript library for drawing 3D graphics in a web page with WebGL. It gives you scenes, cameras, meshes, lights and loaders, and leaves the game itself to you: the loop, the input, the rules, the collisions and the interface. This course teaches both halves. You learn the library's API, and you learn the plain JavaScript that turns a rendered scene into something a person can play.

Every example targets **three r187 (the npm package \`three@0.187.0\`)**, loaded as ES modules with an import map or a bundler. The APIs used in lessons and in the capstone were checked against the official three.js documentation and manual for r187, and against the r187 source where the docs were brief. Where r187 differs from older tutorials you may find online, the lessons say so: \`THREE.Timer\` replaces the deprecated \`Clock\`, \`mergeGeometries\` replaces \`mergeBufferGeometries\`, and \`WebGLRenderer\` now requires WebGL 2.

You will work in two places. Lesson bodies show real three.js code that you run in your own browser project. The auto-graded exercises run in the Academy's sandbox, which has no DOM and no three.js, so they practise the engine-free logic you write alongside the library: vector maths, transform chains, a fixed-step accumulator, input-action maps, dead zones, ray-plane intersection, easing and damping, sphere-versus-box collision, a screen state machine, level parsing from text grids, object pools and frame-time statistics. That logic is exactly the part of a game that is easiest to test and hardest to get right by eye.

The course ends with a capstone you design and build yourself: a small, original 3D web game with levels loaded from data, custom collision, an accessible HTML interface, settings that persist, and a test that drives it in a headless browser. Game-design theory (loop determinism, state machines, collision as a design tool, HUD and menu UX, accessibility principles and performance budgets) is owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming); this course links there instead of repeating it and concentrates on doing those things well in three.js.`,
  school: "creative",
  track: "Game Development",
  level: "intermediate",
  audience: "JavaScript developers who are comfortable with modules and DOM events and want to build interactive 3D games and experiences for the web.",
  updated: "2026-12",
  tags: ["three.js", "threejs", "webgl", "3d", "game development", "javascript", "game loop", "raycasting", "collision", "animation", "instancing", "accessibility", "performance"],
  skills: [
    "Set up a three.js r187 scene, camera and renderer that resizes correctly on any screen",
    "Build object hierarchies and reason about local and world coordinates",
    "Run gameplay on a fixed-step loop driven by renderer.setAnimationLoop and THREE.Timer",
    "Map keyboard, pointer and gamepad input to game actions and pick objects with Raycaster",
    "Animate with AnimationMixer, easing and frame-rate-independent damping",
    "Detect and resolve collisions with Box3, Sphere and Ray maths you write yourself",
    "Build accessible HTML HUDs and menus over a canvas, driven by a state machine and data-defined levels",
    "Measure and improve rendering performance and debug three.js scenes",
  ],
  objectives: [
    "Create a scene with meshes, materials and lights, and explain three.js coordinate systems and the Object3D hierarchy",
    "Write a render loop with setAnimationLoop and THREE.Timer, and a fixed-step accumulator for gameplay",
    "Load, switch and dispose of scenes and assets with LoadingManager and GLTFLoader without leaking GPU memory",
    "Turn pointer, keyboard, gamepad and pointer-lock input into named actions, and pick 3D objects with Raycaster",
    "Animate characters and props with AnimationMixer, crossfades, easing and damping",
    "Implement broad- and narrow-phase collision checks and a simple collision response without a physics library",
    "Build levels from text grids and render them efficiently with InstancedMesh",
    "Ship an accessible, measurable game: readable HUD, keyboard and pointer alternatives, reduced motion, pausing, renderer.info budgets and debug helpers",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals"],
    knowledge: [
      "Write and import JavaScript ES modules",
      "Handle DOM events such as keydown and pointerdown",
      "Basic vectors (adding, scaling, length) are helpful but are reviewed in the course",
    ],
  },
  resources: [
    { title: "three.js documentation", url: "https://threejs.org/docs/", note: "Official API reference; the live site follows the newest release, so check details against the r187 source" },
    { title: "three.js manual", url: "https://threejs.org/manual/", note: "Official guides: fundamentals, responsive design, picking, disposal, optimisation" },
    { title: "three.js r187 release", url: "https://github.com/mrdoob/three.js/releases/tag/r187", note: "Release notes for the pinned version" },
    { title: "three.js r187 source", url: "https://github.com/mrdoob/three.js/tree/r187", note: "The tagged source, including the addons in examples/jsm" },
    { title: "three.js examples", url: "https://threejs.org/examples/", note: "Official runnable examples with source" },
    { title: "Gamepad API (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API", note: "Browser gamepad input" },
    { title: "Pointer events (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events", note: "Unified mouse, pen and touch input" },
  ],
  glossary: [
    { term: "Scene graph", definition: "The tree of Object3D nodes (meshes, groups, lights, cameras) that three.js traverses to draw a frame." },
    { term: "Object3D", definition: "The base class for anything with a position, rotation and scale in a three.js scene." },
    { term: "Mesh", definition: "An Object3D that draws a geometry (shape data) with a material (surface appearance)." },
    { term: "World space", definition: "Coordinates measured from the scene origin, after every parent transform has been applied." },
    { term: "Local space", definition: "Coordinates measured relative to an object's parent." },
    { term: "Device pixel ratio", definition: "The number of physical screen pixels per CSS pixel; high-density screens report 2 or more." },
    { term: "Delta time", definition: "The time in seconds between two frames, used to make motion independent of frame rate." },
    { term: "Fixed timestep", definition: "Advancing gameplay in equal slices of time, regardless of how long each rendered frame took." },
    { term: "Accumulator", definition: "A running total of unsimulated time that a fixed-step loop drains in equal steps." },
    { term: "NDC", definition: "Normalised device coordinates: screen positions mapped to -1..1 on both axes, as Raycaster.setFromCamera expects." },
    { term: "Raycasting", definition: "Testing which objects a ray (an origin and a direction) passes through, used for picking and line of sight." },
    { term: "AABB", definition: "Axis-aligned bounding box: a box whose faces line up with the world axes; three.js calls it Box3." },
    { term: "Broad phase", definition: "A cheap first collision pass that finds pairs which might touch, before exact tests." },
    { term: "Narrow phase", definition: "The exact collision test run only on the pairs the broad phase kept." },
    { term: "AnimationMixer", definition: "The three.js player that runs animation clips on an object and blends between them." },
    { term: "Draw call", definition: "One request from the CPU to the GPU to draw something; renderer.info.render.calls counts them." },
    { term: "InstancedMesh", definition: "A mesh that draws many copies of one geometry and material in a single draw call, each with its own matrix." },
    { term: "Dispose", definition: "Freeing the GPU memory held by a geometry, material, texture, InstancedMesh or render target when you no longer need it." },
  ],
  modules: [
    {
      id: "scenes-cameras-renderers",
      title: "Scenes, cameras and renderers",
      summary: "Set up three.js r187 with an import map, build a lit scene from meshes, reason about coordinate spaces and the Object3D hierarchy, and keep the canvas sharp on every screen.",
      lessons: [
        {
          id: "first-scene",
          title: "Your first scene: renderer, camera, meshes and lights",
          objectives: [
            "Load three.js r187 as an ES module with an import map",
            "Create a scene, camera and renderer and draw a lit mesh",
            "Describe the three.js coordinate system and its units",
          ],
          body: `Every three.js program, from a spinning cube to a full game, is built from the same three objects. A **scene** holds what exists. A **camera** decides what is seen. A **renderer** turns the two into pixels on a \`<canvas>\`. Once you can set these up from memory, everything else in this course is an addition to that picture.

## Loading three.js r187

This course pins **three r187** (\`three@0.187.0\`). You write and run the 3D code in a small project on your own computer and view it in your own browser. The graded exercises on this page are plain JavaScript and do not load three.js.

Create an empty folder and save this as \`index.html\`. Without a bundler, the simplest setup is an **import map**: a JSON block that tells the browser what the bare name \`"three"\` means. The import map must appear before any module script.

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<title>Lantern</title>
<style>body { margin: 0; }</style>
<div id="stage"></div>
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"
  }
}
</script>
<script type="module" src="./main.js"></script>
\`\`\`

The second entry maps everything under \`three/addons/\` to the official add-ons folder (loaders, controls, utilities). With a bundler such as Vite you would run \`npm install three@0.187.0\` and write exactly the same import statements.

Module scripts do not load from \`file://\` addresses in most browsers, so serve the folder with a local static server while you work. If you have Python 3, open a terminal in the folder and run one of these:

\`\`\`bash
python3 -m http.server 8000   # macOS and Linux
py -m http.server 8000        # Windows
\`\`\`

If you have Node.js instead, \`npx serve\` does the same job. Leave the server running. Open \`http://localhost:8000\` in your browser for the Python commands, or the address that \`serve\` prints. Put the JavaScript from the next sections in \`main.js\`, beside \`index.html\`.

## Scene, camera, renderer

\`\`\`javascript
import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x10141c);

// field of view (degrees), aspect ratio, near plane, far plane
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 7);
camera.lookAt(0, 0.5, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.querySelector("#stage").appendChild(renderer.domElement);
\`\`\`

\`renderer.domElement\` is the canvas the renderer created. In r187, \`WebGLRenderer\` asks the browser for a **WebGL 2** context only, and it throws an error if it cannot get one. That is why later lessons put a fallback message inside the page for devices without WebGL 2.

## Meshes: geometry plus material

A **mesh** pairs a **geometry** (vertex data describing a shape) with a **material** (how the surface reacts to light). Built-in geometries such as \`BoxGeometry\`, \`SphereGeometry\`, \`CylinderGeometry\` and \`OctahedronGeometry\` are enough for every prototype in this course.

Materials differ in whether they need light. \`MeshBasicMaterial\` ignores lights and always shows its colour, which makes it handy for debugging. \`MeshStandardMaterial\` is physically based: it uses \`roughness\` and \`metalness\`, and with no light in the scene it renders black.

:::example Worked example: a lantern on a plinth
Here is an original scene to type out: a stone plinth with a glowing lantern floating above it.

\`\`\`javascript
const plinth = new THREE.Mesh(
  new THREE.CylinderGeometry(1, 1.2, 0.6, 24),
  new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.9 })
);
plinth.position.y = 0.3;            // half its height, so it sits on y = 0
scene.add(plinth);

const lantern = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.35),
  new THREE.MeshStandardMaterial({ color: 0xffc857, emissive: 0x7a4a00 })
);
lantern.position.set(0, 1.4, 0);
scene.add(lantern);

scene.add(new THREE.HemisphereLight(0xbcd7ff, 0x2a1e14, 1.2)); // sky colour, ground colour
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(3, 6, 2);
scene.add(sun);

renderer.render(scene, camera);
\`\`\`

Read it in order. The cylinder is 0.6 units tall and centred on its own origin, so lifting it by 0.3 rests its base on the ground. The lantern uses \`emissive\` so it seems to glow even on its shadowed side. A hemisphere light gives soft fill from sky and ground, and the directional light acts like the sun: only its direction matters, set by its position relative to its \`target\` (the origin by default). The final line draws a single frame; the next module turns that into a loop.

**Check that it worked.** Reload the page. You should see a grey plinth with a gold lantern above it on a dark background. Type \`console.log(THREE.REVISION);\` as the last line of \`main.js\`, reload, and the browser's developer console prints 187. If the page stays blank, read the first red message in that console.
:::

## The coordinate system

three.js uses a **right-handed** coordinate system with **+Y up**. With the default camera orientation, +X points right, +Y points up and +Z points out of the screen towards you, so a new camera looks down the **-Z** axis. Angles are always **radians**: \`mesh.rotation.y = Math.PI / 2\` is a quarter turn, and \`THREE.MathUtils.degToRad(90)\` converts if you think in degrees.

Units are whatever you decide, but decide once. This course treats one unit as one metre. It keeps physics constants readable (gravity is about 9.8), and it makes camera \`near\` and \`far\` values meaningful. Keep the ratio between far and near modest, such as 0.1 to 100 for a tabletop game. A tiny near value with a huge far value spreads depth precision thinly, and surfaces close together start to flicker through each other (**z-fighting**).

## Common mistakes

- **Black canvas with MeshStandardMaterial.** There is no light. Add a hemisphere or directional light, or switch to \`MeshBasicMaterial\` while you debug.
- **Nothing visible at all.** The camera sits inside the object or looks away from it. Move the camera back and call \`camera.lookAt\` at your subject.
- **Writing degrees.** \`rotation.x = 90\` spins the object about 14 full turns plus a bit. Use radians.
- **Import map after the module script.** The browser has already failed to resolve \`"three"\`. Put the map first, and keep the version identical in both entries so addons and core match.
- **Opening the file directly.** Module scripts need an \`http://\` origin; use a local server.`,
          keyTerms: [
            { term: "Import map", definition: "A JSON script block that maps bare module names such as \"three\" to URLs." },
            { term: "Emissive", definition: "A material colour that is added regardless of lighting, so the surface appears to glow." },
            { term: "Z-fighting", definition: "Flicker between two nearly coplanar surfaces caused by limited depth-buffer precision." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Place an orbiting camera",
            prompt: `A tabletop game lets the player orbit the camera around the origin. Write two helpers that work on plain \`{ x, y, z }\` objects (no three.js here):

- \`normalize(v)\` returns a new vector of length 1 in the same direction. For the zero vector it returns \`{ x: 0, y: 0, z: 0 }\` instead of \`NaN\` values.
- \`orbitPosition(radius, yaw, pitch)\` returns the camera position on a sphere of that radius around the origin. Angles are in radians. With \`yaw = 0\` and \`pitch = 0\` the camera sits on the **+Z** axis (so it looks down -Z towards the origin, like a default three.js camera). Positive yaw turns towards **+X**; positive pitch raises the camera towards **+Y**.

Use \`x = r·cos(pitch)·sin(yaw)\`, \`y = r·sin(pitch)\`, \`z = r·cos(pitch)·cos(yaw)\`.`,
            starter: `function normalize(v) {
  const len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function orbitPosition(radius, yaw, pitch) {
  // Only right while pitch is 0. Use the formula from the instructions.
  return { x: radius * Math.sin(yaw), y: radius * Math.sin(pitch), z: radius * Math.cos(yaw) };
}
`,
            solution: `function normalize(v) {
  const len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
  if (len === 0) return { x: 0, y: 0, z: 0 };
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function orbitPosition(radius, yaw, pitch) {
  const flat = radius * Math.cos(pitch);
  return { x: flat * Math.sin(yaw), y: radius * Math.sin(pitch), z: flat * Math.cos(yaw) };
}
`,
            tests: [
              { name: "normalize gives length 1", check: "(() => { const n = normalize({ x: 1, y: 2, z: 2 }); return Math.abs(n.x - 1 / 3) < 1e-9 && Math.abs(n.y - 2 / 3) < 1e-9 && Math.abs(n.z - 2 / 3) < 1e-9; })()" },
              { name: "normalize of zero is zero, not NaN", check: "(() => { const n = normalize({ x: 0, y: 0, z: 0 }); return n.x === 0 && n.y === 0 && n.z === 0; })()" },
              { name: "yaw 0, pitch 0 sits on +Z", check: "(() => { const p = orbitPosition(5, 0, 0); return Math.abs(p.x) < 1e-9 && Math.abs(p.y) < 1e-9 && Math.abs(p.z - 5) < 1e-9; })()" },
              { name: "quarter yaw sits on +X", check: "(() => { const p = orbitPosition(2, Math.PI / 2, 0); return Math.abs(p.x - 2) < 1e-9 && Math.abs(p.z) < 1e-9; })()" },
              { name: "pitched position keeps the radius", check: "(() => { const p = orbitPosition(10, 0.7, 0.5); return Math.abs(Math.hypot(p.x, p.y, p.z) - 10) < 1e-9; })()" },
              { name: "straight overhead at pitch PI/2", check: "(() => { const p = orbitPosition(4, 1.2, Math.PI / 2); return Math.abs(p.y - 4) < 1e-9 && Math.abs(p.x) < 1e-9 && Math.abs(p.z) < 1e-9; })()" },
              { name: "negative pitch puts the camera below", check: "Math.abs(orbitPosition(2, 0, -Math.PI / 2).y + 2) < 1e-9" },
            ],
            hints: [
              "Guard the zero-length case before dividing.",
              "Pitch shrinks the horizontal circle: multiply both x and z by radius * cos(pitch).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A scene uses only MeshStandardMaterial and renders as a black silhouette on a dark background. What is the most likely cause?",
              options: [
                "The scene contains no light",
                "The renderer was created without antialias",
                "The camera's near plane is set to 0.1",
                "The geometry has too few segments",
              ],
              answer: 0,
              feedback: [
                "Correct: MeshStandardMaterial is lit, so without any light its surfaces come out black.",
                "Antialiasing smooths edges; it does not affect lighting.",
                "0.1 is a normal near value for a scene measured in metres.",
                "Low segment counts make shapes faceted, not black.",
              ],
              explain: "Physically based materials compute colour from light. With no light every surface is black; add lights or use MeshBasicMaterial for debugging.",
            },
            {
              type: "single",
              prompt: "With a default, unrotated PerspectiveCamera at (0, 0, 10), where is a mesh at (0, 0, 0)?",
              options: ["Straight ahead, in the centre of the view", "Behind the camera, so the renderer culls it and draws nothing", "Above the camera, outside the frame", "Off to the right, at the frame's edge"],
              answer: 0,
              feedback: [
                "Correct: a default camera looks down -Z, and the origin is 10 units in that direction.",
                "Behind would be at z greater than 10.",
                "The mesh and camera share y = 0.",
                "They share x = 0, so the mesh is centred horizontally.",
              ],
              explain: "three.js cameras look along their local -Z axis by default. From z = 10, the origin lies straight ahead.",
            },
          ],
          takeaways: [
            "Scene, camera and renderer are the three objects behind every frame; renderer.render(scene, camera) draws one.",
            "Pin the version in your import map and keep core and addons on the same version.",
            "three.js is right-handed with +Y up, cameras look down -Z, and angles are radians.",
          ],
          resources: [
            { title: "Creating a scene (three.js manual)", url: "https://threejs.org/manual/#en/creating-a-scene", note: "The official first-scene guide" },
            { title: "Import maps (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap", note: "How the browser resolves bare module names" },
          ],
        },
        {
          id: "object3d-hierarchy",
          title: "The Object3D hierarchy: local and world space",
          objectives: [
            "Build parent-child hierarchies with add, attach and Group",
            "Predict an object's world position from its parents' transforms",
            "Read world-space values correctly with getWorldPosition and updateWorldMatrix",
          ],
          body: `Almost everything you place in a three.js scene is an **Object3D**: meshes, groups, lights, cameras, even the scene itself. Each one has a \`position\`, a \`rotation\` (an Euler angle set), a \`quaternion\` that always mirrors the rotation, and a \`scale\`. The crucial detail is that all of those are measured **relative to the object's parent**. That single rule explains most of the "why did it move over there?" moments in 3D programming. Add the snippets to the project you set up in the first lesson and view them in your own browser.

## Local space and world space

When you call \`parent.add(child)\`, the child's transform becomes **local** to the parent. three.js combines the transforms down the tree into each object's \`matrixWorld\`, which places it in **world space**, measured from the scene origin. Moving, rotating or scaling a parent therefore moves, rotates and scales everything beneath it.

The order in which a single object applies its own transform is fixed: scale first, then rotation, then translation. For a chain of parents, the child's transform is applied first and then each parent's transform in turn, working outwards to the scene.

## Groups as pivots

\`THREE.Group\` is an Object3D with nothing to draw. Its job is to be a parent. Groups give you **pivots**: points that other objects rotate around. A mesh always rotates around its own origin, which for built-in geometries is the centre of the shape. To swing a door around its hinge, put the door inside a group positioned at the hinge and rotate the group.

:::example Worked example: a signal tower with a rotating beacon
This original prop has a tower, a beacon arm that sweeps around the top, and a lamp at the end of the arm.

\`\`\`javascript
const tower = new THREE.Group();
tower.position.set(4, 0, -2);
scene.add(tower);

const mast = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3, 0.4), stoneMaterial);
mast.position.y = 1.5;                 // local to tower: base on the ground
tower.add(mast);

const sweep = new THREE.Group();       // the pivot at the top of the mast
sweep.position.y = 3;
tower.add(sweep);

const arm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.1), metalMaterial);
arm.position.x = 0.6;                  // half its length, so one end sits on the pivot
sweep.add(arm);

const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.15), lampMaterial);
lamp.position.x = 1.2;                 // at the far end of the arm
sweep.add(lamp);

// each frame:
sweep.rotation.y += 1.5 * dt;          // radians per second
\`\`\`

Work out the lamp's world position when \`sweep.rotation.y\` is 0. Start with the lamp's local position (1.2, 0, 0). Its parent \`sweep\` adds (0, 3, 0), giving (1.2, 3, 0). Its grandparent \`tower\` adds (4, 0, -2), giving **(5.2, 3, -2)**. Now rotate \`sweep\` by a quarter turn (\`Math.PI / 2\`). A positive rotation about +Y turns +X towards **-Z**, so the lamp's position relative to the sweep becomes (0, 0, -1.2). The world position becomes (4, 3, -3.2). Moving \`tower\` would carry the mast, arm and lamp with it, and none of their local numbers would change.
:::

## Reading world values

\`object.position\` is local. When you need world coordinates, for example to aim a camera at the lamp or to test it for collision, ask for them:

\`\`\`javascript
const lampWorld = new THREE.Vector3();
lamp.getWorldPosition(lampWorld);      // writes into the vector you pass
camera.lookAt(lampWorld);
\`\`\`

three.js updates \`matrixWorld\` for the whole tree when it renders. \`getWorldPosition\` updates the object and its ancestors first, so its answer is current even if you have just moved a parent. Reading \`matrixWorld\` directly does not. If you do that **before** rendering, call \`lamp.updateWorldMatrix(true, false)\` first (update the ancestors, skip the children), or you will read last frame's value.

## add versus attach

\`parent.add(child)\` keeps the child's **local** numbers, so the child jumps if the new parent is somewhere else. \`parent.attach(child)\` keeps the child's **world** transform and recalculates its local numbers. Use \`attach\` when a player picks up an object and you want it to stay where it visually is, now riding along with the hand.

## Finding things in the tree

Give important objects a \`name\` and find them with \`scene.getObjectByName("beacon-lamp")\`. Use \`object.traverse(fn)\` to visit every descendant, for example to turn on \`castShadow\` for every mesh inside a loaded model. Store game data in \`object.userData\`, a plain object that three.js never touches. Keep it to small references such as an entity id, not your whole game state.

## Common mistakes

- **Rotating a mesh and expecting it to swing around its end.** Meshes rotate around their own origin. Put them in a pivot group, or translate the geometry once with \`geometry.translate(...)\`.
- **Treating \`position\` as world space.** For any object with a parent other than the scene, it is not. Use \`getWorldPosition\`.
- **Scaling a parent non-uniformly.** Squashing a parent with \`scale.set(2, 1, 1)\` stretches every rotated child in odd ways. Scale the leaf meshes instead.
- **Reading \`matrixWorld\` too early.** Matrices update during rendering. Use \`getWorldPosition\`, or call \`updateWorldMatrix(true, false)\` before you read the matrix.
- **Re-parenting with add when you meant attach.** The object teleports by the difference between the old and new parent.

The concept of nested transforms is the same in every engine. If you take the Godot or Unity courses, you will meet it again as child nodes and child GameObjects.`,
          keyTerms: [
            { term: "Pivot", definition: "The point an object rotates around; in three.js, the origin of the object or of a parent group." },
            { term: "matrixWorld", definition: "The matrix that places an object in world space, combining its own and all ancestors' transforms." },
            { term: "attach", definition: "An Object3D method that re-parents an object while keeping its world transform." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Walk a transform chain",
            prompt: `Write \`toWorld(chain, point)\`. \`chain\` is an array of nodes ordered from the **innermost parent outwards** (the object's own parent first, the top-level group last). Each node is \`{ position: { x, y, z }, rotationY, scale }\`, where \`rotationY\` is in radians and \`scale\` is a single uniform number. \`point\` is a position local to the innermost node.

For each node in turn, apply its transform to the current point: scale, then rotate about +Y, then translate. Rotating about +Y by angle \`a\` maps (x, z) to (x·cos a + z·sin a, -x·sin a + z·cos a), the same convention three.js uses (a quarter turn moves +X to -Z).

The starter walks the chain in the wrong direction and translates before rotating.`,
            starter: `function toWorld(chain, point) {
  let p = { ...point };
  for (let i = chain.length - 1; i >= 0; i--) {
    const n = chain[i];
    p = { x: p.x + n.position.x, y: p.y + n.position.y, z: p.z + n.position.z };
    const c = Math.cos(n.rotationY), s = Math.sin(n.rotationY);
    p = { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
  }
  return p;
}
`,
            solution: `function toWorld(chain, point) {
  let p = { ...point };
  for (const n of chain) {
    const sx = p.x * n.scale, sy = p.y * n.scale, sz = p.z * n.scale;
    const c = Math.cos(n.rotationY), s = Math.sin(n.rotationY);
    const rx = sx * c + sz * s;
    const rz = -sx * s + sz * c;
    p = { x: rx + n.position.x, y: sy + n.position.y, z: rz + n.position.z };
  }
  return p;
}
`,
            tests: [
              { name: "single translation", check: "(() => { const p = toWorld([{ position: { x: 1, y: 2, z: 3 }, rotationY: 0, scale: 1 }], { x: 0, y: 0, z: 0 }); return p.x === 1 && p.y === 2 && p.z === 3; })()" },
              { name: "signal tower lamp at rotation 0", check: "(() => { const chain = [{ position: { x: 0, y: 3, z: 0 }, rotationY: 0, scale: 1 }, { position: { x: 4, y: 0, z: -2 }, rotationY: 0, scale: 1 }]; const p = toWorld(chain, { x: 1.2, y: 0, z: 0 }); return Math.abs(p.x - 5.2) < 1e-9 && Math.abs(p.y - 3) < 1e-9 && Math.abs(p.z + 2) < 1e-9; })()" },
              { name: "signal tower lamp after a quarter turn", check: "(() => { const chain = [{ position: { x: 0, y: 3, z: 0 }, rotationY: Math.PI / 2, scale: 1 }, { position: { x: 4, y: 0, z: -2 }, rotationY: 0, scale: 1 }]; const p = toWorld(chain, { x: 1.2, y: 0, z: 0 }); return Math.abs(p.x - 4) < 1e-9 && Math.abs(p.y - 3) < 1e-9 && Math.abs(p.z + 3.2) < 1e-9; })()" },
              { name: "parent scale applies to child offset", check: "(() => { const p = toWorld([{ position: { x: 0, y: 0, z: 0 }, rotationY: 0, scale: 2 }], { x: 1, y: 1, z: 0 }); return p.x === 2 && p.y === 2; })()" },
              { name: "a node scales the point before it translates it", check: "(() => { const p = toWorld([{ position: { x: 3, y: 1, z: 0 }, rotationY: 0, scale: 2 }], { x: 1, y: 1, z: 1 }); return Math.abs(p.x - 5) < 1e-9 && Math.abs(p.y - 3) < 1e-9 && Math.abs(p.z - 2) < 1e-9; })()" },
              { name: "outer rotation turns the inner offset", check: "(() => { const chain = [{ position: { x: 1, y: 0, z: 0 }, rotationY: 0, scale: 1 }, { position: { x: 0, y: 0, z: 0 }, rotationY: Math.PI, scale: 1 }]; const p = toWorld(chain, { x: 0, y: 0, z: 0 }); return Math.abs(p.x + 1) < 1e-9 && Math.abs(p.z) < 1e-9; })()" },
            ],
            hints: [
              "Iterate from index 0 upwards: the innermost parent acts first.",
              "Within one node: scale, then rotate, then add the node's position.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A door mesh (BoxGeometry centred on its origin) should swing around its left edge. What is the cleanest approach?",
              options: [
                "Parent the door to a Group at the hinge, offset it, rotate the group",
                "Rotate the door mesh, then shift it sideways each frame to fake a hinge",
                "Scale the door's parent along X so that its origin moves over to the edge",
                "Call door.lookAt on a point beside the hinge every frame",
              ],
              answer: 0,
              feedback: [
                "Correct: the group is the pivot, and the offset puts the hinge edge on the pivot.",
                "This works only with fiddly trigonometry every frame and drifts easily.",
                "Scaling does not move an origin, and non-uniform parent scale distorts rotated children.",
                "lookAt orients an object; it does not change the point it rotates around.",
              ],
              explain: "Objects rotate about their origin. A parent group at the hinge gives you a pivot exactly where you need it.",
            },
            {
              type: "fill",
              prompt: "To move a held object into the player's hand group without it visibly jumping, call `hand.____(item)`.",
              accept: ["attach"],
              explain: "attach keeps the item's world transform and computes new local values; add keeps the local values and can make it jump.",
            },
          ],
          takeaways: [
            "position, rotation and scale are local to the parent; matrixWorld is the combined world transform.",
            "Use Groups as pivots, and attach rather than add when an object must keep its world placement.",
            "Read world positions with getWorldPosition, which updates the matrices it needs; call updateWorldMatrix first only when you read matrixWorld yourself.",
          ],
          resources: [
            { title: "Scene graph (three.js manual)", url: "https://threejs.org/manual/#en/scenegraph", note: "Official guide to hierarchies and local space" },
            { title: "Object3D (three.js docs)", url: "https://threejs.org/docs/pages/Object3D.html", note: "add, attach, traverse, getWorldPosition" },
          ],
        },
        {
          id: "resize-and-pixel-ratio",
          title: "Resizing and device pixel ratio",
          objectives: [
            "Explain the difference between CSS pixels and drawing-buffer pixels",
            "Resize the renderer and camera when the canvas's container changes size",
            "Cap the pixel ratio to protect performance on high-density screens",
          ],
          body: `A game that looks crisp on your laptop can look blurry on a phone, stretched in a resized window, or slow on a high-density tablet. All three problems come from the same place: the canvas has two sizes, and you are responsible for keeping them in step with the page and with the camera. Try this in your own project and resize the browser window to see each effect.

## Two sizes for one canvas

A canvas has a **CSS size**, the space it takes up on the page in CSS pixels, and a **drawing-buffer size**, the number of pixels the GPU actually renders (\`canvas.width\` and \`canvas.height\`). On a screen with a **device pixel ratio** (DPR) of 2, one CSS pixel covers 2 × 2 physical pixels. If the drawing buffer matches the CSS size, the browser stretches it and the image looks soft. If the buffer is twice the CSS size, it is sharp, but you render four times as many pixels.

\`renderer.setPixelRatio(r)\` stores the ratio and resizes the buffer to match, so call it only when the ratio has changed. \`renderer.setSize(width, height)\` sets the drawing buffer to \`Math.floor(width * r)\` by \`Math.floor(height * r)\`. By default it also writes the CSS \`width\` and \`height\` styles. Pass \`false\` as the third argument when CSS already controls the canvas's size and you only want the buffer to match.

## Cap the ratio

Some phones report a DPR of 3 or more. Rendering at full density there costs nine times the pixels of DPR 1, often for little visible gain in a moving game. A common compromise is \`Math.min(devicePixelRatio, 2)\`. For heavy scenes, you can also cap the total pixel count, or let players choose a lower "render scale" in settings.

## The camera must know too

A perspective camera's \`aspect\` should equal the canvas width divided by its height. If it doesn't, everything looks stretched. After changing \`aspect\`, \`fov\`, \`near\` or \`far\`, call \`camera.updateProjectionMatrix()\`. The camera does not recompute its projection on its own.

:::example Worked example: a canvas that follows its container
Games rarely fill the whole window. Here the canvas lives in a \`#stage\` element beside a sidebar, and CSS decides the stage's size. A \`ResizeObserver\` reports every change, including ones that are not window resizes, such as a sidebar collapsing.

\`\`\`javascript
const stage = document.querySelector("#stage");
const MAX_PIXEL_RATIO = 2;

function resize() {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  if (width === 0 || height === 0) return;           // hidden: keep the last size
  const ratio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO);
  if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
  renderer.setSize(width, height, false);             // CSS sizes the canvas
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);                     // resizing cleared the canvas
}

new ResizeObserver(resize).observe(stage);
resize();
\`\`\`

\`\`\`css
#stage { position: relative; width: 100%; height: min(70vh, 720px); }
#stage canvas { display: block; width: 100%; height: 100%; }
\`\`\`

**Delete the \`renderer.setSize(innerWidth, innerHeight)\` line from the first lesson.** It wrote inline width and height styles on the canvas, and inline styles override this CSS, so the picture would stretch and overflow.

Four details matter. Passing \`false\` stops three.js writing those inline styles again. Changing the buffer size clears it, and the observer runs after that frame was drawn, so \`resize\` draws again. Without that line the canvas flashes blank while it is being resized. The zero-size guard avoids an aspect of \`NaN\` while the stage is hidden, for example behind a closed tab panel. And \`display: block\` removes the few pixels of inline-element gap under the canvas that otherwise produce a scrollbar.
:::

## Where resizing belongs

Some code resizes inside the render loop instead: each frame it compares \`canvas.clientWidth\` with the last size and resizes only when they differ. That is what the official manual's responsive-design page shows, and it is a fine pattern. It also catches CSS changes that fire no event. The observer version above does less work per frame. Either way, never call \`setSize\` unconditionally on every frame, because resizing the drawing buffer is expensive.

## Pixel ratio and other layers

Anything you draw at canvas scale must follow the same ratio. Later in the course you will add a \`CSS2DRenderer\` for labels and an HTML HUD. These live in CSS pixels, so give the label renderer the CSS size, not the buffer size. When you convert a pointer position into normalised coordinates for picking, use the canvas's **CSS** rectangle from \`getBoundingClientRect()\`, never \`canvas.width\`, which is in buffer pixels.

## Common mistakes

- **Forgetting \`updateProjectionMatrix()\`.** The aspect changes but the picture stays stretched until something else triggers an update.
- **Using \`window.innerWidth\` for a canvas that doesn't fill the window.** The aspect is wrong and the image is squashed. Measure the container.
- **Uncapped DPR on phones.** Frame rate drops sharply on high-density screens. Cap it, and let players lower it further.
- **Mixing buffer and CSS pixels.** Pointer maths, label positions and HUD layout all use CSS pixels.
- **Resizing every frame.** Compare first, then call \`setSize\` only when the size changed.`,
          keyTerms: [
            { term: "Drawing buffer", definition: "The pixel grid the GPU renders into; its size is canvas.width by canvas.height." },
            { term: "ResizeObserver", definition: "A browser API that reports when an element's size changes for any reason." },
            { term: "updateProjectionMatrix", definition: "The camera method that recomputes its projection after aspect, fov, near or far change." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Choose a render size",
            prompt: `Write \`renderSize(cssWidth, cssHeight, dpr, maxRatio, maxPixels)\` that returns \`{ pixelRatio, width, height }\` for the drawing buffer:

1. Start with \`pixelRatio = Math.min(dpr, maxRatio)\`.
2. If \`cssWidth * cssHeight * pixelRatio²\` is more than \`maxPixels\`, lower the ratio to exactly \`Math.sqrt(maxPixels / (cssWidth * cssHeight))\`.
3. \`width\` and \`height\` are \`Math.floor(css size * pixelRatio)\`, the same rounding three.js uses.

If either CSS dimension is 0, return \`{ pixelRatio: 0, width: 0, height: 0 }\`.`,
            starter: `function renderSize(cssWidth, cssHeight, dpr, maxRatio, maxPixels) {
  const pixelRatio = dpr;
  return { pixelRatio, width: cssWidth * pixelRatio, height: cssHeight * pixelRatio };
}
`,
            solution: `function renderSize(cssWidth, cssHeight, dpr, maxRatio, maxPixels) {
  if (cssWidth === 0 || cssHeight === 0) return { pixelRatio: 0, width: 0, height: 0 };
  let pixelRatio = Math.min(dpr, maxRatio);
  const area = cssWidth * cssHeight;
  if (area * pixelRatio * pixelRatio > maxPixels) pixelRatio = Math.sqrt(maxPixels / area);
  return { pixelRatio, width: Math.floor(cssWidth * pixelRatio), height: Math.floor(cssHeight * pixelRatio) };
}
`,
            tests: [
              { name: "DPR 1 stays 1", check: "(() => { const r = renderSize(800, 600, 1, 2, 1e9); return r.pixelRatio === 1 && r.width === 800 && r.height === 600; })()" },
              { name: "DPR 3 is capped at 2", check: "(() => { const r = renderSize(400, 300, 3, 2, 1e9); return r.pixelRatio === 2 && r.width === 800 && r.height === 600; })()" },
              { name: "pixel budget lowers the ratio", check: "(() => { const r = renderSize(1000, 1000, 2, 2, 2250000); return Math.abs(r.pixelRatio - 1.5) < 1e-9 && r.width === 1500 && r.height === 1500; })()" },
              { name: "the budget counts the ratio squared", check: "(() => { const r = renderSize(1000, 1000, 1.5, 2, 2000000); return Math.abs(r.pixelRatio - Math.SQRT2) < 1e-9 && r.width === 1414 && r.height === 1414; })()" },
              { name: "fractional sizes are floored", check: "(() => { const r = renderSize(333, 201, 1.5, 2, 1e9); return r.width === 499 && r.height === 301; })()" },
              { name: "hidden container returns zeros", check: "(() => { const r = renderSize(0, 500, 2, 2, 1e9); return r.width === 0 && r.height === 0 && r.pixelRatio === 0; })()" },
            ],
            hints: ["Cap by ratio first, then check the pixel budget.", "Math.floor matches what setSize does to canvas.width."],
          },
          check: [
            {
              type: "scenario",
              scenario: "After you drag the browser window narrower, the scene looks horizontally squashed, although the canvas itself fills the narrower space correctly.",
              prompt: "What did the resize handler most likely skip?",
              options: [
                "Updating camera.aspect and calling updateProjectionMatrix",
                "Calling renderer.setPixelRatio again with the window's new devicePixelRatio",
                "Re-adding renderer.domElement to the page",
                "Disposing and recreating the WebGLRenderer",
              ],
              answer: 0,
              feedback: [
                "Correct: the canvas changed shape but the camera still projects for the old aspect ratio.",
                "The DPR affects sharpness, not proportions.",
                "The canvas is already in the page and resizing correctly.",
                "Recreating the renderer is unnecessary and expensive; the camera is the problem.",
              ],
              explain: "Squashed or stretched images mean the camera aspect no longer matches the canvas. Set aspect and call updateProjectionMatrix.",
            },
            {
              type: "multi",
              prompt: "Which values should be measured in CSS pixels? Select all that apply.",
              options: [
                "The rectangle used to convert a pointer position to NDC",
                "The size passed to CSS2DRenderer.setSize",
                "canvas.width after renderer.setSize",
                "The width and height passed to renderer.setSize",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: pointer events report CSS pixels, so use getBoundingClientRect.",
                "Yes: HTML labels are laid out in CSS pixels.",
                "No: canvas.width is the drawing buffer, which is CSS size times the pixel ratio.",
                "Yes: setSize takes CSS (logical) pixels and multiplies by the pixel ratio itself.",
              ],
              explain: "setSize takes logical sizes and applies the pixel ratio internally. Only the drawing buffer (canvas.width/height) is in device pixels.",
            },
          ],
          takeaways: [
            "A canvas has a CSS size and a drawing-buffer size; setPixelRatio plus setSize keeps them in step.",
            "Cap the pixel ratio (for example at 2) and consider a pixel budget for heavy scenes.",
            "Update camera.aspect and call updateProjectionMatrix whenever the canvas changes shape.",
          ],
          resources: [
            { title: "Responsive design (three.js manual)", url: "https://threejs.org/manual/#en/responsive", note: "Official guide to resizing and HD-DPI displays" },
            { title: "WebGLRenderer (three.js docs)", url: "https://threejs.org/docs/pages/WebGLRenderer.html", note: "setSize, setPixelRatio, setAnimationLoop" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put the steps of a minimal three.js page in the order this course uses.",
            items: [
              "Declare the import map that maps \"three\" to the r187 module",
              "Load your module script that imports three",
              "Create the scene, camera and renderer",
              "Append renderer.domElement to the page",
              "Call renderer.render(scene, camera)",
            ],
            explain: "The import map must exist before any module resolves \"three\". This course then creates the three main objects, adds the canvas to the page, and draws the frame last.",
          },
          {
            type: "single",
            prompt: "Which statement about three.js coordinates is accurate?",
            options: [
              "+Y is up and a default camera looks down -Z",
              "+Z is up, as in most CAD tools, and cameras look down +Y",
              "Rotations are given in degrees unless you call MathUtils.degToRad",
              "The system is left-handed, so +Z points into the screen",
            ],
            answer: 0,
            feedback: [
              "Correct: right-handed, +Y up, cameras look along -Z.",
              "That is a common convention elsewhere, but not three.js.",
              "Rotations are always radians; degToRad converts degrees into radians.",
              "three.js is right-handed; +Z points out of the screen towards the viewer.",
            ],
            explain: "three.js uses a right-handed system with +Y up, and cameras and lights look along their local -Z axis.",
          },
          {
            type: "debug",
            prompt: "The beacon should sweep around the top of the mast, but instead the arm spins around its own centre. Click the faulty line.",
            language: "javascript",
            code: `const sweep = new THREE.Group();
sweep.position.y = 3;
tower.add(sweep);
const arm = new THREE.Mesh(armGeometry, metalMaterial);
arm.position.x = 0.6;
tower.add(arm);
// each frame
sweep.rotation.y += 1.5 * dt;`,
            answerLine: 6,
            fix: "sweep.add(arm);",
            explain: "The arm was added to the tower, not to the pivot group, so rotating sweep does not move it. Add the arm to sweep so it rotates around the pivot.",
          },
          {
            type: "scenario",
            scenario: "A puzzle game runs well on a desktop monitor but drops to about 20 frames per second on a phone that reports devicePixelRatio = 3. The scene itself is simple.",
            prompt: "What is the most effective first change?",
            options: [
              "Cap the pixel ratio at 2 with setPixelRatio",
              "Switch every MeshStandardMaterial to MeshPhongMaterial",
              "Lower the camera's far plane from 100 to 50",
              "Turn antialias on in the WebGLRenderer options",
            ],
            answer: 0,
            feedback: [
              "Correct: at DPR 3 the GPU fills nine times the pixels of DPR 1; capping at 2 cuts that by more than half.",
              "Cheaper materials can help, but the pixel count is the dominant cost on a simple scene at DPR 3.",
              "The far plane affects depth precision and culling, not how many pixels are filled.",
              "Antialiasing adds cost rather than removing it.",
            ],
            explain: "Fill cost scales with the square of the pixel ratio. Capping it is the cheapest, biggest win on high-density phones.",
          },
          {
            type: "fill",
            prompt: "After changing camera.aspect, call `camera.____()` so the new aspect takes effect.",
            accept: ["updateProjectionMatrix", "updateProjectionMatrix()"],
            explain: "Cameras cache their projection matrix. updateProjectionMatrix recomputes it from aspect, fov, near and far.",
          },
          {
            type: "multi",
            prompt: "A lamp is a child of `sweep`, which is a child of `tower`. Which statements are true? Select all that apply.",
            options: [
              "lamp.position is measured relative to sweep",
              "Moving tower moves the lamp in world space",
              "lamp.getWorldPosition(v) writes the lamp's world position into v",
              "Rotating the lamp itself makes it orbit around sweep",
              "Scaling tower leaves the lamp's world size unchanged",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: an object's position is local to its parent.",
              "Yes: parents carry their descendants.",
              "Yes: it writes into the vector you pass and returns it.",
              "No: an object rotates about its own origin; to orbit, rotate the parent.",
              "No: scale is part of the parent's matrix, so it multiplies into the lamp's world transform.",
            ],
            explain: "Transforms are local and inherited. Rotating an object turns it in place; rotating its parent swings it around the parent's origin.",
          },
        ],
      },
    },
    {
      id: "loop-timing-scenes",
      title: "The loop, time and scene management",
      summary: "Drive a game with renderer.setAnimationLoop and THREE.Timer, run gameplay on a fixed step, and load, switch and dispose of scenes and assets cleanly.",
      lessons: [
        {
          id: "render-loop-and-timer",
          title: "The render loop with setAnimationLoop and THREE.Timer",
          objectives: [
            "Start, pause and stop a render loop with renderer.setAnimationLoop",
            "Measure frame time with THREE.Timer and explain why Clock is deprecated in r187",
            "Make motion frame-rate independent and protect it from long pauses",
          ],
          body: `A single \`renderer.render(scene, camera)\` call gives you a picture. A game needs a new picture many times per second, each showing the world a little later. That repeating function is the **render loop**, and how you measure time inside it decides whether your game runs at the same speed on a 60 Hz laptop and a 144 Hz gaming monitor. Run the loops in your own project; the exercise at the end asks only for the order of the steps in one frame.

## setAnimationLoop

\`\`\`javascript
renderer.setAnimationLoop(frame);   // start
renderer.setAnimationLoop(null);    // stop
\`\`\`

\`setAnimationLoop\` calls your function once per display frame, using \`requestAnimationFrame\` under the hood. The callback receives a timestamp in milliseconds. The three.js documentation recommends this method over calling \`requestAnimationFrame\` yourself. It is required for WebXR, where the headset rather than the monitor sets the frame rate. It is also the recommended loop for \`WebGPURenderer\`, which initialises asynchronously and waits for that before the first frame. Passing \`null\` stops the loop, which is how you fully halt rendering, for example when a modal settings screen does not need a live scene behind it.

Browsers throttle \`requestAnimationFrame\` in background tabs, often stopping it entirely. Your loop will not run while the tab is hidden, and the first frame after the player returns can arrive many seconds after the previous one. You must plan for that gap.

## Measuring time with THREE.Timer

Frames do not arrive at a fixed rate. A display may run at 60, 120 or 144 Hz, and a slow frame may take 40 ms. So never move things "by 0.05 per frame". Move them by **speed × delta time**, where delta time (\`dt\`) is the seconds elapsed since the last frame.

In r187 the class for this is **\`THREE.Timer\`**. The older \`THREE.Clock\` is **deprecated since r183** and logs a warning when you construct one, so tutorials that use \`clock.getDelta()\` are out of date. \`Timer\` separates "advance time" from "read time":

\`\`\`javascript
const timer = new THREE.Timer();
timer.connect(document);            // use the Page Visibility API

function frame(timestamp) {
  timer.update(timestamp);          // once per frame, before reading
  const dt = Math.min(timer.getDelta(), 0.1);   // seconds, clamped
  const t = timer.getElapsed();     // seconds since start

  update(dt, t);
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(frame);
\`\`\`

With \`Clock\`, every call to \`getDelta()\` reset the measurement, so two systems asking for delta in the same frame got different answers. With \`Timer\`, you call \`update()\` once and then read \`getDelta()\` and \`getElapsed()\` as often as you like. Both return **seconds**. After \`connect(document)\`, the timer reports a delta of 0 while the page is hidden and resets its reference time when the page becomes visible again, so the first frame back does not produce a huge jump. \`setTimescale(0.5)\` gives you slow motion without touching gameplay code, and \`dispose()\` disconnects the listeners when you tear the game down.

## Why clamp anyway

The visibility handling covers hidden tabs, but not a frame that stalled for other reasons: a garbage-collection pause, a breakpoint in DevTools, or a slow shader compile when a new material first appears. One delta of 0.8 seconds can push a fast-moving ball straight through a wall. Clamping \`dt\` to about 0.1 seconds means that, at worst, the game briefly runs in slow motion instead of breaking. The next lesson's fixed-step loop adds a second line of defence.

:::example Worked example: a hovering lantern
Back to the lantern from Module 1. It should bob up and down and spin slowly, identically on every display.

\`\`\`javascript
const SPIN_SPEED = 0.8;       // radians per second
const BOB_HEIGHT = 0.15;      // metres
const BOB_RATE = 1.6;         // radians of the sine wave per second

function update(dt, t) {
  lantern.rotation.y += SPIN_SPEED * dt;                    // rate x time
  lantern.position.y = 1.4 + Math.sin(t * BOB_RATE) * BOB_HEIGHT;  // function of time
}
\`\`\`

The two lines show the two safe patterns. Spinning is **integrated**: each frame adds rate × \`dt\`, so after one second it has turned 0.8 radians whether that second had 60 frames or 144. Bobbing is a **function of elapsed time**: it does not accumulate anything, so it cannot drift. Prefer the second pattern for purely decorative motion. Use the first for things that change direction or respond to input.
:::

## Rendering only when needed

Not every 3D page needs a constant loop. A product viewer can render only after the camera moves, which saves battery. The manual describes this as rendering on demand. Games almost always animate something, so they keep the loop running and pause gameplay instead.

## Common mistakes

- **Per-frame constants.** \`ball.position.x += 0.05\` runs about 2.4 times faster at 144 Hz than at 60 Hz. Multiply by \`dt\`.
- **Using Clock in new r187 code.** It is deprecated and warns at runtime. Use \`Timer\`, call \`update()\` once per frame, and read delta and elapsed afterwards.
- **Forgetting the timestamp.** \`timer.update()\` without an argument uses \`performance.now()\`. That works, but passing the loop's timestamp keeps every system on the same frame time.
- **Unclamped deltas.** Debugger pauses and hitches produce giant steps. Clamp \`dt\`.
- **Calling \`requestAnimationFrame\` as well as \`setAnimationLoop\`.** Your frame function runs twice per display frame, or more often if it also reschedules itself. Work is wasted, and anything that counts frames runs too fast. Pick one: \`setAnimationLoop\`.

For the theory of why variable timesteps cause non-deterministic gameplay, see the gameplay programming module in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). The next lesson implements the three.js side of the fix.`,
          keyTerms: [
            { term: "setAnimationLoop", definition: "The WebGLRenderer method that runs your frame callback every display frame; null stops it." },
            { term: "THREE.Timer", definition: "The r187 core class for frame timing: update once per frame, then read getDelta and getElapsed in seconds." },
            { term: "Delta clamping", definition: "Limiting the frame delta to a maximum so one slow frame cannot cause a huge simulation step." },
          ],
          exercise: {
            type: "order",
            title: "One frame, in order",
            prompt: "Put the work inside one frame callback of a three.js game in the right order. Start with time, then input.",
            items: [
              "timer.update(timestamp)",
              "dt = Math.min(timer.getDelta(), 0.1)",
              "Read input and turn it into actions",
              "Advance gameplay by dt (or by fixed steps)",
              "Advance animation mixers and visual effects by dt",
              "renderer.render(scene, camera)",
            ],
            explain: "Time is updated first so every system reads the same delta. Input is read before gameplay so this frame's presses affect this frame's simulation. Gameplay runs before animation and effects, which display its results, and rendering comes last so the picture shows the finished state.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does r187 code use THREE.Timer rather than THREE.Clock?",
              options: [
                "Clock is deprecated (r183); Timer gives stable per-frame reads",
                "Clock reports time in rendered frames, so its deltas depend on refresh rate",
                "Timer reads the GPU's own clock, which is more precise than performance.now",
                "Clock cannot be combined with setAnimationLoop and throws when you try",
              ],
              answer: 0,
              feedback: [
                "Correct: Timer separates update() from getDelta(), and Clock now warns that it is deprecated.",
                "Clock also reported seconds; its flaw was that each getDelta call reset the measurement.",
                "Timer is plain JavaScript using timestamps; nothing runs on the GPU.",
                "Clock still works with any loop; it is deprecated, not broken.",
              ],
              explain: "Timer's update-then-read design gives every system the same delta in a frame, and it can use the Page Visibility API. Clock was deprecated in r183.",
            },
            {
              type: "single",
              prompt: "A ball moves with `ball.position.x += speed * dt`. A player alt-tabs for 30 seconds while a breakpoint holds the page, then resumes. With no clamping and no visibility handling, what is the risk?",
              options: [
                "One update moves the ball 30 seconds' worth of distance, possibly through walls",
                "The ball freezes, because Timer reports a delta of zero after any long pause in a hidden tab",
                "Nothing, because setAnimationLoop corrects long frames",
                "The renderer drops the WebGL context and must be rebuilt",
              ],
              answer: 0,
              feedback: [
                "Correct: dt is roughly 30, so a single step carries the ball a huge distance.",
                "dt is large, not zero; zero is what Timer reports while the page is hidden after connect(document).",
                "setAnimationLoop schedules frames; it does not alter your time maths.",
                "A pause does not lose the WebGL context.",
              ],
              explain: "Huge deltas cause huge steps. Clamp dt and use timer.connect(document) so hidden time is ignored.",
            },
          ],
          takeaways: [
            "Use renderer.setAnimationLoop(frame) to run the loop and setAnimationLoop(null) to stop it.",
            "In r187, use THREE.Timer: update(timestamp) once per frame, then read getDelta() and getElapsed() in seconds.",
            "Scale motion by dt, prefer functions of elapsed time for decoration, and clamp dt to survive hitches.",
          ],
          resources: [
            { title: "Timer (three.js docs)", url: "https://threejs.org/docs/pages/Timer.html", note: "update, getDelta, getElapsed, connect" },
            { title: "Rendering on demand (three.js manual)", url: "https://threejs.org/manual/#en/rendering-on-demand", note: "When a constant loop is not needed" },
          ],
        },
        {
          id: "fixed-step-gameplay",
          title: "A fixed-step accumulator for gameplay",
          objectives: [
            "Implement a fixed-step accumulator with a cap on steps per frame",
            "Interpolate rendered positions between simulation steps",
            "Decide which systems run on the fixed step and which run per frame",
          ],
          body: `Scaling by \`dt\` keeps speeds consistent, but it does not make gameplay identical across machines. Collision, jumping and friction all behave slightly differently when the step size changes. A ball that just clears a gap at 60 Hz may clip the edge at 30 Hz. Games that care about consistent results run their simulation on a **fixed timestep** and let rendering run as fast as the display allows. The reasoning behind this, including determinism and replays, is taught in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Here you build the three.js version. The three.js parts run in your own project, while the exercise on this page tests plain timing code.

## The accumulator

Pick a step, such as 1/60 or 1/120 of a second. Each frame, add the real frame time to an **accumulator**. While the accumulator holds at least one step, run one simulation step and subtract it. Whatever is left over (less than a step) waits for the next frame.

\`\`\`javascript
const STEP = 1 / 60;
const MAX_STEPS = 5;
let accumulator = 0;

function frame(timestamp) {
  timer.update(timestamp);
  accumulator += Math.min(timer.getDelta(), 0.25);

  let steps = 0;
  while (accumulator >= STEP && steps < MAX_STEPS) {
    savePreviousState();
    simulate(STEP);              // always the same dt
    accumulator -= STEP;
    steps++;
  }
  if (steps === MAX_STEPS) accumulator = 0;   // give up on the backlog

  const alpha = accumulator / STEP;           // 0..1, how far into the next step
  syncVisuals(alpha);
  renderer.render(scene, camera);
}
\`\`\`

\`simulate\` always receives exactly \`STEP\`. On a 144 Hz display most frames run zero or one step. On a 30 Hz display most frames run two.

## The spiral of death

Suppose simulation is slow, say 20 ms per step on a weak device. A 50 ms frame needs three steps, which take 60 ms, which makes the next frame longer and needs even more steps. Without a limit, the game freezes. \`MAX_STEPS\` breaks the spiral: after five steps the loop drops the remaining backlog. The game runs in slow motion instead of locking up, which is the better failure.

## Interpolation: smooth pictures from discrete steps

If the display runs at 144 Hz and the simulation at 60 Hz, some frames run no step at all. Drawing the latest simulated position on those frames produces visible stutter. The fix is to keep the **previous** and **current** simulated states and draw a blend between them. \`alpha\` says how far the leftover time reaches into the next step.

:::example Worked example: interpolating a rolling marble
The simulation owns plain numbers, and the mesh only displays them. Keeping game state out of the Object3D makes interpolation, testing and saving easy.

\`\`\`javascript
const marble = { prev: new THREE.Vector3(), curr: new THREE.Vector3(), vel: new THREE.Vector3() };

function savePreviousState() {
  marble.prev.copy(marble.curr);
}

function simulate(step) {
  readTilt(tiltAcceleration);        // shown below
  marble.vel.addScaledVector(tiltAcceleration, step);
  marble.vel.multiplyScalar(Math.exp(-tuning.friction * step));
  marble.curr.addScaledVector(marble.vel, step);
  resolveCollisions(marble);          // Module 4
}

function syncVisuals(alpha) {
  marbleMesh.position.lerpVectors(marble.prev, marble.curr, alpha);
}
\`\`\`

Walk through one display frame of 7 ms at 144 Hz with a 60 Hz step (16.7 ms). Say the accumulator held 12 ms. Adding 7 ms gives 19 ms, so one step runs and leaves about 2.3 ms. Alpha is 2.3 / 16.7, about 0.14, so the mesh is drawn 14% of the way from the previous to the current position. On the next frame, 9.3 ms is not enough for a step, so none runs. Alpha becomes about 0.56 and the mesh moves smoothly forwards without any new simulation.

Interpolation draws the world up to one step in the past. At 60 Hz that is about 17 ms of latency, which most games accept. Fast competitive games may use 120 Hz steps to halve it.
:::

## From tilt to acceleration

On a board tilted by a small angle, gravity pulls the marble downhill with acceleration \`g × sin(angle)\`. Turn each steering value from -1 to 1 into an angle, then into an acceleration:

\`\`\`javascript
const GRAVITY = 9.8;
const tuning = { maxTilt: 0.2, friction: 0.6 };   // radians; damping rate per second
const tiltAcceleration = new THREE.Vector3();

function readTilt(out) {
  const steer = readSteer();                      // { x, z }, each -1..1 (Module 3)
  out.x = GRAVITY * Math.sin(steer.x * tuning.maxTilt);
  out.z = GRAVITY * Math.sin(steer.z * tuning.maxTilt);
}
\`\`\`

Full tilt gives 9.8 × sin(0.2), about 1.95 m/s². A real solid ball that rolls without slipping gets 5/7 of that, so treat these numbers as tuning. Simulate in the board's **local** space, where the walls stay lined up with the axes. Then make the marble mesh a child of the board, and tilt only the picture: \`board.rotation.set(steer.z * tuning.maxTilt, 0, -steer.x * tuning.maxTilt)\` lowers the side the marble rolls towards.

## What runs where

| Per fixed step | Per rendered frame |
|---|---|
| Movement, forces, collision | Interpolating meshes from state |
| Timers that affect rules (a door that closes after 3 s) | Camera smoothing and screen shake |
| Spawning, scoring, win and lose checks | \`AnimationMixer.update(dt)\`, particles |
| Consuming gameplay actions | Polling input, the pause action, HUD updates |

Input is polled each frame and stored as actions. The next fixed step consumes them. A "jump pressed" flag must stay set until a step has used it, or a quick tap can fall between steps and be lost.

## Common mistakes

- **Passing the frame's dt into \`simulate\`.** That brings back the variable step you were removing. The simulation only ever sees \`STEP\`.
- **No step cap.** A slow device spirals into a freeze. Cap the steps and drop the backlog.
- **Interpolating without saving the previous state.** Save before each step, not once per frame, or alpha blends the wrong pair.
- **Storing state only in meshes.** Interpolation then overwrites your simulation. Keep game state in plain objects and copy it to meshes.
- **Clearing one-frame input before the step uses it.** Latch presses until a step has consumed them.`,
          keyTerms: [
            { term: "Spiral of death", definition: "A feedback loop where slow simulation steps make frames longer, which requires even more steps." },
            { term: "Interpolation alpha", definition: "Leftover accumulator time divided by the step: how far to blend from the previous state to the current one." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build the accumulator",
            prompt: `Write \`createFixedStepper(step, maxSteps)\`. It returns an object with \`advance(frameDt, simulate)\`, which:

1. adds \`frameDt\` to an internal accumulator;
2. calls \`simulate(step)\` while the accumulator holds at least one step, subtracting \`step\` each time, but never more than \`maxSteps\` times per call;
3. if it stopped because it hit \`maxSteps\`, resets the accumulator to 0;
4. returns \`{ steps, alpha }\`, where \`alpha = accumulator / step\` after stepping.

Use a small tolerance so floating-point drift does not lose a step: treat the accumulator as holding a step when \`accumulator >= step - 1e-9\`.`,
            starter: `function createFixedStepper(step, maxSteps) {
  return {
    advance(frameDt, simulate) {
      simulate(frameDt);
      return { steps: 1, alpha: 0 };
    },
  };
}
`,
            solution: `function createFixedStepper(step, maxSteps) {
  let accumulator = 0;
  return {
    advance(frameDt, simulate) {
      accumulator += frameDt;
      let steps = 0;
      while (accumulator >= step - 1e-9 && steps < maxSteps) {
        simulate(step);
        accumulator -= step;
        steps++;
      }
      if (steps === maxSteps) accumulator = 0;
      if (accumulator < 0) accumulator = 0;
      return { steps, alpha: accumulator / step };
    },
  };
}
`,
            tests: [
              { name: "one exact step", check: "(() => { const s = createFixedStepper(0.01, 5); let n = 0; const r = s.advance(0.01, () => n++); return n === 1 && r.steps === 1 && Math.abs(r.alpha) < 1e-6; })()" },
              { name: "simulate always receives the fixed step", check: "(() => { const s = createFixedStepper(0.02, 5); const seen = []; s.advance(0.05, (dt) => seen.push(dt)); return seen.length === 2 && seen.every((d) => d === 0.02); })()" },
              { name: "leftover time carries into the next frame", check: "(() => { const s = createFixedStepper(0.02, 5); let n = 0; s.advance(0.03, () => n++); const r = s.advance(0.01, () => n++); return n === 2 && r.steps === 1; })()" },
              { name: "alpha reports the fraction of a step", check: "(() => { const s = createFixedStepper(0.02, 5); const r = s.advance(0.025, () => {}); return r.steps === 1 && Math.abs(r.alpha - 0.25) < 1e-6; })()" },
              { name: "a short frame runs zero steps", check: "(() => { const s = createFixedStepper(0.02, 5); let n = 0; const r = s.advance(0.005, () => n++); return n === 0 && r.steps === 0; })()" },
              { name: "step cap drops the backlog", check: "(() => { const s = createFixedStepper(0.01, 3); let n = 0; const r = s.advance(1, () => n++); const r2 = s.advance(0, () => n++); return n === 3 && r.steps === 3 && r.alpha === 0 && r2.steps === 0; })()" },
            ],
            hints: [
              "Keep the accumulator in a variable captured by the closure, outside advance.",
              "Count steps and stop the while loop at maxSteps.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "On a 144 Hz monitor your 60 Hz-step game looks jittery, even though the simulation is correct and frames are fast.",
              prompt: "What is missing?",
              options: [
                "Interpolating meshes between the previous and current state using alpha",
                "Raising MAX_STEPS from 5 to 20 so that more steps run in each frame",
                "Passing the frame's variable dt into simulate instead of the fixed STEP value",
                "Clamping dt to 0.1 seconds",
              ],
              answer: 0,
              feedback: [
                "Correct: many 144 Hz frames run no step; without interpolation the mesh holds still on them, then jumps.",
                "The cap matters on slow devices; it does nothing for smoothness on fast ones.",
                "That reintroduces variable steps and defeats the fixed timestep.",
                "Clamping protects against hitches, not against stepping cadence.",
              ],
              explain: "With a fixed step slower than the display, frames between steps need interpolation to look smooth.",
            },
            {
              type: "multi",
              prompt: "Which of these belong in the fixed-step simulation rather than the per-frame update? Select all that apply.",
              options: ["Collision resolution", "Screen shake on the camera", "A rule that the exit opens 3 s after the last gem", "Advancing AnimationMixer for a decorative flag"],
              answers: [0, 2],
              feedback: [
                "Yes: collisions should behave identically regardless of frame rate.",
                "No: screen shake is presentation; it can run per frame.",
                "Yes: rule timers affect gameplay outcomes and belong on the fixed step.",
                "No: decorative animation is presentation and runs per frame with dt.",
              ],
              explain: "Anything that changes gameplay outcomes runs on the fixed step; presentation runs per frame.",
            },
          ],
          takeaways: [
            "Accumulate frame time and drain it in fixed steps; simulate always receives the same step size.",
            "Cap steps per frame to avoid the spiral of death, and interpolate visuals with alpha for smooth motion.",
            "Keep game state in plain objects; meshes only display it.",
          ],
        },
        {
          id: "scenes-loading-disposal",
          title: "Scenes, loading screens and disposal",
          objectives: [
            "Organise menus and levels as separate Scene objects and switch between them",
            "Show real loading progress with LoadingManager and load glTF models with GLTFLoader",
            "Dispose of geometries, materials and textures correctly when a level unloads",
          ],
          body: `three.js has no built-in idea of "levels" or "screens". A \`Scene\` is just a root Object3D, and the renderer draws whichever scene you pass to \`render\`. That freedom is useful, but it puts two jobs on you: loading assets without leaving the player staring at a blank canvas, and freeing GPU memory when a level goes away. Try the loading code in your own project, served from your local server.

## Several scenes, one renderer

A common structure is one renderer and one camera rig, with a scene per level and perhaps a small scene for a 3D title screen. Switching is just changing a variable:

\`\`\`javascript
let activeScene = titleScene;

function frame(timestamp) {
  // ...timing and updates...
  renderer.render(activeScene, camera);
}

async function enterLevel(index) {
  const next = await buildLevel(index);   // load and assemble
  const old = activeScene;
  activeScene = next;
  if (old !== titleScene) disposeLevel(old, shared);   // shared: a Set, see below
}
\`\`\`

The scene object itself costs nothing to keep. What costs memory is the GPU data behind its geometries, materials and textures.

## A loading screen with LoadingManager

Every three.js loader accepts a \`LoadingManager\`. The manager counts items as they start and finish, and calls your handlers: \`onStart(url, loaded, total)\`, \`onProgress(url, loaded, total)\`, \`onLoad()\` when everything queued has finished, and \`onError(url)\`. The counts are **items**, not bytes, and \`total\` can grow as models discover their own textures. So the progress bar can occasionally step backwards. Describe progress as "3 of 7 files", which stays honest.

\`GLTFLoader\` is an add-on, imported from \`three/addons/\`. glTF (\`.gltf\` or \`.glb\`) is the format three.js recommends for models, because it carries meshes, materials, textures, a node hierarchy and animation clips in one package.

:::example Worked example: loading a level with honest progress
\`\`\`javascript
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const bar = document.querySelector("#load-bar");      // <progress max="1">
const status = document.querySelector("#load-status"); // aria-live="polite"

const manager = new THREE.LoadingManager();
manager.onProgress = (url, loaded, total) => {
  bar.value = loaded / total;
  status.textContent = \`Loading \${loaded} of \${total} files\`;
};
manager.onError = (url) => {
  status.textContent = \`Could not load \${url}. Check your connection and try again.\`;
};

const gltfLoader = new GLTFLoader(manager);
const textureLoader = new THREE.TextureLoader(manager);

async function buildLevel(index) {
  const [gltf, floorMap] = await Promise.all([
    gltfLoader.loadAsync(\`levels/\${index}/props.glb\`),
    textureLoader.loadAsync(\`levels/\${index}/floor.webp\`),
  ]);
  floorMap.colorSpace = THREE.SRGBColorSpace;   // colour textures are sRGB
  const scene = new THREE.Scene();
  scene.add(gltf.scene);
  scene.userData.clips = gltf.animations;       // AnimationClips for Module 4
  scene.add(makeFloor(floorMap));
  return scene;
}
\`\`\`

\`loadAsync\` returns a promise, so \`Promise.all\` loads both assets in parallel, and a failed request rejects the promise for your error screen to catch. The status element is an \`aria-live\` region, so screen reader users hear progress too (Module 6). Setting \`colorSpace\` on colour textures matters because the renderer outputs sRGB by default. A colour map left in the wrong colour space looks washed out.
:::

## Removing is not freeing

\`scene.remove(mesh)\` takes the mesh out of the tree, and JavaScript can garbage-collect the object. But the **GPU buffers and textures** that three.js uploaded stay allocated until you call \`dispose()\` on the geometry, the material and each texture. Load and unload ten levels without disposing, and \`renderer.info.memory.geometries\` and \`.textures\` climb every time until the tab slows down or the context is lost.

\`\`\`javascript
function disposeLevel(root, shared = new Set()) {
  const done = new Set(shared);                // shared assets count as already handled
  const free = (resource) => {
    if (!resource || done.has(resource)) return;
    done.add(resource);
    resource.dispose();
  };
  root.traverse((obj) => {
    if (obj.isInstancedMesh) obj.dispose();    // its per-instance buffers
    if (obj.isSkinnedMesh) free(obj.skeleton);
    free(obj.geometry);
    for (const m of [obj.material].flat()) {   // one material or an array
      if (!m || done.has(m)) continue;
      for (const value of Object.values(m)) if (value?.isTexture) free(value);
      free(m);
    }
  });
}
\`\`\`

Four rules are built into that function. Materials can be arrays, so normalise them. Disposing a material does **not** dispose its textures, so look through its properties for textures. Textures from \`GLTFLoader\` may hold an \`ImageBitmap\`, which \`dispose()\` can't free. When nothing else uses the image, call \`texture.source.data?.close?.()\` after \`dispose()\`. An \`InstancedMesh\` (Module 5) also owns buffers for its instance matrices and colours, which only its own \`dispose()\` frees. And resources shared with other scenes, such as a marble material used in every level, must be skipped. A disposed resource that is still in use is re-uploaded on its next render, so nothing crashes, but you pay the upload cost again and your memory numbers become misleading. Check your work in the console: \`renderer.info.memory\` should return to the same numbers after each load-and-unload cycle. It counts geometries and textures only, so it can't show you a forgotten \`InstancedMesh.dispose()\`.

## Planning what to share

Disposal is easier when you decide up front which assets live for the whole session and which belong to one level. A small module can own the persistent set: the marble's material, a shared tile geometry, the environment lighting, and the HUD's 3D icons. Everything else is level-owned and is disposed on unload. Write that list down in code, as the \`shared\` \`Set\` you pass to \`disposeLevel\`, rather than relying on memory. If a level's own material also uses a shared texture, list that texture too.

Watch out for \`clone()\`. Cloning a loaded model with \`gltf.scene.clone()\` copies the Object3D tree but **shares** the geometries and materials with the original. That is what you want for ten identical crates, because they cost one upload. But disposing one clone's resources breaks the others' assumptions and forces a re-upload. Dispose shared resources once, when the last user goes away, or keep them in the persistent set.

When the whole game closes, for example when a single-page app navigates to another route, call \`renderer.dispose()\` and \`timer.dispose()\`, stop the loop with \`setAnimationLoop(null)\`, and remove your event listeners. Otherwise the canvas's context and every listener outlive the page section that used them.

## Common mistakes

- **Assuming \`remove\` frees memory.** Only \`dispose()\` releases GPU resources.
- **Disposing materials but not their textures.** Textures are usually the largest allocations.
- **Disposing shared assets.** Track what is shared and skip it, or reference-count.
- **Reporting progress as a percentage of bytes.** LoadingManager counts items, and the total can grow.
- **Swallowing load errors.** Catch the rejected promise and show a retry option, not an endless spinner.`,
          keyTerms: [
            { term: "LoadingManager", definition: "A three.js object that tracks items across loaders and reports start, progress, completion and errors." },
            { term: "glTF", definition: "A standard 3D transmission format (.gltf/.glb) for meshes, materials, hierarchy and animations." },
            { term: "renderer.info.memory", definition: "Counts of geometries and textures currently allocated on the GPU by the renderer." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Dispose a level exactly once",
            prompt: `Write \`disposeTree(root, keep)\` for a level tree made of plain objects (the sandbox has no three.js, so the objects imitate it). Each node may have \`children\` (array), \`geometry\`, and \`material\` (one object or an array). Geometries, materials and textures all have a \`dispose()\` method. A texture is any material property whose value has \`isTexture === true\`.

Dispose every geometry, material and texture reachable from \`root\` **exactly once**, even if several nodes share it. Skip anything in the \`keep\` Set (shared assets), and do not dispose textures of kept materials, even if another material uses them too. Return the number of \`dispose()\` calls you made.`,
            starter: `function disposeTree(root, keep) {
  let count = 0;
  function visit(node) {
    if (node.geometry) { node.geometry.dispose(); count++; }
    if (node.material) { node.material.dispose(); count++; }
    (node.children || []).forEach(visit);
  }
  visit(root);
  return count;
}
`,
            solution: `function disposeTree(root, keep) {
  const seen = new Set();
  let count = 0;
  for (const kept of keep) {
    for (const value of Object.values(kept)) {
      if (value && value.isTexture) seen.add(value); // a kept material keeps its textures
    }
  }
  function free(resource) {
    if (!resource || seen.has(resource) || keep.has(resource)) return false;
    seen.add(resource);
    resource.dispose();
    count++;
    return true;
  }
  function visit(node) {
    free(node.geometry);
    const materials = Array.isArray(node.material) ? node.material : node.material ? [node.material] : [];
    for (const m of materials) {
      if (seen.has(m) || keep.has(m)) continue;
      for (const value of Object.values(m)) {
        if (value && value.isTexture) free(value);
      }
      free(m);
    }
    (node.children || []).forEach(visit);
  }
  visit(root);
  return count;
}
`,
            tests: [
              { name: "single mesh: geometry and material", check: "(() => { const r = (o) => ({ ...o, n: 0, dispose() { this.n++; } }); const g = r({}), m = r({}); const c = disposeTree({ geometry: g, material: m }, new Set()); return c === 2 && g.n === 1 && m.n === 1; })()" },
              { name: "shared geometry disposed once", check: "(() => { const r = () => ({ n: 0, dispose() { this.n++; } }); const g = r(); const root = { children: [{ geometry: g, material: r() }, { geometry: g, material: r() }] }; const c = disposeTree(root, new Set()); return g.n === 1 && c === 3; })()" },
              { name: "material arrays are handled", check: "(() => { const r = () => ({ n: 0, dispose() { this.n++; } }); const a = r(), b = r(); const c = disposeTree({ geometry: r(), material: [a, b] }, new Set()); return a.n === 1 && b.n === 1 && c === 3; })()" },
              { name: "textures are disposed too", check: "(() => { const r = () => ({ n: 0, dispose() { this.n++; } }); const map = { isTexture: true, n: 0, dispose() { this.n++; } }; const m = { map, n: 0, dispose() { this.n++; } }; const c = disposeTree({ geometry: r(), material: m }, new Set()); return map.n === 1 && m.n === 1 && c === 3; })()" },
              { name: "kept materials and their textures survive", check: "(() => { const r = () => ({ n: 0, dispose() { this.n++; } }); const map = { isTexture: true, n: 0, dispose() { this.n++; } }; const m = { map, n: 0, dispose() { this.n++; } }; const g = r(); const c = disposeTree({ geometry: g, material: m }, new Set([m])); return m.n === 0 && map.n === 0 && g.n === 1 && c === 1; })()" },
              { name: "a material used by two nodes is disposed once", check: "(() => { const r = () => ({ n: 0, dispose() { this.n++; } }); const m = r(); const c = disposeTree({ children: [{ geometry: r(), material: m }, { geometry: r(), material: m }] }, new Set()); return m.n === 1 && c === 3; })()" },
              { name: "a texture used by two materials is disposed once", check: "(() => { const r = (o) => ({ ...o, n: 0, dispose() { this.n++; } }); const map = r({ isTexture: true }); const a = r({ map }), b = r({ map }); const c = disposeTree({ geometry: r(), material: [a, b] }, new Set()); return map.n === 1 && a.n === 1 && b.n === 1 && c === 4; })()" },
              { name: "a kept geometry and a kept texture survive", check: "(() => { const r = (o) => ({ ...o, n: 0, dispose() { this.n++; } }); const g = r(), map = r({ isTexture: true }), m = r({ map }); const c = disposeTree({ geometry: g, material: m }, new Set([g, map])); return g.n === 0 && map.n === 0 && m.n === 1 && c === 1; })()" },
              { name: "a kept material's texture survives in another material", check: "(() => { const r = (o) => ({ ...o, n: 0, dispose() { this.n++; } }); const map = r({ isTexture: true }), kept = r({ map }), own = r({ map }); const c = disposeTree({ material: [own, kept] }, new Set([kept])); return map.n === 0 && kept.n === 0 && own.n === 1 && c === 1; })()" },
            ],
            hints: [
              "A Set of already-disposed resources prevents double disposal.",
              "Normalise material to an array, then scan Object.values(material) for isTexture.",
              "Before you walk the tree, mark the textures of kept materials as ones to skip.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "After loading and unloading the same level five times, renderer.info.memory.textures has grown from 12 to 52. What is the most likely cause?",
              options: [
                "Materials are disposed, but the textures they reference are not",
                "The LoadingManager counts every texture twice when a level is reloaded",
                "The old scene is still being rendered somewhere after it was removed",
                "Textures are loaded in parallel with Promise.all",
              ],
              answer: 0,
              feedback: [
                "Correct: material.dispose() does not free its maps; eight textures leak per cycle.",
                "LoadingManager counts progress; it does not affect GPU memory counters.",
                "If the old scene were still drawn you would see it; info.memory counts allocations, not draws.",
                "Loading in parallel changes timing, not how many textures stay allocated.",
              ],
              explain: "Textures must be disposed explicitly. Scan each material's properties for textures before disposing the material.",
            },
            {
              type: "fill",
              prompt: "GLTFLoader is an add-on, imported from `\"three/addons/loaders/____\"`.",
              accept: ["GLTFLoader.js"],
              explain: "Add-ons live under three/addons/ (examples/jsm in the package). The loader's file is loaders/GLTFLoader.js.",
            },
          ],
          takeaways: [
            "A Scene is just a root object; switch levels by rendering a different scene.",
            "LoadingManager reports item counts across loaders; use it for honest loading screens and error handling.",
            "remove() does not free GPU memory: dispose geometries, materials, their textures and every InstancedMesh once, skipping shared assets.",
          ],
          resources: [
            { title: "How to dispose of objects (three.js manual)", url: "https://threejs.org/manual/#en/how-to-dispose-of-objects", note: "What needs dispose() and why" },
            { title: "Loading 3D models (three.js manual)", url: "https://threejs.org/manual/#en/loading-3d-models", note: "glTF and GLTFLoader" },
            { title: "LoadingManager (three.js docs)", url: "https://threejs.org/docs/pages/LoadingManager.html", note: "onStart, onProgress, onLoad, onError" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            prompt: "Complete the frame callback so all systems share one time measurement this frame.",
            language: "text",
            code: `function frame(timestamp) {
  timer.____(timestamp);
  const dt = Math.min(timer.getDelta(), 0.1);
  update(dt);
  renderer.render(scene, camera);
}`,
            accept: ["update"],
            explain: "THREE.Timer must be updated once per frame, before getDelta or getElapsed are read.",
          },
          {
            type: "scenario",
            scenario: "On a low-end laptop, a busy level makes each simulation step take about 25 ms. After a few seconds the game stops responding entirely, and the browser offers to stop the page.",
            prompt: "Which change fixes the freeze while keeping the fixed timestep?",
            options: [
              "Cap the steps per frame and drop the leftover backlog",
              "Pass the frame's variable dt into simulate so each frame needs one call",
              "Lower renderer.setPixelRatio to 1 on that laptop",
              "Remove the dt clamp so that the accumulator empties faster",
            ],
            answer: 0,
            feedback: [
              "Correct: this breaks the spiral of death; the game slows down instead of freezing.",
              "That abandons the fixed step and changes how collisions behave.",
              "Fewer pixels help rendering, but the simulation steps are what is spiralling.",
              "Removing the clamp makes each frame request even more steps.",
            ],
            explain: "When steps cost more than real time, an uncapped accumulator grows without end. Capping steps per frame trades accuracy for responsiveness.",
          },
          {
            type: "debug",
            prompt: "This unload function leaks GPU memory for every textured material. Click the line that causes the leak.",
            language: "javascript",
            code: `function unload(level) {
  level.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.geometry.dispose();
    obj.material.dispose();
  });
  scene.remove(level);
}`,
            answerLine: 5,
            fix: "for (const v of Object.values(obj.material)) if (v && v.isTexture) v.dispose(); obj.material.dispose();",
            explain: "material.dispose() does not dispose the textures the material references. Dispose each texture as well, and handle material arrays.",
          },
          {
            type: "single",
            prompt: "Why might a LoadingManager progress bar briefly move backwards?",
            options: [
              "total counts items and can grow as a model requests its textures",
              "onProgress reports bytes, which are recounted after decompression",
              "Each loader resets the manager when its own file finishes",
              "Promise.all reorders the loaders and restarts the count",
            ],
            answer: 0,
            feedback: [
              "Correct: a glTF file can add its texture files to the queue after it starts loading.",
              "LoadingManager reports item counts, not bytes.",
              "Loaders report items to the manager; they do not reset it.",
              "Promise.all only waits; it does not touch the manager's counts.",
            ],
            explain: "loaded/total are item counts. When new items join the queue, total grows and the fraction can drop.",
          },
          {
            type: "order",
            prompt: "Order the steps for switching from level 1 to level 2 without leaking memory or showing a blank frame.",
            items: [
              "Show the loading overlay and announce it",
              "Load level 2's assets through the LoadingManager",
              "Build level 2's scene from the loaded assets",
              "Make level 2 the scene passed to renderer.render",
              "Dispose level 1's unshared resources and hide the overlay",
            ],
            explain: "Load and build the new level while the old one (or the overlay) is still showing, switch, and only then dispose of the old level, which is no longer rendered. Once the switch is made, it doesn't matter whether you dispose or hide the overlay first.",
          },
          {
            type: "multi",
            prompt: "Which statements about THREE.Timer in r187 are true? Select all that apply.",
            options: [
              "getDelta() and getElapsed() return seconds",
              "After timer.connect(document), hidden-tab time does not produce a huge delta",
              "You call update() once per frame before reading delta",
              "Each getDelta() call resets the measurement, like Clock did",
              "getDelta() returns milliseconds, like the rAF timestamp",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: both are in seconds.",
              "Yes: it uses the Page Visibility API and resets when the page becomes visible.",
              "Yes: update() advances time; reads after it are stable for that frame.",
              "No: that was Clock's design flaw; Timer reads are stable until the next update().",
              "No: the timestamp you pass in is in milliseconds, but Timer converts and reports seconds.",
            ],
            explain: "Timer splits update from reading, works in seconds, and can ignore hidden-page time.",
          },
        ],
      },
    },
    {
      id: "input-and-interaction",
      title: "Input and interaction",
      summary: "Turn keyboard, pointer and gamepad input into named game actions, use Pointer Lock for mouse-look, and pick 3D objects with Raycaster.",
      lessons: [
        {
          id: "keyboard-pointer-actions",
          title: "Keyboard and pointer input mapped to actions",
          objectives: [
            "Read keyboard input by physical key with KeyboardEvent.code and handle focus and blur",
            "Handle pointer drags with pointer events and pointer capture",
            "Map raw input to named actions with held and just-pressed states",
          ],
          body: `three.js has no input system. Input comes straight from the browser's DOM events, which is good news: everything you know from [JavaScript Fundamentals](#/course/javascript-fundamentals) applies. The game-specific part is what you do with the events. Gameplay code should never ask "is the W key down?". It should ask "is the player steering forward?". The layer that answers that question is an **action map**. Remapping, buffering and coyote time are design topics owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson builds the browser plumbing they sit on. Test the input code in your own project page, with the browser tab focused.

## Keyboard: code, not key

A \`keydown\` event has two names for the key. \`event.key\` is the character it produces, which depends on the keyboard layout: the key in the W position types "z" on a French AZERTY keyboard. \`event.code\` names the **physical key**, such as \`"KeyW"\`, \`"ArrowLeft"\` or \`"Space"\`, whatever the layout. For movement keys, bind to \`code\` so the WASD cluster stays in the same place for everyone. For text entry, such as naming a save file, use \`key\`.

Holding a key fires repeated \`keydown\` events with \`event.repeat === true\`. Ignore repeats for "just pressed" logic, or one held key becomes a stream of jumps.

Two more details catch many games. First, **focus**: key events go to the focused element. A canvas is not focusable unless you give it \`tabindex="0"\`, and the official manual shows how to do that. Listening on the canvas suits a game that is one part of a larger page. Listening on \`window\` is simpler for full-page games. Second, **blur**: if the player holds a key and switches windows, the \`keyup\` never arrives and the key stays "stuck". Clear all held keys on the window's \`blur\` event.

Call \`preventDefault()\` only for keys the game uses, and only when nothing else needs them. That stops arrow keys and the space bar scrolling the page, but leaves Tab free so keyboard users can still move focus out of the game. A listener on \`window\` also sees keys meant for a focused button or text box. Leave those alone, or Space stops pressing your Resume button and a name field loses its letters.

## Pointer events

Pointer events (\`pointerdown\`, \`pointermove\`, \`pointerup\`, \`pointercancel\`) cover mouse, pen and touch with one set of handlers. For drags, call \`canvas.setPointerCapture(event.pointerId)\` on \`pointerdown\`, so moves keep arriving even when the pointer leaves the canvas. Add \`touch-action: none\` to the canvas's CSS, or the browser treats a touch drag as a page scroll or pinch zoom and sends \`pointercancel\`.

## The action map

:::example Worked example: a hover-skiff's controls
A skiff steers left and right, boosts, and pauses. Each action can be bound to several keys, and the pointer can steer too.

\`\`\`javascript
const bindings = {
  steerLeft:  ["KeyA", "ArrowLeft"],
  steerRight: ["KeyD", "ArrowRight"],
  boost:      ["Space", "ShiftLeft"],
  pause:      ["Escape", "KeyP"],
};
const held = new Set();          // physical codes currently down
const pressed = new Set();       // actions pressed since the last step consumed them

const actionFor = (code) => Object.keys(bindings).find((a) => bindings[a].includes(code));

const CONTROLS = "button, input, select, textarea, a[href], [contenteditable]";

window.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;   // browser and system shortcuts
  const action = actionFor(e.code);
  if (!action) return;            // not ours: let the browser handle it
  const onControl = e.target instanceof Element && e.target.closest(CONTROLS);
  if (onControl && e.code !== "Escape") return;     // buttons and text boxes keep their keys
  e.preventDefault();
  if (!e.repeat) pressed.add(action);
  held.add(e.code);
});
window.addEventListener("keyup", (e) => held.delete(e.code));
window.addEventListener("blur", () => held.clear());

const isHeld = (action) => bindings[action].some((code) => held.has(code));
const consumePressed = (action) => pressed.delete(action);  // true once per press

const canvas = renderer.domElement;   // the canvas three.js made in Module 1
let pointerSteer = 0;             // -1..1 from a horizontal drag
canvas.addEventListener("pointerdown", (e) => canvas.setPointerCapture(e.pointerId));
canvas.addEventListener("pointermove", (e) => {
  if (!canvas.hasPointerCapture(e.pointerId)) return;
  const rect = canvas.getBoundingClientRect();
  pointerSteer = ((e.clientX - rect.left) / rect.width) * 2 - 1;
});
const releasePointer = () => { pointerSteer = 0; };
canvas.addEventListener("pointerup", releasePointer);
canvas.addEventListener("pointercancel", releasePointer);   // the browser took the drag away

function readSteer() {
  const keys = (isHeld("steerRight") ? 1 : 0) - (isHeld("steerLeft") ? 1 : 0);
  return keys !== 0 ? keys : pointerSteer;     // keyboard wins when both are used
}
\`\`\`

Gameplay now reads \`readSteer()\` and \`consumePressed("pause")\` and never sees a key code. Holding both A and Left Arrow and releasing one still steers, because \`isHeld\` asks whether **any** bound key is down. That is also why \`held\` stores codes rather than actions. Remapping becomes a matter of editing \`bindings\` and saving it to \`localStorage\`.
:::

The marble game tilts on two axes. Add two actions, and replace \`readSteer\` with a version that returns both:

\`\`\`javascript
bindings.tiltAway = ["KeyW", "ArrowUp"];
bindings.tiltTowards = ["KeyS", "ArrowDown"];
let pointerTilt = 0;    // set from clientY and rect.height in pointermove, reset on release

function readSteer() {
  const x = (isHeld("steerRight") ? 1 : 0) - (isHeld("steerLeft") ? 1 : 0);
  const z = (isHeld("tiltTowards") ? 1 : 0) - (isHeld("tiltAway") ? 1 : 0);
  return { x: x !== 0 ? x : pointerSteer, z: z !== 0 ? z : pointerTilt };
}
\`\`\`

The gamepad code in the next lesson returns \`y\` positive for forwards, so its \`z\` is \`-y\`.

\`pressed\` is latched until consumed, which matters with the fixed-step loop from Module 2. A press that arrives between two steps waits for the next step instead of being lost.

## Mixing devices and showing controls

Players switch devices mid-session: they start on the keyboard, pick up a controller, then click a menu with the mouse. Merge every source into the same actions and decide which one wins when two are active. \`readSteer\` above lets the keyboard win; other games follow whichever device was used last. Track which device was used last, so on-screen prompts can say "Press Space" or "Press the bottom face button" to match it. Keep prompts in HTML so they stay sharp and readable at any pixel ratio. To name a key as it is printed on the player's keyboard, use \`navigator.keyboard.getLayoutMap()\` where the browser has it (it is experimental and not in every browser). Otherwise remember \`event.key\` from the last press of that code.

Write the bindings table as data, not as scattered \`if\` statements. The same table then drives the key handler, the settings screen that lets players rebind actions, and the help overlay that lists current controls, so the three can never disagree. When a player rebinds, refuse duplicates or ask which action should keep the key, because one key silently driving two actions is a bug that is hard to spot.

## Common mistakes

- **Binding to \`event.key\` for movement.** AZERTY and Dvorak players get scattered controls. Use \`event.code\`.
- **Not clearing on blur.** A key held during alt-tab stays down forever.
- **Treating repeats as presses.** Check \`event.repeat\` before latching a just-pressed action.
- **Calling \`preventDefault\` on every key.** Tab, browser shortcuts, focused buttons and assistive technology break. Prevent only bound keys, and skip events that belong to a control or carry Ctrl, Alt or Cmd.
- **Forgetting \`touch-action: none\`.** Touch drags scroll the page and cancel your pointer.
- **Clearing pressed actions every frame.** With a fixed step, a tap can fall between steps. Clear on consume.`,
          keyTerms: [
            { term: "KeyboardEvent.code", definition: "The physical key identifier (such as \"KeyW\"), independent of keyboard layout." },
            { term: "Pointer capture", definition: "Routing all of a pointer's events to one element until release, via setPointerCapture." },
            { term: "Action map", definition: "A table that binds raw inputs to named game actions so gameplay never reads devices directly." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build an action map",
            prompt: `Write \`createActionMap(bindings)\`, where \`bindings\` maps action names to arrays of key codes. Return an object with:

- \`keyDown(code, repeat)\`: marks the code held; if \`repeat\` is false and the code is bound, latch the action as pressed.
- \`keyUp(code)\`: releases the code.
- \`isHeld(action)\`: true while **any** code bound to the action is held.
- \`consumePressed(action)\`: returns true once per latched press, then false until the next non-repeat press.
- \`clear()\`: releases all held codes (for window blur). Latched presses are kept.

The starter tracks held actions instead of codes, so releasing one of two bound keys wrongly releases the action.`,
            starter: `function createActionMap(bindings) {
  const held = new Set();
  const pressed = new Set();
  const actionOf = (code) => Object.keys(bindings).find((a) => bindings[a].includes(code));
  return {
    keyDown(code, repeat) { const a = actionOf(code); if (a) { held.add(a); pressed.add(a); } },
    keyUp(code) { const a = actionOf(code); if (a) held.delete(a); },
    isHeld(action) { return held.has(action); },
    consumePressed(action) { return pressed.has(action); },
    clear() { held.clear(); },
  };
}
`,
            solution: `function createActionMap(bindings) {
  const held = new Set();
  const pressed = new Set();
  const actionOf = (code) => Object.keys(bindings).find((a) => bindings[a].includes(code));
  return {
    keyDown(code, repeat) {
      held.add(code);
      const a = actionOf(code);
      if (a && !repeat) pressed.add(a);
    },
    keyUp(code) { held.delete(code); },
    isHeld(action) { return (bindings[action] || []).some((c) => held.has(c)); },
    consumePressed(action) { return pressed.delete(action); },
    clear() { held.clear(); },
  };
}
`,
            tests: [
              { name: "a bound key holds its action", check: "(() => { const m = createActionMap({ left: ['KeyA', 'ArrowLeft'] }); m.keyDown('KeyA', false); return m.isHeld('left'); })()" },
              { name: "releasing one of two bound keys keeps the action held", check: "(() => { const m = createActionMap({ left: ['KeyA', 'ArrowLeft'] }); m.keyDown('KeyA', false); m.keyDown('ArrowLeft', false); m.keyUp('KeyA'); return m.isHeld('left'); })()" },
              { name: "consumePressed is true only once", check: "(() => { const m = createActionMap({ jump: ['Space'] }); m.keyDown('Space', false); return m.consumePressed('jump') === true && m.consumePressed('jump') === false; })()" },
              { name: "auto-repeat does not create new presses", check: "(() => { const m = createActionMap({ jump: ['Space'] }); m.keyDown('Space', false); m.consumePressed('jump'); m.keyDown('Space', true); m.keyDown('Space', true); return m.consumePressed('jump') === false && m.isHeld('jump'); })()" },
              { name: "a press survives until consumed, even after release", check: "(() => { const m = createActionMap({ pause: ['Escape'] }); m.keyDown('Escape', false); m.keyUp('Escape'); return !m.isHeld('pause') && m.consumePressed('pause'); })()" },
              { name: "clear releases held keys", check: "(() => { const m = createActionMap({ left: ['KeyA'] }); m.keyDown('KeyA', false); m.clear(); return !m.isHeld('left'); })()" },
              { name: "clear keeps latched presses", check: "(() => { const m = createActionMap({ jump: ['Space'] }); m.keyDown('Space', false); m.clear(); return !m.isHeld('jump') && m.consumePressed('jump') === true; })()" },
              { name: "unbound keys are ignored safely", check: "(() => { const m = createActionMap({ left: ['KeyA'] }); m.keyDown('KeyQ', false); return !m.isHeld('left') && m.consumePressed('left') === false; })()" },
            ],
            hints: [
              "Store held key codes, and derive isHeld from the bindings list.",
              "Set.prototype.delete returns true if the item was present, which is exactly consume semantics.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A player on a French AZERTY keyboard reports that moving forward requires the Z key in your WASD game, but they find your on-screen hint 'Press W' confusing. Which binding approach keeps the physical layout and lets the hint show the right letter?",
              options: [
                "Bind to event.code (\"KeyW\") and label hints separately from the binding",
                "Bind to event.key (\"w\"), and ask AZERTY players to switch their keyboard layout",
                "Bind to the legacy event.keyCode number 87, which matches every keyboard layout",
                "Bind to both event.key \"w\" and \"z\", and accept that Z then also moves forward on QWERTY",
              ],
              answer: 0,
              feedback: [
                "Correct: code keeps the physical position; the label is a separate display question.",
                "Asking players to change OS settings is a poor fix, and key-based bindings move the keys around.",
                "keyCode is deprecated and is layout-dependent in practice.",
                "This creates a stray forward key on other layouts and does not scale to the other three keys.",
              ],
              explain: "Bind movement to physical keys with event.code. What the hint displays is a separate concern. Read the letter with navigator.keyboard.getLayoutMap() where the browser has it; otherwise remember event.key from the last press of that code.",
            },
            {
              type: "single",
              prompt: "A player holds the right arrow, alt-tabs to a chat window, releases the key there, and returns. The ship keeps turning right. What fixes it?",
              options: [
                "Clear all held keys in a window blur listener",
                "Call preventDefault on every keyup event",
                "Use keypress instead of keydown and keyup",
                "Give the canvas tabindex=\"0\" so it keeps focus",
              ],
              answer: 0,
              feedback: [
                "Correct: the keyup went to another window, so the game never saw it.",
                "preventDefault cannot deliver an event that went to a different window.",
                "keypress is deprecated and has the same focus problem.",
                "The canvas cannot keep focus while another application is active.",
              ],
              explain: "When the page loses focus it stops receiving key events, so release everything on blur.",
            },
          ],
          takeaways: [
            "Bind movement to event.code, ignore auto-repeat for presses, and clear held keys on blur.",
            "Use pointer events with setPointerCapture and touch-action: none for drags.",
            "Gameplay reads named actions; latch presses until a fixed step consumes them.",
          ],
          resources: [
            { title: "KeyboardEvent.code (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code", note: "Physical key identifiers" },
            { title: "Pointer events (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events", note: "Pointer capture and touch-action" },
            { title: "three.js tips: keyboard input from a canvas", url: "https://threejs.org/manual/#en/tips#tabindex", note: "Making a canvas focusable" },
          ],
        },
        {
          id: "gamepad-and-pointer-lock",
          title: "Gamepads, dead zones and Pointer Lock",
          objectives: [
            "Poll the Gamepad API each frame and read the standard mapping",
            "Apply a radial dead zone to analogue sticks",
            "Use the Pointer Lock API for mouse-look and handle its release",
          ],
          body: `Keyboard and pointer events arrive as events. Two other input sources work differently. Gamepads are **polled**: you ask for their state every frame. Pointer Lock changes what mouse events mean: instead of a cursor position, you get raw movement. Both are standard browser APIs, documented on MDN, and both slot into the action map from the previous lesson. A gamepad or a locked pointer has to be tested in your own project in the browser, not on this page.

## The Gamepad API

\`navigator.getGamepads()\` returns an array with one slot per connected controller, some of which may be \`null\`. Each \`Gamepad\` object has \`buttons\` (each with \`pressed\` and an analogue \`value\` from 0 to 1) and \`axes\` (numbers from -1 to 1). Read them inside your frame callback, because the values are snapshots and no event fires when a stick moves.

Browsers expose gamepads only after the player presses a button while the page is visible, which prevents sites fingerprinting connected devices. The \`gamepadconnected\` event fires at that moment, so it is a good time to show "Controller connected" in your HUD.

When \`gamepad.mapping === "standard"\`, the W3C Gamepad specification fixes the layout. \`buttons[0]\` is the bottom button of the right cluster, \`buttons[9]\` is the right button of the centre cluster (usually labelled Start or Menu), \`axes[0]\` is the left stick's horizontal axis (negative left) and \`axes[1]\` is its **vertical axis, negative up and positive down**. That last detail surprises people. Pushing the stick forward gives a negative number, so invert it if "forward" is positive in your game. For controllers without a standard mapping, offer remapping rather than guessing.

## Dead zones

Analogue sticks rarely rest at exactly zero. A worn stick might report (0.06, -0.04) while untouched, which slowly drifts a character across the screen. A **dead zone** ignores small values. Do it **radially**, on the stick's length, not on each axis separately. Per-axis dead zones snap diagonal movement towards the axes, which players feel as "sticky" eight-way steering.

A good dead zone also **rescales** the remaining range, so output starts at 0 at the edge of the dead zone instead of jumping straight to 0.2. An outer threshold treats anything past about 0.95 as full deflection, because many sticks never quite reach 1.

:::example Worked example: a gamepad feeding the action map
\`\`\`javascript
const INNER = 0.15, OUTER = 0.95;

function readStick(x, y) {
  const len = Math.hypot(x, y);
  if (len < INNER) return { x: 0, y: 0 };
  const scaled = Math.min((len - INNER) / (OUTER - INNER), 1);
  return { x: (x / len) * scaled, y: (y / len) * scaled };
}

let startWasDown = false;

function pollGamepad() {
  const pad = navigator.getGamepads().find((p) => p && p.connected);
  if (!pad || pad.mapping !== "standard") return { x: 0, y: 0 };
  const stick = readStick(pad.axes[0], pad.axes[1]);
  const startDown = pad.buttons[9].pressed;
  if (startDown && !startWasDown) pressed.add("pause");   // edge, not level
  startWasDown = startDown;
  return { x: stick.x, y: -stick.y };                        // make up positive
}
\`\`\`

Trace a stick resting at (0.06, -0.04). Its length is about 0.072, below 0.15, so the output is exactly zero and nothing drifts. Now push it halfway diagonally, to roughly (0.35, -0.35). The length is about 0.495, which rescales to (0.495 - 0.15) / 0.8, about 0.43. The direction is unchanged, so diagonal steering stays diagonal. The pause button adds to the same \`pressed\` set as the keyboard, and it uses **edge detection**: since polling gives a level (held or not), the code compares it with the previous frame to create one press per push, just like ignoring keyboard auto-repeat.
:::

## Pointer Lock for mouse-look

First-person and over-the-shoulder cameras need unlimited mouse movement: the cursor must not hit the screen edge. Call \`canvas.requestPointerLock()\` from a user gesture such as a click. While locked, the cursor is hidden and \`mousemove\` and \`pointermove\` events report \`movementX\` and \`movementY\`, the distance moved since the last event.

\`\`\`javascript
canvas.addEventListener("click", () => canvas.requestPointerLock());
document.addEventListener("pointerlockchange", () => {
  const locked = document.pointerLockElement === canvas;
  if (!locked && game.state === "playing") game.pause();   // Esc released the lock
});
document.addEventListener("pointermove", (e) => {
  if (document.pointerLockElement !== canvas) return;
  yaw -= e.movementX * settings.lookSensitivity;
  pitch = Math.max(-1.4, Math.min(1.4, pitch - e.movementY * settings.lookSensitivity));
});
\`\`\`

The browser always lets the player press **Escape** to leave Pointer Lock, and your page cannot block it. Treat losing the lock as "pause and show the menu". MDN notes that a promise-returning version of \`requestPointerLock()\` is newer and not supported everywhere, so rely on the \`pointerlockchange\` and \`pointerlockerror\` events, which every implementation fires. three.js also ships a \`PointerLockControls\` add-on that wraps this pattern for first-person cameras.

## Common mistakes

- **Waiting for gamepad events for stick movement.** Only connect and disconnect are events. Poll every frame.
- **Forgetting the y axis points down.** Forward on the stick is negative \`axes[1]\`.
- **Per-axis dead zones.** Diagonals stick to the axes. Use a radial dead zone and rescale.
- **Treating a held button as repeated presses.** Detect the edge from not pressed to pressed.
- **Fighting Escape in Pointer Lock.** You cannot intercept it. Pause when the lock is lost and give a clear "click to resume".
- **Requesting the lock without a user gesture.** The browser refuses and fires \`pointerlockerror\`.`,
          keyTerms: [
            { term: "Standard mapping", definition: "The W3C Gamepad layout where button and axis indices have fixed meanings." },
            { term: "Radial dead zone", definition: "Ignoring stick input whose length is below a threshold, then rescaling the rest." },
            { term: "Pointer Lock", definition: "A browser mode that hides the cursor and reports relative mouse movement for camera control." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A radial dead zone",
            prompt: `Write \`radialDeadzone(x, y, inner, outer)\` that returns \`{ x, y }\`:

- If the stick's length \`Math.hypot(x, y)\` is below \`inner\`, return \`{ x: 0, y: 0 }\`.
- Otherwise rescale the length to \`(len - inner) / (outer - inner)\`, clamped to at most 1, and keep the original direction.

The starter applies the dead zone per axis and does not rescale, which makes diagonals sticky.`,
            starter: `function radialDeadzone(x, y, inner, outer) {
  return {
    x: Math.abs(x) < inner ? 0 : x,
    y: Math.abs(y) < inner ? 0 : y,
  };
}
`,
            solution: `function radialDeadzone(x, y, inner, outer) {
  const len = Math.hypot(x, y);
  if (len < inner) return { x: 0, y: 0 };
  const scaled = Math.min((len - inner) / (outer - inner), 1);
  return { x: (x / len) * scaled, y: (y / len) * scaled };
}
`,
            tests: [
              { name: "resting drift becomes zero", check: "(() => { const r = radialDeadzone(0.06, -0.04, 0.15, 0.95); return r.x === 0 && r.y === 0; })()" },
              { name: "just past the inner edge is near zero", check: "(() => { const r = radialDeadzone(0.16, 0, 0.15, 0.95); return r.x > 0 && r.x < 0.02; })()" },
              { name: "beyond the outer edge is full deflection", check: "(() => { const r = radialDeadzone(0, -0.98, 0.15, 0.95); return Math.abs(r.y + 1) < 1e-9 && Math.abs(r.x) < 1e-9; })()" },
              { name: "uses the limits it is given", check: "(() => { const r = radialDeadzone(0.5, 0, 0.2, 0.8); return Math.abs(r.x - 0.5) < 1e-9 && Math.abs(r.y) < 1e-9; })()" },
              { name: "diagonal keeps its direction and rescales its length", check: "(() => { const r = radialDeadzone(0.35, -0.35, 0.15, 0.95); const expected = (Math.hypot(0.35, 0.35) - 0.15) / 0.8; return Math.abs(r.x + r.y) < 1e-9 && Math.abs(Math.hypot(r.x, r.y) - expected) < 1e-9; })()" },
              { name: "a small diagonal is not cut to one axis", check: "(() => { const r = radialDeadzone(0.12, 0.12, 0.15, 0.95); return r.x > 0 && r.y > 0; })()" },
            ],
            hints: [
              "Compute the length once with Math.hypot.",
              "Divide x and y by the length to get the direction, then multiply by the rescaled length.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "On a standard-mapped gamepad, the player pushes the left stick fully forward. What does axes[1] report?",
              options: ["About -1", "About +1", "0, because forward uses axes[3]", "1 in buttons[12] instead of an axis value"],
              answer: 0,
              feedback: [
                "Correct: the vertical axis is negative up and positive down.",
                "That is the value for pulling the stick back.",
                "axes[3] is the right stick's vertical axis.",
                "buttons[12] is the d-pad up button, not the stick.",
              ],
              explain: "In the standard mapping, axes[1] is the left stick's vertical axis, negative up and positive down.",
            },
            {
              type: "scenario",
              scenario: "Your first-person prototype uses Pointer Lock. Playtesters press Escape to reach your pause menu, but the game keeps running with the cursor visible and the camera frozen.",
              prompt: "What should the game do?",
              options: [
                "Listen for pointerlockchange and pause when the canvas loses the lock",
                "Call preventDefault on Escape so the lock is never released",
                "Re-request the lock immediately inside the keydown handler",
                "Poll document.pointerLockElement only when the player clicks",
              ],
              answer: 0,
              feedback: [
                "Correct: Escape always releases the lock; treat that as the pause signal.",
                "Browsers do not allow pages to block leaving Pointer Lock.",
                "Requests outside a fresh user gesture are refused, and trapping the player is hostile.",
                "Waiting for a click leaves the game running unpaused in the meantime.",
              ],
              explain: "The browser owns Escape in Pointer Lock. Use pointerlockchange to detect the release and pause the game.",
            },
          ],
          takeaways: [
            "Poll navigator.getGamepads() every frame; in the standard mapping axes[1] is negative when pushed up.",
            "Use a radial dead zone with rescaling, and edge detection for button presses.",
            "Request Pointer Lock from a gesture, read movementX/Y, and pause when pointerlockchange reports the lock is gone.",
          ],
          resources: [
            { title: "Gamepad API (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API", note: "Polling, events and the standard mapping" },
            { title: "Pointer Lock API (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API", note: "requestPointerLock, movementX/Y and events" },
          ],
        },
        {
          id: "raycaster-picking",
          title: "Picking objects with Raycaster",
          objectives: [
            "Convert a pointer position into normalised device coordinates",
            "Pick objects with Raycaster.setFromCamera and intersectObjects",
            "Intersect a ray with a ground plane without testing any meshes",
          ],
          body: `"Which object did the player click?" is one of the first questions a 3D game asks, and the answer is a **ray**. Imagine a line from the camera through the pointer, out into the scene. The first object it hits is the one under the cursor. three.js's \`Raycaster\` builds that ray and tests it against meshes for you. The part you must get right is the coordinate conversion. Run the picking code in your own three.js project, where there is a canvas to point at.

## From pointer to NDC

\`Raycaster.setFromCamera(coords, camera)\` expects **normalised device coordinates** (NDC): x from -1 at the left edge to +1 at the right edge, and y from -1 at the **bottom** to +1 at the **top**. Pointer events give CSS pixels from the top-left of the viewport, with y growing **downwards**. So the conversion flips y:

\`\`\`javascript
const ndc = new THREE.Vector2();

function toNdc(event) {
  const rect = canvas.getBoundingClientRect();     // CSS pixels, not canvas.width
  ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  return ndc;
}
\`\`\`

Use the canvas's rectangle, not the window size, because the canvas may sit inside a page. Use CSS pixels, not \`canvas.width\`, which includes the pixel ratio (Module 1).

## Casting and reading hits

\`\`\`javascript
const raycaster = new THREE.Raycaster();
const pickables = [];          // only things the player can select

canvas.addEventListener("pointerdown", (event) => {
  raycaster.setFromCamera(toNdc(event), camera);
  const hits = raycaster.intersectObjects(pickables, false);
  if (hits.length > 0) select(hits[0].object);
});
\`\`\`

\`intersectObjects\` returns every hit **sorted by distance**, nearest first. Each hit records the \`distance\`, the world-space \`point\`, the \`object\`, the \`face\` and, for an \`InstancedMesh\`, the \`instanceId\` of the copy that was hit. The second argument says whether to test descendants recursively. Testing a curated \`pickables\` list rather than \`scene.children\` is faster, and it stops the ray "hitting" the floor, a particle or the sky dome first. \`raycaster.far\` limits the distance, and \`raycaster.layers\` restricts which layers are tested.

Raycasting tests triangles on the CPU, so complex meshes are expensive. A common trick is an invisible, simple **proxy** for picking. For example, a low-poly box with \`visible = false\` parented to a detailed statue. Raycaster still tests invisible meshes if you pass them in directly, so the proxy works while the detailed mesh is never tested.

## Rays without meshes: the ground plane

Many games only need to know where the pointer meets the ground, for example to place a tower or move a unit. You don't need any mesh for that. A ray is \`origin + t × direction\`. For a horizontal plane at height \`h\`, solve \`origin.y + t × direction.y = h\` for \`t\`:

\`\`\`javascript
const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);   // y = 0
const target = new THREE.Vector3();

raycaster.setFromCamera(toNdc(event), camera);
if (raycaster.ray.intersectPlane(ground, target)) placeMarker(target);
\`\`\`

\`Ray.intersectPlane\` returns \`null\` when the ray is parallel to the plane or the plane is behind the ray's origin. The arithmetic is cheap enough to run on every \`pointermove\`.

:::example Worked example: a build cursor on a grid
In an original tower-builder prototype, the player hovers over a 1 m grid and a ghost block snaps to the cell under the pointer.

\`\`\`javascript
canvas.addEventListener("pointermove", (event) => {
  raycaster.setFromCamera(toNdc(event), camera);
  if (!raycaster.ray.intersectPlane(ground, target)) { ghost.visible = false; return; }
  const cellX = Math.floor(target.x) + 0.5;
  const cellZ = Math.floor(target.z) + 0.5;
  ghost.position.set(cellX, 0.5, cellZ);
  ghost.visible = isInsideBoard(cellX, cellZ);
});
\`\`\`

Suppose the camera is at (0, 10, 10) and the ray direction is (0.1, -0.8, -0.59) (already normalised, approximately). Then \`t = (0 - 10) / -0.8 = 12.5\`, giving a hit at x = 1.25 and z = 10 - 0.59 × 12.5 = 2.625. The cell centre is (1.5, 2.5). No triangles were tested at all.
:::

## Hover feedback without wasted work

Hover highlighting makes picking feel responsive, but \`pointermove\` can fire more often than frames are drawn. Store the latest pointer position in the event handler and do the raycast once per frame in your loop instead. Keep track of the currently hovered object, and change its material or outline only when the hovered object actually changes, not on every move. Two objects can share one material, so highlighting by changing \`material.color\` recolours both. Swap to a separate highlight material, or add an outline mesh, instead.

When the camera moves while the pointer is still, what is under the cursor changes even though no event fires. The once-per-frame raycast handles that case automatically, which is another reason to prefer it.

## Picking needs a keyboard path

Pointer picking is not usable by everyone. If selecting objects is part of play, also let players cycle through targets with keys (for example Q and E, leaving Tab free for moving focus) and show the current target with an outline and an HTML label. Module 6 returns to this.

## Common mistakes

- **Not flipping y.** Picks land mirrored vertically. NDC y is up and pointer y is down.
- **Using window or buffer sizes.** Use the canvas's \`getBoundingClientRect()\` in CSS pixels.
- **Raycasting the whole scene.** The floor or effects win. Pass a curated list.
- **Allocating a new Raycaster and Vector2 per event.** Create them once and reuse them (Module 6 explains why).
- **Raycasting high-poly meshes on every move.** Use simple proxies, or the plane maths, for hover.`,
          keyTerms: [
            { term: "setFromCamera", definition: "The Raycaster method that builds a ray from the camera through an NDC point." },
            { term: "instanceId", definition: "The index of the InstancedMesh copy hit by a ray, reported on the intersection." },
            { term: "Picking proxy", definition: "A simple, often invisible mesh used for ray tests in place of a detailed one." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Pointer to NDC, ray to ground",
            prompt: `Write two functions:

1. \`toNdc(clientX, clientY, rect)\` where \`rect\` is \`{ left, top, width, height }\` in CSS pixels. Return \`{ x, y }\` in NDC (x: -1 left to +1 right; y: +1 top to -1 bottom).
2. \`rayToGround(origin, dir, groundY)\` where \`origin\` and \`dir\` are \`{ x, y, z }\`. Return the point where the ray meets the horizontal plane \`y = groundY\`, or \`null\` if the ray is parallel to it (\`dir.y === 0\`) or the hit would be behind the origin (t < 0).`,
            starter: `function toNdc(clientX, clientY, rect) {
  return { x: clientX / rect.width, y: clientY / rect.height };
}

function rayToGround(origin, dir, groundY) {
  const t = (groundY - origin.y) / dir.y;
  return { x: origin.x + dir.x * t, y: groundY, z: origin.z + dir.z * t };
}
`,
            solution: `function toNdc(clientX, clientY, rect) {
  return {
    x: ((clientX - rect.left) / rect.width) * 2 - 1,
    y: -((clientY - rect.top) / rect.height) * 2 + 1,
  };
}

function rayToGround(origin, dir, groundY) {
  if (dir.y === 0) return null;
  const t = (groundY - origin.y) / dir.y;
  if (t < 0) return null;
  return { x: origin.x + dir.x * t, y: groundY, z: origin.z + dir.z * t };
}
`,
            tests: [
              { name: "centre of the canvas is (0, 0)", check: "(() => { const n = toNdc(150, 250, { left: 50, top: 100, width: 200, height: 300 }); return Math.abs(n.x) < 1e-9 && Math.abs(n.y) < 1e-9; })()" },
              { name: "top-left corner is (-1, 1)", check: "(() => { const n = toNdc(50, 100, { left: 50, top: 100, width: 200, height: 300 }); return n.x === -1 && n.y === 1; })()" },
              { name: "bottom-right corner is (1, -1)", check: "(() => { const n = toNdc(250, 400, { left: 50, top: 100, width: 200, height: 300 }); return n.x === 1 && n.y === -1; })()" },
              { name: "ray from above hits the ground", check: "(() => { const p = rayToGround({ x: 0, y: 10, z: 10 }, { x: 0.1, y: -0.8, z: -0.59 }, 0); return Math.abs(p.x - 1.25) < 1e-9 && Math.abs(p.z - 2.625) < 1e-9 && p.y === 0; })()" },
              { name: "ground height is respected", check: "(() => { const p = rayToGround({ x: 0, y: 10, z: 0 }, { x: 1, y: -1, z: 0 }, 4); return Math.abs(p.x - 6) < 1e-9 && Math.abs(p.y - 4) < 1e-9 && Math.abs(p.z) < 1e-9; })()" },
              { name: "parallel ray returns null", check: "rayToGround({ x: 0, y: 2, z: 0 }, { x: 1, y: 0, z: 0 }, 0) === null" },
              { name: "ground behind the ray returns null", check: "rayToGround({ x: 0, y: 2, z: 0 }, { x: 0, y: 1, z: 0 }, 0) === null" },
            ],
            hints: ["Subtract rect.left and rect.top before dividing.", "Flip y with a minus sign: NDC y points up."],
          },
          check: [
            {
              type: "single",
              prompt: "Clicks select the object vertically mirrored from the one under the cursor. Horizontal picking is correct. What is wrong?",
              options: [
                "The NDC y value was not negated",
                "Raycaster.far is shorter than the scene",
                "The pickables list is in the wrong order",
                "intersectObjects was called without recursion",
              ],
              answer: 0,
              feedback: [
                "Correct: pointer y grows downwards while NDC y grows upwards.",
                "A short far distance misses distant objects; it does not mirror picks.",
                "Hits are sorted by distance, whatever the list order.",
                "Missing recursion skips children; it does not mirror the result.",
              ],
              explain: "NDC y = -(relativeY) * 2 + 1. Forgetting the minus sign mirrors every pick top to bottom.",
            },
            {
              type: "multi",
              prompt: "Which details does an intersection returned by intersectObjects include? Select all that apply.",
              options: ["distance", "point (world space)", "object", "instanceId when the object is an InstancedMesh", "the NDC coordinates of the hit"],
              answers: [0, 1, 2, 3],
              feedback: [
                "Yes: hits are sorted by it.",
                "Yes: the world-space hit point.",
                "Yes: the mesh that was hit.",
                "Yes: it identifies which instance was hit.",
                "No: you supplied the NDC; the hit reports world-space data.",
              ],
              explain: "Intersections carry distance, point, object and face, plus instanceId for instanced meshes.",
            },
          ],
          takeaways: [
            "Convert pointer positions to NDC from the canvas's CSS rectangle, flipping y.",
            "Raycast a curated list; hits come back nearest first with point, object and instanceId.",
            "For ground positions, intersect the ray with a Plane instead of testing meshes.",
          ],
          resources: [
            { title: "Picking (three.js manual)", url: "https://threejs.org/manual/#en/picking", note: "Official picking guide" },
            { title: "Raycaster (three.js docs)", url: "https://threejs.org/docs/pages/Raycaster.html", note: "setFromCamera, intersectObjects, layers" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "To bind movement to physical key positions regardless of keyboard layout, read `event.____` in your keydown handler.",
            accept: ["code"],
            explain: "event.code names the physical key, such as \"KeyW\"; event.key depends on the layout.",
          },
          {
            type: "scenario",
            scenario: "A twin-stick prototype uses per-axis dead zones of 0.2. Testers say diagonal movement feels sticky: small diagonal pushes move the ship only horizontally or vertically.",
            prompt: "What change addresses this?",
            options: [
              "Apply the dead zone to the stick's length and rescale the remainder",
              "Raise the per-axis dead zone to 0.3 so that any remaining drift is removed",
              "Read the d-pad buttons instead of the analogue stick for all movement",
              "Round both axes to one decimal place before using them",
            ],
            answer: 0,
            feedback: [
              "Correct: a radial dead zone treats all directions equally and keeps diagonals.",
              "A larger per-axis zone makes the stickiness worse.",
              "That removes analogue control instead of fixing it.",
              "Rounding adds steps and does not fix direction snapping.",
            ],
            explain: "Per-axis thresholds zero one component of a small diagonal. Thresholding the length, then rescaling, preserves direction.",
          },
          {
            type: "code",
            prompt: "Complete the line that builds a picking ray from the pointer.",
            language: "text",
            code: `raycaster.____(ndc, camera);
const hits = raycaster.intersectObjects(pickables, false);`,
            accept: ["setFromCamera"],
            explain: "setFromCamera(coords, camera) builds a ray from the camera through the NDC point.",
          },
          {
            type: "debug",
            prompt: "Pressing the gamepad's Start button opens and closes the pause menu many times while it is held. Click the faulty line.",
            language: "javascript",
            code: `function pollGamepad() {
  const pad = navigator.getGamepads().find((p) => p && p.connected);
  if (!pad) return;
  const startDown = pad.buttons[9].pressed;
  if (startDown) togglePause();
  startWasDown = startDown;
}`,
            answerLine: 5,
            fix: "if (startDown && !startWasDown) togglePause();",
            explain: "Polling reports the button level every frame. Toggle only on the edge where it changes from up to down.",
          },
          {
            type: "single",
            prompt: "Why test raycasts against a curated `pickables` array instead of `scene.children` with recursion?",
            options: [
              "It is faster, and floors or effects can't win the nearest hit",
              "Raycaster refuses to test objects that were added directly to the scene",
              "Recursion is required for InstancedMesh, which the curated array avoids",
              "The scene's children are in world space, but pickables are local",
            ],
            answer: 0,
            feedback: [
              "Correct: fewer triangles to test, and only meaningful targets can be hit.",
              "Raycaster can test any Object3D you pass.",
              "InstancedMesh raycasting does not need recursion.",
              "Raycaster always works in world space using each object's matrixWorld.",
            ],
            explain: "A curated list reduces CPU work and makes the first hit a meaningful target.",
          },
          {
            type: "multi",
            prompt: "Which practices keep keyboard input reliable in a browser game? Select all that apply.",
            options: [
              "Clear held keys when the window fires blur",
              "Ignore events with event.repeat for just-pressed actions",
              "Call preventDefault only for keys the game binds",
              "Clear latched presses at the end of every rendered frame",
              "Bind to event.key so bindings follow physical key positions",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: otherwise a key released in another window stays down.",
              "Yes: auto-repeat would create a stream of presses.",
              "Yes: leaves Tab and shortcuts working.",
              "No: with a fixed step, a press must wait until a step consumes it.",
              "No: event.key reports the produced character, which changes with layout; event.code is the physical key.",
            ],
            explain: "Handle blur, repeats and scoped preventDefault; consume presses in the simulation rather than clearing them per frame.",
          },
        ],
      },
    },
    {
      id: "animation-and-collision",
      title: "Animation and collision",
      summary: "Play and blend animation clips with AnimationMixer, write procedural motion with easing and damping, and detect and resolve collisions yourself with Box3, Sphere and Ray maths.",
      lessons: [
        {
          id: "animation-mixer",
          title: "Clips, actions and crossfades with AnimationMixer",
          objectives: [
            "Play animation clips from a glTF file with AnimationMixer and AnimationAction",
            "Crossfade between looping actions and play one-shot actions that hold their last frame",
            "React to the mixer's finished event to drive gameplay",
          ],
          body: `Models exported from tools such as Blender usually come with **animation clips**: an idle loop, a walk cycle, a jump. three.js plays them with three cooperating classes. Learning which one does what is most of the work. To see a clip play, load a model into your own three.js project.

## Clip, action, mixer

- An **AnimationClip** is data: a named set of keyframe tracks (for example, "the hip bone's rotation over 1.2 seconds"). \`GLTFLoader\` returns them in \`gltf.animations\`.
- An **AnimationMixer** is the player for one root object, usually the loaded model. You create one per animated character and advance it every frame with \`mixer.update(dt)\`.
- An **AnimationAction** is a clip scheduled on a mixer, with playback state: weight, time scale, loop mode, whether it is running. \`mixer.clipAction(clip)\` creates it, and returns the same cached action if you ask again for that clip.

\`\`\`javascript
const gltf = await gltfLoader.loadAsync("models/courier.glb");
const courier = gltf.scene;
scene.add(courier);

const mixer = new THREE.AnimationMixer(courier);
const clip = (name) => THREE.AnimationClip.findByName(gltf.animations, name);
const actions = {
  idle: mixer.clipAction(clip("Idle")),
  run:  mixer.clipAction(clip("Run")),
  wave: mixer.clipAction(clip("Wave")),
};
actions.idle.play();

// in the frame loop, with the same dt as everything else
mixer.update(dt);
\`\`\`

The clip names depend on whoever exported the model. Log \`gltf.animations.map((c) => c.name)\` once and copy the names, rather than guessing.

## Crossfading between loops

Switching instantly from idle to run makes the character pop. A **crossfade** blends the outgoing action's weight down while the incoming one's goes up, over a short duration:

\`\`\`javascript
let current = actions.idle;

function fadeTo(next, seconds = 0.25) {
  if (next === current) return;
  next.reset().play();                 // enable, rewind, and start the incoming action
  current.crossFadeTo(next, seconds, false);
  current = next;
}
\`\`\`

\`crossFadeTo(action, duration, warp)\` fades the current action out and the given action in. With \`warp\` set to \`true\`, it also adjusts their time scales during the fade so that, for example, footfalls of a walk and a run line up. The incoming action must be playing, which is why \`reset().play()\` comes first. \`reset()\` also clears leftover fades from earlier transitions.

## One-shot actions

A wave or a victory pose should play once and stop. By default actions loop, so change the loop mode:

\`\`\`javascript
actions.wave.setLoop(THREE.LoopOnce, 1);
actions.wave.clampWhenFinished = true;   // hold the last frame instead of snapping back
\`\`\`

When a non-looping action ends, the **mixer** dispatches a \`finished\` event whose \`action\` property tells you which one:

:::example Worked example: a courier who waves, then returns to idle
An original delivery-courier character waves when the player completes a drop-off, then goes back to idling or running.

\`\`\`javascript
mixer.addEventListener("finished", (event) => {
  if (event.action === actions.wave) {
    fadeTo(courierState.speed > 0.1 ? actions.run : actions.idle, 0.3);
  }
});

function onDeliveryComplete() {
  if (settings.reducedMotion) { showDeliveredBadge(); return; }
  fadeTo(actions.wave, 0.15);
}

function updateCourier(dt) {
  if (current !== actions.wave) {
    fadeTo(courierState.speed > 0.1 ? actions.run : actions.idle);
  }
  actions.run.timeScale = THREE.MathUtils.clamp(courierState.speed / 4, 0.6, 1.4);
  mixer.update(dt);
}
\`\`\`

Follow one delivery. The wave fades in over 0.15 s. While it plays, \`updateCourier\` leaves it alone because \`current\` is the wave. When the clip ends, the mixer fires \`finished\`, and the handler fades to run or idle based on the courier's speed **at that moment**. Meanwhile the run's \`timeScale\` follows movement speed, so feet keep pace with the ground. With reduced motion enabled in settings, the game shows a badge instead of the full-body animation.
:::

## Animation is presentation

Mixers advance once per rendered frame with \`dt\`, not inside the fixed simulation step (Module 2). Gameplay should not wait on animation time unless you choose that deliberately. For example, "the door is solid until its open animation finishes" should be a gameplay timer you control, with the animation displaying it. Otherwise a paused or skipped animation changes the rules.

You can also build clips in code. A \`NumberKeyframeTrack\` or \`VectorKeyframeTrack\` with times and values, wrapped in \`new THREE.AnimationClip(name, -1, tracks)\`, animates any property path such as \`".position[y]"\`. The duration \`-1\` tells three.js to compute it from the tracks. That is handy for doors and platforms when you have no authored model.

## Debugging animation

When a blend looks wrong, look at the numbers before the pictures. \`action.getEffectiveWeight()\` shows how much each action currently contributes, and \`action.isRunning()\` shows whether it is still advancing. Logging both for every action once per second during a transition quickly shows an action stuck at weight 0 or two actions both at full weight. A \`THREE.SkeletonHelper\` added to the scene draws the bones of a skinned model, which makes it obvious whether a clip is moving the skeleton you think it is. Pausing is cheap as well: setting \`action.paused = true\` freezes a single action, while skipping \`mixer.update\` for a frame freezes all of them, which is how a pause menu should stop characters.

When a character is removed, call \`mixer.stopAllAction()\` and \`mixer.uncacheRoot(root)\` so the mixer releases its cached bindings, along with the disposal from Module 2.

## Common mistakes

- **Forgetting \`mixer.update(dt)\`.** Actions "play" but nothing moves.
- **Crossfading to an action that is not playing.** Call \`reset().play()\` on the incoming action first.
- **Listening for \`finished\` on the action.** The event is dispatched by the **mixer**, and \`event.action\` identifies the action.
- **LoopOnce without \`clampWhenFinished\`.** The model snaps back to its bind pose when the clip ends.
- **Updating the mixer with a fixed simulation step on top of the frame loop.** Animation runs twice as fast. Update it once per frame.`,
          keyTerms: [
            { term: "AnimationClip", definition: "Reusable keyframe data for one animation, such as a walk cycle." },
            { term: "AnimationAction", definition: "A clip scheduled on a mixer, with weight, loop mode and time scale." },
            { term: "Crossfade", definition: "Blending one action's weight down while another's rises, to avoid popping." },
          ],
          exercise: {
            type: "match",
            title: "Who does what in three.js animation",
            prompt: "Match each three.js animation API to what it does.",
            pairs: [
              ["AnimationClip", "Holds named keyframe tracks loaded from a model"],
              ["AnimationMixer", "Plays actions on one root object when you call update(dt)"],
              ["mixer.clipAction(clip)", "Returns the cached action that schedules a clip"],
              ["action.crossFadeTo(next, 0.3)", "Blends this action out and another in over 0.3 seconds"],
              ["action.setLoop(THREE.LoopOnce, 1)", "Makes the action play a single time"],
              ["action.clampWhenFinished = true", "Holds the last frame after a one-shot ends"],
            ],
            explain: "Clips are data, mixers are players, and actions are clips scheduled on a mixer. Loop mode, clamping and crossfades are properties and methods of actions.",
          },
          check: [
            {
              type: "single",
              prompt: "Your code calls `actions.jump.play()`, but the model never moves, and there are no errors. What is most likely missing?",
              options: ["mixer.update(dt) in the frame loop", "A second AnimationMixer for the jump", "Calling AnimationClip.parse on the clip", "Setting action.weight to 100"],
              answer: 0,
              feedback: [
                "Correct: the mixer only applies poses when you advance it.",
                "One mixer per root plays any number of actions.",
                "Clips from GLTFLoader are already parsed AnimationClip objects.",
                "Weights range from 0 to 1, and the default weight is already 1.",
              ],
              explain: "AnimationMixer.update(dt) advances time and writes poses. Without it, play() only marks the action as running.",
            },
            {
              type: "single",
              prompt: "Where do you listen for the end of a LoopOnce action?",
              options: [
                "On the AnimationMixer, with the finished event",
                "On the AnimationAction, with an onComplete callback",
                "On the AnimationClip, with its ended property",
                "On the GLTF result, through gltf.animations.onEnd",
              ],
              answer: 0,
              feedback: [
                "Correct: the mixer dispatches finished, and event.action says which action ended.",
                "Actions have no onComplete callback in three.js.",
                "Clips are passive data and do not dispatch events.",
                "The animations array is plain data with no events.",
              ],
              explain: "mixer.addEventListener(\"finished\", (e) => ...) fires for non-looping actions; e.action identifies the one that ended.",
            },
          ],
          takeaways: [
            "Clips are data, the mixer is the player, and actions are clips scheduled on the mixer; advance it with mixer.update(dt).",
            "Crossfade with next.reset().play() and current.crossFadeTo(next, seconds).",
            "For one-shots, use LoopOnce with clampWhenFinished, and react to the mixer's finished event.",
          ],
          resources: [
            { title: "Animation system (three.js manual)", url: "https://threejs.org/manual/#en/animation-system", note: "Clips, mixers and actions" },
            { title: "AnimationMixer (three.js docs)", url: "https://threejs.org/docs/pages/AnimationMixer.html", note: "clipAction, update and events" },
          ],
        },
        {
          id: "procedural-animation-easing",
          title: "Procedural animation, easing and damping",
          objectives: [
            "Animate properties over time with easing functions",
            "Use frame-rate-independent damping for smoothing and follow cameras",
            "Respect reduced-motion preferences in procedural effects",
          ],
          body: `Not everything that moves needs an authored clip. Doors slide, gems pop when collected, cameras trail the player, and menus swoop in. That motion is **procedural**: you compute it in code each frame. Two tools cover almost all of it. **Easing** shapes a movement with a known start, end and duration. **Damping** chases a target that may keep moving. Getting either wrong produces motion that feels mechanical, or that changes speed with the frame rate. Watch the motion in your own project, because easing is hard to judge from code alone.

## Easing: shaping progress

Any timed animation starts from \`progress = elapsed / duration\`, clamped to 0..1. Used directly, that gives linear motion, which looks robotic because real objects accelerate and decelerate. An **easing function** maps linear progress to shaped progress:

\`\`\`javascript
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);          // fast start, gentle stop
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2; // gentle both ends
const easeOutBack = (t) => {                                  // slight overshoot
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function tween(from, to, elapsed, duration, ease) {
  const t = Math.min(Math.max(elapsed / duration, 0), 1);
  return from + (to - from) * ease(t);
}
\`\`\`

Every easing function maps 0 to 0 and 1 to 1, so the animation always starts and ends exactly where you asked. Between those points, the shape is a design choice. Use ease-out for things arriving, ease-in for things leaving, and a small overshoot for playful pops. \`THREE.MathUtils.smoothstep\` and \`MathUtils.lerp\` are built in, and \`MathUtils.clamp\` saves writing the min-max pair.

## Damping: chasing a moving target

A follow camera has no duration. Its target, the player, keeps moving. The tempting code is:

\`\`\`javascript
camera.position.lerp(targetPosition, 0.1);   // every frame: move 10% of the way
\`\`\`

It looks smooth, but it is **frame-rate dependent**. At 144 frames per second, the camera closes 10% of the gap 144 times a second. At 30 frames per second, only 30 times. The camera feels tight on a fast monitor and sluggish on a slow laptop. The fix is exponential damping based on \`dt\`: \`t = 1 - exp(-lambda × dt)\`. three.js provides exactly this as \`MathUtils.damp(current, target, lambda, dt)\`. Higher \`lambda\` means a snappier follow. As a rule of thumb, the remaining gap shrinks by a factor of about e (2.718) every \`1 / lambda\` seconds, whatever the frame rate.

:::example Worked example: a gem pop and a follow camera
Two original effects from a marble game. When the marble collects a gem, the gem scales up with an overshoot and fades. The camera follows the marble with damping.

\`\`\`javascript
const POP_TIME = 0.35;

function updateGemPop(gem, dt) {
  gem.userData.popAge += dt;
  const t = Math.min(gem.userData.popAge / POP_TIME, 1);
  const s = settings.reducedMotion ? 1 : 1 + 0.6 * easeOutBack(t);
  gem.scale.setScalar(s);
  gem.material.opacity = 1 - t;          // material.transparent = true was set at creation
  if (t === 1) removeGem(gem);
}

const CAMERA_LAMBDA = 6;
const offset = new THREE.Vector3(0, 9, 7);
const desired = new THREE.Vector3();

function updateCamera(dt) {
  desired.copy(marbleMesh.position).add(offset);
  camera.position.x = THREE.MathUtils.damp(camera.position.x, desired.x, CAMERA_LAMBDA, dt);
  camera.position.y = THREE.MathUtils.damp(camera.position.y, desired.y, CAMERA_LAMBDA, dt);
  camera.position.z = THREE.MathUtils.damp(camera.position.z, desired.z, CAMERA_LAMBDA, dt);
  camera.lookAt(marbleMesh.position);
}
\`\`\`

Check the frame-rate independence. With \`lambda = 6\`, one frame of 1/60 s closes \`1 - e^(-0.1)\`, about 9.5% of the gap. Two frames of 1/120 s each close \`1 - e^(-0.05)\`, about 4.9%, twice. That leaves 0.951 × 0.951, about 0.905 of the gap, the same as the single 60 Hz frame. The \`desired\` vector is allocated once outside the function, so the per-frame code creates no garbage. The pop scales only when reduced motion is off, and the fade still communicates "collected" either way.
:::

## Procedural idle motion

Small continuous motion brings props to life: a gem rotating, a platform bobbing. Use functions of elapsed time, such as \`Math.sin(t × rate)\` (Module 2), so the motion cannot drift. Offset each object's phase with something stable, such as its grid index, so a row of gems doesn't bob in lockstep.

## Combining the two

Easing and damping work well together. A door can ease open over 0.6 seconds because its start and end are known. The camera that watches it uses damping, because its target keeps changing. A HUD counter can damp its displayed number towards the real score, so a jump from 40 to 50 rolls up over a fraction of a second instead of snapping. Keep the real value in game state and damp only the displayed copy, or the counter will disagree with the rules.

## Reduced motion

Some players experience nausea or discomfort from large or continuous motion. The CSS media query \`prefers-reduced-motion: reduce\` reports the operating system's preference, which you can read with \`matchMedia("(prefers-reduced-motion: reduce)").matches\`. Use it as the default for a "Reduce motion" setting the player can change. When it is on, replace screen shake, big overshoots and camera swoops with fades or instant changes. Keep the information, lose the movement. Module 6 covers the wider accessibility picture.

## Common mistakes

- **\`lerp(a, b, 0.1)\` per frame.** Frame-rate dependent. Use \`MathUtils.damp\` with \`dt\`.
- **Unclamped progress.** \`elapsed / duration\` passes 1, and the eased value overshoots forever. Clamp it first.
- **Easing the wrong thing.** Ease the progress value, not the elapsed time.
- **Allocating vectors each frame.** \`new THREE.Vector3()\` in an update creates garbage. Reuse module-level temporaries.
- **Ignoring reduced motion.** Respect the system preference by default and let players override it.`,
          keyTerms: [
            { term: "Easing function", definition: "A function mapping linear progress 0..1 to shaped progress, with 0 to 0 and 1 to 1." },
            { term: "Exponential damping", definition: "Moving towards a target by a fraction 1 - exp(-lambda * dt) each frame, independent of frame rate." },
            { term: "prefers-reduced-motion", definition: "A CSS media feature reporting that the user asked the system to minimise motion." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Easing and frame-rate-independent damping",
            prompt: `Write three functions:

1. \`easeOutCubic(t)\` returning \`1 - (1 - t)³\`.
2. \`tween(from, to, elapsed, duration, ease)\`: clamp \`elapsed / duration\` to 0..1, apply \`ease\`, and interpolate from \`from\` to \`to\`.
3. \`damp(current, target, lambda, dt)\` using \`current + (target - current) * (1 - Math.exp(-lambda * dt))\`, the same formula as \`THREE.MathUtils.damp\`.

The starter's \`damp\` uses a fixed per-frame fraction, so it gives different results at different frame rates.`,
            starter: `function easeOutCubic(t) {
  return t * t * t;
}

function tween(from, to, elapsed, duration, ease) {
  return from + (to - from) * ease(elapsed / duration);
}

function damp(current, target, lambda, dt) {
  return current + (target - current) * 0.1;
}
`,
            solution: `function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function tween(from, to, elapsed, duration, ease) {
  const t = Math.min(Math.max(elapsed / duration, 0), 1);
  return from + (to - from) * ease(t);
}

function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}
`,
            tests: [
              { name: "easeOutCubic hits its endpoints", check: "easeOutCubic(0) === 0 && easeOutCubic(1) === 1" },
              { name: "easeOutCubic is past halfway at the midpoint", check: "Math.abs(easeOutCubic(0.5) - 0.875) < 1e-9" },
              { name: "tween clamps after the duration", check: "tween(2, 6, 5, 1, easeOutCubic) === 6" },
              { name: "tween clamps before the start", check: "tween(2, 6, -1, 1, easeOutCubic) === 2" },
              { name: "tween eases in between", check: "Math.abs(tween(0, 10, 0.5, 1, easeOutCubic) - 8.75) < 1e-9" },
              { name: "tween uses the ease it is given", check: "Math.abs(tween(0, 10, 0.25, 1, (t) => t) - 2.5) < 1e-9" },
              { name: "damp closes the right share of the gap", check: "Math.abs(damp(0, 10, 6, 1 / 60) - 10 * (1 - Math.exp(-0.1))) < 1e-9 && Math.abs(damp(4, 0, 2, 0.5) - 4 * Math.exp(-1)) < 1e-9" },
              { name: "damp is frame-rate independent", check: "(() => { const one = damp(0, 10, 6, 1 / 60); let x = 0; x = damp(x, 10, 6, 1 / 120); x = damp(x, 10, 6, 1 / 120); return Math.abs(one - x) < 1e-9; })()" },
              { name: "damp with dt 0 does not move", check: "damp(3, 10, 6, 0) === 3" },
            ],
            hints: ["Clamp progress before easing.", "Two half-length steps should land exactly where one full step does."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A follow camera uses `camera.position.lerp(target, 0.15)` every frame. Players with 144 Hz monitors say the camera feels glued to the ball; players on a 30 fps laptop say it lags far behind.",
              prompt: "What change makes the camera feel the same for both groups?",
              options: [
                "Damp each axis with MathUtils.damp(current, target, lambda, dt)",
                "Lower the lerp factor from 0.15 to 0.05 for every player",
                "Cap the frame rate at 30 so everyone matches the laptop",
                "Run the lerp inside the fixed step, with the same 0.15 factor",
              ],
              answer: 0,
              feedback: [
                "Correct: damping with dt gives the same convergence per second at any frame rate.",
                "A smaller constant is still applied per frame, so the mismatch remains.",
                "That throws away smoothness for fast displays to hide the bug.",
                "That makes the camera consistent but only updates at step boundaries, so it stutters on fast displays.",
              ],
              explain: "A fixed fraction per frame converges faster at higher frame rates. Exponential damping with dt removes that dependency.",
            },
            {
              type: "fill",
              prompt: "Every easing function must map 0 to 0 and 1 to ____, so animations start and end exactly where you asked.",
              accept: ["1", "one"],
              explain: "Easing reshapes the path between the endpoints, not the endpoints themselves.",
            },
          ],
          takeaways: [
            "Ease clamped progress (elapsed / duration) for motion with a known start, end and duration.",
            "Chase moving targets with MathUtils.damp and dt, never with a fixed per-frame lerp factor.",
            "Default reduced motion from prefers-reduced-motion, and keep information while removing movement.",
          ],
          resources: [
            { title: "MathUtils (three.js docs)", url: "https://threejs.org/docs/pages/MathUtils.html", note: "damp, lerp, clamp, smoothstep" },
            { title: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion", note: "Reading the system motion preference" },
          ],
        },
        {
          id: "collision-detection-response",
          title: "Collision detection and response you write yourself",
          objectives: [
            "Use Box3, Sphere and Ray tests for broad- and narrow-phase collision checks",
            "Resolve a sphere against a box by pushing it out and reflecting its velocity",
            "Recognise tunnelling and choose between hand-written collision and a physics library",
          ],
          body: `three.js draws things. It does not stop them passing through each other. For many web games that is fine, because the collision a game needs is simple and predictable: a marble against walls, a player against crates, a projectile against targets. You can write that yourself in under a hundred lines, and you keep full control over how it feels. How collision shapes design (triggers, layers, forgiving hitboxes) is covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson covers the maths and the three.js helpers. The helper classes come from three.js in your own project; the exercise here uses plain numbers.

## The shapes three.js gives you

- \`THREE.Box3\` is an **axis-aligned bounding box** (AABB), stored as \`min\` and \`max\` corners. \`box.setFromObject(mesh)\` fits it around a mesh in world space, and \`intersectsBox\`, \`intersectsSphere\`, \`containsPoint\` and \`clampPoint\` answer common questions.
- \`THREE.Sphere\` has a \`center\` and a \`radius\`, with \`intersectsSphere\` and \`intersectsBox\`.
- \`THREE.Ray\` has \`intersectBox\`, \`intersectSphere\` and \`intersectPlane\` for line-of-sight and fast-projectile checks.

These are pure maths classes. They don't know about meshes unless you build them from one, and they don't move when the mesh moves. Recompute a box after the object changes, or, better, keep collision shapes in your game state and never derive them from meshes at all.

## Broad phase, then narrow phase

Testing every object against every other is n² work: 200 objects means nearly 20,000 pair tests per step. Games split the job. The **broad phase** cheaply finds pairs that *might* touch. A common approach for tile games is a **uniform grid**: each object registers in the cells its bounds overlap, and only objects sharing a cell are compared. The **narrow phase** runs exact tests on the surviving pairs. In a tile-based level, the broad phase can be as simple as "look up the tiles around the marble", typically 9 cells instead of hundreds.

## Narrow phase: sphere against box

The test for a sphere against an AABB uses the **closest point**. Clamp the sphere's centre into the box on each axis. That gives the point of the box nearest the centre. If the distance from the centre to that point is less than the radius, they overlap. \`Box3.clampPoint(center, target)\` does the clamping for you.

## Response: push out, then bounce

Detecting overlap is half the job. The **response** needs two steps:

1. **Separate.** The normal \`n\` points from the closest point to the centre. Move the sphere along \`n\` by the penetration depth, \`radius - distance\`, so it just touches.
2. **Fix the velocity.** Split velocity into the part along the normal, \`vn = v · n\`, and the rest. If \`vn < 0\`, the sphere is moving into the box, so remove that part and add back a fraction for a bounce: \`v = v - (1 + e) × vn × n\`, where \`e\` (restitution) is 0 for no bounce and 1 for a perfect bounce. If \`vn ≥ 0\`, it is already leaving, so leave the velocity alone.

:::example Worked example: a marble hits a wall block
\`\`\`javascript
const closest = new THREE.Vector3();
const normal = new THREE.Vector3();

function resolveSphereBox(body, box, restitution) {
  box.clampPoint(body.position, closest);
  normal.subVectors(body.position, closest);
  const dist = normal.length();
  if (dist >= body.radius) return false;         // no contact
  if (dist === 0) return false;                  // centre inside: not resolved here
  normal.divideScalar(dist);
  body.position.addScaledVector(normal, body.radius - dist);
  const vn = body.velocity.dot(normal);
  if (vn < 0) body.velocity.addScaledVector(normal, -(1 + restitution) * vn);
  return true;
}
\`\`\`

Take a marble of radius 0.25 at (0.9, 0.25, 0), moving with velocity (3, 0, 1), and a wall block from (1, 0, -1) to (2, 1, 1). Clamping the centre gives (1, 0.25, 0), at distance 0.1, which is less than 0.25, so there is contact. The normal is (-1, 0, 0), and the marble is pushed out by 0.15, to x = 0.75. The normal velocity is \`vn = -3\`. With restitution 0.4, the velocity becomes (3 - 1.4 × 3, 0, 1) = (-1.2, 0, 1). The marble bounces off softly and keeps sliding along the wall in z, which feels right.
:::

## Tunnelling

If the marble moves farther in one step than the wall is thick, it can start a step on one side and end it on the other without ever overlapping. That is **tunnelling**. The fixed step from Module 2 helps, because every step has the same small size. Clamping maximum speed helps too. If the marble always moves less than its own radius in one step, its centre can't get inside a wall, a case the resolver above gives up on. At 60 steps a second, a radius of 0.25 means staying below 15 m/s. When speed is higher, **substep**: split the movement into several smaller moves.

Very fast objects, such as bullets, should use a \`Ray\` from the old position towards the new one (\`ray.intersectBox\`) rather than an overlap test. A \`Ray\` has no end, so count the hit only if its distance from the old position is no more than the distance moved this step. Otherwise a bullet hits a wall that is still 10 m ahead. To ray-test a marble, first grow the box by the radius with \`box.expandByScalar(radius)\` on a copy.

## When to use a physics library

Hand-written collision suits a few shape types and rules you want to control exactly. Stacks of tumbling boxes, ragdolls, joints and many interacting bodies are a different job. Physics libraries such as **Rapier** (a Rust engine compiled to WebAssembly) and **cannon-es** (pure JavaScript) solve those. They keep their own world of bodies, and you copy positions into meshes each step. They are options, not requirements, and this course's capstone deliberately does without one.

## Common mistakes

- **Reusing a stale Box3.** \`setFromObject\` is a snapshot. Recompute it after movement, or keep shapes in game state.
- **Only pushing out.** Without removing the inward velocity, the marble presses into the wall again next step and jitters.
- **Reflecting velocity that is already leaving.** Check \`vn < 0\` first, or bodies stick to surfaces.
- **Testing every pair.** Use a grid or tile lookup as a broad phase.
- **Large steps with thin walls.** Expect tunnelling. Cap speed, substep, or ray-test fast movers.`,
          keyTerms: [
            { term: "Closest point", definition: "The point on a shape nearest a given point; for an AABB, the point clamped into the box on each axis." },
            { term: "Restitution", definition: "How bouncy a collision is: 0 absorbs the normal velocity, 1 reflects it fully." },
            { term: "Tunnelling", definition: "A fast object passing through a thin obstacle between two simulation steps without a detected overlap." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Resolve a sphere against a box",
            prompt: `Write \`resolveSphereBox(body, box, restitution)\`. \`body\` is \`{ position: { x, y, z }, velocity: { x, y, z }, radius }\`; \`box\` is \`{ min: { x, y, z }, max: { x, y, z } }\`.

1. Find the closest point on the box to the body's centre (clamp each axis).
2. If the distance to it is \`>= radius\`, or exactly 0, return \`false\` and change nothing.
3. Otherwise push the body out along the normal (from the closest point to the centre) by \`radius - distance\`.
4. If the velocity's component along the normal is negative, apply \`v = v - (1 + restitution) * vn * n\`.
5. Mutate \`body\` in place and return \`true\`.`,
            starter: `function resolveSphereBox(body, box, restitution) {
  const p = body.position;
  const inside = p.x > box.min.x && p.x < box.max.x && p.z > box.min.z && p.z < box.max.z;
  if (!inside) return false;
  body.velocity.x = -body.velocity.x;
  body.velocity.z = -body.velocity.z;
  return true;
}
`,
            solution: `function resolveSphereBox(body, box, restitution) {
  const p = body.position;
  const cx = Math.max(box.min.x, Math.min(p.x, box.max.x));
  const cy = Math.max(box.min.y, Math.min(p.y, box.max.y));
  const cz = Math.max(box.min.z, Math.min(p.z, box.max.z));
  let nx = p.x - cx, ny = p.y - cy, nz = p.z - cz;
  const dist = Math.hypot(nx, ny, nz);
  if (dist >= body.radius || dist === 0) return false;
  nx /= dist; ny /= dist; nz /= dist;
  const push = body.radius - dist;
  p.x += nx * push; p.y += ny * push; p.z += nz * push;
  const v = body.velocity;
  const vn = v.x * nx + v.y * ny + v.z * nz;
  if (vn < 0) {
    const k = -(1 + restitution) * vn;
    v.x += nx * k; v.y += ny * k; v.z += nz * k;
  }
  return true;
}
`,
            tests: [
              { name: "worked example: pushed out and bounced", check: "(() => { const b = { position: { x: 0.9, y: 0.25, z: 0 }, velocity: { x: 3, y: 0, z: 1 }, radius: 0.25 }; const hit = resolveSphereBox(b, { min: { x: 1, y: 0, z: -1 }, max: { x: 2, y: 1, z: 1 } }, 0.4); return hit && Math.abs(b.position.x - 0.75) < 1e-9 && Math.abs(b.velocity.x + 1.2) < 1e-9 && Math.abs(b.velocity.z - 1) < 1e-9; })()" },
              { name: "no contact returns false and changes nothing", check: "(() => { const b = { position: { x: 0, y: 0.25, z: 0 }, velocity: { x: 1, y: 0, z: 0 }, radius: 0.25 }; const hit = resolveSphereBox(b, { min: { x: 1, y: 0, z: -1 }, max: { x: 2, y: 1, z: 1 } }, 0.5); return !hit && b.position.x === 0 && b.velocity.x === 1; })()" },
              { name: "velocity leaving the box is not reflected", check: "(() => { const b = { position: { x: 0.9, y: 0.25, z: 0 }, velocity: { x: -2, y: 0, z: 0 }, radius: 0.25 }; resolveSphereBox(b, { min: { x: 1, y: 0, z: -1 }, max: { x: 2, y: 1, z: 1 } }, 1); return b.velocity.x === -2 && Math.abs(b.position.x - 0.75) < 1e-9; })()" },
              { name: "restitution 0 removes normal velocity only", check: "(() => { const b = { position: { x: 0, y: 0.25, z: 1.1 }, velocity: { x: 2, y: 0, z: 4 }, radius: 0.25 }; resolveSphereBox(b, { min: { x: -1, y: 0, z: 1.2 }, max: { x: 1, y: 1, z: 2 } }, 0); return Math.abs(b.velocity.z) < 1e-9 && b.velocity.x === 2; })()" },
              { name: "corner contact pushes diagonally", check: "(() => { const b = { position: { x: 0.9, y: 0.5, z: 0.9 }, velocity: { x: 0, y: 0, z: 0 }, radius: 0.25 }; const hit = resolveSphereBox(b, { min: { x: 1, y: 0, z: 1 }, max: { x: 2, y: 1, z: 2 } }, 0); const d = Math.hypot(b.position.x - 1, b.position.z - 1); return hit && Math.abs(d - 0.25) < 1e-9 && Math.abs(b.position.x - b.position.z) < 1e-9; })()" },
              { name: "a centre inside the box changes nothing", check: "(() => { const b = { position: { x: 1.5, y: 0.5, z: 0 }, velocity: { x: 3, y: 0, z: 1 }, radius: 0.25 }; const hit = resolveSphereBox(b, { min: { x: 1, y: 0, z: -1 }, max: { x: 2, y: 1, z: 1 } }, 0.4); return hit === false && b.position.x === 1.5 && b.position.y === 0.5 && b.position.z === 0 && b.velocity.x === 3 && b.velocity.z === 1; })()" },
              { name: "a body far above the box does not collide", check: "(() => { const b = { position: { x: 0.9, y: 5, z: 0 }, velocity: { x: 3, y: 0, z: 0 }, radius: 0.25 }; const hit = resolveSphereBox(b, { min: { x: 1, y: 0, z: -1 }, max: { x: 2, y: 1, z: 1 } }, 0.4); return hit === false && b.position.x === 0.9 && b.velocity.x === 3; })()" },
            ],
            hints: [
              "Clamp: Math.max(min, Math.min(value, max)) on each axis gives the closest point.",
              "Normalise the centre-minus-closest vector before using it as the normal.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A marble sticks and jitters against walls. The resolver pushes the marble out of each wall it overlaps but does nothing else. What is missing?",
              options: [
                "Removing the velocity component that points into the wall",
                "Recomputing every wall's Box3 with setFromObject each step",
                "A broad phase that skips walls far from the marble",
                "Raising the simulation rate from 60 Hz to 240 Hz",
              ],
              answer: 0,
              feedback: [
                "Correct: without it, the velocity carries the marble back into the wall on the next step.",
                "Static walls don't move, so their boxes don't change.",
                "A broad phase saves time; it doesn't change how a contact is resolved.",
                "Smaller steps make each push smaller but the marble still re-enters the wall every step.",
              ],
              explain: "Collision response needs separation and a velocity correction. Push out, then remove (or reflect) the inward normal velocity.",
            },
            {
              type: "scenario",
              scenario: "A level has 400 wall tiles in a grid. Profiling shows collision takes most of the frame because every step tests the marble against every tile.",
              prompt: "What is the best fix?",
              options: [
                "Test only the tiles in the cells around the marble's grid cell",
                "Replace each wall's Box3 with a Sphere, which is cheaper",
                "Run collision every other step to halve the cost",
                "Merge all walls into one Box3 around the whole level",
              ],
              answer: 0,
              feedback: [
                "Correct: a grid lookup is a natural broad phase for tile levels, around 9 tiles instead of 400.",
                "Spheres are cheaper per test but still 400 tests, and they fit square walls badly.",
                "Skipping steps causes tunnelling and inconsistent results.",
                "One giant box would collide everywhere inside the level.",
              ],
              explain: "The problem is the number of tests. A broad phase that uses the level grid removes almost all of them.",
            },
          ],
          takeaways: [
            "Box3, Sphere and Ray are maths helpers: keep collision shapes in game state and test them in the fixed step.",
            "Broad phase finds candidates cheaply (a grid); narrow phase tests exactly (closest point on a box).",
            "Respond by pushing out along the normal and removing or reflecting only inward velocity; guard against tunnelling.",
          ],
          resources: [
            { title: "Box3 (three.js docs)", url: "https://threejs.org/docs/pages/Box3.html", note: "clampPoint, intersectsSphere, setFromObject" },
            { title: "Ray (three.js docs)", url: "https://threejs.org/docs/pages/Ray.html", note: "intersectBox, intersectPlane, intersectSphere" },
            { title: "Physics (three.js manual)", url: "https://threejs.org/manual/#en/physics", note: "Official overview of using physics libraries" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order the steps of a sphere-versus-box collision response.",
            items: [
              "Clamp the sphere's centre into the box to find the closest point",
              "Compare the distance to that point with the radius",
              "Normalise the vector from the closest point to the centre",
              "Push the sphere out along the normal by the penetration depth",
              "Remove or reflect the velocity component pointing into the box",
            ],
            explain: "Find the closest point, confirm overlap, build the normal, separate, then correct the velocity.",
          },
          {
            type: "debug",
            prompt: "The courier's wave plays once, then the model snaps back to its rest pose instead of holding the last frame. Click the line to change.",
            language: "javascript",
            code: `const wave = mixer.clipAction(waveClip);
wave.setLoop(THREE.LoopOnce, 1);
wave.clampWhenFinished = false;
wave.reset().play();
current.crossFadeTo(wave, 0.15, false);`,
            answerLine: 3,
            fix: "wave.clampWhenFinished = true;",
            explain: "clampWhenFinished = true makes a finished one-shot hold its final pose instead of disabling and snapping back.",
          },
          {
            type: "single",
            prompt: "Which expression matches THREE.MathUtils.damp(x, y, lambda, dt)?",
            options: [
              "lerp(x, y, 1 - Math.exp(-lambda * dt))",
              "lerp(x, y, lambda * dt)",
              "x + (y - x) * (1 - Math.exp(-lambda / dt))",
              "lerp(x, y, Math.min(lambda, 1))",
            ],
            answer: 0,
            feedback: [
              "Correct: an exponential fraction of the gap, based on dt.",
              "A linear fraction overshoots when lambda times dt exceeds 1 and is not exactly frame-rate independent.",
              "Dividing by dt inverts the relationship and breaks it.",
              "That is a fixed per-frame fraction, which depends on frame rate.",
            ],
            explain: "damp moves by 1 - e^(-lambda * dt) of the gap, so several small steps equal one large step of the same total time.",
          },
          {
            type: "scenario",
            scenario: "In playtests, the marble sometimes passes straight through the thin wall around the goal when it is moving at top speed.",
            prompt: "Which change directly addresses the cause?",
            options: [
              "Cap top speed or substep so no step crosses the wall's thickness",
              "Set the walls' restitution to 1 so that the marble bounces off harder",
              "Add the thin goal wall to the Raycaster's list of pickable objects",
              "Increase the marble's radius in the renderer only",
            ],
            answer: 0,
            feedback: [
              "This is the right fix: tunnelling happens when one step jumps across the wall.",
              "Bounciness only matters once a contact is detected; tunnelling means none was.",
              "Picking has nothing to do with physics contacts.",
              "Changing the visual size does not change the collision shape.",
            ],
            explain: "Tunnelling is a step-size problem: the marble moves farther per step than the wall's thickness. Limit speed, substep, or ray-test the movement.",
          },
          {
            type: "multi",
            prompt: "Which statements about three.js animation are true? Select all that apply.",
            options: [
              "mixer.clipAction(clip) returns the same action if called again for that clip and root",
              "The incoming action should be playing before you crossfade to it",
              "AnimationMixer.update should run in the fixed simulation step",
              "The finished event is dispatched by the mixer",
              "crossFadeTo removes the outgoing clip from the mixer's cache",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: actions are cached per clip and root.",
              "Yes: reset().play() the incoming action, then crossFadeTo.",
              "No: animation is presentation; update the mixer once per rendered frame with dt.",
              "Yes: listen on the mixer and check event.action.",
              "No: crossFadeTo only ramps weights; removing cached data is uncacheClip/uncacheAction.",
            ],
            explain: "Actions are cached, crossfades need a playing target, mixers update per frame, and finished events come from the mixer.",
          },
          {
            type: "fill",
            prompt: "Three.js's AABB class is called `THREE.____`.",
            accept: ["Box3"],
            explain: "Box3 stores min and max corners of an axis-aligned bounding box.",
          },
        ],
      },
    },
    {
      id: "ui-state-levels",
      title: "Interfaces, game state and levels",
      summary: "Layer an HTML HUD, accessible menus and CSS2DRenderer labels over the canvas, run screens with a state machine and a plain-JS store, and build levels from text grids rendered with InstancedMesh.",
      lessons: [
        {
          id: "html-hud-and-css2d",
          title: "HTML HUDs, menus and CSS2DRenderer labels",
          objectives: [
            "Layer an HTML HUD and menus over a three.js canvas without blocking input",
            "Attach HTML labels to 3D objects with CSS2DRenderer and CSS2DObject",
            "Project a 3D point to screen coordinates for custom overlays",
          ],
          body: `You could draw a score, a timer and a pause menu inside the 3D scene with textured planes. In a web game you usually shouldn't. HTML already gives you crisp text at any pixel ratio, layout that adapts to the screen, real buttons that work with keyboards and screen readers, translation-friendly strings and CSS styling. The standard pattern is a canvas underneath and ordinary HTML on top. HUD and menu design (what to show, where, and when) is covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Here you wire it to three.js. Build the overlay in the page of your own project, on top of its canvas.

## The layer cake

\`\`\`html
<p id="no-webgl" hidden>This game needs WebGL 2, which your browser could not start.</p>
<div id="stage">
  <canvas id="game" tabindex="0" aria-label="Game board">Tilt Labyrinth, a 3D marble game. Status and menus follow as text.</canvas>
  <div id="hud" role="group" aria-label="Game status">
    <p>Gems <span id="hud-gems">0 / 5</span></p>
    <p>Time <span id="hud-time">0:00.0</span></p>
  </div>
  <div id="announcer" aria-live="polite" class="visually-hidden"></div>
  <section id="pause-menu" role="dialog" aria-modal="true" aria-labelledby="pause-title" hidden>
    <h2 id="pause-title">Paused</h2>
    <button data-action="resume">Resume</button>
    <button data-action="settings">Settings</button>
    <button data-action="quit">Quit to title</button>
  </section>
</div>
\`\`\`

\`\`\`css
#stage { position: relative; }
#hud, #pause-menu { position: absolute; inset: 0; }
#hud { pointer-events: none; }           /* clicks fall through to the canvas */
#pause-menu { pointer-events: auto; }
#pause-menu:not([hidden]) { display: grid; place-content: center; }
\`\`\`

The page now has its own canvas, so pass it to the renderer with \`new THREE.WebGLRenderer({ canvas: document.querySelector("#game"), antialias: true })\` and delete the \`appendChild\` line from Module 1.

Text inside a \`<canvas>\` element is **fallback content**. A browser shows it only when it has no canvas support or scripting is off, **not** when WebGL alone fails. Assistive technology can read it even while the game runs, so write text that is true either way. The visible WebGL message belongs in \`#no-webgl\`, which Module 6 uses. The HUD sets \`pointer-events: none\` so it never steals drags meant for the canvas, while the menu turns pointer events back on. The \`:not([hidden])\` part matters: a plain \`display: grid\` on the menu would override the \`hidden\` attribute, and the menu would always cover the canvas.

## Update the HUD only when something changes

Writing \`textContent\` 60 times a second costs layout work and, inside an \`aria-live\` region, floods screen reader users. Keep the last displayed value and update the element only when the formatted text differs:

\`\`\`javascript
const hudTime = document.querySelector("#hud-time");
let shownTime = "";

function renderHud(state) {
  const text = formatTime(state.elapsed);     // "1:07.4", tenths only
  if (text !== shownTime) { hudTime.textContent = text; shownTime = text; }
}
\`\`\`

Showing tenths of a second means at most ten DOM writes per second for the timer, however fast the display runs.

## Menus over a canvas

When a menu opens, move keyboard focus to its first button. When it closes, return focus to the canvas. Make every menu action a real \`<button>\`, so Enter, Space, Tab and screen readers all work with no extra code. Use one delegated click listener on the menu that reads \`data-action\`. While the menu is open, the game should be paused (next lesson), and only Escape should still reach it. \`aria-modal="true"\` is a promise that nothing behind the menu can be reached, but it doesn't enforce that. Set \`inert = true\` on the canvas and the HUD while the menu is open, and set it back to \`false\` before you return focus.

## Labels attached to 3D objects

Sometimes text must follow something in the world: a name over a character, or "Locked" over a gate. The \`CSS2DRenderer\` add-on positions ordinary HTML elements at the screen position of 3D objects every frame.

:::example Worked example: a "Locked" sign over the exit gate
\`\`\`javascript
import { CSS2DRenderer, CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

const labelRenderer = new CSS2DRenderer();
labelRenderer.domElement.style.position = "absolute";
labelRenderer.domElement.style.inset = "0";
labelRenderer.domElement.style.pointerEvents = "none";
labelRenderer.domElement.style.zIndex = "0";      // keeps label z-indexes inside this layer
stage.insertBefore(labelRenderer.domElement, document.querySelector("#hud"));   // under HUD and menus

const sign = document.createElement("div");
sign.className = "world-label";
sign.textContent = "Locked: collect all gems";
const gateLabel = new CSS2DObject(sign);
gateLabel.position.set(0, 1.4, 0);        // local to the gate, above it
gate.add(gateLabel);

function resize(width, height) {
  renderer.setSize(width, height, false);
  labelRenderer.setSize(width, height);   // CSS pixels, no pixel ratio
  draw();                                 // resizing cleared the canvas (Module 1)
}

function draw() {
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}

function frame() {
  // ...update...
  draw();
}
\`\`\`

The label is a child of the gate, so it moves with it. Each frame, \`labelRenderer.render\` projects the label's world position through the camera and sets a CSS transform on the element. When the point falls outside the camera's depth range (behind the camera, for example), the renderer hides the element with \`display: none\`. When the gate opens, change \`sign.textContent\`, or remove the label with \`gate.remove(gateLabel)\`.
:::

## Choosing where text lives

There are three places to put text, and each suits a different job. Plain HTML layered over the canvas suits anything tied to the screen: scores, timers, menus, prompts and subtitles. CSS2DRenderer suits short labels tied to a place in the world, which should stay upright and readable whatever the camera does. Text built into the scene, as a texture on a plane or as text geometry, suits only things that are truly part of the world, such as a painted sign that should be seen at an angle and hidden behind walls. CSS2D labels are always drawn on top of the canvas, so they show through walls. If that matters, hide a label when a ray from the camera to it hits something first, using the picking code from Module 3. Whatever you choose, keep the text itself in your game data, so it can be translated, enlarged by a text-size setting, or read aloud.

## Doing the projection yourself

\`CSS2DRenderer\` uses the same maths you can call directly. \`vector.project(camera)\` converts a world position to NDC, where x and y run from -1 to 1 and z is between -1 and 1 when the point lies between the near and far planes. Converting to CSS pixels is the reverse of the picking conversion from Module 3: \`left = (x + 1) / 2 × width\`, \`top = (1 - y) / 2 × height\`. This is useful for off-screen indicators, such as an arrow at the screen edge pointing towards an unseen objective. For a point behind the camera, x and y come out mirrored, so negate both before you place the arrow. A z above 1 can also mean "beyond the far plane", so test for it with \`point.clone().applyMatrix4(camera.matrixWorldInverse).z > 0\`, which is true only behind the camera.

## Common mistakes

- **HUD blocks the canvas.** Set \`pointer-events: none\` on overlays and enable it only on interactive parts.
- **Rewriting the DOM every frame.** Compare first, and update only when the visible text changes.
- **Sizing the label renderer with the pixel ratio.** CSS2DRenderer works in CSS pixels.
- **Fake buttons.** A clickable \`<div>\` has no keyboard or screen reader support. Use \`<button>\`.
- **Forgetting focus.** Opening a menu without moving focus leaves keyboard users typing into the game.`,
          keyTerms: [
            { term: "HUD", definition: "Heads-up display: on-screen status such as score, time and health, drawn over the game view." },
            { term: "CSS2DRenderer", definition: "A three.js add-on that positions HTML elements at the screen positions of CSS2DObjects." },
            { term: "Fallback content", definition: "Content inside a canvas element, shown only without canvas support or scripting; assistive technology can read it at any time." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "From NDC to an overlay position",
            prompt: `Write \`ndcToScreen(ndc, width, height)\`. \`ndc\` is \`{ x, y, z }\` as returned by \`vector.project(camera)\`; \`width\` and \`height\` are the canvas's CSS size. Return \`{ left, top, visible }\`:

- \`left = (x + 1) / 2 * width\`
- \`top = (1 - y) / 2 * height\`
- \`visible\` is true only when \`z\` is between -1 and 1 inclusive **and** both x and y are between -1 and 1 inclusive.`,
            starter: `function ndcToScreen(ndc, width, height) {
  return { left: ndc.x * width, top: ndc.y * height, visible: true };
}
`,
            solution: `function ndcToScreen(ndc, width, height) {
  const left = ((ndc.x + 1) / 2) * width;
  const top = ((1 - ndc.y) / 2) * height;
  const inside = (v) => v >= -1 && v <= 1;
  return { left, top, visible: inside(ndc.x) && inside(ndc.y) && inside(ndc.z) };
}
`,
            tests: [
              { name: "centre maps to the middle", check: "(() => { const s = ndcToScreen({ x: 0, y: 0, z: 0.5 }, 800, 600); return s.left === 400 && s.top === 300 && s.visible; })()" },
              { name: "NDC top-left maps to (0, 0)", check: "(() => { const s = ndcToScreen({ x: -1, y: 1, z: 0 }, 800, 600); return s.left === 0 && s.top === 0 && s.visible; })()" },
              { name: "y is flipped", check: "(() => { const s = ndcToScreen({ x: 0, y: -0.5, z: 0 }, 800, 600); return s.top === 450; })()" },
              { name: "points behind the camera are hidden", check: "ndcToScreen({ x: 0, y: 0, z: 1.2 }, 800, 600).visible === false" },
              { name: "points in front of the near plane are hidden", check: "ndcToScreen({ x: 0, y: 0, z: -1.2 }, 800, 600).visible === false" },
              { name: "points off-screen are hidden", check: "ndcToScreen({ x: 1.5, y: 0, z: 0.3 }, 800, 600).visible === false" },
            ],
            hints: ["This is the picking conversion run backwards.", "Check all three components for visibility."],
          },
          check: [
            {
              type: "single",
              prompt: "After adding an HTML HUD over the canvas, dragging on the game no longer tilts the board, although keys still work. What is the likely fix?",
              options: [
                "Set pointer-events: none on the HUD layer",
                "Raise the canvas's z-index above the HUD",
                "Give the HUD aria-hidden=\"true\"",
                "Move the HUD inside the canvas element",
              ],
              answer: 0,
              feedback: [
                "Correct: the overlay is catching pointer events meant for the canvas.",
                "That hides the HUD behind the canvas.",
                "aria-hidden affects assistive technology, not pointer hit-testing.",
                "Content inside a canvas is fallback content, so players would not see it on the page.",
              ],
              explain: "Overlays receive pointer events by default. pointer-events: none lets them pass through to the canvas.",
            },
            {
              type: "single",
              prompt: "What does CSS2DRenderer do with a CSS2DObject whose position is behind the camera?",
              options: [
                "Sets its element's display to none",
                "Draws it mirrored on the opposite side",
                "Throws an error during render()",
                "Leaves it at its last on-screen position",
              ],
              answer: 0,
              feedback: [
                "Correct: points outside the near-far depth range are hidden.",
                "The renderer checks the projected depth precisely to avoid that artefact.",
                "Off-screen labels are normal and do not throw.",
                "It updates or hides every label every frame.",
              ],
              explain: "CSS2DRenderer hides labels whose projected z is outside -1..1, which includes points behind the camera.",
            },
          ],
          takeaways: [
            "Put HUDs and menus in HTML over the canvas; overlays pass pointer events through with pointer-events: none.",
            "Update HUD text only when the displayed value changes, and use real buttons with focus management for menus.",
            "CSS2DRenderer pins HTML labels to 3D objects; size it in CSS pixels and render it after the WebGL renderer.",
          ],
          resources: [
            { title: "Aligning HTML elements to 3D (three.js manual)", url: "https://threejs.org/manual/#en/align-html-elements-to-3d", note: "Projecting positions for HTML labels" },
            { title: "CSS2DRenderer (three.js docs)", url: "https://threejs.org/docs/pages/CSS2DRenderer.html", note: "CSS2DRenderer and CSS2DObject" },
          ],
        },
        {
          id: "game-state-and-screens",
          title: "Game state stores and a state machine for screens",
          objectives: [
            "Keep game state in a plain JavaScript store, separate from three.js objects",
            "Drive title, playing, paused and results screens with a finite state machine",
            "Run enter and exit actions when screens change",
          ],
          body: `As soon as a game has a title screen, a pause menu and a results screen, flags start to pile up: \`isPaused\`, \`isPlaying\`, \`showResults\`, \`levelLoading\`. Soon there are combinations that should be impossible, such as paused and on the title screen, and bugs that come from them. Two plain-JavaScript patterns prevent this: a **store** that owns the game's data, and a **state machine** that owns which screen is active. The theory of state machines and event buses is taught in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson applies it to a three.js game. The store and state machine are plain JavaScript, but you connect them to three.js in your own project.

## A store, not scattered variables

A store is one object that holds all gameplay data, plus a few functions that change it. Keep it free of three.js and DOM types, using plain numbers, strings and arrays. That gives three benefits. You can test it in Node, as the exercises in this course do. You can save it with \`JSON.stringify\`. And it makes clear that meshes are views of the state, not the state itself.

\`\`\`javascript
// state.js: no imports from three or the DOM
export function createStore() {
  const state = {
    screen: "title",
    levelIndex: 0,
    elapsed: 0,
    gemsCollected: 0,
    gemsTotal: 0,
    falls: 0,
    settings: { reducedMotion: false, invertY: false, sensitivity: 1 },
  };
  const listeners = new Set();
  return {
    get: () => state,
    update(change) {
      Object.assign(state, change);
      listeners.forEach((fn) => fn(state));
    },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
\`\`\`

The renderer reads the store every frame. The HUD subscribes and updates its text when values change.

## A state machine for screens

A **finite state machine** (FSM) has a set of states, one current state, and a table of allowed **transitions**: in state X, event E moves you to state Y. Events that are not in the table are ignored. That is the whole trick. "Pause" while on the title screen does nothing, because nobody wrote that transition.

:::example Worked example: the screens of a marble game
\`\`\`javascript
const transitions = {
  title:         { start: "loading" },
  loading:       { loaded: "playing", failed: "title" },
  playing:       { pause: "paused", complete: "levelComplete", hidden: "paused" },
  paused:        { resume: "playing", quit: "title" },
  levelComplete: { next: "loading", finish: "gameComplete" },
  gameComplete:  { restart: "title" },
};

const onEnter = {
  paused: () => { showMenu("#pause-menu"); announce("Paused"); },
  playing: () => { pressed.clear(); hideMenus(); canvas.focus(); },   // drop stale presses
  levelComplete: () => { saveBestTime(); showMenu("#results"); },
};
const onExit = {
  paused: () => hideMenu("#pause-menu"),
};

function send(event) {
  const from = store.get().screen;
  const to = transitions[from]?.[event];
  if (!to) return false;                  // not allowed here: ignore
  onExit[from]?.();
  store.update({ screen: to });
  onEnter[to]?.();
  return true;
}
\`\`\`

Trace a session. The player presses Start: \`title\` goes to \`loading\`. The level finishes loading: \`playing\`. The player switches tabs, and the \`visibilitychange\` handler sends \`hidden\`: \`paused\`, and the pause menu appears. Switching back sends nothing, so the game stays paused until the player chooses Resume, which is the friendly behaviour. Pressing Escape on the title screen sends \`pause\`, which is not in \`title\`'s table, so nothing happens and no flag can get out of step.
:::

## Events from gameplay

The simulation should not call \`showMenu\` or update the HUD directly. Instead it reports what happened, such as "gem collected", "marble fell" or "level complete", as small event objects. Listeners decide what each event means for their own layer. The HUD refreshes the gem count, the announcer speaks "Gem collected, 3 of 5", the audio plays a chime, and the state machine receives \`complete\` when the level ends. A minimal event bus is a \`Map\` from event names to sets of listener functions, with \`on\`, \`off\` and \`emit\`. This keeps the rules testable in Node, because a test can listen for \`levelComplete\` without a DOM, and it means a new feature, such as an achievement tracker, is another listener rather than another edit to the simulation.

## Where the machine meets the loop

The frame loop asks the machine what to do:

\`\`\`javascript
function frame(timestamp) {
  timer.update(timestamp);
  const dt = Math.min(timer.getDelta(), 0.1);
  if (consumePressed("pause")) send(store.get().screen === "paused" ? "resume" : "pause");
  const screen = store.get().screen;
  if (screen === "playing") {                                // gameplay only while playing
    const { alpha } = stepper.advance(dt, (step) => {
      savePreviousState();
      simulate(step);
    });
    syncVisuals(alpha);
  }
  animateDecorations(dt, screen);                             // menus can still have motion
  renderer.render(activeScene, camera);
}
\`\`\`

\`stepper\` is \`createFixedStepper(STEP, MAX_STEPS)\` from Module 2, so the marble still moves smoothly between steps. Paused means "no simulation steps", not "no rendering". The scene stays visible behind a translucent menu, and decorative motion can continue or stop according to the reduced-motion setting. Input actions are also routed by screen. In \`playing\`, arrow keys tilt the board. On any other screen, ignore every game key except Escape. The frame callback consumes \`pause\`, not the simulation, because no steps run while the game is paused. In a menu, Tab moves focus between buttons, and the browser handles that if the buttons are real. Moving between them with arrow keys needs your own code.

## Saving what matters

Persist only what should survive a reload, such as settings and best times, under a versioned key, and read it defensively:

\`\`\`javascript
function loadSaved(storage) {
  try {
    const data = JSON.parse(storage.getItem("tilt-labyrinth:v1") ?? "null");
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};                                  // corrupted: start fresh
  }
}
\`\`\`

Passing \`storage\` in as an argument, instead of using \`localStorage\` directly, lets tests supply a fake.

## Common mistakes

- **Boolean flags for screens.** They allow impossible combinations. Use one \`screen\` value and a transition table.
- **Changing screen by assignment.** \`state.screen = "paused"\` skips the enter and exit actions. Always go through \`send\`.
- **Stopping the render loop to pause.** The screen freezes and menus over the canvas look broken. Stop the simulation steps instead.
- **Storing meshes in the store.** State becomes unserialisable and untestable. Store ids and numbers, and look up meshes in the view.
- **Auto-resuming when the tab returns.** Players come back to a game already running. Stay paused until they choose to resume.`,
          keyTerms: [
            { term: "Store", definition: "A single object that owns game data and notifies listeners when it changes." },
            { term: "Finite state machine", definition: "A model with one current state and a table of allowed transitions triggered by events." },
            { term: "Transition table", definition: "A map from each state and event to the next state; anything missing is not allowed." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A screen state machine",
            prompt: `Write \`createScreenMachine(transitions, initial, hooks)\`. \`transitions\` maps state names to \`{ event: nextState }\`. \`hooks\` may contain \`enter\` and \`exit\` objects mapping state names to functions. Return an object with:

- \`state()\`: the current state.
- \`send(event)\`: if the current state has a transition for \`event\`, run \`hooks.exit[current]\` (if any), switch state, run \`hooks.enter[next]\` (if any), and return \`true\`. Otherwise change nothing and return \`false\`.
- \`history()\`: an array of every state entered, starting with \`initial\`.

\`hooks\` may be omitted entirely.`,
            starter: `function createScreenMachine(transitions, initial, hooks) {
  let current = initial;
  return {
    state: () => current,
    send(event) {
      current = event;
      return true;
    },
    history: () => [current],
  };
}
`,
            solution: `function createScreenMachine(transitions, initial, hooks = {}) {
  let current = initial;
  const visited = [initial];
  const enter = hooks.enter || {};
  const exit = hooks.exit || {};
  return {
    state: () => current,
    send(event) {
      const next = (transitions[current] || {})[event];
      if (!next) return false;
      if (exit[current]) exit[current]();
      current = next;
      visited.push(next);
      if (enter[next]) enter[next]();
      return true;
    },
    history: () => visited.slice(),
  };
}
`,
            tests: [
              { name: "valid transition changes state", check: "(() => { const m = createScreenMachine({ title: { start: 'playing' } }, 'title'); return m.send('start') === true && m.state() === 'playing'; })()" },
              { name: "unknown events are ignored", check: "(() => { const m = createScreenMachine({ title: { start: 'playing' } }, 'title'); return m.send('pause') === false && m.state() === 'title'; })()" },
              { name: "enter and exit hooks run in order", check: "(() => { const log = []; const m = createScreenMachine({ playing: { pause: 'paused' } }, 'playing', { exit: { playing: () => log.push('exit playing') }, enter: { paused: () => log.push('enter paused') } }); m.send('pause'); return log.join('|') === 'exit playing|enter paused'; })()" },
              { name: "history records each state entered", check: "(() => { const t = { title: { start: 'playing' }, playing: { pause: 'paused' }, paused: { resume: 'playing' } }; const m = createScreenMachine(t, 'title'); m.send('start'); m.send('pause'); m.send('resume'); m.send('start'); return m.history().join(',') === 'title,playing,paused,playing'; })()" },
              { name: "rejected events run no hooks", check: "(() => { let ran = false; const m = createScreenMachine({ title: { start: 'playing' } }, 'title', { exit: { title: () => { ran = true; } } }); m.send('quit'); return ran === false; })()" },
              { name: "the enter hook sees the new state", check: "(() => { let seen = ''; const m = createScreenMachine({ title: { start: 'playing' } }, 'title', { enter: { playing: () => { seen = m.state(); } } }); m.send('start'); return seen === 'playing'; })()" },
            ],
            hints: ["Look up transitions[current][event]; undefined means not allowed.", "Default hooks to {} so missing hooks are safe."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A tester presses Escape on the results screen. The pause menu appears over the results, and choosing Resume starts the next level's timer while the results are still showing.",
              prompt: "Which design prevents this class of bug?",
              options: [
                "A transition table in which results has no pause transition",
                "An extra isResults flag checked inside the Escape key handler",
                "Disabling the Escape key whenever any menu is open",
                "Hiding the pause menu with CSS while results are visible",
              ],
              answer: 0,
              feedback: [
                "Correct: with an explicit table, pause is simply not allowed from results.",
                "More flags means more combinations to keep consistent; this patches one symptom.",
                "Escape is useful in menus (for example to go back); the problem is the missing rules.",
                "The pause state would still be entered and the timer would still start.",
              ],
              explain: "A finite state machine allows only the transitions you list, so impossible combinations cannot happen.",
            },
            {
              type: "single",
              prompt: "What should the frame loop do while the screen is paused?",
              options: [
                "Keep rendering, but run no simulation steps",
                "Call setAnimationLoop(null) until Resume",
                "Run simulation with dt set to a tiny value",
                "Dispose the scene and rebuild it on Resume",
              ],
              answer: 0,
              feedback: [
                "Correct: the world stays visible behind the menu and nothing gameplay-related advances.",
                "Stopping the loop freezes menus over the canvas and any decorative motion.",
                "A tiny dt still advances gameplay slowly and complicates the code.",
                "Rebuilding is slow and discards state.",
              ],
              explain: "Pausing gates the simulation, not the renderer.",
            },
          ],
          takeaways: [
            "Keep game data in a plain, serialisable store; meshes and DOM are views of it.",
            "Model screens with one state value and a transition table; ignore events with no transition.",
            "Pause by skipping simulation steps, run enter and exit hooks on every change, and load saved data defensively.",
          ],
        },
        {
          id: "levels-from-data",
          title: "Levels from text grids, rendered with InstancedMesh",
          objectives: [
            "Parse and validate a level written as a text grid",
            "Convert grid cells to world positions centred on the origin",
            "Render hundreds of tiles in one draw call with InstancedMesh",
          ],
          body: `Placing every wall by hand in code is slow to write and miserable to change. Data-driven levels separate **what** a level contains from **how** the engine builds it. A designer edits a small text file, the game reads it, and nobody touches the build code. Level-design principles, such as teaching a mechanic through layout and pacing difficulty, are owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson covers the format, the parser and efficient rendering in three.js. The parser can run anywhere, while the instanced walls need your own three.js project.

## A text-grid format

A grid of characters is easy to read, to diff in version control and to edit in any text editor. Each character is one tile:

\`\`\`text
#########
#S..*..o#
#.##.##.#
#*.....*#
#.##.##.#
#o..*..G#
#########
\`\`\`

Here \`#\` is a wall, \`.\` is floor, \`o\` is a hole, \`*\` is a gem on floor, \`S\` is the start and \`G\` is the goal. Store per-level settings that don't fit in a grid, such as the name, a par time or the tilt limit, in JSON next to it:

\`\`\`json
{ "id": "level-2", "name": "Crossroads", "parSeconds": 40, "grid": "level-2.txt" }
\`\`\`

## Parse, then validate

Parsing turns characters into a list of typed cells. Validation catches mistakes before they reach the player: ragged rows, a missing start, two starts, or unknown characters. Throw a clear error that names the level and the row, because a level that loads wrong is far harder to debug than one that refuses to load.

## Grid to world

Each cell \`(col, row)\` becomes a world position. Centring the level on the origin keeps the camera and the tilt pivot simple:

\`\`\`javascript
const x = (col - (cols - 1) / 2) * TILE;
const z = (row - (rows - 1) / 2) * TILE;
\`\`\`

Rows grow downwards in the text and +Z points towards the viewer in three.js, so the top line of the file is the far edge of the board, which reads naturally from a camera above and in front. The inverse, from world to cell, is \`col = Math.round(x / TILE + (cols - 1) / 2)\`. Collision uses that to look up the tiles around the marble, the broad phase from Module 4.

## One draw call for many tiles

A level with 60 walls built as 60 meshes costs 60 **draw calls** (one CPU request to the GPU each). \`InstancedMesh\` draws many copies of one geometry and material in a single call, each with its own transform matrix:

:::example Worked example: building the board from a parsed level
\`\`\`javascript
const TILE = 1;
const wallGeometry = new THREE.BoxGeometry(TILE, 0.6, TILE);
const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x8892a6, roughness: 0.8 });

function buildWalls(level, board) {
  const walls = level.cells.filter((c) => c.type === "wall");
  const mesh = new THREE.InstancedMesh(wallGeometry, wallMaterial, walls.length);
  const matrix = new THREE.Matrix4();
  const color = new THREE.Color();

  walls.forEach((cell, i) => {
    matrix.makeTranslation(cell.x, 0.3, cell.z);
    mesh.setMatrixAt(i, matrix);
    color.setHSL(0.6, 0.1, 0.5 + ((cell.col * 7 + cell.row * 3) % 5) * 0.03);
    mesh.setColorAt(i, color);                 // subtle variation, same draw call
  });
  mesh.instanceMatrix.needsUpdate = true;      // needed for changes after the first draw
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();                // so culling and raycasts use the real extent
  mesh.castShadow = true;                      // needs renderer.shadowMap.enabled (Module 6)
  mesh.receiveShadow = true;
  board.add(mesh);
  return mesh;
}
\`\`\`

For the grid above, that is 36 wall tiles in **one** draw call instead of 36. The colour formula uses only the cell's coordinates, so the variation is identical on every load, with no random numbers. \`computeBoundingSphere\` matters because the bounding sphere is computed from the geometry and the current instance matrices the first time it is needed, and then kept. If you change matrices after that, for example after the mesh has been drawn once, the old sphere stays, and frustum culling may hide the whole set of walls while some are still in view. Calling it after every change of matrices is a safe habit. A raycast against the mesh reports \`instanceId\`, which indexes \`walls\` to tell you which tile was hit. When the level unloads, call \`mesh.dispose()\`, which frees the instance buffers. \`renderer.info.memory\` doesn't count them (Module 2).
:::

## Which tile is the marble on?

\`buildWalls\` and the code below need \`level.cells\`, a list of every cell in reading order. The exercise's parser doesn't build one, so add \`cells: []\` to its result and one line inside its inner loop, after \`p\` is set:

\`\`\`javascript
const TYPES = { "#": "wall", ".": "floor", o: "hole", "*": "gem", S: "start", G: "goal" };
out.cells.push({ type: TYPES[ch], col, row, ...p });
\`\`\`

The inverse formula then finds the tile under a point. A marble falls when its **centre** is over a hole:

\`\`\`javascript
function tileAt(level, x, z) {
  const col = Math.round(x / TILE + (level.cols - 1) / 2);
  const row = Math.round(z / TILE + (level.rows - 1) / 2);
  return level.cells[row * level.cols + col];
}

// at the end of each simulation step
if (tileAt(level, marble.curr.x, marble.curr.z)?.type === "hole") respawn();
\`\`\`

\`respawn\` copies the start position into both \`marble.prev\` and \`marble.curr\`, sets the velocity to zero and counts a fall. If you reset only \`curr\`, interpolation slides the marble back across the board.

## Testing levels like code

Because levels are data and the parser is plain JavaScript, you can test every level in Node before anyone plays it. A useful test parses each file and then runs a **flood fill** from the start cell across floor, gem and goal cells, treating walls and holes as blocked. If the fill does not reach the goal and every gem, the level is unwinnable, and the test fails with the level's name. That one check catches the most common authoring error, a gem sealed behind a wall, every time you edit a grid. The grid above passes: the goal and all four gems can be reached without crossing a hole. The same idea extends to other rules you care about, such as a minimum distance between the start and the first hole, or a cap on level size for performance.

Floors work the same way, with a second \`InstancedMesh\` for floor tiles. Holes are simply cells with no floor instance. Gems are few and animated individually, so ordinary meshes are fine. If a tile changes during play, such as a breaking floor, update its matrix with \`setMatrixAt\` and set \`needsUpdate\` again. To hide one instance cheaply, scale its matrix to zero.

## Common mistakes

- **Forgetting \`setMatrixAt\`.** A new \`InstancedMesh\` gives every instance the identity matrix, so tiles you never place pile up at the origin.
- **Changing matrices without \`instanceMatrix.needsUpdate = true\`.** The first draw uploads the matrices anyway. After that, the GPU keeps the old ones until you set this flag. Setting it in the build code too is a harmless habit.
- **Skipping \`computeBoundingSphere()\`.** If matrices change after the first draw, all instances vanish together when the stale bound leaves the view.
- **Off-by-half centring.** Use \`(cols - 1) / 2\`, not \`cols / 2\`, or the board is shifted by half a tile.
- **No validation.** A level with no start crashes deep in the gameplay code. Fail early with a message.
- **One mesh per tile.** Draw calls explode. Instance repeated tiles.`,
          keyTerms: [
            { term: "Data-driven level", definition: "A level described by data (text or JSON) that generic code turns into a scene." },
            { term: "setMatrixAt", definition: "The InstancedMesh method that sets one instance's transform matrix." },
            { term: "instanceMatrix.needsUpdate", definition: "The flag that tells three.js to upload instance matrices you changed after the first draw." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parse a level grid",
            prompt: `Write \`parseLevel(text, tile)\`. \`text\` is a level grid using \`#\` wall, \`.\` floor, \`o\` hole, \`*\` gem, \`S\` start, \`G\` goal. Ignore leading and trailing blank lines (trim the text first). Return:

\`\`\`text
{ cols, rows, walls: [{ x, z }], holes: [{ x, z }], gems: [{ x, z }], start: { x, z }, goal: { x, z } }
\`\`\`

with world positions \`x = (col - (cols - 1) / 2) * tile\` and \`z = (row - (rows - 1) / 2) * tile\`, listed in reading order (row by row, left to right).

Throw an \`Error\` if rows have different lengths, if there is not exactly one \`S\`, if there is not exactly one \`G\`, or if any other character appears.`,
            starter: `function parseLevel(text, tile) {
  const lines = text.split("\\n");
  const out = { cols: lines[0].length, rows: lines.length, walls: [], holes: [], gems: [], start: null, goal: null };
  lines.forEach((line, row) => {
    [...line].forEach((ch, col) => {
      const p = { x: col * tile, z: row * tile };
      if (ch === "#") out.walls.push(p);
      if (ch === "S") out.start = p;
    });
  });
  return out;
}
`,
            solution: `function parseLevel(text, tile) {
  const lines = text.trim().split("\\n").map((l) => l.trimEnd());
  const rows = lines.length;
  const cols = lines[0].length;
  if (lines.some((l) => l.length !== cols)) throw new Error("Rows must all have the same length");
  const out = { cols, rows, walls: [], holes: [], gems: [], start: null, goal: null };
  let starts = 0, goals = 0;
  lines.forEach((line, row) => {
    [...line].forEach((ch, col) => {
      const p = { x: (col - (cols - 1) / 2) * tile, z: (row - (rows - 1) / 2) * tile };
      if (ch === "#") out.walls.push(p);
      else if (ch === "o") out.holes.push(p);
      else if (ch === "*") out.gems.push(p);
      else if (ch === "S") { out.start = p; starts++; }
      else if (ch === "G") { out.goal = p; goals++; }
      else if (ch !== ".") throw new Error("Unknown tile '" + ch + "' at row " + row);
    });
  });
  if (starts !== 1) throw new Error("Level needs exactly one start");
  if (goals !== 1) throw new Error("Level needs exactly one goal");
  return out;
}
`,
            tests: [
              { name: "counts rows and columns", check: "(() => { const l = parseLevel('#####\\n#S*G#\\n#####', 1); return l.cols === 5 && l.rows === 3; })()" },
              { name: "centres the grid on the origin", check: "(() => { const l = parseLevel('#####\\n#S*G#\\n#####', 1); return l.gems.length === 1 && l.gems[0].x === 0 && l.gems[0].z === 0; })()" },
              { name: "applies the tile size", check: "(() => { const l = parseLevel('#####\\n#S*G#\\n#####', 2); return l.start.x === -2 && l.goal.x === 2 && l.walls[0].x === -4 && l.walls[0].z === -2; })()" },
              { name: "collects walls and holes in reading order", check: "(() => { const l = parseLevel('#o#\\nS.G\\n###', 1); return l.walls.length === 5 && l.holes.length === 1 && l.holes[0].x === 0 && l.holes[0].z === -1 && l.walls.map((w) => (w.x + 0) + ',' + (w.z + 0)).join(' ') === '-1,-1 1,-1 -1,1 0,1 1,1'; })()" },
              { name: "ignores surrounding blank lines", check: "(() => { const l = parseLevel('\\n###\\n#SG\\n###\\n', 1); return l.rows === 3; })()" },
              { name: "rejects ragged rows", check: "(() => { try { parseLevel('###\\n#SG#\\n###', 1); return false; } catch (e) { return e instanceof Error; } })()" },
              { name: "rejects two starts", check: "(() => { try { parseLevel('#S#\\nSG.', 1); return false; } catch (e) { return true; } })()" },
              { name: "rejects a missing start", check: "(() => { try { parseLevel('###\\n#.G\\n###', 1); return false; } catch (e) { return true; } })()" },
              { name: "rejects a missing goal", check: "(() => { try { parseLevel('###\\n#S.\\n###', 1); return false; } catch (e) { return true; } })()" },
              { name: "rejects two goals", check: "(() => { try { parseLevel('####\\n#SGG\\n####', 1); return false; } catch (e) { return true; } })()" },
              { name: "rejects unknown characters", check: "(() => { try { parseLevel('#S#\\n#GX', 1); return false; } catch (e) { return true; } })()" },
            ],
            hints: [
              "Trim the text first, then split on newlines.",
              "Use (cols - 1) / 2 so the middle column of an odd-width grid lands on x = 0.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Your InstancedMesh of 40 floor tiles renders every tile at the board's centre. What did the build code most likely forget?",
              options: [
                "Calling setMatrixAt for each instance",
                "Setting instanceMatrix.needsUpdate to true",
                "Creating 40 materials, one per instance",
                "Calling computeBoundingSphere after the loop",
              ],
              answer: 0,
              feedback: [
                "Correct: a new InstancedMesh fills every matrix with the identity, so instances you never place all sit at the origin.",
                "The first draw uploads the matrices anyway; the flag is needed when you change them after the mesh has been drawn.",
                "Instancing shares one material, and materials don't set positions.",
                "A stale bound can make the whole mesh vanish from view; it doesn't move any tile.",
              ],
              explain: "setMatrixAt places each instance; until you call it, an instance keeps the identity matrix. Set needsUpdate when you change matrices after the first draw.",
            },
            {
              type: "fill",
              prompt: "For a grid 9 columns wide with tile size 1, the middle column (index 4) should land at x = 0. The formula is `x = (col - (cols - 1) / 2) * tile`. What x does column 0 get?",
              accept: ["-4", "-4.0"],
              explain: "(0 - 8 / 2) * 1 = -4. The columns run from -4 to +4, centred on the origin.",
            },
          ],
          takeaways: [
            "Describe levels as data (text grids plus JSON settings) and validate them with clear errors on load.",
            "Map cells to world space with (index - (count - 1) / 2) * tile so the level is centred.",
            "Render repeated tiles with InstancedMesh: setMatrixAt places them, needsUpdate uploads later changes, computeBoundingSphere keeps culling right, and dispose frees the buffers.",
          ],
          resources: [
            { title: "InstancedMesh (three.js docs)", url: "https://threejs.org/docs/pages/InstancedMesh.html", note: "setMatrixAt, setColorAt, count" },
            { title: "Optimizing lots of objects (three.js manual)", url: "https://threejs.org/manual/#en/optimize-lots-of-objects", note: "Why fewer draw calls matter" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Your timer HUD updates `textContent` every frame inside an `aria-live=\"polite\"` region. Screen reader users report a constant stream of numbers that drowns out everything else.",
            prompt: "What is the best change?",
            options: [
              "Keep the timer out of the live region; announce events only",
              "Change the region to aria-live=\"assertive\" so updates are spoken sooner",
              "Update the timer every frame, but with a shorter time format",
              "Draw the timer on a textured plane in the 3D scene instead",
            ],
            answer: 0,
            feedback: [
              "Correct: a live region is for occasional announcements; a ticking timer belongs in normal, readable text.",
              "Assertive interrupts the user even more.",
              "Any per-frame change in a live region is still announced constantly.",
              "That hides the timer from assistive technology entirely.",
            ],
            explain: "Live regions announce every change. Keep fast-changing values out of them and announce events such as 'Gem collected, 3 of 5'.",
          },
          {
            type: "debug",
            prompt: "Pressing P on the title screen puts the game into the paused state, a transition the table does not allow. Click the line that bypasses the state machine.",
            language: "javascript",
            code: `window.addEventListener("keydown", (e) => {
  if (e.code === "KeyP") {
    store.get().screen = "paused";
  }
});`,
            answerLine: 3,
            fix: "send(\"pause\");",
            explain: "Assigning the screen directly skips the transition table and the enter and exit hooks. Send the event and let the machine decide.",
          },
          {
            type: "multi",
            prompt: "You move the instances of an InstancedMesh that has already been drawn. Which steps are required for it to render and cull correctly? Select all that apply.",
            options: [
              "Call setMatrixAt for each instance",
              "Set instanceMatrix.needsUpdate = true",
              "Call computeBoundingSphere() after setting matrices",
              "Give each instance its own geometry",
              "Call renderer.compile() after every setMatrixAt",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: that writes each instance's transform.",
              "Yes: that uploads the changed matrices.",
              "Yes: the bound must cover the instances, or culling hides them.",
              "No: all instances share one geometry and one material.",
              "No: matrices are uploaded as attribute data; no shader recompilation is involved.",
            ],
            explain: "Set matrices, flag them for upload, and recompute the bounds so culling and raycasting use the real extent.",
          },
          {
            type: "single",
            prompt: "Why keep the game store free of three.js objects?",
            options: [
              "It can be tested in Node and saved as JSON",
              "three.js objects cannot be stored in a JavaScript object",
              "Stores run on a separate thread from the renderer",
              "InstancedMesh requires a store without meshes",
            ],
            answer: 0,
            feedback: [
              "Correct: plain data is portable, testable and serialisable; meshes are views of it.",
              "They can be stored; it is just a poor design choice.",
              "A store is ordinary code on the main thread.",
              "InstancedMesh has no such requirement.",
            ],
            explain: "Plain data separates rules from rendering, which makes tests and saves straightforward.",
          },
          {
            type: "code",
            prompt: "Complete the CSS that lets pointer drags pass through the HUD to the canvas.",
            language: "text",
            code: `#hud {
  position: absolute;
  inset: 0;
  pointer-events: ____;
}`,
            accept: ["none"],
            explain: "pointer-events: none makes the overlay transparent to pointer hit-testing.",
          },
          {
            type: "order",
            prompt: "Order what happens when the player pauses with the state machine from this module.",
            items: [
              "The input layer sends the pause event",
              "The machine finds pause in the playing state's transitions",
              "The exit hook for playing runs",
              "The store's screen becomes paused",
              "The enter hook shows the pause menu and moves focus",
              "The next frame renders without running simulation steps",
            ],
            explain: "Events go to the machine, which checks the table, runs exit, changes state, runs enter; the loop then sees the new screen.",
          },
        ],
      },
    },
    {
      id: "accessibility-performance-debugging",
      title: "Accessibility, performance and debugging",
      summary: "Make a three.js game playable by more people, measure and cut its rendering cost with renderer.info, and debug it with helpers, lil-gui, DevTools and context-loss handling before you ship.",
      lessons: [
        {
          id: "accessible-3d-games",
          title: "Accessible 3D games in the browser",
          objectives: [
            "Provide keyboard, pointer and gamepad alternatives for every action",
            "Respect reduced motion, keep the HUD readable and announce game events with aria-live",
            "Show a clear message when WebGL 2 is missing, and pause on visibilitychange and blur",
          ],
          body: `A canvas is a picture. Screen readers cannot see inside it, keyboards cannot focus things in it, and the browser's text-size settings do not change it. Making a three.js game accessible means building the parts people interact with out of things the browser already makes accessible, and designing the 3D part so that more people can play it. The principles (remappable controls, readable information, motion options, captions, difficulty options) are taught in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson is the implementation checklist for a web game. Check each item in your own project with a keyboard, a screen reader and the settings of your system.

## Every action, more than one way

List every action in your game and check that each one works with the keyboard alone, with a pointer alone, and with a gamepad if you support one. The action map from Module 3 makes this a matter of adding bindings rather than writing new code. Common gaps are camera control that needs a mouse drag (add keys), picking that needs a pointer (add target cycling), and holding several keys at once (offer toggles). Let players rebind keys, and save the bindings.

Avoid inputs that require speed or precision as the only option. A sensitivity setting, a slower tilt speed, or an assist that widens a narrow bridge costs little and lets many more people finish a level.

## Motion

Read \`prefers-reduced-motion\` as the default for an in-game setting, then let the player change it. Keep the setting live: listen for changes on the media query list too. With reduced motion on, remove camera shake, big zooms and swooping menu transitions, and replace them with fades or instant cuts. Motion that *is* the game, such as a rolling marble, stays. What goes is decoration that moves large parts of the view.

\`\`\`javascript
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
settings.reducedMotion = saved.reducedMotion ?? motionQuery.matches;
motionQuery.addEventListener("change", (e) => {
  if (saved.reducedMotion === undefined) settings.reducedMotion = e.matches;
});
\`\`\`

## A readable HUD

HTML HUD text (Module 5) can follow good practice: size it in \`rem\` so it respects the browser's font size, keep strong contrast against a solid or semi-opaque backing rather than over a busy scene, and never use colour as the only signal. A red-or-green "goal open" light should also change shape or show the word "Open". Offer a HUD scale setting for players on small or distant screens.

## Announcing events

An \`aria-live="polite"\` region tells screen readers to read changes when the user is idle. Use it for **events**, not values that change continuously: "Gem collected, 3 of 5", "Exit open", "Level complete in 42.3 seconds", "Paused". Keep messages short, and avoid repeating the same message several times a second. A marble rolling over two gems in quick succession should produce one combined announcement, not a queue.

## Fallback content and errors

Text inside the \`<canvas>\` element appears only without canvas support or scripting. It does **not** appear when WebGL fails, and a screen reader can read it while the game runs, so never put an error message there (Module 5). In r187, \`WebGLRenderer\` throws if it cannot create a WebGL 2 context. Catch that and show a visible message in the page:

:::example Worked example: starting safely, pausing politely
\`\`\`javascript
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
} catch (error) {
  document.querySelector("#no-webgl").hidden = false;   // "This game needs WebGL 2..."
  console.warn("WebGL 2 unavailable", error);
}
if (renderer) renderer.setAnimationLoop(frame);          // no renderer, no loop

document.addEventListener("visibilitychange", () => {
  if (document.hidden) machine.send("hidden");           // playing -> paused
});
window.addEventListener("blur", () => {
  actions.clear();                                       // release held keys
  machine.send("hidden");
});
\`\`\`

The game logic does not depend on the renderer existing, so menus, settings and saved times still work when WebGL fails, and the message tells the player why there is no picture. Every other use of \`renderer\` needs the same check, including the resize handler and the label renderer. Pausing on \`visibilitychange\` and \`blur\` means a player who answers a message or switches apps returns to a paused game rather than a lost level. The state machine (Module 5) ignores \`hidden\` when the game is not in \`playing\`, so the same handler is safe on the title screen.
:::

## Focus and menus

When a menu opens, move focus to its first control. When it closes, return focus to where it was, usually the canvas. Make sure Escape closes menus as well as opening the pause menu. Visible focus outlines must stay on; restyle them to fit your visual design rather than removing them.

## Common mistakes

- **Mouse-only camera or picking.** Add key bindings and target cycling.
- **Ignoring the system motion preference.** Default from \`prefers-reduced-motion\` and let the player override it.
- **Announcing everything.** A live region that speaks every timer tick is unusable. Announce events, and combine bursts.
- **Colour-only signals.** Pair colour with shape, icon or text.
- **No message when WebGL 2 is missing.** Catch the renderer's error and explain it in the page.
- **Running while hidden.** Pause on \`visibilitychange\` and \`blur\`, and stay paused until the player resumes.`,
          keyTerms: [
            { term: "aria-live", definition: "An attribute that makes screen readers announce changes to an element's content." },
            { term: "visibilitychange", definition: "A document event fired when the page becomes hidden or visible, for example on tab switches." },
            { term: "Reduced motion", definition: "A setting (and system preference) to minimise non-essential movement such as shake and zooms." },
          ],
          exercise: {
            type: "classify",
            title: "Which barrier does it remove?",
            prompt: "Sort each feature of a three.js game by the main access barrier it addresses.",
            categories: ["Input and motor", "Vision and reading", "Motion sensitivity", "Attention and interruptions"],
            items: [
              { text: "Rebindable keys and a gamepad alternative to mouse drags", category: "Input and motor" },
              { text: "A slower tilt speed option and toggle instead of hold", category: "Input and motor" },
              { text: "HUD text sized in rem on a solid backing", category: "Vision and reading" },
              { text: "The goal shows the word Open, not just a colour change", category: "Vision and reading" },
              { text: "Camera shake and zooms disabled when reduced motion is on", category: "Motion sensitivity" },
              { text: "Menu transitions become fades instead of swoops", category: "Motion sensitivity" },
              { text: "The game pauses on visibilitychange and stays paused", category: "Attention and interruptions" },
              { text: "The level timer stops while any menu is open", category: "Attention and interruptions" },
              { text: "Short aria-live announcements for gems and level completion", category: "Vision and reading" },
            ],
            explain: "Alternatives and tuning remove motor barriers; readable text, signals that don't rely on colour, and announcements for screen readers help with vision and reading; reduced motion helps people affected by movement; pausing and a stopped timer help players who are interrupted or need a break.",
          },
          check: [
            {
              type: "single",
              prompt: "In r187, what happens when WebGLRenderer cannot get a WebGL 2 context?",
              options: [
                "The constructor throws an error you can catch",
                "It silently falls back to WebGL 1",
                "It switches to WebGPU automatically",
                "It renders a blank canvas without any error",
              ],
              answer: 0,
              feedback: [
                "Correct: catch it and show your own visible message in the page.",
                "r187's WebGLRenderer requests WebGL 2 only.",
                "Automatic backend fallback is a WebGPURenderer feature, and it goes from WebGPU to WebGL 2, not the reverse.",
                "It throws instead, which is why you can detect the failure.",
              ],
              explain: "WebGLRenderer requests a 'webgl2' context and throws if that fails, so wrap construction in try/catch.",
            },
            {
              type: "scenario",
              scenario: "A player using a screen reader collects two gems within half a second. Your announcer queues 'Gem collected, 2 of 6' and 'Gem collected, 3 of 6'.",
              prompt: "What is the better behaviour?",
              options: [
                "Combine them into one short message: 'Gems collected, 3 of 6'",
                "Switch the region to aria-live=\"assertive\" so both are read at once",
                "Announce nothing, because the HUD already shows the gem count",
                "Repeat each announcement twice so neither is missed",
              ],
              answer: 0,
              feedback: [
                "Correct: one concise, up-to-date message respects the player's attention.",
                "Assertive interrupts other speech and still reads both messages.",
                "The visual HUD is not available to a screen reader user unless announced or navigated to.",
                "Repetition makes the stream of speech worse.",
              ],
              explain: "Announce events concisely and coalesce bursts so the latest state is what the player hears.",
            },
          ],
          takeaways: [
            "Give every action keyboard and pointer (and gamepad) paths, with rebinding and tuning options.",
            "Default reduced motion from the system preference, keep HUD text readable, and never rely on colour alone.",
            "Announce events concisely with aria-live, catch WebGL 2 failures with a clear message, and pause on visibilitychange and blur.",
          ],
          resources: [
            { title: "aria-live (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live", note: "Live region politeness levels" },
            { title: "visibilitychange event (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event", note: "Detecting hidden pages" },
            { title: "Understanding SC 2.3.3 Animation from Interactions (W3C)", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html", note: "Why motion options matter" },
          ],
        },
        {
          id: "performance-budgets",
          title: "Performance: draw calls, instancing, shadows and allocation",
          objectives: [
            "Read renderer.info to measure draw calls, triangles and GPU memory",
            "Reduce draw calls with InstancedMesh, mergeGeometries and shared materials, and detail with LOD",
            "Control the cost of textures and shadows and remove allocation from the frame loop",
          ],
          body: `Performance work starts with measuring. Guessing leads to hours spent optimising something that was never slow. The method (set a budget, measure, change one thing, measure again) and frame budgets in general are owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson covers what to measure in three.js and the usual fixes, in roughly the order they pay off. Take the measurements in your own project, on the slowest device you want to support.

## Measure with renderer.info

\`renderer.info\` is updated by every \`render\` call:

\`\`\`javascript
const { calls, triangles } = renderer.info.render;
const { geometries, textures } = renderer.info.memory;
debugOverlay.textContent = \`calls \${calls}  tris \${triangles}  geo \${geometries}  tex \${textures}\`;
\`\`\`

\`render.calls\` is the number of **draw calls** in the last frame, \`render.triangles\` is the triangles submitted, and \`memory\` counts live geometries and textures on the GPU. By default \`info.autoReset\` is true, so render counts reset each frame. If you render twice per frame (scene plus a minimap), set \`autoReset = false\` and call \`renderer.info.reset()\` yourself at the start of the frame to see the total. Watch \`memory\` across level changes to catch the leaks from Module 2.

For timing, record a few seconds in the browser DevTools **Performance** panel (next lesson). It shows whether frames are limited by JavaScript, by layout, or by the GPU.

## Draw calls first

Each draw call has a fixed CPU cost, whatever its size. Hundreds of small meshes often cost more than a few large ones. The tools:

- **InstancedMesh** for many copies of the same geometry and material that may move independently (Module 5's tiles, trees, coins).
- **\`mergeGeometries\`** from \`three/addons/utils/BufferGeometryUtils.js\` for static scenery that never moves on its own: combine many geometries into one, drawn with one material. Older tutorials call it \`mergeBufferGeometries\`, a name that no longer exists in r187.
- **Shared materials.** Meshes with identical settings should share one material object. It costs less memory and lets the renderer avoid needless program switches.

## Triangles and distance: LOD

\`THREE.LOD\` swaps between versions of an object by distance from the camera. \`lod.addLevel(detailedMesh, 0)\` and \`lod.addLevel(simpleMesh, 30)\` draw the simple version beyond 30 units. Use it for repeated complex props seen at very different distances. For a fixed-camera tabletop game it rarely matters.

## Textures

A texture costs width × height × 4 bytes, and roughly a third more with mipmaps. A 4096 × 4096 colour map is about 64 MB before mipmaps, on a phone with a small GPU budget. Size textures for how big they appear on screen. A floor tile seen at 100 pixels does not need 2048 pixels of detail. Prefer compressed formats where your pipeline supports them, and reuse textures between materials.

## Shadows

Shadows are **off** until you set \`renderer.shadowMap.enabled = true\`. You also need a light with \`castShadow = true\`, meshes that cast (\`castShadow\`) and meshes that show shadows (\`receiveShadow\`).

Every light with \`castShadow = true\` then renders the shadow-casting objects **again**, from the light's point of view, into a shadow map. Two shadowed lights mean roughly two extra scene passes. Keep it to one shadow-casting directional light. Fit its \`shadow.camera\` bounds tightly around the play area, so the \`shadow.mapSize\` pixels are not spread over empty space. Mark only objects that need it with \`castShadow\` and \`receiveShadow\`. If nothing that casts shadows moves, set \`renderer.shadowMap.autoUpdate = false\` and set \`renderer.shadowMap.needsUpdate = true\` once after building the level. And offer a "shadows off" setting for weaker devices; \`sun.castShadow = false\` removes the shadow and its extra pass.

## Garbage in the loop

\`new THREE.Vector3()\` inside a per-frame function allocates an object every frame. The garbage collector eventually pauses to reclaim them, which shows up as periodic hitches. Allocate temporaries once at module level and reuse them, and reuse short-lived game objects with a pool.

:::example Worked example: a pool for collection sparkles
Every collected gem spawns eight small sparkle meshes that live for half a second. Creating and disposing them each time allocates and churns GPU buffers. A pool creates them once.

\`\`\`javascript
function createPool(factory, reset) {
  const free = [];
  let created = 0;
  return {
    acquire() { if (free.length) return free.pop(); created++; return factory(); },
    release(item) { reset(item); free.push(item); },
    get created() { return created; },
  };
}

const sparkleGeometry = new THREE.OctahedronGeometry(0.05);
const sparkleMaterial = new THREE.MeshBasicMaterial({ color: 0xfff1a8 });
const sparkles = createPool(
  () => { const m = new THREE.Mesh(sparkleGeometry, sparkleMaterial); board.add(m); return m; },
  (m) => { m.visible = false; m.userData.age = 0; }
);

function spawnSparkle(position) {
  const sparkle = sparkles.acquire();
  sparkle.position.copy(position);
  sparkle.visible = true;          // release() hid it
  return sparkle;
}
\`\`\`

If each burst ends before the next begins, \`created\` stays at 8 however many gems are collected. When bursts overlap, the pool grows to the largest number of sparkles alive at once and then stops growing. All sparkles share one geometry and one material, so they cost no new GPU uploads. Releasing hides a sparkle instead of removing it from the scene, so whoever acquires one must place it and show it again. With hundreds of particles you would go further and use one \`InstancedMesh\`, updating instance matrices.
:::

## Common mistakes

- **Optimising before measuring.** Check \`renderer.info\` and a Performance recording first.
- **A mesh per repeated object.** Instance or merge.
- **No shadows at all.** \`renderer.shadowMap.enabled\` is still \`false\`, its default.
- **Every light casts shadows.** Use one shadow caster with a tight shadow camera, and offer a toggle.
- **Huge textures for small surfaces.** Size them to their on-screen footprint.
- **\`new Vector3()\` in update functions.** Reuse temporaries and pool short-lived objects.`,
          keyTerms: [
            { term: "renderer.info", definition: "Per-frame render counts (calls, triangles) and memory counts (geometries, textures) from WebGLRenderer." },
            { term: "mergeGeometries", definition: "A BufferGeometryUtils function that combines several geometries into one for fewer draw calls." },
            { term: "Object pool", definition: "A set of pre-created objects that are reused instead of allocated and discarded." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An object pool",
            prompt: `Write \`createPool(factory, reset)\` returning:

- \`acquire()\`: returns a free item if one exists, otherwise creates one with \`factory()\`.
- \`release(item)\`: calls \`reset(item)\` and returns it to the free list. Releasing an item that is already free must do nothing (no double entries).
- \`stats()\`: returns \`{ created, free, inUse }\`.

The starter creates a new item every time, which is exactly the allocation pools exist to avoid.`,
            starter: `function createPool(factory, reset) {
  let created = 0;
  return {
    acquire() { created++; return factory(); },
    release(item) { reset(item); },
    stats() { return { created, free: 0, inUse: created }; },
  };
}
`,
            solution: `function createPool(factory, reset) {
  const free = [];
  const freeSet = new Set();
  let created = 0;
  return {
    acquire() {
      if (free.length) { const item = free.pop(); freeSet.delete(item); return item; }
      created++;
      return factory();
    },
    release(item) {
      if (freeSet.has(item)) return;
      reset(item);
      free.push(item);
      freeSet.add(item);
    },
    stats() { return { created, free: free.length, inUse: created - free.length }; },
  };
}
`,
            tests: [
              { name: "creates on first acquire", check: "(() => { const p = createPool(() => ({}), () => {}); p.acquire(); return p.stats().created === 1 && p.stats().inUse === 1; })()" },
              { name: "reuses released items", check: "(() => { const p = createPool(() => ({}), () => {}); const a = p.acquire(); p.release(a); const b = p.acquire(); return a === b && p.stats().created === 1; })()" },
              { name: "reset runs on release", check: "(() => { const p = createPool(() => ({ age: 0 }), (o) => { o.age = 0; }); const a = p.acquire(); a.age = 5; p.release(a); return a.age === 0; })()" },
              { name: "steady state stops allocating", check: "(() => { let made = 0; const p = createPool(() => { made++; return {}; }, () => {}); for (let burst = 0; burst < 10; burst++) { const items = []; for (let i = 0; i < 8; i++) items.push(p.acquire()); items.forEach((it) => p.release(it)); } return made === 8 && p.stats().free === 8; })()" },
              { name: "double release is ignored", check: "(() => { const p = createPool(() => ({}), () => {}); const a = p.acquire(); p.release(a); p.release(a); const x = p.acquire(); const y = p.acquire(); return x !== y && p.stats().created === 2; })()" },
            ],
            hints: ["Keep a free array plus a Set to detect double release.", "inUse is created minus free."],
          },
          check: [
            {
              type: "single",
              prompt: "renderer.info.render.calls reports 412 for a level made of 400 identical crate meshes plus a few other objects. What is the most effective change?",
              options: [
                "Draw the crates with one InstancedMesh",
                "Lower the crates' texture size from 1024 to 512",
                "Add an LOD level for crates beyond 30 units",
                "Turn off antialiasing on the renderer",
              ],
              answer: 0,
              feedback: [
                "Correct: 400 draw calls become one.",
                "Smaller textures save memory and bandwidth, but each crate is still a draw call.",
                "LOD reduces triangles per crate, not the number of draw calls.",
                "Antialiasing affects fill cost, not the number of calls.",
              ],
              explain: "The count of draw calls is the problem; instancing collapses identical meshes into one call.",
            },
            {
              type: "multi",
              prompt: "Which changes reduce the cost of shadows? Select all that apply.",
              options: [
                "Use one shadow-casting light instead of three",
                "Fit the light's shadow.camera tightly around the play area",
                "Set shadowMap.autoUpdate = false when nothing that casts shadows moves",
                "Set castShadow = true on every mesh to keep it consistent",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: each shadow-casting light adds a render pass.",
                "Yes: map pixels are not wasted on empty space, so a smaller map looks as good.",
                "Yes: the shadow map is rendered once instead of every frame.",
                "No: more casters mean more work in every shadow pass.",
              ],
              explain: "Fewer shadow passes, tighter shadow cameras, static updates and selective casters all reduce cost.",
            },
          ],
          takeaways: [
            "Measure first: renderer.info for calls, triangles and memory, and the DevTools Performance panel for timing.",
            "Cut draw calls with InstancedMesh, mergeGeometries (not mergeBufferGeometries) and shared materials; use LOD for distant detail.",
            "Size textures to their on-screen use, limit shadow casters, and avoid allocation in the loop with reused temporaries and pools.",
          ],
          resources: [
            { title: "Optimizing lots of objects (three.js manual)", url: "https://threejs.org/manual/#en/optimize-lots-of-objects", note: "Merging and instancing" },
            { title: "Shadows (three.js manual)", url: "https://threejs.org/manual/#en/shadows", note: "How shadow maps work and what they cost" },
          ],
        },
        {
          id: "debugging-and-shipping",
          title: "Debugging, context loss, WebGPU and your capstone",
          objectives: [
            "Debug scenes with helpers, lil-gui and the DevTools Performance panel",
            "Handle WebGL context loss and test it deliberately",
            "Describe the status of WebGPURenderer in r187 and plan your capstone",
          ],
          body: `This last lesson gathers the tools you reach for when a scene looks wrong, runs slowly or stops rendering, and prepares you for the capstone. Debugging in general (overlays, deterministic replays, bisecting changes) is covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Here are the three.js specifics. Use the debugging tools in your own project; this page has no three.js scene to inspect.

## See the invisible: helpers

Many three.js bugs are invisible: a light pointing the wrong way, a collision box in the wrong place, a shadow camera that cuts off half the level. Helpers draw them.

\`\`\`javascript
const debug = new THREE.Group();
debug.visible = false;                                   // toggled with a key
scene.add(debug);

debug.add(new THREE.AxesHelper(2));                      // X red, Y green, Z blue
debug.add(new THREE.GridHelper(20, 20));                 // 1 m grid on the ground
debug.add(new THREE.CameraHelper(sun.shadow.camera));    // the shadow camera's frustum
for (const wall of level.wallBoxes) debug.add(new THREE.Box3Helper(wall, 0xff4d6d));
\`\`\`

\`AxesHelper\` settles "which way is +Z?" arguments instantly. \`Box3Helper\` draws your collision boxes from game state, so you can check them against the visible walls. \`CameraHelper\` on a light's shadow camera shows whether its bounds cover the play area. Keep all helpers in one group, and let a key toggle it.

## Tune live with lil-gui

Tuning values such as tilt speed, friction or camera distance by editing code and reloading is slow. three.js ships the **lil-gui** library in its add-ons folder:

\`\`\`javascript
if (new URLSearchParams(location.search).has("debug")) {
  const { default: GUI } = await import("three/addons/libs/lil-gui.module.min.js");
  const gui = new GUI({ title: "Tuning" });
  gui.add(tuning, "maxTilt", 0.05, 0.4, 0.01);
  gui.add(tuning, "friction", 0, 3, 0.05);
  gui.add(debug, "visible").name("helpers");
}
\`\`\`

Importing it inside the \`if\` means only a page opened with \`?debug\` in the URL downloads it. A normal \`import\` at the top of the file also works, but then every player downloads the library. Once you find good numbers, copy them back into your tuning data.

## The DevTools Performance panel

Record five seconds of play in the browser's Performance panel. Long yellow (scripting) blocks point at your JavaScript, which you can expand to see the functions. Regular spikes of garbage collection point at allocation in the loop (previous lesson). A frame where the main thread is idle but frames still drop suggests the GPU is the limit: lower the pixel ratio or the shadow cost and record again. Check the console too. three.js logs warnings for problems it detects, such as a deprecated class.

## WebGL context loss

The GPU can take a WebGL context away, for example when a driver resets, when the device is low on memory, or when too many contexts are open. The canvas fires \`webglcontextlost\`. \`WebGLRenderer\` handles the low-level part itself: it calls \`preventDefault()\` so the browser may restore the context, skips rendering while it is lost, and reinitialises its state on \`webglcontextrestored\`. Your part is the player's experience:

:::example Worked example: surviving a lost context
\`\`\`javascript
canvas.addEventListener("webglcontextlost", () => {
  machine.send("hidden");                              // pause gameplay
  showNotice("Graphics were interrupted. Trying to restore...");
});
canvas.addEventListener("webglcontextrestored", () => {
  hideNotice();
  announce("Graphics restored. Press Resume to continue.");
});

// test it deliberately from the console or a debug key:
// renderer.forceContextLoss();  then  renderer.forceContextRestore();
\`\`\`

\`forceContextLoss\` and \`forceContextRestore\` use the \`WEBGL_lose_context\` extension to simulate the event, so you can test the flow before a player meets it. Because game state lives in the plain store (Module 5), nothing about the level, gems or time is lost. The player returns to a paused game. If restoration never happens, the notice explains why the picture is gone.
:::

## A note on WebGPURenderer in r187

three.js also includes \`WebGPURenderer\`, imported from \`"three/webgpu"\`. The official manual describes it as the modern alternative to \`WebGLRenderer\`. It uses WebGPU when the browser supports it and automatically falls back to a WebGL 2 backend when it doesn't (\`forceWebGL: true\` forces the fallback). It initialises asynchronously: \`setAnimationLoop\` waits for that, otherwise you \`await renderer.init()\`. Most of the scene graph, cameras, lights and standard materials work the same. But custom \`ShaderMaterial\` and \`RawShaderMaterial\`, \`onBeforeCompile\` tweaks and the \`EffectComposer\` post-processing stack are not supported there. They must be rewritten with node materials and TSL, the three.js shading language. This course uses \`WebGLRenderer\` throughout. Everything you learned about scenes, loops, input, state and collision carries over unchanged if you switch later.

## Preparing the capstone

The capstone asks for a small, original 3D web game. The suggested concept is a tilting board that rolls a marble through levels loaded from text grids. You will use every module: a resizing renderer (1), a fixed-step loop with \`Timer\` and disposal between levels (2), keyboard, pointer and gamepad actions (3), damping and hand-written sphere-versus-box collision (4), an HTML HUD, menus, a state machine and InstancedMesh levels (5), and accessibility, \`renderer.info\` checks and debug helpers (6). 
### Test the rules in Node

Keep rules in plain modules. Node.js has a test runner built in, so a test file needs no library. Add \`"type": "module"\` to \`package.json\`, then run \`node --test\`:

\`\`\`javascript
// test/level.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { parseLevel } from "../src/level.js";

test("reads walls and the start", () => {
  const level = parseLevel("#####\\n#S*G#\\n#####", 1);
  assert.equal(level.walls.length, 12);
  assert.deepEqual(level.start, { x: -1, z: 0 });
});

test("rejects a level with no start", () => {
  assert.throws(() => parseLevel("###\\n#.G\\n###", 1), /start/);
});
\`\`\`

### Test the game in a headless browser

Give the test a small, safe way in. \`snapshot\` returns a copy, so a test can't change the game by accident:

\`\`\`javascript
window.__game = {
  snapshot: () => structuredClone({ ...store.get(), marble: { x: marble.curr.x, z: marble.curr.z } }),
  step(dt) {                                     // move time on without waiting
    for (let i = Math.round(dt / STEP); i > 0; i--) { savePreviousState(); simulate(STEP); }
  },
};
\`\`\`

Install Playwright with \`npm install --save-dev playwright\` and \`npx playwright install chromium\`. Start your local server, then run this with \`node e2e/smoke.mjs\`. Keep it out of the \`test\` folder, because \`node --test\` runs every script in there:

\`\`\`javascript
// e2e/smoke.mjs
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("http://localhost:8000/");
  await page.getByRole("button", { name: "Start" }).click();
  await page.waitForFunction(() => window.__game.snapshot().screen === "playing");

  const before = await page.evaluate(() => window.__game.snapshot().marble);
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(2000);
  await page.keyboard.up("ArrowRight");
  const after = await page.evaluate(() => window.__game.snapshot().marble);

  assert.ok(after.x > before.x + 0.1, "the marble should roll right");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
\`\`\`

The script listens for errors before it loads the page, waits for a state instead of guessing a delay, and compares two snapshots. Choose a level with open floor to the right of the start.

When you finish, compare engines in [Godot Game Development](#/course/godot-game-development) or [Unity Game Development with C#](#/course/unity-game-development-csharp), and deepen design in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming).

## Common mistakes

- **Debug code shipped on.** Gate helpers and lil-gui behind a flag or URL parameter.
- **Never testing context loss.** Use \`forceContextLoss\` once and watch what the player sees.
- **Assuming WebGPURenderer is a drop-in swap.** Custom shaders and post-processing need porting to TSL.
- **Guessing at slowness.** Record a Performance profile before changing code.`,
          keyTerms: [
            { term: "Helper", definition: "A three.js object that draws something normally invisible, such as axes, boxes or a camera frustum." },
            { term: "Context loss", definition: "The browser or GPU taking away a WebGL context; signalled by webglcontextlost on the canvas." },
            { term: "TSL", definition: "Three.js Shading Language: JavaScript-based node shaders used by WebGPURenderer." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Frame-time statistics for a debug overlay",
            prompt: `Write \`createFrameStats(budgetMs, windowSize)\` returning:

- \`add(ms)\`: records one frame time. Only the most recent \`windowSize\` frames are kept.
- \`summary()\`: returns \`{ avg, worst, overBudget, fps }\` over the kept frames, where \`avg\` is the mean, \`worst\` the maximum, \`overBudget\` the count of frames strictly greater than \`budgetMs\`, and \`fps\` is \`1000 / avg\` rounded to one decimal place (\`Math.round(x * 10) / 10\`). With no frames, return all zeros.

Avoid creating new arrays in \`add\` (use a fixed ring buffer), since this runs every frame.`,
            starter: `function createFrameStats(budgetMs, windowSize) {
  const frames = [];
  return {
    add(ms) { frames.push(ms); },
    summary() {
      const avg = frames.reduce((a, b) => a + b, 0) / frames.length;
      return { avg, worst: Math.max(...frames), overBudget: 0, fps: 1000 / avg };
    },
  };
}
`,
            solution: `function createFrameStats(budgetMs, windowSize) {
  const ring = new Array(windowSize).fill(0);
  let count = 0;
  let next = 0;
  return {
    add(ms) {
      ring[next] = ms;
      next = (next + 1) % windowSize;
      if (count < windowSize) count++;
    },
    summary() {
      if (count === 0) return { avg: 0, worst: 0, overBudget: 0, fps: 0 };
      let sum = 0, worst = 0, over = 0;
      for (let i = 0; i < count; i++) {
        const v = ring[i];
        sum += v;
        if (v > worst) worst = v;
        if (v > budgetMs) over++;
      }
      const avg = sum / count;
      return { avg, worst, overBudget: over, fps: Math.round((1000 / avg) * 10) / 10 };
    },
  };
}
`,
            tests: [
              { name: "empty stats are zeros", check: "(() => { const s = createFrameStats(16.7, 4).summary(); return s.avg === 0 && s.worst === 0 && s.overBudget === 0 && s.fps === 0; })()" },
              { name: "average and fps", check: "(() => { const f = createFrameStats(16.7, 4); [10, 20].forEach((m) => f.add(m)); const s = f.summary(); return s.avg === 15 && s.fps === 66.7; })()" },
              { name: "counts frames over budget", check: "(() => { const f = createFrameStats(16.7, 10); [16, 17, 33, 16.7].forEach((m) => f.add(m)); return f.summary().overBudget === 2; })()" },
              { name: "keeps only the most recent window", check: "(() => { const f = createFrameStats(16.7, 3); [100, 10, 10, 10].forEach((m) => f.add(m)); const s = f.summary(); return s.worst === 10 && s.avg === 10; })()" },
              { name: "worst is the maximum", check: "(() => { const f = createFrameStats(16.7, 5); [12, 48, 15].forEach((m) => f.add(m)); return f.summary().worst === 48; })()" },
            ],
            hints: [
              "A ring buffer overwrites the oldest slot: index = (index + 1) % windowSize.",
              "Track how many slots are filled so early summaries ignore unused zeros.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which import loads lil-gui from the three.js r187 add-ons?",
              options: [
                "import GUI from \"three/addons/libs/lil-gui.module.min.js\"",
                "import { GUI } from \"three\"",
                "import GUI from \"three/webgpu/lil-gui.js\"",
                "import { GUI } from \"three/addons/helpers/GUI.js\"",
              ],
              answer: 0,
              feedback: [
                "Correct: lil-gui ships in examples/jsm/libs, mapped to three/addons/libs.",
                "lil-gui is not part of the core three module.",
                "three/webgpu is the WebGPU build of the core, not an add-on folder.",
                "There is no GUI helper in the helpers folder.",
              ],
              explain: "three/addons/ maps to examples/jsm/, and lil-gui lives at libs/lil-gui.module.min.js.",
            },
            {
              type: "multi",
              prompt: "Which statements about WebGPURenderer in r187 match the official manual? Select all that apply.",
              options: [
                "It is imported from \"three/webgpu\"",
                "It falls back to a WebGL 2 backend when WebGPU is unavailable",
                "Custom ShaderMaterial code must be ported to node materials and TSL",
                "It accepts EffectComposer passes unchanged",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: it has its own build entry point.",
                "Yes: forceWebGL: true forces that backend.",
                "Yes: ShaderMaterial, RawShaderMaterial and onBeforeCompile are not supported.",
                "No: it has its own node-based post-processing stack.",
              ],
              explain: "WebGPURenderer uses its own build, falls back to WebGL 2, and needs TSL for custom shaders and post-processing.",
            },
          ],
          takeaways: [
            "Use AxesHelper, GridHelper, Box3Helper and CameraHelper in a toggleable debug group, and lil-gui behind a debug flag.",
            "WebGLRenderer handles context loss internally; your game should pause, explain, and resume from plain state.",
            "WebGPURenderer (three/webgpu) falls back to WebGL 2 but needs TSL for custom shaders; the rest of what you learned carries over.",
          ],
          resources: [
            { title: "WebGPURenderer (three.js manual)", url: "https://threejs.org/manual/#en/webgpurenderer", note: "Official overview and migration notes" },
            { title: "Debugging JavaScript (three.js manual)", url: "https://threejs.org/manual/#en/debugging-javascript", note: "Official debugging tips" },
            { title: "Performance panel (Chrome DevTools)", url: "https://developer.chrome.com/docs/devtools/performance", note: "Recording and reading frame timelines" },
            { title: "webglcontextlost event (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event", note: "Context loss in the browser" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Every few seconds the game hitches for one frame. A Performance recording shows regular garbage-collection pauses, and the update code contains `const toCamera = new THREE.Vector3().subVectors(camera.position, marble.position);` in a function called every frame.",
            prompt: "What change addresses the hitches?",
            options: [
              "Reuse one module-level Vector3 for toCamera",
              "Lower the pixel ratio to 1",
              "Replace the marble mesh with an InstancedMesh",
              "Turn off shadows on the directional light",
            ],
            answer: 0,
            feedback: [
              "Correct: no per-frame allocation means less garbage and fewer collection pauses.",
              "Pixel ratio affects GPU fill cost, not garbage collection.",
              "Instancing helps draw calls for many copies, not one marble's allocations.",
              "Shadows cost GPU time every frame; they don't cause periodic GC pauses.",
            ],
            explain: "Periodic GC pauses point to allocation in the loop. Allocate temporaries once and reuse them.",
          },
          {
            type: "fill",
            prompt: "The number of draw calls in the last rendered frame is available as `renderer.info.render.____`.",
            accept: ["calls"],
            explain: "renderer.info.render.calls counts draw calls; triangles, points and lines are alongside it.",
          },
          {
            type: "debug",
            prompt: "This r187 code fails with an import error. Click the faulty line.",
            language: "javascript",
            code: `import * as THREE from "three";
import { mergeBufferGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const parts = rocks.map((r) => r.geometry.clone().applyMatrix4(r.matrixWorld));
const merged = mergeBufferGeometries(parts);
scene.add(new THREE.Mesh(merged, rockMaterial));`,
            answerLine: 2,
            fix: "import { mergeGeometries } from \"three/addons/utils/BufferGeometryUtils.js\";",
            explain: "In current three.js the function is mergeGeometries; mergeBufferGeometries no longer exists. Update the call on line 5 too.",
          },
          {
            type: "multi",
            prompt: "Which features help players who use a screen reader or who are often interrupted? Select all that apply.",
            options: [
              "Short aria-live announcements for game events",
              "Pausing on visibilitychange and staying paused",
              "Moving focus to the first button when a menu opens",
              "Announcing the timer value every frame",
              "Drawing menu choices as clickable regions inside the canvas",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: events are spoken without flooding the user.",
              "Yes: interruptions don't cost the player a level.",
              "Yes: keyboard and screen reader users land in the menu immediately.",
              "No: this floods the live region and buries meaningful messages.",
              "No: canvas pixels are invisible to assistive technology; real buttons are focusable and announced.",
            ],
            explain: "Concise event announcements, pausing on interruption and focus management help; per-frame announcements harm.",
          },
          {
            type: "single",
            prompt: "What does WebGLRenderer itself do when the canvas fires webglcontextlost?",
            options: [
              "Calls preventDefault and skips rendering until restored",
              "Throws an error from render() that ends the animation loop",
              "Switches to WebGPURenderer for the rest of the session",
              "Disposes every geometry and texture, then reloads the page",
            ],
            answer: 0,
            feedback: [
              "This is what r187 does, which is why your code only needs to handle the player's experience.",
              "It logs a message and keeps the loop running; nothing is thrown.",
              "Renderers never switch class at runtime.",
              "It neither disposes your resources nor reloads the page.",
            ],
            explain: "r187's WebGLRenderer calls event.preventDefault(), marks the context as lost and skips rendering until webglcontextrestored, when it reinitialises its state.",
          },
          {
            type: "short",
            prompt: "Your capstone runs at 30 fps on a mid-range phone. Describe, in order, how you would find and fix the cause.",
            modelAnswer: "Measure before changing anything: record a Performance profile on the device (or with CPU throttling) and read renderer.info for draw calls, triangles and memory. Decide whether the frame is limited by JavaScript, garbage collection or the GPU. If draw calls are high, instance or merge repeated objects. If GC spikes appear, remove allocation from the loop. If the GPU is the limit, cap the pixel ratio, reduce shadow cost (one caster, tight shadow camera, static updates) and texture sizes. Change one thing at a time and measure again.",
            keyPoints: [
              "Measures first with a Performance recording and renderer.info",
              "Identifies whether CPU scripting, GC or GPU is the bottleneck",
              "Chooses fixes that match the bottleneck (instancing or merging, removing allocation, pixel ratio, shadows, textures)",
              "Changes one thing at a time and re-measures",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Tilt Labyrinth: an original marble-board game in three.js",
    brief: `Design and build **Tilt Labyrinth**, a small, original 3D web game in three.js r187. The player tilts a floating board to roll a marble through a maze, collects every gem, avoids the holes, and reaches the exit before the clock runs long. The board, the levels and the look are yours to invent. Use primitives and procedural shapes only. If you want to change the concept (for example, a hovercraft on a tilting raft, or a ball-in-a-cube puzzle), keep the same technical requirements and keep it original.

Build it as a static site: \`index.html\` with an import map pinned to \`three@0.187.0\`, plus ES modules. Module 2 shows how tilt becomes acceleration, and Module 5 shows how to find the tile under the marble. Keep the rules in plain JavaScript modules with no three.js or DOM imports (level parsing, tilt physics, collision, the screen state machine, the store, best-time storage), and test those modules with \`node --test\`. The rendering module reads the state and draws it.

Levels are text grids (\`#\` wall, \`.\` floor, \`o\` hole, \`*\` gem, \`S\` start, \`G\` goal) parsed and validated on load, at least three of them, rendered with \`InstancedMesh\`. The marble's collision against walls is your own sphere-versus-box code with a push-out and velocity response, on a fixed timestep driven by \`renderer.setAnimationLoop\` and \`THREE.Timer\`. The game must be playable with the keyboard alone, with a pointer alone, and with a gamepad, and it must include an HTML HUD, a pause and settings menu, reduced-motion support, live-region announcements and best times saved in \`localStorage\`.

Finally, expose \`window.__game\` with a \`snapshot()\` of the state and a \`step(dt)\` helper, and write a headless Playwright script that loads the game from a local static server, fails on console errors, starts a level, holds a key for a few seconds and asserts that the marble moved. The last lesson shows a short example of each.`,
    requirements: [
      "index.html loads three r187 through an import map (or a bundler pinned to three@0.187.0), and the canvas has an accessible name and a short text description that is true whether or not the game runs; a caught WebGL 2 failure shows a clear message while menus and settings still work.",
      "The renderer and camera resize with their container using a ResizeObserver or a size check, with the pixel ratio capped at 2.",
      "The loop uses renderer.setAnimationLoop and THREE.Timer (not Clock), runs gameplay on a fixed step with a cap on steps per frame, and interpolates or otherwise displays state smoothly.",
      "At least three levels are loaded from text grids, validated (one start, one goal, rectangular, known characters) and rendered with InstancedMesh for floors and walls.",
      "The marble's collision with walls uses your own sphere-versus-box test with push-out and velocity response; falling into a hole respawns the marble at the start and counts a fall.",
      "Tilt is controlled by named actions from the keyboard (arrows and WASD), a pointer drag on the board, and a gamepad left stick with a radial dead zone; Escape, P or the Start button pauses.",
      "Screens (title, playing, paused, level complete, game complete) are driven by a finite state machine with a transition table; the game pauses on visibilitychange and blur and stays paused.",
      "An HTML HUD shows level, gems collected out of total, and time; it updates only when the displayed text changes and does not block pointer input to the canvas.",
      "Menus are real buttons with focus management; settings include reduced motion (defaulting from prefers-reduced-motion), tilt sensitivity, invert controls and shadows, and persist in localStorage.",
      "An aria-live region announces gems, falls, the exit opening, pausing and level completion, with no per-frame announcements.",
      "Best times per level are stored in localStorage under a versioned key, read defensively, and shown on the results screen.",
      "Pure logic modules have node --test unit tests, window.__game exposes snapshot() and step(dt), and a headless Playwright script drives the game and checks for console errors.",
    ],
    milestones: [
      {
        id: "scene-and-loop",
        title: "Scene, renderer and loop",
        description: "Set up the import map, a lit scene with a placeholder board and marble, a resizing renderer with a capped pixel ratio, and a setAnimationLoop loop using THREE.Timer and a fixed-step accumulator.",
        checks: [
          "The page loads from a local server with no console errors",
          "Resizing the window keeps the board undistorted and sharp",
          "Logging steps per frame shows zero to two steps on a 60 Hz display",
        ],
      },
      {
        id: "levels-from-grids",
        title: "Levels from text grids",
        description: "Write and unit-test the level parser and validator, then build floors and walls with InstancedMesh from three original level grids.",
        checks: [
          "node --test passes for valid and invalid level grids",
          "renderer.info.render.calls stays small (walls and floors are two instanced draws, not one per tile)",
          "Each level's layout matches its text grid",
        ],
      },
      {
        id: "tilt-physics-collision",
        title: "Tilt physics and collision",
        description: "Map tilt input to acceleration on the board, write sphere-versus-box collision with push-out and restitution, detect holes, gems and the goal, and unit-test the physics step.",
        checks: [
          "The marble slides along walls without sticking or jittering",
          "Rolling into a hole respawns the marble and increments the fall count",
          "The exit only completes the level after every gem is collected",
        ],
      },
      {
        id: "input-and-actions",
        title: "Keyboard, pointer and gamepad",
        description: "Build an action map for keyboard bindings, a pointer-drag tilt, and a polled gamepad stick with a radial dead zone and edge-detected pause.",
        checks: [
          "A level can be completed with the keyboard alone",
          "A level can be completed with pointer drags alone",
          "A resting gamepad stick causes no drift",
        ],
      },
      {
        id: "screens-hud-settings",
        title: "Screens, HUD, menus and saving",
        description: "Add the screen state machine, the HTML HUD, the pause and settings menu, results with best times, reduced motion, and the aria-live announcer, with settings and best times in localStorage.",
        checks: [
          "Switching tabs while playing pauses the game, and it stays paused on return",
          "Settings and best times survive a reload; corrupted saved data starts fresh without errors",
          "Gem pickups and level completion are announced once each",
        ],
      },
      {
        id: "polish-test-ship",
        title: "Polish, measurement and automated test",
        description: "Add a debug flag with helpers and lil-gui, check renderer.info.memory across level changes, handle context loss, expose window.__game, and write the headless Playwright test.",
        checks: [
          "renderer.info.memory returns to the same counts after playing through all levels and back, and every InstancedMesh is disposed on unload",
          "renderer.forceContextLoss() shows a notice and pauses; forceContextRestore() lets you resume",
          "The Playwright script passes headlessly against a local static server",
        ],
      },
    ],
    testCases: [
      {
        name: "Keyboard-only play",
        steps: "Load the game. Using only Tab, Enter and the arrow keys, start level 1, collect all gems and reach the exit.",
        expected: "Every menu is reachable by keyboard, the board tilts with the arrows, the exit opens after the last gem, and the results screen shows the time and best time with focus on its first button.",
      },
      {
        name: "Wall contact",
        steps: "Tilt the board so the marble rolls diagonally into a long wall and keep tilting along it.",
        expected: "The marble stops at the wall without passing through, slides smoothly along it, and does not vibrate.",
      },
      {
        name: "Hole and respawn",
        steps: "Roll the marble into a hole.",
        expected: "The marble drops (or fades with reduced motion on), respawns at the start, the fall counter increases, collected gems stay collected, and the fall is announced once.",
      },
      {
        name: "Tab switch pauses",
        steps: "During a level, switch to another tab for ten seconds, then return.",
        expected: "The game is paused with the pause menu focused, the timer did not advance while hidden, and nothing resumes until the player chooses Resume.",
      },
      {
        name: "Reduced motion",
        steps: "Enable reduced motion in the operating system, clear saved settings, and load the game.",
        expected: "The reduced-motion setting is on by default, camera swoops and gem pops are replaced by fades, and the setting can be switched off in the menu.",
      },
      {
        name: "Persistence and corrupted data",
        steps: "Finish level 1, reload, and check the best time. Then overwrite the saved key with invalid JSON in the console and reload.",
        expected: "The best time survives the first reload. After corruption, the game starts with defaults and logs no uncaught errors.",
      },
      {
        name: "No WebGL 2",
        steps: "Start the browser with hardware acceleration and WebGL disabled, then load the game.",
        expected: "A clear message explains that WebGL 2 is required; no uncaught exception is thrown and the page remains usable.",
      },
      {
        name: "Headless automated run",
        steps: "Run the Playwright script against a local static server in headless mode.",
        expected: "The script reports no console errors, the marble's position changes while a key is held, and pausing sets the screen to paused.",
      },
    ],
    rubric: [
      {
        criterion: "three.js fundamentals",
        levels: {
          excellent: "Pinned r187 setup, correct resizing and pixel-ratio cap, Timer-based loop, InstancedMesh levels, shared materials and verified disposal between levels.",
          proficient: "Correct setup and loop with instanced tiles; minor issues such as missing disposal of one resource type.",
          developing: "Uses deprecated APIs (Clock), per-tile meshes, or a canvas that distorts on resize.",
        },
      },
      {
        criterion: "Simulation and collision",
        levels: {
          excellent: "Fixed-step simulation with a step cap and smooth display; hand-written sphere-versus-box collision with push-out and velocity response; no sticking or tunnelling at top speed; unit-tested.",
          proficient: "Fixed step and working collision with occasional minor jitter; some tests.",
          developing: "Frame-rate-dependent movement, marbles passing through walls, or untested physics.",
        },
      },
      {
        criterion: "Input and accessibility",
        levels: {
          excellent: "Keyboard, pointer and gamepad all complete levels; rebindable or tunable controls; reduced motion from the system preference; readable HUD; concise announcements; pause on visibilitychange and blur; WebGL failure handled.",
          proficient: "Keyboard and pointer both work and most accessibility features are present with small gaps.",
          developing: "One input method only, motion that cannot be reduced, or menus that are not keyboard-accessible.",
        },
      },
      {
        criterion: "Architecture and state",
        levels: {
          excellent: "Rules in plain, tested modules; one store; a transition-table state machine with enter and exit hooks; meshes and DOM only display state.",
          proficient: "Mostly separated logic with some rules living in rendering code.",
          developing: "Game state stored in meshes and scattered boolean flags.",
        },
      },
      {
        criterion: "Level design and originality",
        levels: {
          excellent: "Three or more original levels that teach, test and combine the mechanics, with a clear difficulty curve and validated data.",
          proficient: "Three working original levels with some variety.",
          developing: "Fewer than three levels, or levels copied from another game.",
        },
      },
      {
        criterion: "Verification and debugging",
        levels: {
          excellent: "node --test suite and a headless Playwright script both pass; debug helpers and lil-gui behind a flag; renderer.info checked; context loss handled and tested.",
          proficient: "Unit tests pass and the browser script runs, with some manual checks instead of automated ones.",
          developing: "No automated tests, or tests that do not exercise the real game.",
        },
      },
    ],
    estimatedMinutes: 1200,
    stretch: [
      "Add a level editor page that writes the text grid format and validates reachability with a flood fill.",
      "Add a ghost replay of the best run by recording fixed-step inputs and replaying them deterministically.",
      "Port the renderer to WebGPURenderer from three/webgpu and compare renderer behaviour and frame times.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "What does `renderer.setSize(width, height, false)` do differently from `renderer.setSize(width, height)`?",
        options: [
          "It leaves the canvas's CSS width and height alone",
          "It ignores the pixel ratio and uses CSS pixels for the buffer",
          "It skips resizing the drawing buffer and only updates the CSS",
          "It resizes without clearing the canvas, so the last frame stays visible",
        ],
        answer: 0,
        feedback: [
          "Correct: the third argument, updateStyle, controls whether CSS sizes are written.",
          "The pixel ratio is still applied to the drawing buffer.",
          "It is the other way round: the buffer is resized and the CSS is left alone.",
          "Clearing behaviour is unrelated to this argument.",
        ],
        explain: "setSize always sets the drawing buffer to size times pixel ratio; updateStyle = false stops it writing CSS width and height, so your stylesheet controls layout.",
      },
      {
        type: "scenario",
        scenario: "A camera should look at a lamp that is a child of a rotating arm. The code calls `camera.lookAt(lamp.position)`, and the camera stares at a fixed point near the scene origin.",
        prompt: "What is wrong?",
        options: [
          "lamp.position is local to the arm; use lamp.getWorldPosition(target)",
          "lookAt only accepts three separate numbers, not a vector",
          "The camera needs updateProjectionMatrix() called after every single lookAt",
          "The lamp's material must have depthTest enabled to be targeted",
        ],
        answer: 0,
        feedback: [
          "Correct: position is relative to the parent, so it barely changes as the arm turns.",
          "lookAt accepts a Vector3 or three numbers.",
          "lookAt changes orientation, not projection, so no projection update is needed.",
          "Materials do not affect where a camera points.",
        ],
        explain: "Local positions are relative to the parent. To aim at a child in the world, ask for its world position.",
      },
      {
        type: "code",
        prompt: "Complete the call that stops the render loop entirely.",
        language: "text",
        code: `renderer.setAnimationLoop(____);`,
        accept: ["null"],
        explain: "Passing null to setAnimationLoop stops the loop; passing a function starts it.",
      },
      {
        type: "multi",
        prompt: "In a fixed-step game, which of these run inside the fixed simulation step? Select all that apply.",
        options: [
          "Marble movement and wall collision",
          "Checking whether all gems are collected",
          "Damping the follow camera towards the marble",
          "Updating the HUD's text",
        ],
        answers: [0, 1],
        feedback: [
          "Yes: physics must behave identically at any frame rate.",
          "Yes: rule checks belong with the simulation.",
          "No: camera smoothing is presentation and uses the frame dt.",
          "No: HUD updates follow state changes per frame.",
        ],
        explain: "Gameplay and rules run on the fixed step; presentation, including camera smoothing and HUD, runs per frame.",
      },
      {
        type: "order",
        prompt: "Order the work inside one frame of a fixed-step three.js game.",
        items: [
          "timer.update(timestamp) and read a clamped dt",
          "Add dt to the accumulator",
          "Run capped fixed steps that consume input actions",
          "Compute alpha and interpolate meshes",
          "Update mixers, camera damping and the HUD",
          "renderer.render(scene, camera)",
        ],
        explain: "Measure time, accumulate, simulate in fixed steps, then present the results and render.",
      },
      {
        type: "single",
        prompt: "After `scene.remove(level)`, what happens to the GPU memory used by the level's geometries and textures?",
        options: [
          "It stays allocated until you call dispose() on them",
          "It is freed at once when the meshes leave the scene graph",
          "It is freed during the next renderer.render call",
          "It is freed when the LoadingManager's onLoad fires",
        ],
        answer: 0,
        feedback: [
          "Correct: removal only detaches objects; GPU resources need dispose().",
          "Leaving the scene graph does not release GPU buffers.",
          "Rendering does not clean up objects it no longer sees.",
          "The LoadingManager tracks downloads, not GPU memory.",
        ],
        explain: "three.js frees GPU resources only when you dispose geometries, materials and textures.",
      },
      {
        type: "scenario",
        scenario: "On a laptop with devicePixelRatio = 2, picks land up and to the left of the cursor. The NDC code divides the pointer offset by `canvas.width` and `canvas.height`.",
        prompt: "What should it divide by?",
        options: [
          "The canvas's CSS size from getBoundingClientRect()",
          "window.innerWidth and window.innerHeight, like a full-page game",
          "canvas.width times devicePixelRatio",
          "renderer.getPixelRatio() alone",
        ],
        answer: 0,
        feedback: [
          "Correct: pointer events are in CSS pixels, so divide by the CSS rectangle.",
          "Only right if the canvas fills the window exactly.",
          "That makes the error even larger.",
          "The ratio alone is not a size.",
        ],
        explain: "canvas.width is in buffer pixels (CSS size times pixel ratio). Pointer coordinates are CSS pixels, so use the bounding rectangle.",
      },
      {
        type: "fill",
        prompt: "Gamepad state is polled each frame with `navigator.____()`.",
        accept: ["getGamepads", "getGamepads()"],
        explain: "navigator.getGamepads() returns the current snapshot of every connected gamepad.",
      },
      {
        type: "single",
        prompt: "During Pointer Lock, the player presses Escape. What should your game do?",
        options: [
          "Treat the lost lock as a pause and show the menu",
          "Call preventDefault on the Escape key so the lock is kept",
          "Re-request the lock from the keydown handler",
          "Ignore it and keep the simulation running",
        ],
        answer: 0,
        feedback: [
          "Correct: the browser always releases the lock on Escape; use pointerlockchange to pause.",
          "Pages cannot block leaving Pointer Lock.",
          "That fights the player and is refused without a fresh gesture.",
          "The player has lost camera control; running on is unfair.",
        ],
        explain: "Escape is reserved by the browser to leave Pointer Lock. Detect it with pointerlockchange and pause.",
      },
      {
        type: "debug",
        prompt: "This follow camera feels different at 60 Hz and 144 Hz. Click the line that causes the frame-rate dependence.",
        language: "javascript",
        code: `function updateCamera(dt) {
  desired.copy(marbleMesh.position).add(offset);
  camera.position.lerp(desired, 0.12);
  camera.lookAt(marbleMesh.position);
}`,
        answerLine: 3,
        fix: "camera.position.x = THREE.MathUtils.damp(camera.position.x, desired.x, 6, dt); // and the same for y and z",
        explain: "A fixed lerp fraction per frame converges faster at higher frame rates. Use MathUtils.damp with dt for each axis.",
      },
      {
        type: "single",
        prompt: "Why must the incoming action be playing before `current.crossFadeTo(next, 0.3)`?",
        options: [
          "The crossfade only adjusts weights of actions the mixer is running",
          "crossFadeTo loads the next clip from disk, which requires play() first",
          "play() is what creates the AnimationMixer for the model",
          "The mixer refuses crossfades between clips of different lengths",
        ],
        answer: 0,
        feedback: [
          "Correct: a fade schedules weight changes; an action that isn't running contributes nothing.",
          "Clips are already in memory; nothing is loaded.",
          "You create the mixer yourself with new AnimationMixer(root).",
          "Different lengths are fine; warp can even match their timing.",
        ],
        explain: "Call next.reset().play() so the incoming action runs, then crossfade its weight in.",
      },
      {
        type: "scenario",
        scenario: "After a collision, the marble sometimes sticks to a wall while it is already rolling away from it, as if glued, before suddenly breaking free.",
        prompt: "Which part of the response is most likely wrong?",
        options: [
          "Velocity is reflected even when it already points away from the wall",
          "The broad phase includes the tiles around the marble",
          "The push-out distance is the radius minus the distance",
          "The closest point is found by clamping the sphere's centre into the box",
        ],
        answer: 0,
        feedback: [
          "Correct: only reflect when the normal velocity is negative (moving into the wall).",
          "Checking nearby tiles is exactly what the broad phase should do.",
          "That is the correct penetration depth.",
          "That is the correct closest-point method for an AABB.",
        ],
        explain: "Reflecting outgoing velocity sends the marble back into the wall. Check v · n < 0 before correcting velocity.",
      },
      {
        type: "multi",
        prompt: "Which are benefits of driving screens with a transition-table state machine? Select all that apply.",
        options: [
          "Events with no listed transition are ignored safely",
          "Enter and exit hooks run on every screen change",
          "Impossible combinations of boolean flags cannot occur",
          "The render loop can be stopped while paused",
          "It makes each rendered frame cheaper on slow GPUs",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: unlisted events simply do nothing.",
          "Yes: showing menus and moving focus happen in one place.",
          "Yes: one screen value replaces many flags.",
          "No: pausing should stop simulation, not rendering.",
          "No: a state machine organises control flow; it does not change GPU cost per frame.",
        ],
        explain: "The table defines what is allowed, hooks centralise side effects, and a single state value removes flag combinations.",
      },
      {
        type: "code",
        prompt: "Complete the line that uploads changed instance transforms to the GPU.",
        language: "text",
        code: `walls.forEach((cell, i) => mesh.setMatrixAt(i, matrixFor(cell)));
mesh.instanceMatrix.____ = true;
mesh.computeBoundingSphere();`,
        accept: ["needsUpdate"],
        explain: "Setting instanceMatrix.needsUpdate tells three.js to upload the changed matrices at the next render. Without it, a mesh that has already been drawn keeps its old positions.",
      },
      {
        type: "fill",
        prompt: "A level grid is 7 rows tall with tile size 2. Using `z = (row - (rows - 1) / 2) * tile`, row 0 sits at z = ____.",
        accept: ["-6", "-6.0"],
        explain: "(rows - 1) / 2 = 3, so row 0 is 3 tiles before the centre: (0 - 3) * 2 = -6. Using rows / 2 by mistake would give -7.",
      },
      {
        type: "scenario",
        scenario: "A player has prefers-reduced-motion enabled. Your game has camera shake on falls, a swooping camera intro, gem pops with overshoot, and a rolling marble.",
        prompt: "What should reduced motion change?",
        options: [
          "Drop shake and swoops, fade the pops, keep the marble",
          "Stop all motion, including the marble, and show a static map",
          "Keep everything, but halve the speed of every animation",
          "Only disable the camera intro, which plays a single time",
        ],
        answer: 0,
        feedback: [
          "Correct: decorative movement goes; motion that is the game itself stays.",
          "The marble's movement is the game; removing it makes the game unplayable.",
          "Slower shake and swoops still move large parts of the view.",
          "Shake on every fall is the most frequent trigger and must go too.",
        ],
        explain: "Reduced motion removes non-essential movement of large parts of the view while keeping the information and the core gameplay.",
      },
      {
        type: "single",
        prompt: "Your game renders the main scene and then a minimap each frame. Why might renderer.info.render.calls show only the minimap's draw calls?",
        options: [
          "autoReset clears the counts at the start of every render",
          "The minimap's camera overwrites the main camera's info",
          "renderer.info only counts the last scene added to the page",
          "Draw calls are only counted for the first scene in a frame",
        ],
        answer: 0,
        feedback: [
          "Correct: set autoReset = false and call renderer.info.reset() once per frame to see the total.",
          "Cameras don't own the info object.",
          "info is per renderer and counts whatever it rendered since the last reset.",
          "It is the last render's counts you see, not the first.",
        ],
        explain: "With autoReset true, each render call starts fresh. For multi-pass frames, reset manually once per frame.",
      },
      {
        type: "short",
        prompt: "Explain why this course keeps game state in plain JavaScript objects rather than in three.js meshes, and name two concrete benefits you used.",
        modelAnswer: "Meshes are a view of the game, not the game itself. Keeping positions, gems, timers and screens in plain objects lets the fixed-step simulation run independently of rendering, lets meshes be interpolated between previous and current states, and makes the rules testable in Node with no DOM or three.js. The same state can be saved to localStorage as JSON, survives WebGL context loss, and can be inspected or stepped by window.__game in a headless browser test.",
        keyPoints: [
          "Meshes and DOM display state; they do not own it",
          "Enables fixed-step simulation with interpolation",
          "Makes logic unit-testable in Node and drivable from a headless test",
          "Allows saving as JSON and recovery after context loss",
        ],
      },
    ],
  },
};
