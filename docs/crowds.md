# Crowds

Fill a scene with hundreds of people, each with generated motion. They can wander, queue, chat in groups, walk a settlement's sidewalks or run from a monster. You can bake them onto real characters or send them to Unreal.

> **Not ready for use:** the Crowds extension stays off until you turn on **Auto Load** for it in **Windows > Extension Manager**. Expect broken tools and lost work.

<!-- media: a plaza with a hundred agents wandering, a queue at a stall and an idle group, Crowds panel open -->

## Get it working

1. Select one or more skinned characters (any humanoid: UE5 Manny or Quinn, Mixamo, MetaHuman) and choose **Animation > Crowds > New Crowd**. The **Crowds** panel opens on the new crowd.
2. Under **Spawn**, press a behaviour, for example **Wander**. Its option box sets the count, the area and the speed range. The agents appear as markers where they start.
3. Press **Simulate**, or play. The agents walk, avoid each other and pause. Scrubbing back reads the cache.

```python
crowdCreate(characters=["Manny", "Quinn"])
crowdSpawn("crowd", count=100, behaviour="wander", radius=2500)
crowdSimulate("crowd")
```

The status line at the top of the panel says how many agents there are, what the motion runs on (the GPU through DirectML, or the CPU) and which frames are cached.

## Behaviours

Each spawn is a group with one behaviour. Spawn again to add more groups to the same crowd. If you use an existing group's name, that group is replaced.

| Behaviour | Needs | What agents do |
| --- | --- | --- |
| Wander | an area (centre and radius), or the network | walk to random goals, pause, walk on |
| Go To | `goal`: a node or a point | walk there and stand, or follow the goal if it's animated |
| Follow Path | `path`: a curve | walk along it, once or with `loop` round and round |
| Queue | `path`: a curve, its end the head | line up at `spacing`, and the head leaves every `serve` seconds |
| Idle Group | a centre | stand in a ring and turn to each other now and then |
| Spot | `spots`: motionSpot nodes | walk to a spot and perform it (sit, pick up), then stay or leave |
| Flee | `threat`: a node | run from it when it comes within `range` |
| Chase | `target` node, or `prey` group | run after it, and catch it within `range` |

`then` sets what Go To, Queue and Spot agents do afterwards (Queue and Spot wander by default). Spots come from [Generated motion](motion.md#paths-and-spots).

Where agents start depends on what is selected (or `source`). A curve spreads them along it, and a mesh or terrain scatters them over its upward faces. For any other selection they spawn in a disc around it.

## Sidewalks and crosswalks

Set the crowd's **Network** to a settlement (and any curves you want walkable). Spawn with **onNetwork** and agents start on the sidewalks and walk the lane graph, crossing at crosswalks.

```python
crowdCreate(characters=["Manny"], network=["Settlement"], ground="Settlement")
crowdSpawn("crowd", count=300, behaviour="wander", onNetwork=True)
```

**Ground** stands the agents on a mesh or terrain. **Obstacles** lists nodes whose footprints they walk round.

## Detail

Generating motion for all agents costs one model run per batch of agents (about 0.4 s for 32 on a desktop GPU). To speed up big crowds, set **Focus** to a camera or hero character. Agents within **Generated Radius** of it (up to **Generated Max**) generate their motion, and the rest play gait cycles that cost nothing. Set **Detail** to `cycles` to preview a full crowd instantly, then to `generated` before a final bake.

The viewport draws the nearest **Full Limit** agents as their characters and the rest as proxy skeletons. **Quality** in the panel forces Full, Proxy or Points.

## Bake and export

**Bake** gives each agent its own copy of its character under one group. The copy is keyed every frame, and its feet are planted where the motion has contact. **Export** bakes and writes one FBX per agent to a folder, or one file with `combined=True`.

```python
crowdBake("crowd", start=1, end=240)
crowdExport("crowd", path="D:/out/plaza", format="fbx")
crowdExport("crowd", path="D:/out/plaza.glb", format="gltf", combined=True)
```

**Send to Unreal** bakes, then imports each character's skeletal mesh once and each agent's animation on its skeleton. It builds a Level Sequence with one skeletal mesh actor per agent in the open level. The actors are in an outliner folder named after the sequence. Sending again replaces those actors.

```python
crowdSendToUnreal("crowd", folder="/Game/Crowds/Plaza")
```

### Mass crowd in Unreal

**Mass to Unreal** sends the crowd as a live Mass crowd instead of a baked sequence. Unreal simulates the agents itself for as long as the game runs, and they walk the sidewalks and cross at the crosswalks. It needs the LilaLinkCrowd plugin (Lila's `ue/LilaLinkCrowd`, next to LilaLink) enabled in the project.

1. Spawn the crowd on the network (above), then press **Mass to Unreal** under **Output**.
2. Press Play in Unreal. The agents spawn on the sidewalks and wander the lanes, pausing between walks.

```python
crowdSendToUnreal("crowd", mass=True, count=200)
```

Each group walking the network becomes a StateTree and a Mass entity config in **folder**, at the group's speed and pause, and its share of **count**. The walkways and crossings go as their own ZoneGraph lanes in a `Lila/Crowd` outliner folder, apart from the road lanes `settlementSendToUnreal` sends for traffic, with a Mass spawner beside them. Sending again replaces the lanes and the spawner and rewrites the assets. Near the camera, agents show as the crowd's characters walking. Each character's skeletal mesh and a walk cut from the crowd go to Unreal with it (`BP_<crowd>_<character>`). Within **actorDistance** (5000 cm) they are characters, at most **maxActors** (200) at once. Past it they show as **mesh** (a cylinder unless you give one, `mesh=""` for none). Past **visibleDistance** (15000 cm) they aren't drawn but they still walk.

Crossings at signalled junctions follow the settlement's signal phases. Each phase lasts **phaseSeconds** (20). A crossing shows walk in the phase that walks it, and agents don't start across in its last **clearSeconds** (4). Agents don't choose a crossing that won't show walk by the time they reach it. If one does reach it, they stand at the kerb and try again.

## Troubleshooting

**Agents play stiff cycles instead of generated motion.** The panel's warning says why. Either the motion model is missing, **Detail** is `cycles`, or the agents are outside **Generated Radius** of the **Focus**. A bake reports how many frames came from cycles.

**Agents draw as capsule skeletons.** The crowd has no characters, or the warning names a character with no skinned mesh on its skeleton. Select the crowd and the characters and press **Characters** under **Display**.

**Scrubbing far ahead is slow.** Lila simulates each frame up to the current one once, then caches it. **Simulate** with the playback range set fills the cache with a progress bar you can cancel.

**Spawn fails with "needs a path curve" (or a goal, threat, target, spots).** That behaviour needs it. Pass it in the option box or select it with the crowd.

**"the crowd has no network".** Set **Network** on the crowd before spawning with **onNetwork**.

**"enable the LilaLinkCrowd plugin".** The Unreal project doesn't have it. Enable LilaLinkCrowd in the project's plugins and restart the editor. It also enables MassCrowd, MassAI, StateTree and ZoneGraph.

**"mass=True sends the groups that walk the network".** No group was spawned with **onNetwork**. Mass agents only walk lanes.

**Mass agents show as cylinders up close.** The crowd has no characters, or a character has no skinned mesh, and the send's warnings name it. Set the crowd's characters and send again.

**People bunch at a crossing for a long time.** Its walk phase is short next to the time agents need to reach it once they choose it. Raise **phaseSeconds**, or lower **clearSeconds**.

**Mass agents stand still or don't appear.** The spawner places agents on the crowd lanes when play starts. Send again after changing the settlement, and check the level has a ZoneGraph Data actor (Unreal builds it with the lanes). Mass stops drawing agents far from the camera, but they still walk.

**The project's `Config/DefaultPlugins.ini` changed.** A Mass send saves the `Lila_Crowd` lane profile and the MassCrowd settings there. The file as it was before each change is in the project's `Saved/LilaLink/ConfigBackups` folder.

## Options

On the crowd node in the Attribute Editor:

| Option | Default | What it does |
| --- | --- | --- |
| `seed` | `1` | Sets the random choices. The same seed gives the same crowd on any machine. |
| `batch` | `32` | Agents per model run. On a GPU a batch costs about the same at any size. |
| `lookahead` | `0.15` | Seconds early an agent may ask for its next motion so batches fill. |
| `avoidance` | on | Agents steer round each other and the obstacles. |
| `timeHorizon` | `2.0` | Seconds ahead agents look for each other. |
| `startFrame` | playback start | Frame every agent stands at its spawn point. |
