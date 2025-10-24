import { create } from "@storybook/theming/create";

const shared = {
  brandTitle: "@uiwwsw/shadcn2 by uiwwsw",
  brandUrl: "https://uiwwsw.dev/shadcn2",
  brandTarget: "_self",
  fontBase: '"Inter", "Pretendard", system-ui, sans-serif',
  fontCode: '"JetBrains Mono", monospace',
  appBorderRadius: 12,
  inputBorderRadius: 8,
};

export const uiwwswThemeLight = create({
  base: "light",
  ...shared,
  colorPrimary: "#6252ff",
  colorSecondary: "#3ad0ff",
  appBg: "#f5f6ff",
  appContentBg: "#ffffff",
  appPreviewBg: "#10162f",
  appBorderColor: "#d0d4ff",
  textColor: "#1d2340",
  textInverseColor: "#fdfdff",
  barTextColor: "#7a7f9b",
  barSelectedColor: "#6252ff",
  barHoverColor: "#3ad0ff",
  barBg: "#ffffff",
  inputBg: "#ffffff",
  inputBorder: "#8d84ff",
  inputTextColor: "#1d2340",
});

export const uiwwswThemeDark = create({
  base: "dark",
  ...shared,
  colorPrimary: "#7c6bff",
  colorSecondary: "#57d9ff",
  appBg: "#0f1324",
  appContentBg: "#15192c",
  appPreviewBg: "#060912",
  appBorderColor: "#202642",
  textColor: "#e8ebff",
  textInverseColor: "#10162f",
  barTextColor: "#c1c6ef",
  barSelectedColor: "#7c6bff",
  barHoverColor: "#57d9ff",
  barBg: "#15192c",
  inputBg: "#15192c",
  inputBorder: "#363d67",
  inputTextColor: "#e8ebff",
});

export default uiwwswThemeLight;
