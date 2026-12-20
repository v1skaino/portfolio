/**
 * Menu do celular (Task 5). Botão .hamb abre a tela índigo em círculo (#menu.aberto).
 * - aria-expanded e aria-label (data-abrir / data-fechar) acompanham o estado.
 * - Esc fecha e devolve o foco ao botão (Review Focus 5).
 * - Clicar num link fecha o menu (a âncora segue normal e rola até a seção).
 * No desktop o botão fica escondido por CSS e nada disso aparece.
 */

export function iniciarMenu(raiz: ParentNode = document): void {
  const botao = raiz.querySelector<HTMLButtonElement>('.topo .hamb');
  const menu = raiz.querySelector<HTMLElement>('.topo #menu');
  if (!botao || !menu) return;

  const aberto = () => botao.getAttribute('aria-expanded') === 'true';

  function definir(abrir: boolean) {
    botao!.setAttribute('aria-expanded', String(abrir));
    const rotulo = abrir ? botao!.dataset.fechar : botao!.dataset.abrir;
    if (rotulo) botao!.setAttribute('aria-label', rotulo);
    menu!.classList.toggle('aberto', abrir);
  }

  botao.addEventListener('click', () => definir(!aberto()));

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => definir(false)));

  document.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape' || !aberto()) return;
    definir(false);
    botao.focus();
  });

  // Voltando pelo histórico (bfcache), a página volta como estava: fecha o menu.
  addEventListener('pageshow', (evento) => {
    if (evento.persisted && aberto()) definir(false);
  });
}

iniciarMenu();
