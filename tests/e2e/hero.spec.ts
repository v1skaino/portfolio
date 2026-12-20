import { test, expect } from '@playwright/test';
import { rolarAte } from './helpers';

/** URL da raiz (PT), sem casar com /en/ ou /es/. */
const RAIZ = /:\d+\/$/;

const FRASE =
  'Tecnologia é o meio, não o fim. Desenvolvo soluções pensadas para resolver dores reais de negócio.';

test.describe('hero: textos e botões', () => {
  test('nome, subtítulo, frase e botões', async ({ page }) => {
    await page.goto('/');
    const topo = page.locator('header#topo');
    await expect(page.locator('h1')).toHaveText('Lucas Viscaino');
    await expect(topo.locator('.onde')).toHaveText('Desenvolvedor full stack');
    await expect(topo.locator('.onde')).not.toContainText('Sorocaba');
    await expect(topo.locator('.texto')).toHaveText(FRASE);

    const ver = topo.getByRole('link', { name: 'Ver experiência' });
    await expect(ver).toHaveAttribute('href', '#experiencia');
    const contato = topo.locator('.acoes').getByRole('link', { name: 'Contato' });
    await expect(contato).toHaveAttribute('href', '#contato');
  });

  test('menu com os 4 links, sem o nome', async ({ page }) => {
    await page.goto('/');
    const menu = page.locator('nav .menu a');
    await expect(menu).toHaveText(['Experiência', 'Stack', 'Sobre', 'Contato']);
    expect(await menu.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual([
      '#experiencia',
      '#stack',
      '#sobre',
      '#contato',
    ]);
    await expect(page.locator('nav')).not.toContainText('Lucas Viscaino');
  });

  test('ondas do hero com 4 camadas', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#topo .ondas .camada')).toHaveCount(4);
    // Cada SVG tem o dobro da largura da faixa (senão a deriva abre um buraco no meio).
    const larguras = await page.locator('#topo .ondas').evaluate((ondas) => {
      const svg = ondas.querySelector('svg')!;
      return [ondas.clientWidth, svg.getBoundingClientRect().width];
    });
    expect(larguras[1]).toBeCloseTo(larguras[0] * 2, 0);
    // A faixa encosta nas duas bordas da tela.
    const caixa = await page.locator('#topo .ondas').boundingBox();
    expect(caixa!.x).toBe(0);
    expect(caixa!.width).toBe(page.viewportSize()!.width);
  });

  test('textos em inglês em /en/', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('h1')).toHaveText('Lucas Viscaino');
    await expect(page.locator('#topo .acoes a').first()).toHaveAttribute('href', '#experiencia');
  });
});

test.describe('menu do celular', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'celular', 'só no celular');
  });

  test('Review Focus 5: abre, fecha com Esc e devolve o foco', async ({ page }) => {
    await page.goto('/');
    const hamb = page.locator('.hamb');
    await expect(hamb).toBeVisible();
    await expect(hamb).toHaveAttribute('aria-expanded', 'false');
    await expect(hamb).toHaveAttribute('aria-label', 'Abrir menu');
    await expect(page.locator('#menu a').first()).toBeHidden();

    await hamb.click();
    await expect(hamb).toHaveAttribute('aria-expanded', 'true');
    await expect(hamb).toHaveAttribute('aria-label', 'Fechar menu');
    for (const nome of ['Experiência', 'Stack', 'Sobre', 'Contato']) {
      await expect(page.locator('#menu').getByRole('link', { name: nome })).toBeVisible();
    }

    await page.keyboard.press('Escape');
    await expect(hamb).toHaveAttribute('aria-expanded', 'false');
    await expect(hamb).toBeFocused();
    await expect(page.locator('#menu a').first()).toBeHidden();
  });

  test('clicar num link fecha o menu e leva pra seção', async ({ page }) => {
    await page.goto('/');
    const hamb = page.locator('.hamb');
    await hamb.click();
    await page.locator('#menu').getByRole('link', { name: 'Sobre' }).click();
    await expect(hamb).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#sobre$/);
  });

  test('sem JavaScript: links do menu aparecem e o botão some', async ({ browser }) => {
    const contexto = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
      isMobile: true,
      locale: 'pt-BR',
    });
    const page = await contexto.newPage();
    await page.goto('/');
    await expect(page.locator('.hamb')).toBeHidden();
    for (const a of await page.locator('#menu a').all()) {
      await expect(a).toBeVisible();
      await expect(a).toBeInViewport();
    }
    await contexto.close();
  });
});

test.describe('desktop', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'desktop', 'só no desktop');
  });

  test('menu visível e sem botão de hambúrguer', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hamb')).toBeHidden();
    await expect(page.locator('#menu a').first()).toBeVisible();
  });
});

test.describe('seletor de idioma', () => {
  test('PT marcado em /, com links pras outras rotas', async ({ page }) => {
    await page.goto('/');
    const seletor = page.locator('.seletor');
    await expect(seletor).toHaveAttribute('aria-label', 'Idioma');
    await expect(seletor.locator('a')).toHaveText(['PT', 'EN', 'ES']);
    await expect(seletor.getByText('PT')).toHaveAttribute('aria-pressed', 'true');
    await expect(seletor.getByText('EN')).toHaveAttribute('aria-pressed', 'false');
    await expect(seletor.getByText('ES')).toHaveAttribute('aria-pressed', 'false');
    await expect(seletor.getByText('EN')).toHaveAttribute('href', '/en/');
    await expect(seletor.getByText('ES')).toHaveAttribute('href', '/es/');
  });

  test('clicar EN vai pra /en/ e grava a escolha', async ({ page }) => {
    await page.goto('/');
    await page.locator('.seletor').getByText('EN').click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(await page.evaluate(() => localStorage.getItem('idioma'))).toBe('en');
    await expect(page.locator('.seletor').getByText('EN')).toHaveAttribute('aria-pressed', 'true');
  });

  test('mantém o hash da seção mais perto do centro da tela', async ({ page }) => {
    await page.goto('/');
    // Seções altas, como na página pronta, pra #sobre conseguir chegar no centro da tela.
    await page.addStyleTag({ content: '#conteudo > section { min-height: 1200px; }' });
    await rolarAte(page, '#sobre');
    const en = page.locator('.seletor').getByText('EN');
    await expect(en).toHaveAttribute('href', '/en/#sobre');
    // Clique sem rolar a página (o seletor não fica preso no topo).
    await en.evaluate((a: HTMLElement) => a.click());
    await expect(page).toHaveURL(/\/en\/#sobre$/);
    expect(await page.evaluate(() => localStorage.getItem('idioma'))).toBe('en');
  });

  test('espaço também ativa o idioma (role=button)', async ({ page }) => {
    await page.goto('/');
    const es = page.locator('.seletor').getByText('ES');
    await es.focus();
    await page.keyboard.press('Space');
    await expect(page).toHaveURL(/\/es\/$/);
  });

  // Em /en/ (a raiz redirecionaria pela escolha salva). Com ou sem bfcache, o EN volta marcado.
  test('voltar pelo histórico restaura o seletor', async ({ page }) => {
    await page.goto('/en/');
    await page.locator('.seletor').getByText('ES').click();
    await expect(page).toHaveURL(/\/es\/$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/en\/$/);
    const seletor = page.locator('.seletor');
    await expect(seletor.getByText('EN')).toHaveAttribute('aria-pressed', 'true');
    await expect(seletor.getByText('ES')).toHaveAttribute('aria-pressed', 'false');
    await expect(seletor).not.toHaveClass(/animando/);
  });

  test.describe('navegador em inglês', () => {
    test.use({ locale: 'en-US' });

    test('Review Focus 1: escolher PT no seletor e recarregar continua em PT', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/en\/$/);
      await page.locator('.seletor').getByText('PT').click();
      await expect(page).toHaveURL(RAIZ);
      await page.waitForLoadState('load');
      await page.reload();
      await page.waitForLoadState('load');
      expect(new URL(page.url()).pathname).toBe('/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    });
  });
});

test.describe('movimento', () => {
  test('reduzir movimento: hero aparece parado', async ({ browser }) => {
    const contexto = await browser.newContext({ reducedMotion: 'reduce', locale: 'pt-BR' });
    const page = await contexto.newPage();
    await page.goto('/');
    const h1 = page.locator('h1');
    expect(await h1.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    expect(
      await page.locator('#topo .ondas').evaluate((el) => getComputedStyle(el).animationName),
    ).toBe('none');
    expect(
      await page.locator('#topo .hero').evaluate((el) => getComputedStyle(el).animationName),
    ).toBe('none');
    await contexto.close();
  });

  test('sem JavaScript: hero visível', async ({ browser }) => {
    const contexto = await browser.newContext({ javaScriptEnabled: false, locale: 'pt-BR' });
    const page = await contexto.newPage();
    await page.goto('/');
    // .onde (0.85) e .texto (0.92) são um pouco translúcidos por desenho; o resto é 1.
    for (const sel of ['h1', '#topo .onde', '#topo .texto', '#topo .acoes', '#topo .ondas']) {
      const opacidade = Number(await page.locator(sel).evaluate((el) => getComputedStyle(el).opacity));
      expect(opacidade, sel).toBeGreaterThanOrEqual(0.85);
    }
    expect(await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    await expect(page.locator('.seletor a[aria-pressed="true"]')).toHaveCSS(
      'background-color',
      'rgb(255, 255, 255)',
    );
    await contexto.close();
  });
});

test.describe('botão do currículo no topo', () => {
  for (const [rota, idioma] of [['/', 'pt'], ['/en/', 'en'], ['/es/', 'es']] as const) {
    test(`em ${rota} baixa o PDF do idioma ${idioma}`, async ({ page, request }) => {
      await page.goto(rota);
      const cv = page.locator('nav .cv-topo');
      await expect(cv).toBeVisible();
      await expect(cv).toHaveAttribute('href', `/curriculo-lucas-viscaino-${idioma}.pdf`);
      await expect(cv).toHaveAttribute('download', `curriculo-lucas-viscaino-${idioma}.pdf`);
      await expect(cv).toHaveAttribute('aria-label', /.+/);
      const resposta = await request.get(`/curriculo-lucas-viscaino-${idioma}.pdf`);
      expect(resposta.status()).toBe(200);
    });
  }
});
