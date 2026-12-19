# Board atlas model handoff

Updated src/hse/signage.js after HSE review. Retained all 11 anchors and slot paths. Small images under 300 px high get one bounded sharpening pass before enlargement. Wide textures scale uniformly to 4096 px. Scene defaults apply sRGB and up to 8x anisotropy. File mode uses window.rigSignImages and honors images=0.

Node syntax and synthetic sharpening, threshold and local loading checks passed. No repack performed. Next, integrate the supplied crops and file-mode script, repack and have software review verify both modes, readable captions and board placement. Atlas location and content limitations from the HSE note remain.
