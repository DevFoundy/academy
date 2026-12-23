extends Control
## Settings: volume, screen shake, reduced motion, text size and key remapping.
## Every change applies immediately and is saved to user://settings.cfg.

var _waiting_action: StringName = &""
var _bind_buttons := {}  # action -> Button

@onready var rows: VBoxContainer = $Center/Box/Rows
@onready var status_label: Label = $Center/Box/Status
@onready var reset_button: Button = $Center/Box/Buttons/Reset
@onready var back_button: Button = $Center/Box/Buttons/Back


func _ready() -> void:
	theme = Game.ui_theme
	var volume := _add_slider("Volume", 0, 100, 5, Game.volume_percent)
	volume.value_changed.connect(_on_volume_changed)
	var text_size := _add_slider("Text size", 16, 32, 4, Game.text_size)
	text_size.value_changed.connect(_on_text_size_changed)
	var shake := _add_toggle("Screen shake", Game.screen_shake)
	shake.toggled.connect(_on_shake_toggled)
	var motion := _add_toggle("Reduced motion", Game.reduced_motion)
	motion.toggled.connect(_on_motion_toggled)
	for action in Game.REMAPPABLE:
		var button := Button.new()
		button.pressed.connect(_start_rebind.bind(action))
		_bind_buttons[action] = button
		_add_row(String(action).capitalize(), button)
	_refresh_bindings()
	reset_button.pressed.connect(_on_reset_pressed)
	back_button.pressed.connect(Game.go_to_title)
	volume.grab_focus()


func _input(event: InputEvent) -> void:
	if _waiting_action == &"":
		return
	var key := event as InputEventKey
	if key == null or not key.pressed or key.echo:
		return
	get_viewport().set_input_as_handled()
	if key.physical_keycode == KEY_ESCAPE and _waiting_action != &"pause":
		status_label.text = "Rebinding cancelled."
	else:
		var other := Game.conflicting_action(_waiting_action, key)
		if other != "":
			status_label.text = "%s is already used by %s." % [key.as_text_physical_keycode(), other.capitalize()]
		else:
			Game.rebind(_waiting_action, key.physical_keycode)
			status_label.text = "%s set to %s." % [String(_waiting_action).capitalize(), key.as_text_physical_keycode()]
	var button: Button = _bind_buttons[_waiting_action]
	_waiting_action = &""
	_refresh_bindings()
	button.grab_focus()


func _start_rebind(action: StringName) -> void:
	_waiting_action = action
	var button: Button = _bind_buttons[action]
	button.text = "Press a key..."
	status_label.text = "Press a key for %s (Escape cancels)." % String(action).capitalize()


func _refresh_bindings() -> void:
	for action in _bind_buttons:
		var button: Button = _bind_buttons[action]
		button.text = Game.binding_text(action)


func _on_volume_changed(value: float) -> void:
	Game.volume_percent = int(value)
	Game.apply_settings()
	Game.play_chime(1.0)
	Game.save_settings()


func _on_text_size_changed(value: float) -> void:
	Game.text_size = int(value)
	Game.apply_settings()
	Game.save_settings()


func _on_shake_toggled(on: bool) -> void:
	Game.screen_shake = on
	Game.save_settings()


func _on_motion_toggled(on: bool) -> void:
	Game.reduced_motion = on
	Game.save_settings()


func _on_reset_pressed() -> void:
	Game.reset_bindings()
	_refresh_bindings()
	status_label.text = "Controls reset to defaults."


func _add_row(label_text: String, control: Control) -> void:
	var row := HBoxContainer.new()
	var label := Label.new()
	label.text = label_text
	label.custom_minimum_size.x = 220
	control.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	control.accessibility_name = label_text
	row.add_child(label)
	row.add_child(control)
	rows.add_child(row)


func _add_slider(label_text: String, min_value: float, max_value: float, step: float, value: float) -> HSlider:
	var slider := HSlider.new()
	slider.min_value = min_value
	slider.max_value = max_value
	slider.step = step
	slider.value = value
	slider.custom_minimum_size.x = 240
	_add_row(label_text, slider)
	return slider


func _add_toggle(label_text: String, on: bool) -> CheckButton:
	var toggle := CheckButton.new()
	toggle.button_pressed = on
	_add_row(label_text, toggle)
	return toggle
