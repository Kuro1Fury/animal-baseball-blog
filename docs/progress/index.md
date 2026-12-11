# 进度与目标

> 目标：**2026-12-26 交付 1.0 完整体验版**。这一版不是把设计文档里的所有构想都做完，而是把「现在能和朋友痛快玩起来」这一件事做到位。

百分比的估算口径见页末说明。

## 1.0 目标拆解（12.26）{#v1-scope}

<div class="aba-progress">
  <div class="aba-progress-head"><span>核心棒球规则：投打守、好坏球、出局、得分、封杀触杀、回垒、Walk-off</span><b>85%</b></div>
  <div class="aba-bar"><i style="width:85%"></i></div>
  <div class="aba-progress-note">线上已可用；延长赛与内野高飞必死球在本地预览分支，待实机验收。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>10 动物阵容、9 守位与专属技能</span><b>90%</b></div>
  <div class="aba-bar"><i style="width:90%"></i></div>
  <div class="aba-progress-note">线上已可用；平衡性还在按试玩反馈微调。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>赛前三步流程：设备连接 / 选人排阵 / 棒次编排</span><b>85%</b></div>
  <div class="aba-bar"><i style="width:85%"></i></div>
  <div class="aba-progress-note">功能完整；光标抖动与平面感待重构。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>本地多人：2v2 保底（4 手柄），4v4 拉伸目标</span><b>60%</b></div>
  <div class="aba-bar"><i style="width:60%"></i></div>
  <div class="aba-progress-note">2v2 位置归属、四色光环、单屏盲选已可用；4v4 位置映射与多人验收未做。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>打击手感与视听：挥棒轨迹、投手准备、镜头、音效、BGM</span><b>55%</b></div>
  <div class="aba-bar aba-bar--low"><i style="width:55%"></i></div>
  <div class="aba-progress-note">BGM / 顿帧 / 粒子 / 扬尘已在本地预览；挥棒轨迹动画与打者确认键在做。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>菜单与 UI 打磨</span><b>35%</b></div>
  <div class="aba-bar aba-bar--low"><i style="width:35%"></i></div>
  <div class="aba-progress-note">当前偏平；按计划放到核心手感稳定后统一重构，并加开屏动态背景。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>发布与分发：Web、桌面包、国内镜像</span><b>75%</b></div>
  <div class="aba-bar"><i style="width:75%"></i></div>
  <div class="aba-progress-note">Web 与 zip 已上线；阿里云国内镜像已开通；大文件走 CDN 待评估。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>1.0 整体</span><b>约 70%</b></div>
  <div class="aba-bar"><i style="width:70%"></i></div>
  <div class="aba-progress-note">主体功能和内容已成型，剩下的是手感、UI 与验收打磨——这三块的投入产出比最高。</div>
</div>

## 里程碑状态 {#milestones}

| 里程碑 | 状态 | 关键结果 |
| --- | --- | --- |
| M1 · 3D 训练场 | ✅ 已验收 | 投打守闭环、两段式镜头、5 动物基础守备 |
| M2 · 三局人机 | ✅ 已验收 | 双模式、四垒得分、变速盲投、5 动物专属操作 |
| M3 · 十动物 + Rules V2 | ✅ 已发布 | 10 动物九守位、独立跑者状态机、Tunic 视觉、12 条音效、全中文 UI；1,533 项测试 |
| M3+ · 实战深化 | ✅ 已并入预览 | Walk-off、自动切人、协同补位、击球高仰角 |
| M4 · 本地多人骨架 | ✅ 已发布 | 设备连接、位置归属、四色光环、单屏盲选；三步赛前流程 |
| M4.5 · 5×5 九宫格 | ✅ 已发布 | 内 3×3 好球区 + 外圈坏球区、甜区仰角、控球散布 |
| M5 · 视听与打击感 | 🧪 本地预览 | 顿帧 / 微震 / HR 粒子 / 扬尘 / 球场 BGM |
| 规则补强（延长赛 / 内野高飞） | 🧪 本地预览 | 末局平分进延长赛、内野高飞必死球判定 |
| 牛棚换投 | 🧪 本地预览 | 局内换投、模型与皮肤实时切换、退场不可再上 |
| Box Score · MVP | 🧪 本地预览 | 完赛中文技术统计与单场 MVP |
| 手柄专项验收 | ⏳ 待做 | 键盘版稳定后再做 |
| 1.0 发布 | 🎯 12-26 | Web + 桌面包 + 国内镜像统一发布 |

## 短期目标（接下来几天）{#short-term}

1. **Wave 1 · 对局手感**：挥棒轨迹动画、打者试挥确认键与投手准备动作、AI 投打好坏球博弈、传球按键气泡、跑垒「默认安全停垒」方案。
2. **Wave 2 · 菜单**：选人界面防抖与层次重构（先出设计图再写代码）、Tag 拖拽互换（Swap）、开屏 3D 实战背景。
3. **验收节奏**：键盘版先过一遍实机验收，再做手柄专项；全绿且验收通过后才合入主分支、更新 Web。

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

这个项目的节奏是按**一个人的作息**设计的：

| 时间 | 能做什么 | 项目的安排 |
| --- | --- | --- |
| 工作日 09:00–20:00 | 只能手机发指令，无法实机验收 | 跑实现、复审、自动化测试；产出截图与视频 |
| 工作日 20:00 后 | 回家实机验收 | 试玩、提反馈、拍板合入 |
| 周末上午 | 可验收、可调整 | 集中验收与方向调整 |
| 周末白天 | 大概率没空 | 只做低风险推进 |
| 周末晚上 | 可验收 | 收口与发布 |

每一轮交付固定走这条流水线：

**设计契约 → 独立分支实现 → 跨模型独立复审 → 全量自动化测试 → 主人实机验收 → 合入主分支 → 发布**

## 百分比怎么算 {#how-percent}

百分比是**按任务清单估算的完成度**，依据是「功能是否可用 + 是否通过实机验收 + 是否已发布」，不是工时或代码量统计。三个状态各占权重：可用但未验收约 60–70%，验收通过但未发布约 80–90%，已发布才算满。

每周随交付更新一次，最近更新：**2026-12-12**。
