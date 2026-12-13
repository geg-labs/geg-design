<!-- Gerado por `pnpm gerar` a partir de packages/core/src. Não edite à mão. -->

# Catálogo de componentes

Importe de `@geg-labs/react` (web) ou `@geg-labs/native` (Expo). Os nomes e as props são os mesmos nas duas plataformas, salvo onde indicado.

Estável: coberto por semver. Experimental: importe de `/experimental`, pode mudar em versão menor.

## Índice

| Componente | Categoria | Para quê | Plataformas |
|---|---|---|---|
| [GegProvider](#gegprovider) | Estrutura e layout | Aplica o perfil do produto (cores, forma, tipografia, movimento) a tudo dentro. | web + native |
| [Botao](#botao) | Ação | Ação disparada por toque ou clique. | web + native |
| [BotaoIcone](#botaoicone) | Ação | Botão só com ícone. | web + native |
| [Campo](#campo) | Entrada | Campo de texto com rótulo, ajuda e erro. | web + native |
| [Selecao](#selecao) | Entrada | Escolha de uma opção numa lista. | web + native |
| [Deslizante](#deslizante) | Entrada | Valor numérico contínuo num intervalo. | web + native |
| [Caixa](#caixa) | Seleção | Caixa de marcação. | web + native |
| [Radio](#radio) | Seleção | Grupo de opções exclusivas (GrupoRadio + Radio). | web + native |
| [Interruptor](#interruptor) | Seleção | Liga/desliga com efeito imediato. | web + native |
| [Segmentado](#segmentado) | Seleção | Alternar entre 2–4 visões ou modos. | web + native |
| [Chip](#chip) | Seleção | Filtro alternável ou entrada removível. | web + native |
| [Etiqueta](#etiqueta) | Conteúdo | Rótulo de estado curto, não interativo. | web + native |
| [Avatar](#avatar) | Conteúdo | Iniciais ou foto de pessoa. | web + native |
| [Alerta](#alerta) | Feedback | Mensagem em linha de sucesso, aviso, erro ou informação. | web + native |
| [NotificacoesProvider](#notificacoesprovider) | Feedback | Toast: confirmação breve com ação opcional (desfazer). Envolva o app e chame useNotificacao().mostrar({ texto, acao }). | web + native |
| [Dialogo](#dialogo) | Feedback | Diálogo modal de decisão. | web + native |
| [Menu](#menu) | Feedback | Lista de ações ancorada a um gatilho. | web + native |
| [Dica](#dica) | Feedback | Tooltip: rótulo curto ao passar ou focar. | só web |
| [Abas](#abas) | Navegação | Troca entre seções irmãs da mesma tela. | web + native |
| [Trilha](#trilha) | Navegação | Breadcrumb. | só web |
| [Paginacao](#paginacao) | Navegação | Paginação numérica. | web + native |
| [NavegacaoInferior](#navegacaoinferior) | Navegação | Barra de destinos no celular (3–5). | web + native |
| [Lateral](#lateral) | Navegação | Trilho (tablet) ou barra lateral (desktop). | web + native |
| [Estrutura](#estrutura) | Estrutura e layout | Esqueleto responsivo: navegação inferior < 600, trilho 600–1023, lateral ≥ 1024. | web + native |
| [Cabecalho](#cabecalho) | Estrutura e layout | Topo da tela com título, ações e a cobrinha. | web + native |
| [Conteudo](#conteudo) | Estrutura e layout | Área com margens do perfil e largura máxima. | web + native |
| [TituloSecao](#titulosecao) | Estrutura e layout | Título de seção com ação opcional. | web + native |
| [Grupo](#grupo) | Estrutura e layout | Lista de itens com divisórias (cartão, híbrido ou lista, pelo perfil). | web + native |
| [Item](#item) | Conteúdo | Linha de lista: início, título, meta e fim. | web + native |
| [Cartao](#cartao) | Estrutura e layout | Superfície agrupando conteúdo relacionado. | web + native |
| [Kpi](#kpi) | Dados e gráficos | Número-chave com rótulo e variação. | web + native |
| [Vazio](#vazio) | Conteúdo | Estado vazio com a cobrinha, texto e ação. | web + native |
| [Progresso](#progresso) | Progresso e carregamento | Barra de progresso determinada ou indeterminada. | web + native |
| [ProgressoOnda](#progressoonda) | Progresso e carregamento | Progresso com a onda da identidade (assenta ao concluir). | web + native |
| [Anel](#anel) | Progresso e carregamento | Progresso circular, opcionalmente ondulado. | web + native |
| [Girador](#girador) | Progresso e carregamento | Spinner pequeno. | web + native |
| [Passos](#passos) | Progresso e carregamento | Etapas de um fluxo. | web + native |
| [Esqueleto](#esqueleto) | Progresso e carregamento | Bloco de carregamento. | web + native |
| [Tabela](#tabela) | Dados e gráficos | Tabela de dados com ordenação e seleção. | só web |
| [GraficoLinha](#graficolinha) | Dados e gráficos | Série no tempo; a 2ª série é comparação (pontilhada na orgânica). | web + native |
| [GraficoBarras](#graficobarras) | Dados e gráficos | Comparação entre poucas categorias ou dias; destaca um. | web + native |
| [GraficoRanking](#graficoranking) | Dados e gráficos | Barras horizontais ordenadas, com valor escrito. | web + native |
| [GraficoRosca](#graficorosca) | Dados e gráficos | Proporção de um todo (até 4–5 fatias) com legenda e %. | web + native |
| [CalendarioMes](#calendariomes) | Dados e gráficos | Mês atual em grade macia: dia escrito em cada casa; hoje com contorno. | web + native |
| [CalendarioLongo](#calendariolongo) | Dados e gráficos | Histórico de semanas em grade macia. | web + native |
| [GraficoMeta](#graficometa) | Dados e gráficos | Real × meta, com o esperado até agora. | web + native |
| [MiniGrafico](#minigrafico) | Dados e gráficos | Minilinha de tendência, decorativa. | web + native |
| [Grafico](#grafico) | Dados e gráficos | Desenha qualquer cena do core (cenaLinha, cenaBarras…). | web + native |
| [Icone](#icone) | Identidade | Ícone de traço do conjunto GEG. | web + native |
| [IconeApp](#iconeapp) | Identidade | Ícone do app (forma casa com faixas onduladas, ou plano). | web + native |
| [Cobrinha](#cobrinha) | Identidade | Os traços ondulados da identidade. | web + native |

## Estrutura e layout

### GegProvider

Aplica o perfil do produto (cores, forma, tipografia, movimento) a tudo dentro.

- **Quando usar:** Uma vez na raiz do app. Aninhe para forçar outro tema numa área.
- **Acessibilidade:** Segue prefers-color-scheme e prefers-reduced-motion (web) / Appearance e AccessibilityInfo (native).
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `perfil` | Perfil — JSON do playground |
| `tema` | 'sistema' \| 'claro' \| 'escuro' |
| `reduzido` | boolean — força movimento reduzido |

### Estrutura

Esqueleto responsivo: navegação inferior < 600, trilho 600–1023, lateral ≥ 1024.

- **Quando usar:** Apps com navegação entre seções principais. Opcional: sites, fluxos de tarefa única e telas imersivas podem dispensar.
- **Acessibilidade:** Landmarks nav/main.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `nav` | { itens; valor; aoMudar } |
| `marca` | ReactNode |
| `nome` | string |
| `children` | conteúdo |

### Cabecalho

Topo da tela com título, ações e a cobrinha.

- **Quando usar:** Quando a tela pede um topo de marca. Opcional: telas de foco, leitura ou mídia podem não ter cabeçalho, ou ter um título simples.
- **Evite:** Repetir o mesmo cabeçalho com gradiente e chips em todas as telas só porque o exemplo tem.
- **Acessibilidade:** h1 com o título; cobrinha é decorativa (aria-hidden).
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `titulo` | string |
| `subtitulo` | string |
| `inicio` | ReactNode (voltar/ícone) |
| `acoes` | ReactNode |
| `children` | extra (chips, resumo) |
| `cobrinha` | PosicaoCobrinha — padrão do perfil |

### Conteudo

Área com margens do perfil e largura máxima.

- **Quando usar:** Envolve o corpo da tela.
- **Acessibilidade:** —
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `children` | conteúdo |

### TituloSecao

Título de seção com ação opcional.

- **Quando usar:** Separar grupos numa tela.
- **Acessibilidade:** h2.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `titulo` | string |
| `acao` | { rotulo; aoPressionar } |

### Grupo

Lista de itens com divisórias (cartão, híbrido ou lista, pelo perfil).

- **Quando usar:** Listas de configurações, apps, arquivos, conteúdo. Sem cartão num ponto específico: `plano`.
- **Acessibilidade:** ul/li.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `children` | Item[] |
| `plano` | boolean — só divisórias, sem superfície de cartão (independe do perfil) |

### Cartao

Superfície agrupando conteúdo relacionado.

- **Quando usar:** Bloco independente. Destaque: tom "destaque"; sugestão: "descoberta".
- **Evite:** Pôr tudo em cartões por hábito ou montar grades de cards. Espaço, tipografia e divisórias costumam agrupar melhor; cartão é para um bloco que precisa se destacar ou ser tocado inteiro.
- **Acessibilidade:** Interativo vira button com foco visível.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `tom` | 'padrao' \| 'destaque' \| 'descoberta' |
| `aoPressionar` | () => void |
| `children` | conteúdo |

## Ação

### Botao

Ação disparada por toque ou clique.

- **Quando usar:** Uma ação primária por tela; demais em tonal/secundario/contorno/fantasma.
- **Evite:** Dois primários lado a lado. Botão só com ícone: use BotaoIcone.
- **Acessibilidade:** Rótulo visível é o nome acessível; carregando define aria-busy; altura mínima = alvo de toque da densidade.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `variante` | 'primario' \| 'tonal' \| 'secundario' \| 'contorno' \| 'fantasma' \| 'destrutivo' |
| `tamanho` | 'pequeno' \| 'medio' \| 'grande' |
| `icone` | NomeIcone à esquerda |
| `iconeFim` | NomeIcone à direita |
| `carregando` | boolean — mostra girador e bloqueia |
| `largo` | boolean — 100% da largura |
| `desativado` | boolean |
| `aoPressionar` | () => void |

### BotaoIcone

Botão só com ícone.

- **Quando usar:** Ações recorrentes em barras e cabeçalhos (buscar, mais, fechar).
- **Acessibilidade:** rotulo obrigatório; alvo de toque ≥ 44 px.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `icone` | NomeIcone |
| `rotulo` | string — obrigatório, vira aria-label |
| `variante` | 'padrao' \| 'contorno' \| 'tonal' |
| `aoPressionar` | () => void |

## Entrada

### Campo

Campo de texto com rótulo, ajuda e erro.

- **Quando usar:** Entrada de texto livre, número, e-mail, senha; multilinha com `linhas`.
- **Evite:** Placeholder como rótulo.
- **Acessibilidade:** Rótulo ligado ao campo; erro via aria-invalid + aria-describedby.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |
| `valor` | string |
| `aoMudar` | (v: string) => void |
| `ajuda` | string |
| `erro` | string — substitui a ajuda e marca inválido |
| `icone` | NomeIcone |
| `fim` | ReactNode à direita |
| `linhas` | number — multilinha |
| `desativado` | boolean |

### Selecao

Escolha de uma opção numa lista.

- **Quando usar:** Mais de 5 opções ou pouco espaço. Até 4 opções: Segmentado ou Radio.
- **Acessibilidade:** Web usa <select> nativo; native abre lista modal com foco.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |
| `opcoes` | { valor: string; rotulo: string }[] |
| `valor` | string |
| `aoMudar` | (v: string) => void |
| `ajuda` | string |
| `erro` | string |

### Deslizante

Valor numérico contínuo num intervalo.

- **Quando usar:** Ajustes aproximados (volume, intensidade). Valor exato: Campo.
- **Acessibilidade:** role slider com setas do teclado (web) / accessibilityActions increment/decrement (native).
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |
| `valor` | number |
| `min` | number |
| `max` | number |
| `passo` | number |
| `aoMudar` | (v: number) => void |

## Seleção

### Caixa

Caixa de marcação.

- **Quando usar:** Marcar itens independentes; aceitar termos.
- **Acessibilidade:** Checkbox nativo (web) / role checkbox (native).
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |
| `marcado` | boolean |
| `indeterminado` | boolean |
| `aoMudar` | (v: boolean) => void |
| `desativado` | boolean |

### Radio

Grupo de opções exclusivas (GrupoRadio + Radio).

- **Quando usar:** Escolha única com 2–6 opções que precisam ficar visíveis.
- **Acessibilidade:** radiogroup com setas.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string (GrupoRadio: legenda) |
| `valor` | string |
| `aoMudar` | (v: string) => void |
| `opcoes` | { valor; rotulo }[] (GrupoRadio) |

### Interruptor

Liga/desliga com efeito imediato.

- **Quando usar:** Preferências que aplicam na hora. Para formulários com "salvar": Caixa.
- **Acessibilidade:** role switch + aria-checked.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |
| `ligado` | boolean |
| `aoMudar` | (v: boolean) => void |
| `desativado` | boolean |

### Segmentado

Alternar entre 2–4 visões ou modos.

- **Quando usar:** Filtros de visão (Dia/Semana/Mês). Navegação entre áreas: Abas.
- **Acessibilidade:** radiogroup com setas.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `opcoes` | { valor; rotulo }[] |
| `valor` | string |
| `aoMudar` | (v: string) => void |
| `rotulo` | string — nome do grupo |

### Chip

Filtro alternável ou entrada removível.

- **Quando usar:** Filtros rápidos em linha; tags digitadas (aoRemover).
- **Acessibilidade:** aria-pressed; botão de remover com rótulo.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |
| `ativo` | boolean |
| `aoPressionar` | () => void |
| `aoRemover` | () => void — vira chip de entrada |
| `contagem` | number |
| `icone` | NomeIcone |

## Feedback

### Alerta

Mensagem em linha de sucesso, aviso, erro ou informação.

- **Quando usar:** Estado que persiste até ser resolvido. Confirmação passageira: Notificacao.
- **Acessibilidade:** role alert para erro, status para os demais.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `tom` | 'sucesso' \| 'aviso' \| 'erro' \| 'info' |
| `titulo` | string |
| `children` | detalhe |
| `acao` | { rotulo; aoPressionar } |
| `aoFechar` | () => void |

### NotificacoesProvider

Toast: confirmação breve com ação opcional (desfazer). Envolva o app e chame useNotificacao().mostrar({ texto, acao }).

- **Quando usar:** Depois de uma ação concluída.
- **Acessibilidade:** role status, aria-live polite; não some enquanto focada.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `texto` | string |
| `acao` | { rotulo; aoPressionar } |
| `duracao` | ms (padrão 4000) |

### Dialogo

Diálogo modal de decisão.

- **Quando usar:** Confirmar ação destrutiva ou pedir decisão que bloqueia.
- **Evite:** Formulários longos: use uma tela.
- **Acessibilidade:** aria-modal, foco preso e devolvido, Esc fecha.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `aberto` | boolean |
| `titulo` | string |
| `children` | corpo |
| `acoes` | ReactNode (botões) |
| `aoFechar` | () => void |

### Menu

Lista de ações ancorada a um gatilho.

- **Quando usar:** Ações secundárias de um item (editar, duplicar, excluir).
- **Acessibilidade:** role menu, setas, Esc fecha e devolve foco.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `gatilho` | ReactElement (botão) |
| `itens` | { rotulo; icone?; perigo?; aoPressionar }[] \| "separador" |

### Dica

Tooltip: rótulo curto ao passar ou focar.

- **Quando usar:** Explicar BotaoIcone ou abreviação.
- **Acessibilidade:** aria-describedby; aparece também no foco.
- **Plataformas:** só web

| Prop | Tipo e efeito |
|---|---|
| `texto` | string |
| `children` | gatilho |

## Navegação

### Abas

Troca entre seções irmãs da mesma tela.

- **Quando usar:** Até ~5 seções. Mais: Selecao ou Lateral.
- **Acessibilidade:** tablist com setas, aria-selected.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `abas` | { valor; rotulo }[] |
| `valor` | string |
| `aoMudar` | (v: string) => void |

### Trilha

Breadcrumb.

- **Quando usar:** Hierarquia com 3+ níveis no desktop.
- **Acessibilidade:** nav + aria-current no último.
- **Plataformas:** só web

| Prop | Tipo e efeito |
|---|---|
| `itens` | { rotulo; href? }[] |

### Paginacao

Paginação numérica.

- **Quando usar:** Tabelas e listas longas no desktop.
- **Acessibilidade:** nav com aria-current=page e rótulos "Página n".
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `pagina` | number |
| `total` | number (páginas) |
| `aoMudar` | (p: number) => void |

### NavegacaoInferior

Barra de destinos no celular (3–5).

- **Quando usar:** Navegação principal em telas compactas; Estrutura troca por Lateral em telas largas.
- **Acessibilidade:** aria-current=page.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `itens` | { valor; rotulo; icone }[] |
| `valor` | string |
| `aoMudar` | (v: string) => void |

### Lateral

Trilho (tablet) ou barra lateral (desktop).

- **Quando usar:** Navegação principal em telas médias e largas.
- **Acessibilidade:** nav + aria-current.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `itens` | { valor; rotulo; icone }[] |
| `valor` | string |
| `aoMudar` | (v: string) => void |
| `marca` | ReactNode |
| `nome` | string |

## Conteúdo

### Etiqueta

Rótulo de estado curto, não interativo.

- **Quando usar:** Status (Ativo, Pendente, Falhou).
- **Acessibilidade:** Cor nunca sozinha: o texto diz o estado.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `tom` | 'neutro' \| 'primaria' \| 'sucesso' \| 'aviso' \| 'erro' \| 'info' |
| `ponto` | boolean |
| `children` | texto |

### Avatar

Iniciais ou foto de pessoa.

- **Quando usar:** Listas de pessoas, conta.
- **Acessibilidade:** Nome como rótulo.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `nome` | string — gera iniciais e rótulo |
| `foto` | string (url) |
| `tamanho` | number |

### Item

Linha de lista: início, título, meta e fim.

- **Quando usar:** Dentro de Grupo.
- **Acessibilidade:** Vira button/link quando interativo.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `titulo` | string |
| `meta` | ReactNode |
| `inicio` | ReactNode |
| `fim` | ReactNode |
| `aoPressionar` | () => void — vira botão |
| `href` | string — vira link (web) |

### Vazio

Estado vazio com a cobrinha, texto e ação.

- **Quando usar:** Lista sem itens, busca sem resultado.
- **Acessibilidade:** Título como h3.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `titulo` | string |
| `texto` | string |
| `acoes` | ReactNode |

## Progresso e carregamento

### Progresso

Barra de progresso determinada ou indeterminada.

- **Quando usar:** Tarefas com duração conhecida.
- **Acessibilidade:** role progressbar com aria-valuenow.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `valor` | number 0–1 (omitido = indeterminado) |
| `rotulo` | string |

### ProgressoOnda

Progresso com a onda da identidade (assenta ao concluir).

- **Quando usar:** Download, envio, processamento: o momento de marca.
- **Acessibilidade:** role progressbar; sem onda com movimento reduzido.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `valor` | number 0–1 (omitido = indeterminado) |
| `rotulo` | string |
| `assenta` | boolean (padrão true) |

### Anel

Progresso circular, opcionalmente ondulado.

- **Quando usar:** Metas, porcentagens compactas.
- **Acessibilidade:** role progressbar.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `valor` | number 0–1 |
| `tamanho` | number |
| `ondulado` | boolean |
| `rotulo` | string |
| `mostrarValor` | boolean |

### Girador

Spinner pequeno.

- **Quando usar:** Espera curta e local (dentro de botão).
- **Acessibilidade:** role status com rótulo.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |

### Passos

Etapas de um fluxo.

- **Quando usar:** Fluxos de 3–5 passos.
- **Acessibilidade:** ol; aria-current=step.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `passos` | string[] |
| `atual` | number (índice) |

### Esqueleto

Bloco de carregamento.

- **Quando usar:** Conteúdo com forma conhecida carregando.
- **Acessibilidade:** aria-hidden; o contêiner anuncia aria-busy.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `largura` | number \| string |
| `altura` | number |
| `raio` | number |

## Dados e gráficos

### Kpi

Número-chave com rótulo e variação.

- **Quando usar:** Um número que importa. Painel é só um dos usos: cabe numa frase, numa lista ou sozinho.
- **Acessibilidade:** Variação descrita em texto, não só cor.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `rotulo` | string |
| `valor` | string |
| `delta` | string |
| `tendencia` | 'sobe' \| 'desce' \| 'neutra' |
| `serie` | number[] — minigráfico |
| `plano` | boolean — sem cartão, só um fio à esquerda |

### Tabela

Tabela de dados com ordenação e seleção.

- **Quando usar:** Dados densos no desktop. No celular prefira Grupo/Item.
- **Acessibilidade:** th com scope e aria-sort; seleção por checkbox rotulada.
- **Plataformas:** só web

| Prop | Tipo e efeito |
|---|---|
| `colunas` | { chave; titulo; numerica?; ordenavel?; render? }[] |
| `linhas` | object[] |
| `chave` | (linha) => string |
| `ordem` | { chave; direcao } |
| `aoOrdenar` | fn |
| `selecionadas` | Set<string> |
| `aoSelecionar` | fn |

### GraficoLinha

Série no tempo; a 2ª série é comparação (pontilhada na orgânica).

- **Quando usar:** Evolução diária/mensal; atual × anterior.
- **Acessibilidade:** Descrição no SVG, pontos focáveis com setas, tabela equivalente.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `dados` | { series: { nome; valores }[]; rotulosX: string[]; unidade? } |
| `titulo` | string |
| `altura` | number |
| `compacto` | boolean |

### GraficoBarras

Comparação entre poucas categorias ou dias; destaca um.

- **Quando usar:** Semana, até ~12 barras.
- **Acessibilidade:** Idem GraficoLinha.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `dados` | { valores; rotulos; destaque?; media?; unidade? } |
| `titulo` | string |
| `compacto` | boolean |

### GraficoRanking

Barras horizontais ordenadas, com valor escrito.

- **Quando usar:** Top N com nomes longos.
- **Acessibilidade:** Idem.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `dados` | { itens: [nome, valor][]; unidade? } |
| `titulo` | string |

### GraficoRosca

Proporção de um todo (até 4–5 fatias) com legenda e %.

- **Quando usar:** Composição simples. Mais fatias: GraficoRanking.
- **Acessibilidade:** Legenda sempre com %; não depende só da cor.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `dados` | { fatias: [nome, valor][]; centro?: { valor; rotulo? } } |
| `tamanho` | number |

### CalendarioMes

Mês atual em grade macia: dia escrito em cada casa; hoje com contorno.

- **Quando usar:** Hábito e frequência no mês.
- **Acessibilidade:** Cada dia focável com rótulo e valor.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `dados` | { ano; mes (0–11); valores: (number\|null)[]; hoje?; unidade? } |
| `compacto` | boolean |

### CalendarioLongo

Histórico de semanas em grade macia.

- **Quando usar:** Atividade de vários meses.
- **Acessibilidade:** Idem.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `dados` | { fim: Date; valores: number[]; semanas? } |
| `compacto` | boolean |

### GraficoMeta

Real × meta, com o esperado até agora.

- **Quando usar:** Metas com prazo (mês, sprint).
- **Acessibilidade:** Diferença escrita (à frente/atrás).
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `dados` | { valor; meta; esperado?; unidade? } |

### MiniGrafico

Minilinha de tendência, decorativa.

- **Quando usar:** Ao lado de um número (Kpi).
- **Acessibilidade:** aria-hidden: diga o valor em texto.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `valores` | number[] |
| `largura` | number |
| `altura` | number |

### Grafico

Desenha qualquer cena do core (cenaLinha, cenaBarras…).

- **Quando usar:** Gráficos próprios montados com as funções de cena.
- **Acessibilidade:** Mesmo comportamento acessível dos prontos.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `cena` | Cena |
| `L` | VizResolvida (useViz()) |
| `titulo` | string |

## Identidade

### Icone

Ícone de traço do conjunto GEG.

- **Quando usar:** Sempre que precisar de ícone; não misture outros conjuntos.
- **Acessibilidade:** aria-hidden, a menos que tenha rótulo.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `nome` | NomeIcone |
| `tamanho` | number (20) |
| `rotulo` | string — se informativo |

### IconeApp

Ícone do app (forma casa com faixas onduladas, ou plano).

- **Quando usar:** Marca do produto em cabeçalho, lateral, lista de apps.
- **Acessibilidade:** Decorativo.
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `glifo` | Glifo |
| `forma` | 'casa' \| 'plano' |
| `tamanho` | number |

### Cobrinha

Os traços ondulados da identidade.

- **Quando usar:** Já vem no Cabecalho e no Vazio; use solta só em áreas de marca.
- **Acessibilidade:** Decorativa (aria-hidden).
- **Plataformas:** web + native

| Prop | Tipo e efeito |
|---|---|
| `posicao` | PosicaoCobrinha |
| `cor` | string |

## Ícones

`NomeIcone`: `flask`, `search`, `more`, `download`, `upload`, `check`, `refresh`, `x`, `alert`, `info`, `plus`, `chev`, `chevd`, `play`, `home`, `cal`, `folder`, `gear`, `flame`, `timer`, `qr`, `ruler`, `calc`, `swap`, `copy`, `music`, `star`, `bell`, `lock`, `ear`, `user`, `book`, `rss`, `img`, `note`, `chart`, `box`, `branch`, `tag`, `users`, `filter`, `edit`, `trash`, `ext`, `sun`, `moon`, `globe`, `sort`, `menu`, `heart`, `leaf`.

Glifos do ícone do app: `flask`, `box`, `music`, `check`, `ruler`, `chart`, `book`, `leaf`, `heart`, `globe`, `timer`, `star`.
