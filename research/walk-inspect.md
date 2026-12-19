# Walk inspection source findings

1. Walk inspection already calls the free-camera picker at screen center. Signs open separately, equipment calls sel, and a miss displays a hint. See app.js lines 2282–2298 and 2575–2580.
2. I toggles inspection. The shortcut map invokes existing selected-item controls, including Center, Isolate, Fade, Hide, Details and BOP study. See app.js lines 2599–2610 and controls.js lines 24–43.
3. Walk inspection CSS exposes the shared controls and open detail panel while hiding search, equipment list and empty results. See field.css lines 69–75.

These are static observations of the working files. Runtime behavior remains untested. No equipment or safety content changes are required.

## Independent review

1. APPROVED. inspectPart passes (0,0,true) to pickPart, which handles signs before selecting equipment. A null result triggers the aiming hint.
2. APPROVED. KeyI switches between inspectPart and resumeWalk. Digits 1 through 6 call the corresponding control handlers defined in controls.js when available.
3. APPROVED. The walkInspect selectors display eligible tool groups and the open side panel and hide #find, #list and #none.
