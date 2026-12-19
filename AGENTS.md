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