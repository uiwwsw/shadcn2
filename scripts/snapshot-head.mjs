// scripts/snapshot-head.mjs
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const storiesRoot = path.join(repoRoot, "stories");

const log = (m) => process.stderr.write(`[snapshot] ${m}\n`);
const pkgName = "@uiwwsw/shadcn2";

async function readJson(p) {
  return JSON.parse(await fsp.readFile(p, "utf8"));
}

async function rimraf(p) {
  await fsp.rm(p, { recursive: true, force: true });
}

async function ensureDir(p) {
  await fsp.mkdir(p, { recursive: true });
}

async function pathExists(p) {
  try {
    await fsp.access(p, fs.constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function copyDir(src, dst) {
  await ensureDir(dst);
  const ents = await fsp.readdir(src, { withFileTypes: true });
  await Promise.all(
    ents.map(async (e) => {
      const s = path.join(src, e.name);
      const d = path.join(dst, e.name);
      if (e.isDirectory()) {
        await copyDir(s, d);
      } else if (e.isFile()) {
        await ensureDir(path.dirname(d));
        await fsp.copyFile(s, d);
      }
    })
  );
}

function toAliasName(version) {
  // 0.2.0 -> v0_2_0
  const [ma = "0", mi = "0", pa = "0"] = String(version).split(".");
  return `v${ma}_${mi}_${pa}`;
}

/** JS/TS/MDX: import '@uiwwsw/shadcn2[/sub]' → '@uiwwsw/shadcn2_vM_m_p[/sub]' */
function replacePackageImports(code, aliasModule) {
  // 캡처: 앞따옴표, 서브패스(예: /globals.css) 포함
  const escaped = pkgName.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
  const pattern = `(['"])${escaped}(\/[^"'\\`]*?)?\\1`;
  const re = new RegExp(pattern, "g");
  return code.replace(re, (m, q, sub = "") => {
    return `${q}${pkgName}_${aliasModule}${sub}${q}`;
  });
}

/** CSS/SCSS: @import "@uiwwsw/shadcn2[/sub]"; 또는 @import url("@uiwwsw/shadcn2[/sub]"); */
function replacePackageCssAtImport(code, aliasModule) {
  const escaped = pkgName.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
  const re = new RegExp(`@import\\s+(?:url\\()?(['"])${escaped}(\/[^'\")\\s]*)?\\1\\)?\\s*;`, "g");
  return code.replace(re, (m, q, sub = "") => {
    return `@import ${q}${pkgName}_${aliasModule}${sub}${q};`;
  });
}

/**
 * title: "something" → title: "vX.Y.Z/something"
 * - 이미 vX.Y.Z/ 로 시작하거나 head/ 로 시작하면 스킵
 * - 작은따옴표/큰따옴표/백틱 모두 처리
 */
function prefixStoryTitle(code, folderName) {
  const re = /(\btitle\s*:\s*)(["'`])([^"'`]+)\2/g;
  return code.replace(re, (full, pre, quote, inner) => {
    const t = inner.trim();
    if (t.startsWith(`${folderName}/`) || /^head\//i.test(t)) {
      return full; // 이미 접두가 있으면 그대로
    }
    return `${pre}${quote}${folderName}/${t}${quote}`;
  });
}

async function rewriteImportsRecursively(folder, aliasModule, folderName) {
  // ✅ CSS/SCSS까지 포함해서 처리
  const exts = /\.(mdx|[cm]?[jt]sx?|css|scss)$/i;
  const ents = await fsp.readdir(folder, { withFileTypes: true });
  for (const e of ents) {
    const p = path.join(folder, e.name);
    if (e.isDirectory()) {
      await rewriteImportsRecursively(p, aliasModule, folderName);
    } else if (e.isFile() && exts.test(e.name)) {
      const raw = await fsp.readFile(p, "utf8");
      let next = raw;

      if (/\.(css|scss)$/i.test(e.name)) {
        // CSS/SCSS: @import 치환만 수행
        next = replacePackageCssAtImport(next, aliasModule);
      } else {
        // JS/TS/MDX: import 치환 + title 보정
        next = replacePackageImports(next, aliasModule);
        next = prefixStoryTitle(next, folderName);
      }

      if (next !== raw) {
        await fsp.writeFile(p, next, "utf8");
        log(`rewrite: ${path.relative(repoRoot, p)}`);
      }
    }
  }
}

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    log(`$ ${cmd} ${args.join(" ")}`);
    const cp = spawn(cmd, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
      ...opts,
    });
    cp.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} exited with code ${code}`));
    });
  });
}

function parsePackageManager(spec) {
  if (!spec || typeof spec !== "string") {
    return { name: "bun", version: null };
  }

  const [name, version] = spec.split("@", 2);
  if (!name) return { name: "bun", version: null };
  return { name, version: version || null };
}

async function runPrebuildStorybook(pmName) {
  switch (pmName) {
    case "bun":
      await run("bun", ["run", "prebuild-storybook"]);
      break;
    case "npm":
      await run("npm", ["run", "prebuild-storybook"]);
      break;
    case "pnpm":
      await run("pnpm", ["run", "prebuild-storybook"]);
      break;
    case "yarn":
      await run("yarn", ["run", "prebuild-storybook"]);
      break;
    default:
      throw new Error(`Unsupported package manager for prebuild: ${pmName}`);
  }
}

async function main() {
  const pkg = await readJson(path.join(repoRoot, "package.json"));
  const version = pkg.version;
  if (!version) throw new Error("package.json version not found");

  const folderName = `v${version}`; // e.g. v0.2.0
  const aliasModule = toAliasName(version); // e.g. v0_2_0
  const aliasPkg = `${pkgName}_${aliasModule}`; // e.g. @uiwwsw/shadcn2_v0_2_0

  const srcHead = path.join(storiesRoot, "head");
  const dstVer = path.join(storiesRoot, folderName);
  const sharedAssets = path.join(storiesRoot, "assets");
  const storybookDist = path.join(repoRoot, ".storybook", "dist");

  // 1) stories/head 복제 → stories/v{version}
  if (!fs.existsSync(srcHead)) {
    throw new Error(`Not found: ${path.relative(repoRoot, srcHead)}`);
  }

  const { name: pmName } = parsePackageManager(pkg.packageManager);

  // 1-a) Storybook Tailwind CSS 최신화
  log("building Storybook Tailwind CSS (prebuild-storybook)");
  await runPrebuildStorybook(pmName);
  if (!(await pathExists(storybookDist))) {
    throw new Error("Storybook dist not found after prebuild. Did the build succeed?");
  }

  await rimraf(dstVer);
  await copyDir(srcHead, dstVer);
  log(`copied: stories/head -> stories/${folderName}`);

  // 1-b) stories/assets 복제
  if (await pathExists(sharedAssets)) {
    const dstAssets = path.join(dstVer, "assets");
    await copyDir(sharedAssets, dstAssets);
    log(`copied: stories/assets -> stories/${folderName}/assets`);
  } else {
    log("info: stories/assets missing, skipping shared assets copy");
  }

  // 1-c) Storybook dist 복제 (예: tailwind.css)
  const dstStorybook = path.join(dstVer, "__storybook");
  await copyDir(storybookDist, dstStorybook);
  log(`copied: .storybook/dist -> stories/${folderName}/__storybook`);

  // 2) stories/v{version} 내부 import & title & CSS @import 치환
  await rewriteImportsRecursively(dstVer, aliasModule, folderName);

  // 3) npm 캐시 클리어 & alias 패키지 설치
  //    alias 문법: <alias>@npm:<real>@<version>
  const realPkg = pkgName;
  const aliasSpec = `${aliasPkg}@npm:${realPkg}@${version}`;

  switch (pmName) {
    case "bun": {
      try {
        await run("bun", ["pm", "cache", "clean"]);
      } catch (error) {
        log(`warn: bun cache clean failed (${error.message}). continuing.`);
      }
      await run("bun", ["add", "--dev", aliasSpec]);
      break;
    }
    case "npm":
      await run("npm", ["cache", "clean", "--force"]);
      await run("npm", ["i", "--save-dev", aliasSpec]);
      break;
    case "pnpm":
      await run("pnpm", ["store", "prune"]);
      await run("pnpm", ["add", "--save-dev", aliasSpec]);
      break;
    case "yarn":
      await run("yarn", ["cache", "clean"]);
      await run("yarn", ["add", "--dev", aliasSpec]);
      break;
    default:
      throw new Error(`Unsupported package manager: ${pmName}`);
  }

  log(`done: stories/${folderName}, installed ${aliasSpec}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
