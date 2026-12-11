# Large worlds and georeferencing

You can work at real map coordinates without jitter, such as a drone scan at UTM easting 500 000 or a city block 3000 km from the origin. When you send the scene to Unreal, it's placed at the right spot on the globe.

## Get it working

1. Import a georeferenced file with **File > Import...**. This can be a photogrammetry OBJ, PLY or FBX with its `.prj` or offset file beside it. You can also import a LAS, LAZ or E57 scan ([Point clouds](point-clouds.md)) or an IFC model. The first one sets the scene's georeference, and the log says which CRS and origin.
2. Or set it yourself in **Windows > Scene Settings**. Type an EPSG code (or part of a name, such as `UTM zone 33N`) in **CRS**, then the origin's **Easting** and **Northing**, or its **Latitude** and **Longitude**.
3. Fly around with the [Drone Camera](#fly-with-the-drone-camera). Geometry far from the origin doesn't shake.

```python
setGeoreference(crs="EPSG:32633", llh=(42.0, 15.0, 30.0))
georeferenceConvert(points=[[0, 0, 0]], to="geographic")  # the scene origin's latitude, longitude, height
```

The scene's geometry is stored near the origin. The georeference only says where that origin is on the Earth, so your objects don't move when you set or change it. In a Y-up scene +X is north and +Z east. In a Z-up scene +X is east and +Y north. Both become X east, Y south in Unreal, which is what Unreal's georeferencing and Cesium expect.

## Fly with the Drone Camera

You can fly through large scenes with Unreal's viewport controls. Turn it on with the drone button on the viewport bar or **Display > Drone Camera**. It has no hotkey until you bind one in **Edit > Hotkey Editor**. Tap the key to toggle, or hold it to fly until you let go. You can't edit the scene while it's on, except with Blockwork, where you hold the right button to fly and still build with the left button and keys. Pick **Drone** for **Camera** in the Blockwork toolkit to fly whenever Blockwork is on. Its keys show in the corner of the view while it's on.

| Press | To |
| --- | --- |
| **W A S D**, arrows or number pad | Move |
| **E** / **Q**, or **Space** / **Ctrl** with the right button held | Rise / fall |
| **Z** / **C** (hold) | Zoom in / out |
| **R** | Faster (right drag + wheel also changes speed) |
| **F** | Frame the selection (slower while right dragging) |
| Right drag | Look around |
| Left drag | Move along the ground and turn |
| Middle drag, or left + right | Pan |
| Wheel | Move forward or back |
| **Esc**, or **×** on the banner | Leave |

Alt with the mouse still tumbles, tracks and dollies. The whole flight is one camera undo step, so **[** goes back to where you started. Orthographic and look-through views switch to perspective when you start flying.

## Send it to Unreal

Placing objects in Unreal's level (**Send to Unreal** with level placement, `unrealPlaceInstances`) sets the level's georeference first, so the objects are at their real latitude and longitude. Enable GeoReferencing, Cesium for Unreal, or both, in the Unreal project. The Unreal log says which were set. `unrealSetGeoreference()` sets the georeference on its own.

- **GeoReferencing alone** lays the level on the CRS's grid (a flat planet), the same layout as Lila's scene.
- **With Cesium** the level is on the globe's tangent plane at the origin. Lila moves placements, lights and point clouds onto it so they line up with Cesium's tiles, and sets GeoReferencing to a round planet to match.

FBX, glTF and USD exports include the georeference too:

- FBX stores it as `LilaGeoreference*` scene info properties.
- glTF stores it in `asset.extras.lilaGeoreference`.
- USD stores it as a `CesiumGeoreferencePrim` with the WGS 84 origin, plus `lilaGeoreference` in the layer's custom data.

When you import one into another georeferenced scene, it's placed where it was. A USD with only a Cesium georeference prim sets the scene on the UTM zone around it. Pass `georeference=False` to leave the file's coordinates as they are.

## Georeferenced imports

| File | What Lila reads |
| --- | --- |
| DJI Terra, ContextCapture | `metadata.xml` in the folder (or the one above): `SRS` and `SRSOrigin`. An `ENU:lat,lon` frame goes into the UTM zone around it. |
| Pix4D | `<name>_offset.xyz` (or `offset.xyz`) and the `.prj`. |
| RealityScan | `<name>.rcinfo` from a shifted project output, and the `.prj`. |
| Metashape, RealityScan project output | A `.prj` and absolute coordinates. The mesh is rebased on its rounded centre, which becomes its origin. |
| IFC | `IfcMapConversion` and its `IfcProjectedCRS`. Without one (IFC2x3), the site's latitude, longitude and elevation in the UTM zone around it, turned to the model's true north. |
| LAS, LAZ, E57 | The CRS in the file, else a `.prj` beside it. |

When the scene already has a georeference, the file is moved (and turned, across CRSs) into it instead. Turn this off with `georeference=False` on `importObj`, `importPly`, `importFbx`, `importIfc` or `importPointCloud`.

## Cursor and selection coordinates

Turn on **Georeference** in the viewport's HUD menu for the cursor's and the selected object's easting, northing and height, and their latitude and longitude. **Ground** instead of **Cursor** means the cursor is over empty space and the reading is on the ground plane.

## IFC

`importIfc("site.ifc")` brings each building element in as a mesh with one material per IFC colour (`IFC_RRGGBB`, translucent for glazing) and the colours in the `ifcColor` set. The project, site, building, storeys and spaces come in as groups. Each property set value becomes an attribute named `<set>_<property>` (such as `Pset_WallCommon_FireRating`), along with `ifcType` and `ifcGlobalId`.

## 3D Tiles

`import3dTiles("D:/city/tileset.json", maxError=2)` brings in a 3D Tiles tileset (1.0 or 1.1) from a local folder. Meshes come from b3dm and glTF tiles, instances from i3dm and point clouds from pnts. Along each branch it takes the first tile whose geometric error is within `maxError` metres, or the finest with `maxError=0`. `centre=[lat, lon]` with `radius` (metres) limits it to tiles near that point, and `maxTiles` caps the count. The log says when it stopped early. A scene without a georeference takes the UTM zone around the tileset.

To try it, open **Delft 3DBAG** under **Examples** on the Welcome screen. It's a 15 MB download of Delft's historic centre from the Dutch 3DBAG, with 12,207 buildings over 5.8 km² (© 3DBAG by tudelft3d and 3DGI, CC BY 4.0).

Lila doesn't read streamed services (Cesium ion, Google Photorealistic 3D Tiles). Download the tileset first where its terms allow.

## CAD

The CadImport extension reads STEP, IGES and BREP through OpenCascade. Use **File > Import...** or `importCad("gearbox.step")`. The assembly tree comes in as groups with the file's names and one material per colour. Millimetres are converted to cm, and normals are sharp across the model's face edges. Import the same file again to update its parts where they are. Parts the file no longer has are listed in the log and left alone.

| Option | Default | What it does |
| --- | --- | --- |
| **Chordal Tolerance** | 0.05 cm | How far triangles may stray from the surface. |
| **Angular Tolerance** | 20° | Most angle between neighbouring normals within a face. |
| **Relative Chordal** | off | Chordal tolerance as a fraction of each edge's length. |
| **Update Earlier Import** | on | Re-import into the parts made last time. |

## Troubleshooting

**"PROJ doesn't know the CRS".** The code or WKT is misspelled, or the CRS isn't in PROJ's EPSG database. Search for it in **Scene Settings**.

**Geometry shakes or snaps far from the origin.** **Preferences > Viewport > Large Scenes > Camera-relative beyond 1 km** is off. Turn it back on.

**One huge mesh jitters as the camera moves, and the Outliner warns about it.** Its points reach too far from its own origin for the viewport's precision, as with a mesh tens of kilometres across or a sphere scaled to planet size. Select it and choose **Mesh > Split into Tiles** (`tileMesh()`). Each tile gets its own origin, and the tiles go in a new group with the mesh's transform baked in. A planet-sized mesh makes too many tiles, but you don't need one because the sky atmosphere already draws the planet's ground.

**"not a projected CRS".** A latitude/longitude CRS such as EPSG:4326 can't lay out a scene in centimetres. Use the UTM zone or national grid for the site.

**A scan imports at the origin, not on the map.** No CRS was found, and the log says "No CRS" or "not georeferenced". Put the tool's `.prj` beside the file and import again.

**The model lands a few metres off in Unreal.** The Unreal level still has an older origin. Run `unrealSetGeoreference()` and check that only one GeoReferencingSystem or CesiumGeoreference actor is in the level.

**The georeference changes when I import.** Only the first georeferenced import sets it. To start over, choose **Clear Georeference** in the **Scene Settings** overflow menu, or run `setGeoreference(clear=True)`.
