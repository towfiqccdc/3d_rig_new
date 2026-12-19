# Walkthrough boundaries

Local simulation facts, from static inspection.

1. The body probes start 0.62 m above the feet with radius 0.30 m. The movement step integrates upward speed without a ceiling test. The overlap solver corrects only X and Z, even when a probe is directly below a box. Its near-zero horizontal distance fallback uses the box centre, so a ceiling edge can push the player sideways. This is a plausible escape mechanism pending reproduction. See `src/character/guide.js` line 5, `src/character/movement.js` lines 3–12 and `src/character/collision.js` function `resolve`. Meeting-room walls have window and door cutouts in `src/equipment/meeting-room.js` lines 43–45.
2. Fence runs use X = ±70 and Z = ±54.3 with a gate gap from X = −44.7 to −37.3 on positive Z. Panels reach Y = 2.42. The coil and top strands override raycast, excluding them from collision collection. See `src/environment/fence.js` lines 2, 8, 12–22 and `src/character/collision.js` line 7.
3. Raised pipe stacks have an invisible box reaching Y = 1.15 + 4 × 0.15 + 0.4 = 2.15. Ideal jump rise is 5²/(2 × 13) ≈ 0.96 m. Thus the player can clear panel height from this support if within reach. The arena limit is radial at 103 m. See `src/equipment/pipe-yard.js` lines 19–26, `src/character/guide.js` line 5 and `src/character/movement.js` lines 5–10.
4. The first of 14 large rocks is centred exactly on the east fence at (70, 0.25, 0). That loop has no exclusion around fence runs. See `src/environment/desert.js` line 21 and `src/environment/fence.js` line 8.
