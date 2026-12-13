# 进度与目标

> 目标：**2026-12-26 交付 1.0 完整体验版**。这一版不是把设计文档里的所有构想都做完，而是把「现在能和朋友痛快玩起来」这一件事做到位。

百分比的估算口径见页末说明。

## 三条版本轨道 {#channels}

<div class="aba-cards">
  <div class="aba-card">
    <h4>main · v2-m6（稳定基线）</h4>
    <p>v2-m6 整体存档：10 动物九守位、Rules V2、三步赛前流程与 5×5 九宫格、视听打击感、延长赛 / 内野高飞 / 牛棚换投 / Box Score，以及 Wave 1 / 1.5 / 2.5 / 3 / 3.5 全部入主线。<strong>50 套件 + 12 帧冒烟，4,845/4,845 通过，字库 658 码点 0 缺字</strong>。</p>
  </div>
  <div class="aba-card">
    <h4>Web · v2-m6（线上公开预览）</h4>
    <p>公开预览已同步 v2-m6，打开即玩：Squad Strike 选人、开屏 3D 实战、3D 球棒打击、5×5 九宫格、垒间夹杀与 9 局。<strong>4,845 项全绿</strong>。试玩必须走 HTTPS：<a href="https://kuro1fury.github.io/animal-baseball-v2-preview/" target="_blank" rel="noopener">GitHub Pages 入口</a>；国内 2C2G 镜像目前只提供博客与下载。</p>
  </div>
  <div class="aba-card">
    <h4>桌面离线包 · v2-m3（待统一打包）</h4>
    <p>当前下载的 macOS / Web 离线 zip 仍是 v2-m3，功能落后于 Web 两个里程碑；等 1.0 收口时统一打包成 v2-m6 之后的新包。</p>
  </div>
</div>

## 1.0 目标拆解（12.26）{#v1-scope}

<div class="aba-progress">
  <div class="aba-progress-head"><span>10 动物阵容、9 守位与专属技能</span><b>90%</b></div>
  <div class="aba-bar"><i style="width:90%"></i></div>
  <div class="aba-progress-note">线上已满编可用；数值与守备范围平衡还在按试玩反馈持续微调。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>核心棒球规则：投打守、好坏球、出局、得分、封杀触杀、回垒、Walk-off</span><b>93%</b></div>
  <div class="aba-bar"><i style="width:93%"></i></div>
  <div class="aba-progress-note">随 v2-m6 发布：垒间夹杀、9 局闭环、延长赛与内野高飞必死球全部上线。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>赛前三步流程：设备连接 / 选人排阵 / 棒次编排</span><b>92%</b></div>
  <div class="aba-bar"><i style="width:92%"></i></div>
  <div class="aba-progress-note">Squad Strike 同队同步自由落点已随 v2-m6 上线；剩余为零散操作细节打磨。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>发布与分发：Web、桌面包、国内镜像</span><b>82%</b></div>
  <div class="aba-bar"><i style="width:82%"></i></div>
  <div class="aba-progress-note">Web 试玩走 GitHub Pages（HTTPS，Godot 需要安全上下文）；国内镜像（<code>http://8.155.146.140:8080/</code>）目前提供博客与下载，试玩需等域名配好 HTTPS；桌面离线 zip 仍为 v2-m3。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>本地多人：2v2 保底（4 手柄），4v4 拉伸目标</span><b>60%</b></div>
  <div class="aba-bar aba-bar--low"><i style="width:60%"></i></div>
  <div class="aba-progress-note">2v2 位置归属、四色光环、单屏静音盲选已可用；4v4 位置映射与手柄专项验收排在键盘版之后。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>打击手感与视听：挥棒轨迹、投手准备、镜头、音效、BGM</span><b>80%</b></div>
  <div class="aba-bar"><i style="width:80%"></i></div>
  <div class="aba-progress-note">随 v2-m6 上线：3D 球棒按瞄准点解析穿点、电子好球带升级、外野低平一弹 / 二弹传球、高光慢动作；剩余为手感微调与美术打磨。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>菜单与 UI 打磨</span><b>75%</b></div>
  <div class="aba-bar"><i style="width:75%"></i></div>
  <div class="aba-progress-note">Squad Strike 选人、开屏 3D 实战背景与局内 HUD 极简瘦身已随 v2-m6 上线；剩余为结算页与美术质感收口。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>1.0 整体完成度</span><b>约 83%</b></div>
  <div class="aba-bar"><i style="width:83%"></i></div>
  <div class="aba-progress-note">v2-m6 已把两条线全部收进主线；剩下的是手柄专项、提前拉进来的两块 2.0 内容与最后的打包发布。</div>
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
| M5 · 视听与打击感 | ✅ 已发布（v2-m5） | 顿帧 / 微震 / HR 粒子 / 扬尘 / 球场 BGM |
| 试金石规则补强 | ✅ 已发布（v2-m5） | 延长赛、内野高飞必死球、局内牛棚换投、Box Score & MVP |
| Wave 1 · 对局手感四项 | ✅ 已发布（v2-m5） | 3D 挥棒轨迹与投手准备、AI 投打博弈、传球按键气泡、跑垒方案 A |
| Wave 1.5 · 规则与视差校准 | ✅ 已发布（v2-m5） | 空垒高飞即停、小键盘气泡对齐、回合制技能冷却、右下角电子好球带回放 |
| Wave 2.5/3 · 菜单与规则深水区 | ✅ 已发布（v2-m6） | Squad Strike 选人、开屏 3D 实战背景、挥棒动画翻正与低平传球、局内键位图、垒间夹杀、9 局闭环、高光慢动作 |
| Wave 3.5 · 打击与 HUD 精修 | ✅ 已发布（v2-m6） | 3D 球棒解析穿点、HUD 极简瘦身、电子好球带升级、防守防误切、慢速动物打击上调 |
| v2-m6 整体存档 | ✅ 已发布 | `c443344` / tag `v2-m6`；12 帧冒烟 + 50 套件 **4,845/4,845**，字库 658 码点 0 缺字；双站 Web 同步 |
| 手柄专项验收 | ⏳ 待做 | 键盘版实机验收稳定后再做 |
| 1.0 发布 | 🎯 2026-12-26 | Web + 桌面包 + 国内镜像统一发布 |

## 短期目标（接下来几天）{#short-term}

1. **手柄专项验收**：键盘版已随 v2-m6 稳定，接下来验一遍单人与 2v2/4v4 的手柄操作、选人导航与键位提示。
2. **提前拉进来的两块 2.0 内容**：多地图地形 / 天气（草原灌木、雪地冰面）与局内轻量词条抽卡，按 12.19–12.21 推进。
3. **1.0 打包与发布**：桌面离线 zip 从 v2-m3 升级、双站同步、最终美术质感收口。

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
  <div class="aba-progress-head"><span>地形与天气（草原 / 雪地 / 灌木 + 天气联动）<em>（已提前进 1.0）</em></span><b>12%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:12%"></i></div>
</div>
<div class="aba-progress">
  <div class="aba-progress-head"><span>装备、养成与代币抽卡<em>（局内词条抽卡已提前进 1.0）</em></span><b>10%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:10%"></i></div>
</div>
<div class="aba-progress">
  <div class="aba-progress-head"><span>Boss 战与更高精模型（9 局赛制已随 1.0 完成）</span><b>0%</b></div>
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

每周随交付更新一次，最近更新：**2026-12-13**。
