# Verification log: Unity Game Development with C# (unity-game-development-csharp)

Date: 2026-12-16. Target: Unity 6.7 LTS (6000.7.0f1), Input System 6.7.0, UI Toolkit (built in), uGUI 2.7.0, ProBuilder 6.1, Test Framework (built into the 6.7 Manual).

## Method

1. **Documentation**: every API and editor behaviour the course states was checked against the official Unity 6000.7 Manual / Scripting API (docs.unity.com, versioned `6000.7` URLs) or the Input System 6.7 / ProBuilder 6.1 package docs. The API table below was produced by a script (`verify/check.py`) that fetches each page, requires HTTP 200, and requires a keyword from the claim to appear on the page. Behavioural claims were read in full from the pages listed in the Manual table (text extracted with `tools/doc.py`).
2. **Compilation**: every `csharp` fence, predict exercise, code question (blank filled with the first accepted answer) and debug question (buggy and fixed versions) was extracted from the built course by `tools/check-cs.mjs` and compiled with `csc-check.sh` (Unity's bundled Roslyn, C# 9) against the real 6000.7.0f1 `UnityEngine.*` assemblies, Input System, uGUI and NUnit. Obsolete-API warnings (CS0618/CS0619) count as failures.
3. **Execution where possible**: predict exercises without engine dependencies and the capstone's Edit Mode tests were executed outside Unity with Unity's bundled .NET runtime and a small reflection-based NUnit runner (`runner/Runner.cs`).

**Compiling proves that names and signatures exist in 6000.7.0f1; it does not prove runtime behaviour in a scene.** No code was run inside the Unity Editor, and the Unity Editor was not launched.

## Snippet compile results (course content)

59 snippets: **50 expected-to-compile PASS, 0 FAIL**, 9 deliberately buggy debug versions that compile (each is a logic bug, as intended). Full per-snippet report: `build/cs-report.md`.

| Group | Kind | Snippet / prompt | Result |
|---|---|---|---|
| lesson:gameobjects-components-prefabs | lesson-block | using UnityEngine; | PASS |
| lesson:monobehaviour-lifecycle | lesson-block | transform.position += Vector3.forward * speed * Time.deltaTi | PASS |
| lesson:monobehaviour-lifecycle | lesson-block | using UnityEngine; | PASS |
| lesson:csharp-for-unity | lesson-block | using UnityEngine; | PASS |
| lesson:csharp-for-unity | lesson-block | using System; | PASS |
| lesson:csharp-for-unity | lesson-block | using System.Collections; | PASS |
| lesson:csharp-for-unity | lesson-block | using System; | PASS |
| lesson:csharp-for-unity | predict | Predict the event log | PASS |
| lesson:csharp-for-unity | code-question | Complete the line so the auto-property's backing field is se | PASS |
| assessment:unity-foundations | debug-fixed | This drifting crate moves much faster on a high-refresh-rate | PASS |
| assessment:unity-foundations | debug-buggy | This drifting crate moves much faster on a high-refresh-rate | compiles (logic bug) |
| assessment:unity-foundations | code-question | Fill the blank so the Inspector shows hoverHeight as a slide | PASS |
| lesson:input-system-actions | lesson-block | using UnityEngine; | PASS |
| lesson:input-system-actions | code-question | Fill the blank to read the current steering input from an In | PASS |
| lesson:rigidbodies-and-colliders | lesson-block | using UnityEngine; | PASS |
| lesson:layers-raycasts-character-controller | lesson-block | bool hit = Physics.Raycast(origin, direction, out RaycastHit | PASS |
| lesson:layers-raycasts-character-controller | lesson-block | using UnityEngine; | PASS |
| assessment:input-and-physics | debug-fixed | This probe should only hit colliders on the Ground layer, bu | PASS |
| assessment:input-and-physics | debug-buggy | This probe should only hit colliders on the Ground layer, bu | compiles (logic bug) |
| assessment:input-and-physics | code-question | When the courier respawns, stop it instantly. Fill the blank | PASS |
| lesson:scene-management | lesson-block | using UnityEngine; | PASS |
| lesson:scene-management | lesson-block | using UnityEngine; | PASS |
| lesson:scriptableobjects-events-state | lesson-block | using UnityEngine; | PASS |
| lesson:scriptableobjects-events-state | lesson-block | using System; | PASS |
| lesson:scriptableobjects-events-state | lesson-block | using System; | PASS |
| lesson:saving-and-loading | lesson-block | using System; | PASS |
| lesson:saving-and-loading | predict | What does ToJson write? | PASS |
| assessment:scenes-state-and-data | debug-fixed | After one playtest in the editor, every route's time limit a | PASS |
| assessment:scenes-state-and-data | debug-buggy | After one playtest in the editor, every route's time limit a | compiles (logic bug) |
| assessment:scenes-state-and-data | code-question | Fill the blank so Level2 opens alongside the Bootstrap scene | PASS |
| lesson:animator-controllers | lesson-block | using UnityEngine; | PASS |
| lesson:animator-controllers | lesson-block | using System.Collections; | PASS |
| lesson:ui-toolkit-hud | lesson-block | using UnityEngine; | PASS |
| lesson:ui-toolkit-hud | debug-fixed | This HUD throws a NullReferenceException on line 13 when the | PASS |
| lesson:ui-toolkit-hud | debug-buggy | This HUD throws a NullReferenceException on line 13 when the | compiles (logic bug) |
| lesson:menus-pause-navigation | lesson-block | InputSystem.actions.FindActionMap("Player").Disable(); | PASS |
| lesson:menus-pause-navigation | lesson-block | using UnityEngine; | PASS |
| assessment:animation-and-ui | debug-fixed | This pop-in tween sometimes leaves the badge at 97% size ins | PASS |
| assessment:animation-and-ui | debug-buggy | This pop-in tween sometimes leaves the badge at 97% size ins | compiles (logic bug) |
| assessment:animation-and-ui | code-question | Fill the blank so the HUD is told when the Panel Renderer's  | PASS |
| lesson:greyboxing-levels | lesson-block | using UnityEngine; | PASS |
| lesson:greyboxing-levels | code-question | Fill the blank to place a wall tile at a cell on a Tilemap. | PASS |
| lesson:interactive-rebinding | lesson-block | using System; | PASS |
| lesson:accessibility-options | lesson-block | using System; | PASS |
| assessment:levels-and-accessibility | debug-fixed | Pressing the Rebind button logs an InvalidOperationException | PASS |
| assessment:levels-and-accessibility | debug-buggy | Pressing the Rebind button logs an InvalidOperationException | compiles (logic bug) |
| lesson:profiling-and-optimisation | lesson-block | using Unity.Profiling; | PASS |
| lesson:profiling-and-optimisation | lesson-block | using UnityEngine; | PASS |
| lesson:debugging-and-tests | lesson-block | using UnityEngine; | PASS |
| lesson:debugging-and-tests | lesson-block | using NUnit.Framework; | PASS |
| lesson:debugging-and-tests | predict | How many tests pass? | PASS |
| assessment:performance-debugging-shipping | debug-fixed | This pooled bullet sometimes appears already moving sideways | PASS |
| assessment:performance-debugging-shipping | debug-buggy | This pooled bullet sometimes appears already moving sideways | compiles (logic bug) |
| assessment:performance-debugging-shipping | code-question | Fill the blank so an object comes from the pool instead of b | PASS |
| final | debug-fixed | The boost meter refills at different speeds on fast and slow | PASS |
| final | debug-buggy | The boost meter refills at different speeds on fast and slow | compiles (logic bug) |
| final | code-question | Fill the blank so the ground probe ignores trigger volumes s | PASS |
| final | debug-fixed | This HUD label allocates garbage every frame even when the s | PASS |
| final | debug-buggy | This HUD label allocates garbage every frame even when the s | compiles (logic bug) |

## Predict exercise outputs

| Exercise | Expected answer | How checked | Result |
|---|---|---|---|
| csharp-for-unity: Counter events | `A3 A6 B6 A10` | Same logic compiled and executed with Unity's bundled dotnet (`predict/P.cs`) | Output `A3 A6 B6 A10` |
| debugging-and-tests: How many tests pass? | `3` | Snippet compiled to `build/cs/s51.dll` and executed with the NUnit runner | 3 passed, 1 failed (ExactlyNineHundred_GivesThree) |
| saving-and-loading: What does ToJson write? | `{"routeId":"harbour-loop","bestScore":420,"attempts":3}` | Compiles; derived from documented JsonUtility rules (fields only, [SerializeField] private fields, [NonSerialized] excluded, compact by default, declaration order) | **Not executed**: JsonUtility needs the native engine. Field order follows declaration order as the Inspector serializer does; this is the one predict output not run. |
| debugging-and-tests worked example (DeliveryTimerTests) | 4 passing tests | Compiled against the capstone Logic sources and executed | 4/4 pass |

## Capstone (Parcel Drift)

Location: `docs/course-production/game-development/capstones/unity-game-development-csharp/` in the worktree.

- 24 runtime C# files (assembly `ParcelDrift`) compiled against 6000.7.0f1 + Input System: **exit 0, no errors, no CS0618/CS0619**.
- Edit Mode test assembly (`LogicTests.cs`, 22 test methods / 30 cases) compiled with NUnit: **exit 0**.
- Tests executed outside Unity: **29 pass, 1 fail**. The failure is `SaveDataTests.Json_RoundTripsBestScores`, which calls `JsonUtility` (a native engine call that cannot run outside Unity: `SecurityException: ECall methods must be packaged into a system module`). Two other JSON-path tests (malformed JSON, future version) pass outside Unity only because the native call throws and is caught, so they are not a real verification of JSON behaviour. Genuine passes: 27 (every case that never reaches JsonUtility, including the null and empty-string inputs); 2 vacuous passes; 1 failure (engine-native call).
- UXML/USS were written by hand and not validated in UI Builder.
- The game was **compile-checked but not played in the editor**.

Changes made during verification (this session): migrated HUD and main menu from the obsolete UI Document component to **Panel Renderer** with `RegisterUIReloadCallback` (the 6.7 Manual marks UI Document obsolete and says it cannot be added to new GameObjects); added a same-frame guard intended to stop Escape (bound to both Pause and UI Cancel) from closing and reopening the pause menu in one press (untested: assumes both events arrive in the same frame); moved the timer's USS transition to the base `.timer` rule (the Manual says transitions defined only on the state rule do not animate back).

## API table (Scripting API / package API)

| API | Doc URL | HTTP | Keyword checked | Confirmed | Date |
|---|---|---|---|---|---|
| MonoBehaviour.Awake | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/awake | 200 | `Awake` | yes | 2026-12-16 |
| MonoBehaviour.Start | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/start | 200 | `Start` | yes | 2026-12-16 |
| MonoBehaviour.OnEnable | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/onenable | 200 | `OnEnable` | yes | 2026-12-16 |
| MonoBehaviour.OnDisable | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/ondisable | 200 | `OnDisable` | yes | 2026-12-16 |
| MonoBehaviour.OnDestroy | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/ondestroy | 200 | `previously been active` | yes | 2026-12-16 |
| MonoBehaviour.Update | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/update | 200 | `Update` | yes | 2026-12-16 |
| MonoBehaviour.FixedUpdate | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/fixedupdate | 200 | `FixedUpdate` | yes | 2026-12-16 |
| MonoBehaviour.LateUpdate | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/lateupdate | 200 | `LateUpdate` | yes | 2026-12-16 |
| MonoBehaviour.StartCoroutine | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/startcoroutine | 200 | `coroutine` | yes | 2026-12-16 |
| MonoBehaviour.destroyCancellationToken | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/destroycancellationtoken | 200 | `CancellationToken` | yes | 2026-12-16 |
| MonoBehaviour.OnCollisionEnter | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/oncollisionenter | 200 | `Collision` | yes | 2026-12-16 |
| MonoBehaviour.OnTriggerEnter | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/ontriggerenter | 200 | `trigger` | yes | 2026-12-16 |
| MonoBehaviour.OnControllerColliderHit | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/oncontrollercolliderhit | 200 | `controller` | yes | 2026-12-16 |
| MonoBehaviour.OnDrawGizmos | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/ondrawgizmos | 200 | `Gizmos` | yes | 2026-12-16 |
| MonoBehaviour.OnDrawGizmosSelected | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/ondrawgizmosselected | 200 | `selected` | yes | 2026-12-16 |
| MonoBehaviour.Reset | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/reset | 200 | `Reset` | yes | 2026-12-16 |
| MonoBehaviour.OnValidate | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/monobehaviour/onvalidate | 200 | `OnValidate` | yes | 2026-12-16 |
| Time.deltaTime | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/time/deltatime | 200 | `deltaTime` | yes | 2026-12-16 |
| Time.fixedDeltaTime | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/time/fixeddeltatime | 200 | `fixedDeltaTime` | yes | 2026-12-16 |
| Time.timeScale | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/time/timescale | 200 | `timeScale` | yes | 2026-12-16 |
| Time.unscaledDeltaTime | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/time/unscaleddeltatime | 200 | `unscaled` | yes | 2026-12-16 |
| Time.unscaledTime | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/time/unscaledtime | 200 | `unscaled` | yes | 2026-12-16 |
| Time.frameCount | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/time/framecount | 200 | `frame` | yes | 2026-12-16 |
| WaitForSeconds | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/waitforseconds | 200 | `scaled` | yes | 2026-12-16 |
| WaitForSecondsRealtime | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/waitforsecondsrealtime | 200 | `unscaled` | yes | 2026-12-16 |
| Awaitable | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/awaitable | 200 | `Awaitable` | yes | 2026-12-16 |
| Awaitable.NextFrameAsync | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/awaitable/nextframeasync | 200 | `frame` | yes | 2026-12-16 |
| Awaitable.WaitForSecondsAsync | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/awaitable/waitforsecondsasync | 200 | `seconds` | yes | 2026-12-16 |
| Awaitable.LogExceptionsAndForget | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/awaitable/logexceptionsandforget | 200 | `exception` | yes | 2026-12-16 |
| SerializeField | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/serializefield | 200 | `serialize` | yes | 2026-12-16 |
| RangeAttribute | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rangeattribute | 200 | `Range` | yes | 2026-12-16 |
| MinAttribute | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/minattribute | 200 | `minimum` | yes | 2026-12-16 |
| TextAreaAttribute | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/textareaattribute | 200 | `TextArea` | yes | 2026-12-16 |
| RequireComponent | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/requirecomponent | 200 | `RequireComponent` | yes | 2026-12-16 |
| CreateAssetMenuAttribute | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/createassetmenuattribute | 200 | `Create` | yes | 2026-12-16 |
| ContextMenu | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/contextmenu | 200 | `context menu` | yes | 2026-12-16 |
| ScriptableObject | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/scriptableobject | 200 | `ScriptableObject` | yes | 2026-12-16 |
| Object.DontDestroyOnLoad | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/object/dontdestroyonload | 200 | `root GameObjects` | yes | 2026-12-16 |
| Object.FindAnyObjectByType | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/object/findanyobjectbytype | 200 | `FindAnyObjectByType` | yes | 2026-12-16 |
| Object.Instantiate | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/object/instantiate | 200 | `Instantiate` | yes | 2026-12-16 |
| Object.Destroy | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/object/destroy | 200 | `Destroy` | yes | 2026-12-16 |
| GameObject.SetActive | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/gameobject/setactive | 200 | `SetActive` | yes | 2026-12-16 |
| Component.TryGetComponent | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/component/trygetcomponent | 200 | `TryGetComponent` | yes | 2026-12-16 |
| Component.CompareTag | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/component/comparetag | 200 | `tag` | yes | 2026-12-16 |
| SceneManager.LoadSceneAsync | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/scenemanagement/scenemanager/loadsceneasync | 200 | `exception` | yes | 2026-12-16 |
| SceneManager.UnloadSceneAsync | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/scenemanagement/scenemanager/unloadsceneasync | 200 | `Unload` | yes | 2026-12-16 |
| SceneManager.SetActiveScene | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/scenemanagement/scenemanager/setactivescene | 200 | `active Scene` | yes | 2026-12-16 |
| SceneManager.GetSceneByName | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/scenemanagement/scenemanager/getscenebyname | 200 | `name` | yes | 2026-12-16 |
| LoadSceneMode | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/scenemanagement/loadscenemode | 200 | `Additive` | yes | 2026-12-16 |
| AsyncOperation.allowSceneActivation | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/asyncoperation/allowsceneactivation | 200 | `0.9` | yes | 2026-12-16 |
| AsyncOperation.progress | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/asyncoperation/progress | 200 | `progress` | yes | 2026-12-16 |
| Rigidbody.linearVelocity | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/linearvelocity | 200 | `velocity` | yes | 2026-12-16 |
| Rigidbody.linearDamping | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/lineardamping | 200 | `damping` | yes | 2026-12-16 |
| Rigidbody.angularDamping | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/angulardamping | 200 | `damping` | yes | 2026-12-16 |
| Rigidbody.angularVelocity | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/angularvelocity | 200 | `angular` | yes | 2026-12-16 |
| Rigidbody.AddForce | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/addforce | 200 | `ForceMode` | yes | 2026-12-16 |
| Rigidbody.MovePosition | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/moveposition | 200 | `kinematic` | yes | 2026-12-16 |
| Rigidbody.MoveRotation | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/moverotation | 200 | `rotation` | yes | 2026-12-16 |
| Rigidbody.interpolation | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/interpolation | 200 | `jitter` | yes | 2026-12-16 |
| Rigidbody.collisionDetectionMode | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/collisiondetectionmode | 200 | `Continuous` | yes | 2026-12-16 |
| Rigidbody.isKinematic | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/rigidbody/iskinematic | 200 | `kinematic` | yes | 2026-12-16 |
| ForceMode | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/forcemode | 200 | `Acceleration` | yes | 2026-12-16 |
| Collider.isTrigger | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/collider/istrigger | 200 | `trigger` | yes | 2026-12-16 |
| Collider.attachedRigidbody | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/collider/attachedrigidbody | 200 | `Rigidbody` | yes | 2026-12-16 |
| MeshCollider.convex | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/meshcollider/convex | 200 | `convex` | yes | 2026-12-16 |
| Collision.relativeVelocity | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/collision/relativevelocity | 200 | `relative` | yes | 2026-12-16 |
| Physics.Raycast | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/physics/raycast | 200 | `QueryTriggerInteraction` | yes | 2026-12-16 |
| Physics.SphereCast | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/physics/spherecast | 200 | `sphere` | yes | 2026-12-16 |
| Physics.OverlapSphere | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/physics/overlapsphere | 200 | `sphere` | yes | 2026-12-16 |
| Physics.Linecast | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/physics/linecast | 200 | `line` | yes | 2026-12-16 |
| QueryTriggerInteraction | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/querytriggerinteraction | 200 | `Ignore` | yes | 2026-12-16 |
| RaycastHit | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/raycasthit | 200 | `normal` | yes | 2026-12-16 |
| LayerMask | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/layermask | 200 | `layer` | yes | 2026-12-16 |
| LayerMask.GetMask | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/layermask/getmask | 200 | `layer` | yes | 2026-12-16 |
| LayerMask.NameToLayer | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/layermask/nametolayer | 200 | `layer` | yes | 2026-12-16 |
| CharacterController | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/charactercontroller | 200 | `CharacterController` | yes | 2026-12-16 |
| CharacterController.Move | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/charactercontroller/move | 200 | `Move` | yes | 2026-12-16 |
| CharacterController.isGrounded | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/charactercontroller/isgrounded | 200 | `last move` | yes | 2026-12-16 |
| CharacterController.stepOffset | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/charactercontroller/stepoffset | 200 | `step` | yes | 2026-12-16 |
| CharacterController.slopeLimit | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/charactercontroller/slopelimit | 200 | `slope` | yes | 2026-12-16 |
| Debug.Log | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/debug/log | 200 | `Console` | yes | 2026-12-16 |
| Debug.LogWarning | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/debug/logwarning | 200 | `warning` | yes | 2026-12-16 |
| Debug.LogError | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/debug/logerror | 200 | `error` | yes | 2026-12-16 |
| Debug.DrawRay | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/debug/drawray | 200 | `Scene view` | yes | 2026-12-16 |
| Debug.DrawLine | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/debug/drawline | 200 | `line` | yes | 2026-12-16 |
| Debug.Assert | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/debug/assert | 200 | `UNITY_ASSERTIONS` | yes | 2026-12-16 |
| Assertions.Assert | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/assertions/assert | 200 | `UNITY_ASSERTIONS` | yes | 2026-12-16 |
| Gizmos.DrawWireSphere | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/gizmos/drawwiresphere | 200 | `sphere` | yes | 2026-12-16 |
| Animator.StringToHash | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/animator/stringtohash | 200 | `parameter id` | yes | 2026-12-16 |
| Animator.SetFloat (dampTime overload) | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/animator/setfloat | 200 | `dampTime` | yes | 2026-12-16 |
| Animator.SetTrigger | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/animator/settrigger | 200 | `trigger` | yes | 2026-12-16 |
| Animator.ResetTrigger | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/animator/resettrigger | 200 | `trigger` | yes | 2026-12-16 |
| Animator.SetBool | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/animator/setbool | 200 | `bool` | yes | 2026-12-16 |
| AnimationCurve.EaseInOut | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/animationcurve/easeinout | 200 | `ease` | yes | 2026-12-16 |
| AnimationCurve.Evaluate | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/animationcurve/evaluate | 200 | `time` | yes | 2026-12-16 |
| Mathf.CeilToInt | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/mathf/ceiltoint | 200 | `integer` | yes | 2026-12-16 |
| Random.insideUnitCircle | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/random/insideunitcircle | 200 | `circle` | yes | 2026-12-16 |
| AudioListener.pause | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/audiolistener/pause | 200 | `paused` | yes | 2026-12-16 |
| AudioListener.volume | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/audiolistener/volume | 200 | `volume` | yes | 2026-12-16 |
| AudioSource.Play | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/audiosource/play | 200 | `Play` | yes | 2026-12-16 |
| JsonUtility.ToJson | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/jsonutility/tojson | 200 | `prettyPrint` | yes | 2026-12-16 |
| JsonUtility.FromJson | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/jsonutility/fromjson | 200 | `FromJson` | yes | 2026-12-16 |
| JsonUtility.FromJsonOverwrite | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/jsonutility/fromjsonoverwrite | 200 | `Overwrite` | yes | 2026-12-16 |
| Application.persistentDataPath | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/application/persistentdatapath | 200 | `IndexedDB` | yes | 2026-12-16 |
| Application.Quit | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/application/quit | 200 | `Quit` | yes | 2026-12-16 |
| PlayerPrefs | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/playerprefs | 200 | `without encryption` | yes | 2026-12-16 |
| PlayerPrefs.SetString | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/playerprefs/setstring | 200 | `string` | yes | 2026-12-16 |
| PlayerPrefs.GetString | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/playerprefs/getstring | 200 | `string` | yes | 2026-12-16 |
| Pool.ObjectPool<T> constructor | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/pool/objectpool1/ctor | 200 | `maxSize` | yes | 2026-12-16 |
| Pool.IObjectPool<T> | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/pool/iobjectpool1 | 200 | `pool` | yes | 2026-12-16 |
| Tilemaps.Tilemap.SetTile | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/tilemaps/tilemap/settile | 200 | `Vector3Int` | yes | 2026-12-16 |
| Tilemaps.Tilemap.ClearAllTiles | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/tilemaps/tilemap/clearalltiles | 200 | `tiles` | yes | 2026-12-16 |
| Tilemaps.TileBase | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/tilemaps/tilebase | 200 | `tile` | yes | 2026-12-16 |
| GridLayout.WorldToCell | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/gridlayout/worldtocell | 200 | `cell` | yes | 2026-12-16 |
| UIElements.PanelRenderer | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/panelrenderer | 200 | `RegisterUIReloadCallback` | yes | 2026-12-16 |
| UIElements.PanelRenderer.generateAccessibilityHierarchy | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/panelrenderer/generateaccessibilityhierarchy | 200 | `accessibility` | yes | 2026-12-16 |
| UIElements.UIDocument (legacy) | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/uidocument | 200 | `Legacy` | yes | 2026-12-16 |
| UIElements.UIDocument.generateAccessibilityHierarchy | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/uidocument/generateaccessibilityhierarchy | 200 | `experimental` | yes | 2026-12-16 |
| UIElements.VisualElement.EnableInClassList | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/visualelement/enableinclasslist | 200 | `class` | yes | 2026-12-16 |
| UIElements.VisualElement.AddToClassList | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/visualelement/addtoclasslist | 200 | `class` | yes | 2026-12-16 |
| UIElements.Focusable.Focus | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/focusable/focus | 200 | `focus` | yes | 2026-12-16 |
| UIElements.Button.clicked | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/button/clicked | 200 | `click` | yes | 2026-12-16 |
| UIElements.NavigationCancelEvent | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/navigationcancelevent | 200 | `cancel` | yes | 2026-12-16 |
| UIElements.NavigationSubmitEvent | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/navigationsubmitevent | 200 | `submit` | yes | 2026-12-16 |
| UIElements.NavigationMoveEvent | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/navigationmoveevent | 200 | `move` | yes | 2026-12-16 |
| UIElements.DisplayStyle | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/displaystyle | 200 | `None` | yes | 2026-12-16 |
| UIElements.Label | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/label | 200 | `Label` | yes | 2026-12-16 |
| UIElements.Slider | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/slider | 200 | `Slider` | yes | 2026-12-16 |
| UIElements.Toggle | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/toggle | 200 | `Toggle` | yes | 2026-12-16 |
| UIElements.DropdownField | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/uielements/dropdownfield | 200 | `Dropdown` | yes | 2026-12-16 |
| Accessibility.AccessibilitySettings | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/accessibilitysettings | 200 | `IPhonePlayer` | yes | 2026-12-16 |
| Accessibility.AccessibilitySettings.fontScale | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/accessibilitysettings/fontscale | 200 | `fontScale` | yes | 2026-12-16 |
| Accessibility.AccessibilitySettings.isClosedCaptioningEnabled | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/accessibilitysettings/isclosedcaptioningenabled | 200 | `isClosedCaptioningEnabled` | yes | 2026-12-16 |
| Accessibility.AssistiveSupport.activeHierarchy | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/assistivesupport/activehierarchy | 200 | `screen reader is on` | yes | 2026-12-16 |
| Accessibility.AssistiveSupport.screenReaderStatusChanged | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/assistivesupport/screenreaderstatuschanged | 200 | `screen reader` | yes | 2026-12-16 |
| Accessibility.AccessibilityHierarchy | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/accessibilityhierarchy | 200 | `hierarchy` | yes | 2026-12-16 |
| Accessibility.AccessibilityNode.invoked | https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/accessibilitynode/invoked | 200 | `activated` | yes | 2026-12-16 |
| Unity.Profiling.ProfilerMarker | https://docs.unity.com/en-us/engine/6000.7/script-reference/unity/profiling/profilermarker | 200 | `marker` | yes | 2026-12-16 |
| Unity.Profiling.ProfilerMarker.Auto | https://docs.unity.com/en-us/engine/6000.7/script-reference/unity/profiling/profilermarker/auto | 200 | `Auto` | yes | 2026-12-16 |
| InputAction (Input System 6.7 API) | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputAction.html | 200 | `ReadValue` | yes | 2026-12-16 |
| InputActionReference | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputActionReference.html | 200 | `InputActionReference` | yes | 2026-12-16 |
| InputSystem.actions | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputSystem.html | 200 | `actions` | yes | 2026-12-16 |
| PlayerInput | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.PlayerInput.html | 200 | `PlayerInput` | yes | 2026-12-16 |
| PlayerInputManager | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.PlayerInputManager.html | 200 | `PlayerInputManager` | yes | 2026-12-16 |
| InputActionRebindingExtensions (PerformInteractiveRebinding, SaveBindingOverridesAsJson, GetBindingDisplayString, RemoveAllBindingOverrides) | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputActionRebindingExtensions.html | 200 | `PerformInteractiveRebinding` | yes | 2026-12-16 |
| RebindingOperation (WithCancelingThrough, OnComplete, OnCancel, Start, Cancel, Dispose) | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputActionRebindingExtensions.RebindingOperation.html | 200 | `WithCancelingThrough` | yes | 2026-12-16 |
| InputBinding.isComposite | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputBinding.html | 200 | `isComposite` | yes | 2026-12-16 |
| InputActionMap.Disable/Enable | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputActionMap.html | 200 | `Disable` | yes | 2026-12-16 |
| InputActionAsset.FindActionMap | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputActionAsset.html | 200 | `FindActionMap` | yes | 2026-12-16 |
| InputAction.CallbackContext | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/api/UnityEngine.InputSystem.InputAction.CallbackContext.html | 200 | `CallbackContext` | yes | 2026-12-16 |

## Manual pages backing behavioural claims

| Claim | Manual page | HTTP | Date |
|---|---|---|---|
| Layer Collision Matrix location (Edit > Project Settings > Physics) | https://docs.unity.com/en-us/engine/6000.7/manual/physics-section/physics-overview/collision-section/collision-detection/layer-based-collision | 200 | 2026-12-16 |
| Trigger message rules (dynamic/kinematic trigger vs any collider; static trigger vs dynamic/kinematic) | https://docs.unity.com/en-us/engine/6000.7/manual/physics-section/physics-overview/collision-section/collider-interactions/collider-types-interaction | 200 | 2026-12-16 |
| Panel Renderer: tree not ready in Awake/OnEnable; RegisterUIReloadCallback; version semantics; register in Awake | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/uielements/uie-support-for-runtime-ui/uie-render-runtime-ui/panel-renderer-component | 200 | 2026-12-16 |
| UI Document component obsolete, cannot be added to new GameObjects | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/uielements/uie-support-for-runtime-ui/uie-render-runtime-ui/uie-create-ui-document-component | 200 | 2026-12-16 |
| GameObject > UI Toolkit > Panel Renderer creates Panel Settings + theme | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/uielements/uie-support-for-runtime-ui/uie-get-started-with-runtime-ui | 200 | 2026-12-16 |
| UI Toolkit vs uGUI runtime feature table (USS transitions, data binding, custom navigation order, etc.) | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/ui-system-compare | 200 | 2026-12-16 |
| USS transitions (trigger rules; define on element not :hover) | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/uielements/uie-uss/properties/uie-transitions | 200 | 2026-12-16 |
| Focus: focusable, tabIndex (negative removes), Focus() | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/uielements/uie-events/uie-focus-order | 200 | 2026-12-16 |
| Navigation events (Move/Submit/Cancel) | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/uielements/uie-events/reference/uie-navigation-events | 200 | 2026-12-16 |
| Panel Settings scale modes incl. Scale with Screen Size | https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/uielements/uie-support-for-runtime-ui/uie-render-runtime-ui/uie-runtime-panel-settings | 200 | 2026-12-16 |
| Accessibility module: 4 platform/screen reader pairs; no automatic hierarchy | https://docs.unity.com/en-us/engine/6000.7/manual/accessibility/module-intro | 200 | 2026-12-16 |
| Screen reader getting-started (AccessibilityHierarchy/Node with UI Toolkit) | https://docs.unity.com/en-us/engine/6000.7/manual/accessibility/screen-readers-get-started | 200 | 2026-12-16 |
| Animation parameters (Float/Int/Bool/Trigger; Set* functions) | https://docs.unity.com/en-us/engine/6000.7/manual/animation-section/animation-mecanim/animation-animator-controller/animation-state-machines/animation-parameters | 200 | 2026-12-16 |
| Default state shown in brown; Set As Default | https://docs.unity.com/en-us/engine/6000.7/manual/animation-section/animation-mecanim/animation-animator-controller/animation-state-machines/class-state | 200 | 2026-12-16 |
| Blend trees 1D/2D | https://docs.unity.com/en-us/engine/6000.7/manual/animation-section/animation-mecanim/animation-animator-controller/animation-state-machines/animation-blend-trees/class-blend-tree | 200 | 2026-12-16 |
| Animation Events: any script on the GameObject, single parameter | https://docs.unity.com/en-us/engine/6000.7/manual/animation-section/animation-mecanim/animation-clips/animation-editor-guide/script-animation-window-event | 200 | 2026-12-16 |
| ScriptableObject: shared data, one copy in memory | https://docs.unity.com/en-us/engine/6000.7/manual/scripting/get-started/fundamental-unity-types/scriptable-object/class-scriptable-object | 200 | 2026-12-16 |
| ScriptableObject: players can only read; Play mode edits saved in Editor | https://docs.unity.com/en-us/engine/6000.7/manual/scripting/get-started/fundamental-unity-types/scriptable-object/save-scriptable-object-data | 200 | 2026-12-16 |
| JsonUtility: fields only, no primitives/arrays directly, prettyPrint, NonSerialized | https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/code-reload-serialization/script-serialization/json-serialization | 200 | 2026-12-16 |
| Tilemaps (palette, collider 2D + composite) | https://docs.unity.com/en-us/engine/6000.7/manual/unity2d/tilemaps/tilemaps | 200 | 2026-12-16 |
| Tile palette | https://docs.unity.com/en-us/engine/6000.7/manual/unity2d/tilemaps/create-tile-palette | 200 | 2026-12-16 |
| Tilemap Collider 2D / Composite Collider 2D | https://docs.unity.com/en-us/engine/6000.7/manual/unity2d/tilemaps/tilemap-collider-2d | 200 | 2026-12-16 |
| Increment snapping (hold Control / Command) | https://docs.unity.com/en-us/engine/6000.7/manual/working-with-scenes/scenes-manage-gameobjects/grid-snapping/snap-increments | 200 | 2026-12-16 |
| ProBuilder Shape tool, Poly Shape, stairs/arches/doors | https://docs.unity3d.com/Packages/com.unity.probuilder@6.1/manual/workflow-create.html | 200 | 2026-12-16 |
| ProBuilder URP/HDRP shader samples | https://docs.unity3d.com/Packages/com.unity.probuilder@6.1/manual/installing.html | 200 | 2026-12-16 |
| Interactive rebinding rules (disable first, composite throws, dispose, cancel, defaults incl. Escape unless button) | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/manual/rebind-action-runtime.html | 200 | 2026-12-16 |
| Save/load binding overrides as JSON (PlayerPrefs example) | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/manual/save-load-rebinds.html | 200 | 2026-12-16 |
| Restore original bindings (RemoveAllBindingOverrides) | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/manual/restore-original-bindings.html | 200 | 2026-12-16 |
| GetBindingDisplayString | https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/manual/display-bindings.html | 200 | 2026-12-16 |
| Profiler: Window > Analysis > Profiler, Ctrl/Cmd+7 | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/profiler/window-navigating | 200 | 2026-12-16 |
| CPU Usage Hierarchy GC Alloc column | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/profiler/visualizing-data/cpu/cpu/hierarchy | 200 | 2026-12-16 |
| Target-platform profiling most accurate; EditorLoop markers in Play mode | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/profiler/profiling-applications/profiling-collect-data-introduction | 200 | 2026-12-16 |
| Play mode profiling, EditorLoop markers | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/profiler/profiling-applications/profiling-play-mode | 200 | 2026-12-16 |
| Frame Debugger: Window > Analysis > Frame Debugger | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/graphics-performance-profiling/profile-rendering/frame-debugger/debug | 200 | 2026-12-16 |
| SRP Batcher compatibility (not Built-in) | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/graphics-performance-profiling/in-urp/reduce-draw-calls-urp/srpbatcher/srpbatcher | 200 | 2026-12-16 |
| Static batching limits (Mesh Renderers only) | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/graphics-performance-profiling/reduce-draw-calls/draw-call-batching/draw-call-batching | 200 | 2026-12-16 |
| GPU instancing (same mesh + material) | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/graphics-performance-profiling/reduce-draw-calls/gpuinstancing/gpuinstancing | 200 | 2026-12-16 |
| Update callback overhead; update manager pattern | https://docs.unity.com/en-us/engine/6000.7/manual/scripting/managing-update-order/events-per-frame-optimization | 200 | 2026-12-16 |
| Garbage collector behaviour | https://docs.unity.com/en-us/engine/6000.7/manual/analysis/performance-memory/managed-memory/garbage-collector | 200 | 2026-12-16 |
| Console: Collapse, Error Pause | https://docs.unity.com/en-us/engine/6000.7/manual/unity-editor/editor-windows-views-reference/console-window/console | 200 | 2026-12-16 |
| Managed debugging: code optimization Debug; not on Web | https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/environment-and-tools/debugging-and-diagnostics/managed-code-debugging | 200 | 2026-12-16 |
| Edit Mode tests: nunit.framework.dll + Editor-only platform | https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction/getting-started/edit-mode-vs-play-mode-tests | 200 | 2026-12-16 |
| Test Assembly Folder menu | https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction/getting-started/workflow-create-test-assembly | 200 | 2026-12-16 |
| Test Runner: Window > General > Test Runner | https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction/getting-started/workflow-create-test | 200 | 2026-12-16 |
| Run tests (Run All) | https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction/running-tests/workflow-run-test | 200 | 2026-12-16 |
| Build Profiles window, Hide Classic Platforms, build profile assets | https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/build-profiles | 200 | 2026-12-16 |
| Scene List per build profile; global list fallback | https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/build-profile-scene-list | 200 | 2026-12-16 |
| Create build profile / Switch Profile | https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/create-build-profile | 200 | 2026-12-16 |
| Development Build, Autoconnect Profiler, Deep Profiling, Script Debugging | https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/build-profiles-reference | 200 | 2026-12-16 |
| Web: no managed threads; Build and Run server has no caching | https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/webgl/intro/technical-overview | 200 | 2026-12-16 |

## Course links

All 8 external links in the course file return HTTP 200 (`build/course-url-status.txt`):

- 200 https://docs.unity.com/en-us/engine/6000.7/manual
- 200 https://docs.unity.com/en-us/engine/6000.7/manual/accessibility
- 200 https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/build-profiles
- 200 https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction
- 200 https://docs.unity.com/en-us/engine/6000.7/manual/scripting/managing-update-order/execution-order
- 200 https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/ui-system-compare
- 200 https://docs.unity.com/en-us/engine/6000.7/script-reference
- 200 https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/manual/index.html

Internal links: `#/course/game-design-gameplay-programming`, `#/course/godot-game-development`, `#/course/threejs-interactive-3d-web` (all three course files exist in `content/courses/`).

## Corrections made because of verification (selection)

- UI Document is obsolete in 6.7: lessons, glossary, capstone and README now use Panel Renderer.
- Rebinding: the default cancel control is Escape **unless the action expects a button** (Input System 6.7 manual); lesson and examples call `WithCancelingThrough` explicitly for button actions.
- Accessibility: stated the four supported platform/screen-reader pairs, that the hierarchy is not derived automatically, the experimental UI Toolkit "Generate Accessibility Hierarchies for Runtime Panels" setting, and that `AccessibilitySettings` is documented for Android and iOS only.
- Animator default state colour corrected to brown (Manual).
- Object pool `maxSize` wording matches the Scripting API (instances beyond the limit are not kept).
- Profiling guidance follows the Manual: target-platform development builds give the most accurate timings; Play mode Editor work appears under EditorLoop.
- Rigidbody/Find API renames (linearVelocity, linearDamping, FindAnyObjectByType) confirmed by compile errors/warnings on the old names in 6000.7.0f1.

## Not verified

- Runtime behaviour of any snippet or of the capstone inside Unity (no Play mode, no builds, no device testing).
- The JsonUtility predict output and the capstone's JSON round trip (engine-native).
- UXML/USS parsing and layout in UI Builder; USS selectors and transitions at runtime.
- Menu paths not quoted from the Manual. The course only names menu paths that were found in the 6.7 docs.
- ProBuilder steps beyond the package overview and install pages.
- Screen reader behaviour (no screen reader testing; capstone does not implement it).
- The pause-menu same-frame guard (lesson 12 and HudController): assumes the Pause action callback and UI Toolkit's NavigationCancelEvent arrive in the same frame; not observed.
