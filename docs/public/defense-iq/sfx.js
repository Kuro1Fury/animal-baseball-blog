// Short synthesized cues. No media files or network requests.
const SOUND_ON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.8L12 18V6L7.8 9.5H4Z" fill="currentColor"/><path d="M15.2 8.6a4.8 4.8 0 0 1 0 6.8M17.9 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
const SOUND_OFF = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.8L12 18V6L7.8 9.5H4Z" fill="currentColor"/><path d="m15.5 9 5 6m0-6-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
export function createAudio(button) {
  let ctx,
    master,
    noise,
    muted = false,
    lastTick = -1,
    active = new Set()
  try {
    muted = localStorage.getItem('diqMuted') === '1'
  } catch {}
  function display() {
    button.innerHTML = muted ? SOUND_OFF : SOUND_ON
    button.title = muted ? '开启音效' : '静音'
    button.setAttribute('aria-label', button.title)
    button.setAttribute('aria-pressed', String(muted))
  }
  function unlock(e) {
    if (!e.isTrusted || muted || !window.AudioContext) return
    try {
      if (!ctx) {
        ctx = new AudioContext()
        master = ctx.createGain()
        master.gain.value = 0.38
        master.connect(ctx.destination)
        noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
        const a = noise.getChannelData(0)
        for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    } catch {}
  }
  function stop() {
    for (const src of active)
      try {
        src.stop()
      } catch {}
    active.clear()
  }
  function voice(hz, duration, level, delay = 0, type = 'sine', end = hz) {
    const t = ctx.currentTime + delay
    const envelope = ctx.createGain()
    const src = type === 'noise' ? ctx.createBufferSource() : ctx.createOscillator()
    if (type === 'noise') {
      src.buffer = noise
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.Q.value = 0.85
      filter.frequency.setValueAtTime(hz, t)
      filter.frequency.exponentialRampToValueAtTime(end, t + duration)
      src.connect(filter).connect(envelope)
    } else {
      src.type = type
      src.frequency.setValueAtTime(hz, t)
      src.frequency.exponentialRampToValueAtTime(end, t + duration)
      src.connect(envelope)
    }
    envelope.gain.setValueAtTime(0.0001, t)
    envelope.gain.linearRampToValueAtTime(level, t + Math.min(0.05 * duration, 0.008))
    envelope.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    envelope.connect(master)
    active.add(src)
    src.onended = () => {
      active.delete(src)
      envelope.disconnect()
    }
    src.start(t)
    src.stop(t + duration + 0.01)
  }
  function play(cue, delay = 0) {
    if (!ctx || !master || muted) return
    switch (cue) {
      case 'tick':
        if (ctx.currentTime - lastTick < 0.055) return
        lastTick = ctx.currentTime
        voice(960, 0.052, 0.11, 0, 'triangle', 660)
        voice(1740, 0.036, 0.043)
        break
      case 'crack':
        voice(2350, 0.13, 0.55, delay, 'noise', 1100)
        voice(680, 0.085, 0.33, delay, 'triangle', 270)
        voice(232, 0.14, 0.22, delay, 'sine', 137)
        break
      case 'bounce':
        voice(240, 0.095, 0.13, delay, 'triangle', 85)
        voice(670, 0.08, 0.1, delay, 'noise')
        break
      case 'wind':
        voice(770, 0.84, 0.083, delay, 'noise', 2200)
        break
      case 'pop':
        voice(194, 0.14, 0.26, delay, 'sine', 74)
        voice(1280, 0.118, 0.32, delay, 'noise', 420)
        break
      case 'throw':
        voice(610, 0.34, 0.19, delay, 'noise', 2400)
        break
      case 'optimal':
      case 'safe_alt':
        ;(cue === 'optimal' ? [523.25, 659.25, 783.99] : [392, 523.25]).forEach((f, i) => {
          voice(f, 0.55, 0.156, delay + i * 0.094)
          voice(f * 2, 0.31, 0.047, delay + i * 0.094)
        })
        break
      case 'miss':
        voice(185, 0.31, 0.182, delay, 'sine', 122)
        break
    }
  }
  function pitch(family, ms) {
    stop()
    if (family === 'steal') return
    play('crack', 0.095)
    if (family === 'ground') for (const f of [0.36, 0.64]) play('bounce', 0.095 + (f * (ms - 95)) / 1000)
    if (family === 'fly' || family === 'deep') play('wind', 0.19)
  }
  function relay(count, first, span) {
    play('pop', first)
    for (let i = 0; i < count; i++) {
      play('throw', first + span * i + 0.04)
      play('pop', first + span * (i + 1))
    }
  }
  display()
  for (const event of ['pointerdown', 'keydown', 'click']) addEventListener(event, unlock, true)
  button.addEventListener('click', (e) => {
    muted = !muted
    if (muted) stop()
    else {
      unlock(e)
      play('tick')
    }
    try {
      localStorage.setItem('diqMuted', muted ? '1' : '0')
    } catch {}
    display()
  })
  return { play, stop, pitch, relay }
}
