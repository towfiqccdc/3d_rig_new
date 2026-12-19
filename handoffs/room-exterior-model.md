# Stage 3 - Meeting room exterior

Updated src/equipment/meeting-room.js with a single folded off-white skin matching the camp pitch and depth, yellow trim below the threshold, white corners and removable roof fascia, five darker windows with projecting louvres and outward sills, and a camp-blue canopy with existing slate rails. Both exterior boards now mount clear of the crests. Footprint, openings and interior layout remain unchanged.

Ran the exterior construction with bundled Three.js. Raycasts verified the shell leaves the doorway and all five windows open and covers solid wall samples. The shell uses 1,694 triangles and all four fascia pieces belong to the roof group.

Next step is page review after repacking. Check sign readability, entry, windows and roof hiding in the walkthrough. No known geometry blockers.

Review correction - Excluded the merged shell from movement collision because its bounding box spanned the doorway. The wall pieces remain collidable. Checked a 0.9-wide entry path against padded exterior mesh bounds and verified native shell raycasts. Retest the walkthrough after repack.
