// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://viscaino.dev',
  trailingSlash: 'ignore',
  // CSS embutido no HTML: sem folha de estilo bloqueando a primeira pintura (~270ms no celular).
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (pagina) => !/\/(cv|og)\//.test(new URL(pagina).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
