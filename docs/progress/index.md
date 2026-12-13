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
    <h4>本地整合 · Wave 4.5 + 4.6（待实机验收）</h4>
    <p>外野 68~76m、3 地图 × 3 天气、14 只动物，加上立体高度感知、按身高动态好球带、活球终结审计、独立场地与天气页、心跳氛围与退出按钮。<strong>60 套件 + 12 帧冒烟，6,205/6,205 通过，字库 1,354 码点 0 缺字</strong>；分支 <code>feat/w4-local-preview</code> @ <code>e9a2629</code>。</p>
  </div>
  <div class="aba-card">
    <h4>桌面离线包 · v2-m3（待统一打包）</h4>
    <p>当前下载的 macOS / Web 离线 zip 仍是 v2-m3，功能落后于线上 Web 两个里程碑；等 1.0 收口时统一打包。</p>
  </div>
</div>

## 1.0 目标拆解（12.26）{#v1-scope}

<div class="aba-progress">
  <div class="aba-progress-head"><span>动物阵容、9 守位与专属技能（已扩到 14 只）</span><b>92%</b></div>
  <div class="aba-bar"><i style="width:92%"></i></div>
  <div class="aba-progress-note">线上 v2-m6 为 10 只；本地整合版已扩到 14 只（企鹅 / 袋鼠 / 猎豹 / 犀牛），身高好球带与数值平衡在 Wave 4.5 复核中。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>核心棒球规则：投打守、好坏球、出局、得分、封杀触杀、回垒、Walk-off</span><b>95%</b></div>
  <div class="aba-bar"><i style="width:95%"></i></div>
  <div class="aba-progress-note">线上已有垒间夹杀、9 局与延长赛；本地整合版又补上活球终结审计（场内 HR 清垒即停、封杀链 Walk-off、深外野防死锁）与身高动态好球带。</div>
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
  <div class="aba-progress-head"><span>打击手感与视听：挥棒轨迹、投手准备、镜头、音效、BGM</span><b>85%</b></div>
  <div class="aba-bar"><i style="width:85%"></i></div>
  <div class="aba-progress-note">本地整合版补齐了立体高度感知、老鹰 3D 追踪冲刺、身高好球带、打席遮挡清零与残局心跳氛围；等实机验收。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>菜单与 UI 打磨</span><b>82%</b></div>
  <div class="aba-bar"><i style="width:82%"></i></div>
  <div class="aba-progress-note">独立场地与天气页已实装（模式/设备 → 场地天气 → 选人 → 开打），选人与开屏已随 v2-m6 上线；主页与选人界面质感翻新正在审图。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>1.0 整体完成度</span><b>约 88%</b></div>
  <div class="aba-bar"><i style="width:88%"></i></div>
  <div class="aba-progress-note">v2-m6 是已发布稳定基线；本地整合版已到 Wave 4.5 + 4.6（6,205 断言全绿），验收通过即合 main 打 v2-m7，之后剩手柄专项与 1.0 打包。</div>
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
| Wave 4 · 外野扩容 + 3 地图/3 天气 + 14 动物 | 🧪 本地整合（试玩验收中） | 外野 68~76m、接球转体 0.28s、撞墙吸能；经典/林间巨石/雪地冰原 × 晴/雨/雪；企鹅/袋鼠/猎豹/犀牛；**5,417/5,417** |
| Wave 4.5 · 立体高度与身高好球带 | 🧪 本地整合（待验收） | 老鹰高空悬浮与 3D 追踪冲刺、好球带按身高 0.72x–1.18x 缩放、14 动物 Idle 遮挡清零（净空 +48.3px） |
| Wave 4.6 · 场地与体验收口 | 🧪 本地整合（待验收） | 活球终结审计（4 项漏洞）、外野追球归属与巨石绕行、冰归场地/雪归天气解耦、独立场地与天气页、心跳氛围与退出按钮 |
| 手柄专项验收 | ⏳ 待做 | 键盘版实机验收稳定后再做 |
| 1.0 发布 | 🎯 2026-12-26 | Web + 桌面包 + 国内镜像统一发布 |

## 短期目标（接下来几天）{#short-term}

1. **验收 Wave 4.5 + 4.6**：立体高度、老鹰空战、身高好球带、独立场地天气页、心跳氛围与退出按钮——通过后合 `main` 打 `v2-m7` 并刷新双站 Web。
2. **主页与选人界面质感翻新**：3D 球场与 14 只动物真实头像的预览图已出，等你审图后开工。
3. **手柄专项与 1.0 发布**：键盘版稳定后验手柄；桌面离线 zip 从 v2-m3 升级、1.0 统一打包。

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
  <div class="aba-progress-head"><span>地形与天气（草地 / 森林巨石 / 冰川 + 晴雨雪）<em>（已提前进 1.0，本地预览已实现）</em></span><b>55%</b></div>
  <div class="aba-bar aba-bar--todo"><i style="width:55%"></i></div>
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

每天随交付更新，最近更新：**2026-12-14**。
