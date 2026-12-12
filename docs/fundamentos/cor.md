# Cor

## Como funciona
Uma cor de marca (`marca.primaria`) gera, em OKLCH, os temas claro e escuro com **48 papéis**. Use sempre o papel, nunca o hex.

| Grupo | Papéis |
|---|---|
| Neutros | `fundo` `superficie` `superficie-2` `texto` `texto-2` `contorno` `contorno-forte` `borda-controle` `neutro-tonal` `esqueleto` `trilho` `interruptor-off` |
| Marca | `primaria` `primaria-hover` `primaria-pressionada` `sobre-primaria` `primaria-suave` `sobre-primaria-suave` `primaria-sutil` `primaria-texto` `foco` `bolinha-ligada` |
| Cabeçalho e ícone | `cabecalho-inicio` `cabecalho-fim` `sobre-cabecalho` `cabecalho-chip-*` `icone-inicio` `icone-fim` |
| Funcionais | `sucesso` `aviso` `erro` `info`, cada um com `-suave` e `sobre-…-suave`; `sobre-erro` |
| Efeitos | `sombra-superficie` `borda-superficie` `sombra-menu` `veu` |

- Web: `var(--geg-primaria)`. Native: `useTema().cores.primaria`.
- `sobre-X` é o texto sobre o fundo `X`. `X-suave` é o fundo tonal; o texto nele é `sobre-X-suave`.
- `primaria-texto` é a primária para **texto** sobre superfície (links, valores em destaque). `primaria` é para preencher.
- `neutros: 'fixos'` usa cinzas puros; `'tingidos'` (padrão) puxa um pouco da marca.

## Sobrescrever
`marca.sobrescrever.claro|escuro` troca papéis específicos. Use para casar com uma marca existente, não para "consertar" contraste à mão: `geg-ds check` confere tudo de novo.

## Contraste
`verificarContraste(tema.cores)` (e `geg-ds check`) confere 4,5:1 para texto e 3:1 para controles e gráficos.
Os testes da biblioteca conferem todos os presets e 34 cores de marca nos dois temas (a GEG Store é a exceção abaixo, por usar sobrescritas).

### Dívida conhecida: preset GEG Store (tema claro)
Os valores vêm da GEG Store e foram mantidos como estão (é a referência Estrito). Falham por pouco ou no cabeçalho:

| Par | Razão | Mínimo |
|---|---|---|
| `sobre-primaria` sobre `primaria` | 4,49 | 4,5 |
| `primaria-texto` sobre `superficie` | 4,49 | 4,5 |
| `sobre-cabecalho` sobre `cabecalho-inicio` | 2,13 | 4,5 |
| `sobre-cabecalho` sobre `cabecalho-fim` | 4,05 | 4,5 |

O título branco sobre o verde-claro do gradiente é o caso sério. Correções possíveis, a decidir com o dono da GEG Store:
escurecer `cabecalho-inicio` (ex.: `#5E9F16`), ou usar texto escuro no cabeçalho claro. Até lá, `geg-ds check` aponta as falhas.
Apps novos não devem copiar essas sobrescritas.
