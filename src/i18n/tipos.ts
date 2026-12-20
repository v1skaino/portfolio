import type {
  AreaFabricaId,
  CargoId,
  FrenteId,
  ProjetoCVId,
  ProjetoId,
  TermoId,
} from '../data/carreira';
import type { SoftSkillId } from '../data/softskills';
import type { Area, GrupoCV } from '../data/stack';
import type { CapituloId, FotoId } from '../data/sobre';

export type Idioma = 'pt' | 'en' | 'es';

/**
 * Convenções dos textos:
 * - `**x**` marca negrito. Renderize com `negrito()` (escapa HTML e troca por <b>x</b>) e `set:html`.
 * - `{nome}` é um marcador preenchido com `preencher(texto, { nome: valor })`.
 *   Quando o valor é HTML (ex.: um <span data-nasc>), aplique `negrito()` ANTES e `preencher()` DEPOIS.
 * - Nomes próprios (empresas, projetos, tecnologias, Lucas Viscaino) vêm de src/data/*, não daqui.
 */
export interface Dicionario {
  /** <head>, Open Graph, JSON-LD e webmanifest. */
  meta: {
    /** <title> da página principal. */
    titulo: string;
    /** <meta name="description">. */
    descricao: string;
    /** og:title e twitter:title. */
    ogTitulo: string;
    /** og:description e twitter:description. */
    ogDescricao: string;
    /** og:image:alt e twitter:image:alt. */
    ogImagemAlt: string;
    /** og:site_name. */
    siteNome: string;
    /** JSON-LD Person.jobTitle. */
    cargo: string;
    /** JSON-LD Person.description. */
    resumo: string;
    /** Título do <link rel="alternate" type="text/markdown"> (currículo em Markdown). */
    curriculoMarkdown: string;
  };
  /** Menu do topo (textos dos links). */
  nav: {
    experiencia: string;
    stack: string;
    sobre: string;
    contato: string;
  };
  hero: {
    /** Linha pequena acima do nome. */
    subtitulo: string;
    frase: string;
    /** Botão branco, leva pra #experiencia. */
    botaoExperiencia: string;
    /** Botão de contorno, leva pra #contato. */
    botaoContato: string;
  };
  experiencia: {
    titulo: string;
    /** `{total}` = tempo total de carreira (com a primeira letra maiúscula), dentro do <span data-total>. */
    subtitulo: string;
    /** `{inicio}` e `{fim}` = formatarMes(). Ex.: "jan. 2022 a fev. 2026". */
    periodo: string;
    /** Emprego atual. Ex.: "mar. 2026 até hoje". */
    periodoAtual: string;
    empresas: {
      ambuhelp: { cargo: string; sobre: string };
      ousion: { sobre: string };
    };
    frentes: Record<FrenteId, { titulo: string; texto: string }>;
    /** Pills de tecnologia traduzíveis (ver `Tecnologia` em src/data/carreira.ts). */
    termos: Record<TermoId, string>;
    /** Passagens de cargo na Ousion. */
    cargos: Record<CargoId, { titulo: string; texto: string }>;
    fabrica: {
      /** Texto pequeno embaixo do "20+". */
      rotulo: string;
      areas: Record<AreaFabricaId, string>;
    };
    projetosTitulo: string;
    projetos: Record<ProjetoId, { setor: string; texto: string }>;
    /** Selo do projeto com `destaque` (YehTime). */
    seloDestaque: string;
  };
  faixa: {
    /** Linha pequena acima do letreiro. */
    chamada: string;
    /** Nomes das soft skills (letreiro e lista acessível). */
    softskills: Record<SoftSkillId, string>;
  };
  stack: {
    titulo: string;
    subtitulo: string;
    /** Botão de filtro "Todas". */
    todas: string;
    /** Rótulos dos filtros por área. */
    areas: Record<Area, string>;
    /** Frase do "+" pontilhado; usa `**…**` no começo. */
    proxima: string;
  };
  sobre: {
    titulo: string;
    /** `texto` usa `**…**`. No capítulo `fora`, `{idade}` vira o <span data-nasc> com a idade. */
    capitulos: Record<CapituloId, { tema: string; texto: string }>;
    fecho: {
      /** Parte forte do fecho. */
      forte: string;
      /** Parte em cinza, dentro do <span>. */
      suave: string;
    };
    /** Etiquetas (figcaption) da pilha de fotos. */
    fotos: Record<FotoId, string>;
  };
  formacao: {
    titulo: string;
    curso: string;
    /** `{inicio}` e `{fim}` = anos. Ex.: "2021 a 2023". */
    periodo: string;
    texto: string;
    premio: {
      titulo: string;
      texto: string;
    };
    alt: {
      campus: string;
      logo: string;
      premio: string;
    };
  };
  contato: {
    titulo: string;
    texto: string;
    links: {
      linkedin: { titulo: string; detalhe: string };
      github: { titulo: string; detalhe: string };
      curriculo: { titulo: string; detalhe: string };
    };
    rodape: {
      /** `{ano}` = ano atual, dentro do <span data-ano-atual>. */
      direitos: string;
      voltarTopo: string;
    };
  };
  /** Currículo (HTML base do PDF e Markdown). */
  cv: {
    /** <title> da página do currículo. */
    tituloPagina: string;
    /** Cargo embaixo do nome. */
    titulo: string;
    cidade: string;
    secoes: {
      resumo: string;
      experiencia: string;
      formacao: string;
      competencias: string;
      idiomas: string;
    };
    /** `{anos}` = anos completos de carreira. */
    resumo: string;
    /** `{inicio}` e `{fim}`. */
    periodo: string;
    /** `{inicio}`. Ex.: "mar. 2026 a atual". */
    periodoAtual: string;
    ambuhelp: {
      cargo: string;
      local: string;
      descricao: string;
      itens: string[];
    };
    ousion: {
      /** Ex.: "Ousion, fábrica de software". `{nome}` = nome da empresa. */
      rotulo: string;
      local: string;
      /** Itens do cargo Sênior (cabeçalho da vaga). */
      itensSenior: string[];
      /** Linha de cada cargo anterior (o título vem de `experiencia.cargos[id].titulo`). */
      cargosAnteriores: Record<Exclude<CargoId, 'senior'>, string>;
      /** `{total}` = totalProjetos. */
      projetosTitulo: string;
      projetos: Record<ProjetoCVId, { rotulo: string; texto: string }>;
    };
    formacao: {
      curso: string;
      /** `{instituicao}` e `{sigla}`. */
      instituicao: string;
      itens: string[];
    };
    competencias: {
      grupos: Record<GrupoCV, string>;
    };
    /** Termos traduzíveis nas competências (em minúsculas, como no CV). */
    termos: Record<TermoId, string>;
    /** Soft skills em minúsculas, como no CV. */
    softskills: Record<SoftSkillId, string>;
    /** Idiomas do Lucas (sem espanhol, em todas as versões). */
    idiomas: { idioma: string; nivel: string }[];
  };
  /** Textos só pra leitor de tela / atributos. */
  a11y: {
    abrirMenu: string;
    fecharMenu: string;
    /** aria-label do <nav>. */
    menuPrincipal: string;
    /** aria-label do grupo do seletor PT/EN/ES. */
    idioma: string;
    /** aria-label de cada link do seletor, no idioma da página. Começa pela sigla visível (PT/EN/ES). */
    verEm: Record<Idioma, string>;
    /** aria-label do grupo de filtros da Stack. */
    filtrarArea: string;
    /** Texto escondido depois da contagem de cada filtro. Ex.: "28 tecnologias". `{n}`. */
    contagem: string;
    /** Título acessível da lista escondida de soft skills. */
    softskills: string;
    /** Sufixo escondido de links externos. */
    novaAba: string;
    /**
     * Complemento escondido dos links do currículo, depois do texto visível ("Currículo",
     * "PDF de uma página"), pra o nome acessível conter o que se vê. `{idioma}` = `nomeIdioma`.
     */
    baixarEm: string;
    /** Nome do idioma da página, usado em `baixarEm`. */
    nomeIdioma: string;
    /** aria-label do link "Voltar ao topo". */
    voltarTopo: string;
    /** Pular direto pro conteúdo (link escondido no início). */
    pularConteudo: string;
  };
}
