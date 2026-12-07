// Réplica da Forja: formulário curto → petição gerada a partir de modelo. Dados fictícios.
import type { Lang } from '../content';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const MODELOS: Record<string, { titulo: string; direito: string; pedidos: string[] }> = {
  cobranca: { titulo: 'AÇÃO DE COBRANÇA', direito: 'O inadimplemento da obrigação autoriza o credor a exigir o valor devido, acrescido de correção monetária e juros de mora, nos termos do Código Civil.', pedidos: ['a citação do réu para, querendo, apresentar defesa;', 'a condenação do réu ao pagamento de {valor}, com correção monetária e juros de mora;', 'a condenação do réu nas custas e honorários advocatícios.'] },
  danos: { titulo: 'AÇÃO DE INDENIZAÇÃO POR DANOS MORAIS', direito: 'Aquele que, por ato ilícito, causar dano a outrem, ainda que exclusivamente moral, fica obrigado a repará-lo, conforme o Código Civil.', pedidos: ['a citação do réu;', 'a condenação do réu ao pagamento de indenização por danos morais no valor de {valor};', 'a inversão do ônus da prova, por se tratar de relação de consumo;', 'a condenação nas custas e honorários.'] },
};

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  el.innerHTML = `
    <div class="dm-split">
      <form class="dm-form" data-f>
        <label>${tx('Tipo de ação', 'Case type')}<select name="tipo"><option value="cobranca">${tx('Ação de cobrança', 'Debt collection')}</option><option value="danos">${tx('Indenização por danos morais', 'Moral damages claim')}</option></select></label>
        <label>${tx('Autor', 'Plaintiff')}<input name="autor" value="João da Silva (fictício)"></label>
        <label>${tx('Réu', 'Defendant')}<input name="reu" value="Loja Exemplo LTDA (fictícia)"></label>
        <label>${tx('Valor (R$)', 'Amount (R$)')}<input name="valor" value="4.850,00"></label>
        <label>${tx('Fatos (resumo)', 'Facts (summary)')}<textarea name="fatos" rows="3">O autor vendeu mercadorias ao réu em agosto de 2026, com pagamento para 30 dias, que não foi realizado apesar de duas notificações.</textarea></label>
        <button class="btn btn-primary btn-small">${tx('Gerar petição', 'Generate petition')}</button>
      </form>
      <article class="fj-doc" data-doc></article>
    </div>`;
  const form = el.querySelector<HTMLFormElement>('[data-f]')!;
  const gen = () => {
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const m = MODELOS[d.tipo]; const valor = `R$ ${esc(d.valor)}`;
    el.querySelector('[data-doc]')!.innerHTML = `
      <p class="fj-c">EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE CRATEÚS/CE</p>
      <p><b>${esc(d.autor)}</b>, já qualificado(a), por seu advogado, vem propor a presente</p>
      <p class="fj-c"><b>${m.titulo}</b></p>
      <p>em face de <b>${esc(d.reu)}</b>, pelos fatos e fundamentos a seguir.</p>
      <h6>I · DOS FATOS</h6><p>${esc(d.fatos)}</p>
      <h6>II · DO DIREITO</h6><p>${m.direito}</p>
      <h6>III · DOS PEDIDOS</h6><ol>${m.pedidos.map((p) => `<li>${p.replace('{valor}', valor)}</li>`).join('')}</ol>
      <p>Dá-se à causa o valor de ${valor}.</p>
      <p class="fj-c">Crateús/CE, ${new Date().toLocaleDateString('pt-BR')}.<br>_____________________<br>Advogado(a) · OAB/CE</p>
      <p class="dm-muted">${tx('Modelo de demonstração com dados fictícios. Não é peça real.', 'Demo template with fictitious data. Not a real filing. The petition itself is generated in Portuguese, as filed in Brazilian courts.')}</p>`;
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); gen(); });
  form.tipo.addEventListener('change', gen);
  gen();
}
