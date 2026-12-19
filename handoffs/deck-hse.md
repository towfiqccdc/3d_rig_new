# Stage 2 | Virtual scene only

Checked research/deck-updates.md against the cited layout and source files.

1. APPROVED. The slab top, dimensions, west extension and raised lane strips match. Preserve collision height and visible markings.
2. APPROVED. Rail endpoints confirm the 3.6 m V-door span at z=9.4. Anchor the chain there and keep the separate stair gap clear.
3. APPROVED. The existing 16-link slide chain follows the specified sag between posts. Improve this chain in place and keep the slide trigger accessible. Chute dimensions and orientation match.
4. APPROVED. The trigger only tests near floor level. Ordinary movement and ground selection run separately from scripted descent. Prevent uphill traversal on the chute while preserving passage underneath and the landing sequence. Runtime verification remains open.
5. APPROVED. The offsets, hopper axis, west rail and existing east-side stand match. Move the single mudeye to local (31.48, 2.64, -21.7), world (26.98, 2.64, -24.7). This preserves the hopper alignment. The outer deck spans x=30 to 32 in mud-tank.js, with rail at 31.95. The stand starts at 31.22, leaving 1.22 m on the walkway, and its sign post ends at 31.805, clear of the rail. The centrifuge and pit fence do not cross this spot. Keep the sign post toward the rail and verify loaded model clearance and west approach in the scene.

Next step is modeling, then independent runtime tests. This review covers simulation geometry and behavior only.
