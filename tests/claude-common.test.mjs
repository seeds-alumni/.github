// scripts/claude-common.mjs のテスト（node --test tests/*.test.mjs）
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const script = new URL('../scripts/claude-common.mjs', import.meta.url).pathname;
const block = readFileSync(new URL('../claude/common.md', import.meta.url), 'utf8').trimEnd();
const run = (mode, file) => spawnSync(process.execPath, [script, mode, file], { encoding: 'utf8' });
const tmp = (text) => {
  const file = join(mkdtempSync(join(tmpdir(), 'claude-common-')), 'CLAUDE.md');
  writeFileSync(file, text);
  return file;
};

test('共通ブロックがない CLAUDE.md は check が失敗し、sync で最初の「## 」の前に追加する', () => {
  const file = tmp('# CLAUDE.md — x\n\n説明\n\n## このリポジトリの決まり\n\n- a\n');
  assert.equal(run('check', file).status, 1);
  assert.equal(run('sync', file).status, 0);
  assert.equal(readFileSync(file, 'utf8'), `# CLAUDE.md — x\n\n説明\n\n${block}\n\n## このリポジトリの決まり\n\n- a\n`);
  assert.equal(run('check', file).status, 0);
});

test('共通ブロックが古いときは check が失敗し、sync で置き換える（前後は変更しない）', () => {
  const file = tmp('# t\n\n<!-- seeds-alumni-common:start（古い） -->\n- 古い決まり\n<!-- seeds-alumni-common:end -->\n\n## 固有\n');
  const r = run('check', file);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /正本/);
  execFileSync(process.execPath, [script, 'sync', file]);
  assert.equal(readFileSync(file, 'utf8'), `# t\n\n${block}\n\n## 固有\n`);
  assert.match(run('sync', file).stdout, /変更なし/);
});

test('終わりの印がないときはエラー', () => {
  const file = tmp('# t\n\n<!-- seeds-alumni-common:start -->\n- a\n');
  assert.notEqual(run('check', file).status, 0);
});
