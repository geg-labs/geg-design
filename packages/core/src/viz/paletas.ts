/** Paletas de dados independentes da cor da marca, e checagem para daltonismo. */
import { contraste, gama, hexParaRgb, linear, oklch, paraOklch, rgbParaHex, type Hex } from '../cor/oklch';
import type { NomeTema } from '../tema/cores';

export interface InfoPaleta { nome: string; descricao?: string }
export const PALETAS_CATEGORICAS: Record<string, InfoPaleta & { h?: number[]; C?: number }> = {
  tinta: { nome: 'Tinta', descricao: 'Grafite, um vermelhão e um azul. Para destacar uma coisa por vez.' },
  atelie: { nome: 'Ateliê', descricao: '8 cores de luminosidade parecida; uso geral até 8 categorias.', h: [255, 40, 165, 330, 90, 295, 15, 205], C: 0.13 },
  sinal: { nome: 'Sinal', descricao: 'Saturada e nítida, para telas técnicas e muitos dados.', h: [245, 70, 350, 150, 195, 25], C: 0.16 },
  terra: { nome: 'Terra', descricao: 'Pouca saturação, quente; combina com interfaces orgânicas.', h: [150, 45, 85, 330, 220, 20], C: 0.085 },
};
export const PALETAS_SEQUENCIAIS: Record<string, InfoPaleta & { h: [number, number]; multi?: boolean; mono?: boolean }> = {
  petroleo: { nome: 'Petróleo', h: [215, 215] }, musgo: { nome: 'Musgo', h: [135, 135] }, ambar: { nome: 'Âmbar', h: [75, 60] },
  violeta: { nome: 'Violeta', h: [300, 300] }, aurora: { nome: 'Aurora', h: [95, 285], multi: true }, grafite: { nome: 'Grafite', h: [260, 260], mono: true },
};
export const PALETAS_DIVERGENTES: Record<string, InfoPaleta & { h: [number, number] }> = {
  'azul-laranja': { nome: 'Azul ↔ laranja', h: [250, 55] }, 'petroleo-magenta': { nome: 'Petróleo ↔ magenta', h: [205, 345] }, 'verde-roxo': { nome: 'Verde ↔ roxo', h: [150, 305] },
};

/** Cores categóricas, com contraste ≥ 3:1 contra a superfície. */
export function paletaCategorica(chave: string, modo: NomeTema, superficie: Hex): Hex[] {
  const p = PALETAS_CATEGORICAS[chave] ?? PALETAS_CATEGORICAS.atelie;
  const e = modo === 'escuro';
  if (!p.h) return [oklch(e ? 0.9 : 0.3, 0.012, 260), oklch(e ? 0.72 : 0.58, 0.17, 32), oklch(e ? 0.74 : 0.52, 0.12, 250), oklch(e ? 0.6 : 0.7, 0.01, 260)];
  return p.h.map((h) => {
    let L = e ? 0.75 : 0.58, x = oklch(L, p.C!, h);
    for (let i = 0; i < 16 && contraste(x, superficie) < 3; i++) { L += e ? 0.02 : -0.02; x = oklch(L, p.C!, h); }
    return x;
  });
}
/** 7 tons do claro ao intenso (no escuro, do escuro ao claro). */
export function paletaSequencial(chave: string, modo: NomeTema, n = 7): Hex[] {
  const p = PALETAS_SEQUENCIAIS[chave] ?? PALETAS_SEQUENCIAIS.petroleo, e = modo === 'escuro';
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), L = e ? 0.3 + t * 0.6 : 0.95 - t * 0.62, h = p.h[0] + (p.h[1] - p.h[0]) * t;
    const C = p.mono ? 0.01 + 0.012 * t : (0.02 + 0.13 * Math.sin(Math.PI * Math.min(1, t * 1.15) * 0.5 + 0.25 * Math.PI)) * (p.multi ? 1.05 : 1) * (t < 0.08 ? 0.4 : 1);
    return oklch(L, C, h);
  });
}
export function paletaDivergente(chave: string, modo: NomeTema, n = 7): Hex[] {
  const p = PALETAS_DIVERGENTES[chave] ?? PALETAS_DIVERGENTES['azul-laranja'], e = modo === 'escuro', m = (n - 1) / 2;
  return Array.from({ length: n }, (_, i) => {
    const t = (i - m) / m, a = Math.abs(t);
    if (!a) return oklch(e ? 0.34 : 0.95, 0.008, 260);
    return oklch(e ? 0.34 + a * 0.42 : 0.95 - a * 0.45, 0.03 + a * 0.12, t < 0 ? p.h[0] : p.h[1]);
  });
}

/** Simulação de daltonismo (Machado et al. 2009, severidade 1), em RGB linear. */
export const DALTONISMO = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
} as const;
export type TipoDaltonismo = keyof typeof DALTONISMO;
export function simularDaltonismo(hex: Hex, tipo: TipoDaltonismo): Hex {
  const c = hexParaRgb(hex).map(linear), m = DALTONISMO[tipo];
  return rgbParaHex(m.map((r) => gama(Math.min(1, Math.max(0, r[0] * c[0] + r[1] * c[1] + r[2] * c[2])))));
}
const lab = (hex: Hex) => { const [L, C, h] = paraOklch(hex); return [L, C * Math.cos((h * Math.PI) / 180), C * Math.sin((h * Math.PI) / 180)]; };
/** Menor distância OKLab entre pares (≥ 0,06 é distinguível com folga). */
export function distanciaMinima(cores: Hex[], tipo?: TipoDaltonismo): number {
  const c = tipo ? cores.map((x) => simularDaltonismo(x, tipo)) : cores;
  let d = 9;
  for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const A = lab(c[i]), B = lab(c[j]); d = Math.min(d, Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2])); }
  return d;
}
