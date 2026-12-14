# 開発の決まり（SEEDS同窓会の全リポジトリ共通）

大阪大学SEEDSプログラム同窓会のシステム（seeds-alumni の各リポジトリ）で共通の、開発の進め方の決まりです。人も AI（Claude Code など）も同じ決まりで作業します。AI に向けた補足は [`docs/ai.md`](docs/ai.md) にあります。

リポジトリごとの決まり（技術・ドメイン・確認のコマンドなど）は、各リポジトリの `CLAUDE.md` と `README.md` にあります。システム全体の構成（ドメイン・Logto のアプリ・データ・Cloudflare の上限）の正は、seeds-alumni-idaas の `docs/architecture.md`（非公開）です。

## 1. リポジトリと既定のブランチ

| リポジトリ | 中身 | 既定のブランチ（PR の向き先） | 本番に出るまで |
|---|---|---|---|
| seeds-alumni-idaas | SEEDS-ID | develop | develop → main（develop へのマージで dev、main へのマージで本番。Cloudflare の Workers Builds がデプロイする） |
| seeds-alumni-event-manager | イベント受付・管理システム | develop | 同上 |
| seeds-alumni-accounting | 会計システム | develop | 同上 |
| seeds-alumni-notes | SEEDS-NOTE | develop | 同上 |
| seeds-alumni-logto | Logto（IdP） | develop | develop → main（VPS が取り込む） |
| seeds-alumni-homepage | ホームページ | develop | develop → main（main から本番の Pages） |
| seeds-alumni-ui | 共通 UI | main | main へのマージで CDN（`/v1/`）。React の部品はタグ（`vX.Y.Z`） |
| seeds-alumni-totp-site | SEEDS-TOTP | develop | develop → main（develop から dev の Pages、main から本番の Pages） |
| seeds-alumni-template | 新しいシステムのテンプレート（7 章） | main | デプロイしない |

- 作業は作業ブランチ（`feat/…`・`fix/…`・`docs/…`・`chore/…` など）で行い、既定のブランチへ PR を出します。既定のブランチと main に直接 push しません
- develop → main の反映も PR で行います（タイトルの例：`chore: develop を main に反映`）。PR は develop から直接ではなく、develop の先頭から作った `release/YYYY-MM-DD` ブランチから出し、マージしたら release ブランチを消します。develop から直接出すと、Cloudflare の Bot が dev のデプロイの結果を PR にコメントし、PR を出した人に通知メールが届くためです（Workers Builds には止める設定がない）
- Cloudflare は develop と main だけをビルドします（Pages のプレビュー・Workers のプレビューのビルドは使わない。PR の確認は GitHub Actions）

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

## 6. 秘密の情報（secret）

値の正本は **Bitwarden Secrets Manager**（組織 seeds-alumni。2026-12-09 に決定）です。構成・名前の付け方・道具（`bws-seeds`）・台帳は seeds-alumni-idaas の `docs/bitwarden.md`（非公開）にあります。

- Worker・Pages の secret は、Bitwarden に入れてから `bws-seeds push` で反映します。`wrangler secret put` や Cloudflare の画面で直接入れません（Bitwarden を使えないときだけ。入れたら後で Bitwarden にも入れます）
- secret を増やす・やめる・名前を変えるときは、先に台帳（seeds-alumni-idaas の `scripts/bitwarden/manifest.tsv`）を直します
- dev と本番は別のプロジェクト（`dev`・`prod`）に置き、値も分けます
- Worker のデプロイ（Cloudflare の Workers Builds。2026-12-10 から）は secret を反映しません。値を変えたら、Bitwarden に入れてから `bws-seeds push` で反映します
- GitHub Actions で使う Cloudflare のトークンは Bitwarden から取り出します。GitHub の Secret `CLOUDFLARE_API_TOKEN` は置きません
- GitHub の Actions でしか使わず、Bitwarden を読まないもの（D1 のバックアップのトークン・GitHub App の秘密鍵など）は GitHub の Secret が正で、Bitwarden には置きません。失ったら・漏れたら作り直します
- GitHub Actions で Bitwarden を読むリポジトリ（SEEDS-DESK・環境の状況のページ）は、読み取りだけのトークンを Environment（`dev`・`production`）ごとに置きます。書き込めるトークンは GitHub に置きません
- 値は、リポジトリ・Issue・PR・ログ・チャットに書きません。扱うのは名前だけです

## 7. 新しいシステム（リポジトリ）を立てるとき

Cloudflare Workers のシステムは、テンプレートのリポジトリ **seeds-alumni-template**（非公開）から作ります。手順はその `docs/setup.md` にあり、下の 1〜8 をその順に行います。Workers でないもの（Pages・デスクトップのアプリなど）は、近い既存のリポジトリを手本にして、同じ 1〜8 をそろえます。

```bash
gh repo create seeds-alumni/seeds-alumni-<名前> --private --template seeds-alumni/seeds-alumni-template --clone
```

決まりや作り（共通 UI の版・CI・共通ブロックなど）を変えたら、テンプレートも直します。

1. **全体の構成に登録する**：seeds-alumni-idaas の `docs/architecture.md`（ドメイン・Logto のアプリ・Cron の数・Member API の `apps`・D1 と R2）。この `CONTRIBUTING.md` の 1 章の表にも足します
2. **CLAUDE.md**：[`docs/ai.md`](docs/ai.md) 2 章の形で作り、共通ブロックを `scripts/claude-common.mjs sync` で入れます。「このリポジトリの決まり」に既定のブランチと、secret の接頭辞・「secret の値の正本は Bitwarden」を書きます
3. **CI**：[`workflow-templates/rules.yml`](workflow-templates/rules.yml) を `.github/workflows/rules.yml` に写し、確認のコマンド（型・テスト・見た目のルール）の workflow を置きます。Dependabot は `commit-message` を設定し、共通 UI を除外します（4 章）
4. **secret**：6 章のとおり、台帳に行を足して `bws-seeds fill` → `push` で入れます（seeds-alumni-idaas の `docs/bitwarden.md` の「新しいシステムを足すとき」）。Logto のアプリ・M2M も `bws-seeds fill` で作ります
5. **GitHub と Cloudflare の設定**：既定のブランチを設定します。Worker のデプロイは Cloudflare の Workers Builds で、develop を dev の Worker、main を本番の Worker に連携します（手順はテンプレートの `docs/setup.md`）。GitHub Actions は PR の確認だけに使い、デプロイの workflow・Environment・Variable は作りません
6. **SEEDS-ID**：ログインに使うなら連携アプリ（`services`）と「利用するアプリ」を登録します
7. **環境の状況のページ**：seeds-alumni-status の `config/systems.json` に足します
8. **画面**：共通 UI（[`docs/catalog.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/catalog.md)・[`docs/writing.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/writing.md)）で組みます

## 8. CI の共通ルール

各リポジトリの `.github/workflows/rules.yml`（[`workflow-templates/rules.yml`](workflow-templates/rules.yml) の写し）が、このリポジトリの [`.github/workflows/rules.yml`](.github/workflows/rules.yml) を呼び、PR で次を確認します。PR のチェックの名前は「共通ルール」の 1 つだけです。その中の 2 つの step を順に行い、1 つ目が失敗しても 2 つ目まで行います（GitHub Actions はジョブごとに 1 分単位で切り上げて数えるので、ジョブを分けない）。

| step | 内容 |
|---|---|
| 1. PR のタイトルとコミットメッセージ | Conventional Commits の形式か（`Merge …` と GitHub の取り消しのコミットは除く。develop → main の PR（元のブランチが develop か `release/…`）はタイトルだけ） |
| 2. CLAUDE.md の共通ブロック | [`claude/common.md`](claude/common.md) と同じか（[`docs/ai.md`](docs/ai.md)） |

共通の確認を変更するときは、このリポジトリの PR で行います。main にマージした時点で、全リポジトリの次の PR から適用されます。
