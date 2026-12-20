/**
 * Carreira: ids, datas, nomes próprios e ordem. Todo TEXTO traduzível fica em
 * src/i18n/{pt,en,es}.ts, em mapas indexados por estes ids.
 */

export type EmpresaId = 'ambuhelp' | 'ousion';
export type FrenteId = 'web' | 'android' | 'backend' | 'observabilidade' | 'ia';
export type CargoId = 'senior' | 'pleno' | 'junior';
export type ProjetoId = 'safra' | 'uno' | 'sinky' | 'bmp' | 'alesp' | 'yehtime';
/** Projetos que entram na lista "Principais projetos" do currículo (YehTime vai num item do cargo Sênior). */
export type ProjetoCVId = Exclude<ProjetoId, 'yehtime'>;
/** Pills do bloco "20+ projetos na fábrica". */
export type AreaFabricaId = 'front' | 'back' | 'mobile' | 'arquitetura' | 'lideranca';
/** Pills de tecnologia que precisam de tradução (o resto é nome próprio). */
export type TermoId = 'agentesIa';

/** Pill de tecnologia: nome próprio (igual em todo idioma) ou termo traduzível. Use `textoTecnologia()` de src/i18n. */
export type Tecnologia = { nome: string } | { termo: TermoId };

export interface Cargo {
  id: CargoId;
  inicio: string; // 'AAAA-MM'
  fim: string; // 'AAAA-MM'
  /** Cor da barra e da bolinha do cargo. */
  cor: string;
}

export interface Projeto {
  id: ProjetoId;
  /** Nome próprio (não traduz). */
  nome: string;
  /** YehTime: barrinha índigo + selo "iniciativa própria". */
  destaque?: boolean;
}

export interface Empresa {
  id: EmpresaId;
  /** Nome próprio (não traduz). */
  nome: string;
  inicio: string; // 'AAAA-MM'
  /** Sem `fim` = emprego atual ("até hoje"). */
  fim?: string;
  /** Ano grande da lateral direita (desktop). */
  anoGrande: '2026' | '2022';
  frentes?: FrenteId[];
  tecnologias?: Tecnologia[];
  /** Do mais recente pro mais antigo (ordem da lista de passagens). */
  cargos?: Cargo[];
  projetos?: Projeto[];
  /** Número do destaque "20+ projetos na fábrica". */
  totalProjetos?: number;
  areasFabrica?: AreaFabricaId[];
}

export const empresas: Empresa[] = [
  {
    id: 'ambuhelp',
    nome: 'AmbuHelp',
    inicio: '2026-03',
    anoGrande: '2026',
    frentes: ['web', 'android', 'backend', 'observabilidade', 'ia'],
    tecnologias: [
      { nome: 'React' },
      { nome: 'TypeScript' },
      { nome: 'Kotlin' },
      { nome: 'Deno' },
      { nome: 'PostgreSQL' },
      { nome: 'Datadog' },
      { termo: 'agentesIa' },
      { nome: 'MCP' },
    ],
  },
  {
    id: 'ousion',
    nome: 'Ousion',
    inicio: '2022-01',
    fim: '2026-02',
    anoGrande: '2022',
    cargos: [
      { id: 'senior', inicio: '2023-07', fim: '2026-02', cor: 'var(--o2)' },
      { id: 'pleno', inicio: '2022-11', fim: '2023-07', cor: '#7a80d6' },
      { id: 'junior', inicio: '2022-01', fim: '2022-11', cor: 'var(--o3)' },
    ],
    totalProjetos: 20,
    areasFabrica: ['front', 'back', 'mobile', 'arquitetura', 'lideranca'],
    projetos: [
      { id: 'safra', nome: 'Safra Cartões' },
      { id: 'uno', nome: 'UNO ERP' },
      { id: 'sinky', nome: 'Sinky' },
      { id: 'bmp', nome: 'BMP' },
      { id: 'alesp', nome: 'ALESP' },
      { id: 'yehtime', nome: 'YehTime', destaque: true },
    ],
  },
];

/** Ordem dos projetos no currículo. */
export const projetosCV: ProjetoCVId[] = ['safra', 'uno', 'sinky', 'bmp', 'alesp'];

/** Formação (nomes próprios e anos; textos no dicionário, grupo `formacao`). */
export const formacao = {
  instituicao: 'Universidade de Sorocaba',
  sigla: 'Uniso',
  inicio: '2021',
  fim: '2023',
  site: 'https://uniso.br',
} as const;

export function empresa(id: EmpresaId): Empresa {
  const achada = empresas.find((e) => e.id === id);
  if (!achada) throw new Error(`Empresa desconhecida: ${id}`);
  return achada;
}
