# Telemetry and privacy

What Lila sends when you opt in, and how to turn it off.

Usage statistics and crash reports are separate settings, in **Help > Telemetry and Privacy** or **Preferences > General > Telemetry**. Usage statistics are a checkbox on the first-run screen, and start ticked there. Lila starts collecting them once you finish that setup. Crash reports are asked about once, in their own dialog: **Send automatically** (preselected), **Ask me each time** or **Never send**. **What's Sent...** shows the data queued on your machine.

## What it's used for

Lila is free and made by one developer. I use telemetry to decide what to work on next:

- Which tools get used, so they get the polish, and which don't.
- Where Lila crashes, on which GPUs and versions, so the worst crashes get fixed first.
- Whether people keep using Lila after the first week, and whether a release changed that.
- How many people come from Maya, Blender or elsewhere, and how many work in studios.
- How many people use the Unreal link and which Unreal versions to support.

It's never sold, never used for advertising, and never shared except as totals, such as "40% of users came from Maya". If Lila is ever funded or acquired, those totals may be shown to the people involved, but the data itself stays under this page's terms.

## What's sent

Usage statistics, once per session:

| When | What |
| --- | --- |
| Lila starts | Lila version, OS and language. GPU model and memory, RAM (rounded to a range) and display count. Whether Lila came from Steam, the installer or a source build, and how long ago it was installed (as a range). How many extensions are loaded. Whether the welcome screen is set to open at startup. |
| Lila closes | Session length, minutes you were actively using it, and how it ended (closed, crashed, interrupted or the computer shutting down). How long Lila took to open, and how long until your first edit and first save. Whether it was your first session. Your GPU model, and whether Lila came from Steam, the installer or a source build. How many times each built-in command ran, and whether from the UI, Python or an AI agent. How many extension or script commands ran (counted, never named). How often the Unreal link was used, and the Unreal version. Your GPU driver and its shader compiler. Whether the path-traced view was used, and whether the driver could build it. |
| You turn off **Show welcome at startup** | How long ago Lila was installed (as a range) |
| You're offered an Apprentice lesson, or start, skip or finish one | Which lesson and chapter, and how long ago Lila was installed (as a range) |
| You answer the optional questions | Your role, team size and the 3D app you used before Lila |

Crash reports are sent each time Lila crashes with **Crash reports** set to **Send automatically**. With **Ask me each time**, a report is only sent if you choose **Send Report and Restart Lila** or **Send Report and Close** in the crash dialog. With **Never send**, the crash dialog doesn't offer it. A report sends:

- The crash report, which has the call stack and the names of the last commands you ran. It also has your Lila and Windows versions, and your GPU and driver. Your username, computer name, file paths, log and command arguments are removed before it's sent.
- A minidump, which is a snapshot of the memory Lila was using around the crash (the crashed code and the data it was working on). Your username and computer name are blanked out of the file paths in it before it's sent. Sentry reads the call stack out of it and then discards it.

To send a report you didn't send at the time, run `lilacrash.exe --send <folder>` from Lila's install folder, with the report's folder from **Help > Open Crash Reports Folder**.

All of it is tied to a random ID made when Lila is installed, not to you, your account or your machine.

## Never sent

- File names, folder paths or scene content
- Your username, computer name or email
- Your IP address (the country is read from it on arrival and the address is thrown away)
- The names of your own scripts' or extensions' commands

## Turn it off

- In **Preferences > General > Telemetry**, untick **Send anonymous usage statistics** and set **Crash reports** to **Never send**. Anything not yet sent is deleted.
- Or set the environment variable `DO_NOT_TRACK=1` or `LILA_NO_TELEMETRY=1`. Lila doesn't collect or send anything while either is set, whatever the preferences say.
- Studios can lock it off for everyone, which also takes sending out of the crash dialog. Put `{"telemetry": {"usage": false, "crashSend": "off"}, "$locked": ["/telemetry"]}` in the studio folder's `general.json` (see [Studio setup](studio-setup.md)).

`lilabatch` doesn't send any data.

Update checks are separate from telemetry. At startup Lila downloads `latest.json` from its newest GitHub release, without sending any data about you. Turn it off with **Check for Lila updates** in **Preferences > General > Updates**, or `LILA_NO_UPDATE_CHECK=1`. Steam builds never check, because Steam updates them.

## Your ID and your data

**Reset ID** in **Preferences > General > Telemetry** gives you a new random ID. What's sent from then on can't be linked to what was sent before.

To have your data deleted, email [lila3d.app@gmail.com](mailto:lila3d.app@gmail.com) with the ID shown in `%APPDATA%\Lila\prefs\general.json` under `telemetry` > `installId`. It's deleted within 30 days.

## Where it goes

| Data | Service | Kept for |
| --- | --- | --- |
| Usage statistics | PostHog, EU region | 1 year |
| Crash reports | Sentry, United States region | 30 days |
| Roadmap votes | Cloudflare | Until the card is removed |

Sending happens in the background, at startup and every half hour. A failed send is retried later, and an event is dropped after five tries. It never slows Lila down or stops it working offline.

Roadmap votes on the website store a one-way hash of your IP address next to the card, so each address votes once per card. The address itself is never stored.
