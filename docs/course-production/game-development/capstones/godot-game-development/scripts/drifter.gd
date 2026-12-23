extends CharacterBody2D
## A patrolling hazard. Body: layer 3 (hazards), mask 1 (world).
## Its Hitbox Area2D scans layer 2 so it only reacts to the player.

@export var speed := 70.0

var direction := 1.0

@onready var ledge_ray: RayCast2D = $LedgeRay
@onready var hitbox: Area2D = $Hitbox
@onready var body_shape: Polygon2D = $Body


func _ready() -> void:
	hitbox.body_entered.connect(_on_hitbox_body_entered)


func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity += get_gravity() * delta
	velocity.x = direction * speed
	move_and_slide()
	var at_ledge := is_on_floor() and not ledge_ray.is_colliding()
	if is_on_wall() or at_ledge:
		_turn_around()


func _turn_around() -> void:
	direction = -direction
	ledge_ray.position.x = -ledge_ray.position.x
	ledge_ray.force_raycast_update()
	body_shape.scale.x = direction


func _on_hitbox_body_entered(body: Node2D) -> void:
	# Deferred: this signal fires during the physics step, so move the player
	# after the step has finished.
	if body.has_method("respawn"):
		body.call_deferred("respawn")
