# Sculpting

Sculpt directly on a mesh. Its subdivision levels are stored on the mesh between sessions, like a ZBrush subtool.

## Get it working

1. Select a mesh and pick **Sculpt > Sculpt**. The Sculpt panel opens and you sculpt the mesh itself, at level 0.
2. Press Ctrl+D (**Add Level** in the panel) for each subdivision level you want to sculpt detail on.
3. Pick a brush in the panel and drag on the mesh.
4. Pick **Sculpt > Exit Sculpt** when you're done. Each stroke goes into the mesh as you make it, so saving while you sculpt saves your work. The mesh is left at the level you were sculpting, with its levels stored on it.

To sculpt again, select the mesh and pick **Sculpt > Sculpt**. All the levels come back, and you start on the level you left from. To throw away strokes, undo them.

| Key | Does |
| --- | --- |
| D | Next finer level |
| Shift+D | Next coarser level |
| Ctrl+D | Add a level by subdividing the finest once more |
| Ctrl while stroking | Inverts the brush (dig, unmask, unfreeze, magnify). On Grab, moves along the surface normal. Drag up to pull out, down to push in |
| Shift while stroking | Smooths for that stroke. On Paint and Mask, blurs the color or mask instead and doesn't change the surface |
| Shift+Alt+right-drag | Moves the light. Drag sideways to turn it, or up and down to set how far it is off your view |
| Shift+Alt+right-click | Resets the light |
| F or B held + drag | Brush radius (F tapped still frames the selection) |
| M or Shift+F held + drag | Brush strength |
| Shift+F tapped | The wireframe on or off |
| `[` `]` | Radius smaller, larger |
| Shift+right-click | Brushes, masks, levels and the hard-surface tools ([Panels](panels.md)) |
| Esc | Leaves the tool. Sculpt mode is still on until Exit Sculpt |

For lighting that shows surface form, turn on **Sculpt Lighting** in the panel's **Display** section.

The level keys work while the sculpt tool is active. Each stroke and each level change is one undo step. Tumbling orbits round your last stroke.

To make your own brushes, presets and alphas, see [Brushes, presets and alphas](sculpt-brushes.md).

## Subdivision levels

Level 0 is the mesh's cage and each level above has four times the faces. Block out broad forms on a low level and detail on a high one. If you step down and reshape, the finer detail follows when you step back up.

- **Delete Higher** drops the levels above the current one.
- **Delete Lower** makes the current level the new level 0.
- **Reconstruct** rebuilds a level below level 0 from a mesh that was already subdivided, so you can block out forms on it. The mesh must be all quads in the pattern a subdivision makes.
- **Sculpt > Voxel Remesh** (in the panel's **...** menu) replaces the sculpt with an even remesh, for when the topology is in the way. It removes UVs and levels but keeps polypaint.

You can move points outside sculpt mode without losing the levels, and the detail follows the moved shape. An edit that changes the mesh's topology, like an extrude, asks whether to undo it or delete the levels.

## Low and high poly

Keep your low poly as its own mesh by duplicating it and sculpting the copy. While sculpting:

- **Duplicate** copies the mesh at the current level beside it in the Outliner as `<mesh>_level<N>`, selects the copy and exits.
- **Duplicate and Hide** makes the same copy hidden and doesn't exit. Use it to save a level to bake from while you're sculpting.

To bake, name the high poly `<low>_high` and pick **Auto Group by Name** in **Bake > Baker**. To move a low poly onto a sculpt, select the sculpt, then the low poly, and pick **Sculpt > Transfer Shape (High to Low)**.

## Polypaint

1. Pick the **Paint** brush, or tick **Paint While Sculpting** to color as you shape. The mask shields points from paint. Add **Only Where It Digs** and the color goes only where a stroke cuts in, so Dam Standard lines come out painted along their grooves.
2. The mesh gets a `polypaint` color set at its current level as you paint.
3. To bake it, set the Base Colour map's **Source** to `vertexColor` in the baker.

## Texture painting

To paint the mesh's texture set while in Sculpt, click **Paint > Paint Texture** in the Sculpt panel. The sculpt switches to **Mesh Material** and to the [texture paint](texture-painting.md) tool, which paints on the sculpted surface. Press `Esc` to go back to the sculpt brush.

Strokes are stored on the level you paint at. After a level change, they are moved onto the new surface as when the [mesh changes](texture-painting.md#when-the-mesh-changes).

## Troubleshooting

**Sculpt does nothing and the log says `select a mesh`.** You don't have a mesh selected. Select the mesh itself instead of its group.

**Sculpting again starts at level 0 with no levels.** The mesh's topology changed since you exited and you kept the edit, so the levels were removed. Undo back past that edit to get them.

**Reconstruct says the mesh isn't a subdivided mesh.** It has triangles, n-gons, or quads that don't follow a subdivision's pattern. Reconstruct only works on meshes made by subdividing.

**The sculpt draws in clay instead of its material.** **Display > Material** is set to a preview material. Pick **Mesh Material**.

**Auto Group by Name doesn't pair the low and high poly.** The high must be named `<low>_high` for the low poly's current name.

**Undo jumps the view.** Undoing a stroke puts the tumble point back where it was before a large move. Turn it off in **Preferences > Viewport > Camera**.

## Options

| Option | What it does |
| --- | --- |
| **Symmetry Line** | The red line along the mesh's mirror plane. |
| **Shared** | Which of **Radius**, **Strength** and **Stroke** are the same for all brushes. |
| **Display > Material** | **Mesh Material** draws the mesh's own materials. The others are preview materials for sculpting. |
| **Sculpt > Delete Sculpt Levels** | Removes the stored levels from the selected meshes, leaving each at its current level. |
