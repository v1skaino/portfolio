/**
 * Stack: entrada do mosaico em onda diagonal e filtros por área (portado do protótipo).
 *
 * - Entrada: com JS e sem "reduzir movimento", as peças ganham `.espera` (escondidas, ver CSS
 *   em Stack.astro, que só esconde sob html.js + no-preference). Quando o mosaico chega a 80%
 *   da tela, cada peça recebe um atraso proporcional a coluna + linha e vira `.chegou`.
 * - Filtros: botões `[data-f]` dentro de `.filtros`; o clicado fica `aria-pressed="true"`,
 *   o mosaico ganha `.filtrando` e as peças da área (`data-a`, áreas separadas por espaço) ganham `.sim`.
 */

const PASSO_MS = 55;
const ZERAR_ATRASO_MS = 1600;

export function iniciarStack(raiz: ParentNode = document): void {
  const mosaico = raiz.querySelector<HTMLElement>('#mosaico');
  if (!mosaico) return;
  const pecas = [...mosaico.children] as HTMLElement[];
  if (!pecas.length) return;

  // ---- entrada em onda diagonal
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduz) {
    pecas.forEach((li) => li.classList.add('espera'));
    let entrou = false;
    const entrar = () => {
      if (entrou || mosaico.getBoundingClientRect().top > innerHeight * 0.8) return;
      entrou = true;
      removeEventListener('scroll', aoRolar);
      const primeira = pecas[0]!;
      const topo0 = primeira.offsetTop;
      const esquerda0 = primeira.offsetLeft;
      const largura = primeira.offsetWidth || 1;
      const altura = primeira.offsetHeight || 1;
      pecas.forEach((li) => {
        const coluna = Math.round((li.offsetLeft - esquerda0) / largura);
        const linha = Math.round((li.offsetTop - topo0) / altura);
        li.style.setProperty('--atraso', `${(coluna + linha) * PASSO_MS}ms`);
        li.classList.add('chegou');
        li.classList.remove('espera');
      });
      // Depois da entrada, hover e filtro respondem sem atraso.
      setTimeout(() => pecas.forEach((li) => li.style.setProperty('--atraso', '0ms')), ZERAR_ATRASO_MS);
    };
    const aoRolar = () => requestAnimationFrame(entrar);
    addEventListener('scroll', aoRolar, { passive: true });
    entrar();
  }

  // ---- filtros
  const botoes = [...raiz.querySelectorAll<HTMLButtonElement>('.filtros button[data-f]')];
  botoes.forEach((botao) =>
    botao.addEventListener('click', () => {
      botoes.forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
      const filtro = botao.dataset.f ?? 'todas';
      const filtrando = filtro !== 'todas';
      mosaico.classList.toggle('filtrando', filtrando);
      pecas.forEach((li) =>
        li.classList.toggle('sim', filtrando && (li.dataset.a ?? '').split(' ').includes(filtro)),
      );
    }),
  );
}

iniciarStack();
