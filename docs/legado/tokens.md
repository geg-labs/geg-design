> **Legado.** Guia "A · Laboratório" escrito para a GEG Store (Kotlin, views programáticas), antes da biblioteca.
> Continua valendo como especificação da GEG Store. Para apps novos, use a biblioteca e [docs/](../README.md).

# Tokens

Nomes iguais em todas as plataformas. **Android**: `R.color.<nome>` com hífen virando `_`, em `res/values/colors.xml`
(claro) e `res/values-night/colors.xml` (escuro). **Web**: `var(--geg-<nome>)` (ver [web/tokens.css](../../web/tokens.css)).
No Figma, as variáveis estão em "Cor · Claro" e "Cor · Escuro".

## Cores
| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `fundo` | `#F2F6EF` | `#0B110D` | fundo da janela/página |
| `superficie` | `#FFFFFF` | `#151E18` | cartões, grupos, menu, diálogos |
| `superficie-2` | `#F4F7F2` | `#1B251E` | campos, caixas internas (notas, segmentado) |
| `texto` | `#0F1A12` | `#E7EFE8` | texto principal |
| `texto-2` | `#5F6E63` | `#93A396` | texto secundário, rótulos, dicas |
| `primaria` | `#168A14` | `#5BCB2E` | ação principal, progresso, interruptor ligado |
| `sobre-primaria` | `#FFFFFF` | `#06210A` | texto/ícone sobre `primaria` |
| `primaria-suave` | `#E3F3DC` | `#1C3A1D` | botão tonal (ex.: "Atualizado") |
| `sobre-primaria-suave` | `#146C12` | `#8EE06A` | texto sobre `primaria-suave` |
| `erro` | `#C62A1E` | `#FF7A6E` | ícone ⚠, texto de erro, ação destrutiva |
| `erro-suave` | `#FDECEA` | `#3A1C1A` | fundo de botão/bloco de erro |
| `esqueleto` | `#E4EBE1` | `#212B24` | carregando |
| `trilho` | `#E2E9DF` | `#26332A` | fundo de barras de progresso |
| `contorno` | `#E1E7DE` | `#26302A` | divisores |
| `neutro-tonal` | `#EBF0E8` | `#243028` | botão/chip neutro (Cancelar, GitHub) |
| `interruptor-off` | `#C9D2C6` | `#3A463D` | trilho do interruptor desligado |
| `cabecalho-inicio` | `#7CC51E` | `#3F7F12` | gradiente (topo/esquerda) |
| `cabecalho-fim` | `#00930F` | `#05570E` | gradiente (baixo/direita) |

Verde da marca (logo): `#74C01C` → `#00940F`.

Sobre o gradiente, use branco: texto e ícones `#FFFFFF`; chip não selecionado com fundo branco a 16% (`#29FFFFFF`) e
borda branca a 35% (`#59FFFFFF`); chip selecionado com fundo branco e texto `#146C12`.

**Trocando as cores (nível Base, depois do MVP):** mude os valores, não os nomes. Mantenha contraste de pelo menos
4,5:1 entre texto e fundo (inclusive sobre `primaria`) nos dois temas.

## Tipografia
| Estilo | Fonte / peso | Tamanho / linha | Uso |
|---|---|---|---|
| Título/App bar | Plus Jakarta Sans ExtraBold | 24 / 30 | título da barra (20 no cabeçalho compacto) |
| Título/Seção | Plus Jakarta Sans Bold | 18 / 24 | títulos de tela e diálogo |
| Cartão/Nome | Plus Jakarta Sans Bold | 16 / 22 | nome no cartão/linha |
| Cartão/Meta | Plus Jakarta Sans Medium | 13 / 18 | 2ª linha (tamanho, dono) |
| Botão | Plus Jakarta Sans Bold | 14 / 18 | botões e chips de filtro |
| Corpo | Plus Jakarta Sans Medium | 14 / 20 | texto corrido, itens de menu, campos |
| Rótulo | Plus Jakarta Sans SemiBold | 12 / 16 | rótulos; títulos de grupo em MAIÚSCULAS com +8% de espaçamento |
| Dev/Valor | JetBrains Mono Medium | 12 / 18 | valores técnicos (repo, pacote, tag, URL) |

Android: use `Fonts.medium/bold/extra/mono`, nunca `Typeface.DEFAULT_BOLD`/`MONOSPACE`. Tamanhos em `sp`.

## Medidas (dp no Android, px na web)
- Espaços: **4 · 6 · 8 · 10 · 12 · 14 · 16 · 20 · 24**.
- Tela de referência: 412 × 915. Margem lateral 16. Espaço entre cartões 10.
- Toque mínimo: 48.
- Ícones de interface: 16 / 20 / 22 / 24.

## Raios
| Token | Valor | Uso |
|---|---|---|
| `raio-caixa` | 14 | campos, ícone de app, caixas internas, bloco de erro |
| `raio-menu` | 16 | menu suspenso |
| `raio-cartao` | 20 | cartões e grupos |
| `raio-dialogo` | 28 | diálogos |
| `raio-pilula` | metade da altura (999) | botões, chips, interruptor |

## Sombras
| Nome | Claro | Escuro |
|---|---|---|
| Sombra/Cartão | `0 4 8` `#0D330D` a 8% (Android: `elevation 4dp`, `outlineSpotShadowColor #660D330D`, API 28+) | sem sombra; borda `1` branca a 6% |
| Sombra/Menu | `0 10 28` `#000000` a 22% (Android: `elevation 14dp`) | igual, mais borda `1` branca a 6% (a sombra quase não aparece no escuro) |

Diálogos escurecem o fundo a 40%. No escuro, menus e diálogos têm a mesma borda branca a 6% dos cartões (web: `var(--geg-borda-cartao)`).
