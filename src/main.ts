import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { profile, ui, stats, cases, sites, lab, career, education, stack, fundamentals, type Lang, type Case } from './content';

gsap.registerPlugin(ScrollTrigger);

let lang: Lang = (() => {
  try { const s = localStorage.getItem('lang'); if (s === 'pt' || s === 'en') return s; } catch {}
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
})();
const t = (x: { pt: string; en: string }) => x[lang];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const arrow = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

function contactLinks() {
  const links: string[] = [];
  if (profile.email) links.push(`<a class="btn btn-primary" href="mailto:${profile.email}">${esc(profile.email)}</a>`);
  if (profile.linkedin) links.push(`<a class="btn" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn ${arrow}</a>`);
  if (profile.github) links.push(`<a class="btn" href="${profile.github}" target="_blank" rel="noopener">GitHub ${arrow}</a>`);
  links.push(`<a class="btn" href="${profile.cv[lang]}" download>${t(ui.cv)} ↓</a>`);
  return links.join('');
}

function render() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  const app = document.getElementById('app')!;
  app.innerHTML = `
  <header class="nav">
    <a href="#top" class="logo" aria-label="${profile.name}"><span>TS</span></a>
    <nav class="nav-links">
      <a href="#work">${t(ui.nav.work)}</a><a href="#engine">${t(ui.nav.engine)}</a><a href="#fund">${t(ui.nav.fund)}</a><a href="#web">${t(ui.nav.web)}</a><a href="#lab">${t(ui.nav.lab)}</a><a href="#career">${t(ui.nav.career)}</a><a href="#contact">${t(ui.nav.contact)}</a>
    </nav>
    <div class="nav-right">
      <button class="lang" data-lang aria-label="Language">
        <span class="${lang === 'pt' ? 'on' : ''}">PT</span><span class="${lang === 'en' ? 'on' : ''}">EN</span>
      </button>
      <a class="btn btn-small" href="${profile.cv[lang]}" download>${t(ui.cv)}</a>
    </div>
  </header>

  <main>
  <section class="hero" id="top">
    <canvas class="globe" aria-hidden="true"></canvas>
    <div class="hero-inner wrap">
      <p class="badge reveal"><i></i>${t(ui.available)}</p>
      <p class="kicker mono reveal">${t(ui.heroKicker)}</p>
      <h1 class="hero-title">
        <span class="line"><span>${t(ui.heroTitleA)}</span></span>
        <span class="line"><em>${t(ui.heroTitleB)}</em></span>
      </h1>
      <p class="hero-lead reveal">${t(ui.heroLead)}</p>
      <div class="hero-cta reveal">
        <a class="btn btn-primary" href="#work">${t(ui.heroCta)} ↓</a>
        <a class="btn" href="${profile.cv[lang]}" download>${t(ui.cv)} ↓</a>
      </div>
    </div>
    <div class="ticker mono">
      <span class="dot"></span> Pix · ${t(ui.live)} <b data-count>0</b>
      <span class="ticker-cap">${t(ui.sceneCaption)}</span>
    </div>
  </section>

  <section class="stats wrap">
    ${stats.map((s) => `<div class="stat reveal"><b>${s.value}</b><span>${t(s.label)}</span></div>`).join('')}
  </section>

  <section class="section wrap" id="work">
    <div class="section-head">
      <p class="eyebrow mono">01 — ${t(ui.nav.work)}</p>
      <h2 class="reveal">${t(ui.workTitle)}</h2>
      <p class="section-lead reveal">${t(ui.workLead)}</p>
    </div>
    <div class="cases">
      ${cases.map((c, i) => `
        <button class="case reveal" data-case="${c.id}" style="--accent:${c.accent}">
          <span class="case-top mono"><span>0${i + 1}</span><span>${t(c.tag)}</span><span>${c.year}</span></span>
          <span class="case-title">${t(c.title)}</span>
          <span class="case-org">${t(c.org)}</span>
          <span class="case-sum">${t(c.summary)}</span>
          <span class="case-foot">
            <span class="case-metric"><b>${c.metric.value}</b><small>${t(c.metric.label)}</small></span>
            <span class="case-open mono">${t(ui.open)} ${arrow}</span>
          </span>
          <span class="case-glow" aria-hidden="true"></span>
        </button>`).join('')}
    </div>
  </section>

  <section class="section wrap" id="engine">
    <div class="section-head">
      <p class="eyebrow mono">02 — ${t(ui.nav.engine)}</p>
      <h2 class="reveal">${t(ui.engineTitle)}</h2>
      <p class="section-lead reveal">${t(ui.engineLead)}</p>
    </div>
    <div class="engine" data-engine></div>
    <p class="engine-note">${t(ui.engineNote)}</p>
  </section>

  <section class="section wrap" id="fund">
    <div class="section-head">
      <p class="eyebrow mono">03 — ${t(ui.nav.fund)}</p>
      <h2 class="reveal">${t(ui.fundTitle)}</h2>
      <p class="section-lead reveal">${t(ui.fundLead)}</p>
    </div>
    <div class="fund">
      ${fundamentals.map((f, i) => `
        <article class="fund-card reveal">
          <span class="mono fund-n">${String(i + 1).padStart(2, '0')}</span>
          <h3>${t(f.title)}</h3>
          <p>${t(f.text)}</p>
          <ul>${f.proof.map((p) => `<li>${t(p)}</li>`).join('')}</ul>
          <span class="mono fund-tech">${f.tech}</span>
        </article>`).join('')}
    </div>
  </section>

  <section class="section wrap" id="web">
    <div class="section-head">
      <p class="eyebrow mono">04 — ${t(ui.nav.web)}</p>
      <h2 class="reveal">${t(ui.webTitle)}</h2>
      <p class="section-lead reveal">${t(ui.webLead)}</p>
    </div>
    <div class="sites">
      ${sites.map((s) => `
        <a class="site reveal" href="${s.href}" target="_blank" rel="noopener">
          <span class="site-frame">
            <span class="site-bar"><i></i><i></i><i></i><span class="mono">${s.href.replace('https://', '')}</span></span>
            <img src="${s.shot}" alt="${esc(s.name)}" loading="lazy" width="1440" height="900">
          </span>
          <span class="site-meta">
            <span><b>${s.name}</b><small>${t(s.niche)}</small></span>
            <span class="mono site-visit">${t(ui.visit)} ${arrow}</span>
          </span>
          <span class="site-note">${t(s.note)}</span>
        </a>`).join('')}
    </div>
  </section>

  <section class="section wrap" id="lab">
    <div class="section-head">
      <p class="eyebrow mono">05 — ${t(ui.nav.lab)}</p>
      <h2 class="reveal">${t(ui.labTitle)}</h2>
      <p class="section-lead reveal">${t(ui.labLead)}</p>
    </div>
    <div class="lab">
      ${lab.map((l, i) => `
        <${l.href ? `a href="${l.href}" target="_blank" rel="noopener"` : 'div'} class="lab-card reveal ${i === 0 && l.shot ? 'lab-feature' : ''}">
          ${i === 0 && l.shot ? `<img src="${l.shot}" alt="${l.name}" loading="lazy" width="1440" height="900">` : ''}
          <span class="lab-top mono"><span>${t(l.tag)}</span><span class="status">${t(l.status)}</span></span>
          <h3>${l.name}${l.href ? ` ${arrow}` : ''}</h3>
          <p>${t(l.desc)}</p>
          <span class="lab-stack mono">${l.stack}</span>
        </${l.href ? 'a' : 'div'}>`).join('')}
    </div>
  </section>

  <section class="section wrap" id="career">
    <div class="section-head">
      <p class="eyebrow mono">06 — ${t(ui.nav.career)}</p>
      <h2 class="reveal">${t(ui.careerTitle)}</h2>
    </div>
    <div class="career-grid">
      <ol class="timeline">
        ${career.map((c) => `
          <li class="reveal">
            <span class="tl-period mono">${t(c.period)}</span>
            <div>
              <h3>${c.org}</h3>
              <p class="tl-role">${t(c.role)}</p>
              ${c.bullets.length ? `<ul>${c.bullets.map((b) => `<li>${t(b)}</li>`).join('')}</ul>` : ''}
            </div>
          </li>`).join('')}
      </ol>
      <aside class="side">
        <h3 class="mono side-title">${t(ui.stackTitle)}</h3>
        ${stack.map((g) => `<div class="stack-group reveal"><span>${t(g.group)}</span><p>${g.items.map((i) => `<i>${i}</i>`).join('')}</p></div>`).join('')}
        <h3 class="mono side-title">${t(ui.educationTitle)}</h3>
        <ul class="edu">${education.map((e) => `<li>${t(e)}</li>`).join('')}</ul>
      </aside>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="wrap">
      <p class="eyebrow mono">07 — ${t(ui.nav.contact)}</p>
      <h2 class="contact-title reveal">${t(ui.contactTitleA)}<br><em>${t(ui.contactTitleB)}</em></h2>
      <p class="section-lead reveal">${t(ui.contactLead)}</p>
      <div class="contact-links reveal">${contactLinks()}</div>
    </div>
  </section>
  </main>

  <footer class="footer wrap mono">
    <span>© ${new Date().getFullYear()} ${profile.name} · ${t(profile.location)}</span>
    <span>${t(ui.footer)}</span>
  </footer>

  <div class="drawer" aria-hidden="true" role="dialog" aria-modal="true">
    <div class="drawer-bg" data-close></div>
    <article class="drawer-panel" tabindex="-1"></article>
  </div>`;

  bind();
}

function caseHTML(c: Case) {
  const idx = cases.indexOf(c);
  const next = cases[(idx + 1) % cases.length];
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
      <section><h3 class="mono">${t(ui.stack)}</h3><p class="chips">${c.stack.map((s) => `<i>${s}</i>`).join('')}</p></section>
      <button class="next" data-case="${next.id}"><span class="mono">${t(ui.next)}</span><b>${t(next.title)} →</b></button>
    </div>`;
}

let lenis: Lenis | null = null;
let disposeScene: (() => void) | null = null;
let lastFocus: HTMLElement | null = null;
let tickId = 0;

function openCase(id: string, push = true) {
  const c = cases.find((x) => x.id === id);
  if (!c) return;
  const drawer = document.querySelector<HTMLElement>('.drawer')!;
  const panel = drawer.querySelector<HTMLElement>('.drawer-panel')!;
  if (!drawer.classList.contains('open')) lastFocus = document.activeElement as HTMLElement;
  panel.innerHTML = caseHTML(c);
  panel.scrollTop = 0;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  lenis?.stop();
  panel.focus();
  if (push) history.pushState(null, '', `#case/${id}`);
  gsap.fromTo(panel.querySelectorAll('.drawer-head > *, .drawer-body > *'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: 'power3.out', delay: 0.15 });
}

function closeCase(push = true) {
  const drawer = document.querySelector<HTMLElement>('.drawer')!;
  if (!drawer.classList.contains('open')) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  lenis?.start();
  lastFocus?.focus();
  if (push) history.pushState(null, '', location.pathname);
}

function bind() {
  disposeScene?.();
  disposeScene = null;
  const counter = document.querySelector<HTMLElement>('[data-count]')!;
  let count = 0;
  const fmt = new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US');
  const style = getComputedStyle(document.documentElement);
  // Contador: ~550 Pix/s no pico, acompanhando os pulsos na tela
  const canvas = document.querySelector<HTMLCanvasElement>('.globe')!;
  import('./scene').then(({ createScene }) => {
    if (!canvas.isConnected) return;
    disposeScene = createScene(canvas, {
      accent: style.getPropertyValue('--accent').trim() || '#3ee6c4',
      onPulse: () => { count += 21 + Math.floor(Math.random() * 3); },
    });
  });
  clearInterval(tickId);
  tickId = window.setInterval(() => { counter.textContent = fmt.format(count); }, 120);

  // Brilho que segue o cursor nos cards
  document.querySelectorAll<HTMLElement>('.case').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  const engineEl = document.querySelector<HTMLElement>('[data-engine]')!;
  const eio = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    eio.disconnect();
    import('./engine').then(({ mountEngine }) => mountEngine(engineEl, lang));
  }, { rootMargin: '600px' });
  eio.observe(engineEl);

  animate();
  if (location.hash.startsWith('#case/')) openCase(location.hash.slice(6), false);
}

function animate() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { document.querySelectorAll('.reveal, .hero-title .line > *').forEach((el) => ((el as HTMLElement).style.opacity = '1')); return; }
  gsap.fromTo('.hero-title .line > *', { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.1 });
  gsap.fromTo('.hero .reveal', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.35 });
  gsap.fromTo('.globe', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' });
  document.querySelectorAll<HTMLElement>('main section:not(.hero) .reveal').forEach((el) => {
    gsap.fromTo(el, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  gsap.to('.hero-inner', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

function initLenis() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase(); });
window.addEventListener('popstate', () => {
  if (location.hash.startsWith('#case/')) openCase(location.hash.slice(6), false);
  else closeCase(false);
});

document.getElementById('app')!.addEventListener('click', (e) => {
  const el = e.target as HTMLElement;
  if (el.closest('[data-lang]')) {
    lang = lang === 'pt' ? 'en' : 'pt';
    try { localStorage.setItem('lang', lang); } catch {}
    ScrollTrigger.getAll().forEach((s) => s.kill());
    render();
    window.scrollTo(0, 0);
    return;
  }
  const caseBtn = el.closest<HTMLElement>('[data-case]');
  if (caseBtn) { openCase(caseBtn.dataset.case!); return; }
  if (el.closest('[data-close]')) { closeCase(); return; }
  const a = el.closest<HTMLAnchorElement>('a[href^="#"]');
  if (a && a.getAttribute('href')!.length > 1) {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href')!) as HTMLElement | null;
    if (target) lenis ? lenis.scrollTo(target, { offset: -70 }) : target.scrollIntoView();
  }
});

initLenis();
render();
