> **Legado.** Guia "A · Laboratório" escrito para a GEG Store (Kotlin, views programáticas), antes da biblioteca.
> Continua valendo como especificação da GEG Store. Para apps novos, use a biblioteca e [docs/](../README.md).

# Componentes

Todos estão na página **Componentes** do [Figma](https://www.figma.com/design/ZVnuHxZBYCavzsDaWTqVX5), com variante
`Tema=Claro/Escuro`. Medidas em dp (Android) ou px (web). A implementação de referência é a GEG Store
(`MainActivity.kt`): os nomes entre parênteses são as funções/classes de lá.

## Botão de ação
Pílula de **132 × 36**, largura fixa, para a coluna da direita ficar alinhada. Padding 9/16, ícone 16 + 6, texto Botão.

| Ação | Fundo | Texto/ícone | Ícone |
|---|---|---|---|
| Baixar | `primaria` | `sobre-primaria` | download |
| Atualizar | `primaria` | `sobre-primaria` | upload |
| Atualizado | `primaria-suave` | `sobre-primaria-suave` | check (desabilitado) |
| Repetir | `erro-suave` | `erro` | refresh |
| Cancelar | `neutro-tonal` | `texto` | close |

Durante uma nova tentativa o botão mostra "Buscando…" com o ícone girando (800 ms por volta).

## Botão de diálogo
Pílula de 40 de altura, padding horizontal 20, texto Botão. **Principal**: `primaria`/`sobre-primaria`.
**Neutro**: `neutro-tonal`/`texto`. Ficam alinhados à direita, 8 entre eles, o principal por último.

## Chip de filtro (sobre o gradiente)
Pílula de 34, padding 8/14/8/10, texto Botão `"Nome  N"` (dois espaços antes da contagem).
- Selecionado: fundo branco, texto `#146C12`, ✓ de 16 à esquerda.
- Não selecionado: fundo branco a 16%, borda 1 branca a 35% **por dentro** (a altura continua 34), texto branco.
- Rolam na horizontal; chips com contagem 0 somem (exceto "Todos").

## Chip de ação
Pílula de 30, padding 0/12/0/10, ícone 14 + 6, texto 12 Medium. Sem borda.
- Neutro: `neutro-tonal` + `texto` (GitHub, Versões anteriores, Copiar link).
- Perigo: `erro-suave` + `erro` (Desinstalar).
- Sobre erro: `superficie` + `erro` (Copiar erro, dentro de um bloco `erro-suave`).

## Interruptor (`SwitchView`)
Trilho de 48 × 28 (pílula), bolinha de 22 (3 de folga).
- Desligado: trilho `interruptor-off`, bolinha branca.
- Ligado: trilho `primaria`, bolinha branca no claro e `sobre-primaria` no escuro.
- Sem sombra. A animação está em [movimento.md](movimento.md#interruptor).

## Campo (`dialogField`)
Caixa de 48, raio 14, fundo `superficie-2`, padding horizontal 16, texto Corpo `texto` e dica em `texto-2`. Sem borda nem sublinhado.
Web: `outline` de 2 px `primaria` no foco.

## Menu (`showMenu`)
Cartão de 232, raio 16, `superficie`, Sombra/Menu (no escuro, mais borda branca a 6%), padding vertical 8. **Item de menu**: 46 de altura, padding horizontal
20, ícone 20 + 14, texto Corpo. Abre ancorado no ⋮, alinhado à direita (14 da borda). Enquanto aberto, o ⋮ ganha um
círculo branco a 20%. Android: `PopupWindow` próprio (não `PopupMenu`). Web: elemento posicionado, fecha ao tocar fora e com Esc.

## Diálogo (`showDialog`)
Cartão `superficie`, raio 28 (no escuro, borda branca a 6%), padding 24/24/16, largura `min(tela − 48, 400)`, fundo escurecido a 40%.
Conteúdo: título (Título/Seção), mensagem (Corpo, `texto-2`), opcionalmente um Campo ou uma lista (linhas de 56, máx.
360 de altura com rolagem), e os Botões de diálogo. Android: `android.app.Dialog` sem título (não `AlertDialog`).
Web: `<dialog>`.

## Ícone de app
52, raio 14, gradiente diagonal `cabecalho-inicio` → `cabecalho-fim`, glifo branco de 28 centralizado.
É o reserva quando não há ícone real. No cabeçalho fica com 40 e raio 12. Ver [icones.md](icones.md).

## Cartão de app
80 de altura, raio 20, padding 14, `superficie`; claro com Sombra/Cartão, escuro com borda branca a 6%.
Ícone de app 52 · 14 · coluna (nome Cartão/Nome, 4, meta Cartão/Meta) · Botão de ação 132.

| Estado | Meta | Botão |
|---|---|---|
| Não instalado | tamanho (`4,2 MB`) | Baixar |
| Atualização | tamanho | Atualizar |
| Atualizado | tamanho | Atualizado |
| Baixando | `64% · 2,7 de 4,2 MB` + barra em onda | Cancelar |
| Erro | ⚠ 15 (`erro`) + tamanho + seta ⌄ | Repetir |
| Carregando | esqueleto no ícone, nas linhas e no lugar do botão (132 de largura) | — |

Tocar no cartão o **expande no lugar** (um por vez): divisor, detalhes técnicos em Dev/Valor, caixa `superficie-2`
com texto e Chips de ação. No erro, bloco *Último erro* (`erro-suave`, raio 14, padding 12).

## Cabeçalho (`HeaderView`)
412 × 212 (com a barra de status de 36). Gradiente `cabecalho-inicio` → `cabecalho-fim` com as 3 faixas do padrão
orgânico (traço 34/34/30, branco a 9/8/7%, pontas redondas). Barra em y = 48: logo 40 (raio 12), título, busca e ⋮
(ícones brancos de 24) à direita. Chips em y = 116. A lista começa 40 acima do fim do gradiente; ao rolar o gradiente
encolhe até ficar só barra + chips.

As curvas, em coordenadas da tela de 412 de largura (x escala com a largura; y desloca pela barra de status real):
```
M -30 70  C 40 20 100 120 180 70  C 260 20 320 0 440 70
M 200 186 C 260 126 320 226 440 146
M -20 176 C 40 136 80 206 140 166
```

## Mensagens de erro
Formato `O que houve · o que fazer`, curtas, no cartão/linha; detalhes técnicos (URL, HTTP, hora) só no expandido, com
"Copiar erro". Exemplos: `Sem internet`, `Limite do GitHub atingido · libera às 14:40`,
`Assinatura diferente · desinstale antes`.
