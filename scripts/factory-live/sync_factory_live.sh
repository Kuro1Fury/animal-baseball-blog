#!/usr/bin/env bash
# sync_factory_live.sh — 把脱敏后的 factory-live.json 准实时同步到阿里云公网博客。
#
# 沿用既有机型：root@8.155.146.140（河源 2C2G 国内镜像，博客 docroot 为 /srv/aba/blog/）。
# 不发明新凭证：走本机已有的 SSH 免密配置（~/.ssh + known_hosts）。
#
# 用法：
#   bash scripts/factory-live/sync_factory_live.sh              # 单次生成 + 推送 + 公网验 200
#   bash scripts/factory-live/sync_factory_live.sh --watch 30   # 每 30 秒循环同步（默认值）
#   bash scripts/factory-live/sync_factory_live.sh --watch      # 同上（缺省 30 秒）
#
# 可用环境变量覆盖（一般不需要改）：
#   FACTORY_LIVE_SSH_HOST    默认 root@8.155.146.140
#   FACTORY_LIVE_REMOTE_DIR  默认 /srv/aba/blog
#   FACTORY_LIVE_PUBLIC_URL  默认 http://8.155.146.140:8080/factory/factory-live.json
#
# 常驻后台（macOS launchd，可选，模板见同目录 plist.example）：
#   cp scripts/factory-live/com.kuro.factory-live-sync.plist.example \
#      ~/Library/LaunchAgents/com.kuro.factory-live-sync.plist
#   # 编辑 plist 里的 <string> 路径与 Interval 后：
#   launchctl load ~/Library/LaunchAgents/com.kuro.factory-live-sync.plist
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
COLLECTOR="$SCRIPT_DIR/collect_orca_factory_state.py"

SSH_HOST="${FACTORY_LIVE_SSH_HOST:-root@8.155.146.140}"
REMOTE_DIR="${FACTORY_LIVE_REMOTE_DIR:-/srv/aba/blog}"
PUBLIC_URL="${FACTORY_LIVE_PUBLIC_URL:-http://8.155.146.140:8080/factory/factory-live.json}"

WATCH=0
WATCH_SECS=30
for arg in "$@"; do
  case "$arg" in
    --watch) WATCH=1 ;;
    --once) WATCH=0 ;;
    --help|-h)
      sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'
      exit 0 ;;
    *) if [[ "$arg" =~ ^[0-9]+$ ]]; then WATCH_SECS="$arg"; fi ;;
  esac
done

TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/factory-live.XXXXXX")"
trap 'rm -rf "$TMP_DIR"' EXIT
LIVE_JSON="$TMP_DIR/factory-live.json"

push_once() {
  echo "[$(date '+%H:%M:%S')] 采集 orca 实时状态…"
  if ! python3 "$COLLECTOR" --out "$LIVE_JSON"; then
    echo "采集失败，跳过本次推送" >&2
    return 1
  fi
  if ! grep -q '"stations"' "$LIVE_JSON"; then
    echo "采集结果为空，跳过本次推送" >&2
    return 1
  fi
  size="$(wc -c < "$LIVE_JSON" | tr -d ' ')"
  echo "[$(date '+%H:%M:%S')] 推送 factory-live.json（${size} 字节）→ ${SSH_HOST}:${REMOTE_DIR}/"
  # 两处都放：根（/factory-live.json）与车间页同目录（/factory/factory-live.json），前端相对路径直接命中
  ssh -o BatchMode=yes -o LogLevel=ERROR "$SSH_HOST" "mkdir -p ${REMOTE_DIR}/factory"
  rsync -a -e "ssh -o BatchMode=yes -o LogLevel=ERROR" "$LIVE_JSON" "${SSH_HOST}:${REMOTE_DIR}/factory-live.json"
  rsync -a -e "ssh -o BatchMode=yes -o LogLevel=ERROR" "$LIVE_JSON" "${SSH_HOST}:${REMOTE_DIR}/factory/factory-live.json"

  echo -n "[$(date '+%H:%M:%S')] 公网核验 ${PUBLIC_URL} → "
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$PUBLIC_URL" || echo 000)"
  echo "HTTP ${code}"
  if [[ "$code" != "200" ]]; then
    echo "公网返回非 200，请检查 nginx 是否已放行 .json（默认应静态托管）" >&2
    return 1
  fi
}

if [[ "$WATCH" == "1" ]]; then
  echo "watch 模式：每 ${WATCH_SECS} 秒同步一次（Ctrl+C 停止）"
  while true; do
    push_once || true
    sleep "$WATCH_SECS"
  done
else
  push_once
fi
