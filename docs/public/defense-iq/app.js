import { makeGrid, matchPlan, selectPlan, resolveAction } from './zones.js'
import { createAudio } from './sfx.js'
import { court, starting, dist, animals, kind, revealMs } from './court.js'
// Icons share the same six trajectory families as the canvas renderer.
const tracks = {
  ground: ['滚地', 'M3 24Q11 -8 20 24Q27 3 33 24Q38 12 42 24', 42, 24],
  fly: ['高飞', 'M3 25Q20 -19 43 24', 43, 24],
  liner: ['平飞', 'M3 22L43 8M14 23L32 17M5 15L24 9', 43, 8],
  deep: ['长打', 'M2 24Q18 -9 42 15L32 24M45 5V26', 32, 24],
  bunt: ['触击', 'M4 24Q10 7 17 24L28 24M21 5L19 11M28 10L24 14', 28, 24],
  steal: ['双盗', 'M4 14L21 4L18 13M21 4L11 3M22 26L40 15L37 24M40 15L30 14', null, null],
}
function trajectory(type) {
  const family = kind(type),
    [label, path, x, y] = tracks[family]
  return `<svg class="trajectory" data-kind="${family}" viewBox="0 0 49 31" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><title>${label}</title><path d="${path}"/>${
    x ? `<circle cx="${x}" cy="${y}" r="4.1" fill="var(--gold)" stroke-width="1.9"/>` : ''
  }</svg>`
}
function scorebug(q) {
  const runners = q.bases.map((b, i) => (b ? ['一', '二', '三'][i] : '')).join('')
  const label = q.outs + ' 出局，' + (runners ? runners + '垒有人' : '空垒')
  return `<svg class="scorebug" role="img" aria-label="${label}" viewBox="0 0 99 42" fill="none" stroke="currentColor" stroke-width="1.8"><title>${label}</title>
 ${q.bases
   .map(
     (b, i) =>
       `<path data-base="${i + 1}" transform="translate(${44 - 16 * i} ${
         i === 1 ? 12 : 28
       })" d="M0 -10 L10 0 0 10 -10 0Z" fill="${b ? '#ffcc4d' : 'none'}"/>`,
   )
   .join('')}
 <text x="78" y="16" fill="currentColor" text-anchor="middle" stroke="none" font-size="12" font-weight="850" letter-spacing="1">OUT</text>
 ${[0, 1]
   .map((i) => `<circle cx="${70 + i * 16}" cy="29" r="5.8" fill="${q.outs > i ? '#ff694a' : 'none'}"/>`)
   .join('')}</svg>`
}
const $ = (id) => document.getElementById(id),
  panel = $('panel'),
  action = $('action')
const book = await fetch('rules.json')
  .then((r) => r.json())
  .catch(() => {
    panel.innerHTML = '规则加载失败，请检查网络后刷新页面。'
  })
if (book) init(book)
function init({ positions, geometry, pool, classic, matrix, legal_pairs, zones, types }) {
  const questions = Object.values(classic),
    names = ['投手', '捕手', '一垒手', '二垒手', '三垒手', '游击手', '左外野手', '中外野手', '右外野手']
  const themes = ['补垒', '双杀', '中继', '双中继', '短打', '高飞', '临场决策']
  const categories = [...new Set(questions.map((t) => t.category))]
  const duties = {
    FIELD: '接球',
    HOLD_BASE: '守垒',
    BACKUP: '传球后援（护球）',
    COVER_BASE: '补垒',
    SUPPORT: '接应',
    CUTOFF: '截传位（可放行）',
  }
  const bases = ['1B', '2B', '3B', 'HOME'],
    labels = ['一垒', '二垒', '三垒', '本垒']
  const date = new Date(),
    daily = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000) % 24
  let practiced = {}
  try {
    practiced = JSON.parse(localStorage.getItem('diq6') || '{}') || {}
  } catch {}
  const done = new Set(questions.filter((q) => practiced[q.id]?.length === 9).map((q) => q.id))
  const params = new URLSearchParams(location.search)
  let idx = questions.findIndex((q) => q.id === params.get('q')),
    free = Object.hasOwn(matrix, params.get('m'))
  if (idx < 0) idx = daily
  let [out, mask, zone, type] = (free ? params.get('m') : '1:1:2:0').split(':').map(Number)
  let me = Math.max(0, positions.indexOf(params.get('p'))),
    kb = false,
    guide = false,
    stage = 'setup',
    result,
    replayState,
    attempt,
    runner,
    flight,
    phaseTime = 0,
    last = 0,
    raf,
    toastTimer
  let active = null,
    call = 0,
    locked = false
  const down = new Set(),
    key = () => [out, mask, zone, type].join(':'),
    role = () => pool[q().roles[me]],
    root = () => (free ? matrix[key()] : questions[idx]),
    q = () => active || root(),
    practiceKey = () => (free ? key() : q().id),
    marks = () => positions.map((p, i) => (practiced[practiceKey()]?.includes(i) ? '✓' : '') + p).join(' '),
    situationBrief = () =>
      !locked && q().id === 'DIQ-18' && !['throw', 'review', 'demo'].includes(stage)
        ? '默认 Wheel 轮转，中外野手首传未到。也可按常规或延迟接管跑位，选定后全队联动。'
        : q().brief,
    callPanel = () =>
      '<div class="brief"><b>跑者动态 / 队规</b>　' +
      situationBrief() +
      (root().variants.length
        ? '<div class="calls">' +
          [root(), ...root().variants].map((v, i) => btn('v' + i, v.name, i === call)).join('') +
          '</div>'
        : '') +
      '<small>已练守位　' +
      marks() +
      '</small></div>'
  function clearPlan() {
    active = null
    call = 0
    locked = false
  }
  const sound = createAudio($('sound'))
  const phone = matchMedia('(max-width: 768px)')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let all = false,
    hover = -1,
    pointer = null,
    sequence,
    needsIntro = true
  let gridFor = null,
    tactics
  function gridNow() {
    if (gridFor !== q()) {
      gridFor = q()
      tactics = makeGrid(geometry.anchors, q())
    }
    return tactics
  }
  // Draw without replacement. Check the seam between bags and equivalent
  // matrix/classic situations as well as the immediately preceding selection.
  function bag(items) {
    const source = [...items]
    let deck = []
    return function draw(avoid) {
      if (!deck.length) {
        deck = [...source]
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[deck[i], deck[j]] = [deck[j], deck[i]]
        }
      }
      if (avoid?.(deck.at(-1))) {
        const i = deck.findIndex((x) => !avoid(x))
        if (i < 0) {
          // A corresponding play may have just appeared in the other pool.
          deck = []
          return draw(avoid)
        }
        ;[deck[i], deck[deck.length - 1]] = [deck.at(-1), deck[i]]
      }
      return deck.pop()
    }
  }
  let session = null
  function begin(full) {
    session = {
      full,
      correct: 0,
      pos: me,
      origin: { free, idx, me, out, mask, zone, type, guide },
      classic: bag(questions.keys()),
      matrix: bag(Object.keys(matrix)),
      source: bag([true, true, true, false]),
      position: bag(positions.keys()),
    }
    advance()
  }
  function leave() {
    if (!session) return
    ;({ free, idx, me, out, mask, zone, type, guide } = session.origin)
    session = null
    needsIntro = free
  }
  function advance() {
    if (!session) clearPlan()
    if (session) {
      const lastPlay = q()
      const same = (t) =>
        t.outs === lastPlay.outs &&
        String(t.bases) === String(lastPlay.bases) &&
        t.ball_zone === lastPlay.ball_zone &&
        kind(t.ball_type) === kind(lastPlay.ball_type)
      free = session.full ? session.source() : session.origin.free
      if (free) {
        const next = session.matrix((k) => same(matrix[k]))
        ;[out, mask, zone, type] = next.split(':').map(Number)
      } else idx = session.classic((i) => same(questions[i]))
      if (session.full) {
        session.pos = session.position((i) => i === session.pos)
        guide = false
      }
      me = session.pos
    } else if (free) {
      const j = legal_pairs.findIndex((p) => p.zone === zone && p.type === type)
      ;({ zone, type } = legal_pairs[(j + 1) % legal_pairs.length])
    } else idx = (idx + 1) % questions.length
    serve()
  }
  function serve() {
    if (session) clearPlan()
    cancelIntro()
    if (innerWidth <= 930) scrollTo(0, 0)
    sound.stop()
    needsIntro = all = false
    result = attempt = null
    down.clear()
    stage = 'intro'
    render()
    announce(() => start())
  }
  function cancelIntro() {
    if (sequence) {
      sequence.cancel()
      sequence = null
    }
    $('intro').hidden = true
    $('intro').replaceChildren()
  }
  function announce(complete) {
    cancelIntro()
    sound.play('tick')
    if (motion.matches) {
      complete?.()
      return
    }
    const overlay = $('intro')
    const assignment = session?.full
      ? `<b class="assignment"><img src="img/${animals[me]}.webp" alt="">本球守位：${positions[me]} ${names[me]}</b>`
      : ''
    overlay.innerHTML = `<div class="plate">${assignment}<span>${trajectory(
      q().ball_type,
    )}${ballText()}</span><div style="width:100%;display:grid;justify-items:center">${scorebug(
      q(),
    )}</div><strong>${situation()}</strong></div>`
    overlay.hidden = false
    const src = overlay.querySelector('.scorebug'),
      dest = $('situation').querySelector('.scorebug')
    const b = src.getBoundingClientRect(),
      a = dest.getBoundingClientRect()
    // Move the SVG itself to its exact HUD bounds as the surrounding card dissolves.
    const x = a.left + a.width / 2 - b.left - b.width / 2,
      y = a.top + a.height / 2 - b.top - b.height / 2
    const flight = src.cloneNode(true)
    src.style.visibility = 'hidden'
    flight.classList.add('flying')
    Object.assign(flight.style, {
      width: b.width + 'px',
      height: b.height + 'px',
      left: b.left - overlay.getBoundingClientRect().left + 'px',
      top: b.top - overlay.getBoundingClientRect().top + 'px',
      right: 'auto',
      bottom: 'auto',
      margin: '0',
    })
    overlay.append(flight)
    overlay.firstChild.animate(
      [
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(.84)' },
      ],
      { delay: 1000, duration: 280, fill: 'forwards' },
    )
    const animation = flight.animate(
      [{ transform: 'none' }, { transform: `translate(${x}px,${y}px) scale(${a.width / b.width})` }],
      { delay: 1000, duration: 650, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' },
    )
    sequence = animation
    animation.onfinish = () => {
      if (sequence !== animation) return
      sequence = null
      overlay.hidden = true
      overlay.replaceChildren()
      complete?.()
    }
  }
  function setHover(point) {
    let region = point ? gridNow().locate(point) : -1
    if (region !== hover && region >= 0) sound.play('tick')
    hover = region
    const tip = $('zoneTip')
    tip.hidden = hover < 0
    if (tip.hidden) return
    const text = gridNow().cells[hover].name
    if (text !== tip.textContent) tip.textContent = text
    const [x, y] = field.screen(point),
      w = tip.offsetWidth / 2 + 3
    const right = field.canvas.clientWidth
    if (right < 550) {
      tip.style.left = w + 3 + 'px'
      tip.style.top = field.canvas.clientHeight - 12 + 'px'
      return
    }
    const offset = w + 53
    const side = x < right / 2 ? -1 : 1
    let u = x + side * offset
    if (u < w || u > right - w) u = x - side * offset
    tip.style.left = Math.max(w, Math.min(right - w, u)) + 'px'
    tip.style.top = Math.max(40, Math.min(field.canvas.clientHeight - 3, y + 7)) + 'px'
  }
  const field = court(document.querySelector('canvas'), geometry, positions, draw)
  const actions = {
    HOLD: '持球',
    PASS: '放行',
    STOP: '截停',
    RESET: '常规回内野',
    P: '交投手',
    FAKE: '假二传三',
  }
  const baseName = (b) => actions[b] || labels[bases.indexOf(b)]
  function actionKeys() {
    const r = role()
    if (q().ball_type === '双盗') return ['HOLD', 'P', 'FAKE', 'PASS', 'STOP']
    if (r.duty === 'CUTOFF') return ['PASS', 'STOP']
    if (kind(q().ball_type) === 'fly') return ['HOLD', 'RESET']
    return ['HOLD']
  }
  function throwButtons() {
    const self =
      q().field === '3B' && positions[me] === '3B' && q().ball_type === '滚地' && q().bases[0] && q().bases[1]
    return (
      [...bases, ...actionKeys()]
        .map((b, i) =>
          btn(
            'a' + i,
            i + 1 + ' ' + (self && b === '3B' ? '自踩三垒' : baseName(b)),
            guide && b === role().optimal_throw,
          ),
        )
        .join('') + btn('reset', '返回')
    )
  }
  const situation = () =>
    q().outs +
    ' 出局 · ' +
    ['空垒', '一垒有人', '二垒有人', '一二垒有人', '三垒有人', '一三垒有人', '二三垒有人', '满垒'][
      q().bases.reduce((n, v, i) => n + (v << i), 0)
    ]
  const ballText = () => (q().ball_type === '双盗' ? '双盗' : q().ball_zone + ' · ' + q().ball_type)
  function toast(t) {
    clearTimeout(toastTimer)
    $('toast').textContent = t
    toastTimer = setTimeout(() => ($('toast').textContent = ''), 2400)
  }
  function btn(a, text, on = false, dis = false, cls = '') {
    return `<button data-a="${a}" class="${on ? 'on ' : ''}${cls}" ${dis ? 'disabled' : ''} ${
      on ? 'aria-pressed="true"' : ''
    }>${text}</button>`
  }
  const row = (a, b) => `<div class="row">${a}${b}</div>`
  const shuffleIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.2c2 0 3.4 1 4.4 2.8l2.8 4.4c1 1.8 2.4 2.8 4.4 2.8H21"/><path d="m18 4 3 3-3 3"/><path d="M3 17h3.2c2 0 3.4-1 4.4-2.8l2.8-4.4c1-1.8 2.4-2.8 4.4-2.8H21"/><path d="m18 14 3 3-3 3"/></svg>'
  const diceIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.15" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none"/></svg>'
  const grid = (a, list, active, n = list.length, disabled = () => false) =>
    `<div class="grid" style="--n:${n}">${list
      .map((t, i) => btn(a + i, t, typeof active === 'function' ? active(i) : i === active, disabled(i)))
      .join('')}</div>`
  const coach = (text) =>
    `<div class="coach"><img src="img/owl.webp" alt="猫头鹰教练"><div>${text}</div></div>`
  const switcher = () =>
    `<div class="step">${btn('prev', '← 上一位')}<span>${me + 1} / 9</span>${btn('next', '下一位 →')}</div>`
  const demoButton = () => btn('demo', '▶ AI 完整演示', false, false, 'primary')
  const summary = () =>
    `<div class="summary">${scorebug(q())}<span>${trajectory(q().ball_type)}${ballText()}</span></div>`
  function quick(today = false) {
    return `<div class="quick">${today ? btn('daily', '★ 今日一题', false, false, 'today') : ''}${btn(
      'random',
      `${shuffleIcon} 持续随机`,
    )}${btn('challenge', `${diceIcon} 全随机挑战`)}</div>`
  }
  function list() {
    const category = q().category
    const progress = `<div class="progress">${questions
      .map((t) => `<i class="${done.has(t.id) ? 'done' : ''}"></i>`)
      .join('')}</div>`
    const shortcuts = quick(true)
    const filters = `<div class="filters">${themes
      .map((t, i) => btn('f' + i, t, categories[i] === category))
      .join('')}</div>`
    const cards = questions
      .map((t, i) =>
        t.category === category
          ? btn(
              'c' + i,
              `<span class="title"><em>${done.has(t.id) ? '✓' : t.id.slice(-2)}</em>${
                t.title
              }</span><span class="glyphs">${scorebug(t)}<span>${trajectory(t.ball_type)}<small>${
                tracks[kind(t.ball_type)][0]
              }</small></span></span>`,
              i === idx,
            )
          : '',
      )
      .join('')
    return (
      row(`<strong>九位全练 ${done.size} / 24</strong>`, progress) +
      shortcuts +
      filters +
      `<div class="cards">${cards}</div>`
    )
  }
  function matrixControls() {
    return (
      row('<h2>自由练习</h2>', scorebug(q())) +
      grid('o', ['0 出局', '1 出局', '2 出局'], out) +
      grid(
        'b',
        labels
          .slice(0, 3)
          .map((s, i) => s + ' ' + bases[i] + '　<b>' + ((mask >> i) & 1 ? '✓' : '◇') + '</b>'),
        (i) => (mask >> i) & 1,
      ) +
      '<hr>' +
      row('<h3>击球方向</h3>', '<small>也可直接点球场扇区</small>') +
      grid('z', zones, zone, 4) +
      '<h3>球态</h3>' +
      grid(
        't',
        types.map((t) => trajectory(t) + t),
        type,
        5,
        (i) => !matrix[[out, mask, zone, i].join(':')],
      ) +
      '<small>' +
      (zone > 4 ? '外野无法触击。' : '平飞安打和深远长打的首次控球点在外野。') +
      '</small><hr>' +
      row('<small>648 局面 × 9 守位</small>', '<small>点头像或用 Q / E 换守位</small>') +
      quick()
    )
  }
  function review() {
    let r = role(),
      tried = result?.pos === me,
      choices = r.acceptable_throws
    let title = tried
      ? { optimal: '★ 本题首选！', safe_alt: '✓ 条件成立可选！', miss: '✗ 再复盘一次' }[result.grade]
      : '战术复盘'
    let reason =
      tried && result.grade === 'miss'
        ? result.move
          ? '你选择了' + baseName(result.base) + '，再看看传球顺序。'
          : '跑位区选偏了，沿高亮路线再试一次。'
        : ''
    let why = r.why_lines.join('')
    if (!choices.length && r.duty !== 'FIELD') why += ' 这次无需主动传球。'
    return (
      summary() +
      '<div class="badge ' +
      (tried ? result.grade : '') +
      '">' +
      title +
      '</div>' +
      '<h2>' +
      names[me] +
      ' · ' +
      (r.duty === 'CUTOFF' && kind(q().ball_type) === 'deep'
        ? '接力传球'
        : r.backup_at && dist(r.backup_at, q().ball_landing_pos) < 0.01
          ? '接球后援'
          : duties[r.duty]) +
      '</h2>' +
      coach(reason + why + q().info) +
      '<small>实际触球　' +
      q()
        .touches.map((p, i) => p + (!i && q().self_touch ? '（自踩三垒）' : ''))
        .join(' → ') +
      (q().alignment.length ? '　站线　' + q().alignment.join(' / ') : '') +
      '</small>' +
      '<div class="explain">' +
      choices
        .map(
          (c) =>
            `<p class="${c.grade === 'safe_alt' ? 'alt' : ''}"><b>${baseName(c.target)}　${c.label}${
              tried && result.base === c.target ? ' ✓' : ''
            }</b>${c.why}</p>`,
        )
        .join('') +
      '</div>' +
      (r.alt_valid_note ? '<small>常见变体 · ' + r.alt_valid_note + '</small>' : '') +
      '<hr>' +
      row('<h3>同球换 9 守位</h3>', '<small>Q / E</small>') +
      '<small>已练守位　' +
      marks() +
      '</small>' +
      switcher() +
      '<div class="step">' +
      btn('replay', '↻ 重播动画') +
      demoButton() +
      (tried ? btn('share', '分享本题战绩') : '') +
      '</div>'
    )
  }
  function render() {
    cancelAim()
    const previous = panel.dataset.stage
    const intro = stage === 'intro',
      setup = stage === 'setup',
      reviewing = stage === 'review',
      demo = stage === 'demo',
      throwing = stage === 'throw'
    for (const [id, v] of Object.entries({
      matrix: free,
      classic: !free,
      keys: kb,
      mouse: !kb,
      guide,
      exam: !guide,
    })) {
      $(id).classList.toggle('on', v)
      $(id).setAttribute('aria-pressed', v)
    }
    $('lines').hidden = !reviewing
    $('lines').classList.toggle('on', all)
    $('lines').setAttribute('aria-pressed', String(all))
    if (stage !== 'run' || !kb) {
      pointer = null
      setHover(null)
    }
    const player = positions[me] + '　' + names[me]
    const number = free ? '自由' : q().id.slice(-2) + ' / 24'
    $('player').innerHTML = `<span class="number">${number}</span><b>${player}</b>${
      setup ? btn('next', player, false, false, 'cycle') : ''
    }<br><small>${
      setup
        ? '点头像换守位'
        : throwing
          ? '✓ 跑位到位'
          : demo
            ? 'AI 联动演示'
            : reviewing
              ? '战术复盘'
              : '跑位练习'
    }</small>`
    $('situation').innerHTML = `<strong>${trajectory(q().ball_type)}${ballText()}</strong>${scorebug(q())}`
    $('legend').innerHTML =
      reviewing || demo
        ? '金色 · 击球<br>青色 · 传球<br>虚线 · 跑位<br>橙线 · 护球' +
          (demo
            ? '<br>橙点 · 跑者'
            : result?.pos === me
              ? (result.move ? '<br>圆点 · 作答' : '<br>红叉 · 作答') + (result.base ? '<br>菱形 · 选垒' : '')
              : '')
        : setup
          ? (free ? '点扇区改球路' : '经典 ' + q().id.slice(-2) + ' / 24') + '<br>Q / E 换守位'
          : stage === 'flight'
            ? '观察球路'
            : throwing
              ? '选垒或动作<br>按对应数字'
              : kb
                ? 'WASD 移动<br>Enter 交卷'
                : '点击跑位点'
    const deciding = stage === 'run' || throwing
    if (deciding)
      $('legend').innerHTML = '<span class="offenseKey">橙点 · 跑者</span><br>' + $('legend').innerHTML
    if (phone.matches && setup) $('legend').textContent = free ? '点扇区改球路' : '点头像换守位'
    if (phone.matches && throwing) $('legend').innerHTML = '<span class="offenseKey">橙点 · 跑者</span><br>点垒包或按钮'
    $('legend').hidden = intro || stage === 'flight'
    action.classList.toggle('targets', throwing)
    action.innerHTML = intro
      ? btn('skip', '▶　立即开球', false, false, 'primary') + btn('reset', '返回选题')
      : setup
        ? btn('play', '▶　开球练习', false, false, 'primary') +
          btn('demo', '看 AI 演示') +
          btn('next', '换守位 →')
        : reviewing
          ? btn('advance', '下一题 →', false, false, 'primary') +
            (session ? '' : btn('play', '再练一次')) +
            btn('reset', '返回选题')
          : demo
            ? btn('review', '结束演示 · 看复盘', false, false, 'primary') + btn('reset', '返回选题')
            : throwing
              ? throwButtons()
              : '<span>' +
                (stage === 'flight' ? '观察球路…' : kb ? 'WASD / 方向键跑位' : phone.matches ? '轻点跑位，或拖动微调后松手' : '点击球场，选择跑位点') +
                '</span>' +
                (kb ? btn('submit', '交卷', false, stage === 'flight') : '') +
                btn('reset', '返回选题')
    panel.className =
      'panel ' + (setup ? (free ? 'config' : 'classic') : reviewing ? 'review' : demo ? 'demo' : 'question')
    panel.dataset.stage = stage
    if (setup) panel.innerHTML = (free ? matrixControls() : list()) + callPanel()
    else if (reviewing) panel.innerHTML = review()
    else if (demo)
      panel.innerHTML =
        summary() +
        row('<h2>九人联动演示</h2>', btn('reset', '退出')) +
        coach(
          q()
            .touches.map((p) => names[positions.indexOf(p)])
            .join(' → ') +
            (q().self_touch ? '（三垒手先自踩三垒）' : '') +
            '<br>' +
            role().why_lines.join(''),
        ) +
        '<p id="playback"></p>' +
        switcher()
    else {
      const prompt = intro
        ? '看清局面，准备开球'
        : throwing
          ? '下一步处理哪一垒？也可选择动作'
          : stage === 'flight'
            ? q().ball_type === '双盗'
              ? '跑者起跑，你去哪里？'
              : '球已打出，你去哪里？'
            : kb
              ? '移动到你的守备位置'
              : '点击你的目标跑位点'
      const portrait = `<div class="identity"><div><img src="img/${animals[me]}.webp" alt="${names[me]}"></div><b>${positions[me]}　${names[me]}</b></div>`
      panel.innerHTML =
        summary() +
        `<div class="quiz">${portrait}<h2>${prompt}</h2></div>` +
        (guide ? coach(role().why_lines.join('')) : '')
    }
    if (!setup)
      panel.insertAdjacentHTML(
        'beforeend',
        '<div class="brief"><b>跑者动态 / 队规 · ' +
          q().name +
          '</b>　' +
          situationBrief() +
          ((reviewing || demo) && q().decision ? ' ' + q().decision : '') +
          '</div>',
      )
    if (deciding)
      panel
        .querySelector('.summary .scorebug')
        .insertAdjacentHTML(
          'afterend',
          btn('reflight', q().ball_type === '双盗' ? '↻ 重看双盗' : '↻ 重放球路'),
        )
    if (session) {
      const status = session.full ? '全随机 · 随机守位' : '持续随机 · 固定 ' + positions[session.pos]
      panel.insertAdjacentHTML(
        'afterbegin',
        `<div id="streak" data-play="${free ? key() : q().id}" data-pos="${
          positions[session.pos]
        }"><strong>${status} · <b>连对 ${session.correct}</b></strong>${btn('exit', '退出随机')}</div>`,
      )
    }
    if (phone.matches && previous !== stage && (throwing || reviewing || stage === 'run')) {
      // Reveal the entire choice group on short screens, including multi-row throws.
      action.scrollIntoView({ block: 'nearest' })
    }
    draw()
  }
  function relay(duration, full = false) {
    const count = q().touches.length - 1
    const span = full ? 0.98 : 0.66 / Math.max(1, count + Number(!!q().self_touch))
    if (count) sound.relay(count, duration + (q().self_touch ? span : 0), span)
  }
  function reveal(switching = false) {
    all = false
    if (!switching) relay(0.61)
    stage = 'review'
    last = phaseTime = performance.now() - (switching ? 3100 : 0)
    render()
  }
  function reset(keep = false) {
    if (!keep || session) clearPlan()
    replayState = null
    leave()
    cancelIntro()
    sound.stop()
    all = false
    stage = 'setup'
    result = attempt = null
    down.clear()
    render()
  }
  function change(i) {
    if (session && stage !== 'review' && stage !== 'demo') return
    me = (i + 9) % 9
    if (stage === 'review') {
      sound.stop()
      reveal(true)
    } else if (stage === 'demo') start(true)
    else reset(stage === 'setup')
  }
  function start(demo = false, repeat = false) {
    replayState = repeat ? { stage, runner } : null
    if (innerWidth <= 930) scrollTo(0, 0)
    cancelIntro()
    if (free && stage === 'setup' && needsIntro && !demo) {
      return serve()
    }
    if (!demo) {
      if (!repeat) active = selectPlan(root(), call)
      result = attempt = null
    }
    runner = starting(q())[me].slice()
    down.clear()
    stage = demo ? 'demo' : 'flight'
    phaseTime = last = performance.now()
    flight = { steal: 1000, ground: 1050, fly: 1850, liner: 790, bunt: 1150, deep: 1780 }[kind(q().ball_type)]
    sound.pitch(kind(q().ball_type), flight + (demo ? 620 : 0))
    if (demo) relay((flight + 820) / 1000, true)
    render()
  }
  function answer(base) {
    const plan = matchPlan(root(), q(), me, runner, gridNow(), pool, locked || !!base)
    if (plan) {
      active = plan
      call = Math.max(0, root().variants.findIndex((v) => v.roles === plan.roles) + 1)
    }
    const r = role(),
      move = !!plan
    if (move && r.acceptable_throws.length && !base) {
      sound.play('pop')
      stage = 'throw'
      down.clear()
      render()
      return
    }
    let grade = move
      ? r.acceptable_throws.length
        ? r.acceptable_throws.find((c) => c.target === base)?.grade || 'miss'
        : 'optimal'
      : 'miss'
    if (grade !== 'miss' && base) active = resolveAction(q(), positions[me], base)
    sound.play(grade, base ? 0.11 : 0)
    if (session) session.correct = grade === 'miss' ? 0 : session.correct + 1
    result = { grade, base, move, pos: me }
    attempt = runner.slice()
    if (grade !== 'miss') {
      const learned = (practiced[practiceKey()] ||= [])
      if (!learned.includes(me)) learned.push(me)
      if (!free && learned.length === 9) done.add(q().id)
      try {
        localStorage.setItem('diq6', JSON.stringify(practiced))
      } catch {
        toast('浏览器未允许保存，进度仅本次有效')
      }
    }
    reveal()
  }
  async function share() {
    const link = new URL(location.pathname, location.origin)
    link.searchParams.set(free ? 'm' : 'q', free ? key() : q().id)
    link.searchParams.set('p', positions[me])
    const text = `⚾ 动物棒球·守备思维${
      free ? '自由练习' : idx === daily ? '今日一题' : q().title
    }：${situation()}，${ballText()}（${positions[me]} ${names[me]}）${
      { optimal: '★ 本题首选！', safe_alt: '✓ 条件成立可选！', miss: '再复盘一次！' }[result.grade]
    }
${
  free ? '' : questions.map((t) => (done.has(t.id) ? '🟩' : '⬜')).join('') + ' ' + done.size + '/24\n'
}来测你的棒球球商 → ${link}`
    try {
      await navigator.clipboard.writeText(text)
      toast('战绩已复制')
    } catch {
      const area = document.createElement('textarea')
      area.readOnly = true
      area.value = text
      panel.append(area)
      area.select()
      if (document.execCommand('copy')) {
        area.remove()
        toast('战绩已复制')
      } else toast('请手动复制已选中的战绩')
    }
  }
  function setZone(i) {
    needsIntro = true
    zone = i
    if (!matrix[key()]) {
      type = legal_pairs.find((v) => v.zone === i).type
      toast('该方向不支持原球态，已切换为' + types[type])
    }
    reset()
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button')
    if (!el) return
    const a = el.id || el.dataset.a,
      i = Number(a.slice(1))
    if (a === 'sound') return
    if (a[0] === 'v' && stage === 'setup') {
      call = i
      locked = true
      active = selectPlan(root(), i)
      render()
      return
    }
    if (a === 'lines') {
      all = !all
      render()
      return
    }
    if (a === 'random' || a === 'challenge') return begin(a === 'challenge')
    if (a === 'advance') return advance()
    if (a === 'reflight') return start(false, true)
    if (a === 'skip') return start()
    if (a === 'exit') return reset()
    if (['matrix', 'classic'].includes(a)) {
      leave()
      free = a === 'matrix'
      needsIntro = free
    } else if (['guide', 'exam'].includes(a)) {
      if (stage !== 'intro') cancelIntro()
      guide = a === 'guide'
      render()
      return
    } else if (['keys', 'mouse'].includes(a)) {
      if (stage !== 'intro') cancelIntro()
      kb = a === 'keys'
      down.clear()
      render()
      return
    } else if (a === 'next' || a === 'prev') return change(me + (a === 'next' ? 1 : -1))
    else if (a === 'play' || a === 'demo') return start(a === 'demo')
    else if (a === 'share') return share()
    else if (a === 'daily') idx = daily
    else if (a === 'review' || a === 'replay') {
      if (phone.matches) $('field').scrollIntoView({ block: 'nearest' })
      sound.stop()
      reveal()
      return
    } else if (a === 'submit') {
      if (stage === 'run') answer()
      return
    } else if (a !== 'reset')
      switch (a[0]) {
        case 'f':
          if (q().category !== categories[i]) idx = questions.findIndex((t) => t.category === categories[i])
          break
        case 'c':
          idx = i
          if (innerWidth <= 930) scrollTo(0, 0)
          break
        case 'o':
          out = i
          break
        case 'b':
          mask ^= 1 << i
          break
        case 'z':
          return setZone(i)
        case 't':
          type = i
          break
        case 'a':
          if (stage === 'throw') return answer([...bases, ...actionKeys()][i])
      }
    reset()
    if (free && /^[obt]\d$/.test(a)) needsIntro = true
    if (a === 'daily' || /^[fc]\d+$/.test(a)) {
      needsIntro = false
      if (innerWidth <= 930) scrollTo(0, 0)
      announce()
    }
  })
  const canvas = field.canvas,
    aim = $('aim'),
    lens = aim.querySelector('canvas'),
    context = lens.getContext('2d')

  let aiming = null, handledTouch = false
  function cancelAim() {
    if (aiming === null) return
    aiming = null
    aim.hidden = true
    pointer = null
    setHover(null)
  }
  function throwAt(p, touch) {
    // Keep the lower edge of the home target above the catcher's sticker.
    return bases.find((b) => (b !== 'HOME' || p[1] <= 4.2) && dist(p, geometry.anchors[b]) < field.hit(touch))
  }
  function aimAt(e) {
    const p = field.point(e)
    if (stage === 'throw') {
      const base = throwAt(p, true)
      return base ? geometry.anchors[base] : p
    }
    // Only snap bag duties within the same visible bag cell. Backup depth,
    // cutoff lanes and catch points always use the original finger position.
    if (role().bag && !role().backup_at) {
      const grid = gridNow()
      const cell = grid.locate(p)
      const bag = bases.find((b) => cell >= 0 && grid.locate(geometry.anchors[b]) === cell)
      if (bag) return geometry.anchors[bag]
    }
    return p
  }
  function preview(e) {
    pointer = aimAt(e)
    const base = stage === 'throw' && throwAt(pointer, true)
    if (stage === 'run') setHover(pointer)
    $('zoneTip').hidden = true
    aim.querySelector('span').textContent = stage === 'throw'
      ? (base ? '传向' + baseName(base) : '移到垒包')
      : (gridNow().cells[hover]?.name || '区域外')
    const [x, y] = field.screen(pointer)
    const box = canvas.getBoundingClientRect()
    // A 2× loupe follows the finger. Flip below it near the top of the viewport.
    aim.hidden = false
    const half = aim.offsetWidth / 2
    aim.style.left = Math.max(half, Math.min(box.width - half, x)) + 'px'
    aim.style.top = (box.top + y >= aim.offsetHeight + 46 ? y - aim.offsetHeight - 42 : y + 46) + 'px'
    const dx = canvas.width / box.width, dy = canvas.height / box.height
    context.clearRect(0, 0, lens.width, lens.height)
    context.drawImage(canvas, (x - 30) * dx, (y - 22.5) * dy, 60 * dx, 45 * dy, 0, 0, lens.width, lens.height)
  }
  function choose(p, touch) {
    if (stage === 'intro') return start()
    if (stage === 'setup') {
      cancelIntro()
      const j = field.pick(p, me, q(), touch)
      if (j >= 0) return change(j)
      const i = field.sector(p)
      if (free && i >= 0) setZone(i)
    } else if (stage === 'run' && !kb) {
      runner = p
      answer()
    } else if (stage === 'throw') {
      const b = throwAt(p, touch)
      if (b) answer(b)
      else toast('请选择一、二、三垒或本垒')
    }
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) return
    handledTouch = e.pointerType === 'touch' && stage !== 'setup' && stage !== 'intro'
    const canAim = (stage === 'run' && !kb) || stage === 'throw'
    if (!handledTouch || !canAim) return
    aiming = e.pointerId
    canvas.setPointerCapture(aiming)
    preview(e)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId === aiming) return preview(e)
    if (aiming === null && e.pointerType !== 'touch' && stage === 'run' && !kb) {
      pointer = field.point(e)
      setHover(pointer)
    }
  })
  canvas.addEventListener('pointerup', (e) => {
    if (e.pointerId !== aiming) return
    const p = aimAt(e)
    const box = canvas.getBoundingClientRect()
    cancelAim()
    if (e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom)
      choose(p, true)
  })
  for (const event of ['pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(event, (e) => {
      if (e.pointerId === aiming) cancelAim()
    })
  }
  addEventListener('blur', cancelAim)
  canvas.addEventListener('pointerleave', () => {
    if (!kb && aiming === null) {
      pointer = null
      setHover(null)
    }
  })
  canvas.addEventListener('click', (e) => {
    // Never let the compatibility click answer the next step as well.
    if (!handledTouch) choose(field.point(e), e.pointerType === 'touch')
  })
  const dirs = ['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright']
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'TEXTAREA') return
    let k = e.key.toLowerCase()
    if (kb && dirs.includes(k)) {
      e.preventDefault()
      down.add(k)
      return
    }
    if (k === ' ' || k === 'enter') {
      e.preventDefault()
      if (e.repeat) return
      if (stage === 'intro') return start()
      if (e.target.matches('button:focus-visible') && e.target.dataset.a && !kb && e.key === 'Enter') {
        e.target.click()
        return
      }
      if (stage === 'setup' || stage === 'review') start(stage === 'review')
      else if (kb && stage === 'run') answer()
      return
    }
    if (e.repeat) return
    if (k === 'escape') reset()
    if (k === 'q' || k === 'e') change(me + (k === 'q' ? -1 : 1))
    if (stage === 'throw' && /^[1-9]$/.test(k)) {
      const action = [...bases, ...actionKeys()][+k - 1]
      if (action) answer(action)
    }
  })
  addEventListener('keyup', (e) => down.delete(e.key.toLowerCase()))
  addEventListener('blur', () => down.clear())
  function draw() {
    cancelAnimationFrame(raf)
    let now = performance.now(),
      elapsed = now - phaseTime,
      dt = Math.min(0.04, (now - last) / 1000)
    last = now
    if (stage === 'flight' && elapsed >= flight) {
      if (replayState) {
        ;({ stage, runner } = replayState)
        replayState = null
      } else stage = 'run'
      render()
      return
    }
    if (stage === 'run' && kb) {
      const held = (i) => Number(down.has(dirs[i]) || down.has(dirs[i + 4]))
      let x = held(3) - held(1),
        y = held(2) - held(0),
        speed = (dt * 12) / (Math.hypot(x, y) || 1)
      runner = [
        Math.min(35, Math.max(-35, runner[0] + x * speed)),
        Math.max(-59, Math.min(6, runner[1] + y * speed)),
      ]
      // Enter submits explicitly, so passing through another valid lineup cannot lock it.
    }
    if (stage === 'run' && kb) setHover(runner)
    const status = field.paint({
      grid: stage === 'run' ? gridNow() : null,
      hover,
      all,
      reduced: motion.matches,
      moveCorrect: result?.move,
      q: q(),
      roles: guide || stage === 'demo' || stage === 'review' ? q().roles.map((i) => pool[i]) : [],
      zone: free ? zone : -1,
      me,
      stage: stage === 'intro' ? 'setup' : stage,
      guide,
      runner,
      attempt: result?.pos === me ? attempt : null,
      chosen: result?.pos === me ? result.base : null,
      elapsed,
      flight,
      now,
    })
    if (stage === 'demo') {
      if (!status) {
        stage = 'review'
        render()
        return
      }
      if ($('playback').textContent !== status) $('playback').textContent = status
    }
    const revealing = stage === 'review' && elapsed < revealMs
    if (panel.dataset.revealing !== String(revealing)) panel.dataset.revealing = String(revealing)
    if (stage === 'review' ? elapsed < 3000 : stage !== 'setup' || !motion.matches)
      raf = requestAnimationFrame(draw)
  }
  render()
}
