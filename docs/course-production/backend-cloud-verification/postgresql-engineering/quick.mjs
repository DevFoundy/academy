// run sql blocks from given md bodies (wraps into fake course)
import { writeFileSync, readFileSync } from "node:fs";
const ids = process.argv.slice(2);
const c = { modules: [{ lessons: ids.map((id) => ({ id, body: readFileSync(`parts/bodies/${id}.md`, "utf8") })) }] };
writeFileSync("_quick.mjs", "export default " + JSON.stringify(c));
