#!/usr/bin/env node
// Checks that raw values live only in the primitive layer of tokens/tokens.css, and that everything else uses
// semantic or component tokens. No dependencies.
//
//   node scripts/layers.mjs               tokens.css, SPEC.md, COVERAGE.md and the reference pages
//   node scripts/layers.mjs <file>...     only these pages, stylesheets or documents
//
// In tokens.css: a primitive (--ref-*) is a raw value and points at nothing; a semantic token points at a
// primitive or another semantic token; a component token points at a semantic one, never at a primitive and
// never with light-dark(); nothing but a primitive holds a raw value; every primitive is used.
// In a page or stylesheet: no primitive is named, every var() is a token or a local alias of one, and no
// style holds a raw color, size, duration, easing or weight. In SPEC.md and COVERAGE.md: no primitive, no
// raw color or duration, no px but a breakpoint's, every token named exists, and SPEC.md names every token.
//
// Not raw: 0, percentages, fr, viewport units, unitless numbers (opacity, flex, a grid line, a ratio), and
// a media query at a breakpoint that tokens.css lists. A drawing's geometry (SVG attributes) is not a style.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve as absolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRIMITIVE, breakpoints, readTokens, references, resolve, stripComments } from './token-css.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokensPath = join(root, 'tokens', 'tokens.css');
const pagesDir = join(root, 'explorations', '2026-12-juice', 'swiss');
const cssText = readFileSync(tokensPath, 'utf8');
const { layers, all } = readTokens(cssText);

const problems = [];
const report = (file, line, message) => problems.push(`${relative(root, file)}${line ? ':' + line : ''}  ${message}`);

const COLOR_WORDS = 'white|black|red|green|blue|yellow|orange|purple|pink|gray|grey|brown|cyan|magenta|silver|gold|navy|teal|maroon|lime|aqua|olive';
const RAW = [
  [/#[0-9a-f]{3,8}\b/i, 'color'],
  [/\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/i, 'color'],
  [new RegExp(`(?<![\\w-])(?:${COLOR_WORDS})(?![\\w-])`, 'i'), 'color'],
  [/(?<![\w.#-])-?(?!0(?:\.0+)?(?:px|m?s)\b)\d*\.?\d+(?:px|pt|em|rem|ch|ex|lh|rlh|cm|mm|in)\b/i, 'size'],
  [/(?<![\w.#-])(?!0m?s\b)\d*\.?\d+m?s\b/i, 'duration'],
  [/\bcubic-bezier\(|\bsteps\(|(?<![\w-])(?:ease|ease-in|ease-out|ease-in-out|linear)(?![\w-])/i, 'easing'],
];
function rawIn(value) {
  // Strings, urls and token names are not values.
  const bare = value.replace(/var\(--[\w-]+\)/g, 'x').replace(/"[^"]*"|'[^']*'/g, 'x').replace(/url\([^)]*\)/g, 'x');
  for (const [pattern, kind] of RAW) { const hit = bare.match(pattern); if (hit) return [kind, hit[0]]; }
  return null;
}

// ---- tokens.css ----
for (const [name, value] of layers.primitive) {
  if (!name.startsWith(PRIMITIVE)) report(tokensPath, 0, `--${name} is in the primitive layer without the --${PRIMITIVE} prefix`);
  if (/var\(|light-dark\(/.test(value)) report(tokensPath, 0, `--${name} is a primitive and must hold a raw value, not ${value}`);
}
const used = new Set();
for (const layer of ['semantic', 'component']) {
  for (const [name, value] of layers[layer]) {
    const raw = rawIn(value) ?? (/^-?[\d.]+$/.test(value) ? ['number', value] : null);
    if (raw) report(tokensPath, 0, `--${name} (${layer}) holds a raw ${raw[0]}, ${raw[1]}: point it at a primitive`);
    if (name.startsWith(PRIMITIVE)) report(tokensPath, 0, `--${name} is a primitive in the ${layer} layer`);
    for (const ref of references(value)) {
      used.add(ref);
      if (!all.has(ref)) report(tokensPath, 0, `--${name} refers to --${ref}, which is not a token`);
      if (layer === 'semantic' && layers.component.has(ref)) report(tokensPath, 0, `--${name} is semantic and points at the component token --${ref}`);
      if (layer === 'component' && ref.startsWith(PRIMITIVE)) report(tokensPath, 0, `--${name} is a component token and points at the primitive --${ref}`);
    }
    if (layer === 'component' && value.includes('light-dark(')) report(tokensPath, 0, `--${name} switches theme; only a semantic token may`);
    if (all.has(name)) for (const theme of ['light', 'dark']) try { resolve(all, name, theme); } catch (error) { report(tokensPath, 0, error.message); }
  }
}
for (const [, name] of cssText.slice(cssText.indexOf('prefers-reduced-motion: reduce) {')).matchAll(/var\(--([\w-]+)\)/g)) used.add(name);
for (const name of layers.primitive.keys()) if (!used.has(name)) report(tokensPath, 0, `--${name} is a primitive nothing uses`);
const byValue = new Map();
for (const [name, value] of layers.primitive) {
  const key = name.split('-')[1] + ' ' + value;
  if (byValue.has(key)) report(tokensPath, 0, `--${name} and --${byValue.get(key)} are the same value`); else byValue.set(key, name);
}

// ---- Pages and stylesheets ----
const widths = new Set();
for (const { value, query } of Object.values(breakpoints(cssText))) { widths.add(value); if (query) widths.add(query.match(/\d+px/)[0]); }
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

function checkStyles(file, text, from, css, locals) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
  for (const match of clean.matchAll(/@media([^{]*)\{/g)) {
    for (const [px] of match[1].matchAll(/\d+(?:\.\d+)?(?:px|em|rem)/g)) {
      if (!widths.has(px)) report(file, lineOf(text, from + match.index), `media query at ${px}, which is no breakpoint of tokens.css`);
    }
  }
  for (const match of clean.matchAll(/(?<=[{;]\s*)([\w-]+)\s*:\s*([^;{}]+)(?=[;}])/g)) checkValue(file, lineOf(text, from + match.index), match[1], match[2].trim(), locals);
}
function checkValue(file, line, property, value, locals) {
  const raw = rawIn(value);
  if (raw) report(file, line, `raw ${raw[0]} ${raw[1]} in ${property}: ${value}`);
  if (/^(font-weight|z-index)$/.test(property) && /^\d/.test(value) && value !== '0') report(file, line, `raw number in ${property}: ${value}`);
  if (property === 'line-height' && /^\d/.test(value) && value !== '0' && value !== '1') report(file, line, `raw number in line-height: ${value}`);
  // A var() with a fallback may name a property that only some elements set.
  for (const ref of references(value)) {
    if (!ref.startsWith(PRIMITIVE) && !all.has(ref) && !locals.has(ref)) report(file, line, `--${ref} is not a token`);
  }
}
const importedLocals = (dir) => {
  const names = new Set();
  for (const file of readdirSync(dir)) if (file.endsWith('.css')) for (const [, name] of stripComments(readFileSync(join(dir, file), 'utf8')).matchAll(/(?<=[{;]\s*)--([\w-]+)\s*:/g)) names.add(name);
  return names;
};

function checkPage(file) {
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(/--ref-[\w-]+/g)) report(file, lineOf(text, match.index), `names the primitive ${match[0]}`);
  const locals = importedLocals(dirname(file));
  for (const [, name] of stripComments(text).matchAll(/--([\w-]+)\s*:/g)) locals.add(name);
  for (const match of stripComments(text).matchAll(/--([\w-]+)\s*:\s*([^;}"]+)/g)) {
    // The one redefinition allowed: on an inverted row a lane takes its own -on-ink color, or plain ink.
    const inverted = match[1].startsWith('lane-') && [`var(--${match[1]}-on-ink)`, 'var(--color-ink)'].includes(match[2].trim());
    if (all.has(match[1]) && !inverted) report(file, 0, `redefines the token --${match[1]}`);
  }
  if (file.endsWith('.css')) { checkStyles(file, text, 0, text, locals); return; }
  for (const match of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) checkStyles(file, text, match.index, match[1].padStart(match[0].length, ' '), locals);
  const markup = text.replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/g, (part) => part.replace(/[^\n]/g, ' '));
  for (const match of markup.matchAll(/\sstyle="([^"]*)"/g)) {
    for (const part of match[1].split(';')) {
      const at = part.indexOf(':');
      if (at > 0) checkValue(file, lineOf(text, match.index), part.slice(0, at).trim(), part.slice(at + 1).trim(), locals);
    }
  }
  for (const match of markup.matchAll(/\s(fill|stroke|stop-color|flood-color|color|bgcolor)="([^"]*)"/g)) {
    if (!/^(none|currentColor|transparent|inherit|context-(fill|stroke)|url\(#[\w-]+\)|var\(--[\w-]+\))$/.test(match[2])) report(file, lineOf(text, match.index), `raw color in ${match[1]}="${match[2]}"`);
  }
}

// ---- Documents ----
function checkDocument(file) {
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(/--ref-\w[\w-]*/g)) report(file, lineOf(text, match.index), `names the primitive ${match[0]}`);
  for (const match of text.matchAll(/#[0-9a-f]{6}\b/gi)) report(file, lineOf(text, match.index), `raw color ${match[0]}`);
  for (const match of text.matchAll(/(?<![\w.])\d+(?:\.\d+)?\s?ms\b/g)) report(file, lineOf(text, match.index), `raw duration ${match[0]}`);
  for (const match of text.matchAll(/(?<![\w.])(\d+(?:\.\d+)?)\s?px\b/g)) {
    if (!widths.has(match[1] + 'px') && match[1] !== '375') report(file, lineOf(text, match.index), `raw size ${match[0]}`);
  }
  const names = new Set();
  for (const match of text.matchAll(/`--([\w-]+?)(-?\*|)`/g)) {
    const [, name, star] = match;
    if (name + '-' === PRIMITIVE || name === 'ref') continue;
    const hits = star ? [...all.keys()].filter((token) => token.startsWith(name)) : all.has(name) ? [name] : [];
    if (hits.length === 0) report(file, lineOf(text, match.index), `--${name}${star} is not a token`);
    if (!star) names.add(name);
  }
  return names;
}

// COVERAGE.md: no empty cell, every link leads somewhere, every section number exists in SPEC.md.
function checkCoverage(file) {
  const text = readFileSync(file, 'utf8');
  const sections = new Set([...readFileSync(join(dirname(file), 'SPEC.md'), 'utf8').matchAll(/^## (\d+)\./gm)].map((match) => match[1]));
  text.split('\n').forEach((row, index) => {
    if (!row.startsWith('|') || /^\|[-|\s]+\|$/.test(row)) return;
    const cells = row.slice(1, -1).split('|').map((cell) => cell.trim());
    cells.forEach((cell, at) => { if (cell === '') report(file, index + 1, `cell ${at + 1} is empty`); });
    // The section cell is the one that holds only numbers, with or without "as <kind>" before them.
    for (const cell of cells) {
      if (!/^(as `\w+` \()?\d+(, \d+)*\)?$/.test(cell)) continue;
      for (const [number] of cell.matchAll(/\d+/g)) if (!sections.has(number)) report(file, index + 1, `SPEC.md has no section ${number}`);
    }
  });
  for (const match of text.matchAll(/\]\(([^)#]+)(?:#([\w-]+))?\)/g)) {
    const target = join(dirname(file), match[1]);
    if (!existsSync(target)) report(file, lineOf(text, match.index), `${match[1]} does not exist`);
    else if (match[2] && !readFileSync(target, 'utf8').includes(` id="${match[2]}"`)) report(file, lineOf(text, match.index), `${match[1]} has no #${match[2]}`);
  }
}

const args = process.argv.slice(2).map((arg) => absolute(arg));
const files = args.length ? args : [
  ...readdirSync(pagesDir).filter((name) => /\.(html|css)$/.test(name)).map((name) => join(pagesDir, name)),
  join(root, 'components', 'SPEC.md'), join(root, 'components', 'COVERAGE.md'),
];
for (const file of files) {
  if (!file.endsWith('.md')) { checkPage(file); continue; }
  if (!existsSync(file)) { report(file, 0, 'does not exist'); continue; }
  const named = checkDocument(file);
  if (file.endsWith('COVERAGE.md')) checkCoverage(file);
  if (file.endsWith('SPEC.md')) for (const layer of ['semantic', 'component']) for (const name of layers[layer].keys()) if (!named.has(name)) report(file, 0, `does not name --${name} (${layer})`);
}

const LIMIT = 60;
for (const line of problems.slice(0, LIMIT)) console.log(line);
if (problems.length > LIMIT) console.log(`... and ${problems.length - LIMIT} more`);
console.log(`layers: ${files.length + 1} files, ${problems.length} problem${problems.length === 1 ? '' : 's'}`);
process.exit(problems.length ? 1 : 0);
