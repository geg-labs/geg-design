import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// 1) CSS da biblioteca e as fontes que o perfil usa: fontesNecessarias(perfil) → ['jakarta', 'nunito'].
//    Jakarta no texto; Nunito nos gráficos da linguagem Orgânico.
import '@geg-labs/react/styles.css';
import '@geg-labs/fonts/jakarta.css';
import '@geg-labs/fonts/nunito.css';
import './app.css';
import { App } from './App';

createRoot(document.getElementById('raiz')!).render(<StrictMode><App /></StrictMode>);
