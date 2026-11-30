# Props and weapons

Put an object in a character's hands, such as a sword, rifle, bottle or guitar. The character can swap hands, holster it, aim it or plant it in the ground. They can also throw and catch it, put it on a table and pass it to another character. The arms reach to meet the prop. The animation is on the character's own bones, so you can import takes into Unreal with the prop on a socket or on a baked bone.

<!-- media: props.mp4, Manny drawing a greatsword from his back into both hands, planting it in the ground, tossing a ball to Bob who catches it, then Bob passing a mug back -->

## Get it working

1. Make a Puppeteer character for the skeleton (**Puppeteer > Create Character**). Its hands are set up with it.
2. Select the prop's mesh or group and click **Make Prop** (**Puppeteer > Props**). Lila reads the shape from the mesh and places grips, tip, muzzle and stock where the shape has them. It picks the settings (one or two hands, hand poses, aim style, holster spot) from what it takes the shape to be. A preset tile on the Props panel (**Greatsword**, **Rifle**...) fills the settings in one click instead.
3. Go to the frame the character takes it and click **Hold**. Over **Blend** frames, the prop settles into the hand and the fingers close round it. With **Hands** set to **Both**, the other hand takes the off grip and both arms move to meet it.
4. On later frames you can use **Other Hand**, **Holster** and **Drop**, or **Hold** again. **Plant**, **Put On**, **Throw**, **Catch**, **Take** and **Pass** are under **Handoff**. Each happens at the current frame without a pop.
5. Select a target with the prop (or nothing, for a new locator in front of the character) and click **Aim**.

```python
puppeteerPropSetup("rifle")
puppeteerPropHold("rifle", time=0.0)
puppeteerPropAim("rifle", target="enemy", time=1.0)
puppeteerPropThrow("rifle", time=2.0, speed=600)
puppeteerPropCatch("rifle", character="bob")
```

**Track** lists who or what has the prop from which frame (Right hand, Planted, Thrown, Caught, On table, Passed). Click a row to go there. The prop's space keys also show on the time slider and in the Stacker.

## Points

Points are transforms under the prop. Select one in **Points** or in the viewport and move or turn it. On a grip the long line runs along the handle toward the thumb and the short one shows the palm side. A tip or muzzle line points where it aims. **Add** puts another grip on the main one, and **Remove** deletes the selected points. **Fit Points** places the fitted ones again and leaves points you added or moved.

```python
puppeteerPropPoint("guitar", role="off", name="strum", position=(10, 95, 30))
puppeteerPropPoint("guitar_strum_point", aim=(1, 0, 0), palm=(0, 0, -1), radius=2.5)
puppeteerPropPoint("guitar_strum_point", remove=True)
puppeteerPropHold("guitar", point="strum")
```


## Handoffs

- **Plant** stands the prop on its tip on the ground or a surface ahead, leaning back toward where it was held. The hands move it down, then let go. Its option box sets the lean, the end (`tip` or `base`) and how far ahead.
- **Put On** puts the prop on an object such as a table or shelf. Select the prop and the object. The prop goes onto the object's top and moves with it from then on. Select a second transform as a hook to hang it by its grip instead.
- **Take** makes the hand reach for the prop where it is (on the table, the ground, the hook) over **Blend** and take it.
- **Throw** keys an arc with spin from how the hand moves at the release. The arc ends on the ground or a mesh. Without hand motion the prop goes forward at 500 cm/s and the log says so. You can set its speed, angle and spin in the option box. Turn on **Physics** there to simulate it with Jolt, so it bounces and rolls to rest.
- **Catch** moves the hand (either, or the selected character's) to meet the arc where it passes nearest and take the prop. Select another character first for them to catch it.
- **Pass** needs two characters. Select the other one. The receiver takes it by a free grip, both arms reach to meet halfway, and the giver lets go.

Click a throw in **Track** to select its arc, then drag any frame of it in the viewport. The arc goes through that point with the same launch.

## Solve

Holds, handoffs and aims solve the arms of all characters holding props onto the `props_grapple` layer. The solve puts hands on their grips and aims on their targets. Both arms (or both characters in a pass) share the reach. **Solve Props** runs it again after you change the animation underneath. Mute the layer to see the animation without it. Pass `solve=False` to batch several edits, then solve once.

## Unreal

1. Open **Unreal** on the Props panel and click **Set Up**.
2. Send the character, then the prop, with the Unreal link.
3. Export the take as usual.

A prop held by one hand for the full range attaches to that bone (`hand_r`) through a socket (`weapon_r`) at its held offset. A prop that leaves the hand (thrown, planted, put down, passed) gets a bone of its own under the skeleton's root, `<prop>_motion`, keyed every frame, and attaches to it with no offset. Force either with `puppeteerPropUnreal("ball", mode="socket")` or `mode="baked"`.

Projects whose locomotion reads hand IK bones can tick **IK Bones** (shown when the skeleton has `ik_hand_gun`, `ik_hand_r` and `ik_hand_l`). On each frame, those bones follow the holding hand, the right hand and the left hand, in that order.

## Troubleshooting

**The grips are in the wrong place.** The shape was read as something else. Pick it in **Shape** under **Settings** and click **Fit Points**, pick a preset, or move the points.

**A log line says a finger started inside the target.** The grip is too deep in the hand for that finger. Raise the grip's **Radius** in the Attribute Editor, or move the point out of the palm, and **Hold** again.

**A hand doesn't reach its grip.** **Gap** beside **Solve Props** is the distance left. The grip is out of the arm's reach from where the body stands. Move the grip, or pose the body nearer.

**Catch says the arc never comes within reach.** It's caught where it comes closest with the arm stretched. Drag the arc nearer the hand, or move the catcher.

**"...is caught at frame N, timed to the arc before this edit".** You changed the arc after catching it. **Catch** again.

**Put On says it isn't held over the object.** It went on the middle of the top. Move the held prop over where it should go, or give `position`.

**Set Up warns the prop moves against the hand.** A socket only has one offset. Make sure the prop doesn't move in the hand during the range, or use `mode="baked"`.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `blend` | `0.2` s, `0.4` s for Plant and Put On | How long a change takes to settle after its frame. 0 snaps. |
| `reach` | `0` s (Take: Blend, Catch: `0.3` s) | Hold: The hand goes to the prop over this long before the frame. |
| `release` | `0.25` s | Plant and Put On: How long the hands take to let go. |
| `lean` | `12` deg | Plant: Tilt from upright. |
| `speed`, `angle`, `spin` | from the hand | Throw: Launch speed (cm/s), degrees up, degrees a second. |
| `physics` | off | Throw: Simulate instead of a keyed arc. |
| `duration` | `0.6` s | Pass: Time from the receiver reaching to the giver letting go. |
| `hands` | prop's | 1 or 2. |
| `style` | prop's | Aim: `shoulder`, `extend`, `guard` or `turn`. |
| `weight` | `1.0` | Aim: How fully it turns onto the target. Key it to blend. |
