/** Formats an ISO date (or YYYY-MM) for display, falling back to the input. */
export function formatDate(value: string, options?: Intl.DateTimeFormatOptions): string {
  const normalised = /^\d{4}-\d{2}$/u.test(value) ? `${value}-01` : value;
  const date = new Date(normalised);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('en-GB', options ?? { month: 'short', year: 'numeric' }).format(
    date,
  );
}

/** "3 days ago" style relative time for GitHub repository updates. */
export function formatRelativeTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';

  const diffMs = date.getTime() - Date.now();
  const formatter = new Intl.RelativeTimeFormat('en-GB', { numeric: 'auto' });
  const divisions: readonly [number, Intl.RelativeTimeFormatUnit][] = [
    [1000 * 60, 'minute'],
    [1000 * 60 * 60, 'hour'],
    [1000 * 60 * 60 * 24, 'day'],
    [1000 * 60 * 60 * 24 * 7, 'week'],
    [1000 * 60 * 60 * 24 * 30, 'month'],
    [1000 * 60 * 60 * 24 * 365, 'year'],
  ];

  let unit: Intl.RelativeTimeFormatUnit = 'year';
  let divisor = divisions[divisions.length - 1][0];

  for (let i = divisions.length - 1; i >= 0; i -= 1) {
    const [ms, candidate] = divisions[i];
    if (Math.abs(diffMs) >= ms || i === 0) {
      unit = candidate;
      divisor = ms;
      break;
    }
  }

  return formatter.format(Math.round(diffMs / divisor), unit);
}

/** Human duration between a start month and now, e.g. "2 yr 11 mo". */
export function durationSince(startIso: string): string {
  const start = new Date(/^\d{4}-\d{2}$/u.test(startIso) ? `${startIso}-01` : startIso);
  if (Number.isNaN(start.getTime())) return '';

  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (months < 0) months = 0;

  const years = Math.floor(months / 12);
  const remainder = months % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} yr`);
  if (remainder > 0) parts.push(`${remainder} mo`);

  return parts.join(' ') || '0 mo';
}
