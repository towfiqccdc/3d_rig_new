# Boundary software review

PASS. The packed walkthrough passed all seven scenarios in node tests/jump-boundaries.cjs, including the rack jump, room walls, corner, window and both exits.

A separate headless check merged the world-space bounds of 44 fixed panels with a 0.00001 m tolerance. All four sides were continuous except the intended 7.4 m gate opening. The minimum horizontal distance from any of the 14 transformed rock boxes to a fixed panel was 1.00 m.

No boundary defects found. These checks did not exercise the moving gate or visual rendering. Next, include gate operation in the interactive walkthrough check.

## Guard cabin after window and desk collision changes

PASS. In the packed headless walkthrough, normal forward walking at X -33.65 from Z 49 crossed the guard doorway at Z 50.1 and reached Z 51.5111. Turning around without resetting position or velocity returned the walker outside to Z 49.2089. Y stayed at 0.2. Each leg used 40 WK.step calls of 0.02 seconds at yaw pi and then zero, without sprinting or jumping. No access defect found. Include this result with the ten-room jump regression.
