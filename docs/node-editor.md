# Node editor

These are the keys and gestures for the node canvas (**Windows > Editors > Node Editor**). The picker in its toolbar switches between three node graphs: **Scene** for rigs and the scene's own nodes, **Geometry Nodes**, and **Texture Graph** for materials and textures. Scene shows real nodes around the selection, and you choose between Selection, History, Hierarchy, Upstream and Downstream. All edits can be undone, and the layout (reroutes, portals, frames, notes, ties, node titles, muting, collapsed nodes, saved views) saves with the scene. Most of these are also on the canvas right-click menu. You can rebind the keys under **Node Editor** in the hotkey editor.

<!-- TODO image: a tidy graph with a frame, a zip tie, a reroute and a portal pair (images/node-editor/overview.png) -->

## Keys

| Key | Does |
| --- | --- |
| **W** | Pick the selection up to follow the cursor. Tap **W** and click, press **Enter** or tap **W** again to place it. Holding **W** and letting go also places it. **Esc** or right-click puts it back. **X** / **Y** lock an axis, **Shift** snaps to the grid |
| **R** | Spread or tighten the gaps between the selected nodes from their centre without resizing them. Place it as with **W**. Nodes never pack closer than a small gap. **X** / **Y** scale one axis, **Shift** steps in tenths |
| **E** | Turn the zip tie under the cursor and place it as with **W**. Away from a tie, press one and drag to turn it. It turns in 15 degree steps, or freely with **Ctrl** |
| **T** (hold) + drag across wires | Zip-tie them |
| **L** (hold) / **Shift+L** | Light up all nodes and wires upstream and downstream of the selection |
| **M** | Mute the selection |
| **H** / **Ctrl+H** | Collapse nodes / hide their unlinked sockets |
| **Ctrl+G** / **Ctrl+Alt+G** | Group the selection into a node group / ungroup the selected Group nodes. Works in Geometry Nodes, Texture Graph and Scene. A Scene group only gathers nodes in the editor and doesn't change the scene's nodes |
| **I** / **U** | Open the selected Group node's group / go back out |
| **Ctrl+J** | Frame the selection |
| **F2** | Rename the selected node; **Enter** accepts, **Esc** cancels. On geometry and texture nodes this changes only the title, and links and scripts still use the node's name. An empty title shows the type's again. Scene nodes are renamed |
| **Q** | Straighten the wires into the selection |
| **Ctrl+L** | Auto layout the selection, or the whole graph with nothing selected |
| **Alt+Arrows**, **Alt+C**, **Alt+Shift+M** | Align left, right, top, bottom, centre, middle |
| **Alt+Shift+H** / **Alt+Shift+V** | Distribute evenly across / down |
| **Ctrl+Shift++ - * /** | Merge the selection: Join Geometry, Math, or Blend in texture graphs |
| **Alt+S** | Swap a node's two inputs of the same type |
| **Alt+W** | Show only the selected nodes' wires |
| **Shift+M** | Minimap |
| **Tab** / **Shift+A** | Add a node. Typing an operation's name (Greater Than, Smooth Step, Xor) lists it under its node and adds the node with that operation set |
| **Ctrl+F** | Find a node by name or type |
| **Ctrl+1..5** / **1..5** | Save the view / go back to it |

## Gestures

| Gesture | Does |
| --- | --- |
| **Shift**+click a node / **Shift**+drag on empty canvas | Add to the selection, or take a selected node out of it |
| Double-click a wire | Add a reroute there |
| **Shift**+right-drag across wires | Add a reroute on each |
| Double-click near a wire's end | Jump to the node at its other end |
| Drag an unlinked node onto a wire | Wire it in. Downstream nodes slide aside |
| Let a wire go on empty canvas | Pick a node that fits. It is added already wired |
| **Alt**+right-drag from node to node | Connect the best matching sockets |
| **Ctrl**+drag a linked input | Move its link to another input |
| **Shift**+drag a linked input | Copy its link to another input |
| **Alt**+click a socket | Disconnect it |
| Drag a number on a node | Change it. **Shift** goes ten times faster, **Ctrl** ten times slower. Click to type a value |
| Click a check or colour swatch on a node | Toggle it / open the colour picker |
| Click a dropdown on a node | Pick another choice, such as a Math node's operation. A collapsed node shows its operation in its header |
| Right-click a node > **Hide Preview** | Hide that node's image preview. **Node Previews** in the same menu hides them all |
| Drag a reroute's rim | Wire it to more inputs (its middle moves it) |
| Drag a frame's title / corner | Move it with its nodes / resize it |
| Drop a node inside a frame | Add it to the frame. Drag it out to remove it |
| Click a frame's arrow | Collapse it |
| Double-click a node's title | Rename it, as **F2** does. A Group node opens instead |
| Double-click a frame's title | Rename it |
| Right-click > **Add Note**, or **Tab** and type `note` | Type a note at the cursor. **Ctrl+Enter** or clicking away adds it, **Esc** discards it |
| Double-click a note's text | Edit it |
| Double-click a Receive | Jump to its Send |
| Drag a zip tie / **Shift**+drag | Move it / turn it (**Ctrl** turns freely) |
| Right-click a tie or frame title | Colour, rename, remove |

## Reroutes, portals and muting

- A reroute takes the type and colour of its input. Selecting one lights the full length of the wire through it.
- A **Send** names the value wired into it. On a **Receive** you pick a Send in the side panel, and it reads that value without a wire. Hover either to see ghost lines between them.
- A muted node passes its first input of a matching type to each output. Outputs with no such input are empty. Group Input, Group Output and the material output can't be muted.

## Zip ties

- Several ties can sit along the same wires.
- A tie is removed when fewer than two of its wires are left.
- Ties, frames and notes copy and paste with their nodes. A note is a frame with text, so it moves, resizes and collapses like one.

## Troubleshooting

**T doesn't tie.** The key went to the viewport. Click empty canvas first, then hold T.

**"A zip tie needs two or more wires".** The line crossed fewer than two wires. Drag across at least two, or start the drag on a tie to add one wire to it.

**A Receive has a red badge.** No Send has its name, two Sends share it, or reading it would loop back into its own Send. Hover the badge for which.

**Merging says nothing merges these values.** The selected nodes' first outputs have no merge node for their type, or a texture graph was asked to divide (Blend has no divide mode).

## Options

Preferences > Node Editor.

| Option | Default | What it does |
| --- | --- | --- |
| Slide downstream nodes aside | On | Make room when a node drops into a wire |
| Wire style | Curved | Curved, straight or right-angle wires |
| Dim wires away from the hovered and selected nodes | Off | Fade the rest of the graph while you look at one part |
| One grey for every wire in a grey theme | Off | Wires otherwise take their socket type's shade |
