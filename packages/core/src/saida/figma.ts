import { criarTemas } from '../tema/criar';
import type { Perfil } from '../perfil/tipos';
import { ehHex, hexParaRgb } from '../cor/oklch';

/**
 * Variáveis para o Figma. Como o plano Starter tem 1 modo por coleção, gera uma coleção por tema
 * ("GEG · Claro", "GEG · Escuro") e uma de forma. Formato simples para um script de importação
 * (use_figma ou plugin de variáveis): { colecoes: [{ nome, variaveis: [{ nome, tipo, valor }] }] }.
 */
export function figmaDoPerfil(perfil: Perfil = {}) {
  const T = criarTemas(perfil);
  const cor = (h: string) => { const [r, g, b] = hexParaRgb(h); return { r: +r.toFixed(4), g: +g.toFixed(4), b: +b.toFixed(4), a: 1 }; };
  const cores = (o: Record<string, string>) => Object.entries(o).filter(([, v]) => ehHex(v)).map(([k, v]) => ({ nome: `cor/${k}`, tipo: 'COLOR' as const, valor: cor(v), hex: v }));
  const t = T.claro;
  const num = (n: string, v: number) => ({ nome: n, tipo: 'FLOAT' as const, valor: v });
  return {
    perfil: T.perfil.nome,
    colecoes: [
      { nome: 'GEG · Claro', variaveis: cores(T.claro.cores) },
      { nome: 'GEG · Escuro', variaveis: cores(T.escuro.cores) },
      { nome: 'GEG · Forma', variaveis: [...Object.entries(t.raio).map(([k, v]) => num(`raio/${k}`, v)), ...Object.entries(t.densidade).map(([k, v]) => num(`densidade/${k}`, v)), ...Object.entries(t.tipografia.pesos).map(([k, v]) => num(`peso/${k}`, v))] },
    ],
  };
}
