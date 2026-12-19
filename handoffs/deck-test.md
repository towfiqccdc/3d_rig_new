# Stage 4 | Deck access

Reviewed the source and ran node tests/deck-access.cjs against index.html. Exit 0. Walking and jumping stopped at both chains. F opened the slide gate, descent completed and the gate returned. Uphill travel stopped and passage under the chute worked. The eyewash position matched (26.98, 2.64, -24.7) and the main deck had its bump texture.

No failures in the tested paths. Three.js warned about unsupported secondary UV sets. Headless testing does not establish rendered texture quality or west-side eyewash clearance. One untested edge case is that h2s.js clears S.slide without showing the chain if interrupted in the first half second. Check whether that reset is reachable during boarding. Next step is visual review and interruption testing.

## Stage 4 recheck

Expanded node tests/deck-access.cjs passed with exit 0. West approach stopped at (26.42, 2.6625, -24.7), within the expected range. Starting H2S immediately after pressing F restored the chain and cleared the active slide. Both earlier questions are resolved. No failures. Secondary UV warnings remain. Next step is visual review of the rendered surfaces.
