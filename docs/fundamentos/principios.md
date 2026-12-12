# Princípios

1. **Puxa do logo.** O gradiente da marca e a cobrinha (faixas orgânicas) são a assinatura. Aparecem no cabeçalho, no ícone do app e no progresso. Não decoram a tela toda.
2. **Cartões sobre o cabeçalho.** O cabeçalho colorido fica atrás; o conteúdo vem em superfícies com raio.
3. **Pílulas e tons, não bordas.** Ação principal preenchida; secundárias tonais ou fantasma.
4. **Claro e escuro sempre.** Os 48 papéis de cor são gerados da cor da marca para os dois temas.
5. **Movimento curto e com propósito.** Toda animação tem versão reduzida.
6. **Sem dependências à toa.** Web: CSS com variáveis. Native: `Animated` e `react-native-svg`.
7. **Texto em português, curto e direto.** Erros: `O que houve · o que fazer`.
8. **Uma ideia por tela.** Uma ação primária, uma hierarquia clara (veja [hierarquia.md](hierarquia.md)).

## O que é do design system e o que é do produto
| Design system | Produto |
|---|---|
| Papéis de cor, escalas, raio, densidade, tipografia, movimento | Valores no `geg.perfil.json` |
| Componentes genéricos (Botao, Campo, Grupo, Grafico…) | Componentes do domínio (Metronomo, CartaoPedido…), compostos dos genéricos |
| Regras de composição e acessibilidade | Conteúdo, fluxos, textos |
