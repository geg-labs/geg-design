import { useMemo, useState } from 'react';
import { PAPEIS_COR, verificarContraste, type Tema } from '@geg-labs/core';
import * as G from '@geg-labs/react';

const dias = Array.from({ length: 30 }, (_, i) => Math.max(0, Math.round(44 + 16 * Math.sin(i / 3.6) + i * 1.05 + ((i * 37) % 24) - (i % 7 === 6 ? 40 : 0))));
const ant = dias.map((v, i) => Math.max(0, Math.round(v * 0.78 + ((i * 13) % 9) - 4)));
const longo = Array.from({ length: 140 }, (_, i) => ((i * 7919) % 100 < 28 ? 0 : (i * 31) % 95));

function Bloco({ titulo, children, largo }: { titulo: string; children: React.ReactNode; largo?: boolean }) {
  return <section className={'pg-bloco' + (largo ? ' pg-bloco--largo' : '')}><h3>{titulo}</h3><div className="geg-pilha">{children}</div></section>;
}

export function Galeria() {
  const [campo, setCampo] = useState(''), [sw, setSw] = useState(true), [seg, setSeg] = useState('s'), [aba, setAba] = useState('a'), [dlg, setDlg] = useState(false), [cx, setCx] = useState(true), [rd, setRd] = useState('m'), [vol, setVol] = useState(40), [pag, setPag] = useState(3), [chips, setChips] = useState(['Todos']);
  const n = G.useNotificacao();
  return (
    <div className="pg-galeria">
      <Bloco titulo="Botões">
        <div className="geg-linha" style={{ flexWrap: 'wrap' }}><G.Botao icone="download">Primário</G.Botao><G.Botao variante="tonal">Tonal</G.Botao><G.Botao variante="secundario">Secundário</G.Botao><G.Botao variante="contorno">Contorno</G.Botao><G.Botao variante="fantasma">Fantasma</G.Botao></div>
        <div className="geg-linha" style={{ flexWrap: 'wrap' }}><G.Botao tamanho="pequeno">Pequeno</G.Botao><G.Botao tamanho="grande">Grande</G.Botao><G.Botao carregando>Salvando</G.Botao><G.Botao desativado>Desativado</G.Botao><G.Botao variante="destrutivo" icone="trash">Excluir</G.Botao></div>
        <div className="geg-linha"><G.BotaoIcone icone="search" rotulo="Buscar" /><G.BotaoIcone icone="edit" rotulo="Editar" variante="contorno" /><G.BotaoIcone icone="plus" rotulo="Novo" variante="tonal" /><G.Dica texto="Mais opções"><G.BotaoIcone icone="more" rotulo="Mais" /></G.Dica></div>
      </Bloco>
      <Bloco titulo="Campos">
        <G.Campo rotulo="Nome do projeto" valor={campo} aoMudar={setCampo} ajuda="Até 40 caracteres." placeholder="Ex.: Compasso" />
        <G.Campo rotulo="E-mail" valor="ana@" erro="Falta o domínio." icone="user" />
        <G.Selecao rotulo="Instrumento" opcoes={[{ valor: 'p', rotulo: 'Piano' }, { valor: 'v', rotulo: 'Violão' }, { valor: 'c', rotulo: 'Canto' }]} valor="p" />
        <G.Deslizante rotulo="Volume" valor={vol} aoMudar={setVol} formatar={(v) => `${v}%`} />
      </Bloco>
      <Bloco titulo="Seleção">
        <G.Interruptor rotulo="Lembretes diários" descricao="Às 19h" ligado={sw} aoMudar={setSw} />
        <G.Caixa rotulo="Incluir metrônomo" marcado={cx} aoMudar={setCx} /><G.Caixa rotulo="Parcial" indeterminado />
        <G.GrupoRadio rotulo="Nível" horizontal opcoes={[{ valor: 'i', rotulo: 'Iniciante' }, { valor: 'm', rotulo: 'Médio' }, { valor: 'a', rotulo: 'Avançado' }]} valor={rd} aoMudar={setRd} />
        <G.Segmentado rotulo="Período" opcoes={[{ valor: 'd', rotulo: 'Dia' }, { valor: 's', rotulo: 'Semana' }, { valor: 'm', rotulo: 'Mês' }]} valor={seg} aoMudar={setSeg} />
        <div className="geg-chips">{['Todos', 'Técnica', 'Repertório'].map((c) => <G.Chip key={c} rotulo={c} ativo={chips.includes(c)} aoPressionar={() => setChips((x) => x.includes(c) ? x.filter((y) => y !== c) : [...x, c])} />)}<G.Chip rotulo="piano" aoRemover={() => {}} /></div>
      </Bloco>
      <Bloco titulo="Feedback">
        <G.Alerta tom="sucesso" titulo="Sessão salva">12 minutos registrados.</G.Alerta>
        <G.Alerta tom="aviso" titulo="Sem conexão" acao={{ rotulo: 'Tentar', aoPressionar: () => {} }} />
        <G.Alerta tom="erro" titulo="Falha no envio">O arquivo passou de 20 MB.</G.Alerta>
        <G.Alerta tom="info" titulo="Dica" aoFechar={() => {}}>Arraste para reordenar.</G.Alerta>
        <div className="geg-linha" style={{ flexWrap: 'wrap' }}><G.Botao variante="contorno" aoPressionar={() => setDlg(true)}>Abrir diálogo</G.Botao><G.Botao variante="contorno" aoPressionar={() => n.mostrar({ texto: 'Peça arquivada', acao: { rotulo: 'Desfazer', aoPressionar: () => {} } })}>Notificação</G.Botao>
          <G.Menu gatilho={<G.Botao variante="contorno" iconeFim="chevd">Menu</G.Botao>} itens={[{ rotulo: 'Editar', icone: 'edit', aoPressionar: () => {} }, { rotulo: 'Duplicar', icone: 'copy', aoPressionar: () => {} }, 'separador', { rotulo: 'Excluir', icone: 'trash', perigo: true, aoPressionar: () => {} }]} /></div>
        <G.Dialogo aberto={dlg} titulo="Excluir a peça?" aoFechar={() => setDlg(false)} acoes={<><G.Botao variante="fantasma" neutro aoPressionar={() => setDlg(false)}>Cancelar</G.Botao><G.Botao variante="destrutivo" aoPressionar={() => setDlg(false)}>Excluir</G.Botao></>}>As gravações também serão apagadas.</G.Dialogo>
      </Bloco>
      <Bloco titulo="Navegação">
        <G.Abas rotulo="Seções" abas={[{ valor: 'a', rotulo: 'Resumo' }, { valor: 'b', rotulo: 'Sessões' }, { valor: 'c', rotulo: 'Peças' }]} valor={aba} aoMudar={setAba} />
        <G.Trilha itens={[{ rotulo: 'Início', href: '#' }, { rotulo: 'Peças', href: '#' }, { rotulo: 'Clair de lune' }]} />
        <G.Paginacao pagina={pag} total={12} aoMudar={setPag} />
        <G.NavegacaoInferior itens={[{ valor: 'i', rotulo: 'Início', icone: 'home' }, { valor: 'p', rotulo: 'Praticar', icone: 'music' }, { valor: 'h', rotulo: 'Histórico', icone: 'chart' }, { valor: 'a', rotulo: 'Ajustes', icone: 'gear' }]} valor="p" />
      </Bloco>
      <Bloco titulo="Progresso e a cobrinha">
        <G.Progresso valor={0.62} rotulo="Envio" /><G.Progresso rotulo="Carregando" />
        <G.ProgressoOnda valor={0.42} rotulo="Baixando" /><G.ProgressoOnda rotulo="Processando" /><G.ProgressoOnda valor={0.95} rotulo="Quase" />
        <div className="geg-linha"><G.Anel valor={0.72} mostrarValor tamanho={56} /><G.Anel valor={0.45} ondulado tamanho={56} /><G.Anel ondulado tamanho={40} rotulo="Sincronizando" /><G.Girador /></div>
        <G.Passos passos={['Conta', 'Instrumento', 'Meta', 'Pronto']} atual={2} />
        <G.Esqueleto altura={12} largura="70%" /><G.Esqueleto altura={12} largura="40%" />
      </Bloco>
      <Bloco titulo="Conteúdo">
        <G.Grupo><G.Item inicio={<G.IconeApp tamanho={38} />} titulo="Compasso" meta="Prática musical · 2,1 MB" fim={<G.Etiqueta tom="sucesso" ponto>Atualizado</G.Etiqueta>} aoPressionar={() => {}} /><G.Item inicio={<G.Avatar nome="Ana Souza" />} titulo="Ana Souza" meta="Professora" fim={<G.Icone nome="chev" />} aoPressionar={() => {}} /></G.Grupo>
        <G.Cartao tom="destaque"><span className="geg-sobrelinha">Meta da semana</span><h3>5 de 7 dias</h3></G.Cartao>
        <G.Cartao tom="descoberta"><b>Novo: afinador</b><p style={{ margin: '4px 0 0', color: 'var(--geg-texto-2)' }}>Experimente na aba Praticar.</p></G.Cartao>
        <div className="geg-linha" style={{ flexWrap: 'wrap' }}>{(['neutro', 'primaria', 'sucesso', 'aviso', 'erro', 'info'] as const).map((t) => <G.Etiqueta key={t} tom={t}>{t}</G.Etiqueta>)}</div>
        <G.Vazio titulo="Nenhuma sessão ainda" texto="Comece com 5 minutos de escalas." acoes={<G.Botao icone="play">Praticar agora</G.Botao>} />
      </Bloco>
      <Bloco titulo="Tabela" largo>
        <TabelaDemo />
      </Bloco>
    </div>
  );
}

function TabelaDemo() {
  const linhas = [{ id: 'S-1042', peca: 'Clair de lune', min: 42, data: '12/12' }, { id: 'S-1041', peca: 'Gymnopédie n.º 1', min: 18, data: '11/12' }, { id: 'S-1040', peca: 'Escalas maiores', min: 25, data: '10/12' }, { id: 'S-1039', peca: 'Asa branca', min: 31, data: '09/12' }];
  const [ordem, setOrdem] = useState<G.Ordem>({ chave: 'min', direcao: 'desc' }); const [sel, setSel] = useState(new Set<string>(['S-1041']));
  const ord = [...linhas].sort((a, b) => { const x = a[ordem.chave as 'min'], y = b[ordem.chave as 'min']; return (x > y ? 1 : x < y ? -1 : 0) * (ordem.direcao === 'asc' ? 1 : -1); });
  return <G.Tabela rotulo="Sessões" colunas={[{ chave: 'id', titulo: 'Sessão' }, { chave: 'peca', titulo: 'Peça', ordenavel: true }, { chave: 'min', titulo: 'Minutos', numerica: true, ordenavel: true }, { chave: 'data', titulo: 'Data', ordenavel: true }]} linhas={ord} chave={(l) => l.id} ordem={ordem} aoOrdenar={setOrdem} selecionadas={sel} aoSelecionar={setSel} />;
}

export function TelaApp({ nome }: { nome: string }) {
  const [nav, setNav] = useState('i'), [f, setF] = useState('Tudo');
  return (
    <G.Estrutura nome={nome} marca={<G.IconeApp />} alturaMinima={640} nav={{ itens: [{ valor: 'i', rotulo: 'Início', icone: 'home' }, { valor: 'p', rotulo: 'Praticar', icone: 'music' }, { valor: 'h', rotulo: 'Histórico', icone: 'chart' }, { valor: 'a', rotulo: 'Ajustes', icone: 'gear' }], valor: nav, aoMudar: setNav }}>
      <G.Cabecalho titulo={nome} subtitulo="Sexta, 12 de dezembro" acoes={<><G.BotaoIcone icone="search" rotulo="Buscar" /><G.BotaoIcone icone="bell" rotulo="Avisos" /></>}>
        <div className="geg-chips">{['Tudo', 'Técnica', 'Repertório', 'Teoria'].map((c) => <G.Chip key={c} rotulo={c} ativo={f === c} aoPressionar={() => setF(c)} />)}</div>
      </G.Cabecalho>
      <G.Conteudo>
        <G.TituloSecao titulo="Hoje" acao={{ rotulo: 'Ver tudo', aoPressionar: () => {} }} />
        <div className="geg-kpis"><G.Kpi rotulo="Minutos" valor="54" delta="12%" tendencia="sobe" serie={dias.slice(-8)} /><G.Kpi rotulo="Sequência" valor="9 dias" /><G.Kpi rotulo="Peças" valor="5" delta="1" tendencia="desce" /></div>
        <G.TituloSecao titulo="Continuar" />
        <G.Grupo>
          <G.Item inicio={<G.IconeApp glifo="music" tamanho={38} />} titulo="Clair de lune" meta="Compassos 1–16 · 42 min" fim={<G.Etiqueta tom="primaria">Em curso</G.Etiqueta>} aoPressionar={() => {}} />
          <G.Item inicio={<G.IconeApp glifo="timer" forma="plano" tamanho={38} />} titulo="Escalas maiores" meta="Metrônomo 92" fim={<G.Icone nome="chev" />} aoPressionar={() => {}} />
          <G.Item inicio={<G.IconeApp glifo="box" tamanho={38} />} titulo="Partitura nova" meta={<span style={{ width: '100%' }}><G.ProgressoOnda valor={0.58} rotulo="Baixando partitura" /></span>} />
        </G.Grupo>
        <G.TituloSecao titulo="Dezembro" />
        <G.Cartao><G.CalendarioMes dados={{ ano: 2026, mes: 11, valores: dias, hoje: 11, unidade: 'min' }} compacto /></G.Cartao>
      </G.Conteudo>
    </G.Estrutura>
  );
}

export function Dados() {
  return (
    <div className="pg-galeria">
      <Bloco titulo="Linha: atual × anterior" largo><G.GraficoLinha titulo="Minutos por dia" dados={{ series: [{ nome: 'Dezembro', valores: dias }, { nome: 'Novembro', valores: ant }], rotulosX: dias.map((_, i) => (i ? String(i + 1) : '1 dez')), unidade: 'min' }} /></Bloco>
      <Bloco titulo="Barras"><G.GraficoBarras dados={{ valores: [62, 48, 75, 30, 88, 95, 54], rotulos: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Hoje'], unidade: 'min' }} /></Bloco>
      <Bloco titulo="Rosca"><G.GraficoRosca dados={{ fatias: [['Técnica', 38], ['Repertório', 31], ['Teoria', 18], ['Leitura', 13]], centro: { valor: '38,5', rotulo: 'horas' } }} /></Bloco>
      <Bloco titulo="Ranking"><G.GraficoRanking dados={{ itens: [['Clair de lune', 312], ['Gymnopédie n.º 1', 248], ['Prelúdio em dó', 190], ['Asa branca', 122], ['Escalas maiores', 96]], unidade: 'min' }} /></Bloco>
      <Bloco titulo="Meta do mês"><G.GraficoMeta dados={{ valor: 812, meta: 1500, esperado: 600, unidade: 'min' }} /></Bloco>
      <Bloco titulo="Calendário do mês"><G.CalendarioMes dados={{ ano: 2026, mes: 11, valores: dias, hoje: 11, unidade: 'min' }} /></Bloco>
      <Bloco titulo="Histórico"><G.CalendarioLongo dados={{ fim: new Date(2026, 11, 12), valores: longo, unidade: 'min' }} /></Bloco>
    </div>
  );
}

export function Cores({ tema }: { tema: Tema }) {
  const falhas = useMemo(() => verificarContraste(tema.cores), [tema]);
  return (
    <div className="pg-cores">
      {falhas.length > 0 ? <G.Alerta tom="aviso" titulo={`${falhas.length} par(es) abaixo do contraste mínimo`}>{falhas.map((f) => `${f.texto} sobre ${f.fundo}: ${f.razao.toFixed(2)} (mín. ${f.minimo})`).join(' · ')}</G.Alerta>
        : <G.Alerta tom="sucesso" titulo="Contraste: todos os pares passam">Texto 4,5:1 e controles 3:1, no tema {tema.modo}.</G.Alerta>}
      {Object.entries(PAPEIS_COR).map(([grupo, papeis]) => (
        <section key={grupo}><h3>{grupo}</h3><div className="pg-amostras">{(papeis as readonly string[]).map((p) => <div key={p} className="pg-amostra"><i style={{ background: tema.cores[p as keyof typeof tema.cores] }} /><b>{p}</b><code>{tema.cores[p as keyof typeof tema.cores]}</code></div>)}</div></section>
      ))}
    </div>
  );
}

/* ---------- Composições alternativas: demonstram o vocabulário, não são modelos de layout. ---------- */

/** Foco: uma tarefa só. Sem cabeçalho de marca, sem navegação, sem cartões. */
export function TelaFoco() {
  const [bpm, setBpm] = useState(92), [tocando, setTocando] = useState(true);
  return (
    <div className="pg-c-foco">
      <div className="geg-linha pg-c-foco__topo"><G.BotaoIcone icone="x" rotulo="Sair da sessão" /><span>Sessão de estudo</span><G.BotaoIcone icone="more" rotulo="Opções" /></div>
      <div className="pg-c-foco__centro">
        <span className="pg-c-sobre">Clair de lune · compassos 1–16</span>
        <b className="pg-c-foco__tempo" aria-label="12 minutos e 40 segundos">12:40</b>
        <G.ProgressoOnda valor={0.63} rotulo="Tempo da sessão" />
        <p className="pg-c-foco__dica">Mão esquerda sozinha até o compasso 8. Depois, juntas a 70 bpm.</p>
      </div>
      <G.Deslizante rotulo="Andamento" valor={bpm} aoMudar={setBpm} min={40} max={160} formatar={(v) => `${v} bpm`} />
      <div className="pg-c-foco__acoes"><G.Botao tamanho="grande" largo icone={tocando ? undefined : 'play'} aoPressionar={() => setTocando(!tocando)}>{tocando ? 'Pausar' : 'Continuar'}</G.Botao><G.Botao variante="fantasma" largo>Terminar e anotar</G.Botao></div>
    </div>
  );
}

const PECAS = [
  { t: 'Clair de lune', c: 'Debussy', m: 312, e: 'Em curso' }, { t: 'Gymnopédie n.º 1', c: 'Satie', m: 248, e: 'Revisar' },
  { t: 'Prelúdio em dó maior', c: 'Bach', m: 190, e: '' }, { t: 'Asa branca', c: 'Luiz Gonzaga', m: 122, e: '' }, { t: 'Noturno op. 9 n.º 2', c: 'Chopin', m: 0, e: 'Nova' },
];
/** Biblioteca: lista editorial com tipografia grande e divisórias. Sem cartões, sem gráfico de painel. */
export function TelaBiblioteca() {
  const [f, setF] = useState('todas'), [q, setQ] = useState('');
  const lista = PECAS.filter((p) => (f === 'todas' || (f === 'curso' ? p.e : !p.m)) && p.t.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="pg-c-biblioteca">
      <header><span className="pg-c-sobre">Repertório</span><h1>Peças</h1><p>{PECAS.length} peças · 14 horas de estudo</p></header>
      <G.Campo rotulo="Buscar peça" rotuloOculto icone="search" valor={q} aoMudar={setQ} placeholder="Buscar peça ou compositor" />
      <G.Segmentado rotulo="Filtro" opcoes={[{ valor: 'todas', rotulo: 'Todas' }, { valor: 'curso', rotulo: 'Em estudo' }, { valor: 'novas', rotulo: 'Novas' }]} valor={f} aoMudar={setF} />
      <ol className="pg-c-biblioteca__lista">
        {lista.map((p, i) => (
          <li key={p.t}><button type="button">
            <span className="pg-c-biblioteca__n">{String(i + 1).padStart(2, '0')}</span>
            <span className="pg-c-biblioteca__txt"><b>{p.t}</b><span>{p.c}{p.m ? ` · ${Math.round(p.m / 60)} h` : ''}</span></span>
            {p.e && <G.Etiqueta tom={p.e === 'Nova' ? 'info' : p.e === 'Revisar' ? 'aviso' : 'primaria'}>{p.e}</G.Etiqueta>}
          </button></li>
        ))}
      </ol>
      {!lista.length && <G.Vazio titulo="Nenhuma peça" texto="Tente outro nome." />}
    </div>
  );
}

/** Diário: leitura. O texto conduz; números e um gráfico pequeno entram no fluxo. */
export function TelaDiario() {
  return (
    <article className="pg-c-diario">
      <span className="pg-c-sobre">Sexta, 12 de dezembro</span>
      <h1>A mão esquerda finalmente acompanhou</h1>
      <p>Foram <b className="pg-c-num">54 minutos</b> hoje, 12% a mais que a média da semana. O trecho do compasso 9 ainda trava acima de 80 bpm.</p>
      <figure><G.GraficoLinha titulo="Minutos por dia em dezembro" dados={{ series: [{ nome: 'Dezembro', valores: dias.slice(0, 12) }], rotulosX: dias.slice(0, 12).map((_, i) => String(i + 1)), unidade: 'min' }} compacto /></figure>
      <blockquote>“Respirar antes da mudança de acorde resolve metade do problema.”</blockquote>
      <p>Amanhã: escalas em mi bemol, depois Clair de lune do início, devagar.</p>
      <G.Grupo plano rotulo="Sessões de hoje">
        <G.Item titulo="Escalas maiores" meta="18 min · metrônomo 92" fim={<G.Icone nome="chev" />} aoPressionar={() => {}} />
        <G.Item titulo="Clair de lune" meta="36 min · compassos 1–16" fim={<G.Icone nome="chev" />} aoPressionar={() => {}} />
      </G.Grupo>
    </article>
  );
}
