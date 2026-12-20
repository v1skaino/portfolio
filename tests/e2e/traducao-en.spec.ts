import { expect, test } from '@playwright/test';
import { fixarRelogio } from './helpers';

/** Strings em português que não podem aparecer em /en/. */
const proibidas = [
  'Experiência',
  'Desenvolvedor',
  'Formação',
  'Vamos conversar',
  'Não achou',
  'meses',
  'até hoje',
  'Currículo',
  'Baixar currículo',
];

test.describe('tradução em inglês (/en/)', () => {
  test('html[lang] é "en"', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('o texto visível do <body> não tem português', async ({ page }) => {
    await fixarRelogio(page);
    await page.goto('/en/');
    // innerText do <body> inteiro: o hero e o contato ficam fora do <main>.
    // Comparação sem diferenciar maiúsculas: innerText aplica text-transform do CSS.
    const texto = (await page.locator('body').innerText()).toLocaleLowerCase('pt-BR');
    expect(texto).toContain('full stack developer');
    for (const termo of proibidas) {
      expect(texto, `"${termo}" apareceu em /en/`).not.toContain(termo.toLocaleLowerCase('pt-BR'));
    }
  });
});
