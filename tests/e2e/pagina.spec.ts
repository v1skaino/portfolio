import { test, expect } from '@playwright/test';

for (const rota of ['/', '/en/', '/es/']) {
  test(`${rota}: seções na ordem do protótipo`, async ({ page }) => {
    await page.goto(rota);
    const ids = await page.$$eval('[id]', (els) =>
      els.map((e) => e.id).filter((id) => ['topo', 'experiencia', 'stack', 'sobre', 'formacao', 'contato'].includes(id)),
    );
    expect(ids).toEqual(['topo', 'experiencia', 'stack', 'sobre', 'formacao', 'contato']);
    await expect(page.locator('header#topo')).toHaveCount(1);
    await expect(page.locator('main#conteudo')).toHaveCount(1);
    await expect(page.locator('footer#contato')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
  });
}

test('link "Pular para o conteúdo" aparece no foco', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const pular = page.locator('a.pular');
  await expect(pular).toBeFocused();
  await expect(pular).toHaveAttribute('href', '#conteudo');
  await expect(pular).toBeInViewport();
});

test('sem erros de JavaScript no console', async ({ page }) => {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(erros).toEqual([]);
});
