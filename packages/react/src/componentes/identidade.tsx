import { ICONES, FAIXAS_ICONE, tracoIcone, tracosCobrinha, type NomeIcone, type Glifo, type PosicaoCobrinha } from '@geg-labs/core';
import type { CSSProperties, SVGProps } from 'react';
import { useGeg } from '../provedor';
import { cx } from '../util';

export interface IconeProps extends Omit<SVGProps<SVGSVGElement>, 'name'> { nome: NomeIcone; tamanho?: number; rotulo?: string }
/** Ícone de traço do conjunto GEG (viewBox 24, traço 2, cantos redondos). */
export function Icone({ nome, tamanho = 20, rotulo, className, ...r }: IconeProps) {
  return (
    <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} fill="none" stroke="currentColor" strokeWidth={tracoIcone(nome)} strokeLinecap="round" strokeLinejoin="round"
      className={cx('geg-icone', className)} {...(rotulo ? { role: 'img', 'aria-label': rotulo } : { 'aria-hidden': true })} focusable="false" {...r}>
      <path d={ICONES[nome]} />
    </svg>
  );
}

export interface IconeAppProps { glifo?: Glifo; forma?: 'casa' | 'plano'; tamanho?: number; className?: string; style?: CSSProperties }
/** Ícone do app. Glifo e forma vêm do perfil quando omitidos. */
export function IconeApp({ glifo, forma, tamanho = 34, className, style }: IconeAppProps) {
  const { temas } = useGeg();
  const g = glifo ?? temas.perfil.icone.glifo, f = forma ?? temas.perfil.icone.forma;
  return (
    <span className={cx('geg-icone-app', f === 'plano' && 'geg-icone-app--plano', className)} aria-hidden="true"
      style={{ width: tamanho, height: tamanho, borderRadius: `calc(var(--geg-raio-cartao) * .6 + 2px)`, ...style }}>
      {f === 'casa' ? (
        <svg viewBox="0 0 40 40" preserveAspectRatio="none">{FAIXAS_ICONE.map((t, i) => <path key={i} d={t.d} stroke="#fff" strokeOpacity={t.opacidade} strokeWidth={t.largura} fill="none" strokeLinecap="round" />)}</svg>
      ) : <svg viewBox="0 0 1 1" />}
      <Icone nome={g as NomeIcone} tamanho={Math.round(tamanho * 0.55)} />
    </span>
  );
}

export interface CobrinhaProps { posicao?: PosicaoCobrinha; cor?: string; className?: string }
/** Traços ondulados da identidade. Posição, intensidade e espessura vêm do perfil. */
export function Cobrinha({ posicao, cor, className }: CobrinhaProps) {
  const { tema } = useGeg();
  const pos = posicao ?? tema.cobrinha.posicao;
  if (pos === 'nenhuma') return null;
  const { caixa, tracos } = tracosCobrinha(pos, tema.cobrinha.opacidade, tema.cobrinha.traco);
  return (
    <svg className={cx('geg-cobrinha', pos === 'linha' && 'geg-cobrinha--linha', className)} viewBox={`0 0 ${caixa[0]} ${caixa[1]}`} preserveAspectRatio={pos === 'linha' ? 'none' : 'xMidYMid slice'} aria-hidden="true" focusable="false" style={cor ? { color: cor } : undefined}>
      {tracos.map((t, i) => <path key={i} d={t.d} transform={t.transformar} stroke="currentColor" strokeOpacity={t.opacidade} strokeWidth={t.largura} fill="none" strokeLinecap="round" vectorEffect={pos === 'linha' ? 'non-scaling-stroke' : undefined} />)}
    </svg>
  );
}
