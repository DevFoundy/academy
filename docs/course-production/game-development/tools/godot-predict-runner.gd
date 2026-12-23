extends SceneTree
func _initialize() -> void:
	var which: String = OS.get_cmdline_user_args()[0]
	var s: Script = load("res://%s.gd" % which)
	if which == "t1":
		var camp := Node.new(); camp.name = "Camp"; camp.set_script(s)
		var tent := Node.new(); tent.name = "Tent"; tent.set_script(s)
		var lamp := Node.new(); lamp.name = "Lamp"; lamp.set_script(s)
		var fire := Node.new(); fire.name = "Fire"; fire.set_script(s)
		tent.add_child(lamp); camp.add_child(tent); camp.add_child(fire)
		root.add_child(camp)
	else:
		var n := Node.new(); n.set_script(s); root.add_child(n)
	quit()
