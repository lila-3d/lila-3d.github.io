# Masonry

Build brick and stone walls stone by stone, or buildings with parts such as arches and vaults. You can ruin and age them, then send them to Unreal as instanced stones.

## Get it working

1. Draw the wall's base line or loop as a mesh with loose edges (or give the points from Python). Y is up, and each point's Y is the ground there, so the wall follows the terrain.
2. **Level > Masonry > Masonry Wall** on the selection.
3. Change **bond**, **height**, **thickness** and the stone sizes on the modifier in the attribute editor.

```python
wall = masonryWall(points=[[0, 0, 0], [400, 0, 0], [400, 0, 300]], bond="flemish", height=250)
masonryCheck(wall["mesh"])   # {"ok": True, "issues": [], ...}
```

<!-- TODO image: an L-shaped Flemish bond wall with a bonded corner (images/masonry/corner.png) -->

Corners turn by alternating which side runs through on each course. Cut stones land mid wall, never at a corner. A wall thinner than a stone and a half is one stone thick. A thicker one gets two faces with the mortar core between.

Bonds: `running`, `stack`, `english`, `flemish`, `header`, `gardenWall`, `herringbone`, `ashlar`, `rubble`, `dryStone`. **chips** knocks chips out of stone edges, and stones get more when they're old, wet or damaged.

### Walls over a blockout

```python
masonryFromMesh("KeepBlockout", bond="ashlar", stoneLength=60, stoneHeight=30, stoneDepth=35)
```

Lila slices the blockout into bands (`band=` cm) and lays walls on each section's centre line, stepping in where it tapers. A hollow blockout gives its own wall thickness. A solid one uses `thickness` (a tenth of its narrower side when 0). The blockout is hidden afterwards.

### Openings, slopes and tops

```python
masonryWall(points=[[0, 0, 0], [1200, 150, 0]], heights=[400, 250], thickness=60, batter=2,
            stoneLength=40, stoneHeight=20, stoneDepth=25,
            openings=[{"name": "gate", "at": 600, "width": 160, "height": 260, "arch": "round"},
                      {"at": 250, "width": 70, "height": 120, "sill": 140, "arch": "pointed"}])
```

- Courses stay level and step over sloping ground. `heights=` (one per point) slopes or breaks the top. `ground="Terrain"` drops the footprint onto a mesh first.
- `openings` entries: `at` (cm along the points), `width`, `height`, `sill`, `arch` (`lintel`, `round`, `pointed`, `segmental`, `flat`) and `kind` (`door`, `window`, `niche`). Arches get voussoirs and a keystone, and windows get a projecting sill. The coursing stops at jamb stones.
- **batter** leans both faces in, **bands** adds string courses (`"[300, 600]"`, heights in cm) and **cornice** corbels the top courses out.

### Buildings

`masonryBuilding` builds a building from one JSON spec, which can have:

- walls with openings and buttresses
- bands and cornices on the walls
- columns and colonnades
- stairs and floors
- barrel vaults and domes
- freestanding arches

```python
masonryBuilding(name="Chapel", spec={
    "stone": {"length": 60, "height": 30, "depth": 35, "joint": 1.5},
    "walls": [{"name": "nave", "points": [[0, 0, 0], [1600, 0, 0], [1600, 0, 800], [0, 0, 800]], "closed": True,
               "height": 900, "thickness": 90, "cornice": 1,
               "openings": [{"name": "west_door", "at": 2000, "width": 200, "height": 450}],
               "buttresses": [{"at": 800}]}],
    "colonnades": [{"name": "portico", "from": [-300, 0, 100], "to": [-300, 0, 700], "count": 4, "height": 600, "diameter": 70}],
    "floors": [{"name": "roof", "points": [[0, 0, 0], [1600, 0, 0], [1600, 0, 800], [0, 0, 800]], "y": 900}]})
```

Floors take `"surface": "cobbles"`, `"flags"` or `"tiles"` (a pitched roof, `pitch` and `uphill`), and vaults `"kind": "groin"` as well as barrel and dome. Each part is a named region (`nave`, `nave/west_door`, `portico/column_3`), and `masonryInfo` lists them with stone counts. To change a building, edit what `masonrySpec("Chapel")["spec"]` returns and pass it back with `masonryBuilding(node="Chapel", spec=...)`. The spec's `scale` multiplies all lengths, including the stones. If the builders are far larger than people, scale the stones with the building, or it looks human-sized. The full key list is the MCP resource `lila://masonry/spec-schema`.

### Ruin and age

```python
ruin("Chapel", left=0.5, collapse=90, gaps=1)       # half the stone left standing
ruin("Chapel", regions=["nave"], left=0.3)          # only the nave
age("Chapel", age=0.8, moss=0.6)
```

`left` is the share of stone left standing (0.75, 0.5, 0.25). The break is lower toward `collapse` (degrees about Y from +X). A few stones remain above it, but none are left floating. Top stones tip, and a share of what fell is heaped at the foot (`settle=True` drops it with the rigid-body solver). Floors break into pieces, and pieces without support fall. On objects that aren't masonry, such as stones placed by hand, `ruin` moves and deletes them in place.

With **Level > Masonry > Ruin Brush**, drag over the selected wall or building to knock stones out. Shift holds them up, and `[` and `]` change the radius. From Python, use `ruinPaint("Chapel", points=[[x, y, z], ...], radius=120)`. `clear=True` removes the strokes. `structural=True` also drops what can't stand under the rigid-body solver, such as an arch without its keystone.

`age` gives each stone age, wet (near the ground and on exposed tops) and moss (where wet and exposed). Damage comes from the ruin. `plaster=` covers the stones and joints with a render coat that has peeled off high up and where the stones are damaged. Where it has broken away, its edge is thick and rounded. **plasterThickness** sets how thick it is and **plasterPatch** how big the patches and holes are. `ivy=` climbs from the ground (**ivyHeight**, **leaf**).

### A stylised look

```python
masonryWall(points=[[0, 0, 0], [400, 0, 0]], height=150, stoneLength=24, stoneHeight=8, roundness=1, chips=0.6, chipSize=0.4)
age("MasonryWall", plaster=0.5, plasterThickness=4)
```

**roundness** rounds the stone edges like soft clay, and chips become rounded bites. **chipSize** makes the chips bigger. Raise **jitter** and **protrude** for a looser, hand-laid wall.

### Make a kit

```python
masonryKit("MasonryWall", panels=4, bricks=3, slabs=2)
```

`masonryKit` makes a few generic pieces in a wall's look, for you to place by hand. Panels are stones with a broken outline, merged with their mortar into one mesh each. Bricks are loose single stones, and slabs are loose plaster. The pieces stand in a row beside the wall, facing +Z. With `ship=True`, they're imported into `<folder>/<kit name>` in Unreal as static meshes with three LODs and box collision, but not placed. `seed=` gives other outlines.

### Variants and destruction

```python
w = masonryWedge("Chapel", count=9, vary={"left": [0.75, 0.5, 0.25]})   # w["sheet"] is a contact sheet PNG
masonryWedge("Chapel", count=9, vary={"left": [0.75, 0.5, 0.25]}, apply=4)
makeDestructible("Chapel", strength=30, impact=[800, 300, 0], blast=1500)
```

`makeDestructible` sends the stones to the Destruction extension's solver. They're linked to the ground and to each other where they touch (mortar strength times contact area, weaker with age). Python scripts can use `import lila.masonry as masonry` for typed calls and dataclass results.

### Send to Unreal

With the editor connected (`unrealConnect()`):

```python
masonryShip(wall["mesh"], wait=True)["unreal"]   # {"imported": ..., "placed": ..., "errors": []}
```

Lila sends the wall as it is, including its age and ruin, with the rubble. Plaster and ivy are sent as their own mesh. Each stone mesh is imported once into `/Game/Lila/Masonry/<mesh>` with three LODs (worn, clean, box), and the stones are placed as one HISM per stone mesh per 4 m ground chunk, under the **Lila** folder in the outliner. The core is its own static mesh. Sending again replaces the chunks in place and removes chunks it no longer has.

The core has the collision as convex UCX pieces, plus boxes for column drums and steps. Other stones don't have collision.

Instanced stones don't affect Lumen's distance field or indirect lighting, because the core behind them does that more cheaply. `stoneLighting=True` turns it back on. Each mesh gets 2 Lumen mesh cards for a single stone and 6 for anything bigger, where Unreal's default is 12. `lumenCards=` sets one number for all of them.

Stones also get a baked atlas. Each stone's worn shape is baked onto its plain box as normal, AO and curvature maps, and the stones share one texture set in `<folder>/<mesh>/Textures`. All three LODs read it through uv0. The tiling projection for a stone surface texture is in uv1.

The look is in the material function `MF_LilaMasonry` in `/Game/LilaLink/Masters`. Drop it into your own material, or use `M_LilaMasonry`, the master built on it. Both are made the first time you send, and you can edit them. Only `regenerateMaster=True` overwrites them. Each wall gets instances in `<folder>/<mesh>/Materials`:

| Instance | Slot | On |
| --- | --- | --- |
| `MI_<mesh>_Stone` | `MasonryStone` | stone LOD0, which has the wear in its geometry |
| `MI_<mesh>_StoneFar` | `MasonryStoneFar` | stone LOD1 and LOD2, which take the atlas normal map instead |
| `MI_<mesh>_Mortar` | `MasonryMortar` | the core |
| `MI_<mesh>_<cx>_<cz>` | `MasonryShell` | each low poly shell, with its own baked maps |

To set the look from Lila, make materials named `MasonryStone` and `MasonryMortar`. Their base colour becomes the instances' **Tint** and their roughness becomes **BaseRoughness**. Their base colour and normal maps become the tiling stone texture and detail normal. The other settings are instance parameters in Unreal:

- **ValueSpread** and **ColorSpread**
- **EdgeLighten** and **CavityStrength**
- **DirtHeight**, **DirtFade** and **DirtStrength** for the dirt band
- **AOStrength**
- **AgeDarken** for age
- **DamageColor** and **DamageStrength** for damage
- **WetDarken** and **WetRoughness** for wet
- **MossColor**, **MossStrength** and **MossUp** (how far moss is limited to upward faces) for moss

Per-stone data on HISM and ISM is instance custom data 0 random, 1 height up the wall, 2 age, 3 damage, 4 wet, 5 moss. Merged meshes store random, height, moss and wet as vertex colour RGBA and age and damage in uv2.

To use your own master (with the same parameter names), pass its path: `masonryShip(mesh, material="/Game/Art/M_MyStone")`. `material="none"` skips the instances and matches or makes materials by slot name.

Other modes:

- `mode="merged"`: each chunk's stones as one static mesh with the same three LODs, for few draw calls instead of instancing.
- `mode="lowPoly"`: each chunk as a shell with the stones and core baked onto it and its own collision, following the walls as they are, ruins included. Use it for background walls and HLOD.
- `mode="assembly"`: a Nanite Assembly (UE 5.8) written through USD, with the stone meshes as parts. The Unreal project needs the **Interchange OpenUSD** plugin and `r.Nanite.AllowAssemblies=1` under `[/Script/Engine.RendererSettings]` in `DefaultEngine.ini` (or Nanite Foliage on), then an editor restart. Nanite is otherwise off. `nanite=True` builds Nanite data for the stone meshes in any mode.

## Troubleshooting

**Assembly send fails with "is USD, which this project cannot import" or "is a Nanite Assembly, which this project does not build".** Set up the project as described under `mode="assembly"` above, restart the editor and send again.

**"has no loose edges to build along".** The mesh has faces. Build from a mesh holding only edges, or pass `points=`.

**A curve gets corners in it.** Turns sharper than **cornerAngle** (default 30 degrees) are corners. Raise it, or add points so each turn is gentler.

**An opening is missing.** `at` is measured along the footprint from its first point, in cm. An opening past the end, or one that starts above the wall's top, is skipped. Its courses snap to the coursing, so heights move by up to half a course.

**masonryBuilding names a key it doesn't know.** The error lists the keys that part takes. Check the spelling against `lila://masonry/spec-schema`.

**The building looks human-sized.** Scale the stones too, with `"scale"` in the spec or larger `stone` sizes.

**masonryCheck reports floating stones.** A part was placed in mid-air in the spec, such as an arch or vault without support under its springing. Lower it onto a wall or column, or let `ruin` drop what has no support.

**The Ruin Brush does nothing.** Select the wall's mesh before starting the brush. Strokes only remove stones still standing.

**makeDestructible says the Destruction extension isn't loaded.** Enable Destruction in the extensions list.

**`left` isn't exact.** The result is within a few percent, because survivors and stones that lose their support change it. The result's `["left"]` is the share still standing.

**Stones look machine laid.** Raise **jitter**, **wear** and **protrude**. **variants** sets how many differently worn copies of each stone exist.

**masonryShip says "not connected to Unreal".** Open the project with the LilaLink plugin enabled, then `unrealConnect()`. Check what would be sent without Unreal with `masonryShip(mesh, dryRun=True)`.

**Stones in Unreal but nothing in the level after a resend.** Errors from the editor go to Lila's log as `masonryShip <wall>: ...`, and `wait=True` returns them in `["unreal"]["errors"]`.

**`recordIgnored` after remaking a level.** The level at that path is a new one, so no chunks were removed from it and the whole wall was sent. `levelUnchecked` means LilaLink is too old to tell levels apart, so update it with **File > Install LilaLink in Project...**.

**Baking is slow.** It runs on the GPU when there is one, else the CPU. `["bakeBackend"]` in the result says which. Lower `textureSize`, or send with `textures=False` to skip the atlas.

**The result has `lumenUnset`.** The LilaLink plugin in the editor can't set Lumen cards or stone lighting. Update it with **File > Install LilaLink in Project...**.

**"plugin in this editor is too old for masonry materials".** Update LilaLink with **File > Install LilaLink in Project...**, or send with `material="none"`.

**Moss and wet don't show in Unreal.** Lila doesn't update an existing `M_LilaMasonry`. The reply's `["unreal"]["materials"]["warnings"]` says when it is older than the plugin. Send once with `regenerateMaster=True` to rebuild it (edits to it are lost, but instances keep their values).

**Slow while dragging a slider.** Set **detail** to 2 (plain boxes) while laying out, and set it back to 0 for the final look.

## Tune it

| Input | What it does |
| --- | --- |
| stoneLength, stoneHeight, stoneDepth, joint | The nominal stone and mortar joint, cm. Defaults are a UK brick (21.5 x 6.5 x 10.25, 1 cm joint). Courses are fitted to the wall height. |
| recess | How far the mortar sits behind the stone faces. |
| bevel, tile | **bevel** is the stone edge chamfer. **tile** is cm of stone per UV unit of the tiling texture. |
| roundness, chipSize | How rounded the stones are (0 to 1), and the chip size as a share of a stone's smallest side (0 sizes chips by **chips**). |
| seed, ruinSeed | **seed** changes the wander, wear and cut positions. **ruinSeed** changes the break. |
| slope, roughness, survivors, loose, tip, rubble | How the ruin breaks. In order: lower toward the collapse side, ragged top, stones that hang on, tipped tops, the most a stone tips, share of fallen stones kept as rubble. |
| wetHeight | Damp band above the ground, cm (0 is a fifth of the height). |
| plasterThickness, plasterPatch | Render coat thickness, cm (0 is a third of a stone height), and the size of its patches and holes, cm (0 is five stone heights). |
| masonryShip `chunkSize` | Ground cell per instanced component, cm (default 400). |
| masonryShip `mode` | `hism` (default), `ism`, `merged`, `lowPoly` or `assembly`. |
| masonryShip `nanite` | Build Nanite data for the stone meshes (default off). |
| masonryShip `textures`, `textureSize`, `backend` | Bake the atlas or shell maps, their size, on `gpu` or `cpu`. |
| masonryShip `material` | `generate` (default), `none`, or the path of your own master. |
| masonryShip `folder` | Content folder. The assets go in `<folder>/<mesh name>`. |
| masonryShip `lumenCards`, `stoneLighting` | Max Lumen Mesh Cards on every mesh (-1, the default, is 2 for stones and 6 for the rest), and whether instanced stones affect distance field and indirect lighting (default off). |
| masonryKit `panelWidth`, `panelHeight`, `thickness` | Panel size, cm. 0 is six stones wide, ten courses tall and one stone deep. |

Stones are instances of a few shared meshes. Geometry nodes can filter or shade by their attributes:

- `stone`, `wall`, `course`, `face` and `region`
- `role`: 0 stretcher, 1 header, 2 bat, 3 closer, 4 filler, 5 voussoir, 6 keystone, 7 lintel, 8 sill, 9 jamb, 10 column, 11 step, 12 band, 13 slab, 14 rubble, 15 paving
- `random`, `variant`, `size` and `height`
- `age`, `damage`, `wet`, `moss` and `loose`

The graph is a normal geometry-nodes group, so you can add nodes after **Masonry Wall** or **Masonry Building**. **Masonry Ruin** and **Masonry Age** do the same to any instances, and **Masonry Links** makes destruction links between any touching stones.
