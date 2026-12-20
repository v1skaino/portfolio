import type { Dicionario } from './tipos';

/**
 * Español (neutro latinoamericano). Traducción de pt.ts con el mismo tono: maduro, directo,
 * sin frases de efecto y sin raya (—). Nombres propios (empresas, clientes, YehTime,
 * Aluno Top Uniso, Mestre Reinaldo, Universidade de Sorocaba) no se traducen.
 */
export const es: Dicionario = {
  meta: {
    titulo: 'Lucas Viscaino | Desarrollador full stack',
    descricao:
      'Lucas Viscaino, desarrollador full stack. Experiencia en web, mobile y back-end, entre fábrica de software y producto.',
    ogTitulo: 'Lucas Viscaino | Desarrollador full stack',
    ogDescricao: 'Experiencia en web, mobile y back-end, entre fábrica de software y producto.',
    ogImagemAlt: 'Lucas Viscaino, desarrollador full stack',
    siteNome: 'Lucas Viscaino',
    cargo: 'Desarrollador full stack',
    resumo:
      'Desarrollador full stack con experiencia en web, mobile y back-end. He participado en proyectos de bancos, gobierno, ERP y crédito, y hoy trabajo en el despacho de ambulancias en tiempo real.',
    curriculoMarkdown: 'CV en Markdown',
  },
  nav: {
    experiencia: 'Experiencia',
    stack: 'Stack',
    sobre: 'Sobre mí',
    contato: 'Contacto',
  },
  hero: {
    subtitulo: 'Desarrollador full stack',
    frase:
      'La tecnología es el medio, no el fin. Desarrollo soluciones pensadas para resolver problemas reales de negocio.',
    botaoExperiencia: 'Ver experiencia',
    botaoContato: 'Contacto',
  },
  experiencia: {
    titulo: 'Experiencia',
    subtitulo: '{total} entre fábrica de software y producto.',
    periodo: '{inicio} a {fim}',
    periodoAtual: '{inicio} a la fecha',
    empresas: {
      ambuhelp: {
        cargo: 'Software Engineer, full stack',
        sobre:
          'Marketplace de transporte médico. Hospitales y aseguradoras de salud solicitan el traslado, las centrales lo despachan y las empresas de ambulancias lo realizan.',
      },
      ousion: {
        sobre:
          'Fábrica de software de Sorocaba, donde trabajé en proyectos de distintos sectores: bancos, gobierno, ERP y crédito.',
      },
    },
    frentes: {
      web: {
        titulo: 'Web de la central',
        texto: 'Incidentes y misiones en tiempo real, agenda y chat del equipo.',
      },
      android: {
        titulo: 'App Android del conductor',
        texto: 'Misiones, estado en vivo, ubicación y notificaciones.',
      },
      backend: {
        titulo: 'Back-end serverless',
        texto: 'Cotizaciones, pagos, proveedores y notificaciones.',
      },
      observabilidade: {
        titulo: 'Observabilidad',
        texto: 'Métricas, dashboards, logs y traces en Datadog.',
      },
      ia: {
        titulo: 'Agentes de IA',
        texto: 'Agentes de IA y el harness detrás de ellos, integrados al producto y al día a día del equipo.',
      },
    },
    termos: {
      agentesIa: 'Agentes de IA',
    },
    cargos: {
      senior: {
        titulo: 'Desarrollador Senior',
        texto: 'Arquitecto front-end y tech lead del equipo, con enfoque en la experiencia de desarrollo.',
      },
      pleno: {
        titulo: 'Desarrollador Semi Senior',
        texto: 'Estándares de código, code review y apoyo en el liderazgo del equipo.',
      },
      junior: {
        titulo: 'Desarrollador Junior',
        texto: 'Desarrollo de aplicaciones web con React y TypeScript, aplicando buenas prácticas en proyectos de clientes.',
      },
    },
    fabrica: {
      rotulo: 'proyectos en la fábrica',
      areas: {
        front: 'Front-end',
        back: 'Back-end',
        mobile: 'Mobile',
        arquitetura: 'Arquitectura',
        lideranca: 'Liderazgo de equipo',
      },
    },
    projetosTitulo: 'Algunos proyectos',
    projetos: {
      safra: {
        setor: 'banco, a través de Orbitall',
        texto: 'Trabajé como desarrollador mobile en la app de banca en línea de Safra Cartões, hecha en React Native.',
      },
      uno: {
        setor: 'ERP',
        texto:
          'Como arquitecto front-end, lideré la migración de un ERP legacy a Vue 3 y definí los estándares de arquitectura que el equipo adoptó.',
      },
      sinky: {
        setor: 'crédito',
        texto:
          'Desarrollador full stack en una plataforma de análisis de crédito y riesgo para empresas y personas físicas, con IA como apoyo en la evaluación.',
      },
      bmp: {
        setor: 'banco',
        texto: 'Desarrollador front-end en la banca en línea de BMP, dentro del equipo de cobranza.',
      },
      alesp: {
        setor: 'gobierno, a través de Atlantic Solutions',
        texto:
          'Desarrollador front-end en un sistema de la Asamblea Legislativa de São Paulo, con jQuery y JavaScript puro.',
      },
      yehtime: {
        setor: 'herramienta interna',
        texto:
          'La empresa pagaba por Toggl para registrar horas. Creé una herramienta propia desde cero, se la presenté al equipo y reemplazó a Toggl en toda la empresa.',
      },
    },
    seloDestaque: 'iniciativa propia',
  },
  faixa: {
    chamada: 'Más allá del código',
    softskills: {
      visaoProduto: 'Visión de producto',
      resolucaoProblemas: 'Resolución de problemas',
      liderancaTime: 'Liderazgo de equipo',
      comunicacao: 'Comunicación',
      iniciativa: 'Iniciativa',
      trabalhoEquipe: 'Trabajo en equipo',
      codeReview: 'Code review',
      devex: 'Experiencia del desarrollador',
      mentoria: 'Mentoría',
      autonomia: 'Autonomía',
    },
  },
  stack: {
    titulo: 'Stack',
    subtitulo: 'Tecnologías con las que he trabajado.',
    todas: 'Todas',
    areas: {
      front: 'Front-end',
      mobile: 'Mobile',
      back: 'Back-end',
      dados: 'Datos',
      cloud: 'Cloud y observabilidad',
      ia: 'IA',
    },
    proxima:
      '**¿No encontraste la tecnología que usas?** Dame una semana. Salir de la zona de confort es la parte que más disfruto.',
  },
  sobre: {
    titulo: 'Sobre mí',
    capitulos: {
      fora: {
        tema: 'Fuera del código',
        texto:
          'Tengo **{idade} años** y soy de Sorocaba. Fuera del trabajo, me gusta estar al aire libre: acampar, hacer senderismo, nadar y jugar fútbol son mi forma de desconectarme. Y no me pierdo **una buena película de suspenso**, de esas que atrapan hasta el final.',
      },
      origem: {
        tema: 'De dónde vengo',
        texto:
          'Mucho de lo que soy viene de casa. **Mi padre es mi ejemplo de vida**, un hombre que nunca le tuvo miedo al trabajo. Y **las mujeres de mi familia** me enseñaron a ser respetuoso y a buscar ser un hombre mejor cada día.',
      },
      lado: {
        tema: 'A mi lado',
        texto:
          'A mi lado está **mi esposa**. Con ella comparto los planes, los logros y los días difíciles, y mucho de lo que construyo hoy tiene su apoyo y su cuidado.',
      },
      tatame: {
        tema: 'En el tatami',
        texto:
          'El **Muay Thai** llegó a mi vida y se convirtió en una pasión. Con **Mestre Reinaldo** aprendí que la disciplina se construye día a día y que el respeto viene antes que cualquier golpe. Eso me lo llevo al trabajo y a la vida.',
      },
    },
    fecho: {
      forte: 'Familia, respeto, fe en Dios y humildad.',
      suave: 'Eso es lo que llevo conmigo.',
    },
    fotos: {
      eu: 'Yo',
      familia: 'Con mi esposa',
      luta: 'Muay Thai',
    },
  },
  formacao: {
    titulo: 'Formación',
    curso: 'Análisis y Desarrollo de Sistemas',
    periodo: '{inicio} a {fim}',
    texto:
      'En la universidad uní la curiosidad con la base técnica, y salí con el título y un reconocimiento que me enorgullece.',
    premio: {
      titulo: 'Aluno Top Uniso',
      texto: 'Reconocido como uno de los alumnos destacados de su generación',
    },
    alt: {
      campus: 'Campus de la Universidade de Sorocaba',
      logo: 'Logo de Uniso',
      premio: 'Arte del premio Aluno Top Uniso',
    },
  },
  contato: {
    titulo: '¿Conversamos?',
    texto: 'Escríbeme por LinkedIn y conversamos. Mis proyectos personales están en GitHub.',
    links: {
      linkedin: { titulo: 'LinkedIn', detalhe: 'Lucas Viscaino' },
      github: { titulo: 'GitHub', detalhe: 'v1skaino' },
      curriculo: { titulo: 'CV', detalhe: 'PDF de una página' },
    },
    rodape: {
      direitos: '© {ano} Lucas Viscaino',
      voltarTopo: 'Volver arriba',
    },
  },
  cv: {
    tituloPagina: 'Lucas Viscaino - CV',
    titulo: 'Desarrollador Full Stack',
    cidade: 'Sorocaba, SP, Brasil',
    secoes: {
      resumo: 'Resumen',
      experiencia: 'Experiencia',
      formacao: 'Formación',
      competencias: 'Habilidades',
      idiomas: 'Idiomas',
    },
    resumo:
      'Desarrollador full stack con {anos} años de experiencia en web, mobile y back-end. Hoy trabajo en el despacho de ambulancias en tiempo real y he participado en proyectos de bancos, gobierno, ERP y crédito. Fui arquitecto front-end y tech lead, siempre con enfoque en entender el producto y resolver problemas reales de negocio.',
    periodo: '{inicio} a {fim}',
    periodoAtual: '{inicio} a la fecha',
    ambuhelp: {
      cargo: 'Software Engineer, Full Stack',
      local: 'Remoto',
      descricao: 'Marketplace de transporte médico que conecta hospitales y aseguradoras con empresas de ambulancias.',
      itens: [
        'Desarrollo de la plataforma web de las centrales de despacho (React, TypeScript, Vite), con seguimiento de incidentes y misiones en tiempo real, agenda y chat del equipo.',
        'Desarrollo de la app Android nativa de los conductores (Kotlin), con gestión de misiones, estado en vivo, ubicación y notificaciones.',
        'Back-end serverless orientado al dominio (Deno, PostgreSQL) para cotizaciones, pagos, integración con proveedores y notificaciones.',
        'Observabilidad con Datadog (métricas, dashboards, logs y traces) e investigación de incidentes en producción.',
        'Agentes de IA y el harness que los sostiene, integrados al producto y al flujo del equipo; participación en decisiones de arquitectura y estándares técnicos.',
      ],
    },
    ousion: {
      rotulo: '{nome}, fábrica de software',
      local: 'Sorocaba, SP',
      itensSenior: [
        'Arquitecto front-end y tech lead del equipo, con enfoque en la experiencia de desarrollo (DevEx) y la entrega continua.',
        'Creé por iniciativa propia YehTime, herramienta interna de registro de horas que reemplazó a Toggl y fue adoptada por toda la empresa.',
      ],
      cargosAnteriores: {
        pleno: 'Estándares de código, code review y apoyo en el liderazgo del equipo.',
        junior: 'Desarrollo de aplicaciones web con React y TypeScript en proyectos de clientes.',
      },
      projetosTitulo: 'Proyectos principales (más de {total} en la fábrica)',
      projetos: {
        safra: { rotulo: 'Safra Cartões (vía Orbitall)', texto: 'app de banca en línea en React Native.' },
        uno: {
          rotulo: 'UNO ERP',
          texto: 'arquitecto front-end en la migración de un ERP legacy a Vue 3, con definición de los estándares de arquitectura.',
        },
        sinky: { rotulo: 'Sinky', texto: 'desarrollador full stack en una plataforma de análisis de crédito y riesgo con IA.' },
        bmp: { rotulo: 'BMP', texto: 'front-end de la banca en línea, en el equipo de cobranza.' },
        alesp: {
          rotulo: 'ALESP (vía Atlantic Solutions)',
          texto: 'front-end en jQuery y JavaScript para la Asamblea Legislativa de São Paulo.',
        },
      },
    },
    formacao: {
      curso: 'Tecnólogo en Análisis y Desarrollo de Sistemas (carrera universitaria)',
      instituicao: '{instituicao} ({sigla})',
      itens: ['Premio Aluno Top Uniso, por estar entre los alumnos destacados de su generación.'],
    },
    competencias: {
      grupos: {
        front: 'Front-end',
        mobile: 'Mobile',
        back: 'Back-end',
        dadosCloud: 'Datos, cloud y observabilidad',
        ia: 'IA',
        comportamentais: 'Habilidades blandas',
      },
    },
    termos: {
      agentesIa: 'agentes de IA',
    },
    softskills: {
      visaoProduto: 'visión de producto',
      resolucaoProblemas: 'resolución de problemas',
      liderancaTime: 'liderazgo de equipo',
      comunicacao: 'comunicación',
      iniciativa: 'iniciativa',
      trabalhoEquipe: 'trabajo en equipo',
      codeReview: 'code review',
      devex: 'experiencia del desarrollador',
      mentoria: 'mentoría',
      autonomia: 'autonomía',
    },
    idiomas: [
      { idioma: 'Portugués', nivel: 'nativo' },
      { idioma: 'Inglés', nivel: 'intermedio' },
    ],
  },
  a11y: {
    abrirMenu: 'Abrir menú',
    fecharMenu: 'Cerrar menú',
    menuPrincipal: 'Menú principal',
    idioma: 'Idioma',
    verEm: {
      pt: 'Ver en portugués',
      en: 'Ver en inglés',
      es: 'Ver en español',
    },
    filtrarArea: 'Filtrar por área',
    contagem: '{n} tecnologías',
    softskills: 'Habilidades blandas',
    novaAba: '(se abre en una pestaña nueva)',
    baixarCurriculo: 'Descargar CV en PDF ({idioma})',
    nomeIdioma: 'español',
    voltarTopo: 'Volver al inicio de la página',
    pularConteudo: 'Saltar al contenido',
  },
};
