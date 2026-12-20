import { describe, expect, it } from 'vitest';
import { cvMarkdown, montarCV } from '../../src/lib/cv';
import { pessoa } from '../../src/data/pessoa';
import { t } from '../../src/i18n';

const HOJE = new Date(2026, 11, 20, 12);

/** Trecho do Markdown entre `## titulo` e o próximo `## `. */
function secao(md: string, titulo: string): string {
  const inicio = md.indexOf(`## ${titulo}\n`);
  if (inicio < 0) return '';
  const resto = md.slice(inicio + 3 + titulo.length);
  const fim = resto.indexOf('\n## ');
  return fim < 0 ? resto : resto.slice(0, fim);
}

describe('montarCV', () => {
  it('monta o currículo em PT com os dados do site', () => {
    const cv = montarCV('pt', HOJE);
    expect(cv.nome).toBe('Lucas Viscaino');
    expect(cv.titulo).toBe('Desenvolvedor Full Stack');
    expect(cv.resumo).toContain('5 anos de experiência');
    expect(cv.experiencia.map((v) => v.cargo)).toEqual(['Software Engineer, Full Stack', 'Desenvolvedor Sênior']);
    expect(cv.experiencia[0].periodo).toBe('mar. 2026 a atual');
    expect(cv.experiencia[0].empresa).toBe('AmbuHelp | Remoto');
    expect(cv.experiencia[1].periodo).toBe('jul. 2023 a fev. 2026');
    expect(cv.experiencia[1].empresa).toBe('Ousion, fábrica de software | Sorocaba, SP');
    expect(cv.experiencia[1].cargosAnteriores?.map((c) => c.periodo)).toEqual([
      'nov. 2022 a jul. 2023',
      'jan. 2022 a nov. 2022',
    ]);
    expect(cv.experiencia[1].projetosTitulo).toBe('Principais projetos (mais de 20 na fábrica)');
    expect(cv.experiencia[1].projetos).toHaveLength(5);
    expect(cv.formacao[0].periodo).toBe('2021 a 2023');
    expect(cv.formacao[0].empresa).toBe('Universidade de Sorocaba (Uniso)');
    expect(cv.competencias.find((g) => g.grupo === 'IA')?.itens).toEqual([
      'agentes de IA',
      'Claude Code',
      'MCP',
      'OpenClaw',
    ]);
  });

  it('anos do resumo acompanham a data', () => {
    expect(montarCV('pt', new Date(2027, 11, 15)).resumo).toContain('6 anos de experiência');
  });
});

describe('cvMarkdown', () => {
  it('PT: título, seções, contato e idiomas', () => {
    const md = cvMarkdown(montarCV('pt', HOJE));
    expect(md.startsWith('# Lucas Viscaino')).toBe(true);
    for (const titulo of ['## Resumo', '## Experiência', '## Formação', '## Competências', '## Idiomas']) {
      expect(md).toContain(titulo);
    }
    expect(md).toContain(pessoa.email);
    expect(md).toContain('+55 15 98180-4807');
    expect(md).toContain(pessoa.linkedin);
    expect(md).toContain(pessoa.github);
    expect(md).toContain('Português: nativo');
    expect(md).toContain('Inglês: intermediário');
    expect(md).toContain('YehTime');
    expect(md).not.toContain('{');
  });

  it('ES: seção de idiomas sem espanhol', () => {
    const d = t('es');
    const idiomas = secao(cvMarkdown(montarCV('es', HOJE)), d.cv.secoes.idiomas);
    expect(idiomas.trim().length).toBeGreaterThan(0);
    expect(idiomas).not.toMatch(/Español|Espanhol/i);
  });

  it('EN: usa os títulos do dicionário em inglês', () => {
    const md = cvMarkdown(montarCV('en', HOJE));
    expect(md).toContain(`## ${t('en').cv.secoes.experiencia}\n`);
  });

  it('EN: contém ## Experience e idiomas verdadeiros', () => {
    const md = cvMarkdown(montarCV('en', HOJE));
    expect(md).toContain('## Experience');
    expect(md).toContain('Portuguese: native');
    expect(md).toContain('English: intermediate');
    expect(md).not.toMatch(/Spanish|Español|Espanhol/i);
    expect(md).not.toContain('{');
  });
});
