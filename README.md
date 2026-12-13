# GEG Labs Design System · A · Laboratório

Biblioteca de UI comum dos apps e sites da geg-labs, para **React (web)** e **React Native / Expo**.
Cada produto tem um **perfil** (`geg.perfil.json`) com a sua cor, forma, tipografia, cobrinha, movimento e gráficos.
O perfil é montado no playground, exportado e lido direto pela biblioteca.

| | |
|---|---|
| Playground | `pnpm playground` (ou o build em `apps/playground/dist`) |
| Agentes | [AGENTS.md](AGENTS.md) · [llms.txt](llms.txt) |
| Componentes | [docs/catalogo.md](docs/catalogo.md) |
| Documentação | [docs/](docs/README.md) |
| Figma | https://www.figma.com/design/ZVnuHxZBYCavzsDaWTqVX5 |

## Pacotes
| Pacote | Para |
|---|---|
| `@geg-labs/core` | Perfil (tipos, validação, migração v1→v2, presets), temas claro/escuro, movimento, cobrinha, ícones, gráficos, CLI `geg-ds` |
| `@geg-labs/react` | Componentes web e `styles.css` (variáveis `--geg-*`, sem CSS-in-JS) |
| `@geg-labs/native` | Componentes Expo / React Native (`Animated` + `react-native-svg`, sem Reanimated) |
| `@geg-labs/fonts` | Fontes web (woff2 variáveis, latin + latin-ext) |

## Instalar
As versões saem como `.tgz` em [GitHub Releases](https://github.com/geg-labs/geg-design/releases). Troque `1.0.0` pela versão.

```bash
V=1.0.0; R=https://github.com/geg-labs/geg-design/releases/download/v$V
npm i $R/geg-labs-core-$V.tgz $R/geg-labs-react-$V.tgz $R/geg-labs-fonts-$V.tgz
```

```tsx
import '@geg-labs/react/styles.css';
import '@geg-labs/fonts/jakarta.css';
import '@geg-labs/fonts/nunito.css';
import perfil from './geg.perfil.json';
import { GegProvider, Botao } from '@geg-labs/react';

<GegProvider perfil={perfil}><Botao>Começar</Botao></GegProvider>
```

Expo e o passo a passo completo: [docs/guias/projeto-novo.md](docs/guias/projeto-novo.md) e [docs/guias/expo.md](docs/guias/expo.md).

## Princípios
1. **Puxa do logo.** Gradiente da marca e a **cobrinha** (faixas orgânicas) são a assinatura: cabeçalho, ícone e progresso. Não espalhe pela tela.
2. **Vocabulário, não layout.** O design system dá cor, tipo, forma, movimento e componentes. Composição e direção de arte são de cada produto; as telas do playground só demonstram.
3. **Pílulas e tons, não bordas.** Ações preenchidas ou tonais.
4. **Claro e escuro sempre.** Todo papel de cor tem os dois valores, gerados da cor da marca.
5. **Movimento curto e com propósito**, e sempre com versão reduzida.
6. **Sem dependências à toa.** CSS com variáveis na web; `Animated` e SVG no nativo.
7. **Texto em português, curto e direto.** Erros no formato `O que houve · o que fazer`.

## Para que serve e quanto seguir
É o **ponto de partida** de cada app: o MVP nasce com este visual, o que dá a todos o mesmo ar de família. Depois,
cada app pode seguir o seu caminho. Cada projeto declara no `CLAUDE.md` (ou `AGENTS.md`) quanto segue:

| Nível | No MVP | Depois do MVP |
|---|---|---|
| **Base** (padrão) | sai igual ao guia | o perfil e componentes do produto podem mudar; registre as diferenças no projeto |
| **Estrito** | igual ao guia | mudança visual vai primeiro para o design system |
| **Livre** | só inspiração | tudo é do projeto |

```md
## Design
GEG Labs Design System (https://github.com/geg-labs/geg-design), nível **Base**, versão 1.x.
Perfil: geg.perfil.json. Componentes do produto: src/ui/. Direção: <finalidade; composição principal; o que evita>. Diferenças: <o que mudou e por quê>.
```

O que vale manter mesmo quando o app diverge: os princípios, o **ícone de app** no estilo da casa e os **nomes dos papéis de cor**.

A GEG Store (Kotlin) é **Estrito** e consome os tokens gerados (`geg-ds android`). A especificação dela está em [docs/legado/](docs/legado/tokens.md).

## Estável e experimental
Estável é o que um produto adotou; tem garantia de semver. Experimental fica em `@geg-labs/*/experimental`
(linguagens de gráfico editorial, técnico e bloco; alternativas de movimento) ou no laboratório
([labs/exploracao-2026-12.html](labs/exploracao-2026-12.html)). Nada foi apagado. O que cada campo do perfil faz de
fato está em [docs/referencia/perfil.md](docs/referencia/perfil.md).

## Desenvolvimento
```bash
pnpm i
pnpm verificar      # build, tipos e testes de todos os pacotes
pnpm playground     # playground em http://localhost:5173
pnpm gerar          # regenera docs, schema, tokens.css, colors.xml e variáveis do Figma
pnpm changeset      # descreve a mudança para a próxima versão
```

Estrutura: `packages/` (biblioteca), `apps/playground`, `examples/web`, `examples/expo`, `docs/`, `labs/`.
`web/`, `android/` e `figma/` têm os tokens da GEG Store gerados pelo core.
