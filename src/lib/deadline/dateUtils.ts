/**
 * Pure UTC calendar date helpers for YYYY-MM-DD strings.
 * Avoids local timezone / DST drift across all browsers.
 */

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function parseIsoDate(iso: string): Date {
  if (!ISO_DATE_RE.test(iso)) {
    throw new Error(`Invalid ISO date format: "${iso}". Expected YYYY-MM-DD.`);
  }
  const [yearStr, monthStr, dayStr] = iso.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error(`Invalid calendar date: "${iso}".`);
  }
  return date;
}

export function formatIsoDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function daysInUtcMonth(year: number, monthIndexZeroBased: number): number {
  return new Date(Date.UTC(year, monthIndexZeroBased + 1, 0)).getUTCDate();
}

/**
 * Adds `months` calendar months using the corresponding-date rule.
 * If the target month has fewer days (e.g. 31 Aug + 6 months -> Feb),
 * returns `{ date, clampedToMonthEnd: true }` at the last day of the target month.
 */
export function addCalendarMonths(
  iso: string,
  months: number,
): { readonly date: string; readonly clampedToMonthEnd: boolean } {
  const src = parseIsoDate(iso);
  const srcDay = src.getUTCDate();
  const totalMonths = src.getUTCFullYear() * 12 + src.getUTCMonth() + months;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = ((totalMonths % 12) + 12) % 12;
  const maxDay = daysInUtcMonth(targetYear, targetMonth);
  const clamped = srcDay > maxDay;
  const targetDay = clamped ? maxDay : srcDay;

  return {
    date: formatIsoDate(new Date(Date.UTC(targetYear, targetMonth, targetDay))),
    clampedToMonthEnd: clamped,
  };
}

export function addDays(iso: string, days: number): string {
  const src = parseIsoDate(iso);
  const next = new Date(src.getTime() + days * 86_400_000);
  return formatIsoDate(next);
}

export function diffDays(startIso: string, endIso: string): number {
  const start = parseIsoDate(startIso).getTime();
  const end = parseIsoDate(endIso).getTime();
  return Math.round((end - start) / 86_400_000);
}

export function maxIsoDate(a: string, b: string): string {
  return a >= b ? a : b;
}

export function formatUkLongDate(iso: string): string {
  const date = parseIsoDate(iso);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
