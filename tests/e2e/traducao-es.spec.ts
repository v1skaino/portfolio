import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fixarRelogio } from './helpers';

/**
 * /es/ sem sobras de português. Usa o <body> inteiro (hero e contato ficam fora do <main>).
 *
 * "meses" não entra na lista: é a mesma palavra em espanhol ("10 meses", "4 años y 2 meses"),
 * gerada por src/lib/datas.ts. No lugar, conferimos as formas que só existem em PT
 * ("mês", "anos e") e que as durações saem em espanhol.
 */
const sobrasPT = [
  'Experiência',
  'Desenvolvedor',
  'Formação',
  'Vamos conversar',
  'Não achou',
  'até hoje',
  'Currículo',
  'Baixar currículo',
  'mês',
  'anos e ',
];

test('/es/: texto visível sem português', async ({ page }) => {
  await fixarRelogio(page);
  await page.goto('/es/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');

  const texto = await page.locator('body').innerText();
  for (const pt of sobrasPT) {
    expect(texto, `"${pt}" apareceu em /es/`).not.toContain(pt);
  }
  // Durações vêm de src/lib/datas.ts, no idioma da página.
  expect(texto).toContain('4 años y 2 meses');
  expect(texto).toContain('5 años');
});

test('/es/: atributos de acessibilidade sem português', async ({ page }) => {
  await page.goto('/es/');
  const rotulos = await page.$$eval('[aria-label], [alt], [title]', (els) =>
    els.map((e) => [e.getAttribute('aria-label'), e.getAttribute('alt'), e.getAttribute('title')].join(' ')),
  );
  const juntos = rotulos.join(' | ');
  for (const pt of ['Baixar', 'Currículo', 'Abrir menu', 'Ver em ', 'Voltar ao topo']) {
    expect(juntos, `"${pt}" apareceu em atributos de /es/`).not.toContain(pt);
  }
});

test('es.ts não tem mais o marcador TODO-traducao', () => {
  expect(readFileSync('src/i18n/es.ts', 'utf8')).not.toContain('TODO-traducao');
});
