// Réplica do "agente que cria agentes": descreve a tarefa → devolve a especificação de um agente novo.
// Monta a especificação por regras e modelos no navegador (no fluxo real, quem escreve é o meta-agente).
import type { Lang } from '../content';

type Kind = { match: RegExp; name: string; role: { pt: string; en: string }; tools: string[]; out: string; risk: string };
const KINDS: Kind[] = [
  { match: /3d|model|blender|glb|impress/i, name: 'agente-3d', role: { pt: 'Gera e ajusta modelos 3D a partir de descrição e referências.', en: 'Generates and refines 3D models from descriptions and references.' }, tools: ['three.js', 'glTF exporter', 'render de pré-visualização'], out: 'modelo.glb + 3 renders', risk: 'escala e medidas conferidas antes de imprimir' },
  { match: /v[ií]deo|reels|short|clipe|corte|youtube/i, name: 'agente-video', role: { pt: 'Transcreve, pontua trechos e corta vídeos verticais.', en: 'Transcribes, scores segments and cuts vertical videos.' }, tools: ['Whisper', 'Claude (structured outputs)', 'FFmpeg'], out: 'clipes 9:16 + legendas .srt', risk: 'nada é publicado sem revisão' },
  { match: /insta|post|rede|social|legenda|marketing/i, name: 'agente-instagram', role: { pt: 'Planeja o calendário com métricas reais e escreve legendas.', en: 'Plans the calendar from real metrics and drafts captions.' }, tools: ['MCP de métricas (Windsor.ai)', 'calendário', 'banco de fotos do cliente'], out: 'calendario-semana.md', risk: 'aprovação humana antes de postar' },
  { match: /site|landing|p[áa]gina|web/i, name: 'agente-sites', role: { pt: 'Do briefing ao deploy: estrutura, texto, movimento e SEO local.', en: 'From brief to deploy: structure, copy, motion and local SEO.' }, tools: ['motor de sites', 'Vite', 'Vercel (preview)'], out: 'link de prévia + checklist de SEO', risk: 'deploy em produção só com OK do cliente' },
  { match: /lead|venda|proposta|or[çc]amento|cliente/i, name: 'agente-vendas', role: { pt: 'Prioriza leads, monta propostas e agenda follow-ups.', en: 'Prioritizes leads, drafts proposals and schedules follow-ups.' }, tools: ['pipeline (CSV/CRM)', 'modelos de proposta', 'tabela de preços'], out: 'proposta.md + follow-ups do dia', risk: 'nenhuma mensagem enviada sem aprovação' },
  { match: /incidente|incident|datadog|log/i, name: 'agente-incidentes', role: { pt: 'Cruza o horário do erro nos logs com PRs e código e aponta a mudança que quebrou.', en: 'Matches the error time in logs against PRs and code and points to the breaking change.' }, tools: ['MCP do Azure DevOps', 'Datadog (APM e traces)', 'GitHub Copilot'], out: 'relatorio-causa-raiz.md', risk: 'somente leitura em produção' },
  { match: /test plan|cen[áa]rio|scenario|qa/i, name: 'agente-qa', role: { pt: 'Lê o test plan, busca a massa no banco, monta os cenários no Bruno e pré-valida.', en: 'Reads the test plan, fetches DB fixtures, builds Bruno scenarios and pre-validates them.' }, tools: ['MCP do Azure DevOps', 'SQL', 'Bruno'], out: 'coleção Bruno pronta para disparar', risk: 'só banco de homologação' },
  { match: /c[óo]digo|bug|api|teste|test|deploy|sistema|backend|endpoint|pr/i, name: 'agente-dev', role: { pt: 'Implementa, testa e abre PR seguindo o plano por tarefas.', en: 'Implements, tests and opens PRs following the task plan.' }, tools: ['Claude Code', 'git', 'suíte de testes'], out: 'PR com testes passando', risk: 'merge só após revisão' },
  { match: /financ|cobran|boleto|pagamento|fatura/i, name: 'agente-financeiro', role: { pt: 'Concilia recebimentos e avisa o que está pendente.', en: 'Reconciles payments and flags what’s pending.' }, tools: ['planilha de recebíveis', 'extrato'], out: 'relatorio-pendencias.md', risk: 'somente leitura: não movimenta dinheiro' },
];
const GENERIC: Kind = { match: /.*/, name: 'agente-sob-medida', role: { pt: 'Executa a tarefa descrita em passos verificáveis.', en: 'Carries out the described task in verifiable steps.' }, tools: ['ferramentas mínimas para a tarefa'], out: 'entregável descrito na tarefa', risk: 'aprovação humana no final' };

// Tradução EN das ferramentas, entregas e travas de segurança.
const EN: Record<string, string> = {
  'render de pré-visualização': 'preview render', 'modelo.glb + 3 renders': 'model.glb + 3 renders', 'escala e medidas conferidas antes de imprimir': 'scale and measurements checked before printing',
  'clipes 9:16 + legendas .srt': '9:16 clips + .srt captions', 'nada é publicado sem revisão': 'nothing is published without review',
  'MCP de métricas (Windsor.ai)': 'metrics MCP (Windsor.ai)', 'calendário': 'calendar', 'banco de fotos do cliente': 'client photo library', 'calendario-semana.md': 'weekly-calendar.md', 'aprovação humana antes de postar': 'human approval before posting',
  'motor de sites': 'site engine', 'link de prévia + checklist de SEO': 'preview link + SEO checklist', 'deploy em produção só com OK do cliente': 'production deploy only with the client’s OK',
  'pipeline (CSV/CRM)': 'pipeline (CSV/CRM)', 'modelos de proposta': 'proposal templates', 'tabela de preços': 'price list', 'proposta.md + follow-ups do dia': 'proposal.md + today’s follow-ups', 'nenhuma mensagem enviada sem aprovação': 'no message sent without approval',
  'MCP do Azure DevOps': 'Azure DevOps MCP', 'Datadog (APM e traces)': 'Datadog (APM and traces)', 'relatorio-causa-raiz.md': 'root-cause-report.md', 'somente leitura em produção': 'read-only in production',
  'coleção Bruno pronta para disparar': 'Bruno collection ready to fire', 'só banco de homologação': 'staging database only',
  'suíte de testes': 'test suite', 'PR com testes passando': 'PR with passing tests', 'merge só após revisão': 'merge only after review',
  'planilha de recebíveis': 'receivables spreadsheet', 'extrato': 'bank statement', 'relatorio-pendencias.md': 'pending-items-report.md', 'somente leitura: não movimenta dinheiro': 'read-only: never moves money',
  'ferramentas mínimas para a tarefa': 'minimum tools for the task', 'entregável descrito na tarefa': 'deliverable described in the task', 'aprovação humana no final': 'human approval at the end',
};

const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28);

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  const tr = (s: string) => (lang === 'pt' ? s : EN[s] ?? s);
  const ideas = lang === 'pt'
    ? ['Gerar testes de integração para um endpoint .NET', 'Investigar um incidente cruzando logs do Datadog com PRs', 'Montar os cenários de teste a partir do test plan do QA', 'Revisar PRs e rodar os testes antes do deploy', 'Cortar vídeos de demo do produto em Reels']
    : ['Generate integration tests for a .NET endpoint', 'Investigate an incident by matching Datadog logs with PRs', 'Build test scenarios from the QA test plan', 'Review PRs and run tests before deploy', 'Cut product demo videos into Reels'];
  el.innerHTML = `
    <div class="fx">
      <div class="dm-presets">${ideas.map((i) => `<button type="button" data-idea="${i}">${i}</button>`).join('')}</div>
      <form class="fx-in" data-f><span class="mono">&gt;</span><input name="q" placeholder="${tx('Descreva a tarefa do novo agente…', 'Describe the new agent’s task…')}" value="${ideas[0]}"><button class="btn btn-primary btn-small">${tx('Criar agente', 'Build agent')}</button></form>
      <div class="fx-out">
        <div class="fx-steps" data-steps></div>
        <pre class="fx-spec" data-spec></pre>
      </div>
    </div>`;
  const form = el.querySelector<HTMLFormElement>('[data-f]')!;
  const steps = el.querySelector<HTMLElement>('[data-steps]')!;
  const spec = el.querySelector<HTMLElement>('[data-spec]')!;
  let run = 0;
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  async function build(q: string) {
    const id = ++run;
    const k = KINDS.find((x) => x.match.test(q)) ?? GENERIC;
    const base = k === GENERIC ? `agente-${slug(q).split('-').slice(0, 2).join('-') || 'novo'}` : k.name;
    const name = lang === 'pt' ? base : base === 'agente-sob-medida' ? 'custom-agent' : `${base.replace(/^agente-/, '')}-agent`;
    const phases = tx('entender a tarefa|escolher o papel|limitar as ferramentas|escrever as regras|definir passagem de bastão|ponto de aprovação humana', 'understand the task|pick the role|scope the tools|write the rules|define hand-offs|human approval point').split('|');
    steps.innerHTML = ''; spec.textContent = '';
    for (const ph of phases) {
      if (id !== run) return;
      steps.insertAdjacentHTML('beforeend', `<p class="mono"><span>✓</span> ${ph}</p>`);
      await sleep(220);
    }
    const doc = `# .claude/agents/${name}.md
---
name: ${name}
description: ${k.role[lang]}
tools: [${k.tools.map(tr).join(', ')}]
---

## ${tx('Tarefa', 'Task')}
${q}

## ${tx('Regras', 'Rules')}
- ${tx('Use só as ferramentas listadas acima.', 'Use only the tools listed above.')}
- ${tx('Não invente dados: se faltar informação, pergunte.', 'Don’t make up data: if something is missing, ask.')}
- ${tx('Segurança', 'Safety')}: ${tr(k.risk)}.

## ${tx('Entrega', 'Output')}
${tr(k.out)} → handoff/${name}/${tx('saida', 'output')}.md

## ${tx('Passagem de bastão', 'Hand-off')}
${tx('Escreve o resultado em arquivo; o orquestrador lê e chama o próximo agente.', 'Writes the result to a file; the orchestrator reads it and calls the next agent.')}

## ${tx('Aprovação', 'Approval')}
⏸ ${tx('Nada sai sem o OK do Thiago.', 'Nothing ships without Thiago’s OK.')}`;
    const t0 = performance.now();
    for (;;) {
      if (id !== run) return;
      const k = Math.min(1, (performance.now() - t0) / 1200);
      spec.textContent = doc.slice(0, Math.ceil(doc.length * k));
      if (k >= 1) break;
      await new Promise(requestAnimationFrame);
    }
    spec.textContent = doc;
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); build((form.q as unknown as HTMLInputElement).value.trim() || ideas[0]); });
  el.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-idea]'); if (b) { (form.q as unknown as HTMLInputElement).value = b.dataset.idea!; build(b.dataset.idea!); } });
  build(ideas[0]);
}
