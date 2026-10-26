import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const outputDirectory = resolve("apps/web/dist/web/browser");
const rawApiUrl = process.env.API_URL?.trim();

if (!rawApiUrl) {
  throw new Error(
    "API_URL is required when building the production web application.",
  );
}

const parsed = new URL(rawApiUrl);
if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") {
  throw new Error("API_URL must use HTTPS outside local development.");
}

parsed.pathname = `${parsed.pathname.replace(/\/$/, "")}/api`.replace(
  "/api/api",
  "/api",
);
const apiUrl = parsed.toString().replace(/\/$/, "");
const config = `window.__PORTFOLIO_CONFIG__ = ${JSON.stringify({ apiUrl })};\n`;

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "config.js"), config, "utf8");
