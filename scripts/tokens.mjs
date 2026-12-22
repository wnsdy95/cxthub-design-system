#!/usr/bin/env node
// Generates tokens/tokens.json from tokens/tokens.css, the single source of truth. No dependencies.
//
//   node scripts/tokens.mjs           write tokens/tokens.json
//   node scripts/tokens.mjs --check   exit 1 when tokens/tokens.json differs from what tokens.css gives
//
// The JSON keeps the three layers and the references, in the shape of the W3C design tokens draft:
//   "color-panel": { "$type": "color", "$value": "{primitive.neutral.ref-neutral-100}",
//                    "$extensions": { "cxthub": { "dark": "{primitive.neutral.ref-neutral-800}",
//                                                 "resolved": { "light": "#ededec", "dark": "#393938" } } } }
// "$value" is the light theme's; "dark" is there only when the dark theme's differs. "resolved" is what a
// browser ends up with. A value redefined under prefers-reduced-motion is kept as "reducedMotion". A value
// that is more than one reference (a calc, a shadow) keeps its CSS, with the references in braces.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRIMITIVE, block, breakpoints, declarations, readTokens, resolve, stripComments } from './token-css.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cssPath = join(root, 'tokens', 'tokens.css');
const jsonPath = join(root, 'tokens', 'tokens.json');

// Semantic groups by prefix, longest first.
const SEMANTIC = [
  ['letter-spacing', 'type'], ['line-height', 'type'], ['font', 'type'],
  ['color', 'color'], ['status', 'status'], ['agent', 'agent'], ['heat', 'heat'], ['lane', 'lane'], ['graph', 'graph'],
  ['space', 'space'], ['size', 'size'], ['radius', 'radius'], ['border', 'border'], ['focus', 'focus'], ['shadow', 'shadow'],
  ['duration', 'motion'], ['delay', 'motion'], ['easing', 'motion'], ['z', 'z-index'], ['layout', 'layout'],
];
const COMPONENT = ['entry-card', 'button', 'field', 'check', 'switch', 'badge', 'menu', 'card', 'table', 'avatar', 'heatmap',
  'sheet', 'toast', 'scrollbar', 'divider', 'stepper', 'meter'];

function groupOf(layer, name) {
  if (layer === 'primitive') {
    if (!name.startsWith(PRIMITIVE)) throw new Error(`--${name} is in the primitive layer but does not start with --${PRIMITIVE}`);
    return name.slice(PRIMITIVE.length).split('-')[0];
  }
  const table = layer === 'semantic' ? SEMANTIC : COMPONENT.map((prefix) => [prefix, prefix]);
  for (const [prefix, group] of table) if (name === prefix || name.startsWith(prefix + '-')) return group;
  throw new Error(`--${name} has no known ${layer} group prefix`);
}

function typeOf(name, value) {
  if (/^(#|rgb)/.test(value)) return 'color';
  if (/^\d+(\.\d+)?ms$/.test(value)) return 'duration';
  if (/^cubic-bezier/.test(value)) return 'cubicBezier';
  if (/^-?\d+(\.\d+)?px$/.test(value)) return 'dimension';
  if (/font-(sans|mono)$|typeface/.test(name)) return 'fontFamily';
  if (/weight/.test(name) && /^\d+$/.test(value)) return 'fontWeight';
  if (/^\d+(\.\d+)?$/.test(value)) return 'number';
  return undefined;
}

export function build(cssText) {
  const { layers, all } = readTokens(cssText);
  const css = stripComments(cssText);
  const reduced = declarations(block(css.slice(css.indexOf('prefers-reduced-motion')), ':root') ?? '');
  for (const name of reduced.keys()) if (!all.has(name)) throw new Error(`reduced motion sets --${name}, which is not a token`);

  const path = new Map();
  for (const [layer, tokens] of Object.entries(layers)) for (const name of tokens.keys()) path.set(name, `${layer}.${groupOf(layer, name)}.${name}`);
  const alias = (value) => value.replace(/var\(--([\w-]+)\)/g, (_, ref) => {
    if (!path.has(ref)) throw new Error(`a token refers to --${ref}, which is not a token`);
    return `{${path.get(ref)}}`;
  });

  const out = {};
  for (const [layer, tokens] of Object.entries(layers)) {
    out[layer] = {};
    for (const [name, value] of tokens) {
      const pair = value.match(/^light-dark\((var\(--[\w-]+\)), (var\(--[\w-]+\))\)$/);
      const light = resolve(all, name, 'light');
      const dark = resolve(all, name, 'dark');
      const entry = {};
      const type = typeOf(name, light);
      if (type) entry.$type = type;
      entry.$value = alias(pair ? pair[1] : value);
      const extra = {};
      if (pair && pair[1] !== pair[2]) extra.dark = alias(pair[2]);
      if (layer !== 'primitive') extra.resolved = light === dark ? light : { light, dark };
      if (reduced.has(name)) extra.reducedMotion = alias(reduced.get(name));
      if (Object.keys(extra).length) entry.$extensions = { cxthub: extra };
      (out[layer][groupOf(layer, name)] ??= {})[name] = entry;
    }
  }

  const themes = [...css.matchAll(/:root\[data-theme="(\w+)"\]\s*\{\s*color-scheme:\s*(\w+)/g)].map(([, t, s]) => [t, s]);
  return {
    name: 'cxthub-design-system',
    version: 2,
    generated: 'Generated from tokens/tokens.css by scripts/tokens.mjs. Do not edit by hand.',
    layers: {
      primitive: 'Raw values, named by scale. Used only by the semantic layer.',
      semantic: 'What a value is for. The theme switches here. Use these first.',
      component: "A component's own knob, pointing at a semantic token.",
    },
    theme: {
      attribute: 'data-theme',
      on: 'html',
      values: Object.fromEntries([...themes, ['auto', 'prefers-color-scheme']]),
      default: 'auto',
      precedence: 'The attribute wins over prefers-color-scheme.',
    },
    breakpoint: breakpoints(cssText),
    ...out,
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
  const json = JSON.parse(text);
  for (const layer of ['primitive', 'semantic', 'component']) {
    const groups = Object.entries(json[layer]).map(([g, t]) => [g, Object.keys(t).length]);
    console.log(`tokens: ${layer} ${groups.reduce((n, [, c]) => n + c, 0)} (${groups.map(([g, c]) => `${g} ${c}`).join(', ')})`);
  }
}
