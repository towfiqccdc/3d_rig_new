# Firefighting container placement

The supplied `research/site-standard/Drilling_Site_Standardization_Atlas_EN_Full_72pages-1.pdf` labels a “Fire Control Room” on PDF pages 4 and 7. This supports the room concept only. The styling comes from the brief and the placement from the scene.

1. The requested visual is a red rectangular container shorter than the meeting room, empty inside, with no AC and a blank inventory board. Source is the project brief. No equipment list or operational status is implied.
2. The meeting room is 16 by 5.4 with floor at 0.5 and clear height 2.9. Its center is (17, 49.4) in X,Z. The back fence is at Z 54.3. See `src/equipment/meeting-room.js` line 5, `data/site-layout.json` meetingRoom and `src/environment/fence.js` lines 2 and 7.
3. Painted muster bounds are X −33 to −25 and Z 45 to 52 with corner posts. The optional green circle extends east to X −23 (center −29, 48.5 and radius 6). Interpret the requested gap as adjacent to these markings. See `data/site-layout.json` muster, `src/hse/muster.js` and `src/hse/zones.js`.
4. The left rear raised rack at (−4.1, 49.4) has a 4.8 wide proxy and outer caps reaching X −6.58. A loose pallet at (−7.3, 46) reaches X about −8.05 including the rotated upper board. See `data/site-layout.json` pipeStacks and `src/equipment/pipe-yard.js` stack and final pallet loop.
5. Proposed scene dimensions only, derived from 2–4. Center (−15.6, 49.4), length 13.4 along X and depth 5.4, front toward decreasing Z. Body spans X −22.3 to −8.9 and Z 46.7 to 52.1, leaving 2.2 to fence, 0.7 to circle's eastern extent and about 0.85 horizontally to pallet. Keep front fittings away from the pallet and verify navigation after modeling. These are virtual geometry gaps only.
