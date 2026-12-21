#!/usr/bin/env node
// Generates tokens/tokens.json from tokens/tokens.css, the single source of truth. No dependencies.
//
//   node scripts/tokens.mjs           write tokens/tokens.json
//   node scripts/tokens.mjs --check   exit 1 when tokens/tokens.json differs from what tokens.css gives
//
// Every custom property in the first :root block becomes a token, grouped by its prefix. A color written
// as light-dark(a, b) gives { "light": a, "dark": b }; a color in both themes gives the same pair. A value
// redefined under prefers-reduced-motion is kept as "reducedMotion". The breakpoints listed in the header
// comment ("breakpoint-<name>: <px>") become the "breakpoint" group.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cssPath = join(root, 'tokens', 'tokens.css');
const jsonPath = join(root, 'tokens', 'tokens.json');

// Longest prefix first, so "line-height" is not read as another group.
const GROUPS = [
  ['letter-spacing', 'type'], ['line-height', 'type'], ['font', 'type'],
  ['color', 'color'], ['status', 'status'], ['agent', 'agent'], ['lane', 'lane'], ['graph', 'graph'],
  ['space', 'space'], ['radius', 'radius'], ['border', 'border'], ['focus', 'focus'], ['shadow', 'shadow'],
  ['duration', 'motion'], ['easing', 'motion'], ['z', 'z-index'], ['layout', 'layout'],
];

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/** The declarations of the first block whose selector is exactly `selector`. */
function block(css, selector) {
  const at = css.indexOf(selector + ' {');
  if (at < 0) return null;
  let depth = 0;
  for (let i = css.indexOf('{', at); i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}' && --depth === 0) return css.slice(css.indexOf('{', at) + 1, i);
  }
  throw new Error(`unclosed block: ${selector}`);
}

function declarations(body) {
  const out = new Map();
  for (const match of body.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    const [, name, value] = match;
    if (out.has(name)) throw new Error(`--${name} is defined twice`);
    out.set(name, value.trim().replace(/\s+/g, ' '));
  }
  return out;
}

function groupOf(name) {
  for (const [prefix, group] of GROUPS) if (name === prefix || name.startsWith(prefix + '-')) return group;
  throw new Error(`--${name} has no known group prefix`);
}

const HEX = /^#[0-9a-f]{6}$/i;
function describe(value) {
  const pair = value.match(/^light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)$/i);
  if (pair) return { light: pair[1].toLowerCase(), dark: pair[2].toLowerCase() };
  if (HEX.test(value)) return { light: value.toLowerCase(), dark: value.toLowerCase() };
  const ref = value.match(/^var\(--([a-z0-9-]+)\)$/);
  if (ref) return { ref: ref[1] };
  return { value };
}

export function build(cssText) {
  const header = cssText.slice(0, cssText.indexOf('*/'));
  const css = stripComments(cssText);
  const rootBody = block(css, ':root');
  if (!rootBody) throw new Error('tokens.css has no :root block');
  const tokens = declarations(rootBody);
  const reduced = declarations(block(css.slice(css.indexOf('prefers-reduced-motion')), ':root') ?? '');

  const groups = {};
  for (const [name, value] of tokens) {
    const entry = describe(value);
    if (entry.ref && !tokens.has(entry.ref)) throw new Error(`--${name} refers to --${entry.ref}, which is not a token`);
    if (reduced.has(name)) entry.reducedMotion = reduced.get(name);
    (groups[groupOf(name)] ??= {})[name] = entry;
  }
  for (const name of reduced.keys()) if (!tokens.has(name)) throw new Error(`reduced motion sets --${name}, which is not a token`);

  const breakpoint = {};
  for (const [, name, px, query] of header.matchAll(/^\s*breakpoint-([a-z]+):\s*(\d+px)\s*(@media \([^)]*\))?/gm)) {
    breakpoint[name] = query ? { value: px, query: query.slice('@media '.length) } : { value: px };
  }
  if (Object.keys(breakpoint).length === 0) throw new Error('tokens.css lists no breakpoints');

  const themes = [...css.matchAll(/:root\[data-theme="(\w+)"\]\s*\{\s*color-scheme:\s*(\w+)/g)].map(([, t, s]) => [t, s]);
  return {
    name: 'cxthub-design-system',
    version: 1,
    generated: 'Generated from tokens/tokens.css by scripts/tokens.mjs. Do not edit by hand.',
    theme: {
      attribute: 'data-theme',
      on: 'html',
      values: Object.fromEntries([...themes, ['auto', 'prefers-color-scheme']]),
      default: 'auto',
      precedence: 'The attribute wins over prefers-color-scheme.',
    },
    breakpoint,
    tokens: groups,
  };
}

const text = JSON.stringify(build(readFileSync(cssPath, 'utf8')), null, 2) + '\n';
if (process.argv.includes('--check')) {
  let current = '';
  try { current = readFileSync(jsonPath, 'utf8'); } catch { /* missing counts as different */ }
  if (current !== text) {
    console.error('tokens: tokens/tokens.json differs from tokens/tokens.css; run node scripts/tokens.mjs');
    process.exit(1);
  }
  console.log('tokens: tokens.json matches tokens.css');
} else {
  writeFileSync(jsonPath, text);
  const groups = JSON.parse(text).tokens;
  console.log('tokens: wrote tokens/tokens.json:', Object.entries(groups).map(([g, t]) => `${g} ${Object.keys(t).length}`).join(', '));
}
