<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { factoryState } from '../../data/factory-state.js'
import { createFactoryScene } from './factory-scene.js'

// 静态基线兜底（fetch 失败/404 时静默回退），实时数据来了就整包换血
const state = reactive(JSON.parse(JSON.stringify(factoryState)))
const canvas = ref(null)
const selected = ref(0)
const stations = ref([])
const liveMode = ref(false)
const lastLiveTime = ref('')
let scene = null
let raf = 0
let timer = 0
let lastFrame = 0

const isLocal = typeof window !== 'undefined' &&
  /^(localhost|127\.0\.0\.1|::1|0\.0\.0\.0)$/.test(window.location.hostname)
const POLL_MS = isLocal ? 5000 : 30000

const bubbles = computed(() =>
  state.stations.filter((s) => s.bubble && s.id !== 4).map((s) => {
    const anchor = stations.value[s.id]
    return { ...s, left: anchor ? (anchor[0] / 470) * 100 : 50, top: anchor ? ((anchor[1] - 30.5) / 258) * 100 : 40 }
  })
)

const lampStates = computed(() => state.stations.map((s) => s.state))

function select(id) {
  selected.value = id
}

function mergeLive(data) {
  if (!data || !Array.isArray(data.stations) || data.stations.length !== 7) return false
  state.live = true
  if (data.updatedAt) state.updatedAt = data.updatedAt
  if (data.day) state.day = data.day
  if (Array.isArray(data.metrics) && data.metrics.length) state.metrics = data.metrics
  if (Array.isArray(data.work)) state.work = data.work
  if (data.decision && typeof data.decision === 'object') state.decision = data.decision
  if (Array.isArray(data.queue) && data.queue.length) state.queue = data.queue
  if (Array.isArray(data.done) && data.done.length) state.done = data.done
  // 工位数据最后换，保证 7 个工位与 canvas 工位顺序一致
  state.stations = data.stations.map((s, i) => ({
    id: i,
    name: s.name,
    model: s.model,
    task: s.task,
    bubble: s.bubble,
    state: s.state
  }))
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  lastLiveTime.value = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  return true
}

async function fetchLive() {
  try {
    const res = await fetch(`factory-live.json?t=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) throw new Error('live-404')
    const data = await res.json()
    if (mergeLive(data)) {
      liveMode.value = true
      return
    }
    throw new Error('live-bad-data')
  } catch (e) {
    // 静默回退静态基线：不打印、不报错，胶囊切回 ○ 静态快照
    liveMode.value = false
  }
}

function onCanvasClick(event) {
  if (!scene) return
  const rect = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * 470
  const y = ((event.clientY - rect.top) / rect.height) * 258
  let best = 0
  let bestD = Infinity
  scene.stations.forEach(([u, v], i) => {
    const d = Math.hypot(u - x, v - 12 - y)
    if (d < bestD) {
      bestD = d
      best = i
    }
  })
  if (bestD < 26) select(best)
}

onMounted(() => {
  if (!canvas.value) return
  scene = createFactoryScene(canvas.value)
  stations.value = scene.stations
  scene.render(0, lampStates.value)
  fetchLive()
  timer = setInterval(fetchLive, POLL_MS)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const start = performance.now()
  let prev = -1
  const tick = (now) => {
    const frame = Math.floor((now - start) / 110) % 32
    if (frame !== prev) {
      prev = frame
      lastFrame = frame
      scene.render(frame, lampStates.value)
    }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="factory-board">
    <header class="fb-header">
      <div class="fb-title">
        <div class="fb-ball">⚾</div>
        <div>
          <h1>动物棒球 v2 · 24H 血汗研发车间</h1>
          <small>Kuro 厂长监工台 · 上次同步 {{ state.updatedAt }}</small>
        </div>
      </div>
      <div class="fb-status">
        <b class="fb-capsule" :class="{ on: liveMode }">
          <i>{{ liveMode ? '●' : '○' }}</i>{{ liveMode ? '实时直连 Orca' : '静态快照' }}<em v-if="liveMode">{{ lastLiveTime }}</em>
        </b>
        <span>{{ state.day }}</span>
      </div>
    </header>

    <section class="fb-metrics">
      <div v-for="m in state.metrics" :key="m.label" class="fb-metric">
        <label>{{ m.label }}</label>
        <strong>{{ m.value }}<em v-if="m.unit">{{ m.unit }}</em></strong>
      </div>
    </section>

    <section class="fb-layout">
      <section class="fb-panel fb-scene">
        <div class="fb-panelhead">
          <h2>研发车间剖面图</h2>
          <small>点击工位　⌖</small>
        </div>
        <div class="fb-room">
          <div class="fb-view">
            <canvas ref="canvas" width="470" height="258" @click="onCanvasClick" />
            <button
              v-for="b in bubbles"
              :key="b.id"
              class="fb-bubble"
              :class="{ on: selected === b.id }"
              :style="{ left: b.left + '%', top: b.top + '%' }"
              :title="b.name + ' · ' + b.task"
              @click="select(b.id)"
            >
              {{ b.bubble }}
            </button>
          </div>
          <div class="fb-corner"><b>● 现场</b></div>
        </div>
        <div class="fb-detail">
          <b>{{ state.stations[selected].name }}</b>　/　{{ state.stations[selected].model }}
          <span class="fb-detail-task">{{ state.stations[selected].task }}</span>
        </div>
      </section>

      <div class="fb-side">
        <section class="fb-panel fb-work">
          <div class="fb-panelhead">
            <h2>目前在做什么</h2>
            <small>工单　{{ String(state.work.length).padStart(2, '0') }}</small>
          </div>
          <button
            v-for="job in state.work"
            :key="job.id"
            class="fb-job"
            :class="{ on: selected === job.id }"
            @click="select(job.id)"
          >
            <span class="fb-row">
              <strong>{{ job.name }}</strong>
              <span class="fb-badge">{{ job.model }}</span>
              <span class="fb-task">{{ job.task }}</span>
            </span>
            <span class="fb-track"><i :style="{ width: job.progress + '%' }" /></span>
          </button>
        </section>

        <section class="fb-panel fb-next">
          <div class="fb-panelhead">
            <h2>未来要做什么</h2>
            <small>排产　{{ String(state.queue.length).padStart(2, '0') }}</small>
          </div>
          <div class="fb-decision">
            <b>{{ state.decision.title }}</b>
            <p>{{ state.decision.text }} <code>{{ state.decision.code }}</code></p>
          </div>
          <div v-for="q in state.queue" :key="q.no" class="fb-queue"><i>{{ q.no }}</i>{{ q.text }}</div>
        </section>
      </div>
    </section>

    <section class="fb-panel fb-done">
      <div class="fb-panelhead">
        <h2>今日已完成</h2>
        <small>过审入库　{{ String(state.done.length).padStart(2, '0') }}</small>
      </div>
      <div class="fb-timeline">
        <article v-for="d in state.done" :key="d.wave" class="fb-ticket">
          <span class="fb-wave">WAVE {{ d.wave }}</span>
          <span class="fb-stamp">PASS ✓</span>
          <h3>{{ d.title }}</h3>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.factory-board {
  --ink: #272d26;
  --paper: #e7e1ce;
  --panel: #f4eedc;
  --line: #394036;
  background: var(--paper);
  background-image: repeating-linear-gradient(0deg, transparent 0 3px, #50452a07 3px 4px);
  color: var(--ink);
  border: 3px solid var(--line);
  box-shadow: 3px 4px #a6a18d;
  padding: 18px 22px;
  display: grid;
  grid-template-rows: auto auto auto auto;
  gap: 12px;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}
.fb-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 3px solid #293027;
  padding-bottom: 10px;
}
.fb-title { display: flex; align-items: center; }
.fb-ball {
  width: 58px;
  height: 53px;
  display: grid;
  place-items: center;
  background: #2e382d;
  border: 3px double #a7aa91;
  margin-right: 14px;
  font-size: 34px;
}
.fb-header h1 { font-size: 30px; letter-spacing: 1px; line-height: 1.22; margin: 0; }
.fb-header small { font-family: 'SFMono-Regular', Menlo, monospace; font-size: 11px; letter-spacing: 1px; color: #51594c; }
.fb-status { display: flex; align-items: center; gap: 16px; font-size: 12px; font-weight: bold; letter-spacing: 1px; font-family: 'SFMono-Regular', Menlo, monospace; }
.fb-capsule { display: inline-flex; align-items: center; gap: 6px; background: #5a5a54; color: #e8e3d2; padding: 7px 12px; }
.fb-capsule.on { background: #254e39; color: #eaf5cd; }
.fb-capsule i { font-style: normal; color: #cfcfc4; }
.fb-capsule.on i { color: #9fe08a; animation: fb-pulse 2s infinite; }
.fb-capsule em { font-style: normal; font-weight: 600; color: #ffe298; }
@keyframes fb-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }

.fb-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  background: #242d27;
  border: 3px solid #384136;
  box-shadow: inset 0 1px #827d69, 0 3px #a29b83;
  color: #eee4c9;
}
.fb-metric { padding: 5px 21px; border-right: 1px solid #636856; background-image: radial-gradient(#c7d3b214 1px, transparent 1px); background-size: 4px 4px; }
.fb-metric:last-child { border: 0; }
.fb-metric label { font-size: 13px; font-weight: 650; color: #d7dac8; letter-spacing: 2px; }
.fb-metric strong { display: block; font: bold 32px/1.2 Menlo, monospace; color: #eeb96d; letter-spacing: 1px; }
.fb-metric em { font: 600 13px 'PingFang SC'; margin-left: 6px; }
.fb-metric:nth-child(4) strong { color: #acd992; }

.fb-layout { display: grid; grid-template-columns: minmax(0, 2.05fr) minmax(0, 1fr); gap: 14px; align-items: stretch; }
.fb-panel { border: 2px solid var(--line); box-shadow: 2px 3px #a6a18d; background: var(--panel); min-width: 0; }
.fb-panelhead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  height: 39px;
  background: #d6d1bd;
  background-image: linear-gradient(0deg, #736f5510, transparent 65%);
  border-bottom: 2px solid var(--line);
}
.fb-panelhead h2 { font-size: 19px; letter-spacing: 0.5px; margin: 0; }
.fb-panelhead small { font-size: 12px; color: #51594c; letter-spacing: 1px; font-family: 'SFMono-Regular', Menlo, monospace; }

.fb-scene { display: grid; grid-template-rows: 39px auto auto; }
.fb-room { position: relative; padding: 10px; }
.fb-view { position: relative; aspect-ratio: 470 / 258; background: #2b2b26; }
.fb-view canvas { width: 100%; height: 100%; display: block; image-rendering: pixelated; cursor: pointer; }
.fb-corner { position: absolute; right: 16px; top: 14px; z-index: 1; pointer-events: none; font-family: Menlo, monospace; }
.fb-corner b { font-size: 12px; color: #f0ead3; background: #2b2b26cc; padding: 2px 6px; }
.fb-bubble {
  position: absolute;
  transform: translate(-50%, -100%);
  font: 650 12px 'PingFang SC';
  color: #342f26;
  white-space: nowrap;
  background: #fff3d2;
  padding: 3px 7px;
  border: 2px solid #413a2d;
  border-radius: 5px;
  box-shadow: 2px 2px #413a2d;
  cursor: pointer;
  transition: background-color .35s ease;
}
.fb-bubble::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 8px;
  height: 8px;
  background: inherit;
  border: solid #413a2d;
  border-width: 0 2px 2px 0;
  transform: translateX(-50%) rotate(45deg);
}
.fb-bubble.on { background: #ffda8d; }
.fb-bubble:hover { filter: brightness(1.07); }
.fb-detail {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  padding: 0 14px 12px;
  font-family: 'SFMono-Regular', Menlo, monospace;
  color: #3d4739;
}
.fb-detail-task { margin-left: auto; font-family: 'PingFang SC'; font-weight: 650; }

.fb-side { display: grid; grid-template-rows: 1fr 1fr; gap: 14px; min-width: 0; }
.fb-work { display: grid; grid-template-rows: 39px repeat(3, 1fr); padding-bottom: 5px; }
.fb-job {
  appearance: none;
  display: grid;
  align-content: center;
  gap: 9px;
  text-align: left;
  color: inherit;
  font: inherit;
  margin: 7px 10px 1px;
  padding: 8px 13px 9px;
  border: 1px solid #abb09b;
  border-left: 5px solid #82977d;
  box-shadow: 1px 2px #bebda7;
  background: #eee9d7;
  cursor: pointer;
}
.fb-job.on { background: #f5e2b9; border-left-color: #b87e36; }
.fb-row { display: flex; align-items: center; }
.fb-row strong { font-size: 16px; }
.fb-badge { margin-left: 8px; padding: 3px 7px; border: 1px solid #a4ab95; color: #4a5848; font-family: 'SFMono-Regular', Menlo, monospace; font-size: 12px; }
.fb-task { margin-left: auto; font-size: 15px; font-weight: 650; }
.fb-track { height: 8px; background: #d0cebb; border: 1px solid #c3c4ae; }
.fb-track i { display: block; height: 100%; background: repeating-linear-gradient(90deg, #648565 0 11px, transparent 11px 14px); }

.fb-next { display: flex; flex-direction: column; }
.fb-decision { border: 1px solid #c2a573; border-left: 5px solid #b86837; margin: 13px 12px 9px; padding: 9px 12px; }
.fb-decision b { font-size: 13px; }
.fb-decision p { margin: 4px 0 0; font-size: 15px; }
.fb-decision code { font-family: Menlo, monospace; background: #e7dcc0; padding: 1px 4px; }
.fb-queue { display: flex; align-items: center; font-size: 15px; padding: 5px 13px; }
.fb-queue i { font-family: Menlo, monospace; color: #89917c; font-size: 12px; margin-right: 9px; font-style: normal; }

.fb-done { padding-bottom: 10px; }
.fb-timeline { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 12px; padding: 8px 11px; }
.fb-ticket {
  position: relative;
  min-width: 0;
  padding: 10px 14px;
  background: #efe9d4;
  background-image: repeating-linear-gradient(0deg, transparent 0 3px, #5e593308 3px 4px);
  border: 1px solid #b9b49c;
  box-shadow: 1px 2px #c2bfa7;
}
.fb-wave { font-family: Menlo, monospace; font-size: 12px; letter-spacing: 1px; }
.fb-ticket h3 { margin: 8px 0 0; font-size: 17px; line-height: 1.35; }
.fb-stamp {
  position: absolute;
  right: 12px;
  top: 10px;
  font-family: Menlo, monospace;
  font-size: 12px;
  border: 3px double #8d4a3b;
  color: #8d4a3b;
  padding: 0 4px;
  transform: rotate(-6deg);
}

/* ------- mobile (<900px): single column, no horizontal overflow ------- */
@media (max-width: 900px) {
  .factory-board { padding: 12px; border-width: 2px; }
  .fb-header { flex-direction: column; align-items: flex-start; gap: 8px; }
  .fb-title { min-width: 0; width: 100%; }
  .fb-title > div { min-width: 0; }
  .fb-header h1 { font-size: 20px; white-space: normal; overflow-wrap: anywhere; }
  .fb-ball { width: 44px; height: 41px; font-size: 26px; margin-right: 10px; flex: 0 0 auto; }
  .fb-status { width: 100%; justify-content: space-between; flex-wrap: wrap; gap: 6px; }
  .fb-capsule { white-space: normal; flex-wrap: wrap; row-gap: 2px; }
  .fb-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fb-metric { min-width: 0; padding: 5px 10px; }
  .fb-metric label { letter-spacing: 1px; font-size: 11px; }
  .fb-metric strong { font-size: 22px; }
  .fb-metric em { font-size: 11px; }
  .fb-layout { grid-template-columns: 1fr; }
  .fb-side { grid-template-rows: auto auto; }
  .fb-detail { flex-wrap: wrap; font-size: 12px; }
  .fb-detail-task { margin-left: 0; width: 100%; }
  .fb-bubble { font-size: 10px; padding: 2px 5px; border-width: 1px; box-shadow: 1px 1px #413a2d; }
  .fb-row { flex-wrap: wrap; gap: 4px; }
  .fb-badge { font-size: 11px; }
  .fb-task { margin-left: 0; width: 100%; font-size: 13px; }
  .fb-timeline { grid-template-columns: 1fr; }
  .fb-ticket h3 { font-size: 15px; }
}
</style>
