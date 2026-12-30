# Essentials

What everyone should know on day one.

## Reopen your last scene

Press **Enter** or **Space** right after Lila opens to load the scene you last had open.

## Find any menu command

Press **Ctrl+T** and type. You can find all menu commands this way.

![Command search showing results for "model"](images/essentials/command-search.png)

- **Enter** runs the highlighted command.
- **Shift+Enter**, or clicking the square at the end of a row, opens the command's options.
- **Ctrl+F** switches to searching the scene, **Shift+T** to [tearing off a menu](#tear-off-a-menu-as-a-palette).

## Name objects in an option box

Fields that take a mesh, curve, joint or other object have a dropdown of the scene's matches, an eyedropper that takes the mesh you click in a viewport, and a button that loads the selection. Also:

- Middle-drag objects from the Outliner onto the field.
- In a field that takes several, **Shift**-click the load button to add the selection. The eyedropper adds or removes each mesh you click until **Esc** or right-click.
- An empty field showing *Selected mesh* uses the selection. Middle-click a field to empty it.
- A warning icon means a name isn't in the scene or isn't the right kind. Hover it to see which.

<!-- TODO image: Stitch options with the Surfaces field's dropdown open (images/essentials/node-picker.png) -->

## Save option box presets

**Save Preset...** on an option box's **...** menu saves its values under a name in the **Preset** menu at the top of the box. **Save Project Preset...** saves them in the project's `.lila` folder instead, so everyone working in the project gets them.

- To share one, send the file from **... > Show Presets Folder**, and the other artist loads it with **... > Import Preset...**.
- Fields that name scene objects aren't saved.
- Commands that take `preset=` from Python, like `quadRemesh`, accept a saved preset's name.
- For a whole studio, see [Studio setup](studio-setup.md#studio-shelves).

## Drag number fields

Drag any number field left or right to change it (**Shift** ten times faster, **Ctrl** ten times slower), or click it to type. **Enter**, **Esc** or a click elsewhere ends typing. A middle click resets the field to its default.

To change a value by a fixed step, middle-drag up or down to pick a step from 100 to 0.0001 on the Step Ladder, then drag sideways to change the value by that step.

## Type math in number fields

You can type arithmetic in number fields, the Channel Box and the Attribute Editor. It's applied when you press **Enter** or click away:

- `*=3` triples the value. `+=`, `-=` and `/=` work the same way.
- `2048/4`, `(1+2)*4` or `sqrt(2)*10` set the result. `pi`, `round()`, `floor()`, `ceil()`, `abs()` and `sin()`/`cos()`/`tan()` in degrees work too.

Text that isn't a number leaves the value as it was.

## Hotkey cheat sheet

Hold **F1** to show all hotkeys. Release it to close.

![Hotkey cheat sheet](images/essentials/cheat-sheet.png)

## Selection modes

| Press | To switch to |
| --- | --- |
| **Shift+\`** | Object mode |
| **Shift+1** | Vertex mode |
| **Shift+2** | Edge mode |
| **Shift+3** | Face mode |

## Frame under the cursor

| Press | To |
| --- | --- |
| **F** | Frame the selection |
| **A** | Frame everything |
| **Alt+F** | Centre the view on the surface under the cursor, keeping the zoom |

## Camera bookmarks

| Press | To |
| --- | --- |
| **Ctrl+Shift+1** to **9** | Save the view in that slot |
| **Alt+Shift+1** to **9** | Jump back to it (**[** undoes the jump) |

Each camera has its own slots, including persp and each ortho view, and they save with the scene. Space, then click **Lila**, lists them too.

## Smooth the camera

By default the view follows your mouse directly. To smooth it, raise **Look smoothing** (turning) or **Move smoothing** (travel and zoom) in **Preferences > Viewport > Camera**, or Shift-click the drone button on the viewport bar. Smoothing evens out uneven mouse input to your display's refresh rate by playing the view back a few milliseconds behind the mouse (Medium is about 25 ms). Picking and tools use the camera as you moved it.

## Hide the selection highlight

**Highlight Selection** in the viewport header turns off the selection highlight, so you can see the mesh change while you adjust a modifier or attribute.

## Floating shelf

Press **\`** (backtick) to show or hide the floating shelf near your cursor.

![Floating shelf](images/essentials/floating-shelf.png)

- **Ctrl+scroll wheel** changes the icon size.
- **Ctrl+middle-click** resets the icon size.

To keep a shelf docked as a grid of buttons, open **Windows > Editors > Shelf Grid**.

## Create a primitive in place

Hold **Tab** and right-click to create a primitive.

- With components selected, it's created on them straight away, centred on the selection and facing along its normal.
- Otherwise it follows your cursor, standing on whatever surface is under it. Left-click to drop it. Hold **Shift** to place it upright instead of turning it to the surface.
- While it follows the cursor, hold **B** and drag (as you would to change a brush size), or **Ctrl+scroll**, to scale it.
- **Esc** or right-click cancels.

![Placing a primitive on a sphere](images/essentials/create-snapped-primitive.png)

When creating a primitive, lower **Fraction** to create only part of it.

![A torus created with a lower fraction](images/essentials/primitive-fraction.png)

## Tear off a menu as a palette

Press **Shift+T** and type part of a menu or section name. Press **Enter** and the palette appears under your cursor. Click to drop it. **Esc** or right-click puts it back.

![Tear-off search showing results for "light"](images/essentials/tear-off-search.png)

![The Light palette following the cursor](images/essentials/tear-off-placing.png)

Or click the dashed line at the top of any menu to tear it off where it is (a section title tears off only that section).

> Drag items from any create-based menu, like paint from a palette.

![Dragging Point Light from the Light palette onto a character](images/essentials/menu-tear-off.png)

## Build your own menu

**Windows > Menu Editor** builds menus from any actions, Python or commands. Put one on the menu bar, or inside any menu as a submenu or a titled section. Press **Save** and it appears straight away. You can tear it off like Lila's own menus, and find it with **Shift+T**.

![Menu Editor placing My Amazing Menu as a submenu of File, after Get from ZBrush](images/essentials/menu-editor.png)

![My Amazing Menu open in the File menu](images/essentials/user-menu-submenu.png)

Double-click an action in the list to add it. A row with its own label, Python or a command becomes an action under **User Menus**, so the Hotkey Editor can bind it.

![Shift+T finding My Amazing Menu](images/essentials/user-menu-search.png)

![My Amazing Menu torn off as a palette](images/essentials/user-menu-tear-off.png)

From a script:

```python
setUserMenu(menu={"title": "Kit", "parent": "Mesh", "as": "section", "items": [{"action": "mesh.bevel"}, {"action": {"python": "print('hi')"}, "label": "Say Hi"}]})
```

Menus are saved in `userMenus.json` in your prefs folder (**Help > Open Prefs Folder**).

## Edit a marking menu

With a marking menu open, press **Ctrl+E** to open it in the **Marking Menu Editor**, with the item under your cursor selected. Or open the editor from **Windows > Marking Menu Editor**.

## Snapping

Hold a key while moving to snap:

| Hold | To snap to |
| --- | --- |
| **N** | Surfaces |
| **X** | The grid |
| **V** | Vertices |
| **C** | Edges |

With **N**, objects turn to stand on the surface. Hold **Shift** as well to keep their orientation.

![Moving a cube with surface snapping](images/essentials/surface-snap.png)

## Manipulator space

**W/E/R+LMB Marking Menu** picks the axes the manipulator uses. The dot marks the current one.

- **Component**: uses the selection's average normal, and the components move together.
- **Normal** (move only): each component moves along its own normal.

## Find unfrozen transforms

**Modify > Find Unfrozen Transforms**

Lists the selected objects and their descendants that have translate or rotate values other than 0, or scale values other than 1. With nothing selected, it checks the meshes, curves and groups in the scene. Run it before export to find objects you forgot to freeze.

- Click a row to select that object. Selecting doesn't change the list, so you can step through it with the arrow keys and press **F** to frame each one.
- **Rotate step** counts rotations on that increment as frozen. The steps match rotate snapping. At 90°, only objects turned by something other than quarter turns are listed. **Invert** lists only the ones on the step.
- Dimmed values are channels that didn't put the object on the list.
- **Freeze** freezes the selected rows, and they drop off the list.

The scene check leaves out joints, cameras, lights and locators, since their transforms place them. Select them to check them. Values within 0.0001 of identity count as frozen.

From Python: `unfrozenTransforms(scene=True, translate=False, rotateStep=90)`.

## Match pivots

**Modify > Match Pivot**, **Match Pivot Position** or **Match Pivot Orientation**, or **Match Piv** on the Modeling shelf

Select the object to copy from first, then the ones to change. Their pivots take its world position, its axes, or both. The objects don't move.

## Orient the pivot

**Modify > Orient Pivot** or **W/E+LMB Marking Menu**

Turns the object to aim along the components you select, in the order you pick them. The mesh doesn't move, and moving in **Object** space then works along the aim.

| Select | The object aims |
| --- | --- |
| Two components, or two separate groups such as two edge loops | From the first picked to the second |
| One face | Along its normal, with up along its longest edge |
| One edge | Along the edge, with up along its faces' normal |
| One closed loop | Through the loop, with up toward its first picked point |
| One curve point | Along the curve, with up along its normal |
| Two or more objects, in Object mode | Like the first one. The others take its pivot axes and position |

With a group selected, picking components on a mesh inside it turns the group instead of the mesh.

Change the aim and up axes, what up follows, and where the pivot goes in the popup afterwards.

You can also use this to get back a rotation that Freeze Transformations removed. On a cylinder, for example, select the top and bottom loops, run Orient Pivot, then set Aim to Y.

In the popup, set **Mode** to:

- **Pivot**: turn only the object's pivot.
- **Manipulator**: pin the aim to the component manipulator and leave the object as it is.

## Move along edges or the surface

**Modeling Toolkit > Move > Constrain** or **W+LMB Marking Menu**

Keeps vertices, edges and faces on the mesh while you move them with the normal Move handles:

- **Edge**: each point slides along its own edges, and stops at the next vertex.
- **Surface**: points move anywhere over the surface as it was before the drag.

With **Edge**, a loop stays level when you drag one axis, even on a tapered shape. The setting stays on until you turn it off, and an icon beside the cursor shows when it's on.

To slide a whole loop between its neighbours instead, use **Slide** (**Shift+RMB** in vertex or edge mode) and middle-drag.

## Pin the component pivot

**Modify > Pin Component Pivot** or **W/E+LMB Marking Menu**

Stops the component manipulator's axes from changing when you change the selection or switch between vertices, edges and faces. It follows the selection's centre until you move it with Edit Pivot (**D**), then remains there.

Set the axes first with Edit Pivot, or with Orient Pivot in **Manipulator** mode, which pins for you.

To stop, click **Pinned pivot ×** under the manipulator, or use **Modify > Reset Component Pivot**. Undo also works.

> **Coming from Maya?** Maya can't aim a pivot at a component or recover a frozen rotation without rotating the pivot by hand.

## Measure

| Press | To |
| --- | --- |
| **Alt+M** | Measure the distance, edge length, angle, circle, area or size of what's selected. It shows in the viewport and is copied to the clipboard. |

![Measurement display](images/essentials/measure.png)

Click the copy icon beside the measurement to copy it again, or **Shift**+click it to copy all the lines.

For a measurement that stays in the scene, use **Display > Measure > Distance Tool** and click a start and an end point. Hold **V**, **C** or **X** while clicking to snap to vertices, edges or the grid. The Angle and Radius tools in the same menu work the same way.

## Duplicate as you go

| Press | To |
| --- | --- |
| Hold **Y** + drag a gizmo handle | Clone while moving, rotating or scaling |
| **Shift+D** | Make one more copy, stepped as far again as the last copy is from its source |

See [Duplicate and instance](duplicate.md) for instances and arrays.

## Symmetry

Symmetry works exactly in modeling, UVs, weights and joints. **Shift+X** toggles it on the selected meshes.

> **Coming from Maya?** Maya's world and object symmetry pair vertices by position within a tolerance, so a vertex that drifts slightly off the axis stops matching and symmetry breaks without telling you. Lila's doesn't drift.

### Radial symmetry

Pick **Radial** from the arrow on the viewport header's **Symmetry** button, or **Mesh > Symmetry Radial**. Edits, selections, sculpt and paint then repeat round the axis, **Radial Count** times. **Radial Mirror** also mirrors each wedge (rims, hubcaps, flowers).

- Or model one wedge, then run **Mesh > Symmetrize Radial**. It rebuilds the mesh exactly N-fold, welds the seams and turns radial symmetry on.
- UV edits on a radial mesh stack all the wedges on one set of UVs. Turn symmetry off first to lay the wedges out separately.
- Weight paint, joints and the bake cage only support mirror symmetry.

**Points marked red after turning radial on.** They don't have a match in every wedge, which means the count doesn't fit the mesh. Use the count the warning says fits best, or run Symmetrize Radial.

## Filter the outliner

The box at the top of the outliner filters what it shows.

| Type | To |
| --- | --- |
| `arm*`, `joint_?`, `spine_0[1-3]` | Match with wildcards: `*` any run of characters, `?` one character, `[a-c]` one character from a range. |
| `arm leg` or `arm, leg` | Match any of several terms, separated by spaces or commas. |
| `!helper` | Exclude items matching the term. |
| `type:mesh` | Show only that type. |
| `root\|spine` | Match against the full path. Any term containing `\|` does this. |

- **Enter** selects everything that matches. **Shift+Enter** adds the matches to the selection and **Ctrl+Enter** toggles them. While objects are isolated, only isolated ones are selected.
- Parents of matching items still show, but dimmed. They aren't selected.
- Clearing the filter restores whatever you had expanded before.
- **Esc** clears it.
- With the regex toggle on, an invalid pattern shows everything.

## Add a note to an object

Right-click an object in the outliner, pick **Note...** and type a short note, such as `weapon`. The note appears dimmed beside the name and is saved with the scene. The outliner filter finds it too.

- With several objects selected, they all get the same note.
- To remove a note, clear its text.
- Referenced objects can't take a note. Add it in the file they come from.

## Lock objects

Click the lock on an outliner row to stop the viewport from picking that object and its children. The icon appears when the cursor is over the row. You can still select a locked object in the outliner.

- Drag over the icons to change several rows at once.
- Click the icon on a selected row to change the whole selection.
- **Display > Unlock All** unlocks every object. Templates and display layers aren't changed.
- **Preferences > Interface > Outliner** picks which states have an icon. The rest are in the right-click menu.

**A child won't unlock.** Its group or display layer is locked. Hover its dimmed lock to see which one.

## Search the scene

Press **Ctrl+F** to search the scene for what you'd find in the outliner. It opens the same window as Ctrl+T.

![Scene search showing results for "whale"](images/essentials/scene-search.png)

- **Enter** selects the highlighted item.
- **Shift+Enter** adds it to the selection.
- **Ctrl+Enter** toggles it in the selection.
- **Ctrl+T** switches to searching menus.

## Advanced Modeling Tools

<!-- todo images - model toolkit too? -->

### Auto-Bevel

**Modifiers > Auto Bevel**

Auto Bevel is a live bevel that picks the edges for you. It bevels folds sharper than **Min Angle**, and you can filter them by side (outside, inside or both), length and thickness.

- **Edit Edges** shows the input mesh with the picked edges selected. Add or remove edges with normal selection, then **Apply**.
- **Show Edges** highlights the picked edges even when the modifier isn't selected.
- **Complete Corners** adds the loops that join folds meeting at an angle.

**The bevel is narrower than Offset.** **Clamp** shrinks the whole bevel so no face runs out of room, and the modifier's status shows the offset it used. Turn on **Show Limits** on the modifier to colour the picked edges by how much they limit it. Red edges set the offset and blue ones don't affect it. Remove the red edges with **Edit Edges**, or turn off **Clamp**.

![Auto Bevel: the input, the edges it picks, and the result](images/essentials/auto-bevel.png)

### Debevel

**Mesh > Debevel** or **Modifiers > Debevel**

Debevel removes the bevels baked into a mesh from another app, so you can bevel it again live. It adds a Debevel modifier at the bottom of the stack that collapses the bevel strips to sharp edges. An Auto Bevel above it bevels those edges again at the width and segments it measured.

1. Select the mesh and run **Debevel**.
2. Change the Auto Bevel's **Offset** or **Segments**, or turn it off to see the sharp mesh.

**A bevel wasn't removed.** It's wider than **Max Width**, or it failed the angle and tolerance tests, and the modifier counts it as skipped. Raise **Max Width**, or use **Edit Strips** and **Select Skipped** to add it by hand, then **Apply**. Triangulated bevels aren't found.

**A thin part collapsed.** **Max Width** is wider than the part. Lower it below the part's thickness, or remove its faces with **Edit Strips**.

### Split Rings

**Model > Split Rings** or **Shift+RMB Marking Menu**

Split Rings subdivides in one direction. It adds edge loops without the cross cuts a full subdivide makes. Select edges to add loops parallel to them in the faces on each side. Select faces (or a mesh in object mode) to split them in one direction.

To add loops around a band, select its faces all the way round, such as the front face of a ring. With **Direction** on **Across**, the new loops follow the band.

![Selecting the front faces of a ring for Split Rings](images/essentials/split-rings-select.png)

- **Count** sets the loops per ring, evenly spaced.
- **Direction** on edges: **Along** adds loops beside the edges, **Across** cuts through them. On faces: **Across** cuts the selection's short way, **Along** the long way.
- **Edge Flow** curves the new loops to follow the surface instead of lying flat.
- **Make Non-Destructive** turns it into a Split Rings modifier you can change later.

![Split Rings across a disc, at count 1 and count 8](images/essentials/split-rings.png)

### Grid Fill

**Model > Grid Fill** or **Shift+RMB Marking Menu**

Turns a triangle fan, such as a cylinder cap, into clean quads. You get a grid in the middle and a ring of quads joining it to the border. Select the fan's centre vertex, or the faces to rebuild. With edges selected, it fills the holes they border the same way.

- **Style** set to **Radial** fills the hole with rings of quads that follow the border inward, to a pole of kite-shaped quads in the middle. Dense borders halve their spokes as the rings shrink. Borders under 6 edges get the grid instead.
- **Grid Size** sets how much of the hole the grid takes. At 1 there's no ring. With **Radial** it sets the size of the pole in the middle, and a smaller pole gives more rings.
- **Rotate** turns the grid's corners round the border.
- An odd number of border edges leaves one triangle in the ring.

![Grid Fill from the marking menu, at the default grid size and at 0.86 with the corners rotated](images/essentials/grid-fill.png)

### Spherize

**Model > Spherize** or **Shift+RMB Marking Menu**

Pushes the selected components, or whole meshes in object mode, onto a sphere fitted to them.

![A character spherized fully, then at half amount](images/essentials/spherize.png)

- Afterwards the sphere is still shown in the viewport. Drag the ring to change the radius, the axis squares to stretch it into an ellipsoid, or the centre to move it. **Enter** accepts, **Esc** undoes.
- **Amount** below 1 moves part of the way, which rounds a shape out without losing it. Soft selection fades it further.
- **Along Normals** slides each point along its own normal instead of straight toward the centre.

### Circularize

**Model > Circularize** or **Shift+RMB Marking Menu**

Fits the selected edge loops, vertices, or the border of a face region to a circle. The faces inside follow, so a patch of quads comes out round. An open chain becomes an arc between its ends.

![A rectangle of faces circularized](images/essentials/circularize.png)

- **Spacing**: **Even** spaces the points equally round the circle, **Keep** keeps their spacing along the loop, **Project** moves each one straight out to it.
- **Radius** 0 keeps the loop's average radius.
- **Sides** of 3 or more makes a regular polygon instead.
- Turn **Flatten** off to preserve each point's height off the circle's plane, so the points stay on a curved surface.

## Auto UV

![Auto UV seams on a canopy frame and the packed layout](images/essentials/auto-uv.png)

To hide seams, such as from a first person camera or on a character's face, use **UV > Add Seam View**. It drops a locator where the camera is. Move it and run Auto UV again. Its **Seam View** attribute sets how hard seams avoid it, and a negative value draws them towards it instead. Add as many as you need.

For a fixed side or top view, use **UV > Add Seam Plane** instead. It adds a plane facing the camera that sees along its axis from its own side, like an orthographic camera. An orthographic camera works the same way when picked as a view.

To use one view and ignore the others, pick it in **Seam View** at the top of the UV Toolkit or in the options of Auto UV, Auto Seams and Hose UVs. The list has the scene's cameras and seam views, and the built-in views such as **Top** and **Front**. **Perspective** uses the viewport camera's position when you run the command. The scene saves your choice. Click the **x** beside it to go back to using all the seam views.

## Hose UVs

Select pipes, hoses, cables or rings and click **Hose** in the UV Editor's **Project** section (or **UV > Hose UVs**). Each tube becomes one straight strip with its seam along the least seen side, round ends become circles, and ring fittings get one cut across and one along. It reads the quad topology, so it works on meshes swept from a curve whatever tool made them.

To say where the object is seen from, pick a **Seam View** in the options. The seams along the tubes and the cuts across long runs move to where that view can't see them. If you don't pick one, all the seam views in the scene count.

- **Max Aspect** cuts runs longer than this many times their circumference, at the least seen place. 0 never cuts.
- **Max Length** cuts by length in cm instead.

Faces that are neither tube nor flat end, such as triangulated tubes or junction blobs, get Auto UV seams, and the log says how many.

<!-- todo image -->

## UVs under modifiers

Some modifiers move a mesh's surface, such as **Auto Bevel** or **Subdivision**. On those meshes, the UV tools work on the mesh as it exports:

- Unwrap, Relax and Optimize
- Pack and Texel Density
- the UV Editor's distortion display

The UV Editor still shows and edits the base mesh's UVs. Changing a modifier later (bevel width, subdivision levels) doesn't change the UVs, so run Relax again. Bake lint tells you to when it finds the result collapsed.

Subdivision's **UVs** setting, **Fit Surface** by default, spreads each island's UVs evenly over the smoothed surface so rounded bevels don't squeeze into slivers. An island corner on a straight UV edge bulges out slightly. **Blend** smooths UVs like the points and leaves slivers at island corners.

If bake lint still reports collapsed triangles, they are almost always at an island corner where a seam meets bevelled edges. Try these in order, checking bake lint after each:

1. Run **Optimize** on the mesh.
2. In the UV Editor, open up the reported corner of the island so its angle matches the surface, then run **Optimize** again.
3. Move the seam so it runs along a bevelled edge instead of ending at the bevelled corner.
4. On the **Auto Bevel** modifier, use **Edit Edges** to take that corner's edge out of the bevel.
5. **UV > Unwrap Exported Mesh** applies the modifiers and unwraps the result, so triangles don't collapse. This removes the modifiers, but you can undo it.

In scripts, `finalMesh=False` makes a UV command work on the base mesh alone: `uvOptimize(finalMesh=False)`.

Bake lint checks UVs as you work. It finds hard edges off seams, and islands that are collapsed, overlapping, folded or uneven. You can select each one from the Baker. See [UVs](uvs.md).

## Transfer UVs to a similar piece

Select the UV'd piece, then the other, and run **Transfer Attributes** (Shift+RMB) with **Sample Space** set to **Guided**. The second piece gets the same seams and islands, and they go where the first one's are.

The pieces don't need to match. They can be in different places, be rotated or mirrored (left and right parts), be longer or shorter, or have different topology.

- **Keep Island Shape** leaves each island as copied. Turn it off to relax the islands to the new piece's shape.
- **Separate Unmatched Faces** puts faces the source doesn't have, such as a cap where the source is open, into their own island beside the layout. Turn it off to merge them into the island next to them.

Where the shapes differ a lot, the log says how many faces matched poorly. Seams there follow creases and hidden edges more than the source's seams. Where the match is good, seams go where the source has them.

> Maya requires identical topology, world position, or object position.

<!-- todo image -->

## Drop textures onto a material

Drag image files from Explorer or Lila's file browser into the Material Editor.

- **Several files** dropped anywhere in the editor: each file goes to the slot its name ends with, such as `_BaseColor`, `_D`, `_Normal`, `_N`, `_Roughness`, `_Metallic`, `_AO`, `_Emissive`, or `_ORM`, `_ARM`, `_CRM` and `_MRO` for packed maps. Number suffixes like `_1` are ignored. Files whose names match no slot are listed in the log.
- **One file** on a slot: it goes in that slot, whatever its name.

If you paste a path from Windows' **Copy as path**, Lila removes the quotes.

## Texture colour space

Each texture's row in the Material Editor has a colour space next to wrap and filter. **Auto** reads base colour and emissive maps as sRGB and all other maps as linear. Set **sRGB** or **Linear** when a file was saved the other way, such as a mask painted in sRGB or a base colour stored linear. EXR and HDR files are always linear.

A file with an embedded colour profile other than sRGB, such as Adobe RGB or Display P3, is converted to sRGB as it loads. Unreal, glTF, USD and MaterialX exports include the setting. glTF fixes each slot's encoding, so a map stored the other way is re-encoded when you export.

If a colour texture looks washed out or too saturated compared with Photoshop, the file was probably saved in Adobe RGB with its profile stripped. Photoshop marks such a file's colour space as uncalibrated, and apps can't tell what it was. In Photoshop, use **Edit > Convert to Profile > sRGB** and save it with the profile embedded.

## Command palette

Press **Ctrl+\`** to open the command palette. Type part of any menu item or command name and press **Enter** to run the top match, or **Up**/**Down** to pick another. You can also type Python to run it, and commands are available by name without importing. **Shift+Enter** always runs the text as Python.

![Command palette in use](images/essentials/command-palette.png)

<!-- todo image: replace with the palette showing matches -->

## Script editor

![Script editor with the API reference open at polyCube](images/essentials/script-editor.png)

- **Ctrl+Enter** runs the selection, or the tab if nothing is selected. **Ctrl+Shift+Enter** runs the `# %%` cell under the cursor.
- **Ctrl+click** a command or press **F1** on it to open its reference.
- **Ctrl+Alt+L** formats the selection or the tab with ruff. **Ctrl+Alt+O** sorts imports.
- To format automatically on save, paste, typing or focus loss, turn it on in **Preferences > Scripting**. A `ruff.toml`, `.ruff.toml` or `pyproject.toml` beside the script or above it overrides the style set there.

### Where scripts are saved

The arrow on **Save** picks where a script lives:

| Location | Saved in | Use it for |
| --- | --- | --- |
| Scene | The scene file | Scripts that belong to one scene. |
| Project | `<workspace>/.lila/scripts` | Scripts shared by everyone on the project. |
| File | Anywhere on disk | Scripts kept in your own folders or source control. |
| Global | Your user prefs | Your own tools, in every project. |

The arrow on **Open** lists the scene, project and global scripts. Lila asks before a scene runs its own scripts on open. You can change this in **Preferences > Scripting**.

### Batch run

**Batch Run** on the script editor toolbar runs a script over many scene files in background workers.

- Pick files, folders or globs (`D:/art/*.lila`, `props/**`). You can narrow them by extension, or by include and exclude globs. You can also match a name prefix, suffix or substring.
- In the script, `ctx.results["key"] = value` adds a column to the results, which the export button saves as CSV. `ctx.skip("reason")` skips a file.
- Choose to not save, save in place or save as a copy with a suffix and format, in an output folder that can mirror the source folders.
- **Preview** lists the files, where each one saves and whether it can be written, without running the script. Read-only files are checked out through source control. Presets save the settings for reuse, and **Retry Failed** reruns the files that failed.

## Naming conventions

Set naming rules in **Preferences > Naming**, and Lila either warns when a name breaks them or fixes it for you.

![Naming preferences](images/essentials/naming-convention.png)

## Notes and todo lists

**Windows > Editors > Scene > Notes** saves notes and todo lists in the scene file. Edit the name in the dropdown to rename one.

- Paste a list from anywhere into a todo list with **Ctrl+V**: each line becomes an item, bullets are dropped, and `[x]` lines come in ticked.
- **Ctrl+C** copies the selected items back out as lines.
- Double-click an item to edit it, drag to reorder, and **Delete** removes it.

![A note of measurements beside a todo list](images/essentials/notes.png)

## Presenter mode for streams and tutorials

The **Presenter Mode** button on the viewport header shows viewers what you're doing:

- the keys and mouse buttons you press, and Alt navigation
- each action you run, with its menu path and its hotkey
- edits from drags and panels, and commands an agent runs
- the current tool, as an icon above the caption
- a highlight around the cursor

![Presenter mode showing recent actions and held keys](images/essentials/presenter-mode.png)

Typing into text fields is never shown. Use **Presenter Caption...** from the command palette to put a line of text on screen, such as what you're about to do.

The button beside it, **Edit Presenter Layout**, lets you pick which elements show. Drag a block to move it, or scroll over it to scale it. Blocks snap to a grid. Hold Ctrl to place one freely, or Shift to move it on one axis. Turn the button off again and the presenter ignores the mouse.

![Editing the presenter layout](images/essentials/presenter-layout.png)

The presenter draws in its own windows over Lila, so capture the display in OBS instead of the Lila window.

## AI agents

Lila supports AI agents through MCP and skills. Agents use the same commands you do. Ask for a geometry node setup, a material graph, a terrain or a town and the agent builds it with Lila's nodes and tools.

1. Open your project's folder in Lila (**File > Open Folder**), or a folder inside it such as a `Lila` subfolder of an Unreal project.
2. Run **Help > Set Up Agent Integration...**, tick the agents you use and click **Set Up**. It writes each agent's server config, a Lila section in its instructions file and Lila's skills to the project root: the nearest folder with `.git` or a `.uproject`.
3. Start the agent anywhere in the project, from any terminal. Lila must be running.
   - Claude Code, GitHub Copilot, Cursor: approve the `lila` server when asked.
   - Codex: trust the project when asked. Codex reads `.codex/config.toml` only in trusted projects.
   - DeepSeek Harness: start it from the project root with `dsh web --patch .dsh/lila.patch.yml`.

Lila supports Claude Code, Codex, GitHub Copilot, Cursor, Gemini CLI, Junie, OpenCode and DeepSeek Harness. To use DeepSeek models in Claude Code, set up Claude Code and follow DeepSeek's [Claude Code guide](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code/).

**The `lila` tools are missing.** Lila isn't running, its MCP server is off (the MCP button in the status bar), or the agent hasn't loaded the server. In Claude Code, run `/mcp`. In Codex, check that the project is trusted.

**The agent says Lila's helper can't be found.** Agents other than Claude Code and Codex start `lila-mcp` from Lila's install folder. If you moved or reinstalled Lila somewhere else, run **Help > Set Up Agent Integration...** again.

### Agents without a window

An agent can have a Lila of its own that has no window. Set the agent's `lila` server to start `lila-mcp` with `--headless`. Each agent session then starts its own windowless Lila and closes it when the session ends, so several agents can work at once and none of them touches your scene. For Claude Code, the project's `.mcp.json`:

```json
{
  "mcpServers": {
    "lila": {
      "command": "C:/Users/<you>/AppData/Local/Programs/Lila/lila-mcp.exe",
      "args": ["--headless", "--extensions", "none"]
    }
  }
}
```

`--extensions none` starts Lila in about half the time. The agent can load one later with `loadExtension("Masonry")`, or you can name the ones to load: `--extensions Masonry,Terrain`. Its first viewport capture takes about a second while the renderer starts.

For your own scripts, `lilabatch --mcp 0` serves MCP without a window until you press Ctrl+C. It prints `mcp: listening on <url>` with the port it took.
