export type Jurisdiction = 'england-wales' | 'scotland' | 'northern-ireland';

export type ClaimCategory =
  | 'unfair_dismissal'
  | 'discrimination'
  | 'unlawful_deduction'
  | 'breach_of_contract'
  | 'statutory_redundancy'
  | 'equal_pay'
  | 'whistleblowing';

export interface DeadlineInput {
  readonly jurisdiction: Jurisdiction;
  readonly claimCategory: ClaimCategory;
  /** ISO YYYY-MM-DD date of dismissal, discriminatory act, or missed payment */
  readonly incidentDate: string;
  /** Optional ISO YYYY-MM-DD date Acas received Early Conciliation notification (Day A) */
  readonly dayA?: string;
  /** Optional ISO YYYY-MM-DD date Acas issued Early Conciliation certificate (Day B) */
  readonly dayB?: string;
}

export interface CalculationStep {
  readonly label: string;
  readonly detail: string;
  readonly date?: string;
}

export interface DeadlineResult {
  readonly supported: boolean;
  readonly redirectNotice?: string;
  readonly baseMonths: 3 | 6;
  readonly primaryDeadline: string;
  readonly finalDeadline: string;
  readonly stopClockDays: number;
  readonly oneMonthSafetyNetApplied: boolean;
  readonly ecStartedAfterPrimaryDeadline: boolean;
  readonly ecStillOpen: boolean;
  readonly warnings: readonly string[];
  readonly steps: readonly CalculationStep[];
}
