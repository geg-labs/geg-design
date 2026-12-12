import { useState } from 'react';
import perfil from '../geg.perfil.json';
import {
  GegProvider, NotificacoesProvider, useNotificacao, Estrutura, Cabecalho, Conteudo, TituloSecao, Grupo, Item, Cartao, Kpi,
  IconeApp, Icone, Etiqueta, Chip, Botao, BotaoIcone, ProgressoOnda, CalendarioMes, GraficoLinha, GraficoBarras, GraficoMeta,
  Tabela, Campo, Selecao, Interruptor, Segmentado, Dialogo, Alerta, Vazio, type Ordem, type Perfil,
} from '@geg-labs/react';
import { minutos, anterior, sessoes } from './dados';
import { Metronomo } from './Metronomo';

type Tela = 'inicio' | 'historico' | 'ajustes';

export function App() {
  const [tema, setTema] = useState<'sistema' | 'claro' | 'escuro'>('sistema');
  return (
    // 2) Um GegProvider na raiz com o perfil exportado do playground.
    <GegProvider perfil={perfil as Perfil} tema={tema}>
      <NotificacoesProvider>
        <Casca tema={tema} setTema={setTema} />
      </NotificacoesProvider>
    </GegProvider>
  );
}

function Casca({ tema, setTema }: { tema: string; setTema: (t: 'sistema' | 'claro' | 'escuro') => void }) {
  const [tela, setTela] = useState<Tela>('inicio');
  return (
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
      {tela === 'inicio' && <Inicio />}
      {tela === 'historico' && <Historico />}
      {tela === 'ajustes' && <Ajustes tema={tema} setTema={setTema} />}
    </Estrutura>
  );
}

function Inicio() {
  const [filtro, setFiltro] = useState('Tudo');
  return (
    <>
      <Cabecalho titulo="Compasso" subtitulo="Sábado, 12 de dezembro" acoes={<BotaoIcone icone="bell" rotulo="Avisos" />}>
        <div className="geg-chips">{['Tudo', 'Técnica', 'Repertório'].map((c) => <Chip key={c} rotulo={c} ativo={filtro === c} aoPressionar={() => setFiltro(c)} />)}</div>
      </Cabecalho>
      <Conteudo>
        <TituloSecao titulo="Hoje" />
        <div className="geg-kpis">
          <Kpi rotulo="Minutos" valor="54" delta="12%" tendencia="sobe" serie={minutos.slice(-8)} />
          <Kpi rotulo="Sequência" valor="9 dias" />
          <Kpi rotulo="Peças" valor="5" />
        </div>
        <div className="ex-grade">
          <div>
            <TituloSecao titulo="Continuar" />
            <Grupo>
              <Item inicio={<IconeApp glifo="music" tamanho={38} />} titulo="Clair de lune" meta="Compassos 1–16 · 42 min" fim={<Etiqueta tom="primaria">Em curso</Etiqueta>} aoPressionar={() => {}} />
              <Item inicio={<IconeApp glifo="timer" forma="plano" tamanho={38} />} titulo="Escalas maiores" meta="Metrônomo 92" fim={<Icone nome="chev" />} aoPressionar={() => {}} />
              <Item inicio={<IconeApp glifo="box" tamanho={38} />} titulo="Partitura nova" meta={<ProgressoOnda valor={0.58} rotulo="Baixando partitura" />} />
            </Grupo>
          </div>
          <div>
            <TituloSecao titulo="Metrônomo" />
            <Metronomo />
          </div>
        </div>
        <TituloSecao titulo="Dezembro" />
        <Cartao><CalendarioMes dados={{ ano: 2026, mes: 11, valores: minutos.slice(0, 12), hoje: 11, unidade: 'min' }} /></Cartao>
      </Conteudo>
    </>
  );
}

function Historico() {
  const [ordem, setOrdem] = useState<Ordem>({ chave: 'data', direcao: 'desc' });
  const linhas = [...sessoes].sort((a, b) => {
    const k = ordem.chave as 'min' | 'data' | 'peca';
    return (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * (ordem.direcao === 'asc' ? 1 : -1);
  });
  return (
    <>
      <Cabecalho titulo="Histórico" subtitulo="Últimos 30 dias" />
      <Conteudo>
        <Cartao><GraficoLinha titulo="Minutos por dia" dados={{ series: [{ nome: 'Dezembro', valores: minutos }, { nome: 'Novembro', valores: anterior }], rotulosX: minutos.map((_, i) => String(i + 1)), unidade: 'min' }} /></Cartao>
        <div className="ex-grade">
          <Cartao><GraficoBarras titulo="Esta semana" dados={{ valores: [62, 48, 75, 30, 88, 95, 54], rotulos: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Hoje'], unidade: 'min' }} /></Cartao>
          <Cartao><GraficoMeta titulo="Meta do mês" dados={{ valor: 812, meta: 1500, esperado: 600, unidade: 'min' }} /></Cartao>
        </div>
        <TituloSecao titulo="Sessões" />
        <Tabela
          rotulo="Sessões"
          colunas={[{ chave: 'peca', titulo: 'Peça', ordenavel: true }, { chave: 'min', titulo: 'Minutos', numerica: true, ordenavel: true }, { chave: 'data', titulo: 'Data', ordenavel: true }]}
          linhas={linhas}
          chave={(l) => l.id}
          ordem={ordem}
          aoOrdenar={setOrdem}
        />
      </Conteudo>
    </>
  );
}

function Ajustes({ tema, setTema }: { tema: string; setTema: (t: 'sistema' | 'claro' | 'escuro') => void }) {
  const [nome, setNome] = useState('Ana'), [instr, setInstr] = useState('p'), [lembrete, setLembrete] = useState(true), [sair, setSair] = useState(false);
  const notificar = useNotificacao();
  const erroNome = nome.trim() ? undefined : 'Escreva um nome.';
  return (
    <>
      <Cabecalho titulo="Ajustes" />
      <Conteudo>
        <form className="ex-form" onSubmit={(e) => { e.preventDefault(); if (!erroNome) notificar.mostrar({ texto: 'Ajustes salvos' }); }}>
          <Campo rotulo="Seu nome" valor={nome} aoMudar={setNome} erro={erroNome} />
          <Selecao rotulo="Instrumento" opcoes={[{ valor: 'p', rotulo: 'Piano' }, { valor: 'v', rotulo: 'Violão' }, { valor: 'c', rotulo: 'Canto' }]} valor={instr} aoMudar={setInstr} />
          <Segmentado rotulo="Tema" opcoes={[{ valor: 'sistema', rotulo: 'Sistema' }, { valor: 'claro', rotulo: 'Claro' }, { valor: 'escuro', rotulo: 'Escuro' }]} valor={tema} aoMudar={(v) => setTema(v as 'sistema')} />
          <Interruptor rotulo="Lembrete diário" descricao="Às 19h" ligado={lembrete} aoMudar={setLembrete} />
          {!lembrete && <Alerta tom="info" titulo="Sem lembretes">Você pode religar quando quiser.</Alerta>}
          <div className="geg-linha"><Botao type="submit">Salvar</Botao><Botao variante="fantasma" neutro aoPressionar={() => setSair(true)}>Sair da conta</Botao></div>
        </form>
        <TituloSecao titulo="Dispositivos" />
        <Vazio titulo="Nenhum dispositivo" texto="Conecte um teclado MIDI para registrar sessões." />
        <Dialogo aberto={sair} titulo="Sair da conta?" aoFechar={() => setSair(false)} acoes={<><Botao variante="fantasma" neutro aoPressionar={() => setSair(false)}>Cancelar</Botao><Botao aoPressionar={() => setSair(false)}>Sair</Botao></>}>
          Seus dados ficam salvos na nuvem.
        </Dialogo>
      </Conteudo>
    </>
  );
}
