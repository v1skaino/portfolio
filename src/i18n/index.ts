import type { Tecnologia } from '../data/carreira';
import type { ItemCV } from '../data/stack';
import { en } from './en';
import { es } from './es';
import { pt } from './pt';
import type { Dicionario, Idioma } from './tipos';

export type { Dicionario, Idioma } from './tipos';

/** Idiomas do site, na ordem do seletor. */
export const idiomas: readonly Idioma[] = ['pt', 'en', 'es'];

const dicionarios: Record<Idioma, Dicionario> = { pt, en, es };

/** Dicionário do idioma. */
export function t(idioma: Idioma): Dicionario {
  return dicionarios[idioma];
}

/** Rota da página do idioma: '/', '/en/', '/es/'. `hash` aceita 'contato' ou '#contato'. */
export function rotaDe(idioma: Idioma, hash?: string): string {
  const base = idioma === 'pt' ? '/' : `/${idioma}/`;
  if (!hash) return base;
  return base + (hash.startsWith('#') ? hash : `#${hash}`);
}

/** Rota do currículo em Markdown: '/cv.md', '/en/cv.md', '/es/cv.md'. */
export function rotaCvMarkdown(idioma: Idioma): string {
  return `${rotaDe(idioma)}cv.md`;
}

/** Valor de <html lang> e hreflang. */
export function localeDe(idioma: Idioma): 'pt-BR' | 'en' | 'es' {
  return ({ pt: 'pt-BR', en: 'en', es: 'es' } as const)[idioma];
}

/** Valor de og:locale. */
export function ogLocaleDe(idioma: Idioma): 'pt_BR' | 'en_US' | 'es_ES' {
  return ({ pt: 'pt_BR', en: 'en_US', es: 'es_ES' } as const)[idioma];
}

/** Rótulo curto do seletor (igual em todo idioma). */
export const siglas: Record<Idioma, string> = { pt: 'PT', en: 'EN', es: 'ES' };

function escapar(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Escapa HTML e troca `**x**` por `<b>x</b>`. Use com `set:html`. */
export function negrito(texto: string): string {
  return escapar(texto).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}

/** Troca `{chave}` pelos valores. Não escapa nada (os valores podem ser HTML). */
export function preencher(texto: string, valores: Record<string, string | number>): string {
  return texto.replace(/\{(\w+)\}/g, (inteiro, chave: string) =>
    chave in valores ? String(valores[chave]) : inteiro,
  );
}

/** Primeira letra maiúscula (ex.: "5 anos" -> "5 anos", "cinco" -> "Cinco"). */
export function primeiraMaiuscula(texto: string, idioma: Idioma): string {
  return texto.charAt(0).toLocaleUpperCase(localeDe(idioma)) + texto.slice(1);
}

/** Texto de uma pill de tecnologia (nome próprio ou termo traduzido). */
export function textoTecnologia(tecnologia: Tecnologia, dicionario: Dicionario): string {
  return 'nome' in tecnologia ? tecnologia.nome : dicionario.experiencia.termos[tecnologia.termo];
}

/** Texto de um item de competência do currículo. */
export function textoItemCV(item: ItemCV, dicionario: Dicionario): string {
  if ('nome' in item) return item.nome;
  if ('termo' in item) return dicionario.cv.termos[item.termo];
  return dicionario.cv.softskills[item.softskill];
}
