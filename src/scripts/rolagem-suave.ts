/**
 * Rolagem suave só nos links internos (#secao), feita aqui em vez de
 * `scroll-behavior: smooth` no CSS. Assim a rolagem suave não afeta a busca do
 * navegador, o scroll de restauração nem quem rola a página por código.
 * Com "reduzir movimento" o pulo é direto. O foco vai pra seção de destino.
 */
document.addEventListener('click', (evento) => {
  if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey) return;
  const link = (evento.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link) return;
  const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
  const alvo = id ? document.getElementById(id) : null;
  if (!alvo) return;
  evento.preventDefault();
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
  history.pushState(null, '', `#${id}`);
  if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
  alvo.focus({ preventScroll: true });
});
