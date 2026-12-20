/**
 * Contador do "20+ projetos na fábrica" (Task 6), portado do protótipo.
 *
 * O build já escreve o número final (sem JS, ou com "reduzir movimento", fica parado nele).
 * Com JS, volta pra 0 e conta até `data-conta` (1,8 s, ease-out cúbico) quando o topo do
 * número passa de 65% da altura da tela.
 *
 * Marcação: <span data-conta="20">20</span>
 */

const DURACAO = 1800;

export function iniciarContador(el: HTMLElement): void {
  const alvo = Number(el.dataset.conta);
  if (!Number.isFinite(alvo)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = String(alvo);
    return;
  }

  let contou = false;
  el.textContent = '0';

  function conta() {
    if (contou || el.getBoundingClientRect().top > innerHeight * 0.65) return;
    contou = true;
    removeEventListener('scroll', aoRolar);
    let inicio: number | null = null;
    const passo = (agora: number) => {
      inicio ??= agora;
      const k = Math.min(1, (agora - inicio) / DURACAO);
      el.textContent = String(Math.round(alvo * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    // Garantia: se o relógio dos frames travar (aba em segundo plano), termina no número certo.
    setTimeout(() => (el.textContent = String(alvo)), DURACAO + 200);
  }

  function aoRolar() {
    requestAnimationFrame(conta);
  }

  addEventListener('scroll', aoRolar, { passive: true });
  conta();
}

document.querySelectorAll<HTMLElement>('[data-conta]').forEach(iniciarContador);
