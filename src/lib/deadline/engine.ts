import {
  ALWAYS_SIX_MONTH_CLAIMS,
  CLAIM_CATEGORY_LABELS,
  CUTOVER_GB_SIX_MONTHS,
  CUTOVER_SCOTLAND_BREACH,
} from './constants';
import {
  addCalendarMonths,
  addDays,
  diffDays,
  formatUkLongDate,
  maxIsoDate,
  parseIsoDate,
} from './dateUtils';
import type { CalculationStep, ClaimCategory, DeadlineInput, DeadlineResult, Jurisdiction } from './types';

function resolveBaseMonths(
  jurisdiction: Jurisdiction,
  claimCategory: ClaimCategory,
  incidentDate: string,
): 3 | 6 {
  if (ALWAYS_SIX_MONTH_CLAIMS.has(claimCategory)) {
    return 6;
  }
  if (jurisdiction === 'scotland' && claimCategory === 'breach_of_contract') {
    return incidentDate >= CUTOVER_SCOTLAND_BREACH ? 6 : 3;
  }
  return incidentDate >= CUTOVER_GB_SIX_MONTHS ? 6 : 3;
}

/**
 * Calculates the primary statutory deadline using the UK corresponding-date rule:
 * N months minus 1 day, or the last day of the target month when clamped.
 */
function calculatePrimaryDeadline(incidentDate: string, baseMonths: 3 | 6): string {
  const { date: correspondingDate, clampedToMonthEnd } = addCalendarMonths(
    incidentDate,
    baseMonths,
  );
  return clampedToMonthEnd ? correspondingDate : addDays(correspondingDate, -1);
}

export function calculateTribunalDeadline(input: DeadlineInput): DeadlineResult {
  if (input.jurisdiction === 'northern-ireland') {
    return {
      supported: false,
      redirectNotice:
        'Employment law in Northern Ireland is separate from Great Britain and has different time limits. Contact the Labour Relations Agency (LRA) at lra.org.uk.',
      baseMonths: 3,
      primaryDeadline: '',
      finalDeadline: '',
      stopClockDays: 0,
      oneMonthSafetyNetApplied: false,
      ecStartedAfterPrimaryDeadline: false,
      ecStillOpen: false,
      warnings: [],
      steps: [],
    };
  }

  parseIsoDate(input.incidentDate);
  const baseMonths = resolveBaseMonths(
    input.jurisdiction,
    input.claimCategory,
    input.incidentDate,
  );
  const primaryDeadline = calculatePrimaryDeadline(input.incidentDate, baseMonths);

  const steps: CalculationStep[] = [
    {
      label: 'Key incident date',
      detail: `${CLAIM_CATEGORY_LABELS[input.claimCategory]} (${
        input.jurisdiction === 'scotland' ? 'Scotland' : 'England & Wales'
      })`,
      date: input.incidentDate,
    },
    {
      label: `Primary limit (${baseMonths} months minus 1 day)`,
      detail:
        baseMonths === 6
          ? '6-month limit applies under the Employment Rights Act / statutory rule.'
          : '3-month limit applies because the incident occurred before the 6-month cutover date.',
      date: primaryDeadline,
    },
  ];

  const warnings: string[] = [
    'Internal workplace grievances, disciplinaries, or appeals do NOT pause or extend the Employment Tribunal deadline.',
  ];

  if (baseMonths === 3 && input.incidentDate >= '2026-09-01') {
    warnings.push(
      'Check the exact date carefully: acts before 1 October 2026 (or 9 November 2026 for Scottish breach of contract) follow the 3-month rule.',
    );
  }

  if (!input.dayA) {
    return {
      supported: true,
      baseMonths,
      primaryDeadline,
      finalDeadline: primaryDeadline,
      stopClockDays: 0,
      oneMonthSafetyNetApplied: false,
      ecStartedAfterPrimaryDeadline: false,
      ecStillOpen: false,
      warnings,
      steps,
    };
  }

  parseIsoDate(input.dayA);
  if (input.dayA < input.incidentDate) {
    throw new Error('Acas Day A cannot be earlier than the incident date.');
  }

  if (input.dayA > primaryDeadline) {
    warnings.unshift(
      `Acas Early Conciliation started on ${formatUkLongDate(input.dayA)}, which is after your primary deadline (${formatUkLongDate(primaryDeadline)}). Late Early Conciliation does not pause or revive an expired deadline.`,
    );
    steps.push({
      label: 'Acas Early Conciliation (Day A)',
      detail: 'Started after primary deadline — no stop-the-clock extension applies.',
      date: input.dayA,
    });
    return {
      supported: true,
      baseMonths,
      primaryDeadline,
      finalDeadline: primaryDeadline,
      stopClockDays: 0,
      oneMonthSafetyNetApplied: false,
      ecStartedAfterPrimaryDeadline: true,
      ecStillOpen: !input.dayB,
      warnings,
      steps,
    };
  }

  if (!input.dayB) {
    steps.push({
      label: 'Acas Early Conciliation paused (Day A)',
      detail:
        'Your limitation clock is currently paused while Acas Early Conciliation is open (up to 12 weeks). Enter Day B once your certificate is issued.',
      date: input.dayA,
    });
    return {
      supported: true,
      baseMonths,
      primaryDeadline,
      finalDeadline: primaryDeadline,
      stopClockDays: 0,
      oneMonthSafetyNetApplied: false,
      ecStartedAfterPrimaryDeadline: false,
      ecStillOpen: true,
      warnings,
      steps,
    };
  }

  parseIsoDate(input.dayB);
  if (input.dayB < input.dayA) {
    throw new Error('Acas Day B cannot be earlier than Day A.');
  }

  const stopClockDays = diffDays(input.dayA, input.dayB);
  const extendedByStopClock = addDays(primaryDeadline, stopClockDays);
  const { date: oneMonthAfterDayB } = addCalendarMonths(input.dayB, 1);
  const finalDeadline = maxIsoDate(extendedByStopClock, oneMonthAfterDayB);
  const oneMonthSafetyNetApplied = oneMonthAfterDayB > extendedByStopClock;

  steps.push(
    {
      label: 'Acas Early Conciliation pause',
      detail: `Day A (${input.dayA}) to Day B (${input.dayB}) paused the clock for ${stopClockDays} day${stopClockDays === 1 ? '' : 's'}.`,
      date: extendedByStopClock,
    },
    {
      label: '1-month post-certificate safety net',
      detail: oneMonthSafetyNetApplied
        ? 'The 1-month minimum period after Day B gives you a later deadline than the stop-the-clock extension.'
        : 'Your stop-the-clock extended deadline is already later than 1 month after Day B.',
      date: oneMonthAfterDayB,
    },
    {
      label: 'Estimated final ET1 deadline',
      detail: 'Submit your ET1 claim form on or before this date, and verify with Acas or an adviser.',
      date: finalDeadline,
    },
  );

  return {
    supported: true,
    baseMonths,
    primaryDeadline,
    finalDeadline,
    stopClockDays,
    oneMonthSafetyNetApplied,
    ecStartedAfterPrimaryDeadline: false,
    ecStillOpen: false,
    warnings,
    steps,
  };
}
