# カイテック 新HP（提案用）

## [▶ サンプルサイトを開く](https://oga-0923.github.io/kaitec-hp2/)

| 見たいページ | リンク |
|---|---|
| 事業 | [建物解体](https://oga-0923.github.io/kaitec-hp2/business-demolition.html) ・ [アスベスト除去](https://oga-0923.github.io/kaitec-hp2/business-asb.html) ・ [土木・外構・地盤改良](https://oga-0923.github.io/kaitec-hp2/business-cew.html) ・ [リサイクル](https://oga-0923.github.io/kaitec-hp2/business-recycling.html) ・ [廃棄物コンテナ（料金計算）](https://oga-0923.github.io/kaitec-hp2/business-container.html) |
| 会社 | [会社案内](https://oga-0923.github.io/kaitec-hp2/companyoverview.html) ・ [認証と環境](https://oga-0923.github.io/kaitec-hp2/certifications.html) ・ [お客様の声](https://oga-0923.github.io/kaitec-hp2/blog.html) ・ [採用](https://oga-0923.github.io/kaitec-hp2/kyujin.html) |
| 窓口 | [見積を頼む](https://oga-0923.github.io/kaitec-hp2/onlinequote.html) ・ [問い合わせ](https://oga-0923.github.io/kaitec-hp2/contact.html) |
| 外国語 | [English](https://oga-0923.github.io/kaitec-hp2/en/) ・ [简体中文](https://oga-0923.github.io/kaitec-hp2/zh/) ・ [Português](https://oga-0923.github.io/kaitec-hp2/pt/) ほか、サイト右上で11言語に切り替え |

提案用の試作です。公式サイトは [kaitec.tv](https://www.kaitec.tv/) です。フォームはまだ送信できません。

## このリポジトリについて

[kaitec.tv](https://www.kaitec.tv/) を置き換えるための新しいHP。現行サイトの全101ページと採用サイト4ページを調べて作った（2026-12-29）。12ページ × 11言語。

- `docs/` … 完成したサイト。`docs/index.html` を開くと見られる（手で編集しない）。提案用の公開先は https://oga-0923.github.io/kaitec-hp2/ で、`main` に push すると更新される
- `node build.mjs` … `data/` と `src/` から `docs/` を作り直す（外部パッケージ不要）
- `node test.mjs` … リンク、旧URLの行き先、訳し漏れの検査
- `config.mjs` … 公開前に変える設定
- `data/i18n/ja.txt` … 日本語の文章。`data/site.mjs` … 許可番号、拠点、価格、写真

## 旧ページと新ページの対応

| 旧 | 新 |
|---|---|
| `/` `/business-*`（5つ） `/onlinequote` `/contact` `/kyujin` `/blog` `/companyoverview` | 同じURLのまま |
| `/message` `/corporatephilosophy` `/office` | `/companyoverview` に統合 |
| `/取得認証認定` と下層、`/ｉｓｏ` `/sdgs` `/kenkokeiei2025` `/kenkoukikaku` | `/certifications` に統合 |
| `/recruit-entry`、社員インタビュー | `/kyujin` に統合（応募はエンゲージへ） |
| お客様のこえ 54件 | `/blog` の各項目（地域・工事・内容で絞り込める） |
| 事務所だより | 載せていない。`/blog#news` へ転送 |
| `/request`（従業員用、パスワード付き） | 移していない。フッターから現行ページへリンク |

転送は `docs/_redirects`（Cloudflare Pages / Netlify で301）と `docs/404.html`（その他のサーバー）に入っている。

## 公開前に必要なこと

1. カイテックの了承（社名、ロゴ、写真、社員の氏名と写真、アンケート用紙）
2. フォームの送信先を `FORM_ENDPOINT` に入れる。今は送信されない。プライバシーポリシーは現行サイトに見当たらないので用意する
3. 写真は現行サイト（Wix）の画像を参照している。**Wixを解約すると消える**ので、許可後に `node fetch-media.mjs` を実行し `LOCAL_MEDIA = true`
4. `/request` の従業員用フォームの移行先を決める。Wixを止めると使えなくなる
5. 代表メッセージは要約。原稿をもらって差し替える
6. 日本語以外の、母語話者による確認
7. `PROPOSAL = false`、`SITE_ROOT = '/'` にして再生成（帯と noindex が外れ、sitemap が出る）

## 現行サイトの記載で確認が必要な点

- 特別管理産業廃棄物の静岡県許可番号だけ末尾が `029789`。ほかはすべて `029798` で、誤記の可能性。新HPは現行の表記のまま
- 健康経営優良法人は、本サイトが2025、採用サイトが2026
- 「創業25年」とあるが、1989年創業なら2026年で37年。新HPは創業年だけを表示
- 年間件数は2019年の実績（木造約100、RC約80）。採用サイトには「年間350件以上となることも」とある
- コンテナは本サイトが3サイズ、採用サイトが6サイズ。価格は現行のままか
- 求人の「65才まで」は、年齢制限の例外に当たるか確認が必要なため新HPに載せていない。日給も最新か
- ISOは、認証一覧のページに45001の記載がない（ISOページにはある）
