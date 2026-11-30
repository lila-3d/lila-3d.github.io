# Soft Net

You draw a net of curves on a skinned mesh and use it to reshape the surface. When you move, turn or scale a knot where curves meet, or pull one of its tangent handles, the surface moves with the curves through it. The effect fades with distance. Use it for mouths, brows, cheeks and other soft shapes a skeleton doesn't reach.

> **Experimental:** Soft Net is subject to change and may lose data between versions. Feedback is welcome.

## Get it working

1. Select the skinned mesh and pick **Mesh > Plating > Layout Pencil**. In **Lines** mode, draw the net on the surface in the bind pose. Lila makes a knot wherever strokes meet or end. For a mouth or an eye, turn on **Loop Spokes** in the palette's **Pencil** section and draw a closed loop. Spokes run out from it and are closer together near its corners.
2. Set the line set's output to **None**, so the lines shape the surface without cutting grooves into it.
3. With the mesh selected, pick **Rig > Soft Net** (also in **Deform**). The knots appear under `SoftNet_knots` and follow the surface.
4. Move a knot. Its Z is the surface normal and its X follows the lines through it, so translating in Z lifts the surface along those lines.

```python
layout = panelLayout("Face", mirror="x")[0]
panelLayoutLineSet(layout, set="Major", output="none")
# draw the lines with the Layout Pencil, then:
net = softNet("Face", reach=4.0)
softNetPose(net["knots"][0], translate=[0, 0, 0.5], mirror=True)
```

The net is at the top of the stack, after the skin, so the knots follow the skinned surface. You can key them like any control. The knots follow the mesh object when it moves.

## Knots and handles

The net is drawn on the surface it shapes, and its lines follow the mesh as it moves. Junctions show as a ring round a dot and other knots as a dot. Hide `SoftNet_knots` to hide the net.

- Junctions (three or more lines) and line ends show by default. Knots inside a line are hidden. To show them, use **Rig > Show All Soft Net Knots** or set `showAllKnots` on `SoftNet_knots`.
- Each line end has a tangent handle under its knot, a third of the way along the line, shown while the knot is selected. Move it to bend the line between its knots like a Bezier handle.
- On a mirrored layout, knots pair across the mirror and end in `_l` and `_r`. **Rig > Mirror Soft Net Knots** copies the selected knots' poses to their partners. On the whole net it copies the + side over the - side.

## Garments and props

Bind other meshes to the same lines and they move with the body:

```python
softNet("Body", meshes=["Shirt", "Belt"])
```

Each mesh needs something in its stack under the net (a skin, a modifier or a Panel Layout).

## Limbs

**Rig > Soft Net Limb Stations** lays rings round a limb and rails along it, following a curve or a joint chain (select the mesh, then the chain). Then make the net as usual.

```python
softNetLimbStations("Body", spine="upperarm_l", rings=5, rails=4)
softNet("Body")
```

## Change the lines

Edit the Panel Layout, then pick **Rig > Rebind Soft Net**. Knots on junctions that are still there keep their values and keys. New junctions get knots and removed ones lose theirs.

## Unreal

**Rig > Soft Net to Unreal** offers three ways:

| Route | What Unreal gets | Use for |
| --- | --- | --- |
| **Bake** (default) | Knot and handle joints as bones, with skin weights fitted to the net. Morph correctives cover what is left, and the knot, handle and skin joints drive them. Any export includes it. | Games |
| **Live** | The net runs on the GPU as the Lila Soft Net Deformer Graph, after linear skinning. The knot bones drive it. | Animating the net in Unreal |
| **Cache** | The deformed mesh as an Alembic or vertex animation cache. | Cinematics |

```python
softNetUnreal("Face", route="bake", correctives=32)
unrealSoftNet("Face", skeletalMesh="/Game/Face/Face")
```

Bake reports `rmse` and `maxError` in cm against the net, per-frame worst errors in `frameError`, and the Unreal round-trip check. Each corrective's weight is an expression on the joints, so a pose the range never reaches still gets its correctives. To check such poses, `checkTo=` bakes frames past the range without fitting them and reports their errors in `check`. In Unreal, `unrealExpressionRig` sends the expressions to a Control Rig. `helpers=` adds helper joints, which are keyed to the range, so poses outside it don't get them.

For **Live**, export the skeleton with **deformOnly** off so the knot joints are included, then run it with Unreal connected. LilaLink binds every LOD (LOD 1 and lower follow the nearest place on LOD 0). It also turns normals and tangents with the net and enables high-precision skin weights.

## Troubleshooting

**"has no Panel Layout".** Draw the lines with the Layout Pencil first, or pass `layout=` the layout node.

**The lines cut grooves into the mesh.** The line set's output is still **Geometry**. Set it to **None**. The net itself never cuts the surface.

**"has nothing under the net to ride".** The mesh has no skin, modifier or layout under the net. Bind the skin first, or keep the Panel Layout on the mesh.

**Moving a knot moves too much or too little of the surface.** Lower or raise `reach`.

**"the mesh changed since the Soft Net was bound".** Its point count changed. Run **Rig > Rebind Soft Net**.

**The first knot move pauses.** The net works out each point's response in the background as soon as it is made, which takes about two seconds on a 50,000-point mesh. If you move a knot before that, the move waits for it. Later moves are quick.

**"has no skin to bake into".** Bake needs a skinned mesh. Use the **Cache** route for an unrigged one.

**Live: "has no bone named ..._frame".** The skeleton was exported without the Soft Net joints. Export again with **deformOnly** off.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `reach` | `0` | How far from a line the surface follows it, in cm. 0 is a sixth of the mesh's size. |
| `stiffness` | `1.0` | How closely the surface meets the lines. |
| `spacing` | `0` | Distance between line samples, in cm. 0 is twice the layout's. |
| `maxDistance` | `0` | How far a garment may lie from a line and still follow it, in cm. 0 is half the reach. |
