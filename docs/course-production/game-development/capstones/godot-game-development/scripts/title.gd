extends Control
## Title screen: Start, Settings, Quit, and saved best times.

@onready var start_button: Button = $Center/Box/Start
@onready var settings_button: Button = $Center/Box/Settings
@onready var quit_button: Button = $Center/Box/Quit
@onready var best_label: Label = $Center/Box/Best


func _ready() -> void:
	theme = Game.ui_theme
	start_button.pressed.connect(Game.start_run)
	settings_button.pressed.connect(Game.go_to_settings)
	quit_button.pressed.connect(get_tree().quit)
	# Browsers cannot close the tab from inside the game.
	quit_button.visible = not OS.has_feature("web")
	best_label.text = Game.best_times_text()
	start_button.grab_focus()
