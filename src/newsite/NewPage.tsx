import React, { Suspense, useLayoutEffect as useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { initSite } from './site';
import { applyContent } from './applyContent';
import { cachedContent, loadContent } from '../lib/content';
import { createRoot, Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { LegalBody } from './LegalBody';
import { transliterate, transliterateKannada } from '../lib/aksharam';

// One file per page in ./pages. The header and footer are shared: edit them once, in ./partials.
import topHtml from './partials/top.html?raw';
import bottomHtml from './partials/bottom.html?raw';
const pages = import.meta.glob('./pages/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const BookingWidget = React.lazy(() => import('./BookingWidget').then(m => ({ default: m.BookingWidget })));
const BookingLoading = <div className="bk-loading" aria-busy="true"><span /><span /><span /></div>;

declare const __BUILD_ID__: string;
const RZP_BUTTON = 'pl_TuMHNIL8VVm7oe';
const FONTS = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=Inter:wght@400;500;600&family=Tiro+Devanagari+Sanskrit&display=swap';

function useHeadLink(href: string, id: string) {
  useEffect(() => {
    let el = document.getElementById(id) as HTMLLinkElement | null;
    if (!el) {
      el = document.createElement('link');
      el.id = id;
      el.rel = 'stylesheet';
      el.href = href;
      document.head.appendChild(el);
    }
    return () => { setTimeout(() => { if (!document.querySelector('.ns-root')) el?.remove(); }, 0); }; // kept while another page of this design is open
  }, [href, id]);
}

export const NewPage: React.FC<{ name: string; pageId: string }> = ({ name, pageId }) => {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const navRef = useRef(navigate);
  navRef.current = navigate;
  const body = pages[`./pages/${name}.html`];
  const html = body ? topHtml + body + bottomHtml : '';
  useHeadLink(`/new/site.css?v=${__BUILD_ID__}`, 'ns-css');
  useHeadLink(FONTS, 'ns-fonts');

  useEffect(() => {
    const root = ref.current;
    if (!root || !html) return;
    // Set the page markup once, outside React's reconciliation, so re-renders never replace it.
    root.innerHTML = html;
    // keep the page invisible (the loading skeleton shows) until the stylesheet is in, so it never appears unstyled
    const css = document.getElementById('ns-css') as HTMLLinkElement | null;
    root.style.opacity = '0';
    const show = () => { root.style.transition = 'opacity .3s ease'; root.style.opacity = '1'; };
    if (document.documentElement.classList.contains('vt') && css?.sheet) { root.style.transition = 'none'; root.style.opacity = '1'; }
    else if (!css || css.sheet) show(); else { css.addEventListener('load', show, { once: true }); css.addEventListener('error', show, { once: true }); setTimeout(show, 2500); }
    const prevBg = document.body.style.background;
    document.body.style.background = '#EDECE8';
    // overflow:hidden on any ancestor breaks position:sticky (used by the review deck);
    // 'clip' keeps the no-sideways-scroll behaviour without that side effect
    const clipped: [HTMLElement, string, string][] = [];
    for (let el: HTMLElement | null = root.parentElement; el; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (cs.overflowX === 'hidden' || cs.overflowY === 'hidden') {
        clipped.push([el, el.style.overflowX, el.style.overflowY]);
        el.style.overflowX = 'clip';
        el.style.overflowY = 'visible';
      }
    }
    // Admin-edited content: the last saved copy goes in at once; a fresh copy follows
    const first = cachedContent();
    applyContent(root, first);
    let destroy = initSite(root);
    let alive = true;
    loadContent().then(fresh => {
      if (!alive || JSON.stringify(fresh) === JSON.stringify(first)) return;
      if (window.scrollY < 200 && !root.querySelector('#book-app,#tin,#legal-app')) { // still at the top: rebuild quietly with the new content
        destroy(); root.innerHTML = html; applyContent(root, fresh); destroy = initSite(root);
      } else { // already reading: update numbers and dates in place only
        const tmp = document.createElement('div'); tmp.innerHTML = html; applyContent(tmp, fresh);
        tmp.querySelectorAll('[data-cms]').forEach(n => { const k = n.getAttribute('data-cms'); root.querySelectorAll(`[data-cms="${k}"]`).forEach(o => { o.textContent = n.textContent; }); });
      }
    });
    window.dispatchEvent(new Event('vs-page'));
    // interactive React islands inside the static page
    let bookRoot: Root | null = null;
    const bookEl = root.querySelector('#book-app');
    if (bookEl) { bookRoot = createRoot(bookEl); bookRoot.render(<Suspense fallback={BookingLoading}><BookingWidget /></Suspense>); }
    let legalRoot: Root | null = null;
    const legalEl = root.querySelector<HTMLElement>('#legal-app');
    if (legalEl) { legalRoot = createRoot(legalEl); legalRoot.render(<LegalBody doc={legalEl.dataset.doc || 'privacy'} />); }

    // Guru Dakshina: our own button opens Razorpay's payment window via a hidden official Razorpay button
    let rzpForm: HTMLFormElement | null = null;
    if (root.querySelector('[data-rzp-pay]')) {
      rzpForm = document.createElement('form');
      rzpForm.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden';
      rzpForm.setAttribute('aria-hidden', 'true');
      const sc = document.createElement('script');
      sc.src = 'https://checkout.razorpay.com/v1/payment-button.js';
      sc.setAttribute('data-payment_button_id', RZP_BUTTON);
      sc.async = true;
      rzpForm.appendChild(sc);
      document.body.appendChild(rzpForm);
    }
    const onPay = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest('[data-rzp-pay]');
      if (!t || !rzpForm) return;
      e.preventDefault();
      e.stopPropagation();
      const label = t.querySelector('span') || t;
      const old = label.textContent;
      let tries = 0;
      const go = () => {
        const real = rzpForm!.querySelector<HTMLElement>('.razorpay-payment-button a, .razorpay-payment-button button');
        if (real) { real.click(); if (old) label.textContent = old; return; }
        if (++tries === 1) label.textContent = 'Opening secure payment…';
        if (tries < 40) setTimeout(go, 150); else { if (old) label.textContent = old; window.open('https://wa.me/919482698612?text=' + encodeURIComponent('Hari Om Acharya ji, I would like to offer my Guru Dakshina. The payment window did not open for me.'), '_blank'); }
      };
      go();
    };
    root.addEventListener('click', onPay, true);

    // Razorpay payment button slots
    root.querySelectorAll<HTMLFormElement>('form[data-rzp]').forEach(form => {
      if (form.querySelector('script')) return;
      const s = document.createElement('script');
      s.src = 'https://checkout.razorpay.com/v1/payment-button.js';
      s.setAttribute('data-payment_button_id', form.dataset.rzp || '');
      s.async = true;
      form.appendChild(s);
    });

    // Internal links use the router instead of a full reload
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('/') || href.startsWith('//') || /\.[a-z0-9]{2,4}(#|$)/i.test(href)) return;
      e.preventDefault();
      const [path, hash] = href.split('#');
      if (path === window.location.pathname && hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      // The page is already open (the name at the top, tapped on the home page): go up to its first screen
      if (path === window.location.pathname) {
        if (window.location.hash) navRef.current(path, { replace: true });
        window.dispatchEvent(new Event('vs-top')); // site.ts scrolls, because it owns the smooth scrolling
        return;
      }
      goTo(a, e, href);
    };
    // From page to page: the next page opens as a circle from the tap, and the picture inside the link travels to its new place
    const goTo = (a: HTMLAnchorElement, e: MouseEvent, href: string) => {
      const d = document as Document & { startViewTransition?: (f: () => Promise<void>) => { finished: Promise<void> } };
      const go = () => navRef.current(href);
      if (!d.startViewTransition || href.split('#')[0] === window.location.pathname || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }
      const de = d.documentElement, r = a.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
      de.style.setProperty('--vx', x + 'px'); de.style.setProperty('--vy', y + 'px');
      de.style.setProperty('--vr', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20 + 'px');
      const from = [...a.querySelectorAll<HTMLImageElement>('img')].find(i => /learn-img|inkpot|portrait/.test(i.src)), src = from?.src;
      let to: HTMLImageElement | undefined;
      if (from) { from.style.setProperty('view-transition-name', 'obj'); from.style.animation = 'none'; }
      de.classList.add('vt');
      const t = d.startViewTransition(() => new Promise<void>(res => {
        let called = false;
        const ready = () => { if (called) return; called = true; window.removeEventListener('vs-page', ready); window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          to = src ? [...document.querySelectorAll<HTMLImageElement>('.phero .ob .pic')].find(i => i.src === src) : undefined;
          if (to) { to.style.animation = 'none'; to.style.setProperty('view-transition-name', 'obj'); }
          res(); };
        window.addEventListener('vs-page', ready); setTimeout(ready, 1500); flushSync(go);
      }));
      t.finished.finally(() => { de.classList.remove('vt'); to?.style.removeProperty('view-transition-name'); });
    };
    root.addEventListener('click', onClick);

    // Aksharam live typing demo (real keyboard rules) with the isometric keyboard
    const tin = root.querySelector<HTMLInputElement>('#tin');
    const tout = root.querySelector<HTMLElement>('#tout');
    let stopDemo: (() => void) | null = null;
    if (tin && tout) {
      let script: 'sa' | 'kn' = 'sa';
      const render = () => { tout.textContent = script === 'sa' ? transliterate(tin.value) : transliterateKannada(tin.value); };
      const stage = root.querySelector<HTMLElement>('#kbstage');
      const fit = stage?.querySelector<HTMLElement>('.kb-fit') || null;
      const keyEl = (k: string) => stage?.querySelector<HTMLElement>(`[data-k="${k === ' ' ? ' ' : k}"]`) || null;
      const press = (ch: string) => {
        const lower = ch.toLowerCase();
        const k = /[a-z]/.test(lower) ? keyEl(lower) : ch === ' ' ? keyEl(' ') : null;
        if (!k) return;
        const upper = /[A-Z]/.test(ch);
        const sh = upper ? keyEl('shift') : null;
        k.classList.add('dn'); sh?.classList.add('dn');
        setTimeout(() => { k.classList.remove('dn'); sh?.classList.remove('dn'); }, 140);
      };
      // fit the keyboard to its box
      let ro: ResizeObserver | null = null;
      if (stage && fit) {
        const size = () => fit.style.setProperty('--kbs', String(Math.min(1, (stage.clientWidth - 8) / 660)));
        size();
        ro = new ResizeObserver(size); ro.observe(stage);
      }
      // auto-typing loop until the visitor touches anything
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const words = ['saMskRitam', 'OM namaH shivAya', 'kRiShNaH', 'satyaM vada'];
      let wi = 0, ci = 0, timer = 0, auto = !reduce && !!stage, visible = false;
      const stopAuto = () => { auto = false; clearTimeout(timer); };
      const tick = () => {
        if (!auto || !visible) return;
        const w = words[wi];
        if (ci < w.length) {
          const ch = w[ci++]; tin.value = w.slice(0, ci); press(ch); render();
          timer = window.setTimeout(tick, 90 + Math.random() * 90);
        } else {
          timer = window.setTimeout(() => { ci = 0; wi = (wi + 1) % words.length; tin.value = ''; render(); timer = window.setTimeout(tick, 350); }, 1700);
        }
      };
      let io: IntersectionObserver | null = null;
      if (auto && stage) {
        io = new IntersectionObserver(es => { visible = es[0].isIntersecting; clearTimeout(timer); if (visible && auto) tick(); }, { threshold: 0.35 });
        io.observe(stage);
      }
      tin.addEventListener('focus', stopAuto);
      tin.addEventListener('pointerdown', stopAuto);
      tin.addEventListener('keydown', e => { stopAuto(); if (e.key.length === 1) press(e.key); });
      tin.addEventListener('input', render);
      root.querySelectorAll<HTMLElement>('[data-ex]').forEach(el => el.addEventListener('click', () => { stopAuto(); tin.value = el.dataset.ex || ''; render(); }));
      root.querySelectorAll<HTMLButtonElement>('[data-script]').forEach(b => b.addEventListener('click', () => {
        stopAuto();
        script = b.dataset.script === 'kn' ? 'kn' : 'sa';
        root.querySelectorAll('[data-script]').forEach(x => x.classList.toggle('on', x === b));
        if (script === 'kn' && (tin.value === 'saMskRitam' || words.some(w => w.startsWith(tin.value) && tin.value))) tin.value = 'kannaDa';
        render();
      }));
      root.querySelector('#tcopy')?.addEventListener('click', e => {
        const b = e.currentTarget as HTMLButtonElement;
        navigator.clipboard?.writeText(tout.textContent || '').then(() => { b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy text'), 1500); }, () => {});
      });
      render();
      stopDemo = () => { stopAuto(); io?.disconnect(); ro?.disconnect(); };
    }

    if (window.location.hash) {
      setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 300);
    }
    return () => {
      root.removeEventListener('click', onClick);
      root.removeEventListener('click', onPay, true);
      rzpForm?.remove();
      alive = false;
      stopDemo?.();
      destroy();
      const br = bookRoot; if (br) setTimeout(() => br.unmount(), 0);
      const lr = legalRoot; if (lr) setTimeout(() => lr.unmount(), 0);
      document.body.style.background = prevBg;
      clipped.forEach(([el, x, y]) => { el.style.overflowX = x; el.style.overflowY = y; });
    };
  }, [html]);

  if (!html) return null;
  return <div ref={ref} className="ns-root" data-page={pageId} />;
};
