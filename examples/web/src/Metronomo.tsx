import { useEffect, useState } from 'react';
import { BotaoIcone, Cartao, Deslizante, useGeg } from '@geg-labs/react';

/**
 * Componente do PRODUTO (não do design system): compõe peças da biblioteca e usa só
 * variáveis --geg-*. Respeita movimento reduzido via useGeg().reduzido.
 */
export function Metronomo() {
  const { reduzido } = useGeg();
  const [bpm, setBpm] = useState(92), [tocando, setTocando] = useState(false), [batida, setBatida] = useState(0);
  useEffect(() => {
    if (!tocando) return;
    const t = setInterval(() => setBatida((b) => (b + 1) % 4), 60000 / bpm);
    return () => clearInterval(t);
  }, [tocando, bpm]);
  return (
    <Cartao className="geg-pilha">
      <div className="ex-metronomo">
        <BotaoIcone icone={tocando ? 'x' : 'play'} rotulo={tocando ? 'Parar metrônomo' : 'Tocar metrônomo'} variante="tonal" aoPressionar={() => setTocando(!tocando)} />
        <span className="ex-metronomo__bpm" aria-live="polite">{bpm}</span>
        {/* Indicação visual de batida; com movimento reduzido, fica parada. */}
        <span className="ex-metronomo__batidas" aria-hidden>{[0, 1, 2, 3].map((i) => <i key={i} data-ativa={tocando && !reduzido && i === batida ? '' : undefined} />)}</span>
      </div>
      <Deslizante rotulo="Andamento" valor={bpm} aoMudar={setBpm} min={40} max={208} formatar={(v) => `${v} bpm`} />
    </Cartao>
  );
}
