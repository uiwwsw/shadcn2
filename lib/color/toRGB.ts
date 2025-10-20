
import { parseOklab } from "./oklab";

/**
 * Convert a CSS color (hex/rgb/hsl) to sRGB [0..255]
 */
export function toRGB(color: string): { r: number; g: number; b: number } {
  const c = color.trim();
  if (c.startsWith("oklab(")) {
    return parseOklab(c);
  }
  // #RGB, #RRGGBB, #RRGGBBAA
  if (c.startsWith("#")) {
    const hex = c.slice(1);
    const n = hex.length;
    const [r, g, b] =
      n === 3
        ? [hex[0] + hex[0], hex[1] + hex[1], hex[2] + hex[2]]
        : [hex.slice(0, 2), hex.slice(2, 4), hex.slice(4, 6)];
    return { r: parseInt(r, 16), g: parseInt(g, 16), b: parseInt(b, 16) };
  }

  // rgb/rgba()
  const rgbMatch = c.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*[\d.]+\s*)?\)$/i
  );
  if (rgbMatch) {
    return { r: +rgbMatch[1], g: +rgbMatch[2], b: +rgbMatch[3] };
  }

  // hsl/hsla()
  const hslMatch = c.match(
    /^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/i
  );
  if (hslMatch) {
    const h = (+hslMatch[1] % 360) / 360;
    const s = +hslMatch[2] / 100;
    const l = +hslMatch[3] / 100;
    // hsl -> rgb
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const r = Math.round(hue2rgb(p, q, h + 1 / 3) * 255);
    const g = Math.round(hue2rgb(p, q, h) * 255);
    const b = Math.round(hue2rgb(p, q, h - 1 / 3) * 255);
    return { r, g, b };
  }

  throw new Error(`Unsupported color format: ${color}`);
}
