import type { ClaimCategory } from './types';

/**
 * Employment Rights Act transitional cutover dates (ISO YYYY-MM-DD).
 * Primary tribunal limits moved from 3 months to 6 months minus 1 day on 1 Oct 2026
 * (9 Nov 2026 for breach of employment contract claims in Scotland).
 */
export const CUTOVER_GB_SIX_MONTHS = '2026-10-01';
export const CUTOVER_SCOTLAND_BREACH = '2026-11-09';

/**
 * Ordinary unfair dismissal qualifying period drops from 2 years to 6 months on 1 Jan 2027.
 */
export const CUTOVER_UNFAIR_DISMISSAL_SIX_MONTHS = '2027-01-01';

export const ALWAYS_SIX_MONTH_CLAIMS: ReadonlySet<ClaimCategory> = new Set([
  'statutory_redundancy',
  'equal_pay',
]);

export const CLAIM_CATEGORY_LABELS: Readonly<Record<ClaimCategory, string>> = {
  unfair_dismissal: 'Unfair dismissal (or constructive dismissal)',
  discrimination: 'Discrimination or harassment',
  unlawful_deduction: 'Unpaid wages or holiday pay',
  breach_of_contract: 'Breach of employment contract (after leaving)',
  statutory_redundancy: 'Statutory redundancy pay',
  equal_pay: 'Equal pay',
  whistleblowing: 'Whistleblowing detriment or dismissal',
};
