export interface Project {
  slug: string;
  index: string;
  title: string;
  client?: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  overview: string;
  stack: string[];
  highlights: string[];
  challenge: string;
  outcome: string;
  githubUrl?: string;
  liveUrl?: string;
  academicBadge?: string;
  videoUrl?: string;
  images?: { title: string; url: string; caption: string }[];
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  roleLong: string;
  location: string;
  available: boolean;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  tagline: string[];
  intro: string;
  aboutStatement: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface SkillCategory {
  title: string;
  items: string;
}

export const profile: Profile = {
  name: "Renan Santa Rosa Xavier",
  shortName: "Renan Xavier",
  role: "Desenvolvedor Full Stack",
  roleLong: "Full Stack · Back-end Java & Spring · Arquitetura & Dados",
  location: "Belford Roxo, Rio de Janeiro - RJ",
  available: true,
  email: "rsrx14@gmail.com",
  phone: "(21) 98569-2631",
  github: "https://github.com/Renan-Xavier",
  linkedin: "https://linkedin.com/in/renan-xavier",
  tagline: [
    "Construo sistemas",
    "full stack",
    "do banco ao pixel"
  ],
  intro: "Estudante de Análise e Desenvolvimento de Sistemas na FIAP (RM566997). Experiência prática na criação de APIs resilientes com Spring Boot, aplicações web reativas, ferramentas desktop nativas e automações inteligentes em banco de dados.",
  aboutStatement: "Desenvolvo produtos e sistemas full stack com foco em robustez técnica, arquitetura limpa e clareza: do modelo relacional e triggers no Oracle ao código de interface, passando por autenticação segura, testes e orquestração de microsserviços."
};

export const stats: Stat[] = [
  { value: 11, suffix: "", label: "projetos autorais & acadêmicos" },
  { value: 20, suffix: "+", label: "tecnologias & frameworks" },
  { value: 4, suffix: "", label: "áreas de especialização" }
];

export const skills: SkillCategory[] = [
  {
    title: "Back-end & Dados",
    items: "Java 21, Spring Boot 3, Node.js, Drizzle ORM, Better Auth, Python/FastAPI, APIs RESTful, Neon PostgreSQL, Oracle SQL, PL/SQL, Flyway, Spring Security, Webhooks HMAC."
  },
  {
    title: "Front-end & Mobile",
    items: "React 19/18, Next.js 16/15, TypeScript, JavaScript, Tailwind CSS, Kotlin 2.0, Jetpack Compose, Material 3, Vite, UI/UX Design."
  },
  {
    title: "Desktop & Automação",
    items: "Electron 35, C# Win32 Native Helper, Python 3, Playwright, BeautifulSoup, FFmpeg, Bash, Automação IoT."
  },
  {
    title: "DevOps, Testes & Cloud",
    items: "Git, GitHub Actions CI/CD, Docker, Docker Compose, Vitest, Playwright E2E, Vercel, Oracle Data Modeler, Linux."
  }
];

export const projects: Project[] = [
  {
    slug: "pulsequeue-saas",
    index: "01",
    title: "PulseQueue: Filas & Webhooks SaaS",
    client: "Projeto Autoral Full Stack (Em Produção)",
    category: "SaaS Multi-Tenant · Tempo Real (SSE) · HMAC Webhooks",
    year: "2026",
    role: "Full Stack · Next.js 16 · Neon Postgres · TypeScript",
    summary: "Plataforma SaaS B2B Multi-Tenant em produção para orquestração de filas operacionais e SLA em tempo real (SSE), autenticação RBAC com Better Auth, fila transacional Outbox e Webhooks HMAC-SHA256 idempotentes.",
    overview: "Aplicação Full Stack TypeScript completa rodando em produção na Vercel conectada ao banco PostgreSQL real (Neon Serverless via Marketplace), sem mocks no navegador. Resolve a gestão de filas e SLA crítico em operações B2B com isolamento estrito Multi-Tenant (workspaces independentes TechLog Brasil e NovaCare Saúde), controle de acesso RBAC (ADMIN vs OPERATOR) protegido por Proxy (Next.js 16) e validação no servidor, transmissão em tempo real via Server-Sent Events entre Painel CCO, Painel TV público e Totem de Check-in, além de ingestão segura de Webhooks com verificação criptográfica HMAC-SHA256 (timingSafeEqual) e chave de idempotência no banco.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Neon PostgreSQL", "Drizzle ORM", "Better Auth", "SSE Real-Time", "HMAC-SHA256", "Vitest", "Playwright E2E", "GitHub Actions CI", "Docker"],
    highlights: [
      "Persistência 100% real em produção no Neon PostgreSQL com Drizzle ORM, pool gerenciado para Vercel Fluid Compute (@vercel/functions) e ambiente containerizado via Docker Compose.",
      "Autenticação e Multi-Tenancy ponta a ponta com Better Auth, cookies HttpOnly assinados, onboarding de novos workspaces e acesso Demo em 1 clique para validar isolamento entre tenants e bloqueio RBAC (403 Forbidden).",
      "Sincronização instantânea entre abas (/dashboard CCO, /tv ao vivo e /portal totem) usando Server-Sent Events (SSE) nativo em Node.js Runtime com detecção de revisão no PostgreSQL.",
      "Engine de Webhooks HMAC-SHA256 com timingSafeEqual, proteção anti-replay (janela de 300s), fila transacional Outbox com backoff exponencial e Idempotency-Key única impedindo criação de tickets duplicados (HTTP 200 deduplicated).",
      "Qualidade verificada em 3 camadas: testes unitários em Vitest, testes E2E no navegador real com Playwright e pipeline CI em GitHub Actions subindo PostgreSQL 16 real."
    ],
    challenge: "Garantir consistência transacional na alocação concorrente de senhas com SLA, propagar atualizações em tempo real em arquitetura serverless multi-instância e blindar webhooks contra adulteração e duplicidade sem depender de mocks.",
    outcome: "SaaS Full Stack completo publicado em produção na Vercel com PostgreSQL Neon ativo, 100% dos testes unitários (Vitest) e E2E (Playwright) aprovados e CI configurado.",
    githubUrl: "https://github.com/Renan-Xavier/pulsequeue-saas",
    liveUrl: "https://pulsequeue-saas.vercel.app",
    images: [
      {
        title: "Central Operacional CCO (Tempo Real SSE, SLA & RBAC)",
        url: "/images/projects/pulsequeue-saas/01-dashboard-cco.png",
        caption: "Painel autenticado multi-tenant com KPIs ao vivo, ordenação por prioridade e SLA, chamada por guichê e stream SSE conectado."
      },
      {
        title: "Painel TV Público Ao Vivo com Alternador Multi-Tenant",
        url: "/images/projects/pulsequeue-saas/02-painel-tv-sse.png",
        caption: "Visão pública de chamados conectada via Server-Sent Events (LIVE SSE) exibindo senhas chamadas e próximos da fila sem expor dados sensíveis."
      },
      {
        title: "Laboratório de Webhooks HMAC-SHA256, Idempotência & Outbox",
        url: "/images/projects/pulsequeue-saas/03-webhooks-hmac.png",
        caption: "Teste ao vivo comprovando validação criptográfica X-Pulse-Signature e deduplicação idempotente HTTP 200 sem duplicar tickets."
      },
      {
        title: "Trilha Imutável de Auditoria & Governança RBAC",
        url: "/images/projects/pulsequeue-saas/04-auditoria-rbac.png",
        caption: "Registro auditável de atores, ações e equipe do workspace isolado (ADMIN vs OPERATOR)."
      }
    ]
  },
  {
    slug: "ecofleet-telemetria-esg",
    index: "02",
    title: "EcoFleet: Telemetria, ESG & Criptografia Pós-Quântica",
    client: "Plataforma SaaS Corporativa",
    category: "SaaS Full Stack · Auditoria de Frotas, Carbono & ML-DSA-65",
    year: "2026",
    role: "Full Stack · Spring Boot 3 · Next.js 15",
    summary: "Plataforma corporativa full stack para telemetria de frotas pesadas, detecção de fraudes de diesel, emissões GHG Protocol Brasil e certificados de auditoria ESG assinados com criptografia pós-quântica (ML-DSA-65).",
    overview: "Aplicação corporativa ponta a ponta desenvolvida para resolver uma dor crítica de transportadoras e operadores logísticos: o desvio de combustível e a exigência de governança de carbono por grandes embarcadores. O sistema audita fisicamente cada abastecimento cruzando litragem com a capacidade volumétrica do tanque (Toco 300L, Truck 600L, Carreta 1050L), calcula o rendimento real (km/l), gera alertas automáticos quando o consumo cai abaixo de 70% da meta operacional, converte o volume consumido em emissões de CO₂e oficiais do GHG Protocol Brasil (2,671 kg CO₂e/L) e emite certificados de auditoria ESG assinados com criptografia pós-quântica FIPS 204 (ML-DSA-65 via Bouncy Castle).",
    stack: ["Java 21", "Spring Boot 3", "Next.js 15", "React 19", "PostgreSQL", "Flyway", "Spring Security", "JWT", "ML-DSA-65 (PQC)", "Bouncy Castle", "TypeScript", "Tailwind CSS", "Recharts", "Docker"],
    highlights: [
      "Back-end em Spring Boot 3 com Spring Security 6, JWT stateless e tratamento global de erros RFC 7807 (ProblemDetail).",
      "Motor de auditoria física com validação de capacidade volumétrica de tanque e detecção automática de anomalias operacionais.",
      "Cálculo oficial de pegada de carbono móvel alinhado aos fatores de emissão do Programa Brasileiro GHG Protocol (2,671 kg CO₂e/L).",
      "Front-end em Next.js 15 (App Router) com paginação no servidor, ordenação dinâmica, exportação de relatórios em CSV e gráficos analíticos interativos via Recharts.",
      "Suporte a Live Demo com telemetria simulada resiliente e containerização completa via Docker Compose."
    ],
    challenge: "Garantir a integridade física dos registros de abastecimento, tratando desde inconsistências cadastrais de motoristas e frotas até o cálculo fidedigno de emissões e taxas de desvio em tempo real.",
    outcome: "Plataforma full stack de alto impacto operacional, com suíte de testes unitários no JUnit 5 (100% de cobertura das regras críticas), arquitetura limpa em camadas e interface fluida e responsiva.",
    githubUrl: "https://github.com/Renan-Xavier/ecofleet-telemetria-esg",
    images: [
      {
        title: "Dashboard de Telemetria & Carbono ESG",
        url: "/images/projects/ecofleet/01-dashboard-telemetria.png",
        caption: "Visão consolidada com KPIs em tempo real, consumo de diesel, pegada de carbono e gráficos Recharts."
      },
      {
        title: "Tabela de Auditoria & Classificação de Desvios",
        url: "/images/projects/ecofleet/02-auditoria-abastecimentos.png",
        caption: "Detecção visual de anomalias (NORMAL, ATENÇÃO, CRÍTICO), busca por placa, filtros e exportação CSV."
      },
      {
        title: "Modal de Lançamento com Validação Física de Tanque",
        url: "/images/projects/ecofleet/03-modal-novo-abastecimento.png",
        caption: "Prévia em tempo real de km/l e alerta automático caso a litragem ultrapasse a capacidade volumétrica do veículo."
      },
      {
        title: "Gestão da Frota & Metas Operacionais",
        url: "/images/projects/ecofleet/04-gestao-frota-metas.png",
        caption: "Cadastro técnico de veículos por tipo (Toco, Truck, Carreta), tanque máximo e metas de consumo."
      },
      {
        title: "Validação Automatizada com JUnit 5 no Maven",
        url: "/images/projects/ecofleet/05-validacao-testes-junit.png",
        caption: "11/11 testes unitários aprovados com 100% de sucesso validando as regras de auditoria e cálculo GHG Protocol."
      }
    ]
  },
  {
    slug: "radarbairro-citizentech",
    index: "03",
    title: "RadarBairro: CitizenTech",
    client: "Global Solution FIAP (2TDS)",
    academicBadge: "Projeto Acadêmico · Global Solution FIAP",
    category: "CitizenTech Mobile · Mapa de Calor Urbano & IA",
    year: "2026",
    role: "Mobile & Arquitetura · Spring Boot · Gemini AI",
    summary: "Mapa colaborativo de qualidade de vida e infraestrutura por bairro com validação entre vizinhos e resumo automático gerado por IA.",
    overview: "Projeto acadêmico desenvolvido para a Global Solution FIAP (Desafio CitizenTech) com foco 100% na transparência urbana e sem anúncios imobiliários. A solução une quem busca um novo lugar para morar e quem já reside no bairro: exibe um mapa de calor colorido (verde, amarelo e vermelho) por categoria (Água, Energia, Alagamento, Segurança e Calçadas), permite relatar problemas da rua em segundos, valida ocorrências com o botão Apoiar dos vizinhos e utiliza a API do Google Gemini para sintetizar centenas de reclamações em um Raio-X direto do bairro.",
    stack: ["React Native / Expo", "Java 21", "Spring Boot 3", "PostgreSQL + PostGIS", "Google Gemini API", "Google Maps API", "INMET API", "JavaScript", "HTML5 / CSS3"],
    highlights: [
      "Engenharia de UX/UI combinando 4 referências de mercado: filtros em pílulas e Bottom Sheet (QuintoAndar), alerta rápido com ícones grandes (Waze), mural comunitário com botão Apoiar (Colab) e Raio-X com barras 0–5 e resumo por IA (Airbnb).",
      "Mapa de calor interativo por polígonos de bairro nos estados de SP, RJ e MG com recálculo instantâneo de cor ao alternar camadas de infraestrutura.",
      "Validação social anti-fake news: relatos de falta d'água, apagões e alagamentos ganham peso estatístico conforme vizinhos da mesma rua clicam em Apoiar.",
      "Arquitetura integrada com Java Spring Boot, banco geoespacial PostgreSQL + PostGIS, alertas meteorológicos do INMET e síntese textual via Google Gemini API.",
      "Alinhamento direto com a Agenda 2030 da ONU: ODS 11 (Cidades Sustentáveis), ODS 10 (Redução das Desigualdades) e ODS 09 (Infraestrutura Resiliente)."
    ],
    challenge: "Dar visibilidade real aos problemas crônicos de infraestrutura de cada rua sem depender de portais imobiliários, evitando relatos falsos e transformando queixas isoladas em dados estruturados.",
    outcome: "Protótipo mobile navegável publicado na Vercel, arquitetura completa documentada e apresentação executiva com Vídeo Pitch validada para a Global Solution FIAP.",
    githubUrl: "https://github.com/Renan-Xavier/RadarBairro",
    liveUrl: "https://radarbairro-beta.vercel.app",
    videoUrl: "https://www.youtube.com/watch?v=PsAmejXaunc",
    images: [
      {
        title: "Mapa de Calor Colaborativo & Filtros Rápidos por Camada",
        url: "/images/projects/radarbairro/01-mapa-calor-filtros.png",
        caption: "Visão geral com Bottom Sheet (Vila Mariana 4.6), filtro crítico de Energia (Santo Amaro 2.2) e filtro de Água (Itaquera 2.1)."
      },
      {
        title: "Raio-X com Resumo por IA, Alerta Rápido Waze & Mural Colab",
        url: "/images/projects/radarbairro/02-raiox-ia-comunidade.png",
        caption: "Síntese gerada por IA com barras de 0 a 5, modal escuro de relato em segundos e mural comunitário com botão Apoiar."
      }
    ]
  },
  {
    slug: "smartsec-ai",
    index: "04",
    title: "SmartSec AI: CFTV Preditivo & LGPD",
    client: "Startup One FIAP (2TDS)",
    academicBadge: "Projeto Acadêmico · Startup One FIAP",
    category: "Edge AI B2B · Visão Computacional, Anti-Fadiga & LGPD",
    year: "2026",
    role: "Idealizador & Arquitetura IA · Edge Computing · UI Cyberpunk HUD",
    summary: "Plataforma B2B SaaS de Visão Computacional em borda que filtra até 95% de alarmes falsos climáticos, previne quase-acidentes em galpões, calibra detecção pelo Sinesp/MJSP e anonimiza rostos nativamente (LGPD Art. 11).",
    overview: "Startup B2B SaaS / AIaaS concebida e validada no projeto Startup One da FIAP a partir de dados oficiais (PNCP, Sinesp/MJSP, ABESE/IBM e ANPD) e pesquisa com 50 gestores de segurança corporativa. A solução acopla-se às câmeras já existentes em Shopping Centers, Condomínios Logísticos e Indústrias para substituir a observação humana passiva em escala 12×36 (que custa R$ 171.570,75/ano por posto 24h segundo o PNCP) por uma central inteligente estilo Cyberpunk HUD 4-Quad com filtragem de falsos positivos ambientais, predição de colisões (SafetyTech) e borrão facial nativo na borda (Privacy by Design).",
    stack: ["Edge AI / Computer Vision", "JavaScript ES6+", "HTML5 / CSS3 Cyberpunk HUD", "RTSP / ONVIF Architecture", "Python", "Sinesp Data Calibration", "LGPD Privacy by Design"],
    highlights: [
      "Interface de comando CFTV 4-Quad em tela cheia com estética retro-futurista Cyberpunk HUD, menus flutuantes no topo e telemetria neural em tempo real.",
      "Módulo Privacy by Design (Art. 11 da LGPD): aplica mosaico/borrão facial nativo na borda antes da gravação em disco, blindando empresas contra multas da ANPD de até 2% do faturamento (R$ 50 milhões).",
      "Motor Anti-Fadiga validado contra Alert Fatigue (ABESE/IBM): descarta 94,2% dos disparos falsos causados por chuva, vento, faróis e animais em menos de 15ms.",
      "Calibração criminal regionalizada por estado (SP, RJ, MG) segundo estatísticas do Sinesp/MJSP + Planta Tática Preditiva do galpão com antecipação de quase-acidentes em 3,2 segundos (SafetyTech).",
      "Simulador comercial B2B de ROI integrado com base na planilha oficial do PNCP (R$ 171.570,75/ano por posto 24h em escala 12×36), demonstrando payback imediato."
    ],
    challenge: "Reduzir o custo proibitivo da folha 12×36 e eliminar a fadiga cognitiva dos operadores de CFTV sem exigir a troca do parque de câmeras já instalado no cliente e garantindo proteção integral aos dados biométricos.",
    outcome: "Protótipo navegável de alta fidelidade hospedado na Vercel, validado com dados públicos oficiais (PNCP, Sinesp, ABESE e ANPD) e documentado no padrão executivo Startup One FIAP.",
    githubUrl: "https://github.com/Renan-Xavier/SmartSec-AI",
    liveUrl: "https://smartsec-ai.vercel.app",
    images: [
      {
        title: "Central CFTV 4-Quad Fullscreen & Menus Flutuantes Cyberpunk HUD",
        url: "/images/projects/smartsec-ai/01-cco-monitoramento-lgpd.png",
        caption: "4 câmeras dividindo 100% da tela com retícula óptica, silhuetas com borrão facial nativo (LGPD Art. 11) e calibração Sinesp no menu flutuante."
      },
      {
        title: "Motor Anti-Fadiga de Alarmes (Real vs. Falso Positivo Ambiental)",
        url: "/images/projects/smartsec-ai/02-filtro-antifadiga-alarmes.png",
        caption: "Triagem inteligente em borda que silencia 94,2% dos disparos falsos de chuva, vento e animais e destaca apenas ameaças reais."
      },
      {
        title: "Planta Tática Preditiva do Galpão (SafetyTech & Rastreamento Multi-Câmera)",
        url: "/images/projects/smartsec-ai/03-mapa-preditivo-safetytech.png",
        caption: "Visão tática sobre a câmera do galpão logístico com vetor de deslocamento de suspeito e predição de colisão empilhadeira × pedestre (3,2s)."
      },
      {
        title: "Simulador Comercial de ROI B2B (Escala 12×36 PNCP & Blindagem ANPD)",
        url: "/images/projects/smartsec-ai/04-simulador-roi-12x36-pncp.png",
        caption: "Calculadora interativa baseada no custo oficial do PNCP (R$ 171.570,75/ano por posto 24h) demonstrando economia líquida de R$ 611,9 mil/ano."
      }
    ]
  },
  {
    slug: "esg-spring-api",
    index: "05",
    title: "ESG Spring API",
    client: "FIAP ESG Track",
    category: "Controle de Cadeia de Suprimentos & Carbono",
    year: "2026",
    role: "Back-end · Arquitetura · Docker",
    summary: "API RESTful em Java 21 & Spring Boot 3 para rastreamento de emissões de carbono de Escopo 3 e auditoria ESG.",
    overview: "Solução corporativa robusta desenvolvida para monitorar e auditar metas de sustentabilidade na cadeia de suprimentos. Permite cadastrar fornecedores, coletar relatórios de emissões de carbono e calcular automaticamente o diagnóstico de conformidade com padrões ESG.",
    stack: ["Java 21", "Spring Boot 3", "Oracle SQL", "Flyway", "Docker", "Docker Compose", "Spring Security", "Bean Validation"],
    highlights: [
      "Arquitetura em camadas desacopladas (controller, service, repository, DTO, model, exception e security).",
      "Versionamento automático de banco de dados com migrações Flyway (V1 criação e V2 seed de dados).",
      "Segurança com Spring Security e autenticação HTTP Basic protegendo endpoints críticos.",
      "Validação robusta de payloads e tratamento global de exceções RFC 7807 (ProblemDetail).",
      "Containerização completa com Dockerfile multi-stage e Docker Compose."
    ],
    challenge: "Garantir o cálculo fidedigno e auditável de metas de carbono de fornecedores com regras de validação estritas e isolamento em containers.",
    outcome: "Uma API resiliente, totalmente testada via Maven e integrada a painéis interativos de simulação em tempo real.",
    githubUrl: "https://github.com/Renan-Xavier/ESG-Spring-API"
  },
  {
    slug: "drawer-windows-organizer",
    index: "06",
    title: "Drawer: Windows Desktop",
    client: "Projeto Autoral",
    category: "Organizador de Atalhos Estilo Discord",
    year: "2026",
    role: "Desktop · Sistemas · C# Win32",
    summary: "Organizador de área de trabalho moderno para Windows inspirado em gavetas de servidores do Discord.",
    overview: "Aplicativo desktop que transforma a desordem de ícones soltos na Área de Trabalho em gavetas azuis arredondadas inteligentes. Possui autoajuste geométrico de grade (1x1 a 4x2), detecção de bordas da tela e integração nativa profunda com a shell do Windows.",
    stack: ["Electron 35", "JavaScript", "Node.js", "C# Win32 Native", "CSS3 Moderno", "NSIS"],
    highlights: [
      "Integração nativa com Windows em C# (Win32Helper) mantendo o app ancorado ao nível da área de trabalho (mesmo com Win + D).",
      "Extração de ícones de alta resolução de binários (.exe), atalhos (.lnk) e jogos da Steam (.url).",
      "Comportamento inteligente de abertura em hover e clique com autoajuste de orientação (direita, baixo, esquerda).",
      "Interação suave com física de animação cubic-bezier e suporte a drag & drop bidirecional."
    ],
    challenge: "Integrar o processo Electron com as APIs Win32 não gerenciadas para ancoragem em camada inferior e extração precisa de ícones.",
    outcome: "Uma ferramenta de produtividade fluida e empacotada em instalador nativo (.exe NSIS) para Windows.",
    githubUrl: "https://github.com/Renan-Xavier/Drawer-Windows-Organizer"
  },
  {
    slug: "bestsign-android",
    index: "07",
    title: "BestSign: Assinador PDF",
    client: "Mobile Security",
    category: "Assinatura Eletrônica & Biometria Nativa",
    year: "2026",
    role: "Android · Kotlin · Jetpack Compose",
    summary: "Aplicativo nativo Android para posicionamento e assinatura eletrônica de contratos PDF com biometria.",
    overview: "Aplicativo nativo voltado a eliminar a burocracia e a insegurança na assinatura de documentos PDF. Oferece visualização fiel do contrato, posicionamento proporcional de campos para múltiplos signatários, desenho manual em Canvas e autenticação biométrica do aparelho.",
    stack: ["Kotlin 2.0", "Jetpack Compose", "Material 3", "Android API 24+", "SQLite", "PDFBox-Android", "BiometricPrompt"],
    highlights: [
      "Autenticação biométrica nativa via BiometricPrompt gerando carimbo cursivo autenticado.",
      "Quadro de desenho manual em Canvas com controle de espessura de traço e suavização.",
      "Manipulação de PDF com PDFBox-Android aplicando assinaturas diretamente nas coordenadas exatas.",
      "Banco de dados SQLite com arquitetura limpa (Repository Pattern e DAOs dedicados).",
      "Trilha de auditoria completa com registro de data, hora e signatários envolvidos."
    ],
    challenge: "Proporcionar uma experiência acessível e descomplicada para públicos com baixa alfabetização digital sem abrir mão de validade técnica.",
    outcome: "Fluxo intuitivo de 4 passos com suporte a múltiplos papéis (Contratante, Contratado e Testemunha).",
    githubUrl: "https://github.com/Renan-Xavier/BestSign",
    videoUrl: "https://www.youtube.com/watch?v=xK8ZsPvU6fY"
  },
  {
    slug: "trivus-bank",
    index: "08",
    title: "Trivus Bank",
    client: "Fintech Educativa FIAP",
    category: "Plataforma Bancária Acessível & Inclusiva",
    year: "2025",
    role: "Full-stack · Java · React",
    summary: "Ecossistema bancário digital focado em inclusão financeira e usabilidade para idosos.",
    overview: "Fintech inspirada em 'Três Virtudes': Segurança, Simplicidade e Transparência. Com tipografia ampliada em 50%, alto contraste e fluxos simplificados, o projeto integra landing page educativa, domínio Java orientado a objetos, persistência em Oracle JDBC e aplicação full stack com backend Spring Boot e front-end React.",
    stack: ["Java 17", "Spring Boot", "React", "Oracle JDBC", "Bootstrap 5.3", "Node.js", "SQL"],
    highlights: [
      "Landing page de acessibilidade avançada com Dark Mode e contrastes específicos para legibilidade.",
      "Modelagem orientada a objetos com herança e polimorfismo para contas, cartões e transações Pix.",
      "Camada de dados robusta com persistência em Oracle Database via driver JDBC oficial (ojdbc8).",
      "Painel administrativo e simulação de transações financeiras em tempo real."
    ],
    challenge: "Harmonizar conformidade bancária rigorosa com uma interface desprovida de termos técnicos confusos para a terceira idade.",
    outcome: "Ecossistema completo de 4 módulos cobrindo da landing page ao backend transacional integrado.",
    githubUrl: "https://github.com/Renan-Xavier/Projeto-Trivus-Bank"
  },
  {
    slug: "careinho-jornada-do-cuidado",
    index: "09",
    title: "CAREinho: Jornada do Cuidado",
    client: "Challenge FIAP",
    category: "Saúde Digital & Redução de No-Show",
    year: "2025",
    role: "Front-end · React · UX Gamificada",
    summary: "Plataforma digital para combate ao absenteísmo em consultas e tratamentos médicos.",
    overview: "Desenvolvido para o Challenge FIAP, o CAREinho inova ao tratar o problema do no-show médico através do reforço positivo e gamificação. Em vez de penalidades, a plataforma guia o paciente por uma jornada de cuidado com acompanhamento contínuo, lembretes empáticos e recompensas.",
    stack: ["React 18", "Vite", "Tailwind CSS", "Google OAuth", "Oracle Data Modeler", "Figma"],
    highlights: [
      "Interface acolhedora desenvolvida em React 18 e estilizada com Tailwind CSS.",
      "Autenticação social simplificada com Google OAuth para acesso rápido de pacientes.",
      "Modelagem lógica relacional completa (MER) no Oracle SQL Developer Data Modeler.",
      "Trilha interativa com etapas de pré-consulta, orientações e confirmação de presença."
    ],
    challenge: "Transformar um processo tradicionalmente burocrático de agendamento hospitalar em uma experiência leve e estimulante.",
    outcome: "Protótipo funcional de alta fidelidade e arquitetura relacional preparada para escala institucional.",
    githubUrl: "https://github.com/Renan-Xavier/Jornada-do-Cuidado-Challenge"
  },
  {
    slug: "automacao-esg-plsql",
    index: "10",
    title: "Automação ESG & IoT",
    client: "Eficiência Energética Corporativa",
    category: "Triggers & Banco de Dados Oracle",
    year: "2026",
    role: "Database · PL/SQL · Python",
    summary: "Automações inteligentes em Oracle PL/SQL para monitoramento de consumo energético predial.",
    overview: "Solução que transfere regras de negócio críticas diretamente para a camada de banco de dados por meio de Triggers inteligentes. Processa fluxos de medições enviadas por sensores IoT, calcula o acúmulo de kWh, atualiza status de equipamentos e gera alertas automáticos de desperdício.",
    stack: ["Oracle Database", "PL/SQL", "Triggers", "Python", "fpdf2", "Data Modeler"],
    highlights: [
      "Trigger consolidada TRG_AUTOMACAO_ESG_COMPLETA executando 4 rotinas automáticas por inserção.",
      "Detecção instantânea de desvios de consumo com abertura e fechamento automático de chamados.",
      "Acúmulo consolidado em tempo real sem a necessidade de queries de agregação custosas.",
      "Script em Python gerador de documentação técnica e relatórios executivos em PDF."
    ],
    challenge: "Processar leituras de telemetria IoT em alta frequência mantendo integridade transacional sem gargalos de concorrência.",
    outcome: "Redução drástica do overhead de aplicação, transferindo a inteligência analítica para o próprio motor Oracle.",
    githubUrl: "https://github.com/Renan-Xavier/Automacao-ESG-PLSQL"
  },
  {
    slug: "skillhub-fiap",
    index: "11",
    title: "SkillHub: Global Solution",
    client: "Global Solution FIAP",
    category: "Capacitação & Mapeamento de Talentos",
    year: "2025",
    role: "Modelagem Relacional · UI/UX",
    summary: "Plataforma de mapeamento de competências e conexão entre talentos e empresas parceiras.",
    overview: "Projeto premiado na Global Solution FIAP dedicado a mapear gaps de conhecimento profissional e orientar trilhas de aprendizagem personalizadas. Acompanha modelagem de dados completa e interfaces navegáveis de alta fidelidade.",
    stack: ["Oracle Data Modeler", "SQL", "Figma", "UI/UX Prototyping", "Design System"],
    highlights: [
      "Modelagem Lógica e Física relacional detalhada com mais de 10 entidades mapeadas.",
      "Definição de regras de integridade referencial, domínios e dicionário de dados corporativo.",
      "Protótipos navegáveis cobrindo trilhas de aprendizado, testes práticos e painéis de empresas parceiras.",
      "Apresentação executiva e estudo de viabilidade mercadológica."
    ],
    challenge: "Estruturar um modelo de dados flexível o suficiente para suportar múltiplos tipos de avaliações, trilhas adaptativas e métricas de RH.",
    outcome: "Projeto validado pela banca acadêmica da FIAP com nota máxima em arquitetura de dados.",
    githubUrl: "https://github.com/Renan-Xavier/Projeto-SkillHub",
    videoUrl: "https://www.youtube.com/watch?v=YsNf0N--3XQ"
  }
];

export const marqueeTexts = [
  "JAVA · SPRING BOOT · REACT · ORACLE SQL · DOCKER · TYPESCRIPT · KOTLIN · NEXT.JS ·",
  "ARQUITETURA · SEGURANÇA · DESEMPENHO · PRODUTO · AUTOMAÇÃO · BANCO AO PIXEL ·"
];
