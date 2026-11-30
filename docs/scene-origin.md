# Scene origin

## Move the scene to the origin

**Modify > Scene Origin > Relocate Scene to Selection**

Select what should end up at 0,0,0 (the ground under a character, a building) and run it. The scene moves so the bottom centre of the selection is at the world origin. Skin and deformers move with it, and so do constraints, IK, spaces and the keys in all takes. Shapes and animation don't change. The move is one undo step.

Lila first checks that all the nodes can follow. After the move it compares each transform and deformed point, at several frames in each take, with where it was. If one is off by more than 0.00001 mm, Lila puts the scene back and names the node.

If it refuses:

- **May hold world-space data**: The scene has a node Lila can't move safely. It is Edge to Curve history, an extension node its extension doesn't describe, or a skeleton edit in progress. Finish the skeleton edit or delete the history, then run it again.
- **Object Info node ... reads ...'s world transform**: A geometry nodes group reads another object's world position, so moving both would change the result. Set **Relative To** on that Object Info node to **owner**, which reads the object against the mesh the group runs on.
- **Keyed on separate X, Y and Z curves**: With **Rotation** set, a root keyed on Euler curves can only turn about the outermost axis of its rotate order. Set **Rotation** to None, or convert its keys to a rotation curve (`convertRotationCurves`) first.
- **Links ... which moves, and ... which doesn't**: With **Only the selected hierarchies**, a skin, deformer or constraint ties something inside to something outside. Select both.
- **The parent is animated**: A hierarchy can only take a fixed move under a parent that doesn't move. Pick the top of the hierarchy.

Meshes and curves made by curve history (sweeps, lofts, revolves, pipes, hair cards) are rebuilt from their moved curves, so their own transforms don't change. Objects parented under them are moved for them.

Poses saved in the scene move with their root. Poses in the workspace or user library still have their old root positions.

Options:

- **Move from**: The selection's bottom centre, its centre, its pivot, or the centre of the selected components.
- **To**: Where that point goes instead of the origin.
- **Axes**: `xz` leaves heights unchanged.
- **Rotation**: **Yaw** turns the scene about the up axis so the selected object faces along the world axes. **Full** lines up the object on all axes.
- **Only the selected hierarchies**: Move only one character or asset.
- **Offset**: Move by an exact amount.

In Python, `relocateScene(dryRun=True)` reports what would move without changing anything, and `from="Hero"` takes the point from an object's pivot.

## Display origin

**Modify > Scene Origin > Set Display Origin** draws the grid and world axes about the selection's bottom centre without moving the scene. Grid snapping (**X**) snaps to that grid. The HUD shows **Display Origin** while one is set. It is saved with the scene. The channel box and typed values still read world positions. **Clear Display Origin** puts the grid back.
