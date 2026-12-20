import type { Dicionario } from './tipos';

/**
 * Português (padrão). Textos do protótipo aprovado (docs/prototipo/pagina.html e
 * docs/prototipo/curriculo.html), literalmente. Não editar o tom sem falar com o Lucas.
 */
export const pt: Dicionario = {
  meta: {
    titulo: 'Lucas Viscaino | Desenvolvedor full stack',
    descricao:
      'Lucas Viscaino, desenvolvedor full stack. Experiência em web, mobile e backend, entre fábrica de software e produto.',
    ogTitulo: 'Lucas Viscaino | Desenvolvedor full stack',
    ogDescricao: 'Experiência em web, mobile e backend, entre fábrica de software e produto.',
    ogImagemAlt: 'Lucas Viscaino, desenvolvedor full stack',
    siteNome: 'Lucas Viscaino',
    cargo: 'Desenvolvedor full stack',
    resumo:
      'Desenvolvedor full stack com experiência em web, mobile e backend. Já atuei em projetos de bancos, governo, ERP e crédito, e hoje trabalho com despacho de ambulâncias em tempo real.',
    curriculoMarkdown: 'Currículo em Markdown',
  },
  nav: {
    experiencia: 'Experiência',
    stack: 'Stack',
    sobre: 'Sobre',
    contato: 'Contato',
  },
  hero: {
    subtitulo: 'Desenvolvedor full stack',
    frase: 'Tecnologia é o meio, não o fim. Desenvolvo soluções pensadas para resolver dores reais de negócio.',
    botaoExperiencia: 'Ver experiência',
    botaoContato: 'Contato',
  },
  experiencia: {
    titulo: 'Experiência',
    subtitulo: '{total} entre fábrica de software e produto.',
    periodo: '{inicio} a {fim}',
    periodoAtual: '{inicio} até hoje',
    empresas: {
      ambuhelp: {
        cargo: 'Software Engineer, full stack',
        sobre:
          'Marketplace de transporte médico. Hospitais e operadoras pedem a remoção, as centrais despacham e as empresas de ambulância executam.',
      },
      ousion: {
        sobre:
          'Fábrica de software de Sorocaba, onde trabalhei em projetos de diversos setores: bancos, governo, ERP e crédito.',
      },
    },
    frentes: {
      web: {
        titulo: 'Web da central',
        texto: 'Ocorrências e missões em tempo real, agenda e chat da equipe.',
      },
      android: {
        titulo: 'App Android do motorista',
        texto: 'Missões, status ao vivo, localização e notificações.',
      },
      backend: {
        titulo: 'Backend serverless',
        texto: 'Cotação, pagamentos, fornecedores e notificações.',
      },
      observabilidade: {
        titulo: 'Observabilidade',
        texto: 'Métricas, dashboards, logs e traces no Datadog.',
      },
      ia: {
        titulo: 'Agentes de IA',
        texto: 'Agentes de IA e o harness por trás deles, integrados ao produto e ao dia a dia do time.',
      },
    },
    termos: {
      agentesIa: 'Agentes de IA',
    },
    cargos: {
      senior: {
        titulo: 'Desenvolvedor Sênior',
        texto: 'Arquiteto de front-end e líder técnico de time, com foco na experiência de quem desenvolve.',
      },
      pleno: {
        titulo: 'Desenvolvedor Pleno',
        texto: 'Padrões de código, code review e apoio na liderança do time.',
      },
      junior: {
        titulo: 'Desenvolvedor Júnior',
        texto: 'Desenvolvimento de aplicações web com React e TypeScript, aplicando boas práticas em projetos de clientes.',
      },
    },
    fabrica: {
      rotulo: 'projetos na fábrica',
      areas: {
        front: 'Front-end',
        back: 'Back-end',
        mobile: 'Mobile',
        arquitetura: 'Arquitetura',
        lideranca: 'Liderança de time',
      },
    },
    projetosTitulo: 'Alguns dos projetos',
    projetos: {
      safra: {
        setor: 'banco, pela Orbitall',
        texto: 'Atuei como desenvolvedor mobile no app de internet banking do Safra Cartões, feito em React Native.',
      },
      uno: {
        setor: 'ERP',
        texto:
          'Como arquiteto de front-end, conduzi a migração de um ERP legado pra Vue 3 e defini os padrões de arquitetura que o time passou a seguir.',
      },
      sinky: {
        setor: 'crédito',
        texto:
          'Desenvolvedor full stack numa plataforma de análise de crédito e de risco pra empresas e pessoas físicas, com IA ajudando na avaliação.',
      },
      bmp: {
        setor: 'banco',
        texto: 'Desenvolvedor front-end no internet banking da BMP, dentro do time de cobrança.',
      },
      alesp: {
        setor: 'governo, pela Atlantic Solutions',
        texto:
          'Desenvolvedor front-end num sistema da Assembleia Legislativa de São Paulo, com jQuery e JavaScript puro.',
      },
      yehtime: {
        setor: 'ferramenta interna',
        texto:
          'A empresa pagava o Toggl pra controlar horas. Criei uma ferramenta própria do zero, apresentei pro time e ela substituiu o Toggl na empresa inteira.',
      },
    },
    seloDestaque: 'iniciativa própria',
  },
  faixa: {
    chamada: 'Além do código',
    softskills: {
      visaoProduto: 'Visão de produto',
      resolucaoProblemas: 'Resolução de problemas',
      liderancaTime: 'Liderança de time',
      comunicacao: 'Comunicação',
      iniciativa: 'Iniciativa',
      trabalhoEquipe: 'Trabalho em equipe',
      codeReview: 'Code review',
      devex: 'Experiência do desenvolvedor',
      mentoria: 'Mentoria',
      autonomia: 'Autonomia',
    },
  },
  stack: {
    titulo: 'Stack',
    subtitulo: 'Tecnologias com que já trabalhei.',
    todas: 'Todas',
    areas: {
      front: 'Front-end',
      mobile: 'Mobile',
      back: 'Back-end',
      dados: 'Dados',
      cloud: 'Cloud e observabilidade',
      ia: 'IA',
    },
    proxima:
      '**Não achou a tecnologia que você usa?** Me dá uma semana. Sair da zona de conforto é a parte que eu mais gosto.',
  },
  sobre: {
    titulo: 'Sobre',
    capitulos: {
      fora: {
        tema: 'Fora do código',
        texto:
          'Tenho **{idade} anos** e sou de Sorocaba. Fora do trabalho, gosto de estar ao ar livre: acampar, fazer trilha, nadar e jogar futebol são o meu jeito de desacelerar. E não dispenso **um bom filme de suspense**, daqueles que prendem até o final.',
      },
      origem: {
        tema: 'De onde eu venho',
        texto:
          'Muito do que eu sou vem de casa. **Meu pai é meu exemplo de vida**, um homem que nunca teve medo de trabalho. E **as mulheres da minha família** me ensinaram a ser respeitoso e a buscar ser um homem melhor todos os dias.',
      },
      lado: {
        tema: 'Ao meu lado',
        texto:
          'Ao meu lado está **minha esposa**. É com ela que divido os planos, as conquistas e os dias difíceis, e muito do que eu construo hoje tem o apoio e o cuidado dela.',
      },
      tatame: {
        tema: 'No tatame',
        texto:
          'O **Muay Thai** entrou na minha vida e virou paixão. Com o **Mestre Reinaldo** aprendi que disciplina se constrói no dia a dia e que o respeito vem antes de qualquer golpe. Levo isso comigo pro trabalho e pra vida.',
      },
    },
    fecho: {
      forte: 'Família, respeito, fé em Deus e humildade.',
      suave: 'É isso que eu levo comigo.',
    },
    fotos: {
      eu: 'Eu',
      familia: 'Com minha esposa',
      luta: 'Muay Thai',
    },
  },
  formacao: {
    titulo: 'Formação',
    curso: 'Análise e Desenvolvimento de Sistemas',
    periodo: '{inicio} a {fim}',
    texto:
      'Foi na faculdade que eu juntei a curiosidade com a base técnica, e saí de lá com o diploma e um reconhecimento que me orgulha.',
    premio: {
      titulo: 'Aluno Top Uniso',
      texto: 'Reconhecido como um dos destaques da turma',
    },
    alt: {
      campus: 'Campus da Universidade de Sorocaba',
      logo: 'Logo da Uniso',
      premio: 'Arte do prêmio Aluno Top Uniso',
    },
  },
  contato: {
    titulo: 'Vamos conversar?',
    texto: 'Me chama no LinkedIn pra gente conversar. Meus projetos pessoais ficam no GitHub.',
    links: {
      linkedin: { titulo: 'LinkedIn', detalhe: 'Lucas Viscaino' },
      github: { titulo: 'GitHub', detalhe: 'v1skaino' },
      curriculo: { titulo: 'Currículo', detalhe: 'PDF de uma página' },
    },
    rodape: {
      direitos: '© {ano} Lucas Viscaino',
      voltarTopo: 'Voltar ao topo',
    },
  },
  cv: {
    tituloPagina: 'Lucas Viscaino - Currículo',
    titulo: 'Desenvolvedor Full Stack',
    cidade: 'Sorocaba, SP, Brasil',
    secoes: {
      resumo: 'Resumo',
      experiencia: 'Experiência',
      formacao: 'Formação',
      competencias: 'Competências',
      idiomas: 'Idiomas',
    },
    resumo:
      'Desenvolvedor full stack com {anos} anos de experiência em web, mobile e backend. Trabalho hoje com despacho de ambulâncias em tempo real e já atuei em projetos de bancos, governo, ERP e crédito. Fui arquiteto de front-end e líder técnico, sempre com foco em entender o produto e resolver problemas reais de negócio.',
    periodo: '{inicio} a {fim}',
    periodoAtual: '{inicio} a atual',
    ambuhelp: {
      cargo: 'Software Engineer, Full Stack',
      local: 'Remoto',
      descricao: 'Marketplace de transporte médico que conecta hospitais e operadoras a empresas de ambulância.',
      itens: [
        'Desenvolvimento da plataforma web das centrais de despacho (React, TypeScript, Vite), com acompanhamento de ocorrências e missões em tempo real, agenda e chat da equipe.',
        'Desenvolvimento do app Android nativo dos motoristas (Kotlin), com gestão de missões, status ao vivo, localização e notificações.',
        'Backend serverless orientado a domínio (Deno, PostgreSQL) para cotação, pagamentos, integração com fornecedores e notificações.',
        'Observabilidade com Datadog (métricas, dashboards, logs e traces) e investigação de incidentes em produção.',
        'Agentes de IA e o harness que os sustenta, integrados ao produto e ao fluxo do time; participação em decisões de arquitetura e padrões técnicos.',
      ],
    },
    ousion: {
      rotulo: '{nome}, fábrica de software',
      local: 'Sorocaba, SP',
      itensSenior: [
        'Arquiteto de front-end e líder técnico de time, com foco na experiência de desenvolvimento (DevEx) e entrega contínua.',
        'Criei por iniciativa própria o YehTime, ferramenta interna de controle de horas que substituiu o Toggl e foi adotada pela empresa inteira.',
      ],
      cargosAnteriores: {
        pleno: 'Padrões de código, code review e apoio na liderança do time.',
        junior: 'Desenvolvimento de aplicações web com React e TypeScript em projetos de clientes.',
      },
      projetosTitulo: 'Principais projetos (mais de {total} na fábrica)',
      projetos: {
        safra: { rotulo: 'Safra Cartões (via Orbitall)', texto: 'app de internet banking em React Native.' },
        uno: {
          rotulo: 'UNO ERP',
          texto: 'arquiteto de front-end na migração de um ERP legado para Vue 3, com definição dos padrões de arquitetura.',
        },
        sinky: { rotulo: 'Sinky', texto: 'desenvolvedor full stack em plataforma de análise de crédito e risco com IA.' },
        bmp: { rotulo: 'BMP', texto: 'front-end do internet banking, no time de cobrança.' },
        alesp: {
          rotulo: 'ALESP (via Atlantic Solutions)',
          texto: 'front-end em jQuery e JavaScript para a Assembleia Legislativa de SP.',
        },
      },
    },
    formacao: {
      curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      instituicao: '{instituicao} ({sigla})',
      itens: ['Prêmio Aluno Top Uniso, como um dos destaques da turma.'],
    },
    competencias: {
      grupos: {
        front: 'Front-end',
        mobile: 'Mobile',
        back: 'Back-end',
        dadosCloud: 'Dados, cloud e observabilidade',
        ia: 'IA',
        comportamentais: 'Comportamentais',
      },
    },
    termos: {
      agentesIa: 'agentes de IA',
    },
    softskills: {
      visaoProduto: 'visão de produto',
      resolucaoProblemas: 'resolução de problemas',
      liderancaTime: 'liderança de time',
      comunicacao: 'comunicação',
      iniciativa: 'iniciativa',
      trabalhoEquipe: 'trabalho em equipe',
      codeReview: 'code review',
      devex: 'experiência do desenvolvedor',
      mentoria: 'mentoria',
      autonomia: 'autonomia',
    },
    idiomas: [
      { idioma: 'Português', nivel: 'nativo' },
      { idioma: 'Inglês', nivel: 'intermediário' },
    ],
  },
  a11y: {
    abrirMenu: 'Abrir menu',
    fecharMenu: 'Fechar menu',
    menuPrincipal: 'Menu principal',
    idioma: 'Idioma',
    verEm: {
      pt: 'Ver em português',
      en: 'Ver em inglês',
      es: 'Ver em espanhol',
    },
    filtrarArea: 'Filtrar por área',
    contagem: '{n} tecnologias',
    softskills: 'Soft skills',
    novaAba: '(abre em nova aba)',
    baixarCurriculo: 'Baixar currículo em PDF ({idioma})',
    nomeIdioma: 'português',
    voltarTopo: 'Voltar ao topo da página',
    pularConteudo: 'Pular para o conteúdo',
  },
};
