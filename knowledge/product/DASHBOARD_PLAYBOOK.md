# Build and review a dashboard module

Start here for an artifact, mockup or review, regardless of the agent.
**Preserve the merchant's task, not just the typeface.** Before drawing, name
the module, selected destination, scope, user permissions and data state.
Use the [product map index](README.md#section-level-routes) for the flow.
Choose the **mode** below, then find the right state in the
[module index](DASHBOARD_MODULES.md). For **Emotion AI**, use the
[populated screen brief](EMOTION_AI_VISUAL_REFERENCE.md). The empty
location selector is not a chart reference.
For **OmniPulse**, use the [visual reference](OMNIPULSE_VISUAL_REFERENCE.md)
to identify the surface, then follow the matching measurements and checks.
Do not open target images during a blind exercise. Never import another
module's spacing or gradient by analogy.
For **ObiGEO**, the [screen guide](OBIGEO_SCREEN_REFERENCE.md) is the
dated module brief. It is not a template for the rest of the product.

## Choose one mode before opening references

| Request | Use | Keep out |
| --- | --- | --- |
| Independent artifact (default for a workspace-only exercise) | Local workspace, relevant dated screen brief, fictional data and offline interactions | App code, private links, prior outputs, screenshots of the target and live accounts. Do not fetch these after a context reset either. |
| Reproduction | Agreed screen, version, viewport, role and state; permitted reference capture or isolated demo | Assumptions of designer approval or a pixel match without matched evidence |
| New concept | The stated design question and allowed proposals. For a general-principles-only experiment omit the screen brief too. | Claims that new navigation, controls or data exist today |

For an actual implementation, use the [Common UI bridge](../implementation/README.md)
and verify the consuming version, public exports and states before proposing
a replacement. A standalone artifact can demonstrate a pattern offline; it
does not establish that the package is installed. No mode authorizes writes
to a live service, publication or deployment.

## Resolve conflicting instructions

- [Workspace identity rules](../../AGENTS.md#legacy-identity-rule) take
  precedence. “The wave once” in the proposed daily-product guide is **not**
  permission to use a historical mark, even as a tiny icon.
- For an existing module, follow its dated screen brief for placement and
  navigation. An exceptions-first principle can prioritise a pending item
  within the page; it cannot turn that item into the page title. A concept
  cannot create routes, product capabilities or shared exports.
- If the evidence covers only a section, name it. Keep the rest provisional.
  If there is no brief, state what is unknown rather than borrowing a
  neighbouring module. Record proposed changes separately.

## Assemble by job

| Part | Example to use | Check the failure case |
| --- | --- | --- |
| Module identity | PageIntro pattern: stable module name. In a module-only artifact begin there. The host owns global navigation. | Switch business or clear the queue. Neither the title nor the tab order changes. No second brand bar. |
| Navigation | TabBar pattern: use the screen's destinations in order, one current item. | At phone width reach the last item by keyboard and touch. Keep its full name. Metrics are not new tabs. |
| Selection | Visible label plus selected value. Show scope below if specified. | Change location during a slow load. Never show the previous location's numbers under the new name. |
| Evidence | Show the count and its basis, not just a percentage. Use a word as well as a status mark. | Distinguish no data, missing answer, unreadable answer and a measured zero. |
| Comparison | State both periods, values, units and signed difference. Use the full chart for timing and the row for magnitude. | Hide colour and hover. Can you tell what changed, by how much and compared with when? Try a tie and a missing baseline. See the [Emotion AI worked review](../../reference/dashboard/emotion-ai/README.md) after a blind run. |
| Detail | SideDrawer pattern: open from the relevant row, preserve the filters and return focus on close. | Escape, keyboard traversal, long names and narrow screens. No permitted edit means no edit affordance. |
| Feedback | StateCard pattern: keep the page frame and replace only the affected content. | Show loading, first check pending, retryable failure and recovery separately. Never fabricate a success receipt. |

These are usage examples, not a component API. The [component comparison](../../research/design/2026-12-product-figma-inventory/SMALL_DETAILS_BIG_SYSTEM.md#what-already-exists)
distinguishes existing primitives from proposed patterns.

## Run the same review every time

1. Use a fresh session per build. Give each the same workspace revision and
   brief. For a minimal test: **“Create an interactive ObiGEO dashboard
   artifact using only this workspace. Local only, fictional data.”**
   Freeze the output before opening comparison evidence. Record any prior
   exposure to the implementation. Do not call a restarted build blind.
2. At **375 × 812, 768 × 1024 and 1440 × 950** compare the same tab, role,
   scope and state at normal reading size. Record title, tab order, controls,
   evidence order, spacing and type. Compare adjacent captures only when
   the reference is for that state. Otherwise record the gap.
3. Switch scope, open one answer, dismiss it with Escape and return to the
   invoking control. Repeat with long labels and no edit rights. Check the
   table's own scroll area, page overflow, focus, contrast and reduced motion.
4. Save a handoff **per build**: mode and revision; sources actually used;
   local output; viewport, state, expected vs observed and evidence per
   mismatch; missing proof; next action. Resume from that handoff, not from
   a second agent's output.
5. Mark each check **pass, mismatch or unverified**. A wrong module title,
   navigation, scope, evidence or legacy mark blocks a fidelity claim even
   if interactions work. A missing capture is unverified, not a pass. Do
   not average these findings into a visual match percentage.
