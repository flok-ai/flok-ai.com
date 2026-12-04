# Factory Field animation prompt

This brief consolidates the factory prototype handoff and the refinements made during site integration.

## Reusable prompt

Build a standalone, deterministic pixel-art simulation for the Flok website. Show how a software factory runs several issues in parallel, with each step in its own sandbox and a document handed to the next agent. Start with a still that shows the field layout, role colors, and handoff space.

### Compose the field

- Put a ten-column, four-row field of 37 shallow sandbox outlines on factory navy `#191d29`. Use two double-width enclosures and one double-height enclosure. Size variation represents fit-for-purpose sandboxes in the illustration. Leave the boxes free of resource and model labels.
- Reuse the site's long-necked pixel goose. Use lavender for planners, teal for coders, and pink for reviewers. Keep empty frames dark slate and use the resident goose's color at half opacity for occupied frames. Keep the outlines thin and the geese small relative to their boxes.
- Treat enclosures as reusable workspaces. Any role can work in any bay. Keep stage names, permanent stage columns, and issue IDs off the playfield. Expose issue details on hover, focus, or tap.

### Show a workflow

1. Start with one fictional issue and show at least three agents working within two seconds of playback. Run up to six issues concurrently.
2. A planner finishes a plan, then a document moves into a reserved empty sandbox for a coder. Keep the target visibly empty during the handoff and light it when the new agent appears. Release the previous sandbox at that point.
3. A coder hands a pull request to a reviewer in a fresh sandbox. Some reviews ask for edits and send the document back to a coder. Give each phase a short readable result such as “Plan ready,” “PR ready,” or “Needs edits.”
4. On “Approved,” blink the document upward and the goose downward in a few held states. Reclaim the sandbox and continue processing new issues. “Approved” means the reviewed pull request is ready for human review.

### Implement and verify

- Use discrete 250 ms simulation ticks and let ordinary working poses hold for about a second. Show transfers and exits in a few visible steps. Keep the state engine separate from the renderer, reuse static outlines, and update the changing SVG elements.
- Make the field full-width in navy with the art and controls inside the site's page shell. Preserve a readable grid on narrow screens with a local horizontal scrollbar.
- Center **Play/Pause**, **Next beat**, and **Replay**. Freeze offscreen and in hidden tabs. Give reduced-motion visitors manual stills. Make scene inspection usable with a keyboard and touch, and release timers, observers, and listeners on unmount.
- Keep this a simulation with fictional issues. Verify exclusive sandbox reservations, deterministic replay, review and rework, completion and reuse, and mobile containment. Check the static build and the controls in a browser.

## Current implementation

The Factory Field joined the homepage on 4 December 2026. [FactoryFieldSection.vue](../../app/components/homepage/FactoryFieldSection.vue) owns the markup and playback lifecycle. The [simulation](../../app/features/factory-field/engine.mjs) advances in deterministic steps and the [SVG view](../../app/features/factory-field/field-view.mjs) draws the current state. The first three geese are working by 1.5 seconds of playback.
