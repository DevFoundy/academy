import { createHmac } from "node:crypto";
const [, , role, expOffset, secret = "dev-only-change-me", alg = "HS256"] = process.argv;
const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const h = b64u({ alg, typ: "JWT" });
const p = b64u({ sub: "user-42", role, exp: Math.floor(Date.now() / 1000) + Number(expOffset) });
const s = createHmac("sha256", secret).update(`${h}.${p}`).digest("base64url");
console.log(`${h}.${p}.${s}`);
