// All coordinates are [x,z] in the solver's original game units. Only the ball
// location and base anchors enter the field partition, never a defensive role.
const seeds = [
  [0, 5, '本垒后护球'],
  [0, -5, '本垒前'],
  [16, -13, '一垒后护球'],
  [-16, -13, '三垒后护球'],
  [0, -35, '二垒后护球'],
  [7, -8, '一垒线内'],
  [-7, -8, '三垒线内'],
  [0, -13, '投手丘'],
  [9, -20, '一二垒间'],
  [-9, -20, '游击区'],
  [0, -21, '内野中路'],
  [-19, -25, '左外野中继'],
  [19, -25, '右外野中继'],
  [0, -30, '二垒中继'],
  [9, -31, '右中间接应'],
  [-9, -31, '左中间接应'],
  [-25, -41, '左外野'],
  [0, -46, '中外野'],
  [25, -41, '右外野'],
]
const circle = (x, z, r, n) =>
  Array.from({ length: n }, (_, i) => [
    x + r * Math.cos((2 * Math.PI * i) / n),
    z + r * Math.sin((2 * Math.PI * i) / n),
  ])
// Convex polygon clipping against ax + bz <= c
function clip(poly, a, b, c) {
  const out = []
  let p = poly.at(-1)
  for (const q of poly) {
    const d = a * p[0] + b * p[1] - c,
      e = a * q[0] + b * q[1] - c
    if (d <= 0 !== e <= 0) out.push(p.map((v, i) => v + ((q[i] - v) * d) / (d - e)))
    if (e <= 0) out.push(q)
    p = q
  }
  return out
}
function bisect(poly, [x, z], [u, v]) {
  return clip(poly, u - x, v - z, (u * u + v * v - x * x - z * z) / 2)
}
function contains(poly, [x, z]) {
  for (let i = 0; i < poly.length; i++) {
    const [a, b] = poly[i],
      [c, d] = poly[(i + 1) % poly.length]
    if ((c - a) * (z - b) - (d - b) * (x - a) < -1e-8) return false
  }
  return poly.length > 0
}
const park = clip(
  clip(clip(clip(clip(circle(0, 0, 59, 96), 1, 1, 9), -1, 1, 9), 0, 1, 8), 1, 0.72, 11.7),
  -1,
  0.72,
  11.7,
)
const fixed = seeds.map((seed) => ({
  name: seed[2],
  poly: seeds.reduce((p, next) => bisect(p, seed, next), park),
}))
// Disjoint ownership is determined front to back, including shared edges.
export function makeGrid(anchors, q) {
  const bases = [anchors.HOME, anchors['1B'], anchors['2B'], anchors['3B']]
  const bags = bases.map(([x, z], i) => {
    let poly = circle(x, z, [3.25, 2.62, 3.25, 2.62][i], 8)
    if (i === 2) poly = clip(poly, 0, -1, 29.1)
    return { name: ['本垒板', '一垒补垒', '二垒补垒', '三垒补垒'][i], poly }
  })
  const cells = [...bags, ...fixed]
  if (q.ball_type !== '双盗') {
    const h = q.ball_landing_pos,
      [x, z] = h,
      r = Math.hypot(x, z)
    let poly = circle(x, z, 3.58, 10)
    // Preserve the strip behind a hit for the player backing up the catch.
    poly = clip(poly, x, z, r * (r + (r > 48 ? 1.07 : 2.55)))
    for (const base of bases) poly = bisect(poly, h, base)
    cells.unshift({ name: '追击击球落点', poly })
  }
  const locate = (p) => cells.findIndex((c) => contains(c.poly, p))
  function accepts(p, role) {
    const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
    const d = distance(p, role.target_pos)
    // A nearby cell never overrides ownership of a bag or a catcher's safety margin.
    if (!role.bag && role.duty !== 'FIELD' && bases.some((b) => distance(p, b) < 1.45)) return false
    if (role.backup_at) {
      const [x, y] = role.backup_at,
        [u, v] = role.backup_from
      const length = Math.hypot(x - u, y - v)
      const depth = ((p[0] - x) * (x - u) + (p[1] - y) * (y - v)) / length
      const cross = ((p[0] - x) * (y - v) - (p[1] - y) * (x - u)) / length
      if (depth < 1.9 || Math.abs(cross) > 4.2 || d > 3.25) return false
    }
    if (d <= role.radius) return true
    if (role.duty === 'SUPPORT' || role.duty === 'CUTOFF' || role.bag) return false
    const index = locate(p)
    return index >= 0 && index === locate(role.target_pos)
  }
  return { cells, locate, accepts }
}
export function paintGrid(g, grid, hover) {
  // Clip out all higher layers so a highlighted region exactly matches hit testing.
  g.save()
  for (const [i, { poly }] of grid.cells.entries()) {
    const path = new Path2D()
    for (const [x, z] of poly) path.lineTo(x, z)
    path.closePath()
    if (i === hover) {
      g.fillStyle = '#ffcf6080'
      g.fill(path)
      g.lineWidth = 0.92
      g.strokeStyle = '#744205'
      g.stroke(path)
      g.lineWidth = 0.55
      g.strokeStyle = '#ffda63'
      g.stroke(path)
    } else {
      g.strokeStyle = '#183c324a'
      g.lineWidth = 0.32
      g.stroke(path)
      g.strokeStyle = '#fffde1ba'
      g.lineWidth = 0.14
      g.stroke(path)
    }
    if (i < grid.cells.length - seeds.length) {
      path.rect(-65, -65, 130, 130)
      g.clip(path, 'evenodd')
    }
  }
  g.restore()
}

export function selectPlan(question, index = 0) {
  const variant = index ? question.variants[index - 1] : question
  return { ...question, ...variant }
}

export function resolveAction(play, position, action) {
  const branch = play.branches[position + '/' + action]
  return branch ? { ...play, ...branch } : play
}

// Lock the whole lineup at the movement step. Only compatible calls may share a prompt.
export function matchPlan(question, preferred, me, point, grid, pool, locked = false) {
  const plans = [preferred]
  if (!locked) {
    for (let i = 0; i <= question.variants.length; i++) {
      const candidate = selectPlan(question, i)
      if (
        (candidate.brief === preferred.brief || question.id === 'DIQ-18') &&
        candidate.field === preferred.field
      )
        plans.push(candidate)
    }
  }
  const distance = (plan) => {
    const r = pool[plan.roles[me]]
    return grid.accepts(point, r)
      ? Math.hypot(point[0] - r.target_pos[0], point[1] - r.target_pos[1])
      : Infinity
  }
  return plans.filter((p) => Number.isFinite(distance(p))).sort((a, b) => distance(a) - distance(b))[0]
}
