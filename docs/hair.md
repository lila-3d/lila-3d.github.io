# Hair

Draw stylized hair as locks on a head and style it with sliders. You can settle it onto the scalp, then join it into one mesh for retopology.

For realistic hair and fur grown as thousands of strands, use [Groom strands](groom-strands.md) instead.

![A character with drawn locks split, settled on the head and falling over the face](images/hair/hair.png)

## Get it working

1. Select the head mesh and run **Curves > Groom > New Groom**. You get `HairGroom` (which stores the guides), `HairGuides` (the curves that show them, which you draw and brush) and `HairLocks` (the mesh). Guides mirror across X.
2. Run **Curves > Groom > Draw Hair** and drag on the head from where the lock grows. Past the edge of the head the stroke continues at that depth, so you can draw a lock falling off it. Pen pressure sets the width along the lock.
3. Run **Curves > Groom > Groom Brushes** and brush the guides. **Comb** drags them, **Smooth** relaxes kinks and **Lift** stands them up. **Place** adds guides where you click or drag. Each stroke shows live and undoes in one step.
4. Add looks from **Curves > Groom > Style**. Start with **Split** for chunks of chunks. You can then add **Clump**, **Curl**, **Wave** or **Frizz**. There's also **Noise**, **Length**, **Cut** and **Flyaways**. Each one appears in the **Groom** section of the Attribute Editor with its settings, where you also turn it off, reorder or remove it.
5. Run **Curves > Groom > Settle Hair** to drop the locks onto the scalp and onto each other under gravity.
6. Run **Curves > Groom > Hair Shell** to make `HairShell`, one closed mesh over all the locks. Set **Quads** in its option box to get the quad remeshed shell too, ready for retopology. For a toon game mesh in one step, see [Anime hair](anime-hair.md).

For a quick start, pick a look from **Apply Preset...** in the **Groom** section instead of building the stack by hand.

```python
g = createGroom("head", width=7.0)
groomDraw(g["groom"], points=[[0, 135, 0], [10, 125, 5], [20, 105, 10]])
split = groomAddStyle(g["groom"], style="split", count=3)
groomStack(g["groom"], edit="set", node=split, params='{"spread": 1.5}')
groomSettle(g["groom"])
groomShell(g["groom"], voxelSize=0.4)
```

## Troubleshooting

**Draw Hair says to select a groom.** Select the guides, locks or shell of a groom, or the head mesh to start one.

**Locks sink into the head.** The head isn't the groom surface. Select the guides and the head and run **Curves > Groom > Set Groom Surface**.

**Locks sink into a face modelled apart from the skull.** Hair grows from one scalp mesh. Select the groom and the face and run **Curves > Groom > Hair Colliders**, and the locks rest on the face and you can draw over it. To set this up from the start, select the skull first and then the face when you run **New Groom**.

**Locks look doubled.** Guides mirror across X, so draw one side only, or turn off **Mirror X** in the **Groom** palette.

**HairGuides stops following the groom.** A curve command that rewrites a curve's points cut its link. Run `connectAttr("HairGroom.outGuides", "HairGuides.create")` to show the groom's guides again.

**Settle leaves locks moving.** Run it again, or raise **steps** in its option box. Lower **slip** so locks stick where they land.

**The shell has gaps between locks.** Raise the shell's **Blend**. Lower **Voxel Size** for finer detail.

**The shell's tips merge.** Set the shell's **Tip Blend** lower than **Blend**, so the locks join at the roots and stay apart at the tips.

## Options

Draw Hair and Groom Brushes open the **Groom** palette, where you pick the next stroke (lock, braid, rope, ringlet, part, ponytail, bun, bangs) or the brush. **Part** turns nearby locks away from the line you drag. **Ponytail** and **Bun** gather where you click, and **Bangs** run along the drag. Each kind has its own settings. Middle-click a field to reset it, or use **Reset** for all of the current mode or brush. **B**+drag sets the width, and dragging up and down sets the thickness (the length for ponytail, bun and bangs, the reach for a parting). **Show keys** lists each tool's keys in the corner of the view.

With **Mirror X** on, draw one side. A lock you start within its width of the middle is rooted on the mirror line, and one you draw along the line becomes a single centred lock. Hold **X** to widen that reach. Brushing either side edits the guides.

| Groom brush | Does |
| --- | --- |
| Place, Draw | Adds a guide where you click, many along a drag, or one in the shape you draw |
| Part | Draws a part on the scalp that hair doesn't cross |
| Flow | Lays flow arrows along the stroke. **Place** in its settings puts a whorl or a parting point instead |
| Comb, Slide | Drags the guides, or slides their roots along the scalp |
| Smooth | Relaxes kinks |
| Lift, Swing, Attract | Stands guides up, swings them round the root, or pulls tips together. **Ctrl** reverses |
| Tube | Paints the lock's width, flatness or twist |
| Cut, Length, Erase | Trims, grows or removes the guides under the brush |
| Length Keys | Click to drop keys on the scalp and drag them to scale lengths. **Enter** applies |
| Paint, Freeze | Paints a guide attribute or scalp map. Freeze protects guides from all brushes |

Shift+drag smooths with any groom brush. The palette shows only the picked brush's settings.

| Lock brush | Does |
| --- | --- |
| Grab | Moves the locks under the brush but not their roots |
| Twist, Widen | Turns or widens the lock. **Ctrl** reverses |
| Flatten | Presses the lock onto the scalp. **Ctrl** lifts it |
| Curl, Frizz, Clump | Paints more of that modifier where you brush |
| Split, Merge | Splits one lock into two, or merges the locks under the brush into one |
| Settle | Settles only what is under the brush |

- With the guides selected and no tool active, each lock shows two handles. Drag the square to widen it, or drag the circle sideways to twist it. Hold **Ctrl** to drag finer.
- Grab settles the locks around it as it moves, so they make room. Turn it off with **Settle While Grabbing** in the **Groom** palette.
- **Save Preset** in the **Groom** section saves the lock settings and styles, and optionally the guides. When you load a preset onto another head, the guides stretch to fit it. Presets are `.lilagroom` files in `groom` folders: Lila's, the studio's, yours and the project's.
- `HairGroom` sets how a lock looks. It has the width and width ramp, thickness, twist and atlas cells. Its profile can be a tube, ribbon, crescent, teardrop or custom.
- Settle stacks locks in the order you drew them, with later locks on top.
- `HairGroom.outStrands` grows strands interpolated from the styled locks, the way [Groom strands](groom-strands.md) grows them.
- UVs run root at the top to tip at the bottom of each lock's atlas cell.
