/**
 * Gera os papéis de cor dos temas claro e escuro a partir da cor da marca.
 * Porte exato do motor do playground (mesmos números), para que o perfil exportado
 * gere aqui as mesmas cores vistas lá.
 */
import { contraste, misturar, oklch, paraOklch, rgba, type Hex } from '../cor/oklch';

export type NomeTema = 'claro' | 'escuro';
export type Neutros = 'tingidos' | 'fixos';

/** Papéis de cor. Todos existem nos dois temas. */
export const PAPEIS_COR = {
  neutros: ['fundo', 'superficie', 'superficie-2', 'texto', 'texto-2', 'contorno', 'contorno-forte', 'borda-controle', 'neutro-tonal', 'esqueleto', 'trilho', 'interruptor-off'],
  marca: ['primaria', 'primaria-hover', 'primaria-pressionada', 'sobre-primaria', 'primaria-suave', 'sobre-primaria-suave', 'primaria-sutil', 'primaria-texto', 'foco', 'bolinha-ligada'],
  cabecalho: ['cabecalho-inicio', 'cabecalho-fim', 'sobre-cabecalho', 'cabecalho-chip-tonal', 'cabecalho-chip-borda', 'cabecalho-chip-fundo', 'cabecalho-chip-texto', 'icone-inicio', 'icone-fim'],
  funcionais: ['sucesso', 'sucesso-suave', 'sobre-sucesso-suave', 'aviso', 'aviso-suave', 'sobre-aviso-suave', 'erro', 'erro-suave', 'sobre-erro', 'sobre-erro-suave', 'info', 'info-suave', 'sobre-info-suave'],
  efeitos: ['sombra-superficie', 'borda-superficie', 'sombra-menu', 'veu'],
} as const;
export type PapelCor = (typeof PAPEIS_COR)[keyof typeof PAPEIS_COR][number];
export type CoresTema = Record<PapelCor, string>;
export const TODOS_PAPEIS: PapelCor[] = Object.values(PAPEIS_COR).flat() as PapelCor[];

const N = 21;
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const LS = [0.975, 0.945, 0.895, 0.83, 0.75, 0.67, 0.585, 0.505, 0.425, 0.345, 0.27];
const CF = [0.12, 0.25, 0.5, 0.75, 0.92, 1, 1, 0.92, 0.8, 0.65, 0.5];
const FUN: Record<'sucesso' | 'aviso' | 'info', [number, number]> = { sucesso: [145, 0.15], aviso: [70, 0.15], info: [250, 0.14] };

export interface Rampa { passos: number[]; cores: Hex[]; base: number; matiz: number }

/** Rampa de 11 tons (50–950) com a cor da marca no passo de luminosidade mais próximo. */
export function rampa(hex: Hex): Rampa {
  const [L, C, h] = paraOklch(hex);
  const c = Math.max(C, 0.03);
  const R = LS.map((l, i) => oklch(l, c * CF[i], h));
  let bi = 0;
  LS.forEach((l, i) => { if (Math.abs(l - L) < Math.abs(LS[bi] - L)) bi = i; });
  R[bi] = hex.toUpperCase();
  return { passos: STEPS, cores: R, base: bi, matiz: h };
}
const maisProximo = (R: Hex[], hex: Hex) => {
  const L = paraOklch(hex)[0]; let k = 0;
  R.forEach((c, i) => { if (Math.abs(paraOklch(c)[0] - L) < Math.abs(paraOklch(R[k])[0] - L)) k = i; });
  return k;
};
const minGradiente = (a: Hex, b: Hex, tinta: Hex, veu?: [Hex, number]) => {
  let m = 99;
  for (let k = 0; k < N; k++) { let bg = misturar(a, b, k / (N - 1)); if (veu) bg = misturar(bg, veu[0], veu[1]); m = Math.min(m, contraste(tinta, bg)); }
  return m;
};

function neutros(h: number, t: NomeTema, modo: Neutros) {
  const c = modo === 'fixos' ? 0.004 : 0.012, hh = modo === 'fixos' ? 260 : h, n = (L: number, k = c) => oklch(L, k, hh);
  return t === 'claro'
    ? { fundo: n(0.968), superficie: '#FFFFFF', 'superficie-2': n(0.975), texto: n(0.21, c * 1.6), 'texto-2': n(0.5, c * 1.6), contorno: n(0.915), 'contorno-forte': n(0.82), 'borda-controle': n(0.58, c * 1.4), 'neutro-tonal': n(0.945), esqueleto: n(0.925), trilho: n(0.915), 'interruptor-off': n(0.82) }
    : { fundo: n(0.16), superficie: n(0.205), 'superficie-2': n(0.235), texto: n(0.94), 'texto-2': n(0.72, c * 1.6), contorno: n(0.285), 'contorno-forte': n(0.42), 'borda-controle': n(0.62, c * 1.4), 'neutro-tonal': n(0.28), esqueleto: n(0.265), trilho: n(0.285), 'interruptor-off': n(0.42) };
}
function funcionais(t: NomeTema) {
  const o: Record<string, string> = {};
  for (const [k, [h, C]] of Object.entries(FUN)) {
    o[k] = t === 'claro' ? oklch(0.5, C, h) : oklch(0.8, C * 0.8, h);
    o[k + '-suave'] = t === 'claro' ? oklch(0.965, 0.03, h) : oklch(0.28, 0.05, h);
    o['sobre-' + k + '-suave'] = t === 'claro' ? oklch(0.42, C * 0.9, h) : oklch(0.87, C * 0.6, h);
  }
  return Object.assign(o, t === 'claro'
    ? { erro: '#C62A1E', 'erro-suave': '#FDECEA', 'sobre-erro': '#FFFFFF', 'sobre-erro-suave': '#B3261E' }
    : { erro: '#FF7A6E', 'erro-suave': '#3A1C1A', 'sobre-erro': '#2A0906', 'sobre-erro-suave': '#FF8A7E' });
}
function cabecalho(R: Hex[], bi: number, t: NomeTema) {
  const W = '#FFFFFF', D = misturar(R[10], '#000000', 0.55);
  const cands: { a: Hex; b: Hex; tinta: Hex; veu: [Hex, number]; nota: number }[] = [];
  const faixa = t === 'claro' ? [1, 2, 3, 4, 5, 6, 7, 8] : [5, 6, 7, 8], alvo = t === 'claro' ? bi - 0.5 : 7.5;
  for (const i of faixa) for (const sp of [1, 2]) {
    const a = R[i], b = R[Math.min(i + sp, 10)], ctr = i + sp / 2;
    for (const tinta of [W, D]) {
      const veus: [Hex, number][] = tinta === W ? [['#FFFFFF', 0.16], ['#000000', 0.14], ['#000000', 0.22]] : [['#FFFFFF', 0.3], ['#FFFFFF', 0.5]];
      if (minGradiente(a, b, tinta) < 4.5) continue;
      const veu = veus.find((f) => minGradiente(a, b, tinta, f) >= 4.5);
      if (!veu) continue;
      cands.push({ a, b, tinta, veu, nota: Math.abs(ctr - alvo) + (tinta === W ? 0 : 0.25) + (sp === 1 ? 0.3 : 0) });
    }
  }
  cands.sort((x, y) => x.nota - y.nota);
  const c = cands[0] || { a: R[7], b: R[9], tinta: W, veu: ['#000000', 0.25] as [Hex, number] };
  const W8 = contraste(R[8], W) >= 4.5 ? R[8] : R[9];
  return {
    'cabecalho-inicio': c.a, 'cabecalho-fim': c.b, 'sobre-cabecalho': c.tinta,
    'cabecalho-chip-tonal': rgba(c.veu[0], c.veu[1]),
    'cabecalho-chip-borda': c.tinta === W ? 'rgb(255 255 255 / .35)' : 'rgb(0 0 0 / .22)',
    'cabecalho-chip-fundo': c.tinta === W ? W : c.tinta,
    'cabecalho-chip-texto': c.tinta === W ? W8 : R[1],
  };
}

export type Sobrescritas = Partial<Record<NomeTema, Partial<Record<PapelCor, string>>>>;

/** Cores dos dois temas. `sobrescrever` troca papéis específicos (ex.: valores fixos da GEG Store). */
export function gerarCores(marca: Hex, opcoes: { neutros?: Neutros; sobrescrever?: Sobrescritas } = {}): { rampa: Rampa; claro: CoresTema; escuro: CoresTema } {
  const neu = opcoes.neutros ?? 'tingidos', ov = opcoes.sobrescrever ?? {};
  const rp = rampa(marca), { cores: R, base: bi, matiz: h } = rp;
  let pl = bi; while (pl < 10 && contraste(R[pl], '#FFFFFF') < 4.5) pl++;
  const pd = bi >= 3 && bi <= 5 ? bi : 4;
  const sd = contraste(R[pd], R[10]) >= 4.5 ? R[10] : '#000000';
  const claro: Record<string, string> = {
    ...neutros(h, 'claro', neu), primaria: R[pl], 'sobre-primaria': '#FFFFFF', 'primaria-suave': R[1],
    'sobre-primaria-suave': contraste(R[8], R[1]) >= 4.5 ? R[8] : R[9], 'primaria-sutil': R[0], 'bolinha-ligada': '#FFFFFF',
    ...funcionais('claro'), ...cabecalho(R, bi, 'claro'), 'icone-inicio': R[Math.max(bi - 1, 3)], 'icone-fim': R[Math.min(bi + 2, 9)],
    'sombra-superficie': '0 1px 2px rgb(20 24 22 / .06), 0 4px 12px -4px rgb(20 24 22 / .14)', 'borda-superficie': '1px solid transparent',
    'sombra-menu': '0 10px 28px rgb(0 0 0 / .18)', veu: 'rgb(0 0 0 / .4)',
  };
  const escuro: Record<string, string> = {
    ...neutros(h, 'escuro', neu), primaria: R[pd], 'sobre-primaria': sd, 'primaria-suave': R[9], 'sobre-primaria-suave': R[2],
    'primaria-sutil': misturar(R[10], R[9], 0.35), 'primaria-texto': R[3], 'bolinha-ligada': sd,
    ...funcionais('escuro'), ...cabecalho(R, bi, 'escuro'), 'icone-inicio': R[Math.max(bi - 1, 3)], 'icone-fim': R[Math.min(bi + 2, 9)],
    'sombra-superficie': 'none', 'borda-superficie': '1px solid rgb(255 255 255 / .07)', 'sombra-menu': '0 10px 28px rgb(0 0 0 / .5)', veu: 'rgb(0 0 0 / .55)',
  };
  const textoEscuroGerado = escuro['primaria-texto'];
  Object.assign(claro, ov.claro || {}); Object.assign(escuro, ov.escuro || {});
  for (const [t, x] of [['claro', claro], ['escuro', escuro]] as const) {
    const o = (ov[t] || {}) as Record<string, string>, i = maisProximo(R, x.primaria);
    if (!o['primaria-hover']) x['primaria-hover'] = t === 'claro' ? R[Math.min(i + 1, 10)] : R[Math.max(i - 1, 0)];
    if (!o['primaria-pressionada']) x['primaria-pressionada'] = t === 'claro' ? R[Math.min(i + 2, 10)] : R[Math.max(i - 2, 0)];
    if (!o['primaria-texto']) x['primaria-texto'] = t === 'claro' ? x.primaria : textoEscuroGerado;
    if (!o.foco) x.foco = x.primaria;
  }
  return { rampa: rp, claro: claro as CoresTema, escuro: escuro as CoresTema };
}
