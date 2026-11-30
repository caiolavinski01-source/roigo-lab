// Conteúdo das duas primeiras dobras, fora dos componentes para facilitar a edição.

export type NavItem = {
  label: string
  href: string
}

/** Ordem por prioridade de conversão (não segue a ordem das dobras). */
export const navigation: NavItem[] = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Diferenciais", href: "/#diferenciais" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Portfólio", href: "/#portfolio" },
]

export const contactCta: NavItem = { label: "Entrar em contato", href: "/#contato" }

export const hero = {
  titleLead: "Assessoria em",
  titleAccent: "Marketing",
  slogan:
    "Marketing, tecnologia e processos comerciais para empresas que querem crescer.",
  fronts: ["Tráfego Pago", "Sites e Landing Pages", "Processos Comerciais"],
} as const

export type Service = {
  id: string
  label: string
  title: string
  description: string
  badges: string[]
}

export const services: Service[] = [
  {
    id: "trafego-pago",
    label: "Tráfego Pago",
    title: "Chegue às pessoas certas.",
    description: "Campanhas estratégicas para atrair potenciais clientes.",
    badges: [
      "Mais demanda",
      "Leads qualificados",
      "Alcance estratégico",
      "Google & Meta Ads",
    ],
  },
  {
    id: "sites-e-landing-pages",
    label: "Sites e Landing Pages",
    title: "Sua marca precisa se destacar.",
    description:
      "Sites e landing pages que transformam visitas em oportunidades.",
    badges: [
      "Presença digital",
      "Mais conversões",
      "Autoridade de marca",
      "Design profissional",
    ],
  },
  {
    id: "processos-comerciais",
    label: "Processos Comerciais",
    title: "Transforme oportunidades em vendas.",
    description:
      "Processos comerciais para melhorar o atendimento e a conversão.",
    badges: [
      "Atendimento organizado",
      "Gestão de leads",
      "Follow-up",
      "Mais vendas",
    ],
  },
]

// ---------------------------------------------------------------------------
// Dobras 3 a 8
// ---------------------------------------------------------------------------

export type Project = {
  name: string
  image: string
  /** Link do projeto publicado; opcional, deixe de fora quando não houver. */
  href?: string
}

/** Portfólio real (mesma ordem e nomes da LP anterior). Imagens 1600×908. */
export const projects: Project[] = [
  { name: "Dr. Reels", image: "/images/portfolio/projeto-9.webp" },
  { name: "Copa Sul — Basquete", image: "/images/portfolio/projeto-5.webp" },
  { name: "AgenteLabs", image: "/images/portfolio/projeto-1.webp" },
  { name: "Dhyego Lemos", image: "/images/portfolio/projeto-7.webp" },
  { name: "VixHub", image: "/images/portfolio/projeto-3.webp" },
  { name: "Legado Masculino", image: "/images/portfolio/projeto-10.webp" },
  { name: "GFM Consultoria", image: "/images/portfolio/projeto-6.webp" },
  {
    name: "Projeto de monetização no YouTube",
    image: "/images/portfolio/projeto-8.webp",
  },
  { name: "Casa Charme", image: "/images/portfolio/projeto-4.webp" },
  { name: "Mega Telecom", image: "/images/portfolio/projeto-2.webp" },
]

export const processSteps = [
  {
    title: "Diagnóstico",
    text: "Entendemos o negócio, o momento da empresa e suas necessidades.",
  },
  {
    title: "Estratégia",
    text: "Definimos prioridades, canais e ações de acordo com os objetivos.",
  },
  {
    title: "Implementação",
    text: "Colocamos as estratégias em prática, conectando tecnologia e execução.",
  },
  {
    title: "Otimização",
    text: "Acompanhamos o desempenho e identificamos oportunidades de melhoria.",
  },
] as const

// Prova social: preencher apenas com depoimentos e resultados reais e
// autorizados. Com as listas vazias, a seção não aparece no site.
export type Testimonial = {
  quote: string
  name: string
  role?: string
  company?: string
}

export type CaseStudy = {
  client: string
  challenge: string
  solution: string
  results: string[]
  href?: string
}

export const testimonials: Testimonial[] = []
export const caseStudies: CaseStudy[] = []

export const differentials = {
  title: "Cada empresa tem seus desafios.",
  accent: "Nossa estratégia começa entendendo os seus.",
  support:
    "Não acreditamos em fórmulas prontas. Acreditamos em entender, planejar e construir junto.",
  items: [
    { title: "Diagnóstico real", text: "Entender os gargalos antes de propor soluções." },
    { title: "Parceria próxima", text: "Pensar e construir junto com o cliente." },
    {
      title: "Estratégia personalizada",
      text: "Nada de soluções prontas. Cada negócio exige um caminho.",
    },
    {
      title: "Visão integrada",
      text: "Marketing conectado aos processos comerciais e às vendas.",
    },
  ],
} as const

export const pillars = [
  {
    label: "Tráfego Pago",
    text: "Atrair pessoas com potencial de interesse no negócio.",
    logos: ["meta", "googleads"],
  },
  {
    label: "Sites e Landing Pages",
    text: "Transformar interesse em oportunidades por meio de experiências digitais bem construídas.",
    // espaço reservado: logos desta frente entram quando forem definidos
    logos: [],
  },
  {
    label: "Processos Comerciais",
    text: "Organizar o atendimento e melhorar o aproveitamento das oportunidades geradas.",
    logos: ["whatsapp", "automation"],
  },
] as const

export const faq = [
  {
    q: "O que é a RoiGo?",
    a: "A RoiGo é uma assessoria em marketing. Unimos estratégia, tecnologia e processos comerciais para ajudar empresas a crescer.",
  },
  {
    q: "Quais serviços a RoiGo oferece?",
    a: "Atuamos em três frentes: tráfego pago, sites e landing pages e processos comerciais.",
  },
  {
    q: "A RoiGo trabalha com anúncios no Google e Meta?",
    a: "Sim. Planejamos e gerenciamos campanhas no Google Ads e na Meta (Facebook e Instagram) para atrair potenciais clientes.",
  },
  {
    q: "Vocês desenvolvem sites e landing pages?",
    a: "Sim. Desenvolvemos sites e landing pages pensados para apresentar a marca com profissionalismo e transformar visitas em oportunidades.",
  },
  {
    q: "É possível contratar apenas um dos serviços?",
    a: "Sim. Cada frente pode ser contratada de acordo com a necessidade da empresa. Quando faz sentido, recomendamos conectá-las para que aquisição, site e atendimento trabalhem juntos.",
  },
  {
    q: "Como funciona o início de um projeto?",
    a: "Começamos com um diagnóstico do negócio e do momento da empresa. A partir dele, definimos a estratégia, as prioridades e os próximos passos.",
  },
  {
    q: "Como posso solicitar uma proposta?",
    a: "Fale com a gente pelo WhatsApp. Vamos entender o momento do seu negócio para preparar uma proposta adequada.",
  },
] as const

/** Âncoras de todas as dobras, usadas no rodapé. */
export const sectionLinks: NavItem[] = [
  { label: "Início", href: "/#inicio" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Projetos", href: "/#portfolio" },
  { label: "Como trabalhamos", href: "/#sobre" },
  { label: "Diferenciais", href: "/#diferenciais" },
  { label: "Estratégia conectada", href: "/#estrategia" },
  { label: "Dúvidas", href: "/#duvidas" },
]
