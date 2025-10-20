
/**
 * Convert Oklab to sRGB
 * @param l Lightness [0..1]
 * @param a a-axis
 * @param b b-axis
 * @returns RGB {r,g,b} in 0..255
 */
export function oklabToRGB(l: number, a: number, b: number) {
  // 1. Oklab → LMS
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const l3 = l_ ** 3;
  const m3 = m_ ** 3;
  const s3 = s_ ** 3;

  // 2. LMS → Linear RGB
  let r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  let g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  let b2 = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

  // 3. Linear RGB → sRGB (gamma correction)
  const encode = (c: number) =>
    c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;

  r = Math.min(Math.max(0, encode(r)), 1);
  g = Math.min(Math.max(0, encode(g)), 1);
  b2 = Math.min(Math.max(0, encode(b2)), 1);

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b2 * 255),
  };
}

/**
 * Parse CSS oklab() string → RGB
 * Example: oklab(0.205 0 0 / 0.9)
 */
export function parseOklab(color: string) {
  const match = color.match(
    /^oklab\(\s*([\d.]+)\s+([\d.\-]+)\s+([\d.\-]+)(?:\s*\/\s*([\d.]+))?\)$/
  );
  if (!match) throw new Error("Invalid oklab format: " + color);

  const l = parseFloat(match[1]);
  const a = parseFloat(match[2]);
  const b = parseFloat(match[3]);
  const alpha = match[4] ? parseFloat(match[4]) : 1;

  const rgb = oklabToRGB(l, a, b);
  return { ...rgb, alpha };
}
