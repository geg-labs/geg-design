# Compor telas

Leia antes [direcao-de-arte.md](direcao-de-arte.md). Este guia dá peças e combinações; a estrutura da tela é decisão do produto.

## Peças de estrutura (todas opcionais)
| Peça | Use quando | Dispensável quando |
|---|---|---|
| `Estrutura` | O app tem 3 a 5 seções principais entre as quais se navega | Tarefa única, site, tela imersiva, fluxo |
| `Cabecalho` | A tela pede um topo de marca, com título, ações e filtros | Foco, leitura, mídia; um `h1` simples já basta |
| `Conteudo` | Quer as margens do perfil e uma largura máxima | Você controla a largura (coluna de leitura, mídia de ponta a ponta) |
| `TituloSecao` | Há várias seções curtas na mesma tela | A tela tem um assunto só |
| `Grupo` / `Item` | Listas de coisas tocáveis | Use `plano` para só divisórias, sem cartão |
| `Cartao` | Um bloco independente, destacado ou tocável inteiro | Agrupar por hábito; espaço e tipografia costumam bastar |
| `Kpi` | Um número que importa | Use `plano` para tirar o cartão; um número dentro de uma frase também funciona |

No native, ponha o conteúdo rolável dentro de um `ScrollView`.

## Composições de referência
Quatro estão no playground (aba Tela → Composição de exemplo), feitas só com a biblioteca e tokens:
- **Foco**: sem cabeçalho nem navegação; tempo em tamanho de display (`--geg-fonte-numeros`), `ProgressoOnda`, um `Botao grande largo`.
- **Lista**: título em `--geg-tam-display`, `Campo` de busca, `Segmentado`, lista numerada com divisórias e `Etiqueta`.
- **Leitura**: coluna de ~62 caracteres, número destacado em `primaria-texto`, `GraficoLinha compacto` no meio do texto, `Grupo plano`.
- **Painel**: `Estrutura` + `Cabecalho` + `Kpi` + `Grupo` + `CalendarioMes`.

O código está em `apps/playground/src/previas.tsx`. Use-o para ver como as peças se encaixam, não como molde.

## Estados
Toda tela que carrega dados tem quatro estados: **carregando** (`Esqueleto` com o formato do conteúdo real), **vazio**
(`Vazio` com uma ação), **erro** (`Alerta tom="erro"` com "Tentar de novo") e **pronto**.

## Telas largas
Decida pelo conteúdo: uma coluna de leitura continua estreita no desktop; uma ferramenta ganha um painel de detalhe; uma
coleção pode virar grade de mídia. `Estrutura`, se usada, troca a navegação sozinha (inferior → trilho → lateral).

## Retorno ao usuário
| Situação | Use |
|---|---|
| Ação concluída e reversível | `useNotificacao().mostrar({ texto, acao: { rotulo: 'Desfazer' } })` |
| Estado persistente da tela | `Alerta` |
| Decisão destrutiva | `Dialogo` com `Botao variante="destrutivo"` |
| Erro de campo | `erro` no próprio `Campo` |
| Trabalho em andamento | `ProgressoOnda` (com valor) ou `Girador` (curto) |
