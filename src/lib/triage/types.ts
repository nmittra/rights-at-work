import type { Jurisdiction } from '../deadline/types';

export type TriageTopicId =
  | 'dismissal_probation'
  | 'unpaid_wages'
  | 'grievance_harassment';

export type ServiceLength = 'under_6_months' | '6_to_24_months' | 'over_2_years';

export type EmploymentStatus = 'employee' | 'worker' | 'self_employed' | 'unsure';

export interface TriageInput {
  readonly topic: TriageTopicId;
  readonly jurisdiction: Jurisdiction;
  readonly status: EmploymentStatus;
  readonly serviceLength: ServiceLength;
  readonly terminationDate?: string;
}

export interface AcasSourceRef {
  readonly title: string;
  readonly url: string;
  readonly lastVerified: string;
}

export interface TriageGuidance {
  readonly headline: string;
  readonly summary: string;
  readonly keyPoints: readonly string[];
  readonly nextActions: readonly string[];
  readonly callPrepQuestions: readonly string[];
  readonly sources: readonly AcasSourceRef[];
}
