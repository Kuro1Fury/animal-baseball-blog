import { defineConfig } from 'vitepress'

const siteBase = (process.env.BLOG_BASE || '/animal-baseball/').replace(/\/?$/, '/')

export default defineConfig({
  title: 'Animal Baseball v2',
  description: 'Animal Baseball v2：暖阳手办球场里的 14 动物 3D 棒球。6 座真机球场、经典/现代双模式、1–8 人本地派对与清晰的每日更新。',
  lang: 'zh-CN',
  base: siteBase,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${siteBase}favicon-32.png` }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '64x64', href: `${siteBase}favicon-64.png` }],
    ['link', { rel: 'shortcut icon', href: `${siteBase}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: `${siteBase}apple-touch-icon.png` }],
    ['meta', { name: 'theme-color', content: '#246EB8' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500&family=JetBrains+Mono:wght@400;500;600&family=Noto+Serif+SC:wght@500;700;900&display=swap'
      }
    ]
  ],
  themeConfig: {
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    nav: [
      { text: '首页', link: '/' },
      { text: '玩法与醍醐味', link: '/project/', activeMatch: '^/project/' },
      { text: '玩家手册', link: '/guide/player-manual', activeMatch: '^/guide/' },
      { text: '守备实验室', link: '/defense-iq/' },
      { text: '每日更新', link: '/changelog/', activeMatch: '^/changelog/' },
      { text: '进度', link: '/progress/', activeMatch: '^/progress/' },
      { text: '决策记录', link: '/decisions/', activeMatch: '^/decisions/' },
      {
        text: '更多',
        activeMatch: '^/(media|factory|team-diary|devlog|v1-archive|timeline|code-reading|godot-notes|godot-basics|glossary)/',
        items: [
          { text: '媒体库（历史图片 / 视频）', link: '/media/' },
          { text: '审图与素材现场', link: '/review/' },
          { text: '研发车间看板', link: '/factory/' },
          { text: 'Agent 团队协作日记', link: '/team-diary/' },
          { text: 'v2 开发日志（最新）', link: '/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone' },
          { text: 'v1 历史归档（2D 原型）', link: '/v1-archive/' }
        ]
      }
    ],
    sidebar: {
      '/project/': [
        {
          text: '项目总览',
          items: [
            { text: '项目是什么', link: '/project/' },
            { text: '进度与目标', link: '/progress/' },
            { text: '每日更新', link: '/changelog/' },
            { text: '关键决策记录', link: '/decisions/' }
          ]
        }
      ],
      '/progress/': [
        {
          text: '项目总览',
          items: [
            { text: '项目是什么', link: '/project/' },
            { text: '进度与目标', link: '/progress/' },
            { text: '每日更新', link: '/changelog/' },
            { text: '关键决策记录', link: '/decisions/' }
          ]
        }
      ],
      '/media/': [
        {
          text: '项目总览',
          items: [
            { text: '项目是什么', link: '/project/' },
            { text: '进度与目标', link: '/progress/' },
            { text: '每日更新', link: '/changelog/' },
            { text: '关键决策记录', link: '/decisions/' },
            { text: '媒体库', link: '/media/' }
          ]
        }
      ],
      '/changelog/': [
        {
          text: '项目总览',
          items: [
            { text: '项目是什么', link: '/project/' },
            { text: '进度与目标', link: '/progress/' },
            { text: '每日更新', link: '/changelog/' },
            { text: '关键决策记录', link: '/decisions/' }
          ]
        }
      ],
      '/decisions/': [
        {
          text: '项目总览',
          items: [
            { text: '项目是什么', link: '/project/' },
            { text: '进度与目标', link: '/progress/' },
            { text: '每日更新', link: '/changelog/' },
            { text: '关键决策记录', link: '/decisions/' }
          ]
        }
      ],
      '/guide/': [
        {
          text: '玩家手册',
          items: [
            { text: '官方玩家手册（10 动物 / 5×5 / 键位）', link: '/guide/player-manual' }
          ]
        }
      ],
      '/v1-archive/': [
        {
          text: 'v1 历史归档（2D 原型）',
          items: [
            { text: '归档说明与目录', link: '/v1-archive/' }
          ]
        }
      ],
      '/devlog/': [
        {
          text: 'v2 开发日志（当前）',
          items: [
            { text: '2026-12-11 — M4+M4.5 完整预览：三步菜单、九宫格与 2,703 项全绿', link: '/devlog/2026-12-11-v2-m4-full-preview-smash-menu-nine-zone' },
            { text: '2026-12-11 — M4 WP-2：通用位置归属、4 色光环与盲选投球', link: '/devlog/2026-12-11-v2-m4-wp2-and-smash-menu-blueprint' },
            { text: '2026-12-11 — 通宵三线：M3+、外野 3D 记分板与 M4 契约', link: '/devlog/2026-12-11-v2-m3-plus-and-m4-contract' },
            { text: '2026-12-10 — M3：十动物完整阵容、Rules V2 与 1.0 发布', link: '/devlog/2026-12-10-v2-m3-rules-roster-polish' },
            { text: '2026-12-10 — v2 重启：M1 训练场 → M2 三局人机', link: '/devlog/2026-12-10-v2-restart-m1-m2' }
          ]
        },
        {
          text: 'v1 历史归档（2D 原型）',
          collapsed: true,
          items: [
            { text: '2026-05-28 — 项目启动', link: '/devlog/2026-05-28-init' },
            { text: '2026-05-29 — 投球、挥棒、地滚球', link: '/devlog/2026-05-29-core-mechanics' },
            { text: '2026-05-30 — 动物系统、守备、场地、跑垒', link: '/devlog/2026-05-30-animals-fielding' },
            { text: '2026-06-03/04 — Strike/Out、垒位占用', link: '/devlog/2026-06-03-04-rules' },
            { text: '2026-06-05/06 — 传球系统、Numpad、二垒推进', link: '/devlog/2026-06-05-06-throwing' },
            { text: '2026-06-07 — 训练菜单 + 调试控制面板', link: '/devlog/2026-06-07-training-menu' },
            { text: '2026-06-07 — 传二垒封杀（Force Out at Second）', link: '/devlog/2026-06-07-force-out-2b' },
            { text: '2026-06-09 — 手动确认下一球 & 多结果 Play', link: '/devlog/2026-06-09-manual-play-multiresult' },
            { text: '2026-06-11 — 双杀（Double Play）', link: '/devlog/2026-06-11-double-play' },
            { text: '2026-06-12 — 弧线传球（Arc Throw）', link: '/devlog/2026-06-12-arc-throw' },
            { text: '2026-06-21 — 三垒、得分与强迫推进链', link: '/devlog/2026-06-21-3b-scoring' }
          ]
        }
      ],
      '/team-diary/': [
        {
          text: 'Agent 团队协作日记',
          items: [
            { text: '专栏说明', link: '/team-diary/' },
            { text: '01 — 协作模式缘起', link: '/team-diary/01-why-seven-bots' },
            { text: '02 — M1 & M2 实战协作日记', link: '/team-diary/02-m1-m2-collaboration' },
            { text: '03 — M3 多 Agent 冲刺与发布', link: '/team-diary/03-m3-multi-agent-sprint' },
            { text: '04 — 三线通宵：Gemini 主力化后的第一次并行', link: '/team-diary/04-overnight-three-lanes-gemini-primary' },
            { text: '05 — M4 WP-2 与大乱斗菜单设计', link: '/team-diary/05-m4-wp2-and-smash-menu-design' },
            { text: '06 — M4 完整冲刺：从 WP-2 到全量合流', link: '/team-diary/06-m4-full-sprint-five-features-one-day' },
            { text: '07 — 三池互审：一夜拦下的三个真 Bug', link: '/team-diary/07-three-pools-cross-review-bugs' },
            { text: '08 — 白天三池互审：又拦下三个 P1', link: '/team-diary/08-wave5-p1-catches' },
            { text: '09 — 12-16 合流日：额度触限交接与三叉合流', link: '/team-diary/09-merge-day-gemini-limit-and-shiro-takeover' },
            { text: '10 — 接力与反过度工程反思', link: '/team-diary/10-handoff-and-anti-overengineering' },
            { text: '11 — 12-18 验收日与真机 Metal 铁律', link: '/team-diary/11-review-page-metal-truth-and-env-fixes' },
            { text: '12 — Wave 18 封板夜与 G2 Metal 校准', link: '/team-diary/12-wave18-final-seal-and-glass-metal-calibration' },
            { text: '13 — 12-20 通宵晨间档与 05:58 提前重置急停', link: '/team-diary/13-morning-wow-and-early-reset-stop' },
            { text: '14 — Wave 36 RC3 两轮跨模型终审与 4K 60 帧攻坚', link: '/team-diary/14-wave36-rc3-cross-review-and-4k-60fps' },
            { text: '15 — Wave 50–53 九分支合流与首批 20 动物量产', link: '/team-diary/15-wave50-53-mvp-convergence' },
            { text: '16 — 一夜 200 款 3D：40/40 全员与审美大纠偏', link: '/team-diary/16-all40-200-models' }
          ]
        }
      ],
      '/timeline/': [
        {
          text: 'v1 历史归档（2D 原型）',
          items: [
            { text: '归档说明与目录', link: '/v1-archive/' },
            { text: 'v1 项目时间线', link: '/timeline/' }
          ]
        }
      ],
      '/code-reading/': [
        {
          text: 'v1 历史归档（2D 原型）· 代码阅读',
          items: [
            { text: '归档说明与目录', link: '/v1-archive/' },
            { text: 'ball_controller.gd — 球物理', link: '/code-reading/ball_controller' },
            { text: 'batting_controller.gd — 击球判定', link: '/code-reading/batting_controller' },
            { text: 'game_director.gd — 游戏总控', link: '/code-reading/game_director' },
            { text: 'fielding_judge.gd — 接球判定', link: '/code-reading/fielding_judge' },
            { text: 'animal_params.gd — 动物参数', link: '/code-reading/animal_params' },
            { text: 'field_art.gd — 场地绘制', link: '/code-reading/field_art' }
          ]
        }
      ],
      '/godot-notes/': [
        {
          text: 'v1 历史归档（2D 原型）· 项目视角笔记',
          items: [
            { text: '归档说明与目录', link: '/v1-archive/' },
            { text: '用 z 变量模拟 2D 高度', link: '/godot-notes/z-height-simulation' },
            { text: '@export 与 Inspector 调参', link: '/godot-notes/export-and-inspector' },
            { text: '_process 与 _physics_process', link: '/godot-notes/process-and-physics' },
            { text: 'signal 信号系统', link: '/godot-notes/signals' },
            { text: '2D 坐标系与 Vector2', link: '/godot-notes/2d-coordinate-system' },
            { text: 'Line2D / Polygon2D 程序化绘图', link: '/godot-notes/line2d-polygon2d' },
            { text: '手动斜抛物理 — 不用 RigidBody2D 的原因', link: '/godot-notes/projectile-physics' }
          ]
        }
      ],
      '/godot-basics/': [
        {
          text: 'Godot 基础（独立学习体系）',
          items: [
            { text: 'Scene 与 Node：基本单元', link: '/godot-basics/scene-and-node' },
            { text: 'GDScript 速览（Java 视角）', link: '/godot-basics/gdscript-for-java' },
            { text: 'GDScript 进阶：await / Callable / preload', link: '/godot-basics/gdscript-advanced' },
            { text: '节点生命周期：_ready / _process', link: '/godot-basics/node-lifecycle' },
            { text: '场景树与节点引用：$、@onready', link: '/godot-basics/scene-tree-references' },
            { text: 'Autoload / 全局单例', link: '/godot-basics/autoload' }
          ]
        },
        {
          text: '交互与逻辑',
          items: [
            { text: '信号系统：Godot 的 EventBus', link: '/godot-basics/signals' },
            { text: '输入系统：Input Map', link: '/godot-basics/input-system' },
            { text: '枚举状态机模式', link: '/godot-basics/state-machine' },
            { text: 'Timer：节点 vs float 变量', link: '/godot-basics/timer' },
            { text: '@export 与资源系统', link: '/godot-basics/export-and-resources' }
          ]
        },
        {
          text: '物理与渲染',
          items: [
            { text: '物理节点：CharacterBody2D', link: '/godot-basics/physics-bodies' },
            { text: 'CollisionShape2D 与碰撞层', link: '/godot-basics/collision' },
            { text: 'Area2D：检测区域', link: '/godot-basics/area2d' },
            { text: 'Camera2D 与视口', link: '/godot-basics/camera2d' },
            { text: 'Tween：动画与过渡', link: '/godot-basics/tween' },
            { text: 'Control 节点与 UI 系统', link: '/godot-basics/control-and-ui' }
          ]
        },
        {
          text: '进阶技巧',
          items: [
            { text: '动态节点创建：new / add_child / queue_free', link: '/godot-basics/dynamic-nodes' },
            { text: '调试工具', link: '/godot-basics/debugging' }
          ]
        }
      ],
      '/glossary/': [
        {
          text: 'v1 历史归档（2D 原型）',
          items: [
            { text: '归档说明与目录', link: '/v1-archive/' },
            { text: '术语表', link: '/glossary/' }
          ]
        }
      ]
    },
    socialLinks: [],
    footer: {
      message: 'Animal Baseball v2 · Godot 4.6.3 真 3D 动物棒球（v1 2D 原型已归档保留）'
    }
  }
})
