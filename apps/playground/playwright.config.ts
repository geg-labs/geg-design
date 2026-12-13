import { defineConfig } from '@playwright/test';

// Regressão visual e testes de ponta a ponta do playground (que usa a biblioteca de verdade).
// Base das capturas: e2e/*-snapshots. Atualizar: pnpm --filter @geg-labs/playground e2e --update-snapshots
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4173', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, trace: 'off' },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled', caret: 'hide' } },
  snapshotPathTemplate: '{testDir}/capturas/{arg}{ext}',
  webServer: { command: 'pnpm preview --port 4173 --strictPort', url: 'http://localhost:4173', reuseExistingServer: !process.env.CI },
});
