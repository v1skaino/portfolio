/**
 * Pós-build: gera, a partir de páginas do próprio dist/,
 *   - dist/curriculo-lucas-viscaino-{pt,en,es}.pdf  (de /cv/{idioma}/, A4, 1 página)
 *   - dist/og/{pt,en,es}.png                        (de /og/{idioma}/, 1200x630)
 * e apaga dist/og/{idioma}/ (a arte não vai pro ar).
 *
 * Sobe um servidor estático simples em dist/ (node:http) e usa o Chromium do Playwright.
 * Falha o build se algum PDF passar de 1 página (texto grande demais num idioma).
 */
import { createServer } from 'node:http';
import { readFile, rm, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const DIST = resolve('dist');
const IDIOMAS = ['pt', 'en', 'es'];

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
};

async function arquivoDe(url) {
  const caminho = normalize(join(DIST, decodeURIComponent(new URL(url, 'http://x').pathname)));
  if (!caminho.startsWith(DIST)) return null;
  try {
    const info = await stat(caminho);
    return info.isDirectory() ? join(caminho, 'index.html') : caminho;
  } catch {
    return null;
  }
}

function servir() {
  const servidor = createServer(async (req, res) => {
    const caminho = await arquivoDe(req.url ?? '/');
    try {
      if (!caminho) throw new Error('fora');
      const corpo = await readFile(caminho);
      res.writeHead(200, { 'Content-Type': TIPOS[extname(caminho)] ?? 'application/octet-stream' });
      res.end(corpo);
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((pronto) => servidor.listen(0, '127.0.0.1', () => pronto(servidor)));
}

async function paginasDoPdf(caminho) {
  const tarefa = getDocument({ data: new Uint8Array(await readFile(caminho)) });
  const n = (await tarefa.promise).numPages;
  await tarefa.destroy();
  return n;
}

async function abrir(page, url) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
}

const servidor = await servir();
const base = `http://127.0.0.1:${servidor.address().port}`;
const navegador = await chromium.launch();
const erros = [];

try {
  const contexto = await navegador.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const page = await contexto.newPage();

  for (const idioma of IDIOMAS) {
    const pdf = join(DIST, `curriculo-lucas-viscaino-${idioma}.pdf`);
    await abrir(page, `${base}/cv/${idioma}/`);
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true });
    await page.emulateMedia({ media: null });
    const n = await paginasDoPdf(pdf);
    if (n !== 1) erros.push(`currículo ${idioma}: ${n} páginas (precisa caber em 1)`);
    console.log(`[pos-build] ${pdf.replace(DIST, 'dist')} (${n} página${n > 1 ? 's' : ''})`);

    const png = join(DIST, 'og', `${idioma}.png`);
    await abrir(page, `${base}/og/${idioma}/`);
    await page.screenshot({ path: png, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log(`[pos-build] ${png.replace(DIST, 'dist')}`);
  }
  await contexto.close();

  for (const idioma of IDIOMAS) {
    await rm(join(DIST, 'og', idioma), { recursive: true, force: true });
  }
} finally {
  await navegador.close();
  servidor.close();
}

if (erros.length) {
  console.error(`[pos-build] falhou:\n- ${erros.join('\n- ')}`);
  process.exit(1);
}
