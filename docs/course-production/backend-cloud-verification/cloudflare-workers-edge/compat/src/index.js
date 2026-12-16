import { Buffer } from "node:buffer";
import { DurableObject } from "cloudflare:workers";
export class Room extends DurableObject {
  async hi() { return this.ctx.storage.sql.exec("SELECT 'hi' AS g").one().g; }
}
let counter = 0; // module-scope state: NOT reliable across requests in production
export default {
  async fetch(request, env) {
    counter++;
    return Response.json({
      b64: Buffer.from("edge").toString("base64"),
      room: await env.ROOM.getByName("lobby").hi(),
      counter,
    });
  },
};
