// The words of the demo with two people and their times. Prompts, answers, code and output are quoted from sessions that ran
// on a test repository; `...` marks what was left out.
export const END = 36.5;
// `side` is whose half a line stands on. A line with `left` and `right` stands on both.
export const LINES = [
  { from: 0.2, to: 3.3, left: 'Alex fixes a bug.', right: 'Mina adds a feature.', apart: true },
  { from: 4, to: 6.9, side: 'alex', text: 'Some cards were charged twice.' },
  { from: 7.1, to: 11.5, side: 'alex', text: 'Alex removes the retry.' },
  { from: 12.2, to: 14.4, side: 'mina', text: 'Mina writes the receipt e-mail.' },
  { from: 14.6, to: 18.1, side: 'mina', text: 'Then Mina adds the currency.' },
  { from: 18.7, to: 20.5, left: 'Both branches', right: 'merge into main.' },
  { from: 20.6, to: 22.2, left: 'Each commit keeps', right: 'its conversation.' },
  { from: 22.8, to: 25.1, side: 'mina', text: 'Later, Mina has the idea Alex ruled out.' },
  { from: 25.3, to: 28.3, side: 'mina', text: 'Mina\u2019s agent finds what Alex said.' },
  { from: 29.1, to: 33, left: 'Both see it', right: 'on CXTHub.', high: true },
  { from: 33.6, to: END, left: 'Different developers.', right: 'Same context.', scene: 'end', after: 'cxthub.io' },
].map((l) => ({ ...l, text: l.text ?? [l.left, l.right, l.after].filter(Boolean).join(' ') }));
export const NOTE = 'Real sessions on a test repository, shortened. The screens are drawings.';

export const SAID = [
  { from: 4.4, to: 6.9, who: 'agent', text: '... a request is abandoned after 5s and sent again, up to 3 attempts in total.' },
  { from: 7.4, to: 11.5, who: 'alex', text: 'It is the retry: ... Asking for the charge\'s status first does not work either, it lags by ten minutes. So try once and let the customer decide.' },
  { from: 12.5, to: 14.4, who: 'mina', text: 'Write the receipt e-mail for a paid order: ...' },
  { from: 14.9, to: 18.1, who: 'mina', text: 'Show the amount in the currency of the order, not always in dollars.' },
  { from: 23.1, to: 25.1, who: 'mina', text: '... I want to retry it, but ask for the charge\'s status first. Any reason not to?' },
  { from: 25.6, to: 28.3, who: 'agent', text: 'Yes: the status lags by ten minutes.' },
];

// What each screen shows. A line of code can come at `born` and go at `gone`. `look` is when a line is pointed at.
const LOOK = [4.6, 7], OUT = 8.3, IN = 9.5;
const ONCE = ['/**', ' * ... Tries once: a request that failed or ...', ' * may still have charged the card, ...', ' */'];
export const CHARGE = [
  { text: 'import { request } from \'./http.js\';' },
  { text: '' },
  { text: 'const ATTEMPTS = 3;', gone: OUT, look: LOOK },
  { text: '', gone: OUT },
  { text: '/** Charges the card of an order. */', gone: OUT },
  ...ONCE.map((text, i) => ({ text, born: IN + i * 0.12 })),
  { text: 'export async function charge(order, ...) {' },
  { text: '  let last;', gone: OUT },
  { text: '  for (let n = 0; n < ATTEMPTS; n++) {', gone: OUT, look: LOOK },
  { text: '    try {', gone: OUT },
  { text: '      return await send(\'POST\', ...);', gone: OUT, look: LOOK },
  { text: '    } catch (error) {', gone: OUT },
  { text: '      last = error;', gone: OUT },
  { text: '    }', gone: OUT },
  { text: '  }', gone: OUT },
  { text: '  throw last;', gone: OUT },
  { text: '  return send(\'POST\', ...);', born: IN + 0.5 },
  { text: '}' },
];
export const RECEIPT = [
  { text: '/** The receipt e-mail ... */', born: 1.1 },
  { text: 'export function receiptEmail(order) {', born: 2 },
  { text: '  const amount = (order.amount / 100).toFixed(2);', born: 12.4, gone: 15.4 },
  { text: '  const format = new Intl.NumberFormat(...);', born: 16.2 },
  { text: '  const digits = format.resolvedOptions()...;', born: 16.35 },
  { text: '  const amount = format.format(...);', born: 16.5 },
  { text: '  return {', born: 12.6 },
  { text: '    subject: `Receipt for order ${order.id}`,', born: 12.75 },
  { text: '    text: `... payment of ${amount} for ...`,', born: 12.9 },
  { text: '  };', born: 13.1 },
  { text: '}', born: 13.2 },
];
export const MERGED = CHARGE.filter((l) => !l.gone).map((l) => ({ text: l.text }));
export const BRANCHES = [{ who: 'alex', from: 0.1, to: 18, name: ' / fix-double-charge' }, { who: 'mina', from: 0.1, to: 18, name: ' / receipt-email' }, { who: 'alex', from: 18.6, to: 22.3, name: '' }, { who: 'mina', from: 18.6, to: 22.3, name: '' }, { who: 'mina', from: 22.7, to: 28.4, name: ' / main' }];
// A screen stands beside the other one, or is `full`. Nothing stands on a half while the cut moves.
export const SCREENS = [
  { who: 'alex', from: 0.2, to: 3.35, file: 'src/charge.js', code: CHARGE, rows: 16 },
  { who: 'mina', from: 0.2, to: 3.35, file: 'src/receipt.js', code: RECEIPT, rows: 16 },
  { who: 'alex', from: 4, to: 11.5, full: true, file: 'src/charge.js', code: CHARGE, rows: 16, ran: [
    { at: 10.3, text: '$ npm test' }, { at: 10.5, text: '# pass 3' }, { at: 10.8, sha: 'bb6f1e0', text: 'Try a charge once' }] },
  { who: 'mina', from: 12.1, to: 18.1, full: true, file: 'src/receipt.js', code: RECEIPT, rows: 16, ran: [
    { at: 13.5, text: '$ npm test' }, { at: 13.65, text: '# pass 3' }, { at: 13.85, sha: '6594737', text: 'Write the receipt e-mail' },
    { at: 17, text: '$ npm test' }, { at: 17.15, text: '# pass 4' }, { at: 17.35, sha: '80a75c1', text: 'Show the amount in the order\'s currency' }] },
  { who: 'mina', from: 22.7, to: 28.4, full: true, file: 'src/charge.js', code: MERGED, rows: 9, ran: [
    { at: 24, text: 'cxt session_search "status"' }, { at: 24.35, text: 'cxt session_commit bb6f1e0' }, { at: 24.7, text: 'cxt session_read' }] },
];
// What the change does. Both were measured by running the code of the commits before and after.
export const SENT = { from: 4.6, to: 11.5, change: 9.3, label: 'Requests for one slow order', before: 3, after: 1 };
export const MAILS = { label: 'In the e-mail', before: { from: 13.4, to: 16.9, amounts: ['42.00'] }, after: { from: 17, to: 18.1, amounts: ['\u20ac42.00', '\u00a54,200'] } };

// The commits in the order they were made. The line between the halves is main.
export const COMMITS = [
  { at: 18.9, who: 'mina', sha: '6594737', subject: 'Write the receipt e-mail', said: '"Write the receipt e-mail ..."' },
  { at: 19.1, who: 'alex', sha: 'bb6f1e0', subject: 'Try a charge once', said: '"It is the retry: ..."' },
  { at: 19.3, who: 'mina', sha: '80a75c1', subject: 'Show the amount in the order\'s currency', said: '"Show the amount in the currency ..."' },
  { at: 19.5, who: 'alex', sha: '19c3878', subject: 'Refuse a second checkout while one is pending', said: '"Now also refuse a second ..."' },
  { at: 19.8, who: 'alex', sha: 'e0e007c', subject: 'Merge fix-double-charge', merge: true },
  { at: 20.1, who: 'mina', sha: '9278a87', subject: 'Merge receipt-email', merge: true },
];
// alex's own message on CXTHub's page of the commit, brought to mina.
// CXTHub's own page of that commit, the light half as alex sees it and the dark half as mina does. `scroll` is when it moves.
export const PAGE = { from: 29.1, to: 33, scroll: [30.7, 31.7] };
export const BROUGHT = { from: 25.4, to: 28.4, sha: 'bb6f1e0', subject: 'Try a charge once' };
