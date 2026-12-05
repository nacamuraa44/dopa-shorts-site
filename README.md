# dopa-shorts-site

TikTok for Developers の審査で求められる、dopa-shorts の公開ページです（KAN-269）。
GitHub Pages（`main` の直下）で公開します。ビルドはなく、HTML・CSS・JS をそのまま置いています。

公開先: https://nacamuraa44.github.io/dopa-shorts-site/

| ファイル | 中身 |
|---|---|
| `index.html` | トップ。何をする道具か、動画が TikTok に届くまでの 5 段階、受け取る情報、質問、連絡先 |
| `terms.html` | 利用規約 |
| `privacy.html` | プライバシーポリシー |
| `404.html` | 見つからないページ |
| `style.css` / `site.js` | 見た目と、英語・日本語の切り替え |
| `favicon.svg` / `og.png` | アイコンと、共有されたときの画像 |
| `img/` | トップに載せた動画のコマ（漢字クイズ「山茶花」の回の問題と答え） |

- どのページも英語が本文で、日本語に切り替えられる（ブラウザの言語が日本語なら最初から日本語）。食い違ったら英語が優先、と各ページに書いてある。
- 規約・ポリシーには「削除の依頼から 30 日以内に消す」などの約束が書いてある。運用を変えたら、ここも直して「最終更新」の日付を変える。
- TikTok の URL の持ち主確認の署名ファイルは、TikTok の画面でダウンロードしてこの直下に置く。

本体のリポジトリ（`dopa-shorts`、非公開）の `info/tiktok-content-posting-api.md` に、審査の決まりと経緯があります。

## 書き方と見た目

本体のリポジトリのスキル `ai-smell`（`.claude/skills/ai-smell/`）に沿って作っている。

- 色は動画の画面から取った（和紙のような地、墨、紺、赤）。アクセントは紺の 1 色。グラデーションは使わない。
- 書体は BIZ UDPGothic（本文）と Zen Kaku Gothic New（見出し）。
- 文言は、何をするか・どこで人が見るかを、数字と固有名詞で書く。キャッチコピーは置かない。
