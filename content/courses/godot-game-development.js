export default {
  "id": "godot-game-development",
  "version": 1,
  "status": "published",
  "title": "Godot Game Development",
  "subtitle": "Build complete 2D games with Godot 4.8 and GDScript",
  "summary": "Learn Godot 4.8 the way you will use it: nodes and scenes, the game loop, input actions, physics bodies, animation, signals, UI, saving, tile-based levels, accessibility, debugging and export, ending with a 2D game of your own.",
  "description": "This course teaches you to build 2D games with **Godot 4.8-stable** and its scripting language **GDScript 2.0**. Every class, method, signal and setting used in the lessons was checked against the official Godot 4.8 documentation (docs.godotengine.org, whose \"stable\" branch is 4.8 at the time of writing). Where behaviour depends on the platform, such as Web exports or screen-reader support, the lesson says so.\n\nYou start with the editor and the idea that shapes everything in Godot: small nodes combined into scenes, and scenes instanced inside other scenes. From there you script the game loop with `_process` and `_physics_process`, read player input through named actions that players can remap, move a `CharacterBody2D` with `move_and_slide()`, detect pickups and hazards with areas, collision layers and ray casts, and animate characters and menus with `AnimationPlayer`, `AnimationTree` and tweens.\n\nThe second half is about turning mechanics into a game: signals and state machines that keep code decoupled, autoload singletons that carry data between scenes, menus built from `Control` nodes that work with keyboard and gamepad, save files and settings in `user://`, levels painted with `TileMapLayer`, accessibility options, profiling and debugging tools, and finally export presets for desktop and the Web.\n\nThe Academy cannot run GDScript in the browser, so exercises ask you to predict output, order steps, match and classify concepts, and reflect on design decisions; knowledge checks include fill-in-the-blank code and \"find the buggy line\" questions. You should install Godot 4.8 and try every example in the editor as you go. Most lessons include a **Build it** task that you do in Godot, with results you can check for yourself. The design theory behind loops, state machines, level pacing and accessibility is taught in the companion course Game Design and Gameplay Programming, which this course links to rather than repeats. The capstone is Beacon Run, an original three-level platformer with menus, remappable controls, settings and saved best times.",
  "school": "creative",
  "track": "Game Development",
  "level": "beginner",
  "audience": "Learners who can already write basic programs (variables, functions, loops and ideally classes) and want to build and ship 2D games with the Godot engine.",
  "updated": "2026-12",
  "tags": [
    "godot",
    "gdscript",
    "game development",
    "2d games",
    "scenes",
    "signals",
    "tilemaplayer",
    "game ui",
    "game accessibility",
    "export"
  ],
  "skills": [
    "Structure a Godot 4.8 game from nodes, scenes and instances",
    "Script gameplay in GDScript using the node lifecycle, _process and _physics_process",
    "Handle input with the Input Map, InputEvent and runtime remapping",
    "Build movement, collision and detection with CharacterBody2D, Area2D, layers, masks and RayCast2D",
    "Animate with AnimatedSprite2D, AnimationPlayer, AnimationTree and Tween",
    "Manage state, scenes and saved data with signals, Resources, autoloads, ConfigFile and JSON",
    "Build accessible, navigable menus and HUDs with Control nodes and themes",
    "Debug, profile and export a Godot project for desktop and the Web"
  ],
  "objectives": [
    "Set up a Godot 4.8 project and explain how nodes, scenes, instances and the SceneTree fit together",
    "Predict the order of lifecycle and processing callbacks and choose between _process and _physics_process",
    "Implement player movement, collision responses and detection using physics bodies, areas, collision layers and ray casts",
    "Decouple gameplay code with signals, state machines, custom Resources and autoload singletons, and move data between scenes",
    "Build HUDs, pause menus and settings screens that work with mouse, keyboard and gamepad, and persist settings and progress to user://",
    "Design levels with TileMapLayer and TileSet, including tile collision and terrains",
    "Apply accessibility options such as remapping, scalable text, colour-independent cues and reduced motion",
    "Find bugs and performance problems with Godot's debugger, profiler and monitors, and export a playable build"
  ],
  "prerequisites": {
    "courses": [
      "programming-fundamentals"
    ],
    "knowledge": [
      "Basic programming: variables, functions, conditions and loops",
      "Helpful but not required: classes and objects",
      "A computer that can run the Godot 4.8 editor (Windows, macOS or Linux)"
    ]
  },
  "resources": [
    {
      "title": "Godot Engine documentation (stable, 4.8)",
      "url": "https://docs.godotengine.org/en/stable/",
      "note": "The official manual and class reference used to verify this course"
    },
    {
      "title": "GDScript reference",
      "url": "https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html",
      "note": "Official language reference for GDScript 2.0"
    },
    {
      "title": "Your first 2D game",
      "url": "https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html",
      "note": "The official step-by-step 2D tutorial"
    },
    {
      "title": "Using CharacterBody2D/3D",
      "url": "https://docs.godotengine.org/en/stable/tutorials/physics/using_character_body_2d.html",
      "note": "Official guide to kinematic movement and collisions"
    },
    {
      "title": "Using TileMaps",
      "url": "https://docs.godotengine.org/en/stable/tutorials/2d/using_tilemaps.html",
      "note": "Official guide to TileMapLayer"
    },
    {
      "title": "Exporting for the Web",
      "url": "https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html",
      "note": "Official notes on Web export requirements and limitations"
    },
    {
      "title": "Exporting projects",
      "url": "https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html",
      "note": "Official guide to export templates and presets"
    }
  ],
  "glossary": [
    {
      "term": "Node",
      "definition": "The basic building block in Godot: an object with one job, such as drawing, colliding or playing sound, that lives in a tree."
    },
    {
      "term": "Scene",
      "definition": "A tree of nodes with one root, saved as a .tscn file and reusable as a unit."
    },
    {
      "term": "Instance",
      "definition": "A copy of a scene placed inside another scene or created from code with instantiate()."
    },
    {
      "term": "SceneTree",
      "definition": "The running tree of all active nodes; it also handles scene changes, pausing, groups and timers."
    },
    {
      "term": "GDScript",
      "definition": "Godot's built-in, Python-like scripting language; this course uses GDScript 2.0 in Godot 4.8."
    },
    {
      "term": "Signal",
      "definition": "A named event a node emits; other objects connect functions to it to react without tight coupling."
    },
    {
      "term": "Input action",
      "definition": "A named input such as jump, defined in the Input Map and bound to one or more keys, buttons or axes."
    },
    {
      "term": "delta",
      "definition": "The time in seconds since the previous frame or physics tick, passed to _process and _physics_process."
    },
    {
      "term": "CharacterBody2D",
      "definition": "A physics body moved by your code through its velocity and move_and_slide(), which slides along floors and walls."
    },
    {
      "term": "Area2D",
      "definition": "A region that detects overlapping bodies or areas and emits signals such as body_entered, without blocking movement."
    },
    {
      "term": "Collision layer and mask",
      "definition": "Layer bits say which layers an object is on; mask bits say which layers it detects or collides with."
    },
    {
      "term": "Autoload",
      "definition": "A script or scene Godot loads at startup and keeps alive across scene changes, reachable by name from any script."
    },
    {
      "term": "Resource",
      "definition": "A data object, such as a texture, shape or your own class extending Resource, that can be saved and shared."
    },
    {
      "term": "Control",
      "definition": "The base node for user interface elements, positioned with anchors, offsets and containers."
    },
    {
      "term": "TileMapLayer",
      "definition": "The node that paints a grid of tiles from a TileSet; it replaces the deprecated TileMap node."
    },
    {
      "term": "user://",
      "definition": "A per-user, writable data folder for save files and settings, unlike the read-only res:// in exported games."
    },
    {
      "term": "Export template",
      "definition": "A prebuilt engine binary for a target platform that Godot combines with your project to make a playable build."
    }
  ],
  "modules": [
    {
      "id": "editor-nodes-and-scenes",
      "title": "The editor, nodes and scenes",
      "summary": "Set up a Godot 4.8 project, build scenes from nodes, instance them, and understand how nodes enter and leave the SceneTree.",
      "lessons": [
        {
          "id": "editor-and-project-setup",
          "title": "The Godot editor and project setup",
          "objectives": [
            "Create a Godot 4.8 project and choose a renderer that suits the target platforms",
            "Explain the difference between res:// and user:// paths",
            "Find the main editor docks and the project settings every 2D game needs"
          ],
          "keyTerms": [
            {
              "term": "Project Manager",
              "definition": "The window that lists, creates and opens Godot projects."
            },
            {
              "term": "project.godot",
              "definition": "The text file at the root of a project that stores its settings; its presence makes a folder a Godot project."
            },
            {
              "term": "Compatibility renderer",
              "definition": "The OpenGL-class rendering method; the only one that can export to the Web."
            },
            {
              "term": "Main scene",
              "definition": "The scene Godot loads first when the project runs."
            }
          ],
          "exercise": {
            "type": "match",
            "title": "Where would you do that?",
            "prompt": "Match each task to the part of the Godot editor or project where you do it.",
            "pairs": [
              [
                "Change the base viewport size to 960 × 540",
                "Project Settings > Display > Window"
              ],
              [
                "Inspect the nodes of the game while it is running",
                "Scene dock, Remote view"
              ],
              [
                "Drag a saved scene file into the level",
                "FileSystem dock"
              ],
              [
                "Change one node's exported property",
                "Inspector"
              ],
              [
                "Read the class reference for CharacterBody2D offline",
                "Help search (F1)"
              ],
              [
                "Pick the scene that loads when the game starts",
                "Project Settings > Application > Run > Main Scene"
              ]
            ],
            "explain": "Project-wide values live in Project Settings and are written to project.godot. Per-node values live in the Inspector and are saved in the scene. The FileSystem dock shows res://, the Scene dock shows the edited tree (and the live tree in Remote view while the game runs), and F1 opens the built-in class reference for the exact engine version you are using."
          },
          "check": [
            {
              "type": "scenario",
              "scenario": "Mina's game saves the player's best time to `res://best.txt`. It works every time she presses F5 in the editor. After exporting a Windows build, testers report that best times are never kept.",
              "prompt": "What is the most likely cause?",
              "options": [
                "res:// is packed read-only in exports; the save must go to user://",
                "Windows blocks every file write from games unless the player runs them as administrator",
                "The file must be saved as .tres or .tscn because Godot only writes resource formats",
                "Text files are excluded from exports by default, so the file is deleted on every launch"
              ],
              "answer": 0,
              "feedback": [
                "Correct. res:// is the project folder, which is writable in the editor but packed and read-only in an export. user:// is guaranteed to be writable.",
                "Games can write files without administrator rights; Godot's user:// folder is placed in a writable per-user location.",
                "Godot can write any text or binary file with FileAccess; the format is not the problem.",
                "Export filters affect which project files are packed, but the real issue is that res:// is not writable at run time."
              ],
              "explain": "In the editor, res:// is your project folder on disk, so writing appears to work. In an exported game it is packed and read-only. Player data belongs in user://."
            },
            {
              "type": "single",
              "prompt": "You are starting a 2D game that must run in a web browser as well as on desktop. Which renderer should you choose when creating the project?",
              "options": [
                "Forward+",
                "Mobile",
                "Compatibility",
                "Any of them; the export dialog converts it"
              ],
              "answer": 2,
              "feedback": [
                "Forward+ targets desktop GPUs and cannot be used for Web exports.",
                "Mobile is a lighter Vulkan-class path for phones; it cannot be used for Web exports either.",
                "Correct. Godot 4 Web exports use WebGL 2.0, which only the Compatibility renderer supports.",
                "Exports do not convert renderers; the project's rendering method must be one the platform supports."
              ],
              "explain": "The official Web export guide states that Godot 4 can only target WebGL 2.0 using the Compatibility rendering method."
            },
            {
              "type": "fill",
              "prompt": "Fill the blank: the text file at the root of every Godot project, which stores settings such as the main scene and input map, is called ____.",
              "accept": [
                "project.godot"
              ],
              "explain": "project.godot marks a folder as a Godot project and stores settings that differ from the defaults, including run/main_scene and the [input] section."
            }
          ],
          "takeaways": [
            "Choose the Compatibility renderer if the game will ever be exported to the Web.",
            "res:// is the read-only project; user:// is the writable place for saves and settings.",
            "Project-wide choices live in Project Settings (project.godot); per-node choices live in the Inspector and the scene file."
          ],
          "body": "Godot is a free, open-source game engine that ships as a single program: the editor you build the game in is itself a Godot application. This course uses **Godot 4.8-stable** and its scripting language **GDScript 2.0**. Every class, method and setting named in these lessons was checked against the official 4.8 documentation at docs.godotengine.org. If you are on a different 4.x release, most things will match, but check the class reference when something behaves differently.\n\n## Install Godot 4.8 and check it\n\nYou do the work of this course in the Godot editor on your own computer. This page holds the lessons, the quizzes and the short exercises, but it cannot run Godot code.\n\n1. Open [the 4.8-stable page of the Godot download archive](https://godotengine.org/download/archive/4.8-stable/) and choose the **standard** build for your system. The .NET build is only needed for C#, which this course does not use.\n2. Extract the download. Godot is a single program with no installer:\n   - **macOS:** move the Godot app to your Applications folder and open it.\n   - **Windows:** extract the zip file into a folder you will keep and run the `.exe` file inside it.\n   - **Linux:** extract the zip file. If the system refuses to start the file, allow it to run as a program in its file properties, then open it.\n3. **Check that it worked.** The Project Manager window opens and shows a version number that starts with 4.8. If you see another version, you opened an older copy.\n\nIf the window does not open, update your graphics driver first. The Compatibility renderer used in this course needs a graphics card and driver with OpenGL 3.3 support.\n\n## The Project Manager\n\nWhen you start Godot you see the **Project Manager**, a list of projects on your computer. Choosing **Create** asks for three things:\n\n- **Project name and folder.** Godot creates the folder and a file called `project.godot` inside it. That file is what makes a folder a Godot project. Everything the game uses must live inside this folder.\n- **Renderer.** Godot 4 offers three rendering methods. **Forward+** targets desktop GPUs and has the most 3D features. **Mobile** is a lighter path for phones and tablets. **Compatibility** uses OpenGL-class graphics and is the only renderer that can export to the Web. For a 2D game that you may want to put in a browser, choose Compatibility. You can change the renderer later in Project Settings, but switching is easier before you have tuned the look of the game.\n- **Version control (optional).** You can pick a version control system here. Whatever you choose, keep the `.godot/` folder out of your repository: it is a cache of imported asset data that Godot rebuilds, so a `.gitignore` entry for it is standard practice.\n\n## Two kinds of path: res:// and user://\n\nGodot never asks you to type operating-system paths like `C:\\Games\\...`. It uses two virtual roots instead.\n\n| Path | Points to | Writable in an exported game? | Use it for |\n|---|---|---|---|\n| `res://` | Your project folder | No (it is packed into the export) | Scenes, scripts, textures, sounds |\n| `user://` | A per-user data folder chosen by Godot for each platform | Yes | Save files, settings, best times |\n\nThe table matters as soon as you save anything. Writing a save file to `res://` may appear to work while you test in the editor, because the project folder is writable on your computer. In an exported game the resources are packed and read-only, so the same code fails for players. Module 5 builds a save system on `user://`.\n\n## A tour of the editor\n\nThe editor is arranged in docks around a central viewport. The default layout has:\n\n- **Scene dock** (top left): the tree of nodes in the scene you are editing. While the game runs from the editor, this dock also offers a **Remote** view of the live game, which Module 6 uses for debugging.\n- **FileSystem dock** (bottom left): everything under `res://`. Drag files from here into the scene or the Inspector.\n- **Viewport** (centre): switch between the **2D**, **3D**, **Script**, **Game** and **Asset Library** screens with the buttons at the top. Game shows the running project, and Asset Library browses add-ons shared by other people.\n- **Inspector** (right): the properties of the selected node or resource. Every value you change here is saved into the scene file.\n- **Bottom panel**: Output, Debugger, Audio, Animation and other editors that open when relevant.\n\nPress F1 (Option+Space on macOS) to search the built-in **class reference**, which matches the exact engine version you are running.\n\nThese lessons name the Windows and Linux shortcuts. On a Mac, some of them differ:\n\n| Action | Windows and Linux | macOS |\n|---|---|---|\n| Run Project | F5 | Cmd+B |\n| Run Current Scene | F6 | Cmd+R |\n| Stop the running project | F8 | Cmd+. |\n| Search the class reference | F1 | Option+Space |\n\n## Project Settings you will touch early\n\nOpen **Project > Project Settings**. A few settings matter for almost every 2D game:\n\n- **Application > Run > Main Scene**: the scene that loads when the game starts. Pressing F5 (Run Project) with no main scene set asks you to pick one.\n- **Display > Window > Size > Viewport Width/Height**: the base resolution your game is designed at, for example 960 × 540.\n- **Display > Window > Stretch > Mode**: `canvas_items` scales 2D content and UI smoothly when the window is resized. Without a stretch mode, a larger window simply shows more of the world, which can break the framing of a level.\n- **Input Map** (its own tab): named input actions such as `jump`. Module 2 covers it in depth.\n\nSettings that differ from the defaults are written to `project.godot`, a plain text file you can read:\n\n```text\nconfig_version=5\n\n[application]\nconfig/name=\"Lantern Hop\"\nrun/main_scene=\"res://scenes/main.tscn\"\n\n[display]\nwindow/size/viewport_width=960\nwindow/size/viewport_height=540\nwindow/stretch/mode=\"canvas_items\"\n\n[rendering]\nrenderer/rendering_method=\"gl_compatibility\"\n```\n\nYou normally edit these through the Project Settings dialog, not by hand, but reading the file helps you see what a project depends on.\n\n:::example Worked example: setting up \"Lantern Hop\"\nImagine a small 2D game, Lantern Hop (an invented example), where a firefly hops between lanterns. The first ten minutes of setup look like this:\n\n1. Create the project with the **Compatibility** renderer, because the game should run in a browser.\n2. In the FileSystem dock, create folders `scenes/`, `scripts/` and `art/`. Godot does not require a layout, but a predictable one saves time once there are dozens of files.\n3. Create a new scene with a **Node2D** root, rename the root `Main` and save it as `res://scenes/main.tscn`.\n4. Set it as the main scene in **Project > Project Settings > Application > Run > Main Scene**. (If you skip this, the first F5 opens a popup asking you to choose one.)\n5. Set the viewport size to 960 × 540 and the stretch mode to `canvas_items`.\n6. Press F5. An empty grey window opens: the project runs.\n7. Attach a script to `Main` (the scroll icon in the Scene dock) and add one line to prove scripting works:\n\n```gdscript\nextends Node2D\n\nfunc _ready() -> void:\n    print(\"Lantern Hop started\")\n```\n\nRun again and the message appears in the **Output** panel. You now have a working loop of edit, save and run, which is the loop the whole course builds on.\n:::\n\n## Where the theory lives\n\nThis course teaches Godot's tools. The design ideas behind them, such as how a game loop is structured or why input buffering feels better, are taught in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). When a lesson here says \"the concept course covers this\", that is the course it means.\n\n## Common mistakes\n\n- **Choosing Forward+ for a game you plan to publish on the Web.** Web exports need the Compatibility renderer. Decide early, because lighting and colours can look different after a switch.\n- **Saving player data under res://.** It works in the editor and fails in exported builds. Use `user://` for anything the game writes.\n- **Committing the .godot/ folder.** It is a cache that Godot rebuilds. Committing it bloats the repository and causes pointless conflicts.\n- **Moving files with the operating system's file manager.** Move and rename files inside the FileSystem dock so Godot can update every scene that refers to them.\n- **Forgetting the main scene.** If F5 keeps asking which scene to run, set the main scene in Project Settings."
        },
        {
          "id": "nodes-scenes-and-instancing",
          "title": "Nodes, scenes and instancing",
          "objectives": [
            "Describe what nodes, scenes and instances are and how they relate",
            "Create instances of a scene in the editor and from code with instantiate() and add_child()",
            "Use @export to let each instance be tuned in the Inspector"
          ],
          "keyTerms": [
            {
              "term": "PackedScene",
              "definition": "A scene file loaded into memory, ready to be instantiated."
            },
            {
              "term": "instantiate()",
              "definition": "PackedScene method that builds a new node tree from the scene."
            },
            {
              "term": "@export",
              "definition": "Annotation that shows a script variable in the Inspector so each instance can set it."
            },
            {
              "term": "Composition",
              "definition": "Building behaviour by combining small nodes instead of writing one large class."
            }
          ],
          "exercise": {
            "type": "classify",
            "title": "Own scene or child node?",
            "prompt": "You are building a cave level. For each piece, decide whether it should be its own reusable scene that the level instances, or a plain child node inside an existing scene.",
            "categories": [
              "Its own scene, instanced",
              "A child node inside another scene"
            ],
            "items": [
              {
                "text": "A crystal pickup that appears 30 times across five levels",
                "category": "Its own scene, instanced"
              },
              {
                "text": "A bat enemy with its own script, shape and animation",
                "category": "Its own scene, instanced"
              },
              {
                "text": "The pause menu shared by every level",
                "category": "Its own scene, instanced"
              },
              {
                "text": "The CollisionShape2D that gives the player its hitbox",
                "category": "A child node inside another scene"
              },
              {
                "text": "The Camera2D that follows the player",
                "category": "A child node inside another scene"
              },
              {
                "text": "The Polygon2D that draws one particular crystal's body",
                "category": "A child node inside another scene"
              }
            ],
            "explain": "Anything repeated, shared across levels, or complex enough to edit on its own becomes a scene. Parts that only make sense as a piece of one object (its shape, its camera, its visual) stay as child nodes inside that object's scene."
          },
          "check": [
            {
              "type": "debug",
              "prompt": "This function should place a new spark in the level, but nothing ever appears and no error is shown. Click the line that causes the problem.",
              "language": "text",
              "code": "const SPARK := preload(\"res://scenes/spark.tscn\")\n\nfunc spawn_spark(at: Vector2) -> void:\n    var spark := SPARK.instantiate()\n    spark.position = at\n    spark.queue_free()",
              "answerLine": 6,
              "fix": "    add_child(spark)",
              "explain": "instantiate() only builds the nodes in memory. The spark must be added to the tree with add_child() to be drawn and processed; this code instead frees it straight away."
            },
            {
              "type": "single",
              "prompt": "Twelve glow-moth instances share the scene `glow_moth.tscn`. You open that scene and make the moth's polygon larger. What happens to the instances already placed in your levels?",
              "options": [
                "Nothing changes in existing levels until you delete and re-add each instance by hand",
                "Every instance updates unless it overrides that value",
                "Only instances added after the change are larger",
                "The editor asks per level whether to apply the change"
              ],
              "answer": 1,
              "feedback": [
                "Instances are linked to their source scene; you do not need to re-add them.",
                "Correct. Instances inherit the scene's design; only values an instance explicitly overrides keep their own setting.",
                "Existing instances update too, because they reference the scene file rather than copying it.",
                "There is no per-level prompt; the link to the source scene is automatic."
              ],
              "explain": "An instance references its source scene. Edits to the scene flow to every instance, except for properties that a particular instance overrides."
            },
            {
              "type": "code",
              "prompt": "Complete the line so that `drift_speed` appears in the Inspector and can be set per instance.",
              "language": "text",
              "code": "____ var drift_speed: float = 40.0",
              "accept": [
                "@export"
              ],
              "explain": "The @export annotation exposes a script variable in the Inspector. Each instance can then override the default value of 40.0."
            }
          ],
          "takeaways": [
            "Nodes do one job each; scenes are saved trees of nodes with one root.",
            "Instances link to their scene: change the scene once and every instance updates.",
            "From code, preload or load a PackedScene, call instantiate(), then add_child() to make it live."
          ],
          "body": "Everything in a Godot game is built from **nodes**. A node is a small object with one job: draw a sprite, play a sound, detect a collision, show a label, wait for a timer. On its own, a node does very little. Arranged into a tree, nodes become a player, an enemy, a menu or a whole level. Learning to think in nodes is the biggest mental shift when you start with Godot. Create the scenes in this lesson in your own Godot project, because this page only shows their code.\n\n## Nodes: one job each\n\nEach node type is a class with properties you set in the Inspector, methods you call from scripts and **signals** it emits when something happens. Some node families you will use constantly in 2D:\n\n| Node | Job |\n|---|---|\n| `Node2D` | Has a position, rotation and scale in 2D space. The base of most 2D nodes. |\n| `Sprite2D`, `Polygon2D`, `ColorRect` | Draw an image, a filled shape or a rectangle. |\n| `CharacterBody2D` | A body you move with code that collides with walls and floors. |\n| `Area2D` | Detects bodies or other areas entering a region, without blocking them. |\n| `CollisionShape2D` | Gives a body or area its shape. Bodies and areas need at least one. |\n| `Timer` | Counts down and emits `timeout`. |\n| `Label`, `Button` | Display text or a clickable control in a user interface. |\n\nNodes inherit from each other. `CharacterBody2D` is a kind of `PhysicsBody2D`, which is a kind of `CollisionObject2D`, which is a `Node2D`, which is a `CanvasItem`, which is a `Node`. So a `CharacterBody2D` has a `position` (from `Node2D`), a `visible` flag (from `CanvasItem`) and a `name` (from `Node`). The class reference lists this chain under \"Inherits\" at the top of every page, and it is the fastest way to find out what a node can do.\n\n## Scenes: a saved tree of nodes\n\nA **scene** is a tree of nodes saved to a `.tscn` file. It has exactly one **root** node. A player scene might look like this:\n\n```text\nPlayer (CharacterBody2D)        <- root, with player.gd attached\n├── Body (Polygon2D)            <- what you see\n├── CollisionShape2D            <- what collides\n└── Camera2D                    <- follows the player\n```\n\nScenes are Godot's unit of reuse. Anything you want more than once, or want to edit separately, becomes its own scene: a player, a coin, a door, an enemy, a pause menu, a level. A level scene then contains *instances* of those smaller scenes.\n\n## Instancing: one design, many copies\n\nAn **instance** is a copy of a scene placed inside another scene. Drag `coin.tscn` from the FileSystem dock into a level three times and you get three coin instances. Each instance can override properties, such as its position, but they all share the coin's design. Change the coin scene, say by making it bigger, and every instance in every level updates.\n\nIn the Scene dock, an instance shows a small clapperboard icon. Its children are hidden by default because they belong to the coin scene, not the level. You edit them by opening the coin scene itself.\n\nYou can also create instances from code. This is how games spawn projectiles, particles and enemies while running:\n\n```gdscript\nextends Node2D\n\nconst SPARK_SCENE: PackedScene = preload(\"res://scenes/spark.tscn\")\n\nfunc spawn_spark(at: Vector2) -> void:\n    var spark := SPARK_SCENE.instantiate()\n    spark.position = at\n    add_child(spark)\n```\n\nThree steps happen here. `preload` loads the scene file when the script is loaded and gives you a `PackedScene`, which is the saved scene in memory. `instantiate()` builds a fresh tree of nodes from it, which is not yet part of the game. `add_child()` attaches that tree to this node, and only then does the spark appear and start running its scripts.\n\n:::example Worked example: a reusable glow-moth\nSuppose a forest level needs a dozen glow-moths (an invented enemy) that drift left and right.\n\n1. Create a new scene with an **Area2D** root named `GlowMoth`. Add a **CollisionShape2D** child with a `CircleShape2D`, and a **Polygon2D** child shaped like a small diamond.\n2. Attach `glow_moth.gd` to the root:\n\n```gdscript\nextends Area2D\n\n@export var drift_distance: float = 64.0\n@export var drift_speed: float = 40.0\n\nvar _start_x: float\nvar _direction := 1.0\n\nfunc _ready() -> void:\n    _start_x = position.x\n\nfunc _physics_process(delta: float) -> void:\n    position.x += drift_speed * _direction * delta\n    if absf(position.x - _start_x) >= drift_distance:\n        _direction = -_direction\n```\n\n3. Save it as `res://scenes/glow_moth.tscn`.\n4. Open the level and drag the moth scene in twelve times. Select one instance and change its **Drift Distance** in the Inspector to 128. That instance overrides the value; the other eleven keep 64.\n\nThe `@export` annotation is what makes a script variable appear in the Inspector, so designers can tune each instance without touching code. The moth logic lives in one place, and the level only decides *where* moths go and how far each drifts.\n:::\n\n## Composition over deep inheritance\n\nGodot encourages **composition**: building behaviour by combining nodes, rather than writing one huge script or a deep chain of script classes. A moth that also needs to flash when hit gets an `AnimationPlayer` child. One that should only move when on screen gets a `VisibleOnScreenEnabler2D` child. Each piece is small and testable, and you can reuse the same pieces in a different enemy.\n\nScripts can still inherit from each other with `extends`, and that is useful for a shared base such as all enemies taking damage the same way. Just reach for a child node first, and for inheritance when several scenes genuinely share code.\n\n## Scenes and resources\n\nMany Inspector properties hold **resources** rather than plain numbers: a `CircleShape2D`, a `Texture2D`, a `Theme`, an `Animation`. A resource is a data object that can be saved in its own file (`.tres`) or embedded inside a scene. Resources are shared by default: if two instances use the same `CircleShape2D` resource and you resize the circle through code, both change. When each instance needs its own copy, enable **Local to Scene** on the resource or duplicate it. Module 4 shows how to create your own resource classes for game data.\n\n## Build it\n\nMake the glow-moth scene above and place three moths in a test level. Check that:\n\n- all three drift and turn back\n- changing **Drift Distance** on one moth changes only that one\n- making the polygon larger in the moth scene enlarges all three.\n\n## Common mistakes\n\n- **Instancing a scene but never calling add_child().** `instantiate()` only builds the nodes in memory. Nothing appears or runs until the new node is in the tree.\n- **Making everything one giant scene.** If two people cannot work on a level without conflicts, or one change requires editing twenty nodes, split the repeated parts into their own scenes.\n- **Editing an instance's internals in the level.** Enabling \"Editable Children\" lets you change nodes inside an instance, but those edits are easy to forget and hard to track. Prefer exported properties.\n- **Forgetting a CollisionShape2D.** Bodies and areas without a shape show a warning triangle in the Scene dock and never collide.\n- **Surprised by shared resources.** Changing a shared resource at runtime affects every node using it. Duplicate it, or mark it Local to Scene, when instances must differ."
        },
        {
          "id": "scene-tree-and-node-lifecycle",
          "title": "The SceneTree and the node lifecycle",
          "objectives": [
            "Predict the order of _enter_tree, _ready and _exit_tree for parents and children",
            "Get references to other nodes safely with $, % and @onready",
            "Remove nodes with queue_free() without breaking other code"
          ],
          "keyTerms": [
            {
              "term": "_ready()",
              "definition": "Callback run once after a node and all its children have entered the tree."
            },
            {
              "term": "@onready",
              "definition": "Annotation that assigns a variable just before _ready() runs."
            },
            {
              "term": "queue_free()",
              "definition": "Marks a node for deletion at the end of the current frame."
            },
            {
              "term": "Unique name",
              "definition": "A node marked Access as Unique Name, reachable with %Name from scripts in the same scene."
            }
          ],
          "exercise": {
            "type": "predict",
            "title": "Predict the camp's callbacks",
            "language": "gdscript",
            "code": "# Scene tree of camp.tscn (the main scene):\n# Camp\n# ├── Tent\n# │   └── Lamp\n# └── Fire\n#\n# Every one of the four nodes has this script, with its own name in the strings:\n\nfunc _enter_tree() -> void:\n    print(\"enter \" + name)\n\nfunc _ready() -> void:\n    print(\"ready \" + name)",
            "prompt": "The game starts with camp.tscn as the main scene. What appears in the Output panel? Write one line per print, in order.",
            "accept": [
              "enter Camp\nenter Tent\nenter Lamp\nenter Fire\nready Lamp\nready Tent\nready Fire\nready Camp",
              "enter Camp, enter Tent, enter Lamp, enter Fire, ready Lamp, ready Tent, ready Fire, ready Camp"
            ],
            "explain": "_enter_tree() runs top-down in tree order: Camp, then Tent, then Tent's child Lamp, then Fire. _ready() runs only after a node's children are ready, so it bubbles up: Lamp is ready before its parent Tent, Fire is ready next, and the root Camp is ready last."
          },
          "check": [
            {
              "type": "debug",
              "prompt": "Running this scene stops with an error on the first frame. The node HealthBar is a direct child of the node this script is attached to. Click the faulty line.",
              "language": "text",
              "code": "extends Node2D\n\nvar health_bar: ProgressBar = $HealthBar\n\nfunc _ready() -> void:\n    health_bar.value = 100",
              "answerLine": 3,
              "fix": "@onready var health_bar: ProgressBar = $HealthBar",
              "explain": "A class-level variable is initialised when the script instance is created, before the node's children are in the tree, so $HealthBar finds nothing. @onready delays the assignment until just before _ready()."
            },
            {
              "type": "single",
              "prompt": "A parent node's `_ready()` sets `total_lanterns`, and a child's `_ready()` reads `get_parent().total_lanterns`. The child always reads 0. Why?",
              "options": [
                "get_parent() returns null while the scene is loading",
                "Exported variables are reset to their Inspector defaults after every _ready() call finishes",
                "The child's _ready() runs first, before the parent sets it",
                "Variables set in _ready() are only visible on the next frame"
              ],
              "answer": 2,
              "feedback": [
                "The parent exists and is in the tree; get_parent() works here.",
                "Exported values are applied before _ready(), not reset after it.",
                "Correct. Children are ready first, then the parent. Push the value down from the parent's _ready(), or wait for the parent's ready signal.",
                "Assignments take effect immediately; the problem is the order in which the callbacks run."
              ],
              "explain": "Godot runs _ready() on children before their parent. Anything the parent sets in its own _ready() is not available yet when a child's _ready() runs."
            },
            {
              "type": "multi",
              "prompt": "Which statements about `queue_free()` are true? Select all that apply.",
              "options": [
                "The node and its children are deleted at the end of the current frame",
                "Code later in the same function can still read the node's properties",
                "The node is removed from memory before the next line of code runs",
                "Other scripts holding a reference should check is_instance_valid() before using it later",
                "queue_free() returns true when the node was deleted immediately"
              ],
              "answers": [
                0,
                1,
                3
              ],
              "feedback": [
                "Correct. Deletion is deferred to the end of the frame, and children go with their parent.",
                "Correct. The node still exists until the frame ends, which is why emitting a signal just before queue_free() is safe.",
                "This describes free(), not queue_free(). queue_free() waits for the end of the frame.",
                "Correct. After the frame ends the reference points to a freed object; is_instance_valid() guards against that.",
                "queue_free() returns nothing (void); deletion is queued, not immediate."
              ],
              "explain": "queue_free() defers deletion to the end of the frame, so the current frame can finish safely. After that, stale references must be checked with is_instance_valid()."
            }
          ],
          "takeaways": [
            "_enter_tree() runs parent first; _ready() runs children first and the parent last.",
            "Use @onready (or _ready()) for anything that refers to child nodes.",
            "queue_free() deletes at the end of the frame; guard long-lived references with is_instance_valid()."
          ],
          "body": "When the game runs, Godot keeps every active node in one big tree called the **SceneTree**. Your main scene is placed under a root viewport, autoloads sit beside it, and every node you add with `add_child()` joins the tree somewhere below. Knowing how a node enters, lives in and leaves this tree explains a whole family of bugs: \"my variable is null\", \"my signal fired before anything was ready\", \"my enemy keeps running after I removed it\". To see the callback order for yourself, build the small scenes in the Godot editor and read its Output panel.\n\n## The SceneTree at run time\n\n```text\nroot (Window)\n├── Game            <- an autoload singleton (Module 4)\n└── Main            <- the current scene\n    ├── Player\n    │   └── Camera2D\n    ├── Lanterns\n    │   ├── Lantern\n    │   └── Lantern2\n    └── HUD\n```\n\nAny node can reach the tree with `get_tree()`. The tree is where you change scenes, pause the game, create timers, and find nodes by group. A node that is not in the tree, such as one you just instantiated but did not add, gets no processing callbacks and `get_tree()` returns `null` for it.\n\n## The lifecycle callbacks\n\nGodot calls special methods on your script at fixed moments. You override them by defining a function with the same name. The four you need first:\n\n| Callback | When it runs | Typical use |\n|---|---|---|\n| `_init()` | When the object is created in memory, before it is in any tree | Set up plain data that does not depend on other nodes |\n| `_enter_tree()` | Each time the node enters the SceneTree | Register with something global, connect to an autoload |\n| `_ready()` | Once, after the node **and all its children** have entered the tree | Find child nodes, connect signals, read exported values |\n| `_exit_tree()` | Each time the node is about to leave the tree | Undo what `_enter_tree()` registered |\n\nThe order between parents and children is the important part, and the official documentation spells it out: `_enter_tree()` runs on the parent first and then on its children, but `_ready()` runs on the children first and then on the parent. When a parent leaves the tree, its `_exit_tree()` runs last, after all its children have left.\n\nThat ordering is deliberate. A parent's `_ready()` is the first moment it can safely talk to its whole subtree, because every child has already finished its own `_ready()`.\n\n## Getting references to other nodes\n\nInside a script you can fetch nodes by path relative to the current node:\n\n```gdscript\nextends Node2D\n\n@onready var lamp: Polygon2D = $Lamp\n@onready var label: Label = $UI/CountLabel\n\nfunc _ready() -> void:\n    lamp.color = Color.GOLD\n    label.text = \"Lanterns: 0\"\n```\n\n`$Lamp` is shorthand for `get_node(\"Lamp\")`. The `@onready` annotation delays the assignment until just before `_ready()` runs. Without it, a class-level variable such as `var lamp = $Lamp` would be evaluated when the script instance is created, before the node is in the tree and before its children are attached, and you would get an error.\n\nFor nodes you reference often, you can mark them **Access as Unique Name** in the Scene dock and use `%CountLabel`. Unique names keep working when you reorganise the tree, as long as the node stays in the same scene.\n\n## Removing nodes safely\n\n`queue_free()` marks a node (and its children) for deletion at the end of the current frame. This is the normal way to remove a collected coin or a defeated enemy:\n\n```gdscript\nfunc collect() -> void:\n    collected.emit()\n    queue_free()\n```\n\nDeleting at the end of the frame, rather than instantly, means other code running this frame can still finish talking to the node. After `queue_free()`, avoid using the node again. If another script may hold a reference, check `is_instance_valid(node)` before using it.\n\n:::example Worked example: tracing a lantern room\nHere is an invented scene called `Room` with two children, `Lantern` and `Door`. Each script prints its callbacks:\n\n```gdscript\n# room.gd (attached to Room)\nextends Node2D\n\nfunc _enter_tree() -> void:\n    print(\"enter Room\")\n\nfunc _ready() -> void:\n    print(\"ready Room\")\n```\n\n`lantern.gd` and `door.gd` are identical except for the name they print. When `Room` is the main scene and you press F5, the Output panel shows:\n\n```text\nenter Room\nenter Lantern\nenter Door\nready Lantern\nready Door\nready Room\n```\n\nEntering goes top-down in tree order. Readiness bubbles up: each child is ready before the parent. If `Room._ready()` counts the lanterns or connects to the door's signal, both children are guaranteed to be set up.\n\nNow consider a bug report: \"the door's `_ready()` tries to read `get_parent().lantern_count` and gets 0\". That value is set in `Room._ready()`, which has not run yet when `Door._ready()` runs. The fix is to let the parent push data down (the room calls `door.setup(count)` from its own `_ready()`), or to have the door wait for its parent's `ready` signal. The general rule, often summarised as \"call down, signal up\", is covered in Module 4.\n:::\n\n## _init versus _ready\n\nUse `_init()` for setup that needs nothing else: filling an array, creating a helper object. Use `_ready()` for anything involving the tree, child nodes or exported values set in the Inspector. Exported values are applied after `_init()`, so reading an `@export` variable inside `_init()` gives you the script default, not the value the designer set.\n\n## Build it\n\nBuild `Room` with its two children and the printing scripts. Your output should match the six lines above. Then add a child under `Door` with the same script, write down the new order, and run it. The child's ready line must come just before `ready Door`.\n\n## Common mistakes\n\n- **Using $Child in a class-level variable without @onready.** The child does not exist yet when the variable is initialised. Add `@onready`.\n- **Expecting the parent to be ready in a child's _ready().** Children are ready first. Push data down from the parent, or wait for the parent's `ready` signal.\n- **Calling get_tree() on a node that was never added.** It returns `null`. Add the node to the tree first.\n- **Treating queue_free() as immediate.** The node still exists until the end of the frame. Do not rely on it being gone on the next line, and do not use it after the frame ends.\n- **Putting long-lived registration in _ready().** `_ready()` runs once per node, but `_enter_tree()` and `_exit_tree()` run every time a node is removed and re-added. Register and unregister in that matched pair."
        }
      ],
      "assessment": {
        "passMark": 0.7,
        "questions": [
          {
            "type": "scenario",
            "scenario": "A team is making a browser puzzle game in Godot 4.8. The lead created the project with the Forward+ renderer because it looked best on her desktop. Two weeks later they try their first Web export.",
            "prompt": "What should they do?",
            "options": [
              "Install a WebGPU plug-in so Forward+ can run in browsers",
              "Switch the project to the Compatibility renderer and re-check the visuals",
              "Export with the Mobile renderer, which browsers accept",
              "Enable thread support in the Web export preset so that Forward+ can load in browsers"
            ],
            "answer": 1,
            "feedback": [
              "There is no such plug-in route in the official documentation; Godot 4 Web exports target WebGL 2.0.",
              "Correct. Only the Compatibility renderer works for Web exports. Switching early limits how much look-development must be redone.",
              "The Mobile renderer is not supported on the Web either.",
              "Thread support affects performance and server headers, not which renderer can run."
            ],
            "explain": "Godot 4 can only target WebGL 2.0 on the Web, using the Compatibility rendering method. The renderer can be changed in Project Settings, after which lighting and colours should be checked again."
          },
          {
            "type": "order",
            "prompt": "Put these steps in order to spawn a projectile scene from code so it appears in the game.",
            "items": [
              "Load the scene into a PackedScene with preload or load",
              "Call instantiate() to build a new node tree from it",
              "Set the new node's position and other properties",
              "Call add_child() so the node joins the SceneTree",
              "The projectile's _ready() runs and it starts processing"
            ],
            "explain": "A PackedScene is loaded first, then instantiated into nodes in memory. Properties can be set before adding it. Only add_child() puts it in the tree, which triggers _enter_tree() and _ready() and starts processing."
          },
          {
            "type": "single",
            "prompt": "Which node would you use for a coin that the player passes through and collects, without the coin blocking the player's movement?",
            "options": [
              "StaticBody2D",
              "CharacterBody2D",
              "Area2D",
              "RigidBody2D"
            ],
            "answer": 2,
            "feedback": [
              "StaticBody2D is solid: the player would collide with it and stop.",
              "CharacterBody2D is for objects you move with code that collide with things.",
              "Correct. Area2D detects bodies that enter it and emits body_entered, but does not block them.",
              "RigidBody2D is moved by the physics engine and would be pushed around by the player."
            ],
            "explain": "Area2D is a detection region. It reports overlaps through signals such as body_entered without taking part in collision responses."
          },
          {
            "type": "debug",
            "prompt": "This scene's script should colour its child Flame orange when the scene starts, but the game stops with an error. Click the line with the bug.",
            "language": "text",
            "code": "extends Node2D\n\nvar flame: Polygon2D\n\nfunc _init() -> void:\n    flame = $Flame\n    flame.color = Color.ORANGE",
            "answerLine": 6,
            "fix": "@onready var flame: Polygon2D = $Flame  # and move the colour change into _ready()",
            "explain": "_init() runs when the object is created, before the node is in the tree or has its children attached, so $Flame cannot be found. Child lookups belong in _ready() or an @onready variable."
          },
          {
            "type": "code",
            "prompt": "Complete the line that builds a new enemy node tree from the PackedScene `ENEMY`.",
            "language": "text",
            "code": "var enemy := ENEMY.____()",
            "accept": [
              "instantiate"
            ],
            "explain": "PackedScene.instantiate() creates a fresh node tree from the saved scene. You then add it to the tree with add_child()."
          },
          {
            "type": "multi",
            "prompt": "A scene tree is `Level > (Player > Camera2D), HUD`. Which statements are correct when Level becomes the current scene? Select all that apply.",
            "options": [
              "HUD's _ready() runs after Level's _ready()",
              "Level's _enter_tree() runs before Player's _enter_tree()",
              "Player's _enter_tree() runs before HUD's _enter_tree()",
              "Camera2D's _ready() runs before Player's _ready()",
              "Level's _ready() runs after HUD's _ready()"
            ],
            "answers": [
              1,
              2,
              3,
              4
            ],
            "feedback": [
              "The root is ready last; HUD, being a child, is ready before Level.",
              "Correct. Entering the tree goes from parent to children.",
              "Correct. Nodes enter in tree order, so Player and its Camera2D enter before the later sibling, HUD.",
              "Correct. A child is ready before its parent.",
              "Correct. Level's _ready() waits until all its descendants, including HUD, are ready."
            ],
            "explain": "Entry is top-down and readiness is bottom-up. Every child, at every depth, finishes _ready() before its parent does, so the scene root is always ready last."
          }
        ]
      }
    },
    {
      "id": "gdscript-loop-and-input",
      "title": "GDScript, the game loop and input",
      "summary": "Write typed GDScript, place logic in _process or _physics_process with delta, and read player intentions through remappable input actions.",
      "lessons": [
        {
          "id": "gdscript-for-gameplay",
          "title": "GDScript essentials for gameplay code",
          "objectives": [
            "Write typed GDScript classes with class_name, const, var and @export",
            "Model small sets of states with enum and match",
            "Avoid integer division and string concatenation errors"
          ],
          "keyTerms": [
            {
              "term": "class_name",
              "definition": "Registers a script as a global type name other scripts can use."
            },
            {
              "term": "Type inference",
              "definition": "Writing := so GDScript takes the variable's type from its first value."
            },
            {
              "term": "enum",
              "definition": "A named set of integer constants, such as the states of a door."
            },
            {
              "term": "match",
              "definition": "GDScript's branching statement; runs the first matching pattern, with _ as the wildcard."
            }
          ],
          "exercise": {
            "type": "predict",
            "title": "Predict the guard's report",
            "language": "gdscript",
            "code": "extends Node\n\nenum Mood { CALM, ALERT, ANGRY }\n\nfunc describe(m: Mood) -> String:\n    match m:\n        Mood.CALM:\n            return \"calm\"\n        Mood.ANGRY:\n            return \"angry\"\n        _:\n            return \"other\"\n\nfunc _ready() -> void:\n    var score := 7 / 2\n    var lives: int = 3\n    lives -= 1\n    print(score + lives)\n    print(describe(Mood.ALERT))\n    print(str(Mood.ANGRY) + \"!\")",
            "prompt": "What does this script print when its node becomes ready? Write one line per print.",
            "accept": [
              "5\nother\n2!",
              "5, other, 2!"
            ],
            "explain": "7 / 2 divides two ints, so the result is the int 3 (Godot warns about integer division). lives becomes 2, and 3 + 2 prints 5. ALERT is not listed in the match, so the wildcard _ returns \"other\". Enum values are integers in declaration order, so ANGRY is 2, and str(2) + \"!\" prints 2!."
          },
          "check": [
            {
              "type": "single",
              "prompt": "`var lit: int = 3` and `var total: int = 4`. Which expression gives 0.75?",
              "options": [
                "lit / total",
                "float(lit) / total",
                "(lit / total) * 1.0",
                "lit % total"
              ],
              "answer": 1,
              "feedback": [
                "Both operands are int, so this is integer division and gives 0.",
                "Correct. Converting one operand to float makes the division a float division.",
                "lit / total is evaluated first as integer division, giving 0, so multiplying by 1.0 gives 0.0.",
                "% is the remainder operator: 3 % 4 is 3."
              ],
              "explain": "Dividing two ints in GDScript discards the fractional part. Convert at least one side to float when you need a ratio."
            },
            {
              "type": "debug",
              "prompt": "This function should show the remaining lives on a label, but the script reports an error. Click the faulty line.",
              "language": "text",
              "code": "@onready var label: Label = $LivesLabel\nvar lives: int = 3\n\nfunc update_label() -> void:\n    label.text = \"Lives: \" + lives",
              "answerLine": 5,
              "fix": "    label.text = \"Lives: \" + str(lives)",
              "explain": "The + operator cannot join a String and an int. Convert the number with str(lives), or use a format string such as \"Lives: %d\" % lives."
            },
            {
              "type": "code",
              "prompt": "Complete the line so the Inspector shows a slider limited to 0–100 for `volume`.",
              "language": "text",
              "code": "____(0, 100) var volume: int = 80",
              "accept": [
                "@export_range"
              ],
              "explain": "@export_range(min, max) exports the variable with limits, which the Inspector shows as a slider."
            }
          ],
          "takeaways": [
            "Every .gd file is a class; class_name gives it a global name.",
            "Type your variables, parameters and returns; := infers a type from the value.",
            "int / int is an int in GDScript; use float for ratios, and str() or % formatting for text."
          ],
          "body": "GDScript is Godot's own scripting language. It looks a lot like Python: indentation marks blocks, there are no semicolons, and `#` starts a comment. Unlike Python, it is built around Godot's objects, so a script *is* a class that extends a node type, and engine types such as `Vector2`, `Color` and `NodePath` are built into the language. This lesson covers the parts of GDScript 2.0 you will use in every gameplay script. It assumes you already know variables, functions and loops from [Programming Fundamentals](#/course/programming-fundamentals). Type the examples into scripts in your own project; Godot runs them, not this page.\n\n## A script is a class\n\nEvery `.gd` file is a class. The first line says which class it extends, and the script's variables and functions become that class's properties and methods:\n\n```gdscript\nextends CharacterBody2D\nclass_name Firefly\n\nconst MAX_GLOW := 3\n\n@export var speed: float = 180.0\nvar glow: int = MAX_GLOW\n\nfunc dim(amount: int = 1) -> void:\n    glow = maxi(glow - amount, 0)\n\nfunc is_dark() -> bool:\n    return glow == 0\n```\n\n`class_name Firefly` registers a global name, so other scripts can write `var f: Firefly` or `if body is Firefly`. Without it, the script is still a class but has no global name. A `const` cannot change after it is set. A `var` can.\n\n## Static typing\n\nGDScript is dynamically typed by default, but you can add types, and you should. Typed code catches mistakes in the editor before you run the game, makes autocompletion useful and is often faster.\n\n| Form | Meaning |\n|---|---|\n| `var lives: int = 3` | Explicit type |\n| `var spawn := Vector2(32, 64)` | Type inferred from the value (`:=`) |\n| `func heal(amount: int) -> void:` | Typed parameter, no return value |\n| `func get_label() -> String:` | Must return a `String` |\n| `var targets: Array[Node2D] = []` | Typed array |\n\nOnce a variable has a type, assigning the wrong kind of value is an error. Be deliberate about whether a value is a whole number (`int`) or not (`float`).\n\nA detail that surprises people: dividing two `int` values gives an `int`. `7 / 2` is `3`, not `3.5`, and Godot shows an \"integer division\" warning. Write `7 / 2.0` or `float(7) / 2` when you need the fraction. This matters in games because speeds, timers and percentages are usually `float`.\n\n## Enums and match\n\nGame logic is full of small sets of named states: idle, running, jumping; locked, open; easy, normal, hard. An `enum` names them, and `match` branches on them:\n\n```gdscript\nenum DoorState { LOCKED, CLOSED, OPEN }\n\nvar state: DoorState = DoorState.LOCKED\n\nfunc try_open(has_key: bool) -> String:\n    match state:\n        DoorState.LOCKED:\n            if has_key:\n                state = DoorState.OPEN\n                return \"unlocked\"\n            return \"it will not budge\"\n        DoorState.CLOSED:\n            state = DoorState.OPEN\n            return \"creak\"\n        _:\n            return \"already open\"\n```\n\nEnum values are integers underneath: `LOCKED` is 0, `CLOSED` is 1 and `OPEN` is 2, in declaration order. The `_` pattern in `match` is the wildcard that catches anything not listed. Only the first matching branch runs, then execution continues after the `match`; there is no fall-through to the next branch.\n\n## Arrays, dictionaries and loops\n\n```gdscript\nvar lantern_ids: Array[int] = [3, 7, 9]\nvar best_times := {\"meadow\": 41, \"caves\": 58}\n\nfor id in lantern_ids:\n    print(\"lantern \", id)\n\nfor level_name in best_times:\n    print(level_name, \": \", best_times[level_name])\n\nfor i in range(3):\n    print(i)   # 0, 1, 2\n```\n\nLooping over a dictionary gives you its keys. `range(3)` produces 0, 1 and 2. `print()` accepts several arguments and joins them with no separator, so add spaces yourself.\n\n## Strings\n\nBuild text with `+` (both sides must be strings, so use `str()` on numbers) or with format strings:\n\n```gdscript\nvar lit := 2\nvar total := 5\nprint(\"Beacons: \" + str(lit) + \"/\" + str(total))\nprint(\"Beacons: %d/%d\" % [lit, total])\nprint(\"Time: %.1f s\" % 12.345)   # Time: 12.3 s\n```\n\nThe `%` operator fills placeholders from a value or an array. `%d` is an integer, `%s` any value as text, and `%.1f` a float with one decimal place.\n\n:::example Worked example: a typed pickup script\nAn invented \"ember\" pickup gives the player a different reward depending on its kind. Typed and enum-driven, it looks like this:\n\n```gdscript\nextends Area2D\nclass_name Ember\n\nenum Kind { SMALL, LARGE, GOLDEN }\n\n@export var kind: Kind = Kind.SMALL\n\nfunc reward() -> int:\n    match kind:\n        Kind.SMALL:\n            return 1\n        Kind.LARGE:\n            return 5\n        Kind.GOLDEN:\n            return 25\n    return 0\n```\n\nBecause `kind` is an exported enum, the Inspector shows a drop-down with Small, Large and Golden, so a level designer can place embers without typing numbers. Because `reward()` is typed `-> int`, a branch that forgets to return something is an error, \"Not all code paths return a value\", and the script will not run until you fix it. The final `return 0` covers that case for any future kind added to the enum but not to `match`.\n:::\n\n## Annotations you will see often\n\nAnnotations start with `@` and change how the next line behaves. `@export` shows a variable in the Inspector. `@export_range(0, 100)` adds a slider with limits. `@onready` delays assignment until the node is ready. `@tool` (at the top of a script) makes it run in the editor too, which is powerful but easy to misuse, so leave it until you need it.\n\n## Common mistakes\n\n- **Mixing tabs and spaces.** Indentation defines blocks, and mixed indentation causes parse errors. Let the editor indent for you.\n- **Integer division.** `lit / total` with two `int` values truncates. Convert one side to `float` for percentages and ratios.\n- **Concatenating numbers with +.** `\"Lives: \" + 3` is an error. Use `str(3)` or a format string.\n- **Leaving everything untyped.** Untyped code hides mistakes until run time. Add types to variables, parameters and return values.\n- **Forgetting the wildcard branch.** Without `_:` a `match` silently does nothing for unlisted values, which can hide a missing state."
        },
        {
          "id": "process-physics-and-delta",
          "title": "The game loop: _process, _physics_process and delta",
          "objectives": [
            "Choose between _process and _physics_process for a given piece of logic",
            "Use delta to make movement and timers frame-rate independent",
            "Use timers and processing switches instead of wasted per-frame work"
          ],
          "keyTerms": [
            {
              "term": "_process(delta)",
              "definition": "Called once per rendered frame; delta varies with the frame rate."
            },
            {
              "term": "_physics_process(delta)",
              "definition": "Called at the fixed physics rate, 60 times per second by default."
            },
            {
              "term": "Physics tick",
              "definition": "One fixed step of the physics simulation."
            },
            {
              "term": "process_priority",
              "definition": "Node property that orders process callbacks; lower values run first."
            }
          ],
          "exercise": {
            "type": "predict",
            "title": "Predict the cooldown",
            "language": "gdscript",
            "code": "extends Node\n\nvar cooldown: float = 0.0\nvar shots: int = 0\n\nfunc try_fire() -> void:\n    if cooldown <= 0.0:\n        shots += 1\n        cooldown = 0.5\n\nfunc tick(delta: float) -> void:\n    cooldown -= delta\n    try_fire()\n\nfunc _ready() -> void:\n    for i in range(8):\n        tick(0.25)\n    print(shots)\n    print(cooldown > 0.0)",
            "prompt": "tick() is called by hand eight times with delta = 0.25 (so no rounding is involved: 0.25 is exact in binary). What is printed?",
            "accept": [
              "4\ntrue",
              "4, true"
            ],
            "explain": "First tick: cooldown goes to -0.25, so a shot fires (1) and cooldown resets to 0.5. Second tick: 0.25, no shot. Third: 0.0, which passes <= 0.0, so shot 2. The pattern repeats: shots on ticks 1, 3, 5 and 7, giving 4. After the eighth tick, cooldown is 0.25, so the comparison prints true."
          },
          "check": [
            {
              "type": "scenario",
              "scenario": "A tester with a 144 Hz monitor says the snail enemy crosses the screen more than twice as fast as on the developer's 60 Hz laptop. The snail's script contains `func _process(delta): position.x += 2`.",
              "prompt": "What is the best fix?",
              "options": [
                "Lock the game to 60 frames per second in Project Settings",
                "Change the line to position.x += 120 * delta",
                "Move the line unchanged into _physics_process",
                "Divide the step by Engine.get_frames_per_second()"
              ],
              "answer": 1,
              "feedback": [
                "Capping the frame rate hides the bug on fast screens but still breaks on machines that cannot reach 60 FPS.",
                "Correct. Multiplying by delta makes the speed 120 pixels per second, whatever the frame rate.",
                "That would fix the speed for a fixed tick rate, but it is the wrong place for purely visual movement and still ignores the per-second unit.",
                "The FPS reading is an average and lags behind; delta is the exact time for this frame."
              ],
              "explain": "Per-frame changes run faster on faster machines. Express speeds per second and multiply by delta."
            },
            {
              "type": "single",
              "prompt": "Where should a CharacterBody2D's movement code, which calls `move_and_slide()`, normally go?",
              "options": [
                "_ready()",
                "_process(delta)",
                "_physics_process(delta)",
                "_unhandled_key_input(event)"
              ],
              "answer": 2,
              "feedback": [
                "_ready() runs once; movement must happen every step.",
                "Collisions are resolved on physics ticks; moving bodies per rendered frame can jitter or tunnel.",
                "Correct. Physics bodies move on the fixed physics step, which is when collisions are processed.",
                "_unhandled_key_input() runs only when key events arrive, not every step, so movement would stop between events."
              ],
              "explain": "Movement that collides belongs in _physics_process so it runs at the same fixed rate as the physics engine."
            },
            {
              "type": "debug",
              "prompt": "This player crawls far slower than its speed of 200 suggests. Click the line that causes it.",
              "language": "text",
              "code": "extends CharacterBody2D\n\n@export var speed: float = 200.0\n\nfunc _physics_process(delta: float) -> void:\n    var dir := Input.get_axis(\"move_left\", \"move_right\")\n    velocity.x = dir * speed * delta\n    move_and_slide()",
              "answerLine": 7,
              "fix": "    velocity.x = dir * speed",
              "explain": "velocity is in pixels per second and move_and_slide() applies the physics step itself. Multiplying by delta here shrinks the speed by about 60 times."
            }
          ],
          "takeaways": [
            "_process runs per rendered frame; _physics_process runs at a fixed rate (60 per second by default).",
            "Multiply per-second quantities by delta, but do not multiply velocity by delta before move_and_slide().",
            "Use Timer nodes or create_timer() for one-off delays, and switch processing off for idle nodes."
          ],
          "body": "A game is a loop: read input, update the world, draw the result, repeat many times per second. Godot runs that loop for you and calls into your scripts at two points in each cycle, through `_process()` and `_physics_process()`. Choosing the right one, and using the `delta` value it gives you, is what makes movement smooth and consistent on fast and slow machines alike. Run the examples in Godot to see the difference delta makes.\n\nThis lesson covers Godot's side of the loop. The general theory, including fixed versus variable timesteps, determinism and accumulators, is taught in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming); here we recap it in one paragraph and focus on the engine.\n\n## Two callbacks, two clocks\n\n| | `_process(delta)` | `_physics_process(delta)` |\n|---|---|---|\n| How often | Once per rendered frame, so the rate varies with the machine and the scene | At a fixed rate: 60 times per second by default |\n| `delta` | Varies (about 0.0167 at 60 FPS, 0.0069 at 144 FPS) | Nearly constant (1/60 by default) |\n| Use it for | Visuals, UI, camera smoothing, anything that only needs to look right | Movement with collisions, physics queries, gameplay timers that must be consistent |\n\nThe physics rate is set in **Project Settings > Physics > Common > Physics Ticks per Second**. If rendering slows down, Godot may run several physics steps for one drawn frame to catch up (up to the limit in Max Physics Steps per Frame, 8 by default), so physics time keeps pace with real time.\n\nThe concept in one paragraph: a fixed step makes simulation results repeatable, because every step integrates the same amount of time, while a variable step keeps animation smooth at any frame rate. Godot gives you both, and it is your job to put each piece of logic in the right place.\n\n## What delta is for\n\n`delta` is the time in seconds since the previous call. Multiply any \"per second\" quantity by it:\n\n```gdscript\nextends Node2D\n\n@export var speed: float = 120.0   # pixels per second\n\nfunc _process(delta: float) -> void:\n    position.x += speed * delta\n```\n\nWithout `delta`, `position.x += 2` moves 2 pixels per *frame*: 120 pixels per second at 60 FPS, but 288 at 144 FPS. Players with faster monitors would literally play a faster game. With `delta`, the node moves 120 pixels per second everywhere.\n\nThe same applies to anything that changes over time: rotation (`rotation += spin * delta`), timers (`time_left -= delta`), fading (`modulate.a -= fade_rate * delta`).\n\nThere is one notable exception. `CharacterBody2D.move_and_slide()` already accounts for the physics step when it applies `velocity`, so you set `velocity` in pixels per second and do not multiply it by `delta` yourself. You still use `delta` when you *change* velocity over time, for example `velocity.y += gravity * delta`. Module 3 covers this in detail.\n\n## Switching processing on and off\n\nA node only gets these callbacks if it defines them. You can pause a single node's processing with `set_process(false)` or `set_physics_process(false)`, which is a cheap way to stop off-screen or inactive objects from doing work:\n\n```gdscript\nfunc freeze() -> void:\n    set_process(false)\n    set_physics_process(false)\n```\n\nCall these once the node is ready. When a node becomes ready, Godot switches on every callback its script defines, so a `set_process(false)` made before `add_child()` is undone.\n\nPausing the whole game is different and uses `get_tree().paused` together with each node's `process_mode`, covered in Module 5.\n\n## Order of processing\n\nWithin one frame, nodes are processed in tree order: parents before children, earlier siblings before later ones. If you need a specific node to always run first or last, set its `process_priority` (for `_process`) or `process_physics_priority` (for `_physics_process`); lower numbers run first, regardless of tree order.\n\n## Timers versus counting delta\n\nFor one-off delays, you rarely need to count `delta` yourself. A `Timer` node emits `timeout` after `wait_time` seconds, and `get_tree().create_timer(1.5)` gives you a one-shot timer you can `await`:\n\n```gdscript\nfunc flash_warning() -> void:\n    $WarningLabel.visible = true\n    await get_tree().create_timer(1.5).timeout\n    $WarningLabel.visible = false\n```\n\nThis timer keeps running while the game is paused. For gameplay delays, pass `false` as the second argument: `create_timer(1.5, false)`.\n\nCounting `delta` by hand is still the right choice for values that gameplay reads every frame, such as a weapon cooldown or a combo window, because the value is always available to inspect.\n\n:::example Worked example: a lighthouse that sweeps and pulses\nAn invented lighthouse scene has a rotating beam and a lamp that pulses. The beam affects nothing physically, so it belongs in `_process`. The lamp also needs a gameplay timer: every 4 seconds it fires a \"sweep\" that can reveal hidden paths, and that should be consistent on every machine, so it belongs in `_physics_process`.\n\n```gdscript\nextends Node2D\n\nsignal swept\n\n@export var spin_speed: float = 1.2      # radians per second\n@export var sweep_interval: float = 4.0  # seconds\n\nvar _sweep_timer: float = 0.0\nvar _pulse_time: float = 0.0\n\nfunc _process(delta: float) -> void:\n    $Beam.rotation += spin_speed * delta\n    _pulse_time += delta\n    $Lamp.scale = Vector2.ONE * (1.0 + 0.1 * sin(_pulse_time * 4.0))\n\nfunc _physics_process(delta: float) -> void:\n    _sweep_timer += delta\n    if _sweep_timer >= sweep_interval:\n        _sweep_timer -= sweep_interval\n        swept.emit()\n```\n\nNotice `_sweep_timer -= sweep_interval` rather than `_sweep_timer = 0.0`. Subtracting keeps the leftover fraction of a step, so the sweep does not slowly drift later over a long session.\n:::\n\n## Avoiding work in the loop\n\n`_process` and `_physics_process` run constantly, so anything slow inside them is multiplied by the frame rate. Look up nodes once in `_ready()` or with `@onready` instead of calling `get_node()` every frame. React to events with signals instead of checking every frame whether something changed. Module 6 shows how to measure the cost with the profiler.\n\n## Build it\n\nPut the `speed * delta` script on a `Node2D` with a visible child. In **Project Settings**, turn on **Advanced Settings**. Under **Application > Run**, set **Max FPS** to 30 and time the node crossing the window. Repeat at 60: the time should stay about the same. Now swap in `position.x += 2`. At 60 it should cross in about half the time it takes at 30.\n\n## Common mistakes\n\n- **Forgetting delta.** Movement or timers written per frame run at different speeds on different machines.\n- **Multiplying velocity by delta before move_and_slide().** The method already applies the physics step; doing it again makes movement crawl.\n- **Moving physics bodies in _process.** Collisions are resolved on physics ticks, so movement in `_process` can jitter or tunnel through walls.\n- **Doing expensive lookups every frame.** Cache node references and react to signals rather than polling.\n- **Resetting accumulators to zero.** Subtract the interval instead, so leftover time is not thrown away."
        },
        {
          "id": "input-actions-and-events",
          "title": "Input actions, events and remapping",
          "objectives": [
            "Define input actions in the Input Map and read them with the Input singleton",
            "Handle input events in _unhandled_input and mark them as handled",
            "Remap an action at run time with InputMap"
          ],
          "keyTerms": [
            {
              "term": "Input Map",
              "definition": "The project's table of named actions and the events bound to each."
            },
            {
              "term": "InputEvent",
              "definition": "An object describing one input occurrence, such as a key press or joypad motion."
            },
            {
              "term": "_unhandled_input()",
              "definition": "Callback that receives events the GUI and earlier handlers did not consume."
            },
            {
              "term": "Physical keycode",
              "definition": "A key identified by its position on a US QWERTY layout, so WASD works on any layout."
            }
          ],
          "exercise": {
            "type": "classify",
            "title": "Poll it or handle the event?",
            "prompt": "For each input need, decide whether to poll the Input singleton every physics step, or react to the event in _unhandled_input().",
            "categories": [
              "Poll with Input in _physics_process",
              "Handle the event in _unhandled_input"
            ],
            "items": [
              {
                "text": "Walking left and right with a stick or arrow keys",
                "category": "Poll with Input in _physics_process"
              },
              {
                "text": "Holding a button to sprint",
                "category": "Poll with Input in _physics_process"
              },
              {
                "text": "Aiming a top-down character with get_vector()",
                "category": "Poll with Input in _physics_process"
              },
              {
                "text": "Opening the pause menu, so a focused button can take the key first",
                "category": "Handle the event in _unhandled_input"
              },
              {
                "text": "Toggling the map screen once per press, ignoring key repeat",
                "category": "Handle the event in _unhandled_input"
              },
              {
                "text": "A debug key that should never fire while typing in a text field",
                "category": "Handle the event in _unhandled_input"
              }
            ],
            "explain": "Continuous state (is the stick held, how far) is naturally polled every physics step. Discrete commands that the GUI may want to intercept are better handled as events in _unhandled_input(), which only receives what earlier stages did not consume."
          },
          "check": [
            {
              "type": "single",
              "prompt": "A top-down character moves faster diagonally than in straight lines. The code is `velocity = Vector2(Input.get_axis(\"left\", \"right\"), Input.get_axis(\"up\", \"down\")) * speed`. What is the simplest fix?",
              "options": [
                "Multiply velocity by 0.707 whenever two direction keys are held at once",
                "Use Input.get_vector(\"left\", \"right\", \"up\", \"down\") * speed",
                "Poll is_action_just_pressed instead of get_axis for each direction key",
                "Move the code from _physics_process to _process"
              ],
              "answer": 1,
              "feedback": [
                "That approximates the fix for keyboards but breaks analogue sticks, which produce many diagonal lengths.",
                "Correct. get_vector() combines both axes and limits the length to 1, with a circular deadzone.",
                "just_pressed is true for one frame only, so the character would barely move.",
                "Which callback runs the code does not change the vector's length."
              ],
              "explain": "Two independent axes form a vector up to about 1.41 long on diagonals. Input.get_vector() limits the length to 1.0."
            },
            {
              "type": "order",
              "prompt": "Put the stages an unconsumed key press passes through in the order Godot tries them.",
              "items": [
                "_input()",
                "GUI: Control._gui_input()",
                "_shortcut_input()",
                "_unhandled_key_input()",
                "_unhandled_input()"
              ],
              "explain": "The official InputEvent guide describes this order. Any stage can stop propagation: Viewport.set_input_as_handled() in the node callbacks, or Control.accept_event() in the GUI."
            },
            {
              "type": "multi",
              "prompt": "A controls menu lets players rebind Jump on the keyboard. Which practices are sound? Select all that apply.",
              "options": [
                "Remove only the action's InputEventKey bindings before adding the new key",
                "Call InputMap.action_erase_events() so no old bindings remain",
                "Save the new binding (for example with ConfigFile) and re-apply it at startup",
                "Offer a reset that calls InputMap.load_from_project_settings()",
                "Write the new binding into project.godot at run time so it becomes the default"
              ],
              "answers": [
                0,
                2,
                3
              ],
              "feedback": [
                "Correct. This keeps the gamepad binding for Jump intact.",
                "action_erase_events() removes gamepad bindings too, so players lose controller support for that action.",
                "Correct. Runtime InputMap changes are lost when the game closes unless you persist them.",
                "Correct. It restores every action to the defaults defined in project.godot.",
                "res:// is read-only in exported games; save player bindings under user:// and re-apply them instead."
              ],
              "explain": "Rebinding should replace only the device type being changed, be saved and re-applied, and be reversible."
            }
          ],
          "takeaways": [
            "Gameplay code asks about actions (jump, move_left), never about specific keys.",
            "Poll continuous input with Input; handle discrete commands in _unhandled_input().",
            "InputMap can change bindings at run time; save remaps and provide a reset."
          ],
          "body": "Players press keys, buttons and sticks; your game should care about *intentions*: move left, jump, pause. Godot separates the two with **input actions**. You name an action once in the Input Map, bind any number of physical inputs to it, and your scripts only ever ask about the action. That one decision makes gamepad support, alternative layouts and player remapping almost free. You set up the actions and test them in the Godot editor, with your own keyboard or gamepad.\n\n## The Input Map\n\nOpen **Project > Project Settings > Input Map**. Type an action name such as `jump` and press **Add**. Then press the **+** next to it and press the key or button you want: Space, W, the gamepad's bottom face button. An action can have several events, and a key can belong to several actions.\n\nWhen you bind a keyboard key, the dialog lets you choose between the key's **physical** position and its **keycode** (the character it produces). Physical keys are usually what you want for movement: WASD stays in the same place on an AZERTY keyboard, where the letters differ. Each action also has a **deadzone**, the minimum analogue stick movement that counts as pressed.\n\nGodot also ships built-in `ui_*` actions (`ui_accept`, `ui_cancel`, `ui_up`, `ui_down` and so on) that the user interface uses for keyboard and gamepad navigation. Leave them in place and create your own gameplay actions beside them.\n\nThe Input Map is saved in the `[input]` section of `project.godot`.\n\n## Polling with the Input singleton\n\nThe `Input` singleton answers questions about the current state of actions. Polling suits continuous things such as movement, and it is usually done in `_physics_process`:\n\n```gdscript\nextends CharacterBody2D\n\n@export var speed: float = 200.0\n\nfunc _physics_process(_delta: float) -> void:\n    var direction := Input.get_vector(\"move_left\", \"move_right\", \"move_up\", \"move_down\")\n    velocity = direction * speed\n    move_and_slide()\n    if Input.is_action_just_pressed(\"interact\"):\n        try_interact()\n```\n\n| Method | Returns | Good for |\n|---|---|---|\n| `Input.is_action_pressed(\"jump\")` | `true` every frame the action is held | Holding a button: charge, sprint |\n| `Input.is_action_just_pressed(\"jump\")` | `true` only on the frame it went down | One-off actions: jump, open menu |\n| `Input.is_action_just_released(\"jump\")` | `true` only on the frame it went up | Variable-height jumps, release to fire |\n| `Input.get_axis(\"move_left\", \"move_right\")` | A float from -1 to 1 | One-dimensional movement |\n| `Input.get_vector(\"move_left\", \"move_right\", \"move_up\", \"move_down\")` | A `Vector2` with length up to 1 | Top-down movement |\n\n`get_vector()` takes the negative x action, positive x action, negative y action and positive y action, in that order, and limits the result's length to 1. Diagonal movement is therefore not faster than straight movement, a classic bug when you add two axes by hand.\n\n## Reacting to events\n\nSome input is better handled as an *event* than polled: menu toggles, text entry, and anything the user interface might want to intercept. Godot delivers each `InputEvent` to nodes through a series of callbacks. In order: `_input()`, then the GUI (Control nodes), then `_shortcut_input()`, then `_unhandled_key_input()`, then `_unhandled_input()`. Any stage can stop it from going further by marking it handled.\n\nFor gameplay, `_unhandled_input()` is the right default, because the GUI gets the event first. If a focused button consumes Enter, your gameplay code will not also react to it.\n\n```gdscript\nfunc _unhandled_input(event: InputEvent) -> void:\n    if event.is_action_pressed(\"pause\"):\n        toggle_pause()\n        get_viewport().set_input_as_handled()\n```\n\n`event.is_action_pressed(\"pause\")` checks whether this particular event is a press of any input bound to `pause`. Holding a key generates repeated \"echo\" events; `is_action_pressed()` ignores them unless you pass `true` as its second argument, and `event.is_echo()` tells you directly.\n\n## Remapping at run time\n\nThe `InputMap` singleton holds the live action table, and you can change it while the game runs. That is how a controls menu works:\n\n```gdscript\nfunc rebind_keyboard(action: StringName, new_event: InputEventKey) -> void:\n    for old in InputMap.action_get_events(action):\n        if old is InputEventKey:\n            InputMap.action_erase_event(action, old)\n    InputMap.action_add_event(action, new_event)\n```\n\nThis removes only the keyboard bindings, so a player who remaps Jump from Space to K keeps their gamepad binding. Remapped controls are lost when the game closes unless you save them, which Module 5 does with `ConfigFile`. `InputMap.load_from_project_settings()` restores every action to the defaults from `project.godot`, which makes a \"Reset to defaults\" button one line long.\n\n:::example Worked example: a \"press a key\" rebind button\nA controls menu shows one button per action. Pressing the button puts it in listening mode, and the next key press becomes the new binding:\n\n```gdscript\nextends Button\n\n@export var action: StringName = &\"jump\"\nvar _listening := false\n\nfunc _ready() -> void:\n    pressed.connect(_on_pressed)\n    _refresh()\n\nfunc _on_pressed() -> void:\n    _listening = true\n    text = \"Press a key...\"\n\nfunc _input(event: InputEvent) -> void:\n    if not _listening:\n        return\n    if event is InputEventKey and event.pressed and not event.echo:\n        var key := InputEventKey.new()\n        key.physical_keycode = event.physical_keycode\n        rebind_keyboard(action, key)\n        _listening = false\n        _refresh()\n        get_viewport().set_input_as_handled()\n\nfunc _refresh() -> void:\n    for e in InputMap.action_get_events(action):\n        if e is InputEventKey:\n            var label := DisplayServer.keyboard_get_label_from_physical(e.physical_keycode)\n            text = \"%s: %s\" % [action, OS.get_keycode_string(label)]\n            return\n    text = \"%s: unbound\" % action\n```\n\nIt uses `_input()` rather than `_unhandled_input()` on purpose: while listening, the button must grab the key before anything else, including the GUI's own handling of Enter or Space. After rebinding, it marks the event handled so that no later event callback reacts to the key. That does not affect code that polls `Input`, so keep gameplay paused while the menu is open.\n\nThe button stores a new event that holds only the physical key. The raw event also carries a `keycode`, which Godot compares first, so the binding would follow the letter instead of the position. `keyboard_get_label_from_physical()` finds the name printed on the player's own keyboard: the key called Q on a US keyboard shows as A on a French one. Godot implements it on Windows, macOS and Linux. Elsewhere, such as on the Web, it logs an error and gives the US name.\n\n(`rebind_keyboard()` is the function shown above; in a real project it would live in a shared script.)\n:::\n\n## Build it\n\nBind `jump` to a key and a gamepad button, add the rebind button for it, and print a line whenever `jump` is just pressed. Start with `jump` on a letter key, not Space or Enter: the button keeps focus after a rebind, so those two keys would press it again. Rebind it, then check that:\n\n- the button shows the new key\n- the new key prints and the old key does not\n- the gamepad button still prints, if you have a gamepad.\n\n## Common mistakes\n\n- **Checking raw keys in gameplay code.** `Input.is_key_pressed(KEY_SPACE)` cannot be remapped and ignores gamepads. Ask about actions instead.\n- **Using is_action_pressed for one-off actions.** It is true every frame the button is held, so a jump fires repeatedly. Use `is_action_just_pressed`.\n- **Adding axes by hand.** `Vector2(x_axis, y_axis)` is longer than 1 on diagonals. Use `get_vector()`, which limits the length.\n- **Handling gameplay input in _input().** The GUI never gets a chance to consume the event. Prefer `_unhandled_input()` for gameplay.\n- **Erasing every event when rebinding.** `action_erase_events()` also removes gamepad bindings. Remove only the event types you are replacing."
        }
      ],
      "assessment": {
        "passMark": 0.7,
        "questions": [
          {
            "type": "code",
            "prompt": "Complete the line so `direction` holds a movement vector with length at most 1 from the four movement actions.",
            "language": "text",
            "code": "var direction := Input.____(\"move_left\", \"move_right\", \"move_up\", \"move_down\")",
            "accept": [
              "get_vector"
            ],
            "explain": "Input.get_vector(negative_x, positive_x, negative_y, positive_y) returns a Vector2 whose length is limited to 1."
          },
          {
            "type": "scenario",
            "scenario": "In a platformer, pressing Jump sometimes makes the character jump twice in quick succession while the button is held. The code in _physics_process is `if Input.is_action_pressed(\"jump\") and is_on_floor(): velocity.y = -jump_speed`.",
            "prompt": "What change fixes it?",
            "options": [
              "Move the check into _process so it runs more often",
              "Use is_action_just_pressed(\"jump\") so only the frame of the press counts",
              "Raise the action's deadzone in the Input Map",
              "Call get_viewport().set_input_as_handled() right after jumping so the press is consumed"
            ],
            "answer": 1,
            "feedback": [
              "Running more often makes repeated triggering more likely, not less.",
              "Correct. is_action_pressed is true for every frame the button is held, so landing while holding jumps again.",
              "The deadzone affects analogue sticks, not whether a held digital button repeats.",
              "set_input_as_handled() stops event propagation; it does not affect polling with the Input singleton."
            ],
            "explain": "Held buttons stay pressed. A one-off action such as a jump should trigger on the press itself, which is what is_action_just_pressed reports."
          },
          {
            "type": "single",
            "prompt": "With default settings, how many times per second is `_physics_process` called?",
            "options": [
              "Once per rendered frame",
              "30",
              "60",
              "As often as the monitor refreshes"
            ],
            "answer": 2,
            "feedback": [
              "That describes _process, whose rate varies.",
              "30 is not the default; it can be set in Physics Ticks per Second, but low rates can make physics break down.",
              "Correct. physics/common/physics_ticks_per_second defaults to 60.",
              "The monitor refresh rate affects rendering, not the fixed physics step."
            ],
            "explain": "Physics runs at a fixed rate set by Physics Ticks per Second, 60 by default."
          },
          {
            "type": "debug",
            "prompt": "This door should report \"open\" once it has been opened, but it always reports \"closed\" after try_open() runs. Click the buggy line.",
            "language": "text",
            "code": "enum DoorState { CLOSED, OPEN }\nvar state: DoorState = DoorState.CLOSED\n\nfunc try_open() -> void:\n    var state := DoorState.OPEN\n\nfunc report() -> String:\n    return \"open\" if state == DoorState.OPEN else \"closed\"",
            "answerLine": 5,
            "fix": "    state = DoorState.OPEN",
            "explain": "Writing var inside the function declares a new local variable that shadows the member state. The member never changes. Assign to the existing variable instead."
          },
          {
            "type": "order",
            "prompt": "Order the steps a rebind button follows when the player rebinds an action on the keyboard.",
            "items": [
              "The player presses the rebind button and it enters listening mode",
              "_input() receives the next pressed, non-echo InputEventKey",
              "The action's old keyboard events are erased with InputMap.action_erase_event()",
              "The new event is added with InputMap.action_add_event()",
              "The event is marked handled and the button text shows the new key"
            ],
            "explain": "Listening first, then catching the key early in _input(), replacing only the keyboard binding, and finally consuming the event so that no later event callback reacts to it."
          },
          {
            "type": "multi",
            "prompt": "Which of these belong in `_process` rather than `_physics_process`? Select all that apply.",
            "options": [
              "Moving a CharacterBody2D with move_and_slide()",
              "Rotating a decorative windmill sprite",
              "Counting down an enemy's attack cooldown",
              "Applying gravity and jump velocity to the player's CharacterBody2D",
              "Pulsing the alpha of a 'Press Start' label"
            ],
            "answers": [
              1,
              4
            ],
            "feedback": [
              "Physics bodies should move on the physics step, where collisions are resolved.",
              "Correct. It is purely visual, so per-frame smoothness matters more than a fixed step.",
              "A gameplay timer must be consistent on every machine, so it belongs on the fixed physics step.",
              "Gravity and jumps change a physics body's velocity, so they belong on the fixed physics step.",
              "Correct. A visual effect with no gameplay consequences."
            ],
            "explain": "Visual-only updates fit _process. Anything that moves bodies, queries physics or drives consistent gameplay timing fits _physics_process."
          }
        ]
      }
    },
    {
      "id": "movement-collision-animation",
      "title": "Movement, collision and animation",
      "summary": "Move characters with CharacterBody2D, detect pickups and hazards with Area2D, layers, masks and ray casts, and bring them to life with Godot's animation tools.",
      "lessons": [
        {
          "id": "characterbody2d-movement",
          "title": "Moving characters with CharacterBody2D",
          "objectives": [
            "Move a CharacterBody2D with velocity and move_and_slide()",
            "Apply gravity, jumping and acceleration with correct use of delta",
            "Read floor, wall and collision information after moving"
          ],
          "keyTerms": [
            {
              "term": "velocity",
              "definition": "CharacterBody2D property in pixels per second, used and updated by move_and_slide()."
            },
            {
              "term": "move_and_slide()",
              "definition": "Moves the body by its velocity for one physics step, sliding along surfaces it hits."
            },
            {
              "term": "is_on_floor()",
              "definition": "True if the body touched a floor during the last move_and_slide() call."
            },
            {
              "term": "get_gravity()",
              "definition": "Returns the gravity vector acting on the body, including area overrides."
            }
          ],
          "exercise": {
            "type": "order",
            "title": "Order a platformer physics step",
            "prompt": "Arrange these steps of a platformer character's _physics_process(delta) into a sensible order.",
            "items": [
              "If not on the floor, add get_gravity() * delta to velocity",
              "If jump was just pressed and the body is on the floor, set velocity.y to -jump_speed",
              "Read the horizontal axis and move velocity.x towards axis * run_speed",
              "Call move_and_slide()",
              "Check get_slide_collision() results or is_on_floor() to react to what was hit"
            ],
            "explain": "Forces and input first change velocity, then one move_and_slide() call applies it and resolves collisions, and only after the move are the collision results and floor state up to date. Gravity before the jump check means a jump overrides any downward speed gained this step."
          },
          "check": [
            {
              "type": "debug",
              "prompt": "This code was copied from a Godot 3 tutorial and fails in Godot 4.8. Click the line that must change.",
              "language": "text",
              "code": "extends CharacterBody2D\n\nvar speed := 200.0\n\nfunc _physics_process(delta: float) -> void:\n    velocity.x = Input.get_axis(\"move_left\", \"move_right\") * speed\n    velocity = move_and_slide(velocity, Vector2.UP)",
              "answerLine": 7,
              "fix": "    move_and_slide()",
              "explain": "In Godot 4, move_and_slide() takes no arguments: it uses the velocity property and the up_direction property, and updates velocity itself. It returns a bool, not a velocity."
            },
            {
              "type": "single",
              "prompt": "Pip should jump upwards. Which line starts the jump?",
              "options": [
                "velocity.y = 430",
                "velocity.y = -430",
                "position.y += 430",
                "velocity.y += 430 * delta"
              ],
              "answer": 1,
              "feedback": [
                "In 2D, y grows downwards, so a positive value pushes the character down.",
                "Correct. Up is negative y, so an upward launch sets a negative vertical velocity.",
                "Changing position directly skips collision handling, and the sign is wrong as well.",
                "This is a tiny downward nudge spread over many frames, not a launch."
              ],
              "explain": "Godot's 2D y axis points down. A jump sets velocity.y to a negative speed and lets gravity bring it back."
            },
            {
              "type": "fill",
              "prompt": "Fill the blank: for a top-down game where there is no floor, set the CharacterBody2D's `motion_mode` to ____.",
              "accept": [
                "floating",
                "MOTION_MODE_FLOATING",
                "CharacterBody2D.MOTION_MODE_FLOATING"
              ],
              "explain": "MOTION_MODE_FLOATING treats every collision as a wall and has no floor or ceiling, which suits top-down movement. MOTION_MODE_GROUNDED is the default for side-view games."
            }
          ],
          "takeaways": [
            "Set velocity in pixels per second and call move_and_slide() with no arguments.",
            "Multiply accelerations such as gravity by delta, but never velocity itself.",
            "Floor, wall and collision information describes the last move, so read it after move_and_slide()."
          ],
          "body": "Most 2D player characters in Godot are a **CharacterBody2D**: a physics body that does not move by itself, but that you move with code and that stops at, and slides along, walls and floors. You set its `velocity`, call `move_and_slide()`, and the engine does the hard part of resolving collisions. This lesson builds a platformer character step by step and explains what each line is for. Build the character in your own Godot project as you read, and press Run after each step.\n\n## Anatomy of a character scene\n\n```text\nPlayer (CharacterBody2D)     <- player.gd\n├── Body (Polygon2D)         <- the visible shape\n└── CollisionShape2D         <- RectangleShape2D, slightly narrower than the art\n```\n\nThe collision shape is what actually collides, so make it match the part of the character that should touch the world. A shape a little narrower than the art feels fairer when the player brushes past a ledge.\n\n## velocity and move_and_slide()\n\n`velocity` is a `Vector2` property in **pixels per second**. Each physics step, `move_and_slide()` moves the body by that velocity for one step's worth of time, detects collisions, slides along surfaces, and then updates `velocity` to what is left after the collisions. For example, if you were falling and landed, the vertical part of `velocity` becomes zero.\n\nTwo details matter:\n\n- `move_and_slide()` takes **no arguments** in Godot 4. (Godot 3 code passed the velocity in and assigned the result, which is why older tutorials look different.)\n- You do **not** multiply `velocity` by `delta` before calling it. You do use `delta` when you change velocity over time, such as applying gravity.\n\n## Floors, walls and ceilings\n\nAfter `move_and_slide()`, the body knows what it touched:\n\n| Method | True when |\n|---|---|\n| `is_on_floor()` | The body touched a surface it counts as floor during the last move |\n| `is_on_wall()` | It touched a wall |\n| `is_on_ceiling()` | It touched a ceiling |\n\nWhat counts as \"floor\" depends on `up_direction` (default `Vector2.UP`, which is `(0, -1)` because y grows downwards in 2D) and `floor_max_angle`, the steepest slope still treated as floor. These checks reflect the *last* call, so read them after `move_and_slide()` in one step and use them in the next.\n\nThe default `motion_mode` is **grounded**, designed for side-view games with floors. For top-down games, set `motion_mode` to **floating**, where every surface is treated as a wall and there is no floor or ceiling.\n\n## Gravity\n\n`get_gravity()` returns the gravity acting on the body: the project's default gravity (980 pixels per second squared, pointing down) plus any overrides from areas the body is inside. Apply it only while airborne:\n\n```gdscript\nif not is_on_floor():\n    velocity += get_gravity() * delta\n```\n\nThis is acceleration, so it *is* multiplied by `delta`: each second, the downward speed grows by 980.\n\n:::example Worked example: a platformer runner\nHere is a complete script for an invented character, Pip, who runs, jumps, and can cut a jump short by releasing the button early:\n\n```gdscript\nextends CharacterBody2D\n\n@export var run_speed: float = 220.0\n@export var acceleration: float = 1400.0\n@export var jump_speed: float = 430.0\n@export var jump_cut: float = 0.45\n\nfunc _physics_process(delta: float) -> void:\n    # 1. Gravity while in the air.\n    if not is_on_floor():\n        velocity += get_gravity() * delta\n\n    # 2. Jump: only from the floor, only on the press.\n    if Input.is_action_just_pressed(\"jump\") and is_on_floor():\n        velocity.y = -jump_speed\n\n    # 3. Short hop: releasing early cuts the rise.\n    if Input.is_action_just_released(\"jump\") and velocity.y < 0.0:\n        velocity.y *= jump_cut\n\n    # 4. Run with acceleration instead of instant speed.\n    var axis := Input.get_axis(\"move_left\", \"move_right\")\n    velocity.x = move_toward(velocity.x, axis * run_speed, acceleration * delta)\n\n    # 5. Move and resolve collisions.\n    move_and_slide()\n```\n\nRead it in order:\n\n1. Gravity is added only when airborne, so Pip does not build up downward speed while standing.\n2. Up is negative y, so a jump sets `velocity.y` to a negative number.\n3. Multiplying the upward speed by 0.45 when the button is released gives the player control over jump height.\n4. `move_toward(from, to, step)` changes `velocity.x` towards the target by at most `step`. With an acceleration of 1400 pixels per second squared, Pip reaches full speed in about 0.16 seconds instead of instantly, which feels less twitchy.\n5. One call to `move_and_slide()` at the end applies everything.\n\nThe tuning numbers are exported, so you can adjust the feel while the game runs. The reasoning behind values like coyote time, jump buffering and acceleration curves belongs to game feel, which is taught in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming).\n:::\n\n## Reacting to what you hit\n\nAfter moving, `get_slide_collision_count()` and `get_slide_collision(i)` describe each collision of the last move. Each result is a `KinematicCollision2D` with the other object (`get_collider()`) and the surface normal (`get_normal()`):\n\n```gdscript\nmove_and_slide()\nfor i in get_slide_collision_count():\n    var hit := get_slide_collision(i)\n    if hit.get_collider() is CrumblingBlock:\n        hit.get_collider().start_crumbling()\n```\n\nFor pickups and hazards that should not block movement, use an `Area2D` instead, as the next lesson shows.\n\n## Other bodies, briefly\n\n| Body | Moved by | Typical use |\n|---|---|---|\n| `StaticBody2D` | Nothing (or animation) | Walls, floors, platforms |\n| `AnimatableBody2D` | Animation or code, pushing others | Moving platforms |\n| `RigidBody2D` | The physics engine (forces, impulses) | Crates, balls, debris |\n| `CharacterBody2D` | Your code | Players, enemies |\n\nDo not set a `RigidBody2D`'s position directly every frame: you would fight the physics engine. Apply forces or impulses instead.\n\n## Build it\n\nBuild Pip above a `StaticBody2D` floor with its own collision shape. Check that:\n\n- Pip lands without sinking into the floor\n- pressing jump in mid-air does nothing\n- a tapped jump is lower than a held one.\n\n## Common mistakes\n\n- **Passing velocity to move_and_slide().** That is Godot 3 syntax. In Godot 4, set the `velocity` property and call `move_and_slide()` with no arguments.\n- **Multiplying velocity by delta.** It makes the character extremely slow. Only accelerations (like gravity) are multiplied by `delta`.\n- **Positive jump speed.** In 2D, y increases downwards. Jumping needs a negative `velocity.y`.\n- **Applying gravity while on the floor.** Harmless-looking, but it can make slopes and edges behave oddly. Apply it only when `is_on_floor()` is false.\n- **Using a grounded body for a top-down game.** Set `motion_mode` to floating, or walls will be treated as floors at certain angles."
        },
        {
          "id": "areas-layers-and-raycasts",
          "title": "Areas, collision layers and ray casts",
          "objectives": [
            "Detect pickups and hazards with Area2D signals",
            "Plan collision layers and masks so only the right objects interact",
            "Probe the world with RayCast2D and inspect collisions with Visible Collision Shapes"
          ],
          "keyTerms": [
            {
              "term": "collision_layer",
              "definition": "The physics layers an object is on: what it is."
            },
            {
              "term": "collision_mask",
              "definition": "The physics layers an object scans: what it looks for."
            },
            {
              "term": "RayCast2D",
              "definition": "A node that reports the first body (or area) along a line each physics step."
            },
            {
              "term": "Group",
              "definition": "A named tag on nodes, checked with is_in_group(), used to identify kinds of object."
            }
          ],
          "exercise": {
            "type": "predict",
            "title": "Predict the mask bits",
            "language": "gdscript",
            "code": "extends Node\n\nfunc _ready() -> void:\n    var area := Area2D.new()\n    print(area.collision_mask)\n    area.set_collision_mask_value(1, false)\n    area.set_collision_mask_value(2, true)\n    area.set_collision_mask_value(4, true)\n    print(area.collision_mask)\n    print(area.get_collision_layer_value(1))\n    area.free()",
            "prompt": "What does this print? Write one line per print.",
            "accept": [
              "1\n10\ntrue",
              "1, 10, true"
            ],
            "explain": "A new collision object starts on layer 1 and scans layer 1, so the mask prints 1. Layers are stored as bits: layer 2 is worth 2 and layer 4 is worth 8, so after removing layer 1 and adding layers 2 and 4 the mask is 10. The layer was never changed, so layer 1 is still set and the last line prints true."
          },
          "check": [
            {
              "type": "scenario",
              "scenario": "Ravi's coin is an Area2D on layer 4 (pickups) with its mask set to layer 4. The player body is on layer 2 (player) with mask 1 (world). Walking through the coin does nothing, and body_entered never fires.",
              "prompt": "What should he change?",
              "options": [
                "Put the player body on layer 4 so it shares the coin's layer",
                "Set the coin's mask to layer 2 so it scans for the player",
                "Add layer 4 to the player's mask so the player detects the coin",
                "Turn off the coin's monitorable property"
              ],
              "answer": 1,
              "feedback": [
                "That would technically work, but it puts the player on the pickups layer, which breaks the layer plan for everything else that scans pickups.",
                "Correct. The coin must scan the player's layer. An object detects another only if the other is on a layer it scans.",
                "The player's mask controls what the player body collides with; the coin's body_entered depends on the coin's mask.",
                "monitorable controls whether other areas can detect this coin; it does not help the coin detect bodies."
              ],
              "explain": "Detection is decided by the detector's mask. The coin is the detector, so its mask must include layer 2, the player's layer."
            },
            {
              "type": "single",
              "prompt": "An enemy uses a RayCast2D pointing down in front of its feet to find ledges, but `is_colliding()` is always false even on solid ground. The ground is a TileMapLayer with tile collision on physics layer 1. What is the most likely cause?",
              "options": [
                "RayCast2D only detects areas by default",
                "The ray's collision_mask does not include layer 1",
                "RayCast2D must be updated in _process, not _physics_process",
                "The ray detects its own parent body and stops there"
              ],
              "answer": 1,
              "feedback": [
                "It is the other way round: rays detect bodies by default and areas only if collide_with_areas is on.",
                "Correct. A ray only reports objects on layers in its mask; if layer 1 was unticked, the ground is invisible to it.",
                "Rays are evaluated on physics steps; reading them in _physics_process is the normal pattern.",
                "exclude_parent is true by default, so the parent body is ignored."
              ],
              "explain": "Like bodies and areas, a RayCast2D only sees objects on the layers in its collision_mask."
            },
            {
              "type": "multi",
              "prompt": "Which statements about Area2D are true in Godot 4.8? Select all that apply.",
              "options": [
                "monitorable must be true for it to detect bodies",
                "It physically blocks bodies that are on layers in its mask",
                "It needs at least one CollisionShape2D (or CollisionPolygon2D) child to detect anything",
                "It reports what it touched through get_slide_collision() after move_and_slide()",
                "body_entered passes the body that entered as an argument"
              ],
              "answers": [
                2,
                4
              ],
              "feedback": [
                "monitoring is what lets the area detect others. monitorable only decides whether other areas can detect this one.",
                "Areas never block movement; they only detect overlaps.",
                "Correct. Without a shape, the area has no region to test.",
                "get_slide_collision() and move_and_slide() belong to CharacterBody2D; Area2D reports overlaps through signals and get_overlapping_bodies().",
                "Correct. The signal is body_entered(body: Node2D)."
              ],
              "explain": "Area2D detects overlaps through signals and never takes part in collision responses."
            }
          ],
          "takeaways": [
            "Area2D detects overlaps with signals; it never blocks movement.",
            "Layer is what an object is; mask is what it scans. The detector's mask decides detection.",
            "Use RayCast2D for line probes, and Debug > Visible Collision Shapes to see every shape while testing."
          ],
          "body": "Not every collision should stop something. A coin should vanish when touched, a checkpoint should record itself, a spike strip should hurt, and an enemy should notice a ledge before walking off it. Godot handles these with three tools: **Area2D** for overlap detection, **collision layers and masks** for deciding who interacts with whom, and **RayCast2D** for \"is there something along this line?\" questions. The areas, layers and rays below are set up in the Godot editor, not on this page.\n\nThe design side, such as when a hazard should block versus hurt, or how generous hitboxes should be, is covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Here we focus on the engine.\n\n## Area2D: detection without blocking\n\nAn `Area2D` needs at least one `CollisionShape2D` child, like a body. Instead of colliding, it reports overlaps through signals:\n\n| Signal | Emitted when |\n|---|---|\n| `body_entered(body: Node2D)` | A physics body (or a tile map whose TileSet has collision shapes) starts overlapping |\n| `body_exited(body: Node2D)` | A body stops overlapping |\n| `area_entered(area: Area2D)` | Another area starts overlapping |\n| `area_exited(area: Area2D)` | Another area stops overlapping |\n\nTwo properties control it. `monitoring` (default `true`) means the area detects others. `monitorable` (default `true`) means other areas can detect it.\n\nA pickup in a few lines:\n\n```gdscript\nextends Area2D\n\nsignal collected\n\nfunc _ready() -> void:\n    body_entered.connect(_on_body_entered)\n\nfunc _on_body_entered(body: Node2D) -> void:\n    if body.is_in_group(\"player\"):\n        collected.emit()\n        queue_free()\n```\n\nChecking `is_in_group(\"player\")` (after adding the player to a group named `player` in the Groups dock) means the coin ignores enemies that wander through it. Checking `body is Player`, using the player's `class_name`, works too.\n\n## Collision layers and masks\n\nEvery `CollisionObject2D` (bodies and areas) has two sets of 32 checkboxes:\n\n- **collision_layer**: the layers this object *is on*. Think \"what am I?\"\n- **collision_mask**: the layers this object *scans for*. Think \"what do I look for?\"\n\nThe documentation states the rule exactly: object A can detect a contact with object B only if B is on one of the layers that A scans. Both default to layer 1, which is why everything collides with everything in a new project.\n\nName the layers in **Project Settings > Layer Names > 2D Physics** so the Inspector shows \"player\" and \"hazards\" instead of \"Layer 1\". A typical plan:\n\n| Layer | Name | Who is on it |\n|---|---|---|\n| 1 | world | TileMapLayer walls and floors |\n| 2 | player | The player body |\n| 3 | enemies | Enemy bodies |\n| 4 | pickups | Coins and beacons (areas) |\n\n| Object | Layer (what I am) | Mask (what I scan) |\n|---|---|---|\n| Player | 2 | 1 (world). Stands on floors, walks through pickups and enemies |\n| Enemy | 3 | 1 (world) |\n| Coin (Area2D) | 4 | 2 (player). Only the player triggers it |\n| Spike hitbox (Area2D) | 3 | 2 (player) |\n\nIn code, layers are numbered 1 to 32 in the helper methods, and stored as bits in the integer properties: layer 1 is bit value 1, layer 2 is 2, layer 3 is 4, layer 4 is 8, and so on.\n\n```gdscript\nset_collision_mask_value(2, true)   # start scanning layer 2\nset_collision_layer_value(1, false) # stop being on layer 1\n```\n\n## RayCast2D: probing along a line\n\nA `RayCast2D` checks, every physics step, whether anything on its mask lies between its position and `target_position` (relative to the ray, default `(0, 50)`, straight down). It ignores its parent body by default (`exclude_parent`), and checks bodies but not areas unless you enable `collide_with_areas`.\n\n```gdscript\n@onready var ledge_ray: RayCast2D = $LedgeRay\n\nfunc _physics_process(delta: float) -> void:\n    if is_on_floor() and not ledge_ray.is_colliding():\n        turn_around()\n```\n\n`get_collider()` returns what it hit, and `get_collision_point()` returns where. If you move the ray and need an answer immediately, rather than on the next physics step, call `force_raycast_update()` first.\n\n:::example Worked example: a patrolling ember-crab\nAn invented ember-crab walks along platforms, turns at walls and at ledges, and hurts the player on touch.\n\n```text\nEmberCrab (CharacterBody2D)   layer 3 (enemies), mask 1 (world)\n├── Body (Polygon2D)\n├── CollisionShape2D\n├── LedgeRay (RayCast2D)      position (14, 0), target (0, 20), mask 1\n└── Hitbox (Area2D)           layer 3, mask 2 (player)\n    └── CollisionShape2D\n```\n\n```gdscript\nextends CharacterBody2D\n\n@export var walk_speed: float = 60.0\nvar direction := 1.0\n\n@onready var ledge_ray: RayCast2D = $LedgeRay\n\nfunc _ready() -> void:\n    $Hitbox.body_entered.connect(_on_hitbox_body_entered)\n\nfunc _physics_process(delta: float) -> void:\n    if not is_on_floor():\n        velocity += get_gravity() * delta\n    velocity.x = direction * walk_speed\n    move_and_slide()\n    if is_on_wall() or (is_on_floor() and not ledge_ray.is_colliding()):\n        direction = -direction\n        ledge_ray.position.x = 14.0 * direction\n\nfunc _on_hitbox_body_entered(body: Node2D) -> void:\n    if body.has_method(\"take_hit\"):\n        body.take_hit()\n```\n\nThe ray sits just ahead of the crab and points down, so when the ground ahead disappears, `is_colliding()` becomes false and the crab turns. Flipping `ledge_ray.position.x` keeps the ray in front after turning. The crab's body only scans the world, so it walks through the player instead of pushing them; the separate `Hitbox` area, which scans only the player layer, handles damage.\n:::\n\n## Seeing collisions while you test\n\nEnable **Debug > Visible Collision Shapes** in the editor menu, then run the game. Every shape and ray is drawn on top of the game. This is the fastest way to find a hitbox that is offset, a ray pointing the wrong way, or a tile with no collision.\n\n## Build it\n\nPut the ember-crab on a platform with a wall at one end and a drop at the other. Give your player a `take_hit()` that prints a line. Check that:\n\n- the crab turns at the wall and at the drop\n- the crab walks through the player without pushing\n- each new contact prints one line.\n\n## Common mistakes\n\n- **Mixing up layer and mask.** A coin that should be triggered by the player needs the player's layer in the coin's *mask*. Setting the coin's layer to 2 does nothing useful.\n- **Leaving everything on layer 1.** Enemies push the player, pickups block bullets and areas detect each other. Plan and name layers early.\n- **Expecting a RayCast2D to see areas.** It only checks bodies unless `collide_with_areas` is on.\n- **Reading a moved ray in the same step.** Call `force_raycast_update()` after changing `target_position` or position if you need the result immediately.\n- **Area with no shape.** An `Area2D` without a `CollisionShape2D` never emits anything."
        },
        {
          "id": "animation-in-godot",
          "title": "Animation: sprites, AnimationPlayer, AnimationTree and Tween",
          "objectives": [
            "Choose between AnimatedSprite2D, AnimationPlayer, AnimationTree and Tween for a given effect",
            "Drive an AnimationTree state machine from code with travel()",
            "Create one-off effects with Tween without breaking game logic"
          ],
          "keyTerms": [
            {
              "term": "SpriteFrames",
              "definition": "Resource holding named frame-by-frame animations for an AnimatedSprite2D."
            },
            {
              "term": "Track",
              "definition": "A timeline in an Animation that keys one property, method calls or audio."
            },
            {
              "term": "AnimationNodeStateMachinePlayback",
              "definition": "The object that controls an AnimationTree state machine; travel() moves it to a state."
            },
            {
              "term": "Tween",
              "definition": "An object that animates properties from code over time; create_tween() binds it to a node."
            }
          ],
          "exercise": {
            "type": "match",
            "title": "Pick the animation tool",
            "prompt": "Match each effect to the Godot tool that fits it best.",
            "pairs": [
              [
                "A hand-drawn six-frame run cycle",
                "AnimatedSprite2D with SpriteFrames"
              ],
              [
                "A title logo that slides in, bounces and fades in its subtitle at set times",
                "AnimationPlayer"
              ],
              [
                "Choosing between idle, run, jump and fall with defined transitions",
                "AnimationTree state machine"
              ],
              [
                "A coin that pops up and shrinks away when collected, computed at run time",
                "Tween"
              ],
              [
                "Playing a footstep sound at a specific moment in a walk animation",
                "AnimationPlayer audio or method track"
              ]
            ],
            "explain": "Drawn frames belong to AnimatedSprite2D. Authored, timed sequences of any properties (and sounds or method calls at precise moments) belong to AnimationPlayer. Rules about which animation plays belong to AnimationTree. Quick reactions built in code belong to Tween."
          },
          "check": [
            {
              "type": "code",
              "prompt": "Complete the line so the state machine moves to the \"Run\" state, following its transitions.",
              "language": "text",
              "code": "var playback: AnimationNodeStateMachinePlayback = $AnimationTree[\"parameters/playback\"]\nplayback.____(\"Run\")",
              "accept": [
                "travel"
              ],
              "explain": "AnimationNodeStateMachinePlayback.travel(to_node) asks the state machine to reach the given state using its transitions."
            },
            {
              "type": "scenario",
              "scenario": "A switch opens a gate by playing an AnimationPlayer animation. The gate's collision is disabled by a method track at the end of the animation. A player who turned on the game's reduced-motion option reports that the gate opens visually but they cannot walk through it, because reduced motion skips straight to the final pose with `seek()`.",
              "prompt": "What is the most robust fix?",
              "options": [
                "Remove the reduced-motion option for gates",
                "Disable the collision in code when the switch is used; the animation only presents it",
                "Move the method track key to the start of the animation so it fires before any seek()",
                "Play the animation at 10 times speed instead of seeking"
              ],
              "answer": 1,
              "feedback": [
                "Removing an accessibility option to work around a code-structure problem harms players who need it.",
                "Correct. Game rules should live in code, so they happen however the animation is presented or skipped.",
                "Then the gate becomes passable before it looks open, and skipping could still miss the track.",
                "Faster playback still shows motion and keeps the rule tied to the animation."
              ],
              "explain": "Keep gameplay rules in code and use animation to present them. Then skipping, shortening or disabling an animation cannot break the game."
            },
            {
              "type": "single",
              "prompt": "You call `create_tween()` on a beacon node and then pause the game with `get_tree().paused = true`. The beacon's process_mode is the default (Inherit, from a pausable parent). What happens to the tween?",
              "options": [
                "It keeps running, because every tween is processed by the SceneTree, not by nodes",
                "It pauses, because it is bound to the beacon and follows its process mode",
                "It is killed and must be recreated after unpausing",
                "It jumps to its final value immediately"
              ],
              "answer": 1,
              "feedback": [
                "An unbound tween created with get_tree().create_tween() would stop on pause by default too; a node-bound one follows its node.",
                "Correct. Node.create_tween() binds the tween to the node, and a bound tween processes only when its node can process.",
                "Pausing halts it; it resumes when the game is unpaused.",
                "Nothing skips the tween to the end on pause."
              ],
              "explain": "Node.create_tween() is equivalent to get_tree().create_tween().bind_node(self). With the default pause mode, a bound tween runs only when its node can process."
            }
          ],
          "takeaways": [
            "AnimatedSprite2D for frames, AnimationPlayer for authored timelines, AnimationTree for rules, Tween for code-driven effects.",
            "Drive an AnimationTree state machine with playback.travel(\"State\").",
            "Keep game rules in code; animations present them and must be safe to skip."
          ],
          "body": "Godot has several animation tools, and beginners often reach for the wrong one. The quick guide: **AnimatedSprite2D** flips through drawn frames, **AnimationPlayer** animates any property over a timeline, **AnimationTree** decides which animation should play and blends between them, and **Tween** animates a value from code with no timeline at all. This lesson shows each one with a small example and explains when to pick it. You make the animations in the panels of the Godot editor, so keep a project open while you read.\n\n## AnimatedSprite2D: frame-by-frame art\n\nAn `AnimatedSprite2D` uses a `SpriteFrames` resource that holds named animations, each a list of images with a speed in frames per second. You create them in the **SpriteFrames** bottom panel, then play them from code:\n\n```gdscript\n@onready var sprite: AnimatedSprite2D = $AnimatedSprite2D\n\nfunc update_animation() -> void:\n    if not is_on_floor():\n        sprite.play(\"jump\")\n    elif absf(velocity.x) > 5.0:\n        sprite.play(\"run\")\n    else:\n        sprite.play(\"idle\")\n    if velocity.x != 0.0:\n        sprite.flip_h = velocity.x < 0.0\n```\n\nCalling `play(\"run\")` while \"run\" is already playing does not restart it, so this function is safe to call every physics step. `flip_h` mirrors the sprite, so one set of art serves both directions. The `animation_finished` signal fires when a non-looping animation reaches its end, which is how you chain \"land\" into \"idle\".\n\n## AnimationPlayer: animate any property\n\nAn `AnimationPlayer` holds `Animation` resources made of **tracks**. A track can key any property of any node in the scene (position, colour, `visible`, a shader parameter, a label's text), call a method at a given time, or play audio. You build them in the **Animation** bottom panel by pressing the key icon next to a property in the Inspector. An animation plays once by default; to repeat it, turn on the **Animation Looping** button in that panel.\n\n```gdscript\n@onready var anim: AnimationPlayer = $AnimationPlayer\n\nfunc open_door() -> void:\n    anim.play(\"open\")\n    await anim.animation_finished\n    $DoorCollision.set_deferred(\"disabled\", true)\n```\n\nUse it for anything that is authored rather than computed: a door swinging open, a title logo bouncing in, a boss's telegraph flash. Add a **RESET** animation that holds the default values; the editor uses it to restore properties so that scrubbing through animations does not leave your scene in a half-animated state when you save.\n\n## AnimationTree: choosing what plays\n\nWhen a character has many animations with rules between them (idle to run, run to jump, any state to hurt), driving everything with `if` statements gets messy. An `AnimationTree` takes animations from an `AnimationPlayer` and adds a graph on top. Its most common root is a **state machine** (`AnimationNodeStateMachine`): each state plays an animation, and transitions connect states, either automatically under a condition or on request.\n\nFrom code, you get the state machine's playback object and ask it to travel to a state. Godot follows the transitions to get there:\n\n```gdscript\n@onready var tree: AnimationTree = $AnimationTree\n@onready var playback: AnimationNodeStateMachinePlayback = tree[\"parameters/playback\"]\n\nfunc _physics_process(delta: float) -> void:\n    # ... movement ...\n    if not is_on_floor():\n        playback.travel(\"Jump\")\n    elif absf(velocity.x) > 5.0:\n        playback.travel(\"Run\")\n    else:\n        playback.travel(\"Idle\")\n```\n\nThe tree must be `active`, and its `anim_player` property must point to the AnimationPlayer that owns the animations. AnimationTree also offers blend spaces, which mix animations by a parameter such as speed. You will not need them for a small 2D game, but they are worth knowing about when you move to 3D characters.\n\n## Tween: animation from code\n\nA `Tween` animates properties towards target values over time, created and configured entirely in code. It is ideal for juice and UI: a coin popping up, a panel sliding in, a beacon flaring when lit.\n\n```gdscript\nfunc pop() -> void:\n    var tween := create_tween()\n    tween.tween_property(self, \"scale\", Vector2(1.4, 1.4), 0.12) \\\n        .set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)\n    tween.tween_property(self, \"scale\", Vector2.ONE, 0.2)\n    tween.tween_callback(queue_free)\n```\n\nSteps run one after another by default. Call `set_parallel(true)` to run them together, or `tween.parallel()` before a single step. `create_tween()` called on a node binds the tween to that node: the tween stops when the node leaves the tree, and it follows the node's `process_mode`, so it pauses with the game. A tween created through `get_tree().create_tween()` is not bound to any node.\n\nDo not create a new tween every frame. Create one when something happens, and if a previous tween may still be running on the same property, `kill()` it first.\n\n:::example Worked example: a beacon that flares when lit\nAn invented beacon is an `Area2D` with a `Polygon2D` flame. When the player touches it, it should flare, settle, and keep a gentle glow. The flare is a one-off reaction, so a Tween fits; the idle glow is authored once and looped, so an AnimationPlayer fits.\n\n```gdscript\nextends Area2D\n\nsignal lit\n\nvar is_lit := false\nvar reduced_motion := false\n@onready var flame: Polygon2D = $Flame\n@onready var anim: AnimationPlayer = $AnimationPlayer\n\nfunc _ready() -> void:\n    body_entered.connect(_on_body_entered)\n\nfunc _on_body_entered(body: Node2D) -> void:\n    if is_lit or not body.is_in_group(\"player\"):\n        return\n    is_lit = true\n    lit.emit()\n    flame.color = Color(1.0, 0.8, 0.3)\n    if reduced_motion:\n        flame.scale = Vector2.ONE\n        return\n    var tween := create_tween()\n    tween.tween_property(flame, \"scale\", Vector2(1.6, 1.6), 0.15)\n    tween.tween_property(flame, \"scale\", Vector2.ONE, 0.3).set_trans(Tween.TRANS_SINE)\n    tween.tween_callback(anim.play.bind(\"glow\"))\n```\n\nThree design choices are visible. The `is_lit` guard makes the flare happen once. The `reduced_motion` flag (set from a settings screen in Module 6) skips the flare and the looping glow for players who find motion uncomfortable, but still changes the colour and emits `lit`, so nothing about the game logic depends on the animation. And the looping \"glow\" starts only after the flare finishes, via `tween_callback`.\n:::\n\n## Choosing the tool\n\n| Need | Tool |\n|---|---|\n| Hand-drawn frames of a character | AnimatedSprite2D |\n| An authored, timed sequence of property changes | AnimationPlayer |\n| Rules about which character animation plays | AnimationTree state machine |\n| A quick reaction computed at run time | Tween |\n\n## Build it\n\nBuild the beacon, with a looping `glow` animation. Check that:\n\n- the first touch changes the colour, flares once and then glows\n- a second touch changes nothing\n- with `reduced_motion` set to `true`, the colour changes with no flare and no glow.\n\n## Common mistakes\n\n- **Restarting animations by accident.** Calling `stop()` then `play()` every frame restarts from frame 0. Just call `play()` with the name.\n- **Driving game logic from animations only.** If damage happens in an animation method track and the animation is skipped (or reduced motion is on), the damage never happens. Keep the rule in code and use the animation for presentation.\n- **Forgetting the RESET track.** Scrubbing animations in the editor can save half-animated values into the scene.\n- **Stacking tweens.** Starting a new tween on the same property while the old one runs makes them fight. Keep a reference and `kill()` the old one.\n- **Inactive AnimationTree.** If `travel()` seems to do nothing, check that the tree is `active` and its `anim_player` is set."
        }
      ],
      "assessment": {
        "passMark": 0.7,
        "questions": [
          {
            "type": "single",
            "prompt": "A spike strip should hurt the player on contact but never block their movement. Which setup fits?",
            "options": [
              "A StaticBody2D on the player's layer",
              "An Area2D whose mask includes the player's layer, connected to body_entered",
              "A RayCast2D pointing up from each spike",
              "A CharacterBody2D that calls move_and_slide() towards the player every physics step"
            ],
            "answer": 1,
            "feedback": [
              "A static body is solid; the player would stand on the spikes instead of being hurt by them.",
              "Correct. An area detects the player without blocking, and its mask decides that only the player triggers it.",
              "Rays can work for some detection, but they are thin lines and are not the natural tool for a damage zone.",
              "A moving body is far more machinery than needed and would push the player."
            ],
            "explain": "Hazards that hurt without blocking are areas. Their masks decide who triggers them."
          },
          {
            "type": "debug",
            "prompt": "This character slams to the ground almost instantly and its jumps barely leave the floor. Click the buggy line.",
            "language": "text",
            "code": "func _physics_process(delta: float) -> void:\n    if not is_on_floor():\n        velocity += get_gravity()\n    if Input.is_action_just_pressed(\"jump\") and is_on_floor():\n        velocity.y = -jump_speed\n    move_and_slide()",
            "answerLine": 3,
            "fix": "        velocity += get_gravity() * delta",
            "explain": "Gravity is an acceleration in pixels per second squared. Without * delta, the full 980 is added every physics step, about 60 times too much per second."
          },
          {
            "type": "fill",
            "prompt": "Fill the blank: a Tween step that should run at the same time as the previous one is created after calling `tween.____()` (or by calling `set_parallel(true)` on the tween).",
            "accept": [
              "parallel"
            ],
            "explain": "Tween.parallel() makes the next tweener run in parallel with the previous one. set_parallel(true) makes all following tweeners parallel by default."
          },
          {
            "type": "scenario",
            "scenario": "In a top-down twin-stick game, the player is a CharacterBody2D with default settings. Bumping into angled walls sometimes makes the player stick or behave as if standing on a floor.",
            "prompt": "What should be changed first?",
            "options": [
              "Increase floor_max_angle to 90 degrees",
              "Set motion_mode to floating",
              "Replace the body with a RigidBody2D",
              "Call move_and_slide() twice per step"
            ],
            "answer": 1,
            "feedback": [
              "That would make even more surfaces count as floor, the opposite of what a top-down game needs.",
              "Correct. Floating mode has no floor or ceiling; all collisions are walls, which suits top-down movement.",
              "A rigid body would hand control to the physics engine and make precise movement harder.",
              "Moving twice doubles speed and does not change how surfaces are classified."
            ],
            "explain": "The default grounded mode is for side views with floors. Top-down movement should use MOTION_MODE_FLOATING."
          },
          {
            "type": "order",
            "prompt": "Order these from the moment the player touches a beacon to the moment its idle glow loops, for the beacon in this module's worked example.",
            "items": [
              "body_entered fires and the handler checks the player group",
              "is_lit is set, lit is emitted and the flame colour changes",
              "A tween scales the flame up",
              "The same tween scales the flame back to normal",
              "tween_callback starts the looping glow animation"
            ],
            "explain": "The guard and the game-state change come first, so the game logic does not depend on animation. Presentation follows, and the looping animation starts only when the tween has finished."
          },
          {
            "type": "multi",
            "prompt": "An enemy should walk through the player (no pushing) but stand on the level geometry, and its separate hitbox should damage the player. With layers 1 = world, 2 = player, 3 = enemies, which settings are correct? Select all that apply.",
            "options": [
              "Enemy body: layer 3, mask 1",
              "Player body: layer 2",
              "Player body: mask 1",
              "Enemy hitbox Area2D: mask 2",
              "Enemy body: mask 1 and 2"
            ],
            "answers": [
              0,
              1,
              2,
              3
            ],
            "feedback": [
              "Correct. The enemy is an enemy and only collides with the world.",
              "Correct. The player must be on layer 2, because that is the layer the hitbox scans.",
              "Correct. The player only needs to collide with the world; damage comes from the enemy hitbox.",
              "Correct. The hitbox scans the player layer to detect contact.",
              "Scanning layer 2 would make the enemy body collide with the player and push them."
            ],
            "explain": "Bodies collide only with layers in their masks. Separating the solid body (world only) from the damage area (player only) gives exactly the interactions you want."
          }
        ]
      }
    },
    {
      "id": "signals-state-and-scenes",
      "title": "Signals, state and scene flow",
      "summary": "Decouple gameplay with signals, control behaviour with state machines and custom Resources, and move between scenes with autoloads carrying the data.",
      "lessons": [
        {
          "id": "signals-and-custom-signals",
          "title": "Signals and custom signals",
          "objectives": [
            "Connect built-in signals in the editor and in code",
            "Declare and emit custom signals with typed arguments",
            "Apply the call-down, signal-up guideline with bind(), one-shot connections and await"
          ],
          "keyTerms": [
            {
              "term": "emit()",
              "definition": "Sends a signal; connected callables run immediately unless the connection is deferred."
            },
            {
              "term": "Callable",
              "definition": "A reference to a function on an object, passed to connect()."
            },
            {
              "term": "bind()",
              "definition": "Callable method that appends extra arguments when the callable is called."
            },
            {
              "term": "Event bus",
              "definition": "An autoload that only declares signals, used for events between distant nodes."
            }
          ],
          "exercise": {
            "type": "predict",
            "title": "Predict the emission order",
            "language": "gdscript",
            "code": "extends Node\n\nsignal lit(index: int)\n\nvar total := 0\n\nfunc _ready() -> void:\n    lit.connect(_on_lit)\n    print(\"before\")\n    lit.emit(3)\n    lit.emit(4)\n    print(\"after \", total)\n\nfunc _on_lit(index: int) -> void:\n    total += index\n    print(\"lit \", index)",
            "prompt": "What does this script print when its node becomes ready? Write one line per print.",
            "accept": [
              "before\nlit 3\nlit 4\nafter 7",
              "before, lit 3, lit 4, after 7"
            ],
            "explain": "A normal (non-deferred) connection runs the connected function during emit(), before the next line. So each emit prints its \"lit\" line straight away and adds to total, and by the final print total is 3 + 4 = 7. print() joins its arguments without adding spaces, which is why the strings include their own space."
          },
          "check": [
            {
              "type": "debug",
              "prompt": "This title screen should start the run when the button is pressed, but the script reports an error instead. Click the faulty line.",
              "language": "text",
              "code": "extends Control\n\nfunc _ready() -> void:\n    $StartButton.pressed.connect(_on_start_pressed())\n\nfunc _on_start_pressed() -> void:\n    Game.start_run()",
              "answerLine": 4,
              "fix": "    $StartButton.pressed.connect(_on_start_pressed)",
              "explain": "With parentheses, _on_start_pressed() is a call, so connect() would receive its return value instead of the function. Because the function returns void, GDScript reports an error here. Pass the function itself, without parentheses."
            },
            {
              "type": "single",
              "prompt": "Each coin in a level is an instance of `coin.tscn`. Following \"call down, signal up\", how should a coin tell the level it was collected?",
              "options": [
                "Call get_parent().add_score(1) from the coin",
                "Emit a collected signal that the level connects to",
                "Find the level with get_tree().current_scene and set its score",
                "Store the score in the coin and have the level read every coin each frame"
              ],
              "answer": 1,
              "feedback": [
                "That assumes the coin's parent is the level and has add_score(), which breaks as soon as coins are grouped under another node.",
                "Correct. The coin announces what happened; whoever owns it decides what that means.",
                "This still makes the coin depend on the level's structure, just through a different route.",
                "Polling every coin every frame wastes work and still couples the level to coin internals."
              ],
              "explain": "Children emit signals; parents (or managers) connect to them and call down. The coin stays reusable anywhere."
            },
            {
              "type": "code",
              "prompt": "Complete the line so `_on_beacon_lit(index)` receives the loop variable `i` when beacon number i emits `lit`.",
              "language": "text",
              "code": "beacons[i].lit.connect(_on_beacon_lit.____(i))",
              "accept": [
                "bind"
              ],
              "explain": "Callable.bind(i) returns a callable that appends i to the arguments, so the handler knows which beacon fired."
            }
          ],
          "takeaways": [
            "Connect by passing the function itself: signal.connect(handler), with no parentheses.",
            "Custom signals with typed arguments let nodes announce events without knowing who listens.",
            "Emission is immediate by default; use bind() for extra data and CONNECT_ONE_SHOT for one-time reactions."
          ],
          "body": "A **signal** is a message a node sends when something happens: a button was pressed, a body entered an area, a timer ran out, the player's health changed. Other objects **connect** a function to the signal, and Godot calls that function whenever the signal is emitted. The sender does not need to know who is listening, or whether anyone is. That is what keeps Godot projects from turning into a web of scripts that all reach into each other. Try each connection in a Godot project, where the Output panel shows what fired.\n\nThis lesson covers Godot's signal API. The architecture behind it, including observer patterns and event buses, is explained in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming).\n\n## Built-in signals\n\nMost nodes come with signals. A few you have already met: `Button.pressed`, `Area2D.body_entered`, `Timer.timeout`, `AnimationPlayer.animation_finished`. The **Signals** dock (next to the Inspector) lists every signal of the selected node.\n\nYou can connect a signal in two ways.\n\n**In the editor:** select the node, open the Signals dock, double-click the signal, and pick the node whose script should receive it. Godot adds a method such as `_on_start_button_pressed()` to that script. The connection is saved in the scene file.\n\n**In code**, usually in `_ready()`:\n\n```gdscript\nfunc _ready() -> void:\n    $StartButton.pressed.connect(_on_start_pressed)\n    $Hazard.body_entered.connect(_on_hazard_body_entered)\n\nfunc _on_start_pressed() -> void:\n    get_tree().change_scene_to_file(\"res://scenes/level_1.tscn\")\n\nfunc _on_hazard_body_entered(body: Node2D) -> void:\n    print(body.name, \" touched the hazard\")\n```\n\nIn Godot 4, a signal is a property you call `connect()` on, and you pass the function itself, without parentheses. Writing `_on_start_pressed()` with parentheses would call the function immediately and pass its return value instead.\n\nCode connections are easy to search for and to review in version control. Editor connections are visible in the Signals dock. Teams usually pick one style per project for consistency.\n\n## Declaring and emitting your own signals\n\nDeclare a signal at the top of a script, optionally with typed parameters, and emit it when the event happens:\n\n```gdscript\nextends CharacterBody2D\n\nsignal health_changed(new_health: int, max_health: int)\nsignal died\n\n@export var max_health: int = 3\nvar health: int\n\nfunc _ready() -> void:\n    health = max_health   # read the exported value once it is applied\n\nfunc take_hit(amount: int = 1) -> void:\n    health = maxi(health - amount, 0)\n    health_changed.emit(health, max_health)\n    if health == 0:\n        died.emit()\n```\n\nThe HUD connects to `health_changed` and updates hearts; the game scene connects to `died` and shows a retry screen. The player script knows nothing about either.\n\nEmission is **immediate**: by default, every connected function runs during the `emit()` call, before the next line of the emitting function. You can ask for a deferred connection with the `CONNECT_DEFERRED` flag, which runs the callable at the end of the frame instead.\n\n## Useful connection tools\n\n```gdscript\n# Pass extra data the signal itself does not carry.\nfor i in beacons.size():\n    beacons[i].lit.connect(_on_beacon_lit.bind(i))\n\n# React only to the first emission.\nboss.died.connect(_on_first_boss_death, CONNECT_ONE_SHOT)\n\n# Stop listening.\nplayer.health_changed.disconnect(_on_health_changed)\n\n# Wait for a signal inside a function.\nawait $AnimationPlayer.animation_finished\n```\n\n`bind(i)` appends `i` to the arguments the function receives, so `_on_beacon_lit(index: int)` knows which beacon fired. Connecting the same function to the same signal twice is an error, so guard repeat connections with `is_connected()`.\n\n## Call down, signal up\n\nA widely used Godot guideline keeps dependencies flowing one way:\n\n- A parent may **call methods** on its children, because it owns them and knows they exist.\n- A child **emits signals** for its parent (or anyone else) to react to, because it should not assume who its parent is.\n\nA beacon does not call `get_parent().beacon_lit()`; it emits `lit`. The level, which instanced the beacons, connects to them. Move the beacon into a different scene, or test it alone, and it still works.\n\n:::example Worked example: a beacon counter\nAn invented level has five beacons and an exit gate. The gate opens when every beacon is lit, and the HUD shows progress. Each beacon only emits `lit`; the level wires everything together:\n\n```gdscript\n# level.gd\nextends Node2D\n\nsignal progress_changed(lit_count: int, total: int)\n\nvar lit_count := 0\n@onready var beacons: Array[Node] = get_tree().get_nodes_in_group(\"beacons\")\n\nfunc _ready() -> void:\n    for beacon in beacons:\n        beacon.lit.connect(_on_beacon_lit)\n    progress_changed.connect($HUD.show_progress)\n    progress_changed.emit(lit_count, beacons.size())\n\nfunc _on_beacon_lit() -> void:\n    lit_count += 1\n    progress_changed.emit(lit_count, beacons.size())\n    if lit_count == beacons.size():\n        $ExitGate.open()\n```\n\nTrace one beacon being lit: the beacon emits `lit`, which immediately runs `_on_beacon_lit()`. That increments the count and emits `progress_changed`, which immediately runs `$HUD.show_progress(1, 5)`. All of this finishes before the beacon's own code continues after its `emit()`. The level calls down (`$ExitGate.open()`), and the children signal up.\n:::\n\n## Signals between distant nodes\n\nWhen the sender and receiver are far apart in the tree (a pickup deep in a level and a sound manager in an autoload), wiring them through every parent is clumsy. A common solution is an **event bus**: an autoload script that only declares signals, such as `signal beacon_lit` and `signal player_died`. Any node can emit `Events.beacon_lit.emit()` and any node can connect to it. Use it for genuinely global events; for local relationships, direct signals stay clearer. Autoloads are covered in this module's third lesson.\n\n## Build it\n\nBuild the level with three beacons in the `beacons` group, a HUD label and a gate whose `open()` prints a line. Check that the label counts from 0/3 to 3/3, and that the gate prints once, after the third beacon.\n\n## Common mistakes\n\n- **Adding parentheses when connecting.** `pressed.connect(_on_pressed())` calls the function now and passes its result. Pass `_on_pressed` without parentheses.\n- **Connecting twice.** Reconnecting in `_ready()` after re-adding a node, or in both the editor and code, causes \"already connected\" errors or duplicate reactions.\n- **Mismatched arguments.** A function connected to `body_entered` must accept one argument. Use `bind()` to add arguments, and `unbind()` to drop ones you do not need.\n- **Children calling parents.** `get_parent().something()` breaks when the scene is reused. Emit a signal instead.\n- **Assuming emission is delayed.** Connected functions run during `emit()`. If they change state the emitter relies on, the emitter sees the change immediately."
        },
        {
          "id": "state-machines-and-resources",
          "title": "State machines and custom Resources",
          "objectives": [
            "Implement an enum-based state machine with a single state-change function",
            "Describe when a node-based state machine is worth its extra structure",
            "Create custom Resource classes for design data and avoid shared-resource bugs"
          ],
          "keyTerms": [
            {
              "term": "State machine",
              "definition": "A model where an object is in exactly one state at a time and changes state through defined transitions."
            },
            {
              "term": "Entry action",
              "definition": "Work done once when a state is entered, such as starting an animation or timer."
            },
            {
              "term": ".tres",
              "definition": "Godot's text resource file format, readable in version control."
            },
            {
              "term": "duplicate()",
              "definition": "Resource method that returns a copy, so changes do not affect other users of the original."
            }
          ],
          "exercise": {
            "type": "predict",
            "title": "Predict the state history",
            "language": "gdscript",
            "code": "extends Node\n\nenum State { IDLE, RUN, JUMP }\n\nvar state: State = State.IDLE\nvar history := \"\"\n\nfunc change(to: State) -> void:\n    if to == state:\n        return\n    state = to\n    history += str(to)\n\nfunc _ready() -> void:\n    change(State.RUN)\n    change(State.RUN)\n    change(State.JUMP)\n    change(State.IDLE)\n    print(history)\n    print(State.keys()[state])",
            "prompt": "What does this print? Write one line per print.",
            "accept": [
              "120\nIDLE",
              "120, IDLE"
            ],
            "explain": "RUN (1) is recorded, the second change to RUN is ignored by the guard, then JUMP (2) and IDLE (0) are recorded, giving the string \"120\". A named enum is also a constant dictionary, so State.keys() lists the names in order and index 0 is \"IDLE\"."
          },
          "check": [
            {
              "type": "scenario",
              "scenario": "In Hana's game, all ember wisps share `ember_wisp.tres` through an exported `stats` property. `max_health` is 3, so each wisp should take three hits. But after she hits three different wisps once each, the third one dies on its first hit. Her damage code is `stats.max_health -= 1; if stats.max_health <= 0: queue_free()`.",
              "prompt": "What is the best fix?",
              "options": [
                "Store current health on each wisp node, initialised from stats.max_health in _ready()",
                "Make every wisp load its own copy of the file with load() in _ready()",
                "Give each wisp a separate .tres file with identical values",
                "Mark the stats property with @onready"
              ],
              "answer": 0,
              "feedback": [
                "Correct. The resource stays a read-only template; changing runtime values live on the instance.",
                "load() returns the cached, shared resource, so the wisps would still share one object.",
                "It works, but duplicating data files by hand defeats the point of shared stats and is easy to get out of sync.",
                "@onready only changes when the variable is assigned; the resource would still be shared."
              ],
              "explain": "All the wisps count down the same max_health, so three hits on three wisps use up the health of all of them. Resources are shared by reference. Keep per-instance, changing state on the node (or duplicate() the resource when an instance truly needs its own copy)."
            },
            {
              "type": "single",
              "prompt": "Why route every state change through a single `_change_state(to)` function?",
              "options": [
                "GDScript does not allow assigning enum variables outside one function",
                "Entry actions such as animations and timers then run exactly once, in one place",
                "It makes the state machine run on the physics thread",
                "It is required for match statements to work"
              ],
              "answer": 1,
              "feedback": [
                "Enum variables can be assigned anywhere; the rule is a design choice.",
                "Correct. Scattered assignments skip entry actions or duplicate them; one function keeps them consistent.",
                "Threading is unrelated to how you organise state changes.",
                "match works on any value regardless of where it was set."
              ],
              "explain": "A single transition function guarantees that entering a state always performs the same setup, and gives you one place to log or debug transitions."
            },
            {
              "type": "fill",
              "prompt": "Fill the blank: for a custom Resource type to appear in the editor's resource creation list, its script needs `extends Resource` and a ____ line.",
              "accept": [
                "class_name",
                "class_name LevelData"
              ],
              "explain": "The official Resources guide notes that a GDScript resource type needs a class_name to appear in the Create Resource dialog."
            }
          ],
          "takeaways": [
            "An enum and match make a clear state machine; change state through one function with entry actions.",
            "Move to node-based states when individual states grow large or are shared.",
            "Custom Resources hold design data in .tres files; they are shared, so keep changing values on nodes."
          ],
          "body": "As a game grows, the hardest bugs are usually about **state**: the player can jump while hurt, the enemy attacks after dying, the door opens twice. Two Godot-friendly tools keep state under control. **State machines** make \"what am I doing right now?\" explicit, and **custom Resources** move tuning data out of code into files that designers can edit. The scripts and data files in this lesson belong in your own Godot project.\n\nThe theory of finite state machines, and data-driven design in general, is owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson shows two ways to build them in GDScript and how Resources fit in.\n\n## An enum state machine\n\nFor a character with a handful of states, an enum plus a `match` is enough:\n\n```gdscript\nextends CharacterBody2D\n\nenum State { IDLE, RUN, AIR, HURT }\n\nvar state: State = State.IDLE\nvar hurt_time := 0.0\n\nfunc _physics_process(delta: float) -> void:\n    match state:\n        State.IDLE, State.RUN:\n            _ground_movement(delta)\n            if not is_on_floor():\n                _change_state(State.AIR)\n            else:\n                _change_state(State.RUN if absf(velocity.x) > 5.0 else State.IDLE)\n        State.AIR:\n            _air_movement(delta)\n            if is_on_floor():\n                _change_state(State.IDLE)\n        State.HURT:\n            if not is_on_floor():\n                velocity += get_gravity() * delta\n            hurt_time -= delta\n            if hurt_time <= 0.0:\n                _change_state(State.IDLE)\n    move_and_slide()\n\nfunc _change_state(to: State) -> void:\n    if to == state:\n        return\n    state = to\n    match to:\n        State.HURT:\n            hurt_time = 0.6\n            velocity = Vector2(-120.0, -200.0)\n        State.AIR:\n            $AnimationPlayer.play(\"air\")\n        State.RUN:\n            $AnimationPlayer.play(\"run\")\n        _:\n            $AnimationPlayer.play(\"idle\")\n```\n\n`_ground_movement()` and `_air_movement()` stand for the movement code from Module 3: each sets `velocity`, and the air version adds gravity.\n\nTwo rules make this robust. First, every state change goes through one function, `_change_state()`, so entry actions (start an animation, set a timer) happen in exactly one place. Second, each state only checks the transitions that make sense for it, so \"jump while hurt\" is impossible by construction: the HURT branch never looks at the jump input.\n\nA `match` pattern can list several values separated by commas (`State.IDLE, State.RUN:`), which keeps shared behaviour in one branch.\n\n## A node-based state machine\n\nWhen states get larger, or several characters share them, each state can become a node with its own script:\n\n```text\nPlayer (CharacterBody2D)\n└── StateMachine (Node)        <- state_machine.gd\n    ├── Idle (Node)            <- idle_state.gd\n    ├── Run (Node)\n    └── Air (Node)\n```\n\n```gdscript\n# state.gd: the base class every state extends\nclass_name State\nextends Node\n\nsignal finished(next_state: StringName)\n\nfunc enter() -> void:\n    pass\n\nfunc exit() -> void:\n    pass\n\nfunc physics_update(_delta: float) -> void:\n    pass\n```\n\nThe `StateMachine` node keeps a reference to the current state, calls its `physics_update()` each physics step, and when a state emits `finished(\"Air\")`, it calls `exit()` on the old state and `enter()` on the new one. Each state file stays short, and you can add a \"Climb\" state without touching the others. The cost is more files and more wiring, so start with an enum and switch when the `match` grows unwieldy.\n\n## Custom Resources for game data\n\nA `Resource` is a data object that Godot can save to a `.tres` file, show in the Inspector and share between scenes. You can make your own by extending `Resource` and giving it a `class_name`:\n\n```gdscript\n# level_data.gd\nclass_name LevelData\nextends Resource\n\n@export var display_name: String = \"Unnamed\"\n@export var par_time: float = 60.0\n@export var beacon_count: int = 3\n@export_multiline var hint: String = \"\"\n```\n\nNow right-click a folder in the FileSystem dock, create a new **Resource**, pick `LevelData` from the list, and save it as `res://data/meadow.tres`. The Inspector shows the four fields. A level script then exports a slot for it:\n\n```gdscript\n@export var data: LevelData\n\nfunc _ready() -> void:\n    $HUD.set_title(data.display_name)\n```\n\nDrag `meadow.tres` into that slot. Designers can now adjust par times and hints for every level without opening any script, and the values are plain text in version control.\n\n:::example Worked example: one enemy script, three enemies\nAn invented game has three kinds of wisp that behave identically but differ in numbers. Instead of three scripts, there is one script and three data files:\n\n```gdscript\n# wisp_stats.gd\nclass_name WispStats\nextends Resource\n\n@export var speed: float = 60.0\n@export var max_health: int = 1\n@export var colour: Color = Color.WHITE\n```\n\n```gdscript\n# wisp.gd\nextends CharacterBody2D\n\n@export var stats: WispStats\nvar health: int\n\nfunc _ready() -> void:\n    health = stats.max_health\n    $Body.color = stats.colour\n```\n\n`ember_wisp.tres`, `frost_wisp.tres` and `storm_wisp.tres` each hold different values. Each wisp scene, or each instance, points `stats` at one of them. Notice that `health` lives on the wisp, not in the resource. That separation is essential: **resources are shared**. Every ember wisp references the same `ember_wisp.tres` object in memory, so if `take_hit()` did `stats.max_health -= 1`, every ember wisp in the level would lose health together. Keep per-instance, changing values on the node, and treat shared resources as read-only templates. If an instance genuinely needs its own modifiable copy, call `stats = stats.duplicate()` in `_ready()`.\n:::\n\n## Where to keep global game state\n\nSome state belongs to no single scene: which level you are on, the run timer, collected totals, settings. That is the job of an autoload singleton, covered in the next lesson. A useful split is: **Resources** for static design data, **nodes** for per-instance runtime state, and an **autoload** for state that must survive scene changes.\n\n## Build it\n\nGive Pip this state machine and short `idle`, `run` and `air` animations. Add `print(State.keys()[to])` to `_change_state()`. Check that:\n\n- running prints RUN, jumping prints AIR and landing prints IDLE\n- calling `_change_state(State.HURT)` throws Pip back in an arc, and jump does nothing until it ends.\n\n## Common mistakes\n\n- **Changing state from many places.** If ten functions set `state` directly, entry actions get skipped. Route every change through one function.\n- **Checking every input in every state.** Each state should check only its own transitions; that is how illegal actions become impossible.\n- **Modifying shared resources at run time.** All users of a resource see the change. Store runtime values on the node or duplicate the resource.\n- **Resource classes without class_name.** Without a `class_name`, your type does not appear in the New Resource dialog.\n- **Jumping to a node-based machine too early.** For three or four simple states, an enum and `match` are clearer."
        },
        {
          "id": "scene-management-and-autoloads",
          "title": "Scene changes, autoloads and passing data",
          "objectives": [
            "Change scenes with change_scene_to_file() and change_scene_to_packed() and explain when the swap happens",
            "Register and use an autoload singleton for run-wide state",
            "Choose a way to pass data between scenes"
          ],
          "keyTerms": [
            {
              "term": "Current scene",
              "definition": "The scene under the root that change_scene_to_* replaces."
            },
            {
              "term": "change_scene_to_file()",
              "definition": "Loads a scene from a path and swaps it in at the end of the frame."
            },
            {
              "term": "scene_changed",
              "definition": "SceneTree signal emitted once the new scene has been added."
            },
            {
              "term": "Autoload",
              "definition": "A script or scene added under the root at startup that persists across scene changes."
            }
          ],
          "exercise": {
            "type": "reflect",
            "title": "Plan your scene flow",
            "prompt": "Sketch the scene flow for a small three-level game: title, levels, pause, results. For each piece of information (selected level, elapsed time, settings, best times), say where it lives (autoload, scene, resource or save file), who writes it and who reads it. Then name one thing you will deliberately keep out of your autoload, and why.",
            "guidance": "A strong plan:\n\n- Draws the flow: title to level 1 to level 2 to level 3 to results, with the pause menu as an overlay inside levels rather than a separate scene.\n- Puts run-wide data (current level index, run time, per-level times) in one autoload, written by levels and read by the results screen.\n- Puts settings and best times in user:// files, loaded at startup by an autoload and written when they change.\n- Keeps static level data (names, par times) in Resources.\n- Keeps scene-specific state (enemy lists, which beacons are lit) out of the autoload, because it would go stale after a scene change.\n- Makes each scene change the last action in its function, and unpauses before changing scene."
          },
          "check": [
            {
              "type": "debug",
              "prompt": "After the player finishes a level, the game should swap scenes and then print the name of the new scene. Instead it crashes with an error about a null instance. Click the line that fails.",
              "language": "text",
              "code": "func _on_continue_pressed() -> void:\n    Game.finish_time = elapsed\n    get_tree().change_scene_to_file(\"res://scenes/level_2.tscn\")\n    print(get_tree().current_scene.name)",
              "answerLine": 4,
              "fix": "    # delete this line; read the name in level_2's _ready(), or do the change and the await in an autoload",
              "explain": "change_scene_to_file() removes the current scene from the tree immediately, so get_tree() on it returns null, and the new scene is only added at the end of the frame. Code after the change should not touch the tree from the old scene. Awaiting scene_changed here would fail in the same way, because that also needs get_tree(); it only works from a node that stays in the tree, such as an autoload."
            },
            {
              "type": "single",
              "prompt": "You add `game.gd` as an autoload named Game. Where does Godot place it, and when?",
              "options": [
                "As a child of the current scene, each time a scene loads",
                "Under the root, before the main scene, once at startup",
                "Inside every scene that refers to Game, as a hidden child node",
                "Nowhere until a script first calls Game"
              ],
              "answer": 1,
              "feedback": [
                "Then it would be destroyed with each scene; autoloads persist precisely because they are not inside the current scene.",
                "Correct. Autoloads are added under the root before any other scene and stay there across scene changes.",
                "There is a single instance under the root, shared by all scenes.",
                "Autoloads are created at startup, not lazily on first use."
              ],
              "explain": "The official guide states that autoloaded nodes are added to the root viewport before the scene, and the loaded scene is always the last child of root."
            },
            {
              "type": "scenario",
              "scenario": "Players pause the game, choose Quit to title, and the title screen appears but the buttons do not respond and its animated background is frozen.",
              "prompt": "What is the most likely cause?",
              "options": [
                "The title scene's process_mode is set to Always",
                "The tree is still paused because the pause menu did not unpause before changing scene",
                "change_scene_to_file() skips _ready() on the new scene when it is called from a paused menu",
                "Autoloads block input while a scene loads"
              ],
              "answer": 1,
              "feedback": [
                "Always would make the title process even while paused; it would not freeze it.",
                "Correct. SceneTree.paused is a property of the tree, not of the scene, so it stays true after a scene change.",
                "_ready() runs normally on the new scene.",
                "Autoloads do not block input."
              ],
              "explain": "Pausing applies to the whole SceneTree and is not reset by changing scenes. Set get_tree().paused = false before the change."
            }
          ],
          "takeaways": [
            "change_scene_to_file()/to_packed() remove the old scene now and add the new one at the end of the frame.",
            "Autoloads live under the root from startup and survive scene changes; keep them small.",
            "Pass data through autoload state, by configuring a scene before adding it, or through save files."
          ],
          "body": "A real game is several scenes: a title screen, levels, a results screen. Moving between them raises three practical questions. How do you swap the current scene? What survives the swap? And how does information, such as which level to load or how long the run took, travel from one scene to the next? Godot answers with `SceneTree.change_scene_to_file()` and its siblings, and with **autoload** singletons. You need a Godot project with at least two scenes to try this lesson, since this page cannot change scenes.\n\n## Changing the current scene\n\nThe SceneTree has one **current scene**, the child of the root that your main scene started as. To replace it:\n\n```gdscript\n# From a file path: loads, instantiates and swaps.\nget_tree().change_scene_to_file(\"res://scenes/level_2.tscn\")\n\n# From a PackedScene you already loaded, for example with preload.\nconst RESULTS := preload(\"res://scenes/results.tscn\")\nget_tree().change_scene_to_packed(RESULTS)\n```\n\nBoth return an `Error` code: `OK` on success, or an error if the scene could not be loaded or instantiated. Check it while developing, because a typo in a path otherwise just leaves you on the same screen.\n\nThe class reference documents the order. First, the new scene is loaded and instantiated. Next, still during your call, the current scene is removed from the tree: from that moment, `get_tree()` called on the outgoing scene returns `null`, and `current_scene` is `null` too. At the end of the frame, the old scene is freed and the new one is added. If you need to talk to the new scene, make the change from an autoload and `await get_tree().scene_changed` there. A script in the outgoing scene cannot do this, because its `get_tree()` is already `null`.\n\nThe practical rule: **make the scene change the last thing your function does**. Code after it is running inside a scene that is no longer in the tree.\n\n`change_scene_to_packed()` with a preloaded scene avoids a loading hitch at the moment of the swap, because the file was loaded when the script was. For small 2D projects either is fine; for larger levels, preloading or background loading matters more.\n\n## Autoloads: nodes that never leave\n\nAn **autoload** is a script or scene that Godot instantiates at startup and places under the root, before the main scene. It stays there across every scene change. Add one in **Project > Project Settings > Globals > Autoload**: choose the file, give it a name such as `Game`, and keep **Enable** ticked. Every script can then refer to it by that name:\n\n```gdscript\n# game.gd, registered as the autoload \"Game\"\nextends Node\n\nsignal level_completed(index: int, seconds: float)\n\nconst LEVELS: Array[String] = [\n    \"res://scenes/level_1.tscn\",\n    \"res://scenes/level_2.tscn\",\n    \"res://scenes/level_3.tscn\",\n]\n\nvar current_level := 0\nvar run_seconds := 0.0\nvar level_times: Array[float] = []\n\nfunc start_run() -> void:\n    current_level = 0\n    run_seconds = 0.0\n    level_times.clear()\n    get_tree().change_scene_to_file(LEVELS[0])\n\nfunc finish_level(seconds: float) -> void:\n    level_times.append(seconds)\n    run_seconds += seconds\n    level_completed.emit(current_level, seconds)\n    current_level += 1\n    if current_level < LEVELS.size():\n        get_tree().change_scene_to_file(LEVELS[current_level])\n    else:\n        get_tree().change_scene_to_file(\"res://scenes/results.tscn\")\n```\n\nThe title screen calls `Game.start_run()`. Each level calls `Game.finish_level.call_deferred(time)` when the player enters the open exit. `call_deferred()` matters because the exit is an `Area2D`: its `body_entered` signal arrives during a physics callback, when bodies must not be removed from the tree. The results screen reads `Game.level_times` in its `_ready()`. No scene needs to know about any other scene's nodes.\n\nIn `project.godot` this registration looks like `Game=\"*res://scripts/game.gd\"`. The `*` means the autoload is enabled as a global name. The editor may write the path as a `uid://` code instead of `res://`; both point to the same file.\n\n## Ways to pass data between scenes\n\n| Approach | How | Good for |\n|---|---|---|\n| Autoload state | Write to `Game.something` before changing scene; read it in the new scene's `_ready()` | Run-wide data: current level, score, settings |\n| Configure before adding | `instantiate()` the scene, set its properties, then `change_scene_to_node(node)` | One-off parameters, such as which level data to use |\n| Save files | Write to `user://` and read it back | Data that must survive quitting (Module 5) |\n\nThe second approach is handy when a scene needs input before its `_ready()` runs:\n\n```gdscript\nvar level := preload(\"res://scenes/level.tscn\").instantiate()\nlevel.data = preload(\"res://data/caves.tres\")\nget_tree().change_scene_to_node(level)\n```\n\nProperties set before the node enters the tree are already in place when its `_ready()` runs.\n\n:::example Worked example: a fade between levels\nA fade hides the swap and gives players a moment to breathe. Put it in its own autoload scene, `Transition`, made of a `CanvasLayer` (layer 10, so it draws above everything) with a full-screen black `ColorRect` whose alpha starts at 0 and whose `mouse_filter` is set to Ignore so it never blocks clicks:\n\n```gdscript\n# transition.gd, autoload \"Transition\" (a scene: CanvasLayer > ColorRect named Fade)\nextends CanvasLayer\n\n@onready var fade: ColorRect = $Fade\n\nfunc change_to(path: String, reduced_motion: bool = false) -> void:\n    if reduced_motion:\n        get_tree().change_scene_to_file(path)\n        return\n    var out := create_tween()\n    out.tween_property(fade, \"color:a\", 1.0, 0.25)\n    await out.finished\n    get_tree().change_scene_to_file(path)\n    await get_tree().scene_changed\n    var back := create_tween()\n    back.tween_property(fade, \"color:a\", 0.0, 0.25)\n```\n\nBecause `Transition` is an autoload, it survives the scene change, so it can fade back in on the new scene. The tween is created on the autoload, not on the outgoing level, so it is not destroyed with the level. The property path `\"color:a\"` tweens only the alpha component of the colour. With reduced motion requested, it simply swaps.\n:::\n\n## Autoloads: use, do not abuse\n\nAutoloads are convenient, which makes them easy to overuse. Good candidates are things that are genuinely global and long-lived: game progress, settings, audio management, an event bus, a scene transition. Poor candidates are things that belong to one scene, such as \"the current enemy list\", which then go stale when the scene changes. Every autoload is also a hidden dependency: a scene that reads `Game.current_level` cannot be tested alone unless `Game` exists, so keep the autoload's interface small and documented.\n\n## Build it\n\nMake a title, two short levels and a results scene. Register `Game` and shorten `LEVELS` to your two files. Check that:\n\n- Start leads through both levels to the results\n- the results screen shows two times\n- the Debugger's Errors tab stays empty.\n\n## Common mistakes\n\n- **Running code after change_scene_to_file().** The old scene is already out of the tree; `get_tree()` there returns `null`. Make the change the last step, or move follow-up work to the new scene or an autoload.\n- **Changing scene directly inside body_entered.** Godot reports an error, because the swap removes collision objects during a physics callback. Use `call_deferred()`. In the same way, switch a collision shape off with `set_deferred(\"disabled\", true)`.\n- **Changing scene while paused.** `get_tree().paused` stays true across the change, so the new level starts frozen. Unpause first.\n- **Starting tweens on the outgoing scene.** They are freed with it. Run transitions from an autoload.\n- **Ignoring the returned Error.** A mistyped path fails quietly. Check the return value, at least in debug builds.\n- **Putting scene-specific state in an autoload.** It survives the scene and becomes stale. Keep per-scene state in the scene."
        }
      ],
      "assessment": {
        "passMark": 0.7,
        "questions": [
          {
            "type": "order",
            "prompt": "Order what happens after a level calls `get_tree().change_scene_to_file(\"res://scenes/level_2.tscn\")` successfully.",
            "items": [
              "level_2.tscn is loaded into a PackedScene and instantiated",
              "The current scene is removed from the tree immediately",
              "At the end of the frame, the old scene is freed",
              "The new scene is added to the tree and its _ready() callbacks run",
              "SceneTree emits scene_changed"
            ],
            "explain": "The class reference describes the order: the new scene is created, the old one leaves the tree straight away, and at the end of the frame the old one is freed and the new one added. Awaiting scene_changed in an autoload is the reliable way to reach the new scene."
          },
          {
            "type": "scenario",
            "scenario": "A HUD needs to show the player's health. Currently the player's script contains `get_node(\"/root/Level/HUD/Hearts\").update(health)`. Moving the HUD into a CanvasLayer broke it.",
            "prompt": "Which redesign follows Godot's usual guidance?",
            "options": [
              "Store the HUD path in an exported NodePath on the player and call it directly",
              "The player emits health_changed; the level connects it to the HUD",
              "Make the HUD an autoload so the absolute path never changes",
              "Have the HUD read the player's health every frame in its own _process()"
            ],
            "answer": 1,
            "feedback": [
              "That is more flexible than a hard-coded path, but the player still depends on the HUD existing.",
              "Correct. The player announces changes; the scene that owns both wires them together.",
              "Turning scene-specific UI into a global singleton trades one coupling problem for another.",
              "Polling works but wastes work every frame and still couples the HUD to the player."
            ],
            "explain": "Call down, signal up: the player emits a signal, and the owner of both nodes connects it. Neither node needs to know where the other lives."
          },
          {
            "type": "code",
            "prompt": "Complete the declaration of a custom signal that passes the new score as an int.",
            "language": "text",
            "code": "____ score_changed(new_score: int)",
            "accept": [
              "signal"
            ],
            "explain": "Custom signals are declared with the signal keyword, optionally with typed parameters, and emitted with score_changed.emit(value)."
          },
          {
            "type": "single",
            "prompt": "Which line in `project.godot` registers `res://scripts/game.gd` as an enabled autoload named Game?",
            "options": [
              "Game=\"*res://scripts/game.gd\"",
              "autoload/Game=\"res://scripts/game.gd\"",
              "Game=load(\"res://scripts/game.gd\")",
              "[autoload Game path=\"res://scripts/game.gd\"]"
            ],
            "answer": 0,
            "feedback": [
              "Correct. Under the [autoload] section, the name maps to the path, and the leading * marks it as enabled.",
              "Autoloads live in their own [autoload] section with the name as the key.",
              "project.godot stores data, not GDScript calls.",
              "That bracket syntax belongs to scene files (.tscn), not to project.godot."
            ],
            "explain": "Autoloads are stored under [autoload] as Name=\"*path\". The path can be a res:// path, or a uid:// code that the 4.8 editor writes for the same file. You normally add them through Project Settings > Globals > Autoload."
          },
          {
            "type": "debug",
            "prompt": "Every wisp should take damage separately, but hitting one damages all wisps that share the same stats file. Click the line responsible.",
            "language": "text",
            "code": "@export var stats: WispStats\n\nfunc _ready() -> void:\n    $Body.color = stats.colour\n\nfunc take_hit() -> void:\n    stats.max_health -= 1\n    if stats.max_health <= 0:\n        queue_free()",
            "answerLine": 7,
            "fix": "    health -= 1  # with var health initialised from stats.max_health in _ready()",
            "explain": "stats is a shared Resource. Changing its max_health changes it for every wisp using the same file. Track runtime health on the node instead."
          },
          {
            "type": "multi",
            "prompt": "Which of these are good uses of an autoload? Select all that apply.",
            "options": [
              "Whether the exit gate in the current level is open",
              "A scene transition overlay that must survive scene changes",
              "The list of enemies alive in the current level",
              "The current level index and run timer for a three-level run",
              "Each enemy's current health, stored globally and keyed by the enemy's node name"
            ],
            "answers": [
              1,
              3
            ],
            "feedback": [
              "The gate belongs to one level. In an autoload, its state would still say open when the next level loads.",
              "Correct. A transition that fades out one scene and in the next has to live outside both.",
              "That belongs to the level; in an autoload it would go stale when the level is replaced.",
              "Correct. Run-wide data must outlive each level scene.",
              "Per-instance state belongs on the instance. A global table keyed by node names breaks when names repeat or nodes are freed."
            ],
            "explain": "Autoloads suit global, long-lived state and services. Scene-specific state belongs in the scene."
          }
        ]
      }
    },
    {
      "id": "ui-saving-and-levels",
      "title": "Interfaces, saving and levels",
      "summary": "Build HUDs and menus that work with keyboard and gamepad, save settings and progress to user://, and build levels with TileMapLayer.",
      "lessons": [
        {
          "id": "control-nodes-hud-and-menus",
          "title": "Control nodes, HUDs and pause menus",
          "objectives": [
            "Lay out interfaces with anchors, containers and size flags",
            "Style an interface with a Theme and support keyboard and gamepad focus",
            "Build a pause menu that works with SceneTree.paused and process_mode"
          ],
          "keyTerms": [
            {
              "term": "Anchor",
              "definition": "A fraction of the parent's size that a Control edge is attached to."
            },
            {
              "term": "Container",
              "definition": "A Control that positions and sizes its children automatically."
            },
            {
              "term": "CanvasLayer",
              "definition": "A node that draws its children on a separate layer, unaffected by the 2D camera."
            },
            {
              "term": "process_mode",
              "definition": "Node property deciding whether the node processes while the tree is paused."
            }
          ],
          "exercise": {
            "type": "classify",
            "title": "Who keeps running during pause?",
            "prompt": "The game is paused with get_tree().paused = true. Decide the process_mode each node should have.",
            "categories": [
              "Inherit (pauses with the game)",
              "When Paused",
              "Always"
            ],
            "items": [
              {
                "text": "The player character",
                "category": "Inherit (pauses with the game)"
              },
              {
                "text": "A patrolling enemy",
                "category": "Inherit (pauses with the game)"
              },
              {
                "text": "The level timer that counts the run time",
                "category": "Inherit (pauses with the game)"
              },
              {
                "text": "A 'Paused' overlay that only animates while the game is paused",
                "category": "When Paused"
              },
              {
                "text": "The pause menu node that listens for the pause key both to pause and to unpause",
                "category": "Always"
              },
              {
                "text": "A music manager autoload whose music should keep playing on the menu",
                "category": "Always"
              }
            ],
            "explain": "Gameplay should stop when paused, so it keeps the default Inherit. An overlay that only matters while paused uses When Paused. Anything that must work in both states, such as the node that toggles pause or global audio, uses Always."
          },
          "check": [
            {
              "type": "scenario",
              "scenario": "Leo's pause menu is a CanvasLayer added to each level, with all settings at their defaults. Pressing Escape pauses the game and shows the menu, but the Resume button does not respond and Escape no longer does anything.",
              "prompt": "What should he change?",
              "options": [
                "Set the menu's process_mode to Always (or When Paused)",
                "Call grab_focus() on the Resume button in _ready() so it receives keys",
                "Move the menu's code into _process instead of _unhandled_input",
                "Make the pause menu an autoload"
              ],
              "answer": 0,
              "feedback": [
                "Correct. With Inherit, the menu pauses with everything else, so it never receives input to unpause.",
                "Focus helps keyboard navigation, but a paused node still ignores input.",
                "_process stops too when the node is paused.",
                "Autoloads also default to Inherit and would pause in the same way."
              ],
              "explain": "Paused nodes stop receiving process and input callbacks. A pause menu needs When Paused or Always to keep working."
            },
            {
              "type": "single",
              "prompt": "A Label inside an HBoxContainer ignores the anchor values you type into its Inspector. Why?",
              "options": [
                "Labels cannot use anchors; only Buttons can",
                "Inside a container, the container sets each child's position and size; use size flags instead",
                "Anchors only apply after the scene is saved and reloaded",
                "The HUD must be a child of a Camera2D for anchors to work"
              ],
              "answer": 1,
              "feedback": [
                "All Controls have anchors; the container is what overrides them.",
                "Correct. Containers own their children's layout. Size flags (Fill, Expand, Shrink) tell the container how to treat each child.",
                "Anchors take effect immediately in the editor.",
                "HUDs belong on a CanvasLayer, and anchors do not depend on cameras."
              ],
              "explain": "A container arranges its children itself. Adjust the child's size flags or the container's settings, not the child's anchors."
            },
            {
              "type": "code",
              "prompt": "Complete the line so the Resume button receives keyboard and gamepad focus once the menu has finished setting up.",
              "language": "text",
              "code": "%ResumeButton.grab_focus.____()",
              "accept": [
                "call_deferred"
              ],
              "explain": "Calling grab_focus through call_deferred() runs it at the end of the frame, after the UI has been laid out. The official GUI navigation guide uses this pattern."
            }
          ],
          "takeaways": [
            "Use containers and size flags for layout; anchors position top-level Controls.",
            "Put HUDs on a CanvasLayer, style with a Theme, and give a control focus when each menu opens.",
            "Pause with get_tree().paused; give pause menus When Paused or Always, and unpause before leaving."
          ],
          "body": "Godot builds user interfaces from **Control** nodes, the same node-and-scene system as gameplay, with layout tools on top. This lesson covers how Controls are positioned, how containers do most of the layout for you, how a Theme styles everything at once, how keyboard and gamepad focus works, and how to build a HUD and a pause menu that behaves correctly when the game is paused. What a good HUD shows and how menus should flow is design territory, covered in [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Lay the interface out in the Godot editor, then run it there to test focus and pausing.\n\n## Controls, anchors and containers\n\nEvery Control has a rectangle defined by **anchors** and **offsets**. Anchors are fractions of the parent's size (0 is the left or top edge, 1 the right or bottom), and offsets are pixel distances from those anchor points. The toolbar's **anchor presets** set common combinations: Full Rect stretches a Control over its parent, Top Right pins it to a corner, Center keeps it centred as the window resizes. From code, `set_anchors_preset(Control.PRESET_FULL_RECT)` does the same.\n\nPlacing every widget by hand is fragile, so most UIs are built from **containers**, which position their children automatically:\n\n| Container | Arranges children |\n|---|---|\n| `VBoxContainer` / `HBoxContainer` | In a column / a row |\n| `MarginContainer` | With padding around a single child |\n| `CenterContainer` | Centred, at their minimum size |\n| `GridContainer` | In a grid with a set number of columns |\n| `PanelContainer` | Inside a styled background panel |\n\nChildren of a container are sized by their **size flags**: Fill, Expand, or Shrink Center, horizontally and vertically. A label set to Expand in an `HBoxContainer` takes the spare width; a button set to Shrink Center stays compact. When something will not resize as expected, check its parent: inside a container, the container decides the child's position and size, so editing the child's anchors has no effect.\n\n## HUDs live on a CanvasLayer\n\nThe HUD should stay fixed on screen while the camera moves. Put it under a **CanvasLayer** node, which draws its children in screen space, independent of any `Camera2D`:\n\n```text\nHUD (CanvasLayer)            <- hud.gd\n└── Margin (MarginContainer, Full Rect, 16 px margins)\n    └── Row (HBoxContainer)\n        ├── BeaconLabel (Label)\n        ├── Spacer (Control, Expand)\n        └── TimeLabel (Label)\n```\n\n```gdscript\nextends CanvasLayer\n\n@onready var beacon_label: Label = %BeaconLabel\n@onready var time_label: Label = %TimeLabel\n\nfunc show_progress(lit: int, total: int) -> void:\n    beacon_label.text = \"Beacons %d/%d\" % [lit, total]\n\nfunc show_time(seconds: float) -> void:\n    time_label.text = \"%.1f s\" % seconds\n```\n\nThe HUD only has methods to *display* things. The level calls them, or connects signals to them. The HUD never reads game state on its own.\n\n## Themes\n\nA **Theme** resource holds fonts, font sizes, colours, styleboxes and constants for every Control type. Assign it to the `theme` property of a root Control (or set a project-wide theme in Project Settings) and every descendant uses it. Change the theme once and the whole UI follows, which is far better than overriding colours on fifty labels.\n\nIndividual nodes can still use **theme overrides** in the Inspector (for example `theme_override_font_sizes/font_size`), but treat them as exceptions. `Theme.default_font_size` sets the base size for all text that does not specify its own, which is the hook for a \"text size\" accessibility option in Module 6.\n\n## Focus: keyboard and gamepad navigation\n\nA menu that only works with a mouse excludes keyboard and gamepad players. Godot's GUI navigation uses the built-in `ui_up`, `ui_down`, `ui_left`, `ui_right` and `ui_accept` actions, which are already bound to arrow keys, Enter and gamepad inputs. Three things make it work:\n\n1. **Something must have focus.** Call `grab_focus()` on the first button when a menu opens. The official guide uses `grab_focus.call_deferred()` so it runs after the UI has finished setting up.\n2. **Focusable controls.** Buttons default to accepting focus (`focus_mode` set to All). Plain labels do not, which is correct.\n3. **Sensible neighbours.** Godot guesses the next control in each direction from layout. Containers usually make the guesses right; if not, set `focus_neighbor_top`, `focus_neighbor_bottom` and so on explicitly.\n\nMake sure the focused control is visibly different. If the theme's focus style is too subtle, players lose track of where they are.\n\n## Pausing and process_mode\n\nSetting `get_tree().paused = true` stops physics and, depending on each node's `process_mode`, stops its `_process`, `_physics_process` and input callbacks. Signals still work while paused, so a connected function can still run. The modes are:\n\n| process_mode | Runs when the game is... |\n|---|---|\n| Inherit (default) | Whatever the nearest non-Inherit ancestor does; if there is none, it pauses with the tree |\n| Pausable | Running only |\n| When Paused | Paused only |\n| Always | Both |\n| Disabled | Never |\n\nSo the level and everything in it stops by default, which is what you want. One exception is `get_tree().create_timer()`, which ignores the pause unless you pass `false` as its second argument. The pause menu must keep working while paused, so set its `process_mode` to **When Paused** or **Always**.\n\n:::example Worked example: a pause menu that cannot get stuck\n```text\nPauseMenu (CanvasLayer)  process_mode = Always, hidden at start\n└── Center (CenterContainer, Full Rect)\n    └── Panel (PanelContainer)\n        └── Buttons (VBoxContainer)\n            ├── ResumeButton\n            ├── RestartButton\n            └── QuitButton\n```\n\n```gdscript\nextends CanvasLayer\n\nfunc _ready() -> void:\n    visible = false\n    %ResumeButton.pressed.connect(toggle)\n    %RestartButton.pressed.connect(_on_restart)\n    %QuitButton.pressed.connect(_on_quit)\n\nfunc _unhandled_input(event: InputEvent) -> void:\n    if event.is_action_pressed(\"pause\"):\n        toggle()\n        get_viewport().set_input_as_handled()\n\nfunc toggle() -> void:\n    var paused := not get_tree().paused\n    get_tree().paused = paused\n    visible = paused\n    if paused:\n        %ResumeButton.grab_focus.call_deferred()\n\nfunc _on_restart() -> void:\n    get_tree().paused = false\n    get_tree().reload_current_scene()\n\nfunc _on_quit() -> void:\n    get_tree().paused = false\n    get_tree().change_scene_to_file(\"res://scenes/title.tscn\")\n```\n\nThe menu uses **Always** rather than When Paused because the same node must also hear the pause key while the game is running. Every exit path unpauses first, so the next scene does not start frozen. Focus goes to Resume each time the menu opens, so a gamepad player can resume with one button press.\n:::\n\nThe title screen's own Quit button needs one more call: `get_tree().quit()` closes the game.\n\n## Build it\n\nAdd the pause menu to a level with a moving character, then use it without the mouse. Check that:\n\n- pausing in mid-jump freezes the character, and Resume has focus\n- the pause key also resumes\n- Restart starts a level that is not frozen.\n\n## Common mistakes\n\n- **Pause menu on Inherit.** It freezes with everything else, and the game can never be unpaused. Use When Paused or Always.\n- **Fighting a container.** Inside a container, anchors and position are ignored. Use size flags and the container's own settings.\n- **No initial focus.** Without `grab_focus()`, keyboard and gamepad players cannot reach any button.\n- **HUD under the camera.** A HUD that is a child of the level scrolls away with the world. Put it on a CanvasLayer.\n- **Styling node by node.** Dozens of overrides drift out of sync. Put shared styling in a Theme."
        },
        {
          "id": "saving-settings-and-progress",
          "title": "Saving settings and progress",
          "objectives": [
            "Save and load settings with ConfigFile, using defaults for missing keys",
            "Save and load progress as JSON with FileAccess, handling missing and corrupt files",
            "Explain user:// locations and JSON's limitations for game data"
          ],
          "keyTerms": [
            {
              "term": "ConfigFile",
              "definition": "Helper class for INI-style files of sections and keys; stores Godot types directly."
            },
            {
              "term": "FileAccess",
              "definition": "Class for opening, reading and writing files; open() returns null on failure."
            },
            {
              "term": "JSON.stringify()",
              "definition": "Converts a Variant to JSON text; sorts dictionary keys by default."
            },
            {
              "term": "JSON.parse_string()",
              "definition": "Parses JSON text and returns the value, or null if the text is invalid."
            }
          ],
          "exercise": {
            "type": "predict",
            "title": "Predict the JSON round trip",
            "language": "gdscript",
            "code": "extends Node\n\nfunc _ready() -> void:\n    var data := {\"name\": \"caves\", \"done\": true}\n    print(JSON.stringify(data))\n    var broken = JSON.parse_string(\"{\\\"name\\\": \")\n    print(broken == null)\n    var saved: Dictionary = JSON.parse_string(\"{\\\"name\\\": \\\"meadow\\\"}\")\n    print(saved.get(\"best\", \"none\"))",
            "prompt": "What do the three print() calls output? (Ignore any parse error the engine logs to the console.) Write one line per print.",
            "accept": [
              "{\"done\":true,\"name\":\"caves\"}\ntrue\nnone",
              "{\"done\":true,\"name\":\"caves\"}, true, none"
            ],
            "explain": "JSON.stringify() sorts keys alphabetically by default and, with no indent argument, writes compact text, so \"done\" comes before \"name\". parse_string() returns null for invalid JSON, so the comparison prints true. The saved dictionary has no \"best\" key, so get() returns the default \"none\"."
          },
          "check": [
            {
              "type": "debug",
              "prompt": "This save function crashes on some players' machines with an error about calling a method on a null value. Click the line where the crash happens.",
              "language": "text",
              "code": "func save_progress(data: Dictionary) -> void:\n    var file := FileAccess.open(\"user://progress.json\", FileAccess.WRITE)\n    file.store_string(JSON.stringify(data))",
              "answerLine": 3,
              "fix": "    if file == null:\n        push_error(error_string(FileAccess.get_open_error()))\n        return\n    file.store_string(JSON.stringify(data))",
              "explain": "FileAccess.open() returns null when the file cannot be opened (for example, no permission or no space). Check for null, report get_open_error(), and return before using the file."
            },
            {
              "type": "single",
              "prompt": "You save `{\"meadow\": 41}` as JSON and load it back with JSON.parse_string(). What type is the loaded value for \"meadow\"?",
              "options": [
                "int",
                "float",
                "String",
                "It depends on the platform"
              ],
              "answer": 1,
              "feedback": [
                "JSON has a single number type, and Godot's parser reads numbers as floats.",
                "Correct. Convert with int() if your code needs an integer.",
                "Numbers are not quoted in JSON, so they are not parsed as strings.",
                "The behaviour is the same on every platform."
              ],
              "explain": "The JSON specification has only one number type, so Godot treats numbers as floats when converting. Convert explicitly when an int matters."
            },
            {
              "type": "multi",
              "prompt": "Which practices make a settings loader robust? Select all that apply.",
              "options": [
                "Save settings every frame so nothing is ever lost",
                "Treat a failed cfg.load() on first launch as normal and keep defaults",
                "Check that a loaded value has the expected type before using it",
                "Pass a default as the third argument of ConfigFile.get_value()",
                "Store the file under user:// rather than res://"
              ],
              "answers": [
                1,
                2,
                3,
                4
              ],
              "feedback": [
                "Saving every frame wastes work and risks half-written files; save when something changes.",
                "Correct. There is no file before the first save, so failure to load is expected then.",
                "Correct. A file edited by hand can hold text where the game expects a number, and that would stop the script with an error.",
                "Correct. Missing keys, for example after an update adds a setting, fall back cleanly.",
                "Correct. user:// is writable in exported games; res:// is not."
              ],
              "explain": "Defaults for every key, type checks, graceful first-launch handling, saving on change and writing to user:// keep settings reliable."
            }
          ],
          "takeaways": [
            "Write saves and settings to user://; on the Web it lives in browser storage.",
            "ConfigFile suits settings and Godot types; JSON suits portable progress data but turns numbers into floats.",
            "Check FileAccess.open() for null, parse defensively, and save when data changes, not every frame."
          ],
          "body": "Players expect a game to remember things: their volume and control settings, which levels they have finished, their best times. Godot gives you two convenient formats, **ConfigFile** for settings-style data and **JSON** for structured progress, plus `FileAccess` for reading and writing files. Everything a game writes goes under `user://`. Run the save code in Godot, then open the user data folder on your computer to see the files it wrote.\n\n## Where user:// is\n\n`user://` is a per-user folder that Godot chooses for each platform and guarantees to be writable, even in an exported game. By default on desktop it is `app_userdata/[project name]` inside Godot's data folder, for example `%APPDATA%\\Godot\\app_userdata\\Beacon Run` on Windows or `~/.local/share/godot/app_userdata/Beacon Run` on Linux; the Data paths page of the manual lists every platform. Open that folder to inspect your save files while testing. In a Web export, `user://` is stored in the browser's IndexedDB, which only persists if the player allows site data (cookies) for the page.\n\nNever write to `res://` at run time. It is your project in the editor, but it is packed and read-only in an exported game.\n\n## Settings with ConfigFile\n\n`ConfigFile` reads and writes an INI-style text file of sections and keys. It is ideal for settings because every value has a default, and the format is easy to read when you debug:\n\n```gdscript\nconst SETTINGS_PATH := \"user://settings.cfg\"\n\nvar master_volume := 0.8\nvar screen_shake := true\n\nfunc save_settings() -> void:\n    var cfg := ConfigFile.new()\n    cfg.set_value(\"audio\", \"master_volume\", master_volume)\n    cfg.set_value(\"accessibility\", \"screen_shake\", screen_shake)\n    var err := cfg.save(SETTINGS_PATH)\n    if err != OK:\n        push_warning(\"Could not save settings: %s\" % error_string(err))\n\nfunc load_settings() -> void:\n    var cfg := ConfigFile.new()\n    if cfg.load(SETTINGS_PATH) != OK:\n        return  # first launch or unreadable file: keep the defaults\n    var volume = cfg.get_value(\"audio\", \"master_volume\", master_volume)\n    if volume is float:\n        master_volume = clampf(volume, 0.0, 1.0)\n    var shake = cfg.get_value(\"accessibility\", \"screen_shake\", screen_shake)\n    if shake is bool:\n        screen_shake = shake\n```\n\nThe saved file is plain text along these lines:\n\n```text\n[audio]\nmaster_volume=0.8\n[accessibility]\nscreen_shake=true\n```\n\nNotice the third argument of `get_value()`: the default to use if the key is missing. That one habit makes old save files keep working after you add new settings in an update. The `is` checks skip a value of the wrong type, which would otherwise stop the script with an error. ConfigFile stores Godot types such as `Vector2` and `Color` directly, which JSON cannot.\n\n## Applying the volume and saving key bindings\n\nA loaded number changes nothing until you apply it. Audio bus 0 is **Master**, and every `AudioStreamPlayer` ends up there, so one call sets the volume of the whole game:\n\n```gdscript\nfunc apply_volume() -> void:\n    AudioServer.set_bus_volume_linear(0, master_volume)  # 0.0 silent, 1.0 full\n```\n\nCall it after `load_settings()` and whenever the volume slider moves. A new `HSlider` runs from 0 to 100 in steps of 1, but this volume runs from 0.0 to 1.0. Without a new range, a slider at 50 would ask for 50 times full volume, which is dangerously loud. Set the range and step first, then the saved value, and connect the signal last. With the settings code in an autoload named `Settings`, the settings scene does this:\n\n```gdscript\nfunc _ready() -> void:\n    %Volume.min_value = 0.0\n    %Volume.max_value = 1.0\n    %Volume.step = 0.05\n    %Volume.value = Settings.master_volume\n    %Volume.value_changed.connect(_on_volume_changed)\n\nfunc _on_volume_changed(value: float) -> void:\n    Settings.master_volume = value\n    Settings.apply_volume()\n    Settings.save_settings()\n```\n\nTo hear the change, add an `AudioStreamPlayer` with any short sound.\n\nFor key bindings, remember only the actions the player changed, and store each physical keycode as an `int`:\n\n```gdscript\nconst ACTIONS: Array[StringName] = [&\"move_left\", &\"move_right\", &\"jump\", &\"pause\"]\n\nvar key_bindings := {}  # action -> physical keycode\n\nfunc bind_key(action: StringName, code: int) -> void:\n    var key := InputEventKey.new()\n    key.physical_keycode = code as Key\n    rebind_keyboard(action, key)  # from Module 2\n    key_bindings[action] = code\n```\n\nAdd this loop to `save_settings()`, before `cfg.save()`:\n\n```gdscript\n    for action in key_bindings:\n        cfg.set_value(\"keys\", String(action), key_bindings[action])\n```\n\nAdd this one at the end of `load_settings()`:\n\n```gdscript\n    for action in ACTIONS:\n        var code = cfg.get_value(\"keys\", String(action), 0)\n        if code is int and code > 0:\n            bind_key(action, code)\n```\n\nThe rebind button now calls `Settings.bind_key(action, event.physical_keycode)` and then `Settings.save_settings()`. A reset calls `InputMap.load_from_project_settings()`, clears `key_bindings` and saves.\n\n## Progress with FileAccess and JSON\n\nFor progress (best times per level, unlocked levels), a dictionary saved as JSON is a good fit. `FileAccess.open()` returns `null` if the file cannot be opened, so always check:\n\n```gdscript\nconst SAVE_PATH := \"user://progress.json\"\n\nfunc save_progress(best_times: Dictionary) -> void:\n    var file := FileAccess.open(SAVE_PATH, FileAccess.WRITE)\n    if file == null:\n        push_error(\"Save failed: %s\" % error_string(FileAccess.get_open_error()))\n        return\n    file.store_string(JSON.stringify(best_times, \"\\t\"))\n\nfunc load_progress() -> Dictionary:\n    if not FileAccess.file_exists(SAVE_PATH):\n        return {}\n    var file := FileAccess.open(SAVE_PATH, FileAccess.READ)\n    if file == null:\n        return {}\n    var parsed = JSON.parse_string(file.get_as_text())\n    if parsed is Dictionary:\n        return parsed\n    push_warning(\"Progress file was unreadable; starting fresh.\")\n    return {}\n```\n\n`JSON.stringify()` sorts dictionary keys alphabetically by default and, with an indent string, writes readable multi-line text. `JSON.parse_string()` returns `null` when the text is not valid JSON; if you need the error line and message, use a `JSON` instance and its `parse()` method instead. The file closes automatically when the `FileAccess` object is freed at the end of the function.\n\nTwo JSON quirks bite games in particular:\n\n- **Numbers come back as floats.** The JSON format has only one number type, so a best time saved as the int `41` is loaded as the float `41.0`. Convert with `int()` where it matters, and compare floats with care.\n- **Only basic types survive.** Dictionaries, arrays, strings, numbers, booleans and null. A `Vector2` or `Color` must be split into numbers (or saved with ConfigFile instead).\n\n:::example Worked example: saving best times safely\nAn invented three-level game records the best time per level. The save code lives in an autoload so every scene can use it:\n\n```gdscript\n# In the Game autoload\nvar best_times: Dictionary = {}\n\nfunc _ready() -> void:\n    best_times = load_progress()\n\nfunc record_time(level_id: String, seconds: float) -> bool:\n    var saved = best_times.get(level_id, INF)\n    var previous: float = saved if saved is float else INF\n    if seconds < previous:\n        best_times[level_id] = snappedf(seconds, 0.01)\n        save_progress(best_times)\n        return true\n    return false\n```\n\n`best_times.get(level_id, INF)` treats a missing level as \"infinitely slow\", so the first finish always counts as a record. The function saves only when a record is set, rather than every frame, and it returns whether a record happened so the results screen can celebrate. If the file is not valid JSON, `load_progress()` logs a warning and returns an empty dictionary, so the game starts fresh. If the JSON is valid but a time has the wrong type, the `is float` check ignores that one value.\n:::\n\n## When to save\n\nSave at meaningful moments: when a setting changes, when a level is completed, when the player returns to the menu. Saving every frame wastes work and risks a half-written file if the game is closed mid-write. For larger games, write to a temporary file and then rename it over the real one, so a crash never leaves a broken save; for small settings and score files, the simple approach above is enough.\n\n## Build it\n\nAdd a volume slider and a rebind button to a settings scene. Check that:\n\n- the slider opens at the saved volume, and moving it never goes past full volume\n- after you change both and run the game again, both come back\n- after you replace the contents of `settings.cfg` with random text, the game starts with its defaults.\n\n## Common mistakes\n\n- **Writing under res://.** It appears to work in the editor and fails in exported builds. Use `user://`.\n- **Not checking for null.** `FileAccess.open()` returns `null` on failure; calling methods on it crashes.\n- **Trusting the file.** Saved data can be missing, old or edited by hand. Use defaults with `get_value()` and `get()`, and check types after parsing.\n- **Expecting ints back from JSON.** All numbers load as floats. Convert explicitly.\n- **Forgetting the Web.** On the Web, saves live in browser storage, which players can clear. Tell them if progress matters."
        },
        {
          "id": "tilemaplayer-level-design",
          "title": "Building levels with TileMapLayer",
          "objectives": [
            "Set up a TileSet with a physics layer and paint collision onto tiles",
            "Use terrains and multiple TileMapLayer nodes to build a level",
            "Read and write tiles from code with local_to_map, set_cell and get_cell_source_id"
          ],
          "keyTerms": [
            {
              "term": "TileSet",
              "definition": "Resource that defines tile size, tile sources and per-tile data such as collision."
            },
            {
              "term": "Atlas source",
              "definition": "A TileSet source made by cutting a texture into a grid of tiles."
            },
            {
              "term": "Terrain",
              "definition": "TileSet feature that picks matching edge and corner tiles automatically from peering bits."
            },
            {
              "term": "Cell",
              "definition": "One grid position in a TileMapLayer, addressed by a Vector2i."
            }
          ],
          "exercise": {
            "type": "reflect",
            "title": "Design a teaching room",
            "prompt": "Sketch a small room (about 16 × 8 tiles) as rows of text, using # for ground, P for the start, B for a beacon, H for a hazard and . for empty space. The room should teach one idea, such as \"jump over a hazard\", without any text. Then list which TileMapLayer nodes you would use, which of them need a physics layer, and how you would check the collision while testing.",
            "guidance": "A strong answer:\n\n- Shows a readable grid with a clear first challenge that is safe to fail (for example, a hazard in a shallow pit with ground on both sides) before a harder repetition.\n- Places the beacon so the player can see the goal before reaching it.\n- Separates layers, for example Background (no collision), Ground (physics layer on the world collision layer) and Hazards (detected by an area or on a hazard layer).\n- Mentions painting collision polygons in the TileSet editor and verifying them with Debug > Visible Collision Shapes.\n- Links the layout choice to a design idea such as introducing a mechanic in safety, then testing it, as taught in the game design course."
          },
          "check": [
            {
              "type": "single",
              "prompt": "You open an older project that uses a `TileMap` node with three internal layers. What does the Godot 4.8 class reference recommend?",
              "options": [
                "Keep TileMap; it is the 4.8 node for multi-layer maps",
                "Use multiple TileMapLayer nodes; the TileMap panel has a tool to extract its layers",
                "Convert the map into a single Sprite2D image",
                "Replace it with a GridMap node"
              ],
              "answer": 1,
              "feedback": [
                "TileMap is marked deprecated in 4.8.",
                "Correct. The class reference says to use TileMapLayer nodes and describes the extract tool in the TileMap bottom panel.",
                "A flat image loses per-tile collision and editing.",
                "GridMap is Godot's 3D grid node, not a 2D tile map."
              ],
              "explain": "TileMap is deprecated. Each layer becomes its own TileMapLayer node, and the editor can extract existing layers for you."
            },
            {
              "type": "debug",
              "prompt": "This function should report whether there is a ground tile under a world position, but it returns the wrong answer whenever the Ground layer is moved away from the origin. Click the buggy line.",
              "language": "text",
              "code": "@onready var ground: TileMapLayer = $Ground\n\nfunc is_solid_at(world_pos: Vector2) -> bool:\n    var cell := ground.local_to_map(world_pos)\n    return ground.get_cell_source_id(cell) != -1",
              "answerLine": 4,
              "fix": "    var cell := ground.local_to_map(ground.to_local(world_pos))",
              "explain": "local_to_map() expects a position in the layer's local space. Convert the global position with ground.to_local() first, or the result is offset by the layer's own position."
            },
            {
              "type": "fill",
              "prompt": "Fill the blank: `ground.get_cell_source_id(cell)` returns ____ when the cell is empty.",
              "accept": [
                "-1"
              ],
              "explain": "A source ID of -1 means no tile is painted in that cell."
            }
          ],
          "takeaways": [
            "Use TileMapLayer (TileMap is deprecated); one node per layer of the level.",
            "Tiles only collide after you add a physics layer to the TileSet and paint collision polygons.",
            "Convert between global, local and cell coordinates with to_local(), local_to_map() and map_to_local()."
          ],
          "body": "Most 2D levels are grids: floors, walls, platforms and decoration snapped to tiles. Godot paints them with **TileMapLayer** nodes that draw tiles from a **TileSet**. If you follow older tutorials you will see a node called `TileMap` with internal layers; that node is **deprecated**. Godot 4.3 moved tile map layers into individual `TileMapLayer` nodes, and the 4.8 class reference marks `TileMap` as deprecated, with an editor tool to extract its layers into `TileMapLayer` nodes. Use `TileMapLayer` for all new work. You paint the tiles in the Godot editor, so open a project. If you have no tile sheet, this lesson shows how to make one tile in code.\n\nHow to pace a level, teach a mechanic through layout and gate progress is design, owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson covers the engine side and shows how to turn a paper layout into a playable grid.\n\n## TileSet: the palette\n\nA `TileSet` resource describes the tiles available to paint:\n\n- **Tile size**, such as 32 × 32 pixels, shared by every tile in the set.\n- **Sources**, usually atlas sources: a texture cut into a grid of tiles. You add one by dragging a tilesheet into the TileSet panel.\n- **Layers of tile data** that every tile can fill in: physics layers (collision shapes), navigation layers, occlusion, custom data, and terrain sets.\n\nCreate a `TileMapLayer` node, create a new TileSet in its `tile_set` property, and the **TileSet** and **TileMap** bottom panels appear. The TileSet panel edits the palette; the TileMap panel paints with it.\n\nNo tile sheet? Draw one plain 32 × 32 PNG in any image editor, or build a solid tile in code and assign the result to `tile_set`:\n\n```gdscript\nfunc make_tile_set() -> TileSet:\n    var tiles := TileSet.new()\n    tiles.tile_size = Vector2i(32, 32)\n    tiles.add_physics_layer()  # collision layer 1 by default\n\n    var image := Image.create_empty(32, 32, false, Image.FORMAT_RGBA8)\n    image.fill(Color(0.3, 0.35, 0.45))\n    var source := TileSetAtlasSource.new()\n    source.texture = ImageTexture.create_from_image(image)\n    source.texture_region_size = Vector2i(32, 32)\n    source.create_tile(Vector2i.ZERO)\n    tiles.add_source(source, 0)\n\n    var data := source.get_tile_data(Vector2i.ZERO, 0)\n    data.add_collision_polygon(0)\n    data.set_collision_polygon_points(0, 0, PackedVector2Array([\n        Vector2(-16, -16), Vector2(16, -16), Vector2(16, 16), Vector2(-16, 16),\n    ]))\n    return tiles\n```\n\nThe last block does in code what the next section does in the editor.\n\n## Collision on tiles\n\nTiles do not collide by default. In the TileSet resource's Inspector, add a **Physics Layer**, and give it the collision layer and mask you planned (for example layer 1, \"world\"). Then, in the TileSet panel's paint mode, choose that physics layer and draw a collision polygon on each solid tile, or paint a full-square polygon onto many tiles at once. The TileMapLayer then acts as a static body: a `CharacterBody2D` stands on it, a `RayCast2D` hits it, and an `Area2D` reports it in `body_entered`.\n\nCheck the result with **Debug > Visible Collision Shapes**; missing tile collision is one of the most common level bugs.\n\n## Terrains: automatic edges\n\nPainting every corner and edge tile by hand is slow. **Terrains** let Godot pick the right tile for you. In the TileSet, create a **terrain set** (for example \"Match Corners and Sides\"), add a terrain such as \"Ground\", then mark each tile's **peering bits**: which neighbouring sides and corners connect to more ground. When you paint with the terrain tool, Godot chooses the tile whose bits match its neighbours, so edges, corners and inner corners appear automatically. From code, `set_cells_terrain_connect(cells, terrain_set, terrain)` does the same for a list of cells.\n\n## Several layers, one level\n\nBecause each layer is its own node, a level usually stacks a few:\n\n```text\nLevel (Node2D)\n├── Background (TileMapLayer)   decoration, no collision\n├── Ground (TileMapLayer)       solid tiles with a physics layer\n├── Hazards (TileMapLayer)      spikes; collision on a hazard layer\n└── Foreground (TileMapLayer)   drawn over the player, no collision\n```\n\nTree order decides drawing order (later siblings draw on top), and each layer can have its own `z_index`, `modulate` and `collision_enabled` setting. Different layers can even use different TileSets.\n\n## Reading and writing tiles from code\n\n```gdscript\n@onready var ground: TileMapLayer = $Ground\n\nfunc is_solid_at(world_pos: Vector2) -> bool:\n    var cell := ground.local_to_map(ground.to_local(world_pos))\n    return ground.get_cell_source_id(cell) != -1\n\nfunc break_tile(world_pos: Vector2) -> void:\n    var cell := ground.local_to_map(ground.to_local(world_pos))\n    ground.erase_cell(cell)\n```\n\n`local_to_map()` converts a position in the layer's local space to cell coordinates (`Vector2i`), and `map_to_local()` goes the other way, returning the centre of a cell. `get_cell_source_id()` returns -1 for an empty cell. `set_cell(coords, source_id, atlas_coords)` places a tile, and `get_used_cells()` lists every painted cell.\n\nTiles can also carry **custom data**: add a custom data layer named `damage` (an int) to the TileSet, set it on spike tiles, and read it with `get_cell_tile_data(cell).get_custom_data(\"damage\")`.\n\n:::example Worked example: a level from text\nPainting in the editor is the usual workflow, but building a level from text is useful for prototypes and procedural content, and it keeps layouts readable in version control. Here is an invented 12 × 5 room, where `#` is ground, `P` the player start, `B` a beacon and `.` empty space:\n\n```text\n............\n.....B......\n..####..##..\nP.........B.\n############\n```\n\n```gdscript\nextends Node2D\n\nconst ROWS: Array[String] = [\n    \"............\",\n    \".....B......\",\n    \"..####..##..\",\n    \"P.........B.\",\n    \"############\",\n]\nconst BEACON := preload(\"res://scenes/beacon.tscn\")\n\n@onready var ground: TileMapLayer = $Ground\n\nfunc _ready() -> void:\n    for y in ROWS.size():\n        for x in ROWS[y].length():\n            var cell := Vector2i(x, y)\n            match ROWS[y][x]:\n                \"#\":\n                    ground.set_cell(cell, 0, Vector2i(0, 0))\n                \"P\":\n                    $Player.position = ground.map_to_local(cell)\n                \"B\":\n                    var beacon := BEACON.instantiate()\n                    beacon.position = ground.map_to_local(cell)\n                    add_child(beacon)\n```\n\nSource ID 0 is the TileSet's first atlas source, and atlas coordinates `(0, 0)` its top-left tile. Because the TileSet's physics layer gives that tile a collision polygon, the generated ground is solid immediately. Reading the layout as a designer: the player starts low on the left, the first beacon is visible but up on a ledge, which teaches jumping before anything can hurt you, and the second beacon is reachable along the floor as a reward for exploring right.\n:::\n\n## Build it\n\nBuild the 12 × 5 room above, with your own player and beacon scenes. Check that:\n\n- the player stands on the ground and on the ledges\n- Visible Collision Shapes covers every `#` and no empty cell\n- moving one `B` in `ROWS` moves that beacon.\n\n## Common mistakes\n\n- **Using the deprecated TileMap node.** Use one `TileMapLayer` per layer.\n- **Forgetting the physics layer.** Painted tiles with no collision polygon let the player fall through. Add a physics layer and paint shapes, then check with Visible Collision Shapes.\n- **Mixing up coordinate spaces.** Global positions, layer-local positions and cell coordinates differ. Convert with `to_local()`, `local_to_map()` and `map_to_local()`.\n- **Hand-placing every edge tile.** Set up a terrain once and paint with it.\n- **One giant layer.** Decoration, solid ground and hazards on separate layers are easier to edit, and each can have its own collision settings."
        }
      ],
      "assessment": {
        "passMark": 0.7,
        "questions": [
          {
            "type": "scenario",
            "scenario": "Testers of a Web build report that their best times vanish when they come back the next day, although the desktop build keeps them. The game saves to user://progress.json.",
            "prompt": "What is the most likely explanation?",
            "options": [
              "Web builds cannot write files at all, so the save code fails silently every time it runs",
              "user:// is kept in browser IndexedDB, which is lost if site data is cleared",
              "JSON is not supported in Web exports",
              "The game must save to res:// on the Web"
            ],
            "answer": 1,
            "feedback": [
              "Web builds can write to user://; persistence depends on browser storage.",
              "Correct. The official Web export guide notes that players must allow cookies (IndexedDB) for user:// to persist.",
              "JSON works the same in Web exports.",
              "res:// is read-only in every export."
            ],
            "explain": "Web exports store user:// in IndexedDB. Browser privacy settings or clearing site data remove it."
          },
          {
            "type": "order",
            "prompt": "Order the steps to give a tile collision so the player can stand on it.",
            "items": [
              "Create a TileSet on the TileMapLayer and add an atlas source",
              "Add a physics layer to the TileSet and set its collision layer and mask",
              "In the TileSet panel's paint mode, draw a collision polygon on the solid tiles",
              "Paint those tiles into the TileMapLayer",
              "Run with Debug > Visible Collision Shapes to confirm the shapes"
            ],
            "explain": "Tiles only collide once the TileSet has a physics layer and each solid tile has a polygon on it. Visible Collision Shapes confirms the result in the running game."
          },
          {
            "type": "code",
            "prompt": "Complete the line so the game is paused.",
            "language": "text",
            "code": "get_tree().____ = true",
            "accept": [
              "paused"
            ],
            "explain": "SceneTree.paused stops physics and pauses nodes according to their process_mode."
          },
          {
            "type": "single",
            "prompt": "Which format would you choose for a settings file that stores a window position as a Vector2i and a highlight colour as a Color, with minimal conversion code?",
            "options": [
              "JSON with FileAccess",
              "ConfigFile",
              "A .tscn scene file",
              "Plain text written line by line"
            ],
            "answer": 1,
            "feedback": [
              "JSON only stores basic types, so Vector2i and Color would need converting to numbers and back.",
              "Correct. ConfigFile stores Godot types directly in its sections and keys.",
              "Scene files describe node trees, not settings.",
              "Possible, but you would write your own parser for every type."
            ],
            "explain": "ConfigFile serialises Godot Variants such as Vector2i and Color, and get_value() takes defaults, which makes it the natural fit for settings."
          },
          {
            "type": "multi",
            "prompt": "A main menu must be fully usable with a gamepad. Which steps help? Select all that apply.",
            "options": [
              "Call grab_focus() (deferred) on the first button when the menu opens",
              "Keep the built-in ui_* actions bound to gamepad inputs",
              "Give the focused button a clearly visible focus style in the Theme",
              "Set every button's focus_mode to None so the mouse is not confused",
              "Rely on mouse hover to highlight buttons, since gamepads move the pointer"
            ],
            "answers": [
              0,
              1,
              2
            ],
            "feedback": [
              "Correct. Without an initial focus there is nothing for the gamepad to move from.",
              "Correct. GUI navigation is driven by ui_up, ui_down, ui_accept and friends.",
              "Correct. Players must be able to see which control is focused.",
              "focus_mode None makes buttons unreachable by keyboard and gamepad.",
              "Gamepads do not move the mouse pointer in Godot; menus need keyboard and gamepad focus."
            ],
            "explain": "Gamepad navigation needs a focused control, the ui_* actions and a visible focus indicator."
          },
          {
            "type": "debug",
            "prompt": "This loader should restore the master volume, defaulting to 0.8 if the key is missing, but after a game update added the key, older settings files crash on load. Click the buggy line.",
            "language": "text",
            "code": "func load_settings() -> void:\n    var cfg := ConfigFile.new()\n    if cfg.load(\"user://settings.cfg\") != OK:\n        return\n    master_volume = cfg.get_value(\"audio\", \"master_volume\")",
            "answerLine": 5,
            "fix": "    master_volume = cfg.get_value(\"audio\", \"master_volume\", 0.8)",
            "explain": "Without a default, get_value() reports an error for a missing key and returns null, which cannot be assigned to a typed float. Always pass a default."
          }
        ]
      }
    },
    {
      "id": "polish-debug-and-ship",
      "title": "Accessibility, debugging and shipping",
      "summary": "Add accessibility options, find bugs and slow code with Godot's debugger, profiler and monitors, and export builds for desktop and the Web.",
      "lessons": [
        {
          "id": "accessibility-in-godot",
          "title": "Accessibility options in Godot",
          "objectives": [
            "Implement remapping, scalable text, screen-shake and reduced-motion options driven by one settings autoload",
            "Design cues that do not depend on colour alone",
            "Describe accurately what screen-reader support Godot 4.8 provides and on which platforms"
          ],
          "keyTerms": [
            {
              "term": "AccessKit",
              "definition": "The library Godot uses to expose its interface to screen readers and other assistive apps."
            },
            {
              "term": "accessibility_name",
              "definition": "Control property: the name a screen reader announces for the control."
            },
            {
              "term": "Reduced motion",
              "definition": "An option that removes or shortens non-essential movement such as shake, bounces and fades."
            },
            {
              "term": "Colour-independent cue",
              "definition": "Information conveyed by shape, text, sound or pattern in addition to colour."
            }
          ],
          "exercise": {
            "type": "classify",
            "title": "Does the cue survive without colour?",
            "prompt": "Decide whether each cue still works for a player who cannot tell the colours apart.",
            "categories": [
              "Works without colour",
              "Relies on colour alone"
            ],
            "items": [
              {
                "text": "A lit beacon shows a flame shape and the word LIT; an unlit one is an empty ring",
                "category": "Works without colour"
              },
              {
                "text": "The HUD shows \"Beacons 2/3\"",
                "category": "Works without colour"
              },
              {
                "text": "Spike tiles have a jagged outline and play a warning sound when you are near",
                "category": "Works without colour"
              },
              {
                "text": "Safe platforms are green and crumbling ones are red, otherwise identical",
                "category": "Relies on colour alone"
              },
              {
                "text": "The selected menu button turns from grey to blue, with no outline or size change",
                "category": "Relies on colour alone"
              },
              {
                "text": "An enemy flashes red before attacking, with no pose change or sound",
                "category": "Relies on colour alone"
              }
            ],
            "explain": "Shape, text, outline, pose and sound all carry meaning without colour. Colour is a fine extra cue, but whenever it is the only difference between two important states, some players cannot see the difference."
          },
          "check": [
            {
              "type": "single",
              "prompt": "Which statement about screen readers in Godot 4.8 matches the official documentation?",
              "options": [
                "Godot has no screen-reader support; you must write your own text-to-speech layer",
                "It uses AccessKit, starts when a screen reader is detected, and is listed for desktop",
                "Every Godot game is fully screen-reader accessible on all platforms without extra work",
                "Screen-reader support only works in Web exports, through the browser's own accessibility tree"
              ],
              "answer": 1,
              "feedback": [
                "Godot 4.8 integrates with screen readers through AccessKit; text-to-speech is a separate feature.",
                "Correct. The manual describes AccessKit integration controlled by accessibility/general/accessibility_support, and the display server lists the feature for Windows, macOS and Linux.",
                "The manual says good usability takes significant work: names, descriptions and a logical focus order.",
                "The class reference lists the screen-reader feature for desktop platforms, not the Web."
              ],
              "explain": "State only what is documented and tested: AccessKit-based support on desktop platforms, which still needs accessibility names and good focus order."
            },
            {
              "type": "debug",
              "prompt": "Players who turned screen shake off still see the camera shake when hit. Click the line that ignores the setting.",
              "language": "text",
              "code": "func on_player_hit() -> void:\n    health -= 1\n    $HUD.show_health(health)\n    $Camera2D.add_shake(6.0)\n    $Camera2D/AnimationPlayer.play(\"jolt\")",
              "answerLine": 5,
              "fix": "    if Settings.screen_shake: $Camera2D/AnimationPlayer.play(\"jolt\")",
              "explain": "add_shake() checks the setting internally, but the extra AnimationPlayer jolt bypasses it. Every source of camera motion must go through the setting, or the option is broken."
            },
            {
              "type": "code",
              "prompt": "Complete the line so every Control using the shared theme draws its default text at the size the player chose.",
              "language": "text",
              "code": "ui_theme.____ = text_size",
              "accept": [
                "default_font_size"
              ],
              "explain": "Theme.default_font_size sets the base size for text in every Control that uses the theme and does not override its own size."
            }
          ],
          "takeaways": [
            "Drive every accessibility option from one settings autoload, saved to user:// and applied everywhere.",
            "Pair colour with shape, text or sound, and route all camera motion through the shake and motion settings.",
            "Godot 4.8 supports screen readers through AccessKit on desktop; name your controls and test with real screen readers."
          ],
          "body": "Accessibility options decide whether some players can play your game at all. Many of the most valuable options are cheap in Godot because the engine already has the building blocks: the Input Map for remapping, Themes for text size, and a single place to route camera shake and motion. This lesson implements a practical set of options and states exactly what Godot 4.8 offers for screen readers, so you do not over-promise. Build and test the options in your own Godot project, with the screen reader and settings of your own system.\n\nWhy these options matter, how to prioritise them and how to design difficulty and readability are owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). This lesson is the Godot implementation.\n\n## A settings autoload as the single source of truth\n\nEvery option below follows the same pattern: a value in an autoload, saved with `ConfigFile` (Module 5), and read by any node that needs it. One source of truth means a setting changed in the pause menu takes effect everywhere at once:\n\n```gdscript\n# settings.gd, autoload \"Settings\"\nextends Node\n\nsignal changed\n\nvar text_size: int = 20\nvar screen_shake: bool = true\nvar reduced_motion: bool = false\nvar high_contrast: bool = false\n\nvar ui_theme := Theme.new()\n\nfunc _ready() -> void:\n    load_settings()\n    apply()\n\nfunc apply() -> void:\n    ui_theme.default_font_size = text_size\n    changed.emit()\n```\n\nKeep `save_settings()` and `load_settings()` from Module 5 in this script. For each new value, add a `cfg.set_value()` line to the first and a `cfg.get_value()` line with a default to the second, such as `text_size = cfg.get_value(\"accessibility\", \"text_size\", text_size)`. Without them the option is forgotten when the game closes.\n\nUI roots set `theme = Settings.ui_theme` in their `_ready()`. Gameplay nodes connect to `Settings.changed` or read the values when they need them.\n\n## Remappable controls\n\nModule 2 showed the mechanics: `InputMap.action_erase_event()` and `action_add_event()` at run time, `load_from_project_settings()` to reset. For accessibility, a few extra details matter:\n\n- Let players remap **every** gameplay action, including pause and menu actions, not just movement.\n- Show the current binding in words, not only as an icon. Use `DisplayServer.keyboard_get_label_from_physical()`, as in Module 2, so the name matches the player's own keyboard.\n- Detect conflicts: if the new key is already bound to another action, tell the player rather than silently creating a double binding.\n- Save the bindings and re-apply them at startup, before the first scene reads input.\n\n## Scalable text\n\nBecause every Control inherits its theme, changing `Theme.default_font_size` on the shared theme resizes all text that does not override its own size. Offer a slider or a few steps (for example 16, 20, 24 and 28), and test the largest size: labels in fixed-width containers will clip or overlap if the layout assumed small text. Containers with Expand size flags and `autowrap_mode` on long labels handle larger text far better than hand-placed Controls.\n\nFor a game whose whole canvas should scale, the window's `content_scale_factor` scales every 2D element, but it scales the game world too. Text size is usually the more useful option.\n\n## Do not rely on colour alone\n\nA lit beacon that differs from an unlit one only by turning from grey to green is invisible to many colour-blind players. Pair every colour change with at least one other cue: shape, icon, pattern, motion, sound or text.\n\n```gdscript\nfunc set_lit(lit: bool) -> void:\n    $Flame.visible = lit              # shape appears\n    $Ring.color = Color(1.0, 0.8, 0.3) if lit else Color(0.4, 0.4, 0.45)\n    $StateLabel.text = \"LIT\" if lit else \"\"\n```\n\nIn the HUD, \"Beacons 2/3\" is already colour-independent. For hazards, a distinct silhouette (spikes, a jagged outline) works better than \"the red tiles hurt\".\n\n## Reduced motion and screen shake\n\nScreen shake, flashing and large camera moves can cause discomfort. Put every source of motion behind a setting, and make the game logic independent of it:\n\n```gdscript\n# On the Camera2D\nvar _shake := 0.0\n\nfunc add_shake(amount: float) -> void:\n    if not Settings.screen_shake:\n        return\n    _shake = minf(_shake + amount, 12.0)\n\nfunc _process(delta: float) -> void:\n    if _shake > 0.0:\n        offset = Vector2(randf_range(-_shake, _shake), randf_range(-_shake, _shake))\n        _shake = move_toward(_shake, 0.0, 30.0 * delta)\n    else:\n        offset = Vector2.ZERO\n```\n\n`reduced_motion` can go further: skip scene-transition fades, replace scaling and bouncing tweens with instant changes, and stop decorative looping animations. Module 3's beacon already did this: the colour and the `lit` signal always happen; only the flare and the looping glow are skipped.\n\n## Screen readers in Godot 4.8\n\nGodot 4.8 integrates with screen readers through the **AccessKit** library. The official documentation states that:\n\n- Screen reader support switches on automatically when a screen reader is detected, controlled by the project setting `accessibility/general/accessibility_support` (default Auto; it can also be forced on for testing with accessibility debugging tools).\n- Controls expose `accessibility_name` and `accessibility_description`. The manual asks you to define these labels and to make sure the UI is read in a logical order.\n- The display server lists screen-reader support for **Windows, macOS and Linux**. The class reference does not list it for other platforms, so do not promise screen-reader support in Web or mobile builds without testing.\n- The manual warns that good screen-reader usability takes significant work: logical focus order, names for every control, and testing with real screen readers such as NVDA (Windows), VoiceOver (macOS) and Orca (Linux).\n\nScreen-reader support mainly helps menus and text. Making moment-to-moment gameplay accessible to blind players is a design problem (audio cues, alternative modes) beyond what engine support provides. Separately, `DisplayServer.tts_speak()` offers text-to-speech you control yourself, for example to read dialogue aloud.\n\n:::example Worked example: an accessibility menu row\nThe settings screen for an invented game adds three rows: a text size slider, a screen-shake toggle and a reduced-motion toggle. Each control writes to the autoload, re-applies and saves:\n\n```gdscript\nfunc _ready() -> void:\n    %TextSize.min_value = 16\n    %TextSize.max_value = 28\n    %TextSize.step = 4\n    %TextSize.value = Settings.text_size\n    %TextSize.value_changed.connect(_on_text_size_changed)\n    %Shake.button_pressed = Settings.screen_shake\n    %Shake.toggled.connect(_on_shake_toggled)\n    %Shake.accessibility_description = \"Shakes the camera when you are hit\"\n\nfunc _on_text_size_changed(value: float) -> void:\n    Settings.text_size = int(value)\n    Settings.apply()\n    Settings.save_settings()\n\nfunc _on_shake_toggled(on: bool) -> void:\n    Settings.screen_shake = on\n    Settings.save_settings()\n```\n\n`%TextSize` is an `HSlider`. Its range is set before its value, because a new slider goes from 0 to 100 and no menu fits text that large. When you load the size from disk, clamp it to the same 16 to 28.\n\nEach handler changes one setting, re-applies it if needed and saves, so the choice survives a restart. The toggles are `CheckButton` nodes, so they are focusable and work with the keyboard and gamepad, and their on/off state is shown by the switch graphic, not by colour alone. Setting `accessibility_description` gives screen-reader users the same context sighted players get from the label.\n:::\n\n## Build it\n\nAdd the three settings rows to a menu. Check that:\n\n- at the largest text size, nothing is cut off or overlaps\n- with shake off, `add_shake(6.0)` leaves the camera still\n- you can change every row with the keyboard, and the choices survive a restart.\n\n## Common mistakes\n\n- **Options that only half work.** If shake is disabled but a hit still jolts the camera through an AnimationPlayer track, the option is broken. Route all motion through the setting.\n- **Colour as the only signal.** Add shape, text or sound to every important colour cue.\n- **Testing only at the default text size.** Check the largest size on every screen.\n- **Over-promising screen readers.** Describe what you tested, on which platforms.\n- **Settings that do not persist.** Players should not have to re-enable an accessibility option every session."
        },
        {
          "id": "debugging-and-performance",
          "title": "Debugging and performance tools",
          "objectives": [
            "Use print_debug, push_warning, push_error, assert and breakpoints appropriately",
            "Inspect a running game with the Remote scene tree and Visible Collision Shapes",
            "Find slow code with the Profiler and Monitors, and apply pooling and on-screen notifiers"
          ],
          "keyTerms": [
            {
              "term": "Breakpoint",
              "definition": "A marked line where the running game pauses so you can inspect variables."
            },
            {
              "term": "Remote scene tree",
              "definition": "The Scene dock's live view of the running game's nodes."
            },
            {
              "term": "Performance singleton",
              "definition": "Provides engine statistics such as FPS and node counts to scripts."
            },
            {
              "term": "Object pool",
              "definition": "A set of objects created once and reused instead of created and freed repeatedly."
            }
          ],
          "exercise": {
            "type": "match",
            "title": "Which tool answers the question?",
            "prompt": "Match each debugging question to the Godot tool that answers it most directly.",
            "pairs": [
              [
                "Is the enemy's hitbox where I think it is?",
                "Debug > Visible Collision Shapes"
              ],
              [
                "What is the player's velocity right now, in the running game?",
                "Scene dock, Remote view, plus the Inspector"
              ],
              [
                "Which of my functions takes the most time each frame?",
                "Debugger > Profiler"
              ],
              [
                "Does the node count keep rising as I play?",
                "Debugger > Monitors"
              ],
              [
                "What were the local variables when this function went wrong?",
                "A breakpoint and the Stack Variables view"
              ]
            ],
            "explain": "Visual problems with shapes need the collision overlay. Live values need the Remote tree. Time per function needs the Profiler. Trends over time need the Monitors graphs. The exact state at one moment needs a breakpoint."
          },
          "check": [
            {
              "type": "debug",
              "prompt": "A tester reports that the exported release build never loads the first level, although it works when run from the editor. Click the cause.",
              "language": "text",
              "code": "func _ready() -> void:\n    assert(load_level(0), \"level 0 failed\")\n    $HUD.show_level_name(level_name)",
              "answerLine": 2,
              "fix": "    var ok := load_level(0)\n    assert(ok, \"level 0 failed\")",
              "explain": "assert() is only executed in debug builds and editor runs. In a release export the whole line is skipped, so load_level() never runs. Never put side effects inside assert()."
            },
            {
              "type": "single",
              "prompt": "You press F5, play for a while and open the Profiler tab, but it shows no data. What is the most likely reason?",
              "options": [
                "The profiler only works in exported builds",
                "The profiler does not start automatically; you must press Start",
                "The project uses GDScript, which the profiler does not support",
                "The Visible Collision Shapes option disables profiling"
              ],
              "answer": 1,
              "feedback": [
                "The profiler is an editor debugger tool for games run from the editor.",
                "Correct. The official guide notes profiling is not automatic; press Start (or enable Autostart).",
                "GDScript is supported; it is C# that the profiler does not currently support.",
                "Debug drawing options do not turn the profiler off."
              ],
              "explain": "Godot's profiler is off until you press Start in the Profiler tab, because profiling costs performance."
            },
            {
              "type": "multi",
              "prompt": "A level has 300 decorative fireflies, each with a _process() that animates it, and the game stutters. Which changes are sensible after the profiler confirms the fireflies are the cost? Select all that apply.",
              "options": [
                "Call set_process(false) on each new firefly before add_child() so it starts idle",
                "Move the firefly animation into _physics_process to make it cheaper",
                "Add a VisibleOnScreenEnabler2D so off-screen fireflies stop processing",
                "Raise the physics tick rate so each _process callback has less work to do",
                "Cache node lookups with @onready instead of calling get_node() every frame"
              ],
              "answers": [
                2,
                4
              ],
              "feedback": [
                "The call is undone: when a node becomes ready, Godot switches _process back on if the script defines it. Call it after add_child().",
                "_physics_process runs at a fixed rate but is not inherently cheaper, and visual animation belongs in _process.",
                "Correct. Only visible fireflies need to animate.",
                "The physics tick rate does not change how often _process runs; raising it adds physics work.",
                "Correct. Repeated lookups in hot code add up across 300 nodes."
              ],
              "explain": "Measure, then cut work: stop processing what is not visible, and remove repeated work from per-frame code. Switching off idle nodes helps too, but only once they are ready."
            }
          ],
          "takeaways": [
            "Use print_debug and push_warning/push_error for traceable messages; keep assert() free of side effects.",
            "Breakpoints, the Remote scene tree and Visible Collision Shapes show what is really happening.",
            "Profile before optimising; then cut per-frame work, disable off-screen nodes and pool only where churn shows up."
          ],
          "body": "Every game has bugs and slow spots. The difference between a frustrating evening and a quick fix is usually whether you guess or look. Godot's editor has a full debugger, a profiler and live monitors built in, and the running game can be inspected node by node. This lesson tours those tools and then covers the performance habits that matter most in small 2D games. All the tools shown here are in the Godot editor, so open a project and find each one as you read.\n\nThe method behind it, measuring before optimising, setting budgets, building debug overlays and bisecting a bug, is owned by [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming). Here you learn where the Godot tools are and what they tell you.\n\n## Messages: print, print_debug, warnings and errors\n\n| Call | Where it appears | Use it for |\n|---|---|---|\n| `print(a, b)` | Output panel | Quick values while exploring |\n| `print_debug(a)` | Output panel, plus the script, line and function when the debugger is on | Tracing which code path ran |\n| `push_warning(\"...\")` | Debugger > Errors tab (and the terminal), with a stack trace | Recoverable problems: a missing optional setting |\n| `push_error(\"...\")` | Debugger > Errors tab (and the terminal), with a stack trace | Real failures: a save file that could not be written |\n| `assert(cond, \"msg\")` | Stops at the line when running from the editor | Conditions that must never be false |\n\n`assert()` only runs in debug builds and when running from the editor. Exported release builds skip it entirely, so never put code with side effects inside it: `assert(load_level())` would not load the level in a release build.\n\n## Breakpoints and stepping\n\nClick in the gutter to the left of a line number in the script editor to set a breakpoint (a red dot), or write the `breakpoint` keyword on a line. When the running game reaches it, the game freezes and the **Debugger > Stack Trace** tab shows the call stack and the **Stack Variables** of the selected frame. The toolbar then offers:\n\n- **Step Into**: run the next line, entering any function it calls.\n- **Step Over**: run the next line without entering called functions.\n- **Continue**: resume until the next breakpoint.\n\nThe **Evaluator** tab lets you type expressions while paused at a breakpoint, which is quicker than adding prints and restarting.\n\n## Inspecting the live game\n\nWhile the game runs from the editor, the Scene dock shows two buttons: **Local** (the scene file you are editing) and **Remote** (the live SceneTree of the running game). In Remote, select any node to see and change its current properties in the Inspector. This answers questions such as \"did that enemy actually get freed?\" or \"what is the player's velocity right now?\".\n\nIn the **Debug** menu, **Visible Collision Shapes** draws every collision shape and ray in the running game, and **Visible Navigation** does the same for navigation meshes. Turn them on before you run.\n\n## Profiler and Monitors\n\nThe **Debugger > Profiler** tab measures how long each function takes per frame. It does not run automatically: press **Start**, play the slow part of the game, then **Stop** and read the list, sorted by time. Look for your own functions near the top. (The profiler does not currently support C# scripts; GDScript is fully covered.)\n\nThe **Monitors** tab graphs engine statistics over time: FPS, process and physics time, memory, object and node counts, draw calls and more. A node count that keeps climbing as you play usually means something is created and never freed.\n\nYou can read the same numbers in code with the `Performance` singleton, which is handy for an on-screen debug overlay. `get_monitor()` returns a float, so convert to `int` for whole-number display:\n\n```gdscript\nfunc _process(_delta: float) -> void:\n    $DebugLabel.text = \"FPS %d | nodes %d | orphans %d\" % [\n        int(Performance.get_monitor(Performance.TIME_FPS)),\n        int(Performance.get_monitor(Performance.OBJECT_NODE_COUNT)),\n        int(Performance.get_monitor(Performance.OBJECT_ORPHAN_NODE_COUNT)),\n    ]\n```\n\n`Performance.add_custom_monitor(\"game/sparks_active\", callable)` adds your own graph to the Monitors tab.\n\n## Performance habits for 2D games\n\nMost small 2D games are fast enough by default. When they are not, the cause is usually one of these, and the profiler will point at it:\n\n- **Work in _process that does not need to be there.** Cache node references with `@onready`, react to signals instead of polling, and turn processing off for idle nodes with `set_process(false)`.\n- **Things running off screen.** A `VisibleOnScreenNotifier2D` emits `screen_entered` and `screen_exited`; a `VisibleOnScreenEnabler2D` goes further and disables its target node (its parent by default) while off screen.\n- **Creating and freeing many short-lived nodes.** Instancing hundreds of sparks per second creates allocation churn. An **object pool** creates a fixed set once and reuses them.\n\n:::example Worked example: pooling ember sparks\nAn invented effect emits sparks every time the player lands. Instead of instancing and freeing each one, a pool creates 32 sparks up front and recycles them:\n\n```gdscript\n# spark_pool.gd\nextends Node2D\n\nconst SPARK := preload(\"res://scenes/spark.tscn\")\nconst POOL_SIZE := 32\n\nvar _free: Array[Node2D] = []\n\nfunc _ready() -> void:\n    for i in POOL_SIZE:\n        var spark: Node2D = SPARK.instantiate()\n        spark.visible = false\n        add_child(spark)\n        spark.set_process(false)  # after add_child: becoming ready switches _process on\n        _free.append(spark)\n\nfunc emit_at(pos: Vector2) -> void:\n    if _free.is_empty():\n        return  # pool exhausted: skip rather than allocate\n    var spark: Node2D = _free.pop_back()\n    spark.global_position = pos\n    spark.visible = true\n    spark.set_process(true)\n    spark.start(_on_spark_done.bind(spark))\n\nfunc _on_spark_done(spark: Node2D) -> void:\n    spark.visible = false\n    spark.set_process(false)\n    _free.append(spark)\n```\n\nEach spark's own script runs its short animation in `start(on_done)` and calls `on_done` at the end. To check the pool is worth it, watch the Monitors tab: with the pool, the node count stays flat while you play; without it, it rises and falls with every landing. Measure first, though. For a handful of sparks, plain `instantiate()` and `queue_free()` are simpler and perfectly fine.\n:::\n\n## Build it\n\nBuild the pool. Give the spark a `start(on_done)` that sets `modulate.a` back to 1.0, fades it out with a tween and then calls `on_done`, and print a line in its `_process()`. Check that:\n\n- nothing prints before the first `emit_at()`\n- the node count in Monitors stays flat while you emit sparks\n- the 40th spark looks the same as the first.\n\n## Common mistakes\n\n- **Side effects inside assert().** They disappear in release builds.\n- **Optimising by guessing.** Profile first; the slow part is rarely where you expect.\n- **Leaving debug output in hot paths.** Printing every frame floods the Output panel and itself costs time.\n- **Ignoring the Errors tab.** Warnings pushed with `push_warning()` and engine errors collect there with stack traces; read them before chasing a symptom.\n- **Pooling everything.** Pools add complexity. Use them where the Monitors or Profiler show allocation churn."
        },
        {
          "id": "exporting-and-next-steps",
          "title": "Exporting your game and planning the capstone",
          "objectives": [
            "Install export templates and create export presets for desktop and the Web",
            "Explain the main constraints of Godot 4 Web exports",
            "Map the 2D concepts from this course onto Godot's 3D nodes and plan the capstone"
          ],
          "keyTerms": [
            {
              "term": "Export preset",
              "definition": "Saved export settings for one target platform, stored in export_presets.cfg."
            },
            {
              "term": ".pck",
              "definition": "The packed project data file that accompanies an exported game."
            },
            {
              "term": "Cross-origin isolation",
              "definition": "Server headers a Web export with thread support requires."
            },
            {
              "term": "Node3D",
              "definition": "The base node for 3D objects, the 3D counterpart of Node2D."
            }
          ],
          "exercise": {
            "type": "order",
            "title": "From project to playable Web build",
            "prompt": "Order the steps to publish a first Web build of a 2D Godot project.",
            "items": [
              "Make sure the project uses the Compatibility renderer",
              "Install the 4.8 export templates from Editor > Manage Export Templates",
              "Add a Web preset in Project > Export and set its export path",
              "Export the project to a folder of HTML, JavaScript, WebAssembly and .pck files",
              "Serve the folder from a web server and test it in a browser, including saving"
            ],
            "explain": "The renderer must suit the Web before anything else. Templates are needed to export at all, and a preset holds the settings. The output must be served by a web server rather than opened as a file, and saving should be tested because user:// lives in browser storage."
          },
          "check": [
            {
              "type": "single",
              "prompt": "A team's Godot 4.8 game is written in C#. They want a browser demo. What does the official Web export guide say?",
              "options": [
                "C# works on the Web once thread support is enabled",
                "Godot 4 projects written in C# currently cannot be exported to the Web",
                "C# works on the Web only with the Forward+ renderer",
                "C# is converted to GDScript during Web export"
              ],
              "answer": 1,
              "feedback": [
                "Thread support affects performance and server headers, not C# support.",
                "Correct. The guide states that Godot 4 C# projects cannot currently be exported to the Web.",
                "Forward+ is not available on the Web at all.",
                "There is no automatic conversion between languages."
              ],
              "explain": "For a browser build of a Godot 4 game today, the game logic must be in GDScript (or the team must target desktop instead)."
            },
            {
              "type": "fill",
              "prompt": "Fill the blank: in Godot's 3D space, the ____ axis points up, so gravity pulls towards negative values on it.",
              "accept": [
                "y",
                "Y",
                "y axis",
                "y-axis"
              ],
              "explain": "In 3D, +y is up and the ground plane is x and z. In 2D, by contrast, +y points down the screen."
            },
            {
              "type": "scenario",
              "scenario": "A Web build works on the developer's machine when launched with one-click deploy. A tester downloads the exported files and double-clicks the .html file, and the game never loads.",
              "prompt": "What is the most likely cause?",
              "options": [
                "The tester's browser has JavaScript and WebAssembly disabled, so the engine cannot start",
                "The export must be served over HTTP by a web server rather than opened as a local file",
                "The tester needs to install Godot first",
                "The .pck file must be renamed to index.pck"
              ],
              "answer": 1,
              "feedback": [
                "Modern browsers run JavaScript and WebAssembly by default; the loading method is the issue.",
                "Correct. Web exports are a set of files meant to be served by a web server; one-click deploy starts one locally.",
                "Players do not need Godot installed to run an exported game.",
                "File names are set by the export and referenced from the HTML; renaming would break loading."
              ],
              "explain": "Godot's Web export generates files to be served from a web server. Opening the HTML directly from disk does not provide that."
            }
          ],
          "takeaways": [
            "Install matching export templates, create presets, and always test the exported build.",
            "Web exports need the Compatibility renderer, a web server, GDScript rather than C#, and care with audio and saves.",
            "3D Godot uses the same scenes, signals and scripts with Node3D, Vector3 and y-up; plan the capstone before building."
          ],
          "body": "A game that only runs inside the editor is not finished. Exporting turns your project into something other people can play: an executable for Windows, macOS or Linux, or a set of files a web server can host. This final lesson covers export templates and presets, the specific caveats of Web exports, a short look at 3D in Godot, and how to plan your capstone. Exporting happens in the Godot editor on your computer, and you test the result outside it.\n\n## Export templates\n\nAn export is your project data plus a prebuilt engine binary for the target platform, called an **export template**. Templates are a separate download from the editor. Open **Editor > Manage Export Templates...**, then either tick the platforms you need and choose **Install Selected Templates**, or install a downloaded template file. Templates are built for one engine version, so install the ones for 4.8-stable to match your editor.\n\n## Export presets\n\nOpen **Project > Export...** and press **Add...** to create a preset for each target, such as \"Windows Desktop\", \"Linux\", \"macOS\" and \"Web\". Each preset stores its settings in `export_presets.cfg` in the project folder. The defaults are usually enough to start; the dialog warns you about missing templates or platform tools and refuses to export until they are fixed.\n\nAt the bottom of the dialog:\n\n- **Export Project** builds a playable game for the selected preset. You choose a debug or release build; release builds skip `assert()` and debug-only checks.\n- **Export All** builds every preset that has an export path.\n- **Export PCK/ZIP** exports only the project data, without an engine executable. It is used for patches and mods, not for a first release.\n\nPresets can also filter which resources are included, which matters when a project contains test scenes or source art you do not want to ship.\n\nAlways test the exported build, not just the editor run. Exported games differ in ways that matter: `res://` becomes read-only, debug-only code is skipped, and file-name case can matter on some platforms even if it did not on your machine.\n\n## Web exports: what is different\n\nThe official Web export guide lists several constraints. The important ones for a 2D game:\n\n- **Renderer.** Godot 4 Web exports use WebGL 2.0, which needs the **Compatibility** renderer. Forward+ and Mobile do not run on the Web.\n- **Threads.** Since Godot 4.3, Web exports can run on a single thread, which avoids special server configuration. Enabling thread support requires the server to send cross-origin isolation headers.\n- **Hosting.** The export is an HTML file with JavaScript, WebAssembly and a `.pck` next to it, and it must be served by a web server, not opened as a local file. Browsers increasingly require a secure (HTTPS) connection for some features; localhost is usually exempt.\n- **C#.** Godot 4 projects written in C# cannot currently be exported to the Web. GDScript projects can.\n- **Saves.** `user://` is stored in the browser's IndexedDB and persists only if the player allows site data.\n- **Audio.** Browsers block sound until the player interacts with the page, so start music after a click or key press. Since Godot 4.3, Web exports play audio as samples by default, which does not support audio effects or procedural audio generation.\n\nFor testing, the editor's one-click deploy can run the Web export in your browser from a local server.\n\n## A glance at 3D\n\nEverything in this course carries over to 3D. The same nodes-and-scenes model, signals, autoloads, Input Map, Controls, saving and export all work identically. What changes is the vocabulary:\n\n| 2D | 3D |\n|---|---|\n| `Node2D`, `Vector2` | `Node3D`, `Vector3` |\n| `Sprite2D`, `Polygon2D` | `MeshInstance3D` with a mesh such as `BoxMesh` |\n| `Camera2D` | `Camera3D` |\n| (no lighting needed) | `DirectionalLight3D`, `OmniLight3D`, `WorldEnvironment` |\n| `CharacterBody2D` | `CharacterBody3D`, still `velocity` and `move_and_slide()` |\n| `Area2D`, `RayCast2D` | `Area3D`, `RayCast3D` |\n\n```gdscript\nextends CharacterBody3D\n\n@export var speed: float = 5.0   # metres per second\n\nfunc _physics_process(delta: float) -> void:\n    if not is_on_floor():\n        velocity += get_gravity() * delta\n    var input := Input.get_vector(\"move_left\", \"move_right\", \"move_up\", \"move_down\")\n    velocity.x = input.x * speed\n    velocity.z = input.y * speed\n    move_and_slide()\n```\n\nIn 3D, y points **up** (so gravity is negative y), units are conventionally metres, and the floor plane is x and z. The official \"Your first 3D game\" tutorial is a good next step once your 2D capstone is done.\n\n:::example Worked example: a capstone plan on one page\nBefore building the capstone, Beacon Run, write a one-page plan. An illustrative plan might read:\n\n1. **Scenes:** title, settings, level (one scene that builds three layouts from text), results; player, beacon, drifter, gate and HUD as instanced scenes; pause menu inside the level.\n2. **Autoloads:** `Game` (current level, run timer, best times, transitions) and settings handled through the same autoload to keep the project small.\n3. **Data flow:** beacons emit `lit`; the level counts them and opens the gate; the gate signals that the player has entered; the level tells `Game` it is done with a deferred call; `Game` changes scene; the results screen reads `Game`.\n4. **Saves:** `user://settings.cfg` (volume, shake, reduced motion, text size, key bindings) and `user://best_times.json`.\n5. **Accessibility:** remappable controls, text size, shake and reduced-motion toggles, lit beacons that change shape and show text, not just colour.\n6. **Test plan:** each test case in the capstone brief, run with Visible Collision Shapes on, then again in an exported build.\n\nThe plan is short, but it forces the decisions this course covered: what is a scene, what is global, which way signals flow, where data lives and how each option is honoured.\n:::\n\n## Where to go next\n\n- [Game Design and Gameplay Programming](#/course/game-design-gameplay-programming) deepens the theory you used here: game feel, level pacing, state machines, tuning data and playtesting.\n- [Unity Game Development with C#](#/course/unity-game-development-csharp) teaches the same skills in another major engine, which makes the engine-independent ideas stand out.\n- [Three.js and Interactive 3D Web Development](#/course/threejs-interactive-3d-web) is a route into 3D in the browser with JavaScript.\n\n## Build it\n\nExport a debug build of a project from this course for your own computer. On macOS, first fill in **Bundle Identifier** in the preset, for example `com.example.beaconrun`. Run the build outside the editor. Check that it starts, and that a value saved in `user://` is still there the second time you run it.\n\n## Common mistakes\n\n- **Templates for the wrong version.** An editor and its templates must match. Install them from the editor's template manager.\n- **Opening a Web export as a local file.** It must be served over HTTP; use one-click deploy or a local web server.\n- **Testing only in the editor.** Read-only `res://`, skipped asserts and case-sensitive paths only show up in exports.\n- **Shipping test content.** Use the preset's resource filters to leave out debug scenes and source art.\n- **Assuming 3D is a different engine.** It is the same Godot; carry your scene structure, signals and state habits across."
        }
      ],
      "assessment": {
        "passMark": 0.7,
        "questions": [
          {
            "type": "multi",
            "prompt": "Which of these are colour-independent ways to show that a beacon is lit? Select all that apply.",
            "options": [
              "The beacon's ring fills with a striped pattern",
              "The beacon's outline changes from grey to gold, nothing else changes",
              "The HUD counter increases from 1/3 to 2/3",
              "A short chime plays and the beacon shows the word LIT",
              "A flame shape appears inside the beacon's ring"
            ],
            "answers": [
              0,
              2,
              3,
              4
            ],
            "feedback": [
              "Correct. A pattern is visible without telling colours apart.",
              "This relies on colour alone, and grey and gold can look alike to some players.",
              "Correct. Text conveys the state directly.",
              "Correct. Sound and text both carry the information.",
              "Correct. A shape change is visible without colour vision."
            ],
            "explain": "Shape, pattern, text and sound are colour-independent. Use colour as an extra layer, never the only one."
          },
          {
            "type": "order",
            "prompt": "Order a sensible investigation of \"the game gets slower the longer I play\".",
            "items": [
              "Reproduce it while watching the Monitors tab",
              "Notice the node count rises steadily and never falls",
              "Use the Remote scene tree to find which nodes are piling up",
              "Find the code that creates them and confirm they are never freed",
              "Fix it by freeing or pooling them, then re-check the Monitors"
            ],
            "explain": "Measure first, narrow down with live inspection, find the cause in code, then verify the fix with the same measurement."
          },
          {
            "type": "scenario",
            "scenario": "A game's settings screen has a text size slider. At the largest size, the pause menu's buttons overlap and some labels are cut off. The menu was built by placing each Control by hand with fixed positions.",
            "prompt": "What is the best fix?",
            "options": [
              "Limit the slider to sizes that fit the current layout",
              "Rebuild the menu with containers and size flags so it grows with its content",
              "Scale the whole window down when large text is chosen",
              "Use a smaller font file so large sizes take less space"
            ],
            "answer": 1,
            "feedback": [
              "Capping the option removes the accessibility it is meant to provide.",
              "Correct. Containers recalculate layout from each control's minimum size, so larger text pushes things apart instead of overlapping.",
              "Scaling the window down undoes the larger text.",
              "A narrower font helps a little but does not fix a layout that cannot grow."
            ],
            "explain": "Scalable text needs layouts that adapt. Containers and size flags do that automatically; hand-placed controls do not."
          },
          {
            "type": "code",
            "prompt": "Complete the line that reads the current frames per second from the Performance singleton.",
            "language": "text",
            "code": "var fps := Performance.get_monitor(Performance.____)",
            "accept": [
              "TIME_FPS"
            ],
            "explain": "Performance.TIME_FPS is the monitor for frames per second. get_monitor() returns a float."
          },
          {
            "type": "single",
            "prompt": "Where do `push_warning()` messages appear when you run the game from the editor?",
            "options": [
              "Only in a log file in user://",
              "In the Debugger's Errors tab (and the terminal), with a stack trace",
              "Nowhere unless you also call print()",
              "As a pop-up dialog in the running game"
            ],
            "answer": 1,
            "feedback": [
              "Godot can write log files, but push_warning() is aimed at the debugger.",
              "Correct. Warnings and errors pushed by scripts are collected in the Errors tab with where they came from.",
              "push_warning() is reported on its own.",
              "Nothing is shown to players in the game window."
            ],
            "explain": "push_warning() and push_error() send messages to the built-in debugger and the OS terminal, where the Errors tab lists them with stack information."
          },
          {
            "type": "debug",
            "prompt": "This Web build's music never starts, while it works on desktop. Click the line that is most likely responsible.",
            "language": "text",
            "code": "func _ready() -> void:\n    Settings.load_settings()\n    $Music.play()\n    %StartButton.grab_focus.call_deferred()\n    %StartButton.pressed.connect(_on_start)",
            "answerLine": 3,
            "fix": "    # start music in _on_start(), after the player has interacted with the page",
            "explain": "Browsers block audio until the user interacts with the page. Starting music in _ready() on the title screen happens before any click or key press; start it in response to the first input instead."
          }
        ]
      }
    }
  ],
  "final": {
    "passMark": 0.7,
    "questions": [
      {
        "type": "single",
        "prompt": "Which pair of paths would a well-built Godot game use for its level scenes and for its save file?",
        "options": [
          "user:// for both",
          "res:// for levels, user:// for the save file",
          "res:// for both",
          "user:// for the level scenes, res:// for the save file"
        ],
        "answer": 1,
        "feedback": [
          "Level scenes are project resources; they ship inside the export under res://.",
          "Correct. Project content is read from res://; anything the game writes goes to user://.",
          "res:// is read-only in exported games, so saving there fails for players.",
          "This reverses the two roles."
        ],
        "explain": "res:// is the packed, read-only project; user:// is the writable per-user data folder."
      },
      {
        "type": "order",
        "prompt": "A scene `Hub` has two children, `Shop` and `Well`, and `Shop` has a child `Sign`. Order the callbacks when Hub becomes the current scene.",
        "items": [
          "Hub _enter_tree",
          "Shop _enter_tree",
          "Sign _enter_tree",
          "Well _enter_tree",
          "Sign _ready",
          "Shop _ready",
          "Well _ready",
          "Hub _ready"
        ],
        "explain": "Entry is top-down in tree order. Readiness is bottom-up: every node is ready only after all its children, so Sign before Shop, then Well, and the root Hub last."
      },
      {
        "type": "code",
        "prompt": "Complete the line that makes the player add gravity correctly while airborne.",
        "language": "text",
        "code": "velocity += get_gravity() * ____",
        "accept": [
          "delta"
        ],
        "explain": "Gravity is an acceleration, so it is scaled by the physics step time, delta. velocity itself is not multiplied by delta before move_and_slide()."
      },
      {
        "type": "scenario",
        "scenario": "In a beginner's platformer, the jump rises much faster on some computers than on others. The jump code runs in `_process(delta)` and sets `position.y -= 8` for twelve frames after the jump button is pressed.",
        "prompt": "Which rewrite addresses the root cause?",
        "options": [
          "Keep the code but cap the frame rate at 60",
          "Use a negative velocity.y in _physics_process, with gravity and move_and_slide()",
          "Change the 8 to 8 * delta and keep the twelve-frame counter so the rise lasts as long",
          "Move the same code into _input so it runs once per key press instead of per frame"
        ],
        "answer": 1,
        "feedback": [
          "A cap hides the problem on fast machines and breaks again on slow ones.",
          "Correct. A velocity-based jump on the fixed physics step is consistent everywhere and collides properly.",
          "Scaling by delta helps the per-frame distance, but a frame counter still makes the duration frame-rate dependent.",
          "_input runs on events, so the jump would not animate over time at all."
        ],
        "explain": "Movement that collides belongs on the physics step, expressed as velocity, with time-based acceleration from gravity."
      },
      {
        "type": "multi",
        "prompt": "Which statements about input in Godot 4.8 are correct? Select all that apply.",
        "options": [
          "is_action_pressed() is true only on the frame the button goes down",
          "Input.get_vector() limits the resulting vector's length to 1",
          "InputMap.load_from_project_settings() saves the player's new bindings to disk",
          "_input() is only called after _unhandled_input() has ignored the event",
          "_unhandled_input() receives events only after the GUI has had a chance to consume them"
        ],
        "answers": [
          1,
          4
        ],
        "feedback": [
          "That describes is_action_just_pressed(); is_action_pressed() stays true while held.",
          "Correct. It also applies a circular deadzone.",
          "It does the reverse of saving: it discards run-time changes and restores the project's defaults. Save bindings yourself under user://.",
          "The order is the reverse: _input() comes first, then the GUI, then _unhandled_input().",
          "Correct. GUI controls see events first, which is why gameplay input belongs here."
        ],
        "explain": "get_vector limits length, _unhandled_input comes after the GUI, just_pressed is the one-frame check, and load_from_project_settings() resets the InputMap to the project's defaults."
      },
      {
        "type": "single",
        "prompt": "A coin Area2D is on layer 4 and must be collected only by the player, who is on layer 2. What should the coin's mask contain?",
        "options": [
          "Layer 4",
          "Layers 2 and 4",
          "Layer 2",
          "Layer 1"
        ],
        "answer": 2,
        "feedback": [
          "Scanning its own layer would make coins detect other coins, not the player.",
          "Adding layer 4 makes coins detect each other for no reason.",
          "Correct. The detector scans the layer the target is on.",
          "Layer 1 is the world in this plan; the coin would react to the level geometry."
        ],
        "explain": "An object detects another only if the other is on a layer it scans, so the coin's mask needs the player's layer."
      },
      {
        "type": "debug",
        "prompt": "This enemy should walk along a platform and turn at the ledges, but it jitters on the spot instead. The LedgeRay is a child RayCast2D pointing down in front of the enemy. Click the buggy line.",
        "language": "text",
        "code": "func _physics_process(delta: float) -> void:\n    velocity.x = direction * walk_speed\n    move_and_slide()\n    if is_on_floor() and ledge_ray.is_colliding():\n        direction = -direction",
        "answerLine": 4,
        "fix": "    if is_on_floor() and not ledge_ray.is_colliding():",
        "explain": "The ray hitting ground means there is floor ahead, so this code reverses the enemy on every step. The enemy should turn when the ray does not collide, so the condition is missing a not."
      },
      {
        "type": "single",
        "prompt": "Which tool fits a crate that briefly squashes and stretches when the player lands on it, with values computed in code at that moment?",
        "options": [
          "AnimationTree",
          "AnimatedSprite2D",
          "A Tween created with create_tween()",
          "A new SpriteFrames resource with squash frames drawn by hand"
        ],
        "answer": 2,
        "feedback": [
          "AnimationTree decides which authored animation plays; it is heavy for a one-off code-driven effect.",
          "AnimatedSprite2D plays drawn frames; it does not squash an object.",
          "Correct. A tween animates properties such as scale from code, ideal for reactive juice.",
          "SpriteFrames holds frame-by-frame images, not property animation."
        ],
        "explain": "Quick, reactive property animation computed at run time is what Tween is for."
      },
      {
        "type": "code",
        "prompt": "Complete the line so the level reacts when the beacon emits its custom `lit` signal.",
        "language": "text",
        "code": "beacon.lit.____(_on_beacon_lit)",
        "accept": [
          "connect"
        ],
        "explain": "Signals are objects with a connect() method; pass the handler function without parentheses."
      },
      {
        "type": "scenario",
        "scenario": "Several enemy instances share `bat_stats.tres` (speed 90, max_health 2). A designer edits one bat's stats in the Inspector while the game runs, and every bat in the level speeds up.",
        "prompt": "What explains this?",
        "options": [
          "Exported values are always global in Godot",
          "All bats share one Resource object, so editing it affects every bat",
          "The Inspector writes to the scene file, which then reloads every bat instance",
          "The bats share a parent node that copies its exported values to every child"
        ],
        "answer": 1,
        "feedback": [
          "Exported variables are per instance; the shared object is the issue.",
          "Correct. Resources are shared by reference unless duplicated or marked local to scene.",
          "Editing a running game's values does not reload instances.",
          "Parents do not copy properties to children."
        ],
        "explain": "A Resource used by many nodes is one shared object. Duplicate it, or keep per-instance values on the nodes."
      },
      {
        "type": "single",
        "prompt": "What is true immediately after a script calls `get_tree().change_scene_to_file(\"res://scenes/results.tscn\")` successfully?",
        "options": [
          "The results scene's _ready() has already run",
          "The old scene has already been freed from memory",
          "The old scene is out of the tree and the new one has not been added yet",
          "Both scenes are running side by side in the tree until the next frame begins"
        ],
        "answer": 2,
        "feedback": [
          "The new scene is added at the end of the frame, so its _ready() has not run yet.",
          "The old scene is freed at the end of the frame, not immediately.",
          "Correct. The outgoing scene is removed from the tree at once; the new one arrives at the end of the frame.",
          "The design ensures both scenes are never running at the same time."
        ],
        "explain": "The class reference describes it: removal now, freeing and adding at the end of the frame, then scene_changed."
      },
      {
        "type": "fill",
        "prompt": "Fill the blank: a pause menu must keep processing while `get_tree().paused` is true, so its process_mode is set to When Paused or ____.",
        "accept": [
          "Always",
          "PROCESS_MODE_ALWAYS",
          "Node.PROCESS_MODE_ALWAYS"
        ],
        "explain": "Always processes in both states, which the node that toggles pause needs; When Paused processes only while paused."
      },
      {
        "type": "debug",
        "prompt": "This loader should return an empty dictionary when the progress file is missing or broken, but it crashes on a corrupted file. Click the line that should be guarded.",
        "language": "text",
        "code": "func load_progress() -> Dictionary:\n    if not FileAccess.file_exists(SAVE_PATH):\n        return {}\n    var file := FileAccess.open(SAVE_PATH, FileAccess.READ)\n    var parsed: Dictionary = JSON.parse_string(file.get_as_text())\n    return parsed",
        "answerLine": 5,
        "fix": "    var parsed = JSON.parse_string(file.get_as_text())\n    return parsed if parsed is Dictionary else {}",
        "explain": "parse_string() returns null for invalid JSON, and null cannot be assigned to a typed Dictionary. Keep the result untyped and check its type before returning it."
      },
      {
        "type": "single",
        "prompt": "In a level built with several TileMapLayer nodes, which layer should carry a TileSet physics layer?",
        "options": [
          "Every layer, including decoration, so that no collision can ever be missed",
          "Only the background layer, because it is drawn first",
          "Layers whose tiles block or support the player, like Ground",
          "None; TileMapLayer nodes collide automatically"
        ],
        "answer": 2,
        "feedback": [
          "Collision on decoration makes the player bump into scenery that should be passable.",
          "Draw order does not decide collision.",
          "Correct. Give collision to the tiles that are meant to be solid, and check them with Visible Collision Shapes.",
          "Tiles only collide once the TileSet has a physics layer and the tiles have polygons."
        ],
        "explain": "Collision is a deliberate choice per layer and per tile, set up through the TileSet's physics layers."
      },
      {
        "type": "multi",
        "prompt": "Which claims about Godot 4.8 accessibility are accurate? Select all that apply.",
        "options": [
          "Controls have accessibility_name and accessibility_description properties",
          "Changing Theme.default_font_size resizes text in Controls that use the theme without their own size override",
          "Screen-reader support is documented for every export platform, including the Web",
          "accessibility/general/accessibility_support defaults to an automatic mode",
          "Control.accessibility_name only takes effect in Web exports of a project"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "feedback": [
          "Correct. These are what assistive apps announce.",
          "Correct. This is the basis for a text size option.",
          "The display server lists the screen-reader feature for Windows, macOS and Linux only.",
          "Correct. Auto processes accessibility updates when an assistive app is active.",
          "The property is part of Control everywhere, and the documented screen-reader support is for Windows, macOS and Linux, not the Web."
        ],
        "explain": "Godot 4.8 offers AccessKit-based screen-reader support on desktop, theme-wide font sizing and accessibility labels on Controls."
      },
      {
        "type": "scenario",
        "scenario": "A game runs smoothly for five minutes, then frame times climb. The Monitors tab shows OBJECT_NODE_COUNT rising by about 40 every second during combat and never falling.",
        "prompt": "What is the most likely cause?",
        "options": [
          "The physics tick rate is too low for the number of bodies in combat",
          "Spawned nodes such as projectiles or effects are never freed",
          "The renderer should be switched to Forward+ to handle the extra draw load",
          "The GDScript files need to be recompiled"
        ],
        "answer": 1,
        "feedback": [
          "The tick rate does not create nodes.",
          "Correct. A steadily rising node count means objects are created and kept; free them or pool them.",
          "Changing the renderer does not reduce leaked nodes.",
          "Scripts are compiled when loaded; recompiling would not change the node count."
        ],
        "explain": "Rising node counts point to a leak: nodes added to the tree and never removed. Find where they are created and free or pool them."
      },
      {
        "type": "order",
        "prompt": "Order the work to add a screen shake option to a Settings screen. Work from the inside out: first the stored value and how it is loaded, then the gameplay that obeys it, and last the screen that changes and saves it.",
        "items": [
          "Add a screen_shake value with a default to the settings autoload",
          "Load it from user://settings.cfg at startup with a default fallback",
          "Make every camera-motion source check the setting before shaking",
          "Add a focusable CheckButton bound to the value in the settings screen",
          "Save the setting to user://settings.cfg whenever the toggle changes"
        ],
        "explain": "The value and its persistence come first, then the gameplay code honours it everywhere, then the UI exposes it and saves changes."
      },
      {
        "type": "short",
        "prompt": "In three to five sentences, explain how you would structure Beacon Run so that beacons, the level, the HUD and the Game autoload stay decoupled. Mention signals and which node calls which.",
        "modelAnswer": "Each beacon only emits a lit signal and never looks up the level or HUD. The level instances the beacons, connects to their lit signals, counts them, calls the HUD's display methods and opens the gate when all are lit. When the player enters the gate, the level calls Game.finish_level() on the autoload with call_deferred(), and the autoload records the time and changes scene. The HUD only displays what it is told. This follows call down, signal up, so every scene can be tested alone.",
        "explain": "Signals carry events up from beacons and the gate, the level calls down into its own children, and the autoload owns only run-wide data and scene changes. That is the decoupling pattern the course recommends.",
        "keyPoints": [
          "Beacons emit a signal rather than calling their parent",
          "The level connects to child signals and calls down into the HUD and gate",
          "Run-wide data and scene changes live in the Game autoload",
          "Each scene can be reused or tested without the others"
        ]
      }
    ]
  },
  "project": {
    "title": "Beacon Run: a three-level 2D platformer",
    "brief": "Beacon Run is an original game you will design and build in Godot 4.8. A small lamplighter crosses three short levels at dusk. Each level has a few unlit beacons. Touching a beacon lights it; when every beacon in a level is lit, the exit gate opens. Patrolling \"drifters\" (simple hazards that walk platforms and turn at walls and ledges) send the player back to the level's start on contact. The game records the best time for each level and for the full run.\n\nBuild it with GDScript and simple art you make yourself (ColorRect, Polygon2D or custom drawing), so there are no third-party assets to license. For the tiles, draw one plain 32 × 32 PNG in any image editor, or build one in code as the TileMapLayer lesson shows. You may change the theme, names, art style and level layouts, as long as the game stays your own invention and meets the requirements below.\n\nThe game needs:\n\n- **A title screen** with Start, Settings and Quit, fully usable with keyboard and gamepad.\n- **Three levels** built on TileMapLayer, each teaching or testing one idea, with a short transition between them.\n- **A HUD** showing lit beacons (as text such as \"Beacons 1/3\") and the level timer.\n- **A pause menu** with Resume, Restart level and Quit to title that works while the game is paused.\n- **A settings screen** with master volume, a screen-shake toggle, a reduced-motion toggle, a text size option and key remapping for every gameplay action, all saved to user://.\n- **Best times** saved to user:// and shown on the title or results screen.",
    "requirements": [
      "The project targets Godot 4.8 with the Compatibility renderer and runs from a main scene set in Project Settings.",
      "Movement, jumping and pausing use named Input Map actions (for example move_left, move_right, jump, pause); no gameplay code checks raw keys.",
      "The player is a CharacterBody2D moved with velocity and move_and_slide() in _physics_process, with gravity applied using delta.",
      "Beacons and the exit gate are Area2D scenes; beacons emit a custom signal when lit, and the level, not the beacon, counts them and opens the gate.",
      "Collision layers and masks are planned and named (at least world, player, hazards, pickups) so beacons and hazards only react to the player.",
      "At least one hazard type patrols using a RayCast2D or wall checks to turn around, and touching it returns the player to the level start.",
      "Levels use TileMapLayer (not the deprecated TileMap) with tile collision, and there are three distinct levels reached in sequence.",
      "An autoload carries run state between scenes (current level, times) and scene changes use SceneTree.change_scene_to_file() or change_scene_to_packed().",
      "The pause menu uses SceneTree.paused and an appropriate process_mode, and every exit path unpauses before changing scene.",
      "Settings (volume, screen shake, reduced motion, text size, key bindings) and best times are saved to user:// and restored on the next launch, with defaults if files are missing or corrupt.",
      "Every menu can be operated with keyboard alone, with an initially focused control and a visible focus indicator.",
      "Lit and unlit beacons differ by shape or text as well as colour, and screen shake and non-essential motion respect the settings."
    ],
    "milestones": [
      {
        "id": "project-and-player",
        "title": "Project setup and a moving player",
        "description": "Create the project with the Compatibility renderer, define the input actions, and build a player scene that runs and jumps on a simple TileMapLayer floor.",
        "checks": [
          "F5 starts the game in the main scene with no errors in the Debugger",
          "The player runs left and right with both keyboard and gamepad, and jumps only from the floor. If you have no gamepad, check that each action has a gamepad input in the Input Map and note that it is untested",
          "Debug > Visible Collision Shapes shows the player's shape and the floor tiles' collision"
        ]
      },
      {
        "id": "beacons-hazards-gate",
        "title": "Beacons, hazards and the exit gate",
        "description": "Add beacon, drifter and gate scenes. Wire beacons to the level with signals, open the gate when all are lit, and send the player back to the start on hazard contact.",
        "checks": [
          "Lighting a beacon updates a counter and changes its shape or text, not only its colour",
          "The gate stays closed until every beacon in the level is lit",
          "Drifters turn at walls and ledges, and touching one resets the player without crashing"
        ]
      },
      {
        "id": "levels-and-flow",
        "title": "Three levels and scene flow",
        "description": "Build three TileMapLayer levels, add an autoload for run state, and move from title to level 1, 2, 3 and a results screen.",
        "checks": [
          "Completing a level loads the next one, and completing the third shows the results",
          "Per-level and total times appear on the results screen",
          "Nothing is called on the old scene after change_scene_to_file()"
        ]
      },
      {
        "id": "hud-and-pause",
        "title": "HUD and pause menu",
        "description": "Add a HUD on a CanvasLayer and a pause menu with Resume, Restart level and Quit to title.",
        "checks": [
          "The HUD shows beacons lit and elapsed time and stays fixed as the camera moves",
          "Pausing freezes the player, drifters and timer, and the menu still responds",
          "Restart and Quit leave the game unpaused"
        ]
      },
      {
        "id": "settings-and-saving",
        "title": "Settings, remapping and saved best times",
        "description": "Build the settings screen, persist settings and key bindings with ConfigFile and best times with JSON, and apply everything at startup.",
        "checks": [
          "Changing volume, shake, reduced motion and text size takes effect immediately and survives a restart",
          "Rebinding jump to another key works in game and survives a restart; Reset restores defaults",
          "Deleting or corrupting the save files leads to defaults, not a crash"
        ]
      },
      {
        "id": "polish-and-export",
        "title": "Accessibility pass, profiling and export",
        "description": "Check keyboard-only play through every menu, check the largest text size, profile one level, and export a desktop build (and optionally a Web build).",
        "checks": [
          "The whole game can be played and configured without a mouse",
          "At the largest text size, no menu text overlaps or is cut off",
          "The exported build runs outside the editor and keeps settings and best times between launches"
        ]
      }
    ],
    "testCases": [
      {
        "name": "Beacon lighting and gate",
        "steps": "Start level 1. Touch one beacon, then try to enter the gate. Light the remaining beacons and enter the gate.",
        "expected": "The HUD counter increases with each beacon and the lit beacon changes shape or shows text. The gate does not let you through until all beacons are lit; then the next level loads."
      },
      {
        "name": "Hazard reset",
        "steps": "In level 2, walk into a drifter with one beacon already lit.",
        "expected": "The player returns to the level start without errors; already-lit beacons stay lit; the timer keeps running."
      },
      {
        "name": "Pause behaviour",
        "steps": "Press the pause action mid-jump, wait five seconds, then resume. Pause again and choose Quit to title, then start a new run.",
        "expected": "Everything freezes while paused (player, drifters, timer) and resumes exactly; after quitting, the title and the new run are not paused."
      },
      {
        "name": "Remapping persists",
        "steps": "In Settings, rebind jump to a different key. Play a level using it. Quit the game completely and relaunch.",
        "expected": "The new key jumps in game; the old key no longer does; after relaunch the new binding is still active and shown in Settings."
      },
      {
        "name": "Best times saved",
        "steps": "Finish a full run. Note the times. Quit and relaunch. Finish level 1 more slowly than before.",
        "expected": "Best times are shown after relaunch and are not replaced by the slower time."
      },
      {
        "name": "Corrupt save files",
        "steps": "Close the game. Open the user:// folder and replace the contents of the best-times file and the settings file with random text. Relaunch.",
        "expected": "The game starts with default settings and empty best times, logs a warning, and does not crash."
      },
      {
        "name": "Keyboard-only menus",
        "steps": "Without touching the mouse, start the game, open Settings, change every option, go back, start a run and use the pause menu.",
        "expected": "Every control is reachable with arrows or Tab, the focused control is clearly visible, and Enter or the gamepad confirm button activates it."
      },
      {
        "name": "Motion settings",
        "steps": "Turn screen shake off and reduced motion on. Touch a drifter and light a beacon.",
        "expected": "The camera does not shake; beacons change state without scaling animations; level transitions do not fade."
      }
    ],
    "rubric": [
      {
        "criterion": "Scene and code architecture",
        "levels": {
          "excellent": "Scenes are small and reusable; signals flow up and calls flow down; the autoload holds only run-wide state; no script reaches into another scene's internals.",
          "proficient": "Scenes are separated sensibly and signals are used for most events, with a few direct cross-scene references.",
          "developing": "One large scene or script does most of the work, or children call parents directly throughout."
        }
      },
      {
        "criterion": "Movement, collision and level design",
        "levels": {
          "excellent": "Movement feels consistent and uses delta correctly; layers and masks are planned and named; each level teaches or tests a clear idea with readable layouts.",
          "proficient": "Movement and collisions work; layers are mostly planned; levels are playable but less deliberate.",
          "developing": "Movement depends on frame rate, collisions misfire (for example hazards triggered by enemies), or levels are hard to read."
        }
      },
      {
        "criterion": "Menus, HUD and pause",
        "levels": {
          "excellent": "All menus work with keyboard and gamepad with visible focus; the HUD is clear; pause cannot get stuck from any path.",
          "proficient": "Menus and pause work with minor focus or layout issues.",
          "developing": "Some menus need a mouse, or the game can end up paused or unresponsive."
        }
      },
      {
        "criterion": "Saving and settings",
        "levels": {
          "excellent": "Settings, bindings and best times persist in user:// with defaults and type checks; corrupt files are handled gracefully.",
          "proficient": "Settings and best times persist, with minor gaps in error handling.",
          "developing": "Data is lost between launches, saved to res://, or a bad file crashes the game."
        }
      },
      {
        "criterion": "Accessibility",
        "levels": {
          "excellent": "Every gameplay action is remappable with conflict feedback; text scales without breaking layouts; shake and motion options cover every source; no information depends on colour alone.",
          "proficient": "Remapping, text size and motion options work with small omissions.",
          "developing": "Options are missing or only partly honoured, or key states are shown by colour alone."
        }
      },
      {
        "criterion": "Verification and delivery",
        "levels": {
          "excellent": "All test cases pass in an exported build; a short README states how to run the game and what was tested; profiling shows no runaway node counts.",
          "proficient": "Most test cases pass in the editor and an export exists.",
          "developing": "The game was only run in the editor and several test cases fail."
        }
      }
    ],
    "estimatedMinutes": 1200,
    "stretch": [
      "Add a fourth level that combines everything, with a par time stored in a custom LevelData resource.",
      "Add an AnimationTree state machine for the player's idle, run, jump and fall poses.",
      "Pool drifter-hit particles and confirm with the Monitors tab that the node count stays flat.",
      "Add accessibility_name and accessibility_description to every control and test the menus with a desktop screen reader.",
      "Export a Web build, host it locally and check saving and audio behaviour in a browser."
    ]
  }
};
