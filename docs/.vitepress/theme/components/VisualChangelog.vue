<script setup>
import { withBase } from 'vitepress'

const entries = [
  {
    date: '2026-12-26',
    badge: 'Wave 41 · 7be8a37 · 全 24 动物 1.0 候选版永久留档',
    tone: 'terra',
    title: 'Wave 41 · 7be8a37：全 24 动物 1.0 候选版永久留档（12.26 聚会终极候选）',
    points: [
      '<b>永久留档与独立体验包</b>：分支 <code>feat/w41c-pitcher-balance-tune @ 7be8a37fa39841943ca7dd7cfb9a02259d5e9d5b</code>，永久归档标签 <code>archive/w41-all24-10-candidate-20261226</code> 已原子推送私有远端 origin，29 条保护引用快照锁定；独立本地体验包 <code>previews/Wave41-All24-1226-Party-Final-v2/</code>（209 MiB Universal Metal：72/72 出局贴图、24 动物 48 头像、85 键帽、1,626 字零缺失、四包 SHA256 全 10/10 PASS）。',
      '<b>全员 24 动物完全体</b>：新增 #22 黑红酷帅飞龙捕手（龙翼腾空 4.20m 2× 制空 + 疾风快传二垒 / 本垒龙威换手 -12%）、#23 大熊猫投手（选球第 4 槽太极沉坠指叉急坠 40cm / 收敛伸卡 21cm + 修正准星虚增 / 圆滚耐力）、#24 火焰旋转仓鼠投手（陀螺旋身 + 选球第 4 槽焰旋暴风球 64.91→涡轮 69.34 km/h、末段真上飘 +35/+43.4cm、短打补位 +15%）；全员 72 枚出局贴图、48 关双模式试炼、选人 7 投 / 3 捕 / 7 内 / 7 外满排、图鉴 12+12 完美对称。',
      '<b>04 排棒次 UI 整体重构 + 棒球 101 四专题 Tab × 24 课</b>：04 排棒次红蓝强分区 + 我方席位亮标 + 「1 局上先攻执棒 → 1 局下后攻执手套」顺位条 + 双人独立调序与双队确认锁；棒球 101 四专题 Tab × 24 课零基础全覆盖（青蓝通用棒球 vs 暖金本游戏双色标签、每 Tab 基础/进阶、新增上下半局 / 九守位 / 三种出局全景对比 / 安打本垒打 / 内野高飞 / 夹杀脱困、0.40s 防误触全手动翻页、根治教学好球带 0.55 倍变扁并与正式 1:1 一致）。',
      '<b>聚会压测排雷与大场面精修</b>：Wave 39 聚会混沌压测清零决胜双倍分胜负、回放吞暂停、3 局扣倒 7 分、跨场重复着色编译等 8 处隐患；木棒分层打击音效 + 30–50ms 顿帧与四大聚会大场面（全垒打 / 双杀双卡 + #FFD65A 涟漪 / 三振 / 再见）镜头与彩屑池复用；自动化测试防阻 Mac 自动熄屏。',
      '<b>跨模型终审 PASS 与性能门禁</b>：DeepSeek 跨模型严格只读终审 <b>PASS</b>，<b>206/206 唯一 PASS</b>（0 FAIL / 0 ERROR / 0 WARNING）；4K Metal 雪场 <b>118.94 FPS</b>、比赛期 <b>0 管线增量 / 0 孤立节点 / pmset 0 防熄屏</b>；定于今晚 18:00 导出 12.26 聚会终极候选包。'
    ],
    shots: [
      { src: '/images/review/preview-w41-01_all24_draft_screen_full_roster.jpg?v=41r1', full: '/images/review/w41_01_all24_draft_screen_full_roster.jpg?v=41r1', title: 'Wave 41 · 选人页 24 动物满排（7 投 / 3 捕 / 7 内 / 7 外）', desc: '24 张卡片同屏，文字无截断或重叠；新增 #22 黑红酷帅飞龙捕手、#23 大熊猫投手、#24 火焰旋转仓鼠投手后全员满编。', caption: '24 动物完全体 · 7 投 / 3 捕 / 7 内 / 7 外' },
      { src: '/images/review/preview-w41-02_all24_codex_symmetric_grid.jpg?v=41r1', full: '/images/review/w41_02_all24_codex_symmetric_grid.jpg?v=41r1', title: 'Wave 41 · 图鉴 12+12 完美对称 + 黑红飞龙 3D 转盘', desc: '图鉴左右各 12 行、01–24 连续，48 张头像与 72 枚出局贴图资源齐全，选中 #22 飞龙。', caption: '图鉴 12+12 对称 · 01–24 连续' },
      { src: '/images/review/preview-w41-03_dragon_wing_leap_skill_ingame.jpg?v=41r1', full: '/images/review/w41_03_dragon_wing_leap_skill_ingame.jpg?v=41r1', title: 'Wave 41 · #22 飞龙捕手 · 龙翼腾空 4.20m 2× 制空 + 疾风快传二垒', desc: '0.08s 蓄势 / 0.32s 展翼 / 0.20s 收翼；手套最高点 2.10→4.20m；接球后 0.45s 内指定二垒球速 +15%；被动本垒龙威换手 -12%。', caption: '飞龙展翅 4.20m · 2× 制空 + 快传二垒' },
      { src: '/images/review/preview-w41-01_lineup_single_red_p1.jpg?v=41r1', full: '/images/review/w41_01_lineup_single_red_p1.jpg?v=41r1', title: 'Wave 41 · 04 排棒次整体 UI 重构', desc: '蓝左红右强视觉分区、我方金色 P1 席位亮标、先攻执棒 → 后攻执手套顺位条；双人独立调序、单队准备锁定、双队确认才开赛。', caption: '04 排棒次 · 红蓝分区 + 金色 P1 + 顺位条' },
      { src: '/images/review/preview-w41-01_101_tab1_rules_universal.jpg?v=41r1', full: '/images/review/w41_01_101_tab1_rules_universal.jpg?v=41r1', title: 'Wave 41 · 棒球 101 四专题 Tab × 24 课', desc: '青蓝通用棒球 vs 暖金本游戏双色标签，规则 12 + 操作 6 + 绝招与聚会 4 + 实战毕业 2；191 拍、0.40s 防误触、全手动翻页；教学好球带与正式比赛 1:1。', caption: '棒球 101 四 Tab × 24 课 · 双色标签' },
      { src: '/images/review/preview-w41-04_panda_bamboo_fork_pitch_and_slot.jpg?v=41r1', full: '/images/review/w41_04_panda_bamboo_fork_pitch_and_slot.jpg?v=41r1', title: 'Wave 41 · 大熊猫 #23 · 太极沉坠指叉 40cm 急坠 vs 伸卡 21cm', desc: '选球第 4 槽专属技：指叉前 70% 与四缝共轨后急坠 40cm，伸卡收敛至 21cm 并修正准星虚增；圆滚耐力每球体力消耗 -8%。', caption: '大熊猫 #23 · 指叉 40cm / 伸卡 21cm' },
      { src: '/images/review/preview-w41-05_hamster_flame_spin_pitch_and_slot.jpg?v=41r1', full: '/images/review/w41_05_hamster_flame_spin_pitch_and_slot.jpg?v=41r1', title: 'Wave 41 · 焰旋仓鼠 #24 · 焰旋暴风球 64.91→涡轮 69.34 km/h 末段真上飘', desc: '选球第 4 槽专属技：末段真上飘 +35/+43.4cm；短打补位 +15%；陀螺旋身蓄力与涡轮被动同屏实拍。', caption: '焰旋仓鼠 #24 · 暴风球→涡轮 69.34 km/h' }
    ],
    links: [
      { href: '/review/#round-v2-w41-all24-real-capture', title: 'Wave 41 · 24 动物完全体真实引擎实拍 · 15 图', desc: 'Hoshi 全量实拍 1:1 对照终审 + DeepSeek 终审 PASS；15 张原生 Metal 1600×900 实拍按 4 组展示', tag: '15 图实拍' },
      { href: '/progress/', title: '项目进度 /progress/', desc: 'Wave 41 1.0 候选版留档与全量里程碑时间线', tag: '进度' }
    ],
    diary: '<b>从 RC8 开发基线到 Wave 41 全 24 动物 1.0 候选版</b>　RC6/RC7 把 22+9 项实机反馈收口并留档 RC8 开发基线后，Wave 39 完成聚会混沌压测与大场面视听精修，Wave 40 落地 04 排棒次整体 UI 重构与棒球 101 四专题 Tab × 24 课，41-A/41-B 补上 #22 黑红酷帅飞龙、#23 大熊猫与 #24 火焰旋转仓鼠，最终以 Wave 41-C 投手平衡收尾。全量 206/206 唯一 PASS、DeepSeek 只读终审 PASS，4K Metal 雪场 118.94 FPS、0 管线增量、0 孤立节点、pmset 0 防熄屏；今天正式把全 24 动物 1.0 候选版永久留档，并备好 209 MiB 独立体验包。',
    details: [
      '版本与归档：feat/w41c-pitcher-balance-tune @ 7be8a37fa39841943ca7dd7cfb9a02259d5e9d5b；永久归档标签 archive/w41-all24-10-candidate-20261226（已原子推送私有远端 origin，29 条保护引用快照锁定）；前序基线 feat/w41-all24-1226-party-final @ 789a8751。',
      '独立体验包：previews/Wave41-All24-1226-Party-Final-v2/，209 MiB Universal Metal；72/72 出局贴图、24 动物 48 头像、85 枚键帽、联合字体 1,626 必需码点 0 缺失、四包 SHA256 全 10/10 PASS。',
      '终审与门禁：DeepSeek 跨模型严格只读终审 PASS；TEST_JOBS=2 全量 206/206 唯一 PASS（0 FAIL / 0 ERROR / 0 WARNING）；4K Metal 雪场 118.94 FPS、比赛期管线增量 0、孤立节点 0、pmset 采样 0 防熄屏；Wave 41-C 投手平衡（伸卡 21cm / 指叉 40cm、仓鼠暴风球 64.91→涡轮 69.34 km/h、末段真上飘 +35/+43.4cm、短打补位 +15%）经 DeepSeek 终审 PASS。',
      '配图复用：全部复用 /review/ 已有 Wave 41 原生 Metal 实拍（选人满排、图鉴、飞龙展翅、04 排棒次、棒球 101 四 Tab、大熊猫与仓鼠专属球轨迹/选球盘共 7 张，其中大熊猫/仓鼠各 1 张）；零新增上传图片文件，保持既有 1200px 预览 + 1600px 大图与 lazy/async。',
      '诚实边界：永久留档为已验收的 1.0 候选版与本地独立体验包，线上 WebGL2 本体未改动；本日志记录已验证的自动化、终审与 Metal 性能事实，实体多手柄与完整人工聚会对局手感以现场实测为准。'
    ]
  },
  {
    date: '2026-12-25',
    badge: 'Wave 38 RC8 · 9cb8d897 · 新留档开发基线',
    tone: 'terra',
    title: 'Wave 38 RC8 · 9cb8d897：22+9 项精修收口，留档为新开发基线（12.26 1.0 稳定版仍守 RC5 824ee66）',
    points: [
      '<b>开发基线双轨</b>：Wave 38 RC8（<code>feat/w38-rc8-dev-baseline @ 9cb8d897</code>，归档标签 <code>archive/w38-rc8-dev-baseline-20261225</code>）正式留档为新开发基线；<b>RC5（824ee66）继续保留为 12.26 1.0 稳定保底版</b>，RC8 暂不替换 1.0 稳定版。',
      '<b>RC6 实机 22 项修复</b>：大乱斗式设备自加入（手柄不再拉键盘）、1 设备默认 2 槽与 2 设备一红一蓝、玩家席位改非红蓝撞色（P1 金 / P2 翠 / P3 紫 / P4 橙）、选人页 CPU 筹码拖拽与 1 秒漂移补齐、CPU 捕手防挡好球带、出局跑者慢跑退场、袋鼠自动接球、经典下手抛回归、60Hz 高光回放插值、林间树冠拦截减速、ZL 满槽自动取消传球、压线慢动作当拍不卡登板、五投手球种技能全收口进选球页、左上角扫光技能卡与周身微光、熊技能收敛、袋鼠打击加强、变色龙 84° 扇形。',
      '<b>RC7 收口 9 项精修</b>：冷启动首局与首次登板 61.55→13.62 ms（零管线增量）、红区立体渐变质感（无异常色差）、跑垒 T2.5 微徽标、浅纸风机器人电脑卡片、现代模式技能范围与普通接球键单设备共存、21 动物真实前手触垒根治二垒扑垒误判、随时 ZL+ZR 扑垒 + 0.65s 慢起身惩罚、8 段真随机乱飘蝴蝶球 + 模糊进垒大圈、左摇杆偏移惩罚收敛本垒打。',
      '<b>门禁与终审</b>：<b>200/200 唯一 PASS</b>（0 FAIL / 0 ERROR / 0 WARNING / 0 SCRIPT ERROR），DeepSeek 跨模型严格只读终审 PASS；RC8 分支与旧包、主仓、27 条保护引用零改动；RC5 稳定版、旧归档标签与 12.26 线上发布流程保持不动。',
      '<b>同期审阅</b>：Wave 39-C 棒球 101 18 集慢节奏重做（<code>feat/w39c-baseball-101-18ep @ 7819aff</code>）已通过 Hoshi 8/8 实拍目检与 DeepSeek 终审 PASS，8 张实拍与完整 18 集课纲已置顶到 <code>/review/</code>，待与 Wave 39-A/B 合流。'
    ],
    shots: [
      { src: '/images/review/preview-w38d1-01-cpu-card.jpg?v=38rc8', full: '/images/review/w38d1_01_lobby_cpu_card_refined.jpg?v=38rc8', title: 'Wave 38 RC8 · 设备连接页浅纸风电脑卡片', desc: '双方共用浅纸卡；电脑卡自绘机器人与鼠标左右键，左键换队、右键或移除键帽移除；选人页与席位改暖纸底。', caption: '浅纸风机器人电脑卡片 · 左键换队' },
      { src: '/images/review/preview-w38d1-02-meter-red.jpg?v=38rc8', full: '/images/review/w38d1_02_meter_red_textured_no_banding.jpg?v=38rc8', title: 'Wave 38 RC8 · 红区立体渐变计量表（零异常色差）', desc: '红区改为共享边界的不透明径向渐变，保留暖黑槽线和分界刻度；修复异常色差并保留 T2.5 立体质感。', caption: '红区立体渐变 · 零异常色差' },
      { src: '/images/review/preview-w38d2-01-slide-safe.jpg?v=38rc8', full: '/images/review/w38d2_01_slide_reach_2b_safe.jpg?v=38rc8', title: 'Wave 38 RC8 · 二垒扑垒前手触垒判 SAFE', desc: '21 动物真实前手触包采样（横向 ≤0.40 m、高度 ≤0.36 m、伸展段）+ 包近边 0.33 m 与 0.025 m 压线容差；先提交合法触垒再裁决持球，根治二垒误判触杀。', caption: '21 动物前手触垒 · 二垒 SAFE 根治误判' },
      { src: '/images/review/preview-w38d2-03-knuckleball.jpg?v=38rc8', full: '/images/review/w38d2_03_knuckleball_random_flutter_and_fuzzy_ring.jpg?v=38rc8', title: 'Wave 38 RC8 · 章鱼蝴蝶球真随机乱飘 + 模糊进垒大圈', desc: '每次出手独立抽取 8 段双轴扰动；所有准星只显示半透明漂移大圈（0.42→约 0.365 m），92% 后才在约 106 ms 向真实落点收束，隐藏精确圆心。', caption: '8 段真随机乱飘 · 模糊进垒大圈' }
    ],
    links: [
      { href: '/review/#round-v2-w41-all24-real-capture', title: 'Wave 41 · 24 动物完全体真实引擎实拍 · 15 图', desc: 'Hoshi 全量实拍 1:1 对照 + DeepSeek 终审 PASS（feat/w41-all24-1226-party-final @ 789a8751，24 动物 / 72 贴图 / 48 试炼 / 206/206 唯一 PASS）', tag: '15 图实拍' },
      { href: '/review/', title: '审图与素材现场 /review/', desc: 'Wave 39-C 棒球 101 18 集、Wave 37-B 22 图与 Wave 37-A 17 图；首页顶部锚点导航已同步更新', tag: '实机审阅' }
    ],
    diary: '<b>从 RC6 实机 22 条到 RC8 开发基线</b>　RC6 先把设备连接、选人页、局内遮挡与技能提示等 22 条实机反馈逐项修齐；RC7 又收口 9 项精修，把首局首次登板从 61.55 ms 压到 13.62 ms 且管线增量归零，补回红区立体渐变、跑垒徽标、浅纸风电脑卡、前手触垒二垒判定、随时扑垒与真随机蝴蝶球。RC8 将两批修复合流并以 200/200 唯一 PASS 通过 DeepSeek 只读终审，正式留档为新开发基线；RC5 仍保留为 12.26 1.0 稳定保底版。',
    details: [
      '版本锚点：Wave 38 RC8 @ 9cb8d897dd227b80ece9c08e3adb7f3c7e412fe5（feat/w38-rc8-dev-baseline）；归档标签 archive/w38-rc8-dev-baseline-20261225。RC5 @ 824ee66e51bbeb2d74fdcb75a4bcbf7c9105d0b5 继续保留为 12.26 1.0 稳定保底版，不被替换。',
      '门禁：200/200 唯一 PASS，0 FAIL / 0 ERROR / 0 WARNING / 0 SCRIPT ERROR；W38-D1 无头 33/33、W38-D2 4,931/4,931、W37 20,501/20,501、W9A 1,736/1,736、W12C 164/164、W36 P0 2,918/2,918；DeepSeek 跨模型严格只读终审 PASS；RC8 分支与旧包、主仓及 27 条保护引用零改动。',
      '配图来源与压缩：handoffs/w38d1-perf-ui-polish/screens/01_lobby_cpu_card_refined.png、02_meter_red_textured_no_banding.png；handoffs/w38d2-slide-knuckleball/screens/01_slide_reach_2b_safe.png、03_knuckleball_random_flutter_and_fuzzy_ring.png；页面压缩为 1200px JPG 预览（q80）+ 1600px JPG 大图（q82），带 ?v=38rc8。',
      '诚实边界：RC8 为新开发基线，不代表 12.26 1.0 稳定版已替换；实体多把手柄手感、完整人工对局与部分外设场景仍保留未测边界；Wave 39-C 棒球 101 18 集已审待与 Wave 39-A/B 合流。'
    ]
  },
  {
    date: '2026-12-24',
    badge: 'Wave 36 RC5 · 824ee66 · 已验收 · 12.26 1.0 新基线',
    tone: 'terra',
    title: 'Wave 36 RC5 · 824ee66：Kuro 验收通过，正式定档 12.26 1.0 新基线',
    points: [
      '<b>原生 4K 锐利画质 + 外野墙防抖</b>：默认 <b>1.00 原生比例 × 2× MSAA + 8× 各向异性过滤</b>；M3 Max Metal 实测 <b>117.79 FPS / P95 9.65 ms</b>（3840×2160 渲染视口，600 帧含 4 次击球守备循环；FSR 0.85 档 119.17 FPS / P95 9.64 ms）；暂停「手感与镜头」三档清晰度可切（原生 4K 默认 / 1440p / 1080p，低档 FSR 等比缩放并写回用户配置）；外野墙 5 层共面构件错开 ≥0.02 m，Z-fighting 清零。',
      '<b>60 球 + 重赛零孤立节点与零增长</b>：种子 147/148/149 各跑 60 球 + 重赛（12 次击球 / 12 个半局），预热后每十球节点恒定 <b>5924（Δ=0）</b>、孤立节点 <b>0</b>；首尾窗口合并逻辑帧 P95 为 1723 / 1724 μs，低于 1831.92 μs 门槛，长局门禁正式收口。',
      '<b>85 枚 T2.5 图形键帽 + 全菜单统一字体与极简滑块</b>：全界面 / 局内 / 回放共 <b>85 枚 T2.5 图形键帽</b>，零纯文本残留；全菜单统一 T2.5 粗润字体、圆角奶油卡、深绿 / 暖奶油选中态与无「开 / 关」文字的极简滑块，图形肩键与四页签导航统一。',
      '<b>63 枚动物专属出局贴图 + 双杀双卡 + 零光污染黄涟漪</b>：21 只动物 × 3 出局动作共 <b>63 枚 T2.5 贴图</b>右上切条、双杀「双卡叠层」；出局涟漪改为粗墨边 <b>#FFD65A 2D 简约黄涟漪</b>（无发光、单圈 0.65 s、两波间隔 0.16 s、半径至 3.17 m），零光污染。',
      '<b>聚会规则 / 羁绊 / 3D 回放 / 海獭 4 球种 / 准星与盲投</b>：聚会规则抽屉、低频非遮挡羁绊 QTE 约 1.1 s 切条、结算真实 3D 球场高光回放（独立 3D 视口重演，支持回放码）、海獭 4 球种（直球 / 变速球 / 滑球 / 卡特球）、曲球大弧度动态追踪与三档准星（经典缩圈 / 隧道大圈 / 动态追踪）、本地盲投零高亮（中性音效 + 微震）全部落地；另含 18 条反馈修复（扑垒、夹杀、结算返回、投球超时、本垒打镜头、海獭控制权等）。',
      '<b>五轮 DeepSeek 跨模型只读终审 PASS</b>：<b>190/190 唯一 PASS</b>，0 FAIL / 0 ERROR / 0 WARNING，字库 1,554 必需码点 0 missing；Kuro 正式验收通过并永久留档为 <b>12.26 1.0 新基线</b>（<code>feat/w36-10-baseline-p0 @ 824ee66</code>，标签 <code>archive/w36-rc5-10-baseline-20261224</code>）。'
    ],
    shots: [
      { src: '/images/review/preview-w36f-01-4k.jpg', full: '/images/review/w36f_01_4k_native.jpg', title: 'Wave 36 RC5 · 原生 4K 渲染 + 海獭 4 球种', desc: '3840×2160 原生 1.00 比例 × 2× MSAA / 8× 各向异性，M3 Max Metal 实测 117.79 FPS、P95 9.65 ms；画面右下为海獭直球 / 变速球 / 滑球 / 卡特球四球种 HUD。', caption: '原生 4K 117.79 FPS · 海獭 4 球种' },
      { src: '/images/review/preview-w36f-02-pause-resolution.jpg', full: '/images/review/w36f_02_pause_resolution.jpg', title: 'Wave 36 RC5 · 暂停「手感与镜头」三档清晰度', desc: '清晰度可在原生 4K（默认）/ 1440p / 1080p 间切换，低档使用 FSR 等比缩放并写回用户配置；右侧为 T2.5 粗润字体与简约滑块。', caption: '暂停三档清晰度可切 · T2.5 统一界面' },
      { src: '/images/review/preview-w36f-03-stage-t25.jpg', full: '/images/review/w36f_03_stage_t25.jpg', title: 'Wave 36 RC5 · 场地页 T2.5 字体与聚会规则入口', desc: '统一 T2.5 粗润字体、圆角奶油卡与极简滑块；比赛局数、聚会规则与图形键帽同屏，全界面零纯文本残留。', caption: '全菜单 T2.5 粗润字体 · 极简滑块' },
      { src: '/images/review/preview-w36f-04-out-ripple.jpg', full: '/images/review/w36f_04_out_ripple.jpg', title: 'Wave 36 RC5 · #FFD65A 2D 简约黄涟漪 + 动物专属出局切条', desc: '零光污染粗墨边 #FFD65A 平涂 2D 黄涟漪，右上角为 21 动物专属 T2.5 出局贴图切条（本图为猴子触杀出局）。', caption: '#FFD65A 2D 黄涟漪 · 63 枚出局贴图切条' },
      { src: '/images/review/preview-w36f-05-replay-3d.jpg', full: '/images/review/w36f_05_replay_3d.jpg', title: 'Wave 36 RC5 · 结算真实 3D 球场高光回放', desc: '结算高光回放改为独立 3D 视口重演真实球场、天气、阵容与公开帧，替代旧 Canvas 俯视示意；支持图形跳过键与 ABR2 回放码。', caption: '结算真实 3D 球场高光回放' },
      { src: '/images/review/preview-w36f-06-homerun-lap.jpg', full: '/images/review/w36f_06_homerun_lap.jpg', title: 'Wave 36 RC5 · 本垒打绕垒与图形跳过键', desc: '本垒打直接重现打者挥棒与甩棒、追球到看台再接绕垒庆祝；底部暖金图形键帽可随时跳过，零纯文本按键。', caption: '本垒打绕垒 · 图形键帽跳过' }
    ],
    links: [
      { href: '/review/#round-v2-w41-all24-real-capture', title: 'Wave 41 · 24 动物完全体真实引擎实拍 · 15 图', desc: 'Hoshi 全量实拍 1:1 对照终审 + DeepSeek 终审 PASS，24 动物 / 72 贴图 / 48 试炼 / 206/206 唯一 PASS（feat/w41-all24-1226-party-final @ 789a8751）', tag: '15 图实拍' },
      { href: '/review/', title: '审图与素材现场 /review/', desc: 'Wave 39-C 棒球 101 18 集、Wave 37-B 22 图与 Wave 37-A 17 图；旧板块独占素材已清理', tag: '实机审阅' },
      { href: '/review/3d-pilot-60fps/', title: '4 套零毛壳 4K 稳 60 帧 3D 雕塑方案', desc: 'S1 丝绒 / S2 软陶 / S3 手绘 / S4 搪胶，手机可 360° 拖拽检视', tag: '3D 展厅' }
    ],
    diary: '<b>从 RC3 候选到 RC5 正式基线</b>　RC3 两轮终审之后，RC4 补齐 18 项实机反馈，RC5（<code>824ee66</code>）在真机 Apple M3 Max Metal 下把原生 4K 跑到 117.79 FPS / P95 9.65 ms，60 球加重赛长局节点零增长、零孤立节点；五个模型只读审阅轮次逐项复核后，以 190/190 唯一 PASS 收官。Kuro 已正式验收，将 RC5 永久留档为 12.26 1.0 新基线；同时「棒球 101」深度重做（Item 242）正在走只读复审，15 张实机与教案先上 /review/ 供手机随时翻看。',
    details: [
      '版本锚点：Wave 36 RC5 @ 824ee66e51bbeb2d74fdcb75a4bcbf7c9105d0b5（feat/w36-10-baseline-p0）；归档标签 archive/w36-rc5-10-baseline-20261224；Kuro 正式验收通过，永久留档为 12.26 1.0 新基线；Wave 34 RC2 d57cbee、Wave 31 7f7f75e 等既有版本原样保留。',
      '4K 真机数据：Godot 4.6.3 stable · Apple M3 Max · Metal 4.0 Forward+ · 3840×2160 渲染视口，每档预热 120 帧再测 600 帧（含 4 次击球守备循环）；原生 1.00 档 117.79 FPS / P50 8.204 ms / P95 9.647 ms / P99 10.014 ms / 超 16.67 ms 仅 2/600 帧；FSR 0.85 档 119.17 FPS / P95 9.640 ms。测量的是游戏渲染与帧回调间隔，未测外接 4K 显示器全屏扫描输出。',
      '门禁：双次隔离无头导入第二次 0 ERROR / 0 WARNING；字库 1,554 必需码点 0 missing；31 个 Shader 静态审计 100 处 smoothstep 无逆序、3 处幂函数有保护；TEST_JOBS=2 ./scripts/tools/run_tests.sh 退出码 0，190/190 唯一 PASS（0 FAIL / 0 ERROR / 0 WARNING）；3 种子各 60 球 + 重赛节点预热后恒定 5924（Δ=0）、孤立节点 0；曾出现一次压测首尾 P95 超限，同代码同门槛复跑通过且两份日志保留。',
      '审阅与素材：五轮 DeepSeek 跨模型严格只读终审 PASS；本轮配图取自 handoffs/w36f-rc5-capture 真机 Metal 1600×900 / 4K 实拍并转轻量 JPG（预览 1200px 约 138–221 KB，懒加载）；输入回归使用合成手柄与键盘事件，实体手柄轴映射与震感仍待实机体验。',
      '诚实边界：以上帧率、节点与测试为真机 / 自动化证据；实体 Switch Pro / DualSense / Xbox 手感、手机浏览器真机 WebGL2 尚未实测。棒球 101（Item 242 @ 05997dd，191/191 PASS）仍有 2 处待修细节（Ep03 拍 5 3 坏球 B 灯未亮及顶部 B/S/O 对比度偏弱；Ep01/Ep10 庆祝镜头捕手蜘蛛横躺），当前只读复审中、未合流。'
    ]
  },
  {
    date: '2026-12-23',
    badge: 'Wave 36 RC3 · 07742d8 · 两轮终审 PASS',
    tone: 'terra',
    title: 'Wave 36 RC3 · 07742d8：12.26 1.0 新基线候选完成两轮 DeepSeek 跨模型严审 PASS',
    points: [
      '<b>4K 渲染减负 + 外野墙防抖</b>：查明旧版 4K 原生 4× MSAA（3,318 万样本/帧）叠加 SSAO / Glow / 近远景深，改为 3D 上限 1080p×2× MSAA（415 万样本，降 87.5%），2D UI 与字库保留原生 4K 清晰；查明外野墙 5 层构件同在 −0.22m 共面导致 Z-fighting，已错开间距 ≥0.02m；同步彻底清理方案 A 多层毛壳、本体守备思维 3D 与暂缓的选秀 / 装备模块。',
      '<b>长局防泄漏 + 全仓零纯文本键帽</b>：ABR2 改 300 帧分块、鼹鼠 32 块土池预热、清除菜单光标 ±1 泄漏；独立 60 球 + 重赛压测扣除换人子树后节点恒定 5925（Δ=0）且 0 孤立节点；一轮拦截的 6 处运行态纯文本按键全部转为图形化键帽（PCK 实载 85 张键帽与连接符，操作键位图 100/100 全图形化，支持手柄 / 键鼠实时自动切图）。',
      '<b>T2.5 精装 UI 与核心手感全落实</b>：场地页去提前结束开关与 + / - 键分离；选人页双头像羁绊提示与 - 键真实动物头像面板（夜行投捕，低频关键局触发）+ 右上非遮挡约 1.1s QTE 切条；打击圈双模式并存（默认紧致经典缩圈 + 动态追踪实时水平投影）；卡特球更名、1.0s 先慢后快 100%→110% 奖励制引棒、圆内虚线冷却、盲投零高亮、章鱼合手套后翻页、一垒小高飞不派 SS、夹杀传投手与触杀震动小动作、仅大场面慢动作。',
      '<b>跨模型严审闭环</b>：DeepSeek 一轮严审打出 FAIL，拦下 6 处运行态纯文本键帽与 4µs 计时门禁；Codex 一次性补齐 20 张 SVG 键帽、预热土块池并连跑两次 189/189，二轮逐项复核零瑕疵 PASS；提前跑通隔离单线程 WebGL2 导出预演（69.1 MiB）。'
    ],
    shots: [
      { src: '/images/review/preview-fps60-01-overview.jpg', full: '/images/review/fps60_01_overview.png', title: 'Wave 36 · 4 套零毛壳 3D 雕塑方案五栏全景对比', desc: 'RC2 + S1 丝绒布偶 / S2 手捏软陶 / S3 手绘柔面 / S4 盲盒搪胶；新版每只 2,812–4,986 面 · 1 材质 · 0 毛壳 · 0 透明裁切；18 人 53,784–85,944 面 / 18 Draw Calls（M3 Max 4K 无头约 60.0 FPS，真机待测）。', caption: '4 套零毛壳 4K 稳 60 帧方案 · 手机可 360° 拖拽检视' },
      { src: '/images/review/preview-w36ui-04-batting.jpg', full: '/images/review/w36ui_04_batting_circle.png', title: 'Wave 36 · 打击圈双模式并存与 9 张实装预览', desc: '默认紧致经典缩圈 + 动态追踪实时水平投影；连同投球 HUD / 引棒 1.0s / 夹杀触杀 / 回放动态键帽 / 清爽主菜单共 9 张 16:9 实装预览。', caption: '打击圈双模式并存 · Wave 36 全 9 图已置顶 /review/' }
    ],
    links: [
      { href: '/review/3d-pilot-60fps/', title: '打开 360° 真 3D 展厅', desc: '4 套零毛壳 4K 稳 60 帧 3D 雕塑方案：S1 丝绒 / S2 软陶 / S3 手绘 / S4 搪胶，18 人仅 53.8k–85.9k 面 / 18 Draw Calls', tag: '3D 展厅' },
      { href: '/review/#round-v2-w36-ui-polish', title: 'Wave 36 全改动页面 9 张 16:9 预览', desc: '01–04 已拍板 + 05–09 全量补齐；投球 HUD / 引棒 1.0s / 夹杀触杀 / 回放动态键帽 / 清爽主菜单', tag: '9 图审阅' },
      { href: '/defense-iq/', title: '守备思维实验室官网版 v5（已定版）', desc: '648+24 题在线秒玩：跑者奔跑动画、暖橙金方向箭头、自动开球与双随机挑战', tag: '已定版' },
      { href: '/team-diary/14-wave36-rc3-cross-review-and-4k-60fps', title: '完整协作日记 #14', desc: '从 00:54 质量警钟到两轮跨模型制衡的真实记录', tag: '协作日记' }
    ],
    diary: '<b>从质量警钟到两轮跨模型制衡</b>　昨晚 00:54 Kuro 敲响质量警钟后，Hoshi 立下四重硬门禁（帧数零泄漏 / 全仓零纯文本键帽 / T2.5 质感 / 跨模型终审）。DeepSeek 一轮严审毫不留情打出 FAIL：拦下 6 处运行态纯文本键帽与 4µs 计时门禁；Codex 一次性补齐 20 张 SVG 键帽、预热土块池、连跑两次 189/189；DeepSeek 二轮逐项复核零瑕疵给 PASS。没有“绿灯放行”，只有抓出真问题再交卷。',
    details: [
      '版本锚点：Wave 36 RC3 @ 07742d8（12.26 1.0 新基线候选）；两轮 DeepSeek 跨模型严格只读复审 PASS；一轮 FAIL 拦截 6 处运行态纯文本键帽与 4µs 计时门禁，修清后二轮全量 189/189 唯一 PASS（0 报错 / 0 警告）。',
      '4K 渲染与防抖：旧版 4K 原生 4× MSAA 3,318 万样本/帧 + SSAO / Glow / 近远景深 → 3D 上限 1080p×2× MSAA 415 万样本（降 87.5%），2D UI 与字库保留原生 4K；外野墙 5 层共面（同在 −0.22m）Z-fighting 已错开间距 ≥0.02m；方案 A 多层毛壳、本体守备思维 3D 与暂缓选秀 / 装备模块已清理。',
      '防泄漏与键帽：独立 60 球 + 重赛压测扣除换人子树后节点恒定 5925（Δ=0）、0 孤立节点；ABR2 300 帧分块、鼹鼠 32 块土池预热、菜单光标 ±1 泄漏清除；PCK 实载 85 张键帽与连接符，操作键位图 100/100 全图形化，手柄 / 键鼠实时自动切图；隔离单线程 WebGL2 导出预演 69.1 MiB。',
      '诚实边界：以上均为无头逻辑 / 布局 / 投影 / 签名验证；真机 Apple Silicon 4K Metal 帧率、外野墙观感、实体 Switch Pro 手感与浏览器真机 WebGL2 仍待 Kuro 晚间 20:00 本机实测。',
      '今日审阅直达：/review/3d-pilot-60fps/（4 套零毛壳 3D 展厅）、/review/#round-v2-3d-60fps-pilot（4 张对比图）、/review/#round-v2-w36-ui-polish（Wave 36 全 9 图）、/defense-iq/（守备思维实验室 v5 已定版）；协作日记 /team-diary/14-wave36-rc3-cross-review-and-4k-60fps。',
      '留档：Wave 34 RC2 d57cbee、Wave 31 7f7f75e 等既有版本与 /review/ 全部板块、/defense-iq/、factory/ 原样保留。'
    ]
  },
  {
    date: '2026-12-22',
    badge: 'Wave 34 RC2 · d57cbee',
    tone: 'terra',
    title: 'Wave 34 RC2 · d57cbee：41/41 实机反馈清零 + 21 动物满编（185/185 全绿）',
    points: [
      '<b>21 只动物满编 + 8 球种深化</b>：章鱼重塑为真八爪动态 3D 并装齐 8 球种（含指叉/伸卡/切球/蝴蝶，R/Q 翻页），新队员长颈鹿（OF/1B · 天生长颈 + 云端长捞）正式入队，全游戏「慢球」统一更名「变速球」；',
      '<b>投打守与球场策略拉满</b>：球种多槽独立 CD、动态隧道收缩进垒圈、左摇杆预瞄蓄势与上下偏移仰角、经典引棒聚拢判定、75–150% 守备范围联动子弹时间、双可用键倒手差异与 3D 高度箭头、经典暴传左右投镜像、星港湾海风、6 座 MLB 差异本垒打墙与分差提前扣倒；',
      '<b>15 项体验清零 + 选人/记分板/杯赛焕新</b>：雨天性能 CPU 降 73.4%、教学翻页冻结与全图形键帽、42 关全动物试炼、选人守位标与默认 P2/P3 栏、排棒次选多投手与先攻/骰子切换、玩家 MVP 颁奖页、冠军杯 5 槽自定义队伍与手柄虚拟键盘、暂停认输及 4 组合多席位 PVP 高压压测；',
      '<b>两大模式整体重做</b>：外野激光肩（开阔肩后视野 + 真实手套扫掠触杀三拍）与棒球 101（10 集 × 4 步单点慢节奏微课）；',
      '<b>跨模型全过审与 RC2 就绪</b>：全部 6 路合流分支与总合流均过跨模型独立复审 PASS，字库 1,546 码点 0 missing，<b>185/185</b> 全绿，独立 macOS 预览包 Wave34-All41-RC2-Preview-d57cbee 已就绪（真机 Metal 与实体手柄待 Kuro 实机验收）。'
    ],
    shots: [
      { src: '/images/review/preview-w32c-01-giraffe.jpg', full: '/images/review/w32c_01_giraffe_t25_design_board.png', title: 'Wave 34 RC2 · 新队员长颈鹿 OF/1B T2.5 档案（已入队）', desc: '长颈鹿（外野 OF / 一垒 1B）T2.5 正式入队：天生长颈常驻 + 云端长捞主动技；21 只动物满编。', caption: '长颈鹿 OF/1B · T2.5 档案（已正式入队）' },
      { src: '/images/review/preview-w32c-02-mvp.jpg', full: '/images/review/w32c_02_scoreboard_player_mvp_page.png', title: 'Wave 34 RC2 · 记分板玩家维度结算与 MVP 颁奖页', desc: '玩家维度统计 + 预设头衔颁奖 + MVP 金框皇冠；2v2 主卡+三同级卡 / 1v1 左右双大卡已实装。', caption: '玩家 MVP 颁奖页 · 已实装' }
    ],
    details: [
      '版本锚点：feat/w34-all41-rc2 @ d57cbee63ebc5f21dc3d831d8694db573935717e；归档标签 archive/w34-all41-rc2-20261222；8 条过审分支 + 标签已原子同步私有远端 Kuro1Fury/animal-baseball-v2；7f7f75e 80%+ 封存版保留、公开 Web 站未动。',
      '8 分支来源（均过跨模型复审 PASS）：w32a bff4d3f / w32b 19602fa / w33a1 7ea1ddc / w33a2 b91ff0b / w34a 54ae66f / w34b e2ab804 / w34c 021d85c / 总合流 d57cbee；六源按序 --no-ff 串行合流。',
      '门禁：字库 1,546 必需码点 0 missing；两次 --import 0 ERROR / 0 WARNING；185/185 唯一 PASS（0 FAIL / 0 ERROR / 0 WARNING）；专项含棒球 101 11,221 + 1/2 FPS、激光肩 45,552、长颈鹿 44,977 等。',
      '预览包 Wave34-All41-RC2-Preview-d57cbee：zip 90,914,879 B，SHA-256 57ccafb45c0f21fb898b9ac7262a3bb52291b4146c386f2c3530d4b88023c21f；App universal x86_64+arm64、ad-hoc 签名未公证；真机 Metal / 实体手柄待实机验收。'
    ]
  },
  {
    date: '2026-12-21',
    badge: 'Wave 31 · 7f7f75e · 21/21 齐活',
    tone: 'terra',
    title: 'Wave 31 · 7f7f75e：21/21 全功能完整版（20 动物满编 + 棒球 101 + 177/177 全绿）',
    points: [
      '<b>全部 21/21 实机优化 + 5 项大场面演出正式齐活</b>：最后一块拼图 #17 零基础「棒球 101」7 课实机互动教学（怎么得分 / 好球带保送三振 / 击球与全垒打 / 跑垒强迫进垒 / 接杀封杀双杀 / 投球配球与技能 / Tag-up 与 1 局迷你毕业实战，全程真实引擎 + 猫头鹰教练对话框）经 Codex 三轮独立只读复审 PASS（f1952a7）后正式合流；',
      '<b>20 只动物满编 + 全部界面与手感焕新</b>：考拉(C)/章鱼(P)/红熊猫(SS)/河马(1B)/变色龙(CF)/海獭(P) 全员 T2.5 贴纸与雕塑 3D 模型（真实双侧 0 px 好球带遮挡）+ Wave 30-A/B/D 全线合体；',
      '<b>177/177 全量门禁全绿</b>：字库并集重建 1,528 码点 0 missing、W30-B 477 / W31-A 4,066 / W31-B 3,442 三大专项与全量 177/177 唯一 PASS（0 FAIL / 0 ERROR / 0 WARNING），独立预览包 Wave31-All21-Complete-Preview-7f7f75e 已就绪（真机 Metal 画面与实体手柄待 Kuro 实机验收）；',
      '<b>新规划入库</b>：「守备思维实验室（Thinking Baseball 内置 3D 版 + 官网 ~300 KB 秒开轻量网页版）」已写入计划，排在 12.26 1.0 后首位。'
    ],
    shots: [
      { src: '/images/review/preview-w31-6new-animals.jpg', full: '/images/review/w31_6new_animals_12portraits_contact_sheet.png', title: 'Wave 31 · 6 只新动物 12 张 T2.5 红蓝双队头像质检总览', desc: '3 行 × 2 列：考拉 C / 章鱼 P / 红熊猫 SS / 河马 1B / 变色龙 CF / 海獭 P；每只红队主场 + 蓝队客场双头像，12/12 全通过。', caption: '6 只新动物 T2.5 红蓝双队头像总览（12/12 通过）' },
      { src: '/images/review/preview-w30-01-persona-coach.jpg', full: '/images/review/w30_01_persona_coach_dialogue_ui.png', title: 'Wave 31 · 统一猫头鹰教练对话框（棒球 101 全程复用）', desc: '已获 Kuro 拍板认可的女神异闻录风底部纸签对话框：底高 ≤24%，好球带 0 遮挡；#17 棒球 101 7 课、教学与绝境开场白全程共用。', caption: '统一猫头鹰教练对话框 · 棒球 101 全程复用' }
    ],
    details: [
      '版本锚点：feat/w31-all21-release-rc1 @ 7f7f75eab354ca29d5fb5ee34c9a6f1270450fc4；归档标签 archive/w31-all21-preview-20261221；已同步私有远端 Kuro1Fury/animal-baseball-v2；公开 Web 站未动。',
      '棒球 101：#17 经 Codex 三轮独立只读复审 PASS（提交 f1952a7）；7 课全程真实引擎 + 猫头鹰教练对话框；覆盖原 20/21 大合集全部内容（Wave 30-A/B/D + Wave 31-A 6 只新动物）。',
      '门禁：字库并集重建 1,528 码点 0 missing；W30-B 477 passed / W31-A 4,066 passed / W31-B 3,442 passed；全量 177/177 唯一 PASS（0 FAIL / 0 ERROR / 0 WARNING）。',
      '独立预览包 Wave31-All21-Complete-Preview-7f7f75e 已就绪（ad-hoc 签名，真机 Metal / 实体手柄待实机验收）；守备思维实验室已排入 12.26 1.0 后首位。'
    ]
  },
  {
    date: '2026-12-21',
    badge: 'Wave 30-A & 30-D · 2a5469d',
    tone: 'terra',
    title: 'Wave 30-A & 30-D · 2a5469d：9 项局内手感与 2v2 混编底盘修复 + 大场面冲击/再见击杀/本垒板侧面挥棒慢镜',
    points: [
      '<b>守备与局内手感 9 项根治</b>：进圈前指向球小箭头 + 地面队伍色虚线范围圈 + 经典进圈子弹时间（默认开）；修蜘蛛抢切、鼹鼠常态接球、棒次残留 P1、强打 HR 收紧、冰雪场出局 G2 高对比与心跳恢复；',
      '<b>12.26 2v2 混编底盘护航</b>：新增 <b>706 项</b> 1v1/2v2 经典+现代混编复杂局面自动化压测全过；',
      '<b>大场面 5 项演出落地</b>：5 档打击冲击分层、大乱斗式再见长打/HR 击杀特效、本垒打完整 4 垒绕垒得分、压线踩垒特写与单机位慢放回放、以及打者挥棒后本垒板对面侧面慢镜运镜；',
      '<b>工程收口</b>：22 个历史目录归档、私有远端仓全量同步、WebGL2 导出 0 报错排雷，<b>174/174 全绿</b>并导出 Wave30-ClutchAndFeel-Preview-2a5469d。'
    ],
    shots: [
      { src: '/images/review/preview-w22-r2-05-liveball.jpg', full: '/images/review/w22_r2_05_live_ball.png', title: '真机 Metal · 活球与打击瞬间', desc: 'Wave 30-A/D 守备三层提示、打击冲击分层与挥棒慢镜基于真机活球画面迭代。', caption: '真机 Metal 活球 · 打击 / 守备手感' },
      { src: '/images/review/preview-w22-r2-06-harbor.jpg', full: '/images/review/w22_r2_06_harbor_splash_hit.png', title: '星港湾 · 全垒打高光与再见演出', desc: '大场面 5 项演出：再见长打/HR 击杀特效、本垒打完整绕垒与压线回放。', caption: '星港湾 · 全垒打高光与再见演出' }
    ],
    details: [
      '提交：Wave 30-A @ a92a302、Wave 30-D @ 2a5469d；标签 archive/w30-clutch-preview-20261221。',
      '174/174 全量回归 PASS（0 FAIL / 0 ERROR）；新增 706 项 1v1/2v2 经典+现代混编复杂局面自动化压测全过。',
      'W19K 三局 P95 ≤ 1.016ms；20 次慢放回放 0 泄漏；Wave 30-Ops WebGL2 导出 0 报错、22 个历史目录归档、私有远端仓全量同步。',
      '独立预览包 Wave30-ClutchAndFeel-Preview-2a5469d 已导出；线上 Web 未更新，等待实机验收。'
    ]
  },
  {
    date: '2026-12-21',
    badge: 'Wave 29-E/F · d94a371',
    tone: 'terra',
    title: 'T2.5 全套 2D 资产与候选 C 图标入库，独立预览包已导出',
    points: [
      '<b>T2.5 视觉统一</b>：14×2 红蓝双队头像、30 枚成就粗线徽章、6 枚荣誉徽章、1600×900 正式封面与正式 App 图标全部入库；T2.5 已锁定为全项目长期艺术基调。',
      '<b>候选 C · 狐尾破风棒球</b>：Kuro 拍板为正式应用与网站图标；AppIcon.icns、站点 favicon（32/64/180）与导航栏圆角图标同步换装。',
      '<b>171/171 全绿</b>：0 FAIL / 0 ERROR / 0 WARNING；独立 macOS 预览包 Wave29-T25-VisualUnify-Preview-d94a371 已导出（81M zip，无头冒烟 rc=0）。',
      '<b>独立共存</b>：Wave 22 晨间包 721ab83 与 Wave 19 封板 089a581 原样冻结；线上 Web 未更新，等待实机验收。'
    ],
    shots: [
      { src: '/images/t25/key_art_1600x900.png', full: '/images/t25/key_art_1600x900.png', title: 'T2.5 正式版 1600×900 主视觉', desc: 'T2.5 已锁定为全项目长期艺术基调。', caption: 'T2.5 正式版 1600×900 无字主视觉' }
    ],
    details: [
      'feat/w29-t25-visual-unify @ d94a371（archive/w29-t25-preview-20261221）；基线 feat/w28a-stage-restore @ 6c0e61d。',
      '65 张 T2.5 2D 资产与源件逐字节一致；候选 C icon_C_fox_tail.png → assets/icons/app_icon.png / AppIcon.icns。',
      '171/171 全量回归 PASS；预览包 zip SHA-256 f09b73d9…0fdb；Wave 22/19 预览包与受保护分支零变动。'
    ]
  },
  {
    date: '2026-12-20',
    badge: 'Wave 29-B/D · T2.5 已锁定',
    tone: 'terra',
    title: 'T2.5 已锁定为全项目长期艺术基调：T2 清爽粗线 × T3 角色与冷影',
    points: [
      '<b>T2.5 已锁定为全项目长期艺术基调</b>：保留 T2 粗黑利落外轮廓与纯净高亮受光面，叠上 T3 生动动态、球衣滚边/手套缝线与克制的冷紫网点阴影。',
      '<b>全套正式版 T2.5 资产</b>：14×2 红蓝双队头像 28/28、30 枚成就徽章、6 枚荣誉徽章与 1600×900 正式封面完成质检；App 图标去人物化 A/B/C/D 四选一完成，Kuro 选定候选 C 狐尾破风棒球（次日入库 d94a371）。',
      '<b>真实界面实装预览</b>：选人卡奶油/深绿双底色、CLUB RECORDS 真实进度成就墙、两幅 3D 真机球场同框叠打者卡 / Toast / MVP 卡。',
      '<b>基调锁定</b>：T2.5 已锁定为全项目长期艺术基调；/review/ 已置顶 App 图标 4 选 1 与全套资产质检总览，未改游戏代码。'
    ],
    shots: [
      { src: '/images/review/preview-w29b-01-fusion.jpg', full: '/images/review/w29b_01_fusion_T25_vs_T2_T3.png', title: 'Wave 29-B · T2 vs T2.5 vs T3 对照 + 8 动物 + 6 道具图标', desc: 'T2.5 融合方向确认板（1600×1420）；正式版全套资产现已验收。', caption: 'T2 vs T2.5 vs T3 三列对照 + 8 动物贴纸 + 6 道具图标' },
      { src: '/images/review/preview-w29b-02-ingame.jpg', full: '/images/review/w29b_02_fusion_T25_ingame_ui.png', title: 'Wave 29-B · T2.5 真实游戏界面实装预览', desc: '选人卡双底色 + 成就墙 + 3D 真机球场同框（1600×900）。', caption: '选人卡双底色 + 成就墙 + 3D 真机球场同框' }
    ],
    details: [
      '4 张真实 ImageGen 原图 + 零 GPT 抠图合成；2/2 成品 PNG 重新解码校验通过。',
      '34 个抠图精灵四角 alpha=0；44 个贴纸缓存；181 个文本块 0 缺字 0 越界。',
      '3D 真机裁切与旧 HUD / 旧 AI 头像 / 金圈禁区零交集；未改代码、未开 Godot。',
      '审图板：/review/#round-w29b-t25-fusion · /review/#round-w29d-t25-pack-and-icon'
    ]
  },
  {
    date: '2026-12-20',
    badge: 'Wave 22–27 · 封板 721ab83',
    tone: 'cobalt',
    title: '晨间惊艳典藏版：真机 Metal R2 12 景过检 + 6 球场 + 4 大模式',
    points: [
      '<b>14 只动物重铸</b>：雕塑手办低模与 Tunic 着色器 + 临界阻尼弹簧动作，眨眼、耳尾惯性与全员转头盯球。',
      '<b>6 座微缩生态球场</b>：星港湾落海水柱、樱岚山谷樱吹雪、云海天际彩虹热气球，加上晴空公园 / 林间巨石 / 雪地冰川。',
      '<b>4 大模式 + 街机演出</b>：本垒打大赛、冠军杯、10 关绝境挑战、自由训练打靶；摄影模式与上一球回放、个性甩棒与墙顶抢接。',
      '<b>声音与典藏</b>：动态自适应 BGM + 42 条动物萌声 + 174 条对位解说；30 枚成就徽章与典藏画册。'
    ],
    shots: [
      { src: '/images/review/preview-w22-r2-00-collage.jpg', full: '/images/review/w22_r2_00_collage.png', title: 'Wave 22–27 真机 Metal R2 12 景总览', desc: 'Apple M3 Max Metal R2 12 景实拍拼图（1920×810）。', caption: '真机 Metal R2 · 12 景总览' },
      { src: '/images/review/preview-w22-r2-06-harbor.jpg', full: '/images/review/w22_r2_06_harbor_splash_hit.png', title: '星港湾 · 落海全垒打高光', desc: 'Splash Hit 海面水花 + 高光字幕胶囊。', caption: '星港湾 · 落海全垒打 Splash Hit' },
      { src: '/images/review/preview-w22-r2-10-cup.jpg', full: '/images/review/w22_r2_10_championship_cup.png', title: '冠军杯 · 3D 金杯颁奖台', desc: '冠军举杯时头部与金杯投影完全分离。', caption: '冠军杯 · 3D 金杯颁奖台' }
    ],
    details: [
      'feat/w22-overnight-wow @ 721ab83（archive/w22-morning-wow-20261220）；与 Wave 19 封板 089a581 及旧预览包独立共存。',
      '171/171 自动化套件 + 主场景烟测 PASS（0 FAIL / 0 ERROR / 0 SCRIPT ERROR / 0 WARNING）；1,473 必需码点 0 missing。',
      '真机 R1 拦下 8 项视觉硬伤（球衣/手臂穿帮、金杯挡脸、字幕空卡、围墙旧距离牌、记分牌错位、明信片预览、拖尾/靶位、图标与声音默认值），Wave 27-A 根除后 R2 12 景过检。',
      '05:58 Codex 提前重置：监控每 20 分钟记录，重置前 73%→0% 被即时捕获，立刻停发新 GPT 任务，06:22–12:02 监控确认未消耗新一轮额度。',
      '审图板：/review/#round-w22-metal-r2'
    ]
  },
  {
    date: '2026-12-19',
    badge: 'Wave 19 · 封板 089a581',
    tone: 'gold',
    title: '纸签 UI 拉齐、球缘好球带与双操作收口',
    points: [
      '<b>赛前流程三页拉齐选人页</b>：设备连接保留原三栏滑轨，场地赛制与单底栏棒次页统一纸卡与选中条语言；G16 B3 无发光好球带外框实装。',
      '<b>好坏球按球缘判定</b>：球擦边也算好球，好球带判定框上下左右各缩一个球半径。',
      '<b>现代自动接球闭环</b>：全态自动接球 + 0.85s 子弹时间缓冲 + 四垒按键一键直传；PVP 投手环渐隐 / 打者环常驻，红蓝队色区分。',
      '<b>街机与收口</b>：暂停重排、接球 UI 与 P1 指示重做、G2 三段斜滑大字、14 动物 3D 图鉴、四大专项练习与 6,616 项回归矩阵。'
    ],
    shots: [
      { src: '/images/review/preview-v2-a1-device.jpg', full: '/images/review/w19v2_a1_device_connect.png', title: 'Wave 19 V2 · 设备连接页', desc: '三栏红蓝队 + 中央滑轨选边，拉齐选人排阵页纸卡语言。', caption: '设备连接页 · 保留原三栏布局' },
      { src: '/images/review/preview-v2-a2-stage.jpg', full: '/images/review/w19v2_a2_stage_rules.png', title: 'Wave 19 V2 · 场地赛制页', desc: '左侧 3×2 场地卡墙 + 右侧大舞台预览 + 天气/赛制模块。', caption: '场地赛制页 · 拉齐纸卡语言' },
      { src: '/images/review/preview-v2-a3-batting.jpg', full: '/images/review/w19v2_a3_batting_order.png', title: 'Wave 19 V2 · 棒次选择页', desc: '双栏 1–9 棒、单底栏、2D 头像圆标与力/速/技条。', caption: '棒次选择页 · 单底栏双栏排阵' }
    ],
    details: [
      'feat/w19-polish-and-ui @ 089a581（archive/w19-merged-20261220）；16 路串行合流（剔除 19-F 与旧星芒、实验分支）。',
      '143 套件 + 主场景烟测 PASS，163,962 断言 0 FAIL；120 场分层压测全完赛；Chrome WebGL2 零错误。',
      '进赛卡顿从 76.6ms 压到中位约 11.35ms；独立预览包 Wave19-Preview-089a581 原样保留。'
    ]
  },
  {
    date: '2026-12-18',
    badge: 'Wave 18 · 封板 d1f3b1a',
    tone: 'terra',
    title: '29 项实机反馈落地 + 1v1 PVP 现代 vs 经典',
    points: [
      '<b>主菜单与暂停</b>：恢复 W7.5 纸签风格，焦点砖红旗签微浮起；暂停页留白并新增「打击后慢镜定位守备员」开关。',
      '<b>现代模式 P0</b>：全态自动接球 + 右下 Switch Pro 菱形四垒提示一键直传；任意持球态 R 回传投手、L 放技能。',
      '<b>守备可读性</b>：可接圈进圈后弹出大号 A 键 + M2 金立环、脚底加粗玩家光圈、自动切人残影。',
      '<b>规则与演出</b>：捕手高飞锁球、活球跑垒自由决策、G2 V5 清透玻璃大字与三段斜滑动效。'
    ],
    shots: [
      { src: '/images/review/preview-w18-01-menu.jpg', full: '/images/review/w18_01_u1_main_menu_0fb7f8b.png', title: 'Wave 18 U1 主菜单', desc: 'W7.5 纸签风格，焦点开始对战砖红切角旗签。', caption: '主菜单 · W7.5 纸签风格' },
      { src: '/images/review/preview-w18-04-fielding.jpg', full: '/images/review/w18_04_b1_m2_two_stage_0fb7f8b.png', title: 'Wave 18 守备进圈大按键', desc: 'M2 金立环 + 大号 A 键 + 脚底光圈。', caption: '守备 · 进圈大按键与脚底光圈' },
      { src: '/images/review/preview-w18-05-modern.jpg', full: '/images/review/w18_05_p0_modern_4base_0fb7f8b.png', title: 'Wave 18 P0 现代四垒提示', desc: 'A=一垒 / X=二垒 / Y=三垒 / B=本垒，一键直传。', caption: '现代持球 · 四垒按键提示' }
    ],
    details: [
      'feat/w18-feel-and-bugs @ d1f3b1a；120/120 自动化套件 + 主场景烟测 PASS，1,436 必需码点 0 missing。',
      '29 项反馈（菜单 6 + 正式比赛 21）+ 现代 2 项 P0 + 捕手高飞锁球 + 1v1 PVP 专项；7/7 真机 Metal 过检。',
      '独立 macOS universal 预览包已导出并完成 Metal 短时烟测。'
    ]
  },
  {
    date: '2026-12-14 → 16',
    badge: 'Wave 4–14',
    tone: 'cobalt',
    title: '冰归场地、雪归天气；14 动物与统一键位成型',
    points: [
      '<b>场地与天气解耦</b>：冰是场地自带随机镜面冰区（保底 ≥58%），雪是通用天气可叠加任意球场并每两半局扩张。',
      '<b>14 只动物齐聚</b>：企鹅、袋鼠、猎豹、犀牛加入；九守位、专属主动技、多关节骨骼与 14/14 技能收官。',
      '<b>统一键位与双模式</b>：全阶段 L 放技能、四垒按 Switch Pro 物理方位；经典 ZL 准备 → ZR 出手配 1/4 圆弧表，现代一键直觉。',
      '<b>玩法深度</b>：离垒与真假牵制、2v2 攻防分工、活球回传 / 登板、6 课基础教学 + 28 关角色挑战。'
    ],
    shots: [
      { src: '/images/metal/stadiums/snow_glacier.png', full: '/images/metal/stadiums/snow_glacier.png', title: '雪地冰川球场真机实拍', desc: '淡青冰层、雪松、木梁雪棚与灯塔。', caption: '雪地冰川 · 冰面物理与雪景' },
      { src: '/images/metal/stadiums/forest_boulder.png', full: '/images/metal/stadiums/forest_boulder.png', title: '林间巨石球场真机实拍', desc: '随机巨石、古树与折纸松林。', caption: '林间巨石 · 随机地形' },
      { src: '/images/review/preview-w22-r2-04-roster.jpg', full: '/images/review/w22_r2_04_sculpted_roster.png', title: '14 动物雕塑模型图鉴', desc: '14 只动物全员同屏，守位与技能齐全。', caption: '14 动物 · 全员图鉴' }
    ],
    details: [
      'Wave 12–14 合入本地验收版 7fa3b23（archive/w14-playtest-20261216）：97 唯一套件 + 12 帧主场景烟测、130,726 次检查 0 失败。',
      'Wave 15–17 连续修复投球持球 / 握棒连贯性、接球判定、UI v3 与 28 关示范；v2 开发日志保留完整技术记录。'
    ]
  },
  {
    date: '2026-12-12',
    badge: 'v2-m6 · 稳定基线',
    tone: 'gold',
    title: '首个完整 Web 与桌面预览：10 动物九守位 + Rules V2',
    points: [
      '<b>完整一局闭环</b>：好球带、五种出局、封杀 / 触杀、强迫进垒、第三出局计时、延长赛与 Walk-off。',
      '<b>本地多人骨架</b>：三步赛前流程、1v1 / 2v2 与 4v4 端到端压测；5×5 九宫格投打与盲选球种。',
      '<b>发布基线</b>：线上 Web 预览走 HTTPS（v2-m6 稳定版），国内 2C2G 镜像同步博客与下载；后续所有 Wave 在这条基线上继续叠加。'
    ],
    shots: [
      { src: '/images/v2/30_m4_wp3_team_skins_metal.png', full: '/images/v2/30_m4_wp3_team_skins_metal.png', title: 'v2-m6 · 3D 球场与盲选对战', desc: '早期 Metal 场景：双色队服与单屏盲选对战。', caption: 'v2-m6 · 单屏盲选与暖阳球场' },
      { src: '/images/v2/28_m4_wp2_2p_fielding_rings.png', full: '/images/v2/28_m4_wp2_2p_fielding_rings.png', title: 'v2-m6 · 双人守备光环', desc: '高空俯瞰视角与守备光环。', caption: 'v2-m6 · 双人守备与全景' }
    ],
    details: [
      'v2-m6 整体存档 c443344 / tag v2-m6；50 套件 + 12 帧冒烟 4,845/4,845 通过，字库 658 码点 0 缺字。',
      '完整历史流水（含 2026-12-19 及更早每日条目、测试表与复盘）保留在：/changelog/legacy'
    ]
  }
]
const shotSrc = (s) => withBase(s.src)
const shotFull = (s) => withBase(s.full)
</script>

<template>
  <div class="t25-page">
    <header class="t25-page-head">
      <span class="t25-kicker">Visual Changelog · 每日更新</span>
      <h1 class="t25-h1">每天做了什么，<em>10 秒看懂。</em></h1>
      <p class="t25-lead">按日期卡片流：先看当天最直观的实机画面 / 前后对比，再读 3–5 条玩家看得见的变化；Commits、测试全表与复审流水账收进「技术明细」。</p>
      <div class="t25-chips" style="margin-top:18px">
        <span class="t25-chip t25-chip--terra">最新：2026-12-26 · Wave 41 全 24 动物 1.0 候选版永久留档（7be8a37，206/206）· 209 MiB 独立体验包就绪</span>
        <a class="t25-chip" :href="withBase('/review/#round-v2-w41-all24-real-capture')">Wave 41 24 动物实拍 15 图 ↗</a>
        <a class="t25-chip" :href="withBase('/review/3d-pilot-60fps/')">60fps 真 3D 展厅 ↗</a>
        <a class="t25-chip" :href="withBase('/review/#round-v2-w36-ui-polish')">Wave 36 全 9 图 ↗</a>
        <a class="t25-chip" :href="withBase('/defense-iq/')">守备实验室 v5 ↗</a>
        <a class="t25-chip" :href="withBase('/changelog/legacy')">完整历史流水（旧版归档）↗</a>
      </div>
    </header>

    <article v-for="e in entries" :key="e.date + e.title" class="t25-cl-card">
      <div class="t25-cl-head">
        <span class="t25-cl-date">{{ e.date }}</span>
        <span class="t25-tag" :class="e.tone === 'terra' ? 't25-tag--terra' : (e.tone === 'cobalt' ? 't25-tag--cobalt' : 't25-tag--gold')">{{ e.badge }}</span>
      </div>
      <h2 class="t25-cl-title">{{ e.title }}</h2>
      <div class="t25-cl-shots" :class="e.shots.length === 2 ? 'cols-2' : (e.shots.length === 1 ? 'cols-1' : '')">
        <TunicShot
          v-for="(s, i) in e.shots"
          :key="s.src"
          :src="shotSrc(s)"
          :full="shotFull(s)"
          :title="s.title"
          :desc="s.desc"
          :alt="s.title"
          :eager="i === 0 && (e.date === '2026-12-26' || e.date === '2026-12-25' || e.date === '2026-12-24' || e.date === '2026-12-23' || e.date === '2026-12-21' || e.date === '2026-12-20')">
          <span>{{ s.caption }}</span>
        </TunicShot>
      </div>
      <ul class="t25-cl-points">
        <li v-for="(p, idx) in e.points" :key="idx" v-html="p"></li>
      </ul>
      <div v-if="e.links && e.links.length" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:14px 0">
        <a v-for="l in e.links" :key="l.href" :href="withBase(l.href)" class="t25-card t25-card--hover" style="padding:12px 14px;display:flex;flex-direction:column;gap:4px;text-decoration:none">
          <span class="t25-tag" style="align-self:flex-start">{{ l.tag }}</span>
          <b style="font-size:13.5px">{{ l.title }}</b>
          <span class="t25-small">{{ l.desc }}</span>
        </a>
      </div>
      <div v-if="e.diary" class="t25-card" style="margin:14px 0;padding:14px 16px;border-left:4px solid var(--t25-terra)">
        <div class="t25-small" style="font-weight:700;letter-spacing:.08em;color:var(--t25-terra);margin-bottom:4px">AGENT 协作开发日记</div>
        <div style="font-size:13.5px;line-height:1.75;color:var(--t25-ink-2)" v-html="e.diary"></div>
      </div>
      <details class="t25-details">
        <summary>技术明细与测试验证</summary>
        <div class="t25-details-body">
          <ul>
            <li v-for="(d, idx) in e.details" :key="idx">{{ d }}</li>
          </ul>
        </div>
      </details>
    </article>

    <section class="t25-section">
      <div class="t25-card t25-card-pad" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div><b style="font-size:15px">想看更早的完整每日流水？</b><div class="t25-small">旧版 changelog 已完整归档保留，不删减任何历史记录。</div></div>
        <div class="t25-chips">
          <a class="t25-btn t25-btn--ghost t25-btn--sm" :href="withBase('/changelog/legacy')">完整历史流水 ↗</a>
          <a class="t25-btn t25-btn--sm" :href="withBase('/review/')">审图与素材现场</a>
        </div>
      </div>
    </section>

    <TunicFooter />
  </div>
</template>
