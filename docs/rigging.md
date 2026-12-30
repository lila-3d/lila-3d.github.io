# Rig a character

Rig a modelled character so you can pose it in Puppeteer and send it to Unreal. You can start from a rig template or from joints you place yourself, and you can move to a template after building by hand.

## Get it working

A rig template is the quickest way. Lila ships **UE5 Manny**, which builds joints with the names and orientations of Unreal's mannequin.

1. Select the character's meshes and open **Rig > Templates > Rig Templates**. The Skin Toolkit's **Templates** button opens it too.
2. Pick **UE5 Manny** and click **Place**. Markers appear in the meshes, one per joint.
3. Drag the markers onto the joints of your character. Place the left side, then click **Mirror Left to Right**.
4. Click **Build Skeleton**. You get joints skinned to the meshes, with IK chains, reverse feet and joint limits.
5. Check the weights with **Paint** in the Skin Toolkit (see [Weight painting](weight-painting.md)).
6. Bring the character [into Puppeteer](#into-puppeteer) to pose and animate it.
7. Select the character and run **File > Send to Unreal**.

## Into Puppeteer

> **Not ready for use:** the Puppeteer extension stays off until you turn on **Auto Load** for it in **Windows > Extension Manager**. Expect broken tools and lost work. Templates, joints and skinning work without it.

1. Turn on Puppeteer in **Windows > Extension Manager**.
2. Run **Puppeteer > Puppeteer Animate**.
3. Click the character's mesh. The first click makes the skeleton a Puppeteer character, and a message says so. The Spinner appears on the joint under the cursor.
4. Drag the Spinner to pose the joint. [Strings](strings.md) covers the posing modes, and [Hands](hands.md) the finger poses.

When the skeleton becomes a character, Lila looks for the template whose joint names match yours. If one matches, the character gets that template's IK chains, reverse feet and joint limits. If none matches, the message says the character has no IK, and you pose it joint by joint. Names match when they follow Unreal (`upperarm_l`), Mixamo and HumanIK (`LeftArm`), 3ds Max Biped (`Bip01_L_UpperArm`) or side suffixes (`elbow_L`, `L_elbow`). Case and namespaces don't matter.

## Joints by hand

You can build the skeleton as you would in Maya and still use Puppeteer.

1. Place joints with **Rig > Joint Tool**. It aims each joint at the next. If you move joints afterwards, orient them again with **Rig > Orient Joint**.
2. Bind with **Bind** in the Skin Toolkit.
3. Bring it [into Puppeteer](#into-puppeteer).

If the joint names don't match a template, add IK yourself with **Puppeteer > Create IK Chain** and **Puppeteer > Create Reverse Foot**, or [switch to a template](#switch-to-a-template-later).

## Switch to a template later

If you built the skeleton by hand and then want a template's rig, you don't need to start again. Your skin weights and animation are kept.

1. Rename the joints to one of the [conventions Puppeteer matches](#into-puppeteer), if they don't follow one.
2. Select a joint and click **Match Axes** in the Skin Toolkit's Skeleton section (**Rig > Templates > Orient Skeleton to Template**). The joints turn to the template's orientations without moving.
3. Click **Add IK** (**Rig > Templates > Add Template Rig**). The skeleton gets the template's IK chains, reverse feet and joint limits.

Both use the template picked in the Rig Templates panel, or the best match for the joint names when none is picked.

To reuse your own skeleton on the next character, select it and run **Rig > Templates > Template From Skeleton**. It's saved to your templates folder and appears in the Rig Templates list, and you place it like UE5 Manny.

## Troubleshooting

**The character has no IK or reverse feet in Puppeteer.** No template matched the joint names, or fewer than half of them matched. Rename the joints, or pick a template in the Rig Templates panel and click **Add IK** in the Skin Toolkit.

**IK was not added after switching to a template.** A skeleton that already has IK chains is left alone. Delete its chains, then click **Add IK** again.

**Send to Unreal refuses the skeleton and names a joint.** A parent of that joint scales unevenly while turned, which Unreal can't show. See [Creature rigging](creature-rigging.md#check-it-reaches-unreal).
