/**
 * Seletor de idioma (Task 5). Os itens são links (<a href="/en/">) com role="button" e aria-pressed.
 * Sem JS, são links comuns pra rota de cada idioma.
 *
 * Com JS:
 *  (a) mantém o href com o #id da seção mais perto do centro da tela (a pessoa continua onde estava);
 *  (b) grava localStorage.idioma no clique (a escolha manual vence a detecção automática);
 *  (c) anima a "gota" branca esticando até o idioma novo e encolhendo nele, e só então navega.
 *      A troca dos textos vem das View Transitions (ver src/styles/secoes/topo.css).
 *  Espaço ativa o item, como num botão.
 */

/** Seções que podem virar o #hash, na ordem da página. */
export const SECOES = ['topo', 'experiencia', 'stack', 'sobre', 'formacao', 'contato'] as const;

/** Marca no sessionStorage pra nova página pular a abertura do hero (lida em Topo.astro). */
export const CHAVE_TROCA = 'troca-idioma';

const ESTICA_MS = 230;
const NAVEGA_MS = 460;

/** Distância (px) entre a linha do centro da tela e o retângulo: 0 se a linha passa por dentro. */
export function distanciaDoCentro(topo: number, base: number, centro: number): number {
  if (centro < topo) return topo - centro;
  if (centro > base) return centro - base;
  return 0;
}

/** Id da seção mais perto do centro da tela, ou null se for o topo (sem hash). */
function secaoAtual(): string | null {
  // Com o hero ainda ocupando o terço de cima da tela, a pessoa está no topo: sem hash.
  const topo = document.getElementById('topo');
  if (topo && topo.getBoundingClientRect().bottom > innerHeight / 3) return null;
  const centro = innerHeight / 2;
  let melhor: string | null = null;
  let menor = Infinity;
  for (const id of SECOES) {
    const el = document.getElementById(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.height === 0) continue;
    const dist = distanciaDoCentro(r.top, r.bottom, centro);
    if (dist < menor) {
      menor = dist;
      melhor = id;
    }
  }
  return melhor === 'topo' ? null : melhor;
}

function reduzMovimento(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function iniciarSeletor(raiz: ParentNode = document): void {
  const seletor = raiz.querySelector<HTMLElement>('.topo .seletor');
  if (!seletor) return;
  const gota = seletor.querySelector<HTMLElement>('.gota');
  const links = [...seletor.querySelectorAll<HTMLAnchorElement>('a[data-idioma]')];
  if (!links.length) return;

  // Rota de cada link sem hash, como veio do build.
  const base = new Map(links.map((a) => [a, a.getAttribute('href') ?? '/']));
  const marcadoOriginal = links.find((a) => a.getAttribute('aria-pressed') === 'true') ?? links[0];
  let navegando = false;
  let timers: number[] = [];

  // (a) hash da seção mais perto do centro
  let agendado = false;
  function atualizarHrefs() {
    agendado = false;
    const id = secaoAtual();
    for (const a of links) a.setAttribute('href', (base.get(a) ?? '/') + (id ? `#${id}` : ''));
  }
  function agendar() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(atualizarHrefs);
  }
  addEventListener('scroll', agendar, { passive: true });
  addEventListener('resize', agendar, { passive: true });
  addEventListener('hashchange', agendar);
  // No próximo quadro: medir as seções logo na carga forçava um layout síncrono.
  agendar();

  function marcar(alvo: HTMLAnchorElement) {
    for (const a of links) a.setAttribute('aria-pressed', String(a === alvo));
  }

  function poeGota(el: HTMLElement, semTransicao = false) {
    if (!gota) return;
    if (semTransicao) gota.classList.add('parada');
    gota.style.left = `${el.offsetLeft}px`;
    gota.style.width = `${el.offsetWidth}px`;
    if (semTransicao) {
      void gota.offsetWidth; // aplica a posição antes de religar a transição
      gota.classList.remove('parada');
    }
  }

  // (c) gota: aparece sobre o atual, estica cobrindo os dois e encolhe no destino.
  function animarGota(atual: HTMLAnchorElement, alvo: HTMLAnchorElement) {
    if (!gota) return;
    seletor!.classList.add('animando');
    poeGota(atual, true);
    const inicio = Math.min(atual.offsetLeft, alvo.offsetLeft);
    const fim = Math.max(atual.offsetLeft + atual.offsetWidth, alvo.offsetLeft + alvo.offsetWidth);
    gota.classList.add('esticando');
    gota.style.left = `${inicio}px`;
    gota.style.width = `${fim - inicio}px`;
    timers.push(
      window.setTimeout(() => {
        gota.classList.remove('esticando');
        poeGota(alvo);
      }, ESTICA_MS),
    );
  }

  function gravar(idioma: string) {
    try {
      localStorage.setItem('idioma', idioma);
    } catch {
      /* armazenamento bloqueado: a navegação segue mesmo assim */
    }
  }

  function escolher(alvo: HTMLAnchorElement, evento: Event) {
    gravar(alvo.dataset.idioma ?? ''); // (b) antes de sair da página
    const atual = links.find((a) => a.getAttribute('aria-pressed') === 'true');
    if (alvo === atual) {
      evento.preventDefault();
      return;
    }
    atualizarHrefs();
    try {
      sessionStorage.setItem(CHAVE_TROCA, '1');
    } catch {
      /* sem sessionStorage a abertura do hero só toca de novo */
    }
    if (reduzMovimento() || !atual || !gota) {
      marcar(alvo);
      return; // navegação normal do link
    }
    evento.preventDefault();
    if (navegando) return;
    navegando = true;
    animarGota(atual, alvo);
    marcar(alvo);
    const destino = alvo.href;
    timers.push(window.setTimeout(() => location.assign(destino), NAVEGA_MS));
  }

  for (const a of links) {
    a.addEventListener('click', (evento) => {
      if (evento.defaultPrevented || evento.button !== 0) return;
      // Ctrl/Cmd/Shift-clique abre em outra aba: deixa o navegador cuidar.
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      escolher(a, evento);
    });
    a.addEventListener('keydown', (evento) => {
      if (evento.key !== ' ' || evento.repeat) return;
      evento.preventDefault();
      a.click();
    });
  }

  // Voltando pelo histórico (bfcache): desfaz a animação e volta a marcar o idioma desta página.
  addEventListener('pageshow', (evento) => {
    if (!evento.persisted) return;
    timers.forEach(clearTimeout);
    timers = [];
    navegando = false;
    seletor.classList.remove('animando');
    gota?.classList.remove('esticando');
    marcar(marcadoOriginal);
    atualizarHrefs();
  });
}

iniciarSeletor();
