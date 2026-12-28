# Accessibility testing and audit records

This document describes the **ongoing method** for accessibility work. It is intentionally limited to practices that should remain useful between audits. It is not a live status dashboard and must not be used to infer that the current site conforms to WCAG.

## Sources of truth

Keep information in the place that can maintain it accurately:

- **GitHub issues and pull requests:** current defect status, ownership, implementation decisions, and retest follow-up. Link a finding to its implementation issue; do not copy open/closed status into this document or an audit report as a second status tracker.
- **CI runs and their logs/artifacts:** results of automated checks for the exact commit that ran.
- **Dated audit snapshots:** historical evidence of what was examined, on which revision, in which environment, and what the result was at that time. A snapshot is not silently updated as issues change.
- **This guide:** testing method, reporting conventions, and stable references only.

## Standard and claims

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level A and Level AA as the audit baseline. Evaluate every success criterion applicable to the scope. A criterion may be marked **Not applicable** only with a short reason; one scanner result must never be treated as evidence that an entire criterion passes.

Distinguish carefully between:

- **Pass:** the criterion was evaluated using suitable methods and sufficient evidence was recorded for the tested scope.
- **Fail:** a reproducible failure was observed and evidence is recorded.
- **Not tested:** the relevant check was not performed, or the available evidence is insufficient.
- **Not applicable:** the criterion genuinely does not apply to the content or functionality in scope, with the reason recorded.

Use **Needs manual review** as a work note where automated tooling cannot decide a result. Do not convert it to Pass without manual evidence.

A site-wide WCAG conformance claim requires complete evaluation of the declared scope, all applicable criteria, and verification of remediation. Automated scan scores alone are not conformance claims.

## Repeatable test method

For each test session, note the commit SHA and date in the working issue or test notes so results can be tied to the code that was examined. Define the route and component scope; include generated routes, shared components, and relevant desktop/mobile states rather than selecting only one representative page. A test session or preliminary investigation does not automatically require a new repository report.

Record the actual environment used:

- Browser and exact version; operating system and version.
- Viewport dimensions in CSS pixels, zoom/text size, and device context.
- Assistive technology and version for each screen-reader test.
- Automated tool and version, configuration, route list, and command.
- Any unavailable environment or test, with the reason.

Use automated accessibility scanning as a first pass. Prefer an existing project tool; otherwise use a free/open-source tool that can run with the project's existing infrastructure and without paid services or recurring charges. Record tool versions and reproducible commands. Automated results do not replace manual testing.

Manual checks should cover, where applicable:

- Keyboard-only journeys, logical focus order, visible focus, focus not obscured, Escape behavior, and focus entry/containment/restoration for overlays.
- Screen-reader names, roles, states, relationships, reading order, announcements, and language pronunciation.
- Form labels, instructions, required/optional states, validation, error identification, and success/status feedback.
- Contrast of text and applicable non-text controls/indicators; record the actual foreground/background values and ratios.
- Reflow at 320 CSS pixels, text resize to 200%, and usable browser zoom.
- Target size, image alternatives, document language and language of parts, heading structure, and semantic landmarks.
- Responsive states and interactive controls for search, filters, forms, navigation, and donation actions.

Check reduced-motion behavior as an additional usability check. Do not mislabel the AAA animation-from-interactions criterion as an AA requirement.

Do not submit real personal information or make real donations during testing. Use synthetic data or an approved test route only when submission testing is necessary and authorized.

## Reporting findings

Give every finding a stable ID within its snapshot (for example, `A11Y-001`) and record:

- Severity (blocker/critical, high, medium, low) and why it was assigned.
- Affected route, component, source path/selector, and relevant state.
- Applicable WCAG success criterion(s) and level, where relevant.
- Environment and assistive technology used.
- Exact reproduction steps, expected behavior, and observed behavior.
- Evidence: screenshot, DOM/source reference, screen-reader observation, or measured contrast values.
- A practical remediation and a link to the GitHub issue or PR that tracks it.

Separate **confirmed findings** from suspected issues and untested areas. Do not report a source-level suspicion as a runtime-confirmed failure. Where a defect is confirmed, create or link a focused GitHub issue and avoid duplicate tickets.

## Creating a dated snapshot

Create a repository snapshot only for a substantive, completed audit or a meaningful completed re-audit—not for every test session, partial investigation, CI run, or small follow-up. Preliminary observations and work-in-progress belong in the relevant GitHub issue or PR.

Use:

`docs/audits/accessibility/YYYY-MM-DD.md`

Keep the snapshot concise and limited to information that provides durable historical value: the audit date and exact commit SHA, declared scope, methods/tools and versions, actual environment, a criterion-coverage summary with outcomes at that time, confirmed findings, limitations, and links to the issues that track remediation.

Do not commit raw scanner dumps, verbose logs, generated reports, full-page recordings, or other bulky/ephemeral test output. Keep automated output in the corresponding CI run/logs/artifacts; link to the run or a specific artifact when it is useful. Keep detailed actionable reproduction steps and current ownership/status in the relevant GitHub issue or PR rather than duplicating them in the snapshot. Add screenshots or other supporting evidence to the repository only when a small, stable item is necessary to understand a finding and cannot be referenced elsewhere.

Treat a dated snapshot as a historical summary of what was evaluated on that revision. Do not rewrite it as issues close or the site changes, and do not use it as a live progress tracker. Create another snapshot only after a substantive audit/re-audit is completed. If a genuine factual error is found, add a clearly labelled correction/addendum that preserves the original record and explains the correction.

Do not maintain a separate manually updated list of live bug statuses in Markdown. Link to GitHub issues for current status.

## Useful references

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [How to Meet WCAG (Quick Reference)](https://www.w3.org/WAI/WCAG22/quickref/)
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
