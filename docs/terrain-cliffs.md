# Cliffs

Turn a terrain's steep slopes into layered rock cliffs that don't stretch, and send them to Unreal as World Partition tiles that render the same in deferred and mobile forward.

<!-- capture: cliff mesh on an alpine terrain, Level Toolkit Cliffs section open -->

## Get it working

1. Select a terrain and pick **Level > Cliffs > Find Cliffs**. Slopes over 50 degrees become regions `cliff_1`, `cliff_2` and so on, largest first.
2. **Level > Cliffs > Cliff Mesh** builds a rock mesh over each region with rock layers, undercuts, ledges and noise. The mesh never bulges past where the ground was.
3. **Level > Cliffs > Send Cliffs** sends the cliffs to Unreal, one World Partition tile at a time.

The same steps from Python:

```python
terrainCliffs('Terrain', slope=50)
terrainCliffMesh('Terrain', region='all')
terrainSendCliffs('Terrain')
```

The Level Toolkit's Cliffs section has the same tools. You can undo all of the commands. They return stats such as region facing and height, triangle counts, and tiles sent and skipped.

`region:cliff_1` works in all terrain commands that take a point, path or outline, and `region_cliff_1` is a mask for material rules.

## Proud or inset

Cliff meshes default to proud. The cliff is placed over the landscape with its foot sunk below ground and its top tucked under the plateau, so the landscape doesn't need holes. With `mode='inset'` the landscape gets holes under the cliff, and the mesh meets the ground with matching heights and normals.

## Cliff walls from a curve

**Level > Cliffs > Extrude Cliff** raises a wall along a curve, selected mesh edges or a region's outline, and stamps the terrain to match, with a plateau behind and the base cut in front. The wall and terrain update when you edit the curve.

```python
terrainCliffExtrude('Terrain', curve='RidgeLine', height=2500, profile='overhang')
```

The wall faces right of the curve's direction, and `flip=True` turns it round. Profiles are `vertical`, `battered`, `overhang` and `stepped`, or draw your own in XY (X out, Y up) and pass it as `profileCurve`.

## Your own rock kit

**Level > Cliffs > Cliff Kit** fits your rock and cliff pieces along a region's foot instead of generating a mesh. Each piece faces out, scales to the cliff's height and overlaps its neighbours. Floating and over-buried pieces are dropped and smaller pieces fill the gaps. With Stagehand loaded, its physics measures how far the hill behind each piece reaches into it. Pieces past `maxPenetration` of their depth are dropped (at 0.8, a fifth of each piece is proud). Without Stagehand, the pieces' sample points decide and the result says so. Model kit pieces standing on their base with their face toward +Z.

```python
terrainCliffKit('Terrain', region='cliff_1', kit=['Rock_A', 'Rock_B'], saveAssembly='GraniteKit')
```

`send='hism'` sends the result as instances. `send='assembly'` sends the pieces with Nanite and one Nanite Assembly that places them all, as a single actor (UE 5.8, with `r.Nanite.AllowAssemblies=1`). **Send Cliffs** sends all kits the same way (`kitAs`). Sending a kit the other way replaces what was there.

## Scree, ledge plants and debris

- Ground cover presets `scree`, `ledgePlants` and `hangingRoots` follow the masks a cliff mesh writes (`cliffTalus` below the cliff, `cliffTop` above): `terrainGroundCover('Terrain', rules=['scree', 'ledgePlants', 'hangingRoots'])`.
- **Level > Cliffs > Cliff Scatter** scatters boulders, rocks and debris in tiers, each on its own grid and seeded per grid cell, so an edit only reshuffles the cells it touches.
- Each instance has `slope` and `downhill` attributes. A ground cover rule with `faceDownhill=True` turns pieces downhill.

## Unreal

Update LilaLink with **File > Install LilaLink in Project...** once. Then:

- **Send Cliffs** cuts the cliffs on the World Partition grid (12800 cm cells by default, matching Unreal's grid origin). Tiles share exact border vertices at all LODs, and each actor's pivot is its tile's centre, which puts it in its own cell.
- Only changed tiles are re-sent, plus any whose asset or actor Unreal lost (an editor closed without saving, a deleted actor). A lost actor is placed again without reimporting. A stopped or cancelled send continues next time, and tiles that no longer exist are removed in Unreal.
- Tiles turn on Nanite past a triangle count. Without Nanite they get LODs and collision from the last LOD.
- `terrainSendToUnreal('Terrain', cliffs=True)` sends the landscape, then the cliffs. `extra=[...]` tiles other meshes with them, such as contact skirts and strips from Seamwork. Those keep their own materials and vertex colours.
- Tiles get `MI_<terrain>_Cliffs`, which uses `MF_LilaTerrainVolume`. Drop that function into your own rock material for triplanar rock with cavity darkening. It also outputs the cliff's Strata, Openness, UpFacing and ScatterZones masks from vertex colour.

Landscape paint layers don't stretch on steep slopes. `MF_LilaTerrainLayer` projects from above on flats and from the sides above 35 degrees, and Lila's viewport draws them the same way. Where a sudden step bends the shading normal away from the surface, each triangle's own slope decides, so the step's lip doesn't stretch either. Under mobile (ES3.1) both functions use a cheaper two-projection path. Nothing reads the GBuffer, so deferred, desktop forward and mobile forward look the same.

## Troubleshooting

**A proud cliff's stats warn that part of it is hidden.** The ground still covers that share of the cliff. Raise the terrain's resolution, or use `mode='inset'`.

**`baseClearance` is negative.** That's expected, because the foot is buried by that much. A positive value means the cliff floats, and `terrainCheck` reports it as `floatingCliff`.

**Cliff detail is lower than asked for.** Each cliff is capped at `maxTriangles` (4 million by default), and the result warns when detail dropped to fit. Split the region or raise the cap.

**The kit send fails with a Nanite Assembly error.** Assemblies need UE 5.8 and `r.Nanite.AllowAssemblies=1`. Send with `send='hism'` otherwise.

**The kit is mostly small filler pieces.** The hill covers the full-size ones. Raise `maxPenetration` toward 1, or lower `sink`.

**`hlodLayer` does nothing.** The HLOD layer asset must already exist in the Unreal project.

**Gaps or cracks where a cliff meets the terrain.** `terrainCheck('Terrain')` lists `cliffCrack` gaps over `cliffTolerance`, and tiles over the triangle budget as `tileOverBudget`.

## Options

| Option | Where | What it does |
| --- | --- | --- |
| `slope`, `minArea`, `minHeight`, `mergeDistance` | Find Cliffs | Which slopes count as cliffs and when nearby patches join. |
| `detail`, `depth` | Cliff Mesh | Edges per heightfield cell, and how far the surface is pushed in before rock is shaped back out. |
| `strataHeight`, `undercut`, `ledges`, `overhang`, `noise` | Cliff Mesh, Extrude Cliff | Rock layer shape. |
| `rockMap`, `rock`, `rockSize` | Cliff Mesh, Extrude Cliff | A rock height map (image or `.lilamat` height channel) displaced triplanar. |
| `blockout` | Cliff Mesh | Build from any mesh instead of a region. |
| `lowPoly` | Cliff Mesh | Add a reduced copy with its own UV layout and baked normal and AO maps, for non-Nanite targets. |
| `overlap`, `sink`, `maxPenetration`, `gap` | Cliff Kit | Spacing, how deep bases sink, how far the hill may reach into a piece, and which gaps get fillers. |
| `cellSize`, `nanite`, `naniteTriangles`, `hlodLayer` | Send Cliffs | Tile grid, Nanite threshold and HLOD layer. |

Cliff meshes have masks in vertex colour: R rock layer, G openness (1 minus cavity), B up-facing, A scatter zones. The same values are point attributes, usable as `scatterProps(mask=...)`. A closed blockout cliff stamped with `terrainVolumeStamp(object=...)` keeps them on the split pieces.

In a terrain spec, `cliffs: true` or `cliffs: {slope, minHeight, mesh, extrude, kits}` runs after the volume step.
