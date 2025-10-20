
import { relativeLuminance } from "./luminance";
import { toRGB } from "./toRGB";

/**
 * Decide if a color is dark using luminance threshold 0.179 (≈ mid-point for WCAG contrast with white/black).
 * @example isDark('#333') // true
 */
export function isDark(color: string): boolean {
  const lum = relativeLuminance(toRGB(color));
  return lum <= 0.179;
}
