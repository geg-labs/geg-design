import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { validarPerfil, cssDoPerfil } from '@geg-labs/core';

const primaria = (page: import('@playwright/test').Page) =>
  page.evaluate(() => getComputedStyle(document.querySelector('.pg-previa')!).getPropertyValue('--geg-primaria').trim());

test('exportar → arquivo válido e consumível → importar restaura o mesmo tema', async ({ page }) => {
  await page.goto('/'); await page.evaluate(() => localStorage.clear()); await page.reload();
  await page.getByLabel('Começar de um preset').selectOption('expressivo');
  await page.getByLabel('Cor primária').first().fill('#ea580c');
  await page.getByRole('textbox', { name: 'Nome' }).fill('Compasso');
  const cor = await primaria(page);

  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportar' }).click()]);
  expect(dl.suggestedFilename()).toBe('compasso.geg.json');
  const json = JSON.parse(readFileSync((await dl.path())!, 'utf8'));
  const r = validarPerfil(json);
  expect(r.erros).toEqual([]);
  expect(r.avisos).toEqual([]);
  expect(cssDoPerfil(json)).toContain(cor);

  await page.getByLabel('Começar de um preset').selectOption('sobrio');
  expect(await primaria(page)).not.toBe(cor);
  await page.getByText('Colar JSON').click();
  await page.getByLabel('JSON do perfil').fill(JSON.stringify(json));
  await page.getByRole('textbox', { name: 'Nome' }).focus();
  await expect.poll(() => primaria(page)).toBe(cor);
});

test('salvar sobrevive a recarregar; JSON inválido dá mensagens legíveis', async ({ page }) => {
  await page.goto('/'); await page.evaluate(() => localStorage.clear()); await page.reload();
  await page.getByRole('textbox', { name: 'Nome' }).fill('Atlas');
  await page.getByRole('button', { name: 'Salvar' }).click();
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Nome' })).toHaveValue('Atlas');

  await page.getByText('Colar JSON').click();
  await page.getByLabel('JSON do perfil').fill('{"versao":2,"marca":{"primaria":"azul"},"forma":{"raio":"quadrado"}}');
  await page.getByRole('textbox', { name: 'Nome' }).focus();
  await expect(page.locator('.pg-msgs')).toContainText('marca.primaria');
  await expect(page.locator('.pg-msgs')).toContainText('forma.raio');
});
