# Skinning for Unreal

You can skin a character in Lila with centres of rotation or direct delta mush, and Unreal gets linear weights fitted to that result. Elbows and knees don't lose volume when they bend, and wrists and forearms twist without collapsing, in Lila and in the game.

<!-- media: same elbow bend and forearm twist, linear vs centres of rotation in Lila, then the exported mesh in Unreal -->

## Get it working

This works for a character skinned in Lila or brought in from Maya with linear weights. The weights don't change when you switch method.

1. Give the skeleton the UE5 mannequin's twist joints. That's two each under the upper arm, lower arm, thigh and calf, named `upperarm_twist_01_l`, `upperarm_twist_02_l` and so on. Skin them like the other joints.
2. Select the mesh and set **Skinning Method** to Centres Of Rotation under the skinCluster in the Channel Box. **Method** in the Skin Toolkit and **Rig > Skinning Method** do the same.
3. Pose the elbows, shoulders, hips and wrist twists to check them. If a joint still looks wrong, fix its weights (see [Weight painting](weight-painting.md)).
4. Export or send the character to Unreal. Lila fits linear weights to what you see with Dem Bones and exports those. The export warnings say a fit was made.
5. In Unreal, drive the twist joints after retargeting. Add a Control Rig with a **Twist Bones** node to the skeletal mesh's **Post Process Anim Blueprint**. The post-process Anim Blueprint runs on all the character's animations, retargeted or not.

```python
skinningMethod("Body", method="centresOfRotation")
```

## Choosing a method

Use **Centres of Rotation** for a character whose weights are already good, such as one skinned in Maya. It follows your weights where they're sharp and fixes collapsing joints and candy-wrap twists. It doesn't bulge at the shoulders and hips like **Dual Quaternion**.

Use **Direct Delta Mush** when the weights are rough, such as an automatic bind or a mesh with few influences. It smooths the result over the surface, but it also softens folds and creases you painted on purpose.

## Clothing

Clothing skinned to the same skeleton has to bend like the body under it, or the body pokes through at the elbows, shoulders and hips.

1. Bind the garment to the body's joints. Select the body, then the garment, and choose **Rig > Copy Skin Weights**. Each garment point takes the weights of the closest point on the body. For thick clothing like a coat with a lining, paint a [weight proxy](weight-painting.md#weight-proxy) instead. It gives the outside and the lining the same weights.
2. Give the body and all the garments the same skinning method. A garment left on linear over a body on centres of rotation pokes through at bends.
3. Delete the body faces the clothing covers. They can't poke through if they aren't there, and the character has fewer vertices.

```python
copySkinWeights("Body", "Jacket")
skinningMethod("Body", "Jacket", "Trousers", method="centresOfRotation")
```

Lila computes each method on each mesh separately, and the export fits each mesh separately too. Tight clothing on centres of rotation follows the body well. Direct delta mush smooths each garment over its own surface and its hems, so avoid it on tight clothing.

## Correctives, helper joints and ML Deformer

When fitted weights and twist joints still leave a pose wrong, these go further. All three are in **Deform > Bake for Unreal**.

**Bake to Corrective Morphs** turns each joint about each axis, both ways, and makes a morph target for what your skin adds over linear skinning at that pose. Each target gets a pose driver in Lila, and the skin switches to linear. The morph targets export to Unreal. The drivers only run in Lila and in animations exported from Lila, so for retargeted animations, drive the targets with Pose Driver nodes in the Post Process Anim Blueprint.

```python
bakeCorrectiveMorphs("Body", angle=60)
```

**Helper joints** for a game body are joints you add yourself (elbow and knee volume, glutes, shoulders) and drive in Unreal with Pose Driver or Control Rig, like the twist joints. **Bake to Helper Joints** is a different thing: it solves extra joints keyed over one animation, which suits a cinematic or a single clip but not a character that plays retargeted animations.

**Send ML Deformer to Unreal** makes a range-of-motion take, exports it with the full deformation as training data, and creates the ML Deformer asset in the connected Unreal editor. You start the training in the ML Deformer editor. The trained deformer runs on any animation, retargeted ones included, but it costs more at runtime, so keep it for hero characters.

```python
exportMLDeformer("Body", contentPath="/Game/Characters/Hero/MLDeformer")
```

## Troubleshooting

**Forearms and thighs candy-wrap in Unreal but not in Lila.** The twist joints aren't driven after retargeting, so they don't turn. Add the Twist Bones step to the Post Process Anim Blueprint.

**Unreal looks worse than Lila in some poses.** Linear weights can't match all poses. Fit over a range that suits the character and check the error it reports. If `maxError` is still high, the joint that looks wrong needs more twist or helper joints.

```python
bakeSkinWeights("Body", angle=90, keep=True)
```

With `keep=True` the scene doesn't change, and the export uses these weights until the mesh's point count changes. Without it, the skin switches to linear in Lila so the viewport shows what Unreal gets.

**The body pokes through the clothing in Unreal but not in Lila.** Each mesh gets its own fit on export, and they can land differently at bends. Delete the covered body faces, or bake both with the same `angle` and check `maxError` on each.

**The shoulders look wrong when the arms are raised high.** The fit on export turns each joint 45 degrees either way. Raise `angle` in `bakeSkinWeights` as above.

**The export warns "no joint can be posed for a range of motion".** The joints' rotations are keyed or driven, so the fit can't turn them. Clear the keys, or fit over an animation that moves the joints with `bakeSkinWeights("Body", source="animation", keep=True)`.

**The export warns "something after the skin changes the point count".** A deformer after the skin adds or removes points, and the fit needs the same points in each pose. Move that deformer before the skin or turn it off.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `corSigma` | `0.1` | How alike two points' weights must be to share a centre of rotation. Lower is tighter, higher is smoother. |
| `ddmIterations` | `20` | How far direct delta mush smoothing reaches. |
| `ddmSmoothStep` | `0.5` | How strong each direct delta mush smoothing step is. |

These are on the skinCluster in the Attribute Editor.
