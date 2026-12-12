/**
 * @geg-labs/react — componentes web do GEG Labs Design System.
 * 1) import '@geg-labs/react/styles.css'  2) <GegProvider perfil={perfil}>…</GegProvider>
 * Catálogo: CATALOGO (de @geg-labs/core) e docs/catalogo.md.
 */
export { GegProvider, useGeg, useTema, type GegProviderProps, type ValorGeg } from './provedor';
export * from './componentes/identidade';
export * from './componentes/acao';
export { Campo, Selecao, Deslizante, type CampoProps, type SelecaoProps, type DeslizanteProps, type Opcao } from './componentes/entrada';
export * from './componentes/selecao';
export * from './componentes/feedback';
export * from './componentes/navegacao';
export * from './componentes/estrutura';
export * from './componentes/progresso';
export * from './componentes/dados';
export * from './componentes/graficos';
export { CATALOGO, criarTemas, validarPerfil, PRESETS, type Perfil } from '@geg-labs/core';
