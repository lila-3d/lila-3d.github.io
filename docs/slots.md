# Slots

Swap generated parts, such as doors or signs, for your own asset or Unreal Blueprint. One rule changes all the parts of a type, and changes to single parts are kept when the generator runs again.

Slots come from Buildings, Settlement furniture, Terrain ground cover, Stagehand arrangements and site kits. Each part they place is a slot with a type (`door.shop`, `sign.storefront`, `lamp.street`, `container.40ft`) and a stable id. Rules and overrides still apply to it after you regenerate.

![The Slots panel with a rule on sign.storefront, beside a town from OpenStreetMap](images/slots/panel.png)

## Get it working

1. Generate something with parts: [Buildings](buildings.md), Settlement furniture, Terrain ground cover or a [site kit](open-world.md#site-kits).
2. **Level > Slots > Slots** opens the panel. **Types** lists the slot types in the scene and how many slots each has.
3. Click a type, then the **Add Rule** button (**+**) under **Rules**.
4. Set **Show** to **Library item**, **Pool tag**, **Scene mesh**, **Placeholder** or **Hidden**. Fill in the value and click **Apply**. All slots of that type change.

The same from Python:

```python
slotRule('add', type='sign.storefront', poolTag='fictional_signs', name='Fictional signs')
slotRule('add', type='door.shop', unrealClass='/Game/BP/BP_ShopDoor.BP_ShopDoor_C', data={'locked': False})
```

A rule on `door` covers all door types, and a rule on `door.*` covers only the subtypes. **UE Mesh** places an Unreal static mesh as instances. **UE Class** spawns an actor of that class per slot (an interactable door). **Data** is free key/value gameplay data stored with the slot.

## Change one part

```python
slotFind(near=[1200, 0, -800], radius=500)                       # ids, types and what each shows
slotSet(id='building:1a2b/t0/f0/l0/b2/door', unrealClass='/Game/BP/BP_Door.BP_Door_C', data={'missionId': 'm04'})
```

Overrides are stored by slot id and win over all rules. `slotSet(id=..., remove=True)` removes the override, and the slot goes back to its rules.

To stop regenerating from changing a building, block or site, pin it with `slotPin('owner:building:1a2b')` (or **Level > Slots > Pin Slots** on selected slot sets). `slotPin('owner:building:1a2b', swappable=True)` blocks regeneration only, so rules and overrides still swap its slots. [Enterable buildings](buildings.md#enterable-buildings) are pinned this way.

## Colours

Give parts their own colour without a material each, for container liveries, building palettes or team colours. Port containers and building modules come coloured.

```python
slotRule('add', type='container.40ft.*', data={'color': '#c0392b'})
```

`color` in a slot's data is `"#rrggbb"`, or `[r, g, b, a]` in linear colour, where `a` is how much of it shows. In geometry nodes, **Store Named Attribute** with **Domain** Instance, **Data Type** Color and the name `color` colours instances. The viewport, the path-traced view and Unreal show it.

Two-tone pieces, such as a window frame against its trim, take a second colour from `color2` in the slot data or an instance attribute named `color2`. A material shows it with **Second Tone** on in the Material Editor.

In Unreal, meshes sent with no Lila material get `M_LilaInstanceColor`. In your own material, put `MF_LilaInstanceColor` between your base colour and the output, and set its `SecondTone` input to 1 on the part that takes the second colour.

## Troubleshooting

**A part keeps its own colour.** Its material has **Instance Color** off in the Material Editor, the viewport shows **Grey Base Color**, or a rule swapped its mesh without giving a colour.

**"this LilaLink has no instanceColor".** Colours went to Unreal without the material. Update LilaLink with **File > Install LilaLink in Project...**.

**`secondToneNote` in the send result.** LilaLink is too old to read second tones, so those parts show their first colour. Update LilaLink with **File > Install LilaLink in Project...**.

**The panel's banner counts orphaned overrides.** An override's slot no longer exists, because the generator stopped making that part. **Check** lists each in the [Validation](validation.md) panel with the nearest slot of its type. Reassign it there, or with `slotSet(id='old/id', reassign='new/id')`.

**Pin conflicts.** A pinned building or slot differs from what the generator makes now. The pin wins. Unpin it to take the new result.

**Duplicate ids.** Two generators share an owner. Give each its own owner (a Slots geometry node's **Owner** input).

**Parts draw as grey stand-ins after a rule names a library item.** The item isn't loaded or isn't in the library. `slotLoadItems()` loads the items the rules name and lists the missing ones under `missing`.

**A type shows as unregistered.** Generators can make subtypes nobody registered (`container.40ft.<shipping line>`). They act as their parent type, and rules on the parent cover them.

## Tune it

| Option | What it does |
| --- | --- |
| **Level** | **Global** rules apply first, then **Region** (`district:3`, `settlement:Town`, `site:port1`), then **Owner** (a building, lot or site id), each in list order. Overrides apply last. |
| **Tags** | The rule covers only slots that have all the tags (`crop:tomato`, `groundcover`). |
| **Pool tag** | Gives each slot one library item from those with the tag. The slot's id decides which, so the pick is stable. `"a+b"` needs both tags. |
| `slotTypes(add=...)` | Registers your own type (footprint, attach, placeholder) for this session. |
| Colour | Replaces an untextured base colour and multiplies into a base colour map. **Instance Color** in the Material Editor turns it off per material. `MF_LilaInstanceColor`: **InstanceColorMultiply** (0 replaces, 1 multiplies) and **InstanceColorStrength**. |
| `slotReport()` | Counts per type, rule and owner, plus the problems above. |

In Unreal, each slot's id is in the actor tags (`LilaSlot:<id>`) or the instance data. Use the slot table data asset (`/Game/Lila/Slots/DA_LilaSlotTable`) to find a slot by id, type or owner. Changing a rule while connected re-sends the slots.
