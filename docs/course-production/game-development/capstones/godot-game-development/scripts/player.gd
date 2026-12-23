class_name Lamplighter
extends CharacterBody2D
## The lamplighter. Layer 2 (player), mask 1 (world).

const SPEED := 220.0
const ACCELERATION := 1600.0
const JUMP_VELOCITY := -480.0

var spawn_point := Vector2.ZERO
var fall_limit := 10000.0

@onready var camera: ShakeCamera = $Camera2D


func _ready() -> void:
	add_to_group("player")


func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity += get_gravity() * delta
	if Input.is_action_just_pressed("jump") and is_on_floor():
		velocity.y = JUMP_VELOCITY
	var direction := Input.get_axis("move_left", "move_right")
	velocity.x = move_toward(velocity.x, direction * SPEED, ACCELERATION * delta)
	move_and_slide()
	if global_position.y > fall_limit:
		respawn()


## Sends the player back to the level start. Called by hazards and pits.
func respawn() -> void:
	global_position = spawn_point
	velocity = Vector2.ZERO
	camera.reset_smoothing()
	camera.add_shake(10.0)
