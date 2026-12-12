<!-- Gerado por `pnpm gerar` a partir de packages/core/src. Não edite à mão. -->

# Perfil de produto: referência

Arquivo `geg.perfil.json`, exportado pelo playground. Tudo é opcional; o que faltar usa o padrão. JSON Schema: `@geg-labs/core/schema/perfil-2.json`.

Estado de cada campo:

- **biblioteca**: os componentes aplicam sozinhos.
- **orientação**: regra de composição para quem monta a tela; não muda componente.
- **laboratório**: fica guardado no perfil; só parte dos valores existe na biblioteca. Valores fora dela geram aviso em `validarPerfil`.

| Campo | Valores | Padrão | Estado | O que muda |
|---|---|---|---|---|
| `nome` | texto | `Meu app` | biblioteca | Nome do produto. |
| `marca.primaria` | `#RRGGBB` | `#2563EB` | biblioteca | Gera os 48 papéis de cor dos dois temas. |
| `marca.sobrescrever` | objeto | {} | biblioteca | Troca papéis específicos. |
| `neutros` | `tingidos` · `fixos` | `tingidos` | biblioteca | Neutros tingidos ou fixos. |
| `tipografia.texto` | `jakarta` · `inter` · `nunito` · `sistema` | `jakarta` | biblioteca | Família de texto (carregue a fonte: @geg-labs/fonts ou @expo-google-fonts). |
| `tipografia.numeros` | `igual` · `mono` · `serifa` · `archivo` | `igual` | biblioteca | Família dos números (Kpi, tabelas, gráficos). |
| `tipografia.pesos` | `atual` · `leve` · `mais-leve` | `atual` | biblioteca | Pesos de título, item, botão… |
| `tipografia.hierarquia` | `atual` · `secoes` · `ampla` | `atual` | biblioteca | Tamanhos de título e seção. |
| `cabecalho.estilo` | `expressivo` · `tonal` · `neutro` | `expressivo` | biblioteca | Expressivo, tonal ou neutro. |
| `cabecalho.desktop` | `alto` · `faixa` · `resumo` | `alto` | orientação | Como o cabeçalho se comporta em telas largas (alto, faixa, resumo). Monte com Cabecalho + conteúdo. |
| `cobrinha.posicao` | `atravessa` · `canto` · `base` · `linha` · `nenhuma` | `atravessa` | biblioteca | Posição no Cabecalho. |
| `cobrinha.intensidade` | `sutil` · `media` · `forte` | `media` | biblioteca | Opacidade dos traços. |
| `cobrinha.escala` | `fina` · `media` · `larga` | `media` | biblioteca | Espessura dos traços. |
| `cobrinha.usos` | lista de `download` · `assenta` · `indet` · `anel` · `etapas` · `audio` · `cabecalho` · `botao` · `divisor` · `conquista` | `download`, `cabecalho`, `conquista` | biblioteca (na biblioteca: `cabecalho`, `download`, `assenta`, `indet`, `anel`) | 'cabecalho' liga a cobrinha no Cabecalho; ProgressoOnda e Anel ondulado são os usos de progresso. Os demais usos (áudio, divisor, botão, conquista) estão no laboratório. |
| `forma.raio` | `reto` · `equilibrado` · `suave` | `equilibrado` | biblioteca | Raios de controle, campo, cartão, chip e etiqueta. |
| `forma.densidade` | `compacta` · `padrao` · `confortavel` | `padrao` | biblioteca | Alturas, margens, linhas e alvo de toque. |
| `forma.superficie` | `contornada` · `elevada` · `plana` | `contornada` | biblioteca | Contornada, elevada ou plana. |
| `forma.agrupamento` | `cartao` · `hibrido` · `lista` | `cartao` | biblioteca | Grupo e Cartao em cartão, híbrido ou lista. |
| `forma.redundancia` | `atual` · `enxuto` | `atual` | orientação | 'enxuto': não repetir no item o que o título da seção já diz. |
| `forma.composicaoDesktop` | `grade` · `detalhe` · `colunas` | `grade` | orientação | Grade, lista + detalhe, ou colunas em telas ≥ 1024. |
| `movimento.perfil` | `preciso` · `equilibrado` · `expressivo` | `equilibrado` | biblioteca | Durações, curvas, deslocamento e escala. |
| `movimento.velocidade` | número 0.5–2 | `1` | biblioteca | Multiplica as durações. |
| `movimento.intensidade` | número 0–1.6 | `1` | biblioteca | Deslocamento, escala e força da mola. |
| `movimento.amplitude` | número 0–2 | `1` | biblioteca | Amplitude das ondas. |
| `movimento.curva` | `perfil` · `padrao` · `desacelera` · `suave` · `linear` · `mola-leve` · `mola` | `perfil` | biblioteca | Curva de entrada e ênfase. |
| `movimento.escolhas` | objeto | {} | laboratório | Alternativas por grupo de animação. Os componentes usam a alternativa padrão de cada grupo; as outras estão em labs/ e em MOVIMENTO_EXPERIMENTAL. |
| `visualizacao.linguagem` | `organico` · `editorial` · `tecnico` · `bloco` | `organico` | biblioteca (na biblioteca: `organico`) | Orgânico é estável; editorial, técnico e bloco são experimentais (funcionam, sem garantia de semver). |
| `visualizacao.paletas.categorica` | `tinta` · `atelie` · `sinal` · `terra` | — | biblioteca | Paletas categórica, sequencial e divergente. |
| `visualizacao.paletas.sequencial` | `petroleo` · `musgo` · `ambar` · `violeta` · `aurora` · `grafite` | — | biblioteca | Paletas categórica, sequencial e divergente. |
| `visualizacao.paletas.divergente` | `azul-laranja` · `petroleo-magenta` · `verde-roxo` | — | biblioteca | Paletas categórica, sequencial e divergente. |
| `visualizacao.curva` | `linear` · `monotona` · `degrau` | — | biblioteca | Curva das linhas. |
| `visualizacao.indicadores` | `frase` · `livro` · `faixa` · `grande` · `tabela` · `cartoes` | — | laboratório | Estilos de indicador. Na biblioteca há Kpi; os outros estilos estão em labs/. |
| `visualizacao.calendario` | `mes` · `faixa` · `macio` · `ponto` · `quadrado` · `bloco` | — | laboratório (na biblioteca: `mes`) | Na biblioteca: CalendarioMes ('mes'). |
| `visualizacao.calendarioLongo` | `macio` · `ponto` · `quadrado` · `bloco` | — | laboratório (na biblioteca: `macio`) | Na biblioteca: CalendarioLongo ('macio'). |
| `tabelas.densidade` | `herdar` · `compacta` · `padrao` · `confortavel` | `herdar` | biblioteca | Altura das linhas da Tabela. |
| `tabelas.divisorias` | `linhas` · `zebra` · `nenhuma` | `linhas` | biblioteca | Linhas, zebra ou nenhuma. |
| `tabelas.cabecalho` | `discreto` · `destacado` | `discreto` | biblioteca | Cabeçalho discreto ou destacado. |
| `tabelas.moldura` | `contornada` · `plana` | `contornada` | biblioteca | Com ou sem moldura. |
| `tabelas.destaqueLinha` | `true` · `false` | `true` | biblioteca | Realce ao passar o mouse. |
| `tema.padrao` | `sistema` · `claro` · `escuro` | `sistema` | biblioteca | Tema inicial do GegProvider. |
| `icone.glifo` | `flask` · `box` · `music` · `check` · `ruler` · `chart` · `book` · `leaf` · `heart` · `globe` · `timer` · `star` | `flask` | biblioteca | Glifo do IconeApp. |
| `icone.forma` | `casa` · `plano` | `casa` | biblioteca | Casa (com faixas) ou plano. |

## Presets

| Chave | Nome | Descrição |
|---|---|---|
| `equilibrado` | Equilibrado | O padrão do guia. |
| `expressivo` | Expressivo | Mais cobrinha, cantos suaves, mais respiro. |
| `sobrio` | Sóbrio | Cabeçalho tonal, cobrinha no canto, neutros fixos. |
| `minimo` | Mínimo | Cabeçalho neutro, cobrinha só como linha, compacto. |
| `denso` | Ferramenta densa | Sem cobrinha no cabeçalho, compacto, visualização técnica. |
| `geg-store` | GEG Store | Valores atuais da GEG Store (nível Estrito). |

Use `PRESETS[chave].perfil` (não o objeto do preset inteiro).

## Movimento: grupos e alternativas

A alternativa padrão de cada grupo é a que os componentes usam. As outras ficam em `movimento.escolhas` e no laboratório.

| Grupo | Padrão (estável) | Alternativas (experimentais) |
|---|---|---|
| `progresso` Progresso determinado | `corrente` | `assenta`, `ponta`, `reta` |
| `indet` Progresso indeterminado | `continua` | `percorre`, `respira`, `barra` |
| `esqueleto` Carregamento e esqueletos | `pulso` | `brilho`, `ondulado`, `desenha` |
| `abertura` Abertura do app | `desenha` | `desliza`, `revela`, `direta` |
| `sucesso` Sucesso e conclusão | `anel` | `gota`, `festa`, `discreto` |
| `circular` Indicadores circulares | `anel` | `spinner`, `liso` |
| `audio` Reprodução de áudio | `corre` | `reage`, `reta` |
| `cabecalho` Cabeçalho em momentos especiais | `deriva` | `respira`, `puxar`, `brilho`, `parado` |
| `pagina` Transição de páginas | `sobe` | `empurra`, `eixo`, `profundidade`, `troca` |
| `botao` Botões | `camada` | `afunda`, `mola`, `onda` |
| `foco` Campos de texto | `anel` | `linha`, `onda`, `rotulo` |
| `interruptor` Interruptor | `gota` | `desliza`, `mola`, `textura`, `rastro` |
| `marcar` Caixas de seleção | `desenha` | `salta`, `aparece`, `gota` |
| `abas` Abas e segmentos | `desliza` | `estica`, `esmaece`, `onda` |
| `navegacao` Navegação principal | `cresce` | `desliza`, `cor` |
| `selecao` Seleção de itens | `esmaece` | `toque`, `marca` |
| `dialogo` Diálogos | `escala` | `sobe`, `fade` |
| `menu` Menus | `canto` | `cascata`, `fade` |
| `painel` Painéis laterais | `veu` | `empurra`, `mola` |
| `expansao` Expandir conteúdo | `altura` | `cascata`, `direta` |
| `aviso` Avisos rápidos | `sobe` | `mola`, `fade` |
| `lista` Entrada de listas | `cascata` | `fade`, `bloco` |
| `tabela` Tabelas | `linhas` | `destaque`, `ordena`, `direta` |
| `linha` Gráfico de linha | `desenha` | `cobrinha`, `cresce`, `tecnico` |
| `barras` Gráfico de barras | `cresce` | `onda`, `fade` |
