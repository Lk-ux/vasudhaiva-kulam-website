# UI/UX and Frontend QA Checklist

Use this checklist when creating or materially changing user-facing pages, components, forms, navigation, or visual styling. Scale verification to the change's scope and risk. Complete responsive and interaction checks relevant to the affected layouts, controls, and flows. Substantial or breakpoint-sensitive UI changes should cover representative mobile, tablet, desktop, and relevant intermediate widths; content-only or isolated changes need only the viewport(s) required to validate the changed behaviour. Mark genuinely inapplicable checks as not applicable, and record checks that could not be performed.

Read [DESIGN.md](./DESIGN.md) for the organisation's visual language and [AGENTS.md](./AGENTS.md) for the repository-wide engineering workflow.

## 1. Requirements and content

- [ ] The page or component's purpose and primary user task are clear.
- [ ] The implementation follows the requested scope and existing information architecture.
- [ ] Navigation labels, calls to action, and form instructions are understandable.
- [ ] Organisational facts, statistics, programme details, testimonials, and payment claims are verified; none are invented.
- [ ] English and Hindi content, where present, retain their meaning and are not clipped or awkwardly truncated.

## 2. Visual consistency

- [ ] Existing design tokens and shared components are reused.
- [ ] Colors, typography, spacing, radii, borders, and elevation are consistent with DESIGN.md and src/styles/global.css.
- [ ] The primary action and information hierarchy are easy to identify.
- [ ] Whitespace and content density are balanced.
- [ ] Cards, shadows, gradients, glass effects, and animations are used only when they serve a clear purpose.
- [ ] Images are relevant, appropriately sized, and do not cause unexpected layout shifts.

## 3. Responsive behaviour

- [ ] Relevant mobile layout and flow checks pass (where affected).
- [ ] Relevant tablet layout and flow checks pass (where affected).
- [ ] Relevant desktop layout and flow checks pass (where affected).
- [ ] Relevant intermediate or breakpoint-adjacent widths have been checked where layout behaviour could be affected.
- [ ] No horizontal overflow, overlapping, clipped text, or inaccessible off-screen controls remain.
- [ ] Navigation, grids, forms, images, and buttons reflow appropriately.
- [ ] Touch targets are comfortable to use on touch devices.

## 4. Interaction and state coverage

- [ ] Every visible button, link, and interactive control has a real, correctly scoped action.
- [ ] Hover, active, focus-visible, and disabled states are clear where applicable.
- [ ] Forms provide labels, validation feedback, submission/loading feedback, and success/error feedback.
- [ ] Empty, loading, and error states are handled where data or asynchronous work is involved.
- [ ] Repeated submissions and recoverable failures do not produce confusing behaviour.
- [ ] Motion is purposeful and respects reduced-motion preferences.

## 5. Accessibility

- [ ] Semantic HTML is used for headings, landmarks, links, buttons, and form controls.
- [ ] Essential flows can be completed using a keyboard.
- [ ] Focus is visible and follows a sensible order.
- [ ] Inputs have programmatic labels and errors are associated with their fields.
- [ ] Informative images have meaningful alternative text; decorative images are appropriately ignored by assistive technology.
- [ ] Actual text/background and control/background combinations have sufficient contrast.
- [ ] Important meaning is not conveyed through color alone.
- [ ] Hindi/Devanagari content has sufficient line-height and vertical space.

## 6. Functional and regression checks

- [ ] Primary user journeys affected by the change have been exercised.
- [ ] Internal links and navigation destinations work.
- [ ] Forms and external integrations show clear outcomes or explain when the integration could not be verified.
- [ ] Existing shared navigation, footer, and related page layouts remain intact.
- [ ] Existing donation, initiative, volunteer, contact, or privacy flows are checked when the change could affect them.
- [ ] Browser console and network errors relevant to the changed flow have been reviewed where browser tools are available.

## 7. Performance and rendered output

- [ ] Images and other assets are appropriately sized and optimised.
- [ ] The change does not add avoidable client-side JavaScript or heavy dependencies.
- [ ] Layout shifts, unnecessarily long animations, and avoidable rendering work have been considered.
- [ ] The actual rendered page has been inspected at the relevant viewport sizes when a browser preview or automation tool is available.
- [ ] Visual verification is not inferred solely from a successful build.

## 8. Verification record

Record the checks that actually ran. Do not mark a check as passed if it was skipped, timed out, unavailable, or only partially completed.

- [ ] npm run check
- [ ] npm run build
- [ ] Relevant browser, responsive, accessibility, or interaction checks (describe below).

**Pages / components inspected:**

**Viewports checked:**

**User journeys exercised:**

**Commands and results:**

**Not checked / limitations:**
