import { paintGrid } from './zones.js'
export const revealMs = 1400
export const animals = 'penguin spider croc monkey bear lizard mole eagle stoat'.split(' ')
export const kind = (t) =>
  ({
    双盗: 'steal',
    触击: 'bunt',
    滚地: 'ground',
    安打: 'liner',
    平飞安打: 'liner',
    高飞球: 'fly',
    高飞: 'fly',
    长打: 'deep',
    深远长打: 'deep',
  })[t]
const ease = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t))
const arc = (t) => 4 * t * (1 - t)
export const startPos = [
  [0, -15.2],
  [0, 6.6],
  [19.2, -21.8],
  [9.5, -28],
  [-19.2, -21.8],
  [-9.5, -28],
  [-22.3, -37.5],
  [0, -46],
  [22.3, -37.5],
]
const infield = {
  normal: startPos,
  double: startPos.map((p, i) => ({ 2: [16, -19], 3: [7, -25], 4: [-16, -19], 5: [-7, -25] })[i] || p),
  in: startPos.map((p, i) => ({ 2: [12, -15], 3: [6, -20], 4: [-12, -15], 5: [-6, -20] })[i] || p),
}
export const starting = (q) => infield[q.depth] || startPos
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const clamp = (t) => Math.max(0, Math.min(1, t))
export function interpolate(a, b, t) {
  return a.map((v, i) => v + (b[i] - v) * clamp(t))
}
const ink = '#11382e',
  paper = '#fffaf0',
  gold = '#ffcf60',
  mint = '#70ffcf'
const rad = Math.PI / 180,
  polar = (angle, r) => [Math.sin(rad * angle) * r, -Math.cos(rad * angle) * r]
const bounds = [-45, -34, -12, 12, 34, 45, -45, -15, 15, 45]
// Each integer is a touched bag. Round both sides of every intermediate bag.
function basePath(B, from, u) {
  const bag = (i) => B[(from + i) % 4]
  const leg = Math.floor(u)
  const point = interpolate(bag(leg), bag(leg + 1), u - leg)
  const turn = Math.round(u),
    d = Math.abs(u - turn)
  if (!turn || d >= 0.2 || from + turn >= 4) return point
  const bend = 0.5 * d * (1 - d / 0.2) ** 2
  return point.map((v, i) => v + bend * (2 * bag(turn)[i] - bag(turn - 1)[i] - bag(turn + 1)[i]))
}

export function runnerFrame(q, B, progress, after = 0) {
  const t = clamp(progress),
    a = t === 1 ? clamp(after) : 0
  const deep = kind(q.ball_type) === 'deep'
  return Object.entries(q.runs).map(([key, mode]) => {
    const from = +key
    let advance = 0,
      opacity = 1,
      limit = 1
    if (mode === 'stay') limit = 0
    else if (mode === 'tag') advance = ease(a)
    else if (mode === 'late' || mode === 'break') {
      const delay = mode === 'late' ? 0.52 : 0.12
      advance = ease((a - delay) / (1 - delay))
    } else if (mode === 'probe') {
      advance = 0.3 * ease(t) * (1 - ease(a))
      limit = 0.3
    } else if (mode === 'out') {
      advance = 0.64 * t
      opacity = 1 - clamp(4 * a)
    } else if (mode === 'round1' || mode === 'round2') {
      const bag = mode === 'round1' ? 1 : 2
      limit = bag + 0.27
      const stop = bag - 0.35
      advance = a < 0.62 ? stop * t + (limit - stop) * ease(a / 0.62) : limit - 0.27 * ease((a - 0.62) / 0.38)
    } else {
      limit = mode === 'steal' ? 1 : mode - from
      const first = deep ? 1.38 : 0.66
      const scoring = mode === 4
      const earlier = scoring && Object.entries(q.runs).some(([k, v]) => +k < from && v === 4)
      const finish = earlier ? (from === 3 ? 0.14 : 0.5) : scoring ? 0.9 : 1
      const stop = Math.min(limit, first)
      advance = stop * t + (limit - stop) * ease(a / finish)
      if (scoring && advance >= limit)
        opacity = a === 1 ? 0 : 1 - ease((a - (stop === limit ? 0 : finish)) / 0.1)
    }
    const path = (u) => basePath(B, from, u)
    const points = []
    const end = Math.min(limit, advance + 0.36)
    if (
      end - advance > 0.12 &&
      !(a && (mode === 'probe' || ((mode === 'round1' || mode === 'round2') && a > 0.62)))
    )
      for (let k = 0; k <= 10; k++) points.push(path(advance + ((end - advance) * k) / 10))
    return { from, mode, advance, point: path(advance), points, opacity }
  })
}

export function movement(role, j, t, starts = startPos) {
  const path = [starts[j], ...(role.via || []), role.target_pos]
  const x = clamp(t) * (path.length - 1)
  const i = Math.min(Math.floor(x), path.length - 2)
  return [...path.slice(0, i + 1), interpolate(path[i], path[i + 1], x - i)]
}

export function routeFor(q, roles, positions, anchors) {
  const route = q.touches.map((p) => roles[positions.indexOf(p)].target_pos)
  if (q.self_touch) route.splice(1, 0, anchors[q.self_touch])
  return route
}
export function court(canvas, geometry, positions, refresh) {
  const g = canvas.getContext('2d'),
    A = geometry.anchors,
    H = A.HOME,
    B = [H, A['1B'], A['2B'], A['3B']]
  let width, height, s, cx, cy, mobile, breath, obstacles, currentTag
  function screen([x, z]) {
    return [cx + x * s, cy + z * s]
  }
  const images = animals.map((name) => {
    let img = new Image()
    img.onload = refresh
    img.src = 'img/' + name + '.webp'
    return img
  })
  new ResizeObserver(refresh).observe(canvas)
  function point(e) {
    // Undo CSS scaling even between a resize and the next paint.
    const box = canvas.getBoundingClientRect()
    const x = ((e.clientX - box.left) * width) / box.width
    const y = ((e.clientY - box.top) * height) / box.height
    return [(x - cx) / s, (y - cy) / s]
  }
  function pick(p, me, q, touch) {
    if (touch) {
      const distances = starting(q).map((v) => dist(v, p))
      const nearest = Math.min(...distances)
      if (nearest <= 22 / s) return distances.indexOf(nearest)
    }
    return starting(q).findIndex(
      ([x, y], j) =>
        dist([x, y], p) < (j === me ? 4.6 : 3.8) ||
        (Math.abs(p[0] - x) < 3.5 && p[1] - y > 0 && p[1] - y < 6),
    )
  }
  function sector([x, y]) {
    let a = Math.atan2(x, -y) / rad,
      r = Math.hypot(x, y)
    if (Math.abs(a) > 45 || r > 59) return -1
    return r < 32 ? [-34, -12, 12, 34, 46].findIndex((b) => a < b) : 5 + [-15, 15, 46].findIndex((b) => a < b)
  }
  function fill(color, stroke, w = 0.2) {
    if (color) {
      g.fillStyle = color
      g.fill()
    }
    if (stroke) {
      g.strokeStyle = stroke
      g.lineWidth = w
      g.stroke()
    }
  }
  function line(points, color, w = 0.25, dash = []) {
    g.beginPath()
    points.forEach(([x, y], j) => (j ? g.lineTo(x, y) : g.moveTo(x, y)))
    g.setLineDash(dash)
    fill(null, color, w)
    g.setLineDash([])
  }
  function poly(points, color, stroke, w) {
    g.beginPath()
    for (let p of points) g.lineTo(...p)
    g.closePath()
    fill(color, stroke, w)
  }
  function circle([x, y], r, color, stroke, w) {
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    fill(color, stroke, w)
  }
  function fan(min, max, inner, outer, color, edge) {
    g.beginPath()
    g.arc(0, 0, outer, (min - 90) * rad, (max - 90) * rad)
    if (inner) g.arc(0, 0, inner, (max - 90) * rad, (min - 90) * rad, true)
    else g.lineTo(0, 0)
    g.closePath()
    fill(color, edge, 0.25)
  }
  function tag([x, y], text, bg, fg = paper, size = 1.65) {
    g.font = 'bold ' + size + 'px system-ui,sans-serif'
    let w = g.measureText(text).width + size * 1.1
    g.beginPath()
    g.roundRect(x - w / 2, y - size * 0.81, w, size * 1.62, 0.65)
    fill(bg)
    g.fillStyle = fg
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(text, x, y)
  }
  function terrain(q, zone, setup) {
    fan(-45, 45, 0, 59, ink)
    fan(-45, 45, 58, 58.6, '#97b38b')
    fan(-45, 45, 0, 57, '#417e59')
    for (let a = -45; a < 45; a += 12) fan(a, Math.min(a + 7, 45), 0, 57, '#4a8963')
    for (let a = -44; a < 45; a += 4) line([polar(a, 57), polar(a, 58.3)], paper, 0.13)
    for (let r of [34, 54.5, 55.7]) fan(-45, 45, r, r + 0.13, '#fff8d943')
    fan(-45, 45, 0, 32, '#d8aa71')
    fan(-45, 45, 0, 31.2, '#e6c28e')
    poly(
      [
        [0, -3.5],
        [10.64, -14.14],
        [0, -24.78],
        [-10.64, -14.14],
      ],
      '#529164',
    )
    if (zone >= 0) {
      for (let i = 0; i < 8; i++) {
        let j = i + (i >= 5 ? 1 : 0)
        fan(
          bounds[j],
          bounds[j + 1],
          i < 5 ? 3 : 32,
          i < 5 ? 32 : 57,
          i === zone ? '#ffce426f' : null,
          i === zone ? gold : '#fffde84a',
        )
      }
    }
    line([polar(-45, 58), H, polar(45, 58)], paper, 0.3)
    line([...B, H], paper, 0.3)
    circle(geometry.mound, 3.5, '#dcb47f', paper)
    circle(H, 2.6, '#daac71', paper)
    B.forEach(([x, y], j) =>
      poly(
        [
          [x, y - 1.24],
          [x + 1.24, y],
          [x, y + 1.24],
          [x - 1.24, y],
        ],
        j && q.bases[j - 1] ? (setup ? gold : '#fff4d8') : paper,
        j && q.bases[j - 1] && !setup ? '#9b6a19' : ink,
        j && q.bases[j - 1] && !setup ? 0.38 : 0.2,
      ),
    )
  }
  function sticker(j, [x, y], sel, small = false, arrived = false) {
    const r = small ? (sel ? 2.65 : 1.96) : sel ? 4 : 3.26
    circle([x, y + 0.36], r + 0.22, '#0d302d77')
    if (sel) {
      circle([x, y], r + 0.43, null, arrived ? mint : gold, 0.35)
      circle([x, y], r + 0.7 + breath * 0.5, null, '#ffd26b96', 0.21 + 0.14 * breath)
    }
    circle([x, y], r, sel ? (arrived ? mint : gold) : paper, ink, 0.22)
    const img = images[j]
    if (img.naturalWidth) {
      let k = (1.87 * r) / Math.max(img.naturalWidth, img.naturalHeight)
      g.drawImage(
        img,
        x - (img.naturalWidth * k) / 2,
        y - (img.naturalHeight * k) / 2,
        img.naturalWidth * k,
        img.naturalHeight * k,
      )
    }
    if (sel) {
      currentTag = { x, y, r, txt: '当前位置 - ' + positions[j] }
      return
    }
    obstacles.push([x, y, r])
    let labelY = y + r + (small ? 0.82 : 1.26)
    // Keep the catcher’s tag clear of the pitcher backing up home in the replay.
    if (small && j === 1 && y < 2) labelY = y - r - 1.45
    obstacles.push([x, labelY, 1.85])
    tag(
      [x, labelY],
      (arrived ? '✓ ' : '') + positions[j],
      sel ? (arrived ? mint : gold) : ink,
      sel ? ink : paper,
      small ? (mobile ? 1.9 : 1.46) : mobile ? 2.16 : 1.7,
    )
  }
  function placeTag() {
    const { x, y, r, txt } = currentTag
    const size = mobile ? 2.55 : 1.87
    g.font = 'bold ' + size + 'px system-ui,sans-serif'
    const w = (g.measureText(txt).width + size * 1.1) / 2,
      h = size * 0.81
    const candidates = []
    for (const side of [1, -1]) {
      for (const dx of [0, -0.62, 0.62, -1, 1]) candidates.push([x + w * dx, y + side * (r + h + 0.13)])
    }
    for (const dy of [0, -4, 4])
      for (const side of [1, -1]) candidates.push([x + side * (w + r + 0.4), y + dy])
    let best,
      score = Infinity
    for (const [u, v] of candidates) {
      const a = Math.max(w - cx / s + 0.5, Math.min(cx / s - w - 0.5, u)),
        b = Math.max(-cy / s + h + 0.6, Math.min(14.55 - h, v))
      let cost = Math.abs(u - a) + Math.abs(v - b) + Math.abs(u - x) * 0.12
      for (const [px, py, pr] of [...obstacles, [x, y, r]]) {
        const gap = Math.hypot(Math.max(0, Math.abs(px - a) - w), Math.max(0, Math.abs(py - b) - h))
        cost += Math.max(0, pr + 0.1 - gap) * 20
      }
      if (cost < score) {
        best = [a, b]
        score = cost
      }
    }
    tag(best, txt, gold, ink, size)
  }
  function ring(p, r, c, pulse = 0) {
    circle(p, r, null, ink, 0.6)
    circle(p, r, null, c, 0.35)
    circle(p, r + 0.68 + pulse, null, c, 0.23)
    circle(p, 0.23, c)
  }
  function arrow(a, b, color, w = 0.4, dashed = false) {
    if (dist(a, b) < 0.15) return
    line([a, b], ink + '85', w + 0.23)
    line([a, b], color, w, dashed ? [0.8, 0.52] : [])
    let t = Math.atan2(b[1] - a[1], b[0] - a[0])
    poly(
      [b, ...[-0.48, 0.48].map((u) => [b[0] - Math.cos(t + u) * 1.55, b[1] - Math.sin(t + u) * 1.55])],
      color,
    )
  }
  function baseball([x, y], h = 0) {
    g.save()
    g.translate(x + 0.16, y + 0.23)
    g.scale(1, 0.52)
    circle([0, 0], 1.12 + h * 0.035, '#0c282989')
    g.restore()
    g.save()
    g.translate(x, y - h)
    const k = 1 + Math.min(0.8, h * 0.047)
    g.scale(k, k)
    circle([0, 0], 1, paper, ink, 0.21)
    for (let i of [-1, 1])
      line(
        [
          [i * 0.45, -0.65],
          [i * 0.24, 0],
          [i * 0.45, 0.65],
        ],
        '#c64732',
        0.14,
      )
    g.restore()
  }
  function ripple(p, t, color, r = 4) {
    if (t < 0 || t > 1) return
    g.save()
    g.globalAlpha = 1 - t
    circle(p, 0.65 + t * r, null, color, 0.42)
    circle(p, 0.3 + t * r * 0.66, null, paper, 0.18)
    g.restore()
  }
  // Sample the ground projection and elevation separately. Every path ends at the book coordinate.
  function sample(family, end, t) {
    let u = t,
      h = 0
    if (family === 'ground') {
      u = 1 - (1 - t) ** 1.35
      const periods = [0, 0.36, 0.64, 0.84, 1],
        i = periods.findIndex((b) => b > t) - 1
      if (i >= 0) h = arc((t - periods[i]) / (periods[i + 1] - periods[i])) * [2.8, 1.65, 0.86, 0.38][i]
    } else if (family === 'fly') h = 15 * arc(t)
    else if (family === 'deep') {
      const ratio = 56.8 / dist(H, end)
      if (t < 0.8) {
        u = (t / 0.8) * ratio
        h = 11 * arc(t / 0.8) + (1.6 * t) / 0.8
      } else {
        let b = (t - 0.8) / 0.2
        u = ratio + (1 - ratio) * b
        h = 1.6 * (1 - b) + 1.7 * arc(b)
      }
    } else if (family === 'bunt') {
      u = 1 - (1 - t) ** 2
      h = t < 0.28 ? 1.4 * arc(t / 0.28) : 0
    } else if (family === 'liner') h = 2.4 * arc(t)
    return [[end[0] * u, end[1] * u], h]
  }
  const air = ([p, h]) => [p[0], p[1] - h]
  function trail(fn, t, color, size, span) {
    for (let i = 0; i < 12; i++) {
      const a = t - (span * (12 - i)) / 12,
        b = t - (span * (11 - i)) / 12
      if (b <= 0) continue
      g.save()
      g.globalAlpha = (i + 1) / 12
      line([air(fn(Math.max(0, a))), air(fn(b))], color, size * (0.18 + i / 13))
      g.restore()
    }
  }
  // Decorative Canvas paint, no DOM hit target. Render below every defender.
  function offense(q, t, after, alpha, reduced) {
    if (alpha <= 0) return
    const dark = '#19171e',
      orange = '#ffab38',
      r = mobile ? 1.42 : 1.17
    const runners = runnerFrame(q, B, t, after)
    for (const { from, mode, advance, point, points, opacity } of runners) {
      if (!opacity) continue
      g.save()
      g.globalAlpha = alpha * opacity
      const phase = reduced || !advance || t === 1 ? 0 : Math.sin(t * 13 * Math.PI + from * 2)
      if (points.length) {
        const tip = points.at(-1),
          prev = points.at(-2)
        const a = Math.atan2(tip[1] - prev[1], tip[0] - prev[0])
        const head = mobile ? 2.05 : 1.75
        const back = (angle, len) => [tip[0] - len * Math.cos(a + angle), tip[1] - len * Math.sin(a + angle)]
        const dash = mobile ? [1.25, 0.89] : [1.13, 0.83]
        g.lineDashOffset = reduced ? 0 : -t * 6
        const stem = points.filter((p) => dist(p, tip) > head * 0.7)
        stem.push(back(0, head * 0.55))
        line(stem, dark, mobile ? 0.93 : 0.78, dash)
        line(stem, orange, mobile ? 0.52 : 0.42, dash)
        g.lineDashOffset = 0
        poly(
          [tip, back(-0.58, head), back(0, head * 0.62), back(0.58, head)],
          orange,
          dark,
          mobile ? 0.34 : 0.26,
        )
      }
      if (!reduced && advance > 0.13 && t < 1 && mode !== 'tag') {
        const [x, y] = B[from],
          [u, v] = B[(from + 1) % 4]
        for (let i = 0; i < 3; i++) {
          const k = (t * 4 + i / 3) % 1,
            side = (i - 1) * 0.05
          const p = [
            point[0] + (x - u) * (0.06 + k * 0.11) + (y - v) * side,
            point[1] + (y - v) * (0.06 + k * 0.11) - (x - u) * side,
          ]
          circle(p, 0.31 * (1 - k * 0.7), paper)
        }
      }
      const [x, y] = point,
        pos = [x, y - 0.15 * Math.abs(phase)]
      circle([x, y + 0.32], r + 0.12, '#19171e42')
      circle(pos, r, '#ff6b2c', dark, mobile ? 0.4 : 0.3)
      circle([pos[0] - r * 0.29, pos[1] - r * 0.34], r * 0.27, '#fffef3')
      g.restore()
      if (alpha >= 0.5) {
        // Reserve the lane, not just this frame's dot, to keep the tag still.
        for (let k = 1; k < 6; k++)
          obstacles.push([...interpolate(B[from], B[(from + 1) % 4], k / 6), r + 0.15])
        if (mode === 'round') obstacles.push([...point, r + 0.2])
      }
    }
  }
  function batted(family, end, t, impact) {
    if (family === 'steal') return
    const fn = (x) => sample(family, end, x)
    const [ground, h] = fn(t)
    const track = Array.from({ length: 53 }, (_, i) => air(fn((t * i) / 52)))
    if (impact >= 0 && impact < 340) ripple(H, impact / 340, gold, 5.6)
    if (t > 0) {
      line(track, ink + '91', 0.83)
      line(track, gold, 0.52, family === 'fly' ? [1.25, 0.6] : [])
      if (family === 'fly' || family === 'deep') {
        line([H, ground], paper + '90', 0.22, [0.65, 0.65])
        if (h > 3) line([ground, air(fn(t))], paper + 'bd', 0.18, [0.35, 0.65])
      }
    }
    const bumps =
      family === 'ground' ? [0.36, 0.64, 0.84] : family === 'bunt' ? [0.28] : family === 'deep' ? [0.8] : []
    for (let b of bumps) {
      const dust = (t - b) / 0.17
      if (dust < 0 || dust > 1) continue
      const [p] = fn(b)
      ripple(p, dust, family === 'deep' ? gold : '#efb96f', 2.6)
      g.save()
      g.globalAlpha = 1 - dust
      for (let i = 0; i < 7; i++)
        circle(
          [p[0] + Math.cos(i * 2.3) * dust * 3, p[1] - Math.abs(Math.sin(i * 2.3)) * arc(dust) * 1.7],
          0.27,
          '#ffdda8',
        )
      g.restore()
    }
  }
  function liveBall(family, end, t) {
    if (family === 'steal') return baseball(H)
    const fn = (x) => sample(family, end, x)
    if (t < 1) trail(fn, t, paper, family === 'liner' ? 1.7 : 1.16, family === 'liner' ? 0.34 : 0.155)
    baseball(...fn(t))
  }
  // Move only the captions aside at the end, keeping the precise endpoints visible.
  function annotations(points, me, route) {
    const offsets = []
    const refs = [H, ...route]
    for (const j of [me, ...points.map((_, i) => i).filter((i) => i !== me)]) {
      let best = Infinity
      for (const bearing of [90, -90, 45, -45, 135, -135, 0, 180]) {
        const d = polar(bearing, j === me ? 6.8 : 5.3)
        const p = points[j].map((v, i) => v + d[i])
        const center = [p[0], p[1] + 1.25]
        let cost = Math.abs(p[0]) > 37 || p[1] < -56 || p[1] > 8 ? 200 : 0
        for (const v of offsets) if (v) cost += Math.max(0, 7.8 - dist(v, p)) * 6
        for (const v of points) cost += Math.max(0, 4.6 - dist(center, v)) * 4
        for (let k = 1; k < refs.length; k++) {
          const a = refs[k - 1],
            b = refs[k]
          const u =
            ((center[0] - a[0]) * (b[0] - a[0]) + (center[1] - a[1]) * (b[1] - a[1])) / (dist(a, b) ** 2 || 1)
          cost += Math.max(0, 4.3 - dist(center, interpolate(a, b, u))) * 3
        }
        if (cost < best) {
          best = cost
          offsets[j] = p
        }
      }
    }
    return offsets
  }
  function paint({
    q,
    roles,
    zone,
    me,
    stage,
    guide,
    runner,
    attempt,
    chosen,
    elapsed,
    flight,
    now,
    grid,
    hover,
    moveCorrect,
    all = false,
    reduced = false,
  }) {
    const startPos = starting(q)
    ;({ width, height } = canvas.getBoundingClientRect())
    const dpr = Math.min(3, devicePixelRatio)
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }
    g.resetTransform()
    g.clearRect(0, 0, canvas.width, canvas.height)
    mobile = width < 550
    s = Math.min(width / 85, height / (mobile || kind(q.ball_type) === 'deep' ? 80 : 76))
    cx = width / 2
    // 6.6 for the catcher, 4 for the selected sticker, plus label and padding.
    cy = height - 15.25 * s
    // Rounded backing-store dimensions can differ from CSS pixels × DPR.
    const dx = canvas.width / width, dy = canvas.height / height
    g.setTransform(dx * s, 0, 0, dy * s, cx * dx, cy * dy)
    g.lineJoin = g.lineCap = 'round'
    const setup = stage === 'setup',
      demo = stage === 'demo',
      review = stage === 'review',
      throwing = stage === 'throw'
    const r = roles[me],
      hit = q.ball_landing_pos,
      steal = q.ball_type === '双盗'
    breath = reduced || review ? 0 : (1 + Math.sin(now / 375)) / 2
    obstacles = B.map(([x, y]) => [x, y, 1.45])
    terrain(q, setup ? zone : -1, setup)
    if (grid) paintGrid(g, grid, hover)
    if (throwing) B.forEach(([x, y], j) => obstacles.push([x, y + (j ? 3.7 : -3.7), 3.3]))
    let pulse = (Math.sin(now / 175) + 1) * 0.44
    if (setup) {
      startPos.forEach((p, j) => sticker(j, p, j === me))
      placeTag()
      if (guide && !steal && !startPos.some((p) => dist(p, hit) < 4.6)) {
        ring(hit, 1.5, gold)
        baseball(hit)
      }
      return
    }
    const family = kind(q.ball_type)
    const catchTime = review ? 610 : demo ? flight + 620 : flight
    const progress = clamp((elapsed - 95) / (catchTime - 95))
    const offAlpha = review
      ? (0.42 - 0.22 * ease(elapsed / 650)) * (1 - ease((elapsed - revealMs - 1000) / 600))
      : throwing
        ? 0.7
        : demo
          ? 0.82
          : 1
    // Ball trace below the live lanes, relay lines above the muted review paint.
    if (!review && !demo) batted(family, hit, progress, elapsed)
    const legs = q.touches.length - 1 + Number(!!q.self_touch)
    const span = review ? 660 / Math.max(1, legs) : 980
    const after = clamp((elapsed - catchTime - (review ? 0 : 200)) / (Math.max(1, legs) * span))
    offense(q, progress, demo || review ? after : 0, offAlpha, reduced)
    if (review || demo) {
      const chain = q.touches.map((p) => positions.indexOf(p))
      const route = routeFor(q, roles, positions, A)
      const passes = after * legs
      const paths = roles.map((v, j) => {
        const t = v.late ? ease((after - 0.35) / 0.65) : ease(elapsed / catchTime)
        const path = movement(v, j, t, startPos)
        if (q.self_touch && j === chain[0] && passes) path.push(interpolate(hit, route[1], ease(passes)))
        return path
      })
      const moving = paths.map((path) => path.at(-1))
      if (steal && q.touches[1] === '3B' && progress > 0.73 && passes === 0) {
        // The catcher keeps the ball during the feint. No extra throw or arrow.
        tag([5, -5], '假传二垒', gold, ink, 1.5)
      }
      batted(family, hit, progress, review ? -1 : elapsed)
      const others = review && !all ? 1 - ease((elapsed - revealMs - 1000) / 600) : 1
      roles.forEach((v, j) => {
        if (j !== me && others === 0) return
        g.save()
        if (j !== me) g.globalAlpha = others
        const t = clamp(elapsed / catchTime)
        if (v.backup_at && t > 0.42) {
          const extended = v.target_pos.map((d, i) => d + (d - v.backup_at[i]) * 0.35)
          const f = (t - 0.42) / 0.58
          line([v.backup_at, interpolate(v.backup_at, extended, f)], '#a84422', 0.72)
          line([v.backup_at, interpolate(v.backup_at, v.target_pos, f)], '#ff9967', 0.32)
        }
        const p = startPos[j],
          points = paths[j]
        for (let k = 1; k < points.length; k++)
          arrow(points[k - 1], points[k], j === me ? gold : paper, j === me ? 0.52 : 0.26, true)
        if (review) circle(p, 0.52, j === me ? gold : paper, ink, 0.16)
        g.restore()
      })
      for (let j = 1; j < route.length && passes > j - 1; j++) {
        let a = route[j - 1],
          b = interpolate(a, route[j], passes - j + 1)
        arrow(a, b, mint, 0.62)
        if (dist(a, b) > 7) arrow(a, interpolate(a, b, 0.63), mint, 0.53)
      }
      let labels = moving
      const fade = review ? ease((elapsed - 960) / 440) : 0
      if (fade) {
        const ends = roles.map((v, j) => (q.self_touch && j === chain[0] ? route[1] : v.target_pos))
        const offsets = annotations(ends, me, route)
        labels = moving.map((p, j) => interpolate(p, offsets[j], fade))
        moving.forEach((p, j) => {
          line([p, labels[j]], ink, 0.22)
          circle(p, j === me ? 0.9 : 0.55, j === me ? mint : paper, ink, 0.18)
        })
      }
      labels.forEach((p, j) => {
        if (j !== me) sticker(j, p, false, true)
      })
      sticker(me, labels[me], true, true, elapsed >= catchTime * 1.08)
      if (review && fade) {
        // Keep the selected nameplate clear of the hit and primary relay.
        const routePoints = [H, ...route]
        for (let i = 1; i < routePoints.length; i++)
          for (let j = 1; j < 9; j++)
            obstacles.push([...interpolate(routePoints[i - 1], routePoints[i], j / 9), 0.85])
        obstacles.push([...r.target_pos, 1.4])
      }
      placeTag()
      if (progress < 1) {
        if (!steal) {
          const fn = (x) => sample(family, hit, x)
          trail(fn, progress, paper, 1.1, 0.16)
          baseball(...fn(progress))
        }
      } else {
        const k = Math.min(legs, Math.floor(passes))
        if (k < legs) {
          const fn = (u) => [interpolate(route[k], route[k + 1], u), q.self_touch && !k ? 0 : 3.9 * arc(u)]
          trail(fn, passes - k, mint, 1.25, 0.34)
          baseball(...fn(passes - k))
        } else if (!review) baseball(route[k])
        for (let j = 0; j < route.length; j++)
          ripple(
            route[j],
            (elapsed - catchTime - j * span - (j && !review ? 200 : 0)) / (review ? 130 : 370),
            mint,
            3.8,
          )
      }
      if (review) {
        if (elapsed >= catchTime) {
          const p = r.target_pos
          circle(p, 3.42 * (1 - fade) + fade * r.radius, null, ink, 0.56)
          circle(p, 3.42 * (1 - fade) + fade * r.radius, null, mint, 0.32)
        }
        if (attempt) {
          const miss = moveCorrect === false
          const col = miss ? '#b63424' : '#ffcc4d'
          if (miss) tag(attempt, '×', col, paper, 2.15)
          else {
            circle(attempt, 0.69, col, ink, 0.18)
            circle(attempt, 0.28, ink)
          }
          if (chosen && A[chosen]) {
            const b = A[chosen]
            const c = r.acceptable_throws.some((v) => v.target === chosen) ? gold : '#ff704e'
            const pts = [0, 90, 180, 270, 360].map((a) => polar(a, 3.75).map((v, i) => v + b[i]))
            line(pts, ink, 0.68)
            line(pts, c, 0.39)
          }
        }
        return
      }
      if (elapsed > catchTime + 200 + span * (route.length - 1) + 1500) return ''
      return progress < 1
        ? steal
          ? q.brief
          : '击出 · 九人同步跑位'
        : passes < route.length - 1
          ? q.self_touch && passes < 1
            ? '就近踩垒'
            : q.touches[0] + (q.self_touch ? ' 自踩三垒' : '') + ' → ' + q.touches.slice(1).join(' → ')
          : q.decision || '守备完成 · 即将复盘'
    }
    // Each teammate makes a small split step toward the ball, never toward a hidden answer.
    startPos.forEach((p, j) => {
      if (j === me) return
      const shift = (j === 1 ? 0.25 : 0.84) * ease((elapsed - 145 - j * 13) / 420)
      const pos = interpolate(p, hit, shift / Math.max(1, dist(p, hit)))
      pos[1] -= 0.45 * Math.sin(Math.PI * clamp((elapsed - 110 - j * 12) / 370))
      sticker(j, pos, false, true)
    })
    sticker(me, runner, true, true, throwing && guide)
    obstacles.push([...hit, 1.6])
    placeTag()
    liveBall(family, hit, progress)
    if (!throwing && guide) ring(r.target_pos, r.radius, mint, pulse)
    if (throwing) {
      B.forEach((p, j) => {
        let target = guide && A[r.optimal_throw] === p
        if (target) ring(p, 2.1, mint, pulse)
        else {
          const pts = [0, 90, 180, 270].map((a) => polar(a, 1.95).map((v, i) => v + p[i]))
          poly(pts, paper, ink, 0.24)
        }
        tag(
          [p[0], p[1] + (j ? 3.7 : -3.7)],
          j ? j + 'B' : '4 本垒',
          target ? mint : ink,
          target ? ink : paper,
          mobile ? 2 : 1.6,
        )
      })
    }
  }
  return { canvas, point, pick, sector, paint, screen, hit: (touch) => Math.max(4.3, (touch ? 26 : 22) / s) }
}
