# 02 — M1 & M2 实战协作日记：每个 Milestone，各 Bot 实际做了什么

> 依据：真实提交 `eeb29fa`、`0635c51`、`068a17f`、`f662477`，以及 M1 / M2 的派发、审查和限流交接回执。
>
> 后续更新：Kuro 的实机试玩随后直接驱动 Rules V2 重写与 M3 交付；M2 的待验收项已并入 M3 基线确认。M3 记录见 [03 — M3 多 Agent 冲刺与发布](/team-diary/03-m3-multi-agent-sprint)。

M1 和 M2 都不是一条平滑的直线。M1 中途遇到 Antigravity Claude 的 5 小时限流，M2 中途遇到 Codex 会话限流；两次都是交接，不是停摆。两次独立审查也都不是盖章：一次把 1 个 P0 和 3 个 P1 打回，一次把满垒补位从“测试里能过”推到“真实物理帧里 0 漏接”。

这篇只写有真实提交和回执的环节；没有上场的入口不补戏。

## 两条交接链

```text
M1
Hoshi 定范围与镜头方案
  -> Akane 初始化 + 14 个规则模块 + 7 个 3D 节点脚本
  -> Antigravity Claude 5 小时限流
  -> Gin 接手主场景集成（eeb29fa，123 项断言）
  -> Subaru 只读审查（1 P0 + 3 P1，CHANGES_REQUESTED）
  -> Gin 修复（0635c51，169 项断言）
  -> Subaru 二轮（PASS_WITH_NOTES）
  -> Kuro 实机试玩“手感不错” -> M1 Done

M2
Kuro + Hoshi 设计复盘
  -> Gin 核心集成（068a17f，286 项断言）
  -> Subaru 一轮审查（30 场 3 局零死锁；1 P1 + 3 P2，CHANGES_REQUESTED）
  -> Gin 触发 Codex 会话限流
  -> Aoi 接手 4 项修复（f662477，417 项断言）
  -> Subaru 二轮（417 项测试 + 200 回合 AI 0 漏接 + 16 组合玩家 0 漏接，PASS）
  -> 待 Kuro 晚上实机试玩验收
```

## M1：先把一个打席放进真 3D

| 角色 | 实际工作 | 出口 |
|------|----------|------|
| **Hoshi**（Gemini 4 Neon） | 核对环境（Godot 4.6.3），起草 M1 范围与两段式经典镜头方案，获 Kuro 确认后建项派发 | M1 范围与机位方案 |
| **Akane**（Claude Opus 5.5 high） | 在空目录完成 Git / Godot 4.6.3 初始化、14 个纯规则核心模块、输入抽象与 7 个 3D 节点脚本 | 进入主导演集成前触发 Claude 5 小时限流 |
| **Gin**（Codex GPT 6.2 Astra high） | 限流后无缝接手，完成主场景集成、运行/测试脚本与 123 项断言 | `eeb29fa` |
| **Subaru**（Gemini 4 Carbon high） | 跨模型只读独立审查，用无注入复现验证边界情况 | 1 P0 + 3 P1，`CHANGES_REQUESTED` |
| **Gin + Subaru** | Gin 修复并补无瞬移回归测试；Subaru 二轮对抗验证 | `0635c51`，169 项断言全绿，`PASS_WITH_NOTES` |
| **Kuro** | 实机试玩，反馈“手感不错” | 标记 M1 Done |

### Hoshi：先把“做什么”和“怎么拍”定下来

Hoshi 先核对了引擎环境，确认使用 Godot 4.6.3；然后把 M1 的范围收在一个完整打席里：投球、挥棒、球运动、守备、结果、下一球。镜头方案也在这一步定下来——打击时本垒后方低机位，球被打出后切高角度守备机位，两段式切换。

范围经 Kuro 确认后才建项派发。这个顺序很重要：先定验收边界，再让人写代码，避免“先做出来再看像不像”。

### Akane：把空目录变成可集成的骨架

Akane 在空目录里完成了 Git 与 Godot 4.6.3 初始化，写出 14 个纯规则核心模块、输入抽象和 7 个 3D 节点脚本。也就是说，M1 的规则层和场景骨架是在这一棒里立起来的。

但在进入主导演集成之前，Antigravity Claude 触发了 5 小时限流。Akane 没能完成最后的集成。

### Gin：在限流后接手集成

Gin 接得很快：主场景集成、运行/测试脚本、123 项断言，一起落成 `eeb29fa`。这次交接没有重新设计 M1，而是沿用 Akane 已经立好的规则模块和节点骨架，把“散件”装成能跑的训练场。

限流交接最怕的是“接手的人重新发明一遍”。M1 这里没有发生，原因是模块边界和接口在前一棒已经写清楚了。

### Subaru：无注入复现，打回 1 个 P0 和 3 个 P1

Subaru 做的是跨模型只读独立审查。它没有用注入式测试去“喂答案”，而是复现真实输入，结果揪出：

- **1 项 P0**：传一垒漏接；界内球滚出边线被误判界外。
- **3 项 P1**：低球穿过 3 米墙；一垒手离垒传一垒时补位迟到；集成测试用瞬移遮蔽了漏接。

审查结论是 `CHANGES_REQUESTED`。这里值得注意的是第三项 P1：它说的不是游戏 bug，而是**测试本身在遮 bug**。如果测试靠瞬移把补位员直接放到垒包，就永远测不出“人还没到，球已经出手”的问题。

### Gin 修复，Subaru 二轮：PASS_WITH_NOTES

Gin 修复了上述问题，并补上无瞬移回归测试，提交 `0635c51`，断言数从 123 项增加到 169 项，全绿。

Subaru 二轮做了对抗验证，给出 `PASS_WITH_NOTES`。不是无条件 PASS，而是“主要问题已解决，仍有需要注意的点”。

随后 Kuro 实机试玩，反馈“手感不错”，M1 标记 Done。

### M1 的出口

| 指标 | 结果 |
|------|------|
| 主要提交 | `eeb29fa`（集成）、`0635c51`（审查修复） |
| 断言数 | 123 → 169 |
| 审查 | `CHANGES_REQUESTED` → `PASS_WITH_NOTES` |
| 实机 | Kuro 反馈“手感不错” |
| 状态 | M1 Done |

## M2：让训练场变成一场比赛

### Kuro + Hoshi：设计复盘定四件事

M2 开工前，Kuro 和 Hoshi 先把方向复盘了一遍，确认四件事：

- 保留训练沙盒与 3 局对战双模式共存；
- 本地双人单屏动态镜头倾向；
- 手柄菱形 + 保留 Numpad 双轨输入；
- 补齐 5 只动物主动专属动作。

这四条既是玩法方向，也是接口约束。后面 Gin 的集成和 Subaru 的审查都围绕它们展开。

### Gin：单人核心集成

Gin 单人完成了 M2 的核心集成，提交 `068a17f`，当时是 286 项断言。

这里没有把主场景拆给多人并行。双模式、输入映射、状态机集成仍然是单一写入负责人，避免一边改模式菜单、一边改主导演造成的接口漂移。

### Subaru：30 场压测零死锁，不等于审查通过

Subaru 跑了一轮独立审查：30 场 3 局压测，零死锁。

但压测通过不等于可以放行。审查同时揪出：

- **1 项 P1**：满垒补位抽空三垒，且 0.85 秒截断导致传空本垒；测试瞬移掩盖了问题。
- **3 项 P2**：本文不展开，避免把审查清单写成猜测。

结论是 `CHANGES_REQUESTED`。这次 P1 和 M1 的第三项 P1 是同一个病根：测试用瞬移绕过了真实补位过程，所以“传球时序”在测试里看起来没问题。

### Aoi：限流交接，接下 4 项定位清晰的修复

这时 Gin 触发了 Codex 会话限流。按限流交接规则，Aoi（DeepSeek Flash high）接手这 4 项定位清晰的修复（1 项 P1 + 3 项 P2）。

Aoi 没有只改参数，而是重构了满垒最小代价补位，并补齐非瞬移回归测试，提交 `f662477`，417 项断言全绿。

这次交接能成立，前提是审查已经把问题定位到“哪个函数、什么场景、怎么复现”。如果只留一句“满垒有问题”，接手的人就要重新查一遍，限流交接就会变成二次开发。

### Subaru 二轮：417 项 + 200 回合 + 16 组合

Subaru 二轮实跑：

- 417 项测试；
- 200 回合满垒 AI 压力验证，0 漏接；
- 16 组合玩家操作验证，0 漏接。

结论是 `PASS`。

但 M2 当时还没有 Done。`f662477` 保持待 Kuro 晚上实机试玩验收；这项在后续 M3 实机试玩中确认。自动测试和独立审查能证明规则与时序自洽，不能证明手感、镜头和难度合适。

### M2 的出口

| 指标 | 结果 |
|------|------|
| 主要提交 | `068a17f`（主体）、`f662477`（审查修复） |
| 断言数 | 286 → 417 |
| 审查 | `CHANGES_REQUESTED` → `PASS` |
| 满垒压力 | 200 回合 AI 0 漏接；16 组合玩家 0 漏接 |
| 实机 | Kuro 后续实机试玩确认（并入 M3） |
| 状态 | ✅ 已验收（M3 基线） |

## 两次审查改变了什么

M1 的审查把“能跑”推到了“边界情况也能解释”：界内球滚出边线、球撞墙、补位员迟到，都是真实玩起来才会遇到的场景。修复后断言从 123 项涨到 169 项。

M2 的审查把“测试里能过”推到了“真实物理帧里也能过”：满垒补位从偏好列表换成最小代价匹配，传球时序和 AI 决策共用同一套时间模型。修复后断言从 286 项涨到 417 项，并补了 200 回合满垒压力验证。

两次审查的共同点是：**审查不是写意见，是改代码**。如果审查只留下“建议优化”，那 417 项断言和 0 漏接都不会出现。

## 实机预览

以下三张截图是当前 3D 视觉升级的 Metal 实机渲染样例，仅代表当前开发版，不是最终美术。

![本垒后方打击机位](/images/v2/01_batting_stadium.png)

*图 1：当前 3D 视觉升级样例——本垒后方打击机位。*

![高角度守备机位与球路弧线](/images/v2/02_fielding_ball_arc.png)

*图 2：当前 3D 视觉升级样例——高角度守备机位与球路弧线。*

![五种动物同场与专属动作预览](/images/v2/03_animals_lineup_skills.png)

*图 3：当前 3D 视觉升级样例——五种动物同场与专属动作预览。*

## 试玩与下载

长期规范：每个 Milestone 完成后都附 Web 在线试玩与可下载 zip 包。M3 发布后，Web 与 macOS/Web 两个 zip 包均已挂链；M1/M2 的内容包含在当前构建中。

::: info M1 试玩与下载
- **Web 在线试玩**：[打开当前线上预览](https://kuro1fury.github.io/animal-baseball-v2-preview/)（M3 最新构建；训练沙盒仍可从模式菜单进入）
- **macOS Universal zip（63.1 MB，未公证）**：[animal-baseball-v2-m3-macos.zip](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/download/v2-m3-preview/animal-baseball-v2-m3-macos.zip)（首次打开如被拦截，请右键“打开”）
- **Web 离线包 zip（10.5 MB）**：[animal-baseball-v2-m3-web.zip](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/download/v2-m3-preview/animal-baseball-v2-m3-web.zip)
:::

::: info M2 试玩与下载
- **Web 在线试玩**：[打开当前线上预览](https://kuro1fury.github.io/animal-baseball-v2-preview/)
- **macOS Universal zip（63.1 MB，未公证）**：[animal-baseball-v2-m3-macos.zip](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/download/v2-m3-preview/animal-baseball-v2-m3-macos.zip)（首次打开如被拦截，请右键“打开”）
- **Web 离线包 zip（10.5 MB）**：[animal-baseball-v2-m3-web.zip](https://github.com/Kuro1Fury/animal-baseball-v2-preview/releases/download/v2-m3-preview/animal-baseball-v2-m3-web.zip)
:::

### 演示视频

下面这段 2 秒片段只展示训练场的「投球 → 挥棒 → 守备镜头切换」，用于确认流程跑通；它不是完整对局，画面也不代表当前 Metal 视觉样例。

<video controls playsinline preload="metadata" poster="https://kuro1fury.github.io/animal-baseball-blog/images/v2/demo-poster.png" style="width:100%;border-radius:8px;">
  <source src="https://kuro1fury.github.io/animal-baseball-v2-preview/media/demo.mp4" type="video/mp4">
  你的浏览器不支持 HTML5 视频，请直接打开 <a href="https://kuro1fury.github.io/animal-baseball-v2-preview/media/demo.mp4">demo.mp4</a>。
</video>

> 视频预览页：[Animal Baseball Demo](https://kuro1fury.github.io/animal-baseball-v2-preview/preview.html) ｜ 直链 MP4：[demo.mp4](https://kuro1fury.github.io/animal-baseball-v2-preview/media/demo.mp4)

## 读完你应该能回答

- M1 的限流交接为什么没有导致返工？Akane 和 Gin 各自留下了什么？
- Subaru 在 M1 打回的 P0 和 3 项 P1 分别是什么？为什么“测试瞬移”本身也算问题？
- M2 的 30 场压测零死锁，为什么仍然判 `CHANGES_REQUESTED`？
- Aoi 接手的 4 项修复为什么能快速完成？审查回执在这之前起了什么作用？
- 为什么 M1 可以标记 Done，M2 当时只能“待验收”？（后续 M3 已确认）

---

上一篇：**[01 — 协作模式缘起](/team-diary/01-why-seven-bots)**，讲这套分工、订阅池和独立审查规则最初是怎么定的。下一篇：**[03 — M3 多 Agent 冲刺与发布](/team-diary/03-m3-multi-agent-sprint)**。
