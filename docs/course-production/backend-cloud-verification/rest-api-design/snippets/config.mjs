// config.mjs: read configuration once, from the environment, and fail fast.
export function loadConfig(env = process.env) {
  const port = Number(env.PORT ?? 8830);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT must be 1-65535");
  if (env.NODE_ENV === "production" && !env.JWT_SECRET) throw new Error("JWT_SECRET is required in production");
  return Object.freeze({
    port,
    dbPath: env.DB_PATH ?? ":memory:",
    jwtSecret: env.JWT_SECRET ?? "dev-only-change-me",
  });
}
