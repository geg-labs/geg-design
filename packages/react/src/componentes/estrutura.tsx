import type { HTMLAttributes, ReactNode } from 'react';
import type { PosicaoCobrinha } from '@geg-labs/core';
import { useGeg } from '../provedor';
import { Cobrinha } from './identidade';
import { Botao } from './acao';
import type { Acao } from './feedback';
import { cx } from '../util';

export interface CabecalhoProps { titulo: string; subtitulo?: ReactNode; inicio?: ReactNode; acoes?: ReactNode; children?: ReactNode; cobrinha?: PosicaoCobrinha; className?: string }
/** Topo da tela. Estilo (expressivo/tonal/neutro) e cobrinha vêm do perfil. */
export function Cabecalho({ titulo, subtitulo, inicio, acoes, children, cobrinha, className }: CabecalhoProps) {
  const { tema } = useGeg();
  const pos = cobrinha ?? (tema.perfil.cobrinha.usos.includes('cabecalho') ? tema.cobrinha.posicao : 'nenhuma');
  return (
    <header className={cx('geg-cabecalho', className)} data-estilo={tema.cabecalho.estilo} data-cobrinha={pos}>
      <Cobrinha posicao={pos} />
      <div className="geg-cabecalho-barra">
        {inicio}
        <div className="geg-cabecalho-titulo"><h1>{titulo}</h1>{subtitulo && <span className="geg-cabecalho-sub">{subtitulo}</span>}</div>
        {acoes && <div className="geg-linha" style={{ gap: 2 }}>{acoes}</div>}
      </div>
      {children && <div className="geg-cabecalho-extra">{children}</div>}
    </header>
  );
}

export const Conteudo = ({ className, ...r }: HTMLAttributes<HTMLDivElement>) => <div className={cx('geg-conteudo', className)} {...r} />;

export interface TituloSecaoProps { titulo: string; acao?: Acao; className?: string; id?: string }
export function TituloSecao({ titulo, acao, className, id }: TituloSecaoProps) {
  return (
    <div className={cx('geg-titulo-secao', className)}>
      <h2 id={id}>{titulo}</h2>
      {acao && <Botao variante="fantasma" tamanho="pequeno" aoPressionar={acao.aoPressionar}>{acao.rotulo}</Botao>}
    </div>
  );
}

export interface GrupoProps { children?: ReactNode; rotulo?: string; className?: string; /** Sem superfície de cartão aqui, só divisórias (independe do perfil). */ plano?: boolean }
/** Lista com divisórias. Cada filho vira um <li>. */
export function Grupo({ children, rotulo, className, plano }: GrupoProps) {
  const filhos = Array.isArray(children) ? children.flat() : [children];
  return <ul className={cx('geg-grupo', plano && 'geg-grupo--plano', className)} aria-label={rotulo}>{filhos.filter((f) => f != null && f !== false).map((f, i) => <li key={(f as { key?: string }).key ?? i}>{f}</li>)}</ul>;
}

export interface ItemProps { titulo: ReactNode; meta?: ReactNode; inicio?: ReactNode; fim?: ReactNode; aoPressionar?: () => void; href?: string; className?: string; children?: ReactNode }
export function Item({ titulo, meta, inicio, fim, aoPressionar, href, className, children }: ItemProps) {
  const corpo = <>{inicio}<span className="geg-item-texto"><b>{titulo}</b>{meta && <span>{meta}</span>}{children}</span>{fim}</>;
  if (href) return <a className={cx('geg-item', className)} href={href}>{corpo}</a>;
  if (aoPressionar) return <button type="button" className={cx('geg-item', className)} onClick={aoPressionar}>{corpo}</button>;
  return <div className={cx('geg-item', className)}>{corpo}</div>;
}

export interface CartaoProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> { tom?: 'padrao' | 'destaque' | 'descoberta'; aoPressionar?: () => void }
export function Cartao({ tom = 'padrao', aoPressionar, className, children, ...r }: CartaoProps) {
  const c = cx('geg-cartao', tom !== 'padrao' && `geg-cartao--${tom}`, aoPressionar && 'geg-cartao--clicavel', className);
  if (aoPressionar) return <button type="button" className={c} onClick={aoPressionar} style={{ textAlign: 'left', width: '100%', font: 'inherit', color: 'inherit', ...r.style }} {...(r as object)}>{children}</button>;
  return <section className={c} {...r}>{children}</section>;
}

export interface EtiquetaProps { tom?: 'neutro' | 'primaria' | 'sucesso' | 'aviso' | 'erro' | 'info'; ponto?: boolean; children: ReactNode; className?: string }
export const Etiqueta = ({ tom = 'neutro', ponto, children, className }: EtiquetaProps) => (
  <span className={cx('geg-etiqueta', tom !== 'neutro' && `geg-etiqueta--${tom}`, className)}>{ponto && <i className="geg-etiqueta-ponto" aria-hidden="true" />}{children}</span>
);

export interface AvatarProps { nome: string; foto?: string; tamanho?: number; className?: string }
export const iniciais = (n: string) => n.trim().split(/\s+/).filter(Boolean).map((p) => p[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
export const Avatar = ({ nome, foto, tamanho = 32, className }: AvatarProps) => (
  <span className={cx('geg-avatar', className)} role="img" aria-label={nome} style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.38 }}>
    {foto ? <img src={foto} alt="" /> : <span aria-hidden="true">{iniciais(nome)}</span>}
  </span>
);

export interface VazioProps { titulo: string; texto?: ReactNode; acoes?: ReactNode; className?: string }
export function Vazio({ titulo, texto, acoes, className }: VazioProps) {
  return (
    <div className={cx('geg-vazio', className)}>
      <Cobrinha posicao="base" cor="var(--geg-primaria)" />
      <h3>{titulo}</h3>{texto && <p>{texto}</p>}{acoes && <div>{acoes}</div>}
    </div>
  );
}
