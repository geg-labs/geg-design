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
2. https://github.com/geg-labs/geg-design/blob/main/docs/guias/direcao-de-arte.md
3. https://github.com/geg-labs/geg-design/blob/main/docs/catalogo.md
4. docs/guias/projeto-novo.md (app sem UI) ou docs/guias/migrar-projeto.md (app com UI). Se for Expo, também docs/guias/expo.md.
5. docs/antipadroes.md

Faça:
0. Antes de codar telas, proponha a direção de arte deste app em 3 a 5 linhas: finalidade, composição principal de cada tela importante (foco, lista, leitura, mídia, ferramenta, painel…), o que o app evita, e as peças próprias. Me mostre e espere meu ok. As telas do playground e dos exemplos só demonstram componentes; não as reproduza. App com UI existente: preserve a composição atual e troque o vocabulário (tokens e componentes), salvo se eu pedir outra coisa.
1. Salve o perfil como `geg.perfil.json` na raiz e rode `npx geg-ds check` (depois de instalar). Erros de contraste: me mostre antes de seguir.
2. Instale os pacotes pelas URLs de GitHub Releases da versão acima (todos na mesma versão).
3. Carregue as fontes de `fontesNecessarias(perfil)` (web) ou `familiasNecessarias(tema)` (Expo).
4. Ponha `GegProvider` (+ `NotificacoesProvider`) na raiz e `Estrutura` com a navegação.
5. Migre uma tela por vez, pela ordem do guia de migração. A cada tela: claro, escuro, 360 px e movimento reduzido.
6. Componentes que só este app tem: siga docs/guias/componente-do-produto.md (compor, só papéis de cor, respeitar `reduzido`). Coloque-os em `src/ui/`.
7. Atualize o CLAUDE.md/AGENTS.md deste app com a seção "Design" (modelo no README do design system): nível, direção de arte combinada e diferenças.

Não faça:
- Não copie código da biblioteca para dentro do app nem importe de `dist/`.
- Não use hex soltos, fontes ou espaçamentos fora do tema.
- Não use nada de `/experimental` sem eu pedir.
- Não monte painel com KPIs, grade de cards ou cabeçalho com gradiente por padrão; só se a direção combinada pedir.
- Não mude o design system nem copie código dele. Se faltar algo, ou algo não funcionar, siga com uma composição local e abra uma issue em https://github.com/geg-labs/geg-design/issues/new/choose (modelos "Pedido" e "Problema"), dizendo o app, a versão e o contorno usado.

Ao terminar, me mande: telas migradas, componentes locais criados, links das issues abertas, avisos do `geg-ds check`, e o que não deu para verificar (ex.: aparelho real).
```
