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
// One unit of progress is one base path. At a turn, blend the last and
// first four metres around the actual bag, with a shared tangent at contact.
function basePath(B, from, u, turn) {
  const bag = (i) => B[(from + i) % 4]
  const leg = Math.min(1, Math.floor(u))
  const point = interpolate(bag(leg), bag(leg + 1), u - leg)
  const d = Math.abs(u - 1)
  if (turn && d < 0.2) {
    const bend = 0.5 * d * (1 - d / 0.2) ** 2
    return point.map((v, i) => v + bend * (2 * bag(1)[i] - bag(0)[i] - bag(2)[i]))
  }
  return point
}

// Public inputs only. This same model drives live play, review and AI playback.
export function runnerFrame({ bases, outs, ball_type, ball_landing_pos }, B, progress, after = 0) {
  const family = kind(ball_type),
    fly = family === 'fly',
    depth = Math.hypot(...ball_landing_pos)
  const t = clamp(progress),
    result = []
  for (let from = 0; from < 4; from++) {
    if (from ? !bases[from - 1] : family === 'steal') continue
    const forced = bases.slice(0, Math.max(0, from - 1)).every(Boolean)
    let mode = 'sprint',
      stop = from ? 0.66 : 0.59
    if (family === 'steal') {
      mode = 'steal'
      stop = 0.74
    } else if (fly && from && outs < 2) {
      const tag = from === 3 || (from === 2 && depth >= 36)
      mode = tag ? 'tag' : 'halfway'
      stop = tag ? 0.034 : 0.35
    } else if (family === 'deep' || (family === 'liner' && from === 2 && depth >= 38)) {
      mode = from < 3 ? 'round' : 'sprint'
      stop = from === 3 ? 0.73 : 1.22 + 0.04 * from
    } else if (!fly && from && !forced && outs < 2 && depth < 32) {
      mode = 'probe'
      stop = 0.3
    }
    const turn = mode === 'round'
    const rate = mode === 'tag' || mode === 'probe' || mode === 'halfway' ? ease(t) : t * (0.78 + 0.22 * t)
    let advance = stop * rate,
      limit = turn ? 2 : 1
    let opacity = 1
    if (after > 0) {
      if (fly && (!from || outs === 2)) opacity = 1 - clamp(after * 3)
      else if (mode === 'halfway' || mode === 'probe' || (mode === 'tag' && depth < 32))
        advance *= 1 - ease(after)
      else {
        advance += (limit - stop) * ease(after)
        if (from === 3 && !fly && bases[1] && (family === 'deep' || (family === 'liner' && depth >= 38)))
          opacity = 1 - ease((after - 0.5) * 3)
      }
    }
    const reach = mode === 'tag' ? 0.29 : mode === 'halfway' || mode === 'probe' ? 0.22 : 0.34
    const end = Math.min(
      turn && from === 2 && bases[2] ? 1.54 : limit - 0.085,
      advance + reach * (0.56 + 0.44 * clamp(t * 3)),
    )
    const path = (u) => basePath(B, from, u, turn)
    // Trim old legs when rounding so that trailing runners keep a clear lane.
    const start = Math.max(0.08, advance - 0.38)
    const points = []
    if (end > advance + 0.1 && end > start && !(after && advance < stop)) {
      const n = turn ? 16 : 1
      for (let k = 0; k <= n; k++) points.push(path(start + ((end - start) * k) / n))
    }
    result.push({ from, mode, advance, point: path(advance), points, opacity })
  }
  return result
}
export function court(canvas, geometry, positions, refresh) {
  const g = canvas.getContext('2d'),
    A = geometry.anchors,
    H = A.HOME,
    B = [H, A['1B'], A['2B'], A['3B']]
  let s, cx, cy, mobile, breath, obstacles, currentTag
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
    let box = canvas.getBoundingClientRect()
    return [(e.clientX - box.left - cx) / s, (e.clientY - box.top - cy) / s]
  }
  function pick(p, me) {
    return startPos.findIndex(
      ([x, y], j) =>
        dist([x, y], p) < (j === me ? 4.6 : 3.8) ||
        (Math.abs(p[0] - x) < 3.5 && p[1] - y > 0 && p[1] - y < 6),
    )
  }
  function sector([x, y]) {
    let a = Math.atan2(x, -y) / rad,
      r = Math.hypot(x, y)
    if (Math.abs(a) > 45 || r > 59) return -1
    return r < 32
      ? [-34, -12, 12, 34, 46].findIndex((b) => a < b)
      : 5 + [-15, 15, 46].findIndex((b) => a < b)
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
      const phase = reduced || t === 1 ? 0 : Math.sin(t * 13 * Math.PI + from * 2)
      if (points.length) {
        const tip = points.at(-1),
          prev = points.at(-2)
        const a = Math.atan2(tip[1] - prev[1], tip[0] - prev[0])
        const head = mobile ? 2.05 : 1.75
        const back = (angle, len) => [
          tip[0] - len * Math.cos(a + angle),
          tip[1] - len * Math.sin(a + angle),
        ]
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
            ((center[0] - a[0]) * (b[0] - a[0]) + (center[1] - a[1]) * (b[1] - a[1])) /
            (dist(a, b) ** 2 || 1)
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
    const width = canvas.clientWidth,
      height = canvas.clientHeight,
      dpr = Math.min(3, devicePixelRatio)
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }
    g.resetTransform()
    g.clearRect(0, 0, canvas.width, canvas.height)
    mobile = width < 550
    s = Math.min(width / 85, height / (mobile ? 80 : 76))
    cx = width / 2
    // 6.6 for the catcher, 4 for the selected sticker, plus label and padding.
    cy = height - 15.25 * s
    g.setTransform(dpr * s, 0, 0, dpr * s, cx * dpr, cy * dpr)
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
    const progress = review ? 1 : clamp((elapsed - 95) / (catchTime - 95))
    const offAlpha = review
      ? (0.42 - 0.22 * ease(elapsed / 650)) * (1 - ease((elapsed - revealMs - 1000) / 600))
      : throwing
        ? 0.7
        : demo
          ? 0.82
          : 1
    // Ball trace below the live lanes, relay lines above the muted review paint.
    if (!review && !demo) batted(family, hit, progress, elapsed)
    offense(q, progress, demo ? clamp((elapsed - catchTime) / 1350) : 0, offAlpha, reduced)
    if (review || demo) {
      const chain = q.primary_chain.map((p) => positions.indexOf(p)),
        route = chain.map((j) => roles[j].target_pos)
      const last = roles[chain.at(-1)]
      if (last.optimal_throw) route.push(A[last.optimal_throw])
      const self = chain.length === 1 && route.length === 2,
        legs = route.length - 1
      const span = review ? 660 / Math.max(1, legs) : 980
      const passes = clamp((elapsed - catchTime - (review ? 0 : 200)) / (Math.max(1, legs) * span)) * legs
      const moving = roles.map((v, j) => {
        const start = startPos[j],
          end = v.target_pos
        const t = ease(elapsed / (catchTime * (j === chain[0] ? 1 : 1.08)))
        if (self && j === chain[0] && passes) return interpolate(hit, route[1], ease(passes))
        if (!v.approach_pos) return interpolate(start, end, t)
        return t < 0.39
          ? interpolate(start, v.approach_pos, t / 0.39)
          : interpolate(v.approach_pos, end, (t - 0.39) / 0.61)
      })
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
          via = v.approach_pos
        const points =
          via && ease(elapsed / (catchTime * 1.08)) > 0.39 ? [p, via, moving[j]] : [p, moving[j]]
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
        const ends = roles.map((v, j) => (self && j === chain[0] ? route[1] : v.target_pos))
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
          const fn = (u) => [interpolate(route[k], route[k + 1], u), self ? 0 : 3.9 * arc(u)]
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
          circle(p, 3.42 * (1 - fade) + fade * r.radius_m, null, ink, 0.56)
          circle(p, 3.42 * (1 - fade) + fade * r.radius_m, null, mint, 0.32)
        }
        if (attempt) {
          const miss = moveCorrect === false
          const col = miss ? '#b63424' : '#ffcc4d'
          if (miss) tag(attempt, '×', col, paper, 2.15)
          else {
            circle(attempt, 0.69, col, ink, 0.18)
            circle(attempt, 0.28, ink)
          }
          if (chosen) {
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
          ? '双盗起跑 · 捕手控球'
          : '击出 · 九人同步跑位'
        : passes < route.length - 1
          ? self
            ? '就近踩垒'
            : positions[chain[Math.floor(passes)]] + ' 传球 · ' + q.primary_chain.join(' → ')
          : '守备完成 · 即将复盘'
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
    if (!throwing && guide) ring(r.target_pos, r.radius_m, mint, pulse)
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
  return { canvas, point, pick, sector, paint, screen, hit: () => Math.max(4.3, 22 / s) }
}
