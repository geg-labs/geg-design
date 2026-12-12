import { useId, useRef, type InputHTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import type { NomeIcone } from '@geg-labs/core';
import { Icone } from './identidade';
import { cx } from '../util';

function Rodape({ id, ajuda, erro }: { id: string; ajuda?: string; erro?: string }) {
  if (erro) return <span id={id} className="geg-ajuda geg-ajuda--erro"><Icone nome="alert" tamanho={14} />{erro}</span>;
  return ajuda ? <span id={id} className="geg-ajuda">{ajuda}</span> : null;
}

export interface CampoProps extends Omit<InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>, 'value' | 'onChange' | 'disabled'> {
  rotulo: string; valor?: string; aoMudar?: (v: string) => void;
  ajuda?: string; erro?: string; icone?: NomeIcone; fim?: ReactNode; linhas?: number; desativado?: boolean;
  /** Esconde o rótulo visualmente (continua para leitores de tela). Use só quando o contexto já diz o que é (ex.: busca). */
  rotuloOculto?: boolean;
}
export function Campo({ rotulo, valor, aoMudar, ajuda, erro, icone, fim, linhas, desativado, rotuloOculto, className, id, ...r }: CampoProps) {
  const auto = useId(); const cid = id ?? auto; const aid = `${cid}-ajuda`;
  const comum = { id: cid, value: valor, disabled: desativado, 'aria-invalid': erro ? true : undefined, 'aria-describedby': erro || ajuda ? aid : undefined,
    onChange: (e: { target: { value: string } }) => aoMudar?.(e.target.value) };
  return (
    <div className={className}>
      <label htmlFor={cid} className={cx('geg-rotulo', rotuloOculto && 'geg-oculto')}>{rotulo}</label>
      <div className={cx('geg-campo', !!linhas && 'geg-campo--multilinha')} data-erro={erro ? '' : undefined}>
        {icone && <Icone nome={icone} tamanho={18} />}
        {linhas ? <textarea rows={linhas} {...(r as object)} {...comum} /> : <input {...(r as InputHTMLAttributes<HTMLInputElement>)} {...comum} />}
        {fim}
      </div>
      <Rodape id={aid} ajuda={ajuda} erro={erro} />
    </div>
  );
}

export interface Opcao { valor: string; rotulo: string }
export interface SelecaoProps { rotulo: string; opcoes: Opcao[]; valor?: string; aoMudar?: (v: string) => void; ajuda?: string; erro?: string; desativado?: boolean; className?: string; id?: string }
export function Selecao({ rotulo, opcoes, valor, aoMudar, ajuda, erro, desativado, className, id }: SelecaoProps) {
  const auto = useId(); const cid = id ?? auto; const aid = `${cid}-ajuda`;
  return (
    <div className={className}>
      <label htmlFor={cid} className="geg-rotulo">{rotulo}</label>
      <div className="geg-campo" data-erro={erro ? '' : undefined}>
        <select id={cid} value={valor} disabled={desativado} onChange={(e) => aoMudar?.(e.target.value)} aria-invalid={erro ? true : undefined} aria-describedby={erro || ajuda ? aid : undefined}>
          {opcoes.map((o) => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}
        </select>
        <Icone nome="chevd" tamanho={18} />
      </div>
      <Rodape id={aid} ajuda={ajuda} erro={erro} />
    </div>
  );
}

export interface DeslizanteProps { rotulo: string; valor: number; aoMudar?: (v: number) => void; min?: number; max?: number; passo?: number; mostrarValor?: boolean; formatar?: (v: number) => string; desativado?: boolean; className?: string }
export function Deslizante({ rotulo, valor, aoMudar, min = 0, max = 100, passo = 1, mostrarValor = true, formatar = String, desativado, className }: DeslizanteProps) {
  const id = useId();
  const p = ((valor - min) / (max - min || 1)) * 100;
  return (
    <div className={className}>
      <div className="geg-linha" style={{ justifyContent: 'space-between' }}>
        <label htmlFor={id} className="geg-rotulo">{rotulo}</label>
        {mostrarValor && <span className="geg-ajuda geg-num" style={{ marginTop: 0 }} aria-hidden="true">{formatar(valor)}</span>}
      </div>
      <input id={id} type="range" className="geg-deslizante" min={min} max={max} step={passo} value={valor} disabled={desativado}
        aria-valuetext={formatar(valor)} style={{ ['--p' as string]: `${p}%` }} onChange={(e) => aoMudar?.(Number(e.target.value))} />
    </div>
  );
}

/** Navegação por setas num grupo de opções (radiogroup/tablist). */
export function useSetas(n: number, atual: number, escolher: (i: number) => void) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const aoTeclar = (e: KeyboardEvent) => {
    const k = e.key; let i = -1;
    if (k === 'ArrowRight' || k === 'ArrowDown') i = (atual + 1) % n;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') i = (atual - 1 + n) % n;
    else if (k === 'Home') i = 0; else if (k === 'End') i = n - 1;
    if (i < 0) return;
    e.preventDefault(); escolher(i); refs.current[i]?.focus();
  };
  return { refs, aoTeclar };
}
