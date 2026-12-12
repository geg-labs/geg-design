import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentRef, type ReactElement, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Modal, Pressable, View, useWindowDimensions } from 'react-native';
import type { NomeIcone } from '@geg-labs/core';
import { useGeg, curvas, NATIVO } from '../provedor';
import { Botao, BotaoIcone, Icone, Texto, type Estilo } from './base';

export interface Acao { rotulo: string; aoPressionar: () => void }
type Tom = 'sucesso' | 'aviso' | 'erro' | 'info';
const ICONE_TOM: Record<Tom, NomeIcone> = { sucesso: 'check', aviso: 'alert', erro: 'alert', info: 'info' };

export function Alerta({ tom = 'info', titulo, children, acao, aoFechar, style }: { tom?: Tom; titulo: string; children?: ReactNode; acao?: Acao; aoFechar?: () => void; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores;
  const bg = c[`${tom}-suave`], fg = c[`sobre-${tom}-suave`];
  return (
    <View accessibilityRole={tom === 'erro' ? 'alert' : 'summary'} accessibilityLiveRegion={tom === 'erro' ? 'assertive' : 'polite'} style={[{ flexDirection: 'row', gap: 10, alignItems: 'flex-start', borderRadius: tema.raio.cartao, padding: 12, paddingLeft: 14, backgroundColor: bg }, style]}>
      <Icone nome={ICONE_TOM[tom]} cor={fg} />
      <View style={{ flex: 1 }}><Texto peso="item" cor={fg}>{titulo}</Texto>{typeof children === 'string' ? <Texto cor={fg} style={{ opacity: 0.9 }}>{children}</Texto> : children}</View>
      {acao && <Botao variante="fantasma" tamanho="pequeno" aoPressionar={acao.aoPressionar}><Texto peso="botao" tamanho={13} cor={fg}>{acao.rotulo}</Texto></Botao>}
      {aoFechar && <BotaoIcone icone="x" rotulo="Fechar" cor={fg} aoPressionar={aoFechar} style={{ marginTop: -10, marginRight: -10 }} />}
    </View>
  );
}

/* ---------- Notificação ---------- */
export interface Notificacao { texto: string; acao?: Acao; duracao?: number }
interface CtxNotif { mostrar: (n: Notificacao) => number; fechar: (id: number) => void }
const CtxN = createContext<CtxNotif | null>(null);
let seq = 0;
export function NotificacoesProvider({ children }: { children?: ReactNode }) {
  const { tema } = useGeg(); const c = tema.cores;
  const [lista, setLista] = useState<(Notificacao & { id: number })[]>([]);
  const fechar = useCallback((id: number) => setLista((l) => l.filter((x) => x.id !== id)), []);
  const mostrar = useCallback((n: Notificacao) => { const id = ++seq; setLista((l) => [...l.slice(-2), { ...n, id }]); AccessibilityInfo.announceForAccessibility?.(n.texto); return id; }, []);
  return (
    <CtxN.Provider value={{ mostrar, fechar }}>
      {children}
      <View pointerEvents="box-none" style={{ position: 'absolute', left: 16, right: 16, bottom: 96, gap: 8 }}>
        {lista.map((n) => <ItemNotif key={n.id} n={n} fechar={() => fechar(n.id)} fundo={c.texto} tinta={c.fundo} />)}
      </View>
    </CtxN.Provider>
  );
}
function ItemNotif({ n, fechar, fundo, tinta }: { n: Notificacao; fechar: () => void; fundo: string; tinta: string }) {
  const { tema } = useGeg();
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(a, { toValue: 1, duration: tema.movimento.duracao.media, easing: curvas(tema).entrada, useNativeDriver: NATIVO }).start(); const t = setTimeout(fechar, n.duracao ?? 4000); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Animated.View accessibilityLiveRegion="polite" style={{ opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [tema.movimento.deslocamento, 0] }) }], flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48, backgroundColor: fundo, borderRadius: tema.raio.cartao, paddingLeft: 14, paddingRight: 6 }}>
      <Texto cor={tinta} style={{ flex: 1 }}>{n.texto}</Texto>
      {n.acao && <Botao variante="fantasma" tamanho="pequeno" aoPressionar={() => { n.acao!.aoPressionar(); fechar(); }}><Texto peso="botao" tamanho={13} cor={tinta}>{n.acao.rotulo}</Texto></Botao>}
    </Animated.View>
  );
}
export function useNotificacao(): CtxNotif {
  const c = useContext(CtxN);
  if (!c) throw new Error('useNotificacao precisa de <NotificacoesProvider> acima.');
  return c;
}

/* ---------- Diálogo ---------- */
export function Dialogo({ aberto, titulo, children, acoes, aoFechar }: { aberto: boolean; titulo: string; children?: ReactNode; acoes?: ReactNode; aoFechar: () => void }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <Modal visible={aberto} transparent animationType={tema.movimento.reduzido ? 'none' : 'fade'} onRequestClose={aoFechar}>
      <View style={{ flex: 1, backgroundColor: c.veu, alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <Pressable accessibilityLabel="Fechar" onPress={aoFechar} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
        <View accessibilityViewIsModal style={{ width: '100%', maxWidth: 400, backgroundColor: c.superficie, borderRadius: tema.raio.cartao + 8, padding: 22, paddingBottom: 14 }}>
          <Texto peso="titulo" tamanho={18} accessibilityRole="header" style={{ marginBottom: 6 }}>{titulo}</Texto>
          <View style={{ marginBottom: 14 }}>{typeof children === 'string' ? <Texto cor={c['texto-2']}>{children}</Texto> : children}</View>
          {acoes && <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8, flexWrap: 'wrap' }}>{acoes}</View>}
        </View>
      </View>
    </Modal>
  );
}

/* ---------- Menu ---------- */
export type ItemMenu = { rotulo: string; icone?: NomeIcone; perigo?: boolean; aoPressionar: () => void } | 'separador';
/** Gatilho: qualquer elemento com `aoPressionar` (Botao, BotaoIcone). O menu abre ancorado a ele. */
export function Menu({ gatilho, itens, rotulo }: { gatilho: ReactElement<{ aoPressionar?: () => void }>; itens: ItemMenu[]; rotulo?: string }) {
  const { tema } = useGeg(); const c = tema.cores; const { width, height } = useWindowDimensions();
  const ref = useRef<ComponentRef<typeof View>>(null); const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const abrir = () => ref.current?.measureInWindow((x: number, y: number, w: number, h: number) => setPos({ x: x + w, y: y + h }));
  const G = gatilho.type as (p: Record<string, unknown>) => ReactElement;
  return (
    <>
      <View ref={ref} collapsable={false}><G {...gatilho.props} aoPressionar={abrir} /></View>
      <Modal visible={!!pos} transparent animationType="none" onRequestClose={() => setPos(null)}>
        <Pressable accessibilityLabel="Fechar menu" onPress={() => setPos(null)} style={{ flex: 1 }}>
          {pos && (
            <View accessibilityViewIsModal accessibilityLabel={rotulo} style={{ position: 'absolute', right: Math.max(8, width - pos.x), top: Math.min(pos.y + 4, height - 60 * itens.length), minWidth: 200, backgroundColor: c.superficie, borderRadius: tema.raio.cartao + 2, paddingVertical: 6, elevation: 8, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } }}>
              {itens.map((it, i) => it === 'separador' ? <View key={i} style={{ height: 1, backgroundColor: c.contorno, marginVertical: 6 }} /> : (
                <Pressable key={i} accessibilityRole="menuitem" onPress={() => { setPos(null); it.aoPressionar(); }} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44, paddingHorizontal: 16, backgroundColor: pressed ? c['neutro-tonal'] : 'transparent' })}>
                  {it.icone && <Icone nome={it.icone} tamanho={18} cor={it.perigo ? c.erro : c.texto} />}<Texto cor={it.perigo ? c.erro : c.texto}>{it.rotulo}</Texto>
                </Pressable>
              ))}
            </View>
          )}
        </Pressable>
      </Modal>
    </>
  );
}
