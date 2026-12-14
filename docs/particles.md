# Particles

Particles in Lila are point clouds that particle nodes move inside a Simulation zone, so tears can run down an animated face and drip off the chin. You can export them to USD or Alembic, or send them to Unreal as a Niagara system that plays in sync with the animation.

<!-- TODO: capture of the Tears preset on Mochi's face -->

## Get it working

1. Select the mesh the particles come from, then choose **Create > Particles > Tears** (or any other preset). The same presets are under **Effects > Particles**.
2. Play the timeline. Lila caches the frames it simulates, so scrubbing back is instant.
3. **Create > Particles > Particles** opens a panel with the selected simulation's main settings and its output. **Edit Graph** there opens its nodes in the Node Editor.

For tears, paint a float attribute named `tearMask` on the eye corners so they only come from there, then key or drive the modifier's **Rate** to make the character cry. Without the attribute, tears come from the whole mesh.

To send it to Unreal, select the mesh and choose **Create > Particles > Send to Unreal**. LilaLink makes `NS_<name>` and places it at the origin of the level. The system plays from the emitter's age, so it follows Sequencer, and its **PlayRate** and **Loop** user parameters change the playback.

```python
particleCreate(preset="tears")
unrealSendParticles("Face", start=1, end=120)
```

## Troubleshooting

**No particles appear.** Emit's **Source** has to match the emitter: faces and volume need a mesh with faces, and curve needs curves. A Rate of 0 emits only the burst.

**Particles pass through a collider.** Connect the collider mesh to Collide before anything turns it into points.

**Stuck drops jitter on a deforming face.** Raise the Simulation zone's **Substeps**. Stick and Slide needs the mesh to keep the same faces from frame to frame, which skinning, morphs and Soft Net do and a remesh doesn't.

**"needs a 20000 pixel wide texture".** The cache textures hold 8192 particles per block of frames, up to 16384 pixels wide. Send a shorter range, or fewer particles.

**You want splashes from splashes.** Spawn on Event lets only emitted particles spawn by default. Raise its **Generations** to let their children spawn too.

**Unreal says LilaLink predates particle caches.** Update LilaLink with **File > Install LilaLink in Project...**.

## Options

| Node | What it does |
| --- | --- |
| Emit Particles | Adds particles from a mesh or curves, at a rate per second or in a burst. |
| Age and Kill Particles | Ages particles and removes them when their lifetime ends or they leave the allowed space. |
| Forces | Gravity, Wind, Drag, Turbulence, Vortex, Attract and Volume Force. Volume Force reads a vector volume such as Plume's velocity. |
| Particle Solver | Moves particles by their forces over the step. |
| Collide Particles | Bounces particles off a moving or deforming mesh, and sticks a share of them to it. |
| Stick and Slide | Keeps stuck particles on the surface as it deforms, slides them downhill and drops them off overhangs. |
| Separate Particles | Pushes overlapping particles apart and can merge them into bigger drops. |
| Spawn on Event | Adds particles where a collision, a death or an age happened. |
| Over Life | Drives an attribute from a ramp over each particle's life. |
| Particle Trails | Draws a curve behind each particle. |
| Particle Wetness | Writes where stuck particles ran onto the mesh as a `wet` attribute. |
| Particle Display | Draws the particles as points or spheres, with velocity lines. |

The particle attributes are `id`, `age`, `lifetime`, `v`, `mass`, `pscale`, `orient`, `w`, `Cd`, `Alpha` and `state`, and the USD and Alembic exports write them per frame.
