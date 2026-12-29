// The words of the film. People, code and commits are invented. The first conversation and its commit are the ones of
// cxthub's own landing page (frontend/web/src/i18n/locales/en.ts), and scene 6 opens that same commit again.
export const TALK = {
  ask: 'Some webhooks are charged twice. Find out why before you change anything.',
  finding: 'The queue keys each job by delivery id. The provider sends a new delivery id with every retry, so a retried event looks new and runs again. The event id stays the same. Two ways to fix it: 1. Key the queue by event id. 2. Record handled events and check them before running.',
  choice: 'Take the second. How long do we keep handled events?',
  answer: 'The provider retries for three days. I would keep them for seven, so a late retry never finds an empty table.',
  done: 'Done. The queue checks handled_events first and skips what it has seen. 42 tests pass, including one that replays the same event three times.',
};

// u: a prompt. a: an answer. t: a tool and what it was given. o: its output. +/-: a changed line. c: a commit.
export const FIRST = [
  ['u', TALK.ask],
  ['t', 'Read', 'src/webhooks/queue.ts'], ['t', 'Search', '"deliveryId" in src/webhooks'], ['o', '7 matches in 3 files'],
  ['a', TALK.finding],
  ['u', TALK.choice],
  ['t', 'Read', 'docs/provider-retries.md'],
  ['a', TALK.answer],
  ['u', 'Good. Seven days. Go ahead.'],
  ['t', 'Edit', 'src/webhooks/queue.ts'],
  ['-', 'const key = job.deliveryId;'], ['+', 'const key = job.eventId;'], ['+', 'if (await handledEvents.has(key)) return skip(job);'],
  ['t', 'Run', 'npm test'], ['o', '42 passed, 0 failed (6.1 s)'],
  ['a', TALK.done],
  ['c', 'b7d20f6', 'Skip duplicate events in the retry queue'],
];

export const POOL = [
  [['u', 'The CSV export times out for large accounts. Where does the time go?'],
    ['t', 'Run', 'node scripts/profile-export.js --rows 200000'], ['o', 'load rows      1.2 s'], ['o', 'format dates  38.4 s'], ['o', 'write file     2.0 s'],
    ['a', 'Almost all of it is date formatting. A new formatter is built for every row. One formatter for the whole file brings 200,000 rows from 41 seconds to 4.'],
    ['t', 'Edit', 'src/export/rows.ts'], ['-', 'cells.push(new Intl.DateTimeFormat(locale).format(row.at));'], ['+', 'cells.push(formatDate(row.at));'],
    ['c', '4e81c0d', 'Build the date formatter once per export']],
  [['u', 'Why did we stop caching the price list? I want it back.'],
    ['t', 'Read', 'src/prices/list.ts'], ['t', 'Run', 'git log --oneline -- src/prices/list.ts'], ['o', '9f3ab27 Drop the price cache'], ['o', '1d0c5e8 Cache the price list for an hour'],
    ['a', 'The cache served old prices for up to an hour after a change, and two orders were charged wrong. If we bring it back, a price change has to clear it.'],
    ['u', 'Then clear it on every change, and add a test for exactly that case.'],
    ['t', 'Edit', 'src/prices/update.ts'], ['+', 'await cache.delete(priceListKey(shop.id));'], ['t', 'Run', 'npm test -- prices'], ['o', '18 passed'],
    ['c', '77be19a', 'Cache the price list and clear it on change']],
  [['u', 'One test fails about once in twenty runs. Do not just retry it.'],
    ['t', 'Run', 'npm test -- refunds --repeat 60'], ['o', '57 passed, 3 failed'], ['o', 'expected "refunded", received "pending"'],
    ['a', 'The test reads the order before the worker has written it. The product has the same gap: a page opened within that moment shows the old state. Waiting in the test would hide it.'],
    ['u', 'Fix the product then.'], ['t', 'Edit', 'src/refunds/worker.ts'], ['-', 'queue.add(refund); return order;'], ['+', 'return await queue.addAndWait(refund);'],
    ['t', 'Run', 'npm test -- refunds --repeat 200'], ['o', '200 passed'], ['c', 'c25d8f1', 'Answer a refund only after it is written']],
  [['u', 'Move the address form to the new field components. Keep the behaviour.'],
    ['t', 'Read', 'web/checkout/AddressForm.tsx'], ['t', 'Read', 'web/ui/Field.tsx'],
    ['a', 'The old form trims the postcode when you leave the field; the new component does not. I will keep the trim in the form and not change the component, because four other pages use it.'],
    ['t', 'Edit', 'web/checkout/AddressForm.tsx'], ['-', '<input className="old-field" name="postcode" />'], ['+', '<Field name="postcode" onBlur={trimPostcode} />'],
    ['t', 'Run', 'npm run test:e2e -- address'], ['o', '9 passed'], ['c', 'a90e4b6', 'Use the new fields in the address form']],
  [['u', 'Can two people edit the same discount at once? What happens?'],
    ['a', 'Yes. The later save wins and the first change is gone without a word. The table has no version column. The smallest fix is to send the version with the save and refuse a stale one.'],
    ['u', 'Do that. Tell the person who comes second what changed.'],
    ['t', 'Edit', 'db/migrations/0042_discount_version.sql'], ['+', 'alter table discounts add column version integer not null default 1;'],
    ['t', 'Edit', 'src/discounts/save.ts'], ['+', 'if (current.version !== input.version) throw new StaleEdit(current);'], ['t', 'Run', 'npm test'], ['o', '61 passed'],
    ['c', 'e6137bd', 'Refuse a stale discount edit']],
  [['u', 'The log fills up with the same warning. Find the source first.'],
    ['t', 'Search', '"connection reset" in src'], ['o', '1 match in src/mail/pool.ts'],
    ['a', 'The mail pool keeps connections for ten minutes and the mail server closes them after five. Every send after a quiet spell starts with a dead connection, warns and reconnects.'],
    ['t', 'Edit', 'src/mail/pool.ts'], ['-', 'idleTimeout: minutes(10),'], ['+', 'idleTimeout: minutes(4),'], ['c', '30fc7a5', 'Close idle mail connections before the server does']],
  [['u', 'Write the migration for the orders index, but it must not lock the table.'],
    ['a', 'I will build it concurrently, in its own migration without a transaction. If it is interrupted it leaves an invalid index, so the migration drops that first.'],
    ['t', 'Edit', 'db/migrations/0043_orders_index.sql'], ['+', 'drop index concurrently if exists orders_shop_created;'], ['+', 'create index concurrently orders_shop_created on orders (shop_id, created_at);'],
    ['t', 'Run', 'npm run migrate -- --dry-run'], ['o', '1 migration, no table lock'], ['c', '58d2c9e', 'Index orders by shop and date']],
  [['u', 'Search is slow on phones. Measure before you touch anything.'],
    ['t', 'Run', 'npm run bench -- search'], ['o', 'median 640 ms, 95th percentile 2.1 s'],
    ['a', 'Each key press starts a request and none is cancelled, so a phone waits for all of them. With the older ones cancelled the median is 180 ms. The server is not the problem.'],
    ['t', 'Edit', 'web/search/useSearch.ts'], ['+', 'previous.current?.abort();'], ['+', 'previous.current = new AbortController();'], ['c', 'd1b60a3', 'Cancel a search when a newer one starts']],
];

export const PEOPLE = ['alex', 'david', 'mina', 'sam'];

// The commits of scene 6, newest first: [lane, author, subject, more]. `from` names the row (by id) a branch starts from
// or a merge brings in; everything else goes on to the next commit of its own lane.
const c = (id, lane, who, subject, more = {}) => ({ id, lane, who, subject, ...more });
export const COMMITS = [
  c('a01', 0, 'mina', 'Show the refund date on the receipt', { heads: ['main'] }),
  c('a02', 3, 'david', 'Read the tax rate from the order', { heads: ['tax-rates'] }),
  c('a03', 0, 'sam', 'Close idle mail connections before the server does'),
  c('a04', 3, 'david', 'Keep the tax rate with each order line', { base: 'a08' }),
  c('a05', 0, 'alex', 'Cancel a search when a newer one starts (#46)', { pull: 46, count: 2, merge: 'a06' }),
  c('a06', 2, 'alex', 'Cancel a search when a newer one starts'),
  c('a07', 2, 'alex', 'Measure search on a slow phone', { base: 'a10' }),
  c('a08', 0, 'mina', 'Index orders by shop and date'),
  c('a09', 4, 'sam', 'Send receipts from a queue', { heads: ['receipt-queue'] }),
  c('a10', 0, 'david', 'Refuse a stale discount edit (#44)', { pull: 44, count: 2, merge: 'a12' }),
  c('a11', 4, 'sam', 'Write a receipt once per order', { base: 'a14' }),
  c('a12', 1, 'david', 'Say who changed the discount'),
  c('a13', 1, 'david', 'Add a version to each discount', { base: 'a16' }),
  c('a14', 0, 'mina', 'Update the README with the retry flow'),
  c('sel', 2, 'alex', 'Skip duplicate events in the retry queue', { heads: ['retry-queue'], sha: 'b7d20f6e91', segments: 1, day: '12-17 14:41' }),
  c('a15', 2, 'alex', 'Log each retry with its event id', { base: 'a16', sha: '93ab5c1f7e', day: '12-17 13:58' }),
  c('a16', 0, 'sam', 'Add a retry queue for failed deliveries (#40)', { pull: 40, count: 2, merge: 'a17', sha: '6f3a9c2e17', day: '12-16 18:22' }),
  c('a17', 1, 'sam', 'Back off between retries', { sha: 'd41c7b9e02', day: '12-16 17:45' }),
  c('a18', 1, 'sam', 'Keep failed deliveries in a table', { base: 'a20' }),
  c('a19', 0, 'mina', 'Answer a refund only after it is written'),
  c('a20', 0, 'alex', 'Build the date formatter once per export'),
  c('a21', 3, 'mina', 'Try a smaller price table'),
  c('a22', 0, 'david', 'Cache the price list and clear it on change (#37)', { pull: 37, count: 1, merge: 'a23' }),
  c('a23', 2, 'david', 'Clear the price list on every change', { base: 'a26' }),
  c('a24', 3, 'mina', 'Measure the price page', { base: 'a26' }),
  c('a25', 0, 'sam', 'Use the new fields in the address form'),
  c('a26', 0, 'alex', 'Trim the postcode when the field is left'),
  c('a27', 0, 'mina', 'Name the shop in each webhook'),
  c('a28', 1, 'sam', 'Group the settings by task', { base: 'a30' }),
  c('a29', 0, 'david', 'Round prices once, at the end'),
  c('a30', 0, 'alex', 'Start the checkout service'),
];

// Each line of the film and when it is on screen, in seconds. The captions file is made from this list.
// `add` continues the line before it on the same row.
export const LINES = [
  { from: 0.5, to: 3.3, text: 'Your session keeps getting longer.' },
  { from: 3.45, to: 7.5, text: 'You can\u2019t leave it. All the context is in there.' },
  { from: 7.8, to: 10.7, text: 'Then you open another one.' },
  { from: 10.95, to: 15.7, text: 'And another.' },
  { from: 12.6, to: 15.7, text: 'And another.', add: true },
  { from: 15.95, to: 23.3, text: 'Now add your team.' },
  { from: 17.5, to: 23.3, text: 'Alex.', add: true },
  { from: 18.75, to: 23.3, text: 'David.', add: true },
  { from: 20.1, to: 23.3, text: 'Everyone else.', add: true },
  { from: 23.5, to: 28.6, text: 'The reason for every change is in there.' },
  { from: 26.4, to: 28.6, text: 'Somewhere.', add: true },
  { from: 30.6, to: 35.6, text: 'CXTHub puts each session next to the commits it made.' },
  { from: 36.0, to: 41.0, text: 'Open a commit. Read the conversation behind it.' },
  { from: 41.7, to: 46.9, text: '1 person. 38 active days. 65.3 million output tokens.' },
  { from: 47.1, to: 51.8, text: 'What about 2 months?' },
  { from: 48.7, to: 51.8, text: '3 months?', add: true },
  { from: 50.3, to: 51.8, text: 'A year?', add: true },
  { from: 51.9, to: 55, text: '5 people?' },
  { from: 53.5, to: 55, text: '10 people?', add: true },
  { from: 55.2, to: 58.3, text: 'All of that context gets lost.' },
  { from: 58.85, to: 70.5, text: 'One 2026 paper let an agent improve another agent.', scene: 'why' },
  { from: 61.5, to: 70.5, text: 'With scores and summaries: 34.9%.', scene: 'why' },
  { from: 64.7, to: 70.5, text: 'With the raw record: 50.0%.', scene: 'why' },
  { from: 67.1, to: 70.5, text: 'CXTHub keeps the raw record. In order.', scene: 'why' },
  { from: 71.1, to: 75.1, text: 'CXTHub. Your coding-agent sessions, kept with their Git commits. cxthub.io', scene: 'end' },
];
export const SMALL_PRINT = 'Median accuracy, text classification. Meta-Harness, arXiv 2603.28052, Table 3. Not a test of CXTHub.';
export const END = 75.1;

// Scene 8. The first number is one person's record. 65,285,825 output tokens in 38 active days are 51.5 million in 30 days;
// the film counts with 50 million, and multiplies: 2, 3 and 12 times for the months, then 5 and 10 times for the people.
const MONTH = 50e6;
export const PACE = {
  from: 46.65, lost: 55.1, to: 58.3, real: 65285825, label: '1 person, 38 active days', sum: 'a real record',
  steps: [
    { key: 'two', at: 47.1, label: '1 person, 2 months', sum: '50 million \u00d7 2', days: 60, tokens: 2 * MONTH },
    { key: 'three', at: 48.7, label: '1 person, 3 months', sum: '50 million \u00d7 3', days: 90, tokens: 3 * MONTH },
    { key: 'year', at: 50.3, label: '1 person, 1 year', sum: '50 million \u00d7 12', days: 360, tokens: 12 * MONTH },
    { key: 'five', at: 51.9, label: '5 people, 1 year', sum: '600 million \u00d7 5', tokens: 5 * 12 * MONTH },
    { key: 'ten', at: 53.5, label: '10 people, 1 year', sum: '600 million \u00d7 10', tokens: 10 * 12 * MONTH },
  ],
  notes: [
    'Output tokens only. The 38 days are one person\u2019s record. The rest is that pace, about 50 million in 30 days, multiplied.',
    'Claude Code, for example, deletes sessions after 30 days by default. Source: code.claude.com/docs, setting cleanupPeriodDays.',
  ],
};
