/** Junta classes ignorando vazias. */
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
let n = 0;
/** id estável simples para ligar rótulos (React 18+ tem useId; este é o reserva para SSR antigo). */
export const novoId = (p = 'geg') => `${p}-${++n}`;
