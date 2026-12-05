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
  { id: 'aiops', name: 'Bravo AI Ops', tag: { pt: 'IA · multiagente', en: 'AI · multi-agent' }, desc: { pt: 'Time de agentes Claude Code especializados (direção, vendas, marketing, financeiro e dev) numa hierarquia orquestrador → líder → agentes. Como subagente não chama subagente, a sessão principal orquestra e cada agente entrega o trabalho em arquivo para o próximo: uma passagem de bastão auditável e versionada. Comandos próprios (/proposta, /leads, /sprint, /instagram), métricas reais via MCP (Windsor.ai), base de conhecimento em Markdown no Obsidian, automações em PowerShell e uma regra fixa: nada é enviado sem aprovação humana.', en: 'A team of specialized Claude Code agents (direction, sales, marketing, finance and dev) in an orchestrator → lead → agents hierarchy. Since sub-agents can’t call sub-agents, the main session orchestrates and each agent hands its work to the next through a file: an auditable, versioned hand-off. Custom commands (/proposta, /leads, /sprint, /instagram), real metrics via MCP (Windsor.ai), a Markdown knowledge base in Obsidian, PowerShell automations and one fixed rule: nothing is sent without human approval.' }, stack: 'Claude Code · subagentes · MCP · Obsidian · PowerShell', demo: { kind: 'replica', mod: 'aiops' }, status: { pt: 'em uso', en: 'in use' } },
  { id: 'qa', name: 'Agente de QA', tag: { pt: 'IA · BTG', en: 'AI · BTG' }, desc: { pt: 'Agente usado no dia a dia do time no BTG. Lê o test plan do QA no Azure DevOps via MCP, busca no banco de homologação (DBCode) a massa de dados certa para cada cenário, gera a coleção de requests no Bruno (arquivos .bru com asserts), dispara cada uma para pré-validar o fluxo e corrige a massa sozinho quando o resultado diverge do esperado. Num test plan de 11 cenários, entrega os 11 prontos: só disparar e registrar a evidência.', en: 'An agent the BTG team used daily. It reads the QA test plan in Azure DevOps via MCP, fetches the right fixtures for each scenario from the staging database (DBCode), generates the request collection in Bruno (.bru files with asserts), fires each one to pre-validate the flow and fixes the fixture on its own when the result diverges. For an 11-scenario test plan, it delivers all 11 ready: just fire and capture the evidence.' }, stack: 'MCP Azure DevOps · DBCode · Bruno · agentes de IA', demo: { kind: 'replica', mod: 'qa' }, status: { pt: 'usado no BTG', en: 'used at BTG' } },
  { id: 'helio', name: 'Hélio', tag: { pt: 'CRM geoespacial', en: 'Geospatial CRM' }, desc: { pt: 'CRM geoespacial com o mapa 3D da cidade gerado do zero: um script Python converte ruas e edificações do OpenStreetMap e do Overture Maps num formato binário próprio (coordenadas quantizadas em Int16 com codificação delta), decodificado no navegador e renderizado em three.js com InstancedMesh, raycasting e render sob demanda. Dois modos: estático (JSON, link público) e conectado ao Supabase, com login, perfis (admin e escritório), multiempresa com tema por empresa, cadastro e edição de clientes direto no mapa e busca por CPF por função no servidor, com HMAC e auditoria. Busca por nome, endereço e telefone, ficha do cliente com rota própria, filtro de pendências e indicadores de kWp instalado.', en: 'A geospatial CRM with a 3D city map built from scratch: a Python script converts OpenStreetMap and Overture Maps streets and buildings into a custom binary format (Int16-quantized, delta-encoded coordinates), decoded in the browser and rendered in three.js with InstancedMesh, raycasting and on-demand rendering. Two modes: static (JSON, public link) and connected to Supabase, with login, roles (admin and office), multi-company theming, adding and editing customers right on the map, and CPF lookup through a server-side function with HMAC and auditing. Search by name, address and phone, customer records with their own route, a pending-jobs filter and installed-kWp metrics.' }, stack: 'three.js · Python · Supabase · OSM/Overture · GSAP', demo: { kind: 'iframe', url: 'https://helio-app.vercel.app', frame: 'browser' }, status: { pt: 'demo ao vivo', en: 'live demo' } },
  { id: 'forja', name: 'Forja', tag: { pt: 'Jurídico', en: 'Legal tech' }, desc: { pt: 'Gerador de petições jurídicas em .docx. Front em Next.js 16 (App Router) com React 19, React Hook Form e Zod; o formulário de cada modelo é montado dinamicamente a partir da definição servida pela API (campos condicionais, máscaras, valores monetários, listas). O navegador nunca fala com a API: as rotas do Next funcionam como BFF no servidor, com sessão em cookie httpOnly assinado por HMAC. API em Python 3.12 com FastAPI e Pydantic v2, em camadas (domínio, casos de uso, portas e infraestrutura), autenticação entre serviços por segredo comparado em tempo constante e geração do documento com docxtpl a partir de templates Word. Sem banco de dados: os dados só existem durante a geração (LGPD). Testes com pytest, mypy e ruff na API; Vitest e Playwright (E2E) no front.', en: 'A legal petition generator that outputs .docx. Front-end in Next.js 16 (App Router) with React 19, React Hook Form and Zod; each template’s form is built dynamically from a definition served by the API (conditional fields, masks, money values, lists). The browser never talks to the API: Next route handlers act as a server-side BFF, with an httpOnly session cookie signed with HMAC. API in Python 3.12 with FastAPI and Pydantic v2, layered (domain, use cases, ports and infrastructure), service-to-service auth with a constant-time secret check, and document generation with docxtpl from Word templates. No database: data only exists while the document is generated (LGPD). Tested with pytest, mypy and ruff on the API; Vitest and Playwright (E2E) on the front-end.' }, stack: 'Next.js 16 · React 19 · Zod · FastAPI · Pydantic · docxtpl · Playwright', demo: { kind: 'replica', mod: 'forja' }, status: { pt: 'uso interno', en: 'internal use' } },
  { id: 'ficha', name: 'Anamnese digital', tag: { pt: 'Formulário → PDF', en: 'Form → PDF' }, desc: { pt: 'Sistema de anamnese para clínica, em JavaScript puro e sem servidor. Formulário em 7 etapas com validação por etapa, máscaras de CPF, telefone e CEP e endereço preenchido automaticamente pela API ViaCEP. Pré-visualização do documento em tempo real, montada em blocos e paginada automaticamente em A4; assinaturas do cliente e da profissional desenhadas na tela (a da profissional fica salva); fichas salvas no navegador (localStorage); e geração do PDF com jsPDF e html2canvas, pronto para imprimir.', en: 'An anamnesis (intake) system for a clinic, in vanilla JavaScript with no server. A 7-step form with per-step validation, CPF, phone and postal-code masks, and address autofill from the ViaCEP API. Real-time document preview, assembled in blocks and paginated automatically to A4; client and practitioner signatures drawn on screen (the practitioner’s is saved); records saved in the browser (localStorage); and PDF generation with jsPDF and html2canvas, ready to print.' }, stack: 'JavaScript · ViaCEP · jsPDF · html2canvas · localStorage', demo: { kind: 'iframe', url: 'https://ficha-arima-de-paula.vercel.app', frame: 'browser' }, status: { pt: 'no ar', en: 'live' } },
  { id: 'pila', name: 'PILA', tag: { pt: 'Ferramenta · LGPD', en: 'Tool · Privacy' }, desc: { pt: 'Ferramenta que junta centenas de fotos de documentos em PDF, 100% no navegador e sem servidor: nenhum dado sai do computador (LGPD). Decodifica HEIC (libheif) e TIFF (UTIF.js, inclusive JPEG e lossless) em Web Workers, escreve o PDF direto com as imagens JPEG embutidas e exporta um PDF único, um por foto ou um .zip montado no próprio código (com CRC32). Aceita soltar uma pasta inteira. 700 fotos (332 MB) em 3 min 11 s, com a CPU limitada a 4x mais lenta.', en: 'A tool that merges hundreds of document photos into a PDF, entirely in the browser with no server: no data ever leaves the computer (LGPD). It decodes HEIC (libheif) and TIFF (UTIF.js, including JPEG and lossless) in Web Workers, writes the PDF directly with embedded JPEG images, and exports one PDF, one per photo, or a .zip built in its own code (with CRC32). You can drop a whole folder. 700 photos (332 MB) in 3 min 11 s, with the CPU throttled 4x.' }, stack: 'JavaScript · Web Workers · libheif · UTIF.js · PDF/ZIP', demo: { kind: 'link', url: 'https://pila-snowy.vercel.app', shot: '/shots/pila.jpg' }, status: { pt: 'no ar', en: 'live' } },
  { id: 'agenda', name: 'Agenda Society', tag: { pt: 'SaaS mobile', en: 'Mobile SaaS' }, desc: { pt: 'Protótipo de SaaS mobile-first para reserva de quadras. O cliente marca sem cadastro; o dono confirma ou recusa (com desfazer), cria horários fixos, marca cliente fiel com confirmação automática e fecha dias de feriado. Exporta para o calendário (.ics) e para o WhatsApp (wa.me). React 19, Vite e Tailwind v4, com Vaul (gaveta) e Sonner (avisos); bundle inicial de ~106 KB gzip e acessibilidade revisada (contraste, leitor de tela, movimento reduzido). Back-end planejado em .NET, PostgreSQL e SignalR.', en: 'A mobile-first SaaS prototype for booking sports courts. Customers book without signing up; the owner confirms or declines (with undo), creates recurring slots, flags regulars for auto-confirmation and closes days for holidays. Exports to calendars (.ics) and WhatsApp (wa.me). React 19, Vite and Tailwind v4, with Vaul (drawer) and Sonner (toasts); ~106 KB gzipped initial bundle and an accessibility review (contrast, screen readers, reduced motion). Back-end planned in .NET, PostgreSQL and SignalR.' }, stack: 'React 19 · Vite · Tailwind v4 · Vaul · Sonner', demo: { kind: 'iframe', url: 'https://real-society-demo.vercel.app', frame: 'phone' }, status: { pt: 'protótipo ao vivo', en: 'live prototype' } },
  { id: 'vilao', name: 'VILAO', tag: { pt: 'Segundo cérebro', en: 'Second brain' }, desc: { pt: 'Segundo cérebro e HUD pessoal 100% local. LLMs rodando na própria máquina com Ollama (qwen2.5 7B) e RAG no AnythingLLM com embeddings bge-m3 sobre um vault Markdown do Obsidian, reindexado a cada 30 min, com dados sensíveis fora do índice. Um agente local em PowerShell monta o plano do dia e o briefing das 7h30 por tarefas agendadas; o HUD em HTML/JS roda em Docker com nginx, com missões gamificadas (XP e sequência), planejamento semanal e módulos arrastáveis com layout persistente. Gravação concorrente da rotina testada sob estresse.', en: 'A fully local second brain and personal HUD. LLMs run on the machine itself with Ollama (qwen2.5 7B), with RAG in AnythingLLM using bge-m3 embeddings over an Obsidian Markdown vault, re-indexed every 30 minutes, with sensitive data kept out of the index. A local PowerShell agent builds the daily plan and the 7:30 briefing via scheduled tasks; the HTML/JS HUD runs in Docker with nginx, with gamified missions (XP and streaks), weekly planning and draggable modules with a persistent layout. Concurrent routine writes were stress-tested.' }, stack: 'Ollama · AnythingLLM · RAG · Docker · nginx · PowerShell', demo: { kind: 'replica', mod: 'vilao' }, status: { pt: 'uso diário', en: 'daily use' } },
  { id: 'clipforge', name: 'ClipForge', tag: { pt: 'Vídeo + IA', en: 'Video + AI' }, desc: { pt: 'Pipeline em .NET que transforma gameplay longo em vídeos curtos: transcrição local na GPU com Whisper.net, escolha dos melhores trechos pela API do Claude com structured outputs (JSON validado por schema) e render vertical 9:16 com FFmpeg, tudo orquestrado por um Worker Service. 21 testes automatizados.', en: 'A .NET pipeline that turns long gameplay into short videos: local GPU transcription with Whisper.net, best-moment selection by the Claude API with structured outputs (schema-validated JSON) and vertical 9:16 rendering with FFmpeg, all orchestrated by a Worker Service. 21 automated tests.' }, stack: '.NET · Whisper.net · Claude API · FFmpeg · Worker Service', demo: { kind: 'replica', mod: 'clipforge' }, status: { pt: 'protótipo · 21 testes', en: 'prototype · 21 tests' } },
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
