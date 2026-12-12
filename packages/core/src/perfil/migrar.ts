import type { Perfil } from './tipos';

const NOME_FONTE: Record<string, 'jakarta' | 'inter' | 'nunito' | 'sistema'> = { 'Plus Jakarta Sans': 'jakarta', Inter: 'inter', Nunito: 'nunito', 'system-ui': 'sistema' };
const tem = (o: unknown, k: string) => !!o && typeof o === 'object' && k in (o as object);

/**
 * Converte o JSON `geg-labs/produto@1` (exportado pelo playground HTML) para o perfil v2.
 * Descarta o que era derivado (cores de séries, tokens calculados).
 */
export function migrarPerfil(v1: Record<string, any>): Perfil {
  const r = v1.refinamentos || {}, viz = v1.visualizacao || {}, mov = v1.movimento || {}, tab = v1.dados?.tabela || {};
  const p: Perfil = {
    versao: 2,
    nome: v1.nome,
    marca: { primaria: v1.marca, sobrescrever: v1.sobrescrever },
    neutros: v1.neutros,
    tipografia: { texto: NOME_FONTE[v1.fonte] ?? undefined, pesos: r.pesos, hierarquia: r.hierarquia },
    cabecalho: { estilo: v1.cabecalho, desktop: r.cabecalhoDesktop },
    cobrinha: v1.cobrinha ? { posicao: v1.cobrinha.posicao, intensidade: v1.cobrinha.intensidade, escala: v1.cobrinha.escala, usos: Array.isArray(r.ondas) ? r.ondas : undefined } : undefined,
    forma: { raio: v1.raio, densidade: v1.densidade, superficie: v1.superficie, agrupamento: r.agrupamento, redundancia: r.redundancia, composicaoDesktop: r.composicaoDesktop },
    movimento: tem(v1, 'movimento') ? { perfil: mov.perfil, velocidade: mov.duracao, intensidade: mov.intensidade, amplitude: mov.amplitudeOnda, curva: mov.curva, escolhas: mov.escolhas } : undefined,
    visualizacao: tem(v1, 'visualizacao') ? { linguagem: viz.linguagem, paletas: viz.paletas, curva: viz.curva, indicadores: viz.indicadores, calendario: viz.marcas?.calendario, calendarioLongo: viz.marcas?.calendarioLongo } : undefined,
    tabelas: tem(v1, 'dados') ? { densidade: tab.dens, divisorias: tab.div, cabecalho: tab.cab, moldura: tab.mold, destaqueLinha: tab.hover ? tab.hover === 'destaca' : undefined } : undefined,
    tema: v1.temaPadrao ? { padrao: v1.temaPadrao } : undefined,
    icone: { glifo: v1.glifo, forma: v1.iconeApp },
  };
  return limpar(p) as Perfil;
}
function limpar(x: unknown): unknown {
  if (Array.isArray(x)) return x;
  if (!x || typeof x !== 'object') return x;
  const o: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(x)) { const c = limpar(v); if (c === undefined || (c && typeof c === 'object' && !Array.isArray(c) && !Object.keys(c).length)) continue; o[k] = c; }
  return o;
}
