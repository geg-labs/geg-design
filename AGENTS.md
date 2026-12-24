# GEG Labs Design System: guia para agentes

Biblioteca de UI dos apps geg-labs para **React (web)** e **React Native / Expo**. Um perfil JSON por produto
(`geg.perfil.json`) define cor, forma, tipografia, movimento e gráficos; os componentes leem esse perfil.

## Leia nesta ordem (pare quando tiver o que precisa)
1. Este arquivo.
2. [docs/catalogo.md](docs/catalogo.md): todos os componentes, props, quando usar e evitar. Gerado do código.
3. O guia da tarefa:

| Para… | Leia |
|---|---|
| Começar um app novo | [docs/guias/projeto-novo.md](docs/guias/projeto-novo.md) |
| Migrar um app existente | [docs/guias/migrar-projeto.md](docs/guias/migrar-projeto.md) |
| Expo / React Native | [docs/guias/expo.md](docs/guias/expo.md) |
| Decidir a composição e a direção de arte | [docs/guias/direcao-de-arte.md](docs/guias/direcao-de-arte.md) (leia antes de montar telas) |
| Montar uma tela | [docs/guias/compor-telas.md](docs/guias/compor-telas.md) e [docs/fundamentos/hierarquia.md](docs/fundamentos/hierarquia.md) |
| Seguir as escolhas já aprovadas da casa | [docs/fundamentos/estilo-geg.md](docs/fundamentos/estilo-geg.md) |
| Criar um componente do produto | [docs/guias/componente-do-produto.md](docs/guias/componente-do-produto.md) |
| Gráficos e tabelas | [docs/fundamentos/dados.md](docs/fundamentos/dados.md) |
| Campos do perfil | [docs/referencia/perfil.md](docs/referencia/perfil.md) (gerado) e [docs/guias/perfil.md](docs/guias/perfil.md) |
| Atualizar a versão | [docs/guias/atualizar-versao.md](docs/guias/atualizar-versao.md) |
| Saber o que não fazer | [docs/antipadroes.md](docs/antipadroes.md) |
| Ver a integração funcionando | [examples/web](examples/web) e [examples/expo](examples/expo) (mostram a instalação e os componentes, não um layout a copiar) |

## Regras que não mudam
0. **O design system é vocabulário, não layout.** Não copie as telas do playground nem dos exemplos. Não faça painel, grade de cards ou cabeçalho com gradiente por reflexo: decida a composição pela finalidade do produto ([direção de arte](docs/guias/direcao-de-arte.md)).
1. **Um `GegProvider` na raiz**, com o perfil do produto. Nunca passe `PRESETS.x`: use `PRESETS.x.perfil`.
2. **Use os componentes da biblioteca** antes de criar qualquer um. Se faltar, componha com eles (guia de componente do produto).
3. **Cor só por papel.** Web: `var(--geg-<papel>)`. Native: `useTema().cores['<papel>']`. Nunca hex no código do app.
4. **Sem texto fixo nos componentes da biblioteca**: rótulos vêm por props, em português, curtos e diretos.
5. **Acessibilidade é obrigatória.** Todo `BotaoIcone` tem `rotulo`. Gráfico tem `titulo`. Campo tem `rotulo` visível.
6. **Movimento reduzido**: componentes já respeitam. No código do app, cheque `useGeg().reduzido` antes de animar.
7. **Experimental só de `/experimental`** e só se o perfil pedir. Não promova nada para estável no app.
8. **Fontes**: carregue as de `fontesNecessarias(perfil)` (web: `@geg-labs/fonts/<chave>.css`; Expo: `familiasNecessarias(tema)`).
9. **Não edite** `docs/catalogo.md` nem `docs/referencia/perfil.md` à mão: rode `pnpm gerar`.
10. **Faltou algo ou quebrou?** Contorne no app e abra uma issue aqui (modelos "Pedido" e "Problema"). Não edite a biblioteca nem copie código dela para o app.

## Instalação (resumo)
Pacotes em GitHub Releases (`.tgz`). Web: `core`, `react`, `fonts`. Expo: `core`, `native` + `react-native-svg`.
Comandos exatos em [docs/guias/projeto-novo.md](docs/guias/projeto-novo.md).

## Pacotes
| Pacote | O que tem |
|---|---|
| `@geg-labs/core` | Perfil (tipos, validação, migração, presets), temas, movimento, cobrinha, ícones, cenas de gráfico, CLI `geg-ds` |
| `@geg-labs/react` | Componentes web + `styles.css` |
| `@geg-labs/native` | Componentes React Native / Expo (Animated + react-native-svg) |
| `@geg-labs/fonts` | Fontes web (woff2) |

## Trabalhando neste repositório
`pnpm i` → `pnpm verificar` (build, tipos, testes). Playground: `pnpm playground`. Mudou catálogo ou perfil: `pnpm gerar`.
Mudança publicada precisa de changeset (`pnpm changeset`). Detalhes em [CLAUDE.md](CLAUDE.md).
