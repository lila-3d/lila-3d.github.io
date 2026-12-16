# Pieces

Pieces split one mesh into parts that a game shows and hides separately, such as the top half of a door under a top-down camera or a character's head. The modifiers run before the split, so auto bevel, subdivision and weighted normals treat the pieces as one and there is no seam where they meet.

<!-- media: pieces.png, a door split at the middle rail, whole on the left and with the top piece hidden and the bottom capped on the right -->

## Get it working

1. Select the mesh and click **Pieces** in the Modeling Toolkit (or **Mesh > Split Pieces Tool**). Drag across the mesh where you want the cut. A plane appears, and the pieces show in colour.
2. The line you drew is the plane, seen edge on. Drag it to move the plane, or drag one of the dots near its ends to turn it. Hold Shift while drawing or turning to snap the angle to 15°. Press **U** to make the plane unbound: it then cuts through the whole mesh, not only the cross-section around it. Delete removes a plane. Press Enter. The part on the plane's far side becomes a piece named Top, and the rest is Bottom. If no edge loop lies on the plane, Lila cuts one in.
3. Open the Modifier Stack. A **Pieces** card is at the bottom of the stack and lists the pieces. Modifiers you add later go above it, so it always runs last.
4. Tick **Cap** on the lower piece to close its top. Click the eye beside the upper piece to see what the game shows when it hides that piece.
5. Export or send to Unreal. Each piece goes out as its own mesh, named `Door_Bottom` and `Door_Top`.

**Mesh > Split Pieces** does the same without the tool. Its option box splits by **Selection** (the selected faces become a piece, as for a character's head), by **Height** (a level cut at a world height) or by **Plane**. To split a level at one height, select the walls and doors and use **Height**.

```python
splitPieces(by="selection", names="Body,Head")
splitPieces("Door", by="height", height=110.0)
editPiece("Door", piece="Bottom", cap=True)
```

## Split planes

A split plane is an object that splits the meshes you assign to it, and they split again when you move it. One plane can cut the walls and doors of a level at the same height. Select the meshes and run **Mesh > Split Plane**, then move or turn the plane with the usual tools. Faces on its +Y side go to the Top piece. It only cuts within its width and length. A plane over one room leaves the next room alone. Turn on **Unbound** in the Attribute Editor to cut everywhere. To add or remove meshes later, select the plane and the meshes and use **Assign Selected** or **Unassign Selected** in the plane's Attribute Editor, or run **Mesh > Assign Split Plane**. The mesh's base isn't changed: the cut is made on the result of the stack each time, and exports cut at the plane too.

```python
splitPlane(["Wall_01", "Wall_02", "Door_01"], height=120.0)
assignSplitPlane("SplitPlane", "Wall_03")
```

A skinned mesh isn't cut by a split plane on export, because new points would have no skin weights. Faces that cross the plane go to the side their centre is on, and the export report lists them.

If your meshes are already split by hand, select them and run **Mesh > Combine as Pieces**. Lila welds the points that touch and gives each source mesh its own piece. It removes a face that closed a half from the inside and turns on **Cap** for that piece instead. Lila uses the first mesh's modifier stack and drops the others' stacks. Skin weights and morph targets are merged.

## Morph targets

Each morph target has a scope in the Morph Targets panel (the **Scope** column, or right-click a target). Set a facial shape to the head piece and it only moves the head. The points on the neck seam stay still, and the shape fades in over the next two edge rings. It is also exported on the head mesh only. Leave a shape on **All Pieces** when it should change both, such as a thicker neck for character customisation. It is then exported on each piece it moves, under the same name.

```python
setAttr("Smile.piece", 1)
setAttr("Smile.seamLock", False)
```

Changing the scope doesn't delete anything, so you can widen it again later.

Pieces are picked on the base mesh, before any modifier runs. The selection you split by is the one you see in component mode, and bevel, subdivision and weighted normals then run on the whole mesh before Pieces splits it.

## Troubleshooting

**Split Pieces refuses a skinned mesh.** The plane would cut new points through faces, and those points have no skin weights or morph offsets. Move the cut onto an existing edge loop, split by **Selection**, or split before you bind.

**Combine as Pieces says a mesh doesn't touch the ones before it.** No points are within the tolerance (0.01 cm). Raise **Tolerance** in the option box if the gap is meant to close.

**A morph target opens a gap at the neck in Unreal.** Its scope is **All Pieces** but it only moves one piece. Set its scope to that piece.

**The export report says no piece takes collision.** Tick **Collision** on the piece that should get the mesh's simple collision.

**Apply on the Pieces card commits the split.** The base mesh becomes the split result, with caps and a split plane's cut built in, and all pieces kept. Pieces stays in the stack with its names and settings, so exports still write the pieces. Apply All and Bake Modifier Stack do the same.

## Options

| Option | Where | What it does |
| --- | --- | --- |
| Export As | Pieces card | **Separate Meshes** writes one mesh per piece. **Sections** writes one mesh with a material slot per piece, named `<material>_<piece>`. |
| Cap | Pieces card | Closes the piece's border along seams with a flat face. Its UVs are projected at the texel density of the faces around it. |
| Collision | Pieces card | Gives that piece the mesh's simple collision on export. On for new pieces. |
| Eye | Pieces card | Hides the piece in the viewport only. Exports and bakes keep it. |
| Lock Seam | Morph Targets scope menu | Stops a scoped shape from moving the seam points. On by default. |
| seamRings | morphTarget attribute | Edge rings the scoped shape fades in over from the seam. Default 2. |
