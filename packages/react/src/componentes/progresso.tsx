import { useEffect, useId, useState } from 'react';
import { amplitudeAssenta, caminhoAnelOndulado, caminhoOnda, ONDA } from '@geg-labs/core';
import { useGeg } from '../provedor';
import { cx } from '../util';

const pct = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 100);
function propsBarra(valor: number | undefined, rotulo: string) {
  return valor == null ? { role: 'progressbar', 'aria-label': rotulo, 'aria-busy': true } : { role: 'progressbar', 'aria-label': rotulo, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct(valor) };
}

export interface ProgressoProps { valor?: number; rotulo?: string; className?: string }
export function Progresso({ valor, rotulo = 'Progresso', className }: ProgressoProps) {
  return <div {...propsBarra(valor, rotulo)} className={cx('geg-progresso', valor == null && 'geg-progresso--indeterminado', className)}><i style={{ width: `${pct(valor ?? 0)}%` }} /></div>;
}

/** Mede a largura de um elemento (para desenhar a onda em px reais). */
function useLargura(): [(el: Element | null) => void, number] {
  const [el, setEl] = useState<Element | null>(null); const [w, setW] = useState(240);
  useEffect(() => {
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(24, Math.round(e.contentRect.width)))); ro.observe(el); return () => ro.disconnect();
  }, [el]);
  return [setEl, w];
}

export interface ProgressoOndaProps { valor?: number; rotulo?: string; assenta?: boolean; className?: string }
/** A onda da identidade. Determinado: onda até o valor, trilho reto depois; assenta ao chegar em 100%. */
export function ProgressoOnda({ valor, rotulo = 'Progresso', assenta = true, className }: ProgressoOndaProps) {
  const { tema } = useGeg();
  const [ref, w] = useLargura();
  const clip = `geg-onda-${useId().replace(/:/g, '')}`;
  const ampBase = ONDA.amplitude * tema.movimento.onda.amplitude;
  const v = valor == null ? 1 : Math.max(0, Math.min(1, valor));
  const amp = valor == null || !assenta ? ampBase : amplitudeAssenta(v, ampBase);
  const x1 = valor == null ? w : Math.max(0, v * w), y = 6, t = ONDA.traco;
  const movendo = amp > 0 && !tema.movimento.reduzido;
  return (
    <svg ref={ref} {...propsBarra(valor, rotulo)} className={cx('geg-onda', className)} viewBox={`0 0 ${w} 12`} preserveAspectRatio="none">
      {valor != null && x1 < w && <path className="geg-onda-trilho" d={`M${Math.min(w, x1 + 8)} ${y}H${w - t / 2}`} strokeWidth={t} strokeLinecap="round" fill="none" />}
      <clipPath id={clip}><rect x="0" y="0" width={x1} height="12" /></clipPath>
      {x1 > 0 && (
        <g clipPath={`url(#${clip})`}>
          <path className={movendo ? 'geg-onda-movel' : undefined} d={caminhoOnda(t / 2, w + 24, y, amp)} stroke="currentColor" strokeWidth={t} strokeLinecap="round" fill="none" />
        </g>
      )}
    </svg>
  );
}

export interface AnelProps { valor?: number; tamanho?: number; ondulado?: boolean; rotulo?: string; mostrarValor?: boolean; className?: string }
export function Anel({ valor, tamanho = 48, ondulado, rotulo = 'Progresso', mostrarValor, className }: AnelProps) {
  const { tema } = useGeg();
  const c = tamanho / 2, tr = Math.max(3, tamanho / 12), r = c - tr - 2, circ = 2 * Math.PI * r;
  const v = valor == null ? 0.28 : Math.max(0, Math.min(1, valor));
  const amp = ondulado && !tema.movimento.reduzido ? Math.max(1, tr * 0.45) * tema.movimento.onda.amplitude : 0;
  return (
    <span {...propsBarra(valor, rotulo)} className={cx('geg-anel', className)}>
      <svg width={tamanho} height={tamanho} viewBox={`0 0 ${tamanho} ${tamanho}`}>
        <circle cx={c} cy={c} r={r} fill="none" stroke="var(--geg-trilho)" strokeWidth={tr} />
        {amp > 0 ? (
          <path className={valor == null ? 'geg-anel-girando' : undefined} d={caminhoAnelOndulado(c, r, Math.round(r / 2.6), amp)} fill="none" stroke="currentColor" strokeWidth={tr} strokeLinecap="round"
            pathLength={100} strokeDasharray={`${v * 100} 100`} />
        ) : (
          <circle className={valor == null ? 'geg-anel-girando' : undefined} cx={c} cy={c} r={r} fill="none" stroke="currentColor" strokeWidth={tr} strokeLinecap="round"
            strokeDasharray={`${v * circ} ${circ}`} transform={`rotate(-90 ${c} ${c})`} style={{ transition: 'stroke-dasharray var(--geg-mov-media) var(--geg-mov-curva-padrao)' }} />
        )}
      </svg>
      {mostrarValor && valor != null && <span className="geg-num">{pct(valor)}%</span>}
    </span>
  );
}

export const Girador = ({ rotulo = 'Carregando', className }: { rotulo?: string; className?: string }) => (
  <span role="status" aria-label={rotulo} className={className} style={{ display: 'inline-flex', color: 'var(--geg-primaria)' }}><span className="geg-girador" aria-hidden="true" /></span>
);

export interface PassosProps { passos: string[]; atual: number; className?: string }
export function Passos({ passos, atual, className }: PassosProps) {
  return (
    <ol className={cx('geg-passos', className)}>
      {passos.map((p, i) => {
        const estado = i < atual ? 'feito' : i === atual ? 'atual' : 'futuro';
        return <li key={i} data-estado={estado} aria-current={estado === 'atual' ? 'step' : undefined}><i aria-hidden="true">{i < atual ? '✓' : i + 1}</i><span className={i === atual ? undefined : 'geg-oculto'}>{p}{estado === 'feito' ? ' (concluído)' : ''}</span></li>;
      })}
    </ol>
  );
}

export interface EsqueletoProps { largura?: number | string; altura?: number; raio?: number; className?: string }
export const Esqueleto = ({ largura = '100%', altura = 14, raio, className }: EsqueletoProps) => (
  <span aria-hidden="true" className={cx('geg-esqueleto', className)} style={{ display: 'block', width: largura, height: altura, borderRadius: raio }} />
);
