# Plume

With Plume you can simulate smoke, fire or explosions in the viewport and send them to Unreal as a volume or a flipbook.

> **Experimental:** Plume is subject to change and may lose data between versions. Feedback is welcome.

![A fireball in its domain box](images/plume/explosion.png)

## Get it working

1. **Create > Plume > Plume** opens the toolkit. Click **Campfire** to add it and play it, or drag it into a viewport to place it.
2. Move its group to move the effect. Frames are cached, so the second pass plays from memory.
3. Drag the toolkit's sliders. Frames that an edit changes simulate again. Turn **Guides** off to show only the effects in the view.

To set your own mesh on fire, choose **Selected Meshes** above the presets and drag a preset onto the mesh. Right-click a preset to apply it to the current domain instead.

```python
plumeCreate(preset="campfire")
```

## Troubleshooting

**The effect doesn't appear.** The toolkit shows what is hiding the effect under the effect's name. If it doesn't show a reason, press **Restart**, because an explosion or a muzzle flash fires once and is soon gone. Then check that the emitter is inside the box and no source is muted (**M**) or soloed (**S**).

**Moving the domain leaves the fire behind.** Move its group. Emitters are beside the domain in the group, and aren't its children.

**"Became unstable".** Raise **Substeps**, or lower the emitter's **Normal Speed** or the domain's **Expansion**.

**The box is a little bigger than its Size.** Sides round up to 8 voxels, or 16 from 96 voxels up.

**It simulates on the CPU.** The toolkit's **Simulation** section says why. Batch runs have no GPU.

**Scrubbing back simulates from the start again.** The cache reached its memory limit and dropped early frames. **Bake** plays the domain from disk.

**The viewport looks blockier than the simulation.** It draws at most 160 voxels on the longest side. Exports have all the voxels.

**A VDB from EmberGen or Houdini shows no fire.** Set the domain's **Flame Grid** or **Temperature Grid** to the name in the file.

**"A Plume graph can't run" a node.** The graph takes the Plume nodes, math, vector math, comparisons, mixes, noise and Voronoi. The message names the node.

**The volume is empty in Unreal's editor.** An effect is empty on its first frame. Turn on the viewport's **Realtime**, or press Play.

**A Heterogeneous Volume never draws or plays.** Unreal doesn't draw them with forward shading, or when **Heterogeneous Volumes** is off in Project Settings > Rendering. Send it again and Lila sends a box instead.

**The box is too dark or too bright.** Change **LightScale** and **AmbientScale** on its material instance. In a level with no directional light or sky light, set the values in `MPC_LilaPlumeLight` instead.

## Node graph

**Create Graph** in the toolkit's **Sources** section opens a starter graph in the Node Editor. It runs inside the solver, on the GPU, alongside the domain's emitters and forces.

- **Plume Source**, **Plume Force** and **Plume Solid** act where their mask is. You can build masks from **Plume Shape** and **Plume Fields**, or from noise.
- **Plume Object** makes a shape follow an animated object. **Plume Mesh** masks by a closed mesh, up to four in a graph.
- **Plume Curve** with **Age** divided by a lifetime gives a curve over life.
- **Plume Set** writes a grid at a chosen point in the step. Its **Custom** grid adds one of your own, up to four, and you read it with **Plume Custom Grid**. Custom grids store values from 0 up.
- **Plume Wrangle** runs Slang at each voxel.

A group input takes its value from the domain's attribute of the same name, so adding that attribute lets you key it.

## Export

The toolkit's **Output** section exports and sends. **Preview** plays the flipbook there first.

**Export VDB** writes `density`, `temperature`, `flames` and `vel` grids, a file per frame. To play a sequence, set the domain's **Source** to files and **Cache Files** to its path with `####` for the frame.

**Export Flipbook** writes the sprite sheets and a JSON of the layout. The `_LightA` and `_LightB` sheets hold the smoke lit from six directions, so a game can light it from any side. **Loop** fades the last frames into the first. PNG emissive is divided by the JSON's `emissiveScale`.

In geometry nodes, **Plume Volume** reads a simulated frame. Wire **Scene Time**'s frame into **Frame** to follow the timeline.

## Unreal

**Volume to Unreal** places the effect in the open level. Where the project can draw Heterogeneous Volumes, it places one with an instance of `M_LilaPlume`. In a project that uses forward shading, it places a box instead, a `LilaPlumeVolume` actor whose `M_LilaPlumeBox` material ray marches the frames. The log says when it sent a box. A box has 64 voxels along its longest side, and `unrealSendPlume` with `resolution` changes that.

The box loops when the level starts. To play it once, turn off **Looping** on its **Volume** component and call **Play** from a Blueprint. **On Finished** fires on the last frame. Sequencer can key its **Frame**.

**Flipbook to Unreal** makes an instance of `M_LilaPlumeFlipbook` and a Niagara system, `NS_` and the domain's name, that plays it on three stacked sprites, some mirrored and some a little smaller. Sending again updates the material but not the system, so you don't lose your changes to it.

Boxes and flipbooks are lit by the level's brightest directional light and its sky light, which Lila copies into `MPC_LilaPlumeLight` while the level runs.

Use `MF_LilaPlume`, `MF_LilaPlumeBox` and `MF_LilaFlipbookMotion` in your own materials. A box costs more the more of the screen it covers. Lower **Steps** or **ShadowSteps** on its material instance to make it cheaper. Unreal's Heterogeneous Volumes scatter light evenly, so **Anisotropy** only changes the box.
