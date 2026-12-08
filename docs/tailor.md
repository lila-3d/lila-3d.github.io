# Tailor garments

Make clothing from sewing patterns, drape it on a body and bake it to a skinned game mesh.

> **Experimental:** Tailor is subject to change and may lose data between versions. Feedback is welcome.

## Get it working

1. **Tailor > Mannequin** adds a stand-in body, or select your own character mesh standing in +Y, facing +Z.
2. With the body selected, **Tailor > Garment from Block** builds a garment from a block (tee, tunic, cloak and others), sized to the body, and drapes it. The garment settles in the viewport while the drape runs in the background.
3. **Tailor > Bake to Game Mesh** makes a plain mesh from the drape. If the body is skinned, the baked mesh is bound to the same joints with weights copied from the body.

```python
body = tailorMannequin(height=175, chest=100)
mesh, garment = tailorCreateBlock(block='cloakTunicBelt', collider=body, wait=True)
tailorBake(mesh, retopo=3000, lods=2)
```

## Pick a starting pattern

There are blocks for trousers, skirts, hoods, cloaks and other common garments. The tops are `tee`, `tunic`, `robe`, `shirt`, `dropShoulderTop`, `peasantBlouse`, `puffBlouse`, `poetShirt`, `bellSleeveDress`, `flutterTop`, `capSleeveTop`, `batwingTop`, `legOfMuttonBlouse`, `raglanTee`, `marieBlouse`, `flounceSleeveTop`, `slitSleeveTop`, `tieredSleeveBlouse`, `petalSleeveTop` and `capeSleeveTop`. Any top takes a `sleeveStyle`: 0 set-in, 1 cuffed, 2 bishop, 3 bell, 4 puff, 5 cap, 6 flutter, 7 leg-of-mutton, 8 poet, 9 drop-shoulder, 10 batwing, 11 raglan, 12 marie, 13 flounce, 14 slit, 15 tiered, 16 petal, 17 cape.

```python
tailorCreateBlock(block='tee', collider=body, params={'sleeveStyle': 9, 'dropShoulder': 0.1})
```

Sleeve caps are drafted to fit their armhole. The cap's length is the armhole's plus the style's ease, which lets a set-in sleeve ease in smoothly and a puff gather.

`onesie` is a one-piece suit with a top, trousers, hood and booties sewn together. It's cut from the `Plush` fabric (`Fleece` is a lighter option). Seam 0 runs down the centre front, ready for a zip. `'tail': 1` adds a stuffed tail at the small of the back, and `tailStiffness` 0 lets it hang limp. `booties` makes the feet on their own.

```python
tailorCreateBlock(block='onesie', collider=body, params={'tail': 1, 'tailLength': 0.8}, frames=400, wait=True)
tailorAddZip('Onesie', seam=0, open=0.2)
```

`jumpsuit`, `flightSuit` and `coverall` are fitted one-piece suits with the same zip-ready seam 0. They share their options and differ in defaults. `jumpsuit` is skin-tight `Spandex` with a stand collar. `flightSuit` is `Nylon` with a shirt collar, cuffed sleeves and ankle cuffs, and has flapped pockets on the chest and thighs. `coverall` is loose `Twill` workwear with chest pockets and knee patches. `collar` is 0 none, 1 stand, 2 shirt. `kneePatches` and `elbowPatches` tack reinforcement panels on. For hard armour plates, use [Panels](panels.md) and [Rigid Bind](rigid-bind.md) instead.

`overalls` are bib-and-brace `Denim` trousers. They have a bib at the front, a lower bib at the back, and straps sewn over the shoulders. Set `length` to about 0.5 for short overalls.

```python
tailorCreateBlock(block='jumpsuit', collider=body, params={'kneePatches': 1, 'elbowPatches': 1}, wait=True)
tailorCreateBlock(block='overalls', collider=body, params={'bibPocket': 0}, wait=True)
```

`gloves`, `gauntlets`, `operaGloves`, `fingerlessGloves` and `mittens` are a back and a palm for each hand, pinned at the wrist so they don't slip off. They share their options. `cuffLength` and `cuffFlare` shape the cuff, `'fingers': 0` cuts a mitten, and a `fingerLength` below 1 leaves the tips open. They're placed thumbs forward on the hands measured from the body, so the body needs its arms held out from its sides (an A-pose or T-pose).

`shoes`, `slippers`, `socks`, `ankleBoots`, `boots` and `kneeBoots` are two sides for each foot, sewn to a sole that's pinned flat under the foot. `height` is floor to opening, `toe` runs from 0 (round) to 1 (pointed), and `'sole': 0` joins the sides under the foot instead, as `socks` and `slippers` do. `length` and `opening` fit the body's foot and leg when left at 0.

```python
tailorCreateBlock(block='gauntlets', collider=body, params={'cuffLength': 0.2}, wait=True)
tailorCreateBlock(block='boots', collider=body, params={'toe': 0.6, 'height': 0.38}, frames=240, wait=True)
```

The pins are ordinary ones, and **Tailor > Clear Brushes** removes them.

Hands and feet have their own fabrics. `Glove Leather` is thin enough to follow fingers, `Boot Leather` is stiff enough to hold a shaft up, and `Sole` lies flat. `Knit` is for mittens, `Felt` for slippers and `Satin` for opera gloves.

For tight clothes, pick a stretch fabric: `Spandex` for bodysuits and base layers, or `Neoprene` for thick, springy wetsuit-style cloth.

## Check the pattern

**Tailor > Pattern Editor** lists what a pattern maker would flag and says what to change:

- A sleeve cap shorter than its armhole, or with too much ease
- A flat dropped-shoulder cap on a shoulder that isn't dropped
- Seam sides that don't match
- Too little ease round the chest for the body
- Crossed outlines
- Panels too small for the cloth
- Grain off true

Click a finding to see the panel or seam. `tailorCheck` returns the same list, and the `tailor` validator puts it on the garment mesh as diagnostics.

## Edit the pattern

- **Tailor > Pattern Editor** shows the selected garment's panels flat. Drag points to reshape, double-click an edge to add a point, Delete removes the hovered point. Seams show in matching colours. A red label means the two sides differ in length.
- In **Sew** mode, click two edges to sew them. Hold Shift on the second click to sew them the same way round. Right-click an edge to unsew it.
- **Pen** draws a new panel. Click points, drag to curve through one, then click the first point or press Enter. **Notch** marks a point on an edge, and seams with the same number of notches on both sides sew notch to notch.
- Right-click an edge for **Add Dart Here**. Right-click a panel for **Mirror Panel (Linked)**, which makes a mirrored copy whose outline follows edits to either one.
- **Auto-Sew** sews the unsewn edges that match in length and face each other where the panels are placed, plus edges that both open upwards over the body, like shoulders. It leaves hems, necklines and armholes open.
- Clicking a panel selects its faces on the garment mesh, and selecting faces there picks their panel here. The **Tailor** layout docks the editor beside the viewport with the Tailor shelf.
- **Tailor > Draw Panel on Body** draws a new panel straight onto the body. Click around it, then press Enter. M mirrors it across the body. The panel is flattened following the body's curve, so its lengths are true on the body, and it is sewn to the panels it meets.
- **Tailor > Live Drape** runs the simulation continuously, and edits show as you make them. **Tailor > Grab Cloth** pulls it around in the viewport. Scripts do the same with `tailorGrab('Garment', vertex=120, target=[0, 150, 40])`.

## Shape the drape

With a garment selected, paint on it in the viewport. **[** and **]** size the brush, and Shift reverses it.

- **Pin Cloth** holds the cloth where it hangs, including in later drapes. Pins move with the body on an animated garment.
- **Fold Cloth** presses a fold line along the stroke.
- **Shrink Cloth** gathers the cloth's rest shape (Shift stretches it).
- **Steam Cloth** smooths a live garment as you drag.

**Tailor > Clear Brushes** removes what they painted.

## Choose the solver

Tailor has two cloth solvers. AVBD is the default. NeDO is a learned optimizer. It closes seams faster, keeps layered garments apart and copes with stiff trims at only a few iterations a step, and it recovers from flat or tangled starts. Pick it with **Tailor > Cloth Solver**, or set **solver** on the garment node:

```python
tailorSetSolver('Garment', solver='nedo', iterations=5)    # quick drapes and live
tailorSetSolver('Garment', iterations=25)                   # a final drape
```

Set **creaseYield** on the garment, and folds that bend that many degrees past their rest set in, so a worn sleeve or a cloth thrown on a table remembers its creases. It works with either solver.

## Drape any mesh

Select a mesh, such as a plane, above another object and pick **Tailor > Drape Mesh** (also in **Mesh**). It falls as cloth onto the visible meshes below it and keeps the settled shape. To choose what it drapes over, select those meshes after it. Undo puts it back.

A coarse mesh is subdivided for the drape until its edges are near `detail` (3 cm) and its own points take the result, so its topology doesn't change. Pass `keepDetail=True` to keep the finer mesh instead.

```python
tailorDrapeMesh('Tablecloth', colliders=['Table'], fabric='Linen', keepDetail=True)
tailorDrapeMesh('Tarp', solver='nedo', creases=15)     # the NeDO solver, and folds that stay
```

## Add details

```python
tailorAddTrim('Coat', shape='button', points=[[0, 130, 16], [0, 118, 17]])  # rigid pieces riding the cloth
tailorAddTrim('Onesie', mesh='Spine', along='Hood L:1:12', count=5)          # along an edge
tailorAddPocket('Shirt', panel='Front', position=[5, 30], flap=True)
tailorAddCollar('Shirt')                                                     # style='band' for a stand collar
tailorAddBeltLoops('Trousers', panel='Front L', height=68, count=2)
tailorAddDrawstring('Cloak', along='Hood L:5:9,Hood R:2:6', gather=0.7)     # with toggles on the tails
tailorAddLacing('Bodice', sideA='Back L:1:2', sideB='Back R:3:0', pairs=8)   # with grommets
tailorAddZip('Jacket', seam=4, open=0.3)                                     # teeth and slider, open past the slider
tailorDamage('Cloak', points=[[5, 90, -20]], radius=4)                       # kind='tear' for a slit
tailorStrap('Tunic', curve='BeltPath', closed=True, width=5)                 # a belt or sash along a path
tailorAddStitching('Jeans', preset='denim')                                  # topstitching on every seam
tailorAddStitching('Onesie', along='Hood L:2:5', pattern='blanket', inset=0) # round a hem
```

Built-in trims are `button`, `grommet`, `rivet`, `toggle`, `buckle`, `zipTooth` and `slider`. For your own trim, such as eyes or teeth or spines, model it at the origin in cm with +Z facing out of the cloth, then pass `mesh=`. `along='Hood L:0:6'` spaces copies along edges instead of at points and turns each to follow the edge. `scale` sizes them. Each copy follows the cloth at its middle and doesn't bend. Pockets, belt loops and the collar are also on the Pattern Editor's right-click menu.

**Tailor > Add Stitching** sews thread along both sides of every seam of the selected garment, `inset` cm in from the seam. `seams=[0, 3]` and `seamSide='a'` narrow it down. Rows are laid out on the flat pattern, so the drape doesn't change their spacing, and the thread bends with the cloth. The stitch settings and presets are the same as **Curves > Stitch**. Sides like `'Hood L:5:9'` are panel, first and last outline point, as **Sew** mode and `tailorSew` use.

## Animate it

Turn on **animate** on the garment node to simulate it over the timeline against the body as it moves (skinned or keyed). It starts draped at **startFrame**, caches each frame like other simulations, and scrubs back from the cache. Export the result for a game or a cutscene:

```python
tailorExportAnimation('Cloak', end=120, path='anim/cloak.abc')  # Unreal Geometry Cache
tailorExportAnimation('Cloak', end=120, format='vat')            # vertex animation textures
```

`tailorRefit(garment, collider='Hero')` moves a garment onto another body and grades the pattern by the two bodies' measurements. Set-in sleeve caps keep their ease to the armhole.

## Send it to Unreal

With LilaLink connected, one command makes a Chaos Cloth Asset from the sewing pattern. The panels become its sim patterns, the seams are sewn, and the drape is its rest shape. Max Distance is painted from how far the cloth hangs off the body. The fabric's mass, stiffness, damping and friction are set too. Open it in the Cloth Editor, or put it on your character with a Chaos Cloth Component:

```python
tailorSendToUnreal('Cloak', contentPath='/Game/Characters/Hero/CA_Cloak', skeletalMesh='/Game/Characters/Hero/SK_Hero')
```

`as='skeletalMesh'` instead bakes the garment, imports it as a skeletal mesh skinned like the body and adds clothing data to it. That needs a skinned body.

For a garment fixed in its drape that doesn't use cloth at runtime (stylized characters), choose **Skinned Mesh, No Cloth** in the **Tailor > Send to Unreal** options, or pass `as='skinnedMesh'`. It's baked and skinned the same way but doesn't get clothing data. To bake it in Lila without the cloth mask, turn off **Cloth Mask** in **Bake to Game Mesh** (`clothMask=False`).

### Wrinkles that follow the motion

Drapes have a `wrinkle` colour set with compression along the pattern's U in red and V in green. Lila's tension deformer writes the same set on any skinned mesh. `tailorBakeWrinkleMaps` simulates the fabric squeezed each way and writes two tiling wrinkle normal maps. With `send=True` it imports them and builds `MF_LilaTensionWrinkles` in Unreal:

```python
tailorBakeWrinkleMaps('Coat', send=True)                  # material=True also builds M_LilaTensionWrinkles
```

Drop the function into your own material. Connect your normal to **Normal** and the vertex colour's red and green to **Mask**, then its **Normal** output to the material's Normal. **Folds** says how folded the cloth is there, for darkening or roughening it. Alembic exports of animated garments include the colour set per frame.

To bake texture maps from the drape onto the game mesh, pass `maps` to `tailorBake`: `tailorBake('Cloak', retopo=3000, maps=['normal', 'ao', 'id'])`. The `id` map colours each panel.

## Troubleshooting

**The garment doesn't fit the body.** Blocks read height and chest, waist, hip, neck and head girths from horizontal slices of the body. A big cartoon head is fine, because the neck is found from the slices and the garment is sized from the body below it. If the garment still sits too high or low, give the neck's height above the feet: `tailorCreateBlock(block='onesie', collider=body, neck=62)`. A body lying down, facing another axis, or with arms fused to the torso reads wrong. Stand it in +Y facing +Z, or pass `fit=False` and use the default 180 cm body.

**The mesh stays flat and undraped.** The drape is still running (see the progress bar), or **simulate** is off on the garment node. In scripts, pass `wait=True` to get the finished drape back.

**Cloth pokes through the body.** Lower **particleDistance** for a finer cloth mesh, or raise **frames** and drape again with **Tailor > Drape**.

**A draped coarse mesh cuts into a curved object.** Its flat faces span the curve between points. Drape again with `keepDetail=True`, or subdivide it first.

**Bake didn't skin the mesh.** The body has no skinCluster. Skin it, then bake again.

**A latched render mesh stopped following.** The garment was re-meshed after binding (a pattern edit or a new particle distance). Bind it again. Trims bind again on their own. Stitching doesn't update to the new pattern, so delete it and add it again.

**Auto-Sew misses a seam.** It sews edges that face each other within `maxGap` (8 cm) as placed, or that both open upwards with the body under them. Move the panels closer, or sew the pair in **Sew** mode. Edges that hang open facing each other, like a poncho's sides, get sewn too. Unsew them.

**A brush stroke does nothing.** The stroke missed the cloth, or the garment isn't selected. Pin, Fold and Shrink need the drape under the cursor. Steam needs the garment live.

**tailorSendToUnreal fails.** It needs LilaLink connected (`unrealConnect`) with a LilaLink build that has the cloth methods (rebuild the plugin after updating Lila). `as='skeletalMesh'` and `as='skinnedMesh'` also need a skinned body.

**An animated garment lags or doesn't move.** Frames simulate when Lila is idle. `simulate('TailorGarment', frame=120)` runs them now.

**The warning says the NeDO weights are missing.** The garment draped with AVBD instead. The weights ship in `resources/models/nedo.lilanet`. Reinstall Lila, or restore that file.

**Retopo warns about folds.** Tight folds under the arms are hard to quad. Raise `retopo` or drape with a larger `particleDistance`.

## Options

Set these on the garment node in the Attribute Editor.

| Option | Default | What it does |
| --- | --- | --- |
| `particleDistance` | `2` cm | Cloth edge length. Smaller is finer and slower. |
| `frames` | `90` | Solver frames per drape. |
| `gpu` | on | Drapes on the GPU while the viewport runs. Batch runs use the CPU. |
| `floor` | on | A ground at the body's feet the cloth rests on. |
| `weldSeams` | on | Merges sewn points so the garment is one connected mesh. |
| `thickness` | `0` cm | Grows a closed shell towards the body, with rims on open edges. |
| `fitMap` | off | Colours the drape red where the cloth stretches past its pattern and blue where it bunches. Show it with vertex colours. |
| `animate`, `startFrame` | off, `0` | Simulates over the timeline from that frame. |
| `live` | off | Simulates the garment in real time, continuously. |
| `solver` | AVBD | AVBD or NeDO. |
| `nedoIterations` | `5` | NeDO iterations per step. 4 or 5 to preview, 20 to 30 for a final drape. |
| `creaseYield` | `0` degrees | Folds bent past this keep their shape. 0 keeps the fabric elastic. |

A seam's `foldAngle` presses it at that angle (a hem, a collar). `shrink` below 1 gathers it like elastic. Set both with `tailorSew`.

The output mesh has two UV sets. `uv0` packs the panels into 0 to 1 with the grain upright. `uv1` is the flat pattern at 1 unit per metre, so a fabric texture tiles at its real size. Baked meshes also have the point attribute `clothMaxDistance`. It stores each point's distance from the body in cm, for a runtime cloth mask such as Chaos Cloth's Max Distance.

To dress the cloth in a thicker or separately modelled mesh (a sculpted coat, a retopologised game mesh), latch it to the cloth with `tailorBindRenderMesh('Cloak', mesh='SM_Cloak')`. Each point of the mesh follows its nearest cloth triangle at its original offset, like APEX's latch to nearest. This works in live drapes too. Freeze both meshes' transforms first.

Patterns from GarmentCode or ChatGarment (pygarment JSON) import with **Tailor > Import GarmentCode Pattern...**.
