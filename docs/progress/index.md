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
    <h4>本地整合 · Wave 12-A（待验收）</h4>
    <p>在 Wave 11 之上按实机反馈快速收口 6 项手感精修：逐席切换经典/现代、普通教学复用实战好球带与左摇杆瞄准、分层音效补厚与红绿灯节拍音、教学球远景缩放修复、近身 1.15m 核心圈稳接、JRPG 翻页演示。<strong>90/90 套件 + main smoke，134,973/134,973 断言通过，字库 1,421 码点 0 missing</strong>；分支 <code>feat/w4-local-preview</code> @ <code>0d0fc8d</code>。</p>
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
  <div class="aba-progress-head"><span>发布与分发：Web、桌面包、国内镜像</span><b>88%</b></div>
  <div class="aba-bar"><i style="width:88%"></i></div>
  <div class="aba-progress-note">1.0 打包预演已完成（Web 38.88 MiB / macOS 通用 ZIP 62.39 MiB，仅本地验证）；线上仍是 v2-m6，试玩走 HTTPS GitHub Pages，国内镜像提供博客与下载。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>本地多人：2v2 保底（4 手柄），4v4 拉伸目标</span><b>78%</b></div>
  <div class="aba-bar"><i style="width:78%"></i></div>
  <div class="aba-progress-note">Wave 5-MP 已做 2v2/4v4 端到端压测 1,038 项，热插拔与重连守位恢复修通；真机手柄验收待做。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>打击手感与视听：挥棒轨迹、投手准备、镜头、音效、BGM</span><b>88%</b></div>
  <div class="aba-bar"><i style="width:88%"></i></div>
  <div class="aba-progress-note">本地整合版补齐立体高度、身高好球带与残局心跳，Wave 5-Audio 又加了 3 档击球分层、地形音效与看台动态反应；等实机验收。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>菜单与 UI 打磨</span><b>90%</b></div>
  <div class="aba-bar"><i style="width:90%"></i></div>
  <div class="aba-progress-note">Wave 5-UI：主页、场地页、选人页三页主机级翻新已入本地整合版，14 动物改用 640px 透明 3D 头像；待实机看一眼质感。</div>
</div>

<div class="aba-progress">
  <div class="aba-progress-head"><span>1.0 整体完成度</span><b>约 99%</b></div>
  <div class="aba-bar"><i style="width:99%"></i></div>
  <div class="aba-progress-note">本地整合版已到 Wave 10（108,937 断言全绿，经典模式四环节 + GGST 教学关 + 1/4 圆弧表全部就位），等今晚 Switch Pro 实机验收。</div>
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
| Wave 5-UI · 主机级视觉翻新 | 🧪 本地整合（待验收） | 14 动物 640px 透明 3D 头像管线；主页 / 场地页 / 选人页三页深森绿 × 暖米 × 砖红统一翻新 |
| Wave 5-Audio · 分层音效 | 🧪 本地整合（待验收） | 100% 程序化：3 档击球分层、力度分级入套闷响、冰/雪/巨石/灌木地形音效、看台动态反应与紧张底噪；零外部音频版权 |
| Wave 5-MP · 多人手柄清雷 | 🧪 本地整合（待验收） | 2v2/4v4 端到端压测 1,038 项；热插拔断连、双序重连守位恢复、跨队自定义隔离与防幽灵真人复活 |
| Wave 6-Anim · 3D 动作精修 | 🧪 本地整合（待验收） | 14 动物投手 4 段投球动画、野手飞扑/屈膝接球/转体传球、跑垒与老鹰/猫头鹰冲刺扇翅、庆祝零双影；零新按键，Idle 遮挡 0.0px、挥棒穿点 0.0000m |
| Wave 6-Polish · P2 修补与打包预演 | 🧪 本地整合（待验收） | 投手丘 320 seeds × 144 采样零隐形冰、冰雪层贴地微调、选人页牛棚角标避让；本地打包预演 Web 38.88 MiB / macOS 通用 ZIP 62.39 MiB |
| Wave 6.5-A · 球场生机与观众欢呼 | 🧪 本地整合（待验收） | 390 名看台观众随得分/本垒打动态欢呼，7 面天气联动旗帜；Metal P95 9.45ms / WebGL 58.7 FPS |
| Wave 6.5-B · 单人 AI 博弈与节奏 | 🧪 本地整合（待验收） | AI 投手按球数与打者身高配球、AI 跑垒按 ETA 与风险判断冲停、死球自动合法牛棚换投 |
| Wave 6.6 · 浮层 UI 统一与仓库清理 | 🧪 本地整合（待验收） | 局内 5 块浮层 UI（暂停/换投/键位/记分条/Box Score）统一 v2 主机风；清理 44 个旧 worktree 释放 1.06 GiB |
| Wave 7 · 四池选人与教练棒教学关 | 🧪 本地整合（待验收） | 四池分组选人 + `[V/R3]` 一键守备数值切换 + 每席位现代/经典开关；教练棒多人群像教学关 5 课题；经典模式原子高阶动作初版与三档局部倍速 |
| Wave 7.5-A · Switch Pro 适配 | 🧪 本地整合（待验收） | A 确认 / B 返回（暂停菜单 1 帧防穿透）/ L·R·ZL·ZR / +/-；兼容 Switch Pro 物理方位与 ZL 数字扳机；教学关实操试练回归正式比赛操作机位 |
| Wave 7.5-B · 键帽与手柄图标库 | 🧪 本地整合（待验收） | 55 个原创矢量实体键帽 + Switch Pro 4 点方位面键图标；全界面/教学关/暂停/HUD 按当前活跃设备纯净单键显示；修教学关课题 4 试练期 B/Y 冲突与残留 [F5]/[F10] |
| Wave 8-A · 选人抓放与菜单对齐 | 🧪 本地整合（待复测） | 手柄大乱斗式「按住 A 抓筹码 → 摇杆拖动 → 松开 A 放下」；单人 X 切队醒目横幅并翻转 AI 9/9 徽章；棒次确认按钮各分辨率严格屏内留边；全菜单图标文案垂直居中 |
| Wave 8-B · 冰面物理与夹杀修复 | 🧪 本地整合（待复测） | 冰面极速 1.039× 不降速、低摩擦高滑行（刹车滑行 3.62m / 滚球 14.94m 对比草地 2.07m，企鹅 1.12× 零滑、雪鼬 1.10×）；操控指示环抬至雪冠之上；猫头鹰投球 300 帧零悬浮贴丘；恢复垒间夹杀并修中继手不早停活球 |
| Wave 8-C · 局内 HUD 极简收纳 | 🧪 本地整合（待复测） | 操作与技能归左下紧凑深森绿角卡、常规播报归右下紧贴电子好球带，球场中央与中上方视野 100% 清空 |
| Wave 8 留档 · `archive/w8-playtest-20261215` | ✅ 已复测通过并留档 | 复测总体通过后打附注标签与归档分支，作为下一阶段的对照基线 |
| 经典模式 + GGST 教学关 | ✅ 已完成（Wave 10） | Step 1 视觉稿 → Step 2 过渡动画 → Step 3 单人 6 课教学关与经典四环节 → 正式比赛接入 |
| Wave 8.5 · 6 项实机修复 | 🧪 本地整合（待验收） | 半局结算居中大横幅、主动技能 ZR→X、跑垒按键即停、漏接后 AI 补位、老鹰 CF 1.15m 防撞墙缓冲、1B/3B 对称站位 |
| Wave 9-A · 全 14 动物过渡动画（Step 2） | 🧪 本地整合（待验收） | 8 组经典/现代共用动作：登板合手套、引棒蓄力/黄金窗/乏力/撤棒、触击、挥手套接球、强袭飞扑起身、鞭甩/下手抛、头朝前扑垒、夹杀转身；新增 1,161 项校验，零退化 |
| Wave 9-B · 角落 HUD 与纯净 ABXY | 🧪 本地整合（待验收） | 纯净圆形 A/B/X/Y 按钮（55/55 SVG）；左下 3D 头像 + 体力 + X 技能卡、右下比分垒包 BSO 与好球带融合卡；砖红暖金折尾缎带半局结算 |
| Wave 10-A · 经典模式 4 环节引擎 | 🧪 本地整合（待验收） | 投球 / 挥棒 / 传球 / 接球四环节核心动作引擎 |
| Wave 10-B · GGST 6 课单人教学关 | 🧪 本地整合（待验收） | 斜分 6 课列表 + 打勾进度 + 3/3 CLEAR 通关结算 |
| Wave 10-C/D/E · 圆弧表与反馈 | 🧪 本地整合（待验收） | 1/4 圆弧贴身时机表 + 3D 抛物线传球虚线 + 压暗高亮；7 种程序化经典音效 + 5 档震动 + 金绿粒子；清理 15 个旧 worktree；经典 3 局对战 453 断言 |
| 待击区下一棒（Item 112） | 🧪 本地整合（待验收） | 下一棒动物在待击区热身挥棒，随打席轮转切换 |
| Wave 11-A · 运镜与子弹时间 | 🧪 本地整合（待验收） | 子弹时间靠近规则优化 + 打击→守备平滑运镜过渡 |
| Wave 11-B · 14 动物多关节骨骼 | 🧪 本地整合（待验收） | 全 14 动物多关节骨骼 + 临界阻尼 + 尾耳弹簧 |
| Wave 11-C/D/E · 14 动物技能收官 | 🧪 本地整合（待验收） | 全 14/14 动物技能到位；蜘蛛常驻反触击被动；按阶段只显示当前单技能 HUD |
| Wave 11-F · 街霸 6 风格 28 关挑战 | 🧪 本地整合（待验收） | 街霸 6 连招挑战风 14 动物 28 关技能教学 |
| Wave 12-A · 实机反馈 6 项手感精修 | 🧪 本地整合（待验收） | 逐席 C/L3/鼠标切换经典/现代；普通教学 1–2 课复用实战 3D 好球带 + 左摇杆瞄准 + 黄金引棒窗；投/打/扑垒/接/传分层音效 + 红绿灯 3-2-1 节拍音；教学球 3.1× 远景缩放修复；四向接球 1.15m 核心圈稳接；JRPG 按 A/Space 翻页 |
| 手柄专项验收 | ⏳ 待做 | 键盘版实机验收稳定后再做 |
| 1.0 发布 | 🎯 2026-12-26 | Web + 桌面包 + 国内镜像统一发布 |

## 短期目标（接下来几天）{#short-term}

1. **凌晨推 Wave 12-B**：全游戏统一 `L` 技能 + 四垒统一 + 现代左摇杆 + 守备 2D 范围高亮 + 14 动物角色教学挂实战引擎。
2. **待 Kuro 审阅**：Item 141 14 动物技能方案确认后开工 T2；之后是明天白天的无拼接短片与 12.26 正式版打包。
3. **1.0 正式发布**：用预演过的打包管线出正式 Web 与 macOS 包，替换当前的 v2-m3 离线包。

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

每天随交付更新，最近更新：**2026-12-15**。
