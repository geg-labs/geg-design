/** Conversões sRGB ↔ OKLCH e utilidades de contraste (WCAG 2.x). Sem dependências. */
export type Hex = string;

const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export const ehHex = (v: unknown): v is Hex => typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v);

export function hexParaRgb(h: Hex): [number, number, number] {
  const s = h.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255) as [number, number, number];
}
export function rgbParaHex(rgb: number[]): Hex {
  return '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
export const linear = lin;
export const gama = gam;

/** [L, C, h] em OKLCH. */
export function paraOklch(hex: Hex): [number, number, number] {
  const [r, g, b] = hexParaRgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}
function oklchRgb(L: number, C: number, h: number): number[] {
  const a = C * Math.cos((h * Math.PI) / 180), b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
/** OKLCH → hex, reduzindo o croma até caber no sRGB. */
export function oklch(L: number, C: number, h: number): Hex {
  let rgb = oklchRgb(L, C, h);
  for (let i = 0; i < 60 && rgb.some((c) => c < -1e-4 || c > 1 + 1e-4); i++) { C *= 0.95; rgb = oklchRgb(L, C, h); }
  return rgbParaHex(rgb.map(gam));
}
export function luminancia(hex: Hex): number {
  const [r, g, b] = hexParaRgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Razão de contraste WCAG entre duas cores hex. */
export function contraste(a: Hex, b: Hex): number {
  const x = luminancia(a), y = luminancia(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
/** Mistura linear em sRGB (t = 0 → a, 1 → b). */
export function misturar(a: Hex, b: Hex, t: number): Hex {
  const A = hexParaRgb(a), B = hexParaRgb(b);
  return rgbParaHex(A.map((v, i) => v + (B[i] - v) * t));
}
export function rgba(hex: Hex, alfa: number): string {
  const [r, g, b] = hexParaRgb(hex).map((v) => Math.round(v * 255));
  return `rgb(${r} ${g} ${b} / ${alfa})`;
}
