import './demos.css';
import type { Lang } from '../content';
import type { Project } from '../story';

const mods: Record<string, () => Promise<{ mount: (el: HTMLElement, lang: Lang) => void }>> = {
  pdv: () => import('./pdv'), aiops: () => import('./aiops'), vilao: () => import('./vilao'), clipforge: () => import('./clipforge'),
  forja: () => import('./forja'), factory: () => import('./factory'), qa: () => import('./qa'), conselho: () => import('./conselho'), nfc: () => import('./nfc'), iot: () => import('./iot'),
};

export async function mountDemo(el: HTMLElement, p: Project, lang: Lang) {
  const d = p.demo;
  if (d.kind === 'iframe') {
    el.innerHTML = `<div class="dm-frame ${d.frame}"><div class="dm-bar"><i></i><i></i><i></i><span class="mono">${d.url.replace('https://', '')}</span><a class="mono" href="${d.url}" target="_blank" rel="noopener">↗</a></div><iframe src="${d.url}" title="${p.name}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads" referrerpolicy="no-referrer"></iframe></div>`;
    return;
  }
  if (d.kind === 'link') {
    el.innerHTML = `<a class="dm-shot" href="${d.url}" target="_blank" rel="noopener"><img src="${d.shot}" alt="${p.name}"><span class="btn btn-primary btn-small">${lang === 'pt' ? 'Abrir e testar' : 'Open and try'} ↗</span></a>`;
    return;
  }
  el.innerHTML = `<p class="dm-muted mono">loading…</p>`;
  const m = await mods[d.mod]();
  el.innerHTML = '';
  if (d.kind === 'replica') el.insertAdjacentHTML('beforeend', `<p class="dm-badge mono">${lang === 'pt' ? 'demo · réplica com dados fictícios' : 'demo · replica with fictitious data'}</p>`);
  else el.insertAdjacentHTML('beforeend', `<p class="dm-badge real mono">${lang === 'pt' ? 'código real rodando no seu navegador' : 'real code running in your browser'}</p>`);
  const box = document.createElement('div'); el.appendChild(box);
  m.mount(box, lang);
}
