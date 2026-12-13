import { defineConfig } from '@playwright/test';

// Regressão visual e testes de ponta a ponta do playground (que usa a biblioteca de verdade).
// Capturas de referência: e2e/capturas, geradas no runner do CI (commit com "[atualizar-capturas]").
// Fora do CI a tolerância é maior, porque a renderização de fonte varia entre máquinas.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4173', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, trace: 'off' },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: process.env.CI ? 0.01 : 0.05, animations: 'disabled', caret: 'hide' } },
  snapshotPathTemplate: '{testDir}/capturas/{arg}{ext}',
  webServer: { command: 'pnpm preview --port 4173 --strictPort', url: 'http://localhost:4173', reuseExistingServer: !process.env.CI },
});
