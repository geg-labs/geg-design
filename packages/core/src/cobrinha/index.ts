/**
 * A cobrinha: geometria das ondas da identidade. Tudo gera strings de caminho SVG,
 * usadas igual por <svg> (web) e react-native-svg (native).
 */
import type { PosicaoCobrinha } from '../perfil/tipos';

/** Comprimento de onda padrão (px) e amplitude padrão das ondas de progresso. */
export const ONDA = { comprimento: 12, amplitude: 2, traco: 3 } as const;

/** Onda senoidal de x0 a x1 em torno de y. `fase` desloca a onda (para animar). */
export function caminhoOnda(x0: number, x1: number, y: number, amplitude: number = ONDA.amplitude, comprimento: number = ONDA.comprimento, fase = 0, passo = 1.5): string {
  let d = '';
  for (let x = x0; x <= x1 + 0.01; x += passo) d += (d ? ' L' : 'M') + x.toFixed(1) + ' ' + (y + amplitude * Math.sin(((x + fase) / comprimento) * 2 * Math.PI)).toFixed(2);
  return d;
}
/** Amplitude da onda "que assenta": diminui até 0 ao chegar em 100%. */
export const amplitudeAssenta = (progresso: number, amplitude: number = ONDA.amplitude) => amplitude * Math.min(1, (1 - progresso) / 0.45);

/** Anel ondulado: círculo de raio r com n ondas de amplitude a. */
export function caminhoAnelOndulado(c: number, r: number, n: number, a: number): string {
  let d = '';
  for (let i = 0; i <= 240; i++) { const t = (i / 240) * 2 * Math.PI, rr = r + a * Math.sin(n * t); d += (i ? ' L' : 'M') + (c + rr * Math.sin(t)).toFixed(2) + ' ' + (c - rr * Math.cos(t)).toFixed(2); }
  return d + 'Z';
}

/** Os três traços da cobrinha do cabeçalho, desenhados numa caixa 412 × 212. */
export const TRACOS_CABECALHO = {
  caixa: [412, 212] as const,
  a: 'M-30 70C40 20 100 120 180 70C260 20 320 0 440 70',
  b: 'M200 186C260 126 320 226 440 146',
  c: 'M-20 176C40 136 80 206 140 166',
  linha: { caixa: [412, 40] as const, d: 'M-30 30C40 6 100 50 180 28C260 8 320 2 440 28' },
};
export interface TracoCobrinha { d: string; largura: number; opacidade: number; transformar?: string }

/**
 * Traços da cobrinha do cabeçalho para uma posição. `opacidade` e `traco` vêm do tema
 * (tema.cobrinha.opacidade / tema.cobrinha.traco). Use viewBox 0 0 412 212 (ou 412 40 para "linha").
 */
export function tracosCobrinha(posicao: PosicaoCobrinha, opacidade: number, traco: number): { caixa: readonly [number, number]; tracos: TracoCobrinha[] } {
  const T = TRACOS_CABECALHO;
  if (posicao === 'nenhuma') return { caixa: T.caixa, tracos: [] };
  if (posicao === 'linha') return { caixa: T.linha.caixa, tracos: [{ d: T.linha.d, largura: 2.5 * traco, opacidade: Math.min(1, opacidade * 8) }] };
  if (posicao === 'canto') return { caixa: T.caixa, tracos: [
    { d: T.a, largura: 34 * traco, opacidade: opacidade * 1.3, transformar: 'translate(220 -20) scale(.62)' },
    { d: T.b, largura: 34 * traco, opacidade, transformar: 'translate(220 -20) scale(.62) translate(-60 -70)' },
  ] };
  if (posicao === 'base') return { caixa: T.caixa, tracos: [
    { d: T.a, largura: 34 * traco, opacidade: opacidade * 1.2, transformar: 'translate(0 118)' },
    { d: T.c, largura: 30 * traco, opacidade, transformar: 'translate(250 -40)' },
  ] };
  return { caixa: T.caixa, tracos: [
    { d: T.a, largura: 34 * traco, opacidade },
    { d: T.b, largura: 34 * traco, opacidade: opacidade * 0.9 },
    { d: T.c, largura: 30 * traco, opacidade: opacidade * 0.8 },
  ] };
}
/** Duas faixas onduladas do ícone de app (forma "casa"), numa caixa 40 × 40, em branco. */
export const FAIXAS_ICONE: TracoCobrinha[] = [
  { d: 'M-4 12C4 6 10 18 20 12S34 4 44 12', largura: 6, opacidade: 0.12 },
  { d: 'M-4 34C6 28 14 40 24 33S38 28 44 32', largura: 6, opacidade: 0.1 },
];
/** Marca de confirmação usada no sucesso (viewBox 24). */
export const CHECK = 'M7 12.5l3.2 3.2L17 9';
