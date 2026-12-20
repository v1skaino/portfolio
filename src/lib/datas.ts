import type { Idioma } from '../i18n/tipos';

/** 'AAAA-MM' -> [ano, mês 1-12] */
function partes(aaaamm: string): [number, number] {
  const [ano, mes] = aaaamm.split('-').map(Number);
  return [ano, mes];
}

/**
 * Meses entre dois meses 'AAAA-MM', contando como o LinkedIn:
 * o mês inicial e o final entram na conta. Sem `ate`, usa o mês de `hoje`.
 */
export function mesesEntre(de: string, ate?: string, hoje: Date = new Date()): number {
  const [a1, m1] = partes(de);
  const [a2, m2] = ate ? partes(ate) : [hoje.getFullYear(), hoje.getMonth() + 1];
  return (a2 - a1) * 12 + (m2 - m1) + 1;
}

const palavras: Record<Idioma, { ano: [string, string]; mes: [string, string]; e: string }> = {
  pt: { ano: ['ano', 'anos'], mes: ['mês', 'meses'], e: ' e ' },
  en: { ano: ['year', 'years'], mes: ['month', 'months'], e: ' and ' },
  es: { ano: ['año', 'años'], mes: ['mes', 'meses'], e: ' y ' },
};

/** 50 -> '4 anos e 2 meses' */
export function formatarDuracao(meses: number, idioma: Idioma): string {
  const p = palavras[idioma];
  const anos = Math.floor(meses / 12);
  const resto = meses % 12;
  const pedacos: string[] = [];
  if (anos) pedacos.push(`${anos} ${p.ano[anos > 1 ? 1 : 0]}`);
  if (resto) pedacos.push(`${resto} ${p.mes[resto > 1 ? 1 : 0]}`);
  return pedacos.join(p.e);
}

/** Idade em anos completos a partir de 'AAAA-MM-DD'. */
export function idade(nascimento: string, hoje: Date = new Date()): number {
  const [a, m, d] = nascimento.split('-').map(Number);
  const mesHoje = hoje.getMonth() + 1;
  const aindaNaoFez = mesHoje < m || (mesHoje === m && hoje.getDate() < d);
  return hoje.getFullYear() - a - (aindaNaoFez ? 1 : 0);
}

const locales: Record<Idioma, string> = { pt: 'pt-BR', en: 'en', es: 'es' };

/** '2026-03' -> pt 'mar. 2026', en 'Mar 2026', es 'mar 2026' */
export function formatarMes(aaaamm: string, idioma: Idioma): string {
  const [ano, mes] = partes(aaaamm);
  const texto = new Intl.DateTimeFormat(locales[idioma], { month: 'short', year: 'numeric' }).format(
    new Date(ano, mes - 1, 15),
  );
  return texto.replace(' de ', ' ');
}
