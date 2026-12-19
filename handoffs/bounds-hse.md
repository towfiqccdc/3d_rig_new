# Boundary HSE review

APPROVED for simulation changes. Checked all four claims in research/bounds.md against the cited local files.

1. APPROVED. guide.js defines 0.30 m probes starting at 0.62 m. movement.js lacks an upward stop. collision.js resolve pushes horizontally even for overhead contact. Meeting-room walls include openings. Additionally, meeting-room.js lines 46-52 tag the merged shell itself nocol, while collision.js line 7 checks only ancestors. The shell can act as a solid box across the room. Honor the mesh flag while retaining individual walls.
2. APPROVED. fence.js places panels at X = +/-70 and Z = +/-54.3, with a positive-Z gap from -44.7 to -37.3. Panel tops reach 2.42 m. Own raycast overrides exclude coil and strands.
3. APPROVED. pipe-yard.js gives raised supports a 2.15 m top. Ideal rise is 25/26 m and the 103 m radial limit permits crossing.
4. APPROVED. desert.js places rock zero of 14 at (70, 0.25, 0) without fence exclusion.

Reported baseline jumps crossed the fence from the rack and displaced players in both rooms. Their exact causes still need regression checks. Next, correct collision and rock placement, preserving gate and doorway access. Test jumps, room corners, clearance and normal travel.
