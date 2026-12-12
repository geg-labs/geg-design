// Dados fictícios do exemplo.
export const minutos = Array.from({ length: 30 }, (_, i) => Math.max(0, Math.round(44 + 16 * Math.sin(i / 3.6) + i * 1.05 + ((i * 37) % 24) - (i % 7 === 6 ? 40 : 0))));
export const anterior = minutos.map((v, i) => Math.max(0, Math.round(v * 0.78 + ((i * 13) % 9) - 4)));
export const sessoes = [
  { id: 'S-1042', peca: 'Clair de lune', min: 42, data: '12/12' },
  { id: 'S-1041', peca: 'Gymnopédie n.º 1', min: 18, data: '11/12' },
  { id: 'S-1040', peca: 'Escalas maiores', min: 25, data: '10/12' },
  { id: 'S-1039', peca: 'Asa branca', min: 31, data: '09/12' },
  { id: 'S-1038', peca: 'Prelúdio em dó', min: 22, data: '08/12' },
];
