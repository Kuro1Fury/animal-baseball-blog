# 媒体库

这里按版本集中放实机截图与短片：截图都是 **1600×900 的 Metal 真机渲染**，短片是 **1280×720 / 30fps** 的引擎录帧合成，方便在手机上快速看清每个大功能长什么样。

::: tip 说明
- 截图与短片只用于展示当前开发版，画面不代表最终美术；
- 短片由引擎以固定帧率录制后压缩，不是实时操作录像（真人操作手感仍需实机试玩）；
- 线上可玩版本见 [在线试玩](https://kuro1fury.github.io/animal-baseball-v2-preview/)。
:::

## Wave 17 候选 · 真机 Metal 实机图与短片（`68ccc92`，2026-12-18）

> 素材口径：图 1 已于 2026-12-18 更新为 **Wave 17-C2 `70a2356`** 选人排阵页 1:1 真机 Metal 截图（按 `ui-preview-v3/01` 重做顶栏 60px、主板 1124×536 / 守备 412×536、10 卡 98×202、红蓝物理 Tag 筹码条 46px、非对称席位卡 590/168×120 与底栏 56px；演示红 P1 键盘 + P3 空席、蓝 P2 Switch Pro + P4 空席，两队各 3/9 并正在拿 2B 显示虚线占位）；图 2 仍为 **Wave 17-C `ba6b625`** 投球菱形对称真机图；图 3 已更新为 **Wave 17-D M2 终版 `517a162`** 现代磨砂玻璃金守备立环（66px 基准正圆内圈 + 单峰水滴引力 + 1px 暖白内高光 + 深森绿柔影，无黑边、零暗线射线；图示斜向右上 X+A 同步峰值 X 71.1° + A 32.9°、6.0° 断口，2× 放大逐端点与短片抽帧确认无射线残留）。图 4 教学画面与 8.2 秒短片仍录自 `feat/w17-match-rescue @ 68ccc92`（Wave 17-A/B）；所有画面均由独立 `/tmp` 副本以真实 Godot `forward_plus / metal` 渲染录制（采完已清理副本，未改游戏仓与旧试玩树）。**脚本驱动的引擎演示**：固定球路、合成输入与演示局面均由脚本构造，不是完整手柄实操录像；画面为候选版真实渲染，**未实机签收、未合 main、线上 Web 仍 `v2-m6`**。

<MediaVideo src="/media/w17-match-hud.mp4" poster="/images/v2/116_w17_match_pitch_v3.png" caption="Wave 17 真机 Metal 短片（约 8.2 秒，单次连续录帧无剪辑）：红蓝记分板投打 HUD 与分角球种键 → 投球飞行 → 投后判定卡（挥空 · 出棒偏晚）→ 活球守备贴身接球键、接球圈与 P1 席位/技能信息" />

*Wave 17 短片（68ccc92 录制）：不是实时手柄录像，是引擎脚本驱动的连续 Metal 录帧（1280×720 / 30fps / H.264）；17-C / 17-C2 / 17-D 仅更新对应静图与演示素材，未改动该短片流程。*

![Wave 17-C2 · 选人排阵页 1:1（70a2356）](/images/v2/115_w17_roster_v3.png)

*图 1 · Wave 17-C2（`70a2356`）选人排阵页 1:1：严格对照 `ui-preview-v3/01` 重做比例与 UI——顶栏 60px 单行、左主板 1124×536 / 右守备与牛棚 412×536、下排 10 卡 98×202、红蓝物理 Tag 筹码条 46px、非对称席位卡 590/168×120、底栏 56px WASD 图标；演示红 P1 键盘 + P3 空席 AI、蓝 P2 Switch Pro + P4 空席 AI，两队各 3/9（P/C/1B）并正在拿 2B 显示虚线占位与白色手套光标。*

![Wave 17-C · 正式比赛投打 HUD](/images/v2/116_w17_match_pitch_v3.png)

*图 2 · Wave 17-C（`ba6b625`）正式比赛投打：4 球种猫头鹰；无左上角重复区，红蓝队记分板；右下投球菱形四键严格正交对称，`静谧曲球` 四字与四键等距留白不再挤压；右上角色卡下方小 ESC 已对齐右边并带框，不再孤立游离。*

![Wave 17-D M2 终版 · 守备接球立环斜向 X+A 峰值（517a162）](/images/v2/117_w17_fielding_v3.png)

*图 3 · Wave 17-D M2 终版（`517a162`）守备接球立环斜向右上 X+A 同步峰值（脚本驱动真实球位，近景守备构图）：现代磨砂玻璃金 CanvasItem SDF 着色器 + 固定 1px 屏幕 AA；66px 基准正圆内圈 + 单峰水滴引力（峰值高度 +17px）+ 1px 暖白内高光 + 深森绿柔影；无黑边、零暗线射线；实测主 X 71.05° + 次 A 32.95°（合计 104.00°）、断口 6.00°，4 个端点外侧 2× 放大核验与 8.8 秒短片抽帧均无射线残留。*

![Wave 17 · 通用教学 AI 示范](/images/v2/118_w17_tutorial_v3.png)

*图 4 · 通用教学 AI 示范：左下目标打勾清单、底部半透明避挡对白、实体键帽图标（W/A/S/D、J、K/L 等）；28 关角色技能则先讲解再 0.5× 慢放拉近示范。*

## Wave 11 · 全 14 动物技能、多关节骨骼与街霸 6 动物教学关（2026-12-15）

<MediaVideo src="/media/w11-batting.mp4" poster="/images/v2/105_w11_rig_batting.png" caption="Wave 11-B · 打击姿态骨骼演示（60fps，5 秒）" />

*60fps 骨骼演示：打击姿态。*

<MediaVideo src="/media/w11-motion.mp4" poster="/images/v2/106_w11_rig_windup.png" caption="Wave 11-B · 蓄力 / 扑接 / 冲刺 / 滑垒 动作演示（60fps，6 秒）" />

*60fps 骨骼演示：蓄力、飞扑接球、冲刺与滑垒。*

![街霸 6 风格 14 动物 28 关技能挑战 · 选关](/images/v2/101_w11_trial_select.png)

*Wave 11-F：街霸 6 连招挑战风的动物技能挑战选关界面。*

![动物挑战 · 实战投打](/images/v2/102_w11_trial_pitch.png)

*实战中的投打课题。*

![动物挑战 · 守备与地形](/images/v2/103_w11_trial_field.png)

*守备与地形课题。*

![动物挑战 · 通关结算](/images/v2/104_w11_trial_clear.png)

*通关结算弹窗。*

![多关节骨骼 · 打击](/images/v2/105_w11_rig_batting.png)

*打击姿态。*

![多关节骨骼 · 蓄力](/images/v2/106_w11_rig_windup.png)

*投球蓄力。*

![多关节骨骼 · 飞扑](/images/v2/107_w11_rig_dive.png)

*飞扑接球。*

![多关节骨骼 · 冲刺](/images/v2/108_w11_rig_sprint.png)

*冲刺。*

![多关节骨骼 · 滑垒](/images/v2/109_w11_rig_slide.png)

*滑垒。*

## Wave 12 · 一镜到底实机与真引擎角色教学（2026-12-16）

> 素材口径：本组短片与截图录制自 Wave 12 停泊版 `8760f2b`（12-16 白天），用于展示 Wave 12 T1–T4 功能；不是 `7fa3b23` 也不是 12-17 留档候选 `05c7306`（`archive/w16-playtest-20261217`）的新画面。Wave 13–16 的离垒/分工/动作精修/教学/UI 精修仍保留文字与数据记录；**Wave 17 候选已有新录真机图 4 张与短片 1 段（见本页顶部，版本 `68ccc92`）**，旧组素材继续保留原版本标注。
>
> 分组索引：① 键位与投打 → 封面帧 + 短片开头（A 合手套 → 盲选球种 → 1/4 圆弧表 ZR 出手）；② 2D 守备双环与子弹时间 → 图 4 + 短片后段；③ SF6 风格真引擎角色教学 → 图 1、图 2；④ 单球居中结算缎带 → 图 5；⑤ 14 动物动作精修（Wave 13-C）与离垒 / 2v2 / 活球登板（Wave 13-A/B、14-A）→ 暂无媒体，待补录。

<MediaVideo src="/media/w12-continuous.mp4" poster="/images/v2/114_w12_poster.png" caption="Wave 12 一镜到底实机（约 12 秒，无剪辑）：A 合手套 → 盲选球种 → ZL 圆弧表 ZR 出手 → 击中 → 平滑转守备 → 2D 扁平双环高亮 → 子弹时间接球 → 选垒传球圆弧表 → 一垒安打居中缎带" />

![SF6 风格 14 动物 28 关角色教学选人页](/images/v2/110_w12_trial_select.png)

*SF6 风格 14 动物 28 关角色教学选人页：双页签 + 经典/现代切换 + 四池选人。*

![真实引擎角色教学实操：猫头鹰静谧曲球](/images/v2/111_w12_trial_engine.png)

*角色教学挂真实比赛引擎：真实 3D 好球带 + 1/4 圆弧表 + 球种列表，本垒板无残留犀牛。*

![守备 2D 扁平双环高亮 + 老鹰高空俯冲](/images/v2/112_w12_field_range_skill.png)

*2D 扁平双环守备范围：球进入范围即外圈金 / 内圈青高亮；老鹰高空俯冲技能激活。*

![单球居中结算缎带：一垒安打](/images/v2/113_w12_ribbon.png)

*单球居中结算缎带「一垒安打！」。*

## 14 动物差异化技能提案（2026-12-15 · 已通过）

> 纯设计提案稿，未动游戏代码；当晚讨论中已获通过，14 动物技能与夸张动画在 Wave 12-B T2 实装。

![14 动物差异化技能提案 · 投捕与内野 9 只](/images/v2/93_skills_overview_p1.png)

*投捕 + 内野 9 只：9 项重做 + 5 项精修，P0 走蜥闪步 / 鳄鱼甩尾自踩双杀 / 犀牛重甲穿防炮。*

![14 动物差异化技能提案 · 外野 5 只](/images/v2/94_skills_overview_p2.png)

*外野 5 只：猎豹起跑盗垒、袋鼠蹬墙抄截全垒打、鼹鼠穿石潜行、雪鼬弧线滑铲；附经典 × 场地天气战术矩阵与 3 个晚间平衡决策题。*

## Wave 10 · 经典模式与 GGST 教学关实机（2026-12-15）

<MediaVideo src="/media/w10-classic.mp4" poster="/images/v2/100_w10_poster.png" caption="Wave 10 经典模式实机片段（约 10 秒）：1/4 圆弧投球 → 子弹时间守备转传 → 待击区下一棒热身" />

![GGST / 街霸 6 风格单人 6 课列表](/images/v2/95_w10_lesson_list.png)

*Wave 10-B：斜分 6 课列表 + 打勾进度。*

![单课 3/3 CLEAR 结算](/images/v2/96_w10_lesson_clear.png)

*3/3 CLEAR 通关的三出口结算。*

![投手头顶 1/4 圆弧计量表](/images/v2/97_w10_arc_pitcher.png)

*Wave 10-C：投手头顶的 1/4 圆弧贴身时机计量表。*

![传球压暗高亮与 3D 抛物线虚线](/images/v2/98_w10_arc_throw.png)

*传球阶段：压暗高亮 + 真实 3D 抛物线虚线 + 传球圆弧表。*

![待击区下一棒热身挥棒](/images/v2/99_w10_on_deck.png)

*Item 112：待击区下一棒热身挥棒。*

## 1/4 圆弧贴身计量表（2026-12-15 · 已实装于 Wave 10-C）

> 当时的视觉先审图；随后已按此方向在 Wave 10-C 实装：投手 / 守备 1/4 圆弧贴身表 + 3D 抛物线传球虚线 + 压暗高亮。

![1/4 圆弧贴身计量表 · 投手视角](/images/v2/90_arc_meter_pitcher.png)

*投手视角：头顶左上方 9 点 → 12 点 90° 弧 + 自由落点。*

![1/4 圆弧贴身计量表 · 守备视角](/images/v2/91_arc_meter_fielder.png)

*守备视角：游击手头顶同款 1/4 圆弧 + 虚线指向一垒金色锁定环与纯净圆形 A。*

![1/4 圆弧贴身计量表 · 3× 质感剖析](/images/v2/92_arc_meter_craft.png)

*双场景对照 + 3× 珐琅金属斜角质感剖析 + 宽 / 窄绿区对比。*

## Wave 9-A + 9-B（2026-12-15 · 本地整合）

![Wave 9-B · Switch Pro 实机 HUD](/images/v2/87_w9_hud_switch.png)

*1600×900 Switch Pro 实机：纯净圆形 X/A 按钮 + 高质感左下 / 右下融合 HUD。*

![Wave 9-B · 键盘实机 HUD](/images/v2/88_w9_hud_keyboard.png)

*1280×720 键盘实机：低信息密度角落 HUD。*

![Wave 9-B · 半局结束缎带](/images/v2/89_w9_half_inning_ribbon.png)

*居中砖红金边折尾缎带「攻守交换 · 半局结束」。*

## Step 1-v2 视觉设计稿（2026-12-15 · 历史方案）

> 当时的 v2 极简终审稿；后续教学关方案演进为 GGST 6 课（Wave 10-B），并在 Wave 11-F 扩展成街霸 6 风格的 14 动物 28 关挑战。

![Step 1-v2 · 极简斜分 6 课列表](/images/v2/83_step1v2_lesson_list.png)

*极简斜分 6 课列表 + 纯净圆形 A/B 图标。*

![Step 1-v2 · 投球试炼](/images/v2/84_step1v2_trial_pitch.png)

*投球试炼：细长竖向悬浮红黄绿时机条 + 极简顶栏，零右侧大窗。*

![Step 1-v2 · 守备子弹时间](/images/v2/85_step1v2_fielding_qte.png)

*守备子弹时间：纯净圆形四垒 A/X/Y/B + 缩放锁定环 + 细长横向悬浮传球时机条。*

![Step 1-v2 · 通关结算与角落 HUD](/images/v2/86_step1v2_clear_hud.png)

*极简通关结算 + 缎带攻防交换横幅 + 低信息密度高质感角落 HUD。*

## Wave 8.5（2026-12-15 · 本地整合）

![1B / 3B 对称内野站位](/images/v2/81_w85_infield.png)

*1B / 3B 初始站位修正后的对称红土扇形。*

![半局结算大横幅](/images/v2/82_w85_side_retired.png)

*「三出局，攻守交换」居中大横幅。*

## Step 1 视觉设计稿 · 待拍板（2026-12-15）

> 视觉交互设计稿，未改游戏仓代码；待拍板后启动 Step 2 过渡动画层与 Step 3 实装。

![Step 1 · 单人 6 课列表](/images/v2/77_step1_lesson_list.png)

*GGST / 街霸 6 风格单人 6 课列表 + 打勾进度 + 按键流。*

![Step 1 · 投球试炼](/images/v2/78_step1_trial_pitch.png)

*投球试炼：红绿灯 + 3 次 Trial + 虚拟手柄输入历史 + 时机计量表 + 左摇杆自由瞄准。*

![Step 1 · 强袭球扑接 QTE](/images/v2/79_step1_fielding_qte.png)

*强袭球限时扑接 QTE + 四向接球 X/Y/A/B + 子弹时间锁定环 + 3 秒倒数弧 + ZL 传球计量表。*

![Step 1 · 单课结算与角落 HUD](/images/v2/80_step1_clear_hud.png)

*单课 3/3 CLEAR 结算 + 正式局高质感角落 HUD 与攻守交换横幅。*

## Wave 8（2026-12-15 · 本地整合）

![棒次界面防超屏](/images/v2/73_w8_lineup.png)

*棒次界面：按钮屏内留边、图标与文案垂直居中。*

![选人页按住 A 抓放筹码](/images/v2/74_w8_roster_grab.png)

*大乱斗式抓放筹码占位。*

![冰川场操控指示环浮于冰雪之上](/images/v2/75_w8_ice_ring.png)

*操控指示环抬升到雪冠之上。*

![局内 HUD 极简角落收纳](/images/v2/76_w8_hud.png)

*局内 HUD 极简角落收纳（Switch Pro 按键图标）。*

## Wave 7.5（2026-12-14 · 本地整合）

![标题页实体键帽提示](/images/v2/69_w75_title_keyboard.png)

*标题页：实体键帽提示。*

![场地选择页 Switch Pro 图标](/images/v2/70_w75_stage_switch.png)

*场地选择页：Switch Pro 图标。*

![四池选人页 Switch Pro 图标](/images/v2/71_w75_roster_switch.png)

*四池选人页：Switch Pro 图标。*

![教学关课题 4 实操试练](/images/v2/72_w75_tutorial_switch.png)

*教学关课题 4：正式守备机位 + 3D 悬浮手柄图标。*

## Wave 6.6 + Wave 7（2026-12-14 · 本地整合）

![浮层 UI 统一：键位图](/images/v2/63_w66_controls.png)

*Wave 6.6：局内浮层（键位图/换投/暂停/记分条/Box Score）统一 v2 主机风。*

![浮层 UI 统一：Box Score](/images/v2/64_w66_box_score.png)

*统一后的赛后 Box Score。*

![四池分组选人](/images/v2/65_w7_roster_4pools.png)

*Wave 7：四池分组选人界面。*

![四池选人 · 守备数值切换](/images/v2/66_w7_roster_stats.png)

*每个席位可一键切换守备数值与现代/经典模式。*

![教练棒教学关 · 投球示范](/images/v2/67_w7_tutorial_pitch.png)

*教练棒多人群像教学关：投球示范课题。*

![教练棒教学关 · 守备试炼](/images/v2/68_w7_tutorial_field.png)

*教学关的守备试炼。*

## Wave 6（2026-12-14 · 本地整合）

<MediaVideo src="/media/w6-anim-tour.mp4" poster="/images/v2/62_w6_homerun.png" caption="Wave 6 动作片段（8 秒）：投手四段投球 → Perfect 击球 → 本垒打庆祝" />

![本垒打瞬间（片段截帧）](/images/v2/62_w6_homerun.png)

*本垒打瞬间的庆祝画面（片段截帧）。*

## Wave 5（2026-12-14 · 本地整合）

![新主页：3D 球场与 14 只动物真实头像](/images/v2/59_w5_title.png)

*Wave 5-UI 新主页。*

![独立场地与天气页（翻新后）](/images/v2/60_w5_stage.png)

*场地与天气页同步翻新。*

![选人页：640px 透明 3D 头像](/images/v2/61_w5_roster.png)

*选人页：14 只动物 640px 透明 3D 头像。*

## Wave 4.5 + 4.6（2026-12-14 · 本地整合）

<MediaVideo src="/media/w45-w46-tour.mp4" poster="/images/v2/44_w45_stage_select.png" caption="场景巡览（16 秒）：独立场地与天气选择页 → 冰川纯冰球场 → 森林非对称巨石。" />

![独立场地与天气选择页](/images/v2/44_w45_stage_select.png)

*独立的场地与天气页：左侧三张球场大卡 + 随机卡，右侧地形图解与天气切换，底部 3/9 局与确认入口。流程变成「模式/设备 → 场地与天气 → 选人排阵 → 开打」。*

![冰川纯冰球场 · 晴天](/images/v2/45_w45_glacier_ice.png)

*冰归场地：冰川场地随机铺设镜面冰区（保底 ≥58%），滚阻极低、滑行惯性明显；雪是天气，可以叠加在任何场地上。*

![森林非对称巨石球场 · 晴天](/images/v2/46_w45_forest_boulder.png)

*森林场地改为非对称随机巨石布局，配灌木与草丛；球撞巨石会按法线反弹，AI 会切向绕行。*

### 身高动态好球带与老鹰空战

![矮个打者 · 蜘蛛的好球带](/images/v2/55_w45_zone_spider.png)

*蜘蛛这种矮个动物的好球带明显更小（0.72x），控球差的投手更容易投不进去。*

![高个打者 · 长臂猿的好球带](/images/v2/56_w45_zone_tall.png)

*同样的机位换成高个动物（1.18x 档），好球带整体更大——身高直接改变投打难度。*

![老鹰在高空悬停并追踪冲刺（局部放大）](/images/v2/57_w45_eagle_sprint.png)

*老鹰守备时明显高悬，地面有分离的影子；技能触发后会向球的实时拦截点 3D 冲刺（这张是原图局部放大）。*

![残局高光慢动作](/images/v2/58_w45_clutch_slowmo.png)

*疑似本垒打 / Walk-off / 2 出局危机时，挥棒瞬间触发 0.25x 局部慢动作与长焦本垒板特写。*

## Wave 4（2026-12-14 凌晨 · 外野扩容与 14 只动物）

![林间巨石球场 · 雨天](/images/v2/40_w4_forest_boulder_rain.png)

*雨天会压低移速与滚速，雨丝与地面反光同步。*

![雪地冰原球场 · 雪天](/images/v2/41_w4_snow_glacier_snow.png)

*雪天在冰川上是「冰雪交错」：雪片覆盖后摩擦变高，企鹅不受雨雪减速影响。*

![14 只动物 5×3 无滚动条选人屏](/images/v2/42_w4_roster_14.png)

*14 只动物一屏自适应，不出现滚动条。*

![四只新动物 3D 手办合照](/images/v2/43_w4_new_animals.png)

*企鹅（P）、袋鼠（CF）、猎豹（RF）、犀牛（1B）。*

## Wave 2.5 / 3.5（2026-12-13 · 已发布 v2-m6）

![Squad Strike 选人菜单：同队同步落点](/images/v2/34_w2_squad_draft_mid.png)

*同队两个人同时拿同一守位筹码，商量好谁拍归谁。*

![Squad Strike 选人菜单：互换后的终态](/images/v2/35_w2_squad_draft_swap.png)

*筹码可随时抓起互换或变色接管。*

![开屏主菜单背后的 3D 球场 AI 对 AI 实战演示](/images/v2/33_w2_title_live_demo.png)

*开屏不再是静态画面。*

## 补档：早期功能（2026-12-14 补齐）

这一组是把之前只存在于开发日志文字里的功能补上实机图，全部 1600×900 Metal 渲染。

![全中文 UI · 训练场](/images/v2/47_zh_ui_training.png)

*全中文 UI：HUD、提示与技能名全部中文，默认键盘操作。*

![暂停菜单与键位入口](/images/v2/48_zh_ui_pause.png)

*暂停菜单：比赛内随时 `Esc / P` 呼出，键位图、设置与退出都在这里。*

![Setup 局面设定面板](/images/v2/49_zh_ui_setup.png)

*训练场的 Setup 面板：切投手、切打者、改局数与局面。*

![局内一页键位图 · 键盘 / 小键盘 / 手柄](/images/v2/50_w3_controls.png)

*局内一页键位图：键盘、小键盘、手柄三栏对照，`H` 或暂停随时呼出。*

![局内键位图 · 手柄页](/images/v2/51_w3_controls_gamepad.png)

*手柄页签：菱形传球键位与各动作对照。*

![M5 打击特效：Perfect 强袭平飞](/images/v2/52_m5_hit_feel.png)

*M5 打击反馈：Perfect 击球的金色冲击环、星火粒子、球路拖尾与扬尘。*

![局内牛棚换投](/images/v2/53_ds_bullpen.png)

*牛棚换投：P1 先发退场、P2 长臂猿登板，投手丘模型与皮肤实时切换。*

![赛后技术统计与 MVP](/images/v2/54_ds_box_score.png)

*Box Score & MVP：中文技术统计、局分表与单场 MVP。*

## 更早的里程碑

![M4 + M4.5 完整预览：设备连接](/images/v2/32_m4_wp4_device_connect_metal.png)

*赛前第 0 步设备连接：三栏滑轨与三灯检测。*

![5×5 九宫格投打](/images/v2/31_m45_nine_zone_strikebox.png)

*内 3×3 好球区 + 外圈坏球区，25 格离散落点。*

![M4 WP-3 第 1 步选人与守位](/images/v2/30_m4_wp3_step1_roster_metal.png)

*9 守位 Tag 拖拽与红蓝对照。*

![外野 3D 记分板实时联动](/images/v2/24_scoreboard_normal.png)

*局数、比分、BSO 与垒包灯实时更新。*

![本垒后方打击机位](/images/v2/01_batting_stadium.png)

*本垒后方打击机位。*

![五种动物同场与专属动作](/images/v2/03_animals_lineup_skills.png)

*动物阵容与专属动作。*

---

素材按版本归档：每天更新会把当天新增的图与短片补进对应分组；更早的 v1（2D 原型）素材见 [v1 历史归档](/v1-archive/)。
