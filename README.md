# Design geg-labs · A · Laboratório

Guia visual comum dos apps e sites da geg-labs. Nasceu na [GEG Store](https://github.com/geg-labs/geg-store) e vale
para **Android** (views programáticas, sem Compose/AppCompat) e **web** (CSS puro).

**Figma (biblioteca):** https://www.figma.com/design/ZVnuHxZBYCavzsDaWTqVX5
- **Capa**: resumo e níveis de aderência.
- **Fundamentos**: cores (claro/escuro), tipografia, medidas, sombras e ícones (`ic/*`).
- **Componentes**: Botão de ação, Botão de diálogo, Chip de filtro, Chip de ação, Interruptor, Campo, Item de menu,
  Menu, Diálogo, Ícone de app, Cartão de app e Cabeçalho, cada um com variante `Tema=Claro/Escuro`.

Mudar algo aqui (e no Figma) muda o ponto de partida dos **próximos** MVPs. Apps que já existem só acompanham se
forem nível Estrito ou se você pedir.
O arquivo está no plano Starter: só 1 modo por coleção de variáveis (por isso há duas coleções, "Cor · Claro" e
"Cor · Escuro", e as variantes `Tema`) e não dá para publicar como biblioteca. Para usar em outro arquivo, copie os
componentes de lá.

## Documentos
| Arquivo | Conteúdo |
|---|---|
| [tokens.md](tokens.md) | cores, tipografia, medidas, raios e sombras, com os nomes no Android e na web |
| [componentes.md](componentes.md) | anatomia e medidas de cada componente |
| [movimento.md](movimento.md) | durações, curvas e animações características |
| [icones.md](icones.md) | ícones de interface e ícone de app |
| [web/tokens.css](web/tokens.css) | variáveis CSS prontas, com tema claro/escuro |

## Princípios
1. **Puxa do logo.** O verde em gradiente (`#74C01C` → `#00940F`) e o padrão orgânico de faixas são a assinatura.
   Aparecem no cabeçalho e no ícone, não espalhados pela tela inteira.
2. **Cartões flutuando sobre o gradiente.** Superfícies claras (ou escuras) com raio grande, sobrepondo o cabeçalho.
3. **Pílulas e tons, não bordas.** Botões e chips são pílulas preenchidas ou tonais (fundo suave + texto forte), sem contorno.
4. **Claro e escuro sempre.** Todo token tem os dois valores; no escuro, nada de sombra: borda branca a 6%.
5. **Movimento curto e com propósito.** 150–360 ms, sem bibliotecas; respeite "animações desligadas" do sistema.
6. **Sem dependências à toa.** Android: views próprias com `Canvas`/`Path` e `ValueAnimator`. Web: CSS e um pouco de JS.
7. **Texto em português, curto e direto.** Mensagens de erro no formato `O que houve · o que fazer`.

## Para que serve
É o **ponto de partida** de cada app, não uma regra fixa. O MVP nasce com este visual (cores, fontes, componentes,
movimento), o que dá a todos os apps o mesmo ar de família desde o primeiro build. Depois, cada app segue o seu caminho:
pode ter funcionalidades e componentes próprios e acabar com cores, fontes e outros elementos diferentes.

O que vale a pena manter em comum mesmo quando o app diverge:
- os **princípios** acima (claro e escuro, pílulas e tons, movimento curto, sem dependências à toa, texto curto em português);
- o **ícone de app** no estilo da casa (gradiente, faixas onduladas, glifo branco), mesmo em outra cor;
- os **nomes dos tokens** (`fundo`, `superficie`, `primaria`, `erro`…), mesmo com outros valores, para trocar o visual num lugar só.

## Quanto seguir
Cada projeto diz no seu `CLAUDE.md` quanto segue o guia:

| Nível | No MVP | Depois do MVP |
|---|---|---|
| **Base** (padrão) | sai igual ao guia | cores, fontes e componentes podem mudar conforme o app pedir; registre as mudanças no próprio projeto |
| **Estrito** | igual ao guia | continua igual; mudança visual vai primeiro para o guia e o Figma |
| **Livre** | o guia é só inspiração | tudo é do projeto |

Na dúvida, use **Base**. A GEG Store é **Estrito**: foi de onde o guia saiu e serve de implementação de referência.

### Como declarar no projeto
No `CLAUDE.md` (ou README) do repositório:

```md
## Design
Começou do guia geg-labs (https://github.com/geg-labs/geg-design), nível **Base**.
Figma: https://www.figma.com/design/ZVnuHxZBYCavzsDaWTqVX5
Diferenças deste app: <cores, fontes ou componentes que mudaram e por quê>.
```

Com nível Base, o Claude usa o guia para montar o MVP e, depois, segue o que o projeto já tem (e a lista de
diferenças) em vez de "corrigir" o app de volta para o guia.

## Fontes
Plus Jakarta Sans (Medium, SemiBold, Bold, ExtraBold) e JetBrains Mono Medium, ambas OFL (Google Fonts).
- **Android**: `.ttf` em `app/src/main/assets/fonts/` com a licença junto; carregar com `Typeface.createFromAsset`
  (ver `object Fonts` na GEG Store) e cair nas fontes do sistema se falhar.
- **Web**: Google Fonts ou os arquivos servidos pelo próprio site (`@font-face`), com `font-display: swap`.
