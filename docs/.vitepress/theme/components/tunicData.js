export const animals = [
  { id: 'bear', name: '熊', en: 'Bear', pos: '3B', role: '力量强肩', skill: '强力蓄力 / 激光直传', desc: '蓄力重炮：挥棒力量 ×1.35、传球速度 ×1.7；三垒 27m/s 激光直传一垒。守备没有主动键。' },
  { id: 'owl', name: '猫头鹰', en: 'Owl', pos: 'P', role: '精准控球', skill: '静谧曲球 / 展翼拦截', desc: '曲球中途横移 1.15m 破坏打者时机；控球 0.94，最大散布仅 0.047m，敢压边角。' },
  { id: 'cheetah', name: '猎豹', en: 'Cheetah', pos: 'RF', role: '极速盗垒', skill: '极速冲刺 / 盗垒', desc: '全员最快速度，垒上按 Y 起跑盗垒；右外野追球与跑垒压迫首选。' },
  { id: 'spider', name: '蜘蛛', en: 'Spider', pos: 'C', role: '近距织网', skill: '织网拦截', desc: '2.6m 内接球 ×1.85 水平 / ×1.4 垂直；接网后 0.03s 秒传，捕手近距核心。' },
  { id: 'gibbon', name: '长臂猿', en: 'Gibbon', pos: 'P', role: '火球高散布', skill: '长臂火球 / 猿臂长捞', desc: '火球进垒 0.60s（普通 0.75s），抢打者反应时间；控球 0.42，别每球压角。' },
  { id: 'crocodile', name: '鳄鱼', en: 'Crocodile', pos: '1B', role: '低球克星', skill: '横向扑挡', desc: '低球（球高 ≤0.85m）接球 ×2.3 水平扑挡，一垒低球机器；高飞不追。' },
  { id: 'monkey', name: '猴子', en: 'Monkey', pos: '2B', role: '稳健全能', skill: '稳健全能（被动）', desc: '被动容错：挥棒误差 ×0.85、选球宽限 +0.045s、转传 0.035s，新手首选。' },
  { id: 'lizard', name: '走蜥', en: 'Lizard', pos: 'SS', role: '极速游击', skill: '极速冲刺', desc: '守备与跑垒位移 ×2.8；游击覆盖范围与垒上冲垒速度都最夸张。' },
  { id: 'mole', name: '鼹鼠', en: 'Mole', pos: 'LF', role: '钻地低球', skill: '钻地突进', desc: '潜行位移 ×2.6，低球（≤1.1m）接球 ×1.9；高于 1.1m 的球完全接不到。' },
  { id: 'eagle', name: '老鹰', en: 'Eagle', pos: 'CF', role: '高空俯冲', skill: '高空俯冲', desc: '高球（≥1.5m）接球 ×1.7 / ×1.45、位移 ×2.2；外野高飞第一选择，地滚不参与选位。' },
  { id: 'stoat', name: '雪鼬', en: 'Stoat', pos: 'RF', role: '边线快马', skill: '冰原滑跃', desc: '雪地不减速；位移 ×2.5、速度 8.8，右外边线追击好手。' },
  { id: 'penguin', name: '企鹅', en: 'Penguin', pos: 'P', role: '变化球手', skill: '滑行变速球', desc: '高控球投手；滑行变速球让打者节奏错位，雨雪与冰面不减速。' },
  { id: 'kangaroo', name: '袋鼠', en: 'Kangaroo', pos: 'CF', role: '弹簧大跳', skill: '蹬墙抄截', desc: '弹簧大跳收高球；贴墙可蹬墙抄截准全垒打，代表 6 球场的护墙答案。' },
  { id: 'rhino', name: '犀牛', en: 'Rhino', pos: '1B', role: '重装重炮', skill: '重装轰击', desc: '全员最高力量，重装轰击压低弹道穿透；守备铁角吃球，一垒重炮手。' }
]

export const stadiums = [
  { id: 'classic', name: '晴空公园', en: 'Classic Park', tag: '经典草地', theme: '经典草地与暖阳红土，全垒打探照灯 + 纸屑彩带庆典。', tip: '最标准的棒球节奏；适合第一次上手与练习投打。' },
  { id: 'forest_boulder', name: '林间巨石', en: 'Forest & Boulder', tag: '随机巨石', theme: '随机巨石与灌木丛折线弹跳，折纸松林与古树环绕。', tip: '球落地会随机变线；外野追球要提前绕开巨石。' },
  { id: 'snow_glacier', name: '雪地冰川', en: 'Snow Glacier', tag: '冰面物理', theme: '≥58% 镜面冰区高速滑行，雪松、木梁雪棚与灯塔。', tip: '冰上刹车更远、滚球更快；企鹅与雪鼬在雪地不减速。' },
  { id: 'harbor', name: '星港湾', en: 'Harbor Splash Park', tag: '夜赛海港', theme: '海港夜景与帆船，落海本垒打触发巨型水柱和港湾烟花。', tip: '可选黄昏；长打落水时记得看 Splash Hit 大场面。' },
  { id: 'sakura', name: '樱岚山谷', en: 'Sakura Valley', tag: '樱吹雪', theme: '粉色樱花、鸟居与远山，全垒打卷起漫天樱吹雪。', tip: '可选黄昏；高飞球在樱花背景里需要习惯一下落点。' },
  { id: 'cloudtop', name: '云海天际', en: 'Cloudtop Sunrise Park', tag: '彩虹云海', theme: '云海热气球与彩虹弧，浮空球场专属灯塔光照。', tip: '最轻飘的高空氛围；把长打打成本垒打特别有仪式感。' }
]

export const modes = [
  { id: 'regular', name: '常规对战', en: 'Standard Match', img: '/images/review/preview-w22-r2-05-liveball.jpg', full: '/images/review/w22_r2_05_live_ball.png', desc: '3 局快战或 9 局完整；经典 / 现代逐席切换，最多 4v4 8 席本地同屏。' },
  { id: 'championship_cup', name: '冠军杯', en: 'Championship Cup', img: '/images/metal/modes/championship_cup.png', full: '/images/metal/modes/championship_cup.png', desc: '3 轮杯赛 + 3D 金杯颁奖台，夺冠计入成就与战绩。' },
  { id: 'homerun_derby', name: '本垒打大赛', en: 'Home Run Derby', img: '/images/metal/modes/homerun_derby.png', full: '/images/metal/modes/homerun_derby.png', desc: '60 秒计时、黄金球 ×2、三靶命中，适合刷最远距离与最高初速。' },
  { id: 'clutch_scenarios', name: '绝境挑战', en: 'Clutch Scenarios', img: '/images/metal/modes/clutch_scenarios.png', full: '/images/metal/modes/clutch_scenarios.png', desc: '10 关高压名局，120ms 原地重试，把关键球打成名场面。' }
]
export const crafts = [
  { id: 'blind', tag: '单屏防窥', title: '单屏盲选，防听音辨位', text: '盲选球种全档位共用同一中性短音，光标到顶到底则彻底静音——不靠震动、不靠声音停没停泄密；2v2 / 4v4 用「位置集」统一攻守归属与四色光环，空位 AI 补位。', img: '/images/t25/portraits/home/owl.png' },
  { id: 'edge', tag: '公平判定', title: '真实球缘好球带 + 缩半径补偿', text: '好坏球按球的边缘判定，擦到边也算好球；好球带四边各内缩 1 个球半径作为补偿，视觉框与判定框严丝合缝，手感公平直观。', img: '/images/t25/portraits/home/spider.png' },
  { id: 'squad', tag: '大乱斗选人', title: 'Squad Strike 同步发筹码', text: '同队玩家逐位自由落点抢筹码，守备与打席按位置集归属统一；空位由 AI 补位，2v2 垒上有人时一人控打者、一人控领先跑者。', img: '/images/t25/portraits/home/monkey.png' },
  { id: 'arc', tag: '经典手感', title: '贴身 1/4 圆弧 + 待击区真人热身', text: '经典四阶段蓄力表贴身跟随角色、不挡投打视野；2v2 下一棒真人站在待击区可实时试挥热身，把等待也变成节奏。', img: '/images/t25/portraits/home/bear.png' },
  { id: 'diamond', tag: '操作统一', title: '四垒物理菱形 + 3D 抛物线选垒', text: 'Switch Pro 四垒按物理方位映射：A 一垒 / X 二垒 / Y 三垒 / B 本垒；现代活球选垒出 3D 滚动抛物线虚线；活球自主跑垒、R 回传 / 踩丘登板，保留回滚开关。', img: '/images/t25/portraits/home/cheetah.png' },
  { id: 'mixed', tag: '双模式混编', title: '经典 × 现代，同场无痛混编', text: '选人与棒次页按席位独立切换经典 / 现代；同一局两种操作并行，经典 ZL→ZR 拿上限，现代一键直觉低门槛，朋友怎么顺手怎么来。', img: '/images/t25/emblems/medal_gold.png' },
  { id: 'world', tag: '身体即机制', title: '14 动物差异 × 隐藏球场互动', text: '企鹅冰面免滑、雪鼬雪地不减速；星港湾落海触发 Splash Hit 水柱与港湾烟花、樱岚卷起樱吹雪、袋鼠墙顶抢接、鼹鼠钻地接球、老鹰高空俯冲。', img: '/images/t25/portraits/home/penguin.png' },
  { id: 'show', tag: '视听演绎', title: 'G2 V5 玻璃大字 + 动物声景', text: 'G2 V5 斜切透明玻璃大字配三段斜滑入场；42 条动物萌声、174 条动态解说与任天堂风自适应 BGM 随局势切换，本垒打还有探照灯与彩带。', img: '/images/t25/emblems/crest_wall_rob.png' }
]
