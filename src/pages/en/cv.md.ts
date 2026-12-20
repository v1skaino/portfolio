/** Currículo em Markdown, inglês: /en/cv.md (apontado pelo <link rel="alternate"> do <head>). */
import type { APIRoute } from 'astro';
import { cvMarkdown, montarCV } from '../../lib/cv';

export const GET: APIRoute = () =>
  new Response(cvMarkdown(montarCV('en')), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
