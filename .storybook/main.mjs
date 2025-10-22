import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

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
    config.plugins = [
      ...(config.plugins ?? []),
      tsconfigPaths({ projects: ["tsconfig.json"] }),
    ];
    return config;
  },
};
