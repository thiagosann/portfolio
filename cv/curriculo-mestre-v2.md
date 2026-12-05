# Currículo mestre v3 — Thiago Santana (05/12/2026)

Base: o perfil do LinkedIn de 05/12/2026 (fonte da verdade para números e cargos), complementado com o agente de QA, os projetos independentes e o portfólio.

## O que mudou em relação à v2
- Números do LinkedIn: 28 milhões de clientes migrados (PAN → BTG), 1 a 2 semanas antes do prazo; cerca de 130 mil contas abertas pela folha de pagamento (13 repositórios); mais de 90% de redução na investigação de incidentes; até 50% menos chamadas aos serviços; 50+ releases do Pix; Tech Lead de 3 desenvolvedores; mentoria de 4 desenvolvedores.
- Título: Engenheiro de Software Sênior / Senior Software Engineer.
- Stack: .NET 8; Kafka saiu; entraram AWS SQS/SNS, Outbox, Redis, Kubernetes, MySQL, SQL Server.
- Saíram: Bravo Home como experiência (virou "Projetos independentes"), Hospital São Lucas, JN Moura, UFC, placas NFC e automação de loja.
- UNINTER: fev/2024 – dez/2026.

## Dúvidas que só você responde
1. LinkedIn é a fonte da verdade: empresa "Fits 450 (FitBank)", act digital "out/2025 – atual", inglês "Full Professional" + certificado EF SET 53/100.
2. Telefone: fora do PDF público do site. Nos currículos enviados direto para vaga, pode manter.

---

## VERSÃO EM INGLÊS

**Thiago Santana**
Senior Software Engineer · C#/.NET · Microservices · Distributed Systems · AWS
Crateús, CE, Brazil · Remote (UTC-3) · thiagosann10@gmail.com · linkedin.com/in/thiagosantana-dev · thiago-santana.vercel.app

### Summary
Senior Software Engineer specialized in backend and microservices, with about three and a half years building and running high-volume, mission-critical systems in finance: banks, fintechs and payment platforms. Solid experience in C#/.NET, distributed systems, REST APIs, event-driven architecture and cloud, on products such as the full Pix infrastructure, account opening platforms, payroll and 24/7 production support. Strong in technical leadership, architecture decisions, code review, mentoring and AI-assisted software development. My rule: I only do something by hand the first time; from then on, my agents know how to run it.

### Experience

**Senior Software Engineer — act digital (BTG Pactual / Banco PAN)** · Oct 2025 – Present · Remote
Account opening and onboarding team for Banco PAN and BTG Pactual
- Took part in the migration of about 28 million Banco PAN customers to BTG Pactual, with zero data loss, delivered 1 to 2 weeks ahead of schedule.
- Built and supported C#/.NET microservices on a multi-tenant architecture shared by PAN and BTG: REST APIs, document processing services and legacy integrations.
- Asynchronous messaging with RabbitMQ, AWS SQS/SNS, GraphQL and the Outbox pattern; resilience with retries, error queues and message reprocessing.
- Payroll: changes across 13 repositories, resulting in about 130,000 accounts opened.
- Built AI incident investigation workflows with GitHub Copilot, MCP, Azure DevOps and Datadog, cutting investigation time by more than 90%.
- The team's AI focal point: QA agents that read the test plan from Azure DevOps (MCP), pulled fixtures from the database (DBCode), generated every scenario as ready-to-run Bruno requests and pre-validated each flow, with zero manual setup. Wrote AI-ready documentation for each repository so agents understood the environment, speeding up day-to-day development.
- Cut service calls by up to 50% by replacing a five-component flow with a single Worker Service and unifying endpoints.
- Architecture decisions, production releases, incident investigation; mentored four new developers.

**Software Engineer — Fits 450 (FitBank)** · Sep 2023 – Sep 2025 · Remote
**Tech Lead (Jul 2024 – Apr 2025):** led a team of three developers while still coding.
- Built and supported Pix end to end: Pix in/out, DICT key management and portability, scheduled, recurring and automatic Pix, refunds, static and dynamic QR codes.
- C#/.NET microservices with RabbitMQ between services and for real-time integration with the Central Bank's SPI; MongoDB, MySQL, Redis, Docker and Kubernetes.
- Peak of 2 million Pix transactions per hour (~550/s), with 24/7 operations.
- Shipped 50+ Pix production releases at an almost weekly pace.
- Delivered Pix Automático and the full Pix feature set as products sold by the company, contributing to revenue.
- Delivered Central Bank regulatory changes on schedule, leading the technical delivery as Tech Lead; refinement with architects and POs, release management, code and architecture reviews, mentoring.
- Clean Code, SOLID and automated testing.

### Independent projects
- **Portfolio with a live engine room (thiago-santana.vercel.app):** a mini Pix system running in the browser: real SQLite (WebAssembly), a MongoDB-query document store, a RabbitMQ-model broker with retry and DLQ, cache-aside, idempotency keys, HMAC-signed messages, rate limiting and a SQL-injection demo.
- **Dealer CRM (in production at 2 dealerships):** inventory, customers with CPF/CNPJ validation and encrypted documents, installment sales with PDF contracts and promissory notes, role-based access, audit trail and verified encrypted backups. .NET API as a Windows service, SQLite, Preact/TypeScript; 130+ automated tests; ~18 ms average API latency; installer with upgrade and rollback.
- **Conselho:** two Claude Code agents that talk with me by voice (separate accounts and sessions, inter-agent notes, Obsidian memory); dependency-free Node.js server with local Whisper and Kokoro.
- **Multi-agent operations:** a team of specialized Claude agents (sales, marketing, finance, dev, QA, meta-agent) with written rules, file-based hand-offs, scoped tools and human approval before anything ships.
- **Hélio (geospatial CRM):** 3D city map built from OpenStreetMap/Overture data by a Python pipeline into a custom delta-encoded binary format, rendered in three.js (InstancedMesh, raycasting); Supabase mode with login, roles, multi-company theming and CPF lookup via an audited server-side HMAC function.
- **Digital anamnesis system:** vanilla JavaScript, 7-step form with per-step validation and masks, ViaCEP autofill, on-screen signatures, auto-paginated A4 preview and PDF via jsPDF/html2canvas.
- **Forja:** legal petition generator: Next.js 16, React 19, React Hook Form and Zod with dynamic forms and a server-side BFF (HMAC-signed session); Python 3.12 FastAPI/Pydantic API in clean-architecture layers generating .docx with docxtpl; no database; pytest, mypy, Vitest and Playwright.
- **PILA:** in-browser tool (no server) that turns 700 document photos (332 MB) into PDFs in ~3 minutes: HEIC/TIFF decoding in Web Workers and its own PDF/ZIP writers.

### Skills
- **Backend & architecture:** C#, .NET Core, .NET 8, microservices, backend development, distributed systems, ASP.NET Core, REST APIs, software architecture, event-driven architecture, Clean Architecture, SOLID, multi-tenancy, scalability, API development, API gateway, ASP.NET MVC, .NET Framework, EF Core, GraphQL, Worker Services
- **Messaging & cloud:** AWS, RabbitMQ, Amazon SQS, Amazon SNS, Outbox pattern, cloud computing, Docker, Kubernetes
- **Databases:** SQL, PostgreSQL, Microsoft SQL Server, MongoDB, MySQL, Redis, Elasticsearch
- **DevOps & reliability:** CI/CD, Azure DevOps, DevOps, Git, software observability, Datadog, root cause analysis (RCA), SRE
- **Quality & security:** automated testing, test automation, unit and integration testing, xUnit, Postman, Bruno; application security, OWASP, vulnerability management, JWT
- **Payments:** electronic payments, Pix, SPI, DICT, Pix Automático, idempotency
- **AI:** AI-assisted development, AI agents, artificial intelligence, Claude Code, GitHub Copilot, Model Context Protocol (MCP), prompt engineering, automation, Obsidian
- **Front-end & full stack:** full-stack development, TypeScript, JavaScript, Node.js, React.js, HTML5, CSS, web design
- **Leadership & process:** technical leadership, SDLC, Agile, Scrum, Kanban

### Education & languages
- Associate degree (Technologist) in Systems Analysis and Development — UNINTER (Feb 2024 – Dec 2026)
- GitHub Copilot certification (Microsoft) · Advanced Secure Software Development
- Portuguese (native) · English (full professional)
- EF SET English Certificate 53/100 (B2 Upper Intermediate, reading and listening)

---

## VERSÃO EM PORTUGUÊS

**Thiago Santana**
Engenheiro de Software Sênior · C#/.NET · Microsserviços · Sistemas Distribuídos · AWS
Crateús-CE · Remoto · thiagosann10@gmail.com · linkedin.com/in/thiagosantana-dev · thiago-santana.vercel.app

### Resumo
Engenheiro de Software Sênior, especialista em backend e microsserviços, com cerca de 3 anos e meio construindo e sustentando sistemas críticos de alto volume no setor financeiro: bancos, fintechs e plataformas de pagamento. Experiência sólida em C#/.NET, sistemas distribuídos, APIs REST, arquitetura orientada a eventos e cloud, em produtos como a infraestrutura completa do Pix, abertura de contas, folha de pagamento e sustentação de produção 24/7. Destaque em liderança técnica, decisões de arquitetura, code review, mentoria e desenvolvimento assistido por IA. Minha regra: só faço na mão a primeira vez; da segunda em diante, meus agentes já sabem executar.

### Experiência

**Engenheiro de Software Sênior — act digital (BTG Pactual / Banco PAN)** · out/2025 – atual · remoto
Time de abertura de contas e onboarding do Banco PAN e do BTG Pactual
- Migração de cerca de 28 milhões de clientes do Banco PAN para o BTG Pactual, sem perda de dados e com entrega de 1 a 2 semanas antes do prazo.
- Microsserviços C#/.NET em arquitetura multi-tenant compartilhada entre PAN e BTG: APIs REST, processamento de documentos e integrações com sistemas legados.
- Comunicação assíncrona com RabbitMQ, AWS SQS/SNS, GraphQL e padrão Outbox; resiliência com retry, filas de erro e reprocessamento.
- Folha de pagamento: alterações em 13 repositórios e cerca de 130 mil contas abertas.
- Fluxos de investigação de incidentes com IA (GitHub Copilot, MCP, Azure DevOps e Datadog), reduzindo o tempo de investigação em mais de 90%.
- Ponto focal de IA do time: agentes de QA que liam o test plan no Azure DevOps (MCP), buscavam a massa no banco (DBCode), montavam todos os cenários prontos no Bruno e pré-validavam cada fluxo, sem preparação manual. Documentação de cada repositório gerada para IA, para os agentes entenderem o ambiente e acelerarem o desenvolvimento.
- Até 50% menos chamadas aos serviços, trocando um fluxo de cinco componentes por um único Worker Service e unificando endpoints.
- Decisões arquiteturais, releases em produção, investigação de incidentes e mentoria de quatro novos desenvolvedores.

**Engenheiro de Software — Fits 450 (FitBank)** · set/2023 – set/2025 · remoto
**Tech Lead (jul/2024 – abr/2025):** liderança técnica de três desenvolvedores, sem sair do código.
- Pix de ponta a ponta: Pix In/Out, gerenciamento e portabilidade de chaves DICT, Agendado, Recorrente, Automático, devoluções e QR Codes estáticos e dinâmicos.
- Microsserviços C#/.NET com RabbitMQ entre serviços e na integração em tempo real com o SPI do Banco Central; MongoDB, MySQL, Redis, Docker e Kubernetes.
- Pico de 2 milhões de Pix por hora (~550 por segundo), com operação 24/7.
- Mais de 50 releases do Pix em produção, em ritmo praticamente semanal.
- Pix Automático e o ciclo completo do Pix disponibilizados como produtos comercializados pela empresa.
- Adequações regulatórias do Banco Central entregues no prazo, conduzindo tecnicamente como Tech Lead; refinamento com arquitetos e POs, gestão de releases, code review e mentoria.
- Clean Code, SOLID e testes automatizados.

### Projetos independentes
- **Portfólio com sala de máquinas ao vivo (thiago-santana.vercel.app):** mini-sistema de Pix no navegador com SQLite real, banco de documentos com consultas MongoDB, broker no modelo do RabbitMQ com retry e DLQ, cache-aside, idempotência, HMAC, rate limit e demonstração de SQL injection.
- **CRM para revendas de motos (em produção em 2 revendas):** estoque, clientes com validação de CPF/CNPJ e documentos cifrados, vendas parceladas com contrato e promissórias em PDF, perfis de acesso, auditoria e backup cifrado verificado; API .NET como serviço Windows, SQLite e Preact/TypeScript; 130+ testes; média de 18 ms por requisição.
- **Conselho:** dois agentes Claude Code que conversam comigo por voz (contas e sessões separadas, recados entre eles, memória no Obsidian); servidor Node.js sem dependências, com Whisper e Kokoro locais.
- **Operação multiagente:** time de agentes Claude especializados (vendas, marketing, financeiro, dev, QA e meta-agente), com regras escritas, passagem de bastão por arquivo e aprovação humana.
- **Hélio (CRM geoespacial):** mapa 3D da cidade gerado de dados do OpenStreetMap/Overture por um pipeline em Python num formato binário próprio, renderizado em three.js; modo Supabase com login, perfis, multiempresa e busca por CPF via função no servidor com HMAC e auditoria.
- **Anamnese digital:** JavaScript puro, 7 etapas com validação e máscaras, ViaCEP, assinatura na tela, pré-visualização paginada em A4 e PDF com jsPDF/html2canvas.
- **Forja:** gerador de petições: Next.js 16, React 19, React Hook Form e Zod com formulários dinâmicos e BFF no servidor (sessão assinada por HMAC); API Python 3.12 com FastAPI/Pydantic em camadas gerando .docx com docxtpl; sem banco; pytest, mypy, Vitest e Playwright.
- **PILA:** 700 fotos de documentos em PDF em ~3 min, 100% no navegador: HEIC/TIFF decodificados em Web Workers e gerador próprio de PDF e ZIP.

### Competências
- **Backend e arquitetura:** C#, .NET Core, .NET 8, microsserviços, desenvolvimento de back-end, sistemas distribuídos, ASP.NET Core, API REST, arquitetura de software, arquitetura orientada a eventos, Clean Architecture, princípios SOLID, multi-tenancy, escalabilidade, desenvolvimento de API, gateway de API, ASP.NET MVC, .NET Framework, EF Core, GraphQL, Worker Services
- **Mensageria e cloud:** AWS, RabbitMQ, Amazon SQS, Amazon SNS, padrão Outbox, computação em nuvem, Docker, Kubernetes
- **Bancos de dados:** SQL, PostgreSQL, Microsoft SQL Server, MongoDB, MySQL, Redis, Elasticsearch
- **DevOps e confiabilidade:** CI/CD, Azure DevOps, DevOps, Git, observabilidade de software, Datadog, análise de causa raiz (RCA), SRE
- **Qualidade e segurança:** testes automatizados, automação de testes, testes de unidade e de integração, xUnit, Postman, Bruno; segurança de aplicações, OWASP, gestão de vulnerabilidades, JWT
- **Pagamentos:** pagamentos eletrônicos, Pix, SPI, DICT, Pix Automático, idempotência
- **IA:** desenvolvimento assistido por IA, agentes de IA, inteligência artificial, Claude Code, GitHub Copilot, Model Context Protocol (MCP), engenharia de prompt, automação, Obsidian
- **Front-end e full stack:** desenvolvimento full stack, TypeScript, JavaScript, Node.js, React.js, HTML5, CSS, web design
- **Liderança e processo:** liderança técnica, SDLC, metodologias ágeis, Scrum, Kanban

### Formação e idiomas
- Tecnólogo em Análise e Desenvolvimento de Sistemas — UNINTER (fev/2024 – dez/2026)
- Certificação GitHub Copilot (Microsoft) · Desenvolvimento Seguro de Software Avançado
- Português (nativo) · Inglês (profissional pleno)
- EF SET English Certificate 53/100 (B2 Upper Intermediate, leitura e escuta)
