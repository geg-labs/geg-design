import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Easing, Platform, useColorScheme, View, type TextStyle, type ViewProps } from 'react-native';
import { criarTemas, validarPerfil, resolverViz, PESOS_VIZ, type PerfilEntrada, type ResultadoValidacao, type Tema, type Temas, type TemaPadrao, type ChaveFonte } from '@geg-labs/core';

export interface ValorGeg { temas: Temas; tema: Tema; modo: 'claro' | 'escuro'; reduzido: boolean }
const Contexto = createContext<ValorGeg | null>(null);

export interface GegProviderProps extends ViewProps { perfil?: PerfilEntrada; tema?: TemaPadrao; reduzido?: boolean; children?: ReactNode }

/** Aplica o perfil a tudo dentro. Segue Appearance (tema) e AccessibilityInfo (movimento reduzido). */
export function GegProvider({ perfil, tema, reduzido, children, style, ...r }: GegProviderProps) {
  const esquema = useColorScheme();
  const [sisRed, setSisRed] = useState(false);
  useEffect(() => {
    let vivo = true;
    AccessibilityInfo.isReduceMotionEnabled?.().then((v) => vivo && setSisRed(v)).catch(() => {});
    const s = AccessibilityInfo.addEventListener?.('reduceMotionChanged', setSisRed);
    return () => { vivo = false; s?.remove?.(); };
  }, []);
  const red = reduzido ?? sisRed;
  // Valida uma vez: valores inválidos são descartados (e avisados em desenvolvimento) antes de gerar o tema.
  const validado = useMemo(() => (perfil ? validarPerfil(perfil) : null), [perfil]);
  useAvisarPerfil(validado);
  const temas = useMemo(() => criarTemas(validado?.perfil, { reduzido: red }), [validado, red]);
  const escolha = tema ?? temas.perfil.tema.padrao;
  const modo: 'claro' | 'escuro' = escolha === 'sistema' ? (esquema === 'dark' ? 'escuro' : 'claro') : escolha;
  const valor = useMemo(() => ({ temas, tema: temas[modo], modo, reduzido: red }), [temas, modo, red]);
  return (
    <Contexto.Provider value={valor}>
      <View style={[{ flex: 1, backgroundColor: valor.tema.cores.fundo }, style]} {...r}>{children}</View>
    </Contexto.Provider>
  );
}
let reserva: ValorGeg | null = null;
export function useGeg(): ValorGeg {
  const v = useContext(Contexto);
  if (v) return v;
  if (!reserva) { const t = criarTemas(); reserva = { temas: t, tema: t.claro, modo: 'claro', reduzido: false }; }
  return reserva;
}
export const useTema = () => useGeg().tema;

/* ---------- fontes ---------- */
const NOMES_PESO: Record<number, string> = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };
const PREFIXO: Record<ChaveFonte, { p: string; min: number; max: number }> = {
  jakarta: { p: 'PlusJakartaSans', min: 200, max: 800 }, inter: { p: 'Inter', min: 100, max: 900 }, nunito: { p: 'Nunito', min: 200, max: 900 },
  mono: { p: 'JetBrainsMono', min: 100, max: 800 }, serifa: { p: 'SourceSerif4', min: 200, max: 900 }, archivo: { p: 'Archivo', min: 100, max: 900 },
};
/**
 * Estilo de fonte para um peso. Com fontes carregadas via @expo-google-fonts, cada peso é uma família
 * (ex.: PlusJakartaSans_700Bold), então devolvemos só fontFamily. Com 'sistema', devolvemos fontWeight.
 */
export function fonte(tema: Tema, peso: number, numeros = false): TextStyle {
  const chave = numeros && tema.perfil.tipografia.numeros !== 'igual' ? tema.perfil.tipografia.numeros : tema.perfil.tipografia.texto;
  if (chave === 'sistema') return { fontWeight: String(peso) as TextStyle['fontWeight'] };
  return { fontFamily: familiaDaChave(chave, peso) };
}
/** Família de @expo-google-fonts para uma chave de fonte e um peso (ex.: 'nunito', 700 → Nunito_700Bold). */
export function familiaDaChave(chave: ChaveFonte, peso: number): string {
  const f = PREFIXO[chave];
  const w = Math.max(f.min, Math.min(f.max, Math.round(peso / 100) * 100));
  return `${f.p}_${w}${NOMES_PESO[w]}`;
}
/** Nomes de família que o app precisa carregar com useFonts (para conferir no app). */
export function familiasNecessarias(tema: Tema): string[] {
  const ps = [...new Set(Object.values(tema.tipografia.pesos))];
  const s = new Set(ps.map((p) => fonte(tema, p).fontFamily).filter(Boolean) as string[]);
  if (tema.perfil.tipografia.numeros !== 'igual') for (const p of [400, 600, 700, 800]) { const f = fonte(tema, p, true).fontFamily; if (f) s.add(f); }
  const L = resolverViz(tema);
  for (const ch of new Set([L.chaveNumeros, L.chaveRotulos])) for (const p of PESOS_VIZ) s.add(familiaDaChave(ch, p));
  return [...s];
}

/* ---------- movimento ---------- */
const bez = (b?: [number, number, number, number]) => (b ? Easing.bezier(...b) : Easing.bezier(0.2, 0, 0, 1));
/** Easing do Animated a partir do tema (curva de entrada/ênfase). Molas viram Animated.spring com `mola`. */
export function curvas(tema: Tema) {
  const m = tema.movimento;
  return { entrada: bez(m.curva.entrada.bezier), enfase: bez(m.curva.enfase.bezier), saida: Easing.bezier(0.3, 0, 1, 1), padrao: Easing.bezier(0.2, 0, 0, 1), mola: m.curva.enfase.mola };
}

/** Em desenvolvimento, avisa no console sobre campos inválidos ou desconhecidos do perfil. */
function useAvisarPerfil(r: ResultadoValidacao | null) {
  useEffect(() => {
    const g = globalThis as { process?: { env?: { NODE_ENV?: string } } };
    if (!r || g.process?.env?.NODE_ENV === 'production') return;
    const m = [...r.erros, ...r.avisos.filter((a) => a.mensagem.includes('desconhecido'))];
    if (m.length) console.warn(`[geg] perfil com problemas:\n${m.map((x) => `- ${x.caminho}: ${x.mensagem}`).join('\n')}`);
  }, [r]);
}

/** `useNativeDriver` só onde existe (iOS/Android). Na web (react-native-web), cai para JS sem aviso. */
export const NATIVO = Platform.OS !== 'web';
