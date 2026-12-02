// Réplica da loja automatizada: planta com 8 dispositivos e 4 rotinas.
import type { Lang } from '../content';

const DEV = [
  { id: 'fachada', pt: 'Letreiro da fachada', en: 'Storefront sign', x: 50, y: 6, w: 40, h: 6 },
  { id: 'vitrine', pt: 'Luz da vitrine', en: 'Window lights', x: 8, y: 18, w: 22, h: 8 },
  { id: 'salao', pt: 'Luz do salão', en: 'Floor lights', x: 50, y: 40, w: 30, h: 8 },
  { id: 'ar', pt: 'Ar-condicionado (IR)', en: 'A/C (IR)', x: 86, y: 30, w: 10, h: 18 },
  { id: 'tv', pt: 'TV de ofertas', en: 'Promo TV', x: 14, y: 52, w: 16, h: 6 },
  { id: 'bancada', pt: 'Bancada técnica', en: 'Repair bench', x: 74, y: 70, w: 22, h: 10 },
  { id: 'impressora', pt: 'Tomada da impressora', en: 'Printer outlet', x: 40, y: 78, w: 12, h: 8 },
  { id: 'som', pt: 'Som ambiente (IR)', en: 'Ambient sound (IR)', x: 12, y: 78, w: 14, h: 8 },
];
const ROT: { pt: string; en: string; voice: string; on: string[] }[] = [
  { pt: 'Abrir loja', en: 'Open store', voice: 'Alexa, abrir loja', on: ['fachada', 'vitrine', 'salao', 'ar', 'tv', 'bancada', 'impressora', 'som'] },
  { pt: 'Hora do almoço', en: 'Lunch break', voice: 'Alexa, almoço', on: ['fachada', 'vitrine', 'ar'] },
  { pt: 'Fechar loja', en: 'Close store', voice: 'Alexa, fechar loja', on: ['fachada'] },
  { pt: 'Esqueci ligado', en: 'Left it on', voice: '23:00 · rotina automática', on: [] },
];

export function mount(el: HTMLElement, lang: Lang) {
  const tx = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  const st = new Set<string>(['fachada']);
  el.innerHTML = `
    <div class="dm-split">
      <div class="iot-plan">${DEV.map((d) => `<button class="iot-dev" data-d="${d.id}" style="left:${d.x - d.w / 2}%;top:${d.y}%;width:${d.w}%;height:${d.h}%"><span>${lang === 'pt' ? d.pt : d.en}</span></button>`).join('')}<span class="iot-door mono">${tx('porta', 'door')}</span></div>
      <div>
        <p class="mono dm-label">${tx('Rotinas', 'Routines')}</p>
        <div class="dm-presets">${ROT.map((r, i) => `<button data-r="${i}">${lang === 'pt' ? r.pt : r.en}</button>`).join('')}</div>
        <pre class="dm-pre iot-log" data-log></pre>
        <p class="dm-muted">${tx('8 dispositivos · 4 rotinas · entregue em set/2026', '8 devices · 4 routines · delivered Sep 2026')}</p>
      </div>
    </div>`;
  const log = (s: string) => { const l = el.querySelector('[data-log]')!; l.textContent = `${new Date().toLocaleTimeString('pt-BR')} ${s}\n` + l.textContent; };
  const render = () => el.querySelectorAll<HTMLElement>('[data-d]').forEach((b) => b.classList.toggle('on', st.has(b.dataset.d!)));
  el.addEventListener('click', async (e) => {
    const d = (e.target as HTMLElement).closest<HTMLElement>('[data-d]');
    if (d) { const id = d.dataset.d!; st.has(id) ? st.delete(id) : st.add(id); log(`${id} → ${st.has(id) ? 'ON' : 'OFF'}`); render(); }
    const r = (e.target as HTMLElement).closest<HTMLElement>('[data-r]');
    if (r) {
      const rot = ROT[+r.dataset.r!];
      log(`🗣 “${rot.voice}”`);
      for (const dv of DEV) {
        const want = rot.on.includes(dv.id);
        if (st.has(dv.id) !== want) { want ? st.add(dv.id) : st.delete(dv.id); render(); log(`  ${dv.id} → ${want ? 'ON' : 'OFF'}`); await new Promise((res) => setTimeout(res, 160)); }
      }
    }
  });
  render();
}
