import { useEffect, useId, useRef, type ReactNode } from 'react';
import type { NomeIcone } from '@geg-labs/core';
import { Icone } from './identidade';
import { useSetas, type Opcao } from './entrada';
import { cx } from '../util';

export interface CaixaProps { rotulo: ReactNode; marcado?: boolean; indeterminado?: boolean; aoMudar?: (v: boolean) => void; desativado?: boolean; className?: string; rotuloOculto?: boolean }
export function Caixa({ rotulo, marcado, indeterminado, aoMudar, desativado, className, rotuloOculto }: CaixaProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminado; }, [indeterminado]);
  return (
    <label className={cx('geg-escolha', className)}>
      <input ref={ref} type="checkbox" className="geg-caixa" checked={!!marcado} disabled={desativado} onChange={(e) => aoMudar?.(e.target.checked)} />
      <span className={rotuloOculto ? 'geg-oculto' : undefined}>{rotulo}</span>
    </label>
  );
}

export interface GrupoRadioProps { rotulo: string; opcoes: Opcao[]; valor?: string; aoMudar?: (v: string) => void; desativado?: boolean; className?: string; horizontal?: boolean }
/** Grupo de radios nativos (setas já funcionam pelo navegador). */
export function GrupoRadio({ rotulo, opcoes, valor, aoMudar, desativado, className, horizontal }: GrupoRadioProps) {
  const nome = useId();
  return (
    <fieldset className={className} style={{ border: 0, margin: 0, padding: 0 }}>
      <legend className="geg-rotulo">{rotulo}</legend>
      <div style={{ display: 'flex', flexDirection: horizontal ? 'row' : 'column', gap: horizontal ? 16 : 0, flexWrap: 'wrap' }}>
        {opcoes.map((o) => <Radio key={o.valor} nome={nome} rotulo={o.rotulo} marcado={valor === o.valor} desativado={desativado} aoMarcar={() => aoMudar?.(o.valor)} />)}
      </div>
    </fieldset>
  );
}
export interface RadioProps { rotulo: ReactNode; nome?: string; marcado?: boolean; aoMarcar?: () => void; desativado?: boolean }
export function Radio({ rotulo, nome, marcado, aoMarcar, desativado }: RadioProps) {
  return (
    <label className="geg-escolha">
      <input type="radio" className="geg-radio" name={nome} checked={!!marcado} disabled={desativado} onChange={() => aoMarcar?.()} />
      <span>{rotulo}</span>
    </label>
  );
}

export interface InterruptorProps { rotulo: string; ligado?: boolean; aoMudar?: (v: boolean) => void; desativado?: boolean; className?: string; descricao?: string }
/** Liga/desliga. Rótulo à esquerda, interruptor à direita. */
export function Interruptor({ rotulo, ligado, aoMudar, desativado, className, descricao }: InterruptorProps) {
  const id = useId();
  return (
    <div className={cx('geg-linha', className)} style={{ justifyContent: 'space-between', gap: 12, minHeight: 'var(--geg-alvo-toque)' }}>
      <span style={{ flex: 1 }}><span id={id}>{rotulo}</span>{descricao && <span className="geg-ajuda" style={{ marginTop: 2 }}>{descricao}</span>}</span>
      <button type="button" role="switch" aria-checked={!!ligado} aria-labelledby={id} disabled={desativado} className="geg-interruptor" onClick={() => aoMudar?.(!ligado)} />
    </div>
  );
}

export interface SegmentadoProps { opcoes: Opcao[]; valor: string; aoMudar?: (v: string) => void; rotulo: string; className?: string }
export function Segmentado({ opcoes, valor, aoMudar, rotulo, className }: SegmentadoProps) {
  const atual = Math.max(0, opcoes.findIndex((o) => o.valor === valor));
  const { refs, aoTeclar } = useSetas(opcoes.length, atual, (i) => aoMudar?.(opcoes[i].valor));
  return (
    <div role="radiogroup" aria-label={rotulo} className={cx('geg-segmentado', className)} onKeyDown={aoTeclar}>
      {opcoes.map((o, i) => (
        <button key={o.valor} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={i === atual} tabIndex={i === atual ? 0 : -1} onClick={() => aoMudar?.(o.valor)}>{o.rotulo}</button>
      ))}
    </div>
  );
}

export interface ChipProps { rotulo: string; ativo?: boolean; aoPressionar?: () => void; aoRemover?: () => void; contagem?: number; icone?: NomeIcone; className?: string }
export function Chip({ rotulo, ativo, aoPressionar, aoRemover, contagem, icone, className }: ChipProps) {
  if (aoRemover) return (
    <span className={cx('geg-chip', 'geg-chip--entrada', className)}>
      {icone && <Icone nome={icone} tamanho={16} />}{rotulo}
      <button type="button" aria-label={`Remover ${rotulo}`} onClick={aoRemover}><Icone nome="x" tamanho={14} /></button>
    </span>
  );
  return (
    <button type="button" className={cx('geg-chip', className)} aria-pressed={!!ativo} onClick={aoPressionar}>
      {ativo ? <Icone nome="check" tamanho={16} /> : icone && <Icone nome={icone} tamanho={16} />}
      {rotulo}{contagem != null && <span className="geg-chip-n">{contagem}</span>}
    </button>
  );
}
