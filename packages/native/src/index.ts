/**
 * @geg-labs/native — componentes React Native / Expo do GEG Labs Design System.
 * <GegProvider perfil={perfil}>…</GegProvider>. Mesma API do @geg-labs/react onde faz sentido.
 */
export { GegProvider, useGeg, useTema, fonte, familiaDaChave, familiasNecessarias, NATIVO, curvas, type GegProviderProps, type ValorGeg } from './provedor';
export * from './componentes/base';
export * from './componentes/entrada';
export * from './componentes/feedback';
export * from './componentes/navegacao';
export * from './componentes/estrutura';
export * from './componentes/graficos';
export { CATALOGO, criarTemas, validarPerfil, PRESETS, type Perfil } from '@geg-labs/core';
