# Soft bodies

Simulate meshes as soft solids. A plush toy drops and squashes on the floor, a belly jiggles as the character walks, a can is crushed flat and a vase cracks into pieces. Lila bakes the result to a mesh cache or into the mesh, ready to send to Unreal.

<!-- media: plush mascot dropping onto the floor, then a can crushed by the press -->

## Get it working

**Make something soft.** Select a closed mesh and pick **Effects > Soft Bodies > Soft Body**. It falls onto the ground at y = 0, squashes and settles over 120 frames from the current one. The motion plays back from a meshCache deformer on the mesh.

```python
softBody('Mochi', preset='plush')
softBody('Crate', preset='foam', mode='settle', colliders=['Ramp'])   # keep the shape it settles in
```

**Add secondary motion to an animated mesh.** Pin the part that should follow the animation and the rest lags, overshoots and settles:

```python
softBody('Belly', preset='flesh', pin='top', frames=240)
```

**Crush or dent a prop.** Select it and pick **Effects > Soft Bodies > Crush** (also in **Mesh**). A plate presses down and lifts away again, and the dent stays in the mesh. Closed meshes crush as solids and open ones as sheets.

```python
crushMesh('Can', amount=0.5)
crushMesh('Barrel', from='side', amount=0.2)
crushMesh('Box', material='cardboard')
```

**Shatter something brittle.** Select it and pick **Effects > Soft Bodies > Shatter** (also in **Effects > Destruction**). It cracks where the hit strains it past its strength, into about 30 pieces that are smaller near the hit. You get a new mesh split along the cracks, with the pieces' motion as a meshCache, and the original is hidden.

An open mesh, such as a banner or a sheet, tears instead. Its top edge is pinned unless you pass `pinTop=False`.

```python
shatter('Vase', impact=[0, 40, 10], strength=0.03)
shatter('Banner', strength=0.3, speed=600)
```

For walls and buildings made of rigid pieces held by breakable links, use [Destruction](destruction.md) instead.

**Train an Unreal ML Deformer on soft flesh.** `exportMLDeformer` with `simulate='softBody'` solves the skinned mesh as a soft body in every range-of-motion pose. The training cache then has the flesh's volume and the bulges at folded joints. The ML Deformer then plays that back cheaply in the game.

```python
exportMLDeformer('Body', simulate='softBody', stiffness=2e4, poses=400)
```

## Troubleshooting

**"the NeDO weights are missing".** The solver's weights ship in `resources/models/nedo.lilanet`. Reinstall Lila, or restore that file.

**"encloses no volume".** The mesh has holes or is thinner than the lattice. Close it, pass a smaller `cell`, or crush it as a sheet with `crushMesh(..., as='shell')`.

**The body explodes or sinks through the floor.** The preset is too soft or too stiff for the mesh's size. Raise `iterations` (10 to 20), or try a different `preset` or `stiffness` multiplier.

**The shape doesn't change after a crush.** The material didn't yield. Raise `amount`, or use a softer material. `clay` keeps any dent.

**A crushed mesh with construction history.** Lila can't edit that mesh in place, so the new shape goes in a one-frame meshCache on top of its stack.

## Options

| Command | Option | Default | What it does |
| --- | --- | --- | --- |
| `softBody` | `preset` | `jelly` | `jelly`, `rubber`, `plush`, `foam` or `flesh`. |
| `softBody` | `mode` | `cache` | `cache` bakes the motion. `settle` writes the final shape into the mesh. |
| `softBody` | `pin` | `none` | `bottom`, `top` or `all`: that part of the mesh follows its own animation. |
| `softBody` | `stiffness` | | Multiplier on the preset's stiffness. |
| `softBody`, `crushMesh`, `shatter` | `cell` | a sixth of the thinnest side | Lattice spacing in cm. Smaller follows the shape more closely, and runs slower. |
| `softBody`, `shatter` | `floor` | on | A ground at y = 0. |
| `softBody` | `colliders` | | Meshes it hits. Animated ones, such as physics bodies baked by Stagehand or Destruction, push it as they move. |
| `crushMesh` | `material` | `metal` | `metal`, `plastic`, `cardboard` or `clay`. |
| `crushMesh` | `amount` | `0.4` | How far the plate comes down, as a share of the mesh's height. |
| `crushMesh` | `from` | `top` | `top`, `side` or `front`. |
| `shatter` | `strength` | `0.05` | Stretch before it cracks: about 0.02 for glass, 0.05 for ceramic, 0.2 for stone. |
| `shatter` | `speed` | `800` cm/s | How hard the hit drives in. |
| `shatter` | `pieces` | `30` | About how many pieces it breaks or tears into. |

All three run the NeDO solver, the same one Tailor offers for cloth. Solids are a lattice of tetrahedra with the mesh's points embedded in it, so the mesh's topology and UVs are never changed.
