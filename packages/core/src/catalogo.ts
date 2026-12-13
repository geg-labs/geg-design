/**
 * Catálogo dos componentes: fonte única para docs/catalogo.md, o playground e os testes
 * das duas plataformas (cada pacote verifica que exporta tudo o que aqui diz suportar).
 */
export type CategoriaComponente = 'acao' | 'entrada' | 'selecao' | 'feedback' | 'navegacao' | 'estrutura' | 'conteudo' | 'progresso' | 'dados' | 'identidade';
export interface MetaComponente {
  nome: string;
  categoria: CategoriaComponente;
  estabilidade: 'estavel' | 'experimental';
  /** O que é, em uma frase. */
  descricao: string;
  /** Quando usar. */
  quando: string;
  /** Quando não usar / o que usar no lugar. */
  evite?: string;
  /** Props comuns às duas plataformas (nome → tipo e efeito). */
  props: Record<string, string>;
  /** Comportamento de acessibilidade garantido. */
  a11y: string;
  plataformas: ('web' | 'native')[];
}
const A: ('web' | 'native')[] = ['web', 'native'];
const W: ('web' | 'native')[] = ['web'];
const m = (nome: string, categoria: CategoriaComponente, descricao: string, quando: string, props: Record<string, string>, a11y: string, extra: Partial<MetaComponente> = {}): MetaComponente =>
  ({ nome, categoria, estabilidade: 'estavel', descricao, quando, props, a11y, plataformas: A, ...extra });

export const CATALOGO: MetaComponente[] = [
  m('GegProvider', 'estrutura', 'Aplica o perfil do produto (cores, forma, tipografia, movimento) a tudo dentro.', 'Uma vez na raiz do app. Aninhe para forçar outro tema numa área.',
    { perfil: 'Perfil — JSON do playground', tema: "'sistema' | 'claro' | 'escuro'", reduzido: 'boolean — força movimento reduzido' }, 'Segue prefers-color-scheme e prefers-reduced-motion (web) / Appearance e AccessibilityInfo (native).'),
  m('Botao', 'acao', 'Ação disparada por toque ou clique.', 'Uma ação primária por tela; demais em tonal/secundario/contorno/fantasma.',
    { variante: "'primario' | 'tonal' | 'secundario' | 'contorno' | 'fantasma' | 'destrutivo'", tamanho: "'pequeno' | 'medio' | 'grande'", icone: 'NomeIcone à esquerda', iconeFim: 'NomeIcone à direita', carregando: 'boolean — mostra girador e bloqueia', largo: 'boolean — 100% da largura', desativado: 'boolean', aoPressionar: '() => void' },
    'Rótulo visível é o nome acessível; carregando define aria-busy; altura mínima = alvo de toque da densidade.', { evite: 'Dois primários lado a lado. Botão só com ícone: use BotaoIcone.' }),
  m('BotaoIcone', 'acao', 'Botão só com ícone.', 'Ações recorrentes em barras e cabeçalhos (buscar, mais, fechar).',
    { icone: 'NomeIcone', rotulo: 'string — obrigatório, vira aria-label', variante: "'padrao' | 'contorno' | 'tonal'", aoPressionar: '() => void' }, 'rotulo obrigatório; alvo de toque ≥ 44 px.'),
  m('Campo', 'entrada', 'Campo de texto com rótulo, ajuda e erro.', 'Entrada de texto livre, número, e-mail, senha; multilinha com `linhas`.',
    { rotulo: 'string', valor: 'string', aoMudar: '(v: string) => void', ajuda: 'string', erro: 'string — substitui a ajuda e marca inválido', icone: 'NomeIcone', fim: 'ReactNode à direita', linhas: 'number — multilinha', desativado: 'boolean' },
    'Rótulo ligado ao campo; erro via aria-invalid + aria-describedby.', { evite: 'Placeholder como rótulo.' }),
  m('Selecao', 'entrada', 'Escolha de uma opção numa lista.', 'Mais de 5 opções ou pouco espaço. Até 4 opções: Segmentado ou Radio.',
    { rotulo: 'string', opcoes: '{ valor: string; rotulo: string }[]', valor: 'string', aoMudar: '(v: string) => void', ajuda: 'string', erro: 'string' }, 'Web usa <select> nativo; native abre lista modal com foco.'),
  m('Deslizante', 'entrada', 'Valor numérico contínuo num intervalo.', 'Ajustes aproximados (volume, intensidade). Valor exato: Campo.',
    { rotulo: 'string', valor: 'number', min: 'number', max: 'number', passo: 'number', aoMudar: '(v: number) => void' }, 'role slider com setas do teclado (web) / accessibilityActions increment/decrement (native).'),
  m('Caixa', 'selecao', 'Caixa de marcação.', 'Marcar itens independentes; aceitar termos.',
    { rotulo: 'string', marcado: 'boolean', indeterminado: 'boolean', aoMudar: '(v: boolean) => void', desativado: 'boolean' }, 'Checkbox nativo (web) / role checkbox (native).'),
  m('Radio', 'selecao', 'Grupo de opções exclusivas (GrupoRadio + Radio).', 'Escolha única com 2–6 opções que precisam ficar visíveis.',
    { rotulo: 'string (GrupoRadio: legenda)', valor: 'string', aoMudar: '(v: string) => void', opcoes: '{ valor; rotulo }[] (GrupoRadio)' }, 'radiogroup com setas.'),
  m('Interruptor', 'selecao', 'Liga/desliga com efeito imediato.', 'Preferências que aplicam na hora. Para formulários com "salvar": Caixa.',
    { rotulo: 'string', ligado: 'boolean', aoMudar: '(v: boolean) => void', desativado: 'boolean' }, 'role switch + aria-checked.'),
  m('Segmentado', 'selecao', 'Alternar entre 2–4 visões ou modos.', 'Filtros de visão (Dia/Semana/Mês). Navegação entre áreas: Abas.',
    { opcoes: '{ valor; rotulo }[]', valor: 'string', aoMudar: '(v: string) => void', rotulo: 'string — nome do grupo' }, 'radiogroup com setas.'),
  m('Chip', 'selecao', 'Filtro alternável ou entrada removível.', 'Filtros rápidos em linha; tags digitadas (aoRemover).',
    { rotulo: 'string', ativo: 'boolean', aoPressionar: '() => void', aoRemover: '() => void — vira chip de entrada', contagem: 'number', icone: 'NomeIcone' }, 'aria-pressed; botão de remover com rótulo.'),
  m('Etiqueta', 'conteudo', 'Rótulo de estado curto, não interativo.', 'Status (Ativo, Pendente, Falhou).',
    { tom: "'neutro' | 'primaria' | 'sucesso' | 'aviso' | 'erro' | 'info'", ponto: 'boolean', children: 'texto' }, 'Cor nunca sozinha: o texto diz o estado.'),
  m('Avatar', 'conteudo', 'Iniciais ou foto de pessoa.', 'Listas de pessoas, conta.', { nome: 'string — gera iniciais e rótulo', foto: 'string (url)', tamanho: 'number' }, 'Nome como rótulo.'),
  m('Alerta', 'feedback', 'Mensagem em linha de sucesso, aviso, erro ou informação.', 'Estado que persiste até ser resolvido. Confirmação passageira: Notificacao.',
    { tom: "'sucesso' | 'aviso' | 'erro' | 'info'", titulo: 'string', children: 'detalhe', acao: '{ rotulo; aoPressionar }', aoFechar: '() => void' }, 'role alert para erro, status para os demais.'),
  m('NotificacoesProvider', 'feedback', 'Toast: confirmação breve com ação opcional (desfazer). Envolva o app e chame useNotificacao().mostrar({ texto, acao }).', 'Depois de uma ação concluída.',
    { texto: 'string', acao: '{ rotulo; aoPressionar }', duracao: 'ms (padrão 4000)' }, 'role status, aria-live polite; não some enquanto focada.'),
  m('Dialogo', 'feedback', 'Diálogo modal de decisão.', 'Confirmar ação destrutiva ou pedir decisão que bloqueia.',
    { aberto: 'boolean', titulo: 'string', children: 'corpo', acoes: 'ReactNode (botões)', aoFechar: '() => void' }, 'aria-modal, foco preso e devolvido, Esc fecha.', { evite: 'Formulários longos: use uma tela.' }),
  m('Menu', 'feedback', 'Lista de ações ancorada a um gatilho.', 'Ações secundárias de um item (editar, duplicar, excluir).',
    { gatilho: 'ReactElement (botão)', itens: '{ rotulo; icone?; perigo?; aoPressionar }[] | "separador"' }, 'role menu, setas, Esc fecha e devolve foco.'),
  m('Dica', 'feedback', 'Tooltip: rótulo curto ao passar ou focar.', 'Explicar BotaoIcone ou abreviação.', { texto: 'string', children: 'gatilho' }, 'aria-describedby; aparece também no foco.', { plataformas: W }),
  m('Abas', 'navegacao', 'Troca entre seções irmãs da mesma tela.', 'Até ~5 seções. Mais: Selecao ou Lateral.',
    { abas: '{ valor; rotulo }[]', valor: 'string', aoMudar: '(v: string) => void' }, 'tablist com setas, aria-selected.'),
  m('Trilha', 'navegacao', 'Breadcrumb.', 'Hierarquia com 3+ níveis no desktop.', { itens: '{ rotulo; href? }[]' }, 'nav + aria-current no último.', { plataformas: W }),
  m('Paginacao', 'navegacao', 'Paginação numérica.', 'Tabelas e listas longas no desktop.', { pagina: 'number', total: 'number (páginas)', aoMudar: '(p: number) => void' }, 'nav com aria-current=page e rótulos "Página n".'),
  m('NavegacaoInferior', 'navegacao', 'Barra de destinos no celular (3–5).', 'Navegação principal em telas compactas; Estrutura troca por Lateral em telas largas.',
    { itens: '{ valor; rotulo; icone }[]', valor: 'string', aoMudar: '(v: string) => void' }, 'aria-current=page.'),
  m('Lateral', 'navegacao', 'Trilho (tablet) ou barra lateral (desktop).', 'Navegação principal em telas médias e largas.',
    { itens: '{ valor; rotulo; icone }[]', valor: 'string', aoMudar: '(v: string) => void', marca: 'ReactNode', nome: 'string' }, 'nav + aria-current.'),
  m('Estrutura', 'estrutura', 'Esqueleto responsivo: navegação inferior < 600, trilho 600–1023, lateral ≥ 1024.', 'Apps com navegação entre seções principais. Opcional: sites, fluxos de tarefa única e telas imersivas podem dispensar.',
    { nav: '{ itens; valor; aoMudar }', marca: 'ReactNode', nome: 'string', children: 'conteúdo' }, 'Landmarks nav/main.'),
  m('Cabecalho', 'estrutura', 'Topo da tela com título, ações e a cobrinha.', 'Quando a tela pede um topo de marca. Opcional: telas de foco, leitura ou mídia podem não ter cabeçalho, ou ter um título simples.',
    { titulo: 'string', subtitulo: 'string', inicio: 'ReactNode (voltar/ícone)', acoes: 'ReactNode', children: 'extra (chips, resumo)', cobrinha: 'PosicaoCobrinha — padrão do perfil' }, 'h1 com o título; cobrinha é decorativa (aria-hidden).', { evite: 'Repetir o mesmo cabeçalho com gradiente e chips em todas as telas só porque o exemplo tem.' }),
  m('Conteudo', 'estrutura', 'Área com margens do perfil e largura máxima.', 'Envolve o corpo da tela.', { children: 'conteúdo' }, '—'),
  m('TituloSecao', 'estrutura', 'Título de seção com ação opcional.', 'Separar grupos numa tela.', { titulo: 'string', acao: '{ rotulo; aoPressionar }' }, 'h2.'),
  m('Grupo', 'estrutura', 'Lista de itens com divisórias (cartão, híbrido ou lista, pelo perfil).', 'Listas de configurações, apps, arquivos, conteúdo. Sem cartão num ponto específico: `plano`.', { children: 'Item[]', plano: 'boolean — só divisórias, sem superfície de cartão (independe do perfil)' }, 'ul/li.'),
  m('Item', 'conteudo', 'Linha de lista: início, título, meta e fim.', 'Dentro de Grupo.', { titulo: 'string', meta: 'ReactNode', inicio: 'ReactNode', fim: 'ReactNode', aoPressionar: '() => void — vira botão', href: 'string — vira link (web)' }, 'Vira button/link quando interativo.'),
  m('Cartao', 'estrutura', 'Superfície agrupando conteúdo relacionado.', 'Bloco independente. Destaque: tom "destaque"; sugestão: "descoberta".',
    { tom: "'padrao' | 'destaque' | 'descoberta'", aoPressionar: '() => void', children: 'conteúdo' }, 'Interativo vira button com foco visível.',
    { evite: 'Pôr tudo em cartões por hábito ou montar grades de cards. Espaço, tipografia e divisórias costumam agrupar melhor; cartão é para um bloco que precisa se destacar ou ser tocado inteiro.' }),
  m('Kpi', 'dados', 'Número-chave com rótulo e variação.', 'Um número que importa. Painel é só um dos usos: cabe numa frase, numa lista ou sozinho.', { rotulo: 'string', valor: 'string', delta: 'string', tendencia: "'sobe' | 'desce' | 'neutra'", serie: 'number[] — minigráfico', plano: 'boolean — sem cartão, só um fio à esquerda' }, 'Variação descrita em texto, não só cor.'),
  m('Vazio', 'conteudo', 'Estado vazio com a cobrinha, texto e ação.', 'Lista sem itens, busca sem resultado.', { titulo: 'string', texto: 'string', acoes: 'ReactNode' }, 'Título como h3.'),
  m('Progresso', 'progresso', 'Barra de progresso determinada ou indeterminada.', 'Tarefas com duração conhecida.', { valor: 'number 0–1 (omitido = indeterminado)', rotulo: 'string' }, 'role progressbar com aria-valuenow.'),
  m('ProgressoOnda', 'progresso', 'Progresso com a onda da identidade (assenta ao concluir).', 'Download, envio, processamento: o momento de marca.', { valor: 'number 0–1 (omitido = indeterminado)', rotulo: 'string', assenta: 'boolean (padrão true)' }, 'role progressbar; sem onda com movimento reduzido.'),
  m('Anel', 'progresso', 'Progresso circular, opcionalmente ondulado.', 'Metas, porcentagens compactas.', { valor: 'number 0–1', tamanho: 'number', ondulado: 'boolean', rotulo: 'string', mostrarValor: 'boolean' }, 'role progressbar.'),
  m('Girador', 'progresso', 'Spinner pequeno.', 'Espera curta e local (dentro de botão).', { rotulo: 'string' }, 'role status com rótulo.'),
  m('Passos', 'progresso', 'Etapas de um fluxo.', 'Fluxos de 3–5 passos.', { passos: 'string[]', atual: 'number (índice)' }, 'ol; aria-current=step.'),
  m('Esqueleto', 'progresso', 'Bloco de carregamento.', 'Conteúdo com forma conhecida carregando.', { largura: 'number | string', altura: 'number', raio: 'number' }, 'aria-hidden; o contêiner anuncia aria-busy.'),
  m('Tabela', 'dados', 'Tabela de dados com ordenação e seleção.', 'Dados densos no desktop. No celular prefira Grupo/Item.',
    { colunas: '{ chave; titulo; numerica?; ordenavel?; render? }[]', linhas: 'object[]', chave: '(linha) => string', ordem: '{ chave; direcao }', aoOrdenar: 'fn', selecionadas: 'Set<string>', aoSelecionar: 'fn' }, 'th com scope e aria-sort; seleção por checkbox rotulada.', { plataformas: W }),
  m('GraficoLinha', 'dados', 'Série no tempo; a 2ª série é comparação (pontilhada na orgânica).', 'Evolução diária/mensal; atual × anterior.', { dados: '{ series: { nome; valores }[]; rotulosX: string[]; unidade? }', titulo: 'string', altura: 'number', compacto: 'boolean' }, 'Descrição no SVG, pontos focáveis com setas, tabela equivalente.'),
  m('GraficoBarras', 'dados', 'Comparação entre poucas categorias ou dias; destaca um.', 'Semana, até ~12 barras.', { dados: '{ valores; rotulos; destaque?; media?; unidade? }', titulo: 'string', compacto: 'boolean' }, 'Idem GraficoLinha.'),
  m('GraficoRanking', 'dados', 'Barras horizontais ordenadas, com valor escrito.', 'Top N com nomes longos.', { dados: '{ itens: [nome, valor][]; unidade? }', titulo: 'string' }, 'Idem.'),
  m('GraficoRosca', 'dados', 'Proporção de um todo (até 4–5 fatias) com legenda e %.', 'Composição simples. Mais fatias: GraficoRanking.', { dados: '{ fatias: [nome, valor][]; centro?: { valor; rotulo? } }', tamanho: 'number' }, 'Legenda sempre com %; não depende só da cor.'),
  m('CalendarioMes', 'dados', 'Mês atual em grade macia: dia escrito em cada casa; hoje com contorno.', 'Hábito e frequência no mês.', { dados: '{ ano; mes (0–11); valores: (number|null)[]; hoje?; unidade? }', compacto: 'boolean' }, 'Cada dia focável com rótulo e valor.'),
  m('CalendarioLongo', 'dados', 'Histórico de semanas em grade macia.', 'Atividade de vários meses.', { dados: '{ fim: Date; valores: number[]; semanas? }', compacto: 'boolean' }, 'Idem.'),
  m('GraficoMeta', 'dados', 'Real × meta, com o esperado até agora.', 'Metas com prazo (mês, sprint).', { dados: '{ valor; meta; esperado?; unidade? }' }, 'Diferença escrita (à frente/atrás).'),
  m('MiniGrafico', 'dados', 'Minilinha de tendência, decorativa.', 'Ao lado de um número (Kpi).', { valores: 'number[]', largura: 'number', altura: 'number' }, 'aria-hidden: diga o valor em texto.'),
  m('Grafico', 'dados', 'Desenha qualquer cena do core (cenaLinha, cenaBarras…).', 'Gráficos próprios montados com as funções de cena.', { cena: 'Cena', L: 'VizResolvida (useViz())', titulo: 'string' }, 'Mesmo comportamento acessível dos prontos.'),
  m('Icone', 'identidade', 'Ícone de traço do conjunto GEG.', 'Sempre que precisar de ícone; não misture outros conjuntos.', { nome: 'NomeIcone', tamanho: 'number (20)', rotulo: 'string — se informativo' }, 'aria-hidden, a menos que tenha rótulo.'),
  m('IconeApp', 'identidade', 'Ícone do app (forma casa com faixas onduladas, ou plano).', 'Marca do produto em cabeçalho, lateral, lista de apps.', { glifo: 'Glifo', forma: "'casa' | 'plano'", tamanho: 'number' }, 'Decorativo.'),
  m('Cobrinha', 'identidade', 'Os traços ondulados da identidade.', 'Já vem no Cabecalho e no Vazio; use solta só em áreas de marca.', { posicao: 'PosicaoCobrinha', cor: 'string' }, 'Decorativa (aria-hidden).'),
];
export const COMPONENTES = CATALOGO.map((c) => c.nome);
