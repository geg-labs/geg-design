# Changesets

Toda mudança que o consumidor percebe precisa de um changeset: `pnpm changeset`, escolha patch/minor/major e escreva
uma linha em português. Os quatro pacotes andam juntos (mesma versão).

Ao entrar na `main`, o workflow de release abre o PR "Versão" com os changelogs. Ao mesclar esse PR, ele cria a tag
`vX.Y.Z` e o GitHub Release com os `.tgz`.
