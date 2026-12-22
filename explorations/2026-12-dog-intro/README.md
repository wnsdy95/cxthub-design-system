# Landing scroll intro: the CXTHub dog

The CXTHub logo is the owner's dog, a white Maltese. In this intro the dog runs
again: down a commit graph, into a laptop, and into the logo.

This is an exploration under review. Scrolling `run.html` drives it.

## The idea

**One small white dog in a very large graph, in black and white.** Seen from
above there is only a black lane and a dog. As it speeds up, the rest of the
graph comes after it in a wedge. The camera drops in front of the dog and the
whole field of lanes sweeps up behind it like a studio cove, with the dog's lane
as one solid black sheet that fills the bottom of the frame. That sheet comes
forward, folds, and is the laptop. The dog jumps into it, a white disc opens from
the dog's middle, and the white dog on black is the black dog on white: the logo.
The disc goes on opening and is the product's page.

- **No color.** Paper and the logo's black. The film has the logo's palette
  because it ends as the logo.
- **Figure and ground.** The dog is white where it is over black and black where
  it is over paper, cut exactly at the edge. It first turns when the lane slides
  out from under it, and the last turn is the logo.
- **Scale does the work.** The dog is small, the field is huge.
- **Nothing cross-fades between ideas.** The lane becomes the sheet, the sheet
  the laptop, the dog the logo, the logo's disc the page.

## How scroll drives it

The first screen is the landing's own headline, lying on the ground across the
lane: "Where the code goes, the context follows." Like the dog, it is white where
it crosses the lane. The dog runs over it, the page carries it off, and from
there on the run has no text.

- **Two clocks.** Scroll moves the story (the camera, the bend, the laptop), both
  ways. The dog's stride has a clock of its own, so it runs on while the page
  stands still.
- **Nothing hangs in the air.** If the page stops inside an action (the camera
  coming down, the fold, the turn and jump, the opening of the product), the
  action plays to its end; scrolling back plays it to its beginning.
- **Length.** 380 vh pinned on a desktop, 320 vh on a phone.
- **Skip intro and Pause** are the first two stops of the Tab key and stay in
  reach, on the lane, for the whole intro. Sign up and the install line are on the
  first screen and again where the intro ends.
- **Before any script** the first screen is complete in HTML, CSS and one inline
  SVG. With reduced motion or Save-Data the page has no pinned part: the first
  screen, then the last frame, then the section after it.
- Nothing is drawn while the intro is off the screen, or once the dog has stopped
  and the page stands still.

## Shots

Times are in ms. `run.html?t=6400` shows any moment as a still, and
`run.html?play` plays the film by itself.

| Time | Shot |
|---|---|
| 0 to 1300 | From above. One black lane, one dog, walking. Each landing leaves a commit. |
| 900 to 3400 | It speeds up into a sprint. The other lanes follow it in a wedge and run on past it. Commits are drawn out by the speed. |
| 3500 to 5200 | The camera comes down in front. The field bends 90 degrees in a wide curve, far behind the dog; the lane widens into a sheet. |
| 5200 to 7450 | The dog runs at the viewer, closer and closer, and brakes. |
| 7750 to 9750 | The sheet lets go of the field: its bend comes forward and tightens to a hinge, its far end runs in to the height of a screen, its near end to the depth of a keyboard. The dog looks round at it, and turns black from the feet up as the lane leaves it. |
| 9950 to 10900 | One gallop round, on the free ground in front of the laptop. |
| 11050 to 13100 | A bend with a step back, a jump that is fastest at take-off, an arc into the screen. The disc opens on landing, and the light of it runs out once over the keys. |
| 12700 to 15100 | The disc becomes the page, the logo goes up to its place in the top bar, the rows follow, and the camera closes in and comes down to eye level, until the interface is at its real size and the laptop stands square to the viewer. |

## Decisions the owner made

- No 3D look: the dog is a flat white silhouette in every scene, with no
  shading. The shadow it throws on the ground is flat too.
- No green. An earlier version drew the lane in the system's lane 1; the owner
  rejected it. Six palettes were compared on the same frames before this one.
- The dog is animated frame by frame. The run has no text.
- Top view first, head down; then the camera comes down to the front; one
  running turn; a crouch and a jump into the laptop.
- The graph comes down the screen and bends toward the viewer in a smooth
  curve, far behind the dog, and the lane fills the bottom of the frame.
- The first drawing of the dog stays (a second one is in the history, 4b1b005).
- The laptop is drawn after one the owner showed: thin, square to the viewer,
  round corners at the top, a base with a front edge and a cut for a finger.
- The design has to be minimal and striking. This version replaces the earlier
  line-drawn ones, which are in the branch history.

## How it is made

| File | What it is |
|---|---|
| `run.html` | The page: the first screen, the canvas, the product on the laptop as real HTML, a description for screen readers, the section after the intro, and the dog's frames as inline SVG. |
| `run.js` | The film. No library, no WebGL. |
| `drive.js` | Scroll, the two clocks, and playing an action to its end. |
| `run.css` | The page and the product, on the v2 tokens. |
| `dog-top.svg`, `dog-sprint.svg` | Eight walk frames and eight sprint frames from above. |
| `dog-turn.svg` | Ten frames for the camera coming down. |
| `dog-front.svg` | Twelve frames of the run from the front. |
| `dog-spin.svg` | The brake, the look round, the running turn and the jump. |
| `dog-sprites.svg` | The logo's own silhouette (`dog-logo`) and side poses built from it. |
| `run/` | Recordings at 1440 and 375 in both themes, stills, and sheets of the frames. |

- **One camera.** Every line, dot, shadow and the laptop are placed in one space
  and projected by one camera, so the curve is a true curve and everything
  agrees in perspective. The field and the dog's lane are two sheets, each a flat
  part, an arc and an upright part; the lane's own arc closes to the hinge.
- **The laptop is a thing with a thickness.** As the sheet folds it is lifted off
  the ground, and the base gets a front edge: metal, a light line on top, a
  darker lower side, two feet and a flat shadow. The keyboard is 62 keys, each
  drawn by itself. All of it is flat tones of gray.
- **A function of the time.** `draw(t)` can be scrubbed both ways; the run (stride,
  distance and commits) is passed to it. The graph repeats, so the dog can run on
  for as long as the page stands still.
- **The graph follows the system.** A commit is a dot, a merge a ring around a
  dot, a branch leaves its neighbour and is merged back. Main is the brightest
  lane beside the dog.
- **Colors come from the tokens**, through a short list of roles at the top of
  `run.css`. In light the page is paper and the lane is ink. In dark the page is
  that black, the lane is a step blacker, and the dog is white throughout. Two
  values have no token: that blacker black and the shadow. The product's own
  graph is drawn in grays here, so that the film has no lane colors.
- **Contrast**: the dog against what is behind it is 12.59 on the lane and on the
  page in light, 17.62 and 12.59 in dark, and 6.7 on the laptop's lower half.
- `?still=1` shows the page as it is with reduced motion.
- If a device cannot keep up, the canvas drops to one pixel per CSS pixel.

## How the owner's videos were used

Videos of the dog were analysed in the session and **are not in this
repository**; no frame, crop or mask from them is committed. The top-view walk
frames are the dog's outline from eight video frames, with the head and ears
redrawn. The other frames are drawn from one set of rounded volumes with the
dog's proportions. A stock clip the owner showed was a reference for timing
only, and a video of a laptop a reference for its proportions and its parts:
nothing of either is traced or committed. The committed frames are vector
outlines, with no pixels and no metadata.

## Measured

Headless Chromium with software rendering, no GPU. The page is scrolled from top
to bottom in 9 s on a first visit, at two pixels per CSS pixel.

| | Frames per second | Work per frame, median | Slowest shot |
|---|---|---|---|
| 1440 × 900 | 51 | 4 ms | 33 ms, the fold |
| 375 × 740 | 60 | 2 ms | 17 ms a frame |
| 375 × 740, 4× CPU throttle | 44 | 8 ms | 33 ms, the camera's drop |

It has not been measured on a real phone. If a device cannot keep up, the canvas
drops to one pixel per CSS pixel.

Lighthouse, mobile, from a local server: performance 97, accessibility 100, LCP
2.1 s, CLS 0, no blocking time, 234 KB in all with the fonts.

## Open

1. The dog's front-view frames with the ears flung out are the weakest drawings.
2. A run on real phones.
3. The dog's name, for the description that screen readers get.
