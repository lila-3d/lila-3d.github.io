# File formats

Which formats Lila reads and writes, and what to pick for each job.

> Need a format that isn't listed? Add it yourself, for import and export, with a [file translator](file-translators.md).

## Get it working

**File > Open**, **Import** and **Export** pick the format from the file extension. Open on anything but a Lila scene starts a new untitled scene with the file imported into it.

| Format | Extensions | Open / Import | Export |
| --- | --- | --- | --- |
| Lila scene | `.lila`, `.lilaa` | Yes | Save |
| FBX | `.fbx` | Yes | Yes |
| glTF 2.0 | `.gltf`, `.glb` | Yes | Yes |
| COLLADA | `.dae` | Yes | Yes |
| USD | `.usd`, `.usda`, `.usdc`, `.usdz` | Yes, as a live stage | Yes |
| OBJ | `.obj` | Yes | Yes |
| STL | `.stl` | Yes | Yes |
| 3MF | `.3mf` | Yes, with vertex colours | Yes, with units and vertex colours |
| PLY | `.ply` | Yes, including point clouds | Yes |
| DXF | `.dxf` | Curves and meshes | Curves and meshes |
| SVG | `.svg` | Curves | Curves |
| Maya | `.ma`, `.mb` | Yes, without Maya installed | No |
| Blender | `.blend` | Yes, without Blender installed | No |
| Alembic | `.abc` | Animated meshes | Animated meshes |
| MaterialX | `.mtlx` | Materials | Materials |
| ZBrush GoZ | `.GoZ` | Yes | Yes |

FBX, glTF and USD all store the hierarchy, animation and cameras. Meshes have all their UV and color sets, material slots and morph targets, and skeletons have their skin weights. glTF and USD include full PBR materials and their textures, unlit materials, and each texture's wrap and filter. Animated points in USD and Alembic files come in as a `meshCache` deformer that plays the samples back at the scene time. DXF brings each layer in as one curve and one mesh, with arcs, circles, ellipses and splines exact and blocks expanded where they are inserted. A morph target with an Arc or Pivot path exports as its full shape plus shapes fitted to the path (`Smile_p2`, `Smile_p3`), and animation exports weight them per frame. In Unreal, the expression rig or the **Lila Morph Paths** anim node drives them from the `Smile` curve (see [Expressions](expressions.md)). Maya blendShapes come in as morphs, whether their targets are stored in the file or still connected as meshes. In-betweens, keyed weights, and painted target and base weights come in with them, and set driven keys become driven channels. Maya's distance and angle dimensions come in as live measurements, and annotations as notes with their arrows, so they still update when you move what they point at. A HumanIK character becomes a Puppeteer character on its skeleton, with IK on its arms and legs and a reverse foot on each leg. Puppeteer is experimental and off by default, so turn it on in **Windows > Extension Manager** before importing.

You can also reference an Alembic file with **File > Create Reference**. A referenced file keeps its hierarchy, pivots and transform animation, while an imported one has its transforms baked into the points. Alembic references in a Maya scene come in with their reference edits.

Blender collections come in as groups and collection instances as instances. Armatures come in as joints, vertex groups as skins and shape keys as morphs, with their keyframed animation. Materials come from the Principled BSDF, inside node groups too, and packed images are written to a `<file>.textures` folder beside the `.blend`. These modifiers come in as live Lila modifiers:

- Mirror
- Subdivision Surface
- Bevel
- Array
- Triangulate
- Solidify
- Decimate
- Weighted Normal

Smooth by Angle comes in as hard edges. Files from Blender 3.6 onward open.

Which to use:

| Job | Use |
| --- | --- |
| Into Unreal | LilaLink (**Send to Unreal**), else FBX |
| Sculpting in ZBrush | **Send to ZBrush** ([ZBrush](zbrush.md)) |
| Studio pipelines, Houdini, Omniverse, Apple | USD |
| Web, Godot, Blender, Sketchfab | glTF (`.glb` for a single file) |
| Engines and tools built on Maya's COLLADA (PhyreEngine and others) | COLLADA |
| 3D printing | 3MF, or STL (see [3D printing](3d-printing.md)) |
| CAD drawings, laser cutting, CNC | DXF |
| Scans and photogrammetry meshes | OBJ, PLY or FBX with the tool's `.prj` and offset file ([Large worlds](large-worlds.md)) |
| LiDAR and laser scans | LAS, LAZ, E57 ([Point clouds](point-clouds.md)) |
| BIM models | IFC ([Large worlds](large-worlds.md)) |
| City and terrain tilesets | 3D Tiles: tileset.json, b3dm, i3dm, pnts, cmpt ([Large worlds](large-worlds.md)) |
| CAD models | STEP, IGES, BREP (CadImport extension) |
| CAD meshes, large worlds, anything that needs exact positions | OBJ, FBX or a Lila scene |
| Niagara flipbooks, cached simulations | Mesh sequences or Alembic (`exportMeshSequence`, `exportAlembic`, `importAlembic`) |

COLLADA stores the hierarchy, animation, and meshes with their UV and color sets. It also stores skeletons with skin weights, material slots and simple materials. Export writes the same layout as Maya's COLLADA exporter, so engines and tools built on Maya's `.dae` files can read it. Every node has translate, jointOrient, rotate and scale, with each channel sampled on every frame.

### Export on every save

Use this for an engine or tool that watches a plain FBX or glTF file and needs no importer script:

1. Choose **File > Export on Save...**. The **Export on Save** section of **Scene Settings** opens.
2. Set **File** to the file to write, for example `Exports/crate.fbx`. A relative path is relative to the scene file, and the extension picks the format. For FBX into Unity, Godot or Unreal 6, set **Axes** to **Unity, Godot, Unreal 6 (Y up)**.
3. Save the scene. From then on, saving in Lila also exports the whole scene to that file.

The setting is saved with the scene. Scripts use `exportOnSave(path="Exports/crate.fbx", options={"profile": "unity", "units": "m"})`, where `options` are the format's export flags.

### Convert from the command line

`lilabatch`, installed beside `lila`, opens a scene and exports all of it in the format the output's extension names:

```
lilabatch --quiet --export crate.lila crate.glb
lilabatch --quiet --export crate.lila crate.fbx --export-args "profile='unity', units='m', textures=True"
```

`--export-args` takes the format's export flags as Python keyword arguments (`exportFbx`, `exportGltf` and the rest in the [Python reference](python/lila.ops.md)). `--quiet` prints only warnings and errors. The exit code is 0 when the file was written. When it wasn't, the exit code is 1 and an `[error]` line says why. `lilabatch --help` lists the options.

### COLLADA animation for a game engine

Engines that take Maya's COLLADA animations (PhyreEngine games among them) want the skeleton and its animation, without meshes:

1. Import the rig from the engine's own `.dae`, or the `.fbx` or Maya file it came from.
2. Animate the joints.
3. Select the root joint and run:

```python
exportCollada("C:/game/attack.dae", kind="animation")
```

A joint that the animation keys or moves gets all its channels, constant ones too, in centimetres, Y up. Unkeyed joints get none, so the game's own face and secondary animation still drives them. Run the file through the engine's converter as you would Maya's.

Lila stores vertex positions in double precision. OBJ, FBX and Lila scenes store all the digits, so a mesh exports bit for bit the same at any distance from the origin. STL, glTF, USD, Alembic and PLY store positions as 32-bit floats (about 7 significant digits). That moves points by up to 0.04 mm at 1 km from the origin and 0.3 mm at 10 km.

Lila saves its own `.lila` scenes and hosts USD as live stages, the way Maya and Houdini do ([FAQ](faq.md#why-does-lila-save-lila-instead-of-usd)).

### USD stages

**File > Open** or **Import** on a USD file makes a live stage, a `usdStage` node that contains the composed stage. Lila doesn't flatten the stage, so its variants, payloads, references and sublayers remain live. Your edits are written as overs to an edit layer, and the source files are never changed.

You choose how much of the stage is loaded while you work. Select some assets, right-click them in the view or the outliner, and pick from **USD Loading**:

- **Load Full** makes real objects that you can edit.
- **Show Proxy** shows the file's proxy geometry, or a simplified copy when the file has none.
- **Unload** shows a bounding box and frees the asset's memory.
- **Load Only This** loads the selection in full and takes the rest of the stage down to proxies and boxes.

An asset has the same object in all four, so you can move, hide or delete it without loading it. Selecting a group changes the assets under it. The outliner marks each one that is a proxy or unloaded, and a collapsed group shows how many it contains. Click the mark to change it.

A small file opens in full. A large one opens as proxies, with boxes for the assets that have none. To choose for yourself, pick the file in **File > Open** or **Import** and set **Load** next to the **Open** button.

Exporting, baking or sending to Unreal loads what it needs in full first. Those assets are still loaded in full afterwards.

- **Edits that are written:**
  - Moving objects, including animation.
  - Hiding objects.
  - Deleting objects (the prim is deactivated).
  - Moving objects to another parent.
  - Editing meshes, joints, skin weights and blend shapes.
  - Assigning and editing materials.
  - Adding new objects under the stage.
  - Switching variants, on the stage or on a selected object.
- **LOD levels:** edits to objects inside an LOD level are written into that level's variant. Variants switched on prims inside a level that isn't selected are written there too, and the Attribute Editor lists those per level.
- **Instances:** an edit inside an instance, or an object added under one, makes that instance non-instanceable in the edit layer, and the stage warns. Undo those edits and it is instanced again.
- **Point instancers:** instances come in as transforms. Moving one moves it on the instancer, and deleting one hides it (`invisibleIds`). Editing or deleting part of a copy changes its prototype, so all instances of that prototype change. An object added under an instance takes that instance out of the instancer. The instance is hidden there and written beside it as an Xform that references its prototype and contains the new object. Once only its prototype is left, it goes back into the instancer.
- **Joints:** poses are written on the skeleton's SkelAnimation, and its rest transforms don't change. A skeleton made in Lila is written as a new Skeleton, with a SkelRoot above it and its skinned meshes bound to it. An object added under a joint is written beside the skeleton, following the joint.
- **Reparenting:** an object moved to another parent is written as a prim at its new place that references the original, which is deactivated. Moving an object out of the stage deactivates its prim.
- **The edit layer** is saved inside the `.lila` by default. Set the stage's **Edit layer** to a `.usda` file to share it, or to one of the stage's own sublayers to edit that file directly.
- **More layers:** **Add Layer...** in the stage's Attribute Editor section adds a layer under your edits and over the source. Pick a new `.usda` to create one, or an existing layer. Other tools can write into it while Lila is open, and **Write Shot...** includes it. Scripts use `usdStageAddLayer` and `usdStageRemoveLayer`.
- **To hand edits to Houdini or Maya**, run `usdStageWriteShot` with a path. It writes a small `.usda` that layers your edits over the source. Payloads you unloaded are recorded in it, and Lila opens the shot with them unloaded.
- **Reload** (`usdStageReload`) reads the source files again and keeps your edits. A scene also reloads its stages on open when their source files have changed.
- **Any prim's other properties** show in the **USD Prim** section of the Attribute Editor when you select its object. Editing one writes an over. Scripts use `usdStagePrim` and `usdStageSetProperty`, or Pixar's own API. `lila.usd.stage("kitchen")` returns the `pxr.Usd.Stage`, whose edit target is the edit layer.
- **Changes made by other tools or scripts** to the stage's layers show up as they happen, on the prims they touch, without a reload.
- **To flatten instead**, run `importUsd`, which converts the stage into plain Lila objects.
- **MaterialX materials** (OpenPBR, Standard Surface, glTF PBR, also from referenced `.mtlx` files) come in as Lila materials, and Lila prefers them over a `UsdPreviewSurface` beside them. Materials you add or edit get an OpenPBR network next to their `UsdPreviewSurface` when the stage already uses MaterialX. You can change that with the stage's **MaterialX** attribute.

### USD components

Custom attributes come in as the object's own attributes. So do API schemas that Lila has no feature of its own for, such as your studio's `HealthAPI`, or `PhysicsRigidBodyAPI`. Each schema has a section below the **Added** line in the **Attributes** tab, named without the `API` suffix and tagged **USD**. The object's `usdApiSchemas` attribute lists the schemas. Export and live stages write both back.

- **Your own schemas:** put their plugin folder (with `plugInfo.json` and `generatedSchema.usda`) under `usdPlugins` in an extension's `extension.json`, or on `PXR_PLUGINPATH_NAME`, and load it at startup. Without it, the attributes still come in but have no heading.
- **Add a component in Lila:** add its attributes under the schema's names, and add the schema's name to `usdApiSchemas`:

```python
addAttr("Crate", longName="usdApiSchemas", dataType="stringArray")
setAttr("Crate.usdApiSchemas", ["HealthAPI"])
addAttr("Crate", longName="health:max", attributeType="double", defaultValue=100, category="HealthAPI")
```

- **Remove one:** click the **x** on its section header in the **Attributes** tab, or run `deleteAttr("Crate", category="HealthAPI")`. Both delete its attributes and take it out of `usdApiSchemas` in one undo step. In a live stage that deletes the schema from the prim and blocks the attributes. For a single attribute, right-click its label and choose **Delete Attribute**, or use **Delete Attributes** in the Channel Box's right-click menu.
- Values are written as they are, and Lila doesn't convert axes or units. Schema attributes left at the schema's default aren't written.
- An **Add Component** button in the Attribute Editor: [Attribute Editor sections](cpp-extensions.md#attribute-editor-sections).

## Troubleshooting

**A schema's attributes import with no heading.** Lila didn't find the schema's plugin. Check that the extension listing it under `usdPlugins` loads at startup, or that `PXR_PLUGINPATH_NAME` was set before Lila started.

**The import report lists "attributes Lila has no attribute type for".** Lila's attribute types are bool, int, float, 3-vector, colour, matrix, string, token and asset. Arrays can be of numbers, 3-vectors or strings. Other types, such as `float2` or `quatf`, are left out of Lila but aren't removed from the file.

**A USD stage edit isn't written.** The stage warns when it saves if an edit can't be written. It can't write objects added where a prim can't contain them (inside an LOD level, under a joint or a point instance's copy). It also can't write the deletion of part of what a prim built, or meshes skinned to a skeleton with no prim in the stage. Renaming an object keeps it linked to its prim.

**Modifiers or deformers on a stage's mesh are baked when it saves.** A layer can only store the result. In Lila the object still has its stack, and when the stage changes it is built again under the same stack. To stop writing the result, run `usdStageExtract` on the object. That turns it into a plain Lila object and deactivates its prim.

**A stage warns that an instance was made non-instanceable.** You edited something inside an instance, which USD only allows once the instance is no longer instanced. The other instances of its prototype are still instanced.

**Houdini or Maya loads payloads that the shot left unloaded.** USD's payload load state belongs to the open stage and isn't saved in layers, so neither program reads the state `usdStageWriteShot` records. Set it where you open the shot. In Houdini, use a Configure Stage LOP's load options or the Scene Graph Tree. In Maya, use the Load Payloads option when creating the stage, or Unload on the prim.

**Export on Save doesn't write the file.** The Script Editor log has an `Export on save: ... was not written` line with the reason, and the save itself still succeeds. Scene Settings shows **No exporter for this extension** when the file's extension isn't one Lila exports.

**A mesh far from the origin moves slightly after export.** STL, glTF, USD, Alembic and PLY round positions to 32-bit floats. Export as OBJ or FBX for exact positions.

**A COLLADA animation plays on the wrong joints or bends them the wrong way in the engine.** Engines match joints by name and expect each joint's own jointOrient. Don't rebuild the rig by hand. Import it from the engine's own `.dae` (or the Maya file it came from) and the names and jointOrients will match, because COLLADA import preserves the file's jointOrients and rotate orders.

**COLLADA import skips visibility channels and physics.** Lila reads translate, rotate, scale and matrix animation. Visibility curves and physics scenes are left out, and the import report lists them.

**A glTF or USD import lists skipped items.** The import report lists what didn't come across and why.

**A value isn't the one you set.** A stronger opinion overrides it. Select the object and click **Opinions...** in its USD Prim section, or **...** beside one property. The layers' opinions are listed strongest first, each with the arc it comes through, and the one the value comes from is in bold. A property whose edit is hidden shows a warning icon, and setting it logs which layer wins. Scripts use `usdStageOpinions`.

**An edit written to a sublayer doesn't show.** With the Edit layer set to one of the stage's sublayers, the source file's own opinions are stronger than that sublayer's, so they win where both set the same property. The stage warns when it saves. For edits that must win, use a separate edit layer (empty, or a separate `.usda`).

**A USD opens with the wrong variant.** Select the object and switch it in the **USD Prim** section of the Attribute Editor, or run `usdStageVariant`.

**A USD opens as boxes.** The file is large and has no proxies. Select the assets you need and use **Load Full**. To open larger files in full, raise **Load USD in full up to** in **Preferences > Viewport > Large Scenes**.

**An asset shown as a proxy or box has no mesh to edit.** Proxies are only for display. Use **Load Full** first.

**A USD export arrives in Unreal 5 rotated.** Leave the export's up axis on Z (the default). Unreal 5 reads Y-up USD files with +X forward.

**A glTF model from elsewhere has inverted-looking normal map lighting.** glTF normal maps are green-up. Lila marks them **OpenGL** on import, so check that the material's normal format didn't get changed.

**An STL or PLY comes in 10x, 100x or 1000x the wrong size.** Neither format stores units. Lila reads STL as millimetres and PLY as metres. Set `unit` on the import to match the file.

**An STL or PLY comes in lying on its side.** Lila reads both as Z up. Set `upAxis` to `y` on the import.

**A PLY point cloud has no surface.** Lila has no point cloud type, so a PLY without faces comes in as a mesh of loose points. Its colors, normals and extra values (`quality`, `intensity`) are kept on the points.

**A DXF comes in the wrong size.** Lila reads the unit from the file's `$INSUNITS` and takes millimetres when the file has none. Set `unit` on `importDxf` to override it.

**Parts of a DXF are missing.** Lila skips text, dimensions, hatches and points. It also skips ACIS solids and regions (`3DSOLID`, `REGION`, `BODY`), because reading them needs Autodesk's own libraries. Export those from the CAD program as a mesh or polyface first. Only model space comes in, and paper space is skipped. The import report lists what was skipped.

**A DXF's splines need to be straight segments.** Import with `polylines` on, and `tolerance` sets how far the segments may stray from the curve. For curves already in the scene, run `convertCurve` with `type` set to `poly`.

**Laser or CNC software won't read Lila's DXF.** Export with `version` set to `r12`, which writes every curve as a polyline.

**An unlit material exports with a warning.** glTF's unlit materials have no emissive, so Lila drops it. A texture set to **black** wrap exports as clamp to glTF and FBX, which have no black border, and mirror exports as repeat to FBX.

**A Maya mesh comes in as an earlier shape, or empty.** Its construction history has steps Lila can't replay yet, such as bevels, splits, edge loops and extrudes. Lila replays combine, separate, extract, duplicate face, delete faces, merge vertices, reverse normals and fill hole. The mesh is flagged in the Outliner and the **Validation** panel says which steps. In Maya, select it and choose **Edit > Delete by Type > Non-Deformer History**, then save and import again. That keeps its skinning and blendShapes.

**A Maya blendShape weight doesn't move in Lila.** Weights driven by expressions, by several set driven keys at once (a `blendWeighted` node), or by custom attributes on a control don't convert, and the import report lists each one. Rebuild those with a pose driver or a driven channel.

**A Maya character with a blendShape after its skinCluster poses differently.** Lila applies morphs before skinning, as Unreal does, and the import warns. In Maya, move the blendShape ahead of the skinCluster in the object's List of Input Operations before importing.

**A Blender object looks unfinished, and the Validation panel flags it.** Its modifier stack has one Lila can't rebuild, usually Geometry Nodes, so the mesh stops before it. With Blender installed, import with `evaluate` set to `unsupported`. Lila then runs Blender in the background and bakes those objects' finished meshes. Objects with an armature or shape keys are never baked, so you can still animate them.

**Evaluate warns that no Blender was found.** Lila looks for the newest version under `C:/Program Files/Blender Foundation`, then on `PATH`. Point `blenderPath` at `blender.exe` for any other install.

**A Blender material is flat grey or missing its textures.** Lila only reads the Principled BSDF (or a Diffuse or Emission shader). It approximates procedural textures, shader math and mix shaders, and the import report names each material. Image paths that pointed outside the `.blend` must still exist where the file says, and the report lists any that don't.

**Grease pencil, hair curves, metaballs or text from Blender are empty groups.** These don't convert, and the import report lists each one.

**A referenced Alembic file is turned the wrong way.** References read an Alembic file as Y up and facing +Z, unless Lila exported it. For other axes, use **File > Import** and set `profile`.

**An Alembic or USD mesh stops animating partway.** A mesh whose point count or faces change over time only imports its first sample, and the import warns. Mesh caches need the same topology in all samples.

## Options

Each format's options are on its import and export commands (`importGltf`, `exportGltf`, `importCollada`, `exportCollada`, `usdStageOpen`, `importUsd`, `exportUsd`, `importFbx`, `exportFbx`, `importStl`, `exportStl`, `importPly`, `exportPly`, `importDxf`, `exportDxf`, `importMaterialX`, `exportMaterialX`, `blendImport`). See the [Python API](python/lila.ops.md) for the full list of flags. These are the main ones:

| Command | Option | What it does |
| --- | --- | --- |
| `exportGltf` | `draco` | Draco-compresses the meshes. Files are much smaller, and positions are slightly lossy. |
| `exportGltf` | `embedImages` | Puts the textures inside the file. On by default for `.glb`. |
| `exportCollada` | `kind` | `skeletal` (default) writes meshes, skins and animation. `animation` writes only the skeleton and its animation. `static` writes only meshes. |
| `exportCollada` | `bakeTransforms` | Writes each node's transform as one matrix instead of Maya's translate, rotate and scale. |
| `exportCollada` / `importCollada` | `takes` / `fps` | Several takes go out as animation clips and come back as takes. Import samples at the file's frame rate unless `fps` is set. |
| `exportUsd` | `splitLayers` | Writes geometry, materials and animation as separate layers under one root file. |
| `exportUsd` | `textures` | `relative`, `absolute` or `copy` texture paths. `.usdz` always packages them. |
| `exportFbx` | `textures` | Writes base color, normal and emissive maps with their wrap. Off by default, since LilaLink sends textures itself. |
| `importAlembic` | `profile` | `ue5`, `ue6` or `generic`, matching the profile the file was exported with. |
| `exportUsd` / `exportFbx` | `takes` | Several takes in one file. USD writes them as a `take` variant set. |
| `exportUsd` | `materialX` | Also writes each material as a MaterialX network: `openPBR` or `standardSurface`. With `previewSurface=False`, only that network. |
| `usdStageOpen` | `editLayer` | Where the stage's edits go: empty (inside the `.lila`), a `.usda` path, or one of its sublayers. |
| `usdStageOpen` | `state` | `full`, `proxy`, `unloaded` or `auto`, which is what **File > Open** uses. |
| `usdStageOpen` / `importUsd` | `variants` | Variant selections, as `{"set": "variant"}` or per prim path. |
| `usdStageOpen` / `importUsd` | `prims` | Imports only these prim paths and what is under them. `usdFilePrims` lists the paths in a file. |
| `usdStageOpen` / `importUsd` | `loadPayloads` | Off opens the file without its payloads. |
| STL and PLY commands | `unit` | `mm`, `cm`, `m` or `in`. STL defaults to `mm`, PLY to `m`. |
| STL and PLY commands | `upAxis` | `z` (default) or `y`. |
| `importStl` | `hardAngle` | Edges bent more than this many degrees are hard. Default 30. |
| `exportStl` | `colors` | Writes the current color set as per-triangle colors (binary STL only). |
| `exportStl` / `exportPly` | `binary` | Off writes ASCII. |
| `importDxf` | `polylines` | Turns every curve into straight segments within `tolerance` (cm). |
| `importDxf` | `merge` | One curve and one mesh for the whole file instead of one per layer. |
| `exportDxf` | `version` | `2000` (default) writes splines and polyface meshes. `r12` writes polylines only. |
| `exportDxf` | `splines` | Off writes curves as polylines within `tolerance`. |
| `blendImport` | `evaluate` | Default `off`. `unsupported` bakes objects whose modifiers Lila can't rebuild. `all` bakes all objects with modifiers. Needs Blender installed. |
| `blendImport` | `collections` | Off puts every object at the top instead of in a group per collection. |
| `blendConvert` | | Converts a `.blend` to a `.lila` in one step. `blendInfo` lists what is in a file without importing it. |

## What reads and writes each format

Lila does not use the Autodesk FBX SDK, so no Autodesk licence terms come with it.

| Format | Import | Export |
| --- | --- | --- |
| FBX | [ufbx](https://github.com/ufbx/ufbx) parses the file, then Lila builds the scene from it | Lila's own binary FBX 7.4 writer |
| OBJ | Lila's own | Lila's own |
| COLLADA | Lila's own | Lila's own |
| STL | Lila's own | Lila's own |
| PLY | Lila's own | Lila's own |
| DXF | Lila's own | Lila's own |
| GoZ | Lila's own | Lila's own |
| glTF | [cgltf](https://github.com/jkuhlmann/cgltf) parses the file, [Draco](https://github.com/google/draco) decodes compressed meshes | Lila's own writer, Draco for compressed meshes |
| USD | [OpenUSD](https://github.com/PixarAnimationStudios/OpenUSD) | OpenUSD |
| Maya | Lila's own (doesn't need Maya) | |
| Blender | Lila's own (doesn't need Blender). Optional evaluation by an installed Blender | |
| Alembic | [Alembic](https://github.com/alembic/alembic) | [Alembic](https://github.com/alembic/alembic) (Ogawa) |
