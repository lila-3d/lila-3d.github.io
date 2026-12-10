# Ground tiles

Make a tiling ground texture from your own meshes. Ground Tiles scatters rocks, sticks or any other meshes into a patch whose edges match when it repeats, and gives you a plane to bake it down to.

## Get it working

1. Model or import the pieces you want on the ground, select them and run **Level > Ground Tiles > Add Selected Tile Sources**.
2. Run **Level > Ground Tiles > Generate Tile**. The pieces are scattered into a tile with the settings in the **Ground Tiles** panel.
3. Change the settings and run **Regenerate Tile** until you like it.
4. Run **Create Tile Bake Plane** to add a plane the size of the tile with 0 to 1 UVs.
5. Run **Export Tile FBX Pair**. It writes `<name>_Hi.fbx` and `<name>_Lo.fbx`, ready to bake in Lila or another baker.

## Troubleshooting

**The ID map is empty.** **Bake Tile ID Map** bakes the generated group you have selected. Select the tile group, not the bake plane.

## Options

Each source mesh has a weight that sets how often it appears. **Measure Tile Height Range** reports how high the pieces stand off the ground. **Split Vertex Colour Masks** splits a baked vertex colour map into R, G and B masks.
