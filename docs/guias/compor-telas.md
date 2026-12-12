# Compor telas

## Esqueleto de toda tela
```tsx
<Estrutura nome="App" marca={<IconeApp />} nav={{ itens, valor, aoMudar }}>   {/* uma vez, por fora das telas */}
  <Cabecalho titulo="Título" subtitulo="Contexto" acoes={<BotaoIcone icone="search" rotulo="Buscar" />}>
    {/* filtros opcionais: Chip */}
  </Cabecalho>
  <Conteudo>
    <TituloSecao titulo="Seção" acao={{ rotulo: 'Ver tudo', aoPressionar }} />
    <Grupo>…<Item /></Grupo>
  </Conteudo>
</Estrutura>
```
No native, ponha `Cabecalho` e `Conteudo` dentro de um `ScrollView`.

## Receitas
| Tela | Composição |
|---|---|
| Início / painel | Cabecalho com chips → `.geg-kpis` com 2–4 `Kpi` → seções com `Grupo` → um gráfico ou `CalendarioMes` em `Cartao` |
| Lista | Cabecalho com busca (`Campo icone="search"`) → `Grupo` de `Item` → `Paginacao` ou carregar mais → `Vazio` quando não há itens |
| Detalhe | Cabecalho com `inicio` (voltar) → `Cartao tom="destaque"` com o principal → seções → ação primária no fim |
| Formulário | Coluna de até 480 px: `Campo`, `Selecao`, `Segmentado`, `Interruptor` → `Botao type="submit"` → erros no campo, não em alerta |
| Histórico / análise | `GraficoLinha` → `GraficoBarras` e `GraficoMeta` lado a lado em telas largas → `Tabela` |
| Ajustes | `Grupo` de `Item` com `Interruptor` no `fim`; ação destrutiva no fim, com `Dialogo` de confirmação |

## Estados
Toda tela de dados tem os quatro: **carregando** (`Esqueleto` no formato do conteúdo), **vazio** (`Vazio` com uma ação),
**erro** (`Alerta tom="erro"` com "Tentar de novo"), **pronto**.

## Telas largas
`Estrutura` troca a navegação sozinha (inferior → trilho → lateral). O conteúdo para em 1180 px. Para colunas, use CSS grid
com `repeat(auto-fit, minmax(min(100%, 320px), 1fr))` (web) ou `flexDirection: 'row'` com `useWindowDimensions` (native).

## Feedback ao usuário
| Situação | Use |
|---|---|
| Ação concluída, reversível | `useNotificacao().mostrar({ texto, acao: { rotulo: 'Desfazer' } })` |
| Estado persistente da tela | `Alerta` |
| Decisão destrutiva | `Dialogo` com `Botao variante="destrutivo"` |
| Erro de campo | `erro` no `Campo` |
| Trabalho em andamento | `ProgressoOnda` (com valor) ou `Girador` (curto) |
