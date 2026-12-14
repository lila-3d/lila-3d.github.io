# Trim Sheets

A trim sheet is one tiling texture of bevelled strips and panels, shared by all the meshes mapped onto it. You make one from a preset, bake and texture it, then map meshes onto it by hand or automatically and send it to Unreal.

## Get it working

1. In the Level Toolkit's **Trim Sheets** section, pick a preset and press **New**. Lila generates the sheet and bakes it (normal, AO, curvature, height, cavity). The first time takes a few seconds.
2. Under **Sheet**, press **Texture** to put the preset's smart material on it. Wear, dirt and chips follow the baked bevels.
3. Choose **Level > Trim Sheets > Test Blockout** to see it on a blockout (wall, beam, steps, pillar, slab) at real sizes.
4. Select faces or meshes and press **Auto Trim** (under **Map**). Each island goes to the trim that fits its shape and world size, running up the trim where its faces stand up. Faces taller than the tallest strip are cut into courses at that strip's height, so a wall becomes rows of boards or panels at true scale (`trimAuto(sliceOversized=False)` leaves them uncut). Press **Next Best** for the next-best fit, or click a trim in the palette to put the selection on that one.
5. Press **Send to Unreal** to send it (connected with `unrealConnect()`).

```python
trimSheetCreate(preset="industrialMetal")
trimSheetTexture()
trimAuto()                      # on the selection
trimSheetSend(wait=True)
```

<!-- TODO image: a blockout building trimmed in one click, next to the sheet (images/trim-sheets/auto.png) -->

Sheets are `.lilatrim` files in `<workspace>/TrimSheets`, and their textures are beside them in `<name>_Textures`. Meshes mapped onto a sheet use the material `M_<name>`. If Unreal doesn't have the sheet's meshes yet, `trimSheetSend` maps and sends them too. It returns which slots got which instance.

There are metal, hull, wood, concrete and hotspot presets, and three more families:

- **Monumental Stone**, at 32 px per metre with bands metres tall: glyph bands, key borders, channels, mouldings, fluting, dentils, stepped transitions, chipped ashlar.
- **Industrial Frame**: rails, conduits, grating, hazard bands, housings.
- **Starfighter Facility**: deck grating and tread, bulkheads, gantries, service vents, equipment surrounds.

Without a preset the sheet starts blank: `trimSheetCreate(name="T_Hall", width=2048, height=1024, pxPerM=128, strips=[512, 256, 128])`.

### Lay out your own

**Level > Trim Sheets > Trim Sheet Editor** shows the current sheet over its bake. Drag a border to resize a strip or a row (it snaps to the mip grid; hold Shift for single pixels), or right-click a trim to split or delete it. Press **Bake** when done. Profile changes rebake only the trims you changed. Double-click a trim to map the selection onto it.

Start from **Power-of-Two Ladder** for a plain layout to divide up, or import one with `trimSheetImport("layout.rect", width=2048, height=2048)`. It reads a Valve `.rect`, an SVG of rectangles, an ID map image, or a mesh's UV islands.

### Texture and paint

`trimSheetTexture(material=...)` adds a smart material on top of the last, and `trims=` limits it to some trims by index, name or tag:

```python
trimSheetTexture(material="Rusty Iron", trims=["edge"])   # only the thin edge strips rust
trimSheetTexture(replace=True)                            # start over from the sheet's own material
```

Smart materials whose names start with **Trim** vary tone strip by strip and only put wear on the bevels. Others treat the sheet as one surface. The texture set is `TS_<name>` in the Texture Set panel, and the **Sheet Bake** layer at the bottom has the baked normal and AO. Three texture nodes read the sheet:

- **Trim Mask** is white on trims first to last.
- **Trim Gradient** gives a texel's position inside its trim, plus a random value per trim.
- **Trim Sheet Normal**

**Paint** puts a flat `<name>_Sheet` plane in the scene and starts texture painting on it. The strokes show on all meshes using the sheet. You can also paint the sheet in the UV editor.

### Palettes: one layout, several materials

A palette is another material family on the same layout and bake. For example, you can have rusted and painted steel on one industrial sheet, or sandstone and basalt on one stone sheet. Each has its own texture set and becomes its own instance `MI_<sheet>_<palette>` of the trim master in Unreal.

```python
trimPaletteAdd("Rust", material="Trim Rusty Iron", vectors={"Tint": [0.35, 0.2, 0.12]}, scalars={"EdgeWear": 2.0})
trimSheetTexture(palette="Rust")      # its own set, TS_<sheet>_Rust
trimAuto(palette="Rust")              # map the selection onto it
trimPaletteAssign(palette="Default")  # move mapped faces back, uvs kept
```

`scalars`, `vectors` and `switches` are parameters of the Unreal instance. Faces keep their palette through **Shift** and re-maps unless `palette=` says otherwise.

### Check the mapping

`trimCheck()` checks all trimmed meshes (or the selection) island by island. It checks:

- Texel density against the sheet (or `targetPxPerM=`).
- The trim, and how far off it an island runs.
- Orientation, mirroring and stretch.
- Strips crossed.
- The mip its trim is clean down to.
- Whether the trim's smallest feature is readable at `distance=` cm on a `screenHeight=` display.
- Neighbours repeating the same trim at the same offset.

`showIssues=True` paints problem islands red.

```python
trimCheck(distance=3000, screenHeight=2160)["issues"]   # e.g. {"unreadable": 4, "repeats": 2}
```

`uvLayout` counts trim faces sharing texels as `trimOverlapFaces`, not as overlaps. `uvTexelDensity(density=...)` leaves trimmed islands on their trims. To take them off, add `trims="rescale"`.

### Edges, curves and decals

| Tool | What it makes |
| --- | --- |
| **Chamfer** (`trimEdges`) | Chamfers the selected edges and maps the chamfers onto a thin edge strip, with weighted normals so the big faces shade flat. |
| **Strip** (`trimDecal`) | A strip floating over the selected edges, half on each face, with its crest on the edge. It's a separate mesh, `<mesh>_Decal`. |
| **Groove** (`trimDecal(cut=True)`) | The same strip carved into the mesh as a groove `depth` cm deep. |
| **Curve** (`trimAlongCurve`) | A strip along the selected curves, tiling without stretching, with caps from the sheet's `cap`-tagged trim at the ends. `orient="wall"` stands it up. |

### Unique decals

When something doesn't suit a trim (an inscription, a landmark, damage), make a decal at its true size and place it:

```python
trimDecalCreate("TempleWords", kind="inscription", width=1200, height=180, seed=3)   # or border, damage, relief with high=[meshes]
trimDecalPlace("TempleWords", position=[0, 400, -2500], normal=[0, 0, 1])
trimDecalSend()
```

The bake adds an opacity mask (where the relief stands off the flat surround) and a base colour. The decal is a `.lilatrim` in `<workspace>/TrimSheets/Decals`, so `trimSheetTexture(sheet=...)` and `trimSheetPaint(sheet=...)` texture or paint it. In Unreal each placed quad becomes a deferred decal actor that projects `decalDepth` into the surface and uses an instance of `M_LilaDecal`. For your own decal materials, use `MF_LilaDecal`.

### Live

`trimLive()` adds a **trimHotspot** modifier to the selected meshes, which re-maps them when the mesh under the modifier or the sheet's layout changes. In geometry nodes, the **Hotspot UV** node does the same. The **Trim Sheet Generator** node outputs a sheet's high and low.

## Troubleshooting

**Auto puts a face on a trim that is far too big or small.** The sheet has no trim near its world size. `trimAuto(showError=True)` paints poor matches red in the colour set `trimError`. Change the sheet's **pxPerM** (`trimSheetEdit(values={"pxPerM": 1024})`) or add a strip of that height.

**Strips show a seam where the texture repeats.** Rebake with `trimSheetBake()`, which reports `seamError`. A value above about 0.02 means the sheet was baked without tiling (a hand-made high that doesn't run past the sheet's sides).

**The smart material covers the whole sheet when it should be on some trims.** `trims=` was a tag no trim has. `trimSheetInfo()` lists each trim's tags.

**Unreal shows the plain procedural paint, not the textured sheet.** Send again after **Texture**, because the instance's **UsePaintedMaps** switch turns on only when the sheet has a texture set.

**"the LilaLink plugin in this editor is too old for trim sheets" (or "for decals").** Update LilaLink with **File > Install LilaLink in Project...**.

**`trimSheetSend(meshes="mapped")` fails listing meshes.** Those meshes use the sheet but Unreal doesn't have them. Leave `meshes` at `send`, or send them first with `unrealMap` and `unrealSync`.

**A decal shows as a dark box in Unreal.** Its opacity map is missing or empty. Rebake it (`trimSheetBake(sheet=...)`) and send again. If a decal faces the wrong way, place it with `normal=` pointing out of the surface.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `pxPerM` | per preset | Texels per metre. Sets the world size of the trims. |
| `padding` | 8 | Texels dilated past each trim when baking. |
| `mipLevel` | 3 | Borders on multiples of 2^mipLevel px are clean down to that mip. The editor snaps to it. |
| `maps` | normal, ao, curvature, height, cavity, detailNormal | What the bake writes. With `detailNormal`, Lila and Unreal rebuild the relief's normals from the height, so the sides of dentils and carvings light as walls. The instance's **UseHeightNormals** switch turns it off. |
| `supersampling` | 16 | Samples per texel when baking. |
| `high` | none | Scene meshes baked as extra high poly detail (see the tutorial below). |
| `highReplaces` | `false` | The `high` meshes replace the generated relief instead of adding to it. |

Change any of them with `trimSheetEdit(values={...})` and rebake. In Unreal, `M_LilaTrim` in `/Game/LilaLink/Masters` is made once, and you can edit it after that. `trimSheetSend(regenerateMaster=True)` rebuilds it.

---

# Tutorial: a carved stone frieze

![What you'll make: a sandstone wall with a rosette frieze and a dentil course, all from one trim sheet](images/trim-sheets/tutorial-hero.png)

Build the sheet behind the wall above, then the wall.

## 1. Start a new sheet

Open **Level > Level Toolkit** and expand **Trim Sheets**. Pick **Power-of-Two Ladder** in the preset list and press **New**. You get plain strips of 512 down to 16 px on a sheet 200 cm across, already baked.

![The Trim Sheets section after New: the ladder's strips in the palette](images/trim-sheets/tutorial-1-new.png)

## 2. Lay out the strips

Press **Layout** to open the Trim Sheet Editor.

1. Right-click the top strip and choose **Split Across**. It becomes two 256 px strips.
2. Click each strip, then set its **Name**, **Style** and **Bevel** below the canvas:

| Strip | Name | Style |
| --- | --- | --- |
| 0 | Frieze | recessed |
| 1 | Panel | raised |
| 2 | Courses | groove |
| 3 | Dentils | step |
| 4 | Torus | halfPipe |
| 5 | Bead | halfPipe |

Give all the strips the same **Bevel** (6 px here), including the two thin edge strips at the bottom. The editor warns in orange until they match, because the edges would show at different widths on the same model.

![Editing the Frieze strip in the Trim Sheet Editor](images/trim-sheets/tutorial-2-editor.png)

3. Press **Bake**.

![The strips baked with their profiles](images/trim-sheets/tutorial-3-profiles.png)

## 3. Model the carved detail

A profile is only a cross section, so you model any detail that repeats along a strip.

Choose **Level > Trim Sheets > Show Sheet High/Low**. The sheet's high poly, 200 cm square, appears lying flat at the origin. Its width is along X, and its strips run down Z from the top one at Z 0. Hide `T_TrimLadder_Low` and model on top of the high with any tools.

**A rosette on the frieze.** The Frieze strip covers Z 0 to 50 cm.

1. **Create > Torus**. In the Channel Box set **Radius** 10, **Section Radius** 2.2 and **Translate** 20, 0, 25.
2. **Create > Sphere** with **Radius** 4.5 and **Scale Y** 0.6, at the same place. This is the boss.
3. **Create > Sphere** with **Radius** 2.4 and **Scale** 1.6, 0.7, 0.9, at 26.5, 0, 25. This is one petal.
4. With the petal selected, press **Ctrl+D**. In the popup set **Count** 7, **Rotate** 0, 45, 0, **Pivot** to point and **Pivot Point** to 20, 0, 25, the rosette's centre.
5. Select the ring, the boss and the petals, and **Mesh > Combine** them.

![One rosette on the frieze strip](images/trim-sheets/tutorial-4-rosette.png)

6. **Ctrl+D** the rosette with **Count** 4 and **Move** 40, 0, 0. This makes five rosettes, 40 cm apart.

**Dentils on the Dentils strip**, which covers Z 150 to 175 cm:

1. **Create > Cube** with **Width** 6, **Height** 3, **Depth** 14 and **Base at Origin** on, at 5, 3.5, 162.5.
2. **Model > Bevel** it with **Offset** 1.2 and **Segments** 3.
3. **Ctrl+D** with **Count** 19 and **Move** 10, 0, 0.

![Rosettes and dentils on the high poly](images/trim-sheets/tutorial-5-motifs.png)

For detail to bake properly:

- **Repeat it a whole number of times across the sheet.** Here that's 200 / 40 = 5 rosettes and 200 / 10 = 20 dentils. Strips tile along their length, so any other spacing shows a seam where the texture repeats.
- **Sit it on the profile, not inside it.** The Step profile stands about 3.5 cm tall, which is why the dentils start at a height of 3.5. Detail buried in the profile doesn't show in the bake.
- **Round or bevel its edges.** The bake looks straight down at the sheet, so vertical sides don't show. Unbevelled blocks come out as faint flat squares.

## 4. Bake the detail in

Select the rosettes and dentils and press **Bake Selected as Detail** in the Trim Sheet Editor (or **Level > Trim Sheets > Bake Selection as Sheet Detail**).

![The baked sheet with the rosettes and dentils](images/trim-sheets/tutorial-6-detail.png)

The sheet saves a copy of the detail beside its textures, and **Bake** uses it from then on, in this scene or any other. To change it, edit the meshes and press **Bake Selected as Detail** again. **Level > Trim Sheets > Bake Without Sheet Detail** goes back to the plain profiles.

## 5. Texture it

In the Trim Sheet Editor, pick **Trim Sandstone** in the material list under **Texture**, then press **Apply**. Each press replaces the last material.

![Choosing the smart material in the Trim Sheet Editor](images/trim-sheets/tutorial-7-texture.png)

## 6. Build the wall

A wall built for a trim sheet is a stack of bands, each as tall as the strip mapped onto it. Make each band with **Create > Cube** (**Width** 400, **Base at Origin** on) and move it up on top of the one below. Then, with it selected, click its strip in the Trim Sheets palette:

| Band | Height | Depth | Sits at | Strip |
| --- | --- | --- | --- | --- |
| Plinth | 50 | 48 | 0 | Panel |
| Base torus | 12.5 | 46 | 50 | Torus |
| Base bead | 6.25 | 43 | 62.5 | Bead |
| Three ashlar courses | 50 each | 40 | 68.75, 118.75, 168.75 | Panel |
| Dentil course | 25 | 44 | 218.75 | Dentils |
| Frieze | 50 | 42 | 243.75 | Frieze |
| Cornice | 12.5 | 50 | 293.75 | Torus |
| Cap | 6.25 | 54 | 306.25 | Bead |

![With a band selected, click its strip in the palette](images/trim-sheets/tutorial-8-palette.png)

Clicking a strip lines each face up with its motifs, so the corners are tidy. Hide the high poly and the motifs to see the finished wall.

For walls you trim with **Auto** instead, click the Frieze in the editor and tick **Auto Trim: Skip**. Auto Trim never picks a skipped strip, so it goes only where you click it.

The finished scene is in Lila's examples as **Trim Frieze**.
