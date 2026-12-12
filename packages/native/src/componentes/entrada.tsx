import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Modal, PanResponder, Pressable, ScrollView, TextInput, View, type TextInputProps } from 'react-native';
import type { NomeIcone } from '@geg-labs/core';
import { useGeg, fonte, curvas } from '../provedor';
import { Icone, Texto, type Estilo } from './base';

export interface Opcao { valor: string; rotulo: string }
function Rotulo({ texto }: { texto: string }) { return <Texto peso="secao" tamanho={13} style={{ marginBottom: 6 }}>{texto}</Texto>; }
function Rodape({ ajuda, erro }: { ajuda?: string; erro?: string }) {
  const { tema } = useGeg();
  if (erro) return <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', marginTop: 5 }}><Icone nome="alert" tamanho={14} cor={tema.cores.erro} /><Texto tamanho={12.5} cor={tema.cores.erro}>{erro}</Texto></View>;
  return ajuda ? <Texto tamanho={12.5} cor={tema.cores['texto-2']} style={{ marginTop: 5 }}>{ajuda}</Texto> : null;
}
function useCaixaCampo(foco: boolean, erro?: string) {
  const { tema } = useGeg(); const c = tema.cores;
  return { minHeight: tema.densidade.controle + 4, borderRadius: tema.raio.campo, backgroundColor: c['superficie-2'], paddingHorizontal: 12, borderWidth: erro || foco ? 2 : 1, borderColor: erro ? c.erro : foco ? c.foco : c.contorno, flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8 };
}

export interface CampoProps extends Omit<TextInputProps, 'value' | 'onChangeText' | 'editable' | 'style'> { rotulo: string; valor?: string; aoMudar?: (v: string) => void; ajuda?: string; erro?: string; icone?: NomeIcone; fim?: ReactNode; linhas?: number; desativado?: boolean; style?: Estilo }
export function Campo({ rotulo, valor, aoMudar, ajuda, erro, icone, fim, linhas, desativado, style, ...r }: CampoProps) {
  const { tema } = useGeg(); const c = tema.cores; const [foco, setFoco] = useState(false);
  return (
    <View style={[{ opacity: desativado ? 0.6 : 1 }, style]}>
      <Rotulo texto={rotulo} />
      <View style={[useCaixaCampo(foco, erro), linhas ? { alignItems: 'flex-start', paddingVertical: 8 } : null]}>
        {icone && <Icone nome={icone} tamanho={18} cor={c['texto-2']} />}
        <TextInput {...r} accessibilityLabel={rotulo} accessibilityHint={erro ?? ajuda} value={valor} onChangeText={aoMudar} editable={!desativado}
          multiline={!!linhas} numberOfLines={linhas} placeholderTextColor={c['texto-2']}
          onFocus={(e) => { setFoco(true); r.onFocus?.(e); }} onBlur={(e) => { setFoco(false); r.onBlur?.(e); }}
          style={[{ flex: 1, color: c.texto, fontSize: tema.tipografia.tamanhos.corpo, minHeight: linhas ? linhas * 20 : tema.densidade.controle, textAlignVertical: linhas ? 'top' : 'center' }, fonte(tema, tema.tipografia.pesos.corpo)]} />
        {fim}
      </View>
      <Rodape ajuda={ajuda} erro={erro} />
    </View>
  );
}

export interface SelecaoProps { rotulo: string; opcoes: Opcao[]; valor?: string; aoMudar?: (v: string) => void; ajuda?: string; erro?: string; desativado?: boolean; style?: Estilo }
/** Abre uma lista modal. Leitores de tela anunciam o valor atual. */
export function Selecao({ rotulo, opcoes, valor, aoMudar, ajuda, erro, desativado, style }: SelecaoProps) {
  const { tema } = useGeg(); const c = tema.cores; const [aberto, setAberto] = useState(false);
  const atual = opcoes.find((o) => o.valor === valor);
  return (
    <View style={style}>
      <Rotulo texto={rotulo} />
      <Pressable accessibilityRole="button" accessibilityLabel={`${rotulo}: ${atual?.rotulo ?? 'nenhum'}`} accessibilityState={{ disabled: !!desativado, expanded: aberto }} disabled={desativado} onPress={() => setAberto(true)} style={useCaixaCampo(false, erro)}>
        <Texto style={{ flex: 1 }}>{atual?.rotulo ?? ''}</Texto><Icone nome="chevd" tamanho={18} cor={c['texto-2']} />
      </Pressable>
      <Rodape ajuda={ajuda} erro={erro} />
      <Modal visible={aberto} transparent animationType={tema.movimento.reduzido ? 'none' : 'fade'} onRequestClose={() => setAberto(false)}>
        <Pressable accessibilityLabel="Fechar" onPress={() => setAberto(false)} style={{ flex: 1, backgroundColor: c.veu, justifyContent: 'flex-end' }}>
          <View accessibilityViewIsModal style={{ backgroundColor: c.superficie, borderTopLeftRadius: tema.raio.cartao + 8, borderTopRightRadius: tema.raio.cartao + 8, paddingVertical: 8, maxHeight: '70%' }}>
            <Texto peso="titulo" tamanho={16} style={{ paddingHorizontal: 20, paddingVertical: 12 }} accessibilityRole="header">{rotulo}</Texto>
            <ScrollView>
              {opcoes.map((o) => (
                <Pressable key={o.valor} accessibilityRole="radio" accessibilityState={{ checked: o.valor === valor }} onPress={() => { aoMudar?.(o.valor); setAberto(false); }}
                  style={({ pressed }) => ({ minHeight: 48, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: pressed ? c['neutro-tonal'] : 'transparent' })}>
                  <Texto style={{ flex: 1 }}>{o.rotulo}</Texto>{o.valor === valor && <Icone nome="check" cor={c['primaria-texto']} />}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

export interface DeslizanteProps { rotulo: string; valor: number; aoMudar?: (v: number) => void; min?: number; max?: number; passo?: number; mostrarValor?: boolean; formatar?: (v: number) => string; desativado?: boolean; style?: Estilo }
export function Deslizante({ rotulo, valor, aoMudar, min = 0, max = 100, passo = 1, mostrarValor = true, formatar = String, desativado, style }: DeslizanteProps) {
  const { tema } = useGeg(); const c = tema.cores;
  const [w, setW] = useState(1); const ref = useRef({ w, valor, aoMudar, x0: 0 });
  ref.current = { ...ref.current, w, valor, aoMudar };
  const ajustar = (v: number) => Math.max(min, Math.min(max, Math.round((v - min) / passo) * passo + min));
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => !desativado, onMoveShouldSetPanResponder: () => !desativado,
    onPanResponderGrant: (e) => { ref.current.x0 = e.nativeEvent.locationX; ref.current.aoMudar?.(ajustar(min + (e.nativeEvent.locationX / ref.current.w) * (max - min))); },
    onPanResponderMove: (_, g) => ref.current.aoMudar?.(ajustar(min + ((ref.current.x0 + g.dx) / ref.current.w) * (max - min))),
  })).current;
  const p = (valor - min) / (max - min || 1);
  return (
    <View style={style}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Rotulo texto={rotulo} />{mostrarValor && <Texto numeros tamanho={12.5} cor={c['texto-2']}>{formatar(valor)}</Texto>}</View>
      <View {...pan.panHandlers} onLayout={(e) => setW(e.nativeEvent.layout.width)} accessible accessibilityRole="adjustable" accessibilityLabel={rotulo}
        accessibilityValue={{ min, max, now: valor, text: formatar(valor) }} accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => aoMudar?.(ajustar(valor + (e.nativeEvent.actionName === 'increment' ? passo : -passo)))}
        style={{ height: tema.densidade.alvoToque, justifyContent: 'center', opacity: desativado ? 0.5 : 1 }}>
        <View style={{ height: 4, borderRadius: 2, backgroundColor: c.trilho }}><View style={{ width: `${p * 100}%`, height: 4, borderRadius: 2, backgroundColor: c.primaria }} /></View>
        <View style={{ position: 'absolute', left: p * w - 10, width: 20, height: 20, borderRadius: 10, backgroundColor: c.primaria, borderWidth: 4, borderColor: c.superficie }} />
      </View>
    </View>
  );
}

export function Caixa({ rotulo, marcado, indeterminado, aoMudar, desativado, style }: { rotulo: string; marcado?: boolean; indeterminado?: boolean; aoMudar?: (v: boolean) => void; desativado?: boolean; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores; const on = marcado || indeterminado;
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: indeterminado ? 'mixed' : !!marcado, disabled: !!desativado }} accessibilityLabel={rotulo} disabled={desativado} onPress={() => aoMudar?.(!marcado)}
      style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: tema.densidade.alvoToque, opacity: desativado ? 0.5 : 1 }, style]}>
      <View style={{ width: 22, height: 22, borderRadius: tema.raio.etiqueta + 1 > 11 ? 11 : tema.raio.etiqueta + 1, borderWidth: 2, borderColor: on ? c.primaria : c['borda-controle'], backgroundColor: on ? c.primaria : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {indeterminado ? <View style={{ width: 10, height: 2.5, borderRadius: 2, backgroundColor: c['sobre-primaria'] }} /> : marcado && <Icone nome="check" tamanho={16} cor={c['sobre-primaria']} />}
      </View>
      <Texto style={{ flexShrink: 1 }}>{rotulo}</Texto>
    </Pressable>
  );
}
export function Radio({ rotulo, marcado, aoMarcar, desativado }: { rotulo: string; marcado?: boolean; aoMarcar?: () => void; desativado?: boolean }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ checked: !!marcado, disabled: !!desativado }} accessibilityLabel={rotulo} disabled={desativado} onPress={aoMarcar}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: tema.densidade.alvoToque, opacity: desativado ? 0.5 : 1 }}>
      <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: marcado ? c.primaria : c['borda-controle'], alignItems: 'center', justifyContent: 'center' }}>{marcado && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: c.primaria }} />}</View>
      <Texto>{rotulo}</Texto>
    </Pressable>
  );
}
export function GrupoRadio({ rotulo, opcoes, valor, aoMudar, desativado, horizontal, style }: { rotulo: string; opcoes: Opcao[]; valor?: string; aoMudar?: (v: string) => void; desativado?: boolean; horizontal?: boolean; style?: Estilo }) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={rotulo} style={style}>
      <Rotulo texto={rotulo} />
      <View style={{ flexDirection: horizontal ? 'row' : 'column', gap: horizontal ? 16 : 0, flexWrap: 'wrap' }}>
        {opcoes.map((o) => <Radio key={o.valor} rotulo={o.rotulo} marcado={o.valor === valor} desativado={desativado} aoMarcar={() => aoMudar?.(o.valor)} />)}
      </View>
    </View>
  );
}

export function Interruptor({ rotulo, ligado, aoMudar, desativado, descricao, style }: { rotulo: string; ligado?: boolean; aoMudar?: (v: boolean) => void; desativado?: boolean; descricao?: string; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores;
  const a = useRef(new Animated.Value(ligado ? 1 : 0)).current;
  useEffect(() => { Animated.timing(a, { toValue: ligado ? 1 : 0, duration: tema.movimento.duracao.curta, easing: curvas(tema).enfase, useNativeDriver: false }).start(); }, [ligado, a, tema]);
  const tam = a.interpolate({ inputRange: [0, 1], outputRange: [14, 20] });
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel={rotulo} accessibilityHint={descricao} accessibilityState={{ checked: !!ligado, disabled: !!desativado }} disabled={desativado} onPress={() => aoMudar?.(!ligado)}
      style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: tema.densidade.alvoToque, opacity: desativado ? 0.5 : 1 }, style]}>
      <View style={{ flex: 1 }}><Texto>{rotulo}</Texto>{descricao && <Texto tamanho={12.5} cor={c['texto-2']}>{descricao}</Texto>}</View>
      <View style={{ width: 42, height: 26, borderRadius: 13, backgroundColor: ligado ? c.primaria : c['interruptor-off'], borderWidth: ligado ? 0 : 2, borderColor: c['borda-controle'], justifyContent: 'center' }}>
        <Animated.View style={{ position: 'absolute', left: a.interpolate({ inputRange: [0, 1], outputRange: [4, 19] }), width: tam, height: tam, borderRadius: 10, backgroundColor: ligado ? c['bolinha-ligada'] : c['borda-controle'] }} />
      </View>
    </Pressable>
  );
}

export function Segmentado({ opcoes, valor, aoMudar, rotulo, style }: { opcoes: Opcao[]; valor: string; aoMudar?: (v: string) => void; rotulo: string; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={rotulo} style={[{ flexDirection: 'row', backgroundColor: c['neutro-tonal'], borderRadius: Math.min(tema.raio.controle, 22), padding: 3 }, style]}>
      {opcoes.map((o) => {
        const on = o.valor === valor;
        return (
          <Pressable key={o.valor} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={o.rotulo} onPress={() => aoMudar?.(o.valor)}
            style={{ flex: 1, minHeight: Math.max(36, tema.densidade.controle - 6), alignItems: 'center', justifyContent: 'center', borderRadius: Math.min(tema.raio.controle, 22) - 3, backgroundColor: on ? c.superficie : 'transparent' }}>
            <Texto peso="botao" tamanho={12.5} cor={on ? c.texto : c['texto-2']}>{o.rotulo}</Texto>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Chip({ rotulo, ativo, aoPressionar, aoRemover, contagem, icone, sobreCabecalho }: { rotulo: string; ativo?: boolean; aoPressionar?: () => void; aoRemover?: () => void; contagem?: number; icone?: NomeIcone; sobreCabecalho?: boolean }) {
  const { tema } = useGeg(); const c = tema.cores;
  const exp = sobreCabecalho && tema.cabecalho.estilo === 'expressivo';
  const bg = aoRemover ? c['neutro-tonal'] : ativo ? (exp ? c['cabecalho-chip-fundo'] : c['primaria-suave']) : exp ? c['cabecalho-chip-tonal'] : 'transparent';
  const fg = ativo ? (exp ? c['cabecalho-chip-texto'] : c['sobre-primaria-suave']) : exp ? c['sobre-cabecalho'] : c.texto;
  const caixa = { height: 32, paddingLeft: 12, paddingRight: aoRemover ? 4 : 12, borderRadius: Math.min(tema.raio.chip, 16), flexDirection: 'row' as const, alignItems: 'center' as const, gap: 5, backgroundColor: bg, borderWidth: ativo || aoRemover ? 0 : 1, borderColor: exp ? c['cabecalho-chip-borda'] : c['contorno-forte'] };
  const corpo = <>{ativo ? <Icone nome="check" tamanho={16} cor={fg} /> : icone && <Icone nome={icone} tamanho={16} cor={fg} />}<Texto peso="botao" tamanho={13} cor={fg}>{rotulo}</Texto>{contagem != null && <Texto tamanho={13} cor={fg} style={{ opacity: 0.75 }}>{contagem}</Texto>}</>;
  if (aoRemover) return <View style={caixa}>{corpo}<Pressable accessibilityRole="button" accessibilityLabel={`Remover ${rotulo}`} hitSlop={10} onPress={aoRemover} style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}><Icone nome="x" tamanho={14} cor={fg} /></Pressable></View>;
  return <Pressable accessibilityRole="button" accessibilityState={{ selected: !!ativo }} accessibilityLabel={rotulo} hitSlop={6} onPress={aoPressionar} style={caixa}>{corpo}</Pressable>;
}
