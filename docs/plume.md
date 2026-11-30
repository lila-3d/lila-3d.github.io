# Plume

Smoke, fire and explosions simulated in the viewport, then sent to Unreal as a volume or a flipbook.

> **Experimental:** Plume is subject to change and may lose data between versions. Feedback is welcome.

![A fireball in its domain box](images/plume/explosion.png)

## Get it working

1. **Create > Plume > Campfire**. You get a domain box and an emitter in one group; move the group to move both.
2. Press play. Frames simulate as the time reaches them and stay cached, so the second pass plays from memory.
3. Select the domain. Its **Simulation** section shows the resolution, the device and the cached frames.

To set your own mesh on fire, select it before step 1. To add a source later, select the domain, or the meshes to shape it like, and choose **Create > Plume > Add Emitter**, **Add Collider** or **Add Force**.

```python
plumeCreate(preset="campfire")
```

## Troubleshooting

**Nothing appears.** The time is before the domain's **Start Frame**, or the emitter sits outside the box.

**Moving the domain leaves the fire behind.** Move its group. Emitters sit beside the domain, not under it.

**"Became unstable".** Raise **Substeps**, or lower the emitter's **Normal Speed** or the domain's **Expansion**.

**The box is a little bigger than its Size.** Sides round up to 8 voxels, or 16 from 96 voxels up.

**It simulates on the CPU.** The **Simulation** section says why. Batch runs have no GPU.

**Scrubbing back simulates from the start again.** The cache reached its memory limit and dropped early frames. **Bake** the domain to play it from disk.

**The viewport looks blockier than the simulation.** It draws at most 160 voxels on the longest side. Exports keep every voxel.

**A VDB from EmberGen or Houdini shows no fire.** Set the domain's **Flame Grid** or **Temperature Grid** to the name in the file.

## Export

**Create > Plume > Export VDB Sequence** writes `density`, `temperature`, `flames` and `vel` grids, a file per frame. To play a sequence, set the domain's **Source** to files and **Cache Files** to its path with `####` for the frame.

**Create > Plume > Export Flipbook** writes color, emissive, normal and motion sheets, with a JSON of the layout. **Loop** fades the last frames into the first. PNG emissive is divided by the JSON's `emissiveScale`.

In geometry nodes, **Plume Volume** reads a simulated frame. Wire **Scene Time**'s frame into **Frame** to follow the timeline.

## Unreal

**Create > Plume > Send to Unreal** places an animated Heterogeneous Volume with an instance of `M_LilaPlume`. **Send Flipbook to Unreal** makes an instance of `M_LilaPlumeFlipbook` for a Niagara sprite, which plays over the particle's life.

Use `MF_LilaPlume` and `MF_LilaFlipbookMotion` in your own materials. Unreal scatters volume light evenly, so **Anisotropy** has no effect there.
