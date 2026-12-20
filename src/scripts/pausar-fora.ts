/**
 * Pausa as animações infinitas (deriva das ondas, letreiro, "+" da Stack) enquanto o bloco
 * está fora da tela. Ninguém vê, então não precisa gastar quadro nenhum com elas.
 *
 * Marca o bloco com `data-fora`; o CSS em global.css põe `animation-play-state: paused`.
 * Sem JS ou sem IntersectionObserver, nada é marcado e tudo anima como antes.
 */
const SELETOR = '.ondas, .faixa, .proxima-tech';

export function iniciarPausarFora(raiz: ParentNode = document): void {
  if (!('IntersectionObserver' in window)) return;
  const alvos = [...raiz.querySelectorAll<HTMLElement>(SELETOR)];
  if (!alvos.length) return;
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) e.target.toggleAttribute('data-fora', !e.isIntersecting);
    },
    // Margem pra animação já estar andando quando o bloco entra na tela.
    { rootMargin: '200px 0px' },
  );
  alvos.forEach((el) => observador.observe(el));
}

iniciarPausarFora();
