// tsdown.config.ts
import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"], // ✅ ESM only
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  platform: "browser", // ✅ 브라우저 타깃 (node:module 같은 주입 방지)
  minify: false,
  external: (id) =>
    id === "@emotion/is-prop-valid" ||
    id.startsWith("react") ||
    id.startsWith("motion") ||
    id.startsWith("framer-motion"),
});
