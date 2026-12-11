# Apprentice

Lessons you follow step by step in your own scene, and the tools to record your own. Open them from **Help > Apprentice > Learn**.

> **Experimental:** Apprentice is subject to change. Lessons, recordings and progress may stop loading after an update until it is released. Feedback is welcome.

<!-- TODO image: the Lesson panel beside the viewport, a step half done with one check ticked (images/apprentice/step-panel.png) -->

## Follow a lesson

1. Open **Help > Apprentice > Learn** and press **Start** on a lesson.
2. The **Lesson** panel shows the step, its checks and the keys to press. The keys are your own, so they follow your keymap.
3. Work in the viewport. Each check ticks when your scene matches it, and **Next** lights up when they all pass.
4. Stuck? **Hint** gives a nudge, one at a time. **Show Me** points at the button the step uses. **Do It for Me** does the step in your scene as one undo step.

A light wireframe in the viewport shows what the step should end with. The ghost button in the panel's header hides it, and it goes once the step passes.

To make your own version instead of a copy, tick **Make It Yours** in the panel's **...** menu. Only the checks that ask whether the work exists still run, such as having a mesh or UVs. A lesson can lock this.

Close the **Lesson** panel to keep the viewport clear. The step and its checks then show in the viewport's corner, and **Help > Apprentice** has Next, Hint, Show Me and Do It for Me to bind to keys.

You can close Lila halfway. **Resume** opens your own scene at the step you left. **Chapters** in the panel's **...** menu skips straight to a chapter's starting scene.

## Record a lesson

1. Start from the scene the learner starts from, usually an empty one.
2. **Help > Apprentice > Record Lesson** (Ctrl+Alt+R) starts recording. The **Recording** panel opens and lists the steps as you make them.
3. Work as you normally would. Each edit becomes a step: repeats of the same edit stay one step, a selection starts the step it's for, and framing or changing views is left out. Press **Drop Lesson Marker** (Ctrl+Alt+M) to end a step that spans several edits, or turn on **Steps From Markers Only** to make steps only where you drop markers.
4. **Stop Recording** in the panel (or Ctrl+Alt+R) stops. The take opens in the **Lesson Editor**, cut into steps and grouped into chapters by the kind of work, with the suggested checks already in use. **Open a Take** on the **Learn** panel opens an earlier one.

## Edit it into a lesson

1. Pick a step on the left. Give it a title and write what the learner does under **Instructions**.
2. To name a key, type the tool's name in **Insert hotkey** and pick it. The learner sees their own binding for it.
3. Under **Checks**, press **Skip** on any check you don't want. Lila suggests them from what the step changed, such as a new mesh, its shape, or an unwrap. A shape check compares the learner's mesh with yours, wherever they put it. Widen a range if the step allows more than one good result.
4. Under **Hints**, write a nudge per line for learners who get stuck. Under **Show Me points at**, tick what **Show Me** should point at.
5. To cut a mistake, tick its commands under **Solution** and press **Trim Ticked**. The steps after it are replayed so their scenes still match. **Re-record Step** opens the step's starting scene and records it again. Press it again to use the new take.
6. **Verify** replays the steps from their starting scenes and runs their checks.
7. **Thumbnail From View** in the editor's **...** menu captures the active view for the lesson's card.
8. **Save** puts the lesson in your lessons folder, and **Learn** lists it.

Sculpt and paint strokes don't record as commands, so a step with them can't be replayed. The editor says so on the step. **Do It for Me** then opens the step's finished scene, and **Verify** runs the checks on that scene. To change such a step, use **Re-record Step**.

To leave a note on a take, move the **Watch** slider to the moment, type the note and press Enter. Notes are kept per person, so someone reviewing your take adds their own beside yours.

**Save as Built-in** writes the lesson into `resources/lessons` of the Lila source tree, so it ships with Lila. It only shows in a build made from source.

## Troubleshooting

**A step says it no longer replays.** A command in it fails on the scene the step starts from, often after trimming the step before it. Re-record that step, or trim the command that fails.

**A check never ticks for learners.** Its range is too tight. Open the lesson with **Edit Lesson** in its **...** menu on the Learn card, widen the numbers on the check, and save.

**Show Me does nothing.** The step has nothing ticked under **Show Me points at**.

**Verify reports a missing command or action.** The lesson was made with a Lila or extension that had it. Load the extension, or re-record the step.

## Options

| Where | What it does |
| --- | --- |
| Lesson id | Stays the same forever. Progress is saved against it, so changing it starts learners over. |
| About N min | Shown on the lesson's card. |
| **Auto-Chapter** | Regroups the steps into chapters by the kind of work: model, UVs or texture. A pause of two minutes or more also starts a chapter. |
| **How It Presents** | In the editor's **...** menu. Whether a passed step moves on by itself, which help the panel offers, whether learners see how close a check is, and whether they can switch to **Make It Yours**. |
| **Add Check** | Adds a check of any kind to the step, to tune in its fields. |
| Chapter title | Double-click a chapter on the left to rename it. Right-click a step to start a chapter there or merge its chapter into the one before. |
| Steps | Right-click a step to merge it into the one before, or delete it. After a delete, the steps that follow are replayed. |

Lessons are folders with a `lesson.json`, its text in `strings/en.json` and a scene per step in `checkpoints`. Your lessons are in the `lessons` folder of your Lila settings, which the **Lessons Folder** button on the Learn panel opens.

From Python, `lila.lessons` does the same as the panels:

```python
import lila.lessons as lessons
lessons.record()
lessons.marker("Extrude the top")
take = lessons.stop()
lessons.from_recording(take, title="Teddy bear", id="teddy-bear")
lessons.accept_checks()
lessons.save()
print(lessons.verify("teddy-bear"))
```
