# Control tracks

In Puppeteer a key is for the whole character, and a control can also have its own track on top. The track is either an offset you turn on and off, or keys with their own timing. You can merge it into the character's keys when you're happy with it.

<!-- media: control-tracks.mp4, Manny walking; the left arm gets an offset, toggled off and on, then a keyed wave on its own timing -->

## Get it working

1. Switch to **Animate** mode, select a joint of the character and press **S**. This keys all the controls the character animates at this frame, so each row in the Stacker is a full pose. Auto key does the same.
2. In the **Stacker**, set the key target to **Control** (or press **Alt+K**). The cursor shows a badge while posing goes to tracks.
3. Pose a control, say the left upper arm. It gets a track that stores the change as an offset, which adds the same amount to each frame of the take. It shows under **Tracks** in the Stacker as **Offset**.
4. Click the track's eye to turn it off and on. The character keys under it don't change. The eye beside **All** turns all the character's tracks off and on at once.
5. To animate the track instead, press **S** while the target is **Control**. The control's track gets a key at this frame and becomes a keyed track. Pose and key it at other frames. With the control selected, the Stacker, time slider and Graph Editor list the track's keys, and Stacker gap edits retime the track alone.
6. When it's right, select the control and run **Merge Into Character Keys** from the Tracks **...** menu.

```python
keyTarget("root", target="control")
controlTrack("upperarm_l")              # an offset at zero
characterKey("upperarm_l")              # key the track at the current frame
mergeControlTrack("upperarm_l")
```

## Where an edit goes

| Key target | Posing a control | S |
| --- | --- | --- |
| **Character** | Keys the character keys. If the control has a track, it's still on top, and Lila works out the key so the pose you see is the pose you get. | Keys all the controls the character animates. |
| **Control** | Edits the control's track, which Lila makes on the first edit. An offset track moves its one value. A keyed track keys at the frame. | Keys the selected controls' tracks. |

The target is saved with the scene for each character. A Mixer layer you make active wins over both.

## Troubleshooting

**The Stacker is empty and says the control has no track.** The target is **Control** and the selected control has no track yet. Pose it to make one, or switch the target to **Character** to see the character keys.

**Posing changes every frame instead of this one.** The control's track is an offset. Press **S** with the target on **Control** to key it, or switch to **Character** to key the character keys.

**Merge warns that the control differs from its layered motion.** The merged control is keyed at the character keys and the track's keys only, so between them the curve approximates the sum. The warning gives the largest difference. Undo the merge, add character keys where the difference shows, then merge again.

**Paste says the copied keys are a track's (or the character's).** Track keys add to a pose and character keys are a pose, so you can only paste them onto their own kind.

## Retiming, copying and mirroring

- Retiming the character keys (gaps, create, delete, insert) moves the keys of all the tracks with them, so accents still line up with the motion they belong to. Retiming a track moves only that track.
- Copy, paste, insert and reset work on what the Stacker lists. Reset on a track sets its added change back to zero.
- **Mirror** on a track writes the mirrored keys to the opposite control's track, making it if needed.
- Marks (breakdown, extreme) belong to the character keys.
- Exports (FBX, glTF, Unreal through LilaLink) are sampled from the evaluated skeleton, so they include the character keys plus all the tracks that are on.
- Each track is an additive animation layer named `<control>_track`. The **Anim Layers** panel shows them, but the Mixer doesn't.
