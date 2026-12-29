// Runtime for every page: header, reveals, the subject show on Home, the review ring and scroll motion.
// @ts-nocheck
import Lenis from 'lenis';
export function initSite(host: HTMLElement): () => void {
  const D = document, $ = (s: string, r: any = host) => r.querySelector(s) as any, $$ = (s: string, r: any = host) => [...r.querySelectorAll(s)] as any[];
  const offs: (() => void)[] = [];
  const on = (t: any, ev: string, fn: any, o?: any) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover:hover)').matches;
  let dead = false, raf = 0;
  host.classList.add('js');
  D.body.classList.add('ready'); delete host.dataset.g;
  on(D, 'touchstart', () => {}, { passive: true }); // lets iPhones show the press
  const len = !still && hover ? new Lenis({ autoRaf: true, lerp: .115 }) : null; if (len) offs.push(() => len.destroy());

  /* ---- header: a pill that opens into the course menu */
  const isl = $('#island'), cb = $('#coursesBtn'), mb = $('#menuBtn'), wide = matchMedia('(min-width:901px)');
  const setOpen = (v: boolean) => { isl.classList.toggle('open', v); [cb, mb].forEach(b => b?.setAttribute('aria-expanded', String(v))); };
  const toggle = () => setOpen(!isl.classList.contains('open'));
  let byHover = 0;
  cb.onclick = () => { if (performance.now() - byHover < 350) return; toggle(); };
  mb.onclick = toggle;
  cb.onpointerenter = (e: any) => { if (e.pointerType === 'mouse' && wide.matches && !isl.classList.contains('open')) { byHover = performance.now(); setOpen(true); } };
  isl.onmouseleave = () => { if (wide.matches) setOpen(false); };
  on(D, 'keydown', (e: any) => { if (e.key === 'Escape' && isl.classList.contains('open')) { setOpen(false); (wide.matches ? cb : mb).focus(); } });
  on(D, 'pointerdown', (e: any) => { if (!isl.contains(e.target)) setOpen(false); });
  $$('#drop a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  on(window, 'vs-top', () => { setOpen(false); if (len) len.scrollTo(0, { duration: 1, force: true }); else window.scrollTo({ top: 0, behavior: still ? 'instant' as ScrollBehavior : 'smooth' }); });
  $$('.links a').forEach(a => { if (a.dataset.p === host.dataset.page) a.setAttribute('aria-current', 'page'); });
  const links = $('.links'), spot = D.createElement('span'); spot.className = 'spot'; links.prepend(spot);
  $$('.links a,.links button').forEach(el => el.addEventListener('mouseenter', () => { spot.style.transform = `translateX(${el.offsetLeft}px) scaleX(${el.offsetWidth / 80})`; spot.style.transformOrigin = '0 50%'; spot.style.opacity = '1'; }));
  links.addEventListener('mouseleave', () => { spot.style.opacity = '0'; });
  $$('[data-year]').forEach(y => { y.textContent = String(new Date().getFullYear()); });

  /* ---- words: headings rise word by word; long statements fill in as they are read */
  const wEl = $('#words'); let words: any[] = [];
  if (wEl) { wEl.innerHTML = wEl.textContent.trim().split(/\s+/).map((w: string) => '<span class="w">' + w + '</span>').join(' '); words = $$('.w', wEl); }
  $$('h2.ht').forEach(h => {
    if (h === wEl) return; let i = 0;
    const cut = (n: any) => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = D.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach((w: string) => { if (!w) return; if (!w.trim()) { f.append(w); return; } const o = D.createElement('span'), k = D.createElement('span'); o.className = 'wd'; k.textContent = w; k.style.setProperty('--i', String(i++)); o.append(k); f.append(o); });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') cut(c);
    });
    cut(h); h.classList.add('split');
  });
  const h1s = $$('.hero h1>span');
  if (!still) h1s.forEach((line, l) => {
    const t = line.querySelector('em') || line, w = t.textContent;
    t.replaceChildren(...[...w].map((c: string, i: number) => { const x = D.createElement('span'); x.className = 'ch'; x.textContent = c === ' ' ? '\u00a0' : c; x.animate([{ transform: 'translateY(110%) rotate(12deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, delay: 80 + l * 170 + i * 24, easing: 'cubic-bezier(.16,.8,.2,1)', fill: 'backwards' }); return x; }));
  });

  /* ---- things arrive as they are reached; cards in a row arrive one after another */
  $$('.cards,.vs,.sg,.stats,.tools,.ways').forEach(g => { let i = 0; [...g.children].forEach(c => c.style.setProperty('--dl', (i++ % 4) * .09 + 's')); });
  const count = (b: any) => { // each digit pops in on its own beat
    if (!b || still || b.dataset.on || b.children.length) return; b.dataset.on = '1'; const v = b.textContent.trim(); b.setAttribute('aria-label', v);
    b.replaceChildren(...[...v].map((c: string, i: number) => { const s = D.createElement('span'); s.className = 'dg go2'; s.style.setProperty('--i', String(i)); s.textContent = c; return s; }));
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const t: any = e.target; io.unobserve(t); t.classList.add('in');
    if (t.matches('.stat,.kf')) count(t.querySelector('b'));
    setTimeout(() => t.style.setProperty('--dl', '0s'), 1500);
  }), { rootMargin: '0px 0px 20px 0px' });
  $$('.rv,.split,.stat,.kf,.wm').forEach(x => io.observe(x)); offs.push(() => io.disconnect());

  $$('.cards').forEach(g => [...g.children].forEach((c: any, i) => c.style.setProperty('--n', String(i)))); $$('.dl>a').forEach((a, i) => a.style.setProperty('--i', String(i)));

  /* ---- cards lean toward the pointer, buttons pull toward it */
  if (hover && !still) {
    $$('.tilt,.tl').forEach(c => {
      c.addEventListener('pointermove', (e: any) => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height, s = c.style; s.setProperty('--ry', ((x - .5) * 9).toFixed(2) + 'deg'); s.setProperty('--rx', ((.5 - y) * 7).toFixed(2) + 'deg'); s.setProperty('--mx', (x * 100).toFixed(1) + '%'); s.setProperty('--my', (y * 100).toFixed(1) + '%'); });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
    $$('a.btn').forEach(b => {
      b.addEventListener('pointermove', (e: any) => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left - r.width / 2) * .14).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .24).toFixed(1)}px`; });
      b.addEventListener('pointerleave', () => { b.style.translate = '0 0'; });
    });
  }

  /* ---- copy buttons */
  $$('[data-copy]').forEach(b => { b.onclick = () => { const lab = b.dataset.lab || (b.dataset.lab = b.textContent); navigator.clipboard?.writeText(b.dataset.copy).then(() => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = lab; }, 1600); }, () => {}); }; });

  /* ---- reviews: a ring that keeps turning; it waits while someone reads, drags or has paused it */
  $$('.rv-grid').forEach(g => {
    const real = [...g.children]; if (!real.length) return;
    const fam = g.closest('.fam') || g.parentElement, n = real.length, all = [...real];
    while (all.length < 8 || all.length % n) real.forEach(r => { const c = r.cloneNode(true) as HTMLElement; c.setAttribute('aria-hidden', 'true'); all.push(c); });
    const T = all.length, seg = 360 / T, cv = D.createElement('div'), cy = D.createElement('div'), dots = D.createElement('div');
    cv.className = 'cv'; cy.className = 'cy'; dots.className = 'dots'; dots.setAttribute('aria-hidden', 'true');
    cv.style.setProperty('--sg', seg + 'deg'); cv.style.setProperty('--rz', `calc(var(--cw)*${(.525 / Math.tan(Math.PI / T)).toFixed(3)})`);
    all.forEach((f: any, i) => { f.classList.remove('rv', 'd0', 'd1', 'd2'); const L = f.querySelector('blockquote').textContent.length; if (L < 150) f.classList.add('s'); if (L > 230) f.classList.add('lg'); f.style.setProperty('--i', String(i)); cy.append(f); });
    real.forEach(() => dots.append(D.createElement('i'))); cv.append(cy); g.replaceWith(cv); cv.after(dots);
    const bar = D.createElement('div'); bar.className = 'arr';
    const A = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
    bar.innerHTML = `<button type="button" aria-label="Previous review">${A}</button><button type="button" class="pz"><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button><button type="button" aria-label="Next review">${A}</button>`;
    fam.querySelector('.fh')?.append(bar);
    const [bp, bz, bn] = [...bar.children] as any[];
    let cur = 0, hold = false, paused = still, seen = false, dx: any = null, base = 0, timer: any = 0;
    const turn = (k: number) => { cur = k; cy.style.setProperty('--a', -cur * seg + 'deg'); const at = ((cur % T) + T) % T; all.forEach((f: any, i) => f.classList.toggle('on', i === at)); [...dots.children].forEach((d, i) => d.classList.toggle('on', i === at % n)); };
    const sched = () => { clearInterval(timer); const go = !paused && !hold && seen; fam.classList.toggle('play', go); if (go) timer = setInterval(() => { if (!D.hidden) turn(cur + 1); }, 4600); };
    const face = () => { bz.firstElementChild.innerHTML = paused ? '<path d="M7 4l13 8-13 8z"/>' : '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>'; bz.setAttribute('aria-label', paused ? 'Play the reviews' : 'Pause the reviews'); };
    const see = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sched(); }, { threshold: .3 }); see.observe(cv); offs.push(() => { see.disconnect(); clearInterval(timer); });
    cv.onpointerenter = e => { if (e.pointerType === 'mouse') { hold = true; sched(); } };
    cv.onpointerleave = () => { hold = false; sched(); };
    cv.onpointerdown = e => { dx = e.clientX; base = cur; hold = true; sched(); cy.classList.add('dr'); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (dx !== null) cy.style.setProperty('--a', -(base - (e.clientX - dx) / (cy.offsetWidth * .95)) * seg + 'deg'); };
    cv.onpointerup = cv.onpointercancel = e => { if (dx === null) return; const d = (e.clientX - dx) / (cy.offsetWidth * .95); dx = null; cy.classList.remove('dr'); turn(base - (Math.abs(d) > .12 ? Math.sign(d) * Math.max(1, Math.round(Math.abs(d))) : 0)); hold = e.pointerType === 'mouse' && cv.matches(':hover'); sched(); };
    bp.onclick = () => { turn(cur - 1); sched(); }; bn.onclick = () => { turn(cur + 1); sched(); }; bz.onclick = () => { paused = !paused; face(); sched(); };
    face(); turn(0);
  });

  /* ---- home: the five subjects take turns; it waits while someone points, tabs or has paused it */
  const show = $('#show');
  if (show) {
    const oj = $$('.oj', show), bw = $$('.bw', show), nm = $$('.snm b', show), th = $$('.th button:not(.ps)', show), ps = $('.ps', show), n = oj.length;
    let at = 0, paused = still, hold = false, timer: any = 0, sx: any = null;
    const go = (k: number) => { k = (k + n) % n; if (k === at) return; const was = at; at = k;
      oj.forEach((o, i) => { o.classList.toggle('on', i === at); o.classList.toggle('off', i === was); if (i !== at && i !== was) o.classList.remove('off'); if (i === at) { o.removeAttribute('tabindex'); o.removeAttribute('aria-hidden'); } else { o.tabIndex = -1; o.setAttribute('aria-hidden', 'true'); } });
      [bw, nm].forEach(l => l.forEach((x, i) => x.classList.toggle('on', i === at))); th.forEach((b, i) => b.setAttribute('aria-pressed', String(i === at))); show.closest('.hero').dataset.h = oj[at].dataset.h; };
    const sched = () => { clearInterval(timer); if (!paused && !hold) timer = setInterval(() => { if (!D.hidden && scrollY < innerHeight) go(at + 1); }, 3200); };
    const face = () => { ps.firstElementChild.innerHTML = paused ? '<path d="M7 4l13 8-13 8z"/>' : '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>'; ps.setAttribute('aria-label', paused ? 'Play' : 'Pause'); };
    th.forEach((b, i) => { b.onclick = () => { go(i); sched(); }; }); ps.onclick = () => { paused = !paused; face(); sched(); };
    show.addEventListener('pointerenter', (e: any) => { if (e.pointerType === 'mouse') { hold = true; sched(); } }); show.addEventListener('pointerleave', () => { hold = false; sched(); });
    show.addEventListener('focusin', (e: any) => { if (e.target.matches(':focus-visible')) { hold = true; sched(); } }); show.addEventListener('focusout', () => { hold = false; sched(); });
    show.addEventListener('touchstart', (e: any) => { sx = e.touches[0].clientX; }, { passive: true }); show.addEventListener('touchend', (e: any) => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 45) { go(at + (d < 0 ? 1 : -1)); sched(); } }, { passive: true });
    face(); sched(); offs.push(() => clearInterval(timer));
  }

  /* ---- the orange band */
  const mq = $('#marq'); if (mq) for (let i = 0; i < 3; i++) mq.append(mq.firstElementChild.cloneNode(true));

  /* ---- one loop for everything that answers to scrolling and to the pointer */
  const pgs = $('.pgs'), bar = $('#mbar'), fin = $('.final'), jr = $('#jr'), jl = jr ? [...jr.children] : [], steps = $$('#method .step'), bars = $$('#bar i'), par = $$('.sc>img,.fqi,.final .bg,.panel>img,.gdp>img'), wheel = $$('.ob.gita'), top = $('.hero,.phero'), sun = $('.phero .ob .sun'), pic = $('.hero .objs,.phero .ob .mv');
  let px = 0, py = 0, tx = 0, ty = 0, oy = scrollY, vel = 0, mx = 0, last = 0;
  if (hover && top) top.addEventListener('pointermove', (e: any) => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
  const mid = (e: any) => { const b = e.getBoundingClientRect(); return b.bottom < -300 || b.top > innerHeight + 300 ? null : Math.max(-1, Math.min(1, (b.top + b.height / 2 - innerHeight / 2) / (innerHeight * .62))); };
  const grounds = $$('main>section').map(s => [s, s.dataset.g ?? (s.matches('.dark-sec,.method,.reviews,.final') || s.querySelector(':scope>.wrap>:is(.panel,.gdp)') ? 'ink' : '')]);
  const state = () => {
    const y = scrollY, vh = innerHeight;
    isl.classList.toggle('small', y > 40); pgs?.style.setProperty('--pg', (y / Math.max(1, D.documentElement.scrollHeight - vh)).toFixed(4));
    let g = ''; for (const [s, k] of grounds) { if (s.getBoundingClientRect().top < vh * .56) g = k; else break; } if ((host.dataset.g || '') !== g) { if (g) host.dataset.g = g; else delete host.dataset.g; }
    if (words.length) { const r = wEl.getBoundingClientRect(), n = Math.round(Math.min(1, Math.max(0, (vh * .9 - r.top) / (r.height + vh * .3))) * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n)); }
    if (jl.length) { if (innerWidth > 560) { const r = jr.getBoundingClientRect(), f = (vh * .8 - r.top) / (r.height + vh * .1); jl.forEach((l, i) => l.classList.toggle('on', still || f >= i / jl.length)); } else jl.forEach(l => l.classList.toggle('on', still || l.getBoundingClientRect().top < vh * .7)); }
    if (steps.length) { let at = -1; steps.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .72) at = i; }); if (still) at = steps.length; steps.forEach((s, i) => s.classList.toggle('on', i <= at)); bars.forEach((b, i) => b.style.setProperty('--p', i <= at ? 1 : 0)); }
    bar?.classList.toggle('show', y > vh * .7 && (!fin || fin.getBoundingClientRect().top > vh * .8));
  };
  on(window, 'scroll', state, { passive: true }); on(window, 'resize', state); state();
  const frame = (n: number) => {
    if (dead) return; const dt = last ? Math.min(n - last, 60) : 16; last = n; const y = scrollY; vel += ((y - oy) / dt - vel) * .12; oy = y; px += (tx - px) * .07; py += (ty - py) * .07;
    if (y < innerHeight * 1.2) {
      if (sun) { sun.style.translate = `${(px * -34).toFixed(1)}px ${(py * -22 + y * .14).toFixed(1)}px`; sun.style.scale = (1 + y * .0003).toFixed(4); }
      if (pic) pic.style.setProperty('margin-left', `${(px * 24).toFixed(1)}px`);
      wheel.forEach(w => w.style.setProperty('--rt', (n * .004 + y * .12).toFixed(1) % 360 + 'deg'));
    }
    if (mq) { const w = mq.firstElementChild.offsetWidth; mx = (mx - dt * (.055 + Math.min(Math.abs(vel), 4) * .28) * (vel < -.05 ? -1 : 1)) % w; if (mx > 0) mx -= w; mq.style.transform = `translateX(${mx.toFixed(1)}px)`; }
    par.forEach(e => { const m = mid(e.parentElement); if (m !== null) e.style.setProperty('--s', m.toFixed(3)); });
    raf = requestAnimationFrame(frame);
  };
  if (!still) raf = requestAnimationFrame(frame);

  return () => { dead = true; cancelAnimationFrame(raf); offs.forEach(f => f()); D.body.classList.remove('ready'); };
}
