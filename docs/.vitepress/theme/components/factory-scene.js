// Pixel workshop scene renderer (ported from the approved v3 sweatshop dashboard).
// Canvas is a fixed 470x258 pixel grid, scaled by CSS with image-rendering: pixelated.
const W = 470
const H = 258

const wood = ['#e5b376', '#ac734a', '#78533e']
const dark = ['#656663', '#444c45', '#323e3a']
const metal = ['#abbdab', '#738779', '#445f58']
const gold = ['#ffe298', '#bd913f', '#926637']
const mint = ['#ade2ad', '#59a981', '#37765d']
const red = ['#e9a080', '#bb6851', '#834f40']
const blue = ['#a0c8c7', '#69979a', '#4d737b']

export function createFactoryScene(canvas) {
  const ctx = canvas.getContext('2d')
  let frame = 0
  let seed = 45
  let floorPixels = null
  let floorSeed = 45

  const pt = (x, y, z = 0) => [235 + (x - y) * 1.08, 77 + (x + y) * 0.435 - z]

  function rect(x, y, w, h, c) {
    ctx.fillStyle = c
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }

  function poly(points, c) {
    const ys = points.map((p) => p[1])
    for (let y = Math.ceil(Math.min(...ys)); y < Math.max(...ys); y++) {
      const xs = []
      points.forEach((a, i) => {
        const b = points[(i + 1) % points.length]
        const h = y + 0.5
        if ((a[1] <= h && b[1] > h) || (b[1] <= h && a[1] > h)) {
          xs.push(a[0] + ((h - a[1]) * (b[0] - a[0])) / (b[1] - a[1]))
        }
      })
      xs.sort((a, b) => a - b)
      if (xs.length > 1) rect(Math.floor(xs[0]), y, Math.ceil(xs.at(-1)) - Math.floor(xs[0]), 1, c)
    }
  }

  const face = (a, c) => poly(a.map((q) => pt(...q)), c)

  function box(x, y, z, w, d, h, p) {
    const [top, front, side] = p
    face([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top)
    face([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], front)
    face([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]], side)
  }

  const flat = (x, y, w, d, z, c) => face([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], c)

  function rand() {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }

  function floor() {
    box(0, 0, -6, 194, 194, 6, ['#83684f', '#765f4e', '#544c40'])
    for (let y = 0; y < 194; y += 10) {
      for (let x = y % 20 ? -16 : 0; x < 194; x += 32) {
        const l = Math.max(0, x)
        const w = Math.min(194, x + 32) - l
        flat(l, y, w - 0.6, Math.min(9.5, 194 - y), 0.5, ['#d5aa75', '#e0b984', '#c79d70', '#ceab7e'][Math.floor(rand() * 4)])
        for (let j = 0; j < 3; j++) flat(l + rand() * w * 0.6, y + rand() * 8, w * 0.3, 0.7, 0.6, '#be9669')
      }
    }
    box(-2, -2, 0, 3, 196, 56, ['#f5dcad', '#d1a476', '#e5c293'])
    box(0, -2, 0, 195, 3, 56, ['#f8dca6', '#c49a76', '#987255'])
    for (let n = 1; n < 194; n += 9) {
      box(n, 0, 0, 0.7, 1.5, 15, wood)
      box(0, n, 0, 1.5, 0.7, 15, wood)
    }
    for (const z of [1, 14, 51, 55]) {
      box(0, 0, z, 194, 2, 2, wood)
      box(0, 0, z, 2, 194, 2, wood)
    }
    for (const n of [2, 64, 127, 190]) {
      box(0, n, 0, 3, 3, 55, wood)
      box(n, 0, 0, 3, 3, 55, wood)
    }
    // West wall: shift whiteboard + red/blue magnets.
    box(1, 17, 21, 3, 59, 28, dark)
    box(4, 19, 23, 1, 55, 24, ['#fcf5d6', '#e7e5c8', '#e6e6d0'])
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 2; j++) box(5, 22 + i * 10, 27 + j * 8, 1, 6, 5, [gold, mint, red][(i + j) % 3])
    }
    for (const n of [89, 105]) {
      box(1, n, 27, 3, 14, 18, dark)
      box(4, n + 1, 29, 1, 12, 14, n === 89 ? blue : red)
    }
    // Hung scoreboard with two 7-segment digits.
    box(1, 121, 23, 3, 29, 17, dark)
    box(4, 122, 24, 1, 27, 15, ['#33443b', '#36493d', '#293c34'])
    for (const [i, rows] of [[0, ['111', '101', '101', '101', '111']], [1, ['111', '001', '111', '100', '111']]]) {
      rows.forEach((r, j) =>
        [...r].forEach((v, k) => {
          if (v === '1') box(5, 144 - i * 10 - k * 2, 35 - j * 2, 1, 1.6, 1.5, gold)
        })
      )
    }
    // East wall: night ballpark viewing window.
    box(28, 1, 20, 60, 3, 30, wood)
    box(30, 4, 22, 56, 1, 26, ['#506c6e', '#456676', '#2e4650'])
    for (let i = 0; i < 25; i++) box(31 + rand() * 52, 5, 28 + rand() * 18, 1, 0.5, 1, gold)
    box(30, 5, 23, 54, 1, 6, mint)
    for (const n of [30, 48, 68, 84]) box(n, 5, 22, 2, 2, 25, wood)
    box(28, 4, 19, 61, 5, 2, wood)
    for (const n of [108, 145]) {
      box(n, 2, 18, 30, 8, 2, wood)
      for (let j = 0; j < 3; j++) {
        const x = n + j * 9 + 3
        box(x, 4, 20, 5, 4, 2, dark)
        box(x + 1, 4, 22, 3, 3, 3, gold)
        box(x - 1, 4, 25, 7, 4, 5, j === 1 ? red : gold)
      }
    }
    // Figurine shelf.
    for (const n of [117, 154]) {
      box(n, 4, 29, 1.6, 2, 3, gold)
      box(n + 4, 4, 29, 1.6, 2, 3, gold)
      box(n + 1, 6.5, 27, 1, 1, 1, dark)
      box(n + 4, 6.5, 27, 1, 1, 1, dark)
    }
    for (const n of [38, 126, 178]) {
      box(1, n, 46, 6, 9, 2, dark)
      box(4, n, 43, 4, 8, 3, gold)
      box(4, n, 42, 5, 8, 1, ['#fff4be', '#ffebad', '#ffe0a0'])
    }
  }

  function desk(x, y, w, d) {
    for (const a of [2, w - 5]) for (const b of [2, d - 4]) box(x + a, y + b, 0, 3, 3, 13, dark)
    box(x, y, 12, w, d, 3, wood)
    box(x + w - 10, y + 2, 1, 8, d - 4, 10, metal)
  }

  function monitor(x, y, w = 12, c = '#86dd94') {
    box(x + 3, y + 1, 15, 5, 4, 1, dark)
    box(x + 4, y + 1, 16, 2, 2, 3, metal)
    box(x, y, 19, w, 2, 10, dark)
    box(x + 1, y + 2, 20, w - 2, 0.35, 8, ['#203c36', '#24483b', '#285445'])
    for (let j = 0; j < 4; j++) {
      const k = (j + Math.floor(frame / 2) + Math.floor(x)) % 4
      const ink = k === 2 ? '#bcea97' : c
      box(x + 2, y + 2.5, 21 + j * 1.65, 2 + ((k * 3) % (w - 4)), 0.4, 0.8, [ink, ink, ink])
    }
  }

  function keyboard(x, y) {
    flat(x, y, 11, 4, 15.5, '#45534c')
    for (let a = 1; a < 10; a += 2) for (let b = 1; b < 4; b += 1.6) flat(x + a, y + b, 1, 1, 16, '#b3baa4')
  }

  function mug(x, y, z) {
    box(x, y, z, 3, 3, 4, ['#593e32', '#fff0cb', '#d9bc97'])
    box(x + 3, y, z + 1, 1.5, 2, 2, wood)
  }

  function plant(x, y, z = 0) {
    box(x, y, z, 8, 8, 7, red)
    for (let j = 0; j < 19; j++) {
      box(x + rand() * 9 - 2, y + rand() * 8 - 1, z + 6 + rand() * 7, 3, 3, 2 + rand() * 5, [['#9dac66', '#84965e', '#586e49'], mint][j % 2])
    }
  }

  const pattern = [
    '    aaaa    ',
    '  aaaaaaaa  ',
    ' aabbabbaaa ',
    ' aaaffffaaa ',
    ' aaffffefaa ',
    '  fffffeff  ',
    '   ffffff   ',
    '    fff     ',
    '  ccccccc   ',
    ' ccdcccccc  ',
    ' ccddcccffc ',
    ' ffdcccc ff ',
    '  dddddd    ',
    '  eeeeee    ',
    '  eeeeee    ',
    '  ee  ee    ',
    '  gg  gg    '
  ]

  function person(x, y, z, hair, coat, accent, sit = false) {
    const [u, v] = pt(x, y, z)
    const pal = { a: hair, b: accent, c: coat, d: accent, e: '#35403d', f: '#ecc39a', g: '#534637' }
    const working = sit && y > 60
    const dispatch = !sit
    const phase = (frame + Math.floor(x)) % 8
    const sway = working ? (phase < 4 ? 0 : 1) : 0
    pattern.forEach((r, j) => {
      if (sit && j === 15) return
      for (let k = 0; k < r.length; k++) {
        const s = r[k]
        if (!pal[s]) continue
        const head = dispatch && j < 8 && phase < 3 ? 1 : 0
        const move = j < 13 ? sway : 0
        if ((working || dispatch) && j >= 9 && j <= 11 && (k < 3 || k > 7)) continue
        rect(u + (k - 6) * 1.5 + move, v + (j - 17) * 1.6 + head, 1.7, 1.9, pal[s])
      }
    })
    if (working) {
      for (const side of [-1, 1]) {
        const dy = (frame + Math.floor(x) + side * 2 + 32) % 8 < 4 ? 0 : -3
        rect(u + side * 6 + sway - 1, v - 14, 4, 4, coat)
        rect(u + side * 7 + sway - 1, v - 13 + dy, 4, 3, accent)
        rect(u + side * 8 + sway - 1, v - 12 + dy, 4, 2, '#f3c292')
      }
    }
    if (dispatch) {
      const rise = phase < 4 ? 0 : 2
      rect(u - 8, v - 15, 5, 3, coat)
      rect(u - 11, v - 18 + rise, 5, 3, accent)
      rect(u - 12, v - 20 + rise, 3, 3, '#f2c69f')
      rect(u + 5, v - 14, 3, 5, accent)
    }
  }

  function chair(x, y) {
    box(x, y, 0, 7, 7, 2, dark)
    box(x + 3, y + 3, 2, 2, 2, 4, metal)
    box(x - 1, y, 6, 10, 8, 3, blue)
  }

  function pc(x, y, h, c, a) {
    flat(x - 3, y - 2, 39, 29, 0.8, '#9a825e')
    desk(x, y, 36, 13)
    monitor(x + 1, y + 1, 15)
    monitor(x + 18, y + 1, 14)
    keyboard(x + 6, y + 8)
    mug(x + 29, y + 8, 15)
    chair(x + 11, y + 17)
    person(x + 15, y + 20, 8, h, c, a, true)
  }

  function belt(x, y) {
    desk(x, y, 38, 14)
    box(x + 1, y + 2, 15, 36, 10, 2, dark)
    for (let i = 0; i < 35; i += 4) box(x + i + 1, y + 2, 17, 1, 10, 1, metal)
    for (let i = 0; i < 3; i++) box(x + 5 + i * 11, y + 4, 18, 5, 5, 5, i === 1 ? gold : mint)
    box(x + 36, y + 2, 15, 2, 2, 11, metal)
    box(x + 36, y + 2, 26, 2, 2, 4, mint)
  }

  function sofa(x, y) {
    box(x, y, 1, 34, 15, 7, wood)
    box(x, y, 8, 34, 3, 11, blue)
    for (let i = 0; i < 3; i++) box(x + 2 + i * 10, y + 4, 8, 9, 10, 3, blue)
    for (const a of [0, 32]) box(x + a, y + 1, 7, 3, 14, 7, blue)
  }

  function scene() {
    seed = floorSeed
    ctx.putImageData(floorPixels, 0, 0)
    plant(8, 9)
    desk(7, 43, 25, 13)
    monitor(10, 44, 12, '#dfaa84')
    box(27, 45, 15, 4, 4, 1, dark)
    box(28, 46, 16, 1, 1, 7, gold)
    box(26, 44, 23, 5, 5, 2, gold)
    box(27, 45, 25, 3, 3, 2, red)
    person(14, 47, 0, '#544759', '#a37262', '#d6b58a')
    // Lounge carpet, sofa, coffee machine.
    flat(105, 6, 77, 37, 1, '#837e69')
    flat(107, 8, 73, 33, 1, '#a7a485')
    sofa(116, 9)
    person(125, 18, 11, '#823e36', '#cc876c', '#b26a55', true)
    person(141, 18, 11, '#45454a', '#759994', '#597976', true)
    desk(141, 28, 20, 9)
    mug(144, 32, 15)
    mug(154, 33, 15)
    box(164, 5, 0, 14, 13, 17, wood)
    box(166, 7, 17, 9, 8, 10, dark)
    mug(167, 13, 17)
    plant(180, 13)
    pc(36, 106, '#67523b', '#638ba0', '#456477')
    pc(90, 90, '#935735', '#bc7759', '#845643')
    belt(142, 58)
    desk(145, 82, 33, 13)
    monitor(146, 83, 18)
    keyboard(149, 90)
    box(168, 85, 15, 7, 5, 5, red)
    chair(155, 99)
    person(160, 104, 8, '#404d58', '#7596a0', '#536e75', true)
    plant(9, 164)
    box(9, 133, 0, 17, 24, 15, wood)
    for (let j = 0; j < 4; j++) box(9, 135 + j * 5, 15, 12, 3, 4, [red, blue, gold, mint][j])
    box(30, 149, 0, 12, 11, 8, wood)
    box(31, 149, 8, 10, 10, 7, wood)
    flat(62, 133, 64, 35, 0.8, '#9b8c70')
    desk(69, 139, 51, 18)
    for (let i = 0; i < 7; i++) box(71 + i * 6, 140, 15, 4, 4, 2, i % 2 ? blue : red)
    for (let j = 0; j < 3; j++) box(96 + j, 148, 15 + j, 13, 6, 1, ['#fbebc8', '#cdbf99', '#b6a784'])
    const lift = frame < 5 ? [3, 2, 0, 1, 2][frame] : 3
    box(110, 143, 15 + lift, 6, 6, 2, red)
    box(111, 144, 17 + lift, 3, 3, 5, red)
    const [px, py] = pt(85, 146, 18)
    rect(px, py, 3, 9, '#5d5842')
    for (const [dx, dy, w, h] of [[-5, -7, 8, 2], [-7, -5, 2, 6], [3, -5, 2, 6], [-5, 1, 8, 2]]) rect(px + dx, py + dy, w, h, '#58685d')
    rect(px - 5, py - 5, 8, 6, '#afcabc')
    plant(177, 130)
    box(144, 151, 0, 18, 15, 9, wood)
    box(145, 153, 9, 13, 11, 7, wood)
  }

  function steam(x, y, z, index) {
    const [u, v] = pt(x, y, z)
    for (let n = 0; n < 3; n++) {
      const t = (frame / 32 + n / 3 + index * 0.2) % 1
      ctx.globalAlpha = 0.82 * (1 - t)
      const dx = Math.round(2 * Math.sin(t * 6.28 + index))
      rect(u + dx, v - t * 12, 2, 3, '#fff2d5')
      rect(u + dx + 1, v - t * 12 - 1, 2, 1, '#fff2d5')
    }
    ctx.globalAlpha = 1
  }

  seed = 45
  floor()
  floorPixels = ctx.getImageData(0, 0, W, H)
  floorSeed = seed

  const locations = [
    [51, 126, 8],
    [105, 110, 8],
    [160, 104, 8],
    [14, 47, 0],
    [111, 144, 15],
    [125, 18, 11],
    [141, 18, 11]
  ]

  // 状态指示灯配色：working 绿 / dispatch·review 金 / rest 蓝 / idle 灰
  const LAMP = {
    working: ['#86dd94', '#37765d'],
    dispatch: ['#ffe298', '#926637'],
    review: ['#ffe298', '#926637'],
    rest: ['#a0c8c7', '#4d737b'],
    idle: ['#9aa39a', '#5c655c']
  }

  function lamps(states) {
    if (!states) return
    locations.forEach((a, i) => {
      const [u, v] = pt(...a)
      const [on, off] = LAMP[states[i]] || LAMP.idle
      rect(u - 3, v - 17, 1, 3, off)
      rect(u - 1, v - 18, 1, 1, off)
      rect(u + 2, v - 17, 1, 3, off)
      rect(u - 2, v - 16, 3, 3, on)
      if (states[i] === 'working' && frame % 6 < 3) {
        rect(u - 3, v - 21, 6, 1, '#eaf5cd')
      }
    })
  }

  return {
    stations: locations.map((a) => pt(...a)),
    render(f, states) {
      frame = f
      scene()
      lamps(states)
      steam(144, 32, 20, 0)
      steam(154, 33, 20, 1)
      steam(167, 13, 22, 2)
    }
  }
}
