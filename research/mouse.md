# Mouse look after inspection

## Independent UI review

1. APPROVED. The original input handlers at lines 2–8, 23, 35–37 and 44–45 confirm the release, request, drag gate and retries.
2. APPROVED. MDN excludes Esc from activation-triggering keydown events and lists trusted ordinary keydown events. Keyup is absent.
3. APPROVED. W3C request step 3 allows the scripted-release exception. MDN distinguishes immediate requests after manual unlock. Check the actual lock target on change.
4. APPROVED. MDN confirms unlocked movement deltas and possible loss at window boundaries. Hiding the cursor cannot remove travel limits.

## Findings and implementation proposal

1. In [input-and-step.js](../src/character/input-and-step.js), inspectPart() releases pointer lock. Escape calls resumeWalk(), which requests lock. Until lock succeeds, ordinary walk mousemove requires a left drag. Movement keys and a canvas click already retry capture.
2. Escape does not grant fresh activation. An ordinary trusted movement key can. [MDN activation events](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/User_activation)
3. The [Pointer Lock 2.0 request algorithm](https://www.w3.org/TR/pointerlock-2/#dom-element-requestpointerlock) allows recapture after scripted release of a previous successful lock without new activation. Browser unlock gestures have separate restrictions per [MDN security notes](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestPointerLock#security). Verify pointerLockElement on pointerlockchange. Do not assume success or universal Chrome failure.
4. [MDN unlocked state](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API#unlocked_state) confirms movementX/Y remain available while unlocked. The pointer can leave the window and the screen edge limits travel.

For desktop inspection return only, resume on Escape keydown with immediate unpressed mouse look and hide the cursor over the walking surface. Propose requesting native lock on matching keyup to reduce conflict with Escape unlock. This timing needs testing and does not supply activation. Cancel pending keyup on blur, exit or reinspection. Retry on eligible input. Clear fallback on capture or walk exit and suspend during inspection and overlays. Preserve ordinary manual unlock.
