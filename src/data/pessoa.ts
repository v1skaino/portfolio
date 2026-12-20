import type { Idioma } from '../i18n/tipos';

/** Dados pessoais e links. E-mail e telefone aparecem SÓ no currículo, nunca na página. */
export const pessoa = {
  nome: 'Lucas Viscaino',
  nascimento: '2001-10-09',
  inicioCarreira: '2022-01',
  cidade: 'Sorocaba, SP, Brasil',
  /** Partes do endereço pro JSON-LD. */
  endereco: { cidade: 'Sorocaba', estado: 'SP', pais: 'BR' },
  email: 'custodio.viscaino@gmail.com',
  telefone: '+55 15 98180-4807',
  linkedin: 'https://www.linkedin.com/in/lucas-viscaino-713a6b223/',
  github: 'https://github.com/v1skaino',
  site: 'https://viscaino.dev',
  /** Como os links aparecem escritos (currículo). */
  linkedinCurto: 'linkedin.com/in/lucas-viscaino-713a6b223',
  githubCurto: 'github.com/v1skaino',
  githubUsuario: 'v1skaino',
  siteCurto: 'viscaino.dev',
  /** Idiomas que o Lucas fala (JSON-LD `knowsLanguage`). Sem espanhol. */
  idiomasFalados: ['pt-BR', 'en'],
} as const;

/** Nome do PDF do currículo no `dist/` (raiz do site). */
export function arquivoCurriculo(idioma: Idioma): string {
  return `curriculo-lucas-viscaino-${idioma}.pdf`;
}

/** Caminho público do PDF, ex.: '/curriculo-lucas-viscaino-pt.pdf'. */
export function rotaCurriculo(idioma: Idioma): string {
  return `/${arquivoCurriculo(idioma)}`;
}
