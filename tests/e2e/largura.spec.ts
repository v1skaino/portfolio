import { expect, test } from '@playwright/test';

// Em telas largas nenhuma seção estica até a borda; na 1440 o layout aprovado não muda.
test.describe('largura das seções', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'desktop', 'cada teste define o próprio tamanho de tela; basta rodar uma vez');
  });

  test('em 1920px o conteúdo de Sobre, Formação e Contato fica dentro de 1440px centralizados', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1000 });
    await page.goto('/');
    const caixas = await page.evaluate(() =>
      ['.sobre-miolo', '#formacao', '.fb-dentro'].map((s) => {
        const r = document.querySelector(s)!.getBoundingClientRect();
        return { s, esq: Math.round(r.left), dir: Math.round(r.right), meio: Math.round(document.documentElement.clientWidth / 2) };
      }),
    );
    for (const c of caixas) {
      expect(c.dir - c.esq, c.s).toBeLessThanOrEqual(1440);
      expect(Math.abs((c.esq + c.dir) / 2 - c.meio), c.s).toBeLessThanOrEqual(2);
    }
  });

  test('em 1440px o título do Sobre continua onde foi aprovado (184px)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const esq = await page.locator('#sobre h2').evaluate((h) => Math.round(h.getBoundingClientRect().left));
    expect(Math.abs(esq - 184)).toBeLessThanOrEqual(8);
  });

  test('no celular "OpenTelemetry" cabe numa linha', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const linhas = await page.locator('.mosaico .nm', { hasText: 'OpenTelemetry' }).evaluate((el) => {
      const lh = parseFloat(getComputedStyle(el).lineHeight) || 14;
      return Math.round(el.getBoundingClientRect().height / lh);
    });
    expect(linhas).toBe(1);
  });
});
