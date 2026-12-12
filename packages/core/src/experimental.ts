/**
 * @geg-labs/core/experimental — recursos explorados que nenhum produto adotou.
 * Fora da garantia de versão: podem mudar em versões menores. Sobem para o pacote
 * principal quando um app adota e passam nos testes.
 */
import { GRUPOS_MOVIMENTO } from './movimento';
/** Alternativas de movimento experimentais (todas exceto a padrão de cada grupo). */
export const MOVIMENTO_EXPERIMENTAL = GRUPOS_MOVIMENTO.flatMap((g) => g.alternativas.filter((a) => a.estabilidade === 'experimental').map((a) => ({ grupo: g.id, ...a })));
