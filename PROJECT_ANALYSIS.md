# MS Dance Factory — Project Analysis Report

**Review date:** 26 October 2026  
**Scope:** Architecture, routes, forms, server integrations, accessibility, SEO, performance, dependencies, tooling, and documentation.  
**Changes made:** This report only; no application fixes or dependency upgrades.

## Implementation update — 26 October 2026

The findings below describe the original audit baseline. Implementation has now started:

- Added type-check/test/format-check scripts, Vitest, a GitHub Actions quality workflow,
	editor tasks, and standard formatter configuration. Node 24 is the documented target;
	local verification still used Node 25.8.2, so Node 24 CI remains to be verified.
- Fixed the confirmed RSS capture and root error-component typing errors. Type checking passes.
- Extracted shared form schemas: acknowledgement is mandatory and minors require guardian
	contact. Casting remains closed and is rejected in the server handler before email sending.
- Added visible contact labels, autocomplete, telephone semantics, and matching input limits.
- Kept the RSS timeout active through body reading and guaranteed timer cleanup.
- Applied compatible advisory fixes and explicitly migrated Zod to version 4 with schema tests.
	The latest local dependency audit reports zero vulnerabilities.
- Fifty schema/admissions/RSS tests passed, and the production build passed with dependency
	module-directive warnings. A direct-handler closed-casting regression test was added afterward.
- Quality gates are not yet fully green: lint reports trailing blank lines in the footer and
	actions modules, plus six existing Fast Refresh warnings. Formatting also flags the route
	documentation table. Repeated editor whitespace corrections did not persist; no checks were disabled.

Still pending: distributed rate limits/idempotency, Vercel runtime verification, approved
business information, privacy-provider alignment, shared RSS cache/nonblocking loading,
asset optimization, request-scoped error handling, and browser/accessibility verification.

The site should not yet be considered production-hardened. No real email was sent.

## 1. Executive assessment

The project is a coherent, relatively small marketing website built with React 19, TanStack Start/Router, Nitro, Vite, and Tailwind CSS 4. Its current architecture is appropriate for server rendering, informational pages, and email-based enquiries. It does not need a wholesale framework rewrite, a database, or an e-commerce backend merely to support its current showcase functionality.

There are, however, meaningful inconsistencies and release-readiness gaps:

- Public business details and promotional claims differ between visible content, structured data, and machine-readable content.
- Form validation is present, but privacy acknowledgement and conditional guardian details are not enforced by the server schemas.
- Honeypots and CSRF protection do not provide sufficient protection against automated email abuse by themselves.
- Images offer a substantial optimization opportunity, including a globally displayed 1.63 MiB background logo.
- Production bundling succeeds, but a TypeScript check returned a failure status. A successful bundle must not be treated as a successful type check.
- Four high-severity dependency findings were reported by the installed dependency audit.
- Tests, CI checks, and deployment instructions are missing from the reviewed repository.

**Overall verdict:** A sound foundation, but resolve the high-priority items below before treating the site as production-hardened. No confirmed critical exploit was established by this review.

## 2. Method and validation limits

The review inspected application source, shared data, UI infrastructure, configuration, public metadata, documentation, and installed dependency metadata. Build and diagnostic commands were attempted without installing packages or applying fixes.

| Check                | Observed result                          | Interpretation                                                                                  |
| -------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Production build     | Exit code 0                              | Bundling succeeded. Complete warnings were not captured.                                        |
| TypeScript, no emit  | Exit code 1 in one validation run        | Failed. Complete compiler output was unavailable; an exact diagnostic count cannot be asserted. |
| ESLint               | Output missing/truncated                 | Not verified; do not interpret missing output as a pass.                                        |
| npm dependency audit | Exit code 1; four high-severity findings | Remediation and a fresh audit are needed.                                                       |
| Editor diagnostics   | No errors reported                       | This does not supersede the failed command-line type check.                                     |
| Lockfile             | Present and tracked                      | Dependency resolution is reproducible when using `npm ci`.                                      |

No live email was sent, no credentials were inspected for validity, and no deployed site, browser network trace, Lighthouse score, or real-device accessibility test was available. Privacy observations are implementation/policy alignment findings, not a legal compliance certification. Asset sizes below are source-file sizes, not measured page-transfer totals.

## 3. Architecture and existing strengths

### Structure

- File-based routes cover the homepage, academy, about/staff, privacy, and merchandise showcase.
- The root route owns the shared header, footer, background decoration, metadata, and notifications.
- School schedules, disciplines, and staff are shared through [src/components/dance/data.ts](src/components/dance/data.ts).
- Contact and audition requests use server functions and Resend in [src/lib/actions.ts](src/lib/actions.ts).
- The about route obtains YouTube RSS data through a server function and supplies it to a presentational component.

### Good decisions worth preserving

- Server-side Zod validation and sensible maximum lengths exist for the main form data.
- Email HTML interpolations are escaped, and messages have both text and HTML alternatives.
- Email uses `replyTo` rather than spoofing the visitor as the sender.
- CSRF middleware is explicitly restored in [src/start.ts](src/start.ts), including a comment explaining why.
- YouTube failures degrade to a local fallback list rather than leaving an empty section.
- Strict TypeScript mode and several additional strictness flags are enabled.
- Fonts are self-hosted; many images are lazy-loaded and have dimensions or aspect-ratio containers.
- Route metadata, canonical links, robots directives, and a sitemap already exist.
- The mobile menu uses a Radix-based sheet rather than implementing focus trapping from scratch.

## 4. Prioritized findings

Priority definitions: **P1** = address before production hardening; **P2** = next improvement cycle; **P3** = maintenance/polish. “Confirmed” means source or command evidence exists, not that every possible runtime consequence was reproduced.

### F01 — P1 — Business information and promotional content disagree

**Status:** Confirmed inconsistencies; the correct business values need owner confirmation.

**Evidence:**

- [src/routes/__root.tsx](src/routes/__root.tsx#L94) publishes `+39 347 000 0000` in JSON-LD, while [src/routes/index.tsx](src/routes/index.tsx#L390-L393) displays and links `+39 380 867 6338`.
- Root structured data and [public/llms.txt](public/llms.txt) use an Instagram handle with a trailing underscore; the homepage contact link uses a handle without it.
- The homepage restricts free lessons to the first week of the academic year. The root FAQ structured data and machine-readable summary describe a free trial week for new students without that limitation.
- The academy page explicitly says applications are work in progress, while the machine-readable summary says online applications are possible.
- The root emits `FAQPage` markup globally, but no corresponding visible FAQ section was identified. School opening hours in that markup should also be checked against school, office, and academy schedules rather than assuming these represent the same hours.

**Impact:** Visitors, search engines, social platforms, and AI summaries can receive different answers about the same business.

**Recommendation:** Establish a typed business configuration for phone, email, address, social URLs, trial conditions, and admissions status. Reuse it in rendered content and SEO generation. Keep page-specific FAQ markup only where the same questions and answers are visible. Have the owner verify substantive claims such as recognition of the academy diploma before publication.

### F02 — P1 — Form acknowledgement and minor-specific rules are client-only

**Status:** Confirmed schema gap.

**Evidence:** In [src/lib/actions.ts](src/lib/actions.ts), both schemas accept `privacy` as an optional boolean. The audition schema also accepts `isMinor: true` without a non-empty `genitoreContatto`. The contact UI requires its privacy checkbox, and the commented audition UI conditionally requires guardian information.

**Impact:** A request sent directly to the server function can bypass the rules represented by the interface.

**Recommendation:** Decide whether the checkbox represents acknowledgement or consent. The privacy policy currently identifies the enquiry's legal basis as precontractual measures and says separate consent is not necessary, whereas the form asks for consent. Align that wording with qualified privacy advice. If acknowledgement is mandatory, enforce it with `z.literal(true)` or equivalent. Add conditional guardian validation with a refinement or discriminated union. Test both direct requests and browser submissions.

The audition interface is currently disabled; treat its missing labels and conditional client rules as work required before reactivation, not as active-page accessibility failures.

### F03 — P1 — Email endpoints need abuse controls and safe error responses

**Status:** Confirmed absence of application-level throttling in the reviewed handlers; edge/hosting protections were not verified.

**Evidence:** [src/lib/actions.ts](src/lib/actions.ts) sends mail after schema and honeypot checks. No rate limiter, challenge verification, or deduplication is implemented there. Provider error messages and caught exception messages are returned to clients. Missing configuration produces an operational setup message intended for developers.

**Impact:** Automated requests can consume email quota, flood the inbox, and expose unnecessary implementation details. CSRF addresses cross-site requests, not a bot directly calling the endpoint.

**Recommendation:** Add shared-store or edge rate limits, reasonable request-body limits, and generic public errors with internal correlation IDs. Consider a challenge only if measured abuse warrants it. Add an idempotency strategy for ambiguous retries. Validate sender configuration during deployment and use a verified sending domain; the fallback `onboarding@resend.dev` is a testing convenience, not a production guarantee.

Avoid introducing automatic email-send retries without deduplication: a timeout does not prove that the first send failed.

### F04 — P1 — Dependency security findings require controlled remediation

**Status:** Audit reported four high-severity vulnerable packages: `brace-expansion`, `source-map-js`, `vite`, and `zod`; no critical findings were reported.

The advisory summary included denial-of-service issues in parsing/validation dependencies and development-server/editor/filesystem issues associated with Vite. Exposure differs by execution path: a development-server advisory is not automatically a production-site exploit.

**Recommendation:** Review exact affected versions and dependency paths in a fresh audit, upgrade compatible patches/minors first, and separately plan breaking migrations. The audit proposed a major Zod upgrade, which requires checking schemas and integration types. Do not blindly apply a force upgrade. Re-run build, type checking, lint, and form tests afterward. Keep the development server private.

The exact pinned Nitro beta in [package.json](package.json) also warrants an explicit compatibility and deployment test policy. A beta version alone is not proof of a bug, and replacing it with another major version without checking TanStack Start compatibility is not recommended.

### F05 — P1 — Type checking is not a release gate

**Status:** Confirmed missing script/gate; one compiler run returned exit code 1.

**Evidence:** [package.json](package.json) builds through Vite but has no dedicated type-check or test script. A concrete source concern exists in [src/lib/youtube.ts](src/lib/youtube.ts#L76-L80): `match[1]` is used as a definite string despite `noUncheckedIndexedAccess`. Guard the capture before calling `block.match(...)`.

**Recommendation:** Add a dedicated `typecheck` script and CI gates for `npm ci`, type checking, lint, tests, and production build. Recover the full compiler diagnostics before claiming all errors are fixed. Vite's transpilation/build success does not establish TypeScript correctness.

### F06 — P1 — Privacy claims need to account for third-party requests

**Status:** Confirmed third-party resources; actual cookies and transfers require browser verification.

**Evidence:** [src/routes/index.tsx](src/routes/index.tsx) includes a Google Maps iframe. [src/components/dance/YouTubeSection.tsx](src/components/dance/YouTubeSection.tsx) loads thumbnails from YouTube image hosts before the visitor follows an external link. [src/routes/privacy.tsx](src/routes/privacy.tsx) describes a technical-cookie-only model but does not explain Maps behavior or Resend's role in email processing.

**Impact:** Third parties can receive a visitor's IP address and request metadata before a deliberate navigation. Lazy loading defers a request; it is not consent management. This does not, by itself, prove that a tracking cookie is set.

**Recommendation:** Inspect actual network/cookie behavior in a clean browser session. Document hosting, email processing, Maps, thumbnails, retention, and applicable transfers accurately. Where necessary, replace embeds with a click-to-load placeholder and provide an ordinary directions link. Define operational deletion procedures for the policy's stated 12-month retention period, including mailboxes and provider storage.

### F07 — P2 — Accessible form names, selected states, and navigation can improve

**Status:** Confirmed source-level usability/accessibility gaps; full WCAG conformance was not tested.

**Evidence:**

- Contact text fields use placeholders without persistent associated labels; the course selector also lacks an explicit label in [src/routes/index.tsx](src/routes/index.tsx).
- Selected schedule days, staff filters, and shop categories are indicated visually without a programmatic selected/pressed state.
- The mobile sheet in [src/components/Header.tsx](src/components/Header.tsx) omits direct links to courses, schedule, and staff. Below the desktop breakpoint those shortcuts disappear.
- There is no skip-to-main-content link in the reviewed root layout.
- [src/styles.css](src/styles.css) runs a perpetual logo animation without a reduced-motion alternative, and navigation calls explicitly request smooth scrolling.

**Recommendation:** Add visible labels, stable IDs, appropriate autocomplete values, `type="tel"`, input limits matching the schema, and inline errors connected through `aria-describedby`. Mark filter state with `aria-pressed`, or implement a complete tabs pattern where appropriate. Add missing mobile shortcuts, a skip link, and reduced-motion handling in CSS and JavaScript. Test keyboard navigation, focus visibility, zoom, and screen-reader output.

The schedule is currently a set of lesson cards, so replacing it with a table is optional, not an automatic compliance requirement. Use a semantic list for cards; use a table only if a genuine row/column comparison layout is introduced.

### F08 — P2 — Image payload is a higher-value target than React micro-optimization

**Status:** Source sizes verified; runtime transfer savings need measurement.

| Source asset                                             |      Bytes | Approximate size |
| -------------------------------------------------------- | ---------: | ---------------: |
| [src/assets/logo-full.png](src/assets/logo-full.png)     | 22,451,774 |        21.41 MiB |
| [src/assets/logo.png](src/assets/logo.png)               |  1,713,647 |         1.63 MiB |
| [src/assets/country.jpg](src/assets/country.jpg)         |  1,088,417 |         1.04 MiB |
| [src/assets/latinbaby.jpg](src/assets/latinbaby.jpg)     |    878,733 |         0.84 MiB |
| [src/assets/shop-tshirt.jpg](src/assets/shop-tshirt.jpg) |    861,745 |         0.82 MiB |

The background component imports the 1.63 MiB logo and renders it across routes. The 21.41 MiB full logo was not found imported by the application; its repository size must not be misreported as a mandatory page download. Likewise, a large unused product image is a repository cleanup issue rather than necessarily a current network cost.

**Recommendation:** Produce appropriately sized AVIF/WebP variants, retain transparency where needed, and consider an optimized SVG for logos if a suitable vector source exists. Add responsive `srcSet`/`sizes` for photographic content and lazy-load below-the-fold product cards. Measure the hero's LCP before selectively applying `fetchPriority="high"` or preloading. Keep explicit dimensions/aspect ratios already present.

A fixed, in-viewport logo will not meaningfully benefit from lazy loading merely because it is decorative. Optimize or remove its payload first. Profile the animated opacity, large drop shadow, and layer memory rather than assuming they repaint on every frame or blindly adding more `will-change` hints.

### F09 — P2 — YouTube loading blocks a whole route and has no shared cache

**Status:** Confirmed request-path design.

**Evidence:** [src/routes/about.tsx](src/routes/about.tsx#L20-L24) awaits the RSS function before returning loader data. [src/lib/youtube.ts](src/lib/youtube.ts) fetches upstream each time its handler executes and uses a four-second abort timer. The timer is cleared after fetch headers arrive, before `res.text()` and parsing, and is not cleared in the failure path.

**Impact:** A nonessential video section can delay staff/about content. Under load, repeated origin requests increase upstream traffic. The current timeout does not bound the full body-read operation.

**Recommendation:** Cache the last successful feed for a bounded interval, such as 10–30 minutes, and serve stale data while refreshing where supported. Deduplicate concurrent refreshes. Make videos non-blocking through a supported deferred-loading pattern or a separately loaded section. Keep abort coverage through body reading and clean the timer in `finally`, or use a supported timeout signal. Prefer caching over adding several blocking retries.

The small regex parser is workable for a tightly controlled feed but fragile around XML variations and entity encoding. Add fixtures for CDATA, escaped titles, empty feeds, malformed dates, and missing fields; adopt a maintained XML parser if broader feed support is required.

### F10 — P2 — Error capture is process-global rather than request-scoped

**Status:** Confirmed design limitation; no concurrent failure was reproduced.

**Evidence:** [src/lib/error-capture.ts](src/lib/error-capture.ts) patches `console.error` and stores a single `lastCapturedError`. [src/server.ts](src/server.ts) consumes that slot when normalizing certain JSON 500 responses. Concurrent requests can overwrite or consume one another's diagnostic context. Increasing the five-second TTL would not solve isolation.

The server normalizer also does not distinguish HTML document requests from server-function/API responses before replacing a matching JSON failure with HTML.

**Recommendation:** Prefer framework error hooks and structured, request-correlated logs. If supported by the deployment runtime, use request-scoped context rather than a single global slot. Preserve protocol-appropriate API errors and relevant response headers; return the branded HTML page only for document requests. Test concurrent failures and server-function failures. The existing guard around `globalThis.addEventListener` is correct and is not an unguarded Node runtime error.

### F11 — P2 — Missing favicon and incomplete social presentation

**Status:** Missing public asset confirmed; deployed response behavior not checked.

**Evidence:** [src/routes/__root.tsx](src/routes/__root.tsx) references `/favicon.ico` both as a page icon and organization logo, but [public/robots.txt](public/robots.txt), [public/sitemap.xml](public/sitemap.xml), and [public/llms.txt](public/llms.txt) are the only files in the public directory. Inspected route metadata declares large-image social cards without a corresponding social image.

**Recommendation:** Add real icons and a publicly reachable organization logo, plus an optimized absolute `og:image` and social-card alternative text. Validate rendered metadata and canonical deduplication rather than assuming that root and route declarations merge incorrectly. Keep sitemap URLs and modification dates tied to actual published content.

### F12 — P2 — Documentation and developer-tool configuration have drifted

**Status:** Confirmed.

- [README.md](README.md) says Node 18+, but installed Vite 8.2.1 requires Node `^20.19.0 || >=22.12.0`. The validation runtime was Node 25.8.2, which satisfies that requirement but is not a substitute for a documented supported LTS baseline.
- [CONTACT_FORM_INTEGRATION.md](CONTACT_FORM_INTEGRATION.md) describes creating functionality that already exists, uses a different destination email, includes an old local-machine link, and demonstrates identity validation and unescaped HTML rather than the current safer implementation.
- [prettierrc](prettierrc) and [prettierignore](prettierignore) lack the conventional leading dot. They are not the usual auto-discovery filenames, and the format script does not explicitly reference them. The intended formatting/ignore rules may therefore not be used.
- No repository CI workflow, test suite, or production deployment/runbook was found.

**Recommendation:** Document an active Node LTS release satisfying all installed engines, declare it through `engines` and a version-manager configuration, use the committed npm lockfile with `npm ci`, and clarify whether Bun is a supported alternative. Rename or explicitly configure Prettier files and verify discovery. Replace the implementation tutorial with an operations guide covering environment names, verified sender setup, deployment target, production entry point, rollback, and safe email testing. Never copy the stale email example over the current implementation.

### F13 — P3 — Dead scaffolding and duplicated structure increase maintenance cost

**Status:** Confirmed examples; exact unused-dependency inventory not established.

**Evidence:**

- [src/routes/accademia.tsx](src/routes/accademia.tsx) retains a large commented-out form and related state/import scaffolding while displaying a work-in-progress panel.
- [src/routes/shop.tsx](src/routes/shop.tsx) creates `selectedColor` state but renders no color selection UI; some imports support only commented content.
- Desktop navigation is duplicated for homepage/non-homepage branches in [src/components/Header.tsx](src/components/Header.tsx).
- Many generic UI primitives and their packages are available, although the site primarily uses custom marketing components.
- React Query is instantiated and provided, but no active `useQuery` usage was found in the reviewed source.
- Unused-variable checks are disabled in both ESLint and TypeScript.

**Recommendation:** Use a shared navigation model; split large pages into section components only where it improves ownership or testing. Remove dead color state and obsolete comments, or explicitly track intentionally deferred features. Use a feature flag if the audition workflow is meant to remain deployable but closed. Gradually enable unused-code checks, and remove unused dependency families after tracing imports and rebuilding.

Unused source files do **not** automatically add their entire contents to production JavaScript: tree shaking and route splitting matter. Dependency cleanup still reduces installation size, advisory noise, and maintenance work. Conversely, Tailwind scans [src/styles.css](src/styles.css)'s configured source tree, so unused component class names are worth checking in the generated CSS. Do not claim a specific bundle saving without a bundle report.

If React Query has no intended near-term use, remove its unused provider/context rather than maintaining two data-loading systems. If it is retained for future server data, adopt the framework-supported SSR integration when needed; the present code does not establish a cache leak merely because it creates one client per router.

## 5. Content requiring owner verification

- Confirm the correct phone number, Instagram account, trial terms, opening hours, and admissions availability.
- Verify that the second-year ballet teacher label `Cry` is an intentional public nickname rather than an inconsistent reference to Cristina: compare [src/components/dance/data.ts](src/components/dance/data.ts#L368) and [src/components/dance/data.ts](src/components/dance/data.ts#L399). It is not appropriate to call this a confirmed typo without business confirmation.
- Confirm academy recognition/accreditation claims, transport descriptions, dates, and annual schedules against current official information.
- The merchandise route explicitly describes an in-person showcase. Missing cart, checkout, or payment processing is therefore not a defect in its current scope.
- The academy page already provides an email alternative during its work-in-progress phase. Its disabled form is a product-status decision, not automatically a broken runtime form.
- Localize root 404/error UI into Italian to match the document language and primary audience.

## 6. Recommended implementation sequence

### Phase 1 — Release safety

1. Recover complete compiler/lint output; fix failures and make both mandatory release checks.
2. Resolve the four dependency advisories through reviewed upgrades.
3. Align schema, form wording, policy, minor rules, and privacy acknowledgement.
4. Add rate limiting, safe public errors, and verified email sender configuration.
5. Correct business data and remove unsupported/stale SEO claims.

### Phase 2 — User-visible quality

1. Optimize the global logo and actual in-use photographs; measure page-level impact.
2. Make Maps/privacy behavior intentional and documented.
3. Add labels, filter state, reduced-motion support, and complete mobile shortcuts.
4. Cache and decouple video loading from core about/staff rendering.
5. Add missing icon/social assets and verify generated head output.

### Phase 3 — Maintainability

1. Add CI and a deployment/runbook for the chosen Nitro target.
2. Add focused unit/integration tests, then a small browser smoke suite.
3. Replace stale integration documentation, fix formatter discovery, and declare the Node baseline.
4. Remove dead scaffolding/dependencies and simplify duplicated navigation/error handling.

## 7. Suggested verification criteria

- CI reproducibly passes install, type checking, lint, tests, and production build on the documented Node version.
- Schema tests cover missing acknowledgement, overlong fields, empty/invalid email, bot fields, and minor applications without guardian information.
- Mocked email tests cover success, provider rejection, missing configuration, HTML escaping, and generic client errors; tests do not send real email.
- RSS tests cover malformed/empty feeds, timeout during body reading, fallback behavior, and cache expiry/concurrent refreshes.
- Browser tests cover all routes, deep-linked sections, mobile navigation, keyboard forms, validation feedback, and page errors.
- An accessibility check combines automated scanning with keyboard and screen-reader spot checks.
- A clean-session network inspection verifies when Maps and thumbnail requests occur and whether cookies/storage match the policy.
- Measure representative mobile pages before/after optimization. Aim for LCP at or below 2.5 seconds, CLS at or below 0.1, and INP at or below 200 ms at the 75th percentile when enough field data exists. These are targets, not measured results from this review.
- SEO validation confirms working icons/social assets, consistent business details, page-appropriate structured data, and correct canonical URLs.

## 8. Final recommendation

Keep the existing stack and focus on trustworthy content, dependable form handling, smaller assets, and enforceable quality gates. These changes have greater likely value than adding more abstraction, aggressive memoization, a CMS, or new infrastructure without a concrete requirement.
