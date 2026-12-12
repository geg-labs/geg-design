import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// 1) Carregue as fontes que o perfil usa: texto (Jakarta) e os gráficos da linguagem Orgânico (Nunito).
//    A lista exata sai de familiasNecessarias(tema); o nome de cada peso é o de @expo-google-fonts.
import { useFonts } from 'expo-font';
import {
  PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { Nunito_400Regular, Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold } from '@expo-google-fonts/nunito';
import {
  GegProvider, NotificacoesProvider, useNotificacao, useGeg, Estrutura, Cabecalho, Conteudo, TituloSecao, Grupo, Item, Cartao,
  Kpi, IconeApp, Icone, Etiqueta, Chip, Botao, BotaoIcone, ProgressoOnda, CalendarioMes, GraficoLinha, GraficoBarras, GraficoMeta,
  Campo, Interruptor, Segmentado, Dialogo, Texto, familiasNecessarias, criarTemas, type Perfil,
} from '@geg-labs/native';
import perfil from './geg.perfil.json';

const minutos = Array.from({ length: 30 }, (_, i) => Math.max(0, Math.round(44 + 16 * Math.sin(i / 3.6) + i * 1.05 + ((i * 37) % 24) - (i % 7 === 6 ? 40 : 0))));
const anterior = minutos.map((v, i) => Math.max(0, Math.round(v * 0.78 + ((i * 13) % 9) - 4)));

const FONTES = {
  PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold,
  Nunito_400Regular, Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold,
};
// Em desenvolvimento, avisa se o perfil pede uma família que não foi carregada.
if (__DEV__) {
  const faltam = familiasNecessarias(criarTemas(perfil as Perfil).claro).filter((f) => !(f in FONTES));
  if (faltam.length) console.warn('[exemplo] fontes faltando:', faltam.join(', '));
}

type Tela = 'inicio' | 'historico' | 'ajustes';
type ModoTema = 'sistema' | 'claro' | 'escuro';

export default function App() {
  const [carregou] = useFonts(FONTES);
  const [tema, setTema] = useState<ModoTema>('sistema');
  if (!carregou) return null;
  return (
    <SafeAreaProvider>
      {/* 2) Um GegProvider na raiz, com o mesmo perfil exportado do playground. */}
      <GegProvider perfil={perfil as Perfil} tema={tema}>
        <NotificacoesProvider>
          <Casca tema={tema} setTema={setTema} />
        </NotificacoesProvider>
      </GegProvider>
    </SafeAreaProvider>
  );
}

function Casca({ tema, setTema }: { tema: ModoTema; setTema: (t: ModoTema) => void }) {
  const { tema: t, modo } = useGeg();
  const [tela, setTela] = useState<Tela>('inicio');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.cores.fundo }} edges={['bottom', 'left', 'right']}>
      <StatusBar style={modo === 'escuro' ? 'light' : 'dark'} />
      <Estrutura
        nome="Compasso"
        marca={<IconeApp />}
        nav={{
          itens: [
            { valor: 'inicio', rotulo: 'Início', icone: 'home' },
            { valor: 'historico', rotulo: 'Histórico', icone: 'chart' },
            { valor: 'ajustes', rotulo: 'Ajustes', icone: 'gear' },
          ],
          valor: tela,
          aoMudar: (v) => setTela(v as Tela),
        }}
      >
        <ScrollView>
          {tela === 'inicio' && <Inicio />}
          {tela === 'historico' && <Historico />}
          {tela === 'ajustes' && <Ajustes tema={tema} setTema={setTema} />}
        </ScrollView>
      </Estrutura>
    </SafeAreaView>
  );
}

const Vao = () => <View style={{ height: 12 }} />;

function Inicio() {
  const [filtro, setFiltro] = useState('Tudo');
  return (
    <>
      <Cabecalho titulo="Compasso" subtitulo="Sábado, 12 de dezembro" acoes={<BotaoIcone icone="bell" rotulo="Avisos" />}>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          {['Tudo', 'Técnica', 'Repertório'].map((c) => <Chip key={c} rotulo={c} ativo={filtro === c} aoPressionar={() => setFiltro(c)} sobreCabecalho />)}
        </View>
      </Cabecalho>
      <Conteudo>
        <TituloSecao titulo="Hoje" />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}><Kpi rotulo="Minutos" valor="54" delta="12%" tendencia="sobe" serie={minutos.slice(-8)} /></View>
          <View style={{ flex: 1 }}><Kpi rotulo="Sequência" valor="9 dias" /></View>
        </View>
        <TituloSecao titulo="Continuar" />
        <Grupo>
          <Item inicio={<IconeApp glifo="music" tamanho={38} />} titulo="Clair de lune" meta="Compassos 1–16 · 42 min" fim={<Etiqueta tom="primaria">Em curso</Etiqueta>} aoPressionar={() => {}} />
          <Item inicio={<IconeApp glifo="timer" forma="plano" tamanho={38} />} titulo="Escalas maiores" meta="Metrônomo 92" fim={<Icone nome="chev" />} aoPressionar={() => {}} />
          <Item inicio={<IconeApp glifo="box" tamanho={38} />} titulo="Partitura nova" meta={<ProgressoOnda valor={0.58} rotulo="Baixando partitura" />} />
        </Grupo>
        <TituloSecao titulo="Dezembro" />
        <Cartao><CalendarioMes dados={{ ano: 2026, mes: 11, valores: minutos.slice(0, 12), hoje: 11, unidade: 'min' }} /></Cartao>
      </Conteudo>
    </>
  );
}

function Historico() {
  return (
    <>
      <Cabecalho titulo="Histórico" subtitulo="Últimos 30 dias" />
      <Conteudo style={{ paddingTop: 12 }}>
        <Cartao><GraficoLinha titulo="Minutos por dia" dados={{ series: [{ nome: 'Dezembro', valores: minutos }, { nome: 'Novembro', valores: anterior }], rotulosX: minutos.map((_, i) => String(i + 1)), unidade: 'min' }} /></Cartao>
        <Vao />
        <Cartao><GraficoBarras titulo="Esta semana" dados={{ valores: [62, 48, 75, 30, 88, 95, 54], rotulos: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Hoje'], unidade: 'min' }} /></Cartao>
        <Vao />
        <Cartao><GraficoMeta titulo="Meta do mês" dados={{ valor: 812, meta: 1500, esperado: 600, unidade: 'min' }} /></Cartao>
      </Conteudo>
    </>
  );
}

function Ajustes({ tema, setTema }: { tema: ModoTema; setTema: (t: ModoTema) => void }) {
  const [nome, setNome] = useState('Ana'), [lembrete, setLembrete] = useState(true), [sair, setSair] = useState(false);
  const notificar = useNotificacao();
  const erro = nome.trim() ? undefined : 'Escreva um nome.';
  return (
    <>
      <Cabecalho titulo="Ajustes" />
      <Conteudo style={{ paddingTop: 12, gap: 14 }}>
        <Campo rotulo="Seu nome" valor={nome} aoMudar={setNome} erro={erro} />
        <Texto peso="item">Tema</Texto>
        <Segmentado rotulo="Tema" opcoes={[{ valor: 'sistema', rotulo: 'Sistema' }, { valor: 'claro', rotulo: 'Claro' }, { valor: 'escuro', rotulo: 'Escuro' }]} valor={tema} aoMudar={(v) => setTema(v as ModoTema)} />
        <Interruptor rotulo="Lembrete diário" descricao="Às 19h" ligado={lembrete} aoMudar={setLembrete} />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Botao desativado={!!erro} aoPressionar={() => notificar.mostrar({ texto: 'Ajustes salvos' })}>Salvar</Botao>
          <Botao variante="fantasma" neutro aoPressionar={() => setSair(true)}>Sair da conta</Botao>
        </View>
        <Dialogo aberto={sair} titulo="Sair da conta?" aoFechar={() => setSair(false)} acoes={<><Botao variante="fantasma" neutro aoPressionar={() => setSair(false)}>Cancelar</Botao><Botao aoPressionar={() => setSair(false)}>Sair</Botao></>}>
          <Texto>Seus dados ficam salvos na nuvem.</Texto>
        </Dialogo>
      </Conteudo>
    </>
  );
}
