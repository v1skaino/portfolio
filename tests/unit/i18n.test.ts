import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as simpleIcons from 'simple-icons';
import { stack, contarPorArea, areas } from '../../src/data/stack';
import { softskills } from '../../src/data/softskills';
import { empresas } from '../../src/data/carreira';
import { en } from '../../src/i18n/en';
import { es } from '../../src/i18n/es';
import { pt } from '../../src/i18n/pt';
import { negrito, preencher, rotaDe, localeDe, t } from '../../src/i18n';

function chaves(obj: unknown, prefixo = ''): string[] {
  if (obj === null || typeof obj !== 'object') return [prefixo];
  return Object.entries(obj as Record<string, unknown>)
    .flatMap(([k, v]) => chaves(v, prefixo ? `${prefixo}.${k}` : k))
    .sort();
}

function folhas(obj: unknown): string[] {
  if (typeof obj === 'string') return [obj];
  if (obj === null || typeof obj !== 'object') return [];
  return Object.values(obj as Record<string, unknown>).flatMap(folhas);
}

describe('dicionários', () => {
  it('en e es têm exatamente as mesmas chaves que pt', () => {
    expect(chaves(en)).toEqual(chaves(pt));
    expect(chaves(es)).toEqual(chaves(pt));
  });

  it('nenhum texto vazio nem com travessão', () => {
    for (const d of [pt, en, es]) {
      for (const texto of folhas(d)) {
        expect(texto.trim().length).toBeGreaterThan(0);
        expect(texto).not.toContain('—');
      }
    }
  });

  it('textos do protótipo entram literalmente no PT', () => {
    const prototipo = readFileSync('docs/prototipo/pagina.html', 'utf8');
    const curriculo = readFileSync('docs/prototipo/curriculo.html', 'utf8');
    expect(prototipo).toContain(pt.hero.frase);
    expect(prototipo).toContain(pt.sobre.fecho.forte);
    expect(prototipo).toContain(pt.experiencia.projetos.yehtime.texto);
    expect(curriculo).toContain(pt.cv.ambuhelp.itens[4]);
    expect(curriculo).toContain(pt.cv.resumo.replace('{anos}', '5'));
  });

  it('t() devolve o dicionário do idioma', () => {
    expect(t('pt')).toBe(pt);
    expect(t('en')).toBe(en);
  });
});

describe('helpers', () => {
  it('negrito escapa HTML e marca negrito', () => {
    expect(negrito('a **b** <c>')).toBe('a <b>b</b> &lt;c&gt;');
  });
  it('preencher troca marcadores', () => {
    expect(preencher('{inicio} a {fim}', { inicio: 'jan. 2022', fim: 'fev. 2026' })).toBe('jan. 2022 a fev. 2026');
    expect(preencher('{x}', {})).toBe('{x}');
  });
  it('rotas e locales', () => {
    expect(rotaDe('pt')).toBe('/');
    expect(rotaDe('en')).toBe('/en/');
    expect(rotaDe('es', 'contato')).toBe('/es/#contato');
    expect(rotaDe('pt', '#sobre')).toBe('/#sobre');
    expect(localeDe('pt')).toBe('pt-BR');
  });
});

describe('dados', () => {
  it('stack tem 28 tecnologias sem repetição', () => {
    expect(stack.length).toBe(28);
    expect(new Set(stack.map((t) => t.nome)).size).toBe(28);
  });

  it('contagem por área bate com o protótipo', () => {
    const esperado = { front: 8, mobile: 5, back: 7, dados: 4, cloud: 4, ia: 3 };
    for (const area of areas) expect(contarPorArea(area)).toBe(esperado[area]);
  });

  it('todo slug do simple-icons existe no pacote', () => {
    const slugs = new Set(Object.values(simpleIcons as Record<string, { slug?: string }>).map((i) => i?.slug));
    for (const tech of stack) {
      if (tech.icone.tipo === 'simple') expect(slugs.has(tech.icone.slug), tech.icone.slug).toBe(true);
    }
  });

  it('10 soft skills', () => {
    expect(softskills.length).toBe(10);
  });

  it('empresas na ordem certa', () => {
    expect(empresas.map((e) => e.id)).toEqual(['ambuhelp', 'ousion']);
    expect(empresas[1].projetos?.find((p) => p.destaque)?.id).toBe('yehtime');
  });
});
