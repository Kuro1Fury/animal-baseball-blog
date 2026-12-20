<script setup>
import { withBase } from 'vitepress'
import { animals, stadiums, modes, crafts } from './tunicData.js'
</script>

<template>
  <div class="t25-page">
    <header class="t25-page-head">
      <span class="t25-kicker">How It Plays · 玩法与醍醐味</span>
      <h1 class="t25-h1">投打之间，<em>全是心理博弈。</em></h1>
      <p class="t25-lead">规则尽量真，节奏像街机。九宫格落点、盲选球种、经典 / 现代双操作，再加 14 只动物的专属绝活——一局几分钟，但每一球都有得读。</p>
      <div class="t25-chips" style="margin-top:18px">
        <span class="t25-chip">投打守跑 · 真实规则</span>
        <span class="t25-chip">经典 / 现代双模式</span>
        <span class="t25-chip">14 动物 · 6 球场</span>
        <span class="t25-chip">1–8 人本地同屏</span>
        <a class="t25-chip t25-chip--terra" href="#craft">设计巧思 ×8</a>
      </div>
    </header>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">01 · 投打博弈</span>
          <h2 class="t25-h2" style="margin-top:10px">从投手丘到本垒板，三拍定胜负。</h2>
          <p class="t25-p" style="margin-top:8px">不是拼手速的乱按，而是「他猜你要投哪、你猜他要挥哪」。</p>
        </div>
      </div>
      <div class="t25-grid cols-2" style="align-items:start">
        <article class="t25-card t25-card-pad" style="padding:14px">
          <TunicShot
            :src="withBase('/images/review/preview-w22-r2-05-liveball.jpg')"
            :full="withBase('/images/review/w22_r2_05_live_ball.png')"
            title="正式赛活球 · 真机 Apple M3 Max Metal R2 实拍"
            desc="真机 Metal R2 实拍：Statcast 击球数据、动态围墙距离牌、记分牌与球下投影。">
            <span>真机 Metal R2 实拍 · 正式赛活球</span>
          </TunicShot>
        </article>
        <div style="display:grid;gap:12px">
          <article class="t25-card t25-card-pad">
            <span class="t25-tag t25-tag--terra">球缘好球带</span>
            <h3 class="t25-h3" style="margin-top:8px">擦到边，也算好球。</h3>
            <p class="t25-p" style="margin-top:4px">好坏球按球的边缘判定，判定框上下左右各缩一个球半径；九宫格内看清落点，再决定要不要挥。</p>
          </article>
          <article class="t25-card t25-card-pad">
            <span class="t25-tag t25-tag--cobalt">盲选与控球</span>
            <h3 class="t25-h3" style="margin-top:8px">球种盲选，控球见真章。</h3>
            <p class="t25-p" style="margin-top:4px">合手套后用 A/B/X/Y 盲选球种；控球越稳越敢压边角，坏球也是诱饵。</p>
          </article>
          <article class="t25-card t25-card-pad">
            <span class="t25-tag t25-tag--gold">时机与力量</span>
            <h3 class="t25-h3" style="margin-top:8px">挥棒时机决定球飞去哪。</h3>
            <p class="t25-p" style="margin-top:4px">拉打与推打由出棒时机决定；强打 / 巧打 / 触击各有用处，力量条与抛物线都真实出手。</p>
          </article>
        </div>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">02 · 双模式操作</span>
          <h2 class="t25-h2" style="margin-top:10px">一键直觉，还是四阶段上限？</h2>
          <p class="t25-p" style="margin-top:8px">同一套规则，两种操作方式；选人 / 棒次席位卡可逐席切换，混编也能打。</p>
        </div>
      </div>
      <div class="t25-grid cols-2">
        <article class="t25-card t25-card-pad" style="padding:24px 26px">
          <div class="t25-chips"><span class="t25-tag t25-tag--cobalt">现代模式 · Modern</span><span class="t25-chip">一键直觉</span></div>
          <h3 class="t25-h2" style="font-size:28px;margin-top:14px">想玩的，立刻能打。</h3>
          <ul class="t25-bullets" style="margin-top:12px">
            <li><b>左摇杆自由瞄准</b>：瞄哪投哪 / 挥哪，摘掉格点记忆成本。</li>
            <li><b>全态自动接球</b>：接球后 0.85s 子弹时间缓冲，按 A/X/Y/B 四垒一键直传。</li>
            <li><b>ZR 出手 / 挥棒</b>：投球按 ZR、挥棒按 ZR；手忙脚乱也能打出节奏。</li>
          </ul>
        </article>
        <article class="t25-card t25-card-pad" style="padding:24px 26px;border-color:rgba(196,73,60,.35)">
          <div class="t25-chips"><span class="t25-tag t25-tag--terra">经典模式 · Classic</span><span class="t25-chip t25-chip--terra">四阶段时机</span></div>
          <h3 class="t25-h2" style="font-size:28px;margin-top:14px">做得准，球就飞得更狠。</h3>
          <ul class="t25-bullets" style="margin-top:12px">
            <li><b>ZL 起 / ZR 出</b>：投球、挥棒、传球统一四阶段准备 → 出手，配 1/4 圆弧表。</li>
            <li><b>完美判定更强</b>：时机与蓄力都吃手感，做好显著强于现代模式。</li>
            <li><b>G16 B3 无发光外框</b>：好球带四角纯色框向内微收，提醒引棒时机，九宫格 0 遮挡。</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">03 · 14 只动物</span>
          <h2 class="t25-h2" style="margin-top:10px">14 只动物，14 种赢法。</h2>
          <p class="t25-p" style="margin-top:8px">每只动物都有专属主动技与数值侧重；赛前排阵，本身就是策略。</p>
        </div>
        <a class="t25-more" :href="withBase('/guide/player-manual')">查看完整图鉴与数值</a>
      </div>
      <div class="t25-grid auto-220">
        <article v-for="a in animals" :key="a.id" class="t25-animal">
          <div class="t25-animal-art"><img :src="withBase('/images/t25/portraits/home/' + a.id + '.png')" :alt="'T2.5 ' + a.name + '贴纸'" loading="lazy"></div>
          <div class="t25-animal-top"><span class="t25-animal-name">{{ a.name }}</span><span class="t25-tag">{{ a.pos }} · {{ a.role }}</span></div>
          <p class="t25-animal-skill"><b>{{ a.skill }}</b> — {{ a.desc }}</p>
        </article>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">04 · 六大模式</span>
          <h2 class="t25-h2" style="margin-top:10px">想认真打，还是想爽一局？</h2>
          <p class="t25-p" style="margin-top:8px">常规对战、杯赛、全垒打大赛、绝境挑战，外加自由训练打靶与双轨教学。</p>
        </div>
      </div>
      <div class="t25-grid cols-2">
        <article v-for="m in modes" :key="m.id" class="t25-mode">
          <TunicShot
            :src="withBase(m.img)"
            :full="withBase(m.full)"
            :title="m.name + ' · 真机 Metal 实拍'"
            :desc="m.desc"
            :alt="m.name + '真机画面'">
          </TunicShot>
          <div class="t25-card-pad">
            <div class="t25-stadium-name"><span>{{ m.name }}</span><span class="t25-tag">{{ m.en }}</span></div>
            <p class="t25-stadium-feature">{{ m.desc }}</p>
          </div>
        </article>
      </div>
      <div class="t25-card t25-card-pad" style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between">
        <div><b style="font-size:14px">还有：自由训练 · 打靶街机 & 双轨教学</b><div class="t25-small">九宫格碎木板 + 外野雷射肩；经典 / 现代 6 课基础 + 28 角色挑战。</div></div>
        <a class="t25-more" :href="withBase('/guide/player-manual')">键位与玩法手册</a>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">05 · 6 座球场</span>
          <h2 class="t25-h2" style="margin-top:10px">六块场地，六种脾气。</h2>
          <p class="t25-p" style="margin-top:8px">全部换用 Apple M3 Max 真机 Metal 实拍；冰是场地，雪是天气，同图能玩出完全不同的滚速。</p>
        </div>
        <a class="t25-more" :href="withBase('/guide/player-manual')">球场图鉴</a>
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

    <section class="t25-section" id="craft">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">设计小巧思 · 藏在球场里的讲究</span>
          <h2 class="t25-h2" style="margin-top:10px">让懂游戏的人会心一笑的 8 个细节。</h2>
          <p class="t25-p" style="margin-top:8px">不是换皮与堆数值：每一条巧思都对应真实的球场体验、信息公平或操作手感。</p>
        </div>
      </div>
      <div class="t25-craft-grid">
        <article v-for="c in crafts" :key="c.id" class="t25-craft">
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
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">醍醐味</span>
          <h2 class="t25-h2" style="margin-top:10px">为什么手感一上来就停不下来？</h2>
        </div>
      </div>
      <div class="t25-grid cols-3">
        <article class="t25-card t25-card-pad">
          <span class="t25-tag t25-tag--gold">手办质感</span>
          <h3 class="t25-h3" style="margin-top:10px">暖阳微缩球场</h3>
          <p class="t25-p" style="margin-top:6px">14 只动物雕塑低模 + Tunic 着色器，耳尾惯性、眨眼与转头盯球；微缩球场配上 6 座生态与昼夜光影。</p>
        </article>
        <article class="t25-card t25-card-pad">
          <span class="t25-tag t25-tag--terra">街机高潮</span>
          <h3 class="t25-h3" style="margin-top:10px">每一记长打都有戏</h3>
          <p class="t25-p" style="margin-top:6px">本垒打探照灯 + 彩带 + 替补席欢呼，14 动物个性甩棒与墙顶飞身抢接；落海水柱、樱吹雪、弹道都看得见。</p>
        </article>
        <article class="t25-card t25-card-pad">
          <span class="t25-tag t25-tag--cobalt">沙发派对</span>
          <h3 class="t25-h3" style="margin-top:10px">1–8 人，同一块屏幕</h3>
          <p class="t25-p" style="margin-top:6px">1v1 / 2v2 / 4v4 本地同屏，逐席经典或现代混编；也能一个人刷本垒打大赛、冠军杯与绝境挑战。</p>
        </article>
      </div>
    </section>

    <TunicFooter />
  </div>
</template>
