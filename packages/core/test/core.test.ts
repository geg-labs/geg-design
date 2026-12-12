import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import {
  criarTemas, gerarCores, TODOS_PAPEIS, PRESETS, validarPerfil, completarPerfil, verificarContraste, resolverMovimento,
  cssDoPerfil, jsonSchemaPerfil, androidDoPerfil, figmaDoPerfil, alternativa, GRUPOS_MOVIMENTO, oklch, contraste, caminhoOnda, tracosCobrinha, ICONES,
} from '../src';
import v1 from './fixtures/perfis-v1.json';

const require = createRequire(import.meta.url);
const motor = require('./fixtures/motor-playground.cjs');

const vzRand = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const r = vzRand(7);
const MARCAS = ['#2563EB', '#168A14', '#EA580C', '#0F766E', '#9333EA', '#DC2626', '#CA8A04', '#000000', '#FFFFFF', '#7CC51E',
  ...Array.from({ length: 24 }, () => oklch(0.3 + r() * 0.6, r() * 0.25, r() * 360))];

describe('cor e tema', () => {
  it('gera exatamente as mesmas cores do playground', () => {
    for (const hex of MARCAS) for (const neu of ['tingidos', 'fixos'] as const) {
      const a = gerarCores(hex, { neutros: neu }), b = motor.build(hex, neu);
      expect(a.claro).toEqual(b.claro);
      expect(a.escuro).toEqual(b.escuro);
    }
  });
  it('mantém paridade também com as sobrescritas da GEG Store', () => {
    const ov = PRESETS['geg-store'].perfil.marca!.sobrescrever!;
    const a = gerarCores('#168A14', { sobrescrever: ov }), b = motor.build('#168A14', 'tingidos', ov);
    expect(a.claro).toEqual(b.claro); expect(a.escuro).toEqual(b.escuro);
  });
  it('todo tema tem todos os papéis', () => {
    const T = criarTemas();
    for (const p of TODOS_PAPEIS) { expect(T.claro.cores[p], p).toBeTruthy(); expect(T.escuro.cores[p], p).toBeTruthy(); }
  });
  it('contraste garantido em todos os presets e em 34 marcas, nos dois temas', () => {
    const falhas: string[] = [];
    const perfis = [...Object.values(PRESETS).map((x) => x.perfil), ...MARCAS.map((m) => ({ marca: { primaria: m } })), ...MARCAS.map((m) => ({ marca: { primaria: m }, neutros: 'fixos' as const }))];
    for (const p of perfis) { const T = criarTemas(p); for (const m of ['claro', 'escuro'] as const) for (const f of verificarContraste(T[m].cores)) falhas.push(`${p.marca?.primaria ?? 'padrão'} ${m}: ${f.texto}/${f.fundo} ${f.razao}`); }
    // Dívida conhecida da GEG Store (valores fixos atuais do app Kotlin, que não alteramos nesta etapa).
    // Documentada em docs/fundamentos/cor.md; o preset continua igual ao app até uma decisão de produto.
    const DIVIDA_GEG_STORE = ['#168A14 claro: sobre-primaria/primaria 4.49', '#168A14 claro: primaria-texto/superficie 4.49', '#168A14 claro: sobre-cabecalho/cabecalho-inicio 2.13', '#168A14 claro: sobre-cabecalho/cabecalho-fim 4.05'];
    expect(falhas).toEqual(DIVIDA_GEG_STORE);
  });
  it('contraste WCAG conhecido', () => { expect(contraste('#000000', '#FFFFFF')).toBeCloseTo(21, 5); });
});

describe('perfil', () => {
  it('perfil vazio é válido e completo', () => {
    const r = validarPerfil({}); expect(r.ok).toBe(true);
    const c = completarPerfil(r.perfil); expect(c.marca.primaria).toBe('#2563EB'); expect(c.visualizacao.linguagem).toBe('organico');
  });
  it('rejeita valores inválidos com mensagens claras e mantém o resto', () => {
    const r = validarPerfil({ marca: { primaria: 'azul' }, forma: { raio: 'quadrado', densidade: 'compacta' }, foo: 1 });
    expect(r.ok).toBe(false);
    expect(r.erros.map((e) => e.caminho)).toEqual(['marca.primaria', 'forma.raio']);
    expect(r.avisos.map((e) => e.caminho)).toContain('foo');
    expect(r.perfil.forma).toEqual({ densidade: 'compacta' });
  });
  it('aceita texto JSON e acusa JSON quebrado', () => {
    expect(validarPerfil('{"nome":"X"}').perfil.nome).toBe('X');
    expect(validarPerfil('{').ok).toBe(false);
  });
  it('ida e volta: exportar → importar → mesmo tema', () => {
    const p = { nome: 'Compasso', marca: { primaria: '#EA580C' }, forma: { raio: 'suave' as const }, visualizacao: { linguagem: 'organico' as const, calendario: 'mes' as const }, movimento: { perfil: 'expressivo' as const, escolhas: { interruptor: ['textura', 'gota'] } } };
    const r = validarPerfil(JSON.stringify(p));
    expect(r.ok).toBe(true);
    expect(criarTemas(r.perfil)).toEqual(criarTemas(p));
    expect(alternativa('interruptor', r.perfil.movimento?.escolhas)).toBe('textura');
  });
  it('migra os perfis v1 exportados pelo playground HTML', () => {
    for (const [nome, antigo] of Object.entries(v1 as Record<string, any>)) {
      const r = validarPerfil(antigo);
      expect(r.erros, nome).toEqual([]);
      expect(r.avisos.some((a) => a.mensagem.includes('migrado'))).toBe(true);
      expect(r.perfil.marca?.primaria).toBe(antigo.marca.toUpperCase());
      expect(r.perfil.forma?.raio).toBe(antigo.raio);
      expect(r.perfil.visualizacao?.linguagem).toBe(antigo.visualizacao.linguagem);
      // mesmas cores que o playground exportou
      const T = criarTemas(r.perfil), b = motor.build(antigo.marca, antigo.neutros, antigo.sobrescrever);
      expect(T.claro.cores).toEqual(b.claro);
    }
  });
  it('o JSON Schema versionado está em dia com o código', () => {
    const arquivo = JSON.parse(readFileSync(new URL('../schema/perfil-2.json', import.meta.url), 'utf8'));
    expect(arquivo).toEqual(jsonSchemaPerfil());
  });
});

describe('movimento', () => {
  it('reduzido: durações ≤ 150 ms, sem deslocamento, escala 1, sem onda', () => {
    for (const perfil of ['preciso', 'equilibrado', 'expressivo'] as const) {
      const m = resolverMovimento({ perfil, velocidade: 2 }, true);
      expect(Math.max(...Object.values(m.duracao))).toBeLessThanOrEqual(150);
      expect(m.deslocamento).toBe(0); expect(m.escala).toBe(1); expect(m.onda.amplitude).toBe(0); expect(m.ambiente).toBe(false);
    }
  });
  it('perfil equilibrado bate com o playground', () => {
    const m = resolverMovimento();
    expect(m.duracao).toEqual({ micro: 100, curta: 200, media: 260, longa: 380 });
    expect(m.curva.entrada.css).toBe('cubic-bezier(0.2,0.7,0.3,1)');
    expect(m.curva.enfase.css.startsWith('linear(')).toBe(true);
    expect(m.curva.enfase.mola).toBeTruthy();
  });
  it('cada grupo tem a padrão estável e entre as alternativas', () => {
    for (const g of GRUPOS_MOVIMENTO) { const p = g.alternativas.find((a) => a.id === g.padrao); expect(p?.estabilidade, g.id).toBe('estavel'); }
    expect(alternativa('dialogo')).toBe('escala');
    expect(alternativa('dialogo', { dialogo: ['inexistente', 'fade'] })).toBe('fade');
  });
});

describe('saídas e geometria', () => {
  it('CSS traz todos os papéis, tema escuro e movimento reduzido', () => {
    const css = cssDoPerfil({ nome: 'X' });
    for (const p of TODOS_PAPEIS) expect(css).toContain(`--geg-${p}:`);
    expect(css).toContain('[data-theme="escuro"]'); expect(css).toContain('prefers-reduced-motion'); expect(css).toContain('--geg-raio-cartao');
  });
  it('Android e Figma', () => {
    const a = androidDoPerfil(PRESETS['geg-store'].perfil);
    expect(a['values/colors.xml']).toContain('<color name="geg_primaria">#168A14</color>');
    expect(a['values-night/colors.xml']).toContain('#5BCB2E');
    expect(figmaDoPerfil().colecoes).toHaveLength(3);
  });
  it('cobrinha e ícones', () => {
    expect(caminhoOnda(0, 24, 4).startsWith('M0.0 4.00')).toBe(true);
    expect(tracosCobrinha('atravessa', 0.09, 1).tracos).toHaveLength(3);
    expect(tracosCobrinha('nenhuma', 0.09, 1).tracos).toHaveLength(0);
    expect(Object.keys(ICONES).length).toBeGreaterThan(50);
  });
});

describe('docs gerados', () => {
  it('docs/catalogo.md e docs/referencia/perfil.md estão atualizados (rode pnpm gerar)', async () => {
    const { readFileSync } = await import('node:fs');
    const { catalogoMarkdown, perfilMarkdown } = await import('../src/saida/docs');
    expect(readFileSync(new URL('../../../docs/catalogo.md', import.meta.url), 'utf8')).toBe(catalogoMarkdown());
    expect(readFileSync(new URL('../../../docs/referencia/perfil.md', import.meta.url), 'utf8')).toBe(perfilMarkdown());
  });
});
