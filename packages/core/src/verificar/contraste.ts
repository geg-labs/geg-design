import { contraste, ehHex } from '../cor/oklch';
import type { CoresTema } from '../tema/cores';

/** Pares texto/fundo e UI/fundo que o sistema garante. Usado nos testes e no `geg-ds check`. */
export const PARES_CONTRASTE: { texto: keyof CoresTema; fundo: keyof CoresTema; minimo: number; uso: string }[] = [
  { texto: 'texto', fundo: 'fundo', minimo: 4.5, uso: 'texto principal no fundo' },
  { texto: 'texto', fundo: 'superficie', minimo: 4.5, uso: 'texto em cartões' },
  { texto: 'texto-2', fundo: 'superficie', minimo: 4.5, uso: 'texto secundário' },
  { texto: 'texto-2', fundo: 'fundo', minimo: 4.5, uso: 'texto secundário no fundo' },
  { texto: 'sobre-primaria', fundo: 'primaria', minimo: 4.5, uso: 'botão principal' },
  { texto: 'sobre-primaria', fundo: 'primaria-hover', minimo: 4.5, uso: 'botão principal em hover' },
  { texto: 'sobre-primaria', fundo: 'primaria-pressionada', minimo: 4.5, uso: 'botão principal pressionado' },
  { texto: 'texto-2', fundo: 'superficie-2', minimo: 4.5, uso: 'texto em campo' },
  { texto: 'foco', fundo: 'fundo', minimo: 3, uso: 'anel de foco' },
  { texto: 'cabecalho-chip-texto', fundo: 'cabecalho-chip-fundo', minimo: 4.5, uso: 'chip selecionado no cabeçalho' },
  { texto: 'sobre-primaria-suave', fundo: 'primaria-suave', minimo: 4.5, uso: 'botão tonal, chip selecionado' },
  { texto: 'primaria-texto', fundo: 'superficie', minimo: 4.5, uso: 'links e botões de texto' },
  { texto: 'sobre-sucesso-suave', fundo: 'sucesso-suave', minimo: 4.5, uso: 'etiqueta de sucesso' },
  { texto: 'sobre-aviso-suave', fundo: 'aviso-suave', minimo: 4.5, uso: 'etiqueta de aviso' },
  { texto: 'sobre-erro-suave', fundo: 'erro-suave', minimo: 4.5, uso: 'etiqueta de erro' },
  { texto: 'sobre-info-suave', fundo: 'info-suave', minimo: 4.5, uso: 'etiqueta de informação' },
  { texto: 'sobre-erro', fundo: 'erro', minimo: 4.5, uso: 'botão destrutivo' },
  { texto: 'primaria', fundo: 'superficie', minimo: 3, uso: 'controles ligados, foco' },
  { texto: 'borda-controle', fundo: 'superficie', minimo: 3, uso: 'borda de campos e caixas' },
  { texto: 'erro', fundo: 'superficie', minimo: 3, uso: 'ícone e borda de erro' },
  { texto: 'sobre-cabecalho', fundo: 'cabecalho-inicio', minimo: 4.5, uso: 'texto no cabeçalho (início)' },
  { texto: 'sobre-cabecalho', fundo: 'cabecalho-fim', minimo: 4.5, uso: 'texto no cabeçalho (fim)' },
];
export interface FalhaContraste { texto: string; fundo: string; razao: number; minimo: number; uso: string }
/** Confere os pares garantidos. Papéis sobrescritos com valores não-hex são ignorados. */
export function verificarContraste(c: CoresTema): FalhaContraste[] {
  const f: FalhaContraste[] = [];
  for (const p of PARES_CONTRASTE) {
    const a = c[p.texto], b = c[p.fundo];
    if (!ehHex(a) || !ehHex(b)) continue;
    const r = contraste(a, b);
    if (r < p.minimo - 0.005) f.push({ texto: p.texto, fundo: p.fundo, razao: +r.toFixed(2), minimo: p.minimo, uso: p.uso });
  }
  return f;
}
