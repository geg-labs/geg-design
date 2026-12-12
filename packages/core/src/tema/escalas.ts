import type { Densidade, Hierarquia, Pesos, Raio, FonteTexto, FonteNumeros, IntensidadeCobrinha, EscalaCobrinha } from '../perfil/tipos';

/** Raios em px. 999 = pílula. */
export const RAIOS: Record<Raio, { controle: number; campo: number; cartao: number; chip: number; etiqueta: number }> = {
  reto: { controle: 6, campo: 6, cartao: 8, chip: 6, etiqueta: 4 },
  equilibrado: { controle: 10, campo: 10, cartao: 14, chip: 999, etiqueta: 6 },
  suave: { controle: 999, campo: 14, cartao: 20, chip: 999, etiqueta: 999 },
};
/** Alturas e espaçamentos em px. `alvoToque` é o mínimo para toque (44). */
export const DENSIDADES: Record<Densidade, { controle: number; margem: number; vao: number; linha: number; linhaTabela: number; fonte: number; alvoToque: number }> = {
  compacta: { controle: 34, margem: 12, vao: 6, linha: 46, linhaTabela: 32, fonte: 13.5, alvoToque: 44 },
  padrao: { controle: 40, margem: 16, vao: 10, linha: 56, linhaTabela: 40, fonte: 14, alvoToque: 44 },
  confortavel: { controle: 46, margem: 20, vao: 14, linha: 66, linhaTabela: 48, fonte: 15, alvoToque: 48 },
};
export const PESOS: Record<Pesos, { titulo: number; item: number; botao: number; secao: number; meta: number; navegacao: number; corpo: number }> = {
  atual: { titulo: 800, item: 700, botao: 700, secao: 700, meta: 500, navegacao: 600, corpo: 500 },
  leve: { titulo: 700, item: 600, botao: 600, secao: 600, meta: 500, navegacao: 600, corpo: 500 },
  'mais-leve': { titulo: 600, item: 500, botao: 600, secao: 600, meta: 400, navegacao: 500, corpo: 400 },
};
/** Tamanhos relativos à fonte base da densidade (f). */
export function tamanhos(h: Hierarquia, f: number, vao: number) {
  const t = {
    atual: { titulo: 21, secao: 13, item: f + 1, meta: f - 1.5, secaoCor: 'texto-2' as const, secaoAntes: vao * 1.8, secaoMaiuscula: true },
    secoes: { titulo: 22, secao: 15.5, item: f + 1, meta: 13, secaoCor: 'texto' as const, secaoAntes: vao * 2.4, secaoMaiuscula: false },
    ampla: { titulo: 27, secao: 17, item: f + 1.5, meta: 13, secaoCor: 'texto' as const, secaoAntes: vao * 3, secaoMaiuscula: false },
  }[h];
  return { corpo: f, ...t, tituloGrande: 28, display: 34, legenda: 12 };
}
export const FAMILIAS: Record<FonteTexto, { nome: string; pilha: string }> = {
  jakarta: { nome: 'Plus Jakarta Sans', pilha: "'Plus Jakarta Sans', system-ui, sans-serif" },
  inter: { nome: 'Inter', pilha: "'Inter', system-ui, sans-serif" },
  nunito: { nome: 'Nunito', pilha: "'Nunito', system-ui, sans-serif" },
  sistema: { nome: 'system-ui', pilha: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif' },
};
export const FAMILIAS_NUMEROS: Record<Exclude<FonteNumeros, 'igual'>, { nome: string; pilha: string }> = {
  mono: { nome: 'JetBrains Mono', pilha: "'JetBrains Mono', ui-monospace, monospace" },
  serifa: { nome: 'Source Serif 4', pilha: "'Source Serif 4', Georgia, serif" },
  archivo: { nome: 'Archivo', pilha: "'Archivo', system-ui, sans-serif" },
};
export const ESPACO = [0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64] as const;
/** Larguras por container (não pela janela). */
export const LARGURAS = { compacta: 0, media: 600, expandida: 1024, ampla: 1440 } as const;
export const COBRINHA_OPACIDADE: Record<IntensidadeCobrinha, number> = { sutil: 0.05, media: 0.09, forte: 0.15 };
export const COBRINHA_TRACO: Record<EscalaCobrinha, number> = { fina: 0.55, media: 1, larga: 1.5 };
