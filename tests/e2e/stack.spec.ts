import { test, expect } from '@playwright/test';
import { rolarAte } from './helpers';

const SOFTSKILLS_PT = [
  'Visão de produto',
  'Resolução de problemas',
  'Liderança de time',
  'Comunicação',
  'Iniciativa',
  'Trabalho em equipe',
  'Code review',
  'Experiência do desenvolvedor',
  'Mentoria',
  'Autonomia',
];

test.describe('Faixa "Além do código"', () => {
  test('letreiro escondido do leitor de tela e lista acessível com as 10 soft skills', async ({ page }) => {
    await page.goto('/');
    const faixa = page.locator('.faixa');
    await expect(faixa.locator('.chamada')).toHaveText('Além do código');

    const letreiros = faixa.locator('.letreiro');
    await expect(letreiros).toHaveCount(2);
    for (const l of await letreiros.all()) await expect(l).toHaveAttribute('aria-hidden', 'true');
    // Itens duplicados pro loop sem emenda: 5 x 2 em cada linha.
    await expect(faixa.locator('.letreiro.um span')).toHaveCount(10);
    await expect(faixa.locator('.letreiro.dois span')).toHaveCount(10);

    const lista = page.getByRole('list', { name: 'Soft skills' });
    await expect(lista.getByRole('listitem')).toHaveText(SOFTSKILLS_PT);
  });

  test('letreiro para no hover', async ({ page, isMobile }) => {
    test.skip(isMobile, 'hover só no desktop');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await rolarAte(page, '.faixa');
    await page.locator('.faixa .miolo').hover();
    await expect(page.locator('.letreiro.um')).toHaveCSS('animation-play-state', 'paused');
  });
});

test.describe('Stack', () => {
  test('mosaico com 28 tecnologias e ícones inline locais', async ({ page }) => {
    const externas: string[] = [];
    page.on('request', (r) => {
      if (r.url().includes('cdn.jsdelivr.net')) externas.push(r.url());
    });
    await page.goto('/');
    await rolarAte(page, '#mosaico');
    await page.waitForLoadState('networkidle');

    const itens = page.locator('.mosaico li');
    await expect(itens).toHaveCount(28);
    await expect(page.locator('.mosaico li svg')).toHaveCount(28);
    await expect(page.locator('.mosaico li').first()).toContainText('React');
    await expect(page.locator('.mosaico li').last()).toContainText('OpenClaw');
    // Cor via currentColor: o ícone herda o índigo médio.
    await expect(page.locator('.mosaico li .lg').first()).toHaveCSS('color', 'rgb(78, 85, 194)');
    expect(externas).toEqual([]);
  });

  test('filtros com contagem e aria-pressed (Review Focus 5)', async ({ page }) => {
    await page.goto('/');
    const filtros = page.getByRole('group', { name: 'Filtrar por área' });
    const botoes = filtros.getByRole('button');
    await expect(botoes).toHaveCount(7);

    const todas = filtros.locator('button[data-f="todas"]');
    await expect(todas).toContainText('Todas');
    await expect(todas.locator('small')).toHaveText('28');
    await expect(todas).toHaveAttribute('aria-pressed', 'true');
    await expect(todas).toHaveAccessibleName(/Todas.*28 tecnologias/);

    const back = filtros.locator('button[data-f="back"]');
    await expect(back.locator('small')).toHaveText('7');
    await rolarAte(page, '#mosaico');
    await back.click();
    await expect(back).toHaveAttribute('aria-pressed', 'true');
    await expect(todas).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.mosaico')).toHaveClass(/filtrando/);
    await expect(page.locator('.mosaico li.sim')).toHaveCount(7);

    // Teclado: Tab até "IA" e Enter.
    const ia = filtros.locator('button[data-f="ia"]');
    await ia.focus();
    await page.keyboard.press('Enter');
    await expect(ia).toHaveAttribute('aria-pressed', 'true');
    await expect(back).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.mosaico li.sim')).toHaveCount(3);

    await todas.click();
    await expect(page.locator('.mosaico')).not.toHaveClass(/filtrando/);
    await expect(page.locator('.mosaico li.sim')).toHaveCount(0);
  });

  test('frase do "+" pontilhado', async ({ page }) => {
    await page.goto('/');
    const frase = page.locator('.proxima-tech');
    await expect(frase.locator('b')).toHaveText('Não achou a tecnologia que você usa?');
    await expect(frase).toContainText('Me dá uma semana. Sair da zona de conforto é a parte que eu mais gosto.');
    await expect(frase.locator('.mais-tile')).toHaveAttribute('aria-hidden', 'true');
  });

  test('entrada em onda: escondido antes de rolar, visível depois', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const primeira = page.locator('.mosaico li').first();
    // Enquanto as outras seções são curtas (stubs), o mosaico pode já nascer na tela.
    const abaixoDaDobra = await page
      .locator('#mosaico')
      .evaluate((el) => el.getBoundingClientRect().top > innerHeight * 0.8);
    if (abaixoDaDobra) {
      await expect(primeira).toHaveClass(/espera/);
      await expect(primeira).toHaveCSS('opacity', '0');
    }
    await rolarAte(page, '#mosaico');
    await expect(primeira).not.toHaveClass(/espera/);
    await expect(primeira).toHaveCSS('opacity', '1');
  });

  test('com reduzir movimento, tudo aparece parado', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const itens = page.locator('.mosaico li');
    for (const li of await itens.all()) await expect(li).toHaveCSS('opacity', '1');
    await expect(page.locator('.letreiro.um')).toHaveCSS('animation-name', 'none');
  });

  test('celular: 4 colunas e filtros rolam sem vazar a página', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'só no celular');
    await page.goto('/');
    const colunas = await page
      .locator('.mosaico')
      .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(colunas).toBe(4);
    await expect(page.locator('.filtros')).toHaveCSS('overflow-x', 'auto');
    const vaza = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(vaza).toBe(false);
  });

  test('desktop: 7 colunas', async ({ page, isMobile }) => {
    test.skip(isMobile, 'só no desktop');
    await page.goto('/');
    const colunas = await page
      .locator('.mosaico')
      .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(colunas).toBe(7);
  });
});

test.describe('Stack sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('mosaico e frase visíveis', async ({ page }) => {
    await page.goto('/');
    const itens = page.locator('.mosaico li');
    await expect(itens).toHaveCount(28);
    for (const li of await itens.all()) await expect(li).toHaveCSS('opacity', '1');
    await expect(page.locator('.proxima-tech')).toBeVisible();
  });
});
