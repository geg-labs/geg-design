// Copia os woff2 (latin + latin-ext, normal) do fontsource e escreve um CSS por família,
// com o nome de família que o core usa (ex.: 'Plus Jakarta Sans', não '... Variable').
import { mkdirSync, copyFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
const req = createRequire(import.meta.url);
const FONTES = {
  jakarta: ['plus-jakarta-sans', 'Plus Jakarta Sans', '200 800'],
  inter: ['inter', 'Inter', '100 900'],
  nunito: ['nunito', 'Nunito', '200 1000'],
  mono: ['jetbrains-mono', 'JetBrains Mono', '100 800'],
  serifa: ['source-serif-4', 'Source Serif 4', '200 900'],
  archivo: ['archivo', 'Archivo', '100 900'],
};
const FAIXAS = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
};
mkdirSync('dist/arquivos', { recursive: true });
const todos = [];
for (const [chave, [pasta, familia, pesos]] of Object.entries(FONTES)) {
  const base = join(dirname(req.resolve(`@fontsource-variable/${pasta}/package.json`)), 'files');
  let css = `/* ${familia} · SIL Open Font License 1.1 · via fontsource */\n`;
  for (const [sub, faixa] of Object.entries(FAIXAS)) {
    const arq = `${pasta}-${sub}-wght-normal.woff2`;
    if (!existsSync(join(base, arq))) continue;
    copyFileSync(join(base, arq), join('dist/arquivos', arq));
    css += `@font-face{font-family:'${familia}';font-style:normal;font-display:swap;font-weight:${pesos};src:url(./arquivos/${arq}) format('woff2-variations'),url(./arquivos/${arq}) format('woff2');unicode-range:${faixa}}\n`;
  }
  writeFileSync(`dist/${chave}.css`, css);
  todos.push(`@import './${chave}.css';`);
}
writeFileSync('dist/todas.css', todos.join('\n') + '\n');
console.log('fontes:', Object.keys(FONTES).join(', '));
