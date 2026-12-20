# Shale shaker study page

Files: shaker.html, shaker/*.js (core, skid, feed, basket, vibrator, site, flow, info, app), research/shale-shaker.md.
Standalone page like bop.html. Main scene, repack.py and app.js are untouched.

Done: linear-motion shaker (two counter-rotating motors, 48 deg throw, 3 deg deck), possum belly with 3 gates, 3 screen panels, wedge blocks, springs, catch pan, launder, mud tank, cuttings chute and bin. 27+ selectable parts with info panel. Start/Stop, vibration, feed and deck angle controls, cutaway, covers off, flood warning.
Checked in headless Chromium: no page errors or 404s, picking works, flood warning triggers, stop runs down.
Not checked: real GPU rendering, mobile layout, performance on a low-end laptop.
Open: no link from the main scene yet (needs a src/ui edit and python repack.py). Vibration is slowed and exaggerated for visibility. Figures are illustrative, see the Not verified list in the research note.
