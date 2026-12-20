/**
 * Ondas em camadas (assinatura visual do site). Os paths são gerados NO BUILD,
 * dentro de src/components/Onda.astro; nada disso roda no navegador.
 */

/**
 * Path SVG de uma onda: soma de dois senos (período 360 e 180), igual ao protótipo.
 * Começa em `M0 {altura}`, sobe até a linha de base, percorre a largura e fecha embaixo.
 * A largura padrão (2880) é o dobro da tela de referência: o SVG fica com 200% de largura
 * e a animação `deriva` desliza 50%, então a emenda nunca aparece.
 */
export function gerarOnda(base: number, amp: number, fase: number, largura = 2880, altura = 170): string {
  let d = `M0 ${altura} L0 ${base}`;
  for (let x = 0; x <= largura; x += 20) {
    const y =
      base +
      Math.sin((x / 360) * Math.PI * 2 + fase) * amp +
      Math.sin((x / 180) * Math.PI * 2 + fase * 1.7) * amp * 0.25;
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return `${d} L${largura} ${altura} Z`;
}

/** Uma camada de onda pro componente <Onda>. */
export interface CamadaOnda {
  /** Cor de preenchimento (ex.: 'var(--o2)'). */
  cor: string;
  /** Linha de base da onda, em unidades do viewBox (0 = topo, altura = fundo). */
  base: number;
  /** Amplitude. */
  amp: number;
  /** Fase (desloca a onda na horizontal). */
  fase: number;
  /** Duração da deriva horizontal, em segundos. */
  duracao: number;
  /** Deriva no sentido contrário. */
  inverso?: boolean;
  /** Quanto a camada afunda no scroll (px), vira a variável CSS `--p` da camada. */
  afunda?: number;
}

/** Hero: índigo forte em cima, termina na cor do fundo (de cima pra baixo). */
export const camadasHero: CamadaOnda[] = [
  { cor: 'var(--o2)', base: 34, amp: 18, fase: 0.4, duracao: 38, inverso: true, afunda: -12 },
  { cor: 'var(--o3)', base: 70, amp: 16, fase: 1.9, duracao: 30, afunda: 16 },
  { cor: 'var(--o4)', base: 104, amp: 13, fase: 3.1, duracao: 26, inverso: true, afunda: 40 },
  { cor: 'var(--fundo)', base: 138, amp: 10, fase: 4.6, duracao: 34, afunda: 0 },
];

/** Contato: do claro pro índigo (de cima pra baixo), espelho do hero. */
export const camadasContato: CamadaOnda[] = [
  { cor: 'var(--o4)', base: 34, amp: 18, fase: 0.4, duracao: 38, inverso: true },
  { cor: 'var(--o3)', base: 70, amp: 16, fase: 1.9, duracao: 30 },
  { cor: 'var(--o2)', base: 104, amp: 13, fase: 3.1, duracao: 26, inverso: true },
  { cor: 'var(--o1)', base: 138, amp: 10, fase: 4.6, duracao: 34 },
];
