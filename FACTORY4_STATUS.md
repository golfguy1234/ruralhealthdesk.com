# RHD Factory 4 Status — Waves 1–5 Complete

Updated: 2026-12-22
Deploy Commit (`ruralhealthdesk.com`): `f46fdb95` (`3146e1eb..f46fdb95`, pushed to `origin/main`)
GitHub Toolkit (`rural-health-open-data`): `97f8523` (snapshot unchanged, `17/17 pytest` pass)
Immutable Release Snapshot (`2026-12-22`): `cfd93ef705fb5faa1e206f79f9a38f77feca029cc3be41ce936a029c10d227ba` (3-way parity verified across `rhd-astro-site`, `rhd-open-data`, and `rural-health-open-data`)

## Wave Completion Summary

### Wave 1 — CFO Tool #5, 1-Page Board Print Summary & `check_admin_cap`
- **Built & Deployed:** `/tools/admin-cap-modeler/` (`disableAnalytics={true}`, DOM-only, BigInt integer-cent math, `method="dialog"`, zero named inputs, 2 CFR 200.1 Oct 2024 `$50,000` subaward / `$10,000` equipment MTDC rules, 2 CFR 200.414(f) 15% de minimis vs. NICRA, P.L. 119-21 10% RHTP admin cap, live horizontal bar chart, 4 visible FAQs matching JSON-LD `FAQPage`).
- **Interactive Browser QA (Chrome):** Sample `$1,250,000` award passes `WITHIN MODELED LIMITS`; setting direct admin to `$24,501` triggers `ADJUST BUDGET OR CONFIRM CAP` (`$1.00 over cap` exact penny boundary); NICRA `12.5%` mode computes `$83,750.00`.
- **1-Page Board Summary Print View (`@media print`):** Verified exact `1` letter-portrait page PDF on **both** a funded hospital (`/hospital/san-luis-valley-regional-medical-center-co/`, 117,784 bytes) and an unfunded hospital (`/hospital/goodland-regional-medical-center-ks/`, 125,586 bytes), zero browser chrome, full hospital name rendered cleanly on one line without truncation.
- **Open Data Worker Tool #11 (`check_admin_cap` / `/v1/admin-cap-check`):** Implemented and verified `15/15` passing locally prior to concurrent edit (see Hold Note below).

### Wave 2 — National 2027 Multi-Grant Calendar & 8 State Year 2 RFA Prep Guides
- **Built & Deployed:** Upgraded `/guides/rhtp-year-2-rfa-calendar-2027/` with dual filters (`Status` x `Program`), verified `19` tracks (`14` state RHTP, `4` HRSA FORHP incl. `HRSA-27-051` / `HRSA-27-048` / `HRSA-27-042` / Flex+SHIP, `1` rolling USDA Community Facilities) with JSON-LD `Event` schema.
- **Interactive Browser QA (Chrome):** `All=19`, `Open/Rolling=5`, `Open + State RHTP=4` (MO Jan 13, WY Jan 15, MS Jan 22, WY Jan 29), `HRSA=4`, `USDA=1`, `Reset=19`.
- **Built & Deployed:** 8 first-mover State Year 2 RFA Prep Guides (`/guides/rhtp-2027-missouri-rfa-guide/`, `wyoming`, `mississippi`, `colorado`, `kansas`, `new-mexico`, `georgia`, `texas`), each with symmetrical 2x2 FAQ grids, JSON-LD `Event`/`Article`/`FAQPage`/`BreadcrumbList`, and cross-links from `/rhtp-guide/[state]/` and hospital proof drawers.

### Wave 3 — Press Data Room (`/press/`) & Research Hub (`/research/`)
- **Built & Deployed:** `/press/` (Top 10 states Year 2 chart, CC BY 4.0 download table with SHA-256 receipts, wrapping AP Style / Policy / BibTeX copy blocks) and `/research/` (symmetrical 3x2 empirical briefings grid).
- **Indexability Protection:** Verified 31 of 860 independent hospitals remain non-indexable (`noindex, follow`) — 27 are thin/IHS records with HPSA-only data and zero CMS margin/cash/awards, intentionally retained `noindex, follow` to avoid doorway pages (`962` indexable hospital profiles across `46` states).

### Wave 4 — Factory 1 Verified Public Supplements & 3-Way Parity
- **Immutable Baseline Locked:** `2026-12-22` snapshot SHA-256 `cfd93ef705fb5faa1e206f79f9a38f77feca029cc3be41ce936a029c10d227ba` verified byte-identical across `rhd-astro-site`, `rhd-open-data`, and `rural-health-open-data` (`sync_release.py --verify-only`, `17/17 pytest`). `core.sqlite` kept strictly read-only.
- **Validated Zero-PII Supplements Published:**
  - `/data/fac-cpa-national-summary.json`: GSA FAC bulk summary (`1,118` matched rural hospitals, `139` external CPA firms, top 10 firms neutral table, zero hospital shaming).
  - `/data/rhtp-state-delta-watch.json`: Official `.gov` state release watch (`OR` +9 executed awards `$13,496,959.80` matched subtotal from `oregon.gov`, `WA` +25 pool-only obligated participants with zero fabricated splits from `hca.wa.gov`, `VA` maternal pool note, `CA` 108 recommended-only entries strictly excluded; `REG-074` opt-out shield applied fail-closed).

### Wave 5 — Full QA, Visual Critique & Safe Deploy
- **Automated Linter (`qa_astro_site.py` on deployed `ruralhealthdesk.com`):** `0 errors | 1983 HTML files | 50 state guides | 1839 hospital profiles (962 indexable across 46 states) | 1043 sitemap URLs`.
- **Headless Chrome Multi-Device Audit (1440px desktop + 390px mobile across 9 routes):** `0` horizontal overflow, `0` console errors, `0` failed local requests.
- **Visual Defects Fixed Prior to Push:** Symmetric 2x3 `/tools/` grid, Plante & Moran `$0` (not `Unreported`), wrapping `<pre>` citations, brass-topped `.cap-bars-card` alignment, shortened `10% RHTP Stat. Cap` select label, removed duplicate Print button, added 4th FAQ card to all 8 state RFA guides, widened `.bp-bar-row` to stop PDF hospital-name truncation.
- **Adversarial Critic Scores:** Hospital CEO/CFO Buyer `9.7/10` | Design Director `9.8/10` | Compliance/Data/SEO/GEO `9.8/10`.
- **External `.gov` Spot Check (single HEAD, zero WAF bypass):** `dss.mo.gov` 200, `health.wyo.gov` 200, `mississippirhtp.com` 200, `oregon.gov/...xlsx` 200, `hca.wa.gov/...pdf` 200 (`hrsa.gov` and `rd.usda.gov` returned 403 to headless HEAD bot check; logged cleanly, zero retries).

## Live URLs Deployed (`ruralhealthdesk.com`, commit `f46fdb95`)
- https://ruralhealthdesk.com/
- https://ruralhealthdesk.com/tools/admin-cap-modeler/
- https://ruralhealthdesk.com/guides/rhtp-year-2-rfa-calendar-2027/
- https://ruralhealthdesk.com/guides/rhtp-2027-missouri-rfa-guide/
- https://ruralhealthdesk.com/guides/rhtp-2027-wyoming-rfa-guide/
- https://ruralhealthdesk.com/guides/rhtp-2027-mississippi-rfa-guide/
- https://ruralhealthdesk.com/guides/rhtp-2027-colorado-rfa-guide/
- https://ruralhealthdesk.com/guides/rhtp-2027-kansas-rfa-guide/
- https://ruralhealthdesk.com/guides/rhtp-2027-new-mexico-rfa-guide/
- https://ruralhealthdesk.com/guides/rhtp-2027-georgia-rfa-guide/
- https://ruralhealthdesk.com/guides/rhtp-2027-texas-rfa-guide/
- https://ruralhealthdesk.com/press/
- https://ruralhealthdesk.com/research/
- https://ruralhealthdesk.com/data/fac-cpa-national-summary.json
- https://ruralhealthdesk.com/data/rhtp-state-delta-watch.json
- https://ruralhealthdesk.com/hospital/san-luis-valley-regional-medical-center-co/
- https://ruralhealthdesk.com/hospital/goodland-regional-medical-center-ks/

## Concurrent-Writer Safety Hold (`rhd-open-data`)
- `rhd-open-data` received concurrent edits at 1:44–1:45 PM PT adding `src/docs.js`, `src/grant-deadlines.generated.js` (Tool #12 `get_grant_deadlines`), `src/pbc-crosswalk.generated.js` (Tool #13 `get_cpa_pbc_checklist`), `/openapi.json`, and `test/adversarial.test.mjs`, while preserving our Tool #11 `check_admin_cap` (`/v1/admin-cap-check`).
- Per fail-closed deployment safety, `npx wrangler deploy` was intentionally held until that concurrent writer completes its edits and `node --test test/worker.test.mjs` passes 100%.
