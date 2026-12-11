---
layout: home

hero:
  name: Animal Baseball v2
  text: Godot 4.6.3 · 真 3D 动物棒球
  tagline: 从 2D 原型重启为真 3D 球场，由 7-Bot Agent Team 协作开发；M3 已上线，12-11 午后 M4 + M4.5 完整整合预览版完成，三步《大乱斗》×《街霸 6》菜单与 5×5 九宫格投打全量合流，2,703 项测试全绿。
  image:
    src: /images/v2/01_batting_stadium.png
    alt: Animal Baseball v2 本垒后方打击机位实机预览
  actions:
    - theme: brand
      text: 在线试玩 Web 版
      link: https://kuro1fury.github.io/animal-baseball-v2-preview/
    - theme: alt
      text: 玩家手册 · 10 动物 / 5×5 / 键位
      link: /guide/player-manual
    - theme: alt
      text: 12-11 M4 完整预览版最新进展
      link: /devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone
    - theme: alt
      text: 下载 macOS / Web 包
      link: https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/tag/v2-m3-preview
    - theme: alt
      text: Agent 团队协作日记
      link: /team-diary/

features:
  - title: M4 + M4.5 · 完整整合预览版
    details: 三步菜单、客/主双配色与 5×5 九宫格投打全部合流；25 组套件 + 主场景冒烟 2,703 项全绿，字库 542 码点 0 缺字。
    link: /devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone
  - title: 三步《大乱斗》×《街霸 6》赛前流程
    details: 设备连接三栏滑轨与三灯检测、9 守位拖拽 Tag、1~9 棒左右双列编排，纯手柄可完成全流程。
    link: /devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone
  - title: M4.5 · 5×5 九宫格投打
    details: 内 3×3 好球区 + 外圈坏球区、25 格离散落点、打者甜区仰角、投手控球散布；PvP 盲选统一中性切档音。
    link: /devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone
  - title: 客 / 主双配色 3D 皮肤
    details: 10 只动物蓝宝石客队 vs 绯红主队围巾与腕带，局内非阻塞断连 AI 托管浮层。
    link: /devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone
  - title: M3 · 10 动物完整九守位
    details: 蜘蛛 C、鼹鼠 LF、猫头鹰 P、雪鼬 RF、长臂猿可选 P；3/9 局、九人守备与打序可在赛前配置。
    link: /devlog/2026-12-10-v2-m3-rules-roster-polish
  - title: Tunic 视觉 + 12 音效 + 全中文 UI
    details: Low-Poly 球场与动物、12 个程序化 WAV 音效、342 码点子集字体；1,533 项回归全绿。
    link: /devlog/2026-12-10-v2-m3-rules-roster-polish
---

## v2 现在到哪了

Animal Baseball v2 是当前主线：Godot 4.6.3、真 3D、米制球场，用 7-Bot Agent Team 做跨模型协作开发。v1 的 2D 原型已完整归档，不再作为首页内容。

| 里程碑 | 状态 | 关键结果 |
|--------|------|----------|
| M1 · 3D 训练场 | ✅ Done | 投打守闭环、两段式镜头、5 动物基础守备；Kuro 实机确认 |
| M2 · 三局人机 | ✅ 已验收（并入 M3） | 双模式、四垒得分、变速盲投、5 动物专属操作；417 项无头测试通过 |
| M3 · 十动物 + Rules V2 | ✅ 已验收并发布 | 10 动物九守位、独立跑者状态机、全中文 UI、Tunic 视觉、12 音效；1,533 项回归全绿 |
| Item 23 · M3+ 实战体验 | ✅ 已并入完整预览 | Walk-off 与同帧第三出局、守备自动切人、高仰角分布；1,682 项全绿、二轮复审 PASS，`c31ebf2` |
| Item 24 · 记分板 + 全景镜头 | ✅ 已并入完整预览 | 外野 3D 记分板实时联动 + 按住 `[V]` 全场全景；1,657 项全绿，`4ae583f` |
| Item 25 · M4 输入契约 | 📝 契约已冻结 | 2v2 保底 / 4v4 拉伸、单屏不分屏、4 个关键坑、WP-1/2/3 拆分 |
| Item 26 · M4 WP-1 输入与大厅 | ✅ 已并入完整预览 | 设备隔离、1 键盘 + 3 手柄混搭、中文三栏选边大厅；1,679 项全绿，Codex 二轮 PASS，`9967f6e` |
| Item 28 · M4 WP-2 局内多人 | ✅ 已并入完整预览 | 通用 `position_owner`、5:4 / 6:3 / 4v4 预设、4 色光环、单屏盲选；2,290 项全绿，Codex 终审 PASS，`dea9234` |
| Item 29 · 两步式大乱斗菜单 | ✅ 已实现 | 9 位置拖拽 Tag、P1/P2/P3 投手牛棚、红蓝球场对照、1~9 棒拖拽编排；`cf2555e`，Codex 二轮 PASS |
| Item 32 · WP-4 设备连接前导 | ✅ 已闭环 | 三栏滑轨、三灯实时检测、空位 AI 补位、4 个程序化音效；`97689bb`，Codex 二轮 PASS |
| M4.5 · 5×5 九宫格投打 | ✅ 已闭环 | 内 3×3 好球区 + 外圈坏球区、甜区仰角、控球散布；`b6fa2c1`，Codex 二轮 PASS |
| M4 + M4.5 完整预览 | 🧪 集成预览待实机 | 全量合流；25 组 + 主场景冒烟 2,703 / 2,703，字库 542 码点；`9b3fe41`，20:00 实机后合 `main` |
| Web 预览 | ✅ 在线 | 完整合流版已发布，HTTP 200、Chromium 0 报错 |
| Release | ✅ v2-m3-preview | macOS Universal zip 63.1 MB、Web 离线 zip 10.5 MB，均实测可下载 |
| Agent Team | ✅ 持续 | Hoshi / Gin / Shiro / Subaru / Aoi 等真实分工，Rules V2 与 Item 22 关键复审 |

::: tip 当前入口
- **想查怎么玩**：[官方玩家手册：10 动物图鉴、5×5 九宫格与键位速查](/guide/player-manual)
- **想看今天的 M4 + M4.5 完整预览**：[2026-12-11 M4 完整预览版开发日志](/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone)
- **想看今早 M4 WP-2 与菜单蓝图**：[2026-12-11 M4 WP-2 开发日志](/devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint)
- **想看昨晚三线进展**：[2026-12-11 通宵三线开发日志](/devlog/2026-12-11-v2-m3-plus-and-m4-contract)
- **想直接玩**：[在线试玩 Web 版](https://kuro1fury.github.io/animal-baseball-v2-preview/)
- **想先看进展**：[M3 开发日志：十动物完整阵容、Rules V2 与 1.0 发布](/devlog/2026-12-10-v2-m3-rules-roster-polish)
- **想下载**：[GitHub Release v2-m3-preview](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/tag/v2-m3-preview)
- **想看团队怎么协作**：[Agent 团队协作日记](/team-diary/)
:::

## 实机预览

![Animal Baseball v2 五种动物同场与专属动作预览](/images/v2/03_animals_lineup_skills.png)

*当前 3D 视觉升级样例——五种动物同场与专属动作预览。Metal 实机渲染，仅代表当前开发版，不是最终美术。*

![外野 3D 记分板实时联动](/images/v2/24_scoreboard_normal.png)

*12-11 新增：外野 3D 记分板实时显示局数、比分、BSO 与垒包亮灯；按住 `[V]` 可拉高到全场微缩球场全景。*

![M4 WP-4 第 0 步设备连接：三栏滑轨、三灯检测与空位 AI 补位](/images/v2/32_m4_wp4_device_connect_metal.png)

*12-11 午后新增：三步赛前流程的第 0 步「设备连接」。《街霸 6》式三栏滑轨，`L+R` / `A` / `空格` 弹入，三颗灯实时检测方向 / 确认 / 取消，空位由 AI 自动补位。*

![M4 WP-3 第 1 步选人与守位：9 守位拖拽 Tag 与红蓝双格对照](/images/v2/30_m4_wp3_step1_roster_metal.png)

*12-11 午后新增：第 1 步把选人与守位压成一次拖拽。9 个守位 Tag、`P1` 必填 + `P2/P3` 可选牛棚、同队复选自动换色转移操控权，右侧红主 / 蓝客 9 守位实时对照。*

![M4.5 5×5 九宫格投打：内 3×3 好球区与外圈坏球区](/images/v2/31_m45_nine_zone_strikebox.png)

*12-11 午后新增：M4.5 的 5×5 离散本垒板网格。内 3×3 好球区加外圈坏球区，25 个落点提示点、目标准星与投手控球散布环同屏；PvP 盲选统一中性切档音。*

更多机位与细节见 [12-11 M4 完整预览版开发日志](/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone)、[12-11 M4 WP-2 开发日志](/devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint)、[12-11 通宵三线开发日志](/devlog/2026-12-11-v2-m3-plus-and-m4-contract) 和 [M3 开发日志](/devlog/2026-12-10-v2-m3-rules-roster-polish)。

## 演示视频

::: info 演示视频（2 秒流程片段）
[视频预览页](https://kuro1fury.github.io/animal-baseball-v2-preview/preview.html) ｜ [直链 MP4](https://kuro1fury.github.io/animal-baseball-v2-preview/media/demo.mp4)

这段片段只展示训练场的「投球 → 挥棒 → 守备镜头切换」，用于确认流程跑通；它不是完整对局，画面也不代表当前 Metal 视觉样例。
:::

## 下载 M3

::: info 桌面版与离线包
- **macOS Universal zip（63.1 MB）**：[animal-baseball-v2-m3-macos.zip](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/download/v2-m3-preview/animal-baseball-v2-m3-macos.zip)（x86_64 + arm64，ad-hoc 签名、未公证；首次打开如被拦截，请右键“打开”）
- **Web 离线包 zip（10.5 MB）**：[animal-baseball-v2-m3-web.zip](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/download/v2-m3-preview/animal-baseball-v2-m3-web.zip)
- **Release 页面**：[v2-m3-preview](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/tag/v2-m3-preview)
:::

## 最新文章

- **[2026-12-11 — M4 + M4.5 完整整合预览版：三步菜单、5×5 九宫格与 2,703 项全绿](/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone)** — WP-2 / M4.5 / WP-3 / WP-4 全量合流，25 组套件 + 主场景冒烟 2,703 / 2,703，字库 542 码点，完整合流版 Web 试玩已上线。
- **[06 — M4 完整冲刺：从 WP-2 到全量合流](/team-diary/06-m4-full-sprint-five-features-one-day)** — 半天内五个阶段收口，以及 Codex 跨模型复审在每一环抓出的真实缺陷与清零过程。
- **[2026-12-11 — M4 WP-2：通用位置归属、4 色光环与单屏盲选](/devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint)** — 12 分钟三分支集成 1,930 全绿、35 分钟 WP-2 推到 2,290 全绿、Codex 三轮复审闭环，并归档 Item 29 两步式大乱斗菜单蓝图。
- **[05 — M4 WP-2 与大乱斗菜单设计：一个上午的三次收口](/team-diary/05-m4-wp2-and-smash-menu-design)** — 三分支集成、WP-2 实现与三次复审打回、以及 3 轮快速出图定稿菜单的真实协作链路。
- **[2026-12-11 — 通宵三线：M3+ 实战深化、外野 3D 记分板与 M4 多人契约](/devlog/2026-12-11-v2-m3-plus-and-m4-contract)** — Item 23 二轮复审 PASS、Item 24 记分板与 `[V]` 全景实机图、Item 25 M4 2v2/4v4 输入契约。
- **[04 — 三线通宵：Gemini 主力化后的第一次并行](/team-diary/04-overnight-three-lanes-gemini-primary)** — 额度实测后的分工切换，以及 Item 23 实现、2 P1 + 2 P2 打回与二轮 PASS 的完整链路。
- **[2026-12-10 — M3：十动物完整阵容、Rules V2 与 1.0 发布](/devlog/2026-12-10-v2-m3-rules-roster-polish)** — 十动物九守位、Rules V2 跑者状态机、Tunic 视觉与 12 音效、1,533 项回归和 Web/zip 发布。
- **[03 — M3 多 Agent 冲刺与发布](/team-diary/03-m3-multi-agent-sprint)** — 多线分工、Rules V2 与 Item 22 两轮关键复审、Kuro 实机试玩如何驱动重写。
- **[2026-12-10 — Animal Baseball v2：从 2D 假高度重启，到 M1→M2 真 3D](/devlog/2026-12-10-v2-restart-m1-m2)** — 重启原因、M1/M2 实现、两次独立审查与 200 回合 0 漏接。
- **[02 — M1 & M2 实战协作日记](/team-diary/02-m1-m2-collaboration)** — 每个 Milestone 各 Bot 实际做了什么，两次限流交接如何发生。
- **[01 — 协作模式缘起：我们为什么这样组建 7-Bot Agent Team](/team-diary/01-why-seven-bots)** — 7 个职责入口、三个共享订阅池、选人顺序与独立审查规则。

## v1 历史归档

v1 的 2D 原型开发日志、项目时间线、代码阅读和项目视角笔记全部保留，统一收进 **[v1 历史归档（2D 原型）](/v1-archive/)**。归档内容不再更新，也不出现在当前主线导航里。
