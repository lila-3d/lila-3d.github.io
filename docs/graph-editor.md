# Graph Editor

Edit animation curves, and see the speed and acceleration they produce. Open it with **Animation > Graph Editor**. It shows the animated channels of the selection.

<!-- media: Graph Editor in Stacked view with the Speed and Acceleration strips on -->

## Get it working

1. Select an animated object. Its channels are listed on the left. Pick some to show only those.
2. Click a key or drag a box. Shift toggles, Ctrl removes and Ctrl+Shift adds, for both clicks and boxes. Clicking a curve picks all its keys.
3. Drag a picked key to move it. You can also MMB-drag anywhere, with whichever tool is on.

While you drag, the cursor shows the key's frame and value. Type a number to set the value instead (or the frame, when Shift has locked the value), then press Enter to place the keys. Esc puts them back.

MMB on the frame ruler (or the time slider) moves the time without changing the pose, so the next key you set copies it there. Alt+C and Alt+B step to the previous and next key, and Alt+V plays.

Navigation is the same as Maya's. Alt+MMB pans and Alt+RMB zooms (sideways for time, up and down for value). The wheel zooms both. F frames the selection and A frames all.

### Tools

| Key | Tool | Drag |
| --- | --- | --- |
| W | Move | Moves keys. Shift limits them to one axis. When you pick several keys, a box surrounds them. Drag its edges or corners to scale the selection from the opposite side, or drag inside it to move. |
| E | Rotate | Sideways turns each picked key's tangents about its own key. |
| R | Scale | Sideways scales time, up and down scales value, about the pivot. |

Hold W, E or R and move the mouse to drag the selected keys with that tool without clicking. Release to place them. A quick tap only switches the tool. Turn this off in **Preferences > Animation > Graph Editor**.

The pivot button sets where Scale works from. Value pivots are per curve, so with **Selection Centre** each curve scales about the middle of its own picked keys.

**Falloff** (tap B) makes unpicked keys near the selection follow value changes, less the further they are. Hold B and drag to set the radius in frames (MMB drags it from zero), as with soft select in the viewport. Keys it moves tint orange while you drag.

### Tween slider

Pick keys, choose a mode, and drag the slider. It springs back to the middle when you release it, and the drag is one undo. **Neighbour** blends towards the key before (left) or after (right) the run of picked keys. The other modes blend between those two keys or towards the channel's default.

### Views

The three view buttons are **Absolute** (curves at their values), **Stacked** (each curve in its own band, real range at the band's right) and **Normalized** (each curve scaled to -1..1 on top of the others). Edits work the same in all three.

### Speed and acceleration

The activity button turns on strips under the curves that share their time axis:

- **Curves** shows each shown curve's rate of change.
- **World Speed** shows how fast each selected object moves through the world in cm/s, parent motion included.
- **World Angular Speed** shows how fast each selected object turns, in degrees per second. It uses the object's rotation as a whole, so Euler flips don't show up as speed.

**Target Speed** draws a reference line, such as a locomotion speed to match. Orange ticks above the acceleration strip mark pops, which are frames far above the acceleration around them.

### Curves menu

- **Filters**: Butterworth (smooths jitter, a key per frame), Gaussian Smooth (same keys, smoothed values), Simplify (the fewest keys within a tolerance), Resample, Euler Filter. They work on the picked keys' span, or on the full curves when no keys are picked. The square opens each one's settings.
- **Modifiers**: Noise, Stepped and Limits change a curve's output without touching its keys. A curve with modifiers lists them after its name.
- **Buffer**: **Snapshot Buffer** stores the curves as they are and draws the snapshot dashed behind them. **Swap Buffer** swaps the curves with the snapshot, so you can flip between two versions.

### Tangents

The tangent buttons set the picked keys' tangents. A faster way is to flick the right mouse button in the plot for the tangent marking menu (Auto, Spline, Linear, Flat, Stepped, Break, Unify). A right click without moving opens the full menu. **Break** lets a key's in and out handles move apart (square handles), and **Unify** joins them again. On a weighted curve (right-click > **Tangents > Weighted**) dragging a handle also sets its length.

The Frame and Value fields take `+=`, `-=`, `*=` and `/=`. For example, `+=5` in Frame shifts the picked keys five frames, and `*=2` in Value doubles each key's own value.

## Curve Overlay

In Puppeteer's Animate mode, tap Space to draw the selected joints' curves over the viewport under the cursor. The scene is still live. Without Shift the mouse poses as usual. Hold Shift and it edits the curves as in the Graph Editor. The overlay always spans the time slider's range.

| Overlay | Does | Graph Editor |
| --- | --- | --- |
| Shift+click or drag a key or handle | Pick it (replace), move it, turn the tangent | Click |
| Shift+drag on empty | Box pick | Drag |
| Ctrl+click or Ctrl+drag, once keys are picked | Toggle | Shift |
| Ctrl+Shift+click or drag | Add | Ctrl+Shift |
| Shift+MMB drag | Pan the curves up and down | Alt+MMB |
| Shift+RMB drag | Scale the curves vertically | Alt+RMB |
| Shift+RMB flick on a key, Shift+RMB click | Tangent marking menu, tangent menu | RMB flick, RMB click |
| Shift+LMB or Shift+MMB on the frame strip | Scrub, scrub without changing the pose | LMB or MMB on the ruler |
| Shift held during a drag | Locks to one axis. Let go of Shift to move freely | Shift |
| Shift+F, Shift+A | Frame picked keys, frame all | F, A |
| Delete | Delete the picked keys | Delete |
| Space, Esc | Close | |

The letters at the top left filter the curves. Click **T**, **R** or **S** (or **X**, **Y**, **Z**) to show only those, and Shift+click to add another. **Graph Editor** beside them opens the full editor on the same selection. Translate curves are solid, rotate dashed, scale dotted. The dark layer behind the curves is **Preferences > Puppeteer > Scrim** (0 turns it off).

## Troubleshooting

**Keys move but the curve doesn't follow them.** The curve has a modifier, and its name in the channel list says which. Remove it from **Curves > Modifiers > Remove Modifiers**.

**The speed strip is empty.** World Speed and World Angular Speed read the selected objects and ignore which curves are shown. Select a transform.

**Frame says "mixed" and won't take a number.** The picked keys are at different frames. Use `+=` or `-=` to shift them together.

**Shift+click in the viewport selects joints instead of keys.** The Curve Overlay is closed, or the cursor is over another viewport. The overlay draws in the last viewport the cursor entered.

**Swap Buffer does nothing.** Those curves have no snapshot yet. Run **Snapshot Buffer** first.

**Exported FBX has a key on every frame.** Curves with modifiers export sampled, so the modifiers come through.

## Options

| Command | What it does |
| --- | --- |
| `transformKeys(keys=..., timeScale=2, timePivot=1)` | Move and scale keys, as the tools do. |
| `blendKeys(mode="ease", amount=0.5)` | The tween slider. |
| `filterCurve(filter="simplify", tolerance=0.05)` | The filters. |
| `curveModifier("ball_translateY", type="noise", amplitude=2, period=12)` | Add or edit a modifier. |
| `keyTangent("ball.ty", time=1.0, lock=False)` | Break (or unify) a key's handles. |
