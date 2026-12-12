import { ehHex } from '../cor/oklch';
import { ESQUEMA_PERFIL, type No } from './esquema';
import type { Perfil } from './tipos';
import { avisosDeImplementacao } from './implementacao';
import { migrarPerfil } from './migrar';

export interface ErroPerfil { caminho: string; mensagem: string }
export interface ResultadoValidacao { ok: boolean; erros: ErroPerfil[]; avisos: ErroPerfil[]; perfil: Perfil }

const ehCorCss = (v: string) => ehHex(v) || /^(rgb|rgba|hsl|oklch)\(/.test(v) || /^\d|none|solid/.test(v);

function checar(n: No, v: unknown, caminho: string, erros: ErroPerfil[], avisos: ErroPerfil[]): unknown {
  const erro = (mensagem: string) => { erros.push({ caminho, mensagem }); return undefined; };
  switch (n.t) {
    case 'enum': {
      if (n.v[0] === '2') return v === 2 || v === '2' ? 2 : erro('versao deve ser 2');
      return typeof v === 'string' && n.v.includes(v) ? v : erro(`valor "${String(v)}" inválido; use um de: ${n.v.filter(Boolean).join(', ')}`);
    }
    case 'texto': return typeof v === 'string' ? (n.max ? v.slice(0, n.max) : v) : erro('deve ser texto');
    case 'hex': return ehHex(v) ? v.toUpperCase() : erro(`cor "${String(v)}" inválida; use #RRGGBB`);
    case 'cor': return typeof v === 'string' && ehCorCss(v) ? v : erro(`cor "${String(v)}" inválida`);
    case 'num': return typeof v === 'number' && Number.isFinite(v) ? Math.min(n.max, Math.max(n.min, v)) : erro(`deve ser número entre ${n.min} e ${n.max}`);
    case 'bool': return typeof v === 'boolean' ? v : erro('deve ser verdadeiro ou falso');
    case 'lista': {
      if (!Array.isArray(v)) return erro('deve ser uma lista');
      const out = v.map((x, i) => checar(n.de, x, `${caminho}[${i}]`, erros, avisos)).filter((x) => x !== undefined);
      return [...new Set(out)];
    }
    case 'obj': {
      if (!v || typeof v !== 'object' || Array.isArray(v)) return erro('deve ser um objeto');
      const o: Record<string, unknown> = {};
      for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
        const sub = n.campos[k];
        if (!sub) { avisos.push({ caminho: caminho ? `${caminho}.${k}` : k, mensagem: 'campo desconhecido, ignorado' }); continue; }
        const r = checar(sub, x, caminho ? `${caminho}.${k}` : k, erros, avisos);
        if (r !== undefined) o[k] = r;
      }
      return o;
    }
  }
}

/**
 * Valida um perfil (objeto ou texto JSON). Aceita v1 (exportado pelo playground antigo) e migra.
 * Campos inválidos são descartados e listados em `erros`; o `perfil` retornado é sempre utilizável.
 */
export function validarPerfil(entrada: unknown): ResultadoValidacao {
  let v = entrada;
  if (typeof v === 'string') { try { v = JSON.parse(v); } catch { return { ok: false, erros: [{ caminho: '', mensagem: 'JSON inválido' }], avisos: [], perfil: {} }; } }
  const avisos: ErroPerfil[] = [], erros: ErroPerfil[] = [];
  if (v && typeof v === 'object' && !Array.isArray(v) && (v as { versao?: unknown }).versao !== 2 && (v as { $schema?: unknown }).$schema !== undefined && String((v as { $schema?: unknown }).$schema).includes('produto@1')) {
    v = migrarPerfil(v as Record<string, unknown>);
    avisos.push({ caminho: '', mensagem: 'perfil v1 migrado para v2' });
  }
  const perfil = (checar(ESQUEMA_PERFIL, v, '', erros, avisos) ?? {}) as Perfil;
  perfil.versao = 2;
  avisos.push(...avisosDeImplementacao(perfil));
  return { ok: erros.length === 0, erros, avisos, perfil };
}
