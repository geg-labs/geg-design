import type { Sobrescritas, Neutros } from '../tema/cores';
import type { PerfilMovimento, NomeCurva } from '../movimento';

export type FonteTexto = 'jakarta' | 'inter' | 'nunito' | 'sistema';
export type FonteNumeros = 'igual' | 'mono' | 'serifa' | 'archivo';
export type Pesos = 'atual' | 'leve' | 'mais-leve';
export type Hierarquia = 'atual' | 'secoes' | 'ampla';
export type EstiloCabecalho = 'expressivo' | 'tonal' | 'neutro';
export type CabecalhoDesktop = 'alto' | 'faixa' | 'resumo';
export type PosicaoCobrinha = 'atravessa' | 'canto' | 'base' | 'linha' | 'nenhuma';
export type IntensidadeCobrinha = 'sutil' | 'media' | 'forte';
export type EscalaCobrinha = 'fina' | 'media' | 'larga';
export type UsoCobrinha = 'download' | 'assenta' | 'indet' | 'anel' | 'etapas' | 'audio' | 'cabecalho' | 'botao' | 'divisor' | 'conquista';
export type Raio = 'reto' | 'equilibrado' | 'suave';
export type Densidade = 'compacta' | 'padrao' | 'confortavel';
export type Superficie = 'contornada' | 'elevada' | 'plana';
export type Agrupamento = 'cartao' | 'hibrido' | 'lista';
export type Redundancia = 'atual' | 'enxuto';
export type ComposicaoDesktop = 'grade' | 'detalhe' | 'colunas';
export type LinguagemViz = 'organico' | 'editorial' | 'tecnico' | 'bloco';
export type Curva = 'linear' | 'monotona' | 'degrau';
export type Indicadores = 'frase' | 'livro' | 'faixa' | 'grande' | 'tabela' | 'cartoes';
export type Calendario = 'mes' | 'faixa' | 'macio' | 'ponto' | 'quadrado' | 'bloco';
export type CalendarioLongo = 'macio' | 'ponto' | 'quadrado' | 'bloco';
export type TemaPadrao = 'sistema' | 'claro' | 'escuro';
export type Glifo = 'flask' | 'box' | 'music' | 'check' | 'ruler' | 'chart' | 'book' | 'leaf' | 'heart' | 'globe' | 'timer' | 'star';

/**
 * Perfil de produto v2: só escolhas. Tudo é opcional; o que faltar usa o padrão.
 * É exatamente o arquivo que o playground exporta (geg.perfil.json).
 */
export interface Perfil {
  $schema?: string;
  versao?: 2;
  nome?: string;
  marca?: { primaria?: string; sobrescrever?: Sobrescritas };
  neutros?: Neutros;
  tipografia?: { texto?: FonteTexto; numeros?: FonteNumeros; pesos?: Pesos; hierarquia?: Hierarquia };
  cabecalho?: { estilo?: EstiloCabecalho; desktop?: CabecalhoDesktop };
  cobrinha?: { posicao?: PosicaoCobrinha; intensidade?: IntensidadeCobrinha; escala?: EscalaCobrinha; usos?: UsoCobrinha[] };
  forma?: { raio?: Raio; densidade?: Densidade; superficie?: Superficie; agrupamento?: Agrupamento; redundancia?: Redundancia; composicaoDesktop?: ComposicaoDesktop };
  movimento?: { perfil?: PerfilMovimento; velocidade?: number; intensidade?: number; amplitude?: number; curva?: NomeCurva | 'perfil'; escolhas?: Record<string, string[]> };
  visualizacao?: { linguagem?: LinguagemViz; paletas?: { categorica?: string; sequencial?: string; divergente?: string }; curva?: Curva; indicadores?: Indicadores; calendario?: Calendario; calendarioLongo?: CalendarioLongo };
  tabelas?: { densidade?: Densidade | 'herdar'; divisorias?: 'linhas' | 'zebra' | 'nenhuma'; cabecalho?: 'discreto' | 'destacado'; moldura?: 'contornada' | 'plana'; destaqueLinha?: boolean };
  tema?: { padrao?: TemaPadrao };
  icone?: { glifo?: Glifo; forma?: 'casa' | 'plano' };
}

type R<T> = Required<NonNullable<T>>;
/** Perfil com todos os campos preenchidos. Na visualização, o que não for dito vem da linguagem. */
export interface PerfilCompleto {
  versao: 2;
  nome: string;
  marca: { primaria: string; sobrescrever: Sobrescritas };
  neutros: Neutros;
  tipografia: R<Perfil['tipografia']>;
  cabecalho: R<Perfil['cabecalho']>;
  cobrinha: R<Perfil['cobrinha']>;
  forma: R<Perfil['forma']>;
  movimento: R<Perfil['movimento']>;
  visualizacao: NonNullable<Perfil['visualizacao']> & { linguagem: LinguagemViz; paletas: NonNullable<NonNullable<Perfil['visualizacao']>['paletas']> };
  tabelas: R<Perfil['tabelas']>;
  tema: R<Perfil['tema']>;
  icone: R<Perfil['icone']>;
}

/**
 * O que os provedores aceitam: um Perfil tipado ou o JSON importado do playground
 * (`import perfil from './geg.perfil.json'`, cujo tipo o TS alarga para string/number).
 * A validação acontece em tempo de execução, com aviso no console em desenvolvimento.
 */
export type PerfilEntrada = Perfil | { readonly [campo: string]: unknown };
