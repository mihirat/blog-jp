# Active Projects & Builder Profile

Independent software engineer and product builder based in Fukuoka, Japan. After roughly 10 years of shipping production software across startups and global-scale teams—most recently 4.5 years as a Senior Software Engineer at Shopify working on accounting and payments—I am currently building independent 0-to-1 web products with AI-assisted engineering workflows.

| Field | Details |
| --- | --- |
| Builder | mihirat |
| Active projects | **Kaji Machine (かじましーん)** (daily-use household PWA) · **Stealth International Media Product** (high-rigor cross-language news & information infrastructure) |
| Focus | Independent 0-to-1 products (PWA / future native mobile), epistemic & data-governance engineering, verification-first AI workflows |
| Background | ~10 years in software engineering (ex-Shopify Senior Software Engineer); backend, frontend, cloud infrastructure, data/MLOps, SRE |
| Public profiles | [GitHub (@mihirat)](https://github.com/mihirat) · [X (@techeten)](https://x.com/techeten) · [Blog (techeten.xyz)](https://techeten.xyz/) |
| Machine-readable copy | [/projects.md](/projects.md) |

> **Note on disclosure:** Both projects below are in active pre-launch development in private repositories. Proprietary architecture, data sources, product mechanics, and unreleased details are intentionally omitted prior to launch.

---

## Kaji Machine (かじましーん)

**Calm household chore management PWA for dual-income families** — *Active development (pre-launch, private repository)*

![Kaji Machine (かじましーん) — weekly household chore calendar and daily task list showing scheduled tasks, estimated time, quick completion, skip actions, and mobile navigation](/images/kaji-machine.png)

### Problem & Direction

Dual-income households carry constant invisible overhead around recurring and ad-hoc chores. Existing household apps often rely on rigid chore assignments, noisy gamification, ads, or feature bloat that get in the way of quick daily use. **Kaji Machine** takes an assignee-free approach: it tracks what needs attention and records who actually handled it—alongside ad-hoc "unnamed chores", lightweight appreciation feedback, and transparent effort history over time.

### Engineering Focus

- **Edge-first, single-origin full-stack architecture:** Static client assets and serverless API endpoints are served from a single origin backed by relational persistence, keeping latency low, dependencies minimal, and ongoing operating overhead small.
- **Data integrity and isolation:** Household tenant boundaries are enforced at the database layer. Task completion flows are designed to be idempotent under unstable mobile connections, and completed records preserve immutable historical snapshots so past summaries remain accurate even when task definitions change.
- **Built for daily mobile use:** Includes Web Push notifications for household updates and digests, abuse-resistant session handling, and a mobile-first responsive interface tested against narrow viewports.
- **Automated runtime verification:** Integration and security tests run against an isolated serverless runtime and ephemeral database to verify authorization boundaries, session lifecycle, and request constraints before changes ship.

---

## Stealth International Media Product (Unnamed)

**High-rigor cross-language news & information product** — *Active development (pre-launch, private repository)*

### Problem Space & Long-Term Vision

This is my most technically demanding ongoing project. Most news products and AI aggregators treat media coverage as a flat stream of headlines—conflating reporting volume with verification, double-counting syndicated reprints, and treating copyright or AI data-usage boundaries as an afterthought.

The long-term vision is to build durable, high-trust cross-border information infrastructure that helps readers understand major public-interest developments beyond a single domestic media bubble—without relying on opaque "truth scores" or partisan outlet labels. Development is intentionally phased: starting with a tightly scoped initial release in one primary market, then expanding over time toward multi-country and multi-language coverage, structured representation of differing viewpoints and conflicting claims grounded in primary or licensed sources, and native mobile applications alongside the web.

The product name, user-facing mechanics, data sources, and system architecture are kept private prior to launch.

### Why It Is Technically Hard

- **Epistemic & corroboration modeling:** Naive aggregation treats ten reprinted articles as ten independent confirmations. Substantial engineering effort goes into formally distinguishing raw reporting volume, independent reporting lineage (accounting for wire-service reprints and shared media ownership), attributed claims, and verified primary records—while preserving uncertainty and conflicting accounts rather than flattening them into false certainty.
- **Per-purpose rights & AI data governance:** Rather than a binary allow/block flag, rights and licensing constraints are modeled per use case—covering linking, metadata handling, storage and retention, external AI processing, and derivative publishing—so unverified or restricted inputs fail closed before reaching downstream workflows or end users.
- **Correction, retraction, and invalidation lifecycle:** Real-world reporting evolves constantly. The system models transparent updates, corrections, story merges and splits, link rot or paywall shifts, and source retractions—ensuring that withdrawn or restricted material is invalidated across derived outputs and client caches rather than silently resurfacing.
- **Cross-border & platform-compliance constraints:** Handling cross-language reading reliably despite real-world publisher bot controls and paywalls, while designing from day one for strict web privacy practices and mobile app-store news and intellectual-property policies.
- **High-rigor verification:** Strict static typing, mechanical boundary enforcement, deterministic policy validators, and automated regression suites guard core invariants so AI-assisted development does not erode correctness or compliance.

---

## How I Build with AI

Both products are developed using specification- and verification-driven AI workflows rather than ad-hoc prompting:

- **Specification before generation:** Architecture boundaries, acceptance criteria, and non-goals are written down explicitly before delegating implementation tasks.
- **Deterministic guardrails over trust:** AI-assisted code and content workflows are paired with strict type checks, dependency boundary checks, automated policy validators, and regression test suites so failures are caught mechanically.
- **Real-world evaluation:** Running multi-step coding, review, and verification loops across two very different problem spaces—a stateful daily-use household app (`Kaji Machine`) and a governance-heavy international media product—provides direct, practical signal on where frontier models and coding agents excel or break down.

---

## Background & Links

- **Career notes:** [Leaving Shopify & starting independent product development (Japanese)](/posts/un-shopified/)
- **GitHub:** [github.com/mihirat](https://github.com/mihirat)
- **X:** [@techeten](https://x.com/techeten)

Demos or deeper technical walkthroughs are available on request via X (`@techeten`).
