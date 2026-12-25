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
const LIMIT = 60 * 1024;

const layout = readFileSync(join(dir, 'layout.html'), 'utf8');
const { site, values, emails: kinds } = JSON.parse(readFileSync(join(dir, 'emails.json'), 'utf8'));
// A notice has one file for each number of changes, so that a template never needs a condition.
const emails = kinds.flatMap((mail) => (mail.changes ? Array.from({ length: mail.changes }, (_, at) => ({ ...mail, file: `${mail.file}-${at + 1}`, list: Array.from({ length: at + 1 }, (_, n) => `{{change_${n + 1}}}`) })) : [mail]));
const ORIGIN = site.origin;
const frame = layout.slice(0, layout.indexOf('</html>') + 8);
const parts = Object.fromEntries([...layout.matchAll(/<!-- part: ([\w-]+) -->\n([\s\S]*?)\n<!-- \/part -->/g)].map((m) => [m[1], m[2]]));

const fill = (text, slots) => text.replace(/\[\[([\w-]+)\]\]/g, (all, name) => { if (!(name in slots)) throw new Error(`no value for ${all}`); return slots[name]; });
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const put = (text, sample) => (sample ? text.replace(/\{\{(\w+)\}\}/g, (all, name) => { if (!(name in sample)) throw new Error(`no sample for ${all}`); return sample[name]; }) : text);
const address = (path) => (path.startsWith('/') ? ORIGIN + path : path);
// [words](/path) in a text is a link; in the plain text the address follows the words.
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
// One note, or several, one under the other.
const notes = (mail) => [mail.note ?? []].flat();

function html(mail, sample) {
  const t = (text) => escape(put(text, sample));
  const rich = (text) => t(text).replace(LINK, (_, label, path) => fill(parts.link, { label, url: address(path) }));
  const rows = [];
  rows.push(mail.date ? fill(parts['heading-date'], { date: t(mail.date), text: t(mail.heading) }) : fill(parts.heading, { text: t(mail.heading) }));
  for (const text of mail.body) rows.push(fill(parts.paragraph, { text: rich(text) }));
  if (mail.list) rows.push(fill(parts.list, { items: mail.list.map((item) => fill(parts.item, { text: t(item) })).join('\n') }));
  if (mail.facts) rows.push(fill(parts.facts, { rows: mail.facts.map(([label, value, mono]) => fill(parts[mono ? 'fact-mono' : 'fact'], { label: t(label), value: t(value) })).join('\n') }));
  if (mail.button) rows.push(fill(parts.button, { label: t(mail.button[0]), url: t(mail.button[1]) }));
  for (const note of notes(mail)) rows.push(fill(parts.note, { text: rich(note) }));
  rows.push(fill(parts.footer, {
    why: mail.why ? fill(parts.why, { text: t(mail.why) }) : '',
    contact: sample ? site.contact : fill(parts.contact, { address: '{{contact}}' }),
  }));
  return fill(frame, { subject: t(mail.subject), preheader: t(mail.preheader), 'preheader-space': '&nbsp;&zwnj;'.repeat(90), logo: sample ? '../logo.png' : site.logo, parts: rows.join('\n') });
}

function text(mail, sample) {
  const t = (line) => put(line, sample).replace(LINK, (_, label, path) => `${label} (${address(path)})`);
  const blocks = [mail.date ? `${t(mail.date)}: ${t(mail.heading)}` : t(mail.heading), ...mail.body.map(t)];
  if (mail.list) blocks.push(mail.list.map((item) => `- ${t(item)}`).join('\n'));
  if (mail.facts) blocks.push(mail.facts.map(([label, value]) => `${t(label)}: ${t(value)}`).join('\n'));
  if (mail.button) blocks.push(`${t(mail.button[0])}:\n${t(mail.button[1])}`);
  // A note that is only a link is written as the button is: its words, and the address below.
  for (const note of notes(mail)) blocks.push(note.replace(LINK, '') ? t(note) : put(note, sample).replace(LINK, (_, label, path) => `${label}:\n${address(path)}`));
  if (mail.why) blocks.push(t(mail.why));
  blocks.push(`This address does not receive replies. Write to ${sample ? site.contact : '{{contact}}'}.`);
  blocks.push(`CXTHub: ${ORIGIN}\nTerms: ${ORIGIN}/legal/terms\nRefunds: ${ORIGIN}/legal/refund`);
  return blocks.join('\n\n') + '\n';
}

const files = new Map();
for (const mail of emails) for (const [folder, sample] of [['templates', null], ['samples', mail.sample]]) {
  files.set(`${folder}/${mail.file}.html`, html(mail, sample));
  files.set(`${folder}/${mail.file}.txt`, text(mail, sample));
}

const problems = [];
// The first part of an address on cxthub.io is a person or an organization, so the logo is a
// file at the top, never in a folder somebody could be named after.
if (site.logo !== 'https://cxthub.io/email-logo.png') problems.push(`emails.json: the logo is not at https://cxthub.io/email-logo.png: ${site.logo}`);

// ---- The README's tables for the server: every e-mail, and every value ----
const used = (mail) => [...new Set([...JSON.stringify([mail.subject, mail.preheader, mail.date, mail.heading, mail.body, mail.list, mail.facts, mail.button, mail.note, mail.why]).matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1])), 'contact'];
const example = (mail, name) => { const text = name === 'contact' ? site.contact : mail.sample[name]; return text.length > 90 ? `${text.slice(0, 48)}... (${text.length} characters)` : text; };
const several = (mail) => (mail.changes ? `\`${mail.file}-1\` to \`${mail.file}-${mail.changes}\`, by the number of changes` : `\`${mail.file}\``);
const full = kinds.map((mail) => (mail.changes ? { ...mail, list: Array.from({ length: mail.changes }, (_, n) => `{{change_${n + 1}}}`) } : mail));
const table = [
  '| E-mail | File | Subject | Preheader | Values, each with an example |', '|---|---|---|---|---|',
  ...full.map((mail) => `| ${mail.id} ${mail.title}${mail.variant ? `, ${mail.variant}` : ''} | ${several(mail)} | ${mail.subject} | ${mail.preheader} | ${used(mail).map((name) => `\`{{${name}}}\` ${example(mail, name)}`).join('<br>')} |`),
  '', '| Value | What it holds | When it is missing |', '|---|---|---|',
  ...Object.entries(values).map(([name, value]) => `| \`{{${name}}}\` | ${value.holds} | ${value.missing} |`),
].join('\n');
const inUse = new Set(full.flatMap(used));
for (const name of inUse) if (!(name in values)) problems.push(`emails.json does not say what {{${name}}} holds`);
for (const name of Object.keys(values)) if (!inUse.has(name)) problems.push(`emails.json describes {{${name}}}, which no e-mail uses`);
const readmePath = join(dir, 'README.md');
const TABLE = /(<!-- tables: written by scripts\/emails\.mjs -->\n)[\s\S]*?(\n<!-- \/tables -->)/;
const before = readFileSync(readmePath, 'utf8');
const readme = before.replace(TABLE, (_, open, close) => open + table + close);
if (!TABLE.test(before)) problems.push('README.md has no place for the tables');
else if (check && readme !== before) problems.push('README.md: the tables are out of date: run node scripts/emails.mjs');

if (!check) {
  writeFileSync(readmePath, readme);
  for (const [name, content] of files) { mkdirSync(dirname(join(dir, name)), { recursive: true }); writeFileSync(join(dir, name), content); }
} else {
  for (const [name, content] of files) if (!existsSync(join(dir, name)) || readFileSync(join(dir, name), 'utf8') !== content) problems.push(`${name} is out of date: run node scripts/emails.mjs`);
  for (const folder of ['templates', 'samples']) if (existsSync(join(dir, folder))) for (const file of readdirSync(join(dir, folder))) if (!files.has(`${folder}/${file}`)) problems.push(`${folder}/${file} belongs to no e-mail of emails.json`);
}

// ---- What an e-mail program does not allow, and what a subject must not hold ----
const FORBIDDEN = [[/var\(|light-dark\(|calc\(|@import|@font-face/, 'CSS that e-mail programs drop'], [/\d(?:rem|em|vw|vh)\b/, 'a unit other than px'], [/display:\s*(?:flex|grid)|position:|float:/, 'a layout other than tables'], [/box-shadow|border-radius|gradient|background-image|text-transform/, 'a style the design does not have'], [/<(?:script|form|input|svg|video|iframe|link)\b/i, 'an element e-mail programs drop']];
const CHOSEN = ['space', 'name', 'inviter', 'requester', 'enterprise', 'organization', 'group', 'team', 'target', 'email', 'new_email'];
for (const mail of emails) for (const name of CHOSEN) if (mail.subject.includes(`{{${name}}}`)) problems.push(`${mail.file}: the subject holds {{${name}}}, which a person chose`);
for (const [name, content] of files) {
  if (!name.endsWith('.html')) continue;
  for (const [pattern, what] of FORBIDDEN) { const hit = content.match(pattern); if (hit) problems.push(`${name}: ${what}: ${hit[0]}`); }
  const picture = name.startsWith('templates/') ? site.logo : '../logo.png';
  for (const [, src] of content.matchAll(/<img src="([^"]*)"/g)) if (src !== picture) problems.push(`${name}: a picture other than the logo: ${src}`);
  for (const [, url] of content.matchAll(/<a href="([^"]*)"/g)) if (!/^(https:\/\/cxthub\.io(\/|$)|mailto:\{\{contact\}\}$|\{\{link\}\}$)/.test(url)) problems.push(`${name}: a link that leaves ${ORIGIN}: ${url}`);
  if (Buffer.byteLength(content) > LIMIT) problems.push(`${name} is ${Buffer.byteLength(content)} bytes, more than ${LIMIT}`);
}

// ---- The values the frame writes out are the tokens' values, as the README's tables say ----
const { all } = readTokens(readFileSync(join(root, 'tokens', 'tokens.css'), 'utf8'));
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

if (problems.length) console.log(problems.join('\n'));
const largest = Math.max(...[...files].filter(([name]) => name.endsWith('.html')).map(([, content]) => Buffer.byteLength(content)));
console.log(`emails: ${new Set(kinds.map((mail) => mail.id)).size} e-mails in ${emails.length} templates, the largest ${(largest / 1024).toFixed(1)} KB, ${problems.length} problems`);
process.exit(check && problems.length ? 1 : 0);
