# Changelog

What changed in each Lila release, newest first. The welcome screen shows the latest entry under **What's New**.

## 0.43.0 - 2026-12-31

### Updates

- Duplicate copies the keys on an object and its modifiers. Set Connections in the options or the adjust popup to share the keys, constraints and expressions with the original, or to leave them out
- When you duplicate objects that use each other, such as a sweep and its path curve, the new sweep follows the new curve. Set Links to Originals if it should follow the original curve
- The Channel Box shows a camera's Orthographic switch next to Orthographic Width
- Apply on a modifier is called Apply This and Above when it also applies the modifiers above it

### Fixes

- A floating panel is no longer invisible after you switch layouts

## 0.42.0 - 2026-12-31

### Updates

- You can move vertices, edges and faces along the mesh's edges or over its surface with the normal Move handles. Set Constrain in the Move section of the Modeling Toolkit, or hold W and the left mouse button to pick it from the marking menu
- With the Joint Tool you can press and drag to position a joint before you place it, and each joint is aimed at the next one. Middle-drag moves the last joint and Backspace removes it
- Joint Axes shows the local axes of your joints. It's in the viewport's Show menu, and its options set the length and thickness of the lines
- Rotating several selected joints of a chain turns each of them, so the chain curls
- Separate has a Keep Original option
- Curves that have their own widths are shown as strands automatically
- Lila checks for updates while it loads and can offer a new version before the window opens
- Slide is next to the other edge tools in the Shift+right-click menu

### Fixes

- Slide works on a loop around a flat rim, and the loop follows the edge under the cursor
- Orient Joint no longer moves the joints of a bent chain
- Snapping to the grid with the centre handle uses the grid point under the cursor in perspective views
- Values in the Attribute Editor update when you change the time
- The popup for adjusting the last operation no longer opens empty
- Moving the camera is faster in scenes with a lot of curves

## 0.41.0 - 2026-12-30

### Updates

- Curves can be shown as strands with real width and shading, like hair or yarn. Set Display As to Strands in the curve's attributes, then choose a colour and width
- Curves with 100,000 points or more are shown as strands automatically
- Importing and exporting USD includes the widths and colours of curves, and the Hydra renderers show them too
- Subdivide and the Subdivision modifier have a Smooth option. Turn it off to add faces to the whole mesh without changing its shape
- Smoothing a dense mesh with its UVs set to Fit Surface is about 15 times faster
- Large curve sets are faster to display

### Fixes

- A very large curve set no longer hides the other lines in the view. If there are too many lines to draw, the HUD tells you
- Exporting many NURBS curves to USD no longer takes a very long time
- Changing the offset of an extrude that hasn't been pulled out yet no longer breaks the mesh or crashes Lila

## 0.40.0 - 2026-12-30

### Updates

- Mesh > Boolean opens one window for all the boolean operations. You pick Union, A - B, B - A or Intersection and see the result in the view before you apply it
- You can render video as MKV or MOV as well as MP4. If a render stops early, the frames it finished are still playable in an MKV
- MOV files are ProRes 4444 and can have a transparent background
- The Render panel has menus for the image and video format. With Transparent on, you can choose straight or premultiplied alpha, and it warns you when the format can't store transparency
- The render range has a Playback and Custom switch. Playback follows the timeline, and Custom uses the frames you type in
- The time slider and Graph Editor also show keys on whatever is connected into the selected object, such as its modifiers, constraints or the sweep that made it. Copying, pasting and deleting keys works on them too

### Fixes

- Live booleans on dense meshes no longer freeze Lila
- If the graphics driver resets during a render, Lila reports it instead of crashing
- The arrow on a button with a menu opens that menu instead of the options for its main action

## 0.39.0 - 2026-12-29

### Updates

- You can key curve points directly. Select points on a curve in vertex mode and press S to key them. The Graph Editor and time slider then show the keys of the points you have selected
- Sweep, Loft, Pipe, Stitches and Array Along Curve have Path Start and Path End settings. Key Path End from 0 to 1 to make the result grow along its curve
- Curve Controls and Remove Curve Controls are in the Curves menu and the curve toolkit
- The Spacing setting of Insert Loop goes from 0 to 1. The loops are evenly spaced at 0.5, and at 1 the outer loops reach the ends of the edge
- The Deform menu is also in the Model menu set
- Grow is on the right and Shrink is on the left in the Ctrl+right-click menu
- Loft suggests using Sweep when you give it an open curve and a closed one
- Timelapses skip steps that don't change anything you can see

### Fixes

- Moving an edit point on a NURBS curve no longer moves its other edit points or changes the number of control points
- The speed and acceleration strips in the Graph Editor no longer undo changes you haven't keyed yet
- Exporting a timelapse no longer loses changes you haven't keyed yet
- Repeat Last works with Grow Selection and Shrink Selection
- Closing a view no longer crashes Lila with some older AMD drivers. The fix in 0.38.0 didn't cover all of them

## 0.38.0 - 2026-12-29

### Updates

- You can choose how much of a USD stage is loaded. Right-click its assets in the view or the outliner and pick from USD Loading to show them in full, as proxies or as bounding boxes. This replaces Import USD Prims
- Large USD files open as proxies, with bounding boxes for the assets that have none. You can change the size limit in Preferences > Viewport > Large Scenes
- When you open or import a USD file, the file dialog has a Load setting for how much of it to bring in
- References can be shown as simplified copies or bounding boxes too. You can still move, hide and parent them, and the scene opens without reading their files
- The outliner marks the USD assets and references that aren't fully loaded. Click the mark to load them or change how they are shown
- Exporting, baking and sending to Unreal load any proxies and boxes they need in full first

### Fixes

- Animation and constraints on referenced objects are no longer lost when you reload the reference
- Lila no longer crashes with some older AMD drivers when a view closes or a capture finishes

## 0.37.0 - 2026-12-27

### Updates

- Import USD Prims in the File menu brings in part of a USD file. Uncheck the prims you don't want, pick the variants and click Import
- The File menu is shorter. The Unreal sends for skies, volumes, splats, grooms and other special cases are in a new Send Other to Unreal submenu

## 0.36.0 - 2026-12-26

### Updates

- Separate cuts a mesh into objects along the edges, vertices or faces you have selected. With no components selected it still makes one object per loose piece
- Split Edges in the Model menu opens a mesh along the selected edges, vertices or faces and leaves it as one object
- Booleans work on open meshes. Holes are treated as closed for the cut, and the holes in the base mesh are open again afterwards
- When a boolean can't use a mesh, the error tells you how many edges are causing the problem

### Fixes

- Paint Select no longer freezes on dense meshes

## 0.35.1 - 2026-12-25

### Updates

- The What's New card on the welcome screen uses the same colours as the Release Notes window

### Fixes

- Lila no longer crashes when a recent scene opens while its right-click menu is showing
- Shift or Ctrl+double-click deselects a row or path of faces or vertices instead of the whole piece
- Wires along the outline of a model no longer flicker when temporal anti-aliasing is on

## 0.35.0 - 2026-12-25

### Updates

- You can reference Alembic files, on their own or from a Maya scene. They come in with their hierarchy, pivots, animation and reference edits
- Auto UV makes fewer islands. It folds thin strips into the island beside them and closes seams that don't help the unwrap
- Pick a Seam View in the options of Auto UV, Auto Seams and Hose UVs to hide the seams from one view. The list includes built-in views such as Top and Front
- You can select vertices while painting weights and press Enter to flood them. Press Q to switch between selecting and painting
- Bind Skin binds all the meshes you have selected, including the ones under selected groups
- Transfer Attributes, Copy Skin Weights and Transfer Shape work on the meshes under selected groups
- Mirror Joints, Insert Joint, Add Modifier, Quad Remesh and other commands that used one object work on everything you have selected
- Channel Box edits to modifiers, skin clusters and generators apply to all the selected objects
- In the Channel Box's list of selected objects, double-click a name to move it first, or right-click it for Move to First and Move to Last
- Hover a Mesh Issues line in the HUD to highlight the problem in the viewport, and click it to select the faces, edges or vertices
- Show Limits on Auto Bevel colours the edges that stop the bevel getting wider
- Delete Unused Materials in the Texture menu removes the materials nothing in the scene uses. You can also right-click materials in the Material Editor and choose Delete If Unused
- Scroll the Outliner with the mouse wheel while you drag rows. You can turn this off in Preferences

### Fixes

- Binding skin with the heatmap method no longer crashes at random
- Auto UV on a group no longer causes a crash
- Edited meshes on references no longer come back empty when you open a binary scene
- Transfer Attributes no longer collapses the UVs of a copy that was moved away from the source
- Copied and imported skin weights are marked automatic only where the source's weights were
- Weight painting can move a vertex from one joint to another when Max Influences is 1
- Knife and Target Weld ignore faces hidden by Isolate Select
- The Skin Toolkit stays in front when you select another mesh in the Model layout
- Piece settings show on modifiers and morph targets only when the mesh has a Pieces modifier
- The mouse wheel no longer switches tabs when the cursor is over a tab bar

## 0.34.0 - 2026-12-24

### Updates

- Add Influences and Remove Influences change which joints affect the selected skinned meshes. New joints can start with no weight or take some from the joints near them
- Accept, Select, Relax, Settle, Normalize, Prune and Mirror weights work on all the skinned meshes you have selected
- Subdivide splits only the faces you have selected, and Smooth rounds the surface inside the selection. With no faces selected it subdivides the whole mesh as before
- Quad Remesh mirrors hard-surface parts exactly when Symmetry is on, with one edge loop down the middle
- Quad Remesh gives cleaner quads on small bolts and other round parts
- Shift+double-click a second edge in the same ring to select the ring between the two edges
- Paint Skin Weights is on the marking menu when a skinned mesh is selected, even if the cursor isn't over it

### Fixes

- Quad Remesh no longer leaves folded quads on thin grooves
- Edge Ring stops after one trip round a mesh whose quads spiral
- Joints, IK handles and rig controls outside Isolate Select are hidden
- F over the Outliner shows the selected object there while a brush tool is active
- LilaLink's smoke and fire no longer look on disk for their lighting collection in a running game

## 0.33.0 - 2026-12-22

### Updates

- Quad Remesh gives cleaner rows of quads on hard-surface parts, follows more of their creases and runs faster
- The grid in orthographic views gets finer as you zoom in and coarser as you zoom out, and grid snapping uses the spacing you see. You can turn this on for all views, or off, with Adaptive grid in Preferences
- Random Colors has a Group by instance option that gives a mesh and its instances the same colour

### Fixes

- Duplicated skinned meshes are still bound to their joints
- The automatic weights warning goes away when you delete the skinCluster
- The wireframe of a subdivided mesh follows its smoothed edges
- The grid's Spacing preference changes the grid you see as well as grid snapping
- Searching Preferences no longer crashes while the Naming page is refreshing

## 0.32.0 - 2026-12-21

### Updates

- SVG Mesh makes a solid mesh from an SVG file and rebuilds it when you save the file again. Import SVG is in the Curves menu too
- Scene Icon places an SVG or image in the scene as a flat icon that faces the camera
- Bevel Plus has a Side Profile that curves the sides of a solid, such as a logo or text
- Check All Meshes looks for broken geometry across the scene and lists it in the Validation panel, where you can select or fix it
- The HUD's Mesh Issues readout replaces Non-Manifold. It also finds problems such as flipped faces and n-gons, and you can switch each check off
- Separate in Engine sends instances to Unreal as their own actors, so you can paint or edit each one there
- Edges and faces you picked for a modifier follow edits to the mesh, including when you split or delete them. Clear Lost drops picks that no longer match anything
- Press Enter in the Outliner filter to select the matches. The select and ls commands take wildcards
- Text uses another installed font for characters its own font doesn't have, and tells you which one
- Drag the bar under the Material Editor's list to resize it, and hover a material to see its full name
- Opening another workspace loads its extensions and unloads the ones from the last workspace
- Python extensions can add a section to the Level Toolkit, and Python viewport tools can find the surface under the cursor and cast rays at the scene
- Debug drawing from Python can show icons

### Fixes

- Freeze Transformations no longer loses modifiers' picked edges and faces or locked normals, and instances that are frozen together are still instances
- Duplicates keep their modifiers' split planes and cutters
- Unwrap no longer turns an island at an odd angle when its old UVs had folds. New and packed islands are turned upright
- Collision meshes are made without UVs and are left out of their parent's UV layout
- Island stays on in the UV Editor when you select another mesh
- Long indented names in the Material Editor can be scrolled all the way
- lila.set_workspace accepts a path again
- Amplifying imported terrain heights uses its own default settings

## 0.31.0 - 2026-12-19

### Updates

- Pieces split a mesh into parts a game can hide, such as a head and body or cutaway sections. The cuts can be capped, shaped and joined with a tongue, and the caps get their own UVs
- Quad Remesh has a Patches method that follows the creases of hard-surface parts. The new default, Auto, picks the method for you
- Skin weights can be copied between meshes, or exported and imported. They match by point, closest point or UV
- Alt+click picks a joint while painting weights, and locked joints can be painted
- The weight proxy has loops around the joints and includes fingers
- The Strap Tool makes beads, including from your own meshes. Straps curve round low-poly meshes and you can edit their width on the strap
- With Component Mode Per Object on, right-click component modes apply to the object under the cursor and leave the other selected objects whole
- Mesh commands act on the meshes under a selected group
- Delete All, Apply All and Bake in the Modifiers panel act on all the selected meshes, and the Add Modifier menu is grouped into sections
- Lila warns when a modifier gets non-manifold input, and the HUD shows non-manifold counts
- Lattice divisions can be changed at any time and default to 1
- Right-click an object in the Outliner and choose Note to add a note beside its name. You can also drag rows between the two outliners
- Middle-click a number field in a toolkit, panel or option box to reset it
- The Channel Box shows the skinning method, the skin clusters a joint is bound to and the objects a deformer handle controls. You can rename a node from its heading
- Dragging a channel stops at its slider range, and you can type a value past it
- Collision meshes draw as orange wireframes that you can click and snap through
- Export Selection shows the options and presets for each format
- FBX export no longer triangulates by default. An automatic mode triangulates only meshes with normal maps
- Workspaces and scenes can override your naming settings one at a time
- The Reference Editor has clearer rows and a right-click menu, and Delete removes a reference
- In the Blockwork Block Tool, Ctrl swaps between Block and Carve, Shift keeps the plane and R angles the edge
- Rebuild Curve rounds off low-poly curves but leaves sharp bends as corners
- Frame Selected includes a joint's bones
- Picking Select, Move, Rotate or Scale finishes the last operation. You can turn this off in Preferences
- ML Deformer export can settle each pose as a soft body
- Help > Release Notes lists the changes in each version
- The Sculpt lighting mode is called Form

### Fixes

- Unloading or removing a large reference no longer hangs Lila
- Component mode on a mesh no longer edits the meshes parented under it
- Extrude and Split Rings modifiers follow their picked faces and edges when the modifiers below them change
- Objects hidden by the Show filter no longer block snapping
- Edges just under a bevelled or subdivided surface can be clicked where their wireframe shows
- Show reveals an object whose parents are hidden
- Quick Ctrl shortcuts such as Ctrl+B and Ctrl+E are no longer missed, and Ctrl+` opens the command palette when an input method is on
- Dragging a number field past the edge of the screen no longer makes its value jump
- Closing or floating a panel no longer resizes the other panels
- The file dialog no longer starts drags by accident, and you can undo a move
- FBX export writes the right UV set and material names, and doesn't write an animation take when nothing moves
- Alembic exports and LilaLink geometry caches have the same triangles and vertex order on each frame
- Maya scenes that use Z up import facing the right way
- Go to Bind Pose works with a joint selected
- Snake case naming no longer removes the underscore before a number, as in spine_01
- Outliner rows left out of Isolate Select no longer look hidden
- Updating Lila removes old bundled extensions

## 0.30.0 - 2026-12-16

### Updates

- Annotations put a note on a point with a locator and text you can drag. Maya distance and angle dimensions and annotations import too
- Send to Unreal asks once for the whole selection and sends meshes in a group separately
- Drone Camera edits while you fly: click selects, W, E and R pick tools, and right drag flies. The Keys option switches back to Fly
- Overlap has separate force and torque scales, an alpha per joint, and named states that blend over time
- The Channel Box shows the world centre of the selected components, and typing or dragging it moves them
- Weight painting has a wireframe toggle and opacity, middle-click resets them, and Relax Weights does 1 pass by default
- Ctrl while painting a value paints 0, or 1 when the value is 0. A Painting preference switches to Maya's 1 minus the value
- Weight painting, vertex painting and deformed meshes draw much faster on large meshes
- Deleting edges can also remove the vertices left joining two edges, set in Preferences
- Quad Remesh rounds hard-surface shapes more gradually and sizes faces along creases more evenly
- Agents connected over MCP can run Lila without a window, and a script that fails is rolled back
- Agents can try up to six versions of a script side by side and keep whichever looks best
- Agents can check whether meshes touch or overlap and slide one until it touches another
- Script completion shows each flag's type, range and default
- Maya Compatibility runs more Maya rigs: math and quaternion nodes, default cameras, follicles on meshes, and joints parented under the mesh they skin
- Lila starts faster

### Fixes

- Morph targets whose names have characters a node name can't use, like blendShape1.smile from FBX, import
- Sample scenes set up again when their setup script changes, and the Bistro sample shows its cutout materials
- Fixed a crash on exit after a video was shown, and a crash in Open as Nodes

## 0.29.0 - 2026-12-14

### Updates

- Sculpt strokes go into the mesh as you make them, so saving, autosaving or exporting while you sculpt keeps your work. Cancel Sculpt is gone: undo the strokes instead
- Export Graph Image in the node editor's right-click menu saves or copies a PNG of the graph, the selected nodes or the view, at up to 4x scale
- Image Sequence nodes can blend between frames with motion interpolation
- Install LilaLink in Project builds LilaLink with your project's engine and installs missing build tools. Lila warns when the LilaLink in Unreal is a different version
- Python scripts can switch workspace and listen for workspace and preference changes
- Maya Compatibility runs more Maya tools: Maya modules and userSetup scripts load at startup, Python plug-ins load, and many commands give Maya's errors and results
- Quad Remesh follows painted density on smooth shapes and gives small parts more faces
- Layers and Quick Select Sets panels can be made narrower than their toolbars
- Moving a few points or editing a few skin weights on large meshes is much faster

### Fixes

- Quad Remesh no longer hangs on parts it can't lay out. Those parts are left as triangles with a note, Cancel always works, and symmetry defaults to Auto
- Long paint layer stacks and many duplicated layers no longer use huge amounts of memory
- The Sculpt panel fits narrow columns: brushes wrap onto more rows instead of being cut off
- Outliner Always Show Icons shows the state icons on all rows
- The updater asks for administrator rights when Lila's folder isn't writable
- The GPU driver check no longer calls a newer driver out of date

## 0.28.0 - 2026-12-13

### Updates

- Flurry: build particle effects from nodes, with presets such as Tears under Create > Particles. Export them to USD or Alembic, or send them to Unreal as a Niagara system that plays in sync with the animation
- Apprentice (experimental): follow lessons step by step in your own scene, or record your own, from Help > Apprentice
- Undo history can be saved with the scene. Turn it on with Edit > Record History
- Render Timelapse makes a video of your model building up from its recorded history, and Bring Back from History copies an object back from an earlier step
- Fill Rest in Topology remeshes what you haven't retopologized by hand and welds it to the faces you have
- Topology Loops can add wedges at the corners, with a setting for how far they are subdivided
- In Retopo Draw, points dragged to the symmetry line weld to their mirror, Ctrl+Shift double-click deletes a patch, and points behind the mesh can't be picked
- Python expression nodes have typed inputs and outputs, can keep state between frames, and have a code editor
- Translate Maya Script in the Script Editor rewrites a Maya script for Lila and reports what is left to do by hand
- Maya Compatibility scripts follow scene, time and parenting changes made in Lila
- Texture painting updates only the area under the brush, so strokes show up sooner
- Floating panels dock only while you hold Ctrl
- Wireframe can be turned on in the Render toolkit
- Old names of renamed commands, flags and nodes still work in scripts
- Crash reports remove your user name and computer name from file paths
- Esc after an extrude finishes it and hides its handles

### Fixes

- Maps bake on the CPU on Intel GPUs without ray tracing
- Texture set graphs, generated node groups and Painter imports open with their nodes laid out without overlaps
- Reload Scene asks before it discards your changes
- Dissolve Edges joins faces that share more than one edge
- Fixed a crash when starting Texture Paint
- Fixed a crash when switching layouts just after Lila opens maximized
- Fixed objects getting invalid transforms when parented under an object scaled to zero

## 0.27.0 - 2026-12-11

### Updates

- Debevel collapses baked bevels to sharp edges, and Auto Bevel can bevel them again live
- Topology Loops mode draws rings of quads around a mouth, eye or nostril
- Topology Pencil shows guide width bands and has a guide opacity setting
- In Topology Pencil you can redraw part of a picked guide, and a middle-mouse drag bends a guide
- Topology strips get narrower in tight turns so they don't fold over
- Topology draws the symmetry plane as a red line along the reference mesh
- Ctrl+Shift-click or Delete removes a whole live topology construct
- Extensions can run a userReady.py when Lila is ready, add command actions with option boxes and ship studio layouts, and they can check API_VERSION
- Preferences are regrouped into fewer tabs, with new Tools and Animation tabs, and settings that depend on another one grey out when it is off
- When you make something a Show toggle and hide it, the viewport tells you which key shows it again
- Icon files take the theme colour at any size and reload when you edit them
- Replies to your reports show as a status bar button until you read them in My Reports
- The Guide drawer opens over the viewport

### Fixes

- Mirrored topology no longer makes far-side faces that only touch the symmetry plane
- Fixed a crash when picking a retopo pair with its roles swapped
- Top bar items no longer flicker when an extension adds a menu

## 0.26.0 - 2026-12-11

### Updates

- NeDO: a learned cloth and soft-body solver, picked per garment in the Cloth Solver option box, on the CPU and GPU
- Tailor: plastic creases that hold their shape, Grab Cloth for scripts, and Drape Mesh, Drape Sheet and Soft Bodies in the Tailor toolkit and menu
- Soft Bodies extension: softBody, crushMesh and shatter, with plasticity, tearing and cracks that run between pre-fractured chunks
- exportMLDeformer can bake a soft-body solve per pose into the training cache
- Texture states: layers blended in by a driven weight, exported as a states atlas with MF_<Set>_States in Unreal
- Masonry: masonryKit for panels, loose stones and plaster slabs, plaster as one coat with broken edges, rounded stones, and Lumen cards set by masonryShip
- LilaLink: Max Lumen Mesh Cards on import, and distance field and indirect lighting flags on placements
- Large scenes: binary scenes read meshes on demand with stand-ins and a page file, and the viewport streams them
- Texture streaming: material maps compressed to a BC cache on the GPU, with mip levels read by on-screen size
- Viewport per-frame passes skip unused work and keep caches across camera moves
- Guide drawer: a goal-first tool guide at the foot of the tool box, with Show to point at each tool
- The command palette offers the flags a value typed without a name could belong to
- Show Modifier Edges draws only on the selection, and the Attribute Editor hides the Ink section until it is in use

### Fixes

- Selecting a garment no longer bakes its history in the Vertex Color or Topology toolkits
- Fixed a crash on exit after saving a large mesh made by an extension

## 0.25.0 - 2026-12-09

### Updates

- Ink: Line Sets, mesh strokes, inkBake to curves and SVG, an Ink panel, and MF_LilaInk for Unreal
- Stylized hair meshes: shell tip blend and sharp tips, proxy normals, an inverted hull outline and a toon hair band
- Groom colliders: locks rest on, and you draw over, meshes besides the scalp, such as a separate face
- Groom palette has a Hair section, and the toolkit has tiles for Shell, Stylized, Proxy Normals and Outline
- Plating is now Panels, with a Random Panels fill and random plate heights. The Layout Pencil palette is the Panels toolkit
- Panel Layout edits lines and cuts plates faster on layouts with many lines
- Split Faces Random geometry node cuts quads into random rectangles
- Lila draws its own title bar on Windows, with the window buttons on the menu bar row, and **Use the system title bar** turns it off
- Layout bar: pick which layout tabs stay on it, and it folds into one layout button when the menu bar runs short of room
- Welcome page redesign: New Scene and Open in the header, scene thumbnails in Recent, news cards, and a changelog that opens over the page
- Scene thumbnails are saved with the scene, and made on open when missing or older than the file
- LilaLink: a TintBaseColorMap switch on the material core
- Extensions can add top bar and status bar items and use icons from files, and the log says which extensions did not load
- The updater says why the last update did not install and keeps the installer log

### Fixes

- Menu search leaves out status labels and ignores clicks on disabled rows
- Fixed crashes in Channel Box drags, the Vertex Color toolkit and the Texture Set panel

## 0.24.1 - 2026-12-06

### Fixes

- Retopo Draw picks large faces across their whole area on curved references

## 0.24.0 - 2026-12-06

### Updates

- Gaussian splats: import .ply, .sog, .spz and .splat files, level and clip them, make collision, and send them to Unreal as tiles with LODs and collision
- Apartment splat capture sample in the welcome screen's Examples, now in collapsible Features, Scenes, Captures and Assets groups
- Print toolkit and Print layout, with presets for current Bambu Lab, Prusa, Creality, Elegoo, Anycubic, QIDI, Sovol, Snapmaker, Voron and Formlabs printers
- Transfer Morph Targets copies morph targets onto retopologized meshes
- The viewport Show popover has draw and pick toggles per type, including UCX_ collision
- meshSeparateCoplanar moves apart parts whose faces lie on top of each other, and meshCheck reports them
- Buildings and settlements stand on the terrain's own heightfield, with many new pieces: gutters, ivy, lot walls on slopes, retaining walls, guardrails, curve mirrors and service wires
- Large towns open much faster: street tops are cut in parallel tiles and settlement meshes are cached beside the saved scene
- Library assets that changed on disk reload when a scene opens

## 0.23.0 - 2026-12-05

### Updates

- Skin Toolkit: skeleton, bind, weights and display in one panel, opened by the Rig layout
- Vertex Color Toolkit: color sets, painting with blur and sharpen, levels and curves with a live preview, and bakes from material channels
- The path traced view keeps adding samples while it converges, and shows vertex colours
- Marking menus too long for the screen wrap into columns or move up
- Menu search ignores hyphens, so xray finds X-Ray
- Send to Unreal sends trees and plants as foliage, one foliage type per group
- Japanese towns: kawara roofs, utility poles and wires, vending machines, phone boxes, bus stops and mountain road signs

### Fixes

- Combine keeps the shading of meshes without stored normals, and Reduce keeps each face's material

## 0.22.1 - 2026-12-04

### Fixes

- GPU bake no longer crashes on GPUs without ray query
- Material thumbnails no longer rebuild pipelines on every edit
- Performance traces upload in their own request, up to 95 MB

## 0.22.0 - 2026-12-03

### Updates

- Maya HumanIK characters import as Puppeteer characters with arm and leg IK, reverse feet and a retarget characterization
- The Material Editor preview renders the material as the viewport draws it, on a ball, a primitive or the selected mesh
- Shelf Grid panel docks a shelf as a grid of buttons
- Shift-drag on a gizmo handle clones and extrudes
- A second Outliner opens from a button in the filter row
- Deleting vertices removes only those on two edges and points you to Dissolve for the rest

### Fixes

- Assigning a material to a generated mesh keeps its generator

## 0.21.0 - 2026-12-03

### Updates

- Copy and paste modifier stacks from the Modifiers panel
- Remove Number Suffix strips trailing numbers from the selected names
- The viewport header's Snap button lights while snapping is on and shows each active step and target
- Frame Selected zooms 3x by default, and J toggles rotate snapping
- Menus too tall for the screen open in columns, and torn-off menus lay their rows out in columns

### Fixes

- Shader fixes for Intel's shader compiler
- Gizmo drags on objects with a driven transform no longer crash

## 0.20.0 - 2026-12-02

### Updates

- Material instances follow a parent material in every input they don't override, and LilaLink sends them as Material Instance Constants
- Retopo any existing mesh with Edit Selected, Conform and Smart Conform; Retopo Draw deletes edges and loops
- Lock, template, bounding box, shadow and renderable states per object, as Outliner icons or right-click items
- Plume sends a ray-marched box volume to forward-shaded Unreal projects, and six-way lit flipbooks
- Settlement streets build road meshes from the settlement's own streets, with crosswalks and curbs
- Set as Workspace in the file dialog's right-click menu

### Fixes

- Menus taller than the screen scroll
- Compute shaders that crash the GPU driver stay off on later launches

## 0.19.0 - 2026-12-01

### Updates

- Maya Compatibility: Maya Python and MEL scripts run in Lila
- Basic renderer, picked in first-run setup, after a crash, from the status bar, the Renderer menu or Preferences
- Create Reference takes glTF, FBX, OBJ, Blender, COLLADA, STL and PLY files, and referenced meshes keep their materials
- Quadrangulate works in object mode and follows edge flow and symmetry
- Morph paths are off by default, with a Show Morph Paths toggle
- Plainer help, tooltips and messages

### Fixes

- F frames everything with nothing selected, and works in more cases
- Lila no longer hangs on exit when an MCP call is waiting

## 0.18.0 - 2026-11-30

### Updates

- Plume: smoke, fire and explosion simulation with a toolkit, VDB sequences, flipbooks and Niagara send
- Insert Loop has Relative and Equal Distance modes
- Wrangle texture node runs Slang code
- Knife: Ctrl+Alt+click inserts a snapped edge loop
- An outdated GPU driver shows a notice in the status bar

## 0.17.1 - 2026-11-29

### Fixes

- Deleting vertices joins the faces around them instead of deleting those faces

## 0.17.0 - 2026-11-29

### Updates

- Edit > Array makes the array at once, with handles and a ring Radius and Center
- Mirror through the pivot or bounding box centre
- Delete All in the modifier stack menu
- The Adjust Last Op popup follows the option box's labels and order and sizes to its fields
- Tab+RMB Locator and Joint place on the selected components or the surface under the cursor

### Fixes

- Path Traced turns itself off on a GPU driver that crashed building it, until the driver changes

## 0.16.0 - 2026-11-28

### Updates

- Slide tool: edge and vertex slide along the surface, in the Model menu, toolkit and Shift+RMB menu
- Split Rings on edges: Along adds loops beside the selected edges, Across cuts through their ring
- Live Grip: hands keep gripping a target as it or the hand moves
- Image planes show in chosen views, with per-view toggles in the menus
- Hideout site kits; sites clear settlement lots and zoneFromSites keeps site zones in step

### Fixes

- V and C snapping: templated meshes and faces being dragged no longer hide targets

## 0.15.0 - 2026-11-27

### Updates

- Image Sequence: texture previews and the 2D View follow sequence frames and keyed values over time; Frame timing mode shows a keyable sequence frame
- Hotkey Editor binds and edits Python hotkeys
- Manipulator Space actions (World, Object, Parent, Cycle) set move, rotate and scale together
- Box and lasso select take a mesh they overlap, not only one with a vertex inside
- Settlements: streets off the edge end in dirt tracks, dead ends get turning heads, raised and planted islands between carriageways, ground cut on the terrain grid so it never dips under
- worldBuild replace removes everything an earlier build of the world made

### Fixes

- Combine keeps stored normals and tangents
- Soft select no longer drags the base of a fresh extrude along with it; the Soft Select HUD shows while it is on
- Fixed a crash when moving texture graph nodes
- Fixed a crash when double-clicking a gradient stop after its colour popup closed
- The folder picker no longer keeps a stale typed name when you go to another folder
- Fixed a crash when placing a Blockwork prefab with entity properties

## 0.14.0 - 2026-11-26

### Updates

- Open World: World Remix of real terrain and OpenStreetMap data with fictional names, World spec with worldBuild sending a whole world to Unreal
- Buildings: procedural building generator with styles, enterable interiors, Edit Rooms and Paint Bays tools, two-tone modules, building level of detail and HLOD proxies
- Settlements: towns from OpenStreetMap, streets with sidewalks, curb returns and patched junctions, draped ground, parks and yard trees
- Site Kits: ports, cruise terminals, cemeteries, airstrips, farms, villages, compounds, islands and lighthouses with graded ground
- Zones: painted zone layers with a Zones tool, panel and overlay, sent to Unreal as volumes and data layers
- Slots: swappable parts with rules, overrides and pins, and a Slots panel
- Coast and water: bathymetry, channels, mangroves, reservoirs, boat and air routes; Draw Channel, Draw Dam and Draw Airstrip tools
- Instance colours in the viewport, path tracer, reflections and Unreal (MF_LilaInstanceColor)
- Fetch Missing Data downloads a world's real data with sizes shown first; downloads show progress with Abort
- Faster scene opening, frame building and freeing of large worlds; memoryReport
- Updates install with a progress window

### Fixes

- Fixed a node editor crash when the mouse moved after a rebuild
- Fixed a crash on quit after an extension unloaded

## 0.13.0 - 2026-11-24

### Updates

- Dozens of new texture graph nodes, every blend mode and the full Math set
- Texture graph parameters with presets, expressions and a seed re-roll
- Repeat zones and a Text node in texture graphs
- Per-node output size and bit depth, named texture set outputs, UDIM-aware Image nodes
- Node Timings overlay and a pinned material preview in the Texture Graph
- Cloud noise and edge fade on volume materials
- D toggles pivot editing; Move section in the Modeling Toolkit with a Custom axis
- V and C snapping skip points hidden behind meshes
- Channel Box Size row: type a size to scale the object to it
- Save Group to Library; group interface rows rename and reorder

### Fixes

- Fixed a crash when opening a scene with a saved layout

## 0.12.0 - 2026-11-23

### Updates

- Grouping in every node editor
- Shift extends the node selection
- Choice attributes edit directly on nodes
- Sky atmosphere sizes with its node's scale, so a scaled-down planet keeps its air

## 0.11.0 - 2026-11-23

### Updates

- Bake Masks writes a 0/1 mask per object or material into vertex colour sets
- Masks bake maps pack a 0/1 mask per material, object or group into RGBA
- Add Layers per ID makes a fill layer masked to each entry of the baked ID map
- Random Colors shades each mesh in its own colour, bakes to materials or vertex colours, and keeps its seed in the scene
- Sky atmosphere is a node in the Outliner, placed by its transform and off while hidden
- Outliner warns about meshes too big to draw without jitter; Mesh > Split into Tiles fixes them
- Pref to keep the whole move, rotate or scale gizmo drawn while dragging a handle
- Scale tool draws and picks plane handles like Move
- Shift+double-click on a second object's edge adds its loop

### Fixes

- Bevel faces take the material of the faces beside them
- Header menu rows show their option box on the menu's first open
- Geometry-nodes groups built by an extension keep their modifiers when it reloads

## 0.10.0 - 2026-11-22

### Updates

- Sky Atmosphere and volumes: physical sky lighting from ground to orbit, and volumes ray marched in the viewport and path traced, sent to Unreal as SkyAtmosphere, height fog and Heterogeneous Volumes
- Blender import brings Principled Volume, Volume Scatter and Volume Absorption materials in as volumes
- = and - resize the manipulators
- The path traced view keeps adding samples under a sky atmosphere or volumes, and draws scenes of only volumes

## 0.9.0 - 2026-11-22

### Updates

- Scene lights off is now visible: viewport badge, header icon, popover toggle, key toast and a chip on light handles that turns them back on
- Number fields share one drag: left-drag changes the value, click types, middle-drag up or down opens the Step Ladder
- TIFF reads greyscale, signed, 32-bit, tiled and planar images, keeping data values as stored
- B tap bridges a bridgeable edge selection only when the opt-in preference is on

### Fixes

- A failing Python menu action reports its error instead of crashing

## 0.8.1 - 2026-11-20

### Updates

- Crash reports name the task and shutdown step that was running

### Fixes

- Fixed a crash on quit when a settings change was still queued
- Fixed a GPU bake crash on material maps for a group with no high meshes
- The sculpt cursor no longer vanishes after undo or redo
- Vulkan pipeline cache is checked on load and cleared after a crash that used it, so a bad cache no longer crashes every launch

## 0.8.0 - 2026-11-20

### Updates

- Weathering (in development): grunge, edge wear and chipping, edge decals, ivy, ground scatter and tint, and roofing, window, wire and rooftop clutter generators. Drag presets from the Library's Presets tab onto meshes. Sends to Unreal with MF_LilaGrunge, MF_LilaGroundTint, MF_LilaFoliageWind and MF_LilaInterior
- Masonry buildings can be aged with a weathering preset; Masonry ivy grows through Weathering
- Image Sequence texture node, keyable texture node parameters, flipbook export with MF_LilaFlipbook
- OBJ import makes materials from .mtl
- Ctrl+E edits the open marking menu; new marking menus ask for a hotkey on first save
- Manipulators: a preference swaps clone drag (Y) and fine control (Shift)
- Scenes reopen with the viewport tool they were saved in
- Library thumbnails draw in the background

### Fixes

- Long undo and redo steps notify once, so undoing a big edit no longer rebuilds the scene per step
- Fixed a crash placing the dock drawer button while a tab bar closes

## 0.7.1 - 2026-11-20

### Updates

- Preferences opens with Ctrl+Alt+P; the status bar button shows the hotkey
- Crash reports: asked once with Send automatically preselected; the crash dialog leads with Send

### Fixes

- Fixed an intermittent crash evaluating a Twist after another Twist in GroomLab
- Tailor GPU drapes give the same result every run

## 0.7.0 - 2026-11-19

### Updates

- Texture sets handle huge images: image files larger than the GPU allows are fitted to it with a warning, outputs too large for one GPU buffer evaluate page by page, and PNGs over 2 GB load
- Linking or setting a Material Output input adds the channel it needs to the texture set
- LilaLink warns when Unreal caps a texture over 16384 to 16384

## 0.6.0 - 2026-11-18

### Updates

- Bevel Blocks in the Blockwork toolkit: rounded bevels shade smooth through their corners, and an edge stays square only where another block covers it
- Blockwork Carve cuts straight through the block it is drawn on
- Blockwork shapes on 1-3 and Ctrl+1-3, leaving 4 to wireframe
- Hotspot walls round a corner take one trim and run on round it
- Hold Y and drag faces or edges to extrude them, with a pref to make Shift-drag do it
- Subversion source control provider, with shelving

### Fixes

- Displacement Preview works on paged texture sets
- Fixed a crash when applying a layout preset while work runs in the background
- Scrubbing an Adjust Last Op field re-runs the op
- File types no longer refresh the desktop on every start
- A failed pipeline build is logged and never saved to the pipeline cache

## 0.5.0 - 2026-11-18

### Updates

- Blockwork edits while the Drone Camera flies, with a Drone camera option; its keys and status sit clear of the Drone Camera banner
- Texture edits on hotspotted Blockwork faces take them off the live hotspot

### Fixes

- Scenes resolve relative paths against their own folder while loading
- Fixed a crash when applying a layout while a scene loads

## 0.4.0 - 2026-11-18

### Updates

- Blockwork: draw, carve, clip, extend, hollow and join blocks on a grid for level blockouts, with arch doorways, live bevel, mode and shape keys, and grid snapping
- Blockwork face texturing: shift, scale, fit, justify, wrap round corners, align to edge, strips, hotspots and texture lock, from the Block Textures panel
- Blockwork entities, visgroups, prefabs and collision hulls; entities send to Unreal as actors; Saltmarket example scene
- Send to Godot and Send to Unity extensions, plus Unity and Godot examples that re-import a Lila scene on save and follow it live with Sync
- lilabatch --help, --export and --quiet; Export on Save scene setting
- Node Editor: rename nodes and notes (F2), select notes and frames by title, copy and paste them; scene nodes show their sockets and edit values on the node
- Texture nodes: Fresnel, Comparison, Logic, Select, Step and Smooth Step; Image node alpha output and colour space
- Layer and decal projections follow their mesh and read the bake's position and world normal maps
- Retopo Draw moves edges, faces and edge loops; inserted loops snap to the reference
- Attribute Editor shows long arrays as a scrolling table, so huge USD primvars open instantly
- New panels join their side's tab group

### Fixes

- Grid and wireframe flicker with temporal AA, buried Retopo Draw points, colour maps read as sRGB, 16-bit position and height bakes, frame cap timing, Plane cut on concave faces, Hotspot layout of flat islands

## 0.3.0 - 2026-11-17

### Updates

- Materials pick texture sets, whole or one map at a time; rename and delete sets from the Node Editor, Texture Set panel and Texture menu
- New Texture Set comes with a paint layer; New Texture Set per Material makes one for each material
- Paint strokes reach every selected mesh they cross, in the viewport and the 2D View
- Paint symmetry is the brush's own, apart from the mesh's; Sets can limit strokes to the dock's set
- Material and texture brushes keep their real-world size on the surface, whatever each part's UV density
- Normal tool paints raised and sunken shapes: Raise and Lower
- Brush material picker: searchable, by category, with thumbnails
- Favourites: star brushes, smart materials, alphas, textures and picker rows to keep them at the top
- Reset Brush and a Default preset; presets keep the current stroke tool unless made for another
- Each layout keeps its own 3D, Split or 2D texture view
- Topology tools hide the reference's wireframe, with a Reference Wireframe toggle
- Quick Select Sets: Select button for the highlighted set
- Command palette reopens on text left unrun and pastes as one line

### Fixes

- Select Users with several materials, one undo step per field-label drag, F over the Outliner, viewport overflow menu toggle state, texture layer ids after undo

## 0.2.0 - 2026-11-17

### Updates

- Updater: visible resumable downloads, Install Now, patch installers, Reinstall Lila
- Node editor: path bar, Parent Group (U, mouse back), Open Group (I), group items in the right-click menu
- Texture nodes: Vector Math, Separate/Combine RGB and XYZ, Remap bounds take links
- Grid Fill radial style: rings to a pole of kite quads
- Retopo: Draw Offset and X-Ray Reference
- Maya import replays separate, extract, combine, delete faces and merge vertices, flags meshes it can't, and handles hundreds of history steps
- A toast when an import, export or open logs warnings or errors
- Merge Vertices welds exactly two vertices at their centre
- Faster extension loading

### Fixes

- Bridge no longer welds ends to a border bulging past the sides
- Texture Set panel fixes: library shelf builds when shown, Channels and Resolution keeps its height
- Fixed a crash when an extension unloads or reloads with work still queued

## 0.1.2 - 2026-11-16

### Updates

- Menus, marking menus and the status line show each command's hotkey; menu search lists each command once
- Knife: undo outside pending points, Ctrl+Shift+click deletes an edge, Ctrl+Alt+click its loop
- Ctrl+Delete and Ctrl+Backspace dissolve; Alt+LMB+MMB dollies the view
- Auto Bevel in the Shift marking menu
- Meshes with edge-adding modifiers draw their original edges; Show Modifier Edges adds the modifiers' edges
- Material order: middle-drag materials in the Material Editor and slots in Material Slots; Edit Material in the object marking menu
- Texture nodes: Image UV input, Mapping and Projection, per-axis Transform scale
- Trim Sheets import ZenUV trims (JSON, preset .py, pasted Arcbrush data); UV Toolkit and UV menu have the Trim Sheets mapping tools
- 2D view redraws faster

### Fixes

- Texture Paint: paint batches no longer block the viewport, back faces skipped, a warning when textures are off, fields reset to defaults

## 0.1.1 - 2026-11-16

### Fixes

- Lila opens after installing when **Launch Lila** is ticked, and after an update installs

## 0.1.0 - 2026-11-16

### Updates

- First alpha release, with a Windows installer on the [releases page](https://github.com/lila-3d/Lila/releases)
- Lila updates itself: when a new version is out it offers **Install When Lila Closes**, downloads it and installs it once you close Lila
- **Help > Check for Updates** checks now
