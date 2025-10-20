import { create } from "storybook/theming/create";

export default create({
  base: "light",
  fontBase: '"Inter", "Pretendard", system-ui, sans-serif',
  fontCode: '"JetBrains Mono", monospace',

  brandTitle: "shadcn2 by uiwwsw",
  brandUrl: "https://uiwwsw.dev/shadcn2",
  brandTarget: "_self",

  colorPrimary: "#6252ff",
  colorSecondary: "#3ad0ff",

  appBg: "#f5f6ff",
  appContentBg: "#ffffff",
  appPreviewBg: "#10162f",
  appBorderColor: "#d0d4ff",
  appBorderRadius: 12,

  textColor: "#1d2340",
  textInverseColor: "#fdfdff",

  barTextColor: "#7a7f9b",
  barSelectedColor: "#6252ff",
  barHoverColor: "#3ad0ff",
  barBg: "#ffffff",

  inputBg: "#ffffff",
  inputBorder: "#8d84ff",
  inputTextColor: "#1d2340",
  inputBorderRadius: 8,
});
