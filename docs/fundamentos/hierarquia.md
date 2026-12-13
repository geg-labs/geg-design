# Hierarquia visual

Hierarquia é o que a pessoa vê primeiro, segundo e terceiro. Ela vale para qualquer composição, de um painel a uma
tela de foco. A ordem dos elementos é decisão do produto (veja [direção de arte](../guias/direcao-de-arte.md)).

## Ferramentas, da mais forte à mais sutil
1. **Tamanho**: o principal é muito maior que o resto. Um número ou título em `--geg-tam-display` organiza a tela sozinho.
2. **Posição e espaço**: o que tem mais espaço em volta pesa mais.
3. **Peso e família**: `--geg-peso-titulo`, `--geg-fonte-numeros` para valores.
4. **Cor**: `texto` contra `texto-2`; a cor da marca em um ponto só.
5. **Superfície**: um cartão ou fundo diferente. É a ferramenta mais pesada visualmente; use pouco.

## Regras
| Nível | Quantos por tela | Exemplos |
|---|---|---|
| Principal | 1 | `Botao` primário, o número da tela, o título da peça |
| Apoio | Alguns | `Botao` tonal, `Etiqueta tom="primaria"`, subtítulos |
| Fundo | Muitos | `Botao` fantasma, `texto-2`, `Etiqueta` neutra, divisórias |

- Cor funcional (`sucesso`, `erro`…) só para estado, nunca para decorar.
- Num gráfico, destaque **um** elemento (hoje, a série atual); o resto fica em tom de contexto.
- `forma.redundancia: 'enxuto'`: corte o que o contexto já diz ("Minutos" no título → só "54" no valor).
- Se tudo está em cartões iguais, nada tem hierarquia. Tire caixas antes de acrescentar ênfase.
- Telas largas (`forma.composicaoDesktop`: grade, lista + detalhe ou colunas) são orientação para o produto, não um layout imposto.
