/**
 * Transformation layer: date formatting rules carried over from
 * website.Transformation.DateTransform.
 *
 *   single day:  "Saturday March 14 2026 @ 7:30 P.M."
 *   multi day:   "Friday March 14 2026 - Sunday March 16"
 *   blog:        "Tuesday December 3 2026 @ 4:05 P.M."
 */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function parts(value) {
  const d = value instanceof Date ? value : new Date(value);
  return {
    dayOfWeek: DAYS[d.getDay()],
    month: MONTHS[d.getMonth()],
    day: d.getDate(),
    year: d.getFullYear(),
    hours: d.getHours(),
    minutes: d.getMinutes(),
  };
}

function clock(hours, minutes) {
  // Fixes the old 12:xx noon -> "A.M." bug: hours < 12 is A.M., otherwise P.M.
  const suffix = hours < 12 ? 'A.M.' : 'P.M.';
  const h = hours % 12 === 0 ? 12 : hours % 12;
  return `${h}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

const DateTransform = {
  blogDate(value) {
    const p = parts(value);
    return [p.dayOfWeek, p.month, p.day, p.year, '@', clock(p.hours, p.minutes)].join(' ');
  },

  startDate(value, multiDay) {
    const p = parts(value);
    return multiDay
      ? [p.dayOfWeek, p.month, p.day, p.year].join(' ')
      : [p.dayOfWeek, p.month, p.day, p.year, '@', clock(p.hours, p.minutes)].join(' ');
  },

  dateRange(start, end) {
    const e = parts(end);
    return [DateTransform.startDate(start, true), '-', e.dayOfWeek, e.month, e.day].join(' ');
  },

  eventDate(start, end, multiDay) {
    return multiDay ? DateTransform.dateRange(start, end) : DateTransform.startDate(start, false);
  },
};

export default DateTransform;
