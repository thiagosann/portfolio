// Réplica do meu método de QA com agentes (dados e cenários fictícios):
// test plan (MCP) → massa de dados no banco (SQL) → coleção no Bruno → pré-execução e validação.
import type { Lang } from '../content';

type Sc = { id: string; pt: string; en: string; method: string; path: string; expect: number; sql: string; body: Record<string, unknown>; flaky?: boolean };
const SC: Sc[] = [
  { id: 'CT-01', pt: 'Abertura PF com CPF válido', en: 'Individual account, valid CPF', method: 'post', path: '/onboarding/accounts', expect: 201, sql: "SELECT id, cpf FROM prospects WHERE status = 'APROVADO' LIMIT 1", body: { type: 'PF', document: '{{cpf}}', brand: 'A' } },
  { id: 'CT-02', pt: 'CPF com dígito inválido', en: 'CPF with invalid check digit', method: 'post', path: '/onboarding/accounts', expect: 422, sql: '-- massa sintética: CPF com DV trocado', body: { type: 'PF', document: '123.456.789-00', brand: 'A' } },
  { id: 'CT-03', pt: 'Menor de idade', en: 'Underage applicant', method: 'post', path: '/onboarding/accounts', expect: 422, sql: "SELECT id, cpf FROM prospects WHERE birth_date > now() - interval '18 years' LIMIT 1", body: { type: 'PF', document: '{{cpf}}', brand: 'A' } },
  { id: 'CT-04', pt: 'Documento de identidade vencido', en: 'Expired ID document', method: 'post', path: '/onboarding/documents', expect: 422, sql: "SELECT prospect_id FROM documents WHERE expires_at < now() LIMIT 1", body: { prospectId: '{{prospectId}}', kind: 'RG' } },
  { id: 'CT-05', pt: 'Reenvio com a mesma chave de idempotência', en: 'Retry with the same idempotency key', method: 'post', path: '/onboarding/accounts', expect: 409, sql: "SELECT idempotency_key FROM account_requests ORDER BY created_at DESC LIMIT 1", body: { type: 'PF', document: '{{cpf}}', brand: 'A' } },
  { id: 'CT-06', pt: 'Mesma pessoa na marca B (multi-tenant)', en: 'Same person on brand B (multi-tenant)', method: 'post', path: '/onboarding/accounts', expect: 201, sql: "SELECT cpf FROM accounts WHERE brand = 'A' AND cpf NOT IN (SELECT cpf FROM accounts WHERE brand = 'B') LIMIT 1", body: { type: 'PF', document: '{{cpf}}', brand: 'B' }, flaky: true },
  { id: 'CT-07', pt: 'Empresa contratando folha de pagamento', en: 'Company signing up for payroll', method: 'post', path: '/payroll/contracts', expect: 201, sql: "SELECT cnpj FROM companies WHERE kyc_status = 'OK' LIMIT 1", body: { cnpj: '{{cnpj}}', employees: 42 } },
  { id: 'CT-08', pt: 'Funcionário recebendo salário em conta nova', en: 'Employee receiving salary in a new account', method: 'post', path: '/payroll/payments', expect: 202, sql: "SELECT e.cpf, c.id FROM employees e JOIN payroll_contracts c ON c.company_id = e.company_id LIMIT 1", body: { contractId: '{{contractId}}', amount: 3250.0 } },
  { id: 'CT-09', pt: 'Cliente migrado do banco legado', en: 'Customer migrated from the legacy bank', method: 'get', path: '/onboarding/accounts/{{accountId}}', expect: 200, sql: "SELECT id FROM accounts WHERE origin = 'MIGRACAO' LIMIT 1", body: {} },
  { id: 'CT-10', pt: 'Integração externa fora do ar (retry)', en: 'Third-party integration down (retry)', method: 'post', path: '/onboarding/accounts', expect: 202, sql: '-- mock da integração externa retornando 503 nas 2 primeiras tentativas', body: { type: 'PF', document: '{{cpf}}', brand: 'A' } },
  { id: 'CT-11', pt: 'Conta encerrada tentando reabrir', en: 'Closed account trying to reopen', method: 'post', path: '/onboarding/accounts', expect: 422, sql: "SELECT cpf FROM accounts WHERE status = 'ENCERRADA' LIMIT 1", body: { type: 'PF', document: '{{cpf}}', brand: 'A' } },
];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function bru(s: Sc, i: number) {
  const body = Object.keys(s.body).length ? `\nbody:json {\n  ${JSON.stringify(s.body, null, 2).replace(/\n/g, '\n  ')}\n}\n` : '';
  return `meta {\n  name: ${s.id} ${s.pt}\n  type: http\n  seq: ${i + 1}\n}\n\n${s.method} {\n  url: {{baseUrl}}${s.path}\n  body: ${body ? 'json' : 'none'}\n  auth: bearer\n}\n${body}\nassert {\n  res.status: eq ${s.expect}\n}\n`;
}

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  el.innerHTML = `
    <div class="qa">
      <div class="qa-head">
        <div class="qa-src">
          <span class="qa-chip ado">Azure DevOps · MCP</span><span class="qa-chip db">SQL</span><span class="qa-chip bru">Bruno</span><span class="qa-chip ai">${tx('agentes', 'agents')}</span>
        </div>
        <button class="btn btn-primary btn-small" data-go>▶ ${tx('Rodar o agente de QA', 'Run the QA agent')}</button>
      </div>
      <div class="qa-stages mono">${['Test plan', tx('Massa no banco', 'DB fixtures'), tx('Coleção Bruno', 'Bruno collection'), tx('Pré-validação', 'Pre-flight'), tx('Pronto', 'Ready')].map((s, i) => `<span data-st="${i}"><i>${i + 1}</i>${s}</span>`).join('')}</div>
      <div class="qa-board">
        <div class="qa-plan"><p class="mono dm-label">Test plan · TP-0042 · ${tx('Cadastro e pagamentos (exemplo)', 'Onboarding & payments (sample)')}</p><ol data-plan>${SC.map((s) => `<li data-sc="${s.id}"><span class="mono">${s.id}</span><b>${lang === 'pt' ? s.pt : s.en}</b><em class="mono" data-res></em></li>`).join('')}</ol></div>
        <div class="qa-right">
          <div class="qa-tree mono" data-tree><span>📁 bruno/exemplo-tp-0042/</span></div>
          <pre class="qa-file" data-file>${tx('Clique em “Rodar o agente de QA”.', 'Click “Run the QA agent”.')}</pre>
        </div>
      </div>
      <p class="qa-final" data-final></p>
      <p class="dm-muted">${tx('Réplica com cenários e dados fictícios do meu método de QA com agentes: ler o test plan, buscar a massa no banco, montar os cenários no Bruno e pré-validar cada um. Do test plan ao teste pronto, sem trabalho manual.', 'A replica, with fictitious scenarios and data, of my agent-based QA method: read the test plan, fetch test data from the database, build the scenarios in Bruno and pre-validate each one. From test plan to ready-to-run test, zero manual work.')}</p>
    </div>`;
  const $ = (s: string) => el.querySelector<HTMLElement>(s)!;
  let run = 0;
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const stage = (i: number) => el.querySelectorAll<HTMLElement>('[data-st]').forEach((s) => { const k = +s.dataset.st!; s.classList.toggle('on', k === i); s.classList.toggle('done', k < i); });
  const show = (txt: string) => { $('[data-file]').textContent = txt; };

  el.querySelector('[data-go]')!.addEventListener('click', async () => {
    const id = ++run;
    const live = () => id === run;
    el.querySelectorAll<HTMLElement>('[data-sc]').forEach((li) => { li.className = ''; li.querySelector('[data-res]')!.textContent = ''; });
    $('[data-tree]').innerHTML = '<span>📁 bruno/exemplo-tp-0042/</span>';
    $('[data-final]').textContent = '';

    stage(0);
    show(`mcp__azure-devops.get_test_plan({ id: 4821 })\n\n→ ${SC.length} ${tx('casos de teste encontrados', 'test cases found')}\n→ ${tx('passos e resultados esperados lidos', 'steps and expected results read')}`);
    for (const s of SC) { if (!live()) return; el.querySelector(`[data-sc="${s.id}"]`)!.classList.add('read'); await sleep(90); }
    await sleep(500);

    stage(1);
    for (const s of SC) {
      if (!live()) return;
      show(`-- ${s.id} · ${s.pt}\n${s.sql};\n\n→ ${s.sql.startsWith('--') ? tx('massa gerada', 'fixture generated') : tx('1 registro encontrado', '1 record found')}`);
      el.querySelector(`[data-sc="${s.id}"]`)!.classList.add('data');
      await sleep(260);
    }

    stage(2);
    for (const [i, s] of SC.entries()) {
      if (!live()) return;
      const name = `${String(i + 1).padStart(2, '0')}-${slug(s.pt)}.bru`;
      $('[data-tree]').insertAdjacentHTML('beforeend', `<span class="qa-f">└ ${esc(name)}</span>`);
      show(bru(s, i));
      await sleep(230);
    }

    stage(3);
    for (const s of SC) {
      if (!live()) return;
      const li = el.querySelector<HTMLElement>(`[data-sc="${s.id}"]`)!;
      const res = li.querySelector<HTMLElement>('[data-res]')!;
      li.classList.add('running'); res.textContent = '…';
      await sleep(280);
      if (s.flaky) {
        li.classList.add('fail'); res.textContent = `409 ≠ ${s.expect}`;
        show(`${s.id} ${tx('falhou na pré-validação', 'failed pre-flight')}: ${tx('esperado', 'expected')} ${s.expect}, ${tx('recebido', 'got')} 409.\n\n${tx('Diagnóstico do agente: a massa escolhida já tinha conta na marca B (cadastro feito por outro teste).', 'Agent diagnosis: the chosen fixture already had a brand B account (created by another test).')}\n${tx('Ação: buscar outro CPF sem conta na marca B e regravar o .bru.', 'Action: fetch another CPF with no brand B account and rewrite the .bru.')}\n\nSELECT cpf FROM accounts WHERE brand = 'A'\n  AND cpf NOT IN (SELECT cpf FROM accounts WHERE brand = 'B')\n  AND created_at < now() - interval '1 day' LIMIT 1;`);
        await sleep(1700);
        if (!live()) return;
        li.classList.remove('fail'); res.textContent = `${s.expect} ✓ ${tx('(corrigido)', '(fixed)')}`; li.classList.add('ok');
      } else {
        li.classList.add('ok'); res.textContent = `${s.expect} ✓`;
      }
      li.classList.remove('running');
    }

    stage(4);
    show(`✓ ${SC.length}/${SC.length} ${tx('cenários prontos e pré-validados', 'scenarios ready and pre-validated')}\n✓ ${tx('requests montadas no Bruno, com massa real de homologação', 'requests built in Bruno, with real staging fixtures')}\n✓ ${tx('1 cenário corrigido sozinho pelo agente', '1 scenario fixed by the agent on its own')}\n\n${tx('Próximo passo humano: disparar e tirar o print.', 'Next human step: fire it and take the screenshot.')}`);
    $('[data-final]').innerHTML = `<b>${SC.length}/${SC.length}</b> ${tx('cenários prontos. Só disparar e printar. Manualidade: zero.', 'scenarios ready. Just fire and screenshot. Manual work: zero.')}`;
  });
}
