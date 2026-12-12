import { describe, it, expect } from 'vitest';
import { contraste, paraOklch, criarTemas, PRESETS, resolverViz, LINGUAGENS_VIZ, PALETAS_CATEGORICAS, PALETAS_SEQUENCIAIS, paletaCategorica, paletaSequencial, distanciaMinima,
  caminhoMonotono, cenaLinha, cenaBarras, cenaRanking, cenaRosca, cenaCalendarioMes, cenaCalendarioLongo, cenaMeta, cenaMiniLinha, maximoBonito, type Cena } from '../src';

const semNaN = (c: Cena) => expect(JSON.stringify(c.itens)).not.toMatch(/NaN|Infinity|undefined/);
const dias = Array.from({ length: 30 }, (_, i) => Math.max(0, Math.round(44 + 16 * Math.sin(i / 3.6) + i - (i % 7 === 6 ? 40 : 0))));

describe('visualização', () => {
  it('categóricas têm 3:1 contra a superfície nos dois temas', () => {
    for (const p of Object.values(PRESETS)) for (const modo of ['claro', 'escuro'] as const) {
      const t = criarTemas(p)[modo];
      for (const k of Object.keys(PALETAS_CATEGORICAS).filter((k) => k !== 'tinta')) for (const c of paletaCategorica(k, modo, t.cores.superficie)) expect(contraste(c, t.cores.superficie), `${k} ${modo}`).toBeGreaterThanOrEqual(2.95);
    }
  });
  it('sequenciais variam a luminosidade de forma monótona', () => {
    for (const k of Object.keys(PALETAS_SEQUENCIAIS)) for (const modo of ['claro', 'escuro'] as const) {
      const L = paletaSequencial(k, modo).map((c) => paraOklch(c)[0]);
      for (let i = 1; i < L.length; i++) expect(modo === 'claro' ? L[i] < L[i - 1] : L[i] > L[i - 1], `${k} ${modo}`).toBe(true);
    }
  });
  it('paleta Terra (orgânica): distinguível com visão normal; com daltonismo é dívida conhecida', () => {
    // Terra tem pouca saturação: com deuteranopia o verde (150°) e o laranja (45°) ficam a ~0,027 (OKLab).
    // Por isso os gráficos nunca dependem só da cor: legenda com valor, rótulos e tabela equivalente.
    // Para mais de 3 categorias ou dados críticos, use paletas.categorica = 'atelie'. Ver docs/fundamentos/dados.md.
    const t = criarTemas().claro, P = paletaCategorica('terra', 'claro', t.cores.superficie);
    expect(distanciaMinima(P.slice(0, 3))).toBeGreaterThan(0.05);
    expect(distanciaMinima(P.slice(0, 2), 'deuteranopia')).toBeLessThan(0.03); // se melhorar, atualize a doc e este teste
    const A = paletaCategorica('atelie', 'claro', t.cores.superficie).slice(0, 4);
    for (const d of ['protanopia', 'deuteranopia'] as const) expect(distanciaMinima(A, d)).toBeGreaterThan(distanciaMinima(P.slice(0, 4), d));
  });
  it('curva monótona não passa dos dados', () => {
    const P = [[0, 10], [10, 50], [20, 50], [30, 0], [40, 30]] as const;
    const nums = caminhoMonotono(P as never).match(/-?\d+(\.\d+)?/g)!.map(Number), ys = nums.filter((_, i) => i % 2 === 1);
    expect(Math.min(...ys)).toBeGreaterThanOrEqual(0); expect(Math.max(...ys)).toBeLessThanOrEqual(50);
  });
  it('máximo bonito', () => { expect(maximoBonito(87, 4)).toEqual({ passo: 25, max: 100 }); expect(maximoBonito(0)).toEqual({ passo: 1, max: 4 }); });
  it('orgânica é a única estável', () => {
    expect(Object.entries(LINGUAGENS_VIZ).filter(([, d]) => d.estabilidade === 'estavel').map(([k]) => k)).toEqual(['organico']);
    expect(resolverViz(criarTemas().claro).id).toBe('organico');
  });
  it.each(Object.keys(LINGUAGENS_VIZ))('cenas válidas — linguagem %s', (lg) => {
    for (const modo of ['claro', 'escuro'] as const) {
      const L = resolverViz(criarTemas()[modo], lg as never);
      const cenas = [
        cenaLinha(L, { series: [{ nome: 'Dezembro', valores: dias }, { nome: 'Novembro', valores: dias.map((v) => v * 0.8) }], rotulosX: dias.map((_, i) => `${i + 1} dez`), unidade: 'min' }),
        cenaBarras(L, { valores: [62, 48, 75, 30, 88, 95, 54], rotulos: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Hoje'], unidade: 'min' }),
        cenaRanking(L, { itens: [['A', 312], ['B', 248], ['C', 0]] }),
        cenaRosca(L, { fatias: [['Técnica', 38], ['Repertório', 31], ['Teoria', 18], ['Leitura', 13]], centro: { valor: '38,5', rotulo: 'horas' } }),
        cenaCalendarioMes(L, { ano: 2026, mes: 11, valores: dias, hoje: 11, unidade: 'min' }),
        cenaCalendarioLongo(L, { fim: new Date(2026, 11, 12), valores: Array.from({ length: 140 }, (_, i) => (i % 5) * 20) }),
        cenaMeta(L, { valor: 800, meta: 1500, esperado: 650, unidade: 'min' }),
        cenaMiniLinha(L, [1, 4, 2, 6]),
      ];
      for (const c of cenas) { semNaN(c); expect(c.descricao.length).toBeGreaterThan(10); expect(c.largura).toBeGreaterThan(0); }
    }
  });
  it('calendário do mês: dezembro de 2026 começa na terça e marca hoje', () => {
    const L = resolverViz(criarTemas().claro), c = cenaCalendarioMes(L, { ano: 2026, mes: 11, valores: dias, hoje: 11 });
    expect(c.alvos).toHaveLength(12);
    expect(c.alvos[0].x).toBe(2 * (44 + 8));
    expect(c.itens.some((i) => i.t === 'retangulo' && i.larguraContorno === 2)).toBe(true);
    expect(c.descricao).toMatch(/dez de 2026/);
  });
});

describe('fontes e números', () => {
  it('formata pt-BR sem depender de Intl', async () => {
    const { formatarNumero } = await import('../src');
    expect(formatarNumero(1500)).toBe('1.500');
    expect(formatarNumero(1234567.891, 2)).toBe('1.234.567,89');
    expect(formatarNumero(-0.4)).toBe('0');
    expect(formatarNumero(-1200)).toBe('-1.200');
  });
  it('fontesNecessarias inclui as dos gráficos', async () => {
    const { fontesNecessarias } = await import('../src');
    expect(fontesNecessarias()).toEqual(['jakarta', 'nunito']);
    expect(fontesNecessarias({ tipografia: { texto: 'sistema', numeros: 'mono' }, visualizacao: { linguagem: 'tecnico' } })).toEqual(['mono', 'inter']);
  });
});
