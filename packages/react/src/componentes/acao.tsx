import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { NomeIcone } from '@geg-labs/core';
import { Icone } from './identidade';
import { cx } from '../util';

type Nativo = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'disabled'>;
export interface BotaoProps extends Nativo {
  variante?: 'primario' | 'tonal' | 'secundario' | 'contorno' | 'fantasma' | 'destrutivo';
  tamanho?: 'pequeno' | 'medio' | 'grande';
  icone?: NomeIcone; iconeFim?: NomeIcone;
  carregando?: boolean; largo?: boolean; desativado?: boolean;
  /** Fantasma em cinza (ação de menor peso). */
  neutro?: boolean;
  aoPressionar?: () => void;
  children?: ReactNode;
}
export const Botao = forwardRef<HTMLButtonElement, BotaoProps>(function Botao(
  { variante = 'primario', tamanho = 'medio', icone, iconeFim, carregando, largo, desativado, neutro, aoPressionar, className, children, type = 'button', ...r }, ref) {
  const t = tamanho === 'pequeno' ? 16 : 18;
  return (
    <button ref={ref} type={type} {...r} disabled={desativado} aria-busy={carregando || undefined}
      onClick={carregando ? undefined : aoPressionar}
      className={cx('geg-botao', `geg-botao--${variante}`, tamanho !== 'medio' && `geg-botao--${tamanho}`, largo && 'geg-botao--largo', neutro && 'geg-botao--neutro', className)}>
      {carregando ? <span className="geg-girador" aria-hidden="true" /> : icone && <Icone nome={icone} tamanho={t} />}
      {children}
      {iconeFim && !carregando && <Icone nome={iconeFim} tamanho={t} />}
    </button>
  );
});

export interface BotaoIconeProps extends Nativo { icone: NomeIcone; rotulo: string; variante?: 'padrao' | 'contorno' | 'tonal'; desativado?: boolean; aoPressionar?: () => void; tamanhoIcone?: number }
export const BotaoIcone = forwardRef<HTMLButtonElement, BotaoIconeProps>(function BotaoIcone(
  { icone, rotulo, variante = 'padrao', desativado, aoPressionar, className, tamanhoIcone = 20, type = 'button', ...r }, ref) {
  return (
    <button ref={ref} type={type} {...r} aria-label={rotulo} title={r.title} disabled={desativado} onClick={aoPressionar}
      className={cx('geg-botao-icone', variante !== 'padrao' && `geg-botao-icone--${variante}`, className)}>
      <Icone nome={icone} tamanho={tamanhoIcone} />
    </button>
  );
});
