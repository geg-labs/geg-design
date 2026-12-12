/**
 * Cenas: cada gráfico vira uma lista de primitivas (caminho, retângulo, círculo, linha, texto),
 * alvos de interação, legenda, descrição e tabela equivalente. Web e native só desenham.
 */
import { caminhoArco, caminhoBarra, formatarNumero as fn, maximoBonito, type Ponto } from './escalas';
import type { VizResolvida } from './linguagens';

export type Primitiva =
  | { t: 'caminho'; d: string; cor?: string; preenchimento?: string; opacidadePreenchimento?: number; largura?: number; tracejado?: string; ponta?: 'round' | 'square' | 'butt'; papel?: 'serie' | 'area' | 'grade' | 'barra' | 'barraH' }
  | { t: 'retangulo'; x: number; y: number; w: number; h: number; raio?: number; preenchimento: string; contorno?: string; larguraContorno?: number; tracejado?: string; opacidade?: number }
  | { t: 'circulo'; cx: number; cy: number; r: number; preenchimento: string; contorno?: string; larguraContorno?: number }
  | { t: 'linha'; x1: number; y1: number; x2: number; y2: number; cor: string; largura: number; tracejado?: string; ponta?: 'round' | 'butt' }
  | { t: 'texto'; x: number; y: number; texto: string; cor: string; tamanho: number; peso: number; ancora: 'start' | 'middle' | 'end'; numero?: boolean };
/** Região que reage a toque/foco e mostra rótulo + valor. `mx,my` = onde marcar. */
export interface Alvo { x: number; y: number; w: number; h: number; rotulo: string; valor: string; mx?: number; my?: number; cor?: string }
export interface ItemLegenda { nome: string; cor: string; forma: 'ponto' | 'linha' | 'quadrado'; valor?: string }
export interface Cena { largura: number; altura: number; itens: Primitiva[]; alvos: Alvo[]; legenda: ItemLegenda[]; descricao: string; tabela: { colunas: string[]; linhas: string[][] } }

const TX = 11;
const txt = (L: VizResolvida, x: number, y: number, texto: string, o: Partial<Extract<Primitiva, { t: 'texto' }>> = {}): Primitiva =>
  ({ t: 'texto', x, y, texto, cor: L.texto2, tamanho: TX, peso: 500, ancora: 'start', ...o });

/** Grade horizontal conforme a linguagem. */
function grade(L: VizResolvida, x0: number, x1: number, ys: (v: number) => number, max: number, passo: number, rotulos = true): Primitiva[] {
  const g: Primitiva[] = [], tipo = L.def.grade;
  for (let v = 0; v <= max + 1e-9; v += passo) {
    const y = ys(v), base = v === 0;
    if (base) g.push({ t: 'linha', x1: x0, x2: x1, y1: y, y2: y, cor: L.contornoForte, largura: 1 });
    else if (tipo === 'h') g.push({ t: 'linha', x1: x0, x2: x1, y1: y, y2: y, cor: L.contorno, largura: 1 });
    else if (tipo === 'pontos') g.push({ t: 'linha', x1: x0, x2: x1, y1: y, y2: y, cor: L.contornoForte, largura: 1.6, tracejado: '0.1 5', ponta: 'round' });
    else if (tipo === 'hv') g.push({ t: 'linha', x1: x0, x2: x1, y1: y, y2: y, cor: L.contorno, largura: 1, tracejado: '2 3' });
    if (!rotulos || tipo === 'nenhuma') continue;
    if (L.id === 'editorial') { if (!base) g.push(txt(L, x0, y - 4, fn(v), { numero: true })); }
    else if (!base || tipo === 'hv') g.push(txt(L, x0 - 7, y + 3.5, fn(v), { ancora: 'end', numero: true }));
  }
  return g;
}

/* ---------- linha ---------- */
export interface DadosLinha { series: { nome: string; valores: number[] }[]; rotulosX: string[]; unidade?: string; titulo?: string }
export interface OpcoesCena { largura?: number; altura?: number; compacto?: boolean }
/** Linha: a 1ª série é a principal (com área na orgânica); a 2ª é comparação (pontilhada). */
export function cenaLinha(L: VizResolvida, dados: DadosLinha, o: OpcoesCena = {}): Cena {
  const W = o.largura ?? 520, c = !!o.compacto, H = o.altura ?? (c ? 150 : 220), [A, B] = dados.series, n = A.valores.length, u = dados.unidade ?? '';
  const todos = dados.series.flatMap((s) => s.valores), nm = maximoBonito(Math.max(...todos), c ? 2 : 4);
  const ml = L.def.grade === 'nenhuma' || L.id === 'editorial' ? 4 : 30, mr = L.def.rotulos === 'direto' ? (c ? 44 : 60) : 12, mt = c ? 12 : 20, mb = c ? 18 : 24;
  const xs = (i: number) => ml + (i * (W - ml - mr)) / Math.max(1, n - 1), ys = (v: number) => H - mb - (v / nm.max) * (H - mt - mb);
  const P = (v: number[]) => v.map((y, i) => [xs(i), ys(y)] as Ponto);
  const it: Primitiva[] = grade(L, ml, W - mr, ys, nm.max, nm.passo);
  if (L.def.grade === 'hv') for (let i = 0; i < n; i += 5) it.push({ t: 'linha', x1: xs(i), x2: xs(i), y1: mt, y2: ys(0), cor: L.contorno, largura: 1, tracejado: '2 3' });
  const idxX = c ? [0, n - 1] : [0, Math.round((n - 1) / 3), Math.round((2 * (n - 1)) / 3), n - 1];
  for (const i of idxX) it.push(txt(L, xs(i), H - 6, dados.rotulosX[i] ?? '', { ancora: i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle', numero: true }));
  const PA = P(A.valores);
  if (L.def.area) it.push({ t: 'caminho', papel: 'area', d: `${L.caminho(PA)}L${xs(n - 1).toFixed(1)} ${ys(0).toFixed(1)}L${xs(0).toFixed(1)} ${ys(0).toFixed(1)}Z`, preenchimento: L.principal, opacidadePreenchimento: L.def.area === 2 ? 0.1 : 0.14 });
  if (B) it.push({ t: 'caminho', papel: 'serie', d: L.caminho(P(B.valores)), cor: L.contexto, largura: L.id === 'editorial' ? 1.25 : Math.max(1.25, L.def.traco * 0.55), tracejado: L.def.comparacaoPontilhada ? '1 6' : undefined, ponta: 'round' });
  it.push({ t: 'caminho', papel: 'serie', d: L.caminho(PA), cor: L.principal, largura: L.def.traco, ponta: L.id === 'bloco' ? 'square' : 'round' });
  if (L.def.pontos === 'todos') for (const p of PA) it.push({ t: 'retangulo', x: p[0] - 2, y: p[1] - 2, w: 4, h: 4, preenchimento: L.superficie, contorno: L.principal, larguraContorno: 1.25 });
  const E = PA[n - 1];
  it.push(L.id === 'bloco' ? { t: 'retangulo', x: E[0] - 4.5, y: E[1] - 4.5, w: 9, h: 9, preenchimento: L.destaque } : { t: 'circulo', cx: E[0], cy: E[1], r: L.def.traco + 1.6, preenchimento: L.principal, contorno: L.superficie, larguraContorno: 2 });
  if (L.def.anotar && !c) { const mx = Math.max(...A.valores), mi = A.valores.indexOf(mx), p = PA[mi], dir = mi > n * 0.7; it.push({ t: 'linha', x1: p[0], x2: p[0], y1: p[1] - 4, y2: mt - 2, cor: L.texto2, largura: 1 }, txt(L, p[0] + (dir ? -5 : 5), mt + 6, `Pico: ${fn(mx)}${u ? ' ' + u : ''}, ${dados.rotulosX[mi]}`, { ancora: dir ? 'end' : 'start', cor: L.texto })); }
  if (L.def.rotulos === 'direto') {
    let ya = E[1], yb = B ? ys(B.valores[n - 1]) : 0;
    if (B && Math.abs(ya - yb) < 26) { const m = (ya + yb) / 2, s = ya < yb ? -1 : 1; ya = m + s * 13; yb = m - s * 13; }
    it.push(txt(L, W - mr + 8, ya - 1, A.nome, { cor: L.principal, peso: 700 }), txt(L, W - mr + 8, ya + 12, `${fn(A.valores[n - 1])}${u ? ' ' + u : ''}`, { numero: true }));
    if (B) it.push(txt(L, W - mr + 8, yb + (c ? 4 : 0), B.nome, { cor: L.contexto }));
  }
  const alvos: Alvo[] = A.valores.map((v, i) => {
    const w = (W - ml - mr) / Math.max(1, n - 1), x = Math.max(ml, xs(i) - w / 2);
    return { x, y: 0, w: Math.min(w, W - mr - x), h: H, rotulo: dados.rotulosX[i] ?? String(i + 1), valor: dados.series.map((s) => `${s.nome}: ${fn(s.valores[i])}${u ? ' ' + u : ''}`).join(' · '), mx: xs(i), my: ys(v), cor: L.principal };
  });
  const mx = Math.max(...A.valores);
  return {
    largura: W, altura: H, itens: it, alvos,
    legenda: L.def.rotulos === 'legenda' ? dados.series.map((s, i) => ({ nome: s.nome, cor: i ? L.contexto : L.principal, forma: i && L.def.comparacaoPontilhada ? 'ponto' : 'linha' })) : [],
    descricao: `${dados.titulo ?? A.nome}: de ${fn(A.valores[0])} a ${fn(A.valores[n - 1])}${u ? ' ' + u : ''}, máximo ${fn(mx)} em ${dados.rotulosX[A.valores.indexOf(mx)]}${B ? `; ${B.nome} em comparação` : ''}.`,
    tabela: { colunas: ['', ...dados.series.map((s) => s.nome)], linhas: dados.rotulosX.map((r, i) => [r, ...dados.series.map((s) => fn(s.valores[i]))]) },
  };
}

/* ---------- barras ---------- */
export interface DadosBarras { valores: number[]; rotulos: string[]; destaque?: number; media?: boolean; unidade?: string; titulo?: string }
export function cenaBarras(L: VizResolvida, d: DadosBarras, o: OpcoesCena = {}): Cena {
  const W = o.largura ?? 300, c = !!o.compacto, H = o.altura ?? (c ? 130 : 190), V = d.valores, n = V.length, hi = d.destaque ?? n - 1, u = d.unidade ?? '';
  const nm = maximoBonito(Math.max(...V), c ? 2 : 3), comRot = L.def.grade === 'hv' || L.def.grade === 'pontos', ml = comRot ? 28 : 4, mr = 8, mt = c ? 14 : 22, mb = 20, bw = (W - ml - mr) / n;
  const ys = (v: number) => H - mb - (v / nm.max) * (H - mt - mb), media = V.reduce((a, b) => a + b, 0) / n;
  const it = grade(L, ml, W - mr, ys, nm.max, nm.passo, comRot), alvos: Alvo[] = [];
  V.forEach((v, i) => {
    const w = bw * L.def.larguraBarra, x = ml + i * bw + (bw - w) / 2, y = ys(v), h = ys(0) - y, dest = i === hi;
    it.push({ t: 'caminho', papel: 'barra', d: caminhoBarra(x, y, w, h, L.def.raioBarra), preenchimento: dest ? L.destaque : L.suave });
    if ((L.def.rotulos === 'direto' || dest) && !(c && !dest)) it.push(txt(L, x + w / 2, y - 5, fn(v), { ancora: 'middle', numero: true, peso: dest ? 800 : 500, cor: dest ? L.texto : L.texto2 }));
    it.push(txt(L, x + w / 2, H - 6, c ? d.rotulos[i].slice(0, 1) : d.rotulos[i], { ancora: 'middle', peso: dest ? 800 : 500, cor: dest ? L.texto : L.texto2 }));
    alvos.push({ x: ml + i * bw, y: 0, w: bw, h: H, rotulo: d.rotulos[i], valor: `${fn(v)}${u ? ' ' + u : ''}`, mx: x + w / 2, my: y });
  });
  if (d.media !== false && !c) it.push({ t: 'linha', x1: ml, x2: W - mr, y1: ys(media), y2: ys(media), cor: L.texto2, largura: 1, tracejado: '3 3' }, txt(L, W - mr, ys(media) - 4, `média ${fn(media)}`, { ancora: 'end', numero: true }));
  return { largura: W, altura: H, itens: it, alvos, legenda: [], descricao: `${d.titulo ?? 'Valores'}: ${d.rotulos[hi]} ${fn(V[hi])}${u ? ' ' + u : ''}, média ${fn(media)}.`, tabela: { colunas: ['', d.unidade ?? 'valor'], linhas: d.rotulos.map((r, i) => [r, fn(V[i])]) } };
}

/* ---------- ranking ---------- */
export interface DadosRanking { itens: [string, number][]; unidade?: string; titulo?: string }
export function cenaRanking(L: VizResolvida, d: DadosRanking, o: OpcoesCena = {}): Cena {
  const W = o.largura ?? 420, R = d.itens, rh = L.id === 'bloco' ? 30 : 24, H = R.length * rh + 6, lw = o.compacto ? 104 : 132, mx = Math.max(...R.map((r) => r[1])), u = d.unidade ?? '';
  const it: Primitiva[] = [], alvos: Alvo[] = [];
  R.forEach(([nome, v], i) => {
    const y = i * rh + 4, bh = L.id === 'bloco' ? 18 : L.id === 'organico' ? 12 : 10, w = Math.max(bh, ((W - lw - 52) * v) / mx);
    it.push(txt(L, 0, y + bh / 2 + 4, nome, { cor: L.texto, peso: i === 0 ? 800 : 500 }));
    it.push({ t: 'caminho', papel: 'barraH', d: L.def.raioBarra ? `M${lw} ${y}H${(lw + w - bh / 2).toFixed(1)}A${bh / 2} ${bh / 2} 0 0 1 ${(lw + w - bh / 2).toFixed(1)} ${y + bh}H${lw}Z` : `M${lw} ${y}H${(lw + w).toFixed(1)}V${y + bh}H${lw}Z`, preenchimento: i === 0 ? L.destaque : L.id === 'organico' ? L.suave : L.principal });
    it.push(txt(L, lw + w + 6, y + bh / 2 + 4, fn(v), { numero: true }));
    alvos.push({ x: 0, y: i * rh, w: W, h: rh, rotulo: nome, valor: `${fn(v)}${u ? ' ' + u : ''}`, mx: lw + w, my: y + bh / 2 });
  });
  return { largura: W, altura: H, itens: it, alvos, legenda: [], descricao: `${d.titulo ?? 'Ranking'}: ${R.map(([n, v]) => `${n} ${fn(v)}`).join(', ')}.`, tabela: { colunas: ['', u || 'valor'], linhas: R.map(([n, v]) => [n, fn(v)]) } };
}

/* ---------- rosca ---------- */
export interface DadosRosca { fatias: [string, number][]; centro?: { valor: string; rotulo?: string }; titulo?: string }
export function cenaRosca(L: VizResolvida, d: DadosRosca, o: OpcoesCena = {}): Cena {
  const S = o.largura ?? 120, cx = S / 2, tot = d.fatias.reduce((a, f) => a + f[1], 0) || 1;
  const sw = L.id === 'editorial' ? 7 : L.id === 'organico' ? 16 : 11, r = S / 2 - sw / 2 - 6, gap = L.id === 'organico' ? 0.06 : L.id === 'editorial' ? 0.02 : 0;
  const it: Primitiva[] = []; let a = 0;
  if (L.id !== 'organico') it.push({ t: 'caminho', d: `M${cx} ${cx - r}A${r} ${r} 0 1 1 ${cx - 0.01} ${cx - r}`, cor: L.trilho, largura: sw });
  const alvos: Alvo[] = [];
  d.fatias.forEach(([nome, v], i) => {
    const a0 = a, a1 = a + (2 * Math.PI * v) / tot; a = a1;
    it.push({ t: 'caminho', papel: 'serie', d: caminhoArco(cx, cx, r, a0 + gap / 2, Math.max(a0 + gap / 2 + 0.001, a1 - gap / 2)), cor: L.categorica[i % L.categorica.length], largura: sw, ponta: L.id === 'organico' ? 'round' : 'butt' });
    const m = (a0 + a1) / 2;
    alvos.push({ x: cx + r * Math.sin(m) - sw, y: cx - r * Math.cos(m) - sw, w: sw * 2, h: sw * 2, rotulo: nome, valor: `${Math.round((v / tot) * 100)}%`, mx: cx + r * Math.sin(m), my: cx - r * Math.cos(m), cor: L.categorica[i % L.categorica.length] });
  });
  if (d.centro) { it.push(txt(L, cx, cx + (d.centro.rotulo ? 2 : 6), d.centro.valor, { ancora: 'middle', numero: true, tamanho: 20, peso: L.def.pesoNumero, cor: L.texto })); if (d.centro.rotulo) it.push(txt(L, cx, cx + 17, d.centro.rotulo, { ancora: 'middle' })); }
  return { largura: S, altura: S, itens: it, alvos, legenda: d.fatias.map(([nome, v], i) => ({ nome, cor: L.categorica[i % L.categorica.length], forma: L.id === 'organico' ? 'ponto' : 'quadrado', valor: `${Math.round((v / tot) * 100)}%` })),
    descricao: `${d.titulo ?? 'Proporção'}: ${d.fatias.map(([n, v]) => `${n} ${Math.round((v / tot) * 100)}%`).join(', ')}.`, tabela: { colunas: ['', '%'], linhas: d.fatias.map(([n, v]) => [n, String(Math.round((v / tot) * 100))]) } };
}

/* ---------- calendários ---------- */
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
/** Nível 0–6 (−1 = sem atividade) relativo ao máximo. */
export const nivelCalendario = (v: number, max: number) => (v <= 0 ? -1 : v < 0.2 * max ? 1 : v < 0.4 * max ? 2 : v < 0.65 * max ? 4 : 6);
export interface DadosCalendarioMes { ano: number; mes: number; valores: (number | null)[]; hoje?: number; unidade?: string; maximo?: number }
/** Mês atual em grade macia: o dia escrito em cada casa; futuro tracejado; hoje com contorno. */
export function cenaCalendarioMes(L: VizResolvida, d: DadosCalendarioMes, o: OpcoesCena = {}): Cena {
  const c = !!o.compacto, cs = c ? 38 : 44, gp = c ? 6 : 8, rx = L.id === 'organico' ? Math.round(cs * 0.3) : L.id === 'tecnico' ? 2 : L.id === 'bloco' ? 0 : 4;
  const dias = new Date(d.ano, d.mes + 1, 0).getDate(), off = new Date(d.ano, d.mes, 1).getDay(), hoje = d.hoje ?? dias - 1, oy = 20, W = 7 * cs + 6 * gp, u = d.unidade ?? '';
  const max = d.maximo ?? Math.max(1, ...d.valores.map((v) => v ?? 0));
  let seq = 0; for (let i = hoje; i >= 0 && (d.valores[i] ?? 0) > 0; i--) seq++;
  const it: Primitiva[] = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((x, i) => txt(L, i * (cs + gp) + cs / 2, 12, x, { ancora: 'middle' }));
  const alvos: Alvo[] = [];
  for (let i = 0; i < dias; i++) {
    const k = i + off, x = (k % 7) * (cs + gp), y = oy + Math.floor(k / 7) * (cs + gp), fut = i > hoje, v = fut ? 0 : d.valores[i] ?? 0, l = nivelCalendario(v, max);
    if (fut) { it.push({ t: 'retangulo', x: x + 0.5, y: y + 0.5, w: cs - 1, h: cs - 1, raio: rx, preenchimento: 'none', contorno: L.contornoForte, larguraContorno: 1, tracejado: '2 3' }, txt(L, x + cs / 2, y + cs / 2 + 4, String(i + 1), { ancora: 'middle', numero: true })); continue; }
    const f = l < 0 ? L.trilho : L.sequencial[l];
    it.push({ t: 'retangulo', x, y, w: cs, h: cs, raio: rx, preenchimento: f, contorno: i === hoje ? L.texto : undefined, larguraContorno: i === hoje ? 2 : undefined });
    it.push(txt(L, x + cs / 2, y + cs / 2 + 4, String(i + 1), { ancora: 'middle', numero: true, cor: l < 0 ? L.texto2 : L.tintaSobre(f) }));
    alvos.push({ x, y, w: cs, h: cs, rotulo: `${i + 1} ${MESES[d.mes]}`, valor: v ? `${fn(v)}${u ? ' ' + u : ''}` : 'sem atividade' });
  }
  const linhas = Math.ceil((dias + off) / 7), H = oy + linhas * (cs + gp) + (c ? 4 : 28);
  if (!c) {
    it.push(txt(L, 0, H - 8, 'menos'));
    [-1, 1, 2, 4, 6].forEach((lv, i) => it.push({ t: 'retangulo', x: 38 + i * 18, y: H - 19, w: 14, h: 14, raio: Math.min(rx, 5), preenchimento: lv < 0 ? L.trilho : L.sequencial[lv] }));
    it.push(txt(L, 38 + 5 * 18 + 4, H - 8, 'mais'), txt(L, W, H - 8, `${seq} ${seq === 1 ? 'dia seguido' : 'dias seguidos'}`, { ancora: 'end', peso: 800, cor: L.texto }));
  }
  const com = d.valores.slice(0, hoje + 1).filter((v) => (v ?? 0) > 0).length;
  return { largura: W, altura: H, itens: it, alvos, legenda: [], descricao: `${MESES[d.mes]} de ${d.ano}: ${com} de ${hoje + 1} dias com atividade; sequência de ${seq} dias.`,
    tabela: { colunas: ['dia', u || 'valor'], linhas: d.valores.slice(0, hoje + 1).map((v, i) => [String(i + 1), fn(v ?? 0)]) } };
}
export interface DadosCalendarioLongo { fim: Date; valores: number[]; semanas?: number; unidade?: string }
/** Histórico longo em grade macia (semanas em colunas). `valores`: um por dia, do mais antigo ao `fim`. */
export function cenaCalendarioLongo(L: VizResolvida, d: DadosCalendarioLongo, o: OpcoesCena = {}): Cena {
  const c = !!o.compacto, wk = d.semanas ?? (c ? 11 : 16), cs = 16, gp = 4, ox = 22, oy = 16, dow = d.fim.getDay(), u = d.unidade ?? '';
  const max = Math.max(1, ...d.valores), it: Primitiva[] = [], alvos: Alvo[] = [];
  let ultimoMes = -1;
  for (let w = 0; w < wk; w++) for (let dd = 0; dd < 7; dd++) {
    const atras = (wk - 1 - w) * 7 + (dow - dd); if (atras < 0) continue;
    const dt = new Date(d.fim); dt.setDate(d.fim.getDate() - atras);
    const v = d.valores[d.valores.length - 1 - atras] ?? 0, l = nivelCalendario(v, max), x = ox + w * (cs + gp), y = oy + dd * (cs + gp);
    if (dd === 0 && dt.getMonth() !== ultimoMes && dt.getDate() <= 7) { ultimoMes = dt.getMonth(); it.push(txt(L, x, 10, MESES[ultimoMes])); }
    it.push({ t: 'retangulo', x, y, w: cs, h: cs, raio: L.id === 'organico' ? 5 : 2, preenchimento: l < 0 ? L.trilho : L.sequencial[l], contorno: atras === 0 ? L.texto : undefined, larguraContorno: atras === 0 ? 1.5 : undefined });
    alvos.push({ x, y, w: cs, h: cs, rotulo: `${dt.getDate()} ${MESES[dt.getMonth()]}`, valor: v ? `${fn(v)}${u ? ' ' + u : ''}` : 'sem atividade' });
  }
  ['', 'S', '', 'Q', '', 'S', ''].forEach((x, i) => x && it.push(txt(L, 0, oy + i * (cs + gp) + cs - 2, x)));
  const W = ox + wk * (cs + gp), H = oy + 7 * (cs + gp) + (c ? 4 : 24);
  if (!c) { it.push(txt(L, ox, H - 6, 'menos')); [-1, 1, 2, 4, 6].forEach((lv, i) => it.push({ t: 'retangulo', x: ox + 36 + i * (cs + 2), y: H - 6 - cs + 2, w: cs - 2, h: cs - 2, raio: 4, preenchimento: lv < 0 ? L.trilho : L.sequencial[lv] })); it.push(txt(L, ox + 36 + 5 * (cs + 2) + 4, H - 6, 'mais')); }
  const ult = d.valores.slice(-wk * 7), com = ult.filter((v) => v > 0).length;
  return { largura: W, altura: H, itens: it, alvos, legenda: [], descricao: `Últimas ${wk} semanas: ${com} dias com atividade.`, tabela: { colunas: ['dias atrás', u || 'valor'], linhas: ult.map((v, i) => [String(ult.length - 1 - i), fn(v)]) } };
}

/* ---------- meta: real × esperado ---------- */
export interface DadosMeta { valor: number; meta: number; esperado?: number; unidade?: string; titulo?: string }
export function cenaMeta(L: VizResolvida, d: DadosMeta, o: OpcoesCena = {}): Cena {
  const W = o.largura ?? 420, H = 56, x = (v: number) => Math.max(0, Math.min(1, v / d.meta)) * (W - 2), bh = L.id === 'bloco' ? 18 : L.id === 'organico' ? 12 : 10, org = L.id === 'organico', u = d.unidade ?? '';
  const it: Primitiva[] = [{ t: 'retangulo', x: 0, y: 16, w: W - 2, h: bh + 10, raio: org ? (bh + 10) / 2 : 0, preenchimento: L.trilho, opacidade: 0.55 }];
  if (d.esperado != null) it.push({ t: 'retangulo', x: 0, y: 16, w: x(d.esperado), h: bh + 10, raio: org ? (bh + 10) / 2 : 0, preenchimento: L.trilho });
  it.push({ t: 'retangulo', x: 0, y: 21, w: Math.max(org ? bh : 0, x(d.valor)), h: bh, raio: org ? bh / 2 : 0, preenchimento: L.principal });
  let desc = `${d.titulo ?? 'Meta'}: ${fn(d.valor)} de ${fn(d.meta)}${u ? ' ' + u : ''}`;
  if (d.esperado != null) {
    const dif = d.valor - d.esperado, xe = x(d.esperado);
    it.push({ t: 'linha', x1: xe, x2: xe, y1: 12, y2: 30 + bh, cor: L.texto, largura: 2 }, txt(L, xe, 9, `esperado ${fn(d.esperado)}`, { ancora: 'middle', numero: true }));
    it.push(txt(L, 0, H - 1, `${dif >= 0 ? '▲' : '▼'} ${fn(Math.abs(dif))}${u ? ' ' + u : ''} ${dif >= 0 ? 'à frente' : 'atrás'}`, { peso: 800, cor: dif >= 0 ? L.sucesso : L.texto }));
    desc += `; esperado até agora ${fn(d.esperado)} (${dif >= 0 ? 'à frente' : 'atrás'} ${fn(Math.abs(dif))})`;
  }
  it.push(txt(L, W - 2, H - 1, `meta ${fn(d.meta)}`, { ancora: 'end', numero: true }));
  return { largura: W, altura: H, itens: it, alvos: [{ x: 0, y: 10, w: W, h: bh + 20, rotulo: d.titulo ?? 'Meta', valor: `${fn(d.valor)} de ${fn(d.meta)}${u ? ' ' + u : ''}` }], legenda: [], descricao: desc + '.', tabela: { colunas: ['', u || 'valor'], linhas: [['real', fn(d.valor)], ...(d.esperado != null ? [['esperado', fn(d.esperado)]] : []), ['meta', fn(d.meta)]] } };
}

/* ---------- minilinha ---------- */
export function cenaMiniLinha(L: VizResolvida, valores: number[], o: OpcoesCena & { cor?: string } = {}): Cena {
  const w = o.largura ?? 88, h = o.altura ?? 26, mx = Math.max(...valores), mn = Math.min(...valores), cor = o.cor ?? L.principal;
  const P = valores.map((v, i) => [2 + (i * (w - 4)) / Math.max(1, valores.length - 1), h - 3 - ((v - mn) / (mx - mn || 1)) * (h - 6)] as Ponto), E = P[P.length - 1];
  const it: Primitiva[] = [];
  if (L.def.area) it.push({ t: 'caminho', papel: 'area', d: `${L.caminho(P)}L${E[0].toFixed(1)} ${h}L2 ${h}Z`, preenchimento: cor, opacidadePreenchimento: 0.14 });
  it.push({ t: 'caminho', papel: 'serie', d: L.caminho(P), cor, largura: Math.min(2, L.def.traco * 0.7), ponta: 'round' });
  it.push(L.id === 'bloco' ? { t: 'retangulo', x: E[0] - 2.5, y: E[1] - 2.5, w: 5, h: 5, preenchimento: L.destaque } : { t: 'circulo', cx: E[0], cy: E[1], r: 2.4, preenchimento: cor });
  return { largura: w, altura: h, itens: it, alvos: [], legenda: [], descricao: `Tendência: de ${fn(valores[0])} a ${fn(valores[valores.length - 1])}.`, tabela: { colunas: [], linhas: [] } };
}
