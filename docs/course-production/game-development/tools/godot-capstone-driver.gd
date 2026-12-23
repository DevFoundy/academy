extends Node
## Scratch-only test driver (not part of the capstone). Plays all three levels headless.
var fails := 0
func check(cond: bool, msg: String) -> void:
	print(("PASS " if cond else "FAIL ") + msg)
	if not cond: fails += 1

func frames(n: int) -> void:
	for i in n: await get_tree().physics_frame

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	run.call_deferred()

func run() -> void:
	await frames(20)
	check(get_tree().current_scene.scene_file_path.ends_with("title.tscn"), "boots to title")
	Game.go_to_settings(); await frames(10)
	check(get_tree().current_scene.scene_file_path.ends_with("settings.tscn"), "settings scene loads")
	Game.start_run()
	for lvl in 3:
		await frames(15)
		var level = get_tree().current_scene
		check(level.scene_file_path.ends_with("level.tscn") and Game.current_level == lvl, "level %d loads" % (lvl + 1))
		check(level.beacons_total > 0 and level.ground.get_used_cells().size() > 20, "level %d built: %d beacons, %d tiles" % [lvl + 1, level.beacons_total, level.ground.get_used_cells().size()])
		var p = level.player
		await frames(30)
		check(p.is_on_floor(), "player lands on TileMapLayer floor (level %d)" % (lvl + 1))
		var x0 = p.global_position.x
		Input.action_press("move_right"); await frames(40); Input.action_release("move_right")
		check(p.global_position.x > x0 + 20, "move_right moves player (dx=%.1f)" % (p.global_position.x - x0))
		if lvl == 0:
			Input.action_press("jump"); await frames(2); Input.action_release("jump")
			await frames(6)
			check(not p.is_on_floor() and p.velocity.y < 0, "jump leaves the floor")
			await frames(60)
			var ev := InputEventAction.new(); ev.action = "pause"; ev.pressed = true
			Input.parse_input_event(ev); await get_tree().process_frame; await get_tree().process_frame
			check(get_tree().paused, "pause action pauses the tree")
			var t = level.elapsed; await get_tree().create_timer(0.3, true).timeout
			check(is_equal_approx(t, level.elapsed), "level timer frozen while paused")
			var ev2 := InputEventAction.new(); ev2.action = "pause"; ev2.pressed = true
			Input.parse_input_event(ev2); await get_tree().process_frame; await get_tree().process_frame
			check(not get_tree().paused, "pause action resumes")
		for b in get_tree().get_nodes_in_group("beacon_test_none"): pass
		var beacons := level.find_children("*", "Beacon", true, false)
		for b in beacons:
			p.global_position = b.global_position; p.velocity = Vector2.ZERO
			await frames(4)
		check(level.beacons_lit == level.beacons_total, "all beacons lit via real overlaps (%d/%d)" % [level.beacons_lit, level.beacons_total])
		check(level.gate != null and level.gate.get("is_open") != false, "gate opened")
		p.global_position = level.gate.global_position; p.velocity = Vector2.ZERO
		await frames(10)
	await frames(15)
	check(get_tree().current_scene.scene_file_path.ends_with("results.tscn"), "results screen after level 3")
	check(FileAccess.file_exists(Game.BEST_PATH) and Game.best_times.has("run"), "best times saved to user:// (%s)" % str(Game.best_times))
	print("DRIVER DONE fails=%d" % fails)
	get_tree().quit(1 if fails else 0)
