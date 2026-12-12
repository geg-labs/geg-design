import type { ReactNode } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { LARGURAS, type NomeIcone } from '@geg-labs/core';
import { useGeg } from '../provedor';
import { Icone, Texto, type Estilo } from './base';
import type { Opcao } from './entrada';

export function Abas({ abas, valor, aoMudar, rotulo, style }: { abas: Opcao[]; valor: string; aoMudar?: (v: string) => void; rotulo?: string; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist" accessibilityLabel={rotulo} style={[{ flexGrow: 0, borderBottomWidth: 1, borderBottomColor: c.contorno }, style]} contentContainerStyle={{ gap: 20, paddingHorizontal: 2 }}>
      {abas.map((a) => {
        const on = a.valor === valor;
        return (
          <Pressable key={a.valor} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => aoMudar?.(a.valor)} style={{ minHeight: 44, justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: on ? c.primaria : 'transparent', marginBottom: -1 }}>
            <Texto peso="botao" tamanho={13.5} cor={on ? c.texto : c['texto-2']}>{a.rotulo}</Texto>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export function Paginacao({ pagina, total, aoMudar }: { pagina: number; total: number; aoMudar?: (p: number) => void }) {
  const { tema } = useGeg(); const c = tema.cores;
  const B = ({ p, rot, filho, des }: { p: number; rot: string; filho: ReactNode; des?: boolean }) => (
    <Pressable accessibilityRole="button" accessibilityLabel={rot} accessibilityState={{ disabled: des, selected: p === pagina && !des }} disabled={des} onPress={() => aoMudar?.(p)}
      style={{ minWidth: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: Math.min(tema.raio.controle, 20), backgroundColor: p === pagina && typeof filho !== 'object' ? c['primaria-suave'] : 'transparent', opacity: des ? 0.4 : 1 }}>
      {typeof filho === 'object' ? filho : <Texto peso="botao" tamanho={13} cor={p === pagina ? c['sobre-primaria-suave'] : c['texto-2']}>{filho}</Texto>}
    </Pressable>
  );
  return (
    <View accessibilityRole="toolbar" accessibilityLabel="Paginação" style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <B p={pagina - 1} rot="Página anterior" des={pagina <= 1} filho={<View style={{ transform: [{ scaleX: -1 }] }}><Icone nome="chev" tamanho={16} cor={c['texto-2']} /></View>} />
      <Texto numeros tamanho={13} cor={c['texto-2']} style={{ paddingHorizontal: 8 }}>{pagina} de {total}</Texto>
      <B p={pagina + 1} rot="Próxima página" des={pagina >= total} filho={<Icone nome="chev" tamanho={16} cor={c['texto-2']} />} />
    </View>
  );
}

export interface DestinoNav { valor: string; rotulo: string; icone: NomeIcone }
export interface NavProps { itens: DestinoNav[]; valor: string; aoMudar?: (v: string) => void }
export function NavegacaoInferior({ itens, valor, aoMudar, style }: NavProps & { style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <View accessibilityRole="tablist" style={[{ flexDirection: 'row', backgroundColor: c.superficie, borderTopWidth: 1, borderTopColor: c.contorno, paddingTop: 6, paddingBottom: 10, paddingHorizontal: 4 }, style]}>
      {itens.map((d) => {
        const on = d.valor === valor;
        return (
          <Pressable key={d.valor} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={d.rotulo} onPress={() => aoMudar?.(d.valor)} style={{ flex: 1, alignItems: 'center', gap: 3, minHeight: 48 }}>
            <View style={{ width: 54, height: 30, borderRadius: Math.min(tema.raio.chip, 15), alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c['primaria-suave'] : 'transparent' }}><Icone nome={d.icone} cor={on ? c['sobre-primaria-suave'] : c['texto-2']} /></View>
            <Texto peso="navegacao" tamanho={11} cor={on ? c.texto : c['texto-2']}>{d.rotulo}</Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
export function Lateral({ itens, valor, aoMudar, marca, nome, expandida }: NavProps & { marca?: ReactNode; nome?: string; expandida?: boolean }) {
  const { tema } = useGeg(); const c = tema.cores;
  return (
    <View accessibilityRole="tablist" style={{ width: expandida ? 236 : 86, backgroundColor: c.superficie, borderRightWidth: 1, borderRightColor: c.contorno, paddingVertical: 14, paddingHorizontal: expandida ? 12 : 8, gap: 2 }}>
      {(marca || nome) && <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: expandida ? 'flex-start' : 'center', gap: 10, paddingBottom: 14, paddingHorizontal: 6 }}>{marca}{expandida && nome && <Texto peso="titulo" tamanho={16}>{nome}</Texto>}</View>}
      {itens.map((d) => {
        const on = d.valor === valor, fg = on ? (expandida ? c['sobre-primaria-suave'] : c.texto) : c['texto-2'];
        return (
          <Pressable key={d.valor} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={d.rotulo} onPress={() => aoMudar?.(d.valor)}
            style={{ flexDirection: expandida ? 'row' : 'column', alignItems: 'center', gap: expandida ? 10 : 3, minHeight: expandida ? 40 : 56, paddingHorizontal: expandida ? 10 : 2, borderRadius: tema.raio.controle, backgroundColor: expandida && on ? c['primaria-suave'] : 'transparent' }}>
            <View style={!expandida ? { width: 54, height: 30, borderRadius: Math.min(tema.raio.chip, 15), alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c['primaria-suave'] : 'transparent' } : undefined}><Icone nome={d.icone} cor={!expandida && on ? c['sobre-primaria-suave'] : fg} /></View>
            <Texto peso="navegacao" tamanho={expandida ? 14 : 11} cor={fg}>{d.rotulo}</Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
/** Esqueleto responsivo: barra inferior < 600, trilho 600–1023, lateral ≥ 1024 (largura da janela). */
export function Estrutura({ nav, marca, nome, children }: { nav: NavProps; marca?: ReactNode; nome?: string; children?: ReactNode }) {
  const { width } = useWindowDimensions();
  if (width < LARGURAS.media) return <View style={{ flex: 1 }}><View style={{ flex: 1 }}>{children}</View><NavegacaoInferior {...nav} /></View>;
  return <View style={{ flex: 1, flexDirection: 'row' }}><Lateral {...nav} marca={marca} nome={nome} expandida={width >= LARGURAS.expandida} /><View style={{ flex: 1 }}>{children}</View></View>;
}
