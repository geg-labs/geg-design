/**
 * @geg-labs/core — fundamentos do GEG Labs Design System, sem framework.
 * Comece por `criarTemas(perfil)`. Veja docs/catalogo.md na raiz do repositório.
 */
export * from './cor/oklch';
export { gerarCores, rampa, PAPEIS_COR, TODOS_PAPEIS, type CoresTema, type PapelCor, type NomeTema, type Neutros, type Sobrescritas, type Rampa } from './tema/cores';
export * from './tema/escalas';
export { criarTemas, criarTema, type Tema, type Temas } from './tema/criar';
export * from './perfil/tipos';
export { PERFIL_PADRAO, completarPerfil, URL_SCHEMA } from './perfil/padrao';
export { PRESETS, SOBRESCRITAS_GEG_STORE } from './perfil/presets';
export { validarPerfil, type ErroPerfil, type ResultadoValidacao } from './perfil/validar';
export { migrarPerfil } from './perfil/migrar';
export { IMPLEMENTACAO, avisosDeImplementacao, type EstadoCampo } from './perfil/implementacao';
export { jsonSchemaPerfil, ESQUEMA_PERFIL, type No as NoEsquema } from './perfil/esquema';
export * from './movimento';
export * from './cobrinha';
export * from './icones';
export { variaveisCss, cssDoPerfil } from './saida/css';
export { androidDoPerfil } from './saida/android';
export { figmaDoPerfil } from './saida/figma';
export * from './verificar/contraste';
export * from './viz';
export { CATALOGO, COMPONENTES, type MetaComponente, type CategoriaComponente } from './catalogo';
export const VERSAO = '1.0.0';
