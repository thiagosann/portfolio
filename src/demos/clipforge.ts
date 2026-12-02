// Réplica do ClipForge: transcrição → pontuação por trecho → cortes verticais + saída estruturada.
// A pontuação aqui é uma heurística no navegador (no projeto real, quem escolhe é o Claude com structured outputs).
import type { Lang } from '../content';

const SEG = [
  [0, 'Bora, mais uma tentativa nesse chefe.'], [14, 'Ele tem duas fases, a segunda é que pega.'], [31, 'Calma… esquiva, esquiva…'],
  [44, 'NÃO ACREDITO! Desviei de tudo!'], [58, 'Tô com um de vida, um de vida!'], [71, 'Vai, vai, vai… ACABOU! DERRUBEI!'],
  [90, 'Bom, deixa eu ver os itens que caíram.'], [112, 'Uma espada lendária?! Logo agora?!'], [130, 'Vou equipar e testar no próximo.'],
  [151, 'Agora tem que subir essa montanha.'], [173, 'Opa, caí do mapa. Clássico.'], [188, 'Isso aqui vai virar meme, certeza.'],
] as const;

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  el.innerHTML = `
    <div class="cf">
      <div class="cf-head"><span class="mono">gameplay_2026-11-17.mp4 · 03:20 · whisper (GPU)</span><button class="btn btn-primary btn-small" data-run>${tx('Analisar com IA', 'Analyze with AI')}</button></div>
      <div class="cf-tl">${SEG.map(([s, txt], i) => `<div class="cf-seg" data-i="${i}"><span class="mono">${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}</span><p>${txt}</p><i><b></b></i><em class="mono"></em></div>`).join('')}</div>
      <div class="cf-out" data-out hidden><div class="cf-clips" data-clips></div><pre class="dm-pre" data-json></pre></div>
      <p class="dm-muted">${tx('Pontuação simulada no navegador. No projeto real: Whisper.net na GPU → Claude API com structured outputs → FFmpeg.', 'Scoring simulated in the browser. In the real project: Whisper.net on GPU → Claude API with structured outputs → FFmpeg.')}</p>
    </div>`;
  const score = (t: string) => Math.min(1, 0.15 + (t.match(/!/g)?.length ?? 0) * 0.18 + (/[A-ZÁÉÍÓÚ]{4,}/.test(t) ? 0.3 : 0) + (/\?!|meme|lendária|caí/i.test(t) ? 0.2 : 0) + Math.random() * 0.08);
  el.querySelector('[data-run]')!.addEventListener('click', async () => {
    const segs = [...el.querySelectorAll<HTMLElement>('.cf-seg')];
    const scores = SEG.map(([, t]) => score(t));
    for (const [i, s] of segs.entries()) {
      s.classList.remove('pick'); s.querySelector('b')!.style.width = '0';
      await new Promise((r) => setTimeout(r, 70));
      s.querySelector('b')!.style.width = `${scores[i] * 100}%`;
      s.querySelector('em')!.textContent = scores[i].toFixed(2);
    }
    const top = scores.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]).slice(0, 3).sort((a, b) => a[1] - b[1]);
    top.forEach(([, i]) => segs[i].classList.add('pick'));
    const clips = top.map(([v, i]) => ({ start: Math.max(0, SEG[i][0] - 3), end: (SEG[i + 1]?.[0] ?? SEG[i][0] + 15) + 2, title: SEG[i][1].replace(/[!?.…]+$/, ''), score: +v.toFixed(2) }));
    el.querySelector<HTMLElement>('[data-out]')!.hidden = false;
    el.querySelector('[data-clips]')!.innerHTML = clips.map((c, k) => `<div class="cf-clip" style="--d:${k * 0.12}s"><span class="mono">9:16 · ${c.end - c.start}s</span><b>${c.title}</b><small class="mono">score ${c.score}</small></div>`).join('');
    el.querySelector('[data-json]')!.textContent = JSON.stringify({ clips }, null, 2);
  });
}
