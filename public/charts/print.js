// Draws a chart on paper-sized canvases, and packs the pages into a PDF
import { PAIRS } from './tree.js'
const COL = { m: ['#1D4F91', '#DCE7F5'], f: ['#B8246B', '#F9DDE9'], n: ['#6B4E00', '#FBDD6B'] }, INK = '#161411', STONE = '#6E665B', DEV = 'Tiro', UI = 'Inter'
export const PAPER = { A4: [210, 297, 9.2], A3: [297, 420, 7.6] }          // width, height in mm, dots per mm
const load = u => new Promise((y, n) => { const i = new Image(); i.onload = () => y(i); i.onerror = n; i.src = u })
let icon
export async function pages(c, o) {
  const [pw, ph, s] = PAPER[o.size], k = o.size == 'A3' ? 1.414 : 1, img = await load(await o.url(c.id)); icon ??= await load('icon.png')
  await Promise.all([document.fonts.load('40px Tiro', 'फलानि'), document.fonts.load('40px Inter'), document.fonts.load('600 40px Inter')])
  const W = c.tree ? ph : pw, H = c.tree ? pw : ph, mx = 9 * k, words = c.words.map((w, n) => ({ ...w, n })), out = []
  const sheet = (part, of) => {
    const e = document.createElement('canvas'); e.width = Math.round(W * s); e.height = Math.round(H * s); const g = e.getContext('2d'); g.scale(s, s); g.imageSmoothingQuality = 'high'
    g.fillStyle = o.ivory ? '#F5F0E6' : '#fff'; g.fillRect(0, 0, W, H)
    const t = (x, y, str, f, col, al = 'left', fam = DEV, bold = 0) => { g.font = `${fam == UI && bold ? 600 : 400} ${f}px ${fam}`; g.fillStyle = col; g.textAlign = al; g.fillText(str, x, y); if (fam == DEV && bold) { g.lineWidth = f * .022; g.strokeStyle = col; g.strokeText(str, x, y) } return g.measureText(str).width }
    const top = 8 * k; t(mx, top + 11.5 * k, c.sa, 13.5 * k, INK, 'left', DEV, 1); t(mx, top + 20 * k, (c.tree ? 'My family tree. ' + (o.names ? 'Write the names on the lines.' : 'Upper line: the Sanskrit word. Lower line: the name.') : c.en) + (of > 1 ? `, page ${part + 1} of ${of}` : ''), 4 * k, STONE, 'left', UI)
    const z = 10 * k; g.save(); g.beginPath(); g.roundRect(W - mx - z, top + 2 * k, z, z, 2.2 * k); g.clip(); g.drawImage(icon, W - mx - z, top + 2 * k, z, z); g.restore(); t(W - mx - z - 3 * k, top + 8.6 * k, 'संस्कृत संस्कार प्रवेशः', 5 * k, INK, 'right')
    t(mx, H - 5.5 * k, 'Blue is masculine, pink is feminine, yellow is neuter', 2.9 * k, STONE, 'left', UI); t(W - mx, H - 5.5 * k, 'vishweshwarasanskrit.com', 2.9 * k, STONE, 'right', UI)
    return { e, g, t, y0: top + 23.6 * k, y1: H - 10.5 * k }
  }
  const fit = (g, str, f, max) => { g.font = `400 ${f}px ${DEV}`; const w = g.measureText(str).width; return w > max ? f * max / w : f }
  const label = (q, w, sa, x, y, f, max) => { f = fit(q.g, sa, f, max - f * .9); q.g.font = `400 ${f}px ${DEV}`; const b = q.g.measureText(sa).width + f * .9, h = f * 1.55; q.g.fillStyle = COL[w.g][1]; q.g.beginPath(); q.g.roundRect(x - b / 2, y, b, h, f * .32); q.g.fill(); q.t(x, y + f * 1.12, sa, f, COL[w.g][0], 'center', DEV, 1); return h }
  const rule = (g, x, y, w) => { g.save(); g.setLineDash([.5 * k, .8 * k]); g.lineWidth = .3 * k; g.strokeStyle = '#8C8272'; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke(); g.restore() }
  const N = c.cols, cw = 320, ch = 280, art = (g, n, x, y, w, h) => { const r = Math.min(w / cw, h / ch); g.drawImage(img, n % N * cw, (n / N | 0) * ch, cw, ch, x + (w - cw * r) / 2, y + (h - ch * r) / 2, cw * r, ch * r) }

  if (c.tree) {
    const q = sheet(0, 1), g = q.g, u = (W - 2 * mx) / 8, rh = (q.y1 - q.y0) / 3, P = {}, im = Math.min(u * 1.02, (rh - 24 * k) * 8 / 7), ih = im * 7 / 8
    const F = words.filter(w => w.id != (o.girl ? 'putra' : 'putri')).map(w => ({ ...w, i: w.me ? 'me' : w.id })), up = 3 * k
    F.forEach(w => { const x = mx + w.x * u, y = q.y0 - up * .55 + w.y * rh; P[w.i] = { x, t: y, y: y + ih * .8, b: y + rh - 3.2 * k } })
    g.strokeStyle = '#B9924A'; g.lineWidth = 1 * k; g.lineCap = 'round'
    PAIRS.forEach(([a, b, kids]) => { const A = P[a], B = P[b], m = (A.x + B.x) / 2, e = im * .36; g.beginPath(); g.moveTo(A.x + e, A.y); g.lineTo(B.x - e, A.y); g.stroke(); if (!kids.length) return
      const tp = P[kids[0]].t, bus = tp - 1.2 * k, r = 4 * k; for (const j of kids) { const K = P[j], d = Math.sign(K.x - m); g.beginPath(); g.moveTo(m, A.y); if (Math.abs(K.x - m) < .5) g.lineTo(m, tp + 3 * k); else { g.lineTo(m, bus - r); g.quadraticCurveTo(m, bus, m + d * r, bus); g.lineTo(K.x - d * r, bus); g.quadraticCurveTo(K.x, bus, K.x, bus + r); g.lineTo(K.x, tp + 4 * k) } g.stroke() } })
    F.forEach(w => { const { x, t } = P[w.i], big = w.i == 'kutumba', f = big ? 1.1 : 1; art(g, w.n, x - im * f / 2, t + ih - ih * f, im * f, ih * f); let y = t + ih + 1.2 * k
      if (o.names) y += label(q, w, w.me ? 'अहम्' : w.sa, x, y, 5.6 * k, u * .96); else { y += 8 * k; rule(g, x, y, u * .78) }
      q.t(x, y + 3.9 * k, w.me ? 'I, the child' : w.sh, 2.9 * k, STONE, 'center', UI)
      if (!big) { const nm = o.nm?.[w.i]; if (nm) { const f2 = fit(g, nm, 4.6 * k, u * .9); q.t(x, y + 9.6 * k, nm, f2, INK, 'center') } else rule(g, x, y + 10.4 * k, u * .78) } })
    return [q.e]
  }
  const L = words, n = L.length, A3 = o.size == 'A3', per = A3 || n <= 35 ? n : Math.ceil(n / 2), cols = A3 ? (n < 16 ? 3 : n < 36 ? 5 : n < 49 ? 6 : 7) : per <= 15 ? 3 : per <= 20 ? 4 : 5, rows = Math.ceil(per / cols), of = Math.ceil(n / per)
  for (let p = 0; p < of; p++) {
    const q = sheet(p, of), g = q.g, gap = 2.2 * k, w1 = (W - 2 * mx - gap * (cols - 1)) / cols, h1 = (q.y1 - q.y0 - gap * (rows - 1)) / rows, f = Math.min(w1 * .155, h1 * .15, 8.5 * k), fe = Math.max(f * .54, 2.5 * k)
    L.slice(p * per, (p + 1) * per).forEach((w, i) => {
      const x = mx + i % cols * (w1 + gap), y = q.y0 + (i / cols | 0) * (h1 + gap), foot = f * 1.55 + fe * 1.7 + 1.2 * k; g.beginPath(); g.roundRect(x, y, w1, h1, 3 * k); g.fillStyle = o.ivory ? '#FDFAF3' : '#fff'; g.fill(); if (!o.ivory) { g.lineWidth = .25 * k; g.strokeStyle = '#DDD3C2'; g.stroke() }
      art(g, w.n, x + 1.5 * k, y + 1.5 * k, w1 - 3 * k, h1 - foot - 3 * k); const by = y + h1 - foot
      if (o.names) label(q, w, w.sa, x + w1 / 2, by, f, w1 - 2 * k); else rule(g, x + w1 / 2, by + f * 1.3, w1 * .82)
      let z = fe; g.font = `400 ${z}px ${UI}`; const m = g.measureText(w.en).width; if (m > w1 - 2.4 * k) z *= (w1 - 2.4 * k) / m; q.t(x + w1 / 2, y + h1 - 2.1 * k, w.en, z, STONE, 'center', UI)
    })
    out.push(q.e)
  }
  return out
}
export const jpeg = e => new Promise(r => e.toBlob(r, 'image/jpeg', .9))
export async function pdf(list, size) {                                     // list: [{blob, w, h}] with w, h in dots
  const enc = new TextEncoder(), parts = [], at = []; let len = 0
  const put = x => { const b = typeof x == 'string' ? enc.encode(x) : x; parts.push(b); len += b.length }, obj = (n, x) => { at[n] = len; put(`${n} 0 obj\n${x}`) }
  put('%PDF-1.4\n%\u00e2\u00e3\n'); const kids = list.map((_, i) => `${3 + i * 3} 0 R`).join(' ')
  obj(1, '<</Type/Catalog/Pages 2 0 R>>\nendobj\n'); obj(2, `<</Type/Pages/Kids[${kids}]/Count ${list.length}>>\nendobj\n`)
  for (const [i, p] of list.entries()) { const n = 3 + i * 3, [a, b] = PAPER[size], mm = 72 / 25.4, [w, h] = (p.w > p.h ? [b, a] : [a, b]).map(v => (v * mm).toFixed(2)), data = new Uint8Array(await p.blob.arrayBuffer()), cs = `q ${w} 0 0 ${h} 0 0 cm /I Do Q`
    obj(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Contents ${n + 1} 0 R/Resources<</XObject<</I ${n + 2} 0 R>>>>>>\nendobj\n`); obj(n + 1, `<</Length ${cs.length}>>\nstream\n${cs}\nendstream\nendobj\n`)
    obj(n + 2, `<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${data.length}>>\nstream\n`); put(data); put('\nendstream\nendobj\n') }
  const x = len, n = 3 + list.length * 3; put(`xref\n0 ${n}\n0000000000 65535 f \n` + Array.from({ length: n - 1 }, (_, i) => String(at[i + 1]).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`)
  return new Blob(parts, { type: 'application/pdf' })
}
