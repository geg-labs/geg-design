# Movimento

`movimento.perfil` define durações, curvas, deslocamento e escala. `velocidade`, `intensidade`, `amplitude` e `curva` ajustam.

| Perfil | micro | curta | média | longa | Deslocamento | Escala ao pressionar | Curva |
|---|---|---|---|---|---|---|---|
| `preciso` | 75 | 150 | 195 | 285 ms | 8 | 0,985 | desacelera |
| `equilibrado` (padrão) | 100 | 200 | 260 | 380 ms | 16 | 0,96 | `cubic-bezier(.2,.7,.3,1)` |
| `expressivo` | 120 | 240 | 312 | 456 ms | 24 | 0,92 | mola leve |

- **Web:** `--geg-mov-micro|curta|media|longa`, `--geg-mov-curva`, `--geg-mov-curva-enfase`, `--geg-mov-desloc`, `--geg-mov-escala`, `--geg-mov-cascata`.
- **Native:** `useTema().movimento` e `curvas(tema)` (Easing do `Animated`). Use `useNativeDriver: NATIVO`.

## Movimento reduzido
Segue o sistema (`prefers-reduced-motion` / `AccessibilityInfo`) ou `reduzido` no `GegProvider`. Com ele: durações ≤ 150 ms,
sem deslocamento, escala 1, ondas paradas. Os componentes já obedecem. No código do app: `if (useGeg().reduzido) …`.

## Alternativas por grupo
São 25 grupos (progresso, abertura, interruptor, diálogo, linha…). A alternativa **padrão** de cada um é a dos componentes.
As outras são experimentais: guardadas em `movimento.escolhas`, listadas em `MOVIMENTO_EXPERIMENTAL` e demonstradas no
laboratório. A tabela completa está em [referencia/perfil.md](../referencia/perfil.md#movimento-grupos-e-alternativas).

## Regras
- Animação tem propósito: mostrar de onde veio, o que mudou ou que algo está acontecendo.
- Entrada usa a curva de entrada; ênfase (sucesso, seleção) usa a de ênfase. Saída é mais rápida que entrada.
- Nada em loop, exceto progresso indeterminado e esqueleto.
