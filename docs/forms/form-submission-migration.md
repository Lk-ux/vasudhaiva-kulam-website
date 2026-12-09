# Public form submission migration — decision record

**Status:** Pre-migration decision record. No replacement processor has been approved or deployed.  
**Last verified:** 2026-12-09  
**Related issue:** [#62 — Remove Formspree from all public forms](https://github.com/Lk-ux/vasudhaiva-kulam-website/issues/62)

> This document is not a declaration that the migration is complete. The existing Formspree submission actions remain in place until a replacement has passed end-to-end tests with synthetic data and the organization has approved its account ownership, data handling, and retention arrangements.

## 1. Verified repository and deployment baseline

Repository state inspected: `main` at `1606ded99b973eafb7d75099094e3741b464b8c6`.

- The commit has a successful Vercel deployment status. This verifies that Vercel is an active deployment integration; it does **not** identify the Vercel account owner, plan, billing settings, or eligibility for this organization's use.
- `astro.config.mjs` sets `site: "https://vasudhaiva-kulam.vercel.app"`, but does not set an output mode or configure a deployment adapter.
- `package.json` includes Astro and Tailwind, but no `@astrojs/vercel` adapter or other server adapter. The repository has no Astro API route or server-side form endpoint. The current project is configured as a static Astro site.
- The CI workflow runs lint, formatting, type checks, and a static website build. It does not deploy or test a form-processing service.
- A repository code search on the default branch found exactly two active Formspree form actions: `src/pages/join.astro` and `src/pages/contact.astro`. This is a baseline finding, not permission to remove them before replacement testing.
- `src/pages/privacy.astro` currently describes volunteer-interest data in general terms. It does not identify the actual form processor, the partnership form's data categories, or confirmed retention/deletion arrangements. Those details cannot be accurately rewritten until the processor and organizational handling are approved.

### Current public form fields

The current `/join/` page submits Full Name, Email Address, repeated `Interests` values, and `Reason to join`.

The current institutional partnership form submits Organization Name, Contact Person, Corporate Email, and Partnership Type.

Issue [#61](https://github.com/Lk-ux/vasudhaiva-kulam-website/issues/61) is open and defines a substantially expanded registration form. The replacement contract must include every field that is actually present when that page is migrated: Full Name, Email Address, Father's / Mother's Name, Date of Birth, Gender, Address, City, State, PIN Code, Phone Number, Occupation / Profession, Membership Type, all Areas of Interest, the separate Others value, Skills and Experience, Reason to join, and the declaration confirmation. Any additional online signature/acknowledgement field must remain out of scope until the organization approves it. In particular:

- Keep `Reason to join` separate from `Skills and Experience`.
- Preserve every selected interest, including repeated/multi-select values.
- Preserve the membership type as a single selection and the "Others" text value separately.
- Do not collect Aadhaar unless the organization separately approves its necessity, purpose, legal/privacy basis, access controls, and retention/deletion safeguards. It is not part of the proposed default schema.
- Do not ask applicants to supply an organization-issued member number or an authorized signatory's signature/stamp.

## 2. Feasible replacement candidates

The comparison below is limited to candidates that could plausibly keep the Astro site static or use the existing deployment platform. Pricing, terms, and quotas are time-sensitive and must be checked again when the organization makes its account-level decision.

### A. Google Apps Script Web App + restricted, organization-owned Google Sheet

**Technical fit:** A web app can receive POST requests through `doPost(e)` and can execute as the deploying user. The deployment configuration supports anonymous access where the account and administrator policy permit it. The request event exposes both `e.parameter` and `e.parameters`; the latter provides arrays for repeated values, whereas the former returns only the first value. That distinction is essential for the interests checkboxes. See the official [request parameter documentation](https://developers.google.com/apps-script/guides/web#request_parameters).

**Proposed data flow for a proof of concept:** Keep Astro static. Post both form types to one Apps Script endpoint with a server-validated `formType`. Write the validated submission to an access-restricted Sheet owned by an organizational account. Treat that Sheet as the intake queue. Send, at most, a minimal notification containing the submission reference and form type; do not copy the complete applicant record into email.

**Reliability and browser risk:** Apps Script Content Service serves returned content from a different, one-time `script.googleusercontent.com` URL. A normal browser `fetch()` flow must not be assumed to expose a readable response. Prototype the actual anonymous browser flow, redirects, response messaging, iframe behavior (if used), and accessible success/failure feedback before selecting this design. Do not put submission data in a redirect URL or weaken framing protections to make the flow work.

**Limits and cost:** The current Apps Script quotas page lists 100 email recipients/day for consumer accounts and 1,500/day for Google Workspace accounts, with a six-minute maximum script runtime per execution. Quotas are per user and can change without notice; quota exhaustion causes the script to fail. These are limits, not delivery guarantees. The repository does not establish that the organization owns an appropriate Google account, that anonymous deployment is permitted, or that its existing account/storage can be used without incremental cost.

**Privacy and operations:** Suitable only if the organization explicitly approves Google Sheets as the intake destination, names the organizational owner and authorized users, confirms access controls, and establishes retention and deletion procedures. A developer's personal Google account is not an acceptable production owner.

**Assessment:** Best first proof-of-concept candidate because it can preserve static Astro hosting and repeated field values without adding a server adapter. It is **not yet an approved production selection**.

### B. Astro endpoint deployed as a Vercel Function

**Technical fit:** An Astro Vercel adapter can add on-demand rendering and server endpoints, so this is a natural technical fit with the verified Vercel deployment integration. It changes the current static-only configuration and still requires a separately approved storage and notification destination.

**Terms and cost:** Vercel's current Hobby documentation lists included function usage, but Vercel's Terms of Service restrict Hobby use to personal or non-commercial use. The repository does not establish the deployment account/team or whether this NGO's use is permitted under the applicable terms. A successful deployment status is not evidence of plan eligibility. Pro or other paid resources would violate the zero-additional-cost constraint unless the organization separately establishes that there is no incremental cost.

**Assessment:** Keep as a fallback only after the account owner verifies the actual plan, applicable terms, usage limits, billing/overage controls, and an approved no-cost data destination. Do not add the adapter yet.

### C. Cloudflare Workers + D1

**Technical fit:** A Worker can provide an HTTPS form endpoint while the Astro site remains static, and D1 can hold the intake records. This is a credible conventional API/database option.

**Limits and cost:** Cloudflare's current documentation lists 100,000 Workers requests/day on the Free plan. D1 Free currently includes 5 GB total storage, 5 million rows read/day, and 100,000 rows written/day. The pricing page also lists paid rates beyond the free allowances (currently $0.75/GB-month for storage, $0.001 per million rows read, and $1 per million rows written). Workers spending limits can reject invocations at a configured threshold, but the organization would still need to verify account billing configuration and set a protective limit. Free quotas and prices can change.

**Privacy and operations:** This introduces a new provider/account, database, deployment, access-control surface, and retention/deletion process. The repository provides no evidence that the organization already owns and administers the required Cloudflare account/domain.

**Assessment:** Technically viable, but not the lowest-operational-risk path unless the organization already controls the needed account and explicitly accepts the additional service.

### D. Google Forms + Sheets

This avoids custom backend deployment and can provide an organization-controlled response destination if the Google account is approved. It is a fallback only if the organization accepts changing the custom form interaction: styling, validation/error behavior, and accessible status control would be more limited than the existing website forms. It is not the preferred route while the custom form experience remains a requirement.

## 3. Conditional direction and shared processing contract

The first experiment should be an organization-owned Apps Script Web App with a restricted Sheet, while leaving Astro static. This is a conditional proof-of-concept direction, not an unconditional provider selection. It becomes the selected approach only after every gate in section 4 passes.

Regardless of provider, the processing contract must:

1. Accept a server-validated `formType` that distinguishes volunteer/member registration from institutional partnership enquiries.
2. Use an explicit field allowlist, required-field checks, type and length limits, and allowed-value checks at the trusted processing boundary. Browser validation is not sufficient.
3. Preserve repeated interest values as arrays. Do not use a request accessor that silently returns only the first value for a repeated key.
4. Keep a stable submission/request ID and make retries idempotent under concurrent requests. Do not create duplicate registrations when a visitor retries after an ambiguous response.
5. Apply proportionate anti-abuse controls (at minimum, a server-validated honeypot and request validation; add throttling only where the chosen platform supports it reliably).
6. Store the submission before sending any notification. A notification is secondary and must not be the only copy of an application.
7. Keep applicant values out of public URLs, analytics, session-replay capture, and unnecessary application logs. Do not log message bodies or include submitted values or secrets in errors.
8. Transmit data over HTTPS, keep credentials and privileged configuration out of client bundles and source control, and use platform-managed secret properties where applicable.
9. Escape or neutralize applicant-controlled values before writing them into spreadsheet cells so formula-like input is stored as text, not executed.
10. Return understandable and accessible validation, processing, and network-failure feedback. Preserve entered values after failure wherever practical.

### Visitor-facing confirmation semantics

For a Sheet-backed implementation, success may be displayed only after the server confirms that the submission has been written to the approved intake queue. The confirmation must say that the submission was **received/recorded for review**, not that an email was delivered or that a person has read it.

If queue storage succeeds but a notification fails, keep the recorded submission and do not tell the visitor it was lost. If the storage result is failed or ambiguous, do not show success. A retry must reuse the submission ID so a previously committed record is not duplicated.

## 4. Required decision and test gates

Do not replace either live Formspree action until all applicable gates below have evidence.

- [ ] The organization identifies the Google account that will own and administer the script and Sheet. It is an organization-controlled account, not a developer's personal account.
- [ ] The account owner confirms that anonymous public deployment with execution as the deploying organizational account is available and permitted by Workspace/admin policy.
- [ ] The organization approves the Sheet as the authoritative intake destination, identifies who can access it, and confirms retention, deletion, and access-review procedures.
- [ ] The account owner confirms the account type and available Apps Script/Sheets/email quotas. Expected submission volume fits with a sensible operating margin.
- [ ] A synthetic-data proof of concept submits from a logged-out/anonymous browser to the deployed endpoint. It verifies the real browser response and redirect behavior on supported desktop and mobile browsers.
- [ ] The proof of concept demonstrates that repeated interests arrive intact as an array, that invalid and oversized data is rejected server-side, and that form type cannot be spoofed into another schema.
- [ ] Duplicate and concurrent synthetic submissions demonstrate idempotent behavior.
- [ ] A synthetic record is actually visible in the approved restricted Sheet to an authorized organizational account and is not visible to an unauthorized account. No real applicant data is used for this test.
- [ ] A deliberately failed/ambiguous submission and a notification failure both produce the correct visitor message. No unverified inbox-delivery claim is shown.
- [ ] Keyboard, labels, focus, validation, status announcements, screen-reader behavior, and responsive reflow are retested for both forms. Coordinate the form-specific work with [#32](https://github.com/Lk-ux/vasudhaiva-kulam-website) and [#58](https://github.com/Lk-ux/vasudhaiva-kulam-website).
- [ ] The organization confirms that the selected account, storage, and processing introduce no additional ongoing cost, paid plan/add-on, payment card requirement, trial, per-submission charge, or chargeable overage. For any platform with paid usage, verify a hard stop/spending control rather than relying on an estimate.
- [ ] The final Privacy Policy wording is approved against the actual provider, recipients, data categories, purposes, access, storage, retention, and deletion process.

## 5. Migration sequence after the gates pass

1. Version the selected processor source and deployment/configuration instructions in the repository. Keep identifiers and credentials out of source control; use deployment properties for sensitive values.
2. Deploy a staging/test endpoint owned by the organization and run the synthetic-data proof of concept above.
3. Complete the full field-mapping review against the merged `/join/` schema from #61 and the current partnership form. Confirm that `Reason to join`, `Skills and Experience`, and every selected interest remain distinct.
4. Migrate both forms together to the same approved processing contract, retaining their existing field purposes and routes.
5. Implement and manually verify accessible success, validation, server-processing, and network-failure states. Verify that failed attempts retain the form values where practical.
6. Update the Privacy Policy and operational documentation only after the actual processor and data practices are confirmed. Coordinate the privacy work with #22 and architecture documentation with #33.
7. Verify actual receipt of synthetic submissions in the approved organizational destination for both forms. An HTTP 2xx response or provider queue acknowledgement alone is insufficient.
8. Search the complete repository and active deployment configuration again. Remove all Formspree endpoints, runtime references, packages, scripts, and active configuration. Historical mentions may remain only when explicitly labelled as historical.
9. Record keyboard, screen-reader, and responsive findings and coordinate any remaining accessibility work with #32 and #58.

## 6. Current decision

**No provider is approved for production yet.** Apps Script + a restricted organization-owned Sheet is the preferred proof-of-concept candidate, but anonymous deployment, organizational ownership, data-governance approval, browser response behavior, and the zero-additional-cost requirement remain unverified.

Until those checks pass, keep the existing live submission paths intact. The next action is organizational/account-level verification and a synthetic-data proof of concept—not a production form cutover.

## 7. Official reference material checked on 2026-12-09

- [Google Apps Script Web Apps](https://developers.google.com/apps-script/guides/web) — POST handling, deployment access/execution identity, and request parameter behavior.
- [Google Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) — account-dependent email quotas, execution limit, and quota-change caveat.
- [Google Apps Script Content Service](https://developers.google.com/apps-script/guides/content) — response content is served through a different URL for security reasons.
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby) — included Hobby resources and non-commercial-use restriction.
- [Vercel Terms of Service](https://vercel.com/legal/terms) — Hobby plan use is limited to personal or non-commercial use.
- [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/) — Free/paid limits and spending-limit behavior.
- [Cloudflare D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) — current Free allowances and paid row/storage rates.
- [Astro Vercel adapter](https://docs.astro.build/en/guides/integrations-guide/vercel/) — capabilities required if the Vercel Functions fallback is selected.
