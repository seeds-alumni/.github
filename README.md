# seeds-alumni/.github

大阪大学SEEDSプログラム同窓会の GitHub（seeds-alumni）の、全リポジトリで共通の決まりと設定です。

| ファイル | 中身 |
|---|---|
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | 開発の決まり（ブランチ・コミット・PR・依存の更新・画面・秘密の情報・新しいシステムの立て方・CI の共通ルール） |
| [`docs/ai.md`](docs/ai.md) | AI（Claude Code など）と作業するときの決まりと、CLAUDE.md の書き方 |
| [`claude/common.md`](claude/common.md) | 各リポジトリの CLAUDE.md に写す共通ブロック（正本） |
| [`scripts/claude-common.mjs`](scripts/claude-common.mjs) | 共通ブロックの確認（`check`）と更新（`sync`） |
| [`.github/workflows/rules.yml`](.github/workflows/rules.yml) | 共通ルールの確認（各リポジトリの PR から呼ぶ） |
| [`workflow-templates/rules.yml`](workflow-templates/rules.yml) | 各リポジトリに置く、共通ルールを呼ぶワークフロー |
| [`pull_request_template.md`](pull_request_template.md) | PR のテンプレート（自前のテンプレートがないリポジトリで使われる） |
| [`ISSUE_TEMPLATE/`](ISSUE_TEMPLATE) | Issue のテンプレート（バグ報告・要望） |

このリポジトリは公開です（GitHub の仕組みで、組織の既定のテンプレートとして使うため）。秘密の情報・会員の情報・非公開のシステムの詳細（Logto のアプリの ID など）は書きません。それらは seeds-alumni-idaas の `docs/architecture.md`（非公開）にあります。

確認：`node --test tests/*.test.mjs`
