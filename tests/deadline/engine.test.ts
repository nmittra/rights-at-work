import { describe, expect, it } from 'vitest';
import { calculateTribunalDeadline } from '../../src/lib/deadline/engine';

describe('calculateTribunalDeadline', () => {
  describe('jurisdiction routing', () => {
    it('redirects Northern Ireland users to the Labour Relations Agency', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'northern-ireland',
        claimCategory: 'unfair_dismissal',
        incidentDate: '2026-10-15',
      });

      expect(result.supported).toBe(false);
      expect(result.redirectNotice).toContain('Labour Relations Agency');
    });
  });

  describe('transitional 3-month vs 6-month cutovers', () => {
    it('uses 3 months minus 1 day for unfair dismissal before 1 Oct 2026', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'unfair_dismissal',
        incidentDate: '2026-09-30',
      });

      expect(result.supported).toBe(true);
      expect(result.baseMonths).toBe(3);
      expect(result.primaryDeadline).toBe('2026-12-29');
    });

    it('uses 6 months minus 1 day for unfair dismissal on 1 Oct 2026', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'unfair_dismissal',
        incidentDate: '2026-10-01',
      });

      expect(result.baseMonths).toBe(6);
      expect(result.primaryDeadline).toBe('2027-03-31');
    });

    it('uses 3 months for Scotland breach of contract before 9 Nov 2026', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'scotland',
        claimCategory: 'breach_of_contract',
        incidentDate: '2026-11-08',
      });

      expect(result.baseMonths).toBe(3);
      expect(result.primaryDeadline).toBe('2027-02-07');
    });

    it('uses 6 months for Scotland breach of contract on or after 9 Nov 2026', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'scotland',
        claimCategory: 'breach_of_contract',
        incidentDate: '2026-11-09',
      });

      expect(result.baseMonths).toBe(6);
      expect(result.primaryDeadline).toBe('2027-05-08');
    });

    it('always uses 6 months for statutory redundancy even before Oct 2026', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'statutory_redundancy',
        incidentDate: '2026-06-15',
      });

      expect(result.baseMonths).toBe(6);
      expect(result.primaryDeadline).toBe('2026-12-14');
    });
  });

  describe('month-end clamping and leap year handling', () => {
    it('clamps 31 Aug + 6 months to 28 Feb in a non-leap year', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'statutory_redundancy',
        incidentDate: '2026-08-31',
      });

      expect(result.primaryDeadline).toBe('2027-02-28');
    });

    it('clamps 31 Aug + 6 months to 29 Feb in a leap year (2028)', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'unfair_dismissal',
        incidentDate: '2027-08-31',
      });

      expect(result.primaryDeadline).toBe('2028-02-29');
    });
  });

  describe('Acas Early Conciliation stop-the-clock & 1-month safety net', () => {
    it('adds exact Day B - Day A pause days when longer than 1-month safety net', () => {
      // Incident 2026-10-01 -> primary 2027-03-31
      // Day A 2026-11-01, Day B 2026-12-01 -> 30 days pause -> 2027-04-30
      // 1 month after Day B = 2027-01-01 (earlier)
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'unfair_dismissal',
        incidentDate: '2026-10-01',
        dayA: '2026-11-01',
        dayB: '2026-12-01',
      });

      expect(result.stopClockDays).toBe(30);
      expect(result.oneMonthSafetyNetApplied).toBe(false);
      expect(result.finalDeadline).toBe('2027-04-30');
    });

    it('applies the 1-month post-certificate safety net when Day B is near primary deadline', () => {
      // Incident 2026-10-01 -> primary 2027-03-31
      // Day A 2027-03-25, Day B 2027-04-04 -> 10 days pause -> 2027-04-10
      // 1 month after Day B = 2027-05-04 (later -> safety net applies)
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'discrimination',
        incidentDate: '2026-10-01',
        dayA: '2027-03-25',
        dayB: '2027-04-04',
      });

      expect(result.stopClockDays).toBe(10);
      expect(result.oneMonthSafetyNetApplied).toBe(true);
      expect(result.finalDeadline).toBe('2027-05-04');
    });

    it('marks clock as paused when Day A is valid and Day B is not yet issued', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'unlawful_deduction',
        incidentDate: '2026-10-15',
        dayA: '2026-12-01',
      });

      expect(result.ecStillOpen).toBe(true);
      expect(result.ecStartedAfterPrimaryDeadline).toBe(false);
    });

    it('does NOT extend deadline if Day A is after primary deadline', () => {
      const result = calculateTribunalDeadline({
        jurisdiction: 'england-wales',
        claimCategory: 'unfair_dismissal',
        incidentDate: '2026-09-01', // primary 2026-11-30
        dayA: '2026-12-05',
        dayB: '2026-12-20',
      });

      expect(result.ecStartedAfterPrimaryDeadline).toBe(true);
      expect(result.stopClockDays).toBe(0);
      expect(result.finalDeadline).toBe('2026-11-30');
    });

    it('throws on invalid date ordering (Day B before Day A)', () => {
      expect(() =>
        calculateTribunalDeadline({
          jurisdiction: 'england-wales',
          claimCategory: 'unfair_dismissal',
          incidentDate: '2026-10-01',
          dayA: '2026-11-10',
          dayB: '2026-11-05',
        }),
      ).toThrow();
    });
  });
});
