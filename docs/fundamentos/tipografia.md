# Tipografia

| Campo do perfil | Valores | Efeito |
|---|---|---|
| `tipografia.texto` | `jakarta` (padrão), `inter`, `nunito`, `sistema` | Família de todo o texto |
| `tipografia.numeros` | `igual` (padrão), `mono`, `serifa`, `archivo` | Números de Kpi, tabelas e valores |
| `tipografia.pesos` | `atual`, `leve`, `mais-leve` | Peso de título, item, botão |
| `tipografia.hierarquia` | `atual`, `secoes`, `ampla` | Tamanhos de título e seção |

Os gráficos usam a fonte da linguagem: Orgânico usa **Nunito** nos rótulos e números.

## Carregar as fontes
`fontesNecessarias(perfil)` diz quais carregar (ex.: `['jakarta', 'nunito']`).

- **Web:** `import '@geg-labs/fonts/jakarta.css'` para cada chave (ou `todas.css`). Os arquivos são woff2 variáveis, com `font-display: swap`.
- **Expo:** `@expo-google-fonts/<familia>` + `useFonts`. `familiasNecessarias(tema)` (de `@geg-labs/native`) lista os nomes exatos, como `PlusJakartaSans_700Bold`. Cada peso é uma família no nativo; a biblioteca não usa `fontWeight` com fonte carregada.
- `sistema`: nada a carregar.

## Escala (densidade padrão)
Corpo 14 · item 15 · meta 12,5 · seção 13 (maiúsculas, `texto-2`) · título 21 · título grande 28 · display 34 · legenda 12.
Densidade compacta e confortável escalam tudo junto. Números usam `font-variant-numeric: tabular-nums`.
