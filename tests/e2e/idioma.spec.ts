import { test, expect } from '@playwright/test';

test.describe('navegador em inglês', () => {
  test.use({ locale: 'en-US' });

  test('abrir / leva pra /en/', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('Review Focus 1: escolha manual PT vence a detecção', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('idioma', 'pt'));
    await page.goto('/');
    await page.waitForLoadState('load');
    await expect(page).toHaveURL(/\/$/);
    expect(new URL(page.url()).pathname).toBe('/');
    await page.reload();
    expect(new URL(page.url()).pathname).toBe('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });

  test('mantém o hash ao redirecionar', async ({ page }) => {
    await page.goto('/#contato');
    await expect(page).toHaveURL(/\/en\/#contato$/);
  });
});

test.describe('navegador em espanhol', () => {
  test.use({ locale: 'es-ES' });

  test('abrir / leva pra /es/', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/es\/$/);
  });

  test('abrir /en/ direto nunca redireciona', async ({ page }) => {
    await page.goto('/en/');
    await page.waitForLoadState('load');
    expect(new URL(page.url()).pathname).toBe('/en/');
  });
});

test.describe('navegador em francês', () => {
  test.use({ locale: 'fr-FR' });

  test('fica em /', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('load');
    expect(new URL(page.url()).pathname).toBe('/');
  });
});

test.describe('navegador em português', () => {
  test.use({ locale: 'pt-BR' });

  test('escolha manual EN salva leva pra /en/', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('idioma', 'en'));
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
  });
});
