export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Returns the Monday of the week containing `date`, as a YYYY-MM-DD string.
export function weekKeyFor(date) {
  const d = new Date(date);
  const day = (d.getDay() + 6) % 7; // Mon=0 .. Sun=6
  d.setDate(d.getDate() - day);
  return toISODate(d);
}

export function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseISODate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(isoDate, n) {
  const d = parseISODate(isoDate);
  d.setDate(d.getDate() + n);
  return toISODate(d);
}

export function formatWeekRange(weekKey) {
  const start = parseISODate(weekKey);
  const end = parseISODate(addDays(weekKey, 6));
  const opts = { month: 'short', day: 'numeric' };
  const startStr = start.toLocaleDateString('en-US', opts);
  const endStr = end.toLocaleDateString('en-US', opts);
  return `${startStr} – ${endStr}`;
}

export function formatDay(weekKey, dayIndex) {
  const d = parseISODate(addDays(weekKey, dayIndex));
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function isCurrentWeek(weekKey) {
  return weekKey === weekKeyFor(new Date());
}

// The four-or-five week keys overlapping the month that `weekKey` falls in.
export function weeksOfMonth(weekKey) {
  const anchor = parseISODate(weekKey);
  const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  const last = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
  const weeks = [];
  let wk = weekKeyFor(first);
  while (parseISODate(wk) <= last) {
    weeks.push(wk);
    wk = addDays(wk, 7);
  }
  return weeks;
}

export function monthLabel(weekKey) {
  return parseISODate(weekKey).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}
