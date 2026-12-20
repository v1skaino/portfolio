/**
 * Revelar ao rolar (pronto, esqueleto da Fase A).
 *
 * Adiciona a classe `.visto` a todo elemento `[data-revelar]` quando o topo dele entra
 * em 85% da altura da tela (ou se já passou da tela). Depois de visto, não sai mais.
 *
 * Uso num componente:
 *   <article data-revelar> ... </article>
 *   <script>import '../scripts/revelar';</script>
 *
 * CSS: esconda só sob `html.js` e `prefers-reduced-motion: no-preference`, por exemplo
 *   @media (prefers-reduced-motion: no-preference) {
 *     :global(html.js) .bloco:not(.visto) .entra { opacity: 0; transform: translateY(18px); }
 *   }
 * Assim, sem JS ou com "reduzir movimento", tudo aparece.
 */

const SELETOR = '[data-revelar]';

function marcar(el: Element) {
  el.classList.add('visto');
}

export function iniciarRevelar(raiz: ParentNode = document): void {
  const alvos = [...raiz.querySelectorAll(SELETOR)].filter((el) => !el.classList.contains('visto'));
  if (!alvos.length) return;

  if (!('IntersectionObserver' in window)) {
    alvos.forEach(marcar);
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        // Entrou na faixa de 85% da tela, ou já está acima dela (ex.: abriu a página com #contato).
        if (entrada.isIntersecting || entrada.boundingClientRect.bottom < 0) {
          marcar(entrada.target);
          observador.unobserve(entrada.target);
        }
      }
    },
    { rootMargin: '0px 0px -15% 0px', threshold: 0 },
  );
  alvos.forEach((el) => observador.observe(el));
}

iniciarRevelar();
