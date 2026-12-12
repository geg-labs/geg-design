/** Linguagens de visualização. Orgânico é a estável (escolhida); as outras seguem experimentais. */
import { misturar, paraOklch, type Hex } from '../cor/oklch';
import type { Tema } from '../tema/criar';
import type { LinguagemViz, Curva, Perfil } from '../perfil/tipos';
import { completarPerfil } from '../perfil/padrao';
import { paletaCategorica, paletaDivergente, paletaSequencial } from './paletas';
import { caminhoDegrau, caminhoMonotono, caminhoReto, type Ponto } from './escalas';

export interface DefLinguagem {
  nome: string; descricao: string; estabilidade: 'estavel' | 'experimental';
  numeros: 'serifa' | 'arredondado' | 'mono' | 'archivo'; pesoNumero: number;
  categorica: string; sequencial: string; divergente: string; curva: Curva;
  grade: 'h' | 'pontos' | 'hv' | 'nenhuma'; traco: number; area: 0 | 1 | 2; pontos: 'fim' | 'todos';
  raioBarra: number; larguraBarra: number; rotulos: 'direto' | 'legenda'; anotar: boolean;
  /** Série principal: índice da paleta, ou 'texto'. */
  principal: number | 'texto'; destaque: number; contexto: 'texto-2' | number;
  comparacaoPontilhada: boolean; suavizarBarras: number;
}
export const LINGUAGENS_VIZ: Record<LinguagemViz, DefLinguagem> = {
  organico: { nome: 'Orgânico', estabilidade: 'estavel', descricao: 'Formas macias e números arredondados. Curva monótona (não inventa picos), marcas grossas, pontos em vez de quadrados, área suave.',
    numeros: 'arredondado', pesoNumero: 800, categorica: 'terra', sequencial: 'musgo', divergente: 'verde-roxo', curva: 'monotona', grade: 'pontos', traco: 3, area: 1, pontos: 'fim',
    raioBarra: 6, larguraBarra: 0.5, rotulos: 'legenda', anotar: false, principal: 0, destaque: 1, contexto: 1, comparacaoPontilhada: true, suavizarBarras: 0.55 },
  editorial: { nome: 'Editorial', estabilidade: 'experimental', descricao: 'Jornal e revista. Tinta escura e uma cor de destaque, rótulos diretos, anotações curtas.',
    numeros: 'serifa', pesoNumero: 600, categorica: 'tinta', sequencial: 'grafite', divergente: 'azul-laranja', curva: 'linear', grade: 'h', traco: 1.75, area: 0, pontos: 'fim',
    raioBarra: 0, larguraBarra: 0.56, rotulos: 'direto', anotar: true, principal: 0, destaque: 1, contexto: 'texto-2', comparacaoPontilhada: false, suavizarBarras: 0 },
  tecnico: { nome: 'Técnico', estabilidade: 'experimental', descricao: 'Instrumento de medida. Números monoespaçados, grade completa, todos os pontos.',
    numeros: 'mono', pesoNumero: 500, categorica: 'sinal', sequencial: 'aurora', divergente: 'petroleo-magenta', curva: 'linear', grade: 'hv', traco: 1.5, area: 0, pontos: 'todos',
    raioBarra: 0, larguraBarra: 0.7, rotulos: 'legenda', anotar: false, principal: 0, destaque: 2, contexto: 1, comparacaoPontilhada: false, suavizarBarras: 0 },
  bloco: { nome: 'Bloco', estabilidade: 'experimental', descricao: 'Cartaz suíço. Números enormes, barras pesadas em tinta e uma única cor forte.',
    numeros: 'archivo', pesoNumero: 800, categorica: 'atelie', sequencial: 'petroleo', divergente: 'azul-laranja', curva: 'linear', grade: 'nenhuma', traco: 3.5, area: 2, pontos: 'fim',
    raioBarra: 0, larguraBarra: 0.8, rotulos: 'direto', anotar: true, principal: 'texto', destaque: 1, contexto: 'texto-2', comparacaoPontilhada: false, suavizarBarras: 0 },
};
export const CURVAS_VIZ: Record<Curva, { nome: string; descricao: string; caminho: (p: Ponto[]) => string }> = {
  linear: { nome: 'Retas', descricao: 'Cada ponto é uma medida.', caminho: caminhoReto },
  monotona: { nome: 'Monótona', descricao: 'Suaviza sem inventar picos nem vales.', caminho: caminhoMonotono },
  degrau: { nome: 'Degraus', descricao: 'Contagens discretas.', caminho: caminhoDegrau },
};

/** Tudo o que um gráfico precisa, já em hex (serve para web e native). */
export interface VizResolvida {
  id: LinguagemViz; def: DefLinguagem;
  categorica: Hex[]; sequencial: Hex[]; divergente: Hex[];
  principal: Hex; destaque: Hex; contexto: Hex; suave: Hex;
  superficie: Hex; texto: Hex; texto2: Hex; trilho: Hex; contorno: Hex; contornoForte: Hex; sucesso: Hex; aviso: Hex; erro: Hex;
  fonteNumeros: string; fonteRotulos: string;
  /** Chaves das fontes acima (as mesmas de @geg-labs/fonts e de fontesNecessarias). */
  chaveNumeros: ChaveFonte; chaveRotulos: ChaveFonte;
  caminho: (p: Ponto[]) => string;
  /** Cor de texto legível sobre um tom da paleta sequencial. */
  tintaSobre: (fundo: Hex) => Hex;
}
/** Chaves de fonte: nomes dos CSS de @geg-labs/fonts e das famílias de @expo-google-fonts. */
export type ChaveFonte = 'jakarta' | 'inter' | 'nunito' | 'mono' | 'serifa' | 'archivo';
const CHAVE: Record<DefLinguagem['numeros'], ChaveFonte> = { serifa: 'serifa', arredondado: 'nunito', mono: 'mono', archivo: 'archivo' };
/** Pesos que os textos dos gráficos usam. */
export const PESOS_VIZ = [400, 500, 600, 700, 800] as const;
const PILHAS: Record<DefLinguagem['numeros'], string> = { serifa: "'Source Serif 4', Georgia, serif", arredondado: "'Nunito', system-ui, sans-serif", mono: "'JetBrains Mono', ui-monospace, monospace", archivo: "'Archivo', system-ui, sans-serif" };

/** Resolve a linguagem do perfil (com as paletas e a curva escolhidas) para um tema. */
export function resolverViz(tema: Tema, linguagem?: LinguagemViz): VizResolvida {
  const v = tema.perfil.visualizacao, id = linguagem ?? v.linguagem, d = LINGUAGENS_VIZ[id] ?? LINGUAGENS_VIZ.organico, c = tema.cores, proprio = !linguagem || linguagem === v.linguagem;
  const cat = paletaCategorica((proprio && v.paletas.categorica) || d.categorica, tema.modo, c.superficie);
  const seq = paletaSequencial((proprio && v.paletas.sequencial) || d.sequencial, tema.modo);
  const div = paletaDivergente((proprio && v.paletas.divergente) || d.divergente, tema.modo);
  const principal = d.principal === 'texto' ? c.texto : cat[d.principal];
  const curva: Curva = (proprio && v.curva) || d.curva;
  return {
    id, def: d, categorica: cat, sequencial: seq, divergente: div,
    principal, destaque: cat[d.destaque], contexto: d.contexto === 'texto-2' ? c['texto-2'] : cat[d.contexto] ?? c['texto-2'],
    suave: d.suavizarBarras ? misturar(principal, c.superficie, d.suavizarBarras) : principal,
    superficie: c.superficie, texto: c.texto, texto2: c['texto-2'], trilho: c.trilho, contorno: c.contorno, contornoForte: c['contorno-forte'], sucesso: c.sucesso, aviso: c.aviso, erro: c.erro,
    fonteNumeros: PILHAS[d.numeros], fonteRotulos: id === 'organico' ? PILHAS.arredondado : id === 'bloco' ? PILHAS.archivo : "'Inter', system-ui, sans-serif",
    chaveNumeros: CHAVE[d.numeros], chaveRotulos: id === 'organico' ? 'nunito' : id === 'bloco' ? 'archivo' : 'inter',
    caminho: CURVAS_VIZ[curva].caminho,
    tintaSobre: (f) => (paraOklch(f)[0] > 0.62 ? '#1A1A1A' : '#FFFFFF'),
  };
}

/**
 * Fontes que um perfil usa: texto, números e os gráficos da linguagem escolhida.
 * Web: importe `@geg-labs/fonts/<chave>.css` para cada uma. Native: carregue as famílias de
 * @expo-google-fonts correspondentes (veja `familiasNecessarias` em @geg-labs/native).
 */
export function fontesNecessarias(perfil?: Perfil): ChaveFonte[] {
  const p = completarPerfil(perfil), s = new Set<ChaveFonte>();
  if (p.tipografia.texto !== 'sistema') s.add(p.tipografia.texto);
  if (p.tipografia.numeros !== 'igual') s.add(p.tipografia.numeros);
  const id = p.visualizacao.linguagem, d = LINGUAGENS_VIZ[id] ?? LINGUAGENS_VIZ.organico;
  s.add(CHAVE[d.numeros]); s.add(id === 'organico' ? 'nunito' : id === 'bloco' ? 'archivo' : 'inter');
  return [...s];
}
