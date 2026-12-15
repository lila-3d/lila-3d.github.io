# Unreal

LilaLink is the Unreal plugin that lets Lila send meshes, rigs, materials and levels into a running Unreal editor.

## Get it working

1. Close the Unreal editor for your project.
2. In Lila, choose **File > Install LilaLink in Project...** and pick the project's folder. Lila builds the plugin with the project's engine, puts it in the project's `Plugins/LilaLink` folder and enables it in the `.uproject`. The first build for an engine takes a few minutes, and later projects on the same engine get a copy.
3. Open the project in Unreal. LilaLink loads without asking to rebuild.
4. In Lila, choose **File > Connect to Unreal**. Lila logs the project it connected to.
5. Select the meshes, or the group holding them, and click **Send to Unreal** at the top right. The first time you send an object, Lila asks which content folder it goes in and whether a group goes as one static mesh per mesh or as one merged mesh. After that, saving the scene sends it again.

```python
unrealInstallPlugin("D:/Projects/MyGame")
unrealConnect()
unrealSend("Engine", folder="/Game/Engine")
```

To change the folders and import settings later, choose **Send to Unreal Options...** from the arrow beside **Send to Unreal**, or open **Preferences > Unreal**. Scripts and batch runs read the same settings, so `unrealSend()` with no options sends the way the dialog would.

Building needs Microsoft's C++ build tools and a Windows SDK at the versions your engine asks for. When something is missing, Lila lists it and offers to install it with Microsoft's free Visual Studio Build Tools. The download is several gigabytes, and Lila asks before it starts. **File > Install Build Tools...** does the same on its own.

## Troubleshooting

**"the Unreal editor has MyGame open".** The install replaces the plugin's files, which the editor holds open. Close the editor, then install again.

**"The LilaLink plugin in MyGame is 0.6.0. This Lila needs 0.7.0 or newer".** The project has an older LilaLink than this version of Lila needs. Run **File > Install LilaLink in Project...** again, which builds and installs the version this Lila needs.

**"the LilaLink plugin predates ..." when sending.** Same cause and fix as above.

**A sent object went to the wrong folder or as one mesh.** An object keeps the folder and settings it was first sent with. Click **Remove** in the Unreal section of its Attribute Editor, then send it again.

**"no Unreal editor with LilaLink found".** Lila looks for editors on LilaLink's default ports and in the projects listed in **Preferences > Unreal > Projects**. Check that the project is open in Unreal with LilaLink enabled. If another program has taken the default ports, add the project's folder to that list (**File > Add Unreal Project...** does the same).

**"building LilaLink for Unreal 5.8 needs ...".** The C++ tools or Windows SDK the engine asks for are missing, or the installed ones are versions the engine refuses. Run **File > Install LilaLink in Project...** again and let Lila install what it lists.

**"building LilaLink for Unreal 5.8 failed".** The message names the full build log, and its last lines usually name the error. The project is left as it was.

**"can't find the Unreal engine MyGame.uproject uses".** Open the project in Unreal once, so the Epic launcher registers its engine, then install again.

**Microsoft's installer stopped with a code.** Its logs are the `dd_*.log` files in your Temp folder. Code 1602 means it was cancelled.

## Options

| Option | Where | What it does |
| --- | --- | --- |
| Projects | **Preferences > Unreal > Projects** | Project folders Lila searches for a running editor, besides the default ports. |
| Sync mapped assets on save | **Preferences > Unreal** | Sends mapped nodes again each time you save the scene. |
| Send to Unreal | **Preferences > Unreal** | Folders for new static and skeletal meshes, separate or merged groups, Nanite, collision and materials for objects sent for the first time. |
