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
  cv: { pt: '/cv-thiago-santana-pt.pdf?v=20261207a', en: '/cv-thiago-santana-en.pdf?v=20261207a' },
  location: { pt: 'Crateús-CE, Brasil · remoto (UTC-3)', en: 'Crateús, Brazil · remote (UTC-3)' },
};

export const ui = {
  nav: { work: { pt: 'Cases', en: 'Work' }, engine: { pt: 'Sala de máquinas', en: 'Engine room' }, fund: { pt: 'Fundamentos', en: 'Fundamentals' }, web: { pt: 'Web', en: 'Web' }, lab: { pt: 'Lab', en: 'Lab' }, career: { pt: 'Carreira', en: 'Career' }, contact: { pt: 'Contato', en: 'Contact' } },
  cv: { pt: 'Currículo', en: 'Résumé' },
  available: { pt: 'Disponível para vagas remotas', en: 'Open to remote roles' },
  heroKicker: { pt: 'Engenheiro de Software Sênior · C#/.NET · Microsserviços · AWS', en: 'Senior Software Engineer · C#/.NET · Microservices · AWS' },
  heroTitleA: { pt: 'Construo sistemas', en: 'I build systems' },
  heroTitleB: { pt: 'que não podem parar.', en: 'that can’t go down.' },
  heroLead: {
    pt: 'Engenheiro de Software Sênior com cerca de 3 anos e meio em sistemas financeiros críticos de alto volume. Pix de ponta a ponta no pico de 2 milhões por hora, migração de 28 milhões de clientes do Banco PAN para o BTG Pactual sem perda de dados, e IA aplicada no dia a dia da engenharia.',
    en: 'Senior Software Engineer with about three and a half years on high-volume, mission-critical financial systems. Pix end to end at a peak of 2 million per hour, the migration of 28 million Banco PAN customers to BTG Pactual with zero data loss, and AI built into day-to-day engineering.',
  },
  heroCta: { pt: 'Ver os cases', en: 'See the work' },
  sceneCaption: { pt: 'Cada pulso é um Pix. No pico, eram ~550 por segundo.', en: 'Each pulse is a Pix payment. At peak, ~550 per second.' },
  live: { pt: 'ao vivo', en: 'live' },
  workTitle: { pt: 'Cases selecionados', en: 'Selected work' },
  workLead: { pt: 'Do core banking ao sistema instalado no balcão da loja. Clique para abrir o estudo de caso.', en: 'From core banking to a system running at a shop counter. Click to open the case study.' },
  open: { pt: 'Abrir case', en: 'Open case' },
  engineTitle: { pt: 'Sala de máquinas', en: 'Engine room' },
  engineLead: { pt: 'Não é print. É um mini-sistema de Pix rodando no seu navegador: dispare transações e veja passarem pelo broker, pelo banco relacional, pelo banco de documentos, pelo cache e pelas camadas de segurança.', en: 'Not a screenshot. A mini Pix system running in your browser: fire transactions and watch them go through the broker, the relational database, the document store, the cache and the security layers.' },
  engineNote: { pt: 'SQLite real em WebAssembly e consultas na linguagem do MongoDB rodam de verdade aqui. O fluxo segue o Pix: reserva de saldo, EndToEndId, máquina de estados, outbox transacional, consulta antes de reenviar e razão com conciliação. O broker reproduz o modelo do RabbitMQ (exchange topic, prefetch, ack/nack, fila de retry com TTL e DLQ) em memória, para funcionar sem servidor. Revisado pela equipe de agentes do meu projeto de Pix.', en: 'Real SQLite in WebAssembly and MongoDB-language queries actually run here. The flow follows Pix: balance holds, EndToEndId, a state machine, a transactional outbox, query-before-resend and a reconciled ledger. The broker reproduces RabbitMQ’s model (topic exchange, prefetch, ack/nack, a TTL retry queue and DLQ) in memory, so it works without a server. Reviewed by the agent team of my Pix project.' },
  fundTitle: { pt: 'Fundamentos', en: 'Fundamentals' },
  fundLead: { pt: 'O que sustenta tudo isso. Cada fundamento com a prova de onde eu usei.', en: 'What holds it all together. Each fundamental with proof of where I used it.' },
  webTitle: { pt: 'Sites no ar', en: 'Live websites' },
  webLead: { pt: 'Front-end com movimento, SEO local e deploy na Vercel. Todos no ar e clicáveis.', en: 'Motion-driven front-ends, local SEO and Vercel deploys. All live and clickable.' },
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
  a: { pt: 'PIX · 2 MILHÕES POR HORA ✦ BANCO PAN → BTG ✦ 28 MILHÕES DE CLIENTES MIGRADOS ✦ ZERO PERDA DE DADO ✦ 50+ RELEASES EM PRODUÇÃO ✦ TECH LEAD ✦', en: 'PIX · 2 MILLION PER HOUR ✦ BANCO PAN → BTG ✦ 28 MILLION CUSTOMERS MIGRATED ✦ ZERO DATA LOSS ✦ 50+ PRODUCTION RELEASES ✦ TECH LEAD ✦' },
  b: { pt: 'C# ✦ .NET ✦ MICROSSERVIÇOS ✦ RABBITMQ ✦ AWS SQS/SNS ✦ POSTGRESQL ✦ REDIS ✦ KUBERNETES ✦ DATADOG ✦ MCP ✦ AGENTES DE IA ✦', en: 'C# ✦ .NET ✦ MICROSERVICES ✦ RABBITMQ ✦ AWS SQS/SNS ✦ POSTGRESQL ✦ REDIS ✦ KUBERNETES ✦ DATADOG ✦ MCP ✦ AI AGENTS ✦' },
};

export const stats: { value: string; label: T }[] = [
  { value: '28 mi', label: { pt: 'clientes migrados do PAN para o BTG, zero perda', en: 'customers migrated from PAN to BTG, zero loss' } },
  { value: '2M', label: { pt: 'Pix por hora no pico (Fits 450 / FitBank)', en: 'Pix payments per hour at peak (Fits 450 / FitBank)' } },
  { value: '50+', label: { pt: 'releases do Pix em produção', en: 'Pix production releases' } },
  { value: '-90%', label: { pt: 'no tempo de investigação de incidentes, com agentes de IA', en: 'incident investigation time, with AI agents' } },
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
    org: { pt: 'Fits 450 (FitBank) · Engenheiro de Software e Tech Lead', en: 'Fits 450 (FitBank) · Software Engineer & Tech Lead' },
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
      { pt: 'Tech Lead de jul/2024 a abr/2025, liderando 3 desenvolvedores: refinamento com arquitetos e POs, ciclo de releases, code review e mentoria, sem sair do código', en: 'Tech Lead from Jul 2024 to Apr 2025, leading 3 developers: refinement with architects and POs, release cycle, code review and mentoring, still writing code' },
      { pt: 'Adequações regulatórias do Banco Central entregues dentro do prazo', en: 'Central Bank regulatory changes delivered on schedule' },
      { pt: 'Microsserviços C#/.NET com RabbitMQ, MongoDB, MySQL, Redis, Docker e Kubernetes', en: 'C#/.NET microservices with RabbitMQ, MongoDB, MySQL, Redis, Docker and Kubernetes' },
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
      { pt: '50+ releases do Pix em produção, em ritmo praticamente semanal', en: '50+ Pix production releases, at an almost weekly pace' },
      { pt: 'Pix Automático e o ciclo completo do Pix disponibilizados como produtos comercializados pela empresa', en: 'Pix Automático and the full Pix lifecycle shipped as products the company sells' },
      { pt: 'Todo o portfólio de produtos Pix sob a minha responsabilidade técnica', en: 'The whole Pix product line under my technical ownership' },
    ],
    stack: ['C#', '.NET', 'RabbitMQ', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'Kubernetes', 'SPI / DICT'],
  },
  {
    id: 'btg',
    tag: { pt: 'Banco · Migração · Onboarding', en: 'Banking · Migration · Onboarding' },
    title: { pt: 'Migração Banco PAN → BTG', en: 'Banco PAN → BTG migration' },
    org: { pt: 'act digital (alocado no BTG Pactual) · Engenheiro de Software Sênior', en: 'act digital (allocated to BTG Pactual) · Senior Software Engineer' },
    year: '2025 → hoje',
    word: { pt: 'PAN→BTG', en: 'PAN→BTG' },
    summary: {
      pt: 'Time de abertura de contas e onboarding na migração de 28 milhões de clientes do Banco PAN para o BTG Pactual: zero perda de dados e entrega de 1 a 2 semanas antes do prazo.',
      en: 'Account opening and onboarding team on the migration of 28 million Banco PAN customers to BTG Pactual: zero data loss, delivered 1 to 2 weeks ahead of schedule.',
    },
    metric: { value: '28 mi', label: { pt: 'clientes migrados, zero perda', en: 'customers migrated, zero loss' } },
    accent: '#7aa2ff',
    context: {
      pt: 'Depois que o BTG adquiriu o Banco PAN, a base de clientes precisava passar para a plataforma do grupo sem perder um único dado e sem parar a operação. Eu atuei no time de abertura de contas e onboarding, desenvolvendo microsserviços C#/.NET numa arquitetura multi-tenant compartilhada entre PAN e BTG.',
      en: 'After BTG acquired Banco PAN, the customer base had to move onto the group platform without losing a single record and without stopping operations. I worked on the account opening and onboarding team, building C#/.NET microservices on a multi-tenant architecture shared by PAN and BTG.',
    },
    role: [
      { pt: 'Microsserviços C#/.NET em arquitetura multi-tenant compartilhada entre PAN e BTG', en: 'C#/.NET microservices on a multi-tenant architecture shared by PAN and BTG' },
      { pt: 'APIs REST, serviços de processamento de documentos e integrações com sistemas legados', en: 'REST APIs, document processing services and legacy system integrations' },
      { pt: 'Comunicação assíncrona com RabbitMQ, AWS SQS/SNS, GraphQL e padrão Outbox', en: 'Asynchronous messaging with RabbitMQ, AWS SQS/SNS, GraphQL and the Outbox pattern' },
      { pt: 'Resiliência: retry, filas de erro e reprocessamento de mensagens', en: 'Resilience: retries, error queues and message reprocessing' },
      { pt: 'Folha de pagamento: alterações em 13 repositórios e cerca de 130 mil contas abertas', en: 'Payroll: changes across 13 repositories and about 130,000 accounts opened' },
      { pt: 'Referência em IA no time: investigação de incidentes com GitHub Copilot, MCP, Azure DevOps e Datadog', en: 'AI reference on the team: incident investigation with GitHub Copilot, MCP, Azure DevOps and Datadog' },
      { pt: 'Decisões arquiteturais, releases em produção, investigação de incidentes e mentoria de 4 novos desenvolvedores', en: 'Architecture decisions, production releases, incident investigation and mentoring 4 new developers' },
    ],
    how: {
      kind: 'list',
      items: [
        { pt: 'Problema: migrar 28 milhões de clientes sem perder dado → validação e conferência dos registros migrados, com o cliente ativo na plataforma nova', en: 'Problem: migrate 28 million customers without losing data → validation and reconciliation of migrated records, with customers live on the new platform' },
        { pt: 'Problema: duas marcas, uma plataforma → abertura de contas multi-tenant, com regras e documentos separados por organização', en: 'Problem: two brands, one platform → multi-tenant account opening with per-organization rules and documents' },
        { pt: 'Problema: mensagem perdida entre banco e fila → padrão Outbox, retry, filas de erro e reprocessamento (RabbitMQ, SQS/SNS)', en: 'Problem: messages lost between database and queue → Outbox pattern, retries, error queues and reprocessing (RabbitMQ, SQS/SNS)' },
        { pt: 'Problema: chamadas demais entre serviços → um fluxo de cinco componentes virou um único Worker Service, com endpoints unificados', en: 'Problem: too many service calls → a five-component flow became a single Worker Service, with unified endpoints' },
      ],
    },
    challenge: {
      pt: 'Um incidente podia atravessar vários repositórios e filas, e a investigação levava dias. Desenvolvi fluxos de investigação com IA integrando GitHub Copilot, MCP, Azure DevOps e Datadog: o agente cruza o horário do erro nos logs com os PRs e o código e aponta a mudança que quebrou. O tempo de investigação caiu mais de 90% (num caso real, cerca de 15 minutos atravessando 3 repositórios).',
      en: 'An incident could span several repositories and queues, and investigations took days. I built AI investigation workflows integrating GitHub Copilot, MCP, Azure DevOps and Datadog: the agent matches the error time in the logs against PRs and code and points to the breaking change. Investigation time dropped by more than 90% (in one real case, about 15 minutes across 3 repositories).',
    },
    results: [
      { pt: '28 milhões de clientes migrados do PAN para o BTG, sem perda de dados, 1 a 2 semanas antes do prazo', en: '28 million customers migrated from PAN to BTG with no data loss, 1 to 2 weeks ahead of schedule' },
      { pt: 'Cerca de 130 mil contas abertas pela folha de pagamento', en: 'About 130,000 accounts opened through payroll' },
      { pt: 'Mais de 90% de redução no tempo de investigação de incidentes', en: 'Over 90% less time investigating incidents' },
      { pt: 'Até 50% menos chamadas aos serviços', en: 'Up to 50% fewer service calls' },
    ],
    stack: ['C#', '.NET', 'ASP.NET Core', 'RabbitMQ', 'AWS SQS', 'AWS SNS', 'GraphQL', 'Outbox', 'PostgreSQL', 'Datadog', 'Azure DevOps', 'MCP', 'Copilot'],
  },
  {
    id: 'motos',
    tag: { pt: 'Sistema · Full stack', en: 'System · Full stack' },
    title: { pt: 'CRM para revendas de motos', en: 'CRM for motorcycle dealers' },
    org: { pt: 'Projeto independente · em produção em 2 revendas', en: 'Independent project · in production at 2 dealerships' },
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
        { pt: 'API .NET self-contained rodando como serviço do Windows, com SQLite', en: 'Self-contained .NET API running as a Windows service, on SQLite' },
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
      { pt: 'Em produção em duas revendas', en: 'In production at two dealerships' },
    ],
    stack: ['C#', '.NET', 'SQLite', 'Preact', 'TypeScript', 'Vite', 'xUnit', 'Inno Setup', 'PowerShell'],
  },
  {
    id: 'aiops',
    tag: { pt: 'IA · Multiagente', en: 'AI · Multi-agent' },
    title: { pt: 'Bravo AI Ops', en: 'Bravo AI Ops' },
    org: { pt: 'Projeto independente · operação com agentes', en: 'Independent project · agent-run operations' },
    year: '2026',
    summary: {
      pt: 'Um time de agentes de IA que opera vendas, marketing, financeiro e desenvolvimento de ponta a ponta. Nada sai sem o meu OK.',
      en: 'A team of AI agents that runs sales, marketing, finance and development end to end. Nothing ships without my sign-off.',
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
      { pt: 'Base de um motor de sites reaproveitável por nicho', en: 'Basis for a site engine reused across niches' },
    ],
    stack: ['Vite', 'GSAP', 'Lenis', 'SVG', 'Canvas', 'JSON-LD', 'Vercel'],
    link: { href: 'https://retificamelhor.com.br', label: { pt: 'Ver o site', en: 'Visit the site' } },
  },
];

export const sites: { name: string; niche: T; href: string; shot: string; note: T }[] = [
  { name: 'Retífica Melhor', niche: { pt: 'Animação ligada ao scroll', en: 'Scroll-driven animation' }, href: 'https://retificamelhor.com.br', shot: '/shots/retifica.jpg', note: { pt: 'Motor em SVG animado com GSAP, sincronizado à rolagem; faíscas em canvas', en: 'SVG engine animated with GSAP, synced to scroll; canvas sparks' } },
  { name: 'Dr. Jeferson Oliveira', niche: { pt: 'UI interativa em SVG', en: 'Interactive SVG UI' }, href: 'https://dentistajefersonoliveira.com.br', shot: '/shots/jeferson.jpg', note: { pt: 'Arcada dentária clicável em SVG, SEO técnico e domínio próprio', en: 'Clickable SVG dental chart, technical SEO and custom domain' } },
  { name: 'Romeu Veículos', niche: { pt: 'Simulador e catálogo', en: 'Simulator & catalog' }, href: 'https://romeu-veiculos.vercel.app', shot: '/shots/romeu.jpg', note: { pt: 'Simulador de financiamento e estoque de veículos no front-end', en: 'Financing simulator and vehicle inventory on the front-end' } },
  { name: 'JS Celulares', niche: { pt: 'Catálogo dinâmico', en: 'Dynamic catalog' }, href: 'https://js-celulares.vercel.app', shot: '/shots/jscel.jpg', note: { pt: 'Catálogo alimentado por planilha (sem back-end) e carrinho que fecha no WhatsApp', en: 'Spreadsheet-driven catalog (no back-end) and a cart that checks out on WhatsApp' } },
  { name: 'Tec.Net Informática', niche: { pt: 'Hero em estilo terminal', en: 'Terminal-style hero' }, href: 'https://tecnet-informatica.vercel.app', shot: '/shots/tecnet.jpg', note: { pt: 'Diagnóstico animado em estilo terminal, layout responsivo', en: 'Animated terminal-style diagnosis, responsive layout' } },
  { name: 'O Lincinho', niche: { pt: 'Cenas presas ao scroll', en: 'Pinned scroll scenes' }, href: 'https://espetaria-olincinho.vercel.app', shot: '/shots/espetaria.jpg', note: { pt: 'Cenas fixas na rolagem, carrossel e tipografia em destaque', en: 'Scroll-pinned scenes, carousel and bold typography' } },
];

export const lab: { name: string; tag: T; desc: T; stack: string; href?: string; status: T; shot?: string }[] = [
  { name: 'Hélio', tag: { pt: 'CRM solar', en: 'Solar CRM' }, desc: { pt: 'Mapa de clientes de energia solar: cada cliente no mapa da cidade, busca por nome, rua, bairro, CPF ou telefone, e indicadores de kWp instalado e pendências.', en: 'A solar energy customer map: every customer on the city map, search by name, street, district, ID or phone, plus installed kWp and pending jobs.' }, stack: 'Mapa · OpenStreetMap · Overture Buildings', href: 'https://helio-app.vercel.app', status: { pt: 'demo · dados fictícios', en: 'demo · fictitious data' }, shot: '/shots/helio.jpg' },
  { name: 'Forja', tag: { pt: 'Jurídico', en: 'Legal tech' }, desc: { pt: 'Gerador de petições para um escritório de advocacia, com acesso restrito à equipe.', en: 'A petition generator for a law firm, restricted to the firm’s staff.' }, stack: 'Next.js · FastAPI · Vercel', status: { pt: 'uso interno', en: 'internal use' } },
  { name: 'Ficha Capilar', tag: { pt: 'Formulário → PDF', en: 'Form → PDF' }, desc: { pt: 'Ficha de avaliação em 7 etapas para uma clínica de terapia capilar, com pré-visualização do documento, fichas salvas e PDF pronto para imprimir.', en: 'A 7-step assessment form for a hair therapy clinic, with live document preview, saved records and print-ready PDF.' }, stack: 'HTML · JS · PDF', href: 'https://ficha-arima-de-paula.vercel.app', status: { pt: 'no ar', en: 'live' }, shot: '/shots/ficha.jpg' },
  { name: 'VILAO', tag: { pt: 'Segundo cérebro', en: 'Second brain' }, desc: { pt: 'HUD pessoal 100% local com LLMs e RAG: missões diárias gamificadas, planejamento semanal, briefing às 7h30 e sync do vault.', en: 'A fully local personal HUD with LLMs and RAG: gamified daily missions, weekly planning, a 7:30 briefing and vault sync.' }, stack: 'Ollama · RAG · Docker · Obsidian', status: { pt: 'em uso diário', en: 'used daily' } },
  { name: 'ClipForge', tag: { pt: 'Vídeo + IA', en: 'Video + AI' }, desc: { pt: 'Pipeline que transcreve gameplay na GPU, escolhe os melhores trechos com IA e renderiza Shorts verticais.', en: 'A pipeline that transcribes gameplay on the GPU, picks the best moments with AI and renders vertical Shorts.' }, stack: '.NET · Whisper · Claude API · FFmpeg', status: { pt: 'pausado · 21 testes', en: 'paused · 21 tests' } },
  { name: 'Agenda Society', tag: { pt: 'SaaS mobile', en: 'Mobile SaaS' }, desc: { pt: 'Reserva de campo pelo celular, sem cadastro, com painel do dono, horário fixo e confirmação automática para cliente fiel.', en: 'Pitch booking on mobile with no sign-up, an owner panel, recurring slots and auto-confirm for regulars.' }, stack: 'React 19 · Tailwind v4 · ~106 KB gzip', href: 'https://real-society-demo.vercel.app', status: { pt: 'protótipo no ar', en: 'live prototype' } },
  { name: 'Motor de sites', tag: { pt: 'Processo', en: 'Process' }, desc: { pt: 'Templates com movimento (Zênite e Shari) + brief estruturado + tokens: o mesmo código de animação serve vários nichos.', en: 'Motion templates (Zênite and Shari) + structured brief + tokens: the same animation code serves many niches.' }, stack: 'Vite · GSAP · Lenis · Canvas', status: { pt: 'em evolução', en: 'evolving' } },
  { name: 'Placas NFC', tag: { pt: 'Produto físico', en: 'Physical product' }, desc: { pt: 'Placas de avaliação no Google e Wi-Fi por aproximação, com arte gerada em Python que lê o QR de volta antes de imprimir.', en: 'Tap-to-review and Wi-Fi plaques, with art generated in Python that reads its QR back before printing.' }, stack: 'Python · OpenCV · NFC', status: { pt: 'à venda', en: 'on sale' } },
  { name: 'Loja automatizada', tag: { pt: 'IoT', en: 'IoT' }, desc: { pt: 'Automação de uma loja de informática: 8 dispositivos e 4 rotinas. O case virou cliente novo.', en: 'Automation for a computer store: 8 devices and 4 routines. The case brought in a new client.' }, stack: 'Alexa · IR · rotinas', status: { pt: 'entregue', en: 'delivered' } },
];

export const career: { org: string; role: T; period: T; bullets: T[] }[] = [
  {
    org: 'act digital (alocado no BTG Pactual)', role: { pt: 'Engenheiro de Software Sênior', en: 'Senior Software Engineer' }, period: { pt: 'out/2025 — atual', en: 'Oct 2025 — Present' },
    bullets: [
      { pt: 'Migração de cerca de 28 milhões de clientes do Banco PAN para o BTG Pactual, sem perda de dados e 1 a 2 semanas antes do prazo.', en: 'Migration of about 28 million Banco PAN customers to BTG Pactual, with no data loss and 1 to 2 weeks ahead of schedule.' },
      { pt: 'Microsserviços C#/.NET multi-tenant (PAN e BTG), RabbitMQ, AWS SQS/SNS, GraphQL e padrão Outbox.', en: 'Multi-tenant C#/.NET microservices (PAN and BTG), RabbitMQ, AWS SQS/SNS, GraphQL and the Outbox pattern.' },
      { pt: 'Folha de pagamento: 13 repositórios e cerca de 130 mil contas abertas.', en: 'Payroll: 13 repositories and about 130,000 accounts opened.' },
      { pt: 'Investigação de incidentes com IA (Copilot, MCP, Azure DevOps, Datadog): mais de 90% mais rápida.', en: 'AI-assisted incident investigation (Copilot, MCP, Azure DevOps, Datadog): over 90% faster.' },
      { pt: 'Até 50% menos chamadas aos serviços: 5 componentes viraram 1 Worker Service.', en: 'Up to 50% fewer service calls: 5 components became 1 Worker Service.' },
      { pt: 'Referência em IA no time e mentoria de 4 novos desenvolvedores.', en: 'AI reference on the team; mentored 4 new developers.' },
    ],
  },
  {
    org: 'Fits 450 (FitBank)', role: { pt: 'Engenheiro de Software · Tech Lead (jul/2024 – abr/2025)', en: 'Software Engineer · Tech Lead (Jul 2024 – Apr 2025)' }, period: { pt: 'set/2023 — set/2025', en: 'Sep 2023 — Sep 2025' },
    bullets: [
      { pt: 'Pix de ponta a ponta: In/Out, DICT, Agendado, Recorrente, Automático, devoluções e QR, integrado ao SPI do Banco Central.', en: 'Pix end to end: in/out, DICT, scheduled, recurring, automatic, refunds and QR, integrated with the Central Bank’s SPI.' },
      { pt: 'Pico de 2 milhões de Pix por hora; 50+ releases em produção; operação 24/7.', en: 'Peak of 2 million Pix per hour; 50+ production releases; 24/7 operations.' },
      { pt: 'Tech Lead de 3 desenvolvedores; adequações regulatórias do Banco Central no prazo.', en: 'Tech Lead for 3 developers; Central Bank regulatory changes delivered on time.' },
    ],
  },
];

export const education: T[] = [
  { pt: 'CST em Análise e Desenvolvimento de Sistemas · UNINTER (2024–2026)', en: 'Associate degree in Systems Analysis & Development · UNINTER (2024–2026)' },
  { pt: 'GitHub Copilot · Microsoft (2026)', en: 'GitHub Copilot · Microsoft (2026)' },
  { pt: 'Desenvolvimento Seguro de Software Avançado (2026)', en: 'Advanced Secure Software Development (2026)' },
  { pt: 'Inglês profissional pleno (Full Professional) · Português nativo', en: 'English: full professional · Portuguese: native' },
  { pt: 'EF SET English Certificate 53/100 · B2 Upper Intermediate (leitura e escuta)', en: 'EF SET English Certificate 53/100 · B2 Upper Intermediate (reading and listening)' },
];

export const stack: { group: T; items: string[] }[] = [
  { group: { pt: 'Backend e arquitetura', en: 'Backend & architecture' }, items: ['C#', '.NET', '.NET Core', 'Microsserviços', 'Desenvolvimento de back-end', 'Sistemas distribuídos', 'ASP.NET Core', 'API REST', 'Arquitetura de software', 'Arquitetura orientada a eventos', 'Clean Architecture', 'Princípios SOLID', 'Multi-tenancy', 'Escalabilidade', 'Desenvolvimento de API', 'Gateway de API', 'ASP.NET MVC', '.NET Framework', 'EF Core', 'GraphQL', 'Worker Services'] },
  { group: { pt: 'Mensageria e cloud', en: 'Messaging & cloud' }, items: ['Amazon Web Services', 'RabbitMQ', 'Amazon SQS', 'Amazon SNS', 'Padrão Outbox', 'Computação em nuvem', 'Docker', 'Kubernetes'] },
  { group: { pt: 'Bancos de dados', en: 'Databases' }, items: ['SQL', 'PostgreSQL', 'Microsoft SQL Server', 'MongoDB', 'MySQL', 'Redis', 'Elasticsearch'] },
  { group: { pt: 'DevOps e confiabilidade', en: 'DevOps & reliability' }, items: ['CI/CD', 'Azure DevOps', 'DevOps', 'Git', 'Observabilidade de software', 'Datadog', 'Análise de causa raiz (RCA)', 'SRE'] },
  { group: { pt: 'Qualidade e testes', en: 'Quality & testing' }, items: ['Testes automatizados', 'Automação de testes', 'Teste de unidade', 'Teste de integração', 'xUnit', 'Postman', 'Bruno'] },
  { group: { pt: 'Segurança', en: 'Security' }, items: ['Segurança de aplicações', 'OWASP', 'Gestão de vulnerabilidade', 'JSON Web Token (JWT)'] },
  { group: { pt: 'Pagamentos', en: 'Payments' }, items: ['Pagamentos eletrônicos', 'Pix', 'SPI', 'DICT', 'Pix Automático', 'Idempotência'] },
  { group: { pt: 'IA aplicada', en: 'Applied AI' }, items: ['Desenvolvimento assistido por IA', 'Agentes de IA', 'Inteligência artificial', 'Claude Code', 'GitHub Copilot', 'Model Context Protocol (MCP)', 'Engenharia de prompt', 'Automação', 'Obsidian'] },
  { group: { pt: 'Front-end e full stack', en: 'Front-end & full stack' }, items: ['Desenvolvimento full stack', 'TypeScript', 'JavaScript', 'Node.js', 'React.js', 'HTML5', 'CSS', 'Web design'] },
  { group: { pt: 'Liderança e processo', en: 'Leadership & process' }, items: ['Liderança técnica', 'SDLC', 'Metodologias Agile', 'Scrum', 'Kanban', 'Desenvolvimento de software', 'Inglês'] },
];

export const fundamentals: { title: T; text: T; proof: T[]; tech: string }[] = [
  {
    title: { pt: 'Backend e arquitetura', en: 'Backend & architecture' },
    text: { pt: 'Microsserviços quando fazem sentido, monólito bem feito quando não. Sistemas distribuídos multi-tenant, com fronteiras claras e código que o próximo dev entende.', en: 'Microservices when they make sense, a well-built monolith when they don’t. Multi-tenant distributed systems with clear boundaries and code the next developer can follow.' },
    proof: [
      { pt: 'Microsserviços C#/.NET multi-tenant compartilhados entre PAN e BTG', en: 'Multi-tenant C#/.NET microservices shared by PAN and BTG' },
      { pt: 'Até 50% menos chamadas: 5 componentes viraram 1 Worker Service', en: 'Up to 50% fewer calls: 5 components became 1 Worker Service' },
    ],
    tech: 'C# · .NET Core · ASP.NET Core · Microsserviços · Sistemas distribuídos · API REST · Gateway de API · Clean Architecture · SOLID · Multi-tenancy',
  },
  {
    title: { pt: 'Mensageria e eventos', en: 'Messaging & events' },
    text: { pt: 'Sistemas que conversam por eventos, aguentam falha e não processam nada duas vezes.', en: 'Systems that talk through events, survive failures and never process anything twice.' },
    proof: [
      { pt: 'RabbitMQ no core do Pix e na integração com o SPI do Banco Central', en: 'RabbitMQ at the core of Pix and in the Central Bank SPI integration' },
      { pt: 'RabbitMQ, Amazon SQS/SNS e padrão Outbox com retry, filas de erro e reprocessamento no BTG', en: 'RabbitMQ, Amazon SQS/SNS and the Outbox pattern with retries, error queues and reprocessing at BTG' },
    ],
    tech: 'Arquitetura orientada a eventos · RabbitMQ · Amazon SQS · Amazon SNS · Outbox · retry · DLQ',
  },
  {
    title: { pt: 'Bancos de dados', en: 'Databases' },
    text: { pt: 'Modelo dados para que o estado do dinheiro nunca fique ambíguo: estados explícitos, chaves únicas para idempotência e auditoria.', en: 'I model data so the state of money is never ambiguous: explicit states, unique keys for idempotency and audit trails.' },
    proof: [
      { pt: 'Migração de 28 milhões de clientes do PAN para o BTG sem perda de dados', en: 'Migrated 28 million PAN customers to BTG with no data loss' },
      { pt: 'MongoDB, MySQL e Redis no Pix; Elasticsearch na Fits 450', en: 'MongoDB, MySQL and Redis on Pix; Elasticsearch at Fits 450' },
    ],
    tech: 'SQL · PostgreSQL · Microsoft SQL Server · MongoDB · MySQL · Redis · Elasticsearch · EF Core',
  },
  {
    title: { pt: 'Pagamentos', en: 'Payments' },
    text: { pt: 'Pagamento acontece exatamente uma vez: idempotência, máquina de estados e reconciliação com o Banco Central.', en: 'A payment happens exactly once: idempotency, state machines and reconciliation with the Central Bank.' },
    proof: [
      { pt: 'Pix de ponta a ponta no pico de 2 milhões por hora, 50+ releases', en: 'Pix end to end at a peak of 2 million per hour, 50+ releases' },
      { pt: 'Pix Automático virou produto; folha de pagamento com ~130 mil contas abertas', en: 'Pix Automático became a product; payroll with ~130,000 accounts opened' },
    ],
    tech: 'Pagamentos eletrônicos · Pix · SPI · DICT · Pix Automático · Idempotência',
  },
  {
    title: { pt: 'Cloud e DevOps', en: 'Cloud & DevOps' },
    text: { pt: 'Do commit à produção sem susto: pipeline automatizado, containers e infraestrutura que escala.', en: 'From commit to production without surprises: automated pipelines, containers and infrastructure that scales.' },
    proof: [
      { pt: 'Microsserviços na AWS com SQS e SNS no BTG', en: 'Microservices on AWS with SQS and SNS at BTG' },
      { pt: 'Docker e Kubernetes no Pix; CI/CD no Azure DevOps com releases quase semanais', en: 'Docker and Kubernetes on Pix; Azure DevOps CI/CD with almost weekly releases' },
    ],
    tech: 'Amazon Web Services · Computação em nuvem · Docker · Kubernetes · CI/CD · Azure DevOps · DevOps · Git',
  },
  {
    title: { pt: 'Observabilidade e incidentes', en: 'Observability & incidents' },
    text: { pt: 'Quando quebra em produção, achar a causa rápido é tão importante quanto não quebrar.', en: 'When production breaks, finding the cause fast matters as much as not breaking it.' },
    proof: [
      { pt: 'Incidentes do Pix em produção, com operação 24/7', en: 'Pix production incidents, with 24/7 operations' },
      { pt: 'Investigação com IA + Datadog: mais de 90% mais rápida', en: 'AI + Datadog investigation: over 90% faster' },
    ],
    tech: 'Observabilidade de software · Datadog · Análise de causa raiz (RCA) · SRE · Escalabilidade',
  },
  {
    title: { pt: 'Qualidade e testes', en: 'Quality & testing' },
    text: { pt: 'Teste automatizado, release pequena e frequente e sempre um caminho de volta.', en: 'Automated tests, small frequent releases, and always a way back.' },
    proof: [
      { pt: 'Agente de QA: 90% menos tempo para montar os testes', en: 'QA agent: 90% less time setting up tests' },
      { pt: '130+ testes automatizados no CRM de motos, instalador com rollback', en: '130+ automated tests in the dealer CRM, installer with rollback' },
    ],
    tech: 'Testes automatizados · Automação de testes · Teste de unidade · Teste de integração · xUnit · Postman · Bruno',
  },
  {
    title: { pt: 'Segurança', en: 'Security' },
    text: { pt: 'Menor privilégio, dado sensível protegido e nada sai sem necessidade.', en: 'Least privilege, sensitive data protected, nothing leaves without a reason.' },
    proof: [
      { pt: 'Perfis de acesso, auditoria e documentos cifrados no CRM; busca por CPF com HMAC no Hélio', en: 'Roles, audit trail and encrypted documents in the CRM; HMAC CPF lookup in Hélio' },
      { pt: 'PILA: 700 fotos em PDF sem um byte sair do computador (LGPD)', en: 'PILA: 700 photos to PDF without a byte leaving the computer' },
    ],
    tech: 'Segurança de aplicações · OWASP · Gestão de vulnerabilidade · JSON Web Token (JWT) · LGPD',
  },
  {
    title: { pt: 'IA aplicada', en: 'Applied AI' },
    text: { pt: 'IA como parte da engenharia: o agente conhece o repositório, segue regra escrita e passa por aprovação humana.', en: 'AI as part of engineering: the agent knows the repository, follows written rules and goes through human approval.' },
    proof: [
      { pt: 'Investigação de incidentes com IA mais de 90% mais rápida; agentes de QA como método próprio', en: 'AI incident investigation over 90% faster; QA agents as my own method' },
      { pt: 'Documentação de cada repositório gerada para IA: os agentes entendem o ambiente e o desenvolvimento anda bem mais rápido', en: 'AI-ready documentation for every repository: agents understand the environment and development moves much faster' },
      { pt: 'Time de agentes próprio e o agente que cria agentes', en: 'My own agent team and the agent that builds agents' },
    ],
    tech: 'Desenvolvimento assistido por IA · Agentes de IA · Claude Code · GitHub Copilot · MCP · Engenharia de prompt · Automação',
  },
  {
    title: { pt: 'Full stack', en: 'Full stack' },
    text: { pt: 'O foco é back-end, mas eu entrego a ponta inteira quando o projeto pede.', en: 'Backend is the focus, but I ship the whole stack when the project needs it.' },
    proof: [
      { pt: 'React, Next.js e TypeScript nos projetos pessoais', en: 'React, Next.js and TypeScript in personal projects' },
      { pt: 'Este portfólio em three.js e front-ends com animação, SEO e deploy na Vercel', en: 'This portfolio in three.js and front-ends with motion, SEO and Vercel deploys' },
    ],
    tech: 'Desenvolvimento full stack · TypeScript · JavaScript · Node.js · React.js · HTML5 · CSS · Web design',
  },
  {
    title: { pt: 'Liderança técnica', en: 'Technical leadership' },
    text: { pt: 'Liderei com e sem o cargo: decisão técnica, revisão e mentoria, sem sair do código.', en: 'I’ve led with and without the title: technical decisions, reviews and mentoring, still writing code.' },
    proof: [
      { pt: 'Tech Lead de 3 desenvolvedores no Pix, adequações do Banco Central no prazo', en: 'Tech Lead for 3 developers on Pix, Central Bank changes on time' },
      { pt: 'Mentoria de 4 novos desenvolvedores no BTG', en: 'Mentored 4 new developers at BTG' },
    ],
    tech: 'Liderança técnica · Arquitetura de software · Code review · Mentoria',
  },
  {
    title: { pt: 'Processo e entrega', en: 'Process & delivery' },
    text: { pt: 'Entrega previsível: o ciclo inteiro, do refinamento com PO e arquitetos até a release em produção.', en: 'Predictable delivery: the whole cycle, from refinement with POs and architects to the production release.' },
    proof: [
      { pt: 'Migração do PAN entregue 1 a 2 semanas antes do prazo', en: 'PAN migration delivered 1 to 2 weeks ahead of schedule' },
      { pt: 'Gestão do ciclo de releases do time de Pix', en: 'Release cycle management for the Pix team' },
    ],
    tech: 'SDLC · Metodologias Agile · Scrum · Kanban · Desenvolvimento de software',
  },
];

// Glossário PT → EN para termos que aparecem como string simples (competências, stacks, nomes de projeto).
const glossary: Record<string, string> = {
  'Microsserviços': 'Microservices', 'Desenvolvimento de back-end': 'Back-end development', 'Sistemas distribuídos': 'Distributed systems',
  'Arquitetura de software': 'Software architecture', 'Arquitetura orientada a eventos': 'Event-driven architecture', 'Princípios SOLID': 'SOLID principles',
  'Escalabilidade': 'Scalability', 'Desenvolvimento de API': 'API development', 'Gateway de API': 'API gateway', 'Padrão Outbox': 'Outbox pattern',
  'Computação em nuvem': 'Cloud computing', 'Observabilidade de software': 'Software observability', 'Análise de causa raiz (RCA)': 'Root cause analysis (RCA)',
  'Testes automatizados': 'Automated testing', 'Automação de testes': 'Test automation', 'Teste de unidade': 'Unit testing', 'Teste de integração': 'Integration testing',
  'Segurança de aplicações': 'Application security', 'Gestão de vulnerabilidade': 'Vulnerability management', 'Pagamentos eletrônicos': 'Electronic payments',
  'Pix Automático': 'Pix Automático (recurring Pix)', 'Idempotência': 'Idempotency', 'Desenvolvimento assistido por IA': 'AI-assisted development',
  'Agentes de IA': 'AI agents', 'agentes de IA': 'AI agents', 'Inteligência artificial': 'Artificial intelligence', 'Engenharia de prompt': 'Prompt engineering',
  'Automação': 'Automation', 'Desenvolvimento full stack': 'Full-stack development', 'Liderança técnica': 'Technical leadership', 'Metodologias Agile': 'Agile methodologies',
  'Desenvolvimento de software': 'Software development', 'Inglês': 'English', 'API REST': 'REST API', 'act digital (alocado no BTG Pactual)': 'act digital (allocated to BTG Pactual)', 'Mentoria': 'Mentoring', 'subagentes': 'subagents', 'scripts': 'scripts',
  'CRM para revendas de motos': 'CRM for motorcycle dealers', 'Agente de QA': 'QA agent', 'Anamnese digital': 'Digital patient intake',
};
/** Traduz um termo (ou lista separada por " · ") para EN quando lang = 'en'. */
export const term = (s: string, lang: Lang) => (lang === 'en' ? s.split(' · ').map((x) => glossary[x] ?? x).join(' · ') : s);
