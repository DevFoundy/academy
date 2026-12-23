import fs from "node:fs"; import { execFileSync, spawnSync } from "node:child_process";
const G = process.argv[2]; const src = "proj"; const out = "wrapped";
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out + "/scenes", { recursive: true }); fs.mkdirSync(out + "/data"); fs.writeFileSync(out + "/data/caves.tres", "[gd_resource type=\"Resource\" format=3]\n\n[resource]\n");
fs.writeFileSync(out + "/project.godot", 'config_version=5\n[application]\nconfig/name="w"\n');
for (const s of ["spark", "level", "title", "player", "coin", "beacon", "results"]) fs.writeFileSync(`${out}/scenes/${s}.tscn`, '[gd_scene format=3]\n\n[node name="R" type="Node2D"]\n');
const files = fs.readdirSync(src).filter((f) => f.endsWith(".gd")).sort();
// Pass 1: copy class_name scripts as-is so shared types resolve.
const top = /^(\]|\}|\)|extends|class_name|func |static func|var |const |signal |enum |@|class |#|$)/;
const report = [];
for (const f of files) {
  let code = fs.readFileSync(`${src}/${f}`, "utf8").replace(/\r/g, "");
  const lines = code.split("\n");
  const hasExtends = /^extends /m.test(code);
  const loose = lines.filter((l) => l.trim() && !/^\s/.test(l) && !top.test(l));
  let base = /move_and_slide|is_on_floor|velocity\b|up_direction/.test(code) ? "CharacterBody2D" : /body_entered|area_entered|monitoring|collision_(mask|layer)/.test(code) ? "Area2D" : /grab_focus|add_theme|size_flags|\bControl\b/.test(code) ? "Control" : "Node2D";
  if (/class_name \w+\s*\n\s*extends Resource|extends Resource/.test(code)) base = "Resource";
  if (loose.length) {
    // wrap whole snippet in a function body (keep any var/func declarations at top level would be complex; indent everything)
    code = `func _snippet() -> void:\n` + lines.map((l) => (l.trim() ? "    " + l : l)).join("\n") + "\n";
  }
  if (!hasExtends) code = `extends ${base}\n` + code;
  const wrappedNote = [!hasExtends && `extends ${base}`, loose.length && "wrapped in func"].filter(Boolean).join(", ");
  const stubs = [];
  for (let iter = 0; iter < 8; iter++) {
    fs.writeFileSync(`${out}/${f}`, code + stubs.join(""));
    const r = spawnSync(G, ["--headless", "--path", out, "--check-only", "--script", `res://${f}`], { encoding: "utf8" });
    const errs = (r.stdout + r.stderr).split("\n").filter((l) => /SCRIPT ERROR/.test(l));
    if (!errs.length) { report.push({ f, ok: true, wrappedNote, stubs: stubs.map((s) => s.trim().split("\n")[0]) }); break; }
    let added = false;
    for (const e of errs) {
      let m;
      if ((m = e.match(/Function "(\w+)\(\)" not found in base self/))) { if (!stubs.some((s) => s.includes(`func ${m[1]}(`))) { stubs.push(`\nfunc ${m[1]}(...args: Array) -> Variant:\n    return null\n`); added = true; } }
      else if ((m = e.match(/Identifier "(\w+)" not declared/))) { if (!stubs.some((s) => s.includes(`var ${m[1]}`))) { stubs.push(`\nvar ${m[1]}\n`); added = true; } }
      else if ((m = e.match(/Could not find type "(\w+)"/))) { if (!stubs.some((s) => s.includes(`class ${m[1]}`))) { stubs.push(`\nclass ${m[1]} extends Resource:\n    var _x := 0\n`); added = true; } }
    }
    if (!added || iter === 7) { report.push({ f, ok: false, wrappedNote, stubs: stubs.map((s) => s.trim().split("\n")[0]), errs: errs.slice(0, 3) }); break; }
  }
}
fs.writeFileSync("report.json", JSON.stringify(report, null, 1));
for (const r of report) console.log(`${r.ok ? "OK  " : "FAIL"} ${r.f}${r.wrappedNote ? " [" + r.wrappedNote + "]" : ""}${r.stubs.length ? " stubs: " + r.stubs.join(" | ") : ""}${r.errs ? "\n      " + r.errs.join("\n      ") : ""}`);
console.log("ok", report.filter((r) => r.ok).length, "fail", report.filter((r) => !r.ok).length);
