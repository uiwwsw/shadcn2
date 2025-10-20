
import { contrastRatio } from "./contrast";

/**
 * Pick readable text color (black or white) against a background.
 * Prefers the one with higher contrast (ties -> black).
 */
export function readableTextOn(bg: string): "#000000" | "#FFFFFF" {
  const black = contrastRatio("#000", bg);
  const white = contrastRatio("#fff", bg);
  return black >= white ? "#000000" : "#FFFFFF";
}
