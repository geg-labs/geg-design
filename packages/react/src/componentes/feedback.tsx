import { cloneElement, createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactElement, type ReactNode, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import type { NomeIcone } from '@geg-labs/core';
import { Icone } from './identidade';
import { Botao, BotaoIcone } from './acao';
import { cx } from '../util';

export interface Acao { rotulo: string; aoPressionar: () => void }
type Tom = 'sucesso' | 'aviso' | 'erro' | 'info';
const ICONE_TOM: Record<Tom, NomeIcone> = { sucesso: 'check', aviso: 'alert', erro: 'alert', info: 'info' };

export interface AlertaProps { tom?: Tom; titulo: string; children?: ReactNode; acao?: Acao; aoFechar?: () => void; className?: string }
export function Alerta({ tom = 'info', titulo, children, acao, aoFechar, className }: AlertaProps) {
  return (
    <div role={tom === 'erro' ? 'alert' : 'status'} className={cx('geg-alerta', `geg-alerta--${tom}`, className)}>
      <Icone nome={ICONE_TOM[tom]} tamanho={20} />
      <div className="geg-alerta-texto"><b>{titulo}</b>{children && <span>{children}</span>}</div>
      {acao && <Botao variante="fantasma" tamanho="pequeno" aoPressionar={acao.aoPressionar}>{acao.rotulo}</Botao>}
      {aoFechar && <BotaoIcone icone="x" rotulo="Fechar" aoPressionar={aoFechar} tamanhoIcone={18} style={{ width: 32, height: 32 }} />}
    </div>
  );
}

/* ---------- Notificação (toast) ---------- */
export interface Notificacao { id?: number; texto: string; acao?: Acao; duracao?: number }
interface CtxNotif { mostrar: (n: Notificacao) => number; fechar: (id: number) => void }
const CtxN = createContext<CtxNotif | null>(null);
let seq = 0;
/** Envolve o app (dentro do GegProvider) para usar useNotificacao(). */
export function NotificacoesProvider({ children }: { children?: ReactNode }) {
  const [lista, setLista] = useState<(Notificacao & { id: number })[]>([]);
  const fechar = useCallback((id: number) => setLista((l) => l.filter((x) => x.id !== id)), []);
  const mostrar = useCallback((n: Notificacao) => { const id = ++seq; setLista((l) => [...l.slice(-2), { ...n, id }]); return id; }, []);
  return (
    <CtxN.Provider value={{ mostrar, fechar }}>
      {children}
      <div className="geg-notificacoes" aria-live="polite" role="status">
        {lista.map((n) => <ItemNotificacao key={n.id} n={n} fechar={() => fechar(n.id)} />)}
      </div>
    </CtxN.Provider>
  );
}
function ItemNotificacao({ n, fechar }: { n: Notificacao; fechar: () => void }) {
  const [pausado, setPausado] = useState(false);
  useEffect(() => { if (pausado) return; const t = setTimeout(fechar, n.duracao ?? 4000); return () => clearTimeout(t); }, [pausado, fechar, n.duracao]);
  return (
    <div className="geg-notificacao" onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)} onFocus={() => setPausado(true)} onBlur={() => setPausado(false)}>
      <span>{n.texto}</span>
      {n.acao && <Botao variante="fantasma" tamanho="pequeno" aoPressionar={() => { n.acao!.aoPressionar(); fechar(); }}>{n.acao.rotulo}</Botao>}
    </div>
  );
}
export function useNotificacao(): CtxNotif {
  const c = useContext(CtxN);
  if (!c) throw new Error('useNotificacao precisa de <NotificacoesProvider> acima.');
  return c;
}

/* ---------- Diálogo ---------- */
const FOCAVEIS = 'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
export interface DialogoProps { aberto: boolean; titulo: string; children?: ReactNode; acoes?: ReactNode; aoFechar: () => void; className?: string }
export function Dialogo({ aberto, titulo, children, acoes, aoFechar, className }: DialogoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!aberto) return;
    const antes = document.activeElement as HTMLElement | null;
    const el = ref.current!;
    (el.querySelector<HTMLElement>(FOCAVEIS) ?? el).focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); aoFechar(); }
      if (e.key !== 'Tab') return;
      const f = [...el.querySelectorAll<HTMLElement>(FOCAVEIS)]; if (!f.length) return;
      const [a, z] = [f[0], f[f.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('keydown', tecla); antes?.focus?.(); };
  }, [aberto, aoFechar]);
  if (!aberto) return null;
  const raiz = (ref.current?.closest('.geg-app') as HTMLElement | null) ?? (typeof document !== 'undefined' ? document.querySelector<HTMLElement>('.geg-app') : null);
  const conteudo = (
    <div className="geg-veu" onMouseDown={(e) => { if (e.target === e.currentTarget) aoFechar(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className={cx('geg-dialogo', className)}>
        <h2 id={id}>{titulo}</h2>
        <div className="geg-dialogo-corpo">{children}</div>
        {acoes && <div className="geg-dialogo-acoes">{acoes}</div>}
      </div>
    </div>
  );
  return raiz ? createPortal(conteudo, raiz) : conteudo;
}

/* ---------- Menu ---------- */
export type ItemMenu = { rotulo: string; icone?: NomeIcone; perigo?: boolean; aoPressionar: () => void } | 'separador';
export interface MenuProps { gatilho: ReactElement<Record<string, unknown>>; itens: ItemMenu[]; alinhar?: 'direita' | 'esquerda'; rotulo?: string }
export function Menu({ gatilho, itens, alinhar = 'direita', rotulo }: MenuProps) {
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null); const gat = useRef<HTMLElement>(null);
  const id = useId();
  const fechar = useCallback((devolver = true) => { setAberto(false); if (devolver) gat.current?.focus(); }, []);
  useEffect(() => {
    if (!aberto) return;
    caixa.current?.querySelector<HTMLElement>('[role=menuitem]')?.focus();
    const fora = (e: MouseEvent) => { if (!caixa.current?.parentElement?.contains(e.target as Node)) fechar(false); };
    document.addEventListener('mousedown', fora);
    return () => document.removeEventListener('mousedown', fora);
  }, [aberto, fechar]);
  const tecla = (e: ReactKeyboardEvent) => {
    const f = [...(caixa.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])];
    const i = f.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); fechar(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); f[(i + 1) % f.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); f[(i - 1 + f.length) % f.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); f[0]?.focus(); } else if (e.key === 'End') { e.preventDefault(); f[f.length - 1]?.focus(); }
  };
  return (
    <span className="geg-menu-ancora">
      {cloneElement(gatilho, { ref: gat, 'aria-haspopup': 'menu', 'aria-expanded': aberto, 'aria-controls': aberto ? id : undefined, aoPressionar: () => setAberto((a) => !a) })}
      {aberto && (
        <div ref={caixa} id={id} role="menu" aria-label={rotulo} className={cx('geg-menu', alinhar === 'esquerda' && 'geg-menu--esquerda')} onKeyDown={tecla}>
          {itens.map((it, i) => it === 'separador' ? <hr key={i} /> : (
            <button key={i} type="button" role="menuitem" tabIndex={-1} className={cx('geg-menu-item', it.perigo && 'geg-menu-item--perigo')} onClick={() => { fechar(); it.aoPressionar(); }}>
              {it.icone && <Icone nome={it.icone} tamanho={18} />}{it.rotulo}
            </button>
          ))}
        </div>
      )}
    </span>
  );
}

/* ---------- Dica ---------- */
export interface DicaProps { texto: string; children: ReactElement<Record<string, unknown>> }
export function Dica({ texto, children }: DicaProps) {
  const [v, setV] = useState(false); const id = useId();
  useEffect(() => { if (!v) return; const t = (e: KeyboardEvent) => e.key === 'Escape' && setV(false); document.addEventListener('keydown', t); return () => document.removeEventListener('keydown', t); }, [v]);
  return (
    <span className="geg-dica-ancora" onMouseEnter={() => setV(true)} onMouseLeave={() => setV(false)} onFocus={() => setV(true)} onBlur={() => setV(false)}>
      {cloneElement(children, { 'aria-describedby': v ? id : undefined })}
      {v && <span role="tooltip" id={id} className="geg-dica">{texto}</span>}
    </span>
  );
}
