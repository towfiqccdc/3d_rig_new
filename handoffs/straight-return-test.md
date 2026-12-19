# Straight return software review

PASS. Loaded index.html via tools/headless.cjs with packed data. The flowline has one cylinder from (1.12, 9.3, 0) to (22.9, 3.4, 0) and no posts. All nine return dots followed that segment at 0, 0.2 and 8 seconds, including wraparound. Beyond x = 6, the only registered mesh whose bounds expanded by the pipe radius intersected the path was the intended header.

Shakers sit at z = ±1.2 with the header and label centered at zero. Tank 1 and pit groups have the −3 shift. Pit focus and label both center at z = −18. Equipment selection and camera targeting worked. Rendering and DOM were stubbed, so visual overlap and walking clearance remain unverified. No blocking defects found. Next step is a visual walkthrough.
