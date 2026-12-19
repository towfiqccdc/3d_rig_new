# Modeling handoff

Split the original viewer into 53 ordered JavaScript sections under src/, including site placement in core/site-layout.js. Run python repack.py to compile app.js, checks.js, geometry.js and packed.js. The scripts use the original scopes and load on both protocols. Matching boxes and cylinders share immutable geometry with a cap per type. Sign refresh skips shared buffer disposal. Search indexes equipment once.

Verified syntax, all 82 equipment entries and checks, 15 views, 11 mesh payloads, packed boards and six GLBs against the baseline. A repeat build produced identical hashes. The existing missing pipe_slips.glb remains unresolved. Next, independently compare page behavior, scene metrics, rendering, signage refresh and interactions in both modes.
