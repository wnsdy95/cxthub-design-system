// The words of the demo for researchers and their times. What stands in the windows is quoted from two sessions that ran on
// a test repository with a small Lean proof; `...` marks what was left out.
export const END = 32;
export const LINES = [
  { from: 0.3, to: 4.4, text: 'Alex tries a conjecture in Lean, with an agent. It is false.' },
  { from: 4.6, to: 8.5, text: 'Alex has an idea for 8. The proof fails twice, then holds.' },
  { from: 8.8, to: 11.3, text: 'GitHub keeps the versions of the Lean code.' },
  { from: 11.5, to: 13.9, text: 'CXTHub keeps the conversation behind each one.' },
  { from: 14.3, to: 18, text: 'Mina reads the proof. Whose idea was it?' },
  { from: 18.2, to: 24.1, text: 'The record shows who had it, and what failed first.' },
  { from: 24.6, to: 28, text: 'In a public repository, anyone can read how it was done.' },
  { from: 28.6, to: END, scene: 'end', text: 'Lean checks the proof. CXTHub shows the work. cxthub.io' },
];
export const NOTE = 'Real sessions on a test repository, shortened. The computers are drawings.';

export const ALEX = [
  { kind: 'you', at: 0.5, over: 1.5, text: 'Conjecture: the square of every odd number leaves remainder 1 when divided by 16. State it in OddSquares.lean and try to prove it. ...' },
  { kind: 'agent', at: 2.4, over: 0.7, text: 'The conjecture is false, and Lean rejects the proof. The smallest counterexample is 3: ...', mark: ['The conjecture', 'the proof.'], markAt: 3.2, markEnd: 8.3 },
  { kind: 'commit', at: 3.9, over: 0.2, text: 'commit b8a80b9  Refute the conjecture for 16' },
  { kind: 'you', at: 4.7, over: 1.3, text: 'Try 8. My idea: write n as 2k+1, then n*n is 4*k*(k+1)+1, and one of k and k+1 is even. ...', mark: ['My idea:', 'is even.'], markAt: 6.1, markEnd: 8.3 },
  { kind: 'tool', at: 6.5, over: 0.1, name: 'lake', text: 'build ... error: build failed' },
  { kind: 'tool', at: 6.9, over: 0.1, name: 'lake', text: 'build ... error: build failed' },
  { kind: 'tool', at: 7.3, over: 0.1, name: 'lake', text: 'build ... Build completed successfully' },
  { kind: 'commit', at: 7.7, over: 0.2, text: 'commit 13ae2cd  Prove it for 8' },
];
export const MINA = [
  { kind: 'code', at: 14.6, over: 0.3, name: 'OddSquares.lean', text: 'theorem odd_sq_mod_eight (n : Nat) (hn : n % 2 = 1) : n * n % 8 = 1 := by\n... -- One of `k` and `k + 1` is even, so their product is even. ...' },
  { kind: 'you', at: 15.2, over: 1.8, text: 'I am reading the proof of odd_sq_mod_eight. Which ideas came from alex and which from the agent, and what was tried before it? Keep it short.' },
  { kind: 'tool', at: 17.5, over: 0.1, name: 'cxt', text: 'session_commit 13ae2cd' },
  { kind: 'tool', at: 17.9, over: 0.1, name: 'cxt', text: 'session_read' },
  { kind: 'agent', at: 18.5, over: 0.7, text: 'The argument in odd_sq_mod_eight is alex\'s; trying 8 was first suggested by the agent.', mark: ['The argument', 'the agent.'], markAt: 19.4 },
  { kind: 'agent', at: 20.2, over: 1.4, text: 'Tried before\n1. Mod 16, by cases on n % 16: it failed for remainders 3, 5, 11 and 13. ...\n3. alex\'s route, first try: ... failed at the expansion step.\n4. Second try: ... failed the same way.\n5. Third try: the two-step calc built and was committed ...' },
];

// The commits of the test repository, newest first. `at` is when each one shows.
export const COMMITS = [
  { subject: 'Merge odd-square', lane: 0, merge: 1, at: 10.7, head: 'main' },
  { subject: 'Prove it for 8', lane: 1, at: 10.2, head: 'odd-square' },
  { subject: 'Refute the conjecture for 16', lane: 1, at: 9.8 },
  { subject: 'Set up CXTHub', lane: 0, at: 9.4 },
  { subject: 'The product of two odd numbers is odd', lane: 0, at: 9.2 },
];
