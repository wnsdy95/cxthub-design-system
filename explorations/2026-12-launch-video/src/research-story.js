// The words of the demo for researchers and their times. What stands under a speaker's name is quoted from two sessions that
// ran on a test repository with a small Lean proof; `...` marks what was left out.
export const END = 32;
export const LINES = [
  { from: 0.3, to: 3.3, text: 'Alex has a conjecture about odd squares.' },
  { from: 3.5, to: 5.4, text: 'It is false. 3 breaks it.' },
  { from: 5.6, to: 7.6, text: 'The agent finds 8.' },
  { from: 7.8, to: 12.7, text: 'Alex sees how to prove it.' },
  { from: 12.9, to: 16.6, text: 'Lean rejects it twice. Then it holds.' },
  { from: 17, to: 20, text: 'The code on GitHub shows two of these steps.', wide: true },
  { from: 20.2, to: 24.3, text: 'CXTHub keeps the steps that led to them.', wide: true },
  { from: 24.7, to: 28.4, text: 'In a public repository, anyone can read it.' },
  { from: 28.8, to: END, scene: 'end', text: 'Lean checks the proof. CXTHub shows the work. cxthub.io' },
];
export const NOTE = 'Real sessions on a test repository, shortened. The dots are a drawing.';

// What was said, under the line of the moment.
export const SAID = [
  { from: 1, to: 3.3, who: 'alex', text: 'Conjecture: the square of every odd number leaves remainder 1 when divided by 16.' },
  { from: 3.8, to: 5.4, who: 'agent', text: '3 is already a counterexample ..., so I expect this to fail.' },
  { from: 5.9, to: 7.6, who: 'agent', text: 'What is true is that every odd square leaves remainder 1 when divided by 8.' },
  { from: 8.1, to: 12.7, who: 'alex', text: 'My idea: write n as 2k+1, then n*n is 4*k*(k+1)+1, and one of k and k+1 is even.' },
  { from: 15.1, to: 16.6, who: 'agent', text: 'My first two attempts failed at the expansion in step 2 ...' },
];

// The steps, in the order they happened. `what` is this film's word for a step, `text` is quoted.
export const STEPS = [
  { at: 1.2, who: 'alex', what: 'conjecture', text: 'Conjecture: ... remainder 1 when divided by 16.' },
  { at: 3.8, who: 'agent', what: '3 breaks it', text: '3 is already a counterexample ...' },
  { at: 4.6, who: 'Lean', what: 'rejects', bad: true, text: 'error: ... unsolved goals' },
  { at: 5.9, who: 'agent', what: '8 works', text: '... every odd square leaves remainder 1 when divided by 8.' },
  { at: 7, who: 'commit', what: 'b8a80b9', text: 'Refute the conjecture for 16' },
  { at: 8.1, who: 'alex', what: 'the idea', text: 'My idea: write n as 2k+1, ...' },
  { at: 13.3, who: 'Lean', what: 'rejects', bad: true, wide: 240, text: 'error: build failed' },
  { at: 13.9, who: 'Lean', what: 'rejects', bad: true, wide: 240, text: 'error: build failed' },
  { at: 14.5, who: 'Lean', what: 'accepts', wide: 256, text: 'Build completed successfully' },
  { at: 15.6, who: 'commit', what: '13ae2cd', wide: 160, text: 'Prove it for 8' },
];
// Lines of the proof as committed. A part between < and > came from alex, a part between { and } from the agent.
export const PROOF = [
  'theorem odd_sq_mod_eight (n : Nat) (hn : n % 2 = 1) :',
  '    n * n % {8} = 1 := by',
  '  ...',
  '  have hsq : n * n = <4 * (k * (k + 1)) + 1> := ...',
  '  ...',
  '  have heven : <k * (k + 1) % 2 = 0> := ...',
  '  ...',
];
