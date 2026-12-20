import type { SoftSkillId } from './softskills';
import type { TermoId } from './carreira';

/** Áreas do filtro da Stack (rótulos em `stack.areas`). */
export type Area = 'front' | 'mobile' | 'back' | 'dados' | 'cloud' | 'ia';
/** Ordem dos botões de filtro (depois de "Todas"). */
export const areas: Area[] = ['front', 'mobile', 'back', 'dados', 'cloud', 'ia'];

export type IconeTech = { tipo: 'simple'; slug: string } | { tipo: 'arquivo'; nome: 'java' | 'openclaw' };

export interface Tech {
  nome: string;
  icone: IconeTech;
  areas: Area[];
}

const s = (slug: string): IconeTech => ({ tipo: 'simple', slug });

/** As 28 tecnologias do mosaico, na ordem do protótipo. Ícones: simple-icons (slug) ou src/icons/{nome}.svg. */
export const stack: Tech[] = [
  { nome: 'React', icone: s('react'), areas: ['front'] },
  { nome: 'TypeScript', icone: s('typescript'), areas: ['front', 'back'] },
  { nome: 'JavaScript', icone: s('javascript'), areas: ['front'] },
  { nome: 'Next.js', icone: s('nextdotjs'), areas: ['front'] },
  { nome: 'Vue 3', icone: s('vuedotjs'), areas: ['front'] },
  { nome: 'Vite', icone: s('vite'), areas: ['front'] },
  { nome: 'Tailwind', icone: s('tailwindcss'), areas: ['front'] },
  { nome: 'jQuery', icone: s('jquery'), areas: ['front'] },
  { nome: 'Kotlin', icone: s('kotlin'), areas: ['mobile'] },
  { nome: 'Jetpack Compose', icone: s('jetpackcompose'), areas: ['mobile'] },
  { nome: 'React Native', icone: s('react'), areas: ['mobile'] },
  { nome: 'Flutter', icone: s('flutter'), areas: ['mobile'] },
  { nome: 'Node.js', icone: s('nodedotjs'), areas: ['back'] },
  { nome: 'Deno', icone: s('deno'), areas: ['back'] },
  { nome: 'Hono', icone: s('hono'), areas: ['back'] },
  { nome: 'Supabase', icone: s('supabase'), areas: ['back', 'dados'] },
  { nome: 'Java', icone: { tipo: 'arquivo', nome: 'java' }, areas: ['back'] },
  { nome: 'Spring Boot', icone: s('springboot'), areas: ['back'] },
  { nome: 'PostgreSQL', icone: s('postgresql'), areas: ['dados'] },
  { nome: 'Firebase', icone: s('firebase'), areas: ['dados', 'mobile'] },
  { nome: 'BigQuery', icone: s('googlebigquery'), areas: ['dados'] },
  { nome: 'Datadog', icone: s('datadog'), areas: ['cloud'] },
  { nome: 'OpenTelemetry', icone: s('opentelemetry'), areas: ['cloud'] },
  { nome: 'Docker', icone: s('docker'), areas: ['cloud'] },
  { nome: 'Git', icone: s('git'), areas: ['cloud'] },
  { nome: 'Claude Code', icone: s('claude'), areas: ['ia'] },
  { nome: 'MCP', icone: s('modelcontextprotocol'), areas: ['ia'] },
  { nome: 'OpenClaw', icone: { tipo: 'arquivo', nome: 'openclaw' }, areas: ['ia'] },
];

/** Quantas tecnologias tem cada área (contagem dos botões de filtro). */
export function contarPorArea(area: Area): number {
  return stack.filter((t) => t.areas.includes(area)).length;
}

/** Grupos da seção "Competências" do currículo (rótulos em `cv.competencias.grupos`). */
export type GrupoCV = 'front' | 'mobile' | 'back' | 'dadosCloud' | 'ia' | 'comportamentais';

/**
 * Item de competência do currículo: nome próprio, termo traduzível (`cv.termos`)
 * ou soft skill (`cv.softskills`, em minúsculas).
 */
export type ItemCV = { nome: string } | { termo: TermoId } | { softskill: SoftSkillId };

const n = (nome: string): ItemCV => ({ nome });

/** Competências do currículo, na ordem e com os nomes do protótipo (docs/prototipo/curriculo.html). */
export const competenciasCV: { grupo: GrupoCV; itens: ItemCV[] }[] = [
  { grupo: 'front', itens: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Vue 3', 'Vite', 'Tailwind CSS', 'jQuery'].map(n) },
  { grupo: 'mobile', itens: ['Kotlin', 'Jetpack Compose', 'React Native', 'Flutter'].map(n) },
  { grupo: 'back', itens: ['Node.js', 'Deno', 'Hono', 'Supabase Edge Functions', 'Java', 'Spring Boot'].map(n) },
  {
    grupo: 'dadosCloud',
    itens: ['PostgreSQL', 'Supabase', 'Firebase', 'BigQuery', 'Datadog', 'OpenTelemetry', 'Docker', 'Git'].map(n),
  },
  { grupo: 'ia', itens: [{ termo: 'agentesIa' }, n('Claude Code'), n('MCP'), n('OpenClaw')] },
  {
    grupo: 'comportamentais',
    itens: (
      ['visaoProduto', 'resolucaoProblemas', 'liderancaTime', 'comunicacao', 'codeReview', 'mentoria', 'autonomia'] as SoftSkillId[]
    ).map((softskill) => ({ softskill })),
  },
];

/** Tecnologias principais pro JSON-LD (`knowsAbout`). */
export const tecnologiasPrincipais = [
  'React',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'Vue.js',
  'Kotlin',
  'React Native',
  'Node.js',
  'Deno',
  'PostgreSQL',
  'Supabase',
  'Datadog',
  'OpenTelemetry',
  'Docker',
  'Model Context Protocol',
  'AI agents',
];
