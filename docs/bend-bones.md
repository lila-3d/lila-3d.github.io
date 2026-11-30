# Bend Bones

Bend Bones turns a chain of joints into one smooth curve, and the mesh bound to it bends along that curve. The inside of a bend compresses evenly instead of pinching, and stretching thins the mesh to preserve its volume. You can reshape a bone with bone CVs without rebinding. For Unreal, you bake it to plain joints and skin weights.

<!-- media: bend-bones.png, a bent tube bound to three joints beside the same tube on a linear skin -->

## Get it working

1. Select a chain's joints from top to end, then the mesh.
2. Run **Rig > Bind Bend Bones**. The mesh binds in its current pose.
3. Rotate a joint of the chain. The mesh bends round a smooth arc.

```python
bendBones("Leg", chains=[["thigh_l", "calf_l", "foot_l"], ["thigh_r", "calf_r", "foot_r"]])
```

Each chain is one influence. A limb binds fully to its chain, and only the joins between chains blend. Spline chains and rubber hose limbs are bend-bone chains too, under the same **Rig > Bend Bones** section.

## Bone CVs

Select a joint and run **Add Bone CV**. A CV appears halfway along the bone to its child, and on the other side's bone (`thigh_l` and `thigh_r`). Move or key it to bow the bone without rebinding. **Mirror Bone CVs** moves the other side's CVs to mirror the selected ones.

On a spline chain, **Add Bone CV** puts a point into the chain's curve at the bone's middle and gives it a control like the others. You can't do this while one of the curve's controls is keyed, because it rebuilds them. On a rubber hose limb it selects the hose's bend control, which already does this job.

## Paint between chains

Select the mesh and open **Rig > Paint Skin Weights**. The influences listed are the chains, named after their first joint. Paint the joins between them like skin weights. You don't need to paint inside a chain.

## Shape between the bones

For soft shapes the curve alone doesn't give (a bicep, a calf), lay a [Soft Net](soft-net.md) along the chain with **Rig > Soft Net Limb Stations**. It makes rings round the limb at stations along it, with rails between them. The chain moves the net and the net shapes the surface.

## Unreal

Run **Rig > Bake Bend Bones** as the last step before export. Each bone gets segment joints along its curve (3 by default), keyed on every frame of the playback range. The mesh is skinned to them with weights fitted to the bend bones over the animation and random poses. Baking turns the bend bones deformer off so you can see what Unreal gets. Undo to go back to authoring.

```python
bakeBendBones("Leg", segments=4, maxInfluences=8)
```

The result reports the fit error (`rmse`, `maxError`, cm) and the Unreal round-trip check (`unrealCheck`), which flags any joint Unreal would move differently. A mesh skinned to spline chain or hose joints doesn't need baking, and **Bake Bend Bones** on it only runs the Unreal check.

### Live in Unreal

To bend the mesh in Unreal exactly as it bends in Lila instead of with the baked skin, run `unrealBendBones` after exporting the baked mesh. LilaLink binds every LOD of the skeletal mesh to the chains and makes the **Lila Bend Bones** Deformer Graph (`/Game/Lila/DG_LilaBendBones`) its default deformer. The baked skin is used as a fallback where the deformer doesn't run.

```python
exportFbx("Leg.fbx", "root", "Leg", kind="skeletal", deformOnly=False)
unrealBendBones("Leg", skeletalMesh="/Game/Characters/Leg")
```

Export with `deformOnly=False`, because the bake leaves the chain joints and bone CVs unskinned and the deformer needs them in Unreal. Each bone CV is exported as a bone with its name. Moving or keying that bone bends the mesh in Unreal as it does in Lila. The result reports how many vertices were bound and matched a Lila point (`matched`, and per LOD in `lods`). `restError` is how far the reference pose is from Lila's rest, in cm.

## Troubleshooting

**The bake's error is large.** With few joints, linear skinning can't match the even inside of a tight bend or the volume of a stretch. Raise `segments` or `maxInfluences`.

**"is already skinned".** Bend bones bake onto a mesh they alone deform. Unbind the skin first, or bind bend bones on a copy.

**"the mesh changed since it was bound".** Its point count changed. Delete the deformer and bind again.

**"has no bone named ... export the skeleton with deformOnly off".** The chain joints didn't reach Unreal. Export again with `deformOnly=False`.

**unrealBendBones warns that vertices have no Lila point.** The mesh in Unreal isn't the exported bind pose mesh (it was edited, or exported in another pose). Those vertices take the nearest chains' weights. Export the mesh again in its bind pose.

**A lower LOD bends a little differently.** Its vertices that aren't on a Lila point take the nearest point's chain weights. `lods` in the result says how many matched. Generate LODs from the bind pose mesh for a closer match.

**"bone CV ... isn't in the skeleton".** The CV didn't reach Unreal, so it moves with its bone as at rest. Export again with `deformOnly=False`.

**"ends its chain, so it has no bone after it".** A bone CV goes on a bone's first joint, and the last joint of a chain doesn't have a bone.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `volume` | `1.0` | 0 keeps the mesh's thickness as chains stretch, 1 thins it to preserve the volume. |
| `evenBend` | `1.0` | 0 follows the curve, 1 spreads the inside and outside of a bend evenly. |
| `segments` (bake) | `3` | Segment joints per bone. |
| `poses` (bake) | `24` | Random poses added to the fit so the weights also work in poses outside the animation. |
