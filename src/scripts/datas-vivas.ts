/**
 * Datas vivas (pronto, esqueleto da Fase A).
 *
 * O build já escreve as durações, a idade e o ano; este script só recalcula no navegador
 * (caso o site fique meses sem novo build) e troca o texto quando mudou.
 * Idioma: lido de <html lang> (pt-BR, en, es).
 *
 * Atributos reconhecidos:
 *   <span data-de="2026-03"></span>                       duração até hoje ("10 meses")
 *   <span data-de="2022-01" data-ate="2026-02"></span>    duração fechada ("4 anos e 2 meses")
 *   <span data-total="2022-01"></span>                    duração até hoje com 1ª letra maiúscula
 *   <span data-nasc="2001-10-09"></span>                  idade ("25")
 *   <span data-ano-atual></span>                          ano atual ("2026")
 *
 * Uso: <script>import '../scripts/datas-vivas';</script> (o Astro inclui uma vez só).
 */
import { formatarDuracao, idade, mesesEntre } from '../lib/datas';
import type { Idioma } from '../i18n/tipos';

function idiomaDaPagina(): Idioma {
  const lang = document.documentElement.lang.toLowerCase();
  if (lang.startsWith('en')) return 'en';
  if (lang.startsWith('es')) return 'es';
  return 'pt';
}

function trocar(el: Element, texto: string) {
  if (el.textContent !== texto) el.textContent = texto;
}

export function atualizarDatas(raiz: ParentNode = document, hoje: Date = new Date()): void {
  const idioma = idiomaDaPagina();
  const locale = document.documentElement.lang || 'pt-BR';

  raiz.querySelectorAll<HTMLElement>('[data-de]').forEach((el) => {
    trocar(el, formatarDuracao(mesesEntre(el.dataset.de!, el.dataset.ate, hoje), idioma));
  });
  raiz.querySelectorAll<HTMLElement>('[data-total]').forEach((el) => {
    const texto = formatarDuracao(mesesEntre(el.dataset.total!, undefined, hoje), idioma);
    trocar(el, texto.charAt(0).toLocaleUpperCase(locale) + texto.slice(1));
  });
  raiz.querySelectorAll<HTMLElement>('[data-nasc]').forEach((el) => {
    trocar(el, String(idade(el.dataset.nasc!, hoje)));
  });
  raiz.querySelectorAll('[data-ano-atual]').forEach((el) => {
    trocar(el, String(hoje.getFullYear()));
  });
}

atualizarDatas();
