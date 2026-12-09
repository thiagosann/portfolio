import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/anton/400.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { profile, ui, ribbons, stats, cases, sites, career, education, stack, fundamentals, term, type Lang, type Case } from './content';
import { story, photos, projects, agents, once } from './story';
import type { World } from './world';

gsap.registerPlugin(ScrollTrigger);

let lang: Lang = (() => {
  try { const s = localStorage.getItem('lang'); if (s === 'pt' || s === 'en') return s; } catch {}
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
})();
const t = (x: { pt: string; en: string }) => x[lang];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const mobile = innerWidth < 760;
const arrow = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
const ribbon = (txt: string) => `<div class="ribbon-track">${`<span>${esc(txt)}</span>`.repeat(4)}</div>`;
const caseById = (id: string) => cases.find((c) => c.id === id)!;
const CH_LABEL: Record<number, string> = { 0: '00', 2: '01', 3: '02', 4: '03', 5: '04', 6: '05', 7: '06', 8: '07' };

function photo(slot: 'portrait' | 'work' | 'client', cls = '') {
  const src = photos[slot];
  return src
    ? `<figure class="photo ${cls}"><img src="${src}" alt="${profile.name}" loading="lazy"></figure>`
    : `<figure class="photo empty ${cls}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4" fill="none" stroke="currentColor"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor"/></svg><figcaption class="mono">${t(story.photoSlot[slot])}</figcaption></figure>`;
}

function chapterHead(n: string, kicker: { pt: string; en: string }, title: { pt: string; en: string }) {
  return `<p class="ch-kicker mono reveal"><span>${t(story.chapter)} ${n}</span>${t(kicker)}</p><h2 class="ch-title reveal">${t(title)}</h2>`;
}

function render() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  const p = story.prologue;
  const app = document.getElementById('app')!;
  app.innerHTML = `
  <canvas class="world" aria-hidden="true"></canvas>
  <div class="vignette" aria-hidden="true"></div>
  <div class="flash" aria-hidden="true"></div>
  <div class="progress" aria-hidden="true"><i></i></div>
  <header class="nav">
    <a href="#top" class="logo" aria-label="${profile.name}"><span><img src="/logo-mark.svg" alt="" width="26" height="19"></span></a>
    <div class="nav-ch mono" aria-hidden="true"><b data-chn>00</b><span>/07</span></div>
    <div class="nav-right">
      <button class="btn btn-small btn-ghost" data-skip>${t(story.skip)}</button>
      <button class="lang" data-lang aria-label="Language"><span class="${lang === 'pt' ? 'on' : ''}">PT</span><span class="${lang === 'en' ? 'on' : ''}">EN</span></button>
      <a class="btn btn-small" href="${profile.cv[lang]}" download>${t(ui.cv)}</a>
    </div>
  </header>

  <main>
  <section class="chap prologue" id="top" data-k="0">
    <div class="wrap pro-grid">
      <div class="pro-copy">
        <p class="mono pro-place reveal-now">${t(p.place)}</p>
        <h1 class="mega" aria-label="${profile.name}">
          <span class="line"><span>THIAGO</span></span>
          <span class="line"><span class="outline">SANTANA</span></span>
        </h1>
        <p class="pro-rot reveal-now"><em>${t(p.rotA)}</em> <span class="rot" data-rot>${esc(p.rot[lang][0])}</span></p>
        <p class="pro-line reveal-now">${t(p.line)}</p>
        <p class="mono pro-role reveal-now"><i class="dot"></i>${t(p.role)} · ${t(ui.available)}</p>
      </div>
      <div class="pro-photo reveal-now">${photo('portrait', 'tall')}</div>
    </div>
    <p class="scroll-hint mono">${t(p.scroll)} <i></i></p>
  </section>

  <div class="ribbons" aria-hidden="true">
    <div class="ribbon r1">${ribbon(t(ribbons.a))}</div>
    <div class="ribbon r2">${ribbon(t(ribbons.b))}</div>
  </div>

  <section class="chap tall" id="origem" data-k="2">
    <div class="bigword" aria-hidden="true">SENIOR</div>
    <div class="sticky wrap two">
      <div class="panel">
        ${chapterHead(story.origin.n, story.origin.kicker, story.origin.title)}
        <p class="ch-body reveal">${t(story.origin.body)}</p>
        <ul class="skill-grid reveal">${story.origin.skills.map((x) => `<li><b>${term(x.k, lang)}</b><span>${t(x.v)}</span></li>`).join('')}</ul>
        <p class="egg-hint mono reveal">◎ ${t(story.origin.hint)}</p>
      </div>
      <div class="side-photo reveal">${photo('work')}</div>
    </div>
  </section>

  <section class="chap tall" id="escala" data-k="3" style="--accent:#3ee6c4">
    <div class="bigword" aria-hidden="true">PIX</div>
    <div class="sticky wrap">
      <div class="panel">
        ${chapterHead(story.scale.n, story.scale.kicker, story.scale.title)}
        <div class="big-counter reveal"><b data-pixc>0</b><span class="mono">${t(story.scale.counter)}</span></div>
        <p class="ch-body reveal">${t(story.scale.body)}</p>
        <div class="ch-cta reveal"><span class="mono pill">${t(story.scale.peak)}</span><button class="btn btn-primary magnetic" data-case="pix">${t(ui.open)} ${arrow}</button></div>
      </div>
    </div>
  </section>

  <section class="chap tall" id="travessia" data-k="4" style="--accent:#7aa2ff">
    <div class="bigword" aria-hidden="true">PAN→BTG</div>
    <div class="sticky wrap">
      <div class="panel">
        ${chapterHead(story.bridge.n, story.bridge.kicker, story.bridge.title)}
        <div class="duo reveal">
          <div class="big-counter"><b data-mig>0</b><span class="mono">${t(story.bridge.migrated)}</span></div>
          <div class="big-counter zero"><b>0</b><span class="mono">${t(story.bridge.lost)}</span></div>
        </div>
        <p class="ch-body reveal">${t(story.bridge.body)}</p>
        <div class="incident" data-inc><p class="mono"><i></i>${t(story.bridge.incT)}</p><p>${t(story.bridge.incB)}</p><div class="inc-time"><s>${lang === 'pt' ? 'dias' : 'days'}</s> → <b>~15 min</b></div></div>
        <div class="ch-cta reveal"><button class="btn btn-primary magnetic" data-case="btg">${t(ui.open)} ${arrow}</button></div>
      </div>
    </div>
  </section>

  <section class="chap tall" id="retorno" data-k="5" style="--accent:#ffb547">
    <div class="bigword" aria-hidden="true">BUILD</div>
    <div class="sticky wrap">
      <div class="panel">
        ${chapterHead(story.home.n, story.home.kicker, story.home.title)}
        <p class="ch-body reveal">${t(story.home.body)}</p>
        <div class="ch-cta reveal"><button class="btn btn-primary magnetic" data-case="motos">${t(caseById('motos').title)} ${arrow}</button><button class="btn magnetic" data-case="aiops">${t(caseById('aiops').title)} ${arrow}</button></div>
      </div>
    </div>
  </section>

  <section class="once" id="uma-vez">
    <div class="wrap">
      <h2 class="once-title"><span class="reveal">${t(once.a)}</span><span class="outline reveal">${t(once.b)}</span></h2>
      <p class="once-sub reveal">${t(once.sub)}</p>
      <div class="ledger" data-ledger>
        ${Array.from({ length: 9 }, (_, i) => `<div class="lg-row ${i === 0 ? 'me' : ''}" style="--d:${i * 0.14}s;--w:${i === 0 ? 100 : 9 + ((i * 7) % 5)}%"><span class="mono">${lang === 'pt' ? `${i + 1}ª` : ['1st', '2nd', '3rd'][i] ?? `${i + 1}th`} ${t(once.run)}</span><i><b></b></i><em class="mono">${i === 0 ? t(once.me) : `${t(once.agent)} ✓`}</em></div>`).join('')}
      </div>
      <div class="once-ex">${once.examples.map((x) => `<article class="reveal"><p class="mono">${t(x.k)}</p><h3><span>${lang === 'pt' ? '1ª' : '1st'}</span> ${t(x.first)}</h3><p><span>${lang === 'pt' ? '2ª+' : '2nd+'}</span> ${t(x.then)}</p><div class="once-impact"><b>${x.impact.v}</b><small>${t(x.impact.l)}</small></div></article>`).join('')}</div>
    </div>
  </section>

  <section class="solid" id="projetos">
    <div class="wrap">
      <div class="sec-head"><p class="mono ch-kicker reveal"><span>04 · ${lang === 'pt' ? 'Projetos' : 'Projects'}</span>${t(story.home.projects)}</p><p class="ch-body reveal">${t(story.home.projectsLead)}</p></div>
      <div class="pj-grid">
        ${projects.map((pj) => `
          <article class="pj reveal" data-pj="${pj.id}">
            <div class="pj-top mono"><span>${t(pj.tag)}</span><span class="pj-status">${t(pj.status)}</span></div>
            <h3>${term(pj.name, lang)}</h3>
            <p>${t(pj.desc)}</p>
            <div class="pj-foot"><span class="mono pj-stack">${term(pj.stack, lang)}</span><button class="btn btn-small btn-primary" data-try="${pj.id}">▶ ${lang === 'pt' ? 'Testar aqui' : 'Try it here'}</button></div>
            <div class="pj-demo" data-demo></div>
          </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="solid agents" id="agentes">
    <div class="wrap">
      <div class="sec-head"><p class="mono ch-kicker reveal"><span>${t(agents.kicker)}</span>Bravo AI Ops</p><h2 class="ch-title reveal">${t(agents.title)}</h2><p class="ch-body reveal">${t(agents.lead)}</p></div>
      <div class="ag-grid">
        ${agents.roster.map((a, i) => `<article class="ag reveal ${i === agents.roster.length - 1 ? 'meta' : ''}"><span class="ag-icon">${a.icon}</span><h3>${t(a.name)}</h3><p>${t(a.does)}</p><span class="mono ag-tools">${term(a.tools, lang)}</span></article>`).join('')}
      </div>
      <div class="ag-factory reveal"><p class="mono ch-kicker"><span>∞</span>${t(agents.factoryTitle)}</p><div data-factory></div></div>
    </div>
  </section>

  <section class="chap solid" id="engine" data-k="6">
    <div class="wrap">
      <div class="sec-head">${chapterHead(story.engine.n, story.engine.kicker, story.engine.title)}<p class="ch-body reveal">${t(ui.engineLead)}</p></div>
      <div class="engine" data-engine></div>
      <p class="engine-note">${t(ui.engineNote)}</p>
    </div>
  </section>

  <section class="chap solid-soft" id="planta" data-k="7">
    <div class="bigword" aria-hidden="true">BLUEPRINT</div>
    <div class="wrap">
      <div class="sec-head">${chapterHead(story.blueprint.n, story.blueprint.kicker, story.blueprint.title)}<p class="ch-body reveal">${t(story.blueprint.lead)}</p></div>
      <div class="fund">
        ${fundamentals.map((f, i) => `
          <article class="fund-card reveal">
            <span class="fund-n">${String(i + 1).padStart(2, '0')}</span>
            <h3>${t(f.title)}</h3><p>${t(f.text)}</p>
            <ul>${f.proof.map((x) => `<li>${t(x)}</li>`).join('')}</ul>
            <span class="mono fund-tech">${term(f.tech, lang)}</span>
          </article>`).join('')}
      </div>
      <p class="mono stack-count reveal">${stack.reduce((n, g) => n + g.items.length, 0)} ${lang === 'pt' ? 'competências' : 'skills'}</p>
      <div class="stack-strip reveal">${stack.map((g) => `<div><span class="mono">${t(g.group)}</span><p>${g.items.map((i) => `<i>${term(i, lang)}</i>`).join('')}</p></div>`).join('')}</div>
    </div>
  </section>

  <section class="hscroll solid" id="sites">
    <div class="hscroll-pin">
      <div class="wrap hs-head"><p class="mono ch-kicker"><span>${lang === 'pt' ? 'Extra' : 'Bonus'} · Front-end</span>${t(story.home.sites)}</p><p class="ch-body">${t(story.home.sitesLead)}</p></div>
      <div class="hs-track">
        ${sites.map((s, i) => `
          <button class="polaroid" data-site="${i}">
            <img src="${s.shot}" alt="${esc(s.name)}" loading="lazy" width="1440" height="900">
            <span class="pol-label"><span class="mono">${String(i + 1).padStart(2, '0')}</span><b>${s.name}</b><small>${t(s.niche)}</small></span>
            <span class="pol-note">${t(s.note)}</span><span class="pol-go mono">${lang === 'pt' ? 'abrir ao vivo' : 'open live'} ▶</span>
          </button>`).join('')}
      </div>
    </div>
  </section>

  <section class="chap final" id="contato" data-k="8">
    <div class="talk" aria-hidden="true"><div class="talk-track">${`<span>${t(ui.talk)} ✦ </span>`.repeat(6)}</div></div>
    <div class="wrap">
      ${chapterHead(story.next.n, story.next.kicker, story.next.title)}
      <blockquote class="quote reveal">“${t(story.next.quote)}”</blockquote>
      <a class="mail reveal" href="mailto:${profile.email}">${profile.email}</a>
      <div class="contact-links reveal">
        <a class="btn btn-primary magnetic" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn ${arrow}</a>
        <a class="btn magnetic" href="${profile.cv.pt}" download>CV PT ↓</a>
        <a class="btn magnetic" href="${profile.cv.en}" download>CV EN ↓</a>
      </div>
      <ol class="final-tl reveal">${career.slice().reverse().map((c) => `<li><span class="mono">${t(c.period)}</span><b>${term(c.org, lang)}</b><small>${t(c.role)}</small></li>`).join('')}</ol>
    </div>
  </section>
  </main>

  <footer class="footer wrap mono"><span>© ${new Date().getFullYear()} ${profile.name} · ${t(profile.location)}</span><span>${t(ui.footer)}</span></footer>

  <div class="egg-tip mono" aria-hidden="true"></div>
  <div class="toast" role="status" aria-live="polite"></div>

  <div class="drawer" aria-hidden="true" role="dialog" aria-modal="true">
    <div class="drawer-bg" data-close></div>
    <article class="drawer-panel" tabindex="-1" data-lenis-prevent></article>
  </div>

  <div class="modal" aria-hidden="true" role="dialog" aria-modal="true" data-modal>
    <div class="drawer-bg" data-mclose></div>
    <div class="modal-box" data-lenis-prevent><button class="close mono" data-mclose>${t(ui.close)} ✕</button><div data-mbody></div></div>
  </div>`;

  bind();
}

function caseHTML(c: Case) {
  const next = cases[(cases.indexOf(c) + 1) % cases.length];
  const how = c.how.kind === 'flow'
    ? `<ol class="flow">${c.how.steps.map((s, i) => `<li><span class="mono">${String(i + 1).padStart(2, '0')}</span>${t(s)}</li>`).join('')}</ol>`
    : `<ul class="checks">${c.how.items.map((s) => `<li>${t(s)}</li>`).join('')}</ul>`;
  return `
    <div class="drawer-head" style="--accent:${c.accent}">
      <button class="close mono" data-close>${t(ui.close)} ✕</button>
      <p class="mono eyebrow">${t(c.tag)} · ${c.year}</p>
      <h2>${t(c.title)}</h2>
      <p class="drawer-org">${t(c.org)}</p>
      <div class="drawer-metric"><b>${c.metric.value}</b><span>${t(c.metric.label)}</span></div>
      ${c.link ? `<a class="btn btn-primary" href="${c.link.href}" target="_blank" rel="noopener">${t(c.link.label)} ${arrow}</a>` : ''}
    </div>
    <div class="drawer-body" style="--accent:${c.accent}">
      <section><h3 class="mono">${t(ui.context)}</h3><p class="big">${t(c.context)}</p></section>
      <section><h3 class="mono">${t(ui.role)}</h3><ul class="checks">${c.role.map((r) => `<li>${t(r)}</li>`).join('')}</ul></section>
      <section><h3 class="mono">${t(ui.how)}</h3>${how}</section>
      <section><h3 class="mono">${t(ui.challenge)}</h3><p>${t(c.challenge)}</p></section>
      <section><h3 class="mono">${t(ui.results)}</h3><ul class="results">${c.results.map((r) => `<li>${t(r)}</li>`).join('')}</ul></section>
      <section><h3 class="mono">${t(ui.stack)}</h3><p class="chips">${c.stack.map((s) => `<i>${term(s, lang)}</i>`).join('')}</p></section>
      <button class="next" data-case="${next.id}"><span class="mono">${t(ui.next)}</span><b>${t(next.title)} →</b></button>
    </div>`;
}

function resumeHTML() {
  return `
    <div class="resume">
      <p class="mono eyebrow">${lang === 'pt' ? 'Versão rápida' : 'Quick version'}</p>
      <h2>${profile.name}</h2>
      <p class="resume-role">${t(story.prologue.role)} · ${t(profile.location)}</p>
      <div class="resume-stats">${stats.map((s) => `<div><b>${s.value}</b><span>${t(s.label)}</span></div>`).join('')}</div>
      <h3 class="mono">${t(ui.careerTitle)}</h3>
      <ol class="resume-tl">${career.map((c) => `<li><span class="mono">${t(c.period)}</span><div><b>${term(c.org, lang)}</b> · ${t(c.role)}${c.bullets.length ? `<ul>${c.bullets.map((b) => `<li>${t(b)}</li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ol>
      <h3 class="mono">${t(ui.workTitle)}</h3>
      <div class="resume-cases">${cases.map((c) => `<button data-case="${c.id}" style="--accent:${c.accent}"><b>${t(c.title)}</b><span>${c.metric.value} · ${t(c.metric.label)}</span></button>`).join('')}</div>
      <h3 class="mono">${t(ui.stackTitle)}</h3>
      <div class="resume-skills">${stack.map((g) => `<p><b>${t(g.group)}</b> ${term(g.items.join(' · '), lang)}</p>`).join('')}</div>
      <h3 class="mono">${t(ui.educationTitle)}</h3>
      <ul class="resume-edu">${education.map((e) => `<li>${t(e)}</li>`).join('')}</ul>
      <div class="contact-links"><a class="btn btn-primary" href="mailto:${profile.email}">${profile.email}</a><a class="btn" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn ${arrow}</a><a class="btn" href="${profile.cv[lang]}" download>${t(ui.cv)} ↓</a></div>
    </div>`;
}

// ---------- estado
let lenis: Lenis | null = null;
let world: World | null = null;
let lastFocus: HTMLElement | null = null;
let mm: gsap.MatchMedia | null = null;
let anchors: { y: number; k: number; el: HTMLElement; top: number; h: number }[] = [];
let covers: { top: number; bottom: number }[] = [];
let pixStart = 0;
let altinha = 0;
let mode: 'focus' | 'relax' = 'focus';
let timers: number[] = [];

function lock(on: boolean) {
  document.body.classList.toggle('locked', on);
  on ? lenis?.stop() : lenis?.start();
}

function openCase(id: string, push = true) {
  const c = cases.find((x) => x.id === id);
  if (!c) return;
  closeModal();
  const drawer = document.querySelector<HTMLElement>('.drawer')!;
  const panel = drawer.querySelector<HTMLElement>('.drawer-panel')!;
  if (!drawer.classList.contains('open')) lastFocus = document.activeElement as HTMLElement;
  panel.innerHTML = caseHTML(c);
  panel.scrollTop = 0;
  drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
  lock(true); panel.focus();
  if (push) history.pushState(null, '', `#case/${id}`);
  if (!reduced) gsap.fromTo(panel.querySelectorAll('.drawer-head > *, .drawer-body > *'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: 'power3.out', delay: 0.15 });
}
function closeCase(push = true) {
  const drawer = document.querySelector<HTMLElement>('.drawer')!;
  if (!drawer.classList.contains('open')) return;
  drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
  lock(false); lastFocus?.focus();
  if (push) history.pushState(null, '', location.pathname);
}
function openModal(html: string, wide = false) {
  const m = document.querySelector<HTMLElement>('[data-modal]')!;
  lastFocus = document.activeElement as HTMLElement;
  m.querySelector('[data-mbody]')!.innerHTML = html;
  m.classList.toggle('wide', wide);
  m.classList.add('open'); m.setAttribute('aria-hidden', 'false');
  lock(true);
  m.querySelector<HTMLElement>('.close')!.focus();
}
function closeModal() {
  const m = document.querySelector<HTMLElement>('[data-modal]');
  if (!m?.classList.contains('open')) return;
  m.classList.remove('open'); m.setAttribute('aria-hidden', 'true');
  m.querySelector('[data-mbody]')!.innerHTML = '';
  lock(false); lastFocus?.focus();
}

function toast(text: string) {
  const el = document.querySelector<HTMLElement>('.toast')!;
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(+(el.dataset.tid ?? 0));
  el.dataset.tid = String(setTimeout(() => el.classList.remove('on'), 3800));
}

// ---------- rolagem → câmera
function measure() {
  const vh = innerHeight;
  // seções opacas: quando uma delas cobre a tela inteira, o 3D pode parar de renderizar
  // (no celular, também as quase opacas: o fundo fica congelado e a rolagem fica livre)
  covers = [...document.querySelectorAll<HTMLElement>(mobile ? '.solid, .solid-soft, .once' : '.solid')].map((el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY }; });
  anchors = [...document.querySelectorAll<HTMLElement>('[data-k]')].map((el) => {
    const top = el.getBoundingClientRect().top + scrollY;
    const tall = el.classList.contains('tall');
    const y = el.id === 'top' ? 0 : Math.max(0, tall ? top + (el.offsetHeight - vh) * 0.28 : top + el.offsetHeight / 2 - vh / 2);
    return { y, k: +el.dataset.k!, el, top, h: el.offsetHeight };
  });
}
function onScroll() {
  const y = scrollY;
  let u = anchors[0]?.k ?? 0;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i], b = anchors[i + 1];
    if (y >= a.y && y <= b.y) { u = a.k + ((y - a.y) / Math.max(1, b.y - a.y)) * (b.k - a.k); break; }
    if (y > b.y) u = b.k;
  }
  world?.setU(u);
  // flash na passagem janela → setup
  const fl = Math.max(0, 1 - Math.abs(u - 1.45) / 0.18);
  const flash = document.querySelector<HTMLElement>('.flash')!; const fo = fl.toFixed(3); if (flash.style.opacity !== fo) flash.style.opacity = fo;
  // capítulo atual
  const nearest = Object.keys(CH_LABEL).map(Number).reduce((a, b) => (Math.abs(b - u) < Math.abs(a - u) ? b : a));
  const chn = document.querySelector('[data-chn]');
  if (chn && chn.textContent !== CH_LABEL[nearest]) chn.textContent = CH_LABEL[nearest];
  // progresso local dos capítulos
  const vh = innerHeight;
  world?.setPaused(covers.some((c) => y >= c.top && y + vh <= c.bottom));
  for (const a of anchors) {
    // usa as posições medidas em measure(): sem ler layout a cada evento de rolagem
    const lp = Math.min(1, Math.max(0, (y - a.top) / Math.max(1, a.h - vh)));
    world?.setLocal(a.k, lp);
    if (a.k === 4) {
      const mig = document.querySelector('[data-mig]');
      if (mig) mig.textContent = Math.round(Math.min(1, lp * 1.25) * 28000000).toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US');
      document.querySelector('[data-inc]')?.classList.toggle('on', lp > 0.6);
    }
    if (a.k === 3 && lp > 0 && !pixStart) pixStart = performance.now();
  }
}

function bind() {
  timers.forEach(clearInterval); timers = [];
  world?.dispose(); world = null;
  const canvas = document.querySelector<HTMLCanvasElement>('.world')!;
  const tip = document.querySelector<HTMLElement>('.egg-tip')!;
  import('./world').then(({ createWorld }) => {
    if (!canvas.isConnected) return;
    world = createWorld(canvas, {
      mobile,
      lang,
      events: {
        health: () => story.health.map(t),
        onHover: (id, x, y) => {
          if (!id) { tip.classList.remove('on'); return; }
          const txt: Record<string, string> = { monitor: t(story.eggs.monitor), ps2: t(story.eggs.ps2), book: lang === 'pt' ? 'Vegvísir · A Arte da Guerra' : 'Vegvísir · The Art of War', ball: '⚽ ' + t(story.eggs.hint), switch: mode === 'focus' ? (lang === 'pt' ? 'Foco ⇄ Relax' : 'Focus ⇄ Relax') : (lang === 'pt' ? 'Relax ⇄ Foco' : 'Relax ⇄ Focus') };
          tip.textContent = `${txt[id]} · ${t(story.eggs.hint)}`;
          tip.style.transform = `translate(${x + 16}px, ${y + 16}px)`;
          tip.classList.add('on');
        },
        onClick: (id) => {
          if (id === 'ball') { altinha++; toast(t(story.eggs.ball).replace('{n}', String(altinha))); }
          if (id === 'switch') { mode = mode === 'focus' ? 'relax' : 'focus'; world?.setMode(mode); document.documentElement.dataset.mode = mode; toast(mode === 'focus' ? t(story.eggs.switchFocus) : t(story.eggs.switchRelax)); }
          if (id === 'book') toast(t(story.eggs.book));
          if (id === 'ps2') toast(t(story.eggs.ps2));
          if (id === 'monitor') toast(t(story.eggs.monitor));
        },
      },
    });
    world.setMode(mode);
    measure(); onScroll();
  });

  // contador do Pix no ritmo do pico (~550/s) desde que o capítulo apareceu
  const pixc = document.querySelector<HTMLElement>('[data-pixc]')!;
  const fmt = new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US');
  timers.push(window.setInterval(() => { if (pixStart) pixc.textContent = fmt.format(Math.floor(((performance.now() - pixStart) / 1000) * 550)); }, 90));

  // frase que gira no prólogo
  const rot = document.querySelector<HTMLElement>('[data-rot]')!;
  let ri = 0;
  if (!reduced) timers.push(window.setInterval(() => {
    ri = (ri + 1) % story.prologue.rot[lang].length;
    gsap.to(rot, { yPercent: -60, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => { rot.textContent = story.prologue.rot[lang][ri]; gsap.fromTo(rot, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }); } });
  }, 2800));

  // sala de máquinas sob demanda
  const engineEl = document.querySelector<HTMLElement>('[data-engine]')!;
  const eio = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; eio.disconnect(); import('./engine').then(({ mountEngine }) => mountEngine(engineEl, lang)); }, { rootMargin: '900px' });
  eio.observe(engineEl);

  const fEl = document.querySelector<HTMLElement>('[data-factory]')!;
  const fio = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; fio.disconnect(); import('./demos/index').then(({ mountDemo }) => mountDemo(fEl, { id: 'factory', name: 'factory', tag: { pt: '', en: '' }, desc: { pt: '', en: '' }, stack: '', status: { pt: '', en: '' }, demo: { kind: 'replica', mod: 'factory' } }, lang)); }, { rootMargin: '400px' });
  fio.observe(fEl);

  // tilt 3D nos cards
  if (fine && !reduced) document.querySelectorAll<HTMLElement>('.pj, .fund-card, .ag').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (card.classList.contains('open')) return;
      const r = card.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg)`;
      card.style.setProperty('--mx', `${(px + 0.5) * 100}%`); card.style.setProperty('--my', `${(py + 0.5) * 100}%`);
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  animate();
  measure(); onScroll();
  // a página muda de altura (demos abrindo, galeria, fontes): recalcula os pontos da câmera
  const mainEl = document.querySelector('main')!;
  let mTimer = 0;
  // Quando a altura da página muda (imagens, demos e sala de máquinas carregando), recalcula os gatilhos do GSAP.
  // Sem isso, a faixa horizontal dos sites começava já deslocada, porque o início dela ficava calculado numa altura antiga.
  let lastH = 0;
  new ResizeObserver(() => {
    clearTimeout(mTimer);
    mTimer = window.setTimeout(() => {
      const h = mainEl.scrollHeight;
      if (Math.abs(h - lastH) > 2) { lastH = h; ScrollTrigger.refresh(); } else { measure(); onScroll(); }
    }, 150);
  }).observe(mainEl);
  ScrollTrigger.addEventListener('refresh', () => { measure(); onScroll(); });
  if (location.hash.startsWith('#case/')) openCase(location.hash.slice(6), false);
}

function animate() {
  mm?.revert();
  mm = gsap.matchMedia();
  if (reduced) { document.querySelector('.hscroll')?.classList.add('static'); document.querySelector('[data-ledger]')?.classList.add('on'); return; }

  gsap.fromTo('.mega .line > span', { yPercent: 110 }, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.2 });
  gsap.fromTo('.reveal-now', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.55 });
  gsap.to('.pro-copy', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.prologue', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo('.r1 .ribbon-track', { xPercent: 0 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: '.ribbons', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.r2 .ribbon-track', { xPercent: -25 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.ribbons', start: 'top bottom', end: 'bottom top', scrub: true } });
  document.querySelectorAll<HTMLElement>('.bigword').forEach((w) =>
    gsap.fromTo(w, { xPercent: 15 }, { xPercent: -35, ease: 'none', scrollTrigger: { trigger: w.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } }));
  document.querySelectorAll<HTMLElement>('main .reveal').forEach((el) =>
    gsap.fromTo(el, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
  gsap.fromTo('.incident', { opacity: 0 }, { opacity: 1, scrollTrigger: { trigger: '#travessia', start: '55% bottom', end: '60% bottom', scrub: true } });
  gsap.to('.talk-track', { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: '[data-ledger]', start: 'top 80%', once: true, onEnter: () => document.querySelector('[data-ledger]')?.classList.add('on') });
  gsap.to('.progress i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  mm.add('(min-width: 900px)', () => {
    const track = document.querySelector<HTMLElement>('.hs-track')!;
    const hs = document.querySelector<HTMLElement>('.hscroll')!;
    const dist = () => track.scrollWidth - innerWidth + 80;
    hs.style.height = `${dist() + innerHeight}px`;
    const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: hs, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefresh: () => { hs.style.height = `${dist() + innerHeight}px`; measure(); } } });
    return () => { hs.style.height = ''; tw.kill(); };
  });
  mm.add('(max-width: 899px)', () => {
    document.querySelector('.hscroll')?.classList.add('static');
    return () => document.querySelector('.hscroll')?.classList.remove('static');
  });
}

// ---------- cursor
function cursor() {
  if (!fine || reduced) return;
  const dot = document.createElement('div'); dot.className = 'cur-dot';
  const ring = document.createElement('div'); ring.className = 'cur-ring';
  document.body.append(dot, ring);
  const xd = gsap.quickTo(dot, 'x', { duration: 0.08 }), yd = gsap.quickTo(dot, 'y', { duration: 0.08 });
  const xr = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), yr = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY);
    const el = e.target as HTMLElement;
    ring.classList.toggle('hover', !!el.closest('a, button, select, input, textarea, label') || document.documentElement.classList.contains('pick'));
    const mag = el.closest<HTMLElement>('.magnetic');
    document.querySelectorAll<HTMLElement>('.magnetic.pulled').forEach((m) => { if (m !== mag) { m.classList.remove('pulled'); gsap.to(m, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' }); } });
    if (mag) { const r = mag.getBoundingClientRect(); mag.classList.add('pulled'); gsap.to(mag, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 }); }
  }, { passive: true });
  document.documentElement.classList.add('has-cursor');
}

// ---------- boot
function boot() {
  const seen = (() => { try { return sessionStorage.getItem('booted'); } catch { return '1'; } })();
  if (reduced || seen || location.hash) return Promise.resolve();
  try { sessionStorage.setItem('booted', '1'); } catch {}
  const el = document.createElement('div'); el.className = 'boot';
  el.innerHTML = `<div class="boot-lines mono"></div><div class="boot-n">0</div><p class="boot-who mono">thiago-santana · prod</p>`;
  document.body.appendChild(el);
  const lines = el.querySelector('.boot-lines')!, n = el.querySelector<HTMLElement>('.boot-n')!;
  const msgs = ui.boot[lang];
  return new Promise<void>((resolve) => {
    const o = { v: 0 };
    gsap.to(o, {
      v: 100, duration: 1.7, ease: 'power2.inOut',
      onUpdate: () => {
        n.textContent = String(Math.round(o.v));
        const k = Math.min(msgs.length, Math.floor((o.v / 100) * msgs.length) + 1);
        if (lines.childElementCount < k) lines.insertAdjacentHTML('beforeend', `<p><span>[ OK ]</span> ${msgs[lines.childElementCount]}</p>`);
      },
      onComplete: () => { gsap.to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', delay: 0.15, onComplete: () => el.remove() }); setTimeout(resolve, 200); },
    });
  });
}

function initLenis() {
  if (reduced) return;
  lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', () => { ScrollTrigger.update(); onScroll(); });
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// ---------- eventos globais
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeCase(); } });
addEventListener('popstate', () => { if (location.hash.startsWith('#case/')) openCase(location.hash.slice(6), false); else closeCase(false); });
addEventListener('resize', () => { measure(); onScroll(); });
if (reduced) addEventListener('scroll', onScroll, { passive: true });

document.getElementById('app')!.addEventListener('click', async (e) => {
  const el = e.target as HTMLElement;
  if (el.closest('[data-lang]')) {
    lang = lang === 'pt' ? 'en' : 'pt';
    try { localStorage.setItem('lang', lang); } catch {}
    ScrollTrigger.getAll().forEach((s) => s.kill());
    render(); scrollTo(0, 0); ScrollTrigger.refresh();
    return;
  }
  if (el.closest('[data-skip]')) { openModal(resumeHTML()); return; }
  if (el.closest('[data-mclose]')) { closeModal(); return; }
  if (el.closest('[data-qa]')) {
    openModal('<div data-qa-box></div>', true);
    const { mountDemo } = await import('./demos/index');
    await mountDemo(document.querySelector<HTMLElement>('[data-qa-box]')!, projects.find((p) => p.id === 'qa')!, lang);
    document.querySelector<HTMLElement>('[data-qa-box] [data-go]')?.click();
    return;
  }
  const caseBtn = el.closest<HTMLElement>('[data-case]');
  if (caseBtn) { openCase(caseBtn.dataset.case!); return; }
  if (el.closest('[data-close]')) { closeCase(); return; }
  const site = el.closest<HTMLElement>('[data-site]');
  if (site) {
    const s = sites[+site.dataset.site!];
    openModal(`<div class="dm-frame browser site-live"><div class="dm-bar"><i></i><i></i><i></i><span class="mono">${s.href.replace('https://', '')}</span><a class="mono" href="${s.href}" target="_blank" rel="noopener">${lang === 'pt' ? 'abrir em nova aba' : 'open in new tab'} ↗</a></div><iframe src="${s.href}" title="${esc(s.name)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer"></iframe></div>`, true);
    await import('./demos/index');
    return;
  }
  const tryBtn = el.closest<HTMLElement>('[data-try]');
  if (tryBtn) {
    const card = tryBtn.closest<HTMLElement>('.pj')!;
    const box = card.querySelector<HTMLElement>('[data-demo]')!;
    const open = !card.classList.contains('open');
    document.querySelectorAll<HTMLElement>('.pj.open').forEach((c) => { if (c !== card) { c.classList.remove('open'); c.querySelector<HTMLElement>('[data-demo]')!.innerHTML = ''; c.querySelector<HTMLElement>('[data-try]')!.textContent = `▶ ${lang === 'pt' ? 'Testar aqui' : 'Try it here'}`; } });
    card.classList.toggle('open', open);
    card.style.transform = '';
    tryBtn.textContent = open ? (lang === 'pt' ? '✕ Fechar demo' : '✕ Close demo') : `▶ ${lang === 'pt' ? 'Testar aqui' : 'Try it here'}`;
    if (open) {
      const { mountDemo } = await import('./demos/index');
      await mountDemo(box, projects.find((p) => p.id === card.dataset.pj)!, lang);
      box.querySelectorAll('iframe, .dm-pre, .fj-doc, .pdv-notes').forEach((n) => n.setAttribute('data-lenis-prevent', ''));
      requestAnimationFrame(() => { lenis ? lenis.scrollTo(card, { offset: -80 }) : card.scrollIntoView(); ScrollTrigger.refresh(); measure(); });
    } else { box.innerHTML = ''; ScrollTrigger.refresh(); measure(); }
    return;
  }
  const a = el.closest<HTMLAnchorElement>('a[href^="#"]');
  if (a && a.getAttribute('href')!.length > 1) {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href')!) as HTMLElement | null;
    if (target) lenis ? lenis.scrollTo(target, { offset: -60 }) : target.scrollIntoView();
  }
});

initLenis();
boot().then(() => {
  render();
  cursor();
  document.fonts.ready.then(() => { ScrollTrigger.refresh(); measure(); onScroll(); });
});
