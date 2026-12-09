# CLAUDE.md — .github（seeds-alumni の共通の決まり）

seeds-alumni の全リポジトリで共通の決まり（`CONTRIBUTING.md`・`docs/ai.md`）、CLAUDE.md の共通ブロックの正本（`claude/common.md`）、共通ルールの CI（`.github/workflows/rules.yml`）、Issue・PR のテンプレート。中身の一覧は `README.md`。

## このリポジトリの決まり

- 既定のブランチは main（PR の向き先も main）
- **公開のリポジトリ**。秘密の情報・会員の情報・非公開のシステムの詳細（Logto のアプリの ID・内部の構成）を書かない（それらは seeds-alumni-idaas の `docs/architecture.md`）
- `claude/common.md` を変更したら、マージの後に全リポジトリの CLAUDE.md を `scripts/claude-common.mjs sync` で更新する PR を出す（`docs/ai.md` 3 章）
- `.github/workflows/rules.yml` は全リポジトリの PR で動く。変更したら、各リポジトリの PR が失敗しないか（既存の PR の形式も）考えてからマージする
- スクリプトは依存なしの Node（`scripts/`）。追加・変更したら `tests/` にテストを追加する

<!-- seeds-alumni-common:start（seeds-alumni/.github の claude/common.md の写し。ここを直接編集しない。更新は scripts/claude-common.mjs sync） -->
## SEEDS同窓会の全リポジトリの共通の決まり

正本は [seeds-alumni/.github](https://github.com/seeds-alumni/.github)（人向けは `CONTRIBUTING.md`、AI 向けは `docs/ai.md`）。CI（共通ルール）がこの写しと正本の一致を確認する。

- ユーザーとは日本語でやりとりする。画面・メール・エラーの文・文書も日本語
- **コミットメッセージと PR のタイトルは Conventional Commits**（`種別: 説明`。種別は英語の `feat`・`fix`・`docs`・`refactor`・`test`・`chore`・`ci`・`build`・`perf`・`style`・`revert`、説明は日本語。例：`fix: 受講記録の期を会員番号の期にする`）。PR の中のコミットもマージで履歴に残るので、すべて形式を守る（CI が確認する）
- 作業ブランチから、このリポジトリの既定のブランチ（develop か main。下の「このリポジトリの決まり」）へ PR を出す。既定のブランチ・main に直接 push しない
- 構築（実装）が終わったら PR を出し、ユーザー本人（GitHub の `massasnake`）を入れる：作成者が `massasnake` 本人ならアサイニー、ほかの人・Bot ならレビュアー。付けられなかったら、PR を出したうえでそう伝える
- 画面の日本語は共通 UI の [`docs/writing.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/writing.md)、見た目は [`docs/catalog.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/catalog.md) に従う。実装後は、変更した画面・メール・エラーの日本語をすべて読み直す
- インライン style・色の値の直書き・ブラウザの `alert()`・`confirm()`・`prompt()` は使わない
- Migration は追加だけ（既存のファイルを書き換えない）
- PR を出す前に、このリポジトリの確認のコマンド（下の「コマンド」）を通す。失敗したまま出さない。通らなかったもの・確認しなかったものは、そう書く
- 秘密の情報（API キー・トークン・`.env`）と会員の個人情報（氏名・メールアドレス・会員番号など）を、コミット・PR・Issue・ログに書かない
- **secret の値の正本は Bitwarden Secrets Manager**。Bitwarden に入れてから `bws-seeds push` で反映し、`wrangler secret put` で直接入れない。secret を増やす・やめるときは先に台帳を直す（`CONTRIBUTING.md` 6 章、seeds-alumni-idaas の `docs/bitwarden.md`）
- 新しいシステム（リポジトリ）を立てるときは `CONTRIBUTING.md` 7 章のとおりにそろえる
- 全体の構成（システム・ドメイン・Logto のアプリ・ポート・Cron の数・Member API の `apps`）の正は seeds-alumni-idaas の `docs/architecture.md`。複数のシステムにまたがる値を変更したら、そこも更新する
- この CLAUDE.md には「いま守ること」と入口だけを書く。決めた経緯は `docs/implementation.md` など、進み具合は Issue・README に置く
<!-- seeds-alumni-common:end -->

## コマンド

```bash
node --test tests/*.test.mjs                       # スクリプトのテスト
node scripts/claude-common.mjs check CLAUDE.md     # このファイルの共通ブロックの確認
```
