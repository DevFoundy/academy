import { readFileSync } from "node:fs";
export const B = (id) => readFileSync(new URL(`./bodies/${id}.md`, import.meta.url), "utf8").trim();
