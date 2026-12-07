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
      pt: 'Cerca de 3 anos e meio construindo e sustentando sistemas críticos de alto volume no setor financeiro: bancos, fintechs e pagamentos. Microsserviços C#/.NET, sistemas distribuídos, APIs REST, arquitetura orientada a eventos e cloud, com produção 24/7. E IA no centro do fluxo: documento cada repositório para que meus agentes entendam o ambiente, e com isso desenvolvo, testo e investigo incidentes muito mais rápido.',
      en: 'About three and a half years building and running high-volume, mission-critical systems in finance: banks, fintechs and payments. C#/.NET microservices, distributed systems, REST APIs, event-driven architecture and cloud, with 24/7 production. And AI at the center of the workflow: I document every repository so my agents understand the environment, which lets me build, test and investigate incidents much faster.',
    },
    hint: { pt: 'Esse é o meu setup. Passa o mouse: tem coisa escondida aqui.', en: 'This is my setup. Hover around: there’s stuff hidden here.' },
    skills: [
      { k: 'C# · .NET', v: { pt: 'ASP.NET Core, microsserviços, Worker Services', en: 'ASP.NET Core, microservices, Worker Services' } },
      { k: 'Pix · core banking', v: { pt: '2M/hora no pico, 50+ releases', en: '2M/hour at peak, 50+ releases' } },
      { k: 'RabbitMQ · SQS · SNS', v: { pt: 'Outbox, retry e reprocessamento', en: 'Outbox, retries and reprocessing' } },
      { k: 'SQL Server · PostgreSQL', v: { pt: 'MongoDB, MySQL e Redis', en: 'MongoDB, MySQL and Redis' } },
      { k: 'AWS · Docker · K8s', v: { pt: 'Azure DevOps CI/CD, Datadog', en: 'Azure DevOps CI/CD, Datadog' } },
      { k: 'Agentes de IA · MCP', v: { pt: 'repositórios documentados para IA: dev, testes e incidentes mais rápidos', en: 'AI-ready repo docs: faster dev, tests and incidents' } },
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
    kicker: { pt: 'A travessia · act digital, alocado no BTG Pactual · out/2025 — atual', en: 'The crossing · act digital, allocated to BTG Pactual · Oct 2025 — Present' },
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
    sites: { pt: 'Front-end em dia', en: 'Front-end, up to date' },
    sitesLead: { pt: 'O foco é back-end, mas o front também está em dia. Alguns front-ends que eu coloquei no ar: animação, SVG interativo, responsividade, SEO e deploy na Vercel. Clique para abrir ao vivo aqui dentro.', en: 'Backend is the focus, but the front end is up to date too. A few front-ends I shipped: motion, interactive SVG, responsive layouts, SEO and Vercel deploys. Click to open them live, right here.' },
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
    quote: { pt: 'O que eu aprendo com IA vira estrutura para o time. Da segunda vez em diante, todo mundo entrega mais rápido.', en: 'What I learn with AI becomes structure for the team. From the second time on, everyone ships faster.' },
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
    { pt: 'pix-api ........ 200 OK — o projeto tá bravo', en: 'pix-api ........ 200 OK — this project is fierce' },
    { pt: 'onboarding ..... 200 OK — o projeto tá bravo', en: 'onboarding ..... 200 OK — this project is fierce' },
    { pt: 'rabbitmq ....... 200 OK — o projeto tá bravo', en: 'rabbitmq ....... 200 OK — this project is fierce' },
    { pt: 'postgres ....... 200 OK — o projeto tá bravo', en: 'postgres ....... 200 OK — this project is fierce' },
    { pt: 'cache .......... 200 OK — o projeto tá bravo', en: 'cache .......... 200 OK — this project is fierce' },
    { pt: 'agents ......... 200 OK — o projeto tá bravo', en: 'agents ......... 200 OK — this project is fierce' },
    { pt: 'uptime ......... 99.99% · p99 18 ms', en: 'uptime ......... 99.99% · p99 18 ms' },
  ],
};

export type Project = {
  id: string; name: string; tag: T; desc: T; stack: string;
  demo: { kind: 'iframe'; url: string; frame: 'phone' | 'browser' } | { kind: 'replica'; mod: string } | { kind: 'real'; mod: string } | { kind: 'link'; url: string; shot: string };
  status: T;
};

export const projects: Project[] = [
  { id: 'motos', name: 'CRM para revendas de motos', tag: { pt: 'Sistema · em produção', en: 'System · in production' }, desc: { pt: 'CRM completo para revendas: estoque, clientes, vendas parceladas com contrato e promissórias em PDF, perfis de acesso, auditoria e backup cifrado. API .NET como serviço Windows, SQLite e Preact; 130+ testes e 18 ms por requisição.', en: 'A complete dealer CRM: inventory, customers, installment sales with PDF contracts and promissory notes, role-based access, audit trail and encrypted backups. A .NET API as a Windows service, SQLite and Preact; 130+ tests and 18 ms per request.' }, stack: 'C# · .NET · SQLite · Preact · xUnit', demo: { kind: 'replica', mod: 'pdv' }, status: { pt: 'em produção', en: 'in production' } },
  { id: 'aiops', name: 'Bravo AI Ops', tag: { pt: 'IA · multiagente', en: 'AI · multi-agent' }, desc: { pt: 'Time de agentes Claude Code (vendas, marketing, financeiro e dev) com orquestrador, passagem de bastão por arquivo e aprovação humana antes de qualquer envio. Métricas reais via MCP.', en: 'A Claude Code agent team (sales, marketing, finance and dev) with an orchestrator, file-based hand-offs and human approval before anything is sent. Real metrics via MCP.' }, stack: 'Claude Code · subagentes · MCP · Obsidian · PowerShell', demo: { kind: 'replica', mod: 'aiops' }, status: { pt: 'em uso', en: 'in use' } },
  { id: 'conselho', name: 'Conselho', tag: { pt: 'IA · voz · multiagente', en: 'AI · voice · multi-agent' }, desc: { pt: 'Dois agentes Claude Code que conversam comigo por voz, cada um em conta e sessão próprias, trocando recados entre si e usando o Obsidian como memória. Servidor Node.js sem dependências, com Whisper e Kokoro rodando local.', en: 'Two Claude Code agents that talk with me by voice, each on its own account and session, passing notes to each other and using Obsidian as memory. A dependency-free Node.js server, with Whisper and Kokoro running locally.' }, stack: 'Node.js · Claude Code CLI · Whisper · Kokoro · Web Audio · Obsidian', demo: { kind: 'replica', mod: 'conselho' }, status: { pt: 'em uso', en: 'in use' } },
  { id: 'qa', name: 'Agente de QA', tag: { pt: 'IA · método próprio', en: 'AI · my own method' }, desc: { pt: 'Meu método de QA com agentes: lê o test plan via MCP, busca a massa de dados no banco, gera as requests no Bruno e pré-valida cada fluxo. Cenários prontos, sem trabalho manual.', en: 'My agent-based QA method: reads the test plan via MCP, fetches test data from the database, generates the Bruno requests and pre-validates each flow. Scenarios ready, zero manual work.' }, stack: 'MCP · SQL · Bruno · agentes de IA', demo: { kind: 'replica', mod: 'qa' }, status: { pt: 'método próprio', en: 'my own method' } },
  { id: 'helio', name: 'Hélio', tag: { pt: 'CRM geoespacial', en: 'Geospatial CRM' }, desc: { pt: 'CRM geoespacial com mapa 3D da cidade gerado de dados do OpenStreetMap por um pipeline em Python e renderizado em three.js. Supabase com login, perfis, multiempresa e busca por CPF via HMAC.', en: 'A geospatial CRM with a 3D city map built from OpenStreetMap data by a Python pipeline and rendered in three.js. Supabase with login, roles, multi-company support and HMAC-based CPF lookup.' }, stack: 'three.js · Python · Supabase · OSM/Overture · GSAP', demo: { kind: 'iframe', url: 'https://helio-app.vercel.app', frame: 'browser' }, status: { pt: 'demo ao vivo', en: 'live demo' } },
  { id: 'forja', name: 'Forja', tag: { pt: 'Jurídico', en: 'Legal tech' }, desc: { pt: 'Gerador de petições em .docx. Next.js 16 com formulários dinâmicos e BFF no servidor; API FastAPI em camadas gerando o documento com docxtpl. Sem banco de dados, testado com pytest e Playwright.', en: 'A .docx petition generator. Next.js 16 with dynamic forms and a server-side BFF; a layered FastAPI API renders the document with docxtpl. No database, tested with pytest and Playwright.' }, stack: 'Next.js 16 · React 19 · Zod · FastAPI · Pydantic · docxtpl · Playwright', demo: { kind: 'replica', mod: 'forja' }, status: { pt: 'uso interno', en: 'internal use' } },
  { id: 'ficha', name: 'Anamnese digital', tag: { pt: 'Formulário → PDF', en: 'Form → PDF' }, desc: { pt: 'Anamnese digital para clínica: formulário em 7 etapas com validação, máscaras, CEP pela API ViaCEP e assinatura na tela. Gera o PDF com jsPDF, em JavaScript puro e sem servidor.', en: 'A digital intake form for a clinic: 7 validated steps, input masks, postal-code lookup via the ViaCEP API and on-screen signatures. Generates the PDF with jsPDF, in vanilla JavaScript with no server.' }, stack: 'JavaScript · ViaCEP · jsPDF · html2canvas · localStorage', demo: { kind: 'iframe', url: 'https://ficha-arima-de-paula.vercel.app', frame: 'browser' }, status: { pt: 'no ar', en: 'live' } },
  { id: 'pila', name: 'PILA', tag: { pt: 'Ferramenta · LGPD', en: 'Tool · Privacy' }, desc: { pt: 'Junta centenas de fotos de documentos em PDF direto no navegador, sem enviar nada para a internet (LGPD). HEIC e TIFF decodificados em Web Workers; 700 fotos em ~3 min.', en: 'Merges hundreds of document photos into a PDF right in the browser, uploading nothing (privacy by design). HEIC and TIFF decoded in Web Workers; 700 photos in ~3 min.' }, stack: 'JavaScript · Web Workers · libheif · UTIF.js · PDF/ZIP', demo: { kind: 'link', url: 'https://pila-snowy.vercel.app', shot: '/shots/pila.jpg' }, status: { pt: 'no ar', en: 'live' } },
  { id: 'agenda', name: 'Agenda Society', tag: { pt: 'SaaS mobile', en: 'Mobile SaaS' }, desc: { pt: 'SaaS mobile para reserva de quadras: o cliente marca sem cadastro e o dono confirma, fixa horários e fecha feriados. React 19, Vite e Tailwind v4, com ~106 KB de bundle.', en: 'A mobile SaaS for court booking: customers book without signing up; the owner confirms, sets recurring slots and closes holidays. React 19, Vite and Tailwind v4, with a ~106 KB bundle.' }, stack: 'React 19 · Vite · Tailwind v4 · Vaul · Sonner', demo: { kind: 'iframe', url: 'https://real-society-demo.vercel.app', frame: 'phone' }, status: { pt: 'protótipo ao vivo', en: 'live prototype' } },
  { id: 'vilao', name: 'VILAO', tag: { pt: 'Segundo cérebro', en: 'Second brain' }, desc: { pt: 'Segundo cérebro 100% local: LLM no Ollama com RAG sobre as notas do Obsidian, briefing diário automático e HUD com missões e XP. Roda em Docker, com agente em PowerShell.', en: 'A fully local second brain: an Ollama LLM with RAG over Obsidian notes, an automatic daily briefing and a HUD with missions and XP. Runs in Docker, with a PowerShell agent.' }, stack: 'Ollama · AnythingLLM · RAG · Docker · nginx · PowerShell', demo: { kind: 'replica', mod: 'vilao' }, status: { pt: 'uso diário', en: 'daily use' } },
  { id: 'clipforge', name: 'ClipForge', tag: { pt: 'Vídeo + IA', en: 'Video + AI' }, desc: { pt: 'Transforma gameplay longo em vídeos curtos: transcrição com Whisper na GPU, escolha dos melhores trechos pela API do Claude e corte vertical com FFmpeg. Worker Service em .NET, 21 testes.', en: 'Turns long gameplay into short videos: Whisper transcription on the GPU, best-moment selection via the Claude API and vertical cuts with FFmpeg. A .NET Worker Service, 21 tests.' }, stack: '.NET · Whisper.net · Claude API · FFmpeg · Worker Service', demo: { kind: 'replica', mod: 'clipforge' }, status: { pt: 'protótipo · 21 testes', en: 'prototype · 21 tests' } },
];

export const agents = {
  kicker: { pt: '04 · Agentes', en: '04 · Agents' },
  title: { pt: 'Eu não uso IA. Eu monto o time.', en: 'I don’t just use AI. I build the team.' },
  lead: {
    pt: 'Pego um problema, desenho o agente e coloco ele para trabalhar: com papel claro, ferramentas na medida, regras escritas e aprovação humana antes de qualquer coisa sair. Do teste ao incidente, do modelo 3D ao vídeo, até o agente que cria outros agentes.',
    en: 'I take a problem, design the agent and put it to work: a clear role, the right tools, written rules and human approval before anything ships. From tests to incidents, from 3D models to video, all the way to the agent that builds other agents.',
  },
  roster: [
    { icon: '◆', name: { pt: 'Modelagem 3D para front-end', en: '3D modeling for front-end' }, does: { pt: 'Gera e ajusta cenas e modelos 3D a partir de uma descrição, prontos para rodar no navegador.', en: 'Generates and refines 3D scenes and models from a description, ready to run in the browser.' }, tools: 'three.js · glTF · scripts' },
    { icon: '▶', name: { pt: 'Vídeo', en: 'Video' }, does: { pt: 'Transcreve, escolhe os melhores momentos e corta em vertical. É o coração do ClipForge.', en: 'Transcribes, picks the best moments and cuts vertical clips. The heart of ClipForge.' }, tools: 'Whisper · Claude · FFmpeg' },
    { icon: '▦', name: { pt: 'Sites', en: 'Websites' }, does: { pt: 'Do briefing ao deploy: estrutura, texto, movimento e SEO, em cima de um motor de sites reaproveitável.', en: 'From brief to deploy: structure, copy, motion and SEO, on top of a reusable site engine.' }, tools: 'Vite · GSAP · Vercel' },
    { icon: '✓', name: { pt: 'QA', en: 'QA' }, does: { pt: 'Lê o test plan, busca a massa de dados no banco, monta os cenários no Bruno e pré-valida cada request. Do test plan ao teste pronto, sem trabalho manual.', en: 'Reads the test plan, fetches test data from the database, builds the scenarios in Bruno and pre-validates every request. From test plan to ready-to-run test, zero manual work.' }, tools: 'MCP · SQL · Bruno' },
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
    {
      k: { pt: 'Testes · método próprio', en: 'Testing · my own method' },
      first: { pt: 'Estruturei o ambiente de teste uma vez: test plan do QA, massa no banco e requests prontas no Bruno.', en: 'I structured the test environment once: the QA test plan, database fixtures and ready-to-run requests in Bruno.' },
      then: { pt: 'Em todo test plan depois, o time já sabia arquitetar o teste e preparar o cenário. Ninguém montava mais na mão.', en: 'On every test plan after that, the team already knew how to design the test and set up the scenario. Nobody built it by hand anymore.' },
      impact: { v: '-90%', l: { pt: 'no tempo de montar os testes', en: 'time spent setting up tests' } },
    },
    {
      k: { pt: 'Incidentes', en: 'Incidents' },
      first: { pt: 'Montei meu workspace para cruzar os logs do Datadog com o MCP do Azure DevOps: horário do erro, PRs e código.', en: 'I set up my workspace to cross Datadog logs with the Azure DevOps MCP: error time, PRs and code.' },
      then: { pt: 'Nos próximos erros, a estrutura já estava pronta: o agente aponta a mudança que quebrou e a gente só confirma.', en: 'On the next errors, the structure was already there: the agent points to the breaking change and we just confirm it.' },
      impact: { v: '-90%', l: { pt: 'no tempo de investigação de problemas', en: 'time investigating issues' } },
    },
    {
      k: { pt: 'Sites', en: 'Websites' },
      first: { pt: 'Escrevi o motor de movimento num site.', en: 'I wrote the motion engine for one site.' },
      then: { pt: 'Nos nichos seguintes, só o conteúdo muda: o movimento vem pronto.', en: 'On the next niches, only the content changes: the motion comes ready.' },
      impact: { v: '0', l: { pt: 'arquivos de animação alterados nos sites seguintes', en: 'animation files changed on the following sites' } },
    },
  ],
};
