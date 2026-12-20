import type { Dicionario } from './tipos';

/**
 * Inglês (EUA). Tradução dos textos aprovados em src/i18n/pt.ts, escrita pra recrutador de
 * tecnologia: tom maduro e direto, sem frase de efeito, sem travessão. Nomes próprios não traduzem.
 */
export const en: Dicionario = {
  meta: {
    titulo: 'Lucas Viscaino | Full stack developer',
    descricao:
      'Lucas Viscaino, full stack developer. Experience in web, mobile and back-end, across a software consultancy and product companies.',
    ogTitulo: 'Lucas Viscaino | Full stack developer',
    ogDescricao: 'Experience in web, mobile and back-end, across a software consultancy and product companies.',
    ogImagemAlt: 'Lucas Viscaino, full stack developer',
    siteNome: 'Lucas Viscaino',
    cargo: 'Full stack developer',
    resumo:
      'Full stack developer with experience in web, mobile and back-end. I have worked on projects in banking, government, ERP and credit, and today I work on real-time ambulance dispatch.',
    curriculoMarkdown: 'Resume in Markdown',
  },
  nav: {
    experiencia: 'Experience',
    stack: 'Stack',
    sobre: 'About',
    contato: 'Contact',
  },
  hero: {
    subtitulo: 'Full stack developer',
    frase: 'Technology is the means, not the end. I build solutions designed to solve real business pain points.',
    botaoExperiencia: 'View experience',
    botaoContato: 'Contact',
  },
  experiencia: {
    titulo: 'Experience',
    subtitulo: '{total} across a software consultancy and product companies.',
    periodo: '{inicio} to {fim}',
    periodoAtual: '{inicio} to present',
    empresas: {
      ambuhelp: {
        cargo: 'Software Engineer, full stack',
        sobre:
          'Medical transportation marketplace. Hospitals and health insurers request the transfer, dispatch centers assign it and ambulance companies carry it out.',
      },
      ousion: {
        sobre:
          'Software consultancy based in Sorocaba, where I worked on projects across several industries: banking, government, ERP and credit.',
      },
    },
    frentes: {
      web: {
        titulo: 'Dispatch center web app',
        texto: 'Real-time incidents and missions, scheduling and team chat.',
      },
      android: {
        titulo: 'Android app for drivers',
        texto: 'Missions, live status, location tracking and notifications.',
      },
      backend: {
        titulo: 'Serverless back-end',
        texto: 'Quoting, payments, vendors and notifications.',
      },
      observabilidade: {
        titulo: 'Observability',
        texto: 'Metrics, dashboards, logs and traces in Datadog.',
      },
      ia: {
        titulo: 'AI agents',
        texto: "AI agents and the harness behind them, integrated into the product and the team's daily work.",
      },
    },
    termos: {
      agentesIa: 'AI agents',
    },
    cargos: {
      senior: {
        titulo: 'Senior Developer',
        texto: 'Front-end architect and tech lead, focused on developer experience.',
      },
      pleno: {
        titulo: 'Mid-level Developer',
        texto: 'Coding standards, code review and helping lead the team.',
      },
      junior: {
        titulo: 'Junior Developer',
        texto: 'Built web applications with React and TypeScript, applying best practices on client projects.',
      },
    },
    fabrica: {
      rotulo: 'projects at the consultancy',
      areas: {
        front: 'Front-end',
        back: 'Back-end',
        mobile: 'Mobile',
        arquitetura: 'Architecture',
        lideranca: 'Team leadership',
      },
    },
    projetosTitulo: 'Selected projects',
    projetos: {
      safra: {
        setor: 'banking, through Orbitall',
        texto: 'Mobile developer on the Safra Cartões internet banking app, built with React Native.',
      },
      uno: {
        setor: 'ERP',
        texto:
          'As front-end architect, I led the migration of a legacy ERP to Vue 3 and defined the architecture standards the team went on to follow.',
      },
      sinky: {
        setor: 'credit',
        texto:
          'Full stack developer on a credit and risk analysis platform for businesses and individuals, with AI supporting the assessment.',
      },
      bmp: {
        setor: 'banking',
        texto: "Front-end developer on BMP's internet banking, on the collections team.",
      },
      alesp: {
        setor: 'government, through Atlantic Solutions',
        texto:
          'Front-end developer on a system for the São Paulo State Legislative Assembly, built with jQuery and vanilla JavaScript.',
      },
      yehtime: {
        setor: 'internal tool',
        texto:
          'The company was paying for Toggl to track hours. I built our own tool from scratch, presented it to the team, and it replaced Toggl across the entire company.',
      },
    },
    seloDestaque: 'self-initiated',
  },
  faixa: {
    chamada: 'Beyond code',
    softskills: {
      visaoProduto: 'Product mindset',
      resolucaoProblemas: 'Problem solving',
      liderancaTime: 'Team leadership',
      comunicacao: 'Communication',
      iniciativa: 'Initiative',
      trabalhoEquipe: 'Teamwork',
      codeReview: 'Code review',
      devex: 'Developer experience',
      mentoria: 'Mentoring',
      autonomia: 'Autonomy',
    },
  },
  stack: {
    titulo: 'Stack',
    subtitulo: "Technologies I've worked with.",
    todas: 'All',
    areas: {
      front: 'Front-end',
      mobile: 'Mobile',
      back: 'Back-end',
      dados: 'Data',
      cloud: 'Cloud and observability',
      ia: 'AI',
    },
    proxima:
      "**Don't see the technology you use?** Give me a week. Stepping out of my comfort zone is the part I enjoy the most.",
  },
  sobre: {
    titulo: 'About',
    capitulos: {
      fora: {
        tema: 'Outside of code',
        texto:
          "I'm **{idade} years old** and from Sorocaba. Outside of work, I like being outdoors: camping, hiking, swimming and playing soccer are how I unwind. And I never pass up **a good thriller**, the kind that keeps you hooked until the very end.",
      },
      origem: {
        tema: 'Where I come from',
        texto:
          'Much of who I am comes from home. **My father is my role model**, a man who was never afraid of hard work. And **the women in my family** taught me to be respectful and to strive to be a better man every day.',
      },
      lado: {
        tema: 'By my side',
        texto:
          "By my side is **my wife**. She is the one I share plans, achievements and hard days with, and much of what I'm building today has her support and care behind it.",
      },
      tatame: {
        tema: 'On the mat',
        texto:
          '**Muay Thai** came into my life and became a passion. From **Mestre Reinaldo**, my instructor, I learned that discipline is built day by day and that respect comes before any strike. I carry that into my work and my life.',
      },
    },
    fecho: {
      forte: 'Family, respect, faith in God and humility.',
      suave: 'That is what I carry with me.',
    },
    fotos: {
      eu: 'Me',
      familia: 'With my wife',
      luta: 'Muay Thai',
    },
  },
  formacao: {
    titulo: 'Education',
    curso: 'Systems Analysis and Development',
    periodo: '{inicio} to {fim}',
    texto:
      'College is where my curiosity met a solid technical foundation, and I left with my degree and an award I am proud of.',
    premio: {
      titulo: 'Aluno Top Uniso',
      texto: 'Recognized as one of the top students in my class',
    },
    alt: {
      campus: 'Universidade de Sorocaba campus',
      logo: 'Uniso logo',
      premio: 'Aluno Top Uniso award artwork',
    },
  },
  contato: {
    titulo: "Let's talk",
    texto: "Reach out on LinkedIn and let's talk. My personal projects are on GitHub.",
    links: {
      linkedin: { titulo: 'LinkedIn', detalhe: 'Lucas Viscaino' },
      github: { titulo: 'GitHub', detalhe: 'v1skaino' },
      curriculo: { titulo: 'Resume', detalhe: 'One-page PDF' },
    },
    rodape: {
      direitos: '© {ano} Lucas Viscaino',
      voltarTopo: 'Back to top',
    },
  },
  cv: {
    tituloPagina: 'Lucas Viscaino - Resume',
    titulo: 'Full Stack Developer',
    cidade: 'Sorocaba, SP, Brazil',
    secoes: {
      resumo: 'Summary',
      experiencia: 'Experience',
      formacao: 'Education',
      competencias: 'Skills',
      idiomas: 'Languages',
    },
    resumo:
      'Full stack developer with {anos} years of experience in web, mobile and back-end. I currently work on real-time ambulance dispatch and have worked on projects in banking, government, ERP and credit. I have served as front-end architect and tech lead, always focused on understanding the product and solving real business problems.',
    periodo: '{inicio} - {fim}',
    periodoAtual: '{inicio} - Present',
    ambuhelp: {
      cargo: 'Software Engineer, Full Stack',
      local: 'Remote',
      descricao: 'Medical transportation marketplace connecting hospitals and health insurers with ambulance companies.',
      itens: [
        'Build the web platform for dispatch centers (React, TypeScript, Vite), with real-time tracking of incidents and missions, scheduling and team chat.',
        'Build the native Android app for drivers (Kotlin), with mission management, live status, location tracking and notifications.',
        'Develop the domain-driven serverless back-end (Deno, PostgreSQL) for quoting, payments, vendor integrations and notifications.',
        'Own observability with Datadog (metrics, dashboards, logs and traces) and investigate production incidents.',
        "Build AI agents and the harness that supports them, integrated into the product and the team's workflow; contribute to architecture decisions and technical standards.",
      ],
    },
    ousion: {
      rotulo: '{nome}, software consultancy',
      local: 'Sorocaba, SP',
      itensSenior: [
        'Front-end architect and tech lead, focused on developer experience (DevEx) and continuous delivery.',
        'Built YehTime on my own initiative, an internal time-tracking tool that replaced Toggl and was adopted company-wide.',
      ],
      cargosAnteriores: {
        pleno: 'Coding standards, code review and helping lead the team.',
        junior: 'Built web applications with React and TypeScript on client projects.',
      },
      projetosTitulo: 'Key projects (over {total} at the consultancy)',
      projetos: {
        safra: { rotulo: 'Safra Cartões (via Orbitall)', texto: 'internet banking app in React Native.' },
        uno: {
          rotulo: 'UNO ERP',
          texto: 'front-end architect on the migration of a legacy ERP to Vue 3, defining the architecture standards.',
        },
        sinky: { rotulo: 'Sinky', texto: 'full stack developer on an AI-assisted credit and risk analysis platform.' },
        bmp: { rotulo: 'BMP', texto: 'front-end for the internet banking platform, on the collections team.' },
        alesp: {
          rotulo: 'ALESP (via Atlantic Solutions)',
          texto: 'front-end in jQuery and JavaScript for the São Paulo State Legislative Assembly.',
        },
      },
    },
    formacao: {
      curso: 'Undergraduate Degree in Systems Analysis and Development (Tecnólogo)',
      instituicao: '{instituicao} ({sigla})',
      itens: ['Aluno Top Uniso award, recognized as one of the top students in my class.'],
    },
    competencias: {
      grupos: {
        front: 'Front-end',
        mobile: 'Mobile',
        back: 'Back-end',
        dadosCloud: 'Data, cloud and observability',
        ia: 'AI',
        comportamentais: 'Soft skills',
      },
    },
    termos: {
      agentesIa: 'AI agents',
    },
    softskills: {
      visaoProduto: 'product mindset',
      resolucaoProblemas: 'problem solving',
      liderancaTime: 'team leadership',
      comunicacao: 'communication',
      iniciativa: 'initiative',
      trabalhoEquipe: 'teamwork',
      codeReview: 'code review',
      devex: 'developer experience',
      mentoria: 'mentoring',
      autonomia: 'autonomy',
    },
    idiomas: [
      { idioma: 'Portuguese', nivel: 'native' },
      { idioma: 'English', nivel: 'intermediate' },
    ],
  },
  a11y: {
    abrirMenu: 'Open menu',
    fecharMenu: 'Close menu',
    menuPrincipal: 'Main menu',
    idioma: 'Language',
    verEm: {
      pt: 'View in Portuguese',
      en: 'View in English',
      es: 'View in Spanish',
    },
    filtrarArea: 'Filter by area',
    contagem: '{n} technologies',
    softskills: 'Soft skills',
    novaAba: '(opens in a new tab)',
    baixarCurriculo: 'Download resume as PDF ({idioma})',
    nomeIdioma: 'English',
    voltarTopo: 'Back to top of page',
    pularConteudo: 'Skip to content',
  },
};
