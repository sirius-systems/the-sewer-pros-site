# The Sewer Pros — Decisions & Change Log

**Document:** `22-decisions-change-log.md`  
**Project:** The Sewer Pros Website Rebuild  
**Repository:** `the-sewer-pros-site`  
**Status:** Active Strategic Decision Record  
**Last Updated:** September 22, 2026

---

# 1. Purpose

This document records **material strategic decisions** that affect The Sewer Pros website, business representation, technical architecture, market strategy, service strategy, or other high-impact project foundations.

It exists to answer:

- What major decisions have been made?
- When were they made?
- Why were they made?
- What previous direction did they replace?
- Which project documents or systems are affected?
- Which decisions remain unresolved?

This document is **not intended to track normal implementation activity**.

Routine website development belongs in:

- Git history
- pull requests
- issue tracking where used
- page inventory/status data
- normal repository changes

The decision log should remain concise enough that it is useful.

---

# 2. Core Operating Principle

Use the decision log for:

> **Material changes to business truth, strategic direction, major architecture, or irreversible production behavior.**

Do not use it for:

> **Every page, component, copy change, internal link, metadata update, design refinement, or routine SEO improvement.**

The desired model is:

```text
Routine Implementation
→ Git History / Page Registry

Material Strategic Decision
→ Decision Log
```

---

# 3. What Requires a Decision Entry

A decision should generally be logged when it materially changes one or more of the following.

## Business Capabilities

Examples:

* The Sewer Pros begins offering sewer repair.
* Sewer replacement becomes an approved service.
* A major service is permanently removed.
* A significant new service line is introduced.

## Primary Markets

Examples:

* adding Phoenix as a new primary market
* leaving the San Diego market
* materially changing service territory

## Physical Business Presence

Examples:

* opening a Las Vegas branch
* establishing a San Diego office
* approving a new public business address
* creating a new market-level Google Business Profile

## Core Positioning

Examples:

* changing from independent diagnostics to repair contracting
* materially changing the primary target audience
* repositioning the company around a different service category

## Production Domain

Examples:

* changing the canonical domain
* changing from apex to `www` after launch
* domain migration

## Major Technical Architecture

Examples:

* replacing Next.js
* replacing Cloudflare Pages
* changing the fundamental rendering/deployment model
* major CMS/platform adoption that affects site architecture

## Major URL Architecture

Examples:

* restructuring a large portion of production routes
* changing market URL hierarchy after indexing
* major post-launch taxonomy migration

## Major Indexation Strategy

Examples:

* intentionally releasing thousands of programmatically generated pages into the index
* materially changing the controlled-indexation model of the project

## Material Compliance or Legal Representation

Examples:

* new licensing representation
* regulatory positioning that affects public claims
* substantial policy/compliance architecture changes

---

# 4. What Does Not Normally Require a Decision Entry

The following are generally routine implementation changes and do **not** require an entry here.

Examples include:

* creating a new page
* adding a candidate page
* adding a supported location page
* drafting service + location content
* changing page layout
* adding an FAQ
* adding internal links
* adjusting navigation labels
* changing CTA placement
* refining CTA wording
* adding metadata
* updating title tags
* revising meta descriptions
* improving schema implementation
* adding structured data
* changing responsive behavior
* accessibility fixes
* performance improvements
* refactoring components
* adding reusable components
* adding verified geographic data
* adding a content resource
* creating a comparison page
* adding a new content cluster
* revising content for quality
* SEO optimization
* changing card counts
* swapping imagery
* adapting reference templates
* adding analytics event context
* minor form-field changes
* correcting technical errors
* updating sitemap logic
* routine redirect additions
* routine service/location matrix refinements

These changes should normally be documented by the codebase, project data, page registry, and Git history.

---

# 5. Decision vs. Recommendation

A recommendation is not automatically a project decision.

Claude, Claude Code, strategists, or researchers may recommend:

* a new page family
* a new location
* a new content cluster
* a different CTA
* a technical improvement
* a new commercial segment
* a new SEO opportunity

without creating a decision record.

Use:

```text
Recommendation
→ Evaluate
→ Implement if routine
```

For material strategic changes:

```text
Recommendation
→ Business / Project Approval
→ Decision Entry
→ Implementation
```

---

# 6. Decision Statuses

Use the following statuses.

## `APPROVED`

The decision is active and should guide the project.

## `SUPERSEDED`

A newer approved decision has replaced this decision.

The original record should remain for historical context.

## `REVERSED`

The project intentionally returned away from a previous direction.

## `DEFERRED`

The decision is intentionally unresolved or postponed.

## `PROPOSED`

A material change is under consideration but has not been approved.

Proposed decisions must not be treated as business truth.

## `REJECTED`

The proposed change was reviewed and intentionally declined.

---

# 7. Impact Levels

Use impact only when useful.

## `Critical`

Affects fundamental business or production architecture.

Examples:

* canonical domain
* primary service positioning
* major market strategy
* hosting architecture

## `High`

Affects major search, conversion, local entity, or page architecture.

## `Medium`

Meaningful strategic change with limited system-wide impact.

## `Low`

Use sparingly.

If a change is truly low impact, it may not need to be in this document.

---

# 8. Decision Record Format

Use the following structure for new material decisions.

```markdown
## DEC-### — Decision Name

**Date:** YYYY-MM-DD  
**Status:** APPROVED  
**Impact:** High  
**Owner:** Project / Business  
**Affected Documents:** List relevant docs

### Decision

State the approved decision clearly.

### Reason

Explain why the decision was made.

### Previous State

Describe the previous strategic state when relevant.

### New State

Describe the new approved state.

### Implementation Impact

Identify major implementation consequences.

### Follow-Up

List only material unresolved follow-up actions.
```

Do not create lengthy records for simple implementation choices.

---

# 9. Historical Integrity

This document should remain append-only for material decisions.

Do not rewrite historical decisions to make them appear as though the current strategy always existed.

When a decision changes:

```text
Existing Decision
→ Mark SUPERSEDED or REVERSED
→ Create New Decision
```

This preserves useful project history.

---

# 10. Current Strategic Decision Register

The following decisions form the current strategic foundation.

---

## DEC-001 — Repository Name

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

The project repository is:

`the-sewer-pros-site`

---

## DEC-002 — Claude Project

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Claude Project is used as a research, strategy, content, planning, and project-intelligence environment.

---

## DEC-003 — Site OS Master Relationship

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Site OS Master remains the reusable methodology layer.

The Sewer Pros repository contains project-specific business truth, architecture, content, data, and implementation.

Site OS should enable the project rather than operate as an unnecessary approval system.

---

## DEC-004 — Next.js App Router

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The site uses Next.js App Router.

---

## DEC-005 — TypeScript

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

The project uses TypeScript.

---

## DEC-006 — Tailwind CSS

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Tailwind CSS is used for the primary styling system.

---

## DEC-007 — VS Code

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Low

### Decision

VS Code is the primary local development environment.

---

## DEC-008 — GitHub

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

GitHub is the project source-control repository.

Normal implementation history should be tracked through Git rather than duplicated in this decision log.

---

## DEC-009 — Cloudflare Pages

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Cloudflare Pages is the approved hosting/deployment target.

---

## DEC-010 — Single-Domain Multi-Market Architecture

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Critical

### Decision

The Sewer Pros uses one primary website/domain to support multiple markets.

Separate city microsites are not the default architecture.

---

## DEC-011 — Initial Primary Markets

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Critical

### Decision

The initial primary markets are:

* St. Louis, Missouri
* San Diego, California
* Las Vegas, Nevada

---

## DEC-012 — Core Business Positioning

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Critical

### Decision

The Sewer Pros is positioned primarily around:

* sewer inspection
* sewer camera inspection
* sewer diagnostics
* sewer cleaning
* hydro jetting
* sewer line locating
* drain cleaning
* pre-purchase sewer inspections
* commercial sewer/drain services

The primary strategic differentiation is independent inspection and cleaning without repair-driven upselling.

---

## DEC-013 — Sewer Repair and Replacement Not Approved Services

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Critical

### Decision

The Sewer Pros should not be publicly represented as providing sewer repair or replacement unless a later approved business decision changes this.

Educational content may discuss repair/replacement without presenting those capabilities as offered services.

---

## DEC-014 — Scalable Page Architecture

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The website architecture should support scalable:

* service pages
* location pages
* service + location pages
* audience pages
* audience + service pages
* commercial pages
* comparison pages
* alternatives
* resources

Scalability should be achieved through reusable structured architecture.

---

## DEC-015 — Page Registry Is Not a Pre-Build Permission Gate

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** Critical
**Supersedes:** Previous interpretation of the Master Page Build List as strict pre-build authorization

### Decision

`04-master-page-build-list.md` functions as the evolving page inventory, lifecycle, and indexation registry.

Claude and Claude Code may research, draft, generate, prototype, and build logical pages without prior manual registration.

### Reason

The previous permission-gate model created unnecessary friction and prevented normal implementation work.

### New State

The primary SEO gate is **intentional indexation**, not page creation.

---

## DEC-016 — Geographic Dataset Is an Active Build Asset

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** High

### Decision

The approximately 579 normalized geographic records may be actively used for:

* research
* candidate generation
* routing
* page generation
* internal relationships
* expansion planning

Their existence does not automatically imply physical business presence.

---

## DEC-017 — Canonical Service Dataset

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The project currently uses approximately 18 canonical service records as the core service taxonomy.

---

## DEC-018 — Service × Location Matrix Can Drive Generation

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** Critical
**Supersedes:** Previous restrictive interpretation of the 10,422 relationships

### Decision

The approximately 10,422 service × location relationships may be used for:

* research
* page generation
* route planning
* draft generation
* metadata generation
* content planning
* internal relationship modeling
* candidate inventory
* noindex production builds
* publishing cohorts

### Guardrail

Matrix existence does not automatically authorize mass indexation.

---

## DEC-019 — Geographic Expansion Can Proceed Through Working Data

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** High

### Decision

Verified geographic opportunities may be added to project working data without requiring a new strategic decision for each location.

Human approval is not required simply to add legitimate geographic records or page candidates.

---

## DEC-020 — St. Louis Existing GBP

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

St. Louis has an existing Google Business Profile and represents the strongest current local-entity market.

Exact profile details should remain based on verified business information.

---

## DEC-021 — San Diego Organic-First Local Strategy

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

San Diego is currently treated as a service market without a verified GBP.

Do not fabricate a San Diego office or local business entity.

---

## DEC-022 — Las Vegas Organic-First Local Strategy

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Las Vegas is currently treated as a service market without a verified GBP.

Do not fabricate a Las Vegas office or local business entity.

---

## DEC-023 — No Fake Local Presence

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Critical

### Decision

The site must not fabricate:

* offices
* branches
* physical addresses
* GBP entities
* local phone numbers
* maps implying offices

to manufacture local SEO signals.

---

## DEC-024 — One Primary Organization Entity

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Structured data should maintain one coherent primary The Sewer Pros organization entity.

---

## DEC-025 — LocalBusiness Requires Real Verified Presence

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

`LocalBusiness` should only represent a legitimate verified business location.

Market/service pages should not automatically become LocalBusiness entities.

---

## DEC-026 — Approved Services Use Service Entity Modeling

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Approved services may be represented using appropriate `Service` structured data and relationships to the primary organization.

---

## DEC-027 — FAQ Rich Results Are Not a Strategic Dependency

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

FAQ content should be created because it helps users, search understanding, AEO, and AI retrieval.

The project should not depend on FAQ rich-result visibility.

---

## DEC-028 — No Self-Serving Review-Star Strategy

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

The project should not depend on self-serving aggregate rating/review markup for organization/local business rich results.

---

## DEC-029 — Real Estate Is a Priority Audience Cluster

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Home buyers and real-estate-related sewer inspections are a major content and conversion opportunity.

---

## DEC-030 — Independent Second-Opinion Strategy

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The website may target sewer repair/replacement second-opinion intent through independent inspection and decision-support content without presenting repair as an offered service.

---

## DEC-031 — Dedicated Commercial Architecture

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Commercial sewer/drain services should have a meaningful dedicated site architecture.

Commercial content should not be treated as residential copy with commercial terminology added.

---

## DEC-032 — Commercial Conversion Path

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Commercial visitors may use a distinct conversion path appropriate to commercial inquiries.

---

## DEC-033 — Pre-Purchase Inspection Conversion Path

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Pre-purchase sewer inspection may use a dedicated customer journey and form/CTA experience.

---

## DEC-034 — Evidence-Led Conversion

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The website should convert through:

* expertise
* evidence
* transparency
* specialization
* low friction

rather than fear or repair pressure.

---

## DEC-035 — No Unsupported Emergency / 24-7 Claims

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Do not advertise:

* 24/7
* emergency
* same-day
* guaranteed response time

unless verified and approved.

---

## DEC-036 — No Unsupported Pricing or Free Offers

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Do not invent:

* prices
* free estimates
* free inspections
* discounts
* guarantees

---

## DEC-037 — Internal Linking Uses Real Useful Destinations

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** Medium

### Decision

Internal linking should use useful live destinations.

Structured relationship data may identify potential links, but every matrix relationship does not need to be publicly exposed.

This is a usability/quality rule rather than a page-generation restriction.

---

## DEC-038 — Hub-and-Spoke Information Architecture

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The site should use logical hub-and-spoke relationships among:

* services
* markets
* audiences
* commercial content
* resources

---

## DEC-039 — Canonical Service Pages Remain Primary General Service Authority

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Each major canonical service should generally have a strongest general-purpose service authority page.

Localized and audience variants should satisfy more specific intent.

---

## DEC-040 — Market Hubs Remain Primary Geographic Nodes

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

St. Louis, San Diego, and Las Vegas market hubs should act as primary geographic authority nodes.

---

## DEC-041 — Topic-Cluster Resource Strategy

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Resources should be organized into topic clusters supporting service, audience, commercial, problem, and market authority rather than functioning as a disconnected blog archive.

---

## DEC-042 — No Arbitrary Word Counts

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Pages should contain as much content as necessary to satisfy intent and quality.

There is no universal required word count.

---

## DEC-043 — No Arbitrary Blog Quota

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Content publishing should follow strategic opportunity and usefulness rather than an arbitrary number of posts per week/month.

---

## DEC-044 — Design Direction

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The visual identity should communicate technical sewer expertise, professional trust, and modern local-service quality.

---

## DEC-045 — Avoid Repair-Heavy Visual Positioning

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Primary visual identity should focus on:

* inspection
* camera diagnostics
* cleaning
* hydro jetting
* locating
* equipment
* evidence

rather than excavation/replacement contractor imagery.

---

## DEC-046 — Shared Multi-Market Design System

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

All markets use one shared brand and design system.

Markets may use local imagery and content but should not become independent branded microsites.

---

## DEC-047 — Business-Outcome Analytics

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Analytics should prioritize qualified search visibility and business opportunities rather than vanity metrics or page count.

---

## DEC-048 — Core Measurement Stack

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Core measurement may include:

* GA4
* Google Search Console
* Bing Webmaster Tools
* Cloudflare analytics
* approved call/conversion tracking

---

## DEC-049 — Market / Service Analytics Context

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Where practical, analytics should preserve structured context such as:

* service
* market
* location
* audience
* page family

---

## DEC-050 — No PII in Analytics

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Critical

### Decision

Do not send personally identifiable lead information to analytics platforms.

---

## DEC-051 — Preserve Migration Equity

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

The rebuild should preserve useful existing:

* search equity
* backlinks
* URLs
* GBP destinations
* content value

where practical.

---

## DEC-052 — No Mass Homepage Redirects

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Removed legacy URLs should not automatically redirect to the homepage.

Redirect to the closest relevant destination or use appropriate removal behavior.

---

## DEC-053 — Direct Permanent Redirects

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Permanent migrations should use direct redirects to final destinations and avoid unnecessary chains.

---

## DEC-054 — Internal Links Should Use Final Canonical Destinations

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

New internal links should point to canonical destinations rather than intentionally relying on redirects.

---

## DEC-055 — Controlled Post-Launch Expansion

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Post-launch SEO expansion should use performance, opportunity, and business value rather than automatically indexing the entire structured dataset.

---

## DEC-056 — Improve Existing Opportunities Alongside Expansion

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** Medium

### Decision

Existing pages showing search or conversion opportunity should be improved, while the project may simultaneously develop new candidates and page cohorts.

The project is not required to finish all optimization before creating new pages.

---

## DEC-057 — Cohort-Based Geographic Scaling

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium

### Decision

Large geographic expansions may be organized into cohorts to improve:

* generation
* QA
* indexation control
* measurement

Cohorts are a recommended scaling method, not a requirement for every page.

---

## DEC-058 — St. Louis Strongest Existing Local Entity Market

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

St. Louis currently has the strongest verified local search/entity foundation.

---

## DEC-059 — San Diego Organic-First Growth

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

San Diego should initially grow through organic search and legitimate service-area content without fabricating physical business presence.

---

## DEC-060 — Las Vegas Organic-First Growth

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High

### Decision

Las Vegas should initially grow through organic search and legitimate service-area content without fabricating physical business presence.

---

## DEC-061 — Trailing-Slash Canonical Convention

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Project
**Affected Documents:**

* `02-nextjs-technical-architecture.md` §7
* `05-url-routing-strategy.md` §5, §6, §46, §138 Rule 3
* `15-schema-entity-strategy.md` §114
* `20-migration-redirect-plan.md` §46

### Decision

The project uses:

```ts
trailingSlash: true
```

All canonical URLs end with `/`.

### Reason

`05-url-routing-strategy.md` §5 established the routing convention as the subject-specific authority for URL structure and explicitly finalized the trailing-slash decision for this project.

Consistency is required because the value propagates into canonical tags, sitemap entries, schema `@id` values, breadcrumb items, internal links, and redirect normalization. A mismatch between any two of those layers produces duplicate-URL signals.

### Previous State

`02-nextjs-technical-architecture.md` §7 contained an illustrative configuration example showing:

```ts
trailingSlash: false
```

That value was an early placeholder written before the routing strategy existed. It was never an approved project decision.

### New State

```text
trailingSlash: true
```

is the authoritative production setting.

`02-nextjs-technical-architecture.md` §7 has been corrected and now carries an explicit note identifying the superseded value and pointing to this decision.

### Implementation Impact

* `next.config.ts` must set `trailingSlash: true`
* canonical metadata must emit trailing slashes
* sitemap URLs must emit trailing slashes
* schema `@id` / `url` / `mainEntityOfPage` / breadcrumb items must emit trailing slashes
* internal `Link` hrefs must include trailing slashes
* non-slash variants must normalize via redirect rather than serving independent `200` responses
* route validation should reject stored pathnames lacking a trailing slash

### Follow-Up

Route-validation tooling (`05-url-routing-strategy.md` §66, §131) should enforce this as a build-time check rather than relying on developer discipline.

---

## DEC-062 — AI Crawler Access Policy (Search vs. Training)

**Date:** 2026-08-14
**Status:** APPROVED (search access) / see PENDING-011 (training access)
**Impact:** Medium
**Decision Owner:** Project
**Affected Documents:**

* `12-content-aeo-ai-strategy.md` §120, §121, §122
* `02-nextjs-technical-architecture.md` §42

### Decision

The project treats AI search-discovery access and AI model-training access as **two separate decisions**.

**Approved now:**

```text
OAI-SearchBot → Allow
```

Production `robots.txt` must not block `OAI-SearchBot`, because doing so removes the site from ChatGPT search answers.

**Not decided:**

```text
GPTBot → Undecided
```

See PENDING-011.

### Reason

`12-content-aeo-ai-strategy.md` §121 establishes that search-visibility permission does not imply training permission. OpenAI documents the two crawlers separately, so the project can pursue AI-search visibility while treating training access as an independent business decision.

Blocking the search crawler would forfeit a discovery channel the AEO strategy actively targets. Blocking or allowing the training crawler carries no search-visibility consequence and is therefore a business preference rather than an SEO decision.

### Previous State

No documented crawler policy. Risk of silently inheriting a generic `robots.txt` that resolved both questions by accident.

### New State

```text
OAI-SearchBot: allowed (approved)
GPTBot: unresolved, must be decided before launch
```

### Implementation Impact

* `app/robots.ts` must explicitly allow `OAI-SearchBot`
* `app/robots.ts` must not include a blanket AI-crawler disallow that catches `OAI-SearchBot` as a side effect
* the GPTBot directive must not be written until PENDING-011 is resolved
* do not add `llms.txt` as a substitute for either decision (`12-content-aeo-ai-strategy.md` §123)

### Follow-Up

Resolve PENDING-011 before production launch. Once decided, supersede this entry or append a new decision recording the GPTBot directive.

---

## DEC-063 — Las Vegas Operational Validation Gate

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Project
**Affected Documents:**

* `04-master-page-build-list.md` §10.3, §14, §19, §43, §51
* `06-master-service-registry.md` §7, §42
* `08-service-location-matrix.md` §26, §27
* `11-local-seo-gbp-strategy.md` §67, §68, §69
* `21-post-launch-seo-roadmap.md` §38

### Decision

Las Vegas pages may be **built and QA'd** but must not be **indexed** until operational service availability is confirmed.

Five pages carry status `launch_pending_validation`:

```text
/las-vegas-nv/
/las-vegas-nv/las-vegas/
/las-vegas-nv/henderson/
/las-vegas-nv/north-las-vegas/
/las-vegas-nv/summerlin/
```

Zero Las Vegas service + location pages are authorized for generation at this stage.

### Reason

The Las Vegas geographic and service opportunity model is established, but the service registry does not mark the market's individual service menu as operationally confirmed. Publishing indexable service claims for a market whose delivery capability is unverified would create inaccurate customer-facing commitments.

This is a business-accuracy gate, not an SEO-performance gate.

### Previous State

DEC-022 recorded the absence of a Las Vegas GBP as a baseline fact. It did not record the separate service-availability gate governing website indexation.

### New State

The gate is explicit and its release criteria are defined.

**Release criteria** (from `04-master-page-build-list.md` §43) — confirm all before promoting any Las Vegas page to `launch`:

1. active operational coverage
2. services actually offered
3. contact routing functional
4. service-request handling functional
5. geographic coverage confirmed
6. market-specific business facts verified
7. applicable licensing/business requirements satisfied
8. public messaging accurate

### Implementation Impact

* Las Vegas routes generate but must emit `noindex`
* Las Vegas routes must be excluded from the XML sitemap
* Las Vegas routes must not appear in indexable internal-link modules
* Las Vegas pages must not be submitted to Search Console or Bing
* promotion to `launch` requires updating `04-master-page-build-list.md` and a new DEC entry

### Follow-Up

Tracked as PENDING-012. Note this gate is **independent of** PENDING-004 (GBP eligibility) — service availability could be confirmed without a GBP, and a GBP could not be created without service availability.

---

## DEC-064 — Interim Ownership of Visual Identity Values

**Date:** 2026-08-14
**Status:** SUPERSEDED by DEC-096
**Impact:** Medium
**Decision Owner:** *Awaiting project approval*
**Affected Documents:**

* `01-business-brand-foundation.md`
* `18-design-system.md` §6, §7, §8, §9, §14

### Decision (proposed)

Until final brand assets are supplied, `18-design-system.md` holds **interim authority** for visual-identity values: color roles, typography selection, iconography style, and photography direction.

When verified brand assets arrive, those values move to `01-business-brand-foundation.md` as approved brand facts, and `18-design-system.md` reverts to deferring to it.

### Reason

`18-design-system.md` §6 currently states that approved values in `01-business-brand-foundation.md` supersede the design system's provisional recommendations. However, `01-business-brand-foundation.md` contains no visual-identity section — it covers positioning, voice, messaging boundaries, and trust architecture, but not colors, type, or imagery.

The deferral therefore points at content that does not exist, leaving no document with authority over these values. Implementation would have to either invent them or stall.

This proposal resolves the gap without inventing brand facts: the design system already defines *semantic roles* (`Brand Primary`, `Accent`, `Surface`) rather than specific values, which is a safe interim position. It names an owner for the role definitions while leaving the concrete values open.

### Previous State

```text
18-design-system.md §6 → defers to 01-business-brand-foundation.md
01-business-brand-foundation.md → contains no visual-identity section
Result: no owner
```

### New State (if approved)

```text
Interim:  18-design-system.md owns semantic visual roles
Final:    01-business-brand-foundation.md owns verified brand values
Trigger:  delivery of approved brand assets
```

### Implementation Impact

* implementation may proceed against semantic tokens (`--brand`, `--accent`, `--surface`) without final values
* CSS variables and Tailwind theme tokens must be centralized so values can be swapped without touching component logic (`18-design-system.md` §122, §124)
* no specific HEX values, font families, or logo variants may be treated as approved brand facts until PENDING-005 and PENDING-006 resolve

### Follow-Up

Two options for the client, pending decision:

1. **Supply brand assets** → add a visual-identity section to `01-business-brand-foundation.md`, resolve PENDING-005/006, supersede this entry.
2. **No existing brand system** → approve this entry so the design system owns the values outright, and record the chosen palette/typography as a new DEC when selected.

Do not begin visual implementation against invented brand values while this remains `PROPOSED`.

---

## DEC-065 — Mission Valley Approved as Launch Location Page

**Date:** 2026-08-14
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Project
**Affected Documents:**

* `04-master-page-build-list.md` §5, §13, §14, §41, §50, §51
* `07-master-location-registry.md` §29, §67, §68

### Decision

Add the following as an approved launch location page:

```text
loc-sd-mission-valley
/san-diego-ca/mission-valley/
status: launch
indexable: true
```

Launch inventory changes from **69** to **70** page records.

San Diego launch location pages change from **6** to **7**.

### Reason

`04-master-page-build-list.md` §18 authorized:

```text
/san-diego-ca/mission-valley/hydro-jetting/
```

as a `launch`, indexable service + location page, but `/san-diego-ca/mission-valley/` was not among the approved San Diego location pages. The service page therefore had no approved parent.

This produced three concrete failures:

1. **Breadcrumb break** — `05-url-routing-strategy.md` §118 resolves breadcrumb parentage through page/entity relationships. `Home → San Diego → Mission Valley → Hydro Jetting` would have emitted a crumb resolving to a 404.
2. **Orphan-parent violation** — `03-information-architecture.md` §53 requires every approved page to have a defined logical parent; §113 requires a meaningful inbound path.
3. **Link-target violation** — `05-url-routing-strategy.md` §117 and `16-internal-linking-strategy.md` §25 require a service + location page to link to its parent location hub, which did not exist as an approved route.

Adding the parent resolves all three without weakening the publishing gate.

### Verification Performed

The underlying matrix relationship was confirmed present and eligible before approval:

```text
matrix_id: san-diego-ca::mission-valley::svc-hydro-jetting
matrix_status: launch_candidate
index_recommendation: index_launch_candidate
recommended_phase: launch
```

Location registry record:

```text
location_type: commercial_or_mixed_use_district
launch_tier: 1
index_status: launch_candidate
service_matrix: selective
commercial_matrix: full
priority_tags: launch_priority, residential, real_estate, commercial
```

This satisfies the cross-validation requirement in `08-service-location-matrix.md` §112.

### Previous State

```text
/san-diego-ca/mission-valley/hydro-jetting/   → launch, indexable
/san-diego-ca/mission-valley/                 → not approved
Launch total: 69
```

### New State

```text
/san-diego-ca/mission-valley/                 → launch, indexable
/san-diego-ca/mission-valley/hydro-jetting/   → launch, indexable
Launch total: 70
```

### Alternatives Considered

Two other resolutions were available and were rejected:

**Defer the hydro-jetting page to `phase_2`** (launch total 68). Rejected because the matrix classifies the relationship as a launch candidate and Mission Valley is a genuine commercial-district opportunity; deferring would discard a valid launch-quality page to avoid adding its parent.

**Keep as-is and document the exception.** Rejected because it would require breadcrumb logic to special-case a missing hierarchy level, contradicting `05-url-routing-strategy.md` §51 (visible and schema breadcrumb hierarchies must agree) and creating a pattern other pages could copy.

### Implementation Impact

* approved page registry gains `loc-sd-mission-valley`
* route generation gains `/san-diego-ca/mission-valley/`
* sitemap gains one indexable URL
* San Diego market hub should link to Mission Valley in its approved-locations module
* the hydro-jetting page must link up to the new location hub
* breadcrumb resolution for `/san-diego-ca/mission-valley/hydro-jetting/` now resolves fully
* location content must satisfy `14-content-specification.md` §41–42 differentiation requirements

### Content Constraint

Mission Valley is a **commercial district**, not a residential city. `07-master-location-registry.md` §46 uses it as the reference example of a district whose value is commercial rather than residential.

Its location page should therefore emphasize commercial property context rather than reusing the residential pattern applied to the North County city pages. Applying `14-content-specification.md` §79's substitution test, the page should not read correctly if "Mission Valley" were swapped for "Carlsbad."

### Follow-Up

This approval does **not** authorize:

* broad residential service + location expansion within Mission Valley
* `/san-diego-ca/mission-valley/commercial/hydro-jetting/`, which remains `phase_2` per `04-master-page-build-list.md` §27
* treating commercial districts generally as automatic launch locations

Each remains subject to separate Master Page Build List approval.

---

## DEC-066 — Canonical `PageType` Taxonomy

**Date:** 2026-08-15
**Status:** PROPOSED
**Impact:** Medium
**Decision Owner:** Project
**Affected Documents:**

* `02-nextjs-technical-architecture.md` §26
* `03-information-architecture.md` §52
* `19-analytics-measurement.md` §28
* `04-master-page-build-list.md` §5, §44

### Decision

A single canonical `PageType` union is defined in `types/page.ts`, and analytics page-type attribution is treated as a **separate dimension** (`AnalyticsPageType`) rather than the same list.

### Reason

Three documents specify page families and none of the three agree:

| List | Has | Lacks |
| ---- | --- | ----- |
| `02` §26 | `resource-hub`, `legal` | `contact`, `conversion`, all hub types except resource-hub |
| `19` §28 | `contact`, `conversion` | `resource-hub`, `legal` |
| `03` §52 | Fullest taxonomy incl. Service/Markets/Audience/Commercial/Topic hubs | Expressed as prose labels, not code values |

All three are explicitly provisional. `02` §26 says "Potential page family types include" and "This list may evolve based on the final information architecture." `03` §52 says "Final types should be represented consistently in the page build list and code."

Doc `04`'s approved launch build requires families that `02` §26 does not contain: `/services/`, `/locations/`, `/for/`, `/commercial/`, and `/resources/` are all approved launch pages with no corresponding hub family in that list.

`19` §28's `contact` and `conversion` are not structural families. `/contact/` is structurally a `core` page; "conversion" describes intent, not architecture. Merging them into the structural union would make template selection ambiguous.

### Previous State

Three divergent provisional lists. No single value set usable for template selection.

### New State

`PageType` = `02` §26 base + hub families from `03` §52 (kebab-cased), since `02` §26 defers to the information architecture and `03` is that document.

```text
home · core · legal
service-hub · service
markets-hub · market · location · service-location
audience-hub · audience · audience-location
commercial-hub · commercial · commercial-location
comparison · alternative
resource-hub · topic-hub · resource
```

`AnalyticsPageType` retains `19` §28's list unchanged. `analyticsPageType()` maps structural → analytics.

### Implementation Impact

* Template selection and internal-linking modules branch on `PageType`.
* Analytics attribution uses `AnalyticsPageType`.
* `19` §28 defines no attribution value for `resource-hub` or `legal`; those currently collapse to `resource` and `core` respectively. This is a documented gap, not a silent invention.

### Follow-Up

Confirm the reconciliation before templates are built on it (build sequence step 18). If approved, update `02` §26 and `19` §28 to reference this entry rather than carrying divergent lists.

---

## DEC-067 — Derived Location Identifier Convention

**Date:** 2026-08-15
**Status:** PROPOSED
**Impact:** Medium
**Decision Owner:** Project
**Affected Documents:**

* `07-master-location-registry.md` §14, §59
* `09-audience-matrix.md` §122, §123
* `04-master-page-build-list.md` §44

### Decision

Location identifiers are **derived deterministically** from `(market, slug)` by a single function, `locationId()` in `types/location.ts`. They are not read from the location registry.

### Reason

`data/locations/master-location-registry.json` contains **no id field** across all 579 records. Natural identity is the `(market, slug)` pair.

However `04` §44 declares `locationId?: string` on the page record, and `09` §122-123 use ids as relationship keys:

```text
aud-home-buyers::loc-sd-carlsbad
comseg-restaurants::loc-sd-mission-valley
```

`07` §59 describes these ids as recommended rather than present. Without one derivation point, ids would be reconstructed ad hoc at each call site and drift — breaking relationship keys that are supposed to be stable.

### Previous State

Ids referenced by three documents; absent from the data; no derivation rule.

### New State

```text
loc-{marketAbbreviation}-{slug, with "/" replaced by "-"}

st-louis-mo → stl
san-diego-ca → sd
las-vegas-nv → lv
```

Market hub records carry `slug: ""`; these resolve to `loc-{abbr}-market` so every one of the 579 records is addressable.

Verified against both documented examples: the function produces exactly `loc-sd-carlsbad` and `loc-sd-mission-valley`.

**Separator normalisation — added during step 11 implementation.**

70 of the 579 slugs are compound. St. Louis City neighbourhoods store the full path within the market, so the slug is `st-louis-city/academy`, not `academy`. Without normalisation the derivation yields `loc-stl-st-louis-city-academy` → `loc-stl-st-louis-city/academy`, an identifier containing a path separator.

That is fragile in the three places these ids are actually used:

* the `::` relationship keys of 09 §122-123
* analytics dimensions, which 19 §39 requires be stable identifiers
* any URL, filename, or query context an id later passes through

Both forms were checked against the complete 579-record dataset and both are collision-free, so this is a robustness choice, not a correctness fix.

### Implementation Impact

* The abbreviation map is part of the identifier contract. Changing it invalidates every stored relationship key.
* Separator normalisation is likewise part of the contract, and it introduces a collision risk the raw form did not have: a literal slug `st-louis-city-academy` would now collide with `st-louis-city/academy`. The location registry loader asserts derived-id uniqueness across all 579 records at module load and fails the build if that ever holds — verified by deliberately constructing the collision.
* `LocationId` is a branded type, so a bare string cannot be passed where an id is expected.

### Follow-Up

If ids are ever added to the location registry, they must match this derivation exactly, and the registry becomes authoritative. Until then, derive — never hand-write.

---

## DEC-068 — `AudienceMatrixStatus` Retains `commercial_fit_only`

**Date:** 2026-08-15
**Status:** PROPOSED
**Impact:** Low
**Decision Owner:** Project
**Affected Documents:**

* `09-audience-matrix.md` §10, §57, §68, §69, §70

### Decision

`AudienceMatrixStatus` includes `commercial_fit_only`, following `09` §10 rather than `09` §57.

### Reason

Doc `09` contradicts itself:

* §10's status table lists **eight** statuses, including `commercial_fit_only` — "Better handled through commercial architecture."
* §57's `AudienceMatrixStatus` type lists **seven** and omits it.

The value encodes a routing decision the architecture actively depends on. §68-70's cannibalization rules turn on exactly this distinction, directing property-manager and restaurant geography into `/commercial/` instead of `/for/`. Omitting the status would leave those documented cases unrepresentable.

### Previous State

Two conflicting status lists in the same document.

### New State

Eight statuses per §10. §57's seven-value type is treated as an incomplete restatement.

### Implementation Impact

Low. No audience + location pages are approved at launch (`09` §48, §100), so nothing publishes on this today. It matters when the audience matrix is populated in Phase 2.

### Follow-Up

Correct `09` §57 to match §10, or state why the type intentionally narrows the table.

---

## DEC-069 — Composition and Anti-Template Visual Standard

**Date:** 2026-08-15
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Project
**Affected Documents:**

* `18-design-system.md` §4, §5.6, §31, §50, §108, §155, Appendix A, Appendix B
* `17-conversion-architecture.md` §288 (CTA label conformance)
* `02-nextjs-technical-architecture.md` §103 steps 17-19

### Decision

The design system adopts a composition layer governing **how sections are shaped**, not only how components are styled, plus a rendered-page review standard.

Added to `18-design-system.md`:

* §4 — four governing pillars: Documentary, Editorial, Technical, Conversional
* §5.6 — Composition Over Componentry: cards are not the default layout
* §31 — Condition Library Module
* §50 — card guardrail
* §108 — within-page density and rhythm
* §155 — five additional failure conditions
* Appendix A — Composition Pattern Vocabulary, giving §107's section names actual shapes, plus a sparse/standard/dense density system
* Appendix B — Human-Designed / Anti-AI Visual Standard, run against the rendered page after build

### Reason

The document previously specified components, tokens, imagery, and page-family section *lists*, but never the **shape** a section should take. That gap defaults every list-like section to a card grid, which §5.6 identifies as the single strongest visual signal of a templated or AI-generated site.

The gap was not theoretical. `04-master-page-build-list.md` §5 approves 10 core and high-intent service pages. Ten items in the three-column grid implied by §99 renders as 3+3+3+1 — precisely the orphaned row §5.6 now prohibits. Without Appendix A the services hub had no specified alternative.

Appendix B is deliberately a **post-build judgement review, not a pre-build automated gate**, because the checks are design judgements rather than binary conditions.

### Previous State

Component-level and token-level guidance only. Section shape unspecified. No rendered-page design review. No stated position on card grids as a default.

### New State

Every section is assigned a deliberate pattern and one of three densities. Cards are one pattern among many. Appendix B runs once per page against the rendered result.

Four internal inconsistencies introduced by the update were corrected in the same pass:

1. Appendix A pointed at §51 (*Service Cards*) for the card guardrail, which lives in §50 (*Card System*). Corrected to §50.
2. Appendix A attributed the phrase "no floating cards" to §5.6; the phrase is §25's ("dramatic floating cards"). Rewritten to cite both sections for their actual content.
3. Appendix A's "no cards, no icons, no gradient — see 5.6" cited one section for three rules. Icons are §27, gradients are Appendix B. Corrected.
4. §38, §39, and §155 used the CTA label "Schedule an Inspection", which is **not** among the approved conversion concepts in `17` §288. Since §155 and Appendix B now add a CTA-consistency check, the document would have enforced a non-approved string. All three aligned to "Schedule a Sewer Inspection".

### Implementation Impact

* Section components must accept a composition pattern and a density, not only content — this shapes build sequence steps 18 and 19.
* The services hub must use an index or mosaic rather than an even grid.
* Appendix B becomes a QA step after each page family is built.
* Fix 4 aligns example copy with `17` §288 but does **not** resolve PENDING-007. The global primary CTA wording remains open; if PENDING-007 selects different wording, §38, §39, §155, and Appendix B update together.
* Largely independent of PENDING-005, PENDING-006, and DEC-064 — composition and density guidance is palette- and typography-agnostic, so this layer is implementable before visual identity resolves.

### Follow-Up

* Resolve PENDING-007 before conversion components are built.
* `18` §107 names a section "Audience Cards" and §156 lists five card types among launch priorities. Both encode the card *shape* into the section *identity*, which is the defaulting Appendix A exists to prevent. Consider renaming to shape-neutral section names. Not corrected here — the naming predates this decision and changing it touches the launch priority list.

---

## DEC-070 — Verified Business Facts and St. Louis Content Foundation

**Date:** 2026-08-16
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Project
**Affected Documents:**

* `01-business-brand-foundation.md` §21, §24, §35
* `14-content-specification.md` §38, §42, §43, §79
* `15-schema-entity-strategy.md` §11
* `20-migration-redirect-plan.md`

### Decision

The business facts published on thesewerpros.com are adopted as Confirmed Business Facts under 01 §24, and the St. Louis municipal research is adopted as the sourced foundation for all 13 launch-authorised St. Louis pages.

Adopted and now live:

| Fact | Value |
| ---- | ----- |
| Phone | (314) 821-1600 |
| Email | info@thesewerpros.com |
| Hours | Mon–Fri 7:30am–4:00pm; closed weekends |
| Founded | 2011 |
| Published service area | St. Louis, St. Charles, Jefferson counties, MO |
| Affiliations | St. Louis Association of Realtors; ASHI; Women's Council of Realtors; St. Charles Realtors |
| Lateral programmes | Licensed through most area programmes for submitting reports |

⚠ **The Hours row is SUPERSEDED by DEC-083 (2026-08-31): Mon–Fri 8:00am–4:00pm.** The 7:30am value above is what thesewerpros.com/contact published when this entry was written and is retained as the historical record. The site may still show 7:30am; the owner's correction governs. Every other row stands.

### Reason

01 §24 distinguishes a Confirmed Business Fact from an unverified claim. A fact the business publishes about itself on its own site is the former. This resolves the omissions recorded at build step 8, where `/contact/` shipped with no contact details because none was documented.

The St. Louis pages are differentiated by **jurisdiction**, not description, which is what makes them pass 14 §79's substitution test decisively. Municipal lateral programme terms are not transferable between cities: Ballwin caps reimbursement at $4,500 and excludes annual root clearing as maintenance; Florissant states no maximum but stops five feet from the house; St. Louis City covers only the public right-of-way; St. Charles reimburses 90% capped at $7,500 and sits outside MSD's territory entirely, on its own two-plant system.

### Previous State

No phone, email, hours, founding date, or affiliations anywhere in the project. All 13 St. Louis pages unwritten. 27 of 70 pages built.

### New State

40 of 70 pages built. Contact details live in header, footer, and `/contact/`. All 13 St. Louis pages published.

**Deliberately NOT adopted.** Three claims appear on the live site and are withheld pending substantiation:

* "#1 choice in St. Louis" — unsubstantiated superlative (18 §71, CLAUDE.md §71)
* "over 100 years of combined experience" — 01 §35 lists years in business among claims requiring documented evidence
* "over 100,000 camera inspections completed" — same; a figure in marketing copy is the claim, not evidence for it

Recorded in `WITHHELD_PENDING_SUBSTANTIATION` so build validation can scan rendered output for them. Verified absent from all 40 built pages.

**Still no street address.** None is published on the business's own site. 15 §11 confirms a GBP does not authorise inventing one, so `permitsLocalBusinessEntity()` still returns false for every market and no `LocalBusiness` entity exists.

**Housing-age statistics deliberately uncited.** The research supplied median-year and pre-1940 figures but flagged them as secondary republication of ACS data needing re-verification against data.census.gov. No percentage or median year appears in any published copy. Housing era is described qualitatively, and pipe material strictly as era correspondence — no source ties a material to a specific city.

### Implementation Impact

* `data/business/` now carries contact, hours, founding year, service area, and affiliations.
* Header and footer render the phone; `/contact/` and `/about/` are complete pages.
* Published hours (weekdays only) affirmatively **rule out** emergency, same-day, and 24/7 claims (01 §35).
* Chesterfield's three pages ship on housing-era differentiation with the lateral section kept general — its cap and exclusions remain unverified (PENDING-014).

### Follow-Up

* PENDING-013 — the published service area names no California or Nevada geography.
* PENDING-014 — Chesterfield lateral programme cap and exclusions.
* PENDING-015 — housing-age figures against data.census.gov.
* PENDING-016 — decide on the three withheld marketing claims.
* `20-migration-redirect-plan.md` — the legacy site's 18 URLs contain no location pages, so all 30 location and service+location routes are net-new, not migrations. No redirects are owed for them.

---

## PENDING-013 — Las Vegas Operating Status

**Status:** Open — narrowed to Las Vegas only (confirmed by Las Vegas research: no site, phone, hours, or founding date exists to source)
**Trigger:** Before Las Vegas content is written

**San Diego: RESOLVED.** The market operates a separate site, thesewerprossd.com, with its own phone — (858) 257-2888 — its own hours, and a founding date of 2015. San Diego is an operating market, not a planned one.

This also corrected a misreading. The Missouri-only service area on thesewerpros.com is not evidence that San Diego is inactive; it is the **St. Louis site's** service area. The two markets publish separately, which is precisely why 01 §20 forbids copying business facts between them — the phone numbers, hours, and founding dates genuinely differ.

**Las Vegas remains open**, and the evidence still points one way:

* Zero of 18 services confirmed in the service registry — all `requires_operational_confirmation`
* No GBP (01 §21)
* No separate site found, unlike St. Louis and San Diego
* Gated under DEC-063 pending PENDING-012

⚠ No Las Vegas page may state or imply that a service is performed there until PENDING-012 resolves (01 §20, §26).

---

## PENDING-014 — Chesterfield Lateral Programme Cap and Exclusions

**Status:** Open
**Trigger:** Before Chesterfield's lateral-programme content states coverage terms

Known and published: $28/yr on the tax bill since 1 January 2001 following voter approval; covers repairs of defective laterals for residential buildings of six units or fewer.

Unresolved after an exhausted search — the city's own programme pages, ecode360 (which indexes equivalent ordinances for Twin Oaks, Crystal Lake Park, Brentwood, and Woodson Terrace but has no locatable Chesterfield chapter), third-party aggregators, and the Wayback Machine.

Also unresolved: whether St. Louis County operates a countywide SLRP that overlaps or supplements Chesterfield's. Every county page returned 403.

**Why this matters more than it looks.** The research surfaced a third-party plumbing site describing the *St. Louis City* programme as reimbursing "up to 50%", which directly contradicts the city's own site. Third-party sources are demonstrably getting these programmes wrong, so inferring Chesterfield's terms from an adjacent source is not a safe shortcut.

Chesterfield's three pages ship without coverage detail, and the copy directs readers to Chesterfield Public Works. Resolution is a phone call.

---

## PENDING-015 — Housing-Age Figures Against Primary Census Data

**Status:** Open
**Trigger:** Before any housing statistic is published

Median year built and pre-1940 share for all five St. Louis locations came from a secondary republication of ACS 2019–2023. Primary access was unavailable (`api.census.gov` needs a key; `censusreporter.org` is robots-blocked).

No figure is currently published. St. Charles is additionally internally inconsistent across three sources (1983, 1989, 1985) and must not receive a median year until resolved.

Re-verify against data.census.gov table B25034/DP04.

---

## PENDING-016 — Three Withheld Marketing Claims

**Status:** Open
**Trigger:** Before republishing any of them

"#1 choice in St. Louis", "over 100 years of combined experience", and "over 100,000 camera inspections completed" appear on the live site and are withheld from the rebuild. Decide: republish with substantiation, soften, or omit.

The superlative is the higher-risk one — 18 §71 and CLAUDE.md §71 prohibit unsubstantiated superlatives, and it invites a challenge the business would have to answer.

---

## DEC-071 — San Diego Confirmed Operating; 8 San Diego Pages Published

**Date:** 2026-08-16
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Project
**Affected Documents:**

* `01-business-brand-foundation.md` §20, §21, §24
* `02-nextjs-technical-architecture.md` §55
* `14-content-specification.md` §39, §42, §79
* `21-post-launch-seo-roadmap.md` §35-37

### Decision

San Diego is confirmed as an **operating** market. It publishes its own site — thesewerprossd.com — with phone (858) 257-2888, hours Monday to Friday 8:00am–4:00pm, and a 2015 founding year.

The market hub and all 7 location pages are published.

### Reason

This corrects a misreading recorded hours earlier in PENDING-013. The Missouri-only service area on thesewerpros.com is the **St. Louis site's** service area, not evidence that San Diego is dormant. The two markets publish separately.

That is exactly why 01 §20 forbids copying business facts between markets — here the phone numbers, hours, and founding years genuinely differ, and treating either as sitewide would be wrong rather than merely imprecise.

San Diego's regulatory landscape is also structurally different from St. Louis, and the pages say so. St. Louis has one regional authority and a near-universal $28/yr assistance model. San Diego County has neither: service comes from a mix of city departments and independent special districts, and assistance is confirmed in only two of seven jurisdictions. The City of San Diego's own guidance states there is **no reimbursement** for plumbing expenses.

### New State

48 of 70 pages built, up from 40. Per-market contact detail lives in the market registry per 02 §55.

**Differentiation is jurisdictional**, and none of it survives a city-name swap: San Marcos is served by Vallecitos Water District rather than the city; Chula Vista's provider is CVSan, a district distinct from city government, running a grant with a three-quote and permit process; Carlsbad has a $3,000 grant and a split provider boundary; Escondido's code §22-165 is unusually explicit; Mission Valley is a commercial district inside the City of San Diego.

**Calibrated down where the evidence is weaker.** The research noted this cluster is materially newer than St. Louis — even the oldest stock is around a third pre-1970 against 58% pre-1940 in St. Louis City. Aggressive "aging pipe" framing would be less honest here, so the copy leans on ground movement, bellies, and settlement instead.

**Oceanside states less than its siblings.** No published Oceanside lateral-responsibility statement was located, so the page gives the county-wide pattern and directs readers to Water Utilities rather than restating a neighbouring city's rule as though it were Oceanside's.

**No housing statistic is published** anywhere (PENDING-015), and no Mission Valley figure exists at any usable geography — two proxies conflict and describe non-comparable areas. Neither is published, and they are not averaged.

### Implementation Impact

* The header no longer renders a phone number. With two market numbers and a shared static layout, one number sitewide would put the St. Louis line on every San Diego page. The header links to `/contact/`, which lists both; the footer labels each by market; each market page carries its own in content. See PENDING-017.
* `/contact/` lists St. Louis and San Diego separately rather than merging them.
* Still no street address for any market, so no `LocalBusiness` entity exists.

### Follow-Up

* San Diego's 8 service + location pages remain unwritten.
* PENDING-014 equivalents for San Diego: CVSan's exact grant cap, whether Carlsbad's grant reaches Leucadia/Vallecitos-served properties, and Oceanside's responsibility statement.
* PENDING-017 — market-scoped header contact.

---

## PENDING-017 — Market-Scoped Header Contact

**Status:** Open
**Trigger:** If a market-aware layout is introduced

18 §42 places a phone number in the header. The business publishes two, and under `output: 'export'` a shared layout cannot vary by route without becoming a client component, with no runtime to detect a visitor's market.

Current resolution: the header links to `/contact/`; the footer labels both numbers by market; market pages carry their own in content. This is correct but costs one-tap calling from the header.

Options if revisited: a market-scoped route group with its own layout, or accepting the St. Louis number as the primary with San Diego pages overriding in content.

---

## PENDING-018 — Lead Form Submission Endpoint

**Status:** BUILT; TESTED AGAINST A MOCK AND ONCE AGAINST THE LIVE GHL FROM A LOCAL RUN; NOT DEPLOYED; CLOUDFLARE VARIABLES AND A DEPLOY STILL REQUIRED (updated 2026-10-12, DEC-147; the original text below is kept as history)

The unified lead form is BUILT AND RENDERING on seven templates
(Audience, Commercial, Home, Location, Market, ServiceLocation,
Service) as of DEC-096-era work, but `handleSubmit` in
`components/sections/LeadFormSection.tsx` is a documented stub. No
submission endpoint exists anywhere in this repository: no `functions/`
directory, no form service in `.env.example`, and no API route is
possible under `output: 'export'`.

**Until this resolves, the form collects nothing.** A visitor who
completes it and presses the button is not contacting anyone.

Two deliberate consequences, both of which should stay until an
endpoint exists:

* it does NOT fire `trackFormSubmitted` — 19 §17 reserves the
  conversion event for a successful send, and firing it on a stub
  would report leads that were never received
* it shows NO confirmation message — "we will be in touch" would be a
  false statement of fact to a customer (CLAUDE.md §24)

**Launch gate.** The new site is not yet on the production domain
(`www.thesewerpros.com` still serves the legacy site), so no real lead
is being lost today. That stops being true at cutover. Do not publish
this form to the production domain unwired.

Resolution needs a chosen submission path (a Cloudflare Pages Function,
a third-party form endpoint, or equivalent), then the handler wired and
`trackFormSubmitted` called on success only.

**Update (Oct 12, 2026, DEC-147).** The endpoint now exists. Both lead forms POST to `/api/lead`, a Cloudflare Pages Function (`functions/api/lead.ts`, logic in `lib/forms/lead-server.ts`) that creates or updates a GoHighLevel contact with a server-side token. Done: validation, honeypot, time-to-submit check, per-IP rate limit, same-origin check, upsert, tags, note, consent fields with version and a server-side UTC timestamp, generic replies, and a mock-GHL test suite (`scripts/test-lead-function.mjs`, 37 checks). Live test (local, real GHL account): one contact from two identical submissions (de-duplication works); version header `2021-07-28` works; tags exactly `website-lead`, `form-contact` and the market tag; custom fields must be sent as the bare key (no `contact.` prefix, which GHL accepts but ignores), after which all seven fields stored the expected values; the consent record is also repeated in every note. Not done, owner action: set `GHL_PRIVATE_INTEGRATION_TOKEN` and `GHL_LOCATION_ID` in Cloudflare Pages, deploy, check one submission from the live site, and delete the local test contact "Test Website Lead" in GHL. Spam paths (Oct 12, 2026): a filled honeypot in the browser shows the failed-send notice with the market phone and sends nothing; a submit faster than 2 seconds (timer starts at the first interaction, not page load) gets `{"ok":false,"retry":true}` with HTTP 429 and both forms say "That was quick, please press Send again." and stay filled; a direct post with the honeypot filled still gets a fake `{"ok":true}` with no GHL call. Consent fields (flags, version, timestamp) are written only when a box is checked in that submission; every note records that submission's choices. Cloudflare Turnstile (Oct 12, 2026): both forms now carry a Turnstile widget (loaded on first interaction, invisible unless challenged) and the function verifies the token with `TURNSTILE_SECRET_KEY` before anything goes to GHL; it fails closed when the secret is not set. The secret must be added in Cloudflare Pages as a Secret, and the site key's allowed hostnames must include the production and test hosts. Details: `docs/ghl-lead-setup.md`. The forms now render across twelve templates; the "seven templates" and `LeadFormSection.tsx` wording above is history (that component is unused).

**Payload shape note (Oct 12, 2026; status unchanged).** The lead payload (`LeadPayload` in `lib/forms/submit-lead.ts`) now also carries `smsNonMarketingConsent` (boolean), `smsMarketingConsent` (boolean) and `smsConsentVersion` (string, for example `sms-consent-v1`), alongside the existing `sourcePath` (page path). Both consent values are false unless the visitor checked the box. The backend still does not exist, nothing is stored, and consent values are never sent to analytics. When the endpoint is built it must store the three fields with each lead.

---

## PENDING-019 — TCPA Consent Disclosure for the "Text" Contact Option

**Status:** OPEN — compliance gap knowingly carried forward at owner direction

The lead form's preferred-contact radio ships with "Text" selectable.
Offering it implies the business may text whoever picks it, which
normally requires a short consent disclosure near the submit button
under the TCPA.

`claude/form-fields-and-consent-decision.md` (2026-09-01) held that
"Text" should not ship selectable until that copy exists and is
approved. The owner directed it to ship regardless, so it did. This
entry records that as a known, accepted gap rather than an oversight.

A `TODO(legal):` marker sits on the radio group in
`components/sections/LeadFormSection.tsx`.

**No consent language has been drafted, and none should be invented.**
Consent wording is a legal claim, which CLAUDE.md §3 and §24 reserve to
the business. Resolution needs approved copy supplied, not written
here.

Relates to [PENDING-018] — both must close before the form is
launch-ready.

---

## PENDING-020 — Privacy Policy, Terms and Accessibility Pages Before Cutover

**Status:** OPEN — blocker for production cutover (recorded 2026-11-22, DEC-160)

The site has no privacy policy, terms or accessibility pages (the slugs `privacy`, `terms` and `accessibility` are reserved in `lib/routing/pathname.ts` but unbuilt, and the footer carries no legal links). Both the contact form and the careers form collect personal data (names, phone numbers, email addresses and, on the careers form, a resume). The old site's privacy, consent, conditions and accessibility links are hosted by the old web vendor and stop being linked at cutover, so at cutover the new site would collect lead and resume data with no privacy page and no accessibility statement.

Before production cutover these pages must exist and be linked (footer, and the SMS consent line in `lib/forms/sms-consent.ts` through `SMS_LEGAL_LINKS`). The wording, including what is collected, who can see it and the retention period for application files, needs owner and legal review. **No legal text has been drafted and none should be invented here.** The careers page makes no retention promise until the owner decides one.

Relates to [PENDING-018], [PENDING-019] and DEC-160.

---

## DEC-072 — Business Owner Determinations on Open Content Questions

**Date:** 2026-08-16
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Business owner
**Affected Documents:**

* `01-business-brand-foundation.md` §35
* `11-local-seo-gbp-strategy.md` §62
* `14-content-specification.md`
* `15-schema-entity-strategy.md` §9-13
* `18-design-system.md` §71

### Decision

The business owner resolved five questions raised across the three market research passes.

| Question | Determination |
| -------- | ------------- |
| PENDING-002 — street address | **No address exists.** Service is delivered at the customer's location: a Service-Area-Business model. License numbers are intentionally not listed. |
| PENDING-015 — housing-age figures | **Approved for use** on the research as compiled, retaining Census/ACS sourcing in citations. |
| PENDING-016 — three withheld claims | **Approved for republication**, including "#1 choice in St. Louis". |
| PENDING-014 — Chesterfield terms | Resolved by **cite-and-link**: link to the municipality's own programme page rather than assert an unverified cap. |
| PENDING-012 / 013 — Las Vegas | Market is **"currently launching."** Real and imminent — but this does NOT satisfy DEC-063's release criteria. |

### Reason

Four of the five are straightforward: the owner holds facts research cannot reach, and has supplied them.

The address determination is the most consequential and was previously mis-framed. PENDING-002 asked for "verified St. Louis local entity details" on the assumption an address existed and was simply unpublished. It does not exist. That converts an open question into a settled structural fact about the business model, and it reaches further than the contact page:

* `permitsLocalBusinessEntity()` correctly returns false for every market **permanently**, not pending verification. 15 §9-12 requires a verified physical location for a `LocalBusiness` entity, and there is none to verify.
* 11 §62's storefront-versus-SAB question is answered: SAB. That governs GBP eligibility and category selection in all three markets.
* 18 §135's prohibition on office cards and 18 §86-87's map-pin rules are now permanent design constraints rather than interim ones.

### The superlative, stated once and then accepted

"#1 choice in St. Louis" is an unsubstantiated superlative of exactly the kind 18 §71 and CLAUDE.md §71 prohibit without approved substantiation. Owner approval is approval; it is not third-party substantiation, and the claim remains challengeable on an authority platform.

That concern was raised when the claim was first withheld. The owner has decided, the decision is theirs to make, and it is recorded here so the basis is visible if the claim is ever questioned. The quantified claims — 100+ years combined experience, 100,000+ inspections — carry less risk, being statements of the business's own history rather than comparative ranking.

### Previous State

Five open PENDING entries. Marketing claims withheld from all built pages. No housing figure published. No address, treated as pending verification.

### New State

PENDING-002, 014, 015, 016 resolved. PENDING-012 and 013 remain open — "currently launching" is a status report, not the operational service confirmation DEC-063 requires.

⚠ **Las Vegas indexing is unchanged.** DEC-063's gate is not released by content readiness or by a launch being imminent. The five Las Vegas pages stay `launch_pending_validation` until PENDING-012 resolves on its own criteria.

*Superseded in part:* this section originally stated that no Las Vegas business facts had been supplied. DEC-073 (2026-08-17) supplied phone, email, and hours; DEC-075 confirmed service availability. The indexation gate is unaffected — see DEC-075's Follow-Up.

### Implementation Impact

**Applied 2026-08-17.** All six items complete; verified on the built output.

* **Housing figures** — 40 ACS citations across 20 pages. St. Louis pages carry them where they sharpen a contrast (St. Louis City 58.4% pre-1940 against Chesterfield's 1.4%); San Diego and Las Vegas where they support the argument about what fails on newer lines. Two deliberate omissions stand: **St. Charles** is described as "mid-1980s" rather than given a median year, since sources disagree; **Mission Valley** gets no figure at all, because none exists at a usable geography.
* **Cite-and-link** — all 8 municipal targets live: Chesterfield, St. Louis County, Carlsbad, CVSan, Oceanside, City of Las Vegas, North Las Vegas, and Clark County's boundary map. 15 external references in total.
* **Marketing claims, market-scoped.** Permission was not the constraint — scope was. Two of the three are St. Louis site claims, so 01 §20 keeps them off other markets:

  | Claim | Appears on | Leaked to SD/LV |
  | ----- | ---------- | --------------- |
  | "#1 choice in St. Louis" | `/st-louis-mo/` only | No |
  | "over 100,000 camera inspections" | `/st-louis-mo/` only | No |
  | "over 100 years of combined experience" | `/about/` only (both sites publish it) | No |

* **SAB model** — `/contact/` now explains the absence of an address rather than leaving it unstated.
* **San Diego pages** — complete (16).
* **Las Vegas pages** — complete (5, gated).

### Follow-Up

* PENDING-012 remains the sole gate on Las Vegas indexation.
* ~~Las Vegas business facts must come from the owner~~ — **SUPERSEDED by DEC-073** (2026-08-17): phone, email, and hours supplied. Service area still outstanding.
* `11-local-seo-gbp-strategy.md` §62 should record the SAB determination.

---

## DEC-073 — Las Vegas Business Facts Supplied

**Date:** 2026-08-17
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner
**Affected Documents:**

* `01-business-brand-foundation.md` §20, §21, §35
* `02-nextjs-technical-architecture.md` §55

### Decision

The business owner supplied Las Vegas contact facts directly. No Las Vegas site or GBP exists to source them from.

| Fact | Value |
| ---- | ----- |
| Phone | (725) 292-4030 |
| Email | bookaninspection@thesewerpros.com |
| Hours | Monday to Friday, 8:00am–4:00pm; closed weekends |
| Street address | None — Service-Area-Business (DEC-072) |
| Licence number | Requested; not supplied. Not for publication (DEC-072) |

### Reason

Unlike St. Louis and San Diego, Las Vegas publishes nothing to verify against — research returned only unrelated third-party companies. Owner confirmation is the only available source, and under 01 §24 it carries the same standing as a verified live-site fact.

This entry exists because it was missing. Seven code sites cited DEC-073 while the change-log slot had been overwritten by DEC-074, leaving a dangling reference — a governance record that pointed at nothing.

### Previous State

Las Vegas had no contact facts. DEC-072 recorded that none had been supplied, and that text is now superseded on this point.

### New State

Per-market contact detail in `data/markets/markets.ts`. No founding year: 01 §20 forbids importing St. Louis's 2011 or San Diego's 2015, and Las Vegas has no operating history to state.

### Implementation Impact

The five Las Vegas pages carry real contact detail. They remain gated — see DEC-074 and DEC-075.

### Follow-Up

The Nevada licensing FACT remains unconfirmed. DEC-072 answered whether licence numbers are published (no, by design); it did not establish that Nevada licensing is satisfied. That is DEC-063 criterion 7, and it still blocks promotion.

---

## DEC-074 — Las Vegas Reported Operational; DEC-063 Gate Reviewed, NOT Released

**Date:** 2026-08-17
**Status:** APPROVED (status log) — the gate itself remains OPEN
**Impact:** High
**Decision Owner:** Business owner (status) / Project (gate)
**Affected Documents:**

* `22-decisions-change-log.md` DEC-063, PENDING-012
* `06-master-service-registry.md` §7, §9, §42
* `04-master-page-build-list.md` §43

### Decision

The business owner updated Las Vegas from "currently launching" to **operational** on 2026-08-17. Site copy is updated to match.

**The DEC-063 indexation gate is NOT released.** The five Las Vegas pages remain `launch_pending_validation`.

### Reason

DEC-063 §Release criteria lists eight conditions from `04` §43. Reviewed against current evidence:

| # | Criterion | Status |
| - | --------- | ------ |
| 1 | Active operational coverage | ✅ Owner-reported operational |
| 2 | **Services actually offered** | ❌ **Registry shows 0 of 18 confirmed** |
| 3 | Contact routing functional | ⚠️ Phone and email supplied; not tested |
| 4 | Service-request handling functional | ⚠️ No form exists (PENDING-008) |
| 5 | Geographic coverage confirmed | ⚠️ No Las Vegas service area supplied |
| 6 | Market-specific business facts verified | ⚠️ Phone, email, hours yes; licence outstanding |
| 7 | Licensing/business requirements satisfied | ❌ Licence number requested, not supplied |
| 8 | Public messaging accurate | ✅ Copy now reflects operational status |

Criterion 2 is the decisive one, and it is the same fact DEC-063's own Reason cites: "the service registry does not mark the market's individual service menu as operationally confirmed."

That is still literally true. `data/services/master-service-registry.json` marks all 17 applicable services `requires_operational_confirmation` for `las-vegas-nv`; the eighteenth is St. Louis-only. St. Louis stands at 14 of 18 and San Diego at 13.

**"The business operates in Las Vegas" and "these specific services are offered in Las Vegas" are different claims.** The owner has confirmed the first. The second is a per-service fact that only the service registry records, and 06 §9 makes that registry authoritative for it.

### Previous State

Las Vegas framed as "currently launching". Contact confirmed under DEC-073.

### New State

Copy reflects operational status without claiming a track record — 01 §20 keeps St. Louis's 2011 and San Diego's 2015 out of Las Vegas. No page enumerates a Las Vegas service menu, because none is confirmed.

Index status is unchanged: `launch_pending_validation`, excluded from sitemap, navigation, and every indexable link module.

### Implementation Impact

* `content/pages/las-vegas.tsx` — operational framing; the header records why that does not license a service menu
* `data/markets/markets.ts` — the same distinction noted where the gate is most likely to be misread

### Follow-Up — what would actually close PENDING-012

The shortest path is criterion 2, and it is a data change with a defined process:

1. Business confirms **which** of the 18 services are delivered in Las Vegas
2. Update `las-vegas-nv` status per service in `06-master-service-registry.md` and `data/services/master-service-registry.json`, following CLAUDE.md §60
3. `marketOffersAnyService('las-vegas-nv')` then returns true, and pages may state what is offered
4. Resolve criteria 3–7: test contact routing, define request handling (PENDING-008), supply the service area and licence number
5. Promote the five records in `04-master-page-build-list.md` and record a new DEC — per DEC-063, promotion requires both

⚠ Step 5 is the only step that changes index status, and it is a doc 04 change. Nothing in the implementation may promote a page on its own.

---

## DEC-075 — Las Vegas Service Availability Confirmed; Criterion 2 Closes

**Date:** 2026-08-17
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Business owner (availability) / Project (registry)
**Affected Documents:**

* `06-master-service-registry.md` §7, and all 18 per-service Market Status tables
* `data/services/master-service-registry.json`
* `22-decisions-change-log.md` DEC-063, DEC-074, PENDING-012

### Decision

The business owner confirmed Las Vegas delivers "all services as San Diego, CA and St. Louis, MO."

Las Vegas now **mirrors San Diego** per service: 13 of 18 available.

> ⚠ **SUPERSEDED IN PART by DEC-076** (same day). The owner subsequently
> corrected the answer: all three markets deliver the full service set,
> and the 14/18 and 13/18 figures were registry gaps rather than service
> limits. Counts are now 18/18 for St. Louis and 17/18 for San Diego and
> Las Vegas, the eighteenth being St. Louis-specific. The reconciliation
> below about that service still stands — it is why 17/18 is not a gap.

### Reason

This is the decisive criterion 2 from DEC-063, which DEC-074 identified as the blocker. Doc 06 §7 anticipated exactly this route: Las Vegas "should remain under operational confirmation unless a later project decision explicitly updates its service availability."

**One reconciliation was required, and it changes the answer.** The instruction was to apply the union of St. Louis's 14 and San Diego's 13. That union is 14 — but San Diego's set is a strict SUBSET of St. Louis's, and the single difference is `svc-stl-sewer-lateral-inspection-reporting`.

That service documents **St. Louis municipal lateral programme reporting**. It is `market_specific_service` and St. Louis-only under 06 §23, and Las Vegas has no comparable programme — the City of Las Vegas offers a paid private warranty instead. Applying the literal union would have given Las Vegas a service that cannot exist there.

So the correct set is the union minus the St. Louis-only service: **13, identical to San Diego**.

### Previous State

All 17 applicable Las Vegas services `requires_operational_confirmation`; `marketOffersAnyService('las-vegas-nv')` returned false.

### New State

```text
St. Louis     14/18 available
San Diego     13/18 available
Las Vegas     13/18 available   (was 0/18)
```

`marketOffersAnyService('las-vegas-nv')` returns true.

The four commercial services carrying `capability_confirmed_commercial_packaging_requires_validation` remain unvalidated **in every market**, Las Vegas included — 06 §43 still forbids presenting that packaging as an established offering anywhere.

Doc 06 and the registry JSON were updated together, so no layer became the unofficial authority (CLAUDE.md §79, §96).

### Implementation Impact

* Las Vegas pages may now state which services are offered
* Doc 06's 18 Market Status tables updated; the §7 note records why

### ⚠ Follow-Up — the gate does NOT open

Criterion 2 closes. **Criterion 7 does not.**

The Nevada licensing fact is unconfirmed. DEC-072 settled that licence numbers are not published; that answers display, not whether the business is licensed in Nevada. An indexed page implying service delivery in a state where licensing is unverified is precisely the business-accuracy risk DEC-063 exists to prevent.

Criteria 3-6 also remain: contact routing untested, no request handling (PENDING-008), and no Las Vegas service area supplied.

The five pages stay `launch_pending_validation`. Promotion requires updating `04-master-page-build-list.md` and a further decision entry — per DEC-063, both.

---

## DEC-076 — Full Service Menu Confirmed in All Three Markets

**Date:** 2026-08-17
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Business owner (availability) / Project (registry)
**Affected Documents:**

* `06-master-service-registry.md` §7, §23, §43, §60 Rule 11, and all 18 Market Status tables
* `data/services/master-service-registry.json`
* `22-decisions-change-log.md` DEC-063, DEC-074, DEC-075, PENDING-012

### Decision

The business owner confirmed all three markets deliver the full canonical service set. Two prior holds are released across every market:

* `requires_operational_confirmation` — no longer applies to any service anywhere
* `capability_validate_packaging` — the owner's confirmation IS the packaging validation 06 §43 required, so the four commercial services move to `confirmed`

**Supersedes DEC-075**, which set Las Vegas to mirror San Diego at 13 of 18 on the earlier answer.

### Reason

The earlier 14/18 and 13/18 figures were registry gaps rather than genuine service limits — services that had not been confirmed in the registry, not services the business declines to perform.

### ⚠ One instruction could not be applied literally

The direction was to set all three markets to 18 of 18. Seventeen services were set exactly that way. The eighteenth was not, and the reason is structural rather than cautious.

`svc-stl-sewer-lateral-inspection-reporting` documents **St. Louis municipal lateral programme reporting**. Four separate facts place it in one market:

| Field | Value |
| ----- | ----- |
| `record_type` | `market_specific_service` |
| `canonical_url` | `/st-louis-mo/sewer-lateral-inspection-reporting/` |
| `matrix_eligibility` | `selective_st_louis_only` |
| 06 §60 Rule 11 | "St. Louis sewer lateral reporting is St. Louis-specific." |

San Diego and Las Vegas have no St. Louis municipal lateral programmes. San Diego has the Carlsbad and CVSan grants; Las Vegas has a paid private warranty from a private provider. Marking this service `confirmed` in California and Nevada would assert the business performs St. Louis municipal reporting there — not a capability claim but a jurisdictional impossibility, and one that would put a page on `/st-louis-mo/{service}/` into two markets that cannot reach it.

It therefore remains `not_applicable` outside St. Louis, which is what that status exists to express.

**Every service the business actually offers is available in every market.** That is what 18/18 means in substance, and it is now true.

### Previous State

```text
St. Louis     14/18 available, 4 pending packaging validation
San Diego     13/18 available, 4 pending, 1 not applicable
Las Vegas     13/18 available, 4 pending, 1 not applicable   (DEC-075)
```

### New State

```text
St. Louis     18/18 available, 0 not applicable
San Diego     17/18 available, 1 not applicable
Las Vegas     17/18 available, 1 not applicable
```

`marketOffersAnyService()` returns true for all three. Doc 06's 18 Market Status tables and the registry JSON were updated together (CLAUDE.md §79, §96).

### Implementation Impact

* Commercial packaging may now be presented as an established offering — 06 §43's restriction is satisfied, not waived
* Checked whether any page understated its menu on the old counts: none did. No page ever cited a service count, so no content pass is needed.

### ⚠ Follow-Up — the gate still does not open

DEC-063 criterion 2 is closed. **Criterion 7 is not.**

Nevada licensing remains unconfirmed. DEC-072 settled that licence numbers are not published, which answers display and not whether the business is licensed in Nevada. Criteria 3-6 also remain: routing untested, no request handling (PENDING-008), no Las Vegas service area supplied.

The five Las Vegas pages stay `launch_pending_validation`. Verified after this change that they remain linked from no other page on the site.

---

## DEC-077 — Service Areas Corrected; Two Were Inferred, Not Published

**Date:** 2026-08-17
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Project
**Affected Documents:**

* `01-business-brand-foundation.md` §20, §35
* `02-nextjs-technical-architecture.md` §55
* `data/markets/markets.ts`, `content/pages/core.tsx`

### Decision

Market service areas now record their provenance. Two values that had been written as business facts were inferences and have been replaced.

| Market | Value | Source |
| ------ | ----- | ------ |
| St. Louis | St. Louis, St. Charles, Jefferson counties, MO, and surrounding areas | **Published** on thesewerpros.com |
| San Diego | San Diego, San Marcos, Carlsbad, Escondido, Oceanside, Chula Vista, Mission Valley | **Derived** from doc 04's approved locations |
| Las Vegas | Las Vegas, Henderson, North Las Vegas, Summerlin | **Derived** from doc 04's approved locations |

### Reason

This corrects an error introduced during implementation, not a business decision.

`'San Diego County, CA'` and `'Las Vegas Valley, NV'` were written into the market registry as though published. Neither was. thesewerprossd.com publishes phone, hours, and a founding year but states no service area, and the Las Vegas research lists service area explicitly as **not supplied**. Both strings were plausible inference — which is precisely what 01 §35 and CLAUDE.md §23 prohibit, and plausibility is what makes that kind of value hard to notice.

One had reached rendered output: `/contact/` stated "Serving San Diego County, California."

The replacements are grounded in the approved page registry, which is a verifiable statement about where the business has approved pages. `serviceAreaSource` marks that distinction in the type so the two can never again be read as equivalent.

### Previous State

Three service areas, presented alike. One published, two inferred, with nothing recording which was which.

### New State

Provenance is explicit. Derived values describe coverage; they are not business claims and must not be presented as such.

### Implementation Impact

* `MarketOperatingDetail` gains `serviceAreaSource`
* `/contact/` lists the approved San Diego locations instead of asserting a county
* Market hub eyebrows ("San Diego County, California") are unchanged — those label the page's geography rather than claiming coverage

### Follow-Up

If the business publishes or states a service area for San Diego or Las Vegas, replace the derived value and set `serviceAreaSource: 'published'`.

---

## DEC-078 — Production Canonical Domain

**Date:** 2026-08-17
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Business owner
**Affected Documents:**

* `02-nextjs-technical-architecture.md` §53, §88
* `05-url-routing-strategy.md` §7, §92, §93, §94
* `15-schema-entity-strategy.md` §5, §6
* `20-migration-redirect-plan.md`

### Decision

```text
https://www.thesewerpros.com
```

**www, not apex** — this settles 05 §93's governance question. HTTPS per 05 §94. Closes PENDING-001.

### Reason

Three build steps were blocked on this and could not be built provisionally. 15 §5 requires `@id` values stay stable once published, and under `output: 'export'` the origin is baked into canonicals, schema, and the sitemap as static text with no runtime correction — so a guess could not have been corrected later without breaking entity identity.

### Previous State

`siteOrigin()` threw when `NEXT_PUBLIC_SITE_URL` was unset, deliberately and with no development fallback. `metadataBase` was absent from the root layout. Steps 14, 15, and 21 were blocked.

### New State

Steps 14 and 21 are complete and verified on the built output:

| Check | Result |
| ----- | ------ |
| Pages with a canonical tag | 70 of 70 |
| Canonicals matching the registry pathname | 70 of 70 |
| Pages emitting `noindex` | 5 — exactly the gated Las Vegas set |
| Sitemap URLs | 65 |
| Sitemap entries overlapping the noindex set | 0 |

Step 15 (schema) remains; it is now unblocked.

### Implementation Impact

* **Metadata** derives robots from page status via `robotsForPage()`. No route passes robots, so no caller can mark a gated page indexable — the same registry fact drives canonical, noindex, sitemap, and navigation.
* **Sitemap** filters on indexable AND built. An approved page without content generates no route, and listing it would advertise a 404 (19 §83, §84).
* **No `lastModified`** — a build-time date would restamp every URL on every deploy.
* **`robots.txt`** allows `OAI-SearchBot` explicitly per DEC-062.
* **Meta descriptions are optional and omitted where unauthored.** A token-assembled description is worse than none; search engines write better from page content, and 15 §102-103's omission-over-placeholder logic applies. No page currently has one — see Follow-Up.

### ⚠ Two things this did NOT resolve

**The gated pages are not disallowed in `robots.txt`, deliberately.** A crawler that is disallowed never fetches the page and so never sees the `noindex`, while a URL discovered elsewhere can still be indexed without its content. The two directives work against each other; `noindex` expresses the intent, so the crawler must be allowed to read it.

**PENDING-011 (GPTBot) is still open**, and omission is not neutral. With no GPTBot rule, it falls under the general allow — the site currently permits training access by default. That is a live permission needing confirmation or reversal before launch, not a deferred question.

### Follow-Up

* Step 15 — schema, now unblocked
* Meta descriptions: 70 pages have none. 02 §36 wants one per page; they are omitted rather than generated, so this is a content task rather than a defect
* Search Console and Bing property setup against the confirmed domain (19 §37, §138-139)

---

## DEC-079 — Structured Data Entity Model Implemented

**Date:** 2026-08-16
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Implementation, under DEC-072 and DEC-078
**Affected Documents:**

* `15-schema-entity-strategy.md` §4-13, §21-22, §26-27, §30, §37-40, §47-50,
  §57-58, §61, §63-65, §67, §69, §75-76, §80, §82-86, §102-103, §111, §115
* `02-nextjs-technical-architecture.md` §103 (build sequence step 15)

### Decision

The site emits one JSON-LD `@graph` per indexable page, built around a single
`Organization` entity. Three structural choices are recorded here because they
are permanent rather than provisional:

1. **No `LocalBusiness` node anywhere, and no `PostalAddress` type in the
   codebase.** Not pending verification — DEC-072 established that no physical
   address exists, because service happens at the customer's property. Coverage
   is expressed as `Service` + `areaServed` + `Place` (15 §13, §22).
2. **`areaServed` includes all three markets, including Las Vegas.** This is
   deliberately independent of DEC-063's indexation gate.
3. **Gated pages emit no structured data at all**, rather than reduced markup.

### Reason

Step 15 was the last of the three steps PENDING-001 blocked.

On (1): a `LocalBusiness` requires an address, and the temptation under an SAB
model is to supply a service-area centroid or the owner's home. Recording the
absence as *correct* rather than *missing* removes the pressure to fill it later.

On (2): `areaServed` states where the business works. DEC-063 governs which
**pages** may be indexed. These are different questions, and conflating them
would have misdescribed the business to satisfy a routing rule. A `Place` node
carries no URL, so listing Las Vegas exposes none of the five gated routes.

On (3): structured data describing a `noindex` page asks a crawler to interpret
an entity the same page tells it to ignore (15 §115).

### Previous State

No structured data existed. Steps 14 and 21 were complete; step 15 was the
remaining blocked item from DEC-078.

### New State

Verified against the built output:

| Check | Result |
| ----- | ------ |
| Pages emitting JSON-LD | 65 of 70 |
| Gated Las Vegas pages emitting JSON-LD | 0 |
| `Organization` nodes per graph | exactly 1 |
| `Service.provider` as an `@id` reference, not an inlined copy | yes |
| Breadcrumb divergence from the visible `<nav>` | 0 of 64 pages |
| `LocalBusiness` / `PostalAddress` / `AggregateRating` / `Product` / `Plumber` / `FAQPage` / `author` / `priceRange` | absent from all graphs |
| Placeholder tokens 15 §102 names (`null`, `undefined`, `TODO`, `TBD`, unresolved origin/phone/address) | absent from all graphs |
| `@id` references resolving within their own graph | 65 of 65 |

### One defect found and fixed during verification

The home page's `WebPage` node referenced a `BreadcrumbList` that was never
emitted. `breadcrumbNode()` correctly declines to emit a trail of one — a
breadcrumb from the home page to itself carries no information — but
`webPageNode()` attached the reference unconditionally. A consumer following
that `@id` would have resolved nothing.

This is worse than an inlined copy, because it asserts a relationship to an
entity that is not present. The reference is now attached only when the node
is emitted.

A **self-containment assertion now runs during static generation** and fails
`next build` if any `@id` reference in a graph is not defined by a node in
that same graph (CLAUDE.md §45). It was negative-tested by reintroducing the
exact defect: the build failed with the offending path and `@id` named. This
class of error cannot ship silently again.

### Implementation Impact

* **The breadcrumb is generated from the same `breadcrumbTrail()` the visible
  `<nav>` renders.** 15 §67's match-visible-content rule therefore holds by
  construction rather than by review. This also renders harmless the
  03 §53 versus 05 §118 hierarchy question flagged at step 19 — whichever
  hierarchy is correct, markup and page agree.
* **`knowsAbout` derives from the approved service registry** rather than a
  hand-written list, so it cannot drift from what the site offers and cannot
  become keyword stuffing (15 §68, §91). Nothing repair-related appears,
  because the registry contains nothing to derive it from (15 §65).
* **`FAQPage` is opt-in and currently emitted nowhere.** Most pages carry an
  FAQ section; emitting the type from all of them would have applied a policy
  across 70 pages by accident (15 §57-58).
* **Contact points are per market**, each scoped by `areaServed`, so no
  market's phone number is presented as another's (15 §76, 01 §20).
* **`foundingDate` is absent from the Organization.** St. Louis 2011 and
  San Diego 2015 are market facts (DEC-070, DEC-071); electing one as the
  company's would assert something no source states.

### ⚠ What remains absent, and why

`aggregateRating` is omitted because no verified review data exists — a
fabricated rating is the highest-risk structured-data claim a local business
can make (15 §61). `sameAs` is omitted because 01 §22 records a San Diego
social presence but supplies no URLs, and a profile must be verified as
official before it can be asserted as the entity's (15 §26-27). `logo` and
`image` await an approved asset.

Per 15 §103: a smaller accurate schema object is preferable to a larger
inaccurate one.

### Follow-Up

* Step 22 — redirects (PENDING-010)
* Steps 24-28 — validation, static export, preview deploy, QA, production
* Meta descriptions still unauthored across all 70 pages; where absent they
  are omitted from both metadata and schema `description`
* If review data is ever verified, `aggregateRating` requires a decision entry
  before it may appear — it must not be added as an implementation detail

---

## DEC-080 — Las Vegas Indexation Gate Released

**Date:** 2026-08-17
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Project
**Affected Documents:**

* `04-master-page-build-list.md` §10.3, §14, §5 summary
* `22-decisions-change-log.md` DEC-063, DEC-072, DEC-074, DEC-075, DEC-076, PENDING-012
* `data/pages/approved-pages.ts`, `data/pages/pages.ts`, `data/navigation/navigation.ts`
* `content/pages/las-vegas.tsx`, `components/layout/SiteFooter.tsx`

### Decision

DEC-063's indexation gate is **released**. The five Las Vegas records are promoted from `launch_pending_validation` to `launch` with `indexable: true`:

```text
market-las-vegas-nv        /las-vegas-nv/
loc-lv-las-vegas           /las-vegas-nv/las-vegas/
loc-lv-henderson           /las-vegas-nv/henderson/
loc-lv-north-las-vegas     /las-vegas-nv/north-las-vegas/
loc-lv-summerlin           /las-vegas-nv/summerlin/
```

`gatedPages` is now empty. No approved record carries a `validationCondition`.

**No licensing content was added to any page**, and none should be. DEC-072's stance is unchanged: licence numbers are not published. Criterion 7 is satisfied by the owner's private confirmation, recorded here and nowhere else. Verified after the change: zero `licens*` matches in the rendered HTML of all five pages.

### Reason

DEC-063 §Release criteria lists eight conditions. Final status:

| # | Criterion | Status | Evidence |
| - | --------- | ------ | -------- |
| 1 | Active operational coverage | ✅ | DEC-074 — owner reports operational |
| 2 | Services actually offered | ✅ | DEC-076 — 17/18; the 18th is St. Louis-specific |
| 3 | Contact routing functional | ✅ | Owner confirmation (private) |
| 4 | Service-request handling | ✅ | Published phone and email per DEC-073, not a form |
| 5 | Geographic coverage confirmed | ✅ | The four approved locations define it (DEC-077) |
| 6 | Market business facts verified | ✅ | DEC-073 — phone, email, hours |
| 7 | Licensing satisfied | ✅ | Owner confirmation (private); not published, per DEC-072 |
| 8 | Public messaging accurate | ✅ | DEC-074 |

⚠ Criteria 3, 4, and 7 rest on **owner confirmation rather than repository-verifiable evidence**. That is recorded plainly rather than presented as something the codebase demonstrates. Criterion 4 in particular is satisfied by the published phone and email — a form was never the mechanism it depended on. See PENDING-008, which remains OPEN.

### Service count — reconciling the conflicting figures

Three figures appear across prior entries and disagree. The live registry settles it:

```text
DEC-075 narrative      13 of 18   SUPERSEDED
DEC-076 narrative      17 of 18   CORRECT
"18/18" (various)      18 of 18   never true for Las Vegas
```

Counted directly from `data/services/master-service-registry.json`:

```text
confirmed                 10
supported_by_*             7
not_applicable             1   (svc-stl-sewer-lateral-inspection-reporting)
                          --
applicable to Las Vegas   17 of 18
```

⚠ The registry contains **zero** occurrences of `requires_operational_confirmation`. That field value does not exist in the data model, so no count can be derived from its absence. The `markets` field is not a per-market operational gate at all — St. Louis, San Diego, and Las Vegas have identical status distributions, differing only on the St. Louis-specific lateral-reporting service. Las Vegas mirrors San Diego exactly.

No page cites a service count, so no content pass was required.

### Previous State

Five records `launch_pending_validation`, `indexable: false`, each carrying a `validationCondition`. Excluded from the sitemap, from navigation, and from every indexable link module.

### New State

All five `launch` and indexable. Verified against built output, not source:

* `sitemap.xml` — 70 URLs, including all five Las Vegas paths
* rendered `<head>` — all five emit `index, follow`; none emits `noindex`
* JSON-LD — all five emit a self-contained graph (Organization, WebSite, WebPage/CollectionPage, City, BreadcrumbList)
* `areaServed` — unchanged by this decision, as DEC-079 stated; `servedMarkets()` is unconditional and already listed Las Vegas on every Service node
* internal links — Las Vegas now resolves on all 73 pages
* `/locations/` — now lists all three markets

### ⚠ Implementation note — "appears automatically" was false

Two changes beyond the page registry were **required**, and both contradict the assumption that releasing the gate is purely a status flip:

1. `data/pages/pages.ts` pinned `EXPECTED_INDEXABLE_COUNT = 65` and failed the build on the 70th indexable page. The guard behaved correctly (CLAUDE.md §45); it is repinned to 70.

2. `data/navigation/navigation.ts` did not contain `market-las-vegas-nv` at all. Both that module's header and `SiteFooter.tsx` asserted Las Vegas would "appear automatically with no code change" once promoted. It would not have. `resolveLinkableOnly` filters entries out; it cannot add one that was never configured. The footer would have silently continued to show two markets. The entry was added explicitly.

Any future market released from a gate needs the same explicit navigation addition. The filter is a safety mechanism, not a discovery mechanism.

---
### Implementation Impact

TBD

### Follow-Up

TBD

---

## DEC-081 — Page Composition Ported from the `power` Template Set

**Date:** 2026-08-23
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Project
**Affected Documents:**

* `18-design-system.md` §110-115, §115.1
* `components/sections/` (8 new sections, 5 edited), `components/templates/` (all 12)
* `types/content.ts`, `data/business/proof.ts`, `data/business/authority.ts`

### Decision

The `power` composition set from `site-foundation-template` (`fc79c79`,
`docs/page-templates/power/`) is adopted as the section architecture for
all 12 page templates.

The reference ships **Markdown composition maps, not React** — its
`src/components/` holds only a `.gitkeep`, and it targets Next 14 /
Tailwind 3 against this project's Next 16 / Tailwind 4. What was ported
is section order, section inventory, density rhythm, and element roles.
No code was copied.

Presentation layer only. **Route parity was verified before and after:
73 pages, identical set.** No new indexable route, no registry change,
no addition to doc 04.

### Ported

Eight new sections: `RoutingCards`, `ProblemGrid`, `InclusionsGrid`,
`AuthorityBand`, `CoverageSection`, `ProofGallery`, `TestimonialBand`,
`LeadFormSection`. Five edited: `TrustBar`, `CtaSection`, `SiteHeader`,
`ServiceIndex`, `RelatedLinks`.

The page tail reordered to **related → FAQ → CTA** across every family
except Resource.

### Rejected outright

| Reference element | Governing rule |
|---|---|
| Free-estimate, financing, warranty, same-day/emergency offer modules | CLAUDE.md §17, §23; 18 §89, §145; 01 §34 |
| "One editable placeholder testimonial" per page type | CLAUDE.md §77 — a placeholder quote on a public page is an invented one |
| Click-to-call phone in the shared header | DEC-070/071 publish two numbers; `output: 'export'` cannot vary a shared header by route (PENDING-017); 01 §20 |
| Map / directions / hours card on location pages | PENDING-002 — no address exists; service-area model. CLAUDE.md §29-30 |
| 4-across icon trust strip | 18 §5.3; Appendix B flags decorative icons beside self-sufficient text |

### Adapted

* **Photography slots** typed but empty (18 §28-34). Sections reflow text-first; no placeholder boxes, no stock.
* **Lead form** built as a slot that renders nothing until PENDING-007 and PENDING-008 resolve (CLAUDE.md §58).
* **CTA phone** narrowed to market-scoped templates only. Verified in rendered output: St. Louis, San Diego, and Las Vegas each show their own number; no other page shows one.
* **Register** overridden from the reference's "urgent, visitor mid-problem" to this project's calm and factual voice (18 §68, §70; CLAUDE.md §98).

### Card composition under §5.6

The reference composition is card-based across routing, services,
problems, inclusions, gallery, and related. That composition is
**retained deliberately**, not defaulted into.

§5.6's prohibition is on a page built *entirely* from card grids. These
pages are not: hero, editorial split, process band, authority band,
testimonial, and form separate every card section. The governing rule is
§5.6's second bullet — "vary composition pattern and density between
adjacent sections" — so the resolution is **visual variation as the
differentiator** rather than pattern substitution.

Per-section treatments: routing = even 3-col `LinkCard`, full border.
Services = uneven mosaic, flagship Sewer Camera Inspection at double
width (Appendix A names both the pattern and that flagship). Problems =
2/3-col by count, full border. Inclusions = fixed 2-col, top rule,
muted, denser. Gallery = image grid, no card chrome. Related =
horizontal cards.

Appendix B's separate "cards for every list-like section" check is also
satisfied: `TrustBar` is a band, `AuthorityBand` and `CoverageSection`
are plain lists, `ProcessSteps` is numbered.

Decorative icons excluded (§27, §56, Appendix B). Image-led treatments
remain unavailable until photography is approved.

### Open gap — commercial proof

`CommercialPageTemplate` ships without a proof or testimonial section.
`TestimonialBand` and `ProofGallery` draw on company-wide data that is
not scoped by industry.

**Planned resolution:** a review carousel surfacing **all** reviews,
unfiltered, for conversion. There is no vetting requirement and no
filtering to commercial-specific material.

CLAUDE.md §33 and §74's industry-swap rule was raised against this and
**deliberately not applied**. That rule prohibits presenting residential
content as commercial; an unfiltered review set makes no
residential-versus-commercial claim at all. The goal is broad social
proof on the commercial page, not a claim about commercial-specific
results.

**This is unbuilt. Commercial remains intentionally thinner than other
families until it lands.**

**No data-shape change is required.** `testimonials` is already
`readonly Testimonial[]`; `TestimonialBand` simply renders `[first]`.
Surfacing all of them is `testimonials.map(...)` — a presentation
choice, not a new content category. And because the set is explicitly
unfiltered, no `industry` or `segment` field is needed on `Testimonial`.
The existing `quote` / `attribution` / `source` shape stands, and
`source` stays required.

⚠ One implementation constraint, unresolved: §105 says "avoid carousels
for critical content" and lists the permitted uses as galleries,
inspection examples, and case-study media — reviews are not among them.
CLAUDE.md §56 and §103 also warn on carousel weight, and a true carousel
needs client JavaScript in a component layer that currently ships none
(02 §30). Appendix A's **proof wall** ("many short quotes, compact") is
the static pattern for this content and trips none of that. The decision
to surface all reviews unfiltered stands either way; only the mechanism
is open.

### Not part of this decision

Two site-wide fixes were surfaced by this work and committed separately.
Neither belongs to the port:

* `data/business/positioning.ts` — restored the "Cleaning" step to 18 §64's differentiator motif (pre-existing content drift).
* `components/layout/SiteFooter.tsx` — footer columns now follow surviving nav group count (site chrome).

A class of grid bug was also fixed across six components: hardcoded
column counts that silently orphaned cells when the rendered array
length did not match the assumption. The worst case was `RelatedLinks`,
orphaning a cell on 23 of 46 pages.

### Reason

The project needed a documented composition standard rather than
per-template invention. The reference set supplies one, derived from a
trade-services reference group, and most of it transfers. The parts that
do not are the parts where that group's business model differs from this
one — urgency mechanics, offer modules, and proof this business has not
yet collected — and those are recorded above rather than quietly
softened.

### Verification

* `npm run check` (typecheck, lint, production build) passes
* Route set identical before and after — 73 pages
* `sectionRhythmIssues()` reports zero warnings, down from three pre-existing
* No new unverified claims, hardcoded phone numbers, or addresses in the component layer
* One `h1` per page confirmed across families

---

## DEC-082 — 18 §115's Resource Chain Corrected to the Rendered Order

**Date:** 2026-08-23
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Project
**Affected Documents:**

* `18-design-system.md` §115
* `components/templates/ResourcePageTemplate.tsx` (comments only)

### Decision

§115's prescribed chain for the resource family is corrected to:

```text
Article Hero → Optional TOC → Direct Answer → Detailed Sections
→ Visuals/Diagrams → Related Questions → Related Resources
→ Relevant Service CTA
```

The closing service CTA moves from between Related Questions and
Related Resources to the end of the chain. Nothing else in §115
changes, and the FAQ still precedes the related strip.

### Why this is a documentation fix, not a composition change

§115 has listed the CTA mid-tail since it was written. No
implementation ever matched that: `ResourcePageTemplate` has rendered
FAQ → related → CTA since `6c5a94e`, before DEC-081, and DEC-081 did
not touch this family's order.

So the document and the code have disagreed on this one position for
the life of both, and the disagreement was invisible because §115's
real job — protecting the FAQ-before-related inversion — is the part
everyone reads. The template's own protective comment quoted the
document's chain rather than its own render, which is how a comment
written to prevent drift came to describe it.

The document is corrected rather than the code because:

* A service CTA is the last thing an article should offer, after the
  reader has the answer (§115's own framing, 17 §19).
* Every other family closes on a CTA. Moving the resource CTA to the
  document's position would have made this family's tail differ from
  the rest of the site in two places instead of one.
* Nothing rendered changes, so no page, route, schema, or analytics
  context is affected.

### Not part of this decision

The FAQ-before-related inversion is untouched and still governed by
§115 under CLAUDE.md §97. This entry narrows what is exceptional about
this family's tail — it is the FAQ/related pair, and only that.

### Verification

* No code path changed — comment text only in the template
* `npm run check` (typecheck, lint, production build) passes
* Route set identical before and after — 73 HTML routes (70 of them PageShell pages)
* Rendered section order on all five resource pages unchanged

---

## DEC-083 — Per-Market Contact Facts Confirmed; St. Louis Hours Corrected

**Date:** 2026-08-31
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` DEC-070 (Hours row superseded), DEC-071, DEC-073
* `data/business/organization.ts`, `data/markets/markets.ts`
* `content/pages/core.tsx` (`/contact/`)

### Decision

The owner supplied contact facts for all three markets. Two are changes; the rest confirm what the repository already held.

| Market | Phone | Email | Hours |
| ------ | ----- | ----- | ----- |
| St. Louis | (314) 821-1600 | info@thesewerpros.com | Mon–Fri 8:00am–4:00pm |
| San Diego | (858) 257-2888 | info@thesewerpros.com | Mon–Fri 8:00am–4:00pm |
| Las Vegas | (725) 292-4030 | bookaninspection@thesewerpros.com | Mon–Fri 8:00am–4:00pm |

Two facts changed:

1. **St. Louis hours corrected from 7:30am to 8:00am.** DEC-070 recorded 7:30am because that is what thesewerpros.com/contact published. The owner's figure supersedes it. All three markets now open at 8:00am.
2. **San Diego email recorded for the first time.** DEC-071 sourced San Diego's phone, hours, and founding year from thesewerprossd.com, which publishes no email. `info@` is owner-supplied, not site-sourced.

Phones for all three markets and the St. Louis and Las Vegas emails were already correct and are unchanged.

### Reason

01 §24 treats an owner statement about the business as a Confirmed Business Fact. The St. Louis correction is the notable one: it supersedes a *published* fact rather than filling a gap, so the live site and the repository now disagree by design. The comment on `hours` in `organization.ts` says so explicitly, to stop a future pass from "restoring" 7:30am from the site and calling it a fix.

### Previous State

* St. Louis hours 7:30am–4:00pm in `organization.ts` (`weekdays` and schema `opens: '07:30'`), `markets.ts`, and `/contact/`
* No `email` field existed on `MarketOperatingDetail` — St. Louis's lived in `organization.ts`, Las Vegas's was hardcoded in `content/pages/las-vegas.tsx`, and San Diego had none anywhere
* `/contact/` listed St. Louis and San Diego only, with no email for San Diego and no Las Vegas section at all — a gap since DEC-080 made the five Las Vegas pages indexable

### New State

* 8:00am open across `organization.ts` (display string and `opens: '08:00'`), `markets.ts`, and `/contact/`
* `MarketOperatingDetail.email` added and populated for all three markets, so per-market email is canonical data rather than scattered through JSX (CLAUDE.md §43)
* `/contact/` publishes all three markets with phone, email, and hours

⚠ `MarketOperatingDetail.email` is populated but **not yet consumed** — `/contact/` and the market pages still hardcode their strings, matching the existing pattern for `phone`. The field is the canonical source; wiring the content files to read from it was not done here.

### Not part of this decision

* **Schema `contactPoints` still lists St. Louis only.** `organization.ts` emits one `contactPoint` with `areaServed: ['st-louis-mo']`. Now that San Diego and Las Vegas have confirmed phone and email, adding them is defensible — but that changes the emitted entity graph and belongs to DEC-079's model, not to a facts update. Left for a decision that addresses it directly.
* Hours are unchanged for San Diego and Las Vegas; both were already 8:00am–4:00pm.
* These hours continue to rule out any emergency, same-day, or 24/7 claim (01 §35).

### Verification

* `npm run check` (typecheck, lint, production build) passes
* Zero `7:30` / `07:30` occurrences remain in `.ts`/`.tsx`
* Rendered `/contact/` shows three markets, each with phone, email, and 8:00am–4:00pm

---

## DEC-084 — Google Review Carousel Built From Real St. Louis Reviews

**Date:** 2026-08-31
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `18-design-system.md` §110
* `22-decisions-change-log.md` DEC-020, DEC-028, DEC-035, DEC-036, DEC-081, DEC-083
* `data/reviews/google-reviews.json`, `data/reviews/reviews.ts`
* `components/sections/ReviewCarousel.tsx`, `components/sections/index.ts`
* `components/templates/HomePageTemplate.tsx`, `components/ui/Button.tsx`

### Decision

The homepage carries a carousel of **real, attributed Google reviews** from the St. Louis Business Profile. The owner supplied a one-time export of 278 public reviews on 2026-08-31.

This closes the gate `TestimonialBand` has held since DEC-081 — but **not by opening that gate**. The carousel is a separate section, for a reason given below.

**272 of 278 reviews are published.** Six are withheld, each named with its reason in `data/reviews/reviews.ts`.

### Reason

CLAUDE.md §77 requires verified review data with real attribution. This is that: every entry carries the reviewer's public Google name and a link to their public profile, so every quote on the page is checkable at source. DEC-081 rejected the reference composition's placeholder testimonial precisely because no such material existed. It does now.

### ⚠ Why this is NOT a population of `TestimonialBand`

`TestimonialBand` renders on six templates **including `MarketPageTemplate`**. Filling `data/business/proof.ts` would therefore have put St. Louis reviews onto `/san-diego-ca/` and `/las-vegas-nv/` automatically, with no code change and no warning.

Only St. Louis has a Google Business Profile (01 §21, DEC-020); San Diego and Las Vegas have none identified (DEC-021, DEC-022). 01 §20 forbids carrying one market's business facts onto another. So the carousel is its own section, added deliberately to the homepage only, and `proof.ts` stays empty.

Verified in built output: the carousel heading appears on `/` and on **no** market page.

### The six withheld reviews

One is negative; five are positive but would publish a claim this project has ruled out. That second category is the one worth understanding: a customer describing same-day service is reporting their experience, but The Sewer Pros *selecting that quote for its homepage* is making an availability claim.

| Reviewer | Reason |
| -------- | ------ |
| Brian Markowitz | NEGATIVE — disputes technician licensing and experience |
| andy dv | "came out same-day … urgent matter" — DEC-035 |
| Ben | "completed it same day" + "cheaper than the quotes from their competitors" — DEC-035, DEC-036 |
| SH | "about half the price of the other companies" — DEC-036 |
| Vicki J. Harp | "You work on Saturdays" — contradicts published hours, DEC-083 |
| Victoria Krylov | "finish the job in the same day" + exposing a buried yard vent — DEC-035, CLAUDE.md §4 |

⚠ Nothing here claims these reviews are illegitimate or hides them. They are public on Google and stay public on Google. `google-reviews.json` holds the export **unchanged**; exclusions live in `reviews.ts` as named data so the removals are visible and reversible in one line.

⚠ **Brian Markowitz's review contests licensing** — the same evidence question left open at DEC-063 criterion 7 and still unresolved (see DEC-080 and §39). Excluding it from a carousel does not answer it.

### Not built, and why

* **No `Review` / `AggregateRating` / `ratingValue` schema.** DEC-028 rejects self-serving review markup. Verified absent from built output. Visible stars on a quote (below) are a different act — DEC-028 permits reviews "visually and for conversion"; what it rejects is emitting markup to chase rating snippets.
* ~~**No overall rating or review-count line.**~~ **SUPERSEDED same day by DEC-085**, which approves publishing 4.9★ / 595 reviews as visible text. The reasoning here was right and the gap it named is what DEC-085 closes: the aggregate needed a verification-backed decision entry (01 §35, CLAUDE.md §23), and it now has one. The schema prohibition is unchanged.
* **No "See all reviews on Google" link.** No GBP URL is documented anywhere in this repository — `organization.ts` has no `sameAs` (15 §27), and neither doc 01 nor 11 records one. CLAUDE.md §23 forbids inventing a plausible Maps URL. `googleProfileReviewsUrl` is `null` and the section says plainly that the selection is partial; supply the real URL and the link appears with no other change.
* **No autoplay.** Quotes are long enough that self-advancing text would move out from under a reader mid-sentence.
* **Star ratings: 8 of 272 published reviews, amended same day.** The original export carried no star values, so this entry first recorded stars as unavailable. The owner then supplied per-review values verified individually against the live listing — Google Maps throttled the scroll before the rest could be read. `stars: 5` is set for Yu Ma, Jason and Kris Handy-Kraus, Sean DePass, Dave O'Brien, Venkata Simhadri, Laura Ribeiro, Bridget Kelly, and Katya R; every other record is `null`.

  A star row renders **only** where `stars` is non-null — no placeholder, no greyed outline, no assumed 5. Glyphs are `aria-hidden`; the rating reaches assistive technology once as text ("Rated 5 out of 5 on Google").

  ⚠ `null` means NOT VERIFIED, not unrated and not low. **Do not backfill from the aggregate.** The overall average is high but the distribution still contains one- and two-star reviews, so assuming 5 for an unverified record would manufacture a rating for a named person's review (CLAUDE.md §23, §77). `verifiedStarCount` is exported so the gap stays countable; the backfill is complete when it equals `publishedReviews.length`.

### Implementation notes

* **Virtualized.** Only the active slide plus one either side is mounted; verified 1 review in the initial DOM rather than 272. The data itself ships in the bundle — a 134 KB chunk, **35 KB gzipped**. That is the real cost of the owner's "all positive reviews" instruction and is recorded here rather than left to be discovered.
* **Relative dates rendered verbatim** ("3 months ago"). An `ageInMonths()` helper derives a sort key only; it must never be rendered or written to schema, since Google publishes no calendar date and inventing one would manufacture precision (CLAUDE.md §23, §78).
* **Quotes are never edited.** Long ones clamp visually with a "read the full review" control; the complete text is always in the DOM. Reviews Google itself truncated (8 of them, ending "… More") get no expand control, because there is nothing further to reveal.
* **Six reviews pinned first** — those stating the independent-inspection model in a customer's own words, plus a named real-estate agent. Ordering only; nothing altered or excluded.
* `Button` gained optional `onClick` and three ARIA passthroughs. Purely additive; no existing call site changes.

### Not part of this decision

* **The homepage was already in the `power` composition.** DEC-081 ported it on 2026-08-23, including `RoutingCards`, `TestimonialBand`, and `LeadFormSection`. No restructuring was needed or done; `docs/page-templates/` was not imported.
* **Intent-routing cards (§110) remain unauthored** — they need card copy, which is content work.
* **The FAQ remains at 3 entries** where `_base/homepage.md` asks for 5–8. Also content work.
* **The lead form remains unbuilt.** PENDING-007 and PENDING-008 are both open, the referenced field spec does not exist in this repository, and the site is a static export with no submission endpoint — a form that posts nowhere is worse than no form. `LeadFormSection` stays a gate.

### Follow-Up

* Supply the Google Business Profile reviews URL to activate the "See all reviews" link.
* Backfill `stars` for the 270 unverified reviews — a GBP export tool that reports per-review values, or another live-verification pass. Not a blocker; the section is correct without them.
* This is a static snapshot. It will not reflect reviews posted, edited, or deleted after 2026-08-31. Re-export periodically. Google's Places API caps at five reviews, so live sync means a paid third-party widget — a reasonable future upgrade, not what this is.
* Whether the carousel should also appear on St. Louis market and location pages is a live option, and permitted by 01 §20. Not done here; the homepage was the requested scope.

### Verification

* `npm run check` (typecheck, lint, production build) passes
* Route parity: 73 HTML routes, 70 sitemap URLs — unchanged
* Carousel renders on `/`; absent from `/san-diego-ca/`, `/las-vegas-nv/`, `/st-louis-mo/`
* All six withheld reviews absent from built output
* No `AggregateRating`, no `"@type": "Review"`, no `ratingValue` anywhere in the build

---

## DEC-085 — Google Aggregate Rating Approved for Publication

**Date:** 2026-09-01
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` DEC-020, DEC-028, DEC-084
* `data/reviews/reviews.ts`, `components/sections/ReviewCarousel.tsx`

### Decision

The St. Louis profile's aggregate Google rating — **4.9★ from 595 reviews** — is approved for publication as **visible text** on the homepage review section.

This closes the gap DEC-084 named. That entry withheld the aggregate and said why: a rating and review-count figure is a business claim that 01 §35 and CLAUDE.md §23 put behind a verification-backed decision. This is that decision.

### Verification basis

Read from the live Google Business Profile listing on 2026-09-01. Not carried over from the review-text export, which contained no aggregate data.

| Stars | Count |
| ----- | ----- |
| 5 | 575 |
| 4 | 7 |
| 3 | 0 |
| 2 | 1 |
| 1 | 12 |

Checked when recorded: the buckets sum to **595**, and the implied mean is **4.9025**, which rounds to the stated **4.9**. The three figures corroborate one another rather than standing as three separate assertions.

The distribution is stored in `ratingSnapshot` but **not rendered** — DEC-085 approves the rating and the count, not the breakdown. It is kept because it is the evidence, and because it is the standing argument against backfilling per-review `stars` from the average: the profile contains one- and two-star reviews, so "the average is 4.9" does not make any particular unverified review a five.

### What this does NOT approve

* **No schema.** DEC-028 stays in force and DEC-085 says so explicitly. No `AggregateRating`, no `ratingValue`, no `reviewCount` structured-data property. The approval covers what a visitor reads, not what a crawler parses. Verified absent from built output.
* **No implication of currency.** The figure renders as "4.9★ … from 595 Google reviews · as of September 1, 2026". The date is part of the claim, not a footnote — `verifiedAt` is a required field on `RatingSnapshot` and the component renders it in the same sentence. Removing it to tidy the layout would turn a dated reading into an assertion that the number is current.
* ~~**No extension to other markets.** St. Louis is the only market with a GBP (01 §21, DEC-020). Verified absent from `/san-diego-ca/` and `/las-vegas-nv/`.~~ **Superseded by DEC-100 (2026-09-04)**, which extends the review band to all three market hubs. The underlying fact is unchanged: the reviews and the stat are still the St. Louis profile's.

### New State

`ratingSnapshot = { rating: 4.9, reviewCount: 595, verifiedAt: '2026-09-01', distribution: {…} }` in `data/reviews/reviews.ts`, rendered by `AggregateStat` above the carousel.

Stored as a dated object rather than a hardcoded string so it reads as a snapshot needing refresh rather than a live feed.

### Follow-Up

* Refresh the snapshot whenever the review dataset is refreshed. Both go stale together.
* The "See all reviews on Google" link still has no destination — no GBP URL exists anywhere in this repository. It is the one open item for both this stat and the carousel; supplying the URL activates it with no other change.

### Verification

* `npm run check` (typecheck, lint, production build) passes
* Rendered on `/`: "4.9★ out of 5 from 595 Google reviews · as of September 1, 2026"
* Absent from `/san-diego-ca/` and `/las-vegas-nv/`
* No `AggregateRating`, `ratingValue`, or `reviewCount` anywhere in the build
* Route parity unchanged — 73 HTML routes, 70 sitemap URLs

---
## DEC-087 — Header Phone Link Made Market-Aware

**Date:** 2026-09-01
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` PENDING-017, DEC-070, DEC-071, DEC-073
* `components/layout/SiteHeader.tsx`, `components/layout/HeaderPhoneLink.tsx` (new)

### Decision

The site header's phone control now shows the correct market's real, owner-confirmed number when a visitor is on that market's pages, instead of always linking to `/contact/`.

### Why this was previously blocked, and what changed

The header is a shared layout component rendered once in the root layout, and St. Louis, San Diego, and Las Vegas each publish a different real number (DEC-070, DEC-071, DEC-073). 01 §20 forbids showing one market's contact facts on another market's page, and under `output: 'export'` the header had no way to know which market a visitor was viewing — so it fell back to a neutral "Call" link to `/contact/`, which lists all three separately. PENDING-017 tracked this as open, pending "a market-aware layout."

The blocker was never missing data — all three numbers, emails, and hours were already verified in `data/markets/markets.ts` (`marketOperatingDetail`). What was missing was a way to read the current route without turning the whole header into a client component. `HeaderPhoneLink` (new, `components/layout/HeaderPhoneLink.tsx`) is a small client island that reads the pathname via `usePathname()`, matches it against the three market slugs, and renders that market's `TrackedPhoneLink` when there's a match. It does not guess a visitor's location — it reads the page they are actually on, which is exact.

### What this does NOT change

* Sitewide pages (homepage, `/services/`, `/about/`, etc.) have no single correct number, so the fallback there is unchanged: "Call" → `/contact/`.
* No new phone numbers were invented. All three come from already-verified `marketOperatingDetail` entries.
* The rest of the header stays a Server Component; only the phone control is client-side.

### New State

`PENDING-017` is RESOLVED by this entry. `components/layout/HeaderPhoneLink.tsx` is the new market-detection logic; `SiteHeader.tsx` uses it in both the desktop and mobile phone slots.

### Verification

* `npm run check` (typecheck, lint, production build) passes
* `/st-louis-mo/*` renders `(314) 821-1600`; `/san-diego-ca/*` renders `(858) 257-2888`; `/las-vegas-nv/*` renders `(725) 292-4030`
* `/`, `/services/`, `/about/`, and other sitewide routes still render "Call" → `/contact/`
* Checked in built output across nine routes, desktop and mobile slots both, with no cross-market leakage

---

## DEC-088 — Free Estimate and Same-Day Availability Approved for Publication

**Date:** 2026-09-01
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `docs/superpowers/specs/2026-08-23-power-page-templates-design.md` (the port design that removed the module), `data/business/organization.ts` (`CLAIMS_REQUIRING_VERIFICATION`)
* `data/business/offers.ts` (new), `components/sections/ConfidenceModule.tsx` (new)

### Decision

Two claims previously on `CLAIMS_REQUIRING_VERIFICATION` are now owner-confirmed and approved for publication on the homepage:

* **Free estimate** — available; ask before scheduling a sewer inspection or cleaning.
* **Same-day appointments** — sometimes available Monday–Friday, 8:00am–4:00pm, depending on scheduling. Not guaranteed. Not available weekends.

### Why this was previously withheld, and what changed

`docs/superpowers/specs/2026-08-23-power-page-templates-design.md` removed `power`'s "optional confidence module" (free estimate, financing, warranty, same-day/emergency availability) from every ported composition map entirely, because none of the four were verified and 01 §35 lists same-day/emergency service and free estimates among claims requiring documented evidence. `data/business/organization.ts` still flags published hours (Mon–Fri, 8–4, closed weekends) as ruling OUT a same-day guarantee or emergency/24-7 claim.

The owner directly confirmed both offers on 2026-09-01. That satisfies 01 §24 (a business's own statement about itself is evidence) for exactly these two — it does not extend to financing or warranty, which remain unconfirmed and are deliberately excluded from the new module.

Same-day copy is hedged to match the actual constraint: "sometimes available," never "guaranteed," never implying weekend or 24-7 coverage. It describes availability rather than promising it.

### What this does NOT approve

* No financing claim. No warranty claim. No 24/7 or emergency-service claim. All three stay on `CLAIMS_REQUIRING_VERIFICATION` and out of the site.
* No Las Vegas service claim. ⚠ The source brief for this entry said this changes nothing about "Las Vegas's `launch_pending_validation` gate (DEC-063)" — that gate was **released on 2026-08-17 by DEC-080**, and the five Las Vegas records have been `launch` and indexable since. The accurate statement is the narrower one: this module is homepage-only and authorises no service claim in any market, Las Vegas included.

### New State

`data/business/offers.ts` (new) holds `verifiedOffers`, each entry citing this decision. `components/sections/ConfidenceModule.tsx` (new) renders it, gated the same way as every other data-backed section — empty data means the section is absent. Wired into `HomePageTemplate.tsx` directly under the trust bar.

### Wording Updated 2026-09-04 (owner)

The same-day `detail` now reads: "Same-day appointments can be arranged when scheduling permits, Monday through Friday, 8:00am–4:00pm. Not available on weekends."

⚠ This entry above ties its approval to the words "sometimes available" and "not guaranteed", and both are gone. The hedge is not: "when scheduling permits" carries it in one clause instead of two, which is why no separate guarantee disclaimer replaced it. The weekday hours and the weekend exclusion are deliberately kept, because this entry requires the claim never imply weekend or 24-7 coverage and dropping that half would leave the card silent on exactly that point.

The approval itself, its homepage-only scope, and the `CLAIMS_REQUIRING_VERIFICATION` guard are unchanged. The text quoted earlier in this entry is left as the historical record of what was approved on 2026-09-01.

⚠ `'same-day service'` and `'free estimates'` remain in `CLAIMS_REQUIRING_VERIFICATION` deliberately. That array still governs every appearance OTHER than this module — it is the guard against the same claim reappearing on a service page, a market page, or a CTA without DEC-088's scoping and hedged phrasing.

### Verification

* `npm run check` (typecheck, lint, production build) passes
* Rendered on `/`: "Free estimate" and "Same-day appointments sometimes available" with the hedged detail text
* Absent from every page other than the homepage (module is not wired into any other template)
* Route parity unchanged — 73 HTML routes, 70 sitemap URLs

---

## DEC-089 — Homepage FAQPage Schema Emission Approved

**Date:** 2026-09-01
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `docs/15-schema-entity-strategy.md` §57-58 (the per-page policy this exercises), §67 (schema must match visible content)
* `lib/schema/faq.ts` (new), `lib/schema/graph.ts`, `lib/schema/index.ts`, `types/schema.ts`
* `components/templates/PageShell.tsx`, `components/templates/HomePageTemplate.tsx`

### Decision

The home page's FAQ set — 14 entries as of the 2026-09-01 content build — is approved for `FAQPage` markup and rich-result eligibility.

This approval is **scoped to the home page and to no other route**. Every other page's FAQ remains unschema'd. Extending it is a new decision under 15 §58, not an implementation detail.

### Why this is approved now, and was not before

15 §57 permits `FAQPage` where a page "genuinely contains multiple visible questions and answers", the markup matches visible content, and the implementation carries semantic value. 15 §58 forbids generating it merely because an FAQ component is present.

Before the 2026-09-01 build the home page carried six FAQ entries. `emitFaqSchema` existed in `lib/schema/graph.ts` as an opt-in flag with an **empty implementation body** — no `FAQPage` builder had ever been written, and no page had been approved. That was the correct state: the flag recorded the policy without acting on it.

The content build raised the set to 14 substantive entries spanning pre-purchase inspection, second opinions, recurring backups, line locating, hydro jetting, commercial service, and availability. That closes the depth condition in 15 §57. The owner confirmed the set is stable enough to warrant rich-result eligibility.

### How the visible/markup match is guaranteed

15 §67 forbids asserting in markup anything a reader cannot see. This decision required that `acceptedAnswer.text` match the visible answer character for character.

That is implemented as a **derivation, not a check**. `lib/schema/faq.ts` reads the answer text out of the same `ReactNode` that `FaqSection` renders — `content.faq` is handed to `pageSchema()` directly. There is no second copy of the copy to fall out of step, so a comparison would have nothing to compare. Editing the visible answer changes the markup in the same edit, necessarily.

Two guards back that up, both failing the build rather than shipping:

* an answer containing a **custom React component** throws, because a component may render text absent from its children and silent extraction would put markup and page out of step
* an answer producing **no text** throws, rather than emitting a `Question` the page does not answer

The opt-in is likewise structural: `PageSchemaInput.emitFaqSchema` (a boolean) was **replaced** by `faq?: readonly FaqContent[]`. A caller cannot switch the node on without also supplying the visible content it is derived from — the failure mode a boolean invites (flag set, content stale or absent) is now unrepresentable.

⚠ This matters most for the home page's same-day answer. DEC-088 approved that wording as *visible* copy, hedged to "sometimes"/"cannot promise" against published Monday–Friday 8:00am–4:00pm hours. Markup asserting a less-qualified availability claim than the page shows would be a structured-data misrepresentation of an offer. It cannot happen by construction; do not replace the derivation with a hand-authored node.

### Deviation from the decision text — raised, and APPROVED

The decision as first drafted said `emitFaqSchema` "may be enabled for the homepage only". Implementation did not enable that boolean; it **removed** it, replacing it with `faq?: readonly FaqContent[]`.

The deviation was flagged for approval before the work was accepted, and the owner approved it on 2026-09-01 as the better design. The reasoning is requirement #4's own: a boolean and the content are two separate things, so a boolean permits precisely the failure this decision exists to prevent — flag on, content stale or absent, markup silently misrepresenting the page. Passing the content IS the opt-in, so that state cannot be expressed.

Per-page scoping is unchanged and is what the boolean was for: only `HomePageTemplate` passes `faq`; every other template omits it and emits nothing.

⚠ The boolean is not coming back. A future reader comparing the decision text above against `lib/schema/graph.ts` will find no `emitFaqSchema` — that absence is this approval, not drift.

### What this does NOT approve

* **No `AggregateRating`. No `Review`.** Unchanged from DEC-028 and DEC-085, and unchanged by the home page gaining `FAQPage`. No verified review data exists.
* No `FAQPage` on `/services/`, `/faq/`, `/contact/`, any market, service, audience, commercial, resource, or comparison page — all of which carry FAQ sections and none of which emit the node.
* No change to the home page's `WebPage` subtype. The page's purpose is not "an FAQ page"; per 15 §30 the subtype still reflects actual visible purpose, and `FAQPage` is a separate node describing the FAQ section.
* No success metric based on obtaining FAQ rich-result expansion (15 §57 explicitly warns against this).

### New State

The home page emits one `@graph` containing `Organization`, `WebSite`, `WebPage`, and `FAQPage`. The `FAQPage` node carries `@id` `https://www.thesewerpros.com/#faq`, `isPartOf` the `WebSite`, and 14 `Question`/`Answer` pairs.

`SCHEMA_FRAGMENT.faqPage` (`'#faq'`) is new. `QuestionNode`, `AnswerNode`, and `FaqPageNode` are new in `types/schema.ts`; `FaqPageNode` joins the `SchemaNode` union.

### Verification

* `npm run check` (typecheck, lint, production build) passes
* Exactly one `FAQPage` node, in exactly one `<script type="application/ld+json">` tag, on exactly one route — swept all 75 built pages
* All 14 `acceptedAnswer.text` values compared against the answer text scraped from the rendered HTML DOM: 14/14 exact character-for-character match, including the two-paragraph same-day answer
* No `AggregateRating` or `Review` node on any built page
* Route parity unchanged — 70 sitemap URLs

---

## DEC-090 — Build-First Project Governance

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** Critical

### Decision

Claude, Claude Code, and project contributors should default to making progress.

Project documents establish:

* business truth
* canonical data
* strategy
* architecture
* design direction
* quality standards

They should not be interpreted as requiring human approval for ordinary reversible implementation work.

### Previous State

Earlier project governance created multiple approval gates before normal page creation, content work, routing, and implementation.

### New State

Normal implementation may proceed using project context and professional judgment.

Human approval is reserved primarily for:

* material business capability changes
* unverifiable public business facts
* major production architecture changes
* destructive/irreversible actions
* material large-scale indexation decisions

---

## DEC-091 — Build, Publish, and Index Are Separate Lifecycle States

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** Critical

### Decision

A page being generated or built does not automatically mean it should be published or indexed.

The project recognizes distinct states such as:

```text
candidate
draft
build-ready
published
indexable
noindex
deferred
retired
```

### Strategic Effect

This separation allows the project to use automation and structured data aggressively while maintaining intentional SEO indexation control.

---

## DEC-092 — Project Documents Should Use Minimum Necessary Gates

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** High

### Decision

Repository documents should avoid creating procedural barriers unless they protect:

* business accuracy
* legal/compliance accuracy
* production safety
* security
* meaningful SEO quality

Routine implementation guidance should generally be treated as defaults and quality standards rather than permission requirements.

---

## DEC-093 — Claude Should Resolve Routine Unknowns Before Escalating

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** High

### Decision

When a routine implementation question is unclear, Claude should first:

1. inspect relevant project context
2. inspect existing project data/code
3. research when appropriate
4. make a reasonable reversible decision
5. continue

Human escalation should be reserved for material unresolved issues.

---

## DEC-094 — Six Page-Family Design References

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** High

### Decision

Six supplied design images are the primary structural references for the major page families:

| Page Family        | Reference                                |
| ------------------ | ---------------------------------------- |
| Homepage           | `homepage-performance.webp`              |
| Core Service       | `service-page-performance.webp`          |
| Location / Market  | `location-page-performance.webp`         |
| Service + Location | `location-service-page-performance.webp` |
| Audience           | `audience-page-performance.webp`         |
| Audience + Service | `audience-service-page.webp`             |

### Strategic Effect

The references should guide:

* section hierarchy
* visual rhythm
* content density
* hero construction
* card systems
* forms
* CTA placement
* process sections
* testimonials
* service-area treatment
* footer composition

They are visual templates, not pixel-perfect copies.

---

## DEC-095 — Reference Designs Do Not Transfer Example Business Facts

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** High

### Decision

The supplied design templates may be used for layout and composition but must not transfer example-company:

* branding
* logo
* phone numbers
* addresses
* testimonials
* licenses
* warranties
* pricing
* emergency claims
* same-day claims
* service claims
* employees
* business statistics

Verified The Sewer Pros content and branding must replace all example content.

---

## DEC-096 — Brand Typography and Color System Approved

**Date:** 2026-09-03
**Status:** APPROVED
**Impact:** High
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` — PENDING-005, PENDING-006, DEC-064
* `01-business-brand-foundation.md` — new visual-identity section
* `18-design-system.md` §28-§31
* `app/globals.css`
* `components/ui/index.ts` (comment only — token names/roles are unaffected)

### Decision

The Sewer Pros' production typography and brand color values are approved as follows. These are now verified brand facts, not placeholders.

**Typography**

| Element | Font | Weight |
| --- | --- | --- |
| Hero H1 | Archivo | 700 |
| Section H2 | Archivo | 650-700 |
| Card H3 | Archivo | 600 |
| Eyebrows | Archivo | 600, uppercase, moderate letter-spacing |
| Body copy | Source Sans 3 | 400 |
| Navigation | Source Sans 3 | 600 |
| Buttons | Source Sans 3 | 600 |
| Form fields | Source Sans 3 | 400-600 |

Rationale: Archivo reads as technical, substantial, and specialized rather than a generic plumbing franchise, and carries the hero/H2/eyebrow weight the design system calls for (18 §30) without oversized or condensed display type. Source Sans 3 is built for dense interface and body content, which matches this site's copy-dense pages. Two families total, satisfying 18 §30's maximum. Barlow Condensed and an Archivo-only system were considered and rejected: the first risks a compressed, promotional feel in body copy, the second is safe but less distinctive.

**Color System**

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| Brand Dark | `--brand` | `#0B2D45` | header, hero, process sections, testimonials, CTA bands, footer |
| Brand Foreground | `--brand-foreground` | `#FFFFFF` | text/icons on Brand Dark |
| Primary Blue | `--accent-secondary` (new) | `#1C6B97` | secondary buttons, links, nav active states, authority accents |
| Primary Surface | `--background` / `--surface` | `#FFFFFF` | content, cards, forms, resources |
| Secondary Surface | `--surface-muted` | `#F4F7F8` | alternating section rhythm |
| Border | `--border` | `#D7E0E5` | card borders, dividers |
| Primary Accent (CTA) | `--accent` | `#007A3D` | primary buttons and conversion actions only |
| Accent Foreground | `--accent-foreground` | `#FFFFFF` | text on Primary Accent |
| Foreground / Body Text | `--foreground` | `#1F2933` | body copy |
| Muted Foreground | `--muted-foreground` | `#5F6B73` | supporting/secondary text |

Rationale: this evolves the existing blue-and-green identity rather than replacing it, preserving the recognition equity in the logo (`#2463AB` blue, `#8F9094` gray) instead of introducing a palette the logo would clash with. Brand Dark is a deepened, desaturated echo of the logo's own blue hue, for the dark bands 18 §28 calls for. CTA Green is deliberately darker than the legacy `#008E44` to improve white-text contrast. Per 18 §29 green is for conversion actions, not scattered across icons, borders, and headings. No gradients, consistent with 18 §28.

**Contrast, verified at implementation** rather than taken on trust. Every pair clears WCAG AA (4.5:1):

| Pair | Ratio |
| --- | --- |
| White on CTA green `#007A3D` | 5.45:1 |
| White on primary blue `#1C6B97` | 5.83:1 |
| White on brand dark `#0B2D45` | 14.23:1 |
| Muted text `#5F6B73` on white | 5.47:1 |
| Muted text on muted surface `#F4F7F8` | 5.08:1 |
| Body text `#1F2933` on white | 14.76:1 |

### Previous State

`app/globals.css` and `components/ui/index.ts` carried explicit placeholder warnings pending PENDING-005 and PENDING-006. DEC-064 held interim, non-final authority over these roles while awaiting supplied brand assets or an approved decision.

### New State

PENDING-005 and PENDING-006 are RESOLVED. DEC-064 is SUPERSEDED by this entry. Visual-identity values now live in `01-business-brand-foundation.md` as verified brand facts, per DEC-064's own stated resolution path.

### Implementation Notes

Two accents now exist and are not interchangeable. `--accent` is conversion green; `--accent-secondary` is authority blue. Enforcing that split moved links, navigation hover, tertiary buttons, badges, radio controls, focus rings, the skip link, and review-carousel accents off green and onto blue. Green now appears in exactly three places, all primary conversion buttons.

Review stars took the authority blue. The palette defines no star color, and inventing an amber outside the approved set would have been a brand decision this entry does not make.

The logo asset is unmodified. `#2463AB` and `#8F9094` are recorded here only as the source values the palette was built to harmonize with.

`src/app/globals.css` does not exist in this repository — there is no `src/` tree — so implementation item 6 had nothing to apply to.

---

## DEC-097 — San Diego Email Updated

**Date:** 2026-09-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` DEC-071, DEC-083 (San Diego email row superseded)
* `data/markets/markets.ts` (`MarketOperatingDetail.email` for San Diego)
* `content/pages/core.tsx` (`/contact/`)
* `components/layout/SiteFooter.tsx`

### Decision

San Diego's published email changes from `info@thesewerpros.com` to **`admin@thesewerpros.com`**. St. Louis's email is unchanged (`info@thesewerpros.com`).

| Market | Phone | Email | Hours |
| ------ | ----- | ----- | ----- |
| St. Louis | (314) 821-1600 | info@thesewerpros.com | Mon-Fri 8:00am-4:00pm |
| San Diego | (858) 257-2888 | **admin@thesewerpros.com** | Mon-Fri 8:00am-4:00pm |
| Las Vegas | (725) 292-4030 | bookaninspection@thesewerpros.com | Mon-Fri 8:00am-4:00pm |

### Reason

Per 01 §24, an owner statement about the business's own contact facts is a Confirmed Business Fact — same standing as DEC-071/DEC-083, which is where San Diego's email was first recorded and last confirmed. This supersedes that value only; St. Louis and Las Vegas emails are untouched.

### Previous State

San Diego email: `info@thesewerpros.com` (DEC-083), identical to St. Louis's email — same string, two markets.

### New State

San Diego email: `admin@thesewerpros.com`, now distinct from St. Louis's `info@thesewerpros.com`.

### Implementation Notes

**The shared-string hazard was real and was resolved by market context, not by string matching.** A repo-wide grep for `info@thesewerpros.com` found six source occurrences. Four are St. Louis and were deliberately left alone:

| Location | Market context | Action |
| -------- | -------------- | ------ |
| `data/markets/markets.ts` `marketOperatingDetail['st-louis-mo']` | St. Louis | unchanged |
| `data/markets/markets.ts` `marketOperatingDetail['san-diego-ca']` | San Diego | **changed** |
| `content/pages/core.tsx` under `<h2>St. Louis</h2>` | St. Louis | unchanged |
| `content/pages/core.tsx` under `<h2>San Diego</h2>` | San Diego | **changed** |
| `data/business/organization.ts` `contactPoints[0]` | St. Louis (`areaServed: ['st-louis-mo']`) | unchanged |
| `data/business/organization.ts` `contact` | St. Louis (the export's own note attributes it there) | unchanged |

One near-miss worth recording: `markets.ts` contains two maps keyed by the same market ids, and only the second (`marketOperatingDetail`) holds emails. A naive "first `'san-diego-ca': {`" match lands in the wrong map.

**The footer now reads contact detail from `marketOperatingDetail` rather than hardcoding it.** This was the DEC-083 gap ("populated but not yet consumed"). Before, St. Louis came from `organization.ts`'s St. Louis-scoped `contact` export and San Diego's number was a literal in the markup, which is why San Diego had a phone and no email and Las Vegas had neither. All three markets now render phone and email from one source, and this decision's email change reached the footer without a second edit.

### Not part of this decision

* St. Louis and Las Vegas emails are unchanged.
* Structured-data `contactPoints` still emits one St. Louis-scoped entry. Adding San Diego and Las Vegas remains the separate entity-graph decision DEC-083 deferred.
* No street address is added for any market. All three remain service-area businesses.

---

# 11. Superseded Governance Interpretations

The following earlier interpretations should no longer be used.

## Old Interpretation

```text
Page not manually approved
→ Do not build
```

## Current Interpretation

```text
Logical Page Opportunity
→ May Research / Draft / Build

Intentional Indexation
→ Validate Quality and Business Relevance
```

---

## Old Interpretation

```text
10,422 Matrix Relationships
→ Opportunity Only
→ Do Not Generate
```

## Current Interpretation

```text
10,422 Matrix Relationships
→ Research / Generation / Routing / Modeling Asset

Indexation
→ Controlled Separately
```

---

## Old Interpretation

```text
Routine project change
→ Update Decision Log
```

## Current Interpretation

```text
Routine project change
→ Git / Page Registry / Working Data

Material Strategic Change
→ Decision Log
```

---

## Old Interpretation

```text
Unresolved implementation detail
→ Stop and ask
```

## Current Interpretation

```text
Unresolved implementation detail
→ Check context
→ Research if needed
→ Make reasonable reversible choice
→ Continue
```

---

# 12. Current Hard Business Guardrails

The following remain non-negotiable unless explicitly changed through a future material decision.

## Business Positioning

The Sewer Pros remains primarily positioned around independent:

* inspection
* diagnostics
* locating
* cleaning

## Repair / Replacement

Do not market sewer repair or replacement as an offered service unless explicitly approved.

## Local Legitimacy

Do not fabricate:

* physical offices
* addresses
* Google Business Profiles
* local branches
* local phone numbers

## Business Claims

Do not invent:

* pricing
* warranties
* guarantees
* certifications
* licenses
* response times
* service availability claims
* reviews
* statistics

## Security

Do not expose:

* secrets
* credentials
* private customer data

## Large-Scale Indexation

Do not intentionally mass-index low-value, materially duplicated, or misleading page inventory.

---

# 13. Pending Material Decisions

Only genuinely material unresolved items should remain here.

---

## PENDING-001 — Production Canonical Host

**Status:** RESOLVED by DEC-078 (2026-08-17), amended by DEC-163 (2026-11-23): `https://thesewerpros.com` (apex, no www)

Determine final production canonical host format:

* apex domain
* `www`

Do not independently change an established production host after launch without evaluating migration consequences.

---

## PENDING-002 — Verified St. Louis Local Entity Details

**Status:** DEFERRED

Verify as needed:

* public address status
* phone
* hours
* GBP categories
* service areas
* website URL
* other public entity data

Do not invent missing details.

---

## PENDING-003 — San Diego GBP Eligibility

**Status:** DEFERRED

Evaluate GBP eligibility only if legitimate business presence/eligibility supports it.

No fake GBP should be created for SEO.

---

## PENDING-004 — Las Vegas GBP Eligibility

**Status:** DEFERRED

Evaluate GBP eligibility only if legitimate business presence/eligibility supports it.

---

## PENDING-005 — Final Brand Color System

**Status:** RESOLVED by DEC-096 (2026-09-03)

Final production brand colors should be based on approved Sewer Pros branding.

The visual reference templates define layout and hierarchy, not the requirement to copy the example palette.

---

## PENDING-006 — Final Typography

**Status:** RESOLVED by DEC-096 (2026-09-03)

Typography may be finalized during design implementation.

This pending item should not block page development.

---

## PENDING-007 — Global CTA Language

**Status:** DEFERRED

Possible CTA families include:

* Request an Inspection
* Request Service
* Schedule an Inspection

Page-specific CTA language may be used where appropriate.

This pending decision should not prevent pages from being built.

Do not imply unsupported real-time scheduling functionality.

---

## PENDING-008 — Final Form Field Configuration

**Status:** DEFERRED

Form fields may be refined during implementation.

This should not block form or page development.

---

## PENDING-009 — Call Tracking

**Status:** DEFERRED

Call tracking may be added if operationally useful.

It is not required for the initial build architecture.

---

## PENDING-010 — Complete Legacy Redirect Inventory

**Status:** DEFERRED / IN PROGRESS

Complete legacy URL mapping before final migration.

Add `/careers` (no trailing slash) to the inventory as a retained URL with `/careers/` as its destination (DEC-160). Cloudflare Pages normally answers `/careers` with one redirect to `/careers/` for a page built as `careers/index.html`; see the test result in docs/20. No `_redirects` rule is added unless that test fails.

Legacy thesewerpros.com commercial URLs need mapping to the nearest residential service page, or to the Services hub (`/services/`) if none matches, never the homepage, once the legacy inventory exists. Use direct single-hop permanent redirects with no chains or loops. Do not create redirects for URLs that cannot be verified (DEC-142).

This does not prevent unrelated website development from continuing.

---

# 14. Pending Items Are Not Universal Build Blocks

A pending decision should block work only when that specific decision is necessary to safely complete the task.

Example:

```text
Final Typography Pending
```

does not mean:

```text
Do Not Build Pages
```

It means:

```text
Use current design-system typography/default implementation
→ Update when final choice is made
```

Similarly:

```text
Call Tracking Pending
```

does not mean forms cannot be built.

---

## DEC-098 — Homepage Differentiator May Use Visual Emphasis

**Date:** 2026-09-04
**Status:** APPROVED — page scope SUPERSEDED by DEC-099 (the emphasis exception itself stands)
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `18-design-system.md` §66 (narrowed for one section on one page)
* `22-decisions-change-log.md` DEC-096 (second knowing use of `--accent` outside a conversion action)
* `components/sections/Differentiator.tsx`
* `data/business/positioning.ts`
* `components/templates/HomePageTemplate.tsx`

### Decision

The homepage differentiator renders a `comparison-table` variant in which **The Sewer Pros column carries visual emphasis** — a tinted cell and a green accent border — and the contractor column does not.

This is a deliberate, scoped exception to the principle that neither column in a model comparison is styled as a winner.

**The tone guardrail is unchanged and still fully binding.** Copy stays factual, non-accusatory, and about business models and incentives only.

### Reason

18 §66 forbids manipulating visual emphasis to misrepresent alternatives. `Differentiator` had applied that rule to itself, styling both columns identically. The owner asked for the distinction to land visually on the homepage.

The rule's purpose is to stop a comparison misrepresenting the alternative. Emphasis added to one column does not do that; a mark placed against the other one would. The exception is drawn at exactly that line.

### Previous State

One editorial split, both columns styled identically, no colour distinction.

### New State

Two variants. `split` is unchanged and is what every service page renders (`showDifferentiator: true`). `comparison-table` is homepage-only and carries the emphasis.

### Scope Limits

This decision does **not** authorise:

* any mark against the contractor column — no cross, X, red, warning colour, or strike-through
* accusatory or integrity-based copy anywhere in the section
* any new claim about repair contractors in general
* ~~extending the emphasis treatment to the `split` variant or to service pages~~ — superseded by DEC-099, which extends it site-wide and removes the `split` variant

A change doing any of those needs its own decision.

### Implementation Notes

Recorded here as well as in the file because it is the **second** knowing exception to DEC-096's "green is for conversion actions" rule — the first was the trust-bar icons, which was documented in `TrustBar.tsx` only. Two in-file exceptions with no central record is how a documented token rule quietly stops being one. A third use of `--accent` outside a conversion action should be a decision, not a habit.

Desktop and mobile render from one `differentiatorComparison.rows` array, so the two layouts cannot drift apart in wording.


---

## DEC-099 — Differentiator Comparison Table Applies Site-Wide

**Date:** 2026-09-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` DEC-098 (page scope superseded)
* `components/sections/Differentiator.tsx`
* `components/templates/ServicePageTemplate.tsx`
* `components/templates/AudiencePageTemplate.tsx`
* `data/business/positioning.ts`

### Decision

**Every page that renders the differentiator renders the comparison table.** DEC-098 scoped it to the homepage; that limit is lifted one day later at the owner's direction.

The plain editorial `split` variant and its `differentiatorContrast` data are **removed**, not left in place unreferenced.

### Reason

DEC-098's emphasis exception was written for one page because that is what had been asked for. The reasoning behind it — that emphasis added to one column does not misrepresent the alternative, where a mark against the other one would — was never page-specific, so nothing in it argued for keeping service and audience pages on a different treatment.

Two renderings of the same claim across one site is the drift risk this project keeps designing against. One treatment, one data source.

### Previous State

| Page family | Variant | Heading |
| ----------- | ------- | ------- |
| Home | `comparison-table` | "Diagnosis separated from the sale" |
| Core service (`showDifferentiator: true`, 5 pages) | `split` | "Inspection without a repair sale attached" |
| Audience (6 pages) | `split` | "Why an independent inspection matters here" |

### New State

All twelve render `differentiatorComparison`, heading included.

### Consequences Accepted

**Two contextual headings are gone.** The service and audience headings above were tuned to their page family; `differentiatorComparison` owns one heading for every page, because DEC-098 fixed a single source for it and re-opening a per-page override would restore exactly the drift that decision closed. Reversing this means deciding where the second source lives.

**The section moves to the brand surface on service and audience pages.** `TrustBar` is also `brand`, and 18 §11 names stacked dark sections as an anti-pattern. All eleven affected pages carry a `body` block between the two, audited on 2026-09-04. A future page reaching this section without one must pass `surface="muted"` rather than leave the pair adjacent — noted at both call sites.

### Scope Limits

DEC-098's other limits are unchanged and still binding: no mark against the contractor column, no accusatory or integrity-based copy, no new claim about repair contractors in general.

---

## DEC-100 — Google Review Band Extended to All Three Market Hubs

**Date:** 2026-09-04
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` DEC-084, DEC-085 (placement restriction superseded)
* `components/templates/MarketPageTemplate.tsx`, `components/sections/index.ts`
* `types/content.ts` (`MarketPageContent.showReviews`)
* `content/pages/st-louis.tsx`, and San Diego / Las Vegas when their content is written

### Decision

`ReviewMarquee` renders on **all three market hubs**, not the home page alone. The 4.9-star rating and 595-review count are presented as **company-wide**, and are shipped **unattributed** - no line naming the source profile.

### What this supersedes

DEC-085 read: "**No extension to other markets.** St. Louis is the only market with a GBP (01 §21, DEC-020). Verified absent from `/san-diego-ca/` and `/las-vegas-nv/`." That restriction is lifted.

DEC-084 had already noted the opposite direction was open: "Whether the carousel should also appear on St. Louis market and location pages is a live option, and permitted by 01 §20." This decision goes further than that note, to San Diego and Las Vegas as well.

### Reason

The owner's position is that the rating and review count describe **The Sewer Pros as a company**, not a market. On that reading the number is not a local-legitimacy signal per market and 01 §20's prohibition on carrying one market's business facts to another does not bite.

### ⚠ What did NOT change, and is recorded so a later pass does not have to rediscover it

* Only St. Louis has a Google Business Profile (01 §21, DEC-020). San Diego and Las Vegas have none (DEC-021, DEC-022).
* Every review body rendered is a **St. Louis customer's**, and the aggregate is that profile's.
* Nothing on screen says so. The stat carries its verification date and no source attribution, so a visitor on `/las-vegas-nv/` has nothing distinguishing it from a Las Vegas rating. Shipping it unattributed was an explicit instruction, considered and confirmed twice.
* `AggregateRating` / `Review` schema stays prohibited (DEC-028). This is visible content only.

### Implementation Notes

Rendered **unconditionally** in `MarketPageTemplate`, on instruction. An earlier pass gated it on a per-market `showReviews` field so the decision would stay visible in content; the owner asked for it unconditional, which also removes the failure mode where a market silently misses it. The only remaining gate is whether review data exists at all.

The standing "Do NOT add it to `MarketPageTemplate`" warning in `components/sections/index.ts` was rewritten in place to record this reversal rather than deleted, so the next reader sees a decision instead of an absent rule.

⚠ This does not extend to location or service+location templates. Read DEC-085 and this entry together before going further, because the reasoning that made DEC-085 restrictive still describes the data.

---
## DEC-103 — Conversion and Trust Parity on the Locations Hub

**Date:** 2026-09-07
**Status:** APPROVED — IMPLEMENTED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `claude/dec-103-locations-hub-conversion-parity.md` (the decision as issued)
* `claude/locations-hub-conversion-parity-build-prompt.md` (the gated build it authorised)
* `components/templates/HubPageTemplate.tsx`, `components/sections/ReviewMarquee.tsx`
* `types/content.ts` (`HubPageContent.showHeroForm`, `HubPageContent.showTrustSections`)
* `content/pages/core.tsx` (`hub-locations`)
* `22-decisions-change-log.md` DEC-100 (relied on, not superseded)

### Decision

`/locations/` renders the three conversion and trust sections the market hubs
carry and the hub family did not: the **hero lead form**, the **closing CTA in
its `split` variant with a second form**, and the **review band plus confidence
module**.

Nothing else in the hub family changes. `/services/`, `/for/`, `/commercial/`
and `/resources/` render byte-for-byte as before.

### Why this hub and not the family

A hub had one conversion opportunity where a market hub has three. `/locations/`
is the hub where that gap costs most: it is the page a visitor opens to find out
whether their area is covered, so it catches market-agnostic intent with nowhere
better to land, and it answered that intent with a single closing panel.

The other four hubs orient a visitor toward a page that already converts. They
were not given the sections merely because the mechanism now exists.

### What is portable, and what is not

Portable, because it carries no market-scoped fact:

* `ReviewMarquee` — DEC-100 already established the 4.9 / 595 figures as
  **company-wide and unattributed**. That is precisely what makes them safe on a
  sitewide page. Had they stayed attributed to the St. Louis profile, this half
  of the decision would not have been available.
* `ConfidenceModule` — positioning, not fact.
* The lead form, in both slots.

**Deliberately not portable**, and this is the substance of the decision rather
than an omission: the experience section, `coverage` / `serviceArea`, the
services list and the routing cards are all market-scoped. `/locations/` is not
a fourth market and must not be built to look like one.

### Business-truth constraints observed

* **Neither form preselects a market.** The page represents all three, so
  defaulting the Location field to any one of them would put a market-scoped
  answer on a sitewide page (01 §20). Both forms ship with the field unanswered,
  which is the correct state, not an unfinished one.
* **No phone number in the main content.** A phone number is market-scoped;
  `MarketPageTemplate` is still the only template that passes one. The footer
  carries all three sitewide, unchanged.
* **No CTA background image.** None exists for this hub, and inventing a scene
  for a page about three markets would be a fabricated image. `CtaSection` gates
  its two-column layout on `proof`, not on the image, so the split renders
  without one on its `muted` fallback surface.
* No office, address, hours or local-entity claim is introduced anywhere.

### Implementation notes

**Two booleans, not one.** `showHeroForm` covers the hero form and the split CTA
together — owner direction: on this page they are one feature, conversion
parity, rather than two independently useful toggles. `showTrustSections` covers
the review band and the confidence module. Collapsing the pair into a single
flag would make "evidence without an ask" unreachable without another type
change. Both default off, which is what leaves the other four hubs untouched,
and both are ANDed with the existing `*Renders()` data predicates so an opt-in
cannot conjure an empty band out of a cleared dataset.

**`AuthorityBand` moves below the FAQ, but only on the split branch.** Its
render condition is unchanged. The band has always existed to stop the FAQ's
neighbour and the closing CTA sharing a surface: brand-on-brand when the CTA is
a panel, and now muted-on-muted when it is a split. A global reorder was
considered and rejected — `/services/` and `/commercial/` both render
`AuthorityBand → FAQ` today, so moving it unconditionally would have changed two
pages this decision does not cover.

**`ReviewMarquee` gained a `surface` prop**, defaulting to the white it has
always rendered. The three market hubs pass nothing and are unchanged.
`/locations/` passes `muted` for the same reason the markets keep white: the
band must read as a different kind of content from its neighbour, and here the
neighbour above is the hub's white body prose rather than a dark section. Same
rule, opposite value.

### Verification

* `npm run check` (typecheck, lint, production build) passes
* **72 of 73 routes byte-identical** in rendered body with scripts stripped;
  `/locations/` is the only page that changed
* `/services/`, `/for/`, `/commercial/`, `/resources/` identical in **both**
  rendered body and head/meta
* All 73 routes identical in head/meta — no title, description or canonical moved
* `sitemap.xml` and `robots.txt` identical; 70 sitemap URLs, 73 HTML routes
* No `sectionRhythmIssues()` warnings; longest density run is 2
* Surface sequence has no adjacent repeats:
  hero image · brand · default · muted · default · muted · default · brand · muted
* No duplicate element ids — the two forms use `hero-lead` and `cta-lead` prefixes
* Both Location selects render "Select your location" selected — unanswered
* No `tel:` link in the main content

### Follow-up

* **DEC-101 and DEC-102 are unrecorded.** This register goes DEC-100 → DEC-103.
  Two decisions were taken between them and exist only in conversation; their
  content is not reconstructed here because guessing it would be worse than the
  gap. They should be written up from the session record.

---

## DEC-104 — Services Hub Conversion/Trust Parity Approved

**Date:** 2026-09-08
**Status:** APPROVED — PARTIALLY IMPLEMENTED (see Implementation status)
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `22-decisions-change-log.md` — DEC-103 (extends the same pattern to a second hub)
* `types/content.ts` — no new fields required; `hub-services` will set fields `HubPageContent` already carries (`showHeroForm`, `heroFormIntro`)
* `content/pages/core.tsx` (or wherever `hub-services` is keyed) — populate the new fields for this hub
* `claude/services-hub-prompt-20-visibility-conversion-alignment.md` — `visibilityAlignmentConfirmed` flips to TRUE for this page as of this decision

### Decision

Per the recommendation in `claude/services-hub-prompt-20-visibility-conversion-alignment.md`, the owner approves extending DEC-103's conversion-parity pattern to `/services/`: a hero lead form (no market preselected, same as `/locations/`) and the split closing CTA. This is **Variant B** from `claude/services-hub-prompt-04-gap-fix.md`.

### Reason

Confirmed real keyword data shows `/services/` attracts a comparison-stage searcher ("sewer inspection companies," Prompt 01/pipeline verdict), not just a first-touch browser, a warmer visitor than the single-CTA-at-the-bottom structure serves well. The template fields needed already exist generically on `HubPageContent` (built for DEC-103's `/locations/` use), so this is a content-population change on a second hub, not new component work.

### Previous State

`/services/` set neither `showHeroForm` nor the reviews/confidence-module flags — single conversion moment (closing panel CTA), per DEC-103's own explicit scope ("`/services/`, `/for/`, `/commercial/` and `/resources/` set neither and render byte-for-byte as they did").

### New State

`/services/` sets `showHeroForm: true` with a `heroFormIntro` line, and renders the closing CTA in its `split` variant with a second lead-form instance — the same mechanical pattern DEC-103 used for `/locations/`.

**Scope discipline, same as DEC-103:** this decision covers `/services/` only. `/for/`, `/commercial/`, and `/resources/` are unaffected and must continue to render byte-for-byte as before. This is not a blanket "give every hub the form" decision — each hub's conversion case should be evaluated on its own keyword/intent evidence the way this one was, not extended by pattern-matching alone.

**Explicitly not included** (same exclusions DEC-103 applied): no reviews/`showTrustSections`, no confidence module — those are a separate, lower-priority piece of the original recommendation and were not part of what the owner approved here. Revisit separately if wanted later.

### Implementation Impact

1. **`content/pages/core.tsx`** (or the actual file — confirm path by reading how `hub-locations` is keyed, same lookup DEC-103's build prompt used) — on the `hub-services` entry, set `showHeroForm: true` and `heroFormIntro` to a short, promise-free guidance line (no response time, no availability claim — per `CLAUDE.md` §24/§42, same constraint `HubPageContent.heroFormIntro`'s own type comment states).
2. Populate the rest of the `hub-services` content entry per `claude/services-hub-prompt-04-gap-fix.md` Part 8 (hero, body, 10-item grouped service index, 8-entry FAQ, closing CTA copy) — apply the two Prompt 13 editorial fixes (hero "ten services" phrasing, service item #4 description) before committing.
3. Confirm `HubPageTemplate.tsx` requires no code change — per Prompt 20's confirmation, the hero-form/split-CTA rendering path already exists generically; only content-side fields are new for this hub.
4. Confirm `/for/`, `/commercial/`, `/resources/`, and `/locations/` render unaffected (same regression check DEC-103's own build prompt specifies — this is the single most important check, since a shared-template change that leaks into unrelated hubs silently breaks live pages).
5. Confirm all 10 individual service page routes referenced in the service index are live/indexable before wiring internal links (flagged, not yet independently verified, in Prompt 02).
6. Update `claude/services-hub-prompt-20-visibility-conversion-alignment.md`'s open question to reflect this decision (informational — no code impact).

### Implementation status (recorded 2026-09-08, added by the implementing session)

Steps 1, 2, 3 and 4 are **done**. Step 2 landed once the owner supplied the
Prompt 04 draft and the Prompt 13 editorial pass in session; before that it was
held, because the build prompt's own Gate 1 says to stop rather than overwrite
when the entry already holds content differing from the draft, and it did.

Two items remain open, and neither is a skip:

* **Step 5 (ten live service routes) — nine of ten exist, so nine shipped.**
  The approved page registry and the production build both carry nine
  `/services/*` pages. There is no
  `/services/independent-sewer-inspection-second-opinion/`;
  `svc-independent-sewer-second-opinion` appears only in
  `data/matrices/service-location-master-matrix.csv`, marked
  `phase_2_candidate` and `selective_candidate`, and every path it carries
  there is market-scoped rather than sitewide. Prompt 04's item 4 is therefore
  absent from the index and its new description is unused. Nine is also what
  the mosaic wants: the flagship spans two columns by two rows, so nine fills
  exactly at three columns and a tenth would orphan a trailing row (18 §5.6).
  Adding the service later means solving that arithmetic too.
* **Step 6 (Prompt 20 doc update) — the file is absent.** `claude/` holds only
  `dec-103-locations-hub-conversion-parity.md`,
  `locations-hub-conversion-parity-build-prompt.md` and `README.md`. None of
  the `services-hub-prompt-*` documents this entry cites is in the repository,
  so the open question it names cannot be edited. The decision is recorded
  here instead.

### Two deviations from the brief, both deliberate

* **`seoTitle` carries no brand suffix.** Prompt 04 specifies "Sewer & Drain
  Cleaning Services | The Sewer Pros"; `rootMetadata`'s `%s | ${SITE_NAME}`
  template appends the suffix for every nested route
  (`lib/seo/metadata.ts:149`), so writing it in would ship it twice. The
  rendered `<title>` is the string the brief asked for.
* **The `metaDescription` em dash is a full stop.** "...and more — independent
  service..." became "...and more. Independent service...". This project does
  not use em dashes in visitor-facing strings and the build prompt repeats the
  rule in its own guardrails.

### Out of scope, and flagged rather than built

Prompt 04 Part 9 asks for `Service` ×10 and `FAQPage` ×14 on this page. Neither
is emitted: hubs render `Organization`, `WebSite`, `CollectionPage` and
`BreadcrumbList`, and `/commercial/` and `/locations/` are the same. Adding
`FAQPage` means passing `content.faq` into `PageShell`'s schema from
`HubPageTemplate`, which would also give `/commercial/` structured data it does
not have today and break this decision's own byte-identical requirement for the
other four hubs. `Service` entities need schema-layer work no hub currently has.
Both are a separate decision.

### Verification (of what shipped)

* `npm run check` (typecheck, lint, production build) passes
* 73 HTML routes before and after; no route added, removed or renamed
* `/services/` is the only page whose rendered body OR head changed
* The nine reused service descriptions and the five reused FAQ answers render
  byte-identical to the home page's, because both are spread in from
  `coreServiceCards` and `homeContent.faq` rather than retyped
* The member list renders the home page's mosaic, `dense` on `bg-background`,
  nine cards with artwork, same as `/` 
* `/for/`, `/commercial/`, `/resources/` and `/locations/` identical in **both**
  rendered body and head/meta
* All 73 routes identical in head/meta — no title, description or canonical moved
* `sitemap.xml` and `robots.txt` identical
* No `sectionRhythmIssues()` warnings
* No duplicate element ids — the two forms use `hero-lead` and `cta-lead` prefixes
* Both Location selects render "Select your location" selected — unanswered
* No `tel:` link in the main content
* No em dash in any visitor-facing string; no raw hex introduced

---

## DEC-105 — Project Status Advanced from Scaffold to Active Implementation

**Date:** 2026-09-21
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Project
**Affected Documents:**

* `README.md`
* `00-project-overview.md` §0
* `04-master-page-build-list.md` §56
* `10`, `15`, `19`, `20`, `21` — implementation snapshot sections

### Decision

The project's recorded phase changes from "scaffold, page implementation not started" to **active implementation, pre-launch**. Documentation now states the verified repository state instead of the state at scaffolding.

### Reason

The README and overview still described a scaffold. The repository at commit `5b9586a` contains 70 built pages, a 70-URL sitemap, robots, schema, a component library, and passing `typecheck`, `lint`, and `build`. Stale status language could mislead later work about what exists and what is gated.

### Effect

* No route, page content, metadata, schema, sitemap entry, form, redirect, or indexation policy changed
* The project is **not** declared launch-ready. Open blockers: PENDING-018 (form endpoint), PENDING-019 (TCPA copy), PENDING-010 (redirects), PENDING-011 (GPTBot), PENDING-009 (call tracking), analytics ID, and deployment verification
* PENDING-001 status corrected to resolved, as DEC-078 already closed it

---

## DEC-106 — Adopt an Evidence-Led, Entity-Driven, Selective Three-Market Platform Strategy

**Date:** 2026-09-22
**Status:** APPROVED
**Impact:** Critical
**Decision Owner:** Project
**Affected Documents:**

* `00-project-overview.md`
* `03-information-architecture.md`
* `04-master-page-build-list.md`
* `05-url-routing-strategy.md`
* `06-master-service-registry.md`
* `07-master-location-registry.md`
* `08-service-location-matrix.md`
* `09-audience-matrix.md`
* `10-seo-strategy.md`
* `12-content-aeo-ai-strategy.md`
* `14-content-specification.md`
* `15-schema-entity-strategy.md`
* `16-internal-linking-strategy.md`
* `17-conversion-architecture.md`
* `21-post-launch-seo-roadmap.md`
* `23-content-objective-charter.md`

This entry records the decision. It does not itself edit the documents above — each was updated separately, in its own task, and this entry is the consolidated record of the direction those updates already implement.

### Decision

The Sewer Pros website will operate as a three-market, entity-led sewer diagnostics platform centered on inspection, evidence, diagnosis, cleaning, documentation, informed customer decisions, and qualified conversion.

The website will preserve its independent inspection-first positioning and will not be represented as a sewer repair, replacement, excavation, trenchless, lining, pipe-bursting, or sewer-installation contractor unless a future business decision explicitly approves those capabilities.

### Strategic Model

The site is organized around one connected entity graph, not separate systems for SEO, AEO, GEO, or AI platforms:

```text
Brand
→ Market
→ Service
→ Audience
→ Problem
→ Evidence
→ Conversion
```

The site functions as a connected platform rather than a collection of disconnected or city-swapped landing pages.

### Service Model

* The complete canonical service taxonomy remains authoritative: **18 canonical service records** (`data/services/master-service-registry.json`). The registry is not reduced to six services.
* The registry's own `record_type` field already designates six `core_service` records as primary commercial service hubs — a designation this decision uses, not newly assigns: Sewer Camera Inspection, Sewer Cleaning, Hydro Jetting, Sewer Cleaning & Camera Inspection, Sewer Line Locating, Drain Cleaning.
* Supporting services (the remaining 12 `derived_service`, `market_specific_service`, and `commercial_service` records) remain available through the service registry, related-content modules, and secondary navigation.
* Not every service or service-market combination requires equal navigation prominence or immediate indexation.

### Market Model

Three initial markets: St. Louis, Missouri; San Diego, California; Las Vegas, Nevada.

* A market is not automatically a physical office.
* A service area is not automatically a GBP location.
* San Diego and Las Vegas must not be represented as physical offices, branches, storefronts, or GBP locations unless separately verified.
* Geographic records support planning and service relationships but do not automatically create pages or local entities.

### Page and Indexation Model

The project continues the build-first, indexation-controlled model:

```text
Development
→ Publication
→ Indexation
→ Measurement
→ Improvement
```

* A matrix relationship does not automatically become a production page.
* A built page does not automatically need to be indexable.
* A published page may be `noindex`.
* Service-market and audience-service pages must earn indexability through distinct intent, business relevance, useful content, differentiation, evidence, internal links, and conversion value.
* The current 70-page inventory must be reviewed against these standards before assuming every page should remain permanently indexable (`04-master-page-build-list.md` §56A records this as a defined but not-yet-performed process).
* The project will not mass-index thin service-location, audience-service, commercial, or geographic matrix pages.

### Audience and Commercial Model

Priority audience journeys: home buyers, home inspectors, real estate agents, homeowners, property managers, and contractors and remodelers. Audience-service and commercial pages are created only when they represent a distinct workflow, need, deliverable, decision context, and CTA — not by inserting an audience or industry term into existing copy.

### Evidence Model

Page quality and local relevance will be strengthened through truthful evidence where available: verified business history, anonymized inspection findings, report examples, video stills, reviews, case studies, process documentation, buyer and agent checklists, market-specific resources, and verified municipal or sewer-lateral information. The project will not fabricate local proof, reviews, offices, addresses, teams, phone numbers, case studies, or operational claims.

### Independent Second-Opinion Pathway

The independent sewer second-opinion pathway (`svc-independent-sewer-second-opinion`, registry `phase_2_candidate`) is an approved strategic priority, not yet built. Approved positioning concept:

> **Do Not Let a Sales-Driven Recommendation Make the Decision for You**

This pathway helps customers separate the documented, observable condition of a sewer line from a proposed repair or replacement solution. It is not framed as an accusation against competitors, and it does not claim repair is never necessary.

### Rationale

This decision:

* preserves the strongest existing business positioning
* supports legitimate three-market expansion
* protects against thin, duplicate, or doorway content
* gives service, audience, and location data a structured role
* improves topical authority and entity clarity
* supports SEO, local intent, AEO, GEO, and AI retrieval through one authoritative content system
* strengthens conversion paths by matching CTAs to customer intent
* allows the site to expand without treating every possible matrix relationship as an indexable page
* aligns the build plan with evidence, business truth, and measurable conversion value

### Implementation Consequences

The project will:

1. Preserve the complete service and geographic registries.
2. Audit the current page inventory for quality and indexation.
3. Maintain the existing URL architecture unless a separate decision approves a migration.
4. Prioritize primary service hubs, market hubs, audience journeys, and the independent second-opinion pathway.
5. Require meaningful differentiation for service-market and audience-service pages.
6. Build evidence and proof assets over time.
7. Measure qualified visibility, qualified leads, conversion quality, and indexation health.
8. Use no fabricated local entities or unsupported business capabilities.

### Decision Boundaries

This decision does **not**:

* approve new physical offices
* approve new GBPs
* approve new services
* approve sewer repair or replacement
* approve a new URL architecture
* approve mass publication or mass indexation
* replace the canonical service or location registries
* guarantee rankings, featured snippets, rich results, knowledge panels, or AI citations

---

# 15. New Service Decision Process

A new **major offered service** should follow:

```text
Business Confirms Service
→ Create Material Decision Entry
→ Update Service Registry
→ Update Relevant Architecture / Content
→ Implement
```

Supporting topics, resources, FAQs, aliases, and educational concepts do not require this process.

---

# 16. New Primary Market Decision Process

A new primary market should generally follow:

```text
Business Confirms Market
→ Material Decision Entry
→ Location Registry Update
→ Market Architecture
→ Implementation
```

A newly discovered city/community inside an existing legitimate market does not normally require a material decision entry.

---

# 17. New Physical Branch Decision Process

A verified physical branch is a material entity change.

Use:

```text
Business Establishes / Confirms Branch
→ Verify Public Facts
→ Decision Entry
→ Local SEO / GBP / Schema Review
→ Website Implementation
```

Do not infer branch status from a service-area page.

---

# 18. Repair Capability Change Process

If The Sewer Pros later begins providing repair or replacement:

```text
Business Confirms Capability
→ New Decision Entry
→ Supersede DEC-013 as appropriate
→ Update Service Registry
→ Update Positioning
→ Update Content
→ Update Schema
→ Update Internal Linking
→ Update Conversion
→ Update Page Strategy
```

Do not make this change incrementally through isolated page copy.

---

# 19. Major URL Architecture Change Process

Before changing established production URL architecture at scale:

```text
Assess Existing Search Equity
→ Define New Architecture
→ Create Decision Entry
→ Build Redirect Map
→ Update Internal Links
→ Update Sitemap / Canonicals
→ Deploy
→ Monitor
```

Development-stage route refinement does not necessarily require a material decision entry.

---

# 20. Major Indexation Change Process

If the project plans to intentionally index a large generated cohort or significantly change indexation strategy:

```text
Evaluate Quality
→ Evaluate Search Intent
→ Verify Business Coverage
→ Define Cohort
→ QA
→ Index
→ Measure
```

A material decision entry is useful when the action represents a major change in the search footprint of the site.

Individual page indexation decisions do not require separate entries.

---

# 21. Decision Log and Git

These systems serve different purposes.

## Git

Records:

* code changes
* content changes
* file changes
* implementation history

## Decision Log

Records:

* why major strategy changed
* what material business direction was approved
* what foundational architecture changed

Do not duplicate all Git activity here.

---

# 22. Decision Log and Page Registry

`04-master-page-build-list.md` tracks:

* candidate pages
* drafts
* publication status
* indexation status
* retirement

This document tracks:

* major strategic decisions

Adding a service + location page normally belongs in the page registry, not the decision log.

---

# 23. Decision Log and Structured Registries

Routine data refinement belongs in the appropriate registry.

Examples:

```text
New verified neighborhood
→ Location Registry

New supported service-location relationship
→ Service-Location Matrix

New candidate page
→ Page Registry
```

Do not create a strategic decision entry merely because structured data changed.

---

# 24. Claude Operating Rule

Claude should not treat the absence of a decision entry as proof that routine work is prohibited.

The decision log answers:

> Has a material strategic/business decision been made?

It does not answer:

> Is Claude allowed to create this component, draft this page, research this location, or improve this content?

For normal reversible implementation:

> **Use project context and continue.**

---

# 25. Claude Code Operating Rule

Claude Code should:

* implement routine changes directly
* use existing project context
* make reasonable reversible technical decisions
* update working data when useful
* use Git to capture normal changes

Claude Code should not automatically create decision-log entries for routine work.

If implementation reveals a genuinely material strategic change, flag it and create/update a decision entry when approved.

---

## DEC-107 - Geographic Expansion List Incorporated as Candidate Planning Inventory

**Date:** 2026-09-23
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Project
**Affected Documents:**

* `00-project-overview.md`
* `04-master-page-build-list.md`
* `07-master-location-registry.md`
* `08-service-location-matrix.md`
* `21-post-launch-seo-roadmap.md`

An external SEO proposal was reconciled into 9 candidate location hubs and 49 candidate service + location routes (27 Las Vegas, 10 St. Louis, 12 San Diego), recorded in `04-master-page-build-list.md` section 56C and `08-service-location-matrix.md` section 17 as `candidate / not built / not published / not indexable`.

This does **not** approve new service claims, physical offices, Google Business Profiles, production routes, sitemap inclusion, or mass indexation. Operational coverage must be confirmed per market and service before selection.

## DEC-108 - FAQPage Markup Approved Beyond the Home Page (Chesterfield first)

**Date:** 2026-10-01
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `15-schema-entity-strategy.md` (57-58)
* `content/pages/st-louis-chesterfield.tsx`

The owner approved `FAQPage` markup for all pages in principle. DEC-089 (home page only) is extended, not reversed. Implemented now for `/st-louis-mo/chesterfield/` only (`faqSchemaApproved: true`). Each other page is enabled in its own change after confirming its FAQ is visible, matches the markup and is worth marking up (15 section 58). Follow-up: the St. Louis City page already has the opt-in switch and is the natural first one.

## DEC-109 - Chesterfield Lateral Program Terms Sourced; PENDING-014 Closed

**Date:** 2026-10-01
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Implementation under DEC-072
**Affected Documents:**

* `content/pages/st-louis-chesterfield.tsx`
* `04-master-page-build-list.md`

The City of Chesterfield's own policy PDF (header 03/2026) and application (Rev. 05/31/2024) were read directly. The $28 annual assessment, the 100 percent up to $15,000 cap, the $200 non-refundable fee, eligibility (six or fewer dwelling units; owner applies; seller applies in a sale), exclusions and process are now stated on the page with citations, replacing the cite-and-link wording. Current funding status is NOT FOUND and the page tells readers to confirm with Public Works. PENDING-015 (housing-age figures) stays open: the page keeps the owner-approved ACS 2019-2023 figures with citation until the primary Census tables are checked.

## DEC-110 - FAQPage Markup Enabled for Ballwin

**Date:** 2026-10-02
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/st-louis-ballwin.tsx`

FAQPage markup is enabled for `/st-louis-mo/ballwin/` (`faqSchemaApproved: true`) under the principle approved in DEC-108. The ten FAQ entries are visible on the page and the markup is generated from them. The review snapshot is intentionally not part of this change; it will be added in a separate change after this page is built, and no review or rating markup is emitted. Other program terms on the page (the $28 fee, the $4,500 and $7,500 figures, the $150 application fee) were read directly from the City of Ballwin's Sewer Lateral Repair Program page on 2026-10-01 under DEC-072; the median-year-built figure remains owner-approved with the primary Census check pending.

---

## DEC-111 - FAQPage Markup Enabled for Florissant

**Date:** 2026-10-02
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/st-louis-florissant.tsx`

FAQPage markup is enabled for `/st-louis-mo/florissant/` (`faqSchemaApproved: true`) under the principle approved in DEC-108. The ten FAQ entries are visible on the page and the markup is generated from them. No review or rating markup is emitted. Program terms on the page (the $50 annual fee, the $300 deposit, the five-foot boundary) were read directly from the City of Florissant's Sewer Lateral Insurance Program page on 2026-10-02 under DEC-072. The housing-age statement is attributed to the City's 2026-2030 Consolidated Plan citing ACS 2024 5-year estimates; the primary Census table check is pending.

## DEC-112 - FAQPage Markup Enabled for St. Charles

**Date:** 2026-10-03
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/st-louis-st-charles.tsx`

FAQPage markup is enabled for `/st-louis-mo/st-charles/` (`faqSchemaApproved: true`) under the principle approved in DEC-108. The ten FAQ entries are visible on the page and the markup is generated from them. The St. Louis review snapshot (4.9 from 595 Google reviews, as of September 1, 2026) is shown as visible text only, with no review or rating markup, per DEC-028 and DEC-085. Program terms (the $28 annual fee per City Code section 150.030, the 90 percent and $7,500 reimbursement, the exclusions) were read from the City of St. Charles Code and program pages on 2026-10-03 under DEC-072. The housing-age figures are from the Census ACS 2024 5-year tables B25034 and B25035, read directly. The outside-MSD statement is worded as "outside the area MSD defines as its service area" because MSD's page does not name St. Charles.

## DEC-113 - FAQPage Markup Enabled for St. Louis City

**Date:** 2026-10-03
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/st-louis-city.tsx`

FAQPage markup is enabled for `/st-louis-mo/st-louis-city/` (`faqSchemaApproved: true`) under the principle approved in DEC-108, which named this page as the natural first candidate. The ten FAQ entries are visible on the page and the markup is generated from them. No review or rating markup is emitted. The page was brought to the same layout and data model as the Chesterfield, Ballwin and Florissant pages: the full image-slot registry, the program steps and "where an independent inspection fits" callout, dated sources, and `servicePageIds`. The program steps were read from the City Street Division's Sewer Lateral Repair Program page and the plumbing-permit page on 2026-10-03 under DEC-072; the $28 fee that page shows is stated on this page, attributed to the City and confirmed on the sibling pages (owner confirmation 2026-10-03). The pre-1940 housing statement now reads "about 58%" (57.9% of 174,111 units, ACS 2019-2023 5-year estimates as republished by Point2Homes); the primary Census table check remains pending because api.census.gov needs a key.


## DEC-114 - FAQPage Markup Default-On Sitewide

**Date:** 2026-10-03
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `15-schema-entity-strategy.md` (58)
* `lib/schema/graph.ts`, `lib/schema/index.ts`, `components/templates/PageShell.tsx`
* every page template that renders `FaqSection` (`faq: content.faq` added to its schema input)
* `components/templates/RichLocationComposition.tsx`, `types/content.ts` (`faqSchemaApproved` is now an opt-out)

The owner approved `FAQPage` markup for all pages with FAQ content. This reverses the opt-in default set by DEC-089 and carried through DEC-108 to DEC-113: instead of enabling each page in its own change, every template now hands the same `faq` array it renders to `pageSchema()`, and a page with no FAQ emits nothing. On the rich location composition, `faqSchemaApproved: false` is the opt-out; unset or `true` emits the node. The five St. Louis location pages that set `true` are unchanged. The visible-text rule (15 §67) still holds because the markup is generated from the rendered answers. `AudienceHubTemplate` renders no FAQ and is unchanged.

## DEC-115 - San Diego City Location Page Rewrite and FAQPage

**Date:** 2026-10-03
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/san-diego-city.tsx` (new; replaces the inline city entry in `content/pages/san-diego.tsx`)
* `components/sections/ExperienceCounterStrip.tsx`, `components/templates/RichLocationComposition.tsx` (optional market founding-year prop)

The page is rewritten from City of San Diego sources read on 2026-10-03 under DEC-072. FAQPage markup is generated from the ten visible FAQ entries per DEC-114. No review or rating markup (DEC-028, DEC-085). Not carried over from the previous page: the "no reimbursement" statement and the "neglect" distinction, because current City pages do not support them (the City's current guidance is a Plumber's Report and an investigation, and its crew lateral-installation program is currently suspended). San Diego market constants (phone, hours, 2015) follow DEC-071, and the trust strip now shows the market founding year through an optional prop that other pages do not pass. Follow-up: the market hub, `sl-sd-city-camera` and the DEC-071 wording repeat the unsupported claims and are aligned in a separate PR.

## DEC-116 - DEC-071 Reimbursement Sentence Superseded; San Diego Hub and Camera Page Aligned

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `docs/22-decisions-change-log.md` (DEC-071, supersession only; DEC-071 is not edited)
* `content/pages/san-diego.tsx` (market hub and Mission Valley entries)
* `content/pages/san-diego-service-location.tsx` (`sl-sd-city-camera`)

DEC-071's statement that the City of San Diego's own guidance says there is no reimbursement is superseded. Current City of San Diego pages, read 2026-10-03 for DEC-115, do not support it: the City describes a Plumber's Report process and an investigation for a break beyond the property line, and says its program for City crews to install sewer laterals is currently suspended. No active homeowner assistance program was found, which is "none found in the pages reviewed", not a statement that none exists. The hub, the Mission Valley location entry and `sl-sd-city-camera` now use the wording of the City location page (DEC-115). Removed from those pages: "no reimbursement for plumbing expenses", the "neglect" distinction and "the City repairs right-of-way breaks", and the median-year-built figure (about 1979, ACS 2019-2023). The Mission Valley hydro-jetting entry in `san-diego-service-location.tsx` and the hub's lateral-ownership panel were aligned in the same way. The DEC-071 text itself is not changed.

## DEC-117 - Chula Vista Sewer Authority Correction

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/san-diego-chula-vista.tsx` (new; replaces the inline Chula Vista entry in `content/pages/san-diego.tsx`)
* `content/pages/san-diego.tsx` (market hub: authority paragraph, assistance cards, two FAQ answers, Escondido and Oceanside comparison lines)
* `content/pages/san-diego-service-location.tsx` (`sl-chula-vista-camera`, and the Oceanside and Escondido cleaning comparison lines)
* `docs/04-master-page-build-list.md` (`loc-sd-chula-vista` row)

CVSan is the Castro Valley Sanitary District in Alameda County. Chula Vista's sewer is run by the City of Chula Vista. Earlier text repeated in this register (the San Diego market entries around DEC-071 and the cite-and-link notes) that named CVSan as Chula Vista's authority and described a CVSan lateral grant is superseded; those entries are not edited. The Chula Vista page now leads with the City's written sewer maintenance policy (Council Policy 570-01), which reimburses reasonable costs for some qualifying stoppages and is not a grant. No City lateral grant or assistance program was found, which is "none found", not a statement that none exists. Removed everywhere: the CVSan authority claim, the grant terms (three quotes, Qualified Contractor List, 90 days, paid-in-full invoice), the cvsan.org grant link, the Carlsbad cap comparison, and the median-year-built figures from a secondary source.

## DEC-118 - Escondido Page Claims Corrected

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/san-diego-escondido.tsx` (new; replaces the inline Escondido entry in `content/pages/san-diego.tsx`)
* `content/pages/san-diego-service-location.tsx` (`sl-escondido-cleaning`)
* `docs/04-master-page-build-list.md` (`loc-sd-escondido` row)

The statement in the San Diego differentiation entry (around DEC-071 and the Chula Vista and Carlsbad notes) that Escondido's code section 22-165 is "unusually explicit" is superseded; that entry is not edited. The comparison is unsourced. The Escondido page now states what section 22-165 says, read in full from eCode360 on 2026-10-04, and quotes at most nine words of it. Removed from the Escondido pages: "more explicit than most jurisdictions" and "unusually direct", the comparison with Carlsbad and Chula Vista grants, the "suburban expansion" narrative, the PVC statement, "directly caused" (the code does not say "directly"), and the "clearing a clog is the owner's, not the city's" overstatement. The 1981 median year built is kept and is now sourced to ACS 2020-2024 (tables B25034 and B25035), replacing the 2019-2023 label. No City lateral repair, grant or reimbursement program was found, which is "none found", not a statement that none exists. The page also fixes a rendering defect that showed the St. Louis founding year on this San Diego page; DEC-071 sets San Diego at 2015.


## DEC-119 - San Marcos Page Claims Corrected

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/san-diego-san-marcos.tsx` (new; replaces the inline San Marcos entry in `content/pages/san-diego.tsx`)
* `content/pages/san-diego-service-location.tsx` (`sl-san-marcos-camera`)
* `content/pages/san-diego.tsx` (market overview sentence)
* `docs/04-master-page-build-list.md` (`loc-sd-san-marcos` row)

The statement in the San Diego differentiation entry (around DEC-071) that "San Marcos is served by Vallecitos Water District rather than the city" is superseded by the City of San Marcos's own statement that it does not provide water or sewer service and that one of three agencies does, depending on location: Vallecitos Water District, Vista Irrigation District or Rincon del Diablo Municipal Water District (the City's page spells the last one "Rincon Diablo Water District"). That entry is not edited. The housing-age figures (1996 median year built, 7.7 percent, labelled 2019-2023), "among the newest housing in the region", the PVC statement, the bellies and settlement narrative, "periodic maintenance by the homeowner", "appears to fall entirely on the property owner" and "independent special district" are removed as unsourced. The San Marcos pages now state only Vallecitos Water District's published connection-point wording for the owner's lateral, for addresses on its sewer system, and say none was found for a lateral repair or reimbursement program. No claim is made about Vista Irrigation District or Rincon del Diablo sewer service. The page also fixes a rendering defect that showed the St. Louis founding year on this San Diego page; DEC-071 sets San Diego at 2015.


## DEC-120 - Oceanside Page Claims Corrected

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/san-diego-oceanside.tsx` (new; replaces the inline Oceanside entry in `content/pages/san-diego.tsx`)
* `content/pages/san-diego-service-location.tsx` (`sl-oceanside-cleaning`, and the header comment)
* `docs/04-master-page-build-list.md` (`loc-sd-oceanside` row)

The statement in the San Diego differentiation entry (around DEC-071 and DEC-072) that no published Oceanside lateral-responsibility statement was located, so the page gives the county-wide pattern and directs readers to Water Utilities, is superseded; that entry is not edited. The City of Oceanside Water Utilities contact page says private sewer lines "from the street to your house" are the property owner's responsibility and tells a customer with a sewer leak on their property to call a plumber (read 2026-10-04, page date not shown). The page quotes that short phrase and cites it, and says the City does not publish the exact connection point. The cite-and-link handling for Oceanside is replaced by that sentence.

The Oceanside housing figures now cite ACS 2020-2024 5-year estimates (tables B25034 and B25035, Oceanside city, read 2026-10-04) instead of the 2019-2023 label. Removed as unsourced: the "as in most San Diego County jurisdictions" rule, the comparison with Carlsbad and Chula Vista, the ground-movement and settlement narrative, "coastal conditions" and "coastal and suburban housing" characterizations, the redirecting `/residents/water-utilities` link, and the St. Louis "Since 2011" in the trust strip. "none found" statements are scoped to the City pages reviewed. No business capability, price, license or guarantee changed.

## DEC-121 - North Las Vegas Page Claims Corrected

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/las-vegas-north-las-vegas.tsx` (new; replaces the inline North Las Vegas entry in `content/pages/las-vegas.tsx`)
* `docs/04-master-page-build-list.md` (`loc-lv-north-las-vegas` row)

The handling that recorded North Las Vegas as a "cite-and-link" target (applied 2026-08-17) is superseded for this page; that entry is not edited. The City of North Las Vegas Water Leaks page publishes its own wording, and the page now states it: the homeowner's responsibility for the sewer service lateral ends at the connection to the main in the street. The page shows the City's blockage and breakage statements side by side, in the City's words, without reconciling them into one rule, and shows the City's statement that a plumber's video of a City-side problem may be submitted to the Utilities Department for review.

Removed as unsourced or false: "We were not able to locate a published North Las Vegas statement"; the comparative sentence that every other authority in the valley (Henderson and the Clark County Water Reclamation District) places the lateral with the owner; and the naming of "City of North Las Vegas Public Works and Utilities" (the City's pages name the Utilities Department, Operations division). The City's Ordinance No. 2770 excerpt was not used because it was not read from a primary live source, and the page cites no Chapter 13.24 text. The housing-age section is skipped until primary Census tables B25034 and B25035 for North Las Vegas city are supplied, so no housing figure appears. The optional third-party service-line plan the City describes appears once, as a labeled callout in the City's words with no price, coverage or recommendation.

## DEC-122 - Summerlin Page Claims Corrected

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/las-vegas-summerlin.tsx` (new; replaces the inline Summerlin entry in `content/pages/las-vegas.tsx`)
* `content/pages/las-vegas.tsx` (Las Vegas hub: responsibility intro and the Summerlin jurisdiction FAQ; the shared `LAS_VEGAS_CONTACT` block is retired)
* `docs/04-master-page-build-list.md` (`loc-lv-summerlin` row)

Clark County's 2024 jurisdictional boundary map (dated 1/10/2024, "for display purposes only") shows Summerlin partly in the City of Las Vegas and partly in unincorporated Clark County. That wording replaces the unsourced claims that "Summerlin South is unincorporated and falls under the Clark County Water Reclamation District" and that Summerlin is "roughly 22,500 acres"; no primary source read states either. Earlier entries that describe Summerlin as straddling an incorporation line are superseded for this page and are not edited.

The page now shows the City of Las Vegas's wording (owners maintain private sewer laterals up to the connection to the City main; the sewer standards addenda, revised 11/9/2021, say private sewer stays private through the public right-of-way until its connection to the public sewer main) and CCWRD's wording (a damaged lateral that connects a house to the sewer main in the street is the owner's responsibility, including cleaning, repair and replacement) in separate rows, without merging them and without saying which agency serves any address. The inference that the City's optional warranty "applies only to the incorporated portion" was removed; the warranty appears once as a labelled bullet in the City's words with no price, coverage, applicability claim or recommendation. No City or CCWRD lateral repair, grant or reimbursement program was found on the pages reviewed.

The shared `LAS_VEGAS_CONTACT` block (including its email address) had no remaining user after this build and was deleted. The housing-age section is skipped until the owner chooses a Census geography for branded Summerlin and supplies primary tables B25034 and B25035, so no housing figure appears. No business capability, price, license or guarantee changed.

## DEC-123 - Service Page Template v2 Introduced; Sewer Camera Inspection Page Rewritten

**Date:** 2026-10-04
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `components/templates/ServicePageTemplateV2.tsx` and `components/sections/service-v2/` (new)
* `types/content.ts` (additive: `ServicePageContentV2`, `ServicePageContent.v2`)
* `app/services/[service]/page.tsx` (dispatch on `content.v2`)
* `content/pages/services.tsx` (the `svc-sewer-camera-inspection` entry only)
* `scripts/verify-sewer-camera-inspection-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-sewer-camera-inspection` row), `docs/18-design-system.md` (Service Page Template v2 subsection)

One shared service template was added alongside the two existing ones. The camera inspection page was migrated first; `ServicePageTemplate`, `ServiceHubTemplate` and their section components are unchanged and still serve every other service page, and a byte comparison of the static export showed no other page changed. The new template adds a hero request card, the mobile contact bar on every v2 page, and a section list that renders only at 8 or more sections. The route, page id, parent, indexability and H1 are unchanged. The FAQ grew from 10 to 23 questions in five groups, and two old questions were removed on purpose (the exact repair cost question and the locating comparison). No business fact was added: the page tells the reader to ask what is included and claims no video, written findings, coding, surface marks, re-inspection, price, response time or availability.

## DEC-124 - Sewer Cleaning Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-sewer-cleaning` entry only)
* `types/content.ts` (additive: new optional fields on `ServicePageContentV2`)
* `components/templates/ServicePageTemplateV2.tsx` and `components/sections/service-v2/` (new `MethodsTable`, `MythList`, `SituationList`, `IndependentBand`; optional `eyebrow`, `surface`, `columns` and lead props on existing components)
* `components/sections/ServiceHubSections.tsx` (optional `eyebrow` and `surface` on `MarketRouter` and the request section)
* `scripts/verify-sewer-cleaning-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-sewer-cleaning` row), `docs/18-design-system.md` (Service Page Template v2 subsection)

The sewer cleaning page was moved from the service hub template to Service Page Template v2, the second page on it. The route, page id, parent and indexability are unchanged; the H1 is now `Sewer Cleaning`. The page gained a methods table (hydro jetting and cable cleaning), a camera "may show / cannot confirm" panel, a "what cleaning does not do" panel, a page-specific independent band, a scope-factors section, four myths and three related situations. The FAQ is 14 questions in four groups. Every addition is an optional field or component that renders only when a page supplies it, and a comparison of the static export showed the camera page's rendered HTML unchanged. The independent second-opinion page is not built, so the two links the copy placed on it were left out. No business fact was added: the page states no price, time, offer, warranty, licence or availability, does not say video, written findings, coding, locating or a re-inspection are included, and carries no phone number or placeholder text.

---

## DEC-125 - Hydro Jetting Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-hydro-jetting` entry only)
* `types/content.ts` (additive: new optional fields on `ServicePageContentV2`)
* `components/templates/ServicePageTemplateV2.tsx` and `components/sections/service-v2/` (optional fields and props on existing components)
* `scripts/verify-hydro-jetting-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-hydro-jetting` row), `docs/18-design-system.md` (Service Page Template v2 subsection)

The hydro jetting page was moved from the service hub template to Service Page Template v2, the third page on it. The route, page id, parent and indexability are unchanged; the H1 is now `Hydro Jetting`. It is the universal, market-neutral page; the per-market service + location pages are built separately. The page gained a "what cleaning can and cannot address" panel, a "camera first or cleaning first" decision panel, a neutral hydro jetting vs. cable cleaning comparison and a 21-question FAQ in five groups. The old comparative claims ("cleans more thoroughly", "deeper clean") are not repeated. This page reuses the DEC-088 owner-approved free-estimate and same-day wording verbatim in the same-day FAQ answer and the final request (the trust strip is the shared one used on every service page); no new business fact was added. The page states no price, time, warranty, licence or emergency service, does not say video, written findings, coding, locating or a re-inspection are included, and carries no phone number or placeholder text. The independent second-opinion page is not built, so the one link the copy placed on it was left out. Every template addition is an optional field that renders only when a page supplies it, and a comparison of the static export showed the camera and cleaning pages' rendered HTML unchanged.

## DEC-126 - Sewer Cleaning & Camera Inspection Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-sewer-cleaning-camera-inspection` entry only)
* `types/content.ts`, `components/templates/ServicePageTemplateV2.tsx`, `components/templates/PageShell.tsx`, `components/layout/Breadcrumbs.tsx`, `lib/schema/graph.ts` (additive: optional `displayName`, which replaces the page's own breadcrumb entry and Service schema name only when a page sets it)
* `scripts/verify-sewer-cleaning-camera-inspection-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-sewer-cleaning-camera-inspection` row)

The combined sewer cleaning and camera inspection page was moved from the service hub template to Service Page Template v2, the fourth page on it. The route, page id, parent and indexability are unchanged; the H1 stays `Sewer Camera Inspection and Cleaning for Recurring Drainage Problems` (restored by owner direction), and the SEO title, hero chip and comparison row use `Sewer Cleaning & Camera Inspection`. The page gained a signals list, a "what a camera may show and cannot confirm" panel with a locating row, a five-step process with preparation, a "camera or cleaning first" decision panel, a seven-row comparison, a "what you receive and what to ask about" section and a 21-question FAQ in five groups. The owner-confirmed deliverables (recorded in chat on 2026-10-05) are stated as included when a camera is used: the inspection video and written findings, and nothing beyond those two. The page states no price, time, offer, warranty, licence or emergency service, carries no phone number or placeholder text, and links nothing to the unbuilt independent second-opinion page. Every template addition is an optional field that renders only when a page supplies it, and a comparison of the static export showed every other page's rendered HTML unchanged.

## DEC-127 - Video and Written Findings Confirmed as Company-Wide Deliverables

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (camera inspection, sewer cleaning and hydro jetting FAQs; `serviceDescription` on the four core service pages)
* sixteen market and location pages under `content/pages/` (St. Louis, San Diego and Las Vegas)
* `lib/schema/graph.ts`, `components/templates/PageShell.tsx`, `types/content.ts` (additive: optional `serviceDescription` on the Service node)
* `scripts/lib/service-page-checks.mjs` and the camera, cleaning, hydro jetting and cleaning + camera verify scripts

The owner confirmed that video is included when a camera is used, and that written findings are included, across all markets. The deliverable is not called a "report". Photos, narration, PACP/LACP coding, same-day delivery and "keep a copy" are not claimed. Surface marks, access beyond the cleanout, locating on every visit and hydro jetting on every visit remain unconfirmed and keep "ask" wording. Applied in commit `c013268` to 16 market and location pages and the camera, cleaning and hydro FAQs. Service JSON-LD descriptions were added to the four core service pages from each page's definition copy. Follow-up wording pass (process copy, hero alt text, shared band, core and audience copy) tracked separately.

## DEC-128 - Sewer Line Locating Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-sewer-line-locating` entry only)
* `types/content.ts`, `components/sections/service-v2/ServiceComparisonTable.tsx` (additive: optional `external` comparison-row flag, which renders a "Not our service" marker instead of "(this page)" only when a row sets it)
* `scripts/verify-sewer-line-locating-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-sewer-line-locating` row)

The sewer line locating page was moved from the service hub template to Service Page Template v2, the fifth page on it. The route, page id, parent and indexability are unchanged; the H1 is now `Sewer Line Locating` and the SEO title is `Private Sewer Line Locating: How It Works`. The page gained a five-item signals list, a "what a locate may give you, and what it is not" panel, a five-step process with an access and preparation list, a "locating or camera inspection" decision panel, a five-row comparison that includes the one-call utility process as a non-service row, a "what to ask for, and what to keep" section, four audience rows and a 23-question FAQ in four groups. Every depth statement is worded as an estimate, no maximum depth is stated, and no equipment brand, model or frequency is attributed to the business. The owner-confirmed deliverables (video when a camera is used, and written findings) are stated as included; surface marks, depth readings, access beyond the cleanout and locating as part of a camera visit stay worded as "ask". The 811 and one-call wording is deliberately qualified ("your state one-call program, often reached at 811, or your local utility") because the research packets do not cover private sewer lines and 811; it needs verification against the Missouri, California and Nevada programs before launch. The page states no price, time, offer, warranty, licence or emergency service, carries no phone number or placeholder text, and links nothing to the unbuilt independent second-opinion page. No business fact was added. Every template addition is an optional field that renders only when a page supplies it, and a comparison of the static export showed every other page's rendered HTML unchanged.

## DEC-129 - Drain Cleaning Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-drain-cleaning` entry only)
* `types/content.ts`, `components/templates/ServicePageTemplateV2.tsx`, `components/sections/service-v2/` (additive: optional `secondaryLimits`, `methodsAfterIndependent`, `situationsAfterFaq`, `relatedColumns`, `process.prep.access`, `audiences.eyebrow`, optional `methods.intro`, an `href` form of the independent band link, and optional `surface` props on the limits panel and methods table; each renders only when a page supplies it)
* `scripts/verify-drain-cleaning-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-drain-cleaning` row)

The drain cleaning page was moved from the service hub template to Service Page Template v2. The route, page id, parent and indexability are unchanged; the H1 is now `Drain Cleaning` and the SEO title is `Drain Cleaning for Slow and Clogged Drains`. The page gained a six-item signals list, a "what cleaning can and cannot fix" panel, a five-step process with an access and preparation block, a "cleaning and the camera are separate services" decision panel, a three-row methods table (cable cleaning, water jetting, camera inspection) with a limits column, a "what a camera can and cannot show" panel, a "what to ask for, and what to keep" section, three audience rows, a 24-question FAQ in six groups and a habits-that-cause-clogs list. The page states no price, time, offer, warranty, licence or emergency service, carries no phone number or placeholder text, and shows no evidence mosaic because no verified drain cleaning imagery exists. The owner-confirmed deliverables (video and written findings when a camera is used) are stated as included; the cleaning record stays worded as "ask". No business fact was added. A comparison of the static export showed every other page's rendered output unchanged.

## DEC-130 - Drain Cleaning Page Expanded and H1 Restored

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-drain-cleaning` entry only)
* `types/content.ts`, `components/templates/ServicePageTemplateV2.tsx`, `components/sections/service-v2/`, `components/sections/ServiceHubSections.tsx` (additive optional fields: `triage`, `terms`, `faqSurface`, `request.tellUs`, a plain comparison-row header, and surface options on the situations rows and FAQ)
* `scripts/verify-drain-cleaning-page.mjs`

Corrects DEC-129 for the drain cleaning page: the H1 is restored to the original `Drain Cleaning for Slow, Clogged, and Recurring Drains` (the SEO title stays `Drain Cleaning for Slow and Clogged Drains`). The page gained a "one drain or several" symptom table, a six-row terms list, a "what to tell us" list in the request block, and a 37-question FAQ in seven groups, including cost and duration answers that state no figure. No business fact was added; roof-vent access and toilet removal stay off the page. A comparison of the static export showed every other page's rendered output unchanged.

## DEC-131 - Pre-Purchase Sewer Inspection Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Medium
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-pre-purchase-sewer-inspection` entry only)
* `types/content.ts`, `components/templates/ServicePageTemplateV2.tsx`, `components/sections/service-v2/ServiceHeroRequestCard.tsx`, `components/sections/LeadFormSection.tsx` (additive optional fields: `messageLabel` and `extraServiceOptions`; each renders only when a page supplies it)
* `scripts/verify-pre-purchase-sewer-inspection-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-pre-purchase-sewer-inspection` row)

The pre-purchase sewer inspection page was moved from the service hub template to Service Page Template v2. The route, page id, parent, H1 (`Pre-Purchase Sewer Inspection`) and indexability are unchanged; the SEO title is `Pre-Purchase Sewer Inspection (Sewer Scope)`. The page gained a definition, six buyer signals, a "what it may show and what it cannot confirm" panel, a five-step process with an access and preparation block, an inspection-and-cleaning decision panel, the independent band, a five-row comparison, a "what to ask for, and what to keep" section, four evidence examples (the four approved camera-page slots), four audience rows, three market cards and a 29-question FAQ in five groups. The page states no price, duration, turnaround, offer, warranty, licence or emergency service, carries no phone number or placeholder text, and links no unbuilt page. No business fact was added.

Owner confirmations recorded 2026-10-05, applied on this page: a pre-purchase visit always uses a camera, so the inspection video and written findings are stated as included (DEC-127 covers the company-wide rule); the St. Louis contact-page timing sentence ("Note your inspection deadline when you request service, and we will work toward it. Confirm timing with your agent, since inspection periods are short.") is used company-wide, with no duration or delivery time; a pre-purchase inspection is a camera inspection and cleaning is a separate service ("If the camera cannot pass, ask what options apply."); "independent sewer inspection" stays unlinked until that page exists. A comparison of the static export showed every other page's rendered output unchanged.

## DEC-132 - Owner Confirms Company Equipment Names

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (one sentence each in the camera inspection, line locating and hydro jetting process steps)
* `data/business/hydro-images.ts` (alt text and dev-only subject spelling)
* `scripts/lib/service-page-checks.mjs` and the seven service-page verify scripts (equipment allow-list)
* `CLAUDE.md`, `docs/01-business-brand-foundation.md` (equipment rule wording)
* `components/sections/TrustBar.tsx` (accessibility fix: the scrolling wrapper is now a named, focusable region)

The owner confirmed five company products, by brand and model name only: RIDGID 7500; SeeSnake CS12x; SeekTech SR-20; SeeSnake Standard Camera Reel with TruSense; Mongoose 184LT trailer-mounted sewer jetter. Mongoose is a different brand from RIDGID, and the jetter is never described as a RIDGID product. The names may appear as plain mentions ("Our equipment includes ..."). No spec, capability figure, depth or frequency, claim about what a machine can find, claim about which machine is used on which visit, or "state-of-the-art" or "best" wording is confirmed or published. What the RIDGID 7500 is has not been confirmed; the repository's photo file names and alt text call a "K-7500" a drum or drain-cleaning machine, which is left as written and is not repeated in page copy. The verify scripts now allow exactly these spellings and the brand RIDGID on its own, and fail any other equipment brand, model or misspelling, and any equipment text in page JSON-LD. The shared trust strip's horizontal scroller was given a name, a region role and keyboard focus (axe `scrollable-region-focusable`); its content and layout are unchanged.

## DEC-133 - Equipment Names Phase 2: RIDGID K-7500 Confirmed, Shared Band Softened

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-132
**Affected Documents:**

* `content/pages/services.tsx` (one equipment sentence each in the sewer cleaning, cleaning and camera inspection, drain cleaning and pre-purchase process steps)
* `components/sections/IndependentProcess.tsx` (shared independent band wording)
* `scripts/lib/service-page-checks.mjs` (equipment allow-list spelling)

The owner confirmed that the "RIDGID 7500" named in DEC-132 is the RIDGID K-7500 drum or drain-cleaning machine already named in the repository's photo file names and alt text. The site spelling is `RIDGID K-7500`; the plain descriptor "drain-cleaning machine" is allowed. The names-only usage rules in DEC-132 are unchanged: no specs, capability figures, claims about what a machine can find, claims about which machine is used on a visit, or "state-of-the-art" or "best" wording. The word "professional-grade" was removed from the shared independent band, which now reads "RIDGID sewer camera equipment", matching the preventative maintenance page. Confirmed names were added to the four pages named above, one sentence per activity, only inside a process step that describes that activity. No other business fact was added.

## DEC-134 - Correction to DEC-132: Equipment Rule Recorded in CLAUDE.md

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-132, DEC-133
**Affected Documents:**

* `CLAUDE.md` (section 24)
* `docs/01-business-brand-foundation.md` (section 13.4 pointer line)

A review of DEC-132 found its statements accurate: `58176d1` did change `CLAUDE.md` and `docs/01`, but only as one-line pointers to DEC-132, and neither file listed the products. That left the full rule in the check script and the DEC text only, and the pointer named "RIDGID 7500", which DEC-133 later corrected to RIDGID K-7500. As of this commit, `CLAUDE.md` section 24 carries the full equipment rule (confirmed names in exact spelling, the plain-mention format, the never-published list, the no-JSON-LD rule and the `checkEquipmentNames` guard), and `docs/01` keeps one pointer line, updated to cite DEC-132 as amended by DEC-133 and the `CLAUDE.md` rule. No other mismatch was found in DEC-132 or DEC-133. No business fact was added or changed; the confirmed products and usage rules are exactly those in DEC-132 as amended by DEC-133.

## DEC-135 - Recurring Sewer Backup Diagnosis Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-recurring-sewer-backup-diagnosis` entry only)
* `types/content.ts`, `components/templates/ServicePageTemplateV2.tsx`, `components/sections/CameraImageSlot.tsx`, `components/sections/service-v2/` (`SignalList`, `LimitsPanel`, `ProcessTimeline`, `DecisionPanel`): additive optional fields only (`causes`, `hero.slot`, `definition.image`, `limits.image`, `process.prep.secondImage`, `decision.table`, and `surface`, `numbered` and `density` options). Every other page's static export is unchanged.
* `data/business/recurring-images.ts` (new), `data/business/hub-images.ts`: seven pending-photography slots, shown only while the slot flag is on
* `scripts/verify-recurring-sewer-backup-diagnosis-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-recurring-sewer-backup-diagnosis` row)

The recurring sewer backup diagnosis page was moved from the service template to Service Page Template v2. The route, page id, parent, H1 (`Recurring Sewer Backup Diagnosis`) and indexability are unchanged; the SEO title is `Recurring Sewer Backup Diagnosis`. The page gained a definition with the residential scope box, seven symptoms, a causes list, a "may document / cannot confirm" panel, a six-step process with an access and preparation block, a cleaning, camera and locating comparison with a "where to start" list and a hydro jetting note, an independent band, a seven-item ask list with a "why keep them" panel, three related situations, three market cards and a 29-question FAQ in five groups. The old copy claims that diagnosis "establishes the mechanism", that locating makes a defect position "known rather than approximate", and that diagnosis shows "whether cleaning can manage it or whether it will need addressing structurally" were removed. The page names no equipment, states no price, duration, interval, offer (apart from the DEC-088 wording, see DEC-136), guarantee, warranty, licence or emergency service, carries no phone number or placeholder text, and links no unbuilt page. The independent second-opinion page is not built, so it is neither linked nor listed in the related cards. No business fact was added. The owner confirmation of 2026-10-05 applies: when a camera is used, the inspection video and written findings are included.

## DEC-136 - DEC-088 Free-Estimate and Same-Day Wording Extended to the Recurring Sewer Backup Diagnosis Page

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-088
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-recurring-sewer-backup-diagnosis` entry only)
* `scripts/verify-recurring-sewer-backup-diagnosis-page.mjs`

On 2026-10-05 the owner agreed that the DEC-088 free-estimate and same-day wording may appear on the recurring sewer backup diagnosis page, in exactly three places and nowhere else on it. The cost FAQ ("How long does it take, and how much does it cost?") and the final request intro each carry "Ask about a free estimate before scheduling." The same-day FAQ ("Can you come the same day, and is this emergency service?") carries "Same-day appointments can be arranged when scheduling permits, Monday through Friday, 8:00am to 4:00pm. Not available on weekends. We do not offer 24/7 or emergency service." The verify script fails if either string appears anywhere else on the page or is reworded. No financing, warranty, price, response-time or emergency claim is added; DEC-088 is not extended to any other page by this entry.


## DEC-137 - Preventative Sewer Maintenance Page Migrated to Service Template v2

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/services.tsx` (the `svc-preventative-sewer-maintenance` entry only)
* `types/content.ts` (one optional `navLabels` key, `audiences`)
* `data/business/preventative-images.ts` (new), `data/business/hub-images.ts`: three pending-photography slots, shown only while the slot flag is on
* `scripts/verify-preventative-sewer-maintenance-page.mjs` (new)
* `docs/04-master-page-build-list.md` (`svc-preventative-sewer-maintenance` row)

The preventative sewer maintenance page was moved from the service template to Service Page Template v2. The route, page id, parent, H1 (`Preventative Sewer Maintenance`) and indexability are unchanged; the SEO title is `Preventative Sewer Maintenance and Cleaning`. The page gained a definition with the residential scope box, six signs, a "may document / cannot confirm" panel, a six-step process with a preparation list, a camera-first or cleaning-first panel, a five-row comparison, a five-item ask list with a "keep your records" panel, four audience rows, three market cards and a 16-question FAQ in six groups. The page names no equipment of its own, states no price, duration, interval, offer, guarantee, warranty, licence or emergency service, carries no phone number or placeholder text, and links no unbuilt page. The shared independent band renders with no page override. The owner confirmation of 2026-10-05 applies: the inspection video and written findings are included. No business fact was added.

The following were removed from the live copy and are owner-pending content changes: the "Where it fits for commercial properties" block, the property-manager and commercial audience rows, the equipment-naming override of the independent band, and the "we recommend an interval" wording (replaced by "if an inspection does not support a recurring schedule, we will say so").


## DEC-138 - Recorded: Independent Band Equipment Wording and the Three Markets Confirmed

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Amends:** none (records existing decisions)
**Affected Documents:** none (no code change)

The owner confirmed two points, recorded here so they are not re-raised in later page reviews. First, the sentence "We use RIDGID sewer camera equipment to examine the line..." in the shared independent band (`IndependentProcess`) is owner-approved under DEC-132 as amended by DEC-133; page verify scripts may allow-list that exact sentence. Second, the three markets are St. Louis, San Diego and Las Vegas. The company-wide inspection counter (145,000+ inspections performed, 8,000+ per year) was checked on 2026-10-05: the source constants in `data/business/organization.ts` were already correct and no value was changed. No business fact was added or changed. The owner also confirmed that the company-wide experience counter strip (145,000+ inspections performed, 8,000+ per year, 3 markets served, Since 2011) intentionally appears on every page that renders it, including the Las Vegas pages, because it is one company offering the same services in multiple locations; it is separate from the St. Louis-only "100,000+" claim (DEC-072), which does not change.


## DEC-139 - DEC-088 Free-Estimate and Same-Day Answers Carried on Service + Location Pages in All Three Markets

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Low
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-088, DEC-136
**Affected Documents:**

* `content/pages/sl-henderson-hydro.tsx`, `content/pages/sl-henderson-backup.tsx` (cost and same-day FAQ entries no longer skipped)
* `content/pages/service-location-shared.ts`, `content/pages/service-location-upgrade.ts` (the merge carries the service page's FAQ answers as published)

On 2026-10-05 the owner directed that the cost and same-day FAQ answers carrying the DEC-088 wording appear, as published on each service page, on the service + location pages in St. Louis, San Diego and Las Vegas. The wording is carried verbatim from the service page, with its weekday hours and weekend exclusion intact. No new claim is authorised: the body copy of these pages makes no free-estimate, same-day, emergency or response-time claim, and `CLAIMS_REQUIRING_VERIFICATION` continues to govern every other appearance.

The owner also directed that every service + location page show the source location page's "Sources" list with its last-reviewed date, and that the company phone number may appear in the body text of the cleaning and drain cleaning pages.


## DEC-140 - All Service + Location Pages Indexable and in the Sitemap

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Moderate
**Decision Owner:** Business owner (Sedrick)
**Amends:** none (CLAUDE.md §17, §21 still apply to future cohorts)
**Affected Documents:**

* `data/pages/approved-pages.ts` (the eight Henderson batch 1 records set `indexable: true`)
* `data/pages/pages.ts` (`EXPECTED_INDEXABLE_COUNT` 74 to 82)

On 2026-10-05, after reviewing Henderson batch 1, the owner directed that every service + location page be indexable and included in the sitemap. This covers the 15 pages already live and the eight Henderson pages added in batch 1, and every service + location page built in later batches. It overrides the earlier plan to promote pages by cohort.

---

## DEC-141 - Location Pages and Service + Location Pages Move Under /locations/

**Date:** 2026-10-05
**Status:** APPROVED
**Impact:** Major (URL restructuring)
**Decision Owner:** Business owner (Sedrick)
**Amends:** `05-url-routing-strategy.md` §22-24 (service + location pattern), DEC-061 trailing-slash convention unchanged
**Affected Documents:**

* `data/pages/approved-pages.ts` (location and service + location pathnames)
* `lib/routing/*`, `app/locations/[market]/[...segments]/page.tsx` (new catch-all)
* hard-coded internal links in `content/`, `components/`, `scripts/`

The owner directed that location pages and service + location pages sit under `/locations/`:

```text
/locations/{market}/{location}/                  e.g. /locations/las-vegas-nv/north-las-vegas/
/locations/{market}/{location}/{service}/        e.g. /locations/las-vegas-nv/north-las-vegas/sewer-camera-inspection/
```

Unchanged: market hubs (`/{market}/`), market contact pages (`/{market}/contact/`) and the St. Louis market-specific service (`/st-louis-mo/sewer-lateral-inspection-reporting/`). The owner asked for the published URLs to be rewritten in place. No redirects from the old paths were added (see CLAUDE.md §46, §52: location hubs were live and may carry search equity or GBP links; confirm whether 301s from the old paths are wanted).

## DEC-142 - Commercial Services Removed; Property Managers and Multifamily Retained as Residential Audiences

**Date:** 2026-10-12
**Status:** APPROVED
**Impact:** Major (business positioning, URL removal)
**Decision Owner:** Business owner (Sedrick)
**Amends:** earlier decisions that treated commercial services as active; `04-master-page-build-list.md` §5 and §56 counts; the service, location, matrix and audience registries
**Affected Documents:**

* `CLAUDE.md` and docs 00 through 21
* `data/services/master-service-registry.json`, `data/locations/master-location-registry.json`, `data/matrices/*`
* `data/pages/*`, `data/navigation/navigation.ts`, `lib/analytics/*`, `lib/routing/*`, `types/*`
* `app/`, `components/`, `content/` (commercial route, template and content deleted; wording and links updated)

**Reason:** owner positioning decision. The Sewer Pros does not list or market commercial services.

Commercial services and pages removed; property managers and multifamily retained as residential-focused audiences; real estate unchanged (home buyers, home sellers, real estate agents, home inspectors, pre-purchase inspection, second opinion and comparison content). Investors stay where residential. Mission Valley and every other location page stay.

What was removed:

* The `/commercial/` hub and its five service pages (sewer camera inspection, sewer cleaning, hydro jetting, drain cleaning, preventative maintenance). The static build went from 206 to 200 pages and the sitemap from 203 to 197 URLs.
* The seven `svc-commercial-*` service records (18 services became 11), the commercial hub record, and the `commercial_applicability` field.
* The commercial audience ids (`aud-facility-managers`, `aud-restaurants`, `aud-commercial-property-owners`) and the commercial-only audience statuses and types.
* 4,053 commercial rows from the service + location matrix (10,422 became 6,369 relationships), the `location_commercial_matrix` column, the `commercial_matrix` field on all 579 locations, and the commercial, restaurants and hospitality location tags. The `commercial_or_mixed_use_district` location type is now `mixed_use_district`.
* The Commercial header and footer links, the commercial cards on the home page and market hubs, the commercial Contact form option (now a rental or multifamily option), and every commercial FAQ, CTA and form.
* Analytics values: lead type `commercial`, form type `commercial_service`, content cluster `commercial`, and any commercial audience_id.
* Commercial wording from titles, descriptions, body copy, structured data and the Mission Valley pages. Municipal program wording that names commercial property as outside a City program is kept as local fact.

Legacy thesewerpros.com commercial URLs are handled under PENDING-010. No redirect was created for a URL that could not be verified.

Superseded wording: where an earlier entry describes commercial services, pages or audiences as active, this decision governs.

## DEC-143 - Owner Confirmations for the Multifamily Section on /for/property-managers/

**Date:** 2026-10-12
**Status:** APPROVED
**Impact:** Minor (confirms existing copy; no page change)
**Decision Owner:** Business owner (Sedrick)
**Amends:** none. Builds on DEC-142.
**Affected Documents:**

* `docs/owner-confirmed-service-deliverables.md` (new)
* `docs/multifamily-verification.md`

**Reason:** the multifamily section and FAQs added to `/for/property-managers/` (`#multifamily`) made two claims that the registries did not state. The owner confirmed both.

Confirmed:

* Pre-purchase sewer inspection is offered for a duplex, fourplex or multi-unit home.
* The covered multifamily building types are duplexes, fourplexes and residential apartment buildings.

The properties remain residential-focused (DEC-142). No page copy changed with this entry.

## DEC-144 - IMG-12 Approved as Generated, Including the Visible Machine Label

**Date:** 2026-10-12
**Status:** APPROVED
**Impact:** Minor (one image file; no page copy changed)
**Decision Owner:** Business owner (Sedrick)
**Amends:** none
**Affected Documents:**

* `docs/image-shot-list.md`, `docs/image-placeholder-inventory.md`, `docs/shoot-day-schedule.md`
* `public/images/shared/equipment/the-sewer-pros-drain-machine-at-floor-drain-4x3.webp`

**Reason:** the image for IMG-12 (drain machine at a floor or tub drain) shows a legible label on the machine leg that is not an approved equipment name. It had been held for that reason. The owner approved the image as generated, with the label, for this file only.

Recorded: the image was not edited, blurred or regenerated. The label is not named in alt text or in any page copy, and it is not treated as a confirmed equipment name anywhere. The approval covers this file only; any other file with legible non-approved lettering is still subject to the privacy check. The 8 hub cards and 16 drain-cleaning service + location problem cards that use it were wired the same day, which cleared the last 24 placeholder boxes.

## DEC-145 - Generated Images Approved for All Image Slots; Real Photos Are an Optional Upgrade

**Date:** 2026-10-12
**Status:** APPROVED
**Impact:** Minor (image provenance policy; no page copy changed by the decision)
**Decision Owner:** Business owner (Sedrick)
**Amends:** extends DEC-144, which approved one generated file (IMG-12) with a visible machine label
**Affected Documents:**

* `CLAUDE.md` (image rules), `docs/launch-checklist.md` (new)
* `docs/image-shot-list.md`, `docs/shoot-day-schedule.md`, `docs/wiring-review.md`

**Reason:** the owner decided that generated images are acceptable for every image slot on the site, including the slots that depict a technician, report, tablet, agent or monitor footage. Real photographs are an optional upgrade, starting with IMG-05 (178 boxes on 144 pages).

Recorded: equipment shown in the images is owner-approved. Generated images may be used as illustrations. They must not be presented as a real customer job, a real inspection finding, a real report, a real customer or a real technician, so alt text, captions and nearby copy describe the scene only. The rule and the optional upgrade are on the launch checklist (`docs/launch-checklist.md`) and in `CLAUDE.md`. The owner specifically approved the eight generated files that depict reports, tablets, monitor footage or paperwork (IMG-04, IMG-05, IMG-06, IMG-07, IMG-10, IMG-18, IMG-20, IMG-21), none of which shows a person, with the guardrail that nearby copy must not present them as real jobs, findings, reports, customers or technicians (Oct 12, 2026).

## DEC-146 - SMS Consent Copy on the Lead Forms (Original Sender Name, Corrected in DEC-161)

**Date:** 2026-10-12
**Status:** APPROVED
**Impact:** Minor (form copy; no backend change)
**Decision Owner:** Business owner (Sedrick)
**Amends:** none; does not change PENDING-018
**Affected Documents:**

* `docs/17-conversion-architecture.md` section 125, `CLAUDE.md` section 42
* `lib/forms/sms-consent.ts`, `components/sections/SmsConsent.tsx`, `components/sections/ContactForm.tsx`, `components/sections/SurveyLeadForm.tsx`, `lib/forms/submit-lead.ts`

**Reason:** the owner provided the SMS consent wording and named a sender; that business name was wrong and was replaced by The Sewer Pros in DEC-161 (version `sms-consent-v2`). Two separate optional checkboxes (non-marketing and marketing) were added to the lead forms that collect a phone number.

Recorded: the two consent strings are used exactly as the owner wrote them and live in one constants file with a version id (`sms-consent-v1`, 2026-10-12); a wording change is a new version, not an edit in place. Neither box is checked by default or required, and the forms submit with both unchecked. The block sits under the phone and preferred-contact fields. The "See our Privacy Policy and Terms." line is built but not shown, because no privacy or terms page exists yet and no policy text was written. Consent values are in the lead payload only and never go to analytics.

## DEC-147 - Leads Go to GoHighLevel Through a Cloudflare Pages Function

**Date:** 2026-10-12
**Status:** APPROVED
**Impact:** Moderate (lead handling; resolves the build side of PENDING-018)
**Decision Owner:** Business owner (Sedrick)
**Amends:** PENDING-018; builds on DEC-146
**Affected Documents:**

* `docs/ghl-lead-setup.md` (new), `docs/17-conversion-architecture.md` section 126, `CLAUDE.md` section 42
* `functions/api/lead.ts`, `lib/forms/lead-server.ts`, `lib/forms/submit-lead.ts`, `components/sections/ContactForm.tsx`, `components/sections/SurveyLeadForm.tsx`

**Reason:** the owner directed that lead form submissions become GoHighLevel contacts. The site is a static export, so the GHL call runs in a Cloudflare Pages Function with the token in an environment variable, never in browser code.

Recorded: submissions are upserted by phone or email (no duplicates), tagged `website-lead`, the form type and the market, with the market and page path in custom fields. SMS consent is stored as two custom fields (true only if the box was checked), the consent wording version (`sms-consent-v1`) and a UTC timestamp generated by the server at receipt. Consent is never inferred from the Call or Text preference, no marketing tag is added, and GHL Do Not Disturb is not set because the docs describe it as a channel block, not a consent record. Every lead goes to one GHL location; per-market routing is a marked placeholder. The function returns only success or error, and logs only a request id and status codes: no names, phone numbers, consent values or secrets. Cloudflare Turnstile is a follow-up that needs dashboard keys.

---

---

# 26. Decision Quality Standard

A decision entry should be useful months later.

It should explain:

* what changed
* why
* what it affects

Avoid entries such as:

```text
Changed hero spacing.
```

That belongs in Git.

Useful decision:

```text
Changed project governance from pre-build page approval to build-first / indexation-controlled architecture because the prior gates were blocking normal implementation.
```

That belongs here.

---

# 27. Reserve Future Decision Numbers

The next available decision ID after the current register is:

```text
DEC-097
```

Use sequential IDs for new material decisions.

Do not reuse old numbers.

## Numbering History

The register is append-only and its numbering reflects that history:

```text
DEC-001 .. DEC-060
Foundational project decisions.
Several were revised in place when the build-first model
superseded the earlier pre-build approval interpretation
(notably DEC-015, DEC-016, DEC-018, DEC-019).

DEC-061 .. DEC-089
Operational decisions made during the build.
These IDs are cited directly by application code and
configuration and must not be reassigned.
DEC-086 was never issued.

DEC-090 .. DEC-095
Build-first governance decisions.
```

An earlier draft of this register renumbered the build-first governance
decisions into the DEC-061..066 range, which collided with the
operational decisions already cited in code. That collision is corrected
here: the operational decisions keep their original IDs, and the
governance decisions were moved to DEC-090..095.

---

# 28. Final Governing Principle

> **The Decisions & Change Log exists to preserve important strategic memory, not to govern every implementation action. Record material changes to business capabilities, primary markets, local entity status, core positioning, major architecture, production domain, and other foundational decisions. Let Git, structured registries, the page inventory, and normal project files handle routine evolution. Claude and Claude Code should continue ordinary work without waiting for a decision-log entry unless the work requires a genuine material business or production decision.**

## DEC-148 - Free Second Opinion Replaces the Free Estimate Wording Site-Wide

**Date:** 2026-10-27
**Status:** APPROVED
**Impact:** Moderate (public offer wording)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-088, DEC-136, DEC-139 (wording only; those entries stay as historical record)
**Affected Documents:**

* `data/business/offers.ts`, `data/business/organization.ts` (`CLAIMS_REQUIRING_VERIFICATION`), `content/pages/core.tsx`, `content/pages/services.tsx`, `CLAUDE.md` section 37, `docs/14-content-specification.md`, `docs/17-conversion-architecture.md`, the page verify scripts

**Reason:** the owner directed that "free estimate" be replaced by "free second opinion" everywhere it is published. "Free estimate" is no longer used on the site.

Recorded: the DEC-088 scoping still applies. The offer is stated as "Ask about a free second opinion before scheduling" and may be hedged ("may be available") but not tightened. No price, discount or other free-service claim is authorized. Cost answers now read "If cost is the concern, ask about a free second opinion before scheduling." The same-day FAQ no longer carries the offer sentence. `'free second opinion'` replaces `'free second opinions'` in `CLAIMS_REQUIRING_VERIFICATION`, so the guard still governs every appearance outside the DEC-088 and DEC-139 placements. Anchors, IDs, slugs, analytics names and form mappings were not touched.

---

## DEC-149 - Reviews From Both Google Profiles Show Sitewide; /reviews/ Page Added

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Moderate (public proof presentation and one new indexable page)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-084, DEC-085, DEC-100, DEC-103 (scope only; DEC-028 stays in force)
**Affected Documents:**

* `data/reviews/reviews.ts`, `data/reviews/google-reviews.json`, `components/sections/ReviewMarquee.tsx`, `components/sections/ReviewsBrowser.tsx`, `components/templates/ReviewsPageTemplate.tsx`, `app/reviews/page.tsx`, `data/pages/approved-pages.ts`, `data/pages/pages.ts` (page counts 198 to 199, indexable 197 to 198), `data/navigation/navigation.ts`, `docs/04-master-page-build-list.md`

**Reason:** The Sewer Pros is one company across St. Louis, San Diego and Las Vegas. The owner directed that reviews from the St. Louis and San Diego Google Business Profiles may appear on any page, with no market-scoping, and asked for a `/reviews/` page and a Reviews link in the footer.

Recorded:

* **Data.** Both profiles were read live on 2026-11-22 (St. Louis 596 listed, San Diego 284 listed and 283 readable). All 879 readable reviews (440 written, 439 rating-only) are in `google-reviews.json` with a verified star value, the reviewer's profile link and a `market` field recording the profile each was written on. `market` is provenance, not a display restriction.
* **Rating snapshot.** 4.9 from 879 ratings read, as of 2026-11-22 (distribution 853/11/0/1/14; implied mean 4.9204). The count is ratings read, not Google's listed total of 880. Visible text only. DEC-028 still bars `Review` and `AggregateRating` markup.
* **Withheld from the carousel and /reviews/.** 15 of 440 are listed by name with a reason in `excludedReviews`: the 1 to 2 star reviews, which the site was already leaving out. All stay public on Google. 425 written reviews are published. A first pass also withheld 32 positive reviews that mention same-day or short turnaround, competitor price comparisons, free work, weekends, repair, installation, digging or commercial work; the owner reviewed that list on 2026-11-22 and approved showing them. That approval covers a customer's own words only. The company's own copy remains bound by DEC-035, DEC-036, DEC-083 and CLAUDE.md sections 24 and 28.
* **Rating-only reviews.** The 439 reviews with a star score and no text (430 five-star, 9 four-star) are published on `/reviews/` as full cards in the same style, with no placeholder text, at the owner's direction on 2026-11-22. They are excluded from the carousel, which carries written quotes only. In total 864 reviews are published: every 4 and 5 star review. The page has a Review type filter (all, written, star ratings only).
* **No office implied.** Showing a San Diego review elsewhere implies no San Diego or Las Vegas office or profile (CLAUDE.md sections 10-11).
* **New page.** `/reviews/` (`core-reviews`), indexable, filterable by profile and theme, with a link to each profile on Google.
* **Footer.** Reviews added to the Company group.

---

## DEC-150 - Second Opinion Defined as a Review of the Customer's Existing Report or Video

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Moderate (how a service is described)
**Decision Owner:** Business owner (Richard)
**Amends:** DEC-148 (wording of the offer's description only)
**Affected Documents:**

* `components/sections/IndependentProcess.tsx`, the 16 location page content files (`secondOpinion` block), `content/pages/core.tsx`, `content/pages/las-vegas.tsx`, `content/pages/about.tsx`, `content/pages/comparisons.tsx`, `content/pages/audiences.tsx`

**Reason:** The owner explained on a recorded call that the second opinion is a review of another company's inspection report or video that the customer already has, usually without a visit to the property, and asked for a more forceful independence message.

Recorded:

* **Definition.** A second opinion is a review of a report or video the customer already holds. There are three outcomes: we agree with the recommendation, we disagree, or the video is too unclear to tell and we recommend a new inspection. A site visit is not always needed.
* **Independence.** The Sewer Pros has no vested interest and does not perform repairs or replacements. If our opinion is that a line needs repair, we say so because that is what the evidence shows. The message rests on having nothing to sell, never on accusing other contractors.
* **Copy changed.** The fixed second opinion block on location pages (new supporting line, new sentence on repair opinions), the shared default in `IndependentProcess`, the second opinion FAQ answers on the home and Las Vegas pages and the About page, the buyer's-inspector FAQ on the home seller page, and the independent vs repair comparison page.
* **Still open.** Where "free second opinion" may appear is a separate question and remains governed by DEC-088 and DEC-148 placement scoping. Also open: what "free" covers, accepted report formats and how to send them, turnaround, whether contractor quotes are reviewed, and any limits on who qualifies. None of these appear in live copy.
* **No page yet.** No dedicated second opinion page exists (`svc-independent-sewer-second-opinion` is a Phase 2 candidate). It is built separately.

---

## DEC-151 - Independent Sewer Second Opinion Page Built; New Allowed Placement for the Hedged Free Second Opinion

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Moderate (one new indexable service page and one new placement for an offer wording)
**Decision Owner:** Business owner (Richard)
**Amends:** DEC-148 (placement list only)
**Affected Documents:**

* `data/pages/approved-pages.ts`, `data/pages/pages.ts` (page counts 199 to 200, indexable 198 to 199), `content/pages/services.tsx`, `data/business/organization.ts` (placement comment), `lib/links/faq-links.tsx`, `content/pages/comparisons.tsx`, `scripts/verify-independent-sewer-second-opinion-page.mjs`, docs 04, 05 and 06

**Reason:** the owner's recorded direction and the approved page copy outline call for a dedicated page for the independent second opinion (`svc-independent-sewer-second-opinion`, registry Phase 2 candidate).

Recorded:

* **Route.** `/services/independent-sewer-inspection-second-opinion/`, the registered slug (05 section 41A). Service Page Template v2. Launch, indexable. Page record parent `hub-services` like every service page; the registry service parent is `svc-sewer-cleaning-camera-inspection` (`parent_service_id`).
* **Allowed placements for "free second opinion" after this entry:** the homepage offer card (`offers.ts` via `ConfidenceModule`), the pinned cost-FAQ and request-intro sentences on the hydro jetting and recurring sewer backup diagnosis pages, and this page. On this page only the hedged wording is used: "Ask about a free second opinion before scheduling." and "a free second opinion may be available on an inspection report or video you already have". Never in the title, meta description or H1. The CTA label is "Ask About a Free Second Opinion". No other page is added.
* **Still open.** What "free" covers, accepted report formats and how to send them, whether contractor quotes are reviewed, turnaround, and any limits on who qualifies. None appear in live copy. Where "free second opinion" may appear beyond the placements above remains a separate question.
* **Site OS sequence: partial waiver.** The page was built before the full numbered sequence. Waived for this build only: Prompts 01 (keyword research), 09 (entity and topical authority), 02 (outline) and 04 (gap fix); the owner's outline stands in for 02 and 04. Reasons: the copy comes from the owner's own recorded direction, the repo holds no keyword volumes, and 01, 09 and 11 need Keyword Planner data and a live SERP review. Not waived, to run strategy-side against the built page: 03 (ten-metric scoring), 11 (SERP and competitor analysis), 20 (visibility and conversion alignment) and 13 (editorial pass); gaps are fixed in a follow-up. Blocked and carried forward: 01 and 09 until a Keyword Planner export for the second opinion terms exists. Build-list status: launch, "sequence pending (03/11/20/13)". The page has not completed the full sequence.
* **Keyword and entity brief (2026-11-22).** A SERP-only brief for Prompts 01 and 09 was received. Keyword Planner returned no usable data, so no search volume is claimed anywhere and demand is unverified. Primary keyword "sewer second opinion"; the question-led FAQs on the page come from that brief. Not targeted: replacement cost, trenchless, pipe bursting or lining terms, "free sewer inspection". No market variants of this page now; revisit after 4 to 8 weeks of Search Console data or when a volume source exists.
* **Open owner question, entity.** A third-party review listing (reviews.listen360.com/the-sewer-pros-san-diego) shows a business named "The Sewer Pros" with a San Diego address, phone number and about 3,000 reviews. It is not verified as this company. Until the owner answers, treat it as a third party: its address, phone and review counts are not used on the site (CLAUDE.md sections 10, 11 and 24).
* **Not changed.** The fixed second opinion block on location pages, the home process band, site-wide CTAs, `offers.ts`, `IndependentProcess` labels, and the comparison page title, meta and H2 (those belong to the editorial audit apply run). Link from the location block: link once verifiers allow.

---

## DEC-152 - Experience Counter Strip Figures Approved Sitewide

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Moderate (public company figures on 190 pages)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-071 (the per-market founding-year handling, for the pages that currently show 2011 only)
**Affected Documents:**

* `data/business/organization.ts` (`inspectionVolume` and `foundingYear` comments only; values unchanged), `scripts/verify-stats-band.mjs` (new)

**Reason:** the experience counter strip shows 145,000+ inspections, 8,000+ per year and "Since 2011" on 190 of 202 built pages, while the only approval on record was a code comment scoped to the homepage. The owner approved the figures for every page that renders the strip.

Recorded:

* **Approved:** `inspectionVolume` (145,000 total, 8,000 per year) and `foundingYear` 2011 on every page family that renders `ExperienceCounterStrip`: site pages (home, About, Contact, Services hub and the service pages, audience pages, Resources, Locations hub), the three market hubs and market contact pages, the location pages, and the service-plus-location pages in all three markets.
* **Supersedes:** the homepage-only scope in the `inspectionVolume` code comment, and DEC-071's per-market year handling for the pages that show 2011 today, including the San Diego and Las Vegas service-plus-location pages, the San Diego hub and contact page, and the Las Vegas contact page.
* **Unchanged:** the per-market handling on the San Diego location pages (Since 2015) and on the Las Vegas hub and location pages (no year) is not changed here. Whether to harmonize it is left to the owner. The new verifier encodes those two exceptions explicitly.
* **Still not allowed:** "Since 2011" must not become a derived "X years of experience" claim (01 section 35). "Over 100,000 camera inspections" (DEC-072) stays St. Louis only and is a separate claim.
* **Guard:** `scripts/verify-stats-band.mjs` (part of `npm run verify`) checks that every built page with the strip shows the `organization.ts` values, apart from the two exceptions above.

---

## DEC-153 - San Diego Google Business Profile Exists and Belongs to the Company

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Moderate (entity and local SEO documentation)
**Decision Owner:** Business owner (Sedrick)
**Amends:** earlier statements that no San Diego GBP was identified (01 section 21, 07, 11, 15, CLAUDE.md section 10)
**Affected Documents:**

* `CLAUDE.md`, `docs/00`, `01`, `02`, `03`, `07`, `08`, `11`, `15`, `20` and `21` (documentation only; no code, data or content changed)

**Reason:** the owner confirmed on 2026-11-22 that a San Diego Google Business Profile exists and belongs to the company.

Recorded:

* **Supersedes** the statements that San Diego has no GBP or "no current GBP identified", and the "organic-first because no GBP exists" reasoning in the post-launch roadmap.
* **Still in force:** no San Diego office, storefront, branch, public street address or map pin is published until the owner approves how the San Diego address is displayed. The profile data suggests a street address, but its public visibility is not confirmed. No `LocalBusiness` schema, address, map or new Organization location is added by this entry.
* **Data follow-up (same day):** `gbpStatus` for San Diego in `data/markets/markets.ts` was `'none_identified'` and is now `'existing_type_unconfirmed'` (the profile exists; storefront or service-area type is not recorded). Its only reader, `permitsLocalBusinessEntity()` in `types/business.ts`, has no callers and returns true only for `'verified_physical_location'` with a physical location, so no LocalBusiness entity, address or schema location results. The San Diego comments in `data/markets/markets.ts` and `content/pages/san-diego.tsx` (a code comment, not rendered copy) and `docs/11` section 62 were updated. Las Vegas stays `'none_identified'`.
* **Review figure:** the third-party review aggregation page (`reviews.listen360.com/the-sewer-pros-san-diego`) is the company's. The displayed review figure still comes only from `ratingSnapshot` in `data/reviews/reviews.ts` (DEC-149). The aggregation page's higher count is not used anywhere.

---

## DEC-154 - Noindex Header for the pages.dev Hosts Only

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Low (hosting header; no change to the production domain)
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `public/_headers` (new), `scripts/verify-headers.mjs` (new)

**Reason:** the static export is also served on `the-sewer-pros-site.pages.dev` and per-deployment preview hosts. They answered `robots: index, follow`, and the canonical to the www host was the only protection against indexing.

Recorded:

* `public/_headers` sends `X-Robots-Tag: noindex` for `https://:project.pages.dev/*` and `https://:version.:project.pages.dev/*` only. There is no catch-all rule, so `thesewerpros.com` and `www.thesewerpros.com` get no noindex header. Canonicals stay on `https://www.thesewerpros.com`.
* `scripts/verify-headers.mjs` (part of `npm run verify`) checks that `out/_headers` exists, carries the two host-scoped rules and has no unscoped noindex.
* No Cloudflare dashboard setting and no robots meta tag was changed. Owner check after deploy: `curl -I https://the-sewer-pros-site.pages.dev/` should show `x-robots-tag: noindex`, and `curl -I https://www.thesewerpros.com/` must not.

---

## DEC-155 - Second Opinion Intake: The Business Contacts the Client

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Low (how the offer is described on one page)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-150 (open question on formats and how to send)
**Affected Documents:**

* `content/pages/services.tsx` (second opinion page: step 2 and one new FAQ), `scripts/verify-independent-sewer-second-opinion-page.mjs` (FAQ count 13 to 14)

Recorded:

* **Intake.** For the second opinion offer, the business contacts the client and assesses what report, video and format the client has. No fixed formats, turnaround or limits are promised in advance.
* **Copy.** Step 2 reads "We contact you, ask what report or video you have and what format it is in, and explain what we can review." A new FAQ, "How do I send the report or video?", sits after "What do I need to send?" in the basics group.
* **Still open and not in copy:** turnaround, whether contractor quotes are reviewed, and what "free" covers. The hedged "free second opinion" placements (DEC-151) are unchanged and no new "free" was added.

---

## DEC-156 - One Company Founding Year (2011) on the Experience Counter Strip

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Moderate (public company figure on 190 pages)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-152 (the two per-market exceptions), DEC-071 and 01 section 20 as they applied to the counter strip
**Affected Documents:**

* `components/sections/ExperienceCounterStrip.tsx` (the per-page `foundingYear` prop is removed), `components/templates/LocationPageTemplate.tsx`, `MarketPageTemplate.tsx`, `RichLocationComposition.tsx` (override removed), `scripts/verify-stats-band.mjs` and the page verifiers that pinned the old behavior

**Reason:** the owner confirmed that the company has been in business since 2011 and directed that this date be used.

Recorded:

* **One year.** Every page that renders `ExperienceCounterStrip` shows "Since 2011" from `foundingYear` in `data/business/organization.ts`. The San Diego override (2015) and the Las Vegas override (no year) are removed. Result: 2011 on all 190 pages that render the strip.
* **What the strip is.** A company-wide statement: the same service since 2011. It does not license a derived "X years of experience" claim (01 section 35). It does not claim a local office, a local operating history or a local review count in San Diego or Las Vegas.
* **Unchanged.** The strip's wording, its figures (145,000+, 8,000+, 3 markets) and the other places that print a market year. Market-level `foundingYear` values in `data/markets/markets.ts` are still read by page copy and other components, so they stay; those lines are reported for the owner.
* **Guard.** `scripts/verify-stats-band.mjs` now requires the same year on every page. The Las Vegas and San Diego page verifiers still scan the page's own copy for St. Louis values and forbidden strings, with the company-wide strip excluded from those scans.

---

## DEC-157 - Remaining "Since 2015" Copy Aligned to the Company Founding Year

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Low (copy alignment under DEC-156)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-156 (same decision, extended to visible copy), DEC-071 (the San Diego founding year)

Recorded:

* **Same decision.** The company has delivered the same service since 2011, and that one year is used everywhere. DEC-156 covered the counter strip; visible copy on San Diego pages still said "since 2015" and contradicted the strip on the same page.
* **Wording.** Company-level, reading `foundingYear` from `data/business/organization.ts`: "Serving the San Diego area. The Sewer Pros has delivered the same service since 2011." Copy never says "serving San Diego since 2011". It claims no San Diego or Las Vegas office, local operating history or review count.
* **Changed.** The seven San Diego location pages (trust list), the San Diego hub (intro and proof card), the five San Diego cleaning service-plus-location pages, and the market contact stats band label ("The same service since").
* **Data.** The San Diego `foundingYear` (2015) is removed from `data/markets/markets.ts`; the field is optional. St. Louis keeps its entry and Las Vegas keeps 0. Las Vegas still shows no year cell on its market contact band.
* **Not changed.** The strip's wording and figures, `ratingSnapshot`, any address, office or map pin wording, and Las Vegas `gbpStatus`.

---

## DEC-158 - Resource: Questions to Ask Before Approving a Sewer Line Replacement

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Low (one new educational resource page)
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/core.tsx` (`res-replacement-questions`, the resources hub list, the report guide), `data/pages/approved-pages.ts`, `data/pages/pages.ts` (page counts 200 to 201, indexable 199 to 200), `data/business/editorial-images.ts`, `scripts/lib/editorial-keywords.mjs`, `scripts/audit/clusters.mjs`, `scripts/lib/meta-audit.mjs`, `docs/04-master-page-build-list.md`

Recorded:

* **Page.** `/resources/questions-to-ask-before-approving-sewer-line-replacement/`, a numbered list of ten evidence-first questions with "why it matters" and "what a clear answer sounds like". No price, cost range or statistic, no red-flag language aimed at contractors, no "free", no promised formats, turnaround, quote review or limits (DEC-155). "We do not sell repairs or replacements" appears once, in the closing section. Not legal advice.
* **Cluster.** It supports the second opinion page, the sewer camera inspection page and the comparison page. One link to the second opinion page, in item 10, with the anchor "ask an independent inspector to review the footage". The second opinion page FAQ "What should I ask before approving sewer replacement?" keeps its short answer and links here.
* **Gate change.** The title, meta and H1 say "replacement", which the meta audit flags as repair wording. `scripts/lib/meta-audit.mjs` now exempts this one URL, as it already does for the comparison page, because the page is about evaluating a replacement recommendation and says we do not sell repairs or replacements.
* **Demand.** No search volume is claimed anywhere; demand is unverified (no Keyword Planner data). Revisit after Search Console data on the new URL.

---

## DEC-159 - Per-Market Lead Email Routing Is Done in GoHighLevel

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Low (documentation and data sources; no change to the function)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-147 (routing section only)
**Affected Documents:**

* `docs/lead-routing.md` (new), `README.md`, `docs/00-project-overview.md`, `content/pages/las-vegas.tsx`, `data/business/organization.ts` (comments), `components/sections/LeadFormSection.tsx` (header), `scripts/verify-lead-routing.mjs` (new)

Recorded:

* **Decision.** Per-market email routing is done in GoHighLevel, not in site code: one workflow per `market-*` tag emails that market's published address (St. Louis `info@`, San Diego `admin@`, Las Vegas `bookaninspection@`). The owner can change a recipient in GHL. The site sends no email itself.
* **Unchanged.** `functions/api/lead`, Turnstile, the honeypot, the rate limit and the tag logic. The upgrade path (a separate GHL location per market through `LEAD_ROUTING`) stays as a placeholder.
* **Data sources.** The Las Vegas hub reads its email from `marketOperatingDetail`. The St. Louis `contactPoints` and `contact.email` constants in `organization.ts` have no reader and are not used for JSON-LD; they are commented, not changed.
* **Legacy stub.** `LeadFormSection` sends nothing. No built page renders it, but live templates still import it (the legacy sparse location composition, `ServiceHubTemplate` and two else-branches), so it carries a warning header and `verify-lead-routing.mjs` fails if a built page renders it.
* **PENDING-018.** Still honest: built and tested once against live GHL; the owner confirms deployment and the Cloudflare variables.

---

## DEC-160 - Careers Page With Resume Upload (Three Markets, One Recipient)

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Medium (new public page, new Pages Function, personal data)
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `docs/reports/careers-page-proposal.md` (the proposal), `docs/lead-routing.md` (section 3A), `docs/04-master-page-build-list.md`, `docs/20-migration-redirect-plan.md`, `.env.example`, `scripts/verify-lead-routing.mjs`

Recorded:

* **Scope.** `/careers/` announces that The Sewer Pros is accepting applications in the St. Louis area, the San Diego area and the Las Vegas Valley, one block per market. No roles, pay, benefits, perks, schedules, headcounts, start dates or urgency. The per-market openings list (`data/business/careers.ts`) ships empty and renders nothing. No `JobPosting` schema. No email address is shown, only each market's phone from `marketOperatingDetail`. No retention promise.
* **Storage (option A).** The resume is attached to the applicant's GoHighLevel contact through a File Upload custom field (`POST /forms/upload-custom-files`, scope `forms.write`, field id in `GHL_CAREERS_RESUME_FIELD_ID`), behind a new `POST /api/careers` Pages Function (multipart, separate from `/api/lead`). Cloudflare R2 is the fallback and is not built.
* **File rules.** PDF and DOCX only (DOC dropped), one file, 5 MB, checked by extension and signature (PDF `%PDF-`; DOCX zip with `[Content_Types].xml` and a `word/` entry). The resume is optional. No virus scan exists on this stack.
* **Tags and recipient.** `website-careers`, `form-careers` and one of `careers-st-louis`, `careers-san-diego`, `careers-las-vegas`; `careers-resume-failed` marks a contact whose resume could not be attached. All careers submissions in every market go to `info@thesewerpros.com` through one GHL workflow on `website-careers`. No tag contains `market-`; the careers function writes no `website-lead`, `form-contact`, `form-survey` or `market-*` tag and no `market` custom field. `/api/lead` and its tags are unchanged.
* **Honest failure.** If the contact, tags or note cannot be saved, the visitor sees "We could not send your application" with the market phone. If only the resume cannot be attached (or the field id is not set), the contact is kept, tagged `careers-resume-failed` and noted, and the visitor sees "We received your application, but we could not attach your resume. Please call [market phone] and we will take it from there." The site never says a resume was received in that case.
* **Privacy gap.** Recorded as PENDING-020, a blocker for production cutover.
* **Redirect.** `/careers` is added to the PENDING-010 inventory (docs/20). Tested on the pages.dev host: `/careers` gives one 308 to `/careers/` (200), so no `_redirects` rule was added.


## DEC-161 - SMS Consent Sender Name Corrected to The Sewer Pros (sms-consent-v2)

**Date:** 2026-11-22
**Status:** APPROVED
**Impact:** Minor (consent wording; no backend logic change)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-146
**Affected Documents:**

* `lib/forms/sms-consent.ts`, `lib/forms/lead-server.ts`, `docs/17-conversion-architecture.md` section 125, `docs/ghl-lead-setup.md`, `CLAUDE.md` section 42

**Reason:** the sender named in the two consent sentences was the wrong business name. It must be The Sewer Pros.

Recorded: only the company name changed; every other word of both sentences is as before. The version is now `sms-consent-v2` (2026-11-22). `sms-consent-v1` (2026-10-12) named the wrong sender; contacts and notes recorded under it keep that id, so they can be told apart. The function still accepts `sms-consent-v1` so a visitor who loaded the form before the change is not refused, but no page shows the v1 text. Timestamps are captured as before. `scripts/verify-lead-routing.mjs` checks the version, the sender, that the sentence lives in one file, and that the old name appears nowhere in tracked files. Still open: PENDING-019 (the "Text" option disclosure; the consent block now exists but the owner has not closed that item) and PENDING-020 (privacy and terms pages).


## DEC-162 - Privacy Policy and SMS Terms Pages; No Consent Banner at Launch (GA4 Measurement-Only)

**Date:** 2026-11-23
**Status:** APPROVED
**Impact:** Minor (two utility pages, footer and form links); the analytics consent determination must be revisited before any advertising feature
**Decision Owner:** Business owner (Sedrick)
**Affected Documents:**

* `content/pages/privacy.tsx`, `content/pages/sms-terms.tsx`, `app/privacy/page.tsx`, `app/sms-terms/page.tsx`, `data/pages/approved-pages.ts`, `data/pages/pages.ts`, `lib/routing/pathname.ts`, `data/navigation/navigation.ts`, `components/layout/SiteFooter.tsx`, the three lead form components, `docs/04-master-page-build-list.md`

Recorded:

* **Pages.** `/privacy/` (`core-privacy`, indexable, low priority, Fast mode / Level 1, approved 2026-09-01) and `/sms-terms/` (`core-sms-terms`, noindex). Both segments are now reserved root segments. The Privacy Policy is linked from the footer Company group and from the lead forms. The privacy requests email is info@thesewerpros.com, and the policy names The Sewer Pros only.
* **SMS Terms.** The body is a `TODO(owner)` placeholder. Launch blocker: the owner must paste the SMS opt-in program terms. Not linked from the footer until then.
* **Analytics consent determination (from `form-fields-and-consent-decision.md` section 2).** No cookie or consent banner at launch, because GA4 is configured for measurement only (no ad personalization, no Google Ads linking, no retargeting pixels, no PII sent). **This must be revisited before any ad personalization, Google Ads linking or retargeting pixel is added**; the policy's "we do not sell or share" statement is true only while that holds.


## DEC-163 - SMS Terms Page Copy, Indexable; Canonical Host Is Non-www (Amends DEC-078)

**Date:** 2026-11-23
**Status:** APPROVED
**Impact:** Moderate (the canonical origin changes before launch; no production URL had been published)
**Decision Owner:** Business owner (Sedrick)
**Amends:** DEC-078, DEC-162
**Affected Documents:**

* `content/pages/sms-terms.tsx`, `data/pages/approved-pages.ts`, `data/pages/pages.ts`, `lib/forms/sms-consent.ts`, `data/navigation/navigation.ts`, `components/layout/SiteFooter.tsx`, `.env.example`, `README.md`, `public/_headers`, the verify scripts that pin the origin

Recorded:

* **SMS Terms.** The owner's page copy replaces the placeholder. `/sms-terms/` is indexable (low priority), linked from the footer Company group and from the Privacy Policy, and `SMS_LEGAL_LINKS` is set so the consent line on the forms links to `/privacy/` and `/sms-terms/`. The consent checkbox wording is unchanged. Three standard additions (consent is not a condition of purchase, carriers are not liable, changes) go beyond the checkbox wording and need owner or counsel confirmation, as does the STOP scope (either or both message types).
* **Canonical host.** The production origin is `https://thesewerpros.com`, with no `www`. DEC-078 had chosen `www`; this reverses it. The value comes only from `NEXT_PUBLIC_SITE_URL` (no code fallback), so `.env.example`, the git-ignored `.env.local`, comments and the verify scripts that pinned the old origin were updated. The Cloudflare Pages `NEXT_PUBLIC_SITE_URL` value must be set to the same non-www origin, and the www host should redirect to the apex.


## DEC-164 - Terms and Conditions Page (Website Use Only, Missouri Law)

**Date:** 2026-11-23
**Status:** APPROVED
**Impact:** Minor (utility page and footer link)
**Decision Owner:** Business owner (Sedrick)
**Related:** DEC-162, DEC-163
**Affected Documents:**

* `content/pages/terms.tsx`, `app/terms/page.tsx`, `data/pages/approved-pages.ts`, `data/pages/pages.ts`, `lib/routing/pathname.ts`, `data/navigation/navigation.ts`, `components/layout/SiteFooter.tsx`, `docs/04-master-page-build-list.md`, `docs/launch-checklist.md`

Recorded:

* `/terms/` (`core-terms`) is a website-use-only utility page, indexable at low priority, Fast mode / Level 1, linked from the footer Company group beside the Privacy Policy and SMS Terms. Only an accessibility page is still missing.
* **Scope.** No service pricing, scheduling, payment, cancellation or warranty terms. Those would be a separate document built from the owner's real policies.
* **Governing law.** Missouri, with venue in the state or federal courts located in Missouri.
* **Not included.** No arbitration, class waiver or indemnity clause; add only on counsel's advice. The business is named as "The Sewer Pros" only.
* **Footer fix.** The footer drops links to pages missing from `authoredPageIds` (`content/index.ts`), so the Privacy Policy and SMS Terms footer links added in DEC-162 and DEC-163 never rendered. All three legal pages are now in that set and the footer links render. `verify-internal-links` exempts the three legal pages from the two-inbound-content-links rule, and `audit-commercial.mjs` no longer counts "non-commercial" as a commercial term.
