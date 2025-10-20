// tailwind.config.cjs
const base = require("./tailwind.base.cjs");

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...base,
  content: ["./components/**/*.{ts,tsx}"],
};
