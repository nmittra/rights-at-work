# Rights at Work — Product Brief

**Version:** 0.1 (Pre-Build Product Brief)  
**Date:** 10 December 2026  
**Project Model:** Free, Open-Source Civic Tech PWA (~£12/year domain cost; £0 hosting/backend)  
**Jurisdiction:** Great Britain (England, Scotland, and Wales)  

> **Non-Affiliation Notice:** *Rights at Work* is an independent, open-source civic project. It is **not** affiliated with, endorsed by, or officially connected to Acas (Advisory, Conciliation and Arbitration Service), HM Courts & Tribunals Service, or the UK Government. It provides general legal information, not legal advice.

---

## 1. Executive Summary

**Rights at Work** is a free, privacy-first, offline-capable Progressive Web App (PWA) designed to help workers in England, Scotland, and Wales understand their employment rights and take immediate, structured action from their phone.

Rather than mirroring the full `acas.org.uk` website, Rights at Work transforms Acas's **Open Government Licence v3.0 (OGL v3.0)** guidance into an action-oriented pocket toolkit:

1. **Transitional-Aware Tribunal Deadline Checker** (handling the 2026/2027 Employment Rights Act changes and Acas Early Conciliation stop-the-clock rules).
2. **Guided Situation Triage** for common workplace crises with plain-English next steps and jurisdiction routing.
3. **Private On-Device Incident Diary & Client-Side Document Builders** stored 100% locally in the browser (`IndexedDB`) with zero user accounts or cloud servers.
4. **Guided Hand-Off Pack** for the Acas Helpline (`0300 123 1100`), Early Conciliation preparation, and verified secondary support (Citizens Advice webchat, trade unions, LawWorks, and Northern Ireland's LRA).

**Verdict:** **Go** as a DIY open-source civic project. Pure static hosting on Cloudflare Pages + GitHub Actions keeps infrastructure at £0/month (~£12/year for a `.uk`/`.org.uk` domain), while an open-source codebase and plain-English unit tests allow volunteer employment lawyers and union reps to audit the legal logic in public.

---

## 2. Product Diagnostic

### Target User (End-User Persona)
A stressed, non-unionised worker in Great Britain using a personal smartphone—on a break, commuting, or awake late at night—after being unfairly disciplined, underpaid, harassed, or dismissed. They distrust employer-managed laptops, cannot afford £250–£400/hour solicitor fees, and feel paralysed by dense, multi-tab legal articles.

### The Pain
- **Cognitive overload under stress:** Workers facing dismissal or harassment cannot easily synthesise 15 separate guidance pages into "what do I do today?"
- **Unforgiving statutory deadlines:** Missing an Employment Tribunal deadline by even one day usually bars a claim permanently.
- **Evidence gaps:** Workers rarely keep contemporaneous notes or backups until weeks later, and frequently lose critical messages or rotas when locked out of work systems.
- **Unprepared helpline calls:** Long call queues and stressful conversations lead to missed details when speaking to Acas or an adviser.

### Why Now (The 2026–2027 Legislative Window)
The UK **Employment Rights Act** introduces major transitional rules between late 2026 and early 2027 that make static blog posts and older guidance misleading:
- **1 October 2026:** Primary Employment Tribunal time limits extended from *3 months minus 1 day* to **6 months minus 1 day** for most claims (unfair dismissal, discrimination, unlawful deduction from wages). Incidents occurring *before* 1 October 2026 remain under the 3-month rule.
- **9 November 2026:** Breach of employment contract claims in **Scotland** moved to the 6-month time limit.
- **1 January 2027:** The qualifying period for ordinary unfair dismissal protection and the statutory right to written reasons for dismissal drops from **2 years to 6 months** of continuous service, and the statutory cap on compensatory awards is removed. Existing day-one rights (discrimination, whistleblowing, health & safety dismissals) remain unchanged.
- **Acas Early Conciliation:** Runs up to **12 weeks**, with conciliator assignment backlogs commonly taking 4–9 weeks—making early preparation and accurate Day A / Day B tracking essential.

### Competitive Landscape & Wedge

| Option | Strengths | Where Workers Still Get Stuck |
| :--- | :--- | :--- |
| **Acas (`acas.org.uk`)** | Authoritative, impartial, free, OGL v3.0 licensed | Reference encyclopedia rather than a stateful tool; no local incident diary, no offline mode, no personalised call-prep sheet |
| **Citizens Advice** | Plain-English triage, phone & online webchat support | Article-heavy; no local evidence vault or integrated letter-building workflow |
| **Valla (`valla.uk`)** | Strong tribunal workflow & document builders | Account-based and paid tiers; geared toward formal tribunal claims rather than zero-account pre-dispute triage |
| **Law-Firm Calculators** | Free basic deadline checks | Built as lead-gen funnels; often omit transitional Oct/Nov 2026 edge cases or clear privacy guarantees |

**Our Wedge:** **Zero-account, offline-first, pre-tribunal triage, evidence capture, and action prep**—covering the critical days and weeks before a worker decides whether to submit an ET1 claim.

### 10-Star Vision vs. 2-Week DIY MVP Scope

#### 10-Star Vision (Future Horizons)
Multilingual plain-English support, full Employment Rights Act phase coverage, structured ET1 chronology builder, community-reviewed template library, and union/advice-centre white-label embeds.

#### 2-Week DIY MVP Scope (4 Core Pillars)
1. **Transitional Tribunal Deadline Checker (TDD-First):**
   - Pure, unit-tested TypeScript date engine handling pre/post-**1 October 2026** (3-month vs. 6-month minus 1 day), **9 November 2026** Scottish breach-of-contract rules, **Acas Early Conciliation Day A / Day B** stop-the-clock calculations, and the **1-month post-certificate minimum safety net**.
   - Handles month-end clamping and leap-year edge cases transparently.
   - Displays a prominent warning that **internal grievances and appeals do NOT pause the tribunal clock**.
   - Exports a discreet local **`.ics` calendar reminder** (e.g., `"Personal Admin Reminder"`) with zero servers or email tracking.
2. **Guided Triage (3 High-Impact Flows):**
   - **Dismissal & Probation** (highlighting the 1 January 2027 6-month threshold vs. day-one protections).
   - **Unpaid Wages & Holiday Pay**.
   - **Grievance, Discrimination & Harassment**.
   - Checks employment status, service length, and jurisdiction (England & Wales vs. Scotland), with an immediate redirect for Northern Ireland users to the **Labour Relations Agency (LRA)**.
   - Every guidance card links directly to the canonical `acas.org.uk` source page with a `lastVerified` date.
3. **On-Device Incident Diary + 2 Client-Side Document Builders:**
   - `IndexedDB` timeline logger (date, category, factual notes, witnesses, optional local photos) with one-tap **Chronology PDF** export.
   - Prominent **Encrypted JSON Backup & Restore** to protect users against mobile browser/Safari storage eviction.
   - Two 100% client-side document builders (PDF / plain text / copy-paste):
     1. **Formal Grievance Letter**
     2. **Request for Written Reasons for Dismissal / Unpaid Wages Demand Letter**
4. **Guided Acas & Support Hand-Off:**
   - **1-Screen Acas Helpline Call-Prep Card:** Auto-summarises key dates and 3 user questions above a one-tap `tel:03001231100` button, live opening hours indicator (**Mon–Fri, 8am–6pm**), **Relay UK (`18001 0300 123 1100`)**, and **BSL (`InterpretersLive!`)**.
   - **Early Conciliation Readiness Checklist:** Pre-assembles the fields needed for Acas's online Early Conciliation form (including employer legal entity lookup via Companies House).
   - **Honest Channel Routing:** Explicitly notes that **Acas does not currently offer a general advisory live webchat**, and signposts **Citizens Advice webchat**, **trade union finders**, and **LawWorks** for users who need text chat or representation.

### Explicit Anti-Goals (v1)
- No user accounts, login, or server-side user profiles.
- No backend database or server-side storage of personal/case data.
- No free-form AI/LLM legal-advice chatbot (hallucination risk is unacceptable for statutory rights).
- No cloning of the entire `acas.org.uk` website.
- No Northern Ireland employment law engine (clean redirect to LRA instead).
- No ads, affiliate trackers, or solicitor lead-generation funnels.

### Privacy-Preserving Success Metrics
- **Cookieless aggregate usage:** Deadline calculations completed, `.ics` reminders downloaded, letters exported, and Call-Prep views (via Cloudflare Web Analytics or zero-PII event counts, opt-out respected).
- **Legal & community review:** Number of reviewed PRs/audits from UK employment solicitors, advice workers, and union reps on GitHub.
- **Accessibility & reliability:** 100% pass rate on automated Playwright + `axe-core` WCAG 2.2 AA+ checks and manual screen-reader passes.
- **Content freshness:** `<14-day` review and update turnaround when the automated Acas drift monitor flags a source page change.

---

## 3. Six-Expert Panel Architecture & Guardrails

### Architecture (App Developer Lens)
- **Stack:** Static-exported PWA (**Next.js static export** or **Vite + React**), **Strict TypeScript**, Tailwind CSS, Service Worker for full offline capability.
- **Local Persistence & Exports:** `IndexedDB` via **Dexie.js**; client-side PDF (`pdf-lib`) and `.ics` calendar generation.
- **Hosting & Cost:** **Cloudflare Pages** (unlimited static bandwidth on free tier) + **Cloudflare Web Analytics** + **GitHub Actions** = **£0/month infra**, **~£12/year domain**.
- **Code Guardrails:** Strict immutability (no state mutation), modular small files (`<400` lines) and small functions (`<50` lines), repository/storage abstraction over `IndexedDB`, and strict **TDD** for every statutory date and eligibility rule.

### Security & Privacy
- **Zero Server PII:** Nothing the user types (notes, employer names, dates, photos, letters) ever leaves their device.
- **Optional Device Lock:** Client-side Web Crypto API (`AES-GCM` + `PBKDF2`) PIN/passphrase encryption for shared or employer-adjacent devices.
- **Quick Exit Button:** Persistent, keyboard-accessible button that clears volatile view state and replaces browser history with a neutral public site (e.g., BBC Weather).
- **Storage Eviction Mitigation:** Mobile Safari (7-day ITP eviction when not installed to Home Screen) and "Clear Site Data" can wipe `IndexedDB`. The UI will display a clear *"Stored on this device only"* banner and prompt users to download an encrypted `.json` backup after logging entries.
- **Hardening:** Strict Content Security Policy (CSP), zero third-party ad/tracking scripts, no hardcoded secrets.

### Legal, Licensing & Governance
- **Dual Licensing Separation:**
  - **Application Code:** Open-source (**MIT** recommended default; **AGPL-3.0** as an option to evaluate).
  - **Acas-Derived Content (`/content/acas/`):** Published under **Open Government Licence v3.0 (OGL v3.0)**, each file carrying `sourceUrl`, `lastVerified`, and mandatory attribution:  
    > *"Contains public sector information licensed under the Open Government Licence v3.0."*
- **Strict Branding Boundary:** No Acas logos, crests, Royal Arms, or Acas-styled branding. Domain and app title remain clearly independent (*Rights at Work*).
- **Legal Disclaimers:** Clear, plain-English *"Legal information, not legal advice"* notices on entry and results screens, with transparent step-by-step calculation breakdowns so users and advisers can verify every date.

### DevOps & Content Ops
- **Automated Acas Drift Monitor:** Weekly scheduled GitHub Action fetches canonical `acas.org.uk` source URLs, hashes extracted main guidance text, and opens a GitHub Issue with the diff whenever Acas updates a page. **Never** auto-publishes scraped legal changes without human review.
- **CI Quality Gates:** Every PR runs strict TypeScript type-checking, Vitest TDD suite (including exhaustive date/leap-year/Day-A/Day-B tests), production static build, and Playwright + `axe-core` accessibility verification.

### UI/UX & Accessibility (WCAG 2.2 AA+)
- **Trauma-informed, low-cognitive-load UX:** One decision or question per screen, plain English (target reading age 9–11), inline definitions for unavoidable legal terms (e.g., *Effective Date of Termination*, *Day A*, *Day B*).
- **Mobile-first Ergonomics:** Strict **8px spacing grid**, minimum **44x44px touch targets**, high-contrast calm palette, discreet/dark theme support, and fast offline loading on budget Android handsets.
- **Inclusive Access:** Full keyboard navigation, screen-reader landmarks/announcements, and first-class surfacing of **Relay UK** and **BSL** support alongside voice helplines.

---

## 4. Risks, Mitigations & Open Decisions

### Top 4 Risks & Mitigations
1. **Miscalculated deadline or stale law (Severity: Critical):** One wrong date can time-bar a claim.  
   *Mitigation:* Deterministic TDD rule engine with public edge-case tests, step-by-step date breakdown in UI, conservative warnings, weekly Acas drift CI, and public solicitor/union PR review.
2. **Distribution & discovery (Severity: High):** Competing with `gov.uk`, `acas.org.uk`, and `citizensadvice.org.uk` on generic search is slow.  
   *Mitigation:* Target specific underserved queries (e.g., *"6 month tribunal deadline calculator UK Oct 2026"*) and partner with community advice centres, student unions, foodbanks, and UK workplace communities (`r/UKJobs`, `r/LegalAdviceUK`).
3. **Maintainer burnout (Severity: Medium):** Statutory caps update every April and Employment Rights Act phases roll out through 2027.  
   *Mitigation:* Keep guidance scope deliberately narrow (3 triage flows + 2 letter builders in MVP), store rules as declarative JSON/TS configs, and link out to `acas.org.uk` for deep reading.
4. **Silent browser data loss (Severity: Medium):** Users lose their incident diary if they clear browser history or hit Safari storage eviction.  
   *Mitigation:* Nudge PWA Home Screen installation, show device-only persistence status clearly, and provide one-tap encrypted `.json` backup/restore.

### Locked Decisions & Remaining Setup
1. **Code Licence (Chosen: MIT):** Maximises reuse by UK charities, unions, and civic developers while keeping contribution friction low.
2. **Frontend Framework (Chosen: Vite + React + Strict TypeScript):** Produces a leaner offline-first PWA bundle with zero SSR/server overhead and native Vitest integration.
3. **Domain Registration:** Check availability and register a neutral `.org.uk` / `.uk` domain (e.g., `rightsatwork.org.uk` or `rightsatwork.uk`).
4. **External Reviewer Outreach:** Identify 2–3 UK employment solicitors, LawWorks/FRU volunteers, or trade union caseworkers to review the deadline engine prior to v1 launch.

---

## 5. 2-Week DIY MVP Build Roadmap

| Phase | Days | Deliverables | Exit Criteria |
| :--- | :--- | :--- | :--- |
| **Phase 1: Foundation** | Days 1–3 | Repo setup, CI/CD, PWA shell, WCAG 2.2 AA+ UI primitives (8px grid, 44px targets), OGL v3.0 footer, Quick Exit button | Static build deploys to Cloudflare Pages; `axe-core` passes 0 violations |
| **Phase 2: Deadline Engine** | Days 4–6 | Pure TDD **Tribunal Deadline Engine** (3m/6m cutovers, Scotland Nov 2026 rule, Day A/B stop-the-clock, 1m safety net) + `.ics` export | 100% unit test coverage across transitional & calendar edge cases |
| **Phase 3: Triage, Diary & Letters** | Days 7–11 | 3 Triage flows, Acas Call-Prep Card, `IndexedDB` Incident Diary, Chronology PDF, 2 Letter Builders, Encrypted Backup/Restore + PIN lock | Full offline workflow verified on mobile viewport |
| **Phase 4: Hardening & Launch** | Days 12–14 | Weekly Acas drift-monitor GitHub Action, Playwright E2E + A11y suite, legal disclaimer audit, volunteer solicitor review outreach | Public v0.1 release ready for peer review |
