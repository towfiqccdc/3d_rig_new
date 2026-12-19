# Boundary modeling

Marked fixed chain-link panels with userData.perimeter and preserved the sliding gate. Shifted rocks 0, 1, 4, 5 and 8 outward. All 14 transformed rock boxes passed a one-metre clearance check using the local Three.js build. Both edited scripts passed Node syntax checks.

Next, integrate the perimeter collision handling and test jumps, gate passage and room movement in the assembled walkthrough.

Guard cabin follow-up. Added invisible solid boxes across both glazed walls and from the floor to the desktop across its footprint. The doorway and visible geometry remain unchanged. Retest desk jumps and cabin access with the updated solver.
Integrated mesh nocol checks, extended fixed panel collision above rack jump height, added headroom checks during upward movement and before stepping onto a sill. Repacked. Test tests/jump-boundaries.cjs and verify rock clearance, panels and room movement.
