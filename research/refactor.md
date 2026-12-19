# Viewer compatibility before refactoring

Sources refer to the original local checkout. These are software observations only.

1. G appends each identified group to an array under its ID. Pointer selection follows the hit object's parents until it finds an ID, after checking for signs. See app.js lines 112 and 1711.
2. B and C create individual box and cylinder meshes with explicit dimensions. C uses at least 16 radial segments. The mesh helper sets position and enables casting and receiving shadows. See app.js lines 113–115.
3. Walk collision skips instanced meshes and filters by geometry, material and ancestry. It uses bounding boxes, world transforms, cylinder parameters and tread flags. See app.js lines 1821–1828.
4. The page loads Three.js and GLTFLoader before local.js and app.js. Local file mode loads packed.js and parses decoded model bytes. The application supplies a URL loader if no loader is installed. See index.html lines 29–32, local.js lines 1–10 and app.js line 519.
5. The asset directory lacks pipe_slips.glb. The slips group includes a box with an invisible material and a separate base. The deferred request checks for a packed model only in file mode. See asset/ directory listing, README.md under Restored scene and app.js line 256.

## Independent review of original sources

1. APPROVED. G pushes into reg[id]. The pointer handler checks SIGNHIT before walking the parent chain for userData.id.
2. APPROVED. Both wrappers pass their geometry to add, which creates a positioned mesh with both shadow flags. C uses Math.max(16,s).
3. APPROVED. The traversal excludes instanced meshes, checks ancestor flags, geometry types and transparency, then stores transformed bounds, cylinder parameters and tread state. Preserve these inputs during optimization.
4. APPROVED. The script tags establish the stated order. The file protocol branch decodes packed bytes for parse, and the fallback preserves an existing __loadGLB or calls GLTFLoader.load.
5. APPROVED. The path is absent on disk as documented in README.md. The slips group has a hidden-material mesh and separate base. The protocol condition bypasses the packed-model check over HTTP.
