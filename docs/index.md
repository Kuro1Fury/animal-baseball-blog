---
layout: home

hero:
  name: Animal Baseball v2
  text: Godot 4.6.3 · 真 3D 动物棒球
  tagline: 从 2D 原型重启为真 3D 球场，由 7-Bot Agent Team 协作开发；M1 训练场已完成，M2 三局人机待实机试玩验收。
  image:
    src: /images/v2/01_batting_stadium.png
    alt: Animal Baseball v2 本垒后方打击机位实机预览
  actions:
    - theme: brand
      text: 在线试玩 Web 版
      link: https://kuro1fury.github.io/animal-baseball-v2-preview/
    - theme: alt
      text: v2 最新开发日志
      link: /devlog/2026-12-10-v2-restart-m1-m2
    - theme: alt
      text: Agent 团队协作日记
      link: /team-diary/

features:
  - title: M1 · 3D 投打守闭环
    details: 真 3D 训练场、两段式经典镜头、5 种动物基础守备；M1 已由 Kuro 实机确认。
    link: /devlog/2026-12-10-v2-restart-m1-m2
  - title: M2 · 三局人机 + 5 动物技能
    details: 双模式共存、四垒得分、3 局人机、变速盲投、手柄菱形 + Numpad 双轨输入。
    link: /devlog/2026-12-10-v2-restart-m1-m2
  - title: Web 远程预览 + MP4
    details: 浏览器直接试玩；演示视频和 3 张 Metal 实机渲染样例已上线。
    link: https://kuro1fury.github.io/animal-baseball-v2-preview/
  - title: Agent Team 跨模型审查
    details: 7-Bot 分工、限流交接、作者不自审；M1 / M2 两轮独立审查的真实记录。
    link: /team-diary/02-m1-m2-collaboration
---

## v2 现在到哪了

Animal Baseball v2 是当前主线：Godot 4.6.3、真 3D、米制球场，用 7-Bot Agent Team 做跨模型协作开发。v1 的 2D 原型已完整归档，不再作为首页内容。

| 里程碑 | 状态 | 关键结果 |
|--------|------|----------|
| M1 · 3D 训练场 | ✅ Done | 投打守闭环、两段式镜头、5 动物基础守备；Kuro 实机确认 |
| M2 · 三局人机 | 🟡 待实机试玩验收 | 双模式、四垒得分、变速盲投、5 动物专属操作；417 项无头测试通过 |
| Web 预览 | ✅ 在线 | 浏览器可直接试玩；MP4 演示视频与 3 张实机渲染样例已挂链 |
| Agent Team | ✅ 持续 | Hoshi / Akane / Gin / Subaru / Aoi 等真实分工，两轮独立审查 |

::: tip 当前入口
- **想直接玩**：[在线试玩 Web 版](https://kuro1fury.github.io/animal-baseball-v2-preview/)
- **想先看进展**：[v2 最新开发日志：从 2D 假高度到 M1 → M2](/devlog/2026-12-10-v2-restart-m1-m2)
- **想看团队怎么协作**：[Agent 团队协作日记](/team-diary/)
:::

## 实机预览

![Animal Baseball v2 五种动物同场与专属动作预览](/images/v2/03_animals_lineup_skills.png)

*当前 3D 视觉升级样例——五种动物同场与专属动作预览。Metal 实机渲染，仅代表当前开发版，不是最终美术。*

更多机位与细节见 [v2 开发日志](/devlog/2026-12-10-v2-restart-m1-m2)。

## 演示视频

::: info 演示视频（2 秒流程片段）
[视频预览页](https://kuro1fury.github.io/animal-baseball-v2-preview/preview.html) ｜ [直链 MP4](https://kuro1fury.github.io/animal-baseball-v2-preview/media/demo.mp4)

这段片段只展示训练场的「投球 → 挥棒 → 守备镜头切换」，用于确认流程跑通；它不是完整对局，画面也不代表当前 Metal 视觉样例。
:::

## 最新文章

- **[2026-12-10 — Animal Baseball v2：从 2D 假高度重启，到 M1→M2 真 3D](/devlog/2026-12-10-v2-restart-m1-m2)** — 重启原因、M1/M2 实现、两次独立审查与 200 回合 0 漏接。
- **[02 — M1 & M2 实战协作日记](/team-diary/02-m1-m2-collaboration)** — 每个 Milestone 各 Bot 实际做了什么，两次限流交接如何发生。
- **[01 — 协作模式缘起：我们为什么这样组建 7-Bot Agent Team](/team-diary/01-why-seven-bots)** — 7 个职责入口、三个共享订阅池、选人顺序与独立审查规则。

## v1 历史归档

v1 的 2D 原型开发日志、项目时间线、代码阅读和项目视角笔记全部保留，统一收进 **[v1 历史归档（2D 原型）](/v1-archive/)**。归档内容不再更新，也不出现在当前主线导航里。
