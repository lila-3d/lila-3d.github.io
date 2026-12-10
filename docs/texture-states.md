# Texture states

Blend a texture change in by a weight: wrinkles when the brow raises, or a flush on the cheeks when grinning. The weight can come from a morph target, a joint, a keyed channel or, in Unreal, gameplay. A state can change any channel (colour, roughness, normal, height, emissive) and only costs texture space where it changes something.

## Get it working

1. In the Texture Set panel, add a layer with the change you want, such as a paint layer with wrinkle normals, and mask it to the area it belongs to.
2. With the layer selected, open the **Layer** tab and type a name in **State**, such as `flush`. A blend icon appears on the layer's row.
3. Drag **Weight** to fade the layer in and out in the viewport.

The weight is the texture set's `state_flush` channel in the Channel Box. Key it, or connect any channel to it, such as a joint's rotation through a Drive. **Driver** lists the scene's morph targets for the common case of wrinkles on a face. Picking one before typing a name names the state after the target, which is what lets Unreal drive it from the morph's curve:

```python
texSetLayerState("FaceTex", "L4", driver="browRaise.weight")
```

## Send it to Unreal

Send the set as usual with **Texture > Send Texture Set to Unreal**, or by saving once it has been sent. Lila keeps the states out of the base maps and writes the area each one changes into a states atlas next to them (`T_FaceTex_BaseColor_States.png` and so on), plus `FaceTex_states.json` with where each state sits.

In Unreal, LilaLink imports the atlases and builds:

- `MF_FaceTex_States`, a material function to drop into your own material. Connect your maps to its inputs and use its outputs instead.
- `M_FaceTex_States`, a material built on that function, for when you don't have one of your own.

Each state is a scalar parameter named after it, which a Blueprint or material instance sets like any other. For skeletal meshes, LilaLink also marks curves of the same names on their skeletons as material curves, so a morph or animation curve sets the parameter with no Blueprint.

## Troubleshooting

**The export warns that a state has no effect.** The layer changes no pixels at full weight. Check its mask and that its channels are on.

**The state doesn't move in Unreal.** The mesh needs `M_FaceTex_States`, or your own material with `MF_FaceTex_States` in it. When an animation should drive it, the curve name must match the state name. Rename the state, or the morph target, so they match.

**Unreal logs that the plugin predates texture states.** Rebuild LilaLink from the copy that came with your Lila.

**A UDIM set shows states on one tile only.** States export from the first tile. Keep stateful areas on that tile.

**Two states overlap and the result is too strong.** States add their changes together. Lower one state's opacity, or split the area between them with their masks.

## Options

`MF_<set>_States`:

| Input or output | What it is |
| --- | --- |
| **UVs** | The set's UVs. UV channel 0 when unconnected. |
| **BaseColorIn**, **NormalIn**, ... | Your value of each map before the states. The set's own texture when unconnected. |
| **BaseColor**, **Normal**, ... | Each map with the states blended on. |
| One scalar parameter per state | The state's weight, 0 to 1, named after it. Material curves of the same name set it. |
