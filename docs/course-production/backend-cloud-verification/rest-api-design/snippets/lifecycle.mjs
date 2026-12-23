// lifecycle.mjs: health, readiness and graceful shutdown.
import { createServer } from "node:http";
import { send } from "./http-helpers.mjs";

export function createApp({ db, handler, drainMs = 5000 }) {
  let shuttingDown = false;

  const server = createServer((req, res) => {
    if (req.url === "/healthz") return send(res, 200, { status: "ok" }); // the process is alive
    if (req.url === "/readyz") {
      if (shuttingDown) return send(res, 503, { status: "draining" });
      try {
        db.prepare("SELECT 1").get(); // can we reach our dependencies?
        return send(res, 200, { status: "ready" });
      } catch {
        return send(res, 503, { status: "unavailable" });
      }
    }
    return handler(req, res);
  });

  async function shutdown() {
    shuttingDown = true; // readiness now fails, so the load balancer stops routing here
    await new Promise((r) => setTimeout(r, drainMs)); // give it time to notice
    await new Promise((resolve) => {
      server.close(resolve); // stop accepting; wait for in-flight requests
      server.closeIdleConnections(); // drop idle keep-alive sockets now
    });
    db.close();
  }
  return { server, shutdown };
}

// In the entry file:
//   const { server, shutdown } = createApp({ db, handler });
//   server.listen(config.port);
//   process.once("SIGTERM", () => shutdown().then(() => process.exit(0)));
