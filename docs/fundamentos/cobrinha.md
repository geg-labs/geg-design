# Cobrinha

Os traços ondulados do logo. É a assinatura visual: aparece em poucos lugares, sempre com o mesmo desenho.

## Onde está na biblioteca
| Uso | Componente | Como liga |
|---|---|---|
| Cabeçalho | `Cabecalho` | `cobrinha.usos` contém `cabecalho` (padrão). Posição: `cobrinha.posicao` |
| Ícone do app | `IconeApp forma="casa"` | Sempre (faixas brancas sobre o gradiente) |
| Progresso | `ProgressoOnda` (determinado, indeterminado, assenta ao concluir) e `Anel ondulado` | Use o componente |
| Estado vazio | `Vazio` | Sempre, discreta |
| Solta | `Cobrinha` | Só em área de marca (boas-vindas, conquista) |

## Ajustes do perfil
- `posicao`: `atravessa` (padrão), `canto`, `base`, `linha` (uma onda fina no pé do cabeçalho), `nenhuma`.
- `intensidade`: `sutil` · `media` · `forte` (opacidade dos traços).
- `escala`: `fina` · `media` · `larga` (espessura).

## No laboratório (não está na biblioteca)
Usos `audio`, `divisor`, `botao`, `conquista` e as variantes de interruptor com cobrinha, abas em onda, caixa em gota e
foco em onda. Estão em `labs/exploracao-2026-12.html`. Ficam no perfil sem efeito, e `validarPerfil` avisa.
Para adotar uma: implemente no core + web + native, com teste, e mova o valor para `valoresBiblioteca` em `IMPLEMENTACAO`.

## Regras
- No máximo **uma** cobrinha grande por tela (a do cabeçalho). O progresso em onda não conta.
- Decorativa: sempre `aria-hidden`; nunca carrega informação.
- Com movimento reduzido, a onda para.
