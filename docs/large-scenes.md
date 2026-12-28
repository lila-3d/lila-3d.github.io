# Large scenes

Lila opens big scenes without loading all of them. Meshes are read from the file when they come into view, far ones draw a simplified copy, and textures are compressed and only sent to the GPU at the size the view needs. The Bistro sample opens in about a second and uses about half the memory it did before.

## Get it working

1. Save the scene as a binary `.lila` file. Lila reads a mesh with more than 256 KB of data from the file when something needs it, and saves a simplified copy with it for when it's far away.
2. Open it. Meshes in view are read in the background, nearest first, and each one shows its bounding box until it arrives. Meshes outside the view aren't read at all. **Reading:** in the corner of the view counts what's still on its way.
3. Material textures, terrain layers, image planes and reference images are compressed the first time Lila sees them and cached on disk. Opening or importing a scene starts compressing all of its materials' textures, so they're ready before you look at them.

```python
meshPaging()  # how many meshes are on disk, how many are read in, and the memory they use
```

When the meshes in memory pass the memory budget, Lila drops the ones that have been off screen longest and reads them again when you look at them. Meshes that aren't in a `.lila` file, such as imports, edits and meshes from `.lilaa` scenes, are written to a page file in `%LOCALAPPDATA%\Lila\cache\paging` instead. Undo still works on them. Lila deletes the page file when it closes, or the next time it starts after a crash.

When you save, Lila copies meshes it hasn't read straight from the old file. If you save over the file you opened, Lila moves the old copy to a hidden file beside it (`name.lila.~paged...`) to read those meshes from, and deletes it when you close the scene.

Turn on **Streaming Memory** in the view's HUD settings to see what the meshes and textures use.

## Work on a few references at a time

A set built from references (**File > Create Reference...**) doesn't need all of them loaded. Select some, right-click them in the view or the Outliner, and pick from **Reference Loading** or the reference's own menu:

- **Load Full** loads the real objects.
- **Show Proxy** shows a simplified copy. You can move, hide and parent it, and the objects are in the new place when you load them.
- **Unload** shows a bounding box and uses the least memory.
- **Load Only This** loads what you selected and shows every other loaded reference as a proxy.

The scene saves these choices, and opens without reading the files of references that aren't loaded in full. Exports, bakes and Send to Unreal load the ones they need first. Changing how a reference is loaded clears the undo history.

```python
referenceState("rock_a", "rock_b", state="proxy")
referenceState("hero", state="full", only=True)
```

## Troubleshooting

**The first open of an old scene is slower.** Scenes saved before Lila stored mesh bounds have their points read to measure each mesh. Save the scene once and later opens skip that. Saving also adds the simplified copies.

**A mesh shows only its bounding box.** Lila couldn't read it from the file, and the log says "lost its mesh". The file was changed or damaged after you opened it. Reopen the scene, or open an autosave.

**Far objects look rough.** They're drawn from their simplified copy. Lower **Stand-in below (px)** so the full mesh shows sooner.

**Textures look blurry up close.** The texture memory is full and Lila shows the textures a level smaller. Raise **Texture memory** in **Preferences > Viewport > Large Scenes**.

**The first open of a textured scene is slow.** Lila is compressing its textures, and shows a small preview of each until it's done. The next open uses the cache.

**Captures and renders take longer than the viewport.** They read the full meshes and textures they show before they draw.

## Options

All in **Preferences > Viewport > Large Scenes**.

| Option | Default | What it does |
| --- | --- | --- |
| **Read meshes when shown** | On | Off reads all meshes when the scene opens. |
| **Mesh memory (MB, 0 auto)** | 0 | How much meshes in memory may use before off-screen ones are dropped or written to the page file. 0 uses a quarter of the computer's memory. |
| **Stand-in below (px)** | 250 | A mesh smaller than this on screen draws its simplified copy. 0 always draws the full mesh. |
| **Load USD in full up to (million points)** | 5 | Larger USD files open as proxies, with boxes for assets that have none. See [USD stages](formats.md#usd-stages). |
| **Stream textures** | On | Off keeps textures in memory at full size. |
| **Compress streamed textures** | On | Colour and ORM maps use BC7, normal maps BC5 and greyscale maps BC4. 16-bit and EXR maps aren't compressed. Off streams them uncompressed. |
| **Compress on the GPU** | On | About 20 times faster than the CPU. Off uses the CPU encoder, which is slower and a little sharper. |
| **Texture memory (MB, 0 auto)** | 0 | GPU memory for streamed textures. 0 uses a third of the GPU's memory. |
| **Texture cache on disk (GB)** | 20 | Size of the cache in `%LOCALAPPDATA%\Lila\cache\textures`. The least recently used textures are deleted first. |

DDS textures with mip maps stream from their own files and aren't cached. Image sequences and videos don't stream.
