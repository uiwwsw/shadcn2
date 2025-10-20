import { access } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

const requiredArtifacts = [
  "dist/index.js",
  "dist/index.d.ts",
  "dist/globals.css"
];

async function ensureArtifacts() {
  await Promise.all(
    requiredArtifacts.map(async (relativePath) => {
      const targetPath = path.join(projectRoot, relativePath);
      await access(targetPath);
    })
  );
}

async function ensureModuleLoads() {
  const entryUrl = pathToFileURL(path.join(projectRoot, "dist/index.js"));
  await import(entryUrl.href);
}

try {
  await ensureArtifacts();
  await ensureModuleLoads();
  console.log("✅ smoke: build artifacts exist and entry module loads.");
} catch (error) {
  console.error("❌ smoke: build artifacts validation failed.");
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
