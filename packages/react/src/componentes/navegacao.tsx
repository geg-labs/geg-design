import { useId, type ReactNode } from 'react';
import type { NomeIcone } from '@geg-labs/core';
import { Icone } from './identidade';
import { useSetas, type Opcao } from './entrada';
import { cx } from '../util';

export interface AbasProps { abas: Opcao[]; valor: string; aoMudar?: (v: string) => void; rotulo?: string; className?: string; idPainel?: (v: string) => string }
/** Abas. Ligue cada painel com `idPainel` (aria-controls) e role="tabpanel". */
export function Abas({ abas, valor, aoMudar, rotulo, className, idPainel }: AbasProps) {
  const atual = Math.max(0, abas.findIndex((a) => a.valor === valor));
  const { refs, aoTeclar } = useSetas(abas.length, atual, (i) => aoMudar?.(abas[i].valor));
  return (
    <div role="tablist" aria-label={rotulo} className={cx('geg-abas', className)} onKeyDown={aoTeclar}>
      {abas.map((a, i) => (
        <button key={a.valor} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" aria-selected={i === atual} tabIndex={i === atual ? 0 : -1}
          aria-controls={idPainel?.(a.valor)} onClick={() => aoMudar?.(a.valor)}>{a.rotulo}</button>
      ))}
    </div>
  );
}

export interface TrilhaProps { itens: { rotulo: string; href?: string }[]; className?: string }
export function Trilha({ itens, className }: TrilhaProps) {
  return (
    <nav aria-label="Você está em" className={cx('geg-trilha', className)}>
      <ol>{itens.map((it, i) => {
        const ultimo = i === itens.length - 1;
        return (
          <li key={i} className="geg-linha" style={{ gap: 6 }}>
            {ultimo ? <span aria-current="page">{it.rotulo}</span> : it.href ? <a href={it.href}>{it.rotulo}</a> : <span>{it.rotulo}</span>}
            {!ultimo && <Icone nome="chev" tamanho={14} />}
          </li>
        );
      })}</ol>
    </nav>
  );
}

export interface PaginacaoProps { pagina: number; total: number; aoMudar?: (p: number) => void; className?: string }
/** Páginas a partir de 1. Mostra no máximo 7 botões, com reticências. */
export function Paginacao({ pagina, total, aoMudar, className }: PaginacaoProps) {
  const ps: (number | '…')[] = [];
  if (total <= 7) for (let i = 1; i <= total; i++) ps.push(i);
  else {
    const ini = Math.max(2, Math.min(pagina - 1, total - 4)), fim = Math.min(total - 1, Math.max(pagina + 1, 5));
    ps.push(1); if (ini > 2) ps.push('…'); for (let i = ini; i <= fim; i++) ps.push(i); if (fim < total - 1) ps.push('…'); ps.push(total);
  }
  return (
    <nav aria-label="Paginação" className={cx('geg-paginacao', className)}>
      <button type="button" aria-label="Página anterior" disabled={pagina <= 1} onClick={() => aoMudar?.(pagina - 1)}><Icone nome="chev" tamanho={16} style={{ transform: 'scaleX(-1)' }} /></button>
      {ps.map((p, i) => p === '…' ? <span key={`r${i}`} aria-hidden="true" style={{ minWidth: 20, textAlign: 'center', color: 'var(--geg-texto-2)' }}>…</span> : (
        <button key={p} type="button" aria-label={`Página ${p}`} aria-current={p === pagina ? 'page' : undefined} onClick={() => aoMudar?.(p)}>{p}</button>
      ))}
      <button type="button" aria-label="Próxima página" disabled={pagina >= total} onClick={() => aoMudar?.(pagina + 1)}><Icone nome="chev" tamanho={16} /></button>
    </nav>
  );
}

export interface DestinoNav { valor: string; rotulo: string; icone: NomeIcone; href?: string }
export interface NavProps { itens: DestinoNav[]; valor: string; aoMudar?: (v: string) => void; className?: string; rotulo?: string }
function Destino({ d, ativo, aoMudar }: { d: DestinoNav; ativo: boolean; aoMudar?: (v: string) => void }) {
  const corpo = <><i><Icone nome={d.icone} tamanho={20} /></i><span>{d.rotulo}</span></>;
  const comum = { 'aria-current': ativo ? ('page' as const) : undefined, onClick: () => aoMudar?.(d.valor) };
  return d.href ? <a href={d.href} {...comum}>{corpo}</a> : <button type="button" {...comum}>{corpo}</button>;
}
export function NavegacaoInferior({ itens, valor, aoMudar, className, rotulo = 'Principal' }: NavProps) {
  return <nav aria-label={rotulo} className={cx('geg-nav', className)}>{itens.map((d) => <Destino key={d.valor} d={d} ativo={d.valor === valor} aoMudar={aoMudar} />)}</nav>;
}
export interface LateralProps extends NavProps { marca?: ReactNode; nome?: string }
export function Lateral({ itens, valor, aoMudar, className, marca, nome, rotulo = 'Principal' }: LateralProps) {
  return (
    <nav aria-label={rotulo} className={cx('geg-lateral', className)}>
      {(marca || nome) && <div className="geg-lateral-marca">{marca}{nome && <b>{nome}</b>}</div>}
      {itens.map((d) => <Destino key={d.valor} d={d} ativo={d.valor === valor} aoMudar={aoMudar} />)}
    </nav>
  );
}

export interface EstruturaProps { nav: NavProps; marca?: ReactNode; nome?: string; children?: ReactNode; className?: string; alturaMinima?: string | number }
/** Esqueleto responsivo pelo container: barra inferior → trilho → lateral. */
export function Estrutura({ nav, marca, nome, children, className, alturaMinima = '100dvh' }: EstruturaProps) {
  const id = useId();
  return (
    <div className={cx('geg-estrutura', className)} style={{ minHeight: alturaMinima }}>
      <Lateral {...nav} marca={marca} nome={nome} />
      <div className="geg-estrutura-principal">
        <main id={id} style={{ flex: 1, minWidth: 0 }}>{children}</main>
        <NavegacaoInferior {...nav} className="geg-nav--fixa" />
      </div>
    </div>
  );
}
