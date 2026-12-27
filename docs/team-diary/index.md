# Agent 团队协作日记

> 记录 Animal Baseball v2 的 Agent Team 如何分工、限流交接与独立审查。事实以真实派发、提交和审查记录为准；执行期新增的约定会单独标注。

这个专栏不写“理想中的多 Agent 流程”，只写实际发生过的协作。想先看模式怎么来的，读第一篇；想直接看 M1/M2 每个角色做了什么，读第二篇；想了解 M3 的多线冲刺、复审与发布，读第三篇。

- **[01 — 协作模式缘起：我们为什么这样组建 7-Bot Agent Team](/team-diary/01-why-seven-bots)** — 初衷、职责入口、三个共享订阅池、选人顺序、独立审查与单一热点写入。
- **[02 — M1 & M2 实战协作日记](/team-diary/02-m1-m2-collaboration)** — 两次限流交接、两轮独立审查、四次真实提交，以及每个 Bot 实际做了什么。
- **[03 — M3 多 Agent 冲刺与发布](/team-diary/03-m3-multi-agent-sprint)** — 十动物与 Rules V2 的多线分工、Rules V2/Item 22 两轮关键复审，以及 M3 合入与 Release。
- **[04 — 三线通宵：Gemini 主力化后的第一次并行](/team-diary/04-overnight-three-lanes-gemini-primary)** — 额度实测后的分工切换、Item 23 / 24 / 25 三线并行的实际出口，以及 WP-1 的二轮复审。
- **[05 — M4 WP-2 与大乱斗菜单设计](/team-diary/05-m4-wp2-and-smash-menu-design)** — 12 分钟三分支集成、35 分钟 WP-2、Codex 三轮复审打回，以及 3 轮出图定稿两步式菜单。
- **[06 — M4 完整冲刺：从 WP-2 到全量合流](/team-diary/06-m4-full-sprint-five-features-one-day)** — 半天内 WP-2 → M4.5 → WP-3 → WP-4 → 2,703 项全绿的协作复盘，以及 Codex 跨模型复审在每一环抓出的真实缺陷与清零过程。
- **[07 — 三池互审：一夜拦下的三个真 Bug](/team-diary/07-three-pools-cross-review-bugs)** — Wave 4.5 + 4.6 里 Codex / DeepSeek / Gemini 分别抓到的：换打者残留旧好球带、看不见的冰面、双杀封杀链上的 Walk-off 漏判。
- **[08 — 白天三池互审：又拦下三个 P1](/team-diary/08-wave5-p1-catches)** — Wave 5 里 Gemini 抓到的 720p 头像裁剪、DeepSeek 抓到的每帧重启看台底噪、Codex 两轮抓到的同队双断连与空阵容补位漏口。
- **[09 — 12-16 合流日：统一键位落地、额度触限交接与三叉合流 7fa3b23](/team-diary/09-merge-day-gemini-limit-and-shiro-takeover)** — Wave 12 T1–T4 → Wave 14 一天内合流；Switch Pro 四垒映射纠偏、Gemini 96% 触限后 Hoshi 交接到 Shiro、Codex 修复 + Claude / DeepSeek 独立复审、17:30 串行合流与 97 套件 / 130,726 检查组合回归，以及额度护栏的由来。
- **[10 — 接力与反过度工程：从 Shiro 接管到 Hoshi 回归的 48 小时复盘](/team-diary/10-handoff-and-anti-overengineering)**
- **[11 — 12-18 验收日：`/review/` 专门页、真机 Metal 铁律与两次环境排障](/team-diary/11-review-page-metal-truth-and-env-fixes)** — 独立手机验收页的由来、M2 径向暗线射线伪影从真机截图发现到修净的过程，以及 Codex 路径卡死与 Clash 节点长流式排障。
- **[12 — Wave 18 封板夜：29 项反馈落地、G2 V1→V5 与 Metal 线性白化拦截](/team-diary/12-wave18-final-seal-and-glass-metal-calibration)** — 12-18 实机反馈三批收口、跨模型复审两次拦截回归、G2 玻璃概念五版迭代与真机 Metal 偏白拦截、独立 macOS 预览包导出与烟测。 — 12-16 触限交接、`7fa3b23` 试玩留档、12-17 三步底层整理与 `05c7306` 留档候选、25 条反馈与 UI v3 定稿，以及团队对验证过度 / 重构过细 / 偏离产品阶段的反思与收敛纪律。 — Wave 12 T1–T4 → Wave 14 一天内合流；Switch Pro 四垒映射纠偏、Gemini 96% 触限后 Hoshi 交接到 Shiro、Codex 修复 + Claude / DeepSeek 独立复审、17:30 串行合流与 97 套件 / 130,726 检查组合回归，以及额度护栏的由来。
- **[13 — 12-20 通宵晨间档：多路并进、Metal R1 八项拦截与 05:58 提前重置急停](/team-diary/13-morning-wow-and-early-reset-stop)** — Wave 19 封板后的 Wave 20–27 通宵集成、171/171 全绿、真机 Metal R1 拦下 8 项硬伤并在 R2 全部根除、05:58 Codex 提前重置的监控急停与零新耗收口。
- **[14 — 12-23 凌晨：质量警钟后的 Wave 36 RC3 两轮跨模型终审与 4K 60 帧攻坚](/team-diary/14-wave36-rc3-cross-review-and-4k-60fps)** — 00:54 质量警钟与四道硬门禁、4K 渲染减负 87.5% / 外野墙防抖 / 60 球零泄漏、DeepSeek 一轮 FAIL 拦截 6 处纯文本键帽与 4µs 计时门禁、Codex 清零连跑两次 189/189、二轮复核 PASS，以及 4 套零毛壳 3D 展厅与 Wave 36 全 9 图上架。
- **[15 — 12-27 Wave 50–53：九分支合流、C++ 软胶定型与首批 20 动物 4 组并行量产](/team-diary/15-wave50-53-mvp-convergence)** — 51-Z 九分支合流 287 套回归与两项诚实后置、52-B 12 场 3D 记分板与 Z 观察镜头 650,313 项、52-D C++ 统一骨架 14,460 姿态首通、Wave 53 首批 20 动物 4 组并行量产 4/4 通过 DeepSeek 只读终审（严格预览未实装）、52-C 手机触控 38 热区全 ≥44pt 先审图，以及转入 MVP 收敛精修。
- **[16 — 一夜 200 款 3D：40/40 全员 ×《猛兽派对 × Tunic》风雕塑的诞生与审美大纠偏](/team-diary/16-all40-200-models)** — 从 SDF「鼻涕虫」翻车被 Kuro 瞬间叫停，到改道回 `04fc573` 干净分件潮玩工艺；Astra 并行产出 200 份静态 GLB（160 动物 A/B/C/技能 + 28 装备 + 12 球场，141.6 MiB），25 轮 DeepSeek 严格只读隔离终审全 PASS；40 只双技能/28 装备/8 屏 UI/5 类动作库汇总，5 Tab Mega 审批页上线。
