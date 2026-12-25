<script setup>
import { withBase } from 'vitepress'
const bars = [
  { name: '14 动物阵容、9 守位与专属技能', pct: 99, note: '21 只动物满编（真八爪章鱼 8 球种 + 长颈鹿 OF/1B）；全员 T2.5 贴纸与雕塑 3D 模型。' },
  { name: '核心棒球规则与双模式操作', pct: 99, note: '多槽独立 CD、动态隧道进垒圈、引棒/预瞄/双键守备、暴传镜像、星港湾海风、6 球场差异墙与分差扣倒。' },
  { name: '赛前流程与纸签 UI', pct: 98, note: '主菜单二级纸签、暂停 3 Tab、教练对话框、MVP 颁奖、杯赛自定义与棒球 101 18 集慢节奏重做（已审待合流）；Wave 36 双头像羁绊提示、- 键真实动物头像面板与约 1.1s 非遮挡 QTE、全仓图形化键帽。' },
  { name: '6 座真机球场与 4 大模式', pct: 98, note: '6 座真机 Metal 球场卡 + MLB 差异本垒打墙；本垒打大赛 / 冠军杯 / 绝境挑战 / 打靶全开。' },
  { name: '视听演出与街机手感', pct: 98, note: 'Wave 30-D 大场面 5 项演出落地（5 档打击冲击 / 再见击杀 / 绕垒 / 踩垒回放 / 挥棒慢镜）；动态 BGM、42 动物萌声与 174 条解说。' },
  { name: '本地多人 1–8 人（1v1 / 2v2 / 4v4）', pct: 92, note: '4v4 8 席已实装；1v1/2v2 经典+现代混编 706 项压测 + 4 组合多席位 PVP 高压压测全过。' },
  { name: '发布与打包（Web / macOS / 镜像）', pct: 92, note: 'Wave 36 RC5（824ee66）Kuro 验收通过，正式定档 12.26 1.0 新基线：原生 4K 117.79 FPS / P95 9.65 ms、190/190 全绿、五轮 DeepSeek 跨模型只读终审 PASS；RC2 / RC3 / Wave 31 留档；正式 1.0 包 12.26 前发布。' }
]
const tracks = [
  { tag: '12.26 1.0 新基线 · 已验收', title: 'Wave 36 RC5 · 永久留档基线', ver: '824ee66', desc: '原生 4K 117.79 FPS / P95 9.65 ms + 外野墙防抖 + 60 球零增长 + 85 枚图形键帽 + 63 枚出局贴图 + 真实 3D 回放；五轮 DeepSeek 跨模型只读终审 PASS，190/190 全绿，Kuro 正式验收通过。', tone: 'terra' },
  { tag: '已留档候选', title: 'Wave 36 RC3 · 4K 减负 + 2× MSAA 候选', ver: '07742d8', desc: '4K 渲染减负 87.5% + 外野墙防抖 + 60 球零泄漏 + 全仓图形化键帽；两轮 DeepSeek 跨模型严审 PASS，189/189 全绿。', tone: '' },
  { tag: '已留档 RC2', title: 'Wave 34 RC2 · 41/41 清零与 21 动物满编', ver: 'd57cbee', desc: '41/41 实机反馈清零 + 21 动物满编（真八爪章鱼 8 球种 + 长颈鹿）；185/185 全绿，RC2 独立预览包留档未动。', tone: '' },
  { tag: '80%+ 封存版', title: 'Wave 31 · 21/21 全功能完整版', ver: '7f7f75e', desc: '21/21 齐活（20 动物 + 棒球 101 7 课 + 全 UI），177/177 全绿；永久封存原样保留。', tone: 'cobalt' },
  { tag: '上一封板', title: 'Wave 30-D · 大场面与手感冲刺版', ver: '2a5469d', desc: '9 项局内手感 + 2v2 混编底盘修复、5 项大场面演出；174/174 全绿，预览包已出。', tone: '' },
  { tag: '上一封板', title: 'Wave 29-E/F · T2.5 视觉统一版', ver: 'd94a371', desc: 'T2.5 全套 14×2 头像 + 30 成就 + 6 荣誉徽章 + 候选 C 狐尾破风棒球图标入库。', tone: '' },
  { tag: '上一封板', title: '晨间惊艳典藏版', ver: '721ab83', desc: '雕塑手办模型、6 座微缩生态球场、4 大模式与真机 Metal R2 12 景。', tone: '' },
  { tag: '内部留档基线', title: 'v2-m6 Web 预览', ver: 'c443344', desc: '10 动物九守位、Rules V2、三步赛前与 5×5 九宫格；当前线上试玩入口暂未开放（待 1.0 正式发布）。', tone: '' }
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
  ['Wave 34 RC2', '41/41 实机反馈清零 + 21 动物满编（章鱼 8 球种 + 长颈鹿），185/185 全绿，独立预览包 Wave34-All41-RC2-Preview-d57cbee 已就绪'],
  ['Wave 36 RC3', '4K 渲染减负 87.5% + 外野墙防抖 + 60 球零泄漏 + 全仓图形化键帽；两轮 DeepSeek 跨模型严审 PASS，189/189 全绿'],
  ['Wave 36 RC5', 'Kuro 验收通过并永久留档为 12.26 1.0 新基线（824ee66 / archive/w36-rc5-10-baseline-20261224）：原生 4K 117.79 FPS / P95 9.65 ms + 60 球零增长 + 85 枚图形键帽 + 63 枚出局贴图 + 五轮终审 PASS，190/190 全绿']
]
</script>

<template>
  <div class="t25-page">
    <header class="t25-page-head">
      <span class="t25-kicker">Progress · 项目进度</span>
      <h1 class="t25-h1">1.0 已经走到<em>最后一段。</em></h1>
      <p class="t25-lead">目标 2026-12-26 交付完整体验版：规则、赛前排阵、经典/现代双模式、本地多人、视听打磨与发布。<b>Wave 36 RC5（824ee66）</b>已获 Kuro 正式验收，永久留档为 <b>12.26 1.0 新基线</b>：原生 4K 117.79 FPS / P95 9.65 ms、60 球零增长、85 枚图形键帽、63 枚出局贴图与五轮 DeepSeek 跨模型只读终审 PASS，190/190 全绿。</p>
      <div class="t25-chips" style="margin-top:18px">
        <span class="t25-chip t25-chip--terra">1.0 整体约 99%</span>
        <span class="t25-chip">最新 824ee66</span>
        <span class="t25-chip">190/190 全绿</span>
        <span class="t25-chip">RC5 五轮终审 PASS</span>
        <span class="t25-chip">12.26 1.0 新基线已定档</span>
        <a class="t25-chip" :href="withBase('/review/#round-v2-w41-all24-real-capture')">Wave 41 24 动物实拍 15 图 ↗</a>
        <a class="t25-chip" :href="withBase('/changelog/')">最新开发日志 ↗</a>
        <a class="t25-chip" :href="withBase('/review/3d-pilot-60fps/')">60fps 真 3D 展厅 ↗</a>
        <a class="t25-chip" :href="withBase('/review/#round-v2-w36-ui-polish')">Wave 36 全 9 图 ↗</a>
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
        <div><b style="font-size:15px">最新日志：Wave 38 RC8 留档新开发基线 · 12.26 1.0 稳定版仍守 RC5</b><div class="t25-small">Wave 41 206/206 唯一 PASS、DeepSeek 终审 PASS；24 动物完全体 15 张真实引擎实拍已上 /review/。</div></div>
        <div class="t25-chips">
          <a class="t25-btn" :href="withBase('/changelog/')">看最新日志 →</a>
          <a class="t25-btn t25-btn--ghost t25-btn--sm" :href="withBase('/review/#round-v2-w41-all24-real-capture')">Wave 41 24 动物实拍 15 图</a>
          <a class="t25-btn t25-btn--ghost t25-btn--sm" :href="withBase('/review/3d-pilot-60fps/')">60fps 3D 展厅</a>
          <a class="t25-btn t25-btn--ghost t25-btn--sm" :href="withBase('/review/#round-v2-w36-ui-polish')">Wave 36 9 图</a>
          <a class="t25-btn t25-btn--ghost t25-btn--sm" :href="withBase('/defense-iq/')">守备实验室 v5</a>
        </div>
      </div>
    </section>

    <TunicFooter />
  </div>
</template>
