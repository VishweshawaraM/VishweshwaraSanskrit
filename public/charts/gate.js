// Website edition. Without a code: a free sample. With a buyer's code: the charts are decrypted in the browser and stay open on that device.
const PAY = 'https://rzp.io/rzp/SanskritPictureCharts'
const HELP = 'https://wa.me/919482698612?text=Hari%20Om%2C%20I%20paid%20for%20the%20Sanskrit%20Picture%20Charts%20and%20need%20my%20access%20link.'
export const site = true
const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e }
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), S = crypto.subtle, KEEP = 'vs-picture-charts'
const get = async u => { const r = await fetch(u); if (!r.ok) throw new Error('net'); return r.arrayBuffer() }
const open = (key, buf) => S.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12))
const aes = raw => S.importKey('raw', raw, 'AES-GCM', false, ['decrypt'])
async function unlock(code) {                                               // the code opens the key, the key opens the files
  const c = code.toUpperCase().replace(/[^A-Z0-9]/g, ''), base = await S.importKey('raw', new TextEncoder().encode(c), 'PBKDF2', false, ['deriveBits'])
  const d = new Uint8Array(await S.deriveBits({ name: 'PBKDF2', hash: 'SHA-512', salt: new TextEncoder().encode(KEEP), iterations: 150000 }, base, 512))
  const id = [...d.slice(32, 40)].map(x => x.toString(16).padStart(2, '0')).join(''), box = JSON.parse(new TextDecoder().decode(await get('keys.json')))[id]
  return box ? new Uint8Array(await open(await aes(d.slice(0, 32)), b64(box).buffer)) : null
}
const store = { get() { try { return localStorage.getItem(KEEP) } catch { return null } }, set(v) { try { localStorage.setItem(KEEP, v) } catch { } }, del() { try { localStorage.removeItem(KEEP) } catch { } } }
export async function start() {
  const code = (location.href.match(/[?#&]k=([A-Za-z0-9-]{8,24})/) || [])[1]; let raw = null, bad = false
  if (code) { raw = await unlock(code); bad = !raw; history.replaceState(null, '', location.pathname) }
  if (!raw && store.get()) raw = b64(store.get())
  if (raw) try {
    const key = await aes(raw), C = JSON.parse(new TextDecoder().decode(await open(key, await get('f/charts.bin')))), had = {}; store.set(btoa(String.fromCharCode(...raw)))
    if (code && !bad) setTimeout(() => welcome(code), 700)
    return { C, full: true, url: id => had[id] ??= get(`f/${id}.bin`).then(b => open(key, b)).then(b => URL.createObjectURL(new Blob([b], { type: 'image/webp' }))) }
  } catch (e) { if (e.message == 'net') throw e; store.del(); bad = !!code }
  const C = JSON.parse(new TextDecoder().decode(await get('sample.json'))); strip(); if (bad) setTimeout(() => buy(null, 'This code was not recognised. Please check it, or message us on WhatsApp.'), 500)
  return { C, full: false, url: async () => 'sample.webp' }
}
const css = document.head.appendChild(E('style', '', `.vsd{width:min(560px,92vw);height:fit-content;max-height:92dvh;margin:auto;border-radius:28px;padding:30px;overflow:auto;box-shadow:0 40px 90px -30px rgba(40,20,0,.5)}.vsd h2{margin:0 0 8px;font:800 30px/1.12 "Inter Tight",Inter,sans-serif;letter-spacing:-.02em}.vsd p{margin:0 0 14px;color:var(--stone);font-size:17px}.vsd ul{margin:0 0 20px;padding-left:20px;font-size:16px}.vsd li{margin:5px 0}
.vsd .b{display:grid;place-items:center;min-height:54px;padding:6px 20px;border-radius:27px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:17px;text-decoration:none;color:inherit;width:100%;text-align:center;margin-top:8px}.vsd .k{background:var(--kesari);border-color:var(--kesari);color:#fff}
.vsd .cd{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:18px;padding-top:18px;border-top:1px solid var(--line)}.vsd label{grid-column:1/-1;font-weight:600;font-size:15px}.vsd input{height:48px;border-radius:14px;border:1.5px solid #B9A98F;background:#fff;padding:0 14px;font-size:17px;letter-spacing:.04em;text-transform:uppercase;width:100%}.vsd .cd .b{margin:0;min-height:48px;width:auto}.vsd .er{color:#8A2A12;font-weight:600}
.smp{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 18px;padding:10px 16px;background:var(--ink);color:var(--ivory);font-size:15.5px;text-align:center}.smp a,.smp button{height:38px;display:inline-grid;place-items:center;padding:0 18px;border-radius:19px;border:0;background:var(--kesari);color:#fff;font-weight:600;text-decoration:none}`))
function strip() { const s = E('div', 'smp'), b = E('button', '', 'Get all 11 charts, ₹299'); b.onclick = () => buy(); s.append(E('span', '', 'Free sample: 8 of more than 400 words'), b); document.body.prepend(s) }
function box() { const d = E('dialog', 'vsd'); d.onclick = e => { if (e.target == d) d.close() }; d.onclose = () => d.remove(); document.body.append(d); return d }
export function buy(c, err) {
  const d = box(), ul = E('ul'), a = E('a', 'b k', 'Get all the charts, ₹299'), f = E('div', 'cd'), l = E('label', '', 'Already paid? Enter your code'), i = E('input'), go = E('button', 'b', 'Open'), er = E('p', err ? 'er' : '', err || 'Pay once. No subscription.'), h = E('a', 'b', 'Help on WhatsApp'), x = E('button', 'b', 'Back to the sample')
  for (const t of ['The family tree and ten charts, more than 400 pictures', 'A sentence game for every word', 'Print on A4 or A3, or save as PDF']) ul.append(E('li', '', t))
  a.href = PAY; h.href = HELP; for (const z of [a, h]) { z.target = '_blank'; z.rel = 'noopener' } i.id = 'vsc'; l.htmlFor = 'vsc'; i.autocomplete = 'off'; i.placeholder = 'XXXXX-XXXXX'
  go.onclick = async () => { if (i.value.trim().length < 8) { i.focus(); return } go.disabled = true; go.textContent = 'Opening…'; const r = await unlock(i.value).catch(() => 0); if (r) { store.set(btoa(String.fromCharCode(...r))); location.reload() } else { er.className = 'er'; er.textContent = r === 0 ? 'Please check the internet and try again.' : 'This code was not recognised. Please check it, or message us on WhatsApp.'; go.disabled = false; go.textContent = 'Open' } }
  i.onkeydown = e => { if (e.key == 'Enter') go.onclick() }; f.append(l, i, go)
  d.append(E('h2', '', c?.en ? "This chart is in the full set" : "Get all the charts"), er, ul, a, f, h, x); x.onclick = () => d.close(); d.showModal()
}
function welcome(code) {
  const link = location.origin + location.pathname + '#k=' + code, d = box(), cp = E('button', 'b', 'Copy my link'), ok = E('button', 'b k', 'Start')
  cp.onclick = () => navigator.clipboard.writeText(link).then(() => cp.textContent = 'Copied', () => cp.textContent = link); ok.onclick = () => d.close()
  d.append(E('h2', '', 'Hari Om. Your charts are open.'), E('p', '', 'This device will remember them. To open them on another phone, tablet or laptop, keep your link and open it there.'), E('p', '', 'Your code: ' + code.toUpperCase()), cp, ok); d.showModal(); ok.focus()
}
export async function savePdf(name, blob) { const a = E('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000) }
