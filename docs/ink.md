# Ink

Ink draws outlines and strokes over the shaded scene, in the viewport and in renders. You can bake the strokes into curves or an SVG, and send the lines to Unreal as a post process.

![A cube, sphere and torus with Technical Line Set strokes, hidden edges dashed](images/ink/ink.png)

## Get it working

1. Run **Render > Add Line Set**. It adds a Line Set called `lineSet`, selects it and turns **Display > Ink** on.
2. In the Attribute Editor, pick the lines you want under **Line Types** and set **Width** and **Color** under **Look**.
3. For lines that taper, dash or show through surfaces, turn on **Draw Strokes** under **Strokes**.

With **Display > Ink** on and no Line Set in the scene, the viewport draws plain dark outlines. Renders draw the scene's Line Sets whether the toggle is on or not.

The **Display** menu in the viewport header has an **Ink** menu. It sets the width and colour of the plain outline, or of each Line Set, and its settings button selects a Line Set so you can edit the rest in the Attribute Editor.

```python
inkSet(preset="Comic")
inkSet(name="rockLines", include="Rock* Props", preset="Sketch")
```

The presets are Toon, Comic, Technical, Sketch and Painted.

## Troubleshooting

**No lines in the viewport.** Turn on **Display > Ink**. Ink draws on shaded meshes only, and not in X-Ray.

**A Line Set draws on some objects and not others.** Its **Include** list names objects, parents or object sets, with `*` and `?` wildcards. A parent's name takes its children. Leave it empty to draw on all objects not in **Exclude**.

**Lines show on flat surfaces or flicker on curved ones.** Raise **Crease Angle**. For contour lines where one surface doesn't pass in front of another, raise **Contour Threshold**.

**An outline mesh gets lines of its own.** Turn **Ink Lines** off on its material. Inverted Hull Outline does this for `M_Outline`.

**Lines draw over glass.** Ink draws after translucent surfaces, so the lines of what is behind them show through.

**Strokes are missing on a scatter.** Strokes draw on the first 512 placements of an instanced mesh. The log says when it drops some.

## Options

**One object or material.** `inkObject("Hero", width=2, color=[0.6, 0.1, 0.1])` gives an object its own width and colour, and `lines=False` leaves it out. Materials have **Ink Lines**, **Ink Width**, **Ink Color** and **Ink Color Mix**. Where two Line Sets find the same edge, the one with the lower **Priority** draws it.

**Width.** In pixels the lines are one width at any distance. In cm they get thinner further away. **Light Thinning** makes them thinner where the light faces the surface, and **Taper Distance** thins them with distance from the camera. **Inner Width** scales crease, material and intersection lines against the outline.

**Colour.** **Surface Tint** at 1 darkens what is under the line instead of painting the line colour, so a red object gets dark red lines. **Wobble** makes the lines wander for a hand-drawn look.

**Strokes.** They follow silhouettes along the curved surface, and edges: creases past the section's **Crease Angle**, open borders, and edges you mark with **Mesh > Mark Ink Edges**. **Taper** thins the ends. **Hidden Lines** draws the parts behind surfaces faint or dashed, as in technical drawings.

**Bake.** **Render > Bake Ink Strokes** turns the strokes seen from the active view into curves, one group per Line Set, split where surfaces hide them. Give it a file to write an SVG too.

```python
inkBake(svg="C:/out/lines.svg", width=1920, height=1080, hidden=True)
```

**Inverted hull outlines.** **Surface > Inverted Hull Outline** has **From Surface**, which colours each material's outline from its own base colour, darkened by **Darken**.

**Unreal.** `unrealSendInk()` sends the Line Sets to the open level. Each becomes a material instance on a post process volume called `LilaInk`, the first on `M_LilaInk` and the others on `M_LilaInk_2` and up. Unreal draws outlines, contours and creases. Line Sets with an include list need **Project Settings > Rendering > Custom Depth-Stencil Pass** set to **Enabled with Stencil**, and the objects sent first with `unrealPlaceInstances`. `MF_LilaInk` is the material function behind it, for your own post process materials. `MF_LilaOutline` has **ScreenWidth**, which widens hull outlines by pixels so they keep their size on screen.
