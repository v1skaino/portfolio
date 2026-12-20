/**
 * Prints do README: hero em 1440x900 (desktop) e 390x844 (celular), com "reduzir movimento"
 * ligado, pra as ondas saírem paradas e o conteúdo aparecer sem animação no meio.
 *
 * Uso (depois de `npm run build`):
 *   node scripts/prints-readme.mjs
 *
 * O script sobe o próprio `astro preview` na porta PORTA (padrão 4442), tira os prints e
 * derruba o servidor. Assim não briga com um `npm run dev` rodando na 4321.
 * Saída: docs/readme/hero-desktop.png e docs/readme/hero-celular.png
 */
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const PORTA = Number(process.env.PORTA ?? 4442);
const BASE = `http://localhost:${PORTA}`;
const SAIDA = 'docs/readme';

const prints = [
  { arquivo: 'hero-desktop.png', viewport: { width: 1440, height: 900 }, escala: 1, celular: false },
  { arquivo: 'hero-celular.png', viewport: { width: 390, height: 844 }, escala: 2, celular: true },
];

async function esperarServidor(url, tentativas = 60) {
  for (let i = 0; i < tentativas; i++) {
    try {
      const resposta = await fetch(url);
      if (resposta.ok) return;
    } catch {
      // ainda subindo
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`O preview não respondeu em ${url}. Rodou "npm run build" antes?`);
}

const servidor = spawn('npx', ['astro', 'preview', '--port', String(PORTA), '--ignore-lock'], {
  stdio: 'ignore',
});

let navegador;
try {
  await esperarServidor(BASE);
  await mkdir(SAIDA, { recursive: true });
  navegador = await chromium.launch();

  for (const p of prints) {
    const contexto = await navegador.newContext({
      viewport: p.viewport,
      deviceScaleFactor: p.escala,
      isMobile: p.celular,
      hasTouch: p.celular,
      reducedMotion: 'reduce',
      locale: 'pt-BR',
    });
    const pagina = await contexto.newPage();
    await pagina.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: `${SAIDA}/${p.arquivo}` });
    await contexto.close();
    console.log(`[prints-readme] ${SAIDA}/${p.arquivo}`);
  }
} finally {
  await navegador?.close();
  servidor.kill();
}
