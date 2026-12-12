import { PRESETS, URL_SCHEMA, validarPerfil, type Perfil, type ResultadoValidacao } from '@geg-labs/core';

const CHAVE = 'geg-ds:perfis', ATUAL = 'geg-ds:atual';
export interface Salvo { nome: string; perfil: Perfil; em: string }

export function lerSalvos(): Salvo[] {
  try { return JSON.parse(localStorage.getItem(CHAVE) || '[]'); } catch { return []; }
}
export function salvar(nome: string, perfil: Perfil) {
  const l = lerSalvos().filter((s) => s.nome !== nome);
  l.unshift({ nome, perfil, em: new Date().toISOString() });
  localStorage.setItem(CHAVE, JSON.stringify(l.slice(0, 30)));
}
export function apagar(nome: string) { localStorage.setItem(CHAVE, JSON.stringify(lerSalvos().filter((s) => s.nome !== nome))); }
export function lerAtual(): Perfil {
  try { const t = localStorage.getItem(ATUAL); if (t) { const r = validarPerfil(t); if (r.ok || Object.keys(r.perfil).length) return r.perfil; } } catch { /* sem armazenamento */ }
  return { ...PRESETS.equilibrado.perfil, nome: 'Meu app' };
}
export function guardarAtual(p: Perfil) { try { localStorage.setItem(ATUAL, JSON.stringify(p)); } catch { /* sem armazenamento */ } }

/** JSON pronto para o app: com $schema e versão, sem campos vazios. */
export function exportar(p: Perfil): string {
  const limpo = (v: unknown): unknown => {
    if (Array.isArray(v)) return v;
    if (v && typeof v === 'object') { const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, limpo(x)]).filter(([, x]) => x !== undefined && x !== '' && !(x && typeof x === 'object' && !Array.isArray(x) && !Object.keys(x).length))); return o; }
    return v;
  };
  const { $schema: _s, versao: _v, ...resto } = p as Perfil & { $schema?: string };
  return JSON.stringify({ $schema: URL_SCHEMA, versao: 2, ...(limpo(resto) as object) }, null, 2) + '\n';
}
export const importar = (texto: string): ResultadoValidacao => validarPerfil(texto);
export function baixar(nome: string, texto: string, tipo = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([texto], { type: tipo }));
  a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'perfil';
