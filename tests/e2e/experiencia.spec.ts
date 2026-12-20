import { test, expect } from '@playwright/test';
import { fixarRelogio, rolarAte } from './helpers';

const sec = '#experiencia';

test.describe('Experiência', () => {
  test.beforeEach(async ({ page }) => {
    await fixarRelogio(page);
    await page.goto('/');
  });

  test('título e tempo total de carreira', async ({ page }) => {
    await expect(page.locator(`${sec} h2#t-exp`)).toHaveText('Experiência');
    const sub = page.locator(`${sec} .exp-cabeca p`);
    await expect(sub).toHaveText(/^5 anos/);
    await expect(sub).toHaveText('5 anos entre fábrica de software e produto.');
  });

  test('durações calculadas de empresas e cargos', async ({ page }) => {
    const ambu = page.locator(`${sec} .bloco[data-nome="AmbuHelp"]`);
    const ousion = page.locator(`${sec} .bloco[data-nome="Ousion"]`);
    await expect(ambu.locator('.quando')).toContainText('mar. 2026 até hoje');
    await expect(ambu.locator('.quando .dura')).toHaveText('10 meses');
    await expect(ousion.locator('.quando')).toContainText('jan. 2022 a fev. 2026');
    await expect(ousion.locator('.quando .dura')).toHaveText('4 anos e 2 meses');

    const passagens = ousion.locator('.passagens li');
    await expect(passagens).toHaveCount(3);
    await expect(passagens.nth(0).locator('b')).toHaveText('Desenvolvedor Sênior');
    await expect(passagens.nth(0).locator('.dura')).toHaveText('2 anos e 8 meses');
    await expect(passagens.nth(1).locator('b')).toHaveText('Desenvolvedor Pleno');
    await expect(passagens.nth(1).locator('.dura')).toHaveText('9 meses');
    await expect(passagens.nth(2).locator('b')).toHaveText('Desenvolvedor Júnior');
    await expect(passagens.nth(2).locator('.dura')).toHaveText('11 meses');
  });

  test('barra de cargos proporcional ao tempo (Júnior, Pleno, Sênior)', async ({ page }) => {
    const flex = await page
      .locator(`${sec} .evolucao .barra i`)
      .evaluateAll((els) => els.map((e) => getComputedStyle(e).flexGrow));
    expect(flex).toEqual(['11', '9', '32']);
  });

  test('AmbuHelp: cargo, 5 frentes e pills de tecnologia', async ({ page }) => {
    const ambu = page.locator(`${sec} .bloco[data-nome="AmbuHelp"]`);
    await expect(ambu.locator('h3')).toHaveText('AmbuHelp');
    await expect(ambu.locator('.cargo')).toHaveText('Software Engineer, full stack');
    await expect(ambu.locator('.frentes li')).toHaveCount(5);
    await expect(ambu.locator('.frentes li b')).toHaveText([
      'Web da central',
      'App Android do motorista',
      'Backend serverless',
      'Observabilidade',
      'Agentes de IA',
    ]);
    await expect(ambu.locator('.tech span')).toHaveText([
      'React',
      'TypeScript',
      'Kotlin',
      'Deno',
      'PostgreSQL',
      'Datadog',
      'Agentes de IA',
      'MCP',
    ]);
  });

  test('Ousion: 20+ com áreas e 6 projetos, YehTime com selo', async ({ page }) => {
    const ousion = page.locator(`${sec} .bloco[data-nome="Ousion"]`);
    await expect(ousion.locator('.fabrica small')).toHaveText('projetos na fábrica');
    await expect(ousion.locator('.fabrica li')).toHaveText([
      'Front-end',
      'Back-end',
      'Mobile',
      'Arquitetura',
      'Liderança de time',
    ]);
    await expect(ousion.locator('.clientes-titulo')).toHaveText('Alguns dos projetos');
    const projetos = ousion.locator('.clientes li');
    await expect(projetos).toHaveCount(6);
    await expect(projetos.locator('b')).toHaveText(['Safra Cartões', 'UNO ERP', 'Sinky', 'BMP', 'ALESP', 'YehTime']);
    const yeh = projetos.nth(5);
    await expect(yeh).toHaveClass(/yeh/);
    await expect(yeh.locator('.selo')).toHaveText('iniciativa própria');
    await expect(ousion.locator('.clientes .selo')).toHaveCount(1);
  });

  test('contador da fábrica termina em 20', async ({ page }) => {
    await rolarAte(page, '[data-conta]');
    await expect(page.locator('[data-conta]')).toHaveText('20', { timeout: 5000 });
  });

  test('fio é desenhado e a estação acende quando o fio chega', async ({ page }) => {
    await expect(page.locator('#fio-base')).toHaveAttribute('d', /^M[\d.]+ [\d.]+ C/);
    await rolarAte(page, '.bloco[data-nome="Ousion"] .estacao');
    await expect(page.locator('.bloco[data-nome="AmbuHelp"]')).toHaveClass(/aceso/);
    await expect(page.locator('.bloco[data-nome="Ousion"]')).toHaveClass(/aceso/);
    await expect(page.locator('.bloco[data-nome="Ousion"]')).toHaveClass(/visto/);
  });
});

test.describe('Experiência: ano grande', () => {
  test('desktop: rola de 2026 (AmbuHelp) pra 2022 (Ousion)', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'ano grande só no desktop');
    await fixarRelogio(page);
    await page.goto('/');
    await expect(page.locator('#ano-onde')).toHaveText('AmbuHelp');
    await expect(page.locator('#rolo span').last()).toHaveText('2026');
    await rolarAte(page, '.bloco[data-nome="Ousion"] .estacao');
    await expect(page.locator('#ano-onde')).toHaveText('Ousion');
    await expect(page.locator('#rolo span').last()).toHaveText('2022');
    await expect(page.locator('#rolo span')).toHaveCount(1, { timeout: 2000 });
    await expect(page.locator('.ano-col')).toBeVisible();
    // volta pra cima: 2026 de novo
    await rolarAte(page, '.bloco[data-nome="AmbuHelp"] .estacao');
    await expect(page.locator('#ano-onde')).toHaveText('AmbuHelp');
    await expect(page.locator('#rolo span').last()).toHaveText('2026');
  });

  test('celular: sem ano grande e sem rolagem horizontal', async ({ page }, info) => {
    test.skip(info.project.name !== 'celular', 'só no celular');
    await page.goto('/');
    await expect(page.locator('.ano-col')).toBeHidden();
    await rolarAte(page, '.bloco[data-nome="Ousion"] .clientes');
    const larguras = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    expect(larguras[0]).toBeLessThanOrEqual(larguras[1]);
  });
});

test.describe('Experiência: sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('tudo visível, durações do build e contador em 20', async ({ page }) => {
    await page.goto('/');
    const entra = page.locator(`${sec} .entra`);
    const opacidades = await entra.evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    expect(opacidades.length).toBeGreaterThan(10);
    expect(opacidades.every((o) => o === '1')).toBe(true);
    await expect(page.locator('[data-conta]')).toHaveText('20');
    await expect(page.locator(`${sec} .exp-cabeca [data-total]`)).not.toBeEmpty();
    await expect(page.locator(`${sec} .bloco[data-nome="Ousion"] .quando .dura`)).toHaveText('4 anos e 2 meses');
    const barra = await page
      .locator(`${sec} .evolucao .barra i`)
      .first()
      .evaluate((e) => getComputedStyle(e, '::after').transform);
    expect(barra === 'none' || barra === 'matrix(1, 0, 0, 1, 0, 0)').toBe(true);
  });
});

test.describe('Experiência: reduzir movimento', () => {
  test.use({ reducedMotion: 'reduce' });

  test('conteúdo parado e visível, fio inteiro, contador direto em 20', async ({ page }) => {
    await fixarRelogio(page);
    await page.goto('/');
    const opacidades = await page
      .locator(`${sec} .entra`)
      .evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    expect(opacidades.every((o) => o === '1')).toBe(true);
    await expect(page.locator('[data-conta]')).toHaveText('20');
    // fio desenhado por inteiro: offset do traço zerado
    await expect
      .poll(() => page.locator('#fio-vivo').evaluate((e) => parseFloat(getComputedStyle(e).strokeDashoffset) || 0))
      .toBeLessThan(1);
  });
});

test('/en/ e /es/ também renderizam a seção', async ({ page }) => {
  for (const rota of ['/en/', '/es/']) {
    await page.goto(rota);
    await expect(page.locator(`${sec} .bloco`)).toHaveCount(2);
    await expect(page.locator(`${sec} .clientes li`)).toHaveCount(6);
  }
});
