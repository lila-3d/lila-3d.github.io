# Gaussian splats

Import a Gaussian splat capture of a real place and Lila makes collision for it. One click on **Send to Unreal** puts both in your level.

![An apartment capture in Lila's viewport: living room, dining table and kitchen as splats](images/gaussian-splats/apartment.webp)

## Get it working

To try it with a real capture, open **Apartment** under **Examples > Captures** on the Welcome screen. It's an 8 MB download of an apartment and its courtyard (Stéphane Agullo, CC BY 4.0), already levelled and with its collision made.

1. **File > Import...** the splat file from your trainer or capture app. Lila reads `.ply`, `.sog`, `.spz` and `.splat`. It turns the capture upright and puts its floor at height 0, with the walls square to the axes.
2. **Modify > Gaussian Splat > Make Collision**. Lila puts the boxes in a `UCX_` mesh under the splat and draws it as a grey wireframe. Select it in the Outliner to move or delete boxes.
3. Click **Send to Unreal** on the top bar with the splat selected. It arrives in the open level as tiled static meshes with LODs, and a hidden actor has the collision. When you save the Lila scene after changing the splat, Lila sends it again.

```python
importGaussianSplat("D:/captures/house.ply")
splatCollision("house")
unrealSendSplat("house", wait=True)
```

## Clean up a capture

Most captures have blurry sky and stray blobs around the edges. Raise the splat's **floaters** or **maxSize** to drop them. For a tighter cut, **Modify > Gaussian Splat > Add Clip Box** and shrink the box around the part you want. Lila leaves out what is outside the box in the view, in the collision and in Unreal.

## Troubleshooting

**The capture comes in on its side or upside down.** Lila couldn't tell the file's axes. Import again with `frame="yUp"` (or `"zUp"`), then **Modify > Gaussian Splat > Level Capture**.

**"no floor or ceiling within 35 degrees of up".** Levelling only corrects a capture that is roughly upright. Rotate it close to upright by hand, then **Level Capture**.

**Collision closes a doorway.** Gaps narrower than **fillHoles** (30 cm) are closed. Run `splatCollision(splat, fillHoles=15)`, or delete the box in the `UCX_` mesh.

**Collision is missing on parts of a wall or floor.** That part of the capture is too faint or blurry. Lower **minDensity**, for example `splatCollision(splat, minDensity=0.25)`.

**Lots of small boxes around the edges.** Make Collision already drops blobs that float, blobs below a floor, and blobs much fainter than the walls. Raise the splat's **floaters** or cut the rest off with a clip box, then make the collision again. `splatCollision` returns **coverage** and **freeSpace** to compare runs: how much of the capture's surface the boxes reach, and how much room to stand they leave.

**"predates Gaussian splats" when sending.** The LilaLink plugin in that editor is older than Lila. Update it with **File > Install LilaLink in Project...**.

**Colours in Unreal differ from Lila.** The material undoes Unreal's exposure and default tonemapper, so the splats show the colours they were captured with. If your Post Process Volume changes the film curve or picks the Standard ACES tonemapper, set **MatchCapture** to 0 on `M_LilaGaussianSplat` and grade the splats like any emissive.

**Grainy splats in Unreal.** The material dithers its opacity so the splats don't need sorting, and TSR or TAA smooths the dither out. In VR with the forward renderer and MSAA it uses alpha to coverage instead.

**Slow in Unreal.** Send fewer splats with `unrealSendSplat(splat, maxSplats=1500000)`. Lila sends the most visible ones.

## Options

| Attribute | Default | What it does |
| --- | --- | --- |
| **unitScale** | 100 | cm per file unit. Capture apps write metres. |
| **minOpacity** | 0.05 | Splats fainter than this are dropped. |
| **maxSize** | 0 | Splats larger than this many cm are dropped. 0 keeps every size. |
| **floaters** | 0.2 | Detached clusters smaller than this percent of the splats are dropped. |
| **shDegree** | 3 | View-dependent colour detail, 0 to 3. Captures over 2 million splats draw with less in the view to save memory. |
| **splatScale** | 1 | Scales every splat's size in the view. |
| **clipBoxes**, **clipMode** | inside | The clip boxes and whether they keep or cut their inside. |

In Unreal, the tiles use `M_LilaGaussianSplat`, which calls the material function `MF_LilaGaussianSplat`. To change how the splats look, use the function in your own unlit, masked material with **Dither Opacity Mask** on. Its **Brightness** parameter scales the colour, **MatchCapture** turns the exposure and tonemapper correction on or off, and **SplatScale** and **OpacityScale** scale the splats.
