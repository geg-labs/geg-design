import { useRef, type ComponentProps, type ReactNode } from 'react';
import { Animated, Pressable, Text, View, ActivityIndicator, type StyleProp, type ViewStyle, type TextStyle, type PressableProps } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { ICONES, FAIXAS_ICONE, tracoIcone, tracosCobrinha, type NomeIcone, type Glifo, type PosicaoCobrinha, type Tema } from '@geg-labs/core';
import { useGeg, fonte, curvas, NATIVO } from '../provedor';

export type Estilo = StyleProp<ViewStyle>;
/** Texto com a fonte e o peso do perfil. */
export function Texto({ peso = 'corpo', tamanho, cor, numeros, style, children, ...r }: { peso?: keyof Tema['tipografia']['pesos']; tamanho?: number; cor?: string; numeros?: boolean; style?: StyleProp<TextStyle>; children?: ReactNode } & Omit<ComponentProps<typeof Text>, 'style'>) {
  const { tema } = useGeg();
  return <Text {...r} style={[{ color: cor ?? tema.cores.texto, fontSize: tamanho ?? tema.tipografia.tamanhos.corpo }, fonte(tema, tema.tipografia.pesos[peso], numeros), numeros && { fontVariant: ['tabular-nums'] }, style]}>{children}</Text>;
}

/* ---------- identidade ---------- */
export function Icone({ nome, tamanho = 20, cor, rotulo }: { nome: NomeIcone; tamanho?: number; cor?: string; rotulo?: string }) {
  const { tema } = useGeg();
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" accessible={!!rotulo} accessibilityLabel={rotulo} accessibilityElementsHidden={!rotulo} importantForAccessibility={rotulo ? 'yes' : 'no-hide-descendants'}>
      <Path d={ICONES[nome]} stroke={cor ?? tema.cores.texto} strokeWidth={tracoIcone(nome)} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
export function IconeApp({ glifo, forma, tamanho = 34 }: { glifo?: Glifo; forma?: 'casa' | 'plano'; tamanho?: number }) {
  const { tema } = useGeg(); const c = tema.cores;
  const g = glifo ?? tema.perfil.icone.glifo, f = forma ?? tema.perfil.icone.forma;
  return (
    <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ width: tamanho, height: tamanho, borderRadius: tema.raio.cartao * 0.6 + 2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: f === 'plano' ? c.primaria : undefined }}>
      {f === 'casa' && (
        <Svg style={{ position: 'absolute' }} width={tamanho} height={tamanho} viewBox="0 0 40 40" preserveAspectRatio="none">
          <Defs><LinearGradient id="g" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={c['icone-inicio']} /><Stop offset="1" stopColor={c['icone-fim']} /></LinearGradient></Defs>
          <Rect width="40" height="40" fill="url(#g)" />
          {FAIXAS_ICONE.map((t, i) => <Path key={i} d={t.d} stroke="#fff" strokeOpacity={t.opacidade} strokeWidth={t.largura} fill="none" strokeLinecap="round" />)}
        </Svg>
      )}
      {/* zIndex: no react-native-web a Svg absoluta pintaria por cima do glifo. */}
      <View style={{ zIndex: 1 }}><Icone nome={g as NomeIcone} tamanho={Math.round(tamanho * 0.55)} cor={f === 'plano' ? c['sobre-primaria'] : '#fff'} /></View>
    </View>
  );
}
export function Cobrinha({ posicao, cor, style }: { posicao?: PosicaoCobrinha; cor?: string; style?: Estilo }) {
  const { tema } = useGeg();
  const pos = posicao ?? tema.cobrinha.posicao;
  if (pos === 'nenhuma') return null;
  const { caixa, tracos } = tracosCobrinha(pos, tema.cobrinha.opacidade, tema.cobrinha.traco);
  const linha = pos === 'linha';
  return (
    <View pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={[{ position: 'absolute', left: 0, right: 0 }, linha ? { bottom: 2, height: 16 } : { top: 0, bottom: 0 }, style]}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${caixa[0]} ${caixa[1]}`} preserveAspectRatio={linha ? 'none' : 'xMidYMid slice'}>
        {tracos.map((t, i) => <Path key={i} d={t.d} transform={t.transformar} stroke={cor ?? tema.cobrinha.cor} strokeOpacity={t.opacidade} strokeWidth={t.largura} fill="none" strokeLinecap="round" vectorEffect={linha ? 'non-scaling-stroke' : undefined} />)}
      </Svg>
    </View>
  );
}

/* ---------- toque com escala ---------- */
/** Pressable que encolhe levemente ao tocar (escala do perfil; nada com movimento reduzido). */
export function Tocavel({ style, children, ...r }: Omit<PressableProps, 'style' | 'children'> & { style?: StyleProp<ViewStyle> | ((s: { pressed: boolean }) => StyleProp<ViewStyle>); children?: ReactNode }) {
  const { tema } = useGeg();
  const esc = useRef(new Animated.Value(1)).current;
  const ir = (v: number) => Animated.timing(esc, { toValue: v, duration: tema.movimento.duracao.micro, easing: curvas(tema).padrao, useNativeDriver: NATIVO }).start();
  return (
    <Pressable {...r} onPressIn={(e) => { if (tema.movimento.escala < 1) ir(tema.movimento.escala); r.onPressIn?.(e); }} onPressOut={(e) => { ir(1); r.onPressOut?.(e); }}>
      {(s) => <Animated.View style={[typeof style === 'function' ? style(s) : style, { transform: [{ scale: esc }] }]}>{children as ReactNode}</Animated.View>}
    </Pressable>
  );
}

/* ---------- ação ---------- */
export interface BotaoProps {
  variante?: 'primario' | 'tonal' | 'secundario' | 'contorno' | 'fantasma' | 'destrutivo'; tamanho?: 'pequeno' | 'medio' | 'grande';
  icone?: NomeIcone; iconeFim?: NomeIcone; carregando?: boolean; largo?: boolean; desativado?: boolean; neutro?: boolean;
  aoPressionar?: () => void; children?: ReactNode; style?: Estilo; rotulo?: string;
}
export function Botao({ variante = 'primario', tamanho = 'medio', icone, iconeFim, carregando, largo, desativado, neutro, aoPressionar, children, style, rotulo }: BotaoProps) {
  const { tema } = useGeg(); const c = tema.cores, d = tema.densidade;
  const fundo: Record<string, [string, string]> = {
    primario: [c.primaria, c['sobre-primaria']], tonal: [c['primaria-suave'], c['sobre-primaria-suave']], secundario: [c['neutro-tonal'], c.texto],
    contorno: ['transparent', c.texto], fantasma: ['transparent', neutro ? c['texto-2'] : c['primaria-texto']], destrutivo: [c.erro, c['sobre-erro']],
  };
  let [bg, fg] = fundo[variante];
  if (desativado) { bg = variante === 'fantasma' || variante === 'contorno' ? 'transparent' : c['neutro-tonal']; fg = c['texto-2']; }
  const h = tamanho === 'pequeno' ? d.controle - 6 : tamanho === 'grande' ? d.controle + 8 : d.controle;
  const t = tamanho === 'pequeno' ? 16 : 18;
  return (
    <Tocavel accessibilityRole="button" accessibilityLabel={rotulo} accessibilityState={{ disabled: !!desativado, busy: !!carregando }} disabled={desativado || carregando} onPress={aoPressionar}
      hitSlop={Math.max(0, (d.alvoToque - h) / 2)}
      style={({ pressed }: { pressed: boolean }) => [{ height: h, paddingHorizontal: tamanho === 'pequeno' ? 11 : tamanho === 'grande' ? 22 : variante === 'fantasma' ? 10 : Math.round(d.controle * 0.4), borderRadius: Math.min(tema.raio.controle, h / 2), backgroundColor: pressed && variante === 'primario' ? c['primaria-pressionada'] : bg, borderWidth: variante === 'contorno' ? 1 : 0, borderColor: c['contorno-forte'], flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: desativado ? 0.7 : 1, alignSelf: largo ? ('stretch' as const) : ('flex-start' as const) }, pressed && variante !== 'primario' && { opacity: 0.8 }, style]}>
      {carregando ? <ActivityIndicator size="small" color={fg} /> : icone && <Icone nome={icone} tamanho={t} cor={fg} />}
      {typeof children === 'string' ? <Texto peso="botao" tamanho={tamanho === 'pequeno' ? 13 : tamanho === 'grande' ? 15 : 14} cor={fg}>{children}</Texto> : children}
      {iconeFim && !carregando && <Icone nome={iconeFim} tamanho={t} cor={fg} />}
    </Tocavel>
  );
}
export function BotaoIcone({ icone, rotulo, variante = 'padrao', desativado, aoPressionar, cor, style }: { icone: NomeIcone; rotulo: string; variante?: 'padrao' | 'contorno' | 'tonal'; desativado?: boolean; aoPressionar?: () => void; cor?: string; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores, a = tema.densidade.alvoToque;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={rotulo} accessibilityState={{ disabled: !!desativado }} disabled={desativado} onPress={aoPressionar}
      style={({ pressed }) => [{ width: a, height: a, borderRadius: variante === 'contorno' ? tema.raio.controle : a / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: variante === 'tonal' ? c['primaria-suave'] : pressed ? c['neutro-tonal'] : 'transparent', borderWidth: variante === 'contorno' ? 1 : 0, borderColor: c['contorno-forte'], opacity: desativado ? 0.5 : 1 }, style]}>
      <Icone nome={icone} cor={cor ?? (variante === 'tonal' ? c['sobre-primaria-suave'] : c.texto)} />
    </Pressable>
  );
}
