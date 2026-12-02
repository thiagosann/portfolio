# Currículo mestre v2 — Thiago Santana (02/12/2026)

Base: o currículo mestre de 01/12, complementado com o inventário de projetos, o histórico de conversas e os projetos encontrados na conta da Vercel.

## O que entrou de novo em relação ao currículo de 01/12

| Item | Onde estava | Status |
|---|---|---|
| Nome do Banco PAN nos itens do BTG | pitch de 60 s | usado (você pediu) |
| 130 mil clientes migrados | sua mensagem de 02/12 | usado no lugar de "milhões" (ver dúvida 1) |
| 2 milhões de Pix/hora (~550/s) | sua mensagem de 02/12 | confirmado, sem "(confirmar)" |
| Link do portfólio | novo | thiago-santana.vercel.app |
| Hélio, mapa de clientes de energia solar (o "CRM solar") | conta da Vercel | entrou em Projetos |
| Forja, gerador de petições (Next.js + FastAPI) | conta da Vercel | entrou na Bravo |
| Ficha Capilar, formulário de 7 etapas com PDF | conta da Vercel | entrou na Bravo |
| 13 sites no ar, 3 com domínio próprio | inventário + Vercel | entrou na Bravo |
| Placas NFC com arte gerada em Python e checagem do QR (OpenCV) | inventário | entrou na Bravo |
| Automação de loja (8 dispositivos, 4 rotinas) | inventário | entrou na Bravo |
| Agenda Society (protótipo React 19, ~106 KB gzip) | inventário | entrou em Projetos |
| Sistema da loja: 8,8 MB de memória, busca ≤150 ms, bug de cache resolvido | inventário | entrou |
| PILA: HEIC/TIFF, 700 fotos em 3 min 11 s com CPU 4x mais lenta | inventário | entrou |
| FitBank: liderou 1 dev | inventário | entrou no Dev Lead |
| JN Moura (Suporte, 2023) e Hospital São Lucas (Estágio de TI, 2018) | inventário | entrou em "Experiência anterior" |
| UFC, Gestão de Sistemas de Informação (2021–2024, não concluído) | inventário | entrou em Formação |
| Datas das certificações (Copilot mar/2026, Udemy fev/2026) | inventário | entrou |
| Skills: MongoDB, Python, Next.js, FastAPI, React/Preact/Vite, xUnit, Inno Setup, OpenCV | inventário + Vercel | entrou |
| Agente de QA no BTG (test plan → banco → Bruno → pré-validação) | mensagem de 02/12 | entrou no BTG e em Skills |

## Dúvidas que só você responde

1. **130 mil vs. "milhões":** o currículo de 01/12 dizia "milhões de clientes migrados; ~130 mil ativos hoje". Você disse agora que a volumetria migrada é 130 mil. Usei **130 mil migrados** em todo lugar. Se foram milhões de registros e 130 mil clientes ativos, me fala que eu ajusto.
2. **UNINTER:** a previsão de conclusão era jul/2026. Já concluiu? Se sim, troco "conclusão em 2026" por "concluído em 2026".
3. **Data final do BTG** (último dia do aviso prévio).
4. **JN Moura e Hospital São Lucas:** o que você fazia (uma linha cada).
5. **Hélio:** é ele o "CRM solar"? Se tiver mais detalhe (para quem foi, o que faz além do mapa, stack), vira um case completo no site.
6. **Telefone:** ficou fora do PDF público do site (qualquer pessoa baixa). Nos currículos que você envia direto para vaga, pode manter.

---

## VERSÃO EM INGLÊS

**Thiago Santana**
Senior Backend Engineer (.NET/C#) · Fintech & Payments (Pix) · Applied AI (LLM agents, MCP, RAG)
Crateús, CE, Brazil · Remote (UTC-3) · thiagosann10@gmail.com · linkedin.com/in/thiagosantana-dev · thiago-santana.vercel.app

### Summary
Backend engineer who builds banking systems that can't go down, and uses AI as part of how he builds them. 3+ years shipping critical C#/.NET systems in Brazilian banking and fintech: I owned Pix (Brazil's Central Bank instant payments) end to end at FitBank, at a peak of 2 million transactions per hour (~550/s), and was part of the BTG Pactual team that migrated 130,000 Banco PAN customers onto the group platform with zero data loss. I've led technically with and without the title: dev lead on Pix infrastructure and the go-to technical reference at a large bank. On the side I founded Bravo Home, where I ship custom systems to real clients and run operations with a team of AI agents. My rule: I only do something by hand the first time; from then on, my agents know how to run it.

### Experience

**Backend Software Engineer — BTG Pactual group (through Act Digital)** · Oct 2025 – Dec 2026 · Remote
Banking · Account opening and onboarding team
- Part of the team that migrated Banco PAN's customer base onto the BTG Pactual group platform: 130,000 customers, zero data loss.
- Evolved account opening to a multi-tenant model serving two brands on one platform: APIs, document storage and third-party integrations.
- Implemented most of the payroll product that PAN's corporate clients use to pay employees through the bank.
- Event-driven integrations with Kafka, RabbitMQ and GraphQL, with retries and failure handling in critical flows; AWS (DynamoDB, SNS), PostgreSQL.
- Built an AI-assisted incident diagnostics workflow (GitHub Copilot agent mode + Azure DevOps MCP server + Datadog APM/traces): the agent matches the error time in the logs against PRs and code and points to the breaking change. Investigations went from days to minutes (in one case, ~15 minutes across 3 repositories).
- The team's AI focal point: built QA agents that read the test plan from Azure DevOps (MCP), pulled matching fixtures from the database (DBCode), generated every scenario as ready-to-run Bruno requests (e.g. all 11 scenarios of a test plan) and pre-validated each flow before handing it over: zero manual setup, just fire and capture evidence.
- Go-to technical reference: onboarded new developers (environment, architecture, business rules) and reviewed code.

**Software Engineer, Core Banking & Pix — FitBank** · Sep 2023 – Sep 2025 · Remote
Payments infrastructure fintech
- Owned Pix end to end, from development to production incidents: keys and key directory (DICT), Pix in/out, scheduled, recurring and automatic Pix, static and dynamic QR codes, integrated in real time with the Central Bank (SPI).
- Operated at a peak of 2 million Pix transactions per hour (~550/s).
- Shipped 20+ production releases, almost weekly, the most critical ones overnight.
- **Dev Lead (Jul 2024 – Apr 2025):** owned technical decisions, delivery and release cycle, code and architecture reviews, and mentored one developer, while still coding.
- Stack: C#/.NET, RabbitMQ, SQL, ASP.NET MVC/Razor.

**Founder & Developer — Bravo Home** · Jun 2026 – Present · Brazil
Technology agency: custom systems, websites, automation
- **Dealership management system (in production, 2 clients):** took it from idea to on-site installation. .NET 9 API as a self-contained Windows service, SQLite, Preact/TypeScript; inventory, customers, installment sales, PDF contracts and receipts, role-based access, audit trail, encrypted documents, encrypted and verified daily backups, Windows installer with upgrade and rollback. 130+ automated tests; ~18 ms average API latency; search over 1,000 customers ≤150 ms; 8.8 MB idle memory; 7–13 KB of gzipped JS. Fixed a stale-update bug caused by heuristic browser caching with proper Cache-Control and version checks. A second dealership signed on through the first.
- **Legal tech for a law firm:** on-site process diagnosis and improvement backlog; Forja, a petition generator (Next.js + FastAPI); and PILA, an offline browser tool that merges hundreds of document photos (including HEIC/TIFF) into PDFs with no data leaving the machine (700 photos / 332 MB in 3 min 11 s on a 4x-throttled CPU).
- **Multi-agent operations:** designed a team of specialized Claude agents (sales, marketing, ops, finance, dev) with written rules, file-based handoffs, scoped tool permissions and human approval before anything is sent out.
- **Websites:** 13 sites for local businesses (Vite, GSAP, Lenis, SVG/canvas motion, local SEO with JSON-LD, Vercel), 3 on their own domains; e.g. a scroll-driven animated engine for an engine-rebuilding shop and an interactive dental chart for a dentist.
- **Other deliveries:** a 7-step assessment form with PDF output for a hair clinic; NFC review/Wi-Fi plaques with art generated in Python that reads its QR code back (OpenCV) before printing; smart-store automation (8 devices, 4 routines).

**Earlier experience:** Support — JN Moura (2023) · IT Intern — Hospital São Lucas (2018)

### Projects
- **Portfolio with a live engine room (thiago-santana.vercel.app):** a mini Pix system running in the browser: real SQLite (WebAssembly) with an open SQL console, a MongoDB-query document store, a RabbitMQ-model broker (topic exchange, prefetch, ack/nack, exponential-backoff retry, DLQ), cache-aside with TTL and event invalidation, idempotency keys, HMAC-signed messages, token-bucket rate limiting and a SQL-injection vs. parameterized-query demo.
- **Hélio — solar customer map (CRM):** every customer on the city map, search by name, street, district, ID or phone, installed kWp and pending jobs.
- **VILAO — personal AI assistant (daily use):** local LLMs (Ollama) + RAG (AnythingLLM) over a Markdown knowledge base that re-indexes every 30 min; local agent API that runs the daily plan and the morning briefing; Docker + nginx dashboard. Sensitive data is kept out of the index.
- **ClipForge (prototype):** .NET 9 pipeline: Whisper on GPU → Claude API with structured outputs to pick the best moments → FFmpeg vertical clips. 21 automated tests.
- **Agenda Society (prototype):** mobile-first booking for sports pitches with an owner panel; React 19, Tailwind v4, ~106 KB gzipped.

### Skills
- **Backend:** C#, .NET 8/9, ASP.NET Core, REST, GraphQL, Entity Framework Core, TypeScript, Python, PowerShell
- **Architecture:** event-driven systems, microservices, multi-tenancy, idempotency, observability, payments
- **Data & infra:** PostgreSQL, SQL Server, SQLite, DynamoDB, MongoDB, Kafka, RabbitMQ, AWS (SNS, DynamoDB), Docker, Azure DevOps CI/CD, Datadog, Vercel
- **Quality:** xUnit, automated testing, code review, installers with rollback (Inno Setup)
- **AI:** LLM agents (QA, dev, video, marketing, meta-agents), MCP, RAG, structured outputs, Claude (API and Claude Code), GitHub Copilot agent mode, Ollama, Whisper
- **Tools:** Bruno, DBCode/DBeaver, Azure DevOps Test Plans
- **Front-end:** React, Preact, Next.js, Vite, GSAP, three.js, Tailwind

### Education & languages
- Technologist in Systems Analysis and Development — UNINTER (2026; confirmar)
- Information Systems Management — Federal University of Ceará (UFC), 2021–2024 (not completed)
- GitHub Copilot certification (Microsoft, Mar 2026) · Advanced Secure Software Development (Udemy, Feb 2026)
- Portuguese (native) · English (B2, EF SET 53/100)

---

## VERSÃO EM PORTUGUÊS

**Thiago Santana**
Engenheiro Backend Sênior .NET/C# · Fintech e Pagamentos (Pix) · IA aplicada
Crateús-CE · Remoto · thiagosann10@gmail.com · linkedin.com/in/thiagosantana-dev · thiago-santana.vercel.app

### Resumo
Construo sistemas bancários que não podem parar e uso IA como parte do meu jeito de construir. São mais de 3 anos em sistemas críticos em C#/.NET em banco e fintech. No FitBank fui responsável pelo Pix de ponta a ponta, com pico de 2 milhões de transações por hora (~550 por segundo). No grupo BTG Pactual fiz parte do time que migrou 130 mil clientes do Banco PAN para a plataforma do grupo, sem perda de informação. Fui dev lead da infraestrutura Pix e referência técnica do time. Em paralelo, fundei a Bravo Home, onde entrego sistemas sob medida para clientes reais e opero a empresa com um time de agentes de IA. Minha regra: só faço na mão a primeira vez; da segunda em diante, meus agentes já sabem executar.

### Experiência

**Engenheiro de Software Backend .NET — Grupo BTG Pactual (via Act Digital)** · out/2025 – dez/2026 · remoto
- Time que migrou a base de clientes do Banco PAN para a plataforma do grupo: 130 mil clientes, zero perda de informação.
- Abertura de contas multi-tenant para duas marcas na mesma plataforma: APIs, armazenamento de documentos e integrações externas.
- Implementei a maior parte do produto de folha de pagamento para as empresas clientes do PAN.
- Integrações orientadas a eventos com Kafka, RabbitMQ e GraphQL, com retry e tratamento de falhas; AWS (DynamoDB, SNS) e PostgreSQL.
- Fluxo de diagnóstico com IA (Copilot em modo agente, MCP do Azure DevOps e Datadog): cruza o horário do erro com os PRs e o código e aponta a mudança que quebrou. Investigação de dias passou a levar minutos (num caso, ~15 minutos atravessando 3 repositórios).
- Ponto focal de IA do time: agentes de QA que liam o test plan no Azure DevOps (MCP), buscavam a massa no banco (DBCode), montavam todos os cenários prontos no Bruno (ex.: os 11 cenários de um test plan) e pré-validavam cada fluxo. Zero preparação manual: só disparar e registrar a evidência.
- Referência técnica do time: onboarding de devs novos e revisão de código.

**Engenheiro de Software, Core Banking e Pix — FitBank** · set/2023 – set/2025 · remoto
- Pix de ponta a ponta, do desenvolvimento aos incidentes em produção: DICT, Pix In/Out, Agendado, Recorrente, Automático e QR Codes, integrado ao SPI do Banco Central.
- Pico de 2 milhões de Pix por hora (~550 por segundo).
- Mais de 20 releases em produção, quase semanais, as críticas de madrugada.
- **Dev Lead (jul/2024 – abr/2025):** decisões técnicas, entregas, releases, revisão de código e arquitetura e mentoria de um desenvolvedor, sem sair do código.

**Fundador e Desenvolvedor — Bravo Home** · jun/2026 – hoje
- **Sistema de gestão para lojas de motos (em produção, 2 clientes):** da ideia à instalação. .NET 9, SQLite e Preact; estoque, vendas com parcelas, contrato e recibo em PDF, perfis, auditoria, documentos e backup cifrados, instalador Windows com rollback; 130+ testes, API com média de 18 ms, 8,8 MB de memória em repouso. A segunda loja veio indicada pela primeira.
- **Jurídico:** diagnóstico de processos num escritório de advocacia; Forja, gerador de petições (Next.js + FastAPI); PILA, ferramenta offline de fotos para PDF (700 fotos em ~3 min, sem dado sair do computador).
- **Operação com um time de agentes de IA** (Claude Code), com regras escritas e aprovação humana.
- **13 sites para o comércio local** (Vite, GSAP, SEO local, Vercel), 3 com domínio próprio.
- Ficha de avaliação com PDF para clínica capilar; placas NFC com arte gerada em Python e checagem do QR (OpenCV); automação de loja (8 dispositivos, 4 rotinas).

**Experiência anterior:** Suporte — JN Moura (2023) · Estágio de TI — Hospital São Lucas (2018)

### Projetos
- **Portfólio com sala de máquinas ao vivo (thiago-santana.vercel.app):** mini-sistema de Pix no navegador com SQLite real, banco de documentos com consultas MongoDB, broker no modelo do RabbitMQ com retry e DLQ, cache-aside, idempotência, HMAC, rate limit e demonstração de SQL injection.
- **Hélio:** mapa de clientes de energia solar (CRM), com busca e indicadores de kWp instalado.
- **VILAO:** assistente pessoal com LLM local e RAG, em uso diário.
- **ClipForge:** pipeline .NET 9 com Whisper, Claude API e FFmpeg (protótipo, 21 testes).
- **Agenda Society:** reserva de campo mobile-first (React 19, ~106 KB gzip).

### Competências
C# · .NET 8/9 · ASP.NET Core · EF Core · GraphQL · Kafka · RabbitMQ · PostgreSQL · SQL Server · SQLite · DynamoDB · MongoDB · AWS · Docker · Datadog · Azure DevOps · xUnit · Python · TypeScript · React/Next.js · microsserviços · multi-tenant · mensageria · idempotência · observabilidade · Pix/pagamentos · IA aplicada (agentes de QA/dev/vídeo/marketing, MCP, RAG, Claude, Copilot) · Bruno · DBCode

### Formação e idiomas
- Tecnólogo em Análise e Desenvolvimento de Sistemas — UNINTER (2026; confirmar)
- Gestão de Sistemas de Informação — UFC, 2021–2024 (não concluído)
- Certificação GitHub Copilot (Microsoft, mar/2026) · Desenvolvimento Seguro de Software Avançado (Udemy, fev/2026)
- Português (nativo) · Inglês (B2, EF SET 53/100)
