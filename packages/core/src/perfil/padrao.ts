import type { Perfil, PerfilCompleto } from './tipos';

export const URL_SCHEMA = 'https://raw.githubusercontent.com/geg-labs/geg-design/main/packages/core/schema/perfil-2.json';

export const PERFIL_PADRAO: PerfilCompleto = {
  versao: 2,
  nome: 'Meu app',
  marca: { primaria: '#2563EB', sobrescrever: { claro: {}, escuro: {} } },
  neutros: 'tingidos',
  tipografia: { texto: 'jakarta', numeros: 'igual', pesos: 'atual', hierarquia: 'atual' },
  cabecalho: { estilo: 'expressivo', desktop: 'alto' },
  cobrinha: { posicao: 'atravessa', intensidade: 'media', escala: 'media', usos: ['download', 'cabecalho', 'conquista'] },
  forma: { raio: 'equilibrado', densidade: 'padrao', superficie: 'contornada', agrupamento: 'cartao', redundancia: 'atual', composicaoDesktop: 'grade' },
  movimento: { perfil: 'equilibrado', velocidade: 1, intensidade: 1, amplitude: 1, curva: 'perfil', escolhas: {} },
  visualizacao: { linguagem: 'organico', paletas: {} },
  tabelas: { densidade: 'herdar', divisorias: 'linhas', cabecalho: 'discreto', moldura: 'contornada', destaqueLinha: true },
  tema: { padrao: 'sistema' },
  icone: { glifo: 'flask', forma: 'casa' },
};

const ehObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
function fundir<T>(base: T, extra: unknown): T {
  if (!ehObj(extra) || !ehObj(base)) return (extra === undefined ? base : (extra as T));
  const o: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(extra)) {
    if (v === undefined) continue;
    o[k] = ehObj(v) && ehObj(o[k]) && k !== 'escolhas' ? fundir(o[k], v) : v;
  }
  return o as T;
}
/** Completa um perfil parcial com os padrões. Não valida: use `validarPerfil` antes se a origem não for confiável. */
export function completarPerfil(p: Perfil = {}): PerfilCompleto {
  const c = fundir(PERFIL_PADRAO, p) as PerfilCompleto;
  c.versao = 2;
  return c;
}
