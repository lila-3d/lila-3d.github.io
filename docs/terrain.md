# Terrain

Build heightfield terrain from noise, a real place or a painting. Erode it, add roads and water, cut caves and paint it with material layers. You can send it to Unreal, Unity or Godot.

## Get it working

1. **Level > Terrain > Terrain** makes a 1 km noise terrain. You set its size, resolution or shape on the terrain's modifier in the Attribute Editor.
2. **Level > Terrain > Erode Terrain** weathers it. Set how much with the modifier's `age` (0 to 1), and pick natural, alpine, desert or hills with `erosionPreset`.
3. Add water and a road:

```python
terrainAddRiver('Terrain', auto=True)
terrainSeaLevel('Terrain', level=0)
terrainAddRoad('Terrain', id='pass', path=[[-40000, 0], [40000, 5000]])
```

4. **Level > Terrain > Terrain Layers** paints layers such as grass, rock, dirt or snow from the terrain's shape. **Level > Terrain > Preview Terrain Layers** shows them in the view.
5. **Level > Terrain > Send Terrain to Unreal** builds the Landscape with its paint layers and a generated material. The road becomes landscape splines. Rivers and lakes become spline and locator actors, and caves become meshes over holes.

Each step is undoable and returns stats, such as grades, lake levels or layer coverage.

### Other starting points

- **A real place:** **Level > Terrain > Real Place**, or `terrainImportDem(place='Matterhorn', size=[1200000, 1200000])`. Elevation comes from Copernicus GLO-30. The attribution is saved to the workspace's `terrain/ATTRIBUTION.txt`, and it ships with your game.
- **A painting:** **Level > Terrain > Import Terrain** takes a PNG, PSD, TIFF or EXR. By default it uses the painting's big shapes and adds the detail with erosion. For a colour sketch, paint over grey and import with `mode='sketch'`. Paint ridges red and valleys green, with blue for rivers and yellow for flat ground. **Live Link Terrain** re-runs it each time you save the painting.
- **Roads, rivers, coastline, buildings and places from OpenStreetMap:** **Level > Terrain > OSM Features** drapes them as curves and writes land cover masks. Buildings come in as closed footprints with their heights and roofs. Places (shops, schools, cemeteries, ports, beaches) come in as areas and points. All names are replaced with fictional ones, stable by OSM id, and there's no setting for using the real ones. To lay out a whole town from the same file, use [Town from OSM](settlement.md#real-towns-from-openstreetmap).
- **Land cover from satellite:** `terrainImportLandCover(terrain='Terrain')` fetches ESA WorldCover (10 m) into the same land cover masks, plus a `worldcover` mask that `terrainBiomes(landcover={'mask': 'worldcover'})` follows. Its credit goes into `terrain/ATTRIBUTION.txt`.
- **A preset:** `terrainSpec(preset='alpineValley')` builds a complete terrain, including the layers and any water or roads. The presets are alpineValley, mesaDesert, coastalCliffs, rollingFarmland and volcanicIsland. Use `overrides={'seed': 3}` to change any part. `terrainSpec('Terrain')` reads a terrain back as a spec that rebuilds it.
- **Variants side by side:** `terrainWedge(preset='alpineValley', vary={'seed': [1, 2, 3, 4]})` builds each variant and writes a labelled contact sheet.

### Find places by description

`terrainQuery('Terrain', named='valleyFloor', store='valley')` finds the valley floor and stores it as a region. Other names include `highestPeak`, `passes`, `ridges`, `flatAreas`, `cliffs` and `northSlopes`. Commands that take a point, path or outline accept `'region:valley'` in its place, so `terrainAddLake('Terrain', polygon='region:valley')` fills it.

### Sculpt

Select the terrain and pick **Level > Terrain > Sculpt Terrain**. Brushes and their settings are in the palette. Ctrl inverts, Shift smooths. Uplift strokes go before erosion, so valleys follow what you paint. For overhangs, the palette's Sculpt Region button copies a patch into mesh sculpt mode, where you can use all the sculpt brushes. Exiting sculpt bakes it back.

### Caves and arches

```python
terrainCave('Terrain', curve='CaveLine', radius=300)
terrainTunnel('Terrain', fromRoad='pass')
```

Lila makes caves, tunnels, overhangs and arches from mesh pieces over holes in the terrain, with seams that match the ground. Use `fromRoad` to bore a road's tunnel spans.

### Cliffs

**Level > Cliffs** turns steep slopes into layered rock cliff meshes, and paint layers stop stretching on them. See [Cliffs](terrain-cliffs.md). For rubble and blends where walls meet the ground, see [Seamwork](seamwork.md).

### Coast and water

[Coast and water](terrain-coast.md) covers real seabed depths and adding beaches, reefs or mangroves. It also covers reservoirs, boat channels and routes for boats and aircraft.

### Other engines and files

`terrainExport` writes one of these targets:

- `target='unity'`: RAW tiles and splatmaps with an importer script.
- `target='godot'`: Terrain3D regions and an importer script.
- `target='mesh'`: LOD tiles with collision as FBX, glTF or USD.
- `target='files'`: EXR, 16-bit PNG and R16 tiles.

**Level > Terrain > Terrain Tiles** makes the LOD tiles in the scene.

- **Unity:** Put `LilaTerrainImporter.cs` in an Editor folder, then choose **Tools > Lila > Import Terrain...** and pick the export's json. Assign textures to the created Terrain Layers.
- **Godot:** You need Terrain3D 1.0 or later in the project. Copy the export folder into the project and open the scene. Open `<name>_terrain3d.gd` and choose **File > Run**, then save the scene.
- **Unreal Mesh Terrain:** Copy `ue/LilaLinkMeshTerrain` next to LilaLink, enable it, and send with `kind='meshTerrain'`. Masks arrive as Mesh Partition channels, up to 24, with material layers named after the layer (`Grass`). Material layers get a generated material built on `MF_LilaMeshTerrainChannel`, which reads a channel by the index the send returns in `channelIndices`. You can use it in your own material the same way, with the index in a Constant. To send roads as spline modifiers, run `terrainSendRoadsToUnreal('Terrain', kind='meshTerrain', paintLayer='Gravel')`, where `paintLayer` is the channel they write.

## Troubleshooting

**Unreal shows the landscape but no holes over caves.** Your own landscape material needs a Landscape Visibility Mask on Opacity Mask, with the blend mode set to Masked. Without one Unreal drops the holes entirely, collision included. The generated material has one.

**Line traces in the editor still hit the holes.** The editor keeps a hole-less copy of the landscape collision on the Visibility channel, for sculpting. Traces on other channels, and in Play, pass through.

**Unreal shows no paint layers.** Update LilaLink with **File > Install LilaLink in Project...**. With your own `material=`, its Landscape Layer Sample names must match the layer names in the send's result.

**Roads in a World Partition level are gone after reopening it.** A road send loads the landscape regions the road reaches and redraws them, unsaved. **Save All** in Unreal after the send.

**A road warns about a tighter curve or a missed key.** The road couldn't meet a limit there, and the warning says which. Loosen `maxGrade` or the design speed, or move the path.

**A road laid before erosion still moved.** Only roads with `stage='base'` aren't moved by erosion. Lay main roads first, because later roads in the same layer join earlier ones but earlier ones don't join later ones.

**Road meshes don't follow an edit.** **Level > Terrain > Build Road Meshes** makes a snapshot. Build again after changing the terrain or the road.

**Road props are boxes.** **Build Road Meshes** places Set Dressing library props (Road/StreetLight, Road/Delineator and the rest). It falls back to boxes when the Set Dressing extension isn't loaded or an asset is missing, and the log says which.

**Mesh Terrain is missing a layer or the cave holes.** Mesh Terrain has no holes, and takes 24 channels at most. The send's `warnings` and `leftOut` name the masks that weren't sent.

**Mesh Terrain shows no layer colours with your own material.** Give `MF_LilaMeshTerrainChannel` its index in a Constant. Mesh Partition resolves the channel when the shader compiles, so a parameter doesn't work there.

**Parts of the terrain draw white.** It has more than 16 material layers, and the viewport draws only the first 16. The log says so too. Merge layers, or drop ones that cover little (each layer's `coverage` is in the `terrainMaterialRules` result).

**Layers or ground cover look stale.** The preview and the ground cover are snapshots. Run **Preview Terrain Layers** again after changes.

**A lake level comes back lower than you set.** Water above the basin's rim spills. The lake dams the rim, or drops to the spill level with `dam=False`. The result's `warnings` says which.

**A real place has its summit cut short.** 30 m elevation data is too coarse for a needle peak. Bare earth (`bareEarth=True`), which removes trees and roofs, also shaves narrow tops slightly.

**A pad is lumpy or missing.** The terrain's cells are bigger than the footprint's detail. Raise the terrain's `resolution`, or give the pad a wider `falloff`.

**`terrainCheck` reports `blocksFlow` on a pad.** The pad stands in a stream. The issue's `crossing` is the stream's way across it. Lay a culvert along it with `terrainAddFeature('Terrain', kind='culvert', path=crossing)`. Site kits lay their own.

**Stamps vanished after a bake.** **Bake Terrain** collapses the terrain into the file, including its stamps. Stamp after baking.

**GPU erosion is unavailable.** `device='gpu'` needs Lila's renderer, so it fails in batch runs. `auto` falls back to the CPU and logs it.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `terrainErode(preset=, age=)` | `natural`, `0.5` | Erosion recipe and how old the land looks. `terrainLandform(process=)` adds one step at a time: debris, thermal, rills, deposition, snow, terrace, strata, cliff and more. |
| `terrainAddRoad(kind=, profile=)` | `road`, `rural` | Kinds road, path, track, rail, runway. Profiles set lanes, shoulders, kerbs and ditches. `maxGrade=` and `designSpeed=` set limits, and `keys=[[x, y, z]]` pin heights. |
| `terrainAddRoundabout(at=, radius=)` | `2500` | A level ring with a raised island at `at`. Roads in the layer that reach it are cut back and join it, each with a splitter island. |
| `terrainRoadBuild(props=)` | `library` | `boxes` for plain stand-ins, or `{'pole': 'MyLib/Lamp'}` to use your own library assets. |
| `terrainRoute(road=)` | none | Routes between two points and lays the road along it in one call. |
| `terrainAddRiver(threshold=)` | `1e6` | Drainage area in m2 that makes a river with `auto=True`. `path=` or `object=` follows a drawn curve. |
| `terrainAddLake(at=)` | none | Fills that basin to its spill level. `polygon=` digs one instead. |
| `terrainSplit(minRoof=)` | `200` | Rock over a cave that's thinner than this opens a hole. Where it's thicker, the landscape is left on top. |
| `terrainBiomes()` | six biomes | Snow, alpine, forest, meadow, scrub and wetland from height, slope, rain and sun. |
| `terrainGroundCover(items=)` | placeholders | Maps rock, tree, grass and debris to your meshes. `sendToUnreal=True` places them as instanced meshes. |
| `terrainSendToUnreal(rvt=)` | `False` | Adds a runtime virtual texture so meshes blend into the ground. |
| `terrainSendToUnreal(material=)` | generated | Your own landscape material. Build it from `MF_LilaTerrainLayer`, one call per layer. |
| `terrainStampPad(mode=)` | `flatten` | Building pads: `carve`, `raise`, `terraced`, `plinth`, `stilts`. Pads follow a mesh or closed curve live with `object=`. `skirtGrade=8` widens the skirt (up to four times) so it falls no steeper than 8%. |
| `terrainImportDem(source=)` | `copernicus` | `terrarium` (AWS Terrain Tiles) or `opentopography` with your own `apiKey=`. |

**Display > Terrain** shows mask overlays, contour lines and flow arrows on terrains. Terrains draw from their heights by default. Turn off **Display > Terrain > Heightfield Draw** to draw them as meshes. They then use the heightfield draw only while an overlay is on.

> **Note:** On a Z-up scene the terrain lies on XY and points are `[x, y]`. Terrain commands also work on rotated terrains, and the Landscape takes the rotation.
