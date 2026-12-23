extends Node
## Autoload "Game": run state, scene changes, settings, key bindings and best times.

const TITLE_SCENE := "res://scenes/title.tscn"
const SETTINGS_SCENE := "res://scenes/settings.tscn"
const LEVEL_SCENE := "res://scenes/level.tscn"
const RESULTS_SCENE := "res://scenes/results.tscn"
const SETTINGS_PATH := "user://settings.cfg"
const BEST_PATH := "user://best_times.json"
const REMAPPABLE: Array[StringName] = [&"move_left", &"move_right", &"jump", &"pause"]
const LEVEL_NAMES := ["First Light", "Drifters", "The Climb"]

# Level layouts: # ground, P player start, B beacon, D drifter, G exit gate.
const LEVELS := [
	[
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#.............................B........#",
		"#...........................####.......#",
		"#......................................#",
		"#..........B...........................#",
		"#........#####.........####............#",
		"#......................................#",
		"#.P...............B..................G.#",
		"########################################",
		"########################################",
	],
	[
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#...............B......................#",
		"#..............####....................#",
		"#......................................#",
		"#.......................D.B............#",
		"#....................#######...........#",
		"#......................................#",
		"#.P..#..B....D.................D.....G.#",
		"#################...####################",
		"#################...####################",
	],
	[
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#......................................#",
		"#....................B..D..............#",
		"#...................#######............#",
		"#......................................#",
		"#................B.....................#",
		"#............######....................#",
		"#......................................#",
		"#......B.D.......................B.....#",
		"#.....######...................####....#",
		"#......................................#",
		"#.P..........................D.......G.#",
		"######################....##############",
		"######################....##############",
	],
]

# Run state
var current_level := 0
var level_times: Array[float] = []
var new_bests: Array[String] = []

# Settings (defaults)
var volume_percent := 80
var screen_shake := true
var reduced_motion := false
var text_size := 20
var key_bindings := {}  # action name -> physical keycode (int)

var best_times := {}  # "level_1".."level_3" and "run" -> seconds
var ui_theme := Theme.new()

var _chime_player := AudioStreamPlayer.new()


func _ready() -> void:
	_chime_player.stream = _make_chime()
	add_child(_chime_player)
	load_settings()
	load_best_times()


# --- Scene flow -----------------------------------------------------------

func go_to(path: String) -> void:
	get_tree().paused = false
	var err := get_tree().change_scene_to_file(path)
	if err != OK:
		push_error("Could not change scene to %s: %s" % [path, error_string(err)])


func go_to_title() -> void:
	go_to(TITLE_SCENE)


func go_to_settings() -> void:
	go_to(SETTINGS_SCENE)


func start_run() -> void:
	current_level = 0
	level_times.clear()
	new_bests.clear()
	go_to(LEVEL_SCENE)


func restart_level() -> void:
	get_tree().paused = false
	get_tree().reload_current_scene()


func get_level_rows() -> PackedStringArray:
	return PackedStringArray(LEVELS[current_level])


func complete_level(seconds: float) -> void:
	level_times.append(seconds)
	_record_best("level_%d" % (current_level + 1), seconds)
	if current_level + 1 < LEVELS.size():
		current_level += 1
		go_to(LEVEL_SCENE)
		return
	var total := 0.0
	for t in level_times:
		total += t
	_record_best("run", total)
	save_best_times()
	go_to(RESULTS_SCENE)


func _record_best(key: String, seconds: float) -> void:
	if not best_times.has(key) or seconds < float(best_times[key]):
		best_times[key] = snappedf(seconds, 0.01)
		new_bests.append(key)


func best_times_text() -> String:
	if best_times.is_empty():
		return "No best times yet."
	var lines := PackedStringArray()
	for i in LEVELS.size():
		var key := "level_%d" % (i + 1)
		if best_times.has(key):
			lines.append("Level %d: %.2f s" % [i + 1, float(best_times[key])])
	if best_times.has("run"):
		lines.append("Full run: %.2f s" % float(best_times["run"]))
	return "\n".join(lines)


# --- Settings -------------------------------------------------------------

func apply_settings() -> void:
	var linear := clampf(volume_percent / 100.0, 0.0, 1.0)
	AudioServer.set_bus_mute(0, linear <= 0.0)
	AudioServer.set_bus_volume_db(0, linear_to_db(maxf(linear, 0.001)))
	ui_theme.default_font_size = text_size


func load_settings() -> void:
	if not FileAccess.file_exists(SETTINGS_PATH):
		apply_settings()
		return
	var cfg := ConfigFile.new()
	var err := cfg.load(SETTINGS_PATH)
	if err != OK:
		push_warning("Settings file unreadable (%s); using defaults." % error_string(err))
	else:
		volume_percent = clampi(int(cfg.get_value("audio", "volume_percent", 80)), 0, 100)
		screen_shake = bool(cfg.get_value("accessibility", "screen_shake", true))
		reduced_motion = bool(cfg.get_value("accessibility", "reduced_motion", false))
		text_size = clampi(int(cfg.get_value("accessibility", "text_size", 20)), 12, 40)
		for action in REMAPPABLE:
			var code: Variant = cfg.get_value("controls", String(action), 0)
			if code is int and code > 0:
				_bind_key(action, code)
	apply_settings()


func save_settings() -> void:
	var cfg := ConfigFile.new()
	cfg.set_value("audio", "volume_percent", volume_percent)
	cfg.set_value("accessibility", "screen_shake", screen_shake)
	cfg.set_value("accessibility", "reduced_motion", reduced_motion)
	cfg.set_value("accessibility", "text_size", text_size)
	for action in key_bindings:
		cfg.set_value("controls", String(action), key_bindings[action])
	var err := cfg.save(SETTINGS_PATH)
	if err != OK:
		push_error("Could not save settings: %s" % error_string(err))


# --- Key bindings ---------------------------------------------------------

## Returns the name of another action already using this key, or "" if free.
func conflicting_action(action: StringName, event: InputEventKey) -> String:
	for other in REMAPPABLE:
		if other != action and InputMap.event_is_action(event, other, true):
			return String(other)
	return ""


func rebind(action: StringName, physical_keycode: int) -> void:
	_bind_key(action, physical_keycode)
	save_settings()


func reset_bindings() -> void:
	InputMap.load_from_project_settings()
	key_bindings.clear()
	save_settings()


func binding_text(action: StringName) -> String:
	var names := PackedStringArray()
	for event in InputMap.action_get_events(action):
		var key_event := event as InputEventKey
		if key_event:
			names.append(key_event.as_text_physical_keycode())
	return ", ".join(names) if not names.is_empty() else "unbound"


func _bind_key(action: StringName, physical_keycode: int) -> void:
	# Replace the keyboard events only; gamepad events stay as they are.
	for event in InputMap.action_get_events(action):
		if event is InputEventKey:
			InputMap.action_erase_event(action, event)
	var key := InputEventKey.new()
	key.physical_keycode = physical_keycode as Key
	InputMap.action_add_event(action, key)
	key_bindings[action] = physical_keycode


# --- Best times -----------------------------------------------------------

func load_best_times() -> void:
	best_times = {}
	if not FileAccess.file_exists(BEST_PATH):
		return
	var file := FileAccess.open(BEST_PATH, FileAccess.READ)
	if file == null:
		push_warning("Could not open best times: %s" % error_string(FileAccess.get_open_error()))
		return
	var parsed: Variant = JSON.parse_string(file.get_as_text())
	if not (parsed is Dictionary):
		push_warning("Best times file is corrupt; starting fresh.")
		return
	for key in parsed:
		var value: Variant = parsed[key]
		if key is String and (value is float or value is int) and value > 0:
			best_times[key] = float(value)


func save_best_times() -> void:
	var file := FileAccess.open(BEST_PATH, FileAccess.WRITE)
	if file == null:
		push_error("Could not save best times: %s" % error_string(FileAccess.get_open_error()))
		return
	file.store_string(JSON.stringify(best_times))


# --- Audio ----------------------------------------------------------------

func play_chime(pitch := 1.0) -> void:
	_chime_player.pitch_scale = pitch
	_chime_player.play()


## A short sine "ding" built in code, so the project needs no audio files.
func _make_chime() -> AudioStreamWAV:
	var rate := 22050
	var count := int(rate * 0.25)
	var data := PackedByteArray()
	data.resize(count * 2)
	for i in count:
		var t := float(i) / rate
		var envelope := 1.0 - float(i) / count
		var sample := sin(TAU * 880.0 * t) * envelope * 0.35
		data.encode_s16(i * 2, int(sample * 32767.0))
	var wav := AudioStreamWAV.new()
	wav.format = AudioStreamWAV.FORMAT_16_BITS
	wav.mix_rate = rate
	wav.stereo = false
	wav.data = data
	return wav
