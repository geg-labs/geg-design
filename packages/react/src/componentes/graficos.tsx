import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  cenaBarras, cenaCalendarioLongo, cenaCalendarioMes, cenaLinha, cenaMeta, cenaMiniLinha, cenaRanking, cenaRosca, resolverViz,
  type Cena, type DadosBarras, type DadosCalendarioLongo, type DadosCalendarioMes, type DadosLinha, type DadosMeta, type DadosRanking, type DadosRosca, type LinguagemViz, type Primitiva, type VizResolvida,
} from '@geg-labs/core';
import { useGeg } from '../provedor';
import { cx } from '../util';

function Prim({ p, L }: { p: Primitiva; L: VizResolvida }) {
  switch (p.t) {
    case 'caminho': return <path d={p.d} data-papel={p.papel} fill={p.preenchimento ?? 'none'} fillOpacity={p.opacidadePreenchimento} stroke={p.cor ?? 'none'} strokeWidth={p.largura} strokeDasharray={p.tracejado} strokeLinecap={p.ponta} strokeLinejoin="round" pathLength={p.papel === 'serie' && !p.tracejado ? 1 : undefined} />;
    case 'retangulo': return <rect x={p.x} y={p.y} width={Math.max(0, p.w)} height={Math.max(0, p.h)} rx={p.raio} fill={p.preenchimento} stroke={p.contorno} strokeWidth={p.larguraContorno} strokeDasharray={p.tracejado} opacity={p.opacidade} />;
    case 'circulo': return <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.preenchimento} stroke={p.contorno} strokeWidth={p.larguraContorno} />;
    case 'linha': return <line x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke={p.cor} strokeWidth={p.largura} strokeDasharray={p.tracejado} strokeLinecap={p.ponta} />;
    case 'texto': return <text x={p.x} y={p.y} fill={p.cor} fontSize={p.tamanho} fontWeight={p.peso} textAnchor={p.ancora} fontFamily={p.numero ? L.fonteNumeros : L.fonteRotulos} style={p.numero ? { fontVariantNumeric: 'tabular-nums' } : undefined}>{p.texto}</text>;
  }
}

export interface GraficoProps { cena: Cena; L: VizResolvida; titulo?: string; className?: string; responsivo?: boolean; tabelaVisivel?: boolean }
/**
 * Desenha uma cena do core. Acessível: descrição no SVG, alvos focáveis com setas, tabela equivalente.
 * Prefira os componentes prontos (GraficoLinha, GraficoBarras…); use este para cenas próprias.
 */
export function Grafico({ cena, L, titulo, className, responsivo = true, tabelaVisivel }: GraficoProps) {
  const [ativo, setAtivo] = useState<number | null>(null);
  const refs = useRef<(SVGRectElement | null)[]>([]);
  const id = useId();
  const a = ativo != null ? cena.alvos[ativo] : null;
  const tecla = (e: KeyboardEvent, i: number) => {
    const n = cena.alvos.length; let j = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = Math.min(n - 1, i + 1); else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = Math.max(0, i - 1);
    else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = n - 1; else if (e.key === 'Escape') { setAtivo(null); return; }
    if (j < 0) return; e.preventDefault(); refs.current[j]?.focus();
  };
  return (
    <figure className={cx('geg-grafico', className)} data-linguagem={L.id} style={{ margin: 0 }}>
      {titulo && <figcaption className="geg-grafico-titulo">{titulo}</figcaption>}
      <div className="geg-grafico-area">
        <svg viewBox={`0 0 ${cena.largura} ${cena.altura}`} width={responsivo ? '100%' : cena.largura} style={{ maxWidth: responsivo ? cena.largura : undefined, display: 'block', overflow: 'visible' }} role="group" aria-labelledby={`${id}-d`}>
          <desc id={`${id}-d`}>{cena.descricao}</desc>
          <g aria-hidden="true">{cena.itens.map((p, i) => <Prim key={i} p={p} L={L} />)}</g>
          {a?.mx != null && a.my != null && <g aria-hidden="true" className="geg-grafico-marca">
            {cena.alvos.length > 1 && a.h >= cena.altura - 1 && <line x1={a.mx} x2={a.mx} y1={4} y2={cena.altura - 20} stroke={L.contornoForte} strokeWidth={1} />}
            <circle cx={a.mx} cy={a.my} r={5} fill={a.cor ?? L.principal} stroke={L.superficie} strokeWidth={2} />
          </g>}
          {cena.alvos.map((al, i) => (
            <rect key={i} ref={(el) => { refs.current[i] = el; }} className="geg-grafico-alvo" x={al.x} y={al.y} width={al.w} height={al.h} fill="transparent"
              tabIndex={i === (ativo ?? 0) ? 0 : -1} role="img" aria-label={`${al.rotulo}: ${al.valor}`}
              onMouseEnter={() => setAtivo(i)} onMouseLeave={() => setAtivo(null)} onFocus={() => setAtivo(i)} onBlur={() => setAtivo(null)} onKeyDown={(e) => tecla(e, i)} onClick={() => setAtivo(i)} />
          ))}
        </svg>
        {a && <div className="geg-grafico-dica" role="presentation" style={{ left: `${((a.mx ?? a.x + a.w / 2) / cena.largura) * 100}%`, top: `${((a.my ?? a.y) / cena.altura) * 100}%` }}><b>{a.rotulo}</b><span>{a.valor}</span></div>}
      </div>
      {cena.legenda.length > 0 && (
        <ul className="geg-grafico-legenda">
          {cena.legenda.map((l) => <li key={l.nome}><i data-forma={l.forma} style={{ background: l.cor }} aria-hidden="true" /><span>{l.nome}</span>{l.valor && <b className="geg-num">{l.valor}</b>}</li>)}
        </ul>
      )}
      {cena.tabela.linhas.length > 0 && (
        <details className={cx('geg-grafico-dados', !tabelaVisivel && 'geg-grafico-dados--oculto')}>
          <summary>Ver dados</summary>
          <table className="geg-tabela"><thead><tr>{cena.tabela.colunas.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
            <tbody>{cena.tabela.linhas.map((l, i) => <tr key={i}>{l.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j} className="geg-num">{c}</td>)}</tr>)}</tbody></table>
        </details>
      )}
    </figure>
  );
}

function useLargura(inicial: number): [(el: HTMLElement | null) => void, number] {
  const [el, setEl] = useState<HTMLElement | null>(null); const [w, setW] = useState(inicial);
  useEffect(() => {
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => { const x = Math.round(e.contentRect.width); if (x > 40) setW(x); }); ro.observe(el); return () => ro.disconnect();
  }, [el]);
  return [setEl, w];
}
/** Linguagem resolvida do perfil atual (ou forçada — as outras linguagens são experimentais). */
export function useViz(linguagem?: LinguagemViz) { const { tema } = useGeg(); return useMemo(() => resolverViz(tema, linguagem), [tema, linguagem]); }

interface Base { titulo?: string; linguagem?: LinguagemViz; compacto?: boolean; className?: string; tabelaVisivel?: boolean }
function Fluido({ cria, largura, ...r }: Base & { cria: (L: VizResolvida, w: number) => Cena; largura: number }) {
  const L = useViz(r.linguagem); const [ref, w] = useLargura(largura);
  const cena = useMemo(() => cria(L, w), [cria, L, w]);
  return <div ref={ref} className={r.className}><Grafico cena={cena} L={L} titulo={r.titulo} tabelaVisivel={r.tabelaVisivel} /></div>;
}
export const GraficoLinha = ({ dados, altura, ...r }: Base & { dados: DadosLinha; altura?: number }) =>
  <Fluido {...r} largura={520} cria={useMemoCria((L, w) => cenaLinha(L, { titulo: r.titulo, ...dados }, { largura: w, altura, compacto: r.compacto }), [dados, altura, r.compacto, r.titulo])} />;
export const GraficoBarras = ({ dados, altura, ...r }: Base & { dados: DadosBarras; altura?: number }) =>
  <Fluido {...r} largura={300} cria={useMemoCria((L, w) => cenaBarras(L, { titulo: r.titulo, ...dados }, { largura: w, altura, compacto: r.compacto }), [dados, altura, r.compacto, r.titulo])} />;
export const GraficoRanking = ({ dados, ...r }: Base & { dados: DadosRanking }) =>
  <Fluido {...r} largura={420} cria={useMemoCria((L, w) => cenaRanking(L, { titulo: r.titulo, ...dados }, { largura: w, compacto: r.compacto || w < 360 }), [dados, r.compacto, r.titulo])} />;
export const GraficoMeta = ({ dados, ...r }: Base & { dados: DadosMeta }) =>
  <Fluido {...r} largura={420} cria={useMemoCria((L, w) => cenaMeta(L, { titulo: r.titulo, ...dados }, { largura: w }), [dados, r.titulo])} />;
function useMemoCria(f: (L: VizResolvida, w: number) => Cena, deps: unknown[]) { return useMemo(() => f, deps); } // eslint-disable-line react-hooks/exhaustive-deps

function Fixo({ cena, L, ...r }: Base & { cena: Cena; L: VizResolvida }) { return <div className={r.className}><Grafico cena={cena} L={L} titulo={r.titulo} tabelaVisivel={r.tabelaVisivel} /></div>; }
export function GraficoRosca({ dados, tamanho, ...r }: Base & { dados: DadosRosca; tamanho?: number }) {
  const L = useViz(r.linguagem); const cena = useMemo(() => cenaRosca(L, { titulo: r.titulo, ...dados }, { largura: tamanho }), [L, dados, tamanho, r.titulo]);
  return <Fixo {...r} cena={cena} L={L} className={cx('geg-grafico-rosca', r.className)} />;
}
export function CalendarioMes({ dados, ...r }: Base & { dados: DadosCalendarioMes }) {
  const L = useViz(r.linguagem); const cena = useMemo(() => cenaCalendarioMes(L, dados, { compacto: r.compacto }), [L, dados, r.compacto]);
  return <Fixo {...r} cena={cena} L={L} />;
}
export function CalendarioLongo({ dados, ...r }: Base & { dados: DadosCalendarioLongo }) {
  const L = useViz(r.linguagem); const cena = useMemo(() => cenaCalendarioLongo(L, dados, { compacto: r.compacto }), [L, dados, r.compacto]);
  return <Fixo {...r} cena={cena} L={L} />;
}
/** Minigráfico decorativo de tendência (aria-hidden; diga o número em texto ao lado). */
export function MiniGrafico({ valores, largura = 88, altura = 26, cor, linguagem }: { valores: number[]; largura?: number; altura?: number; cor?: string; linguagem?: LinguagemViz }) {
  const L = useViz(linguagem); const c = useMemo(() => cenaMiniLinha(L, valores, { largura, altura, cor }), [L, valores, largura, altura, cor]);
  return <svg viewBox={`0 0 ${c.largura} ${c.altura}`} width={largura} height={altura} aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>{c.itens.map((p, i) => <Prim key={i} p={p} L={L} />)}</svg>;
}
