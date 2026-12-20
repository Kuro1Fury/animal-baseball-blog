<script setup>
import { withBase } from 'vitepress'

const items = [
  { date: '2026-12-20', title: 'T2.5 已锁定为全项目长期艺术基调', text: 'T2 清爽粗线 × T3 角色与冷影融合为 T2.5：粗黑外轮廓 + 高亮受光面 + 球衣滚边/手套缝线与克制冷紫网点；已锁定为全项目长期艺术基调，28 头像 / 30 成就 / 6 荣誉徽章与候选 C 狐尾破风棒球 App 图标全部入库 d94a371，171/171 全绿、独立预览包已导出。', thumb: '/images/review/preview-w29b-01-fusion.jpg', tag: '视觉' },
  { date: '2026-12-16', title: '离垒 / 真假牵制 / 2v2 分工 / 活球登板', text: '垒上可离垒并配 AI 自动离垒；经典 方向+R 假牵 / 方向+ZR 真牵，现代 方向+R 真牵；活球不强制结算，按 R 轻抛回传 / 走回投手丘登板，并留回滚开关。', thumb: '/images/review/preview-w22-r2-03-draft.jpg', tag: '玩法' },
  { date: '2026-12-16', title: '全游戏统一键位与双模式操作', text: '投 / 打 / 守 / 跑统一 L 放技能；四垒按 Switch Pro 物理菱形 A 一垒 / X 二垒 / Y 三垒 / B 本垒；投球先 A 合手套再 A/B/X/Y 盲选；经典 ZL 准备 → ZR 出手。', thumb: '/images/review/preview-w22-r2-05-liveball.jpg', tag: '操作' },
  { date: '2026-12-15', title: '守备 2D 范围、单球结算与教学连贯性', text: '守备范围改偏 2D 平面可视化；每次单球结果都有居中醒目提示；教学带传球收尾，所有动画完整演完不半途刷新。', thumb: '/images/review/preview-w18-04-fielding.jpg', tag: '手感' },
  { date: '2026-12-15', title: '14 动物技能调整通过：先想好再做', text: '鼹鼠钻地被动 + L 破土稳接、各投手独立球种池、夸张直观技能动画通过；没想清楚的机制先搁置，不提前写代码。', thumb: '/images/review/preview-w22-r2-04-roster.jpg', tag: '角色' },
  { date: '2026-12-15', title: '经典模式与格斗式教学关定稿', text: '经典全四阶段 ZL → ZR 配 1/4 圆弧表；教学按 GGST / 街霸 6 做 6 课基础 + 28 关真引擎角色挑战；这轮打磨完成前不推进抽卡与装备。', thumb: '/images/review/preview-w22-r2-01-title.jpg', tag: '玩法' },
  { date: '2026-12-15', title: '每天晚间验收后合流并更新博客', text: '不等固定节点：每天晚间 Kuro 实机验收完毕后合流一版并同步博客，形成白天推进 → 晚间验收 → 合流更新 → 夜间接力的日循环。', tag: '流程' },
  { date: '2026-12-14', title: '冰归场地、雪归天气', text: '冰川场地自带随机镜面冰区（保底 ≥58%），雪作为通用天气可叠加任何场地；每两个半局雪扩张一次。', thumb: '/images/metal/stadiums/snow_glacier.png', tag: '球场' },
  { date: '2026-12-14', title: '更新节奏：博客每天更，预览只随大功能', text: '博客每天同步最新进展；线上 Web 预览只在大功能节点且实机验收通过后刷新，避免分不清哪版可玩。', tag: '发布' },
  { date: '2026-12-12', title: '跑垒操作：方案 A', text: '默认跑到安全垒自动停稳，主动按前进才多抢一垒；多人只作用于最前跑者，自带强迫进垒保护。', thumb: '/images/review/preview-w22-r2-07-sakura.jpg', tag: '玩法' },
  { date: '2026-12-12', title: '2C2G 河源国内镜像', text: '静态内容挂轻量 2C2G 河源镜像（博客与下载）；Web 试玩因 Godot 需要 HTTPS，继续走 GitHub Pages。', tag: '基础设施' },
  { date: '2026-12-12', title: '把多地图与天气提前进 1.0', text: '核心手感稳定后，把地形 / 天气提前进冲刺以增加派对变量；装备、Boss、联网仍留 1.0 之后。', thumb: '/images/metal/stadiums/forest_boulder.png', tag: '范围' },
  { date: '2026-12-11', title: '发布纪律：先本地验收再发 Web 预览', text: '开发完、测试绿不等于可发布；先本地实机试玩验收通过，再更新线上预览。', tag: '发布' },
  { date: '2026-12-11', title: 'DeepSeek 扩权试水与多池分工', text: 'Gemini 做通用开发主力，Claude / Codex 收进稀缺复审池，DeepSeek 扩权实现与运维；一律跨模型复审 + 全量测试兜底。', tag: '协作' },
  { date: '2026-12-11', title: '菜单与 UI 后置重构', text: '选人抖动、菜单层次、开屏单调先记录，等核心手感稳定后统一重构；先出高保真设计预览，确认后再写代码。', thumb: '/images/review/preview-v2-a1-device.jpg', tag: '界面' },
  { date: '2026-12-10', title: '12.26 范围裁剪', text: '1.0 只做完整基础规则 + 赛前排阵 + 本地多人 + 视听打磨 + 发布；本地 2v2 保底、4v4 拉伸，装备 / Boss / 联机后置。', tag: '范围' },
  { date: '2026-12-10', title: 'Tunic 美术风格定调', text: '暖阳手办微缩质感：低多边形清晰轮廓、草坪红土对比、明快队服与干净投影；T2.5 继续沿用这套美学语言。', thumb: '/images/t25/key_art_1600x900.png', tag: '视觉' },
  { date: '2026-12-10', title: '规则从零重写 Rules V2', text: '引入独立跑者状态机、动态 Force/Tag 判定与第三出局计时，不沿用 v1 的简化单垒线逻辑。', tag: '规则' },
  { date: '2026-12-10', title: '全中文 UI + 默认键盘优先', text: '界面、提示与技能说明全部中文；先保证键盘可玩，手柄之后专项验收。', tag: '界面' },
  { date: '2026-12-09', title: '推倒重做 v2：真 3D', text: '放弃 v1 的 2D 假高度原型，基于 Godot 4.6.3 真 3D 从零重做；v1 归档只作参考。', tag: '技术' },
  { date: '2026-12-09', title: '一个人决策 + Agent 团队协作', text: 'Kuro 只定方向、验收与拍板；需求拆解、实现、测试与复审交给 AI Agent 分工，核心产出由另一模型家族独立复审。', tag: '协作' }
]
</script>

<template>
  <div class="t25-page">
    <header class="t25-page-head">
      <span class="t25-kicker">Key Decisions · 关键决策</span>
      <h1 class="t25-h1">方向是拍板出来的，<em>不是堆出来的。</em></h1>
      <p class="t25-lead">这里只留 Kuro 拍板的方向性决定：议题 → 一句结论 → 能看到的落地效果。每条背后的原因与影响，完整版随时可查。</p>
      <div class="t25-chips" style="margin-top:18px">
        <span class="t25-chip">21 条关键拍板</span>
        <span class="t25-chip">2026-12-09 → 2026-12-20</span>
        <a class="t25-chip t25-chip--terra" :href="withBase('/decisions/legacy')">完整旧版决策记录（原因/影响）↗</a>
      </div>
    </header>

    <div class="t25-timeline">
      <article v-for="d in items" :key="d.date + d.title" class="t25-decision" :class="{ 't25-decision--noimg': !d.thumb }">
        <div>
          <div class="t25-decision-date">{{ d.date }} · {{ d.tag }}</div>
          <h3>{{ d.title }}</h3>
          <p>{{ d.text }}</p>
        </div>
        <TunicShot
          v-if="d.thumb"
          :src="withBase(d.thumb)"
          :full="withBase(d.thumb)"
          :title="d.date + ' · ' + d.title"
          :desc="d.text"
          :alt="d.title"
          class="t25-decision-thumb-wrap" />
      </article>
    </div>

    <section class="t25-section">
      <div class="t25-card t25-card-pad" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">
        <div><b style="font-size:15px">每条决策都能在开发日志或协作日记里找到执行过程。</b><div class="t25-small">旧版完整决策记录保留每条的原因、影响与落地记录。</div></div>
        <div class="t25-chips">
          <a class="t25-btn t25-btn--ghost t25-btn--sm" :href="withBase('/decisions/legacy')">完整决策记录 ↗</a>
          <a class="t25-btn t25-btn--sm" :href="withBase('/team-diary/')">Agent 协作日记</a>
        </div>
      </div>
    </section>

    <TunicFooter />
  </div>
</template>
