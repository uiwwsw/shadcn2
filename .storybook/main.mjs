const isProd =
  process.env.SB_MODE === "prod" || process.env.NODE_ENV === "production";

const EXT = "{mdx,js,jsx,mjs,ts,tsx}";

// ✅ dev: stories 전체 / prod: v로 시작하는 폴더만 포함
const stories = isProd
  ? ["../stories/Changelog.mdx", `../stories/v*/**/*.${EXT}`] // v로 시작하는 폴더만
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
