import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base relativa: o build funciona em qualquer pasta (GitHub Pages, artefato, arquivo local).
export default defineConfig({ plugins: [react()], base: './' });
