# Lucas Viscaino, portfólio

Site oficial: **https://viscaino.dev**

Portfólio de desenvolvedor full stack em português, inglês e espanhol (`/`, `/en/`, `/es/`), com currículo em PDF de uma página gerado a partir dos mesmos dados do site. Feito em Astro e Tailwind, estático, sem bibliotecas de animação e sem scripts de terceiros.

<p>
  <img src="docs/readme/hero-desktop.png" alt="Hero do site no computador: fundo índigo, nome Lucas Viscaino, frase e ondas em camadas" width="68%" />
  <img src="docs/readme/hero-celular.png" alt="Hero do site no celular" width="28%" />
</p>

Os prints são gerados a partir do build com "reduzir movimento" ligado (ondas paradas): `npm run build && node scripts/prints-readme.mjs`.

---

## Manual de marca

A referência visual e de comportamento é o protótipo aprovado em [`docs/prototipo/pagina.html`](docs/prototipo/pagina.html) (desktop e celular) e [`docs/prototipo/curriculo.html`](docs/prototipo/curriculo.html). O design inteiro sai do app Junto$: superfícies macias, Figtree, ondas em camadas e cantos arredondados.

### Cores

Todas definidas em [`src/styles/global.css`](src/styles/global.css), como variáveis (`var(--o1)`) e como utilitários do Tailwind (`bg-o1`, `text-sec`).

| Token | Hex | Uso |
|---|---|---|
| `--o1` / `--forte` | `#2b2f7a` | Índigo forte. Fundo do hero, da faixa "Além do código" e do contato; títulos; texto das pills. |
| `--o2` | `#4e55c2` | Índigo médio. Destaques, ícones e logos da Stack, fio da Experiência, cargo Sênior, foco de teclado. |
| `--o3` | `#a7ace6` | Lilás. Camadas de onda, cargo Júnior, bolinha do favicon. |
| `--o4` | `#dfe1f6` | Lilás claro. Fundo das pills, ano grande da Experiência, camada clara das ondas. |
| `--fundo` | `#f6f6fc` | Fundo claro das seções. |
| `--texto` | `#2e3a59` | Texto padrão. |
| `--corpo` | `#4a5470` | Parágrafos longos. |
| `--sec` | `#656b80` | Texto secundário (subtítulos, datas). Escurecido de `#6b7287` pra passar de 4,5:1 sobre `--fundo`. |
| `--div` | `#e6e7f5` | Linhas finas que separam itens (no lugar de cards). |
| `--sobre` | `#ecedfa` | Fundo da seção Sobre. |
| (cargo Pleno) | `#7a80d6` | Cor intermediária da barra de cargos da Ousion. |

Branco (`#fff`) aparece como texto sobre índigo e no botão principal do hero.

### Espaçamento (ritmo vertical)

Os mesmos espaços em todas as seções, testados em `tests/e2e/ritmo.spec.ts`:

| Token | Desktop | Celular (até 760px) | O que mede |
|---|---|---|---|
| `--espaco-secao` | 96px | 64px | Fim do conteúdo de uma seção até a próxima onda ou seção. |
| `--espaco-pos-onda` | 64px | 40px | Fim da onda (ou início da seção) até o título. |
| `--espaco-titulo` | 48px | 32px | Bloco do título (h2 + subtítulo) até o conteúdo. |
| `--espaco-subtitulo` | 16px | 12px | h2 até o subtítulo logo abaixo. |

Os h2 das seções usam entrelinha 1.1, pra que o espaço medido seja o espaço que se vê.

### Tipografia

Fonte única: **Figtree**, auto-hospedada pelo pacote `@fontsource-variable/figtree` (nada de Google Fonts). Pesos usados: 400 (texto), 500 (pills, menu), 600 (nome no hero, botões, durações) e 700 (títulos de seção).

| Elemento | Desktop | Celular |
|---|---|---|
| Nome no hero (h1) | `clamp(52px, 7.2vw, 104px)`, peso 600, entrelinha 0.98, `letter-spacing: -0.03em` | 46px |
| "Vamos conversar?" (h2 do contato) | `clamp(48px, 6vw, 80px)` | idem |
| Títulos de seção (h2) | 48px, peso 700, `letter-spacing: -0.03em` | 36px |
| Letreiro de soft skills | 64px, peso 700 | 34px |
| Frase do hero | 20px | 17px |
| Pills | 14px, peso 500 (duração: 600, números tabulares) | idem |

Títulos grandes sempre com `letter-spacing` negativo; texto corrido sem.

### Ondas

São a assinatura do site e a única forma de passar de uma seção escura pra uma clara.

- **Hero**: 4 camadas no rodapé, de trás pra frente `--o2`, `--o3`, `--o4` e `--fundo`. Cada camada deriva na horizontal numa velocidade diferente (26 a 38s por volta, alternando o sentido), sobe na abertura da página e afunda em ritmos diferentes no scroll.
- **Contato**: as mesmas 4 camadas ao contrário (`--o4`, `--o3`, `--o2`, `--o1`), subindo do claro pro índigo.
- **Faixa "Além do código"**: 3 camadas fixas (`--o3`, `--o2`, `--o1`) entrando e saindo da faixa índigo.
- **Sobre**: 2 ondas suaves e fixas (`--o4` e `--sobre`) separando da Stack e da Formação.

Os paths do hero e do contato são gerados no build por `gerarOnda()` em [`src/scripts/ondas.ts`](src/scripts/ondas.ts) e desenhados por [`src/components/Onda.astro`](src/components/Onda.astro). Pra uma onda nova, reaproveite o componente e uma lista de camadas (`camadasHero`, `camadasContato`); a última camada tem que ter a cor da seção que vem depois, senão aparece uma emenda.

### Pills

A "tag" do site inteiro: cantos totalmente arredondados, fundo `--o4`, texto `--o1`. Classes `.pill` (tecnologias, áreas) e `.pill-dura` (durações como "10 meses"), em `global.css`. Os filtros da Stack são pills clicáveis com contagem. Não use pills com outras cores nem com borda.

### Ícones e logos

- **Tecnologias**: [Simple Icons](https://simpleicons.org) (pacote `simple-icons`, pelo slug em [`src/data/stack.ts`](src/data/stack.ts)); Java pela xícara do Devicon ([`src/icons/java.svg`](src/icons/java.svg)); OpenClaw com ícone próprio em traço ([`src/icons/openclaw.svg`](src/icons/openclaw.svg)). Todos viram `<svg>` inline no build por [`src/components/Icone.astro`](src/components/Icone.astro), numa cor só (`--o2`), sem as cores originais das marcas.
- **Frentes da AmbuHelp e áreas da fábrica**: ícones de traço (24×24, `stroke-width` 1.8) dentro de [`src/components/Experiencia.astro`](src/components/Experiencia.astro).
- Nada carrega de CDN: ícones e fontes saem do próprio projeto.

### Favicon "V em onda"

Quadrado índigo `#2b2f7a` com cantos arredondados, um "V" branco desenhado com o traço ondulado do fio da Experiência e uma bolinha lilás `#a7ace6` na ponta direita.

- Fonte: [`public/favicon.svg`](public/favicon.svg) (referência: [`docs/prototipo/favicon.svg`](docs/prototipo/favicon.svg)).
- PNGs em [`public/icons/`](public/icons/) (16, 32, 180 e 512), gerados com `npm run icones` ([`scripts/gerar-icones.mjs`](scripts/gerar-icones.mjs)). No `apple-touch-icon` o fundo vai sem cantos arredondados, porque o sistema já arredonda.

### Movimento

O que anima, e quando:

| Onde | O quê | Quando |
|---|---|---|
| Hero | Conteúdo sobe ao abrir; ondas sobem, derivam sem parar e afundam no scroll; conteúdo esmaece no scroll | Abertura e scroll |
| Menu e botões | Sublinhado ondulado no menu; botão principal sobe com brilho; contorno se preenche de branco; clique afunda | Hover e clique |
| Seletor de idioma | A "gota" branca estica até o idioma novo; textos se desfazem e voltam (View Transitions) | Troca de idioma |
| Experiência | Fio ondulado se desenha com o scroll, estações acendem com um anel, ano grande rola de 2026 pra 2022, contador de 0 a 20 | Scroll |
| Faixa | Duas linhas de soft skills em sentidos opostos | Sempre; pausa no hover |
| Stack | Entrada em onda diagonal; "+" pontilhado balança | Ao aparecer / sempre |
| Sobre | Capítulo mais perto do centro fica forte, os outros apagam; a foto dele vem pra frente | Scroll |
| Formação | Foto revela de baixo pra cima com zoom; brilho na arte do prêmio | Ao aparecer |

Regras:

- Só CSS (scroll-driven quando o navegador suporta) e scripts pequenos em [`src/scripts/`](src/scripts/). Sem bibliotecas de animação.
- Animações infinitas só mexem em `transform` e `opacity` (rodam no compositor) e pausam fora da tela ([`src/scripts/pausar-fora.ts`](src/scripts/pausar-fora.ts)).
- **Reduzir movimento**: com `prefers-reduced-motion: reduce`, tudo aparece parado e visível. Ondas e letreiro param, nada entra deslizando, links internos pulam direto sem scroll suave.
- **Sem JavaScript**: todo conteúdo aparece. Estados escondidos de animação (`opacity: 0`, recorte fechado) só valem sob `html.js` **e** `prefers-reduced-motion: no-preference`.

### Tom de voz

Maduro, direto, em primeira pessoa, com frases curtas e concretas. Fala do que fez e de onde vem, sem se vender. O texto de referência é o capítulo "De onde eu venho", o favorito do Lucas:

> Muito do que eu sou vem de casa. **Meu pai é meu exemplo de vida**, um homem que nunca teve medo de trabalho. E **as mulheres da minha família** me ensinaram a ser respeitoso e a buscar ser um homem melhor todos os dias.

- Negrito só no que importa na frase.
- Inglês e espanhol mantêm o mesmo tom, não uma tradução literal.
- Datas e idade são calculadas, nunca escritas à mão.

### O que não fazer

- **Cards.** Organize com tipografia, linhas finas (`--div`), espaço e ondas.
- **Fundo preto com uma cor neon**, letrão genérico ou qualquer cara de template.
- **Desenhos e ilustrações** (principalmente as infantis).
- **Destacar empresa no hero.** O hero é sobre o Lucas.
- **Travessões (—)** nos textos do site.
- **Frases de efeito**, inclusive o "não é X, é Y".
- Seção com fundo todo colorido que não conecta com o hero.
- Links pras empresas ou clientes; e-mail e telefone na página (eles ficam só no currículo).
- Scripts de terceiros, analytics ou CDN.

---

## Como rodar

Precisa do **Node 22.24** (o `.nvmrc` já aponta pra ele):

```bash
nvm install   # na primeira vez
nvm use
npm install
npx playwright install chromium   # o build usa o Chromium pra gerar PDFs e imagens
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento em http://localhost:4321 |
| `npm run build` | Gera o site em `dist/`, mais os PDFs do currículo e as imagens Open Graph ([`scripts/pos-build.mjs`](scripts/pos-build.mjs)) |
| `npm run preview` | Serve o `dist/` em http://localhost:4321 |
| `npm test` | Testes de unidade (Vitest) |
| `npm run test:e2e` | Testes no navegador (Playwright, desktop 1440×900 e celular 390×844), contra o build |

Os testes e2e sobem o próprio `astro preview`. Se a porta 4321 já estiver ocupada (por um `npm run dev`, por exemplo), escolha outra com `PORTA`:

```bash
npm run build
PORTA=4440 npx playwright test
```

Medições de performance (Lighthouse) valem só no build (`npm run build` + `npm run preview`); o servidor de desenvolvimento é bem mais lento e engana.

## Como atualizar a carreira

Dados e textos ficam separados do layout. Pra um emprego, cargo, projeto ou tecnologia nova, não precisa mexer em componente:

| Arquivo | O que tem |
|---|---|
| [`src/data/carreira.ts`](src/data/carreira.ts) | Empresas, cargos, projetos e formação: ids, nomes próprios e datas (`'AAAA-MM'`). Empresa sem `fim` é a atual. |
| [`src/data/stack.ts`](src/data/stack.ts) | As 28 tecnologias, ícone e áreas do filtro. |
| [`src/data/softskills.ts`](src/data/softskills.ts) | Ids e ordem das soft skills do letreiro. |
| [`src/data/sobre.ts`](src/data/sobre.ts) | Capítulos e fotos do Sobre. |
| [`src/data/pessoa.ts`](src/data/pessoa.ts) | Nome, nascimento, links e contato do currículo. |
| [`src/i18n/pt.ts`](src/i18n/pt.ts), [`en.ts`](src/i18n/en.ts), [`es.ts`](src/i18n/es.ts) | Todo texto, por idioma, indexado pelos mesmos ids. O TypeScript reclama se faltar um texto em algum idioma. |

Passo a passo: adicione o id e as datas em `src/data/`, escreva o texto nos três dicionários, rode `npm run build` e confira. **O currículo acompanha sozinho**: os PDFs (`/curriculo-lucas-viscaino-{pt,en,es}.pdf`) e as versões em Markdown (`/cv.md`, `/en/cv.md`, `/es/cv.md`) saem dos mesmos dados. O build falha se algum PDF passar de uma página. Durações e tempo total de experiência são calculados (contagem igual à do LinkedIn).

## Publicação

> **Só publique com autorização explícita do Lucas.** A branch `gh-pages` é o que o GitHub Pages serve em https://viscaino.dev; qualquer push nela muda o site no ar.

O script [`scripts/publicar.sh`](scripts/publicar.sh) faz tudo:

1. Roda `npm run build`.
2. Confere que `dist/CNAME` existe e contém `viscaino.dev` (vem de [`public/CNAME`](public/CNAME); sem ele o domínio se perde).
3. Abre a `gh-pages` num worktree temporário, fora do repositório, e troca o conteúdo pelo `dist/` (mais um `.nojekyll`, pra pasta `_astro/` ser servida).
4. Cria o commit `deploy: <hash>` com o hash do commit de origem.
5. Mostra o resumo e **pergunta antes do push**. Qualquer resposta diferente de `s` cancela sem enviar nada.
6. Apaga o worktree temporário.

```bash
bash scripts/publicar.sh
```

Depois do push, o GitHub Pages leva alguns minutos pra atualizar.

---

## Textos para o Lucas revisar

Estes textos **não estavam no protótipo aprovado**: foram escritos durante a implementação (em PT, e traduzidos pra EN e ES nas mesmas chaves). Ficam em [`src/i18n/pt.ts`](src/i18n/pt.ts), com os equivalentes em `en.ts` e `es.ts`.

**Busca e compartilhamento** (`meta`, usados no `<head>`, Open Graph, Twitter e JSON-LD em [`src/components/Head.astro`](src/components/Head.astro)):

- `meta.titulo` e `meta.ogTitulo`: "Lucas Viscaino | Desenvolvedor full stack"
- `meta.descricao`: "Lucas Viscaino, desenvolvedor full stack. Experiência em web, mobile e backend, entre fábrica de software e produto."
- `meta.ogDescricao`: "Experiência em web, mobile e backend, entre fábrica de software e produto."
- `meta.ogImagemAlt`: "Lucas Viscaino, desenvolvedor full stack"
- `meta.resumo` (descrição da pessoa no JSON-LD): "Desenvolvedor full stack com experiência em web, mobile e backend. Já atuei em projetos de bancos, governo, ERP e crédito, e hoje trabalho com despacho de ambulâncias em tempo real."
- `meta.curriculoMarkdown`: "Currículo em Markdown" (título do link pra versão em Markdown)

**Currículo na página** (`contato.links.curriculo`):

- Item "Currículo" no contato com o detalhe "PDF de uma página".
- Botão "Currículo" com ícone de download no topo do hero, ao lado do seletor de idioma (não existia no protótipo; no celular vira só o ícone).

**Acessibilidade** (`a11y`, lidos por leitor de tela, não aparecem na tela):

- Menu: "Menu principal", "Abrir menu" e "Fechar menu" (estes dois já existiam no protótipo).
- Seletor: "Idioma", "PT, ver em português", "EN, ver em inglês", "ES, ver em espanhol".
- Stack: "Filtrar por área" (já existia) e "{n} tecnologias" (contagem do filtro).
- Faixa: "Soft skills" (nome da lista escondida).
- Links externos: "(abre em nova aba)".
- Currículo: "baixar em {idioma}" com o nome do idioma ("português").
- Rodapé: "Voltar ao topo da página".
- "Pular para o conteúdo" (link que aparece só com Tab).
