/** Capítulos do Sobre e a pilha de fotos. Textos em `sobre.capitulos` e `sobre.fotos`. */

export type CapituloId = 'fora' | 'origem' | 'lado' | 'tatame';
export type FotoId = 'eu' | 'familia' | 'luta';

/** Ordem dos capítulos e qual foto cada um traz pra frente (`data-foto`). */
export const capitulos: { id: CapituloId; foto: FotoId }[] = [
  { id: 'fora', foto: 'eu' },
  { id: 'origem', foto: 'eu' },
  { id: 'lado', foto: 'familia' },
  { id: 'tatame', foto: 'luta' },
];

/**
 * Fotos da pilha, na ordem inicial (`data-pos` 0, 1, 2).
 * `arquivo` é relativo a src/assets/fotos/. `posicao` é o object-position do protótipo.
 */
export const fotosSobre: { id: FotoId; arquivo: string; posicao?: string }[] = [
  { id: 'eu', arquivo: 'eu.jpg' },
  { id: 'familia', arquivo: 'casamento.jpg', posicao: '46% 26%' },
  { id: 'luta', arquivo: 'luta.jpg', posicao: '40% 24%' },
];

/** Fotos da Formação (relativas a src/assets/fotos/). */
export const fotosFormacao = {
  campus: { arquivo: 'uniso-predio.webp', posicao: '50% 60%' },
  logo: { arquivo: 'uniso-logo.png' },
  premio: { arquivo: 'uniso-top.jpeg' },
} as const;
