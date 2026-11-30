import React from 'react';
import { PRIVACY_EMAIL, PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_UPDATED, PRIVACY_VERSION } from '../privacy';
import { TERMS_INTRO, TERMS_SECTIONS, TERMS_UPDATED, TERMS_VERSION } from '../aksharamTerms';
import { CLASS_TERMS_INTRO, CLASS_TERMS_SECTIONS, CLASS_TERMS_UPDATED, CLASS_TERMS_VERSION } from '../classTerms';

type Sec = { id: string; title: string; paragraphs?: string[]; points?: string[] };

export const LegalBody: React.FC<{ doc: string }> = ({ doc }) => {
  const terms = doc === 'aksharam-terms';
  const cls = doc === 'terms';
  const intro = cls ? CLASS_TERMS_INTRO : terms ? TERMS_INTRO : PRIVACY_INTRO;
  const sections: Sec[] = cls ? CLASS_TERMS_SECTIONS : terms ? TERMS_SECTIONS : PRIVACY_SECTIONS;
  const version = cls ? CLASS_TERMS_VERSION : terms ? TERMS_VERSION : PRIVACY_VERSION;
  const updated = cls ? CLASS_TERMS_UPDATED : terms ? TERMS_UPDATED : PRIVACY_UPDATED;
  const subject = cls ? 'Classes' : terms ? 'Aksharam IME' : 'Privacy request';
  return (
    <>
      <p className="legal-meta">Version {version} · Updated {updated}</p>
      <p className="legal-intro">{intro}</p>
      <nav className="legal-toc" aria-label="On this page">
        <ol>{sections.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol>
      </nav>
      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className="legal-sec">
          <h2>{i + 1}. {s.title}</h2>
          {s.paragraphs?.map((p, k) => <p key={k}>{p}</p>)}
          {s.points && <ul>{s.points.map((p, k) => <li key={k}>{p}</li>)}</ul>}
          {(terms || cls) && s.id === 'privacy' && <p><a href={terms ? '/privacy#aksharam' : '/privacy'}>Read the Privacy Notice</a></p>}
        </section>
      ))}
      <div className="legal-help">
        <h2 style={{ margin: 0, font: '700 28px/1.2 var(--head)', letterSpacing: '-.02em' }}>
          {cls ? 'A question about classes or a refund?' : terms ? 'Need help, a refund, or a new Mac?' : 'Want your details corrected or deleted?'}
        </h2>
        <p>Write to <a className="lnk" href={`mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent(subject)}`}>{PRIVACY_EMAIL}</a>. The Acharya replies personally, within 30 days at the latest.</p>
        <a className="btn btn-k" href="https://wa.me/919482698612" target="_blank" rel="noopener">Message on WhatsApp</a>
      </div>
    </>
  );
};
