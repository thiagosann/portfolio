// Réplica do Conselho: dois agentes (Max e PC) que respondem por voz.
// No projeto real: push-to-talk → Whisper local → Claude Code (sessão por rosto) → Kokoro (voz) .
// Aqui as respostas são roteirizadas e a voz é a do próprio navegador (Web Speech API).
import type { Lang } from '../content';

type Who = 'max' | 'pc';
const QA: { q: { pt: string; en: string }; max: { pt: string; en: string }; pc: { pt: string; en: string } }[] = [
  {
    q: { pt: 'Qual a prioridade de hoje?', en: 'What’s the priority today?' },
    max: { pt: 'Hoje o foco é fechar o deploy da correção e revisar o PR do onboarding. Deixei os dois no topo da lista.', en: 'Today the focus is shipping the fix and reviewing the onboarding PR. I put both at the top of the list.' },
    pc: { pt: 'Concordo. E não esquece o treino às seis. Já deixei o lembrete no cofre.', en: 'Agreed. And don’t forget the workout at six. I left a reminder in the vault.' },
  },
  {
    q: { pt: 'O que mudou no cofre ontem?', en: 'What changed in the vault yesterday?' },
    max: { pt: 'Atualizei o status do portfólio e anotei duas decisões de arquitetura. Os links estão na tela.', en: 'I updated the portfolio status and logged two architecture decisions. The links are on screen.' },
    pc: { pt: 'Do meu lado, só a rotina da semana. Nada sensível aparece aqui.', en: 'On my side, just the weekly routine. Nothing sensitive shows up here.' },
  },
  {
    q: { pt: 'Resume o incidente de ontem.', en: 'Summarize yesterday’s incident.' },
    max: { pt: 'O erro começou depois de um merge às quatorze e dez. Cruzei o log com os PRs e achei a mudança. Já tem correção em revisão.', en: 'The error started after a merge at two ten. I matched the log with the PRs and found the change. A fix is already in review.' },
    pc: { pt: 'Anotei no cofre como lição aprendida, para o próximo incidente ser mais rápido.', en: 'I logged it in the vault as a lesson learned, so the next incident is faster.' },
  },
];

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  const t = (x: { pt: string; en: string }) => x[lang];
  const canSpeak = 'speechSynthesis' in window;
  el.innerHTML = `
    <div class="cs">
      <div class="cs-faces">
        ${(['max', 'pc'] as Who[]).map((w) => `
          <div class="cs-face ${w}" data-face="${w}">
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="cs-ring"/><circle cx="44" cy="52" r="6" class="cs-eye"/><circle cx="76" cy="52" r="6" class="cs-eye"/><rect x="42" y="76" width="36" height="6" rx="3" class="cs-mouth"/></svg>
            <b>${w === 'max' ? 'Max' : 'PC'}</b><small class="mono">${w === 'max' ? tx('trabalho · voz feminina', 'work · female voice') : tx('pessoal · voz masculina', 'personal · male voice')}</small>
            <p class="cs-say" data-say></p>
          </div>`).join('')}
      </div>
      <div class="cs-pipe mono">${['🎙 push-to-talk', 'Whisper · STT', 'Claude Code · sessão', 'Kokoro · TTS', tx('Obsidian · memória', 'Obsidian · memory')].map((s, i) => `<span data-p="${i}">${s}</span>`).join('<i>→</i>')}</div>
      <div class="cs-ctl">
        <div class="dm-presets">${QA.map((x, i) => `<button type="button" data-q="${i}">${t(x.q)}</button>`).join('')}</div>
        <div class="dm-row">
          <label class="dm-inline">${tx('Para', 'To')} <select data-to><option value="both">${tx('Os dois', 'Both')}</option><option value="max">Max</option><option value="pc">PC</option></select></label>
          <button class="btn btn-small" type="button" data-pass>${tx('Passar a palavra', 'Pass the word')} ⇄</button>
          <label class="dm-inline"><input type="checkbox" data-voice ${canSpeak ? 'checked' : 'disabled'}> ${tx('voz', 'voice')}</label>
        </div>
      </div>
      <p class="dm-muted">${tx('Réplica com respostas roteirizadas e a voz do próprio navegador. No projeto real, cada rosto é uma sessão do Claude Code em conta própria, com Whisper e Kokoro rodando local e memória no Obsidian.', 'A replica with scripted answers and the browser’s own voice. In the real project, each face is a Claude Code session on its own account, with Whisper and Kokoro running locally and memory in Obsidian.')}</p>
    </div>`;
  const $ = (s: string) => el.querySelector<HTMLElement>(s)!;
  let last: { who: Who; text: string } | null = null;
  let run = 0;
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const pipe = (i: number) => el.querySelectorAll<HTMLElement>('[data-p]').forEach((p) => p.classList.toggle('on', +p.dataset.p! === i));

  function speak(who: Who, text: string) {
    return new Promise<void>((done) => {
      const box = el.querySelector<HTMLElement>(`[data-face="${who}"]`)!;
      box.classList.add('talking');
      box.querySelector<HTMLElement>('[data-say]')!.textContent = text;
      const end = () => { box.classList.remove('talking'); done(); };
      if (!canSpeak || !$('[data-voice]').matches(':checked')) { setTimeout(end, Math.min(4000, 900 + text.length * 35)); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
      const voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang === 'pt' ? 'pt' : 'en'));
      if (voices.length) u.voice = voices[who === 'max' ? 0 : Math.min(1, voices.length - 1)];
      u.pitch = who === 'max' ? 1.15 : 0.85;
      u.onend = end; u.onerror = end;
      speechSynthesis.speak(u);
    });
  }

  async function ask(i: number) {
    const id = ++run;
    if (canSpeak) speechSynthesis.cancel();
    el.querySelectorAll<HTMLElement>('[data-say]').forEach((s) => (s.textContent = ''));
    const to = ($('[data-to]') as HTMLSelectElement).value;
    const who: Who[] = to === 'both' ? ['max', 'pc'] : [to as Who];
    for (const w of who) {
      for (let k = 0; k < 3; k++) { if (id !== run) return; pipe(k); await sleep(380); }
      if (id !== run) return;
      pipe(3);
      const text = t(QA[i][w]);
      await speak(w, text);
      last = { who: w, text };
      pipe(4); await sleep(300);
    }
    pipe(-1);
  }
  el.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.q) ask(+b.dataset.q);
    if (b.dataset.pass !== undefined && last) {
      const other: Who = last.who === 'max' ? 'pc' : 'max';
      const id = ++run;
      for (let k = 1; k < 3; k++) { if (id !== run) return; pipe(k); await sleep(380); }
      pipe(3);
      await speak(other, tx(`Sobre o que ${last.who === 'max' ? 'o Max' : 'o PC'} disse: faz sentido, e eu complemento no cofre.`, `About what ${last.who === 'max' ? 'Max' : 'PC'} said: it makes sense, and I’ll add to it in the vault.`));
      pipe(-1);
    }
  });
}
