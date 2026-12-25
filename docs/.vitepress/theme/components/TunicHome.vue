<script setup>
import { withBase } from 'vitepress'
import { crafts } from './tunicData.js'
const hero = {
  src: withBase('/images/t25/key_art_1600x900.png'),
  full: withBase('/images/t25/key_art_1600x900.png'),
  title: 'T2.5 正式版主视觉 · 熊 3B 与猫头鹰 P 的灯塔海港休息区',
  desc: 'T2.5 已锁定为全项目长期艺术基调：T2 清爽粗黑外轮廓与高亮受光面 × T3 活泼角色动态、球衣滚边、手套缝线与克制冷紫网点阴影。'
}
const featuredAnimals = [
  { id: 'bear', name: '熊', pos: '3B', skill: '蓄力重炮：力量 ×1.35，三垒激光直传 ×1.7。' },
  { id: 'owl', name: '猫头鹰', pos: 'P', skill: '静谧曲球横移 1.15m，控球 0.94 稳压边角。' },
  { id: 'cheetah', name: '猎豹', pos: 'RF', skill: '全员最快，垒上按 Y 盗垒，右外野追球首选。' },
  { id: 'spider', name: '蜘蛛', pos: 'C', skill: '织网拦截 2.6m 内 ×1.85，接网后 0.03s 秒传。' },
  { id: 'gibbon', name: '长臂猿', pos: 'P', skill: '0.60s 火球压缩打者反应，守备长臂捞球。' },
  { id: 'mole', name: '鼹鼠', pos: 'LF', skill: '钻地位移 ×2.6，低球 ×1.9，左外野滚地专家。' }
]
const stadiums = [
  { id: 'classic', name: '晴空公园', tag: '经典草地', feature: '经典草地与红土，全垒打探照灯 + 纸屑彩带庆典。' },
  { id: 'forest_boulder', name: '林间巨石', tag: '随机地形', feature: '随机巨石与灌木折线弹跳，折纸松林环绕。' },
  { id: 'snow_glacier', name: '雪地冰川', tag: '冰面物理', feature: '≥58% 镜面冰区高速滑行，企鹅免疫雪天减速。' },
  { id: 'harbor', name: '星港湾', tag: '落海水花', feature: '夜赛海港，落海本垒打触发巨型水柱与港湾烟花。' },
  { id: 'sakura', name: '樱岚山谷', tag: '樱吹雪', feature: '樱花与鸟居，全垒打卷起樱吹雪，可选黄昏。' },
  { id: 'cloudtop', name: '云海天际', tag: '彩虹云海', feature: '漂浮热气球与彩虹弧，专属灯塔光照。' }
]
const quickLinks = [
  { title: '最新开发日志 · Wave 41 全 24 动物 1.0 候选版永久留档（7be8a37）', desc: '24 动物 / 72 出局贴图 / 48 关试炼 / 206/206 唯一 PASS / 4K Metal 118.94 FPS / 0 管线增量 / 0 孤立节点 / pmset 0 防熄屏；DeepSeek 终审 PASS，209 MiB 独立体验包就绪', href: '/changelog/', tag: '2026-12-26' },
  { title: 'Wave 41 · 24 动物完全体 12.26 聚会终极候选真实引擎实拍', desc: 'Hoshi 全量实拍 1:1 对照 + DeepSeek 终审 PASS，24 动物 / 72 贴图 / 48 试炼 / 206/206 唯一 PASS（feat/w41-all24-1226-party-final @ 789a8751）', href: '/review/#round-v2-w41-all24-real-capture', tag: '15 图实拍' },
  { title: '4 套零毛壳 4K 稳 60 帧 3D 雕塑方案 · 360° 展厅', desc: 'S1 丝绒 / S2 软陶 / S3 手绘 / S4 搪胶；18 人仅 53.8k–85.9k 面 / 18 Draw Calls', href: '/review/3d-pilot-60fps/', tag: '3D 展厅' },
  { title: 'Wave 36 全改动页面 9 张 16:9 实装预览', desc: '01–04 已拍板 + 05–09 全量补齐；投球 HUD / 引棒 1.0s / 夹杀触杀 / 回放键帽 / 主菜单', href: '/review/#round-v2-w36-ui-polish', tag: '9 图审阅' },
  { title: '守备思维实验室 v5（官网版已定版）', desc: '648+24 题在线秒玩：跑者奔跑动画、暖橙金方向箭头、自动开球与双随机挑战', href: '/defense-iq/', tag: 'DEFENSE IQ' },
  { title: '玩家手册', desc: '14 动物贴纸图鉴、6 球场真机卡、键位速查', href: '/guide/player-manual', tag: 'MANUAL' },
  { title: '关键决策', desc: '每个方向拍板的理由与落地视觉，时间轴速览', href: '/decisions/', tag: 'DECISIONS' }
]
</script>

<template>
  <div class="t25-page">
    <section class="t25-hero">
      <div class="t25-hero-copy">
        <span class="t25-kicker">Animal Baseball v2 · 1.0</span>
        <h1 class="t25-h1">在暖阳手办球场里，<br><em>打一场上头的动物棒球。</em></h1>
        <p class="t25-lead">14 只动物、6 座微缩球场、经典 / 现代双模式。一个人能打 AI，也能和朋友同屏开派对。</p>
        <div class="t25-hero-actions">
          <a class="t25-btn" :href="withBase('/defense-iq/')">守备思维实验室 · 648+24 题在线秒玩</a>
          <a class="t25-btn t25-btn--ghost" :href="withBase('/guide/player-manual')">玩家手册</a>
          <a class="t25-btn t25-btn--ghost" :href="withBase('/changelog/')">看每日更新</a>
        </div>
        <div class="t25-chips" style="margin-top:20px">
          <span class="t25-chip">真 3D · Godot 4.6.3</span>
          <span class="t25-chip">14 只动物 · 9 守位</span>
          <span class="t25-chip">6 座球场 · 3 种天气</span>
          <span class="t25-chip t25-chip--terra">T2.5 已锁定为全项目长期艺术基调</span>
          <span class="t25-chip">190/190 全绿 · RC5 五轮终审 PASS</span>
        </div>
      </div>
      <div class="t25-hero-art">
        <TunicShot :src="hero.src" :full="hero.full" :title="hero.title" :desc="hero.desc" eager>
          <span>主视觉 · T2.5 正式版（已锁定为全项目长期艺术基调）</span>
        </TunicShot>
        
      </div>
    </section>

    <div class="t25-stats">
      <div class="t25-stat"><b>14</b><span>只动物球员 · 各带专属主动技</span></div>
      <div class="t25-stat"><b>6</b><span>座真机 Metal 实拍球场</span></div>
      <div class="t25-stat"><b>4</b><span>大模式 + 自由训练 / 教学</span></div>
      <div class="t25-stat"><b>8</b><span>人本地同屏席位 · 4v4</span></div>
    </div>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">一屏一重点</span>
          <h2 class="t25-h2" style="margin-top:10px">投打之间，全是心理博弈。</h2>
          <p class="t25-p" style="margin-top:8px">规则尽量真，节奏像街机：一局几分钟，但每一球都能读出对手的意图。</p>
        </div>
        <a class="t25-more" :href="withBase('/project/')">看完整玩法与醍醐味</a>
      </div>
      <div class="t25-grid cols-2">
        <article class="t25-card t25-card--hover t25-feature">
          <div class="t25-imgwrap">
            <TunicShot
              :src="withBase('/images/review/preview-w22-r2-05-liveball.jpg')"
              :full="withBase('/images/review/w22_r2_05_live_ball.png')"
              title="正式赛活球 · 真机 Metal R2 实拍"
              desc="Statcast 击球数据播报、动态围墙距离牌、记分牌与球下投影。"
              eager>
              <span class="t25-small">真机 Apple M3 Max Metal R2 · 正式赛活球</span>
            </TunicShot>
          </div>
          <div class="t25-card-pad">
            <span class="t25-tag t25-tag--terra">01 · 核心玩法</span>
            <h3 class="t25-h3">一眼读懂的投打博弈</h3>
            <ul class="t25-bullets">
              <li><b>九宫格落点 + 球缘好球带</b>：球擦边也算好球，判定框上下左右各缩一个球半径。</li>
              <li><b>盲选球种与控球散布</b>：投手越稳越敢压边角，擦边球与坏球都在博弈里。</li>
              <li><b>时机与力量</b>：经典 1/4 圆弧表完美判定明显更强，现代模式一键直觉也能打。</li>
            </ul>
          </div>
        </article>
        <article class="t25-card t25-card--hover t25-feature">
          <div class="t25-imgwrap">
            <TunicShot
              :src="withBase('/images/review/preview-w22-r2-09-derby.jpg')"
              :full="withBase('/images/review/w22_r2_09_homerun_derby.png')"
              title="本垒打大赛 · 真机 Metal R2 实拍"
              desc="60 秒计时、黄金球 ×2、三连靶牌与连续命中距离。">
              <span class="t25-small">真机 Metal R2 · 本垒打大赛 60 秒三连靶</span>
            </TunicShot>
          </div>
          <div class="t25-card-pad">
            <span class="t25-tag t25-tag--gold">02 · 醍醐味</span>
            <h3 class="t25-h3">街机级高潮，每一球都有戏</h3>
            <ul class="t25-bullets">
              <li><b>本垒打庆典</b>：外野探照灯扫射、池化彩带、替补席欢呼；14 动物个性甩棒。</li>
              <li><b>地形与天气</b>：星港湾落海水柱、樱岚樱吹雪、云海彩虹；冰面滑行、雪天减速。</li>
              <li><b>单人也能爽</b>：本垒打大赛、冠军杯、10 关绝境挑战与自由训练打靶。</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">14 只动物 · 各有绝活</span>
          <h2 class="t25-h2" style="margin-top:10px">每一只，都值得上手试一次。</h2>
        </div>
        <a class="t25-more" :href="withBase('/guide/player-manual')">全部 14 只图鉴</a>
      </div>
      <div class="t25-grid cols-6">
        <article v-for="a in featuredAnimals" :key="a.id" class="t25-animal">
          <div class="t25-animal-art"><img :src="withBase('/images/t25/portraits/home/' + a.id + '.png')" :alt="'T2.5 ' + a.name + '贴纸'" loading="lazy"></div>
          <div class="t25-animal-top"><span class="t25-animal-name">{{ a.name }}</span><span class="t25-tag">{{ a.pos }}</span></div>
          <p class="t25-animal-skill">{{ a.skill }}</p>
        </article>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">6 座球场 · 真机实拍</span>
          <h2 class="t25-h2" style="margin-top:10px">晴天、雨天、雪天，换一块场地就是新游戏。</h2>
        </div>
        <a class="t25-more" :href="withBase('/guide/player-manual')">看球场图鉴</a>
      </div>
      <div class="t25-grid cols-3">
        <article v-for="s in stadiums" :key="s.id" class="t25-stadium">
          <TunicShot
            :src="withBase('/images/metal/stadiums/' + s.id + '.png')"
            :full="withBase('/images/metal/stadiums/' + s.id + '.png')"
            :title="s.name + ' · 真机 Metal 实拍 640×360'"
            :desc="s.feature"
            :alt="s.name + '真机 Metal 实拍'">
          </TunicShot>
          <div class="t25-card-pad">
            <div class="t25-stadium-name"><span>{{ s.name }}</span><span class="t25-tag">{{ s.tag }}</span></div>
            <p class="t25-stadium-feature">{{ s.feature }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="t25-section" id="craft">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">设计小巧思 · 藏在细节里的讲究</span>
          <h2 class="t25-h2" style="margin-top:10px">不堆数值，只把真正影响手感的细节做透。</h2>
          <p class="t25-p" style="margin-top:8px">每一条都是能改变对局体验或信任感的小设计，读 2–3 行就懂。</p>
        </div>
        <a class="t25-more" :href="withBase('/project/#craft')">看全部 8 条巧思</a>
      </div>
      <div class="t25-craft-grid">
        <article v-for="c in crafts.slice(0, 6)" :key="c.id" class="t25-craft">
          <div class="t25-craft-visual"><img :src="withBase(c.img)" :alt="c.title + ' 图标'" loading="lazy"></div>
          <div>
            <div class="t25-craft-meta"><span class="t25-craft-num">{{ c.tag }}</span></div>
            <h3 class="t25-h3" style="margin:2px 0 5px">{{ c.title }}</h3>
            <p class="t25-p" style="font-size:13px;line-height:1.68">{{ c.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-grid cols-2">
        <article class="t25-card t25-card-pad" style="padding:24px 26px">
          <span class="t25-kicker">当前项目进度</span>
          <h2 class="t25-h2" style="font-size:26px;margin-top:10px">Wave 41 全 24 动物 1.0 候选版永久留档。</h2>
          <p class="t25-p" style="margin-top:8px"><b>Wave 41 全 24 动物 1.0 候选版</b>（<code>feat/w41c-pitcher-balance-tune @ 7be8a37</code>，永久归档标签 <code>archive/w41-all24-10-candidate-20261226</code>）已永久留档：24 动物 / 72 枚出局贴图 / 48 关双模式试炼 / 棒球 101 四专题 Tab × 24 课 / 04 排棒次整体 UI 重构 / 聚会大场面与木棒打击精修；<b>206/206 唯一 PASS</b>、DeepSeek 跨模型严格只读终审 <b>PASS</b>、4K Metal 雪场 <b>118.94 FPS</b>（0 管线增量 / 0 孤立节点 / pmset 0 防熄屏），209 MiB Universal Metal 独立体验包 <code>Wave41-All24-1226-Party-Final-v2</code> 就绪。Wave 36 RC5（824ee66 / 190/190）继续保留为 <b>12.26 1.0 稳定保底版</b>，Wave 38 RC8（9cb8d897）为开发基线；15 张真实引擎实拍见 <a class="t25-more" :href="withBase('/review/#round-v2-w41-all24-real-capture')">/review/</a>。</p>
          <div class="t25-progress-card" style="margin-top:16px;background:#FBF8F0">
            <div class="t25-progress-row"><span>1.0 整体完成度</span><b>约 99%</b></div>
            <div class="t25-bar"><i style="width:99%"></i></div>
            <div class="t25-progress-row" style="margin-bottom:0"><span class="t25-small">最新 7be8a37 · 206/206 · Wave 41 全 24 动物 1.0 候选版永久留档 · DeepSeek 终审 PASS</span><a class="t25-more" :href="withBase('/progress/')">完整进度</a></div>
            <div class="t25-chips" style="margin-top:12px">
              <a class="t25-chip" :href="withBase('/changelog/')">最新开发日志</a>
              <a class="t25-chip" :href="withBase('/review/#round-v2-w41-all24-real-capture')">Wave 41 24 动物实拍 15 图</a>
              <a class="t25-chip" :href="withBase('/review/3d-pilot-60fps/')">60fps 真 3D 展厅</a>
              <a class="t25-chip" :href="withBase('/review/#round-v2-w36-ui-polish')">Wave 36 全 9 图</a>
              <a class="t25-chip" :href="withBase('/defense-iq/')">守备实验室 v5</a>
            </div>
          </div>
        </article>
        <article class="t25-card t25-card-pad" style="padding:24px 26px">
          <span class="t25-kicker">继续逛</span>
          <h2 class="t25-h2" style="font-size:26px;margin-top:10px">给玩家和旁观者的入口。</h2>
          <div style="display:grid;gap:10px;margin-top:16px">
            <a v-for="q in quickLinks" :key="q.href" class="t25-card t25-card--hover" :href="withBase(q.href)" style="padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px">
              <div><b style="font-size:14px">{{ q.title }}</b><div class="t25-small">{{ q.desc }}</div></div>
              <span class="t25-tag">{{ q.tag }}</span>
            </a>
          </div>
        </article>
      </div>
    </section>

    <TunicFooter />
  </div>
</template>
