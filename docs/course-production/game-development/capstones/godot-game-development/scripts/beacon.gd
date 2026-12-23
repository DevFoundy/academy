class_name Beacon
extends Area2D
## A beacon lights when the player touches it. Layer 4 (pickups), mask 2 (player).
## The level counts lit beacons; the beacon only announces itself.

signal lit

var is_lit := false

@onready var state_label: Label = $StateLabel


func _ready() -> void:
	state_label.theme = Game.ui_theme
	body_entered.connect(_on_body_entered)


func _on_body_entered(_body: Node2D) -> void:
	if is_lit:
		return
	is_lit = true
	state_label.text = "LIT"
	queue_redraw()
	Game.play_chime(1.0)
	lit.emit()
	if not Game.reduced_motion:
		var tween := create_tween()
		tween.tween_property(self, "scale", Vector2(1.3, 1.3), 0.08)
		tween.tween_property(self, "scale", Vector2.ONE, 0.15)


func _draw() -> void:
	# Lit and unlit differ by shape (filled orb plus flame vs hollow ring) and by
	# the LIT label, not only by colour.
	if is_lit:
		draw_circle(Vector2.ZERO, 12.0, Color(1.0, 0.8, 0.35))
		draw_colored_polygon(PackedVector2Array([Vector2(-7, -9), Vector2(0, -28), Vector2(7, -9)]), Color(1.0, 0.55, 0.2))
	else:
		draw_arc(Vector2.ZERO, 12.0, 0.0, TAU, 32, Color(0.62, 0.65, 0.75), 3.0)
