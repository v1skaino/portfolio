# Redesign do portfólio viscaino.dev

Data: 2026-12-20
Repositório: `v1skaino/portfolio` (branch de trabalho `develop`, publicação pela branch `gh-pages`, domínio `viscaino.dev`)
Protótipo aprovado: `docs/prototipo/pagina.html` (desktop e celular no mesmo arquivo; abra no navegador e use o modo de dispositivo do DevTools pra ver o celular)

## 1. Intenção

O site atual (React + styled-components, de 2023) parou no tempo: não mostra a carreira, não tem projetos e o visual não representa mais o Lucas. O objetivo é um portfólio novo, voltado pra **recrutador**, inclusive de fora do Brasil, que mostre em poucos segundos quem ele é, onde trabalhou e o que fez em cada lugar, com um visual próprio e animado, mas profissional.

A referência visual é o app **Junto$** (`~/Desktop/Estudo/juntos`), que ele mesmo desenhou: superfícies macias, fonte Figtree, ondas em camadas como assinatura, cantos arredondados, animação com intenção.

## 2. Objetivos

- Contar a carreira com clareza: AmbuHelp (atual), Ousion (fábrica de software, júnior a sênior, vários clientes) e formação.
- Ser **rápido** (HTML estático, quase nenhum JavaScript) e **acessível** (teclado, leitor de tela, contraste, "reduzir movimento").
- Funcionar bem no **celular** tanto quanto no computador.
- Estar em **português, inglês e espanhol**.
- Ter movimento: ondas, animações ligadas ao scroll e microinterações de hover.

## 3. Não objetivos

- Blog, CMS ou área administrativa.
- Página de projetos pessoais (foi oferecida e recusada por enquanto).
- Formulário de contato ou e-mail exposto.

## 4. Anti-objetivos (o que faria o projeto falhar mesmo funcionando)

- Cara de template ou de "site feito por IA": fundo preto com uma cor neon, letrão genérico, cards brancos iguais em grade, desenhos/ilustrações infantis, textos com frases de efeito, travessões e "não é X, é Y".
- Cards. O usuário não gosta de cards; usar tipografia, linhas finas, espaço e as ondas pra organizar.
- Fundo todo colorido numa seção que não "conecta" com o hero.
- Destacar empresa no hero.
- Publicar qualquer coisa sem autorização explícita (ver Restrições).

## 5. Restrições

- **Nada vai pro ar sem o Lucas liberar.** Não fazer push em nenhuma branch, principalmente `gh-pages`, que é o que o GitHub Pages serve em `viscaino.dev`. Commits locais em branch de trabalho são ok; push e deploy só com autorização.
- Mesmo repositório, substituindo o projeto antigo por completo (o usuário disse "pode jogar tudo fora"). O arquivo `CNAME` com `viscaino.dev` precisa continuar existindo no que for publicado.
- Sem links pras empresas ou clientes, só a explicação breve.
- Dados pessoais: só os que o Lucas escolheu mostrar (nome, idade calculada, cidade só no Sobre, fotos, LinkedIn, GitHub). Sem e-mail, telefone ou Instagram.
- Fotos de terceiros (esposa, Mestre Reinaldo) aparecem com recorte focado no Lucas; o Lucas confirmou o uso.

## 6. Abordagens consideradas

| Abordagem | Prós | Contras | Decisão |
|---|---|---|---|
| **Astro + Tailwind** | Gera HTML estático, zero JS por padrão, componentes parecidos com React, i18n embutido, publica no GitHub Pages | Curva pequena de aprendizado | **Escolhida** pelo usuário |
| HTML puro + Tailwind | O mais leve possível | i18n vira páginas duplicadas, tudo manual, difícil de manter | Descartada |
| Reaproveitar `lp-v1skaino` (Next 16 + Three.js) | Já começado | Three.js pesado, Next manda muito JS, contra o objetivo de performance | Descartada (projeto novo) |

## 7. Decisões tomadas (fonte da verdade: o protótipo)

O protótipo `docs/prototipo/pagina.html` é a referência visual e de comportamento. Os textos em português nele estão **aprovados**. Abaixo, o que cada parte precisa ter.

### 7.1 Identidade visual

- Fonte única: **Figtree** (pesos 400, 500, 600, 700), auto-hospedada (`@fontsource-variable/figtree`, como no Junto$).
- Tema índigo:
  - `--o1 #2b2f7a` (índigo forte, fundos escuros e títulos)
  - `--o2 #4e55c2` (índigo médio, destaques e ícones)
  - `--o3 #a7ace6` (lilás)
  - `--o4 #dfe1f6` (lilás claro, pills)
  - `--fundo #f6f6fc` (fundo claro)
  - `--texto #2e3a59`, `--sec #6b7287`, `--div #e6e7f5`
  - Fundo do Sobre: `#ecedfa`
- Pills arredondadas lilás (`--o4` com texto `--o1`) são o elemento de "tag" do site inteiro.
- Ondas em camadas (4 tons: `o1 → o2 → o3 → o4/fundo`) fazem as transições entre seções escuras e claras.

### 7.2 Hero

- Fundo índigo, conteúdo centralizado. Menu centralizado no topo (Experiência, Stack, Sobre, Contato) e seletor de idioma PT / EN / ES à direita. **Sem nome no menu.**
- Linha pequena: "Desenvolvedor full stack" (sem cidade). Nome "Lucas Viscaino" grande. Frase: "Tecnologia é o meio, não o fim. Desenvolvo soluções pensadas para resolver dores reais de negócio." Botões: "Ver experiência" (branco) e "Contato" (contorno).
- Ondas em 4 camadas no rodapé do hero: derivam devagar na horizontal, sobem na abertura da página e afundam em velocidades diferentes no scroll; o conteúdo do hero sobe e esmaece no scroll.
- Interações: botão principal sobe com sombra e brilho; botão de contorno se preenche de branco da esquerda pra direita; clique afunda. Itens do menu ganham um sublinhado ondulado que se desenha e ondula no hover. Links do menu e botões rolam suave até a seção.
- Troca de idioma: a "gota" branca do seletor estica até o idioma novo e encolhe nele; os textos se desfazem com blur e voltam no idioma novo. **No site real a troca é por rota (ver 7.10); o efeito acontece na transição.**

### 7.3 Experiência

- Fundo claro, continuando direto das ondas do hero.
- Título + subtítulo com tempo total de experiência **calculado automaticamente** (a partir de 2022-01, contando como o LinkedIn: mês inicial e final entram na conta).
- **Fio ondulado** na lateral esquerda ligando as empresas, desenhado conforme o scroll, com um ponto de luz na ponta; cada empresa tem uma "estação" que acende com um anel quando o fio chega.
- **Ano grande** fixo na lateral direita (lilás bem claro), que rola de 2026 (AmbuHelp) pra 2022 (Ousion). Só no desktop.
- **AmbuHelp** (mar. 2026 até hoje, duração automática): Software Engineer, full stack; descrição do marketplace; 5 frentes com ícones (Web da central, App Android do motorista, Backend serverless, Observabilidade, Agentes de IA com texto genérico); pills de tecnologia.
- **Ousion** (jan. 2022 a fev. 2026, duração automática): descrição da fábrica de software; barra proporcional ao tempo em cada cargo; lista de passagens de cargo (Sênior, Pleno, Júnior, cada um com período, duração automática e uma frase); destaque "20+ projetos na fábrica" com contador de 0 a 20 e pills de área (Front-end, Back-end, Mobile, Arquitetura, Liderança de time); "Alguns dos projetos" como lista de linhas finas (Safra Cartões, UNO ERP, Sinky, BMP, ALESP, YehTime). YehTime tem barrinha índigo e selo "iniciativa própria", mas continua dentro da lista. Sem pills de stack nos projetos.
- Textos entram subindo em sequência quando aparecem na tela.

### 7.4 Faixa "Além do código"

- Faixa índigo com ondas em camadas entrando e saindo. Duas linhas de soft skills em letra grande passando em sentidos opostos (uma sólida branca, outra só contorno lilás), pausam no hover.
- Soft skills: Visão de produto, Resolução de problemas, Liderança de time, Comunicação, Iniciativa, Trabalho em equipe, Code review, Experiência do desenvolvedor, Mentoria, Autonomia.
- O letreiro é `aria-hidden`; existe uma lista escondida acessível com os mesmos itens.

### 7.5 Stack

- Mosaico de logos em índigo (7 colunas × 4 linhas no desktop, 4 colunas no celular), 28 tecnologias sem repetição, nome embaixo de cada logo. Hover: sobe, fundo branco, escurece.
- Filtro por área com pills e contagem (Todas, Front-end, Mobile, Back-end, Dados, Cloud e observabilidade, IA). Filtrar destaca os itens da área e apaga o resto.
- Entrada em onda diagonal quando a grade aparece.
- Frase embaixo, com um quadrado "+" pontilhado que balança: "Não achou a tecnologia que você usa? Me dá uma semana. Sair da zona de conforto é a parte que eu mais gosto."
- Logos: Simple Icons (mesmos slugs do protótipo), Java pela xícara do Devicon, OpenClaw com ícone próprio. **No site real os SVGs ficam no projeto** (não carregar de CDN).

### 7.6 Sobre

- Fundo lilás `#ecedfa` com ondas suaves separando da Stack e da Formação.
- Texto em 4 capítulos + fecho. O capítulo mais perto do centro da tela fica forte e os outros apagados. À direita (desktop) ou presa no topo (celular), uma pilha de 3 fotos em que o capítulo atual traz a foto dele pra frente, com etiqueta.
  - Fora do código (retrato): idade **calculada automaticamente** de 09/10/2001, Sorocaba, ar livre, filme de suspense.
  - De onde eu venho (retrato): pai como exemplo, mulheres da família. **Texto favorito do Lucas, é o tom de referência.**
  - Ao meu lado (foto do casamento, etiqueta "Com minha esposa"): esposa.
  - No tatame (foto da graduação, etiqueta "Muay Thai"): Muay Thai com o Mestre Reinaldo.
  - Fecho: "Família, respeito, fé em Deus e humildade. É isso que eu levo comigo."

### 7.7 Formação

- Foto do campus da Uniso à esquerda, com revelação de baixo pra cima e zoom no scroll; logo da Uniso num selo circular branco no canto.
- À direita: Análise e Desenvolvimento de Sistemas, Universidade de Sorocaba, 2021 a 2023, uma frase, e o bloco do prêmio **Aluno Top Uniso** (arte do prêmio inclinada, brilho, "Reconhecido como um dos destaques da turma").

### 7.8 Contato e rodapé

- Ondas animadas subindo pro índigo. "Vamos conversar?" + "Me chama no LinkedIn pra gente conversar. Meus projetos pessoais ficam no GitHub."
- Duas linhas largas clicáveis: LinkedIn (`linkedin.com/in/lucas-viscaino-713a6b223`) e GitHub (`github.com/v1skaino`); no hover a linha se preenche de branco.
- Rodapé: "© {ano automático} Lucas Viscaino" e "Voltar ao topo" (scroll suave). **Sem seletor de idioma e sem nome gigante no fundo.**

### 7.9 Celular

- Menu vira botão de duas linhas que abre uma tela índigo em círculo a partir do botão, com links grandes; o botão vira X; fecha ao tocar num link.
- Experiência: fio fino na esquerda, sem ano grande, tudo em uma coluna.
- Stack: 4 colunas, filtros rolam na horizontal.
- Sobre: pilha de fotos presa no topo enquanto o texto passa.
- Nada pode vazar na horizontal em 360px de largura.

### 7.10 Idiomas

- PT é o idioma padrão; EN e ES com a página inteira traduzida.
- Os textos em português do protótipo são os aprovados. As traduções de EN e ES devem manter o tom (maduro, direto, sem frase de efeito). **O Claude escreve e o próprio Claude revisa** (o Lucas delegou a revisão): uma passada dedicada só de revisão, conferindo tom, naturalidade pra quem é nativo, termos técnicos e se nada ficou sem tradução.
- Traduções já aprovadas no hero: EN "Technology is the means, not the end. I build solutions designed to solve real business pain points." / ES "La tecnología es el medio, no el fin. Desarrollo soluciones pensadas para resolver problemas reales de negocio."

### 7.11 Movimento e acessibilidade

- Animações de scroll com CSS scroll-driven onde o navegador suporta e JavaScript leve no resto (fio, ano, capítulos, contador). Sem bibliotecas de animação.
- Com "reduzir movimento" ligado: tudo aparece parado, sem deriva das ondas, sem letreiro andando, scroll sem suavização.
- Foco de teclado visível em tudo que é clicável; filtros e seletor de idioma com `aria-pressed`; menu do celular com `aria-expanded`.
- Contraste mínimo AA pra texto (o coral do Junto$ foi descartado por isso).

## 8. Conteúdo e dados

- Experiência, cargos, clientes, soft skills e tecnologias devem ficar em **arquivos de dados** (não espalhados no HTML), pra adicionar emprego ou tecnologia sem mexer em layout.
- Fotos originais em `src/assets/images/` (hoje): `eu.heic` (precisa converter), `casamento.JPG`, `luta.jpg`, `uniso-predio.webp`, `uniso-logo.png`, `uniso-top.jpeg`. Devem passar pela otimização de imagem do Astro (formatos modernos, tamanhos responsivos).
- Recortes das fotos: ver `object-position` no protótipo.

## 8.0 Lançamento, idioma automático, favicon e README (decididos pelo Lucas)

- **Lançamento único:** o site só vai pro ar com PT, EN e ES completos e revisados, numa entrega só. Nada de publicar PT primeiro. A publicação em si continua dependendo da autorização do Lucas.
- **Idioma automático:** na primeira visita à raiz, um script pequeno lê o idioma do navegador e redireciona pra `/en/` ou `/es/` quando for o caso (PT continua padrão). A escolha manual no seletor é guardada e sempre vence a detecção. As três versões levam `hreflang` e `x-default` pra o Google entender que é o mesmo site.
- **Favicon:** opção **"V em onda"**: quadrado índigo `#2b2f7a` com cantos arredondados, um "V" branco desenhado com o traço ondulado do fio da Experiência e uma bolinha lilás `#a7ace6` na ponta direita. Arquivo de referência: `docs/prototipo/favicon.svg`. Gerar SVG, PNGs (16, 32, 180 e 512) e o `apple-touch-icon` (no ícone do celular o fundo vai sem cantos arredondados, o sistema arredonda).
- **README:** reescrito com:
  - link pro site oficial: https://viscaino.dev;
  - print do site final, no mínimo do hero (desktop, e se couber também do celular), tirado do site já construído;
  - **manual de marca** completo: cores com hex e uso, tipografia (Figtree, pesos, escala), ondas (camadas, cores, como usar), pills, ícones e logos, favicon, movimento (o que anima e quando, "reduzir movimento"), tom de voz dos textos (maduro, direto, sem frase de efeito, exemplo: o texto "De onde eu venho"), e o que não fazer (cards, fundo preto com neon, desenhos, destaque de empresa no hero);
  - como rodar, gerar o build e publicar (com o aviso de que publicar depende de autorização).

## 8.0.1 Metadados e currículo (pedidos do Lucas)

- **`<head>` completo em cada idioma:** `title` e `description` próprios; `canonical`; `hreflang` pras três versões + `x-default`; Open Graph (`og:title`, `og:description`, `og:image` 1200×630, `og:url`, `og:locale` + alternativos, `og:type=profile`); Twitter card `summary_large_image`; `theme-color` índigo; favicon em todos os tamanhos e `site.webmanifest`; `sitemap.xml` (via integração do Astro) e `robots.txt`.
- **Dados estruturados JSON-LD** (`Person` + `WebSite`): nome, cargo, empregador atual, formação (`alumniOf`), cidade, `sameAs` com LinkedIn e GitHub, `knowsAbout` com as tecnologias principais, `knowsLanguage`. Serve pra buscador e pra IA que lê a página.
- **Currículo pra download** no final da página (item "Currículo" junto do LinkedIn e do GitHub), no idioma da página:
  - PDF com **texto real** (selecionável), uma coluna, títulos padrão (Resumo, Experiência, Formação, Competências, Idiomas), sem tabelas, sem texto em imagem, sem ícones no lugar de palavras, fonte embutida. Pensado pra ATS e pra leitura por IA.
  - Visual discreto da marca: nome em índigo, Figtree, linhas finas. Uma página só.
  - Gerado no build a partir dos **mesmos arquivos de dados** do site (experiência, cargos, projetos, stack), então nunca fica desatualizado.
  - Junto, uma versão em texto puro/Markdown (`/cv.md` por idioma) e um link `<link rel="alternate">` apontando pra ela, pra IAs.
  - Contato no currículo (decisão do Lucas, ciente de que fica público no download): Sorocaba, SP, Brasil; custodio.viscaino@gmail.com; +55 15 98180-4807; LinkedIn; GitHub; viscaino.dev.
  - Idiomas: Português nativo, Inglês intermediário (não fala espanhol; o currículo em ES traduz os textos mas mantém essa seção verdadeira).
  - Protótipo do currículo em PT: `docs/prototipo/curriculo.html`. **Página única A4** (decisão do Lucas), nome e cargo pequenos, sem linha divisória no cabeçalho. As versões EN e ES também precisam caber em uma página.

## 8.1 Decisões tomadas pelo Claude (revisar)

- **Traduções:** o Claude escreve EN e ES completos no mesmo tom do PT e faz a revisão (decisão do Lucas).
- **Efeito da troca de idioma no site real:** View Transitions nativas entre as rotas (zero JS extra). Onde o navegador não suporta (Firefox), a troca é seca. O link do seletor leva pra mesma seção na outra língua (mantém a âncora atual), então a pessoa continua onde estava.
- **Prévia de compartilhamento:** título, descrição e imagem Open Graph por idioma, com a imagem feita a partir do visual do hero (índigo, ondas, nome e "Desenvolvedor full stack"). Textos da descrição seguem o mesmo processo das traduções.
- **Medição de visitas:** nenhuma por enquanto (sem script de terceiros).
- **Datas calculadas** (idade, durações, ano do rodapé): calculadas no build e atualizadas no navegador ao abrir.

## 9. O que fica pra quem for construir

- Estrutura de pastas e componentes do Astro.
- Tailwind v4 e como mapear os tokens acima.
- Estratégia exata de rotas de idioma (ex.: `/`, `/en/`, `/es/`), desde que PT seja o padrão e as rotas sejam estáticas.
- Detalhes de implementação das animações, desde que o resultado bata com o protótipo.
- Como o build chega no `gh-pages` (GitHub Actions ou build local + push), **desde que nada seja executado sem autorização**.
- Meta de performance sugerida: Lighthouse 95+ em Performance e Acessibilidade no celular.
