# Walk prompt audit
Local source, app.js before edits. No equipment changes.

1. Lines 2351–2355 create the centered wkclick prompt, nested wkleave button and hClick reference. Other CSS selectors occur at 2374, 2818, 2890 and 2997.
2. Lines 2570–2575 update visibility on pointer lock changes and bind a prompt click. setClick also runs on resume and entry (2603, 2625). Correction after first review. keepWalk also guards against leaving walk mode via Escape while unlocked for 2500 ms after scrEnd (2619). Preserve assignments (2600, 2822, 2919) and the reset when locked in setClick (2570) on lock change, resume and entry (2571, 2603, 2625).
3. Canvas clicks and movement-key capture attempts are independent (2569–2575). Preserve S.locked updates, keyboard handling, Exit walk and touch exits (2390–2392, 2619–2629).

## Source review

1. APPROVED. The HUD markup, reference and CSS match each cited location.
2. APPROVED for visibility and click handling. REJECTED for the claim that keepWalk only suppresses the prompt. Line 2619 also checks it to ignore Escape within 2500 ms of scrEnd while unlocked. Keep the reset on successful lock at 2570 and 2603 and the assignments at 2600, 2822 and 2919.
3. APPROVED. Separate listeners handle capture, and toolbar and touch controls call leave independently.

Corrected fact 2 APPROVED. Line 2619 confirms the 2500 ms Escape guard. Lines 2570-2571, 2603 and 2625 confirm the conditional reset on lock change, resume and entry. This supersedes the first rejection.
