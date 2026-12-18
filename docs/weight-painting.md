# Weight painting

You can paint skin weights and choose which joint takes the weight you remove. Lila shows you where it split weight for you, and you can relax or settle weights with a solver instead of averaging them.

Binding is covered in [Rig a character](rigging.md), and the skinning method in [Skinning for Unreal](skinning.md).

<!-- media: Skin Toolkit's Paint section beside a bent elbow, Strict refusing a stroke, then Settle smoothing the elbow -->

## Get it working

1. Select a skinned mesh and click **Paint** in the Skin Toolkit (or **Rig > Paint Skin Weights**). The brush, influences and layers show in the toolkit's **Paint** section.
2. Click the joint to paint in the influence list.
3. Ctrl+click the joint that should take the weight you remove: the **receiver**. In the viewport, Ctrl+Alt+click a joint, or the surface to pick the heaviest other joint there. Its name shows under the list.
4. Drag on the mesh. Weight moves between the painted joint and the receiver only. The other joints' weights don't change.

Without a receiver, removed weight goes to the one other unlocked joint with weight at that vertex. Where more than one could take it, **Strict** refuses the vertex. The brush ring turns amber, the refused vertices flash and the readout says why.

```python
floodSkinWeights("Body", influence="elbow_l", receiver="upperarm_l", value=0.0, vertices=[812, 813, 840])
```

## Troubleshooting

**The stroke does nothing and the ring is amber.** Several unlocked joints share those vertices and **Strict** won't pick between them. Ctrl+click a receiver, or Alt+click a lock in the influence list to lock all other joints.

**"Nowhere for the weight to go".** All other joints at those vertices are locked or have no weight there. Unlock one, or set a receiver that has weight there.

**"Influence limit reached".** The vertex already has `maxInfluences` joints and the receiver isn't one of them. Lock or remove a joint there, or raise `maxInfluences` on the skinCluster.

**A warning badge on the mesh: "vertices have automatic weights".** Lila chose those weights, through binding, a split with **Strict** off, normalize, prune, copy or remove influence. Turn on **Show Automatic** to dot them, or run **Rig > Select Automatic Weights**. Paint, relax or settle them, or accept them as they are with **Rig > Accept Automatic Weights**.

**The proxy has holes where the coat meets the body.** Faces side-on to the bones (hems, cuff edges) and the inside are left out on purpose. Points under a hole take the nearest proxy edge.

**Painting changes nothing you can see on a layered skin.** The layer's opacity is 0, it's hidden, or you're painting a layer under another that covers those vertices.

## Relax and Settle

| Brush or command | What it does |
| --- | --- |
| **Relax** (or hold Shift) | Eases weights toward their neighbours, weighted by edge length so dense and sparse areas spread alike. Locked joints' weights don't change. |
| **Rig > Relax Weights** | Holds the vertices you set and settles the automatic ones between them. Paint the key areas, then relax the rest into place. |
| **Settle** brush, **Rig > Settle Weights** | Fits the weights so the current pose loses its pinches and collapses. The target for each vertex is a delta mush of the posed mesh. |
| **Rig > Settle Weights (Simulate)** | Relaxes the posed mesh toward its rest edge lengths without folds passing through themselves, then fits the weights to that. |

Pose the joint first, because Settle works in the pose you see. To fit over an animation, give a frame range:

```python
settleSkinWeights("Body", start=0, end=60, step=5)
```

Settle doesn't exceed `maxInfluences` or change locked joints, and exports as plain linear weights.

## Weight proxy

When a render mesh is heavy or thick (a coat with its lining, buttons and cuffs), you can paint a light, single-sided stand-in and push the weights onto the render mesh. The stand-in has edge loops at the joints with an even number between them, so smoothing spreads cleanly.

1. Select the render meshes and choose **Rig > Weight Proxy > Create Weight Proxy**. The proxy appears beside them in the outliner, bound to the same joints, with their weights.
2. Paint the proxy. The Skin Toolkit's Paint section shows which meshes it stands in for. If it's too coarse round a limb, raise **Edges Around** in the option box and create it again.
3. Click **Push** in the Skin Toolkit (or **Rig > Weight Proxy > Push Proxy Weights**). Each render point takes the weights of the closest point on the proxy, so the outside and the lining get the same.

**Pull** copies the render meshes' weights back onto the proxy. Weights only move between them when you push or pull.

```python
createWeightProxy("Coat", "Coat_buttons", loopsPerBone=4, edgesAround=10)
pushProxyWeights("Coat_weightProxy")
```

If the render meshes aren't skinned, give the joints: `createWeightProxy("Coat", joints=["spine_01", "upperarm_l"])`. Push binds them.

## Weight layers

Layers keep a fix separate from the weights under it, so you can fade, hide or drop it.

1. In **Layers**, click **+**. The first layer also makes **Base** from the current weights.
2. Paint. Each vertex you paint on the layer shows it; the rest show the layers below.
3. Use **Opacity** to fade it, the check to hide it, or **Mask** to paint where it shows (white shows, black hides).

**Flatten Weight Layers** in the layer menu merges them into plain weights.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| **Strict** | On | Refuse vertices where more than one joint could take the weight. Off, Lila splits it in proportion and marks those weights automatic. |
| **Show Automatic** | On | Dot the vertices with automatic weights. |
| **Mirror** | Off | Paint the other side too, on the `_l`/`_r` partner joint and receiver. |
| **Under Brush** | Off | List only the joints with weight under the brush. |

The influence list's context menu has **Set as Receiver**, **Lock**, **Lock Others** and **Unlock All**.
