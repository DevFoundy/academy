/*
 * Lazy course loading. Course files are ES modules under content/courses/;
 * each is fetched only when a learner opens that course.
 */
import { CATALOG } from "./catalog.generated.js";
import { isSlug } from "../core/schema.js";

export { CATALOG };
export const CATALOG_BY_ID = new Map(CATALOG.map((c) => [c.id, c]));
export const PUBLISHED = CATALOG.filter((c) => c.status === "published");

const cache = new Map();

export class CourseNotFound extends Error {}

/** Load full content for a published course. Throws CourseNotFound for unknown/draft ids. */
export function loadCourse(id) {
  if (!isSlug(id) || !CATALOG_BY_ID.has(id) || CATALOG_BY_ID.get(id).status !== "published") return Promise.reject(new CourseNotFound(id));
  if (!cache.has(id)) {
    const url = new URL(`../../content/courses/${id}.js`, import.meta.url);
    cache.set(
      id,
      import(url.href).then(
        (m) => m.default,
        (e) => {
          cache.delete(id);
          throw e;
        },
      ),
    );
  }
  return cache.get(id);
}
