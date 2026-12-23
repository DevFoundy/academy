import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { parseCreateBooking } from "../snippets/booking-validation.mjs";
import { readJson, send, withErrors } from "../snippets/http-helpers.mjs";
import { assertMatchesContract } from "../snippets/contract.mjs";
import { start, stop } from "./_util.mjs";

let drift = false;
const server = createServer(withErrors(async (req, res) => {
  const input = parseCreateBooking(await readJson(req));
  const booking = { id: "1", ...input, status: drift === "enum" ? "CONFIRMED" : "confirmed" };
  send(res, 201, booking, drift === "header" ? {} : { Location: "/bookings/1" });
}));
const base = await start(server, 8830);
after(() => stop(server));
const post = (body) => fetch(base + "/bookings", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

test("201 and 422 responses match the contract", async () => {
  await assertMatchesContract(await post({ eventId: "7", seats: 2 }), "/bookings", "post");
  await assertMatchesContract(await post({ eventId: "7", seats: 2, role: "admin" }), "/bookings", "post");
});
test("drift is caught: wrong enum value and missing Location", async () => {
  drift = "header";
  await assert.rejects(assertMatchesContract(await post({ eventId: "7", seats: 2 }), "/bookings", "post"), /missing header Location/);
  drift = "enum";
  await assert.rejects(assertMatchesContract(await post({ eventId: "7", seats: 2 }), "/bookings", "post"), /allowed values/);
});
test("undocumented status is caught", async () => {
  drift = false;
  const r = await fetch(base + "/bookings", { method: "POST", headers: { "content-type": "text/plain" }, body: "x" });
  await assert.rejects(assertMatchesContract(r, "/bookings", "post"), /415 is not in the contract/);
});
