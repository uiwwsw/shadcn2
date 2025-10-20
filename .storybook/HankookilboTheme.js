import { create } from "storybook/theming/create";

export default create({
  base: "light",
  // Typography
  fontBase: '"Open Sans", sans-serif',
  fontCode: "monospace",

  brandTitle: "@hk/weave-ui storybook",
  brandUrl: "https://aws-gitlab.hankookilbo.com/frontend/hk/weave-ui",
  // brandImage는 한국일보 CI 로고 이미지 URL 있으면 설정
  // 예: brandImage: 'https://…/hankookilbo-logo.png',
  brandTarget: "_self",

  // 주요 색상 (녹색 계열 활용)
  colorPrimary: "rgb(21,161,78)", // 짙은 녹색 (R21 G161 B78)
  colorSecondary: "rgb(0,86,64)", // 보조 녹색 계열 (R0 G86 B64)

  // UI 배경 / 경계 / 콘텐츠 배경 등
  appBg: "#ffffff",
  appContentBg: "#ffffff",
  appPreviewBg: "#ffffff",
  appBorderColor: "rgb(193,195,195)", // 연 회색 계열 (Cool Grey 40)
  appBorderRadius: 4,

  // 텍스트 색상
  textColor: "#10162F", // 이건 기본 어둡고 무난한 색
  textInverseColor: "#ffffff",

  // 툴바 색상
  barTextColor: "rgb(193,195,195)",
  barSelectedColor: "rgb(0,86,64)",
  barHoverColor: "rgb(0,86,64)",
  barBg: "#ffffff",

  // 입력 폼 색상 (Input 등)
  inputBg: "#ffffff",
  inputBorder: "rgb(21,161,78)",
  inputTextColor: "#10162F",
  inputBorderRadius: 2,
});
