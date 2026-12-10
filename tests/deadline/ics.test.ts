import { describe, expect, it } from 'vitest';
import { buildDeadlineIcs } from '../../src/lib/deadline/ics';

describe('buildDeadlineIcs', () => {
  it('generates a valid all-day VEVENT with a discreet default title and 14-day alarm', () => {
    const ics = buildDeadlineIcs({ deadlineIso: '2027-03-31' });

    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270331');
    expect(ics).toContain('DTEND;VALUE=DATE:20270401');
    expect(ics).toContain('SUMMARY:Personal Admin Reminder');
    expect(ics).toContain('TRIGGER:-P14D');
    expect(ics).toContain('END:VCALENDAR');
  });
});
