<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'
import StrikeboxDemo from './StrikeboxDemo.vue'

const heroSlides = [
  {
    src: withBase('/images/v2/30_m4_wp3_team_skins_metal.png'),
    alt: 'Animal Baseball v2 最新中文 3D 球场实机画面：双色队服与单屏盲选对战',
    code: 'FIG. 01',
    text: '单屏多人盲选 · 暖阳微缩球场',
    tab: '01 实战'
  },
  {
    src: withBase('/images/v2/28_m4_wp2_2p_fielding_rings.png'),
    alt: '微缩球场高空俯瞰视角：双人守备光环与击球弹道',
    code: 'FIG. 02',
    text: '高空全景球场 · 守备光环与弹道',
    tab: '02 全景'
  },
  {
    src: withBase('/images/v2/31_m45_nine_zone_strikebox.png'),
    alt: '猫头鹰投手投球时的 5×5 离散落点与 3×3 好球框实机截图',
    code: 'FIG. 03',
    text: '5×5 离散矩阵 · 好坏球心理博弈',
    tab: '03 九宫格'
  },
  {
    src: withBase('/images/v2/24_scoreboard_normal.png'),
    alt: '长臂猿主投、熊打者与蜘蛛捕手同场的 3D 球场画面',
    code: 'FIG. 04',
    text: '长臂猿主投 · 外野 3D 记分板',
    tab: '04 投手丘'
  },
  {
    src: withBase('/images/v2/33_w2_title_live_demo.png'),
    alt: '开屏主菜单背后的 3D 球场 AI 对 AI 实战演示',
    code: 'FIG. 05',
    text: '开屏 3D 实战 · AI 对 AI 巡场',
    tab: '05 开屏'
  },
  {
    src: withBase('/images/v2/34_w2_squad_draft_mid.png'),
    alt: 'Squad Strike 选人菜单：同队同步逐位自由落点大筹码',
    code: 'FIG. 06',
    text: 'Squad Strike 选人 · 同队同步落点',
    tab: '06 选人'
  },
  {
    src: withBase('/images/v2/40_w4_forest_boulder_rain.png'),
    alt: '林间巨石球场雨天：巨石反弹、树干减速与雨丝',
    code: 'FIG. 07',
    text: '林间巨石 · 雨天物理',
    tab: '07 场地'
  },
  {
    src: withBase('/images/v2/42_w4_roster_14.png'),
    alt: '14 只动物 5×3 无滚动条选人屏',
    code: 'FIG. 08',
    text: '14 只动物 · 全员同屏',
    tab: '08 阵容'
  }
]

const activeSlide = ref(0)

const plates = {
  gibbon: withBase('/images/v2/24_scoreboard_normal.png'),
  blindPitch: withBase('/images/v2/30_m4_wp3_team_skins_metal.png'),
  strikebox: withBase('/images/v2/31_m45_nine_zone_strikebox.png'),
  aerial: withBase('/images/v2/28_m4_wp2_2p_fielding_rings.png')
}

const links = {
  play: 'https://kuro1fury.github.io/animal-baseball-v2-preview/',
  mirrorDownloads: 'http://8.155.146.140:8080/downloads/',
  ghPlay: 'https://kuro1fury.github.io/animal-baseball-v2-preview/',
  ghVideo: 'https://kuro1fury.github.io/animal-baseball-v2-preview/preview.html',
  ghRelease: 'https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/tag/v2-m3-preview',
  manual: withBase('/guide/player-manual'),
  media: withBase('/media/'),
  factory: withBase('/factory/'),
  progress: withBase('/progress/'),
  changelog: withBase('/changelog/'),
  decisions: withBase('/decisions/'),
  project: withBase('/project/'),
  latestDevlog: withBase('/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone'),
  teamDiary: withBase('/team-diary/')
}

const progressBars = [
  {
    name: '动物阵容、9 守位与专属技能（已扩到 14 只）',
    pct: 97,
    tone: 'pine',
    note: '本地验收版 7fa3b23 中 14 只齐全、多关节骨骼与 14/14 技能收官，鼹鼠钻地、投手多球种与动作精修均已合入；待实机观感验收与握棒细节打磨。'
  },
  {
    name: '核心棒球规则（投打守 / 封杀触杀 / Walk-off）',
    pct: 98,
    tone: 'pine',
    note: '本地验收版补上活球终结审计、身高动态好球带、经典四环节与 1/4 圆弧表、单球居中缎带、2D 守备双环、离垒与真假牵制、双模式活球回传 / 登板（带回滚开关）。'
  },
  {
    name: '赛前流程（模式/设备 → 场地与天气 → 选人排阵 → 开打）',
    pct: 95,
    tone: 'pine',
    note: 'Squad Strike 选人与独立场地天气页已就位，逐席可切换经典/现代；选人页质感与 14 动物头像已翻新。'
  },
  {
    name: '发布与分发（Web / 桌面离线包 / 国内镜像）',
    pct: 90,
    tone: 'pine',
    note: '1.0 打包预演已完成（Web 38.88 MiB / macOS 通用 ZIP 62.39 MiB）；线上游戏仍为 v2-m6，桌面离线 zip 仍 v2-m3，待验收后统一打包发布。'
  },
  {
    name: '本地多人（2v2 保底，4v4 拉伸目标）',
    pct: 86,
    tone: 'gold',
    note: '本地验收版 7fa3b23 补上 2v2 进攻「打者 + 领先跑者」分工与经典防守接力转传（headless 通过）；实体手柄真机验收与 4v4 实测仍待做。'
  },
  {
    name: '打击手感与视听（挥棒轨迹 / 镜头 / 音效 / BGM）',
    pct: 95,
    tone: 'gold',
    note: '多关节骨骼、1/4 圆弧时机表、分层程序化音效与震动均已入本地验收版；Wave 13-C 完成动作连贯性与轮廓分化精修；GPU 画面、步态与听感仍待实机验收。'
  },
  {
    name: '菜单与 UI 视觉重构打磨',
    pct: 96,
    tone: 'terra',
    note: '三页主机级翻新、角落 HUD 重做与纯净圆形 ABXY 图标、SF6 风格 28 关与基础 6 课均已挂真实引擎（Wave 12 T4 已入本地验收版）。'
  }
]

const decisions = [
  {
    date: '2026.12.18',
    datetime: '2026-12-18',
    badge: 'Wave 17 候选',
    latest: true,
    title: 'Wave 17 候选 68ccc92：UI v3 实装、25 条反馈与 QA01 入库；击球仰角取证待实机确认',
    body: 'Wave 17-A/B 完成并经 DeepSeek 跨模型独审 PASS，整版回归 115/115 套 + 12 帧烟测 = 143,786 断言、0 FAIL/ERROR，字库 1,426 码点 0 missing；25 条反馈与 QA01 全部入库。真机 Metal 采出 4 张 1600×900 图 + 8.2 秒 720p 短片并挂上媒体库。手感取证显示玩家与 AI 击球初速同为 45.30 m/s，击球无力来自默认仰角偏低（Perfect 2.51°，首落 31.4m），不盲加力，等今晚 Switch Pro 实机确认再调；AI 提前打与 AI 扑垒慢是代码 Bug 已修复。线上 Web 仍 v2-m6。'
  },
  {
    date: '2026.12.17',
    datetime: '2026-12-17',
    badge: '留档与 UI 方向',
    latest: false,
    title: '保留类 Tunic 风格做 UI 减压精修，25 条反馈逐项核销，戒掉过度工程化',
    body: '试玩复盘判定教学进步、正式比赛退步：25 条反馈逐条编号核销，优先设备接入防抢控、打者上一垒失控、漏接切人提示与普通地滚球必按键、暂停页去开赛、首次选球即合手。UI 放弃大跨度换皮，保留类《Tunic》风格，定稿 v3 减压精修（选人保留大乱斗交互并加动物 2D 头像/筹码虚线占位、投打删重复框并改红蓝队、守备贴身高对比键位与归属标识、教学沿用）。同时收敛开发纪律：按完整模块交付、常规单审、开发期定向测试、交付前一次整版回归，暂停额外架构重构；常规主力用 GPT，守住总控 15% 额度红线。'
  },
  {
    date: '2026.12.16',
    datetime: '2026-12-16',
    badge: '离垒与活球',
    latest: false,
    title: '真实离垒与真假牵制、2v2 分工、活球回传与登板拉镜',
    body: '牵制取方案 A：经典方向+R 假牵 / 方向+ZR 真牵，现代方向+R 直接真牵（ZR 永远优先投球避免误触）；垒上必须能离垒并配 AI 自动离垒。2v2 垒上有人时一人控打者、一人控领先跑者；球打出去后，外野长传由内野人类队友接力二次出手。守备不强制结算：野手未选垒按 R 轻抛回投手（不起圆弧表，仍是活球），投手携球走入投手丘小圈按 R（或静止 0.45 秒）登板平滑拉镜回下一打席；现代活球传球用两步（选垒 + 滚动 3D 抛物线虚线 → ZR 全力 / R 轻传），并保留 live_ball_mound_return 回滚开关。跑垒子弹时间暂缓，左摇杆选传球目标只放独立实验分支，新角色 / 地图 / 抽卡装备延后到手感调好。'
  },
  {
    date: '2026.12.16',
    datetime: '2026-12-16',
    badge: '统一键位',
    latest: false,
    title: '全游戏统一 L 技能，投打守跑各归其位',
    body: '投打守跑全部按 L 放主动技能；四垒统一为 Switch Pro 物理菱形：右 A=一垒 / 上 X=二垒 / 左 Y=三垒 / 下 B=本垒（Xbox 按印字对应）。投球双模式都先 A 合手套、A/B/X/Y 盲选球种；经典方向+R 假牵 / 方向+ZR 真牵、ZL 起 1/4 圆弧表 ZR 出手，现代方向+R 真牵、ZR 优先投球。打击 ZL 蓄力后 ZR 强打 / R 巧打、不蓄力直接 R 或 ZR 为触击。现代模式手柄左摇杆自由定位；守备 2D 双环高亮、单球居中结算与动画不半途刷新一并定稿。'
  },
  {
    date: '2026.12.15',
    datetime: '2026-12-15',
    badge: '经典模式定稿',
    latest: false,
    title: '教学关推翻重做，经典模式统一 ZL 蓄力 / ZR 出手',
    body: '教学关按 GGST 与街霸 6 的路子重做：课程打勾、运镜示范加按键流、红绿灯 3 次 Trial 通关；经典模式四阶段统一 ZL 准备蓄力、ZR 出手挥棒传球，手柄投球用左摇杆自由位置（键盘仍用 5×5）。零失误显著强于现代模式，过渡动画全量反哺现代模式；这轮打磨完成前不推进抽卡与装备。'
  },
  {
    date: '2026.12.14',
    datetime: '2026-12-14',
    badge: '节奏与场地',
    latest: false,
    title: '博客每天更新，线上预览只随大功能节点刷新',
    body: '预览不再跟着每次提交变动，只有大功能完成、实机验收通过才换新版；博客则每天同步进展，让白天只能看文字与截图的人跟得上节奏。同一天还定下“冰归场地、雪归天气”：冰川自带随机冰面，下雪可叠加在任何场地并随半局越下越大。'
  },
  {
    date: '2026.12.12',
    datetime: '2026-12-12',
    badge: '野心回归',
    latest: false,
    title: '把 2.0 的多地图地形与局内词条抽卡提前纳入 12.26',
    body: '手感与规则主干比预期更早稳定，制作人判断仍有富余，于是把原计划留到 2.0 的「多地图地形/天气」与「局内轻量词条抽卡」提前拉进 1.0 冲刺，让派对盘有真正的变量与翻盘感。'
  },
  {
    date: '2026.12.12',
    datetime: '2026-12-12',
    badge: '手感重塑与分发',
    latest: false,
    title: '拍板跑垒方案 A，并落地轻量化 2C2G 河源国内镜像',
    body: '直面实机试玩中“自动冲垒来不及刹车”的挫败痛点，果断改用「到安全垒自动停 + 当前玩家领跑者优先 + 强迫保护」；同步确立轻量化 2C2G HTTP 国内镜像方案，让国内试玩零门槛、秒开即玩。'
  },
  {
    date: '2026.12.11',
    datetime: '2026-12-11',
    badge: '质量红线',
    latest: false,
    title: '确立铁律：本地实机验收通过，才对外更新 Web 预览',
    body: 'M4 三步流程与 M4.5 5×5 九宫格上线后，明确拒绝“测试绿了就直接发线上”。后续 M5 视听、规则补强与 Wave 1 手感全部留在本地整合分支，经人手实际打完确认手感过关，再合入主线发布。'
  },
  {
    date: '2026.12.11',
    datetime: '2026-12-11',
    badge: '多 Agent 协作',
    latest: false,
    title: '试水 DeepSeek 扩权实现，配合跨模型复审守住基线',
    body: '在并行研发链路中扩大 DeepSeek 的代码实现权限，同时引入跨模型代码审查与三千余项自动化测试回归作为安全网，显著抬高单日有效交付吞吐，同时保证每次合流干净可回溯。'
  },
  {
    date: '2026.12.10',
    datetime: '2026-12-10',
    badge: '美学与范围',
    latest: false,
    title: 'Rules V2 规则重写、Tunic 美学定调与 12.26 范围裁剪',
    body: '一天内完成独立跑者状态机重写、暖阳微缩手办质感（Tunic 美术风格）统一与 10 动物满编，并亲手划定 12.26 1.0 范围红线：一切服务于“当下就能和朋友爽玩”，把非核心扩张果断排到 1.0 之后。'
  },
  {
    date: '2026.12.09',
    datetime: '2026-12-09',
    badge: '真 3D 立项',
    latest: false,
    title: '告别 2D 假高度原型，基于 Godot 4.6.3 推倒重启真 3D',
    body: '2D 伪高度无法承载真实的飞球仰角、镜头拉高调度与微缩球场空间感。我们在 12-09 决定彻底重启，以 Godot 4.6.3 搭建真实尺度 3D 球场，奠定了如今整套光影、守备与多人同屏体验的起点。'
  }
]
</script>

<template>
  <div class="ab-home">
    <!-- ================= HERO ================= -->
    <section class="ab-hero" id="top">
      <div class="ab-container ab-hero-grid">
        <div class="ab-hero-copy">
          <div class="ab-hero-eyebrow">
            <span class="ab-hero-eyebrow-dot" />
            <span>INDIE 3D BASEBALL · 2026.12.26 VER 1.0</span>
          </div>

          <h1 class="ab-hero-title">Animal Baseball<em>v2</em></h1>
          <div class="ab-hero-subtitle-cn">暖阳手办球场 · 真 3D 动物棒球</div>

          <p class="ab-hero-lead">
            一款<strong>《Tunic》暖阳手办质感</strong>、兼顾<strong>真实棒球心理博弈</strong>与<strong>本地沙发派对爽感</strong>的 3D 动物棒球。十四只体态各异的动物踏上真实尺度球场，现代 / 经典双模式可选，每球都在赌对手的心思。
          </p>

          <div class="ab-hero-actions">
            <a class="ab-btn-primary" :href="links.play" target="_blank" rel="noopener">
              <span>在线试玩</span>
              <span class="ab-btn-sub">HTTPS · 浏览器直接开玩</span>
            </a>
            <a class="ab-btn-secondary" :href="links.ghRelease" target="_blank" rel="noopener">
              <span>下载离线包（v2-m3）</span>
            </a>
            <a class="ab-btn-link" :href="links.manual">
              <span>玩家手册</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div class="ab-hero-facts">
            <div>
              <div class="ab-hero-fact-num">14<span>只</span></div>
              <div class="ab-hero-fact-label">身体轮廓即守备机制的动物阵容</div>
            </div>
            <div>
              <div class="ab-hero-fact-num">2v2</div>
              <div class="ab-hero-fact-label">单屏静音盲选，沙发对战零割裂</div>
            </div>
            <div>
              <div class="ab-hero-fact-num">双模式</div>
              <div class="ab-hero-fact-label">经典 1/4 圆弧时机表 × 现代一键直觉</div>
            </div>
          </div>
        </div>

        <div class="ab-hero-stage">
          <div class="ab-diorama-frame">
            <div class="ab-diorama-viewport">
              <img
                :src="heroSlides[activeSlide].src"
                :alt="heroSlides[activeSlide].alt"
                loading="eager"
              />
            </div>
            <div class="ab-diorama-bar">
              <div class="ab-diorama-caption">
                <span class="ab-fig-code">{{ heroSlides[activeSlide].code }}</span>
                <span>{{ heroSlides[activeSlide].text }}</span>
              </div>
              <div class="ab-diorama-tabs" role="tablist" aria-label="实机视角切换">
                <button
                  v-for="(slide, idx) in heroSlides"
                  :key="slide.code"
                  type="button"
                  role="tab"
                  class="ab-diorama-tab"
                  :class="{ active: activeSlide === idx }"
                  :aria-selected="activeSlide === idx"
                  @click="activeSlide = idx"
                >
                  {{ slide.tab }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 1: WHY IT'S FUN ================= -->
    <section class="ab-chapter" id="design">
      <div class="ab-container">
        <div class="ab-chapter-header">
          <div>
            <div class="ab-chapter-kicker">CHAPTER 01 · DESIGN PHILOSOPHY</div>
            <h2 class="ab-chapter-title">为什么好玩：<br />藏在球场里的四重设计巧思</h2>
          </div>
          <p class="ab-chapter-desc">
            棒球游戏常常陷入两个极端：要么沉重到满屏复杂数值，要么轻浮到沦为节奏点点乐。我们用四个克制而犀利的设计选择，把这项运动最迷人的心理拉锯装进一台暖阳微缩球场里。
          </p>
        </div>

        <div class="ab-pillar-stack">
          <!-- Pillar 01 -->
          <article class="ab-pillar-card ab-pillar-feature">
            <div>
              <div class="ab-pillar-meta">
                <span class="ab-pillar-num">01</span>
                <span class="ab-pillar-tag">ANATOMY IS MECHANICS</span>
              </div>
              <h3 class="ab-pillar-title">身体即机制的 14 只动物</h3>
              <p class="ab-pillar-copy">
                这里的动物绝不是“换皮贴图加不同数值”。每一种生物的<strong>物理体态与行为直觉</strong>都与九大守位深度耦合——看一眼它们站在场上的轮廓，你就立刻懂它能接住什么球、又怕什么打法。
              </p>

              <div class="ab-specimen-grid">
                <div class="ab-specimen">
                  <div class="ab-specimen-head">
                    <span class="ab-specimen-name">长臂猿</span>
                    <span class="ab-specimen-role">投手 P</span>
                  </div>
                  <p class="ab-specimen-desc">超长双臂带来极具压迫感的侧臂高速火球，守备时更能以「猿臂长捞」极限截杀高空与水平大范围强袭球。</p>
                </div>
                <div class="ab-specimen">
                  <div class="ab-specimen-head">
                    <span class="ab-specimen-name">蜘蛛</span>
                    <span class="ab-specimen-role">本垒捕手 C</span>
                  </div>
                  <p class="ab-specimen-desc">盘踞本垒后方织网拦截，将刁钻坏球与高速擦棒球稳稳锁死在捕手防区。</p>
                </div>
                <div class="ab-specimen">
                  <div class="ab-specimen-head">
                    <span class="ab-specimen-name">鼹鼠</span>
                    <span class="ab-specimen-role">左外野 LF</span>
                  </div>
                  <p class="ab-specimen-desc">默认钻地潜行穿行巨石 / 灌木 / 积雪，按 L 破土而出瞬间稳接 2.2m 内来球——但出土前天然接不到高飞球，弱点本身就是战术入口。</p>
                </div>
                <div class="ab-specimen">
                  <div class="ab-specimen-head">
                    <span class="ab-specimen-name">猫头鹰</span>
                    <span class="ab-specimen-role">控球投手 P</span>
                  </div>
                  <p class="ab-specimen-desc">静谧曲球与极小散布圆的控球大师，用精准切角与节奏变化折磨打者的选球耐心。</p>
                </div>
              </div>
            </div>

            <div class="ab-plate-box">
              <img :src="plates.gibbon" alt="长臂猿主投、熊打者与蜘蛛捕手同场的 3D 球场画面" loading="lazy" />
              <div class="ab-plate-footer">
                <span>长臂猿登板主投，蜘蛛镇守本垒，鼹鼠潜伏左外野</span>
                <code>FIG. 02 · ROSTER</code>
              </div>
            </div>
          </article>

          <!-- Pillar 02 & 03 Pair -->
          <div class="ab-pillar-two-col">
            <!-- Pillar 02 -->
            <article class="ab-pillar-card">
              <div class="ab-pillar-meta">
                <span class="ab-pillar-num">02</span>
                <span class="ab-pillar-tag">COUCH MULTIPLAYER</span>
              </div>
              <h3 class="ab-pillar-title">单屏多人的静音防窥哲学</h3>
              <p class="ab-pillar-copy">
                同一块屏幕、朋友就坐在身旁，投手如何守住配球秘密？答案是极度克制的声画减法：盲选球路时<strong>全档位共用同一中性短音</strong>，光标顶到边缘则<strong>彻底静音</strong>，杜绝对手靠“声音停没停”听音辨位；再以<strong>「位置集」</strong>统一攻守归属与四色光环，2v2 / 4v4 攻防切换零割裂；2v2 垒上有人时一人控打者、一人控领先跑者，守备时外野长传由内野人类队友接力二次出手。
              </p>

              <div class="ab-plate-box">
                <img :src="plates.blindPitch" alt="单屏多人盲选与 P1 至 P4 位置集光环实机截图" loading="lazy" />
                <div class="ab-plate-footer">
                  <span>P1–P4 脚下四色光环 + 底部盲选提示</span>
                  <code>FIG. 03 · BLIND PITCH</code>
                </div>
              </div>

              <div class="ab-schematic-box">
                <div class="ab-schematic-label">
                  <span>Acoustic Masking · 防听音辨位声学机制</span>
                  <span>5 TIERS</span>
                </div>
                <div class="ab-acoustic-track">
                  <span class="ab-edge-mute">到边静音</span>
                  <div class="ab-tone-slot"><div class="ab-tone-bars"><i style="height:6px" /><i style="height:12px" /><i style="height:8px" /></div><span>内角</span></div>
                  <div class="ab-tone-slot"><div class="ab-tone-bars"><i style="height:6px" /><i style="height:12px" /><i style="height:8px" /></div><span>偏内</span></div>
                  <div class="ab-tone-slot"><div class="ab-tone-bars"><i style="height:6px" /><i style="height:12px" /><i style="height:8px" /></div><span>红中</span></div>
                  <div class="ab-tone-slot"><div class="ab-tone-bars"><i style="height:6px" /><i style="height:12px" /><i style="height:8px" /></div><span>偏外</span></div>
                  <div class="ab-tone-slot"><div class="ab-tone-bars"><i style="height:6px" /><i style="height:12px" /><i style="height:8px" /></div><span>外角</span></div>
                  <span class="ab-edge-mute">到边静音</span>
                </div>
                <p class="ab-schematic-foot">五个档位发出完全一致的中性短音，无视觉光标外泄；撞墙不响，对手永远猜不透你到底停在第几格。</p>
              </div>
            </article>

            <!-- Pillar 03 -->
            <article class="ab-pillar-card">
              <div class="ab-pillar-meta">
                <span class="ab-pillar-num">03</span>
                <span class="ab-pillar-tag">5×5 STRIKEBOX DUEL</span>
              </div>
              <h3 class="ab-pillar-title">5×5 九宫格与好坏球心理战</h3>
              <p class="ab-pillar-copy">
                棒球最窒息的乐趣，在于球离手那零点几秒里“赌他挥不挥”的心理悬停。我们构建了<strong>内 3×3 好球区 + 外圈 16 格引诱坏球</strong>的离散矩阵，叠加球数压力与投手控球散布，将真实棒球的配球博弈浓缩进极简两键直觉中。本地整合版进一步统一键位：全阶段 `L` 放技能、四垒统一 Switch Pro 物理菱形（右 A 一垒 / 上 X 二垒 / 左 Y 三垒 / 下 B 本垒）；投球双模式都先 A 合手套、A/B/X/Y 盲选球种，经典按住 ZL 起 1/4 圆弧表 ZR 出手、现代选完直接 ZR；打击 ZL 蓄力后 ZR 强打 / R 巧打、不蓄力直接 R 或 ZR 触击；手柄用左摇杆连续定位，键盘保留 5×5 格点。
              </p>

              <div class="ab-plate-box">
                <img :src="plates.strikebox" alt="猫头鹰投手投球时的 5×5 离散落点与 3×3 好球框实机截图" loading="lazy" />
                <div class="ab-plate-footer">
                  <span>猫头鹰控球落点 (+1,+1 · 右上好球区)</span>
                  <code>FIG. 04 · 5×5 MATRIX</code>
                </div>
              </div>

              <StrikeboxDemo />
            </article>
          </div>

          <!-- Pillar 04 -->
          <article class="ab-pillar-card ab-pillar-feature reverse">
            <div class="ab-plate-box">
              <img :src="plates.aerial" alt="微缩球场高空俯瞰视角：双人守备光环与击球弹道" loading="lazy" />
              <div class="ab-plate-footer">
                <span>高空全景视角：垒包节奏与双人守备补位一目了然</span>
                <code>FIG. 05 · BASERUNNING A</code>
              </div>
            </div>

            <div>
              <div class="ab-pillar-meta">
                <span class="ab-pillar-num">04</span>
                <span class="ab-pillar-tag">UNLEARNING BAD INSTINCTS</span>
              </div>
              <h3 class="ab-pillar-title">反直觉的推翻与重塑：<br />告别“跑过头被触杀”的挫败感</h3>
              <p class="ab-pillar-copy">
                旧版沿用了街机常见的“跑者自动往前冲、玩家狂按 S 紧急刹车”。但实机试玩告诉我们：球打出去的瞬间，视线全在外野飞球上，稍微走神跑者就冲过安全垒白白送死。我们在 12-12 凌晨果断推翻旧案，重塑为<strong>跑垒方案 A</strong>。
              </p>

              <div class="ab-compare-pair">
                <div class="ab-compare-box old">
                  <div class="ab-compare-kicker">OLD · 已推翻</div>
                  <div class="ab-compare-head">自动连冲 + 按 S 刹车</div>
                  <p class="ab-compare-text">默认持续冒险冲垒，玩家反应稍慢就会跑过头遭到触杀，挫败感远大于爽感。</p>
                </div>
                <div class="ab-compare-box new">
                  <div class="ab-compare-kicker">PLAN A · 现行重塑</div>
                  <div class="ab-compare-head">安全垒自动停 + 强迫保护</div>
                  <p class="ab-compare-text">到达安全垒自动停稳；按进垒时优先驱动当前玩家领跑者，并自带强迫进垒保护，只把风险留给有意识的豪赌。</p>
                  <p class="ab-compare-text" style="margin-top:10px">本地验收版 7fa3b23 又加入主动离垒 / 回垒、经典假牵（方向 + R）与真牵（方向 + ZR）、现代真牵（方向 + R）、2v2 领先跑者分工，以及野手 <code>R</code> 回传投手与踩丘登板拉镜的活球回合流（带回滚开关）。</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 2: PROGRESS BENTO DASHBOARD ================= -->
    <section class="ab-chapter" id="progress">
      <div class="ab-container">
        <div class="ab-chapter-header">
          <div>
            <div class="ab-chapter-kicker">CHAPTER 02 · ROADMAP TO 1.0</div>
            <h2 class="ab-chapter-title">目标拆解与实时进度</h2>
          </div>
          <p class="ab-chapter-desc">
            2026-12-26 交付的 1.0 不是把所有构想堆砌完毕，而是把「现在就能和朋友痛快打满一整场」做到无可挑剔。以下是当前真实进度的透明拆解。
          </p>
        </div>

        <div class="ab-bento-grid">
          <!-- Hero Metric Card -->
          <div class="ab-bento-card ab-bento-hero-metric">
            <div>
              <div class="ab-metric-kicker">1.0 MILESTONE OVERVIEW</div>
              <div class="ab-metric-big">99<small>%</small></div>
              <p class="ab-metric-sub">线上 v2-m6 是稳定基线；本地验收版已合流到 Wave 14（<code>7fa3b23</code>：统一键位、14 动物技能与 28 关真引擎教学、离垒与真假牵制、2v2 攻防分工与接力、动作精修、双模式活球登板），待实机验收后冲刺 12.26 打包。</p>
            </div>
            <div class="ab-metric-date-pill">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="8" y="1.8" width="8.7" height="8.7" rx="1.2" transform="rotate(45 8 1.8)" stroke="#D99B26" stroke-width="1.5" />
              </svg>
              <span>TARGET · 2026.12.26</span>
            </div>
          </div>

          <!-- Three-Channel Track Matrix -->
          <div class="ab-bento-card ab-bento-tracks">
            <div class="ab-bento-card-head">
              <h3 class="ab-bento-card-title">三条版本轨道 · 严格口径区分</h3>
              <span class="ab-bento-card-hint">SEPARATION OF RELEASE CHANNELS</span>
            </div>

            <div class="ab-tracks-grid">
              <div class="ab-track-item">
                <div>
                  <div class="ab-track-status"><span class="ab-status-dot" /><span>稳定基线标签</span></div>
                  <div class="ab-track-code">main · v2-m6</div>
                </div>
                <div>
                  <div class="ab-track-label">全线收口 · v2-m6 整体存档</div>
                  <p class="ab-track-desc">10 动物九守位、Rules V2、三步赛前、5×5 九宫格、视听打击感、规则补强，以及 Wave 1 / 1.5 / 2.5 / 3 / 3.5 全部入主线。</p>
                </div>
                <div class="ab-track-tests">50 套件 + 12 帧冒烟，4,845/4,845 通过</div>
              </div>

              <div class="ab-track-item is-live">
                <div>
                  <div class="ab-track-status"><span class="ab-status-dot gold" /><span>当前线上 Web 预览</span></div>
                  <div class="ab-track-code">Web · v2-m6</div>
                </div>
                <div>
                  <div class="ab-track-label">与主分支同步的公开预览</div>
                  <p class="ab-track-desc">GitHub Pages 与国内 2C2G HTTP 镜像均已更新到 v2-m6，打开即玩：Squad Strike 选人、开屏 3D 实战、3D 球棒打击、垒间夹杀与 9 局。</p>
                </div>
                <div class="ab-track-tests">4,845 项全绿 · 公开可玩</div>
              </div>

              <div class="ab-track-item is-local">
                <div>
                  <div class="ab-track-status"><span class="ab-status-dot terra" /><span>最新实机候选 · Wave 17（待签收）</span></div>
                  <div class="ab-track-code">feat/w17-match-rescue · 68ccc92</div>
                </div>
                <div>
                  <div class="ab-track-label">Wave 17-A/B · UI v3 定稿实装 + 25 条反馈与 QA01 入库</div>
                  <p class="ab-track-desc">选人守备图 2D 动物头像 + 红蓝筹码虚线占位；投打去左上角、红蓝记分板与判区延长 0.8s；守备呼吸接球圈/球影高度箭头/放大高亮亮青贴身键/角落 P1·P2 席位；教学目标勾选 + 半透明避挡对白 + 实体键帽 + 28 关 0.5× 慢放。击球无力取证为默认仰角偏低（同初速 45.30 m/s，Perfect 仰角 2.51°），待实机确认再调不盲调；AI 早击与 AI 扑垒慢已修。稳定预览仍 7fa3b23，12-17 留档仍 05c7306。</p>
                </div>
                <div class="ab-track-tests">115/115 套件 + 12 帧烟测 · 143,786 断言 0 FAIL/ERROR</div>
              </div>
            </div>
          </div>

          <!-- 7 Dimensions Progress Bars -->
          <div class="ab-bento-card ab-bento-bars">
            <div class="ab-bento-card-head">
              <h3 class="ab-bento-card-title">1.0 核心维度完成度拆解</h3>
              <span class="ab-bento-card-hint">7 CORE DIMENSIONS · AS OF 2026.12.16</span>
            </div>

            <div class="ab-progress-matrix">
              <div v-for="item in progressBars" :key="item.name" class="ab-prog-row">
                <div class="ab-prog-top">
                  <span class="ab-prog-name">{{ item.name }}</span>
                  <span class="ab-prog-pct" :class="{ low: item.tone === 'terra' }">{{ item.pct }}%</span>
                </div>
                <div class="ab-prog-rail">
                  <div
                    class="ab-prog-fill"
                    :class="item.tone"
                    :style="{ width: `${item.pct}%` }"
                  />
                </div>
                <p class="ab-prog-note">{{ item.note }}</p>
              </div>
            </div>
          </div>

          <!-- Objective Calibration Note -->
          <div class="ab-bento-caliber">
            <div>
              <strong>客观口径说明：</strong>以上百分比为按 1.0 功能清单估算的完成度，而非工时统计；线上 Web 预览严格在「全量自动化测试通过 + 本地实机试玩验收」两道关卡全部达成后才对外同步。
              <a class="ab-inline-more" :href="links.progress">查看完整拆解 →</a>
            </div>
            <span class="ab-caliber-tag">STRICT QA GATE</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 3: DIRECTOR'S DECISION LOG ================= -->
    <section class="ab-chapter" id="decisions">
      <div class="ab-container">
        <div class="ab-chapter-header">
          <div>
            <div class="ab-chapter-kicker">CHAPTER 03 · DIRECTOR'S LOG</div>
            <h2 class="ab-chapter-title">制作人关键决策志</h2>
          </div>
          <p class="ab-chapter-desc">
            不写枯燥的工程流水账，只记录四天里真正扭转方向、塑造这款游戏独特气质的五次关键拐点。
            <a class="ab-inline-more" :href="links.decisions">阅读全部决策档案 →</a>
          </p>
        </div>

        <div class="ab-timeline-list">
          <article
            v-for="item in decisions"
            :key="item.title"
            class="ab-decision-item"
            :class="{ latest: item.latest }"
          >
            <div class="ab-decision-date-col">
              <time class="ab-decision-date" :datetime="item.datetime">{{ item.date }}</time>
              <span class="ab-decision-badge">{{ item.badge }}</span>
            </div>
            <div>
              <h3 class="ab-decision-title">{{ item.title }}</h3>
              <p class="ab-decision-body">{{ item.body }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= FOOTER & PORTALS ================= -->
    <footer class="ab-site-footer" id="portals">
      <div class="ab-container">
        <div class="ab-footer-grid">
          <div>
            <div class="ab-footer-brand-name">Animal Baseball <span>v2</span></div>
            <p class="ab-footer-colophon">
              一款用真 3D 微缩球场承载棒球心理博弈与沙发派对快乐的独立游戏。由制作人主导决策与实机验收，协同多 Agent 研发团队持续打磨，奔赴 2026-12-26 1.0 发布。
            </p>
          </div>

          <div>
            <div class="ab-footer-heading">Play Now · 在线试玩</div>
            <ul class="ab-footer-links">
              <li><a :href="links.play" target="_blank" rel="noopener">在线试玩（HTTPS · GitHub Pages）</a></li>
              <li><a :href="links.ghVideo" target="_blank" rel="noopener">实机流程演示视频</a></li>
              <li><span style="opacity:.66">国内镜像的试玩需 HTTPS 域名，配置后启用；当前镜像仅提供博客与下载。</span></li>
            </ul>
          </div>

          <div>
            <div class="ab-footer-heading">Guide &amp; Builds · 手册与下载</div>
            <ul class="ab-footer-links">
              <li><a :href="links.manual">玩家手册（14 动物与键位速查）</a></li>
              <li><a :href="links.mirrorDownloads" target="_blank" rel="noopener">macOS / Web 离线包（当前 v2-m3 · 镜像）</a></li>
              <li><a :href="links.ghRelease" target="_blank" rel="noopener">GitHub Release（桌面 zip 当前 v2-m3）</a></li>
            </ul>
          </div>

          <div>
            <div class="ab-footer-heading">Archives · 开发档案</div>
            <ul class="ab-footer-links">
              <li><a :href="links.progress">完整进度与 1.0 范围拆解</a></li>
              <li><a :href="links.changelog">每日更新记录</a></li>
              <li><a :href="links.latestDevlog">最新开发日志</a></li>
              <li><a :href="links.teamDiary">Agent 团队协作日记</a></li>
              <li><a :href="links.media">媒体库（实机图与短片）</a></li>
              <li><a :href="links.factory">研发车间看板</a></li>
            </ul>
          </div>
        </div>

        <div class="ab-footer-bottom">
          <span>ANIMAL BASEBALL V2 · OFFICIAL DEVLOG</span>
          <span>GODOT 4.6.3 · WEBASSEMBLY · BUILT WITH CRAFT</span>
        </div>
      </div>
    </footer>
  </div>
</template>
