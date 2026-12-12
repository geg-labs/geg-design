import { gerarCores, type CoresTema, type NomeTema } from './cores';
import { COBRINHA_OPACIDADE, COBRINHA_TRACO, DENSIDADES, ESPACO, FAMILIAS, FAMILIAS_NUMEROS, LARGURAS, PESOS, RAIOS, tamanhos } from './escalas';
import { completarPerfil } from '../perfil/padrao';
import type { Perfil, PerfilCompleto } from '../perfil/tipos';
import { resolverMovimento, type MovimentoResolvido } from '../movimento';

export interface Tema {
  modo: NomeTema;
  perfil: PerfilCompleto;
  cores: CoresTema;
  raio: (typeof RAIOS)['equilibrado'];
  densidade: (typeof DENSIDADES)['padrao'];
  tipografia: { familia: string; familiaNome: string; familiaNumeros: string; pesos: (typeof PESOS)['atual']; tamanhos: ReturnType<typeof tamanhos>; alturaLinha: number };
  espaco: typeof ESPACO;
  larguras: typeof LARGURAS;
  superficie: PerfilCompleto['forma']['superficie'];
  cabecalho: PerfilCompleto['cabecalho'] & { gradiente: [string, string]; tinta: string };
  cobrinha: PerfilCompleto['cobrinha'] & { cor: string; opacidade: number; traco: number };
  movimento: MovimentoResolvido;
}
export interface Temas { claro: Tema; escuro: Tema; perfil: PerfilCompleto; rampa: string[] }

/**
 * Monta os temas claro e escuro de um perfil. É a única função que um app precisa:
 * `const { claro, escuro } = criarTemas(perfil)`.
 * `reduzido` aplica movimento reduzido (o provedor de cada plataforma passa a preferência do sistema).
 */
export function criarTemas(perfil: Perfil = {}, opcoes: { reduzido?: boolean } = {}): Temas {
  const p = completarPerfil(perfil);
  const { rampa, claro, escuro } = gerarCores(p.marca.primaria, { neutros: p.neutros, sobrescrever: p.marca.sobrescrever });
  const dens = DENSIDADES[p.forma.densidade];
  const num = p.tipografia.numeros === 'igual' ? null : FAMILIAS_NUMEROS[p.tipografia.numeros];
  const mov = resolverMovimento(p.movimento, opcoes.reduzido);
  const montar = (modo: NomeTema, cores: CoresTema): Tema => {
    const cab = p.cabecalho.estilo;
    const gradiente: [string, string] = cab === 'expressivo' ? [cores['cabecalho-inicio'], cores['cabecalho-fim']] : cab === 'tonal' ? [cores['primaria-suave'], cores['primaria-suave']] : [cores.fundo, cores.fundo];
    const tinta = cab === 'expressivo' ? cores['sobre-cabecalho'] : cores.texto;
    return {
      modo, perfil: p, cores,
      raio: RAIOS[p.forma.raio], densidade: dens,
      tipografia: { familia: FAMILIAS[p.tipografia.texto].pilha, familiaNome: FAMILIAS[p.tipografia.texto].nome, familiaNumeros: num ? num.pilha : FAMILIAS[p.tipografia.texto].pilha, pesos: PESOS[p.tipografia.pesos], tamanhos: tamanhos(p.tipografia.hierarquia, dens.fonte, dens.vao), alturaLinha: 1.45 },
      espaco: ESPACO, larguras: LARGURAS, superficie: p.forma.superficie,
      cabecalho: { ...p.cabecalho, gradiente, tinta },
      cobrinha: { ...p.cobrinha, cor: cab === 'expressivo' ? cores['sobre-cabecalho'] : cores.primaria, opacidade: COBRINHA_OPACIDADE[p.cobrinha.intensidade] * (cab === 'expressivo' ? 1 : 1.7), traco: COBRINHA_TRACO[p.cobrinha.escala] },
      movimento: mov,
    };
  };
  return { claro: montar('claro', claro), escuro: montar('escuro', escuro), perfil: p, rampa: rampa.cores };
}
/** Atalho para um tema só. */
export const criarTema = (perfil: Perfil = {}, modo: NomeTema = 'claro', opcoes: { reduzido?: boolean } = {}) => criarTemas(perfil, opcoes)[modo];
