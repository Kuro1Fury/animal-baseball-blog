<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { animals, stadiums, crafts } from './tunicData.js'

const device = ref('keyboard')
const emblems = [
  { id: 'trophy_gold', name: '总冠军杯' }, { id: 'medal_gold', name: '金牌' }, { id: 'medal_silver', name: '银牌' },
  { id: 'medal_bronze', name: '铜牌' }, { id: 'crest_splash_hit', name: '落海水花' }, { id: 'crest_wall_rob', name: '墙上摘星' }
]
const controls = {
  keyboard: [
    { title: '通用 / 局内辅助', rows: [
      { label: '暂停 / 键位图', keys: 'Esc / P / H' },
      { label: '静音 / 音乐', keys: 'M / B' },
      { label: '镜头（短按标准·长按广角）', keys: 'V' },
      { label: '4v4 八席切换', keys: 'F4 / -' },
      { label: '自动 / 手动接球', keys: 'C' }
    ]},
    { title: '投球与准备', rows: [
      { label: '投打瞄准', keys: 'W A S D / 方向键' },
      { label: '首次选球 / 球种盲选', keys: '1 2 3 4 / F' },
      { label: '投手技能', keys: 'Shift / E' },
      { label: '经典起表 / 两模式出手', keys: 'J / K' },
      { label: '牵制（假牵 / 真牵）', keys: '方向+ I / 方向+ K' }
    ]},
    { title: '打击', rows: [
      { label: '瞄准', keys: 'W A S D / 方向键' },
      { label: '打者技能', keys: 'Shift / E' },
      { label: '经典强打 / 巧打', keys: 'J+K / J+I' },
      { label: '经典触击', keys: 'I / K' },
      { label: '现代挥棒 / 强打 / 触击', keys: 'K / J+K / I' },
      { label: '猎豹盗垒', keys: 'O' }
    ]},
    { title: '跑垒与夹杀', rows: [
      { label: '进垒', keys: 'W / ↑ / U' },
      { label: '投前离垒 / 盗垒', keys: 'U / O' },
      { label: '回最近安全垒', keys: 'S / ↓' },
      { label: '跑垒技能', keys: 'E' },
      { label: '扑垒 / 折返自动加速', keys: 'J+K / 自动' }
    ]},
    { title: '守备与传球', rows: [
      { label: '追球 / 切换野手', keys: 'W A S D / J' },
      { label: '守备技能', keys: 'E' },
      { label: '经典接球方向（右/高/左/地滚）', keys: '1 / 2 / 3 / 4' },
      { label: '四垒直传（一/二/三/本）', keys: '1 / 2 / 3 / 4' },
      { label: '经典准备 / 全力传球 / 下抛', keys: 'J / K / E+I' },
      { label: '回传投手 / 登板', keys: 'I' }
    ]}
  ],
  gamepad: [
    { title: '通用 / 局内辅助', rows: [
      { label: '暂停', keys: '+' },
      { label: '镜头（短按标准·长按广角）', keys: 'R3 / L3' }
    ]},
    { title: '投球与准备', rows: [
      { label: '投打瞄准', keys: '左摇杆' },
      { label: '首次选球 / 球种盲选', keys: 'A / B / X / Y' },
      { label: '投手技能', keys: 'L' },
      { label: '经典起表 / 两模式出手', keys: 'ZL / ZR' },
      { label: '牵制（假牵 / 真牵）', keys: '方向 + R / 方向 + ZR' }
    ]},
    { title: '打击', rows: [
      { label: '瞄准', keys: '左摇杆' },
      { label: '打者技能', keys: 'L' },
      { label: '经典强打 / 巧打', keys: 'ZL+ZR / ZL+R' },
      { label: '经典触击', keys: 'R / ZR' },
      { label: '现代挥棒 / 强打 / 触击', keys: 'ZR / ZL+ZR / R' },
      { label: '猎豹盗垒', keys: 'Y' }
    ]},
    { title: '跑垒与夹杀', rows: [
      { label: '进垒', keys: 'R' },
      { label: '投前离垒 / 盗垒', keys: 'R / Y' },
      { label: '回最近安全垒', keys: '下 + R' },
      { label: '跑垒技能', keys: 'L' },
      { label: '扑垒 / 折返自动加速', keys: 'ZL+ZR / 自动' }
    ]},
    { title: '守备与传球', rows: [
      { label: '追球 / 切换野手', keys: '左摇杆 / ZL' },
      { label: '守备技能', keys: 'L' },
      { label: '经典接球方向（右/高/左/地滚）', keys: 'A / X / Y / B' },
      { label: '四垒直传（一/二/三/本）', keys: 'A / X / Y / B' },
      { label: '经典准备 / 全力传球 / 下抛', keys: 'ZL / ZR / L+R' },
      { label: '回传投手 / 登板', keys: 'R' }
    ]}
  ]
}
const activeGroups = computed(() => controls[device.value])
const keyTokens = (keys) => String(keys).split(/\s+\/\s+/)
const badges = ['first_hit','ten_hits','double','triple','homer','moon','strikeout','streak','thirty_k','pitches','rotation','shutout','fly','great','dive','twin','caught','wall','five','zoo','skill','skills','power','trial','extra','games','slam','steal','walkoff','win']
</script>

<template>
  <div class="t25-page">
    <header class="t25-page-head">
      <span class="t25-kicker">Player Manual · 玩家手册</span>
      <h1 class="t25-h1">像一本手办说明书，<em>翻两页就能上场。</em></h1>
      <p class="t25-lead">14 只动物 T2.5 贴纸图鉴、6 座球场真机 Metal 卡片、单设备纯净键位速查。数值与完整旧版手册随时可查。</p>
      <div class="t25-chips" style="margin-top:18px">
        <a class="t25-chip" href="#manual-animals">14 动物图鉴</a>
        <a class="t25-chip" href="#manual-stadiums">6 座球场</a>
        <a class="t25-chip" href="#manual-craft">操作巧思</a>
        <a class="t25-chip" href="#manual-controls">键位速查</a>
        <a class="t25-chip" href="#manual-badges">成就徽章</a>
        <a class="t25-chip t25-chip--terra" :href="withBase('/guide/player-manual-legacy')">完整旧版手册（含数值表）↗</a>
      </div>
    </header>

    <section class="t25-section" id="manual-animals">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">14 只动物 · T2.5 贴纸图鉴</span>
          <h2 class="t25-h2" style="margin-top:10px">看贴纸，懂技能。</h2>
          <p class="t25-p" style="margin-top:8px">每只动物一句定位 + 一句技能；守位按 9 人制排列，九局内可随时用 L 放主动技。</p>
        </div>
      </div>
      <div class="t25-grid cols-4">
        <article v-for="a in animals" :key="a.id" class="t25-animal">
          <div class="t25-animal-art" style="height:170px"><img :src="withBase('/images/t25/portraits/home/' + a.id + '.png')" :alt="'T2.5 ' + a.name + '贴纸'" loading="lazy" style="max-height:154px"></div>
          <div class="t25-animal-top"><span class="t25-animal-name">{{ a.name }} <span class="t25-small">{{ a.en }}</span></span><span class="t25-tag">{{ a.pos }}</span></div>
          <div class="t25-chips"><span class="t25-chip">{{ a.role }}</span></div>
          <p class="t25-animal-skill"><b>{{ a.skill }}</b> — {{ a.desc }}</p>
        </article>
      </div>
    </section>

    <section class="t25-section" id="manual-stadiums">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">6 座球场 · 真机 Metal</span>
          <h2 class="t25-h2" style="margin-top:10px">选场地，也选天气。</h2>
          <p class="t25-p" style="margin-top:8px">冰是场地、雪是天气；晴 / 雨 / 雪可叠加任意球场，雪每两个半局扩张一次。</p>
        </div>
      </div>
      <div class="t25-grid cols-3">
        <article v-for="s in stadiums" :key="s.id" class="t25-stadium">
          <TunicShot
            :src="withBase('/images/metal/stadiums/' + s.id + '.png')"
            :full="withBase('/images/metal/stadiums/' + s.id + '.png')"
            :title="s.name + ' · 真机 Metal 实拍 640×360'"
            :desc="s.theme + ' ' + s.tip"
            :alt="s.name + '真机 Metal 实拍'">
          </TunicShot>
          <div class="t25-card-pad">
            <div class="t25-stadium-name"><span>{{ s.name }}</span><span class="t25-tag">{{ s.tag }}</span></div>
            <p class="t25-stadium-feature">{{ s.theme }}</p>
            <p class="t25-small">{{ s.tip }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="t25-section" id="manual-craft">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">操作小巧思 · 上手前先懂这四件事</span>
          <h2 class="t25-h2" style="margin-top:10px">为什么手感对得上？四个小设计。</h2>
        </div>
      </div>
      <div class="t25-craft-grid cols-2">
        <article v-for="c in crafts.filter(x => ['blind','arc','diamond','mixed'].includes(x.id))" :key="c.id" class="t25-craft">
          <div class="t25-craft-visual"><img :src="withBase(c.img)" :alt="c.title + ' 图标'" loading="lazy"></div>
          <div>
            <div class="t25-craft-meta"><span class="t25-craft-num">{{ c.tag }}</span></div>
            <h3 class="t25-h3" style="margin:2px 0 5px">{{ c.title }}</h3>
            <p class="t25-p" style="font-size:13px;line-height:1.68">{{ c.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="t25-section" id="manual-controls">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">键位速查</span>
          <h2 class="t25-h2" style="margin-top:10px">选你的设备，只看这一套。</h2>
          <p class="t25-p" style="margin-top:8px">同一套规则、同一套技能键：投 / 打 / 守 / 跑都用主动技能键；四垒统一按物理方位。</p>
        </div>
      </div>
      <div class="t25-tabs" role="tablist" aria-label="设备键位切换">
        <button class="t25-tab" :class="{ 'is-active': device === 'keyboard' }" type="button" role="tab" :aria-selected="device === 'keyboard'" @click="device = 'keyboard'">键盘 · Keyboard</button>
        <button class="t25-tab" :class="{ 'is-active': device === 'gamepad' }" type="button" role="tab" :aria-selected="device === 'gamepad'" @click="device = 'gamepad'">Switch Pro 手柄</button>
      </div>
      <div class="t25-keys-grid">
        <div v-for="g in activeGroups" :key="g.title" class="t25-keygroup">
          <h4>{{ g.title }}</h4>
          <div v-for="r in g.rows" :key="r.label" class="t25-keyrow">
            <span>{{ r.label }}</span>
            <b class="t25-kbd-list">
              <template v-for="(t, idx) in keyTokens(r.keys)" :key="idx">
                <span v-if="idx > 0" class="t25-small" style="align-self:center">/</span>
                <kbd>{{ t }}</kbd>
              </template>
            </b>
          </div>
        </div>
      </div>
      <p class="t25-small" style="margin-top:10px">Switch Pro 实体按键：右 A=一垒 / 上 X=二垒 / 左 Y=三垒 / 下 B=本垒；主动技能统一 L，投球先按 A 合手套再用 A/B/X/Y 盲选球种。</p>
    </section>

    <section class="t25-section" id="manual-badges">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">成就与荣誉 · T2.5 粗线徽章</span>
          <h2 class="t25-h2" style="margin-top:10px">30 枚粗线道具徽章 + 6 枚荣誉徽章，分目录验收。</h2>
          <p class="t25-p" style="margin-top:8px">T2.5 已锁定为全项目长期艺术基调：30 枚成就徽章与 6 枚荣誉徽章独立管理、不再混放；解锁提示、成就墙与结算卡同步换装。</p>
        </div>
      </div>
      <div class="t25-icon-row" style="margin-bottom:18px">
        <div v-for="ic in emblems" :key="ic.id" class="t25-icon-tile">
          <img :src="withBase('/images/t25/emblems/' + ic.id + '.png')" :alt="'T2.5 荣誉徽章 ' + ic.name" loading="lazy">
          <span>{{ ic.name }}</span>
        </div>
      </div>
      <div class="t25-badges-grid">
        <div v-for="b in badges" :key="b" class="t25-badge-tile">
          <img :src="withBase('/images/t25/badges/' + b + '.png')" :alt="'T2.5 成就徽章 ' + b" loading="lazy">
        </div>
      </div>
      <p class="t25-small" style="margin-top:10px">完整旧版手册（含旧数值表与历史版本说明）已保留在 <a class="t25-link" :href="withBase('/guide/player-manual-legacy')">玩家手册 · 旧版完整归档</a>。</p>
    </section>

    <TunicFooter />
  </div>
</template>
