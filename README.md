# 🎁 クリスマスのおもちゃ箱

クリスマスに遊べる10の Web アプリをひとつにまとめたポータルページです。

| # | アプリ | URL |
|---|---|---|
| 1 | 🌟 わたしのクリスマスツリー | https://xmas-tree.naokiondawork.workers.dev/ |
| 2 | 💌 動くクリスマスカードメーカー | https://xmas-card.naokiondawork.workers.dev/ |
| 3 | 🎁 プレゼント交換くじ | https://xmas-secret-santa.naokiondawork.workers.dev/ |
| 4 | ⛄ 雪だるまころがし | https://xmas-snowman.naokiondawork.workers.dev/ |
| 5 | 🛷 今夜のサンタ便 | https://xmas-santa-route.naokiondawork.workers.dev/ |
| 6 | 🎄 みんなで飾る合同ツリー | https://xmas-shared-tree.naokiondawork.workers.dev/ |
| 7 | 🗓️ アドベントカレンダー | https://xmas-advent.naokiondawork.workers.dev/ |
| 8 | 🎯 プレゼント・ドロップ | https://xmas-present-drop.naokiondawork.workers.dev/ |
| 9 | 🔔 ハンドベル合奏 | https://xmas-handbell.naokiondawork.workers.dev/ |
| 10 | ❄️ 雪の結晶メーカー | https://xmas-snowflake.naokiondawork.workers.dev/ |

## できること

- 10のアプリをカードで一覧（「ひとりで」「みんなで」「毎日あそべる」で絞りこみ）
- 日付ごとに入れかわる「今日のおすすめ」
- クリスマスまでのカウントダウン（日本時間）

## しくみ

- HTML / CSS / JavaScript だけの静的サイト。アプリの一覧は `public/app.js` の `APPS`
- カード画像は各アプリのリンクプレビュー画像を縮小したもの（`public/img/`）
- `tools/og.html` … このページのリンクプレビュー画像 `public/og.png` の元

## デプロイ

Cloudflare ダッシュボード → Workers & Pages → Create → Import a repository でこのリポジトリを選んでデプロイ。
以後 `main` への push で自動デプロイされます。

## 公開状態のチェック

```bash
bash tools/check.sh
```

11サイトの表示・シェア画像（OGP）・ホーム画面アイコン・おもちゃ箱へのリンクをまとめて確かめます。
