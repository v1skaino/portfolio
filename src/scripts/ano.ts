/**
 * Ano grande da lateral direita da Experiência (Task 6, só no desktop), portado do protótipo.
 *
 * O bloco ativo é o último cuja estação já passou do meio da tela (a mesma linha que acende
 * o fio). Quando muda, o ano antigo sobe e sai e o novo entra por baixo; o nome da empresa
 * embaixo (#ano-onde) troca junto. Com "reduzir movimento", troca seco.
 *
 * Marcação: .bloco[data-ano][data-nome] > .estacao; #rolo > span; #ano-onde.
 */

export function iniciarAno(trilha: HTMLElement, rolo: HTMLElement, onde: HTMLElement): void {
  const blocos = [...trilha.querySelectorAll<HTMLElement>('.bloco[data-ano]')];
  if (!blocos.length) return;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  let anoAtual = rolo.querySelector('span:last-child')?.textContent?.trim() ?? '';

  function troca(ano: string, nome: string) {
    if (onde.textContent !== nome) onde.textContent = nome;
    if (ano === anoAtual) return;
    anoAtual = ano;
    const velho = rolo.querySelector<HTMLElement>('span:last-child');
    if (reduz.matches || !velho) {
      const so = document.createElement('span');
      so.textContent = ano;
      rolo.replaceChildren(so);
      return;
    }
    const novo = document.createElement('span');
    novo.textContent = ano;
    novo.className = 'vem';
    rolo.appendChild(novo);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        novo.className = '';
        velho.className = 'sai';
      }),
    );
    setTimeout(() => velho.remove(), 700);
  }

  function atualiza() {
    const linha = innerHeight * 0.5 + 2;
    let ativo = blocos[0];
    for (const b of blocos) {
      const e = (b.querySelector('.estacao') ?? b).getBoundingClientRect();
      if (e.top + e.height / 2 <= linha) ativo = b;
    }
    troca(ativo.dataset.ano!, ativo.dataset.nome ?? '');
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
  addEventListener('resize', atualiza);
  atualiza();
}

const trilha = document.getElementById('trilha');
const rolo = document.getElementById('rolo');
const onde = document.getElementById('ano-onde');
if (trilha && rolo && onde) iniciarAno(trilha, rolo, onde);
