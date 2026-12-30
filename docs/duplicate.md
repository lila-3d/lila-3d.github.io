# Duplicate and instance

You can make copies that share their mesh, repeat a transform, or are part of an array you can still edit. The commands are in the **Edit** menu.

## Hotkeys

| Key | Does |
| --- | --- |
| **Ctrl+D** | Duplicate. The adjust popup sets count, step move/rotate/scale, pivot and copy/instance/reference |
| **Shift+D** | Duplicate with Transform. Makes one more copy, stepped as far again as the last copy is from its source |
| **Shift** + drag a gizmo handle | Clone while moving, rotating or scaling. Shift+D then repeats the same step. On faces and edges it extrudes them and drags the new ones |
| Hold **Y** + drag a gizmo handle | Fine control: the handle moves a tenth as far. Turn off **Preferences > Tools > Manipulators > Shift-drag clones and extrudes** to swap Shift and Y |

Shift+D measures the step from where the last copy is, so move, rotate or scale it first. It works after you select other things, as long as that copy exists.

## Keys and connections

A duplicate gets its own copy of the keys on the object and its modifiers. To change that, set these in the adjust popup, or in the options of **Edit > Duplicate**:

| Option | Value | Does |
| --- | --- | --- |
| **Connections** | **Copy** | The copy has its own keys. Channels driven by a constraint, expression or driven key keep their current value |
| | **Share** | The same keys, constraints and expressions drive the copy and the original |
| | **None** | Every channel keeps its current value and has no keys |
| **Links** | **Copies** | Objects duplicated together use each other. Duplicate a sweep with its path curve, and the new sweep follows the new curve |
| | **Originals** | The new objects keep using what the originals use |

If the copy is moved as you make it, its copied keys move with it.

## Instance or reference

| | Shares | Own |
| --- | --- | --- |
| **Instance** | The mesh and its modifier stack | Transform |
| **Reference Copy** | The base mesh | Its modifier stack (starts as a copy of the source's) |

- Editing components on one member edits them on all members. Adding a modifier to an instance adds it to the shared stack.
- **Make Unique** gives a member its own data again.
- **Convert to Instances** replaces meshes identical to the last selected one with instances of it. Use it on imported kits.
- If you delete the source, its data moves to the next member.
- Freeze Transformations makes the mesh unique first.

FBX export writes one shared mesh per instance source, and FBX and Maya imports bring shared meshes in as instances (Import FBX's `instances` option turns this off).

## Arrays

**Edit > Array** (also in the Modeling Toolkit) makes a live row of five copies at once. Undo removes it.

- Pick **Row**, **Ring** or **Grid** and the copies in the popup. For a ring, **Center** picks where it turns. **Original** puts the center where the objects were and moves them out by **Radius**. **Beside** leaves them in place with the center **Radius** away.
- While the array is selected, drag its handles for spacing, count, angle and rise. Its settings are also in the Attribute Editor.
- The popup doesn't close when you move the array. To move a ring's center afterwards, move the array's pivot.

- The objects become the array's children. You can still edit them, and the copies update to match.
- Copies aren't objects. Clicking one selects the array, and clicking the original selects the original.
- **Bake Array** turns the copies into real instances under a group.
- For repeats inside one mesh (gear teeth, bolts round a flange) use the **array** modifier's radial or grid mode. Model one wedge and turn on Weld to close the ring.

## Send to Unreal

`unrealPlaceInstances` sends one static mesh asset per instance source and places it in the open level. It places an actor per member, or a HISM component once a group has more than 50 members (pref `/instanceThreshold`, or `mode=`). Array copies count as members. Sending again moves, adds and removes actors to match, even after renaming or reopening the scene. Save the scene after the first send so it remembers which actors are whose.

```python
unrealPlaceInstances("Ruins", collision="complexAsSimple", wait=True)
unrealListPlacements("Ruins")                  # what Unreal now holds, errors as data
unrealAssetInfo("/Game/Lila/Instances/SM_Wall") # triangles, Nanite, collision
unrealSaveAssets(level=True)
```

- Assets are `SM_<source name>`. Two sources with the same name get part of their link id appended. The name is saved on the source and never changes.
- Assets collide as their render mesh by default (`collision=`: `none`, `box`, `convex`, `complexAsSimple`, `ucx`). With `ucx`, the source's `UCX_` child meshes go into the asset and are never placed. Nanite is off unless `nanite=True`.
- Geometry nodes instances (scatters, Stagehand arrangements, Fracture pieces) are sent as instances and aren't merged into one mesh. You get one asset per mesh they reference, and a HISM above the threshold. Each instance is identified by its `id` instance attribute, or by its index if it has none.
- Custom primitive data slot 0 is a stable random per placement. `unrealCustomData("Boulder", data=["random", "wear", "tint"])` maps member attributes, or for geometry nodes their instance attributes, to slots in order. A vector takes three slots. Materials read them with a **PerInstanceCustomData** node (HISM) or a parameter with **Use Custom Primitive Data** on (actors).
- In a HISM, each instance's attribute values are in the holder's `LilaInstanceData` component (`GetValue(instance, "Component.attr")`). The holder itself only gets the components that all members share.
- Validators run first. If an issue on what you're sending has `unreal` (or the command) in its `blocks` list, the send stops. Other issues come back in the result's `issues`. `validate=False` skips running them.
- `unrealCall("runPython", params={"code": "...", "mode": "evaluate"})` reaches any LilaLink method.

## Troubleshooting

**Shift+D is greyed out.** It needs a copy made by Duplicate or a clone drag in this session, and that copy must still exist.

**Editing one mesh changed others.** It's an instance or reference. **Select Instances** shows the members, and **Make Unique** splits it off.

**A placed mesh has no collision in Unreal.** It was sent with `collision="none"`, or `ucx` with no `UCX_` child. Check with `unrealAssetInfo(path)["collision"]` and send again.

**Placements time out on a large send.** The wait grows with the count, up to 30 minutes. If a send takes longer than that, it's stuck in the editor. Check its log for LogLilaLink.

**Unreal actors were respawned instead of moved.** The scene wasn't saved after the first send, so the objects got new ids the next time. Delete the old actors in Unreal, under the Lila folder in the Outliner.

**An array modifier's centre object moved but the copies didn't follow the mesh.** The mesh's position is stored when the centre is set. Move the mesh, then set the centre again.
