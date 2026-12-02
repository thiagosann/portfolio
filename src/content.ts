// Todo o texto do site mora aqui, em PT e EN.
// Itens marcados com "CONFIRMAR" dependem de autorização/checagem antes de ir ao ar.

export type Lang = 'pt' | 'en';
type T = { pt: string; en: string };

export const profile = {
  name: 'Thiago Santana',
  // TODO: preencher antes de publicar
  email: 'thiagosann10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/thiagosantana-dev',
  github: '',
  cv: { pt: '/cv-thiago-santana-pt.pdf', en: '/cv-thiago-santana-en.pdf' },
  location: { pt: 'Crateús-CE, Brasil · remoto (UTC-3)', en: 'Crateús, Brazil · remote (UTC-3)' },
};

export const ui = {
  nav: { work: { pt: 'Cases', en: 'Work' }, engine: { pt: 'Sala de máquinas', en: 'Engine room' }, fund: { pt: 'Fundamentos', en: 'Fundamentals' }, web: { pt: 'Web', en: 'Web' }, lab: { pt: 'Lab', en: 'Lab' }, career: { pt: 'Carreira', en: 'Career' }, contact: { pt: 'Contato', en: 'Contact' } },
  cv: { pt: 'Currículo', en: 'Résumé' },
  available: { pt: 'Disponível para vagas remotas', en: 'Open to remote roles' },
  heroKicker: { pt: 'Backend Engineer · .NET / C# · Fintech · IA aplicada', en: 'Backend Engineer · .NET / C# · Fintech · Applied AI' },
  heroTitleA: { pt: 'Construo sistemas', en: 'I build systems' },
  heroTitleB: { pt: 'que não podem parar.', en: 'that can’t go down.' },
  heroLead: {
    pt: 'Operei o Pix de ponta a ponta em escala de milhões por hora, migrei 130 mil clientes do Banco PAN para a plataforma do BTG Pactual e entrego sistemas completos para empresas reais, usando IA como parte do meu jeito de construir.',
    en: 'I ran Pix end to end at millions of transactions per hour, migrated 130k Banco PAN customers onto BTG Pactual’s platform, and ship complete systems for real businesses, with AI built into how I work.',
  },
  heroCta: { pt: 'Ver os cases', en: 'See the work' },
  sceneCaption: { pt: 'Cada pulso é um Pix. No pico, eram ~550 por segundo.', en: 'Each pulse is a Pix payment. At peak, ~550 per second.' },
  live: { pt: 'ao vivo', en: 'live' },
  workTitle: { pt: 'Cases selecionados', en: 'Selected work' },
  workLead: { pt: 'Do core banking ao sistema instalado no balcão da loja. Clique para abrir o estudo de caso.', en: 'From core banking to a system running at a shop counter. Click to open the case study.' },
  open: { pt: 'Abrir case', en: 'Open case' },
  engineTitle: { pt: 'Sala de máquinas', en: 'Engine room' },
  engineLead: { pt: 'Não é print. É um mini-sistema de Pix rodando no seu navegador: dispare transações e veja passarem pelo broker, pelo banco relacional, pelo banco de documentos, pelo cache e pelas camadas de segurança.', en: 'Not a screenshot. A mini Pix system running in your browser: fire transactions and watch them go through the broker, the relational database, the document store, the cache and the security layers.' },
  engineNote: { pt: 'SQLite real em WebAssembly e consultas na linguagem do MongoDB rodam de verdade aqui. O broker reproduz o modelo do RabbitMQ (exchange topic, bindings, prefetch, ack/nack, retry com backoff e DLQ) em memória, para funcionar sem servidor.', en: 'Real SQLite in WebAssembly and MongoDB-language queries actually run here. The broker reproduces RabbitMQ’s model (topic exchange, bindings, prefetch, ack/nack, retry with backoff and DLQ) in memory, so it works without a server.' },
  fundTitle: { pt: 'Fundamentos', en: 'Fundamentals' },
  fundLead: { pt: 'O que sustenta tudo isso. Cada fundamento com a prova de onde eu usei.', en: 'What holds it all together. Each fundamental with proof of where I used it.' },
  webTitle: { pt: 'Sites no ar', en: 'Live websites' },
  webLead: { pt: 'Sites para negócios locais pela Bravo Home: briefing, design, código, SEO local e publicação. Todos clicáveis.', en: 'Sites for local businesses through Bravo Home: brief, design, code, local SEO and launch. All clickable.' },
  visit: { pt: 'Visitar', en: 'Visit' },
  labTitle: { pt: 'Lab', en: 'Lab' },
  labLead: { pt: 'Produtos, protótipos e ferramentas que construo para mim e para testar ideias.', en: 'Products, prototypes and tools I build for myself and to test ideas.' },
  careerTitle: { pt: 'Trajetória', en: 'Career' },
  stackTitle: { pt: 'Stack', en: 'Stack' },
  educationTitle: { pt: 'Formação', en: 'Education' },
  contactTitleA: { pt: 'Vamos construir', en: 'Let’s build' },
  contactTitleB: { pt: 'algo que não pode parar?', en: 'something that can’t go down.' },
  contactLead: { pt: 'Aberto a vagas de Backend Engineer .NET, remotas, no Brasil e no exterior (CLT, PJ ou contractor).', en: 'Open to remote .NET Backend Engineer roles in Brazil and abroad (full-time or contractor).' },
  close: { pt: 'Fechar', en: 'Close' },
  context: { pt: 'Contexto', en: 'Context' },
  role: { pt: 'Meu papel', en: 'My role' },
  how: { pt: 'Como funciona', en: 'How it works' },
  challenge: { pt: 'O desafio', en: 'The hard part' },
  results: { pt: 'Resultados', en: 'Results' },
  stack: { pt: 'Stack', en: 'Stack' },
  next: { pt: 'Próximo case', en: 'Next case' },
  boot: { pt: ['conectando ao SPI…', 'subindo filas do RabbitMQ…', 'aplicando migrations…', 'aquecendo o cache…', 'sistema no ar.'], en: ['connecting to SPI…', 'starting RabbitMQ queues…', 'running migrations…', 'warming the cache…', 'system online.'] },
  scroll: { pt: 'role', en: 'scroll' },
  talk: { pt: 'VAMOS CONVERSAR', en: 'LET’S TALK' },
  footer: { pt: 'Feito à mão com Vite, three.js e GSAP.', en: 'Handmade with Vite, three.js and GSAP.' },
};

export const ribbons: { a: T; b: T } = {
  a: { pt: 'PIX · 2 MILHÕES POR HORA ✦ BANCO PAN → BTG ✦ 130 MIL CLIENTES MIGRADOS ✦ ZERO PERDA DE DADO ✦ 20+ RELEASES EM PRODUÇÃO ✦ DEV LEAD ✦', en: 'PIX · 2 MILLION PER HOUR ✦ BANCO PAN → BTG ✦ 130K CUSTOMERS MIGRATED ✦ ZERO DATA LOSS ✦ 20+ PRODUCTION RELEASES ✦ DEV LEAD ✦' },
  b: { pt: '.NET 9 ✦ C# ✦ KAFKA ✦ RABBITMQ ✦ POSTGRESQL ✦ DYNAMODB ✦ AWS ✦ DATADOG ✦ MCP ✦ RAG ✦ AGENTES DE IA ✦', en: '.NET 9 ✦ C# ✦ KAFKA ✦ RABBITMQ ✦ POSTGRESQL ✦ DYNAMODB ✦ AWS ✦ DATADOG ✦ MCP ✦ RAG ✦ AI AGENTS ✦' },
};

export const stats: { value: string; label: T }[] = [
  { value: '2M', label: { pt: 'Pix por hora no pico (FitBank)', en: 'Pix payments per hour at peak (FitBank)' } },
  { value: '20+', label: { pt: 'releases em produção num core bancário', en: 'production releases on a core banking system' } },
  { value: '130 mil', label: { pt: 'clientes migrados do PAN para o BTG, zero perda', en: 'customers migrated from PAN to BTG, zero loss' } },
  { value: '130+', label: { pt: 'testes automatizados no sistema da loja', en: 'automated tests in the dealership system' } },
];

export type Case = {
  id: string;
  tag: T;
  title: T;
  org: T;
  year: string;
  summary: T;
  metric: { value: string; label: T };
  accent: string;
  word: T;
  context: T;
  role: T[];
  how: { kind: 'flow'; steps: T[] } | { kind: 'list'; items: T[] };
  challenge: T;
  results: T[];
  stack: string[];
  link?: { href: string; label: T };
};

export const cases: Case[] = [
  {
    id: 'pix',
    tag: { pt: 'Fintech · Core Banking', en: 'Fintech · Core Banking' },
    title: { pt: 'Pix ponta a ponta', en: 'Pix, end to end' },
    org: { pt: 'FitBank · Engenheiro de Software e Dev Lead', en: 'FitBank · Software Engineer & Dev Lead' },
    year: '2023 — 2025',
    summary: {
      pt: 'Dono técnico do ciclo completo do Pix: chaves, Pix In/Out, agendado, recorrente, automático e QR codes, integrado ao Banco Central.',
      en: 'Technical owner of the full Pix lifecycle: keys, Pix in/out, scheduled, recurring, automatic and QR codes, integrated with Brazil’s Central Bank.',
    },
    metric: { value: '2M/h', label: { pt: 'Pix no pico (~550 por segundo)', en: 'Pix at peak (~550 per second)' } },
    accent: '#3ee6c4',
    word: { pt: 'PIX', en: 'PIX' },
    context: {
      pt: 'O Pix é o sistema de pagamentos instantâneos do Brasil: o dinheiro tem que chegar em segundos, 24/7, e qualquer duplicidade ou perda vira prejuízo e problema regulatório. No FitBank, eu era a referência técnica do fluxo inteiro, do cadastro de chaves no DICT à liquidação no SPI.',
      en: 'Pix is Brazil’s instant payment system: money must land in seconds, 24/7, and any duplicate or lost payment becomes a financial and regulatory problem. At FitBank I was the technical reference for the whole flow, from key registration (DICT) to settlement (SPI).',
    },
    role: [
      { pt: 'Desenvolvimento e evolução de Pix In/Out, Agendado, Recorrente, Automático e QR estático/dinâmico', en: 'Built and evolved Pix in/out, scheduled, recurring, automatic and static/dynamic QR' },
      { pt: 'Integração com o SPI e o DICT do Banco Central', en: 'Integration with the Central Bank’s SPI and DICT' },
      { pt: 'Resposta a incidentes em produção e análise de causa raiz', en: 'Production incident response and root-cause analysis' },
      { pt: 'Dev Lead de jul/2024 a abr/2025: decisões técnicas, entregas e ciclo de release, revisão de código e arquitetura e mentoria, sem sair do código', en: 'Dev Lead from Jul 2024 to Apr 2025: technical decisions, delivery and release cycle, code and architecture reviews and mentoring, while still coding' },
    ],
    how: {
      kind: 'flow',
      steps: [
        { pt: 'Requisição com chave de idempotência', en: 'Request with idempotency key' },
        { pt: 'Validação da transação', en: 'Transaction validation' },
        { pt: 'Fila (RabbitMQ) e envio ao SPI', en: 'Queue (RabbitMQ) and send to SPI' },
        { pt: 'Máquina de estados: liquidado, rejeitado ou devolvido', en: 'State machine: settled, rejected or returned' },
        { pt: 'Reconciliação com o Banco Central', en: 'Reconciliation with the Central Bank' },
      ],
    },
    challenge: {
      pt: 'Garantir que um pagamento aconteça exatamente uma vez, mesmo com retentativas, timeouts e mensagens fora de ordem. A base é idempotência em toda a cadeia, estados explícitos para cada transação e reconciliação contínua, para que nenhum centavo fique em estado desconhecido.',
      en: 'Making sure a payment happens exactly once, even with retries, timeouts and out-of-order messages. The answer is idempotency across the chain, explicit states for every transaction and continuous reconciliation, so no cent is ever left in an unknown state.',
    },
    results: [
      { pt: '2 milhões de Pix por hora no pico (~550 por segundo)', en: '2 million Pix payments per hour at peak (~550 per second)' },
      { pt: '20+ releases em produção, quase semanais, as críticas de madrugada', en: '20+ production releases, almost weekly, critical ones overnight' },
      { pt: 'Todo o portfólio de produtos Pix sob a minha responsabilidade técnica', en: 'The whole Pix product line under my technical ownership' },
    ],
    stack: ['C#', '.NET', 'RabbitMQ', 'SQL', 'ASP.NET MVC', 'SPI / DICT'],
  },
  {
    id: 'btg',
    tag: { pt: 'Banco · Migração · Onboarding', en: 'Banking · Migration · Onboarding' },
    title: { pt: 'Migração Banco PAN → BTG', en: 'Banco PAN → BTG migration' },
    org: { pt: 'Grupo BTG Pactual (via Act Digital) · Backend Engineer .NET', en: 'BTG Pactual group (via Act Digital) · .NET Backend Engineer' },
    year: '2025 — 2026',
    summary: {
      pt: 'Time de onboarding que migrou os clientes do Banco PAN para a plataforma do BTG: 130 mil clientes, zero perda de informação. Também entreguei a abertura de contas multimarca e a folha de pagamento para empresas.',
      en: 'Onboarding team that migrated Banco PAN customers onto BTG’s platform: 130k customers, zero data loss. I also shipped multi-brand account opening and a corporate payroll product.',
    },
    metric: { value: '130 mil', label: { pt: 'clientes migrados, zero perda', en: 'customers migrated, zero loss' } },
    accent: '#7aa2ff',
    word: { pt: 'PAN→BTG', en: 'PAN→BTG' },
    context: {
      pt: 'Depois que o BTG adquiriu o Banco PAN, a base de clientes precisava passar para a plataforma do grupo sem perder um único dado e sem parar a operação. Eu atuei no time de onboarding, que cuida da porta de entrada do banco: abertura de contas, documentos e integrações com os outros sistemas.',
      en: 'After BTG acquired Banco PAN, the customer base had to move onto the group platform without losing a single record and without stopping operations. I worked on the onboarding team, which owns the bank’s front door: account opening, documents and integrations with other systems.',
    },
    role: [
      { pt: 'Migração da base de clientes do PAN para a plataforma do grupo: 130 mil clientes, zero perda de informação', en: 'Migrated PAN’s customer base onto the group platform: 130k customers, zero data loss' },
      { pt: 'Abertura de contas multi-tenant: uma plataforma servindo duas marcas, com APIs, armazenamento de documentos e integrações externas', en: 'Multi-tenant account opening: one platform serving two brands, with APIs, document storage and third-party integrations' },
      { pt: 'Maior parte da implementação do produto de folha de pagamento para as empresas clientes do PAN', en: 'Most of the implementation of the payroll product for PAN’s corporate clients' },
      { pt: 'Integrações orientadas a eventos com Kafka, RabbitMQ e GraphQL, com retry e tratamento de falhas nos fluxos críticos', en: 'Event-driven integrations with Kafka, RabbitMQ and GraphQL, with retries and failure handling in critical flows' },
      { pt: 'Ponto focal de IA do time: agentes que liam o test plan do QA (MCP do Azure DevOps), buscavam a massa no banco (DBCode), montavam todos os cenários no Bruno e pré-validavam cada request', en: 'The team’s AI focal point: agents that read the QA test plan (Azure DevOps MCP), fetched fixtures from the database (DBCode), built every scenario in Bruno and pre-validated each request' },
      { pt: 'Referência técnica do time: onboarding de devs novos (ambiente, arquitetura, regras de negócio) e revisão de código', en: 'Go-to technical reference: onboarded new developers (environment, architecture, business rules) and reviewed code' },
    ],
    how: {
      kind: 'list',
      items: [
        { pt: 'Problema: migrar sem perder dado → validação e conferência dos registros migrados, com o cliente ativo na plataforma nova', en: 'Problem: migrate with no data loss → validation and reconciliation of migrated records, with customers live on the new platform' },
        { pt: 'Problema: duas marcas, uma plataforma → abertura de contas multi-tenant, com regras e documentos separados por organização', en: 'Problem: two brands, one platform → multi-tenant account opening with per-organization rules and documents' },
        { pt: 'Problema: integrações que falham → eventos em Kafka/RabbitMQ com retry e tratamento de falhas; AWS (DynamoDB, SNS) e PostgreSQL', en: 'Problem: integrations fail → Kafka/RabbitMQ events with retries and failure handling; AWS (DynamoDB, SNS) and PostgreSQL' },
        { pt: 'Problema: incidentes demorados → IA conectada a logs, traces, PRs e código para achar a mudança que quebrou', en: 'Problem: slow incident triage → AI wired to logs, traces, PRs and code to find the breaking change' },
      ],
    },
    challenge: {
      pt: 'Um incidente podia atravessar três repositórios e várias filas, e a investigação levava dias. Montei um fluxo com o Copilot em modo agente, o servidor MCP do Azure DevOps e o Datadog (APM e traces): o agente cruza o horário do erro nos logs com os PRs e o código e aponta a mudança que quebrou. Num caso real, a causa foi achada em cerca de 15 minutos, atravessando 3 repositórios.',
      en: 'An incident could span three repositories and several queues, and investigations took days. I built a workflow with Copilot agent mode, the Azure DevOps MCP server and Datadog (APM and traces): the agent matches the error time in the logs against PRs and code and points to the breaking change. In one real case the root cause was found in about 15 minutes, across 3 repositories.',
    },
    results: [
      { pt: '130 mil clientes migrados do PAN para o BTG, sem perda de informação', en: '130k customers migrated from PAN to BTG with no data loss' },
      { pt: 'Investigação de incidente de dias para minutos (~15 min em 3 repositórios)', en: 'Incident investigation from days to minutes (~15 min across 3 repositories)' },
      { pt: 'Cenários de teste do QA preparados e pré-validados pelos agentes, sem trabalho manual: só disparar e tirar o print', en: 'QA test scenarios prepared and pre-validated by agents with zero manual work: just fire and screenshot' },
      { pt: 'Abertura de contas servindo duas marcas na mesma plataforma', en: 'Account opening serving two brands on one platform' },
      { pt: 'Folha de pagamento entregue para as empresas clientes', en: 'Payroll product delivered to corporate clients' },
    ],
    stack: ['C#', '.NET', 'AWS', 'DynamoDB', 'SNS', 'PostgreSQL', 'Kafka', 'RabbitMQ', 'GraphQL', 'Datadog', 'Azure DevOps', 'MCP', 'Copilot', 'Bruno', 'DBCode'],
  },
  {
    id: 'motos',
    tag: { pt: 'Sistema · Produto', en: 'System · Product' },
    title: { pt: 'Gestão para lojas de motos', en: 'Motorcycle dealership system' },
    org: { pt: 'Bravo Home · 2 lojas em Crateús-CE', en: 'Bravo Home · 2 dealerships in Crateús, Brazil' }, // nomes dos clientes só com autorização
    year: '2026',
    summary: {
      pt: 'Do papel e da planilha para um sistema completo: estoque, clientes, vendas parceladas, contrato e recibo em PDF, instalado na loja com backup cifrado.',
      en: 'From paper and spreadsheets to a complete system: inventory, customers, installment sales, PDF contracts and receipts, installed in-store with encrypted backups.',
    },
    metric: { value: '18 ms', label: { pt: 'tempo médio da API', en: 'average API latency' } },
    accent: '#ffb547',
    word: { pt: 'MOTOS', en: 'DEALERS' },
    context: {
      pt: 'A loja controlava motos, vendas e promissórias no papel. Fiz o levantamento com o dono, desenhei o sistema e entreguei instalado no computador da loja, com instalador, atualização e rollback. O segundo cliente veio indicado pelo primeiro, e o sistema virou produto.',
      en: 'The shop tracked bikes, sales and promissory notes on paper. I gathered requirements with the owner, designed the system and delivered it installed on the shop’s PC, with installer, updates and rollback. The second client came through the first, and the system became a product.',
    },
    role: [
      { pt: 'Levantamento, plano por tarefas e arquitetura', en: 'Discovery, task plan and architecture' },
      { pt: 'Liderei um time de agentes de IA (backend, front, dados/segurança, QA) e revisei tudo', en: 'Led a team of AI agents (backend, front-end, data/security, QA) and reviewed everything' },
      { pt: 'Testes, instalador Windows e instalação presencial', en: 'Testing, Windows installer and on-site installation' },
    ],
    how: {
      kind: 'list',
      items: [
        { pt: 'API .NET 9 self-contained rodando como serviço do Windows, com SQLite', en: 'Self-contained .NET 9 API running as a Windows service, on SQLite' },
        { pt: 'Front em Preact + TypeScript: 7,5 a 13 KB gzip', en: 'Preact + TypeScript front-end: 7.5 to 13 KB gzipped' },
        { pt: 'Perfis de acesso, auditoria, exclusão lógica e custo oculto para vendedor', en: 'Roles, audit trail, soft delete and cost hidden from sales staff' },
        { pt: 'Documentos cifrados, backup diário cifrado e verificado, restauração por linha de comando', en: 'Encrypted documents, verified encrypted daily backups, CLI restore' },
        { pt: 'Instalador Inno Setup com atualização por cima, backup e rollback', en: 'Inno Setup installer with in-place update, backup and rollback' },
      ],
    },
    challenge: {
      pt: 'A atualização “não pegava” no PC do sócio. A causa era o cache heurístico do navegador no index.html. Resolvi com Cache-Control certo (no-cache no HTML, immutable nos assets versionados), versão exposta no /saude e recarga automática quando front e back divergem.',
      en: 'An update “didn’t stick” on the partner’s PC. The cause was the browser’s heuristic caching of index.html. Fixed with the right Cache-Control (no-cache on HTML, immutable on hashed assets), the version exposed on /health and an automatic reload when front and back disagree.',
    },
    results: [
      { pt: '130+ testes automatizados', en: '130+ automated tests' },
      { pt: 'API com média de ~18 ms (meta: 150 ms); busca em 1.000 clientes ≤150 ms', en: '~18 ms average API latency (target: 150 ms); search over 1,000 customers ≤150 ms' },
      { pt: 'Serviço usa 8,8 MB de memória em repouso', en: 'Service idles at 8.8 MB of memory' },
      { pt: 'Segundo cliente fechado a partir do primeiro', en: 'Second client signed through the first' },
    ],
    stack: ['.NET 9', 'SQLite', 'Preact', 'TypeScript', 'Vite', 'xUnit', 'Inno Setup', 'PowerShell'],
  },
  {
    id: 'aiops',
    tag: { pt: 'IA · Multiagente', en: 'AI · Multi-agent' },
    title: { pt: 'Bravo AI Ops', en: 'Bravo AI Ops' },
    org: { pt: 'Bravo Home · empresa operada por agentes', en: 'Bravo Home · a company run by agents' },
    year: '2026',
    summary: {
      pt: 'Um time de agentes de IA que opera vendas, marketing, financeiro e desenvolvimento de uma empresa real. Nada sai sem o meu OK.',
      en: 'A team of AI agents that runs sales, marketing, finance and development for a real company. Nothing ships without my sign-off.',
    },
    metric: { value: '6', label: { pt: 'agentes especialistas', en: 'specialist agents' } },
    accent: '#c08bff',
    word: { pt: 'AGENTES', en: 'AGENTS' },
    context: {
      pt: 'Tocar uma agência sozinho, com pouco tempo e sem equipe. Em vez de contratar, desenhei uma estrutura em que agentes especializados fazem o trabalho repetitivo e eu fico com as decisões.',
      en: 'Running an agency alone, short on time and without a team. Instead of hiring, I designed a structure where specialist agents do the repetitive work and I keep the decisions.',
    },
    role: [
      { pt: 'Arquitetura Master → líder → agentes', en: 'Master → lead → agents architecture' },
      { pt: 'Agentes de direção, vendas, marketing, operações, financeiro e dev', en: 'Direction, sales, marketing, ops, finance and dev agents' },
      { pt: 'Comandos /proposta, /leads, /sprint, /instagram e fluxos em cadeia', en: '/proposal, /leads, /sprint, /instagram commands and chained flows' },
      { pt: 'Regras de segurança: nada é enviado sem aprovação humana', en: 'Safety rules: nothing is sent without human approval' },
    ],
    how: {
      kind: 'flow',
      steps: [
        { pt: 'Eu peço em linguagem natural', en: 'I ask in plain language' },
        { pt: 'Sessão principal orquestra', en: 'Main session orchestrates' },
        { pt: 'Agentes passam o bastão por arquivo', en: 'Agents hand off through files' },
        { pt: 'Dados reais via MCP (Instagram, pipeline)', en: 'Real data via MCP (Instagram, pipeline)' },
        { pt: 'Rascunho volta para a minha aprovação', en: 'Draft comes back for my approval' },
      ],
    },
    challenge: {
      pt: 'Subagente não chama subagente. Em vez de brigar com a ferramenta, a sessão principal virou orquestradora e cada agente entrega o trabalho num arquivo que o próximo lê: uma “passagem de bastão” simples, auditável e versionada.',
      en: 'Sub-agents can’t call sub-agents. Rather than fight the tool, the main session became the orchestrator and each agent leaves its output in a file the next one reads: a simple, auditable, versioned hand-off.',
    },
    results: [
      { pt: 'Priorização do dia, propostas, calendário de Instagram com dados reais e follow-ups no automático', en: 'Daily priorities, proposals, an Instagram calendar on real data and automatic follow-ups' },
      { pt: 'O mesmo time de agentes construiu o sistema das lojas de motos', en: 'The same agent team built the dealership system' },
    ],
    stack: ['Claude Code', 'Subagentes', 'MCP', 'Windsor.ai', 'Obsidian', 'PowerShell'],
  },
  {
    id: 'pila',
    tag: { pt: 'Ferramenta · LGPD', en: 'Tool · Privacy' },
    title: { pt: 'PILA', en: 'PILA' },
    org: { pt: 'Para um escritório de advocacia', en: 'For a law firm' },
    year: '2026',
    summary: {
      pt: 'Junta centenas de fotos de documentos em PDF direto no navegador, sem limite e sem que nenhum dado saia do computador.',
      en: 'Turns hundreds of document photos into PDFs right in the browser, with no limits and no data ever leaving the computer.',
    },
    metric: { value: '3 min', label: { pt: 'para 700 fotos (332 MB)', en: 'for 700 photos (332 MB)' } },
    accent: '#ff5c8a',
    word: { pt: 'LGPD', en: 'PRIVACY' },
    context: {
      pt: 'O escritório precisava juntar centenas de fotos de documentos de clientes em PDF. As ferramentas online têm limite e mandam os arquivos para servidores de terceiros, o que é um risco de LGPD.',
      en: 'The firm needed to merge hundreds of client document photos into PDFs. Online tools have limits and upload files to third-party servers, which is a privacy (LGPD) risk.',
    },
    role: [{ pt: 'Tudo: produto, UX e código', en: 'Everything: product, UX and code' }],
    how: {
      kind: 'list',
      items: [
        { pt: 'Um único HTML, sem servidor: tudo roda no navegador', en: 'A single HTML file, no server: everything runs in the browser' },
        { pt: 'Leitores de HEIC e TIFF embutidos', en: 'Built-in HEIC and TIFF decoders' },
        { pt: 'PDF A4 único, um por foto ou em .zip; reordenar arrastando', en: 'One A4 PDF, one per photo or a .zip; drag to reorder' },
        { pt: 'Soltar pasta inteira; tamanho e cor configuráveis', en: 'Drop a whole folder; size and color options' },
      ],
    },
    challenge: {
      pt: 'Processar centenas de fotos grandes (inclusive HEIC de iPhone) inteiramente no navegador, sem servidor e sem estourar a memória do computador.',
      en: 'Processing hundreds of large photos (including iPhone HEIC) entirely in the browser, with no server and without running the computer out of memory.',
    },
    results: [
      { pt: '700 fotos (332 MB) em 3 min 11 s, com a CPU 4x mais lenta', en: '700 photos (332 MB) in 3 min 11 s, with a 4x CPU slowdown' },
      { pt: 'Zero byte enviado para a internet', en: 'Zero bytes uploaded' },
    ],
    stack: ['JavaScript', 'HTML', 'HEIC/TIFF', 'Vercel'],
    link: { href: 'https://pila-snowy.vercel.app', label: { pt: 'Testar o PILA', en: 'Try PILA' } },
  },
  {
    id: 'retifica',
    tag: { pt: 'Web · Motion', en: 'Web · Motion' },
    title: { pt: 'Retífica Melhor', en: 'Retífica Melhor' },
    org: { pt: 'Retífica de motores · Crateús-CE', en: 'Engine machine shop · Crateús, Brazil' },
    year: '2026',
    summary: {
      pt: 'Um motor em corte que acelera conforme você rola a página, faíscas em canvas e um orçamento que já chega montado no WhatsApp.',
      en: 'A cutaway engine that revs as you scroll, canvas sparks and a quote request that lands ready in WhatsApp.',
    },
    metric: { value: '4 cil.', label: { pt: 'animados no scroll', en: 'animated on scroll' } },
    accent: '#f5c443',
    word: { pt: 'MOTION', en: 'MOTION' },
    context: {
      pt: 'Uma retífica com 30 anos de mercado que só existia no boca a boca. O site precisava mostrar o ofício e transformar visita em pedido de orçamento.',
      en: 'A 30-year-old machine shop that only lived on word of mouth. The site had to show the craft and turn visits into quote requests.',
    },
    role: [{ pt: 'Briefing, design, código, SEO local e publicação', en: 'Brief, design, code, local SEO and launch' }],
    how: {
      kind: 'list',
      items: [
        { pt: 'Motor em SVG animado com GSAP, sincronizado com a rolagem', en: 'SVG engine animated with GSAP, synced to scroll' },
        { pt: 'Faíscas em canvas 2D', en: 'Sparks on a 2D canvas' },
        { pt: 'Portfólio alimentado por planilha, com filtros', en: 'Spreadsheet-powered portfolio with filters' },
        { pt: 'Orçamento montado na página e enviado ao WhatsApp', en: 'Quote built on the page and sent to WhatsApp' },
      ],
    },
    challenge: {
      pt: 'Fazer o motor parecer mecânico de verdade sem pesar a página: tudo é SVG e canvas, sem vídeo nem WebGL, e o mesmo código de movimento é reaproveitado em outros nichos sem alteração.',
      en: 'Making the engine feel truly mechanical without a heavy page: it’s all SVG and canvas, no video or WebGL, and the motion code is reused across other niches unchanged.',
    },
    results: [
      { pt: 'No ar com domínio próprio (retificamelhor.com.br)', en: 'Live on its own domain (retificamelhor.com.br)' },
      { pt: 'Base do motor de sites por nicho da Bravo', en: 'Basis for Bravo’s niche site engine' },
    ],
    stack: ['Vite', 'GSAP', 'Lenis', 'SVG', 'Canvas', 'JSON-LD', 'Vercel'],
    link: { href: 'https://retificamelhor.com.br', label: { pt: 'Ver o site', en: 'Visit the site' } },
  },
];

export const sites: { name: string; niche: T; href: string; shot: string; note: T }[] = [
  { name: 'Retífica Melhor', niche: { pt: 'Retífica de motores', en: 'Engine machine shop' }, href: 'https://retificamelhor.com.br', shot: '/shots/retifica.jpg', note: { pt: 'Motor em SVG que acelera com a rolagem', en: 'SVG engine that revs with scroll' } },
  { name: 'Romeu Veículos', niche: { pt: 'Revenda de veículos', en: 'Car dealership' }, href: 'https://romeu-veiculos.vercel.app', shot: '/shots/romeu.jpg', note: { pt: 'Garagem, simulador de financiamento e consultores', en: 'Inventory, financing simulator and sales team' } },
  { name: 'Dr. Jeferson Oliveira', niche: { pt: 'Dentista', en: 'Dentist' }, href: 'https://dentistajefersonoliveira.com.br', shot: '/shots/jeferson.jpg', note: { pt: 'Arcada interativa: clique no dente que incomoda', en: 'Interactive dental arch: tap the tooth that hurts' } },
  { name: 'Tec.Net Informática', niche: { pt: 'Assistência técnica', en: 'Computer repair' }, href: 'https://tecnet-informatica.vercel.app', shot: '/shots/tecnet.jpg', note: { pt: 'Diagnóstico em estilo terminal no hero', en: 'Terminal-style diagnosis in the hero' } },
  { name: 'JS Celulares', niche: { pt: 'Assistência e venda', en: 'Phone shop' }, href: 'https://js-celulares.vercel.app', shot: '/shots/jscel.jpg', note: { pt: 'Vitrine editada por planilha + sacola no WhatsApp', en: 'Spreadsheet-driven catalog + WhatsApp cart' } },
  { name: 'Espetaria O Lincinho', niche: { pt: 'Espetaria', en: 'Barbecue restaurant' }, href: 'https://espetaria-olincinho.vercel.app', shot: '/shots/espetaria.jpg', note: { pt: 'Cardápio, espaço e rota', en: 'Menu, venue and directions' } },
  { name: 'Torven', niche: { pt: 'Energia solar', en: 'Solar energy' }, href: 'https://torven-lemon.vercel.app', shot: '/shots/torven.jpg', note: { pt: 'Template Zênite aplicado ao nicho solar', en: 'Zênite template applied to solar' } },
  { name: 'Mariane Alves', niche: { pt: 'Salão de beleza', en: 'Hair salon' }, href: 'https://mariane-deploy.vercel.app', shot: '/shots/mariane.jpg', note: { pt: 'Landing editorial com agendamento no WhatsApp', en: 'Editorial landing with WhatsApp booking' } },
  { name: 'Sertão Burger', niche: { pt: 'Hamburgueria', en: 'Burger place' }, href: 'https://sertao-hamburgueria.vercel.app', shot: '/shots/sertao.jpg', note: { pt: 'Template Shari com fotos reais', en: 'Shari template with real photos' } },
  { name: 'Jander Melo', niche: { pt: 'Fonoaudiologia', en: 'Speech therapy' }, href: 'https://jandermelofono.com.br', shot: '/shots/jander.jpg', note: { pt: 'No ar com domínio próprio', en: 'Live on its own domain' } },
  { name: 'Neném Motos', niche: { pt: 'Loja de motos', en: 'Motorcycle shop' }, href: 'https://nenem-motos.vercel.app', shot: '/shots/nenem.jpg', note: { pt: 'Pronto para vender', en: 'Ready to sell' } },
  { name: 'Caio Medeiros Advocacia', niche: { pt: 'Escritório de advocacia', en: 'Law firm' }, href: 'https://caio-medeiros-advocacia.vercel.app', shot: '/shots/caio.jpg', note: { pt: 'Site + consultoria de processos', en: 'Site + process consulting' } },
  { name: 'Bravo Home', niche: { pt: 'Minha empresa', en: 'My company' }, href: 'https://bravohome.com.br', shot: '/shots/bravo.jpg', note: { pt: 'React + Tailwind + SEO local', en: 'React + Tailwind + local SEO' } },
];

export const lab: { name: string; tag: T; desc: T; stack: string; href?: string; status: T; shot?: string }[] = [
  { name: 'Hélio', tag: { pt: 'CRM solar', en: 'Solar CRM' }, desc: { pt: 'Mapa de clientes de energia solar: cada cliente no mapa da cidade, busca por nome, rua, bairro, CPF ou telefone, e indicadores de kWp instalado e pendências.', en: 'A solar energy customer map: every customer on the city map, search by name, street, district, ID or phone, plus installed kWp and pending jobs.' }, stack: 'Mapa · OpenStreetMap · Overture Buildings', href: 'https://helio-app.vercel.app', status: { pt: 'demo · dados fictícios', en: 'demo · fictitious data' }, shot: '/shots/helio.jpg' },
  { name: 'Forja', tag: { pt: 'Jurídico', en: 'Legal tech' }, desc: { pt: 'Gerador de petições para um escritório de advocacia, com acesso restrito à equipe.', en: 'A petition generator for a law firm, restricted to the firm’s staff.' }, stack: 'Next.js · FastAPI · Vercel', status: { pt: 'uso interno', en: 'internal use' } },
  { name: 'Ficha Capilar', tag: { pt: 'Formulário → PDF', en: 'Form → PDF' }, desc: { pt: 'Ficha de avaliação em 7 etapas para uma clínica de terapia capilar, com pré-visualização do documento, fichas salvas e PDF pronto para imprimir.', en: 'A 7-step assessment form for a hair therapy clinic, with live document preview, saved records and print-ready PDF.' }, stack: 'HTML · JS · PDF', href: 'https://ficha-arima-de-paula.vercel.app', status: { pt: 'no ar', en: 'live' }, shot: '/shots/ficha.jpg' },
  { name: 'VILAO', tag: { pt: 'Segundo cérebro', en: 'Second brain' }, desc: { pt: 'HUD pessoal 100% local com LLMs e RAG: missões diárias gamificadas, planejamento semanal, briefing às 7h30 e sync do vault.', en: 'A fully local personal HUD with LLMs and RAG: gamified daily missions, weekly planning, a 7:30 briefing and vault sync.' }, stack: 'Ollama · RAG · Docker · Obsidian', status: { pt: 'em uso diário', en: 'used daily' } },
  { name: 'ClipForge', tag: { pt: 'Vídeo + IA', en: 'Video + AI' }, desc: { pt: 'Pipeline que transcreve gameplay na GPU, escolhe os melhores trechos com IA e renderiza Shorts verticais.', en: 'A pipeline that transcribes gameplay on the GPU, picks the best moments with AI and renders vertical Shorts.' }, stack: '.NET 9 · Whisper · Claude API · FFmpeg', status: { pt: 'pausado · 21 testes', en: 'paused · 21 tests' } },
  { name: 'Agenda Society', tag: { pt: 'SaaS mobile', en: 'Mobile SaaS' }, desc: { pt: 'Reserva de campo pelo celular, sem cadastro, com painel do dono, horário fixo e confirmação automática para cliente fiel.', en: 'Pitch booking on mobile with no sign-up, an owner panel, recurring slots and auto-confirm for regulars.' }, stack: 'React 19 · Tailwind v4 · ~106 KB gzip', href: 'https://real-society-demo.vercel.app', status: { pt: 'protótipo no ar', en: 'live prototype' } },
  { name: 'Motor de sites', tag: { pt: 'Processo', en: 'Process' }, desc: { pt: 'Templates com movimento (Zênite e Shari) + brief estruturado + tokens: o mesmo código de animação serve vários nichos.', en: 'Motion templates (Zênite and Shari) + structured brief + tokens: the same animation code serves many niches.' }, stack: 'Vite · GSAP · Lenis · Canvas', status: { pt: 'em evolução', en: 'evolving' } },
  { name: 'Placas NFC', tag: { pt: 'Produto físico', en: 'Physical product' }, desc: { pt: 'Placas de avaliação no Google e Wi-Fi por aproximação, com arte gerada em Python que lê o QR de volta antes de imprimir.', en: 'Tap-to-review and Wi-Fi plaques, with art generated in Python that reads its QR back before printing.' }, stack: 'Python · OpenCV · NFC', status: { pt: 'à venda', en: 'on sale' } },
  { name: 'Loja automatizada', tag: { pt: 'IoT', en: 'IoT' }, desc: { pt: 'Automação de uma loja de informática: 8 dispositivos e 4 rotinas. O case virou cliente novo.', en: 'Automation for a computer store: 8 devices and 4 routines. The case brought in a new client.' }, stack: 'Alexa · IR · rotinas', status: { pt: 'entregue', en: 'delivered' } },
];

export const career: { org: string; role: T; period: T; bullets: T[] }[] = [
  {
    org: 'Bravo Home', role: { pt: 'Fundador', en: 'Founder' }, period: { pt: 'jun/2026 — hoje', en: 'Jun 2026 — now' },
    bullets: [{ pt: 'Sistemas sob medida, sites, automação e consultoria para negócios locais, operados com um time de agentes de IA.', en: 'Custom systems, websites, automation and consulting for local businesses, run with a team of AI agents.' }],
  },
  {
    org: 'BTG Pactual', role: { pt: 'Backend Software Engineer .NET (via Act Digital)', en: '.NET Backend Software Engineer (via Act Digital)' }, period: { pt: 'out/2025 — dez/2026', en: 'Oct 2025 — Dec 2026' },
    bullets: [
      { pt: 'Migração de 130 mil clientes do Banco PAN para a plataforma do grupo, sem perda de informação.', en: 'Migrated 130k Banco PAN customers onto the group platform with no data loss.' },
      { pt: 'Abertura de contas multi-tenant para duas marcas e produto de folha de pagamento para empresas.', en: 'Multi-tenant account opening for two brands and a corporate payroll product.' },
      { pt: 'Diagnóstico de incidentes com IA (Copilot + MCP + Datadog): de dias para minutos.', en: 'AI-assisted incident diagnosis (Copilot + MCP + Datadog): from days to minutes.' },
      { pt: 'Ponto focal de IA do time: agentes de QA do test plan ao Bruno, com pré-validação.', en: 'Team AI focal point: QA agents from test plan to Bruno, with pre-flight checks.' },
      { pt: 'Referência técnica: onboarding de devs novos e revisão de código.', en: 'Technical reference: onboarding new developers and code review.' },
    ],
  },
  {
    org: 'FitBank', role: { pt: 'Software Engineer, Core Banking & Pix · Dev Lead', en: 'Software Engineer, Core Banking & Pix · Dev Lead' }, period: { pt: 'set/2023 — set/2025', en: 'Sep 2023 — Sep 2025' },
    bullets: [
      { pt: 'Dono técnico do ciclo completo do Pix, integrado ao SPI e ao DICT do Banco Central.', en: 'Technical owner of the full Pix lifecycle, integrated with the Central Bank’s SPI and DICT.' },
      { pt: 'Pico de 2 milhões de Pix por hora; 20+ releases em produção, as críticas de madrugada.', en: 'Peak of 2 million Pix payments per hour; 20+ production releases, critical ones overnight.' },
      { pt: 'Dev Lead (jul/2024 – abr/2025): decisões técnicas, releases, revisão de arquitetura e mentoria.', en: 'Dev Lead (Jul 2024 – Apr 2025): technical decisions, releases, architecture reviews and mentoring.' },
    ],
  },
  { org: 'JN Moura', role: { pt: 'Suporte', en: 'Support' }, period: { pt: '2023', en: '2023' }, bullets: [] },
  { org: 'Hospital São Lucas', role: { pt: 'Estágio de TI', en: 'IT Intern' }, period: { pt: '2018', en: '2018' }, bullets: [] },
];

export const education: T[] = [
  { pt: 'CST em Análise e Desenvolvimento de Sistemas · UNINTER', en: 'Associate degree in Systems Analysis & Development · UNINTER' },
  { pt: 'Gestão de Sistemas de Informação · UFC (2021–2024)', en: 'Information Systems Management · UFC (2021–2024)' },
  { pt: 'GitHub Copilot · Microsoft (2026)', en: 'GitHub Copilot · Microsoft (2026)' },
  { pt: 'Desenvolvimento Seguro de Software Avançado · Udemy (2026)', en: 'Advanced Secure Software Development · Udemy (2026)' },
  { pt: 'Inglês B2 · EF SET 53/100 · Português nativo', en: 'English B2 · EF SET 53/100 · Native Portuguese' },
];

export const stack: { group: T; items: string[] }[] = [
  { group: { pt: 'Backend', en: 'Backend' }, items: ['C#', '.NET 8/9', 'ASP.NET Core', 'EF Core', 'REST', 'GraphQL', 'Microsserviços', 'TypeScript', 'PowerShell', 'Python'] },
  { group: { pt: 'Bancos de dados', en: 'Databases' }, items: ['PostgreSQL', 'SQL Server', 'SQLite', 'DynamoDB', 'MongoDB'] },
  { group: { pt: 'Mensageria & Cloud', en: 'Messaging & Cloud' }, items: ['Kafka', 'RabbitMQ', 'AWS SNS', 'AWS', 'Docker', 'Azure DevOps CI/CD', 'Vercel'] },
  { group: { pt: 'Observabilidade', en: 'Observability' }, items: ['Datadog APM', 'Traces', 'Monitores', 'Causa raiz'] },
  { group: { pt: 'Pagamentos', en: 'Payments' }, items: ['Pix', 'SPI', 'DICT', 'Core banking', 'Idempotência', 'Reconciliação'] },
  { group: { pt: 'IA aplicada', en: 'Applied AI' }, items: ['Agentes LLM', 'MCP', 'RAG', 'Structured outputs', 'Claude API', 'Claude Code', 'Copilot agente', 'Ollama', 'Whisper'] },
  { group: { pt: 'Front-end', en: 'Front-end' }, items: ['React', 'Preact', 'Next.js', 'Vite', 'GSAP', 'three.js', 'Tailwind'] },
  { group: { pt: 'Qualidade & entrega', en: 'Quality & delivery' }, items: ['xUnit', 'Testes automatizados', 'Code review', 'Inno Setup', 'Releases com rollback'] },
];

export const fundamentals: { title: T; text: T; proof: T[]; tech: string }[] = [
  {
    title: { pt: 'Bancos de dados', en: 'Databases' },
    text: { pt: 'Modelo dados para que o estado do dinheiro nunca fique ambíguo: transações com estado explícito, chaves únicas para idempotência, auditoria e exclusão lógica.', en: 'I model data so the state of money is never ambiguous: transactions with explicit states, unique keys for idempotency, audit trails and soft deletes.' },
    proof: [
      { pt: 'Migração de 130 mil clientes do PAN sem perda de informação (PostgreSQL, DynamoDB)', en: 'Migrated 130k PAN customers with no data loss (PostgreSQL, DynamoDB)' },
      { pt: 'Pix em SQL no FitBank, no pico de 2 milhões de transações por hora', en: 'Pix on SQL at FitBank, peaking at 2 million transactions per hour' },
      { pt: 'SQLite em produção na loja: auditoria, documentos cifrados, backup diário cifrado e verificado, busca em 1.000 clientes ≤150 ms', en: 'SQLite in production at the shop: audit trail, encrypted documents, verified encrypted daily backups, search over 1,000 customers ≤150 ms' },
    ],
    tech: 'PostgreSQL · SQL Server · SQLite · DynamoDB · MongoDB · EF Core',
  },
  {
    title: { pt: 'Mensageria e eventos', en: 'Messaging & events' },
    text: { pt: 'Sistemas que conversam por eventos, aguentam falha e não processam nada duas vezes.', en: 'Systems that talk through events, survive failures and never process anything twice.' },
    proof: [
      { pt: 'RabbitMQ no core do Pix (FitBank)', en: 'RabbitMQ at the core of Pix (FitBank)' },
      { pt: 'Kafka, RabbitMQ e SNS com retry e tratamento de falhas nos fluxos críticos do BTG', en: 'Kafka, RabbitMQ and SNS with retries and failure handling in BTG’s critical flows' },
    ],
    tech: 'RabbitMQ · Kafka · AWS SNS · retry · DLQ',
  },
  {
    title: { pt: 'Pagamentos e consistência', en: 'Payments & consistency' },
    text: { pt: 'Pagamento acontece exatamente uma vez: idempotência, máquina de estados e reconciliação com o Banco Central.', en: 'A payment happens exactly once: idempotency, state machines and reconciliation with the Central Bank.' },
    proof: [
      { pt: 'Dono técnico do Pix de ponta a ponta: DICT, In/Out, Agendado, Recorrente, Automático, QR', en: 'Technical owner of Pix end to end: DICT, in/out, scheduled, recurring, automatic, QR' },
      { pt: 'Folha de pagamento para empresas no BTG/PAN', en: 'Corporate payroll at BTG/PAN' },
    ],
    tech: 'Pix · SPI · DICT · idempotência · reconciliação',
  },
  {
    title: { pt: 'Arquitetura', en: 'Architecture' },
    text: { pt: 'Microsserviços quando faz sentido, monólito bem feito quando não faz. Multi-tenant, APIs e integrações externas.', en: 'Microservices when they make sense, a well-built monolith when they don’t. Multi-tenancy, APIs and third-party integrations.' },
    proof: [
      { pt: 'Abertura de contas servindo duas marcas na mesma plataforma', en: 'Account opening serving two brands on one platform' },
      { pt: 'Sistema da loja como serviço Windows self-contained de 8,8 MB em repouso', en: 'Shop system as a self-contained Windows service idling at 8.8 MB' },
    ],
    tech: 'Microsserviços · multi-tenant · REST · GraphQL',
  },
  {
    title: { pt: 'Cache e performance', en: 'Caching & performance' },
    text: { pt: 'Medir antes de otimizar. Cache só onde ele se paga, com invalidação pensada desde o início.', en: 'Measure before optimizing. Cache only where it pays off, with invalidation designed from day one.' },
    proof: [
      { pt: 'API da loja com média de 18 ms (meta 150 ms) e front de 7–13 KB gzip', en: 'Shop API averaging 18 ms (target 150 ms) and a 7–13 KB gzipped front-end' },
      { pt: 'Bug de atualização resolvido com Cache-Control certo e assets imutáveis versionados', en: 'Update bug fixed with the right Cache-Control and immutable hashed assets' },
    ],
    tech: 'Cache-aside · TTL · HTTP caching · profiling',
  },
  {
    title: { pt: 'Segurança e LGPD', en: 'Security & privacy' },
    text: { pt: 'Menor privilégio, dado sensível cifrado e nada sai sem necessidade.', en: 'Least privilege, sensitive data encrypted, nothing leaves without a reason.' },
    proof: [
      { pt: 'Perfis de acesso, bloqueio de login, auditoria e custo oculto para vendedor', en: 'Roles, login lockout, audit trail and cost hidden from sales staff' },
      { pt: 'PILA: 700 fotos de documentos em PDF sem um byte sair do computador', en: 'PILA: 700 document photos to PDF without a byte leaving the computer' },
      { pt: 'Painel interno tirado da internet por segurança', en: 'Internal dashboard taken off the internet for security' },
    ],
    tech: 'Criptografia · RBAC · auditoria · LGPD',
  },
  {
    title: { pt: 'Observabilidade e incidentes', en: 'Observability & incidents' },
    text: { pt: 'Quando quebra em produção, achar a causa rápido é tão importante quanto não quebrar.', en: 'When production breaks, finding the cause fast matters as much as not breaking it.' },
    proof: [
      { pt: 'Incidentes do Pix em produção, releases críticas de madrugada', en: 'Pix production incidents, critical releases overnight' },
      { pt: 'Diagnóstico com IA + Datadog: de dias para ~15 minutos', en: 'AI + Datadog diagnosis: from days to ~15 minutes' },
    ],
    tech: 'Datadog APM · traces · monitores',
  },
  {
    title: { pt: 'Qualidade e entrega', en: 'Quality & delivery' },
    text: { pt: 'Testes automatizados, release pequena e frequente, e sempre um caminho de volta.', en: 'Automated tests, small frequent releases, and always a way back.' },
    proof: [
      { pt: '130+ testes no sistema da loja; 21 no ClipForge', en: '130+ tests in the shop system; 21 in ClipForge' },
      { pt: 'Instalador com atualização por cima, backup e rollback', en: 'Installer with in-place update, backup and rollback' },
    ],
    tech: 'xUnit · Azure DevOps CI/CD · Inno Setup',
  },
  {
    title: { pt: 'IA aplicada', en: 'Applied AI' },
    text: { pt: 'IA como parte da engenharia, com regra escrita e aprovação humana.', en: 'AI as part of engineering, with written rules and human approval.' },
    proof: [
      { pt: 'Ponto focal de IA no time do BTG: agente de QA do test plan ao Bruno, com pré-validação', en: 'AI focal point on the BTG team: a QA agent from test plan to Bruno, with pre-flight checks' },
      { pt: 'Time de agentes que opera a Bravo e construiu o sistema da loja', en: 'An agent team that runs Bravo and built the shop system' },
      { pt: 'LLM local com RAG (VILAO) e pipeline Whisper + Claude (ClipForge)', en: 'Local LLM with RAG (VILAO) and a Whisper + Claude pipeline (ClipForge)' },
    ],
    tech: 'Agentes · MCP · RAG · Claude · Copilot · Ollama',
  },
  {
    title: { pt: 'Liderança técnica', en: 'Technical leadership' },
    text: { pt: 'Liderei com e sem o cargo: decisão técnica, revisão, mentoria e o cliente na mesa.', en: 'I’ve led with and without the title: technical decisions, reviews, mentoring and the client at the table.' },
    proof: [
      { pt: 'Dev Lead da infraestrutura Pix no FitBank', en: 'Dev Lead on Pix infrastructure at FitBank' },
      { pt: 'Referência técnica e onboarding de devs no BTG', en: 'Technical reference and developer onboarding at BTG' },
      { pt: 'Levantamento com o dono e instalação presencial nos clientes da Bravo', en: 'Discovery with owners and on-site installs for Bravo clients' },
    ],
    tech: 'Dev Lead · code review · mentoria',
  },
];
