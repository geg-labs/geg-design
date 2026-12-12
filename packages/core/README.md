# @geg-labs/core

Núcleo do GEG Labs Design System, sem framework: perfil de produto (tipos, `validarPerfil`, `migrarPerfil`, `PRESETS`,
JSON Schema), temas (`criarTemas`), movimento, cobrinha, ícones, cenas de gráfico, `CATALOGO` e a CLI `geg-ds`.

Use com `@geg-labs/react` (web) ou `@geg-labs/native` (Expo). Guia para agentes:
https://github.com/geg-labs/geg-design/blob/main/AGENTS.md · Catálogo: https://github.com/geg-labs/geg-design/blob/main/docs/catalogo.md

```bash
npx geg-ds init --marca "#2563EB"   # cria geg.perfil.json
npx geg-ds check                    # valida e confere contraste
```

```ts
import { validarPerfil, criarTemas, fontesNecessarias, CATALOGO } from '@geg-labs/core';
```

Experimental (sem semver): `@geg-labs/core/experimental`. Schema: `@geg-labs/core/schema/perfil-2.json`.
