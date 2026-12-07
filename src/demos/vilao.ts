// Réplica do VILAO: HUD pessoal com missões, XP, sequência e briefing.
import type { Lang } from '../content';

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  const missions = [
    { k: 'treino', pt: 'Treino (perna) · progressão de carga', en: 'Workout (legs) · progressive overload', xp: 40 },
    { k: 'ingles', pt: 'Inglês · 30 min de listening', en: 'English · 30 min listening', xp: 30 },
    { k: 'leitura', pt: 'Leitura · 15 min (Tao Te Ching)', en: 'Reading · 15 min (Tao Te Ching)', xp: 20 },
    { k: 'altinha', pt: 'Altinha · 10 min de controle de bola', en: 'Keepy-uppy · 10 min ball control', xp: 15 },
    { k: 'deploy', pt: 'Deploy da correção do cliente', en: 'Ship the client fix', xp: 50 },
    { k: 'corrida', pt: 'Corrida · 3 km', en: 'Run · 3 km', xp: 25 },
  ];
  let state = { done: [] as string[], xp: 1240, streak: 27 };
  try { const s = localStorage.getItem('vilao-demo'); if (s) state = JSON.parse(s); } catch {}
  const save = () => { try { localStorage.setItem('vilao-demo', JSON.stringify(state)); } catch {} };
  const days = tx('SEG TER QUA QUI SEX', 'MON TUE WED THU FRI').split(' ');
  const plan = lang === 'pt'
    ? [['Pix review', 'Treino'], ['Cliente: retífica', 'Inglês'], ['Deploy', 'Altinha'], ['Agentes', 'Leitura'], ['Planejar semana', 'Pelada']]
    : [['Pix review', 'Workout'], ['Client: engine shop', 'English'], ['Deploy', 'Keepy-uppy'], ['Agents', 'Reading'], ['Plan the week', 'Pickup soccer']];

  el.innerHTML = `
    <div class="vl">
      <div class="vl-top mono"><span>VILAO · local · ollama:qwen2.5-7b</span><span data-clock></span></div>
      <div class="vl-grid">
        <div class="vl-card"><div class="vl-lvl"><b data-lvl></b><span class="mono">LVL</span></div><div class="vl-bar"><i data-bar></i></div><p class="mono" data-xp></p><p class="vl-streak">🔥 <b data-streak></b> ${tx('dias de sequência', 'day streak')}</p></div>
        <div class="vl-card vl-missions"><p class="mono dm-label">${tx('Missões de hoje', 'Today’s missions')}</p><div data-ms></div></div>
        <div class="vl-card"><p class="mono dm-label">${tx('Briefing 07:30', '07:30 briefing')}</p><pre class="vl-brief" data-brief></pre></div>
        <div class="vl-card vl-week"><p class="mono dm-label">${tx('Semana', 'Week')}</p><div class="vl-days">${days.map((d, i) => `<div><b class="mono">${d}</b>${plan[i].map((p) => `<span>${p}</span>`).join('')}</div>`).join('')}</div></div>
      </div>
    </div>`;
  const $ = (s: string) => el.querySelector<HTMLElement>(s)!;
  const render = () => {
    const lvl = Math.floor(state.xp / 500) + 1, into = state.xp % 500;
    $('[data-lvl]').textContent = String(lvl);
    $('[data-bar]').style.width = `${(into / 500) * 100}%`;
    $('[data-xp]').textContent = `${into} / 500 XP`;
    $('[data-streak]').textContent = String(state.streak);
    $('[data-ms]').innerHTML = missions.map((m) => `<label class="vl-m ${state.done.includes(m.k) ? 'done' : ''}"><input type="checkbox" data-k="${m.k}" ${state.done.includes(m.k) ? 'checked' : ''}><span>${lang === 'pt' ? m.pt : m.en}</span><em class="mono">+${m.xp}</em></label>`).join('');
  };
  el.addEventListener('change', (e) => {
    const i = e.target as HTMLInputElement; const m = missions.find((x) => x.k === i.dataset.k); if (!m) return;
    if (i.checked) { state.done.push(m.k); state.xp += m.xp; } else { state.done = state.done.filter((x) => x !== m.k); state.xp -= m.xp; }
    if (state.done.length === missions.length) state.streak += 1;
    save(); render();
    const fx = document.createElement('span'); fx.className = 'vl-fx mono'; fx.textContent = i.checked ? `+${m.xp} XP` : `-${m.xp} XP`;
    i.closest('label')!.appendChild(fx); setTimeout(() => fx.remove(), 900);
  });
  const brief = tx(
    'Bom dia. 3 prioridades:\n1. Deploy da correção do cliente (antes das 10h)\n2. Revisar PR do onboarding\n3. Treino de perna às 18h\n\nAgenda: Palmeiras joga às 21h30.\nRAG: 2 notas novas indexadas no vault.',
    'Good morning. 3 priorities:\n1. Ship the client fix (before 10am)\n2. Review the onboarding PR\n3. Leg day at 6pm\n\nSchedule: Palmeiras plays at 9:30pm.\nRAG: 2 new notes indexed in the vault.');
  let k = 0; const bt = setInterval(() => { if (!el.isConnected) return clearInterval(bt); k += 2; $('[data-brief]').textContent = brief.slice(0, k); if (k >= brief.length) clearInterval(bt); }, 18);
  const ck = setInterval(() => { if (!el.isConnected) return clearInterval(ck); $('[data-clock]').textContent = new Date().toLocaleTimeString('pt-BR'); }, 1000);
  render();
}
