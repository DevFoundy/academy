#!/bin/sh
# Run a command that can write only inside one throwaway folder, with no network.
#
#   scripts/sandbox-run.sh <folder> <command> [args...]
#
# Lesson code includes deliberately dangerous examples. NEVER run lesson code any other way:
# on 2026-12-23 an unsandboxed bulk run of a shell lesson deleted applications from the machine.
# macOS only (sandbox-exec). Elsewhere it refuses to run, so nothing falls back to running unprotected.
set -eu
[ "$#" -ge 2 ] || { echo "usage: sandbox-run.sh <folder> <command> [args...]" >&2; exit 64; }
dir=$(cd "$1" && pwd -P); shift
case "$dir" in
  /private/tmp/?*|/private/var/folders/?*) ;;
  *) echo "sandbox-run: the folder must be a temporary one, not $dir" >&2; exit 65 ;;
esac
[ -x /usr/bin/sandbox-exec ] || { echo "sandbox-run: no sandbox on this system; refusing to run" >&2; exit 69; }
cd "$dir"
mkdir -p "$dir/.home" "$dir/.tmp"
exec /usr/bin/env HOME="$dir/.home" TMPDIR="$dir/.tmp" /usr/bin/sandbox-exec -D DIR="$dir" -p '(version 1)
(allow default)
(deny network*)
(allow network* (local ip "localhost:*"))
(allow network* (remote ip "localhost:*"))
(deny file-write*)
(allow file-write* (subpath (param "DIR")))
(allow file-write-data (literal "/dev/null") (literal "/dev/zero") (literal "/dev/stdout") (literal "/dev/stderr") (literal "/dev/tty"))
(deny signal)
(allow signal (target same-sandbox))
(deny appleevent-send)' "$@"
