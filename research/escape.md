# Walk inspection UI

- F1. In [input-and-step.js](../src/character/input-and-step.js#L10-L44), inspection releases pointer lock. I and Esc both call resumeWalk during inspection. That function resets the camera projection and clears keepWalk before calling setClick and requesting capture.
- F2. [Input lines 2–8](../src/character/input-and-step.js#L2-L8) show that setClick can display hClick while unlocked and keepWalk suppresses it until capture. Canvas clicks and movement keys retry capture. The [walk HUD](../src/ui/walk-hud.js#L6) binds hClick to wkclick.
- F3. [index.html line 24](../index.html#L24) puts Inspect BOP before Focus. [Input line 35](../src/character/input-and-step.js#L35) maps Details to 5 and Inspect BOP to 6.

No equipment specifications change. Verify the walk pose and prompt visibility at runtime.

## Independent review before implementation

- F1 APPROVED. Both keys enter the same resume path. Projection reset and prompt evaluation precede the lock request.
- F2 APPROVED. The display condition checks keepWalk and lock state. Both retry handlers are present. Corrected the HUD citation to src/ui/walk-hud.js line 6, which binds hClick to wkclick.
- F3 APPROVED. The first button in the markup is bopStudy. The key map assigns it 6 and details 5.
