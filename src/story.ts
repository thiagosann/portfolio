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
  photoSlot: { portrait: { pt: 'Sua foto aqui · retrato', en: 'Your photo here · portrait' }, work: { pt: 'Sua foto aqui · trabalhando', en: 'Your photo here · at work' }, client: { pt: 'Sua foto aqui · num cliente', en: 'Your photo here · on site' } },
  chapter: { pt: 'Capítulo', en: 'Chapter' },

  prologue: {
    place: { pt: 'Crateús, Ceará · 5°10′S 40°40′W', en: 'Crateús, Ceará, Brazil · 5°10′S 40°40′W' },
    role: { pt: 'Backend Engineer .NET · Fintech · IA aplicada', en: 'Backend Engineer .NET · Fintech · Applied AI' },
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
    title: { pt: 'Hoje eu trabalho assim.', en: 'This is how I work today.' },
    body: {
      pt: 'Backend .NET sênior em sistemas financeiros que não podem parar. Arquitetura orientada a eventos, banco de dados, observabilidade e IA no centro do fluxo: meus agentes testam, investigam incidente e preparam entrega. Se uma tarefa precisa ser feita na mão mais de duas vezes, ela já virou candidata a automação.',
      en: 'Senior .NET backend engineer for financial systems that can’t go down. Event-driven architecture, databases, observability and AI at the center of the workflow: my agents test, investigate incidents and prepare deliveries. If a task has to be done by hand more than twice, it’s already a candidate for automation.',
    },
    hint: { pt: 'Esse é o meu setup. Passa o mouse: tem coisa escondida aqui.', en: 'This is my setup. Hover around: there’s stuff hidden here.' },
    skills: [
      { k: '.NET 9 · C#', v: { pt: 'APIs, workers e microsserviços', en: 'APIs, workers and microservices' } },
      { k: 'Pix · core banking', v: { pt: '2M transações/hora no pico', en: '2M transactions/hour at peak' } },
      { k: 'Kafka · RabbitMQ', v: { pt: 'eventos com retry e DLQ', en: 'events with retry and DLQ' } },
      { k: 'PostgreSQL · DynamoDB', v: { pt: '130 mil clientes migrados, zero perda', en: '130k customers migrated, zero loss' } },
      { k: 'Datadog · Azure DevOps', v: { pt: 'causa raiz de dias para minutos', en: 'root cause from days to minutes' } },
      { k: 'Agentes · MCP', v: { pt: 'ponto focal de IA do time no BTG', en: 'the team’s AI focal point at BTG' } },
    ],
  },

  scale: {
    n: '02',
    kicker: { pt: 'A escala · FitBank · 2023 — 2025', en: 'Scale · FitBank · 2023 — 2025' },
    title: { pt: '2 milhões de Pix por hora.', en: '2 million Pix payments an hour.' },
    body: {
      pt: 'Fui dono técnico do Pix de ponta a ponta: chaves, Pix In/Out, agendado, recorrente, automático e QR, ligado ao Banco Central. Mais de 20 releases em produção, as críticas de madrugada. E Dev Lead do time, sem sair do código.',
      en: 'I was the technical owner of Pix end to end: keys, Pix in/out, scheduled, recurring, automatic and QR, wired to the Central Bank. 20+ production releases, the critical ones overnight. And Dev Lead of the team, still writing code.',
    },
    counter: { pt: 'Pix liquidados nesta visita', en: 'Pix settled during this visit' },
    peak: { pt: '~550 por segundo no pico', en: '~550 per second at peak' },
  },

  bridge: {
    n: '03',
    kicker: { pt: 'A travessia · BTG Pactual · 2025 — 2026', en: 'The crossing · BTG Pactual · 2025 — 2026' },
    title: { pt: '130 mil clientes. Zero perdidos.', en: '130,000 customers. Zero lost.' },
    body: {
      pt: 'Quando o BTG trouxe o Banco PAN para dentro do grupo, a base de clientes precisava atravessar sem perder um registro. Eu estava no time de onboarding: abertura de contas para duas marcas na mesma plataforma, folha de pagamento para empresas e integrações com Kafka e RabbitMQ.',
      en: 'When BTG brought Banco PAN into the group, the customer base had to cross over without losing a single record. I was on the onboarding team: account opening for two brands on one platform, a corporate payroll product and Kafka/RabbitMQ integrations.',
    },
    migrated: { pt: 'migrados', en: 'migrated' },
    lost: { pt: 'perdidos', en: 'lost' },
    incT: { pt: 'Incidente atravessando 3 repositórios', en: 'Incident spanning 3 repositories' },
    qaBtn: { pt: 'Ver o agente de QA em ação', en: 'Watch the QA agent in action' },
    qaLine: { pt: 'E eu era o ponto focal de IA do time: meus agentes liam o test plan do QA, buscavam a massa no banco, montavam os cenários no Bruno e pré-validavam tudo. Eu só disparava e tirava o print.', en: 'And I was the team’s AI focal point: my agents read the QA test plan, fetched fixtures from the database, built the scenarios in Bruno and pre-validated everything. I just fired them and took the screenshot.' },
    incB: { pt: 'Copilot em modo agente + MCP do Azure DevOps + Datadog: cruza o horário do erro com PRs e código. Antes: dias. Depois: ~15 minutos.', en: 'Copilot agent mode + Azure DevOps MCP + Datadog: matches the error time against PRs and code. Before: days. After: ~15 minutes.' },
  },

  home: {
    n: '04',
    kicker: { pt: 'O retorno · Bravo Home · 2026', en: 'The return · Bravo Home · 2026' },
    title: { pt: 'Aí eu levei isso de volta pra casa.', en: 'Then I brought it all back home.' },
    body: {
      pt: 'Fundei a Bravo Home em Crateús. A mesma engenharia de banco, agora no balcão da loja: sistema de gestão para lojas de motos, 13 sites no ar, automação de comércio, placas NFC e uma empresa operada por um time de agentes de IA. Cada prédio que acende aí atrás é um cliente.',
      en: 'I founded Bravo Home in Crateús. The same banking-grade engineering, now at the shop counter: a management system for motorcycle dealers, 13 live websites, store automation, NFC plaques and a company run by a team of AI agents. Every building lighting up back there is a client.',
    },
    projects: { pt: 'Projetos · teste aqui mesmo', en: 'Projects · try them right here' },
    projectsLead: { pt: 'Cada projeto tem demo dentro do card. Os que estão no ar abrem ao vivo; os locais ou privados ganharam uma réplica com dados fictícios.', en: 'Every project has a demo inside its card. Live ones open for real; local or private ones get a replica with fictitious data.' },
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
  { id: 'motos', name: 'Gestão para lojas de motos', tag: { pt: 'Sistema · em produção', en: 'System · in production' }, desc: { pt: 'Do papel ao sistema: estoque, vendas parceladas, recibo e promissórias. 130+ testes, API em 18 ms.', en: 'From paper to system: inventory, installment sales, receipts and promissory notes. 130+ tests, 18 ms API.' }, stack: '.NET 9 · SQLite · Preact', demo: { kind: 'replica', mod: 'pdv' }, status: { pt: '2 clientes', en: '2 clients' } },
  { id: 'aiops', name: 'Bravo AI Ops', tag: { pt: 'IA · multiagente', en: 'AI · multi-agent' }, desc: { pt: 'Um time de agentes que opera vendas, marketing, financeiro e dev de uma empresa real. Nada sai sem o meu OK.', en: 'An agent team running sales, marketing, finance and dev for a real company. Nothing ships without my OK.' }, stack: 'Claude Code · MCP · subagentes', demo: { kind: 'replica', mod: 'aiops' }, status: { pt: 'em uso', en: 'in use' } },
  { id: 'qa', name: 'Agente de QA', tag: { pt: 'IA · BTG', en: 'AI · BTG' }, desc: { pt: 'Test plan → massa no banco → cenários no Bruno → pré-validação. 11 cenários prontos sem manualidade.', en: 'Test plan → DB fixtures → Bruno scenarios → pre-flight. 11 scenarios ready with zero manual work.' }, stack: 'MCP · DBCode · Bruno', demo: { kind: 'replica', mod: 'qa' }, status: { pt: 'usado no BTG', en: 'used at BTG' } },
  { id: 'helio', name: 'Hélio', tag: { pt: 'CRM solar', en: 'Solar CRM' }, desc: { pt: 'Mapa de clientes de energia solar com busca e indicadores de kWp instalado.', en: 'A solar customer map with search and installed-kWp metrics.' }, stack: 'Mapa · OSM · Overture', demo: { kind: 'iframe', url: 'https://helio-app.vercel.app', frame: 'browser' }, status: { pt: 'demo ao vivo', en: 'live demo' } },
  { id: 'agenda', name: 'Agenda Society', tag: { pt: 'SaaS mobile', en: 'Mobile SaaS' }, desc: { pt: 'Reserva de campo pelo celular, sem cadastro, com painel do dono.', en: 'Pitch booking on mobile, no sign-up, with an owner panel.' }, stack: 'React 19 · Tailwind v4', demo: { kind: 'iframe', url: 'https://real-society-demo.vercel.app', frame: 'phone' }, status: { pt: 'protótipo ao vivo', en: 'live prototype' } },
  { id: 'vilao', name: 'VILAO', tag: { pt: 'Segundo cérebro', en: 'Second brain' }, desc: { pt: 'HUD pessoal 100% local com LLM e RAG: missões, XP, sequência e briefing das 7h30.', en: 'A fully local personal HUD with LLM and RAG: missions, XP, streaks and a 7:30 briefing.' }, stack: 'Ollama · RAG · Docker', demo: { kind: 'replica', mod: 'vilao' }, status: { pt: 'uso diário', en: 'daily use' } },
  { id: 'clipforge', name: 'ClipForge', tag: { pt: 'Vídeo + IA', en: 'Video + AI' }, desc: { pt: 'Transcreve gameplay, a IA escolhe os melhores momentos e renderiza Shorts verticais.', en: 'Transcribes gameplay, AI picks the best moments and renders vertical Shorts.' }, stack: '.NET 9 · Whisper · Claude · FFmpeg', demo: { kind: 'replica', mod: 'clipforge' }, status: { pt: 'protótipo · 21 testes', en: 'prototype · 21 tests' } },
  { id: 'forja', name: 'Forja', tag: { pt: 'Jurídico', en: 'Legal tech' }, desc: { pt: 'Gerador de petições para um escritório de advocacia.', en: 'A petition generator for a law firm.' }, stack: 'Next.js · FastAPI', demo: { kind: 'replica', mod: 'forja' }, status: { pt: 'uso interno', en: 'internal use' } },
  { id: 'nfc', name: 'Placas NFC', tag: { pt: 'Produto físico', en: 'Physical product' }, desc: { pt: 'Arte gerada por código que lê o próprio QR de volta antes de imprimir. QR de Pix nunca é inventado.', en: 'Code-generated art that reads its own QR back before printing. A Pix QR is never made up.' }, stack: 'Python · OpenCV · BR Code', demo: { kind: 'real', mod: 'nfc' }, status: { pt: 'à venda', en: 'on sale' } },
  { id: 'iot', name: 'Loja automatizada', tag: { pt: 'IoT', en: 'IoT' }, desc: { pt: 'Loja de informática no automático: 8 dispositivos, 4 rotinas, tudo por voz.', en: 'A computer store on autopilot: 8 devices, 4 routines, all by voice.' }, stack: 'Alexa · IR · rotinas', demo: { kind: 'replica', mod: 'iot' }, status: { pt: 'entregue', en: 'delivered' } },
  { id: 'ficha', name: 'Ficha Capilar', tag: { pt: 'Formulário → PDF', en: 'Form → PDF' }, desc: { pt: 'Avaliação em 7 etapas com pré-visualização e PDF pronto para imprimir.', en: 'A 7-step assessment with live preview and print-ready PDF.' }, stack: 'HTML · JS · PDF', demo: { kind: 'iframe', url: 'https://ficha-arima-de-paula.vercel.app', frame: 'browser' }, status: { pt: 'no ar', en: 'live' } },
  { id: 'pila', name: 'PILA', tag: { pt: 'Ferramenta · LGPD', en: 'Tool · Privacy' }, desc: { pt: '700 fotos de documentos em PDF em ~3 min, sem um byte sair do computador.', en: '700 document photos to PDF in ~3 min, without a byte leaving the computer.' }, stack: 'JavaScript · HEIC/TIFF', demo: { kind: 'link', url: 'https://pila-snowy.vercel.app', shot: '/shots/pila.jpg' }, status: { pt: 'no ar', en: 'live' } },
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
    { icon: '▦', name: { pt: 'Sites', en: 'Websites' }, does: { pt: 'Do briefing ao deploy: estrutura, texto, movimento e SEO local, em cima do motor de sites da Bravo.', en: 'From brief to deploy: structure, copy, motion and local SEO, on top of Bravo’s site engine.' }, tools: 'Vite · GSAP · Vercel' },
    { icon: '✦', name: { pt: 'Vendas e propostas', en: 'Sales & proposals' }, does: { pt: 'Prioriza leads, monta proposta e orçamento e agenda os follow-ups.', en: 'Prioritizes leads, drafts proposals and quotes, schedules follow-ups.' }, tools: 'pipeline · /proposta · /leads' },
    { icon: '✓', name: { pt: 'QA', en: 'QA' }, does: { pt: 'Lê o test plan no Azure DevOps, busca a massa no banco, monta os cenários no Bruno e pré-valida cada request. Usado no dia a dia no BTG.', en: 'Reads the test plan in Azure DevOps, fetches fixtures from the database, builds the scenarios in Bruno and pre-validates every request. Used daily at BTG.' }, tools: 'MCP Azure DevOps · DBCode · Bruno' },
    { icon: '{ }', name: { pt: 'Dev', en: 'Dev' }, does: { pt: 'Time de backend, front, dados/segurança e QA que construiu o sistema das lojas de motos comigo revisando.', en: 'A backend, front-end, data/security and QA crew that built the dealership system, with me reviewing.' }, tools: 'Claude Code · subagentes' },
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
    { k: { pt: 'Sites · Bravo', en: 'Websites · Bravo' }, first: { pt: 'Escrevi o motor de movimento num site.', en: 'I wrote the motion engine for one site.' }, then: { pt: 'Nos nichos seguintes, zero arquivos de animação alterados. Só o conteúdo muda.', en: 'On the next niches, zero animation files changed. Only the content changes.' } },
  ],
};
