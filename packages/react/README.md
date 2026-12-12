# @geg-labs/react

Componentes web do GEG Labs Design System. Requer `@geg-labs/core` (peer) e React 18+.

```tsx
import '@geg-labs/react/styles.css';
import '@geg-labs/fonts/jakarta.css';
import '@geg-labs/fonts/nunito.css';
import perfil from './geg.perfil.json';
import { GegProvider, Botao } from '@geg-labs/react';

<GegProvider perfil={perfil}><Botao>Começar</Botao></GegProvider>
```

Sem CSS-in-JS: as classes `geg-*` leem variáveis `--geg-*` que o `GegProvider` define. Funciona em Vite e Next.
Catálogo: https://github.com/geg-labs/geg-design/blob/main/docs/catalogo.md · Agentes: https://github.com/geg-labs/geg-design/blob/main/AGENTS.md
