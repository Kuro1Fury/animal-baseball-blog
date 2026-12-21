<script setup>
import { withBase } from 'vitepress'
const bars = [
  { name: '14 动物阵容、9 守位与专属技能', pct: 99, note: '21 只动物满编（真八爪章鱼 8 球种 + 长颈鹿 OF/1B）；全员 T2.5 贴纸与雕塑 3D 模型。' },
  { name: '核心棒球规则与双模式操作', pct: 99, note: '多槽独立 CD、动态隧道进垒圈、引棒/预瞄/双键守备、暴传镜像、星港湾海风、6 球场差异墙与分差扣倒。' },
  { name: '赛前流程与纸签 UI', pct: 98, note: '主菜单二级纸签、暂停 3 Tab、教练对话框、练习自定义、街机 21 贴纸、MVP 颁奖、杯赛自定义与棒球 101 10 集全齐活。' },
  { name: '6 座真机球场与 4 大模式', pct: 98, note: '6 座真机 Metal 球场卡 + MLB 差异本垒打墙；本垒打大赛 / 冠军杯 / 绝境挑战 / 打靶全开。' },
  { name: '视听演出与街机手感', pct: 98, note: 'Wave 30-D 大场面 5 项演出落地（5 档打击冲击 / 再见击杀 / 绕垒 / 踩垒回放 / 挥棒慢镜）；动态 BGM、42 动物萌声与 174 条解说。' },
  { name: '本地多人 1–8 人（1v1 / 2v2 / 4v4）', pct: 92, note: '4v4 8 席已实装；1v1/2v2 经典+现代混编 706 项压测 + 4 组合多席位 PVP 高压压测全过。' },
  { name: '发布与打包（Web / macOS / 镜像）', pct: 92, note: 'Wave34-All41-RC2-Preview-d57cbee 独立预览包已就绪（真机 Metal/手柄待验收）；正式 1.0 包 12.26 前发布。' }
]
const tracks = [
  { tag: '当前最新封板', title: 'Wave 34 RC2 · 41/41 清零与 21 动物满编', ver: 'd57cbee', desc: '41/41 实机反馈清零 + 21 动物满编（真八爪章鱼 8 球种 + 长颈鹿）；185/185 全绿，RC2 独立预览包已就绪（待实机验收）。', tone: 'terra' },
  { tag: '80%+ 封存版', title: 'Wave 31 · 21/21 全功能完整版', ver: '7f7f75e', desc: '21/21 齐活（20 动物 + 棒球 101 7 课 + 全 UI），177/177 全绿；永久封存原样保留。', tone: 'cobalt' },
  { tag: '上一封板', title: 'Wave 30-D · 大场面与手感冲刺版', ver: '2a5469d', desc: '9 项局内手感 + 2v2 混编底盘修复、5 项大场面演出；174/174 全绿，预览包已出。', tone: '' },
  { tag: '上一封板', title: 'Wave 29-E/F · T2.5 视觉统一版', ver: 'd94a371', desc: 'T2.5 全套 14×2 头像 + 30 成就 + 6 荣誉徽章 + 候选 C 狐尾破风棒球图标入库。', tone: '' },
  { tag: '上一封板', title: '晨间惊艳典藏版', ver: '721ab83', desc: '雕塑手办模型、6 座微缩生态球场、4 大模式与真机 Metal R2 12 景。', tone: '' },
  { tag: '线上稳定基线', title: 'v2-m6 Web 预览', ver: 'c443344', desc: '10 动物九守位、Rules V2、三步赛前与 5×5 九宫格；线上试玩走 HTTPS。', tone: '' }
]
const milestones = [
  ['M1–M3', '训练场 → 三局人机 → 10 动物 + Rules V2，首版 Web/zip 发布'],
  ['M4–M5', '本地多人三步菜单、5×5 九宫格、视听与三项规则补强'],
  ['v2-m6', '50 套件 4,845/4,845 全绿，线上 Web 与双站同步'],
  ['Wave 4–14', '6 球场/3 天气、14 动物、统一键位、经典模式与 28 关教学'],
  ['Wave 15–19', '金属/纸签 UI、G2 V5、现代自动接球、Wave 19 封板 089a581'],
  ['Wave 22–27', '晨间惊艳典藏版 721ab83：雕塑模型、6 球场、4 模式、Metal R2'],
  ['Wave 28–29', '真机球场卡入库；T2.5 全套 2D 资产 + 候选 C 图标入库（d94a371），171/171 全绿，独立预览包已导出'],
  ['Wave 30', '局内手感 9 项 + 2v2 混编 706 项压测、大场面 5 项演出（2a5469d），174/174 全绿，独立预览包已导出'],
  ['Wave 31', '21/21 全功能完整版（20 动物满编 + 棒球 101 7 课 + 全 UI），177/177 全绿，独立预览包 Wave31-All21-Complete-Preview-7f7f75e 已就绪（80%+ 封存版保留）'],
  ['Wave 34 RC2', '41/41 实机反馈清零 + 21 动物满编（章鱼 8 球种 + 长颈鹿），185/185 全绿，独立预览包 Wave34-All41-RC2-Preview-d57cbee 已就绪']
]
</script>

<template>
  <div class="t25-page">
    <header class="t25-page-head">
      <span class="t25-kicker">Progress · 项目进度</span>
      <h1 class="t25-h1">1.0 已经走到<em>最后一段。</em></h1>
      <p class="t25-lead">目标 2026-12-26 交付完整体验版：规则、赛前排阵、经典/现代双模式、本地多人、视听打磨与发布。最新封板 d57cbee（Wave 34 RC2）：41/41 实机反馈清零 + 21 动物满编（真八爪章鱼 8 球种 + 长颈鹿），185/185 全绿，RC2 独立预览包已就绪；等待实机验收与 12.26 正式发布。</p>
      <div class="t25-chips" style="margin-top:18px">
        <span class="t25-chip t25-chip--terra">1.0 整体约 99%</span>
        <span class="t25-chip">最新 d57cbee</span>
        <span class="t25-chip">185/185 全绿</span>
        <span class="t25-chip">21 动物 · 41/41 清零</span>
        <span class="t25-chip">RC2 就绪</span>
      </div>
    </header>

    <section class="t25-section">
      <div class="t25-grid cols-2">
        <article v-for="t in tracks" :key="t.ver" class="t25-card t25-card-pad">
          <div class="t25-chips"><span class="t25-tag" :class="t.tone === 'terra' ? 't25-tag--terra' : (t.tone === 'cobalt' ? 't25-tag--cobalt' : (t.tone === 'gold' ? 't25-tag--gold' : ''))">{{ t.tag }}</span><span class="t25-mono">{{ t.ver }}</span></div>
          <h3 class="t25-h3" style="margin-top:10px;font-size:18px">{{ t.title }}</h3>
          <p class="t25-p" style="margin-top:6px">{{ t.desc }}</p>
        </article>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">1.0 目标拆解</span>
          <h2 class="t25-h2" style="margin-top:10px">哪些已经落地，哪些还在收口。</h2>
        </div>
      </div>
      <div class="t25-grid cols-2">
        <div v-for="(b, i) in bars" :key="b.name" class="t25-progress-card">
          <div class="t25-progress-row"><span>{{ b.name }}</span><b>{{ b.pct }}%</b></div>
          <div class="t25-bar" :class="{ 't25-bar--terra': i >= 4 }"><i :style="{ width: b.pct + '%' }"></i></div>
          <p class="t25-small">{{ b.note }}</p>
        </div>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-section-head">
        <div class="t25-left">
          <span class="t25-kicker">里程碑</span>
          <h2 class="t25-h2" style="margin-top:10px">从 2D 原型到 1.0 封板。</h2>
        </div>
      </div>
      <div class="t25-card">
        <div v-for="m in milestones" :key="m[0]" style="padding:14px 18px;border-top:1px solid var(--t25-line);display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:baseline" class="t25-ms-row">
          <span class="t25-mono" style="color:var(--t25-terra)">{{ m[0] }}</span>
          <span style="font-size:13.5px;color:var(--t25-ink-2)">{{ m[1] }}</span>
        </div>
      </div>
    </section>

    <section class="t25-section">
      <div class="t25-card t25-card-pad" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center">
        <div><b style="font-size:15px">想看最近每天具体做了什么？</b><div class="t25-small">每日更新已改成 Visual Changelog 卡片流，10 秒看懂当天成果与实际画面。</div></div>
        <a class="t25-btn" :href="withBase('/changelog/')">看每日更新 →</a>
      </div>
    </section>

    <TunicFooter />
  </div>
</template>
