# Getting started

Make a cube, orbit around it, move it and save it. The mouse and keys are the same as Maya's.

<!-- TODO image: persp view with a cube selected and the move manipulator showing (images/getting-started/first-cube.png) -->

## Get it working

1. Start Lila and click **New Scene** on the welcome screen. **Enter** reopens your last scene instead.
2. Choose **Create > Polygon Primitives > Cube**.
3. Hold **Alt** and drag with the left mouse button to orbit around it.
4. Press **W** and drag an arrow to move it.
5. Press **Ctrl+S** to save it as a `.lila` scene.

## Move the camera

| Do | To |
| --- | --- |
| **Alt+left-drag** | Orbit (pans in the front, side and top views) |
| **Alt+middle-drag** | Pan |
| **Alt+right-drag** or scroll | Zoom |
| **F** | Frame the selection |
| **A** | Frame everything |
| **[** and **]** | Undo and redo camera moves |
| **Space** (tap) | Switch between one view and four |

You can also drag the view cube in the corner. Left-drag orbits, middle-drag pans and right-drag zooms.

## Select

| Do | To |
| --- | --- |
| Click, or drag a box | Select |
| **Shift**+click | Toggle |
| **Ctrl**+click | Deselect |
| **Ctrl+Shift**+click | Add |
| **Shift+1**, **Shift+2**, **Shift+3** | Vertex, edge or face mode |
| **Shift+\`** | Back to object mode |
| Right-click an object | Marking menu with its component modes |

## Transform

| Press | Tool |
| --- | --- |
| **Q** | Select |
| **W** | Move |
| **E** | Rotate |
| **R** | Scale |
| **D** (hold) | Move the pivot |
| **X**, **C**, **V** (hold) | Snap to grid, edge or vertex while dragging |

Hold **W**, **E** or **R** and left-click for that tool's marking menu, which has world or object space, pivot editing and soft select.

## See it differently

| Press | Shows |
| --- | --- |
| **4** | Wireframe |
| **5** | Shaded |
| **6** | Textured |
| **7** | Scene lights on/off (doesn't affect the environment) |
| **1**, **2**, **3** | Smooth preview off, cage, on |
| **Ctrl+1** | Only the selection (isolate) |
| **H** | Hide or show the selection |
| **Ctrl+Shift+H** | Show what you last hid |

## Find the rest

- The compass at the foot of the tool box opens the **Guide**. Pick or type what you want to make, such as terrain or a garment, and it lists the tools for it in order. **Show** points at each tool in the window.
- **Ctrl+T** searches menu commands by name.
- Hold **F1** to see all the hotkeys. You can change them in **Edit > Hotkey Editor**.
- To bring your Maya hotkeys, use **Import from Maya** in the Hotkey Editor. It reads a hotkey set from `Documents/maya/<version>/prefs/hotkeys` (`.mhk`, or `userHotkeys.mel` from older Maya). Custom scripts and Maya-only commands are listed as skipped.
- You can have several hotkey sets. Switch between them with the **Keymap** list at the top of the Hotkey Editor. Its **...** menu makes, renames, imports and exports them. To share one, send someone its `.lilakeys` file.
- Hotkeys follow the letters printed on your keys, so **Z** undoes on any layout. To use their positions on a US keyboard instead, set **Preferences > Interface > Input > Hotkeys follow** to **Key positions (US layout)**. The number keys always work by position, so AZERTY users press them unshifted.
- Hold **Space** for the hotbox, which has every menu at the cursor.
- The menu bar shows the menus for what you're doing. A sculpt tool shows **Sculpt**, the UV editor shows **UV** and a joint selection shows **Rig**. **F3** to **F7** pin the Model, Rig, Animate, Texture or Level menus until you press the key again. Turn on **Preferences > Interface > Window > All menus** to always show all of them.
- The tabs at the top (**Model**, **UV**, **Sculpt**, **Texture**, **Bake**, **Rig**, **Animate**, **Level**, more under **+**) arrange the panels for that work. All tools and menus work in any of them.
- Right-click the row along the top of a viewport and choose **Customize Header...** to put any command on it, or a menu of your own commands.
- A small triangle in the corner of a panel button means it has options. Click the corner, or right-click or **Shift**+click the button, to open them.
- **Z** or **Ctrl+Z** undoes, **Shift+Z** redoes, **G** repeats the last command.

## Troubleshooting

**Alt+drag moves the window instead of the camera.** A window manager or tool such as AutoHotkey takes Alt+drag first. Turn off its Alt binding.

**The object vanished.** It's hidden (**Display > Show All**) or out of view (**A** frames everything).

**A key does something else.** The active tool is using that key. Press **Esc** or **Q**.

**A menu is missing from the menu bar.** It belongs to other work. Find it by holding **Space** for the hotbox or pressing **Ctrl+T**.

**Text and icons are too small on a 4K screen.** Set **Preferences > Interface > Window > UI scale** and restart Lila.

**The shelf is gone.** It's hidden by default. **\`** opens the floating shelf, and **Preferences > Interface > Window > Shelf** docks it.

## Next

- [Essentials](essentials.md) covers what to know on day one, such as snapping, pivots and creating primitives in place.
- [Duplicate and instance](duplicate.md).
