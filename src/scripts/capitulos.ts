/**
 * Sobre: o capítulo mais perto do centro da tela fica `.ativo` e traz a foto dele
 * pra frente da pilha (`data-pos="0"`); as outras ficam atrás na ordem original.
 * Portado do protótipo (docs/prototipo/pagina.html, "sobre: parágrafo mais perto do centro").
 *
 * Marcação esperada (src/components/Sobre.astro):
 *   .capitulo[data-foto]          um por capítulo, na ordem do texto
 *   #pilha figure[data-foto][data-pos]
 *
 * Sem JS, o HTML já sai com o primeiro capítulo ativo e a foto "eu" na frente.
 */

export function iniciarCapitulos(raiz: ParentNode = document): void {
  const capitulos = [...raiz.querySelectorAll<HTMLElement>('.capitulo[data-foto]')];
  const figs = [...raiz.querySelectorAll<HTMLElement>('#pilha figure[data-foto]')];
  if (!capitulos.length || !figs.length) return;

  const ordemBase = figs.map((f) => f.dataset.foto!);
  let ativo: HTMLElement | null = null;
  let fotoAtual = figs.find((f) => f.dataset.pos === '0')?.dataset.foto ?? ordemBase[0];
  let agendado = false;

  function atualizar() {
    agendado = false;
    const meio = innerHeight / 2;
    let melhor = capitulos[0];
    let dist = Infinity;
    for (const c of capitulos) {
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - meio);
      if (d < dist) {
        dist = d;
        melhor = c;
      }
    }
    if (melhor !== ativo) {
      capitulos.forEach((c) => c.classList.toggle('ativo', c === melhor));
      ativo = melhor;
    }

    const foto = melhor.dataset.foto!;
    if (foto === fotoAtual) return;
    fotoAtual = foto;
    const ordem = [foto, ...ordemBase.filter((x) => x !== foto)];
    figs.forEach((fig) => {
      fig.dataset.pos = String(ordem.indexOf(fig.dataset.foto!));
    });
  }

  function agendar() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(atualizar);
  }

  addEventListener('scroll', agendar, { passive: true });
  addEventListener('resize', agendar, { passive: true });
  atualizar();
}

iniciarCapitulos();
