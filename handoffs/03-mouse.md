# Mouse implementation

Updated src/character/input-and-step.js and style.css and rebuilt app.js. Escape from I inspection enables immediate desktop canvas look with a hidden cursor, then requests capture on key release. Movement keys and clicks retry. Capture, blur, reinspection and exit clear fallback and pending keyup. Overlay guards preserve UI access. Normal unlocked drag behavior is unchanged.

Node syntax check and tests/validate.py passed. Software review should test native capture and refusal, unpressed motion, retry, ordinary unlock, blur, inspection and exit. Unlocked travel is bounded by the canvas and screen.
