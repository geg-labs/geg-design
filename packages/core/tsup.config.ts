import { defineConfig } from 'tsup';
export default defineConfig([
  { entry: ['src/index.ts', 'src/experimental.ts'], format: ['esm', 'cjs'], dts: true, clean: true, sourcemap: true, target: 'es2020' },
  { entry: ['src/cli.ts'], format: ['esm'], banner: { js: '#!/usr/bin/env node' }, target: 'node20', clean: false },
]);
