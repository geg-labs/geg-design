> **Legado.** Guia "A · Laboratório" escrito para a GEG Store (Kotlin, views programáticas), antes da biblioteca.
> Continua valendo como especificação da GEG Store. Para apps novos, use a biblioteca e [docs/](../README.md).

# Movimento

Sem bibliotecas. **Android**: `ViewPropertyAnimator`/`ValueAnimator`, `Canvas`/`Path` em views próprias.
**Web**: `transition`/`@keyframes` e, para ondas, `<canvas>` ou SVG com `requestAnimationFrame`.
Sempre respeite "animações desligadas": Android `Settings.Global.ANIMATOR_DURATION_SCALE == 0`;
web `@media (prefers-reduced-motion: reduce)`. Nesses casos, troque direto, sem animar.

## Durações e curvas
| Tipo | Duração | Curva |
|---|---|---|
| Fade de troca de estado | 150–200 ms | linear / ease-out |
| Abrir menu | 150 ms | escala 0,92→1 + fade, a partir do canto do ⋮ |
| Trocar de tela | 200 ms entrando (fade + 24 de subida), 180 ms saindo | ease-out |
| Expandir/recolher cartão | 250 ms | ease-in-out (altura + fade + seta gira 180°) |
| Interruptor | 200 ms a bolinha, 300 ms a onda | ease-in-out / linear |
| Entrada em cascata | 360 ms por item, 60 ms entre itens | desaceleração forte (`DecelerateInterpolator(1.6)`, `cubic-bezier(.2,.7,.3,1)`) |
| Voltar ao repouso | 400 ms | ease-out |

Use o **relógio** (tempo de início guardado) em vez do ciclo de vida da view, para que uma view recriada no meio
(lista que recicla) continue a animação de onde estava.

## Entrada em cascata (`Stagger`)
Ao abrir uma lista, trocar de filtro ou voltar de outra tela, cada item sobe 20, vai de escala 0,96 a 1 e aparece em
360 ms, 60 ms depois do anterior (35 ms durante a busca). Só os ~12 primeiros visíveis animam. Ligar/desligar um item
usa só um fade curto.

## Ondas (identidade)
- **Cabeçalho em repouso**: cada faixa do padrão orgânico vai e volta ±16 na horizontal, ciclo de 20 s, ease-in-out,
  velocidades 1× / 0,7× / 1,3×. Para quando a tela não está visível.
- **Puxar para atualizar**: o cabeçalho estica com o dedo, as faixas sobem e crescem até 1,7×; passando de 64, solta e
  busca ("Buscando… N de M", faixas balançando) e volta ao repouso em 400 ms.
- **Barra de progresso em onda**: a parte feita é uma senoide (amplitude 2, comprimento 12, traço 3) correndo para a
  direita (1 comprimento a cada 1,5 s); o resto é trilho reto. Ao concluir, achata em 200 ms.

## Interruptor
Ao ligar, a bolinha desliza (200 ms) e solta uma onda verde de borda ondulada que se espalha pelo trilho em 300 ms,
como uma gota na água. Ao desligar, o verde encolhe de volta para dentro da bolinha.

| Tempo | 0 | 80 ms | 160 ms | 240 ms | 300 ms |
|---|---|---|---|---|---|
| Raio da onda | 11 | 14,5 | 25 | 30 | cobre o trilho (40) |
| Amplitude da borda | 1,5 | 1,5 | 1,75 | 0,75 | 0 |

A borda tem 6 ondulações. No toque, halo `primaria` a 18% (raio 7) por 80 ms dentro da bolinha. A cor da bolinha
interpola entre desligada e ligada.

## Erro e nova tentativa
- **Falha durante um processo** (ex.: download): a onda achata e fica `erro` (200 ms), o botão desbota a 40%, ~1 s
  parado, e só então o item vira Erro com fade de 150 ms.
- **Repetir**: o item fica no lugar; o botão vira "Buscando…" com ícone girando (mínimo 700 ms, para não piscar).
  Falhou de novo: o botão balança na horizontal (300 ms). Deu certo: o estado novo entra com fade de 200 ms.

## Rolagem
Os itens passam por baixo do cabeçalho e somem numa faixa de 32 (opacidade 1→0); o primeiro visível encolhe até 0,97.
Ao expandir um item perto do fim, role o necessário para ele ficar inteiro.
