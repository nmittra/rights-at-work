import { CUTOVER_UNFAIR_DISMISSAL_SIX_MONTHS } from '../deadline/constants';
import type { TriageGuidance, TriageInput, TriageTopicId } from './types';

export const TRIAGE_TOPIC_LABELS: Readonly<Record<TriageTopicId, string>> = {
  dismissal_probation: 'Dismissal, probation, or redundancy',
  unpaid_wages: 'Unpaid wages, deductions, or holiday pay',
  grievance_harassment: 'Bullying, discrimination, or harassment',
};

function evaluateDismissal(input: TriageInput): TriageGuidance {
  const isPostJan2027 =
    Boolean(input.terminationDate) &&
    (input.terminationDate ?? '') >= CUTOVER_UNFAIR_DISMISSAL_SIX_MONTHS;

  const qualifyingNote =
    input.serviceLength === 'over_2_years'
      ? 'You appear to meet the continuous service period for ordinary unfair dismissal.'
      : input.serviceLength === '6_to_24_months'
        ? isPostJan2027
          ? 'Because your dismissal is on or after 1 January 2027 and you have 6+ months of service, you qualify for ordinary unfair dismissal protection and the right to written reasons.'
          : 'Before 1 January 2027, ordinary unfair dismissal normally requires 2 years of service (dropping to 6 months on 1 January 2027). However, day-one protections still apply.'
        : 'With under 6 months of service, ordinary unfair dismissal does not usually apply, but day-one protections still apply from your first day.';

  return {
    headline: 'Dismissal & Probation Rights',
    summary: qualifyingNote,
    keyPoints: [
      'Discrimination, whistleblowing, health & safety, and asserting a statutory right are protected from day one—no minimum service is required.',
      'Even during probation, you are entitled to your contractual or statutory notice pay and accrued untaken holiday pay.',
      input.status === 'self_employed'
        ? 'Check your true employment status: labels in a contract do not decide status if your employer controls your hours and work.'
        : 'Ask for your dismissal reasons in writing and check your contract for appeal deadlines.',
    ],
    nextActions: [
      'Check your Employment Tribunal deadline right away (appealing internally does NOT pause the tribunal clock).',
      'Send a written request for written reasons for dismissal if eligible.',
      'Log the exact Effective Date of Termination (your last day) and keep copies of your contract and payslips.',
    ],
    callPrepQuestions: [
      'Does my dismissal fall under a day-one automatically unfair reason or discrimination?',
      'Have I been paid the correct statutory/contractual notice and accrued holiday pay?',
      'Should I submit an internal appeal while starting Acas Early Conciliation?',
    ],
    sources: [
      {
        title: 'Acas: Dismissals',
        url: 'https://www.acas.org.uk/dismissals',
        lastVerified: '2026-12-10',
      },
      {
        title: 'Acas: Unfair dismissal',
        url: 'https://www.acas.org.uk/dismissals/unfair-dismissal',
        lastVerified: '2026-12-10',
      },
    ],
  };
}

function evaluateUnpaidWages(input: TriageInput): TriageGuidance {
  return {
    headline: 'Unpaid Wages & Holiday Pay',
    summary:
      'Both employees and workers are protected against unlawful deductions from wages from day one of employment.',
    keyPoints: [
      'Your employer generally cannot deduct money from your pay unless required by law, agreed in your contract, or consented to in writing beforehand.',
      'You are entitled to paid statutory holiday from day one, including accrued holiday when you leave.',
      input.status === 'self_employed'
        ? 'If you are genuinely self-employed, unpaid invoices are usually pursued as a civil debt rather than an Employment Tribunal claim.'
        : 'For a series of deductions, the tribunal time limit usually runs from the date of the last deduction.',
    ],
    nextActions: [
      'Gather payslips, bank statements, rotas, and messages showing the hours worked and shortfall.',
      'Calculate the exact gross amount owed and send a polite written demand with a 7–14 day reply deadline.',
      'Check your tribunal deadline from the date the payment should have been made.',
    ],
    callPrepQuestions: [
      'Does my contract allow this deduction, or is it an unlawful deduction from wages?',
      'How far back can I claim for a series of underpayments?',
      'Can I also check National Minimum Wage compliance with HMRC?',
    ],
    sources: [
      {
        title: 'Acas: Pay and deductions',
        url: 'https://www.acas.org.uk/pay-and-deductions',
        lastVerified: '2026-12-10',
      },
      {
        title: 'Acas: Checking holiday entitlement',
        url: 'https://www.acas.org.uk/checking-holiday-entitlement',
        lastVerified: '2026-12-10',
      },
    ],
  };
}

function evaluateGrievanceHarassment(input: TriageInput): TriageGuidance {
  const scotlandNote =
    input.jurisdiction === 'scotland'
      ? ' (In Scotland, Employment Tribunals follow the Acas Code of Practice on Disciplinary and Grievance Procedures in the same way as England & Wales.)'
      : '';

  return {
    headline: 'Bullying, Discrimination & Harassment',
    summary: `Protection from unlawful discrimination and harassment applies from day one for employees, workers, and job applicants.${scotlandNote}`,
    keyPoints: [
      'Unlawful discrimination covers 9 protected characteristics under the Equality Act 2010 (age, disability, gender reassignment, marriage/civil partnership, pregnancy/maternity, race, religion/belief, sex, sexual orientation).',
      'Keeping a dated, factual diary of incidents and witnesses is one of the strongest steps you can take.',
      'Raising a formal grievance follows the Acas Code of Practice, which can increase compensation by up to 25% if an employer unreasonably fails to follow it.',
    ],
    nextActions: [
      'Write down each incident in your private Incident Diary while details are fresh (date, time, who was present, exact words/actions).',
      'Save screenshots or emails onto a personal device (without breaching confidential client data).',
      'Submit a Formal Grievance Letter and track your tribunal deadline separately—grievances do NOT pause the clock.',
    ],
    callPrepQuestions: [
      'Does what happened relate to a protected characteristic under the Equality Act 2010?',
      'How should I phrase my formal grievance so it is protected and factual?',
      'If the conduct is ongoing, how does the time limit apply to a continuing act?',
    ],
    sources: [
      {
        title: 'Acas: Discrimination, bullying and harassment',
        url: 'https://www.acas.org.uk/discrimination-and-the-law',
        lastVerified: '2026-12-10',
      },
      {
        title: 'Acas: Raising a grievance at work',
        url: 'https://www.acas.org.uk/grievance-procedure-step-by-step',
        lastVerified: '2026-12-10',
      },
    ],
  };
}

export function evaluateTriage(input: TriageInput): TriageGuidance {
  if (input.jurisdiction === 'northern-ireland') {
    return {
      headline: 'Northern Ireland Support',
      summary:
        'Employment law in Northern Ireland is separate from Great Britain. Please contact the Labour Relations Agency (LRA) for accurate guidance and conciliation.',
      keyPoints: [
        'Northern Ireland has different statutory time limits and tribunal procedures.',
      ],
      nextActions: ['Visit lra.org.uk or call the LRA workplace helpline.'],
      callPrepQuestions: [],
      sources: [
        {
          title: 'Labour Relations Agency (Northern Ireland)',
          url: 'https://www.lra.org.uk/',
          lastVerified: '2026-12-10',
        },
      ],
    };
  }

  switch (input.topic) {
    case 'dismissal_probation':
      return evaluateDismissal(input);
    case 'unpaid_wages':
      return evaluateUnpaidWages(input);
    case 'grievance_harassment':
      return evaluateGrievanceHarassment(input);
  }
}
