# Stage 4 - Meeting room exterior review 1

FAIL. Loaded repacked index.html with tools/headless.cjs, called WK.enter() and WK.build(), held W with yaw Math.PI from (10.5, .2, 44) for 180 steps of .02 s. Climbed to y=.35 then .50 but stalled at z=46.36 from step 41 through 180, outside the doorway at z=46.7. Check whether the folded exterior mesh generates a single collision box spanning the entrance.

An exterior ray hit selectable meeting room geometry. Selecting meetroom showed the correct heading and hid the 11-child roof group. Clearing selection restored the roof. This headless test used stub rendering.

Return to stage 3 for doorway collision correction, repack, and retest.

## Stage 4 - Meeting room exterior review 2

FAIL. Confirmed app.js contains shell.userData.nocol. Repeated the same Node headless walk on the repacked page. At steps 41 and 180 the position was (10.5, 0.50, 46.36). The walker never reached z > 47. The doorway remains blocked. Rendering was stubbed.

This is the second failed review of the entrance. Stop and ask the user before proceeding per AGENTS.md.
