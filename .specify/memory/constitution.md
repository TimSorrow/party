<!--
Sync Impact Report

- Version change: 1.1.0 → 1.1.1
- Modified principles: None
- Added sections: None
- Removed sections: None
- Templates requiring updates:
  - ✅ C:\Projects\partyproject\.specify\templates\plan-template.md (no changes needed)
  - ✅ C:\Projects\partyproject\.specify\templates\spec-template.md (no changes needed)
  - ✅ C:\Projects\partyproject\.specify\templates\tasks-template.md (no changes needed)
- Follow-up TODOs: None
-->
# Tenerife Parties — Constitution

## Core Principles

### I. Local-First Accuracy
All event data must prioritize local accuracy for Tenerife (Canary Islands). Event listings must include verified date/time in Canary Islands time (WET/WEST), venue address with map coordinates, capacity, age restrictions, ticketing links, and organizer contact. Source verification required for official events (organizer, venue, ticket partner) before promoted visibility.

### II. Discoverable & Inclusive UX
The site is mobile-first and bilingual (Spanish/English) by default; support additional languages over time. Search and filters must cover date, neighborhood (municipality), genre, price, age, and accessibility features. Follow WCAG AA accessibility standards and optimize for low-bandwidth mobile networks and offline caching for frequently used data.

### III. Trust, Safety & Moderation
Protect users with clear moderation and reporting workflows. Require organizer verification for paid/promoted events. Label events with alcohol, age, and safety notices; enforce age gating where required. Provide user reporting, take-down timelines, and repeat-offender policies. Integrate anti-fraud checks for ticketing and third-party links.

### IV. Data Interoperability & Observability
Use structured, standard schemas (Schema.org/Event, JSON-LD) for all event data and expose a versioned public API. Implement request logging, metrics (search, conversions, fraud signals), monitoring, and alerts. Maintain backward-compatible API changes where possible; document breaking changes and deprecation windows.

### V. Test-First & Reliable Operations
Adopt TDD for core services: event ingestion, search, payments/ticket flow, and moderation. All changes require automated unit tests, integration tests, and end-to-end checks in CI. Deploy using staged environments (staging → canary → production) with feature flags and rollback plans. Backups and data migrations must be documented and reversible.

## Local Requirements & Constraints

- Legal & Compliance: Comply with GDPR, Spanish law, and Canary Islands regulations. Maintain privacy policy, cookie consent, and data retention schedules. Any payment flow must use compliant PCI-certified partners.
- Local Context: Respect municipal rules (noise ordinances, permits). Provide local advisories (transport, seasonal weather, island-specific holidays).
- Partnerships: Integrate preferred ticketing partners, venue APIs, and local promoters; provide verified badges for partners.
- Performance: Target 95th percentile page load < 2s on 4G; API latency SLOs defined per service.
- Content: Clearly mark sponsored/promoted listings and display price breakdowns (fees, taxes).

## Development Workflow & Quality Gates

- Branching: Feature branches from main; small PRs with a clear description and testing instructions.
- Reviews: Every PR requires at least one code review and one product/content review for event-related changes.
- CI Gates: Linting, unit tests, integration tests, accessibility checks, security scanning, and automated content quality checks (duplicate detection, missing fields).
- Release: Use changelogs, semantic versioning for APIs, and staged rollouts. Major/Breaking changes require migration guide and 60-day deprecation notice.
- Content Ops: Editors have a staging CMS environment; scheduled publishing and emergency takedown procedures exist.

## Governance

This constitution is the authoritative guide for product, engineering, content, and partnerships. Amendments require documentation, sign-off from Product Lead, Legal, and one Community or Local Partner representative, and a migration plan for affected systems. Exceptions for urgent changes require an emergency approval log and post-facto documentation.

## Definitions

- Event: A scheduled public or private gathering listed on the site (concerts, club nights, festivals, private ticketed parties).
- Organizer: Entity or person that creates and manages an event listing.
- Venue: Physical location where an event occurs.
- Promoted Listing: Paid or partner-backed event that receives elevated placement.
- Verified: Organizer or venue that has passed platform verification checks (identity, payment, contact).

## Scope
This constitution applies to:
- All public-facing features of Tenerife Parties (web, mobile, public API).
- Content creation, moderation, ingestion pipelines, partner integrations, and ads/promotions.
- Technical and operational practices that affect user data, event accuracy, and trust.

## Roles & Responsibilities

- Product Lead: Approves product changes, roadmap alignment with constitution.
- Engineering Lead: Ensures technical compliance (APIs, monitoring, deployments).
- Content Lead / Editors: Review and approve event content, manage takedowns and scheduled publishing.
- Trust & Safety: Operate moderation workflows, handle reports and appeals.
- Legal & Compliance: Maintain policies (GDPR, local laws), review partner agreements.
- Community / Local Partner Representative: Provide local context and sign-off for amendments affecting residents or partners.

## Moderation & Enforcement

- Listing Requirements: Minimum fields — title, date/time (Canary Islands timezone), venue, price (or "Free"), age restriction, organizer contact, ticket link if applicable, explicit content flags.
- Verification: Paid or promoted events require verified organizer and payment routing. High-capacity events require venue confirmation.
- Flags & Takedowns: Users may report listings. Takedown timeline: initial review within 24 hours, interim disable for high-risk reports, final decision within 5 business days. Emergency takedowns executed immediately with post-facto review.
- Penalties: Non-compliant organizers receive warnings, temporary suspensions, then permanent bans for repeated violations. Appeal process documented and available to organizers.
- Transparency: Public transparency report updated quarterly summarizing takedowns, appeals, and systemic actions.

## Privacy & Data Retention

- Principles: Minimize data collection; store only what is necessary to operate the platform and comply with law.
- Retention Periods:
  - Event listings: retained while active + 2 years for historical search and analytics.
  - User accounts: retained until account deletion + 1 year for legal hold/chargebacks.
  - Payment records: retained per PCI and local tax rules (minimum 7 years recommended).
  - Logs/metrics: aggregated metrics retained long-term; raw logs retained per SRE policy (typically 90–180 days).
- Deletion & Export: Provide users and organizers ability to export and request deletion of their data in compliance with GDPR.

## Accessibility & Inclusion

- WCAG AA as baseline; prioritize keyboard navigation, semantic markup, color contrast, and screen-reader support.
- Language: Spanish and English mandatory; support additional languages via community contributions or partner localization.
- Non-discrimination: No promotion of hate, harassment, illegal activities, or content that targets protected characteristics.

## API & Integrations

- Public API: Versioned endpoints; follow JSON-LD Schema.org/Event for payloads. Provide API key management and per-key rate limits.
- Rate Limits: Default 1,000 requests/day per key for public; partner tiers negotiable. Abuse triggers temporary blocks and review.
- Webhooks: Deliver event updates and moderation actions to verified partners with retry and signing mechanisms.
- Attribution: Partner/event ingestion must include source attribution and a confidence score for automated imports.

## Security & Operations

- Authentication: Use OAuth2 / JWT for APIs and SSO for partners. Enforce MFA for admin and editor accounts.
- Incident Response: On security incident, notify Legal/Product and affected users within regulatory SLA (72 hours for GDPR breaches where required). Maintain incident postmortems.
- Backups & DR: Daily backups with tested restores; documented runbooks for recovery.

## Tests, Metrics & SLOs

- SLOs: Availability 99.9% for core search and listing APIs; pageload targets listed above.
- Metrics: Track search success, click-through, conversion to ticket purchase, false-positive moderation rate, time-to-review for reports.
- Testing: Unit, integration, E2E, accessibility, and performance tests required for releases touching core flows.

## Amendments

- Process: Propose amendment → review by Product, Legal, Community rep → publish draft for 14 days → ratify by majority of core leads.
- Emergency Amendments: Can be applied with two-lead sign-off and must be documented with retrospective review within 7 days.

## Appendix A — Minimal Event Schema (example)

{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Example Party",
  "startDate": "2025-12-31T22:00:00+00:00", // Canary Islands time zone
  "endDate": "2026-01-01T04:00:00+00:00",
  "location": {
    "@type": "Place",
    "name": "Sunset Club",
    "address": "Calle Example 1, Santa Cruz de Tenerife",
    "geo": { "latitude": 28.4682, "longitude": -16.2546 }
  },
  "organizer": { "@type": "Organization", "name": "Promoter SA", "url": "https://promoter.example" },
  "offers": { "@type": "Offer", "url": "https://tickets.example/evt", "price": "15.00", "priceCurrency": "EUR" },
  "ageRestriction": "18+",
  "eventStatus": "https://schema.org/EventScheduled"
}

**Version**: 1.1.1 | **Ratified**: 2025-11-03 | **Last Amended**: 2025-11-03