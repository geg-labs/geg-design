import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ActivityIndicator, Animated, Easing, Image, Pressable, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { amplitudeAssenta, caminhoAnelOndulado, caminhoOnda, ONDA, type PosicaoCobrinha } from '@geg-labs/core';
import { useGeg, NATIVO } from '../provedor';
import { Botao, Cobrinha, Icone, Texto, type Estilo } from './base';
import type { Acao } from './feedback';

/* ---------- estrutura ---------- */
export function Cabecalho({ titulo, subtitulo, inicio, acoes, children, cobrinha, style }: { titulo: string; subtitulo?: string; inicio?: ReactNode; acoes?: ReactNode; children?: ReactNode; cobrinha?: PosicaoCobrinha; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores, m = tema.densidade.margem;
  const pos = cobrinha ?? (tema.perfil.cobrinha.usos.includes('cabecalho') ? tema.cobrinha.posicao : 'nenhuma');
  const [g0, g1] = tema.cabecalho.gradiente;
  return (
    <View style={[{ overflow: 'hidden', paddingHorizontal: m, paddingTop: 12, paddingBottom: m + 2 + (pos === 'linha' ? 14 : 0), backgroundColor: g0 }, style]}>
      {g0 !== g1 && <Svg style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1 1"><Defs><LinearGradient id="cab" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={g0} /><Stop offset="1" stopColor={g1} /></LinearGradient></Defs><Rect width="1" height="1" fill="url(#cab)" /></Svg>}
      <Cobrinha posicao={pos} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46 }}>
        {inicio}
        <View style={{ flex: 1 }}>
          <Texto peso="titulo" tamanho={tema.tipografia.tamanhos.titulo} cor={tema.cabecalho.tinta} numberOfLines={1} accessibilityRole="header">{titulo}</Texto>
          {subtitulo && <Texto peso="meta" tamanho={12.5} cor={tema.cabecalho.tinta} style={{ opacity: 0.9 }}>{subtitulo}</Texto>}
        </View>
        {acoes && <View style={{ flexDirection: 'row', gap: 2 }}>{acoes}</View>}
      </View>
      {children && <View style={{ marginTop: 12 }}>{children}</View>}
    </View>
  );
}
export function Conteudo({ children, style }: { children?: ReactNode; style?: Estilo }) {
  const { tema } = useGeg();
  return <View style={[{ paddingHorizontal: tema.densidade.margem, paddingBottom: tema.densidade.margem, width: '100%', maxWidth: 1180 }, style]}>{children}</View>;
}
export function TituloSecao({ titulo, acao }: { titulo: string; acao?: Acao }) {
  const { tema } = useGeg(); const t = tema.tipografia.tamanhos;
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: t.secaoAntes, marginBottom: 6, marginHorizontal: 2, minHeight: 26 }}>
      <Texto peso="secao" tamanho={t.secao} cor={tema.cores[t.secaoCor]} accessibilityRole="header">{titulo}</Texto>
      {acao && <Botao variante="fantasma" tamanho="pequeno" aoPressionar={acao.aoPressionar} style={{ marginRight: -8 }}>{acao.rotulo}</Botao>}
    </View>
  );
}
function useSuperficie() {
  const { tema } = useGeg(); const c = tema.cores;
  const s = tema.superficie;
  return { backgroundColor: c.superficie, borderRadius: tema.raio.cartao, borderWidth: s === 'contornada' ? 1 : 0, borderColor: c.contorno,
    ...(s === 'elevada' ? { elevation: 2, shadowColor: '#000', shadowOpacity: tema.modo === 'escuro' ? 0.4 : 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } } : {}) };
}
export function Grupo({ children, style, plano }: { children?: ReactNode; style?: Estilo; plano?: boolean }) {
  const { tema } = useGeg(); const sup = useSuperficie();
  const filhos = (Array.isArray(children) ? children.flat() : [children]).filter((f) => f != null && f !== false);
  const cartao = !plano && tema.perfil.forma.agrupamento === 'cartao';
  return (
    <View accessibilityRole="list" style={[cartao ? sup : null, { overflow: 'hidden' }, style]}>
      {filhos.map((f, i) => <View key={i} style={i > 0 ? { borderTopWidth: 1, borderTopColor: tema.cores.contorno } : undefined}>{f as ReactNode}</View>)}
    </View>
  );
}
export function Item({ titulo, meta, inicio, fim, aoPressionar, children }: { titulo: string; meta?: ReactNode; inicio?: ReactNode; fim?: ReactNode; aoPressionar?: () => void; children?: ReactNode }) {
  const { tema } = useGeg(); const c = tema.cores, t = tema.tipografia.tamanhos;
  const pad = tema.perfil.forma.agrupamento === 'cartao' ? tema.densidade.margem : 2;
  const corpo = (
    <>
      {inicio}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Texto peso="item" tamanho={t.item} numberOfLines={1}>{titulo}</Texto>
        {meta != null && (typeof meta === 'string' ? <Texto peso="meta" tamanho={t.meta} cor={c['texto-2']} numberOfLines={1}>{meta}</Texto> : meta)}
        {children}
      </View>
      {fim}
    </>
  );
  const st = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 12, minHeight: tema.densidade.linha, paddingVertical: 6, paddingHorizontal: pad };
  if (!aoPressionar) return <View style={st}>{corpo}</View>;
  return <Pressable accessibilityRole="button" onPress={aoPressionar} style={({ pressed }) => [st, pressed && { backgroundColor: c['neutro-tonal'] }]}>{corpo}</Pressable>;
}
export function Cartao({ tom = 'padrao', aoPressionar, children, style }: { tom?: 'padrao' | 'destaque' | 'descoberta'; aoPressionar?: () => void; children?: ReactNode; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores; const sup = useSuperficie();
  const lista = tema.perfil.forma.agrupamento === 'lista' && tom === 'padrao';
  const st = [tom === 'destaque' ? { backgroundColor: c['primaria-sutil'], borderRadius: tema.raio.cartao } : tom === 'descoberta' ? { borderWidth: 1, borderStyle: 'dashed' as const, borderColor: c['contorno-forte'], borderRadius: tema.raio.cartao } : lista ? null : sup, { padding: lista ? 2 : tema.densidade.margem }, style];
  if (!aoPressionar) return <View style={st}>{children}</View>;
  return <Pressable accessibilityRole="button" onPress={aoPressionar} style={({ pressed }) => [...st, pressed && { opacity: 0.85 }]}>{children}</Pressable>;
}
export function Etiqueta({ tom = 'neutro', ponto, children }: { tom?: 'neutro' | 'primaria' | 'sucesso' | 'aviso' | 'erro' | 'info'; ponto?: boolean; children: string }) {
  const { tema } = useGeg(); const c = tema.cores;
  const [bg, fg] = tom === 'neutro' ? [c['neutro-tonal'], c['texto-2']] : tom === 'primaria' ? [c['primaria-suave'], c['sobre-primaria-suave']] : [c[`${tom}-suave`], c[`sobre-${tom}-suave`]];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, height: 22, paddingHorizontal: 8, borderRadius: Math.min(tema.raio.etiqueta, 11), backgroundColor: bg, alignSelf: 'flex-start' }}>
      {ponto && <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: fg }} />}<Texto peso="botao" tamanho={12} cor={fg}>{children}</Texto>
    </View>
  );
}
export const iniciais = (n: string) => n.trim().split(/\s+/).filter(Boolean).map((p) => p[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
export function Avatar({ nome, foto, tamanho = 32 }: { nome: string; foto?: string; tamanho?: number }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={nome} style={{ width: tamanho, height: tamanho, borderRadius: tamanho / 2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: c['primaria-suave'] }}>
      {foto ? <Image source={{ uri: foto }} style={{ width: tamanho, height: tamanho }} /> : <Texto peso="titulo" tamanho={tamanho * 0.38} cor={c['sobre-primaria-suave']}>{iniciais(nome)}</Texto>}
    </View>
  );
}
export function Kpi({ rotulo, valor, delta, tendencia = 'neutra', serie, plano }: { rotulo: string; valor: string; delta?: string; tendencia?: 'sobe' | 'desce' | 'neutra'; serie?: number[]; plano?: boolean }) {
  const { tema } = useGeg(); const c = tema.cores; const sup = useSuperficie();
  const seta = tendencia === 'sobe' ? '↑ ' : tendencia === 'desce' ? '↓ ' : '';
  const desc = `${rotulo}: ${valor}${delta ? `, ${tendencia === 'sobe' ? 'subiu' : tendencia === 'desce' ? 'caiu' : ''} ${delta}` : ''}`;
  return (
    <View accessible accessibilityLabel={desc} style={[plano ? { borderLeftWidth: 2, borderLeftColor: c.contorno, paddingVertical: 4 } : sup, { padding: 12, paddingHorizontal: 14, flex: 1, minWidth: 150 }, plano ? { paddingVertical: 4 } : null]}>
      <Texto peso="meta" tamanho={12.5} cor={c['texto-2']}>{rotulo}</Texto>
      <Texto peso="titulo" tamanho={22} numeros style={{ marginTop: 2 }}>{valor}</Texto>
      {delta && <Texto peso="item" tamanho={12} cor={tendencia === 'sobe' ? c.sucesso : tendencia === 'desce' ? c.erro : c['texto-2']}>{seta}{delta}</Texto>}
      {serie && serie.length > 1 && <MiniLinha serie={serie} />}
    </View>
  );
}
export function MiniLinha({ serie, altura = 28 }: { serie: number[]; altura?: number }) {
  const { tema } = useGeg(); const L = 120;
  const mn = Math.min(...serie), mx = Math.max(...serie), k = (L - 4) / (serie.length - 1);
  const pts = serie.map((v, i) => [2 + i * k, altura - 3 - ((v - mn) / (mx - mn || 1)) * (altura - 6)] as const);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = x0 + (x1 - x0) / 2; d += ` C${m} ${y0} ${m} ${y1} ${x1} ${y1}`; }
  return <Svg width="100%" height={altura} viewBox={`0 0 ${L} ${altura}`} preserveAspectRatio="none" style={{ marginTop: 6 }}><Path d={d} fill="none" stroke={tema.cores.primaria} strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" /></Svg>;
}
export function Vazio({ titulo, texto, acoes }: { titulo: string; texto?: string; acoes?: ReactNode }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <View style={{ overflow: 'hidden', alignItems: 'center', paddingTop: 34, paddingBottom: 26, paddingHorizontal: 18, borderRadius: tema.raio.cartao, backgroundColor: c['primaria-sutil'] }}>
      <Cobrinha posicao="base" cor={c.primaria} />
      <Texto peso="titulo" tamanho={17} accessibilityRole="header" style={{ marginBottom: 4, textAlign: 'center' }}>{titulo}</Texto>
      {texto && <Texto cor={c['texto-2']} style={{ marginBottom: 12, textAlign: 'center' }}>{texto}</Texto>}
      {acoes && <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>{acoes}</View>}
    </View>
  );
}

/* ---------- progresso ---------- */
const pct = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 100);
const a11yBarra = (valor: number | undefined, rotulo: string) => ({ accessible: true, accessibilityRole: 'progressbar' as const, accessibilityLabel: rotulo, accessibilityValue: valor == null ? { text: 'carregando' } : { min: 0, max: 100, now: pct(valor) } });
function useLaco(ativo: boolean, duracao: number) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { if (!ativo) { a.setValue(0); return; } const l = Animated.loop(Animated.timing(a, { toValue: 1, duration: duracao, easing: Easing.linear, useNativeDriver: NATIVO })); l.start(); return () => l.stop(); }, [ativo, duracao, a]);
  return a;
}
export function Progresso({ valor, rotulo = 'Progresso' }: { valor?: number; rotulo?: string }) {
  const { tema } = useGeg(); const c = tema.cores; const [w, setW] = useState(0);
  const a = useLaco(valor == null && !tema.movimento.reduzido, tema.movimento.onda.ciclo * 1.4);
  return (
    <View {...a11yBarra(valor, rotulo)} onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height: 6, borderRadius: 3, backgroundColor: c.trilho, overflow: 'hidden' }}>
      {valor == null
        ? <Animated.View style={{ width: '35%', height: 6, borderRadius: 3, backgroundColor: c.primaria, transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [-w * 0.35, w] }) }] }} />
        : <View style={{ width: `${pct(valor)}%`, height: 6, borderRadius: 3, backgroundColor: c.primaria }} />}
    </View>
  );
}
export function ProgressoOnda({ valor, rotulo = 'Progresso', assenta = true }: { valor?: number; rotulo?: string; assenta?: boolean }) {
  const { tema } = useGeg(); const c = tema.cores; const [w, setW] = useState(240);
  const base = ONDA.amplitude * tema.movimento.onda.amplitude;
  const v = valor == null ? 1 : Math.max(0, Math.min(1, valor));
  const amp = valor == null || !assenta ? base : amplitudeAssenta(v, base);
  const x1 = v * w, t = ONDA.traco;
  const a = useLaco(amp > 0 && !tema.movimento.reduzido, tema.movimento.onda.ciclo);
  return (
    <View {...a11yBarra(valor, rotulo)} onLayout={(e) => setW(Math.max(24, e.nativeEvent.layout.width))} style={{ height: 12, overflow: 'hidden' }}>
      {valor != null && x1 < w && <Svg style={{ position: 'absolute' }} width={w} height={12}><Path d={`M${Math.min(w, x1 + 8)} 6H${w - t / 2}`} stroke={c.trilho} strokeWidth={t} strokeLinecap="round" /></Svg>}
      <View style={{ position: 'absolute', left: 0, width: x1, height: 12, overflow: 'hidden' }}>
        <Animated.View style={{ width: w + 24, transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [0, -ONDA.comprimento] }) }] }}>
          <Svg width={w + 24} height={12}><Path d={caminhoOnda(t / 2, w + 24, 6, amp)} stroke={c.primaria} strokeWidth={t} strokeLinecap="round" fill="none" /></Svg>
        </Animated.View>
      </View>
    </View>
  );
}
export function Anel({ valor, tamanho = 48, ondulado, rotulo = 'Progresso', mostrarValor }: { valor?: number; tamanho?: number; ondulado?: boolean; rotulo?: string; mostrarValor?: boolean }) {
  const { tema } = useGeg(); const cor = tema.cores;
  const c = tamanho / 2, tr = Math.max(3, tamanho / 12), r = c - tr - 2, circ = 2 * Math.PI * r;
  const v = valor == null ? 0.28 : Math.max(0, Math.min(1, valor));
  const amp = ondulado && !tema.movimento.reduzido ? Math.max(1, tr * 0.45) * tema.movimento.onda.amplitude : 0;
  const gira = useLaco(valor == null && !tema.movimento.reduzido, tema.movimento.onda.ciclo * 1.6);
  return (
    <View {...a11yBarra(valor, rotulo)} style={{ width: tamanho, height: tamanho, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{ position: 'absolute', transform: [{ rotate: gira.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
        <Svg width={tamanho} height={tamanho}>
          <Circle cx={c} cy={c} r={r} fill="none" stroke={cor.trilho} strokeWidth={tr} />
          {amp > 0
            ? <Path d={caminhoAnelOndulado(c, r, Math.round(r / 2.6), amp)} fill="none" stroke={cor.primaria} strokeWidth={tr} strokeLinecap="round" strokeDasharray={[v * circ * 1.05, circ * 2]} />
            : <Circle cx={c} cy={c} r={r} fill="none" stroke={cor.primaria} strokeWidth={tr} strokeLinecap="round" strokeDasharray={[v * circ, circ]} rotation={-90} origin={`${c}, ${c}`} />}
        </Svg>
      </Animated.View>
      {mostrarValor && valor != null && <Texto peso="titulo" tamanho={13} numeros>{pct(valor)}%</Texto>}
    </View>
  );
}
export function Girador({ rotulo = 'Carregando' }: { rotulo?: string }) {
  const { tema } = useGeg();
  return <ActivityIndicator accessibilityLabel={rotulo} color={tema.cores.primaria} />;
}
export function Passos({ passos, atual }: { passos: string[]; atual: number }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <View accessibilityLabel={`Passo ${atual + 1} de ${passos.length}: ${passos[atual]}`} accessible style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      {passos.map((p, i) => {
        const st = i < atual ? 'feito' : i === atual ? 'atual' : 'futuro';
        const [bg, fg] = st === 'atual' ? [c.primaria, c['sobre-primaria']] : st === 'feito' ? [c['primaria-suave'], c['sobre-primaria-suave']] : [c['neutro-tonal'], c['texto-2']];
        return (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: i < passos.length - 1 ? 1 : 0 }}>
            <View style={{ width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: bg }}>{st === 'feito' ? <Icone nome="check" tamanho={14} cor={fg} /> : <Texto tamanho={12} cor={fg} peso="botao">{i + 1}</Texto>}</View>
            {st === 'atual' && <Texto peso="botao" tamanho={12.5}>{p}</Texto>}
            {i < passos.length - 1 && <View style={{ flex: 1, height: 2, backgroundColor: i < atual ? c.primaria : c.contorno }} />}
          </View>
        );
      })}
    </View>
  );
}
export function Esqueleto({ largura = '100%', altura = 14, raio = 6 }: { largura?: number | `${number}%`; altura?: number; raio?: number }) {
  const { tema } = useGeg();
  const a = useRef(new Animated.Value(1)).current;
  useEffect(() => { if (tema.movimento.reduzido) return; const l = Animated.loop(Animated.sequence([Animated.timing(a, { toValue: 0.55, duration: 800, useNativeDriver: NATIVO }), Animated.timing(a, { toValue: 1, duration: 800, useNativeDriver: NATIVO })])); l.start(); return () => l.stop(); }, [a, tema.movimento.reduzido]);
  return <Animated.View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ width: largura, height: altura, borderRadius: raio, backgroundColor: tema.cores.esqueleto, opacity: a }} />;
}
