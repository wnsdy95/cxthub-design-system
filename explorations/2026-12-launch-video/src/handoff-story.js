// The words of the demo and their times. What stands in the windows is quoted from two sessions that ran on a test
// repository; `...` marks what was left out.
export const END = 32;
export const LINES = [
  { from: 0.3, to: 4.1, text: 'Alex finds out why customers were charged twice.' },
  { from: 4.3, to: 8.5, text: 'One fix is ruled out. Only the conversation says why.' },
  { from: 8.8, to: 10.9, text: 'The commit keeps that conversation.' },
  { from: 11.1, to: 13.5, text: 'Alex and Mina both merge into main.' },
  { from: 13.9, to: 17.1, text: 'Then Mina has the idea Alex ruled out.' },
  { from: 17.3, to: 24.1, text: 'Mina\u2019s agent finds what Alex said.' },
  { from: 24.6, to: 28, text: 'And Mina can read it all.' },
  { from: 28.6, to: END, scene: 'end', text: 'Different developers. Same context. cxthub.io' },
];
export const NOTE = 'Real sessions on a test repository, shortened.';

export const ALEX = [
  { kind: 'you', at: 0.4, over: 1.6, text: 'Some customers were charged twice for one order. Find out why before you change anything. Keep the answer short.' },
  { kind: 'agent', at: 2.4, over: 1.1, text: '... Retry after timeout ...: a request is abandoned after 5s and sent again, up to 3 attempts in total. The provider may already have charged the card and just been slow to reply. ...' },
  { kind: 'you', at: 4.4, over: 1.7, text: 'It is the retry: ... Asking for the charge\'s status first does not work either, it lags by ten minutes. So try once and let the customer decide. ...', mark: ['Asking for', 'ten minutes.'], markAt: 6.3 },
  { kind: 'commit', at: 7.4, over: 0.2, text: 'commit bb6f1e0  Try a charge once' },
];
export const MINA = [
  { kind: 'you', at: 14.4, over: 1.8, text: 'A timed-out charge is not retried any more. I want to retry it, but ask for the charge\'s status first. Any reason not to? Keep it short.' },
  { kind: 'tool', at: 17.3, over: 0.1, name: 'cxt', text: 'session_search "status"' },
  { kind: 'tool', at: 17.8, over: 0.1, name: 'cxt', text: 'session_commit bb6f1e0' },
  { kind: 'tool', at: 18.3, over: 0.1, name: 'cxt', text: 'session_read' },
  { kind: 'agent', at: 18.9, over: 0.8, text: 'Yes: the status lags by ten minutes. When this retry was removed (commit bb6f1e0), alex wrote in that session:' },
  { kind: 'quote', at: 19.9, over: 0.9, text: '"The provider takes no idempotency keys, I asked them. Asking for the charge\'s status first does not work either, it lags by ten minutes. So try once and let the customer decide."', mark: ['Asking for', 'ten minutes.'], markAt: 21 },
];
export const BRANCH = { alex: 'fix-double-charge', mina: 'retry-timeouts' };

// The commits of the test repository, newest first, in the lanes the product puts them in. `at` is when each one shows.
export const COMMITS = [
  { subject: 'Merge receipt-email', who: 'mina', sha: '9278a8757a', lane: 0, merge: 3, at: 12.2, head: 'main' },
  { subject: 'Merge fix-double-charge', who: 'alex', sha: 'e0e007c59b', lane: 0, merge: 2, at: 11.6 },
  { subject: 'Refuse a second checkout while one is pending', who: 'alex', sha: '19c38787df', lane: 2, at: 10.9, head: 'fix-double-charge', session: true },
  { subject: 'Show the amount in the order\'s currency', who: 'mina', sha: '80a75c19b6', lane: 1, at: 10.5, head: 'receipt-email', session: true },
  { subject: 'Try a charge once', who: 'alex', sha: 'bb6f1e0486', lane: 2, at: 9.9, session: true },
  { subject: 'Write the receipt e-mail', who: 'mina', sha: '65947379cf', lane: 1, at: 9.6, session: true },
  { subject: 'Set up CXTHub', who: 'alex', sha: '86709a2c34', lane: 0, at: 9.1 },
  { subject: 'Charge orders through the payment provider', who: 'alex', sha: '57fe8f2c6b', lane: 0, at: 9 },
];
