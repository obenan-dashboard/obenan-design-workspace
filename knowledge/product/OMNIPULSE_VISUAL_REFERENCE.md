# OmniPulse UI: pick the surface before styling it

**Status: reference only.** A score page, a report cover and a working
dashboard have different jobs. The captured files below do not establish
a single approved dashboard theme. Start with the [dashboard playbook](DASHBOARD_PLAYBOOK.md).
For a workspace-only blind exercise, use the written brief, not the linked
screens or implementation. Review images only after freezing that build.
For a reproduction, identify the requested frame and state first.

## Match the right reference

| Surface and source node | What the capture shows | What not to copy elsewhere |
| --- | --- | --- |
| [Ranking Authority score page](../../research/design/2026-12-product-figma-inventory/screens/onboarding-dec-2025/dev-ready-jan-2025--desktop-score-page-template.png) · `2597:55552` | Explanation on the left, rankings on the right. One spectrum row identifies the featured business, reinforced by a star. Neutral peers, bottom action bar. | Do not put that gradient on every tile, heading or control. |
| [Report opening](../../research/design/2026-12-product-figma-inventory/screens/onboarding-dec-2025/dev-ready-jan-2025--overview.png) · `2597:56390` | A black introduction with the score as the focal point and a colourful composition below. | Not a dark-mode specification, app shell or reason to add decorative glass to a table. |
| [Revised dashboard](../../research/design/2026-12-product-figma-inventory/screens/onboarding-dec-2025/revised-flow-jan-2026--dashboard.png) · `8405:23408` | Business summary at left, results and comparison below the introduction. January 2026 working frame, not marked ready for development. | This scaled image is not a spacing scale, an approval of heavy shadows or a source for live numbers. |

See the [source inventory](../../research/design/2026-12-product-figma-inventory/inventory/onboarding-dec-2025.md)
and [component catalogue](../../research/design/2026-12-product-figma-inventory/inventory/onboarding-dec-2025.components.json).
Desktop Score page template (`403:21589`) and Mobile Score screen template
(`454:29898`) are distinct Figma component sets, not Common UI export names.
For implementation, verify the [installed component contract](../implementation/README.md).
Never recreate a mark from a screenshot or present a reference business's
numbers as product data.

## Worked example: desktop ranking at 1440 × 840

These are **pixels in the exported PNG**, not universal CSS values or
approved tokens. Inspect the score image at its native size. Coordinates
are zero-based from the top left. Compare against the same size and state.

| Measurement | Reproducible observation |
| --- | --- |
| Alignment | At y=130 the divider spans x=128–1311. Content width 1184 px; 128 px outer margins. Align text, comparison panel and action bar to those edges. |
| Panel and rows | The panel begins at x=702; the highlighted row begins at x=726 and ends at x=1287 (y=281). Both side insets are 24 px including the panel edge. At x=840 the first row spans y=265–343. |
| Surfaces | At y=352 sample x=660 (canvas `#F0F0F0`), x=710 (panel `#F7F7F7`) and x=800 (peer row `#FFFFFF`). |
| Highlight | At y=277, x=740, 980 and 1270 read `#EE8511`, `#B33D7F`, `#0E99E0`. At (740,333) the same row reads `#EBAD06`. These are **sample points, not gradient stops**. Get the fill type, vector, stop offsets, alpha and colour space from the original component. |
| Action | At x=950 the primary fill `#4470DC` occupies y=768–815 (48 px). The secondary control is outlined. Check the surrounding inset separately from button padding. |

The [style export](../../research/design/2026-12-product-figma-inventory/inventory/onboarding-dec-2025.styles.json)
did not capture mode values for the 89 onboarding variables. That does not
mean the source is empty. Do not recover typography, shadow recipes, gradient
stops or mobile padding by guessing from pixels.

## What an agent must deliver for a match

1. **Name the version and component.** Use the nominated dashboard frame
   and matching component variants. Record each value once under its role:
   page gutter, section gap, card inset, row height, control padding, heading
   and body styles, surface, accent, focus, radius and elevation. Link to the
   source of each value. Mark missing values unknown, not zero. Keep Gleb's
   brand identity; don't substitute another font or a legacy logo.
2. **Reuse one definition per role.** The same control in the same state
   and density must have the same box, type, fill and behaviour on every
   page. Record any intentional exception and its source. Verify long labels,
   hover, focus, disabled, loading, empty and error states. Pair status
   colours with labels or symbols. Never sacrifice contrast to match a flaw.
3. **Compare like with like.** Use the same fictional fixture, viewport,
   browser, loaded fonts, zoom and pixel ratio. Capture each relevant
   component and its surrounding page. Align the images at native size,
   overlay them and note differences in px or colour value. Check the
   playbook widths too. Without a matching reference, report responsive
   behaviour separately from fidelity. Do not infer success from the
   ObiGEO structure check.
4. **Return a short evidence table:** screen / state / component / source /
   expected / measured / difference / pass, mismatch or unverified.
   Recheck the same role on a second page. For an independent test, give
   two fresh agents the same repo revision and minimal task, never each
   other's work. Compare both against the reference, not just each other.

## Optional smoky study — separate from reproduction

Only when requested, compare a second version side by side with the unchanged
baseline. Start with a subtle neutral separation at a sticky action bar
where content scrolls underneath it. Preserve crisp rows, status colours,
text contrast and visible focus. Test one spacing change at a time. Avoid
decorative fog, global blur and gradients behind text. No experimental
value enters shared defaults without a recorded decision.

## Evidence freshness

- Observed through: `2026-12-11`
- Source revision: `Figma file zXNtlYotBEYKpqCJG1isn1 as read on 2026-12-11`
- Re-verify on or before: `2027-03-11`
