# Strings

Pose a character by dragging any joint. You pick a mode for how the body moves with it. The joint can turn its children, swing the body, reach with its limb, or move the full body. You don't need to build a rig first, and each drag sets ordinary keys on the joints.

> **Not ready for use:** the Puppeteer extension stays off until you turn on **Auto Load** for it in **Windows > Extension Manager**. Expect broken tools and lost work.

<!-- media: strings-modes.mp4, Manny posed in each mode from the Spinner arc -->

## Get it working

1. To make a character, select the top joint and run **Puppeteer > Create Character** (or `puppeteerCharacter("root", template="UE5_Manny")`). Templates bring the character's contacts and lines of action with them.
2. Switch to **Animate** mode and select a joint. The Spinner appears on it.
3. Click a segment of the arc on the Spinner's left to pick the mode, top to bottom: **Default**, **Free**, **Forward**, **Backward**, **Bidirectional**, **IK**, **Full Body**. Right-click **Forward**, **Backward** or **Bidirectional** for its **All** variant (a bar along the segment shows it). You can also hold **U** and right-drag in the viewport for the modes' marking menu, or use the hotkeys below.
4. Drag the Spinner. With the feet as contacts, dragging the knee in **Backward** swings the body round the planted foot, and dragging the hips in **IK** crouches over the feet.

```python
stringsPose("hips", mode="ik", by=[0, -10, 0])
```

| Mode | Keys | What moves |
| --- | --- | --- |
| Default | Alt+Q | Each joint poses the way the character's rules say (the **Modes** layer of the Rules editor). Without a rule, a move bends the limb (IK) and a turn is Forward. The readout names the mode it picked. |
| Free | Alt+E | The joint moves alone. Its children keep their world rotation when it turns. When it moves, their position doesn't change either, so the bones either side change length. |
| Forward | Alt+A | The joint turns and its children follow. Pins and contacts below it don't move if they're outside its own limb. For example, you can turn the chest without moving a pinned hand, or the hips without moving the planted feet. |
| Forward All | Alt+Shift+A | Plain FK. All joints below follow, including pins and contacts. |
| Backward | Alt+S | The hierarchy reverses at the joint. Held joints don't move and the body swings. |
| Backward All | Alt+Shift+S | The body swings rigidly round the anchor. Other contacts move with it. |
| Bidirectional | Alt+D | Both sides move. A turn swings the parts below and the body above half each round the joint. A move takes the body half way and the limb reaches the rest. Holds outside the parts below don't move. |
| All | Alt+Shift+Q | Bidirectional without holds. Both sides turn rigidly, and a move takes the full body with it. |
| IK | Alt+W | The joint's limb bends to put it where you drag. Scroll the wheel during the drag to bend more or fewer bones. The bending bones are drawn. |
| Full Body | Alt+Shift+W | The whole body moves to put the joint there. Contacts and pins don't move. |

**Isolate Rotation** (**U** + left drag, or **Puppeteer > Strings**) preserves the isolated joints' world rotation while a drag moves them, so the head is still level when you turn the chest. It applies in Default, Forward, Backward and Bidirectional. The head and hands are isolated unless the character's rules say otherwise.

Zero, breakdowns, tweens and **Mirror Pose** go through the current mode too. **Mirror Pose** on a leg in Backward leaves its foot planted and swings the body instead. A breakdown in **Forward All**, **All** or **Free** blends each joint in its parent's space and lets contacts move.

## Contacts, limbs and glue

- **Contacts** are the joints that don't move while you pose the rest. They're the feet by default. Select joints and run **Puppeteer > Strings > Contacts from Selection** to change them for this character. **Contacts Hold** turns them off for a while.
- **Limbs** are the joints that bend together in IK. Select a limb's top joint, then its end, and run **Limb from Selection**. **Reset Strings Rules** goes back to the template's.
- **Glue** joins two or more things while you pose, like two hands on a prop. **Attach to Last Selected** makes the others follow the last one, like a space switch that is never keyed. **Unglue** frees them.
- The character's Attribute Editor has a **Strings** section listing its contacts and limbs.

## Rules editor

Run **Puppeteer > Strings Rules** (or **Edit Rules** in the Attribute Editor) to see the selected character's joints from the front with its rules drawn on them. Pick what to edit on the strip at the top:

- **Contacts**: click a joint to make it a contact or stop it being one.
- **Isolate**: click a joint to isolate it (drawn squared) or stop isolating it.
- **Modes**: click a joint to pick the mode it poses in under Default.
- **Limbs** and **Lines**: drag from a joint to one below it (either way round) to add a limb or a line of action. Click a limb or line to remove it.
- **Test**: drag a joint to pose the character through its rules in the current mode. The pose shows in the viewport while you drag. It goes back when you release, so you don't need to undo.

## Across frames

Shift + drag on the time slider to select a range, and Shift + click to drop it. Dragging a joint then applies to every key in the range. Each frame is solved on its own pose, so planted feet are still planted on each one. While you drag, the ghosts spread across the range (past frames in the before colour, later ones in the after colour, fading with the falloff) and the motion trail shows the result of each frame.

<!-- media: strings-range.mp4, a range on the time slider with its ramps, the hips dragged across a walk with Pivot, ghosts and trail following -->

- **Falloff**: The range draws as a plateau with a ramp each side, and its height is the share of the edit each frame takes. Drag a ramp's foot (bottom of the time slider) to set that side's falloff, or **Ctrl** + drag to set both. Drag the range's edges (top) to resize it. Right-click the time slider for **Falloff Type**: **Smooth**, **Linear**, **Sharp** (drops fast from the range), **Soft** (holds, then drops) or **Constant**.
- **Key Every** (same menu): **Keys Only** moves the keys already there. **Frame** or **2 Frames** and up also keys every n frames across the range and its falloff, and the pose of frames outside it doesn't change. Use **Frame** for mocap and dense motion.
- **Rotation Type**: **Local** turns each frame about the joint where it is on that frame. **Pivot** swings each frame about where the joint is now, so its path turns too. You can use it to turn the hips across a walk and change the walk's direction. Pivot needs a joint the mode can move (the hips, or any joint in IK, Backward or Full Body). Other joints turn in place and the result says so.
- **Tween**: With a range selected, the Spinner's bottom arc tweens the range instead of breaking down one frame. Drag right to take the range's frames toward the inbetween of the poses either side of the range, or left to push them away from it. **Tween Range** does it as a command.

- **Smooth Poses Over Range** averages full poses with their neighbours, then puts pins and contacts back.
- **Overshoot** continues the motion since the previous key past the pose.
- `stringsBlend(time=…)` blends toward another frame's pose, or toward zero without a time; `channels="translate"` resets only bone lengths.
- **Zero Pose** zeroes rotations in the current mode. **Zero Relative to Last** zeroes the others without moving the last selected joint.
- **Range Edits on a Layer** keys range edits onto the additive layer `StringsEdits` instead of the base animation. Lower the layer's weight to compare, or delete it to drop the edit.
- **Retime Range** retimes the motion inside the range in place. Its option box sets **Ease In** and **Ease Out** (1 starts or settles slowly, -1 at double speed). Every frame in the range is keyed, so it works on mocap as well as keys, and the poses outside the range don't change. It is also on the time slider's right-click menu while a range is selected, with **Smooth Poses Over Range** and **Fill Inbetweens**.
- **Motion Trail** draws the selected joint's path over the range. Drag a frame on the trail to put the joint there on that frame.

### In the Curve Overlay

Press **Space** in Animate mode for the Curve Overlay. Ctrl + Shift + drag on its frame strip selects the same range as the time slider, and Ctrl + Shift + click drops it. Shift + drag moves the range's edges and ramp feet there too. With a range selected:

- Shift + drag a key or curve inside the range up or down to move all the range's frames by the drag, eased across the falloff. Selected keys move all their curves together. To move keys in time, drop the range first.
- The row beside **Graph Editor** sets the falloff type (click to cycle), **Local** or **Pivot**, and **Keys** or **Every n** (click to cycle). Drag **Tween** right to put the range on the line between the values either side of it, left to exaggerate.

```python
curveRangeEdit(channels=["hips.translateY"], offset=-8, range=[0.5, 1.0], falloff=6, falloffType="linear", every=1)
```

## Breakdowns and inbetweens

Drag the Spinner's bottom arc left to blend toward the previous key's pose, or right to blend toward the next. Dragging past the ends overshoots. Rotations blend in their parents' space, so hands move on arcs instead of cutting across. Contacts blend in world space, so planted feet don't slide.

```python
stringsBreakdown("hips", weight=0.5, favour=0.5, parts={"head": 0.2})
```

While dragging the slider, move down to make the hands, feet and head lag the body, up to make them lead (`favour`). Their arcs from the previous key's pose to the next draw while you drag. `parts` gives a joint and the joints below it their own weight.

**Breakdown Parts** sets that per part by brushing. Brush over the mesh and the part under the brush (the joint that dominates the skin there, with its children) takes the brush's share of the slider. **Ctrl + wheel** sets the share, and at 0% the part doesn't move. **Ctrl + drag** clears. **Clear Breakdown Parts** clears them all.

**Fill Inbetweens** keys every frame between the keys of the range, on ones, twos or threes. A curve sets the spacing (linear, ease in, ease out, ease in and out).

## Line of action

Run **Puppeteer > Strings > Line of Action** and draw along the body or a limb. The nearest line bends to the stroke's shape, scaled to its length and starting from where it is. Contacts and pins don't move. The stroke is a curve you can drag to adjust until the selection changes.

- **L** picks a line to use instead of the nearest. The character's lines come from its template (Manny has body, spine, arms and legs). Add one with `stringsRules("manny", addLine=["tail", "tail_01", "tail_12"])`.
- **Shift + drag** from one joint to another along the body uses that path for the next strokes, any joint down to any joint below it. A path that starts below the hips bends alone and the joints above it don't turn.
- **Ctrl + wheel** turns the plane strokes are drawn on about the world's up, 15 degrees a step, for staging a pose away from the camera.
- With a range selected on the time slider, the stroke poses all the keys in it. **T** (Travel) instead slides the body along the stroke across the range, for a path of motion.
- Bone CVs and spline chain controls on the line move onto the stroke too, so [Bend Bones](bend-bones.md) and spline chains follow its curve.

```python
lineOfAction("manny", line="body", stroke=[[0, 95, 0], [0, 130, 12], [0, 160, 40]])
```

## Unreal

To pose the character in Unreal the same way, map its root to the skeletal mesh (`unrealMap`) and run `unrealStringsRig("manny")`. LilaLink makes a Control Rig `CR_<mesh>_Strings` beside the mesh with a control on the hips, each limb and line end and each contact (`LS_<bone>`). Dragging one poses its bone through a **Lila Strings** node, and contacts don't move. Each control has a **Mode** channel (with all the modes above) and an **Isolate Rotation** channel. You can set or key them in the Control Rig's animation details. They start at the current mode and Isolate Rotation setting, or pass `mode="ik"`, `isolate=True`. The nodes solve the same way as Lila, including joint limits and the rules' per-joint modes, so the same drag gives the same pose in both. Until you move a control, the other controls can move its bone. Once you move it, the bone holds where you put it. `stringsRuleWeb("manny", file="manny_rules.json")` writes the rules the nodes read.

Pins, locked IK chains, glue and attach go too. Each pinned joint, locked chain's end and glued or attached joint gets a control, and the controls get switches you can set or key:

- **Pin**: All controls have this switch. It starts on if the joint is pinned in Lila. A pinned bone doesn't move while you pose the others, whether or not it's a contact.
- **Lock**: Each IK chain's end has this switch. It starts on if the chain is locked now. A locked chain bends like Lila's IK chain, with the same solver (two-bone, FABRIK or spline), pole and pole angle. Joint limits, preferred angles, softness and stretch match too. Its end turns to the controller by its align weight. A keyed lock goes into a Level Sequence beside the rig (`LS_<rig>`, or the `sequence` flag) as keys on the Lock channel, one wherever the lock turns on or off.
- **Glue** and **Attach**: Each glue or attach set has one switch. It's on the set's first joint (glue) or the joint the others follow (attach), and it's named after the others (**Glue hand_r**). Turning it off frees them.

A prop or another character's joint in a glue or attach set gets a control of its own in the rig (`LS_x_<name>`), where it is in Lila, and the rig's Level Sequence binds the character's actor (labelled after the rig). Send the prop to Unreal first, because its actor is found by the prop's name. One member leads and the rest follow it, one way. In an attach set the last selected leads. In a glue set the heaviest leads (a character over a prop, the larger skeleton over the smaller, the first on a tie). A prop that follows is attached to the bone it is glued to. A prop that leads, or another character's joint, drives its `LS_x_` control, so moving the prop's actor or posing the other character poses this one. Build both characters' rigs. Send again with `unrealStringsRig` after changing pins, chains or glue.

## Troubleshooting

**"posed Forward" after a Backward or IK drag.** The joint is above the hips, so there is no body to swing or limb to bend. Grab a joint at or below the hips, or use Full Body.

**A foot slides during a drag.** It isn't a contact or pinned. Add it with **Contacts from Selection**, pin it, or turn **Contacts Hold** back on.

**"no frames to pose in the range".** The range has no keys. Set **Key Every** to **Frame** on the time slider's right-click menu, or pass `every=1`.

**A Pivot turn left the path where it was.** The joint can't move in the current mode (a spine joint in Forward), so it turned in place. Turn the hips, or switch to a mode that moves the joint.

**Isolate Rotation does nothing.** The mode is IK, Full Body or an All variant, which ignore it, or the joint isn't isolated. Check the Rules editor's **Isolate** layer.

**The line of action bends the wrong part.** It took the line nearest the stroke. Press **L** to pick the line, or select a joint of the character you mean first.

**A breakdown says there is no previous or next key.** The joints have no key on that side of the current frame.

**"nothing given is animated" from Retime Range.** The selected joints have no keys. Select the character or its keyed joints.

**Dragging one control in Unreal pulls another limb back.** That limb's control was moved earlier, so it holds the limb there. Move it with the limb, reset it to where it started, or remove its node from the rig.

**"No bone named ..., which the rule web poses" in the Control Rig.** The skeletal mesh lacks a joint Lila poses. Export the skeleton with all its deform joints, then run `unrealStringsRig` again.

**Old rigs show deprecated Lila Strings Forward, Backward, IK or Full Body nodes.** They still pose as before. Run `unrealStringsRig` again to rebuild the rig with **Lila Strings** nodes and mode channels, or upgrade the nodes in the Control Rig editor (Forward becomes **Forward All**).

**"the IK chain to hand_l isn't solved as Lila solves it" from unrealStringsRig.** A joint of the chain isn't a deform joint, so the skeletal mesh has no bone for it. Export the skeleton with all the chain's joints, then run `unrealStringsRig` again.

**A glued hand doesn't follow in Unreal.** Its **Glue** switch is off, or the hand leads the set, so the prop follows the hand instead. **"no actor labelled ..."** from `unrealStringsRig` means the prop wasn't in the level. Send it, then run `unrealStringsRig` again.

**"build ...'s Strings rig too" from unrealStringsRig.** The other character leads the glue but has no rig in the level yet. Run `unrealStringsRig` for it, then for this character again.

**"give skeletalMesh" from unrealStringsRig.** The character's root isn't mapped to a skeletal mesh. Map it with `unrealMap`, or pass `skeletalMesh="/Game/..."`.
