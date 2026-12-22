#!/usr/bin/env node
// Builds CXTHub's e-mails from the frame (emails/layout.html) and the words (emails/emails.json). No dependencies.
//
//   node scripts/emails.mjs            write emails/templates/ and emails/samples/, an .html and a .txt for each e-mail
//   node scripts/emails.mjs --check    exit 1 when a file is out of date or breaks a rule of emails/README.md
//
// A template keeps {{name}} where the server fills in a value; a sample holds invented values and takes the logo from
// this folder. In layout.html a slot is [[slot]] and a part stands between <!-- part: x --> and <!-- /part -->.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readTokens, resolve } from './token-css.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'emails');
const check = process.argv.includes('--check');
const ORIGIN = 'https://cxthub.io';
const LIMIT = 60 * 1024;

const layout = readFileSync(join(dir, 'layout.html'), 'utf8');
const { values, emails } = JSON.parse(readFileSync(join(dir, 'emails.json'), 'utf8'));
const frame = layout.slice(0, layout.indexOf('</html>') + 8);
const parts = Object.fromEntries([...layout.matchAll(/<!-- part: ([\w-]+) -->\n([\s\S]*?)\n<!-- \/part -->/g)].map((m) => [m[1], m[2]]));

const fill = (text, slots) => text.replace(/\[\[([\w-]+)\]\]/g, (all, name) => { if (!(name in slots)) throw new Error(`no value for ${all}`); return slots[name]; });
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const put = (text, sample) => (sample ? text.replace(/\{\{(\w+)\}\}/g, (all, name) => { if (!(name in sample)) throw new Error(`no sample for ${all}`); return sample[name]; }) : text);
const address = (path) => (path.startsWith('/') ? ORIGIN + path : path);
// [words](/path) in a text is a link; in the plain text the address follows the words.
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function html(mail, sample) {
  const t = (text) => escape(put(text, sample));
  const rich = (text) => t(text).replace(LINK, (_, label, path) => fill(parts.link, { label, url: address(path) }));
  const rows = [];
  rows.push(mail.date ? fill(parts['heading-date'], { date: t(mail.date), text: t(mail.heading) }) : fill(parts.heading, { text: t(mail.heading) }));
  for (const text of mail.body) rows.push(fill(parts.paragraph, { text: rich(text) }));
  if (mail.facts) rows.push(fill(parts.facts, { rows: mail.facts.map(([label, value, mono]) => fill(parts[mono ? 'fact-mono' : 'fact'], { label: t(label), value: t(value) })).join('\n') }));
  if (mail.button) rows.push(fill(parts.button, { label: t(mail.button[0]), url: t(address(mail.button[1])) }));
  if (mail.note) rows.push(fill(parts.note, { text: rich(mail.note) }));
  rows.push(fill(parts.footer, {
    why: mail.why ? fill(parts.why, { text: t(mail.why) }) : '',
    contact: sample ? values.contact : fill(parts.contact, { address: '{{contact}}' }),
  }));
  return fill(frame, { subject: t(mail.subject), preheader: t(mail.preheader), 'preheader-space': '&nbsp;&zwnj;'.repeat(90), logo: sample ? '../logo.png' : values.logo, parts: rows.join('\n') });
}

function text(mail, sample) {
  const t = (line) => put(line, sample).replace(LINK, (_, label, path) => `${label} (${address(path)})`);
  const blocks = [mail.date ? `${t(mail.date)}: ${t(mail.heading)}` : t(mail.heading), ...mail.body.map(t)];
  if (mail.facts) blocks.push(mail.facts.map(([label, value]) => `${t(label)}: ${t(value)}`).join('\n'));
  if (mail.button) blocks.push(`${t(mail.button[0])}:\n${t(address(mail.button[1]))}`);
  if (mail.note) blocks.push(t(mail.note));
  if (mail.why) blocks.push(t(mail.why));
  blocks.push(`This address does not receive replies. Write to ${sample ? values.contact : '{{contact}}'}.`);
  blocks.push(`CXTHub: ${ORIGIN}\nTerms: ${ORIGIN}/legal/terms\nRefunds: ${ORIGIN}/legal/refund`);
  return blocks.join('\n\n') + '\n';
}

const files = new Map();
for (const mail of emails) for (const [folder, sample] of [['templates', null], ['samples', mail.sample]]) {
  files.set(`${folder}/${mail.file}.html`, html(mail, sample));
  files.set(`${folder}/${mail.file}.txt`, text(mail, sample));
}

const problems = [];
if (!check) {
  for (const [name, content] of files) { mkdirSync(dirname(join(dir, name)), { recursive: true }); writeFileSync(join(dir, name), content); }
} else {
  for (const [name, content] of files) if (!existsSync(join(dir, name)) || readFileSync(join(dir, name), 'utf8') !== content) problems.push(`${name} is out of date: run node scripts/emails.mjs`);
  for (const folder of ['templates', 'samples']) if (existsSync(join(dir, folder))) for (const file of readdirSync(join(dir, folder))) if (!files.has(`${folder}/${file}`)) problems.push(`${folder}/${file} belongs to no e-mail of emails.json`);
}

// ---- What an e-mail program does not allow, and what a subject must not hold ----
const FORBIDDEN = [[/var\(|light-dark\(|calc\(|@import|@font-face/, 'CSS that e-mail programs drop'], [/\d(?:rem|em|vw|vh)\b/, 'a unit other than px'], [/display:\s*(?:flex|grid)|position:|float:/, 'a layout other than tables'], [/box-shadow|border-radius|gradient|background-image|text-transform/, 'a style the design does not have'], [/<(?:script|form|input|svg|video|iframe|link)\b/i, 'an element e-mail programs drop']];
const CHOSEN = ['space', 'name', 'inviter', 'requester', 'enterprise', 'group', 'target', 'email'];
for (const mail of emails) for (const name of CHOSEN) if (mail.subject.includes(`{{${name}}}`)) problems.push(`${mail.file}: the subject holds {{${name}}}, which a person chose`);
for (const [name, content] of files) {
  if (!name.endsWith('.html')) continue;
  for (const [pattern, what] of FORBIDDEN) { const hit = content.match(pattern); if (hit) problems.push(`${name}: ${what}: ${hit[0]}`); }
  if (Buffer.byteLength(content) > LIMIT) problems.push(`${name} is ${Buffer.byteLength(content)} bytes, more than ${LIMIT}`);
}

// ---- The values the frame writes out are the tokens' values, as the README's tables say ----
const { all } = readTokens(readFileSync(join(root, 'tokens', 'tokens.css'), 'utf8'));
const readme = existsSync(join(dir, 'README.md')) ? readFileSync(join(dir, 'README.md'), 'utf8') : '';
const colors = new Set();
for (const [, token, light, dark] of readme.matchAll(/^\| `--([\w-]+)` \| `(#[0-9A-F]{6})` \| `(#[0-9A-F]{6})` \|/gm)) {
  for (const [theme, written] of [['light', light], ['dark', dark]]) {
    colors.add(written);
    const now = all.has(token) ? resolve(all, token, theme).toUpperCase() : 'no token';
    if (now !== written) problems.push(`README.md: --${token} is ${now} in ${theme}, not ${written}`);
  }
}
for (const [, token, written] of readme.matchAll(/^\| `--([\w-]+)` \| `(-?[\d.]+px)` \|/gm)) {
  const now = all.has(token) ? resolve(all, token, 'light') : 'no token';
  if (now !== written) problems.push(`README.md: --${token} is ${now}, not ${written}`);
}
for (const color of new Set(layout.match(/#[0-9A-Fa-f]{6}\b/g))) if (!colors.has(color)) problems.push(`layout.html: ${color} is in no row of the README's color table`);
for (const mail of emails) for (const line of [mail.subject, mail.preheader]) if (!readme.includes(line)) problems.push(`README.md does not list "${line}"`);

if (problems.length) console.log(problems.join('\n'));
const largest = Math.max(...[...files].filter(([name]) => name.endsWith('.html')).map(([, content]) => Buffer.byteLength(content)));
console.log(`emails: ${emails.length} e-mails, the largest ${(largest / 1024).toFixed(1)} KB, ${problems.length} problems`);
process.exit(check && problems.length ? 1 : 0);
