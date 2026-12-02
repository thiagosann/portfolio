// Réplica do sistema das lojas de motos: estoque → venda parcelada → recibo e promissórias.
import type { Lang } from '../content';

const brl = (c: number) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function cpfValido(raw: string) {
  const d = raw.replace(/\D/g, '');
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const dv = (n: number) => { let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
  return dv(9) === +d[9] && dv(10) === +d[10];
}

const L = {
  stock: { pt: 'Estoque', en: 'Inventory' }, sold: { pt: 'vendida', en: 'sold' }, client: { pt: 'Cliente', en: 'Customer' },
  down: { pt: 'Entrada (R$)', en: 'Down payment (R$)' }, n: { pt: 'Parcelas', en: 'Installments' }, rate: { pt: 'Juros ao mês', en: 'Monthly interest' },
  sell: { pt: 'Fechar venda', en: 'Close sale' }, cpfBad: { pt: 'CPF inválido (dígito verificador não confere).', en: 'Invalid CPF (check digits don’t match).' },
  pick: { pt: 'Escolha uma moto do estoque.', en: 'Pick a bike from inventory.' }, receipt: { pt: 'Recibo de venda', en: 'Sales receipt' },
  notes: { pt: 'Promissórias', en: 'Promissory notes' }, print: { pt: 'Imprimir', en: 'Print' }, cost: { pt: 'custo oculto para vendedor', en: 'cost hidden from sales staff' },
  role: { pt: 'Perfil', en: 'Role' }, audit: { pt: 'Auditoria', en: 'Audit log' }, gen: { pt: 'gerar CPF de teste', en: 'generate test CPF' },
};

type Moto = { id: number; modelo: string; ano: number; placa: string; preco: number; custo: number; vendida?: boolean };

export function mount(el: HTMLElement, lang: Lang) {
  const t = (x: { pt: string; en: string }) => x[lang];
  const motos: Moto[] = [
    { id: 1, modelo: 'Honda CG 160 Fan', ano: 2024, placa: 'SBX-1A23', preco: 1690000, custo: 1420000 },
    { id: 2, modelo: 'Yamaha Fazer FZ25', ano: 2023, placa: 'PMT-4C56', preco: 2190000, custo: 1880000 },
    { id: 3, modelo: 'Honda Biz 125', ano: 2022, placa: 'OCE-7E89', preco: 1290000, custo: 1050000 },
    { id: 4, modelo: 'Honda Pop 110i', ano: 2025, placa: 'zero km', preco: 1050000, custo: 910000 },
  ];
  const audit: string[] = [];
  let sel = 1, admin = false;

  el.innerHTML = `
    <div class="dm-split">
      <div>
        <div class="dm-row dm-between"><b class="mono dm-label">${t(L.stock)}</b><label class="dm-inline">${t(L.role)} <select data-role><option value="v">Vendedor</option><option value="a">Admin</option></select></label></div>
        <div class="pdv-stock" data-stock></div>
        <form class="dm-form" data-f>
          <label>${t(L.client)}<input name="nome" value="Maria do Carmo (fictícia)"></label>
          <label>CPF <small class="dm-link" data-gen>${t(L.gen)}</small><input name="cpf" value="" placeholder="000.000.000-00"></label>
          <div class="dm-row"><label>${t(L.down)}<input name="entrada" value="3000"></label><label>${t(L.n)}<input name="n" type="number" min="1" max="36" value="12"></label><label>${t(L.rate)}<input name="juros" value="1,99"></label></div>
          <button class="btn btn-primary btn-small" type="submit">${t(L.sell)}</button>
          <p class="dm-verdict" data-err hidden></p>
        </form>
      </div>
      <div><div class="pdv-doc" data-doc><p class="dm-muted">${t(L.pick)}</p></div><details><summary class="mono">${t(L.audit)}</summary><pre class="dm-pre" data-audit></pre></details></div>
    </div>`;
  const $ = (s: string) => el.querySelector<HTMLElement>(s)!;
  const log = (s: string) => { audit.unshift(`${new Date().toISOString().slice(11, 19)} ${admin ? 'admin' : 'vendedor'} · ${s}`); $('[data-audit]').textContent = audit.join('\n'); };

  const renderStock = () => {
    $('[data-stock]').innerHTML = motos.map((m) => `
      <button type="button" class="pdv-moto ${m.id === sel ? 'on' : ''} ${m.vendida ? 'sold' : ''}" data-m="${m.id}" ${m.vendida ? 'disabled' : ''}>
        <b>${m.modelo}</b><small>${m.ano} · ${m.placa}</small><span>${m.vendida ? t(L.sold) : brl(m.preco)}</span>
        <em class="mono">${admin ? `custo ${brl(m.custo)} · margem ${(((m.preco - m.custo) / m.preco) * 100).toFixed(1)}%` : `🔒 ${t(L.cost)}`}</em>
      </button>`).join('');
  };
  el.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-m]');
    if (b) { sel = +b.dataset.m!; renderStock(); }
    if ((e.target as HTMLElement).closest('[data-gen]')) {
      // gera um CPF válido só para teste
      const n = Array.from({ length: 9 }, () => (Math.random() * 10) | 0);
      const dv = (arr: number[]) => { const s = arr.reduce((a, d, i) => a + d * (arr.length + 1 - i), 0); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
      n.push(dv(n)); n.push(dv(n));
      const s = n.join('');
      (el.querySelector('[name=cpf]') as HTMLInputElement).value = `${s.slice(0, 3)}.${s.slice(3, 6)}.${s.slice(6, 9)}-${s.slice(9)}`;
    }
    if ((e.target as HTMLElement).closest('[data-print]')) {
      const w = window.open('', '_blank', 'width=720,height=900');
      if (w) { w.document.write(`<html><head><title>Recibo</title><style>body{font:14px system-ui;padding:32px}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:left}</style></head><body>${$('[data-doc]').innerHTML}</body></html>`); w.document.close(); w.print(); }
    }
  });
  $('[data-role]').addEventListener('change', (e) => { admin = (e.target as HTMLSelectElement).value === 'a'; log(`trocou perfil`); renderStock(); });

  el.querySelector<HTMLFormElement>('[data-f]')!.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as Record<string, string>;
    const err = $('[data-err]');
    const m = motos.find((x) => x.id === sel && !x.vendida);
    if (!m) { err.hidden = false; err.className = 'dm-verdict bad'; err.textContent = t(L.pick); return; }
    if (!cpfValido(d.cpf)) { err.hidden = false; err.className = 'dm-verdict bad'; err.textContent = t(L.cpfBad); log(`venda recusada: CPF inválido`); return; }
    err.hidden = true;
    const entrada = Math.round(parseFloat(d.entrada.replace(/\./g, '').replace(',', '.')) * 100) || 0;
    const n = Math.max(1, Math.min(36, +d.n || 1));
    const i = (parseFloat(d.juros.replace(',', '.')) || 0) / 100;
    const pv = Math.max(0, m.preco - entrada);
    const pmt = i > 0 ? Math.round((pv * i) / (1 - Math.pow(1 + i, -n))) : Math.round(pv / n);
    const hoje = new Date();
    const rows = Array.from({ length: n }, (_, k) => { const dt = new Date(hoje.getFullYear(), hoje.getMonth() + k + 1, Math.min(hoje.getDate(), 28)); return `<tr><td>${String(k + 1).padStart(2, '0')}/${n}</td><td>${dt.toLocaleDateString('pt-BR')}</td><td>${brl(pmt)}</td></tr>`; }).join('');
    m.vendida = true;
    log(`venda #${1000 + m.id} ${m.modelo} → ${d.nome} · ${n}x ${brl(pmt)}`);
    renderStock();
    $('[data-doc]').innerHTML = `
      <h4>${t(L.receipt)} #${1000 + m.id}</h4>
      <p><b>${esc(d.nome)}</b> · CPF ${esc(d.cpf)}</p>
      <p>${m.modelo} ${m.ano} · ${m.placa}</p>
      <table><tr><th>Valor</th><td>${brl(m.preco)}</td></tr><tr><th>Entrada</th><td>${brl(entrada)}</td></tr><tr><th>Financiado</th><td>${brl(pv)}</td></tr><tr><th>Condição</th><td>${n}x ${brl(pmt)} (${(i * 100).toFixed(2)}% a.m., Price)</td></tr><tr><th>Total</th><td>${brl(entrada + pmt * n)}</td></tr></table>
      <h5 class="mono">${t(L.notes)}</h5>
      <div class="pdv-notes"><table><tr><th>#</th><th>Vencimento</th><th>Valor</th></tr>${rows}</table></div>
      <p class="dm-muted">Crateús-CE, ${hoje.toLocaleDateString('pt-BR')} · documento de demonstração, dados fictícios</p>
      <button class="btn btn-small" type="button" data-print>${t(L.print)}</button>`;
  });
  renderStock();
}
