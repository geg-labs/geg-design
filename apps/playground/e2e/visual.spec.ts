import { test, expect, type Page } from '@playwright/test';

const PRESETS = ['equilibrado', 'expressivo', 'geg-store'];
const TEMAS = ['Claro', 'Escuro'];
const LARGURAS = [['Celular', 390], ['Desktop', 1280]] as const;

async function abrir(page: Page, preset: string) {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.text().includes('[geg]')) erros.push(m.text()); });
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.getByLabel('Começar de um preset').selectOption(preset);
  await page.evaluate(() => document.fonts.ready);
  return erros;
}
const escolher = (page: Page, grupo: string, opcao: string) => page.getByRole('radiogroup', { name: grupo }).getByRole('radio', { name: opcao }).click();

for (const preset of PRESETS) {
  for (const tema of TEMAS) {
    for (const [largura, px] of LARGURAS) {
      test(`${preset} · ${tema} · ${largura}`, async ({ page }) => {
        const erros = await abrir(page, preset);
        await escolher(page, 'Tema', tema);
        await escolher(page, 'Largura', largura);
        for (const aba of ['Tela', 'Componentes', 'Dados']) {
          // Dados só no preset padrão: os gráficos não dependem do preset além da cor da superfície.
          if (aba === 'Dados' && preset !== 'equilibrado') continue;
          await page.getByRole('tab', { name: aba }).click();
          const moldura = page.locator('.pg-moldura');
          await page.waitForTimeout(150);
          // Sem rolagem lateral dentro da largura escolhida.
          const lateral = await moldura.evaluate((m) => m.scrollWidth - m.clientWidth);
          expect(lateral, `${aba}: rolagem lateral`).toBeLessThanOrEqual(1);
          expect(await moldura.evaluate((m) => m.getBoundingClientRect().width)).toBeLessThanOrEqual(px + 2);
          await expect(moldura).toHaveScreenshot(`${preset}-${tema}-${largura}-${aba}.png`.toLowerCase(), { fullPage: false });
        }
        expect(erros).toEqual([]);
      });
    }
  }
}

for (const tema of TEMAS) {
  for (const [largura, px] of LARGURAS) {
    test(`composições · ${tema} · ${largura}`, async ({ page }) => {
      const erros = await abrir(page, 'equilibrado');
      await escolher(page, 'Tema', tema);
      await escolher(page, 'Largura', largura);
      for (const c of ['Foco', 'Lista', 'Leitura']) {
        await escolher(page, 'Composição de exemplo', c);
        const moldura = page.locator('.pg-moldura');
        await page.waitForTimeout(150);
        expect(await moldura.evaluate((m) => m.scrollWidth - m.clientWidth), `${c}: rolagem lateral`).toBeLessThanOrEqual(1);
        expect(await moldura.evaluate((m) => m.getBoundingClientRect().width)).toBeLessThanOrEqual(px + 2);
        await expect(moldura).toHaveScreenshot(`composicao-${c}-${tema}-${largura}.png`.toLowerCase());
      }
      expect(erros).toEqual([]);
    });
  }
}

test('a prévia rola por dentro no desktop e a página inteira no celular', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: 'Componentes' }).click();
  const palco = page.locator('.pg-palco');
  await palco.hover(); await page.mouse.wheel(0, 1200);
  await expect.poll(() => palco.evaluate((e) => e.scrollTop)).toBeGreaterThan(500);
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.mouse.move(200, 400); await page.mouse.wheel(0, 1200);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
});
