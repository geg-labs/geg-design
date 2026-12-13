# Migrar um projeto existente

Migre aos poucos. A biblioteca convive com o CSS e os componentes antigos.

Migrar é trocar o **vocabulário** (tokens e componentes), não a **composição**. Mantenha a estrutura de telas que o app já tem, a menos que redesenhá-la seja o objetivo; nesse caso, comece pela [direção de arte](direcao-de-arte.md).

## 1. Perfil a partir do que existe
- Tem um JSON do playground antigo (`geg-labs/produto@1`)? `npx geg-ds init --de antigo.json` migra para v2.
- Senão, use a cor principal do app: `npx geg-ds init --marca "#RRGGBB"`, e ajuste no playground até ficar parecido.
- Cores que precisam bater exatamente com a marca: `marca.sobrescrever` (rode `geg-ds check` depois).

## 2. Instale e envolva a raiz
Instale (veja [projeto-novo.md](projeto-novo.md)) e coloque o `GegProvider` na raiz. Na web, ele só define variáveis e
uma classe: nada muda até você usar os componentes ou as variáveis.

## 3. Troque por ordem de impacto
1. **Tokens:** troque hex soltos por `var(--geg-<papel>)` (web) ou `useTema().cores` (native). Mapa comum:
   fundo da página → `fundo`; cartão → `superficie`; texto cinza → `texto-2`; botão principal → `primaria`/`sobre-primaria`;
   bordas → `contorno`; vermelho → `erro`.
2. **Botões, campos, seleção:** `Botao`, `Campo`, `Selecao`, `Interruptor`, `Caixa`.
3. **Estrutura:** `Estrutura` + `Cabecalho` + `Conteudo`; listas em `Grupo`/`Item`.
4. **Feedback:** `Alerta`, `Dialogo`, `useNotificacao`.
5. **Dados:** `Kpi`, gráficos, `Tabela`.

Uma tela por vez, testando claro, escuro e 360 px a cada uma.

## 4. O que fica do app
Componentes do domínio ficam no app, compostos com os da biblioteca (veja [componente-do-produto.md](componente-do-produto.md)).
Não copie código da biblioteca para dentro do app; se faltar algo genérico, peça no repositório do design system.

## 5. Limpe
- Remova tokens e componentes antigos que ficaram sem uso.
- Atualize o `CLAUDE.md`/`AGENTS.md` do app com o nível e as diferenças.

## Apps Kotlin (ex.: GEG Store)
Não usam os componentes. Gere os recursos do perfil: `npx geg-ds android geg.perfil.json -o app/src/main/res`
(`colors.xml`, `values-night/colors.xml`, `dimens.xml`). A especificação visual está em [docs/legado](../legado/componentes.md).
