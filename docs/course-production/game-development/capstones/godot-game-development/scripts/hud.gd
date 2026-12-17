class_name Hud
extends CanvasLayer
## Heads-up display: beacons as text, the level timer and a level banner.

@onready var root: Control = $Root
@onready var beacons_label: Label = $Root/Margin/Row/Beacons
@onready var time_label: Label = $Root/Margin/Row/Time
@onready var banner: Label = $Root/Banner


func _ready() -> void:
	root.theme = Game.ui_theme
	banner.hide()


func set_beacons(lit: int, total: int) -> void:
	beacons_label.text = "Beacons %d/%d" % [lit, total]


func set_time(seconds: float) -> void:
	time_label.text = "Time %.1f s" % seconds


func show_banner(text: String) -> void:
	banner.text = text
	banner.show()
	if Game.reduced_motion:
		get_tree().create_timer(2.0, false).timeout.connect(banner.hide)
		return
	banner.modulate.a = 0.0
	var tween := create_tween()
	tween.tween_property(banner, "modulate:a", 1.0, 0.3)
	tween.tween_interval(1.5)
	tween.tween_property(banner, "modulate:a", 0.0, 0.5)
	tween.tween_callback(banner.hide)
