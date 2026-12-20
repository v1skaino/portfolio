/** Soft skills da faixa "Além do código". Textos em `faixa.softskills` (site) e `cv.softskills` (currículo). */
export type SoftSkillId =
  | 'visaoProduto'
  | 'resolucaoProblemas'
  | 'liderancaTime'
  | 'comunicacao'
  | 'iniciativa'
  | 'trabalhoEquipe'
  | 'codeReview'
  | 'devex'
  | 'mentoria'
  | 'autonomia';

/** Ordem do protótipo. As 5 primeiras vão na linha de cima do letreiro, as 5 últimas na de baixo. */
export const softskills: SoftSkillId[] = [
  'visaoProduto',
  'resolucaoProblemas',
  'liderancaTime',
  'comunicacao',
  'iniciativa',
  'trabalhoEquipe',
  'codeReview',
  'devex',
  'mentoria',
  'autonomia',
];

export const linhaDeCima = softskills.slice(0, 5);
export const linhaDeBaixo = softskills.slice(5);

/** Soft skills listadas em "Comportamentais" no currículo (ordem do protótipo do CV). */
export const softskillsCV: SoftSkillId[] = [
  'visaoProduto',
  'resolucaoProblemas',
  'liderancaTime',
  'comunicacao',
  'codeReview',
  'mentoria',
  'autonomia',
];
