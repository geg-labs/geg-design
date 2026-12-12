# Plano de consolidação: GEG Labs Design System

Proposta para aprovação. Nada foi implementado ainda, e os demais apps não serão tocados nesta etapa.

## 1. Auditoria do que existe

### Onde está hoje

| Local | Conteúdo | Situação |
|---|---|---|
| `geg-design` (repo) | `README.md`, `tokens.md`, `componentes.md`, `movimento.md`, `icones.md`, `web/tokens.css` | Guia "A · Laboratório", aprovado antes do playground. |
| Playground (artefato) | Um HTML de 350 KB, 2.200 linhas, 9 abas | Tudo o que foi explorado. Implementações em strings HTML, sem componentes reais. |
| Figma | Variáveis (1 modo por coleção) e componentes básicos | Fonte visual, sincronizada à mão. |
| GEG Store | Kotlin, views programáticas | Referência Estrito. **Não é React**: vai consumir tokens gerados, não componentes. |

### Inventário do playground

**Tokens e temas**
- Motor de cor OKLCH que gera claro e escuro a partir da cor da marca:
  - 41 papéis semânticos em 4 grupos: neutros, marca, cabeçalho e ícone, funcionais;
  - sobrescritas manuais por tema;
  - checagem de contraste.
- Opções de produto:
  - neutros (tingidos / fixos);
  - raio (3 níveis);
  - densidade (3);
  - superfície (contornada / elevada);
  - cabeçalho (expressivo / tonal / neutro);
  - cobrinha (posição × intensidade × escala);
  - fonte (Jakarta, Inter, Nunito, sistema);
  - ícone do app (12 glifos);
  - 4 presets, entre eles GEG Store.
- Refinamentos:
  - pesos;
  - hierarquia;
  - agrupamento (cartão / lista / divisória);
  - redundância;
  - composição desktop;
  - cabeçalho no desktop;
  - onde aparecem ondas.

**Componentes** (16 grupos da galeria)

| Grupo | Peças |
|---|---|
| Botões | 5 ênfases, 3 tamanhos, estados |
| Campos | Texto, seleção, busca |
| Seleção | Caixa, rádio, interruptor, segmentos, chips |
| Status | Etiquetas e status |
| Retorno | Alertas, diálogo, menu, dica, aviso rápido |
| Navegação | Barra inferior, trilho, barra lateral, abas |
| Conteúdo | Listas, cartões |
| Progresso | Barra, onda, anel, esqueleto |
| Dados densos | Tabela |
| Outros | Estado vazio, cabeçalho com cobrinha, ícone de app |

**Movimento**
- 3 perfis (Preciso, Equilibrado, Expressivo), com tokens de duração, curva, deslocamento, escala, cascata e versão reduzida.
- 24 grupos de animação, cada um com 2 a 5 alternativas e seleção múltipla. O primeiro item escolhido é o padrão.
  - Identidade: progresso, indeterminado, esqueleto, abertura, sucesso, circular, áudio, cabeçalho.
  - Microinterações: botão, campo, interruptor, caixa, abas, navegação, seleção, diálogo, menu, painel, expansão, aviso, lista.
  - Dados: tabela, linha, barras.

**Visualização de dados**
- Núcleo:
  - escalas e marcas de eixo;
  - curvas reta / monótona / degrau;
  - formatação pt-BR;
  - paletas categóricas, sequenciais e divergentes independentes da marca;
  - simulação de daltonismo.
- 4 linguagens: Editorial, Orgânico, Técnico, Bloco.
- 18 tipos de gráfico, 6 arranjos de indicadores e 6 estados.
- Dicas por linguagem, entrada e atualização animadas, versões compacta e detalhada.

**Exportação**
- JSON `geg-labs/produto@1` e CSS de variáveis.
- `colors.xml` para Android e variáveis para o Figma.
- Importar e salvar perfis localmente.

### Duplicações e inconsistências

| # | Problema | Consolidação |
|---|---|---|
| 1 | **Três sistemas de gráfico.** Gráficos da rodada anterior (`dLine`/`dBars`/`dPie`), demos de movimento (`lineHTML`/`barHTML`) e o laboratório novo (`v*`). | Um só módulo de visualização. As opções antigas (traço, pontos, grade, barra) viram propriedades dele. |
| 2 | **Curva Catmull-Rom** (`smooth`) ainda é usada em sparklines e nos gráficos antigos, e pode exagerar picos. | Sai. Ficam reta, monótona e degrau. |
| 3 | **Três sparklines** (`spark`, `dspark`, `vSpark`). | Uma `Sparkline`. |
| 4 | **Cinco geradores de onda / cobrinha** (`wave`, `waveIndet`, `wpath`, `snake`, `wavyBand`). | Um módulo de geometria da cobrinha, usado por progresso, cabeçalho, ícone e gráficos. |
| 5 | **Cores das séries derivadas da primária** em `dados.graficos.coresSeries`. Contradiz a regra nova. | Sai do perfil v2. Os gráficos usam as paletas da visualização. |
| 6 | **Densidade duplicada.** A tabela tem a própria (`dados.tabela.dens`) além da global. | A tabela herda a global, com sobrescrita opcional. |
| 7 | **"Onde aparecem ondas"** (refinamentos) e as alternativas com cobrinha (movimento) são duas listas para a mesma decisão. | Viram uma seção `cobrinha` no perfil: posição, intensidade, escala e usos. |
| 8 | **Fonte em dois lugares**: `fonte` do produto e fontes da visualização. | Seção `tipografia`: texto, números e números de gráfico. |
| 9 | **Cores em três lugares**: `tokens.md`, `tokens.css`, Figma. | Uma fonte, `@geg-labs/core`. CSS, docs, `colors.xml` e JSON de variáveis do Figma passam a ser gerados. |
| 10 | Textos fixos em pt/en dentro dos componentes. | Componentes sem texto fixo, só propriedades. Rótulos de acessibilidade com padrão pt-BR e sobrescrita. |
| 11 | O JSON v1 mistura escolhas e dados derivados (cores calculadas, `$schema` sem validação). | O perfil v2 guarda só escolhas. Tudo o que é derivado é calculado pela biblioteca, com migração automática v1 → v2. |

### Estável × experimental

Regra proposta:
- **Estável** é o que está no guia aprovado ou o que você aprovou depois de explorar.
- **Experimental** é o que existe como alternativa mas nenhum produto adotou.
- Experimental não é removido. Fica num ponto de importação separado (`/experimental`), fora da garantia de versão, e sobe para estável quando um app adota e passa pelos testes.

| Área | Estável | Experimental |
|---|---|---|
| Cor e temas | Motor OKLCH, 41 papéis, claro/escuro, sobrescritas, neutros, raio, densidade, superfície, cabeçalho | — |
| Cobrinha | Cabeçalho, ícone do app, onda de progresso, onda que assenta | Cobrinha no interruptor (textura, rastro), abas em onda, caixa em gota, foco em onda |
| Componentes | Os 16 grupos da galeria | Variantes só de refinamentos não escolhidos (ex.: pesos "mais leve") |
| Movimento | 3 perfis, tokens; a alternativa padrão de cada grupo | As demais alternativas de cada grupo, como `variant` |
| Visualização | Núcleo, paletas, Orgânico (com calendário mês + grade macia), estados, real × esperado | Editorial, Técnico, Bloco; calendário de pontos e corrente |

## 2. Arquitetura

Um monorepo, quatro pacotes, um playground e dois exemplos. Sem bibliotecas de terceiros de UI ou CSS-in-JS.

```
geg-design/                      ← este repositório, renomeado "GEG Labs Design System"
├─ packages/
│  ├─ core/       @geg-labs/core      TS puro, sem React: tokens, temas, perfil, movimento, cobrinha, ícones, visualização
│  ├─ react/      @geg-labs/react     Componentes web: DOM + CSS com variáveis + WAAPI
│  ├─ native/     @geg-labs/native    Componentes Expo: View/Text + Reanimated + react-native-svg
│  └─ fonts/      @geg-labs/fonts     Arquivos de fonte + carregadores (web @font-face, expo-font)
├─ apps/playground/                   Vite + React, consome @geg-labs/react (substitui o HTML)
├─ examples/web/                      Vite + React: app completo de exemplo
├─ examples/expo/                     Expo: o mesmo app de exemplo, nativo
├─ docs/                              Documentação para pessoas e agentes (progressiva)
├─ labs/exploracao-2026-12.html       O HTML atual, arquivado como registro (não é mantido)
├─ AGENTS.md · CLAUDE.md · llms.txt
└─ .changeset/ · .github/workflows/
```

### O que é compartilhado e o que não é

| Camada | Compartilhada (core) | Por plataforma |
|---|---|---|
| Tokens e temas | `createTheme(perfil)` → `{claro, escuro}` com todos os papéis, escalas de espaço, raio, tipo, sombra, movimento | Web: variáveis CSS. Native: objeto via contexto. |
| Receitas de componente | Tamanhos, alturas, paddings, cor por variante e estado como funções puras (`buttonRecipe(theme, {variant, size, state})`) | O desenho: `<button>` com CSS ou `Pressable` com `StyleSheet` |
| Movimento | Durações, curvas, molas e redução já resolvidas (`motion(perfil).enter.media`) | WAAPI/CSS × Reanimated; `prefers-reduced-motion` × `useReducedMotion` |
| Cobrinha e ícones | Geometria como string de caminho SVG, glifos | `<svg>` × `react-native-svg` |
| Visualização | Escalas, curvas e layout dos gráficos geram uma **cena** (lista de path/rect/text/line com atributos) | Um renderizador de cena de ~80 linhas por plataforma. Mira com mouse × pressionar e arrastar. |

Por que não usar react-native-web para tudo: perderia hover, teclado, CSS nativo e desempenho no desktop, e o nativo ficaria com cara de web. Compartilhar receitas, movimento e cena dá quase todo o ganho sem esse custo.

### Decisões técnicas

| Tema | Escolha |
|---|---|
| Gerenciador | pnpm workspaces. Quem consome pode usar npm, pnpm ou yarn. |
| Build | `tsup` (ESM + tipos). Sem bundler pesado. |
| Estilo web | Um `styles.css` com classes `geg-*` e variáveis `--geg-*`. Sem dependência de Tailwind ou CSS-in-JS; funciona em Vite e Next. |
| Native | `peerDependencies`: `react-native`, `react-native-svg`, `react-native-reanimated`, `expo-font`. Mínimo Expo SDK 52. |
| Tipos | TS estrito. Perfil com tipo + validador próprio + JSON Schema publicado (autocompletar no editor). |
| Versões | Changesets, os quatro pacotes na mesma versão. Semver vale para o que é estável; `/experimental` fica fora. Primeira versão `1.0.0`. |
| Releases | GitHub Actions: testes → versão → tag `vX.Y.Z` → GitHub Release com changelog → publicação. |
| Figma | Deixa de ser fonte. A biblioteca gera o JSON de variáveis para importar; os componentes do Figma ficam como referência visual. |
| GEG Store (Kotlin) | Recebe `colors.xml` e `dimens.xml` gerados do perfil (`npx geg-ds android perfil.json`). Não usa componentes React. |

## 3. Perfil de produto v2

Arquivo `geg.perfil.json` no app. A biblioteca lê esse arquivo direto (`createTheme(perfil)`), sem reinterpretar.

```jsonc
{
  "$schema": "https://geg-labs.github.io/geg-design/schema/perfil-2.json",
  "versao": 2,
  "nome": "Compasso",
  "marca": { "primaria": "#2563EB", "sobrescrever": { "claro": {}, "escuro": {} } },
  "neutros": "tingidos",
  "tipografia": { "texto": "jakarta", "numeros": "jakarta", "pesos": "atual", "hierarquia": "atual" },
  "cabecalho": { "estilo": "expressivo", "desktop": "alto" },
  "cobrinha": { "posicao": "atravessa", "intensidade": "media", "escala": "media", "usos": ["progresso", "cabecalho", "conquista"] },
  "forma": { "raio": "equilibrado", "densidade": "padrao", "superficie": "contornada", "agrupamento": "cartao" },
  "movimento": { "perfil": "equilibrado", "velocidade": 1, "intensidade": 1, "escolhas": { "interruptor": ["deslize"] } },
  "visualizacao": { "linguagem": "organico", "paletas": {}, "calendario": "mes", "calendarioLongo": "macio" },
  "tema": { "padrao": "sistema" },
  "icone": { "glifo": "music", "forma": "casa" }
}
```

- Só escolhas; nada calculado.
- Tudo é opcional, e o que faltar usa o padrão.
- O playground exporta exatamente esse arquivo, importa v1 e v2 (migração automática) e salva vários perfis.
- A biblioteca exporta `validarPerfil()`, que dá erros legíveis, e `migrarPerfil()`.

## 4. Documentação para agentes (progressiva)

Ordem de leitura: `AGENTS.md`, depois o índice, e só então o arquivo da tarefa. Cada arquivo é curto e autossuficiente.

```
AGENTS.md            ≤ 80 linhas: o que é, regras inegociáveis, mapa "para fazer X, leia Y"
CLAUDE.md            aponta para AGENTS.md + regras deste repositório (para quem mantém o DS)
llms.txt             índice em formato llms.txt
docs/
  catalogo.md        uma linha por componente: import, propriedades-chave, variantes, quando usar  (gerado)
  componentes/<Nome>.md   API completa, exemplos web + native, faça / não faça        (gerado + exemplos)
  fundamentos/       cor.md · tipografia.md · espaco-e-forma.md · hierarquia.md · cobrinha.md · movimento.md · visualizacao.md · acessibilidade.md
  guias/             compor-telas.md · projeto-novo.md · migrar-projeto.md · componente-do-produto.md · atualizar-versao.md · perfil.md
  antipadroes.md
  prompt-integracao.md    prompt pronto para mandar ao agente de outro app
```

O catálogo e a API são **gerados do código**: cada componente exporta um `meta` com propriedades, variantes e uso, e um script monta os `.md`. Assim a documentação não descola da implementação; um teste falha se descolar.

## 5. Fluxo em outro projeto

```bash
pnpm add @geg-labs/core @geg-labs/react @geg-labs/fonts      # web
npx expo install @geg-labs/core @geg-labs/native @geg-labs/fonts react-native-svg react-native-reanimated   # expo
npx geg-ds init            # cria geg.perfil.json (ou importa um exportado do playground)
```

```tsx
import perfil from './geg.perfil.json';
import { GegProvider, Button, Header } from '@geg-labs/react'; // ou '@geg-labs/native'
<GegProvider perfil={perfil} tema="sistema"> … </GegProvider>
```

Atualizar a versão: `pnpm up @geg-labs/*`, ler o changelog e rodar `npx geg-ds check`. O `check` valida o perfil e aponta o uso de APIs descontinuadas.

## 6. Qualidade

| Verificação | Como |
|---|---|
| Contraste | Teste que gera cada preset × claro/escuro e mais 24 cores de marca aleatórias, e confere todos os pares de texto (4,5:1) e de UI (3:1). |
| Acessibilidade web | Testing Library + axe em cada componente; navegação por teclado; foco visível. |
| Acessibilidade native | `@testing-library/react-native`: papéis, rótulos, estados (`accessibilityState`), alvos ≥ 44 pt. |
| Movimento reduzido | Testes de que, com redução, durações ≤ 150 ms e sem deslocamento, nas duas plataformas. |
| Tipos | `tsc --noEmit` em pacotes, playground e exemplos. |
| Regressão visual | Playwright tira capturas do playground (componentes × 3 presets × claro/escuro × celular/desktop) e compara com a base versionada. |
| Responsividade | Capturas em 360, 768 e 1440. Sem rolagem lateral. |
| Perfil | Ida e volta: exportar no playground → validar → `createTheme` → mesmos tokens. Migração v1 → v2 com perfis reais salvos. |
| Consistência entre plataformas | Teste de que web e native recebem as mesmas receitas e a mesma cena (core). Exemplo Expo exportado para web e capturado ao lado do exemplo web. |
| CI | GitHub Actions: lint, tipos, testes, build, regressão visual, em todo PR. |

Limite honesto: aqui não há simulador iOS ou Android. O nativo é validado por testes, tipos e Expo exportado para web. Um teste em aparelho fica com você antes da 1.0 final.

## 7. Fases

| Fase | Entrega | Verificação |
|---|---|---|
| 0 | Decisões abaixo | — |
| 1 | Estrutura do monorepo, `core`: tokens, temas, perfil v2 + migração, movimento, cobrinha, ícones, núcleo de visualização; geração de `tokens.css`, docs de tokens, `colors.xml`, variáveis do Figma | Testes de contraste, perfil, migração |
| 2 | `react`: provedor + componentes estáveis + experimentais | axe, teclado, tipos |
| 3 | `native`: os mesmos componentes | RNTL, tipos |
| 4 | Visualização: renderizadores de cena web e native, Orgânico estável, demais linguagens experimentais | Capturas, interação |
| 5 | Playground em React consumindo a biblioteca; HTML atual arquivado em `labs/` | Regressão visual, ida e volta do perfil |
| 6 | Exemplos web e Expo, documentação de agentes, prompt de integração | Exemplos compilam e rodam; docs gerados batem com o código |
| 7 | CI, changesets, release `v1.0.0` | Pipeline verde |

O trabalho é longo. Faço fase por fase, com commits na branch `claude/clever-wozniak-taid0s`, e aviso ao fim de cada uma.

## 8. Decisões que preciso de você

1. **Distribuição.** O repositório é privado. Opções:
   - **(a) GitHub Packages, privado:** cada app precisa de um token de leitura no `.npmrc` e no EAS. É a recomendação, se o código deve continuar fechado.
   - **(b) Tornar o repositório público e publicar no npm** como `@geg-labs/*`: mais simples de instalar, código aberto.
2. **Repositório.** Transformar o `geg-design` (recomendado: mantém histórico e guia) ou criar um novo.
3. **Experimentais.** Confirmar a regra da seção 1: só o que você aprovou é estável; o resto fica em `/experimental` sem ser removido.
