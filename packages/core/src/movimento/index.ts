/** Movimento: perfis, curvas, durações e catálogo de alternativas por grupo. Independente de plataforma. */
export type PerfilMovimento = 'preciso' | 'equilibrado' | 'expressivo';
export type NomeCurva = 'padrao' | 'desacelera' | 'suave' | 'linear' | 'mola-leve' | 'mola';

export const PERFIS_MOVIMENTO: Record<PerfilMovimento, { nome: string; descricao: string; vel: number; desl: number; esc: number; curva: NomeCurva; enfase: NomeCurva; amp: number; ciclo: number; cascata: number; ambiente: boolean; celebracao: boolean }> = {
  preciso: { nome: 'Preciso', descricao: 'Rápido, discreto e funcional. Sem molas, deslocamentos curtos, ambiente parado.', vel: 0.75, desl: 8, esc: 0.985, curva: 'padrao', enfase: 'padrao', amp: 1.4, ciclo: 1100, cascata: 30, ambiente: false, celebracao: false },
  equilibrado: { nome: 'Equilibrado', descricao: 'Fluido e natural. Desaceleração forte, mola leve na ênfase.', vel: 1, desl: 16, esc: 0.96, curva: 'desacelera', enfase: 'mola-leve', amp: 2, ciclo: 1500, cascata: 60, ambiente: true, celebracao: false },
  expressivo: { nome: 'Expressivo', descricao: 'Orgânico e mais lúdico. Molas visíveis, deslocamentos maiores, celebrações em conquistas.', vel: 1.2, desl: 24, esc: 0.92, curva: 'mola-leve', enfase: 'mola', amp: 2.6, ciclo: 1800, cascata: 70, ambiente: true, celebracao: true },
};
/** Curvas: bezier [x1,y1,x2,y2] ou mola (fator de amortecimento 0–1). */
export const CURVAS_MOVIMENTO: Record<NomeCurva, { nome: string; bezier?: [number, number, number, number]; mola?: number }> = {
  padrao: { nome: 'Padrão', bezier: [0.2, 0, 0, 1] },
  desacelera: { nome: 'Desacelerada', bezier: [0.2, 0.7, 0.3, 1] },
  suave: { nome: 'Suave', bezier: [0.4, 0, 0.2, 1] },
  linear: { nome: 'Linear', bezier: [0, 0, 1, 1] },
  'mola-leve': { nome: 'Mola leve', mola: 0.78 },
  mola: { nome: 'Mola lúdica', mola: 0.55 },
};

/** Amostra a resposta de uma mola amortecida em 41 pontos (t, valor). */
export function amostrarMola(z: number): [number, number][] {
  const w = 6.9 / z, o: [number, number][] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40; let x: number;
    if (z >= 1) x = 1 - (1 + w * t) * Math.exp(-w * t);
    else { const wd = w * Math.sqrt(1 - z * z); x = 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t)); }
    o.push([t, x]);
  }
  o[40][1] = 1;
  return o;
}

export interface CurvaResolvida {
  nome: NomeCurva;
  /** CSS: cubic-bezier(...) ou linear(...) para molas. */
  css: string;
  /** Alternativa para navegadores sem linear(). */
  cssReserva: string;
  bezier?: [number, number, number, number];
  /** Parâmetros de mola para Reanimated (withSpring). */
  mola?: { amortecimento: number; rigidez: number; massa: number };
}
export function resolverCurva(nome: NomeCurva, intensidade = 1): CurvaResolvida {
  const c = CURVAS_MOVIMENTO[nome] ?? CURVAS_MOVIMENTO.desacelera;
  if (c.bezier) { const css = nome === 'linear' ? 'linear' : `cubic-bezier(${c.bezier.join(',')})`; return { nome, css, cssReserva: css, bezier: c.bezier }; }
  const z = Math.max(0.35, Math.min(1, 1 - (1 - (c.mola as number)) * Math.max(intensidade, 0)));
  if (z > 0.97) return { ...resolverCurva('desacelera'), nome };
  const pts = amostrarMola(z);
  // ω = 6.9/z por unidade de duração; para Reanimated usamos massa 1 e duração ~ 400 ms de referência
  const w = 6.9 / z / 0.4;
  return { nome, css: `linear(${pts.map((p) => +p[1].toFixed(3)).join(', ')})`, cssReserva: 'cubic-bezier(.34,1.4,.64,1)', mola: { massa: 1, rigidez: +(w * w).toFixed(1), amortecimento: +(2 * z * w).toFixed(2) } };
}

export interface ConfigMovimento { perfil?: PerfilMovimento; velocidade?: number; intensidade?: number; amplitude?: number; curva?: NomeCurva | 'perfil' }
export interface MovimentoResolvido {
  perfil: PerfilMovimento;
  reduzido: boolean;
  duracao: { micro: number; curta: number; media: number; longa: number };
  curva: { entrada: CurvaResolvida; enfase: CurvaResolvida; saida: string; padrao: string; suave: string };
  deslocamento: number; escala: number; cascata: number;
  onda: { amplitude: number; ciclo: number; comprimento: number };
  ambiente: boolean; celebracao: boolean;
}

/**
 * Resolve o movimento do produto. Com `reduzido`, durações ≤ 150 ms, sem deslocamento,
 * escala 1, sem ambiente: só trocas de opacidade e cor.
 */
export function resolverMovimento(cfg: ConfigMovimento = {}, reduzido = false): MovimentoResolvido {
  const c = { perfil: 'equilibrado' as PerfilMovimento, velocidade: 1, intensidade: 1, amplitude: 1, curva: 'perfil' as const, ...cfg };
  const p = PERFIS_MOVIMENTO[c.perfil] ?? PERFIS_MOVIMENTO.equilibrado, k = p.vel * c.velocidade;
  const ent = resolverCurva(c.curva === 'perfil' ? p.curva : c.curva, c.intensidade), enf = resolverCurva(c.curva === 'perfil' ? p.enfase : c.curva, c.intensidade);
  const d = { micro: Math.round(100 * k), curta: Math.round(200 * k), media: Math.round(260 * k), longa: Math.round(380 * k) };
  const base: MovimentoResolvido = {
    perfil: c.perfil, reduzido, duracao: d,
    curva: { entrada: ent, enfase: enf, saida: 'cubic-bezier(.3,0,1,1)', padrao: 'cubic-bezier(.2,0,0,1)', suave: 'cubic-bezier(.4,0,.2,1)' },
    deslocamento: Math.round(p.desl * c.intensidade), escala: +(1 - (1 - p.esc) * c.intensidade).toFixed(3), cascata: Math.round(p.cascata * k),
    onda: { amplitude: +(p.amp * c.amplitude).toFixed(2), ciclo: Math.round(p.ciclo * c.velocidade), comprimento: 12 },
    ambiente: p.ambiente, celebracao: p.celebracao,
  };
  if (!reduzido) return base;
  const lim = (v: number) => Math.min(v, 150);
  const linear = resolverCurva('suave');
  return { ...base, duracao: { micro: lim(d.micro), curta: lim(d.curta), media: lim(d.media), longa: lim(d.longa) }, curva: { ...base.curva, entrada: linear, enfase: linear }, deslocamento: 0, escala: 1, cascata: 0, onda: { ...base.onda, amplitude: 0 }, ambiente: false, celebracao: false };
}

export type Estabilidade = 'estavel' | 'experimental';
export interface AlternativaMovimento { id: string; nome: string; estabilidade: Estabilidade }
export interface GrupoMovimento { id: string; area: 'identidade' | 'microinteracao' | 'dados'; nome: string; padrao: string; alternativas: AlternativaMovimento[] }

const g = (id: string, area: GrupoMovimento['area'], nome: string, padrao: string, alts: [string, string][]): GrupoMovimento =>
  ({ id, area, nome, padrao, alternativas: alts.map(([i, n]) => ({ id: i, nome: n, estabilidade: i === padrao ? 'estavel' : 'experimental' })) });

/** Catálogo das animações exploradas. A padrão de cada grupo é estável; as demais, experimentais. */
export const GRUPOS_MOVIMENTO: GrupoMovimento[] = [
  g('progresso', 'identidade', 'Progresso determinado', 'corrente', [['corrente', 'Onda que corre'], ['assenta', 'Onda que assenta'], ['ponta', 'Onda só na ponta'], ['reta', 'Barra reta']]),
  g('indet', 'identidade', 'Progresso indeterminado', 'continua', [['continua', 'Onda contínua'], ['percorre', 'Cobrinha que percorre'], ['respira', 'Onda que respira'], ['barra', 'Barra deslizante']]),
  g('esqueleto', 'identidade', 'Carregamento e esqueletos', 'pulso', [['pulso', 'Pulso'], ['brilho', 'Brilho reto'], ['ondulado', 'Brilho com borda de onda'], ['desenha', 'Cobrinha se desenhando']]),
  g('abertura', 'identidade', 'Abertura do app', 'desenha', [['desenha', 'Cobrinha se desenha'], ['desliza', 'Faixas deslizam'], ['revela', 'Gradiente nasce do ícone'], ['direta', 'Entrada direta']]),
  g('sucesso', 'identidade', 'Sucesso e conclusão', 'anel', [['anel', 'Anel ondulado que assenta'], ['gota', 'Gota ondulada'], ['festa', 'Faixas de celebração'], ['discreto', 'Discreto']]),
  g('circular', 'identidade', 'Indicadores circulares', 'anel', [['anel', 'Anel ondulado'], ['spinner', 'Giro ondulado'], ['liso', 'Anel liso']]),
  g('audio', 'identidade', 'Reprodução de áudio', 'corre', [['corre', 'Onda corre ao tocar'], ['reage', 'Onda reage ao som'], ['reta', 'Barra reta']]),
  g('cabecalho', 'identidade', 'Cabeçalho em momentos especiais', 'deriva', [['deriva', 'Deriva lenta'], ['respira', 'Respira na conquista'], ['puxar', 'Puxar para atualizar'], ['brilho', 'Brilho de destaque'], ['parado', 'Parado']]),
  g('pagina', 'identidade', 'Transição de páginas', 'sobe', [['sobe', 'Sobe e aparece'], ['empurra', 'Empurra lateral'], ['eixo', 'Eixo lateral curto'], ['profundidade', 'Profundidade'], ['troca', 'Troca suave']]),
  g('botao', 'microinteracao', 'Botões', 'camada', [['camada', 'Camada de estado'], ['afunda', 'Afunda levemente'], ['mola', 'Afunda com mola'], ['onda', 'Onda a partir do toque']]),
  g('foco', 'microinteracao', 'Campos de texto', 'anel', [['anel', 'Anel aparece'], ['linha', 'Linha nasce do centro'], ['onda', 'Linha ondula e assenta'], ['rotulo', 'Rótulo flutua']]),
  g('interruptor', 'microinteracao', 'Interruptor', 'gota', [['desliza', 'Desliza'], ['gota', 'Gota ondulada'], ['mola', 'Desliza com mola'], ['textura', 'Gota com textura de faixas'], ['rastro', 'Rastro ondulado']]),
  g('marcar', 'microinteracao', 'Caixas de seleção', 'desenha', [['desenha', 'Check se desenha'], ['salta', 'Salta'], ['aparece', 'Aparece'], ['gota', 'Gota ondulada']]),
  g('abas', 'microinteracao', 'Abas e segmentos', 'desliza', [['desliza', 'Indicador desliza'], ['estica', 'Indicador estica'], ['esmaece', 'Indicador esmaece'], ['onda', 'Indicador vira cobrinha']]),
  g('navegacao', 'microinteracao', 'Navegação principal', 'cresce', [['cresce', 'Pílula cresce do centro'], ['desliza', 'Pílula desliza'], ['cor', 'Só cor']]),
  g('selecao', 'microinteracao', 'Seleção de itens', 'esmaece', [['esmaece', 'Fundo esmaece'], ['toque', 'Fundo nasce do toque'], ['marca', 'Marca lateral cresce']]),
  g('dialogo', 'microinteracao', 'Diálogos', 'escala', [['escala', 'Escala e fade'], ['sobe', 'Sobe do fundo'], ['fade', 'Só fade']]),
  g('menu', 'microinteracao', 'Menus', 'canto', [['canto', 'Do canto do ⋮'], ['cascata', 'Desce em cascata'], ['fade', 'Só fade']]),
  g('painel', 'microinteracao', 'Painéis laterais', 'veu', [['veu', 'Desliza sobre véu'], ['empurra', 'Empurra o conteúdo'], ['mola', 'Desliza com mola']]),
  g('expansao', 'microinteracao', 'Expandir conteúdo', 'altura', [['altura', 'Altura + seta'], ['cascata', 'Altura + linhas em cascata'], ['direta', 'Abre direto']]),
  g('aviso', 'microinteracao', 'Avisos rápidos', 'sobe', [['sobe', 'Sobe e aparece'], ['mola', 'Sobe com mola'], ['fade', 'Só fade']]),
  g('lista', 'microinteracao', 'Entrada de listas', 'cascata', [['cascata', 'Cascata'], ['fade', 'Cascata só com fade'], ['bloco', 'Bloco inteiro']]),
  g('tabela', 'dados', 'Tabelas', 'linhas', [['linhas', 'Linhas em cascata'], ['destaque', 'Valor atualizado'], ['ordena', 'Reordenar no lugar'], ['direta', 'Troca direta']]),
  g('linha', 'dados', 'Gráfico de linha', 'desenha', [['desenha', 'Linha se desenha'], ['cobrinha', 'Estilo cobrinha'], ['cresce', 'Sobe da base'], ['tecnico', 'Técnico']]),
  g('barras', 'dados', 'Gráfico de barras', 'cresce', [['cresce', 'Crescem em cascata'], ['onda', 'Pílulas em onda'], ['fade', 'Aparecem']]),
];
export const GRUPO_MOVIMENTO = Object.fromEntries(GRUPOS_MOVIMENTO.map((x) => [x.id, x])) as Record<string, GrupoMovimento>;

/** Alternativa em uso para um grupo: a primeira escolhida pelo produto, senão a padrão. */
export function alternativa(grupo: string, escolhas?: Record<string, string[]>): string {
  const G = GRUPO_MOVIMENTO[grupo]; if (!G) throw new Error(`Grupo de movimento desconhecido: ${grupo}`);
  const e = escolhas?.[grupo]?.find((id) => G.alternativas.some((a) => a.id === id));
  return e ?? G.padrao;
}
