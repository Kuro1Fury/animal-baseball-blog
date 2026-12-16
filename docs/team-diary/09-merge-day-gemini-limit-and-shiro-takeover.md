# 09 — 12-16 合流日：统一键位落地、额度触限交接与三叉合流 `7fa3b23`

> 记录时间：2026-12-16 晚间｜主题：一天内从 Wave 12 T1–T4 停泊到 Wave 14 合流，以及 Gemini 额度冲到 96% 后的交接与护栏

这一天是 1.0 之前最密集的一次收口日：凌晨把 Wave 12 T1–T4 做完全审，白天又推进了离垒 / 真假牵制 / 2v2 分工与防守接力 / 动作精修 / 活球登板，17:30 统一合入本地验收版 `feat/w4-local-preview @ 7fa3b23`。同一天也暴露出额度治理问题：Gemini 池被用到 96%（剩余 4%），Kuro 当场要求 Hoshi 交接收口，之后引入独立的额度护栏。

## 真实路线与分工

| 时段 | 内容 | 实现（模型） | 独立复审 / 复核 | 结果 |
| --- | --- | --- | --- | --- |
| 凌晨 | Wave 12 T1 统一键位 + 输入层 | Codex `gpt-6.3-astra` | DeepSeek | PASS（91/91） |
| 凌晨 | Wave 12 T2 鼹鼠钻地 + 多球种 + 夸张动画 | Codex `gpt-6.3-astra` | DeepSeek | PASS（92/92） |
| 凌晨 | Wave 12 T3 2D 守备双环 + 单球缎带 + 教学合并 | Codex `gpt-6.3-astra` | DeepSeek | PASS（92/92） |
| 凌晨 | Wave 12 T4 28 关角色教学挂真实引擎 | Codex（首轮 Worker 因网络 `tls handshake eof` 失败，Hoshi 续跑 `8760f2b`） | DeepSeek 二轮 | PASS（93/93 + main smoke）；修掉球穿护网、早击 4m 瞬移 |
| 白天 | Wave 12 一镜到底短片 + 4 张实机图 | Aoi（DeepSeek）在 `/tmp` 副本用 Metal 录制，不动源树 | 人工检查 | 上线 `/media/` |
| 白天 | Wave 13-A 离垒 / 真假牵制 / 2v2 进攻分工 / 选垒抛物线虚线 | Codex `gpt-6.3-astra`（纠偏 Switch Pro 四垒物理菱形） | DeepSeek 首轮 | PASS（1,540 断言 + 3,317 边界探针） |
| 白天 | Wave 13-B 2v2 经典防守接力转传 | Codex `gpt-6.3-astra` | Gemini 4 Neon（额度触限前） | PASS（104 断言；深外野传本垒 6.85s → 3.82s） |
| 白天 | Wave 13-C 14 动物动作精修 | Gemini 4 Carbon 首版 → 中止后 Codex `gpt-6.3-astra` 收尾 `29a2523` | Claude Opus high | PASS（480 项专项检查） |
| 白天 | Wave 14-A 活球回传 / 登板 / 回滚 + 连续打者入场 + 训练与 Web 材质修复 | Gemini 4 Carbon 首版 → 中止后 Codex `gpt-6.3-astra` 收尾 `52c9434` | Claude Opus high + Codex / DeepSeek 增量复核 | PASS（3,211 断言；双模式整局通过） |
| 17:30 | 串行 `--no-ff` 合流三支冻结提交 | Shiro 统筹（Codex 执行） | — | `feat/w4-local-preview @ 7fa3b23` |
| 晚间 | 博客 / 看板同步 | Aoi（DeepSeek） | — | `/changelog` `/progress` `/factory` `/media` `/team-diary` |

## 一天里真正被拦下的关键问题

1. **Switch Pro 四垒映射写反**：Wave 12-B1 为了“按字母统一”把原本正确的物理菱形改成了下 B / 左 Y / 上 X / 右 A；Kuro 一眼指出 A/B 说反了，下午紧急纠偏回 **右 `A`=一垒 / 上 `X`=二垒 / 左 `Y`=三垒 / 下 `B`=本垒**（Xbox 按印字对应），并同步进权威规范与 Wave 13-A。
2. **T4 首轮 Worker 网络中断**：不是逻辑失败，保留历史红色记录，续跑后二轮复审 PASS。
3. **Gemini 额度冲到 97%**：目标是用到约 85%，但缺少中途阈值守门；Kuro 让 Hoshi 总结交接给 Shiro、中止两个在跑 Gemini Worker，后续修复全部改走 Codex，复审改走 Claude Opus（Claude 池当时 100% 空闲）与 DeepSeek。
4. **额度护栏落地**：Aoi 新增 `quota_guard.py` 与每 30 分钟的群内自动化（dsh 执行、不耗 Gemini）：周额度剩余 ≤25% 注意 / ≤15% 刹车（停止新派 Gemini Worker）/ ≤8% 冻结（全部暂停收口，改走 Codex / Claude / DeepSeek）；按周重置边沿触发、不刷屏。
5. **合流后的组合回归**：不是拿分支 PASS 相抵，而是合流后在 `7fa3b23` 实体树重跑：97 个唯一套件 + 12 帧主场景烟测 = 98 个 headless 子进程，130,726 次检查 0 失败；默认三局 1vAI 两次独立运行结果一致（44 投、12 次登板、六半局、1:0）；经典与现代各用真实 InputRouter 跑完整局 14 投 6 出局。

## 必须如实写下的边界

- 冷缓存首遍导入出现 **4 条已知 NotoSansSC 字体缓存加载 ERROR**；之后连续两次导入 0 ERROR / 0 SCRIPT ERROR，字库 1,427 码点 0 missing。
- GPU 画面、Web 像素与透明排序、步态、实际听感与实体 Switch Pro 均**尚未实机验收**；`/media/` 的 Wave 12 短片与截图录制自停泊版 `8760f2b`，并非 `7fa3b23` 新画面，Wave 13–14 暂无实机图 / 视频。
- 已知 P3 持球 / 握棒细节待打磨；连续第 8 安时 SS 偶发回传漏接为既有可恢复问题。
- 保护资产未动：`main` 仍 `c443344`，归档 `archive/w8-playtest-20261215` 与 tag 仍 `9251595`，线上游戏仍 `v2-m6`；本次只交付本地验收版与博客同步。

## 给下一次的提醒

- 额度目标要变成规则（剩余 ≤15% 停派发、≤8% 冻结、同模型并发上限 1），而不是口头目标；
- 主控与周期任务不要绑在快耗尽的模型上；复审优先放到空闲的其它模型池；
- 合流日先锁定“可验收版本”，再把未通过审查的分支顺延，不硬塞。
