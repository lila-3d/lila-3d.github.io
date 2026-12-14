# Buildings

Turn a settlement's lots, OSM footprints or your own curves into live procedural buildings. They come with facades, shopfronts with signs, balconies, arcades, floors, roofs and roof clutter. Each part is a [slot](slots.md) you can swap.

![A colonial centre, a courtyard block, domed mansions and a tower, generated from an OpenStreetMap town](images/buildings/town.jpg)

## Get it working

1. Select a settlement and pick **Level > Buildings > Create Buildings**. For a real town in one step, use **Level > Settlement > Town from OSM** with **Building Route** set to `buildings` (see [Settlement](settlement.md#real-towns-from-openstreetmap)).
2. Select a building mesh. The Attribute Editor's **Buildings** section edits the building you clicked: **Style**, **Floors**, **Bay Width**, **Seed** and **Colours**.
3. Open **Level > Buildings > Paint Bays** and pick a brush in the palette. The brushes are **Window**, **Door**, **Shopfront**, **Wall**, **Arcade**, **Garage** and parts such as **Balcony** or **Awning**. Click or drag across a wall's bays to paint.

```python
buildingCreate(settlement='Town')                                    # or settlementBuildings('Town', via='buildings')
buildingCreate(curve='Footprints', floors=3, style='residential')    # closed curves, one building each
buildingEdit('building:1a2b', floors=4, toggles={'t0/f0/l1/b1': {'balcony': True}})
buildingCheck()['ok']
```

Edits, slot overrides and pins are stored by building id, so you don't lose them when you run **Create Buildings** or the settlement's buildings route again. Editing the settlement rebuilds the buildings it changed, as a separate undo step. Undo once to see the old buildings.

## Troubleshooting

**Check Buildings reports issues.** Each issue gives the building id and position. It can be one of these:

- Modules meet where they shouldn't.
- A door doesn't reach the ground.
- A building overlaps a neighbour.
- A slot floats off its building.
- A sign has a real name on it.

**A building has a different style from the one it names.** The style isn't in the library, so the nearest shipped one stands in (`colonialCentro` gets Colonial, anything unmatched gets Residential). `buildingInfo(id)['warnings']` names both. Open the workspace that holds the style, or add its file and run **Reload Building Styles**.

**Doors have steps instead of a stepped ground floor.** No ground was sampled. Give the settlement a ground, or `buildingCreate(..., ground='Terrain')`.

**A pinned building didn't change.** Pins win over regeneration. `slotPin('owner:building:<id>', remove=True)` unpins it.

**An edit takes long in a big city.** Buildings share a live mesh per 64 m cell. A smaller **Cell Size** makes edits cheaper, and **Make Standalone** gives one building its own mesh.

**An FBX or glTF export of a building cell has only the shell.** Modules stay instances. Turn on **Realize** on the cell mesh's Buildings modifier (`setAttr('LilaBuildingsModifier.realize', True)`) to flatten them into the mesh before exporting.

**Buildings don't match their settlement.** **Level > Buildings > Refresh Buildings** rebuilds the ones whose settlement changed.

**A `<scene>_cache` folder appeared beside the scene.** Saving a scene with buildings writes `buildings.bin` there (about 11 KB a building), so reopening reads unchanged buildings back instead of generating them. You can delete it safely, and the buildings regenerate on the next open. Another version of Lila or Buildings ignores the file and regenerates, and the log says so. Ship it with the scene to spare the next person the wait. `buildingCache()` reports the file and `buildingCache(write=True)` writes it now.

**Memory stays high after closing a big town.** Lila leaves generated buildings in memory so a rebuild can reuse them. `buildingCache(clearMemory=True)` clears them.

## Tune it

| Option | What it does |
| --- | --- |
| Styles | Colonial, seafront, resort tower, modern commercial, residential, mansion, civic, police station, church, mausoleum, warehouse, packing plant, port shed, hangar, adobe, rural shack, terminal, lighthouse. `buildingStyle(polygon=..., style='colonial')` restyles a district. |
| Your own style | **Save Building Style** copies a style with your changes to your user or workspace folder. `buildingStyles(style='colonial')` shows the full JSON to copy. Use `buildingStyleExport` and `buildingStyleImport` to share it. |
| Regional styles | Put a project's own styles in the workspace's `BuildingStyles` folder, one JSON file each. Add `"replaces": ["colonial"]` to one and any building naming `colonial` in that workspace gets it. |
| Japanese roofs and facades | In a style's JSON, `"roof": {"kind": "hip", "material": "kawara", "eaveCurve": 18}` gives fired-tile roofs (material `bld_kawara`) with the eaves turned up by that many cm. `"modules": {"bladeSigns": 0.6, "externalStairs": 0.9}` is the chance a shop's street facade gets a vertical sign (`sign.blade`) and a building of two floors or more gets steel stairs up its side (`stairs.external`). `roof.eaveSpan` takes the curve further up the roof, as a share of its rise, and the walls rise to meet it. More keys add street detail, each named for what it adds, such as `modules.noren` and `roof.antennas`. |
| Parts | Each module is a slot (`door.shop`, `window.residential`, `sign.storefront`, `balcony.iron`, `wall.bay`, `roof.tiled`). Swap them for your kit with a [slot rule](slots.md). |
| **Age Buildings** | A Weathering preset per building or district, and palette dirt from 0 (pristine resort) to 1. |
| Mixed roofs | `"roof": {"kinds": {"hip": 3, "gable": 2}}` in a style picks each building's roof kind by weight, over `roof.kind`. A building's own **Roof** edit wins. |
| Lot walls and drives | In a style's `extras`, `perimeterWall` sets the wall height and `walledShare` sets the share of lots that get a wall. `perimeterKinds` weights the wall's kind per lot, such as `{"": 3, "hedge": 2, "breeze": 1}` (slot types `wall.perimeter`, `wall.perimeter.hedge`, `wall.perimeter.breeze`, `wall.perimeter.fence`). `parking` is the chance a gate becomes an open drive with a car parked inside (`vehicle.car`), at whichever end of the wall keeps it 3 m from the doors. Where a wall turns or ends it gets a post (`wall.post`), which shows nothing until a slot rule gives it a model. Neighbours less than 2 m apart share one wall on the line between them. |
| Unbuilt lots | **Create Buildings** from a settlement leaves out a narrow detached house on a slope and any building on ground too steep for it. Terraced units with party walls stay. The command's result lists how many it left out (`skipped`). |
| House details | In a style's `modules`, `doorCanopies` is the chance a house door gets a small roof over it (`door.canopy`) and `laundry` the chance a balcony has washing out (`balcony.laundry`). `gardens` plants trees and shrubs in the yards of well kept lots (`plant.garden.tree`, `plant.garden.shrub`), and `ivy` grows ivy up the open walls of run-down ones (`facade.ivy`). `boardedWindows` boards over some windows of run-down buildings (`window.boards`), more the worse they are kept. `gutters` is the chance a pitched roof has gutters along its eaves (`roof.gutter`). `"corner": "board"` puts a narrow trim board round each outside corner of the walls, as on clad houses. A house's nameplate (`facade.nameplate`) has the family's name as its slot text, in the settlement's naming culture. |
| Condition | Each building has a condition from 0 (new) to 1 (derelict). Poorer and older lots come out worse kept. It sets the building's dirt and, where a style has `"modules": {"footClutter": 1}`, the clutter at the foot of its walls (`prop.clutter.new`, `prop.clutter.lived`, `prop.clutter.rundown`) and out in a worse kept yard (`prop.yard.lived`, `prop.yard.rundown`). Give those slot types your props with a [slot rule](slots.md). `buildingCondition(polygon=..., value=0.8)` sets it for a district, and `buildingCondition(all=True)` reports how many buildings fall in each band. |
| **Building LOD** | **Near** (shell and modules), **HLOD** (tiers and roofs) or **Far** (flat-roof blocks) per mesh. `buildingLod(lod='auto')` picks by distance from the viewport camera. Near is within 400 m and far is past 2 km (prefs `buildings/lodNear`, `buildings/lodFar`, in cm). **Make Proxies** writes the HLOD and far meshes for export. |
| `moduleTones` | In a style's JSON, the two palette colours each module kind takes: `"moduleTones": {"arcade": ["render", "trim"], "window": [null, "trim"]}`. Names are `render`, `trim`, `roof`, `base`, `frame`, `door`, `awning` or `none`. `null` uses the default. A material with **Second Tone** on draws the second one ([colours](slots.md#colours)). |
| **Building Trim Sheet** | Bakes the LilaBuilding trim sheet the shells are laid on (needs Trim Sheets), as a copy in the workspace's `TrimSheets` folder, or your user `trim-sheets` folder with no workspace open. |

Shop signs use fictional business names. If a sign or building name matches a real one, it fails **Check Buildings**.

### Unreal

Open a World Partition level with LilaLink built into the project, then run `buildingSend()`. Shells go as Nanite meshes inside Settlement's World Partition cells. Modules go as slots (your slot's Unreal class or mesh, else the placeholder). The HLOD and far proxies go as World Partition Custom HLOD actors in `/Game/Lila/HLOD/HL_LilaBuildings` and `HL_LilaBuildingsFar`, which are made if they're missing. **Save All** in Unreal afterwards, because a send imports assets without saving them.

The materials use `MF_LilaBuildingVariation`, with a generated `M_LilaBuilding` and an `MI_Bld_<style>` per style. Modules share `MI_Bld_Modules`, and module materials with **Second Tone** on get an `MI_Bld_Tone_<slot>` each. Each building's colour and dirt are in vertex colour, and modules have their building's palette as an [instance colour](slots.md#colours). To use them in your own material, put `MF_LilaBuildingVariation` between your base colour and the material output. Set its `SecondTone` input to 1 on parts that take the second palette colour. `SecondToneBase` is the colour shown where a module has none.

Sending again skips what's unchanged in the level.

**"the LilaLink plugin predates Custom HLOD actors".** Update LilaLink with **File > Install LilaLink in Project...**.

**"custom HLOD actors need a World Partition level".** Open a World Partition level, or `buildingSend(proxies=False)`.

**Far proxies never show.** The level has no default HLOD layer. Set one in World Settings under World Partition.

| Option | What it does |
| --- | --- |
| `hlodLayer` | Puts shells and modules in this HLOD layer instead of letting Lila's proxies stand in for them. |
| `hlodProxyLayer` | The proxies' Custom HLOD Actor layer. Far proxies go in the same path plus `Far`. |
| `folder` | Content folder for shells and modules. |
| `MF_LilaBuildingVariation` | **PaletteStrength**, **DirtAmount**, **DirtScale**, **DirtColor**. |

## Enterable buildings

You can give chosen buildings real interiors. The rooms are split by the building's use and get furnishing, ceiling lamps and interior doors. The building also gets a stair core and clear glass. Lila checks it all against your game's character.

![A shop's ground floor with the shell cut away: rooms, partitions, the stair core and furnishing placeholders](images/buildings/rooms.png)

1. Select a building mesh and tick **Enterable** in the Attribute Editor's **Buildings** section, or **Level > Buildings > Make Enterable**.
2. **Edit Rooms** (in the same section, or **Level > Buildings > Edit Rooms**) shows the plan floor by floor with the shell cut away. **Page Up** and **Page Down** change floor.
3. In the palette: **Kind** (pick a kind, click a room), **Split** (click where to cut), **Merge** and **Wall** (drag from a room into its neighbour), **Door** (drag between rooms to add one, click beside a door to remove it).

```python
buildingMakeEnterable('building:1a2b', program='bar')
buildingRoom('building:1a2b', room='l0/backroom', kind='kitchen')
buildingDoor('building:1a2b', add=['l0/sales', 'l0/toilet'])
buildingCheck()['ok']
buildingMakeEnterable(programs=['police', 'bar'], landmarks=True, limit=10)    # pick buildings across the scene
```

**Program** in the Attribute Editor re-plans the interior. Each room is a mesh of its own under `Interior_<id>`. You can model it freely and your changes aren't lost when the building changes. **Make Enterable** with **Reset Hand Edits** regenerates it. **Make Exterior** removes the interior.

On a sloped lot the ground floor steps with the street in 30 cm terraces, with steps at doors between levels. Floors too tight for a stair core don't get a lift. They get a dog-leg stair landing in the rooms, or a straight flight per floor, and the result's notes say which.

### Troubleshooting

**Check Buildings lists interior issues.** A room can't be reached from the entry, or your modelling closed a door. Stairs can also be too steep or low for the character, and doors too narrow or low. **Character Profile** sets the character; it is Unreal's default character until you change it.

**The result warns about generic rooms.** The building's use has no interior program. Pick one in **Program**.

**A door appeared on the street.** No exterior door opened into a room, so one was added (`entryAdded` in the result). Turn **Add Entry** off to skip it.

**A room edit stopped applying.** Its room is gone after a layout change. `buildingInterior('building:1a2b')['orphanEdits']` lists it.

**Interiors show in the Unreal editor but not in game.** They stream on their own runtime data layer, `DL_Interior_<id>`. Activate it from game code near the entry door: the door's slot data has `interior=building:<id>`.

### Tune it

| Option | What it does |
| --- | --- |
| Entry doors | Exterior doors into rooms have the tag `entry`. `slotRule('add', type='door', tag=['entry'], unrealClass='/Game/BP/BP_Door.BP_Door_C')` gives them your door Blueprint. Enterable buildings are pinned against regeneration, but rules and overrides still swap their slots. |
| Interior slots | `door.interior`, `door.interior.double`, `lamp.ceiling`, `lift` and `furnishing.*` swap like any [slot](slots.md). |
| `buildingMakeEnterable(clutter=[...])` | Library items that Set Dressing scatters on each room's floor and settles with physics (`clutterDensity` per m2, default 0.4). Running it again replaces the clutter. |
| `buildingRoomPresets(save=...)` | The furnishing each room kind gets. The presets are also Set Dressing arrangements named **Room: <Kind>**, for any floor. |
| `buildingSend(interiors=...)` | `levelInstance` (default): a Level Instance per interior on its own runtime data layer. `dataLayer`: the room actors themselves on the layer. `none`: interiors aren't sent. Interior meshes collide as modelled. |
| `MF_LilaBuildingGlass` | **GlassTint**, **GlassOpacity**, **GlassRoughness** for the clear glass of enterable buildings, or edit `MI_Bld_GlassClear`. Other buildings' windows show fake interiors. |
