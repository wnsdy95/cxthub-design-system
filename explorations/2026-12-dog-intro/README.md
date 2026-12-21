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
| `frame.html` | Key frames of the six scenes: `frame.html?s=1..6&theme=light|dark`. |
| `stills/` | `scene{1..6}-{1440,375}-{light,dark}.png`, 24 stills. |
| `intro.css`, `contrast.json` | Tokens and styles; the token pairs measured by `scripts/contrast.mjs` (48 pairs, 0 failures). |

The stills of scenes 1 and 2 were made before the owner's third decision. They
still show the hero text and a side-view dog. `run.html` replaces them; the
stills are redrawn in stage 2.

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
| 2. Top-down run | 0 to 30% | No text. Each landing leaves a commit node with one soft pulse. A second lane branches off and returns as a dotted squash join. |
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

Spike (`frame.html?s=3&spike=1`): the fold and a run cycle looping for 5 s in
headless Chromium with software rendering, so the numbers are only indicative:

| Profile | Frames per second |
|---|---|
| 1440 × 900 | 27.8 |
| 375 × 812 phone emulation, 4× CPU throttle | 58.8 |

The desktop number is the cost of rasterising a large 3D layer on the CPU. It
needs checking on real hardware in stage 2.

## A white dog on a light theme

In light, the silhouette gets a fine outline of its outer contour (an SVG
dilate filter, so inner joins never show) and a soft contact shadow. In dark the
outline is off. Measured: dog on outline, outline on ground and outline on
the sheet are all 3:1 or more.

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

## Open after the spin and the jump

- `frame.html` and `stills/` still show the first storyboard and do not match `run.html`.
