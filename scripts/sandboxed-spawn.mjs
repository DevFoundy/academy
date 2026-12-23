// spawnSync for lesson code. On macOS the program runs inside sandbox-run.sh, so it can write only in a
// throwaway folder and has no internet. Elsewhere it runs only in CI, whose container is disposable.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SANDBOX = fileURLToPath(new URL("./sandbox-run.sh", import.meta.url));

export function sandboxedSpawn(cmd, args, options = {}) {
  if (process.platform !== "darwin") {
    if (!process.env.CI) throw new Error("Lesson code runs only in the macOS sandbox or in CI");
    return spawnSync(cmd, args, options);
  }
  const own = options.cwd ? null : mkdtempSync(path.join(tmpdir(), "lesson-"));
  try {
    return spawnSync(SANDBOX, [options.cwd || own, cmd, ...args], options);
  } finally {
    if (own) rmSync(own, { recursive: true, force: true });
  }
}
