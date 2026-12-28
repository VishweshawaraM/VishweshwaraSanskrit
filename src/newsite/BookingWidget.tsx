// Public class-time booking: pick weekly slots like seats, see this month's classes, send a request.
import React, { useEffect, useState } from 'react';
import { watchSlots, demoSlots, requestBooking, classesInMonth, fmt12, localLabel, DAYS, DAYS_SHORT, Slot } from '../lib/slots';
import { sendNotificationEmail } from '../lib/emailjs';
import { track } from '../lib/track';

const PER_WEEK = 2; // classes are twice a week, on two different days
const WA = 'https://wa.me/919482698612';
const pad = (n: number) => String(n).padStart(2, '0');
const isoOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const monthName = (iso: string) => new Date(iso + 'T00:00:00').toLocaleString('en-IN', { month: 'long', year: 'numeric' });
const prettyDate = (iso: string) => new Date(iso + 'T00:00:00').toLocaleString('en-IN', { day: 'numeric', month: 'short' });

const tomorrow = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1); };
const nextFirst = () => { const t = tomorrow(); return new Date(t.getFullYear(), t.getMonth() + 1, 1); };
const weekLeftInMonth = () => Math.round((nextFirst().getTime() - tomorrow().getTime()) / 864e5) >= 7;

type View = 'open' | 'held' | 'booked' | 'blocked';

export const BookingWidget: React.FC = () => {
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [held, setHeld] = useState<Set<string>>(new Set());
  // offline = the database can't be read yet (or has no times): show the weekly timetable and send requests by email + WhatsApp
  const [offline, setOffline] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  // In the last week of a month many weekdays have no class left, so the month ahead is chosen first.
  const [startKey, setStartKey] = useState<'now' | 'next'>(() => (weekLeftInMonth() ? 'now' : 'next'));
  const [form, setForm] = useState({ learner: '', age: '', level: 'Complete beginner', subject: 'Sanskrit', parent: '', whatsapp: '', email: '', note: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [note, setNote] = useState('');
  const [mailed, setMailed] = useState(true); // offline requests travel by email: say so only if it really went

  const demo = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('demo');
  useEffect(() => {
    if (demo) { const d = demoSlots(); setSlots(d.slots); setHeld(d.held); return; }
    const fallback = () => { setOffline(true); setSlots(demoSlots().slots); setHeld(new Set()); };
    let off = () => {};
    // Never leave a visitor on a blank picker: after 4 seconds show the timetable; live times replace it when they arrive.
    const slow = window.setTimeout(fallback, 4000);
    off = watchSlots((s, h) => { window.clearTimeout(slow); if (!s.length) { fallback(); return; } setOffline(false); setSlots(s); setHeld(h); },
      () => { window.clearTimeout(slow); off(); fallback(); });
    return () => { window.clearTimeout(slow); off(); };
  }, [demo]);

  const statusOf = (s: Slot): View => (s.status === 'blocked' ? 'blocked' : s.status === 'booked' ? 'booked' : held.has(s.id) ? 'held' : 'open');
  // drop picks that became unavailable while the page was open
  useEffect(() => {
    if (!slots) return;
    setPicked(p => p.filter(id => { const s = slots.find(x => x.id === id); return s && statusOf(s) === 'open'; }));
  }, [slots, held]); // eslint-disable-line react-hooks/exhaustive-deps

  const pickedSlots = (slots || []).filter(s => picked.includes(s.id));
  const soon = isoOf(tomorrow()), next = isoOf(nextFirst());
  // "This week" with no class day left before the month ends: begin on the 1st instead of offering 0 classes.
  const rolled = startKey === 'now' && pickedSlots.length === PER_WEEK && classesInMonth(pickedSlots, soon).count === 0;
  const startDate = startKey === 'next' || rolled ? next : soon;
  const { count, dates } = classesInMonth(pickedSlots, startDate);
  const ready = pickedSlots.length === PER_WEEK;

  const dayTaken = (s: Slot) => !picked.includes(s.id) && (slots || []).some(x => picked.includes(x.id) && x.day === s.day);
  const toggle = (s: Slot) => {
    if (statusOf(s) !== 'open') return;
    setPicked(p => {
      if (p.includes(s.id)) return p.filter(x => x !== s.id);
      const rest = p.filter(id => (slots || []).find(x => x.id === id)?.day !== s.day); // one class a day: swap within the same day
      return rest.length >= PER_WEEK ? rest : [...rest, s.id];
    });
  };
  const [agree, setAgree] = useState(false);
  const [parentOk, setParentOk] = useState(false);
  // A learner under 18 (or with no age given) is treated as a child: a parent or guardian must give consent (DPDP Act, s.9).
  const ageNum = parseInt(form.age, 10);
  const isChild = !/adult/i.test(form.age) && (isNaN(ageNum) || ageNum < 18);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (picked.length !== PER_WEEK) { setNote(`Choose ${PER_WEEK} class times above, on two different days.`); return; }
    if (!agree) { setNote('Please read and accept the class terms.'); return; }
    if (!form.learner.trim() || !form.whatsapp.trim() || !form.age.trim()) { setNote("Please add the learner's first name, age and a WhatsApp number."); return; }
    if (isChild && (!form.parent.trim() || !parentOk)) { setNote('For a learner under 18, please add the parent’s or guardian’s name and tick the consent box.'); return; }
    setNote(''); setState('sending');
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
    try {
      if (demo) { await new Promise(r => setTimeout(r, 600)); setState('done'); return; }
      if (!offline) await requestBooking({
        learner: form.learner.trim().slice(0, 40), age: form.age.trim().slice(0, 20), level: form.level, subject: form.subject,
        parent: form.parent.trim().slice(0, 80), whatsapp: form.whatsapp.trim().slice(0, 30), email: form.email.trim().slice(0, 120),
        note: form.note.trim().slice(0, 600), timezone: tz.slice(0, 60), slotIds: picked, startMonth: startDate.slice(0, 7), startDate,
      });
      const times = pickedSlots.map(s => `${DAYS[s.day]} ${fmt12(s.start)}–${fmt12(s.end)} IST`).join(', ');
      const mail = sendNotificationEmail({
        name: form.learner, email: form.email, phone: form.whatsapp, subject: `New class booking request: ${form.subject}`, timezone: tz,
        background: `Age ${form.age || '—'} · ${form.level}${form.parent ? ' · Parent: ' + form.parent : ''}${isChild ? ' · Parent/guardian consent given' : ''}`,
        message: `Times: ${times}\nFirst class: ${prettyDate(dates[0] || startDate)} (${count} classes in ${monthName(startDate)})\n${form.note}\n\nConfirm or decline in Admin → Class slots.`,
      }).catch(() => false);
      if (offline) setMailed(await Promise.race([mail, new Promise<boolean>(ok => setTimeout(() => ok(false), 8000))]));
      track('reserve');
      setState('done');
    } catch {
      setState('failed');
    }
  };

  if (!slots) return <div className="bk-loading" aria-busy="true"><span /><span /><span /></div>;
  if (!slots.length) return (
    <div className="bk-msg"><h3>Class times will appear here soon.</h3><a className="btn btn-k" href={WA} target="_blank" rel="noopener">Message on WhatsApp</a></div>);

  if (state === 'done') {
    const times = pickedSlots.map(s => `${DAYS[s.day]} ${fmt12(s.start)}`).join(', ');
    const msg = offline
      ? `Hari Om Acharya ji, I would like to book class times for ${form.learner} (age ${form.age}, ${form.subject}, ${form.level}): ${times} (IST), first class ${prettyDate(dates[0] || startDate)}.${form.parent ? ` Parent: ${form.parent}.` : ''}`
      : `Hari Om Acharya ji, I have reserved class times on the website for ${form.learner}: ${times} (IST), first class ${prettyDate(dates[0] || startDate)}.`;
    return (
      <div className="bk-msg bk-done">
        <p className="eb">{!offline ? 'Reserved' : mailed ? 'Request sent' : 'One step left'}</p>
        <h3>{offline ? (mailed ? <>Your request for {form.learner || 'you'} is sent. Please also tap below to send it on WhatsApp.</> : <>Please send your request on WhatsApp. It is already written for you.</>) : <>Your class times are held for {form.learner || 'you'}.</>}</h3>
        <p>{pickedSlots.map(s => `${DAYS[s.day]} · ${fmt12(s.start)}–${fmt12(s.end)} IST`).join('  ·  ')}</p>
        <p>The Acharya will review the learner's age and level, confirm the times and share the Guru Dakshina for {monthName(startDate)} ({count} {count === 1 ? 'class' : 'classes'}) on WhatsApp{form.email ? ' and email' : ''}, usually within a day. You pay only after that.</p>
        <a className="btn btn-k" href={`${WA}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">{offline && !mailed ? 'Send on WhatsApp' : 'Tell the Acharya on WhatsApp'}</a>
      </div>);
  }

  const byDay = DAYS.map((_, d) => slots.filter(s => s.day === d));
  const label: Record<View, string> = { open: 'Available', held: 'Reserved', booked: 'Booked', blocked: 'Not available' };

  return (
    <form className="bk" onSubmit={submit} noValidate>
      <div className="bk-head">
        <div><p className="eb">Step 1</p><h3>Choose your weekly class times</h3><p className="bk-sub">Classes are twice a week: choose 2 times on two different days. Times are in India time (IST); each class is 60 minutes, live, one to one.</p></div>
        <ul className="bk-legend" aria-label="Legend">
          <li><i className="lg-open" />Available</li><li><i className="lg-pick" />Your choice</li><li><i className="lg-held" />Reserved</li><li><i className="lg-booked" />Booked</li>
        </ul>
      </div>

      <div className="bk-grid" role="group" aria-label="Weekly class times">
        {byDay.map((list, d) => (
          <div className="bk-day" key={d}>
            <p className="bk-dname"><b>{DAYS_SHORT[d]}</b><span>{DAYS[d]}</span></p>
            {list.length === 0 && <p className="bk-none">No classes</p>}
            {list.map(s => {
              const v = statusOf(s); const on = picked.includes(s.id); const loc = localLabel(s.day, s.start);
              return (
                <button type="button" key={s.id} className={`bk-seat is-${v}${on ? ' is-picked' : ''}${v === 'open' && !on && dayTaken(s) ? ' is-sameday' : ''}`} disabled={v !== 'open'} aria-pressed={on} onClick={() => toggle(s)}
                  aria-label={`${DAYS[s.day]} ${fmt12(s.start)} to ${fmt12(s.end)} IST, ${on ? 'selected' : label[v]}`}>
                  <span className="bk-time">{fmt12(s.start)}</span>
                  <span className="bk-state">{on ? 'Selected' : label[v]}</span>
                  {loc && v === 'open' && <span className="bk-loc">{loc} your time</span>}
                </button>);
            })}
          </div>))}
      </div>
      <p className="bk-hint" aria-live="polite">{picked.length === 0 ? 'Choose your first class time.' : picked.length === 1 ? 'Now choose your second class time, on a different day.' : 'Two classes a week chosen. Tap another time to change.'}</p>
      <p className="bk-sub">Living abroad, and none of these suit your family? <a href={`${WA}?text=${encodeURIComponent('Hari Om Acharya ji, I live in (city). Which class times would suit us?')}`} target="_blank" rel="noopener"><b>Ask the Acharya for another time</b></a></p>

      <div className="bk-two">
        <div className="bk-sum">
          <p className="eb">Step 2</p><h3>When do you want to begin?</h3>
          <div className="seg bk-seg" role="group" aria-label="Start">
            <button type="button" className={startKey === 'now' ? 'on' : ''} onClick={() => setStartKey('now')}>From {prettyDate(soon)}</button>
            <button type="button" className={startKey === 'next' ? 'on' : ''} onClick={() => setStartKey('next')}>From {prettyDate(next)}</button>
          </div>
          {ready ? (<>
            <div className="bk-count">
              <b>{count}</b>
              <span>{count === 1 ? 'class' : 'classes'} in {monthName(startDate)}<br />{dates[0] ? `first class ${prettyDate(dates[0])}` : `from ${prettyDate(startDate)}`} · 2 a week</span>
            </div>
            {rolled && <p className="bk-dates">These days have no class left in {monthName(soon)}, so your classes begin in {monthName(next)}.</p>}
            <p className="bk-dates">{dates.slice(0, 14).map(prettyDate).join(' · ')}</p>
          </>) : <p className="bk-dates">Choose your two class times above, and your class dates will appear here.</p>}
          <p className="bk-dak"><b>Guru Dakshina</b> begins at ₹1,000 a class. The Acharya looks at the learner’s age and level and sends you the amount {!ready ? '' : count === 1 ? 'for this class ' : `for these ${count} classes `}on WhatsApp{form.email ? ' and email' : ''}. You pay only after the times are confirmed.</p>
        </div>

        <div className="bk-form">
          <p className="eb">Step 3</p><h3>About the learner</h3>
          <div className="bk-fields">
            <label>Learner's first name<input value={form.learner} onChange={set('learner')} required maxLength={40} autoComplete="given-name" /></label>
            <label>Age<input value={form.age} onChange={set('age')} required maxLength={20} placeholder="e.g. 9 or Adult" /></label>
            <label>Subject<select value={form.subject} onChange={set('subject')}>{['Sanskrit', 'Bhagavad Gita', 'Veda chanting', 'Advaita Vedanta', 'Stotras'].map(o => <option key={o}>{o}</option>)}</select></label>
            <label>Level<select value={form.level} onChange={set('level')}>{['Complete beginner', 'Knows some letters', 'Reads Devanagari', 'Advanced'].map(o => <option key={o}>{o}</option>)}</select></label>
            <label>Parent or guardian's name <small>{isChild ? '(required under 18)' : '(for children)'}</small><input value={form.parent} onChange={set('parent')} required={isChild} maxLength={80} autoComplete="name" /></label>
            <label>WhatsApp number<input value={form.whatsapp} onChange={set('whatsapp')} required inputMode="tel" maxLength={30} autoComplete="tel" placeholder="+91 …" /></label>
            <label className="bk-wide">Email <small>(optional)</small><input type="email" value={form.email} onChange={set('email')} maxLength={120} autoComplete="email" /></label>
            <label className="bk-wide">Anything the Acharya should know? <small>(optional)</small><textarea value={form.note} onChange={set('note')} maxLength={600} rows={3} /></label>
          </div>
          {note && <p className="bk-err" role="alert">{note}</p>}
          <p className="bk-small">Before you send: the <a href="/privacy" target="_blank" rel="noopener">Privacy Notice</a> explains what these details are used for, how long they are kept and how to have them deleted.</p>
          {isChild && <label className="bk-agree"><input type="checkbox" checked={parentOk} onChange={e => setParentOk(e.target.checked)} /> <span>I am this learner’s parent or legal guardian. I agree to the details above being used to arrange and teach the classes, as described in the <a href="/privacy" target="_blank" rel="noopener">Privacy Notice</a>. I can withdraw this consent at any time.</span></label>}
          <label className="bk-agree"><input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} /> <span>I have read the <a href="#terms">class terms</a>: Guru Dakshina, refunds, missed classes and stopping.</span></label>
          {state === 'failed' && <p className="bk-err" role="alert">One of these times was just taken, or the request did not go through. Please choose again, or <a href={WA} target="_blank" rel="noopener">message the Acharya</a>.</p>}
          <button className="btn btn-k bk-submit" disabled={state === 'sending'}>{state === 'sending' ? 'Reserving…' : picked.length === PER_WEEK ? 'Reserve my 2 class times' : `Choose ${PER_WEEK - picked.length} more ${PER_WEEK - picked.length === 1 ? 'time' : 'times'}`}</button>
          <p className="bk-small">Your details go only to the Acharya. Nothing is charged now.</p>
        </div>
      </div>
    </form>
  );
};
