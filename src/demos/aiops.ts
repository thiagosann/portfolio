// Réplica do Bravo AI Ops: pedido → orquestrador → agentes passando o bastão por arquivo → rascunho para aprovação.
import type { Lang } from '../content';

type T = { pt: string; en: string };
type Step = { agent: string; file: string; text: T };
// Dados fictícios. Os agentes passam o bastão por arquivo; nada sai sem aprovação humana.
const FLOWS: { label: T; ask: T; steps: Step[]; draft: T }[] = [
  {
    label: { pt: 'Proposta para a padaria', en: 'Proposal for the bakery' },
    ask: { pt: '/proposta Padaria do Sertão quer site com pedido pelo WhatsApp', en: '/proposal Padaria do Sertão wants a site with WhatsApp ordering' },
    steps: [
      { agent: 'direcao', file: 'handoff/01-briefing.md', text: { pt: 'Cliente: Padaria do Sertão (fictício). Dor: pouca avaliação no Google, pedidos só por telefone. Objetivo: +avaliações e pedido pelo WhatsApp.', en: 'Client: Padaria do Sertão (fictitious). Pain: few Google reviews, phone-only orders. Goal: more reviews and WhatsApp ordering.' } },
      { agent: 'vendas', file: 'handoff/02-escopo.md', text: { pt: 'Pacote: landing com cardápio + botão WhatsApp e Google Meu Negócio. Prazo: 10 dias.', en: 'Package: landing page with menu + WhatsApp button and Google Business Profile. Timeline: 10 days.' } },
      { agent: 'financeiro', file: 'handoff/03-preco.md', text: { pt: 'Horas de site + domínio. Margem mínima respeitada. Parcelamento em 2x.', en: 'Site hours + domain. Minimum margin respected. Split into 2 payments.' } },
      { agent: 'marketing', file: 'handoff/04-copy.md', text: { pt: 'Título: “Pão quentinho, pedido sem fila.” Fotos reais do balcão, nada de banco de imagem.', en: 'Headline: “Fresh bread, no queue.” Real photos of the counter, no stock images.' } },
    ],
    draft: { pt: 'Proposta · Padaria do Sertão\n\n1. Site com cardápio e pedido no WhatsApp\n2. Google Meu Negócio configurado\n\nPrazo: 10 dias úteis · 2x sem juros', en: 'Proposal · Padaria do Sertão\n\n1. Site with menu and WhatsApp ordering\n2. Google Business Profile set up\n\nTimeline: 10 business days · 2 interest-free payments' },
  },
  {
    label: { pt: 'Posts da semana', en: 'This week’s posts' },
    ask: { pt: '/instagram planeja a semana com base nas métricas reais', en: '/instagram plan the week from real metrics' },
    steps: [
      { agent: 'marketing', file: 'handoff/01-metricas.json', text: { pt: '{ "melhor_horario": "19h", "formato_top": "reels", "alcance_medio_reels": "3,1x o de foto" }  ← via MCP (dados de exemplo)', en: '{ "best_time": "7pm", "top_format": "reels", "avg_reels_reach": "3.1x photos" }  ← via MCP (sample data)' } },
      { agent: 'direcao', file: 'handoff/02-pauta.md', text: { pt: 'Seg: bastidor de código · Qua: antes/depois de site · Sex: case do CRM de motos.', en: 'Mon: behind the code · Wed: site before/after · Fri: the dealer CRM case.' } },
      { agent: 'dev', file: 'handoff/03-assets.md', text: { pt: 'Gravar tela do site da retífica (motor acelerando) em 9:16, 12 s.', en: 'Screen-record the engine shop site (revving engine) in 9:16, 12 s.' } },
    ],
    draft: { pt: 'Calendário · semana 49\n\nSEG 19h  reels · bastidor de código\nQUA 19h  carrossel · antes/depois\nSEX 19h  reels · CRM de motos\n\nLegendas prontas para revisão.', en: 'Calendar · week 49\n\nMON 7pm  reels · behind the code\nWED 7pm  carousel · before/after\nFRI 7pm  reels · dealer CRM\n\nCaptions ready for review.' },
  },
  {
    label: { pt: 'Leads de hoje', en: 'Today’s leads' },
    ask: { pt: '/leads quem eu sigo hoje?', en: '/leads who do I follow up today?' },
    steps: [
      { agent: 'vendas', file: 'handoff/01-pipeline.csv', text: { pt: '5 leads abertos · 2 sem resposta há 3+ dias · 1 pediu orçamento ontem (dados de exemplo)', en: '5 open leads · 2 silent for 3+ days · 1 asked for a quote yesterday (sample data)' } },
      { agent: 'direcao', file: 'handoff/02-prioridade.md', text: { pt: '1º quem pediu orçamento (quente). 2º follow-up leve nos dois parados. Resto: semana que vem.', en: '1st the one who asked for a quote (hot). 2nd a light follow-up on the two stalled ones. The rest: next week.' } },
    ],
    draft: { pt: 'Follow-ups de hoje\n\n1. Lead A · enviar orçamento (quente)\n2. Lead B · “Conseguiu ver a proposta?”\n3. Lead C · “Posso te ajudar a decidir?”\n\nMensagens prontas, nada enviado.', en: 'Today’s follow-ups\n\n1. Lead A · send quote (hot)\n2. Lead B · “Did you get a chance to see the proposal?”\n3. Lead C · “Can I help you decide?”\n\nMessages ready, nothing sent.' },
  },
];
const AGENTS: Record<string, T> = { direcao: { pt: 'direção', en: 'director' }, vendas: { pt: 'vendas', en: 'sales' }, marketing: { pt: 'marketing', en: 'marketing' }, financeiro: { pt: 'financeiro', en: 'finance' }, dev: { pt: 'dev', en: 'dev' } };

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  const agents = Object.keys(AGENTS);
  el.innerHTML = `
    <div class="ai-top">
      <div class="dm-presets">${FLOWS.map((f, i) => `<button type="button" data-flow="${i}">${f.label[lang]}</button>`).join('')}</div>
      <code class="ai-ask mono" data-ask>${tx('escolha um pedido acima', 'pick a request above')}</code>
    </div>
    <div class="ai-board">
      <div class="ai-agents"><div class="ai-node master">master · ${tx('orquestrador', 'orchestrator')}</div>${agents.map((a) => `<div class="ai-node" data-agent="${a}">${AGENTS[a][lang]}</div>`).join('')}</div>
      <div class="ai-files" data-files></div>
      <div class="ai-draft" data-draft><p class="dm-muted">${tx('O rascunho aparece aqui, esperando a sua aprovação.', 'The draft shows up here, waiting for your approval.')}</p></div>
    </div>`;
  const $ = (s: string) => el.querySelector<HTMLElement>(s)!;
  let run = 0;
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  async function type(node: HTMLElement, text: string, id: number) {
    node.textContent = '';
    for (let i = 0; i < text.length; i += 3) { if (id !== run) return; node.textContent = text.slice(0, i + 3); await sleep(12); }
  }
  el.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-flow]');
    if (b) {
      const id = ++run; const f = FLOWS[+b.dataset.flow!];
      $('[data-ask]').textContent = `> ${f.ask[lang]}`;
      $('[data-files]').innerHTML = ''; $('[data-draft]').innerHTML = '';
      el.querySelectorAll('.ai-node').forEach((n) => n.classList.remove('on', 'done'));
      el.querySelector('.master')!.classList.add('on');
      for (const s of f.steps) {
        if (id !== run) return;
        const node = el.querySelector(`[data-agent="${s.agent}"]`)!;
        node.classList.add('on');
        const card = document.createElement('div'); card.className = 'ai-file';
        card.innerHTML = `<span class="mono">${AGENTS[s.agent][lang]} → ${s.file}</span><pre></pre>`;
        $('[data-files]').appendChild(card);
        await type(card.querySelector('pre')!, s.text[lang], id);
        node.classList.remove('on'); node.classList.add('done');
        await sleep(250);
      }
      if (id !== run) return;
      el.querySelector('.master')!.classList.remove('on');
      $('[data-draft]').innerHTML = `<span class="mono ai-wait">⏸ ${tx('aguardando sua aprovação', 'awaiting your approval')}</span><pre></pre><div class="dm-row"><button class="btn btn-primary btn-small" data-ok>${tx('Aprovar', 'Approve')}</button><button class="btn btn-small" data-no>${tx('Pedir ajuste', 'Request changes')}</button></div>`;
      await type($('[data-draft] pre'), f.draft[lang], id);
    }
    if ((e.target as HTMLElement).closest('[data-ok]')) $('[data-draft] .ai-wait').textContent = tx('✓ aprovado por Thiago · enviado', '✓ approved by Thiago · sent');
    if ((e.target as HTMLElement).closest('[data-no]')) $('[data-draft] .ai-wait').textContent = tx('↺ voltou para o agente com o seu comentário', '↺ sent back to the agent with your note');
  });
}
