#!/usr/bin/env node
// WCAG 2.2 contrast checks of the token pairs in use. No dependencies.
//
//   node scripts/contrast.mjs              every contrast.json in the repository
//   node scripts/contrast.mjs <file>...    only these
//   node scripts/contrast.mjs --quiet      failures and totals only
//
// A contrast.json sits next to a stylesheet and lists the pairs that stylesheet uses:
//   { "css": "core.css", "pairs": [["ink", "ground", "text"], ["edge", "face", "ui"]] }
// "text" needs 4.5:1 (1.4.3), "large" needs 3:1 (24px, or 18.66px bold), and "ui" needs 3:1
// (1.4.11: control borders, focus rings, parts of a figure). Each pair is measured in light and in dark.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const NEEDS = { text: 4.5, large: 3, ui: 3 };
const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const named = args.filter((arg) => !arg.startsWith('--'));

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') return [];
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(path);
    return entry.name === 'contrast.json' ? [path] : [];
  });
}

/** Reads `--name: #hex` and `--name: light-dark(#hex, #hex)`. Anything else is not a color token. */
function readTokens(css) {
  const tokens = new Map();
  const hex = '#[0-9a-fA-F]{6}';
  const pattern = new RegExp(`--([\\w-]+):\\s*(?:light-dark\\(\\s*(${hex})\\s*,\\s*(${hex})\\s*\\)|(${hex}))\\s*;`, 'g');
  for (const [, name, light, dark, both] of css.matchAll(pattern)) {
    if (tokens.has(name)) throw new Error(`--${name} is defined twice`);
    tokens.set(name, { light: light ?? both, dark: dark ?? both });
  }
  return tokens;
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const files = named.length ? named : listFiles(root);
if (files.length === 0) {
  console.error('contrast: no contrast.json found');
  process.exit(2);
}

let failures = 0;
let measured = 0;
for (const file of files) {
  const { css, pairs } = JSON.parse(readFileSync(file, 'utf8'));
  const tokens = readTokens(readFileSync(join(dirname(file), css), 'utf8'));
  console.log(relative(root, join(dirname(file), css)));
  for (const [front, back, kind] of pairs) {
    const need = NEEDS[kind];
    if (!need) throw new Error(`${file}: unknown kind "${kind}"`);
    for (const name of [front, back]) if (!tokens.has(name)) throw new Error(`${file}: no color token --${name}`);
    for (const theme of ['light', 'dark']) {
      const ratio = contrast(tokens.get(front)[theme], tokens.get(back)[theme]);
      const ok = ratio >= need;
      measured += 1;
      if (!ok) failures += 1;
      if (!ok || !quiet) {
        console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${ratio.toFixed(2).padStart(5)} (needs ${need})  ${theme.padEnd(5)}  ${front} on ${back}, ${kind}`);
      }
    }
  }
}
console.log(`contrast: ${measured} measured, ${failures} failed`);
process.exit(failures ? 1 : 0);
