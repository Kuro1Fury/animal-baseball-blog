# Animal Baseball v2 官方玩家手册：10 只动物图鉴、5×5 九宫格投打与多人操作速查

> 10 只动物图鉴 · 5×5 九宫格投打 · 三步《大乱斗》×《街霸 6》赛前菜单 · 键盘 / 手柄全键位速查

**最新线上 Web 试玩（M4 + M4.5 完整预览版）**：[https://kuro1fury.github.io/animal-baseball-v2-preview/](https://kuro1fury.github.io/animal-baseball-v2-preview/)

::: tip 手机一点即开
- **直接开玩**：[kuro1fury.github.io/animal-baseball-v2-preview](https://kuro1fury.github.io/animal-baseball-v2-preview/)
- **本页固定地址**：`https://kuro1fury.github.io/animal-baseball-blog/guide/player-manual`
- **手机建议**：横屏 + 先点一下画面再按键；蓝牙手柄连上后，在第 0 步按 `L+R` 让游戏认领设备。
:::

::: info 数据口径（2026-12-11）
本手册的动物名字、默认守位、速度、力量、接球、控球、技能与键位，全部从游戏仓库 `feat/m4-full-preview` @ `9b3fe41` 的 `scripts/` 真实代码读取：`core/animal_catalog.gd`、`core/animal_profile.gd`、`core/animal_special.gd`、`core/duel.gd`、`core/swing_judge.gd`、`core/hit_generator.gd`、`core/tuning.gd`、`core/session_config.gd`、`game/ui_text.gd`、`game/smash_team_menu.gd`、`game/device_connect_widgets.gd`、`input/player_input.gd`、`input/player_input_router.gd`、`tools/configure_input_map.gd`。所有数值不是旧文档抄来的；若后续版本调参，以游戏内 HUD 与最新代码为准。
:::

## 0. 30 秒上手

**菜单路径**：主菜单 → `本地多人对战 (1v1 / 2v2)` → 第 0 步设备连接 → 第 1 步选人与守位 → 第 2 步棒次编排 → 开赛。

| 你想怎么玩 | 第 0 步怎么坐 | 你会得到 |
|---|---|---|
| 1 人打 AI | 键盘或手柄坐**客队蓝** | 你客队、AI 主队；默认你投猫头鹰，AI 投长臂猿 |
| 1 键盘 + 1 手柄 · 2P 合作 | 两台都坐**客队蓝** | 同队两人按 5:4 分防区，一人打击时另一人指挥跑垒 |
| 1 键盘 + 1 手柄 · 1v1 | 键盘客队蓝、手柄主队红 | 单屏 PvP，投球进入盲选 |
| 2v2 | 每队两台设备 | 每队两人按 5:4 分防区，投手丘按局轮换操控权 |

**最快 1P vs AI（只按键盘，6 下）**：

1. `Space`：连接键盘，设备卡弹入中间滑轨；
2. `D`：把键盘滑到右侧**客队蓝**；
3. `Space`：锁定就绪；
4. `Space`（或 `Enter`）：进入第 1 步；
5. `Enter`：进入第 2 步（第 1 步默认双方 9 守位已填好）；
6. `Enter`：开赛（第 2 步默认推荐棒次已排好）。

> 第 1 步的 `Space` 是抓起 / 放下守位 Tag；第 2 步的 `Space` 是抓起 / 放下棒次。**键盘要进下一步或开赛，请用 `Enter`**，手柄用 `Start`。界面横幅有时写「空格 / Start」，以这里的代码行为为准。

## 一、10 只动物完整图鉴

> 手机阅读提示：本章的动物数值表与技能表较宽，可左右滑动查看全部列。

### 1.1 默认九人阵容与默认打序

第 1 步一打开就是满编 9 人，新手可以完全不改直接开赛。默认阵容如下：

<div class="manual-wide wide-10">

| 守位 | P | C | 1B | 2B | 3B | SS | LF | CF | RF |
|---|---|---|---|---|---|---|---|---|---|
| **客队蓝（先攻）** | 猫头鹰 | 蜘蛛 | 鳄鱼 | 猴子 | 熊 | 走蜥 | 鼹鼠 | 老鹰 | 雪鼬 |
| **主队红（后攻）** | 长臂猿 | 蜘蛛 | 鳄鱼 | 猴子 | 熊 | 走蜥 | 鼹鼠 | 老鹰 | 雪鼬 |

</div>

两只投手共用投手丘的 `P` 槽：客队默认猫头鹰，主队默认长臂猿。**默认牛棚 `P2/P3` 是空的**；想把另一只投手带进名单，在第 1 步把它拖到牛棚槽。

默认打序由「推荐棒次」自动排出：**#1~#2 跑垒最快、#3~#8 力量降序、#9 投手**。

<div class="manual-wide wide-10">

| 棒次 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| 默认打者 | 走蜥 | 雪鼬 | 熊 | 鼹鼠 | 猴子 | 鳄鱼 | 老鹰 | 蜘蛛 | 投手（猫头鹰 / 长臂猿） |

</div>

### 1.2 十只动物核心数值总表

按守位排序。表格较宽，手机上可左右滑动查看。所有数值来自 `animal_catalog.gd` 的 `_make(...)` 调用，并已套用代码里的两处换算：

- **移动**：`move_speed`，代码有 `maxf(move_speed, 5.8)` 下限，所以熊、鳄鱼、蜘蛛、鼹鼠都显示 5.8；
- **跑垒**：`run_speed × 0.94`；
- **打击力量**：`batting_power`，乘在出球速度上，`1.00` 是猴子基准；
- **接球半径**：椭球的**水平半轴 × 垂直半轴**（米），不是直径；
- **控球**：`control ∈ [0,1]`，越高散布越小；只有站上 `P` 才直接决定投球；
- **守备偏好**：`profile_mult` 的地滚 / 平飞 / 高飞倍率，**越小越愿意追**，`>1` 表示尽量不追。

<div class="manual-wide wide-10">

| 守位 | 动物 | 流派 | 移动 m/s | 跑垒 m/s | 打击力量 × | 接球半径 h×v (m) | 传球 m/s | 控球 | 守备偏好 地/平/高 |
|---|---|---|---|---|---|---|---|---|---|
| P | 猫头鹰 `owl` | 精准控球 | 6.0 | 5.64 | 0.88 | 1.55 × 2.50 | 23.0 | **0.94** | 0.90 / 0.90 / 1.15 |
| P | 长臂猿 `gibbon` | 火球高散布 | 7.2 | 6.58 | 0.95 | 1.85 × 3.20 | 26.0 | **0.42** | 0.85 / 0.80 / 0.95 |
| C | 蜘蛛 `spider` | 近距织网 | 5.8 | 5.08 | 0.88 | 2.00 × 2.40 | 24.0 | 0.76 | 0.85 / 0.85 / 1.40 |
| 1B | 鳄鱼 `croc` | 地滚低球 | 5.8 | 5.45 | 0.95 | 2.10 × 1.30 | 20.0 | 0.62 | 0.75 / 1.20 / 2.50 |
| 2B | 猴子 `monkey` | 全能不能 | 7.0 | 6.20 | 1.00 | 1.65 × 2.50 | 22.0 | 0.78 | 0.85 / 0.75 / 1.20 |
| 3B | 熊 `bear` | 力量强肩 | 5.8 | 5.08 | **1.22** | 1.20 × 1.90 | **27.0** | 0.58 | 0.75 / 1.10 / 1.60 |
| SS | 走蜥 `lizard` | 极速游击 | **10.0** | **7.90** | 0.80 | 1.05 × 1.80 | 21.0 | 0.68 | 0.95 / 0.95 / 1.30 |
| LF | 鼹鼠 `mole` | 钻地低球 | 5.8 | 5.64 | 1.05 | 1.55 × 1.50 | 21.5 | 0.65 | **0.70** / 0.95 / 1.80 |
| CF | 老鹰 `eagle` | 高空俯冲 | 6.5 | 6.02 | 0.90 | 1.35 × **7.00** | 23.0 | 0.72 | 3.00 / 1.10 / **0.45** |
| RF | 雪鼬 `stoat` | 冰原滑跃 | **8.8** | 7.52 | 0.86 | 1.45 × 2.30 | 24.5 | 0.72 | 0.90 / 0.78 / 0.92 |

</div>

> 老鹰还有两条隐藏限制：`ground_hard_filter = true`，**地滚球选位时直接跳过老鹰**；`catch_z_min = 0.5`，**低于 0.5 m 的球接不到**。所以老鹰是高飞专家，不是滚地球答案。
>
> 鳄鱼和高飞球的关系也写进了偏好：高飞 `2.50`，基本不追。蜘蛛有 `chase_zone = 7.0`，只追**落点离本垒 7 m 以内**的球。

### 1.3 全部主动技能、冷却与打法

所有主动技能共用同一套计时：**持续 `0.65 s`、冷却 `2.2 s`**（`animal_special.gd` 的 `ACTIVE` / `COOLDOWN`）。按一下触发，冷却中再按无效。猴子没有主动技能，纯被动；熊的主动只用于打击蓄力，守备时没有可按键技能。

<div class="manual-wide">

| 动物 | 技能 | 触发 | 真实效果 | 持续 / 冷却 | 打法建议 |
|---|---|---|---|---|---|
| 熊 `bear` | 强力蓄力 / 激光直传 | 打击 `Shift/E/RB`；传球被动 | 蓄力后出球力量 **×1.35**；蓄力挥棒时机误差 **×1.25**（窗口缩到 80%）；传球速度 **×1.7**（27.0 m/s） | 0.65s / 2.2s，蓄力标记保留到挥棒 | 先按蓄力再等好球，别在坏球上浪费；三垒 27 m/s 直传一垒是全队最快 |
| 走蜥 `lizard` | 极速冲刺 | 守备 / 跑垒 `Shift/E/RB` | 守备与跑垒位移 **×2.8** | 0.65s / 2.2s | 游击覆盖范围最大；滚地球一按就横移；上垒后同一键 ×2.8 冲垒 |
| 猴子 `monkey` | 稳健全能（被动） | 无 | 挥棒时机误差 **×0.85**；选球宽限 **+0.045 s**；转传出手 **0.035 s**（普通 0.18 s） | 被动 | 新手首选：开发日志 200 球默认居中测试 0 挥空，二垒转传最快，容错最高 |
| 鳄鱼 `croc` | 横向扑挡 | 守备 `Shift/E/RB` | 低球（**球高 ≤ 0.85 m**）接球 **×2.3 水平 / ×1.0 垂直**；扑挡方向取左右 | 0.65s / 2.2s | 一垒低球机器；高球别找它，高飞偏好 2.50 |
| 老鹰 `eagle` | 高空俯冲 | 守备 `Shift/E/RB` | 高球（**≥ 1.5 m**）接球 **×1.7 水平 / ×1.45 垂直**；位移 **×2.2** | 0.65s / 2.2s | 外野高飞第一选择；地滚球不参与选位，低于 0.5 m 接不到 |
| 蜘蛛 `spider` | 织网拦截 | 守备 `Shift/E/RB` | **≤ 2.6 m** 的球接球 **×1.85 水平 / ×1.4 垂直**；接网后转传 **0.03 s**；打击时机误差 ×0.9 | 0.65s / 2.2s | 捕手 / 近距核心，只追本垒 7 m 内；网只罩中低球，高球用基础手套 |
| 鼹鼠 `mole` | 钻地突进 | 守备 `Shift/E/RB` | 潜行位移 **×2.6**；低球（**≤ 1.1 m**）接球 **×1.9 水平 / ×1.0 垂直** | 0.65s / 2.2s | 左外野滚地 / 低平球专家；钻地时 **> 1.1 m 的球完全接不到** |
| 猫头鹰 `owl` | 静谧曲球 / 展翼拦截 | 投球 `Shift/E/RB` 装填；守备 `Shift/E/RB` | 曲球中途横移 **1.15 m**（拐向瞄准点反侧）；守备接球 **×1.75 水平 / ×1.35 垂直** | 0.65s / 2.2s | **control 0.94**，最大散布仅 **0.047 m**，敢压边角；曲球用来骗时机 |
| 雪鼬 `stoat` | 冰原滑跃 | 守备 / 跑垒 `Shift/E/RB` | 位移 **×2.5**；接球 **×1.35 水平 / ×1.0 垂直** | 0.65s / 2.2s | 速度 8.8 / 跑垒 7.52，追右外边线；高球一般，别当老鹰用 |
| 长臂猿 `gibbon` | 长臂火球 / 猿臂长捞 | 投球 `Shift/E/RB` 装填；守备 `Shift/E/RB` | 火球进垒 **0.60 s**（普通 0.75 s）；守备接球 **×1.8 水平 / ×1.45 垂直** | 0.65s / 2.2s | **control 0.42**，最大散布 **0.318 m**，别每球压角；用 0.60 s 火球抢时间 |

</div>

> 跑垒技能只对**走蜥 / 雪鼬**生效：上垒后按 `Shift/E/RB`，跑垒速度分别 ×2.8 / ×2.5。其它动物的跑垒技能不触发。

### 1.4 两位投手：`control` 的真实差距

投手控球不是面板装饰，它直接决定 5×5 选点后的落点散布半径：

```text
R_max = 0.016 + 0.52 × (1 − control)     （米，duel.gd:max_scatter_radius）
```

<div class="manual-wide">

| 投手 | `control` | 最大散布 `R_max` | 平均散布（均匀圆盘 2/3 R_max） | 200 球实测参考 | 怎么打 |
|---|---|---|---|---|---|
| 猫头鹰 | **0.94** | **0.047 m** | 0.031 m | 好球率 **100%** | 敢压边角；曲球装填后往瞄准点反侧拐 1.15 m，专门破坏打者时机 |
| 长臂猿 | **0.42** | **0.318 m** | 0.212 m | 好球率 **63.5%**；**36.5% 坏球**；**13.5% 红中失投** | 别每球压角；好球带中心与边角混投，用 0.60 s 火球压缩打者反应时间 |

</div>

- 单元测试里，猫头鹰在 `(1,1)` 角球 **400 / 400 全部好球**，在 `(2,0)` 外圈 **400 / 400 全部坏球**；长臂猿同样瞄 `(1,1)` 会出现 **≥100 / 400 坏球**和 **≥45 / 400 红中**。这就是 0.94 与 0.42 的体感差距。
- 其它 8 只动物也能被拖到 `P` 槽客串投手，`control` 都落在 **0.42 ~ 0.94** 之间，但没有曲球 / 火球特技（`pitch_style` 只认猫头鹰和长臂猿）。
- **长臂猿的火球在代码里固定 0.60 s**：`Duel.flight(changeup, "gibbon")` 直接返回 0.60，不看快慢档。也就是说它的 `F/Q/LB` 切档**不会改变飞行时间**；猫头鹰才会在 **0.75 s 快球 / 1.15 s 慢球**之间切换。

## 二、5×5 九宫格投打与控球散布

### 2.1 网格怎么读：内 3×3 好球区 + 外圈 16 格坏球区

![M4.5 5×5 九宫格好球框：内 3×3 好球区、外圈坏球区、25 个落点与散布环](/images/v2/31_m45_nine_zone_strikebox.png)

*图 1：1600×900 Metal 实机。本垒上方是 5×5 离散网格：内 3×3 好球区 + 外圈 16 格坏球区，25 个落点提示点、目标准星与投手控球散布环同屏。*

坐标是 `(gx, gy)`，两个轴都取 **−2 ~ +2**；`gx` 向右为正，`gy` 向上为正。游戏内部判定（手机上表格可左右滑动）：

- **内 3×3**：`|gx| ≤ 1 且 |gy| ≤ 1`，共 **9 格好球区**；
- **外圈**：其余 **16 格坏球区**；
- **3D 好球框**：`0.84 m 宽 × 0.81 m 高`（半宽 `0.42 m`、半高 `0.405 m`），横向每格 `0.28 m`、纵向每格 `0.27 m`；
- **实际判定看球越过本垒的真实坐标**：目标点加上散布偏移后，只要横向超出 ±0.42 m 或纵向超出 ±0.405 m，就是坏球。

<div class="manual-wide">

<table style="width:100%;min-width:430px;border-collapse:collapse;text-align:center;font-size:14px;line-height:1.4">
  <thead>
    <tr>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">gy ＼ gx</th>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">−2<br><span style="font-weight:400">左外</span></th>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">−1<br><span style="font-weight:400">左</span></th>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">0<br><span style="font-weight:400">中</span></th>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">+1<br><span style="font-weight:400">右</span></th>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">+2<br><span style="font-weight:400">右外</span></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">+2<br><span style="font-weight:400">高外</span></th>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(−2,+2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(−1,+2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(0,+2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(+1,+2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(+2,+2)</small></td>
    </tr>
    <tr>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">+1<br><span style="font-weight:400">高</span></th>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(−2,+1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(−1,+1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(0,+1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(+1,+1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(+2,+1)</small></td>
    </tr>
    <tr>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">0<br><span style="font-weight:400">中</span></th>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(−2,0)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(−1,0)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好 ★</span><br><small>(0,0) 正中</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(+1,0)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(+2,0)</small></td>
    </tr>
    <tr>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">−1<br><span style="font-weight:400">低</span></th>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(−2,−1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(−1,−1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(0,−1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#15803d;font-weight:700">好</span><br><small>(+1,−1)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(+2,−1)</small></td>
    </tr>
    <tr>
      <th style="padding:6px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)">−2<br><span style="font-weight:400">低外</span></th>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(−2,−2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(−1,−2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(0,−2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(+1,−2)</small></td>
      <td style="padding:6px;border:1px solid var(--vp-c-divider)"><span style="color:#c2410c;font-weight:700">坏</span><br><small>(+2,−2)</small></td>
    </tr>
  </tbody>
</table>

</div>

游戏内读数示例：`正中 (0,0·好球区)`、`右上好 (+1,+1·好球区)`、`右外坏 (+2,0·坏球区)`、`高外坏 (0,+2·坏球区)`、`左外坏 (−2,0·坏球区)`。

### 2.2 投手：选点、球速、装填与散布

- **选点**：`WASD` / 方向键 / 左摇杆 / 十字键，每次移动一格，到 ±2 就夹住不再外扩；**每一球准星都会回到正中 `(0,0)`**，所以边角球要每球重新推。
- **球速**：`F`（或投球 READY 阶段的 `Q`）/ 手柄 `LB`、`LT` 切快慢。快球进垒 **0.75 s**，慢球 **1.15 s**；长臂猿火球固定 **0.60 s**，不吃切档（见 1.4）。
- **投出**：`Space` / `A`。PvP 盲选下如果 **5.0 s** 内不投，会自动出手防卡死。
- **装填技能**：投球 READY 阶段按 `Shift/E/RB`，猫头鹰装填曲球、长臂猿装填火球；装填后本球有效，下一球要重新按。装填状态在盲选里**会被隐藏**，不会提前暴露给打者。
- **散布环**：3D 好球框上的黄色 / 橙色环就是当前投手的 `R_max`。猫头鹰的小环几乎贴着准星，长臂猿的环会盖住大半个好球带。

**投手三句口诀**：

1. 控球高（猫头鹰）→ 压 `(±1,±1)` 角球，散布 0.047 m 撑得住；
2. 控球低（长臂猿）→ 中心与边角混投，别每球都瞄白线；
3. 两好球后想骗挥空 → 装填曲球 / 火球，但别在 0 坏球时把把用，冷却 2.2 s。

### 2.3 打者：默认居中 vs 推摇杆 / WASD 捞球、压球

**默认不推方向 = 瞄准正中 `(0,0)`**。这是最宽容的甜区：正中球 Perfect，边线球降 Good，角球降 Weak，但一般不会直接挥空。推杆的最大甜区距离是 **0.90 格**（`AIM_REACH_GRID`），所以角球需要主动推。

**上下改变仰角**（`VERTICAL_AIM_LIFT = 13.5° / 格`，最多夹到 1.05 格，约 ±14.2°）：

- **`S` / `↓` / 摇杆向下 = 捞球**：瞄准球心下方，仰角抬高 → 高飞、深飞、全垒打；
- **`W` / `↑` / 摇杆向上 = 压球**：瞄准球心上方，仰角压低 → 平飞、滚地、强劲穿越。

**左右改变落点方向**（±13°）：往左推拉向三垒侧，往右推推向一垒侧；配合时机早晚还能打出自然拉打 / 推打。

**接触质量判定**（`swing_judge.gd`）：

| 时机 | 窗口 | 判定与基础出球速度 |
|---|---|---|
| Perfect | `abs(dt) ≤ 0.06 s` | 完美击球，基础出球 35~41 m/s |
| Good | `0.06 s < abs(dt) ≤ 0.13 s` | 好球，基础出球 29~35 m/s |
| Early | `−0.30 ≤ dt < −0.13 s` | 出棒偏早，拉向三垒侧，12~16 m/s |
| Late | `0.13 < dt ≤ 0.24 s` | 出棒偏晚，推向一垒侧，12~16 m/s |
| Weak | 甜区距离过大 | 擦棒弱击，12.5~18 m/s |
| Miss | 超出上述范围 | 挥空 |

**2D 甜区距离**（格）：

| 甜区距离 | 判定上限 |
|---|---|
| `≤ 0.93` | 可拿 Perfect |
| `0.93 ~ 1.18` | 最好 Good |
| `1.18 ~ 2.15` | 最多 Weak |
| `> 2.15` | Miss |

**几个真实例子**（Perfect 时机、不推方向 vs 推同方向）：

<div class="manual-wide">

| 来球 | 默认居中 | 推同方向 | 说明 |
|---|---|---|---|
| 正中 `(0,0)` | Perfect | Perfect | 新手最舒服的位置 |
| 边线 `(1,0)` | Good | Perfect | 推右 / 推左一格就能补到 0.1 格 |
| 角球 `(1,1)` | **Weak** | **Perfect** | 角球不推只能擦棒；斜推 45° 可压到 0.14 格 |
| 外圈相邻 `(2,0)` | Weak | **Good** | 推到最远 0.90 格，距离 1.10，只能到 Good |
| 外圈远角 `(2,2)` | **Miss** | Weak | 推满也只有 1.56 格，最多擦棒，别硬追 |

</div>

> **默认居中不是没用**：它保证你不会因为完全不会瞄准而连球都碰不到；但想把角球打穿，必须把摇杆 / `WASD` 推到与来球同一个方向。

### 2.4 单屏 PvP 盲选：同音色切档 + 到边静音

只有**两队都有真人**（1v1 或 2v2）时才进入盲选；1P vs AI 和 2P 合作打 AI 不隐藏准星。

- **隐藏全部定位信息**：3D 准星、25 格网格、坐标读数、球速档、已装填技能状态在对手回合都不显示，屏幕只保留中性好球框。
- **同音色切档**：换格、切快慢球、装 / 卸投手技能，全部播放**同一个中性短音** `pitch_blind_tick`，不随位置变调，不能用音高反推格子。
- **到边静音**：只有真正跨格才响；推到 `gx/gy = ±2` 后再推**不会重复发声**，顶边本身不会变成“无限滴答”的定位器。
- **冷却静音**：技能在冷却中按不出声，避免用“有没有响”判断冷却好了没有。
- **5 秒防卡死**：盲选 READY 超过 **5.0 s** 自动投球，避免双方互相等。
- **切档也走同一条音**：所以听音只能知道“有人动了”，不能知道“动到哪”。

> 第 1 步顶部有「盲选音效」胶囊；它实际控制的是盲选震动反馈（代码字段 `blind_vibration`），切档音本身是规则的一部分，始终保留。

### 2.5 实战小抄

- **两好球前**：别追 `(±2,±2)` 远角，默认居中保 contact；两好球后必须保护边角，把推杆推到角上。
- **想打全垒打**：等偏高的球，`S/↓` 捞球，Perfect 时机；`LAUNCH_MEAN` 本身就有 17°，捞球再加最多约 14°。
- **想打平飞穿越**：`W/↑` 压球，把仰角均值往下压，更容易打出 10°~24° 的平飞，找三游 / 一二垒之间。
- **投手两好球后**：投 `(±1,±2)` 或外圈相邻坏球诱挥；打者不追就认坏球，别硬塞红中。
- **捕手蜘蛛**：只追本垒 7 m 内，别把它当外野用；网只罩 2.6 m 以下。

## 三、三步《大乱斗》×《街霸 6》赛前菜单

### 3.0 入口与总览

主菜单点 `本地多人对战 (1v1 / 2v2)`，进入三步流程：

1. **第 0 步 · 设备连接**：《街霸 6》式三栏滑轨，先决定“谁坐哪边”；
2. **第 1 步 · 选人与守位**：《大乱斗》式自由光标 + 9 个守位 Tag 拖拽，决定“谁守哪里、谁投球”；
3. **第 2 步 · 棒次编排**：左右双列 1~9 棒拖拽，决定“谁打第几棒”。

三步之间可以来回返回，已选内容保留。**每一步都先定所有权，再定内容**，所以不会出现两个人同时控制同一只动物。

### 3.1 第 0 步 · 设备连接：`L+R` / `A` / `空格`，左右滑轨

![第 0 步设备连接：三栏滑轨、三灯检测与空位 AI 补位](/images/v2/32_m4_wp4_device_connect_metal.png)

*图 2：1600×900 Metal 实机。左栏主队红（后攻）、中间「已连接设备 · 滑轨区」、右栏客队蓝（先攻）；每张设备卡带方向 / 确认 / 取消三颗实时检测灯，空位显示 AI 自动补位。*

- **三种弹入方式**：手柄同时按 `L+R`（`LB+RB`）、手柄 `A`、键盘 `Space`；鼠标点中间的「按 L+R / 手柄 A / 空格 连接新设备」也能接入键盘。
- **左右滑轨选边**：左摇杆 / 十字键 / 键盘 `A`·`D`。**左 = 主队红（后攻），右 = 客队蓝（先攻）**；中间是未分配。
- **三颗灯**：方向灯在推摇杆 / 按 A·D 时亮，确认灯在 `A` / `Space` 就绪时亮，取消灯在 `B` / `Esc` 时亮；手柄断连会显示「已断开」。
- **就绪锁定**：滑到队伍后再按 `A` / `Space`，卡片出现「已就绪 ✓」和金色星光；没就绪的已分边设备会卡住下一步，并提示「等待 P2 按 A / 空格 锁定就绪…」。
- **取消**：`B` / `Backspace` / `Esc`。第一次取消就绪，第二次退回中间，第三次断开设备；`Esc` 在空滑轨时直接回主菜单。
- **4 台上限**：第 5 台会提示「最多支持 4 台设备同场（P1~P4 已满）」；空位始终有 AI 补位，不会因为人不够开不了局。
- **门槛**：至少 1 台已分边且就绪的设备，才能按 `Space` / `Start` / `Enter` 进入第 1 步。

> **两个 P1 不是一回事**：第 0 步的 `P1~P4` 是**玩家席位**（谁拿键盘 / 手柄）；第 1 步牛棚的 `P1/P2/P3` 是**投手顺位**（先发 + 两名牛棚）。别混。

### 3.2 第 1 步 · 拖拽 9 个守位 Tag：P1 必填 + P2/P3 可选

![第 1 步选人与守位：10 只动物网格、9 个守位 Tag、红蓝双格对照与牛棚](/images/v2/30_m4_wp3_step1_roster_metal.png)

*图 3：1600×900 Metal 实机。左侧 2×5 动物网格与守位 Tag；右侧等距球场左红主队 / 右蓝客队双格实时对照；下方是牛棚 P1/P2/P3 与四席玩家卡。*

- **9 个必填守位 Tag**：`P`（界面显示 `P1`）、`C`、`1B`、`2B`、`3B`、`SS`、`LF`、`CF`、`RF`。把 9 个守位 Tag 拖到 2×5 网格里的动物上；也可以直接点动物，自动放上第一个还没落位的 Tag。选人与守位一次完成。
- **`P1` 必填 + `P2/P3` 可选**：每队必须先有一名先发投手 `P1`；`P2`、`P3` 是可选牛棚槽（最多 3 名投手）。牛棚**可以不填满**，空着也能开赛；填了就不能与场上 9 人或彼此重复。
- **同队禁选重**：同一支队伍里，同一只动物不能出现在两个守位（不允许“两个中外野”）；**跨队可以镜像**，两队都能选猫头鹰。
- **同队复选自动换色转权**：如果队友已经占了某个 Tag，你直接抓起它，Tag 的边框 / 席位色会从对方的颜色（例如 P1 蓝）立刻变成你的颜色（例如 P2 橙），`position_owner` 转给你，不会复制出第二个槽位。
- **右下 9 守位双格对照**：左红主队、右蓝客队，同一块等距球场实时同步，改一边另一边立刻变，冲突一眼可见。
- **左下四维卡**：选中动物后显示客队蓝 / 主队红双围巾预览与力量 / 速度 / 守备 / 控球条；条是归一化展示，真实判定用本手册 1.2 的数值。
- **底部 4 张玩家卡**：`切客 / 主` 换边，`切AI / 加入` 让席位在真人与 AI 之间切换；未加入的席位的守位会转给同队真人，同队没有真人时才交给 AI。
- **顶部胶囊**：`3 局 / 9 局`、`预设: 5:4 均衡 / 6:3 内外野 / 4v4 四防区`、`盲选音效`、`返回设备连接`、`返回主菜单`。

**键鼠 / 手柄操作**：

| 动作 | 键盘 | 手柄 |
|---|---|---|
| 移动光标 | `WASD` / 方向键 | 左摇杆 / 十字键 |
| 抓起 / 放下 Tag | `Space` | `A` |
| 下一步（棒次） | `Enter` | `Start` |
| 切预设 | `Tab` | `Y` |
| 切当前席位客 / 主 | 点底部卡 `切客/主` | `X` |
| 当前席位切 AI | 点底部卡 `切AI` | `B`（有手持 Tag 时先取消 Tag） |
| 空席位加入 | 点底部卡 | `A`（未入座时） |
| 选择 P1~P4 席位（键盘光标） | `1`~`4` | 各手柄直接操作自己的席位 |
| 返回第 0 步 | `Backspace` 或点顶部「返回设备连接」 | 点顶部「返回设备连接」 |

- **鼠标**：直接拖拽；右键点牛棚 `P2/P3` 可清空可选牛棚。
- **默认已满编**：第 1 步一打开就是 9/9，所以只想快速开赛可以不改，直接 `Enter` / `Start`。
- **校验**：两队都必须有 `P1` + 8 个守位，且 9 只动物互不重复；牛棚可空，但填了不能重复。

### 3.3 第 2 步 · 1~9 棒次拖拽

![第 2 步棒次编排：左右双列 1~9 棒、归属色标与一键开赛](/images/v2/30_m4_wp3_step2_lineup_metal.png)

*图 4：1600×900 Metal 实机。左列客队蓝、右列主队红，两队 1~9 棒纵向排列；每条长条带动物头像、守位 Tag、归属色标（P1 蓝 / P2 橙 / AI 灰）与力 / 速 / 技三条。*

- **左右双列**：左客队蓝、右主队红；每队 1~9 棒，抓起长条上下拖，目标位置出现**金色菱形插入线**，放下即完成排序。
- **归属色标**：每一棒保留 P1~P4 席位色或 `AI` 标识，排棒次时仍能看出这一棒归谁打。
- **推荐棒次**：点 `推荐棒次` / 键盘 `R` / 手柄 `Y`，自动按「#1~#2 最快、#3~#8 力量降序、#9 投手」重排。
- **默认已排好**：初始化就会调用推荐棒次，所以不改也能直接开赛。
- **开赛**：键盘 `Enter`（或点底部绿色横幅）；手柄 `Start`。
- **返回**：键盘 `Backspace`；手柄 `B`（手持长条时先放下）。

> **注意**：底部横幅写「按 空格 / Start 立即开赛」，但当前代码里键盘 `Space` 是**抓起 / 放下棒次**；键盘开赛请用 `Enter`。手柄 `Start` 和鼠标点横幅都可以。

### 3.4 人数、2v2、防区与 AI 补位速查

同队守位归属由 `session_config.gd` 的 `build_team_position_owner` 决定：

| 同队真人数 | 守位怎么分 | AI 补位 |
|---|---|---|
| 0 人 | 整队 9 守位归 AI | 全队 AI |
| 1 人 | 这 1 人接管全队 9 个守位 | 无（对手队另算） |
| 2 人 | 默认 **5:4**：P / C / 1B / 2B / SS 给第一人，3B / LF / CF / RF 给第二人；切 **6:3** 则内野 6 给第一人、外野 3 给第二人 | 无 |
| 2 人但选 **4v4 四防区** | 4 个防区里只有前 2 个有真人 | **后 2 区自动 AI** |
| 3 人 | 强制按 **4v4 四防区**：P/C/1B、3B/SS、2B/RF、LF/CF；前 3 区给 3 人 | **第 4 区 AI** |
| 4 人 | 4 个防区各 1 人 | 无 |

三个防区预设的准确分组：

| 预设 | 分组 |
|---|---|
| 5:4 均衡组 | `P C 1B 2B SS` ｜ `3B LF CF RF` |
| 6:3 内外野组 | `P C 1B 2B SS 3B` ｜ `LF CF RF` |
| 4v4 四防区 | `P C 1B` ｜ `3B SS` ｜ `2B RF` ｜ `LF CF` |

- **2v2 保底 / 4v4 拉伸**：菜单当前开放 `P1~P4` 四席（2v2 上限），代码层保留 8 席 4v4 预设；四防区预设即使只有 2 人也能选，空出来的区由 AI 补。
- **投手丘按局轮换**：同队有 2 名真人时，投手职责按局在真人席位间轮换（以 `P` 位 owner 为起点逐局轮流，默认从 P1 开始），**换的是操控权，不换动物**；`fixed_pitcher` 在菜单里没有开放，默认轮换。
- **断线 AI 托管**：手柄拔掉时该席位自动转 AI，顶部弹出中文断连提示；重连后自动恢复，不打断比赛。
- **1P vs AI**：只有 1 个真人席位，另一队整队 AI，所以不会触发盲选。

### 3.5 一个人用「1 键盘 + 1 手柄」的最快开局

#### A. 验 2P 合作（两人同队打 AI）

1. 主菜单 → `本地多人对战 (1v1 / 2v2)`；
2. **键盘（P1）**：`Space` 连接 → `D` 滑到**右侧客队蓝** → `Space` 锁定就绪；
3. **手柄（P2）**：同时按 `LB+RB`（或按 `A`）弹入 → 十字键右 / 左摇杆右推入**客队蓝** → `A` 锁定就绪；
4. 键盘 `Enter` 或手柄 `Start` 进入第 1 步；
5. 第 1 步默认双方已满编，直接 `Enter` / `Start` 进入第 2 步；
6. 第 2 步默认推荐棒次已排好，键盘 `Enter` / 手柄 `Start` 开赛。

**结果**：P1 蓝、P2 橙同队，默认 5:4 分防区（P1 管投捕 + 内野 5 位，P2 管三垒 / 外野 4 位）；进攻时一人打击，另一人自动成为跑垒指挥。因为对手是 AI，**不会盲选**。

#### B. 验 1v1 单屏盲选

1. 主菜单 → `本地多人对战 (1v1 / 2v2)`；
2. **键盘（P1）**：`Space` 连接 → `D` 滑到**客队蓝** → `Space` 就绪；
3. **手柄（P2）**：`LB+RB` 弹入 → 十字键左 / 左摇杆左推入**主队红** → `A` 就绪；
4. 键盘 `Enter` / 手柄 `Start` → 第 1 步 → 再 `Enter` / `Start` → 第 2 步 → 再 `Enter` / `Start` 开赛。

**结果**：客队蓝 vs 主队红，两队都有真人，投球进入**单屏盲选**：准星和 5×5 网格隐藏，切格只响同一种中性短音。

> 常见卡点：设备只滑了边、没按 `A` / `Space` 就绪 → 第 0 步会提示「等待 P2 锁定就绪」；键盘在第 1 步按 `Space` 只会抓 Tag，不会进下一步，请按 `Enter`。

### 3.6 局内多人：四色光环、职责分工与守备切换

![2P 合作守备：P1 蓝色光环管内野、P2 橙色光环管三垒 / 外野](/images/v2/28_m4_wp2_2p_fielding_rings.png)

*图 5：1600×900 Metal 实机。2P 合作守备时，P1 蓝色光环与 P2 橙色光环分别标出两人的守备范围；HUD 同时显示「攻(主队): AI 进攻 ｜ 守(客队): P1 内野[走蜥 SS] · P2 三垒/外野[老鹰 CF]」。*

- **四色席位**：P1 蓝、P2 橙、P3 绿、P4 紫；场上光环颜色 = 当前操控该动物的席位色。
- **同队不抢控**：每个守位同一时刻只有一个 `position_owner`（真人席位或 AI）；守备时自动切人只在**你自己的防区**里切，`Q` / `LT` 手动切也只在你的防区里循环。
- **2P 合作分工**：一人打击时另一人自动指挥跑垒（`W/↑` 冲垒、`S/↓` 停 / 回垒）；守备时各管各的防区，互不越权。
- **传球**：持球时 `B/Y/X/A` 菱形传球；球没到手时 `A` 是手动接球（见 4.2 的按键冲突说明）。

## 四、完整键位速查表（键盘默认 + 手柄对照）

### 4.1 总表

键位表按「场景 → 动作 → 键盘 → 手柄」排列；手机上会自动换行。

| 场景 | 动作 | 键盘 | 手柄 |
|---|---|---|---|
| 全局 | 移动 / 瞄准 | `WASD` / 方向键 | 左摇杆 / 十字键 |
| 全局 | 全景镜头（按住） | `V` | `L3`（左摇杆按下） |
| 全局 | 暂停 / 菜单 | `Esc` / `P` | `Start` |
| 全局 | 静音 | `M` | — |
| 全局 | 重新开始 | `F5` | — |
| 投球 | 5×5 选点 | `WASD` / 方向键 | 左摇杆 / 十字键 |
| 投球 | 快球 / 慢球 | `F`（READY 时 `Q` 也可） | `LB` / `LT` |
| 投球 | 投出 | `Space` | `A` |
| 投球 | 装填曲球 / 火球 | `Shift` / `E` | `RB` / `RT` |
| 打击 | 挥棒 | `Space` | `A` |
| 打击 | 甜区瞄准（上下 = 仰角） | `WASD` | 左摇杆 |
| 打击 | 熊蓄力 | `Shift` / `E` | `RB` / `RT` |
| 跑垒 | 冲下一垒 | `W` / `↑` | 左摇杆上 / `LB` / 十字上 |
| 跑垒 | 停垒 / 回垒 | `S` / `↓` | 左摇杆下 / `R3` / 十字下 |
| 跑垒 | 冲刺（走蜥 / 雪鼬） | `Shift` / `E` | `RB` / `RT` |
| 守备 | 移动 | `WASD` | 左摇杆 |
| 守备 | 手动接球 | `Space` | `A` |
| 守备 | 切换守备员 | `Q` | `LT` |
| 守备 | 守备技能 | `Shift` / `E` | `RB` / `RT` |
| 守备 | 传一垒 | `1` / `J` / 小键盘 `3` | `B` |
| 守备 | 传二垒 | `2` / `K` / 小键盘 `4` | `Y` |
| 守备 | 传三垒 | `3` / 小键盘 `5` | `X` |
| 守备 | 传本垒 | `4` / 小键盘 `2` | `A`（持球时） |
| 守备 | 自动 / 手动接球 | `C` | — |
| 训练场 | 下一球 | `R` | — |
| 训练场 | 调试面板 / 局面设置 | `Tab` / `F10` | `Back` |

> `J/K` 是 1B/2B 的备用键，仍然可用；三垒只有 `3` / 小键盘 `5`，本垒只有 `4` / 小键盘 `2`。

### 4.2 `B/Y/X/A` 菱形传球

```text
                 Y = 二垒（键盘 2 / K / 小键盘4）
                /                              \
   X = 三垒（3 / 小键盘5）              B = 一垒（1 / J / 小键盘3）
                \                              /
                 A = 本垒（4 / 小键盘2）
```

| 垒包 | 手柄 | 键盘 |
|---|---|---|
| 一垒 1B | `B` | `1` / `J` / 小键盘 `3` |
| 二垒 2B | `Y` | `2` / `K` / 小键盘 `4` |
| 三垒 3B | `X` | `3` / 小键盘 `5` |
| 本垒 HOME | `A`（持球时） | `4` / 小键盘 `2` |

- **先看垒包再按**：四个键直接对应四个垒，不需要先选方向。
- **`A` 一键两用**：球没到手时 `A` 是手动接球；球在手时 `A` 是传本垒。键盘想完全避免歧义，用 `4` / 小键盘 `2` 传本垒。
- **自动切人**：球被打出后，系统会把控制权切到最合适的守备员；按 `Q` / `LT` 可在自己的防区里手动循环。
- **接球模式**：默认自动接球；按 `C` 切手动，手动模式需要 `Space` / `A` 在范围内接。

### 4.3 分场景口诀

- **投球**：`WASD` 选格 → `F/LB` 切快慢 → `Shift/E/RB` 装技能 → `Space/A` 投。
- **打击**：`Space/A` 挥棒；不按 = 选球；`S/↓` 捞高飞、`W/↑` 压平飞。
- **跑垒**：`W/↑` 冲、`S/↓` 停 / 回；走蜥 / 雪鼬再按 `Shift/E/RB` 冲刺。
- **守备**：`WASD` 追球 → `Space/A` 手动接 → `B/Y/X/A` 传垒；`Q/LT` 切人，`C` 切自动 / 手动。
- **镜头 / 声音**：按住 `V/L3` 拉高看全场；`Esc/P/Start` 暂停；`M` 静音。

### 4.4 镜头、暂停、静音

- **全景镜头**：**按住** `V` / `L3` 才拉高，松开回位；不是切换。拉高后能看到 9 名守备、四个垒包和外野 3D 记分板。
- **暂停**：`Esc` / `P` / `Start` 打开暂停菜单，可继续、重开、回主菜单；`F5` 直接重开。
- **静音**：`M` 全局切换；主菜单、赛前菜单、局内都有效。暂停菜单里也有音效状态提示。

## 五、常见问题

::: details 为什么我按 `Q` 有时候切球速、有时候切人？
投球 READY 阶段，`Q` / `LT` 和 `F` / `LB` 都会切快慢球（代码里 `switch` 与 `pitch_tempo` 在 READY 都接球速）；进入守备阶段后，`Q` / `LT` 才是手动切守备员。这是有意做的“READY 复用键”，不是冲突。
:::

::: details 为什么第 1 步按空格没进下一步？
第 1 步的 `Space` 是抓起 / 放下守位 Tag；进入第 2 步请按 `Enter`（键盘）或 `Start`（手柄）。第 2 步同理：`Space` 抓棒次，`Enter` 开赛。
:::

::: details 为什么外角球总是擦棒？
默认居中时，角球 `(1,1)` 的甜区距离是 `1.41` 格，超过 Good 上限 `1.18`，所以最好只能 Weak。把摇杆 / `WASD` 斜推到同一角，距离可压到 `0.14` 格，才回到 Perfect。外圈远角 `(2,2)` 距离 `2.83`，推满也只有 `1.56`，最多 Weak，别硬追。
:::

::: details 为什么长臂猿的慢球不变慢？
代码里 `Duel.flight(changeup, "gibbon")` 对长臂猿**固定返回 0.60 s**，不看快慢档；只有猫头鹰会在 0.75 s / 1.15 s 之间切。长臂猿的优势是 0.60 s 的进垒时间，不是变速。
:::

::: details 为什么鼹鼠接不到高飞？
钻地状态只扩大 **≤ 1.1 m** 的低球接球范围；高于 1.1 m 的球在 `blocks_catch` 里直接判为不可接。高飞请换老鹰，雪鼬可做备选。
:::

::: details 为什么老鹰会漏地滚球？
老鹰的 `ground_hard_filter = true`，地滚球选位时直接跳过它；同时 `catch_z_min = 0.5`，低于 0.5 m 的球接不到。它是高飞专家，地滚请用鳄鱼 / 鼹鼠 / 蜘蛛。
:::

::: details 为什么我投的球偏出好球带？
投手落点会叠加 `R_max = 0.016 + 0.52 × (1 − control)` 的随机散布。猫头鹰最大 0.047 m，压角很稳；长臂猿最大 0.318 m，瞄 `(1,1)` 也可能掉到坏球区。想稳就选猫头鹰，想赌三振就用长臂猿的火球压时间。
:::

::: details 为什么 2P 合作没有盲选？
盲选只在**两队都有真人**时开启（`is_pvp_half`）。2P 合作是两人同队打 AI，对手没有真人，所以不隐藏准星；同一块屏幕上两个人也不会互相偷看投球。
:::

## 六、数据来源与维护

- **代码基线**：游戏仓库 `feat/m4-full-preview` @ `9b3fe41`（M4 + M4.5 完整整合预览）；
- **本页更新**：2026-12-11；
- **对照文件**：`scripts/core/animal_catalog.gd`、`animal_profile.gd`、`animal_special.gd`、`duel.gd`、`swing_judge.gd`、`hit_generator.gd`、`tuning.gd`、`session_config.gd`、`lineup_config.gd`、`scripts/game/ui_text.gd`、`smash_team_menu.gd`、`device_connect_widgets.gd`、`strike_zone_3d.gd`、`scripts/input/player_input.gd`、`player_input_router.gd`、`scripts/tools/configure_input_map.gd`。

<details>
<summary>给维护者：关键常量与出处（点开）</summary>

| 常量 / 规则 | 值 | 出处 |
|---|---|---|
| 主动技能持续 / 冷却 | `0.65 s` / `2.2 s` | `animal_special.gd` |
| 移动速度下限 | `maxf(move_speed, 5.8)` | `animal_catalog.gd` |
| 跑垒换算 | `run_speed × 0.94` | `animal_catalog.gd` |
| 网格范围 | `gx, gy ∈ [−2, +2]` | `duel.gd` |
| 网格步长 | 横 `0.28 m` / 纵 `0.27 m` | `duel.gd` |
| 3D 好球框半宽 / 半高 | `0.42 m` / `0.405 m` | `duel.gd` |
| 控球散布半径 | `0.016 + 0.52 × (1 − control)` | `duel.gd` |
| 打者甜区最大距离 | `0.90 格` | `duel.gd` |
| 2D 甜区阈值 | `0.93 / 1.18 / 2.15 格` | `swing_judge.gd` |
| 时机窗口 | `0.06 / 0.13 / 0.30 / 0.24 s` | `swing_judge.gd` |
| 垂直瞄准仰角 | `13.5° / 格`，夹到 `1.05 格` | `hit_generator.gd` |
| 快球 / 慢球 / 火球 | `0.75 s` / `1.15 s` / `0.60 s` | `tuning.gd`、`duel.gd`、`animal_special.gd` |
| PvP 盲选投球时钟 | `5.0 s` | `tuning.gd` |
| 曲球中途横移 | `1.15 m` | `animal_special.gd` |
| 蜘蛛织网 | `×1.85 / ×1.4`，`≤2.6 m` | `animal_special.gd` |
| 鼹鼠钻地 | `×1.9 / ×1.0`，`≤1.1 m`，高于则不可接 | `animal_special.gd` |
| 老鹰俯冲 | `×1.7 / ×1.45`，`≥1.5 m`，地滚排除 | `animal_special.gd` |
| 熊蓄力 | 力量 `×1.35`，时机误差 `×1.25`，传球 `×1.7` | `animal_special.gd` |
| 猴子被动 | 时机 `×0.85`，宽限 `+0.045 s`，转传 `0.035 s` | `animal_special.gd` |
| 菜单设备 / 席位上限 | 第 0 步 4 台，`P1~P4` 四席 | `smash_team_menu.gd` |
| 防区预设 | 5:4 / 6:3 / 4v4 | `session_config.gd` |

</details>

---

**相关页面**：[M4 + M4.5 完整预览开发日志](/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone) ｜ [M4 WP-2 与菜单蓝图](/devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint) ｜ [Agent 团队协作日记](/team-diary/) ｜ [在线试玩](https://kuro1fury.github.io/animal-baseball-v2-preview/)

<style>
.manual-wide {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.manual-wide table {
  min-width: 820px;
  max-width: none;
}
.manual-wide.wide-10 table {
  min-width: 980px;
}
</style>
