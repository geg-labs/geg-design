import { criarTemas, type Tema } from '../tema/criar';
import type { Perfil } from '../perfil/tipos';
import { TODOS_PAPEIS } from '../tema/cores';

const px = (v: number) => `${v}px`;

/** Variáveis CSS (--geg-*) de um tema. Os componentes web leem só estas variáveis. */
export function variaveisCss(t: Tema): Record<string, string> {
  const v: Record<string, string> = {};
  for (const p of TODOS_PAPEIS) v[`--geg-${p}`] = t.cores[p];
  const sup = t.superficie;
  v['--geg-borda-cartao'] = sup === 'contornada' ? `1px solid ${t.cores.contorno}` : sup === 'elevada' ? t.cores['borda-superficie'] : 'none';
  v['--geg-sombra-cartao'] = sup === 'elevada' ? t.cores['sombra-superficie'] : 'none';
  v['--geg-gradiente-cabecalho'] = `linear-gradient(135deg, ${t.cabecalho.gradiente[0]}, ${t.cabecalho.gradiente[1]})`;
  v['--geg-tinta-cabecalho'] = t.cabecalho.tinta;
  v['--geg-gradiente-icone'] = `linear-gradient(135deg, ${t.cores['icone-inicio']}, ${t.cores['icone-fim']})`;
  v['--geg-cobrinha-cor'] = t.cobrinha.cor;
  v['--geg-cobrinha-opacidade'] = String(t.cobrinha.opacidade);
  v['--geg-cobrinha-traco'] = String(t.cobrinha.traco);
  for (const [k, n] of Object.entries(t.raio)) v[`--geg-raio-${k}`] = px(n);
  const d = t.densidade;
  Object.assign(v, { '--geg-altura-controle': px(d.controle), '--geg-margem': px(d.margem), '--geg-vao': px(d.vao), '--geg-linha': px(d.linha), '--geg-linha-tabela': px(d.linhaTabela), '--geg-alvo-toque': px(d.alvoToque) });
  const tp = t.tipografia;
  v['--geg-fonte'] = tp.familia; v['--geg-fonte-numeros'] = tp.familiaNumeros; v['--geg-altura-linha'] = String(tp.alturaLinha);
  for (const [k, n] of Object.entries(tp.pesos)) v[`--geg-peso-${k}`] = String(n);
  for (const [k, n] of Object.entries(tp.tamanhos)) {
    if (typeof n === 'number') v[`--geg-tam-${k}`] = px(+n.toFixed(2));
    else if (typeof n === 'string') v[`--geg-tam-${k}`] = `var(--geg-${n})`;
    else v[`--geg-tam-${k}`] = n ? 'uppercase' : 'none';
  }
  const m = t.movimento;
  Object.assign(v, {
    '--geg-mov-micro': `${m.duracao.micro}ms`, '--geg-mov-curta': `${m.duracao.curta}ms`, '--geg-mov-media': `${m.duracao.media}ms`, '--geg-mov-longa': `${m.duracao.longa}ms`,
    '--geg-mov-curva': m.curva.entrada.css, '--geg-mov-curva-enfase': m.curva.enfase.css, '--geg-mov-curva-saida': m.curva.saida, '--geg-mov-curva-padrao': m.curva.padrao,
    '--geg-mov-desloc': px(m.deslocamento), '--geg-mov-escala': String(m.escala), '--geg-mov-cascata': `${m.cascata}ms`,
    '--geg-onda-amp': String(m.onda.amplitude), '--geg-onda-ciclo': `${m.onda.ciclo}ms`,
  });
  return v;
}
const bloco = (sel: string, v: Record<string, string>, ind = '  ') => `${sel} {\n${Object.entries(v).map(([k, x]) => `${ind}${k}: ${x};`).join('\n')}\n}`;

/**
 * Folha de estilo de variáveis do perfil.
 * Tema: segue o sistema; force com data-theme="claro" | "escuro" (também aceita light/dark) no <html>.
 */
export function cssDoPerfil(perfil: Perfil = {}, seletor = ':root'): string {
  const T = criarTemas(perfil), R = criarTemas(perfil, { reduzido: true });
  const c = variaveisCss(T.claro), e = variaveisCss(T.escuro);
  const soEscuro = Object.fromEntries(Object.entries(e).filter(([k, v]) => c[k] !== v));
  const red = Object.fromEntries(Object.entries(variaveisCss(R.claro)).filter(([k, v]) => k.startsWith('--geg-mov') && c[k] !== v || k === '--geg-onda-amp'));
  const esc = (s: string) => s.split(',').map((x) => x.trim()).map((x) => (x === ':root' ? ':root' : x)).join(', ');
  return [
    `/* GEG Labs Design System · perfil "${T.perfil.nome}" · gerado por @geg-labs/core. Não edite à mão. */`,
    bloco(`${esc(seletor)}`, { 'color-scheme': 'light dark', ...c }),
    `@media (prefers-color-scheme: dark) {\n${bloco(`  ${seletor}:not([data-theme="claro"]):not([data-theme="light"])`, soEscuro, '    ')}\n}`,
    bloco(`${seletor}[data-theme="escuro"], ${seletor}[data-theme="dark"]`, { 'color-scheme': 'dark', ...soEscuro }),
    bloco(`${seletor}[data-theme="claro"], ${seletor}[data-theme="light"]`, { 'color-scheme': 'light' }),
    `@media (prefers-reduced-motion: reduce) {\n${bloco(`  ${seletor}`, red, '    ')}\n}`,
  ].join('\n\n') + '\n';
}
