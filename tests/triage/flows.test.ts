import { describe, expect, it } from 'vitest';
import { evaluateTriage } from '../../src/lib/triage/flows';

describe('evaluateTriage', () => {
  it('flags 1 Jan 2027 6-month unfair dismissal protection for 6-to-24 month service', () => {
    const guidance = evaluateTriage({
      topic: 'dismissal_probation',
      jurisdiction: 'england-wales',
      status: 'employee',
      serviceLength: '6_to_24_months',
      terminationDate: '2027-01-15',
    });

    expect(guidance.summary).toContain('1 January 2027');
    expect(guidance.summary).toContain('6+ months of service');
    expect(guidance.sources[0]?.url).toContain('acas.org.uk');
  });

  it('redirects Northern Ireland users to the Labour Relations Agency', () => {
    const guidance = evaluateTriage({
      topic: 'unpaid_wages',
      jurisdiction: 'northern-ireland',
      status: 'worker',
      serviceLength: 'under_6_months',
    });

    expect(guidance.headline).toContain('Northern Ireland');
    expect(guidance.sources[0]?.url).toContain('lra.org.uk');
  });

  it('provides day-one protection guidance for harassment & discrimination', () => {
    const guidance = evaluateTriage({
      topic: 'grievance_harassment',
      jurisdiction: 'scotland',
      status: 'worker',
      serviceLength: 'under_6_months',
    });

    expect(guidance.summary).toContain('day one');
    expect(guidance.summary).toContain('Scotland');
  });
});
