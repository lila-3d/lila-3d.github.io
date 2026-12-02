# Material instances

Make variants of a material that follow it, and send them to Unreal as Material Instances with the same parents.

## Get it working

1. Open **Windows > Editors > Material Editor**, right-click a material in the list and choose **Create Material Instance**.
2. Change an input on the instance. Its override box turns on, and the other inputs keep following the parent.
3. Change the parent's base color. The instance changes with it.
4. Assign the instance to a mesh, map the mesh to Unreal with `unrealMap` and save. The parent arrives as a material and the instance as a Material Instance Constant on it. Only the overridden inputs are set on the instance.

```python
createMaterial("M_Rock", roughness=0.6)
createMaterialInstance("M_Rock", "MI_WetRock")
setAttr("MI_WetRock.roughness", 0.15)
setMaterialOverride("MI_WetRock", "roughness", on=False)
setMaterialParent("MI_WetRock", "M_OtherRock")
makeMaterialUnique("MI_WetRock")
```

To go back to the parent's value, turn an input's override box off or middle-click its label.

## Use your own parent material in Unreal

Give the parent in Lila the name of your material in Unreal. The instances go on your material and set the parameters it has by name, such as `BaseColor`, `Roughness` or `NormalMap`. Lila doesn't edit your material.

To get all the parameters, put the function `MF_LilaMaterial` (in `/Game/LilaLink/Masters`) in your material and connect its outputs. It has the static switches that let an instance add or remove a map.

## Troubleshooting

**Unreal has the old value.** A value you changed in Unreal isn't overwritten. The output names each value it left alone. Set it back to what Lila last sent, or to Lila's value, and send again.

**"is a plain material in Unreal, so it doesn't follow".** The asset was made before the material became an instance, and Unreal can't convert one. Delete or rename the asset and send again.

**"has no parameter for".** The parent is your own material and it doesn't have a parameter of that name. Add the parameter, or use `MF_LilaMaterial`.

**"which Unreal keeps on the texture".** Wrap, filter, color space and Flip Green belong to the texture in Unreal, so two materials that share a texture share those too. Give the instance its own copy of the file.

**The instance's map doesn't show.** The parent uses a texture set, which draws over the maps. Set **Texture Set** to None on the instance.

**A renamed material has its old name in Unreal.** Unreal's asset doesn't move when you rename the material, so whatever uses it still works. You can rename the asset in Unreal.

**The instances stopped following.** Their parent was deleted. They have the look they had then, and you can give them another one with **Parent** in the Material Editor.

## What an instance can't change in Unreal

- An instance can't change to or from the Painterly or Toon shading model. It can change to Unlit.
- Inputs that belong to one shading model, like Cloth's sheen, don't go to Unreal.
- Wrap, filter, color space and Flip Green come from the texture.

An instance whose set of maps, UV set, blend mode or shading model differs from its parent's compiles its own shaders. Instances that only change values or swap one map for another share the parent's.
