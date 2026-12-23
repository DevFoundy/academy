extends Node2D
## Builds a level from Game.LEVELS text rows, counts beacons and opens the gate.

const TILE := 32
const BEACON_SCENE := preload("res://scenes/beacon.tscn")
const DRIFTER_SCENE := preload("res://scenes/drifter.tscn")
const GATE_SCENE := preload("res://scenes/gate.tscn")

var beacons_total := 0
var beacons_lit := 0
var elapsed := 0.0
var finished := false
var gate: ExitGate

@onready var ground: TileMapLayer = $Ground
@onready var player: Lamplighter = $Player
@onready var hud: Hud = $HUD


func _ready() -> void:
	ground.tile_set = _build_tile_set()
	var rows := Game.get_level_rows()
	_build(rows)
	var size := Vector2i(rows[0].length() * TILE, rows.size() * TILE)
	player.fall_limit = size.y + TILE * 2
	player.camera.limit_left = 0
	player.camera.limit_top = 0
	player.camera.limit_right = size.x
	player.camera.limit_bottom = size.y
	hud.set_beacons(0, beacons_total)
	hud.show_banner("Level %d/%d: %s" % [Game.current_level + 1, Game.LEVELS.size(), Game.LEVEL_NAMES[Game.current_level]])


func _process(delta: float) -> void:
	# Stops automatically while the tree is paused (this node inherits Pausable).
	if not finished:
		elapsed += delta
		hud.set_time(elapsed)


func _build(rows: PackedStringArray) -> void:
	for y in rows.size():
		var row := rows[y]
		for x in row.length():
			var cell := Vector2i(x, y)
			var pos := ground.map_to_local(cell)
			match row[x]:
				"#":
					ground.set_cell(cell, 0, Vector2i.ZERO)
				"P":
					player.position = pos
					player.spawn_point = pos
				"B":
					var beacon: Beacon = BEACON_SCENE.instantiate()
					beacon.position = pos
					add_child(beacon)
					beacon.lit.connect(_on_beacon_lit)
					beacons_total += 1
				"D":
					var drifter: Node2D = DRIFTER_SCENE.instantiate()
					drifter.position = pos
					add_child(drifter)
				"G":
					gate = GATE_SCENE.instantiate()
					gate.position = pos
					add_child(gate)
					gate.entered.connect(_on_gate_entered)


## One solid tile, drawn into an Image at run time so the project has no image files.
func _build_tile_set() -> TileSet:
	var tile_set := TileSet.new()
	tile_set.tile_size = Vector2i(TILE, TILE)
	tile_set.add_physics_layer()
	tile_set.set_physics_layer_collision_layer(0, 1)  # layer 1: world
	tile_set.set_physics_layer_collision_mask(0, 0)

	var image := Image.create_empty(TILE, TILE, false, Image.FORMAT_RGBA8)
	image.fill(Color(0.2, 0.22, 0.3))
	image.fill_rect(Rect2i(0, 0, TILE, 4), Color(0.45, 0.5, 0.62))

	var source := TileSetAtlasSource.new()
	source.texture = ImageTexture.create_from_image(image)
	source.texture_region_size = Vector2i(TILE, TILE)
	source.create_tile(Vector2i.ZERO)
	tile_set.add_source(source, 0)

	var data := source.get_tile_data(Vector2i.ZERO, 0)
	var h := TILE / 2.0
	data.add_collision_polygon(0)
	data.set_collision_polygon_points(0, 0, PackedVector2Array([
		Vector2(-h, -h), Vector2(h, -h), Vector2(h, h), Vector2(-h, h),
	]))
	return tile_set


func _on_beacon_lit() -> void:
	beacons_lit += 1
	hud.set_beacons(beacons_lit, beacons_total)
	if beacons_lit == beacons_total and gate:
		gate.open()


func _on_gate_entered() -> void:
	if finished:
		return
	finished = true
	# Deferred so the scene is not swapped in the middle of a physics callback.
	Game.complete_level.call_deferred(elapsed)
