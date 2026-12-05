// Texto da história, na voz do Thiago (fonte: docs/personalidade.md). PT e EN.
type T = { pt: string; en: string };

// Fotos: coloque os arquivos em public/photos/ e preencha os caminhos.
export const photos: Record<'portrait' | 'work' | 'client', string> = {
  portrait: '/photos/retrato.webp',
  work: '/photos/trabalhando.webp',
  client: '',
};

export const story = {
  skip: { pt: 'Pular a história', en: 'Skip the story' },
  sound: { pt: 'Som', en: 'Sound' },
  photoSlot: { portrait: { pt: 'Sua foto aqui · retrato', en: 'Your photo here · portrait' }, work: { pt: 'Sua foto aqui · trabalhando', en: 'Your photo here · at work' }, client: { pt: '', en: '' } },
  chapter: { pt: 'Capítulo', en: 'Chapter' },

  prologue: {
    place: { pt: 'Crateús, Ceará · 5°10′S 40°40′W', en: 'Crateús, Ceará, Brazil · 5°10′S 40°40′W' },
    role: { pt: 'Engenheiro de Software Sênior · C#/.NET · Microsserviços · AWS', en: 'Senior Software Engineer · C#/.NET · Microservices · AWS' },
    line: { pt: 'Do interior do Ceará para arquiteturas financeiras de alta escala. O CEP muda, o padrão de entrega não.', en: 'From the backcountry of Ceará to high-scale financial architecture. The zip code changes; the delivery standard doesn’t.' },
    rotA: { pt: 'Construo sistemas', en: 'I build systems' },
    rot: {
      pt: ['que não podem parar.', 'que não perdem dado.', 'que aguentam 2M Pix por hora.', 'que rodam às 3 da manhã sem acordar ninguém.'],
      en: ['that can’t go down.', 'that don’t lose data.', 'that handle 2M Pix an hour.', 'that run at 3 a.m. without waking anyone up.'],
    },
    scroll: { pt: 'Role para começar', en: 'Scroll to begin' },
  },

  origin: {
    n: '01',
    kicker: { pt: 'O setup · hoje', en: 'The setup · today' },
    title: { pt: 'Engenheiro de Software Sênior.', en: 'Senior Software Engineer.' },
    body: {
      pt: 'Cerca de 3 anos e meio construindo e sustentando sistemas críticos de alto volume no setor financeiro: bancos, fintechs e pagamentos. Microsserviços C#/.NET, sistemas distribuídos, APIs REST, arquitetura orientada a eventos e cloud, com produção 24/7. E IA no centro do fluxo: meus agentes testam, investigam incidente e preparam entrega.',
      en: 'About three and a half years building and running high-volume, mission-critical systems in finance: banks, fintechs and payments. C#/.NET microservices, distributed systems, REST APIs, event-driven architecture and cloud, with 24/7 production. And AI at the center of the workflow: my agents test, investigate incidents and prepare deliveries.',
    },
    hint: { pt: 'Esse é o meu setup. Passa o mouse: tem coisa escondida aqui.', en: 'This is my setup. Hover around: there’s stuff hidden here.' },
    skills: [
      { k: 'C# · .NET 8', v: { pt: 'ASP.NET Core, microsserviços, Worker Services', en: 'ASP.NET Core, microservices, Worker Services' } },
      { k: 'Pix · core banking', v: { pt: '2M/hora no pico, 50+ releases', en: '2M/hour at peak, 50+ releases' } },
      { k: 'RabbitMQ · SQS · SNS', v: { pt: 'Outbox, retry e reprocessamento', en: 'Outbox, retries and reprocessing' } },
      { k: 'SQL Server · PostgreSQL', v: { pt: 'MongoDB, MySQL e Redis', en: 'MongoDB, MySQL and Redis' } },
      { k: 'AWS · Docker · K8s', v: { pt: 'Azure DevOps CI/CD, Datadog', en: 'Azure DevOps CI/CD, Datadog' } },
      { k: 'Agentes de IA · MCP', v: { pt: '-90% na investigação de incidentes', en: '-90% incident investigation time' } },
    ],
  },

  scale: {
    n: '02',
    kicker: { pt: 'A escala · Fits 450 (FitBank) · 2023 — 2025', en: 'Scale · Fits 450 (FitBank) · 2023 — 2025' },
    title: { pt: '2 milhões de Pix por hora.', en: '2 million Pix payments an hour.' },
    body: {
      pt: 'Pix de ponta a ponta: In/Out, chaves DICT, Agendado, Recorrente, Automático, devoluções e QR, integrado em tempo real ao SPI do Banco Central. Mais de 50 releases em produção, quase semanais. O Pix Automático virou produto vendido pela empresa. E, de jul/2024 a abr/2025, Tech Lead de 3 desenvolvedores, com as adequações regulatórias do Banco Central entregues no prazo.',
      en: 'Pix end to end: in/out, DICT keys, scheduled, recurring, automatic, refunds and QR, integrated in real time with the Central Bank’s SPI. Over 50 production releases, almost weekly. Pix Automático became a product the company sells. And from Jul 2024 to Apr 2025, Tech Lead for 3 developers, with Central Bank regulatory changes delivered on time.',
    },
    counter: { pt: 'Pix no ritmo do pico desde que você chegou', en: 'Pix at peak pace since you got here' },
    peak: { pt: '~550 por segundo no pico', en: '~550 per second at peak' },
  },

  bridge: {
    n: '03',
    kicker: { pt: 'A travessia · BTG Pactual · out/2025 — atual', en: 'The crossing · BTG Pactual · Oct 2025 — Present' },
    title: { pt: '28 milhões de clientes. Zero perdidos.', en: '28 million customers. Zero lost.' },
    body: {
      pt: 'No time de abertura de contas e onboarding: microsserviços C#/.NET multi-tenant entre PAN e BTG, RabbitMQ, AWS SQS/SNS e Outbox. Sem perda de dados e 1 a 2 semanas antes do prazo. Na folha de pagamento, cerca de 130 mil contas abertas.',
      en: 'On the account opening and onboarding team: multi-tenant C#/.NET microservices across PAN and BTG, RabbitMQ, AWS SQS/SNS and Outbox. Zero data loss, 1 to 2 weeks ahead of schedule. On payroll, about 130,000 accounts opened.',
    },
    migrated: { pt: 'migrados', en: 'migrated' },
    lost: { pt: 'perdidos', en: 'lost' },
    incT: { pt: 'Incidente atravessando vários repositórios', en: 'Incident spanning several repositories' },
    qaBtn: { pt: 'Ver meu agente de QA em ação', en: 'Watch my QA agent in action' },
    qaLine: { pt: 'E eu era o ponto focal de IA do time: meus agentes liam o test plan do QA, buscavam a massa no banco, montavam os cenários no Bruno e pré-validavam tudo. Eu só disparava e tirava o print.', en: 'And I was the team’s AI focal point: my agents read the QA test plan, fetched fixtures from the database, built the scenarios in Bruno and pre-validated everything. I just fired them and took the screenshot.' },
    incB: { pt: 'Agentes com GitHub Copilot, MCP, Azure DevOps e Datadog cruzam o horário do erro com PRs e código. Tempo de investigação: mais de 90% menor.', en: 'Agents built on GitHub Copilot, MCP, Azure DevOps and Datadog match the error time against PRs and code. Investigation time: over 90% lower.' },
  },

  home: {
    n: '04',
    kicker: { pt: 'Projetos e agentes · 2026', en: 'Projects & agents · 2026' },
    title: { pt: 'Fora do expediente, eu continuo construindo.', en: 'After hours, I keep building.' },
    body: {
      pt: 'Sistemas completos em produção, ferramentas e um time de agentes de IA que eu mesmo desenhei. A mesma engenharia de banco aplicada a problemas reais. Cada prédio que acende aí atrás é um projeto, e quase todos têm demo aqui embaixo.',
      en: 'Complete systems in production, tools, and a team of AI agents I designed myself. The same banking-grade engineering applied to real problems. Every building lighting up back there is a project, and almost all of them have a demo below.',
    },
    projects: { pt: 'Projetos · teste aqui mesmo', en: 'Projects · try them right here' },
    projectsLead: { pt: 'Cada projeto tem demo dentro do card. Os que estão no ar abrem ao vivo; os privados ganharam uma réplica com dados fictícios.', en: 'Every project has a demo inside its card. Live ones open for real; local or private ones get a replica with fictitious data.' },
    sites: { pt: 'Sites no ar', en: 'Live websites' },
    sitesLead: { pt: 'Clique para abrir ao vivo aqui dentro.', en: 'Click to open them live, right here.' },
  },

  engine: {
    n: '05',
    kicker: { pt: 'Sua vez', en: 'Your turn' },
    title: { pt: 'Sala de máquinas.', en: 'The engine room.' },
  },

  blueprint: {
    n: '06',
    kicker: { pt: 'A planta', en: 'The blueprint' },
    title: { pt: 'O que sustenta tudo isso.', en: 'What holds it all together.' },
    lead: { pt: 'Clean architecture, sistemas observáveis, zero enfeite desnecessário. Cada fundamento com a prova de onde eu usei.', en: 'Clean architecture, observable systems, zero unnecessary fluff. Each fundamental with proof of where I used it.' },
  },

  next: {
    n: '07',
    kicker: { pt: 'Próximo capítulo', en: 'Next chapter' },
    title: { pt: 'O próximo sistema que não pode parar pode ser o seu.', en: 'The next system that can’t go down could be yours.' },
    quote: { pt: 'Progresso consistente vence intensidade esporádica. No design de sistemas, no treino e na vida.', en: 'Consistent progress beats sporadic intensity. In system design, in the gym, and in life.' },
  },

  eggs: {
    monitor: { pt: 'Health checks: tudo 200 OK. O projeto tá bravo.', en: 'Health checks: all 200 OK. The project is bravo.' },
    ps2: { pt: 'PS2 + HD externo. OPL carregado: 100% nostalgia, 0% memory card corrompido.', en: 'PS2 + external HDD. OPL loaded: 100% nostalgia, 0% corrupted memory card.' },
    book: { pt: '“O guerreiro vitorioso vence primeiro e só depois vai à guerra.” — Sun Tzu, A Arte da Guerra. Em engenharia: no design, antes do deploy.', en: '“Victorious warriors win first and then go to war.” — Sun Tzu, The Art of War. In engineering: in the design, before the deploy.' },
    ball: { pt: 'Altinha streak: +{n}. Evoluindo todo dia.', en: 'Keepy-uppy streak: +{n}. Getting better every day.' },
    switchFocus: { pt: 'Modo Foco: produção ligada.', en: 'Focus mode: production on.' },
    switchRelax: { pt: 'Modo Relax: luz quente, trap no fone.', en: 'Relax mode: warm light, trap in the headphones.' },
    hint: { pt: 'clique', en: 'click' },
  },

  health: [
    'pix-api ........ 200 OK — o projeto tá bravo',
    'onboarding ..... 200 OK — o projeto tá bravo',
    'rabbitmq ....... 200 OK — o projeto tá bravo',
    'postgres ....... 200 OK — o projeto tá bravo',
    'cache .......... 200 OK — o projeto tá bravo',
    'agents ......... 200 OK — o projeto tá bravo',
    'uptime ......... 99.99% · p99 18 ms',
  ],
};

export type Project = {
  id: string; name: string; tag: T; desc: T; stack: string;
  demo: { kind: 'iframe'; url: string; frame: 'phone' | 'browser' } | { kind: 'replica'; mod: string } | { kind: 'real'; mod: string } | { kind: 'link'; url: string; shot: string };
  status: T;
};

export const projects: Project[] = [
  { id: 'motos', name: 'CRM para revendas de motos', tag: { pt: 'Sistema · em produção', en: 'System · in production' }, desc: { pt: 'CRM completo, do estoque ao pós-venda: motos novas e seminovas, clientes com validação de CPF/CNPJ e documentos cifrados, vendas parceladas com contrato, recibo e promissórias em PDF, perfis de acesso, auditoria e backup diário cifrado. API .NET como serviço Windows, SQLite e front em Preact/TypeScript; 130+ testes e média de 18 ms por requisição.', en: 'A complete CRM, from inventory to after-sales: new and used bikes, customers with CPF/CNPJ validation and encrypted documents, installment sales with PDF contracts, receipts and promissory notes, role-based access, audit trail and encrypted daily backups. A .NET API running as a Windows service, SQLite and a Preact/TypeScript front-end; 130+ tests and an 18 ms average per request.' }, stack: 'C# · .NET · SQLite · Preact · xUnit', demo: { kind: 'replica', mod: 'pdv' }, status: { pt: 'em produção', en: 'in production' } },
  { id: 'aiops', name: 'Bravo AI Ops', tag: { pt: 'IA · multiagente', en: 'AI · multi-agent' }, desc: { pt: 'Um time de agentes que opera vendas, marketing, financeiro e dev, com passagem de bastão por arquivo e aprovação humana antes de qualquer coisa sair.', en: 'An agent team running sales, marketing, finance and dev, with file-based hand-offs and human approval before anything ships.' }, stack: 'Claude Code · MCP · subagentes', demo: { kind: 'replica', mod: 'aiops' }, status: { pt: 'em uso', en: 'in use' } },
  { id: 'qa', name: 'Agente de QA', tag: { pt: 'IA · BTG', en: 'AI · BTG' }, desc: { pt: 'Test plan → massa no banco → cenários no Bruno → pré-validação. 11 cenários prontos sem manualidade.', en: 'Test plan → DB fixtures → Bruno scenarios → pre-flight. 11 scenarios ready with zero manual work.' }, stack: 'MCP · DBCode · Bruno', demo: { kind: 'replica', mod: 'qa' }, status: { pt: 'usado no BTG', en: 'used at BTG' } },
  { id: 'helio', name: 'Hélio', tag: { pt: 'CRM geoespacial', en: 'Geospatial CRM' }, desc: { pt: 'Mapa de clientes de energia solar com busca por nome, endereço, CPF ou telefone e indicadores de kWp instalado. A mesma base serve qualquer carteira com endereço.', en: 'A solar customer map with search by name, address, ID or phone and installed-kWp metrics. The same base fits any portfolio with addresses.' }, stack: 'Mapa · OSM · Overture', demo: { kind: 'iframe', url: 'https://helio-app.vercel.app', frame: 'browser' }, status: { pt: 'demo ao vivo', en: 'live demo' } },
  { id: 'forja', name: 'Forja', tag: { pt: 'Jurídico', en: 'Legal tech' }, desc: { pt: 'Gerador de petições a partir de modelos: formulário curto, peça montada na hora, com acesso restrito à equipe.', en: 'A template-based petition generator: a short form, a document assembled on the spot, restricted to the firm’s staff.' }, stack: 'Next.js · FastAPI', demo: { kind: 'replica', mod: 'forja' }, status: { pt: 'uso interno', en: 'internal use' } },
  { id: 'ficha', name: 'Anamnese digital', tag: { pt: 'Formulário → PDF', en: 'Form → PDF' }, desc: { pt: 'Sistema de anamnese para clínica: formulário em 7 etapas com validação, preenchimento de endereço pelo CEP, pré-visualização do documento em tempo real, fichas salvas e geração de PDF pronto para imprimir e assinar.', en: 'An anamnesis (intake) system for a clinic: a 7-step form with validation, address autofill by postal code, real-time document preview, saved records and a print-ready PDF to sign.' }, stack: 'HTML · JavaScript · PDF', demo: { kind: 'iframe', url: 'https://ficha-arima-de-paula.vercel.app', frame: 'browser' }, status: { pt: 'no ar', en: 'live' } },
  { id: 'pila', name: 'PILA', tag: { pt: 'Ferramenta · LGPD', en: 'Tool · Privacy' }, desc: { pt: '700 fotos de documentos em PDF em ~3 min, sem um byte sair do computador.', en: '700 document photos to PDF in ~3 min, without a byte leaving the computer.' }, stack: 'JavaScript · HEIC/TIFF', demo: { kind: 'link', url: 'https://pila-snowy.vercel.app', shot: '/shots/pila.jpg' }, status: { pt: 'no ar', en: 'live' } },
  { id: 'agenda', name: 'Agenda Society', tag: { pt: 'SaaS mobile', en: 'Mobile SaaS' }, desc: { pt: 'Reserva de campo pelo celular, sem cadastro, com painel do dono.', en: 'Pitch booking on mobile, no sign-up, with an owner panel.' }, stack: 'React 19 · Tailwind v4', demo: { kind: 'iframe', url: 'https://real-society-demo.vercel.app', frame: 'phone' }, status: { pt: 'protótipo ao vivo', en: 'live prototype' } },
  { id: 'vilao', name: 'VILAO', tag: { pt: 'Segundo cérebro', en: 'Second brain' }, desc: { pt: 'HUD pessoal 100% local com LLM e RAG: missões, XP, sequência e briefing das 7h30.', en: 'A fully local personal HUD with LLM and RAG: missions, XP, streaks and a 7:30 briefing.' }, stack: 'Ollama · RAG · Docker', demo: { kind: 'replica', mod: 'vilao' }, status: { pt: 'uso diário', en: 'daily use' } },
  { id: 'clipforge', name: 'ClipForge', tag: { pt: 'Vídeo + IA', en: 'Video + AI' }, desc: { pt: 'Transcreve gameplay, a IA escolhe os melhores momentos e renderiza Shorts verticais.', en: 'Transcribes gameplay, AI picks the best moments and renders vertical Shorts.' }, stack: '.NET · Whisper · Claude · FFmpeg', demo: { kind: 'replica', mod: 'clipforge' }, status: { pt: 'protótipo · 21 testes', en: 'prototype · 21 tests' } },
];

export const agents = {
  kicker: { pt: '04 · Agentes', en: '04 · Agents' },
  title: { pt: 'Eu não uso IA. Eu monto o time.', en: 'I don’t just use AI. I build the team.' },
  lead: {
    pt: 'Pego um problema, desenho o agente e coloco ele para trabalhar: com papel claro, ferramentas na medida, regras escritas e aprovação humana antes de qualquer coisa sair. Do modelo 3D ao vídeo, do Instagram ao site, até o agente que cria outros agentes.',
    en: 'I take a problem, design the agent and put it to work: a clear role, the right tools, written rules and human approval before anything ships. From 3D models to video, from Instagram to websites, all the way to the agent that builds other agents.',
  },
  roster: [
    { icon: '◆', name: { pt: 'Modelagem 3D', en: '3D modeling' }, does: { pt: 'Gera e ajusta modelos e cenas 3D a partir de uma descrição, pronto para web ou impressão.', en: 'Generates and refines 3D models and scenes from a description, ready for web or print.' }, tools: 'three.js · glTF · scripts' },
    { icon: '▶', name: { pt: 'Vídeo', en: 'Video' }, does: { pt: 'Transcreve, escolhe os melhores momentos e corta em vertical. É o coração do ClipForge.', en: 'Transcribes, picks the best moments and cuts vertical clips. The heart of ClipForge.' }, tools: 'Whisper · Claude · FFmpeg' },
    { icon: '◎', name: { pt: 'Instagram', en: 'Instagram' }, does: { pt: 'Lê as métricas reais, monta o calendário da semana e escreve as legendas para eu aprovar.', en: 'Reads real metrics, plans the week’s calendar and drafts captions for my approval.' }, tools: 'MCP · Windsor.ai' },
    { icon: '▦', name: { pt: 'Sites', en: 'Websites' }, does: { pt: 'Do briefing ao deploy: estrutura, texto, movimento e SEO, em cima de um motor de sites reaproveitável.', en: 'From brief to deploy: structure, copy, motion and SEO, on top of a reusable site engine.' }, tools: 'Vite · GSAP · Vercel' },
    { icon: '✦', name: { pt: 'Vendas e propostas', en: 'Sales & proposals' }, does: { pt: 'Prioriza leads, monta proposta e orçamento e agenda os follow-ups.', en: 'Prioritizes leads, drafts proposals and quotes, schedules follow-ups.' }, tools: 'pipeline · /proposta · /leads' },
    { icon: '✓', name: { pt: 'QA', en: 'QA' }, does: { pt: 'Lê o test plan no Azure DevOps, busca a massa no banco, monta os cenários no Bruno e pré-valida cada request. Usado no dia a dia no BTG.', en: 'Reads the test plan in Azure DevOps, fetches fixtures from the database, builds the scenarios in Bruno and pre-validates every request. Used daily at BTG.' }, tools: 'MCP Azure DevOps · DBCode · Bruno' },
    { icon: '{ }', name: { pt: 'Dev', en: 'Dev' }, does: { pt: 'Time de backend, front, dados/segurança e QA que construiu o CRM de motos comigo revisando.', en: 'A backend, front-end, data/security and QA crew that built the dealer CRM, with me reviewing.' }, tools: 'Claude Code · subagentes' },
    { icon: '∞', name: { pt: 'O agente que cria agentes', en: 'The agent that builds agents' }, does: { pt: 'Recebe um problema e devolve a especificação de um agente novo: papel, ferramentas, regras, passagem de bastão e ponto de aprovação.', en: 'Takes a problem and returns the spec for a new agent: role, tools, rules, hand-offs and approval point.' }, tools: 'meta-prompting · templates' },
  ],
  factoryTitle: { pt: 'Teste o agente que cria agentes', en: 'Try the agent that builds agents' },
};

export const once = {
  a: { pt: 'EU SÓ FAÇO', en: 'I ONLY DO IT' },
  b: { pt: 'A PRIMEIRA VEZ.', en: 'THE FIRST TIME.' },
  sub: { pt: 'Da segunda em diante, meus agentes já sabem executar. Vale para tudo: código, teste, site, conteúdo, sistema.', en: 'From the second time on, my agents already know how to run it. That goes for everything: code, tests, websites, content, systems.' },
  me: { pt: 'eu estruturo', en: 'I structure it' },
  agent: { pt: 'agente executa', en: 'agent runs it' },
  run: { pt: 'execução', en: 'run' },
  examples: [
    { k: { pt: 'Teste · BTG', en: 'Testing · BTG' }, first: { pt: 'Estruturei o ambiente de teste uma vez.', en: 'I structured the test environment once.' }, then: { pt: 'Todo test plan depois: os agentes já sabiam arquitetar o teste e preparar o cenário.', en: 'Every test plan after that: the agents already knew how to design the test and set up the scenario.' } },
    { k: { pt: 'Mapa · Hélio', en: 'Map · Hélio' }, first: { pt: 'Fiz o mapa de clientes para energia solar.', en: 'I built the customer map for solar energy.' }, then: { pt: 'O mesmo mapa vira imobiliária, clínica, revenda, rede de lojas: qualquer base com endereço.', en: 'The same map becomes real estate, clinics, dealerships, retail chains: any base with an address.' } },
    { k: { pt: 'Sites', en: 'Websites' }, first: { pt: 'Escrevi o motor de movimento num site.', en: 'I wrote the motion engine for one site.' }, then: { pt: 'Nos nichos seguintes, zero arquivos de animação alterados. Só o conteúdo muda.', en: 'On the next niches, zero animation files changed. Only the content changes.' } },
  ],
};
