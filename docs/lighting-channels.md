# Lighting Channels and Relationships

Choose which objects a light affects. A light only lights objects that share a Lighting Channel with it, as in Unreal, and a scene can have as many named channels as it needs.

## Get it working

1. Open **Windows > Editors > Relationships**.
2. Select the light and the objects it should light.
3. Type a channel name (`rim`) in the search field and click **+**. The selected light and objects join it.
4. Untick **default** on the light. It now lights only the objects in `rim`.

The Relationships panel lists the selected objects down the side. Lighting channels, object sets, display layers and anim layers each have a column, and you tick or untick to change membership. Lights and objects share the channel columns, so you can link from either side.

```python
lightingChannels("RimLight", "Hero", set=["rim"])
lightingChannels("Hero", add=["default"])
lightingChannel("rim", rename="back")
```

Lights and objects start in **default**, Unreal's channel 0.

## Export and import

An export that includes channels says so in its option box and its report, and the option box has a toggle to leave them out.

| Format | Channels become |
| --- | --- |
| Unreal (LilaLink) | `bLightingChannels`. **default** is channel 0 and the next two channels in use are 1 and 2. Any after those are dropped, and a warning names them |
| USD | UsdLux light-link collections on each light |
| Maya and USD import | Light links are baked into channels. Each distinct set of linked objects gets one, named after the light |

## Troubleshooting

**A light lights nothing.** It shares no channel with any object. Tick one of the objects' channels on the light's row.

**Unreal warns about dropped channels.** Unreal has three channels. Merge channels in the Relationships panel until three or fewer are used by what you send.

**The viewport ignores a channel.** The viewport can only tell 20 channels apart. Objects in any channel after that are lit by all lights.
