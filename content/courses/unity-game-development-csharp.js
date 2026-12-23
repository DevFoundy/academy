export default {
  id: "unity-game-development-csharp",
  version: 1,
  status: "published",
  title: "Unity Game Development with C#",
  subtitle: "Build, tune and ship a complete 3D game in Unity 6.7 LTS",
  summary: "Learn Unity the way working teams use it: components and prefabs, the MonoBehaviour lifecycle, the Input System, physics, scenes, ScriptableObjects, Animator, UI Toolkit, accessibility, profiling, testing and builds, ending with an original 3D delivery game you build yourself.",
  description: `This course teaches you to build games in **Unity 6.7 LTS (editor 6000.7.0f1)** with C#. It is pinned to that version and to the packages it ships with: **Input System 6.7.0**, **UI Toolkit** (built in) and **uGUI 2.7.0**. Unity renamed several APIs in the Unity 6 cycle, for example \`Rigidbody.velocity\` became \`linearVelocity\` and \`FindObjectOfType\` gave way to \`FindAnyObjectByType\`, so tutorials written for older versions often teach names that now produce warnings or errors. Every API in this course was checked against the official Unity 6000.7 Manual, Scripting API and Input System 6.7 documentation, and the C# examples were first compiled against the real 6000.7.0f1 engine assemblies. Several were corrected in December 2026; those versions were checked against the documentation but not compiled again. Even a clean compile cannot prove how a scene behaves at runtime, so each lesson tells you what to watch for when you press Play.

You will work through six modules: Unity foundations (the editor, GameObjects, prefabs, the MonoBehaviour lifecycle and C#); the Input System and physics; scenes, ScriptableObjects and saving; animation and UI; level design and accessibility; and finally performance, debugging, testing and builds. Each lesson has a worked example built around an original game idea, a common-mistakes section, a short task to do in Unity with a result you can see, an exercise on this page (ordering, matching, classifying, predicting or reflecting, because the Academy cannot run C# in the browser) and a short knowledge check.

Game design theory, such as why fixed timesteps matter, how to structure a state machine, or how to pace a level, belongs to the companion course [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This course recaps those ideas in a sentence or two and focuses on how to do them in Unity.

The capstone is **Parcel Drift**, a small 3D game of your own: you pilot a hover-courier through a greyboxed town, delivering parcels to glowing drop zones before the route timer runs out. It uses everything in the course, from rebindable controls and Rigidbody movement to additive scene loading, ScriptableObject level data, a UI Toolkit HUD, accessibility options and JSON save files.`,
  school: "creative",
  track: "Game Development",
  level: "intermediate",
  audience: "Programmers who are comfortable with variables, functions, loops and classes in any language and want to build complete games in Unity with C#.",
  updated: "2026-12",
  tags: [
    "unity",
    "unity 6",
    "c#",
    "game development",
    "input system",
    "physics",
    "rigidbody",
    "prefabs",
    "scriptableobject",
    "ui toolkit",
    "animator",
    "accessibility",
    "profiler",
    "unity test framework",
    "build profiles",
  ],
  skills: [
    "Assemble scenes from GameObjects, components, prefabs and prefab variants in the Unity editor",
    "Write MonoBehaviour scripts that respect the Unity lifecycle, frame time and physics time",
    "Handle player input with the Input System, including interactive rebinding saved between sessions",
    "Build Rigidbody-based movement with colliders, triggers, layers and raycasts",
    "Structure a game with additive scenes, ScriptableObject data, C# events and JSON save files",
    "Create Animator-driven feedback and keyboard- and gamepad-friendly UI Toolkit menus",
    "Add accessibility options such as text scaling, captions, reduced motion and difficulty settings",
    "Profile, debug, test and build a Unity game for desktop and the web",
  ],
  objectives: [
    "Explain how GameObjects, components, prefabs and prefab variants fit together, and organise a project around them",
    "Choose the right MonoBehaviour event function for initialisation, per-frame logic, physics and clean-up",
    "Read player input through Input Actions and let players rebind controls at runtime",
    "Move objects with Rigidbody physics and detect contacts with collisions, triggers, layers and raycasts",
    "Load scenes additively from a bootstrap scene and keep game data in ScriptableObjects and JSON saves",
    "Drive animation from gameplay with Animator parameters, blend trees and animation events",
    "Build a HUD, pause menu and settings menu with UI Toolkit that work with keyboard and gamepad",
    "Measure performance with the Profiler, reduce allocations with object pooling, test logic with EditMode tests and produce builds with Build Profiles",
  ],
  prerequisites: {
    courses: ["programming-fundamentals"],
    knowledge: [
      "Comfortable with variables, functions, loops, and classes and objects in any programming language",
      "Can install desktop software and find files on your computer",
      "Unity 6.7 LTS (6000.7.0f1) installed through Unity Hub, with a code editor such as Visual Studio, Rider or VS Code",
    ],
  },
  resources: [
    {
      title: "Unity 6.7 User Manual",
      url: "https://docs.unity.com/en-us/engine/6000.7/manual",
      note: "Official manual for the pinned editor version (6000.7)",
    },
    {
      title: "Unity 6.7 Scripting API",
      url: "https://docs.unity.com/en-us/engine/6000.7/script-reference",
      note: "Every class, method and property used in this course",
    },
    {
      title: "Input System 6.7 manual",
      url: "https://docs.unity3d.com/Packages/com.unity.inputsystem@6.7/manual/index.html",
      note: "Actions, bindings, PlayerInput and runtime rebinding",
    },
    {
      title: "Event function execution order",
      url: "https://docs.unity.com/en-us/engine/6000.7/manual/scripting/managing-update-order/execution-order",
      note: "Where Awake, Start, Update, FixedUpdate and LateUpdate run in a frame",
    },
    {
      title: "Comparison of UI systems in Unity",
      url: "https://docs.unity.com/en-us/engine/6000.7/manual/uitoolkits/ui-system-compare",
      note: "UI Toolkit and uGUI feature by feature for Unity 6.7",
    },
    {
      title: "Accessibility in Unity",
      url: "https://docs.unity.com/en-us/engine/6000.7/manual/accessibility",
      note: "The Accessibility module and screen reader support",
    },
    {
      title: "Build Profiles",
      url: "https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/build-profiles",
      note: "Unity 6's replacement for the Build Settings window",
    },
    {
      title: "Unity Test Framework introduction",
      url: "https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction",
      note: "Edit mode and Play mode tests",
    },
  ],
  glossary: [
    {
      term: "GameObject",
      definition: "The basic object in a Unity scene. On its own it only has a Transform; components give it behaviour.",
    },
    {
      term: "Component",
      definition: "A piece of behaviour or data attached to a GameObject, such as a Rigidbody, a Collider or one of your scripts.",
    },
    {
      term: "MonoBehaviour",
      definition: "The base class for script components. Unity calls its event functions, such as Awake and Update, at defined times.",
    },
    {
      term: "Prefab",
      definition: "A reusable GameObject asset. Instances in scenes stay linked to it and receive its changes.",
    },
    {
      term: "Prefab variant",
      definition: "A prefab that inherits from another prefab and stores only its differences (overrides).",
    },
    {
      term: "Inspector",
      definition: "The editor window that shows and edits the serialized fields of the selected object's components.",
    },
    {
      term: "Serialization",
      definition: "Unity saving field values to scene and asset files, which is how Inspector values persist.",
    },
    {
      term: "Frame",
      definition: "One pass of Update, rendering and related work. Its duration varies and is reported by Time.deltaTime.",
    },
    {
      term: "Fixed timestep",
      definition: "The constant interval at which physics and FixedUpdate run, set by Time.fixedDeltaTime.",
    },
    {
      term: "Domain reload",
      definition: "The Editor reloading all C# code, which resets static fields. Unity 6.7 does not do it on entering Play mode by default.",
    },
    {
      term: "Input Action",
      definition: "A named, device-independent input such as Move or Jump, with bindings to keys, buttons or sticks.",
    },
    {
      term: "Action map",
      definition: "A named group of Input Actions, such as Player or UI, enabled and disabled together.",
    },
    {
      term: "Binding override",
      definition: "A runtime replacement for a binding's control path, created by rebinding and savable as JSON.",
    },
    {
      term: "Rigidbody",
      definition: "The component that puts a GameObject under control of the physics engine.",
    },
    {
      term: "Trigger",
      definition: "A collider with Is Trigger enabled. It reports overlaps through OnTrigger messages instead of blocking movement.",
    },
    {
      term: "Layer Collision Matrix",
      definition: "The Physics project setting that decides which layers can collide with each other.",
    },
    {
      term: "ScriptableObject",
      definition: "A data container stored as an asset rather than attached to a GameObject.",
    },
    {
      term: "Additive loading",
      definition: "Loading a scene alongside the scenes already open instead of replacing them.",
    },
    {
      term: "Animator Controller",
      definition: "An asset holding animation states, transitions and parameters that an Animator component plays.",
    },
    {
      term: "Blend tree",
      definition: "An Animator state that mixes several clips according to one or more parameters.",
    },
    {
      term: "Panel Renderer",
      definition: "The Unity 6.7 component that displays a UXML document at runtime through a Panel Settings asset; it replaces the obsolete UI Document component.",
    },
    {
      term: "Garbage collection (GC)",
      definition: "Automatic freeing of unused managed memory. Frequent allocations make it run more often and can cause frame spikes.",
    },
    {
      term: "Object pool",
      definition: "A set of reusable instances that are handed out and returned instead of being created and destroyed.",
    },
    {
      term: "Build Profile",
      definition: "A saved build configuration for a target platform, with its own scene list and settings, in Unity 6.",
    },
  ],
  modules: [
    {
      id: "unity-foundations",
      title: "Unity foundations: objects, lifecycle and C#",
      summary: "Assemble scenes from GameObjects, components and prefabs, learn when Unity calls your code, and use the C# features Unity scripts depend on.",
      lessons: [
        {
          id: "gameobjects-components-prefabs",
          title: "GameObjects, components, prefabs and variants",
          objectives: [
            "Describe how GameObjects, components and the Transform hierarchy combine to make objects",
            "Write a MonoBehaviour component with Inspector-tunable fields",
            "Choose between editing a prefab, overriding an instance and creating a prefab variant",
          ],
          body: `Unity has a small number of core ideas, and almost everything else is built from them. If you understand GameObjects, components and prefabs, the editor stops looking like a wall of panels and starts looking like a tool for assembling objects from parts.

## Install Unity 6.7 and check it

You build everything in this course in the Unity Editor on your own computer. This page cannot run Unity scripts, so treat its code as something to type into a project.

1. **Install Unity Hub.** Follow [Unity's Hub installation guide](https://docs.unity.com/en-us/hub/install-hub), which has one page for Windows and macOS and another for Linux. Unity may ask you to sign in or create a free account before the download.
2. **Sign in.** Open the Hub and sign in with a Unity account. You need an active licence to create projects, and Unity Personal is free for people who meet its terms.
3. **Install the Editor.** In the Hub, open **Installs**, choose **Install Editor** and pick a version whose number starts with **6000.7**, which is Unity 6.7 LTS. Add the Web build module here if you plan to publish to a browser. You can also add it later.
4. **Install a code editor** that supports Unity, such as Visual Studio on Windows, or Visual Studio Code or Rider on any system. Select it in the Unity Editor under **Edit > Preferences > External Tools** (**Unity > Settings > External Tools** on macOS).
5. **Create a project.** In the Hub, open **Projects**, choose **New project**, select the 6000.7 Editor and pick a 3D template from the Core category.

**Check that it worked.** The Hub lists your project with a version that starts with 6000.7. Open the project, then open **Window > Package Management > Package Manager** and confirm that Input System is among the packages in the project. If it is missing, install it from the Unity Registry. Finally, press **Play**: the empty scene should run without red errors in the Console.

## The editor in five windows

When you open a project in Unity 6.7 you mostly work in five places:

- **Hierarchy**: every GameObject in the open scenes, shown as a tree. Dragging one object onto another makes it a child.
- **Scene view**: where you place and arrange objects. **Game view** shows what the camera sees when you press Play.
- **Inspector**: the components on the selected object and their settings.
- **Project window**: the files in your \`Assets\` folder, such as scripts, materials, scenes and prefabs.
- **Console**: messages, warnings and errors from Unity and from your own \`Debug.Log\` calls.

One rule saves beginners a lot of grief: **changes you make in Play mode are thrown away when you stop**. Tune values in Play mode to find what feels right, then write the numbers down and enter them again after you stop, or copy the component's values from its context menu.

## GameObjects are empty containers

A **GameObject** on its own does almost nothing. Every GameObject has a **Transform** component (position, rotation and scale, relative to its parent), and that is all. A cube you create from the menu is a GameObject plus a Mesh Filter (which mesh), a Mesh Renderer (how to draw it) and a Box Collider (its physical shape).

This is **composition**: you build behaviour by adding components rather than by writing one large class that inherits from another. A drop zone in a delivery game might be a cylinder mesh, a trigger collider, an Animator for its glow and a script that reacts when the courier arrives. None of those parts know about the others unless a script asks for them.

Your own scripts become components when they inherit from \`MonoBehaviour\`. Fields marked \`[SerializeField]\` (or public fields) appear in the Inspector, so a designer can tune them without touching code.

\`\`\`csharp
using UnityEngine;

// Spins and bobs a marker so players can spot it from a distance.
public class BeaconMarker : MonoBehaviour
{
    [SerializeField] float degreesPerSecond = 90f;
    [SerializeField] float bobHeight = 0.25f;
    [SerializeField] float bobSpeed = 2f;

    Vector3 startPosition;

    void Awake()
    {
        startPosition = transform.localPosition;
    }

    void Update()
    {
        transform.Rotate(0f, degreesPerSecond * Time.deltaTime, 0f);
        float offset = Mathf.Sin(Time.time * bobSpeed) * bobHeight;
        transform.localPosition = startPosition + Vector3.up * offset;
    }
}
\`\`\`

Put each MonoBehaviour in its own file and give the file the same name as the class, here \`BeaconMarker.cs\`. Unity can often still find a single component in a file with another name. When a file holds several classes, though, it uses the one whose name matches the file and warns if none does. Some listings in this course show two components together to save space, and a note tells you to split them. \`transform\` is a shortcut to this object's own Transform. To reach a different component on the same object you call \`GetComponent<T>()\`, ideally once in \`Awake\`, and keep the result in a field.

## Prefabs: one definition, many instances

When you drag a configured GameObject from the Hierarchy into the Project window, Unity saves it as a **prefab** asset. Objects you place from that prefab are **instances**. Edit the prefab (double-click it to open Prefab Mode) and every instance in every scene updates.

An instance can differ from its prefab. If you change a value on one instance, that value becomes an **override**, shown in bold in the Inspector with a blue bar in the margin. Overrides are useful for one-off tweaks, such as one beacon that spins faster. The **Overrides** dropdown at the top of the Inspector lets you apply an instance's changes back to the prefab or revert them.

## Prefab variants: families of objects

A **prefab variant** is a prefab that inherits from another prefab and stores only what is different. Unity's Manual describes variants as the tool for "predefined variations" of a prefab. Edit the base, and variants pick up the change unless they override that particular property.

:::example Worked example: a family of street lamps
You are greyboxing a harbour town for a hover-courier game. Every street needs lamps, and they come in three kinds.

1. Build \`StreetLamp\`: a thin cylinder pole, a sphere bulb with an emissive material, a Capsule Collider on the pole and the \`BeaconMarker\` script disabled. Drag it into \`Assets/Prefabs\` to make the base prefab.
2. Right-click \`StreetLamp\` in the Project window and choose **Create > Prefab Variant**. Name it \`StreetLamp_Broken\`. In the variant, change the bulb material to a dark one and rotate the pole 12 degrees. Those two changes are the only data the variant stores.
3. Create a second variant, \`StreetLamp_DropZoneMarker\`, which enables \`BeaconMarker\` and sets \`degreesPerSecond\` to 45.
4. Later you decide every pole should be 20% taller. You change the pole's scale **once**, in the base prefab. All three kinds update, in every scene, because none of them overrides the pole's scale.

Had you duplicated the lamp three times instead, the height change would have meant finding and editing every copy by hand.
:::

Prefabs can also contain other prefabs (**nested prefabs**). A \`HarbourBlock\` prefab might contain three building prefabs and two lamp instances. Changing the lamp prefab updates the lamps inside every block.

## Organising a project

Keep a predictable folder structure from the first day, for example \`Assets/Scripts\`, \`Assets/Prefabs\`, \`Assets/Scenes\`, \`Assets/Materials\` and \`Assets/Data\`. Name prefabs as nouns (\`DropZone\`, \`StreetLamp_Broken\`) and keep one MonoBehaviour per file. Unity does not require this structure, but a teammate (or you in two months) will find things faster.

:::tip Try it in Unity
Make a prefab with \`BeaconMarker\` on it and place three instances. On one instance, set \`degreesPerSecond\` to 300. Then open the prefab and change its value to 45.

**Pass:** two beacons slow down, the third keeps spinning at 300, and its value is bold in the Inspector.
:::

## Common mistakes

- **Tuning in Play mode and losing the values.** Everything changed during Play mode reverts. Note your values or copy the component before you stop.
- **Editing an instance when you meant the prefab.** If a change should apply everywhere, open the prefab in Prefab Mode or apply the override. Bold values in the Inspector are a warning sign that one instance has drifted.
- **Duplicating instead of creating a variant.** Copies share nothing, so every later fix has to be made several times. If two objects are "the same thing with a twist", make a variant.
- **A script that will not attach.** The script has a compile error, or the file holds several classes and none has the same name as the file. Unity cannot add a component from a script that does not compile, so check the Console first.
- **Calling \`GetComponent\` every frame.** It works, but it repeats a lookup you could do once. Cache the reference in \`Awake\`.`,
          keyTerms: [
            {
              term: "Composition",
              definition: "Building an object's behaviour by combining components rather than through a deep class hierarchy.",
            },
            {
              term: "Override",
              definition: "A value on a prefab instance (or variant) that differs from the prefab it comes from.",
            },
            {
              term: "Prefab Mode",
              definition: "The editing mode opened by double-clicking a prefab, where changes are saved to the prefab asset.",
            },
            {
              term: "Nested prefab",
              definition: "A prefab instance placed inside another prefab, which stays linked to its own asset.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Prefab, variant or override?",
            prompt: "You are building the harbour town from the worked example. For each change, decide where it belongs.",
            categories: ["Edit the base prefab", "Create a prefab variant", "Override one instance"],
            items: [
              {
                text: "Every street lamp in the game should be 20% taller",
                category: "Edit the base prefab",
              },
              {
                text: "All drop zones need a larger trigger collider after playtesting",
                category: "Edit the base prefab",
              },
              {
                text: "A 'broken lamp' kind with a dark bulb and a tilted pole, used on several streets",
                category: "Create a prefab variant",
              },
              {
                text: "An 'express' drop zone that spins faster and glows purple, used in two levels",
                category: "Create a prefab variant",
              },
              {
                text: "One lamp beside the ferry ramp is nudged sideways to clear a wall",
                category: "Override one instance",
              },
              {
                text: "The single lamp on the tutorial street is brighter to draw the player's eye",
                category: "Override one instance",
              },
            ],
            explain: "Changes that every copy should receive belong in the base prefab. A recurring kind of object with a consistent set of differences is a variant, because the variant stores only those differences and still inherits later base changes. A one-off tweak to a single placed object is an instance override.",
          },
          check: [
            {
              type: "single",
              prompt: "You change the bulb colour on one street lamp in the scene. In the Inspector the value turns bold and a blue line appears beside it. What does this tell you?",
              options: [
                "The lamp was unpacked and is no longer linked to its prefab at all",
                "The prefab asset was updated and every lamp in every scene now uses this colour",
                "Only this lamp changes; it now overrides the prefab",
                "The value is temporary and will be reset when you enter Play mode",
              ],
              answer: 2,
              feedback: [
                "An unpacked object loses the prefab link entirely and shows no override markers.",
                "The prefab asset only changes if you open it in Prefab Mode or apply the override.",
                "Correct: bold text and a blue line mark an instance override.",
                "Edit-mode changes persist. Only changes made during Play mode are reverted.",
              ],
              explain: "Unity marks overridden properties on prefab instances in bold with a blue line in the Inspector margin. The prefab and its other instances are unchanged until you apply the override.",
            },
            {
              type: "scenario",
              scenario: "You drag `BeaconMarker.cs` onto a cube to add its spinning component, but Unity warns about the script. The file contains two MonoBehaviours, `BeaconSpinner` and `BeaconBlinker`, and the Console shows no compile errors.",
              prompt: "What is the most likely fix?",
              options: [
                "Rename the class or the file so the two names match",
                "Change MonoBehaviour to ScriptableObject in the class line",
                "Add a public constructor that Unity can call",
                "Mark the class with [Serializable] so it can be saved",
              ],
              answer: 0,
              feedback: [
                "Correct: with several classes in one file, Unity looks for the one that shares the file name.",
                "A ScriptableObject cannot be added to a GameObject at all.",
                "Unity creates components itself; MonoBehaviours should not rely on constructors.",
                "[Serializable] is for plain classes stored inside fields, not for components.",
              ],
              explain: "When a file holds several classes, Unity picks the one named after the file and warns if there is none. Matching the names fixes it, and one component per file avoids the problem.",
            },
            {
              type: "fill",
              prompt: "To show a private field in the Inspector without making it public, put the ____ attribute above it.",
              accept: ["[SerializeField]", "SerializeField"],
              explain: "`[SerializeField]` tells Unity to serialize a private field, so it is saved with the scene and shown in the Inspector while staying private to other scripts.",
            },
          ],
          takeaways: [
            "A GameObject is a container with a Transform; components such as colliders, renderers and your scripts give it behaviour.",
            "Prefabs let you define an object once and place it many times; edit the prefab to change every instance.",
            "Use a prefab variant for a recurring kind of object and an instance override for a one-off change.",
            "Changes made in Play mode are discarded when you stop.",
          ],
        },
        {
          id: "monobehaviour-lifecycle",
          title: "The MonoBehaviour lifecycle and time",
          objectives: [
            "Place initialisation, per-frame, physics and clean-up code in the correct event functions",
            "Make movement frame-rate independent with Time.deltaTime",
            "Explain how FixedUpdate, Time.fixedDeltaTime and Time.timeScale interact",
          ],
          body: `You never write a \`main\` function or a game loop in Unity. Unity owns the loop and calls methods on your scripts at defined moments. These methods are called **event functions**, and choosing the right one is most of what "writing a MonoBehaviour" means. Attach the scripts to objects in your own Unity project and watch the Console, since this page cannot run them.

The theory of game loops, and why physics prefers a fixed timestep, is covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Here we focus on what Unity actually calls, in what order, and what you should put in each.

## Initialisation: Awake, OnEnable, Start

- **\`Awake\`** runs once per script instance, when its GameObject is first active in the scene (at scene load, or the first time an inactive object is activated). Use it to set up the object itself: cache \`GetComponent\` results, create internal objects, read serialized settings.
- **\`OnEnable\`** runs every time the component becomes enabled and its GameObject is active. On entering Play mode it runs after \`Awake\` and before \`Start\`. Use it to **subscribe** to events and to enable Input Actions.
- **\`Start\`** runs once, before the script's first frame update, and only if the component is enabled. Unity's Scripting API guarantees that \`Start\` is not called on any object until \`Awake\` has been called on every object in the scene. That makes \`Start\` the safe place to talk to *other* objects, because they have all finished their own \`Awake\`.

A reliable rule: **in \`Awake\`, touch only yourself; in \`Start\`, you may touch others.**

## Every frame: Update and LateUpdate

**\`Update\`** runs once per rendered frame. Read input, run timers and move non-physics objects here. **\`LateUpdate\`** runs after every object's \`Update\` has finished, which is why the Scripting API recommends it for a follow camera: the target has already moved this frame. The capstone needs a camera like this one:

\`\`\`csharp
using UnityEngine;

// On an empty CameraRig object, not a child of the courier. Make the Camera a child of the rig.
public class FollowCamera : MonoBehaviour
{
    [SerializeField] Transform target;
    [SerializeField] Vector3 offset = new Vector3(0f, 4f, -8f);
    [SerializeField] float followSpeed = 8f;

    void LateUpdate()
    {
        // Turn the offset with the target's heading, so the camera stays behind it.
        Vector3 wanted = target.position + Quaternion.Euler(0f, target.eulerAngles.y, 0f) * offset;
        float blend = 1f - Mathf.Exp(-followSpeed * Time.deltaTime);
        transform.position = Vector3.Lerp(transform.position, wanted, blend);
        transform.LookAt(target);
    }
}
\`\`\`

Frames are not equally long. A frame can take 7 ms on a fast machine and 30 ms on a slow one. **\`Time.deltaTime\`** is the duration of the last frame in seconds. Multiply any per-second rate by it so that movement is the same speed at any frame rate:

\`\`\`csharp
transform.position += Vector3.forward * speed * Time.deltaTime;
\`\`\`

Without \`Time.deltaTime\`, an object moves \`speed\` units *per frame*, so a player at 144 fps moves more than twice as fast as one at 60 fps.

## Physics time: FixedUpdate

**\`FixedUpdate\`** runs just before each physics step, at the interval in **\`Time.fixedDeltaTime\`** (0.02 seconds, 50 steps per second, by default). Because frames and physics steps are independent, \`FixedUpdate\` may run **zero, one or several times in a single frame**. Apply forces and change Rigidbody velocities here, so the physics engine receives them once per step. Inside \`FixedUpdate\`, \`Time.deltaTime\` returns \`Time.fixedDeltaTime\`, so the same multiplication pattern still works.

A one-frame event such as "jump was pressed this frame" should be **read in \`Update\` and stored**, then consumed in \`FixedUpdate\`. If you check for the press directly in \`FixedUpdate\`, a frame with no physics step can swallow it.

## Shutting down: OnDisable and OnDestroy

**\`OnDisable\`** runs when the component is disabled, when its GameObject is deactivated, when it is destroyed and when its scene unloads. It is the mirror of \`OnEnable\`: **unsubscribe** from everything you subscribed to. **\`OnDestroy\`** runs when the object is destroyed or its scene unloads, but only for objects that were active at some point. Release anything created in \`Awake\` here.

## Pausing with timeScale

**\`Time.timeScale\`** scales game time. Set it to 0 and \`Time.deltaTime\` becomes 0, \`FixedUpdate\` stops being called and coroutines waiting on \`WaitForSeconds\` stop advancing. \`Update\` still runs, so menus keep working. Use **\`Time.unscaledDeltaTime\`** for anything that must keep moving during a pause, such as a menu animation.

:::example Worked example: a harbour beacon that reports its lifecycle
A beacon on a pier pulses and logs its lifecycle so you can see the order for yourself. Add it to a cube, press Play, then untick the component, tick it again, and stop Play mode.

\`\`\`csharp
using UnityEngine;

public class HarbourBeacon : MonoBehaviour
{
    [SerializeField] float pulsesPerSecond = 1.5f;
    Renderer beaconRenderer;
    float pulseClock;

    void Awake()
    {
        beaconRenderer = GetComponent<Renderer>();
        Debug.Log($"{name}: Awake");
    }

    void OnEnable() => Debug.Log($"{name}: OnEnable");

    void Start() => Debug.Log($"{name}: Start");

    void Update()
    {
        pulseClock += Time.deltaTime * pulsesPerSecond;
        float glow = 0.5f + 0.5f * Mathf.Sin(pulseClock * Mathf.PI * 2f);
        beaconRenderer.material.color = Color.Lerp(Color.black, Color.cyan, glow);
    }

    int physicsSteps;

    void FixedUpdate()
    {
        // At the default 0.02 s step this logs about once per second, whatever the frame rate.
        physicsSteps++;
        if (physicsSteps % 50 == 0) Debug.Log($"{name}: {physicsSteps} physics steps");
    }

    void OnDisable() => Debug.Log($"{name}: OnDisable");

    void OnDestroy() => Debug.Log($"{name}: OnDestroy");
}
\`\`\`

On entering Play mode the Console shows \`Awake\`, \`OnEnable\`, \`Start\`. Unticking the component logs \`OnDisable\` and stops \`Update\`. Ticking it again logs \`OnEnable\` but **not** \`Start\` or \`Awake\`, because those run only once per instance. Stopping Play mode logs \`OnDisable\` then \`OnDestroy\`. (Reading \`.material\` creates a per-object copy of the material, which is fine for one beacon; Module 6 covers why it matters for hundreds.)
:::

:::tip Try it in Unity
Add a \`LateUpdate\` to \`HarbourBeacon\` that logs a message only the first time it runs. Press Play, untick the component for two seconds, then tick it again.

**Pass:** the new message appears once, after \`Start\`. The physics-step messages stop while the component is unticked and carry on afterwards.
:::

## Common mistakes

- **Forgetting \`Time.deltaTime\`.** Movement then depends on frame rate. Any "per second" value in \`Update\` needs it.
- **Moving Rigidbodies in \`Update\`.** Forces applied once per frame are applied an uneven number of times per physics step. Read input in \`Update\`; apply forces in \`FixedUpdate\`.
- **Reading one-frame input in \`FixedUpdate\`.** On fast machines several frames pass between physics steps and presses are lost. Latch them in \`Update\`.
- **Using another object in \`Awake\`.** Its \`Awake\` may not have run yet, so its fields can still be null. Wait until \`Start\`.
- **Subscribing in \`OnEnable\` and never unsubscribing.** A destroyed object stays referenced by the event and its handler can still run, throwing \`MissingReferenceException\`. Pair every \`+=\` in \`OnEnable\` with a \`-=\` in \`OnDisable\`.
- **Pausing with \`timeScale\` and animating the pause menu with \`deltaTime\`.** The menu freezes too. Use unscaled time for UI that runs during a pause.`,
          keyTerms: [
            {
              term: "Event function",
              definition: "A method such as Awake or Update that Unity calls on a MonoBehaviour at a defined point.",
            },
            {
              term: "Time.deltaTime",
              definition: "Seconds taken by the last frame, scaled by Time.timeScale.",
            },
            {
              term: "Time.fixedDeltaTime",
              definition: "The physics step length in seconds; 0.02 by default.",
            },
            {
              term: "Time.timeScale",
              definition: "Multiplier for game time; 0 pauses scaled time and stops FixedUpdate.",
            },
          ],
          exercise: {
            type: "order",
            title: "Order the beacon's log",
            prompt: "The HarbourBeacon from the worked example is in a scene. You press Play, wait a second, untick its component, and stop Play mode. Put its event functions in the order they first run.",
            items: [
              "Awake",
              "OnEnable",
              "Start",
              "Update (first frame)",
              "LateUpdate (first frame)",
              "OnDisable (component unticked)",
              "OnDestroy (Play mode stopped)",
            ],
            explain: "Awake and OnEnable run as the object initialises, then Start runs before its first Update. LateUpdate follows Update in each frame. Unticking the component calls OnDisable. Stopping Play mode destroys the object, which calls OnDestroy.",
          },
          check: [
            {
              type: "single",
              prompt: "Where should a script apply a continuous thrust force to a Rigidbody?",
              options: [
                "In Update, multiplied by Time.deltaTime",
                "In Start, so it is applied only once",
                "In LateUpdate, after other scripts move",
                "In FixedUpdate, once per physics step",
              ],
              answer: 3,
              feedback: [
                "Update runs per frame, so the number of force applications per physics step varies with frame rate.",
                "A force applied once gives a single push, not continuous thrust.",
                "LateUpdate is for work that must follow all Update calls, such as cameras, not physics.",
                "Correct: FixedUpdate runs right before each physics step.",
              ],
              explain: "Physics advances in fixed steps, and FixedUpdate runs just before each one. Forces applied there are applied exactly once per step regardless of frame rate.",
            },
            {
              type: "scenario",
              scenario: "Your follow camera sets its position from the courier's position in `Update`. Players report that the courier appears to judder slightly against the background.",
              prompt: "What change addresses the most likely cause?",
              options: [
                "Multiply the camera's position by Time.deltaTime",
                "Move the camera code into LateUpdate",
                "Move the camera code into FixedUpdate",
                "Increase Time.fixedDeltaTime to 0.05",
              ],
              answer: 1,
              feedback: [
                "Positions are not rates, so multiplying them by deltaTime is meaningless here.",
                "Correct: LateUpdate runs after every Update, so the target has already moved this frame.",
                "FixedUpdate can run zero or several times per frame, which makes camera motion less smooth.",
                "A longer physics step makes motion coarser, not smoother.",
              ],
              explain: "Update order between scripts is not guaranteed, so the camera may read the courier's position before or after it moves. LateUpdate runs after all Update calls, which is why the Scripting API recommends it for follow cameras.",
            },
            {
              type: "single",
              prompt: "The pause menu sets `Time.timeScale = 0`. Which statement is true while paused?",
              options: [
                "Update stops being called on every script",
                "Time.unscaledDeltaTime also becomes 0",
                "FixedUpdate is not called and Time.deltaTime is 0",
                "Coroutines using WaitForSeconds keep running",
              ],
              answer: 2,
              feedback: [
                "Update keeps running, which is how menus and input still work.",
                "Unscaled time ignores timeScale; that is what it is for.",
                "Correct: physics stops and scaled frame time is zero.",
                "WaitForSeconds uses scaled time, so those coroutines stop advancing.",
              ],
              explain: "With timeScale at 0, deltaTime is 0 and FixedUpdate is not called, but Update still runs. Use unscaled time for anything that must animate during a pause.",
            },
          ],
          takeaways: [
            "Awake sets up the object itself, Start may use other objects, and OnEnable/OnDisable pair up subscriptions.",
            "Multiply per-second rates by Time.deltaTime in Update; apply physics in FixedUpdate.",
            "FixedUpdate can run zero, one or several times per frame, so latch one-frame input in Update.",
            "Time.timeScale = 0 pauses scaled time and physics; use unscaled time for pause menus.",
          ],
        },
        {
          id: "csharp-for-unity",
          title: "C# for Unity: fields, properties, events and async",
          objectives: [
            "Expose tuning values safely with [SerializeField], attributes and properties",
            "Decouple objects with C# events and pair every subscription with an unsubscription",
            "Choose between coroutines and async Awaitable methods, and cancel async work safely",
          ],
          body: `Unity scripts are ordinary C#, but a handful of language features carry most of the weight in game code. This lesson covers the ones you will use in every project: serialized fields, properties, events, and the two ways to spread work over time, coroutines and \`async\` methods with Unity's \`Awaitable\` type. Type the examples into scripts in the Unity Editor, where the Inspector and the Console show their effect.

## Serialized fields: what the Inspector sees

Unity's serializer saves field values into scenes and prefabs. A field is serialized and shown in the Inspector if it is \`public\`, or if it is \`private\` and marked \`[SerializeField]\`. Unity serializes **fields only, not properties**, and only types it supports (numbers, strings, \`Vector3\`, references to Unity objects, enums, arrays and lists of those, and your own classes marked \`[Serializable]\`).

Prefer \`[SerializeField] private\` over \`public\`. A public field can be changed by any other script, which turns a tuning value into a global variable.

\`\`\`csharp
using UnityEngine;

public class FuelTank : MonoBehaviour
{
    [SerializeField, Range(10f, 200f)] float capacity = 100f;
    [SerializeField, Tooltip("Litres per second while boosting")] float burnRate = 12f;

    // A property with a private setter: other scripts can read it but not set it.
    public float Fuel { get; private set; }
    public float Fraction => Fuel / capacity;

    // An auto-property whose hidden backing field is serialized and shown in the Inspector.
    [field: SerializeField] public bool StartsFull { get; private set; } = true;

    void Awake() => Fuel = StartsFull ? capacity : 0f;

    public void Burn(float seconds) => Fuel = Mathf.Max(0f, Fuel - burnRate * seconds);
}
\`\`\`

\`Range\` turns the field into a slider and \`Tooltip\` adds hover help. The \`[field: SerializeField]\` form serializes a property's compiler-generated field, which is handy for read-only data. Note that the value in the Inspector **replaces** the default written in code once the component exists, so changing \`= 100f\` in the script later does not update objects already placed in scenes.

## Events: telling others without knowing them

A C# \`event\` lets an object announce that something happened without holding references to everyone who cares. Subscribers add handlers with \`+=\` and remove them with \`-=\`.

\`\`\`csharp
using System;
using UnityEngine;

public class ParcelHatch : MonoBehaviour
{
    public event Action<int> ParcelDropped;
    int dropped;

    public void Drop()
    {
        dropped++;
        ParcelDropped?.Invoke(dropped); // ?. skips the call when nobody is subscribed
    }
}

public class DropCounterLabel : MonoBehaviour
{
    [SerializeField] ParcelHatch hatch;

    void OnEnable() => hatch.ParcelDropped += Show;
    void OnDisable() => hatch.ParcelDropped -= Show;

    void Show(int count) => Debug.Log($"Parcels dropped: {count}");
}
\`\`\`

Save the two components in separate files, \`ParcelHatch.cs\` and \`DropCounterLabel.cs\`, each with the \`using\` lines it needs. The hatch knows nothing about the label, so you could add a sound player or an achievement tracker later without editing it. Unity also has **\`UnityEvent\`**, which is serialized and lets designers wire responses in the Inspector. C# events are faster to read in code and cannot be broken by someone editing a scene; UnityEvents are friendlier for designer-driven hookups. Many projects use both.

## Coroutines: work spread over frames

A **coroutine** is a method returning \`IEnumerator\` that pauses at each \`yield return\` and resumes later. Start one with \`StartCoroutine\`. It stops when you call \`StopCoroutine\`, when its GameObject is deactivated or when the object is destroyed.

\`\`\`csharp
using System.Collections;
using UnityEngine;

public class GateLight : MonoBehaviour
{
    [SerializeField] Light gateLight;

    public void Flash() => StartCoroutine(FlashRoutine());

    IEnumerator FlashRoutine()
    {
        for (int i = 0; i < 3; i++)
        {
            gateLight.enabled = true;
            yield return new WaitForSeconds(0.2f);   // scaled time: pauses when timeScale is 0
            gateLight.enabled = false;
            yield return new WaitForSeconds(0.2f);
        }
    }
}
\`\`\`

The yield instruction decides when the coroutine continues. \`yield return null\` resumes on the next frame. \`WaitForSeconds\` waits in scaled game time, so it freezes while \`Time.timeScale\` is 0, which is exactly what you want for gameplay effects. \`WaitForSecondsRealtime\` waits in real time, which suits a pause-menu animation. \`WaitForFixedUpdate\` resumes after the next physics step. Each \`new WaitForSeconds(...)\` allocates a small object, so a coroutine that runs for the whole game can create the instruction once and reuse it.

One trap is worth knowing early: disabling the *component* does not stop its coroutines, but deactivating the *GameObject* does. If a coroutine must stop when a component is switched off, call \`StopAllCoroutines()\` in \`OnDisable\`.

## async and Awaitable

Unity 6 added the **\`Awaitable\`** class so you can write the same kind of sequence with \`async\` and \`await\`. Unity's Manual recommends \`Awaitable\` over .NET \`Task\` for most game code because instances are pooled, so calling an Awaitable-returning method usually does not allocate. The cost of pooling is a rule you must remember: **never await the same Awaitable instance twice**.

:::example Worked example: a countdown that survives being destroyed
A harbour gate opens three seconds after the courier presses a button. If the scene unloads during the wait, the countdown must stop instead of touching a destroyed object.

\`\`\`csharp
using System;
using UnityEngine;

public class HarbourGate : MonoBehaviour
{
    [SerializeField] Transform gateBar;
    [SerializeField] float delaySeconds = 3f;

    public void RequestOpen() => OpenAfterDelayAsync().LogExceptionsAndForget();

    async Awaitable OpenAfterDelayAsync()
    {
        try
        {
            // destroyCancellationToken is cancelled when this MonoBehaviour is destroyed.
            await Awaitable.WaitForSecondsAsync(delaySeconds, destroyCancellationToken);
            gateBar.localRotation = Quaternion.Euler(0f, 0f, 80f);
            await Awaitable.NextFrameAsync(destroyCancellationToken);
            Debug.Log("Gate open");
        }
        catch (OperationCanceledException)
        {
            // The gate was destroyed while waiting: nothing to do.
        }
    }
}
\`\`\`

\`WaitForSecondsAsync\` throws \`OperationCanceledException\` when its token is cancelled, which is why the method catches it. \`LogExceptionsAndForget\` is Unity's way to start an Awaitable from a method that cannot await it, such as a button handler, while still logging any other exception to the Console.
:::

Which should you use? Coroutines are simple, stop automatically with their GameObject and work everywhere. \`Awaitable\` reads more naturally for long sequences, can return values (\`Awaitable<T>\`) and composes with other async APIs, but it does **not** stop when the object is disabled, so you must pass a cancellation token such as \`destroyCancellationToken\`.

## Static state survives between Play sessions

A \`static\` field belongs to the class, not to an object. In Unity 6.7 the Editor does not reload your code when you press Play, unless you change that setting. [Unity's Manual](https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/code-reload-serialization/code-reload/code-reloading-editor/domain-reloading) explains the effect: static fields keep their values, and static events keep their handlers, from one Play session to the next. A score can start at its old value, or a handler can run twice. A build starts clean, so you see the fault only in the Editor.

Mark such a field and Unity resets it each time you enter Play mode:

\`\`\`csharp
using Unity.Scripting.LifecycleManagement;
using UnityEngine;

// partial lets Unity add the generated reset code to this class.
public partial class SessionCounter : MonoBehaviour
{
    [AutoStaticsCleanup] static int runs = 0;

    void Start()
    {
        runs++;
        Debug.Log($"Runs: {runs}");
    }
}
\`\`\`

:::tip Try it in Unity
Put \`SessionCounter\` on an object and press Play twice. Then remove the \`[AutoStaticsCleanup]\` attribute and press Play twice more.

**Pass:** with the attribute, the Console shows \`Runs: 1\` every time. Without it, the second session shows \`Runs: 2\`.
:::

## Common mistakes

- **Trusting a static field to start fresh.** In the Editor it keeps its value from the last Play session. Reset it with \`[AutoStaticsCleanup]\` or your own code.
- **Making everything \`public\`.** Use \`[SerializeField] private\` for tuning values and properties for read access.
- **Expecting a property to appear in the Inspector.** Unity serializes fields. Use \`[field: SerializeField]\` on an auto-property if you want both.
- **Changing a default in code and expecting scenes to update.** Serialized values override code defaults for existing objects.
- **Subscribing without unsubscribing.** Pair \`+=\` in \`OnEnable\` with \`-=\` in \`OnDisable\`.
- **Awaiting an Awaitable twice or forgetting cancellation.** Store results, not Awaitables, and pass \`destroyCancellationToken\` to waits in MonoBehaviours.
- **Writing \`async void\` methods.** No caller can await one, so nothing knows when it finishes or can handle its failure. Return \`Awaitable\`, then either \`await\` it or start it with \`LogExceptionsAndForget\`.`,
          keyTerms: [
            {
              term: "Coroutine",
              definition: "An IEnumerator method started with StartCoroutine that pauses at each yield return.",
            },
            {
              term: "Awaitable",
              definition: "Unity's pooled awaitable type for async methods, with helpers such as NextFrameAsync and WaitForSecondsAsync.",
            },
            {
              term: "destroyCancellationToken",
              definition: "A CancellationToken on every MonoBehaviour that is cancelled when the object is destroyed.",
            },
            {
              term: "UnityEvent",
              definition: "A serialized event whose listeners can be assigned in the Inspector.",
            },
            {
              term: "Domain reload",
              definition: "The Editor reloading all C# code, which resets static fields; off by default on entering Play mode in 6.7.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict the event log",
            language: "csharp",
            code: `using System;
using UnityEngine;

public class Counter
{
    public event Action<int> Changed;
    public int Value { get; private set; }

    public void Add(int amount)
    {
        Value += amount;
        Changed?.Invoke(Value);
    }
}

public class CounterDemo : MonoBehaviour
{
    void Start()
    {
        string log = "";
        var counter = new Counter();
        counter.Add(1);
        counter.Changed += v => log += "A" + v + " ";
        counter.Add(2);
        Action<int> second = v => log += "B" + v + " ";
        counter.Changed += second;
        counter.Add(3);
        counter.Changed -= second;
        counter.Add(4);
        Debug.Log(log.Trim());
    }
}`,
            prompt: "What message does the Console show when this scene starts? Type it exactly.",
            accept: ["A3 A6 B6 A10"],
            explain: "The first Add happens before anyone subscribes, so nothing is logged and Value becomes 1. Add(2) makes Value 3 and only handler A runs. After subscribing B, Add(3) makes Value 6 and both handlers run in subscription order. After removing B, Add(4) makes Value 10 and only A runs.",
          },
          check: [
            {
              type: "single",
              prompt: "Why do Unity developers usually prefer `[SerializeField] private float speed;` to `public float speed;`?",
              options: [
                "Keeps Inspector tuning but blocks other scripts",
                "Public fields are not saved in scenes or prefabs",
                "Private serialized fields load faster at runtime",
                "Only private fields can use attributes such as Range",
              ],
              answer: 0,
              feedback: [
                "Correct: the value stays tunable in the Inspector but is not a global variable.",
                "Public fields of supported types are serialized too.",
                "Both are serialized the same way; there is no speed difference.",
                "Attributes such as Range work on public fields as well.",
              ],
              explain: "Both forms are serialized, but a public field can be written by any script. [SerializeField] private keeps the Inspector benefit and protects the value.",
            },
            {
              type: "scenario",
              scenario: "A door script awaits `Awaitable.WaitForSecondsAsync(3f)` and then rotates its hinge. Players who quit to the menu during those three seconds see a `MissingReferenceException` in the Console.",
              prompt: "Which change fixes the cause?",
              options: [
                "Wrap the rotation line in a null check on transform",
                "Replace WaitForSecondsAsync with Awaitable.NextFrameAsync",
                "Change the method from async Awaitable to async void",
                "Pass destroyCancellationToken and catch OperationCanceledException",
              ],
              answer: 3,
              feedback: [
                "That hides one symptom, but the method still runs on a destroyed object and any later lines can fail.",
                "Waiting a single frame does not stop the method continuing after the object is gone.",
                "async void changes how errors are reported, not whether the code runs after destruction.",
                "Correct: the wait is cancelled when the door is destroyed, so nothing runs afterwards.",
              ],
              explain: "Awaitable methods keep running after their MonoBehaviour is destroyed unless they are cancelled. Passing destroyCancellationToken makes the wait throw OperationCanceledException, which you catch, when the object is destroyed.",
            },
            {
              type: "code",
              language: "text",
              prompt: "Complete the line so the auto-property's backing field is serialized and shown in the Inspector.",
              code: "[____: SerializeField] public int StartingLives { get; private set; } = 3;",
              accept: ["field"],
              explain: "The `field:` target applies the attribute to the compiler-generated backing field, which Unity can serialize. Unity never serializes the property itself.",
            },
          ],
          takeaways: [
            "Unity serializes fields, not properties; use [SerializeField] private fields and read-only properties.",
            "C# events decouple senders from listeners; unsubscribe in OnDisable for every subscription made in OnEnable.",
            "Coroutines stop with their GameObject; Awaitable methods need a cancellation token such as destroyCancellationToken.",
            "Never await the same Awaitable instance twice, and start fire-and-forget work with LogExceptionsAndForget.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which event functions does Unity call at most once per script instance? Select all that apply.",
            options: ["Awake", "OnEnable", "Start", "Update", "OnDisable"],
            answers: [0, 2],
            feedback: [
              "Correct: Awake runs once in the instance's lifetime.",
              "OnEnable runs every time the component is enabled.",
              "Correct: Start runs once, before the first Update.",
              "Update runs every frame while enabled.",
              "OnDisable runs every time the component is disabled.",
            ],
            explain: "Awake and Start each run once per instance. OnEnable and OnDisable run every time the component is enabled or disabled, and Update runs every frame.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "This drifting crate moves much faster on a high-refresh-rate monitor than on a 60 Hz one. Click the line with the bug.",
            code: `using UnityEngine;

public class DriftingCrate : MonoBehaviour
{
    [SerializeField] float speed = 4f;

    void Update()
    {
        transform.position += transform.forward * speed;
    }
}`,
            answerLine: 9,
            fix: "        transform.position += transform.forward * speed * Time.deltaTime;",
            explain: "Without Time.deltaTime the crate moves `speed` units per frame, so more frames per second means more distance per second. Multiplying by deltaTime turns it into units per second.",
          },
          {
            type: "scenario",
            scenario: "Your town has a `MarketStall` prefab. Designers want a night-market version with lanterns and a darker awning, used in every evening level. Next week the base stall's counter will probably be made wider.",
            prompt: "How should you create the night-market stall?",
            options: [
              "Duplicate the MarketStall prefab and edit the copy",
              "Create a prefab variant of MarketStall and change only what differs",
              "Place stalls in the evening scenes and override each one by hand in the Inspector",
              "Unpack the stall instances and rebuild them as new prefabs",
            ],
            answer: 1,
            feedback: [
              "A duplicate shares nothing with the original, so the wider counter would have to be made twice.",
              "Correct: the variant stores the lanterns and awning and inherits the wider counter later.",
              "Per-instance overrides would need repeating for every stall and are easy to miss.",
              "Unpacking cuts the link to the prefab, so later base changes are lost.",
            ],
            explain: "A prefab variant records only its differences from the base, so future base changes (such as a wider counter) still flow through to it.",
          },
          {
            type: "order",
            prompt: "Put these steps in order to create a 'broken lamp' variant and later make every lamp taller.",
            items: [
              "Build the lamp GameObject and drag it into the Project window to make the StreetLamp prefab",
              "Right-click StreetLamp and choose Create > Prefab Variant",
              "In the variant, swap the bulb material and tilt the pole",
              "Open the base StreetLamp prefab in Prefab Mode and scale the pole",
              "Check that both normal and broken lamps in the scenes are taller",
            ],
            explain: "A variant must be created from an existing prefab. Changes that should reach every kind of lamp are made in the base prefab, and variants inherit them unless they override that property.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Fill the blank so the Inspector shows hoverHeight as a slider from 0 to 10.",
            code: "[SerializeField, ____(0f, 10f)] float hoverHeight = 1.2f;",
            accept: ["Range"],
            explain: "The `Range` attribute limits a numeric field and draws it as a slider in the Inspector.",
          },
          {
            type: "short",
            prompt: "A gate should open three seconds after a pressure plate is stepped on, and must not try to open if the level is unloaded during the wait. Compare a coroutine with an async Awaitable method for this job.",
            modelAnswer: "Both can express the wait. A coroutine (yield return new WaitForSeconds(3f)) stops automatically when the gate's GameObject is deactivated or destroyed, so it is safe by default. An async Awaitable method (await Awaitable.WaitForSecondsAsync(3f, destroyCancellationToken)) reads well and can return values, but it keeps running after destruction unless you pass destroyCancellationToken and catch OperationCanceledException. Either is fine if the async version is cancelled correctly.",
            keyPoints: [
              "Coroutines stop when their GameObject is deactivated or destroyed",
              "Awaitable methods continue after destruction unless cancelled",
              "Pass destroyCancellationToken and handle OperationCanceledException",
            ],
          },
        ],
      },
    },
    {
      id: "input-and-physics",
      title: "Input and physics",
      summary: "Read player intent through the Input System, move bodies with Rigidbody physics, and control contacts and queries with colliders, triggers, layers and raycasts.",
      lessons: [
        {
          id: "input-system-actions",
          title: "The Input System: actions, maps and bindings",
          objectives: [
            "Explain how actions, bindings, composites, action maps and control schemes relate",
            "Read actions by polling and by callbacks, and choose the right one for each input",
            "Choose between direct action references and the PlayerInput component",
          ],
          body: `Good input code never asks "is the W key down?". It asks "how much does the player want to move?" and lets a separate layer decide which keys, sticks and buttons mean that. In Unity 6.7 that layer is the **Input System** package (version 6.7.0 in this course). Input buffering and coyote time are design topics covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming); here you learn how the Input System itself works. You edit the actions and test them in the Unity Editor with your own keyboard or gamepad.

## Actions, maps and bindings

An **Input Action** is a named intention such as \`Move\`, \`Sprint\` or \`Pause\`. Each action has **bindings** to physical controls: \`Sprint\` might bind to Left Shift and to the gamepad's left trigger. A **composite binding** builds one value from several controls; the classic example is a 2D Vector composite that turns W, A, S and D into a \`Vector2\`.

Actions are grouped into **action maps**, such as \`Player\` and \`UI\`, and maps are stored in an **Input Actions asset**. You enable and disable a whole map at once, for example switching from \`Player\` to \`UI\` when a menu opens.

Every action has an **action type**:

| Action type | Use it for | Example |
|---|---|---|
| Value | Continuous input with a changing value | Move (stick or WASD), Look |
| Button | On/off controls with press and release | Sprint, Pause, Jump |
| Pass Through | Like Value, but with no phase tracking or conflict resolution | Raw input from several devices at once |

## Project-wide actions

Unity 6 projects can assign one asset as the **project-wide actions** in **Edit > Project Settings > Input System Package**. The default project-wide asset already contains a \`Player\` map (Move, Look, Attack, Interact, Crouch, Jump, Sprint and others) and a \`UI\` map. Project-wide actions have two conveniences: you can reach them from code through \`InputSystem.actions\`, and the Input System enables them automatically when the application starts and each time you enter Play mode. Actions from any other asset start disabled, and you must call \`Enable()\` yourself.

## Three ways to connect actions to code

The Input System manual describes several workflows. These are the ones you will meet most:

1. **Direct references.** A script has \`[SerializeField] InputActionReference moveAction;\` and you drag the action onto it in the Inspector. Alternatively, look it up with \`InputSystem.actions.FindAction("Player/Move")\`. The connection is visible in your code, which makes it easy to trace and debug.
2. **The PlayerInput component.** Add \`PlayerInput\` to the player, assign an actions asset, and pick a **Behavior**: Send Messages (Unity calls methods named after actions, such as \`OnMove(InputValue value)\`), Broadcast Messages, Invoke Unity Events, or Invoke C# Events. PlayerInput's strength is **local multiplayer**: together with the PlayerInputManager it handles device assignment, joining and split-screen. The cost is that the wiring lives in the Inspector, which is harder to trace.
3. **A generated C# class.** The actions asset can generate a class with a typed property for every action. This suits large projects that want compile-time checks on action names.

For a single-player game, direct references are the simplest choice. Reach for PlayerInput when you need several local players.

## Reading input: polling and callbacks

**Polling** asks for the current state when you need it, usually in \`Update\`:

- \`action.ReadValue<Vector2>()\` for a Value action (use the type that matches the action's control type).
- \`action.IsPressed()\`, \`action.WasPressedThisFrame()\`, \`action.WasReleasedThisFrame()\` for Buttons.
- \`action.WasPerformedThisFrame()\` for actions with interactions such as Hold, which "perform" only after the hold time.

**Callbacks** let the action call you when its phase changes: \`started\` (the control began actuating), \`performed\` (the interaction completed, for a plain button this is the press) and \`canceled\` (released or interrupted). Callbacks suit one-off events such as pausing; polling suits continuous values such as movement.

Watch out for one default: the \`Interact\` action has a **Hold** interaction, so its \`performed\` callback runs only after the key has been held. For something that should happen on a tap, make your own Button action with no interactions.

:::example Worked example: a courier that polls movement and listens for a horn
The courier reads \`Move\` every frame and stores it, applies it in \`FixedUpdate\`, and sounds a horn through a callback.

\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class CourierControls : MonoBehaviour
{
    [SerializeField] InputActionReference moveAction;   // Player/Move (Value, Vector2)
    [SerializeField] InputActionReference hornAction;   // a custom Button action named Horn, with no interactions
    [SerializeField] float acceleration = 20f;
    [SerializeField] float turnAcceleration = 6f;

    Rigidbody body;
    Vector2 move;

    void Awake() => body = GetComponent<Rigidbody>();

    void OnEnable()
    {
        moveAction.action.Enable();          // harmless if already enabled
        hornAction.action.Enable();
        hornAction.action.performed += OnHorn;
    }

    void OnDisable()
    {
        hornAction.action.performed -= OnHorn;
    }

    void Update()
    {
        move = moveAction.action.ReadValue<Vector2>();
    }

    void FixedUpdate()
    {
        // Up and down push along the way the craft faces. Left and right turn it.
        body.AddForce(transform.forward * (move.y * acceleration), ForceMode.Acceleration);
        body.AddTorque(Vector3.up * (move.x * turnAcceleration), ForceMode.Acceleration);
    }

    void OnHorn(InputAction.CallbackContext context)
    {
        Debug.Log($"Horn from {context.control.device.displayName}");
    }
}
\`\`\`

On the courier's Rigidbody, open **Constraints** and freeze rotation on X and Z so it stays upright. Raise **Angular Damping** until it stops turning soon after you let go.

Because the script refers to actions, not keys, the same code works with a keyboard, a gamepad, and any binding the player chooses in a rebinding menu (Module 5). The disable step is deliberately absent for \`moveAction\`: the actions are project-wide and shared, so one script switching them off would break every other script that reads them.
:::

## Control schemes

A **control scheme** groups bindings by device, such as "Keyboard&Mouse" and "Gamepad". Schemes matter for rebinding (you rebind the keyboard binding and the gamepad binding separately) and for PlayerInput, which switches schemes automatically when the player picks up a different device.

:::tip Try it in Unity
Create a \`Horn\` Button action with no interactions and assign it to \`hornAction\`. Test it, then assign \`Player/Interact\` instead.

**Pass:** a quick tap logs the horn with \`Horn\`. With \`Interact\`, only holding the key logs it.
:::

## Common mistakes

- **Mixing the old and new systems.** \`Input.GetAxis\` belongs to the legacy Input Manager. Set Active Input Handling to the Input System package and use actions throughout.
- **Reading a disabled action.** Actions from a non-project-wide asset start disabled and return default values. Call \`Enable()\` in \`OnEnable\`.
- **Reading the wrong value type.** \`ReadValue<float>()\` on a \`Vector2\` action throws an exception while the control is in use. At rest it returns a default value, so the mistake can hide. Match the control type.
- **Forgetting to unsubscribe from \`performed\`.** A destroyed object's handler can still be called. Mirror every \`+=\` with \`-=\`.
- **Checking \`WasPressedThisFrame()\` in \`FixedUpdate\`.** It is a per-frame query, so presses can be missed or seen twice. Poll in \`Update\`.
- **Disabling shared actions.** If several scripts read project-wide actions, switch whole maps deliberately in one place (for example a pause controller) rather than from each script.`,
          keyTerms: [
            {
              term: "Composite binding",
              definition: "A binding that combines several controls into one value, such as WASD into a Vector2.",
            },
            {
              term: "Project-wide actions",
              definition: "The actions asset assigned in Project Settings, reachable as InputSystem.actions and enabled automatically.",
            },
            {
              term: "InputActionReference",
              definition: "A serializable reference to one action in an actions asset, assigned in the Inspector.",
            },
            {
              term: "Control scheme",
              definition: "A named group of bindings for a set of devices, such as Keyboard&Mouse or Gamepad.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Poll or subscribe?",
            prompt: "For each input in the hover-courier game, decide whether to poll the action every frame or react to its performed callback.",
            categories: ["Poll in Update", "Callback on performed"],
            items: [
              {
                text: "Steering with the left stick or WASD",
                category: "Poll in Update",
              },
              {
                text: "Boosting for as long as Sprint is held",
                category: "Poll in Update",
              },
              {
                text: "Turning the camera with mouse movement",
                category: "Poll in Update",
              },
              {
                text: "Opening the pause menu when Pause is pressed",
                category: "Callback on performed",
              },
              {
                text: "Sounding the horn once per press",
                category: "Callback on performed",
              },
              {
                text: "A 'hold to drop the parcel' action with a Hold interaction",
                category: "Callback on performed",
              },
            ],
            explain: "Continuous values (steering, holding a boost, looking around) are read every frame with ReadValue or IsPressed. Discrete events (pause, a horn press, a completed hold) fit callbacks: performed fires once when the press or interaction completes, so you do not have to track the previous frame yourself.",
          },
          check: [
            {
              type: "single",
              prompt: "Which statement about project-wide actions in Unity 6.7 is correct?",
              options: [
                "They must be enabled by every script that reads them",
                "They can only be read through the PlayerInput component",
                "Play mode enables them automatically",
                "They replace action maps, so each action stands alone",
              ],
              answer: 2,
              feedback: [
                "Actions from other assets start disabled, but project-wide actions are enabled for you.",
                "You can reach them from any script through InputSystem.actions or an InputActionReference.",
                "Correct: the Input System enables them when the app starts and on entering Play mode.",
                "The default project-wide asset still groups actions into the Player and UI maps.",
              ],
              explain: "The Input System manual states that project-wide actions are enabled automatically when the app starts and each time you enter Play mode, and that you can access them through InputSystem.actions.",
            },
            {
              type: "scenario",
              scenario: "The Move action is a Value action with control type Vector2. A script calls `moveAction.action.ReadValue<float>()` and the Console fills with an InvalidOperationException on every frame in which the player steers.",
              prompt: "What is the fix?",
              options: [
                "Read it with ReadValue<Vector2>() instead",
                "Call Enable on the action before reading it",
                "Change the action type from Value to Button",
                "Read the value in FixedUpdate rather than Update",
              ],
              answer: 0,
              feedback: [
                "Correct: the type argument must match the action's control type.",
                "A disabled action returns a default value; it does not cause this type error.",
                "A Button action would not give a 2D direction for steering.",
                "The timing does not change the value type, so the error would remain.",
              ],
              explain: "ReadValue<T> must use the value type of the action's controls. A Vector2 action has to be read as Vector2. The exception appears only while the action is in use; at rest ReadValue returns the default value, so the mistake can hide until someone steers.",
            },
            {
              type: "code",
              language: "text",
              prompt: "Fill the blank to read the current steering input from an InputActionReference field called moveAction.",
              code: "Vector2 steer = moveAction.action.____<Vector2>();",
              accept: ["ReadValue"],
              explain: "`ReadValue<T>()` returns the action's current value, converted to the type you ask for. For a Move action that is a Vector2.",
            },
          ],
          takeaways: [
            "Scripts should read named actions, not specific keys, so bindings can change without code changes.",
            "Project-wide actions are reachable through InputSystem.actions and enabled automatically.",
            "Poll continuous values in Update; use performed callbacks for one-off presses.",
            "Use PlayerInput for local multiplayer; direct references are simpler for single-player games.",
          ],
        },
        {
          id: "rigidbodies-and-colliders",
          title: "Rigidbodies, colliders, collisions and triggers",
          objectives: [
            "Move a Rigidbody with forces or velocity using the Unity 6 property names",
            "Distinguish collisions from triggers and predict which messages fire",
            "Prevent common physics problems such as missing trigger messages and tunnelling",
          ],
          body: `Physics in Unity is a partnership. The physics engine moves bodies, resolves contacts and reports what touched what; your scripts push bodies around and react to the reports. This lesson covers the components involved and the Unity 6 names for their properties. How to *use* collision as a design tool (what should block, what should only detect) is discussed in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Set the objects up in a Unity scene and press Play to see the messages; nothing here runs on this page.

## Rigidbody: handing an object to physics

Adding a **Rigidbody** puts a GameObject under control of the physics engine. It gains mass, falls under gravity, and is pushed by forces and collisions. A Rigidbody can be:

- **Dynamic** (the default): moved by forces, gravity and collisions.
- **Kinematic** (\`isKinematic = true\`): not moved by physics, but you can move it with \`MovePosition\` and \`MoveRotation\`, and it still pushes dynamic bodies and generates contacts. Moving platforms are usually kinematic.

Unity 6 renamed several Rigidbody properties. Older tutorials use names that now produce obsolete warnings:

| Unity 6 name | Older name | Meaning |
|---|---|---|
| \`linearVelocity\` | \`velocity\` | Current velocity in world units per second |
| \`linearDamping\` | \`drag\` | How quickly linear velocity decays |
| \`angularDamping\` | \`angularDrag\` | How quickly spin decays |

The compiler's upgrade message tells you the new name, but it is better to learn the current names from the start.

## Moving a Rigidbody

Choose one way of moving a body and stick to it:

- **\`AddForce(force, mode)\`** in \`FixedUpdate\` for physical feel. \`ForceMode.Force\` and \`ForceMode.Acceleration\` are continuous (applied over the step); \`Impulse\` and \`VelocityChange\` are instant kicks. \`Acceleration\` and \`VelocityChange\` ignore mass, which makes tuning easier when mass changes.
- **Setting \`linearVelocity\`** for snappy, arcade control. You decide the velocity directly; the engine still handles collisions.
- **\`MovePosition\` and \`MoveRotation\`** for kinematic bodies.

Avoid setting \`transform.position\` on a dynamic Rigidbody: it teleports the body, skips collision resolution between the two positions and can push it into walls. Turn on **Interpolate** on the player's Rigidbody so its rendered position is smoothed between physics steps; without it, a body moved at 50 steps per second looks jittery on a 144 Hz display.

## Colliders, collisions and triggers

A **collider** gives an object a physical shape: Box, Sphere, Capsule, or Mesh Collider for complex static scenery. Colliders without a Rigidbody are **static**: they never move under physics and are the right choice for the town's buildings and streets.

When two colliders touch, Unity sends messages to scripts on the objects involved:

- **Collisions** (\`OnCollisionEnter\`, \`OnCollisionStay\`, \`OnCollisionExit\`) happen when solid colliders meet and the engine pushes them apart. The \`Collision\` argument tells you about contact points, the other collider and the \`relativeVelocity\` of the impact.
- **Triggers** (\`OnTriggerEnter\`, \`OnTriggerStay\`, \`OnTriggerExit\`) happen when at least one collider has **Is Trigger** enabled. Triggers do not block anything; they only report overlaps. The argument is the other \`Collider\`.

Messages need a physics body involved. Unity's Manual lists when trigger messages occur: a dynamic or kinematic trigger collider meeting any collider, or a static trigger collider meeting a dynamic or kinematic collider. **Two static colliders never generate messages**, which is the usual reason a trigger "does nothing": neither object has a Rigidbody.

:::example Worked example: a toll gate and a speed bump
On the harbour road, a toll gate counts couriers that pass through it, and a speed bump reports hard impacts.

\`\`\`csharp
using UnityEngine;

// On a static box collider with Is Trigger enabled. The courier has a Rigidbody, so messages fire.
public class TollGate : MonoBehaviour
{
    [SerializeField] int toll = 5;
    public int Collected { get; private set; }

    void OnTriggerEnter(Collider other)
    {
        // attachedRigidbody finds the body even if the collider is on a child object.
        Rigidbody body = other.attachedRigidbody;
        if (body != null && body.CompareTag("Player"))
        {
            Collected += toll;
            Debug.Log($"Toll paid. Total collected: {Collected}");
        }
    }
}

// On a solid (non-trigger) collider across the road.
public class SpeedBump : MonoBehaviour
{
    [SerializeField] float hardImpactSpeed = 6f;

    void OnCollisionEnter(Collision collision)
    {
        float impact = collision.relativeVelocity.magnitude;
        if (impact >= hardImpactSpeed)
        {
            ContactPoint first = collision.GetContact(0);
            Debug.Log($"Hard hit at {first.point}, {impact:0.0} m/s");
        }
    }
}
\`\`\`

Save the two components in separate files, \`TollGate.cs\` and \`SpeedBump.cs\`, each with the \`using\` lines it needs. Drive the courier through the gate: \`OnTriggerEnter\` fires and the courier passes straight through. It fires once for each courier collider that enters, so this gate assumes the courier has one collider. With two, the courier would pay twice; count how many of its colliders are inside and charge only when that count rises from zero. Drive into the bump fast: the courier is stopped or deflected and \`OnCollisionEnter\` reports the impact speed. Remove the courier's Rigidbody and neither message fires, because only static colliders would be involved.
:::

The message methods are called on scripts attached to the GameObjects involved in the contact, so put them on the gate and the bump, or on the courier if the courier should react. A body's compound colliders (colliders on child objects) report through the Rigidbody's GameObject, which is why \`attachedRigidbody\` is the reliable way to identify "who touched me".

## Fast objects and tunnelling

A small fast object can move far enough in one physics step to pass through a thin wall without ever overlapping it. Set the Rigidbody's **Collision Detection** to **Continuous** or **Continuous Dynamic** for fast player-controlled bodies, and keep walls reasonably thick.

:::tip Try it in Unity
Build the toll gate and drive the courier through it. Then add a second Box Collider on a child of the courier and drive through again.

**Pass:** the first run collects 5 and the second collects 10. Now change the script so that both runs collect 5.
:::

## Common mistakes

- **A trigger that never fires.** Neither object has a Rigidbody, Is Trigger is off, or the layers are set not to collide (next lesson).
- **Using \`OnTriggerEnter\` on a solid collider or \`OnCollisionEnter\` on a trigger.** Triggers only send trigger messages; solid contacts only send collision messages.
- **Moving dynamic bodies with \`transform.position\`.** Use forces, \`linearVelocity\` or, for kinematic bodies, \`MovePosition\`.
- **Copying old property names.** Use \`linearVelocity\`, \`linearDamping\` and \`angularDamping\` in Unity 6.
- **Comparing \`other.gameObject\` with the player when the collider is on a child.** Use \`other.attachedRigidbody\` or \`GetComponentInParent\`.
- **Detailed Mesh Colliders on moving bodies.** The Scripting API describes convex Mesh Colliders as the ones suitable for Rigidbodies. Give moving objects primitive colliders, or tick Convex if you truly need a mesh shape, and keep detailed Mesh Colliders for static scenery.`,
          keyTerms: [
            {
              term: "Kinematic Rigidbody",
              definition: "A Rigidbody moved only by script (MovePosition) that still pushes dynamic bodies and generates contacts.",
            },
            {
              term: "linearVelocity",
              definition: "Unity 6 name for a Rigidbody's velocity in world units per second (formerly velocity).",
            },
            {
              term: "Static collider",
              definition: "A collider with no Rigidbody; scenery that never moves under physics.",
            },
            {
              term: "Tunnelling",
              definition: "A fast object passing through a thin collider between two physics steps.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which message fires?",
            prompt: "For each situation, decide which message Unity sends to scripts on the objects involved, if any.",
            categories: ["OnTriggerEnter", "OnCollisionEnter", "No message"],
            items: [
              {
                text: "The courier (dynamic Rigidbody) flies into a static box collider with Is Trigger on",
                category: "OnTriggerEnter",
              },
              {
                text: "A kinematic moving platform with a trigger collider passes through a static lamp post",
                category: "OnTriggerEnter",
              },
              {
                text: "The courier (dynamic Rigidbody) slams into a solid static wall",
                category: "OnCollisionEnter",
              },
              {
                text: "A dynamic crate lands on a solid kinematic platform",
                category: "OnCollisionEnter",
              },
              {
                text: "A static trigger box is placed overlapping a static building",
                category: "No message",
              },
              {
                text: "Two static solid crates are placed touching each other",
                category: "No message",
              },
            ],
            explain: "Trigger messages need a trigger collider and a physics body (dynamic or kinematic) somewhere in the pair; the Manual lists a dynamic or kinematic trigger meeting any collider, or a static trigger meeting a dynamic or kinematic collider. Solid contacts with a dynamic body produce collision messages. Two static colliders never produce messages.",
          },
          check: [
            {
              type: "single",
              prompt: "In Unity 6.7, which Rigidbody property holds the body's current velocity?",
              options: ["velocity", "worldVelocity", "currentVelocity", "linearVelocity"],
              answer: 3,
              feedback: [
                "velocity is the pre-Unity 6 name and is now marked obsolete.",
                "There is no worldVelocity property on Rigidbody.",
                "There is no currentVelocity property on Rigidbody.",
                "Correct: Unity 6 renamed velocity to linearVelocity.",
              ],
              explain: "Unity 6 renamed velocity to linearVelocity (and drag to linearDamping, angularDrag to angularDamping). The old names compile only with obsolete warnings.",
            },
            {
              type: "scenario",
              scenario: "A drop zone has a Box Collider with Is Trigger on and a script with `OnTriggerEnter`. The courier is a cube with a Box Collider moved by setting `transform.position` in Update. It has no Rigidbody. Driving into the zone logs nothing.",
              prompt: "What is the most direct fix?",
              options: [
                "Turn off Is Trigger on the drop zone's collider so the courier can hit it",
                "Add a Rigidbody to the courier and move it through the Rigidbody",
                "Rename the method to OnCollisionEnter",
                "Make the drop zone's collider a Mesh Collider",
              ],
              answer: 1,
              feedback: [
                "Then the zone would block the courier, and trigger messages would stop entirely.",
                "Correct: with a body in the pair, trigger messages fire.",
                "Collision messages also need a physics body, and a trigger never sends them.",
                "The collider shape does not matter; the missing physics body does.",
              ],
              explain: "Two static colliders never generate messages. Giving the courier a Rigidbody (dynamic, or kinematic moved with MovePosition) puts a physics body in the pair, so OnTriggerEnter fires.",
            },
            {
              type: "fill",
              prompt: "To push a Rigidbody continuously while ignoring its mass, call AddForce with ForceMode.____.",
              accept: ["Acceleration"],
              explain: "ForceMode.Acceleration adds a continuous acceleration that ignores mass. Force uses mass, Impulse and VelocityChange are instant.",
            },
          ],
          takeaways: [
            "Use linearVelocity, linearDamping and angularDamping in Unity 6.",
            "Move dynamic bodies with forces or velocity in FixedUpdate; move kinematic bodies with MovePosition.",
            "Triggers report overlaps without blocking; collisions report solid contacts. Both need a physics body in the pair.",
            "Use Continuous collision detection and Interpolate for fast, player-controlled bodies.",
          ],
        },
        {
          id: "layers-raycasts-character-controller",
          title: "Layers, raycasts and the CharacterController",
          objectives: [
            "Configure layers and the Layer Collision Matrix to control which objects interact",
            "Query the world with Physics.Raycast, LayerMask and QueryTriggerInteraction",
            "Decide between Rigidbody movement and a CharacterController",
          ],
          body: `Once a game has more than a handful of physics objects, you need to control **who interacts with whom** and to ask the world questions such as "what is below me?" or "can the courier see the drop zone?". Unity answers both with **layers**. This lesson also covers the **CharacterController**, the alternative to Rigidbody movement when you want precise, non-physical control. Build the examples in a Unity scene, where the Scene view can draw the rays for you.

## Layers and the Layer Collision Matrix

Every GameObject is on exactly one **layer** (shown at the top right of the Inspector). Unity has 32 layers; you name the free ones in **Edit > Project Settings > Tags and Layers**. Tags are labels for identifying objects in code (\`CompareTag("Player")\`); layers are for physics and rendering filters.

The **Layer Collision Matrix**, in **Edit > Project Settings > Physics**, is a grid of checkboxes deciding which pairs of layers can collide. An unticked pair never collides *and never sends trigger messages*. Typical uses:

- Drop zones (triggers) only need to detect the courier, so untick \`DropZones\` against everything except \`Courier\`. The physics engine then skips those pairs entirely, which is also cheaper.
- Decorative debris should not block the player: put it on a \`Debris\` layer that only collides with \`Ground\`.

## Raycasts and LayerMask

A **raycast** fires an invisible line and reports the first collider it hits. \`Physics.Raycast\` has many overloads; the one you will use most is:

\`\`\`csharp
bool hit = Physics.Raycast(origin, direction, out RaycastHit info, maxDistance, layerMask, QueryTriggerInteraction.Ignore);
\`\`\`

- \`RaycastHit\` gives you \`point\`, \`normal\`, \`distance\` and the \`collider\` that was hit.
- A **\`LayerMask\`** is a 32-bit field where each bit is one layer. Only colliders on layers in the mask can be hit. Expose it as \`[SerializeField] LayerMask groundMask;\` and Unity shows a multi-select dropdown. In code, \`LayerMask.GetMask("Ground", "Buildings")\` builds one from names.
- **\`QueryTriggerInteraction.Ignore\`** stops the ray from hitting trigger colliders. Without it, the project default applies, and a ray meant to find the ground can stop at a drop zone's trigger volume instead.

Always set a sensible \`maxDistance\`; an infinite ray tests the whole scene. Related queries include \`Physics.SphereCast\` (a thick ray, good for "is there room?"), \`Physics.OverlapSphere\` (everything inside a sphere) and \`Physics.Linecast\` (between two points).

To see a ray while debugging, draw it in the Scene view with \`Debug.DrawRay(origin, direction * length, color)\`. It is only visible in the Scene view (and in the Game view with Gizmos enabled), never in builds.

:::example Worked example: hovering with a raycast spring
The hover-courier floats by casting a ray straight down each physics step and pushing up harder the closer it is to the ground, like a spring with a damper. The spring also pulls the courier back down when it is a little too high.

\`\`\`csharp
using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
public class HoverSpring : MonoBehaviour
{
    [SerializeField] float hoverHeight = 1.2f;
    [SerializeField] float springStrength = 45f;
    [SerializeField] float damping = 7f;
    [SerializeField] LayerMask groundMask;

    Rigidbody body;

    void Awake() => body = GetComponent<Rigidbody>();

    void FixedUpdate()
    {
        float reach = hoverHeight * 2f;
        bool grounded = Physics.Raycast(body.position, Vector3.down, out RaycastHit hit,
            reach, groundMask, QueryTriggerInteraction.Ignore);

        Debug.DrawRay(body.position, Vector3.down * reach, grounded ? Color.green : Color.red);
        if (!grounded) return;

        float compression = hoverHeight - hit.distance;      // positive when too low
        float upwardSpeed = body.linearVelocity.y;
        float lift = compression * springStrength - upwardSpeed * damping;
        body.AddForce(Vector3.up * lift, ForceMode.Acceleration);
    }
}
\`\`\`

With gravity on, the courier settles where the spring force balances gravity, slightly below \`hoverHeight\`. The damping term stops it bouncing forever. Between \`hoverHeight\` and the end of the ray the lift is negative, which holds the courier to the road but also shortens jumps. For floatier ramps, add the force only when \`lift > 0f\`. Put the town's streets and rooftops on a \`Ground\` layer and select only that layer in \`groundMask\`, so the ray ignores the courier's own collider, other couriers and the drop zones.
:::

Two details make this ray reliable. First, the Scripting API notes that a raycast does not detect a collider when the ray starts inside it, so a ray from the courier's centre does not report the courier's own collider. It would still hit any *other* collider on the courier, such as a bumper on a child object below the centre, which is why the mask also leaves out the \`Courier\` layer. Second, the same rule causes a classic bug in ground checks: if a ray starts at a character's feet and the feet have sunk slightly into the floor, the ray begins inside the ground collider and reports nothing. Start ground rays a little above the lowest point.

## CharacterController: movement without forces

A **CharacterController** is a capsule-shaped component for characters that should move exactly as the code says, without being shoved by physics. You call \`controller.Move(displacement)\` with a per-frame displacement, and it slides along walls and climbs small steps (\`stepOffset\`) and slopes up to \`slopeLimit\`. \`isGrounded\` reports whether the last \`Move\` touched the ground.

Trade-offs compared with a Rigidbody:

| | Rigidbody | CharacterController |
|---|---|---|
| Gravity | Applied by physics | You add it yourself each frame |
| Pushed by other bodies | Yes | No |
| Feel | Momentum, inertia | Exact, responsive |
| Contacts | Collision and trigger messages | \`OnControllerColliderHit\` plus trigger messages |

Use a Rigidbody for vehicles, balls and anything that should feel physical, like the hover-courier. Use a CharacterController for platformer or first-person characters that need precise, predictable control. Unity also offers a separate Character Controller package with more features, but the built-in component is enough for most small games.

:::tip Try it in Unity
Put a trigger box 0.5 units tall, on a \`DropZones\` layer, in the path of the hovering courier. Add \`DropZones\` to \`groundMask\` and change \`Ignore\` to \`Collide\`. Test, then put both settings back.

**Pass:** with the wrong settings the courier rises over the box. With the right ones its height does not change.
:::

## Common mistakes

- **A ground check that never hits.** A ray does not detect a collider it starts inside, so a ray from a character's sunken feet misses the floor. Start it slightly higher, and exclude the character's own layer so its child colliders cannot be hit either.
- **Rays hitting trigger volumes.** Pass \`QueryTriggerInteraction.Ignore\` unless you want triggers.
- **Passing a layer index as a mask.** \`LayerMask.NameToLayer("Ground")\` returns an index such as 6; the mask needs the bit \`1 << 6\`. Use \`LayerMask.GetMask\` or a serialized \`LayerMask\`.
- **Expecting collisions between unticked layers.** Check the Layer Collision Matrix before debugging scripts.
- **Calling \`CharacterController.Move\` with a per-second velocity.** Multiply by \`Time.deltaTime\`, and add gravity yourself.
- **Mixing a Rigidbody and a CharacterController on one object.** Choose one movement model.`,
          keyTerms: [
            {
              term: "Layer",
              definition: "One of 32 numbered categories each GameObject belongs to, used by physics and rendering filters.",
            },
            {
              term: "LayerMask",
              definition: "A bit field selecting a set of layers for a physics query.",
            },
            {
              term: "RaycastHit",
              definition: "The result of a raycast: point, normal, distance and the collider hit.",
            },
            {
              term: "CharacterController",
              definition: "A capsule component moved with Move() that slides along walls without being pushed by physics.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the physics tool to its job",
            prompt: "Match each Unity feature to what it does.",
            pairs: [
              ["LayerMask", "Selects which layers a physics query can hit"],
              ["Layer Collision Matrix", "Decides which pairs of layers collide at all"],
              ["QueryTriggerInteraction.Ignore", "Makes a raycast skip trigger colliders"],
              ["CharacterController.Move", "Moves a capsule by a displacement, sliding along walls"],
              ["Physics.SphereCast", "Sweeps a thick ray to check for room along a path"],
              ["Debug.DrawRay", "Draws a line in the Scene view while debugging"],
            ],
            explain: "Layers are the common thread: the matrix filters contacts globally, a LayerMask filters one query, and QueryTriggerInteraction controls whether triggers count. CharacterController and SphereCast are alternatives to physics-driven movement and thin rays, and DrawRay makes queries visible while you test.",
          },
          check: [
            {
              type: "scenario",
              scenario: "The courier's hover ray sometimes reports the ground 0.3 units away when the courier is clearly floating 1.2 units above the street. It happens only while the courier floats over a drop zone, whose trigger volume is 0.9 units tall and on the DropZones layer.",
              prompt: "Which change fixes this most directly?",
              options: [
                "Move the hover code from FixedUpdate into Update",
                "Increase the ray's maximum distance to 10 units so the street is always within reach",
                "Pass QueryTriggerInteraction.Ignore, or leave DropZones out of the mask",
                "Turn off Is Trigger on every drop zone",
              ],
              answer: 2,
              feedback: [
                "Timing does not change what the ray hits, and physics queries belong in FixedUpdate here.",
                "A longer ray still stops at the first collider it hits, which is the trigger.",
                "Correct: the ray is hitting the trigger volume, so stop it from considering triggers or that layer.",
                "Solid drop zones would block the courier instead of detecting it.",
              ],
              explain: "Raycasts can hit trigger colliders depending on the query setting. QueryTriggerInteraction.Ignore, or a LayerMask without DropZones, makes the ground probe see only the ground. Here the ray starts above the zone and hits its top; a ray that started inside the zone would not report it.",
            },
            {
              type: "single",
              prompt: "Which character is the better fit for a CharacterController rather than a Rigidbody?",
              options: [
                "A first-person walker that must stop instantly and climb small steps",
                "A rolling barrel that should be knocked about by explosions",
                "A hover-courier that should drift and carry momentum through turns",
                "A stack of crates that topples when the courier hits it",
              ],
              answer: 0,
              feedback: [
                "Correct: precise stops and step climbing are CharacterController strengths.",
                "Being knocked about is exactly what a dynamic Rigidbody does well.",
                "Drift and momentum come naturally from Rigidbody physics.",
                "Toppling crates need physics bodies.",
              ],
              explain: "A CharacterController moves exactly as code says, handles steps and slopes, and is not pushed by physics. Anything that should feel physical is better as a Rigidbody.",
            },
          ],
          takeaways: [
            "Name layers for gameplay roles and use the Layer Collision Matrix to remove interactions you never need.",
            "Give every raycast a max distance, a LayerMask and an explicit QueryTriggerInteraction.",
            "A ray does not detect a collider it starts inside; plan ray origins with that in mind.",
            "Use a CharacterController for precise character control and a Rigidbody for physical feel.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are adding a two-player couch mode: each player picks up a gamepad, presses Start to join, and the screen splits.",
            prompt: "Which Input System workflow fits best?",
            options: [
              "InputActionReference fields on one shared courier script",
              "A generated C# class instantiated once in a static field",
              "Reading Gamepad.current directly in each courier's Update",
              "PlayerInput on each courier, created through PlayerInputManager",
            ],
            answer: 3,
            feedback: [
              "Shared references read input from all devices together, so both players would steer the same way.",
              "One instance of the generated class is not split per player or per device.",
              "Gamepad.current is whichever gamepad was used last, so players would fight over control.",
              "Correct: PlayerInput with PlayerInputManager gives built-in device assignment, joining and split-screen.",
            ],
            explain: "The Input System's workflow comparison lists built-in device assignment, joining and split-screen as PlayerInput's local multiplayer strengths.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "This probe should only hit colliders on the Ground layer, but it behaves as if it uses the wrong layers. `groundLayerIndex` is meant to hold the layer's index. Click the line that misuses it.",
            code: `using UnityEngine;

public class GroundProbe : MonoBehaviour
{
    [SerializeField] float reach = 2f;

    public bool IsOverGround()
    {
        int groundLayerIndex = LayerMask.NameToLayer("Ground");
        return Physics.Raycast(transform.position, Vector3.down, reach, groundLayerIndex);
    }
}`,
            answerLine: 10,
            fix: "        return Physics.Raycast(transform.position, Vector3.down, reach, 1 << groundLayerIndex);",
            explain: "NameToLayer returns a layer index (for example 6), but Raycast expects a bit mask. Passing 6 means layers 1 and 2 (binary 110). Turn the index into a mask with 1 << groundLayerIndex.",
          },
          {
            type: "multi",
            prompt: "The courier (dynamic Rigidbody, Courier layer) should trigger OnTriggerEnter on a drop zone (static Box Collider, DropZones layer). Which conditions must hold? Select all that apply.",
            options: [
              "At least one of the two colliders has Is Trigger enabled",
              "The Layer Collision Matrix allows Courier and DropZones to collide",
              "A physics body is involved; the courier's Rigidbody satisfies this",
              "The drop zone also needs its own Rigidbody",
              "The drop zone's Box Collider must be replaced with a convex Mesh Collider",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: without a trigger collider, the pair produces collision messages instead.",
              "Correct: an unticked layer pair never collides or sends trigger messages.",
              "Correct: a static trigger meeting a dynamic collider generates trigger messages.",
              "One physics body in the pair is enough; the zone can stay static.",
              "Collider shape is irrelevant to whether messages are sent.",
            ],
            explain: "Trigger messages need a trigger collider, a physics body in the pair, and a layer pair that is allowed to collide.",
          },
          {
            type: "order",
            prompt: "Order what happens from the player pressing W to the courier moving.",
            items: [
              "The player presses W on the keyboard",
              "The WASD composite binding turns W into a Vector2 for the Move action",
              "Update reads Move with ReadValue<Vector2>() and stores it",
              "FixedUpdate converts the stored value into AddForce on the Rigidbody",
              "The physics step moves the body and resolves any collisions",
            ],
            explain: "Bindings translate device input into action values, scripts poll the action in Update, forces are applied in FixedUpdate, and the physics step that follows integrates them.",
          },
          {
            type: "single",
            prompt: "During playtests, a boosting courier sometimes passes straight through thin fences. Which Rigidbody setting addresses this directly?",
            options: [
              "Set Interpolate to Interpolate",
              "Set Collision Detection to Continuous Dynamic",
              "Increase Linear Damping to slow the courier",
              "Freeze rotation on the X and Z axes",
            ],
            answer: 1,
            feedback: [
              "Interpolation smooths rendering between steps; it does not change collision detection.",
              "Correct: continuous detection checks the path between steps, preventing tunnelling.",
              "Slowing the courier hides the problem and changes the game's feel.",
              "Freezing rotation stops tipping, not tunnelling.",
            ],
            explain: "Tunnelling happens when a fast body moves past a thin collider between physics steps. Continuous collision detection sweeps the motion so the contact is found.",
          },
          {
            type: "code",
            language: "text",
            prompt: "When the courier respawns, stop it instantly. Fill the blank with the Unity 6 property name.",
            code: "body.____ = Vector3.zero;",
            accept: ["linearVelocity"],
            explain: "linearVelocity is the Unity 6 name for a Rigidbody's velocity. Setting it to zero stops linear motion immediately; also reset angularVelocity if the body was spinning.",
          },
        ],
      },
    },
    {
      id: "scenes-state-and-data",
      title: "Scenes, state and data",
      summary: "Structure a game around a bootstrap scene with additive loading, keep authored data in ScriptableObjects, coordinate systems with events and a state machine, and save progress as JSON.",
      lessons: [
        {
          id: "scene-management",
          title: "Scene management and the bootstrap pattern",
          objectives: [
            "Load and unload scenes asynchronously in Single and Additive mode",
            "Explain the active scene and when to call SetActiveScene",
            "Choose between DontDestroyOnLoad and a bootstrap scene for persistent systems",
          ],
          body: `A **scene** is a file holding a set of GameObjects: a level, a menu, a loading screen. Small prototypes live in one scene. A finished game needs several, plus a way to move between them without losing the player's settings, score or controls. This lesson shows how Unity 6.7 loads scenes and how to structure a game around a **bootstrap scene**. You need a Unity project with several scenes to try this, because scene loading only happens in Unity.

## Loading scenes asynchronously

\`SceneManager.LoadScene\` loads synchronously, which freezes the game while the scene is read. Prefer **\`SceneManager.LoadSceneAsync\`**, which loads in the background and returns an \`AsyncOperation\`. You can await it in an \`async Awaitable\` method or \`yield return\` it in a coroutine, and read \`progress\` to drive a loading bar.

The second argument is a **\`LoadSceneMode\`**:

- **\`Single\`** (the default) closes every open scene and opens the new one. Unity also runs \`Resources.UnloadUnusedAssets\` automatically after a single-mode load.
- **\`Additive\`** opens the new scene **alongside** the scenes already loaded. You later remove it with \`SceneManager.UnloadSceneAsync\`.

Scenes must be in the **scene list of the active Build Profile** (**File > Build Profiles**) to be loaded by name or index. The 6.7 Scripting API states that calling \`LoadSceneAsync\` with an invalid scene name or build index throws an exception, so a typo fails loudly rather than silently.

When several scenes are open, one is the **active scene**. New objects created with \`Instantiate\` go into the active scene, and the active scene's lighting settings are used. An additively loaded scene does **not** become active automatically, so call \`SceneManager.SetActiveScene\` once it has loaded. The active scene does not affect which scenes are rendered: everything loaded is drawn.

If you want to finish loading but delay the switch, for example to wait for a "Press any key" prompt, set \`allowSceneActivation\` to \`false\`. Unity then holds \`progress\` at 0.9 and \`isDone\` stays false until you set it back to \`true\`. While it is held, later scene operations wait in a queue, so do not leave it false by accident.

## Keeping objects alive: DontDestroyOnLoad

A single-mode load destroys everything from the old scenes. **\`Object.DontDestroyOnLoad(gameObject)\`** moves a **root** GameObject into a special scene that survives loads. It only works on root objects (or components on root objects). It is the classic way to keep a music player or a game manager alive.

Its weaknesses are well known: if the scene containing the manager is loaded again, you get a second copy unless you guard against it, and objects in the special scene are easy to forget. The guard looks like this:

\`\`\`csharp
using UnityEngine;

public class MusicPlayer : MonoBehaviour
{
    static MusicPlayer instance;

    void Awake()
    {
        if (instance != null && instance != this)
        {
            Destroy(gameObject);   // a copy already survives from an earlier scene
            return;
        }
        instance = this;
        DontDestroyOnLoad(gameObject);
    }
}
\`\`\`

A static field such as \`instance\` also survives between Play sessions in the Editor (Module 1). This guard still works, because Unity treats a destroyed object as equal to \`null\`.

## The bootstrap pattern

An alternative that avoids most \`DontDestroyOnLoad\` problems is a **bootstrap scene**. It is first in the Build Profile's scene list, contains your persistent systems (game flow, settings, save service, audio), and **stays loaded for the whole session**. Content scenes such as the main menu and levels are loaded **additively** on top of it and swapped one at a time.

Benefits:

- Persistent objects exist exactly once, because the bootstrap scene is loaded exactly once.
- Each level scene contains only level content, so designers can open and edit it without managers getting in the way.
- Swapping content is explicit: unload the old scene, load the new one, set it active.

The cost is that pressing Play in a level scene on its own no longer starts the full game. Either open the bootstrap scene before pressing Play, or write level scripts that cope when the bootstrap systems are missing.

:::example Worked example: a bootstrap flow for a three-level courier game
The \`Bootstrap\` scene holds one \`RouteFlow\` object. It loads the menu on start and swaps content scenes on request.

\`\`\`csharp
using UnityEngine;
using UnityEngine.SceneManagement;

public class RouteFlow : MonoBehaviour
{
    [SerializeField] string menuScene = "MainMenu";
    string currentContent;
    bool loading;

    void Start() => SwapToAsync(menuScene).LogExceptionsAndForget();

    public void PlayLevel(string sceneName)
    {
        if (!loading) SwapToAsync(sceneName).LogExceptionsAndForget();
    }

    async Awaitable SwapToAsync(string sceneName)
    {
        loading = true;
        try
        {
            if (!string.IsNullOrEmpty(currentContent))
            {
                await SceneManager.UnloadSceneAsync(currentContent);
                currentContent = null;   // it is gone, even if the next load fails
            }

            AsyncOperation load = SceneManager.LoadSceneAsync(sceneName, LoadSceneMode.Additive);
            while (!load.isDone)
            {
                Debug.Log($"Loading {sceneName}: {load.progress:P0}");
                await Awaitable.NextFrameAsync();
            }

            SceneManager.SetActiveScene(SceneManager.GetSceneByName(sceneName));
            currentContent = sceneName;
        }
        finally
        {
            loading = false;
        }
    }
}
\`\`\`

The \`loading\` flag ignores double clicks on a level button; without it, two loads could overlap and leave two levels open. Clearing \`currentContent\` matters when a scene name is wrong: the load throws, and without that line the next request would try to unload a scene that has already gone. In the Build Profile, the scene list order is \`Bootstrap\`, \`MainMenu\`, \`Level1\`, \`Level2\`, \`Level3\`, so a build always starts in the bootstrap scene.
:::

You can open several scenes in the editor at once too: drag a second scene into the Hierarchy to edit them together, which mirrors additive loading at runtime.

:::tip Try it in Unity
Set up \`Bootstrap\`, a menu and one level with \`RouteFlow\`. Load the level, then ask for a misspelt scene name, then load the level again.

**Pass:** the Hierarchy shows \`Bootstrap\` plus one content scene, the misspelt name logs an exception, and the last load still works.
:::

## Common mistakes

- **Loading a scene that is not in the Build Profile's scene list.** It throws. Add every scene you load by name.
- **Forgetting \`SetActiveScene\` after an additive load.** Objects spawned at runtime then appear in the bootstrap scene and survive when the level unloads.
- **Duplicate managers.** A \`DontDestroyOnLoad\` object in a scene that is loaded twice creates two copies. Guard in \`Awake\`, or use a bootstrap scene.
- **Calling \`DontDestroyOnLoad\` on a child object.** It only works on root GameObjects.
- **Leaving \`allowSceneActivation\` false.** Progress stops at 0.9 and other scene operations queue behind it.
- **Starting two loads at once.** Ignore requests while a load is running.`,
          keyTerms: [
            {
              term: "Active scene",
              definition: "The scene that receives newly instantiated objects and provides lighting settings.",
            },
            {
              term: "AsyncOperation",
              definition: "The handle returned by asynchronous loads, with progress, isDone and allowSceneActivation.",
            },
            {
              term: "Bootstrap scene",
              definition: "A first scene that holds persistent systems and stays loaded while content scenes are swapped additively.",
            },
            {
              term: "DontDestroyOnLoad",
              definition: "Moves a root GameObject into a special scene that survives single-mode scene loads.",
            },
          ],
          exercise: {
            type: "order",
            title: "Swap a level from the bootstrap scene",
            prompt: "Put the steps that RouteFlow from the worked example takes to swap a level in order, starting when a level button is pressed.",
            items: [
              "Ignore the request if a load is already running",
              "Unload the current content scene with UnloadSceneAsync",
              "Start LoadSceneAsync with LoadSceneMode.Additive",
              "Wait until the load operation is done, updating the progress display",
              "Call SceneManager.SetActiveScene on the newly loaded scene",
              "Remember the new scene name as the current content",
            ],
            explain: "Guarding against overlapping loads comes first. The old content is unloaded, the new scene is loaded additively and awaited, and only a fully loaded scene can be made active. Recording it last means the next swap knows what to unload.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Levels load additively on top of a Bootstrap scene. Parcels spawned with Instantiate during Level1 are still floating in the air after the player returns to the menu and Level1 is unloaded.",
              prompt: "What is the most likely cause?",
              options: [
                "UnloadSceneAsync only unloads static objects",
                "Instantiate always places objects in the DontDestroyOnLoad scene",
                "Level1 was never set as the active scene",
                "The parcels need DontDestroyOnLoad(false) to be cleaned up",
              ],
              answer: 2,
              feedback: [
                "Unloading a scene destroys every object in it, static or not.",
                "Instantiate uses the active scene unless you give it a parent.",
                "Correct: new objects go into the active scene, which stayed Bootstrap.",
                "There is no such overload; objects are simply destroyed with their scene.",
              ],
              explain: "An additively loaded scene does not become active automatically. Objects created by scripts go into the active scene, so call SetActiveScene after the load to make runtime spawns belong to the level.",
            },
            {
              type: "single",
              prompt: "You call `DontDestroyOnLoad(gameObject)` from a script on a child of the `Systems` object. What happens?",
              options: [
                "Nothing: it only works on root GameObjects",
                "Only the child survives, detached from its parent",
                "The child and its parent both survive the next scene load",
                "Unity copies the child into every scene that loads later",
              ],
              answer: 0,
              feedback: [
                "Correct: DontDestroyOnLoad only works on root GameObjects or components on them.",
                "Unity does not detach the object for you.",
                "The call does not climb to the parent.",
                "Nothing is copied; the object would be moved, not duplicated.",
              ],
              explain: "The Scripting API states that DontDestroyOnLoad only works for root GameObjects or components on root GameObjects. Call it on the root, or move the object to the root first.",
            },
          ],
          takeaways: [
            "Use LoadSceneAsync; Single replaces open scenes, Additive adds to them.",
            "After an additive load, call SetActiveScene so runtime spawns belong to the new scene.",
            "Every scene you load must be in the active Build Profile's scene list.",
            "A bootstrap scene that stays loaded is a robust alternative to DontDestroyOnLoad managers.",
          ],
        },
        {
          id: "scriptableobjects-events-state",
          title: "ScriptableObjects, events and a game state machine",
          objectives: [
            "Create ScriptableObject data assets and treat them as read-only at runtime",
            "Connect distant systems with C# events and ScriptableObject event channels",
            "Implement a game state machine with explicit allowed transitions",
          ],
          body: `As a game grows, the hardest problems stop being "how do I move this?" and become "where does this value live?" and "who needs to know when this happens?". Unity's answer to the first is often a **ScriptableObject**; the answer to the second is an **event**, either a plain C# event or a ScriptableObject **event channel**. On top of both sits a small **game state machine** that says what the game is doing right now. Why state machines and event buses help is explained in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming); this lesson builds them in Unity. Create the assets and scripts in your own Unity project as you read.

## ScriptableObjects as data assets

A ScriptableObject is a class you derive from \`ScriptableObject\` instead of \`MonoBehaviour\`. Its instances are **assets** in the Project window, not components on GameObjects. Add \`[CreateAssetMenu]\` and designers can create one from the Create menu, then edit it in the Inspector like any component.

Unity's Manual highlights the main benefit: if a prefab stores unchanging data in a MonoBehaviour, every instance carries its own copy; if it references a ScriptableObject instead, there is one copy in memory, shared by every user. That makes ScriptableObjects ideal for **level definitions, tuning tables, item stats and difficulty presets**.

\`\`\`csharp
using UnityEngine;

[CreateAssetMenu(fileName = "Route", menuName = "Courier/Route Data")]
public class RouteData : ScriptableObject
{
    [SerializeField] string displayName = "Harbour Loop";
    [SerializeField, Min(10f)] float timeLimit = 90f;
    [SerializeField, Min(1)] int parcels = 3;

    public string DisplayName => displayName;
    public float TimeLimit => timeLimit;
    public int Parcels => parcels;
}
\`\`\`

The read-only properties are deliberate. The Manual is clear that **in a built player you can only read data from ScriptableObject assets**; nothing you change at runtime is saved back. In the editor, the opposite surprise awaits: a change made to an asset in Play mode is **not** reverted when you stop, unlike changes to scene objects. Treat these assets as read-only at runtime and keep changing values (the time left, the parcels delivered) in ordinary objects.

## Event channels: ScriptableObjects as messengers

A ScriptableObject can hold behaviour too. An **event channel** is a ScriptableObject that exposes a C# event and a method to raise it. Senders and listeners both reference the *same asset*, so neither needs a reference to the other, and they can even live in different scenes.

\`\`\`csharp
using System;
using UnityEngine;

[CreateAssetMenu(menuName = "Courier/Events/Message Channel")]
public class MessageChannel : ScriptableObject
{
    public event Action<string> Raised;
    public void Raise(string message) => Raised?.Invoke(message);
}
\`\`\`

A drop zone in \`Level2\` raises \`Announcements\` with "Delivered to zone B"; a caption label in the HUD scene listens to the same \`Announcements\` asset. You can add a sound player or an analytics logger later without touching the drop zone.

Two cautions: channels make data flow less visible (search for the asset's usages when debugging), and an event's subscribers stay subscribed until they unsubscribe, so the \`OnEnable\`/\`OnDisable\` pairing from Module 1 matters even more. In the Editor, a handler left on a channel asset can even survive into the next Play session.

## C# events or channels?

Use a **plain C# event** when the listener naturally has a reference to the sender, such as a HUD on the same prefab as the session it displays. Use a **channel** when sender and listener are far apart, in different scenes or prefabs, or when designers should choose the wiring in the Inspector.

## A game state machine

Many bugs in small games come from contradictory flags: \`isPaused\`, \`isLoading\`, \`isGameOver\` all true at once. A **finite state machine** replaces the flags with one current state and an explicit list of allowed transitions.

:::example Worked example: a route state machine in plain C#
Keep the state machine as a plain C# class (not a MonoBehaviour) so it can be unit tested in Module 6. A MonoBehaviour owns it and reacts to its \`Changed\` event.

\`\`\`csharp
using System;
using System.Collections.Generic;

public enum RouteState { Menu, Loading, Driving, Paused, Delivered, TimedOut }

public class RouteStateMachine
{
    static readonly Dictionary<RouteState, RouteState[]> allowed = new Dictionary<RouteState, RouteState[]>
    {
        { RouteState.Menu, new[] { RouteState.Loading } },
        { RouteState.Loading, new[] { RouteState.Driving } },
        { RouteState.Driving, new[] { RouteState.Paused, RouteState.Delivered, RouteState.TimedOut } },
        { RouteState.Paused, new[] { RouteState.Driving, RouteState.Loading } },
        { RouteState.Delivered, new[] { RouteState.Loading } },
        { RouteState.TimedOut, new[] { RouteState.Loading } },
    };

    public RouteState Current { get; private set; } = RouteState.Menu;
    public event Action<RouteState, RouteState> Changed;

    public bool TryChange(RouteState next)
    {
        if (Array.IndexOf(allowed[Current], next) < 0) return false;
        RouteState previous = Current;
        Current = next;
        Changed?.Invoke(previous, next);
        return true;
    }
}
\`\`\`

The pause button calls \`TryChange(RouteState.Paused)\`. If the player presses it during a loading screen, the call returns \`false\` and nothing happens, instead of pausing a level that does not exist yet. The owning MonoBehaviour subscribes to \`Changed\` and does the Unity-side work: setting \`Time.timeScale\`, switching action maps, showing panels.
:::

The capstone uses exactly this split: plain C# classes for rules (\`GameStateMachine\`, \`DeliveryTimer\`, \`ScoreCalculator\`), ScriptableObjects for authored data (\`LevelData\`) and channels (\`StringEventChannel\`), and thin MonoBehaviours that connect them to the scene.

:::tip Try it in Unity
Create two \`RouteData\` assets. Write a MonoBehaviour that copies \`TimeLimit\` into its own field in \`Start\` and counts that field down.

**Pass:** the field falls in the Inspector while you play, and both assets still have their original values after you stop.
:::

## Common mistakes

- **Writing runtime state into a ScriptableObject asset.** In the editor the change sticks after Play mode; in a build it is never saved. Keep runtime values in plain objects or MonoBehaviours.
- **Public mutable fields on data assets.** Any script can change a shared value for everyone. Use private serialized fields with read-only properties.
- **Channels with no unsubscription.** A destroyed listener is still referenced by the asset's event. Unsubscribe in \`OnDisable\`.
- **Using channels for everything.** When two components sit on the same prefab, a direct reference or C# event is simpler to follow.
- **Boolean soup instead of states.** If you are adding a fourth \`is...\` flag, replace them with a state enum and allowed transitions.
- **Making the state machine a MonoBehaviour.** It then needs a scene to test. Keep the rules in plain C#.`,
          keyTerms: [
            {
              term: "CreateAssetMenu",
              definition: "Attribute that adds a ScriptableObject type to the Create menu.",
            },
            {
              term: "Event channel",
              definition: "A ScriptableObject asset exposing an event that senders raise and listeners subscribe to.",
            },
            {
              term: "Finite state machine",
              definition: "A model with one current state and a defined set of allowed transitions.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Where should it live?",
            prompt: "Sort each piece of the courier game into the kind of object that should hold it.",
            categories: ["ScriptableObject asset", "Plain C# class", "MonoBehaviour on a GameObject"],
            items: [
              {
                text: "Each level's time limit and parcel count, tuned by designers",
                category: "ScriptableObject asset",
              },
              {
                text: "An Announcements channel shared by drop zones and the HUD",
                category: "ScriptableObject asset",
              },
              {
                text: "The rules for which game states may follow which",
                category: "Plain C# class",
              },
              {
                text: "The score formula used by the results screen and by tests",
                category: "Plain C# class",
              },
              {
                text: "Detecting when the courier enters a drop zone",
                category: "MonoBehaviour on a GameObject",
              },
              {
                text: "Updating the on-screen timer label every frame",
                category: "MonoBehaviour on a GameObject",
              },
            ],
            explain: "Authored, shared data and cross-scene messengers suit ScriptableObject assets. Pure rules with no scene dependency are easiest to test as plain C#. Anything that needs Unity callbacks (physics messages, Update) or scene references is a MonoBehaviour.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A designer plays Level 1 in the editor. Afterwards, the `TimeLimit` value on the Level 1 asset has dropped from 90 to about 0, and every later playtest ends immediately. The countdown script subtracts `Time.deltaTime` from a field on the level's ScriptableObject.",
              prompt: "What should change?",
              options: [
                "Duplicate the asset before every playtest session",
                "Reset the asset's value in OnDestroy when Play mode ends",
                "Mark the asset's field with [NonSerialized] to stop it saving",
                "Count down a copy held by the timer script",
              ],
              answer: 3,
              feedback: [
                "That works around the bug by hand instead of fixing it.",
                "That still writes into shared data during play and fails if the reset never runs.",
                "Then the designer could no longer set the limit in the Inspector at all.",
                "Correct: the asset stays read-only and the changing value lives in the scene object.",
              ],
              explain: "Changes made to ScriptableObject assets during Play mode in the editor are not reverted. Keep authored data read-only and store runtime state elsewhere.",
            },
            {
              type: "single",
              prompt: "When is a ScriptableObject event channel a better choice than a plain C# event?",
              options: [
                "When the listener is a component on the same prefab as the sender",
                "When the sender and listener are in different scenes and should not reference each other",
                "When the event fires every frame and must be as fast as possible",
                "When you want the compiler to check that every listener exists",
              ],
              answer: 1,
              feedback: [
                "A direct reference or C# event is simpler when both sit on one prefab.",
                "Correct: both sides reference the shared asset instead of each other.",
                "A channel adds an indirection; it is not a speed optimisation.",
                "Channels are wired in the Inspector, so the compiler cannot check the wiring.",
              ],
              explain: "Channels shine when sender and listener are far apart, such as a drop zone in a level scene and a caption label in a HUD, because neither needs a reference to the other.",
            },
          ],
          takeaways: [
            "ScriptableObjects store shared authored data once; read them at runtime, do not write to them.",
            "Event channels decouple distant senders and listeners; C# events suit nearby ones.",
            "A state machine with allowed transitions replaces contradictory boolean flags.",
            "Keep rules in plain C#, data in ScriptableObjects and scene wiring in thin MonoBehaviours.",
          ],
        },
        {
          id: "saving-and-loading",
          title: "Saving and loading with JSON",
          objectives: [
            "Serialize save data with JsonUtility and predict which fields are written",
            "Write save files safely to Application.persistentDataPath",
            "Handle missing, corrupted and outdated save files without crashing",
          ],
          body: `Players expect a game to remember their best times, unlocked levels and settings. Unity gives you two built-in tools: **PlayerPrefs** for small preferences and **JsonUtility** plus ordinary file I/O for real save data. This lesson builds a save system that survives the two things that break most first attempts: missing or corrupted files, and changes to the save format between versions. Run the save code in Unity, then open the save folder on your computer to see the file.

## Where save files live

\`Application.persistentDataPath\` is a folder Unity guarantees you can write to, which survives app updates. Its location depends on the platform. On Linux, for example, it is under \`$XDG_CONFIG_HOME/unity3d/<company>/<product>\`, and on the **Web** platform the Scripting API notes that it points into the browser's **IndexedDB** storage rather than a real folder. Never write next to the game's executable or into \`Application.dataPath\`; on many platforms those locations are read-only.

Build paths with \`Path.Combine(Application.persistentDataPath, "save.json")\` rather than gluing strings with slashes, so the separator is right on every platform.

## PlayerPrefs: small settings only

\`PlayerPrefs.SetInt\`, \`SetFloat\` and \`SetString\` store simple values in a platform location: the registry on Windows, a \`.plist\` file on macOS, and up to 1 MB of IndexedDB data on the Web. The Scripting API warns that PlayerPrefs are stored **without encryption**. They suit volume, text size and saved key rebinds. They are a poor fit for structured progress such as a list of best scores per level, which is what JSON files are for.

## JsonUtility: the rules that matter

\`JsonUtility.ToJson(obj)\` turns an object into a JSON string, and \`JsonUtility.FromJson<T>(json)\` builds a new object from one. JsonUtility follows the same rules as the Inspector:

- It serializes **fields, not properties**: public fields, plus private fields marked \`[SerializeField]\`.
- Fields marked \`[NonSerialized]\` are left out.
- Plain classes and structs need the **\`[Serializable]\`** attribute.
- The value you pass must be an object. The Manual states that primitive types and arrays cannot be passed directly; wrap a list inside a class.
- \`ToJson\` produces compact JSON by default; pass \`true\` as the second argument for indented, readable output.

When loading, \`FromJson\` calls the type's parameterless constructor if it has one, which runs field initialisers, then overwrites only the fields present in the JSON. **Fields missing from the file keep their default values.** That is your friend when you add a field in an update: old save files load, and the new field starts at its default. If the input is null or empty, \`FromJson\` returns null. For MonoBehaviours and ScriptableObjects, which \`FromJson\` cannot create, use \`FromJsonOverwrite\` on an existing instance.

:::example Worked example: best times for a delivery game
The save file holds a format version and the best result for each route.

\`\`\`csharp
using System;
using System.Collections.Generic;
using System.IO;
using UnityEngine;

[Serializable]
public class RouteBest
{
    public string routeId;
    public int score;
}

[Serializable]
public class CourierSave
{
    public const int CurrentVersion = 2;
    public int version = CurrentVersion;
    public List<RouteBest> bests = new List<RouteBest>();
}

public static class CourierSaveFile
{
    static string FilePath => Path.Combine(Application.persistentDataPath, "courier-save.json");
    static string BackupPath => FilePath + ".bak";

    // False when Load found a file that must not be overwritten.
    public static bool CanSave { get; private set; } = true;

    // Returns false when nothing was saved, so the caller can tell the player.
    public static bool Save(CourierSave data)
    {
        if (!CanSave) return false;
        string temp = FilePath + ".tmp";
        try
        {
            File.WriteAllText(temp, JsonUtility.ToJson(data, true));
            // Swap the finished file in. The previous save becomes the backup.
            if (File.Exists(FilePath)) File.Replace(temp, FilePath, BackupPath);
            else File.Move(temp, FilePath);
            return true;
        }
        catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
        {
            Debug.LogWarning($"Could not save: {e.Message}");
            return false;
        }
    }

    public static CourierSave Load()
    {
        CanSave = true;
        return Read(FilePath) ?? Read(BackupPath) ?? new CourierSave();
    }

    // Returns null when this path holds no save we can use.
    static CourierSave Read(string path)
    {
        if (!File.Exists(path)) return null;
        try
        {
            CourierSave data = JsonUtility.FromJson<CourierSave>(File.ReadAllText(path));
            if (data != null && data.version > CourierSave.CurrentVersion)
            {
                CanSave = false;   // written by a newer version of the game
                return null;
            }
            if (data != null)
            {
                data.bests ??= new List<RouteBest>();
                return data;
            }
        }
        catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
        {
            CanSave = false;       // the file may be fine but locked
            Debug.LogWarning($"Could not open {path}: {e.Message}");
            return null;
        }
        catch (Exception e)
        {
            Debug.LogWarning($"Damaged save {path}: {e.Message}");
        }
        MoveAside(path);
        return null;
    }

    static void MoveAside(string path)
    {
        try
        {
            File.Copy(path, path + ".damaged", true);
            File.Delete(path);
        }
        catch (Exception e)
        {
            CanSave = false;
            Debug.LogWarning($"Could not move {path}: {e.Message}");
        }
    }
}
\`\`\`

Five defensive choices make this robust:

- **Write, then swap.** A crash while writing damages only the temporary file. \`File.Replace\` then swaps the finished file in and keeps the previous save as a backup. Copying the temporary file over the save would not be safe, because a crash halfway through the copy would damage your only good save.
- **Fall back.** \`Load\` tries the backup if the main file is missing or damaged, and starts fresh only if neither works.
- **Never save over a file you could not read.** A damaged file is moved aside. If the file is locked or comes from a *newer* version of the game, it stays where it is and \`CanSave\` turns false. Check \`CanSave\` after loading and tell the player that progress will not be saved.
- **Report a failed save.** The disk can be full, or another program can lock the file. \`Save\` then returns false instead of throwing, so the code after it, such as the results screen, still runs. Show "Progress was not saved" and try again at the next checkpoint.
- **Store a version.** The \`version\` field lets a future update recognise version 1 files and migrate them, for example by converting old scores.

The Scripting API does not document which exception type malformed JSON produces, so the loader catches broadly at this one boundary where untrusted text enters the game. Test the swap on every platform you ship, including the Web.
:::

## When to save

Save at natural checkpoints: when a level ends, when settings are closed, and when the player quits to the menu. Avoid saving every frame; file writes are slow and wear storage. On mobile, the operating system may close a backgrounded app without warning, so do not rely on \`OnDestroy\` or quitting to save; the \`OnDestroy\` documentation warns it may not be called in that case.

## Keep the data separate from the game objects

Notice that \`CourierSave\` is a plain class, not a MonoBehaviour. Game code updates it (\`TryRecord\` in the capstone), and a save service writes it. That separation means you can test the save logic without a scene, and change how it is stored (a file today, a cloud service later) without touching gameplay.

:::tip Try it in Unity
Save twice with different scores. Open \`courier-save.json\`, replace its contents with \`{not json\`, and call \`Load\`.

**Pass:** the Console shows a warning, the scores from the first save come back, and a \`.damaged\` file sits beside the save.
:::

## Common mistakes

- **Expecting properties to be saved.** JsonUtility only writes fields. A \`public int Score { get; set; }\` is silently skipped.
- **Forgetting \`[Serializable]\`.** Nested plain classes without it are left out of the JSON.
- **Passing a list or array straight to \`ToJson\`.** Wrap it in a class with a list field.
- **Writing to \`Application.dataPath\`.** Use \`persistentDataPath\`.
- **Crashing on a bad file.** Handle missing, empty and malformed files, and files from newer versions.
- **Starting fresh, then saving over the old file.** The next checkpoint destroys progress that might have been recovered. Move the file aside or stop saving.
- **Putting progress in PlayerPrefs.** Keep PlayerPrefs for small preferences; it is unencrypted and not meant for structured data.
- **No version number.** Without one, a format change in an update can make every existing save unreadable.`,
          keyTerms: [
            {
              term: "persistentDataPath",
              definition: "A writable, per-user folder that survives updates; IndexedDB-backed on the Web platform.",
            },
            {
              term: "JsonUtility",
              definition: "Unity's JSON serializer; follows Inspector serialization rules (fields, not properties).",
            },
            {
              term: "Save format version",
              definition: "A number stored in the save file so newer builds can recognise and migrate older files.",
            },
          ],
          exercise: {
            type: "predict",
            title: "What does ToJson write?",
            language: "csharp",
            code: `using System;
using UnityEngine;

[Serializable]
public class RouteRecord
{
    public string routeId = "harbour-loop";
    public int bestScore = 420;
    [SerializeField] int attempts = 3;
    int seed = 99;
    public int Stars { get; set; } = 2;
    [NonSerialized] public float lastTime = 61.5f;

    public int Seed => seed;
}

public class RecordDemo : MonoBehaviour
{
    void Start()
    {
        Debug.Log(JsonUtility.ToJson(new RouteRecord()));
    }
}`,
            prompt: "What does the Console show? Type the JSON exactly as ToJson produces it (compact format, no spaces).",
            accept: [
              "{\"routeId\":\"harbour-loop\",\"bestScore\":420,\"attempts\":3}",
              "{\"routeId\": \"harbour-loop\", \"bestScore\": 420, \"attempts\": 3}",
            ],
            explain: "JsonUtility writes serializable fields in declaration order: the two public fields and the private field marked [SerializeField]. The plain private field seed is not serialized, the Stars property is skipped because Unity serializes fields only, and lastTime is excluded by [NonSerialized]. Without the second argument, ToJson produces compact output.",
          },
          check: [
            {
              type: "single",
              prompt: "Where should a desktop and web game write its save file?",
              options: [
                "Path.Combine(Application.dataPath, \"save.json\")",
                "Into a PlayerPrefs string, to avoid file access",
                "Path.Combine(Application.persistentDataPath, \"save.json\")",
                "Next to the executable, so players can find it",
              ],
              answer: 2,
              feedback: [
                "dataPath is the game's own data folder and is read-only on many platforms.",
                "PlayerPrefs is unencrypted and meant for small preferences; the Web limit is 1 MB.",
                "Correct: persistentDataPath is writable and survives updates; on the Web it maps to IndexedDB.",
                "Install folders are often read-only and are replaced by updates.",
              ],
              explain: "Application.persistentDataPath is the platform-appropriate writable location. Combine it with a file name using Path.Combine.",
            },
            {
              type: "scenario",
              scenario: "Version 1.1 of your game adds `public bool tutorialDone = false;` to the save class, which has no constructors. A player loads a save written by version 1.0, which has no `tutorialDone` entry.",
              prompt: "What happens when FromJson reads the old file?",
              options: [
                "The object loads and tutorialDone keeps its initial value, false",
                "FromJson returns null because the formats differ",
                "FromJson throws because the JSON is missing a field",
                "tutorialDone is set to true because missing booleans default to true",
              ],
              answer: 0,
              feedback: [
                "Correct: initialisers run, then only fields present in the JSON are overwritten.",
                "FromJson returns null only for null or empty input.",
                "Missing fields are not an error for JsonUtility.",
                "Missing fields keep their initialiser or C# default; for bool that is false.",
              ],
              explain: "FromJson runs the parameterless constructor (and so field initialisers) when one exists, then overwrites only the fields in the JSON. New fields therefore start at their defaults when an old file is loaded.",
            },
            {
              type: "fill",
              prompt: "JsonUtility follows Inspector serialization rules, so it writes ____ but not properties.",
              accept: ["fields", "serializable fields", "serialized fields"],
              explain: "Unity's serializer, and so JsonUtility, writes fields (public ones and private ones marked [SerializeField]). Properties are ignored.",
            },
          ],
          takeaways: [
            "Write saves to Application.persistentDataPath; keep PlayerPrefs for small settings.",
            "JsonUtility writes serializable fields only, needs [Serializable] on plain classes, and cannot take arrays directly.",
            "Write to a temporary file, swap it in and keep a backup; never save over a file you could not read.",
            "Store a version number so future builds can migrate old saves.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Level2 is loaded with LoadSceneMode.Additive while Bootstrap is open. Which statement is true straight after the load completes?",
            options: [
              "Only the active scene is rendered, so Level2 is invisible",
              "Bootstrap is unloaded because only one scene can be open at a time",
              "Level2 becomes the active scene automatically when it finishes",
              "Bootstrap is still the active scene until you call SetActiveScene",
            ],
            answer: 3,
            feedback: [
              "All loaded scenes render; the active scene only affects new objects and lighting settings.",
              "Additive mode keeps every open scene; that is its purpose.",
              "The Scripting API says the first scene stays active after an additive load.",
              "Correct: additive loading keeps the first scene active.",
            ],
            explain: "When a scene is added additively, the previously active scene stays active. Call SetActiveScene to switch.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "After one playtest in the editor, the route's time limit asset holds a lower value than the designer set, and the timer never counts down. Click the line with the bug.",
            code: `using UnityEngine;

public class RouteTimer : MonoBehaviour
{
    [SerializeField] RouteLimits limits;   // shared ScriptableObject asset
    float remaining;

    void Start() => remaining = limits.timeLimit;

    void Update()
    {
        limits.timeLimit -= Time.deltaTime;
        if (remaining <= 0f) Debug.Log("Out of time");
    }
}`,
            answerLine: 12,
            fix: "        remaining -= Time.deltaTime;",
            explain: "The script counts down the shared asset instead of its own copy, so the asset is changed (and not reverted after Play mode) while `remaining` never moves. Count down the local field.",
          },
          {
            type: "multi",
            prompt: "This class is passed to JsonUtility.ToJson. Which members appear in the JSON? `[Serializable] class Profile { public string name; [SerializeField] int level; int coins; public int Gems { get; set; } [NonSerialized] public float playTime; }` Select all that apply.",
            options: ["name", "level", "coins", "Gems", "playTime"],
            answers: [0, 1],
            feedback: [
              "Correct: public fields are serialized.",
              "Correct: private fields marked [SerializeField] are serialized.",
              "A private field without [SerializeField] is skipped.",
              "Properties are never serialized by JsonUtility.",
              "[NonSerialized] excludes a field even when it is public.",
            ],
            explain: "JsonUtility serializes public fields and [SerializeField] private fields, skips other private fields and all properties, and honours [NonSerialized].",
          },
          {
            type: "scenario",
            scenario: "A tester's laptop lost power while the game was saving. On restart the save file contains only half of its JSON, and the game crashes on the title screen.",
            prompt: "Which pair of changes prevents both the corruption and the crash?",
            options: [
              "Save every frame so the file is always recent, and wrap Update in try/catch",
              "Write to a temporary file, swap it in and keep a backup, then load inside try/catch with fallbacks",
              "Store the save in PlayerPrefs instead, which cannot be corrupted",
              "Compress the JSON so it writes in less time, and delete the save file whenever loading fails for any reason",
            ],
            answer: 1,
            feedback: [
              "Saving every frame makes interrupted writes more likely, not less.",
              "Correct: a crash while writing damages only the temporary file, and the loader can use the backup or start fresh.",
              "PlayerPrefs is for small settings and gives no such guarantee.",
              "Faster writes shrink the window but do not remove it, and deleting progress on any error is harsh.",
            ],
            explain: "The save is written to a temporary file and swapped in only when it is complete, and the previous save is kept as a backup. Defensive loading then turns an unreadable file into a fall back to the backup, or a fresh start, instead of a crash.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Fill the blank so Level2 opens alongside the Bootstrap scene instead of replacing it.",
            code: "await SceneManager.LoadSceneAsync(\"Level2\", LoadSceneMode.____);",
            accept: ["Additive"],
            explain: "LoadSceneMode.Additive keeps the scenes already open. Single (the default) would close Bootstrap.",
          },
          {
            type: "short",
            prompt: "Your team must keep a settings service and a music player alive across level changes. Compare using DontDestroyOnLoad with using a bootstrap scene and additive loading.",
            modelAnswer: "DontDestroyOnLoad moves a root object into a special scene that survives single-mode loads. It is quick to add but can create duplicates when the scene containing the object loads again, so each manager needs a guard in Awake, and the persistent objects are easy to lose track of. A bootstrap scene is loaded once and stays open; levels and menus are loaded additively and swapped, so persistent systems exist exactly once and level scenes contain only level content. The cost is that you must start from the bootstrap scene (or make levels tolerate missing systems) and remember to call SetActiveScene after each additive load.",
            keyPoints: [
              "DontDestroyOnLoad only works on root objects and needs a duplicate guard",
              "A bootstrap scene is loaded once, so its systems exist exactly once",
              "Content scenes are loaded additively and swapped; SetActiveScene is needed",
              "Playing a level scene on its own needs a fallback or starting from Bootstrap",
            ],
          },
        ],
      },
    },
    {
      id: "animation-and-ui",
      title: "Animation and UI",
      summary: "Drive Animator Controllers from gameplay, add code tweens, and build a scalable UI Toolkit HUD and menus that work with keyboard, gamepad and mouse.",
      lessons: [
        {
          id: "animator-controllers",
          title: "Animator Controllers, blend trees and tweens",
          objectives: [
            "Build an Animator Controller with parameters, transitions and a 1D blend tree",
            "Drive Animator parameters from scripts using hashed names",
            "Choose between an Animator and a code tween for a given effect",
          ],
          body: `Animation is how a game tells the player what is happening: the courier leaning into a turn, a drop zone flashing when a parcel lands, a menu sliding in. Unity's main tool for character and object animation is the **Animator** component driven by an **Animator Controller**. For small UI and feedback effects, a few lines of code are often simpler. This lesson covers both, and where the line between them falls. The design reasons for feedback ("juice") are covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). You build the clips and controllers in the windows of the Unity Editor, not on this page.

## Clips, controllers and the Animator

- An **Animation Clip** stores keyframed changes to properties over time: position, rotation, scale, material colours, even script fields. You record clips in the **Animation window** or import them with a model.
- An **Animator Controller** is an asset containing a **state machine**. Each **state** usually plays one clip. **Transitions** connect states.
- The **Animator** component on a GameObject plays a controller. Several objects can share one controller, each with its own current state.

You edit controllers in the **Animator window**. The **default state**, shown in brown, is where the state machine starts; right-click another state and choose **Set As Default** to change it.

## Parameters: how scripts talk to the Animator

Scripts usually do not pick states directly, although \`Animator.Play\` and \`Animator.CrossFade\` can. They set **parameters**, and transitions react to them. The Manual lists four types:

| Type | Use | Script call |
|---|---|---|
| Float | Continuous values such as speed or lean | \`SetFloat\` |
| Int | A small set of numbered modes | \`SetInteger\` |
| Bool | On/off states such as "boosting" | \`SetBool\` |
| Trigger | One-off events such as "bumped"; reset automatically when a transition consumes it | \`SetTrigger\` / \`ResetTrigger\` |

Parameter names are strings, which are slow to look up and easy to mistype. Convert each name once with \`Animator.StringToHash\` and pass the integer instead.

## Transitions

Select a transition arrow to see its settings in the Inspector:

- **Conditions**: parameter tests such as \`Speed > 0.1\` or the \`Bumped\` trigger. All conditions must be true.
- **Has Exit Time**: if ticked, the transition can only happen once the current state reaches its exit time (a normalised point in the clip, such as 0.9 for 90%). For reactions to gameplay, such as a bump, untick it so the animation responds immediately.
- **Transition Duration**: how long the two states cross-fade. Short durations feel snappy; long ones feel floaty.

## Blend trees

A **blend tree** is a special state that mixes several clips by parameter value instead of switching between them. A **1D** blend tree uses one parameter: at \`Speed = 0\` the courier plays "Idle hover", at \`Speed = 1\` it plays "Cruise", and in between it blends the two. **2D** blend trees use two parameters, such as forward speed and turn rate. Blend trees avoid a tangle of transitions for continuous motion.

## Animation events

An **Animation Event** calls a method at a specific time in a clip. The method must be on a script attached to the same GameObject as the Animator, and it may take at most one parameter (a float, int, string, object reference or \`AnimationEvent\`). Events are useful for syncing sounds or effects to frames, such as playing a "thunk" exactly when the drop zone's lid closes.

:::example Worked example: driving the courier's Animator
The courier controller has a 1D blend tree on \`Speed\` (idle to cruise), a \`Bumped\` trigger that plays a short wobble from Any State, and an animation event on the wobble clip. The courier has two objects: a root with the Rigidbody and \`CourierAnimation\`, and a child called \`Model\` with the Animator and \`WobbleEvents\`. Drag \`Model\` into the \`animator\` field.

\`\`\`csharp
using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
public class CourierAnimation : MonoBehaviour
{
    static readonly int SpeedId = Animator.StringToHash("Speed");
    static readonly int BumpedId = Animator.StringToHash("Bumped");

    [SerializeField] Animator animator;
    [SerializeField] float topSpeed = 12f;

    Rigidbody body;

    void Awake() => body = GetComponent<Rigidbody>();

    void Update()
    {
        Vector3 flat = body.linearVelocity;
        flat.y = 0f;
        float normalised = Mathf.Clamp01(flat.magnitude / topSpeed);
        // Damped: the parameter eases towards the target over 0.15 s instead of snapping.
        animator.SetFloat(SpeedId, normalised, 0.15f, Time.deltaTime);
    }

    void OnCollisionEnter(Collision collision)
    {
        if (collision.relativeVelocity.magnitude > 4f) animator.SetTrigger(BumpedId);
    }
}

// On the Model child, beside the Animator.
public class WobbleEvents : MonoBehaviour
{
    [SerializeField] AudioSource wobbleSound;

    // Called by an Animation Event placed on the wobble clip's first frame.
    public void PlayWobbleSound() => wobbleSound.Play();
}
\`\`\`

Save the two components in separate files, \`CourierAnimation.cs\` and \`WobbleEvents.cs\`, each with the \`using\` lines it needs. The event method needs its own script because an Animation Event looks only on the Animator's GameObject, and the Animator is on the child so that it does not fight the physics engine for the root.

Because the courier is moved by physics, the script reads the Rigidbody's velocity and turns it into a 0 to 1 value for the blend tree. The damped \`SetFloat\` overload smooths jittery physics values so the blend does not flicker. In the controller, the Any State to Wobble transition uses the \`Bumped\` condition with Has Exit Time unticked, so the wobble starts on the same frame as the hit.
:::

## Simple code tweening

Not everything needs a controller. A score popup that rises and fades, or a button that grows when focused, is a **tween**: a value moving from A to B over time with an easing curve. A coroutine handles this in a few lines:

\`\`\`csharp
using System.Collections;
using UnityEngine;

public class PopIn : MonoBehaviour
{
    [SerializeField] float duration = 0.25f;
    [SerializeField] AnimationCurve ease = AnimationCurve.EaseInOut(0f, 0f, 1f, 1f);

    public IEnumerator Play()
    {
        for (float t = 0f; t < duration; t += Time.unscaledDeltaTime)
        {
            transform.localScale = Vector3.one * ease.Evaluate(t / duration);
            yield return null;
        }
        transform.localScale = Vector3.one;   // land exactly on the final value
    }
}
\`\`\`

\`AnimationCurve\` gives designers a curve to shape in the Inspector, and \`Evaluate\` reads it. Using unscaled time lets UI tweens run while the game is paused. Always set the final value after the loop, because the last frame rarely lands exactly on \`duration\`. For UI Toolkit elements, USS transitions (next lesson) are usually simpler still.

Use an Animator for anything with several states, blending or artist-authored clips. Use code tweens for one-shot, programmatic effects. In both cases, respect a **reduced motion** setting by shortening or skipping non-essential movement (Module 5).

:::tip Try it in Unity
Set up the root and \`Model\` objects and add the Animation Event. Drive into a wall, then move \`WobbleEvents\` to the root and try again.

**Pass:** the sound plays when the script is beside the Animator. On the root it does not, and the Console reports an event with no receiver.
:::

## Common mistakes

- **Typos in parameter names.** \`SetTrigger("bumped")\` changes nothing if the parameter is \`Bumped\`. Look for a Console warning that the parameter does not exist, and use hashed constants.
- **Has Exit Time left on for reactions.** The animation waits for the clip to finish before responding.
- **Triggers that fire later.** A trigger set while no transition can use it stays set until consumed, so the reaction may play unexpectedly later. Call \`ResetTrigger\` when the moment has passed.
- **Animating a physics object's root position.** If clips write the position of a dynamic Rigidbody's own Transform, the Animator and the physics engine both try to move it. Keep the Rigidbody on the root and animate a child model instead.
- **Animation events pointing at missing methods.** The method must exist on a script on the same GameObject as the Animator.
- **Tweens that never finish.** Always assign the end value after the loop.`,
          keyTerms: [
            {
              term: "Animator Controller",
              definition: "An asset holding an animation state machine of states, transitions and parameters.",
            },
            {
              term: "Blend tree",
              definition: "A state that mixes several clips according to one or two parameter values.",
            },
            {
              term: "Has Exit Time",
              definition: "A transition setting that makes the transition wait until the current state reaches its exit time.",
            },
            {
              term: "Tween",
              definition: "A value animated from a start to an end over time, usually shaped by an easing curve.",
            },
          ],
          exercise: {
            type: "match",
            title: "Pick the parameter type",
            prompt: "Match each piece of courier feedback to the Animator parameter type that fits it best.",
            pairs: [
              ["The courier's speed feeding an idle-to-cruise blend", "Float"],
              ["A one-off wobble when the courier hits a wall", "Trigger"],
              ["A glow that stays on for as long as boost is held", "Bool"],
              ["Which of three cargo sizes is loaded, chosen at the start of a route", "Int"],
            ],
            explain: "Continuous values blend with a Float. A one-off event that should reset itself once a transition uses it is a Trigger. An on/off condition that persists is a Bool. A small set of numbered modes is an Int.",
          },
          check: [
            {
              type: "scenario",
              scenario: "The courier's Cruise state has a transition to Wobble with condition `Bumped`. In playtests the wobble starts up to a second after the collision.",
              prompt: "Which transition setting is most likely responsible?",
              options: [
                "Transition Duration is too short",
                "The Bumped parameter should be an Int",
                "Has Exit Time is ticked",
                "The Bumped trigger is being reset too early",
              ],
              answer: 2,
              feedback: [
                "A short cross-fade would make it snappier, not later.",
                "A Trigger is the right type for a one-off event.",
                "Correct: with Has Exit Time ticked the transition cannot fire until the current state reaches its exit time.",
                "A trigger that is reset too early would lose the wobble, not delay it.",
              ],
              explain: "For reactions to gameplay events, untick Has Exit Time so the transition fires as soon as its conditions are met.",
            },
            {
              type: "single",
              prompt: "Why convert Animator parameter names with Animator.StringToHash once and reuse the result?",
              options: [
                "It skips repeated string lookups and centralises the spelling",
                "Hashed ids let SetFloat skip the Animator's state machine entirely",
                "String names only work in the editor, not in builds",
                "Hashing is required before a parameter can be a Trigger",
              ],
              answer: 0,
              feedback: [
                "Correct: the integer id is computed once, and a misspelt constant name will not compile.",
                "The state machine still evaluates transitions as usual.",
                "String overloads work in builds too; they are just slower and typo-prone.",
                "Triggers work with both string and integer overloads.",
              ],
              explain: "StringToHash generates a parameter id from a string. Storing it in a static readonly field avoids repeated lookups and centralises the spelling.",
            },
          ],
          takeaways: [
            "Scripts set Animator parameters; transitions and blend trees decide what plays.",
            "Use hashed parameter ids, and untick Has Exit Time for immediate reactions.",
            "Animation Events call a one-parameter method on a script on the same GameObject.",
            "Use code tweens for small one-shot effects, and always land on the final value.",
          ],
        },
        {
          id: "ui-toolkit-hud",
          title: "A UI Toolkit HUD that scales",
          objectives: [
            "Justify UI Toolkit or uGUI for a project using Unity's feature comparison",
            "Display a UXML layout with a Panel Renderer and update it from C#",
            "Style state changes with USS classes and transitions, without relying on colour alone",
          ],
          body: `Unity 6.7 ships two runtime UI systems: **uGUI** (Unity UI, GameObjects on a Canvas) and **UI Toolkit** (a retained-mode system styled with a CSS-like language). This course uses **UI Toolkit** for the HUD and menus. This lesson explains that choice, then builds a HUD with it. Make the interface files in your own Unity project and check them in the Game view.

## Why UI Toolkit for this course

Unity's own comparison table for 6.7 lists features each system supports. The ones that matter for a small game with accessibility goals:

- **Global styling with USS** (Theme Style Sheets). One stylesheet controls every label and button, so a "large text" option is one rule rather than an edit to every object. \`font-size\` in USS is an **inherited** property: set it on the root and children follow unless they override it.
- **USS transitions** animate style changes such as colour and scale without code. uGUI has no equivalent.
- **Runtime data binding**, the **UI Test Framework** and **on-device profiling** are available for UI Toolkit, not uGUI.
- **Scalable SDF text**, **world-space UI** and a flexible layout engine.

uGUI still has strengths the table records: a built-in **custom navigation order** (in UI Toolkit you write a short callback instead, shown in the next lesson), lit UI in world space, 3D GameObjects inside the UI, and serialized On Click events wired in the Inspector. It also has a decade of tutorials. If your game needs heavily diegetic 3D UI, or designers must set navigation in the Inspector, uGUI is a reasonable choice. For flat HUDs and menus that must scale and restyle cleanly, UI Toolkit is the better fit.

## The pieces

- **UXML**: an XML file describing the element tree (labels, buttons, containers). Edit it in **UI Builder** or as text.
- **USS**: stylesheets with selectors such as \`.hud-label\` or \`#timer-label\`, and pseudo-classes such as \`:hover\` and \`:focus\`.
- **Panel Settings**: an asset deciding how panels render and scale. **Scale with Screen Size** grows and shrinks the UI with resolution, measured against a reference resolution.
- **Panel Renderer**: the 6.7 component that puts a UXML document on screen through a Panel Settings asset. **GameObject > UI Toolkit > Panel Renderer** creates one (and, the first time, a Panel Settings asset with a default theme). The older **UI Document** component is marked obsolete in 6.7 and cannot be added to new GameObjects, though existing ones keep working. Many tutorials still use it, so recognise it, but use Panel Renderer for new work.

## Getting elements from C#

A Panel Renderer does **not** build its visual tree in \`Awake\` or \`OnEnable\`. Instead you register a callback with \`RegisterUIReloadCallback\`; Unity calls it when the UI is ready (before the first \`Update\` if the component is enabled with Panel Settings assigned) and again whenever live reload rebuilds the tree after you edit the UXML. The callback receives a **version** number that only increases when the tree is rebuilt, so you can skip repeat calls.

Inside the callback, query elements with \`root.Q<T>("name")\`, which returns the first match or \`null\`.

:::example Worked example: a delivery HUD
\`Hud.uxml\` contains a timer label, a parcel counter and a hidden caption label:

\`\`\`xml
<ui:UXML xmlns:ui="UnityEngine.UIElements">
    <Style src="Hud.uss" />
    <ui:VisualElement name="hud-root">
        <ui:Label name="timer-label" class="hud-label" text="1:30" />
        <ui:Label name="parcel-label" class="hud-label" text="Parcels 0/3" />
        <ui:Label name="caption-label" class="hud-label" style="display: none;" />
    </ui:VisualElement>
</ui:UXML>
\`\`\`

The controller keeps the labels up to date. The names in its queries must match the UXML exactly.

\`\`\`csharp
using UnityEngine;
using UnityEngine.UIElements;

[RequireComponent(typeof(PanelRenderer))]
public class DeliveryHud : MonoBehaviour
{
    [SerializeField] float lowTimeSeconds = 10f;

    PanelRenderer panelRenderer;
    int uiVersion;
    Label timerLabel, parcelLabel;
    float secondsLeft = 90f;
    int delivered, required = 3;
    int shownSeconds = -1;

    void Awake()
    {
        panelRenderer = GetComponent<PanelRenderer>();
        panelRenderer.RegisterUIReloadCallback(OnUIReload);
    }

    void OnDestroy() => panelRenderer.UnregisterUIReloadCallback(OnUIReload);

    void OnUIReload(PanelRenderer renderer, VisualElement root, int version)
    {
        if (version == uiVersion) return;   // same tree as last time: nothing to do
        uiVersion = version;
        timerLabel = root.Q<Label>("timer-label");
        parcelLabel = root.Q<Label>("parcel-label");
        shownSeconds = -1;                  // new label: fill it in on the next Update
        RefreshParcels();
    }

    public void Deliver()
    {
        delivered++;
        RefreshParcels();
    }

    void Update()
    {
        secondsLeft = Mathf.Max(0f, secondsLeft - Time.deltaTime);
        if (timerLabel == null) return;     // UI not ready yet

        int whole = Mathf.CeilToInt(secondsLeft);
        if (whole == shownSeconds) return;  // same second as last frame: keep the text
        shownSeconds = whole;

        bool low = whole <= lowTimeSeconds;
        timerLabel.text = (low ? "LOW " : "") + $"{whole / 60}:{whole % 60:00}";
        timerLabel.EnableInClassList("timer--low", low);
    }

    void RefreshParcels()
    {
        if (parcelLabel != null) parcelLabel.text = $"Parcels {delivered}/{required}";
    }
}
\`\`\`

Building a string creates garbage, so the code does it only when the number on screen changes, about once a second instead of every frame. Module 6 shows how to measure this.

The matching USS, in \`Hud.uss\`:

\`\`\`css
.hud-label { color: rgb(240, 240, 240); -unity-font-style: bold; }
#timer-label { transition-property: scale, color; transition-duration: 0.2s; }
#timer-label.timer--low { color: rgb(255, 196, 0); scale: 1.15 1.15; }
\`\`\`

Low time is signalled three ways: the "LOW" text, the colour and the scale pulse. A player who cannot distinguish the colours still gets the message. The transition is declared on the element itself, not only on the \`.timer--low\` rule, so it also animates back when the class is removed.
:::

## Styling for scale

Because \`font-size\` is inherited, a text-size setting can set one value on the root element, for example \`root.style.fontSize = 20 * scale\`, and every label that does not set its own size follows. Avoid fixed pixel sizes on individual labels, and give containers room to grow (flex layout, no fixed heights around text) so larger text does not clip.

USS transitions start when a style value changes after the first frame, whether from a pseudo-class such as \`:hover\`, a class added in C#, or an inline style. The Manual warns that a transition defined only on the \`:hover\` rule will not play when the pointer leaves; define it on the base rule.

:::tip Try it in Unity
Build \`Hud.uxml\`, \`Hud.uss\` and \`DeliveryHud\`. Press Play, open **Window > Analysis > Profiler** and look at \`DeliveryHud.Update\` in the CPU Usage Hierarchy.

**Pass:** GC Alloc is 0 B on most frames, with a small amount about once a second. "LOW" appears for the last ten seconds.
:::

## Common mistakes

- **Querying elements in \`Awake\` or \`OnEnable\`.** With Panel Renderer the tree is not ready yet. Use the UI reload callback.
- **Registering handlers on every callback.** Without the version check, re-enabling the component adds the same handlers again, and buttons fire twice.
- **Adding a UI Document component in new 6.7 projects.** It is obsolete; use Panel Renderer.
- **Hard-coded font sizes on every label.** They ignore the text-scale setting. Size text on the root and let it inherit.
- **Colour-only state changes.** Pair colour with text, an icon or a shape.
- **Forgetting the Panel Settings asset.** Without it, nothing renders.`,
          keyTerms: [
            {
              term: "UXML",
              definition: "XML files that describe a UI Toolkit element tree.",
            },
            {
              term: "USS",
              definition: "Unity Style Sheets, a CSS-like language for styling UI Toolkit elements.",
            },
            {
              term: "Panel Settings",
              definition: "An asset that controls how UI Toolkit panels render and scale.",
            },
            {
              term: "UI reload callback",
              definition: "A Panel Renderer callback that runs when the visual tree is ready or rebuilt, with a version number.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which runtime UI system offers it?",
            prompt: "Using Unity 6.7's UI system comparison table, sort each feature by the system that supports it at runtime.",
            categories: ["UI Toolkit only", "uGUI only", "Both"],
            items: [
              {
                text: "USS transitions for animating style changes",
                category: "UI Toolkit only",
              },
              {
                text: "Runtime data binding system",
                category: "UI Toolkit only",
              },
              {
                text: "A built-in setting for custom navigation order",
                category: "uGUI only",
              },
              {
                text: "Displaying 3D GameObjects inside the UI hierarchy",
                category: "uGUI only",
              },
              {
                text: "Input System support",
                category: "Both",
              },
              {
                text: "World-space (3D) rendering of UI",
                category: "Both",
              },
            ],
            explain: "The comparison table marks USS transitions and runtime data binding as UI Toolkit features, custom navigation order and 3D GameObjects in the UI hierarchy as uGUI features, and Input System support and world-space rendering as available in both. In UI Toolkit you can still change navigation, but with your own code.",
          },
          check: [
            {
              type: "debug",
              language: "text",
              prompt: "This HUD throws a NullReferenceException as soon as the scene starts. Click the line that causes it.",
              code: `using UnityEngine;
using UnityEngine.UIElements;

[RequireComponent(typeof(PanelRenderer))]
public class ParcelCounter : MonoBehaviour
{
    Label countLabel;

    void OnEnable()
    {
        var renderer = GetComponent<PanelRenderer>();
        renderer.RegisterUIReloadCallback((r, root, version) => countLabel = root.Q<Label>("count"));
        countLabel.text = "Parcels 0/3";
    }
}`,
              answerLine: 13,
              fix: "        // Set the text inside the reload callback, after countLabel has been assigned.",
              explain: "A Panel Renderer's visual tree is not ready in Awake or OnEnable, so the callback has not run yet and countLabel is still null. Set the text inside the callback (and register in Awake with a version check).",
            },
            {
              type: "single",
              prompt: "A text-size setting should enlarge every HUD label. Which approach fits UI Toolkit best?",
              options: [
                "Loop over every Label each frame and set its font size",
                "Swap to a second UXML file with larger text",
                "Increase the Panel Settings reference resolution",
                "Set font-size on the root; labels inherit it",
              ],
              answer: 3,
              feedback: [
                "That works but fights the styling system and costs time every frame.",
                "Duplicating layouts doubles maintenance for one setting.",
                "That rescales the whole UI, including layout, not just text.",
                "Correct: font-size is inherited, so one value on the root scales all labels that do not override it.",
              ],
              explain: "USS font-size is an inherited property. Set it on the root and avoid fixed sizes on individual labels.",
            },
          ],
          takeaways: [
            "UI Toolkit suits scalable, restylable HUDs and menus; uGUI keeps strengths such as navigation order set in the Inspector.",
            "In Unity 6.7 use the Panel Renderer; the UI Document component is obsolete.",
            "Query elements in the UI reload callback and skip repeat calls with the version number.",
            "Signal state with text, shape or motion as well as colour, and define transitions on the base rule.",
          ],
        },
        {
          id: "menus-pause-navigation",
          title: "Menus, pausing and keyboard and gamepad navigation",
          objectives: [
            "Pause a game with Time.timeScale and predict what keeps running",
            "Build menus that work with keyboard, gamepad and mouse using focus and navigation events",
            "Separate gameplay and menu input with action maps",
          ],
          body: `A menu that only works with a mouse excludes gamepad players, keyboard-only players and many people using switch or adaptive controllers. This lesson builds a pause menu with UI Toolkit that works with a keyboard, a gamepad and a mouse, and covers what "pausing" really means in Unity. Test the menu in Play mode in the Unity Editor with a mouse, a keyboard and, if you have one, a gamepad.

## What pausing does

Setting \`Time.timeScale = 0\` is the standard pause. The Scripting API spells out the effects: \`Time.deltaTime\` becomes 0, \`FixedUpdate\` stops being called (so physics stops), and coroutines waiting on \`WaitForSeconds\` stop advancing. What keeps running:

- \`Update\` is still called every frame. Movement multiplied by \`deltaTime\` stops on its own, but logic that does not use \`deltaTime\` (reading a "fire" button, for example) still runs.
- \`Time.unscaledDeltaTime\` and \`WaitForSecondsRealtime\` ignore the time scale, which is exactly what menu animations and caption timers need.
- Audio keeps playing unless you pause it (\`AudioListener.pause = true\` pauses it globally).

Pausing is a **state change**, so route it through the game state machine from Module 3: Playing to Paused, and back.

## Separating gameplay input from menu input

The default project-wide actions asset has two maps: **Player** (Move, Jump, Sprint and so on) and **UI** (Navigate, Submit, Cancel, Point, Click). While paused, gameplay actions should stop. Disabling the Player map is the cleanest way:

\`\`\`csharp
InputSystem.actions.FindActionMap("Player").Disable();
\`\`\`

Keep your Pause action somewhere that stays enabled, otherwise the player cannot unpause. The capstone takes the other route: it leaves the Player map enabled, which is safe there because the courier only applies input in \`FixedUpdate\`, and \`FixedUpdate\` stops at time scale 0.

## How UI Toolkit navigation works

With the Input System package installed and no uGUI EventSystem in the scene, UI Toolkit uses its default runtime event system, which reads input for you. Arrow keys, a gamepad D-pad or stick, Enter and Escape become **navigation events**: \`NavigationMoveEvent\`, \`NavigationSubmitEvent\` and \`NavigationCancelEvent\`. A focused button treats Submit as a click.

Focus rules from the Manual:

- An element must be **focusable** to receive focus; buttons, toggles and sliders are by default.
- \`element.Focus()\` moves focus there. Always focus something when a menu opens, or keyboard and gamepad players have nothing selected.
- **\`tabIndex\`** orders Tab navigation. A negative value removes the element from Tab navigation.
- Style the \`:focus\` pseudo-class so the focused element is obvious. A thick border or background change is better than a subtle tint.

Directional navigation between buttons follows the layout, so arrange menus in a clear column or grid. UI Toolkit has no per-element navigation setting in the Inspector like uGUI's Navigation options, but you can redirect a move in code. The Manual's approach is a \`NavigationMoveEvent\` callback:

\`\`\`csharp
// Pressing right on wheelTop jumps to wheelRight, wherever it is on screen.
wheelTop.RegisterCallback<NavigationMoveEvent>(evt =>
{
    if (evt.direction != NavigationMoveEvent.Direction.Right) return;
    wheelRight.Focus();
    evt.StopPropagation();
    wheelTop.focusController.IgnoreEvent(evt);   // skip the default move
});
\`\`\`

:::example Worked example: a pause menu
\`PauseMenu.uxml\` has a panel named \`pause-panel\`, hidden by default, with two buttons and one setting:

\`\`\`xml
<ui:UXML xmlns:ui="UnityEngine.UIElements">
    <ui:VisualElement name="pause-panel" style="display: none;">
        <ui:Button name="resume-button" text="Resume" />
        <ui:Toggle name="reduced-motion" label="Reduce motion" />
        <ui:Button name="quit-button" text="Quit" />
    </ui:VisualElement>
</ui:UXML>
\`\`\`

\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UIElements;

[RequireComponent(typeof(PanelRenderer))]
public class PauseMenu : MonoBehaviour
{
    [SerializeField] InputActionReference pauseAction;

    PanelRenderer panelRenderer;
    int uiVersion;
    VisualElement panel;
    Button resumeButton;
    bool paused;
    int changedFrame = -1;

    void Awake()
    {
        panelRenderer = GetComponent<PanelRenderer>();
        panelRenderer.RegisterUIReloadCallback(OnUIReload);
    }

    void OnDestroy() => panelRenderer.UnregisterUIReloadCallback(OnUIReload);

    void OnEnable() => pauseAction.action.performed += OnPause;

    void OnDisable()
    {
        pauseAction.action.performed -= OnPause;
        if (!paused) return;
        // Leaving while paused: restore time and input, or the next scene starts frozen.
        paused = false;
        Time.timeScale = 1f;
        InputSystem.actions.FindActionMap("Player").Enable();
        if (panel != null) panel.style.display = DisplayStyle.None;
    }

    void OnUIReload(PanelRenderer renderer, VisualElement root, int version)
    {
        if (version == uiVersion) return;
        uiVersion = version;
        panel = root.Q<VisualElement>("pause-panel");
        resumeButton = root.Q<Button>("resume-button");
        resumeButton.clicked += () => SetPaused(false);
        root.Q<Button>("quit-button").clicked += Application.Quit;
        panel.RegisterCallback<NavigationCancelEvent>(_ => SetPaused(false));
    }

    void OnPause(InputAction.CallbackContext context) => SetPaused(!paused);

    void SetPaused(bool value)
    {
        if (panel == null || paused == value || Time.frameCount == changedFrame) return;
        changedFrame = Time.frameCount;
        paused = value;
        Time.timeScale = paused ? 0f : 1f;
        panel.style.display = paused ? DisplayStyle.Flex : DisplayStyle.None;

        InputActionMap player = InputSystem.actions.FindActionMap("Player");
        if (paused) { player.Disable(); resumeButton.Focus(); }
        else player.Enable();
    }
}
\`\`\`

Three details make this menu usable without a mouse: Resume receives focus as soon as the menu opens, the UI map's Cancel action closes it, and the Pause action toggles it from anywhere. Hiding the panel with \`DisplayStyle.None\` takes its buttons out of the layout, so focus cannot wander onto them.

The \`changedFrame\` guard is intended to prevent a conflict. If Escape is bound to both Pause and Cancel, one key press can deliver both: Cancel closes the menu, then Pause reopens it. Ignoring a second change in the same frame aims to keep one press doing one thing; confirm in Play mode that both events arrive in the same frame on your setup, and if they do not, bind Pause and Cancel to different keys instead.
:::

Note that \`pauseAction\` here should not be in the Player map, or disabling the map would also disable the way back. Put it in its own small map, or keep Player enabled and ignore gameplay input while paused.

## Menus beyond pause

Settings controls report changes through a callback. Add this inside \`OnUIReload\`, where \`settings\` is your own settings object (Module 5):

\`\`\`csharp
Toggle reduced = root.Q<Toggle>("reduced-motion");
reduced.SetValueWithoutNotify(settings.reducedMotion);   // show the saved value first
reduced.RegisterValueChangedCallback(evt => settings.reducedMotion = evt.newValue);
\`\`\`

A \`Slider\` works the same way with a \`float\`.

The same pattern serves the main menu, settings and results screens: one panel visible at a time, a defined first focus, Cancel goes back one level, and focus returns to the button that opened a sub-panel when it closes. Test every screen with the keyboard only, then with a gamepad only, before calling it done.

:::tip Try it in Unity
Open and close the pause menu without touching the mouse. Then, while the game is paused, untick the \`PauseMenu\` component in the Inspector.

**Pass:** Resume is focused each time the menu opens. Unticking the component closes the menu and the game starts moving again.
:::

## Common mistakes

- **No initial focus.** Keyboard and gamepad players open the menu and nothing is selected. Call \`Focus()\` on open.
- **Hiding with opacity.** A transparent panel is still in the layout, so its buttons may still be reachable. Use \`display: none\`.
- **Disabling the map that contains Pause.** The player can never unpause.
- **Leaving while paused.** Time scale 0 carries into the next scene. Set it back to 1 when the menu is disabled.
- **One key, two actions.** If Escape is bound to Pause and Cancel, guard against both firing in one frame.
- **Menu animations using \`deltaTime\`.** At time scale 0 they freeze. Use unscaled time.
- **Adding a uGUI EventSystem by habit.** It changes how UI Toolkit receives input. Only add one if the scene also has uGUI.
- **An invisible focus style.** If players cannot see what is focused, navigation is guesswork.`,
          keyTerms: [
            {
              term: "Time.timeScale",
              definition: "The rate at which game time passes; 0 pauses scaled time and physics.",
            },
            {
              term: "Navigation events",
              definition: "NavigationMoveEvent, NavigationSubmitEvent and NavigationCancelEvent, sent from keys, D-pads and sticks.",
            },
            {
              term: "Focus",
              definition: "The element that receives keyboard and navigation input; set with Focus().",
            },
          ],
          exercise: {
            type: "classify",
            title: "What happens at time scale 0?",
            prompt: "With Time.timeScale set to 0, decide whether each item keeps going or stops.",
            categories: ["Keeps running", "Stops"],
            items: [
              {
                text: "Update is called each frame",
                category: "Keeps running",
              },
              {
                text: "A caption timer counting with Time.unscaledDeltaTime",
                category: "Keeps running",
              },
              {
                text: "A coroutine waiting on WaitForSecondsRealtime",
                category: "Keeps running",
              },
              {
                text: "FixedUpdate and the physics simulation",
                category: "Stops",
              },
              {
                text: "Movement multiplied by Time.deltaTime",
                category: "Stops",
              },
              {
                text: "A coroutine waiting on WaitForSeconds",
                category: "Stops",
              },
            ],
            explain: "At time scale 0, deltaTime is 0, FixedUpdate is not called and WaitForSeconds does not advance. Update still runs every frame, and unscaled time and WaitForSecondsRealtime ignore the time scale, which is why menus use them.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A tester using only a gamepad opens the pause menu. The menu appears, but pressing the D-pad does nothing and A does not press any button.",
              prompt: "What is the most likely fix?",
              options: [
                "Add a uGUI EventSystem to the scene",
                "Focus the first button when the menu opens",
                "Set Time.timeScale to 1 while the menu is open",
                "Give each button a negative tabIndex",
              ],
              answer: 1,
              feedback: [
                "UI Toolkit already handles input through its default event system; adding one by habit changes how it receives input.",
                "Correct: navigation and submit act on the focused element, and nothing is focused yet.",
                "Unpausing would let the game run behind the menu.",
                "A negative tabIndex removes elements from Tab navigation.",
              ],
              explain: "Navigation events move focus from the currently focused element. Focus a sensible first button every time a menu opens.",
            },
            {
              type: "fill",
              prompt: "To hide a panel so its buttons cannot be reached by navigation, set its style.display to DisplayStyle.____.",
              accept: ["None"],
              explain: "DisplayStyle.None removes the element from the layout. Changing opacity alone leaves it in place.",
            },
            {
              type: "single",
              prompt: "Which value should a pause-menu slide-in animation use to advance each frame?",
              options: ["Time.deltaTime", "Time.fixedDeltaTime", "Time.unscaledDeltaTime", "Time.timeScale"],
              answer: 2,
              feedback: [
                "deltaTime is 0 while paused, so the animation would freeze.",
                "fixedDeltaTime is the physics step length, not a per-frame time.",
                "Correct: unscaled time keeps advancing at time scale 0.",
                "timeScale is the multiplier itself, 0 while paused.",
              ],
              explain: "Menu animations must keep moving while the game is paused, so they use unscaled time.",
            },
          ],
          takeaways: [
            "Time.timeScale = 0 stops deltaTime, physics and WaitForSeconds; Update and unscaled time continue.",
            "Focus a button whenever a menu opens, close menus with Cancel, and make focus clearly visible.",
            "Keep a way to unpause enabled when you disable gameplay action maps.",
            "Hide panels with display: none, and test every screen with keyboard only and gamepad only.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which statements about Animation Events are correct? Select all that apply.",
            options: [
              "The called method can be in any script attached to the Animator's GameObject",
              "The method can take a single float, int, string, object reference or AnimationEvent parameter",
              "An Animation Event can call a method that takes two int parameters, for example a damage and a force value",
              "Animation Events can only call methods on ScriptableObjects",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: the Manual says the function can be in any script attached to the GameObject.",
              "Correct: these are the supported single-parameter types.",
              "Only one parameter is supported; use an AnimationEvent object to pass several values.",
              "They call methods on scripts attached to the GameObject.",
            ],
            explain: "Animation Events call a method with at most one parameter, on a script attached to the same GameObject as the Animator.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "This pop-in tween sometimes leaves the badge at 97% size instead of full size. Click the line where the fix belongs.",
            code: `using System.Collections;
using UnityEngine;

public class BadgePop : MonoBehaviour
{
    [SerializeField] float duration = 0.3f;

    public IEnumerator Play()
    {
        for (float t = 0f; t < duration; t += Time.unscaledDeltaTime)
        {
            transform.localScale = Vector3.one * (t / duration);
            yield return null;
        }
        yield return null;
    }
}`,
            answerLine: 15,
            fix: "        transform.localScale = Vector3.one;",
            explain: "The loop exits before t reaches duration, so the last scale written is slightly below 1. Assign the final value after the loop instead of waiting another frame.",
          },
          {
            type: "scenario",
            scenario: "Your team is choosing a UI system for a new game. It needs a pause menu and HUD that restyle for a large-text option, and a radial weapon wheel whose buttons must jump in a custom, non-grid order when the stick moves.",
            prompt: "Which plan best fits what Unity 6.7 offers?",
            options: [
              "UI Toolkit for both, with NavigationMoveEvent code for the wheel",
              "Use uGUI for everything, because UI Toolkit cannot run in builds",
              "UI Toolkit for both, setting each button's next target in the Inspector",
              "Neither system supports gamepads, so build the wheel with OnGUI",
            ],
            answer: 0,
            feedback: [
              "Correct: global styling suits the large-text option, and a callback can redirect each move.",
              "UI Toolkit is a runtime UI system and works in builds.",
              "UI Toolkit has no such Inspector setting. That is a uGUI feature; in UI Toolkit you redirect moves in code.",
              "Both systems support the Input System; IMGUI is not recommended for game UI.",
            ],
            explain: "UI Toolkit's global styles make the large-text option simple. It has no built-in navigation order setting, but a NavigationMoveEvent callback can send focus to any button, so the wheel does not need a second UI system.",
          },
          {
            type: "order",
            prompt: "Order what happens when the player presses Pause, following the lesson's PauseMenu code with a state machine added in front.",
            items: [
              "The Pause action's performed callback runs",
              "The state machine moves from Playing to Paused",
              "Time.timeScale is set to 0",
              "The pause panel's display is set to Flex",
              "The Resume button receives focus",
            ],
            explain: "Input triggers a state change; the state change stops game time; the UI appears; and focus is placed so keyboard and gamepad players can act immediately.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Fill the blank so the HUD is told when the Panel Renderer's visual tree is ready or rebuilt.",
            code: "panelRenderer.____(OnUIReload);",
            accept: ["RegisterUIReloadCallback"],
            explain: "RegisterUIReloadCallback registers a method that the Panel Renderer calls when its UI is attached or rebuilt, passing the root element and a version number. Register it in Awake and unregister it in OnDestroy.",
          },
          {
            type: "short",
            prompt: "Describe three ways the low-time warning on a HUD timer can be made perceivable without relying on colour, and say how UI Toolkit helps implement them.",
            modelAnswer: "Add a text cue such as the prefix LOW, change the shape or size (a scale pulse), and add an icon or a caption. In UI Toolkit, toggle a USS class such as timer--low with EnableInClassList: the class can change colour and scale together, a USS transition defined on the base rule animates the change, and a reduced-motion class can switch the scale animation off. Text changes come from setting the label's text in code.",
            keyPoints: [
              "A text cue such as LOW",
              "A size, shape or icon change in addition to colour",
              "A USS class toggled with EnableInClassList",
              "Transitions on the base rule, disabled under reduced motion",
            ],
          },
        ],
      },
    },
    {
      id: "levels-and-accessibility",
      title: "Level building and accessibility",
      summary: "Greybox 3D routes and 2D tilemaps from tested metrics, add interactive control rebinding, and implement practical accessibility options with an accurate view of Unity 6.7's screen reader support.",
      lessons: [
        {
          id: "greyboxing-levels",
          title: "Greyboxing 3D levels and building 2D tilemaps",
          objectives: [
            "Block out a 3D level with primitives, ProBuilder and prefab kits built on tested metrics",
            "Pace a route by introducing, developing and testing one idea at a time",
            "Build and fill 2D levels with Tilemaps, Tile Palettes and SetTile",
          ],
          body: `A **greybox** (or blockout) is a playable level built from plain shapes before any art exists. It answers the questions that matter early: is the route fun to drive, can the player see where to go, is the timer fair? Changing a grey box takes seconds; changing a finished, textured street takes days. The principles of level flow and pacing are covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming); this lesson is about building greyboxes efficiently in Unity. All the building happens in the Scene view of your own Unity project.

## Three ways to block out a 3D level

**Primitives.** **GameObject > 3D Object > Cube** (and Plane, Cylinder, Capsule) give you shapes with colliders already attached. Scale and snap them to build streets, walls and ramps. Hold **Ctrl** (**Cmd** on macOS) while moving to snap by increments, which keeps edges aligned so the courier does not catch on tiny seams. Primitives are quick but every piece is a separate object, and shapes beyond boxes and cylinders (stairs, arches) are awkward.

**ProBuilder.** The ProBuilder package (install it from the Package Manager; this course was checked against version 6.1) builds and edits meshes inside the Scene view. Its **Shape tool** has a library of predefined shapes including stairs, arches and doors, and the **Poly Shape** tool draws a 2D outline that you extrude into a 3D mesh, ideal for oddly shaped plazas or canal banks. You can push and pull individual faces, so one mesh can become an L-shaped building with a ramp. If your project uses URP or HDRP, import the matching shader sample from the package's Samples section so vertex colours and textures display correctly.

**Prefab kits.** Once you know your standard sizes (street width, kerb height, building block), turn them into prefabs: \`Street_Straight_10m\`, \`Street_Corner\`, \`Ramp_15deg\`. Building levels from a small kit enforces consistent metrics, and because each piece is a prefab, fixing one corner fixes every corner (Module 1).

Most teams combine them: primitives or ProBuilder for one-off shapes, prefabs for repeated pieces.

## Metrics first

Before placing anything, write down your **metrics**: the sizes that make the movement feel right. For the hover-courier, for example: comfortable street width, the tightest turn the courier can take at cruise speed, the step height the hover spring can climb, and the gap it can boost across. Build a small **test gallery** scene with one example of each, then build levels only from sizes that passed. This turns vague "it feels cramped" feedback into numbers you can change.

## Pacing a route

Pacing is how tension and calm alternate over a level. For a timed delivery route, a useful pattern is:

1. **Introduce** a feature safely (a wide ramp with nothing to hit).
2. **Develop** it (the same ramp, narrower, with a bollard beside it).
3. **Test** it under pressure (a ramp at the end of a long boost straight with the timer low).
4. **Release** (an open plaza before the next idea).

Make every drop zone visible from at least one approach, use **landmarks** (a tall tower, a coloured arch) so players can navigate without a map, and use shape and light rather than colour alone to signal routes.

## Tilemaps for 2D levels

For 2D games, Unity's **Tilemap** system replaces greybox primitives. A **Grid** GameObject holds one or more **Tilemap** layers. You paint tiles from a **Tile Palette**, which you create from sprites or textures. Add a **Tilemap Collider 2D** to give tiles collision, and a **Composite Collider 2D** to merge the tile shapes into fewer colliders for better performance.

Tiles can also be placed from code, which is useful for procedural rooms or for level data loaded from a file.

:::example Worked example: stamping a 2D delivery room from text
A designer describes small 2D rooms as strings: \`#\` for wall, \`.\` for floor, \`D\` for a drop zone. A script turns them into tiles.

\`\`\`csharp
using UnityEngine;
using UnityEngine.Tilemaps;

public class RoomStamper : MonoBehaviour
{
    [SerializeField] Tilemap floorMap;
    [SerializeField] Tilemap wallMap;
    [SerializeField] TileBase floorTile, wallTile, dropTile;

    [TextArea(5, 10)]
    [SerializeField] string layout =
        "#######\\n" +
        "#..D..#\\n" +
        "#.....#\\n" +
        "###.###";

    [ContextMenu("Stamp Room")]
    public void Stamp()
    {
        floorMap.ClearAllTiles();
        wallMap.ClearAllTiles();
        string[] rows = layout.Split('\\n');

        for (int y = 0; y < rows.Length; y++)
        {
            for (int x = 0; x < rows[y].Length; x++)
            {
                // Flip y so the first text row appears at the top of the room.
                var cell = new Vector3Int(x, rows.Length - 1 - y, 0);
                char c = rows[y][x];
                if (c == '#') wallMap.SetTile(cell, wallTile);
                else if (c == '.') floorMap.SetTile(cell, floorTile);
                else if (c == 'D') floorMap.SetTile(cell, dropTile);
            }
        }
    }
}
\`\`\`

Walls and floors go on separate tilemaps so only the wall tilemap needs a Tilemap Collider 2D. \`[ContextMenu]\` adds a **Stamp Room** item to the component's menu in the Inspector, so a designer can regenerate the room in Edit mode after changing the text. To convert a world position (such as a mouse click) to a cell, call \`WorldToCell\` on the Grid or Tilemap.
:::

## Playtesting a greybox

Greyboxes exist to be played. Watch someone else play without helping. Note where they hesitate, where they crash, and where they look for the next drop zone. Time each route over several runs and set the timer so a first attempt is tight but possible. Change one thing at a time, and keep a short log of what you changed and why.

:::tip Try it in Unity
Build a test gallery with three street widths and two ramps. Drive each one five times at cruise speed.

**Pass:** you have written down one width and one ramp angle that the courier cleared all five times.
:::

## Common mistakes

- **Decorating too early.** Art hides layout problems and makes changes expensive. Stay grey until the route plays well.
- **Inconsistent sizes.** Streets of random widths make the courier feel unpredictable. Build from tested metrics.
- **Invisible goals.** A drop zone behind a building with no landmark is a navigation puzzle the player did not ask for.
- **Thousands of tiny colliders.** Merge tile colliders with a Composite Collider 2D; in 3D, prefer fewer, larger boxes.
- **Untested gaps and steps.** Every jump and ramp should come from the test gallery.
- **Colour-only signposting.** Use shapes, lighting and landmarks too.`,
          keyTerms: [
            {
              term: "Greybox",
              definition: "A playable blockout of a level made from plain shapes, built before final art.",
            },
            {
              term: "Metrics",
              definition: "The tested sizes (widths, heights, gaps) that suit the player's movement.",
            },
            {
              term: "Tilemap",
              definition: "A component that stores and renders tiles on the cells of a Grid.",
            },
            {
              term: "Tile Palette",
              definition: "A window and asset for picking tiles and painting them onto tilemaps.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan a greybox route",
            prompt: "Sketch (on paper or in a text file) a delivery route for the hover-courier with three drop zones. List the metrics you will test first, how the route introduces, develops and tests one feature, and where you will put landmarks so every drop zone can be found without a map.",
            guidance: "A strong plan names concrete numbers to test (street width, step height, boost gap), introduces one feature safely before testing it under time pressure, gives each drop zone a visible approach and a landmark, and mentions how you will playtest it (watching someone else, timing several runs) before adding art.",
          },
          check: [
            {
              type: "single",
              prompt: "Why build a small 'test gallery' scene before greyboxing full levels?",
              options: [
                "Unity requires one scene per prefab before it can be reused",
                "It lets you skip playtesting the full levels later",
                "Test galleries are required for ProBuilder meshes to have colliders",
                "To tune sizes against the movement before building levels",
              ],
              answer: 3,
              feedback: [
                "Prefabs can be used in any scene without a gallery.",
                "Full levels still need playtesting; metrics only remove one class of problem.",
                "Colliders are unrelated to test scenes.",
                "Correct: levels built from tested metrics feel consistent and fair.",
              ],
              explain: "A test gallery holds one example of each street width, step and gap, so you can tune movement and level sizes together and build levels only from sizes that work.",
            },
            {
              type: "code",
              language: "text",
              prompt: "Fill the blank to place a wall tile at a cell on a Tilemap.",
              code: "wallMap.____(new Vector3Int(3, 1, 0), wallTile);",
              accept: ["SetTile"],
              explain: "Tilemap.SetTile(Vector3Int position, TileBase tile) places a tile at the given cell. Pass null to clear a cell.",
            },
          ],
          takeaways: [
            "Greybox with primitives, ProBuilder shapes and prefab kits; stay grey until the route plays well.",
            "Write down metrics and test them in a gallery before building levels.",
            "Pace routes by introducing, developing, testing and releasing one idea at a time.",
            "For 2D, paint Tilemaps from a Tile Palette, merge colliders with a Composite Collider 2D, and place tiles from code with SetTile.",
          ],
        },
        {
          id: "interactive-rebinding",
          title: "Interactive control rebinding",
          objectives: [
            "Rebind one binding of an action with PerformInteractiveRebinding, following the Input System's rules",
            "Handle composite bindings, cancellation and disposal correctly",
            "Display, save, load and reset binding overrides",
          ],
          body: `Letting players choose their own controls is one of the most valuable accessibility features a game can have. A player who uses one hand, a foot pedal, an adaptive controller or simply a different keyboard layout can make your game playable for themselves, as long as you let them. Because Module 2 built everything on named actions rather than keys, adding rebinding is now a contained piece of work. Rebinding needs real key presses in Play mode, so try it in the Unity Editor.

## How bindings and overrides work

Each action has a list of **bindings** (\`action.bindings\`), and each binding has a **path** such as \`<Keyboard>/space\`. Rebinding never edits the path in your actions asset. Instead, it sets an **override path** on the binding at runtime. The original path stays in place, so you can always restore the defaults.

The binding list is flat. A composite such as WASD counts as one entry, followed by one entry for each of its parts (up, down, left, right). So for a Move action with a WASD composite followed by a gamepad stick binding, the composite is one index, its four parts are the next four, and the stick comes after them. Use the actions editor or \`action.bindings\` to find the index you need rather than assuming it.

## The interactive rebinding operation

\`PerformInteractiveRebinding(bindingIndex)\` creates a **rebinding operation** that waits for the player to press something and then applies it as an override. The Input System manual sets out the rules:

1. **Disable the action first.** If the action is enabled, \`PerformInteractiveRebinding\` throws an \`InvalidOperationException\`.
2. **Pass a binding index.** Without one, the operation overrides *every* binding on the action, which usually wipes the gamepad binding when the player meant to change a key.
3. **You cannot rebind a composite directly.** Passing the composite's own index throws an \`InvalidOperationException\` (and leaves the action disabled). Rebind its parts one at a time.
4. **Dispose of the operation** in \`OnComplete\` and \`OnCancel\`, and enable the action again. The operation holds unmanaged memory.
5. **Cancel it if the UI closes** while it is still waiting, for example in \`OnDisable\`. Otherwise later input can still rebind the action.

The operation's defaults suit most menus: it only accepts controls that match the action's expected type, it excludes pointer and touch position and delta (so moving the mouse to click the button does not rebind it), and it suppresses matched input so pressing the new key does not also trigger gameplay. Per the manual, the default cancel control is the Escape key **unless the action expects a button**. For button actions, call \`WithCancelingThrough\` yourself if you want a cancel key.

## Showing the current binding

Never show players raw paths like \`<Keyboard>/leftShift\`. \`action.GetBindingDisplayString(bindingIndex)\` returns a readable name such as "Left Shift" and reflects overrides. An overload also returns the device layout and control path, so you can show a gamepad button icon instead of text.

## Saving and restoring

\`SaveBindingOverridesAsJson()\` on an action asset returns a JSON string of all overrides, and \`LoadBindingOverridesFromJson(json)\` applies it. By default, loading first removes all existing overrides. The manual's example stores the string in PlayerPrefs, which is a good fit: it is small and per-user. Load it at startup, before gameplay reads any input. \`RemoveAllBindingOverrides()\` restores the defaults for a "Reset controls" button.

:::example Worked example: a rebind button in UI Toolkit
Each row in the controls menu shows an action name, the current binding and a button. Pressing the button waits for a new input.

\`\`\`csharp
using System;
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UIElements;

public class RebindButton : IDisposable
{
    const string SaveKey = "courier.rebinds";

    readonly InputAction action;
    readonly int bindingIndex;
    readonly Button button;
    InputActionRebindingExtensions.RebindingOperation operation;

    public RebindButton(InputAction action, int bindingIndex, Button button)
    {
        if (action.bindings[bindingIndex].isComposite)
            throw new ArgumentException("Rebind the parts of a composite, not the composite itself.");

        this.action = action;
        this.bindingIndex = bindingIndex;
        this.button = button;
        button.clicked += Begin;
        Refresh();
    }

    void Begin()
    {
        operation?.Cancel();
        action.Disable();
        button.text = "Press a key or button...";

        operation = action.PerformInteractiveRebinding(bindingIndex)
            .WithCancelingThrough("<Keyboard>/escape")
            .OnComplete(_ => Finish(save: true))
            .OnCancel(_ => Finish(save: false))
            .Start();
    }

    void Finish(bool save)
    {
        operation.Dispose();
        operation = null;
        action.Enable();
        if (save) PlayerPrefs.SetString(SaveKey, InputSystem.actions.SaveBindingOverridesAsJson());
        Refresh();
        button.Focus();
    }

    void Refresh() => button.text = action.GetBindingDisplayString(bindingIndex);

    public void Dispose()
    {
        button.clicked -= Begin;
        operation?.Cancel();   // OnCancel disposes the operation and re-enables the action
    }

    public static void LoadSaved()
    {
        string json = PlayerPrefs.GetString(SaveKey, string.Empty);
        if (!string.IsNullOrEmpty(json)) InputSystem.actions.LoadBindingOverridesFromJson(json);
    }
}
\`\`\`

The constructor refuses a composite index up front with a clear message, instead of letting the operation throw later and leave the action disabled. The menu creates one \`RebindButton\` per row and disposes them all when the menu closes, which cancels any rebind still waiting. \`LoadSaved\` runs once from the bootstrap scene, before gameplay starts. Because Sprint is a button action, the example adds Escape as its cancel control explicitly.
:::

## Conflicts and design choices

Rebinding can create conflicts, such as two actions on the same key. Decide on a policy: allow it (some players want it), warn, or swap the two bindings. Also decide which actions are rebindable. Keep a fixed way to reach the menu and to cancel a rebind so nobody can lock themselves out.

The Input System package includes a **Rebinding UI** sample you can import from the Package Manager to compare against your own implementation.

:::tip Try it in Unity
Build one \`RebindButton\` for the keyboard binding of Sprint and call \`LoadSaved\` at startup. Rebind it, stop Play mode and play again. Then start a rebind and close the menu without pressing a key.

**Pass:** the new key still works in the second session, and the next key you press after closing the menu changes nothing.
:::

## Common mistakes

- **Starting a rebind on an enabled action.** It throws. Disable first.
- **Passing a composite's index.** It throws and leaves the action disabled. Rebind the parts.
- **Omitting the binding index.** Every binding on the action is overridden, including the gamepad one.
- **Never disposing the operation.** It leaks unmanaged memory.
- **Not cancelling when the menu closes.** The next key press, mid-game, silently rebinds the action.
- **Forgetting to load overrides at startup.** Players rebind, restart, and find the defaults back.
- **Showing raw binding paths.** Use \`GetBindingDisplayString\`.`,
          keyTerms: [
            {
              term: "Binding override",
              definition: "A runtime override path on a binding that replaces its original path without changing the asset.",
            },
            {
              term: "Rebinding operation",
              definition: "The object returned by PerformInteractiveRebinding that listens for input and applies an override.",
            },
            {
              term: "Binding index",
              definition: "A binding's position in the action's flat bindings list, where a composite and each of its parts are separate entries.",
            },
          ],
          exercise: {
            type: "order",
            title: "One safe rebind",
            prompt: "Put the steps of rebinding one binding of the Sprint action in order.",
            items: [
              "Find the index of the binding to change",
              "With the index known, disable the Sprint action",
              "Call PerformInteractiveRebinding with the binding index and attach OnComplete and OnCancel",
              "Call Start and wait for the player's input",
              "In OnComplete, dispose of the operation and enable the action again",
              "With the action enabled again, save the overrides with SaveBindingOverridesAsJson",
            ],
            explain: "The Input System manual's procedure: look up the binding index, disable the action (an enabled action throws), create the operation with completion and cancel handlers, start it, then dispose of it and re-enable the action when it ends. Saving afterwards makes the change persist.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A player opens the controls menu, presses Rebind on Sprint, then closes the menu without pressing anything. Later, mid-route, their first key press silently becomes the new Sprint key.",
              prompt: "What was missing?",
              options: [
                "Passing a binding index to PerformInteractiveRebinding",
                "Cancelling the waiting operation when the menu closed",
                "Calling LoadBindingOverridesFromJson at startup",
                "Excluding mouse position from the operation",
              ],
              answer: 1,
              feedback: [
                "The index controls which binding changes, not when listening stops.",
                "Correct: an uncancelled operation keeps listening, so later input can rebind the action.",
                "Loading restores saved overrides; it does not stop a running operation.",
                "Pointer position and delta are already excluded by default.",
              ],
              explain: "The manual says to cancel the operation if the interface closes before the rebind ends; otherwise it keeps listening and later input can rebind the action.",
            },
            {
              type: "single",
              prompt: "What happens if you pass the index of a WASD composite binding itself to PerformInteractiveRebinding?",
              options: [
                "All four parts are rebound in sequence automatically",
                "Only the Up part is rebound",
                "It throws, and the action stays disabled",
                "The composite is replaced by a single key binding",
              ],
              answer: 2,
              feedback: [
                "There is no automatic sequence; you rebind each part yourself.",
                "No part is chosen for you.",
                "Correct: composites cannot be rebound directly. Re-enable the action after handling the exception.",
                "The operation refuses the composite instead of replacing it.",
              ],
              explain: "Rebind each part binding (up, down, left, right) of a composite. Passing the composite's own index throws.",
            },
          ],
          takeaways: [
            "Rebinding sets override paths; the original bindings stay in the asset.",
            "Disable the action, pass a part's binding index, and dispose of the operation in OnComplete and OnCancel.",
            "Cancel a waiting operation when the menu closes.",
            "Show GetBindingDisplayString, save overrides as JSON, load them at startup, and offer a reset.",
          ],
        },
        {
          id: "accessibility-options",
          title: "Accessibility options in Unity",
          objectives: [
            "Implement text scaling, captions, colour-independent cues, reduced motion and difficulty options",
            "Store options in one settings model that systems read when they need it",
            "Describe accurately what Unity 6.7's screen reader and accessibility settings APIs support",
          ],
          body: `Accessibility options are not a feature you bolt on at the end; they are a set of decisions that are cheap when the game is designed for them and expensive otherwise. The reasons, the range of player needs and the design guidance are covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson implements a practical set of options in Unity and states plainly what Unity 6.7's built-in accessibility APIs do and do not provide. Build and test the options in your own Unity project, on each system you plan to support.

## A settings model first

Collect every option in one plain, serializable class, save it as JSON in PlayerPrefs (Module 3), and raise an event when it changes so every system can react. Keeping it a plain class also makes it unit-testable (Module 6). The capstone's \`GameSettings\` holds UI scale, reduced motion, subtitles, shape cues, difficulty and volume, with a \`Sanitised()\` method that clamps values loaded from disk.

## Options worth implementing

**Rebindable controls** (previous lesson), plus **hold-or-toggle** choices for held actions such as boost, and adjustable look sensitivity where relevant.

**Text size.** With UI Toolkit, set \`font-size\` on the root and let it inherit (Module 4). Offer a real range (the capstone uses 100% to 175%) and test the largest size on the smallest supported screen. Text that clips at large sizes is a layout bug.

**Subtitles and captions.** Show spoken lines and important sounds as text: high contrast, a solid or semi-transparent background, a readable size that follows the text-size setting, and enough time on screen. Use unscaled time so captions behave while paused. Identify speakers when there is more than one.

**Colour-independent cues.** Never rely on colour alone. The capstone gives drop zones two shapes (an open diamond and a tick) as well as two colours, and marks low time with the word "LOW" as well as amber text. A **shape cues** option can add extra icons or patterns for players who want them.

**Reduced motion.** Some players experience discomfort from camera shake, screen flashes, large zooms or constant bobbing. A reduced-motion option should shorten or remove non-essential motion while keeping the information it carried. For example, the delivery popup appears in place instead of flying upwards, and the timer changes colour and text without pulsing.

**Difficulty and assists.** Offer ways to reduce pressure without hiding content: a longer timer, slower game speed, or a no-fail mode. The capstone's difficulty setting multiplies each level's base time (Relaxed 1.5x, Standard 1x, Rush 0.8x). Name options by what they change ("Route timer: longer") rather than judging the player.

**Audio.** Separate volume sliders for music, effects and speech, and never put essential information only in sound.

:::example Worked example: applying motion and difficulty settings
A camera shake and a route timer read the shared settings instead of each inventing their own.

\`\`\`csharp
using System;
using UnityEngine;

[Serializable]
public class AssistSettings
{
    public bool reducedMotion;
    [Range(0.5f, 2f)] public float timerMultiplier = 1f;
}

public class ShakeOnBump : MonoBehaviour
{
    // An empty object between the follow rig and the Camera. Only this object shakes.
    [SerializeField] Transform shakeOffset;
    [SerializeField] float strength = 0.3f;
    [SerializeField] float duration = 0.2f;

    [field: SerializeField] public AssistSettings Settings { get; set; } = new AssistSettings();

    Vector3 restPosition;
    float shakeUntil;

    void Awake() => restPosition = shakeOffset.localPosition;

    public void Bump()
    {
        // Reduced motion: keep the information (a bump happened) via other channels,
        // such as a sound and a HUD flash of the bump counter, but skip the shake.
        if (Settings.reducedMotion) return;
        shakeUntil = Time.time + duration;
    }

    void LateUpdate()
    {
        // Time.time stands still during a pause, so check for the pause as well.
        bool shaking = Time.time < shakeUntil && Time.timeScale > 0f && !Settings.reducedMotion;
        shakeOffset.localPosition = shaking
            ? restPosition + (Vector3)(UnityEngine.Random.insideUnitCircle * strength)
            : restPosition;
    }

    public float RouteTime(float baseSeconds) => baseSeconds * Mathf.Clamp(Settings.timerMultiplier, 0.5f, 2f);
}
\`\`\`

Save the component as \`ShakeOnBump.cs\` and the plain settings class as \`AssistSettings.cs\`. The setting is read at the moment it matters, so changing it in the pause menu takes effect immediately. The clamp guards against bad values from an edited save file. Set up three nested objects: the follow rig (Module 1), then an empty \`ShakeOffset\`, then the Camera. The script changes only the local position of \`ShakeOffset\`, so the shake is added to the follow movement instead of replacing it. The shake stops at once when the game pauses or the player turns on reduced motion.
:::

## Screen readers: what Unity 6.7 provides

Unity 6 includes an **Accessibility module** (enabled by default) that lets a game talk to the operating system's screen reader. The Manual lists the supported combinations: **TalkBack on Android, VoiceOver on iOS, Narrator on Windows and VoiceOver on macOS**. It does not cover other screen readers.

The important limitation, stated in the Manual: the module **does not derive the accessibility hierarchy from your scene or UI automatically**. You build an \`AccessibilityHierarchy\` yourself, add an \`AccessibilityNode\` for each element (with a label, a role such as button, and an \`invoked\` handler that performs the action), keep it in sync with what is on screen, and assign it to \`AssistiveSupport.activeHierarchy\`. That assignment only takes effect while a screen reader is on, and the \`AssistiveSupport.screenReaderStatusChanged\` event tells you when that changes. **Window > Accessibility > Accessibility Hierarchy Viewer** shows the hierarchy you built.

UI Toolkit in 6.7 also has an **experimental** project setting, **Generate Accessibility Hierarchies for Runtime Panels** (Project Settings > UI Toolkit), which generates hierarchies from runtime panels; each Panel Renderer or UI Document can opt out. Treat experimental features with care and test with real screen readers on each target platform, because behaviour depends on the platform, OS version and screen reader.

Separately, \`AccessibilitySettings\` exposes the device's preferences, such as \`fontScale\` and \`isClosedCaptioningEnabled\`, but the Scripting API lists it as supported only on **Android and iOS**. On desktop, provide your own in-game settings.

The capstone does not implement screen reader support; it is listed as a stretch goal.

:::tip Try it in Unity
Give the courier script a \`[SerializeField] ShakeOnBump shake;\` field, assign it in the Inspector, and call \`shake.Bump()\` from \`OnCollisionEnter\`. Set \`duration\` to 5 for this test, so there is time to pause.

Bump into a wall and keep driving. Bump again and pause during the shake. Then resume, turn on \`reducedMotion\` in the Inspector and bump a third time. Set \`duration\` back to 0.2 afterwards.

**Pass:** the camera keeps following while it shakes, holds still during the pause, and does not shake at all with reduced motion on.
:::

## Common mistakes

- **Options that do not persist.** Save settings and load them before the first screen appears.
- **Colour-only information.** Pair every colour cue with text, shape or sound.
- **Captions that ignore the text-size setting** or vanish while paused.
- **Reduced motion that removes information.** Replace the motion with another cue.
- **Claiming screen reader support without testing it** on each platform's screen reader.
- **Assuming \`AccessibilitySettings\` works everywhere.** It is documented for Android and iOS only.`,
          keyTerms: [
            {
              term: "Reduced motion",
              definition: "An option that removes or shortens non-essential motion while keeping its information.",
            },
            {
              term: "AccessibilityHierarchy",
              definition: "The tree of AccessibilityNodes a screen reader navigates; in Unity you build and update it yourself.",
            },
            {
              term: "AssistiveSupport",
              definition: "Class exposing the active accessibility hierarchy and screen reader status events.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Accurate or not?",
            prompt: "Classify each statement about Unity 6.7 accessibility support as accurate or inaccurate according to Unity's documentation.",
            categories: ["Accurate", "Inaccurate"],
            items: [
              {
                text: "The Accessibility module supports Narrator on Windows and VoiceOver on macOS",
                category: "Accurate",
              },
              {
                text: "You build the accessibility hierarchy yourself; the module does not derive it from your scene",
                category: "Accurate",
              },
              {
                text: "AccessibilitySettings.fontScale is documented as supported on Android and iOS",
                category: "Accurate",
              },
              {
                text: "The Accessibility module works with every screen reader on every platform",
                category: "Inaccurate",
              },
              {
                text: "Assigning AssistiveSupport.activeHierarchy takes effect even when no screen reader is running",
                category: "Inaccurate",
              },
              {
                text: "AccessibilitySettings reports the desktop OS text size on Windows and macOS",
                category: "Inaccurate",
              },
            ],
            explain: "The Manual lists four platform and screen reader pairs and says the module does not derive the hierarchy automatically. The Scripting API says activeHierarchy only takes effect while a screen reader is on, and lists AccessibilitySettings as supported on Android and iOS only.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A designer proposes that reduced motion should simply turn off the delivery popup that flies up from a drop zone.",
              prompt: "What is the better approach?",
              options: [
                "Keep the information: show it in place, without the flight",
                "Agree: any animation should be removed entirely under reduced motion",
                "Keep the flight but make it faster",
                "Replace the popup with camera shake",
              ],
              answer: 0,
              feedback: [
                "Correct: reduced motion removes the movement, not the message.",
                "Removing the popup also removes the information that a delivery scored.",
                "Faster motion can be more uncomfortable, not less.",
                "Camera shake is exactly what reduced-motion players may want to avoid.",
              ],
              explain: "Reduced motion should remove or shorten non-essential movement while keeping the information that movement carried.",
            },
            {
              type: "multi",
              prompt: "Which of these make the low-time warning perceivable without relying on colour? Select all that apply.",
              options: [
                "Adding the word LOW before the time",
                "A distinct sound when the timer crosses ten seconds",
                "Changing the timer from white to amber only",
                "A caption such as \"Ten seconds left\" when subtitles are on",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: text is independent of colour perception.",
                "Correct: a sound cue adds a second channel.",
                "Colour alone is exactly what the question rules out.",
                "Correct: a caption carries the message as text.",
              ],
              explain: "Pair colour with text, shape, sound or captions so no single sense or colour perception is required.",
            },
          ],
          takeaways: [
            "Keep all options in one serializable settings model, saved and loaded at startup.",
            "Offer text scaling, captions, colour-independent cues, reduced motion, difficulty assists and rebinding.",
            "Unity's Accessibility module supports four platform screen readers, and you build the hierarchy yourself.",
            "AccessibilitySettings is documented for Android and iOS only; provide in-game settings on desktop.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "text",
            prompt: "Pressing the Rebind button logs an InvalidOperationException and nothing is rebound. Click the line that throws it.",
            code: `using UnityEngine;
using UnityEngine.InputSystem;

public class SprintRebind : MonoBehaviour
{
    [SerializeField] InputActionReference sprint;
    InputActionRebindingExtensions.RebindingOperation op;

    public void Begin()
    {
        op = sprint.action.PerformInteractiveRebinding(0)
            .OnComplete(_ => Done())
            .OnCancel(_ => Done())
            .Start();
    }

    void Done()
    {
        op.Dispose();
        sprint.action.Enable();
    }
}`,
            answerLine: 11,
            fix: "        sprint.action.Disable(); op = sprint.action.PerformInteractiveRebinding(0)",
            explain: "The action is enabled, and PerformInteractiveRebinding throws InvalidOperationException for an enabled action. Disable the action before creating the operation; Done already re-enables it.",
          },
          {
            type: "single",
            prompt: "A Move action's bindings list is: a WASD composite, its Up, Down, Left and Right parts, then a gamepad left stick. What is the binding index of the gamepad stick?",
            options: ["1", "2", "4", "5"],
            answer: 3,
            feedback: [
              "Index 1 is the composite's Up part.",
              "Index 2 is the composite's Down part.",
              "Index 4 is the composite's Right part.",
              "Correct: composite 0, parts 1 to 4, stick 5.",
            ],
            explain: "The composite and each of its parts are separate entries in the flat bindings list, so the stick comes after five entries.",
          },
          {
            type: "scenario",
            scenario: "A player on Windows uses Narrator. Your team added AccessibilityNodes for the main menu buttons and assigned the hierarchy to AssistiveSupport.activeHierarchy, but forgot to update the nodes when the settings panel opens over the menu.",
            prompt: "What will Narrator users most likely experience?",
            options: [
              "Narrator reads the settings panel automatically from the UXML",
              "Nothing, because Windows is not a supported platform",
              "Narrator goes quiet, because Unity removes covered nodes",
              "It still announces the hidden menu buttons",
            ],
            answer: 3,
            feedback: [
              "The module does not derive the hierarchy from the UI; you must update it.",
              "Narrator on Windows is a supported combination.",
              "Unity does not remove nodes for you; they stay until your code changes them.",
              "Correct: the module has no awareness of the UI, so stale nodes remain.",
            ],
            explain: "The Manual states the module has no awareness of the scene or UI hierarchy; you must keep accessibility data in sync with what is visible.",
          },
          {
            type: "order",
            prompt: "Order these greybox pacing beats for a new boost-ramp feature.",
            items: [
              "A wide ramp in a quiet street with nothing to hit",
              "The same ramp narrower, with a bollard beside it",
              "A ramp at the end of a long boost straight with the timer running low",
              "An open plaza with no hazards before the next idea",
            ],
            explain: "Introduce the feature safely, develop it with a complication, test it under pressure, then give a release before the next idea.",
          },
          {
            type: "fill",
            prompt: "To restore every action's default controls for a Reset button, call InputSystem.actions.____().",
            accept: ["RemoveAllBindingOverrides"],
            explain: "RemoveAllBindingOverrides removes the overrides so the original binding paths apply again. Save the now-empty overrides afterwards.",
          },
          {
            type: "short",
            prompt: "Your producer asks you to 'add screen reader support' to the Parcel Drift menus before launch on Windows and Web. Explain what Unity 6.7 offers, what work is involved and what you would tell them about the Web build.",
            modelAnswer: "Unity 6.7's Accessibility module talks to native screen readers, and the Manual lists Narrator on Windows (plus TalkBack, iOS VoiceOver and macOS VoiceOver) as supported, so Windows is feasible. The module does not build the hierarchy automatically: we must create an AccessibilityHierarchy, add a node with a label and role for every menu control, handle invoked to activate it, keep the nodes in sync when panels open and close, and assign it to AssistiveSupport.activeHierarchy, which only takes effect while a screen reader is on. An experimental UI Toolkit setting can generate hierarchies from runtime panels, but it is experimental and needs testing. Web is not in the list of supported platforms, so I would not promise screen reader support there. Everything must be tested with Narrator itself.",
            keyPoints: [
              "Narrator on Windows is supported; Web is not in the supported list",
              "The hierarchy is built and kept in sync manually",
              "Nodes need labels, roles and invoked handlers",
              "activeHierarchy only applies while a screen reader is on; test with the real screen reader",
            ],
          },
        ],
      },
    },
    {
      id: "performance-debugging-shipping",
      title: "Performance, debugging and shipping",
      summary: "Measure with the Profiler and Frame Debugger, remove per-frame allocations with pooling, debug with logs, gizmos, assertions and breakpoints, test logic with Edit Mode tests, and ship with Build Profiles.",
      lessons: [
        {
          id: "profiling-and-optimisation",
          title: "Profiling and optimisation",
          objectives: [
            "Find expensive code and per-frame allocations with the Profiler's CPU Usage module",
            "Remove allocation spikes with caching and ObjectPool<T>",
            "Explain the SRP Batcher, static batching and GPU instancing and inspect draw calls with the Frame Debugger",
          ],
          body: `"The game feels slow" is not something you can fix. "The CPU spends 9 ms in \`PopupSpawner.Update\` on frames where a parcel is delivered, and allocates 40 KB" is. Performance work in Unity follows one rule: **measure, change one thing, measure again**. This lesson covers the tools for measuring, the most common causes of slow frames in small games, and the standard fixes. The numbers come from the Profiler in the Unity Editor, or from a build on your own device, never from this page.

## Frame budgets

At 60 frames per second each frame has about 16.7 ms for everything: scripts, physics, animation, UI and rendering. At 30 fps it has about 33.3 ms. A frame that runs over its budget is late, and players feel late frames as stutter more than they notice a lower average frame rate.

## The Profiler

Open it with **Window > Analysis > Profiler** (or **Ctrl+7**, **Cmd+7** on macOS). The top half shows charts from **modules** (CPU Usage, Rendering, Memory and others) over recent frames; click a frame to inspect it in the details pane below.

In the **CPU Usage** module, the **Hierarchy** view lists what ran in the selected frame, with columns including **Calls**, **Time ms** and **GC Alloc**, which the Manual describes as how much scripting heap memory was allocated in that frame. Sort by Time ms to find the expensive work, and by GC Alloc to find allocations. The **Timeline** view shows the same samples across threads, which helps you see whether the main thread or the render thread is the bottleneck.

Profiling Play mode in the Editor is quick and useful; Editor-only work appears under **EditorLoop** markers. The Manual notes that profiling a **development build** on the target platform gives the most accurate timings, so confirm important findings there.

### Custom markers

Unity's samples stop at your script's method names. To time a specific part of your code, wrap it in a \`ProfilerMarker\`:

\`\`\`csharp
using Unity.Profiling;
using UnityEngine;

public class RouteScanner : MonoBehaviour
{
    static readonly ProfilerMarker ScanMarker = new ProfilerMarker("RouteScanner.Scan");

    void Update()
    {
        using (ScanMarker.Auto())
        {
            // ... the work you want to see as its own row in the Profiler
        }
    }
}
\`\`\`

## Garbage collection

C# objects created with \`new\` (classes, arrays, lists, closures, most strings) live on the **managed heap**. When the heap has no free space for a new allocation, the **garbage collector** runs to reclaim unused memory, and that work happens on the main thread. Small allocations every frame add up to periodic collection work, which can show up as spikes. Common per-frame allocators in Unity code:

- Building strings every frame (\`"Score: " + score\`) for UI text that has not changed.
- \`new List<T>()\` or \`new T[]\` inside \`Update\`.
- LINQ queries and lambdas that capture variables in hot paths.
- Instantiating and destroying short-lived objects such as projectiles and popups.

The fixes are to **cache** (reuse a list, update a label only when its value changes) and to **pool**.

## Object pooling with ObjectPool&lt;T&gt;

\`UnityEngine.Pool.ObjectPool<T>\` keeps inactive objects ready for reuse instead of instantiating and destroying them. You supply functions for create, get, release and destroy.

:::example Worked example: pooling delivery popups
Each delivery spawns a floating "+100" popup that lives for under a second. Instantiating and destroying one per delivery is wasteful; a pool reuses a handful.

\`\`\`csharp
using UnityEngine;
using UnityEngine.Pool;

public class PopupPool : MonoBehaviour
{
    [SerializeField] ScorePopup prefab;
    ObjectPool<ScorePopup> pool;

    void Awake()
    {
        pool = new ObjectPool<ScorePopup>(
            createFunc: () =>
            {
                ScorePopup popup = Instantiate(prefab, transform);
                popup.Pool = pool;
                return popup;
            },
            actionOnGet: popup => popup.gameObject.SetActive(true),
            actionOnRelease: popup => popup.gameObject.SetActive(false),
            actionOnDestroy: popup => Destroy(popup.gameObject),
            collectionCheck: true,     // error if the same popup is released twice
            defaultCapacity: 8,
            maxSize: 32);
    }

    public void Show(Vector3 position, int points)
    {
        ScorePopup popup = pool.Get();
        popup.Play(position, points);
    }
}

public class ScorePopup : MonoBehaviour
{
    public IObjectPool<ScorePopup> Pool { get; set; }
    float hideAt;

    public void Play(Vector3 position, int points)
    {
        transform.position = position;
        // Show the points on your own text component here.
        hideAt = Time.time + 0.8f;
    }

    void Update()
    {
        transform.position += Vector3.up * Time.deltaTime;
        if (Time.time >= hideAt) Pool.Release(this);
    }
}
\`\`\`

Save the two components in separate files, \`PopupPool.cs\` and \`ScorePopup.cs\`, each with the \`using\` lines it needs. The popup returns itself to the pool rather than destroying itself. \`collectionCheck\` catches the classic pooling bug of releasing an object twice. \`maxSize\` limits how many inactive popups the pool holds; the Scripting API says instances released beyond that limit are not kept by the pool.
:::

## Update calls and scripting cost

Every active MonoBehaviour with an \`Update\` method is called from native code each frame. The Manual notes a small but significant overhead to invoking managed callbacks from unmanaged code, which matters when there are many instances. For hundreds of similar objects, its suggested pattern is a single update manager that calls a method on each registered object. For a small game, the simpler habits matter more: do not do work every frame that only needs doing on change, and disable components that have nothing to do.

## Rendering: draw calls and batching

The **Frame Debugger** (**Window > Analysis > Frame Debugger**) steps through every rendering event in a frame, so you can see how many draw calls a scene makes and why. Unity has several ways to reduce draw-call cost:

- **SRP Batcher** (URP, HDRP and custom SRPs; not the Built-in Render Pipeline): reduces the CPU cost of draw calls for materials that use the same shader variant. You can use many materials, as long as they share shader variants.
- **Static batching**: combines static meshes that share a material into larger buffers. It supports Mesh Renderers only, not Skinned Mesh Renderers.
- **GPU instancing**: draws many copies of the same mesh and material in one draw call, such as street lamps. Materials expose an **Enable GPU Instancing** option where supported. In URP and HDRP the SRP Batcher is on by default, and the Manual says instancing works only if you disable the SRP Batcher or make those objects incompatible with it. Ticking the option alone changes nothing there. Keep the SRP Batcher unless the Profiler shows that instancing is faster.

:::tip Try it in Unity
Call \`Show\` once a second. Record the GC Alloc of a delivery frame with the pool, then with a plain \`Instantiate\` and \`Destroy\`.

**Pass:** you have both numbers written down, and after the first few popups the pooled number is lower.
:::

## Common mistakes

- **Optimising without measuring.** Profile first; the slow part is rarely where you guess.
- **Trusting Play mode numbers alone.** Confirm with a development build on the target device.
- **Per-frame string building for unchanged UI.** Update text only when the value changes.
- **Pooled objects that keep state.** Reset everything in \`Play\` or \`actionOnGet\`.
- **Releasing an object twice.** Keep \`collectionCheck\` on while developing.
- **Hundreds of tiny materials with different shaders.** They defeat the SRP Batcher.`,
          keyTerms: [
            {
              term: "Frame budget",
              definition: "The time available per frame: about 16.7 ms at 60 fps.",
            },
            {
              term: "GC Alloc",
              definition: "Profiler column showing managed heap memory allocated in the selected frame.",
            },
            {
              term: "ObjectPool<T>",
              definition: "A Unity class that reuses inactive instances instead of creating and destroying them.",
            },
            {
              term: "ProfilerMarker",
              definition: "A named marker that makes a block of your code appear as its own Profiler sample.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Does it allocate every frame?",
            prompt: "Each line runs in Update every frame. Classify whether it allocates managed memory each frame or not.",
            categories: ["Allocates each frame", "No per-frame allocation"],
            items: [
              {
                text: "var nearby = new List<Collider>();",
                category: "Allocates each frame",
              },
              {
                text: "label.text = \"Score: \" + score;  (score changes every frame)",
                category: "Allocates each frame",
              },
              {
                text: "Instantiate(popupPrefab) followed later by Destroy",
                category: "Allocates each frame",
              },
              {
                text: "transform.position += velocity * Time.deltaTime;",
                category: "No per-frame allocation",
              },
              {
                text: "ScorePopup popup = pool.Get();  (pool already warmed up)",
                category: "No per-frame allocation",
              },
              {
                text: "nearby.Clear();  (list created once in Awake)",
                category: "No per-frame allocation",
              },
            ],
            explain: "new List, string concatenation and Instantiate create new managed objects every time. Vector arithmetic uses structs, a warmed-up pool hands back an existing instance, and clearing a cached list reuses its storage.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Every time a parcel is delivered, the frame time chart shows a spike. In the CPU Usage Hierarchy, the spike frames show DeliveryPopup instantiation near the top of the Time ms and GC Alloc columns.",
              prompt: "Which change targets this spike most directly?",
              options: [
                "Enable GPU instancing on the popup's material",
                "Pool the popups with ObjectPool<T>",
                "Move the delivery code into FixedUpdate",
                "Turn on Deep Profiling in the release build",
              ],
              answer: 1,
              feedback: [
                "Instancing reduces draw-call cost; it does not stop instantiation or allocation.",
                "Correct: reusing pooled popups removes the per-delivery instantiate and destroy.",
                "Moving the work to another callback does not remove it.",
                "Deep Profiling adds detail and overhead; it does not fix anything.",
              ],
              explain: "The Profiler shows where time and allocations go; the fix should target that work. Pooling replaces instantiate and destroy with reuse.",
            },
            {
              type: "single",
              prompt: "A project uses the Built-in Render Pipeline. Which statement about the SRP Batcher is correct?",
              options: [
                "It is supported and on by default",
                "It only works with Skinned Mesh Renderers",
                "It is not supported in the Built-in Render Pipeline",
                "It requires every object to use a different material",
              ],
              answer: 2,
              feedback: [
                "The Manual's compatibility table lists the Built-in Render Pipeline as not supported.",
                "Skinned meshes are not its defining requirement.",
                "Correct: URP, HDRP and custom SRPs support it; the Built-in pipeline does not.",
                "It works best when many materials share shader variants.",
              ],
              explain: "The SRP Batcher reduces CPU cost for materials that share a shader variant, and it requires a Scriptable Render Pipeline.",
            },
          ],
          takeaways: [
            "Measure first: the CPU Usage Hierarchy shows Time ms and GC Alloc per frame.",
            "Confirm findings in a development build on the target device.",
            "Cache objects and pool short-lived instances to remove per-frame allocations.",
            "Use the Frame Debugger to see draw calls, and reduce their cost with the SRP Batcher or static batching; in URP and HDRP, GPU instancing works only without the SRP Batcher.",
          ],
        },
        {
          id: "debugging-and-tests",
          title: "Debugging tools and Edit Mode tests",
          objectives: [
            "Use the Console, contextual logs, DrawRay and Gizmos to make problems visible",
            "Use assertions and IDE breakpoints appropriately",
            "Write and run Edit Mode tests for plain C# game logic",
          ],
          body: `Every game has bugs. What separates a frustrating week from a productive afternoon is technique: making the invisible visible, stopping the game at the right moment, and writing tests that catch a bug once so it can never quietly return. This lesson covers Unity's debugging tools from the simplest (a log line) to the most durable (an automated test). You use every tool below in the Unity Editor or in your code editor.

## The Console and logging

\`Debug.Log\`, \`Debug.LogWarning\` and \`Debug.LogError\` print to the **Console** window. Two habits make logs far more useful:

- **Pass a context object**: \`Debug.Log("Delivered", this)\`. Clicking the message in the Console then highlights that object in the Hierarchy, which matters when twenty drop zones share one script.
- **Log values, not just events**: \`Debug.Log($"Bump speed {speed:F1} at {transform.position}")\` answers the next question before you ask it.

The Console's toolbar helps too. **Collapse** shows only the first instance of repeated messages (useful for a null reference that fires every frame). **Error Pause** pauses Play mode whenever \`Debug.LogError\` is called, freezing the scene at the moment something went wrong so you can inspect it.

Remove or guard noisy logs once a bug is fixed. Logging every frame clutters the Console and costs time.

## Seeing the invisible: DrawRay and Gizmos

Physics bugs are hard to reason about because rays, trigger volumes and ranges are invisible. Make them visible:

- \`Debug.DrawRay(origin, direction, color)\` and \`Debug.DrawLine(start, end, color)\` draw lines in the Scene view (and in the Game view if Gizmos are enabled) for a frame. Use them inside the code that casts the ray, coloured by the result (Module 2).
- **Gizmos** are drawn by \`OnDrawGizmos\` (always) or \`OnDrawGizmosSelected\` (only when the object is selected) using \`Gizmos.DrawWireSphere\`, \`Gizmos.DrawWireCube\` and similar. They work in Edit mode too, so designers can see a drop zone's detection radius while building a level.

\`\`\`csharp
using UnityEngine;

public class MagnetPickup : MonoBehaviour
{
    [SerializeField, Min(0f)] float pullRadius = 4f;

    void OnDrawGizmosSelected()
    {
        Gizmos.color = new Color(0.2f, 0.8f, 1f);
        Gizmos.DrawWireSphere(transform.position, pullRadius);
    }
}
\`\`\`

## Assertions

An assertion states something that must be true and complains loudly if it is not. \`Debug.Assert(condition, message)\` logs an assertion message when the condition is false. The \`UnityEngine.Assertions.Assert\` class (\`Assert.IsNotNull\`, \`Assert.AreEqual\` and so on) goes further and throws an exception on failure. Both are controlled by the \`UNITY_ASSERTIONS\` define: the Scripting API explains that calls to \`Assert\` are only included in Development Builds (or with the Checked or Debug managed code variants), so they cost nothing in release builds. Use them for programmer mistakes, such as a missing Inspector reference in \`Awake\`, not for player-facing conditions.

## Breakpoints in your IDE

When logs are not enough, use a debugger. Visual Studio, Rider and VS Code (with their Unity support installed) can attach to the Unity Editor or a Player. The Manual's steps for the Editor: configure your IDE for Unity, set the Editor's **code optimization mode to Debug**, then attach the IDE to the Editor process. A breakpoint then pauses the whole Editor at that line, and you can inspect variables, step line by line, and see the call stack. The Manual notes that managed code debugging works on all platforms except **Web**.

Conditional breakpoints (break only when \`parcelsDelivered == 3\`) are especially useful in \`Update\`, which runs every frame.

## Automated tests with the Test Framework

Logs and breakpoints find a bug once. **Tests** check it forever. Unity's **Test Framework** runs NUnit tests in two modes:

- **Edit Mode tests** run in the Editor without entering Play mode. They are ideal for plain C# logic: scoring, timers, state machines, save data. The Manual states that their assembly definition must reference \`nunit.framework.dll\` and target only the Editor platform.
- **Play Mode tests** can run in Play mode or in a Player and can test MonoBehaviours, physics and scenes, at the cost of being slower.

In a new project your scripts go into a built-in assembly that a test assembly cannot reference, so give the game its own **assembly definition** first:

1. Select \`Assets/Scripts\` and choose **Assets > Create > Scripting > Assembly Definition**. Name it \`ParcelDrift\`.
2. In its Inspector, add \`Unity.InputSystem\` to the assembly definition references and press **Apply**. Without it, scripts that use the Input System stop compiling. Add any other package your scripts use.
3. Select \`Assets\` and choose **Assets > Create > Testing > Test Assembly Folder**. This makes a folder with a configured \`.asmdef\`.
4. In the test assembly's Inspector, add \`ParcelDrift\` to the references, check that Editor is the only platform and press **Apply**.
5. Open **Window > General > Test Runner** to run tests and see results.

This is why the course keeps rules in plain C# classes (Module 3): code with no scene dependency can be tested in milliseconds.

:::example Worked example: testing a delivery timer
The capstone's \`DeliveryTimer\` is a plain class with \`Start\`, \`Tick\`, \`AddTime\`, \`Remaining\` and an \`Expired\` event that must fire exactly once. These Edit Mode tests pin that behaviour down.

\`\`\`csharp
using NUnit.Framework;
using ParcelDrift.Logic;

public class DeliveryTimerTests
{
    [Test]
    public void Tick_CountsDownByElapsedTime()
    {
        var timer = new DeliveryTimer(30f);
        timer.Start();
        timer.Tick(2.5f);
        Assert.AreEqual(27.5f, timer.Remaining, 0.0001f);
    }

    [Test]
    public void Expired_FiresOnceAndClampsAtZero()
    {
        var timer = new DeliveryTimer(1f);
        int fired = 0;
        timer.Expired += () => fired++;
        timer.Start();
        timer.Tick(0.6f);
        timer.Tick(0.6f);
        timer.Tick(0.6f);
        Assert.AreEqual(1, fired);
        Assert.AreEqual(0f, timer.Remaining);
    }

    [TestCase(65.2f, "1:06")]
    [TestCase(0f, "0:00")]
    public void Format_RoundsUpToWholeSeconds(float seconds, string expected)
    {
        Assert.AreEqual(expected, DeliveryTimer.Format(seconds));
    }
}
\`\`\`

Each test follows **arrange, act, assert**. The float comparison passes a tolerance, because floating-point arithmetic is not exact. \`[TestCase]\` runs one method with several inputs. The second test encodes a real bug class: an expiry event firing on every frame after zero would award or punish the player repeatedly.
:::

A good routine when you find a bug in logic code: write a failing test that reproduces it, fix the code, watch the test pass, and keep the test.

:::tip Try it in Unity
Follow the five setup steps. Write one test for a rule in your game, break the rule on purpose, and then fix it.

**Pass:** the test goes red and then green in the Test Runner, and the game still compiles and runs.
:::

## Common mistakes

- **Logs with no context.** Pass the object and log the values involved.
- **Debugging physics blind.** Draw the rays and volumes.
- **Expecting breakpoints to hit with Release optimization.** Switch the Editor's code optimization mode to Debug.
- **Using assertions for player input.** Assertions are compiled out of release builds; validate real input properly.
- **Logic only testable in Play mode.** Move rules into plain C# classes.
- **A test assembly that cannot see the game code.** Reference your game's assembly definition from the test assembly.
- **Comparing floats exactly.** Use a tolerance.`,
          keyTerms: [
            {
              term: "Gizmos",
              definition: "Editor-only drawings from OnDrawGizmos or OnDrawGizmosSelected used to visualise data.",
            },
            {
              term: "Edit Mode test",
              definition: "A Test Framework test that runs in the Editor without entering Play mode.",
            },
            {
              term: "Error Pause",
              definition: "A Console option that pauses Play mode when Debug.LogError is called.",
            },
            {
              term: "Code optimization mode",
              definition: "The Editor setting that must be Debug for an IDE to debug scripts effectively.",
            },
          ],
          exercise: {
            type: "predict",
            title: "How many tests pass?",
            language: "csharp",
            code: `using NUnit.Framework;

public static class Stars
{
    // Intended: 1 star at 300+, 2 stars at 600+, 3 stars at 900+.
    public static int For(int score)
    {
        if (score > 900) return 3;
        if (score >= 600) return 2;
        if (score >= 300) return 1;
        return 0;
    }
}

public class StarsTests
{
    [Test] public void Zero_GivesNoStars() => Assert.AreEqual(0, Stars.For(0));
    [Test] public void ExactlyThreeHundred_GivesOne() => Assert.AreEqual(1, Stars.For(300));
    [Test] public void ExactlyNineHundred_GivesThree() => Assert.AreEqual(3, Stars.For(900));
    [Test] public void NineHundredFifty_GivesThree() => Assert.AreEqual(3, Stars.For(950));
}`,
            prompt: "When these four tests run in the Test Runner, how many pass? Answer with a number.",
            accept: ["3", "three"],
            explain: "Zero gives 0, 300 gives 1 and 950 gives 3, so three tests pass. 900 fails the first check because the code uses > instead of >=, and falls through to return 2, so ExactlyNineHundred_GivesThree fails. Boundary tests like this one are exactly what catch off-by-one comparisons.",
          },
          check: [
            {
              type: "single",
              prompt: "You set a breakpoint in Visual Studio, attach to the Editor and enter Play mode, but it never pauses and variables show as optimised away. What does the Manual say to set?",
              options: [
                "Set the Editor's code optimization mode to Debug",
                "Enable Error Pause in the Console",
                "Turn on Deep Profiling in the Profiler",
                "Switch the active build profile to Web",
              ],
              answer: 0,
              feedback: [
                "Correct: debugging in the Editor requires the Debug code optimization mode.",
                "Error Pause pauses on LogError calls; it does not affect the debugger.",
                "Deep Profiling is a profiling feature, not a debugging one.",
                "Managed debugging is not supported on Web, so this would make things worse.",
              ],
              explain: "The Manual's steps: configure your IDE, set the Editor's code optimization mode to Debug, then attach the IDE to the Editor process.",
            },
            {
              type: "scenario",
              scenario: "Your Edit Mode test assembly compiles on its own, but `using ParcelDrift.Logic;` in a test file reports that the namespace cannot be found.",
              prompt: "What is the most likely fix?",
              options: [
                "Move the tests into a Play Mode test assembly so they run in the player loop",
                "Mark the game classes with [Test]",
                "Remove nunit.framework.dll from the test assembly",
                "Add a reference from the test assembly definition to the game's assembly definition",
              ],
              answer: 3,
              feedback: [
                "Play Mode assemblies have the same reference rules.",
                "[Test] marks test methods, not code under test.",
                "Edit Mode tests require nunit.framework.dll.",
                "Correct: a test assembly can only see code in assemblies it references.",
              ],
              explain: "Assembly definitions isolate code. The test assembly must reference the game assembly (in the capstone, ParcelDrift) to use its types.",
            },
          ],
          takeaways: [
            "Log with context objects and values; use Collapse and Error Pause.",
            "Draw rays and Gizmos to see physics and ranges.",
            "Assertions are for programmer errors and are only included in development-style builds.",
            "Keep rules in plain C# and pin them down with Edit Mode tests that include boundary values.",
          ],
        },
        {
          id: "building-and-capstone-prep",
          title: "Build Profiles, Web and desktop builds, and capstone preparation",
          objectives: [
            "Create and switch Build Profiles and manage their Scene Lists",
            "Compare desktop and Web builds and their constraints",
            "Prepare a release checklist and plan the capstone",
          ],
          body: `A game only exists for players once it is built. This final lesson covers Unity 6.7's **Build Profiles**, the practical differences between desktop and Web builds, and a checklist for shipping the capstone, then points to where to go next. You make and test the builds with the Unity Editor on your own computer.

## Build Profiles

Open **File > Build Profiles**. The window has two kinds of entry:

- **Platform profiles** (Windows, Mac, Linux, Web and so on). The Manual notes that in new projects the Platforms pane is hidden by default; to show it, go to **Edit > Project Settings > Editor > Build Profiles** and disable **Hide Classic Platforms**. Platform profiles share some settings, such as Development Build, and share the same scene data.
- **Build profiles** that you create with **Add Build Profile**, which opens the Platform Browser. Each is saved as an asset (friendly to version control), and its settings are independent. You can name several per platform, such as "Desktop Dev" and "Desktop Release". If a platform module is missing, the Platform Browser offers **Install with Unity Hub**.

Select a profile and **Switch Profile** to make it the active one.

### The Scene List

Unity builds scenes in the order of the **Scene List**, and the first one is the scene the build starts in. For the bootstrap pattern (Module 3), that must be \`Bootstrap\`. A custom build profile does not have its own scene list until you add one with **Add Settings > Scene List**; until then it uses the global scene list. Uncheck a scene to exclude it without removing it from the list. Any scene you load by name at runtime must be in the list the build actually uses.

### Development builds

Ticking **Development Build** builds the Player in development mode, which by default includes the Profiler and assertions. Only then can you enable **Autoconnect Profiler** (connect the Profiler to the build automatically) and **Deep Profiling** (records every function call, but can slow scripts down). **Script Debugging** includes debug symbols and unoptimised code so an IDE can debug the Player. Use development builds for testing and profiling on real hardware; ship release builds.

### Player settings that matter early

**Edit > Project Settings > Player** holds the company name, product name and version. Set them before players have save files: the Scripting API's examples of \`persistentDataPath\` include the company and product names in the path (for example on Windows, macOS and Linux), so renaming later can make the game look for saves in a new folder.

## Desktop versus Web

| | Desktop (Windows, macOS, Linux) | Web |
|---|---|---|
| Distribution | Download an executable and data folder | Host files on a web server; players open a page |
| Save location | A folder under \`persistentDataPath\` | \`persistentDataPath\` maps to browser IndexedDB storage |
| PlayerPrefs | Registry, \`.plist\` or a config file | IndexedDB, up to 1 MB |
| C# threads | Available | Managed C# threads are not supported |
| IDE debugging of managed code | Supported | Not supported (the Manual lists Web as the exception) |

For the capstone none of these block a Web build: it uses \`Awaitable\` and coroutines rather than threads, and small JSON saves. Remember that browser storage can be cleared by the player or the browser, so treat Web saves as convenient rather than permanent. The Manual also warns that the basic web server used by Build and Run does not support data caching; for real testing, host the build on a proper web server.

:::example Worked example: a release checklist for Parcel Drift
Before tagging a build as a release candidate, the team runs this checklist. Each item is a yes/no question with an owner.

1. **Scenes**: the active profile's Scene List is Bootstrap, MainMenu, Level1, Level2, Level3, all checked, Bootstrap first.
2. **Identity**: company name, product name and version are set in Player settings.
3. **Tests**: all Edit Mode tests pass in the Test Runner.
4. **Clean Console**: a full play-through in a development build logs no errors or warnings.
5. **Performance**: a development build profiled on the slowest target machine stays within the frame budget on the busiest level, with no per-frame GC Alloc in gameplay.
6. **Input**: every screen is usable with keyboard only and with a gamepad only; rebinds survive a restart.
7. **Accessibility**: text at maximum scale does not clip; captions, shape cues and reduced motion work; colour is never the only cue.
8. **Saves**: deleting the save file, corrupting it and loading a save from the previous version all lead to a working game.
9. **Release build**: Development Build is off for the release profile, and the release build has been launched once on each target platform.

The checklist is deliberately boring. Its value is that the same checks run every time, by anyone on the team, instead of relying on someone remembering.
:::

## Preparing for the capstone

The capstone asks you to build **Parcel Drift**, the hover-courier delivery game used throughout this course. It brings every module together: prefabs and the lifecycle (Module 1), Input System actions and Rigidbody physics (Module 2), a bootstrap scene, ScriptableObject level data, a state machine and JSON saves (Module 3), Animator feedback and a UI Toolkit HUD with menus (Module 4), greyboxed levels, rebinding and accessibility options (Module 5), and profiling, tests and a build (Module 6). Plan your time around the milestones in the project brief, get a single level playable end to end early, and keep Edit Mode tests green as you go.

## Where to go next

- [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming) deepens the design theory this course linked to: core loops, feedback, level pacing and accessible design.
- [Godot Game Development](#/course/godot-game-development) builds complete 2D games in the open-source Godot engine with GDScript, a useful comparison once you know Unity's component model.
- [Three.js and Interactive 3D Web Development](#/course/threejs-interactive-3d-web) is a route into browser-native 3D if the Web build made you curious about the platform.

:::tip Try it in Unity
Create a desktop build profile with its own Scene List that leaves out one level. Tick **Development Build**, build it and try to open that level.

**Pass:** the build starts in the first listed scene, and opening the missing level reports an exception. Add the level, rebuild, and it loads.
:::

## Common mistakes

- **The wrong first scene.** A build that starts in a level skips the bootstrap systems.
- **Scenes missing from the profile's list.** Loading them by name throws at runtime.
- **Shipping a development build.** It includes the Profiler and assertions; use a release profile.
- **Renaming the product after release.** Save paths can change with it.
- **Testing the Web build only in Build and Run.** Host it on a real server before judging loading behaviour.
- **Assuming Web saves are permanent.** Browser storage can be cleared.`,
          keyTerms: [
            {
              term: "Build Profile",
              definition: "A saved set of build settings for a platform, stored as an asset.",
            },
            {
              term: "Scene List",
              definition: "The ordered scenes included in a build; the first is the starting scene.",
            },
            {
              term: "Development Build",
              definition: "A build mode that includes the Profiler and assertions for testing.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Your capstone plan",
            prompt: "Write a one-page plan for Parcel Drift: which target platform you will build first and why, the order you will tackle the milestones, the riskiest feature and how you will de-risk it early, and which items from the release checklist you will automate or check after every milestone.",
            guidance: "A strong plan picks one platform first (desktop is the simplest to debug; Web adds storage and threading constraints), gets one level playable end to end before adding the other two, names a specific risk (for example hover physics feel or rebinding composites) with an early spike, and runs the Edit Mode tests and a keyboard-only and gamepad-only pass after every milestone.",
          },
          check: [
            {
              type: "single",
              prompt: "You create a new Web build profile and never add Scene List settings to it. Which scenes does it build?",
              options: [
                "No scenes, so the build fails",
                "The global scene list",
                "Only the currently open scene",
                "Every scene in the Assets folder",
              ],
              answer: 1,
              feedback: [
                "It does not fail for that reason.",
                "Correct: without its own Scene List, a build profile uses the global scene list.",
                "Open scenes are only added if you choose Add Open Scenes.",
                "Unity builds only scenes in a scene list.",
              ],
              explain: "The Manual states that build profiles do not override the scene list unless you add it with Add Settings; otherwise the global scene list is used.",
            },
            {
              type: "multi",
              prompt: "Which statements about Unity's Web platform are supported by the Manual or Scripting API? Select all that apply.",
              options: [
                "persistentDataPath maps to browser IndexedDB storage",
                "Managed C# threads are not supported",
                "Managed code debugging with an IDE is not supported",
                "PlayerPrefs on Web have no size limit",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct: the Scripting API describes IndexedDB-backed storage on Web.",
                "Correct: the Web technical overview lists this limitation.",
                "Correct: the Manual says managed code debugging works on all platforms except Web.",
                "The PlayerPrefs page gives a 1 MB limit for Web.",
              ],
              explain: "Web builds keep saves in IndexedDB (PlayerPrefs up to 1 MB), cannot use managed C# threads, and cannot be debugged with an attached IDE.",
            },
          ],
          takeaways: [
            "Use File > Build Profiles; custom profiles keep independent settings and optional Scene Lists.",
            "The first scene in the Scene List is the starting scene; keep Bootstrap first.",
            "Use development builds to profile and debug, and release builds to ship.",
            "Plan Web builds around IndexedDB saves, no managed threads and no IDE debugging.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order a sound workflow for fixing a stutter reported by playtesters.",
            items: [
              "Reproduce the stutter and record it in the Profiler",
              "Select a spike frame and sort the CPU Usage Hierarchy by Time ms and GC Alloc",
              "Change one thing that targets the expensive or allocating work",
              "Profile again under the same conditions to compare",
              "Confirm the result in a development build on the target device",
            ],
            explain: "Measure, target, change one thing, measure again, then confirm where it matters: on the target hardware.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "This pooled bullet flies the right way the first time, but the wrong way when it is reused. One line only works if the bullet starts at rest. Click it.",
            code: `using UnityEngine;
using UnityEngine.Pool;

public class Bullet : MonoBehaviour
{
    public IObjectPool<Bullet> Pool { get; set; }
    Rigidbody body;

    void Awake() => body = GetComponent<Rigidbody>();

    public void Fire(Vector3 position, Vector3 velocity)
    {
        transform.position = position;
        body.AddForce(velocity, ForceMode.VelocityChange);
    }

    void OnCollisionEnter(Collision collision) => Pool.Release(this);
}`,
            answerLine: 14,
            fix: "        body.linearVelocity = velocity;",
            explain: "A pooled bullet keeps the velocity it had when it was released. Adding a velocity change on top of the old velocity sends it the wrong way. Set linearVelocity directly (and reset angularVelocity) when reusing it.",
          },
          {
            type: "multi",
            prompt: "Which are good uses of Debug.Assert or UnityEngine.Assertions? Select all that apply.",
            options: [
              "Checking in Awake that a required Inspector reference is assigned",
              "Checking that a state machine never reaches an impossible transition",
              "Validating a player's typed save-file name in a release build",
              "Rejecting a malformed save file that a player edited by hand and placed in persistentDataPath",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: a missing reference is a programmer setup error.",
              "Correct: an impossible state indicates a code bug.",
              "Assertions are not included in release builds, so player input must be validated with normal code.",
              "Bad files come from outside the program and need real handling, not an assertion.",
            ],
            explain: "Assertions catch programmer mistakes during development and are compiled out unless UNITY_ASSERTIONS is defined. Untrusted input needs ordinary validation.",
          },
          {
            type: "scenario",
            scenario: "The team's Windows build starts in Level1 instead of the main menu, and pressing Quit to Menu throws an exception saying the scene cannot be loaded.",
            prompt: "What is the most likely cause?",
            options: [
              "The Web profile is active instead of Windows",
              "Development Build is turned off",
              "The Scene List is missing Bootstrap and MainMenu, or has Level1 first",
              "Bootstrap and MainMenu were not open in the Editor when the build was made",
            ],
            answer: 2,
            feedback: [
              "The platform does not change which scene starts first.",
              "Release builds still load scenes normally.",
              "Correct: the first listed scene starts the build, and unlisted scenes cannot be loaded.",
              "A scene does not have to be open. Unity builds the scenes in the list.",
            ],
            explain: "Unity starts a build in the first scene of the Scene List, and LoadSceneAsync throws for scenes that are not in the list.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Fill the blank so an object comes from the pool instead of being instantiated.",
            code: "ScorePopup popup = pool.____();",
            accept: ["Get"],
            explain: "ObjectPool<T>.Get returns an inactive pooled instance (creating one if the pool is empty) and runs actionOnGet. Release returns it.",
          },
          {
            type: "short",
            prompt: "Explain why the capstone keeps DeliveryTimer, ScoreCalculator and GameStateMachine as plain C# classes rather than MonoBehaviours, and how that affects testing and debugging.",
            modelAnswer: "Plain C# classes have no dependency on scenes, GameObjects or the player loop, so Edit Mode tests can create them with new, call methods with exact values (such as Tick(0.6f)) and assert on results in milliseconds without entering Play mode. Boundary cases such as a timer expiring exactly once or a score exactly on a star threshold can be pinned down and re-run after every change. MonoBehaviours then become thin adapters that pass Time.deltaTime or input into the logic and show results, which keeps scene-specific bugs separate from rule bugs and makes debugging faster.",
            keyPoints: [
              "No scene or player-loop dependency",
              "Fast, deterministic Edit Mode tests with exact inputs",
              "Boundary cases are easy to cover",
              "MonoBehaviours become thin adapters around the logic",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Parcel Drift: a hover-courier delivery game",
    brief: "Build Parcel Drift, a small original 3D game in Unity 6.7 LTS. The player pilots a hover-courier through a greyboxed town and delivers parcels to drop zones before a route timer runs out. Each delivery adds a little time and scores points; bumping into scenery costs points. The game has a main menu, three levels of rising difficulty, a HUD with captions, pause and settings menus, rebindable controls, accessibility options and best scores saved as JSON. A reference implementation with every C# script, UXML and USS file, an Edit Mode test suite and step-by-step Unity 6.7 setup instructions is provided in the course repository under docs/course-production/game-development/capstones/unity-game-development-csharp. Its scripts were compile-checked against the Unity 6.7 (6000.7.0f1) assemblies but the game was not played in the editor, so treat it as a guide to compare against, not as a finished product to copy. Three files, SaveService.cs, HudController.cs and LogicTests.cs, were edited after that check to match these lessons and have not been compiled since. Build your own version, test it in the editor and on your target platform, and document what you changed. Allow about 45 hours if you reuse the lesson code; each milestone suggests its share. A first Unity project may take 60. The Academy cannot list more than 40 hours for a project, so the time shown for this one is too low.",
    requirements: [
      "Use Unity 6.7 LTS with the Input System package and project-wide actions; gameplay scripts read named actions (Move, Sprint, Pause), never specific keys.",
      "The courier is a Rigidbody moved with forces in FixedUpdate using the Unity 6 property names (linearVelocity, linearDamping), hovers using a raycast with a LayerMask that ignores triggers, and counts bumps from OnCollisionEnter. It turns with torque, pushes along its own forward direction, and a camera moved in LateUpdate follows it.",
      "Drop zones are trigger colliders on their own layer, with the Layer Collision Matrix configured so only the courier can trigger them; each zone shows its state with a shape as well as a colour.",
      "A Bootstrap scene is first in the Build Profile's Scene List, stays loaded, and swaps MainMenu and three level scenes additively with LoadSceneAsync, calling SetActiveScene after each load.",
      "Level definitions (scene, base time, parcels, bonus seconds, star thresholds) are ScriptableObject assets; runtime values never write into them.",
      "A game state machine with explicit allowed transitions drives Boot, MainMenu, Loading, Playing, Paused, LevelComplete and LevelFailed, and pausing uses Time.timeScale.",
      "Best scores per level are saved as versioned JSON in Application.persistentDataPath by writing a temporary file, swapping it in and keeping a backup. Missing, empty or malformed files fall back to the backup or a fresh save without crashing, and a damaged or newer-version file is never overwritten.",
      "The HUD and menus use UI Toolkit with Panel Renderer components; every screen is fully usable with keyboard only, gamepad only and mouse, with a visible focus style and an initial focused button.",
      "At least one Animator Controller with parameters and transitions gives delivery or courier feedback, and at least one short effect uses a code tween or USS transition.",
      "Settings include interactive rebinding of individual bindings (including composite parts) saved and loaded across restarts, text scaling, captions, shape cues, reduced motion and a difficulty option that changes the route timer.",
      "Short-lived delivery popups are pooled with ObjectPool<T>, and the busiest level shows no per-frame GC Alloc during normal driving in the Profiler.",
      "An Edit Mode test assembly covers the timer, score calculation, save data and state machine, and all tests pass in the Test Runner.",
    ],
    milestones: [
      {
        id: "foundations-and-movement",
        title: "Project, input and a hovering courier",
        description: "Create the Unity 6.7 project, add Move, Sprint and Pause to the project-wide actions, build a courier prefab that hovers and steers on a greybox street, and add a camera that follows it. Allow about 7 hours.",
        checks: [
          "Play mode shows the courier hovering at a steady height over Ground-layer geometry",
          "The camera follows the courier through turns in LateUpdate without judder",
          "Steering and boosting work with keyboard and gamepad through actions, not key codes",
          "The Console shows no errors and no obsolete-API warnings",
        ],
      },
      {
        id: "deliveries-and-rules",
        title: "Drop zones, timer and scoring",
        description: "Add trigger drop zones with shape and colour states, a plain C# DeliveryTimer and ScoreCalculator, and a LevelSession that ends the route on completion or timeout. Allow about 7 hours.",
        checks: [
          "Entering a zone delivers once and changes its icon as well as its colour",
          "The timer counts down, gains bonus time per delivery and ends the route at zero exactly once",
          "Edit Mode tests for the timer and scoring pass in the Test Runner",
        ],
      },
      {
        id: "scenes-data-and-saves",
        title: "Bootstrap flow, level data and saves",
        description: "Create Bootstrap, MainMenu and three level scenes, LevelData and LevelCatalog assets, the GameStateMachine and the JSON save service. Allow about 7 hours.",
        checks: [
          "Playing from Bootstrap opens the menu, starts each level and returns to the menu without duplicate systems",
          "Best scores survive quitting and restarting",
          "Deleting or corrupting the save file still lets the game start",
        ],
      },
      {
        id: "ui-and-feedback",
        title: "HUD, menus and animation feedback",
        description: "Build the UI Toolkit HUD, pause menu, results panel and main menu on Panel Renderers, and add Animator and tween feedback for deliveries and bumps. Allow about 8 hours.",
        checks: [
          "Every screen can be completed with keyboard only and with gamepad only",
          "Pausing stops the courier and timer, and Resume, Cancel and Pause behave predictably",
          "Delivery and bump feedback plays at the right moment",
        ],
      },
      {
        id: "levels-and-accessibility",
        title: "Three levels, rebinding and accessibility options",
        description: "Greybox three levels from tested metrics with rising difficulty, then add the settings panel with rebinding, text scale, captions, shape cues, reduced motion and difficulty. Allow about 12 hours.",
        checks: [
          "Each level introduces or develops one idea and every zone is visible from at least one approach",
          "Rebinding a single key and a composite part works, persists after restart and can be reset",
          "Maximum text scale does not clip the HUD or menus",
        ],
      },
      {
        id: "performance-and-build",
        title: "Profiling, tests and a release build",
        description: "Pool delivery popups, profile the busiest level, make the full Edit Mode suite pass, and produce a desktop release build (and optionally a Web build) from a Build Profile. Allow about 4 hours.",
        checks: [
          "The CPU Usage Hierarchy shows no per-frame GC Alloc during normal driving",
          "All Edit Mode tests pass",
          "The release build starts in Bootstrap and plays all three levels",
        ],
      },
    ],
    testCases: [
      {
        name: "Complete a route",
        steps: "Start from Bootstrap, choose Level 1 from the menu, and deliver every parcel before the timer ends.",
        expected: "Each delivery adds bonus time, shows a popup and a caption (when captions are on). The results panel shows 'Route complete', the score and stars, focus lands on Next, and the best score appears in the menu afterwards.",
      },
      {
        name: "Run out of time",
        steps: "Start Level 1 and drive without delivering until the timer reaches zero.",
        expected: "When the time left reaches the low-time threshold (15 seconds by default) the timer shows LOW, changes style and a caption announces it. At zero the courier stops responding, the results panel says 'Out of time' with Retry focused, and no best score is recorded for an incomplete route.",
      },
      {
        name: "Pause with keyboard and gamepad",
        steps: "During a route press Escape, navigate the pause menu with arrow keys, press Escape again; repeat with a gamepad's Start, D-pad and Cancel button.",
        expected: "The game pauses (courier and timer stop), Resume is focused, navigation moves between buttons, and one press of Cancel or Pause closes the menu without it reopening.",
      },
      {
        name: "Rebind and persist",
        steps: "Open Settings, rebind Sprint to another key and the Move 'up' part to another key, quit the game completely and restart it.",
        expected: "The settings show the new bindings with readable names, both work in a level after restart, and Reset Controls restores the defaults.",
      },
      {
        name: "Corrupted save",
        steps: "Set a new best score at least twice, so that a backup exists. Quit the game, replace the contents of parcel-drift-save.json in persistentDataPath with the text {not json, then start the game. Set another best score so that both files exist again, quit, damage the save and its backup, and start again.",
        expected: "The game starts without an exception both times: first with the scores from the backup, then with no best scores. The damaged file is kept under another name, and completing a level writes a valid save file again.",
      },
      {
        name: "Accessibility options",
        steps: "In Settings set text size to maximum, turn on reduced motion and shape cues, set difficulty to Relaxed, then play Level 1.",
        expected: "All HUD and menu text is larger without clipping, the timer and popups no longer animate their movement, zones show extra shape cues, and the starting time is 1.5 times the level's base time.",
      },
      {
        name: "Edit Mode tests",
        steps: "Open Window > General > Test Runner, select the EditMode tab and choose Run All.",
        expected: "All tests in the ParcelDrift.Tests.EditMode assembly pass.",
      },
    ],
    rubric: [
      {
        criterion: "Architecture and code quality",
        levels: {
          excellent: "Rules live in tested plain C# classes; MonoBehaviours are thin; data is in ScriptableObjects; no obsolete APIs; events are always unsubscribed.",
          proficient: "Most rules are separated from MonoBehaviours and data assets are used; minor duplication or a few direct cross-scene references remain.",
          developing: "Logic is spread through MonoBehaviours, values are hard-coded, or runtime state is written into assets.",
        },
      },
      {
        criterion: "Input, physics and feel",
        levels: {
          excellent: "Action-based input on all devices, physics in FixedUpdate, a stable hover, correct layers and triggers, and tuned movement that is fun to drive.",
          proficient: "Controls and physics work reliably with small issues such as jitter or an occasional missed trigger.",
          developing: "Input is read from specific keys, physics runs in Update, or triggers and layers misbehave.",
        },
      },
      {
        criterion: "Game flow and persistence",
        levels: {
          excellent: "Bootstrap flow, additive loading, a strict state machine and robust versioned saves all work, including corrupted and missing files.",
          proficient: "Scenes, states and saves work on the normal path; one edge case (such as a corrupted file) is not handled.",
          developing: "Scenes duplicate systems, states conflict, or saves are lost or crash the game.",
        },
      },
      {
        criterion: "UI, feedback and accessibility",
        levels: {
          excellent: "All screens work with keyboard, gamepad and mouse; text scales cleanly; no colour-only cues; captions, reduced motion, difficulty and full rebinding persist.",
          proficient: "Most screens are navigable and most options work, with small gaps such as one clipped label or one colour-only cue.",
          developing: "Menus need a mouse, options are missing or do not persist, or information relies on colour alone.",
        },
      },
      {
        criterion: "Level design",
        levels: {
          excellent: "Three greyboxed levels built from tested metrics, with clear pacing, landmarks and fair timers confirmed by playtests.",
          proficient: "Three playable levels with some pacing; one level is noticeably too easy, too hard or hard to navigate.",
          developing: "Levels are untested, inconsistent in size, or hide drop zones.",
        },
      },
      {
        criterion: "Performance, testing and shipping",
        levels: {
          excellent: "Profiler evidence of no per-frame allocations in gameplay, pooled popups, a passing Edit Mode suite and a release build that starts in Bootstrap.",
          proficient: "A release build and passing tests exist, but profiling evidence or pooling is incomplete.",
          developing: "No working build, failing or missing tests, or no profiling.",
        },
      },
    ],
    estimatedMinutes: 2400,
    stretch: [
      "Add screen reader support for the menus with Unity's Accessibility module: build an AccessibilityHierarchy with labelled, role-tagged nodes, keep it in sync with open panels, and test it with Narrator or VoiceOver.",
      "Give the follow camera a reduced-motion variant that removes sway and smoothing.",
      "Add a ghost replay of the player's best run using recorded positions.",
      "Write Play Mode tests that load a level and check that a drop zone delivers when the courier enters it.",
      "Publish a Web build on a static host and compare its loading and save behaviour with the desktop build.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "You change the hover strength on the Courier prefab asset. Which couriers in your levels pick up the new value?",
        options: [
          "Instances that don't override the field",
          "Only couriers placed after the change",
          "No instances until Apply is pressed on each",
          "Only couriers in the currently open scene",
        ],
        answer: 0,
        feedback: [
          "Correct: prefab edits flow to instances and variants unless they override the field.",
          "Existing instances are linked to the prefab too.",
          "Apply pushes an instance's overrides back to the prefab; it is not needed here.",
          "Instances in every scene are linked to the asset.",
        ],
        explain: "Instances and variants inherit from the prefab asset. Fields they override keep their own values.",
      },
      {
        type: "order",
        prompt: "Order these MonoBehaviour messages for a script on an object that is active when the scene loads.",
        items: [
          "Awake",
          "OnEnable",
          "Start",
          "FixedUpdate or Update in the first frames",
          "OnDisable when the object is deactivated",
          "OnDestroy",
        ],
        explain: "Awake runs first, then OnEnable, then Start before the first frame update. Per-frame and physics callbacks follow; OnDisable runs when the object is deactivated or destroyed, and OnDestroy last.",
      },
      {
        type: "debug",
        language: "text",
        prompt: "The boost meter refills at different speeds on fast and slow machines. Click the line with the bug.",
        code: `using UnityEngine;

public class BoostMeter : MonoBehaviour
{
    [SerializeField] float refillPerSecond = 0.25f;
    public float Charge { get; private set; }

    void Update()
    {
        Charge = Mathf.Min(1f, Charge + refillPerSecond);
    }
}`,
        answerLine: 10,
        fix: "        Charge = Mathf.Min(1f, Charge + refillPerSecond * Time.deltaTime);",
        explain: "A per-second rate must be multiplied by Time.deltaTime in Update. Without it, the meter refills by a fixed amount per frame, so faster machines refill faster.",
      },
      {
        type: "scenario",
        scenario: "A hint panel should fade in over two seconds when the level starts. The team is choosing between a coroutine and an async Awaitable method.",
        prompt: "Which statement is accurate for Unity 6.7?",
        options: [
          "Only coroutines can wait for the next frame",
          "An Awaitable can be awaited any number of times, so share one instance",
          "Disabling the MonoBehaviour with enabled = false stops its running coroutines",
          "Either can drive it, but never await one Awaitable twice",
        ],
        answer: 3,
        feedback: [
          "Awaitable.NextFrameAsync also waits for the next frame.",
          "Awaitables are pooled; the Scripting API says never to await one more than once.",
          "Disabling the component does not stop coroutines; deactivating the GameObject does.",
          "Correct: both approaches can drive the fade, each with its own rules.",
        ],
        explain: "Coroutines stop when their GameObject is deactivated or destroyed, but not when the component is disabled. Awaitable instances are pooled and must not be awaited twice.",
      },
      {
        type: "multi",
        prompt: "Which practices follow the Input System approach taught in this course? Select all that apply.",
        options: [
          "Reading a Move action with ReadValue<Vector2>() in Update",
          "Subscribing to a Pause action's performed callback in OnEnable and unsubscribing in OnDisable",
          "Checking Keyboard.current.spaceKey in gameplay scripts so jump always uses Space",
          "Using PlayerInput with PlayerInputManager for local split-screen joining",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct: poll continuous values each frame.",
          "Correct: callbacks suit one-off presses, and pairing subscriptions avoids leaks.",
          "Hard-coding a key bypasses actions and breaks rebinding and gamepads.",
          "Correct: PlayerInput's strength is local multiplayer device handling.",
        ],
        explain: "Gameplay reads named actions, polling continuous values and subscribing to discrete presses, and uses PlayerInput when local multiplayer is needed.",
      },
      {
        type: "fill",
        prompt: "In Unity 6, the Rigidbody property formerly called drag is named ____.",
        accept: ["linearDamping"],
        explain: "Unity 6 renamed drag to linearDamping (and velocity to linearVelocity, angularDrag to angularDamping).",
      },
      {
        type: "scenario",
        scenario: "A pressure plate (static box collider with Is Trigger on, layer Plates) never reports OnTriggerEnter when the courier (dynamic Rigidbody, layer Courier) drives over it. Scripts and colliders look correct.",
        prompt: "What should you check next?",
        options: [
          "Whether the plate's script uses Update instead of FixedUpdate",
          "The Layer Collision Matrix for Courier and Plates",
          "Whether the courier's Rigidbody is set to Interpolate",
          "Whether the plate's material uses GPU instancing",
        ],
        answer: 1,
        feedback: [
          "Trigger messages do not depend on which update method the script has.",
          "Correct: an unticked layer pair produces neither collisions nor trigger messages.",
          "Interpolation affects rendering smoothness, not trigger detection.",
          "Rendering settings do not affect physics messages.",
        ],
        explain: "With a trigger and a dynamic body in the pair, the remaining common cause is the Layer Collision Matrix.",
      },
      {
        type: "code",
        language: "text",
        prompt: "Fill the blank so the ground probe ignores trigger volumes such as drop zones.",
        code: "Physics.Raycast(origin, Vector3.down, out RaycastHit hit, 3f, groundMask, QueryTriggerInteraction.____);",
        accept: ["Ignore"],
        explain: "QueryTriggerInteraction.Ignore stops the ray from hitting trigger colliders. The alternatives are Collide and UseGlobal.",
      },
      {
        type: "single",
        prompt: "A level script in a Bootstrap-based game calls LoadSceneAsync(\"Results\") with no second argument. The results appear, but the music and the save service are gone. What fixes this?",
        options: [
          "Pass the Results scene to DontDestroyOnLoad before loading",
          "Move Results to the top of the Scene List",
          "Load it with LoadSceneMode.Additive and unload the old level",
          "Set allowSceneActivation to false until the music has finished",
        ],
        answer: 2,
        feedback: [
          "DontDestroyOnLoad takes an object, not a scene, and the lost systems were in Bootstrap.",
          "The order of the list decides which scene a build starts in, not which scenes stay open.",
          "Correct: the default mode is Single, which closes every open scene, including Bootstrap.",
          "That only delays the switch. Bootstrap would still be closed when it happens.",
        ],
        explain: "With no second argument, LoadSceneAsync uses LoadSceneMode.Single and closes every open scene. Loading additively keeps Bootstrap and its systems, and you unload the old level yourself.",
      },
      {
        type: "multi",
        prompt: "A [Serializable] class has these members. Which ones does JsonUtility.ToJson write? Select all that apply.",
        options: [
          "public int version = 2;",
          "[SerializeField] List<LevelBest> bests;",
          "public int TotalStars => 7;",
          "[NonSerialized] public string cachedName;",
          "float playTime;",
        ],
        answers: [0, 1],
        feedback: [
          "Correct: public fields are written.",
          "Correct: private fields marked [SerializeField] are written, including lists of serializable classes.",
          "Properties are never serialized.",
          "[NonSerialized] excludes the field.",
          "A private field without [SerializeField] is skipped.",
        ],
        explain: "JsonUtility follows Inspector rules: public fields and [SerializeField] private fields, never properties or [NonSerialized] fields.",
      },
      {
        type: "scenario",
        scenario: "The HUD's caption script subscribes to the Announcements channel in OnEnable and has no OnDisable. After the HUD object has been switched off and on twice, each delivery shows its caption three times.",
        prompt: "What is the right fix?",
        options: [
          "Unsubscribe from the channel in the script's OnDisable",
          "Subscribe in Update, so there is only ever one handler",
          "Give the drop zone a direct reference to the caption script",
          "Raise the channel once per level instead of once per delivery",
        ],
        answer: 0,
        feedback: [
          "Correct: each subscription is then removed before the next one is added.",
          "That would add another handler every frame.",
          "That ties a level scene to the HUD and leaves the extra handlers in place.",
          "Players would lose the captions for every other delivery.",
        ],
        explain: "OnEnable runs every time the object is switched on, so it added the same handler three times. Pair each += in OnEnable with a -= in OnDisable.",
      },
      {
        type: "single",
        prompt: "In Unity 6.7, where should a HUD script look up its UI Toolkit elements when using a Panel Renderer?",
        options: [
          "In Awake, through GetComponent<UIDocument>().rootVisualElement",
          "In OnGUI, which runs whenever UI Toolkit redraws",
          "In OnValidate, so the elements are cached in the editor",
          "In the callback registered with RegisterUIReloadCallback",
        ],
        answer: 3,
        feedback: [
          "UI Document is obsolete in 6.7, and the Panel Renderer's tree is not ready in Awake.",
          "OnGUI belongs to IMGUI, a different system.",
          "OnValidate is an editor callback for serialized value changes, not UI setup.",
          "Correct: the callback runs when the tree is ready or rebuilt and provides the root and a version.",
        ],
        explain: "Panel Renderer builds its visual tree after Awake and OnEnable. Register a reload callback, query elements there, and use the version to skip repeat calls.",
      },
      {
        type: "order",
        prompt: "Order the steps of a safe interactive rebind of one composite part.",
        items: [
          "Find the binding index of the composite's Up part",
          "With the index known, disable the action",
          "Call PerformInteractiveRebinding with that index, attaching OnComplete and OnCancel",
          "Start the operation and wait for input",
          "Dispose of the operation and enable the action again",
          "With the action enabled again, save the overrides with SaveBindingOverridesAsJson",
        ],
        explain: "Composites are rebound part by part. The action must be disabled before the operation starts, the operation must be disposed when it ends, and saving makes the change persist.",
      },
      {
        type: "single",
        prompt: "Which statement about Unity 6.7's Accessibility module is accurate?",
        options: [
          "It reads every uGUI and UI Toolkit element to screen readers automatically",
          "You maintain the hierarchy; four platform screen readers are supported",
          "It supports any screen reader on any platform, including Web browsers",
          "It only provides AccessibilitySettings, which work on all desktop platforms",
        ],
        answer: 1,
        feedback: [
          "The Manual says the module does not derive the hierarchy automatically; a UI Toolkit setting that generates hierarchies is experimental and must be enabled.",
          "Correct: Android TalkBack, iOS and macOS VoiceOver and Windows Narrator, with a hierarchy you maintain.",
          "The Manual lists four platform and screen reader pairs.",
          "AccessibilitySettings is documented for Android and iOS only.",
        ],
        explain: "Unity's module bridges to native screen readers on four platforms. You create AccessibilityNodes, keep them in sync with your UI, and assign the hierarchy to AssistiveSupport.activeHierarchy.",
      },
      {
        type: "scenario",
        scenario: "Players with red-green colour vision deficiency report they cannot tell delivered drop zones from open ones; the only difference is a green or red glow.",
        prompt: "Which change best fixes this?",
        options: [
          "Change the colours to blue and yellow",
          "Make the glow pulse faster on open zones only",
          "Add a distinct icon or shape per state",
          "Add a colourblind filter over the whole screen",
        ],
        answer: 2,
        feedback: [
          "Better colours help some players but still rely on colour alone.",
          "Motion alone is a weak cue and conflicts with reduced motion.",
          "Correct: shape or text carries the state regardless of colour perception.",
          "A filter changes everything else too and still relies on colour.",
        ],
        explain: "Pair colour with a second channel, such as shape, icon or text, so no information depends on colour alone.",
      },
      {
        type: "debug",
        language: "text",
        prompt: "This HUD label allocates garbage every frame even when the score has not changed. Click the line to change.",
        code: `using UnityEngine;
using UnityEngine.UIElements;

public class ScoreLabel : MonoBehaviour
{
    public Label Label { get; set; }
    public int Score { get; set; }
    int shown = -1;

    void Update()
    {
        if (Label == null) return;
        Label.text = "Score " + Score;
        shown = Score;
    }
}`,
        answerLine: 13,
        fix: "        if (Score != shown) Label.text = \"Score \" + Score;",
        explain: "Concatenating a string allocates every frame. Only rebuild the text when the value differs from what is shown; the shown field already exists for this.",
      },
      {
        type: "fill",
        prompt: "Edit Mode test assemblies must reference nunit.framework.dll and list only the ____ platform in includePlatforms.",
        accept: ["Editor"],
        explain: "The Manual states that Edit Mode tests need an assembly definition referencing nunit.framework.dll with the Editor as the only target platform.",
      },
      {
        type: "single",
        prompt: "Your Web build profile has its own Scene List with Bootstrap, MainMenu and Level1. The global scene list also has Level2. What happens when a player of the Web build starts Level2?",
        options: [
          "The load fails, because Level2 is not in this build",
          "Level2 loads, because the global list fills any gaps",
          "Level2 downloads from the server when it is first needed",
          "Level1 opens again, because it is last in the profile's list",
        ],
        answer: 0,
        feedback: [
          "Correct: a profile with its own Scene List builds only the scenes in that list.",
          "The global list is used only when the profile has no Scene List of its own.",
          "Unity does not fetch a scene that was left out of the build.",
          "Unity does not swap in another scene. The load throws instead.",
        ],
        explain: "Adding a Scene List to a profile replaces the global list for that profile. Level2 is not in the build, so LoadSceneAsync throws. Add Level2 to the profile's own list.",
      },
      {
        type: "short",
        prompt: "A playtester reports a stutter every few seconds on the busiest level. Describe how you would investigate and fix it with the tools from this course.",
        modelAnswer: "Reproduce it and record with the Profiler (Window > Analysis > Profiler). Select a spike frame and sort the CPU Usage Hierarchy by Time ms and GC Alloc to find the expensive or allocating code; add ProfilerMarkers if a method is too coarse. If the spike lines up with GC work from per-frame allocations, remove them by caching (for example only updating UI text when values change) and pooling short-lived objects with ObjectPool<T>. If rendering is the cost, inspect draw calls with the Frame Debugger and use SRP Batcher-friendly materials or static batching (in URP and HDRP, GPU instancing works only where the SRP Batcher is disabled). Change one thing at a time, profile again, and confirm the fix in a development build on the target device.",
        keyPoints: [
          "Profile and inspect the spike frame in the CPU Usage Hierarchy",
          "Use Time ms and GC Alloc to find the cause",
          "Fix allocations with caching and ObjectPool<T>, or rendering with batching",
          "Measure again and confirm in a development build on target hardware",
        ],
      },
    ],
  },
};
