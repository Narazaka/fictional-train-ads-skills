# 架空の車内広告制作スキル

ゲームや創作の街を走る電車に、乗客がふと読みたくなる広告を。`fictional-train-ads` は、広告主が何を売りたいかを考えるところから、屋号、コピー、写真の演出、組版、講評までを扱う日本語の [Agent Skill](https://agentskills.io/specification) です。

| 窓上のビール | 総合週刊誌 | 連続ドラマの番宣 |
|---|---|---|
| ![マツカネ麦酒](skills/fictional-train-ads/references/examples/ad-03.jpg) | ![週刊トピック](skills/fictional-train-ads/references/examples/ad-19.jpg) | ![元夫婦の台所](skills/fictional-train-ads/references/examples/ad-20.jpg) |

**[32点の作例と編集用SVG](skills/fictional-train-ads/references/examples.md)**　・　**[改稿前後の比較](skills/fictional-train-ads/references/judgment.md)**　・　**[スキル本文](skills/fictional-train-ads/SKILL.md)**

## たとえば、寿司の広告なら

| 二貫390円。食べてみたい | どの店で、何時まで食べられるか |
|---|---|
| ![商品と値札の案](skills/fictional-train-ads/references/examples/ad-23-before.jpg) | ![支店名や道順を入れた案](skills/fictional-train-ads/references/examples/ad-23.jpg) |

箸で持ち上げた中とろと値札はそのまま。行ってみたいと思ったときに知りたい支店名、駅の出口、徒歩分数、営業時間を下端に足しました。こんなふうに、すでに効いている部分を見つけて、次に何が足りないかを判断します。

## インストール

[skills CLI](https://github.com/vercel-labs/skills) を使う場合は次のコマンドで追加できます。

```sh
npx skills add Narazaka/fictional-train-ads-skills --skill fictional-train-ads
```

手動なら [skills/fictional-train-ads](skills/fictional-train-ads) をフォルダごと利用先にコピーしてください。[Codexの配置先](https://developers.openai.com/codex/skills/) はプロジェクト単位なら `.agents/skills/fictional-train-ads/`、ユーザー単位なら `~/.agents/skills/fictional-train-ads/` です。導入するスキルは1つです。

## 使い方

```text
$fictional-train-ads
駅前のパン屋の窓上広告を作ってください。夕方の帰宅客が対象です。
枠は横480×縦260 mm。屋号、紙面の全文、写真の撮り方から提案してください。
```

```text
$fictional-train-ads
添付した窓横広告を講評してください。遠くから最初に見える情報と、
近くで読むと足りない情報を分けて、残すところも教えてください。
```

- [企画と命名](skills/fictional-train-ads/references/planning.md)　その広告主が言うから効く言葉を探す
- [写真の発注と選定](skills/fictional-train-ads/references/photography.md)　実際の写真枠から構図を決める
- [編集と校正](skills/fictional-train-ads/references/production.md)　SVGからPNG、画像内包SVG、一覧、原稿テキストを出力する

紙広告26点、デジタルサイネージ6点、画像素材28点を収録しています。寸法と路線設定は作例用です。企画・講評は追加ソフトなしで使えます。付属の校正ツールにはNode.jsとsharpが必要です。画像生成サービス、フォント、外部の参考広告は同梱していません。

## 作例とライセンス

スキル、校正ツール、同梱の作例・画像素材を、公開者が権利を持つ範囲で [CC0 1.0 Universal](LICENSE) により提供します。[日本語の概要](https://creativecommons.org/publicdomain/zero/1.0/deed.ja)も参照してください。

作例は生成AIを用いた創作です。人物、商品、企業、施設、価格、記事、番組などは架空の設定で、実在の個人や団体による告知・推薦を表すものではありません。同名や類似の名称が存在する場合があります。第三者の商標権、肖像・プライバシー等に関する権利や、外部リンク先・依存パッケージの権利はCC0の対象に含めていません。
