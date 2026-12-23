import { once } from "node:events";
export async function start(server, port) {
  server.listen(port, "127.0.0.1");
  await once(server, "listening");
  return `http://127.0.0.1:${port}`;
}
export function stop(server) {
  return new Promise((r) => { server.closeAllConnections?.(); server.close(() => r()); });
}
