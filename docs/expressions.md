# Expressions

An expression drives a channel with a formula of other channels and time, like Maya's expressions. It also runs in Unreal.

Lila has no Expression Editor window. You write an expression on the channel it drives. Right-click the channel, choose **Drive...**, then the **Expression** tab.

## Get it working

1. Select the object. In the Channel Box (or the Attribute Editor), right-click the channel to drive, such as **Rotate X**, and choose **Drive...**.
2. Click the **Expression** tab.
3. Type the expression and press Enter: `ctrl.open * 30 + sin(time * 2) * 5`. A leading `=` is optional.
4. The channel's stripe in the Channel Box turns purple. Hover it to see what drives it, or click it to select that node.

To change an expression, open **Drive...** on the same channel again and type the new one, which replaces the old one. To remove it, click the unlink button (**Break the connection**) at the top of the popover. `expression(..., delete=True)` also deletes its nodes.

```python
expression("jaw.rx", string="ctrl.open * 30 + sin(time * 2) * 5")
expression("jaw.rx", query=True)          # {text, native, nodes, program}
expression("jaw.rx", delete=True)         # removes the expression and its nodes
```

## What you can write

Expressions use Python syntax instead of MEL. One expression drives one channel, so write `jaw.rx`, not `jaw.rotate`.

| Maya | Lila |
| --- | --- |
| `jaw.rotateX = ctrl.open * 30;` | `ctrl.open * 30` on the **Rotate X** channel |
| `time`, `frame` | `time`, `frame` |
| `rand(10)` | `random(seed, 0, 10)`. The seed stops it changing on each frame |
| `noise(time)` | `noise(time)`, or `noise(time, seed)` for another pattern |
| `linstep`, `smoothstep`, `floor`, `ceil`, `trunc` | the same names and argument order |
| `clamp(min, max, x)` | `clamp(x, min, max)`, with the value first |
| `if (a > 1) b = 2; else b = 3;` | `2 if a > 1 else 3` |
| `deg_to_rad(x)`, `rad_to_deg(x)` | `radians(x)`, `degrees(x)` |

The full set that compiles to nodes:

- numbers, `pi`, `tau`, `e`, `True`, `False`, other plugs by name, `time` (seconds), `frame`
- `+ - * / % **`, `< <= > >= == !=`, `and`, `or`, `not`, `a if condition else b`
- `abs min max clamp lerp sin cos tan asin acos atan atan2 sqrt exp pow log sign fmod hypot degrees radians wrap mapRange floor ceil round trunc noise random linstep smoothstep`

These compile to rig math nodes. They evaluate as fast as nodes, show in the node editor and run in Unreal. Anything else (other functions, lists, chained comparisons) runs as Python each time an input changes, with `time` and `frame` in scope. That's slower and only works in Lila.

## Python nodes

For more than one number, use a **pythonExpression** node. It reads and writes floats, ints, bools, vectors, matrices and strings, and one node can set several outputs. A port can be a type or a plug, and a plug is connected for you and decides the port's type:

```python
pythonExpression(name="aimer",
    inputs={"target": "ctrl.worldMatrix", "gain": "float"},
    outputs={"aim": "box.offsetParentMatrix", "tip": "vector"},
    code="""
pos = target.get_origin() * gain
aim = Matrix.make_translation(pos)
tip = pos + Vector(0, 10, 0)
""")
```

Each input is a variable with the port's name, and assigning to an output's name sets it. Vectors and matrices arrive as `Vector` and `Matrix` from `lila.math`. `time`, `frame` and the `math` module's functions are in scope too. You can also add ports in the Attribute Editor with **Add Attribute**: tick **Output** for an output. `pythonExpression("aimer", query=True)` lists the ports, and `remove=["tip"]` deletes one.

### Keeping state between frames

Turn on **Stateful** and the code gets a `state` dict that is passed from one frame to the next. On the start frame `state` is empty and `first` is `True`. `dt` is the length of a frame in seconds. Use it for springs, counters and smoothing:

```python
pythonExpression(name="lag", stateful=True, startFrame=1,
    inputs={"target": "ctrl.ty"}, outputs={"follow": "box.ty"},
    code="""
if first:
    state["y"], state["v"] = target, 0.0
state["v"] += ((target - state["y"]) * 120 - state["v"] * 8) * dt
state["y"] += state["v"] * dt
follow = state["y"]
""")
```

Lila runs it like its other simulations. It starts at the start frame, caches each frame, and replays from the cache when you scrub, so a frame gives the same result however you reach it. Editing the code or an input recomputes it. If a frame doesn't set an output, the output has the previous frame's value.

## In Unreal

Send the character (**Send to Unreal**, kind skeletal), select its root and choose **File > Send Other to Unreal > Send Expression Rig to Unreal**. Lila makes `CR_<name>_Expressions`, a Control Rig with one **Lila Expression** node per expression, and `ABP_<name>_Expressions`, a post-process Anim Blueprint that runs it on the mesh. The expressions then run in game, in Sequencer and in the editor, with the same results as in Lila. Run it again after changing expressions.

```python
unrealExpressionRig("Char")
```

- Bone channels drive and read bones.
- Morph target weights drive and read curves named after the target.
- A morph target with in-betweens, a path or a response curve also gets a node per exported shape, so its curve drives those shapes as it does in Lila. Send the rig even if the character has no expressions.
- Without Control Rig, run `unrealMorphPaths("Char")` instead. It stores the shapes' curves on the skeletal mesh for the **Lila Morph Paths** anim node. A mesh with no post-process Anim Blueprint gets `ABP_<name>_MorphPaths` running the node, and if you have your own Anim Blueprint, add the node to it. Use one or the other. If you use both, pass `morphShapes=False` to `unrealExpressionRig`.
- Other attributes under the root become curves named `node_attr`, such as `fx_glow`.
- Inputs that aren't bones, morph weights or time become float controls named `node_attr`. Animate them in Sequencer.

## Troubleshooting

**It runs as Python instead of nodes.** `expression(...)` returns `native: False` and the reason, usually a function outside the list above. Rewrite it with listed functions, or keep the Python version if it doesn't need Unreal.

**"isn't a number; drive one of its components".** Drive `box.tx`, not `box.translate`.

**"connection would create a cycle".** Lila evaluates whole nodes, so an expression can't read one attribute of a node and drive another attribute of the same node. Put the driven attribute on another node.

**An expression is missing from the Unreal rig.** `unrealExpressionRig` lists it under `skipped` with the reason. Either it runs as Python, or its target isn't under the root.

**"the LilaLink plugin in Unreal predates expression rigs".** Update LilaLink with **File > Install LilaLink in Project...**.

**The mesh already has a post-process Anim Blueprint.** Lila doesn't change yours, so add a **Control Rig** node running `CR_<name>_Expressions` to it.

**A Python node's error.** The node's **Error** field shows the message, with the line number when the code raised it. "the code didn't set aim" means an output was never assigned.

**"state holds something pickle can't store".** `state` is saved with each cached frame, so it can only contain values `pickle` can save: numbers, strings, lists, dicts, `Vector` and `Matrix`. Functions and open files can't go in it.

**A Python node runs in Lila only.** It isn't part of the Unreal expression rig. Record the channels it drives as keys before you send them.

**A bone reads differently in Unreal.** Unreal bones have no pivots, so a joint with rotate or scale pivots reads and writes as if they were zero.
