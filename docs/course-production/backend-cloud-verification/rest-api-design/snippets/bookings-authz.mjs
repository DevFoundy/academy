// bookings-authz.mjs: object-level and function-level checks in every handler.
import { createServer } from "node:http";
import { send, problem, withErrors, HttpError } from "./http-helpers.mjs";

export function createBookingsServer({ db, authenticate }) {
  const findOwnBooking = db.prepare(
    "SELECT id, event_id AS eventId, seats, status FROM bookings WHERE id = ? AND user_id = ?",
  );
  const deleteEvent = db.prepare("DELETE FROM events WHERE id = ?");

  return createServer(withErrors(async (req, res) => {
    const user = await authenticate(req); // throws 401 if there is no valid identity
    const { pathname } = new URL(req.url, "http://localhost");

    let m = pathname.match(/^\/bookings\/(\d+)$/);
    if (m && req.method === "GET") {
      // Object-level check (API1:2023) inside the query itself:
      // another user's booking is indistinguishable from a missing one.
      const booking = findOwnBooking.get(m[1], user.id);
      if (!booking) return problem(res, 404, { title: "Not Found" });
      return send(res, 200, booking);
    }

    m = pathname.match(/^\/admin\/events\/(\d+)$/);
    if (m && req.method === "DELETE") {
      // Function-level check (API5:2023): the route exists, the caller may not use it.
      if (user.role !== "admin") throw new HttpError(403, { title: "Forbidden" });
      deleteEvent.run(m[1]);
      return send(res, 204);
    }
    return problem(res, 404, { title: "Not Found" });
  }));
}
