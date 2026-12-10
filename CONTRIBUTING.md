# Contributing to Rights at Work

Thank you for helping keep **Rights at Work** accurate, accessible, and safe for workers across Great Britain.

## For Employment Lawyers, Advice Workers & Union Reps

You do **not** need to run the app locally to audit the legal rules. Every statutory rule and edge case lives in small, plain-English files:

1. **Statutory cutovers & constants:** `src/lib/deadline/constants.ts`
2. **Tribunal deadline calculation logic:** `src/lib/deadline/engine.ts`
3. **Plain-English deadline test cases:** `tests/deadline/engine.test.ts`
4. **Triage guidance & Acas source links:** `src/lib/triage/flows.ts`
5. **Letter templates:** `src/lib/letters/builders.ts`

If you spot an edge case, transitional rule nuance, or outdated wording, please open a GitHub Issue or Pull Request citing the relevant Acas page or statutory provision.

## For Developers

### Guardrails
- **Strict TypeScript** (`strict: true`, `noUncheckedIndexedAccess: true`).
- **Immutability:** Never mutate inputs or state; return new objects/arrays.
- **TDD for rules:** All date calculations, eligibility logic, and letter builders must have unit tests in `tests/`.
- **Accessibility (WCAG 2.2 AA+):** Minimum `44px` touch targets, visible focus rings, and plain English.
- **Zero Server PII:** Never add analytics, error trackers, or network requests that transmit user-entered dates, employer names, or diary notes.

### Acas Drift Monitor
`scripts/check-acas-drift.mjs` runs weekly via GitHub Actions and opens an issue if any referenced `acas.org.uk` page changes. After reviewing and updating guidance, refresh the baseline hashes with:

```bash
node scripts/check-acas-drift.mjs --update
```
