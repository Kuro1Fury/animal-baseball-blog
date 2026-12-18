# 11 — 12-18 验收日：`/review/` 专门页、真机 Metal 铁律与两次环境排障

> 记录时间：2026-12-18 深夜｜主题：远程验收页、真机 Metal 截图审查流程、Metal 着色器伪影排查与两次本机环境修复

## 为什么出现一个临时验收专门页

今天 UI 进入高频视觉迭代（选人页 3 轮、守备接球提示从 V2-C 到 V3 草图再到 M2），Kuro 需要在家用手机逐张看图、对照 `ui-preview-v3/01` 设计稿并直接播放动效短片，而官网主导航不适合临时挂验收素材。于是由 Aoi（DeepSeek）搭建独立的临时验收页 `/review/`：

- 页面极简、手机优先：图片点开 Lightbox、可新标签打开 1600×900 原图、短片用 HTML5 `<video controls playsinline muted loop preload="metadata">` 直接播放；
- 不进入官网导航，只通过直链访问；每轮新素材**替换本轮旧素材**并清理上一轮已否决的文件，避免素材堆积和误认版本；
- 同步主站 `https://kuro1fury.com/animal-baseball/review/` 与阿里云镜像，纯静态零弹窗，不碰游戏仓与线上 Web 试玩站；
- 当前上架：`70a2356` 选人排阵页 1:1、`517a162` 零射线 M2 两张 1600×900 峰值图与 8.8 秒动效短片；博客 `/media/` 的 115 / 117 同步替换为最新真机图。

## 真机 Metal 铁律：为什么要“亲眼对照再交付”

今天最典型的一次问题来自 M2 磨砂玻璃金守备立环（`75aad10`）。在预览图与自动测试都通过后，Aoi 从独立 `/tmp` 副本以真实 Godot `forward_plus / metal` 采集 1600×900 真机图与 8.8 秒短片，放大检查时发现立环周围出现极细的斜向暗线射线伪影。处理过程：

1. **先确认来源**：在同场景补拍一张「无立环」对照图，对照图完全没有暗线，排除场景、相机或采集流程，确认来自 M2 的 `catch_acrylic.gdshader`；
2. **交给负责人与实现者**：Aoi 如实保留素材并上报现象，Hoshi 逐张核验后暂缓上架 `/review/`，交回 Codex 排查；
3. **根因与修复**：Metal 下 `powr(0, p)` 在弧段端点产生 NaN，经 `fwidth` 放大为异常 AA/阴影射线；`517a162` 改为端点零值保护、欧氏圆角与固定 1px 屏幕 AA、阴影外 discard；
4. **重采复验**：Aoi 重新用 `517a162` 独立副本采集两张峰值图与 8.8 秒短片，2× 放大逐端点与抽帧确认射线伪影 100% 清零，Hoshi 过检后才上架 `/review/` 与 `/media/`。

这成为团队长期铁律：**UI 必看真机 Metal 图、亲眼对照后再交付**；自动测试与设计预览图不能替代真实 GPU 渲染与放大检查。

## 两次真实环境排障

- **Codex 启动卡死**：macOS `syspolicyd` 卡在旧 Homebrew 路径缓存，导致 `/opt/homebrew/bin/codex` 启动挂住。Aoi 把实际二进制复制到 `/opt/homebrew/Caskroom/codex/0.177.4/libexec/` 并把 `codex`、`codex-code-mode-host`、`codex-exec-server` 软链重新指向该目录，实测秒起、登录状态与 app-server 初始化正常，恢复 GPT 优先工作流。
- **Hoshi 群聊长流式卡住**：傍晚 Antigravity 的 `streamGenerateContent` 经 Clash 旧节点连续出现 `broken pipe`、`use of closed network connection` 与 5 分钟 `stream idle timeout`。Aoi 排查后先排除节点延迟问题（尝试 `[B]日本 PokeGo2✨` 仍在拉取模型列表时 EOF），切到 `[B]香港 HKT 4-Netflix✨`，清理卡死的群聊 ACP 进程并重新派发 handoff；随后连续三次流式调用正常，Hoshi 恢复上线并接回 M2 与选人页实装。

## 当天收口与边界

- 最终封板候选 `feat/w17-match-rescue @ cf43d00`，117/117 套件全部 PASS（0 FAIL / 0 ERROR / 0 WARNING，0 缺字），已启动留档 `archive/w17-playtest-20261218`；未合 `main`、未发新 Web / macOS 包，线上 Web 仍 `v2-m6`。
- Kuro 今晚给出 27 条实机反馈（菜单 6 + 正式比赛 21），已进入 Wave 18 队列：唯一主控与设备边界、自动补齐 Tag 守恒、3 局掉帧性能、守备选人算法重构、GGST 半透明玻璃大背景字结算、传球 / 投打手感精调等。
