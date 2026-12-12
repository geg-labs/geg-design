# Hierarquia visual

Uma tela típica, de cima para baixo:

1. **Cabeçalho** (`Cabecalho`): título, subtítulo, até 2 ações em ícone, e filtros (`Chip`) se houver. Cobrinha aqui.
2. **Resumo** (`Kpi` em `.geg-kpis`): 2 a 4 números. O mais importante primeiro.
3. **Seções** (`TituloSecao` + `Grupo`/`Cartao`): cada seção responde a uma pergunta. O título da seção diz o assunto; os itens não repetem.
4. **Detalhe** (gráficos, tabelas): depois do resumo, nunca antes.

## Ênfase
| Nível | Use |
|---|---|
| 1 por tela | `Botao` primário, `Cartao tom="destaque"` |
| Algumas | `Botao` tonal, `Etiqueta tom="primaria"`, valor de `Kpi` |
| Muitas | `Botao` fantasma, texto `texto-2`, `Etiqueta` neutra |

- Cor funcional (`sucesso`, `erro`…) só para estado, nunca para decorar.
- Num gráfico, destaque **um** elemento (hoje, a série atual); o resto fica em tom de contexto.
- `forma.redundancia: 'enxuto'`: corte o que o contexto já diz ("Minutos" no título → só "54" no valor).
- Telas largas (`forma.composicaoDesktop`): `grade` (cartões em colunas), `detalhe` (lista + painel) ou `colunas`. É orientação: monte com CSS grid ou `flexDirection`.
