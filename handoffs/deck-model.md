# Stage 3 | Chain gates

Added 40 instanced links at the V-door and replaced the 16 slide links. Both use red and white links, anchor hardware and independent 2.2 m collision boxes. Exposed slideChain for the F action, updated the sign and tagged the inclined chute.

Node syntax and Three.js r128 geometry checks passed. Both collision spans match the posts and reach y=12.7. Hiding the slide chain leaves its collision box independent.

Next steps are movement integration, repacking and separate runtime review of walking, jumping, F activation, descent and landing.
Integrated painted checker plate on main deck and landing, F gated descent and uphill blocking, relocated mudeye to outer rail and updated inspection copy. Repacked. validate.py and deck-access.cjs passed. Next independent runtime review.
Review follow-up. An H2S reset during boarding now restores the slide chain before clearing S.slide. Recheck interrupted boarding in runtime review.
