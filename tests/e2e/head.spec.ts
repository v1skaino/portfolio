import { test, expect } from '@playwright/test';

const site = 'https://viscaino.dev';
const casos = [
  { idioma: 'pt', rota: '/', md: '/cv.md' },
  { idioma: 'en', rota: '/en/', md: '/en/cv.md' },
  { idioma: 'es', rota: '/es/', md: '/es/cv.md' },
] as const;

function tipos(no: unknown): string[] {
  if (Array.isArray(no)) return no.flatMap(tipos);
  if (no && typeof no === 'object') {
    const obj = no as Record<string, unknown>;
    const proprio = typeof obj['@type'] === 'string' ? [obj['@type'] as string] : [];
    return [...proprio, ...Object.values(obj).flatMap(tipos)];
  }
  return [];
}

for (const { idioma, rota, md } of casos) {
  test.describe(`head ${idioma}`, () => {
    test.beforeEach(async ({ page }) => {
      // Garante que a página PT não redireciona pela detecção automática.
      await page.addInitScript((i) => localStorage.setItem('idioma', i), idioma);
      await page.goto(rota);
    });

    test('title, description e canonical', async ({ page }) => {
      await expect(page).toHaveTitle(/Lucas Viscaino/);
      const descricao = await page.locator('meta[name="description"]').getAttribute('content');
      expect(descricao?.length).toBeGreaterThan(30);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site}${rota}`);
    });

    test('hreflang das três versões e x-default', async ({ page }) => {
      const alternados = page.locator('link[rel="alternate"][hreflang]');
      await expect(alternados).toHaveCount(4);
      const esperado: Record<string, string> = {
        'pt-BR': `${site}/`,
        en: `${site}/en/`,
        es: `${site}/es/`,
        'x-default': `${site}/`,
      };
      for (const [lang, href] of Object.entries(esperado)) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute('href', href);
      }
    });

    test('Open Graph, Twitter e theme-color', async ({ page }) => {
      const og = (p: string) => page.locator(`meta[property="${p}"]`);
      expect(await og('og:image').getAttribute('content')).toMatch(new RegExp(`/og/${idioma}\\.png$`));
      await expect(og('og:image:width')).toHaveAttribute('content', '1200');
      await expect(og('og:image:height')).toHaveAttribute('content', '630');
      await expect(og('og:type')).toHaveAttribute('content', 'profile');
      await expect(og('og:url')).toHaveAttribute('content', `${site}${rota}`);
      await expect(og('og:locale')).toHaveCount(1);
      await expect(og('og:locale:alternate')).toHaveCount(2);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#2b2f7a');
    });

    test('favicons e manifest', async ({ page }) => {
      await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveCount(1);
      await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
      await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
    });

    test('JSON-LD Person com sameAs e alumniOf', async ({ page }) => {
      const bruto = await page.locator('script[type="application/ld+json"]').textContent();
      const dados = JSON.parse(bruto ?? '{}');
      expect(tipos(dados)).toContain('Person');
      expect(tipos(dados)).toContain('WebSite');
      const grafo: Record<string, unknown>[] = dados['@graph'] ?? [dados];
      const pessoa = grafo.find((n) => n['@type'] === 'Person') as Record<string, any>;
      expect(pessoa.name).toBe('Lucas Viscaino');
      expect(pessoa.sameAs).toEqual(
        expect.arrayContaining(['https://www.linkedin.com/in/lucas-viscaino-713a6b223/', 'https://github.com/v1skaino']),
      );
      expect(JSON.stringify(pessoa.alumniOf)).toContain('Universidade de Sorocaba');
    });

    test('link alternativo pro currículo em Markdown', async ({ page }) => {
      await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute('href', md);
    });

    test('<html> recebe a classe js', async ({ page }) => {
      await expect(page.locator('html')).toHaveClass(/\bjs\b/);
    });
  });
}

test('arquivos estáticos de ícone e manifest existem', async ({ request }) => {
  for (const caminho of [
    '/favicon.svg',
    '/icons/favicon-16.png',
    '/icons/favicon-32.png',
    '/icons/apple-touch-icon.png',
    '/icons/icon-512.png',
    '/site.webmanifest',
    '/robots.txt',
  ]) {
    expect((await request.get(caminho)).status(), caminho).toBe(200);
  }
});

test('sitemap lista as 3 rotas e não lista /cv/ nem /og/', async ({ request }) => {
  const indice = await (await request.get('/sitemap-index.xml')).text();
  const mapas = [...indice.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(mapas.length).toBeGreaterThan(0);
  let urls: string[] = [];
  for (const mapa of mapas) {
    const xml = await (await request.get(mapa)).text();
    urls = urls.concat([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
  expect(urls).toEqual(expect.arrayContaining([`${site}/`, `${site}/en/`, `${site}/es/`]));
  expect(urls.some((u) => /\/(cv|og)\//.test(u))).toBe(false);
});
