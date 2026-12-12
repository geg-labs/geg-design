# Dados e gráficos

O core calcula uma **cena** (formas, textos, alvos de toque, legenda, descrição e tabela). Web e native só desenham.
Por isso um gráfico é igual nas duas plataformas.

## Linguagens
| Linguagem | Estado | Caráter |
|---|---|---|
| `organico` | **estável** (escolhida) | Curvas monótonas, traço grosso, área suave, grade em pontos, Nunito, paleta terra/musgo |
| `editorial` | experimental | Serifa, linhas finas |
| `tecnico` | experimental | Mono, grade completa, todos os pontos |
| `bloco` | experimental | Barras grossas, Archivo |

As experimentais funcionam (`useViz('tecnico')` ou o perfil), sem garantia de semver.

## Qual gráfico
| Pergunta | Componente |
|---|---|
| Como evoluiu? (atual × anterior) | `GraficoLinha` |
| Quanto em cada dia/categoria? | `GraficoBarras` (destaca o último ou `destaque`) |
| Quem lidera? | `GraficoRanking` |
| Qual a composição? (≤ 5 partes) | `GraficoRosca` |
| Estou no ritmo da meta? | `GraficoMeta` (real × esperado) |
| Constância no mês | `CalendarioMes` (grade macia, número do dia, sequência) |
| Constância no ano | `CalendarioLongo` |
| Tendência num cartão | `Kpi serie` / `MiniGrafico` |
| Valores exatos, ordenar, selecionar | `Tabela` (web) |

## Paletas
Os gráficos **não** usam a cor da marca: usam paletas próprias, conferidas para 3:1 sobre a superfície nos dois temas.
Categóricas: `tinta`, `atelie`, `sinal`, `terra`. Sequenciais: `petroleo`, `musgo`, `ambar`, `violeta`, `aurora`, `grafite`. Divergentes: `azul-laranja`, `petroleo-magenta`, `verde-roxo`.

### Dívida conhecida: paleta Terra e daltonismo
Na `terra` (padrão do Orgânico), o verde (150°) e o laranja (45°) ficam a só ~0,027 de distância OKLab sob
deuteranopia. Na prática, quem tem deuteranopia não separa essas duas séries pela cor. Mitigações já ativas:
- a série de comparação é **pontilhada**, então atual × anterior não depende de cor;
- legenda com forma diferente (traço × ponto) e tabela acessível em todo gráfico.

Se houver 3 ou mais séries que só a cor distingue, use `visualizacao.paletas.categorica: 'atelie'`.
O teste `viz.test.ts` registra esse limite e falha se piorar.

## Acessibilidade
- `titulo` vira o nome; `descricao` (gerada) resume a tendência para leitores de tela.
- Cada ponto ou barra é um alvo focável (web: setas do teclado; native: toque + `accessibilityLabel`).
- Na web, "Ver dados" abre a tabela com os valores.
- Com movimento reduzido, sem animação de desenho.

## Formatação
Números em pt-BR sem depender de `Intl` (`formatarNumero`): `1.500`, `1.234,5`. Unidade por `dados.unidade`.
