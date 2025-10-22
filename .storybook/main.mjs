import { existsSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Storybook sometimes evaluates this file through loaders that transpile the
// module to CommonJS before execution. In that scenario, the generated output
// expects a global `require` to exist even though `.mjs` files normally don't
// expose one. We proactively install a compatible shim so the evaluation does
// not crash with "require is not defined" errors.
if (typeof globalThis.require !== "function") {
  globalThis.require = createRequire(import.meta.url);
}

const isProd =
  process.env.SB_MODE === "prod" || process.env.NODE_ENV === "production";

const EXT = "{mdx,js,jsx,mjs,ts,tsx}";

const __dirname = dirname(fileURLToPath(import.meta.url));
const storiesDir = resolve(__dirname, "../stories");

const hasVersionedStories = (() => {
  if (!existsSync(storiesDir)) {
    return false;
  }

  return readdirSync(storiesDir).some((entry) => {
    if (!entry.startsWith("v")) {
      return false;
    }

    const fullPath = join(storiesDir, entry);
    try {
      return statSync(fullPath).isDirectory();
    } catch {
      return false;
    }
  });
})();

// ✅ dev: stories 전체 / prod: v로 시작하는 폴더만 포함 (단, v 폴더가 없으면 전체 포함)
const prodStories = hasVersionedStories
  ? [`../stories/Changelog.mdx`, `../stories/v*/**/*.${EXT}`]
  : [`../stories/Changelog.mdx`, `../stories/**/*.${EXT}`];

const stories = isProd
  ? prodStories
  : ["../stories/Changelog.mdx", `../stories/**/*.${EXT}`]; // 전체

if (isProd) {
  // Vercel 빌드 로그에서 stories 경로를 바로 확인할 수 있도록 출력합니다.
  console.log("[storybook] Production stories glob:", stories);
}

export default {
  stories,
  staticDirs: ["../stories/assets"],
  framework: { name: "@storybook/react-vite", options: {} },
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-links",
    "@storybook/addon-styling-webpack",
  ],
  typescript: { reactDocgen: "react-docgen-typescript" },
  async viteFinal(config) {
    const { default: tsconfigPaths } = await import("vite-tsconfig-paths");

    const stripNextDirectivesPlugin = {
      name: "strip-next-directives",
      enforce: "pre",
      async transform(code, id) {
        if (!/\.(?:[cm]?jsx?|tsx?)$/.test(id)) {
          return null;
        }

        const directivesPattern = /^(\s*["']use (?:client|server)["'];?\s*)+/;
        const match = directivesPattern.exec(code);

        if (!match) {
          return null;
        }

        const { default: MagicString } = await import("magic-string");
        const ms = new MagicString(code);

        const replacement = match[0].replace(
          /(["'])use (?:client|server)\1;?/g,
          "void 0;"
        );

        ms.overwrite(match.index, match.index + match[0].length, replacement);

        return {
          code: ms.toString(),
          map: ms.generateMap({ hires: true }),
        };
      },
    };

    config.plugins = [
      stripNextDirectivesPlugin,
      ...(config.plugins ?? []),
      tsconfigPaths({ projects: ["tsconfig.json"] }),
    ];

    config.build = {
      ...config.build,
      sourcemap: false,
      rollupOptions: {
        ...(config.build?.rollupOptions ?? {}),
      },
    };

    const previousOnwarn = config.build.rollupOptions?.onwarn;

    config.build.rollupOptions.onwarn = (warning, defaultHandler) => {
      if (
        warning.code === "MODULE_LEVEL_DIRECTIVE" &&
        typeof warning.message === "string" &&
        warning.message.includes('"use client"')
      ) {
        return;
      }

      if (previousOnwarn) {
        previousOnwarn(warning, defaultHandler);
        return;
      }

      defaultHandler(warning);
    };

    return config;
  },
};
