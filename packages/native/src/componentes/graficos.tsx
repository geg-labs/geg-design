import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import {
  cenaBarras, cenaCalendarioLongo, cenaCalendarioMes, cenaLinha, cenaMeta, cenaMiniLinha, cenaRanking, cenaRosca, resolverViz,
  type Cena, type DadosBarras, type DadosCalendarioLongo, type DadosCalendarioMes, type DadosLinha, type DadosMeta, type DadosRanking, type DadosRosca, type LinguagemViz, type Primitiva, type VizResolvida,
} from '@geg-labs/core';
import { useGeg } from '../provedor';
import { Texto, type Estilo } from './base';

/** Nome de família nativo para os números/rótulos da linguagem (só a primeira da pilha). */
const familia = (pilha: string) => pilha.split(',')[0].replace(/'/g, '').trim();

function Prim({ p, L }: { p: Primitiva; L: VizResolvida }) {
  switch (p.t) {
    case 'caminho': return <Path d={p.d} fill={p.preenchimento ?? 'none'} fillOpacity={p.opacidadePreenchimento} stroke={p.cor ?? 'none'} strokeWidth={p.largura} strokeDasharray={p.tracejado} strokeLinecap={p.ponta} strokeLinejoin="round" />;
    case 'retangulo': return <Rect x={p.x} y={p.y} width={Math.max(0, p.w)} height={Math.max(0, p.h)} rx={p.raio} fill={p.preenchimento} stroke={p.contorno} strokeWidth={p.larguraContorno} strokeDasharray={p.tracejado} opacity={p.opacidade} />;
    case 'circulo': return <Circle cx={p.cx} cy={p.cy} r={p.r} fill={p.preenchimento} stroke={p.contorno} strokeWidth={p.larguraContorno} />;
    case 'linha': return <Line x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke={p.cor} strokeWidth={p.largura} strokeDasharray={p.tracejado} strokeLinecap={p.ponta} />;
    case 'texto': return <SvgText x={p.x} y={p.y} fill={p.cor} fontSize={p.tamanho} fontWeight={String(p.peso) as '500'} textAnchor={p.ancora} fontFamily={familia(p.numero ? L.fonteNumeros : L.fonteRotulos)}>{p.texto}</SvgText>;
  }
}

/** Desenha uma cena do core. Toque num ponto mostra a dica; leitores de tela leem cada alvo. */
export function Grafico({ cena, L, titulo, style }: { cena: Cena; L: VizResolvida; titulo?: string; style?: Estilo }) {
  const { tema } = useGeg(); const c = tema.cores;
  const [w, setW] = useState(cena.largura); const [ativo, setAtivo] = useState<number | null>(null);
  const k = Math.min(1, w / cena.largura), a = ativo != null ? cena.alvos[ativo] : null;
  return (
    <View style={style} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      {titulo && <Texto peso="secao" tamanho={tema.tipografia.tamanhos.secao} accessibilityRole="header" style={{ marginBottom: 8 }}>{titulo}</Texto>}
      <View accessible={false} accessibilityLabel={cena.descricao} style={{ width: cena.largura * k, height: cena.altura * k }}>
        <Svg width={cena.largura * k} height={cena.altura * k} viewBox={`0 0 ${cena.largura} ${cena.altura}`}>
          {cena.itens.map((p, i) => <Prim key={i} p={p} L={L} />)}
          {a?.mx != null && a.my != null && <Circle cx={a.mx} cy={a.my} r={5} fill={a.cor ?? L.principal} stroke={L.superficie} strokeWidth={2} />}
        </Svg>
        {cena.alvos.map((al, i) => (
          <Pressable key={i} accessibilityRole="text" accessibilityLabel={`${al.rotulo}: ${al.valor}`} onPressIn={() => setAtivo(i)} onPressOut={() => setAtivo(null)}
            style={{ position: 'absolute', left: al.x * k, top: al.y * k, width: al.w * k, height: al.h * k }} />
        ))}
        {a && (
          <View pointerEvents="none" style={{ position: 'absolute', left: Math.max(0, Math.min(cena.largura * k - 120, (a.mx ?? a.x + a.w / 2) * k - 60)), top: Math.max(-44, (a.my ?? a.y) * k - 52), width: 120, alignItems: 'center' }}>
            <View style={{ backgroundColor: c.texto, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6 }}>
              <Texto peso="item" tamanho={12} cor={c.fundo}>{a.rotulo}</Texto><Texto tamanho={12} cor={c.fundo}>{a.valor}</Texto>
            </View>
          </View>
        )}
      </View>
      {cena.legenda.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 16, rowGap: 6, marginTop: 8 }}>
          {cena.legenda.map((l) => (
            <View key={l.nome} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={l.forma === 'linha' ? { width: 14, height: 3, borderRadius: 2, backgroundColor: l.cor } : { width: 9, height: 9, borderRadius: l.forma === 'ponto' ? 5 : 2, backgroundColor: l.cor }} />
              <Texto tamanho={12.5} cor={c['texto-2']}>{l.nome}</Texto>{l.valor && <Texto peso="item" tamanho={12.5}>{l.valor}</Texto>}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export function useViz(linguagem?: LinguagemViz) { const { tema } = useGeg(); return useMemo(() => resolverViz(tema, linguagem), [tema, linguagem]); }
interface Base { titulo?: string; linguagem?: LinguagemViz; compacto?: boolean; style?: Estilo }
function Fluido({ cria, inicial, ...r }: Base & { cria: (L: VizResolvida, w: number) => Cena; inicial: number }) {
  const L = useViz(r.linguagem); const [w, setW] = useState(inicial);
  const cena = useMemo(() => cria(L, w), [cria, L, w]);
  return <View style={r.style} onLayout={(e) => { const x = Math.round(e.nativeEvent.layout.width); if (x > 40 && Math.abs(x - w) > 2) setW(x); }}><Grafico cena={cena} L={L} titulo={r.titulo} /></View>;
}
export function GraficoLinha({ dados, altura, ...r }: Base & { dados: DadosLinha; altura?: number }) {
  const cria = useMemo(() => (L: VizResolvida, w: number) => cenaLinha(L, { titulo: r.titulo, ...dados }, { largura: w, altura, compacto: r.compacto }), [dados, altura, r.compacto, r.titulo]);
  return <Fluido {...r} inicial={340} cria={cria} />;
}
export function GraficoBarras({ dados, altura, ...r }: Base & { dados: DadosBarras; altura?: number }) {
  const cria = useMemo(() => (L: VizResolvida, w: number) => cenaBarras(L, { titulo: r.titulo, ...dados }, { largura: w, altura, compacto: r.compacto }), [dados, altura, r.compacto, r.titulo]);
  return <Fluido {...r} inicial={300} cria={cria} />;
}
export function GraficoRanking({ dados, ...r }: Base & { dados: DadosRanking }) {
  const cria = useMemo(() => (L: VizResolvida, w: number) => cenaRanking(L, { titulo: r.titulo, ...dados }, { largura: w, compacto: r.compacto || w < 360 }), [dados, r.compacto, r.titulo]);
  return <Fluido {...r} inicial={340} cria={cria} />;
}
export function GraficoMeta({ dados, ...r }: Base & { dados: DadosMeta }) {
  const cria = useMemo(() => (L: VizResolvida, w: number) => cenaMeta(L, { titulo: r.titulo, ...dados }, { largura: w }), [dados, r.titulo]);
  return <Fluido {...r} inicial={340} cria={cria} />;
}
export function GraficoRosca({ dados, tamanho, ...r }: Base & { dados: DadosRosca; tamanho?: number }) {
  const L = useViz(r.linguagem); const cena = useMemo(() => cenaRosca(L, { titulo: r.titulo, ...dados }, { largura: tamanho }), [L, dados, tamanho, r.titulo]);
  return <Grafico cena={cena} L={L} titulo={r.titulo} style={r.style} />;
}
export function CalendarioMes({ dados, ...r }: Base & { dados: DadosCalendarioMes }) {
  const L = useViz(r.linguagem); const cena = useMemo(() => cenaCalendarioMes(L, dados, { compacto: r.compacto }), [L, dados, r.compacto]);
  return <Grafico cena={cena} L={L} titulo={r.titulo} style={r.style} />;
}
export function CalendarioLongo({ dados, ...r }: Base & { dados: DadosCalendarioLongo }) {
  const L = useViz(r.linguagem); const cena = useMemo(() => cenaCalendarioLongo(L, dados, { compacto: r.compacto }), [L, dados, r.compacto]);
  return <Grafico cena={cena} L={L} titulo={r.titulo} style={r.style} />;
}
export function MiniGrafico({ valores, largura = 88, altura = 26, cor, linguagem }: { valores: number[]; largura?: number; altura?: number; cor?: string; linguagem?: LinguagemViz }) {
  const L = useViz(linguagem); const c = useMemo(() => cenaMiniLinha(L, valores, { largura, altura, cor }), [L, valores, largura, altura, cor]);
  return <Svg width={largura} height={altura} viewBox={`0 0 ${c.largura} ${c.altura}`} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{c.itens.map((p, i) => <Prim key={i} p={p} L={L} />)}</Svg>;
}
