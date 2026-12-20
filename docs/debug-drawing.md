# Debug drawing

Draw lines, boxes, spheres, arrows, icons and text in all viewports from a script or extension, like Unreal's `DrawDebugHelpers`.

> Available for Python (`lila.debug_draw`, the Kismet argument order in snake_case) and C++ (`#include <lila/DebugDraw.h>`, `lila::debugDraw`).

## Get it working

1. Open the script editor and run:

```python
from lila import debug_draw as dd
from lila.math import LinearColor, Rotator, Vector

dd.draw_debug_line((0, 0, 0), (0, 100, 0), LinearColor.RED, thickness=2)
dd.draw_debug_box(Vector(0, 50, 0), Vector(50, 50, 50), LinearColor.YELLOW, rotation=Rotator(yaw=45))
dd.draw_debug_sphere((100, 50, 0), 40)
dd.draw_debug_string((0, 120, 0), "spawn")
dd.draw_debug_icon((0, 150, 0), "map-pin", size=32)
```

2. They show in all views and expire after 5 s.

![A circle and its 8 points drawn from the script editor](images/debug-drawing/circle-points.png)

Icons take the name of a [Tabler icon](https://tabler.io/icons) or the path of an SVG or image file. For icons that save with the scene, use [scene icons](reference-images.md#scene-icons).

Each draw has a `duration` in seconds. Pass `0` to draw it for the next redraw only, if your code redraws on each change.

Draws that stay need `persistent=True` and a channel, and you clear them:

```python
ch = dd.channel("my_tool")
dd.draw_debug_lines(path_points, LinearColor.GREEN, persistent=True, channel=ch)
...
ch.clear()        # or ch.remove() when done with the channel for good
```

The same in C++, with the channel owned by your extension:

```cpp
#include <lila/DebugDraw.h>

namespace dd = lila::debugDraw;
dd::Channel ch = dd::channel(ctx, "paths");     // removed with what it holds when the extension unloads
dd::lines(points, false, {.color = lila::math::LinearColor::green(), .persistent = true, .channel = ch});
dd::sphere(center, 50.0, 16, {.duration = 0});  // the next redraw only
```

Lila clears all channels on **File > New** and **Open**, and **Show > Clear Debug Drawing** in the hotbox clears all debug drawing. **Show > Debug Drawing** hides it without clearing.

Calls are safe from any thread, including Python threads. In `lilabatch` the draws are stored and expire the same way, but they aren't shown.

## Troubleshooting

**Your drawing doesn't show.** Check **Show > Debug Drawing** is on. Then look in the log for a `debug draw:` warning: NaN or infinite positions and draws over 10,000 km from the origin are dropped.

**`persistent draws need a channel`.** Pass `channel=dd.channel("name")` along with `persistent=True`.

**The oldest lines vanish, with an `over the limit` warning.** Something draws on each redraw without `duration=0`, or never clears its channel. Find it, or raise the limit (below).

**Thick lines look thin.** `thickness` is in pixels and capped at 32; the GPU may cap it lower.

**Points and text show through walls.** They always draw over surfaces. Lines and boxes are depth tested unless `on_top=True`.

## Options

In the general prefs (`lila.prefs.set("general", key, value)`):

| Key | Default | What it does |
| --- | --- | --- |
| `/debugDraw/show` | `true` | Shows debug drawing in the views. |
| `/debugDraw/defaultDuration` | `5` | Seconds a draw lasts when it gives no duration. |
| `/debugDraw/maxDuration` | `3600` | Longest duration a draw that is not persistent may ask for. |
| `/debugDraw/maxPrimitives` | `1000000` | Lines and triangles kept at once; the oldest go first. |
| `/debugDraw/maxPoints` | `100000` | Points kept at once. |
| `/debugDraw/maxTexts` | `10000` | Strings kept at once. |

Segment counts are clamped to 3 to 256 and strings to 1024 bytes, with a warning.
