# Antipadrões

| Não faça | Faça |
|---|---|
| Copiar a tela de exemplo do playground ou de `examples/` como ponto de partida | Definir a composição pela finalidade ([direção de arte](guias/direcao-de-arte.md)) |
| Painel com KPIs no topo em todo app, por reflexo | Painel só quando acompanhar vários indicadores é o objetivo da tela |
| Grade de cards para qualquer coleção | Lista editorial, divisórias, mídia em grade, tabela: o que a coleção pedir |
| Tudo dentro de `Cartao` | Agrupar com espaço, tipografia e `Grupo plano`; cartão para o bloco que precisa se destacar |
| O mesmo `Cabecalho` com gradiente e chips em todas as telas | Cabeçalho de marca onde ele ajuda; foco, leitura e mídia podem não ter cabeçalho |
| `Estrutura` com navegação num fluxo de tarefa única | Tela própria, sem navegação, com saída clara |
| `<GegProvider perfil={PRESETS.sobrio}>` | `PRESETS.sobrio.perfil`. O objeto do preset tem `nome`/`descricao`/`perfil` |
| Hex no código (`color: '#2563EB'`) | `var(--geg-primaria)` / `useTema().cores.primaria` |
| `primaria` como cor de texto sobre superfície | `primaria-texto` |
| `texto-2` sobre cabeçalho colorido ou `primaria` | `sobre-cabecalho` / `sobre-primaria` |
| Dois botões primários lado a lado | Um primário + tonal ou fantasma |
| `BotaoIcone` sem `rotulo`, ou ícone solto clicável | `BotaoIcone rotulo="…"` |
| Placeholder como rótulo | `Campo rotulo="…"` (placeholder só como exemplo) |
| Erro de formulário em `Alerta` no topo | `erro` no próprio `Campo` |
| `Alerta` para "salvo com sucesso" | `useNotificacao().mostrar` |
| Cor funcional (`sucesso`, `erro`) para decorar | Só para estado |
| Séries do gráfico na cor da marca | Deixe a paleta da linguagem (já conferida para contraste) |
| Rosca com 8 fatias | Até 5; acima disso, `GraficoRanking` |
| Gráfico sem `titulo` | Sempre `titulo` (vira o nome acessível) |
| Cobrinha decorando cartões, botões, fundos | Só cabeçalho, ícone, progresso e vazio |
| Animação própria sem checar `reduzido` | `if (useGeg().reduzido)` → sem animar |
| `setInterval` animando estilo | `transition` com `--geg-mov-*` / `Animated` com `curvas(tema)` |
| Espaçamentos inventados (`margin: 13px`) | `--geg-margem`, `--geg-vao`, `.geg-pilha`, `.geg-linha` |
| Copiar o código de um componente da biblioteca para mudar um detalhe | Compor por fora, ou pedir a prop no design system |
| Importar de `@geg-labs/*/dist/...` | Só do ponto de entrada (`@geg-labs/react`, `/experimental`, `/styles.css`) |
| Usar valor de perfil marcado "laboratório" esperando efeito | Ver [referencia/perfil.md](referencia/perfil.md); o `validarPerfil` avisa |
| Esquecer a Nunito (gráficos do Orgânico) | `fontesNecessarias(perfil)` / `familiasNecessarias(tema)` |
| Repetir no item o que o título da seção já diz | Seção "Peças" → itens só com o nome da peça |
| Texto em inglês ou longo ("Operation completed successfully") | "Salvo", "Sem internet · tente de novo" |
