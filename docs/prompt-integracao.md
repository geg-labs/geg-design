# Prompt de integração

Copie o bloco abaixo e mande para o agente (Claude Code ou outro) do app que vai adotar o design system.
Troque o que está entre `<>`. O agente faz a integração sozinho e para nos pontos de decisão.

---

```md
Vamos adotar o GEG Labs Design System neste app.

Repositório: https://github.com/geg-labs/geg-design (versão <1.0.0>)
Plataforma deste app: <web (Vite/Next) | Expo>
Nível de aderência: <Base | Estrito | Livre> (README do design system explica)
Perfil do produto: <cole aqui o JSON exportado do playground, ou "crie com geg-ds init --marca #RRGGBB">

Antes de codar, leia nesta ordem e não pule:
1. https://github.com/geg-labs/geg-design/blob/main/AGENTS.md
2. https://github.com/geg-labs/geg-design/blob/main/docs/catalogo.md
3. docs/guias/projeto-novo.md (app sem UI) ou docs/guias/migrar-projeto.md (app com UI). Se for Expo, também docs/guias/expo.md.
4. docs/antipadroes.md

Faça:
1. Salve o perfil como `geg.perfil.json` na raiz e rode `npx geg-ds check` (depois de instalar). Erros de contraste: me mostre antes de seguir.
2. Instale os pacotes pelas URLs de GitHub Releases da versão acima (todos na mesma versão).
3. Carregue as fontes de `fontesNecessarias(perfil)` (web) ou `familiasNecessarias(tema)` (Expo).
4. Ponha `GegProvider` (+ `NotificacoesProvider`) na raiz e `Estrutura` com a navegação.
5. Migre uma tela por vez, pela ordem do guia de migração. A cada tela: claro, escuro, 360 px e movimento reduzido.
6. Componentes que só este app tem: siga docs/guias/componente-do-produto.md (compor, só papéis de cor, respeitar `reduzido`). Coloque-os em `src/ui/`.
7. Atualize o CLAUDE.md/AGENTS.md deste app com a seção "Design" (modelo no README do design system), o nível e as diferenças.

Não faça:
- Não copie código da biblioteca para dentro do app nem importe de `dist/`.
- Não use hex soltos, fontes ou espaçamentos fora do tema.
- Não use nada de `/experimental` sem eu pedir.
- Não mude o design system. Se faltar algo genérico, anote numa lista "pedidos ao design system" e siga com uma composição local.

Ao terminar, me mande: telas migradas, componentes locais criados, pedidos ao design system, avisos do `geg-ds check`, e o que não deu para verificar (ex.: aparelho real).
```
