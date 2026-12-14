# Studio setup

Give your artists the same preferences, shelves, hotkeys and marking menus from a shared folder, and lock the ones they shouldn't change.

## Get it working

1. Make a folder everyone can read, for example `\\server\lila\prefs`. Only the people who manage it need write access.
2. Point Lila at it on each workstation:
   - Set the environment variable `LILA_STUDIO_PREFS=\\server\lila\prefs`.
   - Or put a `studio.json` next to `lila.exe` in your deployed install: `{"prefs": ["\\\\server\\lila\\prefs"]}`. A relative path is read from the install folder.
3. Put prefs files in the folder. They have the same names and layout as an artist's own prefs in `%APPDATA%/Lila/prefs` (`~/.config/Lila/prefs` on Linux, `~/Library/Application Support/Lila/prefs` on macOS). Set things up in your own Lila, then copy the files you want, such as `general.json`, `hotkeys.json` or `shelves/Rigging.json`.
4. Start Lila. The log shows `prefs: studio folder \\server\lila\prefs`.

Values in the studio folder are defaults. Artists can change them to their own, unless they're locked.

## Lock settings

List JSON pointers under `"$locked"` in a studio file. Locked keys always take the studio value, and their rows in **Preferences** are greyed out with "Set by your studio".

```json
{
  "fileDialog": { "allowDelete": false },
  "$locked": ["/fileDialog/allowDelete"]
}
```

- A pointer locks all the settings under it. For example, `"/fileDialog"` locks all file dialog settings.
- `"/"` locks all of the file.
- A locked key with no value in the studio file falls back to Lila's built-in default.

## Studio shelves

A file in `shelves/` in the studio folder appears as a shelf for everyone. If you lock the whole file, the shelf is read-only and its tab shows a lock icon. Artists then can't edit, rename or delete it, or drag buttons in or out.

```json
{
  "items": [
    { "label": "Publish", "tooltip": "Publish the asset", "python": "import studio; studio.publish()" }
  ],
  "$locked": ["/"]
}
```

If it's unlocked, each artist can rearrange it as their own.

Hotkeys (`hotkeys.json`), keymaps (`keymaps/<name>.json`, listed in each artist's Hotkey Editor), naming rules (`naming.json`) and Lila's marking menus (`markingMenus/<name>.json`) work the same way.

A layout in `layouts/<name>.json` appears in everyone's **Layouts** menu. Save one in Lila with **Windows > Layouts > Save Current Layout As...** and copy it from `%APPDATA%/Lila/prefs/layouts`. Artists can't delete or overwrite a studio layout, but one they save under the same name replaces it for them.

Sculpt [brush presets](sculpt-brushes.md#presets) in `brushes/` in the studio folder appear in everyone's Sculpt panel. Artists can't delete them from Lila.

[Option box presets](essentials.md#save-option-box-presets) in `optionPresets/<command>/` in the studio folder, such as `optionPresets/quadRemesh/Crowd Character.json`, appear in that command's **Preset** menu for everyone. Save one in Lila and copy it from **Edit > Show Presets Folder**. An artist's preset of the same name replaces the studio's for them.

## Studio scripts

Lila runs two Python files at startup from `scripts/` in each studio folder, then from the artist's own `%APPDATA%/Lila/scripts`, then from the open folder's `.lila/scripts`:

- `userSetup.py` runs first, before extensions load and before the window exists, like Maya's. Use it for paths, environment variables and imports.
- `userReady.py` runs once the window, its layout and the extensions are ready. Use it for menus, buttons, panels and layouts.

```python
# \\server\lila\prefs\scripts\userReady.py
from lila import ui
import studio

ui.add_action("studio.publish", studio.publish, label="Publish", icon="upload")
ui.add_bar_item("topBar", action="studio.publish", icon="upload")
```

Code in `userSetup.py` that needs the window can wait for it with `lila.events.when_ready(fn)`. Maya tools' `maya.utils.executeDeferred` waits the same way.

A pipeline script can open a project folder with `lila.set_workspace(path)`. To set things up again when the folder or a setting changes, subscribe to the `workspaceChanged` and `prefChanged` events. A launcher can start Lila in a folder with `lila.exe --workspace <folder> [scene]`.

## Updating

Edit the files in the studio folder. Running copies of Lila pick up the change within about 5 seconds, including new or removed shelves.

## Troubleshooting

**Nothing from the studio folder applies.** Check the log for the `prefs: studio folder` line. No line means Lila didn't see `LILA_STUDIO_PREFS` (it must be set before Lila starts) or a `studio.json` beside the `lila.exe` that ran.

**A file is ignored.** It isn't valid JSON, and the log says `is not a valid JSON object`. A running Lila uses the last good version it read.

**An artist is off the network.** Lila keeps a copy of each studio file in `%APPDATA%/Lila/studioCache` and uses it while the folder can't be reached, so locks still apply. It catches up when the folder is back.

**A setting won't change in Preferences.** It's locked by the studio. Take it out of `"$locked"`.

**A studio script doesn't run, or fails.** Each script that runs logs `Running <path>`, and an error in it is logged with its traceback. No line means the file isn't in a `scripts` folder inside a studio folder.

## Options

| Option | What it does |
| --- | --- |
| `LILA_STUDIO_PREFS` | One or more folders, separated by `;` on Windows and `:` on Linux and macOS. The first wins, so list the most specific first: `\\server\lila\shows\nova;\\server\lila\prefs`. Overrides `studio.json`. |
| `studio.json` `"prefs"` | The same list, without an environment variable. |
| `"$locked"` | Per file: the keys artists can't change. |

Settings resolve in this order, later winning: Lila's built-in defaults, studio folders, the artist's own prefs, the project's `.lila` folder. Locked keys skip the last two.

### File dialog settings worth locking

| Key in `general.json` | Default | What it does |
| --- | --- | --- |
| `/fileDialog/allowEdit` | `true` | Rename and new folder. |
| `/fileDialog/allowMove` | `true` | Cut, copy, paste and drag-and-drop. |
| `/fileDialog/allowDelete` | `true` | Delete. Files under source control are marked for delete. Others go to the Recycle Bin or Trash and are never deleted outright. |
| `/fileDialog/native` | `false` | Use the system's file dialog instead of Lila's. |

### Privacy settings worth locking

| Key in `general.json` | Default | What it does |
| --- | --- | --- |
| `/support/allowScene` | `true` | Lets **Help > Save Support Bundle** include the open scene. Lock it `false` to leave scenes out of bundles. |
| `/telemetry/usage` | Ticked at first run | Usage statistics (see [Telemetry and privacy](privacy.md)). |
| `/telemetry/crashSend` | Asked once | Crash reports. `"auto"` sends them, `"ask"` offers to in the crash dialog, and `"off"` never sends them. If it's locked, artists aren't asked. |
