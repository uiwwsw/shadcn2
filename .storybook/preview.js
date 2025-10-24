import React from "react";
import "./dist/tailwind.css";
import "./storybook.css";
import { DocsContainer } from "@storybook/blocks";
import uiwwswTheme, { uiwwswThemeDark } from "./uiwwswTheme";

const ThemedDocsContainer = (props) => {
  const theme =
    props.context?.globals?.theme === "dark" ? uiwwswThemeDark : uiwwswTheme;
  return React.createElement(
    DocsContainer,
    { ...props, theme },
    props.children
  );
};
const backgroundValues = [
  { name: "Surface", value: "var(--sb-surface)" },
  { name: "Canvas", value: "var(--sb-canvas)" },
  { name: "Edge", value: "var(--sb-edge)" },
];
const preview = {
  parameters: {
    options: {
      storySort: (a, b) => {

const pinnedRoots = ["Changelog", "components", "hooks", "variables"];

function safeTitle(entry) {
  if (entry && typeof entry.title === "string") return entry.title;
  if (Array.isArray(entry)) {
    if (entry[1] && typeof entry[1].title === "string") return entry[1].title;
    if (entry[0] && typeof entry[0].title === "string") return entry[0].title;
  }
  if (entry && typeof entry === "object") {
    if (typeof entry?.meta?.title === "string") return entry.meta.title;
    if (typeof entry?.story?.title === "string") return entry.story.title;
  }
  return "";
}

function rootOf(title) {
  return (title || "").split("/")[0].trim();
}



        const ta = safeTitle(a);
        const tb = safeTitle(b);
        const ra = rootOf(ta);
        const rb = rootOf(tb);

        const ia = pinnedRoots.indexOf(ra);
        const ib = pinnedRoots.indexOf(rb);
        if (ia !== -1 || ib !== -1) {
          if (ia === -1) return 1;
          if (ib === -1) return -1;
          return ia - ib;
        }

        const isAChangelog = /^changelog$/i.test(ra);
        const isBChangelog = /^changelog$/i.test(rb);
        if (isAChangelog && !isBChangelog) return -1;
        if (!isAChangelog && isBChangelog) return 1;

        const va = ra.match(/^v(\d+)\.(\d+)\.(\d+)$/);
        const vb = rb.match(/^v(\d+)\.(\d+)\.(\d+)$/);
        if (va && vb) {
          for (let i = 1; i <= 3; i++) {
            const da = parseInt(va[i], 10);
            const db = parseInt(vb[i], 10);
            if (da !== db) return db - da;
          }
          return ta.localeCompare(tb, undefined, {
            numeric: true,
            sensitivity: "base",
          });
        }
        if (va && !vb) return -1;
        if (!va && vb) return 1;

        const rcmp = ra.localeCompare(rb, undefined, {
          numeric: true,
          sensitivity: "base",
        });
        if (rcmp !== 0) return rcmp;
        return ta.localeCompare(tb, undefined, {
          numeric: true,
          sensitivity: "base",
        });
      },
    },
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    backgrounds: {
      default: "Surface",
      values: backgroundValues,
    },
    docs: {
      container: ThemedDocsContainer,
      theme: uiwwswTheme,
    },
  },
  globalTypes: {
    theme: {
      name: "Theme",
      description: "@uiwwsw/shadcn2 global theme",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {

function applyThemeGlobals(mode) {
  if (typeof document === "undefined") return;
  const theme = mode === "dark" ? "dark" : "light";
  document.documentElement.dataset.sbTheme = theme;
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.body.dataset.sbTheme = theme;
  document.body.classList.toggle("dark", theme === "dark");
}

      const mode = context.globals?.theme ?? "light";
      applyThemeGlobals(mode);
      return Story();
    },
  ],
};

export default preview;
