# Blockwork

Block out a level on a grid. You draw blocks, cut doors into them and hollow them into rooms, then paint textures that stay where you put them as you keep editing.

> **In development:** Blockwork is subject to change and may lose data between versions. Feedback is welcome.

## Get it working

1. Run **Level > Blockwork > Block Tool** (**B** in Blockwork). Click a corner on the grid, click the opposite corner, then click the height. The block goes in the `Level` group.
2. Run **Level > Blockwork > Hollow** to turn the selected blocks into walls around their volume. Faces you select first are left open.
3. Run **Level > Blockwork > Carve Tool** (**C**) and draw a shape the same way to cut a doorway or window out of the blocks it overlaps. You can also hold Ctrl in the Block Tool to carve.
4. Open **Level > Blockwork > Block Textures**, pick a texture, then run **Paint Tool** (**A**) and click faces to put it on them.
5. Run **Level > Blockwork > Merge Level** to get one mesh with collision hulls for the engine.

Arches, stairs, wedges, cylinders and prisms are under **Level > Blockwork** too. **Extend Tool** (**G**) drags a face in grid steps, and **Clip Tool** (**X**) cuts blocks along a line.

## Troubleshooting

**Send Entities does nothing.** It sends to the open Unreal level. Run **File > Connect to Unreal** first, with the LilaLink plugin running in Unreal.

**A face is missing in the merged mesh.** It has a tool material (nodraw, clip or skip), which Merge Level leaves out. Paint it with a normal texture.

**Blocks are too coarse to place.** **Finer Grid** halves the grid step and **Coarser Grid** doubles it.

## Options

The Blockwork panel in the Level layout has the tools, the grid step and the shape settings. **Prefabs** saves blocks and entities to reuse in other scenes, and **Visgroups** hides and shows named sets of objects together.
