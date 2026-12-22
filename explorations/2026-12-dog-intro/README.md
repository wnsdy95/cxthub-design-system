# Landing scroll intro: the CXTHub dog (stage 1)

The CXTHub logo is the owner's dog, a white Maltese. In this intro the dog runs
again: down a commit graph, into a laptop, and into the logo.

Stage 1 is a storyboard and a plan. Nothing here is the finished intro.

## Decisions the owner made during stage 1

- **No 3D.** The dog is a flat white silhouette, like the logo, in every scene.
- **Frame-by-frame.** The dog is animated as drawn frames, like a cartoon.
- **The run scene has no text.** The graph line sits in the centre, the dog is
  seen from above, and its head points to the bottom of the screen.
- **The top view borrows the real dog's outline**, with the head and ears made
  clearer. Flat white, no shading (shading was tried and dropped).
- **The run speeds up.** It starts as the walk and becomes a flat-out sprint
  with the legs stretched forward.
- **The order of the shots:** top view first; the camera comes down to a front
  view; the dog spins once; it jumps into the laptop. The front-view run follows
  the motion of a stock reference clip the owner showed (a 12-frame loop: the
  body bounces, the ears follow a beat late, the front legs alternate). That clip
  is licensed stock, so it is a reference for timing only; no frame of it is
  traced or committed.

## What is here

| File | What it is |
|---|---|
| `run.html` | The run scene, playing by itself: no text, centred line. Top view with the head down, a speed-up into a sprint, then the camera comes down in front of the dog (the line tilts back to a horizon, 0.8 s) and it runs toward the viewer. Once the camera is down the line is a broad band in perspective, wide under the dog and thin at the horizon. The dog stops; the line shortens toward a point behind it, bends upright there, and then widens into a laptop, the standing part the screen and the part on the ground the keyboard (1.5 s). While the laptop takes shape the dog looks round at it. It gallops once round a small circle, leaning into it and staying close to the ground (1.1 s), then jumps into the screen (1.3 s): it bends for the first 0.4 s, drives off its hind legs, is fastest at take-off and slows as it flies, and lands as the logo badge. The badge then shrinks into the logo's place in the header of the product, which opens on the screen (a commit list and the session behind one commit; the session alone at 375) while the camera closes in until the screen nearly fills the view (1.6 s). Each landing of the run leaves a commit node. With reduced motion or Save-Data the page shows that last frame and nothing moves (`?still=1` forces it). |
| `run/` | Recordings of `run.html` at 1440 and 375 in both themes (`.webm`), a still of each, and `frames-strip.png` and `sprint-strip.png`, the walk and sprint frames, plus `turn-strip.png`, `front-strip.png` and `spin-strip.png`, and `still-1440-light.png` and `still-375-dark.png`, the reduced-motion still. |
| `dog-top.svg` | The eight top-view walk frames as SVG symbols: the outline of the owner's own dog, traced from video, with the head and ears redrawn. |
| `dog-sprint.svg` | Eight top-view sprint frames: the same real body and tail, with a gallop drawn on (front legs reaching past the head and hind legs trailing straight back beside the tail; then gathered, the hind paws swung under the body and just showing at the flanks). |
| `dog-turn.svg` | Ten in-between frames for the camera coming down: the same rounded volumes, held mid-stride and seen from a camera that drops from straight above to almost level. The first two frames are blended toward the traced top-view outline; the last ones are already the front-view dog. |
| `dog-front.svg` | Twelve front-view run frames: the same gallop as the turn, seen from the front, drawn from the same rounded volumes so it is the same dog as the frames before and after it. Three frames between each of the four poses, with a stronger rise and fall, higher paws and one side leading so the gallop reads from this angle. |
| `dog-spin.svg` | The frames after the dog stops, all drawn from one set of rounded volumes with the proportions of the front-view frames, so each angle is the same dog; the output is a flat outline per frame. `dog-look-0..6`: standing, turning from facing the viewer to facing the laptop. `dog-spin-0..11`: one turn while running, one frame every 30 degrees; the owner's video shows the dog turning this way (galloping round, about a second per turn) and set the motion. Three bounds in the turn, four frames a bound: gathered on the ground, hind legs pushing off, a short stretch in the air, front paws landing; the body leans about 22 degrees into the circle and the dog heads along the circle it runs. `dog-jump-0..3`: the jump seen from behind: a bend, a deep bend, the drive off the hind legs, the stretch. |
| `dog-sprites.svg` | Side-view poses. `dog-sit` is the logo silhouette itself, traced from `cxt-logo-light-theme.svg` (1.4 KB instead of about 700 KB). Run and leap reuse the logo's head and tail. |
| `run.css`, `contrast.json` | What the intro adds to the Swiss system (`../2026-12-juice/swiss/swiss.css`): the fixed colors of the stage, the laptop, and the layout of the product on its screen. The token pairs are measured by `scripts/contrast.mjs` (10 measured, 0 failures). |

The first storyboard (`frame.html`, `stills/`, `intro.css`) was drawn in the
Core styling before the design direction was chosen. It no longer matched
`run.html` and has been removed.

## The graph follows the design system

`run.html` is built on the Swiss system on `main`:

- The intro plays on the slab, as the landing hero does, so the white dog needs
  no outline in either theme.
- The graph is drawn with the system's own classes (`.cg-line`, `.cg-node`) and
  proportions (line 2, node 9, lane 20), scaled up by one factor. Main is the
  first lane; the dog runs its own lane beside it (lane 1). A commit is a
  circle, a merge a diamond, the head of an open branch a triangle, so no
  meaning rests on color alone. Lines are solid: every join shown is a Git
  parent.
- Seen from above the dog's lane is the system's line. Once the camera is down
  it is a broad band of the same lane with bright edges, and that band becomes
  the laptop.
- The laptop is square with ink edges. The product on its screen is the Swiss
  app: the slab top bar, commit rows at the real row height with their rails,
  branch labels, the squash-merge label, agent tags, and the session behind the
  selected commit.

## How the owner's videos were used

Four videos of the dog were analysed in the session and **are not in this
repository**. No frame, crop or mask from them is committed either.

- The dog was separated from the background in each frame (a salient-object
  model; colour thresholds failed on the floor's reflections).
- The top-view frames are the dog's real outline from eight consecutive video
  frames in which it walks toward the camera, head down: the body, the swinging
  tail and the front legs are as filmed. Each outline is turned upright, scaled
  to the same size and smoothed.
- Seen from above with short fur, the head and ears merge into the body, so a
  round head, a muzzle and two floppy ears are drawn onto each frame.
- The eight frames loop (the first and the ninth outline nearly match).
  `run.html` starts at 440 ms per stride (the filmed walk is about 270 ms) and
  speeds up to 250 ms, covering about twice the ground per stride. The gait
  changes to the sprint frames at a landing, never mid-stride.
- In the videos the dog's legs are hidden under the body when it gallops, so
  the sprint legs are drawn, not traced.

The committed frames are vector outlines only. They hold no pixels from the
videos and no metadata.

## Timing

The pinned section is 350 vh on desktop and 250 vh on mobile. Scrolling back
plays it in reverse. The entrance plays once on load and is not tied to scroll.

| Scene | Scroll | What happens |
|---|---|---|
| 1. Entrance | on load, about 1 s | The dog bursts in from the top and lands on the line. |
| 2. Top-down run | 0 to 30% | No text. Each landing leaves a commit node with one soft pulse. Beside the dog's lane, main carries commits; a branch leaves it and merges back, another stays open. |
| 3. The fold | 30 to 50% | The camera pitch drops; the far half of the graph sheet folds up and becomes a lid, the near half a base. A generic laptop, no brand marks. |
| 4. Toward the viewer | 50 to 68% | The dog runs to the front, spins once (the silhouette flips), then leaps into the screen. |
| 5. Into the logo | 68 to 82% | Inside the screen the dog shrinks and runs to the empty dark circle in the app header. It sits: that frame is the logo path itself, so the hand-off is exact. |
| 6. The product | 82 to 100% | The screen shows the commit list, an open commit and the session cut at it, as real DOM text. Then the landing sections follow. |

## Technique and the spike

Route **(c)**: 2D vector frames with a faked camera. No Tripo tool was available
in the session, and the owner ruled out 3D.

- The graph sheet, the fold and the laptop are DOM elements with CSS 3D
  transforms (`--pitch`, `--fold`, `--laptop` on one element).
- The dog is an inline SVG that swaps a `<use>` between drawn frames.
- The product screen is real DOM inside the lid.
- A small scroll driver sets those variables. No library, no WebGL, no canvas.

An early spike of the fold ran at 27.8 fps at 1440 × 900 and 58.8 fps in 375 × 812 phone emulation with 4× CPU
throttle, in headless Chromium with software rendering. The numbers are only indicative and are measured
again in stage 2.

## A white dog on a light theme

The stage is the slab, dark in both themes, so the dog is white on near-black
everywhere (21:1 in light, 17:1 in dark). The light theme changes the slab's
value and the product on the laptop's screen, which follows the page's theme.

## Payload estimate

| Part | Size, uncompressed |
|---|---|
| Styles | about 9 KB |
| Side-view sprites, with the logo path | about 6 KB |
| Top-view frames | about 7 KB |
| Scroll driver and scene code | under 15 KB |
| **Total** | **under 40 KB**, against a budget of 2.5 MB (desktop) and 1.2 MB (mobile) |

Fonts are the landing page's own and are not counted.

## Not done in stage 1

- The front-view run, the turn of the camera from top to front, the spin and
  the jump: not drawn yet.
- Side-view frames traced from the videos. In the one side-view video the
  owner's feet are in front of the dog while it runs, and the separation fails
  on those frames. The side poses here are built from the logo instead.
- The scroll driver, the entrance, the recordings of the full scroll and the
  Lighthouse numbers: all stage 2.
- On mobile, scene 6 text is 10 px. Stage 2 zooms until the screen fills the
  viewport.

## Questions for the owner

1. With no text in the run scene, where do the H1, the install line and the
   main action go? Options: (a) a slim bar that stays on top, as in scenes 3 to
   6; (b) a text hero first, then the intro below it; (c) text only after the
   intro. The brief asks that they render first and stay reachable.
2. Does the top-view dog look right now?
3. Is the speed-up right: 440 ms per stride at the start, 250 ms at full sprint?
4. What is the dog's name, for the description that screen readers get?
5. Should the side-view run for scenes 4 and 5 be redrawn from the videos too,
   frame by frame, or are the logo-built poses enough?

## Direction pass

Three independent reviews (a director for staging and transitions, an animation
supervisor for the dog, a motion designer for the graphic and interface craft)
were made from frame sheets of the whole piece. What changed in `run.html`:

- **Everything drawn is a function of the time alone.** Stride phase, distance
  and the commits are worked out ahead, so the piece can be scrubbed both ways:
  `run.html?t=8300` shows that moment as a still. This is what scroll control
  needs in stage 2.
- **Staging.** From above the dog sits high in the frame with room ahead of it
  and gets ahead of the camera as it speeds up. The graph is on both sides. The
  dog's lane is drawn only as far as the dog has run, and each landing stamps a
  commit that pops once. From the front the dog grows as it comes toward the
  viewer, and the other lanes step aside so nothing white touches it.
- **The graph bends 90 degrees when the camera comes down, in a curve.** Beyond
  the bend it stays upright and comes down the screen, as it did from above; on
  this side it lies on the ground and comes toward the viewer. The bend is an
  arc, built from seven narrow slices each turned a little more than the last;
  every slice, and the upright part, shows its own stretch of the same graph.
  While the dog runs the bend is far behind it. The dog's lane widens with the
  perspective until it fills the bottom of the frame. As the laptop forms, the
  bend is drawn in to where the laptop will stand and the arc closes to a
  crease: that crease is the laptop's hinge.
- **Three planes.** The ground, the slices and the upright part are three
  planes laid exactly over one another, so the browser never sorts them against
  each other (sorted together, they left cracks or hid one another).
- **The lane becomes the laptop in three beats:** the far end runs in and stops
  at the height of a screen, both halves
  widen from the middle, and the lane's color drains to an ink outline. The dog
  stands on the lane until the hinge has moved.
- **The jump** bends, takes off fastest at the start and follows an arc over the
  top edge of the screen. The screen stays dark until the dog has landed, in
  both themes. A disc opens from the dog's middle and is the logo: nothing
  cross-fades.
- **The product** arrives after the logo has reached the top bar: it is wiped in
  from the top bar down and its rows follow one by one. The camera ends with the
  screen as the frame (84% of the width on a desktop, 92% on a phone), square to
  the viewer, and the interface is laid out at exactly that size, so its type is
  drawn at 1:1.
- **Closer to the system:** the selected row is the ink bar and bold on a
  desktop and inverts on a phone; the top bar has its tab row; the logo disc and
  the laptop use tokens only; the contact shadow is flat.

Timeline, in ms: walk 0, speed-up 1400 to 3000, camera down 3800 to 4900, toward
the viewer to 6500, stop to 6850, lane to laptop 7150 to 9150, circle 9400 to
10300, jump 10450 to 11430, logo to the top bar 11930 to 12380, product 12200 to
13500, camera in 12100 to 14300, end 16000.

## The dog, redrawn

The volumes the front, turn, circle and jump frames are drawn from were changed
after the animation review:

- Legs are thinner with a wider paw, the body sits higher, and gaps inside the
  outline (between the legs, under the belly) are kept, so the legs read.
- The spine arches when the dog gathers and lengthens when it stretches.
- Nearer parts are drawn larger (a camera at a finite distance), so a paw that
  reaches toward the viewer grows.
- The front-view run lingers on its contacts, rolls and swings a little with
  each stride, and one side leads.
- New frames: two for the stop (front legs braced, rump down, ears thrown
  forward), a look round in which the head goes first and the body follows
  (eight frames), and a five-frame jump (bend, deep bend, drive, flight with the
  front legs tucked, reach).
- The ears hang beside the head and fly up on a landing; the tail is a plume
  carried over the back.
- In the circle the dog is off the ground for one frame in four.

Still open: the top-view walk and sprint frames are unchanged, and the landing
in the screen is the disc opening rather than drawn frames of the dog sitting
down.

## Reduced to one color

The stage was carrying four colors, a filled band, heavy nodes and a dark
shadow. It now has one color:

- Black slab, white dog, and the dog's lane in the system's lane 1. Main is ink;
  every other lane is one quiet grey. Shapes still carry the meaning (circle,
  diamond, triangle), so nothing depends on the color.
- The lane is not filled. From the front it is two edges on the slab that bend
  up in a curve, with the dog's commits between them.
- The graph is drawn finer (one unit is a hundredth of the dog's size) and
  sparser, with main and the other branch set well clear of the dog.
- The contact shadow is a faint ellipse, only once the camera is down.

## A second drawing of the dog

The first drawing is kept and is still the default. `run.html?dog=2` shows a
second one from the same volume model with other proportions: a larger, rounder
head, a shorter muzzle, long ears that hang to the jaw and lift on a landing, a
shorter body and heavier paws. It replaces the front, turn, look, brake, circle
and jump frames (`dog2-spin.svg`, `dog2-front.svg`, `dog2-turn.svg`); the
top-view walk and sprint frames are shared. `run/dog-1-and-2.png` shows the
same moments in both (first drawing above, second below), and
`run/run-dog2-*.webm` are recordings of the second.
