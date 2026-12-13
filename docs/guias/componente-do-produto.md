# Componente do produto

Algo que só um app precisa (um metrônomo, um cartão de pedido, um player). Fica no app, não no design system.

## Regras
1. **Componha** com os componentes da biblioteca (`Cartao`, `Botao`, `Item`, `Etiqueta`, `Deslizante`…). Só desenhe do zero o que não existe.
2. **Só papéis e escalas**: web `var(--geg-*)`; native `useTema()`. Nada de hex, px de espaçamento inventado ou fonte própria.
3. **Movimento**: use as durações e curvas do tema (`--geg-mov-*` / `useTema().movimento`) e respeite `useGeg().reduzido`.
4. **Acessibilidade** igual à da biblioteca: papel, rótulo, estado, alvo ≥ 44, foco visível.
5. **Duas plataformas?** Se o app tem web e Expo, escreva a lógica uma vez (um hook) e a vista duas vezes.
6. **Nome em português** e props no padrão da biblioteca (`aoPressionar`, `aoMudar`, `rotulo`, `valor`).

## Exemplo (web)
```tsx
import { BotaoIcone, Cartao, Deslizante, useGeg } from '@geg-labs/react';

export function Metronomo() {
  const { reduzido } = useGeg();
  const [bpm, setBpm] = useState(92), [tocando, setTocando] = useState(false);
  return (
    <Cartao className="geg-pilha">
      <div className="ex-metronomo">
        <BotaoIcone icone={tocando ? 'x' : 'play'} rotulo={tocando ? 'Parar metrônomo' : 'Tocar metrônomo'} variante="tonal" aoPressionar={() => setTocando(!tocando)} />
        <span className="ex-metronomo__bpm" aria-live="polite">{bpm}</span>
      </div>
      <Deslizante rotulo="Andamento" valor={bpm} aoMudar={setBpm} min={40} max={208} formatar={(v) => `${v} bpm`} />
    </Cartao>
  );
}
```
```css
.ex-metronomo__bpm { font: 700 2rem/1 var(--geg-fonte-numeros); color: var(--geg-texto); font-variant-numeric: tabular-nums; }
```
Completo em [examples/web/src/Metronomo.tsx](../../examples/web/src/Metronomo.tsx).

## Quando vira do design system
Quando um segundo app precisa da mesma peça: abra uma issue "Pedido" no repositório do design system. Ela entra lá com entrada no `CATALOGO`,
versões web e native, testes e exemplo no playground.
