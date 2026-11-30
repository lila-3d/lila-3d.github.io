# Retargeting

Copy animation from one skeleton onto another, such as a mocap file onto your character or a person's walk onto a dog or a spider. The result is plain keys on the target's joints in a take, which you can send to Unreal.

## Get it working

1. Have both skeletons in the scene, or only the target if the animation is in `.bvh` or `.fbx` files.
2. Select a joint of the source, then a joint of the target, and run **Animation > Retarget Animation**.
3. Pick **Files...** instead of a source skeleton to retarget files. Each becomes its own take, named after the file.
4. Press **Preview**. The target is keyed while the dialog is open, so you can scrub to check it. **Retarget** accepts the result and **Close** undoes it.

The first run characterizes both skeletons. It finds the pelvis and spine, the limbs and fingers, and the tail from joint names, or from shape if it can't. It also maps their chains, lines the target's pose up with the source's and plants the feet. It leaves a retargeter node behind that later runs reuse, and **Open Retargeter** shows its settings.

```python
retarget(source="Hips", target="pelvis")
retarget(target="pelvis", folder="D:/mocap/walks")
```

## Different bodies

When the source and target have different numbers of legs, Lila retargets the motion as a gait. The body moves as the source's does, scaled to the target's legs, and each leg takes a source leg's steps shifted in time. A biped walk becomes a trot or walk on a dog, tripods on a beetle, and alternating groups of four on a spider.

Set **Bodies** to **Different body** to force it, and choose the **Gait** from `walk`, `trot`, `pace`, `canter`, `gallop`, `tripod`, `tetrapod` or `wave`. Spines, necks, heads and tails bend as the source's do. Tails and parts the source doesn't have stay in their pose.

Tails, antennae and wings with no counterpart trail the body as it turns (`secondary`, 0 makes them rigid). With `armsAsForelegs=True`, a dog's front legs take the person's arms instead.

You can save a clip once and use it on any body. Save it with `saveRetargetClip("walk.lilaclip", source="Hips")`, then apply it with `applyRetargetClip("walk.lilaclip", target="spider_root")`.

```python
retarget(source="Hips", target="dog_pelvis", gait="trot")
```

## Planting by hand

Feet plant where the source's feet slow down near the floor. To decide it yourself, run `addPlantChannel("Hips", chain="LeftLeg")` and key `plantLeftLeg` to 1 where the foot is down. Retargeting then plants it there on all bodies you apply the clip to.

## Troubleshooting

**A chain is missing or wrong.** Select the skeleton in the pose you want compared (standing, arms out or down) and run **Animation > Characterize Skeleton** again. Fix single chains on the **Rigs** tab of the Retargeter panel, or with `editRetargetRig("pelvis", chain={"name": "Tail", "role": "tail", "start": "tail_01", "end": "tail_08"})`. The report lists the parts characterizing wasn't sure about.

**The report says a limb misses its goal.** The target's arm or leg is shorter, relative to its size, than the source's. Lower **Extension** on that chain's IK, raise **Blend to source**, or leave **Full body** on so the pelvis and spine give.

**Arms bend the wrong way.** Turn up **Pole matching** on the chain's FK.

**The target's arms are off by a constant angle.** The two skeletons were in different poses when compared. Press the align button in the Retargeter panel, or pose both the same and press the capture button.

**Feet slide.** Raise **Speed threshold** or **Height tolerance** on the leg's **Plant** settings, or key the plant yourself (above).

**A BVH comes in the wrong size.** BVH files have no units. Pass `scale` (`importBvh(path, scale=2.54)` for inches).

## Options

The Retargeter panel (**Windows > Editors > Retargeter**) has the settings of a retargeter, in the same terms and order as Unreal's IK Retargeter:

- chain mapping, with FK and IK per chain
- root and stride warping
- pinned bones and hand contacts
- curve copying

`editRetargeter(name, query=True)` returns them as JSON. `editRetargeter(name, chain={"target": "LeftLeg", "ik": {"extension": 0.97}})` changes one.

| Setting | Default | What it does |
| --- | --- | --- |
| `fk.rotation` | `interpolated` | Whether a target chain samples the source's by length fraction, joint by joint, or not at all. |
| `fk.translation` | `none` | `globallyScaled` copies the source's bone offsets scaled. `stretchUniform` stretches the target's bones. |
| `ik.extension` | `1.0` | Below 1, the limb stays bent short of its goal. |
| `plant.enabled` | on for legs | Stops a foot moving while the source's is planted, and keys the lock channel of the target's IK chain. |
| `root.affectIkVertical` | off | When off, feet are relative to the floor instead of the pelvis. |
| `fullBody` | on | Where a limb can't reach, solves the whole body with every goal pinned. |
| `warp.warpForwards` | `1.0` | With stride warping on, lengthens or shortens steps around the pelvis. |
| `scale` | `0` | Target size over source size. `0` measures it from the legs. |
