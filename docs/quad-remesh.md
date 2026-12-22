# Quad Remesh

Rebuild a mesh (such as a sculpt, scan or boolean result) as evenly sized quads that follow its shape, so you can rig, UV and animate it.

![A sculpted character remeshed to about 7000 quads, poles marked: blue five-edge, red three-edge](images/quad-remesh/result.webp)

## Get it working

1. Select the mesh.
2. **Topology > Quad Remesh** with the option box (Shift-click the menu item, or click its square).
3. Pick a **Preset** for what the mesh is for, or set **Target Faces**. **Symmetry**, right under it, is Auto by default: Lila mirrors the result when the mesh is symmetric about its origin, and remeshes it without mirroring when it isn't.
4. Click **Apply**. The source is hidden, and the new mesh is `<source>_remesh`.

```python
quadRemesh("Body", preset="gameCharacter")
```

To stop it, press **Esc** and confirm with **Abort** on the progress card. The scene isn't changed.

## Troubleshooting

**The body is coarse, or the count runs over Target Faces.** Thin parts (fingers, hair locks) get **Edges Around Thin Parts** edges round them whatever the count, so the rest of the shape gets larger faces. Lower **Edges Around Thin Parts**, or remesh thin parts separately.

**A big smooth part (a head, a belly) has far larger faces than the limbs.** Faces are sized by curvature, and thin parts take their edges first. Lower **Adaptivity** for more even faces, or lower **Edges Around Thin Parts** so the limbs leave more for the rest. To make only that part denser, select its faces and run **Topology > Remesh Density**, or put a sphere over it and pick the sphere in **Density Volumes**.

**A pole is in a joint (crotch, armpit, between fingers).** Raise **Joint Pole Avoidance**. Lower it if poles crowd onto flat areas nearby.

**Too few faces at the groin, armpits or hands to deform.** Raise **Joint Density**.

**The two sides don't match.** Auto only mirrors a mesh that is symmetric about its origin, and the status line says when it didn't mirror. Set **Symmetry** to the mirror axis to mirror it anyway.

**Rows dip into a V down the middle (sternum, spine).** The source has a groove there. Raise **Middle Smoothing** to fill it.

**The status line says the mesh isn't symmetric.** With an axis set, the result mirrors one half over the other. Set **Symmetry** to Auto or Off for meshes that aren't symmetric about their origin, like props and posed characters.

**The status line says some parts couldn't be laid out as flowing quads.** Those parts are too small or too creased for the face size. Lila leaves them as evenly sized triangles, paired into quads with **Pure Quads** on. Raise **Target Faces**, or remesh those parts separately.

**Method Patches gave Flow instead.** Patches needs a closed mesh and doesn't work with guides or poles. With Symmetry on, it also fails when the mesh touches itself on the mirror plane. The status line says which. On a mesh with several parts it also says how many parts got Flow.

**Method Grid gave Flow instead.** Grid needs an open sheet that never turns back on itself seen from one side. It doesn't work with symmetry, guides or poles.

## Options

### Presets

| Preset | Target Faces | For |
| --- | --- | --- |
| Game Character | 8000 | Real-time characters. Extra faces and no poles at joints, 12 edges round fingers. |
| Mid-Poly | 20000 | Cinematic or close-up characters. 16 edges round fingers. |
| Hero | 40000 | Hero characters. Twice the extra faces at joints, 24 edges round fingers. |
| Stylized | 5000 | Broad, simple shapes with even spacing. |
| Hard Surface | 6000 | Machines and props with hard edges. Loops on creases over 30 degrees. Joints aren't handled. |
| Prop | 3000 | Static props. Denser at curves. Joints aren't handled. |

A preset fills in the options below, and you can change any of them afterwards. **Edit > Save Preset...** adds your own to the menu ([sharing presets](essentials.md#save-option-box-presets)). From Python, `preset=` also takes a saved preset's name, and flags you pass win over the preset.

![The presets on the same character. Top: Game Character, Mid-Poly, Hero. Bottom: Stylized, Hard Surface, Prop](images/quad-remesh/presets.webp)

### Density

| Option | Default | What it does |
| --- | --- | --- |
| Target Faces | 3000 | About how many faces to make. |
| Count Tolerance | 0.1 | Retries at a corrected size until the count is within this fraction of Target Faces. 0 takes the first try. |
| Target Edge Length | 0 | Edge length in cm. Replaces Target Faces when set. |
| Adaptivity | 0.25 | 0 sizes faces evenly. 1 makes them much smaller where the surface curves. |
| Joint Density | 0 | Extra faces round joints, armpits and finger webs, at the cost of faces elsewhere. 1 makes joints about three times as dense. |
| Joint Density Reach | 6 | How far, in faces, Joint Density's extra faces spread from a fold. Lower puts them closer to the joint and can clear stray poles nearby (around the ears, for example). |
| Edges Around Thin Parts | 12 | Fingers and other thin round parts get at least this many edges round them. 0 turns it off. |

![Joint Density 0 (left) and 1 (right): more rows round the crotch and between the fingers](images/quad-remesh/joint-density.webp)

![Edges Around Thin Parts 8 (left) and 12 (right) at 6500 faces: rounder fingers](images/quad-remesh/edges-around.webp)

### Edge flow

| Option | Default | What it does |
| --- | --- | --- |
| Symmetry | Auto | Auto mirrors across X, Y or Z when the mesh is symmetric about its origin across that axis, and remeshes it without mirroring otherwise. X, Y or Z always remeshes one half and mirrors it, exactly symmetric. Off never mirrors. |
| Middle Smoothing | 0 | With Symmetry, fills a groove along the middle edge loop so rows cross it level. The faces beside the middle no longer match the source there. A ridge such as a nose is kept. |
| Method | Auto | Auto tries Flow and Patches on hard-surface meshes and uses the better one for each separate part. Other meshes get Flow. In Flow, quads follow the shape, loops run unbroken between a few poles and the symmetry line is one loop. Use it for characters and other meshes you deform. Patches splits a closed mesh along its creases and fills each patch with rows, for machines and props. Grid makes straight rows over an open sheet seen from one side (terrain tiles, panels). |
| Use Hard Edges | off | Lays an edge loop along edges marked hard. |
| Sharp Angle | 40 | Also follows creases sharper than this. Negative turns it off. |
| Joint Pole Avoidance | 30 | Moves poles out of joints, armpits and finger webs, onto flatter parts nearby. 0 turns it off. |
| Pure Quads | on | All quads. Off allows a few triangles and five-sided faces. |
| Relax Iterations | 6 | Smoothing passes that even out the faces on the surface. |

![Joint Pole Avoidance 15 (left) and 30 (right): the pole cluster at the back of each armpit clears](images/quad-remesh/joint-pole-avoidance.webp)

### Guides

Draw guides on the mesh with **Curves > Pencil Curve** (press S in the tool to draw on the surface), then pick them in the option box. A mesh whose edges trace the line works too.

| Option | What it does |
| --- | --- |
| Flow Curves | The edge flow turns to follow these curves. |
| Edge Loop Curves | An edge loop is placed exactly on each curve, like a hard edge. |
| Density Volumes | Meshes placed over areas that want another face size, such as a sphere over a head. Faces inside a volume get the size in full. It eases out over a quarter of the volume's size beyond. |
| Volume Face Size | Edge length inside the volumes, as a multiple of what it would be. 0.5 halves the edges. |

### Remesh Density

**Topology > Remesh Density** sets how dense Quad Remesh makes the selected faces, or the whole mesh in object mode. 2 is twice the faces there, 0.5 is half and 1 clears it. The count is still Target Faces, so the rest of the mesh gets larger faces. The density is stored on the mesh as the point attribute `density`, so the next remesh uses it too.

```python
selectComponentsWhere("Body", kind="face", box=[[None, 150, None], [None, None, None]])
remeshDensity(value=2)
```

### Steering from Python

```python
quadRemesh("Rock", targetFaces=2000,
    densityHandles=[{"position": [0, 120, 10], "radius": 15, "scale": 0.5}],
    featureGuidePoints=[[[0, 100, 0], [10, 110, 5], [20, 100, 0]]],
    guides=["flowCurve"])
```

- `densityHandles`: faces `scale` times as long within `radius` cm, easing out to the edge. Under 1 is denser.
- `guides` (curve or mesh nodes) or `guidePoints` (world points): Flow Curves.
- `featureGuides` or `featureGuidePoints`: Edge Loop Curves.
- `poles`, from **Topology > Retopo Poles** or `retopoPoles`: the flow turns only at these. The result's `poles` says where each one ended up.

### Output

| Option | Default | What it does |
| --- | --- | --- |
| Transfer UVs | off | Copies the source's UV sets onto the new mesh. |
| Transfer Normals | off | Copies the source's normals as custom normals. |
| Keep Source | on | Keeps the source mesh. Off deletes it. |
| Timeout | 0 | Seconds before giving up. 0 runs until done or aborted. |
