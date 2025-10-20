
import { relativeLuminance } from "./luminance";
import { toRGB } from "./toRGB";

/**
 * Compute contrast ratio of two colors (1..21).
 */
export function contrastRatio(fg: string, bg: string): number {
  const L1 = relativeLuminance(toRGB(fg));
  const L2 = relativeLuminance(toRGB(bg));
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
}
