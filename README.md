# CCDC | Land rig HSE viewer

## Start

Extract the complete folder and open **index.html** in a desktop browser with WebGL and hardware acceleration enabled. The supplied GLB models and Three.js are bundled locally. Allow a moment for the crane and people to load. The separate single HTML edition contains the viewer and models in one file.

For your own image folder, put **img** next to **index.html** and use an HTTP server or your existing web host. From this directory, Python users can run `python -m http.server 8080` and open http://localhost:8080/. Use **?images=0** without photos or **?lite=1&images=0** for lower rendering cost. Local double-click mode and the single HTML edition use built-in boards and discussion prompts. Missing induction slides do not count as delivered training.

See **FLOOR_REVIEW.md** for access routes, design references and limits.

## Restored scene

The original flat desert, daylight and equipment are restored. Standard rendering follows the display pixel ratio up to 2 with no automatic reduction during movement. The source archive lacked asset/pipe_slips.glb. The marked location remains available for inspection.

## Explore

- Drag to orbit, zoom with the wheel or pinch, and choose one of 15 camera views. The lighting selector changes between Desert daylight, Original daylight, Sunset and Night shift.
- Click an item in the scene to select it in place. Select Focus to frame it or Details to open its HSE information. Equipment search also frames the chosen entry.
- Isolate keeps the selected item against the desert. Fade others makes surrounding equipment translucent. Choose the same action again to cancel it. Hide removes one selection from view and lets you pick equipment behind it. Use Undo hide to restore the last selection or Show all to restore all visibility without moving the camera. Reset view and entering Walk site also restore visibility. Some entries represent connected groups or a whole area. Choose Reset view to return to the overview.
- Rig motion pauses hoisting, rotation, screen motion and flow markers. Mud flow illustrates multiple possible paths, including well control. The paths do not depict one simultaneous operating lineup. Cutaway fades the tank shells and selected building walls.
- Walk site uses W, A, S and D, mouse look, Shift to run, V for third person, E to inspect, F for available interactions and R to return to the start. Escape releases the mouse. Press it again to leave. Use the displayed controls on touch screens.
- H2S simulation starts a practice scenario. The scoring model, gas colours, alarms and wind are illustrative. The drill uses one fixed destination. An instructor should discuss circumstances where that location or route is unsafe.

## Review before use

This is a conceptual training model. The original desert setting, much of the site layout, operating scenarios and most of the equipment descriptions were retained. The program does not establish load ratings, clearances, lift boundaries, pressure ratings, fall protection, exposure limits or equipment compliance. Confirm the actual drawings, placards, emergency contacts, alarms, detector settings, PPE and evacuation procedures before delivering site-specific training. Character poses approximate interactions. No real injury outcome is predicted.

See **EQUIPMENT.md** for the 82-item change record and research links. Geometry derived from the supplied archive remains subject to its original asset permissions. Three.js licensing is in **THREE-LICENSE.txt**.

## Editing the viewer

Open index.html to run the checked-in build. Python is only needed to rebuild after source changes. From the project directory run

```powershell
python repack.py
```

The build uses the Python standard library. It generates app.js, checks.js, geometry.js and packed.js. Direct changes to these four files are overwritten on rebuild. The browser still loads classic scripts so the same page works when opened directly or served over HTTP.

| Change | Edit |
|---|---|
| Major equipment positions | data/site-layout.json and src/core/site-layout.js |
| Models, rig floor and facilities | src/equipment/ and src/environment/ |
| Mud pumps, tanks, solids control and treatment | src/equipment/mud/ |
| Pumps, flow paths and assembly order | src/equipment/mud/flow-paths.js and src/simulations/mud-system.js |
| Electrical yard | src/equipment/power/ and src/equipment/power.js |
| Shared palette and material cache | src/core/materials.js |
| H2S simulation | src/simulations/h2s.js |
| Walk inputs, collision and route logic | src/character/ |
| Character rigging and animation | machinery.js |
| Inspection, signs, discharge and zones | src/hse/ |
| Camera selection, walk HUD and induction | src/ui/ |
| Rendering, shared primitives and asset loading | src/core/ |
| Sky, ground, lighting and selection effects | field.js |
| Search and toolbar | controls.js |
| Styles and page markup | style.css, field.css and index.html |
| Inspection cards and prompts | [Find by ID or name](data/inspections/README.md). Edit the matching JSON file and run python repack.py. The equipment.json and checks.json files are generated exports. |
| Camera presets | data/views.json |
| Display board images and sample milestone | boards.json and img/ |
| Model sources | asset/*.glb, geometry/*.bin and data/meshes.json |

Equipment rows contain ID, display name, description, hazards and controls. Checks use the same IDs. Camera values are target X/Y/Z, distance, azimuth and polar angle in radians. Keep the original coordinate conventions. Some positions remain local to the equipment that owns them.

The files in src/order.txt are ordered source sections. Some share an enclosing function or closure. Build them together and check the generated app.js for syntax. Add new sections to src/order.txt exactly once. Reuse the box and cylinder helpers for identical shapes. Clone shared geometry before editing its vertices or disposing of it.

The binary geometry files retain the original custom encoding. Rebuilding packages them into geometry.js so opening index.html works without a server. The six external GLBs are loaded directly over HTTP or through packed.js in local mode. Run the build after changing models or boards. Keep the original image paths, including img/board1.png through img/board6.png, img/assembly.png, img/static/ and img/induction/s01.jpg through s21.jpg.

## Equipment and layout conventions

Use data/site-layout.json for major anchors in metres. Most pairs are [x, z]. Stairs use [x, z, direction], oil stores use [x, z, orientation] and the muster and chemical store arrays include width and depth. Mud system positions use the local frame offset by mudOffsetX. Pump stations are [pump Z, suction line Z]. Pit bounds are [min X, max X, front Z, rear Z]. Both the muster area and the drill destination use the muster entry. Local geometry, pipe routes, zone outlines, viewpoints and walk triggers can still contain fixed coordinates. Review these separately before moving equipment.

Mud equipment builders receive their shared drawing helpers and dimensions from src/simulations/mud-system.js. The power system follows the same pattern in src/equipment/power.js. The remaining source sections use the same classic script runtime. The source order is also the model creation order, which matters for simulation and picking.

## Blender copies

Run `node tools/export-models.cjs` after a build to export the 11 custom meshes into exports/glb/. The exporter decodes them through the viewer and checks each file with GLTFLoader before writing it. These are individual meshes, each with one instance's scale and local origin. The assembled surroundings, world placement, animation and custom shaders are outside the export. The GLB files are editable copies. Regenerating them overwrites the exports, so save Blender edits separately. The viewer continues to use the original binary data and data/meshes.json through src/core/mesh-decoder.js. No export is required for ordinary web or offline use.

## Checks and deployment

```powershell
python tests/validate.py
node tests/scene.cjs
```

The scene test uses Node 22 or newer with the supplied Three.js and GLTFLoader. It constructs the scene with a simulated DOM and renderer, compares equipment bounds and mesh totals against tests/original-scene.json and exercises search, selection, walking and the gas drill. It also compares a SHA-256 fingerprint of mesh buffers, transforms and selected material settings against the pre-reorganization scene on Node 26. Different math implementations can affect this exact comparison. It does not test pixels or measure GPU speed.

The optional browser smoke test requires Edge and the Python websocket-client package. Run python tests/smoke.py and python tests/smoke.py --http for file and hosted mode. Use --full to omit the lite option and --shot with a PNG path to capture the overview. Confirm the page on target hardware before deployment.

For a hosted copy, include index.html, the root runtime JS and CSS files including geometry.js, boards.json, asset/, img/ and THREE-LICENSE.txt. Keep packed.js for double-click support. Exclude exports/, tools/, backups/, handoffs/, research/, tests/, src/ (except src/equipment/bop.js), geometry/ and data/ from the public deployment. The original local project is archived in backups/rig-before-modules.zip. Extract it into a separate directory for comparison.

The immediately preceding modular version is backed up in backups/before-equipment-modules.zip, excluding earlier backups.

## BOP component study

Open bop.html directly or choose Full stack from the U-type study. The study loads src/equipment/bop.js directly. Include that file, bop.html and bop-study.js in the deployment even when the rest of src is excluded. Rebuild the main viewer with python repack.py after changes. See research/BOP_Assembly.md for evidence and limitations.

The assembled model is the default. Use the Original rig link in the study or index.html?bop=original to select the preserved Meshy stack. Use index.html?bop=parts to compare. Query switches reload the page. The pre-change project is archived in backups/before-bop.zip and geometry/bop.bin is unchanged. No installed-equipment model, pressure rating or shear function has been inferred.

Run node tests/bop.cjs for the new assembly, node tests/bop-study.cjs for the inspector controls and node tests/scene.cjs for original-mode regression. tools/export-models.cjs explicitly selects the original rig to preserve the archived GLB export. The BOP inspection study is a separate, non-operational teaching view.

## U-type single ram

Select the BOP stack in Equipment and choose Inspect BOP. The isolated study in ram.html loads three.min.js, u-ram.js and ram-study.js directly. Ship these with the full stack files above. Full stack returns to the previous five-level study. The original rig and component rig are unchanged. The pre-study project is saved in backups/pre-u-type.zip.

Use node tests/u-ram.cjs to check geometry, motion and viewer controls. Run python tools/export-ram.py to regenerate exports/BOP_U_Type.html for offline review without links to the local rig. All dimensions and motion are illustrative. The reference is https://www.tyangtech.com/ram-bop-product/.

## Rig site standard

Use the [supplied CCDC standardization atlas and sign mapping](research/site-standard/README.md) for future Rig_HSE work.
On Windows, double-click Update-Inspections.cmd after editing a card, then refresh with Ctrl+F5. Search the Equipment panel by inspection ID or category. Hover over the ID in the inspection dialog to see its source path.
