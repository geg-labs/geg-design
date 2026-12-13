import type { ReactNode } from 'react';
import { DENSIDADES } from '@geg-labs/core';
import { Icone } from './identidade';
import { useGeg } from '../provedor';
import { cx } from '../util';

export interface Coluna<T> { chave: string; titulo: string; numerica?: boolean; ordenavel?: boolean; render?: (linha: T) => ReactNode; ocultarCompacto?: boolean }
export interface Ordem { chave: string; direcao: 'asc' | 'desc' }
export interface TabelaProps<T> {
  colunas: Coluna<T>[]; linhas: T[]; chave: (l: T) => string; rotulo: string;
  ordem?: Ordem; aoOrdenar?: (o: Ordem) => void;
  selecionadas?: Set<string>; aoSelecionar?: (s: Set<string>) => void;
  /** Padrão: o do perfil (tabelas.divisorias). */
  divisorias?: 'linhas' | 'zebra' | 'nenhuma';
  className?: string;
}
/** Tabela de dados. Ordenação e seleção são controladas por quem usa. */
export function Tabela<T>({ colunas, linhas, chave, rotulo, ordem, aoOrdenar, selecionadas, aoSelecionar, divisorias, className }: TabelaProps<T>) {
  const { temas } = useGeg(); const tp = temas.perfil.tabelas;
  const div = divisorias ?? tp.divisorias, linhaH = tp.densidade && tp.densidade !== 'herdar' ? DENSIDADES[tp.densidade].linhaTabela : undefined;
  const sel = selecionadas, todas = !!sel && linhas.length > 0 && linhas.every((l) => sel.has(chave(l)));
  const alguma = !!sel && !todas && linhas.some((l) => sel.has(chave(l)));
  const alternar = (k: string) => { if (!sel) return; const n = new Set(sel); n.has(k) ? n.delete(k) : n.add(k); aoSelecionar?.(n); };
  return (
    <div className={cx('geg-tabela-caixa', tp.moldura === 'plana' && 'geg-tabela-caixa--plana', className)} role="region" aria-label={rotulo} tabIndex={0}>
      <table className="geg-tabela" data-divisorias={div} data-cabecalho={tp.cabecalho} data-destaque={tp.destaqueLinha === false ? 'nao' : undefined} style={linhaH ? { ['--geg-linha-tabela' as string]: `${linhaH}px` } : undefined}>
        <thead><tr>
          {sel && <th scope="col" style={{ width: 40 }}><input type="checkbox" className="geg-caixa" aria-label="Selecionar todas" checked={todas}
            ref={(el) => { if (el) el.indeterminate = alguma; }} onChange={() => aoSelecionar?.(todas ? new Set() : new Set(linhas.map(chave)))} /></th>}
          {colunas.map((c) => {
            const ativa = ordem?.chave === c.chave;
            return (
              <th key={c.chave} scope="col" className={c.numerica ? 'geg-num' : undefined} aria-sort={ativa ? (ordem!.direcao === 'asc' ? 'ascending' : 'descending') : undefined}>
                {c.ordenavel ? (
                  <button type="button" onClick={() => aoOrdenar?.({ chave: c.chave, direcao: ativa && ordem!.direcao === 'asc' ? 'desc' : 'asc' })}>
                    {c.titulo}<Icone nome={ativa ? 'chevd' : 'sort'} tamanho={14} style={ativa && ordem!.direcao === 'asc' ? { transform: 'scaleY(-1)' } : undefined} />
                  </button>
                ) : c.titulo}
              </th>
            );
          })}
        </tr></thead>
        <tbody>
          {linhas.map((l) => {
            const k = chave(l), s = !!sel?.has(k);
            return (
              <tr key={k} aria-selected={sel ? s : undefined}>
                {sel && <td><input type="checkbox" className="geg-caixa" aria-label={`Selecionar ${k}`} checked={s} onChange={() => alternar(k)} /></td>}
                {colunas.map((c) => <td key={c.chave} className={c.numerica ? 'geg-num' : undefined}>{c.render ? c.render(l) : String((l as Record<string, unknown>)[c.chave] ?? '')}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export interface KpiProps { rotulo: string; valor: string; delta?: string; tendencia?: 'sobe' | 'desce' | 'neutra'; serie?: number[]; className?: string; /** Sem cartão: só um fio à esquerda. */ plano?: boolean }
/** Número-chave. A tendência vai em texto (seta + valor), não só cor. */
export function Kpi({ rotulo, valor, delta, tendencia = 'neutra', serie, plano, className }: KpiProps) {
  const seta = tendencia === 'sobe' ? '↑' : tendencia === 'desce' ? '↓' : '';
  return (
    <div className={cx('geg-kpi', plano && 'geg-kpi--plano', className)}>
      <span className="geg-sobrelinha">{rotulo}</span>
      <b>{valor}</b>
      {delta && <span className={cx('geg-kpi-delta', tendencia !== 'neutra' && `geg-kpi-delta--${tendencia}`)}>{seta && <span aria-hidden="true">{seta} </span>}<span className="geg-oculto">{tendencia === 'sobe' ? 'subiu ' : tendencia === 'desce' ? 'caiu ' : ''}</span>{delta}</span>}
      {serie && serie.length > 1 && <MiniLinha serie={serie} />}
    </div>
  );
}
/** Linha mínima (sparkline) com a curva suave da linguagem orgânica. */
export function MiniLinha({ serie, altura = 28, largura = 120 }: { serie: number[]; altura?: number; largura?: number }) {
  const mn = Math.min(...serie), mx = Math.max(...serie), k = (largura - 4) / (serie.length - 1);
  const pts = serie.map((v, i) => [2 + i * k, altura - 3 - ((v - mn) / (mx - mn || 1)) * (altura - 6)] as const);
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx1 = x0 + (x1 - x0) / 2; d += ` C${cx1.toFixed(1)} ${y0.toFixed(1)} ${cx1.toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`; }
  return <svg viewBox={`0 0 ${largura} ${altura}`} preserveAspectRatio="none" aria-hidden="true"><path d={d} fill="none" stroke="var(--geg-primaria)" strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>;
}
