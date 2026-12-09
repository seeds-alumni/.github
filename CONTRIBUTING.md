# 開発の決まり（SEEDS同窓会の全リポジトリ共通）

大阪大学SEEDSプログラム同窓会のシステム（seeds-alumni の各リポジトリ）で共通の、開発の進め方の決まりです。人も AI（Claude Code など）も同じ決まりで作業します。AI に向けた補足は [`docs/ai.md`](docs/ai.md) にあります。

リポジトリごとの決まり（技術・ドメイン・確認のコマンドなど）は、各リポジトリの `CLAUDE.md` と `README.md` にあります。システム全体の構成（ドメイン・Logto のアプリ・データ・Cloudflare の上限）の正は、seeds-alumni-idaas の `docs/architecture.md`（非公開）です。

## 1. リポジトリと既定のブランチ

| リポジトリ | 中身 | 既定のブランチ（PR の向き先） | 本番に出るまで |
|---|---|---|---|
| seeds-alumni-idaas | SEEDS-ID | develop | develop → main（main へのマージで本番。承認つき） |
| seeds-alumni-event-manager | イベント受付・管理システム | develop | 同上 |
| seeds-alumni-accounting | 会計システム | develop | 同上 |
| seeds-alumni-notes | SEEDS-NOTE | develop | 同上 |
| seeds-alumni-logto | Logto（IdP） | develop | develop → main（VPS が取り込む） |
| seeds-alumni-homepage | ホームページ | develop | develop → main（main から本番の Pages） |
| seeds-alumni-ui | 共通 UI | main | main へのマージで CDN（`/v1/`）。React の部品はタグ（`vX.Y.Z`） |
| seeds-alumni-totp-site | SEEDS-TOTP | main | main へのマージで本番・dev |

- 作業は作業ブランチ（`feat/…`・`fix/…`・`docs/…`・`chore/…` など）で行い、既定のブランチへ PR を出します。既定のブランチと main に直接 push しません
- develop → main の反映も PR で行います（タイトルの例：`chore: develop を main に反映`）

## 2. コミットメッセージと PR のタイトル（Conventional Commits）

形式は `種別: 説明` です。種別は英語、説明は日本語で書きます（2026-12-09 に決定）。

```text
fix: 受講記録の期を会員番号の期にする
feat(admin): 管理画面のヘッダーにサービスの切り替えを追加する
docs: コミットメッセージの決まりを追加
```

| 種別 | 使う場面 |
|---|---|
| `feat` | 機能の追加・変更（画面・API・メールなど、使う人から見える変更） |
| `fix` | 不具合の修正 |
| `docs` | 文書だけの変更（README・CLAUDE.md・docs/） |
| `refactor` | 動きを変えないコードの整理 |
| `test` | テストだけの追加・修正 |
| `perf` | 速さ・負荷の改善 |
| `style` | 書式だけの変更（動きも見た目も変わらない） |
| `build` | ビルド・依存の変更 |
| `ci` | GitHub Actions など CI・デプロイの設定 |
| `chore` | その他の雑務（設定・版の更新など） |
| `revert` | 取り消し |

- 範囲（`feat(admin):` の `admin`）は任意です。互換性のない変更は `feat!:` のように `!` を付けます
- 説明は「何をしたか」を短く書きます。末尾に句点は付けません。詳しいことはコミットの本文（2行目の空行の後）か PR の説明に書きます
- **PR の中のコミットも、マージで履歴に残ります。** PR のタイトルだけでなく、すべてのコミットを形式に合わせます。GitHub の画面で直接編集したときも、コミットメッセージを書き換えてから保存します（既定の「Update ○○」「Add files via upload」は CI で失敗します）
- Dependabot のコミットは `chore(deps): …`・`ci(deps): …` になるように、各リポジトリの `dependabot.yml` に `commit-message` を設定しています

## 3. PR

- 既定のブランチへ出します。テンプレート（[`pull_request_template.md`](pull_request_template.md)）の見出し（概要・変更点・確認・前提と注意）に沿って書きます
- ユーザー本人（GitHub の `massasnake`）を入れます。作成者が `massasnake` 本人ならアサイニー、ほかの人・Bot ならレビュアーです
- CI（各リポジトリの確認と、下の共通ルール）が成功してからマージします
- 先にほかのリポジトリのマージ・デプロイが必要なときは、「前提と注意」に書きます

## 4. 依存の更新（Dependabot）

- CI が成功していればマージします。失敗したら Dependabot の PR に手でコミットせず、`.github/dependabot.yml` を修正するか、別の PR で修正します（詳しくは seeds-alumni-idaas の `docs/dependencies.md`）
- 共通 UI（`@seeds-alumni/ui`）は Dependabot から除外し、手で版を上げます（Git のタグの新旧を取り違えるため）。上げ方は `npm install "@seeds-alumni/ui@github:seeds-alumni/seeds-alumni-ui#vX.Y.Z"`

## 5. 画面・文書・データ

- 画面の日本語（文体・ボタン・エラー・メール・用語）は共通 UI の [`docs/writing.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/writing.md) に従います。見た目は共通 UI の [`docs/catalog.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/catalog.md) から組み、インライン style・色の値の直書き・ブラウザの `alert()`・`confirm()`・`prompt()` は使いません
- Migration は追加だけです（既存のファイルは書き換えない）
- 秘密の情報（API キー・トークン・`.env`）と会員の個人情報（氏名・メールアドレス・会員番号など）を、コミット・PR・Issue・ログに書きません。Issue のテンプレートにも同じ注意を書いています

## 6. CI の共通ルール

各リポジトリの `.github/workflows/rules.yml`（[`workflow-templates/rules.yml`](workflow-templates/rules.yml) の写し）が、このリポジトリの [`.github/workflows/rules.yml`](.github/workflows/rules.yml) を呼び、PR で次を確認します。

| 確認 | 内容 |
|---|---|
| PR のタイトルとコミットメッセージ | Conventional Commits の形式か（`Merge …` と GitHub の取り消しのコミットは除く。develop → main の PR はタイトルだけ） |
| CLAUDE.md の共通ブロック | [`claude/common.md`](claude/common.md) と同じか（[`docs/ai.md`](docs/ai.md)） |

共通の確認を変更するときは、このリポジトリの PR で行います。main にマージした時点で、全リポジトリの次の PR から適用されます。
