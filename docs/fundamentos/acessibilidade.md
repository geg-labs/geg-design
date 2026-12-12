# Acessibilidade

O que a biblioteca garante e o que fica com o app.

| Garantido pela biblioteca | Responsabilidade do app |
|---|---|
| Contraste dos papéis (4,5:1 texto, 3:1 controles), conferido em teste | Não usar `texto-2` sobre fundos coloridos; não sobrescrever cor sem `geg-ds check` |
| Papéis e estados ARIA / `accessibilityRole` e `accessibilityState` | Passar `rotulo` em `BotaoIcone`, `titulo` em gráficos, `rotulo` em `Campo` |
| Foco visível (`--geg-foco`), teclado em abas, menu, segmentado, rádio, diálogo (com foco preso e Esc) | Ordem lógica no DOM; um `h1` por tela (o `Cabecalho`) |
| Alvo de toque ≥ 44 | Não encolher componentes com estilo próprio |
| Movimento reduzido | Checar `useGeg().reduzido` nas animações do app |
| Gráficos com descrição e tabela | Unidades e rótulos com sentido |
| Notificações em região `aria-live` | Texto curto e com ação de desfazer quando cabe |

## Como é testado
- Web: axe em toda a galeria, para todos os presets nos dois temas, e testes de teclado.
- Native: Testing Library com papéis, rótulos e estados.
- Os exemplos e o playground passam por capturas em 390 px e 1280 px, sem rolagem lateral.

Limite: não há teste em aparelho iOS ou Android neste repositório. Antes de publicar um app, teste com VoiceOver e TalkBack.
