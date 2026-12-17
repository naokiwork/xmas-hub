#!/usr/bin/env bash
# クリスマスのおもちゃ箱：11サイトの公開状態をまとめて確かめる
# 使い方: bash tools/check.sh
set -u
BASE="naokiondawork.workers.dev"
APPS="xmas-hub xmas-tree xmas-card xmas-secret-santa xmas-snowman xmas-santa-route xmas-shared-tree xmas-advent xmas-present-drop xmas-handbell xmas-snowflake"
fail=0
printf '%-20s %-5s %-6s %-6s %-6s %-6s %s\n' "アプリ" "表示" "OGP" "画像" "アイコン" "manifest" "おもちゃ箱"
for app in $APPS; do
  url="https://$app.$BASE/"
  html=$(curl -s -m 20 "$url")
  code=$(curl -s -o /dev/null -w '%{http_code}' -m 20 "$url")
  og=$(printf '%s' "$html" | grep -o 'property="og:image" content="[^"]*"' | head -1 | cut -d'"' -f4)
  ogok=NG; case "$og" in https://*) ogok=OK;; esac
  imgok=NG; [ -n "$og" ] && [ "$(curl -s -o /dev/null -w '%{http_code}' -m 20 "$og")" = 200 ] && imgok=OK
  iconok=NG; [ "$(curl -s -o /dev/null -w '%{http_code}' -m 20 "${url}icons/apple-touch-icon.png")" = 200 ] && iconok=OK
  manok=NG; [ "$(curl -s -o /dev/null -w '%{http_code}' -m 20 "${url}manifest.webmanifest")" = 200 ] && manok=OK
  hub=OK; if [ "$app" != xmas-hub ]; then printf '%s' "$html" | grep -q 'xmas-hub' || hub=NG; fi
  printf '%-20s %-5s %-6s %-6s %-6s %-6s %s\n' "$app" "$code" "$ogok" "$imgok" "$iconok" "$manok" "$hub"
  for v in "$code" "$ogok" "$imgok" "$iconok" "$manok" "$hub"; do case "$v" in 200|OK) ;; *) fail=1;; esac; done
done
[ $fail = 0 ] && echo "すべてOK" || { echo "NG があります"; exit 1; }
