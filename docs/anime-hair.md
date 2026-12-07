# Anime hair

Turn the locks of a [Hair](hair.md) groom into a game mesh with toon shading, soft normals and an outline in one step.

![Anime hair made from drawn locks, shaded with the toon hair material](images/anime-hair/anime-hair.png)

## Get it working

1. Draw locks on a head as in [Hair](hair.md).
2. Select the groom and run **Curves > Groom > Stylized Hair Mesh**. You get `HairShell`, one mesh over the locks with pointed tips that stay apart, and a toon material called `HairGroom_ToonHair`.
3. Keep drawing or brushing. The mesh, its UVs and its normals update with the groom.

In the option box, **Output** set to **pieces** keeps each lock its own mesh instead of joining them. **Faces** above 0 quad remeshes the shell for retopology, and **Outline** above 0 adds an inverted hull outline.

```python
stylizedHair("HairGroom", output="joined", faces=6000, outline=0.15)
```

## Troubleshooting

**The tips merge into webbing.** Lower **Tip Blend** on the `groomShell` node, or raise the gap between the locks.

**The tips are blunt.** Turn on **Sharp Tips** on the `groomShell` node. Only locks whose width ramp tapers to the tip get a point.

**The shading still shows every lock.** Raise **Mix** on the mesh's `proxyNormals` modifier, or raise **Smoothness** so the hull is rounder.

**The outline covers the hair in the viewport.** The outline's material needs **Cull Back Faces** on. Stylized Hair Mesh and Inverted Hull Outline turn it on for `M_Outline`.

**No highlight band shows.** Raise **Hair Band** in the toon material. The band runs across the hair's V direction, so the mesh needs hair UVs (the `hairUvs` modifier on a shell, or the lock UVs on pieces).

## Options

These also work on any mesh, not only hair:

- **Surface > Proxy Normals** gives a mesh the normals of a soft stand-in, so a face or a hair mesh shades as one simple volume. The source is the mesh's blurred hull, a sphere, a capsule or another mesh you pick. Paint a colour set and name it in **Weight Set** to apply it only in places.
- **Surface > Inverted Hull Outline** adds a live outline mesh under the selected mesh, with an unlit `M_Outline` material. Paint a colour set and name it in **Weight Set** to thin the line in places.
- **Surface > Outline Normals** writes smooth normals into the colour set `outlineNormal`, for outlines made in the engine.
- The Toon shading model has **Hair Band**, **Band Width** and **Band Shift** for the highlight ring across the hair.

In Unreal, `MF_LilaToon` has the same hair band inputs. `MF_LilaOutline` reads the outline normals from the vertex colour and widens the outline by **OutlineWidth**, optionally with camera distance. `M_LilaOutline` is an unlit material built on it.
