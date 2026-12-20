import { expect, test, type Page } from '@playwright/test';

/**
 * Qualidade (Task 11): tela estreita, sem JavaScript, "reduzir movimento" e foco visível.
 * Review Focus 2, 3 e 4 do plano.
 */
const rotas = ['/', '/en/', '/es/'];

/** Opacidade efetiva (produto das opacidades do elemento e de todos os ancestrais). */
async function opacidades(page: Page, seletor: string): Promise<number[]> {
  return page.$$eval(seletor, (els) =>
    els.map((el) => {
      let o = 1;
      for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
      return o;
    }),
  );
}

/** Tudo que precisa aparecer sem JS e com "reduzir movimento", com a quantidade esperada. */
const conteudo: [string, number][] = [
  ['h1', 1],
  ['.frentes > :first-child', 1],
  ['#mosaico > li', 28],
  ['#sobre .capitulo', 4],
  ['#pilha figure', 3],
];

async function conferirVisivel(page: Page) {
  for (const [seletor, qtd] of conteudo) {
    const valores = await opacidades(page, seletor);
    expect(valores, seletor).toHaveLength(qtd);
    for (const v of valores) expect(v, seletor).toBe(1);
  }
}

test.describe('qualidade', () => {
  // Estes testes montam o próprio contexto (viewport, JS, movimento): rodam uma vez só.
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'desktop', 'contexto próprio; basta um projeto');
  });

  for (const rota of rotas) {
    for (const [largura, altura] of [
      [320, 640],
      [390, 844],
      [1440, 900],
    ]) {
      test(`${rota} em ${largura}px não rola na horizontal`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: largura, height: altura }, locale: 'pt-BR' });
        const page = await ctx.newPage();
        await page.goto(rota);
        await page.evaluate(() => document.fonts.ready);
        const { largo, tela } = await page.evaluate(() => ({
          largo: document.documentElement.scrollWidth,
          tela: innerWidth,
        }));
        expect(largo).toBeLessThanOrEqual(tela);
        await ctx.close();
      });
    }

    test(`${rota} sem JavaScript mostra tudo`, async ({ browser }) => {
      const ctx = await browser.newContext({ javaScriptEnabled: false, locale: 'pt-BR' });
      const page = await ctx.newPage();
      await page.goto(rota);
      await conferirVisivel(page);
      await ctx.close();
    });

    test(`${rota} com "reduzir movimento" mostra tudo parado`, async ({ browser }) => {
      const ctx = await browser.newContext({ reducedMotion: 'reduce', locale: 'pt-BR' });
      const page = await ctx.newPage();
      await page.goto(rota);
      await conferirVisivel(page);
      const estado = await page.evaluate(() => ({
        ondas: [...document.querySelectorAll('.ondas .camada svg')].map((s) => getComputedStyle(s).animationName),
        letreiro: [...document.querySelectorAll('.letreiro')].map((s) => getComputedStyle(s).animationName),
        mais: getComputedStyle(document.querySelector('.mais-tile')!).animationName,
        rolagem: getComputedStyle(document.documentElement).scrollBehavior,
      }));
      expect(estado.ondas.length).toBeGreaterThan(0);
      for (const nome of estado.ondas) expect(nome).toBe('none');
      expect(estado.letreiro).toHaveLength(2);
      for (const nome of estado.letreiro) expect(nome).toBe('none');
      expect(estado.mais).toBe('none');
      expect(estado.rolagem).toBe('auto');
      await ctx.close();
    });
  }
});

test('Tab a partir do topo passa pelo seletor, botões do hero e filtros com foco visível', async ({ page }) => {
  await page.goto('/');
  const vistos = new Set<string>();
  for (let i = 0; i < 60 && !vistos.has('filtro'); i++) {
    await page.keyboard.press('Tab');
    const foco = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const tipo = el.closest('.seletor')
        ? 'seletor'
        : el.closest('.hero .acoes')
          ? 'hero'
          : el.closest('.filtros')
            ? 'filtro'
            : 'outro';
      return { tipo, contorno: getComputedStyle(el).outlineStyle, nome: el.textContent?.trim().slice(0, 30) };
    });
    if (!foco) continue;
    expect(foco.contorno, `foco sem contorno em "${foco.nome}"`).not.toBe('none');
    vistos.add(foco.tipo);
  }
  expect([...vistos]).toEqual(expect.arrayContaining(['seletor', 'hero', 'filtro']));
});

// Lighthouse "label-content-name-mismatch": o nome acessível tem que conter o texto visível.
for (const [rota, curriculo] of [
  ['/', 'Currículo'],
  ['/en/', 'Resume'],
  ['/es/', 'CV'],
] as const) {
  test(`${rota}: nomes acessíveis contêm o texto visível`, async ({ page }) => {
    await page.goto(rota);
    for (const sigla of ['PT', 'EN', 'ES']) {
      await expect(page.locator(`.seletor a[data-idioma="${sigla.toLowerCase()}"]`)).toHaveAccessibleName(
        new RegExp(`^${sigla}\\b`),
      );
    }
    await expect(page.locator('nav .cv-topo')).toHaveAccessibleName(new RegExp(`^${curriculo}\\b`));
    const doContato = page.locator('#contato a.baixar');
    const visivel = (await doContato.locator('b').innerText()) + ' ' + (await doContato.locator('small').innerText());
    await expect(doContato).toHaveAccessibleName(new RegExp(`^${visivel}`));
  });
}
