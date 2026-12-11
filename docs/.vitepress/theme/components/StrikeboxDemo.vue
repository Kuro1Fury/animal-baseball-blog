<script setup>
import { computed, ref } from 'vue'

const selectedX = ref(1)
const selectedY = ref(1)

const colNames = ['极内', '内角', '红中', '外角', '极外']
const rowNames = ['高吊', '偏高', '腰带', '偏低', '挖地']

const cells = []
for (let row = 0; row < 5; row++) {
  for (let col = 0; col < 5; col++) {
    const x = col - 2
    const y = 2 - row
    cells.push({
      x,
      y,
      key: `${x}_${y}`,
      isStrike: Math.abs(x) <= 1 && Math.abs(y) <= 1
    })
  }
}

function fmt(n) {
  return n > 0 ? `+${n}` : `${n}`
}

function selectCell(x, y) {
  selectedX.value = x
  selectedY.value = y
}

const activeInfo = computed(() => {
  const x = selectedX.value
  const y = selectedY.value
  const isStrike = Math.abs(x) <= 1 && Math.abs(y) <= 1
  const zoneLabel = `${colNames[x + 2]}${rowNames[2 - y]}`
  let desc = ''
  if (x === 0 && y === 0) {
    desc = '红中甜区：最易触发长打与本垒打仰角，投手通常只在抢第一颗好球或极度自信时敢投。'
  } else if (isStrike) {
    desc = '边角好球：压在好球框边缘的刁钻进垒点，不挥会被判好球，挥棒又极难咬中甜蜜点。'
  } else {
    desc = '外圈引诱球：两好球后的致命陷阱——故意投出好球框外一格，赌打者忍不住出棒挥空三振。'
  }
  return {
    coord: `落点 (${fmt(x)}, ${fmt(y)}) · ${zoneLabel}`,
    badge: isStrike ? '内圈 3×3 · 好球区' : '外圈 16 格 · 引诱坏球',
    isStrike,
    desc
  }
})
</script>

<template>
  <div class="ab-strikebox-wrap">
    <div class="ab-sz-grid" role="grid" aria-label="交互式 5×5 好球带示意图">
      <button
        v-for="cell in cells"
        :key="cell.key"
        type="button"
        class="ab-sz-cell"
        :class="{
          strike: cell.isStrike,
          active: cell.x === selectedX && cell.y === selectedY
        }"
        :title="`(${cell.x}, ${cell.y})`"
        :aria-label="`落点 (${cell.x}, ${cell.y}) ${cell.isStrike ? '好球区' : '坏球区'}`"
        :aria-pressed="cell.x === selectedX && cell.y === selectedY"
        @click="selectCell(cell.x, cell.y)"
      />
    </div>

    <div>
      <div class="ab-sz-info-title">{{ activeInfo.coord }}</div>
      <span
        class="ab-sz-info-badge"
        :class="activeInfo.isStrike ? 'is-strike' : 'is-ball'"
      >
        {{ activeInfo.badge }}
      </span>
      <p class="ab-sz-info-desc">{{ activeInfo.desc }}</p>
    </div>
  </div>
</template>
