/**
 * Documentação gerada do código: docs/catalogo.md e docs/referencia/perfil.md.
 * Um teste compara os arquivos versionados com estas funções, então a doc não descola da biblioteca.
 */
import { CATALOGO, type CategoriaComponente } from '../catalogo';
import { IMPLEMENTACAO } from '../perfil/implementacao';
import { ESQUEMA_PERFIL, type No } from '../perfil/esquema';
import { PERFIL_PADRAO } from '../perfil/padrao';
import { PRESETS } from '../perfil/presets';
import { GRUPOS_MOVIMENTO } from '../movimento';
import { NOMES_ICONES, GLIFOS } from '../icones';

const AVISO = '<!-- Gerado por `pnpm gerar` a partir de packages/core/src. Não edite à mão. -->';
const CATEGORIAS: Record<CategoriaComponente, string> = {
  estrutura: 'Estrutura e layout', acao: 'Ação', entrada: 'Entrada', selecao: 'Seleção', feedback: 'Feedback', navegacao: 'Navegação',
  conteudo: 'Conteúdo', progresso: 'Progresso e carregamento', dados: 'Dados e gráficos', identidade: 'Identidade',
};
const esc = (s: string) => s.replace(/\|/g, '\\|');
const plat = (p: string[]) => (p.length === 2 ? 'web + native' : p[0] === 'web' ? 'só web' : 'só native');

/** docs/catalogo.md: índice compacto + API de cada componente. */
export function catalogoMarkdown(): string {
  const L: string[] = [AVISO, '', '# Catálogo de componentes', ''];
  L.push('Importe de `@geg-labs/react` (web) ou `@geg-labs/native` (Expo). Os nomes e as props são os mesmos nas duas plataformas, salvo onde indicado.', '');
  L.push('Estável: coberto por semver. Experimental: importe de `/experimental`, pode mudar em versão menor.', '');
  L.push('## Índice', '', '| Componente | Categoria | Para quê | Plataformas |', '|---|---|---|---|');
  for (const c of CATALOGO) L.push(`| [${c.nome}](#${c.nome.toLowerCase()}) | ${CATEGORIAS[c.categoria]} | ${esc(c.descricao)} | ${plat(c.plataformas)}${c.estabilidade === 'experimental' ? ' · experimental' : ''} |`);
  L.push('');
  for (const [cat, nomeCat] of Object.entries(CATEGORIAS)) {
    const cs = CATALOGO.filter((c) => c.categoria === cat);
    if (!cs.length) continue;
    L.push(`## ${nomeCat}`, '');
    for (const c of cs) {
      L.push(`### ${c.nome}`, '', c.descricao, '');
      L.push(`- **Quando usar:** ${c.quando}`);
      if (c.evite) L.push(`- **Evite:** ${c.evite}`);
      L.push(`- **Acessibilidade:** ${c.a11y}`);
      L.push(`- **Plataformas:** ${plat(c.plataformas)}${c.estabilidade === 'experimental' ? ' (experimental)' : ''}`, '');
      const ps = Object.entries(c.props);
      if (ps.length) { L.push('| Prop | Tipo e efeito |', '|---|---|'); for (const [k, v] of ps) L.push(`| \`${k}\` | ${esc(v)} |`); L.push(''); }
    }
  }
  L.push('## Ícones', '', `\`NomeIcone\`: ${NOMES_ICONES.map((n) => `\`${n}\``).join(', ')}.`, '', `Glifos do ícone do app: ${GLIFOS.map((n) => `\`${n}\``).join(', ')}.`, '');
  return L.join('\n');
}

function folhas(no: No, caminho: string, out: [string, No][]) {
  if (no.t === 'obj' && !caminho.endsWith('sobrescrever') && caminho !== 'movimento.escolhas' && caminho !== 'marca.sobrescrever') {
    for (const [k, v] of Object.entries(no.campos)) folhas(v, caminho ? `${caminho}.${k}` : k, out);
  } else out.push([caminho, no]);
}
const tipo = (n: No): string => {
  switch (n.t) {
    case 'enum': return n.v.filter(Boolean).map((x) => `\`${x}\``).join(' · ');
    case 'hex': return '`#RRGGBB`';
    case 'num': return `número ${n.min}–${n.max}`;
    case 'bool': return '`true` · `false`';
    case 'texto': return 'texto';
    case 'lista': return `lista de ${tipo(n.de)}`;
    default: return 'objeto';
  }
};
const valorPadrao = (c: string): string => {
  const v = c.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), PERFIL_PADRAO);
  if (v === undefined) return '—';
  if (typeof v === 'object') return Array.isArray(v) ? (v.length ? v.map((x) => `\`${x}\``).join(', ') : '[]') : '{}';
  return `\`${v}\``;
};
const ESTADO = { biblioteca: 'biblioteca', orientacao: 'orientação', laboratorio: 'laboratório' } as const;

/** docs/referencia/perfil.md: todos os campos do perfil, valor padrão e o que cada um muda. */
export function perfilMarkdown(): string {
  const L: string[] = [AVISO, '', '# Perfil de produto: referência', ''];
  L.push('Arquivo `geg.perfil.json`, exportado pelo playground. Tudo é opcional; o que faltar usa o padrão. JSON Schema: `@geg-labs/core/schema/perfil-2.json`.', '');
  L.push('Estado de cada campo:', '', '- **biblioteca**: os componentes aplicam sozinhos.', '- **orientação**: regra de composição para quem monta a tela; não muda componente.', '- **laboratório**: fica guardado no perfil; só parte dos valores existe na biblioteca. Valores fora dela geram aviso em `validarPerfil`.', '');
  const fs: [string, No][] = []; folhas(ESQUEMA_PERFIL, '', fs);
  L.push('| Campo | Valores | Padrão | Estado | O que muda |', '|---|---|---|---|---|');
  for (const [c, n] of fs) {
    if (c === '$schema' || c === 'versao') continue;
    const i = IMPLEMENTACAO[c] ?? IMPLEMENTACAO[c.split('.').slice(0, -1).join('.')];
    const estado = i ? ESTADO[i.estado] + (i.valoresBiblioteca ? ` (na biblioteca: ${i.valoresBiblioteca.map((x) => `\`${x}\``).join(', ')})` : '') : 'biblioteca';
    L.push(`| \`${c}\` | ${tipo(n)} | ${valorPadrao(c)} | ${estado} | ${esc(i?.nota ?? n.d ?? '')} |`);
  }
  L.push('', '## Presets', '', '| Chave | Nome | Descrição |', '|---|---|---|');
  for (const [k, p] of Object.entries(PRESETS)) L.push(`| \`${k}\` | ${p.nome} | ${esc(p.descricao)} |`);
  L.push('', 'Use `PRESETS[chave].perfil` (não o objeto do preset inteiro).', '');
  L.push('## Movimento: grupos e alternativas', '', 'A alternativa padrão de cada grupo é a que os componentes usam. As outras ficam em `movimento.escolhas` e no laboratório.', '');
  L.push('| Grupo | Padrão (estável) | Alternativas (experimentais) |', '|---|---|---|');
  for (const g of GRUPOS_MOVIMENTO) L.push(`| \`${g.id}\` ${g.nome} | \`${g.padrao}\` | ${g.alternativas.filter((a) => a.id !== g.padrao).map((a) => `\`${a.id}\``).join(', ')} |`);
  L.push('');
  return L.join('\n');
}
