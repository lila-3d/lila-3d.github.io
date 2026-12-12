# Timelapse

Lila can record a scene's undo history and save it with the scene. When you open the scene again, the undo steps are still there, and you can render your session as a video of the model building up.

<!-- TODO: timelapse clip of a sculpt from sphere to finished head -->

## Get it working

1. Open or save the scene you want to record, then turn on **Edit > Record History**. The Undo History panel has the same toggle as **Record**. To record all your scenes, turn on **Record history by default** under **Undo** in the General preferences. Turning recording off in a scene still turns it off for that scene.
2. Work as usual. Sculpt strokes are recorded one by one. Save the scene to save the history with it.
3. When you want the video, leave sculpt mode and open the Render toolkit. Pick **Timelapse** at the top, choose how long it lasts and how the camera moves, then click **Render Timelapse**. **Render > Render Timelapse** runs it again with the same settings.
4. The video goes to the `renders` folder next to the scene, named after the scene with `_timelapse`, unless you type a name under **Video**. **Render > Open Last Render** plays it.

```python
undoHistoryRecord()
renderTimelapse(write="video", duration=20, spin="object", finale=4)
```

The video uses the lighting and render settings you have now, including for steps from before you set them up. Set **Look** to **Recorded** to use the look each step had instead. Cameras stay as they are now either way.

Other objects appear at the step you made them. To have a floor or a backdrop there from the first frame, right-click it in the Outliner and turn on **Rendering > Always in Timelapse**.

## Troubleshooting

**I undid past something and then made an edit, so redo is gone.** Use **Edit > Bring Back from History** to copy the object back into the scene from any step that had it.

**Render Timelapse is greyed out.** The scene isn't recording. Turn on **Edit > Record History**, or **Record History** in the Render toolkit. Only what you do after that is recorded.

**The undo steps are gone after opening the scene.** The history file is saved when the scene is saved. Steps after the last save aren't in it. The file is stored in the `undo` folder of your workspace, or of your user settings without a workspace. Copying only the `.lila` file to another machine leaves it behind.

**The video shows work I undid.** It shouldn't by default. Undone work is left out unless **Undone** is on.

**The orbit is framed too wide early on.** The orbit frames the finished model from the first frame, which keeps the camera from zooming as the model grows. Select the part you want framed before rendering.

**The history file is large.** Steps that change big meshes cost the most. Each one stores the parts of the mesh that changed. **Edit > Delete Recorded History** removes the file and stops recording. The Undo History panel shows the file's size at the bottom.
