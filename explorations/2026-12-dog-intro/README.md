# Landing scroll intro: the dog runs again

The CXTHub logo is the owner's dog, a white Maltese, who is old now and cannot
run any more. In this intro it runs again: after a full stop, along a commit
graph, through the dark, and into the logo.

This is an exploration under review. Scrolling `chase.html` drives it.

## The idea

The landing's own headline is "Where the code goes, the context follows." **Its
full stop is the code, and the dog is the context.** The full stop jumps out of
the sentence, and the dog goes after it. The film is that sentence, acted out.

It keeps to a few rules:

- **One dot.** The full stop is the ball, each of its bounces is a commit, it
  draws the line, it swallows the page, it is the moon, and it is the disc of
  the logo. It is never a second dot.
- **One dog.** One outline, flat, with no shading and no line inside it.
- **Two colors.** The page's white and the logo's black. Where the dog crosses
  something black it is white, and the other way round, cut exactly at the edge.
- **No cut and no fade.** Every shape becomes the next place.

## Shots

Times are in ms. `chase.html?t=1800` shows any moment as a still, and
`chase.html?play` plays the film by itself.

| Time | Shot |
|---|---|
| 0 to 260 | The first screen. The logo sits beside the sentence, breathes, wags its tail and looks at the full stop, which gives a small hop now and then. |
| 260 to 2020 | The full stop hops up to the first line and steps along "where the code goes", as the bouncing ball of an old sing-along does; each letter gives a little. The logo turns into the dog: it bows, wiggles and gathers itself. |
| 1300 to 2700 | One long leap through the sentence, toward us: the letters are white inside the dog. The dot lands and draws the line, and the letters lift off it. |
| 2000 to 5500 | The gallop, along the line. Every bounce of the dot leaves a commit. Branches leave the line, run beside it and swell to bars, until more than a third of the page is black. |
| 5500 to 6850 | One last bounce, straight at us, and the dog gathers while the dot is squashed: they go off together. The dot swallows the page; the dog is white in the dark and turns in the air until we are behind it. |
| 6500 to 11000 | The dot comes from below, past the dog, and draws a white road ahead. Branches leave the road and join it again, the camera comes down behind the dog, and the dot at the end of the road rises as a moon. |
| 11000 to 12440 | It gathers, leaps up in front of the moon, turns to the side in the air, lands with its weight and sits down. Its outline flows into the logo's. |
| 13100 to 14850 | The logo goes to its place in the product's top bar, and the product opens out of it. |

## How scroll drives it

- **Two clocks.** Scroll moves the story, both ways. The dog's stride has a clock
  of its own, so it runs on while the page stands still.
- **Nothing hangs in the air.** If the page stops inside an action (the first
  leap, the dot coming at us, the last leap, the product opening), the action
  plays to its end; scrolling back plays it to its beginning.
- **Length.** 520 vh pinned on a desktop, 430 vh on a phone held upright.
- **The place is kept** when the window changes size or the phone is turned.
- **Skip intro and Pause** are the first two stops of the Tab key and stay in
  reach until the product opens. Sign up is on the first screen and again where
  the intro ends; so is the install line, on a desktop (on a phone it is only at
  the end). A link that has the focus is not taken away by the film.
- **Before any script** the first screen is complete in HTML and CSS, with one
  inline outline of the dog. Nothing waits for the web fonts.
- **Without the film** nothing is pinned: the first screen, then the product, then
  the section after it. That is the page with reduced motion or Save-Data, in a
  small low window (a page enlarged three or four times), without JavaScript, and
  when a script does not come or fails, also when that happens in the middle.
- Nothing is drawn while the intro is off the screen, or once the logo is there
  and the page stands still.

## How it is made

| File | What it is |
|---|---|
| `chase.html` | The page: the first screen, the canvas, the product as real HTML, a description for screen readers, and the section after the intro. |
| `dog.js` | The dog: its shape, its poses, its gallop, and the one line drawn around it. |
| `chase.js` | The film, `draw(t)`. No library, no WebGL. |
| `chase-drive.js` | Scroll, the two clocks, and playing an action to its end. |
| `chase.css` | The first screen and the product, on the v2 tokens. |
| `run/` | Recordings of a real scroll at 1440 and 375 in both themes, and a storyboard. |

- **The dog is drawn live.** It has the proportions of the owner's own videos, and
  is made of a few brush strokes: one from the rump to the neck, one for each leg,
  each ear and the tail, and a round head. Every frame they are posed, turned to
  the camera and flattened, and one smooth line is drawn around all of them, so
  that the dog can be seen from any side and has no steps between its poses.
- **The tail** is slim, thins to a round tip and is always bent, never a straight
  stick. Its middle comes after its root, and its tip after that. Seen from behind
  it waits at each side and crosses quickly.
- **The sitting pose** is fitted to the logo's outline, tail included, so that the
  dog and the logo turn into each other with little change.
- **The gallop** has eight keys: gathered in the air, hind paws down, the push,
  leaving the ground, stretched in the air, front paws down, over them, and up
  again. Each leg has a curve of its own; ears and tail come after the body.
- **The canvas takes the headline over** letter by letter, each where the page has
  it, at the moment the dot leaves it.
- **Colors come from the tokens.** The canvas draws in pure white and black and is
  set to the two roles `--f-light` and `--f-dark` at the end of each frame.
- `?still` shows the page as it is with reduced motion.

## Measured

In headless Chromium, on a software renderer:

| What | Result |
|---|---|
| Frames while scrolling, 1440 x 900 | 60 per second, 2.7 ms of script per frame (median) |
| Frames while scrolling, 375 x 760 at 2x with the CPU slowed 4 times | 31 per second. A device that cannot keep up gets fewer pixels. |
| Flashes in the worst second (WCAG 2.3.1 allows 3) | 2.5 while scrolling, and 2.5 when the page stands still in the bars, both beside the galloping dog. Counted where the same pixels, at least a quarter of a 341 x 256 window, turn lighter and darker together. |
| Contrast | every pair in `contrast.json` passes, in both themes |
| Size | 131 kB with the shared styles, 41 kB compressed, and 63 kB of web fonts |

Not done yet: a real phone, and a test for flashes with PEAT or a Harding tool. A
count that takes any change in the window, not the same pixels, gives up to 7
beside the dog, so do that test before this goes live.

The mock-up rule of this repository is static HTML and CSS. The owner asked for a
film that scroll drives, so this exploration has scripts of its own.

## Earlier versions

They are in the history of this branch. The last one, a dog seen from above that
runs down a graph and jumps into a laptop, is commit 29061d0.
