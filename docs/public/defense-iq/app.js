import { court, startPos, dist } from './court.js'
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
  const themes = [
    'PFP 投手补位',
    '双杀',
    '安打中继',
    '长打双中继',
    '短打轮转',
    '高飞回传',
    '双盗与封杀决策',
  ]
  const duties = { FIELD: '接球', HOLD_BASE: '守垒', BACKUP: '护球', COVER_BASE: '补位', CUTOFF: '中继' }
  const bases = ['1B', '2B', '3B', 'HOME'],
    labels = ['一垒', '二垒', '三垒', '本垒']
  const date = new Date(),
    daily = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000) % 24
  let done = new Set()
  try {
    done = new Set(
      JSON.parse(localStorage.getItem('diq24') || '[]').filter((id) => Object.hasOwn(classic, id)),
    )
  } catch {}
  const params = new URLSearchParams(location.search)
  let idx = questions.findIndex((q) => q.id === params.get('q')),
    free = Object.hasOwn(matrix, params.get('m'))
  if (idx < 0) idx = daily
  let [out, mask, zone, type] = (free ? params.get('m') : '1:1:2:0').split(':').map(Number)
  let me = Math.max(0, positions.indexOf(params.get('p'))),
    kb = false,
    guide = true,
    stage = 'setup',
    result,
    attempt,
    runner,
    flight,
    phaseTime = 0,
    last = 0,
    raf,
    toastTimer
  const down = new Set(),
    key = () => [out, mask, zone, type].join(':'),
    role = () => pool[q().roles[me]],
    q = () => (free ? matrix[key()] : questions[idx])
  const field = court(document.querySelector('canvas'), geometry, positions, draw)
  const baseName = (b) => labels[bases.indexOf(b)]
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
    return `<button data-a="${a}" class="${on ? 'on ' : ''}${cls}" ${dis ? 'disabled' : ''} ${on ? 'aria-pressed="true"' : ''}>${text}</button>`
  }
  const row = (a, b) => `<div class="row">${a}${b}</div>`
  const grid = (a, list, active, n = list.length, disabled = () => false) =>
    `<div class="grid" style="--n:${n}">${list.map((t, i) => btn(a + i, t, typeof active === 'function' ? active(i) : i === active, disabled(i))).join('')}</div>`
  const coach = (text) =>
    `<div class="coach"><img src="img/owl.webp" alt="猫头鹰教练"><div>${text}</div></div>`
  const switcher = () =>
    `<div class="step">${btn('prev', '← 上一位')}<span>${me + 1} / 9</span>${btn('next', '下一位 →')}</div>`
  const demoButton = () => btn('demo', '<b>▶</b>　看 AI 演示', false, false, 'primary')
  function list() {
    let html =
      row('<h2>经典训练</h2>', `<span>已完成　${done.size} / 24</span>`) +
      '<div class="progress">' +
      questions.map((t) => `<i class="${done.has(t.id) ? 'done' : ''}"></i>`).join('') +
      '</div>' +
      btn(
        'c' + daily,
        `<strong>★ 今日一题</strong> ${questions[daily].title} <span>→</span>`,
        false,
        false,
        'today',
      )
    Object.entries(
      questions.reduce((o, t) => {
        ;(o[t.category] ??= []).push(t)
        return o
      }, {}),
    ).forEach(([, group], i) => {
      html += `<div class="group"><span>${themes[i]}</span><div class="pairs">${group
        .map((t) => {
          let j = questions.indexOf(t)
          return btn('c' + j, `<em>${done.has(t.id) ? '✓' : t.id.slice(-2)}</em>${t.title}`, idx === j)
        })
        .join('')}</div></div>`
    })
    return html
  }
  function matrixControls() {
    return (
      row('<h2>自由练习</h2>', '<small>648 局面 × 9 守位</small>') +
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
      grid('t', types, type, 5, (i) => !matrix[[out, mask, zone, i].join(':')]) +
      '<small>' +
      (zone > 4 ? '外野无法触击。' : '平飞安打和深远长打的首次控球点在外野。') +
      '</small><hr>' +
      coach(`${situation()}<br>${ballText()}，你是${names[me]}。开球后往哪里跑？`) +
      switcher()
    )
  }
  function review() {
    let r = role(),
      tried = result?.pos === me,
      choices = r.acceptable_throws
    let title = tried
      ? { optimal: '★ 最优解！', safe_alt: '✓ 稳健正解！', miss: '✗ 再复盘一次' }[result.grade]
      : '战术复盘'
    let reason =
      tried && result.grade === 'miss'
        ? result.move
          ? '你选择了' + baseName(result.base) + '，再看看传球顺序。'
          : '跑位超出到位圈，沿高亮路线再试一次。'
        : ''
    let why = r.why_lines.join('')
    if (r.why_lines.length === 1) {
      const alternative = choices.find((v) => v.grade === 'optimal' && v.why !== why)
      why +=
        ' ' +
        (alternative?.why ||
          (choices.length ? '首选目标是' + baseName(r.optimal_throw) + '。' : '这次无需主动传球。'))
    }
    return (
      row('<h3>' + (free ? '自由全矩阵' : q().title) + '</h3>', '<small>' + situation() + '</small>') +
      '<div class="badge ' +
      (tried ? result.grade : '') +
      '">' +
      title +
      '</div>' +
      '<h2>' +
      names[me] +
      ' · ' +
      duties[r.duty] +
      '</h2>' +
      coach(reason + why) +
      '<div class="explain">' +
      choices
        .map(
          (c) =>
            `<p class="${c.grade === 'safe_alt' ? 'alt' : ''}"><b>${baseName(c.target)}　${c.label}${tried && result.base === c.target ? ' ✓' : ''}</b>${c.why}</p>`,
        )
        .join('') +
      '</div>' +
      (r.alt_valid_note ? '<small>常见变体 · ' + r.alt_valid_note + '</small>' : '') +
      '<hr>' +
      row('<h3>同球换 9 守位</h3>', '<small>Q / E</small>') +
      switcher() +
      '<div class="step">' +
      demoButton() +
      (tried ? btn('share', '分享本题战绩') : '') +
      '</div>'
    )
  }
  function render() {
    const setup = stage === 'setup',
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
    $('player').innerHTML =
      `<b>${positions[me]}　${names[me]}</b><br><small>${setup ? '点头像换守位' : throwing ? '✓ 跑位到位' : demo ? 'AI 联动演示' : reviewing ? '战术复盘' : '跑位练习'}</small>`
    $('situation').innerHTML = `<strong>${ballText()}</strong><br><small>${situation()}</small>`
    $('legend').innerHTML =
      reviewing || demo
        ? '金色 · 击球<br>青色 · 传球<br>虚线 · 跑位<br>橙色 · 护球' + (demo ? '<br>红点 · 跑者' : '')
        : setup
          ? (free ? '点扇区改球路' : '经典 ' + q().id.slice(-2) + ' / 24') + '<br>Q / E 换守位'
          : throwing
            ? '点目标垒包<br>或按 1–4'
            : kb
              ? 'WASD 移动<br>Enter 交卷'
              : '点击跑位点'
    action.innerHTML = setup
      ? btn('play', '▶　开球练习', false, false, 'primary') +
        btn('demo', '看 AI 演示') +
        btn('next', '换守位 →')
      : reviewing
        ? btn('play', '再练一次', false, false, 'primary') +
          btn('advance', '下一题 →') +
          btn('reset', '返回选题')
        : demo
          ? btn('review', '结束演示 · 看复盘', false, false, 'primary') + btn('reset', '返回选题')
          : throwing
            ? bases.map((b, i) => btn('a' + i, i + 1 + ' ' + labels[i])).join('') + btn('reset', '返回')
            : '<span>' +
              (stage === 'flight' ? '观察球路…' : kb ? 'WASD / 方向键跑位' : '点击球场，选择跑位点') +
              '</span>' +
              (kb ? btn('submit', '交卷', false, stage === 'flight') : '') +
              btn('reset', '返回选题')
    if (setup) panel.innerHTML = free ? matrixControls() : list()
    else if (reviewing) panel.innerHTML = review()
    else
      panel.innerHTML =
        row(
          '<h2>' +
            (demo ? '九人联动演示' : throwing ? '✓ 到位！传向哪一垒？' : guide ? '引导模式' : '考场模式') +
            '</h2>',
          btn('reset', '退出'),
        ) +
        '<h3>' +
        ballText() +
        '　' +
        situation() +
        '</h3>' +
        coach(
          demo
            ? q()
                .primary_chain.map((p) => names[positions.indexOf(p)])
                .join(' → ') +
                '<br>' +
                role().why_lines.join('')
            : throwing
              ? '选择最终目标垒。中继可以截传，也可以放行。'
              : guide
                ? role().why_lines[0]
                : '先判断谁接球，再决定你去哪里。',
        ) +
        (demo
          ? '<p id="playback"></p>'
          : '<p>' +
            (kb
              ? '用 WASD 或方向键移动，进入到位范围自动确认。按 Enter 也可原地交卷。'
              : '先点跑位点。如有传球任务，再点球场上的垒包。') +
            '</p>') +
        '<hr>' +
        switcher() +
        '<small>Q / E 换守位　·　Esc 返回选题</small>'
    draw()
  }
  function reset() {
    stage = 'setup'
    result = attempt = null
    down.clear()
    render()
  }
  function change(i) {
    me = (i + 9) % 9
    if (stage === 'review') render()
    else if (stage === 'demo') start(true)
    else reset()
  }
  function start(demo = false) {
    if (innerWidth <= 930) scrollTo(0, 0)
    if (!demo) {
      result = attempt = null
    }
    runner = startPos[me].slice()
    down.clear()
    stage = demo ? 'demo' : 'flight'
    phaseTime = last = performance.now()
    flight = q().ball_type === '双盗' ? 300 : /高飞|长打/.test(q().ball_type) ? 1350 : 850
    render()
  }
  function answer(base) {
    let r = role(),
      move = dist(runner, r.target_pos) <= r.radius_m
    if (move && r.acceptable_throws.length && !base) {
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
    result = { grade, base, move, pos: me }
    attempt = runner.slice()
    if (!free && grade !== 'miss') {
      done.add(q().id)
      try {
        localStorage.setItem('diq24', JSON.stringify([...done]))
      } catch {
        toast('浏览器未允许保存，进度仅本次有效')
      }
    }
    stage = 'review'
    render()
  }
  async function share() {
    const link = new URL(location.pathname, location.origin)
    link.searchParams.set(free ? 'm' : 'q', free ? key() : q().id)
    link.searchParams.set('p', positions[me])
    const text = `⚾ 动物棒球·守备思维${free ? '自由练习' : idx === daily ? '今日一题' : q().title}：${situation()}，${ballText()}（${positions[me]} ${names[me]}）${{ optimal: '★ 最优解！', safe_alt: '✓ 稳健正解！', miss: '再复盘一次！' }[result.grade]}
${free ? '' : questions.map((t) => (done.has(t.id) ? '🟩' : '⬜')).join('') + ' ' + done.size + '/24\n'}来测你的棒球球商 → ${link}`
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
    if (['matrix', 'classic'].includes(a)) free = a === 'matrix'
    else if (['guide', 'exam'].includes(a)) {
      guide = a === 'guide'
      render()
      return
    } else if (['keys', 'mouse'].includes(a)) {
      kb = a === 'keys'
      down.clear()
      render()
      return
    } else if (a === 'next' || a === 'prev') return change(me + (a === 'next' ? 1 : -1))
    else if (a === 'play' || a === 'demo') return start(a === 'demo')
    else if (a === 'share') return share()
    else if (a === 'review') {
      stage = 'review'
      render()
      return
    } else if (a === 'submit') {
      if (stage === 'run') answer()
      return
    } else if (a === 'advance') {
      if (free) {
        let j = legal_pairs.findIndex((p) => p.zone === zone && p.type === type)
        ;({ zone, type } = legal_pairs[(j + 1) % legal_pairs.length])
      } else idx = (idx + 1) % 24
    } else if (a !== 'reset')
      switch (a[0]) {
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
          return answer(bases[i])
      }
    reset()
  })
  field.canvas.addEventListener('click', (e) => {
    let p = field.point(e)
    if (stage === 'setup') {
      let j = field.pick(p, me)
      if (j >= 0) return change(j)
      let i = field.sector(p)
      if (free && i >= 0) setZone(i)
    } else if (stage === 'run' && !kb) {
      runner = p
      answer()
    } else if (stage === 'throw') {
      // Keep the lower edge of the home target above the catcher's sticker.
      let b = bases.find((b) => (b !== 'HOME' || p[1] <= 4.2) && dist(p, geometry.anchors[b]) < field.hit())
      if (b) answer(b)
      else toast('请选择一、二、三垒或本垒')
    }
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
    if (stage === 'throw' && /^[1-4]$/.test(k)) answer(bases[+k - 1])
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
      stage = 'run'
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
      if (dist(runner, role().target_pos) <= role().radius_m) return answer()
    }
    const status = field.paint({
      q: q(),
      roles: q().roles.map((i) => pool[i]),
      zone: free ? zone : -1,
      me,
      stage,
      guide,
      runner,
      attempt: result?.pos === me ? attempt : null,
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
    if (!['setup', 'review'].includes(stage)) raf = requestAnimationFrame(draw)
  }
  render()
}
