import { defineConfig } from 'tsup';
export default defineConfig({ entry: ['src/index.ts', 'src/experimental.ts'], format: ['esm', 'cjs'], dts: true, clean: true, external: ['react', 'react-native', 'react-native-svg', '@geg-labs/core'] });
