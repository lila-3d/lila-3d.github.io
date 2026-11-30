# Path traced view

The path-traced view shows your scene with bounced light from the environment and the scene's lights, including reflections and soft shadows. It refines while the view isn't moving, so you can judge a texture set the way a final render would show it.

## Get it working

1. Choose **Display > Path Traced** (also in the viewport's display popup, next to Antialiasing).
2. Stop moving the camera, and the noise clears over a second or two.
3. Paint, move the camera or change a material. The view starts again from a few samples and refines.

```python
pathTracedView(enable=True)
```

It is lit by the viewport's environment (**Display > Environment**), with its rotation and intensity, plus the lights in the scene. Texture sets, opacity cutouts, translucency and emissive maps all show. Wires, gizmos and the HUD still draw over it.

## Troubleshooting

**A message says Path Traced needs a GPU with ray tracing.** The GPU or driver has no ray queries. The viewport stays shaded. Update the driver, or use a GPU from the last few generations.

**The view never settles.** Something is still changing, such as a playing animation, a live simulation or a tool that redraws each frame. Pause it.

**Bright speckles in glossy areas.** Those are rare light paths. They fade as samples come in, and raising `samples` lets it run longer.

**Sculpting or modelling feels slow.** Each change starts the image over. Turn the view off while you edit geometry.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `enable` | off | Path traces all viewports. |
| `bounces` | `4` | Most surfaces a path bounces off. More brightens deep crevices and glass, and costs time. |
| `samples` | `1024` | Samples per pixel the image refines to, then the GPU rests. |
| `denoise` | on | Smooths the first samples' noise along surfaces, and fades out as samples come in. Also **Display > Path Traced Denoise**. |

`viewportStats()` reports `pathSamples`, the samples behind the image so far.
