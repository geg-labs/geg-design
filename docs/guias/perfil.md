# Perfil: criar, exportar, importar

O perfil (`geg.perfil.json`) guarda só **escolhas**. Tudo que é calculado (cores dos temas, tamanhos) a biblioteca deriva.
Campos e valores: [referencia/perfil.md](../referencia/perfil.md).

## No playground
- **Arquivo → Preset**: parte de um preset.
- Edite à esquerda; a prévia (Tela, Componentes, Dados, Cores) usa a própria biblioteca.
- **Exportar → Baixar** gera `<nome>.geg.json` (renomeie para `geg.perfil.json`). **Copiar** põe o JSON na área de transferência.
- **Importar** aceita arquivo ou JSON colado, v1 ou v2. Erros aparecem com o caminho do campo.
- **Salvar** guarda no navegador (vários perfis); o menu ao lado reabre.
- A aba **Exportar** também mostra o snippet React, Expo, CSS, `colors.xml` e variáveis do Figma.

## No código
```ts
import { validarPerfil, criarTemas, migrarPerfil, PRESETS, fontesNecessarias } from '@geg-labs/core';

const r = validarPerfil(json);   // { ok, erros, avisos, perfil } — perfil sempre utilizável
r.erros;                         // [{ caminho: 'tipografia.numeros', mensagem: 'valor "x" inválido; use um de: …' }]
const temas = criarTemas(r.perfil);   // { claro, escuro, perfil }
const meu = { ...PRESETS.sobrio.perfil, nome: 'Meu App' };
```
- Valores inválidos são descartados (com erro) e o resto continua valendo.
- Valores que a biblioteca guarda mas não aplica geram **aviso** (ver estados em `IMPLEMENTACAO`).
- O `GegProvider` valida sozinho e avisa no console em desenvolvimento.

## CLI
```bash
npx geg-ds init [--preset nome] [--de antigo.json] [--nome "App"] [--marca #RRGGBB]
npx geg-ds check [geg.perfil.json]     # erros, avisos e contraste dos dois temas
npx geg-ds css     -o src/geg-tema.css # variáveis sem React (sites estáticos)
npx geg-ds android -o app/src/main/res
npx geg-ds figma   -o figma-variaveis.json
```

## Editor
O `$schema` no topo do arquivo dá autocompletar e validação no VS Code. No app, aponte para
`./node_modules/@geg-labs/core/schema/perfil-2.json`.
