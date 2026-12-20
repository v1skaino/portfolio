import { test, expect } from '@playwright/test';
import { fixarRelogio, rolarAte } from './helpers';
import { pessoa, rotaCurriculo } from '../../src/data/pessoa';
import { rotaDe, t, type Idioma } from '../../src/i18n';

const idiomas: Idioma[] = ['pt', 'en', 'es'];

test('PT: título, frase e rodapé do contato', async ({ page }) => {
  await fixarRelogio(page);
  await page.goto('/');
  const contato = page.locator('footer#contato');
  await expect(contato.locator('h2')).toHaveText('Vamos conversar?');
  await expect(contato).toContainText(
    'Me chama no LinkedIn pra gente conversar. Meus projetos pessoais ficam no GitHub.',
  );
  await expect(contato).toContainText('© 2026 Lucas Viscaino');
  const topo = contato.locator('a[href="#topo"]');
  await expect(topo).toHaveCount(1);
  await expect(topo).toContainText('Voltar ao topo');
  // Sem seletor de idioma e sem nome gigante no rodapé.
  await expect(contato.locator('.idioma, .assinatura')).toHaveCount(0);
});

test('rodapé atualiza o ano no navegador', async ({ page }) => {
  await fixarRelogio(page, new Date(2031, 4, 2, 12));
  await page.goto('/');
  await expect(page.locator('footer#contato')).toContainText('© 2031 Lucas Viscaino');
});

for (const idioma of idiomas) {
  test(`${idioma}: LinkedIn, GitHub e Currículo do idioma`, async ({ page, request }) => {
    const d = t(idioma);
    await page.goto(rotaDe(idioma));
    const links = page.locator('footer#contato .links a');
    await expect(links).toHaveCount(3);

    const linkedin = links.nth(0);
    await expect(linkedin).toHaveAttribute('href', pessoa.linkedin);
    await expect(linkedin).toHaveAttribute('target', '_blank');
    await expect(linkedin).toHaveAttribute('rel', /noopener/);
    await expect(linkedin).toContainText(d.contato.links.linkedin.titulo);

    const github = links.nth(1);
    await expect(github).toHaveAttribute('href', pessoa.github);
    await expect(github).toHaveAttribute('target', '_blank');
    await expect(github).toHaveAttribute('rel', /noopener/);
    await expect(github).toContainText(d.contato.links.github.titulo);

    const cv = links.nth(2);
    await expect(cv).toContainText(d.contato.links.curriculo.titulo);
    await expect(cv).toHaveAttribute('href', rotaCurriculo(idioma));
    await expect(cv).toHaveAttribute('download', /\.pdf$/);
    const resposta = await request.get(rotaCurriculo(idioma));
    expect(resposta.status()).toBe(200);
    expect(resposta.headers()['content-type']).toContain('pdf');
  });

  test(`${idioma}: nenhum e-mail ou telefone no HTML da página`, async ({ request }) => {
    const html = await (await request.get(rotaDe(idioma))).text();
    expect(html).not.toContain(pessoa.email);
    expect(html).not.toContain('98180');
    expect(html).not.toMatch(/mailto:|tel:/);
  });
}

test('Voltar ao topo leva ao topo da página', async ({ page }) => {
  await page.goto('/');
  await rolarAte(page, 'footer#contato .rodape-b');
  await page.locator('footer#contato a[href="#topo"]').click();
  await expect(page.locator('#topo')).toBeInViewport();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(10);
});

test('ondas do contato derivam e param com reduzir movimento', async ({ browser }) => {
  for (const [movimento, esperado] of [
    ['no-preference', /deriva/],
    ['reduce', /^none$/],
  ] as const) {
    const contexto = await browser.newContext({ reducedMotion: movimento });
    const page = await contexto.newPage();
    await page.goto('/');
    const nomes = await page
      .locator('footer#contato .ondas .camada svg')
      .evaluateAll((svgs) => svgs.map((s) => getComputedStyle(s).animationName));
    expect(nomes).toHaveLength(4);
    for (const nome of nomes) expect(nome).toMatch(esperado);
    await contexto.close();
  }
});

test('ondas do contato têm o dobro da largura (a deriva de -50% não abre buraco)', async ({ page }) => {
  await page.goto('/');
  const medidas = await page
    .locator('footer#contato .ondas .camada svg')
    .evaluateAll((svgs) =>
      svgs.map((s) => [s.getBoundingClientRect().width, s.parentElement!.getBoundingClientRect().width]),
    );
  for (const [svg, pai] of medidas) expect(svg).toBeCloseTo(pai * 2, 0);
});

test('sem JS: contato inteiro visível', async ({ browser }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexto.newPage();
  await page.goto('/');
  for (const seletor of ['footer#contato h2', 'footer#contato p', 'footer#contato .links a', 'footer#contato .rodape-b']) {
    const opacidades = await page.locator(seletor).evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    for (const o of opacidades) expect(o).toBe('1');
  }
  await contexto.close();
});

test('sem rolagem horizontal no contato em 320px', async ({ browser }) => {
  const contexto = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await contexto.newPage();
  await page.goto('/');
  const larguras = await page.locator('footer#contato').evaluate((el) => ({
    contato: el.scrollWidth,
    tela: document.documentElement.clientWidth,
  }));
  expect(larguras.contato).toBeLessThanOrEqual(larguras.tela);
  await contexto.close();
});
