// Gera os PNGs do favicon a partir de public/favicon.svg ("V em onda").
// Uso: npm run icones
import { readFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const raiz = new URL('../public/', import.meta.url);
const svg = await readFile(new URL('favicon.svg', raiz), 'utf8');
// No apple-touch-icon o fundo vai cheio, sem cantos: o sistema arredonda sozinho.
const svgSemCantos = svg.replace(/rx="[^"]*"/, 'rx="0"');

await mkdir(new URL('icons/', raiz), { recursive: true });

const saidas = [
  { nome: 'favicon-16.png', tamanho: 16, fonte: svg },
  { nome: 'favicon-32.png', tamanho: 32, fonte: svg },
  { nome: 'icon-512.png', tamanho: 512, fonte: svg },
  { nome: 'apple-touch-icon.png', tamanho: 180, fonte: svgSemCantos },
];

for (const { nome, tamanho, fonte } of saidas) {
  await sharp(Buffer.from(fonte), { density: Math.ceil((72 * tamanho) / 64) * 2 })
    .resize(tamanho, tamanho)
    .png({ compressionLevel: 9 })
    .toFile(new URL(`icons/${nome}`, raiz).pathname);
  console.log(`icons/${nome} (${tamanho}x${tamanho})`);
}
