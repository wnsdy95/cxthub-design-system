// The words of the 30-second demo and their times. What stands in the windows is quoted from two sessions that ran on a
// test repository; `...` marks what was left out.
export const END = 30;
export const LINES = [
  { from: 0.3, to: 4.1, text: 'Alex finds out why customers were charged twice.' },
  { from: 4.3, to: 8.5, text: 'One fix is ruled out. Only the conversation says why.' },
  { from: 8.8, to: 11.9, text: 'The commit keeps that conversation.' },
  { from: 12.2, to: 15.7, text: 'Then Mina has the idea Alex ruled out.' },
  { from: 15.9, to: 22.4, text: 'Mina\u2019s agent finds what Alex said.' },
  { from: 22.8, to: 26.1, text: 'And Mina can read it all.' },
  { from: 26.6, to: END, scene: 'end', text: 'Different developers. Same context. cxthub.io' },
];
export const NOTE = 'Real sessions on a test repository, shortened.';

export const ALEX = [
  { kind: 'you', at: 0.4, over: 1.6, text: 'Some customers were charged twice for one order. Find out why before you change anything. Keep the answer short.' },
  { kind: 'agent', at: 2.4, over: 1.1, text: 'Cause: charge in src/charge.js retries up to 3 times on any error, including the 5-second timeout in src/http.js. A timeout doesn\'t mean the charge failed. The provider may have taken the money and only answered late, so the retry charges again. ...' },
  { kind: 'you', at: 4.4, over: 1.7, text: 'It is the retry: ... Asking for the charge\'s status first does not work either, it lags by ten minutes. So try once and let the customer decide. ...', mark: ['Asking for', 'ten minutes.'], markAt: 6.3 },
  { kind: 'commit', at: 7.4, over: 0.2, text: 'commit 10570e2  Try a charge once' },
];
export const MINA = [
  { kind: 'you', at: 12.7, over: 1.8, text: 'A timed-out charge is not retried any more. I want to retry it, but ask for the charge\'s status first. Any reason not to? Keep it short.' },
  { kind: 'tool', at: 15.9, over: 0.1, name: 'cxt', text: 'session_commit 10570e2' },
  { kind: 'tool', at: 16.4, over: 0.1, name: 'cxt', text: 'session_search "status"' },
  { kind: 'tool', at: 16.9, over: 0.1, name: 'cxt', text: 'session_read' },
  { kind: 'agent', at: 17.5, over: 0.9, text: 'Yes, don\'t do it inline: the status check can\'t be trusted right after a timeout. In the session behind 10570e2, Alex wrote:' },
  { kind: 'quote', at: 18.6, over: 0.8, text: '"The provider takes no idempotency keys, I asked them. Asking for the charge\'s status first does not work either, it lags by ten minutes."', mark: ['Asking for', 'ten minutes."'], markAt: 19.6 },
];
export const COMMITS = [
  ['Try a charge once', '10570e21fd', '12-27 15:44', '1 segment'],
  ['Set up CXTHub', '9d6ac56ece', '12-27 15:44', 'No session'],
  ['Charge orders through the payment provider', '57fe8f2c6b', '12-27 15:43', 'No session'],
];
