import type { Idioma } from '../i18n/tipos';

const suportados: readonly Idioma[] = ['pt', 'en', 'es'];

function ehIdioma(valor: string | null | undefined): valor is Idioma {
  return !!valor && (suportados as readonly string[]).includes(valor);
}

/**
 * Decide o idioma da página.
 * 1. A escolha manual salva (localStorage['idioma']) sempre vence, se for válida.
 * 2. Senão, o primeiro idioma do navegador que o site suporta.
 * 3. Senão, português.
 *
 * ATENÇÃO: o script inline de redirecionamento em src/layouts/Base.astro repete
 * esta mesma regra (não dá pra importar módulo num script is:inline). Mudou aqui,
 * mude lá também.
 */
export function idiomaPreferido(linguagens: readonly string[], salvo: string | null): Idioma {
  if (ehIdioma(salvo)) return salvo;
  for (const linguagem of linguagens) {
    const base = linguagem.toLowerCase().split('-')[0];
    if (ehIdioma(base)) return base;
  }
  return 'pt';
}
