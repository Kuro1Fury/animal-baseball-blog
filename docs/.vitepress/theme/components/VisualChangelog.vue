<script setup>
import { withBase } from 'vitepress'

const entries = [
  {
    date: '2026-12-21',
    badge: 'Wave 31 · 06c869e',
    tone: 'terra',
    title: 'Wave 31 · 06c869e：20 只动物满编 + 界面与模式全线焕新（176/176 全绿）',
    points: [
      '<b>6 只新动物正式入队（14 → 20 只满编）</b>：考拉（C 捕手 · 双段 −10% 慢悠悠气场 + 本垒抱树稳接）、章鱼（P 投手 · 八爪藏球幻影出手 + 投手丘拦截）、红熊猫（SS 游击 · 环尾翻转极速双杀）、河马（1B 一垒 · 重炮 + 大口稳接偏传）、变色龙（CF 中外野 · 弹舌瞬捞）、海獭（P 左投 · 仰泳快滑/慢漂双节奏）；全员 T2.5 贴纸 + ≤2,518 面雕塑 3D 模型 + 真实双侧 0 px 好球带遮挡；',
      '<b>界面与模式全线焕新（Wave 30-B）</b>：主菜单二级纸签收拢、暂停 3 Tab（含经典接球子弹时间开关）、设备页四步顶栏、猫头鹰教练女神异闻录风对话框、绝境 10 关开场白、练习模式自定义局面、街机 20 贴纸网格 + 左摇杆、神投复用真实投球、外野激光肩提前蓄力修复；',
      '<b>跨模型复审护航</b>：Wave 30-B（Gemini 4 Neon 二轮 PASS，拦出 3 个退回主菜单失焦软锁）、Wave 31-A（Gemini 4 Neon 二轮 PASS，拦出 2v2 偶数局接球技能劫持、变色龙切人卡死与章鱼 0.14s 隐藏期提前泄密），无冲突合流后 <b>176/176 全量回归 PASS（0 FAIL / 0 ERROR / 0 WARNING）</b>，独立 macOS 预览包 Wave31-20Animals-FullUI-Preview-06c869e 已就绪（真机 Metal 画面与实体手柄待 Kuro 实机验收）；',
      '<b>在途</b>：#17 零基础「棒球 101」正在收二轮复审修复，另有「守备思维实验室（Thinking Baseball 内置版）」已纳入 12.26 后首位新模式规划。'
    ],
    shots: [
      { src: '/images/review/preview-w31-6new-animals.jpg', full: '/images/review/w31_6new_animals_12portraits_contact_sheet.png', title: 'Wave 31 · 6 只新动物 12 张 T2.5 红蓝双队头像质检总览', desc: '3 行 × 2 列：考拉 C / 章鱼 P / 红熊猫 SS / 河马 1B / 变色龙 CF / 海獭 P；每只红队主场 + 蓝队客场双头像，12/12 全通过。', caption: '6 只新动物 T2.5 红蓝双队头像总览（12/12 通过）' },
      { src: '/images/review/preview-w30-fullscreen-01-main-menu.jpg', full: '/images/review/w30_fullscreen_01_main_menu_2level.png', title: 'Wave 30-B · 主菜单二级纸签收拢（已批准 16:9 界面预览）', desc: '主菜单 5 项二级收拢、不挡右侧 3D 沙盘、解绑 Y 键；同批暂停 3 Tab / 设备顶栏 / 教练对话框 / 街机与绝境 UI 全线实装。', caption: '主菜单二级纸签收拢 · 已批准 16:9 界面预览' }
    ],
    details: [
      '版本锚点：feat/w31-20animals-preview @ 06c869e0b84b0019541884c082fe4fd85f417938；归档标签 archive/w31-20animals-preview-20261221；私有远端 Kuro1Fury/animal-baseball-v2 四项 SHA 一致；公开 Web 站未动。',
      '合流：以 41ba18f 为共同基线，W30-B 7ae6ab8 / W31-A f058f69 无冲突 --no-ff 合并；Wave 19/22/29/30 四个旧预览目录 70 个文件 SHA-256 全一致。',
      '门禁：176/176 全量回归 PASS（0 FAIL / 0 ERROR / 0 WARNING）；W30-B 477 passed、W31-A 4,066 passed；1,499 必需码点 0 missing；macOS 导出 0 ERROR / 0 WARNING，App 213MB，zip 89,851,615 B（SHA-256 462b4e4f…64f9）。',
      '跨模型复审：Wave 30-B / Wave 31-A 均 Gemini 4 Neon 二轮 PASS；独立预览包 Wave31-20Animals-FullUI-Preview-06c869e 已就绪（ad-hoc 签名未公证，真机 Metal / 实体手柄待实机验收）；#17 棒球 101 未合入、在途二轮修复。'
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
        <span class="t25-chip t25-chip--terra">最新：2026-12-21 · Wave 31 06c869e 20 动物满编 + 176/176 全绿</span>
        <span class="t25-chip">真机 Metal 实拍</span>
        <span class="t25-chip">点图可放大</span>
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
          :eager="i === 0 && (e.date === '2026-12-21' || e.date === '2026-12-20')">
          <span>{{ s.caption }}</span>
        </TunicShot>
      </div>
      <ul class="t25-cl-points">
        <li v-for="(p, idx) in e.points" :key="idx" v-html="p"></li>
      </ul>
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
