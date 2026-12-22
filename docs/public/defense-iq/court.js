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
  mint = '#70ffcf',
  red = '#fa7048'
const rad = Math.PI / 180,
  polar = (angle, r) => [Math.sin(rad * angle) * r, -Math.cos(rad * angle) * r]
const bounds = [-45, -34, -12, 12, 34, 45, -45, -15, 15, 45]
export function court(canvas, geometry, positions, refresh) {
  const g = canvas.getContext('2d'),
    A = geometry.anchors,
    H = A.HOME,
    B = [H, A['1B'], A['2B'], A['3B']]
  let s, cx, cy, mobile
  const images = 'penguin spider croc monkey bear lizard mole eagle stoat'.split(' ').map((name) => {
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
  function terrain(q, zone) {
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
        j && q.bases[j - 1] ? gold : paper,
        ink,
      ),
    )
  }
  function sticker(j, [x, y], sel, small = false, arrived = false) {
    const r = small ? (sel ? 2.65 : 1.96) : sel ? 4 : 3.26
    circle([x, y + 0.36], r + 0.22, '#0d302d77')
    if (sel) circle([x, y], r + 0.43, null, arrived ? mint : gold, 0.32)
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
    let labelY = y + r + (small ? 0.82 : 1.26)
    // Keep the catcher’s tag clear of the pitcher backing up home in the replay.
    if (small && j === 1 && y < 2) labelY = y - r - 1.45
    tag(
      [x, labelY],
      (arrived ? '✓ ' : '') + positions[j],
      sel ? (arrived ? mint : gold) : ink,
      sel ? ink : paper,
      small ? (mobile ? 1.9 : 1.46) : mobile ? 2.16 : 1.7,
    )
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
    circle([x + 0.2, y + 0.28], 0.83, '#0d302e55')
    y -= h
    circle([x, y], 0.94, paper, ink, 0.21)
    for (let i of [-1, 1])
      line(
        [
          [x + i * 0.45, y - 0.64],
          [x + i * 0.24, y],
          [x + i * 0.45, y + 0.64],
        ],
        '#c64732',
        0.14,
      )
  }
  function paint({ q, roles, zone, me, stage, guide, runner, attempt, elapsed, flight, now }) {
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
      steal = q.ball_type === '双盗',
      fly = q.ball_type.includes('高飞')
    terrain(q, setup ? zone : -1)
    let pulse = (Math.sin(now / 175) + 1) * 0.44
    if (setup) {
      startPos.forEach((p, j) => sticker(j, p, j === me))
      if (!steal && !startPos.some((p) => dist(p, hit) < 4.6)) {
        ring(hit, 1.5, gold)
        baseball(hit)
      }
      return
    }
    let chain = q.primary_chain.map((p) => positions.indexOf(p))
    let route = chain.map((j) => roles[j].target_pos),
      last = roles[chain.at(-1)]
    if (last.optimal_throw) route.push(A[last.optimal_throw])
    const self = chain.length === 1 && route.length === 2
    const span = 980,
      catchTime = flight + 620,
      progress = demo ? elapsed / catchTime : stage === 'flight' ? elapsed / flight : 1
    const passes = review ? Infinity : demo ? Math.max(0, (elapsed - catchTime - 200) / span) : 0
    const ball = interpolate(H, hit, progress)
    if (!steal) arrow(H, ball, gold, 0.55)
    if (review || demo) {
      roles.forEach((v, j) => {
        if (v.backup_at) {
          const [x, y] = v.target_pos
          line(
            [v.backup_at, v.target_pos, [x + (x - v.backup_at[0]) * 0.35, y + (y - v.backup_at[1]) * 0.35]],
            '#bc4b24',
            0.78,
          )
          line([v.backup_at, v.target_pos], '#ff9967', 0.32)
        }
        const pts = [startPos[j], ...(v.approach_pos ? [v.approach_pos] : []), v.target_pos]
        for (let k = 1; k < pts.length; k++)
          arrow(pts[k - 1], pts[k], j === me ? gold : paper, j === me ? 0.5 : 0.26, true)
      })
      for (let j = 1; j < route.length && passes > j - 1; j++)
        arrow(route[j - 1], interpolate(route[j - 1], route[j], passes - j + 1), mint, 0.64)
      if (review) {
        startPos.forEach((p, j) => sticker(j, p, j === me, true))
        roles.forEach((v, j) => circle(v.target_pos, 0.55, j === me ? gold : paper, ink))
        if (attempt && dist(attempt, r.target_pos) > r.radius_m) tag(attempt, '×', '#b43224', paper, 2)
        ring(r.target_pos, r.radius_m, mint)
        baseball(hit)
        return
      }
      // Runners illustrate advancement only. Their timing never affects grading.
      const deep = q.ball_type.includes('长打'),
        outside = chain[0] >= 6
      const target = B.indexOf(A[roles[chain[0]].optimal_throw])
      for (let i = 0; i < 4; i++) {
        if ((i && !q.bases[i - 1]) || (!i && (steal || fly)) || (fly && (!outside || q.outs === 2)))
          continue
        if (fly && i !== Math.max(1, q.bases.lastIndexOf(true) + 1)) continue
        if (
          !steal &&
          !fly &&
          !outside &&
          i &&
          !q.bases.slice(0, i - 1).every(Boolean) &&
          q.ball_type !== '触击'
        )
          continue
        let count = 1
        if (!fly && outside) {
          if (deep) count = i ? 4 - i : target === 3 ? 3 : 2
          else if (i) count = 2
          else if (target === 2) count = 2
        }
        let adv =
          clamp((elapsed - (fly ? catchTime : 150)) / (catchTime + span * Math.max(1, route.length - 1))) *
          Math.min(4 - i, count)
        if (steal && i === 3) adv = Math.sin(adv * Math.PI) * 0.24
        let j = Math.min(3, i + Math.floor(adv)),
          p = interpolate(B[j], B[(j + 1) % 4], adv + i - j)
        circle(p, 0.96, '#ce4527', paper, 0.24)
      }
      let moving = roles.map((v, j) => {
        let t = elapsed / (catchTime * (j === chain[0] ? 1 : 1.08))
        if (self && j === chain[0] && passes) return interpolate(hit, route[1], passes)
        if (!v.approach_pos) return interpolate(startPos[j], v.target_pos, t)
        return t < 0.39
          ? interpolate(startPos[j], v.approach_pos, t / 0.39)
          : interpolate(v.approach_pos, v.target_pos, (t - 0.39) / 0.61)
      })
      moving.forEach((p, j) => {
        if (j !== me) sticker(j, p, false, true)
      })
      sticker(me, moving[me], true, true, elapsed >= catchTime * 1.08)
      if (progress < 1) baseball(ball, (fly || deep ? 6 : 0.55) * Math.sin(Math.PI * progress))
      else {
        let k = Math.min(route.length - 1, Math.floor(passes))
        let p = route[k + 1] ? interpolate(route[k], route[k + 1], passes - k) : route[k]
        baseball(p, route[k + 1] && !self ? 3.8 * Math.sin(Math.PI * (passes - k)) : 0)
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
    startPos.forEach((p, j) => {
      if (j !== me) sticker(j, p, false, true)
    })
    sticker(me, runner, true, true, throwing)
    baseball(ball, (fly || q.ball_type.includes('长打') ? 6 : 0.4) * Math.sin(Math.PI * progress))
    if (!throwing && guide) ring(r.target_pos, r.radius_m, mint, pulse)
    if (throwing) {
      B.forEach((p, j) => {
        let target = guide && A[r.optimal_throw] === p
        ring(p, 2.1, target ? mint : paper, target ? pulse : 0)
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
  return { canvas, point, pick, sector, paint, hit: () => Math.max(4.3, 22 / s) }
}
