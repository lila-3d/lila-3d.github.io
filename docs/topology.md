# Topology

Retopologize by hand or automatically, from the **Topology** menu or the **Topology Toolkit** (**Windows > Topology Toolkit**).

<!-- TODO image: a character half retopologised with patches, strips and cylinders (images/topology/overview.png) -->

## Getting started

1. Select the mesh to retopologize and click **New Mesh** in the toolkit, or pick a tool from **Topology**.
2. To resume later, select either the retopo or reference mesh and pick a tool again.

To edit a mesh you already have, such as a duplicate:

1. Select it and click **Edit Selected** in the toolkit. If it has no reference yet, click the mesh to use.
2. Click **Conform** to move all its points onto the reference, or **Smart** to also follow its shape. **Interior** and **Borders** do that for only the points inside the mesh or only its border.

> Set symmetry in the toolkit's Session section before you start.

## Hotkeys

| Key | In every topology tool |
| --- | --- |
| **Shift**-drag | Live relax under the brush |
| **Ctrl+Shift+MMB**-click a mesh | Make it the reference |
| **Shift**+scroll | Brush size, or a strip knot's width when over one. With the Pencil, the width of new guides (at 0 they are lines) |
| **Shift**-click in a gap | Fill it with a face between the retopo vertices around the cursor |
| **B**-drag | Brush size, or with the Pencil the width of new guides |
| **Ctrl+Shift**-click | Delete what is under the cursor (**Ctrl+Alt**-click too). A live strip, patch or other construct is deleted as one piece. After a freeze, only the clicked face or vertex is |
| **Delete** | Delete the active construct, or the picked Pencil guide |
| **Ctrl**+scroll over a live construct | Its main count (sides, quads along, points around) |
| **Ctrl+Alt**+scroll over a live construct | Its second count (pattern, rows, row density) |
| **Enter** | Freeze the active construct |
| **Esc** | Cancel, then leave the tool |

| Key | Tool |
| --- | --- |
| Drag from a guide's end | Pencil: continue that guide |
| **Ctrl**-drag | Pencil: erase guides |
| Click a guide, then draw over it | Pencil: redraw that part. Start and end on the guide to replace the part between; end off it to replace the rest of the guide from where you started |
| **MMB**-drag a guide | Pencil: bend it. The brush size sets how much of the guide follows |
| **Ctrl+MMB**-drag a guide | Pencil: move all of it |
| Drag inside a patch | Patch: pull its poles toward the cursor |
| Double-click a patch | Patch: reset the pull |
| **Shift**+scroll / **Ctrl+Shift**+scroll over a knot | Strip: width / twist there |
| Double-click a knot | Strip: corner on or off |
| Draw a closed line round an opening | Loops: rings of quads round a mouth, eye or nostril. Corners you draw line up through the rings. With symmetry, draw half of it, from the middle back to the middle. **Ctrl**+scroll over it for points round, **Ctrl+Alt**+scroll for more or fewer rings in the same band (Width in the toolkit widens it), **Shift**+scroll over a knot for more edges out of it, such as at a mouth corner |
| Click an open border | Cap: fill it with a quad grid that follows the surface. **Ctrl**+scroll over it for the next layout |
| Double-click inside a hole | Auto Region: mark the reference inside it |
| **Ctrl**+scroll / **Ctrl+Alt**+scroll over a handle | Handles: scale / turn |

## Quad Remesh

**Topology > Quad Remesh** rebuilds the selected mesh as quads automatically. See [Quad Remesh](quad-remesh.md).

## Troubleshooting

**"The border has N edges; quads need an even count".** Add or remove one point on the border, or **Ctrl**+scroll over a free side.

**"Edited by hand" in the constructs list.** The construct's faces changed outside its settings. The next setting change freezes it instead of regenerating it, so you don't lose your edits.

**Loops made nothing.** The line has to close: end it near where you started.

**A cylinder ring is missing.** The line has to cross the reference. The cut plane follows the line and your view direction, so draw across the limb instead of along it.

**Auto Region ran over most of the reference.** Double-click only inside a hole closed by retopo faces all round.

**A region doesn't join its border.** Its edge length is far from the border's. Set the toolkit's Edge length closer to the retopo mesh's.

**The reference shows through the retopo mesh.** Raise **Draw Offset** in the toolkit's Session section. It only changes how the retopo mesh draws. Exports and snapping use the real positions.

**"Over the region limit".** The edge length would make more than 50,000 faces. Set the region's **Faces**, or raise its **Edge Length**.
