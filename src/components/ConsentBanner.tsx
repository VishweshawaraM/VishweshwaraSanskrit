import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TRACKING_ENABLED } from '../config/tracking';
import { browserSaysNo, loadPixel, readConsent, saveConsent, trackEvent, trackPageView } from '../lib/metaPixel';

/**
 * Asks once whether we may measure which ads bring parents to the site.
 * Renders nothing (and loads nothing) unless a Pixel ID is configured.
 * The Pixel loads only after "Accept". "No thanks" and Global Privacy Control both keep it off.
 */
export const ConsentBanner: React.FC = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (!TRACKING_ENABLED) return;
    if (browserSaysNo()) return;
    const c = readConsent();
    if (c === 'granted') loadPixel();
    else if (c === null) setOpen(true);
  }, []);

  // Single-page site: count each page change after the first load
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    trackPageView();
  }, [pathname]);

  // Anonymous click events: opening WhatsApp, or opening a Razorpay payment page
  useEffect(() => {
    if (!TRACKING_ENABLED) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      if (/^https:\/\/(wa\.me|chat\.whatsapp\.com)\//.test(href)) trackEvent('Contact');
      else if (/^https:\/\/(rzp\.io|pages\.razorpay\.com)\//.test(href)) trackEvent('InitiateCheckout');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!TRACKING_ENABLED || !open || pathname.startsWith('/admin')) return null;

  const choose = (v: 'granted' | 'denied') => {
    saveConsent(v);
    setOpen(false);
    if (v === 'granted') loadPixel();
  };

  return (
    <div role="dialog" aria-label="Measurement choice" aria-live="polite" className="cbn">
      <div>
        <p>
          May we measure which of our ads brings parents to this site? If you accept, Meta’s measurement tool runs while you browse.
          We never send your name, number or your child’s details. Read the <Link to="/privacy">Privacy Notice</Link>.
        </p>
        <div className="b">
          <button type="button" onClick={() => choose('denied')}>No thanks</button>
          <button type="button" onClick={() => choose('granted')}>Accept</button>
        </div>
      </div>
    </div>
  );
};
