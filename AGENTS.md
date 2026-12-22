# Rig_HSE | Default rule for every change

Before reading code, identify the requested behavior and predict the smallest set of files that owns it. Start with the closest match below. Use a filename search or a narrow symbol search if unsure.

- Rig equipment and floor: src/equipment/<component>.js. Side frames are in swing-up.js. Deck framing is in rig-floor.js.
- Mud equipment: src/equipment/mud/<component>.js. Circulation and animation wiring are in src/simulations/mud-system.js.
- Shaker study: shaker.html and the relevant shaker/<component>.js. Shared parts are in shaker/. The two rig placements are in src/equipment/mud/shale-shaker.js.
- Walking, collisions and input: src/character/. Selection and inspection actions: src/ui/selection-and-orbit.js or controls.js.
- Inspection text: locate the matching ID in data/inspections/README.md and edit only its source card.
- Page layout and styling: the affected page and its linked stylesheet.

Read only the relevant functions or sections. Expand scope only for a direct dependency, a shared interface, a failing check or an explicit request. Skip unrelated files, backups, asset contents, old handoffs and full-project dumps. Reuse findings already in context. Apply this rule to delegated work too. Pass short handoffs and file paths instead of full history.

Never open or hand-edit root app.js, packed.js, geometry.js, checks.js or sign-images.js for code review. Use source files. The separate shaker/app.js is editable source. After src/ or inspection changes run python repack.py, checking required assets are present first. Validate with focused tests and summarize results briefly. Only run broader checks when shared behavior changes or a focused check fails.

For equipment research, modeling and HSE changes, follow the workflow below. For routine imports, text, styling or maintenance, keep the work scoped to the request.

# Rig walkthrough workflow

You are the orchestrator. Use subagents for the stages below.
Run them one at a time, in this order.

1. Research: find technical facts about the equipment. Save them with
   sources to research/<topic>.md.
2. HSE review: a separate subagent checks each fact against its source.
   Mark APPROVED or REJECTED with reasons. Rejected goes back to step 1.
3. 3D modeling: build only from APPROVED facts. Change only the code
   needed for this task.
4. Software review: a separate subagent tests the page and reports bugs.
   It does not fix them; send them back to step 3.

After each stage, save a short note to handoffs/: what was done, key
findings, open issues, next step. Pass that note on, not the full history.

Stop after 2 failed reviews of the same item and ask me.
Ask me before deleting files or making big layout changes.

After completing and verifying requested project changes, publish them to towfiqccdc/3d_rig_new on main without asking again unless the user says otherwise. Preserve unrelated work and never force-push.
