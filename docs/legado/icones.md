> **Legado.** Guia "A · Laboratório" escrito para a GEG Store (Kotlin, views programáticas), antes da biblioteca.
> Continua valendo como especificação da GEG Store. Para apps novos, use a biblioteca e [docs/](../README.md).

# Ícones

## Ícones de interface
Traço de 2 (na grade de 24), pontas e junções arredondadas, sem preenchimento (exceto o alerta), estilo
[Lucide](https://lucide.dev). Tamanhos 16 / 20 / 22 / 24. Cor = a do texto ao lado.

No Figma ficam em **Fundamentos → Ícones** como componentes `ic/*`:
`download`, `upload`, `check`, `close`, `refresh`, `chevron-down`, `search`, `more`, `list`, `settings`, `external`,
`copy`, `trash`, `history`, `arrow-left`, `plus`, `lock`, `flask` e `alerta` (triângulo preenchido com `!`, usado em `erro`).

- **Android**: desenhados com `Path` numa view própria (`Glyph` na GEG Store), sem `VectorDrawable` de biblioteca.
- **Web**: SVG inline com `stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  pode usar o pacote Lucide se o projeto já tiver build.

Se faltar um ícone, use o equivalente do Lucide e adicione-o ao Figma.

## Ícone de app
Mesmo estilo do logo da geg-labs: quadrado com **gradiente diagonal**, faixas onduladas brancas a 8–10%, sombra longa
a 10% e um **glifo branco** no centro que diz o que o app faz. Cada app tem a sua cor; a GEG Store é o carrinho verde.

- Android: ícone adaptativo em `mipmap-*` (fundo + frente) e versão **monocromática** para os ícones temáticos.
- Web: `favicon.svg` + `apple-touch-icon.png` (180) e manifest com 192/512.
- Na loja, o app aparece com o ícone real se instalado; senão `icon.png` na raiz do repo; senão o
  **Ícone de app** reserva (gradiente da casa + glifo).
- O arredondamento é decidido onde o ícone aparece (no cartão, raio 14 com 52).

**Em apps que mudaram de cor:** o gradiente acompanha a nova cor; o glifo branco e as faixas onduladas são o que mantém o ar de família.
