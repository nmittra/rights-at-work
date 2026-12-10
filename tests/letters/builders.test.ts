import { describe, expect, it } from 'vitest';
import { buildLetter } from '../../src/lib/letters/builders';

describe('buildLetter', () => {
  it('builds a formal grievance letter referencing the Acas Code of Practice', () => {
    const letter = buildLetter({
      type: 'formal_grievance',
      senderName: 'Alex Taylor',
      recipientName: 'HR Team',
      employerName: 'Acme Logistics Ltd',
      dateIso: '2026-12-10',
      summaryOfIssue: 'Unpaid overtime shifts in November 2026',
      keyDatesAndFacts: 'Worked 12 extra hours on 14 Nov and 21 Nov 2026.',
      desiredOutcome: 'Payment of outstanding overtime hours.',
    });

    expect(letter.title).toBe('Formal Grievance Letter');
    expect(letter.body).toContain('Acas Code of Practice');
    expect(letter.body).toContain('Alex Taylor');
    expect(letter.body).toContain('Acme Logistics Ltd');
  });

  it('builds a statutory written reasons for dismissal request', () => {
    const letter = buildLetter({
      type: 'written_reasons_or_wages',
      senderName: 'Sam Patel',
      recipientName: 'People Operations',
      employerName: 'Northside Care Ltd',
      dateIso: '2027-01-12',
      requestMode: 'written_reasons',
      dismissalOrPayDate: '2027-01-05',
      details: 'Dismissed without a written explanation.',
    });

    expect(letter.title).toBe('Request for Written Reasons for Dismissal');
    expect(letter.body).toContain('section 92 of the Employment Rights Act 1996');
    expect(letter.body).toContain('14 days');
  });
});
