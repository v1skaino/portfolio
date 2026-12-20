/**
 * Fio ondulado da Experiência (Task 6), portado do protótipo.
 *
 * Liga as estações (.estacao) de cada .bloco com uma curva que ondula pros dois lados,
 * desenhada conforme o scroll (stroke-dashoffset) com um ponto de luz (.ponta) na ponta.
 * Cada .bloco ganha `.aceso` quando o fio passa pela estação dele.
 *
 * Com "reduzir movimento", o fio aparece inteiro e todas as estações acesas.
 * Sem JS, o CSS mostra uma linha reta no lugar (ver Experiencia.astro).
 */

export function iniciarFio(trilha: HTMLElement): void {
  const fio = trilha.querySelector<SVGSVGElement>('svg.fio');
  const base = trilha.querySelector<SVGPathElement>('path.base');
  const vivo = trilha.querySelector<SVGPathElement>('path.vivo');
  const ponta = trilha.querySelector<SVGCircleElement>('circle.ponta');
  const blocos = [...trilha.querySelectorAll<HTMLElement>('.bloco')];
  if (!fio || !base || !vivo || !ponta || !blocos.length) return;

  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  let pontos: number[] = [];
  let total = 1;
  let fimY = 0;

  function estacao(b: HTMLElement): DOMRect {
    return (b.querySelector('.estacao') ?? b).getBoundingClientRect();
  }

  function monta() {
    const caixa = trilha.getBoundingClientRect();
    pontos = blocos.map((b) => {
      const e = estacao(b);
      return e.top - caixa.top + e.height / 2;
    });
    fimY = trilha.offsetHeight;
    const e0 = estacao(blocos[0]);
    const x = e0.left - caixa.left + e0.width / 2;
    const amp = Math.max(0, Math.min(28, x - 4));
    let d = `M${x} ${pontos[0]}`;
    let y0 = pontos[0];
    [...pontos.slice(1), fimY].forEach((y, i) => {
      const k = (y - y0) / 3;
      const s = i % 2 ? 1 : -1;
      d += ` C ${x + amp * s} ${y0 + k}, ${x - amp * s} ${y - k}, ${x} ${y}`;
      y0 = y;
    });
    base!.setAttribute('d', d);
    vivo!.setAttribute('d', d);
    fio!.setAttribute('viewBox', `0 0 ${fio!.getBoundingClientRect().width} ${fimY}`);
    total = vivo!.getTotalLength() || 1;
    vivo!.style.strokeDasharray = String(total);
    atualiza();
  }

  function atualiza() {
    const r = trilha.getBoundingClientRect();
    const alvo = innerHeight * 0.5 - r.top;
    const p = reduz.matches ? fimY : Math.max(pontos[0], Math.min(fimY, alvo));
    // Busca binária: comprimento do traço em que o fio chega na altura p.
    let lo = 0;
    let hi = total;
    for (let i = 0; i < 18; i++) {
      const m = (lo + hi) / 2;
      if (vivo!.getPointAtLength(m).y < p) lo = m;
      else hi = m;
    }
    if (reduz.matches) lo = total;
    vivo!.style.strokeDashoffset = String(total - lo);
    const pt = vivo!.getPointAtLength(lo);
    ponta!.setAttribute('cx', String(pt.x));
    ponta!.setAttribute('cy', String(pt.y));
    blocos.forEach((b, i) => b.classList.toggle('aceso', p >= pontos[i] - 2));
  }

  let pendente = false;
  addEventListener(
    'scroll',
    () => {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(() => {
        pendente = false;
        atualiza();
      });
    },
    { passive: true },
  );
  // O ResizeObserver já chama monta() uma vez logo depois do primeiro layout; medir aqui na
  // carga forçaria um layout síncrono (apontado pelo Lighthouse como "forced reflow").
  if ('ResizeObserver' in window) new ResizeObserver(() => monta()).observe(trilha);
  else {
    addEventListener('resize', monta);
    requestAnimationFrame(monta);
  }
  document.fonts?.ready.then(monta);
  reduz.addEventListener?.('change', atualiza);
}

const trilha = document.getElementById('trilha');
if (trilha) iniciarFio(trilha);
