# Trees and foliage

Grow trees with branches, canopy and leaves, and export them as a high and low poly pair for baking. Foliage Blades grows grass and shrub blades from a modelled mesh.

## Get it working

1. Open **Level > Tree Generator > Tree Generator** and pick a preset.
2. Run **Build Whole Tree**. You get the trunk with its branches, canopy blobs at the branch tips and the leaf mesh scattered over them.
3. Change the settings and run **Rebuild Selected Tree**. The tree keeps its settings, so you can rebuild it later.
4. Run **Export Tree FBX Pair**. It writes `<name>_Lo.fbx` and `<name>_Hi.fbx` and a json file with the tree's parts.

For grass and shrubs, select faces of a modelled shape and run **Mesh > Foliage Blades > Extrude Blades**. **Randomize Blade Extrude** varies each blade, and **Add Blade Deformer** gives each one its own bend.

## Troubleshooting

**The leaves are missing.** Scatter Leaves needs a leaf mesh in the panel's **Leaf Meshes** field. **Make Leaf Plane** makes a simple leaf card to start with.

**The bake shows gaps between the high and low poly.** Run **Measure Tree Bake Distances** to see how far the high poly stands off each part, and set your bake cage to cover it.

## Options

You can grow the parts one at a time with **Grow Trunk**, **Blobs At Branch Tips** and **Scatter Leaves**. **Save Tree Preset As** keeps your settings as a preset, and **Write Leaf Opacity Map** writes the leaf's opacity texture.
