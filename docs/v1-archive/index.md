# v1 历史归档（2D 原型）

> 这里保存 Animal Baseball v1 的 2D 原型资料：开发日志、项目时间线、代码阅读和项目视角笔记。内容不再更新，仅作历史参考。

::: warning 这是 v1 历史归档
v1 使用 Godot 4 + 2D 俯视角，用逻辑 z 变量模拟球的立体高度。当前主线是 **Animal Baseball v2**：Godot 4.6.3、真 3D、米制球场。下面的文章描述的是 v1 的实现，不代表 v2 现状。

从 [首页](/) 或 [v2 最新开发日志](/devlog/2026-12-10-v2-restart-m1-m2) 开始看当前进展。
:::

## v1 开发日志（11 篇）

- [2026-05-28 — 项目启动](/devlog/2026-05-28-init)
- [2026-05-29 — 投球、挥棒、地滚球](/devlog/2026-05-29-core-mechanics)
- [2026-05-30 — 动物系统、守备、场地、跑垒](/devlog/2026-05-30-animals-fielding)
- [2026-06-03/04 — Strike/Out、垒位占用](/devlog/2026-06-03-04-rules)
- [2026-06-05/06 — 传球系统、Numpad、二垒推进](/devlog/2026-06-05-06-throwing)
- [2026-06-07 — 训练菜单 + 调试控制面板](/devlog/2026-06-07-training-menu)
- [2026-06-07 — 传二垒封杀（Force Out at Second）](/devlog/2026-06-07-force-out-2b)
- [2026-06-09 — 手动确认下一球 & 多结果 Play](/devlog/2026-06-09-manual-play-multiresult)
- [2026-06-11 — 双杀（Double Play）](/devlog/2026-06-11-double-play)
- [2026-06-12 — 弧线传球（Arc Throw）](/devlog/2026-06-12-arc-throw)
- [2026-06-21 — 三垒、得分与强迫推进链](/devlog/2026-06-21-3b-scoring)

## 时间线与代码阅读

- [v1 项目时间线](/timeline/)——从 2026-05-28 到 2026-06-21 的真实 commit 记录。
- [v1 代码阅读：ball_controller.gd — 球物理](/code-reading/ball_controller)
- [v1 代码阅读：batting_controller.gd — 击球判定](/code-reading/batting_controller)
- [v1 代码阅读：game_director.gd — 游戏总控](/code-reading/game_director)
- [v1 代码阅读：fielding_judge.gd — 接球判定](/code-reading/fielding_judge)
- [v1 代码阅读：animal_params.gd — 动物参数](/code-reading/animal_params)
- [v1 代码阅读：field_art.gd — 场地绘制](/code-reading/field_art)

## 项目视角笔记

这些笔记来自 v1 的真实实现，讨论的是 2D 时代的做法：

- [用 z 变量模拟 2D 高度](/godot-notes/z-height-simulation)
- [@export 与 Inspector 调参](/godot-notes/export-and-inspector)
- [_process 与 _physics_process](/godot-notes/process-and-physics)
- [signal 信号系统](/godot-notes/signals)
- [2D 坐标系与 Vector2](/godot-notes/2d-coordinate-system)
- [Line2D / Polygon2D 程序化绘图](/godot-notes/line2d-polygon2d)
- [手动斜抛物理 — 不用 RigidBody2D 的原因](/godot-notes/projectile-physics)

## 其他保留资料

- [术语表](/glossary/)——v1 时期整理的棒球与 Godot 术语。
- [Godot 基础（独立学习体系）](/godot-basics/scene-and-node)——面向 Java 开发者的 Godot 入门，不绑定 v1 或 v2，仍可独立阅读。

---

当前主线：**[Animal Baseball v2：从 2D 假高度重启，到 M1→M2 真 3D](/devlog/2026-12-10-v2-restart-m1-m2)**
