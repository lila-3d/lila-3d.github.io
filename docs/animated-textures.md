# Animated textures

Play a numbered image sequence on your mesh over the timeline and key its speed. You can export it as a flipbook sheet that plays in Unreal.

## Get it working

1. Open the texture set in the Texture Graph and add an **Image Sequence** node.
2. In **File**, pick any one frame, such as `fire_0012.png`. Files in that folder with the same name and a different number join the sequence, in number order.
3. Link the node's **Out** to the Material Output's **Base Color**.
4. Scrub or play the timeline. The viewport shows the sequence's first file on **Start Frame** and moves one file per scene frame.

To key the speed, right-click **Speed** in the node's panel and choose **Make Keyable**. The texture set gains a **Seq Speed** channel (named after the node) that you key in the Channel Box and shape in the Graph Editor like any other. Any number parameter of any texture node takes **Make Keyable** the same way.

Slowed down, a sequence steps from file to file. Set **Interpolation** to **Motion** and Lila works out how the image moves between each pair of files, then moves it partway for the frames in between, instead of fading. Open `resources/examples/ImageSequenceMotion/ImageSequenceMotion.lila` in Lila's folder to try it.

To place frames by hand instead, set **Timing** to **Frame** and key **Frame**. The node shows the file **Frame** names, counting the first file as 0, and ignores **Start Frame** and **Speed**.

```python
texAddNode("FireTex", "imageSequence", name="Seq")
texSetValue("FireTex", "Seq.file", "C:/fx/fire_0001.png")
texConnect("FireTex", "Seq.out", "Output.baseColor")
texDriveValue("FireTex", "Seq.speed")
setKeyframe("FireTex.Seq_speed", time=0.0, value=1.0)
setKeyframe("FireTex.Seq_speed", time=2.0, value=0.25)
```

## Send it to Unreal

1. Set the playback range to the frames you want, then choose **Texture > Export Flipbook**. Lila writes one sheet per channel into `textures/<set>`, named `<set>_<channel>_flipbook_<columns>x<rows>.png`, and logs the columns, rows and fps.
2. Import the sheet into Unreal.
3. With Unreal connected, choose **Texture > Flipbook Materials in Unreal**. It creates the material function `MF_LilaFlipbook`, plus `M_LilaFlipbook` and `M_LilaFlipbookTranslucent` built on it.
4. Drop `MF_LilaFlipbook` into your own material, or make an instance of one of the two materials. Set **Flipbook** to the sheet, and **Columns**, **Rows** and **FPS** to what the export logged.

## Troubleshooting

**The node is black.** No file matches. A `#` pattern such as `fire_####.png` must have as many `#` as the files have digits, and the folder must resolve. Relative paths are looked up in the workspace, then the scene's folder.

**The wrong files play.** The frame number is the last run of digits in the name. In `fire_v2_0012.png` that is `0012`, but in `fire_0012_v2.png` it is `2`. Rename the files or use `#` to mark the number.

**The sequence jumps when the speed changes.** Key **Speed**, not **Offset**. A keyed speed adds up over the frames since **Start Frame**, so the sequence continues from where it was. A speed typed into the field without **Make Keyable** applies to the full shot.

**Slowed down, it steps.** Set **Interpolation** to **Motion** to move the image between files, or **Blend** to crossfade. In Unreal, set **Blend** to 1. Unreal's flipbook only crossfades.

**Motion smears or ghosts.** Motion matches each part of one file to where it went in the next, and some things have no match. Parts that move far between files, things that pass in front of each other, and see-through effects such as smoke over a background come out smeared. Turn on **Show Motion** to see what Lila found: red is motion to the right, green upwards, and mid grey is still. Where it's wrong, try **Motion Quality** on **Accurate**, render the sequence at more frames, or use **Blend**.

**Playback stutters the first time through.** Lila works out the motion for each pair of files the first time it shows them, and keeps it in a `.lilaflow` folder beside the files, or in Lila's cache folder when that folder can't be written. Later passes read it from there. Delete the folder to work it out again.

**Export Maps writes a still.** It writes the current frame. Use **Export Flipbook** for the animation.

**The last cells of the sheet play as blank frames in Unreal.** The sheet has more cells than frames. Set **Frames** on `MF_LilaFlipbook` to the frame count the export logged.

## Options

Image Sequence node:

| Option | Default | What it does |
| --- | --- | --- |
| **Timing** | Speed | Speed plays from **Start Frame** at **Speed**. Frame shows the file **Frame** names. |
| **Frame** | `0` | With **Timing** on Frame, the file shown, 0 for the first. Key it to place the sequence over time. |
| **Start Frame** | `1` | The scene frame the first file shows on. |
| **Offset** | `0` | Files added to the position: into the sequence at **Start Frame**, or onto **Frame**. |
| **Frames** | `0` | How many files play before **After End** applies. 0 plays them all. |
| **Speed** | `1` | Files per scene frame. Negative plays backwards. |
| **After End** | Loop | Loop, Hold on the end frame, or Ping Pong. |
| **Interpolation** | Hold | Hold shows one file at a time. Blend crossfades into the next. Motion moves the image towards the next. |
| **Motion Quality** | Fast | With Motion, Fast works the motion out at up to 256 texels across. Accurate goes up to 640 and takes several times longer. |
| **Show Motion** | Off | With Motion, shows the motion instead of the image. |

`texExportFlipbook`:

| Option | Default | What it does |
| --- | --- | --- |
| `startFrame`, `endFrame` | Playback range | The scene frames written. |
| `step` | `1` | Scene frames between cells. 2 writes every other frame and halves the fps. |
| `columns` | `0` | Cells per row. 0 makes the sheet as square as the frame count allows. |
| `cellSize` | `256` | Width of one frame in the sheet, in pixels. |
| `channels` | All | Which channels get a sheet. |

`MF_LilaFlipbook` also takes **FrameOffset**, **AfterEnd** (0 loop, 1 hold, 2 ping pong) and **Frame**. **Frame** shows that frame and ignores time, so a parameter or curve can drive the playhead.
