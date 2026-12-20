import type { Page } from '@playwright/test';

/** Data de referência dos testes: 20/12/2026 (AmbuHelp = 10 meses, carreira = 5 anos, idade = 25). */
export const HOJE = new Date(2026, 11, 20, 12, 0, 0);

/**
 * Congela o relógio do navegador em 20/12/2026. Chame ANTES de `page.goto`.
 * Os timers continuam andando (animações e setTimeout funcionam); só `Date` fica fixo.
 */
export async function fixarRelogio(page: Page, data: Date = HOJE): Promise<void> {
  await page.clock.setFixedTime(data);
}

/**
 * Rola até o elemento ficar no meio da tela e espera os scripts de scroll reagirem
 * (dois frames + um respiro pras transições começarem).
 */
export async function rolarAte(page: Page, seletor: string): Promise<void> {
  await page.locator(seletor).first().evaluate((el) => {
    el.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
  });
  await page.evaluate(
    () =>
      new Promise<void>((pronto) =>
        requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(pronto, 50))),
      ),
  );
}
