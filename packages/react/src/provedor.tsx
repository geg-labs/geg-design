import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { criarTemas, validarPerfil, variaveisCss, type PerfilEntrada, type ResultadoValidacao, type Tema, type Temas, type TemaPadrao } from '@geg-labs/core';

export interface ValorGeg { temas: Temas; tema: Tema; modo: 'claro' | 'escuro'; reduzido: boolean }
const Contexto = createContext<ValorGeg | null>(null);

function usePreferencia(consulta: string): boolean {
  return useSyncExternalStore(
    (avisar) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {};
      const m = window.matchMedia(consulta);
      m.addEventListener('change', avisar);
      return () => m.removeEventListener('change', avisar);
    },
    () => (typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(consulta).matches),
    () => false,
  );
}

export interface GegProviderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Perfil do produto (o JSON exportado no playground ou criado com `geg-ds init`). */
  perfil?: PerfilEntrada;
  /** Tema. Padrão: `perfil.tema.padrao`, que por padrão segue o sistema. */
  tema?: TemaPadrao;
  /** Força movimento reduzido. Padrão: segue `prefers-reduced-motion`. */
  reduzido?: boolean;
  children?: ReactNode;
}

/**
 * Aplica o perfil: calcula os temas e põe as variáveis --geg-* num <div class="geg-app">.
 * Tudo dentro usa o perfil. Pode aninhar (ex.: uma área com outro tema).
 */
export function GegProvider({ perfil, tema, reduzido, children, className, style, ...resto }: GegProviderProps) {
  const sistemaEscuro = usePreferencia('(prefers-color-scheme: dark)');
  const sistemaReduzido = usePreferencia('(prefers-reduced-motion: reduce)');
  const red = reduzido ?? sistemaReduzido;
  // Valida uma vez: valores inválidos são descartados (e avisados em desenvolvimento) antes de gerar o tema.
  const validado = useMemo(() => (perfil ? validarPerfil(perfil) : null), [perfil]);
  useAvisarPerfil(validado);
  const temas = useMemo(() => criarTemas(validado?.perfil, { reduzido: red }), [validado, red]);
  const escolha = tema ?? temas.perfil.tema.padrao;
  const modo: 'claro' | 'escuro' = escolha === 'sistema' ? (sistemaEscuro ? 'escuro' : 'claro') : escolha;
  const t = temas[modo];
  const vars = useMemo(() => variaveisCss(t), [t]);
  const valor = useMemo(() => ({ temas, tema: t, modo, reduzido: red }), [temas, t, modo, red]);
  return (
    <Contexto.Provider value={valor}>
      <div
        {...resto}
        className={['geg-app', className].filter(Boolean).join(' ')}
        data-tema={modo}
        data-agrupamento={temas.perfil.forma.agrupamento}
        data-cabecalho={temas.perfil.cabecalho.estilo}
        style={{ ...(vars as CSSProperties), colorScheme: modo === 'escuro' ? 'dark' : 'light', ...style }}
      >
        {children}
      </div>
    </Contexto.Provider>
  );
}

/** Tema atual, perfil completo, modo e movimento reduzido. Use dentro de <GegProvider>. */
export function useGeg(): ValorGeg {
  const v = useContext(Contexto);
  if (v) return v;
  const temas = criarTemas();
  return { temas, tema: temas.claro, modo: 'claro', reduzido: false };
}
/** Atalho: só o tema atual. */
export const useTema = () => useGeg().tema;

/** Em desenvolvimento, avisa no console sobre campos inválidos ou desconhecidos do perfil. */
function useAvisarPerfil(r: ResultadoValidacao | null) {
  useEffect(() => {
    const g = globalThis as { process?: { env?: { NODE_ENV?: string } } };
    if (!r || g.process?.env?.NODE_ENV === 'production') return;
    const m = [...r.erros, ...r.avisos.filter((a) => a.mensagem.includes('desconhecido'))];
    if (m.length) console.warn(`[geg] perfil com problemas:\n${m.map((x) => `- ${x.caminho}: ${x.mensagem}`).join('\n')}`);
  }, [r]);
}
