/**
 * Descrição única do perfil v2. Daqui saem o validador e o JSON Schema publicado
 * (packages/core/schema/perfil-2.json), para os dois nunca divergirem.
 */
import { TODOS_PAPEIS } from '../tema/cores';
import { GRUPOS_MOVIMENTO } from '../movimento';

export type No =
  | { t: 'enum'; v: readonly string[]; d?: string }
  | { t: 'texto'; max?: number; d?: string }
  | { t: 'hex'; d?: string }
  | { t: 'cor'; d?: string }
  | { t: 'num'; min: number; max: number; d?: string }
  | { t: 'bool'; d?: string }
  | { t: 'lista'; de: No; d?: string }
  | { t: 'obj'; campos: Record<string, No>; d?: string; livre?: No };

const e = (v: readonly string[], d?: string): No => ({ t: 'enum', v, d });
const o = (campos: Record<string, No>, d?: string): No => ({ t: 'obj', campos, d });
const fontes = ['jakarta', 'inter', 'nunito', 'sistema'] as const;
const papeis = o(Object.fromEntries(TODOS_PAPEIS.map((p) => [p, { t: 'cor' } as No])));

export const ESQUEMA_PERFIL: No = o({
  $schema: { t: 'texto' },
  versao: e(['2']),
  nome: { t: 'texto', max: 40, d: 'Nome do produto.' },
  marca: o({ primaria: { t: 'hex', d: 'Cor da marca (#RRGGBB). Gera os temas claro e escuro.' }, sobrescrever: o({ claro: papeis, escuro: papeis }, 'Troca papéis de cor específicos por tema.') }),
  neutros: e(['tingidos', 'fixos'], 'Neutros tingidos pela marca ou cinzas fixos.'),
  tipografia: o({ texto: e(fontes), numeros: e(['igual', 'mono', 'serifa', 'archivo']), pesos: e(['atual', 'leve', 'mais-leve']), hierarquia: e(['atual', 'secoes', 'ampla']) }),
  cabecalho: o({ estilo: e(['expressivo', 'tonal', 'neutro']), desktop: e(['alto', 'faixa', 'resumo']) }),
  cobrinha: o({ posicao: e(['atravessa', 'canto', 'base', 'linha', 'nenhuma']), intensidade: e(['sutil', 'media', 'forte']), escala: e(['fina', 'media', 'larga']), usos: { t: 'lista', de: e(['download', 'assenta', 'indet', 'anel', 'etapas', 'audio', 'cabecalho', 'botao', 'divisor', 'conquista']) } }),
  forma: o({ raio: e(['reto', 'equilibrado', 'suave']), densidade: e(['compacta', 'padrao', 'confortavel']), superficie: e(['contornada', 'elevada', 'plana']), agrupamento: e(['cartao', 'hibrido', 'lista']), redundancia: e(['atual', 'enxuto']), composicaoDesktop: e(['grade', 'detalhe', 'colunas']) }),
  movimento: o({
    perfil: e(['preciso', 'equilibrado', 'expressivo']), velocidade: { t: 'num', min: 0.5, max: 2 }, intensidade: { t: 'num', min: 0, max: 1.6 }, amplitude: { t: 'num', min: 0, max: 2 },
    curva: e(['perfil', 'padrao', 'desacelera', 'suave', 'linear', 'mola-leve', 'mola']),
    escolhas: { t: 'obj', campos: Object.fromEntries(GRUPOS_MOVIMENTO.map((g) => [g.id, { t: 'lista', de: e(g.alternativas.map((a) => a.id)) } as No])) },
  }),
  visualizacao: o({
    linguagem: e(['organico', 'editorial', 'tecnico', 'bloco']),
    paletas: o({ categorica: e(['', 'tinta', 'atelie', 'sinal', 'terra']), sequencial: e(['', 'petroleo', 'musgo', 'ambar', 'violeta', 'aurora', 'grafite']), divergente: e(['', 'azul-laranja', 'petroleo-magenta', 'verde-roxo']) }),
    curva: e(['linear', 'monotona', 'degrau']), indicadores: e(['frase', 'livro', 'faixa', 'grande', 'tabela', 'cartoes']),
    calendario: e(['mes', 'faixa', 'macio', 'ponto', 'quadrado', 'bloco']), calendarioLongo: e(['macio', 'ponto', 'quadrado', 'bloco']),
  }),
  tabelas: o({ densidade: e(['herdar', 'compacta', 'padrao', 'confortavel']), divisorias: e(['linhas', 'zebra', 'nenhuma']), cabecalho: e(['discreto', 'destacado']), moldura: e(['contornada', 'plana']), destaqueLinha: { t: 'bool' } }),
  tema: o({ padrao: e(['sistema', 'claro', 'escuro']) }),
  icone: o({ glifo: e(['flask', 'box', 'music', 'check', 'ruler', 'chart', 'book', 'leaf', 'heart', 'globe', 'timer', 'star']), forma: e(['casa', 'plano']) }),
});

/** JSON Schema (draft 2020-12) gerado da descrição acima. */
export function jsonSchemaPerfil(): Record<string, unknown> {
  const conv = (n: No): Record<string, unknown> => {
    const base = n.d ? { description: n.d } : {};
    switch (n.t) {
      case 'enum': return { ...base, enum: n.v.length === 1 && n.v[0] === '2' ? undefined : n.v, ...(n.v[0] === '2' ? { const: 2 } : {}) };
      case 'texto': return { ...base, type: 'string', ...(n.max ? { maxLength: n.max } : {}) };
      case 'hex': return { ...base, type: 'string', pattern: '^#[0-9a-fA-F]{6}$' };
      case 'cor': return { ...base, type: 'string' };
      case 'num': return { ...base, type: 'number', minimum: n.min, maximum: n.max };
      case 'bool': return { ...base, type: 'boolean' };
      case 'lista': return { ...base, type: 'array', items: conv(n.de), uniqueItems: true };
      case 'obj': return { ...base, type: 'object', additionalProperties: false, properties: Object.fromEntries(Object.entries(n.campos).map(([k, v]) => [k, conv(v)])) };
    }
  };
  return { $schema: 'https://json-schema.org/draft/2020-12/schema', $id: 'https://geg-labs/perfil-2.json', title: 'Perfil de produto GEG Labs (v2)', ...conv(ESQUEMA_PERFIL) };
}
