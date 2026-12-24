# Weight painting

You can paint skin weights and choose which joint takes the weight you remove. Lila shows you where it split weight for you, and you can relax or settle weights with a solver instead of averaging them.

Binding is covered in [Rig a character](rigging.md), and the skinning method in [Skinning for Unreal](skinning.md).

<!-- media: Skin Toolkit's Paint section beside a bent elbow, Strict refusing a stroke, then Settle smoothing the elbow -->

## Get it working

1. Select a skinned mesh and click **Paint** in the Skin Toolkit (or **Rig > Paint Skin Weights**). The brush, influences and layers show in the toolkit's **Paint** section.
2. Click the joint to paint in the influence list.
3. Click the arrow beside the joint that should take the weight you remove, the **receiver** (or Ctrl+click its name). In the viewport, Ctrl+Alt+click a joint, or the surface to pick the heaviest other joint there. Its name shows under the list.
4. Drag on the mesh. Weight moves between the painted joint and the receiver only. The other joints' weights don't change.

A locked joint can still be painted. Locking only stops other joints' painting from moving its weight. Without a receiver, removed weight goes to the one other unlocked joint with weight at that vertex. When only one other joint is unlocked at all, it takes the weight even where it has none yet. Where more than one could take it, **Strict** refuses the vertex. The brush ring turns amber, the refused vertices flash and the readout says why.

```python
floodSkinWeights("Body", influence="elbow_l", receiver="upperarm_l", value=0.0, vertices=[812, 813, 840])
```

### Give each piece to a joint

For a mesh made of separate pieces, such as rings on a staff, you can select and flood them one after another while you paint.

1. While painting, press Q or click **Select** at the top of the **Paint** section. The left button then selects vertices.
2. Double-click a vertex to select its piece.
3. Click the joint in the viewport or in the influence list.
4. Press Enter to flood the selected vertices. With nothing selected, it floods the entire mesh.

Repeat steps 2 to 4 for the other pieces, then press Q to paint again.

## Troubleshooting

**The stroke does nothing and the ring is amber.** Several unlocked joints share those vertices and **Strict** won't pick between them. Ctrl+click a receiver, or Alt+click a lock in the influence list to lock all other joints.

**"Nowhere for the weight to go".** All other joints at those vertices are locked or have no weight there. Unlock one, or set a receiver that has weight there.

**"Influence limit reached".** The vertex already has `maxInfluences` joints and the receiver isn't one of them. Lock or remove a joint there, or raise `maxInfluences` on the skinCluster.

**A warning badge on the mesh: "vertices have automatic weights".** Lila chose those weights, through binding, a split with **Strict** off, normalize, prune or remove influence. A mesh you copy weights to also gets the badge if the source has automatic weights, or if **Max Influences** drops a joint. Turn on **Show Automatic** to dot them, or run **Rig > Select Automatic Weights**. Paint, relax or settle them, or accept them as they are with **Rig > Accept Automatic Weights**.

**The proxy is too coarse, or a limb has no rings.** Raise **Edges Around** or **Loops Per Bone** in the option box and create it again. **Resolution** doesn't change fingers. A limb shorter than it is thick, such as a clavicle whose arm is a separate mesh, is left to the torso.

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

## Copy, export and import

Select the mesh to copy from, then the meshes to copy to, and click **Copy Skin Weights**. It pairs points by point id when the meshes have the same points and faces, and by closest point otherwise. Its option box can force a match by point id, closest point or UV. **Space** measures closest points in each mesh's own space, for a copy that was moved or rotated. **Joints** pairs joints by name, including names without a namespace, and falls back to the nearest joint. That lets you copy onto a skeleton with other names or proportions.

To copy onto part of a mesh, turn on **Select > Component Mode Per Object** (also on the viewport header). Select the mesh to copy from, then right-drag over the other mesh, choose **Vertex** and select the vertices that should receive the weights. **Copy Skin Weights** then changes only those.

**Copy Skin Weights to Clipboard** and **Paste Skin Weights** move weights between meshes or between Lila sessions. **Export Skin Weights** and **Import Skin Weights** do the same through a JSON file. Both keep the mesh's shape and UVs, and you import by point id, closest point or UV.

```python
exportSkinWeights("Body", file="body_weights.json")
importSkinWeights("Body_v2", file="body_weights.json", match="uv")
copySkinWeights("Body", "Coat", surfaceAssociation="closestPoint", space="world", joints="name")
```

## Weight proxy

When a render mesh is heavy or thick (a coat with its lining, buttons and cuffs), you can paint a light stand-in and push the weights onto the render mesh. The stand-in has a ring of faces round each limb at every joint and more rings between them, so smoothing spreads cleanly. Each finger gets its own rings. When the skeleton is symmetric, one half of the proxy is mirrored onto the other.

1. Select the render meshes and choose **Rig > Weight Proxy > Create Weight Proxy**. The proxy appears at the top of the outliner, outside the character's hierarchy, so it isn't sent to Unreal with it. It is bound to the same joints and has their weights.
2. Paint the proxy. It is selected when it's made, and its render meshes are hidden in the viewport while you paint it. The Skin Toolkit's Paint section shows which meshes it stands in for.
3. Click **Push** in the Skin Toolkit (or **Rig > Weight Proxy > Push Proxy Weights**). Each render point takes the weights of the closest point on the proxy, so the outside and the lining get the same.

**Pull** copies the render meshes' weights back onto the proxy. Weights only move between them when you push or pull.

```python
createWeightProxy("Coat", "Coat_buttons", loopsPerBone=2, edgesAround=10)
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
