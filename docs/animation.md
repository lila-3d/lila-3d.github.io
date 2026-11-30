# Animation

How to play back heavy scenes, and how to pose a heavy character faster by using stand-ins.

## Cached playback

Turn on the database button at the right of the time slider. Each frame plays slowly once, then plays back at full speed from memory. Cached frames show as a bar along the bottom of the time slider.

- Right-click the button for **Fill Cache** (evaluates the whole playback range now, with a progress bar) and **Clear Cache**.
- Any change to the scene drops the cache. Selecting doesn't.
- Python: `cachedPlayback(fill=True)`.

### Troubleshooting

- If the bar stops partway, the cache reached its memory limit, which is half the machine's memory by default. Set `"cachedPlaybackMemoryMB"` in `prefs/general.json` to change it.
- If frames recompute each time, something edits the scene on every frame (a script on time change, for example), which drops the cache.

## Anim proxy

An anim proxy is a set of light pieces, each following one joint, shown in place of a character's real meshes while you animate.

1. Select the skinned mesh and run **Rig > Anim Proxy > Anim Proxy Tool**. Planes appear where its joints meet, and the pieces preview in colours.
2. Move, turn or delete planes as in [Split Mesh](essentials.md#split-mesh), or add your own by dragging across the mesh. Planes mirror across the mesh's symmetry plane.
3. Press Enter. Each piece is remeshed, bound to the joint that dominates it, and grouped under `<mesh>_animProxy`. The real mesh hides.
4. Tune the result in the popup that opens: remesh, face count, **Piece Faces** (`0:150 3:80` sets those pieces' counts) and **Exact Pieces** (`1 4` uses the real surface for those pieces). Each change regenerates the pieces.

Undo after creating gives you the tool back with your planes. Opening the tool on the mesh, its set or a piece loads the set's planes, and Enter regenerates it.

**Rig > Anim Proxy > Create Anim Proxy** does the same in one step with the suggested planes. **Toggle Proxy/Real** swaps between the pieces and the real meshes. In Puppeteer the Spinner has the same toggle on its settings tab.

Clicking a piece selects its joint. Pieces never export (FBX, glTF, USD, Send to Unreal) and do not bake.

### Your own proxies

Model any mesh, select a proxy set and the mesh, and run **Add Selected to Proxy Set**. It moves under the set, follows its nearest bone (`addToProxySet(joint=...)` picks another) and behaves like a generated piece. **Create Empty Proxy Set** starts a set with no pieces, for a character you proxy entirely by hand.

### The real head for facial animation

Give the head a true piece: `animProxyFromMesh("Body", trueJoints=["head"])`, or set its piece's remesh to `none`. A true piece is the real surface, split but skinned, so face joints deform it. Select the head joint and run **Toggle Real Piece** (right-click the Spinner's proxy button) to show the real head while the body is still a proxy. Run it again to follow the set.

### Proxies per LOD

Make one set per level and give each a `lodLevel`. The viewport shows the set for the level it draws the character at, and the LOD menu in the panel toolbar forces one. A set at `-1` stands in at any level.

### Troubleshooting

**Two pieces share a colour in the preview.** The plane's disc does not reach round the whole cross-section. Scroll over the plane to widen it.

**A piece follows the wrong joint.** It went to the joint that dominates most of its faces. Fix it with `addToProxySet("<set>", "<piece>", joint="<joint>")`, or move the plane.

**A true piece looks bent before you pose.** It was made while the skeleton was off its bind pose, or while deformers after the skin had changed the mesh's points. Make it from the bind pose.

### Options

| Option | Default | What it does |
| --- | --- | --- |
| `remesh` | `voxelRemesh` | `none`, `quadRemesh`, `voxelRemesh` or `decimate` for all pieces. |
| `resolution` | `32` | Voxel remesh: voxels along a piece's longest side. |
| `targetFaces` | `300` | Quad remesh: faces per piece. |
| `ratio` | `0.25` | Decimate: share of triangles kept. |
| `pieceSettings` | none | Per piece index, for example `{"0": {"remesh": "none"}}`. |
| `trueJoints` | none | Joints whose pieces also get a true piece. |
| `lodLevel` | `-1` | The LOD level the set stands in at. |

Puppeteer's preferences page has **Use anim proxy** (on), **Show proxy when Puppeteer turns on** and **Show real mesh when Puppeteer turns off**.

## Spinner and views

In Puppeteer's modes:

- Hold **`** and the Spinner follows the cursor. When you let go, that becomes its position for that camera. Dragging its rim moves it too.
- The strip under the view cube switches between **Persp**, **Front**, **Side** and **Top**. Its camera button lists the scene's cameras. Click the current view again for its opposite side (Front to Back). **Ctrl+F1** to **Ctrl+F4** do the same from the keyboard, in any mode.
- To show the strip outside Puppeteer, or hide it, toggle **View Switcher** in the viewport's HUD menu.
