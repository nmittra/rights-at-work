import { addDays } from './dateUtils';

export interface IcsReminderOptions {
  readonly deadlineIso: string;
  readonly summary?: string;
  readonly description?: string;
}

function toCompactIcsDate(iso: string): string {
  return iso.replaceAll('-', '');
}

function escapeIcsText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('\n', '\\n')
    .replaceAll(',', '\\,')
    .replaceAll(';', '\\;');
}

/**
 * Generates a discreet, local-only .ics all-day calendar reminder
 * for the target deadline (plus a 14-day advance reminder).
 */
export function buildDeadlineIcs(options: IcsReminderOptions): string {
  const title = options.summary ?? 'Personal Admin Reminder';
  const body =
    options.description ??
    'Check your Rights at Work saved dates and verify any tribunal deadline with Acas (0300 123 1100).';
  const start = toCompactIcsDate(options.deadlineIso);
  const end = toCompactIcsDate(addDays(options.deadlineIso, 1));
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const uid = `raw-${start}-${Math.random().toString(36).slice(2, 10)}@local`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rights at Work//Local Deadline Reminder//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(body)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P14D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
