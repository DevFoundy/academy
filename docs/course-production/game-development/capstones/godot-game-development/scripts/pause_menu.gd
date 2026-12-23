extends CanvasLayer
## Pause menu. process_mode is Always (set in pause_menu.tscn) so it keeps
## receiving input while the rest of the level is paused.

@onready var root: Control = $Root
@onready var resume_button: Button = $Root/Center/Box/Resume
@onready var restart_button: Button = $Root/Center/Box/Restart
@onready var quit_button: Button = $Root/Center/Box/Quit


func _ready() -> void:
	root.theme = Game.ui_theme
	visible = false
	resume_button.pressed.connect(_resume)
	restart_button.pressed.connect(Game.restart_level)
	quit_button.pressed.connect(Game.go_to_title)


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("pause"):
		if get_tree().paused:
			_resume()
		else:
			_pause()
		get_viewport().set_input_as_handled()


func _pause() -> void:
	get_tree().paused = true
	visible = true
	resume_button.grab_focus()


func _resume() -> void:
	get_tree().paused = false
	visible = false
