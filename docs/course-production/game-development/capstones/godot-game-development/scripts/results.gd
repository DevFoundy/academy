extends Control
## Shows this run's times and marks any new best times.

@onready var summary: Label = $Center/Box/Summary
@onready var back_button: Button = $Center/Box/Back


func _ready() -> void:
	theme = Game.ui_theme
	var lines := PackedStringArray()
	var total := 0.0
	for i in Game.level_times.size():
		var seconds: float = Game.level_times[i]
		total += seconds
		var mark := "  (new best)" if Game.new_bests.has("level_%d" % (i + 1)) else ""
		lines.append("Level %d: %.2f s%s" % [i + 1, seconds, mark])
	var run_mark := "  (new best)" if Game.new_bests.has("run") else ""
	lines.append("Total: %.2f s%s" % [total, run_mark])
	summary.text = "\n".join(lines)
	back_button.pressed.connect(Game.go_to_title)
	back_button.grab_focus()
