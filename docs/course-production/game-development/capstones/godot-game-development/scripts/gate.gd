class_name ExitGate
extends Area2D
## The exit gate. Opens when the level says so; reports when the player enters.

signal entered

var is_open := false

@onready var state_label: Label = $StateLabel


func _ready() -> void:
	state_label.theme = Game.ui_theme
	body_entered.connect(_on_body_entered)
	_refresh()


func open() -> void:
	is_open = true
	_refresh()
	Game.play_chime(1.5)
	# The player may already be standing in the doorway.
	if has_overlapping_bodies():
		entered.emit()


func _on_body_entered(_body: Node2D) -> void:
	if is_open:
		entered.emit()


func _refresh() -> void:
	state_label.text = "OPEN" if is_open else "LOCKED"
	queue_redraw()


func _draw() -> void:
	var frame := Rect2(-16, -32, 32, 48)
	if is_open:
		draw_rect(frame, Color(0.95, 0.85, 0.5))
	else:
		draw_rect(frame, Color(0.5, 0.52, 0.6), false, 3.0)
		for x in [-8, 0, 8]:
			draw_line(Vector2(x, -32), Vector2(x, 16), Color(0.5, 0.52, 0.6), 3.0)
