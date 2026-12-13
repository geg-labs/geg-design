# Direção de arte e composição

O design system dá o **vocabulário**: papéis de cor, tipografia, espaço, forma, movimento, a cobrinha e componentes
acessíveis. Ele **não** define como cada tela é montada. Cada produto tem a própria direção de arte e a própria
composição, adequadas ao que ele faz.

As telas do playground e dos exemplos (`examples/`) existem para demonstrar componentes e configurações. Não são modelos
de layout. Não as copie como ponto de partida.

## Comece pela finalidade, não pelos componentes
Antes de escolher peças, responda:
1. **O que a pessoa veio fazer aqui?** Executar uma tarefa, consultar, ler, comparar, criar, acompanhar?
2. **Qual é a coisa principal da tela?** Um número, um texto, uma mídia, uma lista, uma ferramenta?
3. **Com que frequência e em que contexto?** Uso rápido no celular, sessão longa no desktop, de relance?
4. **Que sensação o produto deve passar?** Calmo, técnico, festivo, editorial, íntimo?

A composição sai das respostas. Um app de prática pode ser uma tela de foco quase vazia; um leitor, uma coluna de texto;
uma ferramenta interna, uma tabela densa; um app de acompanhamento, sim, talvez um painel.

## Repertório de composições (nenhuma é a padrão)
| Composição | Serve para | Como costuma ser |
|---|---|---|
| **Foco** | Uma tarefa por vez (sessão, player, gravação, checkout) | Sem navegação nem cabeçalho de marca; o objeto da tarefa grande no centro; uma ação primária larga |
| **Lista editorial** | Coleções, catálogos, repertório | Título grande, busca, lista com divisórias e tipografia forte; sem cartões |
| **Leitura** | Diário, relatório, explicação, histórico narrado | Uma coluna de 60–70 caracteres; números e um gráfico pequeno dentro do texto |
| **Mídia** | Fotos, vídeo, partituras, mapas | O conteúdo ocupa a tela; controles por cima ou numa faixa |
| **Ferramenta** | Trabalho denso, configuração, administração | Tabela ou lista + painel de detalhe; densidade compacta; pouca decoração |
| **Conversa / fluxo** | Onboarding, formulários longos, assistentes | Um passo por tela, progresso discreto |
| **Painel** | Acompanhar vários indicadores de uma vez | Indicadores, seções e gráficos. É uma opção entre outras, não o formato da casa |

O playground mostra quatro delas (Painel, Foco, Lista, Leitura) na aba **Tela → Composição de exemplo**.

## Agrupar sem cartões
Cartão é uma das formas de agrupar, não a principal. Antes dele, tente:
- **espaço**: mais distância entre grupos do que dentro deles;
- **tipografia**: um título forte separa melhor que uma borda;
- **divisórias**: `Grupo plano` ou `forma.agrupamento: 'lista'` no perfil;
- **alinhamento e ritmo**: uma coluna bem alinhada não precisa de caixa;
- **cor de fundo de área inteira** (`superficie`, `superficie-2`) em vez de várias caixas.

Use cartão quando o bloco é independente, precisa se destacar ou é tocável inteiro.

## O que é fixo e o que é do produto
| Fixo (o que faz parecer da família) | Livre (a direção de arte do produto) |
|---|---|
| Nomes dos papéis de cor; contraste mínimo | A cor da marca, os neutros, quanto de cor aparece |
| Componentes para controles comuns, com a acessibilidade deles | Quais telas existem e como se organizam |
| Ícone do app no estilo da casa | Ter ou não `Estrutura`, `Cabecalho`, cartões, painéis |
| Movimento reduzido respeitado | Escala tipográfica (`tipografia.hierarquia`), densidade, raio, superfície |
| Texto em português, curto | Imagens, ilustração, fotografia, tom de voz |
| A cobrinha, quando aparece, tem o desenho da casa | Se e onde a cobrinha aparece (`cobrinha.posicao: 'nenhuma'` é válido) |

## Componentes do produto fazem parte da direção
Peças próprias, como um cronômetro gigante, um cartão de pedido ou uma régua, são o que dá caráter ao produto. Componha-as
com os tokens e os componentes base (veja [componente-do-produto.md](componente-do-produto.md)).

## Registre a direção no projeto
No `CLAUDE.md`/`AGENTS.md` do app, ao lado do nível de aderência, escreva em 3 a 5 linhas: a finalidade, a composição
principal, o que o produto evita (ex.: "sem painéis de indicadores; sem cartões na lista") e as peças próprias.
Assim, quem mexer depois (pessoa ou agente) mantém a direção em vez de voltar ao exemplo do playground.
