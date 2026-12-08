# Panels

> **Experimental:** Panels is subject to change and may lose data between versions. Feedback is welcome.

With Panels, you draw panel lines on a mesh and turn them into grooves or plates with gaps and bevels. You can also add rivets, bolts or surface patterns. These all update as you redraw the lines. The tools are in **Mesh > Panels**, also under **Sculpt > Hard Surface** and Shift+right-click while sculpting.

<!-- TODO image: a sci-fi shoulder plate with plates, gaps, rivets along the borders and a hex pattern (images/panels/overview.png) -->

## Get it working

1. Select a mesh and pick **Mesh > Panels > Layout Pencil**. Its palette opens with four modes: **Lines**, **Plates**, **Fasteners** and **Patterns**.
2. In **Lines**, draw on the surface. Strokes become clean straights, arcs and corners. They join the lines they touch and close into panels. Lines are mirrored across X unless you untick **Mirror X**.
3. Switch to **Plates** and click **Make Plates**. Each closed panel becomes a thick plate with a gap between it and its neighbours.
4. Switch to **Fasteners** and click **Add Fasteners**. This adds rivets on the plates along both sides of the lines.
5. Switch to **Patterns** and click **Add Pattern** to press a hex pattern into all the panels.

Each of these is a modifier on the mesh, so it updates when you redraw a line. You can turn it off or remove it in the Modifier Stack (Ctrl+M).

## Drawing lines

- **Redraw a line:** start a stroke on the line, heading along it, and draw the new shape. The section you draw over is replaced.
- **Straighten the end:** pause at the end of a stroke before letting go. Hold Shift while drawing to make all the pieces straight.
- **Erase:** Ctrl+drag across lines.
- **Smooth:** Shift+drag over lines. Shift+scroll sets the brush size.
- **Move a junction:** drag the dot that appears near the cursor. Double-click a junction to make it a sharp corner or a smooth one.
- **Select:** click a line, or double-click to also select the lines it runs straight into. A selected line shows points you can drag and a handle that drags out a parallel copy.
- **Loosen (L):** frees the selected lines so **Cleanup** refits them as you drag it.

**Cleanup** sets how much each stroke is tidied. At 0 you get the hand-drawn wobble, and at 1 it fits the fewest points.

With **Loop Spokes** (in the **Pencil** section), a stroke that closes on itself also gets spokes running out across the surface. Raising **Corner Bias** crowds them toward the loop's corners. Use it to lay out a mouth or an eye for a [Soft Net](soft-net.md).

## Random panels

**Mesh > Panels > Random Panels** fills the selected mesh with random rectangular panels. It puts a line on each sharp edge, then cuts each flat side in two again and again. Change **Seed** in the popup for another arrangement, and **Smallest Panel** for bigger or smaller panels. It replaces the lines you drew. The new lines go in a **Panels** set whose output is **None**, so they divide panels for plates without cutting grooves. Then make plates and raise **Variation** in **Plates** mode, so each plate gets a random extra thickness.

A side that bends too far to lay flat, like a sphere, gets no random lines and the log says so. Draw its lines with the pencil instead.

## Line sets

Each line belongs to a line set, and each set has its own width, depth, profile and output:

| Output | What the lines become |
| --- | --- |
| Geometry | Grooves cut into the mesh, with new edges along the profile. For low and mid poly meshes. |
| Sculpt | Grooves sunk into the existing points. For dense sculpt meshes. |
| Texture | The mesh doesn't change. The grooves go into the height map (see Texture maps). |
| Decal | Strips along the lines on a `LilaPanelLine` material slot, for mesh decals in Unreal. Run **Unreal Panel Line Materials** from the palette's overflow menu once. Meshes you send after that get `M_LilaPanelLine` on the slot, and you can use `MF_LilaPanelLine` in your own material. |
| None | Lines that only divide panels, for plates and patterns. |

New strokes go to the highlighted set. Right-click a set to rename it, change its output or remove it. With lines selected, **Width**, **Depth** and **Profile** change those lines only, and **Set** moves them to another set.

## Plates

**Variation** makes each plate up to that much thicker, picked at random per panel. **Height Seed** on the plates modifier in the Attribute Editor picks again.

In **Plates** mode, click a panel to give it its own **Elevation** or **Thickness**, or **Hide** it to leave a hole. **Reset Panel** puts it back. **Keep Mesh Under** leaves the mesh beneath the plates, for armour over a body.

With **Keep Mesh Under** on, Geometry lines also groove the mesh beneath the plates. Set their set to **None** if you only want the gaps.

## Fasteners and patterns

Fasteners are placed on whatever is under them, including plates. **Place** puts them on the lines, beside them on both sides, or in panel corners. **Lines** limits them to one line set. **Recess** presses a dip under each head on a dense mesh. **Convert to Instances** turns them into one fastener mesh placed many times, which Unreal gets as instanced static meshes.

Patterns follow each panel's own direction unless **Follow** is **Triplanar**. With **Where** set to **Picked**, click panels and tick **This Panel** to choose which ones get the pattern.

## Texture maps

**Bake Line Maps...** in the Lines palette's overflow menu writes three maps in the mesh's UVs: `_PanelHeight` (Texture lines as a height map), `_PanelId` (a flat colour per panel) and `_PanelLines` (a line mask). The baker offers the same as the **Panel Lines**, **Panel ID** and **Panel Line Height** maps, and the texture graph reads them through the **Panel Layout** node.

```python
panelLayoutBakeMaps("Hull", path="D:/textures", resolution=4096)
```

For geometry nodes, turn on **Write Attributes** on the layout modifier in the Attribute Editor. Each point gets `panelId`, `panelRandom` (0 to 1) and `panelLineDistance` (cm), which you read with a Named Attribute node.

## Troubleshooting

**The pencil doesn't draw.** It draws on the selected mesh. Select one and draw over it. The HUD at the top of the view says what the pencil is waiting for.

**Grooves look smeared on a low-poly mesh.** The line set is on **Sculpt**, which only moves existing points. Set it to **Geometry**.

**The layout says the mesh is too coarse.** Sculpt lines and patterns need points closer together than the line width or pattern scale. Add sculpt levels or subdivide under the layout, or use Geometry lines and a larger pattern scale.

**A plate is missing.** Its lines don't close. A panel needs a loop of lines all the way round. Draw the missing line so it touches both ends.

**Fasteners disappear into the gaps.** **Place** is set to **On Lines** while plates leave a gap there. Pick **Sides**.

## Python

```python
layout = panelLayout("Hull")[0]
panelLayoutStroke(layout, points=[[0, 10, 5], [20, 10, 5]])
randomPanels("Hull", seed=4, minPanel=0.15)
plates("Hull", gap=0.4, thickness=1.5, bevel=0.2, heightVariation=2.0)
fasteners("Hull", kind="hexBolt", placement="corners")
surfacePattern("Hull", pattern="diamondPlate", scale=1.5)
platesPanel("Hull", point=[5, 12, 20], hidden=True)
```

`panelLayoutInfo` lists the lines, junctions, panels and warnings. `panelLayoutQuery` samples the layout at points.
