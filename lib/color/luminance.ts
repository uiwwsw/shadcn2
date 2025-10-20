
/**
 * Relative luminance per WCAG 2.1
 * @see https://www.w3.org/TR/WCAG/#dfn-relative-luminance
 */
export function relativeLuminance({
  r,
  g,
  b,
}: {
  r: number;
  g: number;
  b: number;
}): number {
  const srgb = [r, g, b].map((v) => v / 255);
  const lin = srgb.map((v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  );
  const [R, G, B] = lin;
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}
