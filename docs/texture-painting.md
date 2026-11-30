# Texture painting

Paint material channels straight onto a mesh, in texture space and across UV seams. Lila stores your strokes, so you can rebuild a layer at any resolution.

## Get it working

1. Select the meshes to paint and run **Texture > New Texture Set**. Their materials pick the new set, which comes with a paint layer. Meshes still on Default first get a new material that they share. **Texture > New Texture Set per Material** makes one set for each material instead. It does this for the whole scene when nothing is selected.
2. Run **Texture > Texture Paint**. The Texture Set dock opens its Brush page.
3. Pick a tool tile, set the channel values, and drag on the mesh.

Each stroke is one undo step. **Rasterize Layer** in the brush page's **...** menu rebuilds the layer from its strokes.

A stroke can run across several meshes, even ones with different texture sets. Each gets its part, and one undo takes back all of it.

## Painting several meshes

Strokes reach the selected meshes and the meshes under selected groups, in the viewport and the 2D View. With nothing selected they reach all meshes. The status line's **meshes** field shows either a count of selected meshes or all.

A stroke paints all the texture sets under the brush. **Sets: Shown** in the Brush page limits it to the set the Texture Set dock shows.

**Symmetry** in the Brush page is only for painting and is separate from the mesh's symmetry for modelling and UVs. **Mesh** paints with the mesh's symmetry, radial included.

You pick a material's texture set with **Texture Set** in the Material Editor, just as you pick a texture file. Any number of materials can pick one set. Their uvs then share it, so lay them out side by side. A single map can come from a set too. Use the **Texture Sets** rows in that map's picker.

```python
texCreateSet("HullTex", materials=["M_Hull", "M_Canopy"])
setMaterialTexture("M_Wing", channel="roughness", textureSet="HullTex")
```

With **Follow** on, the Texture Set dock shows the set of the selected meshes, or no set when their materials have none.

## Raised and sunken shapes

Pick the **Normal** tool. **Raise** (the default) paints a raised plate. Overlapping strokes merge into one flat level, and the brush's falloff is the bevel. **Lower** cuts a recess. The number beside it sets how far, where 1 is the set's Height Depth. For a crisp rectangle, draw it with **Selection** first, then paint over it.

The shape goes into the set's height, which the layer stack turns into normals. It doesn't work on a set without a height channel. **Bump** and **Stamp** press a bump per dab or lay a normal map instead.

## Stencils

A stencil is a picture pinned to the screen that your strokes paint through. Use it as a mask for grunge, a decal shape or a photo colour.

1. Click the **Stencil** row in the Brush page (or **Texture > Load Stencil...**) and pick an image.
2. Hold **S** and drag to move it. Add **Shift** to rotate, **Ctrl** to scale. While rotating, hold **Ctrl** as well to snap to 15 degree steps.
3. Paint. **Mask** paints only where the picture is bright. **Colour** paints the picture's own colours into Base Color, with its alpha as the amount.

The stencil is stored with each stroke, so rebuilding the layer gives the same pixels even after you move or remove the stencil.

```python
texPaintStencil("C:/textures/grunge.png", mode="mask", scale=1.5, rotation=30)
```

A scripted stroke takes the same settings under `stencil`:

```python
texPaintStroke("Crate", points=[[300, 300, 1], [500, 300, 1]], view={"camera": "persp", "width": 1920, "height": 1080},
               stencil={"image": "C:/textures/grunge.png", "mode": "color", "tile": True})
```

## Path strokes

The **Path** tool paints one clean stroke along points you place, for seams, panel lines or cables.

1. Pick the **Path** tile and click points on the mesh. Drag while placing a point to curve the path through it. **Backspace** removes the last point.
2. Press **Enter** to paint it.
3. Drag any point afterwards to move the path. The stroke repaints from the new points as one undo step. Clicking away starts a new path.

**Texture > Paint Along Curve** paints along the selected scene curve instead, projected onto the mesh, with the current brush and channels. The Path tool can then edit it like any other path.

```python
texPaintPath("Crate", curve="seamCurve", radius=0.5, payload={"channels": {"baseColor": [0.1, 0.1, 0.1]}})
```

## Picking channel values

The **Picker** tile takes the values of all channels from the mesh at once, such as colour, roughness, metallic or height. You get the values the texture set evaluates to, without the lighting you see on screen.

1. Pick the **Picker** tile and click the mesh, the 2D View or the UV editor. The brush takes the values and goes back to the tool you had.
2. **Shift+click** saves the values as a swatch under **Swatches** instead. Click a swatch to paint with it, or right-click to remove it.
3. Turn on **Layer only** to pick the active paint layer's own paint and ignore the layers above and below.

```python
texSampleChannels("Crate", uv=[0.25, 0.5])
texSampleChannels("Crate", mesh="crate", position=[0, 10, 0], source="layer", layer="paint1")
```

## Selections, quick mask and locked faces

**Selection** draws a mask for the layer selected in the Texture Set dock:

1. Pick the **Selection** tile and a **Shape**: lasso, polygon (click corners, **Enter** closes) or rectangle.
2. Draw on the mesh. Only what the view sees is masked, unless **Only what the view sees** is off. **Shift** adds to the mask, **Ctrl** subtracts.
3. In the UV editor, drag a lasso in uv space to mask whole triangles.

On a paint layer, the selection goes into the layer's own mask. Any other layer gets a paint mask named Selection.

**Quick Mask** (Limit row) limits painting without changing any layer. Turn it on and paint the area, then turn it off. Later strokes and fills only paint inside that area. The clear button removes it. While there's an area, a red tint covers what strokes can't reach, on the mesh and in the 2D View. The eye button beside Quick Mask hides the tint. Set its colour and opacity in **Preferences > General > Textures**.

**Groups** are named face sets saved on the texture set. Select faces, then choose **...** > **New Group from Selected Faces**. You can then mask the active layer with the group, fill it or lock it. With **Lock** on, strokes and fills don't change its faces.

```python
texFaceGroup("Crate", "lid", faces=[4, 5, 6])
texSelectionMask("Crate", "L3", group="lid", mode="add")
texSelectionMask("Crate", "L3", rect=[100, 100, 400, 300], view={"camera": "persp", "width": 1920, "height": 1080})
```

## Gradients

The **Gradient** tile fills the mesh with the brush's channel values and fades them out along a drag.

1. Pick **Gradient** and a type: **Linear**, **Radial**, **Reflected** or **Angle**.
2. Drag on the mesh from where it should paint fully to where it fades out. **Ctrl** reverses it. In the 2D View or UV editor the drag is in uv space.
3. **Dither** breaks up banding in long, subtle gradients.

It paints into the active paint layer, or into the quick mask while Quick Mask is on. It doesn't change locked groups. Scripts can give a full ramp of values:

```python
texPaintStroke("Crate", "L2", stroke={"mesh": "crate", "payload": {"kind": "fill", "fillBy": "mesh", "gradient": {
    "type": "linear", "space": "uv", "start": [0, 0.5], "end": [1, 0.5],
    "stops": [{"position": 0, "channels": {"roughness": 0.2}}, {"position": 1, "channels": {"roughness": 0.9}}]}}})
```

## Editing strokes

You can edit the strokes on a paint layer after you paint them. Open **Strokes** at the bottom of the texture paint panel. It lists the active paint layer's strokes, newest first.

1. Select a stroke in the list, or click the pick button and then click it on the mesh.
2. Change its colour, its size (in percent) or its strength. The layer repaints from its strokes with the change.
3. Use the arrows to move it up or down the layer's order, or the bin to delete it.

Each change is one undo step.

```python
texStrokes("Crate", "L2")
texEditStroke("Crate", "L2", stroke=14, color=[0.8, 0.1, 0.1], sizeScale=1.5)
texDeleteStrokes("Crate", "L2", strokes=[15, 16])
```

## Patch Fill

Patch Fill removes a scratch, seam or logo by rebuilding it from what is around it.

**On the texture:**

1. Pick **Selection** and draw around what to remove, on the mesh or as a lasso in the UV editor.
2. Select the mesh too, so patches come only from the uv islands the selection is on. A selection that runs up to a uv seam then fills from both sides of it. The fill uses what's across the seam on the mesh, so the pattern continues over it. `acrossSeams=False` fills each island separately.
3. Click **Patch Fill** (beside **Shape**), or **Texture > Patch Fill Selection**.

All channels are filled from the same patches, so colour, roughness and normal match. The result is a new **Patch Fill** layer masked to the selection. Hide or delete it to undo the look.

**From the view:** With **Projection**, paint over what to remove, click **Patch Fill** in the buffer row, then **Project** (`Enter`). The fill comes from what the view shows around the strokes.

```python
texPatchFill("Crate", holeUv=[[0.4, 0.4], [0.6, 0.4], [0.6, 0.6], [0.4, 0.6]], mesh="|crate")
```

`patch` sets the patch size in texels. Larger patches copy bigger structures and smaller ones follow fine detail.

## When the mesh changes

You can unwrap the mesh again, remesh it or add edge loops without losing paint. Lila stores where on the surface each stroke was. When the mesh's triangles or uvs change, it finds the closest surface point for each stroke and repaints the layer. This works for brush strokes and whole-mesh fills. Fills of an island, polygon or selection aren't moved, because those parts no longer exist as they were. The log counts what was left out.

To move a look onto a different mesh (an old version onto a new one, a high mesh onto its low one), select the source mesh, then the target, and run **Texture > Transfer Texture Set**. The target gets a paint layer with all channels taken from the closest point of the source.

```python
texTransferSet("Crate", source="crate_v1", onto="crate_v2")
```

## Painting in an image editor

From the **Projection** tile:

1. Click **Edit...**. What the view shows of Base Color opens in your image editor (the system's, or the one set with **...** > **Image Editor...** in the Brush page), unlit, at the buffer's resolution.
2. Paint in the editor and save. Each save projects the picture back onto the mesh from the view it was taken in, into the active paint layer.

To project from the same view again, click the camera button by **View** and name it. Picking it later moves the viewport there, and projections and edits use that exact view.

```python
texProjectionView("Crate", "front", view={"camera": "persp", "width": 1920, "height": 1080})
texCaptureView("Crate", view="front", file="C:/edits/front.png")
```

## Brush limits

Use the limits in the Brush page to control where the brush paints. Tick **Cavity**, **AO** or **Height** and set the range it may paint in. You can also pick a face group under **Only group**, or raise **Facing** to fade out surfaces turned away from the view. Cavity and AO read the set's bake project maps, and height reads the set itself. Limits are saved with brush presets and with each stroke.

```python
texSaveBrushPreset("Edge Rust", payload={"channels": {"baseColor": [0.4, 0.15, 0.05]}, "limits": {"cavity": [0.6, 1.0]}})
```

## Particle brushes

With the Paint tile, **Particles** makes each dab release particles that move over the surface and paint as they go. **Drips**, **Rain** and **Sparks** run simple paths, and the rest simulate on the mesh. Gravity pulls the simulated ones down in world space and they crawl along the surface. They stick where it's too flat to slide, and pool where they stop.

| Particles | Looks like |
| --- | --- |
| Rust Run | Rust streaks pooling on ledges. |
| Leak | A wet run from each dab. |
| Rain Streaks | Thin grime washed down. |
| Dust Settle | Dust that slides off steep faces and settles on flat ones. |
| Burn | Charring clustered where you paint. |
| Scorch | Marks spreading out from a ring, fading at the tips. |

The library's Particles brushes set these up with fitting colours. The particles come from the stroke's seed, so rebuilding a layer from its strokes repaints the same particles.

## Mirroring in uv space

**UV mirror** in the Brush page mirrors your strokes in uv space as well. **U** mirrors across the left and right halves of the unwrap, and **V** across top and bottom. **Per island** mirrors within each uv island instead, for parts whose unwrap is symmetric on its own. It works on top of **Mirror**, and on meshes that aren't symmetric in shape.

## Tiling textures

For a texture that repeats (a trim sheet, a tiling material), tick **Tileable** in the texture set's settings. Strokes that reach past an edge of the uv square come in on the opposite edge, in the 3D view and the UV editor, so the texture tiles without seams. The 2D View tiles it 3 x 3 so you see the wrap as you paint.

```python
texSetSettings("Trim", {"tileable": True})
```

## Reveal

The **Reveal** tile paints a picture in through the brush, as if you scratch away a cover. Pick the picture in its row, then pick **Screen** to pin it to the view and paint it onto what's under it. Pick **UV** to lay it on the uvs, tiled by **Scale**.

## Painting a material

With the **Paint**, **Fill** or **Path** tile, **Material** in the Brush page paints a material's channels through the stroke instead of flat values. Only the ticked channels are painted.

To paint something you built from nodes:

1. Click **+** beside **Material** and name it. A texture set of its own opens in the Texture Graph, already picked as the brush's material.
2. Build the material in the Texture Graph and paint. Each stroke uses the graph as it is when the stroke starts.

A material or texture paints at its real-world size on all parts of the mesh, however dense their UVs are. **Scale** repeats it more often, and 2 is half size. The node button beside **Material** opens the picked material's nodes. A library material is first copied into the scene, and the brush then paints the copy. Any texture set in the scene appears in the list as **Scene: name**.

To get back to the default round brush after a preset, pick **Default** at the start of the brush presets, or **Reset Brush** in the Paint section's **...** menu. A brush preset doesn't change the tool you're on (Smudge, Blur, Clone...) unless it was made for another tool. Presets, smart materials, alphas, textures and library materials have a star. Click it to pin one to the top of its list.

**Varied** (beside **Scale**) hides the repeat of a tiling material or texture. It's split into hex cells with a random offset and turn each, and the cells blend at the seams. When Height is ticked, the higher cell wins at each seam, so the joins follow the content. Lower **Turn** for patterns with a direction, such as bricks or planks.

```python
texPaintStroke("Crate", stroke={"mesh": "crate", "payload": {"kind": "fill", "fillBy": "mesh",
    "channels": {"baseColor": [1, 1, 1], "height": 0.5},
    "source": {"library": "scene/MossBrush", "scale": 4, "tiling": {"rotate": 0.5, "contrast": 0.5, "jitter": 0.2}}}})
```

## Stroke methods

**Stroke** in the brush's stroke options sets how dabs are laid:

| Stroke | What it does |
| --- | --- |
| Airbrush | Adds paint while you hold the button, even without moving. Paint builds up over time at **Air rate** dabs a second. |
| Anchored | One dab where you press. Drag outward to size it and release to lay it. |
| Drag Dot | One dab that follows the drag and is painted where you let go. |

These work for all brushes that use the shared brush settings. Airbrush builds up over time in Texture Paint.

## Troubleshooting

**Only some of the meshes take paint.** Strokes reach the selected meshes only. Select them all, or select nothing.

**Another set's mesh takes no paint.** **Sets** is on **Shown**. Switch it to **All**.

**Two meshes take the same stroke.** Their materials pick the same set and their uvs overlap. Lay them out side by side, or pick separate sets.

**The brush says "material has no texture set".** The material under the brush picks none. Pick one in its **Texture Set**, or run **New Texture Set** with the mesh selected.

**Patch Fill says no patch fits.** The area around the selection is smaller than a patch, for example a hole filling most of a small uv island. Select less, or lower `patch`.

**Paint Along Curve paints the wrong mesh.** It paints the first mesh using the texture set's material. From Python, pass `mesh=` to pick one.

**The stroke paints nothing with a stencil on.** The stencil is dark (or transparent) under the stroke, or it was moved off screen. Turn on **Tile** or hold **S** and drag it back.

**"its stencil needs the view it was painted in" in the log.** The stroke was scripted with dabs in surface space and no view. Give it screen `points` and a `view`.

**A picture paints washed out or too dark.** An 8-bit picture (brush texture, stencil, reveal or projection) is read as sRGB where it paints Base Color or Emissive, and as stored where it paints data such as Roughness or Height. EXR and HDR files are always read as linear.

**"can't paint through itself" in the log.** The brush's material is the texture set being painted. Pick another material, or paint on another set.

**Layer only picks nothing.** The active layer has no paint at that spot, and the log says so.

**A selection masks nothing.** No layer is selected in the Texture Set dock, and the log says so. Select one and draw again.

**"dabs found no surface on the changed mesh".** Part of the surface a stroke painted was deleted or moved further than the brush's radius. Repaint it there.

**Transfer leaves parts empty.** Those texels had no source surface within maxDistance. The log counts them. Raise maxDistance or line the meshes up first.

**A limit does nothing and the log says the map is missing.** Cavity and AO need the set's bake project to have those maps. Bake them (**Baking**) or untick the limit.

## Options

| Option | What it does |
| --- | --- |
| Invert | Paints where the picture is dark instead. |
| Tile | Repeats the picture past its edges. |
