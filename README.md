# Rights at Work

A free, privacy-first, offline-capable Progressive Web App (PWA) helping workers in **England, Scotland, and Wales** understand their employment rights and act before statutory deadlines pass.

> **Independent Civic Project:** *Rights at Work* is **not** affiliated with, endorsed by, or officially connected to Acas, HM Courts & Tribunals Service, or the UK Government. It provides general legal information, not legal advice.

## Features

- **Transitional Tribunal Deadline Checker:** Pure, unit-tested date engine handling the 1 October 2026 (3-month → 6-month minus 1 day) and 9 November 2026 (Scotland breach of contract) cutovers, Acas Early Conciliation Day A / Day B stop-the-clock math, the 1-month post-certificate safety net, and discreet `.ics` calendar reminders.
- **Guided Situation Triage:** 3 core workflows (*Dismissal & Probation*, *Unpaid Wages & Holiday Pay*, *Bullying, Discrimination & Harassment*) with England/Wales vs. Scotland routing, Northern Ireland LRA redirection, and Call-Prep Questions for the Acas Helpline (`0300 123 1100`, Relay UK, BSL).
- **Private On-Device Incident Diary:** Stored 100% locally in `IndexedDB` with client-side Chronology PDF export and `PBKDF2` + `AES-GCM` encrypted `.json` backup & restore.
- **Client-Side Letter Builders:** Generate *Formal Grievance Letters*, *Written Reasons for Dismissal Requests (s.92 ERA)*, and *Unpaid Wages Demand Letters* locally in PDF or plain text.
- **Safety First:** Persistent **Quick Exit** button, zero user accounts, zero backend PII, and WCAG 2.2 AA+ mobile-first ergonomics.

## Local Development

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check
npm test            # Vitest unit tests
npm run build       # Production PWA bundle (dist/)
```

## Licensing

- **Application Code:** [MIT License](LICENSE)
- **Acas-Derived Guidance:** Published under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). *Contains public sector information licensed under the Open Government Licence v3.0.*
