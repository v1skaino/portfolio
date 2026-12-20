# Portfólio viscaino.dev: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o site React antigo por um portfólio estático em Astro + Tailwind, em PT/EN/ES, idêntico ao protótipo aprovado, com currículo em PDF de uma página e metadados completos, pronto pra publicar (sem publicar).

**Architecture:** Astro 7 gera três páginas estáticas (`/`, `/en/`, `/es/`) a partir de um único componente de página, alimentado por arquivos de dados (datas, ids, tecnologias) e dicionários por idioma (todo texto). Animações em CSS (scroll-driven quando suportado) mais scripts pequenos em TypeScript sem bibliotecas. Um script pós-build usa o Chromium do Playwright pra gerar os PDFs do currículo e as imagens Open Graph a partir de páginas do próprio build.

**Tech Stack:** Astro 7.5, Tailwind CSS 4.3 (`@tailwindcss/vite`), `@astrojs/sitemap`, `@fontsource-variable/figtree`, `simple-icons`, `devicon` (só o SVG do Java), `sharp` (ícones), Vitest 5 (unidade), Playwright 1.66 (e2e, PDF, prints), `pdfjs-dist` (verificar PDFs). Node 22.

**Spec:** `docs/superpowers/specs/2026-12-20-portfolio-redesign-design.md`
**Referência visual e de comportamento:** `docs/prototipo/pagina.html` (desktop + celular), `docs/prototipo/curriculo.html`, `docs/prototipo/favicon.svg`. Onde este plano diz "portar do protótipo", copie marcação, CSS e lógica de lá, trocando textos fixos por chamadas ao dicionário.

## Global Constraints

- **Nunca** dar `git push` nem publicar em `gh-pages`. Commits locais na branch `redesign` estão ok. Publicar só com autorização explícita do Lucas.
- `CNAME` com `viscaino.dev` precisa estar no build (`public/CNAME`).
- Textos em PT do protótipo são aprovados e entram **literalmente**. Sem travessão (—) em textos do site; sem frases de efeito.
- Sem links pras empresas ou clientes. Contato no site: só LinkedIn (`https://www.linkedin.com/in/lucas-viscaino-713a6b223/`) e GitHub (`https://github.com/v1skaino`). E-mail e telefone **só no currículo**.
- Tokens: `--o1 #2b2f7a`, `--o2 #4e55c2`, `--o3 #a7ace6`, `--o4 #dfe1f6`, `--fundo #f6f6fc`, `--texto #2e3a59`, `--sec #6b7287`, `--div #e6e7f5`, fundo do Sobre `#ecedfa`. Fonte única Figtree (auto-hospedada).
- Sem cards, sem bibliotecas de animação, sem scripts de terceiros, sem analytics, sem CDN em produção (ícones e fontes vêm do projeto).
- Todo conteúdo precisa estar visível sem JavaScript e com "reduzir movimento"; estados escondidos de animação só valem sob `html.js` e `prefers-reduced-motion: no-preference`.
- Datas: contagem estilo LinkedIn (mês inicial e final entram). Nascimento `2001-10-09`. Início da carreira `2022-01`.
- Currículo: uma página A4 por idioma, texto selecionável, uma coluna. Idiomas no currículo: Português nativo, Inglês intermediário (sem espanhol, inclusive no CV em ES).
- Idioma padrão PT em `/`; EN em `/en/`; ES em `/es/`. Escolha manual guardada em `localStorage['idioma']` sempre vence a detecção automática.

## Review Focus

1. **Escolha manual vs. detecção:** alguém com navegador em inglês escolhe PT no seletor e recarrega `/`; tem que continuar em PT, não voltar pra `/en/`. Teste na Task 4.
2. **Sem JavaScript:** com JS desligado (ou script quebrado), nada pode ficar com `opacity: 0`: hero, empresas, stack, capítulos e fotos visíveis. Teste na Task 11.
3. **Tela estreita (320px):** letreiro, filtros, "Observabilidade", e-mails longos e o "2026" grande não podem gerar rolagem horizontal. Teste na Task 11.
4. **Reduzir movimento:** conteúdo visível, ondas e letreiro parados, sem scroll suave. Teste na Task 11.
5. **Teclado:** menu do celular abre, fecha com `Esc` e devolve o foco ao botão; filtros e seletor com `aria-pressed` corretos. Teste na Task 5 e Task 7.

---

## Execução em paralelo (decisão do Lucas)

- **Fase A, sequencial:** Tasks 1, 2, 3 e 4, mais o **esqueleto** abaixo. Tudo na branch `redesign` do repositório principal.
- **Fase B, paralela (worktrees separados, uma branch por agente a partir de `redesign`):** Task 5 (`secao/hero`), Task 6 (`secao/experiencia`), Task 7 (`secao/stack`), Task 8 (`secao/sobre`), Task 9 (`secao/contato`). Depois, merge das cinco em `redesign`.
- **Fase C, paralela:** Task 10 dividida em EN e ES (cada agente mexe só no seu dicionário), seguida da revisão de cada idioma.
- **Fase D, sequencial:** Tasks 11, 12, 13 e a revisão final da branch inteira.

**Esqueleto (entra no fim da Fase A, antes da Fase B):**
- `src/components/Onda.astro` e `src/scripts/ondas.ts` (`gerarOnda`) já prontos e testados (`tests/unit/ondas.test.ts`: o path começa com `M0 {altura}` e termina com `Z`; mesmo input dá o mesmo path).
- `src/scripts/revelar.ts` e `src/scripts/datas-vivas.ts` prontos (são usados por várias seções).
- `src/components/Pagina.astro` já importa e renderiza, na ordem, `Topo`, `Experiencia`, `Faixa`, `Stack`, `Sobre`, `Formacao`, `Contato`; cada um existe como stub com o `id` certo da seção (`topo`, `experiencia`, sem id na faixa, `stack`, `sobre`, `formacao`, `contato`) e recebe `idioma: Idioma`.
- `src/styles/global.css` só com o que é compartilhado (tokens, fonte, reset, foco visível, `.js` + reduced motion, View Transitions, utilitários de pill). **O CSS de cada seção mora no próprio componente** (`<style>` do `.astro`, usando `:global()` quando precisar) ou em `src/styles/secoes/<secao>.css` importado pelo componente.
- `tests/e2e/` já tem `helpers.ts` com `fixarRelogio(page)` (2026-12-20) e `rolarAte(page, seletor)`.
- **Regra da Fase B:** cada agente só cria/edita os arquivos da sua task (componente, script, CSS e teste da seção). Arquivos compartilhados (`Pagina.astro`, `global.css`, `i18n/*`, `data/*`, `lib/*`, `package.json`) **não** são editados; se a seção precisar de algo lá, o agente anota no relatório final e eu aplico na hora do merge.

## Estrutura de arquivos

```
astro.config.mjs            i18n, sitemap, tailwind, site
package.json                scripts: dev, build (astro build && pos-build), preview, test, test:e2e, icones
playwright.config.ts        webServer: npm run preview (porta 4321), projetos desktop 1440x900 e celular 390x844
vitest.config.ts
public/CNAME, public/robots.txt, public/favicon.svg, public/site.webmanifest, public/icons/*.png
scripts/gerar-icones.mjs    favicon.svg -> png 16/32/180/512 (sharp)
scripts/pos-build.mjs       PDFs do CV e PNGs Open Graph via Playwright, a partir de dist/
src/lib/datas.ts            contas de data (puro, testado)
src/lib/idioma.ts           detecção de idioma (puro, testado)
src/i18n/tipos.ts           type Idioma, interface Dicionario
src/i18n/{pt,en,es}.ts      todos os textos
src/i18n/index.ts           t(), idiomas, rotaDe(), localeDe()
src/data/pessoa.ts          dados pessoais e links
src/data/carreira.ts        empresas, cargos, projetos (ids e datas)
src/data/stack.ts           tecnologias, ícones e áreas
src/data/softskills.ts      ids das soft skills
src/icons/                  java.svg (devicon), openclaw.svg (do protótipo)
src/styles/global.css       tailwind + tokens + animações portadas
src/layouts/Base.astro      <html>, <head> (SEO), View Transitions, scripts globais
src/components/Head.astro, Onda.astro, Topo.astro, Experiencia.astro, Faixa.astro, Stack.astro, Sobre.astro, Formacao.astro, Contato.astro, Icone.astro
src/components/Pagina.astro monta as seções pra um idioma
src/pages/index.astro, en/index.astro, es/index.astro
src/pages/cv/[idioma].astro           HTML do currículo (base do PDF), noindex
src/pages/[idioma]/cv.md.ts           currículo em Markdown (pt usa /cv.md via src/pages/cv.md.ts)
src/pages/og/[idioma].astro           arte 1200x630 (removida do dist após virar PNG)
src/scripts/*.ts                      ondas, fio, ano, capitulos, contador, stack, menu, seletor, datas-vivas, revelar
src/assets/fotos/                     eu.jpg (convertida do heic), casamento.jpg, luta.jpg, uniso-predio.webp, uniso-logo.png, uniso-top.jpeg
tests/unit/*.test.ts, tests/e2e/*.spec.ts
README.md, docs/readme/*.png
```

---

### Task 1: Base Astro no lugar do projeto antigo

**Files:**
- Delete: `index.html`, `vite.config.ts`, `tsconfig.node.json`, `yarn.lock`, `public/vite.svg`, `src/App.tsx`, `src/main.tsx`, `src/index.d.ts`, `src/vite-env.d.ts`, `src/components/`, `src/pages/`, `src/routes/`, `src/shared/`, todos os arquivos antigos em `src/assets/` exceto `src/assets/images/`
- Move: `src/assets/images/*` → `src/assets/fotos/` (converter `eu.heic` pra `eu.jpg` com `sips -s format jpeg`, manter original fora do repo: apagar o `.heic`), `CNAME` → `public/CNAME`
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`, `src/styles/global.css` (só tokens + fonte por enquanto), `src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/es/index.astro` (placeholders com `<html lang>` certo), `public/robots.txt`
- Test: `tests/e2e/rotas.spec.ts`

- [x] **Step 1:** `git switch -c redesign` a partir de `develop`.
- [x] **Step 2:** Apagar/mover os arquivos listados; instalar `astro@^7.5 tailwindcss@^4.3 @tailwindcss/vite @astrojs/sitemap @astrojs/check typescript @fontsource-variable/figtree simple-icons devicon sharp` e dev `vitest @playwright/test pdfjs-dist`; `npx playwright install chromium`.
- [x] **Step 3:** `astro.config.mjs`: `site: 'https://viscaino.dev'`, `i18n: { defaultLocale: 'pt', locales: ['pt','en','es'], routing: { prefixDefaultLocale: false } }`, integração sitemap com `filter` que exclui `/cv/` e `/og/`, `vite.plugins: [tailwindcss()]`.
- [x] **Step 4: Escrever o teste** `tests/e2e/rotas.spec.ts`: para `['/', 'pt-BR'], ['/en/', 'en'], ['/es/', 'es']`, `page.goto(rota)` retorna 200 e `html[lang]` igual ao esperado; `GET /CNAME` contém `viscaino.dev`.
- [x] **Step 5:** `npm run build && npx playwright test tests/e2e/rotas.spec.ts` → PASS.
- [x] **Step 6:** Commit `chore: troca o projeto React pela base Astro`.

### Task 2: Contas de data e detecção de idioma

**Files:** Create `src/lib/datas.ts`, `src/lib/idioma.ts`, `src/i18n/tipos.ts`; Test `tests/unit/datas.test.ts`, `tests/unit/idioma.test.ts`

**Interfaces — Produces:**
- `type Idioma = 'pt' | 'en' | 'es'` (em `src/i18n/tipos.ts`)
- `mesesEntre(de: string, ate?: string, hoje?: Date): number` — `de/ate` em `'AAAA-MM'`; sem `ate` usa `hoje` (padrão `new Date()`); inclusivo nos dois meses
- `formatarDuracao(meses: number, idioma: Idioma): string`
- `idade(nascimento: string, hoje?: Date): number` — `nascimento` em `'AAAA-MM-DD'`
- `formatarMes(aaaamm: string, idioma: Idioma): string` — via `Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' })`, ex. pt `"mar. de 2026"` → normalizar pra `"mar. 2026"` (remover `" de "`)
- `idiomaPreferido(linguagens: readonly string[], salvo: string | null): Idioma`

- [x] **Step 1: Testes** `datas.test.ts`:
  - `mesesEntre('2022-01','2026-02') === 50`; `('2023-07','2026-02') === 32`; `('2022-11','2023-07') === 9`; `('2022-01','2022-11') === 11`; `('2026-03', undefined, new Date(2026, 11, 20)) === 10`; `('2022-01', undefined, new Date(2026, 11, 20)) === 60`
  - `formatarDuracao(50,'pt') === '4 anos e 2 meses'`, `(10,'pt') === '10 meses'`, `(60,'pt') === '5 anos'`, `(13,'pt') === '1 ano e 1 mês'`, `(50,'en') === '4 years and 2 months'`, `(1,'en') === '1 month'`, `(50,'es') === '4 años y 2 meses'`, `(12,'es') === '1 año'`
  - `idade('2001-10-09', new Date(2026, 11, 20)) === 25`; `(…, new Date(2026, 9, 8)) === 24`; `(…, new Date(2026, 9, 9)) === 25`
  - `formatarMes('2026-03','pt') === 'mar. 2026'`, `('2026-03','en') === 'Mar 2026'`
- [x] **Step 2: Testes** `idioma.test.ts`: `(['en-US','pt-BR'], null) → 'en'`; `(['es-AR'], null) → 'es'`; `(['fr-FR'], null) → 'pt'`; `([], null) → 'pt'`; `(['pt-BR','en'], null) → 'pt'`; `(['en-US'], 'pt') → 'pt'`; `(['pt-BR'], 'es') → 'es'`; `(['en'], 'xx') → 'en'` (valor salvo inválido é ignorado).
- [x] **Step 3:** `npx vitest run` → FAIL (funções não existem).
- [x] **Step 4:** Implementar as funções. Palavras: pt `ano/anos/mês/meses`, junção `" e "`; en `year/years/month/months`, `" and "`; es `año/años/mes/meses`, `" y "`.
- [x] **Step 5:** `npx vitest run` → PASS.
- [x] **Step 6:** Commit `feat: contas de data e detecção de idioma`.

### Task 3: Dados, dicionário PT e i18n

**Files:** Create `src/i18n/pt.ts`, `src/i18n/en.ts`, `src/i18n/es.ts`, `src/i18n/index.ts`, `src/data/pessoa.ts`, `src/data/carreira.ts`, `src/data/stack.ts`, `src/data/softskills.ts`, `src/icons/java.svg` (copiar de `node_modules/devicon/icons/java/java-plain.svg`), `src/icons/openclaw.svg` (paths do protótipo); Test `tests/unit/i18n.test.ts`

**Interfaces — Produces:**
- `interface Dicionario` em `src/i18n/tipos.ts` com grupos `meta, nav, hero, experiencia, faixa, stack, sobre, formacao, contato, cv, a11y`. Textos de empresa/cargo/projeto/frente/soft skill/área ficam em mapas indexados pelos ids dos dados (ex.: `experiencia.frentes[id].titulo/texto`, `experiencia.projetos[id].setor/texto`). Textos com destaque em negrito usam `**…**` e são renderizados por um helper `negrito(texto: string): string` (escapa HTML e troca `**x**` por `<b>x</b>`) exportado de `src/i18n/index.ts`.
- `t(idioma: Idioma): Dicionario`, `idiomas: readonly Idioma[]`, `rotaDe(idioma: Idioma, hash?: string): string` (`'/'`, `'/en/'`, `'/es/'` + hash), `localeDe(idioma): 'pt-BR' | 'en' | 'es'`
- `pessoa = { nome: 'Lucas Viscaino', nascimento: '2001-10-09', inicioCarreira: '2022-01', cidade: 'Sorocaba, SP, Brasil', email: 'custodio.viscaino@gmail.com', telefone: '+55 15 98180-4807', linkedin, github, site: 'https://viscaino.dev' }`
- `empresas: Empresa[]` com `{ id: 'ambuhelp' | 'ousion', inicio, fim?, anoGrande: '2026' | '2022', frentes?: FrenteId[], tecnologias?: string[], cargos?: Cargo[], projetos?: ProjetoId[] }`; `Cargo = { id: 'senior'|'pleno'|'junior', inicio, fim, cor: string }` (cores da barra: `var(--o2)`, `#7a80d6`, `var(--o3)`); `ProjetoId = 'safra'|'uno'|'sinky'|'bmp'|'alesp'|'yehtime'` (yehtime com `destaque: true`)
- `stack: Tech[]` com `{ nome: string, icone: { tipo: 'simple', slug: string } | { tipo: 'arquivo', nome: 'java' | 'openclaw' }, areas: Area[] }`, as 28 tecnologias e áreas exatamente como no protótipo; `Area = 'front'|'mobile'|'back'|'dados'|'cloud'|'ia'`
- `softskills: SoftSkillId[]` (10, ordem do protótipo; as 5 primeiras na linha de cima)

- [x] **Step 1:** Preencher `pt.ts` com **todos** os textos do protótipo (`docs/prototipo/pagina.html`) e do currículo (`docs/prototipo/curriculo.html`), literalmente. `en.ts` e `es.ts` começam como cópia de `pt.ts` com `// TODO-traducao` no topo (a Task 10 substitui).
- [x] **Step 2: Teste** `i18n.test.ts`: as chaves profundas de `en` e `es` são iguais às de `pt`; `negrito('a **b** <c>') === 'a <b>b</b> &lt;c&gt;'`; `stack.length === 28` e nenhum `nome` repetido; contagens por área: front 8, mobile 5, back 7, dados 4, cloud 4, ia 3; todo `simple` slug existe no pacote `simple-icons`.
- [x] **Step 3:** `npx vitest run && npx astro check` → PASS.
- [x] **Step 4:** Commit `feat: dados da carreira e dicionário em português`.

### Task 4: Layout, `<head>`, favicon e idioma automático

**Files:** Create `src/layouts/Base.astro`, `src/components/Head.astro`, `src/components/Pagina.astro` (por enquanto só `<Base>` + `<main>`), `public/favicon.svg` (= `docs/prototipo/favicon.svg`), `scripts/gerar-icones.mjs`, `public/icons/{favicon-16,favicon-32,apple-touch-icon,icon-512}.png`, `public/site.webmanifest`, `public/robots.txt`; Modify `src/pages/{,en/,es/}index.astro` pra usar `<Pagina idioma=…>`; Test `tests/e2e/head.spec.ts`, `tests/e2e/idioma.spec.ts`

**Interfaces — Consumes:** `t`, `rotaDe`, `localeDe`, `pessoa`, `idiomaPreferido`. **Produces:** `<Base idioma: Idioma>` com slot; `<html>` recebe classe `js` por script inline no início do `<head>` (`document.documentElement.classList.add('js')`).

- [x] **Step 1: Testes** `head.spec.ts` (para cada idioma): `title`, `meta[name=description]`, `link[rel=canonical]` = `https://viscaino.dev{rota}`; 4 `link[rel=alternate][hreflang]` (`pt-BR`→`/`, `en`→`/en/`, `es`→`/es/`, `x-default`→`/`); `og:image` termina em `/og/{idioma}.png` com `og:image:width=1200`; `twitter:card=summary_large_image`; `meta[name=theme-color]=#2b2f7a`; `link[rel=icon][type="image/svg+xml"]`; JSON-LD parseável contendo `@type: Person`, `name: 'Lucas Viscaino'`, `sameAs` com LinkedIn e GitHub, `alumniOf` com "Universidade de Sorocaba"; `link[rel=alternate][type="text/markdown"]` apontando pro `cv.md` do idioma. `GET /sitemap-index.xml` lista as 3 rotas e não lista `/cv/` nem `/og/`.
- [x] **Step 2: Testes** `idioma.spec.ts`: contexto com `locale: 'en-US'` abrindo `/` termina em `/en/`; `locale: 'es-ES'` → `/es/`; `locale: 'fr-FR'` fica em `/`; **Review Focus 1:** contexto `en-US` com `localStorage.idioma='pt'` (via `addInitScript`) fica em `/`; abrir `/en/` direto nunca redireciona.
- [x] **Step 3:** Rodar → FAIL.
- [x] **Step 4:** Implementar. Detecção: script `is:inline` no `<head>` **só na página PT**, antes de qualquer CSS: lê `localStorage.idioma` (try/catch), chama a lógica de `idiomaPreferido` (inline, mesma regra testada na Task 2; manter um comentário apontando pra `src/lib/idioma.ts`) e faz `location.replace(rotaDe(destino) + location.hash)` se destino ≠ `pt`. View Transitions: `@view-transition { navigation: auto; }` em `global.css`, desligado em reduced motion. `gerar-icones.mjs`: sharp renderiza `favicon.svg` em 16, 32, 512 (com cantos) e 180 (`apple-touch-icon`, fundo cheio sem cantos: usar variante do SVG com `rx="0"`).
- [x] **Step 5:** `npm run icones && npm run build && npx playwright test tests/e2e/head.spec.ts tests/e2e/idioma.spec.ts` → PASS.
- [x] **Step 6:** Commit `feat: head completo, favicon e idioma automático`.

### Task 5: Hero

**Files:** Create `src/components/Onda.astro`, `src/components/Topo.astro`, `src/scripts/ondas.ts`, `src/scripts/menu.ts`, `src/scripts/seletor.ts`; Modify `src/styles/global.css`, `src/components/Pagina.astro`; Test `tests/e2e/hero.spec.ts`

**Interfaces — Produces:** `<Onda camadas: string[] (cores, de cima pra baixo), alturas…>` reutilizado nas faixas e no contato; `gerarOnda(base: number, amp: number, fase: number, largura?: number, altura?: number): string` (path SVG, algoritmo do protótipo: soma de senos de período 360 e 180) em `src/scripts/ondas.ts` — gerado **no build** dentro de `Onda.astro` (sem JS no cliente).

- [ ] **Step 1: Testes** `hero.spec.ts`: texto do `h1` = "Lucas Viscaino", subtítulo "Desenvolvedor full stack" (sem cidade), frase aprovada, botões "Ver experiência" (`href="#experiencia"`) e "Contato" (`href="#contato"`); no projeto celular: botão `.hamb` com `aria-expanded=false`, clique → `true` e links do menu visíveis; `Escape` → `false` e foco volta no `.hamb` (**Review Focus 5**); clicar num link fecha o menu; seletor: `PT` com `aria-pressed=true`; clicar `EN` navega pra `/en/` mantendo o hash da seção visível mais próxima e grava `localStorage.idioma='en'`.
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Portar do protótipo: marcação do `<header class="topo">`, CSS do hero, ondas (deriva, subida na abertura, afundar e `saiHero` no scroll), hover dos botões, sublinhado ondulado do menu, hambúrguer e menu em círculo (bloco `@media (max-width: 760px)`), seletor com "gota". No site real o seletor é feito de **links** (`<a href={rotaDe(idioma)}>`), e `seletor.ts` (a) mantém o `href` com o `#id` da seção mais próxima do centro da tela, (b) grava `localStorage.idioma` no clique, (c) anima a gota antes da navegação. A transição de texto vem das View Transitions (`view-transition-name` em `.hero` e `nav`).
- [ ] **Step 4:** Rodar → PASS.
- [ ] **Step 5:** Commit `feat: hero com ondas, menu e seletor de idioma`.

### Task 6: Experiência

**Files:** Create `src/components/Experiencia.astro`, `src/scripts/fio.ts`, `src/scripts/ano.ts`, `src/scripts/contador.ts`, `src/scripts/revelar.ts`, `src/scripts/datas-vivas.ts`; Modify `global.css`, `Pagina.astro`; Test `tests/e2e/experiencia.spec.ts`

**Interfaces — Consumes:** `empresas`, `mesesEntre`, `formatarDuracao`, `formatarMes`, `t`. **Produces:** atributos `data-de`, `data-ate`, `data-total`, `data-nasc`, `data-ano-atual` que `datas-vivas.ts` recalcula no cliente com o idioma de `document.documentElement.lang`; `revelar.ts` adiciona `.visto` a qualquer `[data-revelar]` que entra em 85% da tela (usado pelas Tasks 7–9).

- [ ] **Step 1: Testes** (relógio fixado com `page.clock.setFixedTime(new Date(2026, 11, 20))`): subtítulo começa com "5 anos"; AmbuHelp mostra "10 meses"; Ousion "4 anos e 2 meses"; Sênior "2 anos e 8 meses", Pleno "9 meses", Júnior "11 meses"; 5 frentes na AmbuHelp, 6 projetos na Ousion, YehTime com selo "iniciativa própria"; após rolar até a Ousion, `#ano-onde` = "Ousion" e o ano exibido "2022" (desktop); no celular `.ano-col` invisível; contador `[data-conta]` termina em "20".
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Portar do protótipo a seção `#experiencia` (fio com estações, ponta, ano sticky com `clip-path: inset(0 -400px)`, barra de cargos, passagens, bloco 20+, lista de projetos). Valores das durações saem do build; `datas-vivas.ts` só atualiza se o mês mudou.
- [ ] **Step 4:** Rodar → PASS.
- [ ] **Step 5:** Commit `feat: seção de experiência`.

### Task 7: Faixa "Além do código" e Stack

**Files:** Create `src/components/Faixa.astro`, `src/components/Stack.astro`, `src/components/Icone.astro`, `src/scripts/stack.ts`; Modify `global.css`, `Pagina.astro`; Test `tests/e2e/stack.spec.ts`

**Interfaces — Produces:** `<Icone tech: Tech>` renderiza `<svg>` inline com `fill="currentColor"` (paths do `simple-icons` no build; `java.svg`/`openclaw.svg` lidos do arquivo), sem nenhuma requisição externa.

- [ ] **Step 1: Testes**: letreiro com `aria-hidden="true"` e lista acessível com as 10 soft skills; 28 `.mosaico li`; filtro "Todas 28" com `aria-pressed=true`; clicar "Back-end" → 7 itens `.sim` e o botão com `aria-pressed=true` (**Review Focus 5**); nenhuma requisição de rede pra `cdn.jsdelivr.net` (`page.on('request')`); frase "Não achou a tecnologia que você usa?" presente.
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Portar faixa (ondas de entrada/saída, duas linhas de letreiro duplicadas, pausa no hover) e stack (grade 7 colunas, 4 no celular, filtros que rolam no celular, entrada em onda diagonal calculada por coluna+linha, frase com o "+" pontilhado). Cor dos ícones via `color: var(--o2)`.
- [ ] **Step 4:** Rodar → PASS.
- [ ] **Step 5:** Commit `feat: faixa de soft skills e stack`.

### Task 8: Sobre e Formação

**Files:** Create `src/components/Sobre.astro`, `src/components/Formacao.astro`, `src/scripts/capitulos.ts`; Modify `global.css`, `Pagina.astro`; Test `tests/e2e/sobre.spec.ts`

**Interfaces — Consumes:** fotos em `src/assets/fotos/` via `<Image>`/`<Picture>` do `astro:assets` (formatos `avif, webp`, larguras 260/520 nas fotos do Sobre, 600/1200 no campus); `idade`.

- [ ] **Step 1: Testes** (relógio fixo 2026-12-20): texto contém "Tenho 25 anos"; 4 capítulos + fecho "Família, respeito, fé em Deus e humildade."; rolando até "Ao meu lado", a figura `[data-foto=familia]` fica com `data-pos="0"`; até "No tatame" → `luta`; todas as `img` têm `alt` (as da pilha decorativa podem ter `alt=""` porque a seção é `aria-hidden`, e o texto descreve); Formação mostra "Aluno Top Uniso" e o logo com `alt="Logo da Uniso"`.
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Portar Sobre (fundo `#ecedfa`, ondas suaves de entrada/saída, capítulos, pilha sticky; no celular a pilha fica presa no topo) e Formação (foto com revelação `clip-path` + zoom, selo da Uniso, bloco Aluno Top com brilho). Recortes: `object-position` do protótipo.
- [ ] **Step 4:** Rodar → PASS.
- [ ] **Step 5:** Commit `feat: sobre e formação`.

### Task 9: Contato, rodapé, currículo e Open Graph

**Files:** Create `src/components/Contato.astro`, `src/pages/cv/[idioma].astro`, `src/pages/cv.md.ts`, `src/pages/en/cv.md.ts`, `src/pages/es/cv.md.ts`, `src/lib/cv.ts`, `src/pages/og/[idioma].astro`, `scripts/pos-build.mjs`; Modify `package.json` (`build`), `Pagina.astro`; Test `tests/unit/cv.test.ts`, `tests/e2e/contato.spec.ts`, `tests/e2e/cv.spec.ts`

**Interfaces — Produces:** `montarCV(idioma: Idioma, hoje?: Date): CV` em `src/lib/cv.ts` (estrutura única usada pelo HTML e pelo Markdown); `cvMarkdown(cv: CV): string`. Arquivos finais em `dist/`: `curriculo-lucas-viscaino-{pt,en,es}.pdf`, `cv.md`, `en/cv.md`, `es/cv.md`, `og/{pt,en,es}.png`.

- [ ] **Step 1: Testes unitários** `cv.test.ts`: `cvMarkdown(montarCV('pt'))` começa com `# Lucas Viscaino`, contém `## Experiência`, `## Formação`, `## Competências`, `## Idiomas`, o e-mail, o telefone `+55 15 98180-4807`, "Português: nativo" e "Inglês: intermediário"; em `'es'` **não** contém "Español" nem "Espanhol" na seção de idiomas; em `'en'` contém `## Experience`.
- [ ] **Step 2: Testes e2e** `contato.spec.ts`: "Vamos conversar?", frase "Me chama no LinkedIn pra gente conversar. Meus projetos pessoais ficam no GitHub.", links com `target=_blank rel=noopener` pros endereços oficiais, item "Currículo" com `download` apontando pro PDF do idioma da página; rodapé com "© 2026 Lucas Viscaino" (relógio fixo) e "Voltar ao topo" (`href="#topo"`); **nenhum** e-mail ou telefone no HTML da página. `cv.spec.ts`: para cada idioma, o PDF existe, `pdfjs-dist` reporta **1 página**, o texto extraído contém "Lucas Viscaino", o e-mail e o título da seção de experiência do idioma; `og/{idioma}.png` tem 1200×630; `dist/og/{idioma}/index.html` **não** existe mais.
- [ ] **Step 3:** Rodar → FAIL.
- [ ] **Step 4:** Implementar. Contato: portar `fim-b` do protótipo (ondas animadas, linhas LinkedIn/GitHub, terceira linha "Currículo" com ícone de download no mesmo estilo), rodapé sem seletor e sem nome gigante. CV: portar `docs/prototipo/curriculo.html` pra `cv/[idioma].astro` com `<meta name="robots" content="noindex">`. `pos-build.mjs`: sobe um servidor estático simples em `dist/` (node `http` + leitura de arquivos), abre cada `/cv/{idioma}/` no Chromium e grava `page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })`; abre `/og/{idioma}/` em 1200×630 e grava screenshot; apaga `dist/og/*/`. Arte OG: fundo índigo, ondas, "Lucas Viscaino" e o subtítulo do idioma, favicon "V" no canto.
- [ ] **Step 5:** `npm run build && npx vitest run && npx playwright test tests/e2e/contato.spec.ts tests/e2e/cv.spec.ts` → PASS.
- [ ] **Step 6:** Commit `feat: contato, currículo em PDF e imagens de compartilhamento`.

### Task 10: Traduções EN e ES (escrita e revisão)

**Files:** Modify `src/i18n/en.ts`, `src/i18n/es.ts`; Test `tests/e2e/traducao.spec.ts`

- [ ] **Step 1: Teste** `traducao.spec.ts`: em `/en/` e `/es/`, o texto visível do `<main>` não contém nenhuma destas strings em PT: "Experiência", "Desenvolvedor", "Sobre", "Formação", "Vamos conversar", "Não achou", "meses", "até hoje"; `en.ts`/`es.ts` não contêm `TODO-traducao`; o PDF EN e o PDF ES continuam com 1 página.
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Escrever EN e ES completos (site, currículo, meta, OG, textos de acessibilidade). Hero já aprovado: EN "Technology is the means, not the end. I build solutions designed to solve real business pain points." / ES "La tecnología es el medio, no el fin. Desarrollo soluciones pensadas para resolver problemas reales de negocio." Nav ES: "Sobre mí", "Contacto". Tom: maduro, direto, sem frase de efeito, sem travessão.
- [ ] **Step 4: Revisão separada** (nova leitura, de preferência por outro agente): ler `/en/` e `/es/` inteiros e os dois PDFs como nativo; corrigir falsos cognatos, termos técnicos (usar os nomes que o mercado usa: "full stack developer", "tech lead", "code review"), concordância e qualquer frase que soe traduzida. Registrar as correções no commit.
- [ ] **Step 5:** `npm run build && npx playwright test tests/e2e/traducao.spec.ts` → PASS.
- [ ] **Step 6:** Commit `feat: textos em inglês e espanhol revisados`.

### Task 11: Qualidade: celular, sem JS, movimento reduzido e performance

**Files:** Modify `global.css` e componentes conforme achados; Test `tests/e2e/qualidade.spec.ts`

- [ ] **Step 1: Testes** `qualidade.spec.ts`, para as 3 rotas:
  - **Review Focus 3:** viewports 320×640, 390×844 e 1440×900: `document.documentElement.scrollWidth <= innerWidth`.
  - **Review Focus 2:** contexto `javaScriptEnabled: false`: `h1`, primeiro item de `.frentes`, 28 itens da stack, os 4 capítulos e as 3 fotos com `opacity` computada `1`.
  - **Review Focus 4:** contexto `reducedMotion: 'reduce'`: mesmos elementos visíveis; `getComputedStyle(svg da onda).animationName === 'none'`; letreiro sem animação; `html` com `scroll-behavior: auto`.
  - Foco: navegar com `Tab` a partir do topo chega ao seletor, aos botões do hero e aos filtros com `outline` visível (`outlineStyle !== 'none'`).
- [ ] **Step 2:** Rodar → corrigir o que falhar → PASS.
- [ ] **Step 3:** `npx lighthouse http://localhost:4321/ --form-factor=mobile --only-categories=performance,accessibility,seo,best-practices --quiet --chrome-flags=--headless --output=json --output-path=./lighthouse.json` com `npm run preview` rodando; esperado ≥ 95 em Performance e Acessibilidade e 100 em SEO. Não commitar o JSON.
- [ ] **Step 4:** Comparação visual: abrir protótipo e site lado a lado (desktop e 390px) seção por seção; corrigir divergências.
- [ ] **Step 4b (pedidos do Lucas após o Lighthouse de 2026-12-20):**
  - **Ritmo vertical único:** tokens em `global.css` (`--espaco-secao: 96px` desktop / `64px` celular; `--espaco-pos-onda` igual em todas as transições onda → título; `--espaco-titulo` título → conteúdo) aplicados em todas as seções. Teste: medir, em 1440 e 390px, a distância do topo de cada seção (ou do fim da onda) até o `h2`; todas iguais (±2px). Hoje variam de 40 a 120px.
  - **Tempo bloqueado no celular (TBT 4,97s, Performance 68):** investigar com trace; suspeita principal: animações infinitas (deriva das ondas em SVGs de 2880px, letreiro). Pausar animações fora da tela (`IntersectionObserver` + `animation-play-state`), `will-change: transform` só onde anima, e reduzir pontos do path das ondas. Meta: Performance ≥ 95 no celular.
  - **Contraste:** `--sec #6b7287` sobre `#f6f6fc` dá 4,45:1; escurecer o token pra passar de 4,5:1 (ex.: `#656b80`) sem mudar a cara.
  - **Nome acessível com o texto visível:** seletor (`aria-label` precisa conter "PT"/"EN"/"ES") e botão do currículo (precisa conter "Currículo"), nos três idiomas.
  - Rodar o Lighthouse de novo e mostrar ao Lucas antes/depois (68/96 → ?), com print das seções antes/depois do ajuste de espaçamento.
- [ ] **Step 5:** Commit `fix: ajustes de celular, acessibilidade e performance`.

### Task 12: README com manual de marca

**Files:** Create `README.md`, `docs/readme/hero-desktop.png`, `docs/readme/hero-celular.png`, `scripts/prints-readme.mjs`

- [ ] **Step 1:** `prints-readme.mjs` (Playwright, contra `npm run preview`): print do hero em 1440×900 e 390×844 com `reducedMotion: 'reduce'` (sem ondas no meio da animação).
- [ ] **Step 2:** Escrever o README: título + link **https://viscaino.dev**, print do hero (desktop e celular lado a lado), seção "Manual de marca" (cores com hex e uso; Figtree, pesos e escala de títulos usados; ondas: 4 camadas, cores e onde aparecem; pills; ícones e logos; favicon "V em onda"; movimento: o que anima, quando, e o comportamento com reduzir movimento; tom de voz com o trecho "De onde eu venho" como exemplo; o que não fazer: cards, fundo preto com neon, desenhos, destaque de empresa no hero, travessões e frases de efeito), "Como rodar" (`npm install`, `npm run dev`, `npm test`, `npm run test:e2e`, `npm run build`), "Como atualizar a carreira" (editar `src/data/*` e `src/i18n/*`, o currículo acompanha), "Publicação" (passo a passo e o aviso de que só publica com autorização).
- [ ] **Step 3:** Conferir que todos os caminhos citados no README existem (`ls`).
- [ ] **Step 4:** Commit `docs: README com manual de marca`.

### Task 13: Preparar a publicação (sem publicar)

**Files:** Create `scripts/publicar.sh` (não executar)

- [ ] **Step 1:** `publicar.sh`: roda `npm run build`, confere que `dist/CNAME` existe, e publica `dist/` na branch `gh-pages` (via `git worktree` temporário, commit "deploy: <hash>"), com uma confirmação interativa antes do push.
- [ ] **Step 2:** `npm run build && npx vitest run && npx playwright test` → tudo PASS.
- [ ] **Step 3:** Commit `chore: script de publicação`.
- [ ] **Step 4:** **Parar.** Reportar ao Lucas: branch `redesign` pronta, resultados dos testes, Lighthouse, e pedir autorização explícita pra (a) dar push na `redesign`/`develop` e (b) rodar `scripts/publicar.sh`.
