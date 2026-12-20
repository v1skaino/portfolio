import { test, expect } from '@playwright/test';

const rotas: [string, string][] = [
  ['/', 'pt-BR'],
  ['/en/', 'en'],
  ['/es/', 'es'],
];

for (const [rota, lang] of rotas) {
  test(`rota ${rota} responde 200 com lang=${lang}`, async ({ page }) => {
    const resposta = await page.goto(rota);
    expect(resposta?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
  });
}

test('CNAME publicado com viscaino.dev', async ({ request }) => {
  const resposta = await request.get('/CNAME');
  expect(resposta.status()).toBe(200);
  expect(await resposta.text()).toContain('viscaino.dev');
});
