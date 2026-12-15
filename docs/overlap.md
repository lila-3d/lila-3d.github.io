# Overlap

Overlap adds follow-through to an animated character's joint chains, so a tail or a strap lags behind the motion and settles after it. You record the result to an additive animation layer.

<!-- media: tail and ears lagging behind a walk cycle, then the recorded layer in the Graph Editor -->

## Get it working

1. Select the first joint of each chain, such as the tail's root joint, and pick **Animation > Overlap > Add Overlap Chains**. Lila makes an Overlap node for the character with one chain per joint, down to the end of each branch.
2. Scrub or play the timeline. The viewport draws the simulated chains in orange over the animation.
3. Select the Overlap node and click **Record** in the Attribute Editor's Simulation section. The joints now play the simulated motion from a new animation layer.

```python
createOverlap('tail_01')
recordSimulation('root_overlap')
```

The simulation starts at rest on the animation at the Overlap node's start frame. On a looping take, the last frame matches the first.

## Troubleshooting

**A joint doesn't move.** Each joint belongs to the first chain that names it, and a second chain over the same joints skips them. A joint also follows its animation when its joint settings node has **enabled** off or a pin of 1, or when its alpha channel is 0.

**The chain bounces too much or not enough.** Raise **damping** on the chain to settle without bouncing, or lower it for more wobble. **stiffness** sets how fast it returns.

**The status says the loop did not settle.** The chain was still moving when the loop came round, so Lila cross-faded the seam. Raise damping, or lengthen the take.

**An alpha channel does nothing.** Lila reads a missing channel as 1. Check the name: `node.attr`, or an attribute name on the Overlap node or the character's top joint.

## Options

Chains and joints have their settings in the Attribute Editor, with tooltips. These need more than a tooltip.

**Wind, force and torque.** The Overlap node's wind is an external force. Each chain's **forceScale** sets how much of it the chain feels, and **torqueScale** does the same for external torque. The Overlap node's own **forceScale** and **torqueScale** multiply the chains' values.

**Fade one limb during a move.** Set a chain's **alphaChannel**, or a joint settings node's, to a channel you animate. Its value, clamped to 0 to 1, multiplies the overlap on those joints. At 0 they follow the animation and at 1 they get the full overlap. A joint's channel multiplies its chain's. To make a channel, add a keyable attribute to the Overlap node and key it:

```python
addAttr('root_overlap', longName='armFade', attributeType='double', defaultValue=1, keyable=True)
setAttr('tail_01_chain.alphaChannel', 'armFade')
```

**States.** One setup can read as idle wandering in one shot and fast combat in the next. A state is a named set of multipliers like the Overlap node's own, and it applies on top of them. Add states in the Attribute Editor's States section, then pick the active one there. With Auto Key on, picking a state keys it. When the state changes, the multipliers blend to the new state over **stateBlend** seconds. The bone settings themselves don't change.

```python
addOverlapState('combat', overlap='root_overlap')
setAttr('combat.stiffnessScale', 2.5)
setOverlapState('combat', overlap='root_overlap', key=True)
```

The Overlap node's **state** attribute holds the active state's id, 0 for none. Key it with stepped keys, as `setOverlapState` does. Linear keys would pass through the ids of other states.
