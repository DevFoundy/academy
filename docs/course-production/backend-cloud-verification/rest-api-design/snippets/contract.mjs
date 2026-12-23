// contract.mjs: check real responses against the OpenAPI document.
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { Ajv2020 } from "ajv/dist/2020.js";

const doc = parse(readFileSync(new URL("./openapi.yaml", import.meta.url), "utf8"));
const ajv = new Ajv2020({ strict: false, allErrors: true });
ajv.addSchema({ $id: "openapi", components: doc.components });

export async function assertMatchesContract(response, path, method) {
  const spec = doc.paths[path][method].responses[String(response.status)];
  if (!spec) throw new Error(`${method} ${path}: status ${response.status} is not in the contract`);
  const [mediaType, { schema }] = Object.entries(spec.content ?? {})[0] ?? [null, {}];
  const contentType = (response.headers.get("content-type") || "").split(";")[0];
  if (mediaType && contentType !== mediaType) throw new Error(`expected ${mediaType}, got ${contentType}`);
  for (const name of Object.keys(spec.headers ?? {})) {
    if (!response.headers.has(name)) throw new Error(`missing header ${name}`);
  }
  if (schema) {
    const validate = ajv.compile({ $ref: `openapi${schema.$ref}` });
    if (!validate(await response.json())) throw new Error(ajv.errorsText(validate.errors));
  }
}
