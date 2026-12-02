// Réplica do Bravo AI Ops: pedido → orquestrador → agentes passando o bastão por arquivo → rascunho para aprovação.
import type { Lang } from '../content';

type Step = { agent: string; file: string; text: string };
const FLOWS: { label: { pt: string; en: string }; ask: string; steps: Step[]; draft: string }[] = [
  {
    label: { pt: 'Proposta para a padaria', en: 'Proposal for the bakery' },
    ask: '/proposta Padaria do Sertão quer site + placa NFC de avaliação',
    steps: [
      { agent: 'direção', file: 'handoff/01-briefing.md', text: 'Cliente: Padaria do Sertão (fictício). Dor: pouca avaliação no Google, pedidos só por telefone. Objetivo: +avaliações e pedido pelo WhatsApp.' },
      { agent: 'vendas', file: 'handoff/02-escopo.md', text: 'Pacote: landing com cardápio + botão WhatsApp, Google Meu Negócio, 2 placas NFC (avaliação e Wi-Fi). Prazo: 10 dias.' },
      { agent: 'financeiro', file: 'handoff/03-preco.md', text: 'Custo das placas + horas de site. Margem mínima respeitada. Parcelamento em 2x.' },
      { agent: 'marketing', file: 'handoff/04-copy.md', text: 'Título: “Pão quentinho, pedido sem fila.” Fotos reais do balcão, nada de banco de imagem.' },
    ],
    draft: 'Proposta Bravo Home · Padaria do Sertão\n\n1. Site com cardápio e pedido no WhatsApp\n2. Google Meu Negócio configurado\n3. 2 placas NFC (avaliação + Wi-Fi)\n\nPrazo: 10 dias úteis · 2x sem juros',
  },
  {
    label: { pt: 'Posts da semana', en: 'This week’s posts' },
    ask: '/instagram planeja a semana com base nas métricas reais',
    steps: [
      { agent: 'marketing', file: 'handoff/01-metricas.json', text: '{ "melhor_horario": "19h", "formato_top": "reels", "alcance_medio_reels": "3,1x o de foto" }  ← via MCP (dados de exemplo)' },
      { agent: 'direção', file: 'handoff/02-pauta.md', text: 'Seg: bastidor de instalação · Qua: antes/depois de site · Sex: case da loja automatizada.' },
      { agent: 'dev', file: 'handoff/03-assets.md', text: 'Gravar tela do site da retífica (motor acelerando) em 9:16, 12 s.' },
    ],
    draft: 'Calendário · semana 49\n\nSEG 19h  reels · bastidor de instalação\nQUA 19h  carrossel · antes/depois\nSEX 19h  reels · loja no automático\n\nLegendas prontas para revisão.',
  },
  {
    label: { pt: 'Leads de hoje', en: 'Today’s leads' },
    ask: '/leads quem eu sigo hoje?',
    steps: [
      { agent: 'vendas', file: 'handoff/01-pipeline.csv', text: '5 leads abertos · 2 sem resposta há 3+ dias · 1 pediu orçamento ontem (dados de exemplo)' },
      { agent: 'direção', file: 'handoff/02-prioridade.md', text: '1º quem pediu orçamento (quente). 2º follow-up leve nos dois parados. Resto: semana que vem.' },
    ],
    draft: 'Follow-ups de hoje\n\n1. Lead A · enviar orçamento (quente)\n2. Lead B · “Conseguiu ver a proposta?”\n3. Lead C · “Posso te ajudar a decidir?”\n\nMensagens prontas, nada enviado.',
  },
];

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  const agents = ['direção', 'vendas', 'marketing', 'financeiro', 'dev'];
  el.innerHTML = `
    <div class="ai-top">
      <div class="dm-presets">${FLOWS.map((f, i) => `<button type="button" data-flow="${i}">${f.label[lang]}</button>`).join('')}</div>
      <code class="ai-ask mono" data-ask>${tx('escolha um pedido acima', 'pick a request above')}</code>
    </div>
    <div class="ai-board">
      <div class="ai-agents"><div class="ai-node master">master · orquestrador</div>${agents.map((a) => `<div class="ai-node" data-agent="${a}">${a}</div>`).join('')}</div>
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
      $('[data-ask]').textContent = `> ${f.ask}`;
      $('[data-files]').innerHTML = ''; $('[data-draft]').innerHTML = '';
      el.querySelectorAll('.ai-node').forEach((n) => n.classList.remove('on', 'done'));
      el.querySelector('.master')!.classList.add('on');
      for (const s of f.steps) {
        if (id !== run) return;
        const node = el.querySelector(`[data-agent="${s.agent}"]`)!;
        node.classList.add('on');
        const card = document.createElement('div'); card.className = 'ai-file';
        card.innerHTML = `<span class="mono">${s.agent} → ${s.file}</span><pre></pre>`;
        $('[data-files]').appendChild(card);
        await type(card.querySelector('pre')!, s.text, id);
        node.classList.remove('on'); node.classList.add('done');
        await sleep(250);
      }
      if (id !== run) return;
      el.querySelector('.master')!.classList.remove('on');
      $('[data-draft]').innerHTML = `<span class="mono ai-wait">⏸ ${tx('aguardando sua aprovação', 'awaiting your approval')}</span><pre></pre><div class="dm-row"><button class="btn btn-primary btn-small" data-ok>${tx('Aprovar', 'Approve')}</button><button class="btn btn-small" data-no>${tx('Pedir ajuste', 'Request changes')}</button></div>`;
      await type($('[data-draft] pre'), f.draft, id);
    }
    if ((e.target as HTMLElement).closest('[data-ok]')) $('[data-draft] .ai-wait').textContent = tx('✓ aprovado por Thiago · enviado', '✓ approved by Thiago · sent');
    if ((e.target as HTMLElement).closest('[data-no]')) $('[data-draft] .ai-wait').textContent = tx('↺ voltou para o agente com o seu comentário', '↺ sent back to the agent with your note');
  });
}
