// Reads tokens/tokens.css (or any stylesheet of custom properties) and resolves its references. No dependencies.
// Shared by tokens.mjs, contrast.mjs and layers.mjs.

export const PRIMITIVE = 'ref-';

export function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/** The declarations of the first block whose selector is exactly `selector`, or null. */
export function block(css, selector) {
  const at = css.indexOf(selector + ' {');
  if (at < 0) return null;
  let depth = 0;
  for (let i = css.indexOf('{', at); i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}' && --depth === 0) return css.slice(css.indexOf('{', at) + 1, i);
  }
  throw new Error(`unclosed block: ${selector}`);
}

/** Map of name (without the two dashes) to value. A name given twice is an error. */
export function declarations(body) {
  const out = new Map();
  for (const [, name, value] of body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    if (out.has(name)) throw new Error(`--${name} is defined twice`);
    out.set(name, value.trim().replace(/\s+/g, ' '));
  }
  return out;
}

/** The layer headings in tokens.css ("1. PRIMITIVES", "2. SEMANTIC TOKENS", "3. COMPONENT TOKENS") give each token its layer. */
export function readTokens(cssText) {
  const start = cssText.indexOf(':root {');
  const at = ['1. PRIMITIVES', '2. SEMANTIC TOKENS', '3. COMPONENT TOKENS'].map((title) => cssText.indexOf(title, start));
  if (start < 0 || at.some((i) => i < 0)) throw new Error('tokens.css has no :root block with its three layers');
  const end = cssText.indexOf('\n}', at[2]);
  // Cut at the start of each heading's comment, so no part begins inside one.
  const cut = [...at.map((i) => cssText.lastIndexOf('/*', i)), end];
  const layers = {};
  const all = new Map();
  ['primitive', 'semantic', 'component'].forEach((layer, i) => {
    layers[layer] = declarations(stripComments(cssText.slice(cut[i], cut[i + 1])));
    for (const [name, value] of layers[layer]) {
      if (all.has(name)) throw new Error(`--${name} is defined twice`);
      all.set(name, value);
    }
  });
  return { layers, all };
}

export function references(value) {
  return [...value.matchAll(/var\(--([\w-]+)\)/g)].map(([, name]) => name);
}

/** Splits "a, b" at commas outside parentheses. */
function split(text) {
  const out = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '(') depth += 1;
    else if (text[i] === ')') depth -= 1;
    else if (text[i] === ',' && depth === 0) { out.push(text.slice(from, i)); from = i + 1; }
  }
  return [...out, text.slice(from)].map((part) => part.trim());
}

/** The value a browser would use in `theme` ("light" or "dark"): every var() followed, every light-dark() decided. */
export function resolve(all, name, theme, seen = []) {
  if (seen.includes(name)) throw new Error(`--${seen[0]} refers to itself: ${[...seen, name].join(' > ')}`);
  if (!all.has(name)) throw new Error(`--${seen.at(-1) ?? '?'} refers to --${name}, which is not a token`);
  let value = all.get(name);
  for (let at = value.indexOf('light-dark('); at >= 0; at = value.indexOf('light-dark(')) {
    let depth = 0;
    let end = at + 'light-dark'.length;
    do { if (value[end] === '(') depth += 1; if (value[end] === ')') depth -= 1; end += 1; } while (depth > 0);
    const [light, dark] = split(value.slice(at + 'light-dark('.length, end - 1));
    value = value.slice(0, at) + (theme === 'dark' ? dark : light) + value.slice(end);
  }
  return value.replace(/var\(--([\w-]+)\)/g, (_, ref) => resolve(all, ref, theme, [...seen, name]));
}

/** The breakpoints the header comment lists: name to { value, query }. */
export function breakpoints(cssText) {
  const out = {};
  for (const [, name, px, query] of cssText.slice(0, cssText.indexOf('*/')).matchAll(/^\s*breakpoint-([a-z]+):\s*(\d+px)\s*(@media \([^)]*\))?/gm)) {
    out[name] = query ? { value: px, query: query.slice('@media '.length) } : { value: px };
  }
  if (Object.keys(out).length === 0) throw new Error('tokens.css lists no breakpoints');
  return out;
}
