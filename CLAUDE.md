# geg-design: contexto para o Claude

Monorepo do GEG Labs Design System ("A · Laboratório"). Para **usar** a biblioteca, leia [AGENTS.md](AGENTS.md).
Este arquivo é para quem **mantém** o design system.

- Texto em português, curto e direto. Nomes de componentes e props em português (`aoPressionar`, `rotulo`, `variante`).
- `packages/core` é a fonte única: cores, escalas, movimento, cobrinha, cenas de gráfico, catálogo e mapa de implementação.
  Web e native só desenham. Regra nova de layout ou cor vai para o core, não para um renderizador.
- Gerados (não edite à mão; rode `pnpm gerar`): `docs/catalogo.md`, `docs/referencia/perfil.md`,
  `packages/core/schema/perfil-2.json`, `web/tokens*.css`, `android/geg-store/*`, `figma/variaveis-geg-store.json`.
  Um teste falha se os docs gerados estiverem desatualizados.
- Componente novo: entrada em `CATALOGO` (core) → implementação web e native → teste nas duas → exemplo no playground.
  Os testes de cada pacote conferem que ele exporta tudo o que o catálogo diz.
- Estável x experimental: o que um produto adotou é estável. O resto fica em `/experimental` ou em `labs/`, sem ser apagado.
  Campo de perfil que a biblioteca não aplica precisa de entrada em `IMPLEMENTACAO` (orientação ou laboratório).
- Antes de commitar: `pnpm verificar`. Mudança visível ao consumidor: `pnpm changeset`.
- Figma: https://www.figma.com/design/ZVnuHxZBYCavzsDaWTqVX5 (plano Starter). Mudou token ou componente: atualize o Figma
  ou registre a pendência. As variáveis saem de `geg-ds figma`.
- GEG Store (`geg-labs/geg-store`, Kotlin) não usa os componentes: consome `colors.xml`/`dimens.xml` de `geg-ds android`.
  Sua especificação antiga está em `docs/legado/`.
- `labs/exploracao-2026-12.html` é o registro da exploração. Não é mantido.
