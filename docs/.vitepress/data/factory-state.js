// 静态基线 for the /factory/ 研发车间看板（离线兜底）。
// 页面优先轮询 factory-live.json（本机 5s / 公网 30s 实时快照，见 scripts/factory-live/）；
// 拉取失败或 404 时静默回退到这里的静态数据，零报错。
// 每次博客同步更新时维护这里的基线（metrics、工位任务、排产、过审卡片）。
export const factoryState = {
  updatedAt: '2026-12-18 00:40',
  day: '2026.12.18　周五',
  live: true,
  metrics: [
    { label: '套件', value: '112/113', unit: '套' },
    { label: '字库', value: '1,427', unit: '码点' },
    { label: '动物', value: '14', unit: '只' },
    { label: '版本', value: '05c7306', unit: '' },
    { label: '状态', value: '留档候选', unit: '' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Codex', model: 'GPT 6.3 Astra', task: 'Wave 17 Batch 1 · 确定性修复 + 手感取证', bubble: 'Batch 1 进行中', state: 'working' },
    { id: 1, name: 'Sol', model: 'GPT 6.3 Astra', task: '待命 · 明天 Batch 2', bubble: '待命中', state: 'idle' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客同步 12-17 留档与 Wave 17 路线', bubble: '博客已更新', state: 'idle' },
    { id: 3, name: 'Hoshi', model: 'Gemini Neon', task: '回归统筹 · 接回编排权', bubble: '回归统筹中', state: 'dispatch' },
    { id: 4, name: '质检台', model: '跨模型独审', task: 'Batch 1 后 DeepSeek 独审', bubble: '', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Shiro', model: 'GPT', task: '已交接并退出常驻编排', bubble: '已交接', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Codex', model: 'GPT 6.3 Astra', task: 'Batch 1：正式比赛硬伤 + 教学/菜单确定性修复', progress: 30 },
    { id: 1, name: 'Codex', model: 'GPT 6.3 Astra', task: 'M08/S04/M07 手感逐帧取证', progress: 15 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客 12-17 留档与双站同步', progress: 100 }
  ],
  decision: {
    title: '🎯 下一节点',
    text: 'Batch 1 收口后，明天白天 Batch 2 实装 UI v3 与教学收口，并用真实 Metal 截图 / 短片远程验收',
    code: '12.18'
  },
  queue: [
    { no: '01', text: 'Batch 1 收口：M03/M11/M06/M01/M09 + QA01 + S03/S06/S07 + T01/T04/T05' },
    { no: '02', text: 'Batch 2：按定稿 v3 实装 UI 减压精修 + 教学收口 + 真机 Metal 媒体' },
    { no: '03', text: '手感数据调优、关键局面表现、4v4 验证' },
    { no: '04', text: '12.26 1.0 整版回归与发布（线上仍 v2-m6，当前未发布）' }
  ],
  done: [
    { wave: '4.5', title: '立体高度与犀牛零遮挡' },
    { wave: '4.6', title: '冰雪解耦与独立场地页' },
    { wave: '5', title: '主机界面、音效与热插拔' },
    { wave: '6', title: '动作精修与打包预演' },
    { wave: '6.5', title: '球场生机与 AI 博弈' },
    { wave: '7', title: '四池选人与教练棒教学关' },
    { wave: '7.5-A', title: 'Switch Pro 全面适配' },
    { wave: '7.5-B', title: '实体键帽与手柄图标库' },
    { wave: '8-A', title: '选人抓放与菜单对齐' },
    { wave: '8-B', title: '冰面物理与夹杀修复' },
    { wave: '8-C', title: '局内 HUD 极简收纳' },
    { wave: '8 留档', title: 'archive/w8-playtest-20261215' },
    { wave: '8.5', title: '6 项实机修复（75 套件全绿）' },
    { wave: '9-A', title: '14 动物过渡动画（Step 2）' },
    { wave: '9-B', title: '角落 HUD + 纯净 ABXY' },
    { wave: '10-A', title: '经典模式 4 环节引擎' },
    { wave: '10-B', title: 'GGST 6 课单人教学关' },
    { wave: '10-C', title: '1/4 圆弧表与抛物线传球' },
    { wave: '10-D', title: '经典音效与震动分级' },
    { wave: '10-E', title: '清理 15 worktree + 经典对战' },
    { wave: '11-A', title: '子弹时间运镜与平滑过渡' },
    { wave: '11-B', title: '14 动物多关节骨骼' },
    { wave: '11-C/D/E', title: '14 动物技能收官 + 单技能 HUD' },
    { wave: '11-F', title: '街霸 6 风格 28 关技能挑战' },
    { wave: '12-A', title: '常规经典与普通教学 6 项手感精修' },
    { wave: '12-B1', title: '统一键位与全引擎输入层' },
    { wave: '12-B2', title: '14 动物技能调整与夸张动画' },
    { wave: '12-C', title: '2D 守备双环、单球结算与教学升级' },
    { wave: '12-D', title: '28 关角色教学挂真实引擎' },
    { wave: '13-A', title: '离垒 + 真假牵制 + 2v2 进攻分工' },
    { wave: '13-B', title: '2v2 经典防守接力转传' },
    { wave: '13-C', title: '14 动物动作精修' },
    { wave: '14-A', title: '双模式活球回传 / 登板 / 回滚' },
    { wave: '12–14', title: '统一合流 7fa3b23（97 套件 / 130,726 检查）' },
    { wave: '12-16 留档', title: 'archive/w14-playtest-20261216（试玩基线）' },
    { wave: '15', title: '投球持球 / 握棒连贯性' },
    { wave: '16', title: '接球宽容 / 教学 / 正式比赛流程 + UI v3 定稿' },
    { wave: '17-A', title: 'Batch 1 确定性修复 + 手感取证（进行中）' },
    { wave: '12-17 留档', title: 'archive/w16-playtest-20261217（05c7306）' }
  ]
}
