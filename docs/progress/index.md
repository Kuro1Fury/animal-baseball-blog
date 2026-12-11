# 进度与目标

> 目标：**2026-12-26 交付 1.0 完整体验版**。这一版不是把设计文档里的所有构想都做完，而是把「现在能和朋友痛快玩起来」这一件事做到位。

百分比的估算口径见页末说明。

## 三条版本轨道 {#channels}

<div class="aba-cards">
  <div class="aba-card">
    <h4>main · v2-m3（稳定基线）</h4>
    <p>10 动物九守位、Rules V2 独立跑者状态机、Tunic 暖阳视觉、12 条音效与全中文 UI；对应当前桌面离线 zip（v2-m3）。<strong>1,533 项测试通过</strong>。</p>
  </div>
  <div class="aba-card">
    <h4>Web · M4 / M4.5（线上公开预览）</h4>
    <p>三步赛前流程、2v2 单屏盲选多人、客主双配色与 5×5 九宫格好坏球博弈。<strong>2,703 项全绿</strong>，可通过 <a href="http://8.155.146.140:8080/" target="_blank" rel="noopener">HTTP 国内镜像</a> 或 <a href="https://kuro1fury.github.io/animal-baseball-v2-preview/" target="_blank" rel="noopener">GitHub Pages</a> 直接试玩。</p>
  </div>
  <div class="aba-card">
    <h4>本地整合 · M5 + 试金石 + Wave 1</h4>
    <p>视听打击感、延长赛、内野高飞必死球、牛棚换投、Box Score &amp; MVP；Wave 1 四项已合流本地整合分支，实机调优中。<strong>3,421/3,421 通过（36 套件 + 12 帧冒烟）</strong>。</p>
  </div>
</div>

## 1.0 目标拆解（12.26）{#v1-scope}

<div class="aba-progress">
  <div class="aba-progress-head"><span>10 动物阵容、9 守位与专属技能</span><b>90%</b></div>
  <div class="aba-bar"><i style="width:90%"></i></div>
  <div class="aba-progress-note">线上已满编可用；数值与守备范围平衡还在按试玩反馈持续微调。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>核心棒球规则：投打守、好坏球、出局、得分、封杀触杀、回垒、Walk-off</span><b>85%</b></div>
  <div class="aba-bar"><i style="width:85%"></i></div>
  <div class="aba-progress-note">线上主流程已可用；延长赛与内野高飞必死球已合流本地整合分支，实机调优中。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>赛前三步流程：设备连接 / 选人排阵 / 棒次编排</span><b>85%</b></div>
  <div class="aba-bar"><i style="width:85%"></i></div>
  <div class="aba-progress-note">功能闭环完整；光标抖动与平面感排在 Wave 2 统一重构。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>发布与分发：Web、桌面包、国内镜像</span><b>75%</b></div>
  <div class="aba-bar"><i style="width:75%"></i></div>
  <div class="aba-progress-note">Web 预览、桌面离线 zip（当前 v2-m3）与阿里云 2C2G HTTP 国内镜像（<code>http://8.155.146.140:8080/</code>）均已贯通；大文件走 CDN 待评估。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>本地多人：2v2 保底（4 手柄），4v4 拉伸目标</span><b>60%</b></div>
  <div class="aba-bar aba-bar--low"><i style="width:60%"></i></div>
  <div class="aba-progress-note">2v2 位置归属、四色光环、单屏静音盲选已可用；4v4 位置映射与手柄专项验收排在键盘版之后。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>打击手感与视听：挥棒轨迹、投手准备、镜头、音效、BGM</span><b>55%</b></div>
  <div class="aba-bar aba-bar--low"><i style="width:55%"></i></div>
  <div class="aba-progress-note">BGM / 顿帧 / HR 粒子 / 扬尘与 Wave 1 四项（3D 挥棒轨迹与投手准备节奏、AI 配球与选球博弈、防守传球按键气泡、跑垒方案 A）均已合流本地整合分支，实机调优中。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>菜单与 UI 打磨</span><b>35%</b></div>
  <div class="aba-bar aba-bar--low"><i style="width:35%"></i></div>
  <div class="aba-progress-note">按「先手感、后包装」策略放到核心对局稳定后统一重构，并加入 3D 开屏动态背景。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>1.0 整体完成度</span><b>约 70%</b></div>
  <div class="aba-bar"><i style="width:70%"></i></div>
  <div class="aba-progress-note">主体功能和内容已成型，剩下的是手感调优、菜单重构与实机验收——这三块的投入产出比最高。</div>
</div>

## 里程碑状态 {#milestones}

| 里程碑 | 状态 | 关键结果 |
| --- | --- | --- |
| M1 · 3D 训练场 | ✅ 已验收 | 投打守闭环、两段式镜头、5 动物基础守备 |
| M2 · 三局人机 | ✅ 已验收 | 双模式、四垒得分、变速盲投、5 动物专属操作 |
| M3 · 十动物 + Rules V2 | ✅ 已发布 | 10 动物九守位、独立跑者状态机、Tunic 视觉、12 条音效、全中文 UI；1,533 项测试（桌面 zip 基线） |
| M3+ · 实战深化 | ✅ 已并入预览 | Walk-off、自动切人、协同补位、击球高仰角 |
| M4 · 本地多人骨架 | ✅ 已发布 | 设备连接、位置归属、四色光环、单屏盲选；三步赛前流程 |
| M4.5 · 5×5 九宫格 | ✅ 已发布 | 内 3×3 好球区 + 外圈坏球区、甜区仰角、控球散布；2,703 项全绿（线上 Web 预览） |
| M5 · 视听与打击感 | 🧪 本地整合 | 顿帧 / 微震 / HR 粒子 / 扬尘 / 球场 BGM |
| 试金石规则补强 | 🧪 本地整合 | 延长赛、内野高飞必死球、局内牛棚换投、Box Score & MVP |
| Wave 1 · 对局手感四项 | 🧪 本地整合（实机调优中） | 3D 挥棒轨迹与投手准备、AI 投打博弈、传球按键气泡、跑垒方案 A；本地整合全量 **3,421/3,421 通过（36 套件 + 12 帧冒烟）** |
| Wave 2 · 菜单与 UI 重构 | ⏳ 排期中 | 先出设计预览图确认，再重构选人界面防抖与 3D 开屏动态背景 |
| 手柄专项验收 | ⏳ 待做 | 键盘版实机验收稳定后再做 |
| 1.0 发布 | 🎯 2026-12-26 | Web + 桌面包 + 国内镜像统一发布 |

## 短期目标（接下来几天）{#short-term}

1. **Wave 1 实机调优与验收**：Wave 1 四项（挥棒轨迹动画与投手准备节奏、AI 投打好坏球博弈、传球按键气泡、跑垒方案 A）已合流本地整合分支，正在结合实机试玩持续调优。
2. **Wave 2 · 菜单重构**：选人界面防抖与层次重构（先出设计图再写代码）、Tag 拖拽互换（Swap）、开屏 3D 实战背景。
3. **发布门槛**：键盘版实机验收通过并跑绿全量回归后，再合入主分支并同步更新线上 Web 与桌面离线包，随后进入手柄专项验收。

## 长期目标（12.26 之后）{#long-term}

<div class="aba-progress">
  <div class="aba-progress-head"><span>联网对战（WebRTC 信令 / 房间中继）</span><b>5%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:5%"></i></div>
</div>
<div class="aba-progress">
  <div class="aba-progress-head"><span>4v4 完整实现与多人平衡</span><b>20%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:20%"></i></div>
</div>
<div class="aba-progress">
  <div class="aba-progress-head"><span>地形与天气（草原 / 雪地 / 灌木 + 天气联动）</span><b>0%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:2%"></i></div>
</div>
<div class="aba-progress">
  <div class="aba-progress-head"><span>装备、养成与代币抽卡</span><b>0%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:2%"></i></div>
</div>
<div class="aba-progress">
  <div class="aba-progress-head"><span>Boss 战、9 局完整赛制、更高精模型</span><b>0%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:2%"></i></div>
</div>

这些是设计上的终态方向，**不代表会全部实装**；1.0 之后再按实际使用情况排优先级。

## 开发节奏 {#rhythm}

项目采用**异步并行推进 + 分段实机验收**的独立开发节奏：

| 阶段 | 重点工作 | 产出物 |
| --- | --- | --- |
| 异步推进期 | 需求拆解、分支实现、跨模型复审、全量无头回归 | 自动化测试报告、实机截图与流程视频 |
| 本地验收期 | 制作人亲自试玩手感、审阅视觉细节与规则边界 | 具体调优清单与合流拍板 |
| 收口发布期 | 合入主分支、打包桌面离线包与 Web、同步双节点镜像 | 公开可玩的稳定版本与同步文档 |

每一轮交付固定走这条流水线：

**设计契约 → 独立分支实现 → 跨模型独立复审 → 全量自动化测试 → 本地实机验收 → 合入主分支 → 对外发布**

## 百分比怎么算 {#how-percent}

百分比是**按任务清单估算的完成度**，依据是「功能是否可用 + 是否通过实机验收 + 是否已发布」，不是工时或代码量统计。三个状态各占权重：可用但未验收约 60–70%，验收通过但未发布约 80–90%，已发布才算满。

每周随交付更新一次，最近更新：**2026-12-12**。
