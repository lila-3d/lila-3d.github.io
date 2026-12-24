# Channel Box

The Channel Box works like Maya's, plus a filter, an object strip and a stripe on each channel that says what drives it.

## Get it working

1. Select objects. With more than one, the strip at the top lists them in selection order. Click one to make it the lead, or drag to reorder. Double-click one to move it first, or right-click it for **Move to First** and **Move to Last**.
2. Type in **Filter channels**, or click the filter icons under it. Click once to show only those channels, twice for all but those (the icon shows crossed out), and again to turn it off.
3. Click a value and type. It goes to every selected object that has the channel. The values shown are the lead's.

The stripe left of each name:

| Colour | Means | Click it to |
| --- | --- | --- |
| Red (full at a key) | Keyed | Open the Graph Editor |
| Green | Breakdown key at this frame | Open the Graph Editor |
| Brown | Muted | Open the Graph Editor |
| Blue | Driven key | Select the driver |
| Purple | Expression | Select the expression's node |
| Cyan | Constraint | Select the constraint |
| Yellow | Other connection | Select the source |
| Grey | Locked | |

The right-click menu shows only what applies:

- Key, breakdown or mute
- Copy and paste values
- **Drive...**
- Break or select the source
- Lock
- Hide or make nonkeyable an added attribute
- Freeze
- Add to an anim layer

## Troubleshooting

**A value changed on one object only.** **Edit all selected** (gear button) is off. Hold Alt while you type or scrub, or turn it back on.

**Middle-drag in the viewport doesn't scrub the highlighted channels.** The scrub setting (gear button) is **Off**, or **Select tool only** with the move, rotate or scale tool active.

**The Graph Editor shows only some curves.** Its sync button in the Channel Box is on, so it shows the highlighted channels.

## Options

The gear button has these settings:

- Scrub speed. The feather, walker and runner set 0.25, 1 and 4.
- Hyperbolic scrubbing, where faster drags go further.
- When a viewport middle drag scrubs.
- Decimal places and namespaces, both shared with the Attribute Editor.
- **Edit all selected**. When off, you edit the lead only, and Alt edits all.
- The lead-only hint.

The **Nice/Long/Short** button switches names in both editors.

| Filter icon | Shows |
| --- | --- |
| Key | Channels with keys |
| Steering wheel | Driven keys, expressions, constraints |
| Plug | Anything with an input |
| Person | Added attributes |
| Padlock | Locked channels |
| Arrows | Translate, rotate, scale |
| Cube | Attributes the object's own type declares, not inherited ones |
