/**
 * O que cada campo do perfil muda de fato. Nem tudo que o perfil guarda vira componente:
 * - biblioteca: os componentes leem e aplicam;
 * - orientacao: regra de composição para quem monta telas (pessoas e agentes), sem efeito automático;
 * - laboratorio: guardado no perfil; só alguns valores existem na biblioteca, o resto vive em labs/.
 */
import { GRUPO_MOVIMENTO } from '../movimento';
import type { Perfil } from './tipos';
import type { ErroPerfil } from './validar';

export type EstadoCampo = 'biblioteca' | 'orientacao' | 'laboratorio';
export const IMPLEMENTACAO: Record<string, { estado: EstadoCampo; nota: string; valoresBiblioteca?: string[] }> = {
  'marca.primaria': { estado: 'biblioteca', nota: 'Gera os 48 papéis de cor dos dois temas.' },
  'marca.sobrescrever': { estado: 'biblioteca', nota: 'Troca papéis específicos.' },
  neutros: { estado: 'biblioteca', nota: 'Neutros tingidos ou fixos.' },
  'tipografia.texto': { estado: 'biblioteca', nota: 'Família de texto (carregue a fonte: @geg-labs/fonts ou @expo-google-fonts).' },
  'tipografia.numeros': { estado: 'biblioteca', nota: 'Família dos números (Kpi, tabelas, gráficos).' },
  'tipografia.pesos': { estado: 'biblioteca', nota: 'Pesos de título, item, botão…' },
  'tipografia.hierarquia': { estado: 'biblioteca', nota: 'Tamanhos de título e seção.' },
  'cabecalho.estilo': { estado: 'biblioteca', nota: 'Expressivo, tonal ou neutro.' },
  'cabecalho.desktop': { estado: 'orientacao', nota: 'Como o cabeçalho se comporta em telas largas (alto, faixa, resumo). Monte com Cabecalho + conteúdo.' },
  'cobrinha.posicao': { estado: 'biblioteca', nota: 'Posição no Cabecalho.' },
  'cobrinha.intensidade': { estado: 'biblioteca', nota: 'Opacidade dos traços.' },
  'cobrinha.escala': { estado: 'biblioteca', nota: 'Espessura dos traços.' },
  'cobrinha.usos': { estado: 'biblioteca', nota: "'cabecalho' liga a cobrinha no Cabecalho; ProgressoOnda e Anel ondulado são os usos de progresso. Os demais usos (áudio, divisor, botão, conquista) estão no laboratório.", valoresBiblioteca: ['cabecalho', 'download', 'assenta', 'indet', 'anel'] },
  'forma.raio': { estado: 'biblioteca', nota: 'Raios de controle, campo, cartão, chip e etiqueta.' },
  'forma.densidade': { estado: 'biblioteca', nota: 'Alturas, margens, linhas e alvo de toque.' },
  'forma.superficie': { estado: 'biblioteca', nota: 'Contornada, elevada ou plana.' },
  'forma.agrupamento': { estado: 'biblioteca', nota: 'Grupo e Cartao em cartão, híbrido ou lista.' },
  'forma.redundancia': { estado: 'orientacao', nota: "'enxuto': não repetir no item o que o título da seção já diz." },
  'forma.composicaoDesktop': { estado: 'orientacao', nota: 'Grade, lista + detalhe, ou colunas em telas ≥ 1024.' },
  'movimento.perfil': { estado: 'biblioteca', nota: 'Durações, curvas, deslocamento e escala.' },
  'movimento.velocidade': { estado: 'biblioteca', nota: 'Multiplica as durações.' },
  'movimento.intensidade': { estado: 'biblioteca', nota: 'Deslocamento, escala e força da mola.' },
  'movimento.amplitude': { estado: 'biblioteca', nota: 'Amplitude das ondas.' },
  'movimento.curva': { estado: 'biblioteca', nota: 'Curva de entrada e ênfase.' },
  'movimento.escolhas': { estado: 'laboratorio', nota: 'Alternativas por grupo de animação. Os componentes usam a alternativa padrão de cada grupo; as outras estão em labs/ e em MOVIMENTO_EXPERIMENTAL.' },
  'visualizacao.linguagem': { estado: 'biblioteca', nota: 'Orgânico é estável; editorial, técnico e bloco são experimentais (funcionam, sem garantia de semver).', valoresBiblioteca: ['organico'] },
  'visualizacao.paletas': { estado: 'biblioteca', nota: 'Paletas categórica, sequencial e divergente.' },
  'visualizacao.curva': { estado: 'biblioteca', nota: 'Curva das linhas.' },
  'visualizacao.indicadores': { estado: 'laboratorio', nota: 'Estilos de indicador. Na biblioteca há Kpi; os outros estilos estão em labs/.' },
  'visualizacao.calendario': { estado: 'laboratorio', nota: "Na biblioteca: CalendarioMes ('mes').", valoresBiblioteca: ['mes'] },
  'visualizacao.calendarioLongo': { estado: 'laboratorio', nota: "Na biblioteca: CalendarioLongo ('macio').", valoresBiblioteca: ['macio'] },
  'tabelas.densidade': { estado: 'biblioteca', nota: 'Altura das linhas da Tabela.' },
  'tabelas.divisorias': { estado: 'biblioteca', nota: 'Linhas, zebra ou nenhuma.' },
  'tabelas.cabecalho': { estado: 'biblioteca', nota: 'Cabeçalho discreto ou destacado.' },
  'tabelas.moldura': { estado: 'biblioteca', nota: 'Com ou sem moldura.' },
  'tabelas.destaqueLinha': { estado: 'biblioteca', nota: 'Realce ao passar o mouse.' },
  'tema.padrao': { estado: 'biblioteca', nota: 'Tema inicial do GegProvider.' },
  'icone.glifo': { estado: 'biblioteca', nota: 'Glifo do IconeApp.' },
  'icone.forma': { estado: 'biblioteca', nota: 'Casa (com faixas) ou plano.' },
};

/** Avisos para valores do perfil que a biblioteca ainda não aplica (ficam guardados). */
export function avisosDeImplementacao(p: Perfil): ErroPerfil[] {
  const out: ErroPerfil[] = [];
  const get = (c: string) => c.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), p);
  for (const [c, info] of Object.entries(IMPLEMENTACAO)) {
    const v = get(c); if (v === undefined || !info.valoresBiblioteca) continue;
    const fora = (Array.isArray(v) ? v : [v]).filter((x) => typeof x === 'string' && x && !info.valoresBiblioteca!.includes(x));
    if (fora.length) out.push({ caminho: c, mensagem: `${fora.join(', ')}: ${c === 'visualizacao.linguagem' ? 'experimental' : 'só no laboratório'}. ${info.nota}` });
  }
  for (const [g, alts] of Object.entries(p.movimento?.escolhas ?? {})) {
    const grupo = GRUPO_MOVIMENTO[g]; if (!grupo) continue;
    const exp = alts.filter((a) => grupo.alternativas.find((x) => x.id === a)?.estabilidade === 'experimental');
    if (exp.length) out.push({ caminho: `movimento.escolhas.${g}`, mensagem: `${exp.join(', ')}: alternativa experimental, os componentes usam '${grupo.padrao}'.` });
  }
  return out;
}
