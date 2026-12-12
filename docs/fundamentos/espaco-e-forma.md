# Espaço e forma

| Campo | Valores | O que muda |
|---|---|---|
| `forma.raio` | `reto` · `equilibrado` · `suave` | Raio de controle, campo, cartão, chip, etiqueta |
| `forma.densidade` | `compacta` · `padrao` · `confortavel` | Altura de controle (40 no padrão), margem (16), vão (10), linha de lista (56), linha de tabela (40), alvo de toque (44) |
| `forma.superficie` | `contornada` · `elevada` · `plana` | Borda ou sombra dos cartões |
| `forma.agrupamento` | `cartao` · `hibrido` · `lista` | Grupo e Cartao como cartão ou lista corrida |

Web: `--geg-margem`, `--geg-vao`, `--geg-altura-controle`, `--geg-raio-cartao`… Native: `useTema().densidade`, `.raio`.

## Larguras
| Nome | A partir de | Estrutura |
|---|---|---|
| compacta | 0 | Navegação inferior |
| média | 600 | Trilho lateral (ícones) |
| expandida | 1024 | Lateral com nomes; conteúdo até 1180 |
| ampla | 1440 | Igual, com mais margem |

Na web, `Estrutura` usa container queries: responde à largura do contêiner, não da janela (funciona dentro de painéis).

## Regras
- Use `--geg-margem` nas bordas da tela e `--geg-vao` entre blocos. Não invente espaçamentos.
- Alvo de toque mínimo: 44. Botões e itens já garantem.
- Sem rolagem lateral em 360 px.
