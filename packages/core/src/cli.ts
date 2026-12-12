/**
 * geg-ds — linha de comando do GEG Labs Design System.
 *   geg-ds init [--preset nome] [--de arquivo.json] [--nome "App"] [--marca #RRGGBB]
 *   geg-ds check [geg.perfil.json]
 *   geg-ds css [geg.perfil.json] [-o geg-tema.css]
 *   geg-ds android [geg.perfil.json] [-o app/src/main/res]
 *   geg-ds figma [geg.perfil.json] [-o figma-variaveis.json]
 *   geg-ds schema [-o perfil-2.json]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validarPerfil } from './perfil/validar';
import { PRESETS } from './perfil/presets';
import { URL_SCHEMA } from './perfil/padrao';
import { jsonSchemaPerfil } from './perfil/esquema';
import { criarTemas } from './tema/criar';
import { verificarContraste } from './verificar/contraste';
import { cssDoPerfil } from './saida/css';
import { androidDoPerfil } from './saida/android';
import { figmaDoPerfil } from './saida/figma';
import { catalogoMarkdown, perfilMarkdown } from './saida/docs';
import type { Perfil } from './perfil/tipos';

const [cmd = 'ajuda', ...args] = process.argv.slice(2);
const flag = (n: string) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const posicional = () => args.find((a, i) => !a.startsWith('-') && !(i > 0 && args[i - 1].startsWith('-')));
const ARQ = 'geg.perfil.json';
const sair = (msg: string, cod = 1): never => { console.error(msg); process.exit(cod); };

function lerPerfil(caminho = posicional() ?? ARQ): Perfil {
  if (!existsSync(caminho)) sair(`Não encontrei ${caminho}. Rode "geg-ds init" para criar um perfil.`);
  const r = validarPerfil(readFileSync(caminho, 'utf8'));
  for (const a of r.avisos) console.warn(`aviso  ${a.caminho || '(raiz)'}: ${a.mensagem}`);
  for (const e of r.erros) console.error(`erro   ${e.caminho || '(raiz)'}: ${e.mensagem}`);
  return r.perfil;
}
function escrever(caminho: string, conteudo: string) { mkdirSync(dirname(resolve(caminho)), { recursive: true }); writeFileSync(caminho, conteudo); console.log(`escrito ${caminho}`); }

switch (cmd) {
  case 'init': {
    if (existsSync(ARQ) && !args.includes('--forcar')) sair(`${ARQ} já existe. Use --forcar para sobrescrever.`);
    let p: Perfil = {};
    const de = flag('--de');
    if (de) { const r = validarPerfil(readFileSync(de, 'utf8')); if (!r.ok) r.erros.forEach((e) => console.error(`erro ${e.caminho}: ${e.mensagem}`)); p = r.perfil; }
    const preset = flag('--preset');
    if (preset) { if (!PRESETS[preset]) sair(`Preset desconhecido. Use: ${Object.keys(PRESETS).join(', ')}`); p = { ...PRESETS[preset].perfil, ...p }; }
    const nome = flag('--nome'), marca = flag('--marca');
    p = { $schema: URL_SCHEMA, versao: 2, ...p, ...(nome ? { nome } : {}), ...(marca ? { marca: { ...(p.marca || {}), primaria: marca } } : {}) };
    const r = validarPerfil(p);
    if (!r.ok) sair(r.erros.map((e) => `${e.caminho}: ${e.mensagem}`).join('\n'));
    escrever(ARQ, JSON.stringify({ $schema: URL_SCHEMA, ...r.perfil }, null, 2) + '\n');
    break;
  }
  case 'check': {
    const caminho = posicional() ?? ARQ;
    const r = validarPerfil(existsSync(caminho) ? readFileSync(caminho, 'utf8') : sair(`Não encontrei ${caminho}.`));
    r.avisos.forEach((a) => console.warn(`aviso  ${a.caminho || '(raiz)'}: ${a.mensagem}`));
    r.erros.forEach((e) => console.error(`erro   ${e.caminho || '(raiz)'}: ${e.mensagem}`));
    const T = criarTemas(r.perfil);
    let falhas = 0;
    for (const m of ['claro', 'escuro'] as const) for (const f of verificarContraste(T[m].cores)) { falhas++; console.error(`contraste ${m}: ${f.texto} sobre ${f.fundo} = ${f.razao}:1 (mínimo ${f.minimo}, ${f.uso})`); }
    if (r.erros.length || falhas) sair(`\n${r.erros.length} erro(s) no perfil, ${falhas} falha(s) de contraste.`);
    console.log(`ok: perfil "${T.perfil.nome}" válido; contraste conferido nos temas claro e escuro.`);
    break;
  }
  case 'css': escrever(flag('-o') ?? 'geg-tema.css', cssDoPerfil(lerPerfil())); break;
  case 'android': { const o = flag('-o') ?? 'res'; for (const [k, v] of Object.entries(androidDoPerfil(lerPerfil()))) escrever(join(o, k), v); break; }
  case 'figma': escrever(flag('-o') ?? 'figma-variaveis.json', JSON.stringify(figmaDoPerfil(lerPerfil()), null, 2)); break;
  case 'schema': { const s = JSON.stringify(jsonSchemaPerfil(), null, 2) + '\n'; const o = flag('-o'); o ? escrever(o, s) : console.log(s); break; }
  case 'gerar-repo': {
    // Uso interno do repositório: regenera os arquivos derivados versionados.
    const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
    escrever(join(raiz, 'packages/core/schema/perfil-2.json'), JSON.stringify(jsonSchemaPerfil(), null, 2) + '\n');
    escrever(join(raiz, 'web/tokens.css'), cssDoPerfil(PRESETS['geg-store'].perfil));
    escrever(join(raiz, 'web/tokens-padrao.css'), cssDoPerfil({}));
    for (const [k, v] of Object.entries(androidDoPerfil(PRESETS['geg-store'].perfil))) escrever(join(raiz, 'android/geg-store', k), v);
    escrever(join(raiz, 'docs/catalogo.md'), catalogoMarkdown());
    escrever(join(raiz, 'docs/referencia/perfil.md'), perfilMarkdown());
    escrever(join(raiz, 'figma/variaveis-geg-store.json'), JSON.stringify(figmaDoPerfil(PRESETS['geg-store'].perfil), null, 2) + '\n');
    break;
  }
  default:
    console.log(`geg-ds — GEG Labs Design System

  init      cria geg.perfil.json   (--preset ${Object.keys(PRESETS).join('|')}, --de antigo.json, --nome, --marca #RRGGBB)
  check     valida o perfil e confere o contraste dos dois temas
  css       gera variáveis CSS do perfil (-o arquivo)
  android   gera colors.xml e dimens.xml (-o pasta res)
  figma     gera variáveis para importar no Figma (-o arquivo)
  schema    imprime o JSON Schema do perfil`);
}
