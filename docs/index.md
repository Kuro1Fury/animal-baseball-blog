---
layout: home

hero:
  name: Animal Baseball v2
  text: Godot 4.6.3 · 真 3D 动物棒球
  tagline: 从 2D 原型重启为真 3D 球场，由 7-Bot Agent Team 协作开发；M3 已上线，12-11 上午 M4 WP-2 局内 2v2/4v4 与两步式《大乱斗》菜单蓝图完成，2,290 项测试全绿。
  image:
    src: /images/v2/01_batting_stadium.png
    alt: Animal Baseball v2 本垒后方打击机位实机预览
  actions:
    - theme: brand
      text: 在线试玩 Web 版
      link: https://kuro1fury.github.io/animal-baseball-v2-preview/
    - theme: alt
      text: 12-11 M4 WP-2 最新进展
      link: /devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint
    - theme: alt
      text: 下载 macOS / Web 包
      link: https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/tag/v2-m3-preview
    - theme: alt
      text: Agent 团队协作日记
      link: /team-diary/

features:
  - title: M4 WP-2 · 2v2 / 4v4 局内协同
    details: 通用 `position_owner` 位置归属、5:4 / 6:3 / 4v4 预设与真人 + AI 混搭、4 色光环与头顶标牌、单屏盲选；2,290 项回归全绿，Codex 终审 PASS。
    link: /devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint
  - title: Item 29 · 两步式大乱斗菜单蓝图
    details: 9 位置拖拽 Tag、P1/P2/P3 投手牛棚、同队复选换色转移操控权、红蓝球场对照与 1~9 棒拖拽编排；待 WP-3 实现。
    link: /devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint
  - title: M3 · 10 动物完整九守位
    details: 蜘蛛 C、鼹鼠 LF、猫头鹰 P、雪鼬 RF、长臂猿可选 P；3/9 局、九人守备与打序可在赛前配置。
    link: /devlog/2026-12-10-v2-m3-rules-roster-polish
  - title: Rules V2 · 独立跑者状态机
    details: 动态封杀/触杀、MLB 5.08(a) 第三出局计分、统一 5 轨投球、外野活球结算、W/↑ 冲垒与 S/↓ 停垒回垒。
    link: /devlog/2026-12-10-v2-m3-rules-roster-polish
  - title: Tunic 视觉 + 12 音效 + 全中文 UI
    details: Low-Poly 球场与动物、12 个程序化 WAV 音效、342 码点子集字体；1,533 项回归全绿。
    link: /devlog/2026-12-10-v2-m3-rules-roster-polish
  - title: M3 已发布 · Web + macOS/Web zip
    details: 线上试玩、macOS Universal 包与 Web 离线包均已挂链；六项长远愿景已归档。
    link: https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/tag/v2-m3-preview
---

## v2 现在到哪了

Animal Baseball v2 是当前主线：Godot 4.6.3、真 3D、米制球场，用 7-Bot Agent Team 做跨模型协作开发。v1 的 2D 原型已完整归档，不再作为首页内容。

| 里程碑 | 状态 | 关键结果 |
|--------|------|----------|
| M1 · 3D 训练场 | ✅ Done | 投打守闭环、两段式镜头、5 动物基础守备；Kuro 实机确认 |
| M2 · 三局人机 | ✅ 已验收（并入 M3） | 双模式、四垒得分、变速盲投、5 动物专属操作；417 项无头测试通过 |
| M3 · 十动物 + Rules V2 | ✅ 已验收并发布 | 10 动物九守位、独立跑者状态机、全中文 UI、Tunic 视觉、12 音效；1,533 项回归全绿 |
| Item 23 · M3+ 实战体验 | 🧪 分支待实机 | Walk-off 与同帧第三出局、守备自动切人、高仰角分布；1,682 项全绿、二轮复审 PASS，`c31ebf2` |
| Item 24 · 记分板 + 全景镜头 | 🧪 分支待合并 | 外野 3D 记分板实时联动 + 按住 `[V]` 全场全景；1,657 项全绿，`4ae583f` |
| Item 25 · M4 输入契约 | 📝 契约已冻结 | 2v2 保底 / 4v4 拉伸、单屏不分屏、4 个关键坑、WP-1/2/3 拆分 |
| Item 26 · M4 WP-1 输入与大厅 | ✅ 分支已闭环 | 设备隔离、1 键盘 + 3 手柄混搭、中文三栏选边大厅；1,679 项全绿，Codex 二轮 PASS，`9967f6e` |
| Item 28 · M4 WP-2 局内多人 | ✅ 分支已闭环 | 通用 `position_owner`、5:4 / 6:3 / 4v4 预设、4 色光环、单屏盲选；2,290 项全绿，Codex 终审 PASS，`dea9234` |
| Item 29 · 两步式大乱斗菜单 | 📐 蓝图定稿 | 9 位置拖拽 Tag、P1/P2/P3 投手牛棚、红蓝球场对照、1~9 棒拖拽编排；待 WP-3 实现 |
| Web 预览 | ✅ 在线 | 浏览器可直接试玩；M4 WP-2 最新构建已发布 |
| Release | ✅ v2-m3-preview | macOS Universal zip 63.1 MB、Web 离线 zip 10.5 MB，均实测可下载 |
| Agent Team | ✅ 持续 | Hoshi / Gin / Shiro / Subaru / Aoi 等真实分工，Rules V2 与 Item 22 关键复审 |

::: tip 当前入口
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

![M4 WP-2 2P 合作守备：P1 蓝与 P2 橙光环、头顶标牌](/images/v2/28_m4_wp2_2p_fielding_rings.png)

*12-11 上午新增：M4 WP-2 的 2P 合作守备实机。P1 蓝、P2 橙脚下光环与头顶 `P1` / `P2` 标牌同步，底部 HUD 显示多人职责；5:4 / 6:3 / 4v4 预设可在大厅切换。*

![M4 WP-2 2v2 本地对战：P3 盲选主投，HUD 零泄密](/images/v2/28_m4_wp2_blind_pitch_pvp.png)

*12-11 上午新增：2v2 本地 PvP 盲选投球。HUD 只显示中立提示，看不出球速、5 轨落点与预装填技能；切档音统一，边界与冷却静音。*

更多机位与细节见 [12-11 M4 WP-2 开发日志](/devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint)、[12-11 通宵三线开发日志](/devlog/2026-12-11-v2-m3-plus-and-m4-contract) 和 [M3 开发日志](/devlog/2026-12-10-v2-m3-rules-roster-polish)。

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
