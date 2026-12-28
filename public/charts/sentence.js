// Sentence checker for the word slides. A tile is {t: text, k: kind, g: gender, p: person, c: cases of the word}
const X = s => /^[क-ह]/.test(s)
export const join = a => a.map((x, i) => i < a.length - 1 && x.t.endsWith('म्') && X(a[i + 1].t) ? x.t.slice(0, -2) + 'ं' : x.t).join(' ')
const PRON = { m: ['एषः', 'सः'], f: ['एषा', 'सा'], n: ['एतत्', 'तत्'] }, COL = { m: 'blue', f: 'pink', n: 'yellow' }
const MANY = { m: ['एते', 'ते'], f: ['एताः', 'ताः'], n: ['एतानि', 'तानि'] }      // the same words for many (बहुवचनम्)
const pr = (t, g) => ({ t, k: 'pron', g }), near = t => /^ए/.test(t)

export function tilesFor(w) {
  const T = []
  if (w.kin) {                                                       // family: this is my father, my father laughs, I bow to my father
    T.push({ t: 'अहम्', k: 'aham' }, { t: 'मम', k: 'mama' }, pr('एषः', 'm'), pr('एषा', 'f'), pr('सः', 'm'), pr('सा', 'f'))
    if (w.g == 'n') T.push(pr('एतत्', 'n'), pr('तत्', 'n'), { t: w.sa, k: 'word', g: 'n', c: ['nom', 'acc'] })
    else T.push({ t: w.sa, k: 'word', g: w.g, c: ['nom'] }, { t: w.acc, k: 'word', g: w.g, c: ['acc'] }, { t: w.v[0][1], k: 'verb', p: 3, v: 0 })
    const v = w.v.at(-1); T.push({ t: v[1], k: 'verb', p: 3, v: w.v.length - 1 }, { t: v[2], k: 'verb', p: 1, v: w.v.length - 1 }, { t: 'अस्ति', k: 'be', p: 3 })
    return T
  }
  if (w.who) {
    T.push({ t: 'अहम्', k: 'aham' }, pr('सः', 'm'), pr('सा', 'f'), pr('एषः', 'm'), pr('एषा', 'f'), { t: 'भवान्', k: 'bhavat', g: 'm' }, { t: 'भवती', k: 'bhavat', g: 'f' }, { t: w.sa, k: 'word', g: w.g, c: ['nom'] })
    const v = w.v[0]; T.push({ t: v[1], k: 'verb', p: 3, v: 0 }, { t: v[2], k: 'verb', p: 1, v: 0 }, { t: 'अस्ति', k: 'be', p: 3 }, { t: 'अस्मि', k: 'be', p: 1 })
    return T
  }
  if (w.pl) {                                                        // many things: these are chickpeas, I cook the chickpeas
    T.push({ t: 'अहम्', k: 'aham' }, pr('सः', 'm'), pr('सा', 'f'), ...['m', 'f', 'n'].map(g => ({ t: MANY[g][0], k: 'many', g })))
    if (w.sa == w.acc) T.push({ t: w.sa, k: 'word', g: w.g, c: ['nom', 'acc'] }, { t: MANY[w.g][1], k: 'many', g: w.g })
    else T.push({ t: w.sa, k: 'word', g: w.g, c: ['nom'] }, { t: w.acc, k: 'word', g: w.g, c: ['acc'] })
    w.v.forEach((v, i) => T.push({ t: v[1], k: 'verb', p: 3, v: i }, { t: v[2], k: 'verb', p: 1, v: i }))
    return T
  }
  T.push({ t: 'अहम्', k: 'aham' }, pr('सः', 'm'), pr('सा', 'f'), pr('एषः', 'm'), pr('एषा', 'f'))
  if (!w.ins || w.g == 'n') T.push(pr('एतत्', 'n'))
  if (w.sa == w.acc) { T.push({ t: w.sa, k: 'word', g: w.g, c: ['nom', 'acc'] }); if (!w.ins) T.push(pr('तत्', 'n')) }
  else T.push({ t: w.sa, k: 'word', g: w.g, c: ['nom'] }, { t: w.acc, k: 'word', g: w.g, c: ['acc'] })
  if (w.ins) T.push({ t: w.ins, k: 'word', g: w.g, c: ['ins'] })
  w.v.forEach((v, i) => T.push({ t: v[1], k: 'verb', p: 3, v: i }, { t: v[2], k: 'verb', p: 1, v: i }))
  return T
}

const ok = en => ({ ok: true, en }), no = why => ({ why }), more = why => ({ more: true, why })
const cap = s => s[0].toUpperCase() + s.slice(1)

function kin(w, S) {
  const by = k => S.filter(x => x.k == k), W = by('word'), P = by('pron'), v = [...by('verb'), ...by('be')], me = by('aham').length, mm = by('mama').length, x = W[0], b = v[0]
  if (S.length < 2) return more('Choose one more word.')
  if (v.length > 1) return no('One sentence needs only one verb.')
  if (W.length > 1) return no(`Use only one of ${W.map(q => q.t).join(', ')}.`)
  const neu = P.filter(q => q.g == 'n'), sub = P.filter(q => q.g != 'n'), obj = w.v.at(-1), an = /^[aeiou]/.test(w.nm) ? 'an ' : 'a '
  if (neu.length > 1 || sub.length > 1 || (sub.length && neu.length && !(b && b.k == 'verb'))) return no(`Use only one of ${P.map(q => q.t).join(', ')}.`)
  if (me && sub.length) return no(`Choose one doer: अहम् or ${sub[0].t}.`)
  const low = w.nm.toLowerCase(), it = mm ? 'my ' + low : /^[A-Z]/.test(w.nm) ? w.nm : 'the ' + w.nm, he = sub[0] ? (sub[0].g == 'f' ? 'She' : 'He') : null, d = [...neu, ...sub][0]
  const agree = q => q.g == w.g ? null : no(`${w.sa} is ${COL[w.g]}, so say ${PRON[w.g].join(' or ')}.`), has = c => x && x.c.includes(c), sib = /brother|sister/.test(w.nm)
  if (!b) {
    if (!x) return more(`Add ${w.sa} to your sentence.`)
    if (!has('nom')) return more('Now add a verb.')
    if (me) return w.g == 'n' ? more('Now add a verb.') : sib && !mm ? ok(`I am the ${w.nm}.`) : { joke: true, why: `That says "I am ${it}"!` }
    if (!d) return more(`That says "${it}". Add ${PRON[w.g][0]} or a verb.`)
    return agree(d) || ok((near(d.t) ? 'This is ' : w.g == 'n' ? 'That is ' : w.g == 'f' ? 'She is ' : 'He is ') + it + '.')
  }
  if (b.k == 'be') {
    if (me) return no('अस्ति does not go with अहम्.')
    if (x && !has('nom')) return no(`With अस्ति say ${w.sa}.`)
    if (!x) return d && !mm ? ok((he || (near(d.t) ? 'This' : 'That')) + ' is here.') : more(`Add ${w.sa} to your sentence.`)
    if (d) return agree(d) || ok((near(d.t) ? 'This is ' : w.g == 'n' ? 'That is ' : w.g == 'f' ? 'She is ' : 'He is ') + it + '.')
    return ok(mm ? `I have ${an}${low}.` : cap(it) + ' is here.')
  }
  const V = w.v[b.v], o = V[0] == 'o', bare = s => s.replace(/ to$/, '')
  if (me && b.p == 3) return no(o ? `With अहम् say ${V[2]}.` : `${V[1]} does not go with अहम्. Say ${obj[2]}.`)
  if (sub.length && b.p == 1) return no(`${V[2]} goes with अहम्. Here say ${V[1]}.`)
  if (!x) return mm ? more(`Add ${w.sa} to your sentence.`) : neu.length ? (o && (me || he || b.p == 1) ? ok(`${b.p == 1 ? 'I' : he} ${b.p == 1 ? V[4] : V[3]} ${near(neu[0].t) ? 'this' : 'that'}.`) : more(`Add ${w.sa} to your sentence.`)) : ok(`${b.p == 1 ? 'I' : he} ${bare(b.p == 1 ? V[4] : V[3])}.`)
  if (o && has('acc') && (w.g != 'n' || b.p == 1 || he)) return neu.length && w.g != 'n' ? agree(neu[0]) : ok(`${b.p == 1 ? 'I' : he || 'Someone'} ${b.p == 1 ? V[4] : V[3]} ${neu.length ? (near(neu[0].t) ? 'this ' : 'that ') + (mm ? low + ' of mine' : low) : it}.`)
  if (!has('nom')) return no(`With ${V[1]} say ${w.sa}.`)
  if (b.p == 1) return no(`With ${V[2]}, ${w.sa} becomes ${w.acc}.`)
  if (sub.length || neu.length) { const a = agree(d); if (a) return a; return ok(`${near(d.t) ? 'This' : 'That'} ${low}${mm ? ' of mine' : ''} ${bare(V[3])}.`) }
  return ok(`${cap(it)} ${bare(V[3])}.`)
}

function many(w, S) {
  const by = k => S.filter(x => x.k == k), W = by('word'), M = by('many'), who = [...by('aham'), ...by('pron')], v = by('verb'), x = W[0], b = v[0], me = by('aham').length
  if (S.length < 2) return more('Choose one more word.')
  if (v.length > 1) return no('One sentence needs only one verb.')
  if (W.length > 1) return no(`Use only one of ${W.map(q => q.t).join(', ')}.`)
  if (who.length > 1) return no(`Choose one doer: ${who.map(q => q.t).join(' or ')}.`)
  if (M.length > 1) return no(`Use only one of ${M.map(q => q.t).join(', ')}.`)
  const m = M[0], fit = m && m.g != w.g ? no(`${w.sa} is ${COL[w.g]}, so say ${MANY[w.g].join(' or ')}.`) : null, nom = x && x.c.includes('nom'), acc = x && x.c.includes('acc')
  const th = m ? (near(m.t) ? 'these ' : 'those ') : 'the ', he = me ? 'I' : who[0] ? (who[0].g == 'f' ? 'She' : 'He') : null
  if (!b) {
    if (!x) return more('Add another word.')
    if (m && !who.length) return nom ? fit || ok(cap(th) + 'are ' + w.nm + '.') : no(`${x.t} needs a verb. Here say ${w.sa}.`)
    if (me || m || !nom) return more('Now add a verb.')
    return no(`${w.sa} means many. ${who[0].t} is for one. Say ${MANY[w.g].join(' or ')}.`)
  }
  const V = w.v[b.v]
  if (me && b.p == 3) return no(`With अहम् say ${V[2]}.`)
  if (who.length && !me && b.p == 1) return no(`${b.t} goes with अहम्. Here say ${V[1]}.`)
  const I = b.p == 1 ? 'I' : he, act = b.p == 1 ? V[4] : V[3]
  if (!I) return more('Who does it? Add अहम्, सः or सा.')
  if (!x) return m ? (m.g == 'n' || m.g == 'f' && w.g == 'f' ? (m.g == w.g ? ok(`${I} ${act} ${th.trim()}.`) : fit) : no(`${m.t} does not fit here.`)) : ok(`${I} ${act.replace(/ (to|about|on)$/, '')}.`)
  if (!acc) return no(`With ${b.t}, ${w.sa} becomes ${w.acc}.`)
  if (m && (fit || w.g == 'm')) return w.g == 'm' ? no(`${m.t} does not fit here.`) : fit
  return ok(`${I} ${act} ${th}${w.nm}.`)
}

export function check(w, S) {
  if (w.kin) return kin(w, S)
  if (w.pl) return many(w, S)
  const by = k => S.filter(x => x.k == k), vb = [...by('verb'), ...by('be')], W = by('word'), P = by('pron'), A = by('aham'), B = by('bhavat')
  const nm = w.a + w.nm, the = 'the ' + w.nm, is = 'This is ', was = 'That is ', thing = q => (near(q.t) ? 'this ' : 'that ') + (/pair/.test(w.a) ? 'pair of ' : '') + w.nm
  if (S.length < 2) return more('Choose one more word.')
  if (vb.length > 1) return no('One sentence needs only one verb.')
  if (W.length > 1) return no(`Use only one of ${W.map(x => x.t).join(', ')}.`)
  const v = vb[0], x = W[0], subj = [...A, ...B, ...P.filter(q => q.g != 'n')], neu = P.filter(q => q.g == 'n')
  const has = c => x && x.c.includes(c)
  if (A.length + B.length > 1 || (A.length + B.length && subj.length > 1)) return no(`Choose one doer: ${subj.map(q => q.t).join(' or ')}.`)
  if (P.length > 1 && (w.who || !v || P.every(q => q.g != 'n') || neu.length > 1)) return no(`Use only one of ${P.map(q => q.t).join(', ')}.`)
  const agree = q => q.g == w.g ? null : no(`${w.sa} is ${COL[w.g]}, so say ${PRON[w.g].join(' or ')}.`)

  // 1. no verb: this is a ...
  if (!v) {
    if (!x) return more('Add another word.')
    if (!has('nom')) return S.length == 2 && !A.length ? no(`${x.t} needs a verb. Here say ${w.sa}.`) : more('Now add a verb.')
    if (A.length) return w.who ? ok('I am ' + nm + '.') : { joke: true, why: `That says "I am ${nm}"!` }
    if (B.length) return w.who ? (B[0].g == w.g ? ok('You are ' + nm + '.') : no(`${w.sa} is ${COL[w.g]}, so say ${w.g == 'm' ? 'भवान्' : 'भवती'}.`)) : { joke: true, why: `That says "You are ${nm}"!` }
    if (P.length > 1) return more('Now add a verb.')
    return agree(P[0]) || ok((w.who ? (near(P[0].t) ? 'This is ' : w.g == 'f' ? 'She is ' : 'He is ') : near(P[0].t) ? is : was) + nm + '.')
  }
  // 2. person of the verb
  const pair = v.k == 'be' ? { 1: 'अस्मि', 3: 'अस्ति' } : { 1: w.v[v.v][2], 3: w.v[v.v][1] }, first = A.length > 0
  if (first && v.p == 3) return no(`With अहम् say ${pair[1]}.`)
  if ((B.length || subj.some(q => q.k == 'pron')) && v.p == 1) return no(`${v.t} goes with अहम्. Here say ${pair[3]}.`)
  const s = subj[0], me = v.p == 1, who = me ? 'I' : B.length ? 'You' : s ? (s.g == 'f' ? 'She' : 'He') : null
  const says = i => me || who == 'You' ? w.v[i][4] : w.v[i][3]

  // 3. people
  if (w.who) {
    if (x && s && !first && s.g != w.g) return no(s.k == 'bhavat' ? `${w.sa} is ${COL[w.g]}, so say ${w.g == 'm' ? 'भवान्' : 'भवती'}.` : `${w.sa} is ${COL[w.g]}, so say ${PRON[w.g].join(' or ')}.`)
    if (v.k == 'be') return ok(!x ? (me ? 'I am.' : who == 'You' ? 'You are.' : who + ' is here.') : (me ? 'I am ' : who == 'You' ? 'You are ' : (who || (w.g == 'f' ? 'She' : 'He')) + ' is ') + nm + '.')
    if (x && me && !first) return no(`${v.t} goes with अहम्. Here say ${pair[3]}.`)
    if (!x) return ok(who + ' ' + says(0) + '.')
    return ok((first ? `I, ${the}, ` : who == 'You' ? `You, ${the}, ` : s ? (near(s.t) ? 'This ' : 'That ') + w.nm + ' ' : cap(the) + ' ') + says(0) + '.')
  }
  // 4. things
  const V = w.v[v.v], tool = V[0] == 'i', gam = /^गच्छ/.test(v.t)
  if (!x) {
    if (neu.length) return tool ? no(`${neu[0].t} does not fit here. Try ${w.ins}.`) : who ? ok(`${who} ${says(v.v)} ${near(neu[0].t) ? 'this' : 'that'}.`) : more('Who does it? Add अहम्, सः or सा.')
    return ok(who + ' ' + says(v.v).replace(/ (to|about|on)$/, m => m == ' on' ? ' it on' : m == ' to' ? '' : '').replace(/^gets it on|^get it on/, m => m.replace(' it', '')).replace(/^turns it on|^turn it on/, m => m) + '.')
  }
  if (w.go && gam && has('nom') && v.p == 3 && !(s && s.g != w.g) && !(w.g == 'n' && s)) {                       // the chariot goes
    if (neu.length && w.g != 'n') return agree(neu[0])
    const d = s || neu[0]; return ok((d ? (near(d.t) ? 'This ' : 'That ') : 'The ') + w.nm + ' goes.')
  }
  if (tool) {
    if (!has('ins')) return gam && has('acc') ? (neu.length && w.g != 'n' ? agree(neu[0]) : ok(`${who || 'Someone'} ${me ? 'go' : 'goes'} to ${neu.length ? (near(neu[0].t) ? 'this ' : 'that ') + w.nm : the}.`)) : no(`With ${v.t} say ${w.ins}: ${gam ? 'by' : 'with'} ${the}.`)
    if (neu.length) return no(`${neu[0].t} does not fit here.`)
    const act = says(v.v), e = gam ? `${me ? 'go' : 'goes'} by ${w.nm}` : `${act} ${/^drink/.test(act) ? 'from' : 'with'} ${the}`
    return ok(`${who || 'Someone'} ${e}.`)
  }
  if (has('ins')) return no(`${x.t} means "with ${the}". With ${v.t} say ${w.acc}.`)
  if (!has('acc')) return no(`With ${v.t}, ${w.sa} becomes ${w.acc}.`)
  if (neu.length && w.g != 'n') return no(`${w.sa} is ${COL[w.g]}. ${neu[0].t} is yellow, so it does not fit.`)
  return ok(`${who || 'Someone'} ${says(v.v)} ${neu.length ? thing(neu[0]) : the}.`)
}

// the sentences to look for on a slide, in the usual order: doer, thing, verb
export function targets(w, T) {
  const out = [], rank = { aham: 0, bhavat: 0, pron: 0, many: 0, word: 1, verb: 2, be: 2 }
  if (w.kin) {
    const t = x => T.filter(q => q.k == x), [mama] = t('mama'), who = [...t('aham'), ...t('pron')], vs = [...t('verb'), ...t('be')], o2 = [[], [mama]]
    for (const n of t('word')) for (const m of o2) { for (const v of vs) out.push([...m, n, v]); for (const d of who) { out.push([d, ...m, n]); for (const v of vs) out.push([d, ...m, n, v]) } }
    for (const d of who) for (const v of t('verb')) out.push([d, v])
    return out.filter(a => { const r = check(w, a); return r.ok && !/^Someone/.test(r.en) && !/ of mine/.test(r.en) })
  }
  const D = T.filter(x => rank[x.k] == 0), N = T.filter(x => x.k == 'word'), Vb = T.filter(x => rank[x.k] == 2)
  for (const d of D) { for (const n of N) { out.push([d, n]); for (const v of Vb) out.push([d, n, v]) } if (w.who) for (const v of Vb) if (v.k == 'verb') out.push([d, v]) }
  if (w.who) for (const v of Vb) if (v.k == 'verb') out.push([N[0], v])
  return out.filter(a => { const r = check(w, a); return r.ok && !/^Someone/.test(r.en) && !(a.length == 3 && a[0].g == 'n' && !w.go) })
}
