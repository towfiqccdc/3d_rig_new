Stage 4 review of pump/cmp1600.html using the bundled Three.js r128 and Node. Browser rendering checked separately by the orchestrator.

Passed 13 distinct groups, mesh ID ownership, finite transforms for 1,692 placements including instances, and finite nonempty bounds for each group. Combined world bounds rounded to three decimals span (-4.240, 0.004, -1.948) to (3.985, 4.029, 1.983). All 13 IDs were first ray hits across the five camera presets at aspect 1.6.

Issue for stage 3. In Drive view project (-1.21, 1.90, 1.50) into the camera. The first hit is the guard at UV (0.686224, 0.609942), inside a transparent hole at 68 repeats. The next hit is the drive wheel. cmp-view.js takes the first intersection regardless of alpha, so clicking through a hole selects the guard. Wheel reachable from Rear. Check alpha-aware picking for the guard and rerun both hole and solid guard picks. No implementation edits.

Stage 4 retest passed after grille.raycast update. The original opening selects drive. An adjacent solid grille point projected from (-1.197, 1.90, 1.50) selects guard. Reported issue resolved.
