# factory-live — /factory/ 车间实时看板脚本

把博客 `/factory/` 像素研发车间从静态快照升级为**双端活看板**：本机 5 秒纯实时 + 阿里云公网 30 秒准实时。

| 文件 | 作用 |
| --- | --- |
| `collect_orca_factory_state.py` | 直连本机 `orca` CLI（`bot work list` / `bot item list` / `worktree ps`），产出脱敏 `factory-live.json`（约 3 KB）。**不硬编码任何 Bot ID**，每次现查 Bot 列表。 |
| `serve_local_factory.py` | 本机看板服务（纯 Python 标准库），监听 `127.0.0.1:4399`，每 5 秒后台刷新 + 静态托管 VitePress dist。 |
| `sync_factory_live.sh` | 生成 JSON 并 rsync 到阿里云 `/srv/aba/blog/`（根与 `/factory/` 两处），`--watch 30` 循环同步并 curl 验 200。 |
| `com.kuro.factory-live-sync.plist.example` | macOS launchd 常驻同步模板（按需安装，默认不装）。 |

## 一键启动（本机 5 秒看板）

```bash
# 前台
python3 scripts/factory-live/serve_local_factory.py

# 后台
nohup python3 scripts/factory-live/serve_local_factory.py > /tmp/factory-live-server.log 2>&1 &

# 停止
pkill -f serve_local_factory.py
```

- 车间页面：<http://127.0.0.1:4399/factory/>（自动重定向到带 base 的路径）
- 实时 JSON：<http://127.0.0.1:4399/factory-live.json>
- 自测：`curl -s http://127.0.0.1:4399/factory-live.json | python3 -m json.tool`

## 阿里云公网准实时同步

```bash
# 单次（生成 → rsync → 公网 curl 验 200）
bash scripts/factory-live/sync_factory_live.sh

# 常驻循环（默认 30 秒）
bash scripts/factory-live/sync_factory_live.sh --watch 30
```

主机与路径沿用既有配置（`root@8.155.146.140`，docroot `/srv/aba/blog/`），SSH 走本机已有免密；可用
`FACTORY_LIVE_SSH_HOST` / `FACTORY_LIVE_REMOTE_DIR` / `FACTORY_LIVE_PUBLIC_URL` 环境变量覆盖。
常驻后台可选 launchd 模板（见上表），先确认单次推送验 200 后再考虑安装。

## 站点构建产物部署（一次性/随版更新）

```bash
# 前端组件有改动时：重新构建并整体镜像到阿里云（与既有部署路径一致）
npm run docs:build
rsync -a --delete \
  --exclude 'factory-live.json' --exclude 'factory/factory-live.json' \
  -e 'ssh -o BatchMode=yes' docs/.vitepress/dist/ root@8.155.146.140:/srv/aba/blog/
```

## 前端轮询规则（FactoryBoard.vue）

- 页面优先 fetch 相对路径 `factory-live.json?t=<时间戳>`（防缓存）；
- `localhost` / `127.0.0.1` 每 **5 秒**轮询，公网域名每 **30 秒**；
- 顶部胶囊：`● 实时直连 Orca (HH:MM:SS)` / `○ 静态快照`；
- 请求失败或 404 时**静默回退**静态基线 `docs/.vitepress/data/factory-state.js`，零控制台报错。

## 脱敏约定

`factory-live.json` 里只保留：模型名、简短任务标题、工位状态、统计数字与决策摘录。
本机绝对路径、IP/端口、隐藏目录路径、密钥类字样在采集脚本 `sanitize()` 中统一清洗。
