// Gera os .tgz dos quatro pacotes em pacotes/ (com SHA256SUMS), prontos para anexar a um GitHub Release.
// Uso: pnpm build && pnpm pacotes
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const saida = 'pacotes';
rmSync(saida, { recursive: true, force: true });
mkdirSync(saida);
const versoes = new Set();
for (const p of ['core', 'react', 'native', 'fonts']) {
  const dir = join('packages', p);
  versoes.add(JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).version);
  execFileSync('pnpm', ['pack', '--pack-destination', join('..', '..', saida)], { cwd: dir, stdio: 'inherit' });
}
if (versoes.size !== 1) throw new Error(`Os pacotes precisam ter a mesma versão: ${[...versoes].join(', ')}`);
const somas = readdirSync(saida).filter((f) => f.endsWith('.tgz')).map((f) => `${createHash('sha256').update(readFileSync(join(saida, f))).digest('hex')}  ${f}`);
writeFileSync(join(saida, 'SHA256SUMS'), somas.join('\n') + '\n');
console.log(`\nVersão ${[...versoes][0]}:\n${somas.join('\n')}`);
