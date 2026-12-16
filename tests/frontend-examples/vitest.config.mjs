import { defineConfig } from "vitest/config";
export default defineConfig({ test: { environment: "jsdom", include: ["specs/**/*.test.{ts,tsx,mjs}"] } });
