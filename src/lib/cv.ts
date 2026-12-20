/**
 * Currículo: uma estrutura só (montarCV) alimentada pelos mesmos dados e dicionários do site.
 * Usada pela página do PDF (src/pages/cv/[idioma].astro) e pelo Markdown (cvMarkdown).
 */
import { empresa, formacao as dadosFormacao, projetosCV, type CargoId } from '../data/carreira';
import { pessoa } from '../data/pessoa';
import { competenciasCV } from '../data/stack';
import { preencher, t, textoItemCV, type Idioma } from '../i18n';
import { formatarMes, mesesEntre } from './datas';

export interface LinkCV {
  texto: string;
  href?: string;
}

export interface VagaCV {
  cargo: string;
  periodo: string;
  /** Linha da empresa, ex.: "AmbuHelp | Remoto". */
  empresa: string;
  descricao?: string;
  itens: string[];
  cargosAnteriores?: { titulo: string; periodo: string; texto: string }[];
  projetosTitulo?: string;
  projetos?: { rotulo: string; texto: string }[];
}

export interface CV {
  idioma: Idioma;
  nome: string;
  titulo: string;
  /** Duas linhas de contato: [cidade, e-mail, telefone] e [LinkedIn, GitHub, site]. */
  contato: LinkCV[][];
  secoes: { resumo: string; experiencia: string; formacao: string; competencias: string; idiomas: string };
  resumo: string;
  experiencia: VagaCV[];
  formacao: VagaCV[];
  competencias: { grupo: string; itens: string[] }[];
  idiomas: { idioma: string; nivel: string }[];
}

export function montarCV(idioma: Idioma, hoje: Date = new Date()): CV {
  const d = t(idioma);
  const c = d.cv;
  const mes = (aaaamm: string) => formatarMes(aaaamm, idioma);
  const periodo = (inicio: string, fim?: string) =>
    fim ? preencher(c.periodo, { inicio: mes(inicio), fim: mes(fim) }) : preencher(c.periodoAtual, { inicio: mes(inicio) });

  const ambuhelp = empresa('ambuhelp');
  const ousion = empresa('ousion');
  const cargos = ousion.cargos ?? [];
  const senior = cargos.find((cg) => cg.id === 'senior');
  if (!senior) throw new Error('Cargo sênior da Ousion não encontrado');
  const anteriores = cargos.filter((cg): cg is typeof cg & { id: Exclude<CargoId, 'senior'> } => cg.id !== 'senior');

  const anos = Math.floor(mesesEntre(pessoa.inicioCarreira, undefined, hoje) / 12);

  return {
    idioma,
    nome: pessoa.nome,
    titulo: c.titulo,
    contato: [
      [
        { texto: c.cidade },
        { texto: pessoa.email, href: `mailto:${pessoa.email}` },
        { texto: pessoa.telefone, href: `tel:${pessoa.telefone.replace(/[^\d+]/g, '')}` },
      ],
      [
        { texto: pessoa.linkedinCurto, href: pessoa.linkedin },
        { texto: pessoa.githubCurto, href: pessoa.github },
        { texto: pessoa.siteCurto, href: pessoa.site },
      ],
    ],
    secoes: c.secoes,
    resumo: preencher(c.resumo, { anos }),
    experiencia: [
      {
        cargo: c.ambuhelp.cargo,
        periodo: periodo(ambuhelp.inicio, ambuhelp.fim),
        empresa: `${ambuhelp.nome} | ${c.ambuhelp.local}`,
        descricao: c.ambuhelp.descricao,
        itens: c.ambuhelp.itens,
      },
      {
        cargo: d.experiencia.cargos.senior.titulo,
        periodo: periodo(senior.inicio, senior.fim),
        empresa: `${preencher(c.ousion.rotulo, { nome: ousion.nome })} | ${c.ousion.local}`,
        itens: c.ousion.itensSenior,
        cargosAnteriores: anteriores.map((cg) => ({
          titulo: d.experiencia.cargos[cg.id].titulo,
          periodo: periodo(cg.inicio, cg.fim),
          texto: c.ousion.cargosAnteriores[cg.id],
        })),
        projetosTitulo: preencher(c.ousion.projetosTitulo, { total: ousion.totalProjetos ?? 0 }),
        projetos: projetosCV.map((id) => c.ousion.projetos[id]),
      },
    ],
    formacao: [
      {
        cargo: c.formacao.curso,
        periodo: preencher(d.formacao.periodo, { inicio: dadosFormacao.inicio, fim: dadosFormacao.fim }),
        empresa: preencher(c.formacao.instituicao, {
          instituicao: dadosFormacao.instituicao,
          sigla: dadosFormacao.sigla,
        }),
        itens: c.formacao.itens,
      },
    ],
    competencias: competenciasCV.map((g) => ({
      grupo: c.competencias.grupos[g.grupo],
      itens: g.itens.map((item) => textoItemCV(item, d)),
    })),
    idiomas: c.idiomas,
  };
}

function link(l: LinkCV): string {
  if (!l.href) return l.texto;
  if (l.href.startsWith('mailto:') || l.href.startsWith('tel:')) return l.texto;
  return `[${l.texto}](${l.href})`;
}

function vagaMd(v: VagaCV): string[] {
  const linhas = [`### ${v.cargo}`, '', `${v.empresa} | ${v.periodo}`, ''];
  if (v.descricao) linhas.push(v.descricao, '');
  if (v.itens.length) linhas.push(...v.itens.map((i) => `- ${i}`), '');
  for (const cg of v.cargosAnteriores ?? []) {
    linhas.push(`**${cg.titulo}** (${cg.periodo}): ${cg.texto}`, '');
  }
  if (v.projetos?.length) {
    linhas.push(`**${v.projetosTitulo}**`, '', ...v.projetos.map((p) => `- **${p.rotulo}:** ${p.texto}`), '');
  }
  return linhas;
}

/** Currículo em Markdown (texto puro pra IAs), mesma ordem e conteúdo do PDF. */
export function cvMarkdown(cv: CV): string {
  const linhas = [
    `# ${cv.nome}`,
    '',
    `**${cv.titulo}**`,
    '',
    ...cv.contato.map((l) => l.map(link).join(' | ') + '  '),
    '',
    `## ${cv.secoes.resumo}`,
    '',
    cv.resumo,
    '',
    `## ${cv.secoes.experiencia}`,
    '',
    ...cv.experiencia.flatMap(vagaMd),
    `## ${cv.secoes.formacao}`,
    '',
    ...cv.formacao.flatMap(vagaMd),
    `## ${cv.secoes.competencias}`,
    '',
    ...cv.competencias.map((g) => `- **${g.grupo}:** ${g.itens.join(', ')}`),
    '',
    `## ${cv.secoes.idiomas}`,
    '',
    cv.idiomas.map((i) => `${i.idioma}: ${i.nivel}`).join(' | '),
    '',
  ];
  return linhas.join('\n');
}
