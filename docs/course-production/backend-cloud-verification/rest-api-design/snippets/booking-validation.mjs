// booking-validation.mjs: validate at the boundary, reject what you did not ask for.
import { z } from "zod";
import { HttpError } from "./http-helpers.mjs";

// Only fields the client may set. Server-owned fields such as
// status, priceCents and userId are deliberately absent.
export const CreateBooking = z.strictObject({
  eventId: z.string().regex(/^\d+$/),
  seats: z.int().min(1).max(10),
  note: z.string().max(280).optional(),
});

export function parseCreateBooking(body) {
  const result = CreateBooking.safeParse(body);
  if (result.success) return result.data;
  throw new HttpError(422, {
    title: "Unprocessable Content",
    detail: "The booking request has invalid or unexpected fields.",
    errors: result.error.issues.map((issue) => ({
      pointer: issue.path.map((p) => "/" + p).join(""), // "" means the whole body
      code: issue.code,
      ...(issue.code === "unrecognized_keys" ? { keys: issue.keys } : {}),
    })),
  });
}
