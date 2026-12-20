import { expect, test } from '@playwright/test';

/**
 * Ritmo vertical (Task 11, Step 4b): do fim de cada onda (ou do início da seção) até o
 * primeiro conteúdo da seção, a distância é a mesma em todas (token --espaco-pos-onda).
 * O primeiro conteúdo é o h2; no celular, Sobre e Formação começam pela foto, então vale
 * o que vier primeiro.
 */
test.beforeEach(({}, info) => {
  // Contexto próprio (viewport fixo): basta rodar num projeto.
  test.skip(info.project.name !== 'desktop', 'contexto próprio; basta um projeto');
});

for (const largura of [1440, 390]) {
  test(`mesma distância da onda até o título em todas as seções (${largura}px)`, async ({ browser }) => {
    const contexto = await browser.newContext({
      viewport: { width: largura, height: 900 },
      reducedMotion: 'reduce',
      locale: 'pt-BR',
    });
    const page = await contexto.newPage();
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const distancias = await page.evaluate(() => {
      const caixa = (s: string) => {
        const el = document.querySelector<HTMLElement>(s);
        if (!el) throw new Error(`não achei ${s}`);
        return el.getBoundingClientRect();
      };
      // Topo de layout da primeira foto da pilha (sem a rotação do transform).
      const fotoSobre = () => {
        const fig = document.querySelector<HTMLElement>('#pilha figure');
        return caixa('#pilha').top + (fig?.offsetTop ?? 0);
      };
      return {
        experiencia: caixa('#t-exp').top - caixa('.topo .ondas').bottom,
        stack: caixa('#t-stack').top - caixa('.faixa').bottom,
        sobre: Math.min(caixa('#t-sobre').top, fotoSobre()) - caixa('#sobre .onda-sobre').bottom,
        formacao: Math.min(caixa('#t-form').top, caixa('.form-foto .moldura').top) - caixa('#sobre').bottom,
        contato: caixa('#t-contato').top - caixa('#contato .ondas').bottom,
      };
    });

    const valores = Object.values(distancias);
    const menor = Math.min(...valores);
    const maior = Math.max(...valores);
    expect(maior - menor, JSON.stringify(distancias)).toBeLessThanOrEqual(4);
    expect(menor, JSON.stringify(distancias)).toBeGreaterThan(24);
    await contexto.close();
  });
}
