---
layout: home

hero:
  name: Animal Baseball v2
  text: 真 3D 动物棒球
  tagline: 10 只动物，在一块真实尺度的 3D 球场上打棒球。目标很简单：好上手、打起来爽、本地多人能一起玩。2026-12-26 交付 1.0。
  image:
    src: /images/v2/01_batting_stadium.png
    alt: Animal Baseball v2 本垒后方打击机位实机画面
  actions:
    - theme: brand
      text: 在线试玩
      link: https://8.155.146.140:8080/
    - theme: alt
      text: 现在做到哪了
      link: /progress/
    - theme: alt
      text: 项目是什么
      link: /project/

features:
  - title: 现在是什么状态
    details: 核心玩法跑通：投打守、完整出局与得分规则、10 动物阵容、赛前三步流程、2v2 本地多人。正在做打击手感与菜单。
    link: /progress/
  - title: 一周内发生了什么
    details: 12-09 重启真 3D，12-10 跑通 M1→M3 并发布首版 Web，12-11 合流 M4 三步菜单与 5×5 九宫格，并在本地预览里加了 M5 视听与三项规则补强。
    link: /changelog/
  - title: 谁在做
    details: 一个人做决策与验收，7 个 AI Agent 负责实现与跨模型复审；每次交付都要跑全量自动化测试并实机试玩。
    link: /project/#how-we-work
---

## 这是什么项目

Animal Baseball v2 是一款 **3D 动物棒球游戏**：你带着一支由动物组成的球队，在真实尺度的球场上完成投球、挥棒、守备和跑垒。

它的前身是一个 2D 假高度原型（v1）。2026-12-09 决定推倒重来，用真 3D 重做——因为地形、天气、镜头和多人分屏这些想做的事，2D 层面做不出来。

## 当前进度

<span class="aba-pill done">已发布</span> 表示线上能玩到；<span class="aba-pill doing">进行中</span> 表示在独立分支上开发或已合进本地预览但还没对外发布；<span class="aba-pill todo">未开始</span> 表示排在 12.26 之后。

<div class="aba-progress">
  <div class="aba-progress-head"><span>核心棒球规则（投打守 / 出局 / 得分 / 封杀触杀 / Walk-off）</span><b>85%</b></div>
  <div class="aba-bar"><i style="width:85%"></i></div>
  <div class="aba-progress-note">已上线；延长赛、内野高飞必死球已在本地预览分支补上。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>10 动物阵容与 9 守位</span><b>90%</b></div>
  <div class="aba-bar"><i style="width:90%"></i></div>
  <div class="aba-progress-note">已上线；数值与技能平衡还在按实机反馈微调。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>赛前三步流程（设备连接 / 选人排阵 / 棒次）</span><b>85%</b></div>
  <div class="aba-bar"><i style="width:85%"></i></div>
  <div class="aba-progress-note">已上线；选人界面的抖动与平面感待重构。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>本地多人（2v2 保底，4v4 为拉伸目标）</span><b>60%</b></div>
  <div class="aba-bar"><i style="width:60%"></i></div>
  <div class="aba-progress-note">2v2 的手柄/键盘混搭与位置归属已可用；4v4 映射与验收未完成。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>打击手感与视听（挥棒轨迹 / 镜头 / 音效 / BGM）</span><b>55%</b></div>
  <div class="aba-bar"><i style="width:55%"></i></div>
  <div class="aba-progress-note">BGM、顿帧、粒子、扬尘已在本地预览；挥棒动画与投手准备动作在做。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>菜单与 UI 打磨</span><b>35%</b></div>
  <div class="aba-bar aba-bar--low"><i style="width:35%"></i></div>
  <div class="aba-progress-note">还比较平面，按你的要求放到功能稳定之后统一重做。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>发布与分发（Web / 桌面包 / 国内镜像）</span><b>75%</b></div>
  <div class="aba-bar"><i style="width:75%"></i></div>
  <div class="aba-progress-note">Web 与 zip 已上线；国内阿里云镜像已开通，大文件走 CDN 待定。</div>
</div>

<div class="aba-note">
百分比是<b>按任务清单估算的完成度</b>，不是工时统计；口径与依据写在各条说明里，每周随交付更新。
完整拆解见 <a href="/progress/">进度与目标</a>。
</div>

## 最近三天新增

<div class="aba-timeline">
  <div class="aba-timeline-item">
    <div class="aba-timeline-date">12-11 晚间 · 本地预览分支（未对外发布）</div>
    <p>M5 视听与打击感（顿帧 / 镜头微震 / HR 粒子 / 扬尘 / 球场 BGM）；延长赛 + 内野高飞必死球；局内牛棚换投；赛后 Box Score 与 MVP。本地全量测试 3,049 项通过。</p>
  </div>
  <div class="aba-timeline-item">
    <div class="aba-timeline-date">12-11 午后 · 已发布</div>
    <p>M4 + M4.5 完整合流：三步《大乱斗》式赛前流程、5×5 九宫格投打、客主双配色皮肤；2,703 项测试全绿，线上 Web 预览已更新，玩家手册同步上线。</p>
  </div>
  <div class="aba-timeline-item">
    <div class="aba-timeline-date">12-11 凌晨 · 已并入预览</div>
    <p>Walk-off 与同帧第三出局判定、守备自动切人与协同补位、击球高仰角分布；外野 3D 记分板与按住 <code>[V]</code> 全景镜头。</p>
  </div>
  <div class="aba-timeline-item">
    <div class="aba-timeline-date">12-10 · 已发布</div>
    <p>M1 3D 训练场 → M2 三局人机 → M3 十动物满编与 Rules V2 规则重写，Tunic 视觉、12 条音效、全中文 UI，首版 Web 与 macOS zip 发布。</p>
  </div>
</div>

更多按日拆解见 <a href="/changelog/">每日更新</a>。

## 实机画面

![本垒后方打击机位](/images/v2/01_batting_stadium.png)

*本垒后方的打击机位：投手丘、九人守备与球路。*

![五种动物同场与专属动作](/images/v2/03_animals_lineup_skills.png)

*10 只动物同场，每只都有自己的守备范围与专属技能。*

![M4 + M4.5 完整预览：设备连接](/images/v2/32_m4_wp4_device_connect_metal.png)

*赛前第 0 步「设备连接」：三栏滑轨，三颗灯实时检测方向 / 确认 / 取消，空位由 AI 自动补位。*

![5×5 九宫格投打](/images/v2/31_m45_nine_zone_strikebox.png)

*M4.5 的 5×5 离散落点：内 3×3 好球区加外圈坏球区，投手控球有散布。*

::: tip 演示视频
[视频预览页](https://kuro1fury.github.io/animal-baseball-v2-preview/preview.html) ｜ [MP4 直链](https://kuro1fury.github.io/animal-baseball-v2-preview/media/demo.mp4)

2 秒流程片段，只用于确认「投球 → 挥棒 → 守备镜头切换」跑通。
:::

## 常用入口

<div class="aba-cards">
  <div class="aba-card">
    <h4>在线试玩</h4>
    <p><a href="https://8.155.146.140:8080/">阿里云镜像（国内较快）</a><br><a href="https://kuro1fury.github.io/animal-baseball-v2-preview/">GitHub Pages 原版</a></p>
  </div>
  <div class="aba-card">
    <h4>玩家手册</h4>
    <p><a href="/guide/player-manual">10 动物图鉴、5×5 投打与键位速查</a></p>
  </div>
  <div class="aba-card">
    <h4>下载</h4>
    <p><a href="https://8.155.146.140:8080/downloads/">macOS / Web 离线包（镜像）</a><br><a href="https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/tag/v2-m3-preview">GitHub Release</a></p>
  </div>
  <div class="aba-card">
    <h4>开发日志与协作日记</h4>
    <p><a href="/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone">最新开发日志</a><br><a href="/team-diary/">Agent 团队协作日记</a></p>
  </div>
</div>
