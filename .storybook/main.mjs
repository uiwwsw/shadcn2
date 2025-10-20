const isProd =
  process.env.SB_MODE === "prod" || process.env.NODE_ENV === "production";

const EXT = "{mdx,js,jsx,mjs,ts,tsx}";

// ✅ dev: stories 전체 / prod: v로 시작하는 폴더만 포함
const stories = isProd
  ? ["../stories/Changelog.mdx", `../stories/v*/**/*.${EXT}`] // v로 시작하는 폴더만
  : ["../stories/Changelog.mdx", `../stories/**/*.${EXT}`]; // 전체

export default {
  stories,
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
