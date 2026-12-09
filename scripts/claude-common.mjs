#!/usr/bin/env node
// 各リポジトリの CLAUDE.md の共通ブロック（claude/common.md の写し）を確認・更新する。依存なし（Node 18 以上）
//
//   node <このリポジトリ>/scripts/claude-common.mjs check [CLAUDE.md]   写しが正本と同じか（違えば終了コード 1）
//   node <このリポジトリ>/scripts/claude-common.mjs sync  [CLAUDE.md]   写しを正本に置き換える（無ければ最初の「## 」の前に追加）
//
// ブロックは <!-- seeds-alumni-common:start … --> から <!-- seeds-alumni-common:end --> まで（両方の行を含む）
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const START = '<!-- seeds-alumni-common:start';
const END = '<!-- seeds-alumni-common:end -->';
const [mode, target = 'CLAUDE.md'] = process.argv.slice(2);
const source = join(dirname(fileURLToPath(import.meta.url)), '..', 'claude', 'common.md');
const block = readFileSync(source, 'utf8').replace(/\r\n/g, '\n').trimEnd();

/** ファイルの中の共通ブロックの位置（行の番号。end は含む）。無ければ null */
function find(lines) {
  const s = lines.findIndex((l) => l.startsWith(START));
  if (s < 0) return null;
  const e = lines.findIndex((l, i) => i > s && l.trim() === END);
  if (e < 0) throw new Error(`${target}：共通ブロックの終わり（${END}）がありません`);
  return { s, e };
}

let text;
try {
  text = readFileSync(target, 'utf8').replace(/\r\n/g, '\n');
} catch {
  console.error(`${target} がありません`);
  process.exit(1);
}
const lines = text.split('\n');
const at = find(lines);

if (mode === 'check') {
  if (!at) {
    console.error(`${target} に共通ブロックがありません。seeds-alumni/.github の scripts/claude-common.mjs sync で追加してください`);
    process.exit(1);
  }
  const current = lines.slice(at.s, at.e + 1).join('\n');
  if (current !== block) {
    console.error(`${target} の共通ブロックが正本（seeds-alumni/.github の claude/common.md）と違います。`);
    console.error('seeds-alumni/.github を取得して、次を実行してください：node ../.github/scripts/claude-common.mjs sync CLAUDE.md');
    const a = current.split('\n');
    const b = block.split('\n');
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (a[i] !== b[i]) {
        console.error(`最初の違い（ブロックの ${i + 1} 行目）\n  いま：${a[i] ?? '（なし）'}\n  正本：${b[i] ?? '（なし）'}`);
        break;
      }
    }
    process.exit(1);
  }
  console.log(`${target}：共通ブロックは正本と同じです`);
} else if (mode === 'sync') {
  let out;
  if (at) {
    out = [...lines.slice(0, at.s), block, ...lines.slice(at.e + 1)];
  } else {
    const h = lines.findIndex((l) => l.startsWith('## '));
    out = h < 0 ? [...lines, '', block] : [...lines.slice(0, h), block, '', ...lines.slice(h)];
  }
  const next = out.join('\n');
  if (next === text) console.log(`${target}：変更なし`);
  else {
    writeFileSync(target, next);
    console.log(`${target}：共通ブロックを更新しました`);
  }
} else {
  console.error('使い方：node scripts/claude-common.mjs check|sync [CLAUDE.md]');
  process.exit(2);
}
