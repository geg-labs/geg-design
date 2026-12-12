/** Escalas, formatação e caminhos dos gráficos. Puro, sem DOM. */
export type Ponto = readonly [number, number];
const f1 = (x: number) => (+x).toFixed(1);

/** Máximo "redondo" e passo para n divisões. */
export function maximoBonito(max: number, n = 4): { passo: number; max: number } {
  if (!(max > 0)) return { passo: 1, max: n };
  const bruto = max / n, p = 10 ** Math.floor(Math.log10(bruto)), m = bruto / p;
  const passo = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  return { passo, max: Math.ceil(max / passo) * passo };
}
/** Número em pt-BR (ou outro idioma). */
/**
 * Número formatado. Em pt-BR não depende de Intl (o Hermes e alguns navegadores variam):
 * milhar com ponto, decimal com vírgula. Outros idiomas usam toLocaleString.
 */
export function formatarNumero(v: number, casas = 0, idioma = 'pt-BR'): string {
  if (idioma !== 'pt-BR') return Number(v).toLocaleString(idioma, { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const n = Number(v); if (!Number.isFinite(n)) return String(n);
  const [int, dec] = Math.abs(n).toFixed(casas).split('.');
  const neg = n < 0 && Number(Math.abs(n).toFixed(casas)) !== 0;
  return (neg ? '-' : '') + int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (dec ? ',' + dec : '');
}
export const formatarSinal = (v: number, idioma = 'pt-BR') => (v > 0 ? '+' : v < 0 ? '−' : '') + formatarNumero(Math.abs(v), 0, idioma);

export const caminhoReto = (P: Ponto[]) => 'M' + P.map((p) => f1(p[0]) + ' ' + f1(p[1])).join('L');
export function caminhoDegrau(P: Ponto[]) {
  let d = `M${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 1; i < P.length; i++) { const xm = (P[i - 1][0] + P[i][0]) / 2; d += `H${f1(xm)}V${f1(P[i][1])}`; }
  return d + `H${f1(P[P.length - 1][0])}`;
}
/** Monótona (Fritsch–Carlson): nunca passa dos dados, sem "barriga" entre pontos. */
export function caminhoMonotono(P: Ponto[]) {
  const n = P.length; if (n < 3) return caminhoReto(P);
  const dx: number[] = [], dy: number[] = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = P[i + 1][0] - P[i][0]; dy[i] = (P[i + 1][1] - P[i][1]) / dx[i]; }
  const t = [dy[0]];
  for (let i = 1; i < n - 1; i++) t[i] = dy[i - 1] * dy[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / dy[i - 1] + (dx[i] + 2 * dx[i - 1]) / dy[i]);
  t[n - 1] = dy[n - 2];
  let d = `M${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += `C${f1(P[i][0] + h)} ${f1(P[i][1] + h * t[i])} ${f1(P[i + 1][0] - h)} ${f1(P[i + 1][1] - h * t[i + 1])} ${f1(P[i + 1][0])} ${f1(P[i + 1][1])}`; }
  return d;
}
/** Arco de círculo (ângulos em radianos, 0 = topo, sentido horário). */
export function caminhoArco(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${f1(x0)} ${f1(y0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${f1(x1)} ${f1(y1)}`;
}
/** Retângulo com topo arredondado (barras). */
export function caminhoBarra(x: number, y: number, w: number, h: number, r: number) {
  if (!r || h < 1) return `M${f1(x)} ${f1(y + h)}V${f1(y)}H${f1(x + w)}V${f1(y + h)}Z`;
  r = Math.min(r, w / 2, h);
  return `M${f1(x)} ${f1(y + h)}V${f1(y + r)}Q${f1(x)} ${f1(y)} ${f1(x + r)} ${f1(y)}H${f1(x + w - r)}Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + r)}V${f1(y + h)}Z`;
}
