import { criarTemas } from '../tema/criar';
import type { Perfil } from '../perfil/tipos';
import { ehHex } from '../cor/oklch';

const nome = (k: string) => 'geg_' + k.replace(/-/g, '_');
/** colors.xml (values/ e values-night/) e dimens.xml para apps Android nativos (ex.: GEG Store em Kotlin). */
export function androidDoPerfil(perfil: Perfil = {}): { 'values/colors.xml': string; 'values-night/colors.xml': string; 'values/dimens.xml': string } {
  const T = criarTemas(perfil);
  const cores = (o: Record<string, string>) => `<?xml version="1.0" encoding="utf-8"?>\n<!-- Gerado por @geg-labs/core a partir do perfil "${T.perfil.nome}". Não edite à mão. -->\n<resources>\n${Object.entries(o).filter(([, v]) => ehHex(v)).map(([k, v]) => `    <color name="${nome(k)}">${v}</color>`).join('\n')}\n</resources>\n`;
  const t = T.claro, d = t.densidade, r = t.raio;
  const dp = (v: number) => (v >= 999 ? '999dp' : `${v}dp`);
  const dimens = { raio_controle: dp(r.controle), raio_campo: dp(r.campo), raio_cartao: dp(r.cartao), raio_chip: dp(r.chip), raio_etiqueta: dp(r.etiqueta), altura_controle: dp(d.controle), margem: dp(d.margem), vao: dp(d.vao), linha: dp(d.linha), linha_tabela: dp(d.linhaTabela), alvo_toque: dp(d.alvoToque), texto_corpo: `${d.fonte}sp`, texto_titulo: `${t.tipografia.tamanhos.titulo}sp`, texto_meta: `${t.tipografia.tamanhos.meta}sp` };
  const xmlDim = `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n${Object.entries(dimens).map(([k, v]) => `    <dimen name="geg_${k}">${v}</dimen>`).join('\n')}\n    <integer name="geg_mov_curta">${t.movimento.duracao.curta}</integer>\n    <integer name="geg_mov_media">${t.movimento.duracao.media}</integer>\n</resources>\n`;
  return { 'values/colors.xml': cores(T.claro.cores), 'values-night/colors.xml': cores(T.escuro.cores), 'values/dimens.xml': xmlDim };
}
