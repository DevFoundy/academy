class_name ShakeCamera
extends Camera2D
## Screen shake that respects the player's screen-shake setting.

const MAX_SHAKE := 12.0
const DECAY := 30.0

var _shake := 0.0


func add_shake(amount: float) -> void:
	if not Game.screen_shake:
		return
	_shake = minf(_shake + amount, MAX_SHAKE)


func _process(delta: float) -> void:
	if _shake > 0.0:
		offset = Vector2(randf_range(-_shake, _shake), randf_range(-_shake, _shake))
		_shake = move_toward(_shake, 0.0, DECAY * delta)
	else:
		offset = Vector2.ZERO
