import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { arquivoCurriculo, pessoa } from '../../src/data/pessoa';
import { rotaCvMarkdown, t, type Idioma } from '../../src/i18n';

const DIST = join(process.cwd(), 'dist');
const idiomas: Idioma[] = ['pt', 'en', 'es'];

/** Arquivos do dist/ não dependem do viewport: roda só no projeto desktop. */
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'desktop', 'arquivos do build, uma vez só');
});

async function lerPdf(caminho: string): Promise<{ paginas: number; texto: string }> {
  const dados = new Uint8Array(readFileSync(caminho));
  const tarefa = getDocument({ data: dados, useSystemFonts: false });
  const pdf = await tarefa.promise;
  let texto = '';
  for (let n = 1; n <= pdf.numPages; n++) {
    const conteudo = await (await pdf.getPage(n)).getTextContent();
    texto += conteudo.items.map((item) => ('str' in item ? item.str : '')).join(' ') + '\n';
  }
  const paginas = pdf.numPages;
  await tarefa.destroy();
  return { paginas, texto: texto.replace(/\s+/g, ' ') };
}

function tamanhoPng(caminho: string): { largura: number; altura: number } {
  const b = readFileSync(caminho);
  expect(b.subarray(1, 4).toString('ascii')).toBe('PNG');
  return { largura: b.readUInt32BE(16), altura: b.readUInt32BE(20) };
}

for (const idioma of idiomas) {
  const d = t(idioma);

  test(`${idioma}: PDF do currículo com 1 página e texto real`, async () => {
    const caminho = join(DIST, arquivoCurriculo(idioma));
    expect(existsSync(caminho)).toBe(true);
    const { paginas, texto } = await lerPdf(caminho);
    expect(paginas).toBe(1);
    expect(texto).toContain('Lucas Viscaino');
    expect(texto).toContain(pessoa.email);
    expect(texto).toContain(pessoa.telefone);
    expect(texto).toContain(d.cv.secoes.experiencia);
    expect(texto).toContain(d.cv.secoes.idiomas);
  });

  test(`${idioma}: imagem Open Graph 1200x630 e página da arte removida`, async () => {
    const caminho = join(DIST, 'og', `${idioma}.png`);
    expect(existsSync(caminho)).toBe(true);
    expect(tamanhoPng(caminho)).toEqual({ largura: 1200, altura: 630 });
    expect(existsSync(join(DIST, 'og', idioma, 'index.html'))).toBe(false);
  });

  test(`${idioma}: currículo em Markdown publicado`, async ({ request }) => {
    const resposta = await request.get(rotaCvMarkdown(idioma));
    expect(resposta.status()).toBe(200);
    const md = await resposta.text();
    expect(md.startsWith('# Lucas Viscaino')).toBe(true);
    expect(md).toContain(`## ${d.cv.secoes.experiencia}`);
  });

  test(`${idioma}: HTML do currículo não é indexado`, async ({ request }) => {
    const resposta = await request.get(`/cv/${idioma}/`);
    expect(resposta.status()).toBe(200);
    expect(await resposta.text()).toMatch(/<meta name="robots" content="noindex/);
  });
}

test('sitemap sem /cv/ e sem /og/', async ({ request }) => {
  const indice = await request.get('/sitemap-0.xml');
  expect(indice.status()).toBe(200);
  const xml = await indice.text();
  expect(xml).not.toMatch(/\/(cv|og)\//);
});
