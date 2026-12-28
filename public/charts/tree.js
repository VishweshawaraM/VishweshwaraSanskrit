// Lines of the family tree. host holds .nd boxes with data-id; each has a .pic (or img)
export const PAIRS = [['pitamaha', 'pitamahi', ['pitrshvasa', 'pitrvya', 'pita']], ['matamaha', 'matamahi', ['mata', 'matrshvasa', 'matula']], ['pita', 'mata', ['agraja', 'agrajaa', 'me', 'anuja', 'anujaa']], ['matula', 'matulani', []]]
export function lines(host, svg, r = 14) {
  const H = host.getBoundingClientRect(), box = i => { const n = host.querySelector(`[data-id=${i}]`), b = n.getBoundingClientRect(), p = (n.querySelector('.pic,img')).getBoundingClientRect(); return { x: b.left + b.width / 2 - H.left, t: b.top - H.top, b: b.bottom - H.top, l: p.left - H.left + p.width * .14, r: p.right - H.left - p.width * .14, y: p.top - H.top + p.height * .8 } }
  svg.setAttribute('viewBox', `0 0 ${H.width} ${H.height}`)
  let out = ''
  PAIRS.forEach(([a, b, kids], gen) => {
    const A = box(a), B = box(b), y = (A.y + B.y) / 2, m = (A.x + B.x) / 2
    out += `<path class="g${gen > 1 ? 2 : 1}" pathLength="1" d="M${A.r} ${y}H${B.l}"/>`
    if (!kids.length) return
    const K = kids.map(box), top = Math.min(...K.map(k => k.t)), bus = top - (top - Math.max(A.b, B.b)) / 2
    for (const k of K) { const s = Math.sign(k.x - m), q = Math.min(r, Math.abs(k.x - m) / 2); out += `<path class="g${gen > 1 ? 3 : 1}" pathLength="1" d="M${m} ${y}V${bus - q}` + (Math.abs(k.x - m) < 1 ? '' : `Q${m} ${bus} ${m + s * q} ${bus}H${k.x - s * q}Q${k.x} ${bus} ${k.x} ${bus + q}`) + `V${k.t + 2}"/>` }
  })
  svg.innerHTML = out
}
