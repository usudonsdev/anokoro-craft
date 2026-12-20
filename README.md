# あのころクラフト 公式サイト

https://anokoro.kotobabench.com/ （GitHub Pages）

旧コンソール版マイクラの「あの頃」をテーマにした、非公式ファンサーバーのサイトです。
運営用の非公開リポジトリは `usudonsdev/anokoro-craft-server`。

## 手元で見る

```bash
python3 -m http.server 8765
```

http://localhost:8765 を開く。ビルドは不要（HTML・CSS・JS のみ）。

## 更新する

- 文言・サーバーアドレス・リンクは `config.js` だけ書き換えればよい
- サーバーが立ったら `config.js` の `server.ready` を `true` にする
- 開いている時間は `config.js` の `server.hours`。今のサーバーは決まった時間には開けず、入ろうとしたときに起動する（サーバー 0.7.0〜。`server/README.md`「開いている時間」）ので空にしてある（空なら「入ろうとしたときに起動する」説明を出す）。サーバー側で `WeekdayHours`・`WeekendHours` に時間を決めたら、ここにも書く
- `main` に push すると1〜2分で公開される

## og.png を作り直す

SNS で共有されたときの画像 `og.png`（1200×630）の元は `tools/og/og.html`。文言を変えたら、手元のサーバーを動かしたまま次を実行する（Playwright が要る）。

```bash
node tools/og/render.cjs
```

## 素材について

Mojang の素材（ロゴ・テクスチャ・フォント・音楽）は使っていない。背景・ボタン・BGM・効果音はすべて自作か、その場で生成している。

## サーバーの状態表示

サーバーは、入ろうとしたとき（アドレスを引いたとき）だけ起動する運用（`anokoro-craft-server` のサーバー 0.7.0）。状態を調べるサービス（api.mcsrvstat.us）もアドレスを引くので、調べるだけでサーバーが起動してしまう。そのため、ページを開いたときや定期的には調べない。調べるのは、参加の画面の「起動して状態を見る」を押したときだけ（押したあとは起動を待つため 30 秒おきに 4 分まで見る）。ページに自動でサーバーのアドレスを引くもの（状態の取得・`dns-prefetch` など）を足さないこと。
