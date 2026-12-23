# Parcel Drift: reference implementation

Reference solution for the capstone of **Unity Game Development with C#** (`unity-game-development-csharp`).

Parcel Drift is an original game: you pilot a hover-courier through a greyboxed town and deliver parcels to glowing drop zones before the route timer runs out. It has three levels, rebindable controls, a HUD with captions, pause and settings menus, and best scores saved as JSON.

## Verification status (read first)

- **Edited 2026-12-23, not compiled.** `SaveService.cs`, `HudController.cs` and `LogicTests.cs` were changed to match the corrected lessons: the save is swapped in with a backup, unreadable files are kept, a failed save is reported on the results panel, and the timer text is rebuilt only when it changes. Three `SaveServiceTests` were added. No Unity editor or C# compiler was available, so these three files have not been compiled or run since the edits. The results below are for the earlier versions. Run the whole suite before you rely on them.
- **Update 2026-12-17, run in Unity 6.7.** The scripts and the Edit Mode tests were copied into a throwaway project (packages: `../../tools/unity-test-manifest.json`) and run with `Unity -batchmode -nographics -runTests -testPlatform EditMode`. Unity compiled everything with zero errors and **30/30 test cases passed**, including the JSON round-trip that could not run outside Unity. Play mode, scenes, prefabs and UI were still not exercised.
- **Compile-checked, not played.** Every script in `Assets/Scripts` was compiled with the C# compiler bundled with Unity 6000.7.0f1, against the editor's own engine assemblies plus the Input System 6.7.0 assembly (language version C# 9, as Unity uses). The EditMode tests in `Assets/Tests/EditMode` were compiled against those scripts and NUnit from the editor's built-in `com.unity.ext.nunit` package. Compilation proves that the API names and signatures exist in this Unity version; it does not prove runtime behaviour.
- **The game has not been opened or played in the Unity Editor.** The scene, prefab, animator and UI setup below was written from the Unity 6.7 documentation and has not been clicked through. Expect to adjust tuning values.
- **Tests run outside Unity.** The EditMode test assembly was also executed outside Unity with a small reflection runner (NUnit assertions, no Unity Test Runner). Result: 29 of 30 test cases passed and 1 failed. The 27 cases that never reach `JsonUtility` (including the null and empty-string inputs) passed genuinely. `JsonUtility` needs the native engine, so the JSON tests could not run there: the round-trip test failed with an engine-call error, and the malformed-input and future-version tests passed only because the defensive `catch` absorbed that error. Run the whole suite in the Test Runner window to check the JSON behaviour.
- The UXML and USS files were written by hand and were not validated by UI Builder.

## Versions

| Item | Version |
|---|---|
| Unity Editor | 6.7 LTS, 6000.7.0f1 |
| Input System | 6.7.0 (`com.unity.inputsystem`) |
| UI | UI Toolkit (built in), runtime **Panel Renderer** component (the UI Document component is obsolete in 6.7 and cannot be added to new GameObjects) |
| Test Framework | `com.unity.test-framework` 1.9.0 (built in) |
| Optional | ProBuilder 6.x for greyboxing; plain cubes work too |

## Folder layout

```text
Assets/
  Scripts/
    ParcelDrift.asmdef        runtime assembly, references Unity.InputSystem
    Logic/                    plain C#: DeliveryTimer, ScoreCalculator, SaveData + SaveSerializer, GameStateMachine, GameSettings
    Core/                     GameFlow (bootstrap + additive scene loading), SettingsStore (PlayerPrefs JSON)
    Data/                     LevelData and LevelCatalog ScriptableObjects
    Events/                   VoidEventChannel and StringEventChannel ScriptableObjects
    Gameplay/                 HoverCourier, DropZone, LevelSession, DeliveryPopup, DeliveryPopupPool
    Input/                    RebindRow, RebindEntry, BindingOverridesStore (namespace ParcelDrift.Controls)
    Save/                     SaveService (JSON file and backup in Application.persistentDataPath)
    UI/                       HudController, MainMenuController, SettingsPanel, UiScaling
  Tests/EditMode/             ParcelDrift.Tests.EditMode.asmdef + LogicTests.cs
  UI/                         Hud.uxml, Menus.uxml, SettingsPanel.uxml, Theme.uss
```

## Setup in Unity 6.7

### 1. Project

1. In Unity Hub, create a project with Editor **6000.7.0f1** using the **Universal 3D** template.
2. Copy this folder's `Assets/Scripts`, `Assets/Tests` and `Assets/UI` into the project's `Assets` folder.
3. Confirm the Input System package is installed (Package Manager, In Project) and that **Edit > Project Settings > Player > Active Input Handling** is set to the Input System package. Accept the editor restart if asked.
4. Optional: install **ProBuilder** from the Package Manager for greyboxing.

### 2. Input actions (project-wide)

Open **Edit > Project Settings > Input System Package**. If no project-wide actions asset exists, create the default one. Then, in the actions editor:

1. In the **Player** map, keep **Move** (Value, Vector2; WASD composite and gamepad left stick) and **Sprint** (Button). Sprint is used as the courier's boost.
2. Add a **Pause** action to the Player map: Button, bindings `<Keyboard>/escape` and `<Gamepad>/start`.
3. Leave the **UI** map as it is. UI Toolkit receives navigation (arrow keys, D-pad, stick, Enter, Escape) through its default event system, so do not add an EventSystem GameObject unless you also use uGUI.

Rebind rows are configured per binding in the Inspector (`RebindEntry`: label, action reference, binding index). In an action's binding list, a composite (such as the WASD 2D Vector on Move) is one entry and its parts (Up, Down, Left, Right) are the entries straight after it. Count the indices from 0 in the actions editor, and point each Move row at a part: `PerformInteractiveRebinding` throws if you pass the composite's own index.

### 3. Layers and collisions

1. **Edit > Project Settings > Tags and Layers**: add layers `Courier`, `Ground`, `Buildings`, `DropZones`.
2. **Edit > Project Settings > Physics**, Layer Collision Matrix: `Courier` collides with `Ground`, `Buildings` and `DropZones`. Untick `DropZones` against `Ground`, `Buildings` and `DropZones` (zones only need to detect the courier).

### 4. Prefabs

**Courier.prefab**

1. Create an empty GameObject `Courier` on layer `Courier`. Add a **Rigidbody** (Mass 1, Linear Damping 1.5, Angular Damping 4, Use Gravity on, Collision Detection Continuous Dynamic) and a **Capsule Collider** rotated to lie along Z, or a Box Collider about 1 x 0.6 x 1.6.
2. Add a child `Body` (a scaled cube or ProBuilder shape) with no collider of its own.
3. Add **HoverCourier**. Assign Move Action = `Player/Move`, Boost Action = `Player/Sprint`, Ground Mask = `Ground` + `Buildings` rooftops if you want rooftop hovering. Start with Hover Height 1.2, Spring Strength 45, Spring Damping 7.
4. Animator (optional but required for full marks): create `Courier.controller` with a **Float** parameter `Speed` and a **Trigger** `Bump`. Base layer: a 1D blend tree on `Speed` blending a `Hover-Idle` clip (gentle bob of `Body`) and a `Hover-Cruise` clip (tilted body, faster bob). Add an `Any State -> Bump` transition on the `Bump` trigger (a short shake clip) with Has Exit Time on for the return to the blend tree. Assign the Animator to HoverCourier's Animator field.

**DropZone.prefab**

1. A cylinder or flattened box on layer `DropZones` with a **Box Collider**, **Is Trigger** on (the `Reset` method also sets this when the component is added).
2. Add **DropZone**. Set Label (A, B, C...). Add two child icons: `OpenIcon` (a diamond made from a rotated cube) and `DoneIcon` (a tick made from two thin cubes). Assign them.
3. Animator: `DropZone.controller` with Trigger `Delivered`. States `Waiting` (pulsing emissive glow loop) and `Done` (static, dimmed). Transition `Waiting -> Done` on `Delivered`, no exit time.

**DeliveryPopup.prefab**: a small bright quad or cube with **DeliveryPopup**. **PopupPool**: an empty GameObject with **DeliveryPopupPool**, Prefab = DeliveryPopup.

**LevelHUD.prefab**: create it with **GameObject > UI Toolkit > Panel Renderer**. The first time, this also creates a `UI Toolkit` folder with a Panel Settings asset and a default runtime theme; reuse that Panel Settings asset everywhere (set its Scale Mode to "Scale With Screen Size"). Set the Panel Renderer's Source Asset to `Hud.uxml`, then add **HudController**. HudController queries its elements in the Panel Renderer's UI reload callback, because Unity 6.7 does not build the visual tree until after Awake/OnEnable. Assign Pause Action = `Player/Pause` and the Announcements channel. Add rebind entries for Move parts, Sprint and Pause.

### 5. ScriptableObject assets

1. **Create > Parcel Drift > Events > String Event Channel**: `Announcements`.
2. **Create > Parcel Drift > Level Data**: three assets.

| Asset | Level Id | Display name | Scene | Base time | Parcels | Bonus s | Stars (1/2/3) |
|---|---|---|---|---|---|---|---|
| L1_MarketLoop | level-1 | Market Loop | Level1 | 90 | 3 | 6 | 300 / 600 / 900 |
| L2_CanalSteps | level-2 | Canal Steps | Level2 | 100 | 4 | 5 | 400 / 750 / 1100 |
| L3_HillRush | level-3 | Hill Rush | Level3 | 110 | 5 | 4 | 500 / 900 / 1300 |

3. **Create > Parcel Drift > Level Catalog**: `LevelCatalog`, with the three levels in order.

### 6. Scenes

Create five scenes in `Assets/Scenes`:

1. **Bootstrap**: one GameObject `GameFlow` with **GameFlow** (Catalog = LevelCatalog, Menu Scene = `MainMenu`), plus the Directional Light. Nothing else; it stays loaded for the whole session.
2. **MainMenu**: a Camera and a **Panel Renderer** GameObject (Source Asset `Menus.uxml`, the same Panel Settings) with **MainMenuController** (rebind entries as for the HUD).
3. **Level1**, **Level2**, **Level3**: each contains a Camera that follows the courier (a simple follow script or a Cinemachine camera), the greybox town, one Courier, drop zones, a PopupPool, the LevelHUD, and a GameObject `Session` with **LevelSession** (assign Level, Courier, Drop Zones, Popups, Announcements).

Greybox guidance (from Module 5): build streets from scaled cubes or ProBuilder shapes on the `Ground` layer and buildings on `Buildings`. Level 1 is a single loop that teaches steering with wide streets and all zones in sight. Level 2 adds a canal bridge and a raised walkway (hover height matters). Level 3 adds slopes and narrow alleys and puts the last zone at the far end, so boosting is worth the bump risk. Make every zone visible from at least one street corner.

### 7. Build Profile

Open **File > Build Profiles**. In the Scene List, add the scenes in this order: Bootstrap (index 0), MainMenu, Level1, Level2, Level3. Create a **Windows/Mac/Linux** profile for desktop and, optionally, a **Web** profile. Press Play with **Bootstrap** open, or build.

A level scene can also be played on its own: LevelSession and HudController work without GameFlow, but pause and scene changes are disabled because `GameFlow.Instance` is null.

### 8. Tests

The test assembly (`ParcelDrift.Tests.EditMode.asmdef`) targets the Editor platform only and references NUnit, as Edit mode tests require. Open the **Test Runner** window, choose **EditMode**, and run all. Expected: 33 test cases pass (25 test methods, some with several `[TestCase]` rows).

## Accessibility features to check

- Every action can be rebound for keyboard and gamepad; rebinds persist via `SaveBindingOverridesAsJson`.
- Text size (font-size on the root, inherited by labels), captions for all announcements, reduced motion (no rising popups, no timer pulse), shape cues on drop zones, and three time-limit settings (Relaxed, Standard, Rush).
- Low time is shown with colour, the word LOW and (unless reduced motion is on) a pulse, never by colour alone.
- Menus are fully usable with keyboard or gamepad; focus is placed on the first button whenever a panel opens.
- Screen reader support: not implemented. Unity 6.7's Accessibility module supports screen readers on Android, iOS, Windows and macOS, but it requires building an `AccessibilityHierarchy` by hand. It is listed as a stretch goal.

## Known limitations

- **Pause menu and Escape.** Escape is bound to both the Pause action and the UI map's Cancel. HudController ignores a second pause change in the same frame so one press does not close and immediately reopen the menu. This assumes both events arrive in the same frame; it was not observed in Play mode. If you see the menu flicker, bind Pause and Cancel to different keys.
- Camera follow is not included; use Cinemachine or a short LateUpdate follow script.
- No audio clips ship with the project. Generate your own short sounds or use CC0 sources.
- On the Web platform, `Application.persistentDataPath` is backed by the browser's IndexedDB; test saving in the browsers you target.
