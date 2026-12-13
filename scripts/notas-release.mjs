// Notas do GitHub Release: a seção da versão no CHANGELOG do core + como instalar.
import { existsSync, readFileSync } from 'node:fs';

const v = process.argv[2];
const log = existsSync('packages/core/CHANGELOG.md') ? readFileSync('packages/core/CHANGELOG.md', 'utf8') : '';
const secao = log.split(/^## /m).find((s) => s.startsWith(v + '\n'));
const mudancas = secao ? secao.slice(v.length).trim() : 'Primeira versão do GEG Labs Design System: core, react, native e fonts.';
const r = `https://github.com/geg-labs/geg-design/releases/download/v${v}`;
console.log(`${mudancas}

## Instalar

Web:
\`\`\`bash
npm i ${r}/geg-labs-core-${v}.tgz ${r}/geg-labs-react-${v}.tgz ${r}/geg-labs-fonts-${v}.tgz
\`\`\`

Expo:
\`\`\`bash
npm i ${r}/geg-labs-core-${v}.tgz ${r}/geg-labs-native-${v}.tgz
npx expo install react-native-svg expo-font @expo-google-fonts/plus-jakarta-sans @expo-google-fonts/nunito
\`\`\`

Guia: https://github.com/geg-labs/geg-design/blob/v${v}/docs/guias/projeto-novo.md`);
