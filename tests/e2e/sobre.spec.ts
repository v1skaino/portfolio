import { test, expect } from '@playwright/test';
import { fixarRelogio, rolarAte } from './helpers';

test.describe('Sobre', () => {
  test.beforeEach(async ({ page }) => {
    await fixarRelogio(page);
    await page.goto('/');
  });

  test('idade calculada, 4 capítulos e o fecho', async ({ page }) => {
    const sobre = page.locator('#sobre');
    await expect(sobre).toContainText('Tenho 25 anos');
    await expect(sobre.locator('[data-nasc="2001-10-09"]')).toHaveText('25');
    await expect(sobre.locator('.capitulo')).toHaveCount(4);
    await expect(sobre.locator('.capitulo .tema')).toHaveText([
      'Fora do código',
      'De onde eu venho',
      'Ao meu lado',
      'No tatame',
    ]);
    await expect(sobre.locator('.fecho')).toContainText('Família, respeito, fé em Deus e humildade.');
    await expect(sobre.locator('.fecho span')).toHaveText('É isso que eu levo comigo.');
    // Negritos vêm do dicionário (**…** vira <b>).
    await expect(sobre.locator('.capitulo b', { hasText: 'Mestre Reinaldo' })).toHaveCount(1);
  });

  test('pilha de 3 fotos decorativa, com etiquetas', async ({ page }) => {
    const palco = page.locator('#sobre .palco');
    await expect(palco).toHaveAttribute('aria-hidden', 'true');
    const figs = palco.locator('figure');
    await expect(figs).toHaveCount(3);
    await expect(palco.locator('figcaption')).toHaveText(['Eu', 'Com minha esposa', 'Muay Thai']);
    await expect(palco.locator('figure[data-foto="eu"]')).toHaveAttribute('data-pos', '0');
    // Fotos otimizadas pelo Astro (avif e webp).
    await expect(palco.locator('source[type="image/avif"]')).toHaveCount(3);
    await expect(palco.locator('source[type="image/webp"]')).toHaveCount(3);
    // Recortes do protótipo.
    await expect(palco.locator('figure[data-foto="familia"] img')).toHaveCSS('object-position', '46% 26%');
    await expect(palco.locator('figure[data-foto="luta"] img')).toHaveCSS('object-position', '40% 24%');
  });

  test('o capítulo do centro traz a foto dele pra frente', async ({ page }) => {
    await rolarAte(page, '.capitulo:has-text("Ao meu lado")');
    await expect(page.locator('.capitulo', { hasText: 'Ao meu lado' })).toHaveClass(/ativo/);
    await expect(page.locator('.pilha figure[data-foto="familia"]')).toHaveAttribute('data-pos', '0');

    await rolarAte(page, '.capitulo:has-text("No tatame")');
    await expect(page.locator('.capitulo', { hasText: 'No tatame' })).toHaveClass(/ativo/);
    await expect(page.locator('.pilha figure[data-foto="luta"]')).toHaveAttribute('data-pos', '0');
    await expect(page.locator('.pilha figure[data-foto="familia"]')).not.toHaveAttribute('data-pos', '0');

    await rolarAte(page, '.capitulo:has-text("Fora do código")');
    await expect(page.locator('.pilha figure[data-foto="eu"]')).toHaveAttribute('data-pos', '0');
    // Só um capítulo ativo por vez.
    await expect(page.locator('.capitulo.ativo')).toHaveCount(1);
  });

  test('no celular a pilha fica presa no topo', async ({ page }, info) => {
    test.skip(info.project.name !== 'celular', 'só no celular');
    await rolarAte(page, '.capitulo:has-text("No tatame")');
    const topo = await page.locator('#sobre .palco').evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(topo)).toBeLessThan(2);
    await expect(page.locator('.pilha figure[data-foto="luta"]')).toBeInViewport();
  });
});

test.describe('Formação', () => {
  test.beforeEach(async ({ page }) => {
    await fixarRelogio(page);
    await page.goto('/');
  });

  test('curso, período, selo da Uniso e Aluno Top', async ({ page }) => {
    const form = page.locator('#formacao');
    await expect(form.locator('h2')).toHaveText('Formação');
    await expect(form.locator('h3')).toHaveText('Análise e Desenvolvimento de Sistemas');
    await expect(form.locator('.form-meta')).toContainText('Universidade de Sorocaba');
    await expect(form.locator('.dura-f')).toHaveText('2021 a 2023');
    await expect(form.locator('.aluno-top b')).toHaveText('Aluno Top Uniso');
    await expect(form.locator('.aluno-top span')).toHaveText('Reconhecido como um dos destaques da turma');
    await expect(form.locator('.selo-uniso img')).toHaveAttribute('alt', 'Logo da Uniso');
    await expect(form.locator('.moldura img')).toHaveAttribute('alt', 'Campus da Universidade de Sorocaba');
    await expect(form.locator('.at-img img')).toHaveAttribute('alt', 'Arte do prêmio Aluno Top Uniso');
    await expect(form.locator('.moldura source[type="image/avif"]')).toHaveCount(1);
  });

  test('revela a foto ao rolar', async ({ page }) => {
    const form = page.locator('#formacao');
    await rolarAte(page, '#formacao');
    await expect(form).toHaveClass(/visto/);
    await expect(form.locator('.moldura')).toHaveCSS('clip-path', /inset\(0(px)?( 0(px)?)* round 28px\)/, { timeout: 3000 });
  });
});

test('todas as imagens do Sobre e da Formação têm alt', async ({ page }) => {
  await page.goto('/');
  const semAlt = await page.$$eval('#sobre img, #formacao img', (imgs) =>
    imgs.filter((i) => !i.hasAttribute('alt')).length,
  );
  expect(semAlt).toBe(0);
  // As da pilha são decorativas (alt vazio, dentro de aria-hidden); as da Formação descrevem.
  const altsForm = await page.$$eval('#formacao img', (imgs) => imgs.map((i) => i.getAttribute('alt')));
  expect(altsForm.every((a) => a && a.length > 0)).toBe(true);
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('capítulos, fotos e Formação aparecem', async ({ page }) => {
    await page.goto('/');
    for (const el of await page.locator('#sobre .capitulo').all()) {
      await expect(el).toHaveCSS('opacity', '1');
    }
    for (const el of await page.locator('#sobre .pilha figure').all()) {
      await expect(el).toHaveCSS('opacity', '1');
    }
    await expect(page.locator('#formacao .moldura')).toHaveCSS('clip-path', 'none');
    for (const el of await page.locator('#formacao .form-texto > *').all()) {
      await expect(el).toHaveCSS('opacity', '1');
    }
    await expect(page.locator('#formacao .at-img')).toHaveCSS('opacity', '1');
  });
});

test.describe('reduzir movimento', () => {
  test.use({ reducedMotion: 'reduce' });
  test('tudo visível e parado', async ({ page }) => {
    await page.goto('/');
    for (const el of await page.locator('#sobre .capitulo').all()) {
      await expect(el).toHaveCSS('opacity', '1');
    }
    for (const el of await page.locator('#sobre .pilha figure').all()) {
      await expect(el).toHaveCSS('opacity', '1');
    }
    await expect(page.locator('#formacao .moldura')).toHaveCSS('clip-path', 'none');
    await expect(page.locator('#formacao .at-img')).toHaveCSS('opacity', '1');
  });
});

test('sem rolagem horizontal no Sobre e na Formação', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  await rolarAte(page, '#formacao');
  const vaza = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  expect(vaza).toBe(false);
});
