# Verification log: threejs-interactive-3d-web (three r187, three@0.187.0)

Date of all checks: 2026-12-16.

Sources:
- **SRC** = three.js source at git tag r187: `https://raw.githubusercontent.com/mrdoob/three.js/r187/<path>` (read with curl + grep via `checkapi.sh` in this folder; nothing saved or executed).
- **DOCS** = official API docs `https://threejs.org/docs/pages/<Class>.html`. The live site serves r187 (`https://threejs.org/build/three.core.js` reports `REVISION = '187'`; `npm view three version` = 0.187.0), so the live docs are the r187 docs.
- **MANUAL** = `https://raw.githubusercontent.com/mrdoob/three.js/r187/manual/pages/<page>.html` (the r187 copy of https://threejs.org/manual/).

| API | Doc / source URL | What was confirmed | Date |
|---|---|---|---|
| Version | SRC package.json, src/constants.js | `"version": "0.187.0"`, `REVISION = '187'` | 2026-12-16 |
| package exports | SRC package.json | `three` -> build/three.module.js; `three/addons/*` -> examples/jsm/*; `three/webgpu` -> build/three.webgpu.js; `three/tsl` | 2026-12-16 |
| CDN paths | https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js, .../examples/jsm/renderers/CSS2DRenderer.js | HTTP 200 for module, core, webgpu builds and an addon | 2026-12-16 |
| Timer (core) | SRC src/core/Timer.js; DOCS Timer.html; SRC src/Three.Core.js | exported from core; `update(timestamp)`, `getDelta()` (seconds), `getElapsed()` (seconds), `connect(document)` (Page Visibility: delta 0 while hidden, reset on return), `disconnect()`, `setTimescale()`, `reset()`, `dispose()` | 2026-12-16 |
| Clock | SRC src/core/Clock.js; DOCS Clock.html | `@deprecated since r183`; constructor warns "use THREE.Timer instead" | 2026-12-16 |
| WebGLRenderer.setAnimationLoop | SRC src/renderers/WebGLRenderer.js, webgl/WebGLAnimation.js | callback(time) per rAF frame (XR adds frame); `null` stops loop; docs advise it over manual rAF | 2026-12-16 |
| WebGLRenderer.setPixelRatio / setSize / getPixelRatio / getSize | SRC WebGLRenderer.js; DOCS WebGLRenderer.html | setSize(w,h,updateStyle=true) sets canvas.width = floor(w*pixelRatio); updateStyle=false leaves CSS size | 2026-12-16 |
| WebGL2 only | SRC WebGLRenderer.js | context name is `'webgl2'`; throws "Error creating WebGL context" otherwise | 2026-12-16 |
| webglcontextlost / restored, forceContextLoss / forceContextRestore | SRC WebGLRenderer.js | listeners registered on canvas; force* use WEBGL_lose_context | 2026-12-16 |
| renderer.info | SRC src/renderers/webgl/WebGLInfo.js | `render.calls`, `render.triangles`, `render.points`, `render.lines`, `memory.geometries`, `memory.textures`, `autoReset` | 2026-12-16 |
| outputColorSpace default | SRC WebGLRenderer.js | defaults to SRGBColorSpace; toneMapping defaults NoToneMapping | 2026-12-16 |
| shadowMap | SRC WebGLRenderer.js, src/constants.js | `renderer.shadowMap`; `PCFSoftShadowMap` constant exists | 2026-12-16 |
| dispose (renderer, geometry, material, texture) | SRC WebGLRenderer.js, src/core/BufferGeometry.js, src/materials/Material.js, src/textures/Texture.js; MANUAL how-to-dispose-of-objects | `dispose()` exists on each | 2026-12-16 |
| Object3D | SRC src/core/Object3D.js | add, remove, removeFromParent, clear, attach, traverse, getWorldPosition, lookAt, updateMatrixWorld, getObjectByName, worldToLocal, localToWorld, userData, visible, castShadow, receiveShadow, frustumCulled, DEFAULT_UP | 2026-12-16 |
| PerspectiveCamera | SRC src/cameras/PerspectiveCamera.js | fov, aspect, near, far, updateProjectionMatrix() | 2026-12-16 |
| Scene | SRC src/scenes/Scene.js | background, fog, environment | 2026-12-16 |
| Geometries | SRC src/geometries/{Box,Sphere,Cylinder,Octahedron,Torus,Plane}Geometry.js | classes exist | 2026-12-16 |
| MeshStandardMaterial | SRC src/materials/MeshStandardMaterial.js | roughness, metalness, map, emissive, flatShading | 2026-12-16 |
| Texture | SRC src/textures/Texture.js | colorSpace, anisotropy, needsUpdate, dispose() | 2026-12-16 |
| Lights | SRC src/lights/{DirectionalLight,LightShadow,HemisphereLight,AmbientLight}.js | DirectionalLight.shadow/target; shadow.mapSize, bias, camera; HemisphereLight groundColor | 2026-12-16 |
| Helpers | SRC src/helpers/{AxesHelper,Box3Helper,BoxHelper,CameraHelper,GridHelper}.js | classes exist; BoxHelper.update() | 2026-12-16 |
| Vector3 | SRC src/math/Vector3.js | addScaledVector, lengthSq, normalize, applyQuaternion, project, unproject, distanceTo, clampLength, lerp, setFromMatrixPosition | 2026-12-16 |
| Quaternion / Matrix4 / Euler / Color | SRC src/math/*.js | setFromAxisAngle, setFromEuler, slerp, rotateTowards; compose, makeTranslation, setPosition; Euler order; Color setHex/setHSL | 2026-12-16 |
| MathUtils | SRC src/math/MathUtils.js | damp, lerp, clamp, smoothstep, degToRad, inverseLerp, euclideanModulo | 2026-12-16 |
| InstancedMesh | SRC src/objects/InstancedMesh.js; DOCS InstancedMesh.html | setMatrixAt, getMatrixAt, setColorAt, instanceMatrix, instanceColor, count, computeBoundingSphere, dispose; raycast fills `intersect.instanceId` | 2026-12-16 |
| Raycaster | SRC src/core/Raycaster.js; DOCS Raycaster.html | setFromCamera(coords NDC, camera), intersectObject(s), far, layers. (`firstHitOnly` is NOT three; it is from three-mesh-bvh; not taught) | 2026-12-16 |
| Box3 | SRC src/math/Box3.js; DOCS Box3.html | setFromObject, setFromCenterAndSize, intersectsBox, intersectsSphere, containsPoint, expandByScalar, getCenter, getSize, clampPoint, distanceToPoint | 2026-12-16 |
| Sphere / Ray / Plane | SRC src/math/{Sphere,Ray,Plane}.js | Sphere intersectsSphere/intersectsBox/containsPoint/applyMatrix4; Ray intersectBox/intersectPlane/intersectSphere/intersectsBox/distanceToPlane/at; Plane setFromNormalAndCoplanarPoint/distanceToPoint | 2026-12-16 |
| AnimationMixer | SRC src/animation/AnimationMixer.js; DOCS AnimationMixer.html | clipAction, update(dt), stopAllAction, uncacheRoot, uncacheClip; events `finished` and `loop` dispatched on the mixer (AnimationAction.js lines ~776, ~855) | 2026-12-16 |
| AnimationAction | SRC src/animation/AnimationAction.js | play, stop, reset, fadeIn, fadeOut, crossFadeTo(action, duration, warp=false), crossFadeFrom, setLoop, clampWhenFinished, setEffectiveWeight, timeScale, isRunning | 2026-12-16 |
| AnimationClip | SRC src/animation/AnimationClip.js | static findByName, duration, tracks | 2026-12-16 |
| Loop constants | SRC src/constants.js | LoopOnce, LoopRepeat, LoopPingPong | 2026-12-16 |
| LoadingManager | SRC src/loaders/LoadingManager.js; DOCS LoadingManager.html | onStart, onProgress(url, loaded, total), onLoad, onError, itemStart/itemEnd/itemError, setURLModifier, abort | 2026-12-16 |
| Loader.loadAsync | SRC src/loaders/Loader.js | loadAsync(url, onProgress) and setPath exist on the base Loader | 2026-12-16 |
| GLTFLoader | SRC examples/jsm/loaders/GLTFLoader.js | class GLTFLoader, parseAsync, setDRACOLoader; result has `animations` | 2026-12-16 |
| CSS2DRenderer / CSS2DObject | SRC examples/jsm/renderers/CSS2DRenderer.js; DOCS CSS2DRenderer.html | both classes; renderer has domElement, setSize, getSize, render(scene, camera); CSS2DObject.center | 2026-12-16 |
| BufferGeometryUtils | SRC examples/jsm/utils/BufferGeometryUtils.js | `mergeGeometries` exists; `mergeBufferGeometries` does NOT exist (renamed); mergeVertices exists | 2026-12-16 |
| lil-gui | SRC examples/jsm/libs/lil-gui.module.min.js | file exists at three/addons/libs/lil-gui.module.min.js; GUI, addFolder, onChange | 2026-12-16 |
| LOD | SRC src/objects/LOD.js | addLevel, getCurrentLevel, autoUpdate | 2026-12-16 |
| WebGPURenderer | SRC src/renderers/webgpu/WebGPURenderer.js, src/renderers/common/Renderer.js; MANUAL webgpurenderer.html; DOCS WebGPURenderer.html | import from `three/webgpu`; tries WebGPU and falls back to a WebGL 2 backend (`forceWebGL` option); async `init()`; `setAnimationLoop` handles init; ShaderMaterial/RawShaderMaterial/onBeforeCompile and EffectComposer not supported (port to node materials/TSL) | 2026-12-16 |
| Manual page list | SRC manual/list.json | pages exist: creating-a-scene, responsive, scenegraph, how-to-dispose-of-objects, picking, align-html-elements-to-3d, optimize-lots-of-objects, debugging-javascript, webgpurenderer, game, rendering-on-demand, tips#tabindex | 2026-12-16 |
| KeyframeTrack / AnimationClip constructor | SRC src/animation/AnimationClip.js, src/animation/tracks/*.js | NumberKeyframeTrack, VectorKeyframeTrack, QuaternionKeyframeTrack exist; AnimationClip(name, duration = -1, tracks) | 2026-12-16 |
| AnimationAction weights / SkeletonHelper / BatchedMesh | SRC src/animation/AnimationAction.js, src/helpers/SkeletonHelper.js, src/objects/BatchedMesh.js | getEffectiveWeight, paused exist; SkeletonHelper and BatchedMesh classes exist | 2026-12-16 |
| MathUtils.damp | SRC src/math/MathUtils.js; executed against local three@0.187.0 | damp(x, y, lambda, dt) = lerp(x, y, 1 - exp(-lambda * dt)); damp(0,10,3,0.1) = 2.5918 | 2026-12-16 |
| CSS2DRenderer hiding | SRC examples/jsm/renderers/CSS2DRenderer.js | element style display set to none when projected z is outside [-1, 1] (behind camera / clipped) | 2026-12-16 |
| shadowMap autoUpdate / needsUpdate / type | SRC src/renderers/webgl/WebGLShadowMap.js | autoUpdate, needsUpdate exist; PCFSoftShadowMap logs "has been removed. Using PCFShadowMap instead" in r187 (capstone keeps the default PCFShadowMap) | 2026-12-16 |
| Context loss handlers | SRC src/renderers/WebGLRenderer.js | onContextLost calls event.preventDefault() and stops rendering; onContextRestore re-initialises GL state; forceContextLoss/forceContextRestore use WEBGL_lose_context | 2026-12-16 |
| WebGLRenderer constructor options | SRC src/renderers/WebGLRenderer.js | canvas, antialias = false, powerPreference = 'default' | 2026-12-16 |
| Capstone runtime API surface | executed in Node against local node_modules/three 0.187.0 (REVISION '187') | InstancedMesh.setMatrixAt/setColorAt/instanceColor/dispose/computeBoundingSphere, Matrix4.makeTranslation(x,y,z), OctahedronGeometry, TorusGeometry, HemisphereLight, shadow.mapSize, Box3Helper, CameraHelper, Timer.connect, Vector3.lerpVectors, Quaternion.premultiply, Group.clear, Object3D.removeFromParent, CSS2DObject/CSS2DRenderer import | 2026-12-16 |
| Gamepad standard mapping | W3C Gamepad spec https://w3c.github.io/gamepad/#remapping | buttons[0] bottom button of right cluster, buttons[9] right of centre cluster (Start), buttons[12]/[13] d-pad up/down, axes[0] left stick horizontal (negative left), axes[1] left stick vertical (negative up, positive down) | 2026-12-16 |
| Pointer Lock promise | MDN Element.requestPointerLock | promise-returning form not available in every browser; course relies on pointerlockchange / pointerlockerror events | 2026-12-16 |
| jsDelivr import map targets | HEAD requests | cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js, .../examples/jsm/renderers/CSS2DRenderer.js, .../examples/jsm/libs/lil-gui.module.min.js all 200 | 2026-12-16 |

## Browser (non-three) APIs taught
Checked on MDN (official web platform reference): Gamepad API (navigator.getGamepads polling, standard mapping), Pointer Lock API (requestPointerLock, pointerlockchange, movementX/Y), Pointer events (setPointerCapture), KeyboardEvent.code, prefers-reduced-motion, visibilitychange, aria-live, webglcontextlost, import maps, localStorage. URLs and HTTP results below.

## Not verified / not taught
- `firstHitOnly` (three-mesh-bvh) – not taught.
- Rapier and cannon-es are mentioned by name only as optional libraries; no API taught.
- Kenney asset site returned 403 to curl; not linked.

## Link checks (curl -sL -o /dev/null -w '%{http_code}')
All URLs in content/courses/threejs-interactive-3d-web.js, checked 2026-12-16 (status after redirects):

- 200 https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/
- 200 https://developer.chrome.com/docs/devtools/performance
- 200 https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event
- 200 https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API
- 200 https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event
- 200 https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code
- 200 https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API
- 200 https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events
- 200 https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live
- 200 https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- 200 https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap
- 200 https://github.com/mrdoob/three.js/releases/tag/r187
- 200 https://github.com/mrdoob/three.js/tree/r187
- 200 https://threejs.org/docs/
- 200 https://threejs.org/docs/pages/AnimationMixer.html
- 200 https://threejs.org/docs/pages/Box3.html
- 200 https://threejs.org/docs/pages/CSS2DRenderer.html
- 200 https://threejs.org/docs/pages/InstancedMesh.html
- 200 https://threejs.org/docs/pages/LoadingManager.html
- 200 https://threejs.org/docs/pages/MathUtils.html
- 200 https://threejs.org/docs/pages/Object3D.html
- 200 https://threejs.org/docs/pages/Ray.html
- 200 https://threejs.org/docs/pages/Raycaster.html
- 200 https://threejs.org/docs/pages/Timer.html
- 200 https://threejs.org/docs/pages/WebGLRenderer.html
- 200 https://threejs.org/examples/
- 200 https://threejs.org/manual/
- 200 https://threejs.org/manual/#en/align-html-elements-to-3d
- 200 https://threejs.org/manual/#en/animation-system
- 200 https://threejs.org/manual/#en/creating-a-scene
- 200 https://threejs.org/manual/#en/debugging-javascript
- 200 https://threejs.org/manual/#en/how-to-dispose-of-objects
- 200 https://threejs.org/manual/#en/loading-3d-models
- 200 https://threejs.org/manual/#en/optimize-lots-of-objects
- 200 https://threejs.org/manual/#en/physics
- 200 https://threejs.org/manual/#en/picking
- 200 https://threejs.org/manual/#en/rendering-on-demand
- 200 https://threejs.org/manual/#en/responsive
- 200 https://threejs.org/manual/#en/scenegraph
- 200 https://threejs.org/manual/#en/shadows
- 200 https://threejs.org/manual/#en/tips#tabindex
- 200 https://threejs.org/manual/#en/webgpurenderer
- 200 https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- 200 https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js (HEAD; its line in the raw check was mangled by the extractor)

Note: the extractor also picked up the bare text `http://` from the lesson sentence "Module scripts need an http:// origin". That is prose, not a link, so it was not checked.

## Capstone-specific checks
- Instance colours: in r187 `color_vertex.glsl.js` has `vColor.rgb *= instanceColor.rgb`, so instanceColor multiplies the material colour. The capstone uses white base materials and puts the tints per instance.
- Playwright: the module at a local Playwright install resolves and `chromium.launch` is a function. `headless: true` uses the cached `chromium_headless_shell-1259`. The full Chrome-for-Testing binary is not cached, which doesn't matter for headless runs. Nothing was launched.
